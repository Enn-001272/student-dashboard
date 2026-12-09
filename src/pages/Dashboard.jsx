import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import StatCard from "../components/StatCard";
import BarChart from "../components/BarChart";
import StatusTag from "../components/StatusTag";
import { cardCls } from "../styles";
import { DAYS, WEEK, formatDate, statusOf, todayIndex } from "../utils";
export default function Dashboard() {
    const { courses, assignments, slots, hours, profile, isDone, courseName, courseColor } = useApp();
  const { user } = useAuth();
    const pending = assignments.filter((a) => !isDone(a.id));
    const completed = assignments.length - pending.length;
    const overdue = assignments.filter((a) => statusOf(a, isDone(a.id)) === "overdue").length;
    const upcoming = [...pending].sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);
    // undefined on Saturday/Sunday, so no classes are shown
    const today = DAYS[todayIndex()];
    const todaysClasses = slots.filter((s) => s.day === today);
    return (<div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Good day, {user.name}</h1>
        <p className="text-mut">
          {profile.program} · {profile.year}. You have {pending.length} assignment
          {pending.length === 1 ? "" : "s"} to finish.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard hero value={courses.length} label="Enrolled courses"/>
        <StatCard value={pending.length} label="Pending assignments"/>
        <StatCard value={completed} label="Completed assignments"/>
        <StatCard value={overdue} label="Overdue"/>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className={cardCls}>
          <h3 className="font-semibold">Study hours this week</h3>
          <p className="mb-2 text-sm text-mut">Hours logged per day</p>
          <BarChart values={hours} labels={WEEK} highlight={todayIndex()} suffix="h"/>
        </div>

        <div className={cardCls}>
          <h3 className="mb-2 font-semibold">Today's classes</h3>
          {todaysClasses.length === 0 && <p className="py-6 text-center text-mut">No classes today</p>}
          {todaysClasses.map((s) => (<div key={s.id} className="flex items-center justify-between border-b border-line py-2 last:border-0">
              <span>
                <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: courseColor(s.courseId) }}/>
                {courseName(s.courseId)}
              </span>
              <span className="text-sm text-mut">{s.time.slice(0, 5)}</span>
            </div>))}
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="mb-2 font-semibold">Upcoming deadlines</h3>
        {upcoming.length === 0 && <p className="py-6 text-center text-mut">All caught up</p>}
        {upcoming.map((a) => (<div key={a.id} className="flex items-center justify-between border-b border-line py-2 last:border-0">
            <div>
              {a.title}
              <div className="text-sm text-mut">{courseName(a.courseId)}</div>
            </div>
            <StatusTag status={statusOf(a)} label={formatDate(a.due)}/>
          </div>))}
      </div>
    </div>);
}
