/**
 * Capire l'AI — Reel 16 Renderer ("Smetti di postare a caso: Workflow AI Instagram in 3 Step • ElevenLabs Alessandro")
 * - Voce reale ElevenLabs Alessandro (45.71s) + silencedetect clause & word timing
 * - Piano sequenza 3D continuo + sottotitoli word-by-word IG/TikTok Safe + SFX (-14 LUFS)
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
const WORK_DIR = '/tmp/reel16_ig_elevenlabs';
const CHROME_BIN =
  '/ms-playwright/chromium_headless_shell-1247/chrome-headless-shell-linux64/chrome-headless-shell';

const ELEVENLABS_VOICE_MP3 = path.join(
  ROOT,
  'public/assets/aistudio/ElevenLabs_2026-12-07T21_00_55_Alessandro_-_Stoic__Breathy___Steady_pvc_s50_sim75_v4_77581273.mp3'
);
const OUT_MP4 = path.join(ROOT, 'public/instagram/reels/reel-16-workflow-instagram-ai.mp4');
const OUT_POSTER = path.join(ROOT, 'public/instagram/reels/reel-16-poster.jpg');

if (!fs.existsSync(ELEVENLABS_VOICE_MP3)) {
  throw new Error(`Missing ElevenLabs voice MP3: ${ELEVENLABS_VOICE_MP3}`);
}

fs.mkdirSync(WORK_DIR, { recursive: true });
fs.mkdirSync(path.dirname(OUT_MP4), { recursive: true });

// Exact clause boundaries extracted from ElevenLabs Alessandro MP3 via ffmpeg silencedetect
const CLAUSE_TIMINGS = [
  { start: 0.06, end: 3.37, cls: 'active', tokens: ['Se', 'posti', 'ancora', 'su', 'Instagram', 'a', 'caso', 'sperando', "nell'algoritmo,"] },
  { start: 3.76, end: 5.62, cls: 'active-red', tokens: ['stai', 'bruciando', 'ore', 'per', 'niente.'] },
  { start: 6.24, end: 9.30, cls: 'active-amber', tokens: ['Chi', 'improvvisa', 'finisce', 'per', 'pubblicare', 'contenuti', 'generici'] },
  { start: 9.64, end: 11.80, cls: 'active-red', tokens: ['che', 'nessuno', 'salva', 'e', 'nessuno', 'commenta.'] },
  { start: 12.47, end: 14.34, cls: 'active', tokens: ['Il', 'segreto', 'non', 'è', "l'AI", 'magica,'] },
  { start: 14.68, end: 18.00, cls: 'active-green', tokens: ['ma', 'un', 'workflow', 'fisso', 'in', '3', 'passaggi', 'da', '10', 'minuti.'] },
  {
    start: 18.67,
    end: 20.65,
    cls: 'active',
    explicitWords: [
      { t: 'Uno:', s: 18.67, e: 18.96 },
      { t: 'chiedi', s: 19.45, e: 19.82 },
      { t: 'a', s: 19.82, e: 19.92 },
      { t: 'Perplexity', s: 19.92, e: 20.65 },
    ],
  },
  { start: 20.65, end: 21.85, cls: 'active', tokens: ['le', '3', 'domande', 'reali'] },
  { start: 21.85, end: 23.11, cls: 'active-green', tokens: ['che', 'il', 'tuo', 'pubblico', 'fa', 'oggi.'] },
  {
    start: 23.67,
    end: 27.04,
    cls: 'active-green',
    explicitWords: [
      { t: 'Due:', s: 23.67, e: 24.02 },
      { t: 'incollale', s: 24.37, e: 25.05 },
      { t: 'nel', s: 25.05, e: 25.25 },
      { t: 'Prompt', s: 25.25, e: 25.70 },
      { t: 'R.O.F.', s: 25.70, e: 26.35 },
      { t: 'numero', s: 26.35, e: 26.72 },
      { t: '9', s: 26.72, e: 27.04 },
    ],
  },
  { start: 27.37, end: 29.40, cls: 'active-green', tokens: ['per', 'avere', 'un', 'gancio', 'nei', 'primi', '2', 'secondi'] },
  { start: 29.40, end: 30.94, cls: 'active-amber', tokens: ['e', 'zero', 'frasi', 'da', 'robot.'] },
  {
    start: 31.52,
    end: 34.28,
    cls: 'active-amber',
    explicitWords: [
      { t: 'Tre:', s: 31.52, e: 31.72 },
      { t: 'chiudi', s: 32.17, e: 32.55 },
      { t: 'chiedendo', s: 32.55, e: 33.10 },
      { t: 'di', s: 33.10, e: 33.24 },
      { t: 'commentare', s: 33.24, e: 33.82 },
      { t: '"KIT"', s: 33.82, e: 34.28 },
    ],
  },
  { start: 34.60, end: 36.94, cls: 'active-green', tokens: ['per', 'portare', 'tutti', 'sui', 'tuoi', 'contenuti', 'gratuiti.'] },
  { start: 37.54, end: 39.75, cls: 'active', tokens: ['Questo', 'è', 'uno', 'dei', '21', 'prompt'] },
  {
    start: 39.75,
    end: 42.96,
    cls: 'active-green',
    explicitWords: [
      { t: 'pronti', s: 39.75, e: 40.18 },
      { t: 'nel', s: 40.18, e: 40.38 },
      { t: 'Kit', s: 40.38, e: 40.72 },
      { t: 'gratis', s: 40.72, e: 41.15 },
      { t: 'su', s: 41.15, e: 41.35 },
      { t: 'capirelai.com/kit.', s: 41.35, e: 42.96 },
    ],
  },
  { start: 43.42, end: 44.53, cls: 'active-amber', tokens: ['Commenta', '"KIT"', 'qui', 'sotto,'] },
  { start: 44.68, end: 45.60, cls: 'active-amber', tokens: ['o', 'link', 'in', 'bio.'] },
];

function distributeWords(start, end, tokens) {
  const weights = tokens.map((tok) => {
    const clean = tok.replace(/[^a-zA-Z0-9àèéìòù/]/g, '');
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

const lastEndSec = 45.60;
const duration = 46.50;

const cues = {
  duration,
  lastEndSec,
  b2Start: 6.08,
  b2WarnWord: 12.47,
  b3Start: 18.35,
  step1Word: 18.67,
  step2Word: 23.67,
  step3Word: 31.52,
  b4Start: 37.25,
  b5Start: 39.65,
  urlWord: 41.35,
  phrases,
};

console.log('[1/4] Using ElevenLabs Alessandro MP3:', path.basename(ELEVENLABS_VOICE_MP3));
console.log('[2/4] Reel 16 ElevenLabs Cues:', JSON.stringify({ ...cues, phrases: `${phrases.length} phrases` }));

const sfxEvents = [
  { type: 'boom', t: 0.04, amp: 0.42, dur: 0.72, startHz: 115, endHz: 32 },
  { type: 'whoosh', t: cues.b2Start - 0.18, dur: 0.54, panDir: 1, amp: 0.25 },
  { type: 'boom', t: cues.b2Start, amp: 0.42, dur: 0.50, startHz: 120, endHz: 35 },
  { type: 'chime', t: cues.b2WarnWord, freqs: [440.0, 659.25], amp: 0.15, dur: 0.36 },
  { type: 'whoosh', t: cues.b3Start - 0.18, dur: 0.54, panDir: -1, amp: 0.26 },
  { type: 'boom', t: cues.step1Word, amp: 0.36, dur: 0.36, startHz: 165, endHz: 50 },
  { type: 'chime', t: cues.step1Word, freqs: [523.25, 783.99], amp: 0.16, dur: 0.38 },
  { type: 'boom', t: cues.step2Word, amp: 0.38, dur: 0.38, startHz: 185, endHz: 54 },
  { type: 'chime', t: cues.step2Word, freqs: [587.33, 880.0], amp: 0.16, dur: 0.40 },
  { type: 'boom', t: cues.step3Word, amp: 0.40, dur: 0.40, startHz: 205, endHz: 58 },
  { type: 'chime', t: cues.step3Word, freqs: [659.25, 987.77], amp: 0.17, dur: 0.42 },
  { type: 'whoosh', t: cues.b4Start - 0.18, dur: 0.55, panDir: 1, amp: 0.26 },
  { type: 'boom', t: cues.b4Start + 0.12, amp: 0.44, dur: 0.56, startHz: 145, endHz: 36 },
  { type: 'whoosh', t: cues.b5Start - 0.20, dur: 0.55, panDir: -1, amp: 0.26 },
  { type: 'boom', t: cues.urlWord, amp: 0.44, dur: 0.72, startHz: 120, endHz: 32 },
  { type: 'chime', t: cues.urlWord + 0.04, freqs: [349.23, 523.25, 659.25, 1046.5], amp: 0.21, dur: 1.25 },
];

const cachedMaster = path.join(WORK_DIR, 'audio_master.m4a');
let audioMaster;
if (!FRESH && MODE === 'full' && fs.existsSync(cachedMaster)) {
  console.log('[3/4] Reusing cached Reel 16 ElevenLabs audio master...');
  audioMaster = cachedMaster;
} else {
  console.log('[3/4] Mastering Reel 16 ElevenLabs Voice + Dark-Tech Bed + SFX (-14 LUFS)...');
  audioMaster = buildCustomSoundtrackAndMaster({
    rawMp3: ELEVENLABS_VOICE_MP3,
    duration: cues.duration,
    lastEndSec: cues.lastEndSec,
    beatStartSec: cues.b2Start,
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
    res.end(fs.readFileSync(path.join(ROOT, 'reel-studio-3d/templates/instagram-workflow-3d-template.html')));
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
  const renderScale = previewDir ? 1 : 0.666667;
  const viewW = Math.round(1080 * renderScale);
  const viewH = Math.round(1920 * renderScale);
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
      `--window-size=${viewW},${viewH}`,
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
    width: viewW,
    height: viewH,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp('Page.navigate', { url: `http://127.0.0.1:${PORT}/scene.html?scale=${renderScale}` });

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
      ['r16_el_01_hook.png', 1.4],
      ['r16_el_02_problem.png', cues.b2Start + 2.0],
      ['r16_el_03_pipeline.png', cues.step3Word + 0.8],
      ['r16_el_04_output.png', cues.b4Start + 0.9],
      ['r16_el_05_outro.png', cues.urlWord + 0.4],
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
        '-vf', 'scale=1080:1920:flags=lanczos',
        '-c:v', 'libx264',
        '-preset', 'veryfast',
        '-crf', '21',
        '-maxrate', '6000k',
        '-bufsize', '12000k',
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
      const shot = await cdp('Page.captureScreenshot', { format: 'jpeg', quality: 84, optimizeForSpeed: true });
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
  const previewDir = path.join(ROOT, '.aistudio/artifacts/brain/958a8b00-0e37-4c22-a630-02a3ec5fb83a');
  fs.mkdirSync(previewDir, { recursive: true });
  await runChromeWorker({ cdpPort: 9297, previewDir });
} else {
  const TOTAL_FRAMES = Math.ceil(cues.duration * FPS);
  const videoOnly = `${WORK_DIR}/video_only.mp4`;
  console.log(`[4/4] Rendering Reel 16 ElevenLabs: ${TOTAL_FRAMES} frames (${cues.duration}s @ ${FPS}fps) via single steady worker...`);

  await runChromeWorker({ cdpPort: 9297, startFrame: 0, endFrame: TOTAL_FRAMES, outPartMp4: videoOnly });

  execSync(
    `ffmpeg -y -i "${videoOnly}" -i "${audioMaster}" ` +
      `-map 0:v:0 -map 1:a:0 -c:v copy -c:a copy -shortest -movflags +faststart "${OUT_MP4}" -loglevel error`,
    { stdio: 'inherit' }
  );
  execSync(
    `ffmpeg -y -ss 1.4 -i "${OUT_MP4}" -frames:v 1 -q:v 2 "${OUT_POSTER}" -loglevel error`,
    { stdio: 'inherit' }
  );
  console.log('DONE REEL 16 ELEVENLABS! Output:', OUT_MP4, 'Poster:', OUT_POSTER);
}

server.closeAllConnections?.();
server.close();
process.exit(0);
