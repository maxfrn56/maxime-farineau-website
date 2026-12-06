/* ══════════════════════════════════════════════════════════════════════
   LA HOULE — scène WebGL du premier écran
   ──────────────────────────────────────────────────────────────────────
   L'océan vu depuis la côte de Biarritz, dessiné en lignes de houle.
   Au large, le phare de la pointe Saint-Martin : deux éclats blancs
   toutes les dix secondes, le rythme réel du feu.

   WebGL natif, sans librairie (~6 Ko). Une seule passe de dessin :
   chaque ligne est un ruban de triangles déplacé dans le vertex shader.
   La scène se met en pause hors écran, onglet masqué, et s'immobilise
   si l'utilisateur a demandé moins d'animations.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const VERT = `
    precision highp float;
    attribute vec2 aGrid;   // x : 0 → 1 (gauche → droite) · y : 0 → 1 (proche → horizon)
    attribute float aSide;  // -1 / +1 : bords du ruban

    uniform float uTime;
    uniform vec2  uRes;       // pixels
    uniform float uThick;     // épaisseur de trait, pixels
    uniform vec4  uCam;       // x, hauteur, sin(inclinaison), cos(inclinaison)
    uniform float uFocal;     // 1 / tan(fov / 2)
    uniform vec2  uDepth;     // z proche, z lointain
    uniform vec3  uPointer;   // x, z sur l'eau, intensité
    uniform vec3  uLight;     // x, z du phare, angle du faisceau
    uniform float uFade;      // 0 → 1 quand on quitte le hero

    varying float vAlpha;
    varying float vSide;
    varying float vBeam;

    float crest(float phase) {
      float s = 0.5 + 0.5 * sin(phase);
      return pow(s, 1.7) * 2.0 - 1.0;   // crêtes plus pincées que les creux
    }

    float lobe(float angle, float target, float width) {
      float d = angle - target;
      d = atan(sin(d), cos(d));         // écart ramené dans [-π, π]
      return exp(-(d * d) / (width * width));
    }

    void main() {
      float v = aGrid.y;
      float s = pow(v, 0.72);
      float z = 1.0 / mix(1.0 / uDepth.x, 1.0 / uDepth.y, s);
      float aspect = uRes.x / uRes.y;
      float x = (aGrid.x - 0.5) * 2.0 * z * (aspect / uFocal) * 1.12 + uCam.x * 0.35;

      // Trois trains de houle qui avancent vers la côte
      float t = uTime;
      float calm = mix(1.0, 0.6, s);   // la houle s'aplatit vers le large
      float h = 0.0;
      h += 0.210 * crest(dot(vec2(0.24, 0.97), vec2(x, z)) * 0.95 + t * 0.85);
      h += 0.070 * crest(dot(vec2(-0.45, 0.89), vec2(x, z)) * 2.30 + t * 1.50 + 1.3);
      h += 0.120 * sin(dot(vec2(0.89, 0.45), vec2(x, z)) * 0.42 + t * 0.35 + 4.1);
      h *= calm;

      // Sillage du pointeur
      vec2 dp = vec2(x, z) - uPointer.xy;
      float r = length(dp);
      float reach = 0.9 + uPointer.y * 0.16;
      h += uPointer.z * 0.16 * sin(r * 5.0 - t * 5.5) * exp(-(r * r) / (reach * reach));

      // Caméra : translation, puis inclinaison vers le bas
      vec3 rel = vec3(x - uCam.x, h - uCam.y, z);
      float ye = rel.y * uCam.w + rel.z * uCam.z;
      float ze = -rel.y * uCam.z + rel.z * uCam.w;
      vec4 clip = vec4(rel.x * uFocal / aspect, ye * uFocal, 0.0, ze);

      // Ruban d'épaisseur constante à l'écran
      float thick = uThick * mix(1.75, 1.0, s);
      clip.y += aSide * (thick / uRes.y) * clip.w;
      gl_Position = clip;

      // Faisceau du phare : deux lobes à 90°, un tour en 10 s
      vec2 dl = vec2(x, z) - uLight.xy;
      float ang = atan(dl.x, dl.y);
      float beam = lobe(ang, uLight.z, 0.075) + lobe(ang, uLight.z + 1.5708, 0.075);
      beam += 0.22 * (lobe(ang, uLight.z, 0.24) + lobe(ang, uLight.z + 1.5708, 0.24));   // pénombre
      beam *= mix(0.55, 1.0, exp(-length(dl) / 40.0));

      float near = 1.0 - s;
      float alpha = mix(0.05, 0.36, pow(near, 1.15));
      alpha += smoothstep(0.04, 0.26, h) * 0.22 * mix(0.35, 1.0, near);   // crêtes
      alpha += beam * mix(0.30, 0.50, near);
      alpha *= smoothstep(0.0, 0.07, aGrid.x) * smoothstep(1.0, 0.93, aGrid.x);
      alpha *= smoothstep(1.0, 0.94, v);                          // fondu vers l'horizon
      alpha *= 1.0 - uFade;

      vAlpha = alpha;
      vSide = aSide;
      vBeam = clamp(beam, 0.0, 1.0);
    }
  `;

  const FRAG = `
    precision mediump float;
    uniform vec3 uInk;
    uniform vec3 uGlow;
    varying float vAlpha;
    varying float vSide;
    varying float vBeam;
    void main() {
      float edge = 1.0 - smoothstep(0.4, 1.0, abs(vSide));
      float a = clamp(vAlpha, 0.0, 1.0) * edge;
      vec3 c = mix(uInk, uGlow, vBeam);
      gl_FragColor = vec4(c * a, a);
    }
  `;

  // Le feu lui-même : un point, un halo, la silhouette de la tour.
  const LAMP_VERT = `
    precision highp float;
    attribute float aDummy;
    uniform vec2  uRes;
    uniform vec4  uCam;
    uniform float uFocal;
    uniform vec3  uLamp;      // x, hauteur, z
    uniform float uSize;
    void main() {
      float aspect = uRes.x / uRes.y;
      vec3 rel = vec3(uLamp.x - uCam.x, uLamp.y - uCam.y, uLamp.z);
      float ye = rel.y * uCam.w + rel.z * uCam.z;
      float ze = -rel.y * uCam.z + rel.z * uCam.w;
      gl_Position = vec4(rel.x * uFocal / aspect, ye * uFocal, 0.0, ze);
      gl_PointSize = uSize + aDummy;
    }
  `;

  const LAMP_FRAG = `
    precision mediump float;
    uniform vec3  uGlow;
    uniform vec3  uInk;
    uniform float uFlash;     // 0 → 1 quand le faisceau regarde la côte
    uniform float uFade;
    uniform float uHalo;      // intensité du halo (plus discret en thème clair)
    void main() {
      vec2 p = gl_PointCoord * 2.0 - 1.0;
      float d = length(p);
      float core = smoothstep(0.075, 0.03, d);
      float halo = exp(-d * d * (9.0 - 5.0 * uFlash)) * (0.10 + 0.9 * uFlash) * uHalo;
      float tower = step(abs(p.x), 0.022 + 0.018 * p.y) * step(0.05, p.y) * step(p.y, 0.42) * 0.45;
      float a = clamp(core * (0.55 + 0.45 * uFlash) + halo, 0.0, 1.0);
      vec3 c = mix(uInk, uGlow, clamp(core + halo, 0.0, 1.0));
      a = max(a, tower) * (1.0 - uFade);
      gl_FragColor = vec4(c * a, a);
    }
  `;

  const TAU = Math.PI * 2;
  const BEAM_PERIOD = 10; // secondes — feu à 2 éclats, période 10 s

  function compile(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(log);
    }
    return shader;
  }

  function program(gl, vert, frag) {
    const p = gl.createProgram();
    gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vert));
    gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const uniforms = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const info = gl.getActiveUniform(p, i);
      uniforms[info.name] = gl.getUniformLocation(p, info.name);
    }
    return { p, u: uniforms };
  }

  function buildGrid(rows, cols) {
    const verts = new Float32Array(rows * cols * 2 * 3);
    const index = new Uint16Array(rows * (cols - 1) * 6);
    let v = 0;
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        for (let side = -1; side <= 1; side += 2) {
          verts[v++] = c / (cols - 1);
          verts[v++] = r / (rows - 1);
          verts[v++] = side;
        }
      }
      for (let c = 0; c < cols - 1; c++) {
        const a = (r * cols + c) * 2;
        index[i++] = a;
        index[i++] = a + 1;
        index[i++] = a + 2;
        index[i++] = a + 1;
        index[i++] = a + 3;
        index[i++] = a + 2;
      }
    }
    return { verts, index };
  }

  function createSwell(canvas) {
    const host = canvas.parentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const small = window.matchMedia('(max-width: 900px), (pointer: coarse)');

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!gl) return null;

    let lines;
    let lamp;
    try {
      lines = program(gl, VERT, FRAG);
      lamp = program(gl, LAMP_VERT, LAMP_FRAG);
    } catch (err) {
      console.warn('[houle] shader :', err.message);
      return null;
    }

    // Géométrie : moins dense sur mobile
    const rows = small.matches ? 34 : 52;
    const cols = small.matches ? 90 : 170;
    const grid = buildGrid(rows, cols);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, grid.verts, gl.STATIC_DRAW);
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, grid.index, gl.STATIC_DRAW);
    const lampBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, lampBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0]), gl.STATIC_DRAW);

    const aGrid = gl.getAttribLocation(lines.p, 'aGrid');
    const aSide = gl.getAttribLocation(lines.p, 'aSide');
    const aDummy = gl.getAttribLocation(lamp.p, 'aDummy');

    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    // Caméra : au-dessus de l'eau, regard légèrement plongeant
    const FOV = (38 * Math.PI) / 180;
    const FOCAL = 1 / Math.tan(FOV / 2);
    const CAM_H = 1.6;
    const PITCH = 0.2;   // ≈ 11,5° : l'horizon passe sous la navigation
    const DEPTH = [2.5, 58];
    const LIGHT = { x: 4.2, z: 52, h: 0.62 };

    const state = {
      w: 0, h: 0, dpr: 1,
      px: 0, py: 0,          // pointeur lissé, -1 → 1
      tx: 0, ty: 0,          // cible
      wx: 0, wz: 8, wk: 0,   // sillage : position sur l'eau, intensité
      twx: 0, twz: 8,
      scroll: 0,
      visible: true,
      running: false,
      raf: 0,
      t0: performance.now(),
      ink: [0.94, 0.93, 0.9],
      glow: [1, 0.97, 0.88],
      halo: 1,
    };

    function readTheme() {
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      state.ink = light ? [0.04, 0.04, 0.04] : [0.94, 0.93, 0.9];
      state.glow = light ? [0, 0, 0] : [1, 0.97, 0.88];
      state.halo = light ? 0.22 : 1;
    }

    function resize() {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, small.matches ? 1.5 : 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (w === state.w && h === state.h) return;
      state.w = w; state.h = h; state.dpr = dpr;
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      if (!state.running) draw(performance.now());
    }

    /** Point de l'eau visé par le pointeur (rayon caméra ∩ plan y = 0). */
    function aim(nx, ny) {
      const aspect = state.w / state.h;
      const sin = Math.sin(PITCH);
      const cos = Math.cos(PITCH);
      const dx = (nx * aspect) / FOCAL;
      const dyEye = ny / FOCAL;
      const dy = dyEye * cos - sin;
      const dz = dyEye * sin + cos;
      if (dy > -0.02) return null; // au-dessus de l'horizon
      const t = CAM_H / -dy;
      return { x: dx * t, z: Math.min(dz * t, 40) };
    }

    function draw(now) {
      const time = (now - state.t0) / 1000;

      // Lissage du pointeur et du sillage
      state.px += (state.tx - state.px) * 0.045;
      state.py += (state.ty - state.py) * 0.045;
      state.wx += (state.twx - state.wx) * 0.09;
      state.wz += (state.twz - state.wz) * 0.09;
      state.wk *= 0.975;

      const pitch = PITCH + state.py * -0.012 + state.scroll * 0.1;
      const camH = CAM_H + state.scroll * 1.1;
      const cam = [state.px * 0.55, camH, Math.sin(pitch), Math.cos(pitch)];

      // Le faisceau fait un tour en 10 s ; l'angle π regarde vers la côte.
      const beamAngle = ((time % BEAM_PERIOD) / BEAM_PERIOD) * TAU + 1.2;
      const toShore = Math.atan2(-LIGHT.x, -LIGHT.z);
      const facing = (a) => {
        const d = Math.atan2(Math.sin(a - toShore), Math.cos(a - toShore));
        return Math.exp(-(d * d) / 0.02);
      };
      const flash = Math.min(1, facing(beamAngle) + facing(beamAngle + Math.PI / 2));
      const fade = Math.min(1, state.scroll * 1.15);

      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(lines.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      gl.enableVertexAttribArray(aGrid);
      gl.enableVertexAttribArray(aSide);
      gl.vertexAttribPointer(aGrid, 2, gl.FLOAT, false, 12, 0);
      gl.vertexAttribPointer(aSide, 1, gl.FLOAT, false, 12, 8);
      gl.uniform1f(lines.u.uTime, time);
      gl.uniform2f(lines.u.uRes, state.w, state.h);
      gl.uniform1f(lines.u.uThick, 1.15 * state.dpr);
      gl.uniform4f(lines.u.uCam, cam[0], cam[1], cam[2], cam[3]);
      gl.uniform1f(lines.u.uFocal, FOCAL);
      gl.uniform2f(lines.u.uDepth, DEPTH[0], DEPTH[1]);
      gl.uniform3f(lines.u.uPointer, state.wx, state.wz, state.wk);
      gl.uniform3f(lines.u.uLight, LIGHT.x, LIGHT.z, beamAngle);
      gl.uniform1f(lines.u.uFade, fade);
      gl.uniform3fv(lines.u.uInk, state.ink);
      gl.uniform3fv(lines.u.uGlow, state.glow);
      gl.drawElements(gl.TRIANGLES, grid.index.length, gl.UNSIGNED_SHORT, 0);
      gl.disableVertexAttribArray(aSide);

      gl.useProgram(lamp.p);
      gl.bindBuffer(gl.ARRAY_BUFFER, lampBuf);
      gl.enableVertexAttribArray(aDummy);
      gl.vertexAttribPointer(aDummy, 1, gl.FLOAT, false, 4, 0);
      gl.uniform2f(lamp.u.uRes, state.w, state.h);
      gl.uniform4f(lamp.u.uCam, cam[0], cam[1], cam[2], cam[3]);
      gl.uniform1f(lamp.u.uFocal, FOCAL);
      gl.uniform3f(lamp.u.uLamp, LIGHT.x, LIGHT.h, LIGHT.z);
      gl.uniform1f(lamp.u.uSize, Math.min(120, 92 * state.dpr));
      gl.uniform1f(lamp.u.uFlash, flash);
      gl.uniform1f(lamp.u.uFade, fade);
      gl.uniform1f(lamp.u.uHalo, state.halo);
      gl.uniform3fv(lamp.u.uGlow, state.glow);
      gl.uniform3fv(lamp.u.uInk, state.ink);
      gl.drawArrays(gl.POINTS, 0, 1);
    }

    function frame(now) {
      state.raf = 0;
      if (!state.running) return;
      draw(now);
      state.raf = requestAnimationFrame(frame);
    }

    function update() {
      const shouldRun = state.visible && !document.hidden && !reduce.matches;
      if (shouldRun && !state.running) {
        state.running = true;
        state.raf = requestAnimationFrame(frame);
      } else if (!shouldRun && state.running) {
        state.running = false;
        cancelAnimationFrame(state.raf);
        state.raf = 0;
      }
      if (reduce.matches) {
        // Image fixe : un instant où le faisceau balaie la mer.
        state.t0 = performance.now() - 4300;
        draw(performance.now());
      }
    }

    function onPointer(e) {
      const rect = host.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      state.tx = nx;
      state.ty = ny;
      const hit = aim(nx + state.px * 0.0, ny);
      if (hit) {
        state.twx = hit.x + state.px * 0.55;
        state.twz = hit.z;
        state.wk = Math.min(1, state.wk + 0.08);
      }
    }

    function onScroll() {
      const h = host.offsetHeight || 1;
      state.scroll = Math.max(0, Math.min(1, window.scrollY / (h * 0.85)));
    }

    readTheme();
    resize();
    onScroll();

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver((entries) => {
      state.visible = entries[0].isIntersecting;
      update();
    }, { threshold: 0 });
    io.observe(host);
    const mo = new MutationObserver(() => { readTheme(); if (!state.running) draw(performance.now()); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    if (!small.matches) host.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', update);
    reduce.addEventListener?.('change', update);
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); state.running = false; cancelAnimationFrame(state.raf); });

    update();
    canvas.classList.add('is-on');

    return {
      /** Pour les tests : dessine la scène à un instant donné (secondes). */
      renderAt(seconds) { state.t0 = performance.now() - seconds * 1000; draw(performance.now()); },
      get running() { return state.running; },
    };
  }

  function init() {
    const canvas = document.querySelector('[data-swell]');
    if (!canvas) return;
    window.MF = window.MF || {};
    try {
      window.MF.swell = createSwell(canvas);
    } catch (err) {
      console.warn('[houle] désactivée :', err.message);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
