import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

function createAnimeFaceTexture(eyeColor, blushColor = '#ff9bb8') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ffe5d9';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = blushColor;
  ctx.globalAlpha = 0.28;
  ctx.beginPath(); ctx.ellipse(72, 152, 22, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(184, 152, 22, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;

  const drawEye = (x) => {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.ellipse(x, 126, 24, 28, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = eyeColor;
    ctx.beginPath(); ctx.ellipse(x, 130, 17, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#0d0d1a';
    ctx.beginPath(); ctx.ellipse(x, 132, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(x - 6, 120, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 7, 138, 3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1d1629';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x, 128, 25, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  };
  drawEye(84);
  drawEye(172);

  ctx.strokeStyle = '#c46f7b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(128, 172, 14, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildCharacter(type = 'siya') {
  const root = new THREE.Group();
  const isSiya = type === 'siya';

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffe5d9, roughness: 0.65 });
  const faceMat = new THREE.MeshStandardMaterial({
    map: createAnimeFaceTexture(isSiya ? '#8b5cf6' : '#1e3a8a'),
    roughness: 0.55
  });

  const body = new THREE.Group();
  body.position.y = 1.1;
  root.add(body);

  const outfitColor = isSiya ? 0x1e1530 : 0x111521;
  const accentColor = isSiya ? 0x9d7bff : 0x2563eb;

  const torsoGeo = isSiya
    ? new THREE.CylinderGeometry(0.18, 0.28, 0.62, 16)
    : new THREE.BoxGeometry(0.42, 0.58, 0.24);
  const torso = new THREE.Mesh(torsoGeo, new THREE.MeshStandardMaterial({ color: outfitColor, roughness: 0.45 }));
  torso.castShadow = true;
  body.add(torso);

  const trim = new THREE.Mesh(
    new THREE.TorusGeometry(isSiya ? 0.18 : 0.17, 0.035, 8, 18),
    new THREE.MeshStandardMaterial({ color: accentColor, emissive: accentColor, emissiveIntensity: 0.25 })
  );
  trim.position.y = 0.28;
  trim.rotation.x = Math.PI / 2;
  body.add(trim);

  if (isSiya) {
    const skirt = new THREE.Mesh(
      new THREE.ConeGeometry(0.42, 0.48, 20),
      new THREE.MeshStandardMaterial({ color: 0x2d1b4e, roughness: 0.5 })
    );
    skirt.position.y = -0.34;
    skirt.castShadow = true;
    body.add(skirt);
    const hem = new THREE.Mesh(
      new THREE.TorusGeometry(0.4, 0.02, 8, 24),
      new THREE.MeshStandardMaterial({ color: 0xd8b4fe, emissive: 0x9d7bff, emissiveIntensity: 0.35 })
    );
    hem.position.y = -0.56;
    hem.rotation.x = Math.PI / 2;
    body.add(hem);
  } else {
    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.55, 0.27),
      new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4 })
    );
    strap.position.set(0.11, 0, 0);
    body.add(strap);
  }

  const head = new THREE.Group();
  head.position.y = 0.56;
  body.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 24), faceMat);
  skull.rotation.y = -Math.PI / 2;
  skull.castShadow = true;
  head.add(skull);

  const hairBaseColor = isSiya ? 0xeef2ff : 0x14161f;
  const hairHighlight = isSiya ? 0xc084fc : 0x3b82f6;
  const hairMat = new THREE.MeshStandardMaterial({ color: hairBaseColor, roughness: 0.35 });
  const highlightMat = new THREE.MeshStandardMaterial({ color: hairHighlight, emissive: hairHighlight, emissiveIntensity: 0.18 });

  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.255, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat);
  hairCap.position.y = 0.03;
  head.add(hairCap);

  if (isSiya) {
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.85, 0.16), hairMat);
    backHair.position.set(0, -0.32, -0.18);
    backHair.castShadow = true;
    head.add(backHair);

    for (let i = -1; i <= 1; i += 2) {
      const lock = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.015, 0.62, 8), highlightMat);
      lock.position.set(i * 0.2, -0.18, 0.06);
      head.add(lock);
    }
  } else {
    for (let i = 0; i < 8; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 6), i % 3 === 0 ? highlightMat : hairMat);
      const a = (i / 8) * Math.PI * 2;
      spike.position.set(Math.cos(a) * 0.17, 0.18, Math.sin(a) * 0.17);
      spike.rotation.z = -Math.cos(a) * 0.7;
      spike.rotation.x = Math.sin(a) * 0.7;
      head.add(spike);
    }
  }

  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * (isSiya ? 0.24 : 0.28), 0.24, 0);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.42, 6, 10), isSiya ? skinMat : new THREE.MeshStandardMaterial({ color: outfitColor }));
    arm.position.y = -0.24;
    arm.castShadow = true;
    pivot.add(arm);
    body.add(pivot);
    return pivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  const makeLeg = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.11, 0.78, 0);
    const leg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.078, 0.56, 6, 10),
      new THREE.MeshStandardMaterial({ color: isSiya ? 0x26173d : 0x111521, roughness: 0.5 })
    );
    leg.position.y = -0.34;
    leg.castShadow = true;
    pivot.add(leg);
    const shoe = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.1, 0.24),
      new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.4 })
    );
    shoe.position.set(0, -0.69, 0.05);
    pivot.add(shoe);
    root.add(pivot);
    return pivot;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.52, 24),
    new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.03;
  root.add(ring);

  const loader = new GLTFLoader();
  loader.load(
    `./assets/${type}.glb`,
    (gltf) => {
      body.visible = false;
      leftLeg.visible = false;
      rightLeg.visible = false;
      const model = gltf.scene;
      model.scale.setScalar(1);
      root.add(model);
    },
    undefined,
    () => {}
  );

  root.userData = { body, head, leftArm, rightArm, leftLeg, rightLeg, phase: Math.random() * 10, type };
  return root;
}

export function animateCharacter(char, dt, speed, isDancing = false) {
  const u = char.userData;
  u.phase += dt * (isDancing ? 7 : speed > 0.2 ? 9 : 2.5);

  if (isDancing) {
    u.body.position.y = 1.1 + Math.abs(Math.sin(u.phase)) * 0.14;
    u.body.rotation.y = Math.sin(u.phase * 0.5) * 0.6;
    u.leftArm.rotation.z = -1.1 + Math.sin(u.phase) * 0.5;
    u.rightArm.rotation.z = 1.1 + Math.cos(u.phase) * 0.5;
    u.leftLeg.rotation.x = Math.sin(u.phase) * 0.25;
    u.rightLeg.rotation.x = -Math.sin(u.phase) * 0.25;
  } else if (speed > 0.2) {
    const amp = Math.min(0.65, speed * 0.08);
    u.leftLeg.rotation.x = Math.sin(u.phase) * amp;
    u.rightLeg.rotation.x = -Math.sin(u.phase) * amp;
    u.leftArm.rotation.x = -Math.sin(u.phase) * amp * 0.7;
    u.rightArm.rotation.x = Math.sin(u.phase) * amp * 0.7;
    u.leftArm.rotation.z = 0;
    u.rightArm.rotation.z = 0;
    u.body.position.y = 1.1 + Math.abs(Math.cos(u.phase)) * 0.05;
    u.body.rotation.y = 0;
  } else {
    u.leftLeg.rotation.x *= 0.85;
    u.rightLeg.rotation.x *= 0.85;
    u.leftArm.rotation.x *= 0.85;
    u.rightArm.rotation.x *= 0.85;
    u.leftArm.rotation.z = -0.1 + Math.sin(u.phase) * 0.04;
    u.rightArm.rotation.z = 0.1 - Math.sin(u.phase) * 0.04;
    u.body.position.y = 1.1 + Math.sin(u.phase) * 0.025;
    u.body.rotation.y *= 0.9;
  }
}

export function buildPets() {
  const makePet = (name, color, isDragon = false) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.45, emissive: isDragon ? 0x5b21b6 : 0x000000, emissiveIntensity: 0.35 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.26, 6, 10), mat);
    body.rotation.x = Math.PI / 2;
    body.position.y = 0.28;
    body.castShadow = true;
    g.add(body);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 14), mat);
    head.position.set(0, 0.42, 0.22);
    g.add(head);

    if (isDragon) {
      for (const s of [-1, 1]) {
        const wing = new THREE.Mesh(
          new THREE.PlaneGeometry(0.32, 0.22),
          new THREE.MeshStandardMaterial({ color: 0xc084fc, side: THREE.DoubleSide, emissive: 0x9d7bff, emissiveIntensity: 0.5 })
        );
        wing.position.set(s * 0.24, 0.48, 0);
        wing.rotation.y = s * 0.5;
        g.add(wing);
      }
    } else {
      for (const s of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 6), mat);
        ear.position.set(s * 0.12, 0.58, 0.22);
        g.add(ear);
      }
    }

    g.userData = { name, isDragon, phase: Math.random() * 6, enabled: true };
    return g;
  };

  return [
    makePet('Snowy (Cat)', 0xf8fafc),
    makePet('Milo (Puppy)', 0xfde68a),
    makePet('Lumi (Baby Dragon)', 0xa78bfa, true)
  ];
}
