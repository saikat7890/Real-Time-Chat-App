import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GoogleAuthButton } from "@/features/auth/components/GoogleAuthButton";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { SignupForm } from "@/features/auth/components/SignupForm";

type AuthTab = "login" | "signup";

export function AuthPage() {
  const [tab, setTab] = useState<AuthTab>("login");

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <MessageCircle className="size-6" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">Welcome to ChatApp</h1>
          <p className="text-sm text-muted-foreground">
            Real-time conversations with friends and teams.
          </p>
        </div>

        <Card>
          <Tabs value={tab} onValueChange={(value) => setTab(value === "signup" ? "signup" : "login")}>
            <CardHeader className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Log in</TabsTrigger>
                <TabsTrigger value="signup">Sign up</TabsTrigger>
              </TabsList>
            </CardHeader>

            <CardContent className="space-y-6">
              <TabsContent value="login" className="mt-0">
                <LoginForm />
              </TabsContent>
              <TabsContent value="signup" className="mt-0">
                <SignupForm onSuccess={() => setTab("login")} />
              </TabsContent>

              <GoogleAuthButton />
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </main>
  );
}