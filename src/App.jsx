import React, { useEffect, useState } from "react";
import NoteForm from "./components/form";
import NoteList from "./components/listado";

/**
 * App - componente principal
 * - Mantiene el arreglo de notas en estado
 * - Sincroniza con localStorage
 */
export default function App() {
  const LS_KEY = "mis_notas_v1";

  // estado principal de notas
  const [notes, setNotes] = useState(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("Error leyendo localStorage:", e);
      return [];
    }
  });

  // sincronizar localStorage cada vez que notes cambia
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(notes));
    } catch (e) {
      console.error("Error guardando en localStorage:", e);
    }
  }, [notes]);

  // agregar nota — recibe un objeto { title, content, status }
  function addNote(note) {
    // generar id simple con timestamp + random para evitar colisiones
    const newNote = { id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`, ...note };
    setNotes(prev => [newNote, ...prev]);
  }

  // eliminar por id (state + localStorage se actualizan por useEffect)
  function deleteNote(id) {
    setNotes(prev => prev.filter(n => n.id !== id));
  }

  // cambiar status (opcional, por ejemplo marcar como completado)
  function toggleStatus(id) {
    setNotes(prev =>
      prev.map(n => (n.id === id ? { ...n, status: n.status === "pendiente" ? "completado" : "pendiente" } : n))
    );
  }

  return (
    <div className="app-container">
      <header>
        <h1>Mis Notas</h1>
        <p className="subtitle">Crea y administra tus notas. Persisten entre recargas.</p>
      </header>

      <main>
        <NoteForm onAdd={addNote} />
        <NoteList notes={notes} onDelete={deleteNote} onToggleStatus={toggleStatus} />
      </main>

      <footer>
        <small>Proyecto examen — React + localStorage</small>
      </footer>
    </div>
  );
}
