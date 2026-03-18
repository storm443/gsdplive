"use client";

import { getToken } from "./auth";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "https://gsdp-new-ease.onrender.com";

export async function getDataQuality(orgId?: string) {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  let url = `${baseUrl}/api/v1/monitoring/data-quality`;
  if (orgId) url += `?orgId=${orgId}`;

  const res = await fetch(url, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch data quality");
  return data.data;
}

export async function getModelDrift(modelId: string) {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  const res = await fetch(`${baseUrl}/api/v1/monitoring/model-drift?modelId=${modelId}`, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch model drift");
  return data.data;
}

export async function getCohortAlerts() {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  const res = await fetch(`${baseUrl}/api/v1/monitoring/cohort-alerts`, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch cohort alerts");
  return data.data;
}
