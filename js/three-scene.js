(function (global) {
  'use strict';

  const REDUCED_MOTION =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function createGlowTexture(innerHex, outerRgba) {
    const size = 64;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.28, innerHex);
    grad.addColorStop(0.62, outerRgba);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function disposeSceneResources(scene, renderer) {
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((mat) => {
          if (mat.map) mat.map.dispose();
          mat.dispose();
        });
      }
    });
    renderer.dispose();
  }

  /**
   * 3D Neon Cyberpunk Quantum Gyroscope + Perspective Warp Particle Field
   * Glowing Electric Blue (#00D4FF) & Neon Red (#FF1E4D) geometry with pointer parallax & scroll depth.
   */
  function initCyberWarpScene(canvas) {
    if (!canvas || typeof THREE === 'undefined') return () => {};

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      console.warn('WebGL unavailable for 3D Cyber Warp scene:', err);
      return () => {};
    }

    const isMobile = () => window.innerWidth < 768;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 150);
    camera.position.set(0, 0.5, 12.2);

    const texBlue = createGlowTexture('#00D4FF', 'rgba(0, 212, 255, 0.26)');
    const texRed = createGlowTexture('#FF1E4D', 'rgba(255, 30, 77, 0.25)');

    const cBlue = new THREE.Color(0x00d4ff);
    const cRed = new THREE.Color(0xff1e4d);

    // 1. 3D Neon Quantum Gyroscope Assembly
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const knotMesh = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.35, 0.34, isMobile() ? 64 : 110, 14, 2, 3),
      new THREE.MeshBasicMaterial({
        color: 0x00d4ff,
        wireframe: true,
        transparent: true,
        opacity: 0.24,
        blending: THREE.AdditiveBlending
      })
    );
    coreGroup.add(knotMesh);

    const icosaShell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.45, 1),
      new THREE.MeshBasicMaterial({
        color: 0xff1e4d,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending
      })
    );
    coreGroup.add(icosaShell);

    // Dual Counter-Rotating Gyroscopic Energy Rings
    const ringSpecs = [
      { r: 2.95, tube: 0.022, color: 0x00d4ff, op: 0.65, rx: 0.45, ry: 0.25, sx: 0.004, sy: 0.007 },
      { r: 3.45, tube: 0.018, color: 0xff1e4d, op: 0.58, rx: -0.6, ry: 0.42, sx: -0.005, sy: 0.006 },
      { r: 3.9, tube: 0.014, color: 0x00d4ff, op: 0.42, rx: 0.9, ry: -0.35, sx: 0.003, sy: -0.005 }
    ];
    const gyroRings = [];
    ringSpecs.forEach((spec) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(spec.r, spec.tube, 14, 110),
        new THREE.MeshBasicMaterial({
          color: spec.color,
          transparent: true,
          opacity: spec.op,
          blending: THREE.AdditiveBlending
        })
      );
      ring.rotation.set(spec.rx, spec.ry, 0);
      coreGroup.add(ring);
      gyroRings.push({ mesh: ring, sx: spec.sx, sy: spec.sy });
    });

    // Glowing Orbiting Nodes Shell
    const orbCount = isMobile() ? 55 : 120;
    const orbPos = new Float32Array(orbCount * 3);
    const orbCol = new Float32Array(orbCount * 3);
    for (let i = 0; i < orbCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / orbCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rad = 2.75 + (Math.random() - 0.5) * 0.45;
      orbPos[i * 3] = Math.cos(theta) * Math.sin(phi) * rad;
      orbPos[i * 3 + 1] = Math.cos(phi) * rad;
      orbPos[i * 3 + 2] = Math.sin(theta) * Math.sin(phi) * rad;
      const col = i % 2 === 0 ? cBlue : cRed;
      orbCol[i * 3] = col.r;
      orbCol[i * 3 + 1] = col.g;
      orbCol[i * 3 + 2] = col.b;
    }
    const orbGeo = new THREE.BufferGeometry();
    orbGeo.setAttribute('position', new THREE.BufferAttribute(orbPos, 3));
    orbGeo.setAttribute('color', new THREE.BufferAttribute(orbCol, 3));
    const orbPoints = new THREE.Points(
      orbGeo,
      new THREE.PointsMaterial({
        size: 0.24,
        map: texBlue,
        vertexColors: true,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    coreGroup.add(orbPoints);

    // 2. 3D Perspective Neon Wave Horizon Field
    const cols = isMobile() ? 22 : 42;
    const rows = isMobile() ? 16 : 26;
    const waveCount = cols * rows;
    const wavePos = new Float32Array(waveCount * 3);
    const waveCol = new Float32Array(waveCount * 3);

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        wavePos[idx * 3] = (ix - cols / 2) * 0.78;
        wavePos[idx * 3 + 1] = -3.85;
        wavePos[idx * 3 + 2] = (iz - rows / 2) * 0.78 - 4.0;
        const blend = ix / cols;
        const col = new THREE.Color().lerpColors(cBlue, cRed, blend);
        waveCol[idx * 3] = col.r;
        waveCol[idx * 3 + 1] = col.g;
        waveCol[idx * 3 + 2] = col.b;
        idx++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePos, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(waveCol, 3));
    const wavePoints = new THREE.Points(
      waveGeo,
      new THREE.PointsMaterial({
        size: 0.16,
        map: texRed,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    scene.add(wavePoints);

    // 3. Ambient Cyber Particle Depth Field
    const sparkCount = isMobile() ? 110 : 280;
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkCol = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      sparkPos[i * 3] = (Math.random() - 0.5) * 34;
      sparkPos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      sparkPos[i * 3 + 2] = -3 - Math.random() * 18;
      const col = i % 2 === 0 ? cBlue : cRed;
      sparkCol[i * 3] = col.r;
      sparkCol[i * 3 + 1] = col.g;
      sparkCol[i * 3 + 2] = col.b;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));
    const sparkField = new THREE.Points(
      sparkGeo,
      new THREE.PointsMaterial({
        size: 0.14,
        map: texBlue,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    scene.add(sparkField);

    // GSAP ScrollTrigger Parallax State
    const scrollProxy = { p: 0 };
    let stInst = null;
    if (!REDUCED_MOTION && global.gsap && global.ScrollTrigger) {
      global.gsap.registerPlugin(global.ScrollTrigger);
      stInst = global.gsap.to(scrollProxy, {
        p: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.15
        }
      });
    }

    let tmx = 0;
    let tmy = 0;
    let mx = 0;
    let my = 0;

    function onMove(e) {
      tmx = (e.clientX / window.innerWidth - 0.5) * 2;
      tmy = (e.clientY / window.innerHeight - 0.5) * 2;
    }
    window.addEventListener('pointermove', onMove, { passive: true });

    let baseX = 2.9;
    let baseY = 0.25;
    let baseScale = 1;

    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);

      if (w >= 920) {
        baseX = 2.9;
        baseY = 0.25;
        baseScale = 1;
      } else {
        baseX = 0;
        baseY = -1.6;
        baseScale = 0.72;
      }
    }
    onResize();
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    function animate() {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const sp = scrollProxy.p;

      mx += (tmx - mx) * 0.055;
      my += (tmy - my) * 0.055;

      if (!REDUCED_MOTION) {
        camera.position.x = mx * 0.55;
        camera.position.y = 0.5 - my * 0.4 - sp * 1.4;
        camera.position.z = 12.2 - Math.sin(sp * Math.PI) * 2.1;
        camera.lookAt(0, -sp * 0.85, -1.2);

        coreGroup.position.x = baseX - sp * (window.innerWidth >= 920 ? 5.0 : 0);
        coreGroup.position.y = baseY + Math.sin(t * 0.9) * 0.16 - sp * 1.2;
        coreGroup.position.z = -sp * 3.8;
        coreGroup.scale.setScalar(baseScale * (1 - sp * 0.28));

        coreGroup.rotation.y = t * 0.16 + mx * 0.45 + sp * Math.PI;
        coreGroup.rotation.x = Math.sin(t * 0.3) * 0.12 + my * 0.28;
        knotMesh.rotation.z -= 0.003;
        icosaShell.rotation.y -= 0.0025;

        gyroRings.forEach((r) => {
          r.mesh.rotation.x += r.sx;
          r.mesh.rotation.y += r.sy;
        });

        // Undulating 3D Perspective Particle Wave
        const wAttr = waveGeo.attributes.position;
        let k = 0;
        for (let ix = 0; ix < cols; ix++) {
          for (let iz = 0; iz < rows; iz++) {
            const wy =
              -3.85 +
              Math.sin((ix + t * 1.35) * 0.36) * 0.54 +
              Math.cos((iz + t * 1.1) * 0.38) * 0.48;
            wAttr.setY(k, wy);
            k++;
          }
        }
        wAttr.needsUpdate = true;
        wavePoints.rotation.y = sp * 0.25 + mx * 0.06;

        sparkField.rotation.y = t * 0.015 + mx * 0.05;
      }

      renderer.render(scene, camera);
    }
    animate();

    return function disposeCyberWarp() {
      cancelAnimationFrame(rafId);
      if (stInst) stInst.kill();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      disposeSceneResources(scene, renderer);
    };
  }

  global.PortfolioModules = global.PortfolioModules || {};
  global.PortfolioModules.threeScene = { initCyberWarpScene };
})(window);
