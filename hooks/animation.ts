"use client";

import { RefObject, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type MouseTracker = {
  x: number;
  y: number;
  px: number;
  py: number;
};

export function useMouseTracker(sensitivity = 1) {
  const trackerRef = useRef<MouseTracker>({
    x: 0,
    y: 0,
    px: 0,
    py: 0,
  });

  useEffect(() => {
    const onPointerMove = (event: MouseEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -((event.clientY / window.innerHeight) * 2 - 1);

      trackerRef.current.x = nx * sensitivity;
      trackerRef.current.y = ny * sensitivity;
      trackerRef.current.px = event.clientX;
      trackerRef.current.py = event.clientY;
    };

    window.addEventListener("mousemove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, [sensitivity]);

  return trackerRef;
}

export function use3DRotation(intensity = 0.55, damping = 0.07) {
  const rotationRef = useRef({ x: 0, y: 0 });

  const update = (targetX: number, targetY: number) => {
    rotationRef.current.x += (targetY * intensity - rotationRef.current.x) * damping;
    rotationRef.current.y += (targetX * intensity - rotationRef.current.y) * damping;
    return rotationRef.current;
  };

  return { rotationRef, update };
}

export function useScrollAnimation<T extends Element>(
  triggerRef: RefObject<T>,
  factory: (trigger: T) => gsap.core.Timeline | void,
  deps: ReadonlyArray<unknown> = []
) {
  useEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) {
      return;
    }

    const ctx = gsap.context(() => {
      factory(trigger);
    }, trigger);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
