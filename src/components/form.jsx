import React, { useState } from "react";

export default function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!title.trim()) e.title = "El título es requerido.";
    if (!content.trim()) e.content = "El contenido es requerido.";
    return e;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const eobj = validate();
    setErrors(eobj);
    if (Object.keys(eobj).length > 0) return;

    // status siempre empieza en "pendiente"
    onAdd({ title: title.trim(), content: content.trim(), status: "pendiente" });

    // limpiar formulario
    setTitle("");
    setContent("");
  }

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="title">Título</label>
        <input
          id="title"
          value={title}
          onChange={ev => setTitle(ev.target.value)}
          placeholder="Ej. Comprar semillas"
        />
        {errors.title && <div className="error">{errors.title}</div>}
      </div>

      <div className="form-row">
        <label htmlFor="content">Contenido</label>
        <textarea
          id="content"
          value={content}
          onChange={ev => setContent(ev.target.value)}
          placeholder="Detalles de la nota..."
          rows="3"
        />
        {errors.content && <div className="error">{errors.content}</div>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn primary">Agregar nota</button>
      </div>
    </form>
  );
}
