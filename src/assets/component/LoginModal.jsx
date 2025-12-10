import React from "react";

export default function LoginModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-[400px] h-[300px] rounded-xl relative">
        {/* Dấu X đóng modal */}
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-3xl leading-none"
        >
          ×
        </button>
      </div>
    </div>
  );
}
