import { isoDate } from "../utils";

export const DEMO_USERS = [
  { name: "Dr. Okafor", email: "tutor@demo.edu", password: "demo123", role: "tutor" },
  { name: "Demo Student", email: "student@demo.edu", password: "demo123", role: "student" },
  { name: "Amaka Obi", email: "amaka@demo.edu", password: "demo123", role: "student" },
  { name: "Tunde Adeyemi", email: "tunde@demo.edu", password: "demo123", role: "student" },
];

export const seedCourses = [
  { id: 1, name: "React Development", description: "Components, hooks and routing for modern UIs." },
  { id: 2, name: "JavaScript Programming", description: "Language fundamentals, async code and the DOM." },
  { id: 3, name: "Database Management", description: "Relational design, SQL and normalization." },
  { id: 4, name: "Computer Networking", description: "Protocols, routing and network security basics." },
  { id: 5, name: "C Programming", description: "Pointers, memory and systems-level thinking." },
];

export const seedAssignments = [
  { id: 1, title: "Build a todo app with hooks", description: "Use useState and useEffect.", courseId: 1, due: isoDate(2) },
  { id: 2, title: "Closures worksheet", description: "Chapters 4 to 5 exercises.", courseId: 2, due: isoDate(-3) },
  { id: 3, title: "ER diagram for a library", description: "Include 5+ entities.", courseId: 3, due: isoDate(6) },
  { id: 4, title: "Subnetting practice set", description: "20 problems.", courseId: 4, due: isoDate(-6) },
  { id: 5, title: "Linked list in C", description: "Insert, delete, reverse.", courseId: 5, due: isoDate(10) },
  { id: 6, title: "Async fetch quiz", description: "Online quiz, 30 min.", courseId: 2, due: isoDate(-9) },
  { id: 7, title: "React Router mini project", description: "Build a 3-page app with navigation.", courseId: 1, due: isoDate(4) },
  { id: 8, title: "Form validation exercise", description: "Validate a sign-up form with controlled inputs.", courseId: 1, due: isoDate(8) },
  { id: 9, title: "Array methods practice", description: "map, filter and reduce on a data set.", courseId: 2, due: isoDate(3) },
  { id: 10, title: "Promises and async/await lab", description: "Fetch data and handle errors.", courseId: 2, due: isoDate(12) },
  { id: 11, title: "SQL joins worksheet", description: "Inner, left and right joins, 15 queries.", courseId: 3, due: isoDate(5) },
  { id: 12, title: "Normalization case study", description: "Normalize a table to 3NF and explain each step.", courseId: 3, due: isoDate(14) },
  { id: 13, title: "OSI model summary", description: "One page on the seven layers with examples.", courseId: 4, due: isoDate(7) },
  { id: 14, title: "Network security short essay", description: "500 words on common attacks and defenses.", courseId: 4, due: isoDate(16) },
  { id: 15, title: "Pointers and memory exercise", description: "Trace 10 pointer programs by hand.", courseId: 5, due: isoDate(9) },
  { id: 16, title: "Stack implementation in C", description: "Push, pop and peek using an array.", courseId: 5, due: isoDate(13) },
  { id: 17, title: "Event loop reading notes", description: "Summarize the JavaScript event loop.", courseId: 2, due: isoDate(-1) },
];

const note = "Todo app notes: useState holds the list and useEffect saves it.";
const arrayNote = "map doubles each score, filter keeps passes, reduce sums them.";

// A few example submissions from the demo student, so the tutor dashboard has something to show
export const seedSubmissions = [
  {
    id: 1, assignmentId: 1, student: "student@demo.edu",
    note: "Used useState for the list and useEffect to save it.",
    files: [{ name: "todo-notes.txt", size: note.length, type: "text/plain", dataUrl: "data:text/plain;base64," + btoa(note) }],
    submittedAt: new Date().toISOString(), grade: null, feedback: "",
  },
  { id: 2, assignmentId: 4, student: "student@demo.edu", note: "All 20 problems done.", files: [], submittedAt: new Date().toISOString(), grade: 85, feedback: "Good work. Check problem 14 again." },
  { id: 3, assignmentId: 6, student: "student@demo.edu", note: "Quiz completed.", files: [], submittedAt: new Date().toISOString(), grade: 92, feedback: "Excellent." },
  {
    id: 4, assignmentId: 9, student: "amaka@demo.edu",
    note: "Used map, filter and reduce on the data set.",
    files: [{ name: "array-methods.txt", size: arrayNote.length, type: "text/plain", dataUrl: "data:text/plain;base64," + btoa(arrayNote) }],
    submittedAt: new Date().toISOString(), grade: null, feedback: "",
  },
  { id: 5, assignmentId: 11, student: "tunde@demo.edu", note: "All 15 queries done. Left join question 9 was tricky.", files: [], submittedAt: new Date().toISOString(), grade: null, feedback: "" },
  { id: 6, assignmentId: 15, student: "amaka@demo.edu", note: "Traced all 10 pointer programs by hand.", files: [], submittedAt: new Date().toISOString(), grade: null, feedback: "" },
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
  program: "BSc Computer Science",
  year: "Year 2",
  theme: "auto",
  notif: { deadline: true, class: true, weekly: false },
};
