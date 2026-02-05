import { TareasProvider } from "@/context/TareasContext";
import Tarea from "@/componentes/Tarea";
import TablaTareas from "@/componentes/TablaTareas";

export default function Home() {
  return (
    <TareasProvider>
      <main className="container mt-4">
        <div className="card shadow-sm p-4">
          <h2 className="text-center mb-4">Gestor de Tareas</h2>

          <Tarea />
          <TablaTareas />
        </div>
      </main>
    </TareasProvider>
  );
}
