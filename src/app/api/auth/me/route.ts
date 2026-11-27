import { getCollections } from "@/lib/server/db";
import { getUserFromCookies, setAuthCookie } from "@/lib/server/auth";
import { fail, handle, ok, publicUser, requireUser } from "@/lib/server/http";

export async function GET() {
  return handle(async () => {
    const tokenUser = await getUserFromCookies();
    if (!tokenUser) return fail("You must be logged in to perform this action.", 401);
    return ok({ user: publicUser(tokenUser as unknown as Record<string, unknown>) });
  });
}

export async function PATCH(request: Request) {
  return handle(async () => {
    const tokenUser = await requireUser();
    const body = await request.json().catch(() => ({}));
    const updates: Record<string, string> = {};
    if (typeof body.name === "string" && body.name.trim()) updates.name = body.name.trim();
    if (typeof body.photoURL === "string" && body.photoURL.trim()) updates.photoURL = body.photoURL.trim();
    if (!Object.keys(updates).length) return fail("Provide a name or photo URL to update.");

    const { users } = await getCollections();
    await users.updateOne({ email: tokenUser.email }, { $set: updates });
    const user = await users.findOne({ email: tokenUser.email });
    if (!user) return fail("User not found.", 404);

    await setAuthCookie(user as unknown as Record<string, unknown> & { _id: { toString(): string }; email: string; name: string });
    return ok({ message: "Profile updated.", user: publicUser(user) });
  });
}
