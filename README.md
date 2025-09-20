# Shopping Cart Example (React + Vite)

Ce projet est une démonstration d'un panier d'achat simple réalisé avec **React** et **Vite**.  
Il utilise le **React Context** pour la gestion d'état globale (produits et panier) et consomme une API locale (mockée avec json-server).

## Fonctionnalités

- Affichage d'une liste de produits avec leur stock.
- Ajout de produits au panier (stock décrémenté à chaque ajout).
- Modification de la quantité dans le panier (augmentation/diminution).
- Suppression d'un produit du panier (stock rétabli).
- Désactivation du bouton "Add to Cart" si le stock est épuisé.
- Calcul automatique du total du panier.

## Structure technique

- **React Context** pour le partage du state des produits et du panier.
- **Axios** pour la récupération des produits via une API locale.
- **Tailwind CSS** pour le style rapide et responsive.
- **json-server** pour simuler une API REST locale (`db.json`).

## Démarrage rapide

1. **Installer les dépendances** :
   ```bash
   npm install
   ```

2. **Lancer l'API locale** :
   ```bash
   npx json-server --watch db.json --port 3002
   ```

3. **Démarrer l'application React** :
   ```bash
   npm run dev
   ```

4. Accéder à [http://localhost:5173](http://localhost:5173) pour voir l'application.

## Structure des dossiers

- `src/components/` : Composants visuels (Box1, Box2, Box3, Box2Card, Box3Card…)
- `src/context/` : Contexts React pour les produits et le panier.
- `src/data/` : Données statiques et configuration API.
- `src/api/` : Requêtes Axios vers l'API produits.

## Points pédagogiques

- Utilisation avancée de React Context pour synchroniser plusieurs états.
- Gestion du stock en temps réel lors des interactions utilisateur.
- Séparation claire des responsabilités (API, context, composants).
- Utilisation de hooks personnalisés pour consommer les contextes.

---

**Auteur** : Ousmane Marra  
**Stack** : React 19, Vite, Tailwind, Axios, json-server

---

> Ce projet est idéal pour comprendre la gestion d'état globale et la communication entre composants dans
