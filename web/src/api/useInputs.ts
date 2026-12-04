import { useCallback, useEffect, useState } from "react";
import { api } from "./client";
import type { InputFile } from "./types";

let cache: Promise<InputFile[]> | null = null;

/** Ảnh / video đặt sẵn trong thư mục inputs/ của máy chủ (GET /inputs). `reload()` quét lại thư mục. */
export function useInputs(): { inputs: InputFile[]; loaded: boolean; error: string | null; reload: () => void } {
  const [inputs, setInputs] = useState<InputFile[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let alive = true;
    cache ??= api.inputs().catch((e) => {
      cache = null;
      throw e;
    });
    cache.then(
      (list) => alive && (setInputs(list), setError(null), setLoaded(true)),
      (e: Error) => alive && (setError(e.message), setLoaded(true)),
    );
    return () => {
      alive = false;
    };
  }, [tick]);

  const reload = useCallback(() => {
    cache = null;
    setTick((t) => t + 1);
  }, []);
  return { inputs, loaded, error, reload };
}
