import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * 3D Deep Space Combat Canvas
 * Features stylized low-poly neon starfighters flying across 3D space,
 * banking, cruising, shooting glowing laser beams, and engine trails.
 * Clean, subtle, interactive mouse parallax, buttery smooth performance.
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
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 85;

    // --- 1. Starfield Particles ---
    const starCount = 1000;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 220;
      starPos[i + 1] = (Math.random() - 0.5) * 220;
      starPos[i + 2] = (Math.random() - 0.5) * 140;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.28,
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.45,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // --- 2. Spaceship Construction Helper ---
    // Creates a sleek delta-wing starfighter with glowing wireframe/cockpit
    const createSpaceship = (colorHex) => {
      const shipGroup = new THREE.Group();

      // Fuselage / Hull (sharp delta cone)
      const hullGeo = new THREE.ConeGeometry(1.4, 4.8, 4);
      hullGeo.rotateX(Math.PI / 2);
      const hullMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        wireframe: true,
        transparent: true,
        opacity: 0.85,
      });
      const hull = new THREE.Mesh(hullGeo, hullMat);
      shipGroup.add(hull);

      // Inner glowing core
      const coreGeo = new THREE.ConeGeometry(0.7, 3.2, 4);
      coreGeo.rotateX(Math.PI / 2);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.9,
      });
      const core = new THREE.Mesh(coreGeo, coreMat);
      shipGroup.add(core);

      // Delta Wings
      const wingShape = new THREE.Shape();
      wingShape.moveTo(0, 1.2);
      wingShape.lineTo(3.2, -1.8);
      wingShape.lineTo(0, -1.0);
      wingShape.lineTo(-3.2, -1.8);
      wingShape.closePath();

      const wingGeo = new THREE.ShapeGeometry(wingShape);
      wingGeo.rotateX(Math.PI / 2);
      const wingMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        wireframe: true,
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide,
      });
      const wings = new THREE.Mesh(wingGeo, wingMat);
      shipGroup.add(wings);

      // Engine Thruster Light
      const engineGeo = new THREE.SphereGeometry(0.35, 8, 8);
      const engineMat = new THREE.MeshBasicMaterial({
        color: colorHex === 0x38bdf8 ? 0x38bdf8 : 0xf43f5e,
      });
      const engine = new THREE.Mesh(engineGeo, engineMat);
      engine.position.z = -2.2;
      shipGroup.add(engine);

      return shipGroup;
    };

    // Fleet of 4 spaceships (2 Blue squadron, 2 Crimson squadron)
    const ships = [
      {
        mesh: createSpaceship(0x38bdf8),
        color: 0x38bdf8,
        speed: 0.28,
        trajectory: {
          x: -45, y: 15, z: -10,
          tx: 45, ty: -10, tz: -5,
        },
        t: 0,
        fireCooldown: 0,
        targetIndex: 2,
      },
      {
        mesh: createSpaceship(0x60a5fa),
        color: 0x38bdf8,
        speed: 0.24,
        trajectory: {
          x: -50, y: -20, z: -25,
          tx: 50, ty: 12, tz: -15,
        },
        t: 0.25,
        fireCooldown: 30,
        targetIndex: 3,
      },
      {
        mesh: createSpaceship(0xf43f5e),
        color: 0xf43f5e,
        speed: 0.26,
        trajectory: {
          x: 48, y: 18, z: -15,
          tx: -48, ty: -15, tz: -10,
        },
        t: 0.5,
        fireCooldown: 15,
        targetIndex: 0,
      },
      {
        mesh: createSpaceship(0xfb7185),
        color: 0xf43f5e,
        speed: 0.22,
        trajectory: {
          x: 45, y: -22, z: -20,
          tx: -45, ty: 20, tz: -8,
        },
        t: 0.75,
        fireCooldown: 45,
        targetIndex: 1,
      },
    ];

    ships.forEach((s) => scene.add(s.mesh));

    // --- 3. Laser Beams Array ---
    const lasers = [];
    const laserMatCyan = new THREE.LineBasicMaterial({ color: 0x38bdf8, linewidth: 2 });
    const laserMatCrimson = new THREE.LineBasicMaterial({ color: 0xf43f5e, linewidth: 2 });

    const spawnLaser = (startPos, targetPos, colorHex) => {
      const dir = new THREE.Vector3().subVectors(targetPos, startPos).normalize();
      const length = 4.5;
      const endPos = startPos.clone().add(dir.clone().multiplyScalar(length));

      const points = [startPos.clone(), endPos];
      const laserGeo = new THREE.BufferGeometry().setFromPoints(points);
      const laserMesh = new THREE.Line(laserGeo, colorHex === 0x38bdf8 ? laserMatCyan : laserMatCrimson);

      scene.add(laserMesh);
      lasers.push({
        mesh: laserMesh,
        pos: startPos.clone(),
        dir: dir,
        speed: 1.4,
        life: 0,
        maxLife: 65,
      });
    };

    // Parallax tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetCameraX = 0;
    let targetCameraY = 0;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    let animId;
    let frame = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      frame++;

      // Camera parallax
      targetCameraX += (mouseX * 5 - targetCameraX) * 0.03;
      targetCameraY += (mouseY * 5 - targetCameraY) * 0.03;
      camera.position.x = targetCameraX;
      camera.position.y = targetCameraY;
      camera.lookAt(0, 0, 0);

      // Starfield subtle rotation
      starPoints.rotation.y += 0.0004;

      // Animate Ships
      ships.forEach((s, idx) => {
        s.t += s.speed * 0.003;
        if (s.t > 1) s.t = 0;

        // Path interpolation with banking curves
        const start = s.trajectory;
        const currentX = THREE.MathUtils.lerp(start.x, start.tx, s.t);
        const wave = Math.sin(s.t * Math.PI * 2) * 5;
        const currentY = THREE.MathUtils.lerp(start.y, start.ty, s.t) + wave;
        const currentZ = THREE.MathUtils.lerp(start.z, start.tz, s.t);

        const prevPos = s.mesh.position.clone();
        s.mesh.position.set(currentX, currentY, currentZ);

        // Orient ship towards forward motion vector
        const forwardVector = new THREE.Vector3().subVectors(s.mesh.position, prevPos);
        if (forwardVector.lengthSq() > 0.0001) {
          const lookTarget = s.mesh.position.clone().add(forwardVector);
          s.mesh.lookAt(lookTarget);
          // Add subtle roll/bank
          s.mesh.rotation.z += Math.sin(s.t * Math.PI * 4) * 0.25;
        }

        // Firing logic
        s.fireCooldown--;
        if (s.fireCooldown <= 0) {
          const targetShip = ships[s.targetIndex];
          if (targetShip) {
            spawnLaser(s.mesh.position, targetShip.mesh.position, s.color);
            s.fireCooldown = Math.floor(Math.random() * 50) + 40;
          }
        }
      });

      // Update Lasers
      for (let i = lasers.length - 1; i >= 0; i--) {
        const l = lasers[i];
        l.life++;
        l.pos.add(l.dir.clone().multiplyScalar(l.speed));
        l.mesh.position.copy(l.pos);

        if (l.life > l.maxLife) {
          scene.remove(l.mesh);
          l.mesh.geometry.dispose();
          lasers.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      starGeo.dispose();
      starMat.dispose();
      laserMatCyan.dispose();
      laserMatCrimson.dispose();
      lasers.forEach((l) => scene.remove(l.mesh));
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};

export default CinematicCanvas;
