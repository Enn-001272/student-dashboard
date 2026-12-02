import { useApp } from "../context/AppContext";
import { cardCls } from "../styles";
import { DAYS } from "../utils";
export default function Timetable() {
    const { slots, courseName, courseColor } = useApp();
    return (<div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Timetable</h1>
        <p className="text-mut">Your week, Monday to Friday.</p>
      </div>

      <div className="grid gap-3 md:grid-cols-5">
        {DAYS.map((day) => {
            const daySlots = slots.filter((s) => s.day === day);
            return (<div key={day} className={cardCls}>
              <h3 className="mb-2 font-semibold">{day}</h3>
              {daySlots.map((s) => (<div key={s.id} className="mb-2 rounded-lg border-l-4 bg-bg p-2.5" style={{ borderColor: courseColor(s.courseId) }}>
                  <b>{courseName(s.courseId)}</b>
                  <div className="text-sm text-mut">
                    {s.time}
                    <br />
                    {s.room}
                  </div>
                </div>))}
              {daySlots.length === 0 && <p className="text-sm text-mut">Free day</p>}
            </div>);
        })}
      </div>
    </div>);
}
