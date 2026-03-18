"use client";

import { useEffect, useState } from "react";
import { runPrediction } from "../services/prediction";
import { getSchema } from "../services/schema";

export default function PredictionPage() {

  const models = [
    "glucotrack",
    "hyperwatch",
    "mammoscan",
    "prostacheck",
    "hemoguard",
    "hepataclear",
    "immunoshield",
    "infectiscan",
    "lupicare",
    "thalguard"
  ];

  const [model, setModel] = useState("glucotrack");
  const [schema, setSchema] = useState<any>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSchema(model);
  }, [model]);

  const loadSchema = async (modelName: string) => {
    try {
      const data = await getSchema(modelName);
      setSchema(data);
      setFormData({});
      setResult(null);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load schema");
    }
  };

  const handleChange = (field: string, value: any) => {

  setFormData((prev) => ({
    ...prev,
    [field]: value
  }));

};
  const handleSubmit = async () => {

  if (!schema || !schema.feature_names) {
    setError("Schema not loaded or invalid");
    return;
  }

  const encodedInputs: any = {};

  for (const field of schema.feature_names) {

    const value = formData[field];

    if (value === undefined || value === "") {
      setError(`Missing field: ${field}`);
      return;
    }

    const type = schema.feature_types?.[field];

    if (type === "categorical") {

      const encoder = schema.encoders?.[field];

      encodedInputs[field] = encoder?.[value] ?? value;

    } else {

      encodedInputs[field] = Number(value);

    }
  }

  setLoading(true);
  setError("");
  setResult(null);

  try {

    const response = await runPrediction({
      model,
      inputs: encodedInputs
    });

    setResult(response);

  } catch (err) {

    console.error(err);
    setError("Prediction failed");

  }

  setLoading(false);
};

  return (
    <div className="max-w-xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">
        Disease Prediction
      </h1>

      {/* MODEL SELECT */}
      <select
        value={model}
        onChange={(e) => setModel(e.target.value)}
        className="border p-2 rounded w-full mb-6"
      >
        {models.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>

      {/* INPUT FIELDS */}
      {schema?.feature_names?.map((field: string) => {

        const type = schema.feature_types?.[field];
        const categories = schema.categorical_values?.[field];

        return (

          <div key={field} className="mb-4">

            <label className="block text-sm mb-1">
              {field}
            </label>

            {type === "categorical" ? (

              <select
                value={formData[field] ?? ""}
                onChange={(e) =>
                  handleChange(field, e.target.value)
                }
                className="border p-2 rounded w-full"
              >
                <option value="">Select</option>

                {categories?.map((c: string) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}

              </select>

            ) : (

              <input
                type="number"
                value={formData[field] || ""}
                onChange={(e) =>
                  handleChange(field, e.target.value)
                }
                className="border p-2 rounded w-full"
              />

            )}

          </div>

        );

      })}

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-blue px-4 py-2 rounded mt-4"
      >
        {loading ? "Predicting..." : "Run Prediction"}
      </button>

      {error && (
        <p className="text-red-500 mt-4">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-6 bg-blue text-white border rounded-lg p-4 shadow">
          <h3 className="text-lg font-semibold">
            Risk Score: {(result.prediction.risk_score * 100).toFixed(4)}%
            
            </h3>
          <h3 className={`text-lg font-semibold ${
            result.prediction.risk_level === "high"
            ? "text-red-600"
            : result.prediction.risk_level === "moderate"
            ? "text-yellow-600"
            : "text-green-600"
            }`}>
              Risk Level: {result.prediction.risk_level}
              </h3>
              </div>
          )}

    </div>
  );
}