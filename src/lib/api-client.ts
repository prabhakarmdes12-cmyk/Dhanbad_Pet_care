import { env } from "./env";

type ApiResult<T> = { ok: true; data: T } | { ok: false; error: { code: string; message: string; requestId?: string } };

export async function serverApi<T>(path: string): Promise<ApiResult<T>> {
  void path;
  if (!env.apiBaseUrl) {
    return { ok: false, error: { code: "NOT_CONFIGURED", message: "API is not configured for this environment." } };
  }
  // M2+: call BFF/API with auth, requestId/correlationId, and schema validation.
  return { ok: false, error: { code: "NOT_IMPLEMENTED", message: "API adapter not implemented yet." } };
}
