import { getCollections } from "@/lib/server/db";
import { handle, ok, publicUser } from "@/lib/server/http";

export async function GET() {
  return handle(async () => {
    const { users } = await getCollections();
    const list = await users.find({}, { projection: { passwordHash: 0 } }).sort({ createdAt: -1 }).toArray();
    return ok({ total: list.length, users: list.map(publicUser) });
  });
}
