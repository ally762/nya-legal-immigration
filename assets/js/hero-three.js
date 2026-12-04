// Hero — drifting gold dust over the 4K video (Three.js)
import * as THREE from 'three';

export function init(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 12;

  const COUNT = innerWidth < 760 ? 280 : 760;
  const pos = new Float32Array(COUNT * 3);
  const seed = new Float32Array(COUNT);
  const size = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 30;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
    seed[i] = Math.random();
    size[i] = Math.random() < 0.06 ? 5 + Math.random() * 5 : 1.2 + Math.random() * 2.6;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uPR: { value: renderer.getPixelRatio() },
      uGold: { value: new THREE.Color('#e9cf98') },
      uRose: { value: new THREE.Color('#f3b8a0') },
      uIntro: { value: 0 },
    },
    vertexShader: /* glsl */`
      attribute float aSeed; attribute float aSize;
      uniform float uTime; uniform float uPR; uniform float uIntro;
      varying float vA; varying float vMix;
      void main(){
        vec3 p = position;
        p.y = mod(p.y + 9.0 + uTime * (0.10 + aSeed * 0.22), 18.0) - 9.0;
        p.x += sin(uTime * 0.25 + aSeed * 6.2831) * 0.6;
        p.z += cos(uTime * 0.2 + aSeed * 12.0) * 0.4;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * uPR * (14.0 / -mv.z);
        float tw = 0.5 + 0.5 * sin(uTime * (0.6 + aSeed * 1.8) + aSeed * 40.0);
        vA = (0.25 + 0.75 * tw) * smoothstep(-9.0, -5.5, p.y) * (1.0 - smoothstep(5.5, 9.0, p.y)) * uIntro;
        vMix = aSeed;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uGold; uniform vec3 uRose;
      varying float vA; varying float vMix;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = pow(smoothstep(0.5, 0.0, d), 1.8);
        vec3 c = mix(uGold, uRose, step(0.82, vMix));
        gl_FragColor = vec4(c, a * vA * 0.9);
      }`,
  });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  let mx = 0, my = 0, visible = true, t0 = performance.now();
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  addEventListener('resize', resize);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(canvas);

  const tick = (now) => {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) return;
    const t = (now - t0) / 1000;
    mat.uniforms.uTime.value = t;
    if (document.body.classList.contains('is-ready')) mat.uniforms.uIntro.value = Math.min(1, mat.uniforms.uIntro.value + 0.012);
    points.rotation.y += (mx * 0.25 - points.rotation.y) * 0.03;
    points.rotation.x += (my * 0.15 - points.rotation.x) * 0.03;
    renderer.render(scene, camera);
  };
  requestAnimationFrame(tick);
}
