(() => {
  'use strict';
  const cfg = window.SML_CONFIG || {};
  const $ = id => document.getElementById(id);
  let sb = null, session = null, accounts = [], entries = [], articles = [], movements = [];
  const today = new Date().toISOString().slice(0, 10);
  const money = n => Number(n || 0).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const qty = n => Number(n || 0).toLocaleString('fr-FR', { maximumFractionDigits: 3 });
  const msg = (id, t, kind = '') => { const el = $(id); if (el) { el.className = 'msg ' + kind; el.textContent = t; } };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function setup() {
    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY || !window.supabase) {
      msg('loginMsg', 'Configuration Supabase absente ou bibliothèque indisponible.', 'danger'); return false;
    }
    sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    return true;
  }

  $('loginBtn').onclick = async () => {
    if (!sb && !setup()) return;
    const { data, error } = await sb.auth.signInWithPassword({ email: $('email').value.trim(), password: $('password').value });
    if (error) { msg('loginMsg', 'Connexion refusée : ' + error.message, 'danger'); return; }
    session = data.session; await enter();
  };
  $('logoutBtn').onclick = async () => {
    if (sb) await sb.auth.signOut();
    session = null; $('app').classList.add('hidden'); $('login').classList.remove('hidden');
  };

  async function enter() {
    $('login').classList.add('hidden'); $('app').classList.remove('hidden');
    $('userLabel').textContent = session?.user?.email || 'Utilisateur';
    await loadAll();
  }

  document.querySelectorAll('[data-tab]').forEach(btn => btn.onclick = () => {
    document.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('active', x === btn));
    ['dashboard','journal','stock','reports'].forEach(tab => $('tab-' + tab).classList.toggle('hidden', tab !== btn.dataset.tab));
  });

  async function loadAll() {
    await loadAccounts();
    await Promise.all([loadEntries(), loadStock()]);
    $('entryForm').elements.date_ecriture.value = today;
    $('moveForm').elements.date_mouvement.value = today;
    fillYears(); updateDashboard();
  }

  async function loadAccounts() {
    const { data, error } = await sb.from('comptes').select('id,numero_compte,designation,type_compte,actif').eq('actif', true).order('numero_compte');
    if (error) { msg('entryMsg', 'Chargement du plan comptable : ' + error.message, 'danger'); accounts = []; return; }
    accounts = data || [];
    for (const name of ['debit','credit']) {
      const select = document.querySelector(`[name="${name}"]`);
      select.innerHTML = '<option value="">Sélectionner un compte</option>' + accounts.map(a => `<option value="${esc(a.numero_compte)}">${esc(a.numero_compte)} – ${esc(a.designation)}</option>`).join('');
    }
  }

  async function loadEntries() {
    const { data, error } = await sb.from('journal').select('id,date_operation,piece,libelle,compte_debit,compte_credit,montant,observation,origine,statut,created_by,validated_by,validated_at').order('date_operation', { ascending: false }).limit(500);
    if (error) { msg('entryMsg', 'Chargement du journal : ' + error.message, 'danger'); entries = []; return; }
    entries = data || [];
    $('entries').innerHTML = entries.map(e => `<tr><td>${esc(e.date_operation)}</td><td>${esc(e.piece)}</td><td>${esc(e.libelle)}</td><td>${esc(e.compte_debit)}</td><td>${esc(e.compte_credit)}</td><td>${money(e.montant)}</td><td>${esc(e.statut)}</td><td>${e.statut === 'brouillon' ? `<button class="secondary" data-valid="${esc(e.id)}">Valider</button>` : ''}</td></tr>`).join('');
    document.querySelectorAll('[data-valid]').forEach(b => b.onclick = () => validateEntry(b.dataset.valid));
  }

  async function getOpenPeriod(date) {
    const { data, error } = await sb.from('periodes').select('id,exercice,date_debut,date_fin,cloturee').eq('cloturee', false).lte('date_debut', date).gte('date_fin', date).limit(1).maybeSingle();
    if (error) throw error;
    return data;
  }

  $('entryForm').onsubmit = async ev => {
    ev.preventDefault();
    const f = new FormData(ev.target), debit = String(f.get('debit')), credit = String(f.get('credit')), amount = Number(f.get('montant'));
    if (!debit || !credit || debit === credit) { msg('entryMsg', 'Sélectionnez deux comptes différents.', 'danger'); return; }
    if (!(amount > 0) || !Number.isFinite(amount)) { msg('entryMsg', 'Le montant doit être strictement positif.', 'danger'); return; }
    if (!accounts.some(a => a.numero_compte === debit) || !accounts.some(a => a.numero_compte === credit)) { msg('entryMsg', 'Un compte sélectionné ne figure plus dans le plan comptable actif.', 'danger'); return; }
    let period;
    try { period = await getOpenPeriod(f.get('date_ecriture')); } catch (e) { msg('entryMsg', 'Vérification de la période impossible : ' + e.message, 'danger'); return; }
    if (!period) { msg('entryMsg', 'Aucune période comptable ouverte ne couvre cette date. Vérifiez la table periodes.', 'danger'); return; }
    const row = { date_operation: f.get('date_ecriture'), piece: f.get('numero_piece'), libelle: f.get('libelle'), compte_debit: debit, compte_credit: credit, montant: amount, observation: f.get('observation') || null, origine: 'manuelle', statut: 'brouillon', created_by: session.user.id };
    const { error } = await sb.from('journal').insert(row);
    if (error) { msg('entryMsg', 'Enregistrement impossible : ' + error.message, 'danger'); return; }
    ev.target.reset(); ev.target.elements.date_ecriture.value = today;
    msg('entryMsg', 'Écriture enregistrée en brouillon dans le journal.', 'success');
    await loadEntries(); fillYears(); updateDashboard();
  };

  async function validateEntry(id) {
    const { error } = await sb.from('journal').update({ statut: 'validee', validated_by: session.user.id, validated_at: new Date().toISOString() }).eq('id', id).eq('statut', 'brouillon');
    if (error) { msg('entryMsg', 'Validation impossible : ' + error.message, 'danger'); return; }
    msg('entryMsg', 'Écriture validée.', 'success'); await loadEntries(); fillYears(); updateDashboard();
  }

  async function loadStock() {
    const [aRes, mRes] = await Promise.all([
      sb.from('articles_stock').select('id,code,designation,famille,unite,stock_initial,prix_unitaire,seuil_minimum,actif,perimetre,observation').eq('actif', true).order('designation'),
      sb.from('mouvements_stock').select('id,article_id,date_operation,type_mouvement,quantite,prix_unitaire,reference_piece,observation,statut').order('date_operation', { ascending: false }).limit(300)
    ]);
    if (aRes.error) { msg('stockMsg', 'Chargement des articles : ' + aRes.error.message, 'danger'); articles = []; return; }
    if (mRes.error) { msg('stockMsg', 'Chargement des mouvements : ' + mRes.error.message, 'danger'); movements = []; } else movements = mRes.data || [];
    articles = aRes.data || [];
    const stockRows = articles.map(a => {
      const ms = movements.filter(m => m.article_id === a.id && m.statut === 'validee');
      const current = ms.reduce((s,m) => s + (m.type_mouvement === 'sortie' ? -1 : Number(m.quantite || 0)), Number(a.stock_initial || 0));
      return { ...a, stock_theorique: current };
    });
    $('stocks').innerHTML = stockRows.map(a => `<tr><td>${esc(a.code)}</td><td>${esc(a.designation)}</td><td>${esc(a.unite)}</td><td>${qty(a.stock_theorique)}</td><td>${qty(a.seuil_minimum)}</td></tr>`).join('');
    $('articleSelect').innerHTML = '<option value="">Choisir</option>' + articles.map(a => `<option value="${esc(a.id)}">${esc(a.code)} – ${esc(a.designation)}</option>`).join('');
    const names = new Map(articles.map(a => [a.id, a.designation]));
    $('stockMovementRows').innerHTML = movements.map(m => `<tr><td>${esc(m.date_operation)}</td><td>${esc(names.get(m.article_id) || 'Article')}</td><td>${esc(m.type_mouvement)}</td><td>${qty(m.quantite)}</td><td>${esc(m.reference_piece || '')}</td><td>${esc(m.statut)}</td><td>${m.statut === 'brouillon' ? `<button class="secondary" data-valid-move="${esc(m.id)}">Valider</button>` : ''}</td></tr>`).join('');
    document.querySelectorAll('[data-valid-move]').forEach(b => b.onclick = () => validateMovement(b.dataset.validMove));
  }

  async function validateMovement(id) {
    const { error } = await sb.from('mouvements_stock').update({ statut: 'validee', validated_by: session.user.id }).eq('id', id).eq('statut', 'brouillon');
    if (error) { msg('moveMsg', 'Validation du mouvement impossible : ' + error.message, 'danger'); return; }
    msg('moveMsg', 'Mouvement de stock validé.', 'success'); await loadStock(); updateDashboard();
  }

  $('articleForm').onsubmit = async ev => {
    ev.preventDefault(); const f = new FormData(ev.target);
    const initial = Number(f.get('stock_initial') || 0), price = Number(f.get('prix_unitaire') || 0), threshold = Number(f.get('seuil_minimum') || 0);
    if (initial < 0 || price < 0 || threshold < 0) { msg('stockMsg', 'Les quantités et prix ne peuvent pas être négatifs.', 'danger'); return; }
    const row = { code: f.get('code_article'), designation: f.get('designation'), famille: f.get('famille') || 'Équipement sportif', unite: f.get('unite'), stock_initial: initial, prix_unitaire: price, seuil_minimum: threshold, actif: true, perimetre: 'materiel_sportif' };
    const { error } = await sb.from('articles_stock').insert(row);
    if (error) { msg('stockMsg', 'Ajout impossible : ' + error.message, 'danger'); return; }
    ev.target.reset(); msg('stockMsg', 'Article sportif ajouté.', 'success'); await loadStock(); updateDashboard();
  };

  $('moveForm').onsubmit = async ev => {
    ev.preventDefault(); const f = new FormData(ev.target), quantity = Number(f.get('quantite'));
    if (!(quantity > 0) || !Number.isFinite(quantity)) { msg('moveMsg', 'La quantité doit être strictement positive.', 'danger'); return; }
    const article = articles.find(a => a.id === f.get('article_id'));
    if (!article) { msg('moveMsg', 'Sélectionnez un article valide.', 'danger'); return; }
    const row = { article_id: article.id, date_operation: f.get('date_mouvement'), type_mouvement: f.get('type_mouvement'), quantite: quantity, prix_unitaire: Number(article.prix_unitaire || 0), reference_piece: f.get('reference_piece') || null, observation: f.get('affectation') || null, statut: 'brouillon', created_by: session.user.id };
    const { error } = await sb.from('mouvements_stock').insert(row);
    if (error) { msg('moveMsg', 'Enregistrement du mouvement impossible : ' + error.message, 'danger'); return; }
    ev.target.reset(); ev.target.elements.date_mouvement.value = today;
    msg('moveMsg', 'Mouvement enregistré en brouillon. Le stock ne change qu’après validation.', 'success');
    await loadStock();
  };

  async function updateDashboard() {
    const validated = entries.filter(e => e.statut === 'validee');
    $('nEcritures').textContent = validated.length;
    $('totalJournal').textContent = money(validated.reduce((s,e) => s + Number(e.montant || 0), 0));
    $('nArticles').textContent = articles.length;
  }

  function fillYears() {
    const years = [...new Set(entries.map(e => String(e.date_operation || '').slice(0,4)).filter(Boolean))];
    const currentYear = String(new Date().getFullYear()); if (!years.includes(currentYear)) years.push(currentYear);
    $('reportYear').innerHTML = years.sort().reverse().map(y => `<option value="${esc(y)}">${esc(y)}</option>`).join('');
  }
  function reportRows() {
    const year = $('reportYear').value;
    return entries.filter(e => e.statut === 'validee' && String(e.date_operation).startsWith(year)).map(e => ({ Date:e.date_operation, Piece:e.piece, Libelle:e.libelle, Debit:e.compte_debit, Credit:e.compte_credit, Montant:Number(e.montant) }));
  }
  $('exportJournalXlsx').onclick = () => downloadXlsx('Journal_SML', reportRows(), 'Journal');
  $('exportBalanceXlsx').onclick = () => {
    const balances = {};
    for (const e of reportRows()) { balances[e.Debit] = (balances[e.Debit] || 0) + e.Montant; balances[e.Credit] = (balances[e.Credit] || 0) - e.Montant; }
    const rows = accounts.map(a => { const balance = balances[a.numero_compte] || 0; return { Compte:a.numero_compte, Intitule:a.designation, Solde:balance, Debit:Math.max(0,balance), Credit:Math.max(0,-balance) }; });
    downloadXlsx('Balance_SML', rows, 'Balance');
  };
  function downloadXlsx(name, rows, sheet) {
    if (!window.XLSX) { msg('reportMsg', 'La bibliothèque Excel n’est pas chargée.', 'danger'); return; }
    const ws = XLSX.utils.json_to_sheet(rows), wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, sheet); XLSX.writeFile(wb, name + '_' + $('reportYear').value + '.xlsx');
  }
  $('exportJournalDocx').onclick = async () => {
    if (!window.docx) { msg('reportMsg', 'La bibliothèque Word n’est pas chargée.', 'danger'); return; }
    const rows = reportRows(), { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType } = docx;
    const body = rows.map(r => [r.Date,r.Piece,r.Libelle,r.Debit,r.Credit,money(r.Montant)].map(v => new TableCell({ children:[new Paragraph(String(v ?? ''))] })));
    const head = ['Date','Pièce','Libellé','Débit','Crédit','Montant'].map(v => new TableCell({ children:[new Paragraph({text:v,bold:true})] }));
    const table = new Table({ width:{size:100,type:WidthType.PERCENTAGE}, rows:[new TableRow({children:head}), ...body.map(cells => new TableRow({children:cells}))] });
    const d = new Document({ sections:[{ children:[new Paragraph({text:'ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)',heading:1}),new Paragraph({text:'Journal comptable – Exercice '+$('reportYear').value,heading:2}),table] }] });
    saveBlob(await Packer.toBlob(d), 'Journal_SML_' + $('reportYear').value + '.docx');
  };
  $('exportBalanceDocx').onclick = () => msg('reportMsg', 'L’export Word de la balance sera ajouté après validation de sa mise en page. L’export Excel est disponible.', 'danger');
  function saveBlob(blob,name) { const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); }

  if (setup()) {
    sb.auth.getSession().then(({data}) => { if (data.session) { session=data.session; enter(); } });
    sb.auth.onAuthStateChange((_event, s) => { session=s; });
  }
})();
