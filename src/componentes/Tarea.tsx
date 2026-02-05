"use client";
import { useState } from "react";
import { useTareas, Estado } from "@/context/TareasContext";
// Formulario 
export default function Tarea() {
  const { agregarTarea } = useTareas();
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [estado, setEstado] = useState<Estado>("Pendiente");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!titulo.trim()) return;// validacion campos vacios

    agregarTarea({ titulo, descripcion, estado });
    // limpia formulario para nueva tarea
    setTitulo("");
    setDescripcion("");
    setEstado("Pendiente");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input
        placeholder="Titulo"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <input
        placeholder="Descripcion"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />
      <select value={estado} onChange={(e) => setEstado(e.target.value as Estado)}>
        <option>Pendiente</option>
        <option>En Proceso</option>
        <option>Completada</option>
      </select>
      <button type="submit">Agregar</button>
    </form>
  );
}
