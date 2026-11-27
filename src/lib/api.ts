const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export class ApiRequestError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: BodyInit | Record<string, unknown> | null;
};

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, headers, ...rest } = options;
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  const isPlainObject = body !== null && typeof body === "object" && !isForm;

  const response = await fetch(`${API_URL}${path}`, {
    credentials: "include",
    ...rest,
    headers: {
      ...(isPlainObject ? { "Content-Type": "application/json" } : {}),
      ...(headers as Record<string, string>),
    },
    body: isPlainObject ? JSON.stringify(body) : (body as BodyInit | null | undefined),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiRequestError(data?.message || "Something went wrong. Please try again.", response.status);
  }
  return data as T;
}

export function errorMessage(error: unknown) {
  if (error instanceof ApiRequestError) return error.message;
  if (error instanceof Error) return error.message;
  return "Something went wrong. Please try again.";
}
