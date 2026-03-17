"use client";

import { useState, useEffect, use } from "react";
import { getClientDetails, addFamilyMember, createProcess } from "@/app/actions/professional";
import { listAuxiliaryData } from "@/app/actions/admin";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [countries, setCountries] = useState<any[]>([]);
  const [processTypes, setProcessTypes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFamilyModal, setShowFamilyModal] = useState(false);
  const [showProcessModal, setShowProcessModal] = useState(false);

  useEffect(() => {
    loadData();
    loadAuxData();
  }, [id]);

  async function loadData() {
    setLoading(true);
    const res = await getClientDetails(id);
    setData(res);
    setLoading(false);
  }

  async function loadAuxData() {
    const [c, t] = await Promise.all([
      listAuxiliaryData('PAIS'),
      listAuxiliaryData('TIPO_PROCESSO')
    ]);
    setCountries(c);
    setProcessTypes(t);
  }

  async function handleAddFamily(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("client_id", id);
    const res = await addFamilyMember(formData);
    if (res.success) {
      setShowFamilyModal(false);
      loadData();
    }
  }

  async function handleCreateProcess(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("cliente_id", id);
    formData.append("responsavel_id", "pro-1"); // Mocking logged-in pro
    const res = await createProcess(formData);
    if (res.success) {
      setShowProcessModal(false);
      router.push(`/dashboard/profissional/processos/${res.id}`);
    }
  }

  if (loading) return <div className="p-20 text-center font-bold text-slate-400">Carregando detalhes...</div>;
  if (!data?.client) return <div className="p-20 text-center font-bold text-rose-500">Cliente não encontrado.</div>;

  return (
    <div className="p-8 bg-[#f6f6f8] min-h-screen">
      <div className="mb-8 flex items-center gap-4">
        <Link href="/dashboard/profissional/clientes" className="bg-white p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-primary transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{data.client.name}</h1>
          <p className="text-slate-500">Ficha completa do cliente e gestão de processos.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Info Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">person</span>
              Dados Pessoais
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">E-mail</label>
                <p className="font-medium text-slate-900">{data.client.email}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Telefone</label>
                <p className="font-medium text-slate-900">{data.client.phone || '-'}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Nacionalidade</label>
                <p className="font-medium text-slate-900">{data.client.nationality || '-'}</p>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase">Status</label>
                <p className="mt-1">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    data.client.status === 'ATIVO' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {data.client.status}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">family_history</span>
                Grupo Familiar
              </h3>
              <button 
                onClick={() => setShowFamilyModal(true)}
                className="text-primary hover:bg-primary/10 p-1 rounded-lg transition-colors"
                title="Adicionar Familiar"
              >
                <span className="material-symbols-outlined">add</span>
              </button>
            </div>
            
            {data.family.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-4">Nenhum familiar vinculado.</p>
            ) : (
              <div className="space-y-3">
                {data.family.map((f: any) => (
                  <div key={f.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="font-bold text-slate-800 text-sm">{f.name}</p>
                    <p className="text-xs text-slate-500">{f.relationship}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Processes List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">description</span>
                Processos Vinculados
              </h3>
              <button 
                onClick={() => setShowProcessModal(true)}
                className="bg-primary text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/90 transition-colors text-sm"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                Novo Processo
              </button>
            </div>

            {data.processes.length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-2xl">
                <span className="material-symbols-outlined text-4xl text-slate-200 mb-2">assignment</span>
                <p className="text-slate-400">Nenhum processo iniciado para este cliente.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {data.processes.map((p: any) => (
                  <Link 
                    key={p.id} 
                    href={`/dashboard/profissional/processos/${p.id}`}
                    className="block p-4 rounded-xl border border-slate-200 hover:border-primary/40 hover:bg-slate-50 transition-all group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{p.id}</span>
                        <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-black uppercase">
                          {p.status}
                        </span>
                      </div>
                      <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">chevron_right</span>
                    </div>
                    <p className="font-bold text-slate-900 group-hover:text-primary transition-colors">Etapa Atual: {p.etapa_atual}</p>
                    <div className="mt-4 flex items-center gap-4">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${p.progresso_percent}%` }}></div>
                      </div>
                      <span className="text-xs font-bold text-slate-500">{p.progresso_percent}%</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Family Modal */}
      {showFamilyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Vincular Familiar</h3>
              <button onClick={() => setShowFamilyModal(false)} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleAddFamily} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nome do Familiar</label>
                <input name="name" required className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Parentesco</label>
                <select name="relationship" className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary">
                  <option value="Cônjuge">Cônjuge</option>
                  <option value="Filho(a)">Filho(a)</option>
                  <option value="Pai/Mãe">Pai/Mãe</option>
                  <option value="Irmão(ã)">Irmão(ã)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Data de Nascimento</label>
                <input name="birth_date" type="date" className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary" />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowFamilyModal(false)} className="flex-1 px-4 py-2 rounded-lg border border-slate-200 font-bold text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="flex-1 px-4 py-2 rounded-lg bg-primary text-white font-bold hover:bg-primary/90">Vincular</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Process Modal */}
      {showProcessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Abrir Novo Processo</h3>
              <button onClick={() => setShowProcessModal(false)} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateProcess} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">País</label>
                <select name="pais_id" required className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary">
                  {countries.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Tipo de Processo</label>
                <select name="tipo_id" required className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary">
                  {processTypes.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowProcessModal(false)} className="flex-1 px-4 py-2 rounded-lg border border-slate-200 font-bold text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="flex-1 px-4 py-2 rounded-lg bg-primary text-white font-bold hover:bg-primary/90">Iniciar Processo</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
