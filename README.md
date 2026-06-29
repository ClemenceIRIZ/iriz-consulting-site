# IRIZ Consulting — Nouveau site (Astro)

## État actuel de ce squelette

Ce projet a été démarré manuellement (pas via `npm create astro`, environnement sans accès
réseau) pour poser les fondations avant de passer la main à Claude Code. Il contient :

- `astro.config.mjs` — config Astro en sortie statique (`output: 'static'`), i18n natif
  FR (défaut, sans préfixe) / EN (`/en/...`) / ES (`/es/...`).
- `src/styles/tokens.css` — système de design tokens (couleurs, typo, espacements) basé sur
  la charte IRIZ : `#0d222d` (bleu-marine "ink") et `#ee704f` (corail).
- `src/layouts/BaseLayout.astro` — layout HTML commun (meta, polices, header/footer).
- `src/components/SiteHeader.astro` — navigation responsive (menu mobile en CSS pur, sans JS).
- `src/components/SiteFooter.astro` — pied de page multilingue.
- `src/pages/index.astro` — page d'accueil complète (hero avec signature visuelle "flux de
  processus" en SVG, stats, services, témoignage Agirc-Arrco, bande CTA).

**Ce qui n'a pas pu être fait ici** : `npm install` (pas d'accès réseau dans cet environnement).
La première chose à faire est de lancer `npm install` puis `npm run dev` pour vérifier que tout
s'affiche correctement.

## Décisions déjà prises (à respecter)

1. **Stack** : Astro (statique) + Sanity (CMS headless, à connecter) + hébergement o2switch
   existant. Voir les documents `Plan_action_refonte_IRIZ_Consulting.docx` et
   `Planning_refonte_IRIZ_Consulting_SEO_GEO.docx` pour le contexte complet.
2. **Pas de builder visuel, pas d'Elementor.** Le code doit rester lisible et appartenir
   entièrement à IRIZ Consulting.
3. **Charte graphique (v2 — alignée sur le logo réel)** :
   - `--color-ink: #0d222d` (bleu-marine — header, footer, hero, sections d'autorité)
   - `--color-coral: #ee704f` (corail — accents, CTA, logo)
   - Tous les autres tons du fichier `tokens.css` sont **dérivés** de ces deux couleurs.
   - **Typographie : Poppins**, en graisses 600/700/800 (Bold/ExtraBold) pour les titres et
     les éléments forts — une seule famille, design affirmé et géométrique, cohérent avec
     les triangles du logo.
   - **Logo réel intégré** : `public/logo-blanc.svg` (symbole seul, pour fonds sombres) et
     `public/logo-couleur.svg` (symbole + wordmark "IRIZ", pour fonds clairs). Ce sont des
     SVG contenant une image bitmap encodée — ça s'affiche bien, mais ce ne sont pas des
     vecteurs purs ; si des fichiers SVG vectoriels propres existent, les substituer.
   - **Fond bleu marine** appliqué au header, au footer et au hero de chaque page (via la
     classe utilitaire `.surface-ink` définie dans `tokens.css`), pas sur tout le site —
     le reste du contenu reste sur fond clair pour la lisibilité.
4. **Responsive obligatoire** : breakpoint principal à 880px pour la navigation (menu plein
   écran sous ce seuil). Tester systématiquement mobile / tablette / desktop sur chaque
   nouvelle page.
5. **Formulaire de contact dans le footer** (déjà fait dans `SiteFooter.astro`) : nom, email,
   message. Pas encore connecté à un service d'envoi réel (à faire : un endpoint serverless,
   ou un service tiers comme Formspree, le temps que le CMS/backend soit en place).
6. **SEO/GEO intégrés dès la construction**, pas en après-coup :
   - Une page = une intention claire (voir `Structure_site_IRIZ_Consulting.docx`).
   - Title + meta description uniques par page (gérés via les props du layout).
   - Sitemap automatique (déjà configuré via `@astrojs/sitemap`).
   - Prévoir des données structurées JSON-LD sur les pages clés (Organization, FAQPage,
     Service) — pas encore fait dans ce squelette, à ajouter.
   - Vérifier le `robots.txt` final pour s'assurer qu'aucun robot IA (GPTBot, ClaudeBot,
     PerplexityBot, Google-Extended) n'est bloqué.
   - Chaque page importante doit ouvrir avec un paragraphe de réponse directe (1-3 phrases)
     avant les détails — c'est ce que les moteurs IA citent le plus facilement.

## Arborescence cible (voir Structure_site_IRIZ_Consulting.docx pour le détail complet)

```
/                          Accueil
/a-propos/                 À propos (+ Team IRIZ, RSE)
/services/                 Services Pega (delivery, LSA, staffing, MCO)
/formations-pega/          Centre de formation (BA, SA, SSA, Customer Service...)
/glossaire-pega/           Glossaire & FAQ — NOUVELLE page, clé pour le GEO
/recrutement/              Carrières (+ fiches de poste séparées)
/actualites/                Blog
/contact/
/mentions-legales/
/confidentialite/

+ équivalents /en/... et /es/... (ES limité aux formations pour l'instant)
```

## Prochaines étapes suggérées pour Claude Code

1. `npm install`, vérifier `npm run dev`, contrôler le rendu du hero et du header mobile.
2. Construire les pages de second niveau (`/services/`, `/formations-pega/`, `/a-propos/`)
   en réutilisant les composants déjà posés (`.service-card`, `.btn-primary`, etc.) plutôt
   qu'en réinventant des styles.
3. Créer le composant de carte "fiche de poste" pour `/recrutement/` (liste + pages détaillées
   séparées, comme sur le site actuel).
4. Préparer les schémas de contenu Sanity correspondant à cette arborescence (un schéma par
   type : page institutionnelle, service, formation, offre d'emploi, article de blog, terme
   de glossaire) puis remplacer le contenu en dur de `index.astro` par des requêtes Sanity.
5. Mettre en place le routing EN/ES restant et la logique de bascule de langue (déjà câblée
   dans `SiteHeader.astro`, à étendre aux pages manquantes).
6. Ajouter les redirections 301 depuis les anciennes URLs WordPress une fois la cartographie
   SEO finalisée (cf. Phase 1 du planning).
7. Mettre en place le pipeline de déploiement vers o2switch (build → transfert SSH/FTP ou
   Git cPanel) une fois le contenu Sanity branché.

## Commandes

```bash
npm install
npm run dev       # serveur local sur http://localhost:4321
npm run build     # génère le site statique dans dist/
npm run preview   # prévisualise le build de production
```
