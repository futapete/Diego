"use client";

import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";

function sample(img: HTMLImageElement, canvas: HTMLCanvasElement, offsetX: number, offsetY: number) {
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx || !img.offsetWidth || !img.offsetHeight) return false;
  const x = Math.floor((offsetX / img.offsetWidth) * canvas.width);
  const y = Math.floor((offsetY / img.offsetHeight) * canvas.height);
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
      const rect = img.getBoundingClientRect();
      const offsetX = ((event.clientX - rect.left) / rect.width) * img.offsetWidth;
      const offsetY = ((event.clientY - rect.top) / rect.height) * img.offsetHeight;
      if (sample(img, canvas, offsetX, offsetY)) img.toggleAttribute("data-on");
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
    img.toggleAttribute("data-on", sample(img, canvas, event.nativeEvent.offsetX, event.nativeEvent.offsetY));
  }

  function onLeave(event: ReactPointerEvent<HTMLImageElement>) {
    if (event.pointerType === "touch") return;
    event.currentTarget.removeAttribute("data-on");
  }

  return (
    <div className="portrait-anchor pointer-events-none relative z-[1] mx-auto flex w-full items-end justify-center lg:mx-0 lg:h-full lg:min-h-0 lg:justify-end">
      <img
        ref={imgRef}
        data-portrait
        src="/diego-vice-portrait.png"
        alt="Diego Leo Yodico"
        draggable={false}
        onLoad={paint}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="portrait-idle pointer-events-auto relative h-auto w-auto max-h-[min(72vw,380px)] max-w-[min(82%,360px)] object-contain object-bottom sm:max-h-[400px] sm:max-w-[min(78%,400px)] lg:max-h-[var(--portrait-max-h,32rem)] lg:w-auto lg:max-w-full"
      />
    </div>
  );
}
