import { useState } from "react";
import { Braces, Copy, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { transformJson, type JsonResult } from "@/lib/tool-utils";

export function JsonToolkitTool() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<JsonResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  function transform(mode: "format" | "minify") {
    setCopied(false);
    setCopyError("");
    setResult(transformJson(input, mode));
  }

  async function copyOutput() {
    if (!result?.ok) return;
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      setCopyError("");
    } catch (error) {
      setCopied(false);
      setCopyError(error instanceof Error ? error.message : "The clipboard is unavailable.");
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="grid content-start gap-3 rounded-2xl border bg-card p-5 sm:p-6">
        <label htmlFor="json-input" className="text-sm font-medium">
          JSON input
        </label>
        <Textarea
          id="json-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={'{\n  "hello": "Atlas"\n}'}
          className="min-h-72 resize-y font-mono text-sm"
          spellCheck={false}
        />
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => transform("format")}>
            <Braces /> Validate & format
          </Button>
          <Button variant="outline" onClick={() => transform("minify")}>
            <Minimize2 /> Minify
          </Button>
        </div>
      </section>

      <section className="grid content-start gap-3 rounded-2xl border bg-card p-5 sm:p-6">
        <label htmlFor="json-output" className="text-sm font-medium">
          Result
        </label>
        {result?.ok ? (
          <>
            <Textarea
              id="json-output"
              value={result.output}
              readOnly
              className="min-h-72 resize-y font-mono text-sm"
              spellCheck={false}
            />
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
              <span>
                {result.bytes} UTF-8 bytes
                {result.keys === null ? "" : ` · ${result.keys} top-level keys`}
              </span>
              <Button variant="outline" size="sm" onClick={() => void copyOutput()}>
                <Copy /> {copied ? "Copied" : "Copy"}
              </Button>
            </div>
            {copyError && (
              <p role="alert" className="text-sm text-destructive">
                {copyError}
              </p>
            )}
          </>
        ) : result ? (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          >
            {result.error}
          </p>
        ) : (
          <p className="min-h-72 rounded-md border bg-background p-4 text-sm text-muted-foreground">
            Validated output will appear here. Input is processed locally.
          </p>
        )}
      </section>
    </div>
  );
}
