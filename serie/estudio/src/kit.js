import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const sgnpow = (v, p) => Math.sign(v) * Math.abs(v) ** p;

export const QUAL = { q: 1 }; // menos que 1 = malhas mais leves para vídeo

// Bloco macio (superelipsoide). n alto = mais quadrado. deform(v) ajusta cada vértice.
export function soft(a, b, c, { n = 5, seg = 24, deform } = {}) {
  seg = Math.max(6, Math.round(seg * QUAL.q));
  let g = new THREE.BoxGeometry(2, 2, 2, seg, seg, seg);
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  g = mergeVertices(g, 1e-4);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // distribui melhor os vértices nas quinas
    v.set(Math.sin(v.x * Math.PI / 4) * 1.4142, Math.sin(v.y * Math.PI / 4) * 1.4142, Math.sin(v.z * Math.PI / 4) * 1.4142);
    const t = (Math.abs(v.x) ** n + Math.abs(v.y) ** n + Math.abs(v.z) ** n) ** (-1 / n);
    v.multiplyScalar(t);
    v.set(v.x * a, v.y * b, v.z * c);
    if (deform) deform(v);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[2 * i] = p.getX(i) + p.getZ(i); uv[2 * i + 1] = p.getY(i); }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

// Punho/barra canelada
export const ribbed = (a, b, c, k = 26, d = 0.035) => soft(a, b, c, {
  n: 4, seg: 48, deform: v => { const s = 1 + d * Math.cos(Math.atan2(v.z / c, v.x / a) * k); v.x *= s; v.z *= s; },
});

// Mecha de cabelo: varredura por uma curva, com sulcos
export function tuft(p0, p1, p2, w, { flat = 0.55, ridges = 7, up = new THREE.Vector3(0, 0, 1) } = {}) {
  const curve = new THREE.QuadraticBezierCurve3(p0, p1, p2), L = 26, R = 42;
  const pos = [], idx = [];
  // largura da mecha = perpendicular ao plano da curva (constante, sem torção)
  const B = new THREE.Vector3().crossVectors(p1.clone().sub(p0), p2.clone().sub(p1));
  if (B.length() < 1e-4) B.crossVectors(curve.getTangent(0.5), up); B.normalize();
  for (let i = 0; i <= L; i++) {
    const t = i / L, c = curve.getPoint(t), T = curve.getTangent(t);
    const S = B, N = new THREE.Vector3().crossVectors(S, T).normalize();
    const r = w * (t < 0.3 ? Math.sin((0.02 + t / 0.3 * 0.98) * Math.PI / 2) ** 0.6 : Math.cos((t - 0.3) / 0.7 * Math.PI / 2) ** 0.8) + 0.001;
    for (let j = 0; j < R; j++) {
      const a = j / R * Math.PI * 2, m = 1 - 0.1 * Math.abs(Math.sin(a * ridges / 2)) ** 0.6;
      const q = c.clone().addScaledVector(S, Math.cos(a) * r * m).addScaledVector(N, Math.sin(a) * r * flat * m);
      pos.push(q.x, q.y, q.z);
    }
  }
  for (let i = 0; i < L; i++) for (let j = 0; j < R; j++) {
    const a = i * R + j, b = i * R + (j + 1) % R, c = a + R, d = b + R;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}

export function canvasTex(w, h, draw, { srgb = true, repeat } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
export function rng(s) { return () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296; }

let fab;
export const fabricBump = () => fab ??= canvasTex(256, 256, (g, w, h) => {
  const r = rng(7), im = g.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const k = 128 + 50 * Math.sin(x * Math.PI / 4) * Math.sin(y * Math.PI / 4) + r() * 50, i = 4 * (y * w + x);
    im.data[i] = im.data[i + 1] = im.data[i + 2] = k; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
}, { srgb: false, repeat: [3, 3] });

export const plastic = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, ...o });
export const cloth = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.85, sheen: 0.25, sheenRoughness: 0.5, sheenColor: new THREE.Color(color), bumpMap: fabricBump(), bumpScale: 0.6, ...o });

export function mesh(g, m, x = 0, y = 0, z = 0, parent) {
  const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true;
  parent?.add(o); return o;
}
export { sgnpow };
