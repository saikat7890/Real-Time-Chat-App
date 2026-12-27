import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/errors";
import { authApi } from "../api/authApi";

export function useSignup() {
  return useMutation({
    mutationFn: authApi.signup,
    onSuccess: () => toast.success("Account created. Please log in."),
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}