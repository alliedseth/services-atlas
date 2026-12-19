import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { AuthShell } from "@/components/auth-shell";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/reset-password")({ head: () => pageHead("Reset your password", "Preview the Atlas Search password-reset request flow with accessible validation and clear delivery status."), component: ResetPage });
function ResetPage() { return <AuthShell eyebrow="Account recovery" title="Reset your password" description="Enter an email to validate the recovery form. No reset message will be sent in this preview." footer={<>Remembered it? <Link to="/sign-in" className="font-semibold text-primary hover:underline">Return to sign in</Link></>}><AuthForm mode="reset" /></AuthShell>; }
