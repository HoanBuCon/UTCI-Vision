import { useEffect, useRef, useState } from "react";
import { api } from "../api/client";
import type { DetectResponse } from "../api/types";
import BeforeAfter from "../components/BeforeAfter";
import BoxOverlay from "../components/BoxOverlay";
import DetectionList from "../components/DetectionList";
import Icon from "../components/Icon";
import InputPicker, { type PickedInput } from "../components/InputPicker";
import Latency from "../components/Latency";
import SettingsPanel from "../components/SettingsPanel";
import { Busy, Card, download, PageHead } from "../components/ui";
import { pipelineParams, settingsLabel, useSettings, type DemoSettings } from "../settings";

interface HistoryRow {
  input: string;
  opts: DemoSettings;
  n: number;
  small: number;
  ms: number;
}

/** Demo hệ thống học sâu: ảnh mẫu / upload, bật tắt từng khâu (ablation trực tiếp), mô phỏng điều kiện xấu, lịch sử chạy. */
export default function DlDemoPage() {
  const [picked, setPicked] = useState<PickedInput | null>(null);
  const [res, setRes] = useState<DetectResponse | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const { settings: opts } = useSettings();
  const seq = useRef(0);

  async function run(p: PickedInput | null = picked, o: DemoSettings = opts) {
    if (!p) return;
    const id = ++seq.current;
    setBusy(true);
    setError(null);
    try {
      const r = await api.detect(p.input, {
        annotate: true,
        debug: true,
        returnInput: true,
        ...pipelineParams(o),
        degrade: o.degrade.kind,
        level: o.degrade.kind ? o.degrade.level : null,
      });
      if (id !== seq.current) return;
      setRes(r);
      setSelected(null);
      const small = r.detections.filter((d) => Math.sqrt((d.bbox[2] - d.bbox[0]) * (d.bbox[3] - d.bbox[1])) < 16).length;
      setHistory((h) => [{ input: p.label, opts: o, n: r.detections.length, small, ms: r.latency_ms.total ?? 0 }, ...h].slice(0, 12));
    } catch (e) {
      if (id === seq.current) setError((e as Error).message);
    } finally {
      if (id === seq.current) setBusy(false);
    }
  }

  // chạy lại khi đổi tuỳ chọn (đã có ảnh)
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = window.setTimeout(() => run(), 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts]);

  const dbg = (res?.debug ?? {}) as { ops?: string[]; images?: Record<string, string> };
  const enhanced = dbg.images?.enhanced;

  return (
    <>
      <PageHead
        title="Demo học sâu — YOLO11s"
        desc="Pipeline đầy đủ: đánh giá chất lượng → tăng cường thích nghi [CV] → YOLO11s phát hiện + phân loại 27 lớp [DL] → (bộ xác minh) → đọc số / chữ bằng VietOCR. Bật tắt từng khâu để thấy ảnh hưởng ngay trên ảnh."
      />
      <Card title="1. Chọn ảnh">
        <InputPicker
          value={picked}
          disabled={busy}
          onChange={(p) => {
            setPicked(p);
            setRes(null);
            run(p);
          }}
        />
      </Card>
      <SettingsPanel title="2. Cấu hình pipeline" />
      <div className="row-flex" style={{ margin: "-6px 0 16px" }}>
        <button className="btn-primary" disabled={!picked || busy} onClick={() => run()}>
          <Icon name="play" size={16} /> Chạy lại
        </button>
        <span className="small muted">{settingsLabel(opts)}</span>
      </div>

      {error && <p className="error">Lỗi: {error}</p>}
      {!picked && <div className="empty card">Chọn một ảnh mẫu hoặc tải ảnh lên để bắt đầu.</div>}
      {picked && (
        <Card
          title={`3. Kết quả${res ? ` — ${res.detections.length} biển` : ""}`}
          extra={
            <div className="row-flex">
              {busy && <Busy />}
              {res && (
                <>
                  <button onClick={() => download("ket_qua.json", JSON.stringify({ input: picked.label, config: opts, ...res, annotated_image: undefined, input_image: undefined, debug: undefined }, null, 2))}>
                    <Icon name="download" size={16} /> JSON
                  </button>
                  {res.annotated_image && (
                    <button onClick={() => download("ket_qua.jpg", res.annotated_image!)}>
                      <Icon name="download" size={16} /> Ảnh
                    </button>
                  )}
                </>
              )}
            </div>
          }
        >
          <div className="split">
            <div>
              {res?.input_image ? (
                <BoxOverlay src={res.input_image} size={res.image_size} detections={res.detections} selected={selected} onSelect={setSelected} />
              ) : (
                <img className="preview" src={picked.preview} alt="ảnh đã chọn" />
              )}
              {res && <Latency ms={res.latency_ms} />}
              {res && enhanced && res.input_image && (
                <div style={{ marginTop: 14 }}>
                  <h3>Tăng cường thích nghi: {dbg.ops?.join(", ")}</h3>
                  <BeforeAfter before={res.input_image} after={enhanced} beforeLabel="Đầu vào" afterLabel="Sau tăng cường" />
                </div>
              )}
              {res && !enhanced && opts.enhance && <p className="small muted">Ảnh đủ sáng / đủ tương phản → bộ đánh giá chất lượng giữ nguyên ảnh.</p>}
            </div>
            <div>{res ? <DetectionList detections={res.detections} selected={selected} onSelect={setSelected} /> : busy ? <Busy /> : null}</div>
          </div>
        </Card>
      )}

      {history.length > 0 && (
        <Card title="Lịch sử chạy (phiên này)" note="So sánh nhanh các cấu hình trên cùng ảnh — ví dụ 960 vs 1280 với biển nhỏ, hoặc bật / tắt tăng cường với ảnh tối.">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ảnh</th>
                  <th>Cấu hình</th>
                  <th className="num">Số biển</th>
                  <th className="num">Biển &lt; 16 px</th>
                  <th className="num">Thời gian (ms)</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h, i) => (
                  <tr key={i} className={i === 0 ? "hl" : ""}>
                    <td>{h.input}</td>
                    <td>{settingsLabel(h.opts)}</td>
                    <td className="num">{h.n}</td>
                    <td className="num">{h.small}</td>
                    <td className="num">{h.ms.toFixed(0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </>
  );
}
