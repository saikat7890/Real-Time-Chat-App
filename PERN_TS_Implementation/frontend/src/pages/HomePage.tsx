import { Button } from "@/components/ui/button";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { useMe } from "@/features/auth/hooks/useMe";

export function HomePage() {
  const { data: user } = useMe();
  const logout = useLogout();

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4">
      <h1 className="text-xl font-semibold">Signed in as {user?.name}</h1>
      <p className="text-sm text-muted-foreground">{user?.email}</p>
      <Button variant="outline" onClick={logout}>
        Log out
      </Button>
    </main>
  );
}