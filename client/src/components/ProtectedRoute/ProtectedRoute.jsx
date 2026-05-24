import { useRouter } from "next/router";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const { isHydrated, token, user, loadProfile } = useAuth();

  useEffect(() => {
    if (!isHydrated) return;

    if (!token) {
      router.replace("/login");
      return;
    }

    if (!user) {
      loadProfile();
    }
  }, [isHydrated, token, user, router, loadProfile]);

  if (!isHydrated || !token || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink text-sm text-slate-300">
        Loading operator console...
      </div>
    );
  }

  return children;
}
