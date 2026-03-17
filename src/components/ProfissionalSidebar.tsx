import Link from "next/link";
import React from "react";

export function ProfissionalSidebar() {
  return (
    <aside className="fixed flex h-full w-64 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 p-6">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-white">
          <span className="material-symbols-outlined">shield_person</span>
        </div>
        <div>
          <h1 className="text-base font-bold leading-none">Migros Pro</h1>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Portal de Gestão</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1 px-4">
        <Link
          href="/dashboard/profissional"
          className="flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2 font-medium text-primary"
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-sm">Painel</span>
        </Link>
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <span className="material-symbols-outlined">account_tree</span>
          <span className="text-sm">Processos Ativos</span>
        </Link>
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <span className="material-symbols-outlined">notifications</span>
          <span className="text-sm">Atualizações</span>
        </Link>
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <span className="material-symbols-outlined">group</span>
          <span className="text-sm">Clientes</span>
        </Link>

        <div className="px-3 pb-2 pt-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Administração</p>
        </div>
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="text-sm">Configurações</span>
        </Link>
        <Link
          href="#"
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
        >
          <span className="material-symbols-outlined">help</span>
          <span className="text-sm">Suporte</span>
        </Link>
      </nav>

      <div className="border-t border-slate-200 p-4 dark:border-slate-800">
        <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-bold text-white shadow-sm hover:bg-primary/90">
          <span className="material-symbols-outlined text-sm">add</span>
          Novo Processo
        </button>
      </div>
    </aside>
  );
}
