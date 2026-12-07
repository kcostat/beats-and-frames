// Interactive Studio Environments ("Ambientes") for each of the 6 Audio-Series
// Pure Web Audio API + Canvas (zero external APIs, works offline & on GitHub Pages)

const ENV_I18N = {
  pt: {
    badge_env: 'AMBIENTE INTERATIVO',
    fullscreen_btn: 'TELA CHEIA ↗',
    voltagem_t1: {
      title: 'SYNTH STUDIO CONSOLE',
      sub: 'Toque no teclado (mouse, toque, teclado do computador ou controlador MIDI), grave sua performance e exporte em arquivo .MID.',
      patch_label: 'MOTOR SONORO',
      cutoff: 'CUTOFF',
      res: 'RESSONÂNCIA',
      delay: 'ECO / DELAY',
      demo_btn: 'SEQUÊNCIA DEMO ▶',
      stop_btn: 'PARAR ■',
      midi_title: 'GRAVADOR MIDI (.MID)',
      rec_btn: '● GRAVAR MIDI',
      rec_stop: '■ PARAR GRAVAÇÃO',
      play_btn: '▶ OUVIR GRAVAÇÃO',
      play_stop: '■ PARAR PLAYBACK',
      download_btn: '↓ BAIXAR .MID',
      clear_btn: 'LIMPAR',
      midi_idle: 'Pronto para gravar — pressione GRAVAR MIDI e toque nas teclas.',
      midi_recording: 'GRAVANDO',
      midi_recorded: 'GRAVAÇÃO PRONTA',
      midi_notes: 'notas',
      midi_hint: 'Atalhos: teclas A–L (brancas) e W,E,T,Y,U,O,P (sustenidos) • Aceita controlador USB-MIDI',
      midi_hw: 'MIDI EXTERNO CONECTADO',
      oct_label: 'OITAVA'
    },
    voltagem_t2: {
      title: 'MASTERING & FORMAT ERA MACHINE',
      sub: 'Compare a resposta sonora e dinâmica das eras da indústria fonográfica.',
      era_label: 'FORMATO DA ERA',
      test_tone: 'OUVIR TESTE DE ERA ▶',
      dynamic_label: 'ALCANCE DINÂMICO'
    },
    radio_br: {
      title: 'ESTÚDIO FM 80 — SIMULADOR DE RÁDIO BRASIL',
      sub: 'Comande a cabine de rádio em primeira pessoa: mesa analógica SMX-80, toca-discos, cartucheiras, microfone e gravação ao vivo em WAV.'
    },
    radio_eua: {
      title: 'ESTÚDIO FM 80 — SIMULADOR TOP 40 ON-AIR',
      sub: 'Opere a mesa de transmissão FM dos anos 80: dispare vinhetas, spots, trilhas BG e grave seu programa em WAV.'
    },
    radio_uk: {
      title: 'ESTÚDIO FM 80 — SIMULADOR PIRATA & BBC FM',
      sub: 'Assuma o controle da cabine analógica: vinis, cartuchos instantâneos, processamento FM 80s e exportação em WAV.'
    },
    lendas_br: {
      title: 'TAPE DECK & ARQUIVO CONFIDENCIAL',
      sub: 'Gravador de rolo e dossiês sonoros dos casos investigados na série.',
      drone_btn: 'ATMOSFERA DE FITA ▶',
      stop_btn: 'PARAR FITA ■'
    }
  },
  en: {
    badge_env: 'INTERACTIVE ENVIRONMENT',
    fullscreen_btn: 'FULLSCREEN ↗',
    voltagem_t1: {
      title: 'SYNTH STUDIO CONSOLE',
      sub: 'Play the keyboard (mouse, touch, computer keys or MIDI controller), record your performance and export a .MID file.',
      patch_label: 'SOUND ENGINE',
      cutoff: 'CUTOFF',
      res: 'RESONANCE',
      delay: 'ECHO / DELAY',
      demo_btn: 'PLAY DEMO SEQUENCE ▶',
      stop_btn: 'STOP ■',
      midi_title: 'MIDI RECORDER (.MID)',
      rec_btn: '● RECORD MIDI',
      rec_stop: '■ STOP RECORDING',
      play_btn: '▶ PLAY TAKE',
      play_stop: '■ STOP PLAYBACK',
      download_btn: '↓ DOWNLOAD .MID',
      clear_btn: 'CLEAR',
      midi_idle: 'Ready to record — press RECORD MIDI and play the keys.',
      midi_recording: 'RECORDING',
      midi_recorded: 'TAKE READY',
      midi_notes: 'notes',
      midi_hint: 'Shortcuts: A–L (white keys) and W,E,T,Y,U,O,P (sharps) • Supports USB-MIDI controllers',
      midi_hw: 'EXTERNAL MIDI CONNECTED',
      oct_label: 'OCTAVE'
    },
    voltagem_t2: {
      title: 'MASTERING & FORMAT ERA MACHINE',
      sub: 'Compare the tonal response and dynamics across music industry eras.',
      era_label: 'ERA FORMAT',
      test_tone: 'AUDITION ERA TONE ▶',
      dynamic_label: 'DYNAMIC RANGE'
    },
    radio_br: {
      title: 'FM 80s STUDIO — BRAZIL RADIO SIMULATOR',
      sub: 'Command the first-person 80s broadcast booth: SMX-80 analog console, dual turntables, cartridge rack, live mic and WAV recording.'
    },
    radio_eua: {
      title: 'FM 80s STUDIO — TOP 40 ON-AIR SIMULATOR',
      sub: 'Run the 80s FM broadcast desk: fire jingles, spots and music beds with auto-ducking mic and WAV export.'
    },
    radio_uk: {
      title: 'FM 80s STUDIO — PIRATE & BBC FM SIMULATOR',
      sub: 'Take over the analog radio booth: dual vinyl decks, instant carts, 80s FM sound processor and WAV recording.'
    },
    lendas_br: {
      title: 'TAPE DECK & CLASSIFIED ARCHIVE',
      sub: 'Reel-to-reel tape deck and sonic dossiers of the series’ cases.',
      drone_btn: 'PLAY TAPE ATMOSPHERE ▶',
      stop_btn: 'STOP TAPE ■'
    }
  },
  es: {
    badge_env: 'ENTORNO INTERACTIVO',
    fullscreen_btn: 'PANTALLA COMPLETA ↗',
    voltagem_t1: {
      title: 'SYNTH STUDIO CONSOLE',
      sub: 'Toca el teclado (ratón, táctil, teclado del ordenador o controlador MIDI), graba tu interpretación y exporta en archivo .MID.',
      patch_label: 'MOTOR SONORO',
      cutoff: 'CUTOFF',
      res: 'RESONANCIA',
      delay: 'ECO / DELAY',
      demo_btn: 'SECUENCIA DEMO ▶',
      stop_btn: 'DETENER ■',
      midi_title: 'GRABADOR MIDI (.MID)',
      rec_btn: '● GRABAR MIDI',
      rec_stop: '■ DETENER GRABACIÓN',
      play_btn: '▶ ESCUCHAR TOMA',
      play_stop: '■ DETENER',
      download_btn: '↓ DESCARGAR .MID',
      clear_btn: 'LIMPIAR',
      midi_idle: 'Listo para grabar — pulsa GRABAR MIDI y toca las teclas.',
      midi_recording: 'GRABANDO',
      midi_recorded: 'TOMA LISTA',
      midi_notes: 'notas',
      midi_hint: 'Atajos: A–L (blancas) y W,E,T,Y,U,O,P (sostenidos) • Compatible con USB-MIDI',
      midi_hw: 'MIDI EXTERNO CONECTADO',
      oct_label: 'OCTAVA'
    },
    voltagem_t2: {
      title: 'MASTERING & FORMAT ERA MACHINE',
      sub: 'Compara la respuesta sonora y dinámica de las eras de la industria musical.',
      era_label: 'FORMATO DE ERA',
      test_tone: 'ESCUCHAR TONO DE ERA ▶',
      dynamic_label: 'RANGO DINÁMICO'
    },
    radio_br: {
      title: 'ESTUDIO FM 80 — SIMULADOR DE RADIO BRASIL',
      sub: 'Dirige la cabina de radio en primera persona: consola analógica SMX-80, platos de vinilo, cartuchera, micrófono en vivo y grabación WAV.'
    },
    radio_eua: {
      title: 'ESTUDIO FM 80 — SIMULADOR TOP 40 AL AIRE',
      sub: 'Opera la mesa de transmisión FM de los años 80: dispara cortinas, comerciales y bases con exportación en WAV.'
    },
    radio_uk: {
      title: 'ESTUDIO FM 80 — SIMULADOR PIRATA & BBC FM',
      sub: 'Toma el control de la cabina analógica: dobles platos, cartuchos instantáneos, sonido FM 80s y grabación en WAV.'
    },
    lendas_br: {
      title: 'TAPE DECK & ARCHIVO CONFIDENCIAL',
      sub: 'Grabadora de cinta y expedientes sonoros de los casos investigados.',
      drone_btn: 'ATMOSFERA DE CINTA ▶',
      stop_btn: 'DETENER CINTA ■'
    }
  }
};

let audioCtx = null;
let analyserNode = null;
let seqTimer = null;
let droneNodes = null;
let synthCleanupFns = [];

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 256;
    analyserNode.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function stopAllEnvAudio() {
  if (seqTimer) {
    clearInterval(seqTimer);
    seqTimer = null;
  }
  if (droneNodes) {
    try { droneNodes.forEach(n => n.stop && n.stop()); } catch (_) {}
    droneNodes = null;
  }
  if (synthCleanupFns.length) {
    synthCleanupFns.forEach(fn => { try { fn(); } catch (_) {} });
    synthCleanupFns = [];
  }
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function midiToName(midi) {
  const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const oct = Math.floor(midi / 12) - 1;
  return names[midi % 12] + oct;
}

function startSustainedSynthNote(freq, patch = 'moog', cutoff = 1800, res = 6, delayMix = 0.25, velocity = 100) {
  const ctx = ensureAudio();
  const now = ctx.currentTime;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  const velScale = Math.max(0.25, Math.min(1, velocity / 110));

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(cutoff, now);
  filter.Q.setValueAtTime(res, now);

  if (patch === 'theremin') {
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq * 0.96, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.14);
    osc2.frequency.setValueAtTime(freq * 1.003, now);
  } else if (patch === 'acid') {
    osc1.type = 'sawtooth';
    osc2.type = 'square';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 0.5, now);
    filter.frequency.setValueAtTime(Math.min(cutoff * 2.3, 7500), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(cutoff * 0.35, 180), now + 0.24);
  } else if (patch === 'dx7') {
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2.0, now);
  } else {
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 1.006, now);
  }

  gain.gain.setValueAtTime(0.0008, now);
  gain.gain.linearRampToValueAtTime(0.22 * velScale, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.14 * velScale, now + 0.22);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(analyserNode);

  if (delayMix > 0.05) {
    const delay = ctx.createDelay();
    const fb = ctx.createGain();
    delay.delayTime.value = 0.22;
    fb.gain.value = Math.min(delayMix, 0.55);
    gain.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(analyserNode);
  }

  osc1.start(now);
  osc2.start(now);

  let stopped = false;
  const safetyTimer = setTimeout(() => stop(), 5000);

  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(safetyTimer);
    try {
      const t = ctx.currentTime;
      gain.gain.cancelScheduledValues(t);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.001), t);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.16);
      osc1.stop(t + 0.19);
      osc2.stop(t + 0.19);
    } catch (_) {}
  }

  return { stop };
}

function encodeVlq(val) {
  let v = Math.max(0, Math.floor(val));
  const out = [v & 0x7f];
  v >>= 7;
  while (v > 0) {
    out.push((v & 0x7f) | 0x80);
    v >>= 7;
  }
  return out.reverse();
}

function buildStandardMidiFile(recordedNotes, options = {}) {
  const tpqn = 480;
  const bpm = options.bpm || 120;
  const usPerBeat = Math.round(60000000 / bpm);
  const msToTicks = ms => Math.max(0, Math.round((ms / 1000) * (bpm / 60) * tpqn));
  const program = typeof options.program === 'number' ? options.program : 81;
  const trackName = options.trackName || 'Beats and Frames Synth Studio';

  // Normalize start offset so MIDI begins cleanly at tick 0
  const minStart = recordedNotes.length
    ? Math.min(...recordedNotes.map(n => n.startMs))
    : 0;

  const rawEvents = [];
  recordedNotes.forEach(n => {
    const startTick = msToTicks(n.startMs - minStart);
    const durMs = Math.max(60, n.durationMs || 240);
    const endTick = Math.max(startTick + 12, msToTicks(n.startMs - minStart + durMs));
    const noteNum = Math.max(0, Math.min(127, Math.round(n.midi)));
    const vel = Math.max(1, Math.min(127, Math.round(n.velocity || 100)));
    rawEvents.push({ tick: startTick, order: 1, bytes: [0x90, noteNum, vel] });
    rawEvents.push({ tick: endTick, order: 0, bytes: [0x80, noteNum, 0x00] });
  });

  rawEvents.sort((a, b) => (a.tick - b.tick) || (a.order - b.order));

  const trackBytes = [];
  // Track name meta-event (delta 0)
  const nameBytes = Array.from(new TextEncoder().encode(trackName));
  trackBytes.push(0x00, 0xff, 0x03, ...encodeVlq(nameBytes.length), ...nameBytes);
  // Set Tempo meta-event (delta 0)
  trackBytes.push(
    0x00, 0xff, 0x51, 0x03,
    (usPerBeat >> 16) & 0xff,
    (usPerBeat >> 8) & 0xff,
    usPerBeat & 0xff
  );
  // Program Change on channel 0 (delta 0)
  trackBytes.push(0x00, 0xc0, program & 0x7f);

  let lastTick = 0;
  rawEvents.forEach(ev => {
    const delta = Math.max(0, ev.tick - lastTick);
    lastTick = ev.tick;
    trackBytes.push(...encodeVlq(delta), ...ev.bytes);
  });

  // End of Track meta-event
  trackBytes.push(0x00, 0xff, 0x2f, 0x00);

  const trackLen = trackBytes.length;
  const header = [
    0x4d, 0x54, 0x68, 0x64, // MThd
    0x00, 0x00, 0x00, 0x06, // header length 6
    0x00, 0x00,             // format 0 (single track)
    0x00, 0x01,             // 1 track
    (tpqn >> 8) & 0xff, tpqn & 0xff
  ];
  const trackHeader = [
    0x4d, 0x54, 0x72, 0x6b, // MTrk
    (trackLen >> 24) & 0xff,
    (trackLen >> 16) & 0xff,
    (trackLen >> 8) & 0xff,
    trackLen & 0xff
  ];

  return new Uint8Array([...header, ...trackHeader, ...trackBytes]);
}

function playSynthNote(freq, patch = 'moog', cutoff = 1800, res = 6, delayMix = 0.25) {
  const ctx = ensureAudio();
  const now = ctx.currentTime;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(cutoff, now);
  filter.Q.setValueAtTime(res, now);

  if (patch === 'theremin') {
    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq * 0.96, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.14);
    osc2.frequency.setValueAtTime(freq * 1.003, now);
  } else if (patch === 'acid') {
    osc1.type = 'sawtooth';
    osc2.type = 'square';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 0.5, now);
    filter.frequency.setValueAtTime(Math.min(cutoff * 2.2, 7000), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(cutoff * 0.35, 180), now + 0.24);
  } else if (patch === 'dx7') {
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2.0, now);
  } else {
    // Minimoog fat saw
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 1.006, now);
  }

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.22, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(analyserNode);

  if (delayMix > 0.05) {
    const delay = ctx.createDelay();
    const fb = ctx.createGain();
    delay.delayTime.value = 0.22;
    fb.gain.value = Math.min(delayMix, 0.55);
    gain.connect(delay);
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(analyserNode);
  }

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 0.5);
  osc2.stop(now + 0.5);
}

function playStaticSweep(duration = 0.45, centerFreq = 1200) {
  const ctx = ensureAudio();
  const len = Math.floor(ctx.sampleRate * duration);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.25;

  const src = ctx.createBufferSource();
  src.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(400, ctx.currentTime);
  bp.frequency.exponentialRampToValueAtTime(centerFreq, ctx.currentTime + duration);
  bp.Q.value = 3;

  const g = ctx.createGain();
  g.gain.setValueAtTime(0.28, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  src.connect(bp);
  bp.connect(g);
  g.connect(analyserNode);
  src.start();
}

function drawScope(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !analyserNode) return;
  const c = canvas.getContext('2d');
  const buf = new Uint8Array(analyserNode.frequencyBinCount);

  function frame() {
    if (!document.getElementById(canvasId)) return;
    requestAnimationFrame(frame);
    analyserNode.getByteTimeDomainData(buf);
    c.fillStyle = '#0c0f12';
    c.fillRect(0, 0, canvas.width, canvas.height);

    c.strokeStyle = 'rgba(255,255,255,0.06)';
    c.beginPath();
    c.moveTo(0, canvas.height / 2);
    c.lineTo(canvas.width, canvas.height / 2);
    c.stroke();

    c.strokeStyle = '#e61e6b';
    c.lineWidth = 2;
    c.beginPath();
    const slice = canvas.width / buf.length;
    for (let i = 0; i < buf.length; i++) {
      const y = (buf[i] / 128.0) * (canvas.height / 2);
      if (i === 0) c.moveTo(0, y);
      else c.lineTo(i * slice, y);
    }
    c.stroke();
  }
  frame();
}

function renderFm80StudioEnv(container, seriesId, lang, t, txt) {
  const l = lang === 'en' || lang === 'es' ? lang : 'pt';
  const existing = container.querySelector('.env-console[data-fm80-series]');
  const fullscreenHref = `studio-fm-80/index.html?lang=${l}`;

  if (existing && existing.getAttribute('data-fm80-series') === seriesId) {
    const badgeEl = existing.querySelector('.env-badge');
    const titleEl = existing.querySelector('h4');
    const subEl = existing.querySelector('p');
    const fsBtn = existing.querySelector('.env-action');
    const iframe = existing.querySelector('#fm80-studio-iframe');

    if (badgeEl) badgeEl.textContent = t.badge_env;
    if (titleEl) titleEl.textContent = txt.title;
    if (subEl) subEl.textContent = txt.sub;
    if (fsBtn) {
      fsBtn.textContent = t.fullscreen_btn;
      fsBtn.setAttribute('href', fullscreenHref);
    }
    if (iframe) {
      iframe.setAttribute('title', txt.title);
      try {
        iframe.contentWindow?.postMessage({ type: 'bf-lang', lang: l }, '*');
      } catch (_) {}
    }
    return;
  }

  container.innerHTML = `
    <div class="env-console env-console-fm80" data-fm80-series="${seriesId}">
      <div class="env-head">
        <div>
          <span class="env-badge">${t.badge_env}</span>
          <h4>${txt.title}</h4>
          <p>${txt.sub}</p>
        </div>
        <a class="env-action" href="${fullscreenHref}" target="_blank" rel="noopener">${t.fullscreen_btn}</a>
      </div>
      <div class="env-fm80-frame-wrap">
        <iframe
          id="fm80-studio-iframe"
          class="env-fm80-iframe"
          src="studio-fm-80/index.html?lang=${l}&amp;station=${seriesId}"
          title="${txt.title}"
          allow="microphone; autoplay; clipboard-write"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  `;
}

window.renderSeriesEnvironment = function renderSeriesEnvironment(container, seriesId, lang) {
  stopAllEnvAudio();
  const t = ENV_I18N[lang] || ENV_I18N.pt;
  const txt = t[seriesId] || t.voltagem_t1;

  if (seriesId === 'voltagem_t1') {
    const PATCH_PROGRAMS = { moog: 81, theremin: 79, acid: 38, dx7: 4 };
    const KEY_SHORTCUTS = [
      'a', 'w', 's', 'e', 'd', 'f', 't', 'g', 'y', 'h', 'u', 'j',
      'k', 'o', 'l', 'p', ';'
    ];
    let baseOctave = 3; // C3..C5 (25 keys: MIDI 48..72)
    let patch = 'moog';

    // MIDI Recorder state
    let isRecording = false;
    let recStartTime = 0;
    let recTimerInterval = null;
    let recordedNotes = []; // [{ midi, startMs, durationMs, velocity, patch }]
    const openRecNotes = new Map(); // midi -> { startMs, velocity, patch }
    const activeVoices = new Map(); // midi -> voiceHandle

    // Playback state
    let isPlayingBack = false;
    let playbackTimers = [];
    let playbackRaf = null;
    let playbackStartPerf = 0;
    let playbackTotalMs = 0;

    function buildKeyList() {
      const startMidi = (baseOctave + 1) * 12; // C3 = 48
      const list = [];
      for (let i = 0; i <= 24; i++) {
        const midi = startMidi + i;
        const semi = midi % 12;
        const blk = [1, 3, 6, 8, 10].includes(semi);
        list.push({
          midi,
          n: midiToName(midi),
          f: midiToFreq(midi),
          blk,
          keyHint: KEY_SHORTCUTS[i] ? KEY_SHORTCUTS[i].toUpperCase() : ''
        });
      }
      return list;
    }

    container.innerHTML = `
      <div class="env-console env-console-synth">
        <div class="env-head">
          <div>
            <span class="env-badge">${t.badge_env}</span>
            <h4>${txt.title}</h4>
            <p>${txt.sub}</p>
          </div>
          <canvas id="env-scope" width="260" height="68"></canvas>
        </div>

        <div class="env-controls-row">
          <div class="env-group">
            <label>${txt.patch_label}</label>
            <div class="env-pills" id="patch-pills">
              <button type="button" class="env-pill active" data-patch="moog">MINIMOOG</button>
              <button type="button" class="env-pill" data-patch="theremin">THEREMIN</button>
              <button type="button" class="env-pill" data-patch="acid">TB-303 ACID</button>
              <button type="button" class="env-pill" data-patch="dx7">DX7 FM</button>
            </div>
          </div>
          <div class="env-sliders">
            <label>${txt.cutoff} <input id="env-cutoff" type="range" min="200" max="6000" value="1800" /></label>
            <label>${txt.res} <input id="env-res" type="range" min="1" max="18" value="6" /></label>
            <label>${txt.delay} <input id="env-delay" type="range" min="0" max="0.55" step="0.05" value="0.25" /></label>
          </div>
          <div class="env-oct-group">
            <span class="env-oct-label">${txt.oct_label}</span>
            <div class="env-oct-btns">
              <button type="button" class="env-pill" id="env-oct-down">−</button>
              <span class="env-oct-val" id="env-oct-val">C3–C5</span>
              <button type="button" class="env-pill" id="env-oct-up">+</button>
            </div>
          </div>
          <button type="button" class="env-action" id="env-seq-btn">${txt.demo_btn}</button>
        </div>

        <div class="midi-bar">
          <div class="midi-bar-top">
            <div class="midi-bar-title">
              <span class="midi-dot" id="midi-rec-dot"></span>
              <strong>${txt.midi_title}</strong>
              <span class="midi-status" id="midi-status">${txt.midi_idle}</span>
              <span class="midi-hw-badge" id="midi-hw-badge" hidden>${txt.midi_hw}</span>
            </div>
            <div class="midi-actions">
              <button type="button" class="midi-btn midi-btn-rec" id="midi-rec-btn">${txt.rec_btn}</button>
              <button type="button" class="midi-btn" id="midi-play-btn" disabled>${txt.play_btn}</button>
              <button type="button" class="midi-btn midi-btn-dl" id="midi-dl-btn" disabled>${txt.download_btn}</button>
              <button type="button" class="midi-btn midi-btn-ghost" id="midi-clear-btn" disabled>${txt.clear_btn}</button>
            </div>
          </div>
          <div class="midi-roll-wrap">
            <canvas id="midi-roll-canvas" width="900" height="58"></canvas>
          </div>
        </div>

        <div class="synth-keys" id="synth-keys"></div>
        <div class="synth-hint">${txt.midi_hint}</div>
      </div>
    `;

    const keysEl = document.getElementById('synth-keys');
    const recBtn = document.getElementById('midi-rec-btn');
    const playBtn = document.getElementById('midi-play-btn');
    const dlBtn = document.getElementById('midi-dl-btn');
    const clearBtn = document.getElementById('midi-clear-btn');
    const statusEl = document.getElementById('midi-status');
    const recDotEl = document.getElementById('midi-rec-dot');
    const hwBadgeEl = document.getElementById('midi-hw-badge');
    const octValEl = document.getElementById('env-oct-val');
    const rollCanvas = document.getElementById('midi-roll-canvas');

    const getParams = () => ({
      cutoff: Number(document.getElementById('env-cutoff').value),
      res: Number(document.getElementById('env-res').value),
      delay: Number(document.getElementById('env-delay').value)
    });

    function fmtTime(ms) {
      const s = Math.max(0, ms / 1000);
      const mins = Math.floor(s / 60);
      const rem = (s % 60).toFixed(1).padStart(4, '0');
      return `${String(mins).padStart(2, '0')}:${rem}`;
    }

    function drawMidiRoll(playheadMs = null) {
      if (!rollCanvas) return;
      const c = rollCanvas.getContext('2d');
      const W = rollCanvas.width;
      const H = rollCanvas.height;
      c.fillStyle = '#0a0d11';
      c.fillRect(0, 0, W, H);

      // Subtle grid lines
      c.strokeStyle = 'rgba(255,255,255,0.05)';
      c.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        const y = (H / 4) * i;
        c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
      }
      for (let i = 1; i < 16; i++) {
        const x = (W / 16) * i;
        c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke();
      }

      const nowMs = isRecording ? (performance.now() - recStartTime) : 0;
      const allNotes = [...recordedNotes];
      openRecNotes.forEach((v, midi) => {
        allNotes.push({ midi, startMs: v.startMs, durationMs: Math.max(60, nowMs - v.startMs), live: true });
      });

      if (!allNotes.length) {
        c.fillStyle = 'rgba(148,163,184,0.35)';
        c.font = '11px "JetBrains Mono", monospace';
        c.fillText('MIDI PIANO ROLL — 0 NOTAS', 14, H / 2 + 4);
        return;
      }

      const minStart = Math.min(...allNotes.map(n => n.startMs));
      const maxEnd = Math.max(
        isRecording ? nowMs : 0,
        ...allNotes.map(n => n.startMs + n.durationMs)
      );
      const spanMs = Math.max(2000, maxEnd - minStart + 250);
      const minMidi = Math.min(48, ...allNotes.map(n => n.midi)) - 2;
      const maxMidi = Math.max(72, ...allNotes.map(n => n.midi)) + 2;
      const pitchSpan = Math.max(12, maxMidi - minMidi);

      allNotes.forEach(n => {
        const x = ((n.startMs - minStart) / spanMs) * (W - 24) + 12;
        const w = Math.max(5, (n.durationMs / spanMs) * (W - 24));
        const yNorm = 1 - (n.midi - minMidi) / pitchSpan;
        const y = 6 + yNorm * (H - 16);
        c.fillStyle = n.live ? '#38bdf8' : '#e61e6b';
        c.fillRect(x, y, w, 5);
      });

      if (playheadMs !== null) {
        const px = (playheadMs / spanMs) * (W - 24) + 12;
        c.strokeStyle = '#38bdf8';
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(px, 0); c.lineTo(px, H); c.stroke();
      }
    }

    function updateMidiUI() {
      const count = recordedNotes.length + openRecNotes.size;
      const hasNotes = recordedNotes.length > 0 && !isRecording;
      playBtn.disabled = !hasNotes;
      dlBtn.disabled = !hasNotes;
      clearBtn.disabled = (!recordedNotes.length && !isRecording);

      recBtn.classList.toggle('is-recording', isRecording);
      recBtn.textContent = isRecording ? txt.rec_stop : txt.rec_btn;
      recDotEl.classList.toggle('active', isRecording);

      playBtn.textContent = isPlayingBack ? txt.play_stop : txt.play_btn;

      if (isRecording) {
        const elapsed = performance.now() - recStartTime;
        statusEl.textContent = `${txt.midi_recording} • ${fmtTime(elapsed)} • ${count} ${txt.midi_notes}`;
      } else if (recordedNotes.length) {
        const minS = Math.min(...recordedNotes.map(n => n.startMs));
        const maxE = Math.max(...recordedNotes.map(n => n.startMs + n.durationMs));
        statusEl.textContent = `${txt.midi_recorded} • ${recordedNotes.length} ${txt.midi_notes} • ${fmtTime(maxE - minS)}`;
      } else {
        statusEl.textContent = txt.midi_idle;
      }
      drawMidiRoll();
    }

    function setKeyVisual(midi, active) {
      const btn = keysEl.querySelector(`.s-key[data-midi="${midi}"]`);
      if (btn) btn.classList.toggle('is-pressed', active);
    }

    function noteOn(midi, velocity = 100, recordIt = true) {
      if (activeVoices.has(midi)) {
        try { activeVoices.get(midi).stop(); } catch (_) {}
        activeVoices.delete(midi);
      }
      const p = getParams();
      const voice = startSustainedSynthNote(midiToFreq(midi), patch, p.cutoff, p.res, p.delay, velocity);
      activeVoices.set(midi, voice);
      setKeyVisual(midi, true);
      drawScope('env-scope');

      if (isRecording && recordIt) {
        const startMs = Math.max(0, performance.now() - recStartTime);
        openRecNotes.set(midi, { startMs, velocity, patch });
        updateMidiUI();
      }
    }

    function noteOff(midi, recordIt = true) {
      const voice = activeVoices.get(midi);
      if (voice) {
        voice.stop();
        activeVoices.delete(midi);
      }
      setKeyVisual(midi, false);

      if (isRecording && recordIt && openRecNotes.has(midi)) {
        const entry = openRecNotes.get(midi);
        openRecNotes.delete(midi);
        const nowMs = Math.max(entry.startMs + 60, performance.now() - recStartTime);
        recordedNotes.push({
          midi,
          startMs: entry.startMs,
          durationMs: Math.max(60, nowMs - entry.startMs),
          velocity: entry.velocity,
          patch: entry.patch
        });
        updateMidiUI();
      }
    }

    function stopAllActiveVoices() {
      activeVoices.forEach((v, midi) => {
        try { v.stop(); } catch (_) {}
        setKeyVisual(midi, false);
      });
      activeVoices.clear();
    }

    function stopPlayback() {
      playbackTimers.forEach(id => clearTimeout(id));
      playbackTimers = [];
      if (playbackRaf) {
        cancelAnimationFrame(playbackRaf);
        playbackRaf = null;
      }
      isPlayingBack = false;
      stopAllActiveVoices();
      updateMidiUI();
    }

    function stopRecording() {
      if (!isRecording) return;
      const nowMs = performance.now() - recStartTime;
      openRecNotes.forEach((entry, midi) => {
        recordedNotes.push({
          midi,
          startMs: entry.startMs,
          durationMs: Math.max(80, nowMs - entry.startMs),
          velocity: entry.velocity,
          patch: entry.patch
        });
      });
      openRecNotes.clear();
      isRecording = false;
      if (recTimerInterval) {
        clearInterval(recTimerInterval);
        recTimerInterval = null;
      }
      updateMidiUI();
    }

    function renderKeyboard() {
      const keys = buildKeyList();
      octValEl.textContent = `C${baseOctave}–C${baseOctave + 2}`;
      keysEl.innerHTML = keys.map(k => `
        <button type="button" class="s-key ${k.blk ? 'blk' : ''}" data-midi="${k.midi}" data-freq="${k.f}">
          ${k.keyHint ? `<span class="s-key-kbd">${k.keyHint}</span>` : ''}
          <span class="s-key-note">${k.n}</span>
        </button>
      `).join('');

      keysEl.querySelectorAll('.s-key').forEach(btn => {
        const midi = Number(btn.dataset.midi);
        btn.addEventListener('pointerdown', e => {
          e.preventDefault();
          noteOn(midi, 104, true);
        });
        const rel = () => noteOff(midi, true);
        btn.addEventListener('pointerup', rel);
        btn.addEventListener('pointerleave', rel);
        btn.addEventListener('pointercancel', rel);
      });
    }

    // Patch selector
    container.querySelectorAll('[data-patch]').forEach(b => {
      b.onclick = () => {
        container.querySelectorAll('[data-patch]').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        patch = b.dataset.patch;
      };
    });

    // Octave switcher
    document.getElementById('env-oct-down').onclick = () => {
      if (baseOctave > 1) {
        stopAllActiveVoices();
        baseOctave--;
        renderKeyboard();
      }
    };
    document.getElementById('env-oct-up').onclick = () => {
      if (baseOctave < 5) {
        stopAllActiveVoices();
        baseOctave++;
        renderKeyboard();
      }
    };

    // MIDI Transport actions
    recBtn.onclick = () => {
      ensureAudio();
      if (isPlayingBack) stopPlayback();
      if (isRecording) {
        stopRecording();
        return;
      }
      recordedNotes = [];
      openRecNotes.clear();
      isRecording = true;
      recStartTime = performance.now();
      recTimerInterval = setInterval(() => updateMidiUI(), 100);
      updateMidiUI();
    };

    playBtn.onclick = () => {
      if (isPlayingBack) {
        stopPlayback();
        return;
      }
      if (!recordedNotes.length) return;
      ensureAudio();
      if (isRecording) stopRecording();

      const minStart = Math.min(...recordedNotes.map(n => n.startMs));
      const maxEnd = Math.max(...recordedNotes.map(n => n.startMs + n.durationMs));
      playbackTotalMs = Math.max(200, maxEnd - minStart);
      playbackStartPerf = performance.now();
      isPlayingBack = true;
      updateMidiUI();

      recordedNotes.forEach(n => {
        const offset = Math.max(0, n.startMs - minStart);
        const dur = Math.max(60, n.durationMs);
        playbackTimers.push(setTimeout(() => noteOn(n.midi, n.velocity, false), offset));
        playbackTimers.push(setTimeout(() => noteOff(n.midi, false), offset + dur));
      });
      playbackTimers.push(setTimeout(() => stopPlayback(), playbackTotalMs + 220));

      function tickPlayhead() {
        if (!isPlayingBack) return;
        const elapsed = performance.now() - playbackStartPerf;
        drawMidiRoll(elapsed);
        playbackRaf = requestAnimationFrame(tickPlayhead);
      }
      tickPlayhead();
    };

    dlBtn.onclick = () => {
      if (!recordedNotes.length) return;
      const bytes = buildStandardMidiFile(recordedNotes, {
        bpm: 120,
        program: PATCH_PROGRAMS[patch] || 81,
        trackName: `Beats and Frames — ${patch.toUpperCase()}`
      });
      const blob = new Blob([bytes], { type: 'audio/midi' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
      a.href = url;
      a.download = `beats-and-frames-synth-${patch}-${stamp}.mid`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    };

    clearBtn.onclick = () => {
      if (isRecording) stopRecording();
      if (isPlayingBack) stopPlayback();
      recordedNotes = [];
      openRecNotes.clear();
      updateMidiUI();
    };

    // Demo Sequence
    const seqBtn = document.getElementById('env-seq-btn');
    const arpMidi = [48, 52, 55, 60, 55, 51, 57, 50];
    let step = 0;
    seqBtn.onclick = () => {
      if (seqTimer) {
        clearInterval(seqTimer);
        seqTimer = null;
        stopAllActiveVoices();
        seqBtn.textContent = txt.demo_btn;
        return;
      }
      ensureAudio();
      drawScope('env-scope');
      seqBtn.textContent = txt.stop_btn;
      seqTimer = setInterval(() => {
        const midi = arpMidi[step % arpMidi.length] + (baseOctave - 3) * 12;
        noteOn(midi, 96, isRecording);
        setTimeout(() => noteOff(midi, isRecording), 165);
        step++;
      }, 210);
    };

    // Computer Keyboard playing (only active while #audioseries is active & user is not typing in a form)
    const heldComputerKeys = new Set();
    const onKeyDown = e => {
      const sec = document.getElementById('audioseries');
      if (!sec || !sec.classList.contains('active')) return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const idx = KEY_SHORTCUTS.indexOf(k);
      if (idx < 0 || heldComputerKeys.has(k)) return;
      heldComputerKeys.add(k);
      const midi = (baseOctave + 1) * 12 + idx;
      noteOn(midi, 102, true);
    };
    const onKeyUp = e => {
      const k = e.key.toLowerCase();
      if (!heldComputerKeys.has(k)) return;
      heldComputerKeys.delete(k);
      const idx = KEY_SHORTCUTS.indexOf(k);
      if (idx >= 0) {
        const midi = (baseOctave + 1) * 12 + idx;
        noteOff(midi, true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    // Optional Web MIDI hardware controller input
    let midiAccessRef = null;
    if (navigator.requestMIDIAccess) {
      navigator.requestMIDIAccess().then(access => {
        midiAccessRef = access;
        const bindInputs = () => {
          let connected = 0;
          access.inputs.forEach(input => {
            connected++;
            input.onmidimessage = msg => {
              const sec = document.getElementById('audioseries');
              if (!sec || !sec.classList.contains('active')) return;
              const [status, note, velocity] = msg.data;
              const cmd = status & 0xf0;
              if (cmd === 0x90 && velocity > 0) {
                noteOn(note, velocity, true);
              } else if (cmd === 0x80 || (cmd === 0x90 && velocity === 0)) {
                noteOff(note, true);
              }
            };
          });
          if (hwBadgeEl) hwBadgeEl.hidden = connected === 0;
        };
        bindInputs();
        access.onstatechange = bindInputs;
      }).catch(() => {});
    }

    synthCleanupFns.push(() => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      if (recTimerInterval) clearInterval(recTimerInterval);
      stopPlayback();
      stopAllActiveVoices();
      if (midiAccessRef) {
        midiAccessRef.inputs.forEach(input => { input.onmidimessage = null; });
      }
    });

    renderKeyboard();
    updateMidiUI();
    return;
  }

  if (seriesId === 'voltagem_t2') {
    const eras = [
      { id: '1920', label: '1920s SHELLAC 78RPM', bw: '300Hz – 3kHz', dr: '24 dB', f: 900, q: 4 },
      { id: '1968', label: '1968 VINYL LP', bw: '35Hz – 16kHz', dr: '45 dB', f: 4200, q: 1.2 },
      { id: '1984', label: '1984 CASSETTE TAPE', bw: '45Hz – 14kHz', dr: '52 dB', f: 3200, q: 1.5 },
      { id: '2001', label: '2001 MP3 128KBPS', bw: '20Hz – 16kHz', dr: '68 dB', f: 5200, q: 0.9 },
      { id: '2024', label: '2024 STREAMING MASTER', bw: '20Hz – 20kHz', dr: '-9 LUFS', f: 7500, q: 0.7 }
    ];
    container.innerHTML = `
      <div class="env-console">
        <div class="env-head">
          <div>
            <span class="env-badge">${t.badge_env}</span>
            <h4>${txt.title}</h4>
            <p>${txt.sub}</p>
          </div>
          <div class="env-readout" id="era-readout">1968 VINYL LP • 35Hz – 16kHz</div>
        </div>
        <div class="env-controls-row">
          <div class="env-pills">
            ${eras.map((e, i) => `<button type="button" class="env-pill ${i === 1 ? 'active' : ''}" data-era="${i}">${e.label}</button>`).join('')}
          </div>
          <button type="button" class="env-action" id="era-play-btn">${txt.test_tone}</button>
        </div>
      </div>
    `;
    let currentEra = eras[1];
    container.querySelectorAll('[data-era]').forEach(b => {
      b.onclick = () => {
        container.querySelectorAll('[data-era]').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        currentEra = eras[Number(b.dataset.era)];
        document.getElementById('era-readout').textContent = `${currentEra.label} • ${currentEra.bw} • ${txt.dynamic_label}: ${currentEra.dr}`;
        playSynthNote(220, 'moog', currentEra.f, currentEra.q, 0.1);
      };
    });
    document.getElementById('era-play-btn').onclick = () => {
      [220, 277.18, 329.63].forEach((freq, i) => {
        setTimeout(() => playSynthNote(freq, 'moog', currentEra.f, currentEra.q, 0.15), i * 160);
      });
    };
    return;
  }

  if (seriesId === 'radio_br' || seriesId === 'radio_eua' || seriesId === 'radio_uk') {
    renderFm80StudioEnv(container, seriesId, lang, t, txt);
    return;
  }

  // lendas_br
  container.innerHTML = `
    <div class="env-console">
      <div class="env-head">
        <div>
          <span class="env-badge">${t.badge_env}</span>
          <h4>${txt.title}</h4>
          <p>${txt.sub}</p>
        </div>
        <div class="env-readout">REEL-TO-REEL • 7.5 IPS</div>
      </div>
      <div class="env-controls-row">
        <button type="button" class="env-action" id="lendas-drone">${txt.drone_btn}</button>
      </div>
    </div>
  `;
  const btn = document.getElementById('lendas-drone');
  btn.onclick = () => {
    if (droneNodes) {
      stopAllEnvAudio();
      btn.textContent = txt.drone_btn;
      return;
    }
    const ctx = ensureAudio();
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g = ctx.createGain();
    o1.type = 'sine'; o1.frequency.value = 65.4;
    o2.type = 'triangle'; o2.frequency.value = 98.0;
    g.gain.value = 0.08;
    o1.connect(g); o2.connect(g); g.connect(analyserNode);
    o1.start(); o2.start();
    droneNodes = [o1, o2];
    btn.textContent = txt.stop_btn;
  };
};

const ENV_TIMELINES = {
  voltagem_t1: [
    { year: '1920', pt: ['Teremim & Pioneiros', 'Léon Theremin cria o primeiro instrumento eletrônico sem contato; Ondas Martenot, BBC Radiophonic Workshop e Mellotron abrem caminho.'], en: ['Theremin & Pioneers', 'Léon Theremin invents the first touchless electronic instrument; Ondes Martenot, BBC Radiophonic Workshop and Mellotron pave the way.'], es: ['Theremin y Pioneros', 'Léon Theremin crea el primer instrumento sin contacto; Ondas Martenot, BBC Radiophonic Workshop y Mellotron abren camino.'], freq: 440, patch: 'theremin' },
    { year: '1964', pt: ['Moog & Buchla', 'Robert Moog e Don Buchla inauguram o controle por voltagem; em 1967 o Moog modular encontra o rock no Festival de Monterey.'], en: ['Moog & Buchla', 'Robert Moog and Don Buchla pioneer voltage control; by 1967 the modular Moog meets rock at Monterey Pop.'], es: ['Moog y Buchla', 'Robert Moog y Don Buchla inauguran el control por voltaje; en 1967 el Moog modular irrumpe en Monterey Pop.'], freq: 146.83, patch: 'moog' },
    { year: '1968–70', pt: ['Wendy Carlos & Minimoog', 'Switched-On Bach vende um milhão de cópias e o Minimoog Model D (1970) leva a síntese subtrativa aos palcos do rock e do soul.'], en: ['Wendy Carlos & Minimoog', 'Switched-On Bach sells a million copies and the portable Minimoog Model D (1970) brings subtractive synthesis to rock and soul stages.'], es: ['Wendy Carlos y Minimoog', 'Switched-On Bach vende un millón de copias y el Minimoog Model D (1970) lleva la síntesis a los escenarios.'], freq: 130.81, patch: 'moog' },
    { year: '1974–77', pt: ['Alemanha & Moroder', 'Kraftwerk, Tangerine Dream, Jarre, Bowie/Eno e o pulso de 16 semicolcheias de Giorgio Moroder em "I Feel Love".'], en: ['Germany & Moroder', 'Kraftwerk, Tangerine Dream, Jarre, Bowie/Eno and Giorgio Moroder’s 16th-note pulse on "I Feel Love".'], es: ['Alemania y Moroder', 'Kraftwerk, Tangerine Dream, Jarre, Bowie/Eno y el pulso electrónico de Giorgio Moroder en "I Feel Love".'], freq: 164.81, patch: 'moog' },
    { year: '1978', pt: ['Prophet-5 & Synth-Pop', 'Polifonia real e memória de patches no Prophet-5, baixo de Bernie Worrell, Gary Numan e Yellow Magic Orchestra.'], en: ['Prophet-5 & Synth-Pop', 'True polyphony and patch memory on the Prophet-5, Bernie Worrell’s Moog funk bass, Gary Numan and YMO.'], es: ['Prophet-5 y Synth-Pop', 'Polifonía real y memoria de presets en el Prophet-5, bajo Moog de Bernie Worrell, Gary Numan y YMO.'], freq: 196.0, patch: 'moog' },
    { year: '1980–83', pt: ['TR-808, TB-303 & DX7/MIDI', 'Fairlight CMI, Yamaha DX7 FM e o cabo MIDI (1983); nos porões, TR-808, TR-909 e TB-303 fundam Electro, House e Detroit Techno.'], en: ['TR-808, TB-303 & DX7/MIDI', 'Fairlight CMI, Yamaha DX7 FM and MIDI (1983); underground TR-808, TR-909 and TB-303 spark Electro, House and Detroit Techno.'], es: ['TR-808, TB-303 y DX7/MIDI', 'Fairlight CMI, Yamaha DX7 y MIDI (1983); en clubes, TR-808, TR-909 y TB-303 crean el Electro, el House y el Techno.'], freq: 110, patch: 'acid' },
    { year: 'BR 73–92', pt: ['Brasil Sintetizado', 'Azymuth (Bertrami), Marcos Valle, Rita Lee, Tim Maia, Lincoln Olivetti, Guilherme Arantes, Ritchie, RPM e DJ Marlboro na TR-808.'], en: ['Synthesized Brazil', 'Azymuth (Bertrami), Marcos Valle, Rita Lee, Tim Maia, Lincoln Olivetti, Guilherme Arantes, Ritchie, RPM and DJ Marlboro on TR-808.'], es: ['Brasil Sintetizado', 'Azymuth (Bertrami), Marcos Valle, Rita Lee, Tim Maia, Lincoln Olivetti, Guilherme Arantes, Ritchie, RPM y DJ Marlboro con TR-808.'], freq: 220, patch: 'dx7' },
    { year: '1995+', pt: ['VST, Eurorack & Híbrido', 'Virtual Analog e plugins VST colocam o estúdio no notebook, mas o padrão Eurorack de Dieter Doepfer traz os cabos de volta.'], en: ['VST, Eurorack & Hybrid', 'Virtual Analog and VST plugins fit the studio in a laptop, while Dieter Doepfer’s Eurorack brings real patch cables back.'], es: ['VST, Eurorack e Híbrido', 'Virtual Analog y plugins VST llevan el estudio al portátil, mientras el estándar Eurorack devuelve los cables físicos.'], freq: 261.63, patch: 'moog' }
  ],
  voltagem_t2: [
    { year: '1890', pt: ['Tin Pan Alley', 'Editoras de partituras em Nova York criam o primeiro modelo industrial de hits populares.'], en: ['Tin Pan Alley', 'New York sheet-music publishers establish the first industrial hit-making machine.'], es: ['Tin Pan Alley', 'Editoriales de partituras en Nueva York crean el primer modelo industrial de éxitos.'], freq: 261.63, patch: 'theremin' },
    { year: '1948', pt: ['Vinil LP 33 RPM', 'A Columbia lança o Long Play em microssulco, transformando o álbum em narrativa artística.'], en: ['33 RPM Vinyl LP', 'Columbia introduces the microgroove Long Play, turning the album into an art form.'], es: ['Vinilo LP 33 RPM', 'Columbia lanza el Long Play, transformando el álbum en obra artística completa.'], freq: 196, patch: 'moog' },
    { year: '1979', pt: ['Walkman & K7', 'A portabilidade pessoal e a cultura das mixtapes gravadas em casa.'], en: ['Walkman & Cassette', 'Personal portable listening and home-recorded mixtape culture.'], es: ['Walkman & Casete', 'La escucha portátil personal y la cultura de las mixtapes caseras.'], freq: 220, patch: 'moog' },
    { year: '1999', pt: ['Napster & MP3', 'O compartilhamento P2P quebra a distribuição física e força a reinvenção das gravadoras.'], en: ['Napster & MP3', 'P2P file sharing disrupts physical retail and forces major labels to reinvent.'], es: ['Napster & MP3', 'El intercambio P2P rompe la distribución física y obliga a reinventar la industria.'], freq: 329.63, patch: 'dx7' },
    { year: '2008+', pt: ['Streaming & Algoritmo', 'Da posse à assinatura: playlists editoriais, algoritmos de recomendação e IA generativa.'], en: ['Streaming & Algorithm', 'From ownership to access: editorial playlists, recommendation feeds and AI.'], es: ['Streaming & Algoritmo', 'De la propiedad al acceso: playlists, algoritmos de recomendación e IA.'], freq: 440, patch: 'dx7' }
  ],
  radio_br: [
    { year: '1922', pt: ['Rádio Sociedade', 'Roquette-Pinto realiza as primeiras transmissões educativas e musicais no Rio de Janeiro.'], en: ['Rádio Sociedade', 'Roquette-Pinto launches Brazil’s first educational and musical radio broadcasts.'], es: ['Rádio Sociedade', 'Roquette-Pinto realiza las primeras transmisiones educativas y musicales en Brasil.'] },
    { year: '1936', pt: ['Rádio Nacional', 'A Era de Ouro: orquestras ao vivo, auditórios lotados, cantoras do rádio e radionovelas.'], en: ['Rádio Nacional', 'The Golden Era: live studio orchestras, packed auditoriums and radio queens.'], es: ['Rádio Nacional', 'La Era de Oro: orquestas en vivo, auditorios llenos y estrellas de la radio.'] },
    { year: '1960s', pt: ['AM & O Jabá', 'A disputa intensa pelas paradas AM, discotecagem ao vivo e os bastidores do jabá.'], en: ['AM & Payola', 'Fierce battles for AM charts, live DJs and behind-the-scenes payola.'], es: ['AM & Payola', 'La batalla por las listas AM, locutores estrella y la trastienda del jabá.'] },
    { year: '1970s', pt: ['Guerra do FM', 'Som estéreo de alta fidelidade abre espaço para rock, soul, MPB e novas programações.'], en: ['FM Revolution', 'Stereo hi-fi opens the dial to rock, soul, MPB and curated musical programming.'], es: ['Revolución FM', 'El estéreo de alta fidelidad abre espacio al rock, soul y nueva programación.'] },
    { year: '1985+', pt: ['89 Rock & Digital', 'Segmentação FM jovem nos anos 80/90 até a migração para web rádios e podcasts.'], en: ['89 Rock & Digital', 'Youth FM segmentation in the 80s/90s evolving into web radio and podcasts.'], es: ['89 Rock & Digital', 'Segmentación FM juvenil hasta la transición a radios web y podcasts.'] }
  ],
  radio_eua: [
    { year: '1906', pt: ['Fessenden', 'Reginald Fessenden transmite voz e violino sem fio pela primeira vez na véspera de Natal.'], en: ['Fessenden', 'Reginald Fessenden broadcasts voice and violin wirelessly on Christmas Eve.'], es: ['Fessenden', 'Reginald Fessenden transmite voz y violín por primera vez en Nochebuena.'] },
    { year: '1953', pt: ['Todd Storz Top 40', 'Nasce o formato de alta rotação baseado nas músicas mais tocadas nas jukeboxes.'], en: ['Todd Storz Top 40', 'High-rotation format born from watching diners replay the same jukebox hits.'], es: ['Todd Storz Top 40', 'Nace el formato de alta rotación inspirado en las canciones más repetidas en jukeboxes.'] },
    { year: '1959', pt: ['Escândalo Payola', 'O Congresso investiga pagamentos ocultos a DJs como Alan Freed para tocar discos.'], en: ['Payola Scandal', 'Congressional hearings expose hidden payments to DJs like Alan Freed for airplay.'], es: ['Escándalo Payola', 'El Congreso investiga pagos ocultos a DJs como Alan Freed por rotación en antena.'] },
    { year: '1996', pt: ['Clear Channel', 'Desregulamentação permite grandes conglomerados unificarem redes de emissoras.'], en: ['Clear Channel', 'Telecom deregulation enables nationwide consolidation and syndicated radio.'], es: ['Clear Channel', 'La desregulación permite grandes cadenas nacionales de emisoras.'] },
    { year: '2020s', pt: ['TikTok & Airplay', 'Vídeos curtos verticais passam a ditar o que entra nas paradas de rádio tradicionais.'], en: ['TikTok & Airplay', 'Short vertical videos dictate which tracks break into traditional radio charts.'], es: ['TikTok & Airplay', 'Los videos cortos verticales pasan a dictar qué suena en las radios.'] }
  ],
  radio_uk: [
    { year: '1922', pt: ['Monopólio BBC', 'Lord Reith define a missão pública: informar, educar e entreter — com música pop restrita.'], en: ['BBC Monopoly', 'Lord Reith sets the public service remit — leaving youth pop underserved.'], es: ['Monopolio BBC', 'Lord Reith define la misión pública, dejando poco espacio al pop juvenil.'] },
    { year: '1964', pt: ['Radio Caroline', 'Navios ancorados fora das águas territoriais no Mar do Norte transmitem rock 24h por dia.'], en: ['Radio Caroline', 'Offshore pirate ships in the North Sea broadcast non-stop rock around the clock.'], es: ['Radio Caroline', 'Barcos piratas en el Mar del Norte transmiten rock las 24 horas.'] },
    { year: '1967', pt: ['BBC Radio 1 & Peel', 'O governo cria a Radio 1 e John Peel transforma suas Sessions no templo da música alternativa.'], en: ['BBC Radio 1 & Peel', 'BBC launches Radio 1 and John Peel turns his Sessions into an indie institution.'], es: ['BBC Radio 1 & Peel', 'Nace Radio 1 y John Peel convierte sus Sessions en templo alternativo.'] },
    { year: '1994', pt: ['Rinse FM Londres', 'Transmissores piratas em prédios de Londres incubam jungle, UK garage, grime e dubstep.'], en: ['Rinse FM London', 'Rooftop pirate transmitters incubate jungle, UK garage, grime and dubstep.'], es: ['Rinse FM Londres', 'Emisoras piratas en azoteas incuban jungle, UK garage, grime y dubstep.'] },
    { year: '2010s', pt: ['DAB & Web UK', 'NTS, BBC 6 Music e rádios comunitárias conectam cenas locais ao mundo todo.'], en: ['DAB & Web UK', 'NTS, BBC 6 Music and community stations connect local underground scenes globally.'], es: ['DAB & Web UK', 'NTS y BBC 6 Music conectan las escenas locales con el mundo entero.'] }
  ],
  lendas_br: [
    { year: '1950s', pt: ['Imprensa Popular', 'Jornais sensacionalistas transformam boatos urbanos em manchetes nacionais inesquecíveis.'], en: ['Tabloid Press', 'Sensationalist newspapers turn urban rumors into unforgettable front-page stories.'], es: ['Prensa Popular', 'Periódicos sensacionalistas convierten rumores urbanos en portadas inolvidables.'] },
    { year: '1970s', pt: ['Lendas Urbanas', 'Relatos de escolas, hospitais e túneis se espalham pelo boca a boca nas grandes cidades.'], en: ['Urban Legends', 'Tales from schools, hospitals and tunnels spread by word of mouth across cities.'], es: ['Leyendas Urbanas', 'Relatos de escuelas, hospitales y túneles se propagan boca a boca.'] },
    { year: '1977', pt: ['Operação Prato', 'A Força Aérea Brasileira documenta fenômenos luminosos misteriosos em Colares, no Pará.'], en: ['Operação Prato', 'Brazilian Air Force documents unexplained aerial light phenomena in Colares, Pará.'], es: ['Operación Plato', 'La Fuerza Aérea Brasileña documenta fenómenos luminosos en Colares, Pará.'] },
    { year: '1986', pt: ['Noite dos OVNIs', 'Radares civis e militares registram 21 objetos não identificados nos céus do Sudeste.'], en: ['Official UFO Night', 'Civilian and military radars track 21 unidentified objects over southeastern Brazil.'], es: ['Noche de los OVNIs', 'Radares civiles y militares registran 21 objetos no identificados en el cielo.'] },
    { year: '1996', pt: ['Caso Varginha', 'O episódio mais famoso e debatido dos arquivos ufológicos e jornalísticos do Brasil.'], en: ['Varginha Incident', 'Brazil’s most famous and debated UFO and investigative journalism mystery.'], es: ['Caso Varginha', 'El episodio más famoso y debatido de los archivos ufológicos de Brasil.'] }
  ]
};

(function hookTimelineIntoEnv() {
  const orig = window.renderSeriesEnvironment;
  window.renderSeriesEnvironment = function (container, seriesId, lang) {
    orig(container, seriesId, lang);
    const list = ENV_TIMELINES[seriesId];
    const box = container.querySelector('.env-console');
    if (!list || !box) return;

    const l = lang === 'en' || lang === 'es' ? lang : (lang === 'fr' || lang === 'ja' ? 'en' : 'pt');
    const heading =
      lang === 'en' ? 'INTERACTIVE TIMELINE' :
      lang === 'es' ? 'LÍNEA DE TIEMPO INTERACTIVA' :
      lang === 'fr' ? 'CHRONOLOGIE INTERACTIVE' :
      lang === 'ja' ? 'インタラクティブ年表' :
      'LINHA DO TEMPO INTERATIVA';

    const wrap = document.createElement('div');
    wrap.className = 'env-timeline env-timeline-standalone';
    wrap.innerHTML = `
      <div class="tl-label">${heading}</div>
      <div class="tl-track">
        ${list.map((it, i) => `<button type="button" class="tl-node ${i === 0 ? 'active' : ''}" data-tl="${i}"><span>${it.year}</span><small>${it[l][0]}</small></button>`).join('')}
      </div>
      <div class="tl-detail" id="tl-detail">
        <strong>${list[0].year} — ${list[0][l][0]}</strong>
        <p>${list[0][l][1]}</p>
      </div>
    `;
    container.querySelector('.env-timeline')?.remove();
    container.insertBefore(wrap, box);

    wrap.querySelectorAll('.tl-node').forEach(node => {
      node.onclick = () => {
        wrap.querySelectorAll('.tl-node').forEach(n => n.classList.remove('active'));
        node.classList.add('active');
        const item = list[Number(node.dataset.tl)];
        document.getElementById('tl-detail').innerHTML = `<strong>${item.year} — ${item[l][0]}</strong><p>${item[l][1]}</p>`;
        if (item.freq) {
          playSynthNote(item.freq, item.patch || 'moog', 1900, 5, 0.25);
          drawScope('env-scope');
        } else {
          playStaticSweep(0.22, 1500);
        }
      };
    });
  };
})();
