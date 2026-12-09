import { useEffect } from "react";
export default function Modal({ title, onClose, children }) {
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape")
                onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onClose]);
    return (<div className="fixed inset-0 z-30 grid place-items-center bg-black/50 p-4" onMouseDown={(e) => {
            if (e.target === e.currentTarget)
                onClose();
        }}>
      <div role="dialog" aria-modal="true" aria-label={title} className="max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-surf p-5">
        <h2 className="mb-3 text-xl font-semibold">{title}</h2>
        {children}
      </div>
    </div>);
}
