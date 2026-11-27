import bcrypt from "bcryptjs";
import { getCollections } from "@/lib/server/db";
import { setAuthCookie } from "@/lib/server/auth";
import { fail, handle, ok, passwordIssues, publicUser } from "@/lib/server/http";

export async function POST(request: Request) {
  return handle(async () => {
    const body = await request.json().catch(() => ({}));
    const { name, email, photoURL, password } = body;
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (typeof name !== "string" || !name.trim()) return fail("Name is required.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) return fail("A valid email is required.");
    if (typeof photoURL !== "string") return fail("Photo URL is required.");

    const issues = passwordIssues(password);
    if (issues.length) return fail(`Password needs ${issues.join(", ")}.`);

    const { users } = await getCollections();
    if (await users.findOne({ email: normalizedEmail })) {
      return fail("An account with this email already exists.", 409);
    }

    const doc = {
      name: name.trim(),
      email: normalizedEmail,
      photoURL: photoURL.trim(),
      passwordHash: await bcrypt.hash(password, 10),
      provider: "credentials",
      createdAt: new Date(),
    };
    const result = await users.insertOne(doc);
    const user = { ...doc, _id: result.insertedId };

    await setAuthCookie(user);
    return ok({ message: "Registration successful.", user: publicUser(user) }, 201);
  });
}
