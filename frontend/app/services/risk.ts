"use client";

import { getToken } from "./auth";

const baseUrl = process.env.NEXT_PUBLIC_API_URL || "https://gsdp-new-ease.onrender.com";

export async function inferRisk(patientId: string, model: string = "ascvd_v1", horizonDays: number = 3650) {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  const res = await fetch(`${baseUrl}/api/v1/risk/infer`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
    body: JSON.stringify({
      patientId,
      model,
      horizonDays,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Risk inference failed");
  }

  return data.data;
}

export async function getInferenceDetails(inferenceId: string) {
  const token = getToken();
  if (!token) throw new Error("Authentication required");

  const res = await fetch(`${baseUrl}/api/v1/risk/${inferenceId}`, {
    headers: {
      "Authorization": `Bearer ${token}`,
      "x-api-key": "gsdp-phoenix-labs-global"
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch inference details");
  }

  return data.data;
}
