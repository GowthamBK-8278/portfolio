import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function disposeSceneResources(scene, renderer) {
  scene.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      if (Array.isArray(obj.material)) {
        obj.material.forEach((mat) => mat.dispose());
      } else {
        obj.material.dispose();
      }
    }
  });
  renderer.dispose();
}

/**
 * Hero Interactive Neural-Network Sphere + Starfield
 */
export function initHeroNeuralSphere(canvas) {
  if (!canvas) return () => {};

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL unavailable for hero scene:', err);
    return () => {};
  }

  const isMobile = () => window.innerWidth < 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    48,
    (canvas.clientWidth || window.innerWidth) / (canvas.clientHeight || window.innerHeight),
    0.1,
    120
  );
  camera.position.set(0, 0, 12);

  // Violet & Electric Blue Lighting
  const ambient = new THREE.AmbientLight(0x1f2238, 1.4);
  const violetLight = new THREE.PointLight(0x7c5cfc, 3.2, 28);
  violetLight.position.set(6, 5, 6);
  const blueLight = new THREE.PointLight(0x00d4ff, 3.0, 28);
  blueLight.position.set(-4, -4, 5);
  scene.add(ambient, violetLight, blueLight);

  // Subtle Starfield
  const starCount = isMobile() ? 240 : 620;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  const cViolet = new THREE.Color(0x7c5cfc);
  const cBlue = new THREE.Color(0x00d4ff);
  const cWhite = new THREE.Color(0xffffff);

  for (let i = 0; i < starCount; i++) {
    const i3 = i * 3;
    starPos[i3] = (Math.random() - 0.5) * 34;
    starPos[i3 + 1] = (Math.random() - 0.5) * 20;
    starPos[i3 + 2] = -4 - Math.random() * 18;
    const pick = Math.random();
    const col = pick < 0.45 ? cWhite : pick < 0.75 ? cBlue : cViolet;
    starCol[i3] = col.r;
    starCol[i3 + 1] = col.g;
    starCol[i3 + 2] = col.b;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.06,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const starField = new THREE.Points(starGeo, starMat);
  scene.add(starField);

  // Neural Sphere Assembly
  const sphereGroup = new THREE.Group();
  scene.add(sphereGroup);

  const nodeCount = isMobile() ? 42 : 84;
  const radius = 2.65;
  const nodes = [];

  // Fibonacci Sphere Node Placement
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    nodes.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius));
  }

  // Node Points
  const nodePositions = new Float32Array(nodeCount * 3);
  const nodeColors = new Float32Array(nodeCount * 3);
  nodes.forEach((v, i) => {
    nodePositions[i * 3] = v.x;
    nodePositions[i * 3 + 1] = v.y;
    nodePositions[i * 3 + 2] = v.z;
    const col = i % 2 === 0 ? cBlue : cViolet;
    nodeColors[i * 3] = col.r;
    nodeColors[i * 3 + 1] = col.g;
    nodeColors[i * 3 + 2] = col.b;
  });

  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
  nodeGeo.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));
  const nodeMat = new THREE.PointsMaterial({
    size: 0.14,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const nodePoints = new THREE.Points(nodeGeo, nodeMat);
  sphereGroup.add(nodePoints);

  // Thin Connection Lines between neighboring nodes
  const linePositions = [];
  const lineColors = [];
  const maxLinkDist = isMobile() ? 1.45 : 1.28;

  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      const d = nodes[i].distanceTo(nodes[j]);
      if (d < maxLinkDist) {
        linePositions.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
        const colA = i % 2 === 0 ? cBlue : cViolet;
        const colB = j % 2 === 0 ? cBlue : cViolet;
        lineColors.push(colA.r, colA.g, colA.b, colB.r, colB.g, colB.b);
      }
    }
  }

  const linkGeo = new THREE.BufferGeometry();
  linkGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  linkGeo.setAttribute('color', new THREE.Float32BufferAttribute(lineColors, 3));
  const linkMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.36,
    blending: THREE.AdditiveBlending
  });
  const linkLines = new THREE.LineSegments(linkGeo, linkMat);
  sphereGroup.add(linkLines);

  // Inner Glowing Wireframe Core + Orbiting Particle Halo
  const coreGeo = new THREE.IcosahedronGeometry(1.35, 1);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x7c5cfc,
    wireframe: true,
    transparent: true,
    opacity: 0.25
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  sphereGroup.add(coreMesh);

  const haloCount = isMobile() ? 90 : 220;
  const haloPos = new Float32Array(haloCount * 3);
  for (let i = 0; i < haloCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const rad = 3.1 + Math.random() * 1.1;
    haloPos[i * 3] = Math.cos(a) * rad;
    haloPos[i * 3 + 1] = (Math.random() - 0.5) * 1.1;
    haloPos[i * 3 + 2] = Math.sin(a) * rad;
  }
  const haloGeo = new THREE.BufferGeometry();
  haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3));
  const haloMat = new THREE.PointsMaterial({
    color: 0x00d4ff,
    size: 0.055,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const haloRing = new THREE.Points(haloGeo, haloMat);
  haloRing.rotation.z = 0.25;
  sphereGroup.add(haloRing);

  // Positioning & Pointer State
  let targetMouseX = 0;
  let targetMouseY = 0;
  let mouseX = 0;
  let mouseY = 0;

  function onPointerMove(e) {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  function updatePlacement() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);

    if (w >= 960) {
      sphereGroup.position.set(2.9, 0.1, 0);
      sphereGroup.scale.setScalar(1);
    } else {
      sphereGroup.position.set(0, -1.7, -1.4);
      sphereGroup.scale.setScalar(0.76);
    }
  }
  updatePlacement();
  window.addEventListener('resize', updatePlacement);

  const clock = new THREE.Clock();
  let rafId = 0;
  let isVisible = true;

  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0].isIntersecting;
    },
    { threshold: 0.05 }
  );
  observer.observe(canvas);

  function animate() {
    rafId = requestAnimationFrame(animate);
    if (!isVisible) return;

    const elapsed = clock.getElapsedTime();
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    if (!REDUCED_MOTION) {
      sphereGroup.rotation.y = elapsed * 0.16 + mouseX * 0.55;
      sphereGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.12 + mouseY * 0.35;
      sphereGroup.position.y = (window.innerWidth >= 960 ? 0.1 : -1.7) + Math.sin(elapsed * 0.9) * 0.18;
      coreMesh.rotation.y -= 0.004;
      coreMesh.rotation.x += 0.003;
      haloRing.rotation.y -= 0.0035;
      starField.rotation.y = elapsed * 0.015 + mouseX * 0.06;
    }

    renderer.render(scene, camera);
  }
  animate();

  return function disposeHeroScene() {
    cancelAnimationFrame(rafId);
    observer.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', updatePlacement);
    disposeSceneResources(scene, renderer);
  };
}

/**
 * Separate AI & Data Science Layered Neural Network Visualization
 */
export function initNetworkVisualization(canvas) {
  if (!canvas) return () => {};

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL unavailable for network visualization:', err);
    return () => {};
  }

  const container = canvas.parentElement;
  const isMobile = () => window.innerWidth < 768;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
  camera.position.set(0, 0, 10.5);

  const networkGroup = new THREE.Group();
  scene.add(networkGroup);

  // Create 4 Neural Layers (Input -> Hidden 1 -> Hidden 2 -> Output)
  const layerCounts = isMobile() ? [4, 6, 5, 3] : [5, 8, 7, 4];
  const layerX = [-3.6, -1.2, 1.2, 3.6];
  const layerNodes = [];

  const nodeGeo = new THREE.SphereGeometry(0.11, 14, 14);
  const cViolet = new THREE.Color(0x7c5cfc);
  const cBlue = new THREE.Color(0x00d4ff);

  layerCounts.forEach((count, lIdx) => {
    const currentLayer = [];
    for (let i = 0; i < count; i++) {
      const y = (i - (count - 1) / 2) * 0.85;
      const z = Math.sin(i * 1.4 + lIdx) * 0.85;
      const pos = new THREE.Vector3(layerX[lIdx], y, z);
      const mat = new THREE.MeshBasicMaterial({
        color: lIdx % 2 === 0 ? 0x00d4ff : 0x7c5cfc
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      mesh.position.copy(pos);
      networkGroup.add(mesh);
      currentLayer.push(pos);
    }
    layerNodes.push(currentLayer);
  });

  // Connect adjacent layers and store edge pairs for animated data streams
  const edgePositions = [];
  const edgeColors = [];
  const edges = [];

  for (let l = 0; l < layerNodes.length - 1; l++) {
    layerNodes[l].forEach((fromPos) => {
      layerNodes[l + 1].forEach((toPos) => {
        edgePositions.push(fromPos.x, fromPos.y, fromPos.z, toPos.x, toPos.y, toPos.z);
        edgeColors.push(cViolet.r, cViolet.g, cViolet.b, cBlue.r, cBlue.g, cBlue.b);
        edges.push({ from: fromPos, to: toPos });
      });
    });
  }

  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
  edgeGeo.setAttribute('color', new THREE.Float32BufferAttribute(edgeColors, 3));
  const edgeMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.25,
    blending: THREE.AdditiveBlending
  });
  const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
  networkGroup.add(edgeLines);

  // Animated Data Stream Pulses traveling along neural edges
  const pulseCount = isMobile() ? 22 : 48;
  const pulsePositions = new Float32Array(pulseCount * 3);
  const pulseData = [];
  for (let i = 0; i < pulseCount; i++) {
    pulseData.push({
      edgeIndex: Math.floor(Math.random() * edges.length),
      t: Math.random(),
      speed: 0.008 + Math.random() * 0.012
    });
  }

  const pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
  const pulseMat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.14,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
  networkGroup.add(pulsePoints);

  // Ambient floating particles inside visualization
  const ambCount = isMobile() ? 60 : 140;
  const ambPos = new Float32Array(ambCount * 3);
  for (let i = 0; i < ambCount; i++) {
    ambPos[i * 3] = (Math.random() - 0.5) * 10;
    ambPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
    ambPos[i * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  const ambGeo = new THREE.BufferGeometry();
  ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
  const ambMat = new THREE.PointsMaterial({
    color: 0x00d4ff,
    size: 0.045,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const ambParticles = new THREE.Points(ambGeo, ambMat);
  networkGroup.add(ambParticles);

  let hoverX = 0;
  let hoverY = 0;
  let targetX = 0;
  let targetY = 0;

  function onMouseMove(e) {
    const rect = container.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }
  container.addEventListener('pointermove', onMouseMove, { passive: true });

  function resizeViz() {
    const w = container.clientWidth || 600;
    const h = container.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
  }
  resizeViz();
  window.addEventListener('resize', resizeViz);

  let rafId = 0;
  let visible = false;
  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting;
    },
    { threshold: 0.05 }
  );
  observer.observe(container);

  const tmpVec = new THREE.Vector3();
  const clock = new THREE.Clock();

  function animate() {
    rafId = requestAnimationFrame(animate);
    if (!visible) return;

    const elapsed = clock.getElapsedTime();
    hoverX += (targetX - hoverX) * 0.06;
    hoverY += (targetY - hoverY) * 0.06;

    if (!REDUCED_MOTION) {
      networkGroup.rotation.y = Math.sin(elapsed * 0.35) * 0.25 + hoverX * 0.45;
      networkGroup.rotation.x = Math.cos(elapsed * 0.28) * 0.1 + hoverY * 0.25;

      const attr = pulseGeo.getAttribute('position');
      for (let i = 0; i < pulseCount; i++) {
        const p = pulseData[i];
        p.t += p.speed;
        if (p.t >= 1) {
          p.t = 0;
          p.edgeIndex = Math.floor(Math.random() * edges.length);
        }
        const edge = edges[p.edgeIndex];
        tmpVec.lerpVectors(edge.from, edge.to, p.t);
        attr.setXYZ(i, tmpVec.x, tmpVec.y, tmpVec.z);
      }
      attr.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }
  animate();

  return function disposeVizScene() {
    cancelAnimationFrame(rafId);
    observer.disconnect();
    container.removeEventListener('pointermove', onMouseMove);
    window.removeEventListener('resize', resizeViz);
    disposeSceneResources(scene, renderer);
  };
}
