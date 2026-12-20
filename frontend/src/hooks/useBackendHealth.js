import { useCallback, useEffect, useState } from "react";
import { API_BASE_URL } from "../config.js";

/**
 * Real health check against the FastAPI service.
 * States: "checking" | "online" | "offline".
 * A failed fetch is a normal result here, not an error to hide.
 */
export default function useBackendHealth() {
  const [state, setState] = useState("checking");
  const [detail, setDetail] = useState("");
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setState("checking");
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    let cancelled = false;

    setState("checking");

    fetch(`${API_BASE_URL}/api/health`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setState("online");
        setDetail(data?.status ? `status: ${data.status}` : "service answered");
      })
      .catch((error) => {
        if (cancelled) return;
        setState("offline");
        setDetail(
          error.name === "AbortError"
            ? "no answer within 5 seconds"
            : error.message || "request failed"
        );
      })
      .finally(() => clearTimeout(timer));

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [attempt]);

  return { state, detail, retry, baseUrl: API_BASE_URL };
}
