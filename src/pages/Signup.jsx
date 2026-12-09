import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import AuthShell from "../components/AuthShell";
import PasswordInput from "../components/PasswordInput";
import { useAuth } from "../context/AuthContext";
import { btnPrimary, inputCls } from "../styles";

export default function Signup({ defaultRole = "student" }) {
  const { user, signup } = useAuth();
  const [role, setRole] = useState(defaultRole);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  if (user) return <Navigate to="/dashboard" replace />;

  function handleSubmit(e) {
    e.preventDefault();
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    const problem = signup({ name, email, password, role });
    if (problem) setError(problem);
  }

  return (
    <AuthShell
      title={role === "tutor" ? "Create a tutor account" : "Create your account"}
      subtitle="It takes less than a minute."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-pri hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="grid gap-3">
        <div role="radiogroup" aria-label="I am a" className="grid grid-cols-2 gap-1 rounded-lg border border-line bg-bg p-1">
          {["student", "tutor"].map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={role === r}
              onClick={() => setRole(r)}
              className={`rounded-md py-1.5 text-sm font-medium capitalize ${role === r ? "bg-surf text-pri shadow-sm" : "text-mut"}`}
            >
              {r}
            </button>
          ))}
        </div>
        <label className="grid gap-1 text-sm font-medium">
          Full name
          <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Email
          <input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Password
          <PasswordInput value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Confirm password
          <PasswordInput value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
        </label>
        {error && (
          <p role="alert" className="text-sm text-bad">
            {error}
          </p>
        )}
        <button className={`${btnPrimary} w-full`}>Sign up</button>
      </form>
    </AuthShell>
  );
}
