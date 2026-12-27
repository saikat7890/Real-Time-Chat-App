import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { getErrorMessage } from "@/lib/errors";
import { authApi } from "../api/authApi";
import { useStartSession } from "./useStartSession";

export function useGoogleLogin() {
  const startSession = useStartSession();

  return useMutation({
    mutationFn: authApi.googleSignIn, // takes the Google credential string
    onSuccess: (auth) => {
      startSession(auth);
      toast.success("Signed in with Google");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}