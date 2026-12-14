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
   * Builds 6 precomputed 3D morph shapes + color buffers:
   * 0: Quantum Neural Sphere (Hero)        - Cyan / Violet
   * 1: Double DNA Data Helix (About)       - Emerald / Cyan
   * 2: 3D Tesseract Cube Matrix (Skills)   - Indigo / Amber
   * 3: Dynamic Torus Knot (Projects)       - Magenta / Cyan
   * 4: Star Crown Constellation (Certs)    - Gold / Violet
   * 5: Swirling Vortex Portal (Contact)    - Cyan / Emerald
   */
  function buildMorphShapes(count) {
    const shapes = Array.from({ length: 6 }, () => new Float32Array(count * 3));
    const palettes = [
      [new THREE.Color(0x00e5ff), new THREE.Color(0x7c5cfc)],
      [new THREE.Color(0x10b981), new THREE.Color(0x00e5ff)],
      [new THREE.Color(0x6366f1), new THREE.Color(0xf59e0b)],
      [new THREE.Color(0xec4899), new THREE.Color(0x00d4ff)],
      [new THREE.Color(0xf59e0b), new THREE.Color(0x7c5cfc)],
      [new THREE.Color(0x00e5ff), new THREE.Color(0x10b981)]
    ];
    const colors = palettes.map(() => new Float32Array(count * 3));

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const gridSide = Math.ceil(Math.cbrt(count));

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const frac = i / count;

      // 0: Quantum Sphere
      {
        const y = 1 - (i / (count - 1)) * 2;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        const radius = 2.75 + (i % 5 === 0 ? 0.35 : 0);
        shapes[0][i3] = Math.cos(theta) * r * radius;
        shapes[0][i3 + 1] = y * radius;
        shapes[0][i3 + 2] = Math.sin(theta) * r * radius;
      }

      // 1: Double DNA Data Helix
      {
        const strand = i % 2 === 0 ? 1 : -1;
        const angle = frac * Math.PI * 8;
        const rad = 1.65;
        shapes[1][i3] = Math.cos(angle) * rad * strand;
        shapes[1][i3 + 1] = (frac - 0.5) * 6.2;
        shapes[1][i3 + 2] = Math.sin(angle) * rad * strand;
      }

      // 2: 3D Cube Matrix
      {
        const ix = i % gridSide;
        const iy = Math.floor(i / gridSide) % gridSide;
        const iz = Math.floor(i / (gridSide * gridSide));
        const spacing = 4.2 / Math.max(1, gridSide - 1);
        shapes[2][i3] = ix * spacing - 2.1;
        shapes[2][i3 + 1] = iy * spacing - 2.1;
        shapes[2][i3 + 2] = iz * spacing - 2.1;
      }

      // 3: Dynamic Torus Knot (p=2, q=3)
      {
        const t = frac * Math.PI * 2;
        const p = 2;
        const q = 3;
        const rKnot = 1.9 + 0.72 * Math.cos(q * t);
        const jitter = ((i % 7) - 3) * 0.06;
        shapes[3][i3] = rKnot * Math.cos(p * t) + jitter;
        shapes[3][i3 + 1] = 0.95 * Math.sin(q * t) + jitter;
        shapes[3][i3 + 2] = rKnot * Math.sin(p * t);
      }

      // 4: Star Crown Constellation
      {
        const ringIdx = i % 3;
        const a = frac * Math.PI * 2 * (ringIdx + 2);
        const crownR = 1.85 + ringIdx * 0.65;
        const spike = Math.abs(Math.sin(a * 4)) * 1.15;
        shapes[4][i3] = Math.cos(a) * crownR;
        shapes[4][i3 + 1] = spike + (ringIdx - 1) * 0.75;
        shapes[4][i3 + 2] = Math.sin(a) * crownR;
      }

      // 5: Swirling Signal Vortex
      {
        const turns = 6;
        const angle = frac * Math.PI * 2 * turns;
        const r = 0.55 + frac * 3.1;
        shapes[5][i3] = Math.cos(angle) * r;
        shapes[5][i3 + 1] = Math.sin(angle) * r;
        shapes[5][i3 + 2] = (frac - 0.5) * 4.5;
      }

      // Fill gradient colors for each stage
      palettes.forEach((pair, sIdx) => {
        const c = new THREE.Color().lerpColors(pair[0], pair[1], (i % 9) / 8);
        colors[sIdx][i3] = c.r;
        colors[sIdx][i3 + 1] = c.g;
        colors[sIdx][i3 + 2] = c.b;
      });
    }

    return { shapes, colors, palettes };
  }

  /**
   * 3D Multi-Stage Particle Morphing Engine synchronized with Lenis + GSAP ScrollTrigger.
   */
  function initMorphing3DUniverse(canvas, getLenisVelocity) {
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
      console.warn('WebGL unavailable for 3D Morphing Universe:', err);
      return () => {};
    }

    const isMobile = () => window.innerWidth < 768;
    const count = isMobile() ? 260 : 620;
    const { shapes, colors, palettes } = buildMorphShapes(count);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 150);
    camera.position.set(0, 0, 11.8);

    const glowTex = createGlowTexture('#FFFFFF', 'rgba(0, 229, 255, 0.24)');

    const morphGroup = new THREE.Group();
    scene.add(morphGroup);

    // Live Morphing Particle Cloud
    const livePos = new Float32Array(shapes[0]);
    const liveCol = new Float32Array(colors[0]);
    const morphGeo = new THREE.BufferGeometry();
    morphGeo.setAttribute('position', new THREE.BufferAttribute(livePos, 3));
    morphGeo.setAttribute('color', new THREE.BufferAttribute(liveCol, 3));

    const morphMat = new THREE.PointsMaterial({
      size: isMobile() ? 0.24 : 0.27,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.94,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const morphPoints = new THREE.Points(morphGeo, morphMat);
    morphGroup.add(morphPoints);

    // Companion Wireframe Cage + Orbital Halo Rings (tint shifts with section palette)
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending
    });
    const companionCage = new THREE.Mesh(new THREE.IcosahedronGeometry(2.15, 1), wireframeMat);
    morphGroup.add(companionCage);

    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0x7c5cfc,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.014, 12, 110), ringMatA);
    ringA.rotation.set(0.45, 0.25, 0);
    morphGroup.add(ringA);

    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending
    });
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.012, 12, 110), ringMatB);
    ringB.rotation.set(-0.55, -0.35, 0.3);
    morphGroup.add(ringB);

    // Ambient Deep Space Stars
    const starCount = isMobile() ? 110 : 300;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 36;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 22;
      starPos[i * 3 + 2] = -3 - Math.random() * 18;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starField = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.13,
        map: glowTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0.56,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    scene.add(starField);

    // Scroll Progress State (0..5 synced via GSAP ScrollTrigger)
    const stageState = { value: 0 };
    let stInst = null;
    if (!REDUCED_MOTION && global.gsap && global.ScrollTrigger) {
      global.gsap.registerPlugin(global.ScrollTrigger);
      stInst = global.gsap.to(stageState, {
        value: 5,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.05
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

    function onResize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
    }
    onResize();
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    const tmpColA = new THREE.Color();
    const tmpColB = new THREE.Color();
    let rafId = 0;
    let smoothVelocity = 0;

    function animate() {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const stage = Math.max(0, Math.min(5, stageState.value));
      const idxA = Math.floor(stage);
      const idxB = Math.min(5, idxA + 1);
      const blend = stage - idxA;

      mx += (tmx - mx) * 0.055;
      my += (tmy - my) * 0.055;

      const rawVel = typeof getLenisVelocity === 'function' ? getLenisVelocity() : 0;
      smoothVelocity += (Math.min(28, Math.abs(rawVel)) * 0.02 - smoothVelocity) * 0.08;

      if (!REDUCED_MOTION) {
        // Position & Scale Choreography per Desktop / Mobile + Section
        const isDesktop = window.innerWidth >= 920;
        const targetX = isDesktop ? 2.85 * Math.cos(stage * Math.PI * 0.45) : 0;
        const targetY = (isDesktop ? 0.1 : -1.55) + Math.sin(t * 0.9) * 0.14;
        const targetZ = isDesktop ? -Math.sin((stage / 5) * Math.PI) * 1.8 : -1.6;
        morphGroup.position.set(targetX, targetY, targetZ);
        morphGroup.scale.setScalar(isDesktop ? 1 : 0.72);

        morphGroup.rotation.y = t * 0.18 + mx * 0.48 + stage * 0.75 + smoothVelocity * 0.4;
        morphGroup.rotation.x = Math.sin(t * 0.35) * 0.14 + my * 0.28;
        companionCage.rotation.z -= 0.004;
        companionCage.rotation.x += 0.003;
        ringA.rotation.z += 0.0035;
        ringB.rotation.z -= 0.0028;

        // Morph vertex positions + colors between consecutive 3D sculptures
        const pAttr = morphGeo.attributes.position;
        const cAttr = morphGeo.attributes.color;
        const posA = shapes[idxA];
        const posB = shapes[idxB];
        const colA = colors[idxA];
        const colB = colors[idxB];

        const warpBoost = 1 + smoothVelocity * 0.45;
        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          const x = (posA[i3] + (posB[i3] - posA[i3]) * blend) * warpBoost;
          const y = posA[i3 + 1] + (posB[i3 + 1] - posA[i3 + 1]) * blend;
          const z = (posA[i3 + 2] + (posB[i3 + 2] - posA[i3 + 2]) * blend) * warpBoost;

          pAttr.setXYZ(i, x, y + Math.sin(t * 1.4 + i * 0.05) * 0.05, z);
          cAttr.setXYZ(
            i,
            colA[i3] + (colB[i3] - colA[i3]) * blend,
            colA[i3 + 1] + (colB[i3 + 1] - colA[i3 + 1]) * blend,
            colA[i3 + 2] + (colB[i3 + 2] - colA[i3 + 2]) * blend
          );
        }
        pAttr.needsUpdate = true;
        cAttr.needsUpdate = true;

        // Morph companion wireframe + ring colors
        tmpColA.copy(palettes[idxA][0]).lerp(palettes[idxB][0], blend);
        tmpColB.copy(palettes[idxA][1]).lerp(palettes[idxB][1], blend);
        wireframeMat.color.copy(tmpColA);
        ringMatA.color.copy(tmpColB);
        ringMatB.color.copy(tmpColA);

        starField.rotation.y = t * 0.015 + mx * 0.04;
      }

      renderer.render(scene, camera);
    }
    animate();

    return function disposeMorphScene() {
      cancelAnimationFrame(rafId);
      if (stInst) stInst.kill();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      disposeSceneResources(scene, renderer);
    };
  }

  global.PortfolioModules = global.PortfolioModules || {};
  global.PortfolioModules.threeScene = { initMorphing3DUniverse };
})(window);
