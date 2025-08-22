import Sidebar from "@/components/shared/Sidebar";
import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";
import { columns } from "@/components/payments/columns";
import { DataTable } from "@/components/payments/DataTable";
import { Pagamento } from "@/types";
import { PaymentActions } from "@/components/payments/PaymentActions";

// Função para buscar os dados de pagamentos
async function getPagamentos(): Promise<Pagamento[]> {
  const data = await fs.readFile(
    path.join(process.cwd(), "src/data/db.json")
  );
  const db = JSON.parse(data.toString());

  // Validação com Zod
  const pagamentoSchema = z.array(
    z.object({
      id: z.string(),
      loja: z.enum(["Conjunto", "Terraço", "Noroeste", "Lago"]),
      descricao: z.string(),
      valor: z.number(),
      dataVencimento: z.string().transform((str) => new Date(str)),
      dataSaida: z.string().transform((str) => new Date(str)).optional(),
      pago: z.boolean(),
    })
  );

  return pagamentoSchema.parse(db.pagamentos);
}

const PagamentosPage = async () => {
  const pagamentos = await getPagamentos();

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Gestão de Pagamentos</h1>
          <PaymentActions />
        </div>
        <DataTable 
          columns={columns} 
          data={pagamentos} 
          filterColumnId="descricao"
          filterPlaceholder="Filtrar por descrição..."
        />
      </main>
    </div>
  );
};

export default PagamentosPage;

