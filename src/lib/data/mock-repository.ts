"use client";

import { mockMeals, mockOrders } from "@/lib/data/mock";
import type { Repository } from "@/lib/data/repository";
import { ORDER_FLOW, type Meal, type Order } from "@/lib/types";

let meals: Meal[] = [...mockMeals];
let orders: Order[] = [...mockOrders];
let seq = 100;

function slugify(name: string): string {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const repository: Repository = {
  async listMeals() {
    return [...meals];
  },
  async createMeal(input) {
    seq += 1;
    const meal: Meal = { ...input, id: `meal-${seq}`, slug: slugify(input.name) || `meal-${seq}` };
    meals = [meal, ...meals];
    return meal;
  },
  async updateStatus(id, status) {
    meals = meals.map((m) => (m.id === id ? { ...m, status } : m));
    const found = meals.find((m) => m.id === id);
    if (!found) throw new Error(`Meal ${id} not found`);
    return found;
  },
  async deleteMeal(id) {
    meals = meals.filter((m) => m.id !== id);
  },
  async listOrders() {
    return orders.map((o) => ({ ...o, items: [...o.items] }));
  },
  async advanceOrder(id) {
    orders = orders.map((o) => {
      if (o.id !== id) return o;
      const idx = ORDER_FLOW.indexOf(o.status);
      const next = ORDER_FLOW[Math.min(idx + 1, ORDER_FLOW.length - 1)];
      return { ...o, status: next };
    });
    const found = orders.find((o) => o.id === id);
    if (!found) throw new Error(`Order ${id} not found`);
    return found;
  },
};

export function resetMockData() {
  meals = [...mockMeals];
  orders = [...mockOrders];
}
