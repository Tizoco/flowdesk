"use client";

import { useState } from "react";

interface NewRequestFormProps {
  onCreate: (title: string) => void;
}

export function NewRequestForm({ onCreate }: NewRequestFormProps) {
  const [title, setTitle] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!title.trim()) return; // ignora envio vazio
    onCreate(title); // avisa o componente pai
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Título da solicitação"
        className="border rounded-lg px-3 py-2 flex-1"
        required
      />
      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded-lg"
      >
        Criar
      </button>
    </form>
  );
}