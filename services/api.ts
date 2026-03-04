/**
 * Client HTTP pour les appels API (phase 4).
 * En mode mock, les services n'utilisent pas ce client.
 */

const getBaseUrl = (): string => {
  if (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, "")
  }
  return ""
}

export const api = {
  getBaseUrl,

  async request<T>(
    path: string,
    options: RequestInit = {}
  ): Promise<T> {
    const base = getBaseUrl()
    const url = path.startsWith("http") ? path : `${base}${path}`
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    })
    if (!res.ok) {
      const text = await res.text()
      throw new Error(text || `HTTP ${res.status}`)
    }
    const contentType = res.headers.get("content-type")
    if (contentType?.includes("application/json")) {
      return res.json() as Promise<T>
    }
    return res.text() as Promise<T>
  },

  get<T>(path: string): Promise<T> {
    return api.request<T>(path, { method: "GET" })
  },

  post<T>(path: string, body: unknown): Promise<T> {
    return api.request<T>(path, {
      method: "POST",
      body: JSON.stringify(body),
    })
  },

  put<T>(path: string, body: unknown): Promise<T> {
    return api.request<T>(path, {
      method: "PUT",
      body: JSON.stringify(body),
    })
  },

  patch<T>(path: string, body: unknown): Promise<T> {
    return api.request<T>(path, {
      method: "PATCH",
      body: JSON.stringify(body),
    })
  },

  delete<T>(path: string): Promise<T> {
    return api.request<T>(path, { method: "DELETE" })
  },
}
