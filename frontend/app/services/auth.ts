"use client";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "https://gsdp-new-ease.onrender.com";

export async function login(email: string, password: string) {
  const res = await fetch(`${baseUrl}/api/v1/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": "gsdp-phoenix-labs-global"
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }

  // Store token in localStorage for client-side use
  if (typeof window !== "undefined") {
    localStorage.setItem("gsdp_token", data.data.access_token);
  }

  return data;
}

export function getToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("gsdp_token");
  }
  return null;
}

export async function getMe() {
  const token = getToken();
  if (!token) return null;

  const res = await fetch(`${baseUrl}/api/v1/me`, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
  });

  if (!res.ok) {
    if (res.status === 401) {
      logout();
    }
    return null;
  }

  const data = await res.json();
  return data.data;
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("gsdp_token");
    window.location.href = "/";
  }
}
