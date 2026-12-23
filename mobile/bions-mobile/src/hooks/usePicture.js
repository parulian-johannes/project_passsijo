import { useCallback, useEffect, useRef, useState } from 'react';
import { pickPicture } from '../services/pickPicture';
import { uploadPicture, waitForScan } from '../services/uploadService';
import { uploadStage } from '../utils/uploads';

const NONE = { stage: 'none', uri: null, file: null, error: null };

/**
 * Satu gambar untuk postingan yang sedang ditulis: dipilih, langsung diunggah, lalu ditunggu sampai lolos pemeriksaan
 * keamanan. Memilih gambar lain atau menghapusnya menghentikan yang sedang berjalan.
 *
 * `stage`: none · uploading · checking (sedang ditanyakan) · waiting (pemeriksaan belum selesai, bisa ditanya lagi) ·
 * ready · refused (tidak lolos) · failed (belum terunggah, bisa diulang).
 *
 * @returns {{ stage: string, uri: string|null, fileId: number|null, error: any, choose: () => Promise<void>,
 *   retry: () => void, checkAgain: () => void, remove: () => void }}
 */
export function usePicture() {
  const [state, setState] = useState(NONE);
  const source = useRef(null);
  const running = useRef(null);
  const isPicking = useRef(false);

  useEffect(() => () => running.current?.abort(), []);

  const run = useCallback(async (picture, stored) => {
    running.current?.abort();
    const task = new AbortController();
    running.current = task;
    const show = (next) => {
      if (running.current === task && !task.signal.aborted) setState({ uri: picture.uri, file: null, error: null, ...next });
    };
    let file = stored;
    try {
      if (!file) {
        show({ stage: 'uploading' });
        file = await uploadPicture(await picture.read(), task.signal);
      }
      show({ stage: 'checking', file });
      file = await waitForScan(file, task.signal);
      const stage = uploadStage(file);
      show({ stage: stage === 'checking' ? 'waiting' : stage, file });
    } catch (error) {
      show(file ? { stage: 'waiting', file, error } : { stage: 'failed', error });
    }
  }, []);

  const choose = useCallback(async () => {
    if (isPicking.current) return;
    isPicking.current = true;
    try {
      const picture = await pickPicture();
      if (!picture) return;
      source.current = picture;
      run(picture, null);
    } finally {
      isPicking.current = false;
    }
  }, [run]);

  return {
    stage: state.stage,
    uri: state.uri,
    error: state.error,
    fileId: state.stage === 'ready' ? state.file.fileId : null,
    choose,
    retry: () => run(source.current, null),
    checkAgain: () => run(source.current, state.file),
    remove: () => {
      running.current?.abort();
      source.current = null;
      setState(NONE);
    },
  };
}
