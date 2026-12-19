import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowLeft, Compass, RefreshCw } from "lucide-react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { AppProvider } from "@/components/app-provider";
import { AtlasMark, Brand } from "@/components/brand";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";

function NotFoundComponent() {
  return (
    <main className="flex min-h-screen flex-col px-6">
      <div className="py-6"><Brand /></div>
      <section className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center pb-24 text-center">
        <div className="mb-8 grid size-20 place-items-center rounded-3xl bg-brand-soft text-brand-soft-foreground"><Compass className="size-9" /></div>
        <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">404 · Off the map</p>
        <h1 className="mt-4 text-balance font-display text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">This page isn't in our atlas.</h1>
        <p className="mt-4 max-w-md leading-7 text-muted-foreground">The address may have changed, or the page may never have existed. Try a new search or return to the homepage.</p>
        <Button asChild size="lg" className="mt-8 rounded-full"><Link to="/"><ArrowLeft />Back to Atlas</Link></Button>
      </section>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <main className="flex min-h-screen flex-col px-6">
      <div className="py-6"><Brand /></div>
      <section className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center pb-24 text-center">
        <AtlasMark className="mb-8 size-16" />
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-destructive">Something went wrong</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight">We couldn't draw this page.</h1>
        <p className="mt-4 leading-7 text-muted-foreground">Try loading it again. If the problem continues, return home and start a fresh search.</p>
        <div className="mt-8 flex gap-3"><Button onClick={() => { void router.invalidate(); reset(); }} className="rounded-full"><RefreshCw />Try again</Button><Button variant="outline" asChild className="rounded-full"><Link to="/">Go home</Link></Button></div>
      </section>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" }, { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Atlas Search" }, { name: "description", content: "Explore the web with clarity, context, and control." },
      { name: "author", content: "Atlas Search" }, { property: "og:title", content: "Atlas Search" },
      { property: "og:description", content: "Explore the web with clarity, context, and control." },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><AppProvider><Outlet /><Toaster position="bottom-center" richColors /></AppProvider></QueryClientProvider>;
}
