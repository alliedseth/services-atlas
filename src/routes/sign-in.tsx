import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/metadata";
import { AuthShell } from "@/components/auth-shell";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/sign-in")({ head: () => pageHead("Sign in", "Access the Atlas Search preview account, saved discoveries, and personalization controls."), component: SignInPage });
function SignInPage() { return <AuthShell eyebrow="Welcome back" title="Continue exploring" description="Use any valid email and an 8-character password to enter the temporary preview account." footer={<>New to Atlas? <Link to="/sign-up" className="font-semibold text-primary hover:underline">Create a preview account</Link></>}><AuthForm mode="sign-in" /></AuthShell>; }
