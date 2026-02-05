"use client";
import { useTareas, Estado } from "@/context/TareasContext";

export default function TablaTareas() {
  const { tareas, cambiarEstado, eliminarTarea } = useTareas();

  return (
    <table border={1} cellPadding={8}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Título</th>
          <th>Descripción</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {tareas.map((t) => (
          <tr key={t.id}>
            <td>{t.id}</td>
            <td>{t.titulo}</td>
            <td>{t.descripcion}</td>
            <td>
              <select
                value={t.estado}
                onChange={(e) =>
                  cambiarEstado(t.id, e.target.value as Estado)
                }
              >
                <option>Pendiente</option>
                <option>En Proceso</option>
                <option>Completada</option>
              </select>
            </td>
            <td>
              <button onClick={() => eliminarTarea(t.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
