# Site institutionnel — Action For Youth Rights (AFY)

Site web institutionnel multipage conçu et développé pour **Action For Youth Rights (AFY)**, ONG béninoise à but non lucratif, apolitique et laïque, basée à Parakou (République du Bénin).

> **Devise officielle :** « AFY, pour chaque jeune »

---

## 1. Stack technique retenue

- **Framework :** Next.js 16 (App Router, Server Components par défaut)
- **UI & Typage :** React 19, TypeScript strict, Tailwind CSS v4
- **Système de design :** Tokens CSS centralisés (`src/styles/tokens.css`) articulés autour des couleurs institutionnelles d'AFY (Orange & Violet) et d'une hiérarchie typographique éditoriale (`Plus Jakarta Sans`, `Inter`, `Instrument Serif`)
- **Animations :** GSAP (`gsap`, `@gsap/react` avec `useGSAP()` et `ScrollTrigger`) dans le respect de `prefers-reduced-motion`
- **Icônes :** `lucide-react` (usage strictement fonctionnel)
- **Validation & Sécurité :** Schémas `zod` côté client et serveur, protection anti-spam (champ honeypot, délai minimal, limitation de débit en mémoire), en-têtes HTTP de sécurité, session administrateur signée par HMAC en cookie `HttpOnly`.

---

## 2. Architecture du projet

```text
afy-institutional/
├── cms/
│   └── sanity/
│       └── schema.ts           # Schémas Sanity v3+ prêts pour branchement
├── public/
│   └── images/editorial/       # Photographies documentaires CC BY-SA 4.0 (Wikimedia Commons)
├── src/
│   ├── app/
│   │   ├── page.tsx            # Accueil (11 sections éditoriales)
│   │   ├── a-propos/           # Identité, histoire CIPD+25, chronologie, gouvernance
│   │   ├── domaines/           # Les 11 domaines d'intervention officiels
│   │   ├── projets/            # Catalogue et fiches dédiées (/projets/askai)
│   │   ├── actualites/         # Module éditorial filtrable + lecteur d'article
│   │   ├── partenaires/        # Bailleurs, partenaires et formulaire partenariat
│   │   ├── s-engager/          # Bénévolat (activable) et politique de dons en attente
│   │   ├── galerie/            # Médiathèque filtrable avec lightbox accessible au clavier
│   │   ├── contact/            # Coordonnées Parakou + formulaire sécurisé
│   │   ├── mentions-legales/   # Informations réglementaires (sans IFU public)
│   │   ├── politique-de-confidentialite/ # Texte préparatoire à faire valider
│   │   ├── admin/              # Espace CMS protégé (/admin)
│   │   ├── api/                # Routes POST sécurisées + auth /admin
│   │   ├── sitemap.ts & robots.ts
│   ├── components/             # Layout, navigation, motion, formulaires, UI
│   ├── data/                   # Source de vérité typée d'AFY
│   ├── lib/                    # CMS repository, validation Zod, auth, SEO JSON-LD, sécurité
│   ├── styles/                 # Design tokens centralisés
│   └── types/                  # Types TypeScript CMS
├── tests/                      # Tests automatisés d'intégrité et de non-régression
└── .env.example                # Variables d'environnement documentées
```

---

## 3. Installation et démarrage local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrir `http://localhost:3000`.

### Scripts disponibles

- `npm run dev` : serveur de développement
- `npm run build` : compilation de production
- `npm run start` : démarrage du serveur de production
- `npm run typecheck` : vérification TypeScript (`tsc --noEmit`)
- `npm run lint` : contrôle ESLint / Next.js
- `npm test` : exécution des tests d'intégrité (`node --test`)

---

## 4. Architecture CMS et espace d'administration (`/admin`)

Aucune connexion à un CMS externe (Sanity / Strapi) n'est active par défaut : les contenus reposent sur une couche de données locale typée (`src/lib/cms/repository.ts` et `src/data/`).

- Les schémas Sanity prêts à l'emploi sont fournis dans [`cms/sanity/schema.ts`](cms/sanity/schema.ts).
- L'espace réservé `/admin` dispose de deux niveaux d'accès :
  - **Super Administrateur** (connexion via `ADMIN_ACCESS_CODE` ou `SUPER_ADMIN_EMAIL` / `SUPER_ADMIN_PASSWORD`) : pilote l'ensemble du CMS, ajoute/suspend/supprime des comptes **Chargé de publications** (email + mot de passe haché avec `scrypt`), publie des actualités et consulte les brouillons et soumissions.
  - **Chargé de publications** (connexion par email + mot de passe fourni par le Super Administrateur) : accède uniquement à l'éditeur de publications (ajout de photo, titre, catégorie, contenu) ; chaque publication mise en ligne apparaît automatiquement sur la page d'accueil (`/`) et dans `/actualites`.
- Note d'hébergement & Supabase (Netlify / Vercel / Production) :
  - Sans variables Supabase, les données dynamiques sont stockées localement dans `.afy-data/`.
  - Pour un déploiement en ligne (ex. **Netlify**), exécutez [`supabase/schema.sql`](supabase/schema.sql) dans **Supabase → SQL Editor**, renseignez `SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY` (ainsi que `SUPER_ADMIN_EMAIL`, `SUPER_ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`, `ADMIN_ACCESS_CODE`) dans les variables d'environnement de Netlify et dans `.env.local`, puis lancez `npm run supabase:seed` pour synchroniser le Super Admin.
- Les modules configurables via `.env` :
  - `NEXT_PUBLIC_FEATURE_NEWS=false` (module Actualités/Blog)
  - `NEXT_PUBLIC_FEATURE_VOLUNTEER=true` (module Bénévolat)
  - `NEXT_PUBLIC_FEATURE_DONATIONS=false` (dons en ligne désactivés tant que les modalités financières officielles ne sont pas validées)

---

## 5. Formulaires et limites actuelles de l'environnement

- Les formulaires (`/contact`, `/partenaires`, `/s-engager`) valident les données côté client et serveur, appliquent un contrôle anti-spam et enregistrent les soumissions dans `.afy-submissions/*.jsonl` (et les transmettent à `CONTACT_WEBHOOK_URL` si configuré).
- **Important :** Aucun serveur SMTP n'est connecté par défaut ; aucune expédition d'email automatique n'est simulée tant que `CONTACT_WEBHOOK_URL` ou un transport mail officiel n'est pas configuré en production.

---

## 6. Éléments restant à fournir / valider par AFY avant mise en production

1. **Logo officiel AFY** (SVG ou PNG haute résolution) à placer dans `public/logos/` et ajustement éventuel des codes HEX exacts dans `src/styles/tokens.css`.
2. **Photographies officielles des activités et des membres** (avec autorisations de droit à l'image), pour remplacer les illustrations documentaires Wikimedia Commons actuellement créditées.
3. **Contenu détaillé du projet « Lead Fefi, Leader »** (actuellement enregistré en `draft`).
4. **Validation finale des listes de bailleurs et partenaires** ainsi que leurs logos officiels.
5. **URLs directes des réseaux sociaux** (« Action For Youth Rights AFY »).
6. **Clarification de gouvernance** concernant la distinction Président / Fondateur et éventuelles biographies complémentaires des membres du bureau.
7. **Activation ou non** du blog/actualités et du bénévolat, ainsi que définition officielle des **modalités de dons** (prestataires agréés, comptes officiels).
8. **Nom de domaine officiel**, nom du responsable de gestion du site et **validation juridique** du texte de politique de confidentialité.

---

## 7. Déploiement

Compatible avec tout hébergement Node.js (Vercel, VPS Linux, Coolify, Render, etc.) supportant Next.js App Router :
1. Configurer les variables d'environnement issues de `.env.example` (avec des secrets aléatoires pour `ADMIN_ACCESS_CODE` et `ADMIN_SESSION_SECRET` et l'URL canonique dans `NEXT_PUBLIC_SITE_URL`).
2. Exécuter `npm run build` puis `npm run start`.
3. Vérifier l'activation HTTPS en production.

