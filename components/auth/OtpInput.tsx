"use client";

import { useRef } from "react";

export default function OtpInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const inputs = Array.from({ length: 6 });
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>, index: number) {
    const digit = e.target.value.replace(/\D/g, ""); // digits only

    const newOtp =
      value.substring(0, index) + digit + value.substring(index + 1);

    onChange(newOtp);

    if (digit && index < 5) refs.current[index + 1]?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>, index: number) {
    if (e.key === "Backspace" && !value[index] && index > 0) {
      refs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent<HTMLInputElement>) {
    const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (paste.length === 6) {
      onChange(paste);
      refs.current[5]?.focus();
    }
  }

  return (
    <div className="flex justify-center gap-3">
      {inputs.map((_, idx) => {
        const isActive = value.length === idx;

        return (
          <input
            key={idx}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            value={value[idx] || ""}
            maxLength={1}
            onChange={(e) => handleChange(e, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onPaste={handlePaste}
            className={`
              w-12 h-12 text-center text-xl rounded-xl border transition
              bg-gray-50 shadow-sm
              outline-none
              ${isActive ? "border-indigo-600 ring-2 ring-indigo-300" : "border-gray-300"}
              focus:border-indigo-600 focus:ring-2 focus:ring-indigo-300
            `}
          />
        );
      })}
    </div>
  );
}
