# rimfrost-portal-fe-contracts

Kontrakt mellan `rimfrost-portal-handlaggare` och mikrofrontendar: props som portalen skickar och eventet `task-done` som mikrofrontendar skickar tillbaka.

| Typ                  | Används av                                             |
| -------------------- | ------------------------------------------------------ |
| `PortalTaskProps`    | En uppgifts mikrofrontend, t.ex. `rimfrost-regel-*-fe` |
| `PortalProcessProps` | En processvy, t.ex. `rimfrost-process-*-fe`            |
| `TaskDoneDetail`     | En mikrofrontend som skickar eventet `task-done`       |

Se [index.d.ts](index.d.ts) för typerna och deras beskrivningar.

## Installation

Kontraktet publiceras inte till npm. Installera det direkt från GitHub på en släppt tagg:

```json
"dependencies": {
  "rimfrost-portal-fe-contracts": "github:Forsakringskassan/rimfrost-portal-fe-contracts#0.0.1"
}
```

Renovate uppdaterar taggen när en ny version släpps.

## Användning

I en mikrofrontend:

```ts
import type { PortalTaskProps } from "rimfrost-portal-fe-contracts";

const { handlaggningId, authorization } = defineProps<PortalTaskProps>();
```

## Ändra kontraktet

En ny, ändrad eller borttagen prop eller eventfält är en kontraktsändring:

1. Ändra `index.d.ts` här och släpp en ny version.
2. Uppdatera portalen och mikrofrontendarna till den nya versionen.

Portalen ska aldrig skicka en prop som inte finns i kontraktet.

## Release

Kör workflowet **Release** manuellt. Det sätter versionen utifrån commit-meddelandena ([Conventional Commits](https://www.conventionalcommits.org/)), skapar taggen och uppdaterar `CHANGELOG.md`.

`version` i `package.json` uppdateras inte vid release, så lockfiler hos konsumenterna visar `0.0.0`. Den gällande versionen är git-taggen.
