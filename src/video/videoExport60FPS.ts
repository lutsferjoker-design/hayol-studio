// ============================================================================
// 60 FPS CINEMATIC VIDEO EXPORTER
// Renders ultra-smooth 60 FPS Full HD (1080p / 720p) WebM videos with:
// 1. CapCut-style camera transformations (Zoom In, Zoom Out, Pan, Shake, Pulse)
// 2. 100% SYNCHRONIZED background & character animation (background never freezes)
// 3. Multi-kadr seamless concatenation for full movie export
// ============================================================================

import { VideoKadr, VideoProject } from './videoStoryboard';
import { calculateCameraTransform, CameraTransform } from './cameraEffects';
import { SceneV2Renderer } from '../core/sceneV2Renderer';
import { applyCharacterPoseToDom } from '../characters/characterPoseRegistry';
import { downloadBlob, renderSVGToCanvas } from '../core/exporter';

export interface Export60FPSOptions {
  width?: number;
  height?: number;
  fps?: number; // default 60
  bitrate?: number; // default 16_000_000 (16 Mbps)
}

/**
 * Apply synchronized motion to all characters and background elements inside the SVG for time tSec
 */
export function syncSceneAndBackgroundAnimation(
  svgElement: SVGSVGElement,
  kadr: VideoKadr,
  tSec: number,
  transform: CameraTransform,
  width = 1280,
  height = 720
): void {
  // 1. Apply Camera Transform to the outer wrapper or root
  let viewportGroup = svgElement.querySelector<SVGGElement>('#camera-viewport-group');
  if (!viewportGroup) {
    // If not wrapped yet, create wrapper around all child nodes
    viewportGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    viewportGroup.id = 'camera-viewport-group';
    while (svgElement.firstChild) {
      viewportGroup.appendChild(svgElement.firstChild);
    }
    svgElement.appendChild(viewportGroup);
  }

  const cx = width / 2;
  const cy = height / 2;
  if (transform.rotation !== 0) {
    viewportGroup.setAttribute(
      'transform',
      `translate(${transform.translateX.toFixed(2)}, ${transform.translateY.toFixed(2)}) scale(${transform.scale.toFixed(4)}) rotate(${transform.rotation.toFixed(2)} ${cx} ${cy})`
    );
  } else {
    viewportGroup.setAttribute(
      'transform',
      `translate(${transform.translateX.toFixed(2)}, ${transform.translateY.toFixed(2)}) scale(${transform.scale.toFixed(4)})`
    );
  }

  // 2. Synchronized Living Background Motion (Atmosphere, Lights, Parallax)
  // Ensure background elements breathe, lights pulse, and clouds drift without clipping root background
  const cloudLayers = svgElement.querySelectorAll<SVGGraphicsElement>('#cloudsLayer, #starsLayer, .clouds-group, [data-ambient="drift"]');
  cloudLayers.forEach((layer) => {
    const shift = (tSec * 16) % width;
    layer.setAttribute('transform', `translate(${shift.toFixed(1)}, 0)`);
  });

  // Background light beams & neon glow pulsing
  const lightBeams = svgElement.querySelectorAll<SVGGraphicsElement>('[data-ambient="light"], .light-beam, [id*="Beam"]');
  lightBeams.forEach((beam, bIdx) => {
    const pulseOp = 0.75 + 0.25 * Math.sin(tSec * 2.2 + bIdx);
    beam.style.opacity = pulseOp.toFixed(2);
  });

  // Background gentle ambient parallax sway (so ground and walls have life without sliding away)
  const bgParallax = svgElement.querySelectorAll<SVGGraphicsElement>('.bg-parallax, [data-asset-type="environment"]');
  bgParallax.forEach((elem, pIdx) => {
    const pSwayX = Math.sin(tSec * 0.8 + pIdx) * 2.5;
    const pSwayY = Math.cos(tSec * 0.6 + pIdx) * 1.5;
    elem.setAttribute('transform', `translate(${pSwayX.toFixed(1)}, ${pSwayY.toFixed(1)})`);
  });

  // 3. Synchronized Character Motions
  kadr.sceneV2.objects.forEach((obj, idx) => {
    if (obj.assetType !== 'character' || obj.visible === false) return;
    const rawId = String(obj.id).replace(/[^a-zA-Z0-9_-]/g, '_');
    const charGroup = svgElement.querySelector(`[data-object-id="${obj.id}"]`)
      || svgElement.querySelector(`[data-character-id="${obj.id}"]`);
    if (!charGroup) return;

    const offset = idx * 1.25;
    const isWalk = obj.pose === 'walk' || obj.pose === 'run';
    const isAttack = obj.pose === 'attack' || obj.pose === 'strike';

    if (isWalk) {
      const p = (tSec + offset) * 3.5;
      const walkPose = {
        ...((obj as any).rigPose || {}),
        head: Math.round(3 * Math.sin(p)),
        torso: Math.round(4 * Math.sin(p * 2)),
        mouth: Math.round(2 + 2 * Math.sin(p * 2)),
        armL: Math.round(34 * Math.sin(p + Math.PI)),
        forearmL: Math.round(-15 + 18 * Math.max(0, Math.sin(p))),
        wristL: Math.round(10 * Math.sin(p + Math.PI)),
        armR: Math.round(34 * Math.sin(p)),
        forearmR: Math.round(-15 + 18 * Math.max(0, Math.sin(p + Math.PI))),
        wristR: Math.round(10 * Math.sin(p)),
        legL: Math.round(36 * Math.sin(p)),
        shinL: Math.round(16 + 24 * Math.max(0, Math.sin(p))),
        legR: Math.round(36 * Math.sin(p + Math.PI)),
        shinR: Math.round(16 + 24 * Math.max(0, Math.sin(p + Math.PI))),
      };
      applyCharacterPoseToDom(charGroup as unknown as SVGElement, obj.asset, rawId, walkPose);
    } else if (isAttack) {
      const p = (tSec + offset) * 2.8;
      const actionPose = {
        ...((obj as any).rigPose || {}),
        torso: Math.round(6 * Math.sin(p)),
        head: Math.round(8 * Math.sin(p * 1.4)),
        mouth: Math.round(8 + 8 * Math.sin(p * 2.8)),
        armL: Math.round(-32 + 26 * Math.sin(p)),
        forearmL: Math.round(-38 + 20 * Math.cos(p * 1.2)),
        wristL: Math.round(16 * Math.sin(p * 2)),
        armR: Math.round(-46 + 32 * Math.cos(p * 0.9)),
        forearmR: Math.round(-48 + 22 * Math.sin(p * 1.3)),
        wristR: Math.round(-18 * Math.cos(p * 2)),
        legL: Math.round(6 * Math.sin(p * 0.5)),
        shinL: 4,
        legR: Math.round(-6 * Math.sin(p * 0.5)),
        shinR: 4,
      };
      applyCharacterPoseToDom(charGroup as unknown as SVGElement, obj.asset, rawId, actionPose);
    } else {
      // Natural living breathing
      const breath = Math.sin((tSec + offset) * 1.8);
      const micro = Math.cos((tSec + offset) * 1.0);
      const ambientPose = {
        ...((obj as any).rigPose || {}),
        torso: Math.round(3.5 * breath),
        head: Math.round(-2 * micro + 1.5 * breath),
        mouth: Math.round(2 + Math.max(0, breath * 2)),
        armL: Math.round(12 + 4 * breath),
        forearmL: Math.round(-18 + 3 * breath),
        wristL: Math.round(5 * micro),
        armR: Math.round(-14 - 4 * breath),
        forearmR: Math.round(-20 - 3 * breath),
        wristR: Math.round(-5 * micro),
      };
      applyCharacterPoseToDom(charGroup as unknown as SVGElement, obj.asset, rawId, ambientPose);
    }
  });
}

/**
 * Export a single Kadr at 60 FPS
 */
export async function exportKadr60FPS(
  kadr: VideoKadr,
  options: Export60FPSOptions = {},
  onProgress?: (progressPercent: number, frame: number, totalFrames: number) => void
): Promise<void> {
  const fps = options.fps || 60;
  const width = options.width || 1280;
  const height = options.height || 720;
  const duration = kadr.duration || 5.0;
  const totalFrames = Math.ceil(duration * fps);

  // Setup offscreen render stage
  const stage = document.createElement('div');
  stage.style.position = 'fixed';
  stage.style.left = '-99999px';
  stage.style.top = '-99999px';
  stage.style.width = `${width}px`;
  stage.style.height = `${height}px`;
  stage.style.visibility = 'hidden';
  document.body.appendChild(stage);

  const renderer = new SceneV2Renderer(stage);
  renderer.render(kadr.sceneV2);

  const svgElement = stage.querySelector('svg');
  if (!svgElement) {
    document.body.removeChild(stage);
    throw new Error("Sahna SVG elementi topilmadi");
  }

  // Setup Canvas for video capture
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const stream = canvas.captureStream(fps);
  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm';

  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: options.bitrate || 16_000_000,
  });

  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  return new Promise((resolve, reject) => {
    recorder.onstop = () => {
      try {
        const videoBlob = new Blob(chunks, { type: 'video/webm' });
        const cleanName = (kadr.title || `kadr_${kadr.number}`).replace(/[^a-zA-Z0-9_\u0400-\u04FF]/g, '_');
        downloadBlob(videoBlob, `hayol_${cleanName}_60fps.webm`);
        document.body.removeChild(stage);
        resolve();
      } catch (err) {
        document.body.removeChild(stage);
        reject(err);
      }
    };

    recorder.start();

    (async () => {
      for (let f = 0; f <= totalFrames; f++) {
        const progress = f / totalFrames;
        const tSec = progress * duration;

        // 1. Calculate camera transform
        const transform = calculateCameraTransform(kadr.cameraEffect, progress, width, height);

        // 2. Synchronize character joints & background layers
        syncSceneAndBackgroundAnimation(svgElement, kadr, tSec, transform, width, height);

        // 3. Render SVG frame onto Canvas
        await renderSVGToCanvas(svgElement, canvas);

        // 4. Progress callback
        const percent = Math.min(100, Math.round(progress * 100));
        onProgress?.(percent, f, totalFrames);

        // Frame timing yield for browser responsiveness
        await new Promise((r) => setTimeout(r, 1000 / fps));
      }
      recorder.stop();
    })().catch((err) => {
      recorder.stop();
      document.body.removeChild(stage);
      reject(err);
    });
  });
}

/**
 * Export the entire Video Project (all kadrs seamlessly concatenated) at 60 FPS
 */
export async function exportFullProject60FPS(
  project: VideoProject,
  options: Export60FPSOptions = {},
  onProgress?: (overallPercent: number, kadrIndex: number, totalKadrs: number, msg: string) => void
): Promise<void> {
  const fps = options.fps || 60;
  const width = options.width || 1280;
  const height = options.height || 720;

  const totalKadrs = project.kadrs.length;
  if (totalKadrs === 0) throw new Error("Loyihada kadrlar mavjud emas");

  // Setup offscreen render stage
  const stage = document.createElement('div');
  stage.style.position = 'fixed';
  stage.style.left = '-99999px';
  stage.style.top = '-99999px';
  stage.style.width = `${width}px`;
  stage.style.height = `${height}px`;
  stage.style.visibility = 'hidden';
  document.body.appendChild(stage);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const stream = canvas.captureStream(fps);
  const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
    ? 'video/webm;codecs=vp9'
    : 'video/webm';

  const recorder = new MediaRecorder(stream, {
    mimeType,
    videoBitsPerSecond: options.bitrate || 16_000_000,
  });

  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  const renderer = new SceneV2Renderer(stage);

  return new Promise((resolve, reject) => {
    recorder.onstop = () => {
      try {
        const videoBlob = new Blob(chunks, { type: 'video/webm' });
        const cleanName = project.name.replace(/[^a-zA-Z0-9_\u0400-\u04FF]/g, '_');
        downloadBlob(videoBlob, `hayol_${cleanName}_full_60fps.webm`);
        document.body.removeChild(stage);
        resolve();
      } catch (err) {
        document.body.removeChild(stage);
        reject(err);
      }
    };

    recorder.start();

    (async () => {
      for (let k = 0; k < totalKadrs; k++) {
        const kadr = project.kadrs[k];
        const duration = kadr.duration || 5.0;
        const totalFramesInKadr = Math.ceil(duration * fps);

        // Render kadr scene into stage
        stage.innerHTML = '';
        renderer.render(kadr.sceneV2);
        const svgElement = stage.querySelector('svg');
        if (!svgElement) continue;

        for (let f = 0; f < totalFramesInKadr; f++) {
          const progress = f / totalFramesInKadr;
          const tSec = progress * duration;

          const transform = calculateCameraTransform(kadr.cameraEffect, progress, width, height);
          syncSceneAndBackgroundAnimation(svgElement, kadr, tSec, transform, width, height);

          await renderSVGToCanvas(svgElement, canvas);

          const overallPercent = Math.round(((k * totalFramesInKadr + f) / (totalKadrs * totalFramesInKadr)) * 100);
          onProgress?.(
            overallPercent,
            k + 1,
            totalKadrs,
            `Kadr ${k + 1}/${totalKadrs} ("${kadr.title}"): ${f}/${totalFramesInKadr} (${Math.round(progress * 100)}%)`
          );

          await new Promise((r) => setTimeout(r, 1000 / fps));
        }
      }
      recorder.stop();
    })().catch((err) => {
      recorder.stop();
      document.body.removeChild(stage);
      reject(err);
    });
  });
}

