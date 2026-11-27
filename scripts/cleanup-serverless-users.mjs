import { readFileSync } from "node:fs";
import { setServers } from "node:dns";
import { MongoClient } from "mongodb";

setServers(["8.8.8.8", "1.1.1.1"]);

const env = Object.fromEntries(
  readFileSync(".env", "utf8")
    .split(/\r?\n/)
    .filter((line) => line.includes("=") && !line.startsWith("#"))
    .map((line) => {
      const index = line.indexOf("=");
      return [line.slice(0, index).trim(), line.slice(index + 1).trim()];
    })
);

const client = new MongoClient(env.MONGODB_URI);
await client.connect();
const result = await client.db(env.DB_NAME || "studiospace").collection("users").deleteMany({
  email: { $regex: /^slcheck/ },
});
console.log("deleted test users:", result.deletedCount);
await client.close();
process.exit(0);
