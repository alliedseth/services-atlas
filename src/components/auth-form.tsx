import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Eye, EyeOff, KeyRound, Mail } from "lucide-react";
import { toast } from "sonner";
import { useAtlas } from "./app-provider";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type AuthMode = "sign-in" | "sign-up" | "verify" | "reset";

export function AuthForm({ mode, email: providedEmail = "" }: { mode: AuthMode; email?: string }) {
  const [email, setEmail] = useState(providedEmail);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");
  const { signIn } = useAtlas();
  const navigate = useNavigate();

  const oauthPreview = (provider: string) => toast(`${provider} sign-in is OAuth-ready`, { description: "The real provider connection is part of Phase 2. No sign-in occurred." });
  const submit = (event: FormEvent) => {
    event.preventDefault(); setError("");
    if (mode === "verify") {
      if (!/^\d{6}$/.test(code)) { setError("Enter any 6-digit code to preview verification."); return; }
      signIn(email || "explorer@example.com"); toast("Preview verification complete"); void navigate({ to: "/account" }); return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError("Enter a valid email address."); return; }
    if (mode === "reset") { setComplete(true); return; }
    if (password.length < 8) { setError("Use at least 8 characters for this preview form."); return; }
    if (mode === "sign-up") {
      if (!name.trim()) { setError("Enter your name."); return; }
      if (!accepted) { setError("Please accept the preview terms and privacy notice."); return; }
      void navigate({ to: "/verify-email", search: { email } }); return;
    }
    signIn(email); toast("Signed in to the preview account"); void navigate({ to: "/account" });
  };

  if (complete) return <div className="py-6 text-center"><span className="mx-auto grid size-14 place-items-center rounded-full bg-highlight text-highlight-foreground"><CheckCircle2 className="size-7" /></span><h2 className="mt-5 text-xl font-bold">Reset flow validated</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">No email was sent. Phase 2 will connect password-reset delivery for {email}.</p><Button asChild className="mt-6 rounded-full"><Link to="/sign-in">Return to sign in</Link></Button></div>;

  return <>
    {(mode === "sign-in" || mode === "sign-up") && <><div className="grid grid-cols-2 gap-3"><Button type="button" variant="outline" onClick={() => oauthPreview("Google")} className="h-11"><span className="font-bold">G</span>Google</Button><Button type="button" variant="outline" onClick={() => oauthPreview("Apple")} className="h-11"><span className="text-lg leading-none">●</span>Apple</Button></div><div className="my-6 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or use email<span className="h-px flex-1 bg-border" /></div></>}
    <form onSubmit={submit} noValidate className="grid gap-4">
      {mode === "sign-up" && <div className="grid gap-2"><Label htmlFor="name">Name</Label><Input id="name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" placeholder="Your name" className="h-11" /></div>}
      {mode !== "verify" && <div className="grid gap-2"><Label htmlFor="email">Email address</Label><div className="relative"><Mail className="absolute left-3 top-3.5 size-4 text-muted-foreground" /><Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="you@example.com" className="h-11 pl-9" /></div></div>}
      {mode === "verify" && <><p className="text-sm leading-6 text-muted-foreground">Preview destination: <span className="font-medium text-foreground">{email || "explorer@example.com"}</span></p><div className="grid gap-2"><Label htmlFor="code">6-digit verification code</Label><Input id="code" value={code} onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" placeholder="000000" className="h-12 text-center font-mono text-xl tracking-[0.4em]" /><p className="text-xs text-muted-foreground">For this frontend preview, enter any six digits.</p></div></>}
      {(mode === "sign-in" || mode === "sign-up") && <div className="grid gap-2"><div className="flex items-center justify-between"><Label htmlFor="password">Password</Label>{mode === "sign-in" && <Link to="/reset-password" className="text-xs font-medium text-primary hover:underline">Forgot password?</Link>}</div><div className="relative"><KeyRound className="absolute left-3 top-3.5 size-4 text-muted-foreground" /><Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "sign-in" ? "current-password" : "new-password"} placeholder="At least 8 characters" className="h-11 pl-9 pr-11" /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-2 top-1.5 grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-accent">{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></div>}
      {mode === "sign-up" && <label className="flex items-start gap-3 text-sm leading-5 text-muted-foreground"><Checkbox checked={accepted} onCheckedChange={(checked) => setAccepted(checked === true)} className="mt-0.5" />I agree to the <Link to="/terms" className="text-primary hover:underline">preview terms</Link> and understand the <Link to="/privacy" className="text-primary hover:underline">privacy controls</Link>.</label>}
      {error && <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      <Button type="submit" size="lg" className="mt-1 h-11 rounded-full">{mode === "sign-in" ? "Enter preview account" : mode === "sign-up" ? "Continue to verification" : mode === "verify" ? "Verify preview email" : "Validate reset request"}<ArrowRight /></Button>
      {mode === "verify" && <Button type="button" variant="ghost" onClick={() => toast("Preview only", { description: "No verification email was sent." })}>Preview resend code</Button>}
    </form>
  </>;
}
