import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api, type Method, type PipelineParams } from "./api/client";
import type { PipelineSettings } from "./api/types";
import { NO_DEGRADE, type DegradeValue } from "./components/DegradeControl";

/** Cấu hình demo dùng chung cho mọi trang (ảnh, so sánh, CV truyền thống, video, webcam).
 *  Mặc định lấy từ API (configs/pipeline.yaml); thay đổi trên web được nhớ trong trình duyệt. */
export interface DemoSettings extends PipelineSettings {
  degrade: DegradeValue;
  /** hệ thống cho video / webcam */
  method: Method;
}

/** Dùng khi API chưa trả lời — trùng configs/pipeline.yaml hiện tại. */
const FALLBACK: DemoSettings = { enhance: true, verifier: false, imgsz: 1280, tiled: false, ocr: true, degrade: NO_DEGRADE, method: "dl" };
const KEY = "utci.demoSettings";

interface Ctx {
  settings: DemoSettings;
  defaults: DemoSettings;
  set: (patch: Partial<DemoSettings>) => void;
  reset: () => void;
  isDefault: boolean;
}

const SettingsContext = createContext<Ctx | null>(null);

function loadSaved(): Partial<DemoSettings> | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Partial<DemoSettings>) : null;
  } catch {
    return null;
  }
}

function save(s: DemoSettings | null) {
  try {
    if (s) window.localStorage.setItem(KEY, JSON.stringify(s));
    else window.localStorage.removeItem(KEY);
  } catch {
    /* trình duyệt chặn lưu — vẫn chạy với cấu hình trong bộ nhớ */
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [defaults, setDefaults] = useState<DemoSettings>(FALLBACK);
  const [settings, setSettings] = useState<DemoSettings>(() => ({ ...FALLBACK, ...loadSaved() }));

  useEffect(() => {
    api.settings().then(
      (s) => {
        const d: DemoSettings = { ...s, degrade: NO_DEGRADE, method: "dl" };
        setDefaults(d);
        setSettings({ ...d, ...loadSaved() }); // chưa chỉnh gì trên web -> đúng cấu hình máy chủ
      },
      () => {
        /* API chưa sẵn sàng — giữ FALLBACK */
      },
    );
  }, []);

  const set = useCallback((patch: Partial<DemoSettings>) => {
    setSettings((s) => {
      const next = { ...s, ...patch };
      save(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    save(null);
    setSettings(defaults);
  }, [defaults]);

  const isDefault = useMemo(() => JSON.stringify(settings) === JSON.stringify(defaults), [settings, defaults]);
  const value = useMemo(() => ({ settings, defaults, set, reset, isDefault }), [settings, defaults, set, reset, isDefault]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): Ctx {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings phải nằm trong <SettingsProvider>");
  return ctx;
}

/** Tham số pipeline gửi lên API (không gồm mô phỏng điều kiện xấu). */
export function pipelineParams(s: DemoSettings): PipelineParams {
  return { enhance: s.enhance, verifier: s.verifier, imgsz: s.imgsz, tiled: s.tiled, ocr: s.ocr, method: s.method };
}

/** Nhãn ngắn của cấu hình. `video` = trang Video / Webcam (có chọn hệ thống DL / CV, không có giả lập). */
export function settingsLabel(s: DemoSettings, withDegrade = true, video = false): string {
  if (video && s.method === "cv") return ["CV truyền thống", s.enhance ? "tăng cường" : "không tăng cường"].join(" · ");
  const deg = withDegrade && s.degrade.kind ? { dark: "tối", noise: "nhiễu", blur: "mờ" }[s.degrade.kind] : null;
  return [`${s.imgsz}px`, s.tiled && "cắt ô", s.enhance ? "tăng cường" : "không tăng cường", s.verifier && "xác minh", !s.ocr && "không OCR", deg && `giả lập ${deg}`]
    .filter(Boolean)
    .join(" · ");
}
