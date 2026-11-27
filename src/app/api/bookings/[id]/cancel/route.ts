import { getCollections } from "@/lib/server/db";
import { fail, handle, ok, requireUser, toObjectId } from "@/lib/server/http";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(_request: Request, { params }: Params) {
  return handle(async () => {
    const user = await requireUser();
    const { id } = await params;
    const { bookings } = await getCollections();
    const booking = await bookings.findOne({ _id: toObjectId(id) });
    if (!booking) return fail("Booking not found.", 404);
    if (booking.userEmail !== user.email) return fail("You can only cancel your own bookings.", 403);
    if (booking.status !== "Pending") return fail("Only pending bookings can be cancelled.");

    await bookings.updateOne({ _id: booking._id }, { $set: { status: "Cancelled", cancelledAt: new Date() } });
    return ok({ message: "Booking cancelled.", booking: { ...booking, status: "Cancelled" } });
  });
}
