import { type Ticket, type SortBy, type SortOrder } from "../types";
import {STATUS_LABELS, PRIORITY_LABELS} from "../const"

interface TicketTableProps {
  tickets: Ticket[];
  isAdmin: boolean;
  sortBy: SortBy;
  sortOrder: SortOrder;
  loading: boolean;
  onSortChange: (by: SortBy) => void;
  onStatusChange: (id: number, status: Ticket["status"]) => void;
  onDelete: (id: number) => void;
}



function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString("ru-RU");
}

export function TicketTable({
  tickets,
  isAdmin,
  sortBy,
  sortOrder,
  loading,
  onSortChange,
  onStatusChange,
  onDelete,
}: TicketTableProps) {
  
  const renderSortIcon = (field: SortBy) => {
    if (sortBy !== field) 
    {
      return " ⇅";
    }
    return sortOrder === "asc" ? " ↑" : " ↓";
  };

  const handleStatusSelect = (
    ticket: Ticket,
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const newStatus = e.target.value as Ticket["status"];

    if (newStatus === ticket.status) return;

    onStatusChange(ticket.id, newStatus);
  };

  if (loading) 
  {
    return <div className="loading">Загрузка...</div>;
  }

  if (tickets.length === 0) 
  {
    return <div className="empty">Нет заявок</div>;
  }

  return (
    <table className="ticket-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Заголовок</th>
          <th>Описание</th>
          <th
            className="sortable"
            onClick={() => onSortChange("priority")}
          >
            Приоритет{renderSortIcon("priority")}
          </th>
          <th>Статус</th>
          <th
            className="sortable"
            onClick={() => onSortChange("created_at")}
          >
            Создана{renderSortIcon("created_at")}
          </th>
          <th>Действия</th>
        </tr>
      </thead>
      
      <tbody>
        {tickets.map((t) => (
          <tr key={t.id} className={`status-${t.status}`}>
            <td>{t.id}</td>
            <td>{t.title}</td>
            <td className="desc">{t.description || "—"}</td>
            <td>
              <span className={`priority-badge priority-${t.priority}`}>
                {PRIORITY_LABELS[t.priority]}
              </span>
            </td>
            <td>
              <span className={`status-badge status-${t.status}`}>
                {STATUS_LABELS[t.status]}
              </span>
            </td>
            <td>{formatDate(t.created_at)}</td>
            <td className="actions-cell">
              {(
                <select
                  className="status-select"
                  value={t.status}
                  onChange={(e) => handleStatusSelect(t, e)}
                >
                  <option value="new">Новая</option>
                  <option value="in_progress">В работе</option>
                  <option value="done">Выполнена</option>
                </select>
              )}
              {isAdmin && t.status !== "done" && (
                <button
                  className="delete-btn"
                  onClick={() => onDelete(t.id)}
                  title="Удалить"
                >
                  ✕
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}