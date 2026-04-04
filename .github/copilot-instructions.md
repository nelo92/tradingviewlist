# Copilot instructions for tradingviewlist

## Big picture architecture
- This is a single Angular 20 app (no backend service in repo) with Firebase Hosting + Firestore as the data store.
- Root routing lazy-loads feature areas from [src/app/app-routing.module.ts](src/app/app-routing.module.ts):
  - `/list` -> `ListModule` (current production flow)
  - `/v2` -> `V2Module` (design sandbox / in-progress)
  - `/test` -> standalone `TestComponent`
- App bootstrap and Firebase providers are configured in [src/app/app.module.ts](src/app/app.module.ts).
- Data access boundary is `ListService` in [src/app/list/list.service.ts](src/app/list/list.service.ts). UI components should call this service instead of using Firestore APIs directly.

## Firestore model and flow
- Firestore structure is hierarchical:
  - `lists/{listId}` documents with `{ name }`
  - `lists/{listId}/symbols/{symbolId}` documents with `{ name }`
- `listId` and `symbolId` are user-facing names (doc IDs), not generated IDs.
- `loadList()` auto-creates `DEFAULT` list when DB is empty; keep this behavior unless intentionally changing onboarding.
- Deleting a list currently deletes all child `symbols` docs first, then deletes the list doc.
- Symbol row drag/drop in UI is local only (`moveItemInArray`); no persisted ordering yet.

## UI and coding patterns specific to this repo
- Feature modules still use NgModules (e.g. `ListModule`), but standalone components are also used (`TestComponent`, `V2WelcomeComponent`). Keep whichever style the surrounding area uses.
- Components/services prefer Angular `inject()` instead of constructor DI.
- Constants are centralized in [src/app/constants](src/app/constants) and re-exported through [src/app/constants/index.ts](src/app/constants/index.ts); import from the barrel when possible.
- Templates mix Angular Material + Bootstrap utility classes; preserve this mix instead of migrating one framework at a time.
- Angular template control flow uses modern `@for` syntax in list views.
- Forms uppercase input values in template (`oninput="this.value = this.value.toUpperCase()"`); keep behavior for list and symbol names.

## Dev workflows
- Install/start/test/build:
  - `npm start` (dev server, Angular CLI)
  - `npm test` (Karma/Jasmine)
  - `npm run build` (production build)
- Default serve config is development; default build config is production (see [angular.json](angular.json)).
- PWA/service worker is enabled only outside dev mode.
- Firebase deploy command documented in [docs/firebase-command.md](docs/firebase-command.md): `firebase deploy --only hosting`.

## Important project caveats
- Environment usage is intentionally non-standard: app code imports `environment.development` directly in [src/app/app.module.ts](src/app/app.module.ts) and [src/app/app.component.ts](src/app/app.component.ts).
- Firestore rules file in repo is time-limited and likely stale; avoid assuming current prod security policy from local rule text alone.
- Keep changes targeted: this codebase has many debug `console.log` traces used as runtime breadcrumbs.
