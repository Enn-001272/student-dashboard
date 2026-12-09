import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useAuth } from "./AuthContext";
import { COLORS } from "../utils";
import {
  seedAssignments, seedCourses, seedHours, seedProfile, seedSlots, seedSubmissions,
} from "./seed";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const { user } = useAuth();
  const email = user?.email ?? "";

  // Shared by everyone: tutors create courses and assignments, students submit work
  const [courses, setCourses] = useLocalStorage("sr-courses", seedCourses);
  const [assignments, setAssignments] = useLocalStorage("sr-assignments-v2", seedAssignments);
  const [submissions, setSubmissions] = useLocalStorage("sr-submissions-v3", seedSubmissions);
  // Each student has their own timetable
  const [slotsByUser, setSlotsByUser] = useLocalStorage("sr-slots-by-user", {});
  const [hours] = useLocalStorage("sr-hours", seedHours);
  const [profile, setProfile] = useLocalStorage("sr-profile-v2", seedProfile);

  const slots = slotsByUser[email] ?? seedSlots;
  const changeSlots = (fn) =>
    setSlotsByUser((prev) => ({ ...prev, [email]: fn(prev[email] ?? seedSlots) }));

  // Apply the theme by toggling the "dark" class on <html>
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () =>
      document.documentElement.classList.toggle(
        "dark",
        profile.theme === "dark" || (profile.theme === "auto" && mq.matches)
      );
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [profile.theme]);

  // ----- things about the signed-in student -----
  const mySubmission = (assignmentId) =>
    submissions.find((s) => s.assignmentId === assignmentId && s.student === email);

  const courseProgress = (courseId) => {
    const list = assignments.filter((a) => a.courseId === courseId);
    if (list.length === 0) return 0;
    return Math.round((list.filter((a) => mySubmission(a.id)).length / list.length) * 100);
  };

  // Average of this student's graded work in a course, or null if nothing is graded yet
  const courseGrade = (courseId) => {
    const grades = assignments
      .filter((a) => a.courseId === courseId)
      .map((a) => mySubmission(a.id)?.grade)
      .filter((g) => typeof g === "number");
    return grades.length ? Math.round(grades.reduce((s, g) => s + g, 0) / grades.length) : null;
  };

  const value = {
    courses, assignments, submissions, slots, hours, profile, setProfile,

    // courses (tutors)
    addCourse: (c) => setCourses((prev) => [...prev, { id: Date.now(), ...c }]),
    updateCourse: (id, c) => setCourses((prev) => prev.map((x) => (x.id === id ? { ...x, ...c } : x))),
    deleteCourse: (id) => {
      const gone = assignments.filter((a) => a.courseId === id).map((a) => a.id);
      setCourses((prev) => prev.filter((x) => x.id !== id));
      setAssignments((prev) => prev.filter((a) => a.courseId !== id));
      setSubmissions((prev) => prev.filter((s) => !gone.includes(s.assignmentId)));
      setSlotsByUser((prev) =>
        Object.fromEntries(Object.entries(prev).map(([k, v]) => [k, v.filter((s) => s.courseId !== id)]))
      );
    },

    // assignments (tutors)
    addAssignment: (a) => setAssignments((prev) => [...prev, { id: Date.now(), ...a }]),
    updateAssignment: (id, a) => setAssignments((prev) => prev.map((x) => (x.id === id ? { ...x, ...a } : x))),
    deleteAssignment: (id) => {
      setAssignments((prev) => prev.filter((a) => a.id !== id));
      setSubmissions((prev) => prev.filter((s) => s.assignmentId !== id));
    },

    // submissions
    mySubmission,
    isDone: (assignmentId) => Boolean(mySubmission(assignmentId)),
    courseProgress,
    courseGrade,
    submitWork: (assignmentId, { note, files }) =>
      setSubmissions((prev) => [
        ...prev.filter((s) => !(s.assignmentId === assignmentId && s.student === email)),
        { id: Date.now(), assignmentId, student: email, note, files, submittedAt: new Date().toISOString(), grade: null, feedback: "" },
      ]),
    gradeSubmission: (id, { grade, feedback }) =>
      setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, grade, feedback } : s))),

    // timetable (students)
    addSlot: (s) => changeSlots((prev) => [...prev, { id: Date.now(), ...s }]),
    updateSlot: (id, s) => changeSlots((prev) => prev.map((x) => (x.id === id ? { ...x, ...s } : x))),
    deleteSlot: (id) => changeSlots((prev) => prev.filter((x) => x.id !== id)),

    courseName: (id) => courses.find((c) => c.id === id)?.name ?? "Deleted course",
    courseColor: (id) => {
      const i = courses.findIndex((c) => c.id === id);
      return COLORS[Math.max(0, i) % COLORS.length];
    },
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
