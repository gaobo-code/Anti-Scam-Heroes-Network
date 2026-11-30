"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const AdminToastContext = createContext<((message: string) => void) | null>(null);

export function useAdminToast() {
  const showToast = useContext(AdminToastContext);
  if (!showToast) throw new Error("AdminToastProvider is missing.");
  return showToast;
}

export function AdminToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function showToast(message: string) {
    setToast((previous) => ({ id: (previous?.id ?? 0) + 1, message }));
  }

  return (
    <AdminToastContext.Provider value={showToast}>
      {children}
      <div className="admin-toast" role="status" aria-atomic="true">
        {toast && (
          <div className="admin-toast-message" key={toast.id}>
            <span aria-hidden="true">✓</span>
            {toast.message}
          </div>
        )}
      </div>
    </AdminToastContext.Provider>
  );
}
