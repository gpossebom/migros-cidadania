"use server";

import { getRequestContext } from "@cloudflare/next-on-pages";
import { redirect } from "next/navigation";

export async function listClients() {
  try {
    const { env } = getRequestContext();
    const db = env.DB;
    const result = await db.prepare("SELECT * FROM users WHERE role = 'CLIENTE' ORDER BY created_at DESC").all();
    return result.results;
  } catch (error) {
    console.error("Error listing clients:", error);
    return [];
  }
}

export async function getClientDetails(clientId: string) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;
    
    const client = await db.prepare("SELECT * FROM users WHERE id = ?").bind(clientId).first();
    const family = await db.prepare("SELECT * FROM family_members WHERE client_id = ?").bind(clientId).all();
    const processes = await db.prepare("SELECT * FROM processos WHERE cliente_id = ?").bind(clientId).all();

    return {
      client,
      family: family.results,
      processes: processes.results
    };
  } catch (error) {
    console.error("Error getting client details:", error);
    return null;
  }
}

export async function createProcess(formData: FormData) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;

    const cliente_id = formData.get("cliente_id") as string;
    const pais_id = formData.get("pais_id") as string;
    const tipo_id = formData.get("tipo_id") as string;
    const responsavel_id = formData.get("responsavel_id") as string;
    
    const id = `proc-${Math.random().toString(36).substring(2, 7)}`;

    await db.prepare(`
      INSERT INTO processos (id, cliente_id, profissional_id, pais_id, tipo_id, status, etapa_atual)
      VALUES (?, ?, ?, ?, ?, 'EM_ANDAMENTO', 'Triagem Inicial')
    `)
    .bind(id, cliente_id, responsavel_id, pais_id, tipo_id)
    .run();

    // Create a timeline event
    const eventId = `ev-${Math.random().toString(36).substring(2, 7)}`;
    await db.prepare(`
        INSERT INTO timeline_events (id, processo_id, usuario_id, event_type, title, description)
        VALUES (?, ?, ?, 'STATUS_CHANGE', 'Processo Criado', 'Novo processo iniciado pela equipe profissional.')
    `)
    .bind(eventId, id, responsavel_id)
    .run();

    return { success: true, id };
  } catch (error) {
    console.error("Error creating process:", error);
    return { success: false, error: String(error) };
  }
}

export async function addFamilyMember(formData: FormData) {
    try {
      const { env } = getRequestContext();
      const db = env.DB;
  
      const client_id = formData.get("client_id") as string;
      const name = formData.get("name") as string;
      const relationship = formData.get("relationship") as string;
      const birth_date = formData.get("birth_date") as string;
      
      const id = `fam-${Math.random().toString(36).substring(2, 7)}`;
  
      await db.prepare(`
        INSERT INTO family_members (id, client_id, name, relationship, birth_date)
        VALUES (?, ?, ?, ?, ?)
      `)
      .bind(id, client_id, name, relationship, birth_date)
      .run();
  
      return { success: true };
    } catch (error) {
      console.error("Error adding family member:", error);
      return { success: false };
    }
  }

export async function getProcessDetails(processId: string) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;
    
    const process = await db.prepare(`
      SELECT p.*, c.name as client_name, c.email as client_email, 
             a1.label as country_label, a2.label as type_label
      FROM processos p
      JOIN users c ON p.cliente_id = c.id
      JOIN auxiliary_data a1 ON p.pais_id = a1.id
      JOIN auxiliary_data a2 ON p.tipo_id = a2.id
      WHERE p.id = ?
    `).bind(processId).first();

    const timeline = await db.prepare("SELECT * FROM timeline_events WHERE processo_id = ? ORDER BY created_at DESC").bind(processId).all();
    const documents = await db.prepare("SELECT * FROM documentos WHERE processo_id = ? ORDER BY uploaded_at DESC").bind(processId).all();
    const tasks = await db.prepare("SELECT * FROM tasks WHERE processo_id = ? ORDER BY created_at DESC").bind(processId).all();
    const comments = await db.prepare("SELECT * FROM comments WHERE processo_id = ? ORDER BY created_at DESC").bind(processId).all();

    return {
      process,
      timeline: timeline.results,
      documents: documents.results,
      tasks: tasks.results,
      comments: comments.results
    };
  } catch (error) {
    console.error("Error getting process details:", error);
    return null;
  }
}

export async function updateProcessStep(processId: string, newStep: string, userId: string) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;

    await db.prepare("UPDATE processos SET etapa_atual = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
      .bind(newStep, processId)
      .run();

    const eventId = `ev-${Math.random().toString(36).substring(2, 7)}`;
    await db.prepare(`
      INSERT INTO timeline_events (id, processo_id, usuario_id, event_type, title, description)
      VALUES (?, ?, ?, 'STEP_ADVANCE', 'Etapa Alterada', ?)
    `)
    .bind(eventId, processId, userId, `Processo movido para a etapa: ${newStep}`)
    .run();

    return { success: true };
  } catch (error) {
    console.error("Error updating process step:", error);
    return { success: false };
  }
}

export async function addComment(formData: FormData) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;

    const processo_id = formData.get("processo_id") as string;
    const usuario_id = formData.get("usuario_id") as string;
    const content = formData.get("content") as string;
    const is_internal = formData.get("is_internal") === "true" ? 1 : 0;
    
    const id = `cmt-${Math.random().toString(36).substring(2, 7)}`;

    await db.prepare("INSERT INTO comments (id, processo_id, usuario_id, content, is_internal) VALUES (?, ?, ?, ?, ?)")
      .bind(id, processo_id, usuario_id, content, is_internal)
      .run();

    return { success: true };
  } catch (error) {
    console.error("Error adding comment:", error);
    return { success: false };
  }
}
