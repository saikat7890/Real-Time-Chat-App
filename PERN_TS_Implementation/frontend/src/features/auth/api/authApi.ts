import { api } from "@/lib/axios";
import type { AuthResponse, User } from "../types";
import type { LoginInput, SignupInput } from "../schemas";

export const authApi = {
    login: (input: LoginInput) => 
        api.post<AuthResponse>("/api/auth/login", input)
            .then((res) => res.data),

    signup: (input: SignupInput) => {
        const formData = new FormData();
        formData.append("name", input.name);
        formData.append("email", input.email);
        formData.append("password", input.password);
        if (input.avatar) {
            formData.append("avatar", input.avatar);
        }
        return api.post<AuthResponse>("/api/auth/register", formData)
            .then((res) => res.data);
    },

    googleSignIn: (credential: string) =>
        api.post<AuthResponse>("/api/auth/googlesignin", { token: credential })
        .then((res) => res.data),

    /** Validates the stored token and returns the current user. */
    verify: () => api.post<User>("/api/auth/verify").then((res) => res.data),
}