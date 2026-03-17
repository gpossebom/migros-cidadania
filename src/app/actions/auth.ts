"use server";

import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export interface Env {
  DB: D1Database;
}

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function loginUser(formData: FormData) {
  // In a real application run with `wrangler pages dev`, we would access the D1 binding.
  // Example code intended for Cloudflare Pages Edge Runtime:
  /*
  import { getRequestContext } from "@cloudflare/next-on-pages";
  const { env } = getRequestContext();
  const db = env.DB;
  
  const result = await db.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
  */

  const email = formData.get("email");
  const password = formData.get("password");

  const parsed = loginSchema.safeParse({ email, password });
  
  if (!parsed.success) {
    return { error: "Dados inválidos." };
  }

  // Mock redirect logic since `next dev` doesn't natively expose `env.DB` 
  // without @cloudflare/next-on-pages.
  // Set mock cookies for session and middleware RBAC
  const userRole = parsed.data.email.includes("admin") ? "ADMIN" : 
                   parsed.data.email.includes("profissional") ? "PROFISSIONAL" : "CLIENTE";

  let destination = "/dashboard/cliente";
  if (userRole === "ADMIN") destination = "/dashboard/admin";
  if (userRole === "PROFISSIONAL") destination = "/dashboard/profissional";

  const cookieStore = await cookies();
  cookieStore.set("sessionToken", "mock-jwt-token", { secure: true, httpOnly: true, path: "/" });
  cookieStore.set("userRole", userRole, { secure: true, httpOnly: true, path: "/" });

  redirect(destination);
}
