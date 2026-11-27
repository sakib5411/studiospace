import { MongoClient, type Db } from "mongodb";
import { setServers } from "node:dns";

/**
 * Server-only MongoDB connection used by the Next.js API routes on Vercel.
 * The connection string must be provided as the MONGODB_URI environment variable.
 */
const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || "studiospace";

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectDB(): Promise<Db> {
  if (!uri) {
    throw new Error("MONGODB_URI is not configured. Set it in the Vercel dashboard.");
  }
  if (cachedDb) return cachedDb;

  if (process.env.DNS_SERVERS) {
    setServers(process.env.DNS_SERVERS.split(",").map((s) => s.trim()).filter(Boolean));
  }

  if (!cachedClient) {
    cachedClient = new MongoClient(uri);
    await cachedClient.connect();
  }

  cachedDb = cachedClient.db(dbName);
  return cachedDb;
}

export async function getCollections() {
  const db = await connectDB();
  return {
    users: db.collection("users"),
    studios: db.collection("studios"),
    bookings: db.collection("bookings"),
    wishlist: db.collection("wishlist"),
  };
}
