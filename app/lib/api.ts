const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api/v1";

export async function fetchList<T>(endpoint: string): Promise<T[]> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`);
  if (!res.ok) {
    throw new Error(`API error (${res.status}) on ${endpoint}`);
  }
  const data = await res.json();
  return Array.isArray(data) ? data : data.items ?? [];
}

export async function createItem<TResponse, TPayload>(
  endpoint: string,
  payload: TPayload
): Promise<TResponse> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Failed to create (${res.status})`);
  return res.json();
}

export async function updateItem<TResponse, TPayload>(
  endpoint: string,
  payload: TPayload,
  method: "PUT" | "PATCH" = "PATCH"
): Promise<TResponse> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Failed to update (${res.status})`);
  return res.json();
}
