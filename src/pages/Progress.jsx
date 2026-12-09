import { useApp } from "../context/AppContext";
import StatCard from "../components/StatCard";
import BarChart from "../components/BarChart";
import { cardCls } from "../styles";

export default function Progress() {
  const { courses, assignments, isDone, courseProgress, courseGrade, courseColor } = useApp();

  const graded = courses.map((c) => ({ course: c, grade: courseGrade(c.id) })).filter((x) => x.grade !== null);
  const avgGrade = graded.length ? Math.round(graded.reduce((s, x) => s + x.grade, 0) / graded.length) : null;
  const avgProgress = courses.length
    ? Math.round(courses.reduce((s, c) => s + courseProgress(c.id), 0) / courses.length)
    : 0;
  const done = assignments.filter((a) => isDone(a.id)).length;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Academic Progress</h1>
        <p className="text-mut">Grades from your tutors and how much work you've submitted.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard hero value={avgGrade === null ? "–" : `${avgGrade}%`} label="Average grade" />
        <StatCard value={`${avgProgress}%`} label="Work submitted" />
        <StatCard value={done} label="Assignments submitted" />
        <StatCard value={assignments.length - done} label="Outstanding" />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className={cardCls}>
          <h3 className="mb-2 font-semibold">Grades by course</h3>
          {graded.length > 0 ? (
            <BarChart values={graded.map((x) => x.grade)} labels={graded.map((x) => x.course.name.split(" ")[0])} suffix="%" height={170} />
          ) : (
            <p className="py-6 text-center text-mut">No graded work yet.</p>
          )}
        </div>

        <div className={cardCls}>
          <h3 className="mb-2 font-semibold">Course progress</h3>
          {courses.map((c) => (
            <div key={c.id} className="my-3">
              <div className="mb-1 flex justify-between">
                <span>{c.name}</span>
                <span className="text-sm text-mut">{courseProgress(c.id)}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full" style={{ width: `${courseProgress(c.id)}%`, background: courseColor(c.id) }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
