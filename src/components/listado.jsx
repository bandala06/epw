import React from "react";

/**
 * NoteList - muestra las notas y botones de acción
 * Props:
 *  - notes: array de notas
 *  - onDelete(id): elimina nota
 *  - onToggleStatus(id): cambia pend/completado
 */
export default function NoteList({ notes = [], onDelete, onToggleStatus }) {
  if (notes.length === 0) {
    return <p className="empty">No hay notas. Agrega la primera nota desde el formulario.</p>;
  }

  return (
    <section className="note-list">
      {notes.map(note => (
        <article key={note.id} className={`note ${note.status === "completado" ? "done" : ""}`}>
          <div className="note-header">
            <h3 className="note-title">{note.title}</h3>
            <div className="note-meta">
              <span className="status">{note.status}</span>
            </div>
          </div>

          <p className="note-content">{note.content}</p>

          <div className="note-actions">
            <button onClick={() => onToggleStatus(note.id)} className="btn small">
              {note.status === "pendiente" ? "Marcar completado" : "Marcar pendiente"}
            </button>

            <button onClick={() => onDelete(note.id)} className="btn danger small">
              Eliminar
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
