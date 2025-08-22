import Sidebar from "@/components/shared/Sidebar";

export default function Home() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-4">Bem-vindo ao Gestor AMC</h1>
        <p className="text-muted-foreground">
          Selecione uma opção no menu ao lado para começar.
        </p>
      </main>
    </div>
  );
}
