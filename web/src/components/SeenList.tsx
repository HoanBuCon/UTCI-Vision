import type { SeenSign } from "./useRealtime";

/** Biển đã gặp trong phiên realtime (theo mã theo vết), mới nhất trước. */
export default function SeenList({ seen }: { seen: Record<number, SeenSign> }) {
  const rows = Object.entries(seen).sort(([a], [b]) => Number(b) - Number(a));
  return (
    <div>
      <h2>Biển vừa gặp ({rows.length})</h2>
      {!rows.length && <p className="small muted">Chưa có biển nào được theo vết.</p>}
      <ul className="seen">
        {rows.map(([id, { det: d, t }]) => (
          <li key={id}>
            <span className={`tag tag-${d.superclass}`}>#{id}</span> {d.class_name}
            {d.value && <b> · {d.value.number} {d.value.unit}</b>}
            {d.text && <span> · {d.text.text}</span>}
            {d.sub_sign && <span className="small"> · biển phụ: {d.sub_sign.text}</span>}
            {t !== null && <span className="small muted"> · {t.toFixed(1)} s</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
