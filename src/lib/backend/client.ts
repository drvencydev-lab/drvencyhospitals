/**
 * Server-only helper for calling the internal NestJS `backend` service
 * via Vercel's injected `BACKEND_URL` service binding.
 * Never import in client components or middleware.
 */
export async function fetchBackendService(
  path: string,
  init?: RequestInit
): Promise<Response> {
  const baseUrl = process.env.BACKEND_URL;
  if (!baseUrl) {
    throw new Error(
      "BACKEND_URL is not set. Run via `vercel dev` locally or deploy with Vercel Services bindings."
    );
  }

  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  const targetUrl = new URL(`api/v1/${normalizedPath}`, baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
  return fetch(targetUrl, init);
}
