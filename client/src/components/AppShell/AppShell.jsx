import Link from "next/link";
import { useRouter } from "next/router";
import { Bell, Bot, LayoutDashboard, LogOut, PlugZap, ScrollText, Settings, Workflow } from "lucide-react";
import { useAuthStore } from "@/store/authStore";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/workflows/builder", label: "Builder", icon: Workflow },
  { href: "/executions", label: "Executions", icon: ScrollText },
  { href: "/integrations", label: "Integrations", icon: PlugZap },
  { href: "/settings", label: "Settings", icon: Settings }
];

export default function AppShell({ title, children }) {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-ink text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-line bg-[#14191f] p-4 md:block">
        <Link href="/dashboard" className="flex items-center gap-3 rounded-md px-2 py-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-signal text-ink">
            <Bot size={22} />
          </span>
          <span>
            <span className="block text-sm font-semibold">Agentflow_AI</span>
            <span className="block text-xs text-slate-400">Operations Console</span>
          </span>
        </Link>

        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = router.pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition ${
                  isActive ? "bg-slate-800 text-white" : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="md:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-ink/95 px-4 backdrop-blur md:px-8">
          <div>
            <h1 className="text-lg font-semibold">{title}</h1>
            <p className="text-xs text-slate-400">Multi-agent workflow automation</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-slate-300 hover:bg-slate-900" aria-label="Notifications">
              <Bell size={18} />
            </button>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-medium">{user?.name}</p>
              <p className="text-xs capitalize text-slate-400">{user?.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-slate-300 hover:bg-slate-900"
              aria-label="Log out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
