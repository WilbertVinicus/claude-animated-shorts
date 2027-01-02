// Trecho de teste do ep. 1. window.quadro(f) -> JPEG do quadro f
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import T from '../../ep1/teste/tempos.json';
import { QUAL } from './kit.js';
import { criarBeto, chave } from './beto.js';
import { criarCozinha } from './cozinha.js';
import { criarPraca } from './praca.js';
import { fita, chama, brilho, particulas } from './fx.js';
QUAL.q = 0.62;
const W = 720, H = 1280, FPS = 30, N = Math.round(T.dur * FPS);
const rend = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });
rend.setSize(W, H); rend.shadowMap.enabled = true; rend.shadowMap.type = THREE.PCFSoftShadowMap; rend.toneMapping = THREE.ACESFilmicToneMapping;
const env = new THREE.PMREMGenerator(rend).fromScene(new RoomEnvironment(), 0.04).texture;
const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 60);
const comp = new EffectComposer(rend, new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }));
const vazio = new THREE.Scene(), rp = new RenderPass(vazio, cam), ao = new GTAOPass(vazio, cam, W, H), bl = new UnrealBloomPass(new THREE.Vector2(W, H), 0.25, 0.6, 1);
// efeitos transparentes e sem luz ficam fora da oclusão (senão viram caixas pretas)
const verAO = ao.overrideVisibility.bind(ao); ao.overrideVisibility = function () { verAO(); this._fundo = this.scene.background; this.scene.background = null; this.scene.traverse(o => { const m = o.material; if (o.isSprite || o.isInstancedMesh || (m && m.isMeshBasicMaterial && m.transparent)) { this._visibilityCache.set(o, o.visible); o.visible = false; } }); };
const volta = ao.restoreVisibility.bind(ao); ao.restoreVisibility = function () { volta(); this.scene.background = this._fundo; };
ao.updateGtaoMaterial({ radius: 0.35, distanceExponent: 1.5, thickness: 0.4, scale: 1.1, samples: 8 });
for (const p of [rp, ao, bl, new OutputPass()]) comp.addPass(p);

// ---------- utilidades ----------
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const ease = (t, a, d) => { const k = cl((t - a) / d); return k * k * (3 - 2 * k); };
const salto = (t, a, d = 0.35) => { const k = cl((t - a) / d); return k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2; }; // passa do ponto e volta
const misturaPose = (A, B, k) => { const o = {}; for (const j of new Set([...Object.keys(A), ...Object.keys(B)])) { const a = A[j] ?? [0, 0, 0], b = B[j] ?? [0, 0, 0]; o[j] = a.map((v, i) => mix(v, b[i], k)); } return o; };
const mira = (p, a, fov = 34, rol = 0) => { cam.fov = fov; cam.position.set(...p); cam.up.set(Math.sin(rol), Math.cos(rol), 0); cam.lookAt(...a); cam.updateProjectionMatrix(); };
const v3 = (A, B, k) => A.map((v, i) => mix(v, B[i], k));
const fala = (i, k) => T.falas[i].palavras.find(w => w.p === k).a;
function spot(s, cor, i, pos, alvo, ang = 0.6, sombra = true) {
  const l = new THREE.SpotLight(cor, i, 0, ang, 0.7, 2); l.position.set(...pos); l.target.position.set(...alvo); l.castShadow = sombra;
  l.shadow.mapSize.set(1536, 1536); l.shadow.bias = -0.0004; l.shadow.normalBias = 0.02; l.shadow.radius = 4; l.shadow.camera.near = 0.3; l.shadow.camera.far = 24; s.add(l, l.target); return l;
}
const REL = { ombroD: [0, 0, -0.08], ombroE: [0, 0, 0.08], cotoveloD: [-0.08, 0, 0], cotoveloE: [-0.08, 0, 0] };
const ALTO = { ombroD: [-2.75, 0, -0.18], cotoveloD: [-0.25, 0, 0], ombroE: [0.1, 0, 0.22], cotoveloE: [-0.3, 0, 0], tronco: [-0.04, 0, -0.03], cabeca: [-0.12, 0.05, 0] };
const PEITO = { ombroD: [-0.35, 0, -0.22], cotoveloD: [-1.9, 0, 0.1], ombroE: [0.1, 0, 0.2], cotoveloE: [-0.4, 0, 0], cabeca: [0.05, -0.14, 0.05], coxaD: [0.06, 0, -0.04], coxaE: [-0.06, 0, 0.05] };
function pessoa(s, cores, x, z, ry = 0, esc = 1) {
  const b = criarBeto(cores); b.root.position.set(x, 0, z); b.root.rotation.y = ry; b.root.scale.setScalar(esc); s.add(b.root); b.setMao('D', true);
  const k = chave(); k.scale.setScalar(1.35); k.position.set(0, -0.36, -0.1); k.rotation.set(Math.PI, 0.2, -0.1); b.j.maoD.add(k); b.chave = k; b.semente = x * 7.3 + z;
  let ult = ''; const rosto = (e, t) => { const o = typeof e === 'string' ? e : JSON.stringify(e); if (o !== ult) { b.setRosto(e); ult = o; } };
  // respira, balança e pisca
  b.vive = (t, pose, cara) => {
    const q = t + b.semente; b.pose(pose); b.j.tronco.scale.set(1, 1 + 0.008 * Math.sin(q * 4), 1); b.j.tronco.rotation.z += 0.012 * Math.sin(q * 2.1); b.j.cabeca.rotation.z += 0.025 * Math.sin(q * 1.7); b.j.cabeca.rotation.y += 0.03 * Math.sin(q * 1.1);
    rosto((q % 2.3 + 2.3) % 2.3 < 0.1 ? 'fechado' : cara, t);
  };
  return b;
}
const NINA = { moletom: '#ee6a1f', barra: '#b8430f', short: '#5b3a86', tenis: '#2aa7a0', cabelo: '#7a2f14', cabelo2: '#8f3c1a', cabelo3: '#64240e', iris: ['#8fd06a', '#3f8a3a', '#1c4a20'], semCurativo: true, chuquinhas: true };
const VIZ = { moletom: '#3f9a46', barra: '#286b33', short: '#4a3a2c', tenis: '#e9b322', pele: '#7a452a', palpebra: '#5f3320', cabelo: '#15151c', cabelo2: '#23232e', cabelo3: '#0e0e14', semCurativo: true };
const KIDA = { moletom: '#3a7fd0', barra: '#2558a0', short: '#6b6f7a', tenis: '#f2f2f2', pele: '#e3aa7c', palpebra: '#c98d60', cabelo: '#c98a2b', cabelo2: '#dc9f3c', cabelo3: '#b0741f', semCurativo: true };

// ---------- cenários (criados só quando usados) ----------
const memo = {}, uma = (n, f) => memo[n] ??= f();
function dia() {
  const s = new THREE.Scene(), g = criarPraca(); s.add(g); s.background = g.userData.ceu; s.environment = env; s.environmentIntensity = 0.4; s.fog = new THREE.Fog('#bfe3f2', 16, 48);
  s.add(new THREE.HemisphereLight('#bfe0ff', '#c79a68', 0.9)); spot(s, '#ffe6bd', 620, [-6, 11, 9], [0, 1, -1], 0.75); spot(s, '#a8d0ff', 160, [6, 6, -5], [0, 2, 0], 0.6, false); return s;
}
const turma = () => uma('turma', () => { const s = dia(); return { s, b: pessoa(s, {}, 0, 0.6, 0.05), o: [pessoa(s, NINA, -1.95, -1.9, 0.2, 0.97), pessoa(s, VIZ, 1.95, -1.9, -0.2), pessoa(s, KIDA, 3.9, -4.6, -0.3)], g: brilho('#ffcf5a', 1.6) }; });
const fogo = () => uma('fogo', () => {
  const s = dia(), b = pessoa(s, VIZ, 0, 0, 0.1), f = [fita('#ff5a14', { raio: 1.75, y0: 0.1, y1: 4.9, voltas: 2.1, larg: 0.34, hdr: 2 }), fita('#ffb02a', { raio: 2, y0: 0.4, y1: 4.6, voltas: 1.8, larg: 0.16, fase: 2.4, hdr: 2.2 })], c = [0, 1, 2, 3, 4, 5].map(i => { const q = chama(i ? 1.1 : 2.1); s.add(q); return q; });
  const p = particulas(46, '#ffb347', 0.06, (i, t) => { const a = i * 2.4, v = (t * (0.9 + i % 5 * 0.2) + i * 0.137) % 1.3; return [Math.cos(a) * (1 + v * 0.8), v * 4, Math.sin(a) * (1 + v * 0.8), t > 0 ? 1 - v / 1.3 : 0]; });
  s.add(...f, p); const l = new THREE.PointLight('#ff7a20', 0, 9, 2); l.position.set(-1, 4.2, 1.2); s.add(l); return { s, b, f, c, p, l };
});
const vento = () => uma('vento', () => {
  const s = dia(), b = pessoa(s, NINA, 0, 0, -0.1), f = [0, 1, 2].map(i => fita(['#c9fff4', '#7fe3ff', '#ffffff'][i], { raio: 1.7 + i * 0.28, y0: 0.15 + i * 0.3, y1: 4.2 + i * 0.3, voltas: 2.3 - i * 0.3, larg: 0.2 - i * 0.04, fase: i * 2.1, hdr: 1.25 }));
  const p = particulas(40, '#8fd24f', 0.075, (i, t) => { const a = i * 2.4 + t * 7, R = 1.5 + (i % 7) * 0.16; return [Math.cos(a) * R, (t * 2.6 + i * 0.19) % 5, Math.sin(a) * R, t > 0 ? 1 : 0]; });
  const ch = new THREE.Group(), pr = new THREE.MeshStandardMaterial({ color: '#23232e', roughness: 0.6 }), vm = new THREE.MeshStandardMaterial({ color: '#c9302a' });
  for (const [a, h, y, m] of [[0.62, 0.07, 0, pr], [0.38, 0.62, 0.33, pr], [0.395, 0.13, 0.13, vm]]) { const q = new THREE.Mesh(new THREE.CylinderGeometry(a, a, h, 32), m); q.position.y = y; q.castShadow = true; ch.add(q); }
  s.add(...f, p, ch); return { s, b, f, p, ch };
});
const cozinha = () => uma('cozinha', () => {
  const s = new THREE.Scene(), g = criarCozinha(); s.add(g, new THREE.HemisphereLight('#5b78d8', '#3a2030', 0.75)); s.background = new THREE.Color('#0b1024'); s.environment = env; s.environmentIntensity = 0.16; g.userData.porta.visible = true;
  const L = [spot(s, '#8fb0ff', 95, [-3.6, 5, 4.2], [0, 1.4, 0]), spot(s, '#6fa0ff', 120, [-3.2, 5.2, -1.6], [-0.2, 2.6, 0.3], 0.5, false), spot(s, '#ffe2bd', 30, [3.6, 4.2, 6], [-0.1, 1.5, 0], 0.5, false)];
  const q = spot(s, '#ff9a40', 70, [1.5, 2.2, -4.9], [0.5, 0.9, 1], 0.7), lp = new THREE.PointLight('#ffb25e', 6, 7, 2); lp.position.set(1.3, 1.9, -3.5); s.add(lp);
  const b = pessoa(s, {}, -0.5, 0, 0.2), lk = new THREE.PointLight('#ffb02e', 0.7, 3, 2); lk.position.set(0, -0.6, -0.6); b.j.maoD.add(lk);
  const p = particulas(60, '#cdbb9a', 0.13, (i, t) => { const k = cl(t / (0.5 + i % 4 * 0.15)), x = 0.2 + (i * 0.618 % 1) * 2.2; return [x + (i % 3 - 1) * k * 0.4, 0.08 + k * (0.2 + i % 5 * 0.12), -1.85 + k * (0.3 + i % 4 * 0.15), t > 0 && k < 1 ? Math.sin(Math.PI * k) * (0.5 + i % 3 * 0.3) : 0]; }); s.add(p);
  return { s, b, porta: g.userData.porta, q, lp, p, L };
});

// ---------- planos ----------
const tPorao = fala(4, 'PORÃO'), tDet = T.falas[5].ini, tNao = fala(6, 'NÃO'), tFim = T.falas[6].fim;
const PL = [
  { a: 0, f(t) { // turma inteira levanta a chave
    const { s, b, o } = turma(), k = salto(t, 0.28, 0.4); b.vive(t, misturaPose(PEITO, ALTO, k), t < 0.3 ? 'normal' : 'riso'); b.root.position.y = 0.16 * Math.max(0, Math.sin((t - 0.5) * 7)) * (t > 0.5);
    o.forEach((x, i) => { const d = 0.42 + i * 0.13; x.vive(t, misturaPose(REL, ALTO, salto(t, d, 0.4)), 'riso'); x.root.position.y = 0.2 * Math.abs(Math.sin((t - d) * 6)) * (t > d); });
    const c = ease(t, 0, 1.7); mira(v3([0.7, 1.5, 11], [0, 1.9, 13], c), [0, 2.25, -0.5], 34, mix(0.05, 0, c)); return { s, bloom: 0.15, exp: 0.95 };
  } },
  { a: fala(0, 'CHAVE') - 0.03, f(t, u) { // close da chave
    const { s, b, o, g } = turma(); b.root.position.y = 0; b.vive(t, PEITO, { ab: 0.95, pup: 1.1, olhar: [-0.45, 0.45], sob: [-0.12, -14], boca: 'sorrisinho' }); o.forEach(x => x.vive(t, ALTO, 'riso'));
    b.chave.rotation.y = 0.2 + 0.5 * Math.sin(u * 4); s.updateMatrixWorld(); const p = b.chave.getWorldPosition(new THREE.Vector3()); mira([p.x + 0.35, p.y + 0.45, p.z + mix(3.6, 2.9, ease(u, 0, 1.3))], [p.x + 0.3, p.y + 0.42, p.z], 34, -0.06); s.add(g); g.position.set(p.x, p.y + 0.3, p.z - 0.3); g.material.rotation = u; g.material.opacity = 0.35 + 0.15 * Math.sin(u * 9); return { s, bloom: 0.2, exp: 0.95, fim() { b.chave.rotation.y = 0.2; s.remove(g); } };
  } },
  { a: T.falas[1].ini - 0.05, f(t, u) { // gira a chave e a luz estoura
    const { s, b, o, g } = turma(), k = ease(t, fala(1, 'ABRE') - 0.05, 0.35), e = salto(t, fala(1, 'PODER') - 0.05, 0.3); b.vive(t, misturaPose(PEITO, ALTO, e), e > 0.1 ? 'riso' : { ab: 1, pup: 1, olhar: [-0.4, 0.3], sob: [-0.1, -12], boca: 'sorrisinho' }); o.forEach(x => x.vive(t, REL, 'susto'));
    b.chave.rotation.y = 0.2 + k * Math.PI * 2; s.updateMatrixWorld(); const p = b.chave.getWorldPosition(new THREE.Vector3()); s.add(g); g.position.set(p.x, p.y + 0.3, p.z - 1.4); g.material.rotation = t * 2; g.material.opacity = 0.9 * cl(e * 1.2); g.scale.setScalar(1.6 + 3.4 * e);
    mira(v3([-0.2, 2.3, 6.6], [0, 2.0, 8.6], e), v3([-0.3, 2.3, 0.6], [-0.1, 2.5, 0.6], e), 34); return { s, bloom: 0.25, exp: 0.95, fim() { b.chave.rotation.y = 0.2; g.scale.setScalar(1.6); s.remove(g); } };
  } },
  { a: T.falas[2].ini - 0.05, f(t, u) { // vizinho: fogo
    const { s, b, f, c, p, l } = fogo(), t0 = fala(2, 'ABRIU') - 0.1, e = salto(t, t0, 0.3), q = t - t0; b.vive(t, misturaPose(PEITO, ALTO, e), e > 0.1 ? 'riso' : 'desconfiado'); s.updateMatrixWorld(); const w = b.chave.getWorldPosition(new THREE.Vector3());
    f.forEach((x, i) => x.userData.anima(cl(q / 0.55), -q * (4 + i))); c.forEach((x, i) => { const z = x.userData.tam * cl(q * 5 - i * 0.2) * (1 + 0.12 * Math.sin(t * 30 + i * 2)); x.scale.set(z * 0.67 * (1 + 0.08 * Math.sin(t * 23 + i)), z, 1); const a = i * 1.257; i ? x.position.set(Math.cos(a) * 1.9, 0, Math.sin(a) * 1.5) : x.position.set(w.x, w.y + 0.25, w.z); x.visible = q > 0; }); p.userData.anima(q); l.intensity = q > 0 ? 16 + 4 * Math.sin(t * 31) : 0;
    const k = ease(u, 0, 1.6); mira(v3([-0.9, 1.0, 8.6], [0.4, 1.3, 10.4], k), [0, 2.3, 0], 34, mix(-0.07, 0.03, k)); return { s, bloom: 0.35, exp: q > 0 ? 0.8 : 0.95, treme: q > 0 && q < 0.35 ? 10 * (1 - q / 0.35) : 0 };
  } },
  { a: T.falas[3].ini - 0.05, f(t, u) { // Nina: vento, e o chapéu do prefeito vai embora
    const { s, b, f, p, ch } = vento(), t0 = fala(3, 'ABRIU') - 0.1, e = salto(t, t0, 0.3), q = t - t0; b.vive(t, misturaPose(PEITO, { ...ALTO, cabeca: [-0.1, 0, 0.08] }, e), e > 0.1 ? 'riso' : 'normal'); b.root.position.y = q > 0 ? 0.35 * ease(q, 0, 0.5) + 0.05 * Math.sin(t * 8) : 0;
    f.forEach((x, i) => x.userData.anima(cl(q / 0.6 - i * 0.12), q * (6 + i))); p.userData.anima(q); const h = cl(q / 1.1); ch.visible = q > 0; ch.position.set(mix(-2.6, 2.4, h), 1.2 + 4.6 * Math.sin(h * 1.9), mix(2.2, -2, h)); ch.rotation.set(q * 9, q * 5, q * 7);
    const k = ease(u, 0, 1.7); mira(v3([1.0, 1.6, 9.2], [-0.4, 1.2, 10.6], k), [0, 2.4, 0], 34, mix(0.07, -0.04, k)); return { s, bloom: 0.2, exp: 0.95 };
  } },
  { a: T.falas[4].ini - 0.05, f(t, u) { // cozinha: encosta a chave e a parede desce
    const { s, b, porta, q, lp, p } = cozinha(), z = t - tPorao + 0.1, o = ease(z, 0, 0.75); porta.position.y = -3.3 * o; q.intensity = 75 * o; lp.intensity = 6 * o; p.userData.anima(z);
    const vira = ease(z, 0.12, 0.32), sus = z > 0.2; b.root.position.set(mix(0.25, -0.5, vira), 0.18 * Math.sin(Math.PI * vira), mix(-0.75, 0, vira)); b.root.rotation.y = mix(2.75, 0.2, vira);
    b.vive(t, misturaPose({ ...REL, ombroD: [mix(-0.9, -1.5, ease(u, 0.1, 0.35)), 0, -0.05], cotoveloD: [-0.1, 0, 0], cabeca: [0, 0.1, 0] }, { ...PEITO, ombroE: [0.1, 0, 0.35], tronco: [-0.06, 0, 0.03], cabeca: [0, sus ? 0.15 : -0.1, 0.06] }, salto(z, 0.1, 0.3)), sus ? { ab: 1.1, pup: 0.66, olhar: [0.5, 0], sob: [-0.16, -34], boca: 'o' } : { ab: 0.9, pup: 1, olhar: [-0.3, 0.2], sob: [0, 0], boca: 'reta' });
    const k = ease(z, -0.2, 1.3); mira(v3([-0.9, 2.5, 7.6], [0.12, 2.0, 9.4], k), v3([0.25, 2.1, -0.8], [0, 1.85, 0], k), 34, mix(-0.04, 0, k)); return { s, bloom: 0.22, exp: 1.2, treme: z > 0 && z < 0.8 ? 7 * (1 - z / 0.8) : 0 };
  } },
  { a: tDet - 0.12, f(t, u) { // "Detalhe": olha para a câmera
    const { s, b, porta, q, lp, p } = cozinha(); porta.position.y = -3.3; q.intensity = 75; lp.intensity = 6; p.userData.anima(-1); b.root.position.set(-0.5, 0, 0); b.root.rotation.y = 0.05;
    const fala = T.env[Math.round(t * 30)] ?? 0; b.vive(t + 0.25, { ...REL, ombroD: [-0.35, 0, -0.22], cotoveloD: [-1.2, 0, 0.1], cabeca: [0.02, -0.02, 0.09 * ease(u, 0, 0.3)] }, { ab: 0.5, pup: 1, olhar: [0, 0], sob: [0, 14], boca: fala > 0.4 && t < T.falas[5].fim ? 'o' : 'reta' });
    mira([-0.42, 2.65, mix(5.3, 4.5, ease(u, 0, 1.3))], [-0.42, 2.5, 0], 34, 0); return { s, bloom: 0.22, exp: 1.25 };
  } },
  { a: tNao - 0.05, f(t, u) { // cai a ficha: zoom nos olhos; a luz pisca e apaga
    const { s, b, porta, q, lp, p, L } = cozinha(), z = t - tFim, pisca = z < 0.15 ? 1 : z < 0.24 ? 0.1 : z < 0.42 ? 0.9 : z < 0.5 ? 0.08 : z < 0.66 ? 0.7 : 0; porta.position.y = -3.3; q.intensity = 75 * pisca; lp.intensity = 6 * pisca; p.userData.anima(-1); b.root.position.set(-0.5, 0, 0); b.root.rotation.y = 0.05;
    const d = salto(u, 0.02, 0.3), i0 = L.map((l, i) => l.userData.i ??= l.intensity); L.forEach((l, i) => l.intensity = i0[i] * (z > 0.66 ? (i ? 0.03 : 0.14) : 1)); const esc = z > 0.66 ? 0.2 : 1, he = s.children.find(o => o.isHemisphereLight); s.environmentIntensity = 0.16 * esc; he.intensity = 0.75 * esc;
    b.vive(0.5, { ...REL, cabeca: [0.03, 0, -0.03] }, { ab: 1.1, pup: mix(0.95, 0.56, d), olhar: [z > 0.3 ? 0.55 : 0, 0], sob: [-0.18, -34], boca: 'o' });
    mira(v3([-0.42, 2.72, 4.3], [-0.42, 2.72, 3.25], ease(u, 0, 0.35) * 0.75 + ease(u, 0.35, 1.8) * 0.25), [-0.46, 2.62, 0], 34, 0.07 * d); return { s, bloom: 0.22, exp: 1.25, fim() { L.forEach((l, i) => l.intensity = i0[i]); } };
  } },
];

// ---------- composição 2D: chicote, tremor, legenda ----------
const out = document.createElement('canvas'); out.width = W; out.height = H; const g = out.getContext('2d');
const PALAVRAS = T.falas.flatMap(f => f.palavras);
function legenda(t) {
  const i = PALAVRAS.findLastIndex(w => w.a - 0.03 <= t); if (i < 0 || t > PALAVRAS[i].b + 0.25) return;
  const w = PALAVRAS[i], k = cl((t - w.a + 0.05) / 0.09), e = 0.8 + 0.2 * k; g.save(); g.translate(W / 2, H * 0.725); g.scale(e, e); g.font = 'italic 900 70px "Liberation Sans"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.strokeStyle = '#0a0806'; g.lineWidth = 17; g.strokeText(w.p, 4, 6); g.lineWidth = 14; g.strokeText(w.p, 0, 0); g.fillStyle = '#ffe23d'; g.fillText(w.p, 0, 0); g.restore();
}
window.quadro = f => {
  const t = f / FPS; let n = PL.findLastIndex(p => p.a <= t + 1e-6); const P = PL[n], u = t - P.a, r = P.f(t, u);
  rp.scene = ao.scene = r.s; bl.strength = r.bloom; rend.toneMappingExposure = r.exp; comp.render(); r.fim?.();
  // chicote: entra borrado, sai borrado
  const prox = PL[n + 1]?.a ?? 99, qs = Math.floor(u * FPS + 1e-3), qf = Math.ceil((prox - t) * FPS - 1e-3), ch = n && n < 7 && qs < 3 ? [300, 150, 55][qs] : n < 6 && qf <= 2 ? [0, 230, 90][qf] : 0, lado = n % 2 ? 1 : -1;
  g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); const a = r.treme || 0, sx = a * (f % 2 ? 1 : -1), sy = a * (f % 4 < 2 ? 0.7 : -0.7), m = a ? 1.03 : 1, des = (x, y) => g.drawImage(rend.domElement, W / 2 - W * m / 2 + x, H / 2 - H * m / 2 + y, W * m, H * m);
  if (ch) { const K = 18; for (let i = 0; i < K; i++) { g.globalAlpha = 1 / (i + 1); const x = (i / (K - 1) - 0.5) * ch * lado; g.drawImage(rend.domElement, x - ch / 2, 0, W + ch, H); } g.globalAlpha = 1; } else des(sx, sy);
  if (n === 7 && qs < 2) { g.fillStyle = `rgba(255,255,255,${[0.55, 0.2][qs]})`; g.fillRect(0, 0, W, H); }
  const fd = cl((t - (T.dur - 0.25)) / 0.25); if (fd) { g.fillStyle = `rgba(0,0,0,${fd})`; g.fillRect(0, 0, W, H); }
  legenda(t); return out.toDataURL('image/jpeg', 0.95);
};
window.info = { N, cortes: PL.map(p => p.a) };
