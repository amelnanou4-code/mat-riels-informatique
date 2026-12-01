# Mat-Riels Informatique — site vitrine / boutique

Site web statique pour une boutique de matériel informatique en Algérie (ordinateurs, imprimantes,
écrans, composants, périphériques…). Prix affichés en **dinars algériens (DA)**, livraison dans les
**58 wilayas**, paiement à la livraison.

**Technologies : HTML5 · CSS3 · JavaScript vanilla** (aucun framework, aucun build).

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : hero, catégories, produits vedettes, offres, avantages, témoignages, newsletter |
| `produits.html` | Catalogue : filtres (catégorie, marque, prix, disponibilité), tri, recherche, pagination |
| `produit.html?id=…` | Fiche produit : galerie, caractéristiques, estimateur de livraison par wilaya, produits similaires |
| `panier.html` | Panier persistant (localStorage), code promo, commande simulée avec confirmation |
| `contact.html` | Formulaire de contact validé, coordonnées, carte, FAQ en accordéon |
| `a-propos.html` | Histoire, chiffres clés, engagements |

## Structure

```
css/style.css        design system « Navy & Gold » + composants + responsive
js/data.js           catalogue (24 produits), catégories, wilayas, frais de livraison, codes promo
js/main.js           header, recherche, panier/drawer, favoris, toasts, animations (partagé)
js/home.js           rendus de la page d'accueil
js/catalog.js        filtres/tri/recherche du catalogue + synchronisation URL
js/product.js        fiche produit
js/cart.js           page panier + tunnel de commande
js/contact.js        formulaire de contact + FAQ
assets/images/       visuels (photos produits, hero, bannière)
```

## Lancer le site

Aucune dépendance : ouvrir `index.html` directement, ou servir le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Fonctionnalités

- Panier et favoris persistés en `localStorage`, drawer latéral, barre « livraison offerte ».
- Filtres combinables avec chips de suppression et URL partageable (`?cat=`, `?q=`, `?brands=`, `?max=`, `?stock=`, `?sort=`).
- Codes promo de démonstration : `BIENVENUE10` (−10 %), `ALGERIE5` (−5 %).
- Livraison : gratuite dès 20 000 DA, sinon 500 / 800 / 1 200 DA selon la wilaya.
- Formulaire de commande et de contact avec validation côté client (démo, sans backend).
- Design responsive (mobile → desktop), accessibilité (aria, focus visible, `prefers-reduced-motion`).

> Catalogue, prix et coordonnées sont des données de démonstration.
