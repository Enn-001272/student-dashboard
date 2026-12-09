import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { btnCls } from "../styles";

const studentLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/courses", label: "My Courses" },
  { to: "/assignments", label: "Assignments" },
  { to: "/timetable", label: "Timetable" },
  { to: "/progress", label: "Academic Progress" },
  { to: "/settings", label: "Settings" },
];

const tutorLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/courses", label: "Courses" },
  { to: "/assignments", label: "Assignments" },
  { to: "/students", label: "Students" },
  { to: "/settings", label: "Settings" },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const links = user?.role === "tutor" ? tutorLinks : studentLinks;
  return (
    <div className="min-h-screen md:grid md:grid-cols-[14rem_1fr]">
      <aside
        className={`fixed inset-y-0 left-0 z-20 flex w-56 flex-col gap-1 border-r border-line bg-surf p-4 transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="px-2 pb-5">
          <Logo />
        </div>
        <nav className="flex flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 font-medium ${
                  isActive ? "bg-pri-soft text-pri" : "text-mut hover:bg-bg"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-surf px-4 py-3 md:px-7">
          <button
            className="rounded-lg border border-line px-3 py-1 md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((o) => !o)}
          >
            ☰
          </button>
          <div className="flex-1" />
          <span className="rounded-full bg-pri-soft px-2.5 py-0.5 text-xs font-medium capitalize text-pri">{user?.role}</span>
          <span className="hidden text-sm text-mut sm:inline">{user?.name}</span>
          <div className="grid h-9 w-9 place-items-center rounded-full bg-pri font-semibold text-on-pri">
            {(user?.name?.[0] ?? "?").toUpperCase()}
          </div>
          <button className={`${btnCls} whitespace-nowrap`} onClick={logout}>
            Log out
          </button>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6 md:px-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
