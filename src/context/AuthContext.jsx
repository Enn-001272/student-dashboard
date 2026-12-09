import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { DEMO_USERS } from "./seed";

const AuthContext = createContext(null);

// DEMO LOGIN: accounts live in this browser's localStorage (no server).
// A real platform would use a backend and never store plain passwords.
export function AuthProvider({ children }) {
  const [users, setUsers] = useLocalStorage("sr-users", DEMO_USERS);
  const [session, setSession] = useLocalStorage("sr-session", null); // email of the signed-in user

  // Make sure the two demo accounts always exist
  useEffect(() => {
    setUsers((prev) => {
      const missing = DEMO_USERS.filter((d) => !prev.some((u) => u.email === d.email));
      return missing.length ? [...prev, ...missing] : prev;
    });
  }, [setUsers]);

  const found = users.find((u) => u.email === session);
  const user = found ? { ...found, role: found.role ?? "student" } : null;

  // Everyone's name and role, without passwords (tutors use this to see students)
  const directory = users.map(({ password: _pw, ...rest }) => ({ ...rest, role: rest.role ?? "student" }));

  // Each function returns an error message, or null when it worked.
  function signup({ name, email, password, role }) {
    const clean = email.trim().toLowerCase();
    if (users.some((u) => u.email === clean)) return "An account with this email already exists.";
    setUsers([...users, { name: name.trim(), email: clean, password, role }]);
    setSession(clean);
    return null;
  }

  function login({ email, password }) {
    const clean = email.trim().toLowerCase();
    const match = users.find((u) => u.email === clean && u.password === password);
    if (!match) return "Wrong email or password.";
    setSession(clean);
    return null;
  }

  const logout = () => setSession(null);

  const updateName = (name) =>
    setUsers((prev) => prev.map((u) => (u.email === session ? { ...u, name: name.trim() } : u)));

  return (
    <AuthContext.Provider value={{ user, directory, signup, login, logout, updateName }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
