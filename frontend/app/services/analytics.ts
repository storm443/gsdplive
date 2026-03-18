"use client";

import { getToken } from "./auth";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "https://gsdp-new-ease.onrender.com";

// Knowledge Graph
export async function getGeneInfo(symbol: string) {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  const res = await fetch(`${baseUrl}/api/v1/kg/gene/${symbol}`, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch gene info");
  return data.data;
}

export async function getDiseaseInfo(ontologyId: string) {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  const res = await fetch(`${baseUrl}/api/v1/kg/disease/${ontologyId}`, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch disease info");
  return data.data;
}

export async function kgSearch(query: string) {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  const res = await fetch(`${baseUrl}/api/v1/kg/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
    body: JSON.stringify({ query }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "KG search failed");
  return data.data;
}

// Reporting
export async function generateReport(inferenceId: string, format: string = "PDF") {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  const res = await fetch(`${baseUrl}/api/v1/reports/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
    body: JSON.stringify({ inferenceId, format }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Report generation failed");
  return data.data;
}
