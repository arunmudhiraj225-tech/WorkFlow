import { useRouter } from "next/router";
import { useState } from "react";
import AuthCard from "@/components/common/AuthCard";
import TextInput from "@/components/common/TextInput";
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();
  const [form, setForm] = useState({ email: "", password: "" });

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await login(form);
    if (result.ok) router.push("/dashboard");
  };

  return (
    <AuthCard
      title="Log in"
      subtitle="Open the operator console and continue building automations."
      footerText="New to Agentflow_AI?"
      footerHref="/register"
      footerLabel="Create an account"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <TextInput label="Email" name="email" type="email" autoComplete="email" value={form.email} onChange={updateField} required />
        <TextInput label="Password" name="password" type="password" autoComplete="current-password" value={form.password} onChange={updateField} required />
        {error ? <p className="rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p> : null}
        <button className="h-11 w-full rounded-md bg-signal text-sm font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-60" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </AuthCard>
  );
}
