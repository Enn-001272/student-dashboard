import { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import { btnPrimary, cardCls, inputCls } from "../styles";

const NOTIFS = [
  ["deadline", "Deadline reminders"],
  ["class", "Class reminders"],
  ["weekly", "Weekly summary"],
];

export default function Settings() {
  const { profile, setProfile } = useApp();
  const { user, updateName } = useAuth();
  const isTutor = user.role === "tutor";
  const [name, setName] = useState(user.name);
  const [program, setProgram] = useState(profile.program);
  const [year, setYear] = useState(profile.year);
  const [saved, setSaved] = useState(false);
  const timer = useRef(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function handleSubmit(e) {
    e.preventDefault();
    updateName(name);
    setProfile({ ...profile, program, year });
    setSaved(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-mut">Profile and preferences.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <form onSubmit={handleSubmit} className={`${cardCls} grid gap-3`}>
          <h3 className="font-semibold">Profile</h3>
          <label className="grid gap-1 text-sm font-medium">
            Display name
            <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            {isTutor ? "Department" : "Program"}
            <input className={inputCls} value={program} onChange={(e) => setProgram(e.target.value)} />
          </label>
          {!isTutor && (
            <label className="grid gap-1 text-sm font-medium">
              Year
              <input className={inputCls} value={year} onChange={(e) => setYear(e.target.value)} />
            </label>
          )}
          <div className="flex items-center gap-3">
            <button className={btnPrimary}>Save changes</button>
            {saved && <span className="text-sm text-mut">Saved</span>}
          </div>
        </form>

        <div className={cardCls}>
          <h3 className="mb-2 font-semibold">Preferences</h3>
          <div className="flex items-center justify-between border-b border-line py-3">
            <span>Appearance</span>
            <select className={`${inputCls} w-auto`} value={profile.theme} onChange={(e) => setProfile({ ...profile, theme: e.target.value })}>
              <option value="auto">Match device</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          {NOTIFS.map(([key, label]) => (
            <label key={key} className="flex cursor-pointer items-center justify-between border-b border-line py-3 last:border-0">
              <span>{label}</span>
              <input type="checkbox" checked={profile.notif[key]} onChange={(e) => setProfile({ ...profile, notif: { ...profile.notif, [key]: e.target.checked } })} />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
