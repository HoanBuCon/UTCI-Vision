import { useCallback, useEffect, useRef, useState } from "react";
import { api, type PipelineParams } from "../api/client";
import type { Detection, DetectResponse } from "../api/types";
import { SUPERCLASS_COLOR } from "../api/useClasses";

export interface SeenSign {
  det: Detection;
  /** giây trong video khi gặp lần đầu (chỉ có với nguồn là tệp video) */
  t: number | null;
}

interface StartOptions {
  params: PipelineParams;
  /** frame gửi lên được thu nhỏ về chiều rộng này (máy chủ giới hạn ở configs/api.yaml: stream.max_width) */
  maxWidth: number;
  /** nguồn là tệp video: ghi thời điểm trong video và tự dừng khi phát hết */
  file?: boolean;
  /** dọn dẹp riêng của nguồn (tắt camera...) khi dừng */
  cleanup?: () => void;
}

type Frame = HTMLCanvasElement | OffscreenCanvas;

/** Canvas chụp frame. OffscreenCanvas.convertToBlob mã hoá JPEG ~10 ms; HTMLCanvasElement.toBlob chạy ở tác vụ rảnh
 *  nên có thể mất ~1 s khi trang đang bận vẽ — chỉ dùng khi trình duyệt không có OffscreenCanvas. */
function makeGrab(): { canvas: Frame; encode: () => Promise<Blob | null> } {
  if (typeof OffscreenCanvas !== "undefined") {
    const canvas = new OffscreenCanvas(1, 1);
    return { canvas, encode: () => canvas.convertToBlob({ type: "image/jpeg", quality: 0.85 }) };
  }
  const canvas = document.createElement("canvas");
  return { canvas, encode: () => new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.85)) };
}

function drawResult(canvas: HTMLCanvasElement, frame: Frame, res: DetectResponse) {
  canvas.width = frame.width;
  canvas.height = frame.height;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(frame, 0, 0);
  const s = frame.width / res.image_size[0];
  ctx.font = `600 ${Math.max(13, canvas.width / 60)}px system-ui`;
  ctx.lineWidth = Math.max(2, canvas.width / 480);
  for (const d of res.detections) {
    const [x1, y1, x2, y2] = d.bbox.map((n) => n * s);
    const color = SUPERCLASS_COLOR[d.superclass] ?? "#22c55e";
    ctx.strokeStyle = color;
    ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
    const label = `${d.track_id !== null ? `#${d.track_id} ` : ""}${d.class_name}${d.value ? ` ${d.value.number} ${d.value.unit}` : ""}`;
    const w = ctx.measureText(label).width + 8;
    const h = parseInt(ctx.font.split(" ")[1], 10) + 6;
    const y = y1 - h >= 0 ? y1 - h : y2;
    ctx.fillStyle = color;
    ctx.fillRect(x1, y, w, h);
    ctx.fillStyle = "#fff";
    ctx.fillText(label, x1 + 4, y + h - 5);
  }
}

/** Nhận diện realtime từ một <video> (webcam hoặc tệp video đang phát): chụp frame -> WebSocket /stream (cùng cấu hình
 *  với các trang khác) -> vẽ đúng frame đã gửi kèm khung biển lên canvas. Back-pressure: chỉ gửi frame mới khi đã nhận
 *  kết quả, nên khi máy chậm hơn tốc độ phát thì các frame ở giữa bị bỏ qua — video vẫn chạy đúng thời gian thực. */
export function useRealtime() {
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fps, setFps] = useState(0);
  const [last, setLast] = useState<DetectResponse | null>(null);
  const [seen, setSeen] = useState<Record<number, SeenSign>>({});
  const [ended, setEnded] = useState(false);
  const stopRef = useRef<() => void>(() => {});
  const pauseRef = useRef<(on: boolean) => void>(() => {});

  useEffect(() => () => stopRef.current(), []);

  const start = useCallback((video: HTMLVideoElement, canvas: HTMLCanvasElement, o: StartOptions) => {
    stopRef.current();
    setError(null);
    setSeen({});
    setLast(null);
    setFps(0);
    setEnded(false);
    setPaused(false);
    const { canvas: grab, encode } = makeGrab();
    const ws = new WebSocket(api.streamUrl(o.params));
    ws.binaryType = "arraybuffer";
    let alive = true;
    let frames = 0;
    let t0 = performance.now();
    let sentAt: number | null = null;
    let hold = false; // người dùng đang tạm dừng
    let idle = false; // vòng gửi đã nghỉ vì tạm dừng (không còn frame nào chờ kết quả)

    const stop = (reason?: string) => {
      if (!alive) return;
      alive = false;
      ws.close();
      o.cleanup?.();
      setRunning(false);
      setPaused(false);
      if (reason) setError(reason);
    };
    stopRef.current = () => stop();

    const send = () => {
      if (!alive || ws.readyState !== WebSocket.OPEN) return;
      if (o.file && video.ended) {
        setEnded(true);
        stop();
        return;
      }
      if (hold) {
        idle = true;
        return;
      }
      if (!video.videoWidth) {
        window.setTimeout(send, 50); // video chưa có frame
        return;
      }
      const scale = Math.min(1, o.maxWidth / video.videoWidth);
      grab.width = Math.round(video.videoWidth * scale);
      grab.height = Math.round(video.videoHeight * scale);
      (grab.getContext("2d") as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D).drawImage(video, 0, 0, grab.width, grab.height);
      sentAt = o.file ? video.currentTime : null;
      encode().then(
        (blob) => blob && alive && ws.readyState === WebSocket.OPEN && ws.send(blob),
        () => stop("Không mã hoá được frame"),
      );
    };

    // Tạm dừng: dừng video và ngừng gửi frame nhưng giữ WebSocket, nên mã theo vết và danh sách biển không mất.
    pauseRef.current = (on) => {
      if (!alive || on === hold) return;
      hold = on;
      setPaused(on);
      if (on) {
        video.pause();
        return;
      }
      frames = 0;
      t0 = performance.now();
      if (!video.ended) video.play().catch((e: Error) => alive && !hold && stop(`Không phát tiếp được video: ${e.message}`));
      if (idle) {
        idle = false;
        send();
      }
    };

    ws.onopen = send;
    ws.onmessage = (msg) => {
      const res = JSON.parse(msg.data as string) as DetectResponse & { error?: string };
      if (res.error) {
        stop(res.error);
        return;
      }
      setLast(res);
      drawResult(canvas, grab, res); // grab vẫn giữ đúng frame vừa gửi (chưa chụp frame mới)
      const t = sentAt;
      if (res.detections.length) {
        setSeen((prev) => {
          let next: Record<number, SeenSign> | null = null;
          for (const d of res.detections) {
            if (d.track_id === null) continue;
            next ??= { ...prev };
            next[d.track_id] = { det: d, t: prev[d.track_id]?.t ?? t };
          }
          return next ?? prev;
        });
      }
      frames += 1;
      const now = performance.now();
      if (now - t0 > 1000) {
        setFps((frames * 1000) / (now - t0));
        frames = 0;
        t0 = now;
      }
      send();
    };
    ws.onerror = () => stop("Mất kết nối WebSocket tới API");
    ws.onclose = () => alive && stop("WebSocket đã đóng");
    setRunning(true);
  }, []);

  const stop = useCallback(() => stopRef.current(), []);
  const setPause = useCallback((on: boolean) => pauseRef.current(on), []);
  return { running, paused, error, setError, fps, last, seen, ended, start, stop, setPause };
}
