import type { ClassInfo, CompareResponse, DetectResponse, HealthResponse, InputFile, JobStatus, PipelineSettings, Sample, TraditionalResponse } from "./types";

const BASE = "/api/v1";

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let detail = await res.text();
    try {
      detail = (JSON.parse(detail) as { detail?: string }).detail ?? detail;
    } catch {
      /* giữ nguyên text */
    }
    throw new Error(`${res.status}: ${detail}`);
  }
  return (await res.json()) as T;
}

/** Ảnh đầu vào: file người dùng chọn, id ảnh mẫu, hoặc tên ảnh trong thư mục inputs/ trên máy chủ. */
export type ImageInput = { file: File } | { sample: string } | { input: string };

/** Video đầu vào: file tải lên hoặc tên video trong inputs/. */
export type VideoInput = { file: File } | { input: string };

/** Hệ thống dùng cho video / webcam: học sâu (YOLO11s) hoặc CV truyền thống (màu + hình dạng + HOG + SVM). */
export type Method = "dl" | "cv";

/** Tham số pipeline gửi kèm mọi request (ảnh, so sánh, job video, realtime) — cùng một nguồn. */
export type PipelineParams = Partial<PipelineSettings> & { method?: Method };

function pipelineQuery(p: PipelineParams = {}): Record<string, boolean | number | string | undefined> {
  return { enhance: p.enhance, verifier: p.verifier, imgsz: p.imgsz, tiled: p.tiled, ocr: p.ocr, method: p.method };
}

export type Degrade = "dark" | "noise" | "blur" | null;

export interface DetectOptions {
  annotate?: boolean;
  debug?: boolean;
  returnInput?: boolean;
  enhance?: boolean | null;
  verifier?: boolean | null;
  imgsz?: number | null;
  tiled?: boolean;
  ocr?: boolean | null;
  degrade?: Degrade;
  level?: number | null;
}

function buildRequest(input: ImageInput, params: Record<string, string | number | boolean | null | undefined>) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== null && v !== undefined && v !== "") q.set(k, String(v));
  const body = new FormData();
  if ("sample" in input) q.set("sample", input.sample);
  else if ("input" in input) q.set("input", input.input);
  else body.append("file", input.file);
  return { query: q.toString(), body };
}

export const api = {
  health: () => fetch(`${BASE}/health`).then((r) => json<HealthResponse>(r)),
  classes: () => fetch(`${BASE}/classes`).then((r) => json<ClassInfo[]>(r)),
  samples: () => fetch(`${BASE}/samples`).then((r) => json<Sample[]>(r)),
  sampleImageUrl: (id: string) => `${BASE}/samples/${id}/image`,
  settings: () => fetch(`${BASE}/settings`).then((r) => json<PipelineSettings>(r)),
  inputs: () => fetch(`${BASE}/inputs`).then((r) => json<InputFile[]>(r)),
  inputFileUrl: (name: string) => `${BASE}/inputs/${encodeURIComponent(name)}/file`,

  /** Nhận diện bằng hệ thống học sâu (pipeline đầy đủ), có thể ghi đè cấu hình (ablation trực tiếp). */
  detect: (input: ImageInput, o: DetectOptions = {}) => {
    const { query, body } = buildRequest(input, {
      annotate: o.annotate ?? false,
      debug: o.debug ?? false,
      return_input: o.returnInput ?? false,
      enhance: o.enhance,
      verifier: o.verifier,
      imgsz: o.imgsz,
      tiled: o.tiled,
      ocr: o.ocr,
      degrade: o.degrade,
      level: o.level,
    });
    return fetch(`${BASE}/detect/image?${query}`, { method: "POST", body }).then((r) => json<DetectResponse>(r));
  },
  /** Giữ tương thích trang cũ. */
  detectImage: (file: File, opts: { annotate?: boolean; debug?: boolean } = {}) => api.detect({ file }, opts),

  traditional: (input: ImageInput, o: { enhance?: boolean; degrade?: Degrade; level?: number | null } = {}) => {
    const { query, body } = buildRequest(input, { enhance: o.enhance ?? true, degrade: o.degrade, level: o.level });
    return fetch(`${BASE}/traditional/analyze?${query}`, { method: "POST", body }).then((r) => json<TraditionalResponse>(r));
  },

  compare: (input: ImageInput, o: PipelineParams & { degrade?: Degrade; level?: number | null } = {}) => {
    const { query, body } = buildRequest(input, { enhance: o.enhance ?? true, imgsz: o.imgsz, verifier: o.verifier, tiled: o.tiled, degrade: o.degrade, level: o.level });
    return fetch(`${BASE}/compare?${query}`, { method: "POST", body }).then((r) => json<CompareResponse>(r));
  },

  createVideoJob: (input: VideoInput, p: PipelineParams = {}) => {
    const { query, body } = buildRequest(input, pipelineQuery(p));
    return fetch(`${BASE}/jobs/video?${query}`, { method: "POST", body }).then((r) => json<{ job_id: string }>(r));
  },
  jobStatus: (jobId: string) => fetch(`${BASE}/jobs/${jobId}`).then((r) => json<JobStatus>(r)),

  /** WebSocket realtime (webcam / video): gửi JPEG (Blob), nhận DetectResponse. Gửi frame tiếp theo chỉ sau khi nhận kết quả (back-pressure). */
  streamUrl: (p: PipelineParams = {}) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(pipelineQuery(p))) if (v !== undefined) q.set(k, String(v));
    return `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}${BASE}/stream${q.size ? `?${q}` : ""}`;
  },
};

/** Dữ liệu tĩnh (scripts/export_web_data.py -> web/public/data). */
const staticCache: Record<string, Promise<unknown>> = {};
export function loadStatic<T>(name: "eda" | "results"): Promise<T> {
  staticCache[name] ??= fetch(`/data/${name}.json`).then((r) => {
    if (!r.ok) throw new Error(`Thiếu /data/${name}.json — chạy scripts/export_web_data.py`);
    return r.json();
  });
  return staticCache[name] as Promise<T>;
}
