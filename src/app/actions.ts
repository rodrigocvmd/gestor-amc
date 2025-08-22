"use server";

import { promises as fs } from "fs";
import path from "path";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";
import { Pagamento, Insumo } from "@/types";

const dbPath = path.join(process.cwd(), "src/data/db.json");

async function readDb(): Promise<{ pagamentos: Pagamento[]; insumos: Insumo[] }> {
  try {
    const data = await fs.readFile(dbPath, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    // Se o arquivo não existir, retorna uma estrutura vazia
    return { pagamentos: [], insumos: [] };
  }
}

async function writeDb(data: { pagamentos: Pagamento[]; insumos: Insumo[] }) {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

// --- Ações de Pagamento ---

const paymentSchema = z.object({
  loja: z.enum(["Conjunto", "Terraço", "Noroeste", "Lago"]),
  descricao: z.string().min(2),
  valor: z.coerce.number().positive(),
  dataVencimento: z.date(),
});

export async function addPayment(formData: z.infer<typeof paymentSchema>) {
  const db = await readDb();
  const newPayment: Pagamento = {
    id: uuidv4(),
    ...formData,
    pago: false, // Novos pagamentos são sempre 'pendente'
  };
  db.pagamentos.push(newPayment);
  await writeDb(db);
  revalidatePath("/pagamentos");
}

export async function updatePayment(paymentId: string, formData: z.infer<typeof paymentSchema>) {
    const db = await readDb();
    const index = db.pagamentos.findIndex(p => p.id === paymentId);
    if (index === -1) throw new Error("Pagamento não encontrado");
    
    const existingPayment = db.pagamentos[index];
    db.pagamentos[index] = { ...existingPayment, ...formData };
    
    await writeDb(db);
    revalidatePath("/pagamentos");
}

export async function deletePayment(paymentId: string) {
    const db = await readDb();
    db.pagamentos = db.pagamentos.filter(p => p.id !== paymentId);
    await writeDb(db);
    revalidatePath("/pagamentos");
}

export async function togglePaymentStatus(paymentId: string) {
    const db = await readDb();
    const payment = db.pagamentos.find(p => p.id === paymentId);
    if (payment) {
        payment.pago = !payment.pago;
        await writeDb(db);
        revalidatePath("/pagamentos");
    }
}


// --- Ações de Insumo ---

const supplySchema = z.object({
    loja: z.enum(["Conjunto", "Terraço", "Noroeste", "Lago"]),
    nome: z.string().min(2),
    urgencia: z.enum(["Urgente", "Não urgente"]).optional(),
    entregue: z.boolean().default(false),
});

export async function addSupply(formData: z.infer<typeof supplySchema>) {
    const db = await readDb();
    const newSupply: Insumo = {
        id: uuidv4(),
        ...formData,
    };
    db.insumos.push(newSupply);
    await writeDb(db);
    revalidatePath("/insumos");
}

export async function updateSupply(supplyId: string, formData: z.infer<typeof supplySchema>) {
    const db = await readDb();
    const index = db.insumos.findIndex(s => s.id === supplyId);
    if (index === -1) throw new Error("Insumo não encontrado");

    const existingSupply = db.insumos[index];
    db.insumos[index] = { ...existingSupply, ...formData };

    await writeDb(db);
    revalidatePath("/insumos");
}

export async function deleteSupply(supplyId: string) {
    const db = await readDb();
    db.insumos = db.insumos.filter(s => s.id !== supplyId);
    await writeDb(db);
    revalidatePath("/insumos");
}

export async function toggleSupplyStatus(supplyId: string) {
    const db = await readDb();
    const supply = db.insumos.find(s => s.id === supplyId);
    if (supply) {
        supply.entregue = !supply.entregue;
        await writeDb(db);
        revalidatePath("/insumos");
    }
}
