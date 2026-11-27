import { getCollections } from "@/lib/server/db";
import { fail, handle, ok, requireUser, toObjectId } from "@/lib/server/http";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Params) {
  return handle(async () => {
    const user = await requireUser();
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const status = body.status;
    if (!["Confirmed", "Completed", "Cancelled"].includes(status)) return fail("Invalid status value.");

    const { bookings } = await getCollections();
    const booking = await bookings.findOne({ _id: toObjectId(id) });
    if (!booking) return fail("Booking not found.", 404);
    if (booking.ownerEmail !== user.email) return fail("Only the studio host can change booking status.", 403);

    await bookings.updateOne({ _id: booking._id }, { $set: { status } });
    return ok({ message: `Booking marked ${status}.`, booking: { ...booking, status } });
  });
}
