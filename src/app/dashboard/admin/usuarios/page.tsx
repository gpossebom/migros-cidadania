"use client";

import { useState, useEffect } from "react";
import { listUsers, toggleUserStatus, createUser } from "@/app/actions/admin";

export default function UsuariosPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);
    const data = await listUsers();
    setUsers(data);
    setLoading(false);
  }

  async function handleToggleStatus(userId: string, currentStatus: string) {
    const res = await toggleUserStatus(userId, currentStatus);
    if (res.success) loadUsers();
  }

  async function handleCreateUser(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const res = await createUser(formData);
    if (res.success) {
      setShowModal(false);
      loadUsers();
    } else {
      alert("Erro ao criar usuário: " + res.error);
    }
  }

  return (
    <div className="p-8 bg-[#f6f6f8] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestão de Usuários</h1>
          <p className="text-slate-500">Administre o acesso dos membros da equipe e parceiros.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-primary/90 transition-colors"
        >
          <span className="material-symbols-outlined">person_add</span>
          Novo Usuário
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Nome / E-mail</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Perfil</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">Carregando usuários...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">Nenhum usuário encontrado.</td></tr>
            ) : users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold text-slate-900">{user.name}</p>
                  <p className="text-sm text-slate-500">{user.email}</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${
                    user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    user.status === 'ATIVO' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'ATIVO' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleToggleStatus(user.id, user.status)}
                    className="text-slate-400 hover:text-primary transition-colors p-2"
                    title={user.status === 'ATIVO' ? 'Desativar' : 'Ativar'}
                  >
                    <span className="material-symbols-outlined">
                      {user.status === 'ATIVO' ? 'person_off' : 'person_check'}
                    </span>
                  </button>
                  <button className="text-slate-400 hover:text-slate-900 transition-colors p-2">
                    <span className="material-symbols-outlined text-xl">edit</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold">Novo Usuário Interno</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleCreateUser} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nome Completo</label>
                <input name="name" required className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary" placeholder="Ex: Maria Souza" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">E-mail</label>
                <input name="email" type="email" required className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary" placeholder="maria@migros.com" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Perfil de Acesso</label>
                <select name="role" className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2 focus:border-primary focus:ring-primary">
                  <option value="PROFISSIONAL">Profissional</option>
                  <option value="ADMIN">Administrador</option>
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 rounded-lg border border-slate-200 font-bold text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="flex-1 px-4 py-2 rounded-lg bg-primary text-white font-bold hover:bg-primary/90">Criar Usuário</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
