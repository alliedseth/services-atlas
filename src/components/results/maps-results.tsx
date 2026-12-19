import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowRight, LocateFixed, MapPin, Minus, Navigation, Plus, Route, X } from "lucide-react";
import { toast } from "sonner";
import type { SearchItem } from "@/lib/search-types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BookmarkButton } from "./web-results";

interface View { x: number; y: number; scale: number }
interface Point { x: number; y: number }
const MARKERS = [{ x: 185, y: 190 }, { x: 460, y: 160 }, { x: 570, y: 350 }, { x: 320, y: 390 }, { x: 650, y: 205 }];

export function MapsResults({ items }: { items: SearchItem[] }) {
  const [selectedId, setSelectedId] = useState(items[0]?.id ?? "");
  const [directionsOpen, setDirectionsOpen] = useState(false);
  const [routeShown, setRouteShown] = useState(false);
  const [origin, setOrigin] = useState("Yosemite Valley Visitor Center");
  const [destination, setDestination] = useState("");
  const [view, setView] = useState<View>({ x: 0, y: 0, scale: 1 });
  const viewportRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef(view);
  const pointers = useRef(new Map<number, Point>());
  const lastPoint = useRef<Point | null>(null);
  const lastPinch = useRef<number | null>(null);
  viewRef.current = view;
  const selected = items.find((item) => item.id === selectedId) ?? items[0];

  useEffect(() => { if (selected) setDestination(selected.title); }, [selected]);

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = element.getBoundingClientRect();
      const dy = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 100 : 1);
      setView((current) => {
        const nextScale = Math.min(2.5, Math.max(0.75, current.scale * Math.exp(-dy * 0.0015)));
        const px = event.clientX - rect.left, py = event.clientY - rect.top;
        const ratio = nextScale / current.scale;
        return { scale: nextScale, x: px - (px - current.x) * ratio, y: py - (py - current.y) * ratio };
      });
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  const zoom = (factor: number) => {
    const element = viewportRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    setView((current) => {
      const nextScale = Math.min(2.5, Math.max(0.75, current.scale * factor));
      const ratio = nextScale / current.scale, px = rect.width / 2, py = rect.height / 2;
      return { scale: nextScale, x: px - (px - current.x) * ratio, y: py - (py - current.y) * ratio };
    });
  };

  const pointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    lastPoint.current = { x: event.clientX, y: event.clientY };
    if (pointers.current.size === 2) lastPinch.current = null;
  };
  const pointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const points = [...pointers.current.values()];
    if (points.length === 2) {
      const first = points[0], second = points[1];
      if (!first || !second) return;
      const distance = Math.hypot(second.x - first.x, second.y - first.y);
      if (lastPinch.current && distance > 0) zoom(distance / lastPinch.current);
      lastPinch.current = distance;
      return;
    }
    if (lastPoint.current) {
      const dx = event.clientX - lastPoint.current.x, dy = event.clientY - lastPoint.current.y;
      setView((current) => ({ ...current, x: current.x + dx, y: current.y + dy }));
    }
    lastPoint.current = { x: event.clientX, y: event.clientY };
  };
  const pointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointers.current.delete(event.pointerId);
    lastPoint.current = null;
    lastPinch.current = null;
  };
  const submitDirections = (event: FormEvent) => {
    event.preventDefault();
    if (!origin.trim() || !destination.trim()) return;
    setRouteShown(true);
    toast("Illustrative route shown", { description: "This is a frontend demo, not live directions." });
  };

  if (!selected) return null;
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div className="grid lg:grid-cols-[330px_minmax(0,1fr)]">
        <aside className="max-h-[460px] overflow-y-auto border-b p-3 lg:max-h-[600px] lg:border-b-0 lg:border-r" aria-label="Sample places">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{items.length} sample places</p>
          <div className="grid gap-1">{items.map((item) => <button key={item.id} onClick={() => { setSelectedId(item.id); setRouteShown(false); }} aria-pressed={selected.id === item.id} className={cn("rounded-xl p-3 text-left transition-colors", selected.id === item.id ? "bg-brand-soft" : "hover:bg-accent")}><span className="flex items-start gap-3"><MapPin className={cn("mt-0.5 size-4 shrink-0", selected.id === item.id ? "text-primary" : "text-muted-foreground")} /><span><span className="block font-semibold">{item.title}</span><span className="mt-1 block text-xs text-muted-foreground">{item.placeType} · {item.rating}</span></span></span></button>)}</div>
        </aside>
        <div className="relative min-h-[430px] overflow-hidden bg-map lg:min-h-[600px]">
          <div ref={viewportRef} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} className="absolute inset-0 cursor-grab touch-none active:cursor-grabbing" aria-label="Illustrative interactive map. Drag to pan and scroll to zoom.">
            <div className="absolute left-0 top-0 size-[800px] origin-top-left" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}>
              <svg viewBox="0 0 800 800" className="size-full" aria-hidden="true">
                <path d="M0 125C120 85 195 180 310 130S540 35 800 95V0H0v125ZM0 660c150-80 230 55 375-25s260-50 425 20v145H0V660Z" className="fill-map-line opacity-70" />
                <path d="M-40 525C110 450 120 260 280 295s165 185 305 95S710 230 850 260" fill="none" className="stroke-background" strokeWidth="28" />
                <path d="M-40 525C110 450 120 260 280 295s165 185 305 95S710 230 850 260" fill="none" className="stroke-map-line" strokeWidth="3" strokeDasharray="8 9" />
                <path d="M95 0c45 140-30 220 85 330s40 280 145 470M570-30c-90 180 20 265-45 390s-5 265 30 460" fill="none" className="stroke-background" strokeWidth="17" />
                <path d="M95 0c45 140-30 220 85 330s40 280 145 470M570-30c-90 180 20 265-45 390s-5 265 30 460" fill="none" className="stroke-map-line" strokeWidth="2" />
                <path d="M260 60c60 75 125 65 145 140s-50 95-10 160 110 75 65 170-170 70-230 10-5-150-65-205-45-160 15-205 100-5 80-70Z" className="fill-map-line opacity-55" />
                {routeShown && <path d="M185 190C275 125 380 130 460 160S555 270 570 350" fill="none" className="stroke-primary" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 12" />}
              </svg>
              {items.map((item, index) => { const marker = MARKERS[index % MARKERS.length] ?? MARKERS[0]; if (!marker) return null; return <button key={item.id} type="button" aria-label={`Show ${item.title} on map`} onPointerDown={(event) => event.stopPropagation()} onClick={() => setSelectedId(item.id)} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: marker.x, top: marker.y }}><span className={cn("grid size-10 place-items-center rounded-full border-4 border-background shadow-lg transition-transform hover:scale-110", selected.id === item.id ? "bg-primary text-primary-foreground" : "bg-card text-primary")}><MapPin className="size-5" /></span></button>; })}
            </div>
          </div>
          <div className="absolute left-4 top-4 rounded-lg border bg-background/95 px-3 py-2 text-xs font-medium shadow-sm">Illustrative map · not live geographic data</div>
          <div className="absolute right-4 top-4 grid gap-1 rounded-xl border bg-background p-1 shadow-md"><Button variant="ghost" size="icon" aria-label="Zoom in" onClick={() => zoom(1.2)}><Plus /></Button><Button variant="ghost" size="icon" aria-label="Zoom out" onClick={() => zoom(1 / 1.2)}><Minus /></Button><Button variant="ghost" size="icon" aria-label="Reset map view" onClick={() => setView({ x: 0, y: 0, scale: 1 })}><LocateFixed /></Button></div>
          <div className="absolute inset-x-4 bottom-4 rounded-2xl border bg-background/97 p-4 shadow-lifted backdrop-blur-sm sm:left-4 sm:right-auto sm:w-[390px]">
            <div className="flex items-start gap-3"><div className="min-w-0 flex-1"><p className="text-xs font-medium text-primary">{selected.placeType}</p><h2 className="mt-1 text-lg font-bold">{selected.title}</h2><p className="mt-1 text-xs text-muted-foreground">{selected.address}</p></div><BookmarkButton item={selected} /></div>
            <div className="mt-3 flex gap-2"><Button size="sm" className="rounded-full" onClick={() => setDirectionsOpen(true)}><Navigation />Directions</Button><Button asChild size="sm" variant="outline" className="rounded-full"><a href={selected.url} target="_blank" rel="noreferrer">Official page<ArrowRight /></a></Button></div>
          </div>
        </div>
      </div>
      {directionsOpen && <section className="border-t p-5" aria-label="Directions preview"><div className="mb-4 flex items-center justify-between"><div><h2 className="font-bold">Directions preview</h2><p className="text-xs text-muted-foreground">No routing service is connected.</p></div><Button variant="ghost" size="icon" aria-label="Close directions" onClick={() => { setDirectionsOpen(false); setRouteShown(false); }}><X /></Button></div><form onSubmit={submitDirections} className="grid gap-3 md:grid-cols-[1fr_1fr_auto]"><label className="text-xs font-medium">Starting point<input value={origin} onChange={(event) => setOrigin(event.target.value)} required className="mt-1.5 h-10 w-full rounded-lg border bg-background px-3 text-sm font-normal outline-hidden focus:border-primary" /></label><label className="text-xs font-medium">Destination<input value={destination} onChange={(event) => setDestination(event.target.value)} required className="mt-1.5 h-10 w-full rounded-lg border bg-background px-3 text-sm font-normal outline-hidden focus:border-primary" /></label><Button type="submit" className="self-end rounded-lg"><Route />Show sample route</Button></form>{routeShown && <p className="mt-4 rounded-lg bg-brand-soft px-4 py-3 text-sm text-brand-soft-foreground">Illustrative route from {origin} to {destination}. Distance and travel time require the Phase 2 directions integration.</p>}</section>}
    </div>
  );
}
