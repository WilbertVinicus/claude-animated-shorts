import * as THREE from 'three';
import { canvasTex } from './kit.js';
// fita de luz em espiral. prog 0..1 = quanto já apareceu
export function fita(cor, { raio = 1.2, y0 = 0.2, y1 = 4, voltas = 2, larg = 0.3, fase = 0, hdr = 1.6 } = {}) {
  const N = 160, pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = fase + t * voltas * 6.283, R = raio * (0.85 + 0.3 * Math.sin(t * 5)), y = y0 + (y1 - y0) * t, w = larg * Math.sin(Math.PI * t) ** 0.6;
    for (const s of [-1, 1]) { pos.push(Math.cos(a) * R, y + s * w, Math.sin(a) * R); uv.push(t, (s + 1) / 2); }
    if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const map = canvasTex(512, 64, (c, w, h) => { const q = [0.25, 0.9, 0.5, 1, 0.55, 0.95, 0.3, 0.7]; q.forEach((o, i) => { c.fillStyle = `rgba(255,255,255,${o})`; c.fillRect(0, i * 8, w, 7); }); });
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(hdr), map, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  m.userData.anima = (p, giro) => { const a = Math.max(0, p - 0.75), n = N * 6; g.setDrawRange(Math.floor(Math.min(1, a) * N) * 6, Math.max(0, Math.floor((Math.min(1, p) - Math.min(1, a)) * N) * 6)); m.rotation.y = giro; m.visible = p > 0.01 && a < 1; };
  return m;
}
const chamaTex = () => canvasTex(256, 384, (g) => {
  const f = (c, s) => { g.save(); g.translate(128, 372); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(10, -360); g.bezierCurveTo(0, -270, 112, -220, 112, -105); g.bezierCurveTo(112, -35, 60, 0, 0, 0); g.bezierCurveTo(-60, 0, -112, -35, -112, -110); g.bezierCurveTo(-112, -175, -70, -200, -66, -255); g.bezierCurveTo(-40, -235, -30, -215, -28, -195); g.bezierCurveTo(10, -240, 20, -300, 10, -360); g.fill(); g.restore(); };
  f('#f4511e', 1, 4); f('#ff9a1f', 0.72, 0); f('#ffe27a', 0.42, 0);
});
export function chama(tam = 1) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: chamaTex(), transparent: true, depthWrite: false, color: new THREE.Color(1.5, 1.3, 1.1) })); s.center.set(0.5, 0.1); s.scale.set(tam * 0.67, tam, 1); s.userData.tam = tam; return s;
}
export function brilho(cor = '#ffd36b', tam = 3) {
  const map = canvasTex(512, 512, g => {
    const q = g.createRadialGradient(256, 256, 0, 256, 256, 250); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.15, 'rgba(255,255,255,.55)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 512, 512);
    g.translate(256, 256); for (let i = 0; i < 12; i++) { g.rotate(Math.PI / 6); const L = i % 2 ? 250 : 180, k = g.createLinearGradient(0, 0, 0, L); k.addColorStop(0, 'rgba(255,255,255,.8)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.beginPath(); g.moveTo(-5, 0); g.lineTo(-20, L); g.lineTo(20, L); g.lineTo(5, 0); g.fill(); }
  });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: cor, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.setScalar(tam); return s;
}
// partículas determinísticas: pos(i,t)
export function particulas(n, cor, tam, pos) {
  const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(1.3) }), n), o = new THREE.Object3D(); m.frustumCulled = false;
  m.userData.anima = t => { for (let i = 0; i < n; i++) { const [x, y, z, s] = pos(i, t); o.position.set(x, y, z); o.scale.setScalar(Math.max(1e-4, s * tam)); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; };
  return m;
}
