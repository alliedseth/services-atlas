import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowLeft, MessageSquareText } from "lucide-react";
import { pageHead } from "@/lib/metadata";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/error")({ head: () => pageHead("Something went wrong", "Atlas Search generic error page with recovery and feedback actions."), component: ErrorPage });
function ErrorPage() { return <main className="flex min-h-screen flex-col px-6 py-6"><Brand /><section className="m-auto max-w-lg py-20 text-center"><span className="mx-auto grid size-16 place-items-center rounded-2xl bg-destructive/10 text-destructive"><AlertTriangle className="size-7" /></span><p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-destructive">Unexpected error</p><h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight">Something didn't go to plan</h1><p className="mt-4 leading-7 text-muted-foreground">Try returning to a fresh page. If you were reviewing a problem, the feedback form can validate a report for the future support integration.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Button asChild className="rounded-full"><Link to="/"><ArrowLeft />Back to safety</Link></Button><Button asChild variant="outline" className="rounded-full"><Link to="/feedback" search={{ url: "" }}><MessageSquareText />Report a problem</Link></Button></div></section></main>; }
