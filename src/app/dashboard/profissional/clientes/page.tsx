"use client";

import { useState, useEffect } from "react";
import { listClients } from "@/app/actions/professional";
import Link from "next/link";

export default function ProfessionalClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadClients();
  }, []);

  async function loadClients() {
    setLoading(true);
    const data = await listClients();
    setClients(data);
    setLoading(false);
  }

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-[#f6f6f8] min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Meus Clientes</h1>
          <p className="text-slate-500">Gerencie os clientes sob sua responsabilidade.</p>
        </div>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            type="text"
            placeholder="Buscar por nome ou e-mail..."
            className="pl-10 pr-4 py-2 rounded-lg border-slate-200 w-80 focus:ring-primary focus:border-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-20 text-center text-slate-400 font-medium">Carregando clientes...</div>
        ) : filteredClients.length === 0 ? (
          <div className="col-span-full py-20 text-center text-slate-400 font-medium">Nenhum cliente encontrado.</div>
        ) : filteredClients.map(client => (
          <Link 
            key={client.id} 
            href={`/dashboard/profissional/clientes/${client.id}`}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl uppercase">
                {client.name.charAt(0)}
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                client.status === 'ATIVO' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {client.status}
              </span>
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{client.name}</h3>
            <p className="text-sm text-slate-500 mb-4">{client.email}</p>
            
            <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
              <span className="text-xs text-slate-400">Entrou em: {new Date(client.created_at).toLocaleDateString()}</span>
              <span className="material-symbols-outlined text-slate-300 group-hover:text-primary group-hover:translate-x-1 transition-all">arrow_forward</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
