/**
 * Capire l'AI — Reel 15 Renderer (Cinematic Edition • ElevenLabs Alessandro)
 * "Leggi qualsiasi PDF da 50 pagine in 20 secondi (NotebookLM Gratis)"
 * - Voce reale ElevenLabs Alessandro (44.83s) + silencedetect clause & word timing
 * - Piano sequenza 3D continuo + UnrealBloomPass + Volumetric God-Rays + Bokeh + Dutch-Angle
 * - Safe-zone IG & TikTok 9:16 + Cover 3:4 + Mastering -14 LUFS
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn, execSync } from 'node:child_process';
import { buildCustomSoundtrackAndMaster } from './audio/sound-engine.mjs';

const MODE = process.argv[2] || 'full'; // 'preview' | 'full'
const FRESH = process.argv.includes('--fresh');
const FPS = 24;
const ROOT = process.cwd();
const WORK_DIR = '/tmp/reel15_cinema_el';
const CHROME_BIN =
  '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell';

const ELEVENLABS_VOICE_MP3 = path.join(
  ROOT,
  'public/assets/aistudio/ElevenLabs_2026-11-29T13_13_50_Alessandro_-_Stoic__Breathy___Steady_pvc_s50_sim75_v4_32c7353c.mp3'
);
const OUT_MP4 = path.join(ROOT, 'public/instagram/reels/reel-15-pdf-50-pagine-20-secondi.mp4');
const OUT_POSTER = path.join(ROOT, 'public/instagram/reels/reel-15-poster.jpg');

if (!fs.existsSync(ELEVENLABS_VOICE_MP3)) {
  throw new Error(`Missing ElevenLabs voice MP3: ${ELEVENLABS_VOICE_MP3}`);
}

fs.mkdirSync(WORK_DIR, { recursive: true });
fs.mkdirSync(path.dirname(OUT_MP4), { recursive: true });

// Exact clause boundaries extracted from Alessandro MP3 via ffmpeg silencedetect
const CLAUSE_TIMINGS = [
  { start: 0.08, end: 2.58, cls: 'active', tokens: ['Se', 'leggi', 'ancora', 'PDF', 'infiniti,'] },
  {
    start: 2.74,
    end: 5.67,
    cls: 'active-amber',
    explicitWords: [
      { t: 'contratti,', s: 2.74, e: 3.35 },
      { t: 'o', s: 3.53, e: 3.68 },
      { t: 'dispense', s: 3.68, e: 4.31 },
      { t: 'riga', s: 4.38, e: 4.82 },
      { t: 'per', s: 4.82, e: 5.05 },
      { t: 'riga,', s: 5.05, e: 5.67 },
    ],
  },
  { start: 6.07, end: 7.94, cls: 'active-red', tokens: ['stai', 'regalando', 'ore', 'della', 'tua', 'vita.'] },
  {
    start: 8.37,
    end: 10.84,
    cls: 'active-green',
    explicitWords: [
      { t: 'Ti', s: 8.37, e: 8.55 },
      { t: 'mostro', s: 8.55, e: 8.95 },
      { t: 'come', s: 8.95, e: 9.20 },
      { t: 'farlo', s: 9.20, e: 9.48 },
      { t: 'gratis,', s: 9.48, e: 9.74 },
      { t: 'in', s: 9.88, e: 10.04 },
      { t: '20', s: 10.04, e: 10.35 },
      { t: 'secondi.', s: 10.35, e: 10.84 },
    ],
  },
  { start: 11.33, end: 14.82, cls: 'active', tokens: ['Che', 'sia', 'un', 'preventivo,', 'una', 'dispensa,', 'o', 'un', 'contratto', "d'affitto,"] },
  { start: 15.13, end: 17.96, cls: 'active-amber', tokens: ['nessuno', 'ha', 'tempo', 'per', '40', 'pagine', 'di', 'burocratese.'] },
  {
    start: 18.31,
    end: 21.39,
    cls: 'active-red',
    explicitWords: [
      { t: 'E', s: 18.31, e: 18.45 },
      { t: 'il', s: 18.45, e: 18.62 },
      { t: 'rischio', s: 18.62, e: 19.05 },
      { t: 'è', s: 19.26, e: 19.38 },
      { t: 'saltare', s: 19.38, e: 19.82 },
      { t: 'proprio', s: 19.82, e: 20.18 },
      { t: 'la', s: 20.18, e: 20.32 },
      { t: 'clausola', s: 20.32, e: 20.85 },
      { t: 'che', s: 20.85, e: 21.02 },
      { t: 'ti', s: 21.02, e: 21.15 },
      { t: 'frega.', s: 21.15, e: 21.39 },
    ],
  },
  {
    start: 21.80,
    end: 24.34,
    cls: 'active',
    explicitWords: [
      { t: 'Apri', s: 21.80, e: 22.10 },
      { t: 'NotebookLM,', s: 22.10, e: 23.00 },
      { t: 'è', s: 23.14, e: 23.28 },
      { t: 'gratis', s: 23.28, e: 23.73 },
      { t: 'di', s: 23.88, e: 24.02 },
      { t: 'Google.', s: 24.02, e: 24.34 },
    ],
  },
  {
    start: 24.74,
    end: 27.15,
    cls: 'active',
    explicitWords: [
      { t: 'Carichi', s: 24.74, e: 25.18 },
      { t: 'il', s: 25.18, e: 25.30 },
      { t: 'documento', s: 25.30, e: 25.75 },
      { t: 'e', s: 25.98, e: 26.08 },
      { t: 'incolli', s: 26.08, e: 26.48 },
      { t: 'questo', s: 26.48, e: 26.78 },
      { t: 'prompt:', s: 26.78, e: 27.15 },
    ],
  },
  { start: 27.50, end: 29.52, cls: 'active-green', tokens: ['Riassumi', 'in', '5', 'punti', 'semplici,'] },
  { start: 29.68, end: 32.59, cls: 'active-green', tokens: ['ed', 'evidenzia', 'costi', 'nascosti,', 'scadenze', 'e', 'rischi.'] },
  {
    start: 32.98,
    end: 37.57,
    cls: 'active-green',
    explicitWords: [
      { t: 'In', s: 32.98, e: 33.18 },
      { t: '20', s: 33.18, e: 33.52 },
      { t: 'secondi', s: 33.52, e: 34.00 },
      { t: 'hai', s: 34.00, e: 34.20 },
      { t: 'tutto', s: 34.20, e: 34.45 },
      { t: 'chiaro,', s: 34.45, e: 34.71 },
      { t: 'senza', s: 34.88, e: 35.25 },
      { t: 'errori,', s: 35.25, e: 35.70 },
      { t: 'e', s: 35.86, e: 35.98 },
      { t: 'con', s: 35.98, e: 36.22 },
      { t: 'la', s: 36.22, e: 36.35 },
      { t: 'pagina', s: 36.35, e: 36.82 },
      { t: 'esatta', s: 36.82, e: 37.18 },
      { t: 'delle', s: 37.18, e: 37.36 },
      { t: 'fonti.', s: 37.36, e: 37.57 },
    ],
  },
  { start: 37.91, end: 41.70, cls: 'active', tokens: ['Questo', 'è', 'uno', 'dei', '15', 'prompt', 'del', 'Kit', 'gratuito', 'su', 'capirelai.com.'] },
  {
    start: 42.04,
    end: 44.65,
    cls: 'active-amber',
    explicitWords: [
      { t: 'Commenta', s: 42.04, e: 42.68 },
      { t: '"PDF"', s: 42.68, e: 43.18 },
      { t: 'qui', s: 43.18, e: 43.38 },
      { t: 'sotto,', s: 43.38, e: 43.74 },
      { t: 'o', s: 43.89, e: 44.00 },
      { t: 'link', s: 44.00, e: 44.28 },
      { t: 'in', s: 44.28, e: 44.42 },
      { t: 'bio.', s: 44.42, e: 44.65 },
    ],
  },
];

function distributeWords(start, end, tokens) {
  const weights = tokens.map((tok) => {
    const clean = tok.replace(/[^a-zA-Z0-9àèéìòù×€%]/g, '');
    return Math.max(1.5, clean.length + 1.1);
  });
  const sumW = weights.reduce((a, b) => a + b, 0);
  const span = end - start;
  let cur = start;
  return tokens.map((t, idx) => {
    const dur = (weights[idx] / sumW) * span;
    const s = Number(cur.toFixed(3));
    const e = Number((idx === tokens.length - 1 ? end : cur + dur).toFixed(3));
    cur += dur;
    return { t, s, e };
  });
}

const phrases = CLAUSE_TIMINGS.map((c) => ({
  start: c.start,
  end: c.end,
  cls: c.cls,
  words: c.explicitWords || distributeWords(c.start, c.end, c.tokens),
}));

const lastEndSec = 44.65;
const duration = 45.65;

const cues = {
  duration,
  lastEndSec,
  ventiWord: 10.04,
  b2Start: 11.08,
  clausolaWord: 20.32,
  b3Start: 21.55,
  notebookWord: 22.10,
  promptWord: 26.78,
  b4Start: 32.72,
  b5Start: 37.70,
  urlWord: 40.85,
  phrases,
};

console.log('[1/4] Using ElevenLabs Alessandro MP3:', path.basename(ELEVENLABS_VOICE_MP3));
console.log('[2/4] Reel 15 Cinematic Cues ready:', JSON.stringify({ ...cues, phrases: `${phrases.length} phrases` }));

// Cinematic Spatial SFX synced to Alessandro's delivery
const sfxEvents = [
  { type: 'boom', t: 0.04, amp: 0.44, dur: 0.78, startHz: 118, endHz: 32 },
  { type: 'chime', t: 1.45, freqs: [523.25, 783.99], amp: 0.14, dur: 0.42 },
  { type: 'boom', t: 6.07, amp: 0.36, dur: 0.50, startHz: 110, endHz: 36 },
  { type: 'boom', t: cues.ventiWord, amp: 0.46, dur: 0.58, startHz: 150, endHz: 36 },
  { type: 'chime', t: cues.ventiWord + 0.04, freqs: [587.33, 880.0, 1174.66], amp: 0.17, dur: 0.52 },
  { type: 'whoosh', t: cues.b2Start - 0.20, dur: 0.56, panDir: 1, amp: 0.27 },
  { type: 'glitch', t: cues.clausolaWord - 0.14, dur: 0.38, amp: 0.22 },
  { type: 'boom', t: cues.clausolaWord, amp: 0.48, dur: 0.54, startHz: 125, endHz: 34 },
  { type: 'whoosh', t: cues.b3Start - 0.20, dur: 0.56, panDir: -1, amp: 0.27 },
  { type: 'boom', t: cues.notebookWord, amp: 0.38, dur: 0.38, startHz: 165, endHz: 50 },
  { type: 'chime', t: cues.notebookWord, freqs: [523.25, 783.99], amp: 0.16, dur: 0.40 },
  { type: 'boom', t: cues.promptWord, amp: 0.38, dur: 0.38, startHz: 185, endHz: 56 },
  { type: 'chime', t: cues.promptWord, freqs: [659.25, 987.77], amp: 0.17, dur: 0.42 },
  ...Array.from({ length: 6 }, (_, i) => ({
    type: 'click',
    t: 27.55 + i * 0.26,
    pitch: 0.96 + i * 0.04,
    amp: 0.14,
  })),
  { type: 'whoosh', t: cues.b4Start - 0.20, dur: 0.55, panDir: 1, amp: 0.27 },
  { type: 'boom', t: 33.18, amp: 0.48, dur: 0.60, startHz: 145, endHz: 36 },
  { type: 'chime', t: 33.22, freqs: [523.25, 659.25, 1046.5], amp: 0.19, dur: 0.66 },
  { type: 'pop', t: 36.35, baseHz: 440, amp: 0.22 },
  { type: 'whoosh', t: cues.b5Start - 0.22, dur: 0.58, panDir: -1, amp: 0.27 },
  { type: 'boom', t: cues.urlWord, amp: 0.46, dur: 0.76, startHz: 120, endHz: 32 },
  { type: 'chime', t: cues.urlWord + 0.04, freqs: [349.23, 523.25, 659.25, 1046.5], amp: 0.21, dur: 1.35 },
];

const cachedMaster = path.join(WORK_DIR, 'audio_master.m4a');
let audioMaster;
if (!FRESH && MODE === 'full' && fs.existsSync(cachedMaster)) {
  console.log('[3/4] Reusing cached Reel 15 Cinematic audio master...');
  audioMaster = cachedMaster;
} else {
  console.log('[3/4] Mastering Alessandro + Dark-Tech Bed + Cinema SFX (-14 LUFS)...');
  audioMaster = buildCustomSoundtrackAndMaster({
    rawMp3: ELEVENLABS_VOICE_MP3,
    duration: cues.duration,
    lastEndSec: cues.lastEndSec,
    beatStartSec: cues.ventiWord,
    sfxEvents,
    outDir: WORK_DIR,
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ttf': 'font/ttf',
};
const CUES_JSON = JSON.stringify(cues);

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/' || urlPath === '/scene.html') {
    res.writeHead(200, { 'Content-Type': MIME['.html'] });
    res.end(fs.readFileSync(path.join(ROOT, 'reel-studio-3d/templates/pdf-20sec-3d-template.html')));
    return;
  }
  if (urlPath === '/cues.json') {
    res.writeHead(200, { 'Content-Type': MIME['.json'] });
    res.end(CUES_JSON);
    return;
  }
  if (urlPath.startsWith('/three/')) {
    const file = path.join(ROOT, 'node_modules/three', urlPath.slice('/three/'.length));
    if (fs.existsSync(file)) {
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(fs.readFileSync(file));
      return;
    }
  }
  if (urlPath.startsWith('/fonts/')) {
    const name = path.basename(urlPath);
    for (const dir of [
      '/usr/share/fonts/truetype/jetbrains-mono',
      '/usr/share/fonts/truetype/liberation',
      '/usr/share/fonts/truetype/dejavu',
    ]) {
      const c = path.join(dir, name);
      if (fs.existsSync(c)) {
        res.writeHead(200, { 'Content-Type': MIME['.ttf'] });
        res.end(fs.readFileSync(c));
        return;
      }
    }
  }
  res.writeHead(404);
  res.end('Not found');
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port;

async function runChromeWorker({ cdpPort, startFrame, endFrame, outPartMp4, previewDir }) {
  const chrome = spawn(
    CHROME_BIN,
    [
      `--remote-debugging-port=${cdpPort}`,
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu-sandbox',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--window-size=1080,1920',
      '--hide-scrollbars',
      '--mute-audio',
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  let wsUrl = '';
  for (let i = 0; i < 45; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
      const p = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (p) {
        wsUrl = p.webSocketDebuggerUrl;
        break;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  if (!wsUrl) throw new Error(`Chrome CDP failed on port ${cdpPort}`);

  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => {
    ws.addEventListener('open', res);
    ws.addEventListener('error', rej);
  });

  let mid = 1;
  const pend = new Map();
  ws.addEventListener('message', (ev) => {
    const m = JSON.parse(ev.data.toString());
    if (m.method === 'Runtime.exceptionThrown') {
      console.error('PAGE ERR:', JSON.stringify(m.params.exceptionDetails));
    }
    if (m.id && pend.has(m.id)) {
      const { res, rej } = pend.get(m.id);
      pend.delete(m.id);
      m.error ? rej(new Error(m.error.message)) : res(m.result);
    }
  });
  const cdp = (method, params = {}) =>
    new Promise((res, rej) => {
      const id = mid++;
      pend.set(id, { res, rej });
      ws.send(JSON.stringify({ id, method, params }));
    });

  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', {
    width: 1080,
    height: 1920,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp('Page.navigate', { url: `http://127.0.0.1:${PORT}/scene.html` });

  let ready = false;
  for (let i = 0; i < 60; i++) {
    const r = await cdp('Runtime.evaluate', {
      expression: 'Boolean(window.__REEL_READY__)',
      returnByValue: true,
    });
    if (r.result?.value === true) {
      ready = true;
      break;
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  if (!ready) throw new Error('Scene not ready');
  await cdp('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });

  if (previewDir) {
    const samples = [
      ['r15c_01_pdf_stack.png', 1.65],
      ['r15c_02_contract_trap.png', cues.clausolaWord + 0.15],
      ['r15c_03_notebook_prompt.png', cues.promptWord + 0.35],
      ['r15c_04_output_20s.png', cues.b4Start + 1.35],
      ['r15c_05_axon_outro.png', cues.urlWord + 0.35],
    ];
    for (const [name, t] of samples) {
      await cdp('Runtime.evaluate', { expression: `window.setReelTime(${t.toFixed(3)})` });
      await cdp('Runtime.evaluate', {
        expression: 'new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))',
        awaitPromise: true,
      });
      const shot = await cdp('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(previewDir, name), Buffer.from(shot.data, 'base64'));
      console.log('Control snapshot saved:', name);
    }
  } else {
    const ff = spawn(
      'ffmpeg',
      [
        '-y',
        '-f', 'image2pipe',
        '-vcodec', 'mjpeg',
        '-framerate', String(FPS),
        '-i', '-',
        '-c:v', 'libx264',
        '-preset', 'medium',
        '-crf', '23',
        '-maxrate', '6500k',
        '-bufsize', '13000k',
        '-pix_fmt', 'yuv420p',
        outPartMp4,
      ],
      { stdio: ['pipe', 'ignore', 'ignore'] }
    );

    const total = endFrame - startFrame;
    const t0 = Date.now();
    for (let f = startFrame; f < endFrame; f++) {
      const t = f / FPS;
      await cdp('Runtime.evaluate', { expression: `window.setReelTime(${t.toFixed(4)})` });
      const shot = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 86, optimizeForSpeed: true });
      const buf = Buffer.from(shot.data, 'base64');
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      const done = f - startFrame + 1;
      if (done % 50 === 0 || done === total) {
        console.log(
          `[Worker ${cdpPort}] ${done}/${total} (${Math.round((done / total) * 100)}%) in ${((Date.now() - t0) / 1000).toFixed(1)}s`
        );
      }
    }
    ff.stdin.end();
    await new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ff ' + c)))));
  }

  ws.close();
  chrome.kill();
}

if (MODE === 'preview') {
  const previewDir = path.join(ROOT, '.aistudio/artifacts/brain/56d61b0a-9543-482b-b670-7ced04631e08');
  await runChromeWorker({ cdpPort: 9295, previewDir });
} else {
  const TOTAL_FRAMES = Math.ceil(cues.duration * FPS);
  const MID = Math.floor(TOTAL_FRAMES / 2);
  const partA = `${WORK_DIR}/part_a.mp4`;
  const partB = `${WORK_DIR}/part_b.mp4`;
  console.log(`[4/4] Rendering Reel 15 Cinematic (ElevenLabs): ${TOTAL_FRAMES} frames (${cues.duration}s @ ${FPS}fps) across 2 parallel workers...`);

  await Promise.all([
    runChromeWorker({ cdpPort: 9295, startFrame: 0, endFrame: MID, outPartMp4: partA }),
    runChromeWorker({ cdpPort: 9296, startFrame: MID, endFrame: TOTAL_FRAMES, outPartMp4: partB }),
  ]);

  const concatList = `${WORK_DIR}/concat.txt`;
  fs.writeFileSync(concatList, `file '${partA}'\nfile '${partB}'\n`);

  execSync(
    `ffmpeg -y -f concat -safe 0 -i "${concatList}" -i "${audioMaster}" ` +
      `-map 0:v:0 -map 1:a:0 -c:v copy -c:a copy -shortest -movflags +faststart "${OUT_MP4}" -loglevel error`,
    { stdio: 'inherit' }
  );
  execSync(
    `ffmpeg -y -ss 1.65 -i "${OUT_MP4}" -frames:v 1 -q:v 2 "${OUT_POSTER}" -loglevel error`,
    { stdio: 'inherit' }
  );
  console.log('DONE REEL 15 CINEMATIC! Output:', OUT_MP4, 'Poster:', OUT_POSTER);
}

server.closeAllConnections?.();
server.close();
process.exit(0);
