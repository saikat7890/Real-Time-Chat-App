import { GoogleLogin } from "@react-oauth/google";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { useGoogleLogin } from "../hooks/useGoogleLogin";

export function GoogleAuthButton() {
  const googleLogin = useGoogleLogin();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs uppercase text-muted-foreground">Or continue with</span>
        <Separator className="flex-1" />
      </div>

      <div
        className={cn("flex justify-center", googleLogin.isPending && "pointer-events-none opacity-50")}
      >
        <GoogleLogin
          onSuccess={({ credential }) => {
            if (!credential) {
              toast.error("Google did not return a credential. Please try again.");
              return;
            }
            googleLogin.mutate(credential);
          }}
          onError={() => toast.error("Google sign-in failed")}
        />
      </div>
    </div>
  );
}