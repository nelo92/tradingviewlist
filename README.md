# TradingView List

Application Angular + Firebase pour gerer des watchlists de symboles et ouvrir rapidement chaque symbole dans TradingView.

## Liens

- Production: https://tradingview-list.web.app
- Firebase Hosting: https://tradingview-list.firebaseapp.com
- Trello: https://trello.com/b/n9GEoL54/tradingview-list

## Fonctionnalites

- Creation de listes personnalisees (ex: `SCALPING`, `SWING`, `ALTS`)
- Creation automatique d'une liste `DEFAULT` au premier lancement
- Suppression d'une liste (avec suppression de ses symboles associes)
- Ajout de symboles (normalises en majuscules dans le formulaire)
- Suppression d'un symbole
- Reorganisation des symboles par drag & drop
- Persistance de l'ordre des symboles en base
- Ouverture d'un symbole en 1 clic sur TradingView (prefixe exchange `BINANCE`)

## Stack technique

- Angular 20
- Angular Material + Bootstrap
- Firebase Hosting
- Firestore

## Modele de donnees Firestore

Structure utilisee:

- `lists/{listId}`
- `lists/{listId}/symbols/{symbolId}`

Exemple:

```text
lists/DEFAULT
lists/DEFAULT/symbols/BTCUSDT
lists/DEFAULT/symbols/ETHUSDT
```

Champs principaux:

- Liste: `name`
- Symbole: `name`, `order`

## Lancement local

```bash
npm install
npm start
```

Application servie en dev via Angular CLI.

## Scripts utiles

```bash
npm start
npm test
npm run build
```

## Deploiement

```bash
firebase deploy --only hosting
```

Voir aussi: `docs/firebase-command.md`.

## Notes de version

Consulter les [Release Notes](docs/release-notes.md) pour l'historique des versions et changements.
