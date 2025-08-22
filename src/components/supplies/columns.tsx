"use client";

import { useState, useTransition } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Insumo } from "@/types";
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
} from "@/components/ui/dialog";
import { SupplyForm } from "./SupplyForm";
import { deleteSupply, toggleSupplyStatus } from "@/app/actions";

// Componente para o modal de edição
function EditSupply({ supply }: { supply: Insumo }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeletePending, startDeleteTransition] = useTransition();

  const handleDelete = () => {
    startDeleteTransition(async () => {
      await deleteSupply(supply.id);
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
          <DialogTitle>Editar Insumo</DialogTitle>
        </DialogHeader>
        <SupplyForm initialData={supply} onClose={() => setIsOpen(false)} />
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
function StatusBadge({ supply }: { supply: Insumo }) {
    const [isPending, startTransition] = useTransition();

    const handleStatusChange = () => {
        startTransition(async () => {
            await toggleSupplyStatus(supply.id);
        });
    };

    return (
        <Button 
            variant={supply.entregue ? "default" : "outline"} 
            onClick={handleStatusChange}
            disabled={isPending}
            className="cursor-pointer"
            size="sm"
        >
            {supply.entregue ? "Entregue" : "Pendente"}
        </Button>
    );
}

export const columns: ColumnDef<Insumo>[] = [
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
    accessorKey: "nome",
    header: "Nome",
  },
  {
    accessorKey: "urgencia",
    header: "Urgência",
    cell: ({ row }) => {
      const urgencia = row.getValue("urgencia");
      if (!urgencia) return <span className="text-muted-foreground">-</span>;
      const variant = urgencia === "Urgente" ? "destructive" : "secondary";
      return <Badge variant={variant}>{urgencia as string}</Badge>;
    },
  },
  {
    accessorKey: "entregue",
    header: "Status",
    cell: ({ row }) => <StatusBadge supply={row.original} />,
  },
  {
    id: "actions",
    cell: ({ row }) => <EditSupply supply={row.original} />,
  },
];
