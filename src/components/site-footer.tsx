import { Link } from "@tanstack/react-router";
import { AtlasMark } from "./brand";

const links = [
  { to: "/about", label: "About" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/help", label: "Help & search tips" },
  { to: "/settings", label: "Settings" },
  { to: "/feedback", label: "Send feedback" },
] as const;

export function SiteFooter({ minimal = false }: { minimal?: boolean }) {
  return (
    <footer className="border-t bg-secondary/45">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 text-sm text-muted-foreground"><AtlasMark className="size-6" /><span>{minimal ? "Atlas Search" : "A more thoughtful way to explore."}</span></div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {links.map((link) => <Link key={link.to} to={link.to} className="rounded transition-colors hover:text-foreground">{link.label}</Link>)}
        </nav>
      </div>
      {!minimal && <div className="border-t px-5 py-3 text-center text-xs text-muted-foreground">Frontend development preview · Sample content is clearly labeled throughout.</div>}
    </footer>
  );
}
