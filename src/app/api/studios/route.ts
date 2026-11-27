import { getCollections } from "@/lib/server/db";
import { fail, handle, numberOr, ok, requireUser } from "@/lib/server/http";

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function GET(request: Request) {
  return handle(async () => {
    const params = new URL(request.url).searchParams;
    const filter: Record<string, unknown> = {};
    const category = params.get("category");
    const q = params.get("q");
    const minPrice = params.get("minPrice");
    const maxPrice = params.get("maxPrice");
    const ownerEmail = params.get("ownerEmail");

    if (category && category !== "All") filter.category = category;
    if (ownerEmail) filter.ownerEmail = ownerEmail;
    if (minPrice !== null || maxPrice !== null) {
      filter.hourlyRate = {
        ...(minPrice !== null ? { $gte: numberOr(minPrice, 0) } : {}),
        ...(maxPrice !== null ? { $lte: numberOr(maxPrice, Number.MAX_SAFE_INTEGER) } : {}),
      };
    }
    if (q?.trim()) {
      const regex = new RegExp(escapeRegex(q.trim()), "i");
      filter.$or = [{ title: regex }, { location: regex }, { category: regex }, { overview: regex }];
    }

    const { studios } = await getCollections();
    const sorts: Record<string, Record<string, 1 | -1>> = {
      newest: { createdAt: -1 },
      rating: { rating: -1, createdAt: -1 },
      priceAsc: { hourlyRate: 1 },
      priceDesc: { hourlyRate: -1 },
    };
    const sort = params.get("sort") || "newest";

    let cursor = studios.find(filter);
    if (params.get("featured") === "true") {
      cursor = cursor.sort({ rating: -1, createdAt: -1 }).limit(6);
    } else {
      cursor = cursor.sort(sorts[sort] || sorts.newest);
      const limit = params.get("limit");
      if (limit) cursor = cursor.limit(Math.min(numberOr(limit, 50), 100));
    }

    return ok({ studios: await cursor.toArray() });
  });
}

export async function POST(request: Request) {
  return handle(async () => {
    const user = await requireUser();
    const body = await request.json().catch(() => ({}));
    const required = ["title", "category", "hourlyRate", "location", "imageUrl", "overview"];
    for (const field of required) {
      if (body[field] === undefined || body[field] === "") return fail(`${field} is required.`);
    }

    const { studios } = await getCollections();
    const doc = {
      title: String(body.title).trim(),
      category: body.category,
      hourlyRate: numberOr(body.hourlyRate, 0),
      securityDeposit: numberOr(body.securityDeposit, 0),
      maxCapacity: numberOr(body.maxCapacity, 1),
      location: String(body.location).trim(),
      imageUrl: String(body.imageUrl).trim(),
      gallery: Array.isArray(body.gallery) ? body.gallery.filter(Boolean) : [String(body.imageUrl).trim()],
      amenities: Array.isArray(body.amenities) ? body.amenities : [],
      overview: String(body.overview).trim(),
      rating: numberOr(body.rating, 4.8),
      ownerEmail: user.email,
      ownerName: user.name,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const result = await studios.insertOne(doc);
    return ok({ message: "Studio listed successfully.", studio: { ...doc, _id: result.insertedId } }, 201);
  });
}
