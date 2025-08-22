export type Loja = "Conjunto" | "Terraço" | "Noroeste" | "Lago";
export type Urgencia = "Urgente" | "Não urgente";

export interface Pagamento {
  id: string;
  loja: Loja;
  descricao: string;
  valor: number;
  dataVencimento: Date;
  dataSaida?: Date;
  arquivo?: File;
  pago: boolean;
}

export interface Insumo {
  id: string;
  loja: Loja;
  nome: string;
  urgencia?: Urgencia;
  entregue: boolean;
}
