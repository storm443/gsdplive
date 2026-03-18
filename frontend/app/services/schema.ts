export async function getSchema(model: string) {

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  const res = await fetch(
    `${baseUrl}/api/v1/prediction/schema/${model}`,
    {
      headers: {
        "x-api-key": "gsdp-phoenix-labs-global"
      }
    }
  );

  if (!res.ok) {
    const err = await res.text();
    console.error("Schema API error:", err);
    throw new Error("Failed to load schema");
  }

  const json = await res.json();
  
  // The backend might return { data: ... } or just the object itself
  return json.data !== undefined ? json.data : json;
}