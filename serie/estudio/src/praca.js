import * as THREE from 'three';
import { soft, plastic, mesh, canvasTex, rng } from './kit.js';
// Praça da cidade, de dia
export function criarPraca() {
  const G = new THREE.Group(), r = rng(21), fosco = c => plastic(c, { roughness: 0.85, clearcoat: 0 });
  const ceu = canvasTex(4, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#1f74c9'); q.addColorStop(0.5, '#58aee8'); q.addColorStop(1, '#bfe6f5'); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  G.userData.ceu = ceu;
  const piso = canvasTex(1024, 1024, g => {
    g.fillStyle = '#a98a63'; g.fillRect(0, 0, 1024, 1024);
    for (let y = 0; y < 8; y++) for (let x = -1; x < 6; x++) { g.fillStyle = `hsl(${33 + r() * 6} 48% ${70 + r() * 7}%)`; g.beginPath(); g.roundRect(x * 205 + (y % 2) * 102 + 4, y * 128 + 4, 197, 120, 16); g.fill(); }
  }, { repeat: [7, 7] });
  const ch = mesh(new THREE.PlaneGeometry(40, 40), plastic('#fff', { map: piso, roughness: 0.9, clearcoat: 0 }), 0, 0, 0, G); ch.rotation.x = -Math.PI / 2;
  const nuvem = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.3, 2.4) }), folha = fosco('#3f9a3a'), folha2 = fosco('#58b144');
  const bola = new THREE.SphereGeometry(1, 20, 14);
  for (const [x, y, z, s] of [[-7, 10, -19, 1.2], [2.5, 12.5, -20, 1.5], [8, 9, -18, 1], [-1.5, 8.6, -21, 0.9]]) for (let i = 0; i < 5; i++) { const b = mesh(bola, nuvem, x + (i - 2) * s * 1.05, y + Math.sin(i * 2) * 0.2, z, G); b.scale.set(s * (1.15 - Math.abs(i - 2) * 0.25), s * (0.75 - Math.abs(i - 2) * 0.14), 0.5); b.castShadow = b.receiveShadow = false; }
  for (let i = 0; i < 9; i++) { const b = mesh(bola, i % 2 ? folha : folha2, -14 + i * 3.5, 0.4, -15, G); b.scale.set(3, 3 + r() * 1.6, 2); }
  const vidro = new THREE.MeshStandardMaterial({ color: '#2c5f86', roughness: 0.2 }), branco = fosco('#f6ead2');
  ['#e58a5b', '#f0c56a', '#7fb7b0', '#d9705f', '#9a8fc9'].forEach((c, i) => {
    const x = -8.4 + i * 4.2, h = 4 + (i * 7 % 3) * 0.7, H = new THREE.Group(); H.position.set(x, 0, -9 - Math.abs(i - 2) * -0.7); H.rotation.y = -(i - 2) * 0.13; G.add(H);
    mesh(soft(1.85, h / 2, 1.2, { n: 14, seg: 10 }), fosco(c), 0, h / 2, 0, H);
    const t = mesh(new THREE.ConeGeometry(2.75, 1.9, 4), fosco(['#a33b2c', '#b5533a', '#8a3a55', '#4a5f8f', '#a33b2c'][i]), 0, h + 0.9, 0, H); t.rotation.y = Math.PI / 4; t.scale.z = 0.8;
    for (const [a, b] of [[-0.9, h * 0.68], [0.9, h * 0.68], [1.0, h * 0.3]]) { mesh(soft(0.42, 0.55, 0.08, { n: 8, seg: 8 }), branco, a, b, 1.2, H); mesh(soft(0.32, 0.45, 0.08, { n: 8, seg: 8 }), vidro, a, b, 1.24, H); }
    mesh(soft(0.5, 0.9, 0.1, { n: 8, seg: 8 }), fosco('#6b3a1e'), -0.6, 0.9, 1.2, H);
  });
  // bandeirinhas
  const cores = ['#e8483a', '#f5b51c', '#3a9bd6', '#55b04a'].map(c => new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide }));
  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-0.2, 0, 0, 0.2, 0, 0, 0, -0.45, 0], 3)); tri.setIndex([0, 1, 2]); tri.computeVertexNormals();
  for (const [y, z] of [[5.2, -5.5], [6.1, -7]]) for (let i = 0; i < 22; i++) { const x = -6 + i * 0.57; mesh(tri, cores[i % 4], x, y - Math.cos(x / 6 * 1.5) * 0.7, z, G); }
  return G;
}
