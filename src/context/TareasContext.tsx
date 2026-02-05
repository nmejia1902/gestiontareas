"use client";
import { createContext, useContext, useState, ReactNode } from "react";

export type Estado = "Pendiente" | "En Proceso" | "Completada";

export interface Tarea {
  id: number;
  titulo: string;
  descripcion: string;
  estado: Estado;
}
interface TareasContextType {
  tareas: Tarea[];
  agregarTarea: (t: Omit<Tarea, "id">) => void;
  cambiarEstado: (id: number, estado: Estado) => void;
  eliminarTarea: (id: number) => void;
}
const TareasContext = createContext<TareasContextType | null>(null);

export const TareasProvider = ({ children }: { children: ReactNode }) => {
  const [tareas, setTareas] = useState<Tarea[]>([]);

  const agregarTarea = (t: Omit<Tarea, "id">) => {
    setTareas((prev) => [
      ...prev,
      { ...t, id: Date.now() }
    ]);
  };

  const cambiarEstado = (id: number, estado: Estado) => {
    setTareas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, estado } : t
      )
    );
  };

  const eliminarTarea = (id: number) => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TareasContext.Provider
      value={{ tareas, agregarTarea, cambiarEstado, eliminarTarea }}
    >
      {children}
    </TareasContext.Provider>
  );
};

export const useTareas = () => {
  return useContext(TareasContext)!;
};
