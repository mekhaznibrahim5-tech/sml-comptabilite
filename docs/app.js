
(() => {
  'use strict';
  const cfg = window.SML_CONFIG || {};
  const $ = id => document.getElementById(id);
  let sb = null, session = null, accounts = [], journals = [], entries = [], articles = [], movements = [];
  let editingEntryId = null;
  let exerciseCheck = null;
  const ACTIF_LINES = [{"code": "218010", "label": "Equipements sportifs"}, {"code": "512010", "label": "Banque"}, {"code": "530010", "label": "Caisse"}, {"code": "411010001", "label": "adherant ramdani nadjib"}, {"code": "421010", "label": "Salaires entreneur boussahssah"}, {"code": "445010", "label": "Impôts et taxes"}, {"code": "411010002", "label": "adherant darouache rabah"}, {"code": "411010003", "label": "adherant mamech amhamed"}, {"code": "411010004", "label": "adherant bettaher fodil"}, {"code": "411010005", "label": "adherant bettaher fodil 2"}, {"code": "411010006", "label": "adherant saf1"}, {"code": "411010007", "label": "adherant saf2"}, {"code": "411010008", "label": "adherant mouhoub lamine"}, {"code": "411010009", "label": "adherant bouzegza moussa"}, {"code": "411010010", "label": "adherant elamraoui haroun"}, {"code": "411010011", "label": "adherant roumane youcef1"}, {"code": "411010012", "label": "adherant roumane youcef 2"}, {"code": "411010013", "label": "adherant chichiou toufik"}, {"code": "411010014", "label": "adherant bouzegza yacine"}, {"code": "411010015", "label": "adherant sellam kamel"}, {"code": "411010016", "label": "adherant djedi mohamed walid"}, {"code": "411010017", "label": "adherant khalfi mohamed 1"}, {"code": "411010018", "label": "adherant khalfi mohamed 2"}, {"code": "411010019", "label": "adherant damdoum karim"}, {"code": "411010020", "label": "adherant cherifi abd el raouf"}, {"code": "411010021", "label": "adherant ferhat imad"}, {"code": "411010022", "label": "adherant kara zinou"}, {"code": "411010023", "label": "adherant boudjelti mohamed"}, {"code": "411010024", "label": "adherant mirimi baraa"}, {"code": "411010025", "label": "adherant mokadem abd elslam"}, {"code": "411010026", "label": "adherant mekhazni mohamed wassim"}, {"code": "411010027", "label": "adherant rebouh hocine"}, {"code": "411010028", "label": "adherant ouachene hamza"}, {"code": "411010029", "label": "adherant bouzetine mohamed sami"}, {"code": "411010030", "label": "adherant bouzetine mohamed rassim"}, {"code": "411010031", "label": "adherant bousba adel"}, {"code": "411010032", "label": "adherant redjdal omar"}, {"code": "411010033", "label": "adherant bouguerne lotfi"}, {"code": "411010034", "label": "adherant boukrif aamr"}, {"code": "411010035", "label": "adherant boudjerda salim"}, {"code": "411010036", "label": "adherant nemir mohamed iyad"}, {"code": "411010037", "label": "adherant nemir abd moumen anes"}, {"code": "411010038", "label": "adherant belatreche rassim yasser"}, {"code": "411010039", "label": "adherant belatrech nassim"}, {"code": "411010040", "label": "adherant fredj abd el rahman"}, {"code": "411010041", "label": "adherant boukabous ahmed yassine"}, {"code": "411010042", "label": "adherant oukil abd el ouadoud"}, {"code": "411010043", "label": "adherant boussaidani abd el rahman"}, {"code": "411010044", "label": "adherant labandji ayad abd elssalem"}, {"code": "411010045", "label": "Adherant mazouzi yasser"}, {"code": "411010046", "label": "Adherant mazouzi akram"}, {"code": "411010047", "label": "adherant karouni mohamed hossam eddine "}, {"code": "411010048", "label": "adherant bouchnak sami idriss"}, {"code": "411010049", "label": "adherant chabi mahdi "}, {"code": "411010050", "label": "adherant djaadi ilyass chahine"}, {"code": "411010051", "label": "adherant cherif ahmed"}, {"code": "411010052", "label": "adherant radjai iyad"}, {"code": "411010053", "label": "adherant khalfi ouail abd ellah"}, {"code": "411010054", "label": "adherant amrani abd el rahim"}, {"code": "411010055", "label": "adherant rouibi djad"}, {"code": "411010056", "label": "adherant tas mohamed akram"}, {"code": "411010057", "label": "adherant saadaoui anes zaid"}, {"code": "411010058", "label": "adherant lounici mohamed"}, {"code": "411010059", "label": "adherant malki aymen"}, {"code": "411010060", "label": "adherant amrani djaouad"}, {"code": "411010061", "label": "adherant bachi mohamed amine"}, {"code": "411010062", "label": "adherant niyar youcef"}, {"code": "411010063", "label": "adherant saadoudi iyad"}, {"code": "411010064", "label": "adherant nasef nassim"}, {"code": "411010065", "label": "adherant sayoud adem"}, {"code": "411010066", "label": "adherant kertous mohamed amine"}, {"code": "411010067", "label": "adherant hambli ilyas mohamed adem"}, {"code": "411010068", "label": "adherant amrani alaa eddine"}, {"code": "411010069", "label": "adherant maidi abd elillah"}, {"code": "411010070", "label": "adherant maidi amir sif eleddine"}, {"code": "411010071", "label": "adherant hamadache mohamed amir"}, {"code": "411010072", "label": "adherant aliouache anes"}, {"code": "411010073", "label": "adherant aliouache nazim nacer eddine"}, {"code": "411010074", "label": "adherant aliouache mohamed fadi"}, {"code": "411010075", "label": "Adherant oukil adem"}, {"code": "411010076", "label": "adherant oukil taki"}, {"code": "411010077", "label": "adherant roumene mohamed anes "}, {"code": "411010078", "label": "Adherant mouhouche ahmed idriss "}, {"code": "411010079", "label": "adherant taha ilyass"}, {"code": "411010080", "label": "adherant mouhouche mohamed ameur"}, {"code": "411010081", "label": "adherant mouhouche anes"}, {"code": "411010082", "label": "adherant mouhouche mahdi abd elhamid"}, {"code": "411010083", "label": "adherant janane mohamed abd elmalek"}, {"code": "411010084", "label": "adherant ferhat abd elghani"}, {"code": "411010085", "label": "Adherant hini rayenne"}, {"code": "411010086", "label": "adherant moknin abd erraouf"}, {"code": "411010087", "label": "adherant tigrine abd eljalil"}, {"code": "411010088", "label": "adherant zrarek wassim raid"}, {"code": "411010089", "label": "adherant boussahaki riad"}, {"code": "411010090", "label": "adherant chilali akrem"}, {"code": "411010091", "label": "adherant ghazel mohamed yassine"}, {"code": "411010092", "label": "Adherant teur adel"}, {"code": "411010093", "label": "adherant teur djaoued"}, {"code": "411010094", "label": "adherant kandi youcef"}, {"code": "411010095", "label": "adherant khadhar raid    "}, {"code": "411010096", "label": "adherant hadjal raid mohamed"}, {"code": "411010097", "label": "adherant driche mahdi"}, {"code": "411010098", "label": "ADHERANT CHIKH YANES"}, {"code": "411010099", "label": "adherant khaloufi imad"}, {"code": "411010100", "label": "Aderant bouzidi ouail"}, {"code": "411010101", "label": "adherant bouhali mohamed rassim"}, {"code": "411010102", "label": "adherant amrani abd erhman"}, {"code": "411010103", "label": "adherant tass haithem"}, {"code": "411010104", "label": "adherant guenoune abd elbariaa"}, {"code": "411010105", "label": "adherant ait messaoud assil"}, {"code": "411010106", "label": "adherant khelili khaled"}, {"code": "411010107", "label": "adherant khelili chihab"}, {"code": "411010108", "label": "adherant hamana mohamed islam"}, {"code": "411010109", "label": "adherant barahmi mohamed mishal"}, {"code": "411010110", "label": "adherant nacef djaoued"}, {"code": "411010111", "label": "adherant achich taym"}, {"code": "411010112", "label": "adherant bouchemla louai abd el rahman"}, {"code": "411010113", "label": "adherant boudjaadi saber"}, {"code": "411010114", "label": "adherant laaribi mohamed islam"}, {"code": "411010115", "label": "adherant massaoudi mohamed achref"}, {"code": "411010116", "label": "ADHERANT BABA KHOYA MOHAMED ISLAM"}];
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

  $('loginBtn').type = 'button';

$('loginBtn').onclick = async () => {
  const btn = $('loginBtn');
  btn.disabled = true;
  msg('loginMsg', 'Connexion en cours...', '');

  try {
    if (!sb && !setup()) return;

    const { data, error } = await sb.auth.signInWithPassword({
      email: $('email').value.trim(),
      password: $('password').value
    });

    if (error) {
      msg('loginMsg', 'Connexion refusée : ' + error.message, 'danger');
      return;
    }

    session = data.session;
    await enter();

  } catch (error) {
    msg('loginMsg', 'Erreur technique : ' + error.message, 'danger');
  } finally {
    btn.disabled = false;
  }
};
  async function enter() {
    $('login').classList.add('hidden'); $('app').classList.remove('hidden');
    $('userLabel').textContent = 'SML Comptabilité';
    await loadAll();
    loadLiteraryReport();
    loadAssemblyMinutes();
  }

  document.querySelectorAll('[data-tab]').forEach(btn => btn.onclick = () => {
    document.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('active', x === btn));
    ['dashboard','exercise','journal','plancomptable','grandlivre','balance','stock','reports'].forEach(tab => $('tab-' + tab).classList.toggle('hidden', tab !== btn.dataset.tab));
  });

  // Bouton Retour disponible depuis tous les modules : retour au tableau de bord.
  $('returnBtn').onclick = () => document.querySelector('[data-tab="dashboard"]').click();

  async function loadAll() {
    await loadAccounts();
    await loadJournals();
    await Promise.all([loadEntries(), loadStock(), loadPeriods()]);
    $('entryForm').elements.date_ecriture.value = today;
    $('moveForm').elements.date_mouvement.value = today;
    await updatePieceCounter();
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
    renderPlanComptable();
  }

  async function loadJournals() {
    const { data, error } = await sb.from('journaux').select('id,code,libelle,type_journal,actif').eq('actif', true).order('code');
    if (error) {
      journals = [];
      msg('journalMsg', 'Chargement des journaux impossible : ' + error.message + '. Exécutez d’abord le script supabase/migration_journaux.sql dans Supabase.', 'danger');
      $('entryForm').elements.journal_id.innerHTML = '<option value="">Table des journaux non configurée</option>';
      return;
    }
    journals = data || [];
    $('entryForm').elements.journal_id.innerHTML = '<option value="">Sélectionner le journal approprié</option>' + journals.map(j => `<option value="${esc(j.id)}">${esc(j.code)} – ${esc(j.libelle)}</option>`).join('');

    msg('journalMsg', journals.length + ' journal(aux) actif(s). Chaque nouvelle écriture doit être affectée à l’un d’eux.', 'success');
  }

  let pieceCounterRequest = 0;
  async function updatePieceCounter() {
    const form = $('entryForm');
    if (!form || editingEntryId) return;
    const journalId = String(form.elements.journal_id.value || '');
    const date = String(form.elements.date_ecriture.value || '');
    const field = form.elements.numero_piece;
    if (!journalId || !date) { field.value = ''; return; }
    const journal = journals.find(j => String(j.id) === journalId);
    if (!journal) { field.value = ''; return; }
    const requestId = ++pieceCounterRequest;
    const year = date.slice(0, 4);
    const prefix = journal.code + '-' + year + '-';
    field.value = 'Calcul…';
    // Lire toutes les pièces du journal/exercice, y compris les anciens formats
    // (001, 002) et les pièces déjà préfixées (COT-2026-0001).
    const { data, error } = await sb.from('journal')
      .select('piece')
      .eq('journal_id', journalId)
      .gte('date_operation', year + '-01-01')
      .lte('date_operation', year + '-12-31')
      .range(0, 9999);
    if (requestId !== pieceCounterRequest) return;
    if (error) {
      field.value = '';
      msg('entryMsg', 'Génération du numéro de pièce impossible : ' + error.message, 'danger');
      return;
    }
    const maxNumber = (data || []).reduce((max, row) => {
      const match = String(row.piece || '').match(/(\d+)$/);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0);
    field.value = prefix + String(maxNumber + 1).padStart(4, '0');
  }

  $('entryForm').elements.journal_id.addEventListener('change', updatePieceCounter);
  $('entryForm').elements.date_ecriture.addEventListener('change', updatePieceCounter);

  function journalLabel(id) {
    const journal = journals.find(j => String(j.id) === String(id));
    return journal ? journal.code + ' – ' + journal.libelle : 'À affecter';
  }

  function suggestJournal(entry) {
    const debit = String(entry.compte_debit || '');
    const credit = String(entry.compte_credit || '');
    const accountsText = debit + ' ' + credit;
    const label = String(entry.libelle || '').normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase();
    const has = (re) => re.test(label);
    const findCode = code => journals.find(j => j.code === code)?.id || null;

    // Une mention explicite de cotisation prime sur le mode d'encaissement.
    if (has(/cotisation|adhesion|adherent|inscription|licence/)) return findCode('COT');
    if (/421|42[0-9]/.test(accountsText) || has(/salaire|paie|remuneration|entraineur|coach/)) return findCode('PAIE');
    if ((/^6/.test(debit) || /^6/.test(credit)) && (/^401/.test(debit) || /^401/.test(credit) || has(/achat|facture fournisseur|fourniture|equipement/))) return findCode('ACH');
    if (/^512/.test(debit) || /^512/.test(credit) || has(/virement bancaire|cheque|banque/)) return findCode('BQ');
    if (/^530/.test(debit) || /^530/.test(credit) || has(/caisse|espece|esp[eè]ces/)) return findCode('CAI');
    if ((/^6/.test(debit) || /^6/.test(credit)) && has(/achat|depense|fourniture|materiel/)) return findCode('ACH');
    return findCode('ATT');
  }

  function renderLegacyAssignments() {
    const target = $('legacyAssignmentRows');
    const panel = $('legacyAssignmentPanel');
    if (!target || !panel) return;
    const pending = entries.filter(e => {
      const j = journals.find(x => String(x.id) === String(e.journal_id));
      return !j || j.code === 'ATT';
    });
    if (!pending.length) {
      panel.hidden = true;
      target.innerHTML = '';
      return;
    }
    panel.hidden = false;
    target.innerHTML = pending.map(e => {
      const suggested = suggestJournal(e);
      const options = journals.map(j => '<option value="' + esc(j.id) + '"' + (String(j.id) === String(suggested) ? ' selected' : '') + '>' + esc(j.code + ' – ' + j.libelle) + '</option>').join('');
      const confidence = suggested && String(suggested) !== String(journals.find(j => j.code === 'ATT')?.id) ? 'Proposition à vérifier' : 'À analyser manuellement';
      return '<tr><td><input type="checkbox" class="legacy-check" data-id="' + esc(e.id) + '"' + (confidence === 'Proposition à vérifier' ? ' checked' : '') + '></td><td>' + esc(e.date_operation || '') + '</td><td>' + esc(e.piece || '') + '</td><td>' + esc(e.libelle || '') + '</td><td>' + esc(e.compte_debit || '') + '</td><td>' + esc(e.compte_credit || '') + '</td><td><select class="legacy-journal" data-id="' + esc(e.id) + '">' + options + '</select><small class="muted">' + confidence + '</small></td><td>' + money(e.montant) + '</td></tr>';
    }).join('');
    msg('legacyAssignmentMsg', pending.length + ' ancienne(s) écriture(s) à examiner. Les propositions doivent être vérifiées avant confirmation.', '');
  }

  $('confirmLegacyAssignments').onclick = async () => {
    const selected = [...document.querySelectorAll('.legacy-check:checked')];
    if (!selected.length) { msg('legacyAssignmentMsg', 'Cochez au moins une écriture après vérification de son journal.', 'danger'); return; }
    if (!confirm('Confirmer l’affectation au journal sélectionné pour ' + selected.length + ' écriture(s) ? Les montants, comptes, dates et libellés ne seront pas modifiés.')) return;
    const button = $('confirmLegacyAssignments');
    button.disabled = true;
    let done = 0, failed = [];
    try {
      for (const checkbox of selected) {
        const id = checkbox.dataset.id;
        const select = document.querySelector('.legacy-journal[data-id="' + CSS.escape(id) + '"]');
        const journalId = select?.value;
        if (!journalId || !journals.some(j => String(j.id) === String(journalId))) { failed.push(id); continue; }
        const { data, error } = await sb.from('journal').update({ journal_id: journalId }).eq('id', id).select('id').maybeSingle();
        if (error || !data) failed.push(id); else done++;
      }
      await loadEntries();
      renderLegacyAssignments();
      msg('legacyAssignmentMsg', done + ' écriture(s) affectée(s).' + (failed.length ? ' ' + failed.length + ' échec(s) : vérifiez les droits Supabase et réessayez.' : ' Affectation enregistrée.'), failed.length ? 'danger' : 'success');
    } finally {
      button.disabled = false;
    }
  };

  $('journalForm').onsubmit = async ev => {
    ev.preventDefault();
    const f = new FormData(ev.currentTarget);
    const libelle = String(f.get('libelle') || '').trim();
    const type = String(f.get('type_journal') || '').trim();
    const codeByType = { achats: 'ACH', cotisation: 'COT', banque: 'BQ', caisse: 'CAI', paie: 'PAIE', operations_diverses: 'OD', general: 'GEN', ventes_recettes: 'VEN', reouverture: 'REO' };
    const baseCode = codeByType[type] || '';
    if (!libelle || !type || !baseCode) { msg('journalMsg', 'Renseignez le nom et le type du journal.', 'danger'); return; }
    let code = baseCode;
    let suffix = 2;
    while (journals.some(j => j.code.toUpperCase() === code)) code = baseCode + suffix++;
    const { error } = await sb.from('journaux').insert({ code, libelle, type_journal: type, actif: true });
    if (error) { msg('journalMsg', 'Création du journal impossible : ' + error.message, 'danger'); return; }
    ev.currentTarget.reset();
    await loadJournals();
    msg('journalMsg', 'Journal ' + code + ' ajouté. Il est maintenant disponible dans la saisie.', 'success');
  };

  function renderPlanComptable() {
    const query = ($('accountSearch')?.value || '').trim().toLocaleLowerCase('fr');
    const rows = accounts.filter(a => !query || String(a.numero_compte).toLowerCase().includes(query) || String(a.designation).toLocaleLowerCase('fr').includes(query) || String(a.type_compte || '').toLocaleLowerCase('fr').includes(query));
    $('accountRows').innerHTML = rows.map(a => `<tr><td>${esc(a.numero_compte)}</td><td>${esc(a.designation)}</td><td>${esc(a.type_compte || '—')}</td><td>Actif</td><td><button type="button" class="secondary" data-edit-account="${esc(a.id)}">Modifier</button></td></tr>`).join('') || '<tr><td colspan="5">Aucun compte correspondant.</td></tr>';
    document.querySelectorAll('[data-edit-account]').forEach(button => button.onclick = () => editAccount(button.dataset.editAccount));
    msg('accountMsg', rows.length + ' compte(s) actif(s) affiché(s) sur ' + accounts.length + '.', '');
  }

  async function editAccount(id) {
    const account = accounts.find(a => String(a.id) === String(id));
    if (!account) return;
    const form = $('accountEditForm');
    form.elements.id.value = account.id;
    form.elements.numero_compte.value = account.numero_compte;
    form.elements.designation.value = account.designation;
    form.elements.type_compte.value = account.type_compte || '';
    form.classList.remove('hidden');
    $('accountEditHelp').textContent = 'Vérification de l’utilisation du compte dans les écritures…';
    const { count, error } = await sb.from('journal').select('id', { count: 'exact', head: true })
      .or('compte_debit.eq.' + account.numero_compte + ',compte_credit.eq.' + account.numero_compte);
    if (error) {
      form.elements.numero_compte.readOnly = true;
      $('accountEditHelp').textContent = 'Impossible de vérifier les écritures liées. Par sécurité, le numéro du compte est verrouillé. Le libellé et le type restent modifiables.';
    } else if ((count || 0) > 0) {
      form.elements.numero_compte.readOnly = true;
      $('accountEditHelp').textContent = 'Ce compte est utilisé dans ' + count + ' écriture(s). Son numéro est verrouillé pour préserver les références historiques. Vous pouvez modifier son libellé et son type.';
    } else {
      form.elements.numero_compte.readOnly = false;
      $('accountEditHelp').textContent = 'Aucune écriture ne référence ce compte : son numéro, son libellé et son type peuvent être modifiés.';
    }
    form.scrollIntoView({behavior:'smooth',block:'center'});
  }

  $('cancelAccountEdit').onclick = () => {
    $('accountEditForm').reset();
    $('accountEditForm').classList.add('hidden');
  };
  $('accountEditForm').onsubmit = async ev => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const id = String(form.elements.id.value || '');
    const numero = String(form.elements.numero_compte.value || '').trim();
    const designation = String(form.elements.designation.value || '').trim();
    const type = String(form.elements.type_compte.value || '').trim();
    const original = accounts.find(a => String(a.id) === id);
    if (!original || !numero || !designation || !type) {
      msg('accountMsg', 'Vérifiez le numéro, le libellé et le type du compte.', 'danger');
      return;
    }
    if (accounts.some(a => String(a.id) !== id && String(a.numero_compte) === numero)) {
      msg('accountMsg', 'Ce numéro de compte est déjà utilisé par un autre compte.', 'danger');
      return;
    }
    if (type !== String(original.type_compte || '') &&
        !confirm('Le changement du type peut modifier le classement dans les états financiers. Confirmez-vous cette modification ?')) return;
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
      const { error } = await sb.from('comptes').update({
        numero_compte: numero,
        designation,
        type_compte: type
      }).eq('id', id);
      if (error) throw error;
      form.reset();
      form.classList.add('hidden');
      await loadAccounts();
      msg('accountMsg', 'Compte modifié avec succès. Les écritures historiques n’ont pas été modifiées.', 'success');
    } catch (error) {
      msg('accountMsg', 'Modification impossible : ' + error.message, 'danger');
    } finally {
      submit.disabled = false;
    }
  };

  $('toggleAccountForm').onclick = () => {
    $('accountForm').classList.toggle('hidden');
    if (!$('accountForm').classList.contains('hidden')) $('accountForm').elements.numero_compte.focus();
  };
  $('accountSearch').addEventListener('input', renderPlanComptable);
  $('accountForm').onsubmit = async ev => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const f = new FormData(form);
    const numero = String(f.get('numero_compte') || '').trim();
    const designation = String(f.get('designation') || '').trim();
    const type = String(f.get('type_compte') || '').trim();
    if (!numero || !designation || !type) {
      msg('accountMsg', 'Renseignez le numéro, la désignation et le type du compte.', 'danger');
      return;
    }
    if (accounts.some(a => String(a.numero_compte) === numero)) {
      msg('accountMsg', 'Ce numéro de compte existe déjà dans le plan comptable.', 'danger');
      return;
    }
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
      const { error } = await sb.from('comptes').insert({
        numero_compte: numero,
        designation,
        type_compte: type,
        actif: true
      });
      if (error) throw error;
      form.reset();
      form.classList.add('hidden');
      await loadAccounts();
      msg('accountMsg', 'Compte ' + numero + ' ajouté avec succès au plan comptable.', 'success');
    } catch (error) {
      msg('accountMsg', 'Ajout impossible : ' + error.message + '. Vérifiez les droits d’accès et les champs obligatoires de la table comptes.', 'danger');
    } finally {
      submit.disabled = false;
    }
  };

  async function loadEntries() {
    const { data, error } = await sb.from('journal').select('id,date_operation,piece,libelle,compte_debit,compte_credit,montant,observation,origine,statut,created_by,validated_by,validated_at,journal_id').order('date_operation', { ascending: false }).limit(5000);
    if (error) { msg('entryMsg', 'Chargement du journal : ' + error.message, 'danger'); entries = []; return; }
    entries = data || [];
    renderLegacyAssignments();
    $('entries').innerHTML = entries.map(e => `<tr><td>${esc(e.date_operation)}</td><td>${esc(journalLabel(e.journal_id))}</td><td>${esc(e.piece)}</td><td>${esc(e.libelle)}</td><td>${esc(e.compte_debit)}</td><td>${esc(e.compte_credit)}</td><td>${money(e.montant)}</td><td>${esc(e.statut)}</td><td>${e.statut === 'brouillon' ? `<button type="button" class="secondary" data-edit="${esc(e.id)}">Modifier</button> <button type="button" class="secondary" data-valid="${esc(e.id)}">Valider</button> <button type="button" class="danger" data-delete="${esc(e.id)}">Supprimer</button>` : '<span class="muted">Écriture validée – non modifiable ni supprimable</span>'}</td></tr>`).join('');
    document.querySelectorAll('[data-valid]').forEach(b => b.onclick = () => validateEntry(b.dataset.valid));
    document.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => editEntry(b.dataset.edit));
    document.querySelectorAll('[data-delete]').forEach(b => b.onclick = () => deleteEntry(b.dataset.delete));
  }

  async function deleteEntry(id) {
    const entry = entries.find(e => e.id === id);
    if (!entry || entry.statut !== 'brouillon') {
      msg('entryMsg', 'Seules les écritures en brouillon peuvent être supprimées.', 'danger');
      return;
    }
    if (!confirm(`Confirmer la suppression du brouillon « ${entry.libelle} » (pièce ${entry.piece}) ? Cette action est définitive.`)) return;
    const { data, error } = await sb.from('journal').delete().eq('id', id).eq('statut', 'brouillon').select('id').maybeSingle();
    if (error) {
      msg('entryMsg', 'Suppression impossible : ' + error.message, 'danger');
      return;
    }
    if (!data) {
      msg('entryMsg', 'Aucune suppression effectuée : le brouillon a peut-être été validé entre-temps.', 'danger');
      await loadEntries();
      return;
    }
    if (editingEntryId === id) {
      editingEntryId = null;
      $('entryForm').reset();
      $('entrySubmitBtn').textContent = 'Enregistrer en brouillon';
      $('cancelEditBtn').hidden = true;
    }
    msg('entryMsg', 'Brouillon supprimé avec succès.', 'success');
    await loadEntries();
  }

  let periods = [];
  async function loadPeriods() {
    const { data, error } = await sb.from('periodes')
      .select('id,exercice,date_debut,date_fin,cloturee')
      .order('date_debut', { ascending: false });
    if (error) {
      msg('exerciseMsg', 'Lecture des exercices impossible : ' + error.message, 'danger');
      periods = [];
      return;
    }
    periods = data || [];
    const select = $('exercisePeriod');
    if (select) {
      select.innerHTML = '<option value="">' + (periods.length ? 'Choisir une période' : 'Aucune période comptable créée') + '</option>' +
        periods.map(p => '<option value="' + esc(p.id) + '">' +
          esc(p.exercice) + ' (' + esc(p.date_debut) + ' au ' + esc(p.date_fin) + ')' +
          (p.cloturee ? ' – clôturée' : ' – ouverte') + '</option>').join('');
    }

    const resultSelect = $('exerciseResultAccount');
    if (resultSelect) {
      const current = resultSelect.value;
      const resultAccounts = accounts.filter(a => String(a.numero_compte).startsWith('12') && String(a.numero_compte) !== '120026' && String(a.numero_compte) !== '120027');
      resultSelect.innerHTML = '<option value="">Sélectionner un compte classe 12</option>' + resultAccounts.map(a => '<option value="' + esc(a.numero_compte) + '">' + esc(a.numero_compte) + ' – ' + esc(a.designation) + '</option>').join('');
      if (resultAccounts.some(a => String(a.numero_compte) === current)) resultSelect.value = current;
    }
    exerciseCheck = null;
    $('closeExercise').disabled = true;
    $('reopenExercise').disabled = true;

    msg('exerciseMsg', periods.length ? periods.length + ' période(s) comptable(s) trouvée(s).' : 'Aucune période dans la table periodes. Il faut créer la période comptable avant de pouvoir clôturer ou rouvrir un exercice.', periods.length ? 'success' : 'danger');
  }

  $('previewExercise').onclick = async () => {
    const period = periods.find(p => String(p.id) === String($('exercisePeriod').value));
    if (!period) { msg('exerciseMsg', 'Sélectionnez une période.', 'danger'); return; }
    const year = String(period.exercice);
    const startDate = String(period.date_debut || year + '-01-01');
    const endDate = String(period.date_fin || year + '-12-31');
    const inPeriod = e => String(e.date_operation || '') >= startDate && String(e.date_operation || '') <= endDate;
    const periodEntriesForYear = entries.filter(e => e.statut === 'validee' && inPeriod(e));
    const balanceEntriesToDate = entries.filter(e => e.statut === 'validee' && String(e.date_operation || '') <= endDate);
    const drafts = entries.filter(e => e.statut === 'brouillon' && inPeriod(e));
    const journalTotals = new Map();
    const accountTotals = new Map();
    let class6Debit = 0, class6Credit = 0, class7Debit = 0, class7Credit = 0;
    const anomalies = [];
    for (const e of balanceEntriesToDate) {
      const amount = Number(e.montant || 0);
      const debit = String(e.compte_debit || ''), credit = String(e.compte_credit || '');
    }
    for (const e of periodEntriesForYear) {
      const amount = Number(e.montant || 0);
      const debit = String(e.compte_debit || ''), credit = String(e.compte_credit || '');
      const journal = journals.find(j => String(j.id) === String(e.journal_id));
      const key = journal ? journal.code + ' – ' + journal.libelle : 'Journal non identifié';
      if (!journal || !journal.actif) anomalies.push('Journal absent ou inactif – pièce ' + (e.piece || e.id));
      if (!(amount > 0) || !Number.isFinite(amount) || !debit || !credit || debit === credit) anomalies.push('Écriture invalide – pièce ' + (e.piece || e.id));
      if (!journalTotals.has(key)) journalTotals.set(key, { label:key, debit:0, credit:0, count:0 });
      const jt = journalTotals.get(key); jt.debit += amount; jt.credit += amount; jt.count++;
      for (const [number, side] of [[debit,'debit'],[credit,'credit']]) {
        if (!accountTotals.has(number)) {
          const account = accounts.find(x => String(x.numero_compte) === number);
          accountTotals.set(number, { number, label:account?.designation || '', debit:0, credit:0 });
        }
        accountTotals.get(number)[side] += amount;
      }
      if (/^6/.test(debit)) class6Debit += amount;
      if (/^6/.test(credit)) class6Credit += amount;
      if (/^7/.test(debit)) class7Debit += amount;
      if (/^7/.test(credit)) class7Credit += amount;
    }
    const rows = [...accountTotals.values()].filter(x => /^[1-5]/.test(x.number))
      .map(x => ({...x, solde:x.debit-x.credit}))
      .filter(x => Math.abs(x.solde) > 0.005)
      .sort((x,y) => x.number.localeCompare(y.number,'fr'));
    const debitNet = rows.reduce((s,x) => s + Math.max(0,x.solde),0);
    const creditNet = rows.reduce((s,x) => s + Math.max(0,-x.solde),0);
    const resultClass6 = class6Debit - class6Credit;
    const resultClass7 = class7Credit - class7Debit;
    const result = resultClass7 - resultClass6;

    // Deuxième méthode : Actif - Dettes - autres capitaux propres.
    // Les comptes 12 sont exclus des autres capitaux propres : ils représentent
    // le résultat de l'exercice ou son affectation, calculé séparément par les classes 6 et 7.
    const balanceDetails = rows.reduce((totals, x) => {
      const n = String(x.number);
      const debitBalance = Math.max(0, x.solde);
      const creditBalance = Math.max(0, -x.solde);
      if (/^[2345]/.test(n)) {
        totals.actif += debitBalance;
        if (/^[45]/.test(n)) totals.dettes += creditBalance;
      } else if (/^1/.test(n)) {
        if (/^1[567]/.test(n)) totals.dettes += creditBalance;
        else if (/^1[013489]/.test(n)) totals.autresCapitaux += creditBalance;
      }
      return totals;
    }, { actif:0, dettes:0, autresCapitaux:0 });
    const resultBilan = balanceDetails.actif - balanceDetails.dettes - balanceDetails.autresCapitaux;
    const ecartMethodes = result - resultBilan;
    const bilanReconciled = Math.round((Math.abs(ecartMethodes) + Number.EPSILON) * 100) / 100 === 0;


    const journalRows = [...journalTotals.values()].sort((a,b)=>a.label.localeCompare(b.label,'fr'));
    const journalBalanced = journalRows.every(x => Math.abs(x.debit-x.credit) < 0.005);
    // Contrôle global de la balance : comparer les mouvements de toutes les classes,
    // et non les seuls soldes nets des classes 1 à 5 (qui excluent le résultat non clôturé).
    const totalDebitMovements = [...accountTotals.values()].reduce((s,x) => s + x.debit, 0);
    const totalCreditMovements = [...accountTotals.values()].reduce((s,x) => s + x.credit, 0);
    const overallBalanced = Math.abs(totalDebitMovements-totalCreditMovements) < 0.005;
    exerciseCheck = { periodId:period.id, year, ok: !drafts.length && !anomalies.length && journalBalanced && overallBalanced && bilanReconciled, result };
    $('closeExercise').disabled = period.cloturee || !exerciseCheck.ok;
    $('reopenExercise').disabled = !period.cloturee;
    $('exercisePreview').innerHTML =
      '<h3>Contrôle comptable – Exercice ' + esc(year) + ' (' + esc(startDate) + ' au ' + esc(endDate) + ')</h3>' +
      '<p>Écritures validées : <b>' + periodEntriesForYear.length + '</b> · Brouillons en attente : <b>' + drafts.length + '</b></p>' +
      '<h4>1. Contrôle des journaux – Débit / Crédit</h4>' +
      '<div class="scroll"><table><thead><tr><th>Journal</th><th>Nombre d’écritures</th><th>Total débit (DA)</th><th>Total crédit (DA)</th><th>Écart</th><th>Contrôle</th></tr></thead><tbody>' +
      journalRows.map(x=>'<tr><td>'+esc(x.label)+'</td><td>'+x.count+'</td><td>'+money(x.debit)+'</td><td>'+money(x.credit)+'</td><td>'+money(x.debit-x.credit)+'</td><td>'+(Math.abs(x.debit-x.credit)<0.005?'Équilibré':'ANOMALIE')+'</td></tr>').join('') +
      '<tr><th>TOTAL</th><th>'+periodEntriesForYear.length+'</th><th>'+money(journalRows.reduce((s,x)=>s+x.debit,0))+'</th><th>'+money(journalRows.reduce((s,x)=>s+x.credit,0))+'</th><th>'+money(journalRows.reduce((s,x)=>s+x.debit-x.credit,0))+'</th><th>'+(journalBalanced?'Équilibré':'ANOMALIE')+'</th></tr></tbody></table></div>' +
      '<h4>2. Calcul du résultat comptable (classes 6 et 7)</h4>' +      '<p>Charges nettes – classe 6 : <b>'+money(resultClass6)+' DA</b> (débit '+money(class6Debit)+' – crédit '+money(class6Credit)+')</p>' +
      '<p>Produits nets – classe 7 : <b>'+money(resultClass7)+' DA</b> (crédit '+money(class7Credit)+' – débit '+money(class7Debit)+')</p>' +
      '<p><b>Résultat de l’exercice – méthode du compte de résultat : '+(result>=0?'Bénéfice':'Perte')+' de '+money(Math.abs(result))+' DA</b></p>' +
      '<h4>3. Vérification du résultat – Méthode du bilan</h4>' +
      '<p>Actif (soldes débiteurs des classes 2 à 5) : <b>'+money(balanceDetails.actif)+' DA</b></p>' +
      '<p>Dettes (soldes créditeurs des comptes de dettes et des classes 4 et 5) : <b>'+money(balanceDetails.dettes)+' DA</b></p>' +
      '<p>Autres capitaux propres (classe 1, hors comptes 12) : <b>'+money(balanceDetails.autresCapitaux)+' DA</b></p>' +
      '<p><b>Résultat selon le bilan = Actif − Dettes − Autres capitaux propres : '+(resultBilan>=0?'Bénéfice':'Perte')+' de '+money(Math.abs(resultBilan))+' DA</b></p>' +
      '<p><b>Écart entre les deux méthodes : '+money(ecartMethodes)+' DA – '+(bilanReconciled?'Rapprochement conforme':'ANOMALIE À ANALYSER (tolérance autorisée : 0,00 DA)')+'</b></p>' +
      '<h4>4. Soldes des comptes de bilan (classes 1 à 5)</h4>' +
      '<div class="scroll"><table><thead><tr><th>Compte</th><th>Désignation</th><th>Total débit</th><th>Total crédit</th><th>Solde débiteur</th><th>Solde créditeur</th></tr></thead><tbody>' +
      rows.map(x=>'<tr><td>'+esc(x.number)+'</td><td>'+esc(x.label)+'</td><td>'+money(x.debit)+'</td><td>'+money(x.credit)+'</td><td>'+money(Math.max(0,x.solde))+'</td><td>'+money(Math.max(0,-x.solde))+'</td></tr>').join('') +
      (rows.length?'':'<tr><td colspan="6">Aucun solde de bilan à reprendre.</td></tr>') +
      '</tbody><tfoot><tr><th colspan="4">Totaux des soldes nets</th><th>'+money(debitNet)+'</th><th>'+money(creditNet)+'</th></tr></tfoot></table></div>' +
      '<p><b>Total mouvements débit (toutes classes) : '+money(totalDebitMovements)+' DA · Total mouvements crédit (toutes classes) : '+money(totalCreditMovements)+' DA · '+(overallBalanced?'Balance générale équilibrée':'Balance générale déséquilibrée')+'</b></p>' +
      '<p class="muted">Le rapprochement compare le résultat des classes 6 et 7 au calcul Actif − Dettes − Autres capitaux propres. Les comptes 12 sont exclus des autres capitaux propres afin de ne pas intégrer deux fois le résultat de l’exercice. Vérifier le classement des comptes, les écritures d’inventaire, les amortissements, provisions et régularisations avant toute clôture. Ce contrôle est un indicateur de cohérence et ne remplace pas la validation du bilan selon le plan comptable du club.</p>';
    if (drafts.length) msg('exerciseMsg','Contrôle incomplet : '+drafts.length+' brouillon(s) restent à traiter avant clôture.','danger');
    else if (anomalies.length) msg('exerciseMsg','Anomalies détectées : '+anomalies.length+' écriture(s) ou journal(aux) à vérifier.','danger');
    else if (!journalBalanced || !overallBalanced || !bilanReconciled) msg('exerciseMsg','Contrôle non conforme : '+(!journalBalanced?'équilibre des journaux. ':'')+(!overallBalanced?'balance générale des mouvements. ':'')+(!bilanReconciled?'écart entre résultat des classes 6/7 et méthode du bilan (tolérance 0,00 DA).':''),'danger');
    else msg('exerciseMsg','Journaux équilibrés. Résultat calculé : '+(result>=0?'bénéfice ':'perte ')+money(Math.abs(result))+' DA. Les écritures d’inventaire et de régularisation doivent être confirmées avant clôture.','success');
  };

  $('closeExercise').onclick = async () => {
    const period = periods.find(p => String(p.id) === String($('exercisePeriod').value));
    const counterpart = String($('exerciseResultAccount').value || '');
    if (!period || !exerciseCheck || exerciseCheck.periodId !== period.id || !exerciseCheck.ok) {
      msg('exerciseMsg', 'Relancez le contrôle et corrigez toutes les anomalies avant la clôture.', 'danger'); return;
    }
    if (!counterpart) { msg('exerciseMsg', 'Sélectionnez le compte de contrepartie de classe 12.', 'danger'); return; }
    const target = '1200' + String(period.exercice).slice(-2);
    if (!accounts.some(a => String(a.numero_compte) === target)) {
      msg('exerciseMsg', 'Le compte de clôture ' + target + ' est absent ou inactif. Aucun compte n’a été créé automatiquement.', 'danger'); return;
    }
    if (!confirm('Confirmez-vous la CLÔTURE DÉFINITIVE de l’exercice ' + period.exercice + ' ? Cette opération génèrera l’écriture de résultat et verrouillera la période.')) return;
    const btn = $('closeExercise'); btn.disabled = true; msg('exerciseMsg', 'Clôture définitive en cours…');
    const { data, error } = await sb.rpc('sml_cloturer_exercice', { p_period_id: Number(period.id), p_compte_classe12: counterpart });
    if (error) { msg('exerciseMsg', 'Clôture non effectuée : ' + error.message, 'danger'); btn.disabled = false; return; }
    msg('exerciseMsg', data?.message || 'Exercice clôturé définitivement.', 'success');
    exerciseCheck = null; await loadPeriods(); await loadEntries(); fillYears(); updateDashboard();
    $('exercisePreview').innerHTML = '';
  };
  $('reopenExercise').onclick = async () => {
    const period = periods.find(p => String(p.id) === String($('exercisePeriod').value));
    if (!period || !period.cloturee) { msg('exerciseMsg', 'La période source doit être clôturée avant sa réouverture.', 'danger'); return; }
    const nextYear = Number(period.exercice) + 1;
    if (!confirm('Créer l’exercice ' + nextYear + ' et générer les à-nouveaux au 01/01/' + nextYear + ' dans le journal REO ? Les écritures historiques seront conservées.')) return;
    const btn = $('reopenExercise'); btn.disabled = true; msg('exerciseMsg', 'Création de l’exercice suivant et génération des à-nouveaux…');
    const { data, error } = await sb.rpc('sml_reouvrir_exercice', { p_period_id: Number(period.id) });
    if (error) { msg('exerciseMsg', 'Réouverture non effectuée : ' + error.message, 'danger'); btn.disabled = false; return; }
    msg('exerciseMsg', data?.message || ('Exercice ' + nextYear + ' créé et réouvert avec les à-nouveaux REO.'), 'success');
    await loadPeriods(); await loadEntries(); fillYears(); updateDashboard();
    const created = periods.find(p => Number(p.exercice) === nextYear);
    if (created) $('exercisePeriod').value = String(created.id);
    $('exercisePreview').innerHTML = '';
  };

  async function getOpenPeriod(date) {
    const { data, error } = await sb.from('periodes').select('id,exercice,date_debut,date_fin,cloturee').eq('cloturee', false).lte('date_debut', date).gte('date_fin', date).limit(1).maybeSingle();
    if (error) throw error;
    return data;
  }

  $('entryForm').onsubmit = async ev => {
    ev.preventDefault();
    const f = new FormData(ev.target), debit = String(f.get('debit')), credit = String(f.get('credit')), amount = Number(f.get('montant'));
    const journalId = String(f.get('journal_id') || '');
    if (!journals.some(j => String(j.id) === journalId && j.actif)) { msg('entryMsg', 'Sélectionnez obligatoirement un journal actif pour cette écriture.', 'danger'); return; }
    if (!debit || !credit || debit === credit) { msg('entryMsg', 'Sélectionnez deux comptes différents.', 'danger'); return; }
    if (!(amount > 0) || !Number.isFinite(amount)) { msg('entryMsg', 'Le montant doit être strictement positif.', 'danger'); return; }
    if (!accounts.some(a => a.numero_compte === debit) || !accounts.some(a => a.numero_compte === credit)) { msg('entryMsg', 'Un compte sélectionné ne figure plus dans le plan comptable actif.', 'danger'); return; }
    let period;
    try { period = await getOpenPeriod(f.get('date_ecriture')); } catch (e) { msg('entryMsg', 'Vérification de la période impossible : ' + e.message, 'danger'); return; }
    if (!period) { msg('entryMsg', 'Aucune période comptable ouverte ne couvre cette date. Vérifiez la table periodes.', 'danger'); return; }
    const row = { date_operation: f.get('date_ecriture'), piece: f.get('numero_piece'), libelle: f.get('libelle'), journal_id: journalId, compte_debit: debit, compte_credit: credit, montant: amount, observation: f.get('observation') || null };
    if (editingEntryId) {
      const id = editingEntryId;
      const { data, error } = await sb.from('journal').update(row).eq('id', id).eq('statut', 'brouillon').select('id').maybeSingle();
      if (error) { msg('entryMsg', 'Modification impossible : ' + error.message, 'danger'); return; }
      if (!data) { msg('entryMsg', 'Modification refusée : le brouillon n’existe plus ou a déjà été validé. Rechargez le journal.', 'danger'); return; }
      editingEntryId = null;
      $('entrySubmitBtn').textContent = 'Enregistrer en brouillon';
      $('cancelEditBtn').hidden = true;
      ev.target.reset(); ev.target.elements.date_ecriture.value = today;
      msg('entryMsg', 'Brouillon modifié avec succès.', 'success');
    } else {
      const insertRow = { ...row, origine: 'manuelle', statut: 'brouillon', created_by: session.user.id };
      const { error } = await sb.from('journal').insert(insertRow);
      if (error) { msg('entryMsg', 'Enregistrement impossible : ' + error.message, 'danger'); return; }
      // Conserver le journal et la date pour que le compteur propose immédiatement la pièce suivante.
      const savedJournalId = String(f.get('journal_id') || '');
      const savedDate = String(f.get('date_ecriture') || today);
      ev.target.reset();
      ev.target.elements.date_ecriture.value = savedDate;
      ev.target.elements.journal_id.value = savedJournalId;
      msg('entryMsg', 'Écriture enregistrée en brouillon dans le journal.', 'success');
    }
    await loadEntries(); await updatePieceCounter(); fillYears(); updateDashboard();
  };

  function editEntry(id) {
    const entry = entries.find(e => String(e.id) === String(id));
    if (!entry || entry.statut !== 'brouillon') {
      msg('entryMsg', 'Seules les écritures en brouillon peuvent être modifiées.', 'danger');
      return;
    }
    const form = $('entryForm');
    editingEntryId = entry.id;
    form.elements.date_ecriture.value = entry.date_operation || '';
    form.elements.numero_piece.value = entry.piece || '';
    form.elements.libelle.value = entry.libelle || '';
    form.elements.journal_id.value = String(entry.journal_id || '');
    form.elements.debit.value = String(entry.compte_debit || '');
    form.elements.credit.value = String(entry.compte_credit || '');
    form.elements.montant.value = entry.montant ?? '';
    form.elements.observation.value = entry.observation || '';
    $('entrySubmitBtn').textContent = 'Enregistrer les modifications';
    $('cancelEditBtn').hidden = false;
    msg('entryMsg', 'Modification du brouillon – vérifiez les informations puis enregistrez.', 'success');
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  $('cancelEditBtn').onclick = () => {
    editingEntryId = null;
    $('entryForm').reset();
    $('entryForm').elements.date_ecriture.value = today;
    $('entrySubmitBtn').textContent = 'Enregistrer en brouillon';
    updatePieceCounter();
    $('cancelEditBtn').hidden = true;
    updatePieceCounter();
    msg('entryMsg', 'Modification annulée. Le brouillon initial est conservé.', '');
  };

  async function validateEntry(id) {
    const { error } = await sb.from('journal').update({ statut: 'validee', validated_by: session.user.id, validated_at: new Date().toISOString() }).eq('id', id).eq('statut', 'brouillon');
    if (error) { msg('entryMsg', 'Validation impossible : ' + error.message, 'danger'); return; }
    msg('entryMsg', 'Écriture validée.', 'success'); await loadEntries(); await updatePieceCounter(); fillYears(); updateDashboard();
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
    const options = years.sort().reverse().map(y => `<option value="${esc(y)}">${esc(y)}</option>`).join('');
    for (const id of ['reportYear','ledgerYear','balanceYear']) { if ($(id)) { const old = $(id).value; $(id).innerHTML = options; if (years.includes(old)) $(id).value = old; } }
    fillLedgerAccounts();
  }
  function reportRows() {
    const year = $('reportYear').value;
    return entries.filter(e => e.statut === 'validee' && String(e.date_operation).startsWith(year)).map(e => ({ Date:e.date_operation, Journal:journalLabel(e.journal_id), Piece:e.piece, Libelle:e.libelle, Debit:e.compte_debit, Credit:e.compte_credit, Montant:Number(e.montant) }));
  }
  $('exportJournalXlsx').onclick = () => downloadXlsx('Journal_SML', reportRows(), 'Journal');
  function printTabularReport(title, columns, rows, year, landscape = true) {
    const w = window.open('', '_blank');
    if (!w) { msg('reportMsg', 'Autorisez les fenêtres contextuelles pour ouvrir l’aperçu avant impression.', 'danger'); return; }
    const head = columns.map(c => '<th>' + esc(c.label) + '</th>').join('');
    const body = rows.map(r => '<tr>' + columns.map(c => '<td class="' + (c.numeric ? 'num' : '') + '">' + esc(c.format ? c.format(r[c.key]) : (r[c.key] ?? '')) + '</td>').join('') + '</tr>').join('');
    w.document.open();
    w.document.write('<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>' + esc(title) + '</title><style>body{font:11px Arial,sans-serif;color:#111;margin:14mm}h1,h2{text-align:center;margin:0 0 8px}h1{font-size:16px}h2{font-size:14px}table{border-collapse:collapse;width:100%;margin-top:14px}th,td{border:1px solid #444;padding:5px;vertical-align:top}th{background:#eee}.num{text-align:right;white-space:nowrap}tr{page-break-inside:avoid}@page{size:A4 ' + (landscape ? 'landscape' : 'portrait') + ';margin:10mm}.toolbar{text-align:center;margin-bottom:14px}@media print{.toolbar{display:none}}</style></head><body><div class="toolbar"><button onclick="window.print()">Imprimer</button> <button onclick="window.close()">Fermer</button></div><h1>ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)</h1><h2>' + esc(title) + ' – Exercice ' + esc(year) + '</h2><table><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table></body></html>');
    w.document.close(); w.focus();
  }
  $('printJournalReport').onclick = () => {
    const rows = reportRows();
    printTabularReport('JOURNAL COMPTABLE', [
      {key:'Date',label:'Date'}, {key:'Journal',label:'Journal'}, {key:'Piece',label:'Pièce'},
      {key:'Libelle',label:'Libellé'}, {key:'Debit',label:'Débit'}, {key:'Credit',label:'Crédit'},
      {key:'Montant',label:'Montant (DA)',numeric:true,format:money}
    ], rows, $('reportYear').value, true);
  };
  $('printBalanceReport').onclick = () => {
    const {rows,sum} = balanceRows($('reportYear').value);
    const data = [...rows, {Compte:'TOTAL',Intitule:'',Total_Debit:sum.debit,Total_Credit:sum.credit,Solde_Debiteur:sum.sd,Solde_Crediteur:sum.sc}];
    printTabularReport('BALANCE GÉNÉRALE', [
      {key:'Compte',label:'N° compte'}, {key:'Intitule',label:'Intitulé'},
      {key:'Total_Debit',label:'Total débit',numeric:true,format:money},
      {key:'Total_Credit',label:'Total crédit',numeric:true,format:money},
      {key:'Solde_Debiteur',label:'Solde débiteur',numeric:true,format:money},
      {key:'Solde_Crediteur',label:'Solde créditeur',numeric:true,format:money}
    ], data, $('reportYear').value, true);
  };
  function periodEntries(year) { return entries.filter(e => e.statut === 'validee' && String(e.date_operation || '').startsWith(String(year))); }
  function balanceRows(year) {
  const totals = new Map(
    accounts.map(a => [
      String(a.numero_compte),
      { debit: 0, credit: 0, designation: a.designation }
    ])
  );

  for (const e of periodEntries(year)) {
    const amount = Number(e.montant || 0);
    const debit = String(e.compte_debit);
    const credit = String(e.compte_credit);

    if (!totals.has(debit))
      totals.set(debit, { debit: 0, credit: 0, designation: debit });

    if (!totals.has(credit))
      totals.set(credit, { debit: 0, credit: 0, designation: credit });

    totals.get(debit).debit += amount;
    totals.get(credit).credit += amount;
  }

  const rows = [...totals.entries()]
    .map(([code, t]) => ({
      Compte: code,
      Intitule: t.designation,
      Total_Debit: t.debit,
      Total_Credit: t.credit,
      Solde_Debiteur: Math.max(0, t.debit - t.credit),
      Solde_Crediteur: Math.max(0, t.credit - t.debit)
    }))
    .filter(r => r.Total_Debit > 0 || r.Total_Credit > 0);

  const sum = rows.reduce((v, r) => ({
    debit: v.debit + r.Total_Debit,
    credit: v.credit + r.Total_Credit,
    sd: v.sd + r.Solde_Debiteur,
    sc: v.sc + r.Solde_Crediteur
  }), { debit: 0, credit: 0, sd: 0, sc: 0 });

  return { rows, sum };
}
  
  $('exportBalanceXlsx').onclick = () => {
    const {rows,sum} = balanceRows($('reportYear').value);
    downloadXlsx('Balance_SML', [...rows, {Compte:'TOTAL',Intitule:'',Total_Debit:sum.debit,Total_Credit:sum.credit,Solde_Debiteur:sum.sd,Solde_Crediteur:sum.sc}], 'Balance', $('reportYear').value);
  };
  function downloadXlsx(name, rows, sheet, year = $('reportYear').value) {
    if (!window.XLSX) { msg('reportMsg', 'La bibliothèque Excel n’est pas chargée.', 'danger'); return; }
    const ws = XLSX.utils.json_to_sheet(rows), wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, sheet); XLSX.writeFile(wb, name + '_' + year + '.xlsx');
  }
  $('exportJournalDocx').onclick = async () => {
    if (!window.docx) { msg('reportMsg', 'La bibliothèque Word n’est pas chargée.', 'danger'); return; }
    const rows = reportRows(), { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType } = docx;
    const body = rows.map(r => [r.Date,r.Journal,r.Piece,r.Libelle,r.Debit,r.Credit,money(r.Montant)].map(v => new TableCell({ children:[new Paragraph(String(v ?? ''))] })));
    const head = ['Date','Journal','Pièce','Libellé','Débit','Crédit','Montant'].map(v => new TableCell({ children:[new Paragraph({text:v,bold:true})] }));
    const table = new Table({ width:{size:100,type:WidthType.PERCENTAGE}, rows:[new TableRow({children:head}), ...body.map(cells => new TableRow({children:cells}))] });
    const d = new Document({ sections:[{ children:[new Paragraph({text:'ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)',heading:1}),new Paragraph({text:'Journal comptable – Exercice '+$('reportYear').value,heading:2}),table] }] });
    saveBlob(await Packer.toBlob(d), 'Journal_SML_' + $('reportYear').value + '.docx');
  };
  $('exportBalanceDocx').onclick = () => exportBalanceWord($('reportYear').value, 'reportMsg');
  function fillLedgerAccounts() {
    const sel = $('ledgerAccount'); if (!sel) return;
    const previous = new Set(Array.from(sel.selectedOptions || []).map(o => o.value));
    sel.innerHTML = accounts.map(a => `<option value="${esc(a.numero_compte)}">${esc(a.numero_compte)} – ${esc(a.designation)}</option>`).join('');
    Array.from(sel.options).forEach(o => { o.selected = previous.has(o.value); });
  }
  function selectedLedgerAccounts() {
    return Array.from($('ledgerAccount').selectedOptions || []).map(o => o.value).filter(Boolean);
  }
  function ledgerRows(year, account) {
    let running = 0;
    return periodEntries(year).filter(e => String(e.compte_debit) === String(account) || String(e.compte_credit) === String(account))
      .sort((a,b) => String(a.date_operation).localeCompare(String(b.date_operation)) || String(a.piece).localeCompare(String(b.piece)))
      .map(e => {
        const debit = String(e.compte_debit) === String(account) ? Number(e.montant || 0) : 0;
        const credit = String(e.compte_credit) === String(account) ? Number(e.montant || 0) : 0;
        running += debit - credit;
        return {Date:e.date_operation, Journal:journalLabel(e.journal_id), Piece:e.piece, Libelle:e.libelle, Debit:debit, Credit:credit, Solde:running};
      });
  }
  function ledgerBalanceColumns(balance) {
    const value = Number(balance || 0);
    return {Solde_Debiteur: Math.max(0, value), Solde_Crediteur: Math.max(0, -value)};
  }
  function renderLedger() {
    const year = $('ledgerYear').value, selected = selectedLedgerAccounts();
    if (!selected.length) {
      msg('ledgerMsg','Sélectionnez un ou plusieurs comptes (maintenez Ctrl pour sélectionner plusieurs comptes).','danger');
      $('ledgerResult').innerHTML=''; return [];
    }
    const groups = selected.map(account => {
      const rows = ledgerRows(year, account);
      const acc = accounts.find(a => String(a.numero_compte) === String(account));
      const total = rows.reduce((v,r)=>({d:v.d+r.Debit,c:v.c+r.Credit}),{d:0,c:0});
      return {account, designation:acc?.designation || '', rows, total, closing:rows.length ? rows[rows.length-1].Solde : 0};
    });
    $('ledgerResult').innerHTML = groups.map(g => `<section class="ledger-account"><h3>${esc(g.account)} – ${esc(g.designation)}</h3>${g.rows.length ? `<table><thead><tr><th>Date</th><th>Journal</th><th>Pièce</th><th>Libellé</th><th>Débit (DA)</th><th>Crédit (DA)</th><th>Solde débiteur (DA)</th><th>Solde créditeur (DA)</th></tr></thead><tbody>${g.rows.map(r=>`<tr><td>${esc(r.Date)}</td><td>${esc(r.Journal)}</td><td>${esc(r.Piece)}</td><td>${esc(r.Libelle)}</td><td>${money(r.Debit)}</td><td>${money(r.Credit)}</td><td>${money(ledgerBalanceColumns(r.Solde).Solde_Debiteur)}</td><td>${money(ledgerBalanceColumns(r.Solde).Solde_Crediteur)}</td></tr>`).join('')}<tr><th colspan="3">TOTAL</th><th>${money(g.total.d)}</th><th>${money(g.total.c)}</th><th>${money(ledgerBalanceColumns(g.closing).Solde_Debiteur)}</th><th>${money(ledgerBalanceColumns(g.closing).Solde_Crediteur)}</th></tr></tbody></table>` : '<p class="muted">Aucun mouvement validé pour ce compte sur cet exercice.</p>'}</section>`).join('');
    const movementCount = groups.reduce((n,g)=>n+g.rows.length,0);
    msg('ledgerMsg', `${selected.length} compte(s) affiché(s) – ${movementCount} mouvement(s) validé(s) – Exercice ${year}. Chaque compte conserve son calcul de solde cumulatif interne ; l’affichage distingue les soldes débiteurs et créditeurs.`, 'success');
    return groups;
  }
  $('showLedger').onclick = renderLedger;
  $('exportLedgerXlsx').onclick = () => {
    const groups=renderLedger(); if(!groups.length) return;
    const rows=groups.flatMap(g=>[
      {Compte:g.account,Intitule:g.designation,Date:'',Piece:'',Libelle:'',Debit:'',Credit:'',Solde_Debiteur:'',Solde_Crediteur:''},
      ...g.rows.map(r=>({Compte:g.account,Intitule:g.designation,Date:r.Date,Piece:r.Piece,Libelle:r.Libelle,Debit:r.Debit,Credit:r.Credit,...ledgerBalanceColumns(r.Solde)})),
      {Compte:g.account,Intitule:'TOTAL',Date:'',Piece:'',Libelle:'',Debit:g.total.d,Credit:g.total.c,...ledgerBalanceColumns(g.closing)}
    ]);
    downloadXlsx('Grand_Livre_SML_'+$('ledgerYear').value,rows,'Grand Livre',$('ledgerYear').value);
  };
  $('exportLedgerDocx').onclick = async () => {
    const groups=renderLedger(); if(!groups.length) return;
    if(!window.docx){msg('ledgerMsg','La bibliothèque Word n’est pas chargée.','danger');return;}
    const {Document,Packer,Paragraph,Table,TableRow,TableCell,WidthType}=docx;
    const children=[new Paragraph({text:'ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)',heading:1}),new Paragraph({text:'GRAND LIVRE – Exercice '+$('ledgerYear').value,heading:2})];
    for (const g of groups) {
      children.push(new Paragraph({text:g.account+' – '+g.designation,heading:3}));
      const head=['Date','Journal','Pièce','Libellé','Débit (DA)','Crédit (DA)','Solde débiteur (DA)','Solde créditeur (DA)'].map(v=>new TableCell({children:[new Paragraph({text:v,bold:true})]}));
      const body=g.rows.map(r=>[r.Date,r.Journal,r.Piece,r.Libelle,money(r.Debit),money(r.Credit),money(ledgerBalanceColumns(r.Solde).Solde_Debiteur),money(ledgerBalanceColumns(r.Solde).Solde_Crediteur)].map(v=>new TableCell({children:[new Paragraph(String(v??''))]})));
      body.push(['TOTAL','','',money(g.total.d),money(g.total.c),money(ledgerBalanceColumns(g.closing).Solde_Debiteur),money(ledgerBalanceColumns(g.closing).Solde_Crediteur)].map(v=>new TableCell({children:[new Paragraph(String(v))]})));
      const table=new Table({width:{size:100,type:WidthType.PERCENTAGE},rows:[new TableRow({children:head}),...body.map(c=>new TableRow({children:c}))]});
      children.push(table);
    }
    const d=new Document({sections:[{children}]});
    saveBlob(await Packer.toBlob(d),'Grand_Livre_SML_'+$('ledgerYear').value+'.docx');
  };
  function renderBalance(year) {
    const {rows,sum}=balanceRows(year);
    $('balanceResult').innerHTML=`<table><thead><tr><th>N° compte</th><th>Intitulé</th><th>Total débit (DA)</th><th>Total crédit (DA)</th><th>Solde débiteur (DA)</th><th>Solde créditeur (DA)</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.Compte)}</td><td>${esc(r.Intitule)}</td><td>${money(r.Total_Debit)}</td><td>${money(r.Total_Credit)}</td><td>${money(r.Solde_Debiteur)}</td><td>${money(r.Solde_Crediteur)}</td></tr>`).join('')}<tr><th colspan="2">TOTAL</th><th>${money(sum.debit)}</th><th>${money(sum.credit)}</th><th>${money(sum.sd)}</th><th>${money(sum.sc)}</th></tr></tbody></table>`;
    const balanced=Math.abs(sum.debit-sum.credit)<0.005;
    msg('balanceMsg',`Exercice ${year} – ${balanced?'Balance équilibrée':'Écart débit/crédit : '+money(sum.debit-sum.credit)+' DA'}. ${periodEntries(year).length} écriture(s) validée(s). Les à-nouveaux ne sont pas inclus.`,balanced?'success':'danger');
    return {rows,sum};
  }
  $('showBalance').onclick = () => renderBalance($('balanceYear').value);
  $('exportBalanceTabXlsx').onclick = () => { const {rows,sum}=renderBalance($('balanceYear').value); downloadXlsx('Balance_SML',[...rows,{Compte:'TOTAL',Intitule:'',Total_Debit:sum.debit,Total_Credit:sum.credit,Solde_Debiteur:sum.sd,Solde_Crediteur:sum.sc}],'Balance',$('balanceYear').value); };
  async function exportBalanceWord(year, messageId) {
    if(!window.docx){msg(messageId,'La bibliothèque Word n’est pas chargée.','danger');return;}
    const {rows,sum}=balanceRows(year), {Document,Packer,Paragraph,Table,TableRow,TableCell,WidthType}=docx;
    const head=['N° compte','Intitulé','Total débit','Total crédit','Solde débiteur','Solde créditeur'].map(v=>new TableCell({children:[new Paragraph({text:v,bold:true})]}));
    const body=rows.map(r=>[r.Compte,r.Intitule,money(r.Total_Debit),money(r.Total_Credit),money(r.Solde_Debiteur),money(r.Solde_Crediteur)].map(v=>new TableCell({children:[new Paragraph(String(v??''))]})));
    body.push(['TOTAL','',money(sum.debit),money(sum.credit),money(sum.sd),money(sum.sc)].map(v=>new TableCell({children:[new Paragraph(String(v))]})));
    const table=new Table({width:{size:100,type:WidthType.PERCENTAGE},rows:[new TableRow({children:head}),...body.map(c=>new TableRow({children:c}))]});
    const d=new Document({sections:[{children:[new Paragraph({text:'ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)',heading:1}),new Paragraph({text:'BALANCE GÉNÉRALE – Exercice '+year,heading:2}),table]}]});
    saveBlob(await Packer.toBlob(d),'Balance_SML_'+year+'.docx');
  }
  $('exportBalanceTabDocx').onclick = () => exportBalanceWord($('balanceYear').value,'balanceMsg');
  $('printLedger').onclick = () => {
    const groups = renderLedger();
    if (!groups.length) return;
    const w = window.open('', '_blank');
    if (!w) {
      msg('ledgerMsg', 'Autorisez les fenêtres contextuelles pour ouvrir l’aperçu avant impression.', 'danger');
      return;
    }
    const year = $('ledgerYear').value;
    const sections = groups.map(g => {
      const rows = g.rows.map(r => {
        const b = ledgerBalanceColumns(r.Solde);
        return `<tr><td>${esc(r.Date)}</td><td>${esc(r.Piece)}</td><td class="label">${esc(r.Libelle)}</td><td>${money(r.Debit)}</td><td>${money(r.Credit)}</td><td>${money(b.Solde_Debiteur)}</td><td>${money(b.Solde_Crediteur)}</td></tr>`;
      }).join('');
      const closing = ledgerBalanceColumns(g.closing);
      return `<section class="account"><h2>${esc(g.account)} – ${esc(g.designation)}</h2><table><thead><tr><th>Date</th><th>Journal</th><th>Pièce</th><th>Libellé</th><th>Débit (DA)</th><th>Crédit (DA)</th><th>Solde débiteur (DA)</th><th>Solde créditeur (DA)</th></tr></thead><tbody>${rows}<tr class="total"><th colspan="3">TOTAL</th><th>${money(g.total.d)}</th><th>${money(g.total.c)}</th><th>${money(closing.Solde_Debiteur)}</th><th>${money(closing.Solde_Crediteur)}</th></tr></tbody></table>${g.rows.length ? '' : '<p>Aucun mouvement validé pour ce compte sur cet exercice.</p>'}</section>`;
    }).join('');
    w.document.open();
    w.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Grand Livre SML – ${esc(year)}</title><style>
      body{font:11px Arial,sans-serif;color:#111;margin:12mm}
      .print-toolbar{display:flex;justify-content:center;gap:12px;margin:0 0 16px}
      .print-toolbar button{font: bold 14px Arial,sans-serif;padding:10px 22px;border:0;border-radius:5px;background:#155eef;color:#fff;cursor:pointer}
      @media print{.print-toolbar{display:none}}
      h1{text-align:center;font-size:17px;margin:0 0 6px}
      .subtitle{text-align:center;font-size:14px;margin:0 0 18px}
      h2{font-size:13px;margin:14px 0 7px}
      table{border-collapse:collapse;width:100%;table-layout:auto}
      th,td{border:1px solid #555;padding:5px;text-align:right;vertical-align:top}
      th{background:#eee}
      td.label{text-align:left;min-width:110px}
      .total{font-weight:bold}
      .account{margin-bottom:18px;page-break-inside:auto}
      tr{page-break-inside:avoid}
      @page{size:A4 landscape;margin:10mm}
      @media print{body{margin:0}}
    </style></head><body><div class="print-toolbar"><button type="button" onclick="if(window.smlPrint){window.smlPrint.print()}else{window.focus();window.print()}">Imprimer le Grand Livre</button><button type="button" onclick="window.close();">Fermer</button></div><h1>ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)</h1><p class="subtitle">GRAND LIVRE – Exercice ${esc(year)}</p>${sections}</body></html>`);
    w.document.close();
    w.focus();
    // Impression lancée par le bouton via le processus principal Electron.

  };
  $('printBalance').onclick = () => {
    const year = $('balanceYear').value, {rows,sum} = balanceRows(year);
    const data = [...rows, {Compte:'TOTAL',Intitule:'',Total_Debit:sum.debit,Total_Credit:sum.credit,Solde_Debiteur:sum.sd,Solde_Crediteur:sum.sc}];
    printTabularReport('BALANCE GÉNÉRALE', [
      {key:'Compte',label:'N° compte'}, {key:'Intitule',label:'Intitulé'},
      {key:'Total_Debit',label:'Total débit',numeric:true,format:money},
      {key:'Total_Credit',label:'Total crédit',numeric:true,format:money},
      {key:'Solde_Debiteur',label:'Solde débiteur',numeric:true,format:money},
      {key:'Solde_Crediteur',label:'Solde créditeur',numeric:true,format:money}
    ], data, year, true);
  };

  $('showBilanActif').onclick = renderBilanActif;
  $('exportBilanActifXlsx').onclick = () => {
    const rows = selectedActifRows();
    if (!rows.length) { msg('reportMsg','Aucun solde actif à présenter pour cet exercice.','danger'); return; }
    downloadXlsx('Bilan_Actif_SML', rows, 'Bilan Actif');
  };
  $('exportBilanActifDocx').onclick = async () => {
    if (!window.docx) { msg('reportMsg','La bibliothèque Word n’est pas chargée.','danger'); return; }
    const rows = selectedActifRows();
    const { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType } = docx;
    const cells = rows.map(r => [r.Compte,r.Désignation,money(r.Solde_DA)].map(v => new TableCell({children:[new Paragraph(String(v ?? ''))]})));
    const head = ['Compte','Désignation','Solde (DA)'].map(v => new TableCell({children:[new Paragraph({text:v,bold:true})]}));
    const table = new Table({width:{size:100,type:WidthType.PERCENTAGE},rows:[new TableRow({children:head}),...cells.map(c=>new TableRow({children:c}))]});
    const d = new Document({sections:[{children:[new Paragraph({text:'ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)',heading:1}),new Paragraph({text:'BILAN — ACTIF',heading:2}),new Paragraph('Exercice '+$('reportYear').value+' – Situation au 31/12/'+$('reportYear').value),table]}]});
    saveBlob(await Packer.toBlob(d),'Bilan_Actif_SML_'+$('reportYear').value+'.docx');
  };
  function groupFinancialRows(rows, selectorId, amountField) {
    const digits = $(selectorId)?.value;
    if (digits !== '3') return rows;
    const result = [], groups = new Map();
    for (const row of rows) {
      const code = String(row.Compte || '').trim();
      const amount = row[amountField];
      if (!code || amount === null || amount === undefined || !/^\d+$/.test(code)) {
        result.push(row);
        continue;
      }
      const prefix = code.slice(0, 3);
      const category = String(row.Rubrique || '');
      const key = prefix + '|' + category;
      if (!groups.has(key)) {
        const accountingLabels = {
          '218':'Autres immobilisations corporelles',
          '411':'Adhérant (client)',
          '421':'Personnel - rémunérations dues',
          '445':'État - impôts et taxes',
          '512':'Banques',
          '530':'Caisse'
        };
        const referenceAccount = accounts
          .filter(a => String(a.numero_compte || '').trim().startsWith(prefix))
          .sort((a,b) => String(a.numero_compte).trim().length - String(b.numero_compte).trim().length)[0];
        const designation = accountingLabels[prefix] || referenceAccount?.designation || ('Compte ' + prefix);
        const grouped = {...row, Compte:prefix, Désignation:designation, [amountField]:0};
        groups.set(key, grouped);
        result.push(grouped);
      }
      groups.get(key)[amountField] += Number(amount || 0);
    }
    return result;
  }
  function selectedActifRows() { return groupFinancialRows(bilanActifRows(), 'actifGrouping', 'Solde_DA'); }
  function selectedPassifRows() { return groupFinancialRows(bilanPassifRows(), 'passifGrouping', 'Montant_DA'); }
  function selectedResultatRows() { return groupFinancialRows(compteResultatRows(), 'resultatGrouping', 'Montant_DA'); }

  function bilanActifRows() {
    const year = $('reportYear').value;
    // Actif = soldes débiteurs nets des classes 2 et 3 (immobilisations/stocks)
    // et des classes 4 et 5 (créances et disponibilités). Les soldes créditeurs
    // des classes 2/3 sont conservés en négatif (ex. amortissements).
    const immo = accountRowsByClass(year,['2','3'],'debit',true).map(r=>({
      Compte:r.Compte,Désignation:r.Désignation,Solde_DA:r.Montant_DA
    }));
    const actifOrder = ['411','421','445','530','512'];
    const circulant = accountRowsByClass(year,['4','5'],'debit',false).map(r=>({
      Compte:r.Compte,Désignation:r.Désignation,Solde_DA:r.Montant_DA
    })).sort((a,b)=>{
      const pa=actifOrder.indexOf(String(a.Compte).slice(0,3));      const pb=actifOrder.indexOf(String(b.Compte).slice(0,3));
      return (pa<0?actifOrder.length:pa)-(pb<0?actifOrder.length:pb)
        || String(a.Compte).localeCompare(String(b.Compte),undefined,{numeric:true});
    });
    const totalImmo=immo.reduce((s,r)=>s+r.Solde_DA,0);
    const totalCirc=circulant.reduce((s,r)=>s+r.Solde_DA,0);
    return [
      {Compte:'',Désignation:'IMMOBILISATIONS ET STOCKS',Solde_DA:null},...immo,
      {Compte:'',Désignation:'TOTAL IMMOBILISATIONS ET STOCKS',Solde_DA:totalImmo},
      {Compte:'',Désignation:'ACTIF CIRCULANT ET TRÉSORERIE',Solde_DA:null},...circulant,
      {Compte:'',Désignation:'TOTAL ACTIF CIRCULANT ET TRÉSORERIE',Solde_DA:totalCirc},
      {Compte:'',Désignation:'TOTAL GÉNÉRAL ACTIF',Solde_DA:totalImmo+totalCirc}
    ];
  }
  function renderBilanActif() {
    const rows=selectedActifRows();
    $('bilanActifResult').innerHTML='<div class="scroll"><table><thead><tr><th>Compte</th><th>Désignation</th><th>Solde (DA)</th></tr></thead><tbody>'+rows.map(r=>`<tr><td>${esc(r.Compte)}</td><td>${esc(r.Désignation)}</td><td>${r.Solde_DA===null?'':money(r.Solde_DA)}</td></tr>`).join('')+'</tbody></table></div>';
    msg('reportMsg','Bilan Actif calculé à partir des écritures validées jusqu’au 31/12/'+$('reportYear').value+'. Les soldes créditeurs éventuels sur comptes d’actif doivent être analysés.','success');
  }

  // États complémentaires : soldes cumulés à la date de clôture et résultat de l'exercice.
  function balancesAsOf(cutoff) {
    const sums = new Map(accounts.map(a => [String(a.numero_compte), {debit:0,credit:0}]));
    for (const e of entries) {
      if (e.statut !== 'validee' || !e.date_operation || e.date_operation > cutoff) continue;
      const amount = Number(e.montant || 0);
      const d = String(e.compte_debit), c = String(e.compte_credit);
      if (!sums.has(d)) sums.set(d,{debit:0,credit:0});
      if (!sums.has(c)) sums.set(c,{debit:0,credit:0});
      sums.get(d).debit += amount; sums.get(c).credit += amount;
    }
    return sums;
  }
  function accountRowsByClass(year, classes, mode, includeNegative = false) {
    const sums = balancesAsOf(String(year) + '-12-31');
    return accounts.filter(a => classes.includes(String(a.numero_compte).trim().charAt(0))).map(a => {
      const t=sums.get(String(a.numero_compte)) || {debit:0,credit:0};
      const net=t.debit-t.credit;
      const amount=mode==='debit'?net:-net;
      return {Compte:String(a.numero_compte),Désignation:a.designation,Montant_DA:includeNegative?amount:Math.max(0,amount)};
    }).filter(r=>includeNegative?Math.abs(r.Montant_DA)>0.00001:r.Montant_DA>0.00001)
      .sort((a,b)=>a.Compte.localeCompare(b.Compte,undefined,{numeric:true}));
  }
  function bilanPassifRows() {
    const year=$('reportYear').value;
    // Les capitaux propres sont présentés en solde net : un solde débiteur
    // (déficit/report débiteur) diminue le total du passif.
    const capitaux=accountRowsByClass(year,['1'],'credit',true);
    const dettes=accountRowsByClass(year,['4'],'credit');
    const tresorerie=accountRowsByClass(year,['5'],'credit');
    const cr=compteResultatRows();
    const resultat=cr.find(r=>r.Rubrique==='RÉSULTAT NET DE L’EXERCICE')?.Montant_DA || 0;
    const total = rows => rows.reduce((s,r)=>s+Number(r.Montant_DA||0),0);
    const totalCapitaux=total(capitaux)+resultat;
    const totalDettes=total(dettes);
    const totalTresorerie=total(tresorerie);
    const totalPassif=totalCapitaux+totalDettes+totalTresorerie;
    const totalActif=(bilanActifRows().find(r=>r.Désignation==='TOTAL GÉNÉRAL ACTIF')||{}).Solde_DA||0;
    return [
      {Compte:'',Désignation:'CAPITAUX PROPRES',Montant_DA:null},...capitaux,
      {Compte:'',Désignation:'Résultat net de l’exercice',Montant_DA:resultat},
      {Compte:'',Désignation:'TOTAL CAPITAUX PROPRES',Montant_DA:totalCapitaux},
      {Compte:'',Désignation:'DETTES',Montant_DA:null},...dettes,
      {Compte:'',Désignation:'TOTAL DETTES',Montant_DA:totalDettes},
      {Compte:'',Désignation:'TRÉSORERIE PASSIVE',Montant_DA:null},...tresorerie,
      {Compte:'',Désignation:'TOTAL TRÉSORERIE PASSIVE',Montant_DA:totalTresorerie},
      {Compte:'',Désignation:'TOTAL GÉNÉRAL PASSIF',Montant_DA:totalPassif}
    ];
  }
  function compteResultatRows() {
    const year=$('reportYear').value;
    const sums=new Map(accounts.map(a=>[String(a.numero_compte),{debit:0,credit:0}]));
    for(const e of periodEntries(year)){
      const amount=Number(e.montant||0),d=String(e.compte_debit),c=String(e.compte_credit);
      if(!sums.has(d))sums.set(d,{debit:0,credit:0}); if(!sums.has(c))sums.set(c,{debit:0,credit:0});
      sums.get(d).debit+=amount; sums.get(c).credit+=amount;
    }
    const charges=accounts.filter(a=>String(a.numero_compte).trim().startsWith('6')).map(a=>{const t=sums.get(String(a.numero_compte))||{debit:0,credit:0};return {Compte:String(a.numero_compte),Désignation:a.designation,Montant_DA:Math.max(0,t.debit-t.credit)};}).filter(r=>r.Montant_DA>0.00001);
    const produits=accounts.filter(a=>String(a.numero_compte).trim().startsWith('7')).map(a=>{const t=sums.get(String(a.numero_compte))||{debit:0,credit:0};return {Compte:String(a.numero_compte),Désignation:a.designation,Montant_DA:Math.max(0,t.credit-t.debit)};}).filter(r=>r.Montant_DA>0.00001);
    const totalCharges=charges.reduce((s,r)=>s+r.Montant_DA,0),totalProduits=produits.reduce((s,r)=>s+r.Montant_DA,0),resultat=totalProduits-totalCharges;
    return [
      {Compte:'',Rubrique:'CHARGES',Désignation:'CHARGES',Montant_DA:null},
      ...charges.map(r=>({Compte:r.Compte,Rubrique:'Charge',Désignation:r.Désignation,Montant_DA:r.Montant_DA})),
      {Compte:'',Rubrique:'TOTAL CHARGES',Désignation:'TOTAL CHARGES',Montant_DA:totalCharges},
      {Compte:'',Rubrique:'PRODUITS',Désignation:'PRODUITS',Montant_DA:null},
      ...produits.map(r=>({Compte:r.Compte,Rubrique:'Produit',Désignation:r.Désignation,Montant_DA:r.Montant_DA})),
      {Compte:'',Rubrique:'TOTAL PRODUITS',Désignation:'TOTAL PRODUITS',Montant_DA:totalProduits},
      {Compte:'',Rubrique:'RÉSULTAT NET DE L’EXERCICE',Désignation:resultat>=0?'Bénéfice':'Perte',Montant_DA:resultat}
    ];
  }
  function renderFinancialTable(target, rows, title) {
    const el = $(target);
    if (!el) throw new Error('Zone d’affichage introuvable : ' + target);
    if (!Array.isArray(rows)) throw new Error('Les données de l’état financier ne sont pas valides.');
    const year = $('reportYear')?.value || String(new Date().getFullYear());
    el.innerHTML = `<h3>${esc(title)} – Exercice ${esc(year)}</h3><div class="scroll"><table><thead><tr><th>Compte</th><th>Rubrique / Désignation</th><th>Montant (DA)</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${esc(r.Compte||'')}</td><td>${esc(r.Désignation||r.Rubrique||'')}</td><td>${r.Montant_DA===null || r.Montant_DA===undefined ? '' : money(r.Montant_DA)}</td></tr>`).join('')}</tbody></table></div>`;
    if (!rows.length) el.insertAdjacentHTML('beforeend', '<p class="muted">Aucune ligne à afficher pour cet exercice.</p>');
  }
  function runFinancialReport(target, title, buildRows, successMessage) {
    const output = $(target);
    try {
      if (output) output.innerHTML = '';
      const rows = buildRows();
      renderFinancialTable(target, rows, title);
      msg('reportMsg', successMessage, 'success');
      return rows;
    } catch (error) {
      const message = error && error.message ? error.message : String(error);
      if (output) output.innerHTML = `<p class="msg danger">Impossible d’afficher cet état : ${esc(message)}</p>`;
      msg('reportMsg', 'Erreur lors du calcul de l’état financier : ' + message, 'danger');
      console.error('SML financial report error:', error);
      return [];
    }
  }
  function renderBilanPassif(){
    const year=$('reportYear')?.value || String(new Date().getFullYear());
    return runFinancialReport('bilanPassifResult','BILAN – PASSIF',selectedPassifRows,'Bilan Passif calculé pour l’exercice '+year+'. Vérifier le rapprochement avec le modèle Excel source avant validation.');
  }
  function renderCompteResultat(){
    const year=$('reportYear')?.value || String(new Date().getFullYear());
    return runFinancialReport('compteResultatResult','COMPTE DE RÉSULTAT',selectedResultatRows,'Compte de Résultat calculé pour l’exercice '+year+'.');
  }
  function financialExportRows(rows){return rows.map(r=>({Compte:r.Compte||'',Rubrique:r.Désignation||r.Rubrique||'',Montant_DA:r.Montant_DA===null?'':r.Montant_DA}));}
  function exportFinancialXlsx(file,rows,sheet){if(!rows.length){msg('reportMsg','Aucune donnée à exporter.','danger');return;}downloadXlsx(file,financialExportRows(rows),sheet);}
  async function exportFinancialDocx(file,title,rows){
    if(!window.docx){msg('reportMsg','La bibliothèque Word n’est pas chargée.','danger');return;}
    const {Document,Packer,Paragraph,Table,TableRow,TableCell,WidthType}=docx;
    const head=['Compte','Rubrique / Désignation','Montant (DA)'].map(v=>new TableCell({children:[new Paragraph({text:v,bold:true})]}));
    const body=rows.map(r=>[r.Compte||'',r.Désignation||r.Rubrique||'',r.Montant_DA===null?'':money(r.Montant_DA)].map(v=>new TableCell({children:[new Paragraph(String(v))]})));
    const table=new Table({width:{size:100,type:WidthType.PERCENTAGE},rows:[new TableRow({children:head}),...body.map(c=>new TableRow({children:c}))]});
    const d=new Document({sections:[{children:[new Paragraph({text:'ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)',heading:1}),new Paragraph({text:title,heading:2}),new Paragraph('Exercice '+$('reportYear').value+' – Situation au 31/12/'+$('reportYear').value),table]}]});
    saveBlob(await Packer.toBlob(d),file+'_'+$('reportYear').value+'.docx');
  }
  function printFinancial(title,rows){
    const w=window.open('','_blank');if(!w){msg('reportMsg','Autorisez les fenêtres contextuelles pour imprimer cet état.','danger');return;}
    const body=rows.map(r=>`<tr><td>${esc(r.Compte||'')}</td><td>${esc(r.Désignation||r.Rubrique||'')}</td><td class="num">${r.Montant_DA===null?'':money(r.Montant_DA)}</td></tr>`).join('');
    w.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font:12px Arial,sans-serif;color:#111;margin:22mm 18mm}h1{text-align:center;font-size:16px;margin:0 0 8px}h2{text-align:center;font-size:14px;margin:0 0 6px}.date{text-align:center;margin-bottom:18px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #444;padding:6px}th{background:#eee}.num{text-align:right;white-space:nowrap}@page{size:A4 portrait;margin:15mm}</style></head><body><h1>ACADÉMIE SPORTIVE MADINET LAKHDARIA (SML)</h1><h2>${esc(title)}</h2><div class="date">Exercice ${esc($('reportYear').value)} – Situation au 31/12/${esc($('reportYear').value)}</div><table><thead><tr><th>Compte</th><th>Rubrique / Désignation</th><th>Montant (DA)</th></tr></thead><tbody>${body}</tbody></table><script>window.onload=()=>window.print()<\/script></body></html>`);w.document.close();
  }
  const passifButton = $('showBilanPassif');
  if (passifButton) { passifButton.type = 'button'; passifButton.addEventListener('click', ev => { ev.preventDefault(); renderBilanPassif(); }); }
  $('exportBilanPassifXlsx').onclick=()=>exportFinancialXlsx('Bilan_Passif_SML',selectedPassifRows(),'Bilan Passif');
  $('exportBilanPassifDocx').onclick=()=>exportFinancialDocx('Bilan_Passif_SML','BILAN – PASSIF',selectedPassifRows());
  $('printBilanPassif').onclick=()=>printFinancial('BILAN – PASSIF',selectedPassifRows());
  const resultButton = $('showCompteResultat');
  if (resultButton) { resultButton.type = 'button'; resultButton.addEventListener('click', ev => { ev.preventDefault(); renderCompteResultat(); }); }
  $('exportCompteResultatXlsx').onclick=()=>exportFinancialXlsx('Compte_Resultat_SML',selectedResultatRows(),'Compte de Résultat');
  $('exportCompteResultatDocx').onclick=()=>exportFinancialDocx('Compte_Resultat_SML','COMPTE DE RÉSULTAT',selectedResultatRows());
  $('printCompteResultat').onclick=()=>printFinancial('COMPTE DE RÉSULTAT',selectedResultatRows());
  $('printBilanActif').onclick=()=>printFinancial('BILAN – ACTIF',selectedActifRows().map(r=>({Compte:r.Compte,Désignation:r.Désignation,Montant_DA:r.Solde_DA})));


  // Rapport financier annuel en arabe : calculé exclusivement à partir des écritures validées.
  function arabicFinancialReportData() {
    const year = String($('reportYear').value);
    const period = periodEntries(year).filter(e => e.statut === 'validee');
    const accountMap = new Map(accounts.map(a => [String(a.numero_compte), a]));
    const label = code => String(accountMap.get(String(code))?.designation || 'Compte ' + code);
    const sum = rows => rows.reduce((v,r)=>v+Number(r.amount||0),0);
    const detail = (prefix, mode) => {
      const totals = new Map();
      for (const e of period) {
        const amount=Number(e.montant||0), d=String(e.compte_debit), c=String(e.compte_credit);
        const code=mode==='credit'?c:d;
        if(!code.startsWith(prefix)) continue;
        totals.set(code,(totals.get(code)||0)+amount);
      }
      return [...totals.entries()].map(([code,amount])=>({code,label:label(code),amount}))
        .filter(x=>x.amount>0.00001).sort((a,b)=>a.code.localeCompare(b.code,undefined,{numeric:true}));
    };
    const revenue=detail('7','credit'), expenses=detail('6','debit');
    const cashIn=new Map(), cashOut=new Map(), treasuryIn=new Map(), treasuryOut=new Map();
    for(const e of period){
      const amount=Number(e.montant||0), d=String(e.compte_debit), c=String(e.compte_credit);
      if(d.startsWith('5')&&!c.startsWith('5')){
        cashIn.set(c,(cashIn.get(c)||0)+amount);
        treasuryIn.set(d,(treasuryIn.get(d)||0)+amount);
      } else if(c.startsWith('5')&&!d.startsWith('5')){
        cashOut.set(d,(cashOut.get(d)||0)+amount);
        treasuryOut.set(c,(treasuryOut.get(c)||0)+amount);
      }
    }
    const grouped=(map)=>[...map.entries()].map(([code,amount])=>({code,label:label(code),amount}))
      .filter(x=>x.amount>0.00001).sort((a,b)=>a.code.localeCompare(b.code,undefined,{numeric:true}));
    const asOf = cutoff => {
      const map=new Map();
      for(const e of entries){
        if(e.statut!=='validee'||!e.date_operation||e.date_operation>cutoff)continue;
        const amount=Number(e.montant||0),d=String(e.compte_debit),c=String(e.compte_credit);
        if(!map.has(d))map.set(d,{debit:0,credit:0});
        if(!map.has(c))map.set(c,{debit:0,credit:0});
        map.get(d).debit+=amount; map.get(c).credit+=amount;
      }
      return map;
    };
    const previous=asOf(String(Number(year)-1)+'-12-31'), closing=asOf(year+'-12-31');
    const balance=(map,code)=>{const t=map.get(String(code))||{debit:0,credit:0};return t.debit-t.credit;};
    const classRows=(prefix,map,side)=>accounts.filter(a=>String(a.numero_compte).startsWith(prefix)).map(a=>{
      const raw=balance(map,a.numero_compte), amount=side==='credit'?-raw:raw;
      return {code:String(a.numero_compte),label:String(a.designation||a.numero_compte),amount};
    }).filter(x=>x.amount>0.00001).sort((a,b)=>a.code.localeCompare(b.code,undefined,{numeric:true}));
    const treasury=accounts.filter(a=>String(a.numero_compte).startsWith('5')).map(a=>{
      const code=String(a.numero_compte), opening=balance(previous,code);
      const receipts=treasuryIn.get(code)||0, payments=treasuryOut.get(code)||0;
      return {code,label:String(a.designation||code),opening,receipts,payments,closing:balance(closing,code)};
    }).filter(x=>Math.abs(x.opening)+x.receipts+x.payments+Math.abs(x.closing)>0.00001)
      .sort((a,b)=>a.code.localeCompare(b.code,undefined,{numeric:true}));
    const receivables=classRows('4',closing,'debit');
    const payables=classRows('4',closing,'credit');
    const fixedAssets=classRows('2',closing,'debit');
    const stocks=classRows('3',closing,'debit');
    const openingTreasury=treasury.reduce((v,x)=>v+x.opening,0);
    const closingTreasury=treasury.reduce((v,x)=>v+x.closing,0);
    const totalRevenue=sum(revenue), totalExpenses=sum(expenses);
    const totalAssets=(bilanActifRows().find(r=>r.Désignation==='TOTAL GÉNÉRAL ACTIF')||{}).Solde_DA||0;
    const passifRows=bilanPassifRows();
    const totalLiabilities=(passifRows.find(r=>r.Désignation==='TOTAL GÉNÉRAL PASSIF')||{}).Montant_DA||0;
    return {year,periodCount:period.length,revenue,expenses,cashReceipts:grouped(cashIn),cashPayments:grouped(cashOut),
      treasury,receivables,payables,fixedAssets,stocks,openingTreasury,closingTreasury,totalRevenue,totalExpenses,
      result:totalRevenue-totalExpenses,totalAssets,totalLiabilities,
      totalCashReceipts:sum(grouped(cashIn)),totalCashPayments:sum(grouped(cashOut)),
      totalReceivables:sum(receivables),totalPayables:sum(payables)};
  }
  function arabicReportSections(data) {
    const rows=(items,amountKey='amount')=>items.map(x=>[x.code,x.label,money(x[amountKey])+' دج']);
    const treasury=data.treasury.map(x=>[x.code,x.label,money(x.opening)+' دج',money(x.receipts)+' دج',money(x.payments)+' دج',money(x.closing)+' دج']);
    return [
      {title:'أولاً: ملخص الوضعية المالية السنوية',headers:['البيان','المبلغ (دج)'],rows:[
        ['الرصيد الافتتاحي للخزينة في 01/01/'+data.year,money(data.openingTreasury)],
        ['إجمالي الإيرادات المحاسبية',money(data.totalRevenue)],
        ['إجمالي النفقات المحاسبية',money(data.totalExpenses)],
        [data.result>=0?'الفائض المحاسبي للسنة':'العجز المحاسبي للسنة',money(Math.abs(data.result))],
        ['إجمالي المقبوضات المسجلة في حسابات الخزينة',money(data.totalCashReceipts)],
        ['إجمالي المدفوعات المسجلة في حسابات الخزينة',money(data.totalCashPayments)],
        ['الرصيد الختامي للخزينة في 31/12/'+data.year,money(data.closingTreasury)],
        ['مجموع مستحقات النادي لدى الغير',money(data.totalReceivables)],
        ['مجموع ديون والتزامات النادي',money(data.totalPayables)],
        ['إجمالي الأصول حسب الميزانية',money(data.totalAssets)],
        ['إجمالي الخصوم حسب الميزانية',money(data.totalLiabilities)]
      ]},
      {title:'ثانياً: تفاصيل الإيرادات المحاسبية حسب الحساب',headers:['رقم الحساب','مصدر الإيراد / البيان','المبلغ (دج)'],rows:rows(data.revenue)},
      {title:'ثالثاً: تفاصيل النفقات المحاسبية حسب الحساب',headers:['رقم الحساب','طبيعة النفقة / البيان','المبلغ (دج)'],rows:rows(data.expenses)},
      {title:'رابعاً: المقبوضات حسب الحساب المقابل للخزينة',headers:['الحساب المقابل','مصدر المقبوضات','المبلغ (دج)'],rows:rows(data.cashReceipts)},
      {title:'خامساً: المدفوعات حسب الحساب المقابل للخزينة',headers:['الحساب المقابل','وجهة المدفوعات','المبلغ (دج)'],rows:rows(data.cashPayments)},
      {title:'سادساً: وضعية الخزينة حسب الحساب',headers:['رقم الحساب','التسمية','الرصيد الافتتاحي','المقبوضات','المدفوعات','الرصيد الختامي'],rows:treasury},
      {title:'سابعاً: مستحقات النادي لدى الغير في 31/12/'+data.year,headers:['رقم الحساب','المدين / البيان','الرصيد المدين (دج)'],rows:rows(data.receivables)},
      {title:'ثامناً: ديون والتزامات النادي في 31/12/'+data.year,headers:['رقم الحساب','الدائن / البيان','الرصيد الدائن (دج)'],rows:rows(data.payables)},
      {title:'تاسعاً: الممتلكات والتجهيزات المسجلة محاسبياً',headers:['رقم الحساب','التسمية','القيمة الدفترية (دج)'],rows:rows(data.fixedAssets)},
      {title:'عاشراً: المخزونات المسجلة محاسبياً',headers:['رقم الحساب','التسمية','القيمة الدفترية (دج)'],rows:rows(data.stocks)}
    ];
  }
  function renderArabicFinancialReport() {
    const data=arabicFinancialReportData();
    const sections=arabicReportSections(data);
    const table=(section)=>'<h4>'+esc(section.title)+'</h4><div class="table-wrap"><table><thead><tr>'+section.headers.map(h=>'<th>'+esc(h)+'</th>').join('')+'</tr></thead><tbody>'+
      (section.rows.length?section.rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join(''):'<tr><td colspan="'+section.headers.length+'">لا توجد بيانات مسجلة خلال هذه السنة.</td></tr>')+
      '</tbody></table></div>';
    $('arabicReportResult').innerHTML='<div class="arabic-report" dir="rtl"><h2>التقرير المالي السنوي المفصل للنادي الرياضي</h2><h3>الأكاديمية الرياضية مدينة الأخضرية (SML)</h3>'+
      '<p class="center">السنة المالية: '+esc(data.year)+' – من 01/01/'+esc(data.year)+' إلى 31/12/'+esc(data.year)+'</p>'+
      '<p>رقم اعتماد النادي: ....................　تاريخ الاعتماد: ....../....../..........</p>'+
      '<p>مقر النادي: ............................................................</p>'+
      sections.map(table).join('')+
      '<h4>الحادي عشر: توضيحات حول إعداد الحصيلة</h4>'+
      '<p>أُعدّت هذه الحصيلة انطلاقاً من القيود المحاسبية المصادق عليها والمسجلة في البرنامج عن السنة المالية المحددة. وتُعرض الإيرادات والنفقات وفق الحسابات المحاسبية، كما تُفصّل المقبوضات والمدفوعات التي أثّرت في حسابات الخزينة.</p>'+
      '<p>يجب إرفاق الوثائق الثبوتية المناسبة، ولا سيما وصولات الاشتراكات والتبرعات، وقرارات واتفاقيات الإعانات، وفواتير المشتريات، ووصولات استلام أجور المؤطرين، وكشوف الحسابات البنكية ومحاضر الجرد عند الاقتضاء.</p>'+
      '<p>عدد القيود المحاسبية المصادق عليها خلال السنة: '+data.periodCount+'</p>'+
      '<p>حرر بمدينة: .................................... بتاريخ: ....../....../..........</p>'+
      '<div class="signatures"><span>أمين الخزينة<br>الإمضاء</span><span>رئيس النادي<br>الإمضاء والختم</span><span>الجمعية العامة<br>المصادقة بموجب المحضر رقم: ........</span></div></div>';
    msg('arabicReportMsg','تم إعداد التقرير المالي المفصل آلياً من القيود المصادق عليها. يجب إرفاق الوثائق الثبوتية ومراجعة الأرصدة قبل المصادقة.','success');
    return data;
  }
  $('showArabicReport').onclick=renderArabicFinancialReport;
  $('printArabicReport').onclick=()=>{
    renderArabicFinancialReport();
    const content=$('arabicReportResult').innerHTML;
    const w=window.open('','_blank');
    if(!w){msg('arabicReportMsg','يرجى السماح بالنوافذ المنبثقة للطباعة.','danger');return;}
    w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>التقرير المالي السنوي المفصل</title><style>body{font:12px Tahoma,Arial,sans-serif;margin:15mm;color:#111;direction:rtl}h2,h3,.center{text-align:center}h4{margin:18px 0 7px}table{width:100%;border-collapse:collapse;margin:8px 0 16px;page-break-inside:auto}tr{page-break-inside:avoid}th,td{border:1px solid #555;padding:5px;text-align:right;font-size:11px}th{background:#eee}.signatures{display:flex;justify-content:space-between;margin-top:45px;text-align:center}.signatures span{min-width:30%}@page{size:A4 landscape;margin:12mm}</style></head><body>'+content+'<script>window.onload=()=>window.print()<\\/script></body></html>');
    w.document.close();
  };
  $('exportArabicReportDocx').onclick=async()=>{
    if(!window.docx){msg('arabicReportMsg','مكتبة Word غير متاحة حالياً.','danger');return;}
    const data=arabicFinancialReportData(), sections=arabicReportSections(data);
    const {Document,Packer,Paragraph,Table,TableRow,TableCell,WidthType}=docx;
    const p=(value,bold=false)=>new Paragraph({text:String(value),bidirectional:true,alignment:'right',bold});
    const makeTable=section=>{
      const all=[section.headers,...(section.rows.length?section.rows:[section.headers.map((_,i)=>i===1?'لا توجد بيانات مسجلة':'')])];
      return new Table({bidi:true,width:{size:100,type:WidthType.PERCENTAGE},rows:all.map((row,index)=>new TableRow({children:row.map(value=>new TableCell({children:[p(value,index===0)]}))}))});
    };
    const children=[
      p('الأكاديمية الرياضية مدينة الأخضرية (SML)',true),
      p('التقرير المالي السنوي المفصل للنادي الرياضي',true),
      p('السنة المالية: '+data.year),
      p('رقم اعتماد النادي: ....................　تاريخ الاعتماد: ....../....../..........'),
      p('مقر النادي: ............................................................')
    ];
    for(const section of sections){children.push(p(section.title,true));children.push(makeTable(section));}
    children.push(p('الحادي عشر: توضيحات حول إعداد الحصيلة',true));
    children.push(p('أُعدّت هذه الحصيلة انطلاقاً من القيود المحاسبية المصادق عليها والمسجلة في البرنامج عن السنة المالية المحددة. وتُعرض الإيرادات والنفقات وفق الحسابات المحاسبية، كما تُفصّل المقبوضات والمدفوعات التي أثّرت في حسابات الخزينة.'));
    children.push(p('يجب إرفاق الوثائق الثبوتية المناسبة، ولا سيما وصولات الاشتراكات والتبرعات، وقرارات واتفاقيات الإعانات، وفواتير المشتريات، ووصولات استلام أجور المؤطرين، وكشوف الحسابات البنكية ومحاضر الجرد عند الاقتضاء.'));
    children.push(p('عدد القيود المحاسبية المصادق عليها خلال السنة: '+data.periodCount));
    children.push(p('حرر بمدينة: .................................... بتاريخ: ....../....../..........'));
    children.push(p('أمين الخزينة: الإمضاء　　　　 رئيس النادي: الإمضاء والختم　　　　 الجمعية العامة: المصادقة'));
    const doc=new Document({sections:[{properties:{page:{size:{orientation:'landscape'}}},children}]});
    saveBlob(await Packer.toBlob(doc),'التقرير_المالي_المفصل_SML_'+data.year+'.docx');
  };
  const literaryReportFields = ['litPlayers','litCoaches','litCategories','litIntro','litTraining','litCompetitions','litAchievements','litSupervision','litSocial','litDifficulties','litNextPlan','litNotes'];
  const literaryReportKey = 'sml_literary_report_2026_2027';
  function literaryReportData() {
    const data={season:'2026/2027'};
    literaryReportFields.forEach(id=>{const el=$(id);data[id]=el?el.value.trim():'';});
    return data;
  }
  function saveLiteraryReport(showMessage=true) {
    const data=literaryReportData();
    try { localStorage.setItem(literaryReportKey,JSON.stringify(data)); }
    catch(error) { if(showMessage) msg('literaryReportMsg','تعذر حفظ التقرير في هذا المتصفح.','danger'); return false; }
    renderLiteraryReportPreview(data);
    if(showMessage) msg('literaryReportMsg','تم حفظ التقرير الأدبي للموسم الرياضي 2026/2027 على هذا الجهاز.','success');
    return true;
  }
  function renderLiteraryReportPreview(data=literaryReportData()) {
    const sections=[
      ['أولاً: تقديم النادي وأهدافه',data.litIntro],
      ['ثانياً: حصيلة النشاط الرياضي والتدريبات',data.litTraining],
      ['ثالثاً: المشاركات في المنافسات والدورات',data.litCompetitions],
      ['رابعاً: النتائج والإنجازات الرياضية',data.litAchievements],
      ['خامساً: التأطير الفني والتربوي',data.litSupervision],
      ['سادساً: النشاطات الاجتماعية والتربوية',data.litSocial],
      ['سابعاً: الصعوبات والنقائص',data.litDifficulties],
      ['ثامناً: برنامج العمل للموسم المقبل',data.litNextPlan],
      ['ملاحظات إضافية',data.litNotes]
    ];
    $('literaryReportPreview').innerHTML='<h2>التقرير الأدبي السنوي</h2><h3>الأكاديمية الرياضية مدينة الأخضرية (SML)</h3><p class="center">الموسم الرياضي 2026/2027</p>'+
      '<p>عدد اللاعبين والمنخرطين: '+esc(data.litPlayers||'غير محدد')+'　|　عدد المؤطرين: '+esc(data.litCoaches||'غير محدد')+'　|　الفئات: '+esc(data.litCategories||'غير محدد')+'</p>'+
      sections.map(s=>'<h4>'+esc(s[0])+'</h4><p style="white-space:pre-wrap">'+esc(s[1]||'لم يتم إدخال معلومات في هذا القسم بعد.')+'</p>').join('')+
      '<p>حرر بمدينة الأخضرية بتاريخ: ....../....../..........</p><div class="signatures"><span>الأمين العام<br>الإمضاء</span><span>رئيس النادي<br>الإمضاء والختم</span><span>الجمعية العامة<br>المصادقة</span></div>';
  }
  function loadLiteraryReport() {
    try {
      const saved=JSON.parse(localStorage.getItem(literaryReportKey)||'null');
      if(saved) literaryReportFields.forEach(id=>{if(saved[id]!==undefined && $(id)) $(id).value=saved[id];});
    } catch(error) {}
    renderLiteraryReportPreview();
  }
  $('saveLiteraryReport').onclick=()=>saveLiteraryReport(true);
  literaryReportFields.forEach(id=>$(id).addEventListener('input',()=>renderLiteraryReportPreview()));
  $('printLiteraryReport').onclick=()=>{
    saveLiteraryReport(false);
    const w=window.open('','_blank');
    if(!w){msg('literaryReportMsg','يرجى السماح بالنوافذ المنبثقة للطباعة.','danger');return;}
    w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>التقرير الأدبي SML 2026/2027</title><style>body{font:13px Tahoma,Arial,sans-serif;margin:18mm;direction:rtl;line-height:1.8}h2,h3,.center{text-align:center}h4{margin:18px 0 5px}.signatures{display:flex;justify-content:space-between;text-align:center;margin-top:50px}.signatures span{min-width:28%}@page{size:A4;margin:16mm}</style></head><body>'+ $('literaryReportPreview').innerHTML+'<script>window.onload=()=>window.print()<\\/script></body></html>');
    w.document.close();
  };
  $('exportLiteraryReportDocx').onclick=async()=>{
    if(!window.docx){msg('literaryReportMsg','مكتبة Word غير متاحة حالياً.','danger');return;}
    saveLiteraryReport(false);
    const data=literaryReportData();
    const {Document,Packer,Paragraph}=docx;
    const p=(value,bold=false)=>new Paragraph({text:String(value||''),bidirectional:true,alignment:'right',bold});
    const children=[
      p('الأكاديمية الرياضية مدينة الأخضرية (SML)',true),
      p('التقرير الأدبي السنوي – الموسم الرياضي 2026/2027',true),
      p('عدد اللاعبين والمنخرطين: '+(data.litPlayers||'غير محدد')+' | عدد المؤطرين: '+(data.litCoaches||'غير محدد')+' | الفئات: '+(data.litCategories||'غير محدد'))
    ];
    const sections=[
      ['أولاً: تقديم النادي وأهدافه',data.litIntro],
      ['ثانياً: حصيلة النشاط الرياضي والتدريبات',data.litTraining],
      ['ثالثاً: المشاركات في المنافسات والدورات',data.litCompetitions],
      ['رابعاً: النتائج والإنجازات الرياضية',data.litAchievements],
      ['خامساً: التأطير الفني والتربوي',data.litSupervision],
      ['سادساً: النشاطات الاجتماعية والتربوية',data.litSocial],
      ['سابعاً: الصعوبات والنقائص',data.litDifficulties],
      ['ثامناً: برنامج العمل للموسم المقبل',data.litNextPlan],
      ['ملاحظات إضافية',data.litNotes]
    ];
    sections.forEach(s=>{children.push(p(s[0],true));children.push(p(s[1]||'لم يتم إدخال معلومات في هذا القسم بعد.'));});
    children.push(p('حرر بمدينة الأخضرية بتاريخ: ....../....../..........'));
    children.push(p('الأمين العام: الإمضاء　　 رئيس النادي: الإمضاء والختم　　 الجمعية العامة: المصادقة'));
    const doc=new Document({sections:[{children}]});
    saveBlob(await Packer.toBlob(doc),'التقرير_الأدبي_SML_2026-2027.docx');
    msg('literaryReportMsg','تم إنشاء ملف Word للتقرير الأدبي.','success');
  };

  const assemblyMinutesFields = ['asmDate','asmTime','asmPlace','asmPresident','asmSecretary','asmAttendees','asmQuorum','asmAgenda','asmLiteraryDecision','asmFinancialDecision','asmProgram','asmBudget','asmVotes','asmOther','asmClosing'];
  const assemblyMinutesKey = 'sml_ordinary_general_assembly_2026_2027';
  function assemblyMinutesData() {
    const data={season:'2026/2027'};
    assemblyMinutesFields.forEach(id=>{const el=$(id);data[id]=el?el.value.trim():'';});
    return data;
  }
  function renderAssemblyMinutesPreview(data=assemblyMinutesData()) {
    const sections=[
      ['أولاً: الحضور والنصاب القانوني',data.asmAttendees],
      ['ثانياً: التحقق من النصاب القانوني',data.asmQuorum],
      ['ثالثاً: جدول الأعمال',data.asmAgenda],
      ['رابعاً: المصادقة على التقرير الأدبي السنوي',data.asmLiteraryDecision],
      ['خامساً: المصادقة على التقرير المالي السنوي',data.asmFinancialDecision],
      ['سادساً: برنامج العمل للموسم المقبل',data.asmProgram],
      ['سابعاً: الميزانية التقديرية',data.asmBudget],
      ['ثامناً: نتائج التصويت',data.asmVotes],
      ['تاسعاً: مداولات ومسائل مختلفة',data.asmOther],
      ['عاشراً: اختتام الجلسة',data.asmClosing]
    ];
    $('assemblyMinutesPreview').innerHTML='<h2>محضر اجتماع الجمعية العامة العادية</h2><h3>الأكاديمية الرياضية مدينة الأخضرية (SML)</h3><p class="center">الموسم الرياضي 2026/2027</p>'+
      '<p>بتاريخ: '+esc(data.asmDate||'....................')+'، على الساعة: '+esc(data.asmTime||'........')+'، بمقر/مكان: '+esc(data.asmPlace||'................................')+'</p>'+
      '<p>رئيس الجلسة: '+esc(data.asmPresident||'........................')+'　|　كاتب الجلسة: '+esc(data.asmSecretary||'........................')+'</p>'+
      sections.map(s=>'<h4>'+esc(s[0])+'</h4><p style="white-space:pre-wrap">'+esc(s[1]||'لم يتم إدخال معلومات في هذا القسم بعد.')+'</p>').join('')+
      '<p>حرر هذا المحضر بمدينة الأخضرية بتاريخ: '+esc(data.asmDate||'....../....../..........')+'</p>'+
      '<div class="signatures"><span>كاتب الجلسة<br>الإمضاء</span><span>رئيس الجلسة<br>الإمضاء والختم</span><span>الأعضاء الحاضرون<br>الإمضاءات</span></div>';
  }
  function saveAssemblyMinutes(showMessage=true) {
    const data=assemblyMinutesData();
    try { localStorage.setItem(assemblyMinutesKey,JSON.stringify(data)); }
    catch(error) { if(showMessage) msg('assemblyMinutesMsg','تعذر حفظ المحضر في هذا المتصفح.','danger'); return false; }
    renderAssemblyMinutesPreview(data);
    if(showMessage) msg('assemblyMinutesMsg','تم حفظ محضر الجمعية العامة العادية على هذا الجهاز.','success');
    return true;
  }
  function loadAssemblyMinutes() {
    try {
      const saved=JSON.parse(localStorage.getItem(assemblyMinutesKey)||'null');
      if(saved) assemblyMinutesFields.forEach(id=>{if(saved[id]!==undefined && $(id)) $(id).value=saved[id];});
    } catch(error) {}
    renderAssemblyMinutesPreview();
  }
  $('saveAssemblyMinutes').onclick=()=>saveAssemblyMinutes(true);
  assemblyMinutesFields.forEach(id=>$(id).addEventListener('input',()=>renderAssemblyMinutesPreview()));
  $('printAssemblyMinutes').onclick=()=>{
    saveAssemblyMinutes(false);
    const w=window.open('','_blank');
    if(!w){msg('assemblyMinutesMsg','يرجى السماح بالنوافذ المنبثقة للطباعة.','danger');return;}
    w.document.write('<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>محضر الجمعية العامة العادية SML 2026/2027</title><style>body{font:13px Tahoma,Arial,sans-serif;margin:18mm;direction:rtl;line-height:1.8}h2,h3,.center{text-align:center}h4{margin:18px 0 5px}.signatures{display:flex;justify-content:space-between;text-align:center;margin-top:50px}.signatures span{min-width:28%}@page{size:A4;margin:16mm}</style></head><body>'+ $('assemblyMinutesPreview').innerHTML+'<script>window.onload=()=>window.print()<\\/script></body></html>');
    w.document.close();
  };
  $('exportAssemblyMinutesDocx').onclick=async()=>{
    if(!window.docx){msg('assemblyMinutesMsg','مكتبة Word غير متاحة حالياً.','danger');return;}
    saveAssemblyMinutes(false);
    const data=assemblyMinutesData();
    const {Document,Packer,Paragraph}=docx;
    const p=(value,bold=false)=>new Paragraph({text:String(value||''),bidirectional:true,alignment:'right',bold});
    const children=[
      p('الأكاديمية الرياضية مدينة الأخضرية (SML)',true),
      p('محضر اجتماع الجمعية العامة العادية – الموسم الرياضي 2026/2027',true),
      p('تاريخ الاجتماع: '+(data.asmDate||'....................')+'　الساعة: '+(data.asmTime||'........')+'　المكان: '+(data.asmPlace||'....................')),
      p('رئيس الجلسة: '+(data.asmPresident||'....................')+'　كاتب الجلسة: '+(data.asmSecretary||'....................'))
    ];
    const sections=[
      ['أولاً: الحضور والنصاب القانوني',data.asmAttendees],
      ['ثانياً: التحقق من النصاب القانوني',data.asmQuorum],
      ['ثالثاً: جدول الأعمال',data.asmAgenda],
      ['رابعاً: المصادقة على التقرير الأدبي السنوي',data.asmLiteraryDecision],
      ['خامساً: المصادقة على التقرير المالي السنوي',data.asmFinancialDecision],
      ['سادساً: برنامج العمل للموسم المقبل',data.asmProgram],
      ['سابعاً: الميزانية التقديرية',data.asmBudget],
      ['ثامناً: نتائج التصويت',data.asmVotes],
      ['تاسعاً: مداولات ومسائل مختلفة',data.asmOther],
      ['عاشراً: اختتام الجلسة',data.asmClosing]
    ];
    sections.forEach(s=>{children.push(p(s[0],true));children.push(p(s[1]||'لم يتم إدخال معلومات في هذا القسم بعد.'));});
    children.push(p('حرر بمدينة الأخضرية بتاريخ: '+(data.asmDate||'....../....../..........')));
    children.push(p('كاتب الجلسة: الإمضاء　　 رئيس الجلسة: الإمضاء والختم　　 الأعضاء الحاضرون: الإمضاءات'));
    const doc=new Document({sections:[{children}]});
    saveBlob(await Packer.toBlob(doc),'محضر_الجمعية_العامة_العادية_SML_2026-2027.docx');
    msg('assemblyMinutesMsg','تم إنشاء ملف Word لمحضر الجمعية العامة.','success');
  };

  function saveBlob(blob,name) { const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); }

  if (setup()) {
    sb.auth.getSession().then(({data}) => { if (data.session) { session=data.session; enter(); } });
    sb.auth.onAuthStateChange((_event, s) => { session=s; });
  }
})();