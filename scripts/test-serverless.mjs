/** Smoke test for the Next.js serverless API routes. Run against `next dev -p 3002`. */
const base = process.env.TEST_URL || "http://localhost:3002";
let cookie = "";

async function call(path, options = {}) {
  const response = await fetch(`${base}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(cookie ? { Cookie: cookie } : {}),
      ...(options.headers || {}),
    },
  });
  const setCookie = response.headers.get("set-cookie");
  if (setCookie) cookie = setCookie.split(";")[0];
  const data = await response.json().catch(() => ({}));
  return { status: response.status, data };
}

const email = `slcheck${Date.now()}@studiospace.app`;
const register = await call("/api/auth/register", {
  method: "POST",
  body: JSON.stringify({ name: "Serverless Check", email, photoURL: "https://example.com/a.jpg", password: "Check123" }),
});
const me = await call("/api/auth/me");
const studios = await call("/api/studios?featured=true");

console.log("register:", register.status, register.data.message || "");
console.log("me:      ", me.status, me.data.user?.email || "");
console.log("featured:", studios.status, studios.data.studios?.length);

const pass = register.status === 201 && me.status === 200 && me.data.user?.email === email && studios.status === 200 && studios.data.studios.length <= 6;
console.log(pass ? "ALL PASS" : "FAILED");
process.exit(pass ? 0 : 1);
