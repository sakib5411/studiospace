import { getCollections } from "@/lib/server/db";
import { hasTimeOverlap, isValidTimeRange } from "@/lib/server/booking";
import { fail, handle, numberOr, ok, requireUser, toObjectId } from "@/lib/server/http";

export async function POST(request: Request) {
  return handle(async () => {
    const user = await requireUser();
    const body = await request.json().catch(() => ({}));
    const { studioId, date, startTime, endTime } = body;
    if (!studioId || !date || !startTime || !endTime) {
      return fail("Studio, date, start time and end time are required.");
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail("Date must be YYYY-MM-DD.");
    if (!isValidTimeRange(startTime, endTime)) {
      return fail("Times must use HH:MM format and end time must be later than start time.");
    }

    const { studios, bookings } = await getCollections();
    const studio = await studios.findOne({ _id: toObjectId(studioId) });
    if (!studio) return fail("Studio not found.", 404);

    const collision = await bookings.findOne({
      studioId: String(studioId),
      date,
      status: "Confirmed",
      $and: [{ startTime: { $lt: endTime } }, { endTime: { $gt: startTime } }],
    });
    if (collision && hasTimeOverlap(startTime, endTime, collision.startTime as string, collision.endTime as string)) {
      return fail(
        `This studio is already booked from ${collision.startTime} to ${collision.endTime} on ${date}. Please choose another slot.`,
        409
      );
    }

    const doc = {
      studioId: String(studioId),
      studioTitle: studio.title,
      studioImage: studio.imageUrl,
      hourlyRate: numberOr(studio.hourlyRate, 0),
      userEmail: user.email,
      userName: user.name,
      ownerEmail: studio.ownerEmail,
      date,
      startTime,
      endTime,
      note: typeof body.note === "string" ? body.note.trim() : "",
      status: "Pending",
      createdAt: new Date(),
    };
    const result = await bookings.insertOne(doc);
    return ok({ message: "Booking request sent.", booking: { ...doc, _id: result.insertedId } }, 201);
  });
}
