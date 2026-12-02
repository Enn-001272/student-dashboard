const styles = {
    pending: "bg-wrn/15 text-wrn",
    completed: "bg-ok/15 text-ok",
    overdue: "bg-bad/15 text-bad",
};
export default function StatusTag({ status, label }) {
    return (<span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}>
      {label ?? status}
    </span>);
}
