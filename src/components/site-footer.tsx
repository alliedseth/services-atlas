import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./brand";
import { ATLAS_SEARCH_URL } from "@/lib/ecosystem";

export function SiteFooter({ minimal = false }: { minimal?: boolean }) {
  if (minimal) {
    return (
      <footer className="mt-12 border-t px-5 py-5 text-center text-xs text-muted-foreground">
        Atlas Services · Real tools, machine-readable discovery, no simulated results.
      </footer>
    );
  }

  return (
    <footer className="mt-24 border-t bg-secondary/35">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
            Expanding the Atlas ecosystem through useful tools, services and technology.
          </p>
        </div>
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.16em]">
            Atlas Services
          </p>
          <nav
            aria-label="Services footer"
            className="mt-4 grid gap-3 text-sm text-muted-foreground"
          >
            <Link to="/services" className="w-fit rounded hover:text-foreground">
              All services
            </Link>
            <Link to="/api-docs" className="w-fit rounded hover:text-foreground">
              API documentation
            </Link>
            <Link to="/status" className="w-fit rounded hover:text-foreground">
              Service status
            </Link>
            <Link to="/privacy" className="w-fit rounded hover:text-foreground">
              Privacy
            </Link>
          </nav>
        </div>
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.16em]">Ecosystem</p>
          <a
            href={ATLAS_SEARCH_URL}
            className="mt-4 flex w-fit items-center gap-2 rounded text-sm text-muted-foreground hover:text-foreground"
          >
            Atlas Search <ArrowUpRight className="size-3.5" />
          </a>
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
            Independent sites. Shared standards. A more capable Atlas.
          </p>
        </div>
      </div>
      <div className="border-t px-5 py-4 text-center text-xs text-muted-foreground">
        Atlas Services · Real tools, machine-readable discovery, no simulated results.
      </div>
    </footer>
  );
}
