import { getAdminStats } from "@/app/actions/admin";

export default async function AdminDashboardPage() {
  const stats = await getAdminStats();

  const cards = [
    { title: "Total de Clientes", value: stats.totalClientes, icon: "groups", trend: "+12%", color: "text-blue-600" },
    { title: "Processos Ativos", value: stats.totalProcessos, icon: "analytics", trend: "+5%", color: "text-emerald-600" },
    { title: "Usuários do Sistema", value: stats.totalUsuarios, icon: "person", trend: "0%", color: "text-purple-600" },
    { title: "Docs Pendentes", value: "24", icon: "description", trend: "-8%", color: "text-amber-600" },
  ];
  return (
    <main className="flex-1 overflow-y-auto bg-[#f6f6f8]">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/80 px-8 py-4 backdrop-blur-md">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Visão Geral Operacional</h1>
          <p className="text-sm text-slate-500">Métricas de desempenho em tempo real e carga profissional</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input
              className="w-64 rounded-lg border-none bg-slate-100 py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary"
              placeholder="Buscar dados..."
              type="text"
            />
          </div>
          <button className="flex size-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600 transition-all hover:bg-primary hover:text-white">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      <div className="space-y-8 p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {cards.map((card, index) => (
            <div key={index} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <span className={`material-symbols-outlined rounded-lg bg-primary/10 p-2 ${card.color}`}>{card.icon}</span>
                <span className={`flex items-center gap-1 text-xs font-bold ${card.trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                  <span className="material-symbols-outlined text-sm">{card.trend.startsWith('+') ? 'trending_up' : 'trending_down'}</span> {card.trend}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-500">{card.title}</p>
              <p className="mt-1 text-3xl font-black text-slate-900">{card.value}</p>
            </div>
          ))}
        </div>

        {/* Professionals Table Section */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
            <h3 className="text-lg font-bold text-slate-900">Distribuição de Carga Profissional</h3>
            <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-primary/90">
              <span className="material-symbols-outlined text-sm">download</span> Exportar Relatório
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Profissional</th>
                  <th className="px-6 py-4 font-semibold">Especialidade</th>
                  <th className="px-6 py-4 font-semibold">Casos Ativos</th>
                  <th className="px-6 py-4 font-semibold">Carga de Capacidade</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="transition-colors hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-primary/20 font-bold text-primary">SC</div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Sarah Connor</p>
                        <p className="text-xs text-slate-500">ID: #PRF-9021</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">Relações com Clientes</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">24</td>
                  <td className="px-6 py-4">
                    <div className="w-32">
                      <div className="mb-1 flex items-center justify-between text-[10px] text-slate-900">
                        <span>85%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-rose-500" style={{ width: "85%" }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[10px] font-bold text-rose-600">NO LIMITE</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="rounded-lg p-2 transition-colors hover:bg-slate-200">
                      <span className="material-symbols-outlined text-slate-400">more_vert</span>
                    </button>
                  </td>
                </tr>
                {/* Outras linhas mockadas do Stitch para manter o design base */}
                <tr className="transition-colors hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-emerald-500/20 font-bold text-emerald-600">JW</div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">John Wick</p>
                        <p className="text-xs text-slate-500">ID: #PRF-4432</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">Gestão de Logística</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">12</td>
                  <td className="px-6 py-4">
                    <div className="w-32">
                      <div className="mb-1 flex items-center justify-between text-[10px] text-slate-900">
                        <span>40%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: "40%" }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-600">DISPONÍVEL</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="rounded-lg p-2 transition-colors hover:bg-slate-200">
                      <span className="material-symbols-outlined text-slate-400">more_vert</span>
                    </button>
                  </td>
                </tr>
                <tr className="transition-colors hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-full bg-amber-500/20 font-bold text-amber-600">ER</div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Ellen Ripley</p>
                        <p className="text-xs text-slate-500">ID: #PRF-1109</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900">Auditoria de Inventário</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">18</td>
                  <td className="px-6 py-4">
                    <div className="w-32">
                      <div className="mb-1 flex items-center justify-between text-[10px] text-slate-900">
                        <span>65%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-amber-500" style={{ width: "65%" }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-600">EQUILIBRADO</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="rounded-lg p-2 transition-colors hover:bg-slate-200">
                      <span className="material-symbols-outlined text-slate-400">more_vert</span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
            <p className="text-xs font-medium text-slate-500">Mostrando 3 de 124 profissionais</p>
            <div className="flex gap-2">
              <button className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-bold text-slate-900 hover:bg-slate-50">Anterior</button>
              <button className="rounded-lg bg-primary px-3 py-1 text-xs font-bold text-white">Próximo</button>
            </div>
          </div>
        </div>

        {/* Secondary Grid */}
        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h4 className="mb-4 font-bold text-slate-900">Alertas do Sistema</h4>
            <div className="space-y-4">
              <div className="flex gap-3 rounded-lg border border-rose-100 bg-rose-50 p-3">
                <span className="material-symbols-outlined text-rose-500">warning</span>
                <div>
                  <p className="text-sm font-bold text-rose-900">Alta carga na Região de Genebra</p>
                  <p className="text-xs text-rose-700">Processos ativos excederam o limite em 15% no setor B4.</p>
                </div>
              </div>
              <div className="flex gap-3 rounded-lg border border-blue-100 bg-blue-50 p-3">
                <span className="material-symbols-outlined text-blue-500">info</span>
                <div>
                  <p className="text-sm font-bold text-blue-900">Manutenção agendada</p>
                  <p className="text-xs text-blue-700">Otimização de banco de dados agendada para 02:00 AM UTC.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h4 className="mb-4 font-bold text-slate-900">Ações Rápidas</h4>
            <div className="grid grid-cols-2 gap-3">
              <button className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 p-4 transition-all hover:border-primary hover:bg-primary/5">
                <span className="material-symbols-outlined mb-2 text-slate-400 group-hover:text-primary">person_add</span>
                <span className="text-xs font-bold text-slate-900">Adicionar Profissional</span>
              </button>
              <button className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 p-4 transition-all hover:border-primary hover:bg-primary/5">
                <span className="material-symbols-outlined mb-2 text-slate-400 group-hover:text-primary">assignment_add</span>
                <span className="text-xs font-bold text-slate-900">Novo Processo</span>
              </button>
              <button className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 p-4 transition-all hover:border-primary hover:bg-primary/5">
                <span className="material-symbols-outlined mb-2 text-slate-400 group-hover:text-primary">description</span>
                <span className="text-xs font-bold text-slate-900">Logs de Auditoria</span>
              </button>
              <button className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 p-4 transition-all hover:border-primary hover:bg-primary/5">
                <span className="material-symbols-outlined mb-2 text-slate-400 group-hover:text-primary">support_agent</span>
                <span className="text-xs font-bold text-slate-900">Suporte</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
