import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell } from "@/components/auth/AuthCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Github, Loader2 } from "lucide-react";

export const Route = createFileRoute("/register")({ component: RegisterPage });

function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", pw: "" });
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  async function verifyEmail(emailAddress: string) {
    const response = await fetch("/api/verify-email", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: emailAddress }),
    });

    const result = (await response.json()) as { valid: boolean; message: string };
    if (!response.ok || !result.valid) {
      throw new Error(result.message || "Unable to verify email.");
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErr(null);

    if (!form.name || !form.email || form.pw.length < 6) {
      setErr("Please fill all fields. Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      await verifyEmail(form.email);
      setTimeout(() => nav({ to: "/dashboard" }), 600);
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Unable to verify email.");
      setLoading(false);
    }
  }
  return (
    <AuthShell
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <h1 className="text-2xl font-semibold tracking-tight">Create your workspace</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Start your free SecureFlow account in seconds.
      </p>
      {err && (
        <Alert variant="destructive" className="mt-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{err}</AlertDescription>
        </Alert>
      )}
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <Label>Full name</Label>
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Ada Lovelace"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Work email</Label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="ada@company.com"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Password</Label>
          <Input
            type="password"
            value={form.pw}
            onChange={(e) => setForm({ ...form, pw: e.target.value })}
            placeholder="At least 6 characters"
          />
        </div>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Create account
        </Button>
      </form>
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-card px-2 text-muted-foreground">or sign up with</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="outline" type="button">
          <Github className="mr-2 h-4 w-4" /> GitHub
        </Button>
        <Button variant="outline" type="button">
          Google
        </Button>
      </div>
    </AuthShell>
  );
}
