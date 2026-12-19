import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, CheckCircle2, Clipboard, Download, FlaskConical, LoaderCircle, Sparkles } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { pageHead } from "@/lib/metadata";
import { AI_SAMPLE_ANSWER, RESEARCH_STEPS } from "@/lib/ai-fixtures";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/research")({
  validateSearch: (raw) => z.object({ q: z.string().default("national parks").catch("national parks") }).parse(raw),
  head: () => pageHead("Deeper research preview", "Explore the Atlas deeper-research workflow, source list, research steps, and cited report layout using static development fixtures."),
  component: ResearchPage,
});

function ResearchPage() {
  const { q } = Route.useSearch();
  const [copied, setCopied] = useState(false);
  const report = `Atlas research layout preview: ${q}\n\n${AI_SAMPLE_ANSWER.paragraphs.join("\n\n")}\n\nStatic development copy; not AI-generated or verified.`;
  const copy = async () => { await navigator.clipboard.writeText(report); setCopied(true); toast("Sample report copied"); };
  const download = () => {
    const url = URL.createObjectURL(new Blob([report], { type: "text/plain" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "atlas-sample-research.txt"; anchor.click(); URL.revokeObjectURL(url);
  };
  return <div className="min-h-screen bg-secondary/25"><header className="border-b bg-background"><div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5"><Brand /><div className="flex items-center gap-2"><ThemeToggle /><Button asChild variant="outline" size="sm" className="rounded-full"><Link to="/search" search={{ q, type: "all", time: "any", language: "any", region: "any", content: "any", ai: true, page: 1 }}><ArrowLeft />Back to results</Link></Button></div></div></header><main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><div className="flex items-center gap-2 text-sm font-semibold text-primary"><FlaskConical className="size-4" />Deeper research</div><h1 className="mt-3 max-w-3xl text-balance font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">Research plan for “{q}”</h1><p className="mt-3 text-sm text-muted-foreground">Static workflow preview · No research, retrieval, or AI generation is running.</p></div><span className="w-fit rounded-full bg-highlight px-3 py-1.5 text-xs font-semibold text-highlight-foreground">Frontend demo</span></div>
    <div className="mt-8 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      <div className="space-y-6"><section className="rounded-2xl border bg-card p-5"><h2 className="font-display font-bold">Research steps</h2><ol className="mt-5 space-y-0">{RESEARCH_STEPS.map((step, index) => <li key={step.id} className="relative flex gap-3 pb-6 last:pb-0">{index < RESEARCH_STEPS.length - 1 && <span className="absolute left-[11px] top-6 h-full w-px bg-border" />}<span className="relative z-10 grid size-6 shrink-0 place-items-center rounded-full bg-success text-success-foreground"><Check className="size-3.5" /></span><div><h3 className="text-sm font-semibold">{step.label}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{step.detail}</p></div></li>)}</ol><div className="rounded-lg bg-secondary p-3 text-xs leading-5 text-muted-foreground"><LoaderCircle className="mr-1 inline size-3.5" />Steps are shown as completed only to demonstrate the layout.</div></section><section className="rounded-2xl border bg-card p-5"><h2 className="font-display font-bold">Sample source list</h2><div className="mt-4 grid gap-3">{AI_SAMPLE_ANSWER.citations.map((source) => <a key={source.id} href={source.url} target="_blank" rel="noreferrer" className="group flex gap-3 text-sm"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-xs font-bold text-brand-soft-foreground">{source.id}</span><span><span className="font-medium group-hover:text-primary">{source.label}</span><span className="mt-0.5 block text-xs text-muted-foreground">{source.domain}</span></span></a>)}</div></section></div>
      <article className="rounded-2xl border bg-card p-6 shadow-search sm:p-9"><div className="flex flex-wrap items-center justify-between gap-3 border-b pb-5"><div className="flex items-center gap-2 text-sm font-semibold"><Sparkles className="size-4 text-primary" />Generated report layout</div><div className="flex gap-2"><Button variant="outline" size="sm" onClick={() => void copy()}>{copied ? <CheckCircle2 /> : <Clipboard />}{copied ? "Copied" : "Copy"}</Button><Button variant="outline" size="sm" onClick={download}><Download />Export sample</Button></div></div><div className="prose-sm mt-7"><p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Executive summary · static demo copy</p><h2 className="mt-3 text-2xl font-extrabold tracking-tight">A practical framework for planning a national park visit</h2>{AI_SAMPLE_ANSWER.paragraphs.map((paragraph, index) => <p key={paragraph} className="mt-5 text-[15px] leading-7 text-muted-foreground">{paragraph}<sup className="ml-1 font-bold text-primary">[{index + 1}]</sup></p>)}<h3 className="mt-8 text-lg font-bold">What the future service must verify</h3><ul className="mt-3 grid gap-2 text-sm leading-6 text-muted-foreground"><li>• Every generated claim is supported by the cited source.</li><li>• Publication dates and access guidance are current.</li><li>• Retrieval, generation, and citation validation remain separate.</li></ul><div className="mt-8 rounded-xl border border-warning/40 bg-warning/15 p-4 text-sm leading-6 text-warning-foreground"><strong>Development notice:</strong> This report is static interface copy, not an AI-generated research product. No source has been retrieved or verified by Atlas.</div></div></article>
    </div>
  </main></div>;
}
