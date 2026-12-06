-- SML Comptabilité – clôture définitive et réouverture sécurisées.
-- À exécuter dans Supabase > SQL Editor AVANT d'utiliser les deux boutons.
-- Les écritures historiques ne sont ni supprimées ni modifiées.
create or replace function public.sml_cloturer_exercice(p_period_id bigint, p_compte_classe12 text)
returns jsonb
language plpgsql security definer set search_path=public
as $$
declare
  p public.periodes%rowtype;
  y integer;
  d1 date;
  d2 date;
  result_account text;
  reo bigint;
  result_amount numeric(16,2);
  result_balance numeric(16,2);
  actif numeric(16,2);
  dettes numeric(16,2);
  equity numeric(16,2);
  drafts integer;
  invalids integer;
begin
  if auth.uid() is null then raise exception 'Authentification requise.'; end if;
  select * into p from public.periodes where id=p_period_id for update;
  if not found then raise exception 'Exercice introuvable.'; end if;
  if p.cloturee then raise exception 'Cet exercice est déjà clôturé.'; end if;
  y:=p.exercice::integer;
  d1:=coalesce(p.date_debut,make_date(y,1,1));
  d2:=coalesce(p.date_fin,make_date(y,12,31));
  result_account:='1200'||right(y::text,2);
  if not exists(select 1 from public.comptes where numero_compte=result_account and actif) then
    raise exception 'Compte de clôture % absent ou inactif. Aucun compte n’a été créé.',result_account;
  end if;
  if not exists(select 1 from public.comptes where numero_compte='110012' and actif) then
    raise exception 'Compte 110012 absent ou inactif.';
  end if;
  if p_compte_classe12 is null or left(p_compte_classe12,2)<>'12' or p_compte_classe12=result_account
     or not exists(select 1 from public.comptes where numero_compte=p_compte_classe12 and actif) then
    raise exception 'Choisissez une contrepartie active de classe 12 différente de %.',result_account;
  end if;
  select id into reo from public.journaux where code='REO' and actif;
  if reo is null then raise exception 'Journal REO absent ou inactif.'; end if;
  if exists(select 1 from public.journal where date_operation between d1 and d2 and coalesce(observation,'') like '[SML-CLOTURE:%') then
    raise exception 'Une écriture de clôture existe déjà pour cet exercice.';
  end if;
  select count(*) into drafts from public.journal where date_operation between d1 and d2 and statut='brouillon';
  if drafts>0 then raise exception 'Clôture refusée : % brouillon(s) en attente.',drafts; end if;
  select count(*) into invalids
  from public.journal j
  left join public.journaux jo on jo.id=j.journal_id
  left join public.comptes cd on cd.numero_compte=j.compte_debit and cd.actif
  left join public.comptes cc on cc.numero_compte=j.compte_credit and cc.actif
  where j.date_operation between d1 and d2 and j.statut='validee'
    and (jo.id is null or not jo.actif or cd.id is null or cc.id is null or j.montant<=0 or j.compte_debit=j.compte_credit);
  if invalids>0 then raise exception 'Clôture refusée : % écriture(s) invalide(s).',invalids; end if;

  select round(
    coalesce(sum(case when left(compte_credit,1)='7' then montant else 0 end),0)
   -coalesce(sum(case when left(compte_debit,1)='7' then montant else 0 end),0)
   -coalesce(sum(case when left(compte_debit,1)='6' then montant else 0 end),0)
   +coalesce(sum(case when left(compte_credit,1)='6' then montant else 0 end),0),2)
  into result_amount from public.journal
  where date_operation between d1 and d2 and statut='validee';

  with b as (
    select a.numero_compte,
      coalesce(sum(case when j.compte_debit=a.numero_compte then j.montant else 0 end),0)
      -coalesce(sum(case when j.compte_credit=a.numero_compte then j.montant else 0 end),0) solde
    from public.comptes a left join public.journal j
      on j.statut='validee' and j.date_operation between d1 and d2
      and (j.compte_debit=a.numero_compte or j.compte_credit=a.numero_compte)
    where left(a.numero_compte,1) between '1' and '5'
    group by a.numero_compte
  )
  select
    coalesce(sum(case when left(numero_compte,1) in ('2','3','4','5') then greatest(solde,0) else 0 end),0),
    coalesce(sum(case when left(numero_compte,1) in ('4','5') or left(numero_compte,2) in ('16','17') then greatest(-solde,0) else 0 end),0),
    coalesce(sum(case when left(numero_compte,1)='1' and left(numero_compte,2) in ('10','13','14','18','19') then greatest(-solde,0) else 0 end),0)
  into actif,dettes,equity from b;
  result_balance:=round(actif-dettes-equity,2);
  if round(result_amount,2)<>result_balance then
    raise exception 'Rapprochement non conforme : résultat classe 6/7 = % DA ; méthode du bilan = % DA.',result_amount,result_balance;
  end if;

  if result_amount>0 then
    insert into public.journal(date_operation,piece,libelle,journal_id,compte_debit,compte_credit,montant,observation,origine,statut,created_by,validated_by,validated_at)
    values(d2,'CLOT-'||y,'Clôture du résultat bénéficiaire – exercice '||y,reo,p_compte_classe12,result_account,result_amount,
      '[SML-CLOTURE:'||y||']','automatique','validee',auth.uid(),auth.uid(),now());
  elsif result_amount<0 then
    insert into public.journal(date_operation,piece,libelle,journal_id,compte_debit,compte_credit,montant,observation,origine,statut,created_by,validated_by,validated_at)
    values(d2,'CLOT-'||y,'Clôture du résultat déficitaire – exercice '||y,reo,result_account,p_compte_classe12,abs(result_amount),
      '[SML-CLOTURE:'||y||']','automatique','validee',auth.uid(),auth.uid(),now());
  end if;
  update public.periodes set cloturee=true where id=p_period_id;
  return jsonb_build_object('success',true,'year',y,'result',result_amount,'result_account',result_account,
    'message','Exercice clôturé. Résultat : '||to_char(abs(result_amount),'FM999999999990D00')||' DA.');
end $$;

create or replace function public.sml_reouvrir_exercice(p_period_id bigint)
returns jsonb
language plpgsql security definer set search_path=public
as $$
declare
  p public.periodes%rowtype;
  y integer;
  d1 date;
  d2 date;
  reo bigint;
  result_account text;
  result_amount numeric(16,2);
  new_period_id bigint;
  debit_acc text;
  credit_acc text;
  debit_left numeric(16,2);
  credit_left numeric(16,2);
  amount_to_post numeric(16,2);
  piece_no integer:=0;
  total_d numeric(16,2);
  total_c numeric(16,2);
begin
  if auth.uid() is null then raise exception 'Authentification requise.'; end if;
  select * into p from public.periodes where id=p_period_id for update;
  if not found then raise exception 'Exercice source introuvable.'; end if;
  if not p.cloturee then raise exception 'Clôturez d’abord définitivement l’exercice source.'; end if;
  y:=p.exercice::integer;
  d1:=coalesce(p.date_debut,make_date(y,1,1));
  d2:=coalesce(p.date_fin,make_date(y,12,31));
  result_account:='1200'||right(y::text,2);
  if not exists(select 1 from public.comptes where numero_compte=result_account and actif) then raise exception 'Compte % absent ou inactif.',result_account; end if;
  if not exists(select 1 from public.comptes where numero_compte='110012' and actif) then raise exception 'Compte 110012 absent ou inactif.'; end if;
  select id into reo from public.journaux where code='REO' and actif;
  if reo is null then raise exception 'Journal REO absent ou inactif.'; end if;
  if exists(select 1 from public.periodes where exercice::text=(y+1)::text) then
    raise exception 'L’exercice % existe déjà. Vérifiez-le avant de recommencer.',y+1;
  end if;
  if exists(select 1 from public.journal where date_operation=make_date(y+1,1,1) and coalesce(observation,'') like '[SML-REO:'||(y+1)::text||':%') then
    raise exception 'Des à-nouveaux existent déjà pour l’exercice %.',y+1;
  end if;

  select round(
    coalesce(sum(case when left(compte_credit,1)='7' then montant else 0 end),0)
   -coalesce(sum(case when left(compte_debit,1)='7' then montant else 0 end),0)
   -coalesce(sum(case when left(compte_debit,1)='6' then montant else 0 end),0)
   +coalesce(sum(case when left(compte_credit,1)='6' then montant else 0 end),0),2)
  into result_amount from public.journal
  where date_operation between d1 and d2 and statut='validee';

  insert into public.periodes(exercice,date_debut,date_fin,cloturee)
  values(y+1,make_date(y+1,1,1),make_date(y+1,12,31),false)
  returning id into new_period_id;

  if result_amount>0 then
    insert into public.journal(date_operation,piece,libelle,journal_id,compte_debit,compte_credit,montant,observation,origine,statut,created_by,validated_by,validated_at)
    values(make_date(y+1,1,1),'REO-'||(y+1)||'-RESULTAT','Affectation du bénéfice antérieur au report à nouveau',reo,result_account,'110012',result_amount,
      '[SML-REO:'||(y+1)||':RESULTAT]','automatique','validee',auth.uid(),auth.uid(),now());
  elsif result_amount<0 then
    insert into public.journal(date_operation,piece,libelle,journal_id,compte_debit,compte_credit,montant,observation,origine,statut,created_by,validated_by,validated_at)
    values(make_date(y+1,1,1),'REO-'||(y+1)||'-RESULTAT','Affectation de la perte antérieure au report à nouveau',reo,'110012',result_account,abs(result_amount),
      '[SML-REO:'||(y+1)||':RESULTAT]','automatique','validee',auth.uid(),auth.uid(),now());
  end if;

  create temporary table sml_reo_debits(account text primary key, remaining numeric(16,2) not null) on commit drop;
  create temporary table sml_reo_credits(account text primary key, remaining numeric(16,2) not null) on commit drop;
  insert into sml_reo_debits
  select a.numero_compte,round(sum(case when j.compte_debit=a.numero_compte then j.montant else 0 end)
    -sum(case when j.compte_credit=a.numero_compte then j.montant else 0 end)
    -case when a.numero_compte='110012' then result_amount else 0 end,2)
  from public.comptes a left join public.journal j on j.statut='validee'
    and j.date_operation between d1 and d2 and (j.compte_debit=a.numero_compte or j.compte_credit=a.numero_compte)
  where left(a.numero_compte,1) between '1' and '5'
  group by a.numero_compte
  having round(sum(case when j.compte_debit=a.numero_compte then j.montant else 0 end)
    -sum(case when j.compte_credit=a.numero_compte then j.montant else 0 end)
    -case when a.numero_compte='110012' then result_amount else 0 end,2)>0.005;
  insert into sml_reo_credits
  select a.numero_compte,round(-sum(case when j.compte_debit=a.numero_compte then j.montant else 0 end)
    +sum(case when j.compte_credit=a.numero_compte then j.montant else 0 end)
    +case when a.numero_compte='110012' then result_amount else 0 end,2)
  from public.comptes a left join public.journal j on j.statut='validee'
    and j.date_operation between d1 and d2 and (j.compte_debit=a.numero_compte or j.compte_credit=a.numero_compte)
  where left(a.numero_compte,1) between '1' and '5'
  group by a.numero_compte
  having round(-sum(case when j.compte_debit=a.numero_compte then j.montant else 0 end)
    +sum(case when j.compte_credit=a.numero_compte then j.montant else 0 end)
    +case when a.numero_compte='110012' then result_amount else 0 end,2)>0.005;

  select coalesce(sum(remaining),0) into total_d from sml_reo_debits;
  select coalesce(sum(remaining),0) into total_c from sml_reo_credits;
  if round(total_d,2)<>round(total_c,2) then
    raise exception 'À-nouveaux déséquilibrés : total débit % DA, total crédit % DA.',total_d,total_c;
  end if;

  while exists(select 1 from sml_reo_debits) and exists(select 1 from sml_reo_credits) loop
    select account,remaining into debit_acc,debit_left from sml_reo_debits order by account limit 1;
    select account,remaining into credit_acc,credit_left from sml_reo_credits order by account limit 1;
    amount_to_post:=least(debit_left,credit_left);
    piece_no:=piece_no+1;
    insert into public.journal(date_operation,piece,libelle,journal_id,compte_debit,compte_credit,montant,observation,origine,statut,created_by,validated_by,validated_at)
    values(make_date(y+1,1,1),'REO-'||(y+1)||'-'||lpad(piece_no::text,4,'0'),
      'À-nouveaux – ouverture exercice '||(y+1),reo,debit_acc,credit_acc,amount_to_post,
      '[SML-REO:'||(y+1)||':AN]','automatique','validee',auth.uid(),auth.uid(),now());
    if debit_left-amount_to_post<=0.005 then delete from sml_reo_debits where account=debit_acc;
    else update sml_reo_debits set remaining=round(remaining-amount_to_post,2) where account=debit_acc; end if;
    if credit_left-amount_to_post<=0.005 then delete from sml_reo_credits where account=credit_acc;
    else update sml_reo_credits set remaining=round(remaining-amount_to_post,2) where account=credit_acc; end if;
  end loop;
  if exists(select 1 from sml_reo_debits) or exists(select 1 from sml_reo_credits) then raise exception 'Génération des à-nouveaux incomplète.'; end if;

  return jsonb_build_object('success',true,'source_year',y,'new_year',y+1,'period_id',new_period_id,
    'result_transferred',result_amount,'opening_debit',total_d,'opening_credit',total_c,
    'message','Exercice suivant créé. Résultat transféré à 110012 et à-nouveaux générés dans REO.');
end $$;

revoke all on function public.sml_cloturer_exercice(bigint,text) from public;
revoke all on function public.sml_reouvrir_exercice(bigint) from public;
grant execute on function public.sml_cloturer_exercice(bigint,text) to authenticated;
grant execute on function public.sml_reouvrir_exercice(bigint) to authenticated;
