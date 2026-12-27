import { Navigate, Outlet } from "react-router-dom";
import { PageLoader } from "@/components/shared/PageLoader";
import { useMe } from "@/features/auth/hooks/useMe";

export function PublicOnlyRoute() {
  const { data: user, isPending } = useMe();

  if (isPending) return <PageLoader />;
  if (user) return <Navigate to="/" replace />;

  return <Outlet />;
}

// This is the mirror image: pages like /auth are for logged-out users, so a logged-in user visiting them is sent to the app.