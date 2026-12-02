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
export function statusOf(a) {
    if (a.done)
        return "completed";
    return a.due < isoDate() ? "overdue" : "pending";
}
export const clamp = (n) => Math.min(100, Math.max(0, n || 0));
