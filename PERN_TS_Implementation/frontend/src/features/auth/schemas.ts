import { z } from "zod";

const email = z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address");

const password = z.string().min(5, "Password must be at least 5 characters long");

export const loginSchema = z.object({
    email,
    password: z.string().min(1, "Password is required"),
});

export const signupSchema = z
    .object({
        name: z.string().min(1, "Name is required"),
        email,
        password,
        confirmPassword: z.string().min(1, "Please confirm your password"),
        avatar: z
        .instanceof(File)
        .refine((f) => f.type.startsWith("image/"), "File must be an image file")
        .refine((f) => f.size <= 5 * 1024 * 1024, "File size must be less than 5MB")
        .optional(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],   //The path option tells react-hook-form which field should show the error.
    });

    
export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;