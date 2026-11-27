import { getCollections } from "@/lib/server/db";
import { fail, handle, ok, toObjectId } from "@/lib/server/http";

type Params = { params: Promise<{ id: string }> };

export async function GET(request: Request, { params }: Params) {
  return handle(async () => {
    const { id } = await params;
    const date = new URL(request.url).searchParams.get("date") || new Date().toISOString().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail("Date must be YYYY-MM-DD.");

    const { studios, bookings } = await getCollections();
    const studio = await studios.findOne({ _id: toObjectId(id) });
    if (!studio) return fail("Studio not found.", 404);

    const slots = await bookings
      .find(
        { studioId: id, date, status: { $in: ["Pending", "Confirmed"] } },
        { projection: { startTime: 1, endTime: 1, status: 1, _id: 0 } }
      )
      .sort({ startTime: 1 })
      .toArray();
    return ok({ date, slots });
  });
}
