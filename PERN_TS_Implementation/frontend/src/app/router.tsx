import { createBrowserRouter } from "react-router-dom";
import { AuthPage } from "@/pages/AuthPage";
import { HomePage } from "@/pages/HomePage";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { PublicOnlyRoute } from "@/routes/PublicOnlyRoute";

export const router = createBrowserRouter([
    {
        element: <ProtectedRoute />,
        children: [
            {path: "/", element: <HomePage />},
            {path: "/video", element: <div>Video (protected)</div>},
        ],
    },
    {
        element: <PublicOnlyRoute />,
        children: [{path: "/auth", element: <AuthPage />}],
    },
    // Reachable whether logged in or not
    { path: "/forgot-password", element: <div>Forgot password</div> },
    { path: "/reset-password/:id/:token", element: <div>Reset password</div> },
    { path: "*", element: <div>404</div> },

]);