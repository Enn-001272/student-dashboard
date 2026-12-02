export default function BarChart({ values, labels, highlight = -1, suffix = "", height = 150 }) {
    const width = 360;
    const max = Math.max(...values, 1);
    const bw = width / Math.max(values.length, 1);
    return (<svg viewBox={`0 0 ${width} ${height + 22}`} width="100%" role="img" aria-label="Bar chart">
      {values.map((v, i) => {
            const bh = (v / max) * (height - 14);
            return (<g key={i}>
            <rect x={i * bw + bw * 0.2} y={height - bh} width={bw * 0.6} height={bh} rx={5} fill="var(--pri)" opacity={i === highlight ? 1 : 0.55}/>
            <text x={i * bw + bw / 2} y={height - bh - 4} textAnchor="middle" fontSize={11} fill="var(--mut)">
              {v}
              {suffix}
            </text>
            <text x={i * bw + bw / 2} y={height + 15} textAnchor="middle" fontSize={11} fill="var(--mut)">
              {labels[i]}
            </text>
          </g>);
        })}
    </svg>);
}
