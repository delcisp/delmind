const API_BASE_URL = (import.meta.env["VITE_API_URL"] ?? "http://localhost:3000/api/v1").replace(
  /\/$/,
  "",
);
const expiredListeners = new Set<() => void>();
export function onSessionExpired(listener: () => void) {
  expiredListeners.add(listener);
  return () => {
    expiredListeners.delete(listener);
  };
}
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}
export function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Não foi possível concluir a operação.";
}
export interface ApiRequestOptions extends RequestInit {
  token?: string;
  onProgress?: (percent: number) => void;
}
function requestHeaders(body: BodyInit | null | undefined, headers?: HeadersInit, token?: string) {
  const result = new Headers(headers);
  if (body instanceof FormData) result.delete("Content-Type");
  else if (body != null && !result.has("Content-Type"))
    result.set("Content-Type", "application/json");
  result.set("Accept", "application/json");
  if (token) result.set("Authorization", `Bearer ${token}`);
  return result;
}
function decode(text: string): unknown {
  if (!text.trim()) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
function httpError(status: number, body: unknown) {
  if (status === 401) expiredListeners.forEach((listener) => listener());
  const message =
    body && typeof body === "object" && "message" in body && typeof body.message === "string"
      ? body.message
      : undefined;
  return new ApiError(
    message ??
      (status === 401
        ? "Sua sessão expirou. Entre novamente."
        : `A API recusou a solicitação (HTTP ${status}).`),
    status,
    body,
  );
}
function normalizeResponse<T>(status: number, text: string): T {
  const body = decode(text);
  if (status < 200 || status >= 300) throw httpError(status, body);
  if (typeof body === "string")
    throw new ApiError("A API retornou uma resposta inválida; era esperado JSON.", status);
  return body as T;
}
export async function apiClient<T>(path: string, options: ApiRequestOptions = {}): Promise<T> {
  const { token, onProgress, ...init } = options;
  const headers = requestHeaders(init.body, init.headers, token);
  if (init.body instanceof FormData && onProgress && typeof XMLHttpRequest !== "undefined") {
    return new Promise<T>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open(init.method ?? "POST", `${API_BASE_URL}${path}`);
      xhr.withCredentials = true;
      headers.forEach((value, key) => xhr.setRequestHeader(key, value));
      const abort = () => xhr.abort();
      const cleanup = () => init.signal?.removeEventListener("abort", abort);
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
      };
      xhr.onload = () => {
        cleanup();
        try {
          resolve(normalizeResponse<T>(xhr.status, xhr.responseText));
        } catch (error) {
          reject(error);
        }
      };
      xhr.onerror = () => {
        cleanup();
        reject(
          new ApiError(
            "Não foi possível conectar à API. Verifique o endereço, a disponibilidade do servidor e o CORS.",
            0,
          ),
        );
      };
      xhr.onabort = () => {
        cleanup();
        reject(new DOMException("Envio cancelado.", "AbortError"));
      };
      if (init.signal?.aborted) {
        reject(new DOMException("Envio cancelado.", "AbortError"));
        return;
      }
      init.signal?.addEventListener("abort", abort, { once: true });
      xhr.send(init.body as FormData);
    });
  }
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { ...init, headers, credentials: "include" });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw error;
    throw new ApiError(
      "Não foi possível conectar à API. Verifique o endereço, a disponibilidade do servidor e o CORS.",
      0,
    );
  }
  return normalizeResponse<T>(response.status, await response.text());
}
