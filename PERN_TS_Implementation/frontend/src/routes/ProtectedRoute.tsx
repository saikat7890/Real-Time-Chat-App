import { Navigate, Outlet, useLocation } from "react-router-dom";
import { FullPageError } from "@/components/shared/FullPageError";
import { PageLoader } from "@/components/shared/PageLoader";
import { useMe } from "@/features/auth/hooks/useMe";

export function ProtectedRoute() {
    const { data: user, isPending, isError, refetch } = useMe();
    const location = useLocation();

    if (isPending) return <PageLoader />;
    if (user) return <Outlet />;  // user is logged in, render the child routes
    if (isError) return <FullPageError onRetry={() => void refetch()} />;  // network/server error, allow retry

    return <Navigate to="/auth" state={{ from: location }} replace />;  // user is not logged in, redirect to login
}


// The order of the checks matters. if (user) comes before isError, so a failed background refetch doesn't kick out someone who is already logged in. 
//   The error screen only appears when we have no user and the check failed.
// <Outlet /> is where React Router renders the matched child route. 
//   This component has no UI of its own. It's a gate in front of whatever pages are nested under it.
// state={{ from: location }} remembers where the user was trying to go. We aren't using it yet, but it lets login send people back to that page later.
// void refetch() marks that we're deliberately ignoring the returned promise, which keeps the "no floating promises" lint rule happy.