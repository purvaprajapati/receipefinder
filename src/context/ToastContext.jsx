import { createContext, useState, useContext, useCallback } from 'react';
import { FiCheckCircle, FiAlertTriangle, FiInfo, FiX, FiBell } from 'react-icons/fi';

const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type, duration }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      
      {/* Toast Render Portal */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-xl shadow-lg border backdrop-blur-md transition-all duration-300 transform translate-y-0 animate-slide-in
              ${
                toast.type === 'success'
                  ? 'bg-green-50/90 border-green-200 text-green-800 dark:bg-green-950/90 dark:border-green-850 dark:text-green-200'
                  : toast.type === 'warning'
                  ? 'bg-amber-50/90 border-amber-200 text-amber-800 dark:bg-amber-950/90 dark:border-amber-850 dark:text-amber-200'
                  : toast.type === 'error'
                  ? 'bg-red-50/90 border-red-200 text-red-800 dark:bg-red-950/90 dark:border-red-850 dark:text-red-200'
                  : toast.type === 'reminder'
                  ? 'bg-purple-50/90 border-purple-200 text-purple-800 dark:bg-purple-950/90 dark:border-purple-850 dark:text-purple-200'
                  : 'bg-blue-50/90 border-blue-200 text-blue-800 dark:bg-blue-950/90 dark:border-blue-850 dark:text-blue-200'
              }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl shrink-0">
                {toast.type === 'success' && <FiCheckCircle />}
                {toast.type === 'warning' && <FiAlertTriangle />}
                {toast.type === 'error' && <FiAlertTriangle className="text-red-500" />}
                {toast.type === 'reminder' && <FiBell className="animate-bounce" />}
                {toast.type === 'info' && <FiInfo />}
              </span>
              <p className="text-sm font-medium">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
            >
              <FiX className="text-lg" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
