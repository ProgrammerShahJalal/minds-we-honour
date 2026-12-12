"use client";

import { useEffect, useRef } from "react";

type Ember = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  opacity: number;
  sway: number;
  phase: number;
  frequency: number;
  color: string;
};

const emberColors = ["#FFB347", "#FF6B2C", "#FFD93D"];
const emberCount = 28;
const frameInterval = 1000 / 30;

export function EmberCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const panel = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !panel || !context) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const particles: Ember[] = [];
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let panelVisible = false;
    let tabVisible = document.visibilityState === "visible";
    let frameId = 0;
    let lastFrame = 0;

    const createEmber = (): Ember => ({
      x: Math.random() * width,
      y: height * (0.6 + Math.random() * 0.4),
      radius: 1.2 + Math.random() * 1.6,
      speed: 12 + Math.random() * 16,
      opacity: 0.35 + Math.random() * 0.5,
      sway: 3 + Math.random() * 8,
      phase: Math.random() * Math.PI * 2,
      frequency: 0.8 + Math.random() * 1.2,
      color: emberColors[Math.floor(Math.random() * emberColors.length)],
    });

    const resize = () => {
      const rect = panel.getBoundingClientRect();
      const previousWidth = width;
      const previousHeight = height;
      width = rect.width;
      height = rect.height;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (particles.length === 0) {
        for (let index = 0; index < emberCount; index += 1) {
          particles.push(createEmber());
        }
      } else if (previousWidth > 0 && previousHeight > 0) {
        particles.forEach((ember) => {
          ember.x = (ember.x / previousWidth) * width;
          ember.y = (ember.y / previousHeight) * height;
        });
      }
    };

    const draw = (time: number) => {
      frameId = 0;
      if (
        !panelVisible ||
        !tabVisible ||
        reducedMotion.matches ||
        width === 0 ||
        height === 0
      ) {
        return;
      }

      if (time - lastFrame >= frameInterval) {
        const delta = lastFrame
          ? Math.min((time - lastFrame) / 1000, 0.1)
          : 0;
        lastFrame = time;
        context.clearRect(0, 0, width, height);

        particles.forEach((ember) => {
          ember.y -= ember.speed * delta;
          ember.phase += ember.frequency * delta;
          ember.x += Math.sin(ember.phase) * ember.sway * delta;

          if (ember.y < 0 || ember.x < -4 || ember.x > width + 4) {
            Object.assign(ember, createEmber());
          }

          const fadeAtTop = Math.min(1, ember.y / (height * 0.2));
          context.globalAlpha = ember.opacity * fadeAtTop;
          context.fillStyle = ember.color;
          context.shadowColor = ember.color;
          context.shadowBlur = ember.radius * 6;
          context.beginPath();
          context.arc(ember.x, ember.y, ember.radius, 0, Math.PI * 2);
          context.fill();
        });

        context.globalAlpha = 1;
        context.shadowBlur = 0;
      }

      frameId = window.requestAnimationFrame(draw);
    };

    const updateAnimation = () => {
      const shouldAnimate =
        panelVisible && tabVisible && !reducedMotion.matches;
      if (shouldAnimate && frameId === 0) {
        lastFrame = 0;
        frameId = window.requestAnimationFrame(draw);
      } else if (!shouldAnimate && frameId !== 0) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        lastFrame = 0;
        context.clearRect(0, 0, width, height);
      }
    };

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      panelVisible = entry.isIntersecting;
      updateAnimation();
    });
    const resizeObserver = new ResizeObserver(resize);
    const onVisibilityChange = () => {
      tabVisible = document.visibilityState === "visible";
      updateAnimation();
    };

    resize();
    intersectionObserver.observe(panel);
    resizeObserver.observe(panel);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", updateAnimation);

    return () => {
      window.cancelAnimationFrame(frameId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", updateAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} className="ember-canvas" aria-hidden="true" />;
}
