/* SML Comptabilité — compatible avec le schéma Supabase observé */
(() => {
  'use strict';
  const cfg = window.SML_CONFIG || {};
  const $ = id => document.getElementById(id);
  const money = n => Number(n || 0).toLocaleString('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2});
  const today = new Date().toISOString().slice(0,10);
  let sb = null, session = null, accounts = [], entries = [], articles = [], movements = [];
  const msg = (id, text, kind='') => { const el=$(id); if(el){el.className='msg '+kind; el.textContent=text;} };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const formValue = (form, name) => form.elements[name]?.value ?? '';

  function setup(){
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || !window.supabase) {
      msg('loginMsg','Configuration Supabase ou bibliothèque Supabase manquante.','danger'); return false;
    }
    sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    return true;
  }
  function showLogin(){ $('app')?.classList.add('hidden'); $('login')?.classList.remove('hidden'); }
  async function login(){
    if (!sb && !setup()) return;
    const {data,error}=await sb.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value});
    if(error){msg('loginMsg',error.message,'danger');return;}
    session=data.session; await enter();
  }
  async function logout(){ await sb.auth.signOut(); session=null; showLogin(); }
  async function enter(){
    $('login')?.classList.add('hidden'); $('app')?.classList.remove('hidden');
    $('userLabel').textContent=session?.user?.email || 'Utilisateur';
    await loadAll();
  }
  function initTabs(){
    document.querySelectorAll('[data-tab]').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===btn));
      ['dashboard','journal','stock','reports'].forEach(t=>$('tab-'+t)?.classList.toggle('hidden',t!==btn.dataset.tab));
    }));
  }
  async function loadAll(){
    await loadAccounts(); await Promise.all([loadEntries(),loadStock()]);
    if($('entryForm')?.elements.date_ecriture) $('entryForm').elements.date_ecriture.value=today;
    if($('moveForm')?.elements.date_mouvement) $('moveForm').elements.date_mouvement.value=today;
    fillYears(); updateDashboard();
  }
  async function loadAccounts(){
    const {data,error}=await sb.from('comptes').select('id,numero_compte,designation,actif').eq('actif',true).order('numero_compte');
    if(error){msg('entryMsg','Chargement du plan comptable : '+error.message,'danger');return;}
    accounts=data||[];
    for(const name of ['debit','credit']){
      const sel=document.querySelector(`[name="${name}"]`); if(!sel) continue;
      sel.innerHTML='<option value="">Sélectionner un compte</option>'+accounts.map(a=>`<option value="${esc(a.numero_compte)}">${esc(a.numero_compte)} – ${esc(a.designation)}</option>`).join('');
    }
  }
  async function loadEntries(){
    const {data,error}=await sb.from('journal').select('id,date_operation,piece,libelle,compte_debit,compte_credit,montant,observation,statut,created_by,validated_by,validated_at').order('date_operation',{ascending:false}).limit(250);
    if(error){msg('entryMsg','Chargement du journal : '+error.message,'danger');return;}
    entries=data||[]; renderEntries();
  }
  function renderEntries(){
    const tbody=$('entries'); if(!tbody)return;
    tbody.innerHTML=entries.map(e=>`<tr><td>${esc(e.date_operation)}</td><td>${esc(e.piece)}</td><td>${esc(e.libelle)}</td><td>${esc(e.compte_debit)}</td><td>${esc(e.compte_credit)}</td><td>${money(e.montant)}</td><td>${esc(e.statut||'')}</td><td>${e.statut==='brouillon'?`<button type="button" class="secondary" data-valid-entry="${e.id}">Valider</button>`:''}</td></tr>`).join('');
    tbody.querySelectorAll('[data-valid-entry]').forEach(b=>b.addEventListener('click',()=>validateEntry(b.dataset.validEntry)));
  }
  async function checkOpenPeriod(date){
    const {data,error}=await sb.from('periodes').select('id,exercice,date_debut,date_fin,cloturee').lte('date_debut',date).gte('date_fin',date).eq('cloturee',false).limit(1).maybeSingle();
    if(error) throw error; return data;
  }
  $('entryForm')?.addEventListener('submit',async ev=>{
    ev.preventDefault(); const f=new FormData(ev.currentTarget);
    const date=f.get('date_ecriture'), debit=f.get('debit'), credit=f.get('credit'), amount=Number(f.get('montant'));
    if(!date||!debit||!credit||debit===credit||!(amount>0)){msg('entryMsg','Vérifiez la date, les comptes (différents) et le montant positif.','danger');return;}
    try{
      const period=await checkOpenPeriod(date);
      if(!period){msg('entryMsg','Aucune période comptable non clôturée ne couvre cette date.','danger');return;}
      const row={date_operation:date,piece:f.get('numero_piece'),libelle:f.get('libelle'),compte_debit:debit,compte_credit:credit,montant:amount,observation:f.get('observation')||null,origine:'manuelle',statut:'brouillon',created_by:session.user.id};
      const {error}=await sb.from('journal').insert(row); if(error)throw error;
      ev.currentTarget.reset(); ev.currentTarget.elements.date_ecriture.value=today;
      msg('entryMsg','Écriture enregistrée en brouillon.','success'); await loadEntries();fillYears();updateDashboard();
    }catch(error){msg('entryMsg','Enregistrement impossible : '+error.message,'danger');}
  });
  async function validateEntry(id){
    const {error}=await sb.from('journal').update({statut:'validee',validated_by:session.user.id,validated_at:new Date().toISOString()}).eq('id',id).eq('statut','brouillon');
    if(error){msg('entryMsg','Validation impossible : '+error.message,'danger');return;}
    msg('entryMsg','Écriture validée.','success'); await loadEntries();fillYears();updateDashboard();
  }
  async function loadStock(){
    const a=await sb.from('articles_stock').select('id,code,designation,famille,unite,stock_initial,prix_unitaire,seuil_minimum,actif,perimetre').eq('actif',true).order('designation');
    if(a.error){msg('stockMsg','Chargement des articles : '+a.error.message,'danger');return;}
    articles=a.data||[];
    const m=await sb.from('mouvements_stock').select('id,article_id,date_operation,type_mouvement,quantite,prix_unitaire,reference_piece,observation,statut').eq('statut','valide');
    if(m.error){msg('stockMsg','Chargement des mouvements : '+m.error.message,'danger');return;}
    movements=m.data||[]; renderStock();
  }
  function stockQty(article){
    return movements.filter(m=>m.article_id===article.id).reduce((s,m)=>{
      const q=Number(m.quantite||0); return s + (m.type_mouvement==='entree'||m.type_mouvement==='retour'?q:(m.type_mouvement==='sortie'?-q:0));
    },Number(article.stock_initial||0));
  }
  function renderStock(){
    const tbody=$('stocks'); if(tbody) tbody.innerHTML=articles.map(a=>{const q=stockQty(a);return `<tr><td>${esc(a.code)}</td><td>${esc(a.designation)}</td><td>${esc(a.unite)}</td><td>${q.toLocaleString('fr-FR',{maximumFractionDigits:3})}</td><td>${Number(a.seuil_minimum||0).toLocaleString('fr-FR')}</td></tr>`;}).join('');
    const sel=$('articleSelect'); if(sel)sel.innerHTML='<option value="">Choisir</option>'+articles.map(a=>`<option value="${a.id}">${esc(a.code)} – ${esc(a.designation)}</option>`).join('');
  }
  $('articleForm')?.addEventListener('submit',async ev=>{
    ev.preventDefault(); const f=new FormData(ev.currentTarget);
    const row={code:f.get('code_article'),designation:f.get('designation'),famille:'Matériel sportif',unite:f.get('unite')||'pièce',stock_initial:Number(f.get('stock_initial')||0),prix_unitaire:Number(f.get('prix_unitaire')||0),seuil_minimum:0,actif:true,perimetre:'materiel_sportif'};
    const {error}=await sb.from('articles_stock').insert(row); if(error){msg('stockMsg','Ajout impossible : '+error.message,'danger');return;}
    ev.currentTarget.reset(); msg('stockMsg','Article ajouté.','success'); await loadStock();updateDashboard();
  });
  $('moveForm')?.addEventListener('submit',async ev=>{
    ev.preventDefault();const f=new FormData(ev.currentTarget),qty=Number(f.get('quantite')),article=articles.find(a=>a.id===f.get('article_id'));
    if(!article||!(qty>0)){msg('moveMsg','Choisissez un article et une quantité positive.','danger');return;}
    const type=f.get('type_mouvement');
    if(type==='sortie' && qty>stockQty(article)){msg('moveMsg','Stock insuffisant pour cette sortie.','danger');return;}
    const row={article_id:article.id,date_operation:f.get('date_mouvement'),type_mouvement:type,quantite:qty,prix_unitaire:Number(article.prix_unitaire||0),reference_piece:f.get('reference_piece')||null,observation:f.get('affectation')||null,statut:'brouillon',created_by:session.user.id};
    const {error}=await sb.from('mouvements_stock').insert(row); if(error){msg('moveMsg','Enregistrement impossible : '+error.message,'danger');return;}
    ev.currentTarget.reset();ev.currentTarget.elements.date_mouvement.value=today;msg('moveMsg','Mouvement enregistré en brouillon. Il ne modifie pas le stock avant validation.','success');
  });
  async function validateMovement(id){
    const {error}=await sb.from('mouvements_stock').update({statut:'valide',validated_by:session.user.id}).eq('id',id).eq('statut','brouillon');
    if(error){msg('moveMsg','Validation impossible : '+error.message,'danger');return;} await loadStock();updateDashboard();
  }
  async function updateDashboard(){
    const validated=entries.filter(e=>e.statut==='validee');
    if($('nEcritures'))$('nEcritures').textContent=validated.length;
    if($('totalJournal'))$('totalJournal').textContent=money(validated.reduce((s,e)=>s+Number(e.montant||0),0));
    if($('nArticles'))$('nArticles').textContent=articles.length;
  }
  function fillYears(){
    const sel=$('reportYear');if(!sel)return;const old=sel.value;
    const years=[...new Set(entries.map(e=>String(e.date_operation||'').slice(0,4)).filter(Boolean))];
    const current=String(new Date().getFullYear());if(!years.includes(current))years.push(current);
    years.sort().reverse();sel.innerHTML=years.map(y=>`<option value="${y}">${y}</option>`).join('');if(years.includes(old))sel.value=old;
  }
  function reportRows(){
    const year=$('reportYear')?.value;return entries.filter(e=>e.statut==='validee'&&String(e.date_operation).startsWith(year)).map(e=>({Date:e.date_operation,Piece:e.piece,Libelle:e.libelle,Debit:e.compte_debit,Credit:e.compte_credit,Montant:Number(e.montant)}));
  }
  function downloadXlsx(name,rows,sheet){
    if(!window.XLSX){msg('reportMsg','Bibliothèque Excel indisponible.','danger');return;}
    const ws=XLSX.utils.json_to_sheet(rows),wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,sheet);XLSX.writeFile(wb,name+'_'+$('reportYear').value+'.xlsx');
  }
  $('exportJournalXlsx')?.addEventListener('click',()=>downloadXlsx('Journal_SML',reportRows(),'Journal'));
  $('exportBalanceXlsx')?.addEventListener('click',()=>{
    const balances={};for(const e of reportRows()){balances[e.Debit]=(balances[e.Debit]||0)+e.Montant;balances[e.Credit]=(balances[e.Credit]||0)-e.Montant;}
    const rows=accounts.map(a=>{const solde=balances[a.numero_compte]||0;return {Compte:a.numero_compte,Intitule:a.designation,Solde:solde,Debit:Math.max(0,solde),Credit:Math.max(0,-solde)};});downloadXlsx('Balance_SML',rows,'Balance');
  });
  $('exportJournalDocx')?.addEventListener('click',async()=>{
    if(!window.docx){msg('reportMsg','Bibliothèque Word indisponible.','danger');return;}
    try{const {Document,Packer,Paragraph,Table,TableRow,TableCell,WidthType}=docx,rows=reportRows();
      const cells=r=>r.map(v=>new TableCell({children:[new Paragraph(String(v??''))]}));
      const table=new Table({width:{size:100,type:WidthType.PERCENTAGE},rows:[new TableRow({children:cells(['Date','Pièce','Libellé','Débit','Crédit','Montant'])}),...rows.map(r=>new TableRow({children:cells([r.Date,r.Piece,r.Libelle,r.Debit,r.Credit,money(r.Montant)])}))]});
      const d=new Document({sections:[{children:[new Paragraph({text:'ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)',heading:1}),new Paragraph({text:'Journal comptable — Exercice '+$('reportYear').value,heading:2}),table]}]});
      const blob=await Packer.toBlob(d);saveBlob(blob,'Journal_SML_'+$('reportYear').value+'.docx');
    }catch(e){msg('reportMsg','Export Word impossible : '+e.message,'danger');}
  });
  $('exportBalanceDocx')?.addEventListener('click',()=>msg('reportMsg','L’export Word de la balance sera ajouté après validation de sa mise en forme.','danger'));
  function saveBlob(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
  $('loginBtn')?.addEventListener('click',login);$('logoutBtn')?.addEventListener('click',logout);initTabs();
  if(setup()){
    sb.auth.getSession().then(({data})=>{if(data.session){session=data.session;enter();}});
    sb.auth.onAuthStateChange((_event,newSession)=>{session=newSession;});
  }
})();
