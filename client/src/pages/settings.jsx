import AppShell from "@/components/AppShell/AppShell";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";
import { useAuthStore } from "@/store/authStore";

export default function SettingsPage() {
  const { user } = useAuthStore();

  return (
    <ProtectedRoute>
      <AppShell title="Settings">
        <section className="max-w-2xl rounded-md border border-line bg-panel p-5">
          <h2 className="text-base font-semibold">Profile</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Name</dt>
              <dd>{user?.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Email</dt>
              <dd>{user?.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-400">Role</dt>
              <dd className="capitalize">{user?.role}</dd>
            </div>
          </dl>
        </section>
      </AppShell>
    </ProtectedRoute>
  );
}
