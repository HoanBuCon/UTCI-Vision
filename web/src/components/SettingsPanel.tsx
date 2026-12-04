import { useLoaded } from "../api/useHealth";
import { useSettings } from "../settings";
import DegradeControl from "./DegradeControl";
import { Card, Seg, Switch } from "./ui";

export type SettingField = "method" | "imgsz" | "enhance" | "verifier" | "tiled" | "ocr" | "degrade";
const ALL: SettingField[] = ["imgsz", "enhance", "verifier", "tiled", "ocr", "degrade"];

/** Bảng cấu hình pipeline DÙNG CHUNG: đổi ở trang nào cũng áp dụng cho mọi trang demo (ảnh, so sánh, video, webcam).
 *  `fields` chỉ ẩn những mục trang đó không dùng, không tạo cấu hình riêng. */
export default function SettingsPanel({ fields = ALL, title = "Cấu hình pipeline", disabled }: { fields?: SettingField[]; title?: string; disabled?: boolean }) {
  const { settings: s, set, reset, isDefault } = useSettings();
  const verifierLoaded = useLoaded("verifier");
  const ocrLoaded = useLoaded("ocr");
  const classicLoaded = useLoaded("classic");
  const has = (f: SettingField) => fields.includes(f);
  // CV truyền thống (trang Video / Webcam) không dùng YOLO, bộ xác minh, OCR: khoá các mục đó
  const cv = has("method") && s.method === "cv";
  const dlOnly = cv ? "Chỉ áp dụng cho hệ thống học sâu" : undefined;
  return (
    <Card
      title={title}
      extra={
        <button onClick={reset} disabled={disabled || isDefault} title="Về cấu hình mặc định của máy chủ (configs/pipeline.yaml)">
          Mặc định
        </button>
      }
      note="Cấu hình dùng chung cho mọi trang demo (ảnh, so sánh, video, webcam) và được nhớ trong trình duyệt. Mặc định lấy từ configs/pipeline.yaml."
    >
      <div className="controls">
        {has("method") && (
          <div className="control" title={classicLoaded === false ? "Máy chủ chưa có bộ phân loại HOG + SVM (scripts/train_hog_svm.py)" : undefined}>
            <span>Hệ thống</span>
            <Seg
              value={s.method}
              onChange={(v) => !disabled && set({ method: v })}
              options={[
                { value: "dl", label: "Học sâu (YOLO11s)" },
                { value: "cv", label: "CV truyền thống" },
              ]}
            />
          </div>
        )}
        {has("imgsz") && (
          <div className={`control ${cv ? "is-off" : ""}`} title={dlOnly}>
            <span>Kích thước suy luận</span>
            <Seg
              value={s.imgsz}
              onChange={(v) => !disabled && !cv && set({ imgsz: v })}
              options={[960, 1280, 1600].map((v) => ({ value: v, label: String(v) }))}
            />
          </div>
        )}
        {(has("enhance") || has("verifier") || has("tiled") || has("ocr")) && (
          <div className="control">
            <span>Khâu</span>
            <div className="row-flex">
              {has("enhance") && <Switch label="Tăng cường thích nghi" checked={s.enhance} disabled={disabled} onChange={(v) => set({ enhance: v })} />}
              {has("verifier") && (
                <Switch
                  label="Bộ xác minh"
                  checked={s.verifier}
                  disabled={disabled || cv || verifierLoaded === false}
                  title={dlOnly ?? (verifierLoaded === false ? "Chưa có trọng số bộ xác minh" : "LightGBM trên đặc trưng ngữ cảnh YOLO + màu + hình học")}
                  onChange={(v) => set({ verifier: v })}
                />
              )}
              {has("tiled") && (
                <Switch
                  label="Cắt ô (tiling)"
                  checked={s.tiled}
                  disabled={disabled || cv}
                  title={dlOnly ?? "Chạy YOLO trên các ô 640 px chồng lấn — tăng recall biển nhỏ, giảm precision, chậm hơn (T3)"}
                  onChange={(v) => set({ tiled: v })}
                />
              )}
              {has("ocr") && (
                <Switch
                  label="Đọc số / chữ (OCR)"
                  checked={s.ocr}
                  disabled={disabled || cv || ocrLoaded === false}
                  title={dlOnly ?? "VietOCR đọc giá trị và chữ trên biển; tắt để chạy nhanh hơn"}
                  onChange={(v) => set({ ocr: v })}
                />
              )}
            </div>
          </div>
        )}
        {has("degrade") && <DegradeControl value={s.degrade} onChange={(d) => !disabled && set({ degrade: d })} />}
      </div>
      {cv && (
        <p className="small muted" style={{ margin: "10px 0 0" }}>
          CV truyền thống: (tăng cường) → phân đoạn màu HSV + lọc hình dạng → HOG + màu + SVM → theo vết Kalman. Không dùng mạng nơ-ron, chạy realtime trên CPU
          (~20–25 ms / frame 1280 px); không đọc số / chữ.{classicLoaded === false && " Máy chủ chưa có bộ phân loại HOG + SVM."}
        </p>
      )}
    </Card>
  );
}
