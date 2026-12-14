import type { Meal, Order } from "@/lib/types";

/**
 * Data seam. UI code only ever calls these functions.
 * Swap the mock adapter for a real API client here when a backend exists —
 * no component changes required.
 */
export interface MealRepository {
  listMeals(): Promise<Meal[]>;
  createMeal(input: Omit<Meal, "id" | "slug">): Promise<Meal>;
  updateStatus(id: string, status: Meal["status"]): Promise<Meal>;
  deleteMeal(id: string): Promise<void>;
}

export interface OrderRepository {
  listOrders(): Promise<Order[]>;
  advanceOrder(id: string): Promise<Order>;
}

export interface Repository extends MealRepository, OrderRepository {}
