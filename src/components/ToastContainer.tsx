import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100%-2rem)] sm:w-auto"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role="status"
          className="flex items-center gap-3 rounded-lg border border-[#C8A45D]/40 bg-[#292626] px-4 py-3 text-sm text-[#FFF9F0] shadow-xl animate-fade-in-up"
        >
          {toast.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8A45D]" />}
          {toast.type === 'info' && <Info className="h-4 w-4 shrink-0 text-[#C8A45D]" />}
          {toast.type === 'warning' && <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />}
          <span className="flex-1 leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[#EDE2D2]/70 hover:text-[#FFF9F0] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
