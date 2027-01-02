import * as THREE from 'three';
import { soft, plastic, mesh, canvasTex, rng } from './kit.js';

const box = (w, h, d, m, x, y, z, p, n = 14) => mesh(soft(w / 2, h / 2, d / 2, { n, seg: 10 }), m, x, y, z, p);

export function criarCozinha() {
  const G = new THREE.Group(), r = rng(5);
  const piso = canvasTex(1024, 1024, (g, W) => {
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      g.fillStyle = (x + y) % 2 ? `hsl(18 45% ${34 + r() * 5}%)` : `hsl(36 48% ${66 + r() * 6}%)`; g.fillRect(x * 128, y * 128, 128, 128);
      g.strokeStyle = '#2b1a1a'; g.lineWidth = 6; g.strokeRect(x * 128, y * 128, 128, 128);
    }
  }, { repeat: [2, 2] });
  const fl = mesh(new THREE.PlaneGeometry(12, 12), plastic('#fff', { map: piso, roughness: 0.75, clearcoat: 0 }), 0, 0, 3.72, G); fl.rotation.x = -Math.PI / 2;
  const azulejo = canvasTex(1024, 1024, (g) => {
    g.fillStyle = '#1d5a63'; g.fillRect(0, 0, 1024, 1024);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = `hsl(${184 + r() * 8} 48% ${44 + r() * 6}%)`; g.beginPath(); g.roundRect(x * 128 + 5, y * 128 + 5, 118, 118, 12); g.fill(); }
  }, { repeat: [1, 1] });
  const pared = plastic('#3f7f8c', { roughness: 0.9, clearcoat: 0 }), tile = plastic('#fff', { map: azulejo, roughness: 0.3 });
  const mad = plastic('#8a4a22', { roughness: 0.6 }), madE = plastic('#5f3016', { roughness: 0.6 }), creme = plastic('#f1e2c2', { roughness: 0.45 }), ferro = plastic('#33343f', { roughness: 0.35, metalness: 0.4 });
  // parede do fundo com vão: x de 0.55 a 2.0, altura 2.75
  const Z = -2.2, parede = (x0, x1, y0, y1, m) => {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, 0.3), p = g.attributes.position, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) + (x0 + x1) / 2) / 2.4, (p.getY(i) + (y0 + y1) / 2) / 2.4);
    mesh(g, m, (x0 + x1) / 2, (y0 + y1) / 2, Z - 0.15, G);
  };
  parede(-5, 0.55, 0, 1.9, tile); parede(-5, 0.55, 1.9, 2.75, pared); parede(2, 5, 0, 1.9, tile); parede(2, 5, 1.9, 2.75, pared); parede(-5, 5, 2.75, 6, pared);
  box(4.55, 0.1, 0.1, mad, -1.75, 1.93, Z + 0.03, G); box(3, 0.1, 0.1, mad, 3.55, 1.93, Z + 0.03, G);
  // pedaço de parede falso que esconde a passagem; desce no chão quando a chave encosta
  const porta = new THREE.Group(); G.add(porta); porta.visible = false; G.userData.porta = porta;
  for (const [y0, y1, m] of [[0, 1.9, tile], [1.9, 3.12, pared]]) {
    const g = new THREE.BoxGeometry(2.3, y1 - y0, 0.1), p = g.attributes.position, u = g.attributes.uv;
    for (let i = 0; i < p.count; i++) u.setXY(i, (p.getX(i) + 1.28) / 2.4, (p.getY(i) + (y0 + y1) / 2) / 2.4);
    mesh(g, m, 1.28, (y0 + y1) / 2, Z + 0.2, porta);
  }
  box(2.3, 0.1, 0.1, mad, 1.28, 1.93, Z + 0.27, porta);
  // tijolos irregulares em volta da passagem
  const tij = ['#b5533a', '#a2452f', '#c4684a'].map(c => plastic(c, { roughness: 0.8, clearcoat: 0 }));
  for (let y = 0.11; y < 2.9; y += 0.215) for (const s of [0, 1]) { const w = 0.24 + r() * 0.16; box(w, 0.19, 0.4, tij[Math.floor(r() * 3)], s ? 2 - 0.05 + w / 2 : 0.55 + 0.05 - w / 2, y, Z - 0.08, G, 7); }
  for (let x = 0.5; x < 2.2; x += 0.26) box(0.23, 0.26 + r() * 0.1, 0.4, tij[Math.floor(r() * 3)], x, 2.84, Z - 0.08, G, 7);
  // porão: escada descendo
  const ped = plastic('#b98a58', { roughness: 0.9, clearcoat: 0 });
  for (const x of [0.5, 2.05]) mesh(new THREE.BoxGeometry(0.1, 6, 5), ped, x, 0.2, Z - 2.8, G);
  mesh(new THREE.BoxGeometry(1.7, 6, 0.1), ped, 1.27, -0.5, Z - 4.4, G);
  const teto = mesh(new THREE.BoxGeometry(1.7, 0.1, 5), ped, 1.27, 2.75, Z - 2.5, G); teto.rotation.x = -0.2;
  for (let i = 0; i < 10; i++) box(1.5, 0.2, 0.36, mad, 1.27, -0.1 - i * 0.2, Z - 0.42 - i * 0.32, G, 8);
  // corrimão e rodapé na diagonal: mostram que a escada desce
  for (const x of [0.62, 1.93]) for (const [y, e] of [[0.95, 0.09], [0.12, 0.2]]) { const c = box(0.08, e, 4.4, madE, x, y - 1.25, Z - 2.1, G, 8); c.rotation.x = -0.56; }
  for (let i = 0; i < 6; i++) box(0.05, 0.85, 0.05, madE, 1.93, 0.42 - i * 0.38, Z - 0.35 - i * 0.6, G, 8);
  // desenhos de criança na parede do fundo
  const des = canvasTex(512, 512, g => {
    g.fillStyle = '#f6ecd2'; for (const [x, y, a] of [[40, 50, -0.06], [270, 30, 0.07], [150, 270, 0.03]]) {
      g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#f6ecd2'; g.fillRect(0, 0, 200, 210); g.lineWidth = 8; g.lineCap = 'round';
      ['#2d6fb8', '#e07a26', '#e0a81a'].forEach((c, k) => { const X = 42 + k * 58; g.strokeStyle = c; g.beginPath(); g.arc(X, 70, 20, 0, 7); g.moveTo(X, 92); g.lineTo(X, 145); g.lineTo(X - 14, 180); g.moveTo(X, 145); g.lineTo(X + 14, 180); g.moveTo(X - 20, 112); g.lineTo(X + 20, 112); g.stroke(); });
      g.strokeStyle = '#b3201f'; g.lineWidth = 9; g.beginPath(); for (let i = 0; i < 9; i++) g.lineTo(134 + (i % 2) * 48, 44 + i * 6); g.stroke(); g.restore();
    }
  });
  const dm = mesh(new THREE.PlaneGeometry(1.05, 1.05), plastic('#fff', { map: des, transparent: true, clearcoat: 0, roughness: 0.9 }), 1.32, 1.05, Z - 4.34, G); dm.castShadow = false;
  // lâmpada pendurada
  const bulbo = mesh(new THREE.SphereGeometry(0.1, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 3.6, 1.5) }), 1.3, 2.05, Z - 1.6, G); bulbo.castShadow = false;
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.9), ferro, 1.3, 2.55, Z - 1.6, G);
  // fogão empurrado para o lado
  const f = new THREE.Group(); f.position.set(-0.75, 0, Z + 0.62); f.rotation.y = 0.2; G.add(f);
  box(1.15, 1.1, 0.95, creme, 0, 0.6, 0, f); box(1.2, 0.08, 1, ferro, 0, 1.18, 0, f, 8); box(0.85, 0.5, 0.06, ferro, 0, 0.5, 0.47, f, 8);
  box(0.75, 0.05, 0.06, plastic('#d9a441', { metalness: 0.7, roughness: 0.3 }), 0, 0.84, 0.53, f, 4);
  for (let i = 0; i < 4; i++) mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.07, 20), plastic('#d8352a'), -0.36 + i * 0.24, 1.02, 0.49, f).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) mesh(new THREE.TorusGeometry(0.17, 0.028, 10, 28), ferro, s * 0.28, 1.235, 0, f).rotation.x = Math.PI / 2;
  // panela
  mesh(new THREE.CylinderGeometry(0.23, 0.2, 0.28, 36), plastic('#c8452f', { roughness: 0.25 }), -0.28, 1.39, 0, f); mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.04, 36), ferro, -0.28, 1.55, 0, f); mesh(new THREE.SphereGeometry(0.045), ferro, -0.28, 1.61, 0, f);
  // armário + janela com lua
  box(1.3, 1.05, 0.9, madE, -2.25, 0.55, Z + 0.5, G); box(1.4, 0.1, 1, creme, -2.25, 1.12, Z + 0.5, G, 8);
  const ceu = canvasTex(256, 256, g => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, '#31509e'); q.addColorStop(1, '#7fa6e8'); g.fillStyle = q; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff8dc'; g.beginPath(); g.arc(160, 86, 34, 0, 7); g.fill(); for (let i = 0; i < 14; i++) g.fillRect(r() * 256, r() * 256, 3, 3); });
  const jan = mesh(new THREE.PlaneGeometry(1.1, 1.3), new THREE.MeshBasicMaterial({ map: ceu }), -1.35, 3.1, Z + 0.02, G); jan.castShadow = false;
  for (const x of [-1.92, -1.35, -0.78]) box(x === -1.35 ? 0.06 : 0.12, 1.5, 0.12, mad, x, 3.1, Z + 0.06, G, 8);
  for (const y of [2.4, 3.1, 3.8]) box(1.3, y === 3.1 ? 0.06 : 0.12, 0.14, mad, -1.35, y, Z + 0.06, G, 8);
  // utensílios pendurados
  box(1.5, 0.07, 0.07, ferro, 2.95, 3.15, Z + 0.1, G, 6);
  for (let i = 0; i < 3; i++) { box(0.05, 0.5, 0.04, mad, 2.5 + i * 0.4, 2.85, Z + 0.1, G, 6); mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 30), plastic(['#d9a441', '#c8452f', '#c9ccd6'][i], { metalness: 0.5, roughness: 0.3 }), 2.5 + i * 0.4, 2.5, Z + 0.12, G).rotation.x = Math.PI / 2; }
  return G;
}
