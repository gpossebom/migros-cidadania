"use client";

import { useState, useEffect } from "react";
import { updateClientProfile } from "@/app/actions/client";
import { getClientDetails } from "@/app/actions/professional"; // Reusing this for now

export default function ClientProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadUser("cli-1");
  }, []);

  async function loadUser(id: string) {
    setLoading(true);
    const res = await getClientDetails(id);
    setUser(res?.client);
    setLoading(false);
  }

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    const formData = new FormData(e.currentTarget);
    const res = await updateClientProfile("cli-1", formData);
    if (res.success) {
      alert("Perfil atualizado com sucesso!");
    }
    setSaving(false);
  }

  if (loading) return <div className="p-20 text-center text-slate-400">Carregando...</div>;

  return (
    <div className="p-8 bg-[#f6f6f8] min-h-screen">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 mb-8">Meu Perfil</h1>

        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-8 bg-slate-50 border-b border-slate-100 flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white text-3xl font-black">
              {user?.name?.charAt(0)}
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
              <p className="text-slate-500 font-medium">CPF/Documento: {user?.passport || '-'}</p>
            </div>
          </div>

          <form onSubmit={handleUpdate} className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nome Completo</label>
                <input name="name" defaultValue={user?.name} className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">E-mail (não alterável)</label>
                <input disabled value={user?.email} className="w-full rounded-xl border-slate-200 bg-slate-100 px-4 py-3 text-slate-400 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Telefone</label>
                <input name="phone" defaultValue={user?.phone} className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nacionalidade</label>
                <input disabled value={user?.nationality} className="w-full rounded-xl border-slate-200 bg-slate-100 px-4 py-3 text-slate-400" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Endereço Completo</label>
              <textarea name="address" defaultValue={user?.address} className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3 focus:border-primary focus:ring-primary min-h-[100px]"></textarea>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <button 
                type="submit" 
                disabled={saving}
                className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all flex items-center gap-2"
              >
                {saving ? 'Salvando...' : 'Salvar Alterações'}
                {!saving && <span className="material-symbols-outlined text-sm">save</span>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
