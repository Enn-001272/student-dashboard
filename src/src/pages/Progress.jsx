import { useApp } from "../context/AppContext";
import StatCard from "../components/StatCard";
import BarChart from "../components/BarChart";
import { cardCls } from "../styles";
export default function Progress() {
    const { courses, assignments, courseColor } = useApp();
    const avg = (key) => courses.length ? Math.round(courses.reduce((sum, c) => sum + c[key], 0) / courses.length) : 0;
    const done = assignments.filter((a) => a.done).length;
    return (<div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Academic Progress</h1>
        <p className="text-mut">Grades and completion across your courses.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard hero value={`${avg("grade")}%`} label="Average grade"/>
        <StatCard value={`${avg("progress")}%`} label="Course completion"/>
        <StatCard value={done} label="Activities completed"/>
        <StatCard value={assignments.length - done} label="Outstanding"/>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className={cardCls}>
          <h3 className="mb-2 font-semibold">Grades by course</h3>
          {courses.length > 0 ? (<BarChart values={courses.map((c) => c.grade)} labels={courses.map((c) => c.name.split(" ")[0])} suffix="%" height={170}/>) : (<p className="py-6 text-center text-mut">No courses yet.</p>)}
        </div>

        <div className={cardCls}>
          <h3 className="mb-2 font-semibold">Course progress</h3>
          {courses.map((c) => (<div key={c.id} className="my-3">
              <div className="mb-1 flex justify-between">
                <span>{c.name}</span>
                <span className="text-sm text-mut">{c.progress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full" style={{ width: `${c.progress}%`, background: courseColor(c.id) }}/>
              </div>
            </div>))}
        </div>
      </div>
    </div>);
}
