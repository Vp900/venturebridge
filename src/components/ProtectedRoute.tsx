import { Navigate, Outlet } from "react-router-dom";
import type { Role } from "../types";
import { useStore } from "../lib/store";

export function ProtectedRoute({ roles }: { roles: Role[] }) {
  const { currentUser } = useStore();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (!roles.includes(currentUser.role)) {
    const home = currentUser.role === "admin" ? "/admin" : `/app/${currentUser.role}`;
    return <Navigate to={home} replace />;
  }
  return <Outlet />;
}
