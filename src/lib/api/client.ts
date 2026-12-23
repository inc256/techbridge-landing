// src/lib/api/client.ts
const PRODUCTION_API_BASE = "https://backend.techbridge.namielusgroup.com/api";
const DEFAULT_TIMEOUT_MS = 6000;

function getApiBase() {
  const configured = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "");
  if (configured) return configured;
  if (import.meta.env.DEV) {
    return typeof window === "undefined"
      ? "http://127.0.0.1:8002/api"
      : "/api";
  }
  return PRODUCTION_API_BASE;
}

export const API_BASE = getApiBase();

export interface ApiClientOptions {
  headers?: Record<string, string>;
  signal?: AbortSignal;
  timeoutMs?: number;
}

export async function apiClient<T>(path: string, options: ApiClientOptions = {}): Promise<T> {
  const url = `${API_BASE.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
  const abortFromCaller = () => controller.abort();

  if (options.signal) {
    if (options.signal.aborted) {
      controller.abort();
    } else {
      options.signal.addEventListener("abort", abortFromCaller, { once: true });
    }
  }

  try {
    const response = await fetch(url, {
      headers: options.headers,
      signal: controller.signal,
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      const message =
        typeof body?.error === "string"
          ? body.error
          : typeof body?.detail === "string"
            ? body.detail
            : `API request failed (${response.status}).`;
      throw new Error(message);
    }

    return response.json() as Promise<T>;
  } catch (error) {
    console.error(`API request failed for ${url}:`, error);
    throw error;
  } finally {
    clearTimeout(timeout);
    options.signal?.removeEventListener("abort", abortFromCaller);
  }
}
