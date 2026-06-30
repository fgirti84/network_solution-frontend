import { useEffect, useState, useCallback } from "react";
import { api } from "./api/client";
import { CreateTicketForm } from "./components/CreateTicketForm";
import { LoginForm } from "./components/LoginForm";
import { TicketTable } from "./components/TicketTable";
import type { SortBy, SortOrder, Ticket } from "./types";

export function App() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdmin, setIsAdmin] = useState(!!localStorage.getItem("token"));
  const [showLogin, setShowLogin] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("created_at");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const size = 10;

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError("");
    try 
    {
      const data = await api.listTickets({
        page,
        size,
        status: statusFilter || undefined,
        priority: priorityFilter || undefined,
        search: search || undefined,
        sort_by: sortBy,
        sort_order: sortOrder,
      });
      setTickets(data.items);
      setTotal(data.total);
      setPages(data.pages);
    } 
    catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load tickets");
    } finally {
      setLoading(false);
    }
  }, [page, size, statusFilter, priorityFilter, search, sortBy, sortOrder]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);



  const [searchInput, setSearchInput] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);


  const handleSortChange = (by: SortBy) => {
    if (sortBy === by) 
    {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } 
    else 
    {
      setSortBy(by);
      setSortOrder("desc");
    }

    setPage(1);
  };

  const handleStatusChange = async (
    id: number,
    newStatus: Ticket["status"]
  ) => {
    try 
    {
      await api.updateTicket(id, { status: newStatus });
      fetchTickets();
    } 
    catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to update status");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Удалить заявку?")) return;
    try 
    {
      await api.deleteTicket(id);
      fetchTickets();
    } 
    catch (err: unknown) 
    {
      alert(err instanceof Error ? err.message : "Failed to delete");
    }
  };
  const handleLoginSuccess = () => {
    setIsAdmin(true);
    setShowLogin(false);
  };

  const handleLogout = () => {
    api.logout().catch(() => {});
    localStorage.removeItem("token");
    setIsAdmin(false);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Учёт заявок</h1>
        <div className="header-actions">
          {isAdmin ? (
            <button onClick={handleLogout} className="btn-outline">
              Выйти (админ)
            </button>
          ) : (
            <button onClick={() => setShowLogin(!showLogin)} className="btn-outline">
              {showLogin ? "Закрыть" : "Вход админа"}
            </button>
          )}
        </div>
      </header>

      {showLogin && !isAdmin && (
        <LoginForm onLogin={handleLoginSuccess} />
      )}

      <CreateTicketForm onCreated={() => { setPage(1); fetchTickets(); }} />
      <div className="controls">
        <input
          type="text"
          placeholder="Поиск по заголовку и описанию..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="search-input"
        />
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
        >
          <option value="">Все статусы</option>
          <option value="new">Новая</option>
          <option value="in_progress">В работе</option>
          <option value="done">Выполнена</option>
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => { setPriorityFilter(e.target.value); setPage(1); }}
        >
          <option value="">Все приоритеты</option>
          <option value="low">Низкий</option>
          <option value="normal">Средний</option>
          <option value="high">Высокий</option>
        </select>
      </div>

      {error && <div className="error-msg">{error}</div>}

      <TicketTable
        tickets={tickets}
        isAdmin={isAdmin}
        sortBy={sortBy}
        sortOrder={sortOrder}
        loading={loading}
        onSortChange={handleSortChange}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
      />

      {pages > 1 && (
        <div className="pagination">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ← Назад
          </button>
          <span>
            Страница {page} из {pages} (всего {total})
          </span>
          <button
            disabled={page >= pages}
            onClick={() => setPage((p) => Math.min(pages, p + 1))}
          >
            Вперёд →
          </button>
        </div>
      )}
    </div>
  );
}
