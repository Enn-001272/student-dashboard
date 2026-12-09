import { useState } from "react";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import { btnCls, btnDanger, btnPrimary, inputCls } from "../styles";
import { DAYS, todayIndex } from "../utils";

const HOUR_PX = 72; // height of one hour in the grid
const COLUMNS = "3.5rem repeat(5, minmax(0, 1fr))"; // time axis + five days

const toMinutes = (t) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

// Gives every class on one day a lane, so classes that overlap sit side by side
function layoutDay(daySlots) {
  const items = daySlots
    .map((s) => {
      const [a, b] = s.time.split("–");
      return { ...s, start: toMinutes(a), end: toMinutes(b) };
    })
    .sort((x, y) => x.start - y.start || x.end - y.end);

  const out = [];
  let cluster = [];
  let clusterEnd = -1;

  const flush = () => {
    const lanes = [];
    cluster.forEach((it) => {
      let lane = lanes.findIndex((end) => end <= it.start);
      if (lane === -1) {
        lane = lanes.length;
        lanes.push(it.end);
      } else {
        lanes[lane] = it.end;
      }
      it.lane = lane;
    });
    cluster.forEach((it) => out.push({ ...it, lanes: lanes.length }));
    cluster = [];
    clusterEnd = -1;
  };

  items.forEach((it) => {
    if (cluster.length && it.start >= clusterEnd) flush();
    cluster.push(it);
    clusterEnd = Math.max(clusterEnd, it.end);
  });
  if (cluster.length) flush();
  return out;
}

function SlotForm({ initial, courses, onSave, onRemove, onCancel }) {
  const [start, end] = initial.time.split("–");
  const [day, setDay] = useState(initial.day);
  const [from, setFrom] = useState(start);
  const [to, setTo] = useState(end);
  const [courseId, setCourseId] = useState(initial.courseId);
  const [room, setRoom] = useState(initial.room);
  const [error, setError] = useState("");

  function submit(e) {
    e.preventDefault();
    if (to <= from) return setError("The end time must be after the start time.");
    onSave({ day, time: `${from}–${to}`, courseId, room: room.trim() });
  }

  return (
    <form onSubmit={submit} className="grid gap-3">
      <label className="grid gap-1 text-sm font-medium">
        Course
        <select className={inputCls} value={courseId} onChange={(e) => setCourseId(Number(e.target.value))}>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Day
        <select className={inputCls} value={day} onChange={(e) => setDay(e.target.value)}>
          {DAYS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1 text-sm font-medium">
          Starts
          <input className={inputCls} type="time" value={from} onChange={(e) => setFrom(e.target.value)} required />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Ends
          <input className={inputCls} type="time" value={to} onChange={(e) => setTo(e.target.value)} required />
        </label>
      </div>
      <label className="grid gap-1 text-sm font-medium">
        Room
        <input className={inputCls} value={room} onChange={(e) => setRoom(e.target.value)} placeholder="e.g. Lab 3" />
      </label>
      {error && <p role="alert" className="text-sm text-bad">{error}</p>}
      <div className="flex items-center justify-between gap-2">
        {onRemove ? <button type="button" className={btnDanger} onClick={onRemove}>Remove class</button> : <span />}
        <span className="flex gap-2">
          <button type="button" className={btnCls} onClick={onCancel}>Cancel</button>
          <button className={btnPrimary}>Save</button>
        </span>
      </div>
    </form>
  );
}

export default function Timetable() {
  const { slots, courses, addSlot, updateSlot, deleteSlot, courseName, courseColor } = useApp();
  const todayDay = DAYS[todayIndex()]; // undefined on weekends
  const [editing, setEditing] = useState(null); // a slot, a new draft (no id), or null
  const [selectedDay, setSelectedDay] = useState(todayDay ?? "Mon");

  function openAdd(day) {
    if (courses.length === 0) return alert("There are no courses yet.");
    setEditing({ day, time: "09:00–10:30", courseId: courses[0].id, room: "" });
  }

  function handleSave(data) {
    if (editing.id) updateSlot(editing.id, data);
    else addSlot(data);
    setEditing(null);
  }

  function handleRemove() {
    deleteSlot(editing.id);
    setEditing(null);
  }

  // Hours shown in the grid: 08:00 to 17:00 at least, wider if a class needs it
  const all = slots.flatMap((s) => s.time.split("–").map(toMinutes));
  const startHour = Math.min(8, Math.floor(Math.min(...all, 480) / 60));
  const endHour = Math.max(17, Math.ceil(Math.max(...all, 0) / 60));
  const gridHeight = (endHour - startHour) * HOUR_PX;
  const hours = Array.from({ length: endHour - startHour }, (_, i) => startHour + i);
  const lines = `repeating-linear-gradient(to bottom, var(--line) 0 1px, transparent 1px ${HOUR_PX}px)`;

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const showNow = todayDay && nowMinutes >= startHour * 60 && nowMinutes <= endHour * 60;

  const dayList = slots
    .filter((s) => s.day === selectedDay)
    .sort((a, b) => a.time.localeCompare(b.time));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Timetable</h1>
          <p className="text-mut">Your week, Monday to Friday. Select a class to edit or remove it.</p>
        </div>
        <button className={btnPrimary} onClick={() => openAdd(selectedDay)}>Add class</button>
      </div>

      {/* Wide screens: weekly grid with a time axis */}
      <div className="hidden overflow-hidden rounded-xl border border-line bg-surf shadow-sm lg:block">
        <div className="grid border-b border-line" style={{ gridTemplateColumns: COLUMNS }}>
          <div />
          {DAYS.map((d) => (
            <div key={d} className={`border-l border-line py-2.5 text-center text-sm font-medium ${d === todayDay ? "text-pri" : ""}`}>
              {d}
              {d === todayDay && <span className="ml-1.5 rounded-full bg-pri-soft px-1.5 py-0.5 text-xs">Today</span>}
            </div>
          ))}
        </div>
        <div className="grid" style={{ gridTemplateColumns: COLUMNS }}>
          <div className="relative" style={{ height: gridHeight }}>
            {hours.map((h, i) => (
              <span key={h} className="absolute right-2 text-xs tabular-nums text-mut" style={{ top: i * HOUR_PX - (i === 0 ? 0 : 8) }}>
                {String(h).padStart(2, "0")}:00
              </span>
            ))}
          </div>
          {DAYS.map((d) => (
            <div
              key={d}
              className={`relative border-l border-line ${d === todayDay ? "bg-pri-soft/40" : ""}`}
              style={{ height: gridHeight, backgroundImage: lines }}
            >
              {layoutDay(slots.filter((s) => s.day === d)).map((s) => {
                const color = courseColor(s.courseId);
                return (
                  <button
                    key={s.id}
                    type="button"
                    title={`${courseName(s.courseId)}, ${s.time}`}
                    onClick={() => setEditing(slots.find((x) => x.id === s.id))}
                    className="absolute cursor-pointer overflow-hidden rounded-lg border-0 border-l-4 px-2 py-1.5 text-left text-xs leading-snug text-ink hover:brightness-95 focus-visible:outline-2 focus-visible:outline-pri"
                    style={{
                      top: ((s.start - startHour * 60) / 60) * HOUR_PX + 1,
                      height: ((s.end - s.start) / 60) * HOUR_PX - 2,
                      left: `calc(${(s.lane / s.lanes) * 100}% + 3px)`,
                      width: `calc(${100 / s.lanes}% - 6px)`,
                      borderColor: color,
                      background: `color-mix(in srgb, ${color} 18%, var(--surf))`,
                    }}
                  >
                    <span className="block text-[13px] font-medium" style={{ overflowWrap: "anywhere" }}>{courseName(s.courseId)}</span>
                    <span className="block text-mut tabular-nums">{s.time}</span>
                    {s.room && <span className="block text-mut">{s.room}</span>}
                  </button>
                );
              })}
              {d === todayDay && showNow && (
                <div className="pointer-events-none absolute inset-x-0 z-10 h-0.5 bg-bad" style={{ top: ((nowMinutes - startHour * 60) / 60) * HOUR_PX }} aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Narrow screens: pick a day, see its classes */}
      <div className="lg:hidden">
        <div role="tablist" aria-label="Day" className="mb-3 grid grid-cols-5 gap-1 rounded-lg border border-line bg-surf p-1">
          {DAYS.map((d) => (
            <button
              key={d}
              role="tab"
              aria-selected={selectedDay === d}
              onClick={() => setSelectedDay(d)}
              className={`cursor-pointer rounded-md border-0 py-1.5 text-sm font-medium ${selectedDay === d ? "bg-pri-soft text-pri" : "bg-transparent text-mut"}`}
            >
              {d}
              {d === todayDay && <span className="ml-1 text-pri" aria-label="today">•</span>}
            </button>
          ))}
        </div>
        <div className="grid gap-2">
          {dayList.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setEditing(s)}
              className="flex w-full cursor-pointer items-stretch gap-3 rounded-xl border border-line bg-surf p-3 text-left hover:bg-bg"
            >
              <span className="w-1 shrink-0 rounded-full" style={{ background: courseColor(s.courseId) }} />
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{courseName(s.courseId)}</span>
                <span className="block text-sm text-mut">{s.room || "No room set"}</span>
              </span>
              <span className="shrink-0 text-sm tabular-nums text-mut">{s.time}</span>
            </button>
          ))}
          {dayList.length === 0 && (
            <div className="rounded-xl border border-line bg-surf p-6 text-center text-mut">
              No classes on {selectedDay}.
              <div className="mt-3">
                <button className={btnCls} onClick={() => openAdd(selectedDay)}>Add a class</button>
              </div>
            </div>
          )}
        </div>
      </div>

      {editing && (
        <Modal title={editing.id ? "Edit class" : "Add class"} onClose={() => setEditing(null)}>
          <SlotForm
            initial={editing}
            courses={courses}
            onSave={handleSave}
            onRemove={editing.id ? handleRemove : undefined}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}
    </div>
  );
}
