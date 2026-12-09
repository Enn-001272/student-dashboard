import { useApp } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import { cardCls } from "../styles";

export default function Students() {
  const { assignments, submissions } = useApp();
  const { directory } = useAuth();
  const students = directory.filter((u) => u.role === "student");

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Students</h1>
        <p className="text-mut">{students.length} registered student{students.length === 1 ? "" : "s"}.</p>
      </div>

      <div className={`${cardCls} overflow-x-auto`}>
        <table className="w-full min-w-[32rem] text-left text-sm">
          <thead className="text-mut">
            <tr>
              <th className="py-2 font-medium">Name</th>
              <th className="py-2 font-medium">Email</th>
              <th className="py-2 font-medium">Submitted</th>
              <th className="py-2 font-medium">Average grade</th>
            </tr>
          </thead>
          <tbody>
            {students.map((u) => {
              const mine = submissions.filter((s) => s.student === u.email);
              const grades = mine.filter((s) => typeof s.grade === "number").map((s) => s.grade);
              const avg = grades.length ? Math.round(grades.reduce((a, b) => a + b, 0) / grades.length) + "%" : "–";
              return (
                <tr key={u.email} className="border-t border-line">
                  <td className="py-2.5">{u.name}</td>
                  <td className="py-2.5 text-mut">{u.email}</td>
                  <td className="py-2.5">{mine.length} of {assignments.length}</td>
                  <td className="py-2.5">{avg}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {students.length === 0 && <p className="py-8 text-center text-mut">No students yet.</p>}
      </div>
    </div>
  );
}
