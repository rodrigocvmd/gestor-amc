"use client";

import { useState, useTransition } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Pagamento } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { PaymentForm } from "./PaymentForm";
import { deletePayment, togglePaymentStatus } from "@/app/actions";

// Componente para o modal de edição
function EditPayment({ payment }: { payment: Pagamento }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeletePending, startDeleteTransition] = useTransition();

  const handleDelete = () => {
    startDeleteTransition(async () => {
      await deletePayment(payment.id);
      setIsOpen(false);
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Editar</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Editar Pagamento</DialogTitle>
        </DialogHeader>
        <PaymentForm initialData={payment} onClose={() => setIsOpen(false)} />
        <DialogFooter>
            <Button 
                variant="destructive" 
                onClick={handleDelete}
                disabled={isDeletePending}
            >
                {isDeletePending ? "Excluindo..." : "Excluir"}
            </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Componente para o badge de status clicável
function StatusBadge({ payment }: { payment: Pagamento }) {
    const [isPending, startTransition] = useTransition();

    const handleStatusChange = () => {
        startTransition(async () => {
            await togglePaymentStatus(payment.id);
        });
    };

    return (
        <Button 
            variant={payment.pago ? "default" : "destructive"} 
            onClick={handleStatusChange}
            disabled={isPending}
            className="cursor-pointer"
            size="sm"
        >
            {payment.pago ? "Pago" : "Pendente"}
        </Button>
    );
}


export const columns: ColumnDef<Pagamento>[] = [
  {
    accessorKey: "loja",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Loja <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: "descricao",
    header: "Descrição 1",
  },
  {
    accessorKey: "valor",
    header: ({ column }) => (
      <div className="text-right">
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Valor <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    ),
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("valor"));
      const formatted = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
      }).format(amount);
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: "dataVencimento",
    header: "Vencimento",
    cell: ({ row }) => {
      const date = new Date(row.getValue("dataVencimento"));
      const formatted = new Intl.DateTimeFormat("pt-BR").format(date);
      return <div>{formatted}</div>;
    },
  },
  {
    accessorKey: "pago",
    header: "Status",
    cell: ({ row }) => <StatusBadge payment={row.original} />,
  },
  {
    id: "actions",
    cell: ({ row }) => <EditPayment payment={row.original} />,
  },
];