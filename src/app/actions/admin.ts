"use server";

import { getRequestContext } from "@cloudflare/next-on-pages";

export async function getAdminStats() {
  try {
    const { env } = getRequestContext();
    const db = env.DB;

    const [clients, users, processes] = await Promise.all([
      db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'CLIENTE'").first(),
      db.prepare("SELECT COUNT(*) as count FROM users").first(),
      db.prepare("SELECT COUNT(*) as count FROM processos").first(),
    ]);

    // Count processes by country
    const processesByCountry = await db.prepare(`
      SELECT a.label as country, COUNT(p.id) as count 
      FROM processos p 
      JOIN auxiliary_data a ON p.pais_id = a.id 
      GROUP BY a.label
    `).all();

    return {
      totalClientes: Number(clients?.count || 0),
      totalUsuarios: Number(users?.count || 0),
      totalProcessos: Number(processes?.count || 0),
      processesByCountry: processesByCountry.results,
    };
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    // Return mock data for local dev if D1 is not available in non-pages environment
    return {
      totalClientes: 42,
      totalUsuarios: 12,
      totalProcessos: 85,
      processesByCountry: [
        { country: "Itália", count: 45 },
        { country: "Portugal", count: 25 },
        { country: "EUA", count: 15 },
      ],
    };
  }
}

export async function listUsers() {
  try {
    const { env } = getRequestContext();
    const db = env.DB;
    const result = await db.prepare("SELECT * FROM users ORDER BY created_at DESC").all();
    return result.results;
  } catch (error) {
    console.error("Error listing users:", error);
    return [];
  }
}

export async function toggleUserStatus(userId: string, currentStatus: string) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;
    const newStatus = currentStatus === 'ATIVO' ? 'INATIVO' : 'ATIVO';
    await db.prepare("UPDATE users SET status = ? WHERE id = ?").bind(newStatus, userId).run();
    return { success: true };
  } catch (error) {
    console.error("Error toggling user status:", error);
    return { success: false };
  }
}

export async function createUser(formData: FormData) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;

    const email = formData.get("email") as string;
    const name = formData.get("name") as string;
    const role = formData.get("role") as string;
    const password = formData.get("password") as string || "123456";

    const id = `usr-${Math.random().toString(36).substring(2, 9)}`;

    await db.prepare(
      "INSERT INTO users (id, email, password_hash, role, name) VALUES (?, ?, ?, ?, ?)"
    )
    .bind(id, email, password, role, name)
    .run();

    return { success: true };
  } catch (error) {
    console.error("Error creating user:", error);
    return { success: false, error: String(error) };
  }
}

export async function listAuxiliaryData(category: string) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;
    const result = await db.prepare("SELECT * FROM auxiliary_data WHERE category = ? ORDER BY label ASC").bind(category).all();
    return result.results;
  } catch (error) {
    console.error("Error listing auxiliary data:", error);
    return [];
  }
}

export async function createAuxiliaryData(formData: FormData) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;

    const label = formData.get("label") as string;
    const category = formData.get("category") as string;
    const value = formData.get("value") as string;
    const id = `${category.toLowerCase()}-${Math.random().toString(36).substring(2, 7)}`;

    await db.prepare(
      "INSERT INTO auxiliary_data (id, category, label, value) VALUES (?, ?, ?, ?)"
    )
    .bind(id, category, label, value)
    .run();

    return { success: true };
  } catch (error) {
    console.error("Error creating auxiliary data:", error);
    return { success: false };
  }
}

export async function toggleAuxiliaryStatus(id: string, currentStatus: number) {
  try {
    const { env } = getRequestContext();
    const db = env.DB;
    const newStatus = currentStatus === 1 ? 0 : 1;
    await db.prepare("UPDATE auxiliary_data SET is_active = ? WHERE id = ?").bind(newStatus, id).run();
    return { success: true };
  } catch (error) {
    console.error("Error toggling auxiliary status:", error);
    return { success: false };
  }
}


