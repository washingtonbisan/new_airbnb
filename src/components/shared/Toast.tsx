"use client";

import React, { useEffect } from "react";
// import { useToast } from "@/contexts/ToastContext";
import { useToast } from "@/src/context/ToastContext";
import {
  IoCheckmarkCircle,
  IoAlertCircle,
  IoInformation,
  IoWarning,
  IoClose,
} from "react-icons/io5";

const toastIcons = {
  success: IoCheckmarkCircle,
  error: IoAlertCircle,
  info: IoInformation,
  warning: IoWarning,
};

const toastStyles = {
  success: "bg-green-50 text-green-800 border-green-200",
  error: "bg-red-50 text-red-800 border-red-200",
  info: "bg-blue-50 text-blue-800 border-blue-200",
  warning: "bg-yellow-50 text-yellow-800 border-yellow-200",
};

const Toast: React.FC = () => {
  const { toasts, hideToast } = useToast();

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => {
        const Icon = toastIcons[toast.type];

        return (
          <div
            key={toast.id}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg
              animate-slide-up ${toastStyles[toast.type]}
            `}
          >
            <Icon size={20} className="flex-shrink-0" />
            <p className="text-sm font-medium">{toast.message}</p>
            <button
              onClick={() => hideToast(toast.id)}
              className="ml-4 p-1 hover:bg-black/5 rounded-full transition-colors"
            >
              <IoClose size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Toast;
