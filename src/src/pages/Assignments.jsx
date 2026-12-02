import { useState } from "react";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import StatusTag from "../components/StatusTag";
import { btnCls, btnDanger, btnPrimary, cardCls, inputCls } from "../styles";
import { formatDate, isoDate, statusOf } from "../utils";
const FILTERS = ["all", "pending", "completed", "overdue"];
function AssignmentForm({ courses, initial, onSave, onCancel }) {
    const [title, setTitle] = useState(initial?.title ?? "");
    const [description, setDescription] = useState(initial?.description ?? "");
    const [courseId, setCourseId] = useState(initial?.courseId ?? courses[0]?.id ?? 0);
    const [due, setDue] = useState(initial?.due ?? isoDate(7));
    function handleSubmit(e) {
        e.preventDefault();
        onSave({ title: title.trim(), description, courseId, due });
    }
    return (<form onSubmit={handleSubmit} className="grid gap-3">
      <label className="grid gap-1 text-sm font-medium">
        Title
        <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} required/>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Description
        <textarea className={inputCls} rows={2} value={description} onChange={(e) => setDescription(e.target.value)}/>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Course
        <select className={inputCls} value={courseId} onChange={(e) => setCourseId(Number(e.target.value))}>
          {courses.map((c) => (<option key={c.id} value={c.id}>{c.name}</option>))}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Deadline
        <input className={inputCls} type="date" value={due} onChange={(e) => setDue(e.target.value)} required/>
      </label>
      <div className="flex justify-end gap-2">
        <button type="button" className={btnCls} onClick={onCancel}>Cancel</button>
        <button className={btnPrimary}>Save</button>
      </div>
    </form>);
}
export default function Assignments() {
    const { courses, assignments, addAssignment, updateAssignment, deleteAssignment, toggleAssignment, courseName } = useApp();
    const [filter, setFilter] = useState("all");
    const [query, setQuery] = useState("");
    const [editing, setEditing] = useState(null);
    const q = query.toLowerCase();
    const list = assignments
        .filter((a) => filter === "all" || statusOf(a) === filter)
        .filter((a) => (a.title + a.description + courseName(a.courseId)).toLowerCase().includes(q))
        .sort((a, b) => a.due.localeCompare(b.due));
    function openAdd() {
        if (courses.length === 0) {
            alert("Add a course first.");
            return;
        }
        setEditing("new");
    }
    function handleSave(data) {
        if (editing === "new")
            addAssignment(data);
        else if (editing)
            updateAssignment(editing.id, data);
        setEditing(null);
    }
    return (<div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Assignments</h1>
          <p className="text-mut">Track deadlines and mark work as done.</p>
        </div>
        <div className="flex gap-2">
          <input className={`${inputCls} w-56`} placeholder="Search assignments" aria-label="Search assignments" value={query} onChange={(e) => setQuery(e.target.value)}/>
          <button className={btnPrimary} onClick={openAdd}>Add assignment</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (<button key={f} onClick={() => setFilter(f)} className={`rounded-lg border px-3 py-1.5 text-sm font-medium capitalize ${filter === f ? "border-pri bg-pri-soft text-pri" : "border-line bg-surf"}`}>
            {f}
          </button>))}
      </div>

      <div className={cardCls}>
        {list.map((a) => (<div key={a.id} className="flex flex-wrap items-center gap-3 border-b border-line py-3 last:border-0">
            <label className="flex flex-1 cursor-pointer items-center gap-3">
              <input type="checkbox" checked={a.done} onChange={() => toggleAssignment(a.id)}/>
              <span>
                <b className={a.done ? "text-mut line-through" : ""}>{a.title}</b>
                <div className="text-sm text-mut">
                  {courseName(a.courseId)} · due {formatDate(a.due)}
                </div>
              </span>
            </label>
            <StatusTag status={statusOf(a)}/>
            <span className="flex gap-1">
              <button className={btnCls} onClick={() => setEditing(a)}>Edit</button>
              <button className={btnDanger} onClick={() => confirm("Delete this assignment?") && deleteAssignment(a.id)}>
                Delete
              </button>
            </span>
          </div>))}
        {list.length === 0 && (<p className="py-8 text-center text-mut">Nothing here. Change the filter or add an assignment.</p>)}
      </div>

      {editing && (<Modal title={editing === "new" ? "Add assignment" : "Edit assignment"} onClose={() => setEditing(null)}>
          <AssignmentForm courses={courses} initial={editing === "new" ? undefined : editing} onSave={handleSave} onCancel={() => setEditing(null)}/>
        </Modal>)}
    </div>);
}
