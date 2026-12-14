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
    grad.addColorStop(0.38, innerHex);
    grad.addColorStop(0.72, outerRgba);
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

      // 0: Clean Sphere
      {
        const y = 1 - (i / (count - 1)) * 2;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        const radius = 2.65;
        shapes[0][i3] = Math.cos(theta) * r * radius;
        shapes[0][i3 + 1] = y * radius;
        shapes[0][i3 + 2] = Math.sin(theta) * r * radius;
      }

      // 1: Double Helix
      {
        const strand = i % 2 === 0 ? 1 : -1;
        const angle = frac * Math.PI * 6;
        const rad = 1.65;
        shapes[1][i3] = Math.cos(angle) * rad * strand;
        shapes[1][i3 + 1] = (frac - 0.5) * 5.8;
        shapes[1][i3 + 2] = Math.sin(angle) * rad * strand;
      }

      // 2: 3D Cube Grid
      {
        const ix = i % gridSide;
        const iy = Math.floor(i / gridSide) % gridSide;
        const iz = Math.floor(i / (gridSide * gridSide));
        const spacing = 3.8 / Math.max(1, gridSide - 1);
        shapes[2][i3] = ix * spacing - 1.9;
        shapes[2][i3 + 1] = iy * spacing - 1.9;
        shapes[2][i3 + 2] = iz * spacing - 1.9;
      }

      // 3: Smooth Torus Knot
      {
        const t = frac * Math.PI * 2;
        const p = 2;
        const q = 3;
        const rKnot = 1.85 + 0.65 * Math.cos(q * t);
        shapes[3][i3] = rKnot * Math.cos(p * t);
        shapes[3][i3 + 1] = 0.95 * Math.sin(q * t);
        shapes[3][i3 + 2] = rKnot * Math.sin(p * t);
      }

      // 4: Orbital Crown Halo
      {
        const ringIdx = i % 2;
        const a = frac * Math.PI * 2 * (ringIdx + 2);
        const crownR = 2.0 + ringIdx * 0.65;
        shapes[4][i3] = Math.cos(a) * crownR;
        shapes[4][i3 + 1] = Math.sin(a * 3) * 0.75 + (ringIdx === 0 ? 0.35 : -0.35);
        shapes[4][i3 + 2] = Math.sin(a) * crownR;
      }

      // 5: Spiral Vortex
      {
        const angle = frac * Math.PI * 2 * 5;
        const r = 0.55 + frac * 2.85;
        shapes[5][i3] = Math.cos(angle) * r;
        shapes[5][i3 + 1] = Math.sin(angle) * r;
        shapes[5][i3 + 2] = (frac - 0.5) * 3.8;
      }

      palettes.forEach((pair, sIdx) => {
        const c = new THREE.Color().lerpColors(pair[0], pair[1], (i % 7) / 6);
        colors[sIdx][i3] = c.r;
        colors[sIdx][i3 + 1] = c.g;
        colors[sIdx][i3 + 2] = c.b;
      });
    }

    return { shapes, colors, palettes };
  }

  /**
   * Clean, spacious Three.js + Lenis 3D Background Engine:
   * - Crisp 360-particle 6-shape morph sculpture + subtle orbital ring & fine synapses
   * - Soft undulating lower aurora wave horizon
   * - Gentle Lenis-reactive ambient starfield + subtle click ripple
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
      console.warn('WebGL unavailable for 3D scene:', err);
      return () => {};
    }

    const isMobile = () => window.innerWidth < 768;
    const count = isMobile() ? 160 : 360;
    const { shapes, colors, palettes } = buildMorphShapes(count);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 150);
    camera.position.set(0, 0.2, 12.2);

    const glowTex = createGlowTexture('#FFFFFF', 'rgba(0, 229, 255, 0.34)');

    // 1. Clean Morphing Core
    const morphGroup = new THREE.Group();
    scene.add(morphGroup);

    const livePos = new Float32Array(shapes[0]);
    const liveCol = new Float32Array(colors[0]);
    const morphGeo = new THREE.BufferGeometry();
    morphGeo.setAttribute('position', new THREE.BufferAttribute(livePos, 3));
    morphGeo.setAttribute('color', new THREE.BufferAttribute(liveCol, 3));

    const morphMat = new THREE.PointsMaterial({
      size: isMobile() ? 0.28 : 0.36,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.98,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const morphPoints = new THREE.Points(morphGeo, morphMat);
    morphGroup.add(morphPoints);

    // Delicate Synapse Threads (balanced glow)
    const lineStep = isMobile() ? 6 : 5;
    const synapsePairs = [];
    for (let i = 0; i < count; i += lineStep) {
      synapsePairs.push([i, (i + lineStep) % count]);
    }
    const synapsePos = new Float32Array(synapsePairs.length * 6);
    const synapseGeo = new THREE.BufferGeometry();
    synapseGeo.setAttribute('position', new THREE.BufferAttribute(synapsePos, 3));
    const synapseMat = new THREE.LineBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending
    });
    morphGroup.add(new THREE.LineSegments(synapseGeo, synapseMat));

    // Clean Luminous Outer Cage + Dual Crisp Orbital Rings
    const outerWireMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending
    });
    const outerCage = new THREE.Mesh(new THREE.IcosahedronGeometry(2.15, 1), outerWireMat);
    morphGroup.add(outerCage);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x7c5cfc,
      transparent: true,
      opacity: 0.56,
      blending: THREE.AdditiveBlending
    });
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(3.25, 0.02, 12, 110), ringMat);
    orbitRing.rotation.set(0.48, 0.25, 0);
    morphGroup.add(orbitRing);

    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });
    const orbitRingB = new THREE.Mesh(new THREE.TorusGeometry(3.7, 0.014, 12, 110), ringMatB);
    orbitRingB.rotation.set(-0.55, -0.35, 0.3);
    morphGroup.add(orbitRingB);

    // 2. Luminous Lower Aurora Wave Horizon
    const wCols = isMobile() ? 18 : 34;
    const wRows = isMobile() ? 10 : 16;
    const waveCount = wCols * wRows;
    const wavePos = new Float32Array(waveCount * 3);
    const waveCol = new Float32Array(waveCount * 3);

    let wIdx = 0;
    for (let ix = 0; ix < wCols; ix++) {
      for (let iz = 0; iz < wRows; iz++) {
        wavePos[wIdx * 3] = (ix - wCols / 2) * 0.92;
        wavePos[wIdx * 3 + 1] = -4.35;
        wavePos[wIdx * 3 + 2] = (iz - wRows / 2) * 0.92 - 4.0;
        waveCol[wIdx * 3] = 0;
        waveCol[wIdx * 3 + 1] = 0.85;
        waveCol[wIdx * 3 + 2] = 1;
        wIdx++;
      }
    }
    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePos, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(waveCol, 3));
    const waveFloor = new THREE.Points(
      waveGeo,
      new THREE.PointsMaterial({
        size: isMobile() ? 0.14 : 0.17,
        map: glowTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    scene.add(waveFloor);

    // 3. Crisp Luminous Starfield synced with Lenis velocity
    const starCount = isMobile() ? 90 : 210;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 34;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 24 - 4;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starField = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.15,
        map: glowTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    scene.add(starField);

    // Subtle Single Click Ripple
    const rippleMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending
    });
    const clickRipple = new THREE.Mesh(new THREE.RingGeometry(0.25, 0.3, 40), rippleMat);
    clickRipple.visible = false;
    scene.add(clickRipple);
    let rippleAge = 1;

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
          scrub: 1.2
        }
      });
    }

    let tmx = 0;
    let tmy = 0;
    let mx = 0;
    let my = 0;
    const tmpRay = new THREE.Vector3();

    function onMove(e) {
      tmx = (e.clientX / window.innerWidth - 0.5) * 2;
      tmy = (e.clientY / window.innerHeight - 0.5) * 2;
    }
    window.addEventListener('pointermove', onMove, { passive: true });

    function onPointerDown(e) {
      if (REDUCED_MOTION) return;
      tmpRay.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1, 0.5);
      tmpRay.unproject(camera);
      const dir = tmpRay.sub(camera.position).normalize();
      const dist = (2.2 - camera.position.z) / dir.z;
      clickRipple.position.copy(camera.position.clone().add(dir.multiplyScalar(dist)));
      clickRipple.scale.setScalar(0.4);
      clickRipple.visible = true;
      rippleAge = 0;
    }
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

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
    const tmpMix = new THREE.Color();
    let rafId = 0;
    let smoothSignedVel = 0;
    let smoothAbsVel = 0;

    function animate() {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const stage = Math.max(0, Math.min(5, stageState.value));
      const idxA = Math.floor(stage);
      const idxB = Math.min(5, idxA + 1);
      const blend = stage - idxA;

      mx += (tmx - mx) * 0.045;
      my += (tmy - my) * 0.045;

      const rawVel = typeof getLenisVelocity === 'function' ? getLenisVelocity() : 0;
      const clampedVel = Math.max(-28, Math.min(28, rawVel));
      smoothSignedVel += (clampedVel * 0.02 - smoothSignedVel) * 0.08;
      smoothAbsVel += (Math.min(0.8, Math.abs(clampedVel) * 0.025) - smoothAbsVel) * 0.08;

      if (!REDUCED_MOTION) {
        tmpColA.copy(palettes[idxA][0]).lerp(palettes[idxB][0], blend);
        tmpColB.copy(palettes[idxA][1]).lerp(palettes[idxB][1], blend);

        outerWireMat.color.copy(tmpColA);
        ringMat.color.copy(tmpColB);
        ringMatB.color.copy(tmpColA);
        synapseMat.color.copy(tmpColA);

        camera.position.x = mx * 0.45;
        camera.position.y = 0.2 - my * 0.3;
        camera.lookAt(0, -0.2, -1.5);

        // Keep vivid glow everywhere without overwhelming foreground cards
        const isHero = stage < 0.7;
        const opacityScale = isHero ? 1 : 0.85;
        morphMat.opacity = 0.98 * opacityScale;
        synapseMat.opacity = 0.28 * opacityScale;
        outerWireMat.opacity = 0.26 * opacityScale;

        const isDesktop = window.innerWidth >= 920;
        const targetX = isDesktop ? 2.95 * Math.cos(stage * Math.PI * 0.4) : 0;
        const targetY = (isDesktop ? 0.12 : -1.5) + Math.sin(t * 0.75) * 0.12;
        const targetZ = isDesktop ? -stage * 0.55 : -1.8;

        morphGroup.position.set(targetX, targetY, targetZ);
        morphGroup.scale.setScalar(isDesktop ? 1 : 0.7);
        morphGroup.rotation.y = t * 0.16 + mx * 0.38 + stage * 0.65 + smoothSignedVel * 0.25;
        morphGroup.rotation.x = Math.sin(t * 0.28) * 0.1 + my * 0.22;
        outerCage.rotation.z -= 0.003;
        orbitRing.rotation.z += 0.003;
        orbitRingB.rotation.z -= 0.0024;

        const pAttr = morphGeo.attributes.position;
        const cAttr = morphGeo.attributes.color;
        const posA = shapes[idxA];
        const posB = shapes[idxB];
        const colA = colors[idxA];
        const colB = colors[idxB];

        const warpExpand = 1 + smoothAbsVel * 0.12;
        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          const x = (posA[i3] + (posB[i3] - posA[i3]) * blend) * warpExpand;
          const y =
            posA[i3 + 1] +
            (posB[i3 + 1] - posA[i3 + 1]) * blend +
            Math.sin(t * 1.2 + i * 0.05) * 0.04;
          const z = (posA[i3 + 2] + (posB[i3 + 2] - posA[i3 + 2]) * blend) * warpExpand;

          pAttr.setXYZ(i, x, y, z);
          cAttr.setXYZ(
            i,
            colA[i3] + (colB[i3] - colA[i3]) * blend,
            colA[i3 + 1] + (colB[i3 + 1] - colA[i3 + 1]) * blend,
            colA[i3 + 2] + (colB[i3 + 2] - colA[i3 + 2]) * blend
          );
        }
        pAttr.needsUpdate = true;
        cAttr.needsUpdate = true;

        const sAttr = synapseGeo.attributes.position;
        for (let s = 0; s < synapsePairs.length; s++) {
          const aIdx = synapsePairs[s][0];
          const bIdx = synapsePairs[s][1];
          sAttr.setXYZ(s * 2, pAttr.getX(aIdx), pAttr.getY(aIdx), pAttr.getZ(aIdx));
          sAttr.setXYZ(s * 2 + 1, pAttr.getX(bIdx), pAttr.getY(bIdx), pAttr.getZ(bIdx));
        }
        sAttr.needsUpdate = true;

        // Calm Aurora Wave Floor
        const wfPos = waveGeo.attributes.position;
        const wfCol = waveGeo.attributes.color;
        let wk = 0;
        for (let ix = 0; ix < wCols; ix++) {
          tmpMix.copy(tmpColA).lerp(tmpColB, ix / wCols);
          for (let iz = 0; iz < wRows; iz++) {
            const wy =
              -4.35 +
              Math.sin((ix + t * 1.15) * 0.34) * 0.42 +
              Math.cos((iz + t * 0.95) * 0.36) * 0.36;
            wfPos.setY(wk, wy);
            wfCol.setXYZ(wk, tmpMix.r, tmpMix.g, tmpMix.b);
            wk++;
          }
        }
        wfPos.needsUpdate = true;
        wfCol.needsUpdate = true;
        waveFloor.rotation.y = mx * 0.05;

        // Gentle Lenis Star Drift
        const stPos = starGeo.attributes.position;
        const zStep = 0.014 + smoothSignedVel * 0.25;
        for (let i = 0; i < starCount; i++) {
          let z = stPos.getZ(i) + zStep;
          if (z > 8) z = -16;
          if (z < -16) z = 8;
          stPos.setZ(i, z);
        }
        stPos.needsUpdate = true;

        // Subtle Click Ripple
        if (rippleAge < 1) {
          rippleAge += 0.036;
          if (rippleAge >= 1) {
            clickRipple.visible = false;
          } else {
            clickRipple.scale.setScalar(0.4 + rippleAge * 4.2);
            rippleMat.opacity = (1 - rippleAge) * 0.34;
            rippleMat.color.copy(tmpColA);
            clickRipple.lookAt(camera.position);
          }
        }
      }

      renderer.render(scene, camera);
    }
    animate();

    return function disposeMorphScene() {
      cancelAnimationFrame(rafId);
      if (stInst) stInst.kill();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
      disposeSceneResources(scene, renderer);
    };
  }

  global.PortfolioModules = global.PortfolioModules || {};
  global.PortfolioModules.threeScene = { initMorphing3DUniverse };
})(window);
