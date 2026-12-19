import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpenCheck, ChevronDown, ChevronUp, ClipboardList, FlaskConical, GitCompareArrows, MessageCircle, Send, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import { AI_SAMPLE_ANSWER } from "@/lib/ai-fixtures";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AIResponsePreview({ query, compact = false }: { query: string; compact?: boolean }) {
  const [action, setAction] = useState<keyof typeof AI_SAMPLE_ANSWER.actions>("Summarize");
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [followUp, setFollowUp] = useState("");
  const [conversation, setConversation] = useState<{ question: string; answer: string }[]>([]);
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null);
  const submitFollowUp = (event: FormEvent) => {
    event.preventDefault();
    const clean = followUp.trim();
    if (!clean) return;
    setConversation((current) => [...current, { question: clean, answer: "This is a static conversational-layout response. Grounded follow-up answers and citations will be connected in Phase 2." }]);
    setFollowUp("");
  };
  return (
    <section aria-labelledby="ai-preview-title" className={cn("rounded-2xl border border-primary/20 bg-brand-soft/45 p-5 sm:p-6", compact && "h-fit")}>
      <div className="flex items-start justify-between gap-4"><div className="flex items-center gap-2"><span className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles className="size-4" /></span><div><h2 id="ai-preview-title" className="font-display font-bold">AI answer preview</h2><p className="text-xs text-muted-foreground">For “{query}”</p></div></div><span className="rounded-full border bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Demo copy</span></div>
      <div className="mt-3 rounded-lg border border-warning/40 bg-warning/15 px-3 py-2 text-xs leading-5 text-warning-foreground">Not AI-generated or verified. This static fixture demonstrates layout and citations only.</div>
      <div className="mt-5 space-y-3 text-sm leading-6">{AI_SAMPLE_ANSWER.paragraphs.map((paragraph, index) => <p key={paragraph}>{paragraph}<a href={AI_SAMPLE_ANSWER.citations[index]?.url} target="_blank" rel="noreferrer" aria-label={`Open citation ${index + 1}`} className="ml-1.5 inline-grid size-5 place-items-center rounded-full bg-primary align-middle text-[10px] font-bold text-primary-foreground">{index + 1}</a></p>)}</div>
      <div className="mt-5 flex flex-wrap gap-2">{(["Summarize", "Compare", "Explain"] as const).map((label) => <button key={label} onClick={() => setAction(label)} aria-pressed={action === label} className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium", action === label ? "border-primary/30 bg-primary text-primary-foreground" : "bg-background hover:bg-accent")}>{label === "Summarize" ? <ClipboardList className="size-3.5" /> : label === "Compare" ? <GitCompareArrows className="size-3.5" /> : <BookOpenCheck className="size-3.5" />}{label}</button>)}</div>
      <p className="mt-3 rounded-xl bg-background/75 p-3 text-xs leading-5 text-muted-foreground"><span className="font-semibold text-foreground">{action} preview:</span> {AI_SAMPLE_ANSWER.actions[action]}</p>
      <button onClick={() => setSourcesOpen(!sourcesOpen)} aria-expanded={sourcesOpen} className="mt-4 flex items-center gap-2 text-sm font-semibold text-primary"><BookOpenCheck className="size-4" />View {AI_SAMPLE_ANSWER.citations.length} sources{sourcesOpen ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}</button>
      {sourcesOpen && <ol className="mt-3 grid gap-2">{AI_SAMPLE_ANSWER.citations.map((source) => <li key={source.id}><a href={source.url} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-lg border bg-background p-3 text-xs hover:border-primary/40"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft font-bold text-brand-soft-foreground">{source.id}</span><span className="min-w-0 flex-1 truncate font-medium">{source.label}<span className="block font-normal text-muted-foreground">{source.domain}</span></span></a></li>)}</ol>}
      {conversation.map((message, index) => <div key={`${message.question}-${index}`} className="mt-4 border-t pt-4"><p className="flex items-start gap-2 text-sm font-semibold"><MessageCircle className="mt-0.5 size-4 text-primary" />{message.question}</p><p className="mt-2 text-xs leading-5 text-muted-foreground">{message.answer}</p></div>)}
      <form onSubmit={submitFollowUp} className="mt-5 flex items-center rounded-full border bg-background p-1 pl-4"><input value={followUp} onChange={(event) => setFollowUp(event.target.value)} aria-label="Ask a follow-up question" placeholder="Ask a follow-up" className="min-w-0 flex-1 bg-transparent text-sm outline-hidden" /><Button type="submit" size="icon-sm" aria-label="Send follow-up" disabled={!followUp.trim()} className="rounded-full"><Send /></Button></form>
      <div className="mt-4 flex items-center justify-between"><Link to="/research" search={{ q: query }} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"><FlaskConical className="size-3.5" />Deeper research<ArrowRight className="size-3.5" /></Link><div className="flex items-center gap-1"><Button variant="ghost" size="icon-sm" aria-label="Helpful answer preview" aria-pressed={feedback === "up"} onClick={() => { setFeedback("up"); toast("Preview feedback noted locally"); }} className={cn("rounded-full", feedback === "up" && "bg-accent")}><ThumbsUp /></Button><Button variant="ghost" size="icon-sm" aria-label="Unhelpful answer preview" aria-pressed={feedback === "down"} onClick={() => { setFeedback("down"); toast("Preview feedback noted locally"); }} className={cn("rounded-full", feedback === "down" && "bg-accent")}><ThumbsDown /></Button></div></div>
    </section>
  );
}
