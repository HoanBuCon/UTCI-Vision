import { useEffect, useMemo, useRef, useState } from "react";
import { api, type ImageInput } from "../api/client";
import type { InputFile, Sample } from "../api/types";
import { useInputs } from "../api/useInputs";
import Dropzone from "./Dropzone";

export interface PickedInput {
  input: ImageInput;
  preview: string; // URL hiển thị ảnh gốc
  label: string;
  key: string; // định danh để biết đầu vào đã đổi
}

let samplesCache: Promise<Sample[]> | null = null;
export function useSamples(): { samples: Sample[]; error: string | null } {
  const [samples, setSamples] = useState<Sample[]>([]);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    samplesCache ??= api.samples().catch((e) => {
      samplesCache = null;
      throw e;
    });
    samplesCache.then(setSamples, (e: Error) => setError(e.message));
  }, []);
  return { samples, error };
}

const INPUTS = "inputs/";
const ALL = "Ảnh mẫu (tất cả)";

export function pickInputImage(f: InputFile): PickedInput {
  const url = api.inputFileUrl(f.name);
  return { input: { input: f.name }, preview: url, label: f.name, key: `input:${f.name}` };
}

/** Chọn ảnh đầu vào: ảnh đặt sẵn trong thư mục inputs/ (mặc định, tự chọn ảnh đầu tiên khi `autoPick`),
 *  thư viện ảnh mẫu (test của processed/v1, nhóm theo tình huống) hoặc tải ảnh lên. */
export default function InputPicker({
  value,
  onChange,
  disabled,
  autoPick = true,
}: {
  value: PickedInput | null;
  onChange: (p: PickedInput) => void;
  disabled?: boolean;
  autoPick?: boolean;
}) {
  const { samples, error } = useSamples();
  const { inputs, loaded, reload } = useInputs();
  const images = useMemo(() => inputs.filter((f) => f.kind === "image"), [inputs]);
  const groups = useMemo(() => [...(images.length ? [INPUTS] : []), ALL, ...new Set(samples.map((s) => s.group))], [images.length, samples]);
  const [group, setGroup] = useState<string | null>(null);
  const cur = group ?? (images.length ? INPUTS : ALL);

  // tự lấy ảnh đầu tiên trong inputs/ — không cần tải lên
  const picked = useRef(false);
  useEffect(() => {
    if (autoPick && !picked.current && !value && images.length) {
      picked.current = true;
      onChange(pickInputImage(images[0]));
    }
  }, [autoPick, images, value, onChange]);

  function pickFile(file: File) {
    onChange({ input: { file }, preview: URL.createObjectURL(file), label: file.name, key: `file:${file.name}:${file.size}:${Date.now()}` });
  }

  const shownSamples = cur === INPUTS ? [] : samples.filter((s) => cur === ALL || s.group === cur);
  return (
    <div>
      {groups.length > 1 && (
        <div className="picker-tabs">
          {groups.map((g) => (
            <button key={g} className={`chip ${g === cur ? "on" : ""}`} onClick={() => setGroup(g)}>
              {g === INPUTS ? `Thư mục inputs/ (${images.length})` : g}
            </button>
          ))}
          <button className="chip" onClick={reload} title="Quét lại thư mục inputs/ sau khi thêm hoặc xoá tệp">
            ↻ Quét lại inputs/
          </button>
        </div>
      )}
      <div className="samples">
        {cur === INPUTS &&
          images.map((f) => {
            const p = pickInputImage(f);
            return (
              <button
                key={f.name}
                className={`sample ${value?.key === p.key ? "on" : ""}`}
                disabled={disabled}
                title={`${f.name} · ${f.width ?? "?"}×${f.height ?? "?"} · ${f.size_mb} MB`}
                onClick={() => onChange(p)}
              >
                <img src={p.preview} alt={f.name} loading="lazy" />
                <span className="cap">{f.name}</span>
              </button>
            );
          })}
        {shownSamples.map((s) => (
          <button
            key={s.id}
            className={`sample ${value?.key === `sample:${s.id}` ? "on" : ""}`}
            disabled={disabled}
            title={`${s.title} · ${s.signs} biển (${s.small} biển < 16 px) · ${s.size}`}
            onClick={() => onChange({ input: { sample: s.id }, preview: api.sampleImageUrl(s.id), label: s.title, key: `sample:${s.id}` })}
          >
            <img src={api.sampleImageUrl(s.id)} alt={s.title} loading="lazy" />
            <span className="n">{s.signs} biển</span>
            <span className="cap">{s.title}</span>
          </button>
        ))}
      </div>
      {loaded && !images.length && <p className="small muted">Thư mục inputs/ chưa có ảnh — đặt ảnh (JPG/PNG) vào đó để demo không cần tải lên.</p>}
      {error && <p className="small muted">Không tải được ảnh mẫu ({error}) — hãy tải ảnh của bạn lên.</p>}
      <div style={{ marginTop: 10 }}>
        <Dropzone accept="image/jpeg,image/png,image/bmp,image/webp" hint="Hoặc kéo-thả / bấm để tải ảnh của bạn (JPEG, PNG ≤ 10 MB)" disabled={disabled} onFile={pickFile} />
      </div>
    </div>
  );
}
