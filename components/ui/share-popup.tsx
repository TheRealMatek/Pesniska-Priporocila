"use client";
import React, { useEffect, useRef } from "react";
import { Copy } from "lucide-react";

interface SharePopupProps {
  value: string;
  copied: boolean;
  onCopy: () => void;
  onClose: () => void;
}

export const SharePopup: React.FC<SharePopupProps> = ({
  value,
  copied,
  onCopy,
  onClose,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClick);
    // Focus/select input on mount
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 100);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  return (
    <div
      ref={popupRef}
      className="absolute right-0 top-10 z-50 min-w-[260px] rounded border bg-card p-4 shadow-xl flex flex-col gap-2"
    >
      <label className="text-xs mb-1">Povezava za deljenje:</label>
      <div className="flex items-center gap-2">
        <input
          ref={inputRef}
          type="text"
          className="w-full rounded border px-2 py-1 text-xs bg-background"
          value={value}
          readOnly
          onFocus={(e) => e.target.select()}
        />
        <button
          className="rounded p-2 hover:bg-primary/20 transition-colors"
          onClick={onCopy}
          type="button"
          title="Kopiraj povezavo"
        >
          <Copy className="h-4 w-4 text-primary" />
        </button>
      </div>
      {copied && <span className="text-xs text-green-600">Kopirano!</span>}
    </div>
  );
};
