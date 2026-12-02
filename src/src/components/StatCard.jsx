export default function StatCard({ value, label, hero = false }) {
    return (<div className={`rounded-xl border p-4 shadow-sm ${hero ? "border-pri bg-pri text-on-pri" : "border-line bg-surf"}`}>
      <b className="block text-3xl">{value}</b>
      <span className={`text-sm ${hero ? "opacity-80" : "text-mut"}`}>{label}</span>
    </div>);
}
