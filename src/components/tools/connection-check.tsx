import { useState } from "react";
import { Activity, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ATLAS_V1_API_BASE_URL } from "@/lib/ecosystem";

interface HealthResponse {
  data?: { status?: string; service?: string };
  error?: { message?: string };
}

interface CheckResult {
  statusCode: number;
  responseTimeMs: number;
  apiStatus: string;
  online: boolean;
  language: string;
  threads: number | null;
}

export function ConnectionCheckTool() {
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [error, setError] = useState("");

  async function checkConnection() {
    setChecking(true);
    setError("");
    setResult(null);
    const startedAt = performance.now();
    try {
      const response = await fetch(`${ATLAS_V1_API_BASE_URL}/health`, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(8_000),
      });
      const payload = (await response.json()) as HealthResponse;
      if (!response.ok) {
        throw new Error(payload.error?.message ?? `Atlas API returned HTTP ${response.status}.`);
      }
      setResult({
        statusCode: response.status,
        responseTimeMs: Math.round(performance.now() - startedAt),
        apiStatus: payload.data?.status ?? "unknown",
        online: navigator.onLine,
        language: navigator.language,
        threads: navigator.hardwareConcurrency || null,
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The connection check failed.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="grid gap-5">
      <section className="rounded-2xl border bg-card p-6">
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          This check makes a real request to the Atlas Services health endpoint. Response time is
          measured in this browser and is not an uptime statistic.
        </p>
        <Button className="mt-5" onClick={() => void checkConnection()} disabled={checking}>
          {checking ? <RefreshCw className="animate-spin" /> : <Activity />}
          {checking ? "Checking…" : "Check Atlas connection"}
        </Button>
        {error && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        )}
      </section>

      {result && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Atlas API response</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <p>
                API status: <strong className="capitalize">{result.apiStatus}</strong>
              </p>
              <p>
                HTTP response: <strong>{result.statusCode}</strong>
              </p>
              <p>
                Measured round trip: <strong>{result.responseTimeMs} ms</strong>
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Browser-reported details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <p>
                Online indication: <strong>{result.online ? "Online" : "Offline"}</strong>
              </p>
              <p>
                Language: <strong>{result.language}</strong>
              </p>
              <p>
                Logical processors: <strong>{result.threads ?? "Not reported"}</strong>
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
