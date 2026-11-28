import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Cinematic 3D Scene with floating geometric crystalline nodes,
 * depth-attenuated ambient particle stars, and mouse-reactive parallax.
 */
const CinematicCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 70;

    // --- 1. Starfield Particles ---
    const count = 2400;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const scales = new Float32Array(count);

    const cyan = new THREE.Color(0x38bdf8);
    const blue = new THREE.Color(0x6366f1);
    const violet = new THREE.Color(0xa855f7);
    const emerald = new THREE.Color(0x34d399);
    const palette = [cyan, blue, violet, emerald];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 220;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 220;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 160;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      scales[i] = Math.random() * 0.8 + 0.2;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.35,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    });

    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // --- 2. Floating 3D Geometric Crystal Polyhedra ---
    const shapes = [];
    const geometries = [
      new THREE.IcosahedronGeometry(14, 0),
      new THREE.OctahedronGeometry(11, 0),
      new THREE.DodecahedronGeometry(9, 0),
      new THREE.TetrahedronGeometry(10, 0),
      new THREE.IcosahedronGeometry(7, 1),
    ];

    const polyGroup = new THREE.Group();
    scene.add(polyGroup);

    for (let i = 0; i < 7; i++) {
      const geo = geometries[i % geometries.length];
      const isHeroPoly = i === 0;

      // Glow wireframe material
      const mat = new THREE.MeshBasicMaterial({
        color: isHeroPoly ? 0x60a5fa : i % 2 === 0 ? 0x818cf8 : 0x06b6d4,
        wireframe: true,
        transparent: true,
        opacity: isHeroPoly ? 0.22 : 0.08 + Math.random() * 0.07,
      });

      const mesh = new THREE.Mesh(geo, mat);

      if (isHeroPoly) {
        mesh.position.set(24, 4, 15);
      } else {
        mesh.position.set(
          (Math.random() - 0.5) * 140,
          (Math.random() - 0.5) * 110,
          (Math.random() - 0.5) * 60 - 10
        );
      }

      mesh.userData = {
        rx: (Math.random() - 0.5) * 0.003,
        ry: (Math.random() - 0.5) * 0.004,
        rz: (Math.random() - 0.5) * 0.002,
        baseY: mesh.position.y,
        floatSpeed: 0.001 + Math.random() * 0.0015,
        floatAmp: 2 + Math.random() * 3,
        floatOffset: Math.random() * Math.PI * 2,
      };

      polyGroup.add(mesh);
      shapes.push(mesh);
    }

    // --- 3. Interactive Mouse Parallax ---
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    // --- 4. Window Resize ---
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // --- 5. Render Loop ---
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Smooth camera easing
      targetX += (mouseX * 12 - targetX) * 0.04;
      targetY += (mouseY * 8 - targetY) * 0.04;
      camera.position.x = targetX;
      camera.position.y = targetY;
      camera.lookAt(0, 0, 0);

      // Rotate particle starfield slowly
      starPoints.rotation.y = time * 0.015;
      starPoints.rotation.x = time * 0.008;

      // Float and rotate polyhedra
      shapes.forEach((mesh) => {
        mesh.rotation.x += mesh.userData.rx;
        mesh.rotation.y += mesh.userData.ry;
        mesh.rotation.z += mesh.userData.rz;
        mesh.position.y =
          mesh.userData.baseY +
          Math.sin(time * mesh.userData.floatSpeed * 1000 + mesh.userData.floatOffset) *
            mesh.userData.floatAmp;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      starGeo.dispose();
      starMat.dispose();
      geometries.forEach((g) => g.dispose());
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.9,
      }}
    />
  );
};

export default CinematicCanvas;
