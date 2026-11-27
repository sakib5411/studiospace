import { getCollections } from "@/lib/server/db";
import { fail, handle, ok, requireUser, toObjectId } from "@/lib/server/http";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  return handle(async () => {
    const { id } = await params;
    const { studios } = await getCollections();
    const studio = await studios.findOne({ _id: toObjectId(id) });
    if (!studio) return fail("Studio not found.", 404);
    return ok({ reviews: studio.reviews || [] });
  });
}

export async function POST(request: Request, { params }: Params) {
  return handle(async () => {
    const user = await requireUser();
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const rating = Number(body.rating);
    if (!Number.isFinite(rating) || rating < 1 || rating > 5) return fail("Rating must be 1–5.");
    if (typeof body.comment !== "string" || !body.comment.trim()) return fail("A review comment is required.");

    const { studios } = await getCollections();
    const objectId = toObjectId(id);
    const studio = await studios.findOne({ _id: objectId });
    if (!studio) return fail("Studio not found.", 404);
    if (studio.ownerEmail === user.email) return fail("You cannot review your own studio.");

    const review = {
      id: Date.now().toString(),
      userName: user.name,
      userEmail: user.email,
      rating,
      comment: body.comment.trim(),
      createdAt: new Date(),
    };
    const reviews = [...(studio.reviews || []), review];
    const average = reviews.reduce((sum: number, r: { rating: number }) => sum + Number(r.rating || 0), 0) / reviews.length;

    await studios.updateOne({ _id: objectId }, { $set: { reviews, rating: Math.round(average * 10) / 10 } });
    return ok({ message: "Review added.", review, rating: Math.round(average * 10) / 10 }, 201);
  });
}
