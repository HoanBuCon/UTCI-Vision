import { useRef } from "react";
import Latency from "../components/Latency";
import SeenList from "../components/SeenList";
import SettingsPanel from "../components/SettingsPanel";
import { useRealtime } from "../components/useRealtime";
import { pipelineParams, settingsLabel, useSettings } from "../settings";

const MAX_WIDTH = 960;

/** Trang Webcam realtime (FR-WEB-03): camera -> WebSocket (back-pressure, cấu hình dùng chung) -> khung biển + FPS + biển vừa gặp. */
export default function WebcamPage() {
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { settings } = useSettings();
  const rt = useRealtime();

  async function start() {
    rt.setError(null);
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 } }, audio: false });
    } catch (e) {
      rt.setError(`Không mở được camera: ${(e as Error).message}`);
      return;
    }
    const v = video.current!;
    v.srcObject = stream;
    await v.play();
    rt.start(v, canvas.current!, {
      params: pipelineParams(settings),
      maxWidth: MAX_WIDTH,
      cleanup: () => {
        stream.getTracks().forEach((t) => t.stop());
        v.srcObject = null;
      },
    });
  }

  return (
    <section>
      <h1>Webcam thời gian thực</h1>
      <SettingsPanel fields={["method", "imgsz", "enhance", "verifier", "tiled", "ocr"]} disabled={rt.running} />
      <p>
        {rt.running ? <button onClick={rt.stop}>Dừng</button> : <button onClick={start}>Bật camera</button>}{" "}
        {rt.running && <span className="badge">{rt.fps.toFixed(1)} FPS</span>} <span className="small muted">{settingsLabel(settings, false, true)}</span>
      </p>
      {rt.error && <p className="error">{rt.error}</p>}
      <div className="split">
        <div className="realtime">
          <video ref={video} className="rt-src" muted playsInline />
          <canvas ref={canvas} />
          {rt.last && <Latency ms={rt.last.latency_ms} />}
        </div>
        <SeenList seen={rt.seen} />
      </div>
    </section>
  );
}
