import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { COLORS } from "../utils";
import { seedAssignments, seedCourses, seedHours, seedProfile, seedSlots } from "./seed";
const AppContext = createContext(null);
export function AppProvider({ children }) {
    const [courses, setCourses] = useLocalStorage("sr-courses", seedCourses);
    const [assignments, setAssignments] = useLocalStorage("sr-assignments", seedAssignments);
    const [slots, setSlots] = useLocalStorage("sr-slots", seedSlots);
    const [hours] = useLocalStorage("sr-hours", seedHours);
    const [profile, setProfile] = useLocalStorage("sr-profile", seedProfile);
    // Apply the theme by toggling the "dark" class on <html>
    useEffect(() => {
        const mq = window.matchMedia("(prefers-color-scheme: dark)");
        const apply = () => document.documentElement.classList.toggle("dark", profile.theme === "dark" || (profile.theme === "auto" && mq.matches));
        apply();
        mq.addEventListener("change", apply);
        return () => mq.removeEventListener("change", apply);
    }, [profile.theme]);
    const value = {
        courses,
        assignments,
        slots,
        hours,
        profile,
        setProfile,
        addCourse: (c) => setCourses((prev) => [...prev, { id: Date.now(), ...c }]),
        updateCourse: (id, c) => setCourses((prev) => prev.map((x) => (x.id === id ? { ...x, ...c } : x))),
        deleteCourse: (id) => {
            setCourses((prev) => prev.filter((x) => x.id !== id));
            setAssignments((prev) => prev.filter((a) => a.courseId !== id));
            setSlots((prev) => prev.filter((s) => s.courseId !== id));
        },
        addAssignment: (a) => setAssignments((prev) => [...prev, { id: Date.now(), done: false, ...a }]),
        updateAssignment: (id, a) => setAssignments((prev) => prev.map((x) => (x.id === id ? { ...x, ...a } : x))),
        deleteAssignment: (id) => setAssignments((prev) => prev.filter((a) => a.id !== id)),
        toggleAssignment: (id) => setAssignments((prev) => prev.map((a) => (a.id === id ? { ...a, done: !a.done } : a))),
        courseName: (id) => courses.find((c) => c.id === id)?.name ?? "Deleted course",
        courseColor: (id) => {
            const i = courses.findIndex((c) => c.id === id);
            return COLORS[Math.max(0, i) % COLORS.length];
        },
    };
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx)
        throw new Error("useApp must be used inside <AppProvider>");
    return ctx;
}
