# SML Comptabilité — version adaptée à la base Supabase existante

Application web responsive (ordinateur/téléphone) utilisant Supabase Auth + PostgreSQL.
Cette version est un prototype fonctionnel à tester avec le compte administrateur, pas encore un logiciel final certifié ni une reprise des données Excel.

## Configuration
- Projet Supabase : `https://xojritacujgucigdzlkg.supabase.co`
- La clé `sb_publishable` est renseignée dans `public/config.js`. Elle est publique et soumise aux règles RLS. Ne jamais utiliser une clé `service_role` ou `secret` dans le navigateur ou GitHub.
- Le code est adapté aux tables déjà créées : `comptes`, `journal`, `articles_stock`, `mouvements_stock`, `periodes`, `profiles`.
- Le projet Supabase initial n'est pas recréé et aucun script SQL de création de tables n'est à exécuter.

## Correspondance des tables utilisée
- Plan comptable : `comptes(id, numero_compte, designation, type_compte, actif)`.
- Journal : `journal(date_operation, piece, libelle, compte_debit, compte_credit, montant, observation, origine, statut, created_by, validated_by, validated_at)`.
- Périodes : `periodes(exercice, date_debut, date_fin, cloturee)`.
- Articles sportifs : `articles_stock(code, designation, famille, unite, stock_initial, prix_unitaire, seuil_minimum, actif, perimetre, observation)`.
- Mouvements : `mouvements_stock(article_id, date_operation, type_mouvement, quantite, prix_unitaire, reference_piece, observation, statut, created_by, validated_by)`.

## Fonctions présentes
- Connexion et déconnexion Supabase Auth.
- Consultation du plan comptable actif.
- Saisie d'une écriture comptable en brouillon, vérification des comptes et de la période ouverte, puis validation.
- Ajout d'articles limités au matériel sportif et aux équipements du club.
- Saisie des mouvements de stock en brouillon et validation séparée.
- Stock théorique calculé depuis le stock initial et les mouvements validés (entrée/retour positifs, sortie négative).
- Export du journal en Word/Excel et d'une balance de travail en Excel.

## Limites à traiter avant utilisation réelle
- Vérifier dans Supabase les contraintes/valeurs autorisées par les colonnes `statut` et `type_mouvement` ; le prototype utilise `brouillon`, `validee`, `entree`, `sortie`, `retour`.
- La validation des écritures et mouvements est actuellement une mise à jour côté client. Pour une exploitation multi-utilisateur, déplacer les contrôles critiques dans des fonctions SQL/RPC et verrouiller les transitions par rôle.
- Les états réglementaires SCF (bilan actif, bilan passif, compte de résultat) ne sont pas encore générés : leur mapping compte par compte doit être validé.
- Le rapprochement bancaire n'est pas automatisé.
- L'import Excel n'est pas exécuté dans cette version. Conserver l'original intact, exclure totalement `Feuille13`, et importer uniquement après contrôle des 123 adhérents, 139 comptes, 262 écritures et 4 articles.

## Publication GitHub Pages
1. Créer un dépôt GitHub privé dédié `sml-comptabilite`.
2. Déposer le contenu du dossier `SML_Compta`.
3. Pour GitHub Pages, publier le dossier `public` si la configuration le permet ; sinon placer le contenu de `public` à la racine publiée.
4. Tester d'abord avec le compte administrateur et des données de test. Ne pas importer les données réelles avant validation des schémas et des règles RLS.
