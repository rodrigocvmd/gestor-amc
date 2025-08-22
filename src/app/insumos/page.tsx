import Sidebar from "@/components/shared/Sidebar";
import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";
import { columns } from "@/components/supplies/columns";
import { DataTable } from "@/components/payments/DataTable"; // Reutilizando o DataTable
import { Insumo } from "@/types";
import { SupplyActions } from "@/components/supplies/SupplyActions";

// Função para buscar os dados de insumos
async function getInsumos(): Promise<Insumo[]> {
  const data = await fs.readFile(
    path.join(process.cwd(), "src/data/db.json")
  );
  const db = JSON.parse(data.toString());

  // Validação com Zod
  const insumoSchema = z.array(
    z.object({
      id: z.string(),
      loja: z.enum(["Conjunto", "Terraço", "Noroeste", "Lago"]),
      nome: z.string(),
      urgencia: z.enum(["Urgente", "Não urgente"]).optional(),
      entregue: z.boolean(),
    })
  );

  return insumoSchema.parse(db.insumos);
}

const InsumosPage = async () => {
  const insumos = await getInsumos();

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Controle de Insumos</h1>
          <SupplyActions />
        </div>
        <DataTable 
          columns={columns} 
          data={insumos} 
          filterColumnId="nome"
          filterPlaceholder="Filtrar por nome do insumo..."
        />
      </main>
    </div>
  );
};

export default InsumosPage;

