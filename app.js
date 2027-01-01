/* Qwerty's New Year, the catching-up edition. Everything you might want to reword is in WORDS, just below (the letter is in index.html).
   Friend's name comes from the end of the link: …#maya or …#maya-and-tom */
const WORDS = {
  title: 'Happy New Year!',
  // shown when Qwerty wakes up
  meet: "Meet Qwerty, Ina's beloved pet African pygmy hedgehog. He'll be your host.",
  // the opening: how much of the postcard is written (0-2), what Ina says (wish), what Qwerty types ("<" is a backspace), and the button
  post: [
    { screen: 0, wish: "Hi, it's Ina! It may or may not have been a while, but I wanted to say hello and send you something that might make you smile.", say: 'i licked the stamp. it was not a snack', button: 'Hello!' },
    { screen: 1, wish: "If this has reached you, it's because you've been in my thoughts. I'm really glad I know you.", say: 'i can confirm. your name came up', button: 'Likewise' },
    { screen: 2, wish: 'Happy New Year! I hope 2027 is full of good things for you.', say: 'stamped and delivered. i did the stamping', button: "What's new?" },
  ],
  job: { wish: "It's been a full year, so here are seven quick updates. After that, Qwerty has to go up and swap the 6 for a 7.", say: 'wait. i have to do what', button: "Let's hear them" },
  first: { wish: "I'll start with the big one. Press the 7.", say: 'seven. i will need one of those later' },
  // key to press, the update, what Qwerty types, which side the camera leans, where Qwerty sits: [row, offset from key] or a ride
  steps: [
    { key: '7', set: 'brit', side: -1, ride: 1, shift: .2, wish: 'Update 7: I became a British citizen!', say: 'i have put the kettle on' },
    { key: '6', set: 'malta', side: 1, ride: 1, wish: 'Update 6: I spent three months in Malta, for a startup accelerator.', say: 'i have seen the beach photos',
      more: { set: 'isle', seat: [2, 1.6], button: 'And weekends?', wish: 'At weekends I explored the rest of the island. I can recommend the views.', say: 'my human wore all the hats. i was not offered one' } },
    { key: '5', set: 'kart', side: 1, ride: 1, wish: 'Update 5: I went go-karting with my startup team. Officially, it was team building.', say: 'nobody checked my licence' },
    { key: '4', set: 'skate', side: -1, seat: [2, 1.15], wish: "Update 4: I've been doing more roller skating.", say: 'eight wheels each. greedy' },
    { key: '3', set: 'usa', side: 1, seat: [2, 1.55], wish: 'Update 3: I saw San Francisco for the first time, and went on a US road trip.', say: 'i offered to drive. they said no',
      more: { set: 'asia', seat: [2, 1.55], button: 'Where else?', wish: 'I also visited family in Malaysia and Singapore. Twice!', say: 'nobody warned me about the dinosuar<<<<aur' } },
    { key: '2', set: 'print', side: 1, seat: [2, 1.6], shift: .3, wish: 'Update 2: I got a 3D printer, and a new obsession. Yes, that is a real shoe.', say: 'it is printing another me. i was not consulted' },
    { key: '1', set: 'gym', side: -1, seat: [2, 1.3], shift: .75, wish: 'Update 1: my 2026 resolution was to deadlift 80 kilos, and I did it!', say: 'that is 200 hedgehogs. i did the maths' },
  ],
  // the rest of key 1
  handstand: { button: "And 2025's?", wish: 'My 2025 resolution was a handstand. That one is still in progress.', say: 'legs go up. legs come down. repaet<<<eat' },
  topple: { button: 'Nearly!', label: "Qwerty's attempt", wish: 'Meanwhile, Qwerty has made excellent progress.', say: 'full rotation. stuck the landing. the judges were all me' },
  bath: { button: '10 out of 10', label: 'Zero-gravity training', wish: "Qwerty has also been training for the big job.", say: 'i was very brave. nobody clapped' },
  push: 'The 6 is stuck. Help Qwerty push. Every push is a New Year wish for you.',
  // one wish per push; the next push after the last one frees the 6
  wishes: [
    ['I wish you deep sleep, big laughs and very good snacks.', 'boop'],
    ['I wish you wild adventures, short queues and excellent company.', 'it is stcuk<<<uck'],
    ['And I hope we get to catch up more in person in 2027.', 'one more boop'],
  ],
  taps: {
    post: 'i like this bit', brit: 'mind the gap', malta: 'it was mostly work apparently', kart: 'FASTER', skate: 'again again', isle: 'ding dong', usa: 'beep beep', asia: 'i do not like how it looked at me', print: 'stop making more of me', gym: 'light work',
    bath: 'thank you. finally', lights: 'ooh. do it again', market: 'the lanterns are not snacks. i checked', sofa: 'yes that is my good side', jewel: 'get a room',
  },
  special: { SNACK: 'yes please', NAP: 'dont tempt me', BOOP: 'rude. again', OOPS: 'i press that one a lot', PAW: 'high four', '♥': 'you too', ZZZ: 'five more minutes', HI: 'hi', '!': '!!!!!!!', ' ': 'the big one. good choice' },
  // the buttons in the letter: what the firework spells, what Ina answers
  picks: {
    coffee: ['Coffee', "Yes please. The first round is on me."],
    dinner: ['Dinner', 'Perfect. You pick the place, I will bring the appetite.'],
    walk: ['A walk', 'Lovely. Qwerty will sit this one out.'],
    gig: ['A gig', 'Yes! Send me a band, any band.'],
    squash: ['Squash', 'You serve. I will run into the wall.'],
    skate: ['Roller skating', 'Eight wheels each. No brakes.'],
  },
};

const $ = id => document.getElementById(id);
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(pointer: coarse)').matches;

/* ---------- who is it for ---------- */
let friend = '';
function readName() {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch {}
  h = h.replace(/[^\p{L}\p{N} '-]/gu, '').slice(0, 40).replace(/[-\s]+/g, ' ').trim();
  friend = h.split(' ').filter(Boolean).map(w => /^and$/i.test(w) ? '&' : w[0].toUpperCase() + w.slice(1)).join(' ');
  $('to').textContent = friend ? `For ${friend}` : 'A card for you';
  $('dear').textContent = `Dear ${friend || 'you'},`;
  if (phase === 'party' || phase === 'play') $('title').textContent = greeting();
}
const greeting = () => `Happy New Year${friend ? `, ${friend}` : ''}`;
let phase = 'cover';

/* ---------- sound: everything is synthesised ---------- */
const Snd = (() => {
  let ac, out, echo, noise, muted = false;
  const start = () => {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try {
      ac = new AC(); const comp = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = muted ? 0 : .55; out.connect(comp); comp.connect(ac.destination);
      echo = ac.createDelay(1); echo.delayTime.value = .29; const fb = ac.createGain(); fb.gain.value = .28; const wet = ac.createGain(); wet.gain.value = .3; echo.connect(fb); fb.connect(echo); echo.connect(wet); wet.connect(out);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      ac.resume?.().catch(() => {});
    } catch { ac = null; }
  };
  const env = (v, a, d, t) => { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.connect(out); return g; };
  const tone = (f0, f1, dur, v = .3, type = 'sine', at = 0, wet) => { if (!ac) return; const t = ac.currentTime + at, o = ac.createOscillator(), g = env(v, .006, dur, t); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur); o.connect(g); if (wet) g.connect(echo); o.start(t); o.stop(t + dur + .1); };
  const hiss = (f0, f1, dur, v = .3, q = 1, at = 0, type = 'bandpass') => { if (!ac) return; const t = ac.currentTime + at, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = env(v, .004, dur, t); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); s.connect(f); f.connect(g); s.start(t, Math.random()); s.stop(t + dur + .1); };
  const box = (m, at = 0, v = .22) => { const f = 440 * 2 ** ((m - 69) / 12); tone(f, f, 1.5, v, 'sine', at, true); tone(f * 4, f * 4, .35, v * .22, 'sine', at); tone(f * 2.01, f * 2.01, .7, v * .3, 'triangle', at); };
  return {
    start, box, tone, hiss,
    mute(m) { muted = m; if (out) out.gain.setTargetAtTime(m ? 0 : .55, ac.currentTime, .03); },
    clack() { hiss(3200, 1900, .03, .5, 1.2); tone(210, 95, .07, .4, 'triangle'); hiss(5200, 3600, .02, .16, 2, .07); },
    tick() { hiss(2600 + Math.random() * 1400, 2000, .014, .07, 2); },
    squeak() { tone(880, 1750, .09, .16, 'sine'); tone(1500, 980, .1, .12, 'sine', .1); },
    sneeze() { hiss(1400, 2600, .16, .13, 2); hiss(5200, 900, .22, .5, .8, .24); tone(900, 330, .16, .16, 'triangle', .24); },
    pop() { hiss(1200, 300, .09, .8, .7); tone(420, 60, .14, .6); },
    whoosh(d = 1.2) { hiss(260, 2600, d, .3, 1.4); tone(180, 1200, d, .06, 'triangle'); },
    boom(v = 1) { tone(110, 34, .5, .5 * v); hiss(900, 120, .5, .34 * v, .5, 0, 'lowpass'); for (let i = 0; i < 7; i++) hiss(4200 + Math.random() * 3500, 3500, .02, .07 * v, 3, .25 + Math.random() * .7); },
    clap() { for (let i = 0; i < 46; i++) hiss(900 + Math.random() * 1500, 900, .025, .1 + Math.random() * .14, 1.3, Math.random() * 1.7); },
    roll() { hiss(300, 420, .5, .1, 2); },
    inflate() { hiss(500, 1500, 1, .2, 1.2); tone(300, 900, 1, .06, 'sawtooth'); },
  };
})();

// Auld Lang Syne (traditional): [midi, beats]
const TUNE = [[60,1],[65,1.5],[64,.5],[65,1],[69,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[65,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[74,1],[72,1.5],[69,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]];
const CHORDS = [[53,57,60],[48,52,58],[53,57,60],[46,53,58],[53,57,60],[48,52,58],[46,53,58],[53,57,60]];

/* ---------- words on the slip ---------- */
let sayRun = 0;
const slip = on => $('slip').classList.toggle('off', !on);
function say(text) {
  const me = ++sayRun, el = $('said').firstElementChild; let s = '', i = 0, plain = '';
  for (const c of text) plain = c === '<' ? plain.slice(0, -1) : plain + c;
  $('live').textContent = [$('wish').textContent, plain].filter(Boolean).join(' '); el.textContent = '';
  (function step() {
    if (me !== sayRun || i >= text.length) return;
    const c = text[i++]; s = c === '<' ? s.slice(0, -1) : s + c; el.textContent = s; if (c !== ' ') Snd.tick();
    setTimeout(step, c === '<' ? 90 : text[i] === '<' ? 330 : c === '.' ? 260 : 34 + Math.random() * 30);
  })();
}
function snore() {
  const me = ++sayRun, el = $('said').firstElementChild; let n = 0; el.textContent = '';
  (function step() { if (me !== sayRun) return; n = n > 30 ? 1 : n + 1; el.textContent = 'z'.repeat(n); setTimeout(step, n % 9 ? 90 : 900); })();
}
function button(label, cls = '') { const b = $('go'); b.hidden = !label; if (label) { b.textContent = label; b.className = 'key ' + cls; } }
function midnight() {
  const now = new Date(), end = new Date(2027, 0, 1), s = Math.round(Math.abs(end - now) / 1000), n = (v, w) => `${v} ${w}${v === 1 ? '' : 's'}`;
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, d = Math.round(s / 86400);
  const span = s < 60 ? n(s, 'second') : h < 1 ? n(m, 'minute') : h < 24 ? n(h, 'hour') + (h < 12 && m ? ` and ${n(m, 'minute')}` : '') : n(d, 'day');
  if (now >= end && s < 60) return 'It is midnight. Right now! Qwerty is somehow on time.';
  return now < end ? (s < 60 ? `${span} to midnight. Qwerty might actually get this right.` : `It's ${span} to midnight where you are. Qwerty can't tell the time.`) : `Midnight was ${span} ago. Qwerty overslept.`;
}

const bar = (p, t) => { $('bar').style.width = p + '%'; if (t) $('ltext').textContent = t; };
const flat = () => { document.body.classList.add('ready'); $('flat').style.display = 'block'; $('c').style.display = 'none'; $('top').hidden = true; slip(false); if (window.PHOTOS?.sofa) $('fimg').src = PHOTOS.sofa.src; else $('fimg').hidden = true; };

const load = n => new Promise((ok, no) => { const e = document.createElement('script'); e.src = `photos-${n}.js`; e.onload = ok; e.onerror = no; document.head.append(e); });
(async function main() {
  readName(); addEventListener('hashchange', readName);
  const three = import(CDN).catch(() => null);
  try { await load(1); $('face').src = PHOTOS.qwerty.src; bar(24, 'Cutting out the humans'); await load(2); bar(40, 'Parking the go-karts'); await load(3); bar(54, 'Feeding the dinosaur'); await load(4); } catch { return flat(); }
  const T = await three; if (!T) return flat();
  bar(68, 'Fluffing the quills');
  await Promise.race([Promise.all([document.fonts.load('800 60px Grandstander', 'Maya'), document.fonts.load('40px Shrikhand', 'Maya')]), new Promise(r => setTimeout(r, 2500))]).catch(() => {});
  let gl; try { gl = new T.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' }); } catch { return flat(); }
  try { await build(T, gl); } catch (e) { console.error(e); flat(); }
})();

async function build(T, gl) {
  const { Vector3, Color, Group, Mesh, InstancedMesh, Object3D, MathUtils } = T, V = (x, y, z) => new Vector3(x, y, z), R = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
  const lerp = MathUtils.lerp, clamp = MathUtils.clamp, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
  const C = { cream: 0xfff0d8, ink: '#3a0a22', rasp: 0xc2185b, coral: 0xff7a63, teal: 0x0fa79d, wine: 0x4a0b2b, gold: 0xffcf87 };
  const FIRE = [0xffe2a8, 0xff8f78, 0x5ff0e0, 0xff6fae, 0xffffff, 0xffc14d];

  /* ---- animation helpers ---- */
  const E = { io: t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, out: t => 1 - (1 - t) ** 3, in: t => t * t * t, lin: t => t, back: t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2, el: t => t <= 0 ? 0 : t >= 1 ? 1 : 2 ** (-9 * t) * Math.sin((t * 9 - .75) * 2.094) + 1 };
  let tweens = [], run = 0;
  const tw = (d, fn, e = E.io, delay = 0) => new Promise(res => tweens.push({ t: -delay, d, fn, e, res }));
  const wait = s => tw(s, () => {});

  /* ---- scene ---- */
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(36, 1, .1, 400);
  gl.toneMapping = T.NoToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFShadowMap;
  const sun = new T.DirectionalLight(0xfff0dc, 2.5); sun.position.set(-7, 15, 10); sun.castShadow = true; sun.shadow.mapSize.set(touch ? 1024 : 2048, touch ? 1024 : 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 9, bottom: -9, near: 1, far: 40 });
  scene.add(sun, new T.HemisphereLight(0xffc9c0, 0x7a1240, 1.5)); const rim = new T.DirectionalLight(0xff7a9a, 1.1); rim.position.set(6, 4, -10); scene.add(rim);

  const sky = new Mesh(new T.SphereGeometry(180, 32, 24), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, uniforms: { alt: { value: 0 }, flash: { value: 0 } },
    vertexShader: 'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform float alt,flash;
      void main(){float y=normalize(d).y+alt*.95;vec3 a=vec3(.95,.20,.12),b=vec3(.42,.018,.11),c=vec3(.085,.003,.036),e=vec3(.012,.0008,.010);
      vec3 k=mix(a,b,smoothstep(-.20,.10,y));k=mix(k,c,smoothstep(.04,.40,y));k=mix(k,e,smoothstep(.40,1.15,y));k+=flash*vec3(.42,.05,.12);
      gl_FragColor=vec4(k,1.);
      #include <colorspace_fragment>
      }` }));
  sky.renderOrder = -10; scene.add(sky);

  const DOT = `float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float g=pow(1.-r,2.2)+smoothstep(.34,.12,r)*.9;`;
  const U = { t: { value: 0 }, s: { value: 1 } };
  const glowMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { ...U, k: { value: 1 } },
    vertexShader: 'attribute vec3 col;attribute float size;attribute float ph;varying vec4 c;uniform float t,s,k;void main(){vec4 m=modelViewMatrix*vec4(position,1.);c=vec4(col,k*(.55+.45*sin(t*3.+ph)));gl_PointSize=min(size*s/-m.z,190.);gl_Position=projectionMatrix*m;}',
    fragmentShader: `varying vec4 c;void main(){${DOT}gl_FragColor=vec4(c.rgb*g*c.a,1.);
      #include <colorspace_fragment>
      }` });
  function glow(list, size, mat = glowMat) {
    const g = new T.BufferGeometry(), p = [], c = [], s = [], h = [], k = new Color();
    for (const [v, col, z] of list) { p.push(v.x, v.y, v.z); k.set(col); c.push(k.r, k.g, k.b); s.push(z || size); h.push(R(6.3)); }
    g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('col', new T.Float32BufferAttribute(c, 3)); g.setAttribute('size', new T.Float32BufferAttribute(s, 1)); g.setAttribute('ph', new T.Float32BufferAttribute(h, 1));
    const o = new T.Points(g, mat); o.frustumCulled = false; return o;
  }
  const starMat = glowMat.clone(); starMat.uniforms.t = U.t; starMat.uniforms.s = U.s; starMat.uniforms.k = { value: .35 };
  const stars = glow(Array.from({ length: 1700 }, () => { const a = R(6.283), y = R(.12, 1.0), q = Math.sqrt(1 - y * y * .98); return [V(Math.cos(a) * q, y, Math.sin(a) * q).multiplyScalar(120), [0xffe9d0, 0xffb7b0, 0xffffff][Math.floor(R(3))], R() < .06 ? R(2, 3.2) : R(.5, 1.5)]; }), 1, starMat); scene.add(stars);

  /* ---- paper clouds ---- */
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
  const tex = c => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
  const cloudTex = [0, 1, 2].map(n => {
    const [c, x] = cv(512, 256), g = x.createLinearGradient(0, 30, 0, 240); g.addColorStop(0, '#fff'); g.addColorStop(1, '#f7a9a2');
    const blobs = [[[110, 170, 62], [190, 118, 78], [290, 130, 86], [385, 172, 62], [250, 175, 70]], [[95, 180, 50], [160, 150, 62], [250, 105, 84], [340, 150, 68], [420, 182, 46]], [[120, 176, 56], [215, 150, 72], [305, 108, 78], [400, 168, 64]]][n];
    x.fillStyle = g; x.beginPath(); for (const [a, b, r] of blobs) { x.moveTo(a + r, b); x.arc(a, b, r, 0, 7); } x.rect(blobs[0][0] - 10, 170, blobs.at(-1)[0] - blobs[0][0] + 20, 60); x.fill(); x.clearRect(0, 232, 512, 24);
    return tex(c);
  });
  const clouds = [];
  for (const [x, y, z, s, k] of [[-15, -5.5, -14, 15, .5], [2, -6, -17, 18, .42], [16, -5, -13, 15, .5], [-9, -5.2, -8, 11, .72], [9, -5.6, -7.500, 12, .74], [0, -6.4, -6, 13, .8], [-12, -5, 1, 10, .92], [12.500, -5.2, 2, 10, .92], [-6.500, -5.4, 7, 9, 1], [5.500, -5.6, 7.500, 10, 1], [0, -7.4, 9, 12, 1], [-6, 11, -9, 11, .5], [6.5, 14, -8, 12, .42], [-4, 17, -10, 13, .32], [7, 9.5, 2, 7, .6]]) {
    const m = new Mesh(new T.PlaneGeometry(s, s / 2), new T.MeshBasicMaterial({ map: cloudTex[clouds.length % 3], transparent: true, depthWrite: false, color: new Color(0xd6336c).lerp(new Color(0xffe3d2), k) })); m.position.set(x, y, z); m.renderOrder = -5 + clouds.length * .1; m.visible = y < 0; m.userData = { x, y, p: R(6) }; scene.add(m); clouds.push(m);
  }

  /* ---- a small studio for the foil to reflect ---- */
  {
    const s = new T.Scene(), b = (c, i, x, y, z, w, h) => { const m = new Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    s.add(new Mesh(new T.SphereGeometry(30, 16, 12), new T.MeshBasicMaterial({ color: 0xff9f86, side: T.BackSide })));
    b(0xffffff, 6, -6, 8, 6, 6, 3); b(0xffe0b0, 4, 8, 3, 7, 2, 8); b(0xff8a70, 2.6, 0, -9, 3, 16, 5); b(0x3fd8cc, 1.6, -10, -1, 0, 4, 7); b(0xffffff, 3, 3, 10, -6, 9, 2); b(0x5a1030, 1, 0, -1, 12, 12, 1.6);
    const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(s, .02).texture; scene.environmentIntensity = .4; pm.dispose();
  }

  /* ---- geometry: soft boxes, for keycaps and everything else ---- */
  function softBox(w, h, d, r, taper = 0, k = 3) {
    const S = 2 * k + 1, g = new T.BoxGeometry(1, 1, 1, S, S, S), p = g.attributes.position, n = g.attributes.normal, H = [w / 2, h / 2, d / 2], v = V(0, 0, 0);
    const map = (u, half) => { const i = Math.round((u + .5) * S); return i <= k ? -half + r * i / k : i >= S - k ? half - r * (S - i) / k : 0; };
    for (let i = 0; i < p.count; i++) {
      const q = [map(p.getX(i), H[0]), map(p.getY(i), H[1]), map(p.getZ(i), H[2])], c = q.map((a, j) => clamp(a, -H[j] + r, H[j] - r)); v.set(q[0] - c[0], q[1] - c[1], q[2] - c[2]).normalize();
      const y = c[1] + v.y * r, t = 1 - taper * (y / h + .5); p.setXYZ(i, (c[0] + v.x * r) * (1 - (1 - t) / w), y, (c[2] + v.z * r) * (1 - (1 - t) / d)); n.setXYZ(i, v.x, v.y + taper * .3, v.z);
    }
    return g;
  }
  const std = (color, o = {}) => new T.MeshStandardMaterial({ color, roughness: .55, ...o });
  const cast = (m, r = true) => { m.castShadow = true; m.receiveShadow = r; return m; };

  /* ---- the keyboard ---- */
  const kb = new Group(); kb.rotation.x = .1; scene.add(kb);
  const PITCH = 1.1, keys = [], byId = {}, one = s => [...s].map(c => [c, 1]);
  const ROWS = [[...one('1234567890'), ['oops', 1.5]], [['snack', 1.5], ...one('QWERTYUIOP')], [['nap', 1], ...one('ASDFGHJKL'), ['Enter', 1.5]], [['boop', 1.75], ...one('ZXCVBNM'), ['hi', 1], ['boop', 1.75]], [['paw', 1.5], ['♥', 1.25], [' ', 6], ['!', 1.25], ['zzz', 1.5]]];
  const caps = {};
  ROWS.forEach((row, r) => {
    let x = -5.75;
    for (const [label, w] of row) {
      const id = label.toUpperCase(), isQ = r === 1 && 'QWERTY'.includes(label), W = w * PITCH - .1;
      const base = id === 'ENTER' ? C.rasp : isQ ? C.teal : label.length > 1 && id !== ' ' || '♥!'.includes(label) ? 0xffb99b : C.cream;
      const g = new Group(), m = cast(new Mesh(caps[w] ||= softBox(W, .56, 1, .13, .17), std(base, { roughness: .42, emissive: 0x18e0d0, emissiveIntensity: 0 })));
      g.add(m); g.position.set((x + w / 2) * PITCH, -r * .16, r * PITCH);
      if (label !== ' ') {
        const cw = w > 1.2 ? 256 : 128, [c, q] = cv(cw, 128); q.fillStyle = id === 'ENTER' || isQ ? '#fff6e6' : C.ink; q.textAlign = 'center'; q.textBaseline = 'middle';
        if (id === 'PAW') { q.beginPath(); q.ellipse(128, 80, 25, 20, 0, 0, 7); for (const [a, b] of [[94, 58], [114, 38], [142, 38], [162, 58]]) { q.moveTo(a + 10, b); q.ellipse(a, b, 10, 13, 0, 0, 7); } q.fill(); }
        else { q.font = `800 ${label.length > 1 ? 58 : 84}px Grandstander, sans-serif`; q.fillText(label, cw / 2, 72); }
        const l = new Mesh(new T.PlaneGeometry(cw / 128 * .72, .72), new T.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false })); l.rotation.x = -Math.PI / 2; l.position.set(0, .288, 0); g.add(l);
      }
      const key = { id, g, m, w: W, y0: g.position.y, down: 0, lit: 0, glow: 0, base: new Color(base), flash: 0 }; m.userData.key = key; keys.push(key); byId[id] ||= key; kb.add(g); x += w;
    }
  });
  const shell = cast(new Mesh(softBox(13.5, .8, 6.5, .3), std(C.wine, { roughness: .35 }))); shell.position.set(0, -.62, 2.2); shell.rotation.x = .143; kb.add(shell);
  const plate = new Mesh(new T.PlaneGeometry(12.7, 5.6), new T.MeshBasicMaterial({ color: 0xff5a4a })); plate.rotation.x = -Math.PI / 2 + .143; plate.position.set(0, -.2, 2.2); kb.add(plate);
  const topOf = (k, up = .3) => k.g.getWorldPosition(V(0, 0, 0)).add(V(0, up, 0));
  const ring = new Mesh(new T.RingGeometry(.62, .72, 48), new T.MeshBasicMaterial({ color: 0x9ffff4, transparent: true, depthWrite: false })); ring.rotation.x = -Math.PI / 2 + .1; ring.visible = false; scene.add(ring);
  function press(k, loud = true) { k.down = 1; k.flash = 1; if (loud) Snd.clack(); }
  let litKey = null; const light = k => { if (litKey) litKey.lit = 0; litKey = k; if (k) k.lit = 1; ring.visible = !!k; };

  /* ---- photos, as solid die-cut boards ---- */
  bar(75, 'Gluing on the edges');
  const imgTex = async d => { const i = new Image(); i.src = d.src; await i.decode(); const t = new T.Texture(i); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; return t; };
  const M = {}; await Promise.all(['straw', 'hike', 'valletta', 'bay', 'drive', 'coram', 'orchid', 'disco', 'market', 'sofa', 'qwerty', 'asleep', 'swim', 'brit', 'sign', 'beach', 'kart', 'skate', 'cali', 'dino', 'rex', 'shoe', 'land', 'coaster', 'lift', 'hand', 'glide', 'dance'].filter(k => PHOTOS[k]).map(async k => { M[k] = await imgTex(PHOTOS[k]); }));
  const tQ = M.qwerty, tZ = M.asleep, tW = M.swim;
  const photoMat = (map, o = {}) => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { map: { value: map }, dep: { value: o.dep || null }, amp: { value: o.amp || new T.Vector2() }, paper: { value: o.paper ? 1 : 0 }, lum: { value: o.lum || 1 }, tint: { value: new Color(o.paper || 0xffffff) }, fr: { value: o.fr || new T.Vector4(0, 0, 1, 1) } }, transparent: !!o.soft, alphaToCoverage: !o.soft, defines: { ...(o.soft ? { SOFT: 1 } : {}), ...(o.dep ? { DEEP: 1 } : {}) },
    vertexShader: `varying vec2 u,w;varying vec3 n;uniform vec4 fr;void main(){u=uv*fr.zw+fr.xy;n=mat3(modelMatrix)*normal;w=vec2(0.);
      #ifdef DEEP
      vec3 e=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-position;w=clamp(e.xy/max(e.z,.001),-.9,.9);
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 u,w;varying vec3 n;uniform sampler2D map,dep;uniform vec2 amp;uniform float paper,lum;uniform vec3 tint;
      void main(){vec2 p=u;
      #ifdef DEEP
      for(int i=0;i<4;i++)p=u+w*amp*texture2D(dep,p).r;
      #endif
      vec4 t=texture2D(map,p);float a=texture2D(map,u).a;
      #ifdef SOFT
      if(a<.06)discard;
      #else
      a=clamp((a-.5)/max(fwidth(a),.001)+.5,0.,1.);if(a<.02)discard;
      #endif
      float l=dot(normalize(n)*(gl_FrontFacing?1.:-1.),normalize(vec3(-.45,.55,.8)));vec3 c=mix(t.rgb*lum*(.80+.27*l),tint,paper);gl_FragColor=vec4(c,a);
      #include <colorspace_fragment>
      }` });
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const noRay = m => { m.raycast = () => {}; return m; };
  const card = new T.MeshStandardMaterial({ color: 0xfff3e2, roughness: .8, envMapIntensity: .5 }), kraft = new T.MeshStandardMaterial({ color: 0xe2bf9f, roughness: .9, envMapIntensity: .4 });
  const turners = []; // anything flat turns most of the way to face you, so it never goes edge-on
  function turner(k = .72, tilt = .4) { const g = new Group(); g.userData.turn = k; g.userData.tilt = tilt; turners.push(g); return g; }
  function standee(name, w, thick = .11, two = false) { // a printed front, a cream core cut to the same outline, a kraft back
    const d = PHOTOS[name], h = w * d.h / d.w, g = turner(), z = bytes(d.depth), q = new Uint8Array(z.length); for (let y = 0; y < d.g; y++) for (let x = 0; x < d.g; x++) q[(d.g - 1 - y) * d.g + x] = z[y * d.g + x];
    const dep = new T.DataTexture(q, d.g, d.g, T.RedFormat); dep.minFilter = dep.magFilter = T.LinearFilter; dep.needsUpdate = true;
    const at = ([x, y]) => new T.Vector2((x / 1000 - .5) * w, y / 1000 * h), shapes = d.out.map(([o, ...hs]) => { const s = new T.Shape(o.map(at)); s.holes = hs.map(p => new T.Path(p.map(at))); return s; });
    const core = cast(new Mesh(new T.ExtrudeGeometry(shapes, { depth: thick, bevelEnabled: false }).translate(0, 0, -thick - .004), [card, card])); g.add(core);
    const back = noRay(new Mesh(new T.ShapeGeometry(shapes), kraft)); back.position.z = -thick - .012; back.material.side = T.DoubleSide; g.add(back);
    const f = noRay(new Mesh(new T.PlaneGeometry(w, h).translate(0, h / 2, 0), photoMat(M[name], { dep, amp: new T.Vector2(.3 / w, .3 / h) }))); g.add(f); if (two) { const m = noRay(new Mesh(f.geometry, photoMat(M[name], {}))); m.scale.z = -1; m.position.z = -thick - .02; g.add(m); }
    g.userData.h = h; g.userData.w = w; return g;
  }
  function sprite(name, h, lum = 1.25) { // a moving cut-out: layers of paper that share one frame
    const d = PHOTOS[name], w = h * d.w / d.h, g = turner(.85, .4), fr = new T.Vector4(0, 0, 1 / d.cols, 1 / d.rows), geo = new T.PlaneGeometry(w, h).translate(0, h / 2, 0);
    const edge = photoMat(M[name], { paper: 0xeed3bb, fr }); for (let i = 4; i > 0; i--) { const b = noRay(new Mesh(geo, edge)); b.position.z = -.018 * i; g.add(b); } const f = new Mesh(geo, photoMat(M[name], { fr, lum })); g.add(f);
    g.userData.w = w; g.userData.h = h; g.userData.n = d.n; g.userData.show = i => { i = clamp(Math.floor(i), 0, d.n - 1); fr.x = (i % d.cols) / d.cols; fr.y = 1 - (Math.floor(i / d.cols) + 1) / d.rows; }; g.userData.show(0); return g;
  }
  const put = (o, x, y, z, s = 1) => { o.position.set(x, y, z); o.scale.setScalar(s); return o; };

  /* ---- pop-up scenes ---- */
  const sets = {};
  function addSet(name, body, props, o) {
    const g = new Group(), hinge = new Group(); hinge.add(body); g.add(hinge); for (const p of props) { g.add(p); p.userData.s = p.scale.clone(); }
    g.visible = false; scene.add(g); const turn = []; g.traverse(m => { if (m.isMesh || m.isPoints) m.userData.set = name; if (m.userData.turn) turn.push(m); });
    return sets[name] = { name, g, hinge, props, turn, up: 0, wob: 0, ...o };
  }
  const group = (...a) => { const g = new Group(); g.add(...a); return g; };
  const paper = (c, o) => std(c, { roughness: .85, ...o });
  const shelf = (w = 5.3) => put(cast(new Mesh(softBox(w, .16, 1.95, .07), std(0xd42a68, { roughness: .6 }))), 0, .2, -.22);
  const box3 = (w, h, d, c, r = .05, o) => cast(new Mesh(softBox(w, h, d, Math.min(r, w / 2.05, h / 2.05, d / 2.05)), std(c, o)));
  const rod = (a, b, r, m) => { const o = cast(new Mesh(new T.CylinderGeometry(r, r, a.distanceTo(b), 10), m)); o.position.lerpVectors(a, b, .5); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return o; };
  const plate2 = (sh, c, d = .07, o) => cast(new Mesh(new T.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 20 }), paper(c, o)));
  const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
  const quack = new Group(); { const y = std(0xffd23a, { roughness: .35 }), sp = (r, x, yy, z, sx = 1, sy = 1, sz = 1, m = y) => { const o = cast(new Mesh(new T.SphereGeometry(r, 20, 16), m), false); o.position.set(x, yy, z); o.scale.set(sx, sy, sz); quack.add(o); }; sp(.3, 0, .2, 0, 1.25, .8, 1); sp(.2, .24, .52, 0); sp(.12, -.36, .32, 0, 1.2, .8, .8); sp(.09, .45, .5, 0, 1.3, .5, 1, std(0xff7a30)); for (const s of [-1, 1]) sp(.032, .36, .58, s * .12, 1, 1, 1, std(0x2c0618, { roughness: .2 })); }
  const sunny = (s = 1) => { const sh = new T.Shape(); for (let i = 0; i < 36; i++) { const a = i / 36 * 6.283, r = i % 2 ? 1.62 : 2.15; sh[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } const rays = plate2(sh, 0xff9a3d, .1), disc = cast(new Mesh(new T.CylinderGeometry(1.5, 1.5, .16, 40), paper(0xffc54a, { emissive: 0xff8a2a, emissiveIntensity: .25 })), false); disc.rotation.x = Math.PI / 2; disc.position.z = .16; const g = group(rays, disc); g.scale.setScalar(s); g.userData.rays = rays; return g; };

  { // a postcard, written as Ina talks
    const us = put(standee('straw', 1.9), -1.6, .28, .1), W = 3.9, H = 2.6, [c, x] = cv(1110, 740), ct = tex(c), pc = turner(.6, .4); pc.add(put(box3(W + .08, H + .08, .07, 0xfff3df, .03), 0, 0, -.045), put(new Mesh(new T.PlaneGeometry(W, H), new T.MeshBasicMaterial({ map: ct })), 0, 0, .004));
    const F = (n, w = 700) => `${w} ${n}px Grandstander, sans-serif`, S = n => `${n}px Shrikhand, serif`, stampImg = M.qwerty.image;
    const fit = (t, f, n, w) => { do x.font = f(n); while (x.measureText(t).width > w && (n -= 2) > 20); };
    const mark = (a, b, r, k, al) => { x.save(); x.translate(a, b); x.rotate(r); x.scale(k, k); x.globalAlpha = al; x.strokeStyle = x.fillStyle = '#3a0a22'; x.lineWidth = 6; for (const q of [96, 62]) { x.beginPath(); x.arc(0, 0, q, 0, 7); x.stroke(); } x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = F(25, 800); const s = 'QWERTY POST · QWERTY POST · '; for (let i = 0; i < s.length; i++) { x.save(); x.rotate(i / s.length * 6.283 - 1.2); x.fillText(s[i], 0, -79); x.restore(); } x.font = F(27, 800); x.fillText('1 JAN', 0, -13); x.fillText('2027', 0, 18); x.restore(); };
    const draw = q => { const m = q.mt, done = i => q.mode > i ? 1 : q.mode < i ? 0 : clamp(m / 1.1, 0, 1), put = (s, k, a, b) => x.fillText(s.slice(0, Math.ceil(s.length * clamp(k, 0, 1))), a, b);
      x.fillStyle = '#fff8ec'; x.fillRect(0, 0, 1110, 740); x.save(); x.beginPath(); x.rect(0, 0, 1110, 740); x.rect(26, 26, 1058, 688); x.clip('evenodd'); for (let i = -14; i < 32; i++) { x.fillStyle = ['#c2185b', '#fff8ec', '#08776f', '#fff8ec'][(i + 16) % 4]; x.beginPath(); x.moveTo(i * 48, 740); x.lineTo(i * 48 + 48, 740); x.lineTo(i * 48 + 418, 0); x.lineTo(i * 48 + 370, 0); x.fill(); } x.restore();
      x.strokeStyle = '#e8b9b0'; x.lineWidth = 4; x.beginPath(); x.moveTo(648, 80); x.lineTo(648, 660); x.stroke(); for (const y of [478, 562, 646]) { x.beginPath(); x.moveTo(700, y); x.lineTo(1040, y); x.stroke(); }
      x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillStyle = '#c2185b'; x.font = S(124); put('Hello!', done(0) * 1.6, 72, 190); x.fillStyle = C.ink; x.font = F(62, 700); const k = done(1) * 2; put("You've been", k, 76, 316); put('in my thoughts.', k - 1, 76, 388); x.fillStyle = '#08776f'; x.font = S(60); const h = done(2) * 2.4; put('Happy New Year,', h, 72, 536); put('from Ina', h - 1.2, 72, 622);
      x.fillStyle = C.ink; const to = friend.length > 14 && friend.includes(' & ') ? [friend.slice(0, friend.indexOf(' & ') + 2), friend.slice(friend.indexOf(' & ') + 3)] : [friend || 'You']; to.forEach((n, i) => { fit(n, S, to.length > 1 ? 50 : 62, 340); x.fillText(n, 702, 462 - (to.length - 1 - i) * 54); }); x.font = F(42, 700); x.fillText('Somewhere nice', 702, 548); x.fillText('2027', 702, 632);
      x.save(); x.translate(820, 70); x.fillStyle = '#f0d3c6'; x.fillRect(5, 7, 220, 264); x.fillStyle = '#fff'; x.fillRect(0, 0, 220, 264); x.fillStyle = '#fff8ec'; for (let i = 0; i <= 10; i++) for (const y of [0, 264]) { x.beginPath(); x.arc(i * 22, y, 7, 0, 7); x.fill(); } for (let i = 0; i <= 12; i++) for (const a of [0, 220]) { x.beginPath(); x.arc(a, i * 22, 7, 0, 7); x.fill(); } x.beginPath(); x.rect(18, 18, 184, 228); x.clip(); x.fillStyle = '#0fa79d'; x.fillRect(0, 0, 220, 264); x.drawImage(stampImg, 8, 46, 204, 204 * stampImg.height / stampImg.width); x.fillStyle = '#fff8ec'; x.font = F(30, 800); x.fillText('1 boop', 28, 50); x.restore();
      if (q.mode > 1 && (q.mode > 2 || m > .9)) { const a = clamp((m - .9) / .16, 0, 1); mark(812, 262, -.24, 2.4 - 1.4 * a, .82 * a); } for (const [a, b, r] of q.marks) mark(a, b, r, 1, .7); ct.needsUpdate = true; };
    addSet('post', group(us), [put(pc, .6, 4.1, -.55), shelf(5)], { mode: 0, mt: 0, marks: [], reset() { this.mode = 0; this.mt = 0; this.marks = []; this.hit = 0; this.k = ''; }, tick(t, q, dt) { if (q.up > .6) q.mt += dt; const k = q.mode + friend + q.marks.length; if (q.mt < 1.6 || k !== q.k) { q.k = k; draw(q); } if (q.mode === 2 && q.mt > 1 && !q.hit) { q.hit = 1; shake = .35; Snd.tone(140, 60, .16, .5, 'triangle'); Snd.hiss(900, 300, .08, .4, .8); } pc.position.y = 4.1 + Math.sin(t * 1.3) * .05; pc.rotation.z = -.045 + Math.sin(t * .9) * .012; }, tap(q) { if (q.marks.length > 5) q.marks = []; q.marks.push([R(160, 960), R(160, 600), R(-.6, .6)]); shake = .25; Snd.tone(140, 60, .16, .5, 'triangle'); Snd.hiss(900, 300, .08, .4, .8); } });
  }
  { // a British citizen, with tea
    const couple = put(standee('brit', 3.95), .2, .28, -.1);
    const [fc, fx] = cv(720, 360); { fx.scale(12, 12); const X = new Path2D('M0,0 L60,30 M60,0 L0,30'), P = new Path2D('M30,0 v30 M0,15 h60'), cl = new Path2D('M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z'), st = (p, c, w) => { fx.strokeStyle = c; fx.lineWidth = w; fx.stroke(p); }; fx.fillStyle = '#1b2f7c'; fx.fillRect(0, 0, 60, 30); st(X, '#fff8ec', 6); fx.save(); fx.clip(cl); st(X, '#d1203f', 4); fx.restore(); st(P, '#fff8ec', 10); st(P, '#d1203f', 6); }
    const fw = 3.5, fg = new T.PlaneGeometry(fw, fw / 2, 30, 8).translate(fw / 2, 0, 0), fb = fg.attributes.position.array.slice(), cloth = cast(new Mesh(fg, new T.MeshStandardMaterial({ map: tex(fc), side: T.DoubleSide, roughness: .85 }))), gm = std(C.gold, { metalness: .6, roughness: .3 }), flag = group(put(cloth, 0, 3.72, 0), put(cast(new Mesh(new T.CylinderGeometry(.05, .05, 4.7), gm)), 0, 2.35, 0), put(new Mesh(new T.SphereGeometry(.12, 16, 12), gm), 0, 4.74, 0)); put(flag, -2.25, .1, -1.0);
    const stone = 0xe8b56a, tw1 = new Group(), hands = []; { tw1.add(put(box3(.86, 2.9, .86, stone, .04), 0, 1.45, 0), put(box3(1.02, .14, 1.02, 0xc98d48, .03), 0, 2.92, 0), put(box3(1.0, 1.0, 1.0, stone, .04), 0, 3.46, 0), put(box3(1.12, .12, 1.12, 0xc98d48, .03), 0, 4.0, 0), put(box3(.74, .4, .74, 0x8a4a2c, .03), 0, 4.24, 0)); for (const a of [-.27, -.09, .09, .27]) tw1.add(put(box3(.07, 2.6, .04, 0xc98d48, .015), a, 1.5, .44)); const roof = cast(new Mesh(new T.ConeGeometry(.68, 1.0, 4), paper(0x2f5d62, { flatShading: true }))); roof.rotation.y = Math.PI / 4; put(roof, 0, 4.92, 0); tw1.add(roof, put(new Mesh(new T.SphereGeometry(.07, 12, 10), gm), 0, 5.46, 0));
      const [cc, q] = cv(256, 256); q.fillStyle = '#3a0a22'; q.beginPath(); q.arc(128, 128, 127, 0, 7); q.fill(); q.fillStyle = '#fff8ec'; q.beginPath(); q.arc(128, 128, 112, 0, 7); q.fill(); q.fillStyle = '#3a0a22'; for (let i = 0; i < 12; i++) { q.save(); q.translate(128, 128); q.rotate(i * Math.PI / 6); q.fillRect(-4, -104, 8, i % 3 ? 16 : 28); q.restore(); } tw1.add(put(new Mesh(new T.CircleGeometry(.42, 40), new T.MeshBasicMaterial({ map: tex(cc), transparent: true })), 0, 3.46, .508)); for (const [l, w] of [[.2, .06], [.31, .04]]) { const m = new Mesh(new T.PlaneGeometry(w, l).translate(0, l / 2 - .03, 0), new T.MeshBasicMaterial({ color: 0x3a0a22 })); put(m, 0, 3.46, .516 + hands.length * .004); hands.push(m); tw1.add(m); } } put(tw1, 1.95, .1, -1.75, .92);
    const cup = new Group(), china = std(0xfff6ea, { roughness: .25, side: T.DoubleSide }), rasp = std(C.rasp, { roughness: .4 }), L = a => new T.LatheGeometry(a.map(([p, q]) => new T.Vector2(p, q)), 48); { cup.add(cast(new Mesh(L([[0, .03], [.55, .05], [.92, .15], [.94, .17], [.55, .09], [0, .07]]), china)), cast(new Mesh(L([[.0, .1], [.3, .1], [.32, .16], [.5, .3], [.63, .52], [.68, .8], [.65, .8], [.6, .54], [.46, .33], [0, .2]]), china))); const ring2 = (r, y, w, m) => { const o = new Mesh(new T.TorusGeometry(r, w, 8, 48), m); o.rotation.x = Math.PI / 2; o.position.y = y; cup.add(o); }; ring2(.665, .8, .022, gm); ring2(.93, .165, .018, gm); ring2(.655, .62, .03, rasp); const tea = new Mesh(new T.CircleGeometry(.62, 40), std(0xa4592a, { roughness: .2 })); tea.rotation.x = -Math.PI / 2; tea.position.y = .66; cup.add(tea); const ear = cast(new Mesh(new T.TorusGeometry(.2, .05, 10, 28), china)); ear.position.set(-.74, .52, 0); ear.scale.y = 1.15; cup.add(ear); }
    const dk = put(quack.clone(), 0, .62, 0, .8); cup.add(dk); const at = V(0, 0, 0);
    addSet('brit', group(couple), [flag, tw1, cup, shelf(5.3)], { rock: 0, puff: 0, tick(t, q, dt) { q.rock = Math.max(0, q.rock - dt * .6); const p = fg.attributes.position; for (let i = 0; i < p.count; i++) { const u = fb[i * 3] / fw; p.setZ(i, Math.sin(u * 7.5 - t * 3.6) * .17 * u); p.setY(i, fb[i * 3 + 1] + Math.sin(u * 5 - t * 2.6) * .05 * u); } p.needsUpdate = true; fg.computeVertexNormals(); const d = new Date(), m = d.getMinutes() + d.getSeconds() / 60; hands[0].rotation.z = -(d.getHours() % 12 + m / 60) / 12 * 6.283; hands[1].rotation.z = -m / 60 * 6.283; cup.position.set(-1.55, .28 + Math.abs(Math.sin(t * 9)) * .1 * q.rock, .78); cup.rotation.set(0, .5 + E.io(q.rock) * 6.283, Math.sin(t * 1.7) * .03 + Math.sin(t * 9) * .09 * q.rock); dk.visible = !ride; q.puff -= dt; if (q.puff < 0 && q.up > .9) { q.puff = .28; cup.getWorldPosition(at); spark(at.x + R(-.45, .45), at.y + .85, at.z + .1, R(-.1, .1), R(.5, .9), 0, 0xffffff, 1.3, .2, 0); } }, ride(v) { v.copy(cup.getWorldPosition(at)); v.y += .46; Q.rotation.z = cup.rotation.z; return .5; }, tap(q) { q.rock = 1; [76, 72, 74, 67].forEach((m, i) => Snd.box(m, i * .38, .2)); const p = q.g.position; confetti(V(p.x, p.y + 2.6, p.z + .8), 60, V(0, 3, 1), 4); } });
  }
  { // Malta: work, allegedly
    const wave = (w, c, k) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); for (let i = 0; i <= 60; i++) { const u = i / 60; s.lineTo((u - .5) * w, .5 + Math.abs(Math.sin(u * k * Math.PI)) * .2); } s.lineTo(w / 2, 0); return plate2(s, c, .09); };
    const sea = [[-.02, 0x0c8f95, 7, 6.2], [.42, 0x14aea8, 6, 6], [1.0, 0x46cfc2, 7, 5.8]].map(([z, c, k, w], i) => put(wave(w, c, k), 0, .05 - i * .09, z)), sun = put(sunny(), .1, 3.3, -1.3, .5);
    const sand = cast(new Mesh(new T.SphereGeometry(1.5, 32, 16, 0, 6.3, 0, 1.4), paper(0xf6d08c))); sand.scale.set(1.05, .36, .5); sand.position.set(-1.3, .12, -.75);
    const duo = put(standee('sign', 2.55), -1.3, .52, -.7), trio = put(standee('beach', 2.75), 1.25, .52, -.45);
    const [uc, ux] = cv(320, 32); for (let i = 0; i < 10; i++) { ux.fillStyle = i % 2 ? '#fff3df' : '#ffc93a'; ux.fillRect(i * 32, 0, 32, 32); } const um = group(cast(new Mesh(new T.ConeGeometry(1.05, .5, 10, 1, true), new T.MeshStandardMaterial({ map: tex(uc), side: T.DoubleSide, flatShading: true, roughness: .8 }))), put(new Mesh(new T.CylinderGeometry(.035, .035, 2.4), paper(0xfff3df)), 0, -1, 0)); put(um, 2.25, 2.5, -1.0); um.rotation.z = -.2;
    const boat = new Group(); { // a luzzu, with its eyes
      const g = new T.PlaneGeometry(1, 1, 36, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) * 2, v = (p.getY(i) + .5) * Math.PI, w = .46 * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.4)), top = .52 + .46 * Math.abs(u) ** 3.2, d = .5 - .12 * u ** 4; p.setXYZ(i, u * 1.22, top - Math.sin(v) * d, Math.cos(v) * w); } g.computeVertexNormals();
      const [c, x] = cv(8, 128); [['#ffc93a', 0, 9], ['#d6283f', 9, 10], ['#ffc93a', 19, 4], ['#1f6fc0', 23, 14], ['#0d8f5c', 37, 27]].forEach(([k, a, b]) => { x.fillStyle = k; x.fillRect(0, a, 8, b); x.fillRect(0, 128 - a - b, 8, b); }); boat.add(cast(new Mesh(g, new T.MeshStandardMaterial({ map: tex(c), side: T.DoubleSide, roughness: .6 }))));
      for (const s of [-1, 1]) for (const e of [-1, 1]) { const w = new Mesh(new T.SphereGeometry(.075, 16, 12), std(0xffffff)), b = new Mesh(new T.SphereGeometry(.042, 12, 10), std(0x2c0618)); w.position.set(e * .98, .62, s * .2); b.position.set(e * .985, .62, s * .255); boat.add(w, b); } const seat = put(box3(.7, .07, .7, 0xb5713f, .03), 0, .38, 0); boat.add(seat); }
    const at = V(0, 0, 0); addSet('malta', group(duo, trio, sand), [sun, um, ...sea, boat], { rock: 0, tick(t, q, dt) { q.rock = Math.max(0, q.rock - dt * .7); const a = 1 + q.rock * 3; sea.forEach((w, i) => { w.position.x = Math.sin(t * .9 + i * 2) * .16; w.position.y = .05 - i * .09 + Math.sin(t * 1.6 + i * 1.7) * .035 * a; }); boat.position.set(-.35 + Math.sin(t * .5) * .35, .16 + Math.sin(t * 1.8) * .05 * a, .74); boat.rotation.set(Math.sin(t * 1.3) * .05, .18, Math.sin(t * 1.6) * .07 * a); sun.userData.rays.rotation.z = t * .2; trio.position.y = .52 + Math.sin(t * 1.4) * .04; }, ride(v) { v.copy(boat.getWorldPosition(at)); v.y += .42; Q.rotation.z = boat.rotation.z; return .5; }, tap(q) { q.rock = 1; Snd.hiss(500, 1300, .5, .18, 1); const p = q.g.position; for (let i = 0; i < 40; i++) spark(p.x + R(-2, 2), p.y + .7, p.z + R(0, 1), R(-1, 1), R(2, 4.5), R(0, 1), 0x9ffff4, R(.6, 1), .16, 6); } });
  }
  { // go-karts
    const rx = 2.3, rz = 1.12, el = (a, b) => { const s = new T.Shape(); s.absellipse(0, 0, a, b, 0, Math.PI * 2); return s; }, tr = el(rx + .42, rz + .4); tr.holes.push(new T.Path(el(rx - .42, rz - .4).getPoints(50))); const track = cast(new Mesh(new T.ExtrudeGeometry(tr, { depth: .1, bevelEnabled: false, curveSegments: 60 }).rotateX(-Math.PI / 2), paper(0x55304a))); const road = group(track);
    const kerb = new InstancedMesh(new T.BoxGeometry(.24, .07, .12), paper(0xffffff), 60), o = new Object3D(); for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; o.position.set(Math.cos(a) * (rx + .38), .13, Math.sin(a) * (rz + .36)); o.rotation.y = -Math.atan2(Math.cos(a) * rz, -Math.sin(a) * rx); o.updateMatrix(); kerb.setMatrixAt(i, o.matrix); kerb.setColorAt(i, new Color(i % 2 ? 0xfff3df : 0xe8263f)); } road.add(kerb);
    for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, d = new Mesh(new T.BoxGeometry(.22, .01, .035), paper(0xffe2a8)); d.position.set(Math.cos(a) * rx, .106, Math.sin(a) * rz); d.rotation.y = -Math.atan2(Math.cos(a) * rz, -Math.sin(a) * rx); road.add(d); } put(road, 0, .2, .1);
    const [fc, fx] = cv(160, 128); for (let i = 0; i < 20; i++) { fx.fillStyle = (i % 5 + Math.floor(i / 5)) % 2 ? '#2c0618' : '#fff3df'; fx.fillRect(i % 5 * 32, Math.floor(i / 5) * 32, 32, 32); } const fm2 = new T.MeshStandardMaterial({ map: tex(fc), side: T.DoubleSide, roughness: .8 }), flags = [-1, 1].map(s => { const g = new T.PlaneGeometry(1.25, 1, 14, 1); g.translate(.625, 0, 0); if (s < 0) g.scale(-1, 1, 1); const f = cast(new Mesh(g, fm2)); f.position.set(0, 1.3, 0); const G = group(f, put(new Mesh(new T.CylinderGeometry(.04, .04, 3.8), std(C.gold, { metalness: .6, roughness: .3 })), 0, 0, 0)); put(G, s * 1.55, 2.3, -.95); G.rotation.z = -s * .16; G.userData.f = g; G.userData.b = g.attributes.position.array.slice(); return G; });
    const kart = new Group(), red = 0xe8263f, tyre = std(0x2c0618, { roughness: .8 }), wheels = []; kart.add(put(box3(1.15, .12, .5, 0x3a1a2c), 0, .13, 0), put(box3(.42, .2, .62, red, .08), .5, .2, 0), put(box3(.5, .2, .16, red, .06), -.1, .22, .34), put(box3(.5, .2, .16, red, .06), -.1, .22, -.34), put(box3(.12, .5, .5, 0xfff3df, .05), -.42, .4, 0), put(box3(.3, .26, .4, 0x8a8a96, .05, { metalness: .6 }), -.62, .26, 0)); for (const [a, b] of [[.45, .42], [.45, -.42], [-.45, .42], [-.45, -.42]]) { const w = cast(new Mesh(new T.CylinderGeometry(.17, .17, .2, 18), tyre)); w.rotation.x = Math.PI / 2; const W = group(w, new Mesh(new T.BoxGeometry(.16, .05, .21), std(0xfff3df))); put(W, a, .17, b); wheels.push(W); kart.add(W); }
    { const [c, x] = cv(64, 64); x.fillStyle = '#fff3df'; x.beginPath(); x.arc(32, 32, 31, 0, 7); x.fill(); x.fillStyle = C.ink; x.font = '800 38px Grandstander, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('27', 32, 35); for (const s of [-1, 1]) { const n = new Mesh(new T.CircleGeometry(.1, 20), new T.MeshBasicMaterial({ map: tex(c), transparent: true })); n.position.set(-.1, .23, s * .425); if (s < 0) n.rotation.y = Math.PI; kart.add(n); } }
    const dk = quack.clone(); put(dk, -.12, .2, 0, .9); kart.add(dk); const at = V(0, 0, 0);
    addSet('kart', group(put(standee('kart', 3.05), 0, .28, .02)), [...flags, road, kart], { a: 2.2, v: 1, tick(t, q, dt) { q.v = damp(q.v, 1, .7, dt); q.a -= dt * .95 * q.v; const a = q.a; kart.position.set(Math.cos(a) * rx, .31 + Math.abs(Math.sin(t * 22)) * .012, .1 + Math.sin(a) * rz); kart.rotation.y = Math.atan2(Math.cos(a) * rz, Math.sin(a) * rx); kart.rotation.x = -.04 * q.v; wheels.forEach(w => w.children.forEach((c, i) => { if (i) c.rotation.z -= dt * 9 * q.v; })); dk.visible = !ride; for (const G of flags) { const p = G.userData.f.attributes.position, b = G.userData.b; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(Math.abs(b[i * 3]) * 5 - t * 5) * .11 * Math.abs(b[i * 3])); p.needsUpdate = true; } if (q.v > 1.4 && q.up > .9) { kart.localToWorld(at.set(-.7, .15, 0)); spark(at.x, at.y, at.z, R(-.5, .5), R(.2, 1.2), R(-.5, .5), Math.random() < .5 ? 0xffc14d : 0xffffff, .6, .3, 0); } }, ride(v) { v.copy(kart.getWorldPosition(at)); v.y += .24; Q.rotation.z = 0; return .5; }, tap(q) { q.v = 4.2; Snd.tone(90, 260, .7, .2, 'sawtooth'); Snd.hiss(300, 1600, .6, .18, 1); } });
  }
  { // skating
    const [c, x] = cv(256, 256); for (let i = 0; i < 64; i++) { x.fillStyle = [['#ff9fb8', '#fff3df'], ['#5fe6d8', '#ffd98a']][(i >> 3) & 1][i & 1]; x.fillRect((i & 7) * 32, (i >> 3) * 32, 32, 32); } const disc = cast(new Mesh(new T.CylinderGeometry(1.5, 1.55, .16, 56), [paper(C.rasp), new T.MeshStandardMaterial({ map: tex(c), roughness: .5 }), paper(C.rasp)])); disc.scale.set(1.5, 1, 1.05); disc.position.set(.3, .3, -.1);
    const girl = standee('skate', 2.75, .11, true), sk = group(girl), rink = put(standee('coram', 1.75), 1.6, .3, .35); put(sk, -.45, .38, -.15); const mirrorTiles = (() => { const [c, x] = cv(576, 288); x.fillStyle = '#4a1238'; x.fillRect(0, 0, 576, 288); const P = ['#ffffff', '#f3dbe6', '#e3a6c4', '#c56a9c', '#9b4a86', '#ffd9a8', '#8fe3da', '#fbeef4']; for (let j = 0; j < 14; j++) for (let i = 0; i < 28; i++) { x.fillStyle = P[Math.floor(R(P.length))]; x.fillRect(i * 576 / 28 + 1.2, j * 288 / 14 + 1.2, 576 / 28 - 2.4, 288 / 14 - 2.4); } return tex(c); })(); const ball = group(cast(new Mesh(new T.SphereGeometry(.52, 36, 24), new T.MeshStandardMaterial({ map: mirrorTiles, emissive: 0xffffff, emissiveMap: mirrorTiles, emissiveIntensity: .35, roughness: .35 }))), put(new Mesh(new T.CylinderGeometry(.012, .012, 3), paper(0xffe2c0)), 0, 2, 0)); put(ball, 1.55, 4.05, -.7);
    const lm = glowMat.clone(); lm.uniforms.t = U.t; lm.uniforms.s = U.s; lm.uniforms.k = { value: .5 }; const dots = glow(Array.from({ length: 70 }, () => { const a = R(6.3), y = R(-2.6, .9), r = R(1.7, 3); return [V(Math.cos(a) * r, y, Math.sin(a) * r * .5), FIRE[Math.floor(R(6))], R(.2, .5)]; }), .3, lm), lights = group(dots); put(lights, 0, 3.1, -1.05); lights.scale.z = .25;
    const gl2 = PHOTOS.glide && sprite('glide', 1.95); if (gl2) gl2.position.y = .3; addSet('skate', group(sk, rink), [disc, ball, lights, ...(gl2 ? [gl2] : [])], { spin: 0, tick(t, q, dt) { ball.children[0].rotation.y = t * .8; dots.rotation.y = t * .35; q.spin = Math.max(0, q.spin - dt * .75); sk.rotation.y = -E.io(q.spin) * 12.566; sk.rotation.z = Math.sin(t * 1.5) * .05; sk.position.x = -.6 + Math.sin(t * .75) * .14; rink.position.x = 1.45 + Math.sin(t * .9 + 2) * .16; rink.rotation.z = Math.sin(t * 2.1) * .04; if (gl2) { const c = (t * .32) % 2, u = c % 1, L = c >= 1; gl2.position.x = (L ? -1 : 1) * lerp(-4.4, 4.4, u); gl2.scale.x = (L ? -1 : 1) * Math.max(.001, gl2.scale.y); gl2.position.z = 1.35; const n = gl2.userData.n, f = Math.floor(t * 9) % (2 * n - 2); gl2.userData.show(f < n ? f : 2 * n - 2 - f); } }, tap(q) { if (q.spin <= 0) { q.spin = 1; Snd.whoosh(.9); for (let i = 0; i < 4; i++) Snd.box(72 + i * 4, i * .09, .13); } } });
  }
  { // the rest of Malta: harbour, limestone, hats
    const lime = 0xf0cf94, dark = 0xd8ab68, wall = new Group(); wall.add(put(box3(5.2, .8, .5, lime, .04), 0, .55, 0), put(box3(5.3, .1, .6, dark, .03), 0, .97, 0)); for (let i = 0; i < 8; i++) wall.add(put(box3(.4, .24, .5, lime, .03), -2.3 + i * .657, 1.12, 0)); put(wall, 0, .1, -.95);
    const town = new Group(), dome = cast(new Mesh(new T.SphereGeometry(.72, 32, 16, 0, 6.3, 0, 1.571), paper(0xd98a5c))); dome.scale.y = 1.25; town.add(put(box3(1.5, 1.5, .6, lime, .04), 0, 1.5, 0), put(cast(new Mesh(new T.CylinderGeometry(.74, .74, .35, 32), paper(dark))), 0, 2.4, 0), put(dome, 0, 2.56, 0), put(box3(.12, .36, .12, lime, .03), 0, 3.52, 0), put(box3(.5, 2.9, .5, lime, .03), 1.15, 1.6, 0), put(cast(new Mesh(new T.ConeGeometry(.36, .7, 4), paper(0xd98a5c))), 1.15, 3.4, 0), put(box3(.8, 1.9, .5, dark, .03), -1.2, 1.4, 0)); for (const [a, b] of [[-.4, 1.7], [0, 1.7], [.4, 1.7], [-1.35, 1.8], [-1.05, 1.8], [1.15, 2.5]]) town.add(put(box3(.16, .3, .04, 0x2f6f86, .015), a, b, .31)); put(town, .15, .1, -1.6);
    const sun = put(sunny(), -1.75, 4.0, -1.9, .42), hike = put(standee('hike', 1.85), -1.3, .28, -.2), val = put(standee('valletta', 2.5), 1.1, .28, .1);
    addSet('isle', group(hike, val), [wall, town, sun, shelf(5.3)], { tick(t) { sun.userData.rays.rotation.z = t * .2; val.position.y = .28 + Math.sin(t * 1.4) * .02; }, tap(q) { [72, 79, 84].forEach((m, i) => Snd.box(m, i * .22, .2)); q.wob = .5; confetti(V(q.g.position.x, q.g.position.y + 3, q.g.position.z + .6), 50, V(0, 3, 1), 4); } });
  }
  { // San Francisco, then the open road
    const red = std(0xe0452b, { roughness: .6 }), br = new Group(); for (const s of [-1, 1]) br.add(put(box3(.16, 3.9, .2, 0xe0452b, .03), s * .36, 1.95, 0)); for (const y of [1.1, 2.1, 2.95, 3.7]) br.add(put(box3(.8, .16, .14, 0xe0452b, .03), 0, y, 0)); br.add(put(box3(3.4, .14, .5, 0xe0452b, .03), .2, .75, 0)); for (const s of [-1, 1]) { const cu = new T.QuadraticBezierCurve3(V(s * .4, 3.8, 0), V(s * 1.0, 1.7, 0), V(s * 1.75, .95, 0)); br.add(cast(new Mesh(new T.TubeGeometry(cu, 20, .035, 6), red))); for (let i = 1; i < 6; i++) { const p = cu.getPoint(i / 6); br.add(rod(p, V(p.x, .8, 0), .012, red)); } } put(br, -.75, .1, -1.35); br.rotation.y = .12;
    const bay = put(standee('bay', 1.3), -1.85, .28, .05), cali = put(standee('cali', 1.6), -.45, .28, -.3);
    const car = new Group(), wheels = [], bodyC = 0x19a89f, trim = std(0xfff3df, { roughness: .4 }), tyre = std(0x2c0618, { roughness: .8 }); car.add(put(box3(3.0, .46, .16, bodyC, .12), 0, .55, .5), put(box3(3.0, .46, .16, bodyC, .12), 0, .55, -.5), put(box3(.95, .42, 1.1, bodyC, .12), 1.05, .56, 0), put(box3(.5, .42, 1.1, bodyC, .12), -1.25, .56, 0), put(box3(3.1, .1, 1.2, 0xfff3df, .04), 0, .33, 0)); const ws = new Mesh(new T.PlaneGeometry(.06, .6), trim); car.add(put(box3(.06, .55, 1.0, 0xbfeee8, .02, { transparent: true, opacity: .45 }), 1.0, 1.02, 0)); car.children.at(-1).rotation.z = .35; for (const z of [-.38, .38]) car.add(put(new Mesh(new T.SphereGeometry(.1, 16, 12), std(0xffe9a8, { emissive: 0xffc14d, emissiveIntensity: .6 })), 1.53, .6, z));
    for (const a of [-.95, .95]) for (const z of [-.5, .5]) { const w = cast(new Mesh(new T.CylinderGeometry(.29, .29, .2, 24), tyre)), h = new Mesh(new T.CylinderGeometry(.15, .15, .22, 8), trim); w.rotation.x = h.rotation.x = Math.PI / 2; const W = group(w, h, new Mesh(new T.BoxGeometry(.3, .05, .225), std(C.rasp))); put(W, a, .29, z * 1.12); wheels.push(W); car.add(W); }
    const me = put(standee('drive', 1.75), -.12, .5, 0); me.userData.turn = .3; car.add(me); const wheel = cast(new Mesh(new T.TorusGeometry(.27, .04, 10, 32), tyre)); wheel.rotation.y = 1.15; put(wheel, .68, 1.1, .12); car.add(wheel); put(car, 1.15, .3, .5, .92);
    const road = group(put(box3(5.4, .1, 2.3, 0x55304a, .04), 0, .2, .05)), dashes = Array.from({ length: 7 }, () => { const d = new Mesh(new T.BoxGeometry(.42, .012, .07), paper(0xffe2a8)); road.add(d); return d; });
    const [sc, sx] = cv(640, 300); { sx.fillStyle = '#fff8ec'; rr(sx, 0, 0, 640, 300, 36); sx.fillStyle = '#08776f'; rr(sx, 12, 12, 616, 276, 28); sx.fillStyle = '#fff8ec'; sx.font = '800 76px Grandstander, sans-serif'; sx.textAlign = 'center'; sx.textBaseline = 'middle'; sx.fillText('San Francisco', 320, 100); sx.fillText('& beyond  \u2192', 320, 204); } const sign = turner(.5, .3); sign.add(put(box3(2.3, 1.08, .08, 0xfff3df, .04), 0, 0, -.05), put(new Mesh(new T.PlaneGeometry(2.3, 1.08), new T.MeshBasicMaterial({ map: tex(sc), transparent: true })), 0, 0, 0)); const post = group(sign, put(box3(.1, 2.8, .1, 0x8a8a96, .03), -.8, -1.96, -.12), put(box3(.1, 2.8, .1, 0x8a8a96, .03), .8, -1.96, -.12)); put(post, 1.45, 3.5, -1.1);
    addSet('usa', group(bay, cali), [br, post, road, car], { v: 1, tick(t, q, dt) { q.v = damp(q.v, 1, .8, dt); q.d = (q.d || 0) + dt * 1.5 * q.v; dashes.forEach((d, i) => d.position.set(2.6 - ((q.d + i * .76) % 5.2), .257, .98)); wheels.forEach(w => w.rotation.z -= dt * 5 * q.v); car.position.y = .25 + Math.abs(Math.sin(t * 9)) * .025 * q.v; car.position.x = 1.15 + Math.sin(t * .8) * .1 + (q.v - 1) * .08; car.rotation.z = Math.sin(t * 4.5) * .008 * q.v; }, tap(q) { q.v = 4; Snd.tone(392, 392, .16, .2, 'square'); Snd.tone(392, 392, .3, .2, 'square', .22); } });
  }
  let rexy;
  { // Malaysia and Singapore, with orchids and a dinosaur
    const [c, x] = cv(1024, 512); x.drawImage(M.land.image, 0, 0); const d = x.getImageData(0, 0, 1024, 512), A = [15, 143, 160], B = [255, 214, 140]; for (let i = 0; i < d.data.length; i += 4) { const k = clamp((d.data[i] - 90) / 70, 0, 1), y = (i / 4 >> 10) / 512; for (let j = 0; j < 3; j++) d.data[i + j] = lerp(A[j] - y * 14, B[j] - Math.abs(y - .5) * 40, k); d.data[i + 3] = 255; } x.putImageData(d, 0, 0);
    const pins = [], ball = cast(new Mesh(new T.SphereGeometry(1.12, 48, 32), new T.MeshStandardMaterial({ map: tex(c), roughness: .6 }))), ll = (la, lo, r = 1.12) => { const p = (90 - la) * Math.PI / 180, q = (lo + 180) * Math.PI / 180; return V(-Math.cos(q) * Math.sin(p) * r, Math.cos(p) * r, Math.sin(q) * Math.sin(p) * r); }; for (const [a, b] of [[37.8, -122.4], [3.1, 101.7], [1.35, 103.8]]) { const p = ll(a, b), pin = group(put(new Mesh(new T.SphereGeometry(.075, 14, 10), std(0xe8263f, { roughness: .3 })), 0, .24, 0), put(new Mesh(new T.ConeGeometry(.035, .2, 8), std(0xe8263f)).rotateX(Math.PI), 0, .1, 0)); pin.position.copy(p); pin.quaternion.setFromUnitVectors(V(0, 1, 0), p.clone().normalize()); pin.userData.p = p; pins.push(pin); ball.add(pin); }
    const G = group(ball, put(cast(new Mesh(new T.CylinderGeometry(.5, .62, .14, 32), std(C.gold, { metalness: .6, roughness: .3 }))), 0, -1.45, 0), put(cast(new Mesh(new T.CylinderGeometry(.06, .06, .4), std(C.gold, { metalness: .6, roughness: .3 }))), 0, -1.25, 0)); ball.rotation.x = .25; put(G, -.35, 3.75, -1.3, .8);
    const pair = put(standee('dino', 1.95), 1.6, .28, .1), disco = put(standee('disco', 1.4), -1.95, .28, -.1), yoga = put(standee('orchid', 2.1), -.08, .62, .6); rexy = put(standee('rex', 2.5), 1.75, 2.5, -.75);
    const db = group(cast(new Mesh(new T.SphereGeometry(.4, 20, 14), std(0xe9a8d8, { metalness: .75, roughness: .22, flatShading: true, emissive: 0xb03aa0, emissiveIntensity: .35 }))), put(new Mesh(new T.CylinderGeometry(.01, .01, 2.6), paper(0xffe2c0)), 0, 1.7, 0)); put(db, -2.05, 3.75, -.6);
    const rocks = [[-.56, .58], [.79, .58]].map(([a, w]) => put(box3(w, .36, .55, 0x6d7a4c, .09), a, .46, .5));
    const blooms = [[-1.05, .9, -.55, .25], [-.5, 1.2, -.75, .1], [.15, 1.3, -.8, -.08], [.65, 1.05, -.6, -.2], [-.8, 1.5, -.95, .16], [.45, 1.6, -.95, -.14]].map(([a, h, z, r], i) => { const g = new Group(), pm = paper(i % 2 ? 0xd46ad6 : 0xa3187a), st = cast(new Mesh(new T.CylinderGeometry(.018, .025, h, 6), paper(0x2b7a4a))); st.position.y = h / 2; g.add(st); for (let k = 0; k < 5; k++) { const f = new Group(); for (let n = 0; n < 5; n++) { const q = new Mesh(new T.SphereGeometry(.09, 10, 8), pm); q.scale.set(1, .62, .3); const an = n / 5 * 6.283 + .3; q.position.set(Math.cos(an) * .095, Math.sin(an) * .095, 0); q.rotation.z = an; f.add(q); } const e = new Mesh(new T.SphereGeometry(.045, 8, 8), paper(0xffd98a)); e.position.z = .04; f.add(e); f.position.set((k % 2 ? 1 : -1) * .11, h - k * .17, .05); g.add(f); } put(g, a, .25, z); g.rotation.z = g.userData.r = r; return g; });
    const lf = new T.Shape(); lf.moveTo(0, 0); for (let i = 1; i < 9; i++) { lf.lineTo(-.36 * Math.sin(i / 9 * 3.14) ** .7 - .02, i * .16 + .06); lf.lineTo(-.07, i * .16 + .02); } lf.lineTo(0, 1.5); for (let i = 8; i > 0; i--) { lf.lineTo(.07, i * .16 + .02); lf.lineTo(.36 * Math.sin(i / 9 * 3.14) ** .7 + .02, i * .16 + .06); } const leaves = [[.75, 1.15, .6], [1.1, 1.35, .25], [1.5, 1.5, -.02], [1.95, 1.4, -.3], [2.3, 1.2, -.65], [2.5, .8, -1.0], [2.55, .45, -1.3]].map(([a, b, r], i) => { const l = plate2(lf, i % 2 ? 0x1b8a5a : 0x27a86c, .04); put(l, a, b, -.42 + (i % 2) * .1, 1.05); l.rotation.set(-.2, 0, r); l.userData.r = r; return l; });
    const jet = new Group(); { const v = [[.55, 0, 0], [-.4, .06, .42], [-.3, 0, .06], [.55, 0, 0], [-.3, 0, .06], [-.3, -.18, 0], [.55, 0, 0], [-.3, -.18, 0], [-.3, 0, -.06], [.55, 0, 0], [-.3, 0, -.06], [-.4, .06, -.42]].flat(), g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); jet.add(cast(new Mesh(g, new T.MeshStandardMaterial({ color: 0xfff8ec, side: T.DoubleSide, flatShading: true, roughness: .8 })))); } const at = V(0, 0, 0);
    addSet('asia', group(pair, rexy, disco, yoga), [G, db, ...leaves, ...blooms, ...rocks, jet, shelf(5.4)], { bite: 0, tick(t, q, dt) { ball.rotation.y = -t * .5; db.rotation.y = t * .8; blooms.forEach((b, i) => b.rotation.z = b.userData.r + Math.sin(t * 1.3 + i) * .05); for (const o of pins) { const w = o.userData.p, z = w.z * Math.cos(t * .5) + w.x * Math.sin(t * .5); o.scale.setScalar(Math.max(.001, clamp((z - .7) * 4, 0, 1) * .75)); } const a = t * 1.15, r = 1.3; jet.position.set(G.position.x + Math.cos(a) * r, G.position.y + Math.sin(a) * .55, G.position.z + Math.sin(a) * r * .8); jet.rotation.set(0, Math.atan2(-Math.cos(a) * .8, -Math.sin(a)), Math.cos(a) * .35); jet.getWorldPosition(at); if (q.up > .9 && Math.random() < dt * 30) spark(at.x, at.y, at.z, 0, 0, 0, 0xffffff, .9, .12, 0); leaves.forEach((l, i) => l.rotation.z = l.userData.r + Math.sin(t * 1.4 + i) * .06 + q.bite * Math.sin(t * 30) * .06); q.bite = Math.max(0, q.bite - dt * .8); const b = Math.sin(Math.min(1, q.bite) * Math.PI); rexy.position.set(1.75 - b * .75, 2.5 + Math.sin(t * .9) * .06 + b * .1, -.75 + b * .9); rexy.rotation.z = Math.sin(t * 1.1) * .035 + b * .16; rexy.scale.setScalar(1 + b * .25); pair.rotation.z = Math.sin(t * 40) * q.bite * .03; }, tap(q) { q.bite = 1; shake = .7; Snd.tone(150, 48, 1, .5, 'sawtooth'); Snd.hiss(500, 140, 1, .4, .8, 0, 'lowpass'); } });
  }
  { // the 3D printer, which has got into its head that it can make hedgehogs
    const P3 = new Group(), white = 0xf4e9de; P3.add(put(box3(2.9, .36, 1.7, white, .1), 0, .3, 0), put(box3(.18, 3.1, .2, 0xcfc3ba), -1.32, 1.9, -.45), put(box3(.18, 3.1, .2, 0xcfc3ba), 1.32, 1.9, -.45), put(box3(2.82, .18, .22, 0xcfc3ba), 0, 3.42, -.45)); const bed = put(box3(1.85, .07, 1.4, 0x6a4a38, .03, { roughness: .4, metalness: .3 }), 0, .56, .05), arm = new Group(); arm.add(box3(2.7, .15, .18, 0xbdb2aa, .03, { metalness: .5 })); const hd = group(box3(.6, .72, .42, 0xfffaf2, .09), put(cast(new Mesh(new T.ConeGeometry(.11, .22, 14).rotateX(Math.PI), std(C.gold, { metalness: .8, roughness: .25 }))), 0, -.45, 0), put(new Mesh(new T.CircleGeometry(.13, 20), std(0xffb84a, { emissive: 0xff8a2a, emissiveIntensity: .5 })), 0, 0, .212)); hd.position.set(0, .05, .28); arm.add(hd); P3.add(bed, arm);
    const spool = group(cast(new Mesh(new T.TorusGeometry(.36, .13, 12, 30), std(C.teal, { roughness: .4 }))), cast(new Mesh(new T.TorusGeometry(.2, .05, 8, 24), std(0x3a1a2c)))); put(spool, 1.05, 3.9, -.45); P3.add(spool); put(P3, .45, 0, -.5);
    const cut = new T.Plane(V(0, -1, 0), 0), pm = std(C.teal, { roughness: .45, side: T.DoubleSide, clippingPlanes: [cut] }), hog = new Group(); { const b = cast(new Mesh(new T.SphereGeometry(.5, 30, 22), pm)); b.scale.set(1.12, .88, .92); b.position.y = .46; const nose = cast(new Mesh(new T.ConeGeometry(.24, .5, 20).rotateX(Math.PI / 2), pm)); nose.position.set(0, .36, .58); const tip = new Mesh(new T.SphereGeometry(.07, 12, 10), pm); tip.position.set(0, .36, .84); hog.add(b, nose, tip); for (const s of [-1, 1]) { hog.add(put(new Mesh(new T.SphereGeometry(.05, 10, 8), std(0x2c0618, { clippingPlanes: [cut] })), s * .15, .5, .6), put(new Mesh(new T.SphereGeometry(.1, 12, 10), pm), s * .3, .8, .32), put(new Mesh(new T.SphereGeometry(.12, 12, 10), pm), s * .28, .06, .3)); }
      const n = 230, im = cast(new InstancedMesh(new T.ConeGeometry(.045, .24, 6).translate(0, .1, 0), pm, n)), o = new Object3D(), up = V(0, 1, 0); let k = 0; for (let i = 0; i < 420 && k < n; i++) { const y = 1 - 2 * (i + .5) / 420, r = Math.sqrt(1 - y * y), a = i * 2.39996, v = V(Math.cos(a) * r, y, Math.sin(a) * r); if (v.z > .5 || y < -.35) continue; o.position.set(v.x * .55, .46 + v.y * .43, v.z * .45); o.quaternion.setFromUnitVectors(up, v.add(V(0, .1, -.25)).normalize()); o.updateMatrix(); im.setMatrixAt(k++, o.matrix); } im.count = k; hog.add(im); } bed.add(hog); hog.position.y = .035; gl.localClippingEnabled = true;
    const cm = new T.MeshStandardMaterial({ map: M.coaster, roughness: .7 }), cg = new T.CylinderGeometry(.56, .56, .07, 56); { const uv = cg.attributes.uv, nr = cg.attributes.normal; for (let i = 0; i < uv.count; i++) if (Math.abs(nr.getY(i)) > .5) uv.setXY(i, .5 + (uv.getX(i) - .5) * .95, .5 + (uv.getY(i) - .5) * .95); } const mat3 = [std(0x241a1c, { roughness: .7 }), cm, cm], disc = () => cast(new Mesh(cg, mat3));
    const roll = disc(); roll.rotation.x = Math.PI / 2; const wheel = group(roll); put(wheel, -1.72, 2.55, -.2, 1.15); const pile = [0, 1, 2].map(i => { const d = disc(); d.position.set(2.0 + i * .03, .32 + i * .078, .55); d.rotation.y = i * 1.1; return d; }); const shoe = put(standee('shoe', 2.35), -1.6, .31, .62), at = V(0, 0, 0), hues = [C.teal, 0xe8306f, 0xffb52e, 0x7a5cff];
    addSet('print', group(shoe), [P3, wheel, ...pile, shelf(5.3)], { h: 0, n: 0, tick(t, q, dt) { if (q.up < .9) q.h = Math.max(q.h, 0); const full = 1.12; if (q.h < full) q.h += dt * (q.rush ? 1.6 : .17); else if (!q.done) { q.done = 2.6; q.rush = 0; if (q.up > .9 && phase === 'count') { [79, 84].forEach((m, i) => Snd.box(m, i * .1, .12)); hearts(hog.getWorldPosition(at).clone().add(V(0, 1, .6)), 3); } } if (q.done) { q.done -= dt; if (q.done <= 0) { q.done = 0; q.h = .02; pm.color.set(hues[++q.n % 4]); spool.children[0].material.color.copy(pm.color); } } const busy = q.h < full, lay = Math.floor(q.h / .035) * .035; hog.getWorldPosition(at); cut.constant = at.y + lay * q.g.scale.y; bed.position.z = .05 + (busy ? Math.sin(t * 2.7) * .1 : 0); hog.position.y = .035 + (busy ? 0 : Math.abs(Math.sin(t * 7)) * .12); hog.rotation.y = busy ? 0 : Math.sin(t * 3) * .5; if (!busy) cut.constant += 1; arm.position.set(0, damp(arm.position.y, Math.min(2.9, .56 + .56 + lay + (busy ? 0 : .9)), 6, dt), -.4); hd.position.x = busy ? Math.sin(t * 9) * .42 : damp(hd.position.x, -.9, 4, dt); spool.rotation.z -= busy ? dt * 1.2 : 0; wheel.rotation.y = t * 1.1; wheel.position.y = 2.55 + Math.sin(t * 1.3) * .08; }, tap(q) { q.rush = 1; q.done = 0; if (q.h >= 1.12) q.h = .02; for (let i = 0; i < 6; i++) Snd.tone(300 + Math.random() * 500, 300 + Math.random() * 500, .12, .07, 'square', i * .1); } });
  }
  { // resolutions, kept and not
    const [c, x] = cv(460, 600), ct = tex(c), draw = (tick, nope) => { x.fillStyle = '#fffaf0'; x.fillRect(0, 0, 460, 600); x.strokeStyle = '#f3cfc4'; x.lineWidth = 3; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(34, 190 + i * 74); x.lineTo(426, 190 + i * 74); x.stroke(); } x.fillStyle = '#c2185b'; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.font = '58px Shrikhand, serif'; x.fillText('Resolutions', 34, 108); const row = (y, yr, t) => { x.fillStyle = '#8a3a56'; x.font = '700 34px Grandstander, sans-serif'; x.fillText(yr, 34, y); x.fillStyle = C.ink; x.font = '800 42px Grandstander, sans-serif'; x.fillText(t, 34, y + 56); x.lineWidth = 7; x.strokeStyle = C.ink; x.strokeRect(368, y + 8, 54, 54); }; row(196, '2026', 'Deadlift 80 kg'); row(372, '2025', 'Handstand');
      x.lineCap = x.lineJoin = 'round'; if (tick > 0) { x.strokeStyle = '#0a8f86'; x.lineWidth = 15; const P = [[374, 232], [392, 252], [432, 186]]; x.beginPath(); x.moveTo(...P[0]); const a = Math.min(1, tick * 3), b = clamp(tick * 1.5 - .5, 0, 1); x.lineTo(lerp(P[0][0], P[1][0], a), lerp(P[0][1], P[1][1], a)); if (b) x.lineTo(lerp(P[1][0], P[2][0], b), lerp(P[1][1], P[2][1], b)); x.stroke(); } if (nope) { x.save(); x.translate(238, 372); x.rotate(-.04); x.fillStyle = '#c2185b'; x.textAlign = 'center'; x.font = '800 35px Grandstander, sans-serif'; x.fillText('any year now', 0, 0); x.restore(); } ct.needsUpdate = true; };
    const pad = turner(.55, .3); pad.add(put(box3(2.25, 2.95, .12, 0xb5713f, .05), 0, 1.48, -.08), put(new Mesh(new T.PlaneGeometry(2.02, 2.63), new T.MeshStandardMaterial({ map: ct, roughness: .9 })), 0, 1.42, -.005), put(box3(.8, .22, .16, C.gold, .06, { metalness: .7, roughness: .3 }), 0, 2.9, .02)); put(pad, 1.35, .3, -.75); const mat = put(box3(2.3, .08, 1.3, 0x3a1a2c, .035), -1.0, .3, -.1);
    const up = sprite('lift', 3.35, 1.3), hs = sprite('hand', 3.35); put(up, -.95, .33, -.05); put(hs, -.95, .33, -.05); draw(0, 0);
    addSet('gym', group(up, hs), [pad, mat, shelf(5)], { act: 'lift', t: 0, ticked: 0, reset() { this.act = 'lift'; this.t = 0; this.ticked = 0; draw(0, 0); }, hand() { this.act = 'hand'; this.t = 0; this.fell = 0; Snd.hiss(500, 1500, .25, .16, 1.2); }, tick(t, q, dt) { if (q.up > .95) q.t += dt; up.visible = q.act === 'lift'; hs.visible = !up.visible;
      if (q.act === 'lift') { const n = up.userData.n - 1, a = q.t % 4.4, f = a < .3 ? 0 : a < 1.9 ? (a - .3) / 1.6 : a < 2.9 ? 1 : a < 4 ? 1 - (a - 2.9) / 1.1 : 0; up.userData.show(Math.round(f * n)); if (q.t > 1.9 && q.ticked < 1) { if (!q.ticked) { [72, 76, 79, 84].forEach((m, i) => Snd.box(m, i * .07, .18)); burst(q.g.position.clone().add(V(2.1, 2.4, .2)), 0x9ffff4, 40, 3, .2); } q.ticked = Math.min(1, q.ticked + dt * 1.8); draw(q.ticked, 0); } }
      else { const n = hs.userData.n - 1, a = q.t % 7, k = Math.min(1, a / 2.9); hs.userData.show(Math.round(k * n)); let r = a > 2.7 && a < 4.2 ? Math.sin(a * 11) * .05 * (a - 2.7) : 0; if (a >= 4.2) r = -1.5 * Math.min(1, ((a - 4.2) / .5) ** 2); if (a > 6.3) { r = -1.5 * (1 - E.io((a - 6.3) / .7)); hs.userData.show(Math.round((1 - (a - 6.3) / .7) * n)); } hs.rotation.z = r; hs.position.y = .33 + Math.sin(Math.abs(r)) * .74; hs.position.z = -.05 + Math.sin(Math.abs(r)) * .5; hs.position.x = -.95 - Math.sin(Math.abs(r)) * .7; if (a >= 4.7 && a < 6 && !q.fell) { q.fell = 1; shake = .5; Snd.tone(120, 50, .25, .5, 'triangle'); Snd.hiss(400, 160, .25, .4, .7, 0, 'lowpass'); const p = q.g.position; for (let i = 0; i < 40; i++) spark(p.x + R(-.8, 1.8), p.y + .45, p.z + R(0, .5), R(-2, 2), R(.4, 1.8), R(0, 1), 0xffd9c0, R(.5, 1), .24, 1.5); draw(1, 1); } if (a < 1) q.fell = 0; } }, tap(q) { if (q.act === 'lift') { q.t = .3; Snd.tone(110, 170, .5, .2, 'triangle'); } else q.t = q.t % 7 < 4.2 ? 4.2 : 0; } });
  }
  { // lanterns
    const pts = []; for (let i = 0; i <= 14; i++) { const t = i / 14 * Math.PI; pts.push(new T.Vector2(Math.sin(t) * .42 + .07, -Math.cos(t) * .34)); }
    const lg = new T.LatheGeometry(pts, 16), G = [], lm = paper(0xe0243c, { emissive: 0xff3a1c, emissiveIntensity: .55, flatShading: true }), gm = std(C.gold, { metalness: .6, roughness: .3 });
    for (let i = 0; i < 5; i++) { const g = new Group(), x = (i - 2) * 1.12, y = 3.75 - (1 - ((i - 2) / 2) ** 2) * .28; g.add(new Mesh(lg, lm)); for (const s of [-1, 1]) { const c = new Mesh(new T.CylinderGeometry(.15, .15, .07, 14), gm); c.position.y = s * .36; g.add(c); } const ta = new Mesh(new T.ConeGeometry(.07, .4, 8), paper(C.gold)); ta.position.y = -.58; g.add(ta); const st = new Mesh(new T.CylinderGeometry(.008, .008, 1.2), paper(0xffe2c0)); st.position.y = .95; g.add(st); g.children.forEach(c => c.position.y -= 1.2); g.position.set(x, y + 1.1, -.7 + (i % 2) * .35); g.userData.sw = i * 1.3; G.push(g); }
    addSet('market', group(standee('market', 3.8)), G, { sway: 0, tick(t, s) { s.sway *= .985; for (const l of G) l.rotation.z = Math.sin(t * 1.6 + l.userData.sw) * (.06 + s.sway); }, tap(s) { s.sway = .5; Snd.box(77, 0, .14); Snd.box(81, .1, .14); } });
  }
  let channel, videos;
  { // the television: first the topple, then the real bath
    const tv = new Group(), body = cast(new Mesh(softBox(4.05, 3.05, 1.2, .32), std(C.teal, { roughness: .4 }))); body.position.y = 1.85; tv.add(body);
    const bez = new Mesh(softBox(3.72, 2.72, .2, .09), std(0x2c0618, { roughness: .3 })); bez.position.set(0, 1.85, .56); tv.add(bez);
    videos = {}; const vtex = {}; for (const k of ['topple', 'tv']) { const v = videos[k] = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto' }); v.setAttribute('playsinline', ''); v.src = URL.createObjectURL(new Blob([bytes(PHOTOS[k].src.split(',')[1])], { type: 'video/mp4' })); vtex[k] = new T.VideoTexture(v); vtex[k].colorSpace = T.SRGBColorSpace; }
    const sm2 = new T.ShaderMaterial({ uniforms: { map: { value: vtex.topple }, t: U.t, snow: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;vec3 p=position;p.z+=.12*(1.-pow(abs(uv.x-.5)*2.,2.))*(1.-pow(abs(uv.y-.5)*2.,2.));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: `varying vec2 u;uniform sampler2D map;uniform float t,snow;void main(){vec2 p=(u-.5)*vec2(1.,.843)+.5;vec3 c=texture2D(map,p).rgb;c=mix(c,vec3(fract(sin(dot(floor(u*vec2(150.,105.)),vec2(12.9,78.2))+t*61.)*43758.5)*.8),snow);c*=.90+.10*sin(u.y*330.);c*=.94+.06*sin(u.y*9.-t*3.);float v=smoothstep(.0,.09,u.x)*smoothstep(1.,.91,u.x)*smoothstep(0.,.1,u.y)*smoothstep(1.,.9,u.y);gl_FragColor=vec4(c*(.25+.75*v)*1.05,1.);
      #include <colorspace_fragment>
      }` }), scr = new Mesh(new T.PlaneGeometry(3.36, 2.36, 16, 12), sm2); scr.position.set(0, 1.85, .68); tv.add(scr);
    const [c, x] = cv(1024, 128), lt = tex(c), label = s => { x.fillStyle = '#fff3df'; x.fillRect(0, 0, 1024, 128); x.fillStyle = C.ink; x.font = '800 74px Grandstander, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 512, 70); lt.needsUpdate = true; };
    const lab = new Mesh(new T.PlaneGeometry(2.6, .325), new T.MeshBasicMaterial({ map: lt })); lab.position.set(-.35, .52, .95); lab.rotation.z = .035; tv.add(lab);
    for (const s of [-1, 1]) { const a = new Mesh(new T.CylinderGeometry(.03, .03, 1.1), std(C.gold, { metalness: .7, roughness: .3 })); a.position.set(s * .38, 3.8, 0); a.rotation.z = -s * .6; const b = new Mesh(new T.SphereGeometry(.09, 12, 10), std(C.coral)); b.position.set(s * .7, 4.26, 0); tv.add(a, b); const l = cast(new Mesh(new T.CylinderGeometry(.14, .08, .5, 12), std(C.gold))); l.position.set(s * 1.4, .15, 0); tv.add(l); }
    const duck = quack.clone(); duck.position.set(1.35, 3.37, .1); duck.rotation.y = -.5;
    const marks = [-1.15, 0, 1.15].map((a, i) => { const [c, x] = cv(200, 200); x.fillStyle = ['#ffd98a', '#fff3df', '#ffb7c8'][i]; x.beginPath(); x.arc(100, 100, 96, 0, 7); x.fill(); x.lineWidth = 9; x.strokeStyle = '#c2185b'; x.stroke(); x.fillStyle = C.ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '112px Shrikhand, serif'; x.fillText('10', 94, 108); const d = cast(new Mesh(new T.CylinderGeometry(.5, .5, .06, 40).rotateX(Math.PI / 2), std(C.rasp))), f = put(new Mesh(new T.CircleGeometry(.47, 40), new T.MeshBasicMaterial({ map: tex(c) })), 0, 0, .035); return put(group(d, f, put(box3(.1, 1, .06, 0xfff3df, .02), 0, -.8, -.03)), a, 3.9, .3); });
    const bm = new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize(normalMatrix*mat3(instanceMatrix)*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}', fragmentShader: `varying vec3 n,v;void main(){float f=pow(1.-max(dot(normalize(n),v),0.),2.);vec3 h=normalize(n);float s=smoothstep(.93,.98,dot(h,normalize(vec3(-.5,.6,.6))));gl_FragColor=vec4(mix(vec3(1.,.75,.8),vec3(.65,1.,.98),h.y*.5+.5)+s,f*.75+s+.05);
      #include <colorspace_fragment>
      }` });
    const bub = new InstancedMesh(new T.SphereGeometry(1, 18, 14), bm, 26), bd = Array.from({ length: 26 }, () => ({ x: R(-2.4, 2.4), y: R(5), z: R(.3, 1.7), r: R(.06, .2), v: R(.3, .7) })), o = new Object3D(); bub.frustumCulled = false;
    addSet('bath', tv, [duck, bub, ...marks, shelf(4.6)], { cards: 0, snow: 0, tick(t, q, dt) { q.snow = Math.max(0, q.snow - dt * 2.2); sm2.uniforms.snow.value = Math.min(1, q.snow); bub.visible = duck.visible = q.ch === 'tv'; marks.forEach((m, i) => { m.visible = q.ch === 'topple' && q.cards > 0; q.cards > 0 && m.position.set((i - 1) * 1.15, 3.92 - 1.6 * (1 - E.back(clamp(q.cards * 2.2 - i * .5, 0, 1))), .05 + Math.sin(t * 3 + i) * .02); m.rotation.z = Math.sin(t * 4 + i * 2) * .07; }); if (q.want) q.cards = Math.min(2, q.cards + dt * .9); bd.forEach((b, i) => { b.y += b.v * dt; if (b.y > 5) b.y = 0; o.position.set(b.x + Math.sin(t + i) * .12, b.y, b.z); o.scale.setScalar(b.r * Math.min(1, (5 - b.y) * 2)); o.updateMatrix(); bub.setMatrixAt(i, o.matrix); }); bub.instanceMatrix.needsUpdate = true; duck.rotation.z = Math.sin(t * 2) * .06; }, tap(q) { Snd.clap(); for (let i = 0; i < 5; i++) hearts(q.g.position.clone().add(V(R(-1.5, 1.5), 3, 1.2)), 3); } });
    channel = (k, text) => { const q = sets.bath; for (const v of Object.values(videos)) v.pause(); q.ch = k; q.cards = 0; q.want = false; q.snow = 1; sm2.uniforms.map.value = vtex[k]; label(text); try { videos[k].currentTime = 0; } catch {} videos[k].play().catch(() => {}); Snd.hiss(3000, 2600, .35, .12, .6); }; sets.bath.ch = 'tv'; label(WORDS.bath.label);
  }
  { // home
    const h = new T.Shape(); h.moveTo(0, -1.5); h.bezierCurveTo(-.5, -.95, -2, -.2, -2, .75); h.bezierCurveTo(-2, 1.75, -.6, 1.95, 0, 1); h.bezierCurveTo(.6, 1.95, 2, 1.75, 2, .75); h.bezierCurveTo(2, -.2, .5, -.95, 0, -1.5);
    const G = new Group(); [[1.32, 0xff9d86, -1.25], [1.12, 0xe8306f, -.95]].forEach(([s, c, z]) => { const m = cast(new Mesh(new T.ExtrudeGeometry(h, { depth: .1, bevelEnabled: true, bevelSize: .06, bevelThickness: .05, bevelSegments: 2, curveSegments: 24 }), paper(c))); m.scale.set(s, s, 1); m.position.z = z; G.add(m); }); G.position.set(0, 2.35, 0);
    addSet('sofa', group(standee('sofa', 3.9)), [G], { tick(t, q) { const b = 1 + Math.max(0, Math.sin(t * 5)) * .025; G.children.forEach((m, i) => m.rotation.z = Math.sin(t * 1.2 + i) * .02); if (q.up > .99) G.scale.setScalar(b); }, tap(q) { Snd.squeak(); hearts(q.g.position.clone().add(V(0, 2, 1)), 12); } });
  }


  /* ---- Qwerty, from the real photo ---- */
  const Q = new Group(), face = new Group(), quills = new Group(); scene.add(Q); Q.add(face, quills);
  const QW = 2.15, QH = QW * PHOTOS.qwerty.h / PHOTOS.qwerty.w, qg = new T.PlaneGeometry(QW, QH, 48, 48).translate(0, QH / 2, 0); { const p = qg.attributes.position, G = (x, y, a, b, r) => Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (2 * r * r)); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot((x - .14) / .98, (y - .92) / 1.12); p.setZ(i, .5 * Math.sqrt(Math.max(0, 1 - r * r)) + .24 * G(x, y, .13, .84, .19) + .07 * G(x, y, .13, 1.1, .4) + .1 * G(x, y, -.9, .42, .2) + .1 * G(x, y, .85, .2, .2)); } qg.computeVertexNormals(); }
  const rump = new Group(); { // what the photo can't show: the other side
    const n = touch ? 900 : 1300, cg = new T.ConeGeometry(.024, .46, 5, 5), p = cg.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / .46 + .5, k = new Color(y > .86 ? 0x5a3f2a : y > .62 ? 0xe3c492 : y > .4 ? 0x5b3d27 : 0xb08a5a); col.push(k.r, k.g, k.b); } cg.setAttribute('color', new T.Float32BufferAttribute(col, 3)); cg.translate(0, .16, 0);
    const im = cast(new InstancedMesh(cg, new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, color: new Color(.62, .80, .74) }), n), false), o = new Object3D(), up = V(0, 1, 0), d = V(0, 0, 0); let k = 0; for (let i = 0; i < n * 2 && k < n; i++) { const y = 1 - 2 * (i + .5) / (n * 2), r = Math.sqrt(1 - y * y), a = i * 2.39996; d.set(Math.cos(a) * r, y, Math.sin(a) * r); if (d.z > .34 || y < -.72) continue; o.position.set(d.x * .74, d.y * .8, d.z * .74); d.add(V(R(-.22, .22), R(-.05, .4), R(-.5, .05))).normalize(); o.quaternion.setFromUnitVectors(up, d); o.scale.setScalar((y < -.35 ? .55 : 1) * R(.75, 1.1)); o.updateMatrix(); im.setMatrixAt(k++, o.matrix); } im.count = k;
    const fur = cast(new Mesh(new T.SphereGeometry(1, 32, 24), std(0x33291e, { roughness: 1 })), false); fur.scale.set(.77, .8, .74); rump.add(im, fur); rump.position.set(.1, .97, -.2); fur.userData.q = im.userData.q = 1; }
  const fm = new Mesh(qg, photoMat(tZ, { soft: 1, lum: 1.42 })); fm.castShadow = true; fm.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: tQ, alphaTest: .5 }); fm.position.set(-.05, -.04, .06); fm.renderOrder = 5; fm.userData.q = 1; face.add(fm, rump);
  const cush = new Group(), cb = cast(new Mesh(new T.SphereGeometry(1, 32, 20), std(C.teal, { roughness: .8 }))); { const p = cb.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), a = Math.atan2(z, x), k = 1 + .16 * Math.cos(4 * a) ** 2 * (1 - y * y); p.setXYZ(i, x * k, Math.sign(y) * Math.abs(y) ** .8, z * k); } cb.geometry.computeVertexNormals(); } cb.scale.set(.95, .27, .5); cb.rotation.y = Math.PI / 4 * 0; cush.add(cb); for (const [a, b] of [[-1, 1], [1, 1]]) { const t = new Mesh(new T.SphereGeometry(.09, 12, 10), std(C.gold, { metalness: .6, roughness: .3 })); t.position.set(a * 1.1, 0, 0); cush.add(t); } cush.position.set(0, .13, -.42); face.add(cush);
  const hat = new Group(); { const [c, x] = cv(128, 128); x.fillStyle = '#fff3df'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#c2185b'; for (let i = -2; i < 5; i++) { x.beginPath(); x.moveTo(i * 43, 128); x.lineTo(i * 43 + 22, 128); x.lineTo(i * 43 + 64, 0); x.lineTo(i * 43 + 42, 0); x.fill(); } const co = cast(new Mesh(new T.ConeGeometry(.3, .78, 28), new T.MeshStandardMaterial({ map: tex(c), roughness: .7 })), false); co.position.y = .39; const pp = new Mesh(new T.IcosahedronGeometry(.12, 1), std(C.teal, { flatShading: true })); pp.position.y = .8; hat.add(co, pp); hat.position.set(.06, 1.62, .48); hat.rotation.z = -.13; hat.visible = false; face.add(hat); }
  { // the rolled-up version, with 900 quills
    const n = touch ? 700 : 1000, cg = new T.ConeGeometry(.026, .5, 5, 4), p = cg.attributes.position, col = []; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / .5 + .5, k = new Color(y > .8 || y < .3 ? 0xf0dcb4 : y > .42 && y < .8 ? 0x4a3020 : 0xb48a58); col.push(k.r, k.g, k.b); } cg.setAttribute('color', new T.Float32BufferAttribute(col, 3)); cg.translate(0, .25, 0);
    const im = cast(new InstancedMesh(cg, new T.MeshStandardMaterial({ vertexColors: true, roughness: .7 }), n), false), o = new Object3D(), up = V(0, 1, 0); for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = V(Math.cos(a) * r, y, Math.sin(a) * r); o.position.copy(d).multiplyScalar(.5); o.quaternion.setFromUnitVectors(up, d.add(V(R(-.3, .3), R(-.3, .3), R(-.3, .3))).normalize()); o.scale.setScalar(R(.75, 1.15)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } quills.add(im, new Mesh(new T.SphereGeometry(.56, 20, 16), std(0x6b4a34))); quills.position.y = .85; quills.visible = false; im.userData.q = quills.children[1].userData.q = 1;
  }
  let ride = null; const riding = V(0, 0, 0), qs = { awake: false, blink: 2, sq: 0, look: { x: 0, y: 0 }, busy: false };
  const shape = ball => { quills.visible = ball; face.visible = !ball; };
  async function rollTo(to, hops = 2, dur = .95, size = 1) {
    if (qs.busy) return; qs.busy = true; const a = Q.position.clone(), s0 = Q.scale.x; Snd.roll();
    await tw(.13, t => face.scale.set(1 + t * .2, 1 - t * .8, 1)); shape(true); let last = 0;
    await tw(dur, t => { Q.position.lerpVectors(a, to, t); Q.scale.setScalar(lerp(s0, size, t)); const h = t * hops; Q.position.y = lerp(a.y, to.y, t) + Math.abs(Math.sin(h * Math.PI)) * 1.15; quills.rotation.z = (a.x > to.x ? 1 : -1) * t * 9; quills.rotation.x = t * 4 * Math.sign(to.z - a.z || 1); if (Math.floor(h) > last && t < .97) { last = Math.floor(h); if (!ride) bump(); } }, E.lin);
    Q.position.copy(to); if (!ride) bump(); shape(false); qs.busy = false; await tw(.42, t => face.scale.set(1 + (1 - t) * .25, t, 1), E.back); face.scale.set(1, 1, 1);
  }
  function bump() { let b, d = 1e9; for (const k of keys) { const q = topOf(k).distanceTo(Q.position); if (q < d) { d = q; b = k; } } if (b) press(b); }
  function boop() { if (!face.visible) return; Snd.squeak(); qs.sq = 1; hearts(Q.position.clone().add(V(0, 2.1, .6)), 5); }

  /* ---- sleepy z's ---- */
  const zs = [0, 1, 2].map(i => { const [c, x] = cv(128, 128); x.font = '800 104px Grandstander, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff3df'; x.fillText('z', 64, 60); const s = new T.Sprite(new T.SpriteMaterial({ map: tex(c), transparent: true, depthWrite: false })); s.userData.i = i; scene.add(s); return s; });

  /* ---- foil balloons ---- */
  function foil(list, r = .27) {
    const pos = [], idx = [], SEG = 72, RAD = 20;
    for (const { p, closed } of list) {
      const cu = new T.CatmullRomCurve3(p.map(([x, y]) => V(x, y, 0)), !!closed, 'centripetal'), L = cu.getLength(), b = pos.length / 3;
      for (let i = 0; i <= SEG; i++) { const u = i / SEG, c = cu.getPointAt(closed ? u % 1 : u), t = cu.getTangentAt(closed ? u % 1 : u), d = Math.min(u, 1 - u) * L, e = closed ? 1 : Math.sqrt(Math.max(.0004, 1 - (1 - Math.min(1, d / (r * .95))) ** 2));
        for (let j = 0; j <= RAD; j++) { const a = j / RAD * 6.28318, s = Math.abs(Math.cos(a)), w = r * e * (1 + .09 * s ** 18 + .05 * s ** 7 * Math.sin(u * L * 17 + (Math.cos(a) > 0 ? 0 : 2))); pos.push(c.x - t.y * Math.cos(a) * w, c.y + t.x * Math.cos(a) * w, Math.sin(a) * w * .86); if (i < SEG && j < RAD) { const q = b + i * (RAD + 1) + j; idx.push(q, q + 1, q + RAD + 1, q + 1, q + RAD + 2, q + RAD + 1); } } }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const two = foil([{ p: [[-.46, .5], [-.36, .82], [0, .98], [.4, .82], [.48, .44], [.26, .02], [-.12, -.42], [-.44, -.82]] }, { p: [[-.5, -.88], [0, -.88], [.56, -.88]] }]), zero = foil([{ closed: 1, p: [[0, .95], [.4, .62], [.5, 0], [.4, -.62], [0, -.95], [-.4, -.62], [-.5, 0], [-.4, .62]] }]),
    six = foil([{ p: [[.36, .94], [-.02, .76], [-.36, .32], [-.5, -.24], [-.36, -.74], [.04, -.94], [.42, -.72], [.48, -.3], [.18, .02], [-.2, -.06], [-.42, -.36]] }]), sev = foil([{ p: [[-.52, .88], [0, .88], [.52, .88]] }, { p: [[.5, .86], [.3, .34], [.06, -.2], [-.08, -.94]] }]);
  const foilMat = c => new T.MeshStandardMaterial({ color: c, metalness: .92, roughness: .24, side: T.DoubleSide, envMap: scene.environment, envMapIntensity: .85, emissive: c, emissiveIntensity: .1 });
  const dig = new Group(); scene.add(dig); const gold = foilMat(0xffe9c0);
  const mk = (g, m, x) => { const o = new Group(), b = new Mesh(g, m); b.userData.digit = 1; o.add(b); const s = new T.Line(new T.BufferGeometry().setFromPoints(Array.from({ length: 24 }, (_, i) => V(Math.sin(i * .5) * .05, -1.1 - i * .34, 0))), new T.LineBasicMaterial({ color: 0xffd9c4, transparent: true, opacity: .7 })); o.add(s); o.position.x = x; o.userData.x = x; dig.add(o); return o; };
  const D = [mk(two, gold, -2.55), mk(zero, gold, -.85), mk(two, gold, .85), mk(six, foilMat(0xf6cba8), 2.55), mk(sev, foilMat(0xff5c9a), 2.55)];
  const digs = { x: -3.7, y: 5.3, z: -3.2, s: 1, sag: 1 };

  /* ---- real Qwerty, really swimming ---- */
  const SW = PHOTOS.swim, swim = new Group(), sb = new Group(), sm = photoMat(tW, { soft: 1 }); sm.uniforms.fr.value.set(0, 0, 1 / SW.cols, 1 / SW.rows); const sp = new Mesh(new T.PlaneGeometry(3.1, 3.1 * 176 / 288), sm); sp.userData.swim = 1; sp.renderOrder = 6; sb.add(sp); swim.add(sb); swim.visible = false; scene.add(swim);
  {
    const hm = new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}', fragmentShader: `varying vec3 n,v;void main(){vec3 h=normalize(n);float f=pow(1.-abs(dot(h,v)),1.8),s=smoothstep(.90,.96,dot(h,normalize(vec3(-.45,.62,.64)))),b=smoothstep(.975,.99,dot(h,normalize(vec3(.5,-.45,.74))));gl_FragColor=vec4(vec3(.82,1.,1.)+s,clamp(f*.95+s*.9+b*.5+.10,0.,1.));
      #include <colorspace_fragment>
      }` });
    const hl = new Mesh(new T.SphereGeometry(.6, 32, 24), hm); hl.position.set(1.03, .12, .06); hl.renderOrder = 8; const col = new Mesh(new T.TorusGeometry(.41, .085, 12, 36), std(0xfff3df, { roughness: .35 })); col.rotation.y = Math.PI / 2 - .25; col.position.set(.6, .06, .08); col.renderOrder = 7; sb.add(hl, col);
  }
  const sw = { mode: '', t: 0, from: V(0, 0, 0), push: 0, fr: 0 };

  /* ---- up there: a paper moon, and a duck that made it too ---- */
  const space = new Group(); scene.add(space); space.visible = false;
  { const m = new Mesh(new T.SphereGeometry(2.3, 40, 28), std(0xffe9cf, { roughness: .95, envMapIntensity: .3 })); m.position.set(3.6, 31.4, -9); space.add(m); for (const [x, y, q] of [[-.5, .5, .42], [.6, -.2, .3], [-.2, -.7, .5], [.9, .8, .24], [-1.2, -.1, .26]]) { const c = new Mesh(new T.CircleGeometry(q, 28), std(0xf0bfa4, { roughness: 1, envMapIntensity: .2 })), d = V(x, y, 1.9).normalize(); c.position.copy(m.position).addScaledVector(d, 2.312); c.lookAt(c.position.clone().add(d)); space.add(c); } }
  const duckling = quack.clone(); duckling.scale.setScalar(1.25); duckling.position.set(-2.5, 29.6, -3); duckling.traverse(m => { m.userData = { duck: 1 }; }); space.add(duckling);

  /* ---- particles ---- */
  const N = touch ? 6500 : 11000, P = { p: new Float32Array(N * 3), c: new Float32Array(N * 3), s: new Float32Array(N), v: new Float32Array(N * 3), o: new Float32Array(N * 3), k: new Float32Array(N * 3), z: new Float32Array(N), t: new Float32Array(N), L: new Float32Array(N), g: new Float32Array(N), h: new Float32Array(N) }; let head = 0;
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(P.p, 3)); pg.setAttribute('col', new T.BufferAttribute(P.c, 3)); pg.setAttribute('size', new T.BufferAttribute(P.s, 1));
  const pts = new T.Points(pg, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { s: U.s }, vertexShader: 'attribute vec3 col;attribute float size;varying vec3 c;uniform float s;void main(){vec4 m=modelViewMatrix*vec4(position,1.);c=col;gl_PointSize=size<=0.?0.:clamp(size*s/-m.z,1.5,120.);gl_Position=projectionMatrix*m;}', fragmentShader: `varying vec3 c;void main(){${DOT}gl_FragColor=vec4(c*g,1.);
    #include <colorspace_fragment>
    }` })); pts.frustumCulled = false; pts.renderOrder = 9; scene.add(pts);
  const _k = new Color();
  function spark(x, y, z, vx, vy, vz, col, life, size, grav = 2.4, tx, ty, tz, hold = 0) { const i = head; head = (head + 1) % N; const j = i * 3; P.p[j] = P.o[j] = x; P.p[j + 1] = P.o[j + 1] = y; P.p[j + 2] = P.o[j + 2] = z; if (hold) { vx = tx; vy = ty; vz = tz; } P.v[j] = vx; P.v[j + 1] = vy; P.v[j + 2] = vz; _k.set(col); P.k[j] = _k.r; P.k[j + 1] = _k.g; P.k[j + 2] = _k.b; P.z[i] = size; P.t[i] = 0; P.L[i] = life; P.g[i] = grav; P.h[i] = hold; }
  function burst(p, col, n = 80, sp = 5, size = .3) { for (let i = 0; i < n; i++) { const d = V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize().multiplyScalar(sp * R(.55, 1)); spark(p.x, p.y, p.z, d.x, d.y, d.z, i % 5 ? col : 0xffffff, R(.8, 1.5), size); } }
  function hedgework(p, col, s = 1) { // a firework shaped like Qwerty: spikes, eyes, nose
    for (let i = 0; i < 26; i++) { const a = -.45 + i / 25 * (Math.PI + .9); for (let j = 0; j < 9; j++) { const r = (1.15 + j * .17) * s; spark(p.x, p.y, p.z, 0, 0, 0, j > 6 ? 0xffffff : col, R(1.7, 2.3), .26, 2, p.x + Math.cos(a) * r, p.y + Math.sin(a) * r, p.z, .95); } }
    for (const [x, y, n, q] of [[-.38, .12, 7, .1], [.38, .12, 7, .1], [0, -.42, 14, .16]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283; spark(p.x, p.y, p.z, 0, 0, 0, 0xffffff, R(1.8, 2.3), .3, 2, p.x + (x + Math.cos(a) * q) * s, p.y + (y + Math.sin(a) * q) * s, p.z, .95); }
    for (let i = 0; i < 40; i++) { const a = Math.PI + .2 + i / 39 * (Math.PI - .4); spark(p.x, p.y, p.z, 0, 0, 0, 0xffc9a0, R(1.7, 2.2), .24, 2, p.x + Math.cos(a) * 1.02 * s, p.y + (Math.sin(a) * .86 + .1) * s, p.z, .95); }
  }
  const heartPt = a => [16 * Math.sin(a) ** 3 / 16, (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16];
  function heartwork(p, s = 1.5) { for (let i = 0; i < 150; i++) { const [x, y] = heartPt(i / 150 * 6.283), k = i % 3 ? 1 : .72; spark(p.x, p.y, p.z, 0, 0, 0, i % 3 ? 0xff5c9a : 0xffc9d8, R(1.7, 2.3), .28, 2, p.x + x * s * k, p.y + y * s * k, p.z, .95); } }
  function hearts(p, n) { for (let i = 0; i < n; i++) { const c = V(p.x + R(-.5, .5), p.y + R(-.2, .3), p.z), s = R(.12, .2), vx = R(-.8, .8), vy = R(1.2, 2.4); for (let j = 0; j < 16; j++) { const [x, y] = heartPt(j / 16 * 6.283); spark(c.x + x * s, c.y + y * s, c.z, vx, vy, 0, 0xff86b0, 1.3, .1, .6); } } }
  const glyphs = {};
  function glyph(text) { if (glyphs[text]) return glyphs[text]; const [c, x] = cv(16, 16), f = '800 110px Grandstander, sans-serif'; x.font = f; c.width = Math.ceil(x.measureText(text).width) + 20; c.height = 150; x.font = f; x.textBaseline = 'middle'; x.fillText(text, 10, 80); const d = x.getImageData(0, 0, c.width, 150).data, P = []; for (let b = 0; b < 150; b += 3) for (let a = 0; a < c.width; a += 3) if (d[(b * c.width + a) * 4 + 3] > 128) P.push([a - c.width / 2, 75 - b]); return glyphs[text] = { P, w: c.width }; }
  function wordwork(text, p, wide, tall, hold = 2.4) { const g = glyph(text), s = Math.min(wide / g.w, tall / 110), n = Math.min(g.P.length, touch ? 1300 : 2200), st = g.P.length / n; for (let i = 0; i < n; i++) { const [a, b] = g.P[Math.floor(i * st)], col = FIRE[Math.floor((a / g.w + .5) * 4.99)]; spark(p.x + a * s * .5, p.y - 2, p.z, 0, 0, 0, i % 7 ? col : 0xffffff, hold + R(1, 1.7), clamp(s * 6.5, .12, .3), 2.2, p.x + (a + R(-1, 1)) * s, p.y + (b + R(-1, 1)) * s, p.z, hold); } }
  function rocket(to, boom, from) { const a = from || V(to.x + R(-1.5, 1.5), -1, to.z); Snd.hiss(700, 2400, .5, .07, 3); return tw(.55, t => { const x = lerp(a.x, to.x, t), y = lerp(a.y, to.y, t); spark(x, y, lerp(a.z, to.z, t), R(-.3, .3), R(-1, 0), 0, 0xffd9a0, .45, .22, 1); }, E.out).then(() => { boom(to); Snd.boom(.55); if (!calm) sky.material.uniforms.flash.value = Math.min(.2, sky.material.uniforms.flash.value + .1); }); }

  const CN = touch ? 170 : 300, cf = new InstancedMesh(new T.PlaneGeometry(.17, .11), new T.MeshBasicMaterial({ side: T.DoubleSide }), CN), cd = Array.from({ length: CN }, () => ({ p: V(0, -99, 0), v: V(0, 0, 0), r: V(0, 0, 0), w: V(R(-6, 6), R(-6, 6), R(-6, 6)), l: 0 })), co = new Object3D(); let ch = 0; cd.forEach((_, i) => cf.setColorAt(i, new Color([0xffd27a, 0xff7a63, 0x25c9bd, 0xff5c9a, 0xfff3df][i % 5]))); cf.frustumCulled = false; scene.add(cf);
  function confetti(p, n, dir, spread = 3) { for (let i = 0; i < n; i++) { const c = cd[ch]; ch = (ch + 1) % CN; c.p.copy(p); c.v.copy(dir).multiplyScalar(R(.4, 1.2)).add(V(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar(spread)); c.l = R(3.5, 6); } }
  function rain(n = 160) { for (let i = 0; i < n; i++) { const c = cd[ch]; ch = (ch + 1) % CN; c.p.set(R(-8, 8), R(9, 20), R(-5, 5)); c.v.set(0, -1, 0); c.l = 12; } }

  /* ---- camera: each pose says what must fit in the free part of the screen ---- */
  const view = { p: V(-3.6, 3, .5), w: 7, h: 8, el: .2, az: 0, floor: null }, now = { p: V(-3.6, 3.4, .5), d: 26, el: .3, az: 0, ox: 0, oy: 0 }; let camK = 2.6, W = 1, H = 1, vis = { w: 10, h: 10, cy: 5 }; const aim = { x: 0, y: 0, dx: 0, dy: 0 }; let shake = 0;
  const look = (o, k = 2.6) => { Object.assign(view, { floor: null, az: 0 }, o); camK = k; };
  function resize() { W = innerWidth; H = innerHeight; gl.setPixelRatio(Math.min(devicePixelRatio || 1, quality)); gl.setSize(W, H, false); cam.aspect = W / H; U.s.value = H * gl.getPixelRatio() / (2 * Math.tan(cam.fov * Math.PI / 360)); }
  let quality = 2, slow = 0; addEventListener('resize', resize); resize();
  function free() { // the rectangle not covered by the slip, letter or title
    let l = 0, r = W, t = 0, b = H; const L = $('letter');
    if (L.open) { const q = L.getBoundingClientRect(); if (W >= 900) r = q.left; else b = Math.max(H * .26, H - q.height - 20); }
    else if (!$('slip').classList.contains('off')) b = H - $('slip').offsetHeight - 14;
    if (!$('top').classList.contains('off') && W < 900) t = $('top').offsetHeight * (phase === 'cover' ? .95 : .7); return { l, r, t, b: Math.max(b, t + 120) };
  }
  const _t = V(0, 0, 0);
  function camera(dt, t) {
    const f = free(), tan = Math.tan(cam.fov * Math.PI / 360), fw = (f.r - f.l) / W, fh = (f.b - f.t) / H, d = Math.max(view.h / 2 / tan / fh, view.w / 2 / (tan * cam.aspect) / fw), vh = d * tan * 2 * fh; vis = { h: vh, w: d * tan * cam.aspect * 2 * fw };
    const py = view.floor === null ? view.p.y : view.floor + vh / 2 * Math.cos(view.el); vis.top = py + vh / 2;
    now.p.x = damp(now.p.x, view.p.x, camK, dt); now.p.y = damp(now.p.y, py, camK, dt); now.p.z = damp(now.p.z, view.p.z, camK, dt); now.d = damp(now.d, d, camK, dt); now.el = damp(now.el, view.el, camK, dt); now.az = damp(now.az, view.az, camK, dt);
    now.ox = damp(now.ox, W / 2 - (f.l + f.r) / 2, 4, dt); now.oy = damp(now.oy, H / 2 - (f.t + f.b) / 2, 4, dt); cam.setViewOffset(W, H, now.ox, now.oy, W, H);
    aim.dx = damp(aim.dx, drag ? aim.dx : 0, 1.2, dt); aim.dy = damp(aim.dy, drag ? aim.dy : 0, 1.2, dt);
    const sway = calm ? 0 : 1, az = now.az - aim.x * .13 - aim.dx + Math.sin(t * .33) * .045 * sway, el = clamp(now.el + aim.y * .06 + aim.dy + Math.sin(t * .27) * .015 * sway, -.35, 1.1);
    shake *= Math.exp(-5 * dt); _t.copy(now.p); if (shake > .01 && !calm) _t.add(V(R(-1, 1), R(-1, 1), 0).multiplyScalar(shake * .25));
    cam.position.set(_t.x + Math.sin(az) * Math.cos(el) * now.d, _t.y + Math.sin(el) * now.d, _t.z + Math.cos(az) * Math.cos(el) * now.d); cam.lookAt(_t); sky.position.copy(cam.position); stars.position.copy(cam.position);
  }

  /* ---- input ---- */
  let drag = false, down = null, moved = 0, waiting = null; const ray = new T.Raycaster(), nd = new T.Vector2(), el = gl.domElement;
  const expect = (key, hit) => new Promise(res => waiting = { key, hit, res });
  const go = (...a) => { const w = waiting; if (w) { waiting = null; w.res(...a); } };
  addEventListener('pointermove', e => { aim.x = e.clientX / W * 2 - 1; aim.y = e.clientY / H * 2 - 1; if (down) { const x = e.clientX - down.x, y = e.clientY - down.y; moved = Math.max(moved, Math.hypot(x, y)); if (moved > 9) { drag = true; aim.dx = clamp(down.ax + x / W * 1.5, -.75, .75); aim.dy = clamp(down.ay + y / H * .8, -.25, .5); } } });
  el.addEventListener('pointerdown', e => { Snd.start(); down = { x: e.clientX, y: e.clientY, ax: aim.dx, ay: aim.dy }; moved = 0; if (phase === 'play') tap(e); });
  addEventListener('pointerup', e => { if (down && moved < 10 && phase !== 'play') tap(e); down = null; drag = false; }); addEventListener('pointercancel', () => { down = null; drag = false; });
  function tap(e) {
    nd.set(e.clientX / W * 2 - 1, 1 - e.clientY / H * 2); ray.setFromCamera(nd, cam);
    const L = keys.map(k => k.m); if (Q.visible) L.push(...(face.visible ? [fm, ...rump.children] : quills.children)); if (swim.visible) L.push(sp); for (const s of Object.values(sets)) if (s.up > .5) s.g.traverseVisible(m => m.isMesh && !m.isInstancedMesh && L.push(m)); D.forEach(d => d.visible && L.push(d.children[0]));
    const h = ray.intersectObjects(L, false)[0], u = h?.object.userData || {};
    if (waiting?.hit && waiting.hit(u)) return go();
    if (u.key) return type(u.key);
    if (u.q) return phase === 'play' ? (boop(), type(byId[' '])) : boop();
    if (u.set) return poke(sets[u.set]);
    if (phase === 'party' || phase === 'play') { const p = ray.ray.at(now.d * .9, V(0, 0, 0)); if (phase === 'play') note(); rocket(p, q => [() => burst(q, FIRE[Math.floor(R(6))], 90, 5), () => hedgework(q, FIRE[Math.floor(R(4))]), () => heartwork(q)][Math.floor(R(3))]()); }
  }
  function poke(s) { s.wob = 1; s.tap?.(s); if ((phase === 'count' || phase === 'intro') && !s.poked && WORDS.taps[s.name]) { s.poked = 1; say(WORDS.taps[s.name]); } }
  let typed = '', ni = 0, wrong = 0;
  function note() { const m = TUNE[ni % TUNE.length][0]; Snd.box(m + 12, 0, .26); Snd.box(m, 0, .12); ni++; if (ni === TUNE.length) { say('you just played auld lang syne. with your face by the look of it'); hold = 5; rain(); return true; } }
  let hold = 0;
  function type(k) {
    press(k); if (navigator.vibrate) try { navigator.vibrate(8); } catch {}
    if (waiting && (waiting.key === k.id || waiting.key === '*')) return go();
    if (phase === 'count' && waiting?.key && k.id !== waiting.key) { wrong++; const l = k.id === ' ' ? 'long one' : k.id.toLowerCase(), w = waiting.key === 'ENTER' ? 'enter' : waiting.key; say(WORDS.special[k.id] && wrong % 2 ? WORDS.special[k.id] : `that is the ${l}. we need the ${w}`); return; }
    if (phase !== 'play') return;
    const end = note(), x = k.g.position.x, p = V(clamp(x * 1.05, -6, 6), R(vis.top * .62, vis.top * .84), -6), ch = k.id;
    rocket(p, q => ch === ' ' ? hedgework(q, FIRE[0], 1.4) : ch === 'ENTER' || ch === '♥' ? heartwork(q, 1.7) : ch.length === 1 ? wordwork(ch, q, 3, 2.4, .8) : burst(q, FIRE[Math.floor(R(6))], 90, 5), topOf(k));
    typed = (typed + (ch === 'ENTER' ? ' ' : ch.length > 1 ? '' : ch.toLowerCase())).slice(-34); if (!end && hold <= 0) { if (WORDS.special[ch] && ch !== ' ') { say(WORDS.special[ch]); hold = 1.6; } else { sayRun++; $('said').firstElementChild.textContent = typed; } }
  }
  addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey || $('letter').open) return; const b = e.target.closest?.('button'); if (b && (e.key === 'Enter' || e.key === ' ')) return; if (e.repeat) return; let id = e.key.toUpperCase(); if (id === 'BACKSPACE') id = 'OOPS'; if (id === 'TAB' || id === 'SHIFT') return; const k = byId[id]; if (k) { Snd.start(); e.preventDefault(); type(k); } });
  $('go').onclick = () => { Snd.start(); const w = waiting?.key; if (w && byId[w]) press(byId[w]); else Snd.clack(); go(); };
  $('mute').onclick = () => { Snd.start(); const m = $('mute').getAttribute('aria-pressed') !== 'true'; $('mute').setAttribute('aria-pressed', m); $('mute').setAttribute('aria-label', m ? 'Turn sound on' : 'Mute sound'); Snd.mute(m); };

  /* ---- staging ---- */
  const party = { sofa: [0, .1, -1.5, .92], market: [4.2, .1, -1.8, .88], brit: [-4.2, .1, -1.8, .8], skate: [-5.3, 2.2, -4.4, .72], malta: [-2.15, 3.2, -4.6, .74], kart: [2.0, 3.1, -4.6, .72], usa: [5.35, 2.5, -4.8, .7], isle: [-5.7, 5.7, -6.6, .54], asia: [5.8, 5.7, -6.6, .54] };
  let dancer = null; if (PHOTOS.dance) { dancer = sprite('dance', 3.1); dancer.visible = false; scene.add(dancer); }
  async function pop(s, at, scale = 1, delay = 0) {
    s.g.position.set(...at); s.g.scale.setScalar(scale); s.up = 0; s.wob = 0; s.reset?.(); s.hinge.rotation.x = -1.6; s.props.forEach(p => p.scale.setScalar(.001)); if (delay) await wait(delay); s.g.visible = true; 
    Snd.hiss(500, 1500, .25, .16, 1.2); s.props.forEach((p, i) => tw(.7, t => p.scale.copy(p.userData.s).multiplyScalar(Math.max(.001, t)), E.back, .28 + i * .045));
    await tw(.75, t => { s.up = t; s.hinge.rotation.x = -1.6 * (1 - t); }, E.back); s.up = 1;
  }
  async function fold(s) { if (!s.g.visible) return; const a = s.props.map(p => p.scale.x); await tw(.32, t => { s.hinge.rotation.x = -1.6 * t; s.props.forEach((p, i) => p.scale.copy(p.userData.s).multiplyScalar(Math.max(.001, 1 - t))); }, E.in); s.g.visible = false; s.up = 0; if (s.name === 'bath') for (const v of Object.values(videos)) v.pause(); }
  const seat = (row, x) => V(x, -row * .16 * .995 - row * PITCH * .0998 + .33, row * PITCH * .995);

  function stageZero() {
    run++; tweens = []; phase = 'cover'; clouds.forEach(c => c.visible = c.userData.y < 0); waiting = null; light(null); hold = 0; ni = 0; typed = ''; wrong = 0; tune.stop();
    for (const s of Object.values(sets)) { s.g.visible = false; s.up = 0; s.poked = 0; s.busy = 0; } ride = null; Q.rotation.z = 0; if (dancer) dancer.visible = false; for (const v of Object.values(videos)) v.pause(); document.querySelectorAll('#picks button').forEach(b => b.setAttribute('aria-pressed', false)); $('reply').textContent = '';
    space.visible = false; Q.visible = true; Q.scale.setScalar(1.5); qs.busy = false; qs.awake = false; shape(false); face.scale.set(1, 1, 1); face.rotation.set(0, 0, 0); hat.visible = false; quills.rotation.set(0, 0, 0); fm.material.uniforms.map.value = tZ; Q.position.copy(topOf(byId.Z, .26)); byId.Z.down = 1;
    Object.assign(digs, { x: -3.75, y: 6.3, z: -3.2, s: .88, sag: 1 }); D[3].visible = true; D[4].visible = false; D[3].scale.setScalar(1); swim.visible = false; sw.mode = ''; sky.material.uniforms.alt.value = .04;
    look({ p: V(-3.75, 3.15, .5), w: 6.7, h: 9.9, el: .07, floor: -1.9 }, 2.2); $('title').textContent = WORDS.title; $('top').classList.remove('off'); $('wish').textContent = ''; button('Boop'); slip(true); snore();
  }
  const tune = { on: false, timers: [], play() { this.stop(); this.on = true; const bpm = .56; let t = .2; TUNE.forEach(([m, b], i) => { const at = t; this.timers.push(setTimeout(() => { Snd.box(m + 12, 0, .24); Snd.box(m, 0, .1); }, at * 1000)); t += b * bpm; }); for (let i = 0; i < 16; i++) { const c = CHORDS[i % 8], at = .2 + bpm + i * 4 * bpm; [c[0] - 12, c[1], c[2], c[1]].forEach((m, j) => this.timers.push(setTimeout(() => Snd.box(m, 0, j ? .07 : .15), (at + j * bpm) * 1000))); } }, stop() { this.timers.forEach(clearTimeout); this.timers = []; this.on = false; } };

  /* ---- the story ---- */
  async function story() {
    stageZero(); const me = run, live = () => { if (me !== run) throw 'restart'; };
    try {
      await expect('*', u => u.q || u.key || u.digit); live();
      // wake up
      sayRun++; button(); $('top').classList.add('off'); byId.Z.down = 0; Snd.sneeze(); await wait(.22); live(); qs.awake = true; fm.material.uniforms.map.value = tQ; qs.sq = 1; shake = .5; burst(Q.position.clone().add(V(0, 1.1, 1)), 0xffe2a8, 70, 4, .2);
      tw(.5, t => { Q.position.y = topOf(byId.Z, .26).y + Math.sin(t * Math.PI) * .9; }, E.out); await wait(.7); live();
      phase = 'intro'; $('wish').textContent = WORDS.meet; const hr = new Date().getHours(); say(`good ${hr >= 5 && hr < 12 ? 'mornign<<<ing' : hr >= 12 && hr < 17 ? 'aftrenoon<<<<<<ernoon' : 'evenign<<<ing'}${friend ? ' ' + friend.toLowerCase() : ''}. you have post. it is from my human`); button('Open it', 'w'); await expect('*', u => u.q); live();
      // the postcard
      const px = -3.1, ph = sets.post, W1 = WORDS.post; tw(1.2, t => sky.material.uniforms.alt.value = lerp(.04, .1, t)); look({ p: V(px + .1, 2.55, 0), w: 5.5, h: 6.5, el: .15 }, 2.6); rollTo(seat(2, px + (innerWidth > innerHeight * 1.2 ? 2.6 : 1.75)), 1, .7, .72);
      for (let i = 0; i < W1.length; i++) { const b = W1[i]; if (i) { ph.mode = b.screen; ph.mt = 0; ph.wob = .8; Snd.box(76, 0, .16); Snd.box(83, .08, .16); } $('wish').textContent = b.wish; say(b.say); button(); if (!i) await pop(ph, [px, .12, -1.35]); live(); await wait(.8); live(); button(b.button, 'w'); await expect('*'); live(); }
      fold(ph); look({ p: V(-3.6, 5.2, -1), w: 7.2, h: 6.6, el: -.02 }, 2.4); $('wish').textContent = WORDS.job.wish; say(WORDS.job.say); button(WORDS.job.button, 'w'); D[3].userData.jig = 1; Snd.box(72, 0, .16); Snd.box(67, .12, .16); await expect('*', u => u.q || u.digit); live();
      phase = 'count'; look({ p: V(1.15, 1.2, .4), w: 5.2, h: 5.6, el: .3 }); rollTo(seat(2, 2.3), 2, 1.0, .9); $('wish').textContent = WORDS.first.wish; say(WORDS.first.say); await wait(.7); live(); light(byId['7']); button('7', 'teal'); await expect('7'); live();

      let prev; const S = WORDS.steps, view6 = { brit: [5.3, 6.6, 2.35], malta: [5.2, 6.3, 2.0], kart: [5.5, 6.2, 2.0], skate: [4.9, 6.6, 2.25], isle: [5.3, 6.4, 2.15], usa: [5.5, 6.4, 2.15], asia: [5.4, 6.8, 2.35], print: [5.2, 6.6, 2.15], gym: [5.0, 6.4, 1.95] };
      for (let i = 0; i < S.length; i++) {
        const s = S[i], k = byId[s.key], x0 = k.g.position.x, x = x0 + (s.shift || 0), set = sets[s.set], wideK = innerWidth > innerHeight * 1.2 ? .86 : 1, [vw, vh, vy] = view6[s.set].map((v, j) => j === 1 ? v * wideK : j === 2 ? v * (wideK + 1) / 2 : v); light(null); button(); press(k, false); Snd.box(60 + [0, 4, 7, 12, 16, 19, 24][i], 0, .24); Snd.box(48 + [0, 4, 7, 12, 16, 19, 24][i], 0, .14); shake = .25; if (prev) fold(prev);
        look({ p: V(x, vy, 0), w: vw, h: vh, el: .2, az: s.side * .1 }, 3); digs.x = x; ride = null; Q.rotation.z = 0; const at = [x, .12, -1.35];
        if (s.ride) { set.g.position.set(...at); set.g.scale.setScalar(1); set.tick(clock, set, 0); ride = set.ride; ride(riding); rollTo(riding, 2, 1, .5); } else rollTo(seat(s.seat[0], x0 + s.seat[1]), 2, .8, .78);
        const n0 = sky.material.uniforms.alt.value; tw(1.6, t => sky.material.uniforms.alt.value = lerp(n0, .13 + (i + 1) * .04, t)); burst(topOf(k, .4), 0x9ffff4, 36, 3, .18); await wait(.12); live(); const up = pop(set, at); $('wish').textContent = s.wish; say(s.say); await up; live(); await wait(.9); live(); prev = set;
        if (s.more) { // a second page of photos on the same key
          const m = s.more, two = sets[m.set], [aw, ah, ay] = view6[m.set]; button(m.button, 'w'); await expect('*'); live(); button(); Snd.box(67 + i * 2, 0, .2); ride = null; Q.rotation.z = 0; fold(set); look({ p: V(x, ay * (wideK + 1) / 2, 0), w: aw, h: ah * wideK, el: .2, az: -s.side * .1 }, 3); rollTo(seat(m.seat[0], x0 + m.seat[1]), 2, .8, .78); const up2 = pop(two, at); $('wish').textContent = m.wish; say(m.say); await up2; live(); await wait(.9); live(); prev = two;
        }
        const nx = S[i + 1]; if (!nx) break; light(byId[nx.key]); button(nx.key, 'teal'); await expect(nx.key); live();
      }
      // the handstand, and how it should be done
      const ask = async b => { button(b.button, 'w'); await expect('*'); live(); $('wish').textContent = b.wish; say(b.say); button(); };
      await wait(.8); live(); await ask(WORDS.handstand); sets.gym.hand(); await wait(3.2); live();
      await ask(WORDS.topple); const tx = byId['1'].g.position.x + .55; fold(prev); prev = sets.bath; look({ p: V(tx, 2.25, 0), w: 4.9, h: 6.4, el: .2, az: .1 }, 3); channel('topple', WORDS.topple.label); pop(prev, [tx, .12, -1.35]); await wait(3.4); live(); prev.want = true; [84, 88, 91].forEach((m, i) => Snd.box(m, .1 + i * .22, .16)); await wait(1.2); live();
      await ask(WORDS.bath); channel('tv', WORDS.bath.label); await wait(1.6); live(); light(byId.ENTER); button('Enter', 'w'); await expect('NEXT', u => u.key?.id === 'ENTER'); live();
      // Enter: line it up first, then really press it
      fold(prev); const en = byId.ENTER, ex = en.g.position.x; digs.x = ex - 1.7; digs.y = 5.6; look({ p: V(ex - 1.1, 3.1, .5), w: 6.8, h: 8, el: .16 }, 2.6); rollTo(topOf(en, .28).add(V(-.1, .06, -.42)), 3, 1.2); button(); $('wish').textContent = midnight(); const tickId = setInterval(() => { if (me === run && phase === 'count') $('wish').textContent = midnight(); else clearInterval(tickId); }, 1000); say('i cannot read clocks. press it anyway'); await wait(1.3); live(); light(en); button('Enter', 'w'); await expect('ENTER', u => u.q || u.digit); live();

      await launch(me, live); await finale(me, live);
    } catch (e) { if (e !== 'restart') throw e; }
  }

  async function launch(me, live) {
    phase = 'launch'; light(null); button(); press(byId.ENTER, false); $('wish').textContent = ''; say('oh no. oh n'); shake = .5; await tw(.12, t => face.scale.set(1 + t * .2, 1 - t * .8, 1)); live(); shape(true); const a = Q.position.clone(); Snd.hiss(120, 900, .9, .3, 1);
    await tw(.9, t => { Q.position.x = a.x + Math.sin(t * 90) * .06 * t; Q.position.y = a.y - t * .12; spark(a.x + R(-.5, .5), a.y + .1, a.z, R(-2, 2), R(0, 1), R(0, 2), 0xffb070, .5, .3, 1); shake = t * .5; }, E.lin); live();
    Snd.whoosh(2.2); shake = 1; slip(false); burst(a, 0xffc890, 120, 6, .4); byId.ENTER.down = 1; space.visible = true; clouds.forEach(c => { c.visible = true; c.material.opacity = 1; }); look({ p: view.p.clone(), w: 8.3, h: 7.8, el: .02 }, 9); digs.x = 0; const dy = digs.y, c0 = view.p.clone(), n0 = sky.material.uniforms.alt.value; say('wheeeeeeeeeeeeeeee');
    await tw(2.7, t => { const lag = clamp(t * 1.12 - .02, 0, 1); view.p.lerpVectors(c0, V(0, 25, -2), t); digs.y = lerp(dy, 25.8, lag); digs.s = lerp(.88, 1, t); sky.material.uniforms.alt.value = lerp(n0, 1, t);
      Q.position.set(lerp(a.x, -2.3, t), lerp(a.y, 22, t) + Math.sin(t * Math.PI) * 2.2, lerp(a.z, -1.6, t)); quills.rotation.x -= .3; quills.rotation.z += .12; for (let i = 0; i < 5; i++) spark(Q.position.x + R(-.25, .25), Q.position.y + R(.1, .7), Q.position.z, R(-.7, .7), R(-9, -2), R(-.7, .7), [0xffd27a, 0xff8f60, 0xffffff][i % 3], R(.4, .9), .34, 1); if (t > .1 && t < .9) spark(R(-5, 5), view.p.y + 7, R(-5, 1), 0, -26, 0, 0xffc9d8, .8, .16, 0); }, E.io); live();
    Snd.pop(); burst(Q.position.clone().add(V(0, .85, .3)), 0x9ffff4, 80, 4, .28); Q.visible = false;
    // space
    swim.position.copy(Q.position).add(V(0, .85, 0)); swim.visible = true; swim.scale.setScalar(1.25); sw.mode = 'in'; sw.from.copy(swim.position); sw.t = 0; Snd.box(84, 0, .12); Snd.box(79, .3, .12); $('wish').textContent = 'Look at all that training paying off.'; say('i am doing the bath thing. but in spcae<<<ace'); slip(true); await wait(3.4); live(); sw.mode = 'at';
    const L = WORDS.wishes; $('wish').textContent = WORDS.push; button('Push', 'w'); say('this is heavier than the soap');
    for (let i = 0; i <= L.length; i++) { await Promise.race([expect('*', u => u.swim || u.digit), wait(12)]); waiting = null; live(); sw.push = 1; await wait(.16); live(); D[3].userData.jig = 1 + i * .35; Snd.squeak(); Snd.tone(150, 80, .2, .4, 'triangle'); shake = .2 + i * .14; const p = D[3].getWorldPosition(V(0, 0, 0)); burst(p.add(V(-.2, -1, .6)), 0xffe2a8, 22, 2.5, .2); if (L[i]) { $('wish').textContent = L[i][0]; say(L[i][1]); hearts(p, 3); Snd.box([76, 79, 84][i], .1, .16); } await wait(.35); live(); }
    button(); await wait(.35); live(); const p = D[3].getWorldPosition(V(0, 0, 0)); D[3].visible = false; Snd.pop(); Snd.boom(.9); shake = 1.1; confetti(p, 150, V(0, 2, 2), 6); burst(p, 0xffb98a, 160, 7, .34); sw.mode = 'spin'; sw.t = 0; slip(false); if (!calm) sky.material.uniforms.flash.value = .45; await wait(1.1); live();
    D[4].visible = true; Snd.inflate(); await tw(1.25, t => D[4].scale.setScalar(Math.max(.01, t)), E.el); live(); [72, 76, 79, 84].forEach((m, i) => Snd.box(m, i * .07, .22)); hearts(p, 6);
  }

  let showT = null;
  async function finale(me, live) {
    phase = 'party'; $('title').textContent = greeting(); $('top').classList.remove('off'); $('live').textContent = greeting(); tune.play(); sw.mode = 'orbit'; sw.t = 0;
    const high = clouds.filter(c => c.userData.y > 0); tw(1.1, t => high.forEach(c => c.material.opacity = 1 - t)).then(() => high.forEach(c => c.visible = false));
    const show = async () => { let n = 0; while (me === run) { if (phase === 'party' || (phase === 'play' && performance.now() - lastPlay > 9000)) { const top = V(R(-.5, .5), vis.top * .8, -7.5), wide = Math.min(vis.w * .86, 17); const kind = n++ % 4; if (kind === 0) await rocket(top, q => wordwork(friend || 'hello you', q, wide, 3.6)); else if (kind === 1) for (let i = 0; i < 3; i++) { rocket(V((i - 1) * vis.w * .3, vis.top * R(.66, .86), -8), q => hedgework(q, FIRE[(n + i) % 4], 1.1)); await wait(.35); } else if (kind === 2) await rocket(top, q => heartwork(q, 2.1)); else for (let i = 0; i < 4; i++) { rocket(V(R(-.42, .42) * vis.w, vis.top * R(.6, .9), -8), q => burst(q, FIRE[Math.floor(R(6))], calm ? 50 : 110, 5.5)); await wait(.28); } await wait(kind ? 1.9 : 3.7); } else await wait(1); } };
    look({ p: V(0, 6, -1), w: 13.4, h: 19, el: .17, floor: -3 }, 1.35); const y0 = digs.y; tw(3, t => { digs.y = lerp(y0, 9.3, t); digs.z = lerp(-3.2, -5, t); digs.s = lerp(1, 1.35, t); sky.material.uniforms.alt.value = lerp(1, .34, t); }, E.io);
    await wait(1.5); live(); rain(200); Object.keys(party).forEach((n, i) => pop(sets[n], party[n].slice(0, 3), party[n][3], i * .2)); if (dancer) { dancer.visible = true; dancer.position.copy(topOf(byId.S, .05)); tw(.6, t => dancer.scale.setScalar(Math.max(.01, t)), E.back, .8); } keys.forEach(k => tw(.01, () => { }, E.lin, (k.g.position.x + 7) * .09).then(() => { k.down = 1; k.flash = 1; })); await wait(1.4); live(); show().catch(() => {}); await wait(4.6); live();
    // splashdown
    sw.mode = 'dive'; sw.from.copy(swim.position); sw.t = 0; await wait(.95); live(); swim.visible = false; space.visible = false; Q.position.copy(topOf(byId[' '], .28)); Q.rotation.z = 0; ride = null; Q.scale.setScalar(1.35); Q.visible = true; hat.visible = true; shape(false); shake = .5; bump(); Snd.sneeze(); burst(Q.position.clone().add(V(0, .6, .6)), 0x9ffff4, 90, 4, .24); await tw(.5, t => face.scale.set(1 + (1 - t) * .3, Math.max(.01, t), 1), E.back); live();
    $('wish').textContent = ''; say('i did it. nobody panic'); button('Open the letter', 'w'); slip(true); await expect('NONE'); live(); $('letter').showModal ? $('letter').show() : $('letter').setAttribute('open', ''); slip(false); $('top').classList.add('off'); Snd.hiss(800, 2400, .2, .2, 1); $('letter').scrollTop = 0; $('letter').focus({ preventScroll: true });
  }
  let lastPlay = 0;
  $('play').onclick = () => { $('letter').close(); tune.stop(); phase = 'play'; lastPlay = 0; ni = 0; $('top').classList.add('off'); look({ p: V(0, 5, 0), w: 13.4, h: 18, el: .34, floor: -4 }, 1.8); $('wish').textContent = "Mash anything. It's rigged to always play the right tune."; say('go on. type with your whole face'); hold = 2.2; button('Letter', 'w teal'); slip(true); expect('NONE').then(() => { if (phase !== 'play') return; slip(false); $('letter').show(); phase = 'party'; look({ p: V(0, 6, -1), w: 13.4, h: 19, el: .17, floor: -3 }, 1.6); }); Snd.clack(); };
  document.querySelectorAll('#picks button').forEach(b => b.onclick = () => { const [word, reply] = WORDS.picks[b.dataset.k], on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); Snd.clack(); if (!on) return; $('reply').textContent = reply; Snd.box(76, .05, .16); Snd.box(83, .14, .16); const top = V(0, vis.top * .8, -7.5); rocket(top, q => wordwork(word, q, Math.min(vis.w * .86, 15), 3)); });
  $('again').onclick = () => { $('letter').close(); Snd.clack(); story(); };

  /* ---- every frame ---- */
  const _w = V(0, 0, 0), litC = new Color(0x2fe0d0); let clock = 0;
  let draw = true;
  function frame(dt) {
    clock += dt; const t = clock; U.t.value = t; if (hold > 0) hold -= dt;
    for (const w of [...tweens]) { w.t += dt; if (w.t < 0) continue; const p = Math.min(1, w.t / w.d); w.fn(w.e(p)); if (p >= 1) { const i = tweens.indexOf(w); if (i >= 0) tweens.splice(i, 1); w.res(); } }
    for (const k of keys) { k.down = k.id === 'Z' && phase === 'cover' ? 1 : Math.max(0, k.down - dt * 5); k.flash = Math.max(0, k.flash - dt * 2.2); const y = k.y0 - Math.min(1, k.down * 1.6) * .2; k.g.position.y = damp(k.g.position.y, y, 34, dt); const g = Math.max(k.flash * .8, k.lit * (.55 + .4 * Math.sin(t * 5))); k.m.material.emissiveIntensity = g; }
    if (litKey) { topOf(litKey, .32).add(_w.set(0, 0, 0)); ring.position.copy(topOf(litKey, .34)); const q = (t * .9) % 1; ring.scale.set((1 + q * .7) * Math.max(1, litKey.w), 1 + q * .7, 1); ring.material.opacity = 1 - q; }
    // Qwerty
    if (ride) { ride(riding); if (!qs.busy) Q.position.copy(riding); }
    if (Q.visible && face.visible) {
      const qa = clamp(Math.atan2(cam.position.x - Q.position.x, cam.position.z - Q.position.z), -1.3, 1.3);
      const asleep = !qs.awake, br = Math.sin(t * (asleep ? 1.5 : 2.6)); qs.sq = Math.max(0, qs.sq - dt * 1.9); const s = Math.sin(qs.sq * 18) * qs.sq * .16; if (!qs.busy) { fm.scale.set(1 - br * .008 + s, 1 + br * (asleep ? .026 : .013) - s, 1); cb.scale.y = .27 - br * .008 + s * .1; rump.scale.set(1 - br * .008 + s, 1 + br * .012 - s, 1); }
      nd.set(aim.x, -aim.y); face.rotation.y = damp(face.rotation.y, qa * .82 + (asleep ? Math.sin(t * .5) * .1 : (down ? 0 : clamp(aim.x, -1, 1) * .3) + Math.sin(t * .7) * .07), 7, dt); rump.rotation.y = qa * .3 - face.rotation.y * .75; face.rotation.x = damp(face.rotation.x, (asleep ? .02 : down ? 0 : aim.y * .1) - clamp(now.el + aim.dy, 0, 1.2) * .5, 6, dt); face.rotation.z = damp(face.rotation.z, asleep ? Math.sin(t * .75) * .035 : Math.sin(t * 1.1) * .03, 4, dt);
      if (qs.awake) { qs.blink -= dt; if (qs.blink < 0) { fm.material.uniforms.map.value = tZ; if (qs.blink < -.13) { fm.material.uniforms.map.value = tQ; qs.blink = R(1.6, 4.6); } } }
    }
    for (const z of zs) { z.visible = phase === 'cover'; const q = (t * .28 + z.userData.i / 3) % 1; z.position.set(Q.position.x + .7 + q * 1.1 + Math.sin(t * 2 + z.userData.i) * .1, Q.position.y + 2.7 + q * 1.9, Q.position.z + .9); z.scale.setScalar(.4 + q * .7); z.material.opacity = Math.min(1, q * 5) * (1 - q); }
    const facing = (o, k = 1 - Math.exp(-9 * dt)) => { o.getWorldPosition(_w); const dx = cam.position.x - _w.x, dz = cam.position.z - _w.z, dy = cam.position.y - _w.y - (o.userData.h || 2) * .5; o.rotation.y = lerp(o.rotation.y, clamp(Math.atan2(dx, dz), -1.4, 1.4) * o.userData.turn, k); o.rotation.x = lerp(o.rotation.x, -clamp(Math.atan2(dy, Math.hypot(dx, dz)) * o.userData.tilt, -.06, .4), k); };
    if (dancer?.visible) { facing(dancer); const n = dancer.userData.n, f = Math.floor(t * 9) % (2 * n - 2); dancer.userData.show(f < n ? f : 2 * n - 2 - f); }
    for (const s of Object.values(sets)) { if (!s.g.visible) continue; s.tick?.(t, s, dt); for (const o of s.turn) facing(o); s.wob = Math.max(0, s.wob - dt * 1.4); s.hinge.rotation.z = Math.sin(s.wob * 20) * s.wob * .09; if (phase === 'party' && s.up > .99 && !calm) s.hinge.position.y = Math.abs(Math.sin(t * 5.6 + s.g.position.x)) * .1; else s.hinge.position.y = 0; }
    if (space.visible) { duckling.rotation.set(Math.sin(t * .5) * .5, t * .35, t * .22); duckling.position.y = 29.6 + Math.sin(t * .8) * .25; }
    dig.position.set(damp(dig.position.x, digs.x, 3, dt), digs.y, digs.z); dig.scale.setScalar(digs.s);
    D.forEach((d, i) => { const u = d.userData; u.jig = Math.max(0, (u.jig || 0) - dt * 1.1); d.position.y = Math.sin(t * .9 + i * 1.1) * .13 - (i === 3 ? .16 : 0) + Math.sin(u.jig * 16) * u.jig * .16; d.rotation.z = Math.sin(t * .7 + i) * .04 + (i === 3 ? -.13 : 0) + Math.sin(u.jig * 22) * u.jig * .3; d.rotation.y = Math.sin(t * .5 + i * 2) * .16; d.position.x = u.x; });
    // swimmer
    if (swim.visible) {
      sw.t += dt; sw.fr += dt * (sw.mode === 'spin' ? 26 : 12); const n = SW.n, L = 2 * n - 2, f0 = Math.floor(sw.fr) % L, f = f0 < n ? f0 : L - f0; sm.uniforms.fr.value.set((f % SW.cols) / SW.cols, 1 - (Math.floor(f / SW.cols) + 1) / SW.rows, 1 / SW.cols, 1 / SW.rows);
      const sx = digs.x + 2.55, sy = digs.y; sw.push = Math.max(0, sw.push - dt * 2.6); const pu = Math.sin(sw.push * Math.PI) * .5; let x, y, z = -1.6, a = 0, flip = 0;
      if (sw.mode === 'in') { const q = Math.min(1, sw.t / 3.3), e = E.io(q); x = lerp(sw.from.x, sx - 2.15, e); y = lerp(sw.from.y, sy - 2.62, e) + Math.sin(q * 9.42) * .35; a = Math.sin(q * 9.42) * .3 * (1 - q) + e * .6; }
      else if (sw.mode === 'at') { x = sx - 2.15 + pu * .8; y = sy - 2.62 + pu + Math.sin(t * 2.4) * .07; a = .62 + Math.sin(t * 1.9) * .05; }
      else if (sw.mode === 'spin') { const q = Math.min(1, sw.t / 1.9), e = E.out(q); x = sx - 2.15 - e * .9; y = sy - 2.62 - e * .5; a = .62 + e * 6.283 - e * .5; }
      else if (sw.mode === 'orbit') { const w = sw.t * .85 + 3.6, r = Math.min(5.2, vis.w * .36); x = Math.cos(w) * r; y = digs.y + Math.sin(w * 2) * 1.2 - .2; z = digs.z + 2 + Math.sin(w) * 2.4; flip = lerp(0, Math.PI, clamp(.5 + Math.sin(w) * 1.6 * 1, 0, 1)); a = Math.cos(w * 2) * .16; }
      else { const q = E.in(Math.min(1, sw.t / .95)), e = topOf(byId[' '], 1); x = lerp(sw.from.x, e.x, q); y = lerp(sw.from.y, e.y, q) + Math.sin(q * 3.14) * 1.4; z = lerp(sw.from.z, e.z, q); a = -1.1 * q; }
      if (sw.mode === 'orbit' && sw.t < 1.6) { const q = E.io(sw.t / 1.6); swim.position.lerp(_w.set(x, y, z), Math.min(1, q * dt * 9)); } else if (sw.mode === 'dive') swim.position.set(x, y, z); else swim.position.lerp(_w.set(x, y, z), 1 - Math.exp(-14 * dt));
      sb.rotation.z = damp(sb.rotation.z, a, 9, dt); swim.rotation.y = damp(swim.rotation.y, flip + clamp(Math.atan2(cam.position.x - swim.position.x, cam.position.z - swim.position.z), -1.2, 1.2) * .8, 8, dt); swim.scale.setScalar(sw.mode === 'orbit' ? damp(swim.scale.x, 1.35, 2, dt) : sw.mode === 'dive' ? swim.scale.x : 1.25);
      if (Math.random() < dt * 34) { const b = sb.localToWorld(_w.set(-1.3, R(-.5, .3), 0)); spark(b.x, b.y, b.z, R(-.3, .3), R(-.4, .5), 0, Math.random() < .5 ? 0x9ffff4 : 0xffe2a8, R(.9, 1.9), R(.12, .3), .2); }
    }
    // particles
    { const { p, c, s, v, o, k, z, t: T0, L, g, h } = P; for (let i = 0, j = 0; i < N; i++, j += 3) { if (!L[i]) continue; const a = T0[i] += dt; if (a >= L[i]) { L[i] = 0; s[i] = 0; continue; } let f;
      if (h[i]) { const q = 1 - (1 - Math.min(1, a / .55)) ** 3, fall = Math.max(0, a - h[i]); p[j] = o[j] + (v[j] - o[j]) * q; p[j + 1] = o[j + 1] + (v[j + 1] - o[j + 1]) * q - fall * fall * g[i] * .5; p[j + 2] = o[j + 2] + (v[j + 2] - o[j + 2]) * q; f = 1 - fall / (L[i] - h[i]); f *= .78 + .22 * Math.sin(a * 21 + i); }
      else { const d = Math.exp(-1.7 * dt); v[j] *= d; v[j + 1] = v[j + 1] * d - g[i] * dt; v[j + 2] *= d; p[j] += v[j] * dt; p[j + 1] += v[j + 1] * dt; p[j + 2] += v[j + 2] * dt; f = 1 - a / L[i]; f = f * (1.4 - .4 * f); }
      c[j] = k[j] * f; c[j + 1] = k[j + 1] * f; c[j + 2] = k[j + 2] * f; s[i] = z[i] * (.45 + .55 * f); }
      pg.attributes.position.needsUpdate = pg.attributes.col.needsUpdate = pg.attributes.size.needsUpdate = true; }
    { let any = false; cd.forEach((q, i) => { if (q.l > 0) { any = true; q.l -= dt; const d = Math.exp(-1.5 * dt); q.v.multiplyScalar(d); q.v.y -= 2.6 * dt; q.p.addScaledVector(q.v, dt); q.p.x += Math.sin(t * 3 + i) * .5 * dt; q.r.addScaledVector(q.w, dt); co.scale.setScalar(Math.min(1, q.l)); } else co.scale.setScalar(0); co.position.copy(q.p); co.rotation.set(q.r.x, q.r.y, q.r.z); co.updateMatrix(); cf.setMatrixAt(i, co.matrix); }); cf.visible = any; cf.instanceMatrix.needsUpdate = true; }
    clouds.forEach((m, i) => { m.position.x = m.userData.x + Math.sin(t * .12 + m.userData.p) * 1.1; m.position.y = m.userData.y + Math.sin(t * .3 + m.userData.p) * .12; });
    sky.material.uniforms.flash.value *= Math.exp(-4 * dt); starMat.uniforms.k.value = .3 + sky.material.uniforms.alt.value * .9;
    sun.target.position.set(0, 0, 1); sun.target.updateMatrixWorld(); camera(dt, t); if (draw) gl.render(scene, cam);
  }

  bar(95, 'Nearly awake'); story(); for (let i = 0; i < 40; i++) camera(.1, 0); frame(.016); document.body.classList.add('ready');
  let last = performance.now(), paused = false; document.addEventListener('visibilitychange', () => { last = performance.now(); if (document.hidden) tune.stop(); });
  gl.setAnimationLoop(n => { if (paused) return; const raw = (n - last) / 1000; last = n; const dt = clamp(raw, .001, .05); slow = slow * .95 + raw * .05; if (slow > .034 && quality > 1.1 && clock > 3) { quality = Math.max(1, quality - .35); slow = .016; resize(); } frame(dt); });
  window.card = { step(s, d = .033) { paused = true; for (let i = 0; i < s / d; i++) frame(d); }, async run(s, d = .033) { paused = true; const n = Math.ceil(s / d); for (let i = 0; i < n; i++) { draw = i === n - 1; frame(d); await null; await null; await null; } }, go, resume() { paused = false; }, get phase() { return phase; } };
}
