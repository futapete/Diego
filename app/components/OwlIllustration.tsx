"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";

function sample(img: HTMLImageElement, canvas: HTMLCanvasElement, clientX: number, clientY: number) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return false;
  const rect = img.getBoundingClientRect();
  const x = Math.floor(((clientX - rect.left) / rect.width) * canvas.width);
  const y = Math.floor(((clientY - rect.top) / rect.height) * canvas.height);
  return (
    x >= 0 &&
    y >= 0 &&
    x < canvas.width &&
    y < canvas.height &&
    ctx.getImageData(x, y, 1, 1).data[3] > 16
  );
}

export function Portrait() {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  function paint() {
    const img = imgRef.current;
    if (!img?.naturalWidth) return;
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.drawImage(img, 0, 0);
    canvasRef.current = canvas;
  }

  useEffect(() => {
    if (imgRef.current?.complete) paint();
  }, []);

  useEffect(() => {
    function onTouch(event: PointerEvent) {
      if (event.pointerType !== "touch") return;
      const img = imgRef.current;
      const canvas = canvasRef.current;
      if (!img || !canvas) return;
      if (sample(img, canvas, event.clientX, event.clientY)) img.toggleAttribute("data-on");
      else img.removeAttribute("data-on");
    }

    document.addEventListener("pointerdown", onTouch);
    return () => document.removeEventListener("pointerdown", onTouch);
  }, []);

  function onMove(event: ReactPointerEvent<HTMLImageElement>) {
    if (event.pointerType === "touch") return;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;
    img.toggleAttribute("data-on", sample(img, canvas, event.clientX, event.clientY));
  }

  function onLeave(event: ReactPointerEvent<HTMLImageElement>) {
    if (event.pointerType === "touch") return;
    event.currentTarget.removeAttribute("data-on");
  }

  return (
    <div className="pointer-events-none relative z-[1] mx-auto flex w-full items-end justify-center [perspective:900px] lg:mx-0 lg:h-full lg:min-h-0 lg:justify-end">
      <div className="glow-warm pointer-events-none absolute inset-x-8 top-16 bottom-10 rounded-full bg-yellow-400/40 blur-3xl transition-opacity duration-500" aria-hidden />
      <div className="glow-neon pointer-events-none absolute inset-x-2 top-10 bottom-6 rounded-full bg-fuchsia-500/50 opacity-0 blur-3xl transition-opacity duration-500" aria-hidden />
      <div className="glow-neon pointer-events-none absolute inset-x-10 top-24 bottom-4 rounded-full bg-cyan-400/40 opacity-0 blur-3xl transition-opacity duration-500" aria-hidden />
      <img
        ref={imgRef}
        data-portrait
        src="/diego-portrait.png"
        alt="Diego Leo Yodico"
        draggable={false}
        onLoad={paint}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="portrait-idle pointer-events-auto relative h-auto w-full object-contain object-bottom lg:h-full lg:w-auto lg:max-h-full lg:max-w-full"
      />
    </div>
  );
}
