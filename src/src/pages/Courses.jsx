import { useState } from "react";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import StatusTag from "../components/StatusTag";
import { btnCls, btnDanger, btnPrimary, cardCls, inputCls } from "../styles";
import { clamp, statusOf } from "../utils";
function CourseForm({ initial, onSave, onCancel }) {
    const [name, setName] = useState(initial?.name ?? "");
    const [description, setDescription] = useState(initial?.description ?? "");
    const [progress, setProgress] = useState(initial?.progress ?? 0);
    const [grade, setGrade] = useState(initial?.grade ?? 0);
    function handleSubmit(e) {
        e.preventDefault();
        onSave({ name: name.trim(), description, progress: clamp(progress), grade: clamp(grade) });
    }
    return (<form onSubmit={handleSubmit} className="grid gap-3">
      <label className="grid gap-1 text-sm font-medium">
        Course name
        <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} required/>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Description
        <textarea className={inputCls} rows={2} value={description} onChange={(e) => setDescription(e.target.value)}/>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Progress (%)
        <input className={inputCls} type="number" min={0} max={100} value={progress} onChange={(e) => setProgress(Number(e.target.value))}/>
      </label>
      <label className="grid gap-1 text-sm font-medium">
        Grade (%)
        <input className={inputCls} type="number" min={0} max={100} value={grade} onChange={(e) => setGrade(Number(e.target.value))}/>
      </label>
      <div className="flex justify-end gap-2">
        <button type="button" className={btnCls} onClick={onCancel}>Cancel</button>
        <button className={btnPrimary}>Save</button>
      </div>
    </form>);
}
export default function Courses() {
    const { courses, assignments, addCourse, updateCourse, deleteCourse, courseColor, courseName } = useApp();
    const [query, setQuery] = useState("");
    const [editing, setEditing] = useState(null);
    const [viewing, setViewing] = useState(null);
    const list = courses.filter((c) => (c.name + c.description).toLowerCase().includes(query.toLowerCase()));
    function handleSave(data) {
        if (editing === "new")
            addCourse(data);
        else if (editing)
            updateCourse(editing.id, data);
        setEditing(null);
    }
    function handleDelete(c) {
        if (confirm(`Delete "${c.name}" and its assignments?`))
            deleteCourse(c.id);
    }
    const viewingAssignments = viewing ? assignments.filter((a) => a.courseId === viewing.id) : [];
    return (<div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">My Courses</h1>
          <p className="text-mut">
            {list.length} course{list.length === 1 ? "" : "s"}
          </p>
        </div>
        <div className="flex gap-2">
          <input className={`${inputCls} w-56`} placeholder="Search courses" aria-label="Search courses" value={query} onChange={(e) => setQuery(e.target.value)}/>
          <button className={btnPrimary} onClick={() => setEditing("new")}>Add course</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((course) => (<div className={cardCls} key={course.id}>
            <h2 className="font-semibold">
              <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: courseColor(course.id) }}/>
              {course.name}
            </h2>
            <p className="my-2 text-sm text-mut">{course.description}</p>
            <div className="h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full" style={{ width: `${course.progress}%`, background: courseColor(course.id) }}/>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-mut">{course.progress}% complete</span>
              <span className="flex gap-1">
                <button className={btnCls} onClick={() => setEditing(course)}>Edit</button>
                <button className={btnDanger} onClick={() => handleDelete(course)}>Delete</button>
              </span>
            </div>
            <button className={`${btnCls} mt-3`} onClick={() => setViewing(course)}>Open details</button>
          </div>))}
        {list.length === 0 && (<div className={`${cardCls} col-span-full py-8 text-center text-mut`}>
            No courses match. Try another search or add one.
          </div>)}
      </div>

      {editing && (<Modal title={editing === "new" ? "Add course" : "Edit course"} onClose={() => setEditing(null)}>
          <CourseForm initial={editing === "new" ? undefined : editing} onSave={handleSave} onCancel={() => setEditing(null)}/>
        </Modal>)}

      {viewing && (<Modal title={courseName(viewing.id)} onClose={() => setViewing(null)}>
          <p className="mb-3 text-mut">{viewing.description}</p>
          <p className="mb-3">Progress {viewing.progress}% · Grade {viewing.grade}%</p>
          <h3 className="mb-1 font-semibold">Assignments</h3>
          {viewingAssignments.map((a) => (<div key={a.id} className="flex items-center justify-between border-b border-line py-2 last:border-0">
              <span>{a.title}</span>
              <StatusTag status={statusOf(a)}/>
            </div>))}
          {viewingAssignments.length === 0 && <p className="text-mut">None yet.</p>}
          <div className="mt-4 flex justify-end">
            <button className={btnCls} onClick={() => setViewing(null)}>Close</button>
          </div>
        </Modal>)}
    </div>);
}
