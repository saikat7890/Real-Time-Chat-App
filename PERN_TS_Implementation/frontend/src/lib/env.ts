// lib/env.ts
import { z } from "zod";

const schema = z.object({
  VITE_SERVER_URL: z.string().url(),
  VITE_GOOGLE_OAUTH_CLIENT_ID: z.string().min(1),
  VITE_ZEGOCLOUD_APPID: z.coerce.number(),
});

export const env = schema.parse(import.meta.env);