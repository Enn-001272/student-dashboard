const DAY_MS = 86_400_000;
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
export const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
export const COLORS = ["#0E6B66", "#E07A2F", "#5B6CD9", "#B84A8B", "#7A9A1E", "#C2452D"];
// Local date as YYYY-MM-DD (toISOString would use UTC and can be off by a day)
export function isoDate(offset = 0) {
    const d = new Date(Date.now() + offset * DAY_MS);
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
}
// 0 = Monday ... 6 = Sunday
export const todayIndex = () => (new Date().getDay() + 6) % 7;
export const formatDate = (iso) => new Date(iso + "T00:00").toLocaleDateString("en", { month: "short", day: "numeric" });
// done = true when the current student has submitted this assignment
export function statusOf(a, done = false) {
  if (done) return "completed";
  return a.due < isoDate() ? "overdue" : "pending";
}

export const MAX_FILE_BYTES = 1024 * 1024; // 1 MB each (files are kept in the browser)
export const MAX_FILES = 3;

export function formatSize(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + " KB";
  return (bytes / 1024 / 1024).toFixed(1) + " MB";
}

// Read a File into a plain object we can keep in localStorage
export function readFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, size: file.size, type: file.type, dataUrl: reader.result });
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
export const clamp = (n) => Math.min(100, Math.max(0, n || 0));
