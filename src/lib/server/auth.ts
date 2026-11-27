import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { type ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";

export const COOKIE_NAME = "ss_token";
const SECRET = process.env.JWT_SECRET || "studiospace_default_jwt_secret_key_2026";
const SEVEN_DAYS_SECONDS = 7 * 24 * 60 * 60;

export interface TokenPayload {
  sub: string;
  email: string;
  name: string;
  photoURL?: string;
}

export function signToken(user: { _id: { toString(): string }; email: string; name: string; photoURL?: string }): string {
  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
      photoURL: user.photoURL || "",
    },
    SECRET,
    { expiresIn: "7d" }
  );
}

export function verifyToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

export async function getUserFromCookies(): Promise<TokenPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}

export function getAuthCookieOptions(): Partial<ResponseCookie> {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    maxAge: SEVEN_DAYS_SECONDS,
    path: "/",
  };
}

export async function setAuthCookie(user: {
  _id: { toString(): string };
  email: string;
  name: string;
  photoURL?: string;
}) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, signToken(user), getAuthCookieOptions() as ResponseCookie);
}

export async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
