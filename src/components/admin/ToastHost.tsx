"use client";

import { useAdmin } from "@/lib/admin-store";
import { Toast } from "@/components/ui/Toast";

export function ToastHost() {
  const { toast } = useAdmin();
  return <Toast message={toast} />;
}
