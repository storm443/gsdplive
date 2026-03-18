"use client";

import { useEffect, useState } from "react";
import { runPrediction } from "@/app/services/prediction";
import { getSchema } from "@/app/services/schema";

export default function PredictionUI() {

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
  const [formData, setFormData] = useState<any>({});
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadSchema(model);
  }, [model]);

  const loadSchema = async (modelName: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getSchema(modelName);
      setSchema(data);
      setFormData({});
      setResult(null);
    } catch (err) {
      console.error("Failed to load schema:", err);
      setError("Failed to load model schema. Please check your connection.");
      setSchema(null);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {
    if (loading) return;

    if (!schema || !schema.feature_names) {
      setError("Cannot run prediction: Schema not loaded.");
      return;
    }

    const encodedInputs: any = {};

    for (const field of schema.feature_names) {
      const value = formData[field];

      if (value === undefined || value === "") {
        setLoading(false);
        setError(`Please fill in all fields (Missing: ${field})`);
        return;
      }

      const type = schema.feature_types?.[field];
      // ...

      if (type === "categorical") {
        const encoder = schema.encoders?.[field];
        encodedInputs[field] = encoder?.[value] ?? value;
      } else {
        encodedInputs[field] = Number(value);
      }
    }

    setLoading(true);

    const response = await runPrediction({
      model,
      inputs: encodedInputs
    });

    setResult(response);

    setLoading(false);
  };

  return (
    <div className="bg-background border border-border rounded-xl p-6">

      {/* Model Select */}

      <select
        value={model}
        onChange={(e) => setModel(e.target.value)}
        className="border border-border bg-background text-foreground p-2 rounded w-full mb-6"
      >
        {models.map((m) => (
          <option key={m} className="bg-background text-foreground">{m}</option>
        ))}
      </select>

      {/* Dynamic Fields */}

      {schema?.feature_names?.map((field: string) => {

        const type = schema.feature_types?.[field];
        const categories = schema.categorical_values?.[field];

        return (
          <div key={field} className="mb-4">

            <label className="block text-sm mb-1">{field}</label>

            {type === "categorical" ? (

              <select
                value={formData[field] ?? ""}
                onChange={(e) => handleChange(field, e.target.value)}
                className="border border-border bg-background text-foreground p-2 rounded w-full"
              >
                <option value="" className="bg-background text-foreground">Select</option>

                {categories?.map((c: string) => (
                  <option key={c} className="bg-background text-foreground">{c}</option>
                ))}

              </select>

            ) : (

              <input
                type="number"
                value={formData[field] || ""}
                onChange={(e) => handleChange(field, e.target.value)}
                className="border border-border bg-background text-foreground p-2 rounded w-full"
              />

            )}

          </div>
        );
      })}

      {/* Error Message */}
      {error && (
        <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded mb-4 text-sm">
          {error}
        </div>
      )}

      {/* Run Prediction */}

      <button
        onClick={handleSubmit}
        disabled={loading || !schema}
        className={`bg-blue-600 text-white px-4 py-2 rounded mt-4 ${loading || !schema ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {loading ? (result ? "Predicting..." : "Loading...") : "Run Prediction"}
      </button>

      {/* Result */}

      {result && (
        <div className="mt-6 border rounded-lg p-4">

          <p>
            Risk Score:
            {(result.prediction.risk_score * 100).toFixed(2)}%
          </p>

          <p
            className={
              result.prediction.risk_level === "high"
                ? "text-red-500"
                : result.prediction.risk_level === "moderate"
                  ? "text-yellow-500"
                  : "text-green-500"
            }
          >
            Risk Level: {result.prediction.risk_level}
          </p>

        </div>
      )}

    </div>
  );
}