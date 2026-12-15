import { Button } from "@/components/ui/button";

interface FullPageErrorProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export function FullPageError({
  title = "Something went wrong",
  message = "We couldn't reach the server. Check your connection and try again.",
  onRetry,
}: FullPageErrorProps) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="max-w-sm text-sm text-muted-foreground">{message}</p>
      {onRetry && <Button onClick={onRetry}>Try again</Button>}
    </div>
  );
}


// onRetry?: () => void is the optional-callback-prop pattern. 
// The button only renders when a handler is passed.