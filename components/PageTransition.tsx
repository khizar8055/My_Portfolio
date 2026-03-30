"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

export default function PageTransition() {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!overlayRef.current) {
      return;
    }

    const timeline = gsap.timeline({
      onComplete: () => {
        setHidden(true);
      },
    });

    timeline.fromTo(
      letterRefs.current,
      { opacity: 0, rotateX: 90, y: 20 },
      { opacity: 1, rotateX: 0, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out" }
    );

    timeline.to(overlayRef.current, {
      y: "-100vh",
      duration: 1,
      ease: "power4.inOut",
      delay: 0.8,
    });

    return () => {
      timeline.kill();
    };
  }, []);

  if (hidden) {
    return null;
  }

  return (
    <div ref={overlayRef} className="fixed inset-0 z-[9999] flex items-center justify-center bg-black">
      <div className="overflow-hidden" style={{ perspective: "700px" }}>
        {"KL".split("").map((char, index) => (
          <span
            key={`${char}-${index}`}
            ref={(node) => {
              letterRefs.current[index] = node;
            }}
            className="inline-block text-8xl font-black text-white"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
