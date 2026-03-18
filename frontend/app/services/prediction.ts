export async function runPrediction(payload: any) {

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  const res = await fetch(
    `${baseUrl}/api/v1/prediction`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "gsdp-phoenix-labs-global"
      },
      body: JSON.stringify(payload)
    }
  );

  const data = await res.json();

  if (!res.ok) {
    console.error(data);
    throw new Error("Prediction failed");
  }

  // The backend might return { data: ... } or just the object itself
  return data.data !== undefined ? data.data : data;
}