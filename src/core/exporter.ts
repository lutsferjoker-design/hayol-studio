// ============================================================================
// EXPORTER MODULE
// High-resolution SVG, 1080p PNG, and frame-accurate WebM video export
// ============================================================================

export function serializeSVG(svgElement: SVGElement): string {
  const serializer = new XMLSerializer();
  let source = serializer.serializeToString(svgElement);
  if (!source.match(/^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)) {
    source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return source;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportSVG(target: SVGElement | string, filename = `hayol-sahna-${Date.now()}.svg`): void {
  const svgString = typeof target === 'string' ? target : serializeSVG(target);
  const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  downloadBlob(blob, filename);
}

export function renderSVGToCanvas(target: SVGElement | string, canvas: HTMLCanvasElement): Promise<void> {
  return new Promise((resolve, reject) => {
    const svgString = typeof target === 'string' ? target : serializeSVG(target);
    const img = new Image();
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    img.onload = () => {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
      URL.revokeObjectURL(url);
      resolve();
    };

    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };

    img.src = url;
  });
}

export async function exportPNG(
  svgElement: SVGElement,
  arg2?: number | string,
  arg3?: number,
  arg4?: string | number
): Promise<void> {
  let width = 1920;
  let height = 1080;
  let filename = `hayol-sahna-${Date.now()}.png`;

  if (typeof arg2 === 'string') {
    filename = arg2;
    if (typeof arg3 === 'number') width = arg3;
    if (typeof arg4 === 'number') height = arg4;
  } else if (typeof arg2 === 'number') {
    width = arg2;
    if (typeof arg3 === 'number') height = arg3;
    if (typeof arg4 === 'string') filename = arg4;
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  await renderSVGToCanvas(svgElement, canvas);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, filename);
      }
      resolve();
    }, 'image/png');
  });
}

export interface VideoExportOptions {
  svgElement: SVGElement;
  duration: number;
  fps?: number;
  width?: number;
  height?: number;
  renderFrame: (timeSec: number) => void;
  onProgress?: (progressPercent: number, frame: number, totalFrames: number) => void;
  filename?: string;
}

export async function exportWebMVideo(options: VideoExportOptions): Promise<void> {
  const {
    svgElement,
    duration,
    fps = 30,
    width = 1920,
    height = 1080,
    renderFrame,
    onProgress,
    filename = `hayol-multfilm-${Date.now()}.webm`,
  } = options;

  const totalFrames = Math.ceil(duration * fps);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const stream = canvas.captureStream(fps);
  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm';

  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: 10_000_000,
  });

  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  return new Promise((resolve, reject) => {
    recorder.onstop = () => {
      try {
        const videoBlob = new Blob(chunks, { type: 'video/webm' });
        downloadBlob(videoBlob, filename);
        resolve();
      } catch (err) {
        reject(err);
      }
    };

    recorder.start();

    (async () => {
      for (let f = 0; f <= totalFrames; f++) {
        const t = (f / totalFrames) * duration;
        renderFrame(t);
        await renderSVGToCanvas(svgElement, canvas);

        const progressPercent = Math.round((f / totalFrames) * 100);
        onProgress?.(progressPercent, f, totalFrames);

        // Small yield so browser UI remains responsive
        await new Promise((r) => setTimeout(r, 1000 / fps));
      }
      recorder.stop();
    })().catch((err) => {
      recorder.stop();
      reject(err);
    });
  });
}

export async function exportVideoMP4(
  svgString: string,
  filename: string = 'stickman_studio_scene.mp4',
  options: {
    duration?: number;
    fps?: number;
    width?: number;
    height?: number;
    text?: string;
    onProgress?: (msg: string) => void;
  } = {}
): Promise<boolean> {
  if (options.onProgress) options.onProgress('Video kadrlar render qilinmoqda...');
  try {
    const response = await fetch('/api/ai/render-video', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        svg: svgString,
        text: options.text || '',
        duration: options.duration || 5.0,
        fps: options.fps || 24,
        width: options.width || 1280,
        height: options.height || 720,
      }),
    });

    if (!response.ok) {
      let errMsg = 'Video render qilishda xatolik yuz berdi.';
      try {
        const errJson = await response.json();
        errMsg = errJson.error?.message || errMsg;
      } catch {}
      throw new Error(errMsg);
    }

    if (options.onProgress) options.onProgress('Video fayl tayyorlandi, yuklab olinmoqda...');
    const blob = await response.blob();
    downloadBlob(blob, filename);
    return true;
  } catch (error: any) {
    console.error('[exportVideoMP4 error]', error);
    throw error;
  }
}
