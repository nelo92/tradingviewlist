# Notes de Version - TradingView List

## [1.4.0] - 2026-06-27

### 🎨 Évolutions UX / Design
- **Curseur drag & drop amélioré**
  - Curseur main ouverte (`grab`) au survol de l'icône de déplacement
  - Curseur main fermée (`grabbing`) pendant le glisser-déposer d'une ligne
- **Thème et typographie**
  - Revue générale de l'UX et ajout d'une police de thème personnalisée

---

## [1.3.0] - 2026-04-11

### ✨ Nouvelle fonctionnalité
- **Gestion des listes par utilisateur**
  - Chaque utilisateur authentifié dispose maintenant de ses propres listes
  - Les listes sont isolées par compte pour une meilleure confidentialité des données
  - Création/vérification automatiques des données utilisateur à la connexion
  - Meilleure cohérence de l'expérience entre connexion classique et connexion Google

---

## [1.2.0] - 2026-04-06

### ✨ Nouvelle fonctionnalité
- **Pagination**
  - Ajout de la pagination pour naviguer facilement entre les éléments de liste
  - Amélioration de la lisibilité et du confort d'utilisation sur les longues listes

---

## [1.1.0] - 2026-03-07

### 🔄 Migration majeure
- **Migration vers Angular 20** - Mise à jour complète du framework Angular
  - Mise à jour de toutes les dépendances associées
  - @angular/core, @angular/platform-browser, @angular/router vers v20.3.17
  - @angular/fire vers v20.0.1
  - @angular/material vers v20.2.14

### ✨ Améliorations
- Compatibilité avec Angular 20 et ses optimisations de performance
- Support des dernières versions de RxJS (7.8.0)
- Mise à jour de TypeScript vers 5.9.3
- @angular/cdk mise à jour vers v20.2.14

### 📦 Dépendances mises à jour
- `@ng-bootstrap/ng-bootstrap` : v19.0.0
- `bootstrap` : v5.3.3
- `bootstrap-icons` : v1.11.3
- `@material-design-icons/font` : v0.14.15

### 🔧 Infrastructure
- Firebase déploiement maintenu et fonctionnel
- Service Worker (@angular/service-worker v20.3.17) pour PWA
- Firestore intégré pour la gestion des données

---

## [1.0.0] - Initial

### ✅ Fonctionnalités principales
- **Gestion de listes TradingView**
  - Créer et gérer des listes personnalisées
  - Stockage des listes via Firestore
  - Liste par défaut automatique

- **Intégration TradingView**
  - Liens directs vers TradingView pour les symboles
  - Support des échanges :
    - BINANCE
    - BYBIT
  - Format de symboles simplifié (ex: BTCUSDT)

- **Interface utilisateur**
  - Angular Material Design
  - Bootstrap 5 et bootstrap-icons
  - Responsive et moderne

- **Architecture**
  - Architecture modulaire Angular
  - Service de gestion des listes (ListService)
  - Intégration Firebase/Firestore
  - Progressive Web App (PWA) avec Service Worker

- **Authentification & Base de données**
  - Firebase Firestore pour le stockage des données
  - Gestion des listes par utilisateur

### 🛠️ Stack technique
- **Frontend** : Angular 19, TypeScript
- **UI** : Angular Material, Bootstrap 5, ng-bootstrap
- **Backend** : Firebase, Firestore
- **Build** : Angular CLI, Webpack
- **Tests** : Jasmine, Karma

### 🌐 Déploiement
- Firebase Hosting
- URLs de production :
  - https://tradingview-list.web.app
  - https://tradingview-list.firebaseapp.com

---

## 📝 Notes importantes

### Pour les développeurs
- Configuration TypeScript strict activée
- Service Worker supporté pour les cache et offline mode
- Material Icons et Design consistent

### Pour les utilisateurs
- Interface intuitive pour gérer les watchlists
- Accès rapide aux charts TradingView
- Synchronisation cloud via Firebase

---

**Créateur** : MAU  
**Repository** : tradingviewlist  
**Licence** : Closed Source