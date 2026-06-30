import { Ticket } from "./types";

export const STATUS_LABELS: Record<Ticket["status"], string> = {
  new: "Новая",
  in_progress: "В работе",
  done: "Выполнена",
};

export const PRIORITY_LABELS: Record<Ticket["priority"], string> = {
  low: "Низкий",
  normal: "Средний",
  high: "Высокий",
};