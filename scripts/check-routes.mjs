import { existsSync } from "node:fs";
import { join } from "node:path";

/** Verifies that every required route has a page file before a build/deploy. */
const root = join(process.cwd(), "src", "app");
const required = [
  "page.tsx",
  "studios/page.tsx",
  "studios/[id]/page.tsx",
  "studios/edit/[id]/page.tsx",
  "add-studio/page.tsx",
  "my-listings/page.tsx",
  "my-bookings/page.tsx",
  "dashboard/page.tsx",
  "wishlist/page.tsx",
  "settings/page.tsx",
  "login/page.tsx",
  "register/page.tsx",
  "not-found.tsx",
  "loading.tsx",
  "error.tsx",
];

let failed = 0;
for (const route of required) {
  const exists = existsSync(join(root, route));
  console.log(`${exists ? "OK  " : "MISS"} ${route}`);
  if (!exists) failed += 1;
}

console.log(`\n${required.length - failed}/${required.length} required routes present.`);
process.exit(failed ? 1 : 0);
