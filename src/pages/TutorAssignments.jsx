import { useState } from "react";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import SubmissionCard from "../components/SubmissionCard";
import { btnCls, btnDanger, btnPrimary, cardCls, inputCls } from "../styles";
import { formatDate, isoDate } from "../utils";

function AssignmentForm({ courses, initial, onSave, onCancel }) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [courseId, setCourseId] = useState(initial?.courseId ?? courses[0]?.id);
  const [due, setDue] = useState(initial?.due ?? isoDate(7));

  function submit(e) {
    e.preventDefault();
    onSave({ title: title.trim(), description, courseId, due });
  }

  return (
    <form onSubmit={submit} className="grid gap-3">
      <label className="grid gap-1 text-sm font-medium">
        Title
        <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} required />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Instructions
        <textarea className={inputCls} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Course
        <select className={inputCls} value={courseId} onChange={(e) => setCourseId(Number(e.target.value))}>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Deadline
        <input className={inputCls} type="date" value={due} onChange={(e) => setDue(e.target.value)} required />
      </label>
      <div className="flex justify-end gap-2">
        <button type="button" className={btnCls} onClick={onCancel}>Cancel</button>
        <button className={btnPrimary}>Save</button>
      </div>
    </form>
  );
}

export default function TutorAssignments() {
  const { courses, assignments, submissions, addAssignment, updateAssignment, deleteAssignment, courseName } = useApp();
  const [editing, setEditing] = useState(null);
  const [reviewing, setReviewing] = useState(null); // assignment whose submissions are open

  const list = [...assignments].sort((a, b) => a.due.localeCompare(b.due));
  const reviewList = reviewing ? submissions.filter((s) => s.assignmentId === reviewing.id) : [];

  function openAdd() {
    if (courses.length === 0) return alert("Add a course first.");
    setEditing("new");
  }

  function handleSave(data) {
    if (editing === "new") addAssignment(data);
    else updateAssignment(editing.id, data);
    setEditing(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Assignments</h1>
          <p className="text-mut">Create work for your students and grade what they submit.</p>
        </div>
        <button className={btnPrimary} onClick={openAdd}>New assignment</button>
      </div>

      <div className={cardCls}>
        {list.map((a) => {
          const subs = submissions.filter((s) => s.assignmentId === a.id);
          const graded = subs.filter((s) => s.grade != null).length;
          return (
            <div key={a.id} className="flex flex-wrap items-center gap-3 border-b border-line py-3 last:border-0">
              <div className="min-w-0 flex-1">
                <b>{a.title}</b>
                <div className="text-sm text-mut">{courseName(a.courseId)} · due {formatDate(a.due)}</div>
              </div>
              <span className="text-sm text-mut">{subs.length} submitted · {graded} graded</span>
              <span className="flex gap-1">
                <button className={btnCls} onClick={() => setReviewing(a)}>Submissions</button>
                <button className={btnCls} onClick={() => setEditing(a)}>Edit</button>
                <button className={btnDanger} onClick={() => confirm("Delete this assignment and its submissions?") && deleteAssignment(a.id)}>Delete</button>
              </span>
            </div>
          );
        })}
        {list.length === 0 && <p className="py-8 text-center text-mut">No assignments yet.</p>}
      </div>

      {editing && (
        <Modal title={editing === "new" ? "New assignment" : "Edit assignment"} onClose={() => setEditing(null)}>
          <AssignmentForm courses={courses} initial={editing === "new" ? undefined : editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        </Modal>
      )}

      {reviewing && (
        <Modal title={`Submissions: ${reviewing.title}`} onClose={() => setReviewing(null)}>
          <div className="grid gap-3">
            {reviewList.map((s) => <SubmissionCard key={s.id} submission={s} />)}
            {reviewList.length === 0 && <p className="text-mut">No one has submitted yet.</p>}
          </div>
          <div className="mt-4 flex justify-end">
            <button className={btnCls} onClick={() => setReviewing(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
