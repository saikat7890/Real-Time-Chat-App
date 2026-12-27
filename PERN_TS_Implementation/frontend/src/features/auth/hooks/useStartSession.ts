import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {tokenStorage} from "@/lib/token-storage";
import { authKeys } from "../keys";
import type { AuthResponse, User } from "../types";

export function useStartSession() {
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return (auth: AuthResponse) => {
        const {token, ...user} = auth;
        tokenStorage.set(auth.token);
        queryClient.setQueryData<User>(authKeys.me, user);
        navigate("/", {replace: true});
    };
}

// Rest destructuring ({ token, ...user }) splits the response into the token and everything else. The token goes to storage, and the cache only ever holds a User. That's the reason User and AuthResponse are separate types.
// setQueryData writes the user straight into the cache. The guard immediately sees a logged-in user, with no extra /verify round trip and no flicker.
// replace: true replaces the /auth history entry, so the Back button doesn't return to the login page.
// Order matters: store the token first, then update the cache, then navigate.