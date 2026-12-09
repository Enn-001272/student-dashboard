import { formatSize } from "../utils";

export default function FileList({ files }) {
  if (!files || files.length === 0) return null;
  return (
    <ul className="grid gap-1">
      {files.map((f, i) => (
        <li key={i} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-bg px-3 py-1.5 text-sm">
          <span className="min-w-0 truncate">{f.name}</span>
          <span className="flex shrink-0 items-center gap-3 text-mut">
            {formatSize(f.size)}
            <a href={f.dataUrl} download={f.name} className="font-medium text-pri hover:underline">
              Download
            </a>
          </span>
        </li>
      ))}
    </ul>
  );
}
