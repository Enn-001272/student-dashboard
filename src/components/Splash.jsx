import { useEffect, useState } from "react";
import { APP_NAME } from "../brand";

// Shows an animated logo for a moment, then fades out to reveal the app
export default function Splash({ children }) {
  const [phase, setPhase] = useState("show"); // show -> leave -> done

  useEffect(() => {
    const leave = setTimeout(() => setPhase("leave"), 1700);
    const done = setTimeout(() => setPhase("done"), 2100);
    return () => {
      clearTimeout(leave);
      clearTimeout(done);
    };
  }, []);

  return (
    <>
      {children}
      {phase !== "done" && (
        <div className={`splash ${phase === "leave" ? "splash-leave" : ""}`} role="status" aria-label="Loading">
          <svg className="splash-mark" width="72" height="72" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect width="24" height="24" rx="6" fill="var(--pri)" />
            <path
              className="splash-cap"
              pathLength="1"
              d="M5.5 9 12 6l6.5 3L12 12 5.5 9ZM8.5 11.5v3.2c0 1 1.5 2 3.5 2s3.5-1 3.5-2v-3.2"
              stroke="var(--on-pri)"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          <div className="splash-name">{APP_NAME}</div>
          <div className="splash-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
      )}
    </>
  );
}
