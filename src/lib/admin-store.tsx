"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { repository } from "@/lib/data/mock-repository";
import type { Meal, Order } from "@/lib/types";

interface AdminState {
  meals: Meal[];
  orders: Order[];
  loading: boolean;
  toast: string | null;
  showToast: (msg: string) => void;
  createMeal: (input: Omit<Meal, "id" | "slug">) => Promise<Meal>;
  toggleMealStatus: (meal: Meal) => Promise<void>;
  removeMeal: (id: string) => Promise<void>;
  advanceOrder: (id: string) => Promise<void>;
}

const AdminContext = createContext<AdminState | null>(null);

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [m, o] = await Promise.all([repository.listMeals(), repository.listOrders()]);
      if (!alive) return;
      setMeals(m);
      setOrders(o);
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const createMeal = useCallback(
    async (input: Omit<Meal, "id" | "slug">) => {
      const meal = await repository.createMeal(input);
      setMeals((prev) => [meal, ...prev]);
      showToast(`“${meal.name}” published`);
      return meal;
    },
    [showToast],
  );

  const toggleMealStatus = useCallback(
    async (meal: Meal) => {
      const next = meal.status === "active" ? "inactive" : "active";
      const updated = await repository.updateStatus(meal.id, next);
      setMeals((prev) => prev.map((m) => (m.id === meal.id ? updated : m)));
      showToast(next === "active" ? `“${meal.name}” is now live` : `“${meal.name}” paused`);
    },
    [showToast],
  );

  const removeMeal = useCallback(
    async (id: string) => {
      await repository.deleteMeal(id);
      setMeals((prev) => prev.filter((m) => m.id !== id));
      showToast("Meal deleted");
    },
    [showToast],
  );

  const advanceOrder = useCallback(async (id: string) => {
    const updated = await repository.advanceOrder(id);
    setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
  }, []);

  return (
    <AdminContext.Provider
      value={{ meals, orders, loading, toast, showToast, createMeal, toggleMealStatus, removeMeal, advanceOrder }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error("useAdmin must be used within AdminProvider");
  return ctx;
}
