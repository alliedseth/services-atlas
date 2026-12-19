import { useState, type FormEvent } from "react";
import { ExternalLink, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { inspectUrl, type InspectedUrl } from "@/lib/tool-utils";

export function UrlInspectorTool() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<InspectedUrl | null>(null);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      setResult(inspectUrl(input));
    } catch (caught) {
      setResult(null);
      setError(caught instanceof Error ? caught.message : "The URL could not be inspected.");
    }
  }

  return (
    <div className="grid gap-6">
      <form onSubmit={submit} className="grid gap-3 rounded-2xl border bg-card p-5 sm:p-6">
        <Label htmlFor="url-to-inspect">Web address</Label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            id="url-to-inspect"
            type="text"
            inputMode="url"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="example.com/page?utm_source=newsletter"
          />
          <Button type="submit" className="shrink-0">
            <Search /> Inspect locally
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          The address is parsed in your browser and is not uploaded.
        </p>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>

      {result && (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Address details</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid gap-3 text-sm sm:grid-cols-2">
                {[
                  ["Protocol", result.protocol],
                  ["Host", result.hostname],
                  ["Port", result.port],
                  ["Path", result.pathname],
                  ["Origin", result.origin],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0">
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="mt-1 break-all font-mono">{value}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Cleaned address</CardTitle>
              <p className="text-sm text-muted-foreground">
                Removed {result.removedTrackingParameters} tracking parameter
                {result.removedTrackingParameters === 1 ? "" : "s"}.
              </p>
            </CardHeader>
            <CardContent>
              <p className="break-all rounded-lg bg-secondary p-3 font-mono text-sm">
                {result.cleaned}
              </p>
              <a
                href={result.cleaned}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Open cleaned address <ExternalLink className="size-4" />
              </a>
            </CardContent>
          </Card>
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Query parameters</CardTitle>
            </CardHeader>
            <CardContent>
              {result.parameters.length ? (
                <ul className="grid gap-2">
                  {result.parameters.map((parameter, index) => (
                    <li
                      key={`${parameter.key}-${index}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3 text-sm"
                    >
                      <code className="break-all">
                        {parameter.key}={parameter.value}
                      </code>
                      <span className="text-xs text-muted-foreground">
                        {parameter.tracking ? "Tracking parameter" : "Standard parameter"}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">
                  This address has no query parameters.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
