import { useState } from "react";
import { useApp } from "../context/AppContext";
import Modal from "../components/Modal";
import StatusTag from "../components/StatusTag";
import FileList from "../components/FileList";
import { btnCls, btnPrimary, cardCls, inputCls } from "../styles";
import { MAX_FILES, MAX_FILE_BYTES, formatDate, formatSize, readFile, statusOf } from "../utils";

const FILTERS = ["all", "pending", "completed", "overdue"];

function SubmitForm({ assignment, existing, onClose }) {
  const { submitWork } = useApp();
  const [note, setNote] = useState(existing?.note ?? "");
  const [files, setFiles] = useState(existing?.files ?? []);
  const [error, setError] = useState("");

  async function pick(e) {
    const picked = [...e.target.files];
    e.target.value = "";
    const next = [...files];
    for (const f of picked) {
      if (next.length >= MAX_FILES) return setError(`You can attach up to ${MAX_FILES} files.`);
      if (f.size > MAX_FILE_BYTES) return setError(`${f.name} is larger than ${formatSize(MAX_FILE_BYTES)}.`);
      next.push(await readFile(f));
    }
    setFiles(next);
    setError("");
  }

  function submit(e) {
    e.preventDefault();
    if (files.length === 0 && !note.trim()) return setError("Attach a file or write a note.");
    submitWork(assignment.id, { note: note.trim(), files });
    onClose();
  }

  return (
    <form onSubmit={submit} className="grid gap-3">
      <p className="text-sm text-mut">{assignment.description}</p>
      <label className="grid gap-1 text-sm font-medium">
        Files (up to {MAX_FILES}, {formatSize(MAX_FILE_BYTES)} each)
        <input id="work-files" className={inputCls} type="file" multiple onChange={pick} />
      </label>
      {files.length > 0 && (
        <ul className="grid gap-1">
          {files.map((f, i) => (
            <li key={i} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-bg px-3 py-1.5 text-sm">
              <span className="min-w-0 truncate">{f.name} <span className="text-mut">({formatSize(f.size)})</span></span>
              <button type="button" className="text-bad hover:underline" onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      <label className="grid gap-1 text-sm font-medium">
        Note to your tutor (optional)
        <textarea className={inputCls} rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      {error && <p role="alert" className="text-sm text-bad">{error}</p>}
      <div className="flex justify-end gap-2">
        <button type="button" className={btnCls} onClick={onClose}>Cancel</button>
        <button className={btnPrimary}>{existing ? "Resubmit" : "Submit"}</button>
      </div>
    </form>
  );
}

export default function Assignments() {
  const { assignments, mySubmission, courseName } = useApp();
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [working, setWorking] = useState(null); // assignment being submitted
  const [viewing, setViewing] = useState(null); // assignment whose submission is open

  const q = query.toLowerCase();
  const list = assignments
    .filter((a) => filter === "all" || statusOf(a, Boolean(mySubmission(a.id))) === filter)
    .filter((a) => (a.title + a.description + courseName(a.courseId)).toLowerCase().includes(q))
    .sort((a, b) => a.due.localeCompare(b.due));

  const viewingSub = viewing ? mySubmission(viewing.id) : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Assignments</h1>
          <p className="text-mut">Submit your work before the deadline.</p>
        </div>
        <input className={`${inputCls} w-56`} placeholder="Search assignments" aria-label="Search assignments" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-lg border px-3 py-1.5 text-sm font-medium capitalize ${filter === f ? "border-pri bg-pri-soft text-pri" : "border-line bg-surf"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className={cardCls}>
        {list.map((a) => {
          const sub = mySubmission(a.id);
          const graded = sub && typeof sub.grade === "number";
          return (
            <div key={a.id} className="flex flex-wrap items-center gap-3 border-b border-line py-3 last:border-0">
              <div className="min-w-0 flex-1">
                <b className={sub ? "text-mut" : ""}>{a.title}</b>
                <div className="text-sm text-mut">{courseName(a.courseId)} · due {formatDate(a.due)}</div>
              </div>
              <StatusTag status={statusOf(a, Boolean(sub))} label={graded ? `graded ${sub.grade}%` : sub ? "submitted" : undefined} />
              <span className="flex gap-1">
                {sub && <button className={btnCls} onClick={() => setViewing(a)}>View</button>}
                {!graded && (
                  <button className={sub ? btnCls : btnPrimary} onClick={() => setWorking(a)}>
                    {sub ? "Resubmit" : "Submit work"}
                  </button>
                )}
              </span>
            </div>
          );
        })}
        {list.length === 0 && <p className="py-8 text-center text-mut">Nothing here. Try another filter.</p>}
      </div>

      {working && (
        <Modal title={working.title} onClose={() => setWorking(null)}>
          <SubmitForm assignment={working} existing={mySubmission(working.id)} onClose={() => setWorking(null)} />
        </Modal>
      )}

      {viewing && viewingSub && (
        <Modal title={viewing.title} onClose={() => setViewing(null)}>
          <p className="mb-2 text-sm text-mut">
            Submitted {new Date(viewingSub.submittedAt).toLocaleString("en", { dateStyle: "medium", timeStyle: "short" })}
          </p>
          {viewingSub.note && <p className="mb-3">{viewingSub.note}</p>}
          <FileList files={viewingSub.files} />
          <div className="mt-4 rounded-lg border border-line bg-bg p-3 text-sm">
            {typeof viewingSub.grade === "number" ? (
              <>
                <b>Grade: {viewingSub.grade}%</b>
                {viewingSub.feedback && <p className="mt-1">{viewingSub.feedback}</p>}
              </>
            ) : (
              <span className="text-mut">Waiting for your tutor to grade this.</span>
            )}
          </div>
          <div className="mt-4 flex justify-end">
            <button className={btnCls} onClick={() => setViewing(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
