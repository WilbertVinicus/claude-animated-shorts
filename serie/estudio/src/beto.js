import * as THREE from 'three';
import { soft, ribbed, tuft, plastic, cloth, mesh, rng } from './kit.js';

const BASE = { iris: ['#d1703a', '#7d3719', '#3a170b'], palpebra: '#9a5a30', pele: '#b9713f', cabelo: '#2a1710', cabelo2: '#38200f', cabelo3: '#221009', moletom: '#f2a200', barra: '#cf7400', short: '#27406b', tenis: '#d8352a', sola: '#f4efe4', meia: '#f4efe4' };
let C = BASE;
// Proporções medidas na referência (fração da altura total 3.4): cabeça 27% larg., tronco 34% larg. x 36% alt.,
// braço 16% larg. x 37% compr., pernas 26% alt., largura total 70%.
const H = { a: 0.462, b: 0.455, c: 0.42, n: 5.5 }; // meia cabeça
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- rosto ----------
// olho: abertura da pálpebra (0 a 1), olhar; sob: inclinação/altura da sobrancelha; boca: tipo
export const ROSTOS = {
  normal:      { ab: 0.86, pup: 1, olhar: [0, 0], sob: [0, 0], boca: 'sorrisinho' },
  susto:       { ab: 1.1, pup: 0.66, olhar: [0, 0], sob: [-0.16, -34], boca: 'o' },
  riso:        { ab: 'feliz', sob: [-0.1, -18], boca: 'riso' },
  tedio:       { ab: 0.46, pup: 1, olhar: [0, 0.15], sob: [0, 16], boca: 'reta' },
  desconfiado: { ab: 0.6, pup: 0.9, olhar: [-0.55, 0.05], sob: [0.2, 12], boca: 'torta' },
  triste:      { ab: 0.78, pup: 1.1, olhar: [0, 0.3], sob: [-0.34, 0], boca: 'triste' },
  fechado:     { ab: 'fechado', sob: [0, 6], boca: 'sorrisinho' },
};

function desenhaRosto(g, W, e) {
  g.clearRect(0, 0, W, W); g.lineCap = g.lineJoin = 'round';
  const ink = '#2a130d';
  // bochechas e sardas
  for (const s of [-1, 1]) {
    const x = 512 + s * 318, y = 640, gr = g.createRadialGradient(x, y, 0, x, y, 95);
    gr.addColorStop(0, 'rgba(226,84,60,.38)'); gr.addColorStop(1, 'rgba(226,84,60,0)');
    g.fillStyle = gr; g.fillRect(x - 100, y - 100, 200, 200);
    g.fillStyle = 'rgba(110,50,22,.6)';
    for (const [dx, dy] of [[-34, -8], [0, 14], [32, -10]]) { g.beginPath(); g.arc(x + dx, y + dy, 7, 0, 7); g.fill(); }
  }
  for (const s of [-1, 1]) {
    const x = 512 + s * 178, y = 414, rx = 152, ry = 168;
    if (typeof e.ab === 'string') {
      g.strokeStyle = ink; g.lineWidth = 22; g.beginPath();
      if (e.ab === 'feliz') g.arc(x, y + 62, 104, Math.PI * 1.13, Math.PI * 1.87); else g.arc(x, y - 30, 104, Math.PI * 0.16, Math.PI * 0.84);
      g.stroke();
    } else {
      const k = Math.max(1, e.ab);
      g.save(); g.beginPath(); g.ellipse(x, y, rx * (k > 1 ? 1.05 : 1), ry * k, 0, 0, 7); g.clip();
      const wg = g.createLinearGradient(0, y - ry, 0, y + ry); wg.addColorStop(0, '#d9dcec'); wg.addColorStop(0.4, '#ffffff');
      g.fillStyle = wg; g.fillRect(x - 200, y - 220, 400, 440);
      const ix = x - s * 16 + e.olhar[0] * 78, iy = y + 8 + e.olhar[1] * 70, r = 84 * e.pup;
      const ig = g.createRadialGradient(ix, iy + r * 0.45, r * 0.1, ix, iy, r);
      ig.addColorStop(0, C.iris[0]); ig.addColorStop(0.6, C.iris[1]); ig.addColorStop(1, C.iris[2]);
      g.fillStyle = ig; g.beginPath(); g.arc(ix, iy, r, 0, 7); g.fill();
      g.fillStyle = '#120806'; g.beginPath(); g.arc(ix, iy, r * 0.52, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(ix - r * 0.34, iy - r * 0.4, r * 0.27, 0, 7); g.fill();
      g.beginPath(); g.arc(ix + r * 0.36, iy + r * 0.38, r * 0.12, 0, 7); g.fill();
      if (e.ab < 1) { // pálpebra
        const ly = y - ry + (1 - e.ab) * 2 * ry;
        g.fillStyle = C.palpebra; g.fillRect(x - 200, y - 260, 400, ly - y + 260);
        g.strokeStyle = ink; g.lineWidth = 18; g.beginPath(); g.moveTo(x - 160, ly); g.lineTo(x + 160, ly); g.stroke();
      }
      g.restore();
      g.strokeStyle = ink; g.lineWidth = 9; g.beginPath(); g.ellipse(x, y, rx * (k > 1 ? 1.05 : 1), ry * k, 0, 0, 7); g.stroke();
      g.lineWidth = 20; g.beginPath(); g.ellipse(x, y, rx * (k > 1 ? 1.05 : 1), ry * k, 0, Math.PI * 1.12, Math.PI * 1.88); if (e.ab >= 0.8) g.stroke();
    }
    // sobrancelha grossa
    g.save(); g.translate(x + s * 6, 204 + e.sob[1]); g.rotate(-s * e.sob[0]); g.fillStyle = C.cabelo;
    g.beginPath(); g.moveTo(-s * 96, 6); g.quadraticCurveTo(-s * 20, -52, s * 104, 16); g.quadraticCurveTo(0, 0, -s * 88, 44); g.closePath(); g.fill(); g.restore();
  }
  // curativo no nariz
  if (!C.semCurativo) {
  g.save(); g.translate(512, 572); g.rotate(-0.1);
  g.fillStyle = '#f2cfa2'; g.strokeStyle = '#a9743f'; g.lineWidth = 5; g.beginPath(); g.roundRect(-76, -24, 152, 48, 22); g.fill(); g.stroke();
  g.fillStyle = '#dca971'; g.fillRect(-28, -22, 56, 44);
  g.fillStyle = '#a9743f'; for (const dx of [-10, 10]) for (const dy of [-8, 8]) { g.beginPath(); g.arc(dx, dy, 3.5, 0, 7); g.fill(); }
  g.restore(); }
  // boca
  const by = 748; g.strokeStyle = ink; g.lineWidth = 15;
  const dente = (x, y, w, h, rot) => { g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#fffdf4'; g.beginPath(); g.roundRect(-w / 2, -6, w, h, 9); g.fill(); g.strokeStyle = 'rgba(42,19,13,.35)'; g.lineWidth = 4; g.stroke(); g.restore(); };
  if (e.boca === 'sorrisinho') { g.beginPath(); g.moveTo(430, by - 6); g.quadraticCurveTo(520, by + 52, 604, by - 18); g.stroke(); dente(545, by + 26, 36, 36, 0.2); g.beginPath(); g.moveTo(430, by - 6); g.quadraticCurveTo(520, by + 52, 604, by - 18); g.stroke(); }
  if (e.boca === 'reta') { g.beginPath(); g.moveTo(440, by + 14); g.lineTo(584, by + 14); g.stroke(); }
  if (e.boca === 'torta') { g.beginPath(); g.moveTo(436, by + 26); g.quadraticCurveTo(530, by + 30, 590, by - 14); g.stroke(); }
  if (e.boca === 'triste') { g.beginPath(); g.moveTo(446, by + 38); g.quadraticCurveTo(512, by - 30, 578, by + 38); g.stroke(); }
  if (e.boca === 'o' || e.boca === 'riso') {
    const p = new Path2D();
    if (e.boca === 'o') p.ellipse(512, by + 22, 62, 78, 0, 0, 7);
    else { p.moveTo(384, by - 40); p.quadraticCurveTo(512, by - 12, 640, by - 40); p.bezierCurveTo(628, by + 140, 396, by + 140, 384, by - 40); p.closePath(); }
    g.fillStyle = '#571016'; g.fill(p); g.save(); g.clip(p);
    g.fillStyle = '#e8606a'; g.beginPath(); g.ellipse(512, by + (e.boca === 'o' ? 92 : 98), e.boca === 'o' ? 48 : 84, 46, 0, 0, 7); g.fill();
    if (e.boca === 'riso') { g.fillStyle = '#fffdf4'; g.fillRect(380, by - 44, 264, 46); }
    g.restore(); dente(e.boca === 'o' ? 528 : 548, by + (e.boca === 'o' ? -46 : -14), 42, e.boca === 'o' ? 34 : 50, 0.2);
    g.lineWidth = 12; g.strokeStyle = ink; g.stroke(p);
  }
}

function cabeca() {
  const G = new THREE.Group(), pele = plastic(C.pele, { roughness: 0.5, clearcoat: 0.2 });
  mesh(soft(H.a, H.b, H.c, { n: H.n, seg: 40 }), pele, 0, 0, 0, G);
  for (const s of [-1, 1]) mesh(soft(0.05, 0.1, 0.08, { n: 2.6, seg: 14 }), pele, s * 0.465, -0.05, 0.02, G);
  // adesivo do rosto moldado à frente da cabeça
  const N = 64, sx = 0.425, sy = 0.435, g = new THREE.PlaneGeometry(2 * sx, 2 * sy, N, N), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const q = 1 - Math.abs(p.getX(i) / H.a) ** H.n - Math.abs(p.getY(i) / H.b) ** H.n;
    p.setZ(i, H.c * Math.max(0, q) ** (1 / H.n) + 0.004);
  }
  g.computeVertexNormals();
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const face = mesh(g, plastic('#fff', { map: tex, transparent: true, roughness: 0.65, clearcoat: 0.08, polygonOffset: true, polygonOffsetFactor: -2 }), 0, 0, 0, G);
  face.castShadow = false;
  const cor = C, setRosto = e => { C = cor; desenhaRosto(cv.getContext('2d'), 1024, typeof e === 'string' ? ROSTOS[e] : e); tex.needsUpdate = true; };

  const cabelo = new THREE.Group(); cabelo.scale.set(0.775, 0.76, 0.84); cabelo.position.y = 0.015; G.add(cabelo); // desenhado na escala antiga da cabeça
  // cabelo: capacete + mechas grossas jogadas para o lado
  const mats = [C.cabelo, C.cabelo2, C.cabelo3].map(c => plastic(c, { roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.22, side: THREE.DoubleSide }));
  const r = rng(11), add = (a, b, c, w, o) => mesh(tuft(a, b, c, w, o), mats[Math.floor(r() * 3)], 0, 0, 0, cabelo);
  mesh(soft(0.655, 0.3, 0.54, { n: 4.5, seg: 30 }), mats[0], 0, 0.36, -0.045, cabelo);
  mesh(soft(0.645, 0.45, 0.2, { n: 4.5, seg: 24 }), mats[0], 0, 0.06, -0.36, cabelo);
  // franja repartida: mechas longas varrendo para o lado, em duas camadas
  for (const [x, dx, l, w, z] of [
    [-0.5, -0.12, 0.44, 0.15, 0.53], [-0.3, -0.16, 0.3, 0.16, 0.57], [-0.1, -0.15, 0.2, 0.15, 0.6],
    [0.06, 0.2, 0.18, 0.17, 0.61], [0.22, 0.22, 0.27, 0.18, 0.6], [0.4, 0.18, 0.36, 0.17, 0.56], [0.54, 0.1, 0.5, 0.14, 0.5],
    [-0.02, 0.07, 0.25, 0.1, 0.63], [-0.4, -0.02, 0.2, 0.12, 0.6], [0.34, 0.05, 0.19, 0.12, 0.62],
  ]) add(V(x * 0.8, 0.66, 0.2), V(x + dx * 0.3, 0.74, z + 0.13), V(x + dx, 0.5 - l, z), w, { up: V(0, 0.3, 1), flat: 0.45 });
  // laterais
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
    const z = 0.3 - i * 0.19;
    add(V(s * 0.45, 0.6, z), V(s * 0.82, 0.5, z), V(s * (0.67 + r() * 0.05), 0.06 - 0.1 * i - r() * 0.08, z - 0.04 - r() * 0.07), 0.14, { up: V(s, 0, 0), flat: 0.45 });
  }
  // nuca em duas camadas
  for (let i = 0; i < 6; i++) { const x = -0.5 + i * 0.2; add(V(x, 0.3, -0.42), V(x * 1.1, 0.05, -0.7), V(x * 1.05 + (r() - 0.5) * 0.15, -0.42 - r() * 0.1, -0.55), 0.15, { up: V(0, 0, -1) }); }
  for (let i = 0; i < 5; i++) { const x = -0.44 + i * 0.22; add(V(x * 0.7, 0.66, -0.25), V(x, 0.66, -0.74), V(x + (r() - 0.5) * 0.2, -0.02 - r() * 0.16, -0.66), 0.19, { up: V(0, 0.3, -1), flat: 0.45 }); }
  // topo: mechas saindo do redemoinho para todos os lados
  for (let i = 0; i < 15; i++) {
    const a = i / 15 * Math.PI * 2 + r() * 0.25, cx = Math.cos(a), cz = Math.sin(a), q = 0.42 + r() * 0.12;
    add(V(cx * 0.05, 0.66, -0.12 + cz * 0.05), V(cx * 0.42, 0.86 + r() * 0.06, -0.06 + cz * 0.4), V(cx * (q + 0.2), 0.52 + r() * 0.1, 0.02 + cz * (q + 0.16)), 0.19, { up: V(0, 1, 0), flat: 0.5 });
  }
  // redemoinho: três pontas em pé
  add(V(-0.02, 0.62, -0.15), V(-0.06, 0.9, -0.2), V(0.16, 0.95, -0.12), 0.1, { up: V(0, 0, 1) });
  add(V(0.08, 0.62, -0.18), V(0.13, 0.86, -0.2), V(0.33, 0.9, -0.14), 0.09, { up: V(0, 0, 1) });
  add(V(-0.12, 0.62, -0.18), V(-0.2, 0.84, -0.22), V(-0.13, 0.96, -0.16), 0.08, { up: V(0, 0, 1) });
  if (C.chuquinhas) for (const s of [-1, 1]) { // duas marias-chiquinhas
    mesh(new THREE.TorusGeometry(0.1, 0.045, 10, 20), plastic(C.tenis), s * 0.72, 0.3, -0.12, cabelo).rotation.y = Math.PI / 2;
    for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; add(V(s * 0.66, 0.3, -0.12), V(s * 1.12, 0.5 + 0.12 * Math.sin(a), -0.12 + 0.16 * Math.cos(a)), V(s * (1.1 + r() * 0.08), -0.3 - r() * 0.15, -0.12 + 0.16 * Math.cos(a)), 0.15); }
  }
  return { G, setRosto };
}

function mao(fist) {
  const G = new THREE.Group(), pele = plastic(C.pele, { roughness: 0.5, clearcoat: 0.2 });
  mesh(soft(0.14, 0.12, 0.1, { n: 3.5, seg: 16 }), pele, 0, -0.08, 0, G);
  const f = soft(1, 1, 1, { n: 2.8, seg: 12 });
  for (let i = 0; i < 4; i++) {
    const d = mesh(f, pele, 0, 0, 0, G);
    if (fist) { d.scale.set(0.135, 0.04, 0.06); d.position.set(0, -0.005 - i * 0.068, -0.115); }
    else { d.scale.set(0.038, 0.1, 0.052); d.position.set(-0.102 + i * 0.068, -0.2, 0.01); d.rotation.x = -0.25; }
  }
  const t = mesh(f, pele, fist ? 0.1 : -0.1, fist ? -0.13 : -0.11, fist ? -0.15 : 0.1, G);
  t.scale.set(0.045, fist ? 0.09 : 0.08, 0.048); t.rotation.z = fist ? 0.5 : 0.25;
  return G;
}

export function chave() { // argola em forma de casinha: é chave de porta
  const G = new THREE.Group(), m = plastic('#ffc23a', { metalness: 0.75, roughness: 0.25, emissive: '#ff9a1a', emissiveIntensity: 0.55 });
  const s = new THREE.Shape([[-0.15, 0], [0.15, 0], [0.15, 0.17], [0.2, 0.17], [0, 0.36], [-0.2, 0.17], [-0.15, 0.17]].map(a => new THREE.Vector2(...a)));
  s.holes.push(new THREE.Path([[-0.05, 0.055], [-0.05, 0.19], [0.05, 0.19], [0.05, 0.055]].map(a => new THREE.Vector2(...a))));
  mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelSize: 0.014, bevelThickness: 0.014, bevelSegments: 3 }), m, 0, 0, -0.025, G);
  mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.56, 20), m, 0, -0.27, 0, G);
  mesh(new THREE.TorusGeometry(0.045, 0.02, 12, 24), m, 0, -0.04, 0, G).rotation.x = Math.PI / 2;
  for (const [y, w] of [[-0.5, 0.13], [-0.4, 0.09]]) mesh(soft(w / 2, 0.032, 0.024, { n: 6, seg: 8 }), m, w / 2 + 0.01, y, 0, G);
  return G;
}

export function criarBeto(cores = {}) {
  C = { ...BASE, ...cores };
  const root = new THREE.Group(), j = {};
  const am = cloth(C.moletom), ba = cloth(C.barra), az = cloth(C.short), pele = plastic(C.pele, { roughness: 0.5, clearcoat: 0.2 });
  const couro = plastic(C.tenis, { roughness: 0.35 }), sola = plastic(C.sola, { roughness: 0.6 });
  const quadril = j.quadril = new THREE.Group(); quadril.position.y = 0.84; root.add(quadril);
  mesh(soft(0.555, 0.1, 0.315, { n: 5 }), az, 0, 0.07, 0, quadril);
  const tronco = j.tronco = new THREE.Group(); quadril.add(tronco);
  mesh(soft(0.585, 0.605, 0.335, { n: 6, seg: 34, deform: v => { v.x *= 1 + 0.008 * (v.y / 0.605); } }), am, 0, 0.67, 0, tronco);
  mesh(ribbed(0.612, 0.095, 0.365, 56, 0.022), ba, 0, 0.13, 0, tronco);
  // bolso canguru
  mesh(soft(0.34, 0.165, 0.05, { n: 5, deform: v => { if (v.y > 0) v.x *= 1 - v.y * 1.9; } }), am, 0, 0.41, 0.33, tronco);
  // capuz: gola grossa + bolsa nas costas
  const gola = mesh(new THREE.TorusGeometry(0.315, 0.075, 20, 48), am, 0, 1.25, -0.01, tronco); gola.rotation.x = Math.PI / 2 + 0.06; gola.scale.set(1.12, 0.84, 0.95);
  mesh(soft(0.37, 0.27, 0.15, { n: 2.8 }), am, 0, 1.06, -0.35, tronco).rotation.x = 0.18;
  // cordões
  for (const s of [-1, 1]) {
    const c = new THREE.CatmullRomCurve3([V(s * 0.15, 1.24, 0.31), V(s * 0.165, 1.15, 0.375), V(s * 0.155, 0.98, 0.36), V(s * 0.165, 0.84, 0.36)]);
    mesh(new THREE.TubeGeometry(c, 20, 0.021, 10), sola, 0, 0, 0, tronco);
    mesh(soft(0.032, 0.05, 0.032, { n: 3, seg: 8 }), couro, s * 0.165, 0.81, 0.36, tronco);
  }
  mesh(soft(0.292, 0.16, 0.25, { n: 4.5 }), pele, 0, 1.3, 0, tronco);
  const cab = cabeca(); j.cabeca = new THREE.Group(); j.cabeca.position.y = 1.285; cab.G.position.y = 0.49; j.cabeca.add(cab.G); tronco.add(j.cabeca);

  for (const [L, s] of [['D', -1], ['E', 1]]) {
    const o = j['ombro' + L] = new THREE.Group(); o.position.set(s * 0.862, 1.03, 0); tronco.add(o);
    const manga = (b, k) => soft(0.252, b, 0.258, { n: 4.2, seg: 30, deform: v => { const f = k * (1 + 0.018 * Math.sin(v.y * 30)); v.x *= f; v.z *= f; } });
    mesh(manga(0.33, 1), am, 0, -0.1, 0, o);
    for (const y of [-0.08, -0.19]) mesh(soft(0.261, 0.028, 0.267, { n: 4.2 }), sola, 0, y, 0, o);
    const c = j['cotovelo' + L] = new THREE.Group(); c.position.y = -0.3; o.add(c);
    mesh(manga(0.3, 1.04), am, 0, -0.17, 0, c);
    mesh(ribbed(0.278, 0.075, 0.28, 32, 0.03), ba, 0, -0.44, 0, c);
    const m = j['mao' + L] = new THREE.Group(); m.position.y = -0.455; c.add(m);
    const ab = mao(false), fe = mao(true); ab.scale.set(s * 1.7, 1.05, 1.6); fe.scale.set(-s * 1.55, 1.25, 1.5); fe.visible = false; m.add(ab, fe); m.userData = { ab, fe };

    const q = j['coxa' + L] = new THREE.Group(); q.position.set(s * 0.29, 0, 0); quadril.add(q);
    mesh(soft(0.275, 0.26, 0.3, { n: 5 }), az, 0, -0.14, 0, q);
    const jo = j['joelho' + L] = new THREE.Group(); jo.position.y = -0.38; q.add(jo);
    mesh(soft(0.285, 0.055, 0.31, { n: 4.5 }), cloth('#3d5c92'), 0, -0.01, 0, jo);
    mesh(soft(0.25, 0.18, 0.268, { n: 4 }), pele, 0, -0.1, 0, jo);
    mesh(ribbed(0.272, 0.065, 0.29, 34, 0.014), sola, 0, -0.13, 0, jo);
    // tênis
    const t = new THREE.Group(); t.position.set(0, -0.46, 0.05); t.scale.set(1.46, 1.16, 1.22); jo.add(t);
    mesh(soft(0.2, 0.045, 0.31, { n: 4 }), sola, 0, 0.045, 0.02, t);
    mesh(soft(0.185, 0.15, 0.285, { n: 3.2, deform: v => { if (v.z > 0 && v.y > 0) v.y *= 1 - 1.5 * v.z; } }), couro, 0, 0.14, 0.01, t);
    mesh(soft(0.155, 0.075, 0.1, { n: 2.8 }), sola, 0, 0.115, 0.235, t);
    for (let i = 0; i < 3; i++) mesh(soft(0.1, 0.017, 0.022, { n: 3, seg: 8 }), sola, 0, 0.265 - i * 0.027, 0.085 + i * 0.055, t).rotation.x = 0.5;
  }
  const setMao = (L, fechada) => { const u = j['mao' + L].userData; u.ab.visible = !fechada; u.fe.visible = fechada; };
  // pose: { junta: [x,y,z] }
  const pose = p => { for (const k in j) if (k !== 'quadril' || p[k]) j[k].rotation.set(...(p[k] ?? [0, 0, 0])); };
  cab.setRosto('normal');
  return { root, j, setRosto: cab.setRosto, setMao, pose };
}
