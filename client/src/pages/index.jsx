import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { ArrowRight, Bot, GitBranch, RadioTower } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const router = useRouter();
  const { isHydrated, token } = useAuth();

  useEffect(() => {
    if (isHydrated && token) router.replace("/dashboard");
  }, [isHydrated, token, router]);

  return (
    <main className="min-h-screen bg-ink text-white">
      <section className="mx-auto grid min-h-screen max-w-6xl content-center gap-10 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm text-slate-300">
            <Bot size={16} className="text-signal" />
            Agentic workflow operations
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
            Agentflow_AI turns prompts into executable operations workflows.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            Describe an automation, inspect the generated graph, and run it through planner,
            execution, validation, recovery, and monitoring agents.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="inline-flex h-11 items-center gap-2 rounded-md bg-signal px-5 text-sm font-semibold text-ink">
              Start building <ArrowRight size={18} />
            </Link>
            <Link href="/login" className="inline-flex h-11 items-center rounded-md border border-line px-5 text-sm font-semibold text-slate-200">
              Log in
            </Link>
          </div>
        </div>

        <div className="rounded-md border border-line bg-panel p-5">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-4">
            <div>
              <p className="text-sm font-medium">Invoice routing workflow</p>
              <p className="text-xs text-slate-500">Generated from natural language</p>
            </div>
            <span className="rounded-md bg-emerald-500/10 px-2 py-1 text-xs text-emerald-300">Ready</span>
          </div>
          <div className="space-y-3">
            {[
              ["Trigger", "Gmail invoice received", RadioTower],
              ["AI", "Extract invoice fields", Bot],
              ["Action", "Append row to Google Sheets", GitBranch],
              ["Action", "Notify Slack channel", RadioTower]
            ].map(([kind, label, Icon]) => (
              <div key={label} className="flex items-center gap-3 rounded-md border border-line bg-[#101419] p-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-800 text-signal">
                  <Icon size={17} />
                </span>
                <div>
                  <p className="text-xs uppercase text-slate-500">{kind}</p>
                  <p className="text-sm text-slate-100">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
