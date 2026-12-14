import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminProvider } from "@/lib/admin-store";
import { ToastHost } from "@/components/admin/ToastHost";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminProvider>
      <div className="flex min-h-screen flex-col bg-cream md:flex-row">
        <AdminSidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
      <ToastHost />
    </AdminProvider>
  );
}
