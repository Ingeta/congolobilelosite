# Congo Lobi Lelo — site éditorial et studio CMS

Prototype React/Vite prêt pour Vercel. L'accueil reprend les thèmes, la signature éditoriale et des titres publiés sur Congo Lobi Lelo; les textes sont des résumés courts et les liens de lecture renvoient vers le site source.

## Démarrer
- `npm install`
- `npm run dev`
- `npm run build`

## Déploiement Vercel
Importer ce dossier dans Vercel. Framework: Vite; commande de build `npm run build`; dossier de sortie `dist`.

## Console éditoriale
Cliquer sur « Studio » dans le pied de page ou ouvrir `/admin`. Le tableau de bord de démonstration permet de modifier les réglages visuels, langues, navigation, pages, formulaires, SEO, catalogue et sauvegardes. Les données de la démo sont conservées dans le stockage local du navigateur.

## À connecter avant une mise en production
Le studio est un prototype front-end. Pour une vraie publication multi-utilisateur, remplacer le stockage local par une API/CMS (par ex. Sanity, Strapi ou WordPress REST), activer authentification et rôles, paiement fournisseur, e-mail transactionnel, sauvegardes distantes et gestion de consentement. Les formulaires et la boutique affichent des états de démonstration et ne collectent ni ne transmettent de données.

Contenus de référence : https://congolobilelo.com/ (consulté pour les titres, extraits et présentation de la plateforme).
