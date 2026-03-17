"use client";

import { useState, useEffect, use } from "react";
import { getProcessDetails, updateProcessStep, addComment } from "@/app/actions/professional";
import Link from "next/link";

export default function ProcessDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    loadData();
  }, [id]);

  async function loadData() {
    setLoading(true);
    const res = await getProcessDetails(id);
    setData(res);
    setLoading(false);
  }

  async function handleStepUpdate(step: string) {
    const res = await updateProcessStep(id, step, "pro-1");
    if (res.success) loadData();
  }

  async function handleAddComment(e: React.FormEvent) {
    e.preventDefault();
    if (!newComment) return;
    const formData = new FormData();
    formData.append("processo_id", id);
    formData.append("usuario_id", "pro-1");
    formData.append("content", newComment);
    formData.append("is_internal", "true");
    
    const res = await addComment(formData);
    if (res.success) {
      setNewComment("");
      loadData();
    }
  }

  if (loading) return <div className="p-20 text-center font-bold text-slate-400">Carregando processo...</div>;
  if (!data?.process) return <div className="p-20 text-center font-bold text-rose-500">Processo não encontrado.</div>;

  return (
    <div className="p-8 bg-[#f6f6f8] min-h-screen">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={`/dashboard/profissional/clientes/${data.process.cliente_id}`} className="bg-white p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{data.process.id}</span>
              <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-black uppercase">
                {data.process.status}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">{data.process.type_label} - {data.process.country_label}</h1>
            <p className="text-slate-500">Cliente: <span className="font-bold text-slate-700">{data.process.client_name}</span></p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select 
            className="rounded-lg border-slate-200 font-bold text-sm focus:ring-primary h-10"
            value={data.process.etapa_atual}
            onChange={(e) => handleStepUpdate(e.target.value)}
          >
            <option value="Triagem Inicial">Triagem Inicial</option>
            <option value="Análise Documental">Análise Documental</option>
            <option value="Preparação">Preparação</option>
            <option value="Protocolado">Protocolado</option>
            <option value="Em Acompanhamento">Em Acompanhamento</option>
            <option value="Concluído">Concluído</option>
          </select>
          <button className="bg-emerald-500 text-white px-4 h-10 rounded-lg font-bold flex items-center gap-2 hover:bg-emerald-600 transition-colors shadow-sm">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            Concluir Etapa
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          {/* Tabs Nav */}
          <div className="flex gap-1 bg-white p-1 rounded-xl border border-slate-200 w-fit shadow-sm">
            {['overview', 'documents', 'tasks', 'comments'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${
                  activeTab === tab ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {tab === 'overview' ? 'Visão Geral' : 
                 tab === 'documents' ? 'Documentos' : 
                 tab === 'tasks' ? 'Tarefas' : 'Comentários'}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <section>
                  <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">timeline</span>
                    Timeline do Processo
                  </h3>
                  <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-slate-200 before:via-slate-200 before:to-transparent">
                    {data.timeline.map((event: any, i: number) => (
                      <div key={event.id} className="relative flex items-start gap-6 group">
                        <div className={`mt-1.5 w-10 h-10 rounded-full flex items-center justify-center ring-4 ring-white shadow-sm z-10 transition-colors ${
                          event.event_type === 'STATUS_CHANGE' ? 'bg-blue-500 text-white' : 
                          event.event_type === 'DOC_UPLOAD' ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                          <span className="material-symbols-outlined text-xl">
                            {event.event_type === 'STATUS_CHANGE' ? 'rebase_edit' : 
                             event.event_type === 'DOC_UPLOAD' ? 'upload_file' : 
                             event.event_type === 'STEP_ADVANCE' ? 'forward' : 'info'}
                          </span>
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-sm">{event.title}</p>
                          <p className="text-sm text-slate-500 mb-1">{event.description}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{new Date(event.created_at).toLocaleString('pt-BR')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">analytics</span>
                    Estatísticas e Prazos
                  </h3>
                  <div className="space-y-6">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <p className="text-xs font-bold text-slate-400 uppercase mb-2">Progresso do Processo</p>
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-3 bg-white rounded-full border border-slate-200 overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${data.process.progresso_percent}%` }}></div>
                        </div>
                        <span className="text-lg font-black text-slate-900">{data.process.progresso_percent}%</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Início</p>
                        <p className="font-bold">{new Date(data.process.data_abertura).toLocaleDateString()}</p>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-xs font-bold text-slate-400 uppercase mb-1">Previsão</p>
                        <p className="font-bold text-amber-600">{data.process.previsao_conclusao ? new Date(data.process.previsao_conclusao).toLocaleDateString() : 'A definir'}</p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'documents' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-900">Documentos do Processo</h3>
                  <button className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/20 transition-colors text-sm">
                    <span className="material-symbols-outlined text-sm">upload</span>
                    Subir Documento
                  </button>
                </div>
                {data.documents.length === 0 ? (
                  <p className="text-center py-20 text-slate-400 font-medium">Nenhum documento enviado.</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {data.documents.map((doc: any) => (
                      <div key={doc.id} className="py-4 flex items-center justify-between group">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                            <span className="material-symbols-outlined">description</span>
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{doc.nome_arquivo}</p>
                            <p className="text-xs text-slate-500 uppercase font-bold">{doc.origem} • {new Date(doc.uploaded_at).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase ${
                            doc.status === 'APROVADO' ? 'bg-emerald-100 text-emerald-700' : 
                            doc.status === 'REPROVADO' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {doc.status}
                          </span>
                          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                            <span className="material-symbols-outlined">download</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'comments' && (
              <div className="max-w-3xl mx-auto">
                <form onSubmit={handleAddComment} className="mb-8">
                  <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                    <textarea 
                      className="w-full bg-transparent border-none focus:ring-0 text-slate-900 placeholder:text-slate-400 resize-none min-h-[100px]"
                      placeholder="Adicione um comentário interno..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                    ></textarea>
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-200">
                      <span className="text-[10px] font-black text-rose-500 uppercase tracking-tighter self-center ml-2">Apenas Equipe MIGROS</span>
                      <button className="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
                        Postar
                        <span className="material-symbols-outlined text-sm">send</span>
                      </button>
                    </div>
                  </div>
                </form>

                <div className="space-y-6">
                  {data.comments.length === 0 ? (
                    <p className="text-center py-20 text-slate-400 font-medium">Sem comentários até o momento.</p>
                  ) : (
                    data.comments.map((cmt: any) => (
                      <div key={cmt.id} className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-500 shrink-0 capitalize">
                          {cmt.usuario_id.charAt(0)}
                        </div>
                        <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                          <div className="flex justify-between items-center mb-2">
                             <p className="text-xs font-bold text-slate-900 uppercase tracking-wide">Equipe Migros</p>
                             <p className="text-[10px] font-bold text-slate-400">{new Date(cmt.created_at).toLocaleString('pt-BR')}</p>
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed">{cmt.content}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
             <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">checklist</span>
                Checklist Obrigatório
             </h3>
             <div className="space-y-4">
                {[
                  { label: "Documento de Identidade", status: "PENDENTE" },
                  { label: "Certidão de Nascimento", status: "EM_ANALISE" },
                  { label: "Passaporte Digitalizado", status: "APROVADO" },
                  { label: "Comprovante de Endereço", status: "PENDENTE" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                      item.status === 'APROVADO' ? 'bg-emerald-500 border-emerald-500 text-white' : 
                      item.status === 'EM_ANALISE' ? 'bg-amber-100 border-amber-300 text-amber-600' : 'bg-white border-slate-300'
                    }`}>
                      {item.status === 'APROVADO' && <span className="material-symbols-outlined text-[12px] font-black">check</span>}
                      {item.status === 'EM_ANALISE' && <span className="material-symbols-outlined text-[12px] font-black">schedule</span>}
                    </div>
                    <span className={`text-sm font-medium transition-colors ${item.status === 'APROVADO' ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
