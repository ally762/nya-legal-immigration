// Global reach — dotted Three.js globe with client journeys arcing to Toronto
import * as THREE from 'three';

const TORONTO = [43.65, -79.38];
const ORIGINS = [
  ['India', 28.6, 77.2], ['Pakistan', 33.7, 73.0], ['Philippines', 14.6, 121.0], ['Nigeria', 9.07, 7.4],
  ['China', 39.9, 116.4], ['Iran', 35.7, 51.4], ['Brazil', -15.8, -47.9], ['Mexico', 19.4, -99.1],
  ['United Kingdom', 51.5, -0.13], ['South Korea', 37.6, 127.0], ['Bangladesh', 23.8, 90.4], ['UAE', 25.2, 55.3],
  ['Ukraine', 50.45, 30.5], ['Jamaica', 18.0, -76.8], ['Colombia', 4.7, -74.1], ['Egypt', 30.0, 31.2],
  ['Vietnam', 21.0, 105.8], ['Kenya', -1.3, 36.8], ['Türkiye', 39.9, 32.9], ['Sri Lanka', 6.9, 79.9],
  ['Ghana', 5.6, -0.19], ['France', 48.9, 2.35], ['Afghanistan', 34.5, 69.2], ['Nepal', 27.7, 85.3],
  ['Morocco', 34.0, -6.8], ['Peru', -12.0, -77.0], ['Ethiopia', 9.0, 38.7], ['Syria', 33.5, 36.3],
];
const R = 1;

const ll2v = (lat, lon, r = R) => {
  const phi = (90 - lat) * Math.PI / 180;
  const th = (lon + 180) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
};

async function landMask() {
  const W = 1024, H = 512;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  try {
    const [{ feature }, topo] = await Promise.all([
      import('https://cdn.jsdelivr.net/npm/topojson-client@3/+esm'),
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json').then((r) => r.json()),
    ]);
    const land = feature(topo, topo.objects.land);
    ctx.fillStyle = '#fff';
    const ring = (coords) => {
      coords.forEach(([lon, lat], i) => {
        const x = (lon + 180) / 360 * W, y = (90 - lat) / 180 * H;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      });
      ctx.closePath();
    };
    const geoms = land.type === 'FeatureCollection' ? land.features.map((f) => f.geometry) : [land.geometry];
    geoms.forEach((g) => {
      const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
      polys.forEach((poly) => { ctx.beginPath(); poly.forEach(ring); ctx.fill('evenodd'); });
    });
    const data = ctx.getImageData(0, 0, W, H).data;
    return (lat, lon) => {
      const x = Math.min(W - 1, Math.floor((lon + 180) / 360 * W));
      const y = Math.min(H - 1, Math.floor((90 - lat) / 180 * H));
      return data[(y * W + x) * 4] > 128;
    };
  } catch (e) {
    return null;
  }
}

export async function init(canvas, labelEl) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 4.6);

  const world = new THREE.Group();
  world.rotation.set(0.42, -0.55, 0);
  scene.add(world);

  // Core sphere (occludes back dots) + rim glow
  world.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.995, 64, 64), new THREE.MeshBasicMaterial({ color: 0x14060a })));
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.14, 64, 64),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uC: { value: new THREE.Color('#c8a46b') } },
      vertexShader: 'varying vec3 vN; varying vec3 vP; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.); vP = mv.xyz; gl_Position = projectionMatrix*mv; }',
      fragmentShader: 'uniform vec3 uC; varying vec3 vN; varying vec3 vP; void main(){ float d = -dot(vN, normalize(-vP)); float a = pow(clamp(d / 0.55, 0., 1.), 3.0) * 0.55; gl_FragColor = vec4(uC, a); }',
    }),
  );
  scene.add(glow);

  // Dots
  const isLand = await landMask();
  const N = innerWidth < 760 ? 14000 : 26000;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const pts = [], bright = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const th = golden * i;
    const x = Math.cos(th) * rad, z = Math.sin(th) * rad;
    const lat = Math.asin(y) * 180 / Math.PI;
    const lon = Math.atan2(z, -x) * 180 / Math.PI - 180;
    const lonN = ((lon + 540) % 360) - 180;
    const land = isLand ? isLand(lat, lonN) : true;
    if (!land && (isLand ? Math.random() > 0.04 : true)) continue;
    const v = ll2v(lat, lonN, R * 1.001);
    pts.push(v.x, v.y, v.z);
    bright.push(land ? 0.55 + Math.random() * 0.45 : 0.18);
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  dg.setAttribute('aB', new THREE.Float32BufferAttribute(bright, 1));
  const dotMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uPR: { value: renderer.getPixelRatio() }, uC: { value: new THREE.Color('#d9bb85') } },
    vertexShader: 'attribute float aB; uniform float uPR; varying float vB; void main(){ vB = aB; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = 2.1 * uPR * (4.4 / -mv.z); }',
    fragmentShader: 'uniform vec3 uC; varying float vB; void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard; gl_FragColor = vec4(uC, vB * smoothstep(.5,.2,d)); }',
  });
  world.add(new THREE.Points(dg, dotMat));

  // Arcs
  const end = ll2v(...TORONTO);
  const arcMats = [];
  ORIGINS.forEach(([, lat, lon], i) => {
    const start = ll2v(lat, lon);
    const dist = start.distanceTo(end);
    const lift = R + dist * 0.42;
    const c1 = start.clone().lerp(end, 0.25).normalize().multiplyScalar(lift);
    const c2 = start.clone().lerp(end, 0.75).normalize().multiplyScalar(lift);
    const curve = new THREE.CubicBezierCurve3(start, c1, c2, end);
    const P = curve.getPoints(90);
    const g = new THREE.BufferGeometry().setFromPoints(P);
    g.setAttribute('aT', new THREE.Float32BufferAttribute(P.map((_, k) => k / (P.length - 1)), 1));
    const m = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uT: { value: 0 }, uOff: { value: i / ORIGINS.length }, uSpd: { value: 0.11 + (i % 5) * 0.018 }, uC: { value: new THREE.Color(i % 3 ? '#e4c690' : '#e7737f') } },
      vertexShader: 'attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'uniform float uT; uniform float uOff; uniform float uSpd; uniform vec3 uC; varying float vT; void main(){ float h = fract(uT*uSpd + uOff) * 1.6; float tail = smoothstep(h-.35, h, vT) * step(vT, h); gl_FragColor = vec4(uC, .16 + tail * .95); }',
    });
    arcMats.push(m);
    world.add(new THREE.Line(g, m));
    // origin marker
    const dot = new THREE.Mesh(new THREE.CircleGeometry(0.012, 16), new THREE.MeshBasicMaterial({ color: 0xf1dfb6, transparent: true, opacity: 0.9 }));
    dot.position.copy(ll2v(lat, lon, R * 1.003));
    dot.lookAt(dot.position.clone().multiplyScalar(2));
    world.add(dot);
  });

  // Toronto marker + pulse rings
  const tor = new THREE.Group();
  tor.position.copy(ll2v(...TORONTO, R * 1.004));
  tor.lookAt(tor.position.clone().multiplyScalar(2));
  world.add(tor);
  tor.add(new THREE.Mesh(new THREE.CircleGeometry(0.022, 24), new THREE.MeshBasicMaterial({ color: 0xffffff })));
  const rings = [0, 1, 2].map((k) => {
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.036, 48), new THREE.MeshBasicMaterial({ color: 0xc8a46b, transparent: true, side: THREE.DoubleSide }));
    ring.userData.k = k;
    tor.add(ring);
    return ring;
  });

  // Interaction
  let dragging = false, px = 0, py = 0, vx = 0, vy = 0, visible = true;
  canvas.addEventListener('pointerdown', (e) => { dragging = true; px = e.clientX; py = e.clientY; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    vx = (e.clientX - px) * 0.005; vy = (e.clientY - py) * 0.003;
    px = e.clientX; py = e.clientY;
    world.rotation.y += vx;
    world.rotation.x = Math.max(-0.2, Math.min(0.9, world.rotation.x + vy));
  });
  const up = () => { dragging = false; canvas.style.cursor = ''; };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  addEventListener('resize', resize);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(canvas);

  const tmp = new THREE.Vector3();
  const camDir = new THREE.Vector3();
  const t0 = performance.now();
  canvas.closest('.reach__globe')?.classList.add('is-live');
  const tick = (now) => {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const t = (now - t0) / 1000;
    if (!dragging) {
      vx *= 0.95; vy *= 0.95;
      world.rotation.y += 0.0012 + vx;
    }
    arcMats.forEach((m) => { m.uniforms.uT.value = t; });
    rings.forEach((r) => {
      const p = ((t * 0.6 + r.userData.k / 3) % 1);
      r.scale.setScalar(1 + p * 3.2);
      r.material.opacity = (1 - p) * 0.9;
    });
    renderer.render(scene, camera);

    if (labelEl) {
      tor.getWorldPosition(tmp);
      camDir.copy(camera.position).sub(tmp).normalize();
      const facing = tmp.clone().normalize().dot(camDir) > 0.15;
      tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * canvas.clientWidth;
      const y = (-tmp.y * 0.5 + 0.5) * canvas.clientHeight;
      labelEl.style.transform = `translate(${x}px, ${y}px)`;
      labelEl.classList.toggle('is-on', facing);
    }
  };
  requestAnimationFrame(tick);
}
