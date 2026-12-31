import * as THREE from 'three';
import { LOCATIONS } from './config.js';

export function buildWorld(scene) {
  const hemiLight = new THREE.HemisphereLight(0xc8b6ff, 0x1a1530, 0.9);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xffeedd, 1.35);
  sunLight.position.set(35, 60, 25);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.left = -65;
  sunLight.shadow.camera.right = 65;
  sunLight.shadow.camera.top = 65;
  sunLight.shadow.camera.bottom = -65;
  scene.add(sunLight);

  const islandGeo = new THREE.CylinderGeometry(58, 66, 4, 48);
  const islandMat = new THREE.MeshStandardMaterial({ color: 0x2d4a3e, roughness: 0.9 });
  const island = new THREE.Mesh(islandGeo, islandMat);
  island.position.y = -2;
  island.receiveShadow = true;
  scene.add(island);

  const beach = new THREE.Mesh(
    new THREE.RingGeometry(44, 59, 48),
    new THREE.MeshStandardMaterial({ color: 0xe6cfa3, roughness: 0.95, side: THREE.DoubleSide })
  );
  beach.rotation.x = -Math.PI / 2;
  beach.position.y = 0.02;
  beach.receiveShadow = true;
  scene.add(beach);

  const oceanGeo = new THREE.PlaneGeometry(360, 360, 24, 24);
  const oceanMat = new THREE.MeshStandardMaterial({
    color: 0x0f2d5e,
    roughness: 0.18,
    metalness: 0.45,
    transparent: true,
    opacity: 0.92
  });
  const ocean = new THREE.Mesh(oceanGeo, oceanMat);
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.y = -0.35;
  scene.add(ocean);

  const lake = new THREE.Mesh(
    new THREE.CircleGeometry(10, 32),
    new THREE.MeshStandardMaterial({ color: 0x2ec4b6, roughness: 0.1, metalness: 0.65, emissive: 0x0d3b4c, emissiveIntensity: 0.35 })
  );
  lake.rotation.x = -Math.PI / 2;
  lake.position.set(18, 0.06, -8);
  scene.add(lake);

  const pathMat = new THREE.MeshStandardMaterial({ color: 0xd8b4fe, emissive: 0x7c3aed, emissiveIntensity: 0.45, roughness: 0.5 });
  const cross1 = new THREE.Mesh(new THREE.BoxGeometry(82, 0.08, 3), pathMat);
  cross1.position.set(0, 0.04, 10);
  scene.add(cross1);
  const cross2 = new THREE.Mesh(new THREE.BoxGeometry(3, 0.08, 78), pathMat);
  cross2.position.set(0, 0.04, 4);
  scene.add(cross2);

  const animatedProps = [];
  const makeBuilding = (x, z, w, h, d, color, roofColor = 0xffd97d) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const walls = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness: 0.55 })
    );
    walls.position.y = h / 2;
    walls.castShadow = true;
    walls.receiveShadow = true;
    g.add(walls);

    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(Math.max(w, d) * 0.78, h * 0.55, 4),
      new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.4 })
    );
    roof.position.y = h + h * 0.25;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    g.add(roof);

    const glowWin = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 0.35, h * 0.35),
      new THREE.MeshBasicMaterial({ color: 0xfff3b0, side: THREE.DoubleSide })
    );
    glowWin.position.set(0, h * 0.5, d / 2 + 0.05);
    g.add(glowWin);
    scene.add(g);
    return g;
  };

  makeBuilding(-24, 36, 8, 5, 6, 0x1e3a8a, 0x60a5fa);
  makeBuilding(24, 34, 8, 5.5, 6, 0x6d28d9, 0xf0abfc);
  makeBuilding(0, 10, 12, 7.5, 8, 0x312e81, 0xffd97d);
  makeBuilding(-30, 4, 7, 4.5, 6, 0x7c2d12, 0xffd97d);
  makeBuilding(0, -32, 6, 8, 6, 0x1e293b, 0x93c5fd);
  makeBuilding(26, -36, 10, 7, 8, 0x4c1d95, 0xfbbf24);
  makeBuilding(18, 22, 6, 5, 5, 0x5c3d2e, 0xd4a373);

  const ferris = new THREE.Group();
  ferris.position.set(34, 7, 8);
  const wheel = new THREE.Mesh(
    new THREE.TorusGeometry(5.5, 0.3, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0xff7b7b, emissive: 0xff4d6d, emissiveIntensity: 0.4 })
  );
  ferris.add(wheel);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.9, 0.9),
      new THREE.MeshStandardMaterial({ color: 0xffd97d, emissive: 0xffa600, emissiveIntensity: 0.3 })
    );
    cabin.position.set(Math.cos(a) * 5.5, Math.sin(a) * 5.5, 0);
    ferris.add(cabin);
  }
  scene.add(ferris);
  animatedProps.push({ obj: ferris, type: 'spinZ' });

  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(10, 5.5, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0x6366f1, emissiveIntensity: 0.45 })
  );
  screen.position.set(-18, 3.2, 24);
  screen.rotation.y = 0.5;
  scene.add(screen);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(6.5, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x2ec4b6, transparent: true, opacity: 0.32, emissive: 0x06b6d4, emissiveIntensity: 0.3 })
  );
  dome.position.set(0, 0, 62);
  scene.add(dome);

  const treePositions = [];
  for (let i = 0; i < 65; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = 16 + Math.random() * 34;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    if (Math.hypot(x, z - 10) < 10) continue;
    treePositions.push([x, z]);
  }
  treePositions.forEach(([x, z], idx) => {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.32, 2.2, 6),
      new THREE.MeshStandardMaterial({ color: 0x4a3222 })
    );
    trunk.position.set(x, 1.1, z);
    scene.add(trunk);
    const crownColor = x < -25 && z < -20 ? 0xcffafe : idx % 3 === 0 ? 0xf9a8d4 : 0x34d399;
    const crown = new THREE.Mesh(
      new THREE.ConeGeometry(1.5, 3.2, 7),
      new THREE.MeshStandardMaterial({ color: crownColor, roughness: 0.7 })
    );
    crown.position.set(x, 3.2, z);
    crown.castShadow = true;
    scene.add(crown);
  });

  LOCATIONS.forEach((loc) => {
    const beacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.2, 12),
      new THREE.MeshBasicMaterial({ color: loc.color })
    );
    beacon.position.set(loc.x, 0.12, loc.z);
    scene.add(beacon);

    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.35),
      new THREE.MeshBasicMaterial({ color: loc.color })
    );
    orb.position.set(loc.x, 2.2, loc.z);
    scene.add(orb);
    animatedProps.push({ obj: orb, type: 'bob', baseY: 2.2, phase: Math.random() * 6 });
  });

  const collectibles = [];
  const starGeo = new THREE.OctahedronGeometry(0.45);
  const starMat = new THREE.MeshStandardMaterial({ color: 0xffd97d, emissive: 0xfbbf24, emissiveIntensity: 0.9 });
  for (let i = 0; i < 12; i++) {
    const loc = LOCATIONS[i % LOCATIONS.length];
    const star = new THREE.Mesh(starGeo, starMat);
    star.position.set(loc.x + 2.5, 1.5, loc.z + 2.5);
    star.userData = { collected: false, id: i };
    scene.add(star);
    collectibles.push(star);
  }

  const starVerts = [];
  for (let i = 0; i < 900; i++) {
    const r = 130 + Math.random() * 40;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.48;
    starVerts.push(r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
  }
  const starsGeo = new THREE.BufferGeometry();
  starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVerts, 3));
  const skyStars = new THREE.Points(starsGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.85, transparent: true, opacity: 0.9 }));
  scene.add(skyStars);

  const wCount = 700;
  const wVerts = [];
  for (let i = 0; i < wCount; i++) {
    wVerts.push((Math.random() - 0.5) * 110, Math.random() * 45, (Math.random() - 0.5) * 110);
  }
  const wGeo = new THREE.BufferGeometry();
  wGeo.setAttribute('position', new THREE.Float32BufferAttribute(wVerts, 3));
  const weatherParticles = new THREE.Points(
    wGeo,
    new THREE.PointsMaterial({ color: 0xbbe1ff, size: 0.35, transparent: true, opacity: 0.7 })
  );
  weatherParticles.visible = false;
  scene.add(weatherParticles);

  const fireworks = [];
  const spawnFirework = () => {
    const count = 48;
    const pos = new Float32Array(count * 3);
    const vels = [];
    const origin = new THREE.Vector3((Math.random() - 0.5) * 50, 18 + Math.random() * 14, (Math.random() - 0.5) * 40);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = origin.x;
      pos[i * 3 + 1] = origin.y;
      pos[i * 3 + 2] = origin.z;
      const a = Math.random() * Math.PI * 2;
      const e = Math.random() * Math.PI - Math.PI / 2;
      const sp = 6 + Math.random() * 6;
      vels.push(new THREE.Vector3(Math.cos(a) * Math.cos(e) * sp, Math.sin(e) * sp, Math.sin(a) * Math.cos(e) * sp));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const color = new THREE.Color().setHSL(Math.random(), 0.9, 0.65);
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ color, size: 0.75, transparent: true, opacity: 1 }));
    scene.add(pts);
    fireworks.push({ pts, vels, age: 0 });
  };

  const updateEnvironment = (dt, timeOfDay, weather) => {
    const isNight = timeOfDay < 6 || timeOfDay > 19;
    const isSunset = (timeOfDay >= 17 && timeOfDay <= 19) || (timeOfDay >= 6 && timeOfDay <= 8);
    const targetBg = isNight ? new THREE.Color(0x0b0b1f) : isSunset ? new THREE.Color(0x4a2545) : new THREE.Color(0x60a5fa);
    scene.background = targetBg;
    scene.fog = new THREE.FogExp2(targetBg.getHex(), weather === 'storm' ? 0.015 : 0.0085);
    sunLight.intensity = isNight ? 0.45 : isSunset ? 0.95 : 1.45;
    hemiLight.intensity = isNight ? 0.55 : 0.95;
    skyStars.material.opacity = isNight ? 0.95 : 0.1;

    animatedProps.forEach((p) => {
      if (p.type === 'spinZ') p.obj.rotation.z += dt * 0.25;
      if (p.type === 'bob') {
        p.phase += dt * 2.2;
        p.obj.position.y = p.baseY + Math.sin(p.phase) * 0.3;
        p.obj.rotation.y += dt * 1.2;
      }
    });

    if (weather === 'clear') {
      weatherParticles.visible = false;
    } else {
      weatherParticles.visible = true;
      weatherParticles.material.color.setHex(weather === 'snow' ? 0xffffff : 0x93c5fd);
      const arr = weatherParticles.geometry.attributes.position.array;
      const fallSpeed = weather === 'snow' ? 4 : weather === 'storm' ? 24 : 16;
      for (let i = 1; i < arr.length; i += 3) {
        arr[i] -= fallSpeed * dt;
        if (arr[i] < 0) arr[i] = 42;
      }
      weatherParticles.geometry.attributes.position.needsUpdate = true;
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
      const f = fireworks[i];
      f.age += dt;
      const arr = f.pts.geometry.attributes.position.array;
      for (let j = 0; j < f.vels.length; j++) {
        f.vels[j].y -= 4.5 * dt;
        arr[j * 3] += f.vels[j].x * dt;
        arr[j * 3 + 1] += f.vels[j].y * dt;
        arr[j * 3 + 2] += f.vels[j].z * dt;
      }
      f.pts.geometry.attributes.position.needsUpdate = true;
      f.pts.material.opacity = Math.max(0, 1 - f.age / 2.2);
      if (f.age > 2.2) {
        scene.remove(f.pts);
        f.pts.geometry.dispose();
        fireworks.splice(i, 1);
      }
    }
  };

  return { collectibles, spawnFirework, updateEnvironment };
}
