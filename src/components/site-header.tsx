import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Bookmark, Clock3, Eye, EyeOff, LogOut, Menu, Settings, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Brand } from "./brand";
import { ThemeToggle } from "./theme-toggle";
import { useAtlas } from "./app-provider";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function AccountMenu() {
  const { user, signOut, privateMode, setPrivateMode } = useAtlas();
  const navigate = useNavigate();
  if (!user) return <Button asChild size="sm" className="rounded-full px-4"><Link to="/sign-in">Sign in</Link></Button>;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open account menu" className="rounded-full bg-brand-soft text-brand-soft-foreground hover:bg-brand-soft">
          <span className="text-sm font-bold">{user.name.slice(0, 1).toUpperCase()}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 rounded-xl p-2">
        <DropdownMenuLabel className="px-3 py-2"><span className="block truncate">{user.name}</span><span className="block truncate text-xs font-normal text-muted-foreground">{user.email}</span><span className="mt-1 block text-[11px] font-normal text-primary">Preview account · this tab only</span></DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2"><Link to="/account"><UserRound />Profile & account</Link></DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2"><Link to="/history"><Clock3 />Search history</Link></DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2"><Link to="/library" search={{ tab: "saved" }}><Bookmark />Library</Link></DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer rounded-lg py-2"><Link to="/settings"><Settings />Settings</Link></DropdownMenuItem>
        <DropdownMenuItem onSelect={() => { setPrivateMode(!privateMode); toast(privateMode ? "Private mode off" : "Private mode on", { description: privateMode ? "Eligible searches can appear in preview history." : "New queries will not be added to preview history." }); }} className="cursor-pointer rounded-lg py-2">{privateMode ? <Eye /> : <EyeOff />}{privateMode ? "Turn off private mode" : "Turn on private mode"}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => { signOut(); void navigate({ to: "/" }); }} className="cursor-pointer rounded-lg py-2"><LogOut />Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { privateMode } = useAtlas();
  const navItems = [{ to: "/about", label: "About" }, { to: "/help", label: "Search tips" }, { to: "/privacy", label: "Privacy" }] as const;
  return (
    <header className="relative z-30 flex h-[76px] items-center justify-between px-5 sm:px-8">
      <Brand />
      <div className="flex items-center gap-1 sm:gap-2">
        <nav aria-label="Main navigation" className="mr-2 hidden items-center gap-5 md:flex">
          {navItems.map((item) => <Link key={item.to} to={item.to} className="rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground">{item.label}</Link>)}
        </nav>
        {privateMode && <span className="hidden items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground sm:flex"><EyeOff className="size-3.5" />Private</span>}
        <ThemeToggle />
        <div className="hidden sm:block"><AccountMenu /></div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Open navigation menu" className="rounded-full md:hidden"><Menu /></Button></SheetTrigger>
          <SheetContent className="w-[88%] p-6">
            <SheetHeader><SheetTitle><Brand /></SheetTitle><SheetDescription>Explore Atlas and manage your preview.</SheetDescription></SheetHeader>
            <nav className="mt-8 grid gap-2">
              {navItems.map((item) => <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-lg font-medium hover:bg-accent">{item.label}</Link>)}
              <Link to="/history" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-lg font-medium hover:bg-accent">Search history</Link>
              <Link to="/settings" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-lg font-medium hover:bg-accent">Settings</Link>
            </nav>
            <div className="mt-6 border-t pt-6 sm:hidden"><AccountMenu /></div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
