import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';

export interface KeyedVideoHandle {
  playFromStart: () => void;
}

interface KeyedVideoProps {
  src: string;
  alt: string;
  className?: string;
  canvasSize?: number;
}

export const KeyedVideo = forwardRef<KeyedVideoHandle, KeyedVideoProps>(
  function KeyedVideo({ src, alt, className = '', canvasSize = 160 }, ref) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rafRef = useRef<number | null>(null);

    // Buffers pré-alocados para flood-fill rápido sem garbage collection
    const buffersRef = useRef<{
      size: number;
      visited: Uint8Array;
      bgMask: Uint8Array;
      queue: Int32Array;
    } | null>(null);

    const drawKeyedFrame = useCallback(() => {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas || video.readyState < 2) return;

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const size = canvasSize;
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(video, 0, 0, size, size);

      const frame = ctx.getImageData(0, 0, size, size);
      const data = frame.data;
      const totalPixels = size * size;

      if (!buffersRef.current || buffersRef.current.size !== size) {
        buffersRef.current = {
          size,
          visited: new Uint8Array(totalPixels),
          bgMask: new Uint8Array(totalPixels),
          queue: new Int32Array(totalPixels),
        };
      }

      const { visited, bgMask, queue } = buffersRef.current;
      visited.fill(0);
      bgMask.fill(0);

      const isDarkBg = (pixelIdx: number) => {
        const i = pixelIdx * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        return r <= 34 && g <= 34 && b <= 34;
      };

      let head = 0;
      let tail = 0;

      const tryEnqueue = (pixelIdx: number) => {
        if (visited[pixelIdx]) return;
        visited[pixelIdx] = 1;
        if (isDarkBg(pixelIdx)) {
          bgMask[pixelIdx] = 1;
          queue[tail++] = pixelIdx;
        }
      };

      // Semear flood-fill pelas 4 bordas do quadro
      for (let x = 0; x < size; x++) {
        tryEnqueue(x);
        tryEnqueue((size - 1) * size + x);
      }
      for (let y = 1; y < size - 1; y++) {
        tryEnqueue(y * size);
        tryEnqueue(y * size + (size - 1));
      }

      while (head < tail) {
        const p = queue[head++];
        const x = p % size;
        const y = (p - x) / size;

        if (x > 0) tryEnqueue(p - 1);
        if (x < size - 1) tryEnqueue(p + 1);
        if (y > 0) tryEnqueue(p - size);
        if (y < size - 1) tryEnqueue(p + size);
      }

      // Aplicar transparência ao fundo externo e suavizar bordas anti-aliasing
      for (let p = 0; p < totalPixels; p++) {
        const i = p * 4;
        if (bgMask[p]) {
          data[i + 3] = 0;
          continue;
        }

        const x = p % size;
        const y = (p - x) / size;
        const touchesBg =
          (x > 0 && bgMask[p - 1] === 1) ||
          (x < size - 1 && bgMask[p + 1] === 1) ||
          (y > 0 && bgMask[p - size] === 1) ||
          (y < size - 1 && bgMask[p + size] === 1);

        if (touchesBg) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;

          if (maxC < 96) {
            const alphaFactor = Math.max(0, Math.min(1, (maxC - 26) / 70));
            data[i + 3] = Math.round(alphaFactor * 255);
            if (alphaFactor > 0.08) {
              data[i] = Math.min(255, Math.round(r / alphaFactor));
              data[i + 1] = Math.min(255, Math.round(g / alphaFactor));
              data[i + 2] = Math.min(255, Math.round(b / alphaFactor));
            }
          }
        }
      }

      ctx.putImageData(frame, 0, 0);
    }, [canvasSize]);

    const stopLoop = useCallback(() => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    }, []);

    const startLoop = useCallback(() => {
      stopLoop();
      const tick = () => {
        const video = videoRef.current;
        if (!video) return;
        drawKeyedFrame();
        if (!video.paused && !video.ended) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    }, [drawKeyedFrame, stopLoop]);

    useImperativeHandle(
      ref,
      () => ({
        playFromStart() {
          const video = videoRef.current;
          if (!video) return;

          video.pause();
          video.currentTime = 0;
          video.muted = false;

          const playPromise = video.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                startLoop();
              })
              .catch(() => {
                // Fallback silencioso caso o navegador bloqueie áudio
                video.muted = true;
                video
                  .play()
                  .then(() => startLoop())
                  .catch(() => {
                    drawKeyedFrame();
                  });
              });
          } else {
            startLoop();
          }
        },
      }),
      [drawKeyedFrame, startLoop]
    );

    useEffect(() => {
      const video = videoRef.current;
      if (!video) return;

      const handleReady = () => {
        if (video.paused) {
          video.currentTime = 0;
          drawKeyedFrame();
        }
      };

      const handleSeeked = () => {
        drawKeyedFrame();
      };

      const handleEnded = () => {
        stopLoop();
        video.pause();
        video.currentTime = 0;
        drawKeyedFrame();
      };

      video.addEventListener('loadeddata', handleReady);
      video.addEventListener('canplay', handleReady);
      video.addEventListener('seeked', handleSeeked);
      video.addEventListener('ended', handleEnded);

      if (video.readyState >= 2) {
        handleReady();
      }

      return () => {
        stopLoop();
        video.removeEventListener('loadeddata', handleReady);
        video.removeEventListener('canplay', handleReady);
        video.removeEventListener('seeked', handleSeeked);
        video.removeEventListener('ended', handleEnded);
      };
    }, [drawKeyedFrame, stopLoop]);

    return (
      <>
        <video
          ref={videoRef}
          src={src}
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute w-px h-px opacity-0 pointer-events-none"
        />
        <canvas
          ref={canvasRef}
          width={canvasSize}
          height={canvasSize}
          aria-label={alt}
          className={className}
        />
      </>
    );
  }
);
