import { getCollections } from "@/lib/server/db";
import { fail, handle, numberOr, ok, requireUser, toObjectId } from "@/lib/server/http";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  return handle(async () => {
    const { id } = await params;
    const { studios } = await getCollections();
    const studio = await studios.findOne({ _id: toObjectId(id) });
    if (!studio) return fail("Studio not found.", 404);
    return ok({ studio });
  });
}

export async function PUT(request: Request, { params }: Params) {
  return handle(async () => {
    const user = await requireUser();
    const { id } = await params;
    const { studios } = await getCollections();
    const objectId = toObjectId(id);
    const existing = await studios.findOne({ _id: objectId });
    if (!existing) return fail("Studio not found.", 404);
    if (existing.ownerEmail !== user.email) return fail("You are not the owner of this studio.", 403);

    const body = await request.json().catch(() => ({}));
    const update = {
      title: String(body.title || "").trim(),
      category: body.category,
      hourlyRate: numberOr(body.hourlyRate, 0),
      securityDeposit: numberOr(body.securityDeposit, 0),
      maxCapacity: numberOr(body.maxCapacity, 1),
      location: String(body.location || "").trim(),
      imageUrl: String(body.imageUrl || "").trim(),
      gallery: Array.isArray(body.gallery) ? body.gallery : [String(body.imageUrl || "").trim()],
      amenities: Array.isArray(body.amenities) ? body.amenities : [],
      overview: String(body.overview || "").trim(),
      rating: numberOr(body.rating, 4.8),
      updatedAt: new Date(),
    };
    await studios.updateOne({ _id: objectId }, { $set: update });
    return ok({ message: "Studio updated successfully.", studio: { ...existing, ...update } });
  });
}

export async function DELETE(_request: Request, { params }: Params) {
  return handle(async () => {
    const user = await requireUser();
    const { id } = await params;
    const { studios, bookings, wishlist } = await getCollections();
    const objectId = toObjectId(id);
    const existing = await studios.findOne({ _id: objectId });
    if (!existing) return fail("Studio not found.", 404);
    if (existing.ownerEmail !== user.email) return fail("You are not the owner of this studio.", 403);

    await studios.deleteOne({ _id: objectId });
    await bookings.deleteMany({ studioId: id });
    await wishlist.deleteMany({ studioId: id });
    return ok({ message: "Studio deleted successfully." });
  });
}
