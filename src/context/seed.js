import { isoDate } from "../utils";
export const seedCourses = [
    { id: 1, name: "React Development", description: "Components, hooks and routing for modern UIs.", progress: 72, grade: 88 },
    { id: 2, name: "JavaScript Programming", description: "Language fundamentals, async code and the DOM.", progress: 85, grade: 91 },
    { id: 3, name: "Database Management", description: "Relational design, SQL and normalization.", progress: 48, grade: 76 },
    { id: 4, name: "Computer Networking", description: "Protocols, routing and network security basics.", progress: 55, grade: 81 },
    { id: 5, name: "C Programming", description: "Pointers, memory and systems-level thinking.", progress: 30, grade: 69 },
];
export const seedAssignments = [
    { id: 1, title: "Build a todo app with hooks", description: "Use useState and useEffect.", courseId: 1, due: isoDate(2), done: false },
    { id: 2, title: "Closures worksheet", description: "Chapters 4 to 5 exercises.", courseId: 2, due: isoDate(-3), done: false },
    { id: 3, title: "ER diagram for a library", description: "Include 5+ entities.", courseId: 3, due: isoDate(6), done: false },
    { id: 4, title: "Subnetting practice set", description: "20 problems.", courseId: 4, due: isoDate(-6), done: true },
    { id: 5, title: "Linked list in C", description: "Insert, delete, reverse.", courseId: 5, due: isoDate(10), done: false },
    { id: 6, title: "Async fetch quiz", description: "Online quiz, 30 min.", courseId: 2, due: isoDate(-9), done: true },
];
export const seedSlots = [
    { id: 1, day: "Mon", time: "09:00–10:30", courseId: 1, room: "Lab 3" },
    { id: 2, day: "Mon", time: "13:00–14:30", courseId: 3, room: "Hall B" },
    { id: 3, day: "Tue", time: "10:00–11:30", courseId: 2, room: "Room 12" },
    { id: 4, day: "Tue", time: "14:00–15:30", courseId: 5, room: "Lab 1" },
    { id: 5, day: "Wed", time: "09:00–10:30", courseId: 1, room: "Lab 3" },
    { id: 6, day: "Wed", time: "11:00–12:30", courseId: 4, room: "Room 8" },
    { id: 7, day: "Thu", time: "10:00–11:30", courseId: 3, room: "Hall B" },
    { id: 8, day: "Thu", time: "13:00–14:30", courseId: 2, room: "Room 12" },
    { id: 9, day: "Fri", time: "09:00–10:30", courseId: 4, room: "Room 8" },
    { id: 10, day: "Fri", time: "11:00–12:30", courseId: 5, room: "Lab 1" },
];
export const seedHours = [2.5, 3, 1.5, 4, 2, 3.5, 1];
export const seedProfile = {
    name: "Enn",
    program: "BSc Computer Science",
    year: "Year 2",
    theme: "auto",
    notif: { deadline: true, class: true, weekly: false },
};
