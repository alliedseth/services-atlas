import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { AuthShell } from "@/components/auth-shell";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/sign-up")({ head: () => pageHead("Create an account", "Preview the Atlas Search account creation, verification, privacy, and personalization experience."), component: SignUpPage });
function SignUpPage() { return <AuthShell eyebrow="Make it yours" title="Create your Atlas account" description="Preview the sign-up flow. Your information stays in this tab and is never sent to a server." footer={<>Already have an account? <Link to="/sign-in" className="font-semibold text-primary hover:underline">Sign in</Link></>}><AuthForm mode="sign-up" /></AuthShell>; }
