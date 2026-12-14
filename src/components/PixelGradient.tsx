import { useEffect, useRef } from "react";

/** CCA palette, light to deep, used for the dithered gradient. */
const PALETTE = [
  [255, 255, 255],
  [230, 247, 246],
  [184, 232, 228],
  [111, 208, 201],
  [0, 178, 169],
  [0, 122, 116],
  [6, 38, 40],
];

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map((row) => row.map((v) => (v + 0.5) / 16));

const CELL = 7; // css pixels per "pixel"

function smooth(t: number) {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}

export default function PixelGradient() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cols = 0;
    let rows = 0;
    let img: ImageData | null = null;
    let raf = 0;
    const pointer = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6, active: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cols = Math.max(24, Math.ceil(rect.width / CELL));
      rows = Math.max(24, Math.ceil(rect.height / CELL));
      canvas.width = cols;
      canvas.height = rows;
      img = ctx.createImageData(cols, rows);
    };

    const draw = (time: number) => {
      if (!img) return;
      const t = time / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      const aspect = cols / rows;
      const data = img.data;
      const top = PALETTE.length - 1;

      for (let j = 0; j < rows; j++) {
        const y = j / rows;
        for (let i = 0; i < cols; i++) {
          const x = i / cols;

          // soft base: light top left, richer toward the right and bottom
          const base = smooth(x * 0.55 + y * 0.5 - 0.12);

          // slow flowing waves
          const w =
            Math.sin(x * 5.2 * aspect + t * 0.55 + Math.sin(y * 3 + t * 0.3) * 1.4) *
              0.5 +
            Math.sin((x + y) * 6.5 - t * 0.45) * 0.3 +
            Math.sin(y * 9 - x * 2 + t * 0.7) * 0.2;

          // pointer glow
          const dx = (x - pointer.x) * aspect;
          const dy = y - pointer.y;
          const glow = Math.exp(-(dx * dx + dy * dy) * 14) * (0.2 + pointer.active * 0.25);

          let v = base * 0.82 + w * 0.17 * (0.25 + base) + glow;
          v = Math.min(1, Math.max(0, v)) * 0.68;

          const level = v * (top - 1.2); // keep the near black for rare specks
          const threshold = BAYER[j & 3][i & 3];
          let idx = Math.floor(level + threshold);

          // rare ink speck inside the deepest zones, like the dithered references
          if (v > 0.58 && threshold > 0.96 && w > 0.3) idx = top - 1;

          const c = PALETTE[Math.min(top, Math.max(0, idx))];
          const p = (j * cols + i) * 4;
          data[p] = c[0];
          data[p + 1] = c[1];
          data[p + 2] = c[2];
          data[p + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    const loop = (time: number) => {
      draw(time);
      pointer.active *= 0.97;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = (e.clientY - rect.top) / rect.height;
      pointer.active = 1;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);

    if (reduced) {
      draw(4000);
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="pixel-gradient" aria-hidden="true" />;
}
