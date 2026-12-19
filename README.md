# @mana/types

Shared Mana portal metadata, role constants/helpers, core permission keys and
authentication/API contracts.

```ts
import { PORTALS, PORTAL_LIST, parseRoles, hasAnyRole, VIEW_MARKETPLACE } from "@mana/types";
import type { PortalId, StoredUser, PageResponse } from "@mana/types";
```

## Contents

- `src/portal.ts` — `PORTAL_IDS`, `PORTALS`, `PORTAL_LIST`, `getPortal`, `isPortalId`.
- `src/roles.ts` — role constants, normalisation and role checks.
- `src/permissions.ts` — core cross-portal permission keys (full catalogue stays in apps for now).
- `src/api.ts` — shared API envelope, page, user, login and community contracts.

Keep this package free of React and runtime dependencies so every portal,
backend contract generator and tooling script can import it.
