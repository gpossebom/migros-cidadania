export default function ProcessosPage() {
  return (
    <div className="flex w-full flex-col font-sans transition-colors duration-300">
      {/* Header / Navigation */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 bg-white px-10 py-3 dark:border-slate-800 dark:bg-[#101622]">
        <div className="flex items-center gap-4 text-primary">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
            <span className="material-symbols-outlined">account_balance</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
            Migros Profissional
          </h2>
        </div>
        <div className="flex flex-1 items-center justify-end gap-6">
          <div className="flex gap-3">
            <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors hover:bg-primary/10 dark:bg-slate-800 dark:text-slate-300">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-colors hover:bg-primary/10 dark:bg-slate-800 dark:text-slate-300">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
          <div className="flex items-center gap-3 border-l border-slate-200 pl-4 dark:border-slate-800">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold text-slate-900 dark:text-white">Admin Staff</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Consultor Sênior</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div
              className="aspect-square size-10 rounded-full bg-cover bg-center bg-no-repeat ring-2 ring-primary/20"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA50P_P5XqmipuR7td5FxCsg0I2n0GeArHGB8snQv_gxWmyhcnkKXpM1gziVte3pxKEIwMxhzL8HGwvVSCcD8Mo4v94WsDP-WPYz_t2MXQN9n9tixBHWuueSBZWgXBqCtNqs-q2pvmsRg-P0z8G4cLg6JWt3IuCZkOX-xNBQegCnjnzpG_U6T_mnQYIVne6RyRKGZmp_L2rEMsg_BcSRqOJn7FZOixQr3BW4H8WrFIh_aNkUzjnjVQC5LFUyKLsDYYSeAMKYLRUvBI")',
              }}
            ></div>
          </div>
        </div>
      </header>

      <main className="flex flex-1 justify-center py-8">
        <div className="flex max-w-[1200px] flex-1 flex-col px-4 sm:px-10">
          {/* Page Title & Intro */}
          <div className="mb-8 flex flex-col gap-2">
            <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
              Processos Ativos - Profissional
            </h1>
            <p className="text-base font-normal leading-normal text-slate-600 dark:text-slate-400">
              Gerencie e acompanhe o progresso das solicitações de cidadania em tempo real.
            </p>
          </div>

          {/* Stats Dashboard Preview */}
          <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Total de Processos
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">128</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Aguardando Documentos
              </p>
              <p className="mt-1 text-2xl font-bold text-primary">42</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Em Análise Consular
              </p>
              <p className="mt-1 text-2xl font-bold text-amber-500">15</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Finalizados (Mês)
              </p>
              <p className="mt-1 text-2xl font-bold text-emerald-500">24</p>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="flex flex-col gap-4 rounded-t-xl border-x border-t border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-[300px] flex-1">
                <label className="relative flex w-full items-center">
                  <span className="material-symbols-outlined absolute left-3 text-slate-400">search</span>
                  <input
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-slate-900 outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    placeholder="Buscar por nome do cliente ou número do processo..."
                    type="text"
                  />
                </label>
              </div>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary/90">
                  <span className="material-symbols-outlined text-sm">add</span>
                  Novo Processo
                </button>
              </div>
            </div>
            <div className="scrollbar-hide flex flex-wrap gap-2 overflow-x-auto pb-2">
              <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                <span className="material-symbols-outlined text-base">filter_list</span>
                Status: Todos
                <span className="material-symbols-outlined text-base">keyboard_arrow_down</span>
              </button>
              <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                Cidadania: Todas
                <span className="material-symbols-outlined text-base">keyboard_arrow_down</span>
              </button>
              <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                Data: Últimos 30 dias
                <span className="material-symbols-outlined text-base">keyboard_arrow_down</span>
              </button>
              <button className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                Responsável: Todos
                <span className="material-symbols-outlined text-base">keyboard_arrow_down</span>
              </button>
              <div className="mx-1 h-6 w-px bg-slate-200 dark:bg-slate-700"></div>
              <button className="text-xs font-bold text-primary hover:underline">Limpar filtros</button>
            </div>
          </div>

          {/* Data Table */}
          <div className="overflow-hidden rounded-b-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/50">
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Cliente</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Tipo Cidadania</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Status Atual</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Última Atualização</th>
                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">AR</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">Alessandro Rossi</p>
                          <p className="text-xs text-slate-500">ID: #MG-2023-01</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">Italiana</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-amber-400"></div>
                        <span className="text-sm text-slate-700 dark:text-slate-300">Coleta de Documentos</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">12 Out 2023</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 transition-colors hover:text-primary">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-bold text-emerald-500">BS</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">Beatriz Soares</p>
                          <p className="text-xs text-slate-500">ID: #MG-2023-44</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">Portuguesa</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-primary"></div>
                        <span className="text-sm text-slate-700 dark:text-slate-300">Revisão Inicial</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">14 Out 2023</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 transition-colors hover:text-primary">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">CM</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">Carlos Mantilla</p>
                          <p className="text-xs text-slate-500">ID: #MG-2023-12</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-600 dark:bg-red-900/30 dark:text-red-400">Espanhola</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-indigo-500"></div>
                        <span className="text-sm text-slate-700 dark:text-slate-300">Análise Consular</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">10 Out 2023</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 transition-colors hover:text-primary">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-8 items-center justify-center rounded-full bg-amber-500/10 text-xs font-bold text-amber-500">GB</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">Giulia Bianchi</p>
                          <p className="text-xs text-slate-500">ID: #MG-2022-98</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">Italiana</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-emerald-500"></div>
                        <span className="text-sm text-slate-700 dark:text-slate-300">Finalizado</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">05 Out 2023</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 transition-colors hover:text-primary">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </td>
                  </tr>
                  <tr className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex size-8 items-center justify-center rounded-full bg-slate-500/10 text-xs font-bold text-slate-500">RP</div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 dark:text-white">Ricardo Pereira</p>
                          <p className="text-xs text-slate-500">ID: #MG-2023-87</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">Portuguesa</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-slate-400"></div>
                        <span className="text-sm text-slate-700 dark:text-slate-300">Aguardando Cliente</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">15 Out 2023</td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 transition-colors hover:text-primary">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-700 dark:bg-slate-900/50">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Mostrando 1 a 5 de 128 processos</p>
              <div className="flex gap-2">
                <button
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                  disabled
                >
                  Anterior
                </button>
                <button className="rounded-lg bg-primary px-3 py-1 text-sm font-bold text-white transition-colors hover:bg-primary/90">
                  1
                </button>
                <button className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                  2
                </button>
                <button className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                  Próximo
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white px-10 py-6 dark:border-slate-800 dark:bg-[#101622]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-xs text-slate-500 dark:text-slate-400">© 2023 Migros Cidadania. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-xs font-bold text-slate-600 dark:text-slate-400">
            <a className="hover:text-primary" href="#">Termos</a>
            <a className="hover:text-primary" href="#">Privacidade</a>
            <a className="hover:text-primary" href="#">Suporte Técnico</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
