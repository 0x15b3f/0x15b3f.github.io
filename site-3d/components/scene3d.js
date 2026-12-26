import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TECH } from './tech-icons.js';

const BG = 0x05040a;
const BG_LIGHT = 0xeae4ff;

export function initScene(canvas, opts = {}) {
  const { shot = 'hero', rtl = false, reduced = false, theme = 'dark' } = opts;
  const LIGHT = theme === 'light';
  const SIDE = rtl ? -1 : 1;
  let seed = 20260126;
  const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  RectAreaLightUniformsLib.init();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = LIGHT ? 1.02 : 0.86;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(LIGHT ? BG_LIGHT : BG, LIGHT ? 0.07 : 0.085);

  const backdrop = (() => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 512);
    if (LIGHT) { g.addColorStop(0, '#f8f6ff'); g.addColorStop(0.5, '#f0ebff'); g.addColorStop(1, '#e6dfff'); }
    else { g.addColorStop(0, '#08070f'); g.addColorStop(0.5, '#050409'); g.addColorStop(1, '#030207'); }
    x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
    const r = x.createRadialGradient(690, 170, 0, 690, 170, 380);
    if (LIGHT) { r.addColorStop(0, 'rgba(114,87,255,0.16)'); r.addColorStop(0.5, 'rgba(114,87,255,0.05)'); r.addColorStop(1, 'rgba(255,255,255,0)'); }
    else { r.addColorStop(0, 'rgba(114,87,255,0.11)'); r.addColorStop(0.5, 'rgba(80,55,190,0.03)'); r.addColorStop(1, 'rgba(0,0,0,0)'); }
    x.fillStyle = r; x.fillRect(0, 0, 1024, 512);
    const t = new THREE.CanvasTexture(c);
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  scene.background = backdrop;

  const pmrem = new THREE.PMREMGenerator(renderer);
  {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
    const x = c.getContext('2d');
    x.fillStyle = LIGHT ? '#f2eeff' : '#08070f'; x.fillRect(0, 0, 1024, 512);
    const r = x.createRadialGradient(700, 140, 0, 700, 140, 380);
    r.addColorStop(0, LIGHT ? 'rgba(120,92,240,0.62)' : 'rgba(140,112,255,0.55)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = r; x.fillRect(0, 0, 1024, 512);
    x.fillStyle = 'rgba(255,255,255,0.95)'; x.fillRect(150, 60, 240, 18);
    x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(500, 30, 130, 10);
    x.fillStyle = 'rgba(160,140,255,0.30)'; x.fillRect(40, 320, 180, 70);
    const t = new THREE.CanvasTexture(c);
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.colorSpace = THREE.SRGBColorSpace;
    scene.environment = pmrem.fromEquirectangular(t).texture;
  }
  scene.environmentIntensity = LIGHT ? 0.42 : 0.30;

  scene.add(new THREE.HemisphereLight(LIGHT ? 0xffffff : 0x241c46, LIGHT ? 0xd9cfff : 0x030207, LIGHT ? 0.9 : 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 0.55);
  key.position.set(-3.5, 5.0, 4.2);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.left = -4; key.shadow.camera.right = 4;
  key.shadow.camera.top = 4; key.shadow.camera.bottom = -4;
  key.shadow.camera.near = 0.5; key.shadow.camera.far = 20;
  key.shadow.bias = -0.0009; key.shadow.radius = 3;
  scene.add(key);
  const keyNear = new THREE.PointLight(0xffffff, 34, 7, 2); keyNear.position.set(-0.55, 1.75, 1.5); scene.add(keyNear);
  const keyNear2 = new THREE.PointLight(0xcfc2ff, 3, 7, 2); keyNear2.position.set(2.6, 0.6, 2.0); scene.add(keyNear2);
  const rim = new THREE.DirectionalLight(0x8b6dff, 4.2); rim.position.set(3.2, 1.0, -3.6); scene.add(rim);
  const rim2 = new THREE.PointLight(0x7257ff, 18, 8, 2); rim2.position.set(2.9, -0.4, -1.6); scene.add(rim2);
  const fill = new THREE.PointLight(0x9d86ff, 8, 10, 2); fill.position.set(-2.4, -1.4, 2.6); scene.add(fill);
  const softbox = new THREE.RectAreaLight(0xffffff, 1.6, 3.0, 2.0); softbox.position.set(-2.2, 2.4, 2.6); softbox.lookAt(1.2, 0.3, 0); scene.add(softbox);
  const softbox2 = new THREE.RectAreaLight(0x8f74ff, 2.4, 2.0, 2.6); softbox2.position.set(3.4, 0.6, 1.6); softbox2.lookAt(1.2, 0.2, 0); scene.add(softbox2);

  const camera = new THREE.PerspectiveCamera(31, 1, 0.1, 100);
  camera.position.set(0, 0.34, 5.6); camera.lookAt(0, 0.05, 0);

  const S = 1 / 120, CX = 120, CY = 120;
  const px = (x) => (x - CX) * S;
  const py = (y) => (CY - y) * S;

  function markShapes() {
    const bar = new THREE.Shape();
    const x0 = px(42), y1 = py(56), w = 156 * S, h = 26 * S, r = 13 * S;
    bar.moveTo(x0 + r, y1); bar.lineTo(x0 + w - r, y1);
    bar.absarc(x0 + w - r, y1 - r, r, Math.PI / 2, 0, true);
    bar.lineTo(x0 + w, y1 - h + r);
    bar.absarc(x0 + w - r, y1 - h + r, r, 0, -Math.PI / 2, true);
    bar.lineTo(x0 + r, y1 - h);
    bar.absarc(x0 + r, y1 - h + r, r, -Math.PI / 2, -Math.PI, true);
    bar.lineTo(x0, y1 - r);
    bar.absarc(x0 + r, y1 - r, r, Math.PI, Math.PI / 2, true);
    const eye = new THREE.Shape();
    eye.moveTo(px(26), py(120));
    eye.bezierCurveTo(px(70), py(78), px(170), py(78), px(214), py(120));
    eye.bezierCurveTo(px(170), py(144), px(70), py(144), px(26), py(120));
    const hole = new THREE.Path();
    hole.absarc(px(118), py(110), 20 * S, 0, Math.PI * 2, true);
    eye.holes.push(hole);
    const tail = new THREE.Shape();
    tail.moveTo(px(186), py(126));
    tail.bezierCurveTo(px(186), py(158), px(172), py(186), px(146), py(202));
    tail.lineTo(px(124), py(202));
    tail.bezierCurveTo(px(152), py(186), px(164), py(158), px(164), py(126));
    tail.closePath();
    return [bar, eye, tail];
  }

  function buildMark() {
    const g = new THREE.Group();
    const shapes = markShapes();
    const SLICES = 20, SLICE_T = 0.009, GAP = 0.017;
    const baseGeo = new THREE.ExtrudeGeometry(shapes, { depth: SLICE_T, bevelEnabled: false, curveSegments: 56 });
    for (let i = 0; i < SLICES; i++) {
      const f = i / (SLICES - 1);
      const col = LIGHT
        ? new THREE.Color().setRGB(0.30 + f * 0.16, 0.20 + f * 0.14, 0.72 + f * 0.16)
        : new THREE.Color().setRGB(1.0 - f * 0.30, 0.97 - f * 0.36, 1.0 - f * 0.04);
      const mat = new THREE.MeshPhysicalMaterial({
        color: col, metalness: 0.12 + f * 0.10, roughness: 0.30 + f * 0.10,
        clearcoat: 1 - f * 0.6, clearcoatRoughness: 0.08, envMapIntensity: 1.0 - f * 0.35,
        transparent: i > 0, opacity: i === 0 ? 1 : (1 - f * 0.25)
      });
      const m = new THREE.Mesh(baseGeo, mat);
      m.position.z = -i * (SLICE_T + GAP);
      m.castShadow = true; m.receiveShadow = true;
      g.add(m);
    }
    return g;
  }

  function glowTexture() {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(170,146,255,0.9)'); g.addColorStop(0.3, 'rgba(120,92,240,0.30)'); g.addColorStop(1, 'rgba(80,50,200,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const GLOW = glowTexture();

  function addFloor(y, strength = 0.05) {
    const geo = new THREE.PlaneGeometry(60, 60);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uColor: { value: new THREE.Color(0x7b62ff) }, uS: { value: strength } },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `varying vec2 vUv; uniform vec3 uColor; uniform float uS;
        float gridLine(vec2 uv, float n){ vec2 g = abs(fract(uv*n - 0.5) - 0.5) / fwidth(uv*n); float l = min(g.x, g.y); return 1.0 - min(l, 1.0); }
        void main(){ vec2 p=(vUv-0.5)*2.0; float d=length(p);
          float fade=smoothstep(0.95,0.03,d);
          float g=gridLine(vUv,40.0)*0.25+gridLine(vUv,10.0)*0.75;
          gl_FragColor=vec4(uColor, g*fade*uS); }`
    });
    const m = new THREE.Mesh(geo, mat);
    m.rotation.x = -Math.PI / 2; m.position.y = y; scene.add(m);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.ShadowMaterial({ color: 0x000000, opacity: LIGHT ? 0.14 : 0.55 }));
    sh.rotation.x = -Math.PI / 2; sh.position.y = y + 0.002; sh.receiveShadow = true; scene.add(sh);
  }

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  function buildHero() {
    const FLOOR = -1.05;
    addFloor(FLOOR, 0.05);
    const stage = new THREE.Group(); scene.add(stage);
    const poolMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uOpacity: { value: LIGHT ? 0.10 : 0.20 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `varying vec2 vUv; uniform float uOpacity;
        void main(){ vec2 p=(vUv-0.5)*2.0; float d=length(p);
          float a=pow(smoothstep(1.0,0.0,d),2.6);
          vec3 col=mix(vec3(0.28,0.20,0.78),vec3(0.05,0.03,0.14),smoothstep(0.0,0.9,d));
          gl_FragColor=vec4(col,a*uOpacity); }`
    });
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.4), poolMat);
    pool.position.set(1.05 * SIDE, 0.30, -2.9); stage.add(pool);

    // ---- portrait plate: the anchor of the hero
    const pW = 0.62, pH = 0.78;
    const pTex = roundedImageTexture('https://0x15b3f.vercel.app/assets/ismail-800.webp', { w: 720, h: 900, radius: 14, duotone: true, fade: true });
    const portrait = new THREE.Group();
    const pFace = new THREE.Mesh(new THREE.PlaneGeometry(pW, pH), new THREE.MeshBasicMaterial({ map: pTex, color: LIGHT ? 0x8f86ad : 0xa9a2c0, toneMapped: false, transparent: true }));
    const pGlass = new THREE.Mesh(new RoundedBoxGeometry(pW + 0.07, pH + 0.07, 0.05, 4, 0.02), new THREE.MeshPhysicalMaterial({
      color: LIGHT ? 0x8f74ff : 0xbfb4ff, metalness: 0, roughness: 0.05, transparent: true, opacity: LIGHT ? 0.12 : 0.16,
      clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: LIGHT ? 1.6 : 1.2, side: THREE.DoubleSide
    }));
    pGlass.position.z = -0.03; pGlass.castShadow = true;
    const pEdge = new THREE.LineSegments(new THREE.EdgesGeometry(new RoundedBoxGeometry(pW + 0.07, pH + 0.07, 0.05, 2, 0.02)),
      new THREE.LineBasicMaterial({ color: LIGHT ? 0x7257ff : 0xa48bff, transparent: true, opacity: LIGHT ? 0.5 : 0.3, blending: THREE.AdditiveBlending, depthWrite: false }));
    pEdge.position.z = -0.03;
    const pGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: LIGHT ? 0x8a6dff : 0x7b5cff, transparent: true, opacity: LIGHT ? 0.26 : 0.34, blending: THREE.AdditiveBlending, depthWrite: false }));
    pGlow.scale.set(3.0, 3.4, 1); pGlow.position.z = -0.22;
    portrait.add(pGlow, pGlass, pEdge, pFace);
    stage.add(portrait);

    // light sweep that crosses the glass plate, always running
    const sweep = new THREE.Mesh(new THREE.PlaneGeometry(0.16, pH + 0.06), new THREE.MeshBasicMaterial({
      color: 0xffffff, transparent: true, opacity: 0.10, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    sweep.position.z = 0.028;
    portrait.add(sweep);

    // ---- logo: sits in front of the photo, on a glass halo
    const mark = buildMark();
    stage.add(mark);

    // tech icons from the live site, on an arc beside the portrait
    const icons = new THREE.Group(); stage.add(icons);
    const iconSprites = TECH.map((t, i) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: iconTexture(t.d), transparent: true, opacity: 0.85, color: LIGHT ? 0x4b32c8 : 0xe2d9ff, depthWrite: false }));
      sp.scale.set(0.17, 0.17, 1);
      icons.add(sp);
      return sp;
    });
    const iconArc = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.0016, 6, 120, Math.PI * 0.92),
      new THREE.MeshBasicMaterial({ color: LIGHT ? 0x7257ff : 0x9a7dff, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false }));
    iconArc.rotation.z = -Math.PI * 0.46;
    icons.add(iconArc);

    const halo = new THREE.Group(); stage.add(halo);
    const haloRing = (r, tube, op, arc) => new THREE.Mesh(
      new THREE.TorusGeometry(r, tube, 8, 200, arc || Math.PI * 2),
      new THREE.MeshBasicMaterial({ color: LIGHT ? 0x6b4dff : 0x9a7dff, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    const ringA = haloRing(0.50, 0.0042, LIGHT ? 0.55 : 0.5);
    const ringB = haloRing(0.60, 0.0022, LIGHT ? 0.34 : 0.3);
    const arcC = haloRing(0.55, 0.0034, LIGHT ? 0.85 : 0.8, Math.PI * 0.62);
    arcC.rotation.z = 0.4;
    halo.add(ringA, ringB, arcC);

    const haloGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: LIGHT ? 0x8a6dff : 0x7b5cff, transparent: true, opacity: LIGHT ? 0.34 : 0.42, blending: THREE.AdditiveBlending, depthWrite: false }));
    haloGlow.scale.set(1.5, 1.5, 1); haloGlow.position.z = -0.02;
    halo.add(haloGlow);

    const pupilGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW, color: 0x9a7dff, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false }));
    pupilGlow.scale.set(0.30, 0.30, 1);
    pupilGlow.position.set(px(118), py(110), -0.16);
    mark.add(pupilGlow);

    const nodeGeo = new THREE.SphereGeometry(0.009, 10, 10);
    const nodeMat = new THREE.MeshBasicMaterial({ color: LIGHT ? 0x5c46c9 : 0xe4dcff, transparent: true, opacity: 0.8 });
    const nodes = [];
    for (let i = 0; i < 9; i++) {
      const n = new THREE.Mesh(nodeGeo, nodeMat);
      n.userData = { a: (i / 9) * Math.PI * 2, rad: 0.50 + (i % 3) * 0.055, sp: 0.10 + (i % 4) * 0.035 };
      halo.add(n); nodes.push(n);
    }

    const dustGeo = new THREE.BufferGeometry();
    const N = 520, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (rnd() - 0.5) * 12; pos[i * 3 + 1] = (rnd() - 0.2) * 6; pos[i * 3 + 2] = (rnd() - 0.5) * 9 - 1;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: LIGHT ? 0x6a55c8 : 0xa695ff, size: 0.011, transparent: true, opacity: LIGHT ? 0.16 : 0.28, blending: THREE.AdditiveBlending, depthWrite: false }));
    scene.add(dust);

    const refl = mark.clone(true);
    refl.traverse((o) => { if (o.isMesh) o.material = new THREE.MeshBasicMaterial({ color: 0x9a88e0, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false }); });
    scene.add(refl);

    return (t, w, h) => {
      const mobile = w < 720;
      const pS = mobile ? 0.66 : 1.62;
      const mS = mobile ? 0.37 : 0.80;

      portrait.scale.setScalar(pS);
      portrait.position.set(
        mobile ? 0.06 * SIDE : 1.12 * SIDE,
        (mobile ? 1.18 : 0.10) + Math.sin(t * 0.55) * 0.018,
        mobile ? 0.20 : 0.16
      );
      portrait.rotation.set(0.015, (-0.26 + pointer.x * 0.10) * SIDE, mobile ? 0 : 0.02);

      mark.scale.setScalar(mS);
      mark.position.set(
        mobile ? -0.34 * SIDE : 0.50 * SIDE,
        (mobile ? 1.16 : 0.06) + Math.sin(t * 0.7 + 0.6) * 0.012,
        mobile ? 0.02 : -0.16
      );
      mark.rotation.set(0.04 + pointer.y * 0.08, -0.30 * SIDE + Math.sin(t * 0.4) * 0.016 + pointer.x * 0.14 * SIDE, -0.015);

      halo.scale.setScalar(mobile ? 0.78 : 1.22);
      halo.position.set(mark.position.x, mark.position.y + 0.02, mark.position.z - 0.10);
      ringA.rotation.z = t * 0.32;
      ringB.rotation.z = -t * 0.22;
      arcC.rotation.z = 0.4 + t * 0.55;
      haloGlow.material.opacity = (LIGHT ? 0.26 : 0.34) + Math.sin(t * 1.5) * 0.10;
      pupilGlow.material.opacity = 0.34 + Math.sin(t * 1.9) * 0.12;
      pupilGlow.position.set(px(118) + pointer.x * 0.05, py(110) + pointer.y * 0.04, -0.16);
      nodes.forEach((n) => {
        const { a, rad, sp } = n.userData; const ang = a + t * sp;
        n.position.set(Math.cos(ang) * rad, Math.sin(ang) * rad, Math.sin(ang * 1.7) * 0.06);
        n.material.opacity = 0.45 + Math.sin(ang * 2) * 0.3;
      });

      // tech icons: arc beside the portrait, always drifting
      icons.visible = !mobile;
      icons.position.set(portrait.position.x, portrait.position.y, portrait.position.z + 0.10);
      iconSprites.forEach((sp, i) => {
        const a = (-Math.PI / 3) + (i / (iconSprites.length - 1)) * (Math.PI * 2 / 3);
        const rr = 0.98 + Math.sin(t * 0.5 + i * 1.1) * 0.02;
        sp.position.set(Math.cos(a) * rr * SIDE + Math.sin(t * 0.3 + i) * 0.006, Math.sin(a) * rr, 0);
        sp.material.opacity = 0.8 + Math.sin(t * 0.9 + i) * 0.14;
      });
      iconArc.visible = false;

      // sweep of light across the glass, loops
      const ph = (t * 0.22) % 1;
      sweep.position.x = (-0.5 + ph) * (pW + 0.1);
      sweep.material.opacity = Math.sin(ph * Math.PI) * 0.13;

      dust.rotation.y = t * 0.008;
      refl.position.set(mark.position.x, 2 * FLOOR - mark.position.y, mark.position.z);
      refl.rotation.copy(mark.rotation);
      refl.scale.set(mS, -mS, mS);
      camera.position.set(0, 0.30, 5.6); camera.lookAt(0, 0.06, 0);
    };
  }

  function iconTexture(d) {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const x = c.getContext('2d');
    x.clearRect(0, 0, 256, 256);
    x.save();
    x.translate(128, 128); x.scale(256 / 24, 256 / 24); x.translate(-12, -12);
    x.fillStyle = '#ffffff';
    for (const path of d) { const p = new Path2D(path); x.fill(p); }
    x.restore();
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function roundedImageTexture(src, o = {}) {
    const { w = 1200, h = 900, radius = 18, duotone = false, fade = false } = o;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const img = new Image();
    img.onload = () => {
      const ar = img.width / img.height;
      let dw = w, dh = w / ar;
      if (dh > h) { dh = h; dw = h * ar; }
      x.save(); x.beginPath(); x.roundRect(0, 0, w, h, radius); x.clip();
      x.fillStyle = '#0a0912'; x.fillRect(0, 0, w, h);
      x.drawImage(img, (w - dw) / 2, (h - dh) / 2 - (fade ? h * 0.04 : 0), dw, dh);
      if (duotone) {
        const data = x.getImageData(0, 0, w, h); const d = data.data;
        for (let i = 0; i < d.length; i += 4) {
          const l = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
          d[i] = 12 + l * 236; d[i + 1] = 9 + l * 226; d[i + 2] = 22 + l * 240;
        }
        x.putImageData(data, 0, 0);
      }
      if (fade) {
        const g = x.createLinearGradient(0, h * 0.62, 0, h);
        g.addColorStop(0, 'rgba(10,9,18,0)'); g.addColorStop(1, 'rgba(10,9,18,0.96)');
        x.fillStyle = g; x.fillRect(0, 0, w, h);
      }
      x.restore(); tex.needsUpdate = true;
    };
    img.src = src;
    return tex;
  }

  function buildWork() {
    const FLOOR = -1.05; addFloor(FLOOR, 0.05);
    const group = new THREE.Group(); scene.add(group);
    const body = new THREE.MeshStandardMaterial({ color: 0x1a1723, metalness: 0.92, roughness: 0.34 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x0a0912, metalness: 0.5, roughness: 0.5 });
    const lap = new THREE.Group(); lap.position.set(1.70, -0.10, 0.25); lap.rotation.y = -0.42; lap.scale.setScalar(0.92); group.add(lap);
    const baseW = 2.30, baseD = 1.55;
    const base = new THREE.Mesh(new RoundedBoxGeometry(baseW, 0.055, baseD, 3, 0.018), body);
    base.castShadow = true; base.receiveShadow = true; lap.add(base);
    const kb = new THREE.Mesh(new RoundedBoxGeometry(baseW * 0.80, 0.012, baseD * 0.56, 2, 0.006), dark);
    kb.position.set(0, 0.030, -0.16); lap.add(kb);
    const tp = new THREE.Mesh(new RoundedBoxGeometry(baseW * 0.30, 0.008, baseD * 0.22, 2, 0.004), dark);
    tp.position.set(0, 0.031, baseD * 0.28); lap.add(tp);
    const hinge = new THREE.Group(); hinge.position.set(0, 0.03, -baseD / 2 + 0.02); hinge.rotation.x = -0.20; lap.add(hinge);
    const screenH = 1.42, screenW = 2.30;
    const lid = new THREE.Mesh(new RoundedBoxGeometry(screenW, screenH, 0.045, 3, 0.016), body);
    lid.position.set(0, screenH / 2, 0); lid.castShadow = true; hinge.add(lid);
    const dispTex = roundedImageTexture('https://0x15b3f.vercel.app/assets/shots/durra-products.jpg', { w: 1600, h: 1000, radius: 6 });
    const disp = new THREE.Mesh(new THREE.PlaneGeometry(screenW - 0.10, screenH - 0.10), new THREE.MeshBasicMaterial({ map: dispTex, toneMapped: false }));
    disp.position.set(0, screenH / 2, 0.024); hinge.add(disp);
    const spill = new THREE.RectAreaLight(0xa9c4ff, 2.2, screenW * 0.8, screenH * 0.8);
    spill.position.set(0, screenH / 2, 0.06); spill.rotation.y = Math.PI; hinge.add(spill);
    return (t, w) => {
      const mobile = w < 720;
      lap.position.set(mobile ? 0.55 : 1.70, mobile ? -0.12 : -0.10 + Math.sin(t * 0.6) * 0.008, 0.25);
      lap.scale.setScalar(mobile ? 0.62 : 0.92);
      lap.rotation.y = -0.42 + pointer.x * 0.05;
      camera.position.set(0, 0.62, 5.4); camera.lookAt(mobile ? 0.55 : 1.55, 0.12, 0.05);
    };
  }

  function buildAbout() {
    const FLOOR = -1.05; addFloor(FLOOR, 0.05);
    const group = new THREE.Group(); scene.add(group);
    const w0 = 1.00, h0 = 1.25;
    const tex = roundedImageTexture('https://0x15b3f.vercel.app/assets/ismail-800.webp', { w: 900, h: 1125, radius: 16, duotone: true, fade: true });
    const plate = new THREE.Group();
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w0, h0), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true }));
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdfd8ff, metalness: 0.0, roughness: 0.06, transparent: true, opacity: 0.30,
      clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.6, side: THREE.DoubleSide
    });
    const frame = new THREE.Mesh(new RoundedBoxGeometry(w0 + 0.11, h0 + 0.11, 0.06, 4, 0.02), glassMat);
    frame.position.z = -0.034; frame.castShadow = true;
    const frameEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(new RoundedBoxGeometry(w0 + 0.11, h0 + 0.11, 0.06, 2, 0.02)),
      new THREE.LineBasicMaterial({ color: 0xc9bcff, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    frameEdge.position.z = -0.034;
    plate.add(frame, frameEdge, face);
    plate.rotation.set(0.02, -0.30, 0);
    group.add(plate);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.003, 6, 200, Math.PI * 1.4),
      new THREE.MeshBasicMaterial({ color: 0x8a6fff, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.rotation.z = -0.55; group.add(ring);
    return (t, w) => {
      const mobile = w < 720;
      const s = mobile ? 0.72 : 1;
      plate.scale.setScalar(s);
      plate.position.set(mobile ? 0 : -0.62, (mobile ? 0.55 : 0.10) + Math.sin(t * 0.6) * 0.015, 0.35);
      plate.rotation.y = -0.30 + pointer.x * 0.12;
      ring.scale.setScalar(s);
      ring.position.set(mobile ? 0 : -0.62, mobile ? 0.58 : 0.14, -0.45);
      camera.position.set(0, mobile ? 0.55 : 0.42, 5.2); camera.lookAt(0, mobile ? 0.5 : 0.04, 0);
    };
  }

  const update = shot === 'work' ? buildWork() : shot === 'about' ? buildAbout() : buildHero();

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.15, 0.55, 1.0));
  composer.addPass(new OutputPass());

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  resize();

  const start = performance.now();
  let raf = 0, visible = true, disposed = false;
  function frame() {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const t = reduced ? 0 : (performance.now() - start) / 1000;
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    const w = canvas.clientWidth || window.innerWidth;
    update(t, w);
    composer.render();
  }
  frame();

  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('resize', resize);

  return {
    setVisible(v) { visible = v; },
    dispose() {
      disposed = true; cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      composer.dispose?.();
      renderer.dispose();
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { const m = o.material; (Array.isArray(m) ? m : [m]).forEach((mm) => mm.dispose()); } });
    }
  };
}
