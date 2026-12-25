export const TRIP_API_BASE = (
  import.meta.env.VITE_TRIP_BACKEND_URL || "https://trip-plannerbackend.onrender.com"
).replace(/\/$/, "");

export async function pingTripBackend() {
  try {
    const res = await fetch(`${TRIP_API_BASE}/health`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}
