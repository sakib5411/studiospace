import { getCollections } from "@/lib/server/db";
import { handle, ok, requireUser } from "@/lib/server/http";

export async function GET() {
  return handle(async () => {
    const user = await requireUser();
    const { studios } = await getCollections();
    const list = await studios.find({ ownerEmail: user.email }).sort({ createdAt: -1 }).toArray();
    return ok({ studios: list });
  });
}
