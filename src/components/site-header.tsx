import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu } from "lucide-react";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { ATLAS_SEARCH_URL } from "@/lib/ecosystem";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { to: "/services", label: "Services" },
  { to: "/api-docs", label: "API" },
  { to: "/status", label: "Status" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="border-b bg-secondary/60 px-5 py-2 text-center text-xs text-muted-foreground sm:px-8">
        Part of the Atlas ecosystem
        <span className="mx-2 text-border">/</span>
        <a href={ATLAS_SEARCH_URL} className="inline-flex items-center gap-1 rounded font-medium text-foreground hover:text-primary">Visit Atlas Search <ArrowUpRight className="size-3" /></a>
      </div>
      <header className="relative z-30 mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
        <Brand />
        <div className="flex items-center gap-2">
          <nav aria-label="Main navigation" className="mr-3 hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} activeProps={{ className: "bg-secondary text-foreground" }} className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">{item.label}</Link>
            ))}
          </nav>
          <ThemeToggle />
          <Button asChild className="ml-1 hidden rounded-full sm:inline-flex"><Link to="/services">Explore tools</Link></Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Open navigation menu" className="rounded-full md:hidden"><Menu /></Button></SheetTrigger>
            <SheetContent className="w-[88%] p-6">
              <SheetHeader><SheetTitle><Brand /></SheetTitle><SheetDescription>Useful technology across the Atlas ecosystem.</SheetDescription></SheetHeader>
              <nav className="mt-8 grid gap-2">
                {navItems.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-lg font-medium hover:bg-accent">{item.label}</Link>)}
                <a href={ATLAS_SEARCH_URL} className="flex items-center gap-2 rounded-xl px-4 py-3 text-lg font-medium hover:bg-accent">Atlas Search <ArrowUpRight className="size-4" /></a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
