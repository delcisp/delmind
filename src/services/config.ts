export function resolveServiceMode(value: string | undefined): "demo" | "api" {
  if (value === undefined || value === "true") return "demo";
  if (value === "false") return "api";
  throw new Error("VITE_USE_MOCKS deve ser true ou false.");
}
export const serviceMode = resolveServiceMode(import.meta.env["VITE_USE_MOCKS"]);
export const isDemoMode = serviceMode === "demo";
export function selectService<T>(mock: T, http: T): T {
  return isDemoMode ? mock : http;
}
