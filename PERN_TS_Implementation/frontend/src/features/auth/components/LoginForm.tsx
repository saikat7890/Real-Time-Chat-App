import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { useLogin } from "@/features/auth/hooks/useLogin";
import { loginSchema, type LoginInput } from "../schemas";
import { PasswordInput } from "./PasswordInput";

export function LoginForm() {
    const login = useLogin();

    const form = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: "", password: "" },
    });
    
    return (
        <form onSubmit={form.handleSubmit((values) => login.mutate(values))} noValidate>
            <FieldGroup>
                <Controller
                    control={form.control}
                    name="email"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                        <Input
                            {...field}
                            id={field.name}
                            type="email"
                            autoComplete="email"
                            placeholder="you@example.com"
                            aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                 />

                <Controller
                    control={form.control}
                    name="password"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                        <div className="flex items-center justify-between">
                            <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                            <Link
                            to="/forgot-password"
                            className="text-sm text-muted-foreground underline-offset-4 hover:underline"
                            >
                            Forgot password?
                            </Link>
                        </div>
                        <PasswordInput
                            {...field}
                            id={field.name}
                            autoComplete="current-password"
                            aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                        </Field>
                    )}
                />
                <Button type="submit" className="w-full" disabled={login.isPending}>
                {login.isPending && <Loader2 className="animate-spin" />}
                {login.isPending ? "Logging in..." : "Log in"}
                </Button>
            </FieldGroup>
        </form>
    )
}