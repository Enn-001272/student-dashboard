import { useState } from "react";
import { inputCls } from "../styles";

// A password field with a button that shows or hides what you typed
export default function PasswordInput({ value, onChange, autoComplete, id }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        id={id}
        className={`${inputCls} pr-11`}
        type={visible ? "text" : "password"}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="absolute inset-y-0 right-0 grid w-10 cursor-pointer place-items-center rounded-r-lg border-0 bg-transparent p-0 text-mut hover:text-ink focus-visible:outline-2 focus-visible:outline-pri"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {visible ? (
            <>
              <path d="M3 3l18 18" />
              <path d="M10.6 6.1A10.7 10.7 0 0 1 12 6c5.5 0 9 6 9 6a15.6 15.6 0 0 1-2.9 3.6M6.5 7.6A15.6 15.6 0 0 0 3 12s3.5 6 9 6c1.4 0 2.6-.4 3.7-.9" />
              <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
            </>
          ) : (
            <>
              <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z" />
              <circle cx="12" cy="12" r="3" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}
