"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { loginUser } from "@/app/actions/auth";

const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
  remember: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    const formData = new FormData();
    formData.append("email", data.email);
    formData.append("password", data.password);
    
    // In a real app we'd use useFormState or handle errors from the action
    // For now we just call loginUser which redirects
    await loginUser(formData);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f6f6f8] text-slate-900 font-sans">
      {/* Background Decoration */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -left-[10%] -top-[10%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-3xl"></div>
        <div className="absolute -bottom-[10%] -right-[10%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-[440px] px-6">
        {/* Logo and Header */}
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-6 flex size-16 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
            <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z" fill="currentColor"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Migros</h1>
          <p className="mt-2 text-slate-600">Acesse seu portal seguro</p>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/50">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* Email Field */}
            <div className="space-y-2 relative">
              <Label htmlFor="email" className="text-sm font-semibold text-slate-700">E-mail</Label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400">mail</span>
                <Input 
                  id="email" 
                  type="email" 
                  className="h-12 w-full rounded-lg border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20" 
                  placeholder="nome@empresa.com.br"
                  {...register("email")}
                />
              </div>
              {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
            </div>

            {/* Password Field */}
            <div className="space-y-2 relative">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-semibold text-slate-700">Senha</Label>
                <Link href="#" className="text-xs font-semibold text-primary hover:underline">Esqueceu a senha?</Link>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400">lock</span>
                <Input 
                  id="password" 
                  type="password" 
                  className="h-12 w-full rounded-lg border-slate-200 bg-slate-50 pl-12 pr-12 text-slate-900 placeholder-slate-400 focus:border-primary focus:ring-2 focus:ring-primary/20" 
                  placeholder="••••••••"
                  {...register("password")}
                />
                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  <span className="material-symbols-outlined text-xl">visibility</span>
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-2">
              <input 
                id="remember" 
                type="checkbox" 
                className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                {...register("remember")}
              />
              <Label htmlFor="remember" className="text-sm cursor-pointer text-slate-600">Permanecer conectado</Label>
            </div>

            {/* CTA Button */}
            <Button type="submit" className="h-12 w-full transform rounded-lg bg-primary text-white font-bold shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 active:scale-[0.98]">
              Entrar
            </Button>
          </form>
          
          <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-500">
            <p>
              Protegido por segurança de nível empresarial. <br />
              Ao fazer login, você concorda com nossos Termos de Serviço.
            </p>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-8 flex justify-center gap-6 text-sm text-slate-400">
          <Link href="#" className="transition-colors hover:text-primary">Suporte</Link>
          <Link href="#" className="transition-colors hover:text-primary">Privacidade</Link>
          <Link href="#" className="transition-colors hover:text-primary">Migros Corp</Link>
        </div>
      </div>
    </div>
  );
}
