import bcrypt from "bcryptjs";
import { getCollections } from "@/lib/server/db";
import { setAuthCookie } from "@/lib/server/auth";
import { fail, handle, ok, publicUser } from "@/lib/server/http";

export async function POST(request: Request) {
  return handle(async () => {
    const body = await request.json().catch(() => ({}));
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("A valid email is required.");
    if (!body.password) return fail("Password is required.");

    const { users } = await getCollections();
    const user = await users.findOne({ email });
    if (!user?.passwordHash || !(await bcrypt.compare(body.password, user.passwordHash as string))) {
      return fail("Invalid email or password.", 401);
    }

    await setAuthCookie(user as unknown as Record<string, unknown> & { _id: { toString(): string }; email: string; name: string });
    return ok({ message: "Login successful.", user: publicUser(user) });
  });
}
