"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  GridHelper,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  OctahedronGeometry,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  TetrahedronGeometry,
  TorusGeometry,
  Vector2,
  WebGLRenderer,
  BoxGeometry,
  SRGBColorSpace,
} from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

type ShapePivot = Group & {
  userData: {
    restRotationX: number;
    restRotationY: number;
    mesh: Mesh;
    rotationSpeedX: number;
    rotationSpeedY: number;
  };
};

const PARTICLE_COUNT = 8000;

// Chromatic Aberration Shader
const ChromaticAberrationShader = {
  uniforms: {
    tDiffuse: { value: null },
    aberration: { value: 0.005 },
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
      float r = texture2D(tDiffuse, vUv + offset * 0.8).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset * 0.8).b;
      
      gl_FragColor = vec4(r, g, b, 1.0);
    }
  `,
};

export default function WebGLBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const isMobileRef = useRef(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) {
      return;
    }

    // Check if mobile
    isMobileRef.current = window.matchMedia("(max-width: 768px)").matches;
    if (isMobileRef.current) {
      // Fallback to simple gradient on mobile
      return;
    }

    const scene = new Scene();
    const camera = new PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );

    camera.position.set(0, 0.5, 5);
    camera.lookAt(0, 0, 0);

    const renderer = new WebGLRenderer({ 
      antialias: true, 
      alpha: true, 
      powerPreference: "high-performance",
      preserveDrawingBuffer: false 
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = SRGBColorSpace;

    mount.appendChild(renderer.domElement);

    // Post-processing setup
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    // Bloom effect
    const bloomPass = new UnrealBloomPass(
      new Vector2(window.innerWidth, window.innerHeight),
      1.5,      // strength
      0.4,      // radius
      0.85      // threshold
    );
    composer.addPass(bloomPass);

    // Chromatic aberration effect
    const chromaticPass = new ShaderPass(ChromaticAberrationShader);
    chromaticPass.uniforms.aberration.value = 0.005;
    composer.addPass(chromaticPass);

    const particleGeometry = new BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const basePositions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const accelerations = new Float32Array(PARTICLE_COUNT * 3);

    const white = new Color(0xffffff);
    const violet = new Color(0x8b5cf6);

    for (let i = 0; i < PARTICLE_COUNT; i += 1) {
      const i3 = i * 3;
      const radius = 3 + Math.random() * 7;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi) * 0.7;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      // Initialize physics
      velocities[i3] = (Math.random() - 0.5) * 0.02;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.02;

      accelerations[i3] = 0;
      accelerations[i3 + 1] = -0.0005; // gravity
      accelerations[i3 + 2] = 0;

      const mixed = white.clone().lerp(violet, Math.random() * 0.7);
      colors[i3] = mixed.r;
      colors[i3 + 1] = mixed.g;
      colors[i3 + 2] = mixed.b;
    }

    particleGeometry.setAttribute("position", new BufferAttribute(positions, 3));
    particleGeometry.setAttribute("color", new BufferAttribute(colors, 3));

    const particleMaterial = new PointsMaterial({
      size: 1.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: false,
    });

    const particles = new Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const shapes: ShapePivot[] = [];
    const shapePalette = [0x8b5cf6, 0x6366f1, 0xffffff];

    const createShape = (geometry: ShapePivot["userData"]["mesh"]["geometry"]) => {
      const material = new MeshBasicMaterial({
        color: shapePalette[Math.floor(Math.random() * shapePalette.length)],
        wireframe: true,
        transparent: true,
        opacity: 0.15 + Math.random() * 0.2,
      });

      const mesh = new Mesh(geometry, material);
      const pivot = new Group() as ShapePivot;

      const restRotationX = (Math.random() - 0.5) * 0.4;
      const restRotationY = (Math.random() - 0.5) * 0.4;

      pivot.userData = {
        restRotationX,
        restRotationY,
        mesh,
        rotationSpeedX: (Math.random() - 0.5) * 0.003,
        rotationSpeedY: (Math.random() - 0.5) * 0.004,
      };

      pivot.position.set(
        -8 + Math.random() * 16,
        -5 + Math.random() * 10,
        -3 + Math.random() * 5
      );

      pivot.rotation.set(restRotationX, restRotationY, 0);
      pivot.add(mesh);
      scene.add(pivot);
      shapes.push(pivot);
    };

    createShape(new IcosahedronGeometry(0.4));
    createShape(new IcosahedronGeometry(0.4));
    createShape(new OctahedronGeometry(0.3));
    createShape(new OctahedronGeometry(0.3));
    createShape(new TorusGeometry(0.3, 0.08, 8, 6));
    createShape(new TorusGeometry(0.3, 0.08, 8, 6));
    createShape(new BoxGeometry(0.25, 0.25, 0.25));
    createShape(new BoxGeometry(0.25, 0.25, 0.25));
    createShape(new BoxGeometry(0.25, 0.25, 0.25));
    createShape(new TetrahedronGeometry(0.22));
    createShape(new TetrahedronGeometry(0.2));
    createShape(new TetrahedronGeometry(0.18));

    const grid = new GridHelper(40, 40, 0x1a1a2e, 0x0f0f1a);
    grid.position.y = -4;
    grid.rotation.x = -0.1;
    scene.add(grid);

    const pointer = new Vector2(0, 0);
    const cameraTarget = { x: 0, y: 0.5 };

    const onPointerMove = (event: MouseEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
      cameraTarget.x = pointer.x * 0.6;
      cameraTarget.y = 0.5 + pointer.y * 0.35;
    };

    window.addEventListener("mousemove", onPointerMove);

    const cameraScrollTween = gsap.to(camera.position, {
      z: 3,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "+=100%",
        scrub: true,
      },
    });

    const gridScrollTween = gsap.to(grid.position, {
      z: 6,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.8,
      },
    });

    const sectionTriggers = Array.from(document.querySelectorAll("section")).map(
      (section) =>
        ScrollTrigger.create({
          trigger: section,
          start: "top 70%",
          end: "bottom 30%",
          onEnter: () => {
            gsap.to(camera.position, {
              z: 5,
              duration: 0.9,
              ease: "power3.out",
            });
          },
          onEnterBack: () => {
            gsap.to(camera.position, {
              z: 5,
              duration: 0.9,
              ease: "power3.out",
            });
          },
        })
    );

    let frameId = 0;

    const animate = () => {
      const worldPerPixel =
        ((2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z) /
          window.innerHeight) ||
        0.01;
      const repulsionRadiusWorld = 80 * worldPerPixel;
      const pointerWorldX = pointer.x * (window.innerWidth * 0.5 * worldPerPixel);
      const pointerWorldY = pointer.y * (window.innerHeight * 0.5 * worldPerPixel);

      for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        const i3 = i * 3;

        // Apply acceleration (gravity)
        velocities[i3] += accelerations[i3];
        velocities[i3 + 1] += accelerations[i3 + 1];
        velocities[i3 + 2] += accelerations[i3 + 2];

        // Apply friction
        velocities[i3] *= 0.98;
        velocities[i3 + 1] *= 0.98;
        velocities[i3 + 2] *= 0.98;

        let x = basePositions[i3] + velocities[i3];
        let y = basePositions[i3 + 1] + velocities[i3 + 1];
        let z = basePositions[i3 + 2] + velocities[i3 + 2];

        // Mouse repulsion
        const dx = x - pointerWorldX;
        const dy = y - pointerWorldY;
        const distance = Math.hypot(dx, dy);

        if (distance < repulsionRadiusWorld && distance > 0.0001) {
          const influence = (1 - distance / repulsionRadiusWorld) * 0.08;
          const repulsionX = (dx / distance) * influence;
          const repulsionY = (dy / distance) * influence;

          velocities[i3] += repulsionX;
          velocities[i3 + 1] += repulsionY;

          x += repulsionX;
          y += repulsionY;
        }

        // Boundary conditions
        const distFromOrigin = Math.hypot(x, y, z);
        if (distFromOrigin > 20) {
          const ratio = 20 / distFromOrigin;
          x = basePositions[i3] + (x - basePositions[i3]) * ratio;
          y = basePositions[i3 + 1] + (y - basePositions[i3 + 1]) * ratio;
          z = basePositions[i3 + 2] + (z - basePositions[i3 + 2]) * ratio;
          
          velocities[i3] *= -0.8;
          velocities[i3 + 1] *= -0.8;
          velocities[i3 + 2] *= -0.8;
        }

        positions[i3] = x;
        positions[i3 + 1] = y;
        positions[i3 + 2] = z;
      }

      const positionAttribute = particleGeometry.getAttribute("position") as BufferAttribute;
      positionAttribute.needsUpdate = true;

      for (let i = 0; i < shapes.length; i += 1) {
        const shape = shapes[i];
        const { mesh, rotationSpeedX, rotationSpeedY, restRotationX, restRotationY } =
          shape.userData;

        mesh.rotation.x += rotationSpeedX;
        mesh.rotation.y += rotationSpeedY;

        const targetTiltX = restRotationX + pointer.y * 0.05;
        const targetTiltY = restRotationY + pointer.x * 0.05;

        shape.rotation.x += (targetTiltX - shape.rotation.x) * 0.05;
        shape.rotation.y += (targetTiltY - shape.rotation.y) * 0.05;
      }

      camera.position.x += (cameraTarget.x - camera.position.x) * 0.03;
      camera.position.y += (cameraTarget.y - camera.position.y) * 0.03;
      camera.lookAt(0, 0, 0);

      // Use composer for post-processing
      composer.render();
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);

    const resizeObserver = new ResizeObserver(() => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      composer.setSize(width, height);
    });

    resizeObserver.observe(document.documentElement);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onPointerMove);
      resizeObserver.disconnect();

      cameraScrollTween.kill();
      gridScrollTween.kill();
      sectionTriggers.forEach((trigger) => trigger.kill());

      particleGeometry.dispose();
      particleMaterial.dispose();

      shapes.forEach((shape) => {
        shape.userData.mesh.geometry.dispose();
        const material = shape.userData.mesh.material;
        if (Array.isArray(material)) {
          material.forEach((entry) => entry.dispose());
        } else {
          material.dispose();
        }
      });

      scene.remove(particles);
      scene.remove(grid);
      shapes.forEach((shape) => scene.remove(shape));

      composer.dispose();
      
      renderer.dispose();
      renderer.forceContextLoss();

      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div ref={mountRef} className="absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(0,0,0,0) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  );
}
