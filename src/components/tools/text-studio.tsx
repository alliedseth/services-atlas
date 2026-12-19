import { useState } from "react";
import { ArrowRightLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { convertTextCase, getTextMetrics, type TextCase } from "@/lib/tool-utils";

const conversions: { value: TextCase; label: string }[] = [
  { value: "uppercase", label: "UPPERCASE" },
  { value: "lowercase", label: "lowercase" },
  { value: "title", label: "Title Case" },
  { value: "sentence", label: "Sentence case" },
];

export function TextStudioTool() {
  const [text, setText] = useState("");
  const [textCase, setTextCase] = useState<TextCase>("title");
  const [output, setOutput] = useState("");
  const metrics = getTextMetrics(text);

  function convert() {
    setOutput(convertTextCase(text, textCase));
  }

  return (
    <div className="grid gap-6">
      <section className="grid gap-2 rounded-2xl border bg-card p-5 sm:p-6">
        <Label htmlFor="text-input">Text to analyze</Label>
        <Textarea
          id="text-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Paste or type text here. Processing stays in this browser."
          className="min-h-48 resize-y"
        />
      </section>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {[
          { label: "Characters", value: metrics.characters },
          { label: "Without spaces", value: metrics.charactersNoSpaces },
          { label: "Words", value: metrics.words },
          { label: "Sentences", value: metrics.sentences },
          { label: "Paragraphs", value: metrics.paragraphs },
          { label: "Reading time", value: `${metrics.readingMinutes} min` },
        ].map(({ label, value }) => (
          <Card key={label}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="mt-2 font-display text-2xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="grid gap-4 rounded-2xl border bg-card p-5 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
          <div className="grid gap-2">
            <Label htmlFor="text-case">Convert letter case</Label>
            <select
              id="text-case"
              value={textCase}
              onChange={(event) => setTextCase(event.target.value as TextCase)}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              {conversions.map((conversion) => (
                <option key={conversion.value} value={conversion.value}>
                  {conversion.label}
                </option>
              ))}
            </select>
          </div>
          <Button onClick={convert} disabled={!text}>
            <ArrowRightLeft /> Convert
          </Button>
        </div>
        {output && (
          <div className="grid gap-2">
            <Label htmlFor="text-output">Converted text</Label>
            <Textarea id="text-output" value={output} readOnly className="min-h-32 resize-y" />
          </div>
        )}
      </section>
    </div>
  );
}
