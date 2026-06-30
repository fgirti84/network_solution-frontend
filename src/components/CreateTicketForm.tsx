import { useState } from "react";
import { api } from "../api/client";

interface CreateTicketFormProps {
  onCreated: () => void;
}

export function CreateTicketForm({ onCreated }: CreateTicketFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.createTicket({
        title: title.trim(),
        description: description.trim() || undefined,
      });

      setTitle("");
      setDescription("");
      onCreated();
    } 
    catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to create ticket");
    } 
    finally {
      setLoading(false);
    }

  };

  return (
    <form className="create-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Заголовок (3-120 символов)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        minLength={3}
        maxLength={120}
      />

      <textarea
        placeholder="Описание (необязательно, до 1000 символов)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={1000}
        rows={3}
      />

      {error && <div className="error-msg">{error}</div>}

      <button type="submit" disabled={loading}>
        {loading ? "Создание..." : "Создать заявку"}
      </button>
      
    </form>
  );
}
