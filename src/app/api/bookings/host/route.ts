import { getCollections } from "@/lib/server/db";
import { handle, ok, requireUser } from "@/lib/server/http";

export async function GET(request: Request) {
  return handle(async () => {
    const user = await requireUser();
    const status = new URL(request.url).searchParams.get("status");
    const { bookings } = await getCollections();
    const filter: Record<string, unknown> = { ownerEmail: user.email };
    if (status) filter.status = status;

    const list = await bookings.find(filter).sort({ createdAt: -1 }).toArray();
    return ok({ bookings: list });
  });
}
