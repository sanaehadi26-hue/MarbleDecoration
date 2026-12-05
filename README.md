# Marble Decoration — site catalogue premium

Site construit avec Next.js App Router, JavaScript et CSS.

## Lancer dans Visual Studio Code

1. Installer Node.js LTS : https://nodejs.org/
2. Décompresser `MarbleDecoration.zip` et ouvrir le dossier `MarbleDecoration` dans VS Code.
3. Ouvrir Terminal → New Terminal.
4. Lancer :

```bash
npm install
npm run dev
```

5. Visiter http://localhost:3000

Pour vérifier la version de production : `npm run build`, puis `npm run start`.

## Fonctionnalités

- Page d'accueil responsive en français.
- Catalogue filtrable par catégories et champ de recherche.
- Fiches produits interactives.
- Variantes couleur/pierre, dimensions et finition.
- Prix indicatifs dynamiques selon les options (démonstration uniquement).
- Demande de devis WhatsApp préremplie avec les choix du client.
- Vidéo fournie intégrée au site.
- Images locales dans `public/images`.

## À personnaliser avant publication

Les prix sont des valeurs de démonstration : les remplacer par les vrais prix ou mettre `base: 0` pour afficher « Sur devis ». Confirmer les matériaux, coloris, dimensions, finitions, disponibilités, délais et livraison. Certaines photos ont été fournies comme inspirations et sont identifiées comme telles sur le site. Ajouter l'URL exacte de la page Facebook, les mentions légales, politique de confidentialité, retours et CGV. Le site est actuellement un catalogue avec demandes de devis WhatsApp, sans paiement en ligne ni stock connecté.

Les produits se modifient dans le tableau `products` de `app/page.js`.
