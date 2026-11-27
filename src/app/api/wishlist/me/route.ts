import { getCollections } from "@/lib/server/db";
import { handle, ok, requireUser } from "@/lib/server/http";

export async function GET() {
  return handle(async () => {
    const user = await requireUser();
    const { wishlist } = await getCollections();
    const items = await wishlist
      .find({ userEmail: user.email })
      .project({ studioId: 1, _id: 0 })
      .toArray();
    return ok({ studioIds: items.map((item) => item.studioId) });
  });
}
