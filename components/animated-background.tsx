"use client";

import { useEffect, useRef } from "react";
import type * as THREE from "three";

const particles = [
  ["12%", "18%", "1", "18s"],
  ["24%", "72%", "2", "24s"],
  ["38%", "31%", "1", "21s"],
  ["51%", "84%", "1", "26s"],
  ["67%", "22%", "2", "20s"],
  ["76%", "64%", "1", "23s"],
  ["86%", "38%", "1", "19s"],
  ["92%", "82%", "2", "27s"],
] as const;

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let frameId = 0;
    let renderer: THREE.WebGLRenderer | undefined;
    let scene: THREE.Scene | undefined;
    let sculptureGroup: THREE.Group | undefined;
    let wireSphere: THREE.Mesh | undefined;
    let innerSphere: THREE.Mesh | undefined;
    let orbit: THREE.Mesh | undefined;
    let points: THREE.Points | undefined;
    let disposeScene = () => {};
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const context =
      canvas.getContext("webgl2", {
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      }) ??
      canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });

    if (!context) return;

    const initialize = (THREE: typeof import("three")) => {
      if (disposed) return;

      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          context,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
      } catch (error) {
        console.error("Could not initialize the WebGL portfolio background.", error);
        return;
      }

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 0, 8);

      scene.add(new THREE.AmbientLight(0xffffff, 1.8));
      const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
      keyLight.position.set(-3, 5, 6);
      scene.add(keyLight);

      sculptureGroup = new THREE.Group();
      sculptureGroup.position.set(2.35, 0.12, -0.3);
      scene.add(sculptureGroup);

      innerSphere = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.05, 4),
        new THREE.MeshPhysicalMaterial({
          color: 0xb9c4af,
          metalness: 0.68,
          roughness: 0.26,
          clearcoat: 0.85,
          transparent: true,
          opacity: 0.26,
        }),
      );
      sculptureGroup.add(innerSphere);

      wireSphere = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.13, 2),
        new THREE.MeshBasicMaterial({
          color: 0x7d8974,
          wireframe: true,
          transparent: true,
          opacity: 0.24,
        }),
      );
      sculptureGroup.add(wireSphere);

      orbit = new THREE.Mesh(
        new THREE.TorusGeometry(1.58, 0.007, 6, 180),
        new THREE.MeshBasicMaterial({
          color: 0x89947f,
          transparent: true,
          opacity: 0.34,
        }),
      );
      orbit.rotation.set(1.08, 0.28, -0.32);
      sculptureGroup.add(orbit);

      const particleCount = Math.min(
        260,
        Math.round((window.innerWidth * window.innerHeight) / 6000),
      );
      const positions = new Float32Array(particleCount * 3);
      for (let index = 0; index < particleCount; index += 1) {
        positions[index * 3] = (Math.random() - 0.5) * 10;
        positions[index * 3 + 1] = (Math.random() - 0.5) * 6;
        positions[index * 3 + 2] = (Math.random() - 0.5) * 3;
      }

      const particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );
      points = new THREE.Points(
        particleGeometry,
        new THREE.PointsMaterial({
          color: 0x87917f,
          size: 0.018,
          transparent: true,
          opacity: 0.52,
          sizeAttenuation: true,
        }),
      );
      scene.add(points);

      disposeScene = () => {
        scene?.traverse((object) => {
          if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
            object.geometry.dispose();
            const materials = Array.isArray(object.material)
              ? object.material
              : [object.material];
            materials.forEach((material) => material.dispose());
          }
        });
      };

      const resize = () => {
        if (!renderer) return;
        const width = window.innerWidth;
        const height = window.innerHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(width, height, false);
        sculptureGroup?.position.set(width < 700 ? 1.1 : 2.35, 0.12, -0.3);
        sculptureGroup?.scale.setScalar(width < 700 ? 0.72 : 1);
      };

      const onPointerMove = (event: PointerEvent) => {
        targetX = (event.clientX / window.innerWidth) * 2 - 1;
        targetY = (event.clientY / window.innerHeight) * 2 - 1;
      };

      const animate = () => {
        if (disposed || !renderer || !scene) return;

        frameId = window.requestAnimationFrame(animate);
        if (document.visibilityState === "hidden") return;

        pointerX += (targetX - pointerX) * 0.025;
        pointerY += (targetY - pointerY) * 0.025;

        if (sculptureGroup) {
          sculptureGroup.rotation.y +=
            ((pointerX * 0.16 + 0.08) - sculptureGroup.rotation.y) * 0.025;
          sculptureGroup.rotation.x +=
            ((pointerY * 0.1) - sculptureGroup.rotation.x) * 0.025;
        }
        if (innerSphere) innerSphere.rotation.y += 0.0012;
        if (wireSphere) wireSphere.rotation.y -= 0.0007;
        if (orbit) orbit.rotation.z += 0.00035;
        if (points) points.rotation.y += 0.00008;

        renderer.render(scene, camera);
      };

      resize();
      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      frameId = window.requestAnimationFrame(animate);

      cleanup = () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
      };
    };

    let cleanup = () => {};
    void import("three")
      .then(initialize)
      .catch((error: unknown) => {
        if (!disposed) {
          console.error("Could not load the WebGL portfolio background.", error);
        }
      });

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      cleanup();
      disposeScene();
      renderer?.dispose();
    };
  }, []);

  return (
    <div className="premium-background" aria-hidden="true">
      <canvas ref={canvasRef} className="premium-webgl-canvas" />
      <div className="premium-mesh premium-mesh-one" />
      <div className="premium-mesh premium-mesh-two" />
      <div className="premium-grid" />
      <div className="premium-dots" />

      <div className="ambient-orbit ambient-orbit-one">
        <span />
      </div>
      <div className="ambient-orbit ambient-orbit-two">
        <span />
      </div>

      <div className="chrome-sphere">
        <span className="chrome-sphere-highlight" />
      </div>
      <div className="glass-arch">
        <span />
      </div>
      <div className="silver-prism">
        <span />
      </div>
      <div className="glass-capsule" />
      <div className="technical-mark technical-mark-one">J/01</div>
      <div className="technical-mark technical-mark-two">SYSTEM / CRAFT</div>

      {particles.map(([left, top, size, duration], index) => (
        <span
          key={`${left}-${top}`}
          className="ambient-particle"
          style={{
            left,
            top,
            width: `${size}px`,
            height: `${size}px`,
            animationDuration: duration,
            animationDelay: `${index * -1.7}s`,
          }}
        />
      ))}
    </div>
  );
}
