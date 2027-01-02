import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { criarBeto, chave } from './beto.js';
import { criarCozinha } from './cozinha.js';

const rend = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
rend.shadowMap.enabled = true; rend.shadowMap.type = THREE.PCFSoftShadowMap;
rend.toneMapping = THREE.ACESFilmicToneMapping; document.body.append(rend.domElement);
const env = new THREE.PMREMGenerator(rend).fromScene(new RoomEnvironment(), 0.04).texture;

function desenha(scene, cam, W, H, { bloom = 0.3, ao = true, exp = 1 } = {}) {
  rend.setSize(W, H); rend.toneMappingExposure = exp; cam.aspect = W / H; cam.updateProjectionMatrix();
  const c = new EffectComposer(rend, new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }));
  c.addPass(new RenderPass(scene, cam));
  if (ao) { const g = new GTAOPass(scene, cam, W, H); g.updateGtaoMaterial({ radius: 0.35, distanceExponent: 1.5, thickness: 0.4, scale: 1.1, samples: 16 }); c.addPass(g); }
  c.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), bloom, 0.6, 1)); c.addPass(new OutputPass()); c.render(); c.dispose();
  return rend.domElement.toDataURL('image/png');
}
function spot(cor, i, pos, alvo, ang = 0.6, sombra = true) {
  const l = new THREE.SpotLight(cor, i, 0, ang, 0.7, 2); l.position.set(...pos); l.target.position.set(...alvo); l.castShadow = sombra;
  l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -0.0004; l.shadow.normalBias = 0.02; l.shadow.radius = 5; l.shadow.camera.near = 0.3; l.shadow.camera.far = 20;
  return [l, l.target];
}
const camera = (fov, p, a) => { const c = new THREE.PerspectiveCamera(fov, 1, 0.1, 50); c.position.set(...p); c.lookAt(...a); return c; };
const RELAX = { ombroD: [0, 0, -0.05], ombroE: [0, 0, 0.05], cotoveloD: [-0.08, 0, 0], cotoveloE: [-0.08, 0, 0] };

function estudio(cor) {
  const s = new THREE.Scene(); s.background = new THREE.Color(cor); s.environment = env; s.environmentIntensity = 0.45;
  const f = new THREE.Mesh(new THREE.CircleGeometry(30, 48), new THREE.MeshStandardMaterial({ color: cor, roughness: 1 })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; s.add(f);
  s.add(...spot('#fff0d8', 190, [-3.5, 6, 6], [0, 1.3, 0], 0.7), ...spot('#9fc0ff', 120, [5, 4, -4], [0, 1.6, 0], 0.7, false));
  return s;
}

const CENAS = {
  cozinha() {
    const s = new THREE.Scene(); s.background = new THREE.Color('#0b1024'); s.environment = env; s.environmentIntensity = 0.16;
    s.add(criarCozinha(), new THREE.HemisphereLight('#5b78d8', '#3a2030', 0.75));
    s.add(...spot('#8fb0ff', 95, [-3.6, 5, 4.2], [0, 1.4, 0], 0.6));            // luar
    s.add(...spot('#ff9a40', 70, [1.5, 2.2, -4.9], [0.5, 0.9, 1], 0.7));        // luz do porão
    s.add(...spot('#6fa0ff', 120, [-3.2, 5.2, -1.6], [-0.2, 2.6, 0.3], 0.5, false), ...spot('#ffe2bd', 30, [3.6, 4.2, 6], [-0.1, 1.5, 0], 0.5, false)); // recorte do cabelo e preenchimento
    const lp = new THREE.PointLight('#ffb25e', 6, 7, 2); lp.position.set(1.3, 1.9, -3.5); s.add(lp);
    const b = criarBeto(); b.root.position.set(-0.42, 0, 0); b.root.rotation.y = 0.2; s.add(b.root);
    b.setRosto({ ab: 1.1, pup: 0.68, olhar: [-0.45, 0.35], sob: [-0.16, -34], boca: 'o' });
    b.pose({ ...RELAX, tronco: [-0.05, 0.05, 0.03], cabeca: [0.02, -0.16, 0.07], ombroD: [-0.35, 0, -0.22], cotoveloD: [-1.9, 0, 0.1], ombroE: [0.1, 0, 0.28], cotoveloE: [-0.55, 0, 0], coxaD: [0.12, 0, -0.06], coxaE: [-0.14, 0, 0.1], joelhoE: [0.1, 0, 0] });
    b.setMao('D', true);
    const k = chave(); k.scale.setScalar(1.35); k.position.set(0, -0.36, -0.1); k.rotation.set(Math.PI, 0.2, -0.1); b.j.maoD.add(k);
    const lk = new THREE.PointLight('#ffb02e', 0.7, 3, 2); lk.position.set(0, -0.6, -0.6); b.j.maoD.add(lk);
    return desenha(s, camera(34, [0.05, 2.0, 9.5], [-0.02, 1.8, 0]), 1080, 1920, { bloom: 0.22, exp: 1.2 });
  },
  corpo() {
    const s = estudio('#5c88b8');
    [[-2.5, 0], [0, 0.7], [2.5, Math.PI]].forEach(([x, r]) => { const b = criarBeto(); b.root.position.x = x; b.root.rotation.y = r; b.pose(RELAX); s.add(b.root); });
    return desenha(s, camera(24, [0, 2.3, 13.5], [0, 1.65, 0]), 1620, 1080, { bloom: 0.1 });
  },
  medida() { // frente, mesma altura de câmera da referência, para comparar proporções
    const s = estudio('#5c88b8'), b = criarBeto(); b.pose(RELAX); s.add(b.root);
    return desenha(s, camera(24, [0, 3.2, 10], [0, 1.6, 0]), 720, 1280, { bloom: 0.1 });
  },
  rostos() {
    const nomes = ['normal', 'susto', 'riso', 'tedio', 'desconfiado', 'triste'], out = document.createElement('canvas'); out.width = 1620; out.height = 1080;
    const g = out.getContext('2d'), s = estudio('#5c88b8'), b = criarBeto(); s.add(b.root); b.root.rotation.y = 0.12;
    const giro = { desconfiado: [0, 0.25, 0.06], triste: [0.12, 0, 0], riso: [-0.08, 0, -0.07], tedio: [0, 0, 0.05] };
    nomes.forEach((n, i) => { b.setRosto(n); b.pose({ ...RELAX, cabeca: giro[n] ?? [0, 0, 0] }); desenha(s, camera(24, [0, 2.75, 5], [0, 2.6, 0]), 540, 540, { bloom: 0.1 }); g.drawImage(rend.domElement, i % 3 * 540, Math.floor(i / 3) * 540); });
    return out.toDataURL('image/png');
  },
};
window.cena = n => CENAS[n]();
window.pronto = true;
