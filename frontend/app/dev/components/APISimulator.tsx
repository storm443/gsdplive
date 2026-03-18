import { useState, useEffect } from "react";
import { inferRisk } from "../../services/risk";
import { getToken } from "../../services/auth";

type ApiState = "idle" | "loading" | "success" | "error";

export function APISimulator() {
  const [state, setState] = useState<ApiState>("idle");
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [responseBody, setResponseBody] = useState<any>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  const sendRealRequest = async () => {
    setState("loading");
    const start = Date.now();
    try {
      const result = await inferRisk("console-patient-id");
      const time = Date.now() - start;
      setResponseTime(time);
      setResponseBody(result);
      setState("success");
    } catch (err: any) {
      setResponseBody({ error: err.message });
      setState("error");
    }
  };

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Live API Console</h2>

      {/* Request Preview */}
      <div className="p-6 rounded-xl border border-border bg-background/50 mb-6">
        <div className="flex justify-between items-center mb-2">
          <div className="text-sm text-foreground/50">
            POST /api/v1/risk/infer
          </div>
          {!isLoggedIn && (
            <div className="text-xs text-primary font-medium">Authentication Required</div>
          )}
        </div>

        <pre className="bg-black text-green-400 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`{
  "patientId": "console-patient-id",
  "model": "ascvd_v1",
  "horizonDays": 3650
}`}
        </pre>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={sendRealRequest}
          disabled={state === "loading" || !isLoggedIn}
          className="px-4 py-2 rounded-lg bg-primary text-background font-semibold disabled:opacity-50 transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
        >
          {state === "loading" ? "Executing..." : "Send Request"}
        </button>

        <button
          onClick={() => setState("idle")}
          className="px-4 py-2 rounded-lg border border-border text-foreground/50 hover:text-foreground transition-all"
        >
          Clear Console
        </button>
      </div>

      {/* States */}

      {state === "idle" && (
        <div className="p-6 border border-dashed border-border rounded-xl text-foreground/50 text-center italic">
          API response will appear here after backend execution.
        </div>
      )}

      {state === "loading" && (
        <div className="p-6 border border-border rounded-xl animate-pulse text-foreground/50 text-center">
          Calling backend infrastructure...
          <div className="mt-2 text-xs opacity-60">Running inference on ML cluster</div>
        </div>
      )}

      {state === "success" && (
        <div className="p-6 border border-green-500/50 bg-green-500/5 rounded-xl">
          <div className="flex justify-between items-center mb-2">
            <div className="text-green-600 dark:text-green-400 font-semibold text-lg">
              Status: 200 OK
            </div>
            <div className="text-sm text-foreground/50">
              Response Time: {responseTime}ms
            </div>
          </div>

          <pre className="bg-black text-green-400 p-4 rounded-lg text-sm font-mono overflow-x-auto border border-green-500/30">
            {JSON.stringify(responseBody, null, 2)}
          </pre>
        </div>
      )}

      {state === "error" && (
        <div className="p-6 border border-red-500/50 bg-red-500/5 rounded-xl">
          <div className="text-red-600 dark:text-red-400 font-semibold mb-2 text-lg">
            Backend Interface Error
          </div>

          <div className="text-sm text-foreground/70 mb-4 bg-red-500/10 p-3 rounded border border-red-500/20">
            {responseBody?.error || "The service encountered an unexpected error."}
          </div>
          
          <pre className="bg-black text-red-400 p-4 rounded-lg text-xs font-mono overflow-x-auto border border-red-500/30">
            {JSON.stringify(responseBody, null, 2)}
          </pre>
        </div>
      )}
    </section>
  );
}
