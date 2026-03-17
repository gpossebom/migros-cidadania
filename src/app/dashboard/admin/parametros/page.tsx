"use client";

import { useState, useEffect } from "react";
import { getRequestContext } from "@cloudflare/next-on-pages"; // Note: This is usually for server-side, but I'll use a server action instead

// I'll need to add these actions to admin.ts
import { listAuxiliaryData, createAuxiliaryData, toggleAuxiliaryStatus } from "@/app/actions/admin";

const CATEGORIES = [
  { id: 'PAIS', label: 'Países' },
  { id: 'TIPO_PROCESSO', label: 'Tipos de Processo' },
  { id: 'TIPO_DOCUMENTO', label: 'Tipos de Documento' },
  { id: 'STATUS_PROCESSO', label: 'Status de Processo' },
  { id: 'SETOR', label: 'Setores Internos' },
];

export default function ParametrizaçãoPage() {
  const [activeCategory, setActiveCategory] = useState('PAIS');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadItems();
  }, [activeCategory]);

  async function loadItems() {
    setLoading(true);
    const data = await listAuxiliaryData(activeCategory);
    setItems(data);
    setLoading(false);
  }

  async function handleToggle(id: string, current: number) {
    await toggleAuxiliaryStatus(id, current);
    loadItems();
  }

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append('category', activeCategory);
    const res = await createAuxiliaryData(formData);
    if (res.success) {
      setShowModal(false);
      loadItems();
    }
  }

  return (
    <div className="p-8 bg-[#f6f6f8] min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Cadastros Auxiliares</h1>
        <p className="text-slate-500">Configure os parâmetros básicos do sistema.</p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar categories */}
        <div className="w-64 space-y-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all ${
                activeCategory === cat.id 
                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Content table */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-bold text-lg text-slate-900">
              {CATEGORIES.find(c => c.id === activeCategory)?.label}
            </h2>
            <button 
              onClick={() => setShowModal(true)}
              className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/20 transition-colors text-sm"
            >
              <span className="material-symbols-outlined text-sm">add</span>
              Novo Item
            </button>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Nome / Rótulo</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Valor/Código</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">Carregando...</td></tr>
              ) : items.length === 0 ? (
                <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">Nenhum item cadastrado.</td></tr>
              ) : items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900">{item.label}</td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-mono">{item.value || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      item.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {item.is_active ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleToggle(item.id, item.is_active)}
                      className="text-slate-400 hover:text-primary transition-colors p-2"
                    >
                      <span className="material-symbols-outlined">
                        {item.is_active ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Adicionar {CATEGORIES.find(c => c.id === activeCategory)?.label}</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nome / Rótulo</label>
                <input name="label" required className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary" placeholder="Ex: Itália" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Valor / Código (opcional)</label>
                <input name="value" className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary" placeholder="Ex: IT" />
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 rounded-lg border border-slate-200 font-bold text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="flex-1 px-4 py-2 rounded-lg bg-primary text-white font-bold hover:bg-primary/90">Salvar Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
