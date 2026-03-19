"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
}

export default function Toast({ message, visible, onClose }: ToastProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!visible) return null;

  return (
    <div className="fixed top-24 right-6 z-50 animate-fade-up">
      <div className="bg-dark-deep text-cream px-6 py-4 rounded-lg shadow-xl border border-gold/30 flex items-center gap-3">
        <span className="text-green-400">✓</span>
        <p className="text-sm">{message}</p>
        <button onClick={onClose} className="text-cream-dark/50 hover:text-cream ml-2">✕</button>
      </div>
    </div>
  );
}
