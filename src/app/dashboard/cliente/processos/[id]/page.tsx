"use client";

import { useState, useEffect, use } from "react";
import { getProcessDetails } from "@/app/actions/professional"; // Reusing this as it returns common process info
import Link from "next/link";

export default function ClientProcessDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [id]);

  async function loadData() {
    setLoading(true);
    const res = await getProcessDetails(id);
    setData(res);
    setLoading(false);
  }

  if (loading) return <div className="p-20 text-center font-bold text-slate-400">Carregando processo...</div>;
  if (!data?.process) return <div className="p-20 text-center font-bold text-rose-500">Processo não encontrado.</div>;

  return (
    <div className="p-8 bg-[#f6f6f8] min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/dashboard/cliente" className="bg-white p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-primary transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </Link>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">{data.process.id}</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase">
                {data.process.status}
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">{data.process.type_label}</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content: Timeline */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-8 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">history</span>
                Linha do Tempo
              </h2>
              
              <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-100">
                {data.timeline.filter((e: any) => e.visivel_cliente === 1).map((event: any) => (
                  <div key={event.id} className="relative flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-white border-4 border-slate-50 ring-2 ring-primary/20 flex items-center justify-center text-primary z-10 shrink-0">
                      <span className="material-symbols-outlined text-lg">
                        {event.event_type === 'STATUS_CHANGE' ? 'verified' : 
                         event.event_type === 'DOC_UPLOAD' ? 'upload' : 'info'}
                      </span>
                    </div>
                    <div className="pt-2">
                      <h4 className="font-bold text-slate-900 text-sm">{event.title}</h4>
                      <p className="text-slate-500 text-sm mb-1">{event.description}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">{new Date(event.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Details & Help */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
              <h3 className="font-bold text-slate-900 mb-6">Resumo</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">País</p>
                  <p className="font-bold text-slate-900">{data.process.country_label}</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase">Etapa Atual</p>
                  <p className="font-bold text-primary">{data.process.etapa_atual}</p>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-2">Progresso</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${data.process.progresso_percent}%` }}></div>
                    </div>
                    <span className="text-sm font-black text-slate-900">{data.process.progresso_percent}%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl p-8 text-white">
              <h3 className="font-bold mb-4">Apoio Profissional</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Cada etapa do seu processo é validada por nossa equipe técnica especializada.
              </p>
              <div className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/10">
                 <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center font-bold">SJ</div>
                 <div>
                    <p className="text-xs font-bold">Sarah Jenkins</p>
                    <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Sua Responsável</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
