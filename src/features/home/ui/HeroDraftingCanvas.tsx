'use client';

import { useEffect, useRef, type JSX, type RefObject } from 'react';

interface HeroDraftingCanvasProps {
  readonly containerRef: RefObject<HTMLElement | null>;
}

interface CanvasDimensions {
  width: number;
  height: number;
}

interface PointerState {
  x: number;
  y: number;
  active: boolean;
  strength: number;
}

interface DotField {
  count: number;
  baseX: Float32Array;
  baseY: Float32Array;
  ox: Float32Array;
  oy: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  tone: Uint8Array;
}

const DOT_SPACING = 22;
const BASE_RADIUS = 1.05;
const MAX_EXTRA_RADIUS = 0.9;
const INFLUENCE_RADIUS = 140;
const MAX_PUSH = 16;
const SPRING_STIFFNESS = 0.08;
const SPRING_DAMPING = 0.82;

function buildDotField(dims: CanvasDimensions): DotField {
  const cols = Math.max(1, Math.ceil(dims.width / DOT_SPACING) + 1);
  const rows = Math.max(1, Math.ceil(dims.height / DOT_SPACING) + 1);
  const count = cols * rows;
  const offsetX = (dims.width - (cols - 1) * DOT_SPACING) * 0.5;
  const offsetY = (dims.height - (rows - 1) * DOT_SPACING) * 0.5;

  const baseX = new Float32Array(count);
  const baseY = new Float32Array(count);
  const tone = new Uint8Array(count);

  let idx = 0;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      baseX[idx] = offsetX + c * DOT_SPACING;
      baseY[idx] = offsetY + r * DOT_SPACING;
      tone[idx] = (r + c) % 4 === 0 ? 1 : 0;
      idx += 1;
    }
  }

  return {
    count,
    baseX,
    baseY,
    ox: new Float32Array(count),
    oy: new Float32Array(count),
    vx: new Float32Array(count),
    vy: new Float32Array(count),
    tone,
  };
}

function stepDotSpring(field: DotField, idx: number, pointer: PointerState): number {
  let targetX = 0;
  let targetY = 0;
  let proximity = 0;

  if (pointer.strength > 0.002) {
    const dx = field.baseX[idx] - pointer.x;
    const dy = field.baseY[idx] - pointer.y;
    const distSq = dx * dx + dy * dy;
    const radiusSq = INFLUENCE_RADIUS * INFLUENCE_RADIUS;
    if (distSq < radiusSq && distSq > 0.01) {
      const dist = Math.sqrt(distSq);
      proximity = Math.exp(-distSq / (radiusSq * 0.32)) * pointer.strength;
      targetX = (dx / dist) * MAX_PUSH * proximity;
      targetY = (dy / dist) * MAX_PUSH * proximity;
    }
  }

  field.vx[idx] = (field.vx[idx] + (targetX - field.ox[idx]) * SPRING_STIFFNESS) * SPRING_DAMPING;
  field.vy[idx] = (field.vy[idx] + (targetY - field.oy[idx]) * SPRING_STIFFNESS) * SPRING_DAMPING;
  field.ox[idx] += field.vx[idx];
  field.oy[idx] += field.vy[idx];
  return proximity;
}

function drawDotField(
  ctx: CanvasRenderingContext2D,
  field: DotField,
  pointer: PointerState,
  elapsed: number,
): void {
  const animated = elapsed >= 0;

  for (let i = 0; i < field.count; i += 1) {
    const proximity = animated ? stepDotSpring(field, i, pointer) : 0;
    const bx = field.baseX[i];
    const by = field.baseY[i];

    const wave = animated
      ? Math.sin(bx * 0.014 + elapsed * 1.05) + Math.cos(by * 0.018 - elapsed * 0.75)
      : 0;
    const x = bx + field.ox[i];
    const y = by + field.oy[i] + wave * 1.4;
    const radius = BASE_RADIUS + proximity * MAX_EXTRA_RADIUS;

    const baseAlpha = 0.13 + (wave + 2) * 0.02;
    const alpha = Math.min(0.68, baseAlpha + proximity * 0.48);

    if (proximity > 0.08) {
      ctx.fillStyle =
        field.tone[i] === 1
          ? `rgba(190, 204, 163, ${alpha.toFixed(3)})`
          : `rgba(255, 205, 139, ${alpha.toFixed(3)})`;
    } else {
      ctx.fillStyle = `rgba(211, 196, 181, ${alpha.toFixed(3)})`;
    }

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function attachObservers(
  container: HTMLElement,
  onResize: () => void,
  onVisibility: (visible: boolean) => void,
): () => void {
  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
  resizeObserver?.observe(container);

  const intersectionObserver =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => onVisibility(entries.some((entry) => entry.isIntersecting)),
          { threshold: 0.01 },
        )
      : null;
  intersectionObserver?.observe(container);

  return () => {
    resizeObserver?.disconnect();
    intersectionObserver?.disconnect();
  };
}

export default function HeroDraftingCanvas({ containerRef }: HeroDraftingCanvasProps): JSX.Element {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas?.getContext('2d') ?? null;
    if (!canvas || !container || !ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const pointer: PointerState = { x: 0, y: 0, active: false, strength: 0 };
    const dims: CanvasDimensions = { width: 0, height: 0 };

    let field = buildDotField({ width: 1, height: 1 });
    let rafId = 0;
    let isVisible = true;
    let startTime = performance.now();

    function renderFrame(now: number): void {
      if (!ctx || dims.width <= 0 || dims.height <= 0) return;
      const elapsed = prefersReduced ? -1 : (now - startTime) * 0.001;

      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.14;

      ctx.clearRect(0, 0, dims.width, dims.height);
      drawDotField(ctx, field, pointer, elapsed);
    }

    function resize(): void {
      if (!canvas || !container || !ctx) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dims.width = Math.max(1, Math.floor(rect.width));
      dims.height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(dims.width * dpr);
      canvas.height = Math.floor(dims.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      field = buildDotField(dims);
      renderFrame(performance.now());
    }

    function tick(now: number): void {
      if (!isVisible || prefersReduced) return;
      renderFrame(now);
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop(): void {
      if (prefersReduced || rafId !== 0 || !isVisible) return;
      startTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    }

    function stopLoop(): void {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function handlePointerMove(event: PointerEvent): void {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    }

    function handlePointerLeave(): void {
      pointer.active = false;
    }

    resize();
    startLoop();

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    const disconnectObservers = attachObservers(container, resize, (visible) => {
      isVisible = visible;
      if (visible) startLoop();
      else stopLoop();
    });

    return () => {
      stopLoop();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      disconnectObservers();
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="atelier-drafting-canvas pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
