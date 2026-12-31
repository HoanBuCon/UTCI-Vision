import { useEffect, useRef, useState } from "react";
import { api, type VideoInput } from "../api/client";
import type { InputFile, JobStatus } from "../api/types";
import { useInputs } from "../api/useInputs";
import Dropzone from "../components/Dropzone";
import Icon from "../components/Icon";
import Latency from "../components/Latency";
import SeenList from "../components/SeenList";
import SettingsPanel from "../components/SettingsPanel";
import { Card, PageHead, Seg } from "../components/ui";
import { useRealtime } from "../components/useRealtime";
import { pipelineParams, settingsLabel, useSettings } from "../settings";

interface SummaryRow {
  class_name?: string;
  first_seen_s?: number;
  frames?: number;
  value?: string;
  text?: string;
  sub_sign?: string;
}

/** Nguồn video: tệp trong inputs/ (mặc định) hoặc tệp tải lên. */
interface Source {
  key: string;
  label: string;
  url: string; // để trình duyệt phát (chế độ realtime)
  input: VideoInput; // để tạo job (chế độ xuất video)
  info?: InputFile;
}

type Mode = "realtime" | "job";
const REALTIME_MAX_WIDTH = 1280; // = configs/api.yaml stream.max_width

function fromInput(f: InputFile): Source {
  return { key: `input:${f.name}`, label: f.name, url: api.inputFileUrl(f.name), input: { input: f.name }, info: f };
}

function describe(f?: InputFile): string {
  if (!f) return "";
  return [f.width && f.height && `${f.width}×${f.height}`, f.fps && `${Math.round(f.fps)} fps`, f.duration_s && `${f.duration_s} s`, `${f.size_mb} MB`].filter(Boolean).join(" · ");
}

/** Trang Video (FR-WEB-02): video trong inputs/ (tự chọn sẵn) hoặc tải lên; chạy realtime trên trình duyệt hoặc xuất
 *  video kết quả bằng job nền. Cả hai dùng cấu hình pipeline chung với các trang khác. */
export default function VideoPage() {
  const { settings } = useSettings();
  const { inputs, loaded, reload } = useInputs();
  const videos = inputs.filter((f) => f.kind === "video");
  const [source, setSource] = useState<Source | null>(null);
  const [mode, setMode] = useState<Mode>("realtime");
  const [rate, setRate] = useState(1);

  // tự chọn video đầu tiên trong inputs/
  useEffect(() => {
    if (!source && videos.length) setSource(fromInput(videos[0]));
  }, [source, videos]);

  // ----- realtime
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const rt = useRealtime();

  async function startRealtime() {
    if (!source) return;
    const v = video.current!;
    v.src = source.url;
    v.playbackRate = rate;
    v.onerror = () => {
      rt.stop();
      rt.setError("Trình duyệt không phát được video này (codec) — dùng chế độ Xuất video kết quả.");
    };
    try {
      await v.play();
    } catch (e) {
      rt.setError(`Không phát được video: ${(e as Error).message}`);
      return;
    }
    rt.start(v, canvas.current!, {
      params: pipelineParams(settings),
      maxWidth: REALTIME_MAX_WIDTH,
      file: true,
      cleanup: () => v.pause(),
    });
  }

  useEffect(() => {
    if (video.current) video.current.playbackRate = rate;
  }, [rate]);

  // ----- job xuất video
  const [job, setJob] = useState<JobStatus | null>(null);
  const [jobError, setJobError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => () => void (timer.current && window.clearInterval(timer.current)), []);

  async function startJob() {
    if (!source) return;
    setJobError(null);
    setJob(null);
    setSubmitting(true);
    try {
      const { job_id } = await api.createVideoJob(source.input, pipelineParams(settings));
      setJob({ job_id, status: "queued", progress: 0, result_video_url: null, summary: [], error: null });
      timer.current = window.setInterval(async () => {
        try {
          const s = await api.jobStatus(job_id);
          setJob(s);
          if (s.status === "done" || s.status === "failed") window.clearInterval(timer.current!);
        } catch (e) {
          setJobError((e as Error).message);
          window.clearInterval(timer.current!);
        }
      }, 1000);
    } catch (e) {
      setJobError((e as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  const jobRunning = submitting || job?.status === "queued" || job?.status === "running";
  const busy = rt.running || jobRunning;
  const rows = (job?.summary ?? []) as SummaryRow[];
  const frames = source?.info?.fps && source.info.duration_s ? Math.round(source.info.fps * source.info.duration_s) : null;

  return (
    <>
      <PageHead
        title="Nhận diện từ video"
        desc="Video lấy sẵn từ thư mục inputs/ (không cần tải lên). Thời gian thực: phát video trên trình duyệt và nhận diện song song, máy chậm thì bỏ qua frame. Xuất video: xử lý mọi frame bằng job nền rồi trả video kết quả."
      />
      <Card title="1. Chọn video" extra={<button className="chip" onClick={reload} disabled={busy} title="Quét lại thư mục inputs/">↻ Quét lại inputs/</button>}>
        {videos.length > 0 && (
          <div className="video-list">
            {videos.map((f) => {
              const s = fromInput(f);
              return (
                <button key={s.key} className={`video-item ${source?.key === s.key ? "on" : ""}`} disabled={busy} onClick={() => setSource(s)}>
                  <Icon name="play" size={16} />
                  <span className="name">{f.name}</span>
                  <span className="small muted">{describe(f)}</span>
                </button>
              );
            })}
          </div>
        )}
        {loaded && !videos.length && <p className="small muted">Thư mục inputs/ chưa có video — đặt tệp MP4 vào đó để demo không cần tải lên.</p>}
        <div style={{ marginTop: 10 }}>
          <Dropzone
            accept="video/*"
            hint="Hoặc kéo-thả / chọn video của bạn (MP4/AVI/MOV/MKV/WebM; xuất video: ≤ 200 MB, ≤ 3 phút)"
            disabled={busy}
            onFile={(file) => setSource({ key: `file:${file.name}:${file.size}`, label: file.name, url: URL.createObjectURL(file), input: { file } })}
          />
        </div>
        {source && (
          <p className="small" style={{ marginBottom: 0 }}>
            Đang chọn: <b>{source.label}</b> {source.info && <span className="muted">({describe(source.info)})</span>}
          </p>
        )}
      </Card>

      <SettingsPanel fields={["method", "imgsz", "enhance", "verifier", "tiled", "ocr"]} disabled={busy} />

      <Card title="2. Chạy">
        <div className="controls bottom">
          <div className="control">
            <span>Chế độ</span>
            <Seg<Mode>
              value={mode}
              onChange={(m) => !busy && setMode(m)}
              options={[
                { value: "realtime", label: "Thời gian thực" },
                { value: "job", label: "Xuất video kết quả" },
              ]}
            />
          </div>
          {mode === "realtime" && (
            <div className="control">
              <span>Tốc độ phát</span>
              <Seg value={rate} onChange={setRate} options={[0.25, 0.5, 1].map((v) => ({ value: v, label: `${v}×` }))} />
            </div>
          )}
          <div className="row-flex">
            {mode === "realtime" &&
              (rt.running ? (
                <>
                  <button className="btn-primary" onClick={() => rt.setPause(!rt.paused)}>
                    <Icon name={rt.paused ? "play" : "pause"} size={16} /> {rt.paused ? "Tiếp tục" : "Tạm dừng"}
                  </button>
                  <button onClick={rt.stop}>Dừng</button>
                </>
              ) : (
                <button className="btn-primary" disabled={!source || jobRunning} onClick={startRealtime}>
                  <Icon name="play" size={16} /> Bắt đầu
                </button>
              ))}
            {mode === "job" && (
              <button className="btn-primary" disabled={!source || busy} onClick={startJob}>
                <Icon name="play" size={16} /> Xử lý và xuất video
              </button>
            )}
            {rt.running && <span className="badge">{rt.paused ? "Đang tạm dừng" : `${rt.fps.toFixed(1)} FPS xử lý`}</span>}
            <span className="small muted">{settingsLabel(settings, false, true)}</span>
          </div>
        </div>
        {mode === "job" && frames && (
          <p className="card-note">
            Xuất video xử lý đủ {frames.toLocaleString("vi-VN")} frame; trên CPU có thể mất vài phút. Video fps cao nên giảm còn 30 fps trước (ffmpeg) để nhanh hơn.
          </p>
        )}
      </Card>

      {mode === "realtime" && (
        <Card title="3. Kết quả thời gian thực" note={rt.ended ? "Đã phát hết video." : "Mỗi khung hiển thị đúng frame đã được nhận diện; số FPS là tốc độ xử lý, video vẫn phát đúng thời gian thực."}>
          {rt.error && <p className="error">{rt.error}</p>}
          <div className="split">
            <div className="realtime">
              <video ref={video} className="rt-src" muted playsInline preload="auto" />
              <canvas ref={canvas} />
              {!rt.last && <div className="empty">{source ? "Bấm Bắt đầu để phát và nhận diện." : "Chọn một video."}</div>}
              {rt.last && <Latency ms={rt.last.latency_ms} />}
            </div>
            <SeenList seen={rt.seen} />
          </div>
        </Card>
      )}

      {mode === "job" && (jobError || job) && (
        <Card title="3. Video kết quả">
          {jobError && <p className="error">Lỗi: {jobError}</p>}
          {job && (
            <>
              <p>
                Job <code>{job.job_id}</code> — {{ queued: "đang chờ", running: "đang xử lý", done: "xong", failed: "lỗi" }[job.status]}
              </p>
              <progress value={job.progress} max={1} /> {(job.progress * 100).toFixed(0)}%
              {job.error && <p className="error">{job.error}</p>}
              {job.result_video_url && (
                <>
                  <video className="result-video" src={job.result_video_url} controls />
                  <p className="small">
                    <a href={`${job.result_video_url}?download=true`}>Tải video kết quả</a> (nếu trình duyệt không phát được, hãy tải về)
                  </p>
                </>
              )}
              {rows.length > 0 && (
                <>
                  <h2>Biển đã xuất hiện ({rows.length})</h2>
                  <table>
                    <thead>
                      <tr>
                        <th>Thời điểm</th>
                        <th>Biển</th>
                        <th>Số frame</th>
                        <th>Giá trị / chữ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r, i) => (
                        <tr key={i}>
                          <td>{r.first_seen_s?.toFixed(1)} s</td>
                          <td>{r.class_name}</td>
                          <td>{r.frames}</td>
                          <td>{[r.value, r.text, r.sub_sign && `biển phụ: ${r.sub_sign}`].filter(Boolean).join(" · ")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
            </>
          )}
        </Card>
      )}
    </>
  );
}
