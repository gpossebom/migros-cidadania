"use client";

import { useState, useEffect } from "react";
import { getClientDashboardData, uploadDocument } from "@/app/actions/client";
import Link from "next/link";

export default function ClientDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);

  useEffect(() => {
    // In a real app, we'd get the ID from the session cookie or a context
    loadData("cli-1");
  }, []);

  async function loadData(clientId: string) {
    setLoading(true);
    const res = await getClientDashboardData(clientId);
    setData(res);
    setLoading(false);
  }

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("persona_id", "cli-1");
    
    const res = await uploadDocument(formData);
    if (res.success) {
      setShowUploadModal(false);
      loadData("cli-1");
    } else {
      alert("Erro ao enviar documento.");
    }
  }

  if (loading) return <div className="p-20 text-center font-bold text-slate-400">Carregando seu dashboard...</div>;

  return (
    <main className="flex-1 overflow-y-auto bg-[#f6f6f8] p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black text-slate-900">Olá, João! 👋</h1>
            <p className="text-slate-500 font-medium">Acompanhe o progresso da sua cidadania em tempo real.</p>
          </div>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            <span className="material-symbols-outlined">upload_file</span>
            Enviar Documento
          </button>
        </header>

        {/* Active Processes Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
             <h2 className="text-xl font-bold text-slate-900">Meus Processos</h2>
             <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{data?.processes?.length || 0} Ativos</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data?.processes?.length === 0 ? (
              <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200 text-slate-400">
                 Nenhum processo ativo no momento.
              </div>
            ) : data?.processes?.map((p: any) => (
              <div key={p.id} className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm hover:border-primary/40 transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">{p.id}</span>
                    <h3 className="text-xl font-bold text-slate-900">{p.type_label}</h3>
                    <p className="text-slate-500 font-medium">{p.country_label}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                    p.status === 'EM_ANDAMENTO' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {p.status}
                  </span>
                </div>

                <div className="space-y-2 mb-8">
                  <div className="flex justify-between items-center text-sm font-bold">
                    <span className="text-slate-500">Etapa: {p.etapa_atual}</span>
                    <span className="text-primary">{p.progresso_percent}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${p.progresso_percent}%` }}></div>
                  </div>
                </div>

                <Link href={`/dashboard/cliente/processos/${p.id}`} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all">
                  Ver Timeline Completa
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Updates */}
          <section className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">notifications</span>
              Últimas Atualizações
            </h2>
            <div className="space-y-8">
              {data?.recentUpdates?.length === 0 ? (
                <p className="text-slate-400 text-center py-8">Nenhuma atualização recente.</p>
              ) : data?.recentUpdates?.map((update: any) => (
                <div key={update.id} className="relative flex items-start gap-4">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{update.title}</h4>
                    <p className="text-slate-500 text-sm mb-1">{update.description}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{new Date(update.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Pending Docs & Actions */}
          <section className="space-y-6">
            <div className="bg-amber-50 rounded-3xl border border-amber-200 p-8">
              <h3 className="text-amber-800 font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined">warning</span>
                Pendências
              </h3>
              {data?.pendingDocs?.length === 0 ? (
                <p className="text-amber-700/60 text-sm font-medium">Tudo certo por aqui! Sem pendências no momento.</p>
              ) : (
                <div className="space-y-4">
                   {data.pendingDocs.map((doc: any) => (
                      <div key={doc.id} className="p-3 bg-white/50 rounded-xl border border-amber-200">
                         <p className="text-xs font-bold text-amber-900 mb-1">{doc.doc_type_label}</p>
                         <p className="text-[10px] text-amber-700">{doc.observacoes || 'Aguardando correção.'}</p>
                      </div>
                   ))}
                </div>
              )}
            </div>

            <div className="bg-slate-900 rounded-3xl p-8 text-white">
              <h3 className="font-bold mb-4">Central de Ajuda</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">Dúvidas sobre o envio de documentos? Fale com seu consultor.</p>
              <button className="w-full bg-white text-slate-900 py-3 rounded-xl font-bold hover:bg-slate-100 transition-all">Contatar Suporte</button>
            </div>
          </section>
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Enviar Documento</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleUpload} className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Processo</label>
                <select name="proceso_id" required className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary">
                  {data?.processes?.map((p: any) => <option key={p.id} value={p.id}>{p.type_label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Tipo de Documento</label>
                <select name="tipo_doc_id" required className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary">
                  <option value="doc-id">Documento de Identidade</option>
                  <option value="doc-pass">Passaporte</option>
                  <option value="doc-cert">Certidão</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Arquivo (PDF, JPG, PNG)</label>
                <input type="file" name="file" required className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" />
              </div>
              <div className="pt-4 flex gap-4">
                <button type="button" onClick={() => setShowUploadModal(false)} className="flex-1 px-4 py-3 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-primary text-white font-bold hover:bg-primary/90 shadow-lg shadow-primary/20">Enviar Agora</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
