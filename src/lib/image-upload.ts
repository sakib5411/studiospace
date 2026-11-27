const IMGBB_URL = "https://api.imgbb.com/1/upload";

/**
 * Upload an image to imgbb and return the hosted URL.
 * Falls back to the pasted URL when no API key is configured.
 */
export async function uploadImage(file: File): Promise<string> {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!key) {
    throw new Error("Image upload is not configured. Paste an image URL instead.");
  }

  const formData = new FormData();
  formData.append("key", key);
  formData.append("image", file);

  const response = await fetch(IMGBB_URL, { method: "POST", body: formData });
  const data = await response.json();
  if (!data?.success) {
    throw new Error(data?.error?.message || "Image upload failed. Please try again.");
  }
  return (data?.data?.url || data?.data?.display_url || data?.data?.image?.url) as string;
}
