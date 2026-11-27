import { fail, handle } from "@/lib/server/http";

/**
 * Google sign-in is handled by the Express server with google-auth-library.
 * This serverless fallback is only used when the client runs without that API.
 */
export async function POST() {
  return handle(async () => {
    return fail("Google sign-in requires the StudioSpace Express server. Use email and password instead.", 503);
  });
}
