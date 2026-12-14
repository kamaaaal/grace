export type MealStatus = "active" | "inactive";

export type MealCategory = "kerala" | "thai" | "chicken" | "combo";

export interface Meal {
  id: string;
  slug: string;
  name: string;
  category: MealCategory;
  categoryLabel: string;
  price: number;
  durationMins: number;
  description: string;
  image: string;
  badges: string[];
  status: MealStatus;
  isVeg?: boolean;
  tags: string[];
  ingredients: string[];
}

export type OrderStatus = "pending" | "preparing" | "ready" | "done";

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: string;
  label: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  placedAt: string;
  note?: string;
}

export interface Stat {
  label: string;
  value: number;
  delta?: string;
  icon: "meals" | "active" | "orders" | "revenue";
}

export const ORDER_FLOW: OrderStatus[] = ["pending", "preparing", "ready", "done"];

export const ORDER_ACTIONS: Record<OrderStatus, string | null> = {
  pending: "Start prep",
  preparing: "Mark ready",
  ready: "Complete",
  done: null,
};

export const CATEGORY_LABELS: Record<MealCategory, string> = {
  kerala: "Kerala Meal",
  thai: "Thai Meal",
  chicken: "Chicken Meal",
  combo: "Family Combo",
};
