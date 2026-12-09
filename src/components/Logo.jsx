import { Link } from "react-router-dom";
import { APP_NAME } from "../brand";

export default function Logo({ to = "/" }) {
  return (
    <Link to={to} className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect width="24" height="24" rx="6" fill="var(--pri)" />
        <path
          d="M5.5 9 12 6l6.5 3L12 12 5.5 9ZM8.5 11.5v3.2c0 1 1.5 2 3.5 2s3.5-1 3.5-2v-3.2"
          stroke="var(--on-pri)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-lg font-semibold tracking-tight">{APP_NAME}</span>
    </Link>
  );
}
