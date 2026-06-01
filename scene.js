/* ============================================
   ZORA HYPERZEN — Three.js 3D WebGL Scene
   Premium Matte Black Spheres + Responsive Positions
   ============================================ */

(function () {
  'use strict';

  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || !window.THREE) return;

  const heroSection = document.getElementById('hero');
  const heroRect = heroSection.getBoundingClientRect();

  // --- Scene Setup ---
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    55,
    heroRect.width / heroRect.height,
    0.1,
    200
  );
  camera.position.set(0, 0, 30);

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(heroRect.width, heroRect.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  // --- Lighting (Soft, beautiful setup matching reference image) ---
  // High-quality key light from the top-left produces perfect diffuse highlights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
  scene.add(ambientLight);

  const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x223355, 0.4);
  scene.add(hemisphereLight);

  // Key light (top-left, matching reference image shading)
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
  keyLight.position.set(-20, 20, 15);
  scene.add(keyLight);

  // Fill light (bottom-right, very soft)
  const fillLight = new THREE.DirectionalLight(0xd9e8ff, 0.6);
  fillLight.position.set(20, -15, 10);
  scene.add(fillLight);

  // Rim light (behind, soft highlight on edges)
  const rimLight = new THREE.DirectionalLight(0xffffff, 0.3);
  rimLight.position.set(0, 5, -15);
  scene.add(rimLight);

  // --- Materials ---
  // Premium, ultra-elegant cream/ivory ceramic materials for a plaster aesthetic
  const matteMat = new THREE.MeshStandardMaterial({
    color: 0xf5ebd3,      // Classic luxurious warm cream
    roughness: 0.80,      // Soft matte plaster/ceramic finish
    metalness: 0.0,       // Pure non-metallic
  });

  const matteMat2 = new THREE.MeshStandardMaterial({
    color: 0xf2edd9,      // Slightly warmer ivory cream
    roughness: 0.82,
    metalness: 0.0,
  });

  const matteMat3 = new THREE.MeshStandardMaterial({
    color: 0xfaf6ee,      // Lighter clean soft cream-white
    roughness: 0.78,
    metalness: 0.0,
  });

  // --- Create Spheres ---
  const spheres = [];

  function createSphere(radius, position, material, floatConfig) {
    const geo = new THREE.SphereGeometry(radius, 64, 64);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(position.x, position.y, position.z);
    mesh.userData = {
      baseRadius: radius,
      radius: radius,
      originalPos: { ...position },
      floatAmplitude: floatConfig.amplitude || 0.5,
      floatSpeed: floatConfig.speed || 0.5,
      floatOffset: floatConfig.offset || 0,
      rotationSpeed: floatConfig.rotationSpeed || 0,
      mouseInfluence: floatConfig.mouseInfluence || 1.0,
    };
    scene.add(mesh);
    spheres.push(mesh);
    return mesh;
  }

  // LEFT sphere — far left edge, won't cover center text. Slightly higher up.
  // Base radius: 4.5 (matches small-medium size in reference)
  createSphere(4.5, { x: -16, y: 3.5, z: 0 }, matteMat, {
    amplitude: 2.2, speed: 0.3, offset: 0, rotationSpeed: 0.0008, mouseInfluence: 0.5
  });

  // RIGHT sphere — far right edge, won't cover center text. Slightly lower down.
  // Base radius: 8.5 (matches large size in reference!)
  createSphere(8.5, { x: 17, y: -1.5, z: 0 }, matteMat2, {
    amplitude: 1.8, speed: 0.25, offset: Math.PI * 0.6, rotationSpeed: 0.001, mouseInfluence: 0.45
  });

  // Small accent spheres
  createSphere(0.8, { x: -6, y: 9, z: -6 }, matteMat3, {
    amplitude: 1.5, speed: 0.5, offset: Math.PI / 3, rotationSpeed: 0.003, mouseInfluence: 0.4
  });

  createSphere(0.6, { x: 9, y: 7, z: -8 }, matteMat, {
    amplitude: 1.2, speed: 0.6, offset: Math.PI, rotationSpeed: 0.004, mouseInfluence: 0.3
  });

  createSphere(0.4, { x: -9, y: -6, z: -5 }, matteMat3, {
    amplitude: 1.0, speed: 0.7, offset: 2.5, rotationSpeed: 0.005, mouseInfluence: 0.3
  });

  // --- Responsive Position Logic ---
  // Calculates perfect edge alignment for spheres on all screen aspect ratios
  function updateResponsivePositions() {
    const aspect = camera.aspect;
    const vFOV = (camera.fov * Math.PI) / 180;
    const isMobile = window.innerWidth <= 768;

    spheres.forEach((sphere, index) => {
      const d = sphere.userData;
      
      // Dynamic mobile scaling
      let targetRadius = d.baseRadius;
      if (isMobile) {
        if (index === 0) targetRadius = d.baseRadius * 0.55;
        else if (index === 1) targetRadius = d.baseRadius * 0.52;
        else targetRadius = d.baseRadius * 0.5;
      }

      const scaleFactor = targetRadius / d.baseRadius;
      sphere.scale.set(scaleFactor, scaleFactor, scaleFactor);
      d.radius = targetRadius;

      if (index === 0) {
        // Left sphere
        const distance = camera.position.z - d.originalPos.z;
        const halfHeight = Math.tan(vFOV / 2) * distance;
        const halfWidth = halfHeight * aspect;
        
        // Position on left edge with 65% of sphere visible in viewport
        d.originalPos.x = -halfWidth + d.radius * (isMobile ? 0.25 : 0.45);
        d.originalPos.y = isMobile ? 4.5 : 3.5;
      } else if (index === 1) {
        // Right sphere
        const distance = camera.position.z - d.originalPos.z;
        const halfHeight = Math.tan(vFOV / 2) * distance;
        const halfWidth = halfHeight * aspect;
        
        // Position on right edge with 65% of sphere visible in viewport
        d.originalPos.x = halfWidth - d.radius * (isMobile ? 0.3 : 0.48);
        d.originalPos.y = isMobile ? -3.5 : -1.5;
      } else if (index === 2) {
        d.originalPos.x = isMobile ? -halfWidth * 0.4 : -6;
        d.originalPos.y = isMobile ? 6 : 9;
      } else if (index === 3) {
        d.originalPos.x = isMobile ? halfWidth * 0.5 : 9;
        d.originalPos.y = isMobile ? 4 : 7;
      } else if (index === 4) {
        d.originalPos.x = isMobile ? -halfWidth * 0.5 : -9;
        d.originalPos.y = isMobile ? -4 : -6;
      }
    });
  }

  // Initial call
  updateResponsivePositions();

  // --- Orbital Curve Lines ---
  const orbitLines = [];

  function createOrbitalLine(points, color, opacity) {
    const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5);
    const curvePoints = curve.getPoints(150);
    const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);
    const material = new THREE.LineBasicMaterial({
      color: color,
      transparent: true,
      opacity: opacity,
    });
    const line = new THREE.Line(geometry, material);
    scene.add(line);
    orbitLines.push({ mesh: line, curve: curve });
    return line;
  }

  // Sweeping curves arcing between left and right spheres
  createOrbitalLine(
    [
      new THREE.Vector3(-18, 5, 0),
      new THREE.Vector3(-8, 10, 6),
      new THREE.Vector3(0, 3, 8),
      new THREE.Vector3(8, -2, 5),
      new THREE.Vector3(18, 6, 1),
    ],
    0xffffff, 0.15
  );

  createOrbitalLine(
    [
      new THREE.Vector3(-16, -2, 1),
      new THREE.Vector3(-5, 4, 7),
      new THREE.Vector3(5, 10, 4),
      new THREE.Vector3(12, 2, 0),
      new THREE.Vector3(20, 8, -2),
    ],
    0xffffff, 0.1
  );

  createOrbitalLine(
    [
      new THREE.Vector3(-20, 2, 3),
      new THREE.Vector3(-4, -5, 8),
      new THREE.Vector3(8, 1, 6),
      new THREE.Vector3(16, 8, 2),
      new THREE.Vector3(22, 0, -1),
    ],
    0x88aaff, 0.07
  );

  // Elliptical orbit ring
  const ellipsePoints = [];
  for (let i = 0; i <= 200; i++) {
    const t = (i / 200) * Math.PI * 2;
    ellipsePoints.push(new THREE.Vector3(
      Math.cos(t) * 16,
      Math.sin(t) * 7 + 1,
      Math.sin(t * 0.5) * 4 - 2
    ));
  }
  const ellipseGeo = new THREE.BufferGeometry().setFromPoints(ellipsePoints);
  const ellipseMat = new THREE.LineBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.05,
  });
  const ellipse = new THREE.Line(ellipseGeo, ellipseMat);
  scene.add(ellipse);

  // --- Small orbiting particles along curves ---
  const orbitParticles = [];

  function createOrbitParticle(curve, speed, size) {
    const geo = new THREE.SphereGeometry(size, 16, 16);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.5,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);
    orbitParticles.push({ mesh, curve, speed, t: Math.random() });
    return mesh;
  }

  if (orbitLines.length > 0) {
    createOrbitParticle(orbitLines[0].curve, 0.035, 0.1);
    createOrbitParticle(orbitLines[1].curve, 0.028, 0.08);
  }

  // --- Mouse Tracking ---
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

  window.addEventListener('mousemove', (e) => {
    mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // --- Animation Loop ---
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    // Smooth mouse follow
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    // Camera subtle movement from mouse
    camera.position.x = mouse.x * 2.0;
    camera.position.y = mouse.y * 1.2;
    camera.lookAt(0, 0, 0);

    // Animate spheres — floating up/down + mouse parallax
    spheres.forEach((sphere) => {
      const d = sphere.userData;

      // Float bobbing
      const floatY = Math.sin(elapsed * d.floatSpeed + d.floatOffset) * d.floatAmplitude;
      sphere.position.y = d.originalPos.y + floatY;

      // Mouse parallax on spheres
      sphere.position.x = d.originalPos.x + mouse.x * d.mouseInfluence * 1.5;

      // Subtle rotation
      if (d.rotationSpeed) {
        sphere.rotation.y += d.rotationSpeed;
        sphere.rotation.x += d.rotationSpeed * 0.5;
      }
    });

    // Animate ellipse ring
    ellipse.rotation.z = elapsed * 0.015;
    ellipse.rotation.x = Math.sin(elapsed * 0.08) * 0.05;

    // Animate orbit particles
    orbitParticles.forEach((p) => {
      p.t = (p.t + p.speed * 0.01) % 1;
      const pos = p.curve.getPointAt(p.t);
      p.mesh.position.copy(pos);
      p.mesh.material.opacity = 0.3 + Math.sin(elapsed * 3 + p.t * 10) * 0.3;
    });

    renderer.render(scene, camera);
  }

  animate();

  // --- Handle Resize ---
  window.addEventListener('resize', () => {
    const rect = heroSection.getBoundingClientRect();
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
    renderer.setSize(rect.width, rect.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Recalculate positions based on new aspect ratio
    updateResponsivePositions();
  });

})();
