import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";

type MeResponse = { user: { id: string; email: string } };

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    let mounted = true;
    apiFetch<MeResponse>("/api/auth/me")
      .then(() => mounted && setAuthed(true))
      .catch(() => mounted && setAuthed(false))
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!authed) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
