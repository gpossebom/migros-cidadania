"use server";

import { getRequestContext } from "@cloudflare/next-on-pages";
import { revalidatePath } from "next/cache";

export async function getClientDashboardData(clientId: string) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;

    const processes = await db.prepare(`
      SELECT p.*, a1.label as country_label, a2.label as type_label
      FROM processos p
      JOIN auxiliary_data a1 ON p.pais_id = a1.id
      JOIN auxiliary_data a2 ON p.tipo_id = a2.id
      WHERE p.cliente_id = ?
      ORDER BY p.updated_at DESC
    `).bind(clientId).all();

    const pendingDocs = await db.prepare(`
      SELECT d.*, a.label as doc_type_label, p.id as process_id
      FROM documentos d
      JOIN processes p ON d.processo_id = p.id
      JOIN auxiliary_data a ON d.tipo_documento_id = a.id
      WHERE p.cliente_id = ? AND d.status IN ('PENDENTE_CORRECAO', 'REPROVADO')
    `).bind(clientId).all();

    const timeline = await db.prepare(`
        SELECT t.* FROM timeline_events t
        JOIN processos p ON t.processo_id = p.id
        WHERE p.cliente_id = ? AND t.visivel_cliente = 1
        ORDER BY t.created_at DESC LIMIT 5
    `).bind(clientId).all();

    return {
      processes: processes.results,
      pendingDocs: pendingDocs.results,
      recentUpdates: timeline.results
    };
  } catch (error) {
    console.error("Error fetching client dashboard data:", error);
    return null;
  }
}

export async function uploadDocument(formData: FormData) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;
    const bucket = env.BUCKET;

    const file = formData.get("file") as File;
    const proceso_id = formData.get("proceso_id") as string;
    const tipo_doc_id = formData.get("tipo_doc_id") as string;
    const persona_id = formData.get("persona_id") as string;

    if (!file) throw new Error("No file uploaded");

    const fileKey = `docs/${proceso_id}/${Date.now()}-${file.name}`;
    
    // Upload to R2
    const buffer = await file.arrayBuffer();
    await bucket.put(fileKey, buffer, {
      httpMetadata: { contentType: file.type }
    });

    // Record in D1
    const docId = `doc-${Math.random().toString(36).substring(2, 7)}`;
    await db.prepare(`
      INSERT INTO documentos (id, processo_id, pessoa_id, tipo_documento_id, nome_arquivo, r2_key, status, origem)
      VALUES (?, ?, ?, ?, ?, ?, 'ENVIADO', 'CLIENTE')
    `)
    .bind(docId, proceso_id, persona_id, tipo_doc_id, file.name, fileKey)
    .run();

    // Timeline event
    const eventId = `ev-${Math.random().toString(36).substring(2, 7)}`;
    await db.prepare(`
      INSERT INTO timeline_events (id, processo_id, usuario_id, event_type, title, description)
      VALUES (?, ?, ?, 'DOC_UPLOAD', 'Documento Enviado', ?)
    `)
    .bind(eventId, proceso_id, persona_id, `O cliente enviou o documento: ${file.name}`)
    .run();

    revalidatePath("/dashboard/cliente");
    return { success: true };
  } catch (error) {
    console.error("Error uploading document:", error);
    return { success: false, error: String(error) };
  }
}

export async function updateClientProfile(userId: string, formData: FormData) {
    try {
      const { env } = getRequestContext();
      const db = env.DB;
  
      const name = formData.get("name") as string;
      const phone = formData.get("phone") as string;
      const address = formData.get("address") as string;
  
      await db.prepare("UPDATE users SET name = ?, phone = ?, address = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?")
        .bind(name, phone, address, userId)
        .run();
  
      return { success: true };
    } catch (error) {
      console.error("Error updating profile:", error);
      return { success: false };
    }
}
