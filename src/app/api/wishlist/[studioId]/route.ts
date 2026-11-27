import { getCollections } from "@/lib/server/db";
import { handle, ok, requireUser } from "@/lib/server/http";

type Params = { params: Promise<{ studioId: string }> };

export async function POST(_request: Request, { params }: Params) {
  return handle(async () => {
    const user = await requireUser();
    const { studioId } = await params;
    const { wishlist } = await getCollections();
    await wishlist.updateOne(
      { userEmail: user.email, studioId },
      { $setOnInsert: { createdAt: new Date() } },
      { upsert: true }
    );
    return ok({ message: "Studio saved to your wishlist." });
  });
}

export async function DELETE(_request: Request, { params }: Params) {
  return handle(async () => {
    const user = await requireUser();
    const { studioId } = await params;
    const { wishlist } = await getCollections();
    await wishlist.deleteOne({ userEmail: user.email, studioId });
    return ok({ message: "Studio removed from your wishlist." });
  });
}
