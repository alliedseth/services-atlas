import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function PreviewPage({ eyebrow, title, description, children, wide = false }: { eyebrow: string; title: string; description: string; children: ReactNode; wide?: boolean }) {
  return <div className="flex min-h-screen flex-col"><SiteHeader /><main className={`mx-auto w-full flex-1 px-5 py-10 sm:px-8 sm:py-14 ${wide ? "max-w-7xl" : "max-w-5xl"}`}><div className="mb-9 max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{eyebrow}</p><h1 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">{title}</h1><p className="mt-3 text-[15px] leading-7 text-muted-foreground">{description}</p></div>{children}</main><SiteFooter minimal /></div>;
}
