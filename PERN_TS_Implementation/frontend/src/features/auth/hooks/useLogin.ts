import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/errors";
import { authApi } from "../api/authApi";
import { useStartSession } from "./useStartSession";

export function useLogin() {
    const startSession = useStartSession();

    return useMutation({
        mutationFn: authApi.login,
        onSuccess: (auth) => {
            startSession(auth);
            toast.success(`Welcome back, ${auth.name}!`);
        },
        onError: (error) => toast.error(getErrorMessage(error)),
    });
}


// Queries read data, mutations change it. useMutation gives you mutate(values), plus isPending, isError and so on. 
// The form's submit button will use isPending instead of your old manual setLoading.
// TypeScript infers everything. mutationFn: authApi.login means mutate accepts a LoginInput and onSuccess receives an AuthResponse.
//  You didn't write a single type annotation here, because the earlier steps did the work.
// Errors become readable messages through the getErrorMessage helper (it handles axios errors, plain errors and unknown values).
//  That replaces the error.response.data.message that crashed on network errors.