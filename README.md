# BELORA — Site e-commerce full-stack

Boutique cosmétiques premium (comme MODEYA, mais BELORA) : **Next.js 15 (React + TypeScript) + Tailwind CSS + Supabase (PostgreSQL)**.
Accueil, collections en vedette, boutique avec filtres, page produit, panier, commande **paiement à la livraison**, panneau **admin** (produits + commandes), **comptes clients** : « Continuer avec Google » ou email + mot de passe sur `/compte`, historique des commandes.

> Sans clés Supabase, le site tourne en **mode démo** avec 12 produits intégrés. Dès que tu mets tes clés, tout passe en vraie base de données PostgreSQL.

## Lancer sur ton PC (test local)
1. Installe Node.js (nodejs.org, version LTS).
2. Ouvre un terminal dans ce dossier.
3. `npm install` puis `npm run dev`
4. Ouvre http://localhost:3000

## Mettre en ligne — étape par étape (gratuit)

### 1) Base de données Supabase (PostgreSQL)
1. Va sur **supabase.com** → **Start your project** → crée ton compte (avec ton email à toi).
2. **New project** → nom `belora`, mot de passe de base de données (garde-le pour toi), région la plus proche → **Create**.
3. Menu gauche **SQL Editor** → **New query** → colle tout le contenu de `supabase/schema.sql` → **Run**.
4. Nouvelle query → colle `supabase/seed.sql` → **Run** (les 12 produits arrivent dans la base).
5. **Authentication → Users → Add user** → ton email + mot de passe admin (c'est ton login `/admin`). Puis **SQL Editor**, une fois : `update public.profiles set role='admin' where email='TON-EMAIL';` (les clients inscrits via Google/email restent `customer` et ne voient que leurs propres commandes).
6. **Settings → API** : note **Project URL**, clé **anon public** et clé **service_role** (secrète !).

### 2) Hébergement Vercel (le serveur Next.js)
1. Va sur **vercel.com** → crée ton compte (gratuit).
2. Mets ce projet sur **GitHub** (compte gratuit) : nouveau dépôt `belora-site`, envoie les fichiers (sans `node_modules`).
3. Vercel → **Add New → Project** → importe `belora-site`.
4. Avant de déployer, **Environment Variables**, ajoute :
   - `NEXT_PUBLIC_SUPABASE_URL` = ton Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = clé anon
   - `SUPABASE_SERVICE_ROLE_KEY` = clé service_role
5. **Deploy**. Après ~1 minute, ton site est en ligne sur une adresse `belora-site.vercel.app`.

### 3) Domaine personnalisé (optionnel)
Vercel → ton projet → **Settings → Domains** → ajoute par ex. `belora.ma` et suis les instructions DNS de ton registrar.

## Utilisation quotidienne
- **Admin** : `ton-site/admin` → connexion avec le compte créé à l'étape 1.5 → ajouter/supprimer des produits, voir les commandes et changer leur statut (nouvelle → confirmée → expédiée → livrée).
- **Photos produits** : héberge l'image (Supabase → Storage, bucket public) et colle son URL dans le champ image du produit.
- **Sécurité** : la clé `service_role` ne doit jamais être partagée ni mise dans le code ; uniquement dans les variables d'environnement Vercel.

— par BELKOUZ Mohamed

## Comptes clients — « Continuer avec Google » + email

La page `/compte` permet aux clients de s'inscrire/se connecter avec Google ou par email + mot de passe.
Leur profil est créé automatiquement (table `profiles`, rôle `customer`), et leurs commandes passées
en étant connectés sont liées à leur compte (`orders.user_id`) et visibles dans « Mes commandes ».
Sans Supabase configuré, `/compte` affiche le mode démo. Pour activer Google, deux réglages dans TES comptes :

### A) Google Cloud — créer les clés OAuth (gratuit, ~5 min)
1. Va sur **console.cloud.google.com** → connecte-toi avec ton compte Google → en haut, **créer un projet** → nom `belora` → **Créer**.
2. Menu ☰ → **APIs et services → Écran de consentement OAuth** → type **Externe** → **Créer**.
   Nom de l'application `BELORA`, ton email dans « email d'assistance » et « coordonnées du développeur » → **Enregistrer et continuer** (étapes suivantes : rien à ajouter) → retour au tableau de bord → **Publier l'application** (sinon seuls les comptes de test peuvent se connecter).
3. Menu ☰ → **APIs et services → Identifiants** → **+ Créer des identifiants → ID client OAuth**.
4. Type d'application : **Application Web**, nom `BELORA`.
5. **Origines JavaScript autorisées** → **+ Ajouter un URI** : `http://localhost:3000` puis, quand le site est en ligne, `https://TON-SITE.vercel.app`.
6. **URI de redirection autorisés** → **+ Ajouter un URI** : l'adresse de callback Supabase, de la forme
   `https://TON-PROJET.supabase.co/auth/v1/callback` (tu la trouveras aussi à l'étape B.3, copie-la exacte).
7. **Créer** → Google affiche **ID client** et **Code secret du client** : garde-les pour l'étape B, ne les partage avec personne.

### B) Supabase — activer le fournisseur Google
1. Ton projet Supabase → menu gauche **Authentication** → **Providers** (ou **Sign In / Providers**).
2. Clique **Google** → active **Enable Sign in with Google**.
3. Colle l'**ID client** et le **Code secret** de l'étape A.7. La page affiche aussi le **Callback URL (for OAuth)** : vérifie qu'il est bien dans les URI de redirection Google (A.6). → **Save**.
4. Toujours dans **Authentication → URL Configuration** :
   - **Site URL** : `https://TON-SITE.vercel.app` (en test local : `http://localhost:3000`).
   - **Redirect URLs** → **Add URL** : `http://localhost:3000/compte` et `https://TON-SITE.vercel.app/compte`
     (si tu ajoutes un domaine personnalisé plus tard, ajoute aussi `https://ton-domaine/compte` ici et dans Google A.5).
5. Teste : ouvre ton site → **Mon compte** → **Continuer avec Google** → choisis ton compte → tu reviens sur `/compte`, connecté, et ton nom apparaît dans l'en-tête.

L'inscription par email fonctionne sans réglage supplémentaire (Supabase envoie un email de confirmation ;
tu peux le désactiver dans **Authentication → Providers → Email → Confirm email** si tu veux une inscription immédiate).
