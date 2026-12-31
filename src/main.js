import * as THREE from 'three';
import { LOCATIONS, ACTIVITIES, AVESH_DIALOGUES, DEFAULT_LETTERS } from './config.js';
import { buildCharacter, animateCharacter, buildPets } from './characters.js';
import { buildWorld } from './world.js';
import { audio } from './audio.js';

const SAVE_KEY = 'world_called_siya_save_v1';

const state = {
  playing: false,
  photoMode: false,
  timeOfDay: 19.5,
  autoTime: true,
  weather: 'clear',
  running: false,
  dancing: false,
  stars: 0,
  achievements: 0,
  wishes: [],
  letters: [...DEFAULT_LETTERS],
  timeline: [{ date: '2026-12-31', caption: 'Stepped into A World Called Siya — Chota Don!' }],
  aveshMood: 'Exploring',
  aveshTarget: new THREE.Vector3(2, 0, 38),
  aveshTimer: 0
};

try {
  const saved = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
  if (saved) Object.assign(state, saved, { playing: false, photoMode: false });
} catch {}

const $ = (id) => document.getElementById(id);
const toast = (msg) => {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add('hidden'), 2800);
};

const container = $('canvas-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 300);
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
container.appendChild(renderer.domElement);

$('loading-fill').style.width = '55%';
const world = buildWorld(scene);
const siya = buildCharacter('siya');
siya.position.set(0, 0, 42);
scene.add(siya);

const avesh = buildCharacter('avesh');
avesh.position.set(3.5, 0, 40);
scene.add(avesh);

const pets = buildPets();
pets.forEach((p, idx) => {
  p.position.set(-2 - idx * 1.4, 0, 43);
  scene.add(p);
});

$('loading-fill').style.width = '100%';
setTimeout(() => {
  $('loading-screen').classList.remove('active');
  $('main-menu').classList.add('active');
}, 450);

const keys = {};
let camYaw = 0;
let camPitch = 0.28;
let camDist = 7.5;
let joyVec = { x: 0, y: 0 };
let velY = 0;
let grounded = true;

window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'KeyE' && state.playing) triggerInteraction();
  if (e.code === 'Space' && grounded && state.playing) {
    velY = 8.2;
    grounded = false;
  }
});
window.addEventListener('keyup', (e) => (keys[e.code] = false));

let dragging = false, lastX = 0, lastY = 0;
renderer.domElement.addEventListener('pointerdown', (e) => {
  dragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
});
window.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  camYaw -= (e.clientX - lastX) * 0.0055;
  camPitch = Math.max(0.08, Math.min(0.95, camPitch + (e.clientY - lastY) * 0.0045));
  lastX = e.clientX;
  lastY = e.clientY;
});
window.addEventListener('pointerup', () => (dragging = false));
renderer.domElement.addEventListener('wheel', (e) => {
  camDist = Math.max(3.5, Math.min(18, camDist + e.deltaY * 0.01));
});

const joyZone = $('joystick-zone');
const joyKnob = $('joystick-knob');
let joyActive = false;
const updateJoy = (clientX, clientY) => {
  const rect = joyZone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  let dx = clientX - cx;
  let dy = clientY - cy;
  const maxR = 40;
  const d = Math.hypot(dx, dy);
  if (d > maxR) { dx = (dx / d) * maxR; dy = (dy / d) * maxR; }
  joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  joyVec = { x: dx / maxR, y: dy / maxR };
};
joyZone.addEventListener('pointerdown', (e) => { joyActive = true; updateJoy(e.clientX, e.clientY); });
window.addEventListener('pointermove', (e) => { if (joyActive) updateJoy(e.clientX, e.clientY); });
window.addEventListener('pointerup', () => {
  joyActive = false;
  joyKnob.style.transform = 'translate(0,0)';
  joyVec = { x: 0, y: 0 };
});

function saveProgress() {
  localStorage.setItem(SAVE_KEY, JSON.stringify({
    stars: state.stars,
    achievements: state.achievements,
    wishes: state.wishes,
    letters: state.letters,
    timeline: state.timeline,
    weather: state.weather
  }));
}

function teleportTo(locId) {
  const loc = LOCATIONS.find((l) => l.id === locId);
  if (!loc) return;
  siya.position.set(loc.x, 0, loc.z);
  avesh.position.set(loc.x + 2.8, 0, loc.z - 1.5);
  toast(`Arrived at ${loc.name}`);
  audio.playChime(520);
  closeAllModals();
}

function populateUI() {
  $('stat-stars').textContent = state.stars;
  $('stat-stars-total').textContent = world.collectibles.length;
  $('stat-achievements').textContent = state.achievements;

  $('map-grid').innerHTML = '';
  LOCATIONS.forEach((loc) => {
    const btn = document.createElement('button');
    btn.className = 'map-item';
    btn.innerHTML = `<strong>${loc.icon} ${loc.name}</strong><small>${loc.desc}</small>`;
    btn.onclick = () => teleportTo(loc.id);
    $('map-grid').appendChild(btn);
  });

  $('activities-grid').innerHTML = '';
  ACTIVITIES.forEach((act) => {
    const btn = document.createElement('button');
    btn.className = 'info-card';
    btn.innerHTML = `<strong>${act.icon} ${act.name}</strong><small>${act.desc}</small>`;
    btn.onclick = () => runActivity(act.id);
    $('activities-grid').appendChild(btn);
  });

  $('pets-grid').innerHTML = '';
  pets.forEach((p) => {
    const btn = document.createElement('button');
    btn.className = 'info-card';
    btn.innerHTML = `<strong>${p.userData.name}</strong><small>${p.userData.enabled ? 'Following you' : 'Resting'}</small>`;
    btn.onclick = () => {
      p.userData.enabled = !p.userData.enabled;
      p.visible = p.userData.enabled;
      populateUI();
      toast(`${p.userData.name} is now ${p.userData.enabled ? 'following you!' : 'resting.'}`);
    };
    $('pets-grid').appendChild(btn);
  });

  renderMemories();
}

function runActivity(id) {
  closeAllModals();
  if (id === 'dance') {
    state.dancing = !state.dancing;
    toast(state.dancing ? 'Dancing together!' : 'Stopped dancing.');
  } else if (id === 'fireworks') {
    launchFireworksShow();
  } else if (id === 'stargaze') teleportTo('observatory');
  else if (id === 'boat') teleportTo('lake');
  else if (id === 'movie') teleportTo('cinema');
  else if (id === 'ferris') teleportTo('amusement');
  else if (id === 'picnic') teleportTo('garden');
  else if (id === 'karaoke') teleportTo('music_garden');
  else if (id === 'icecream') teleportTo('wonderland');
  else if (id === 'flower') teleportTo('flower_paradise');
  else if (id === 'dinner') teleportTo('mansion');
  else if (id === 'swing') teleportTo('secret_garden');
}

function launchFireworksShow() {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      world.spawnFirework();
      audio.playFireworkPop();
    }, i * 380);
  }
  toast('Happy New Year 2027, Siya!');
}

function openDialogue(entry) {
  $('dialogue-box').classList.remove('hidden');
  $('dialogue-speaker').textContent = 'Avesh';
  $('dialogue-mood-tag').textContent = entry.mood;
  $('dialogue-text').textContent = entry.text;
  audio.speak(entry.text);

  const box = $('dialogue-choices');
  box.innerHTML = '';
  entry.choices.forEach((c) => {
    const b = document.createElement('button');
    b.className = 'btn-glass small';
    b.textContent = c.label;
    b.onclick = () => {
      $('dialogue-text').textContent = c.reply;
      audio.speak(c.reply);
      if (c.action === 'dance') state.dancing = true;
      if (c.action === 'fireworks') launchFireworksShow();
      if (c.teleport) teleportTo(c.teleport);
    };
    box.appendChild(b);
  });
}

function triggerInteraction() {
  const distAvesh = siya.position.distanceTo(avesh.position);
  if (distAvesh < 4.5) {
    const nyNow = new Date().getFullYear() >= 2027;
    const pool = AVESH_DIALOGUES.greeting;
    const entry = nyNow && Math.random() < 0.4 ? AVESH_DIALOGUES.newYear : pool[Math.floor(Math.random() * pool.length)];
    openDialogue(entry);
  }
}

function renderMemories() {
  $('letters-list').innerHTML = state.letters
    .map((l) => `<div class="letter-item"><h4>${l.title}</h4><p>${l.body}</p></div>`)
    .join('');
  $('timeline-list').innerHTML = state.timeline
    .map((t) => `<div class="letter-item"><h4>${t.date}</h4><p>${t.caption}</p></div>`)
    .join('');
  $('wishes-list').innerHTML = state.wishes
    .map((w) => `<div class="letter-item"><p>✨ ${w}</p></div>`)
    .join('');
}

$('form-letter').addEventListener('submit', (e) => {
  e.preventDefault();
  state.letters.unshift({ title: $('letter-title').value, body: $('letter-body').value });
  $('letter-title').value = '';
  $('letter-body').value = '';
  saveProgress();
  renderMemories();
  toast('Letter saved locally on this device.');
});

$('form-timeline').addEventListener('submit', (e) => {
  e.preventDefault();
  state.timeline.unshift({ date: $('timeline-date').value, caption: $('timeline-caption').value });
  $('timeline-caption').value = '';
  saveProgress();
  renderMemories();
  toast('Memory added locally.');
});

let db;
const req = indexedDB.open('SiyaWorldGallery', 1);
req.onupgradeneeded = (e) => e.target.result.createObjectStore('photos', { autoIncrement: true });
req.onsuccess = (e) => {
  db = e.target.result;
  loadPhotos();
};
function loadPhotos() {
  if (!db) return;
  const tx = db.transaction('photos', 'readonly');
  tx.objectStore('photos').getAll().onsuccess = (ev) => {
    const grid = $('gallery-grid');
    grid.innerHTML = '';
    ev.target.result.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'gallery-card';
      card.innerHTML = `<img src="${p.data}" alt="memory" /><p>${p.caption || 'Saved Memory'}</p>`;
      grid.appendChild(card);
    });
  };
}
$('photo-upload').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file || !db) return;
  const reader = new FileReader();
  reader.onload = () => {
    const tx = db.transaction('photos', 'readwrite');
    tx.objectStore('photos').add({ data: reader.result, caption: $('photo-caption').value });
    tx.oncomplete = () => {
      $('photo-caption').value = '';
      loadPhotos();
      toast('Photo saved on this device!');
    };
  };
  reader.readAsDataURL(file);
});

function updateCountdown() {
  const target = new Date('2027-01-01T00:00:00').getTime();
  const diff = target - Date.now();
  let text = 'Happy New Year 2027! ✨';
  if (diff > 0) {
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    text = `2027 in ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  $('menu-countdown').textContent = text;
  $('hud-ny-timer').textContent = text;
}
setInterval(updateCountdown, 1000);
updateCountdown();

function closeAllModals() {
  document.querySelectorAll('.modal').forEach((m) => m.classList.add('hidden'));
}
document.querySelectorAll('.close-modal').forEach((b) => (b.onclick = closeAllModals));
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.onclick = () => {
    const parent = btn.closest('.modal-card');
    parent.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    parent.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    parent.querySelector('#' + btn.dataset.tab).classList.add('active');
  };
});

$('btn-play').onclick = () => {
  audio.init();
  $('main-menu').classList.remove('active');
  $('hud').classList.remove('hidden');
  state.playing = true;
  launchFireworksShow();
};
$('btn-menu-memory').onclick = () => $('modal-memory').classList.remove('hidden');
$('btn-menu-settings').onclick = () => $('modal-settings').classList.remove('hidden');
$('btn-map').onclick = () => $('modal-map').classList.remove('hidden');
$('btn-memory').onclick = () => $('modal-memory').classList.remove('hidden');
$('btn-activities').onclick = () => $('modal-activities').classList.remove('hidden');
$('btn-settings').onclick = () => $('modal-settings').classList.remove('hidden');
$('btn-interact').onclick = triggerInteraction;
$('btn-close-dialogue').onclick = () => $('dialogue-box').classList.add('hidden');
$('btn-speak').onclick = () => audio.speak($('dialogue-text').textContent);
$('btn-sound').onclick = () => {
  audio.setEnabled(!audio.enabled);
  $('btn-sound').textContent = audio.enabled ? '🔊' : '🔇';
};
$('btn-jump').onclick = () => { if (grounded) { velY = 8.2; grounded = false; } };
$('btn-run').onclick = () => { state.running = !state.running; toast(state.running ? 'Sprint ON' : 'Walk mode'); };
$('btn-dance').onclick = () => { state.dancing = !state.dancing; };
$('btn-launch-fireworks').onclick = launchFireworksShow;
$('btn-make-wish').onclick = () => {
  const w = prompt('Write your wish for 2027:');
  if (w && w.trim()) {
    state.wishes.unshift(w.trim());
    saveProgress();
    renderMemories();
    launchFireworksShow();
  }
};
$('btn-photo').onclick = () => {
  state.photoMode = true;
  $('photo-mode-bar').classList.remove('hidden');
};
$('btn-exit-photo').onclick = () => {
  state.photoMode = false;
  $('photo-mode-bar').classList.add('hidden');
};
$('btn-capture-photo').onclick = () => {
  const a = document.createElement('a');
  a.download = `siya-world-${Date.now()}.png`;
  a.href = renderer.domElement.toDataURL('image/png');
  a.click();
};
$('btn-save-game').onclick = () => { saveProgress(); toast('Progress saved locally.'); };
$('btn-reset-game').onclick = () => {
  localStorage.removeItem(SAVE_KEY);
  location.reload();
};

document.querySelectorAll('[data-weather]').forEach((b) => {
  b.onclick = () => {
    state.weather = b.dataset.weather;
    $('hud-weather').textContent = b.textContent;
  };
});
$('time-slider').oninput = (e) => {
  state.timeOfDay = parseFloat(e.target.value);
  state.autoTime = false;
  $('auto-time').checked = false;
  const hh = Math.floor(state.timeOfDay);
  const mm = Math.floor((state.timeOfDay - hh) * 60);
  $('time-display').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
};
$('auto-time').onchange = (e) => (state.autoTime = e.target.checked);
$('setting-graphics').onchange = (e) => {
  const q = e.target.value;
  renderer.setPixelRatio(q === 'low' ? 1 : q === 'medium' ? Math.min(devicePixelRatio, 1.5) : Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = q !== 'low';
};
$('setting-audio').onchange = (e) => audio.setEnabled(e.target.checked);
$('setting-voice').onchange = (e) => (audio.voiceEnabled = e.target.checked);

populateUI();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());

  if (state.autoTime) {
    state.timeOfDay = (state.timeOfDay + dt * 0.08) % 24;
  }
  world.updateEnvironment(dt, state.timeOfDay, state.weather);

  let moveX = joyVec.x;
  let moveZ = joyVec.y;
  if (keys['KeyW'] || keys['ArrowUp']) moveZ -= 1;
  if (keys['KeyS'] || keys['ArrowDown']) moveZ += 1;
  if (keys['KeyA'] || keys['ArrowLeft']) moveX -= 1;
  if (keys['KeyD'] || keys['ArrowRight']) moveX += 1;

  const isRunning = state.running || keys['ShiftLeft'];
  let speed = 0;
  if (state.playing && !state.photoMode && (Math.abs(moveX) > 0.05 || Math.abs(moveZ) > 0.05)) {
    state.dancing = false;
    const len = Math.hypot(moveX, moveZ);
    moveX /= Math.max(1, len);
    moveZ /= Math.max(1, len);
    speed = isRunning ? 10.5 : 5.8;
    const sinY = Math.sin(camYaw);
    const cosY = Math.cos(camYaw);
    const vx = (moveX * cosY + moveZ * sinY) * speed * dt;
    const vz = (-moveX * sinY + moveZ * cosY) * speed * dt;
    siya.position.x += vx;
    siya.position.z += vz;
    siya.rotation.y = Math.atan2(vx, vz);

    const r = Math.hypot(siya.position.x, siya.position.z);
    if (r > 65) {
      siya.position.x *= 65 / r;
      siya.position.z *= 65 / r;
    }
  }

  velY -= 20 * dt;
  siya.position.y += velY * dt;
  if (siya.position.y <= 0) {
    siya.position.y = 0;
    velY = 0;
    grounded = true;
  }
  animateCharacter(siya, dt, speed, state.dancing);

  state.aveshTimer -= dt;
  const distToSiya = avesh.position.distanceTo(siya.position);
  if (state.aveshTimer <= 0) {
    const roll = Math.random();
    if (roll < 0.45) {
      state.aveshMood = 'Following';
      state.aveshTarget.copy(siya.position).add(new THREE.Vector3(2.4, 0, 1.5));
    } else if (roll < 0.75) {
      state.aveshMood = 'Exploring';
      const loc = LOCATIONS[Math.floor(Math.random() * 10)];
      state.aveshTarget.set(loc.x, 0, loc.z);
    } else {
      state.aveshMood = 'Chilling';
    }
    state.aveshTimer = 5 + Math.random() * 5;
    $('hud-avesh-mood').textContent = `Avesh: ${state.aveshMood}`;
  }
  let aveshSpeed = 0;
  if (state.aveshMood !== 'Chilling' && !state.dancing) {
    const dir = new THREE.Vector3().subVectors(state.aveshTarget, avesh.position);
    dir.y = 0;
    if (dir.length() > 1.2) {
      dir.normalize();
      aveshSpeed = 3.6;
      avesh.position.addScaledVector(dir, aveshSpeed * dt);
      avesh.rotation.y = Math.atan2(dir.x, dir.z);
    }
  }
  animateCharacter(avesh, dt, aveshSpeed, state.dancing);

  pets.forEach((p, idx) => {
    if (!p.userData.enabled) return;
    p.userData.phase += dt * 4;
    const target = new THREE.Vector3(
      siya.position.x - 1.6 - idx * 1.2,
      p.userData.isDragon ? 1.1 + Math.sin(p.userData.phase) * 0.25 : 0,
      siya.position.z + 1.4
    );
    p.position.lerp(target, dt * 2.5);
    p.lookAt(siya.position.x, p.position.y, siya.position.z);
  });

  world.collectibles.forEach((star) => {
    if (star.userData.collected) return;
    star.rotation.y += dt * 2;
    if (siya.position.distanceTo(star.position) < 2.2) {
      star.userData.collected = true;
      star.visible = false;
      state.stars++;
      state.achievements++;
      $('stat-stars').textContent = state.stars;
      $('stat-achievements').textContent = state.achievements;
      audio.playChime(880);
      saveProgress();
      toast(`Collected Star ${state.stars}/${world.collectibles.length}!`);
    }
  });

  let nearest = LOCATIONS[0];
  let bestD = Infinity;
  LOCATIONS.forEach((l) => {
    const d = Math.hypot(siya.position.x - l.x, siya.position.z - l.z);
    if (d < bestD) { bestD = d; nearest = l; }
  });
  $('hud-location').textContent = `${nearest.icon} ${nearest.name}`;

  if (state.playing && distToSiya < 4.5 && !state.photoMode) {
    $('btn-interact').classList.remove('hidden');
    $('interact-label').textContent = 'Talk to Avesh';
  } else {
    $('btn-interact').classList.add('hidden');
  }

  const targetCam = new THREE.Vector3(
    siya.position.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist,
    siya.position.y + 1.8 + Math.sin(camPitch) * camDist,
    siya.position.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist
  );
  camera.position.lerp(targetCam, 0.1);
  camera.lookAt(siya.position.x, siya.position.y + 1.4, siya.position.z);

  renderer.render(scene, camera);
}
animate();
