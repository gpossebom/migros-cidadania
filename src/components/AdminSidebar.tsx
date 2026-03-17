import Link from "next/link";
import Image from "next/image";

export function AdminSidebar() {
  return (
    <aside className="flex w-64 flex-col border-r border-slate-200 bg-white font-sans">
      <div className="flex items-center gap-3 p-6">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
          <span className="material-symbols-outlined">grid_view</span>
        </div>
        <h2 className="text-lg font-bold tracking-tight text-slate-900">Migros Admin</h2>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-4">
        <div className="pb-4">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Menu Principal</p>
          <Link href="/dashboard/admin" className="flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2 font-medium text-primary">
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>
          <Link href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-100">
            <span className="material-symbols-outlined">badge</span>
            Profissionais
          </Link>
          <Link href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-100">
            <span className="material-symbols-outlined">group</span>
            Clientes
          </Link>
          <Link href="/processos" className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-100">
            <span className="material-symbols-outlined">account_tree</span>
            Processos
          </Link>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Configurações</p>
          <Link href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-100">
            <span className="material-symbols-outlined">settings</span>
            Configurações Gerais
          </Link>
          <Link href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-100">
            <span className="material-symbols-outlined">security</span>
            Controle de Acesso
          </Link>
          <Link href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 transition-colors hover:bg-slate-100">
            <span className="material-symbols-outlined">database</span>
            Logs de Dados
          </Link>
        </div>
      </nav>

      <div className="mt-auto border-t border-slate-100 p-4">
        <div className="flex items-center gap-3 p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt="Foto do perfil do administrador"
            className="size-10 rounded-full border-2 border-primary/20 object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLpsnltcw--bzfbwOzcWpMEgr_rLtppcwu8JXQ_Nl8PuJywPNyB2LQbTttt0hcbipTFa6azXkHTKJARqN1inJaLKQKD8zUYLC0FmrjhCHRfnOEC99ztgUnwr770W9uK7FSaIJxJmMOtiixC73dV09RFrv1uJqQDxUfmfuTXdjyb104bjGXme92LzsxbM0Rdx3IcNnbqbmK8Gb0Wjaey1Z1GVKnhd_AthDawZ0GkpCwtXm9mesSSO2_kGCUs7jXnEya0XBnsEi23oE"
          />
          <div className="overflow-hidden">
            <p className="truncate text-sm font-bold text-slate-900">Marc Dupont</p>
            <p className="truncate text-xs text-slate-500">Admin do Sistema</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
