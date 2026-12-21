import React, { useState } from 'react';
import { FixIdBadge } from './FixIdBadge';

interface FixIdBadgeProps {
  fixId?: string | null;
  className?: string;
}

export function FixIdBadge({ fixId, className = '' }: FixIdBadgeProps) {
  const [copied, setCopied] = useState(false);

  if (!fixId) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fixId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback สำหรับเบราว์เซอร์ที่บล็อก clipboard API
      const textarea = document.createElement('textarea');
      textarea.value = fixId;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white/80 px-3.5 py-2.5 text-xs shadow-sm ${className}`}
    >
      <div className="min-w-0">
        <span className="block text-[10px] font-semibold uppercase tracking-wider text-gray-400">
          Fix ID
        </span>
        <span className="block truncate font-mono text-sm font-bold text-gray-800 select-all">
          {fixId}
        </span>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className={`shrink-0 rounded-xl border px-3 py-1.5 font-semibold transition-colors ${
          copied
            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
            : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
        }`}
      >
        {copied ? 'คัดลอกแล้ว ✓' : 'คัดลอก'}
      </button>
    </div>
  );
}
