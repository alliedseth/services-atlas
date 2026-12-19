import { createFileRoute, Link } from "@tanstack/react-router";
import { RefreshCw, WifiOff } from "lucide-react";
import { toast } from "sonner";
import { pageHead } from "@/lib/metadata";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/offline")({ head: () => pageHead("You’re offline", "Atlas Search offline state with reconnection guidance and a working connection check."), component: OfflinePage });
function OfflinePage() { return <main className="flex min-h-screen flex-col px-6 py-6"><Brand /><section className="m-auto max-w-lg py-20 text-center"><span className="mx-auto grid size-16 place-items-center rounded-2xl bg-secondary text-muted-foreground"><WifiOff className="size-7" /></span><p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Connection paused</p><h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight">You're offline</h1><p className="mt-4 leading-7 text-muted-foreground">Check your connection, then try again. In this frontend preview, local sample pages may still open but no live service is connected.</p><div className="mt-7 flex justify-center gap-3"><Button onClick={() => toast(navigator.onLine ? "Your browser reports an internet connection" : "You still appear to be offline")} className="rounded-full"><RefreshCw />Check connection</Button><Button asChild variant="outline" className="rounded-full"><Link to="/">Atlas home</Link></Button></div></section></main>; }
