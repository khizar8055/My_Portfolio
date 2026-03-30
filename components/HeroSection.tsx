"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AmbientLight,
  BoxGeometry,
  BufferGeometry,
  Clock,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Mesh,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PointLight,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TorusKnotGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { use3DRotation, useMouseTracker, useScrollAnimation } from "@/hooks/animation";

gsap.registerPlugin(ScrollTrigger);

type DeviceMode = "mobile" | "tablet" | "desktop";

type ParticleState = {
  position: Vector3;
  velocity: Vector3;
  acceleration: Vector3;
  mass: number;
  trail: Vector3;
};

const headlineLines = ["I BUILD", "CROSS-PLATFORM", "PRODUCTS THAT SHIP."];

const stats = [
  { value: "4", label: "Major Projects", subtext: "Production-style case studies" },
  { value: "2025", label: "Freelance Since", subtext: "Codionyx remote delivery" },
  { value: "2026", label: "BSCS Completion", subtext: "COMSATS Abbottabad" },
];

const filmGrainShader = {
  uniforms: {
    tDiffuse: { value: null },
    time: { value: 0 },
    intensity: { value: 0.08 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float time;
    uniform float intensity;
    varying vec2 vUv;

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      float grain = (hash(vUv + time * 0.03) - 0.5) * intensity;
      color.rgb += grain;
      gl_FragColor = color;
    }
  `,
};

const chromaticShader = {
  uniforms: {
    tDiffuse: { value: null },
    aberration: { value: 0.0025 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float aberration;
    varying vec2 vUv;

    void main() {
      vec2 offset = aberration * (vUv - 0.5);
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      float a = texture2D(tDiffuse, vUv).a;
      gl_FragColor = vec4(r, g, b, a);
    }
  `,
};

function getDeviceMode() {
  if (window.matchMedia("(max-width: 767px)").matches) {
    return "mobile";
  }

  if (window.matchMedia("(max-width: 1024px)").matches) {
    return "tablet";
  }

  return "desktop";
}

function MagneticButton({ href, children, className }: { href: string; children: React.ReactNode; className: string }) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  return (
    <a
      href={href}
      ref={ref}
      className={className}
      onMouseMove={(event) => {
        if (!ref.current) {
          return;
        }

        const rect = ref.current.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        gsap.to(ref.current, {
          x: x * 0.15,
          y: y * 0.2,
          duration: 0.22,
          ease: "power2.out",
          overwrite: true,
        });
      }}
      onMouseLeave={() => {
        if (!ref.current) {
          return;
        }

        gsap.to(ref.current, {
          x: 0,
          y: 0,
          duration: 0.35,
          ease: "power3.out",
          overwrite: true,
        });
      }}
    >
      {children}
    </a>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const [deviceMode, setDeviceMode] = useState<DeviceMode>("mobile");
  const mouseTracker = useMouseTracker(1);
  const { update: updateRotation } = use3DRotation(0.45, 0.07);

  const isMobile = deviceMode === "mobile";

  const particleCount = useMemo(() => {
    if (deviceMode === "mobile") {
      return 0;
    }

    return deviceMode === "tablet" ? 56 : 80;
  }, [deviceMode]);

  useEffect(() => {
    const sync = () => setDeviceMode(getDeviceMode());
    sync();

    window.addEventListener("resize", sync, { passive: true });

    return () => {
      window.removeEventListener("resize", sync);
    };
  }, []);

  useScrollAnimation(
    sectionRef,
    (trigger) => {
      const headingWords = trigger.querySelectorAll("[data-hero-word]");
      const badge = trigger.querySelector("[data-hero-badge]");
      const ctas = trigger.querySelectorAll("[data-hero-cta]");

      const tl = gsap.timeline();
      tl.fromTo(
        badge,
        { opacity: 0, scale: 0.82, y: -16 },
        { opacity: 1, scale: 1, y: 0, duration: 0.42, ease: "power3.out" },
      )
        .fromTo(
          headingWords,
          { opacity: 0, yPercent: 120, rotate: 4 },
          { opacity: 1, yPercent: 0, rotate: 0, stagger: 0.05, duration: 0.9, ease: "power4.out" },
          0.28,
        )
        .fromTo(
          ctas,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.55, ease: "power3.out" },
          1.15,
        );

      return tl;
    },
    [],
  );

  useEffect(() => {
    if (isMobile || !canvasWrapRef.current || !sectionRef.current) {
      return;
    }

    const mount = canvasWrapRef.current;
    const sectionNode = sectionRef.current;
    const scene = new Scene();

    const camera = new PerspectiveCamera(48, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0.2, 8.5);

    const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    mount.appendChild(renderer.domElement);

    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(new Vector2(mount.clientWidth, mount.clientHeight), 1.1, 0.5, 0.78);
    composer.addPass(bloomPass);

    const chromaticPass = new ShaderPass(chromaticShader);
    composer.addPass(chromaticPass);

    const grainPass = new ShaderPass(filmGrainShader);
    composer.addPass(grainPass);

    const knotGeometry = new TorusKnotGeometry(1.35, 0.42, 220, 28);
    const knotMaterial = new MeshPhysicalMaterial({
      color: 0x111827,
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.8,
      clearcoatRoughness: 0.22,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.22,
    });

    const knot = new Mesh(knotGeometry, knotMaterial);
    knot.castShadow = true;
    knot.receiveShadow = true;
    knot.position.set(1.2, 0, 0);
    knot.scale.setScalar(0.01);
    scene.add(knot);

    const causticGeometry = new TorusKnotGeometry(1.46, 0.06, 200, 24);
    const causticMaterial = new ShaderMaterial({
      transparent: true,
      uniforms: {
        time: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        varying vec2 vUv;
        void main() {
          float wave = sin(vUv.x * 18.0 + time * 2.2) * cos(vUv.y * 12.0 - time * 1.8);
          float alpha = smoothstep(0.05, 0.8, abs(wave)) * 0.26;
          gl_FragColor = vec4(0.17, 0.86, 0.98, alpha);
        }
      `,
    });

    const causticMesh = new Mesh(causticGeometry, causticMaterial);
    causticMesh.position.copy(knot.position);
    scene.add(causticMesh);

    const lightRig = new Group();
    scene.add(lightRig);

    const lights = [
      { color: 0xa855f7, intensity: 3.4, distance: 28, radius: 5.4, speed: 0.45, vertical: 1.8 },
      { color: 0xec4899, intensity: 2.7, distance: 24, radius: 4.8, speed: 0.58, vertical: 1.2 },
      { color: 0x06b6d4, intensity: 2.3, distance: 20, radius: 4.2, speed: 0.74, vertical: 1.4 },
      { color: 0xf59e0b, intensity: 1.8, distance: 16, radius: 3.2, speed: 0.38, vertical: 0.7 },
    ] as const;

    const pointLights = lights.map((config) => {
      const light = new PointLight(config.color, config.intensity, config.distance);
      light.castShadow = true;
      light.shadow.mapSize.set(512, 512);
      lightRig.add(light);
      return light;
    });

    const ambient = new AmbientLight(0xffffff, 0.22);
    scene.add(ambient);

    const particleGeometry = new SphereGeometry(0.06, 8, 8);
    const particleMaterial = new MeshPhysicalMaterial({
      color: 0x60a5fa,
      emissive: 0x8b5cf6,
      emissiveIntensity: 0.35,
      roughness: 0.24,
      metalness: 0.28,
      transparent: true,
      opacity: 0.9,
    });

    const particlesMesh = new InstancedMesh(particleGeometry, particleMaterial, particleCount);
    const trailGeometry = new BoxGeometry(0.04, 0.04, 0.04);
    const trailMaterial = new MeshPhysicalMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.33,
      roughness: 0.35,
      metalness: 0,
    });
    const trailsMesh = new InstancedMesh(trailGeometry, trailMaterial, particleCount);

    particlesMesh.instanceMatrix.setUsage(35048);
    trailsMesh.instanceMatrix.setUsage(35048);

    scene.add(particlesMesh);
    scene.add(trailsMesh);

    const particles: ParticleState[] = Array.from({ length: particleCount }, () => {
      const position = new Vector3(
        (Math.random() - 0.5) * 9,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4,
      );
      return {
        position,
        velocity: new Vector3((Math.random() - 0.5) * 0.035, (Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.028),
        acceleration: new Vector3(0, -0.0007, 0),
        mass: 0.8 + Math.random() * 1.4,
        trail: position.clone(),
      };
    });

    const particleMatrix = new Matrix4();

    const interactionsGeometry = new BufferGeometry();
    const interactionPoints = new Float32Array(24);
    interactionsGeometry.setAttribute("position", new Float32BufferAttribute(interactionPoints, 3));

    const clock = new Clock();
    let isVisible = true;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.1 },
    );
    if (sectionNode) {
      intersectionObserver.observe(sectionNode);
    }

    const scrollTweens: gsap.core.Tween[] = [
      gsap.to(knot.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.55,
        ease: "elastic.out(1, 0.55)",
      }),
      gsap.to(knot.rotation, {
        y: 0,
        duration: 1.6,
        ease: "elastic.out(1, 0.55)",
      }),
      gsap.to(knot.rotation, {
        z: Math.PI * 2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      }),
      gsap.to(knot.scale, {
        x: 1.24,
        y: 1.24,
        z: 1.24,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1,
          onUpdate: (self) => {
            const p = self.progress;
            knotMaterial.emissiveIntensity = MathUtils.lerp(0.2, 0.5, p);
            pointLights.forEach((light, index) => {
              light.intensity = lights[index].intensity * MathUtils.lerp(0.78, 1.15, p);
            });
            bloomPass.strength = MathUtils.lerp(1, 1.55, p);
          },
        },
      }),
    ];

    const handleResize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      composer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mount);

    let frameId = 0;
    let last = 0;
    const fps = deviceMode === "desktop" ? 60 : 42;
    const frameDuration = 1000 / fps;

    const animate = (now: number) => {
      frameId = window.requestAnimationFrame(animate);

      if (now - last < frameDuration) {
        return;
      }

      last = now;

      if (!isVisible) {
        return;
      }

      const elapsed = clock.getElapsedTime();
      grainPass.uniforms.time.value = elapsed;
      causticMaterial.uniforms.time.value = elapsed;

      const pointer = mouseTracker.current;
      const smooth = updateRotation(pointer.x, pointer.y);

      const cameraTargetX = smooth.y * 1.1;
      const cameraTargetY = 0.2 + smooth.x * 0.9;
      camera.position.x += (cameraTargetX - camera.position.x) * 0.05;
      camera.position.y += (cameraTargetY - camera.position.y) * 0.05;
      camera.lookAt(knot.position);

      pointLights.forEach((light, index) => {
        const cfg = lights[index];
        const angle = elapsed * cfg.speed + index * (Math.PI * 0.5);
        light.position.set(
          knot.position.x + Math.cos(angle) * cfg.radius,
          Math.sin(elapsed * (cfg.speed + 0.25) + index) * cfg.vertical,
          Math.sin(angle * 1.2) * cfg.radius,
        );
      });

      knot.rotation.x += 0.0016;
      knot.rotation.y += 0.0022;
      causticMesh.rotation.copy(knot.rotation);
      causticMesh.rotation.x += 0.2;

      const repulsionOrigin = new Vector3(pointer.x * 4.2, pointer.y * 2.4, 0);
      const collisionRadius = 0.22;

      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];

        particle.acceleration.set(0, -0.0009, 0);

        const away = particle.position.clone().sub(repulsionOrigin);
        const distance = away.length();
        if (distance < 1.8 && distance > 0.0001) {
          away.normalize();
          const force = (1.8 - distance) / 1.8;
          particle.acceleration.addScaledVector(away, force * 0.025 / particle.mass);
        }

        particle.velocity.add(particle.acceleration);
        particle.velocity.multiplyScalar(0.985);
        particle.position.add(particle.velocity);

        if (particle.position.y < -3.4 || particle.position.y > 3.4) {
          particle.velocity.y *= -0.82;
          particle.position.y = MathUtils.clamp(particle.position.y, -3.4, 3.4);
        }

        if (Math.abs(particle.position.x) > 5) {
          particle.velocity.x *= -0.8;
          particle.position.x = MathUtils.clamp(particle.position.x, -5, 5);
        }

        if (Math.abs(particle.position.z) > 2.7) {
          particle.velocity.z *= -0.8;
          particle.position.z = MathUtils.clamp(particle.position.z, -2.7, 2.7);
        }
      }

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const diff = a.position.clone().sub(b.position);
          const dist = diff.length();

          if (dist > 0 && dist < collisionRadius) {
            const normal = diff.multiplyScalar(1 / dist);
            const overlap = collisionRadius - dist;

            a.position.addScaledVector(normal, overlap * 0.5);
            b.position.addScaledVector(normal, -overlap * 0.5);

            const impulse = 0.018;
            a.velocity.addScaledVector(normal, impulse / a.mass);
            b.velocity.addScaledVector(normal, -impulse / b.mass);
          }
        }
      }

      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        particleMatrix.makeTranslation(particle.position.x, particle.position.y, particle.position.z);
        particlesMesh.setMatrixAt(i, particleMatrix);

        particle.trail.lerp(particle.position, 0.32);
        particleMatrix.makeTranslation(particle.trail.x, particle.trail.y, particle.trail.z);
        trailsMesh.setMatrixAt(i, particleMatrix);
      }

      particlesMesh.instanceMatrix.needsUpdate = true;
      trailsMesh.instanceMatrix.needsUpdate = true;

      composer.render();
    };

    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      scrollTweens.forEach((tween) => tween.kill());
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === sectionNode) {
          trigger.kill();
        }
      });

      knotGeometry.dispose();
      knotMaterial.dispose();
      causticGeometry.dispose();
      causticMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      trailGeometry.dispose();
      trailMaterial.dispose();
      interactionsGeometry.dispose();

      composer.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [deviceMode, isMobile, mouseTracker, particleCount, updateRotation]);

  return (
    <section id="hero" ref={sectionRef} className="hero-shell relative min-h-screen overflow-hidden px-6 pb-20 pt-24 md:px-10 md:pt-28">
      <div className="hero-atmosphere pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-8 md:grid-cols-[60%_40%] md:gap-10 lg:gap-12">
        <div className="relative">
          <div
            data-hero-badge
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-xs font-semibold tracking-[0.15em] text-cyan-200"
          >
            OPEN TO OPPORTUNITIES
          </div>

          <h1 className="space-y-1.5" aria-label="I build cross-platform products that ship">
            {headlineLines.map((line, lineIndex) => {
              const lineClass =
                lineIndex === 1
                  ? "hero-outline"
                  : lineIndex === 2
                    ? "hero-gradient"
                    : "text-white";

              return (
                <div key={line} className="overflow-hidden leading-[0.94] md:leading-[0.9]">
                  <span
                    className="inline-block text-[clamp(36px,7vw,104px)] font-black tracking-[-0.03em]"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {line.split(" ").map((word, wordIndex) => (
                      <span key={`${line}-${word}-${wordIndex}`} className="mr-[0.22em] inline-block overflow-hidden align-bottom">
                        <motion.span data-hero-word className={`inline-block ${lineClass}`}>
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                </div>
              );
            })}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.75, ease: "easeOut" }}
            className="mt-7 max-w-[620px] text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            Flutter and full-stack developer building performant cross-platform products for mobile, desktop, and web with a strong focus on quality shipping.
          </motion.p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.08, duration: 0.6 }}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm"
              >
                <p className="text-4xl font-black text-white sm:text-5xl" style={{ fontFamily: "Syne, sans-serif" }}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-200">{stat.label}</p>
                <p className="mt-2 text-xs text-slate-400">{stat.subtext}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton
              href="#work"
              className="hero-btn-primary inline-flex items-center rounded-lg px-7 py-3 text-sm font-semibold text-white"
            >
              <span data-hero-cta>View My Projects</span>
            </MagneticButton>

            <MagneticButton
              href="/CV.pdf"
              className="inline-flex items-center rounded-lg border border-white/20 bg-white/5 px-7 py-3 text-sm font-semibold text-white/90"
            >
              <span data-hero-cta>Download CV</span>
            </MagneticButton>

            <MagneticButton
              href="mailto:khizarlodhi04@gmail.com"
              className="inline-flex items-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 px-7 py-3 text-sm font-semibold text-cyan-100"
            >
              <span data-hero-cta>Get In Touch</span>
            </MagneticButton>
          </div>
        </div>

        <div className="hidden min-h-[420px] md:flex lg:min-h-[640px]" aria-hidden="true">
          {!isMobile ? <div ref={canvasWrapRef} className="h-full w-full" /> : null}
        </div>
      </div>

      {isMobile ? (
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm md:hidden">
          <h2 className="text-xl font-black text-white" style={{ fontFamily: "Syne, sans-serif" }}>
            Mobile-Optimized Mode
          </h2>
          <p className="mt-2 text-sm text-slate-300">
            3D rendering is disabled on small devices for battery and frame-rate stability while preserving the visual style.
          </p>
        </div>
      ) : null}

      <style jsx>{`
        .hero-shell {
          background: #03080d;
        }

        .hero-atmosphere {
          background:
            radial-gradient(900px 500px at 80% 15%, rgba(34, 211, 238, 0.18), transparent 58%),
            radial-gradient(840px 520px at 20% 8%, rgba(168, 85, 247, 0.16), transparent 64%),
            linear-gradient(130deg, #03080d 10%, #071726 45%, #03080d 100%);
          animation: heroShift 14s ease-in-out infinite alternate;
        }

        .hero-gradient {
          background: linear-gradient(130deg, #06b6d4 5%, #a855f7 48%, #60a5fa 95%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 30px rgba(6, 182, 212, 0.28);
        }

        .hero-outline {
          color: transparent;
          -webkit-text-stroke: 1.5px rgba(226, 232, 240, 0.74);
          text-shadow: 0 0 24px rgba(236, 72, 153, 0.24);
        }

        .hero-btn-primary {
          background: linear-gradient(135deg, #a855f7, #ec4899);
          box-shadow: 0 10px 26px rgba(168, 85, 247, 0.35);
        }

        @keyframes heroShift {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            transform: translate3d(0, -1.8%, 0) scale(1.03);
          }
        }
      `}</style>
    </section>
  );
}
