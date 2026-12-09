import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import StatCard from "../components/StatCard";
import SubmissionCard from "../components/SubmissionCard";
import { cardCls } from "../styles";
import { formatDate, isoDate } from "../utils";

export default function TutorDashboard() {
  const { courses, assignments, submissions, courseName } = useApp();
  const { user, directory } = useAuth();

  const students = directory.filter((u) => u.role === "student");
  const waiting = submissions
    .filter((s) => s.grade == null)
    .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  const upcoming = [...assignments].filter((a) => a.due >= isoDate()).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Welcome, {user.name}</h1>
        <p className="text-mut">
          {waiting.length === 0 ? "Nothing is waiting for grading." : `${waiting.length} submission${waiting.length === 1 ? " is" : "s are"} waiting for grading.`}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard hero value={waiting.length} label="Waiting for grading" />
        <StatCard value={students.length} label="Students" />
        <StatCard value={courses.length} label="Courses" />
        <StatCard value={assignments.length} label="Assignments" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-3">
          <h2 className="font-semibold">Needs grading</h2>
          {waiting.slice(0, 5).map((s) => <SubmissionCard key={s.id} submission={s} />)}
          {waiting.length === 0 && <div className={`${cardCls} py-8 text-center text-mut`}>All caught up.</div>}
        </div>

        <div className={`${cardCls} self-start`}>
          <h3 className="mb-2 font-semibold">Upcoming deadlines</h3>
          {upcoming.map((a) => (
            <div key={a.id} className="flex items-center justify-between border-b border-line py-2 last:border-0">
              <div>
                {a.title}
                <div className="text-sm text-mut">{courseName(a.courseId)}</div>
              </div>
              <span className="text-sm text-mut">{formatDate(a.due)}</span>
            </div>
          ))}
          {upcoming.length === 0 && <p className="py-6 text-center text-mut">No upcoming deadlines.</p>}
        </div>
      </div>
    </div>
  );
}
