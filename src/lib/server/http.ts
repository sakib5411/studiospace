import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getUserFromCookies } from "@/lib/server/auth";

export function ok<T extends Record<string, unknown>>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ message }, { status });
}

export async function handle(fn: () => Promise<Response>): Promise<Response> {
  try {
    return await fn();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Something went wrong.";
    console.error("[api]", message);
    return fail(message, 500);
  }
}

export function toObjectId(id: string): ObjectId {
  if (!ObjectId.isValid(id)) throw new Error("Invalid id.");
  return new ObjectId(id);
}

export function numberOr(value: unknown, fallback: number) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function publicUser(user: Record<string, unknown>) {
  return {
    _id: String(user._id),
    name: user.name,
    email: user.email,
    photoURL: user.photoURL || "",
  };
}

export function passwordIssues(password: unknown): string[] {
  const issues: string[] = [];
  if (typeof password !== "string" || !/[A-Z]/.test(password)) issues.push("one uppercase letter");
  if (typeof password !== "string" || !/[a-z]/.test(password)) issues.push("one lowercase letter");
  if (typeof password !== "string" || password.length < 6) issues.push("at least 6 characters");
  return issues;
}

export async function requireUser() {
  const user = await getUserFromCookies();
  if (!user) throw new UnauthorizedError();
  return user;
}

export class UnauthorizedError extends Error {
  constructor() {
    super("You must be logged in to perform this action.");
  }
}

export function errorStatus(error: unknown): number {
  if (error instanceof UnauthorizedError) return 401;
  return 500;
}
