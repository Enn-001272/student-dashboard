import { useState } from "react";
import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import FileList from "./FileList";
import { btnPrimary, inputCls } from "../styles";

// One student's submission, with a form for the tutor to grade it
export default function SubmissionCard({ submission }) {
  const { assignments, gradeSubmission, courseName } = useApp();
  const { directory } = useAuth();
  const [grade, setGrade] = useState(submission.grade ?? "");
  const [feedback, setFeedback] = useState(submission.feedback ?? "");
  const [msg, setMsg] = useState("");

  const assignment = assignments.find((a) => a.id === submission.assignmentId);
  const student = directory.find((u) => u.email === submission.student);

  function save(e) {
    e.preventDefault();
    const g = Number(grade);
    if (grade === "" || Number.isNaN(g) || g < 0 || g > 100) {
      setMsg("Enter a grade from 0 to 100.");
      return;
    }
    gradeSubmission(submission.id, { grade: g, feedback: feedback.trim() });
    setMsg("Saved");
  }

  return (
    <div className="rounded-xl border border-line bg-surf p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="font-medium">{student?.name ?? submission.student}</div>
          <div className="text-sm text-mut">
            {assignment ? `${assignment.title} · ${courseName(assignment.courseId)}` : "Deleted assignment"}
          </div>
        </div>
        <span className="text-xs text-mut">{new Date(submission.submittedAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short" })}</span>
      </div>
      {submission.note && <p className="mt-2 text-sm">{submission.note}</p>}
      <div className="mt-2">
        <FileList files={submission.files} />
        {submission.files.length === 0 && !submission.note && <p className="text-sm text-mut">No files or note.</p>}
      </div>
      <form onSubmit={save} className="mt-3 grid gap-2 sm:grid-cols-[6rem_1fr_auto] sm:items-end">
        <label className="grid gap-1 text-sm font-medium">
          Grade (%)
          <input className={inputCls} type="number" min={0} max={100} value={grade} onChange={(e) => { setGrade(e.target.value); setMsg(""); }} />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Feedback
          <input className={inputCls} value={feedback} onChange={(e) => { setFeedback(e.target.value); setMsg(""); }} placeholder="Optional comment" />
        </label>
        <button className={btnPrimary}>{submission.grade == null ? "Save grade" : "Update"}</button>
      </form>
      {msg && (
        <p role="status" className={`mt-2 text-sm ${msg === "Saved" ? "text-ok" : "text-bad"}`}>
          {msg}
        </p>
      )}
    </div>
  );
}
