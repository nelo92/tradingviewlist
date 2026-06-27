# TradingView List

Application Angular + Firebase pour gerer des watchlists de symboles et ouvrir rapidement chaque symbole dans TradingView.

## Liens

- Production: https://tradingview-list.web.app
- Firebase Hosting: https://tradingview-list.firebaseapp.com
- Trello: https://trello.com/b/n9GEoL54/tradingview-list

## Project configuration

#### pre requirements

Need file <firebase.config> and put it in directory src/environnements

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
