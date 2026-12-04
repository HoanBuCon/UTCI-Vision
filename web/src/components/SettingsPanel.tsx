import { useLoaded } from "../api/useHealth";
import { useSettings } from "../settings";
import DegradeControl from "./DegradeControl";
import { Card, Seg, Switch } from "./ui";

export type SettingField = "imgsz" | "enhance" | "verifier" | "tiled" | "ocr" | "degrade";
const ALL: SettingField[] = ["imgsz", "enhance", "verifier", "tiled", "ocr", "degrade"];

/** Bảng cấu hình pipeline DÙNG CHUNG: đổi ở trang nào cũng áp dụng cho mọi trang demo (ảnh, so sánh, video, webcam).
 *  `fields` chỉ ẩn những mục trang đó không dùng, không tạo cấu hình riêng. */
export default function SettingsPanel({ fields = ALL, title = "Cấu hình pipeline", disabled }: { fields?: SettingField[]; title?: string; disabled?: boolean }) {
  const { settings: s, set, reset, isDefault } = useSettings();
  const verifierLoaded = useLoaded("verifier");
  const ocrLoaded = useLoaded("ocr");
  const has = (f: SettingField) => fields.includes(f);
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
        {has("imgsz") && (
          <div className="control">
            <span>Kích thước suy luận</span>
            <Seg
              value={s.imgsz}
              onChange={(v) => !disabled && set({ imgsz: v })}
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
                  disabled={disabled || verifierLoaded === false}
                  title={verifierLoaded === false ? "Chưa có trọng số bộ xác minh" : "LightGBM trên đặc trưng ngữ cảnh YOLO + màu + hình học"}
                  onChange={(v) => set({ verifier: v })}
                />
              )}
              {has("tiled") && (
                <Switch
                  label="Cắt ô (tiling)"
                  checked={s.tiled}
                  disabled={disabled}
                  title="Chạy YOLO trên các ô 640 px chồng lấn — tăng recall biển nhỏ, giảm precision, chậm hơn (T3)"
                  onChange={(v) => set({ tiled: v })}
                />
              )}
              {has("ocr") && (
                <Switch
                  label="Đọc số / chữ (OCR)"
                  checked={s.ocr}
                  disabled={disabled || ocrLoaded === false}
                  title="VietOCR đọc giá trị và chữ trên biển; tắt để chạy nhanh hơn"
                  onChange={(v) => set({ ocr: v })}
                />
              )}
            </div>
          </div>
        )}
        {has("degrade") && <DegradeControl value={s.degrade} onChange={(d) => !disabled && set({ degrade: d })} />}
      </div>
    </Card>
  );
}
