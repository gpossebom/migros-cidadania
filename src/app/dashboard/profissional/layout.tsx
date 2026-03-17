import { ProfissionalSidebar } from "@/components/ProfissionalSidebar";
import React from "react";

export default function ProfissionalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#f6f6f8] font-sans text-slate-900 dark:bg-[#101622] dark:text-slate-100">
      <ProfissionalSidebar />
      <div className="ml-64 flex flex-1 flex-col">
        {/* Header */}
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-8 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex flex-1 items-center gap-4">
            <div className="relative w-full max-w-md">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-xl text-slate-400">search</span>
              <input 
                type="text" 
                className="w-full rounded-lg border-none bg-slate-100 py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 dark:bg-slate-800" 
                placeholder="Buscar processos, clientes ou arquivos..." 
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined">mail</span>
              <span className="absolute right-2 top-2 size-2 rounded-full border-2 border-white bg-red-500 dark:border-slate-900"></span>
            </button>
            <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined">calendar_today</span>
            </button>
            <div className="mx-2 h-6 w-px bg-slate-200 dark:bg-slate-800"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-bold leading-none">Sarah Jenkins</p>
                <p className="mt-1 text-xs text-slate-500">Gerente Sênior</p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                alt="Foto de Perfil" 
                className="size-10 rounded-full border-2 border-slate-100 dark:border-slate-800" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyA-IVtTP2FJETKh75hFv9UuGXOyKHgDy--zX-7khK6POBwjXTHoqjGUgt95Q-veQOYrc1pRLhutBpTcvikRDQcslPpJwMuSv9W5v79V6DVfobPT12t984EX6mNq-Ma344dZMGb1jSodT3cM5l000R0kOLAWrtSL2yW4BMYIPRwtwwvzsbttKZ8J5BqtTM4iZLkBfi0hw4C30YWARdFUQboAxoRinaKNQMHCe6-Z2-C66kT8C4Cb99nWZ6aLOgSpdPPSZKgQczwuc" 
              />
            </div>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
