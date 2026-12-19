import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { pageHead } from "@/lib/metadata";
import { AuthShell } from "@/components/auth-shell";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/verify-email")({ validateSearch: (raw) => z.object({ email: z.string().default("").catch("") }).parse(raw), head: () => pageHead("Verify your email", "Preview the Atlas Search email-verification step without sending or storing personal information."), component: VerifyPage });
function VerifyPage() { const { email } = Route.useSearch(); return <AuthShell eyebrow="One last step" title="Preview email verification" description="The production flow will verify ownership before activating an account. This demo does not send email." footer={<>Entered the wrong email? <Link to="/sign-up" className="font-semibold text-primary hover:underline">Go back</Link></>}><AuthForm mode="verify" email={email} /></AuthShell>; }
