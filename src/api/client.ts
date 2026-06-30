import type {
  Ticket,
  TicketListResponse,
  TicketCreatePayload,
  TicketUpdatePayload,
  LoginPayload,
  LoginResponse,
} from "../types";

const BASE = "/api";

async function request<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE}${url}`, { ...options, headers });

  if (!res.ok) {
    const body = await res.json().catch(() => ({ detail: "Unknown error" }));
    throw new Error(body.detail || `HTTP ${res.status}`);
  }

  return res.json();
}

export const api = {
  login(body: LoginPayload): Promise<LoginResponse> {
    return request("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    });
  },

  logout(): Promise<{ detail: string }> {
    return request("/auth/logout", { method: "POST" });
  },

  listTickets(params: {
    page?: number;
    size?: number;
    status?: string;
    priority?: string;
    search?: string;
    sort_by?: string;
    sort_order?: string;
  }): Promise<TicketListResponse> {
    const qs = new URLSearchParams();
    if (params.page) qs.set("page", String(params.page));
    if (params.size) qs.set("size", String(params.size));
    if (params.status) qs.set("status", params.status);
    if (params.priority) qs.set("priority", params.priority);
    if (params.search) qs.set("search", params.search);
    if (params.sort_by) qs.set("sort_by", params.sort_by);
    if (params.sort_order) qs.set("sort_order", params.sort_order);
    return request(`/tickets?${qs.toString()}`);
  },

  getTicket(id: number): Promise<Ticket> {
    return request(`/tickets/${id}`);
  },

  createTicket(body: TicketCreatePayload): Promise<Ticket> {
    return request("/tickets", {
      method: "POST",
      body: JSON.stringify(body),
    });
  },

  updateTicket(id: number, body: TicketUpdatePayload): Promise<Ticket> {
    return request(`/tickets/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
  },

  deleteTicket(id: number): Promise<{ detail: string }> {
    return request(`/tickets/${id}`, { method: "DELETE" });
  },
};
