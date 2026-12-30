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
      <div className={`
        admin-toast z-20 pointer-events-none justify-items-center grid fixed
        [inset-block-start:max(20px,_calc(env(safe-area-inset-top)_+_12px))] inset-x-4
      `} role="status" aria-atomic="true">
        {toast && (
          <div className={`
            admin-toast-message text-[#205c38] bg-[#effaf3] [border:1px_solid_#cce7d6] rounded-[10px] items-center gap-2
            py-2.5 px-4 text-[.875rem] font-[650] flex [box-shadow:0_6px_20px_#171b3226]
          `} key={toast.id}>
            <span aria-hidden="true">✓</span>
            {toast.message}
          </div>
        )}
      </div>
    </AdminToastContext.Provider>
  );
}
