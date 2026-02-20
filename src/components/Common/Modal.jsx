import { X } from "lucide-react";
import React, { useEffect } from "react";

export default function Modal({ children, isOpen, onClose }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 overflow-hidden flex items-center justify-center bg-black/60 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      <div className="relative bg-white rounded-2xl w-[700px] p-6 z-10">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 z-999"
        >
          <X />
        </button>

        {children}
      </div>
    </div>
  );
}
