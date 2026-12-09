import { useState } from "react";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import Modal from "../components/Modal";
import StatusTag from "../components/StatusTag";
import { btnCls, btnDanger, btnPrimary, cardCls, inputCls } from "../styles";
import { statusOf } from "../utils";

function CourseForm({ initial, onSave, onCancel }) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");

  function handleSubmit(e) {
    e.preventDefault();
    onSave({ name: name.trim(), description });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3">
      <label className="grid gap-1 text-sm font-medium">
        Course name
        <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} required />
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Description
        <textarea className={inputCls} rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
      </label>
      <div className="flex justify-end gap-2">
        <button type="button" className={btnCls} onClick={onCancel}>Cancel</button>
        <button className={btnPrimary}>Save</button>
      </div>
    </form>
  );
}

export default function Courses() {
  const { courses, assignments, submissions, addCourse, updateCourse, deleteCourse, courseColor, courseProgress, courseGrade, isDone } = useApp();
  const { user } = useAuth();
  const isTutor = user.role === "tutor";
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null); // a course, "new", or null
  const [viewing, setViewing] = useState(null);

  const list = courses.filter((c) => (c.name + c.description).toLowerCase().includes(query.toLowerCase()));

  function handleSave(data) {
    if (editing === "new") addCourse(data);
    else if (editing) updateCourse(editing.id, data);
    setEditing(null);
  }

  function handleDelete(c) {
    if (confirm(`Delete "${c.name}" and its assignments?`)) deleteCourse(c.id);
  }

  const viewingAssignments = viewing ? assignments.filter((a) => a.courseId === viewing.id) : [];
  const grade = viewing ? courseGrade(viewing.id) : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{isTutor ? "Courses" : "My Courses"}</h1>
          <p className="text-mut">
            {list.length} course{list.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex gap-2">
          <input className={`${inputCls} w-56`} placeholder="Search courses" aria-label="Search courses" value={query} onChange={(e) => setQuery(e.target.value)} />
          {isTutor && <button className={btnPrimary} onClick={() => setEditing("new")}>Add course</button>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((course) => {
          const count = assignments.filter((a) => a.courseId === course.id).length;
          const progress = courseProgress(course.id);
          return (
            <div className={cardCls} key={course.id}>
              <h2 className="font-semibold">
                <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: courseColor(course.id) }} />
                {course.name}
              </h2>
              <p className="my-2 text-sm text-mut">{course.description}</p>
              {isTutor ? (
                <p className="text-sm text-mut">{count} assignment{count === 1 ? "" : "s"}</p>
              ) : (
                <>
                  <div className="h-2 overflow-hidden rounded-full bg-line">
                    <div className="h-full rounded-full" style={{ width: `${progress}%`, background: courseColor(course.id) }} />
                  </div>
                  <p className="mt-2 text-sm text-mut">{progress}% of work submitted</p>
                </>
              )}
              <div className="mt-3 flex flex-wrap gap-1">
                <button className={btnCls} onClick={() => setViewing(course)}>Open details</button>
                {isTutor && (
                  <>
                    <button className={btnCls} onClick={() => setEditing(course)}>Edit</button>
                    <button className={btnDanger} onClick={() => handleDelete(course)}>Delete</button>
                  </>
                )}
              </div>
            </div>
          );
        })}
        {list.length === 0 && (
          <div className={`${cardCls} col-span-full py-8 text-center text-mut`}>
            No courses match.{isTutor ? " Try another search or add one." : ""}
          </div>
        )}
      </div>

      {editing && (
        <Modal title={editing === "new" ? "Add course" : "Edit course"} onClose={() => setEditing(null)}>
          <CourseForm initial={editing === "new" ? undefined : editing} onSave={handleSave} onCancel={() => setEditing(null)} />
        </Modal>
      )}

      {viewing && (
        <Modal title={viewing.name} onClose={() => setViewing(null)}>
          <p className="mb-3 text-mut">{viewing.description}</p>
          {!isTutor && (
            <p className="mb-3">
              Progress {courseProgress(viewing.id)}% · Grade {grade == null ? "not graded yet" : `${grade}%`}
            </p>
          )}
          <h3 className="mb-1 font-semibold">Assignments</h3>
          {viewingAssignments.map((a) => (
            <div key={a.id} className="flex items-center justify-between border-b border-line py-2 last:border-0">
              <span>{a.title}</span>
              {isTutor ? (
                <span className="text-sm text-mut">{submissions.filter((s) => s.assignmentId === a.id).length} submitted</span>
              ) : (
                <StatusTag status={statusOf(a, isDone(a.id))} />
              )}
            </div>
          ))}
          {viewingAssignments.length === 0 && <p className="text-mut">None yet.</p>}
          <div className="mt-4 flex justify-end">
            <button className={btnCls} onClick={() => setViewing(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
