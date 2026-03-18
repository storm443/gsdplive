"use client";
import { useState } from "react";

type WebhookState = "idle" | "sending" | "delivered" | "failed";

export function WebhooksSection() {
  const [state, setState] = useState<WebhookState>("idle");
  const [eventType, setEventType] = useState("risk_alert");
  const [deliveryTime, setDeliveryTime] = useState<number | null>(null);

  const triggerWebhook = (type: "success" | "fail") => {
    setState("sending");

    const start = Date.now();

    setTimeout(() => {
      const time = Date.now() - start;
      setDeliveryTime(time);

      if (type === "success") {
        setState("delivered");
      } else {
        setState("failed");
      }
    }, 1000);
  };

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Webhook Events</h2>

      <div className="p-6 rounded-xl border border-border bg-background/50">

        {/* Event Selector */}
        <div className="mb-4">
          <label className="text-sm text-foreground/50">
            Select Event Type
          </label>

          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="mt-2 w-full p-2 rounded-lg bg-background border border-border"
          >
            <option value="risk_alert">risk_alert</option>
            <option value="activation_detected">activation_detected</option>
            <option value="monitoring_update">monitoring_update</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => triggerWebhook("success")}
            className="px-4 py-2 rounded-lg bg-primary text-background"
          >
            Trigger Event
          </button>

          <button
            onClick={() => triggerWebhook("fail")}
            className="px-4 py-2 rounded-lg border border-red-500 text-red-500"
          >
            Simulate Failure
          </button>
        </div>

        {/* States */}
        {state === "idle" && (
          <div className="text-foreground/50 text-sm">
            Webhook delivery status will appear here.
          </div>
        )}

        {state === "sending" && (
          <div className="text-foreground/50 animate-pulse">
            Sending webhook to subscribed endpoint...
          </div>
        )}

        {state === "delivered" && (
          <div className="border border-green-500 rounded-lg p-4">
            <div className="text-green-600 dark:text-green-400 font-semibold">
              Webhook Delivered ✓
            </div>
            <div className="text-sm text-foreground/50">
              Event: {eventType}
            </div>
            <div className="text-sm text-foreground/50">
              Delivery Time: {deliveryTime}ms
            </div>
          </div>
        )}

        {state === "failed" && (
          <div className="border border-red-500 rounded-lg p-4">
            <div className="text-red-600 dark:text-red-400 font-semibold">
              Delivery Failed ✗
            </div>
            <div className="text-sm text-foreground/50">
              Unable to reach endpoint.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
