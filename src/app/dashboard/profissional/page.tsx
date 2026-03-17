/* eslint-disable @next/next/no-img-element */
import React from "react";

export default function ProfissionalDashboardPage() {
  return (
    <main className="flex-1 overflow-y-auto bg-[#f6f6f8] p-8 dark:bg-[#101622]">
      {/* Overview Stats */}
      <div className="mb-8">
        <h2 className="mb-1 text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Visão Geral Profissional
        </h2>
        <p className="text-slate-500 dark:text-slate-400">Bem-vinda de volta, Sarah. Veja o que está acontecendo hoje.</p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
              <span className="material-symbols-outlined">analytics</span>
            </div>
            <span className="rounded bg-green-50 px-2 py-1 text-xs font-bold text-green-600 dark:bg-green-900/30">
              +12%
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Processos Ativos</p>
          <p className="mt-1 text-3xl font-black text-slate-900 dark:text-slate-100">24</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex size-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
              <span className="material-symbols-outlined">pending_actions</span>
            </div>
            <span className="rounded bg-slate-100 px-2 py-1 text-xs font-bold text-slate-500 dark:bg-slate-800">
              Estável
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Atualizações Pendentes</p>
          <p className="mt-1 text-3xl font-black text-slate-900 dark:text-slate-100">12</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex size-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="rounded bg-green-50 px-2 py-1 text-xs font-bold text-green-600 dark:bg-green-900/30">
              +3
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Total de Clientes</p>
          <p className="mt-1 text-3xl font-black text-slate-900 dark:text-slate-100">156</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex size-10 items-center justify-center rounded-lg bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400">
              <span className="material-symbols-outlined">priority_high</span>
            </div>
            <span className="rounded bg-red-50 px-2 py-1 text-xs font-bold text-red-600 dark:bg-red-900/30">
              Urgente
            </span>
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Alta Prioridade</p>
          <p className="mt-1 text-3xl font-black text-slate-900 dark:text-slate-100">4</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Column: Active Processes & Clients */}
        <div className="space-y-8 lg:col-span-2">
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Processos Ativos</h3>
              <button className="text-sm font-semibold text-primary hover:underline">Ver Todos</button>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/50">
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Nome do Processo</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Cliente</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Status</th>
                    <th className="px-6 py-4 text-right text-xs font-bold uppercase text-slate-500">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Auditoria de Loja 2024</p>
                      <p className="text-xs text-slate-500">ID: #PROC-8821</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-100">Migros Basel</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                        Em Andamento
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="rounded bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-white">
                        Atualizar Status
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Revisão da Cadeia de Suprimentos</p>
                      <p className="text-xs text-slate-500">ID: #PROC-8845</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-100">Centro Logístico Leste</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-bold text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300">
                        Em Revisão
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="rounded bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary transition-colors hover:bg-primary hover:text-white">
                        Atualizar Status
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Relatório de Sustentabilidade</p>
                      <p className="text-xs text-slate-500">ID: #PROC-8910</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-900 dark:text-slate-100">Sede Corporativa</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-700 dark:bg-green-900/40 dark:text-green-300">
                        Concluído
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="cursor-default rounded bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-500 dark:bg-slate-800">
                        Arquivar
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Visão Geral dos Clientes</h3>
              <button className="text-slate-500 transition-colors hover:text-primary">
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="cursor-pointer flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-primary/50 dark:border-slate-800 dark:bg-slate-900">
                <div className="size-12 overflow-hidden rounded-full">
                  <img
                    alt="Avatar do Cliente"
                    className="h-full w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfn26VZSppwZd8KoG7Y2I9v22QNLu5EGQqvbU-RKDWcNatCLbduPvkjE-NganT5emPQu0o2q1eM2I42maoSbNpqUNnx0paCZsajLM1Cp7hgHHUnRNVzmwWHAWtgkeUuGU5guCX86xVNBWhklPYu4MIkc6Rypm89Kx690rRKfpTZ5q6vWBAAv2xJbirzo9dJztXPr5pVj8rGVX8oOdEhN_rTJkBAQEjaaYW-9jxMD7Mp_5NJxhXZgiQ-r5GhSySBIPgqn2yzNNVSZ4"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Marc Zimmermann</p>
                  <p className="text-xs text-slate-500">Diretor Regional, Zurique</p>
                </div>
                <div className="size-2 rounded-full bg-green-500"></div>
              </div>

              <div className="cursor-pointer flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-primary/50 dark:border-slate-800 dark:bg-slate-900">
                <div className="size-12 overflow-hidden rounded-full">
                  <img
                    alt="Avatar do Cliente"
                    className="h-full w-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBowrVd0hIAdSpAouWHT9cca3hZ3bNi56NZfOngWrF_y5ykD-UW7-c8OfyJwwWQJN-494zhc1cfDdEuWqL_2mPx4ipNny4Zd2AGfSX5DCIU41zp7u7wooGm0k66AcfBnp94aAIWkxwEio0zL0tf253wO4NxMVKgiBcFffJX6RD_2iult0wro6PbHspJPAjEtisz_b067vbYWachxXQP1DDbr5pfhrCWgI8TboyTgHXgjq4_xQVieC3nL6xTmYWZocn1qqshyyZcTcY"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Elena Rossi</p>
                  <p className="text-xs text-slate-500">Chefe de Logística, Lugano</p>
                </div>
                <div className="size-2 rounded-full bg-orange-500"></div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Updates & Actions */}
        <div className="space-y-8">
          <section>
            <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-slate-100">Atualizações Recentes</h3>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex gap-4 p-4">
                  <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <span className="material-symbols-outlined text-lg">description</span>
                  </div>
                  <div>
                    <p className="text-sm text-slate-900 dark:text-slate-100">
                      <span className="font-bold">Novo relatório carregado</span> para Auditoria da Loja Basel.
                    </p>
                    <p className="mt-1 text-[10px] font-medium uppercase text-slate-400">há 12 minutos</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4">
                  <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                    <span className="material-symbols-outlined text-lg">comment</span>
                  </div>
                  <div>
                    <p className="text-sm text-slate-900 dark:text-slate-100">
                      <span className="font-bold">Marc Zimmermann</span> deixou um comentário em Revisão da Cadeia de Suprimentos.
                    </p>
                    <p className="mt-1 text-[10px] font-medium uppercase text-slate-400">há 2 horas</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4">
                  <div className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <span className="material-symbols-outlined text-lg">check_circle</span>
                  </div>
                  <div>
                    <p className="text-sm text-slate-900 dark:text-slate-100">
                      <span className="font-bold">Processo #8910</span> marcado como concluído pelo Sistema.
                    </p>
                    <p className="mt-1 text-[10px] font-medium uppercase text-slate-400">Ontem</p>
                  </div>
                </div>
              </div>
              <button className="w-full bg-slate-50 py-3 text-xs font-bold text-slate-500 transition-colors hover:text-primary dark:bg-slate-800/50">
                Ver Log de Atividades Completo
              </button>
            </div>
          </section>

          <section>
            <h3 className="mb-4 text-lg font-bold text-slate-900 dark:text-slate-100">Ações Rápidas</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-primary hover:bg-primary/5 dark:border-slate-800 dark:bg-slate-900">
                <span className="material-symbols-outlined text-primary">add_box</span>
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Nova Tarefa</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-primary hover:bg-primary/5 dark:border-slate-800 dark:bg-slate-900">
                <span className="material-symbols-outlined text-primary">upload_file</span>
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Upload</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-primary hover:bg-primary/5 dark:border-slate-800 dark:bg-slate-900">
                <span className="material-symbols-outlined text-primary">mail</span>
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Email Cliente</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-primary hover:bg-primary/5 dark:border-slate-800 dark:bg-slate-900">
                <span className="material-symbols-outlined text-primary">summarize</span>
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">Exportar PDF</span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
