import Link from "next/link";
import React from "react";

export function ClienteHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-primary/10 bg-white/80 px-6 py-3 backdrop-blur-md md:px-10">
      <div className="flex items-center gap-4">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-white">
          <span className="material-symbols-outlined">account_balance</span>
        </div>
        <h2 className="text-xl font-black leading-tight tracking-tight text-primary">Migros</h2>
      </div>
      <div className="flex flex-1 justify-end gap-4">
        <div className="flex gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors hover:bg-primary/20">
            <span className="material-symbols-outlined text-xl">notifications</span>
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors hover:bg-primary/20">
            <span className="material-symbols-outlined text-xl">settings</span>
          </button>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <div
          className="aspect-square size-10 rounded-full border-2 border-primary/20 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBQDfBKQp8OnyhW4XXM1FDo-NoVc544_-k77G4NfG_BqU9jsAJHgcSJFdqerQaEfPpN4QELCRYQasNPdcZmdxEM3MGRcnTlxKCRYnDyWCX8XknuO0PV0u8_0ZjFLEhqinmYmVB_YTLs0UrP7EgaOVXYmxXDxzdVeifc0U-RAIwn_mLPikVCfYZBoe6yNYzx2yOaA_Cn9udjh3qFfbqiCEhqUZDExMww5aP6gKS0yCPkPYZU4BISIfcKC8qMw8u-nnbwtPdygEjQw6E")',
          }}
        ></div>
      </div>
    </header>
  );
}

export function ClienteSidebar() {
  return (
    <aside className="hidden w-72 flex-col justify-between border-r border-primary/10 bg-white p-6 md:flex">
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-4 px-2">
          <div
            className="aspect-square size-12 rounded-full border-2 border-primary bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAwWyWQsDSIbraEKFsjnsX5cmISktDGstnbLcbG3gbII69QdrXlbwS7TSahxixQ3Q4Ha_gdWMj5zIJ5LnZt83H_2my50Y7n7t5aPEadxOOYk0i5Fxv11sVj8YDciNMqgu6_1KznFRaDUMEJKERvyeY4qwq6p_8zqRmHwaVghLrWbXV6Za0f4Plc4DfemKDhYl7pnTWC-jauDpIMi4JjFaS8zQaqWtoQ9aKYlCcDryHdIoN7G-FEfcKTivCTZou4fuLuq2Wd2VcD9Ug")',
            }}
          ></div>
          <div className="flex flex-col">
            <h1 className="text-base font-bold text-slate-900">Mario Rossi</h1>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-500">ID Cliente: 12345</p>
          </div>
        </div>
        <nav className="flex flex-col gap-2">
          <Link
            href="/dashboard/cliente"
            className="flex items-center gap-3 rounded-xl bg-primary px-4 py-3 font-semibold text-white shadow-lg shadow-primary/20 transition-all"
          >
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm">Meus Processos</span>
          </Link>
          <Link
            href="/documentos"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition-all hover:bg-primary/5 hover:text-primary"
          >
            <span className="material-symbols-outlined">folder_open</span>
            <span className="text-sm">Meus Documentos</span>
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition-all hover:bg-primary/5 hover:text-primary"
          >
            <span className="material-symbols-outlined">person</span>
            <span className="text-sm">Perfil</span>
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-600 transition-all hover:bg-primary/5 hover:text-primary"
          >
            <span className="material-symbols-outlined">help_center</span>
            <span className="text-sm">Suporte</span>
          </Link>
        </nav>
      </div>
      <div className="rounded-xl border border-primary/10 bg-primary/5 p-4">
        <p className="mb-2 text-xs text-slate-500">Precisa de ajuda com sua aplicação?</p>
        <button className="w-full rounded-lg border border-primary/20 bg-white py-2 text-xs font-bold text-primary shadow-sm hover:bg-slate-50">
          Falar com Especialista
        </button>
      </div>
    </aside>
  );
}

export default function ClienteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-[#f6f6f8] font-sans text-slate-900">
      <ClienteHeader />
      <div className="flex flex-1 overflow-hidden">
        <ClienteSidebar />
        {children}
      </div>
    </div>
  );
}
