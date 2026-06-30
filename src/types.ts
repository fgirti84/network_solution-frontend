export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: "new" | "in_progress" | "done";
  priority: "low" | "normal" | "high";
  created_at: string;
  updated_at: string;
}

export interface TicketListResponse {
  items: Ticket[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface TicketCreatePayload {
  title: string;
  description?: string;
}

export interface TicketUpdatePayload {
  status: "new" | "in_progress" | "done";
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface ApiError {
  detail: string;
}

export type SortBy = "created_at" | "priority";
export type SortOrder = "asc" | "desc";
