import { clearAuthCookie } from "@/lib/server/auth";
import { handle, ok } from "@/lib/server/http";

export async function POST() {
  return handle(async () => {
    await clearAuthCookie();
    return ok({ message: "Logged out." });
  });
}
