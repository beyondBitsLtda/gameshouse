/* Game House BH — vidro canelado de verdade (WebGL)
   Cada faixa (ou ladrilho) é uma lente convexa: refrata o que está atrás
   — luz procedural ou uma foto —, com aberração cromática, sulco sombreado,
   reflexo especular e borda acesa calculados a partir de uma luz que segue
   o mouse e, parada, passeia sozinha.

   Uso: <div class="flute" data-n="14"> (faixas)
        <div class="flute" data-mode="tiles" data-n="12"> (ladrilhos)
        data-src="url"  → refrata a imagem em vez da luz
        style="--gx:60%;--gy:45%" → posição base da luz
   Sem WebGL, o .flute continua com o fallback em CSS. */
(function () {
  'use strict';

  var VS =
    'attribute vec2 a;varying vec2 v;' +
    'void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';

  var FS = [
    'precision highp float;',
    'varying vec2 v;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_light;',   // posição da luz (uv, y para baixo)
    'uniform vec2 u_base;',
    'uniform vec2 u_grid;',    // colunas, linhas (0 = faixas)
    'uniform float u_paper;',  // 1 = fundo claro
    'uniform vec3 u_c1;',
    'uniform vec3 u_c2;',
    'uniform vec3 u_c3;',
    'uniform sampler2D u_tex;',
    'uniform float u_useTex;',
    'uniform vec4 u_tf;',      // escala.xy, deslocamento.zw (cover)
    'uniform float u_seed;',

    'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
    'float blob(vec2 p,vec2 c,vec2 r){vec2 d=(p-c)/r;return exp(-dot(d,d));}',

    // luz atrás do vidro: três manchas que respiram e puxam para o mouse
    'vec4 field(vec2 p){',
    '  float a=u_res.x/u_res.y; float t=u_time;',
    '  vec2 m=mix(u_base,u_light,.45);',
    '  vec2 q=vec2(p.x*a,p.y);',
    '  vec2 c1=vec2((m.x+sin(t*.31)*.05)*a, m.y+cos(t*.23)*.08);',
    '  vec2 c2=vec2((m.x+.07+cos(t*.21)*.09)*a, m.y+.16+sin(t*.29)*.09);',
    '  vec2 c3=vec2((m.x-.12+sin(t*.17+1.3)*.12)*a, m.y-.14+cos(t*.25+.7)*.12);',
    '  float b1=blob(q,c1,vec2(.27,.44));',
    '  float b2=blob(q,c2,vec2(.17,.25));',
    '  float b3=blob(q,c3,vec2(.22,.30));',
    '  vec3 col=u_c1*b1*1.25+u_c2*b2*1.05+u_c3*b3*.85;',
    '  return vec4(col,clamp(b1+b2*.8+b3*.6,0.,1.));',
    '}',

    // o que está atrás do vidro
    'vec3 scene(vec2 p){',
    '  vec4 l=field(p);',
    '  if(u_useTex>.5){',
    '    vec2 tuv=clamp(p,0.,1.)*u_tf.xy+u_tf.zw;',
    '    vec2 b=vec2(5.,0.)/u_res*u_tf.xy;',
    '    vec3 x=texture2D(u_tex,tuv).rgb*.36;',
    '    x+=texture2D(u_tex,tuv+b).rgb*.2+texture2D(u_tex,tuv-b).rgb*.2;',
    '    x+=texture2D(u_tex,tuv+b*2.2).rgb*.12+texture2D(u_tex,tuv-b*2.2).rgb*.12;',
    '    return x*.92+l.rgb*.3;',
    '  }',
    '  if(u_paper>.5){',
    '    vec3 paper=vec3(.935,.905,.855);',
    '    return paper*(1.-l.a*.5)+l.rgb*.72;',
    '  }',
    '  return vec3(.016,.010,.030)+l.rgb;',
    '}',

    'void main(){',
    '  vec2 uv=v; float a=u_res.x/u_res.y; float t=u_time;',
    '  float tiles=step(.5,u_grid.y);',
    '  vec2 cells=vec2(u_grid.x,max(u_grid.y,1.));',
    '  vec2 g=uv*cells; vec2 id=floor(g); vec2 f=fract(g)*2.-1.;',
    '  vec2 lf=vec2(f.x,f.y*tiles);',
    // perfil da lente convexa: plana no meio, inclinada nas bordas
    '  vec2 slope=lf*(.55+.95*lf*lf);',
    '  vec3 N=normalize(vec3(-slope*.9,1.));',
    '  vec2 w=1./cells; vec2 c=(id+.5)*w;',
    // cada faixa vê um trecho mais largo e deslocado — o degrau do vidro canelado
    '  float wob=sin(id.x*.83+id.y*1.7+u_seed+t*.35);',
    '  float wob2=cos(id.x*.57-id.y*1.1+u_seed*1.3-t*.27);',
    '  vec2 off=vec2(wob*w.x*.9, mix(wob2*.035, wob2*w.y*.9, tiles));',
    '  vec2 s=c+(uv-c)*vec2(1.85,mix(1.,1.85,tiles))+off-slope*w*.55;',
    // aberração cromática: cada canal refrata um pouco diferente
    '  vec2 ca=slope*w*.2;',
    '  vec3 col=vec3(scene(s+ca).r,scene(s).g,scene(s-ca).b);',

    // iluminação dinâmica
    '  vec3 P=vec3(uv.x*a,uv.y,0.);',
    '  vec3 Lp=vec3(u_light.x*a,u_light.y,.55);',
    '  vec3 L=normalize(Lp-P); vec3 V=vec3(0.,0.,1.);',
    '  float dif=clamp(dot(N,L),0.,1.);',
    '  float spec=pow(clamp(dot(N,normalize(L+V)),0.,1.),70.);',
    '  float d=length(Lp.xy-P.xy); float fall=1./(1.+d*d*3.);',
    '  float groove=smoothstep(.78,1.,abs(f.x));',
    '  groove=max(groove,tiles*smoothstep(.78,1.,abs(f.y)));',
    '  float fres=pow(1.-N.z,1.6);',
    '  float side=sign(L.x+1e-4);',
    '  float rim=smoothstep(.70,.93,f.x*side)*(1.-smoothstep(.95,1.,abs(f.x)));',
    '  float sideY=sign(L.y+1e-4);',
    '  rim=max(rim,tiles*smoothstep(.70,.93,f.y*sideY)*(1.-smoothstep(.95,1.,abs(f.y))));',
    '  float sweep=exp(-pow((uv.x-(fract(t*.045+u_seed*.1)*1.8-.4))*7.,2.));',
    '  if(u_paper>.5){',
    '    col*=.9+.14*dif;',
    '    col*=1.-groove*.18;',
    '    col+=vec3(1.)*spec*fall*.6;',
    '    col+=rim*fall*.28+fres*.05;',
    '  }else{',
    '    col*=.6+.58*dif;',
    '    col*=1.-groove*mix(.82,.55,tiles);',
    '    col+=mix(vec3(1.),u_c2,.35)*spec*fall*.95;',
    '    col+=rim*fall*.34*vec3(1.,.95,1.);',
    '    col+=fres*fall*u_c1*.14;',
    '  }',
    '  col+=sweep*(spec*.7+.025);',
    '  col+=(hash(uv*u_res+fract(t))-.5)/255.;',
    '  gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  var PALETTES = {
    pink:  [[1.00, 0.18, 0.49], [0.78, 0.42, 1.00], [0.42, 0.17, 0.85]],
    amber: [[1.00, 0.68, 0.24], [1.00, 0.32, 0.45], [0.62, 0.34, 0.95]],
    light: [[0.66, 0.36, 1.00], [1.00, 0.70, 0.26], [1.00, 0.24, 0.55]]
  };

  var list = [];
  var raf = 0;
  var t0 = performance.now();
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pointer = null;

  window.addEventListener('pointermove', function (e) {
    pointer = { x: e.clientX, y: e.clientY, t: performance.now() };
  }, { passive: true });

  function parseColor(str) {
    str = String(str || '').trim();
    var m = str.match(/^#([0-9a-f]{6})$/i);
    if (m) {
      var n = parseInt(m[1], 16);
      return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
    }
    m = str.match(/rgba?\(([^)]+)\)/i);
    if (m) {
      var p = m[1].split(/[ ,/]+/).map(parseFloat);
      return [p[0] / 255, p[1] / 255, p[2] / 255];
    }
    return null;
  }
  function pct(str, d) {
    var x = parseFloat(String(str || '').trim());
    return isNaN(x) ? d : x / 100;
  }

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      if (window.console) console.warn('glass shader:', gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }

  function attach(el) {
    if (el._glass) return true;
    var canvas = document.createElement('canvas');
    var opts = { alpha: false, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' };
    var gl;
    try { gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts); } catch (e) { gl = null; }
    if (!gl) return false;

    var vs = compile(gl, gl.VERTEX_SHADER, VS);
    var fs = compile(gl, gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return false;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);

    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    var U = {};
    ['u_res', 'u_time', 'u_light', 'u_base', 'u_grid', 'u_paper', 'u_c1', 'u_c2', 'u_c3', 'u_tex', 'u_useTex', 'u_tf', 'u_seed']
      .forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });

    // paleta
    var cs = getComputedStyle(el);
    var pal = PALETTES.pink, paper = 0;
    if (el.classList.contains('flute--amber')) pal = PALETTES.amber;
    if (el.classList.contains('flute--light')) { pal = PALETTES.light; paper = 1; }
    if (el.classList.contains('flute--plat')) {
      var pc = parseColor(cs.getPropertyValue('--c'));
      if (pc) pal = [pc, [1.00, 0.24, 0.52], [0.62, 0.34, 0.95]];
    }

    var g = {
      el: el, gl: gl, U: U, canvas: canvas, pal: pal, paper: paper,
      cols: parseFloat(el.getAttribute('data-n')) || 14,
      tiles: el.getAttribute('data-mode') === 'tiles',
      rows: 0,
      base: [pct(el.style.getPropertyValue('--gx') || cs.getPropertyValue('--gx'), 0.5),
             pct(el.style.getPropertyValue('--gy') || cs.getPropertyValue('--gy'), 0.48)],
      seed: Math.random() * 6.28,
      lx: 0, ly: 0, w: 0, h: 0,
      tex: null, img: null, tf: [1, 1, 0, 0],
      fit: (el.getAttribute('data-fit') || '50% 50%').split(/\s+/).map(function (s) { return pct(s, 0.5); }),
      slide: el.closest('.slide'),
      visible: true
    };
    g.lx = g.base[0]; g.ly = g.base[1];

    canvas.setAttribute('aria-hidden', 'true');
    el.appendChild(canvas);
    el._glass = g;

    // imagem atrás do vidro (opcional)
    var src = el.getAttribute('data-src');
    if (src) {
      var img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () {
        try {
          var tex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
          g.tex = tex; g.img = img;
          el.classList.add('is-gl');
          // o vidro estava oculto até aqui: mede de novo antes de desenhar
          requestAnimationFrame(function () { resize(g); kick(); });
        } catch (e) { detach(g); }
      };
      img.onerror = function () { detach(g); };
      img.src = src;
    } else {
      el.classList.add('is-gl');
    }

    resize(g);
    if ('ResizeObserver' in window) new ResizeObserver(function () { resize(g); kick(); }).observe(el);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { g.visible = en[0].isIntersecting; if (g.visible) kick(); }, { rootMargin: '100px' }).observe(el);
    }
    list.push(g);
    kick();
    return true;
  }

  function detach(g) {
    var i = list.indexOf(g);
    if (i > -1) list.splice(i, 1);
    if (g.canvas.parentNode) g.canvas.parentNode.removeChild(g.canvas);
    g.el.classList.remove('is-gl');
    g.el._glass = null;
  }

  function resize(g) {
    var r = g.el.getBoundingClientRect();
    var cap = parseFloat(g.el.getAttribute('data-dpr')) || 1.5;
    var dpr = Math.min(window.devicePixelRatio || 1, cap);
    g.w = Math.max(1, Math.round(r.width * dpr));
    g.h = Math.max(1, Math.round(r.height * dpr));
    g.rows = g.tiles ? Math.max(1, Math.round(g.cols * r.height / Math.max(1, r.width))) : 0;
    fitTexture(g);
    if (g.canvas.width !== g.w || g.canvas.height !== g.h) {
      // redimensionar apaga o canvas WebGL: redesenha no mesmo instante
      g.canvas.width = g.w;
      g.canvas.height = g.h;
      if (r.width > 0 && r.height > 0) draw(g, g.t || 0);
    }
  }

  // object-fit: cover para a imagem atrás do vidro
  function fitTexture(g) {
    if (!g.img) return;
    var A = g.w / g.h, B = g.img.naturalWidth / g.img.naturalHeight;
    if (A > B) { var sy = B / A; g.tf = [1, sy, 0, (1 - sy) * g.fit[1]]; }
    else { var sx = A / B; g.tf = [sx, 1, (1 - sx) * g.fit[0], 0]; }
  }

  function draw(g, t) {
    var gl = g.gl, U = g.U;
    g.t = t;
    gl.viewport(0, 0, g.w, g.h);
    gl.uniform2f(U.u_res, g.w, g.h);
    gl.uniform1f(U.u_time, t);
    gl.uniform2f(U.u_light, g.lx, g.ly);
    gl.uniform2f(U.u_base, g.base[0], g.base[1]);
    gl.uniform2f(U.u_grid, g.cols, g.rows);
    gl.uniform1f(U.u_paper, g.paper);
    gl.uniform3fv(U.u_c1, g.pal[0]);
    gl.uniform3fv(U.u_c2, g.pal[1]);
    gl.uniform3fv(U.u_c3, g.pal[2]);
    gl.uniform1f(U.u_seed, g.seed);
    gl.uniform1f(U.u_useTex, g.tex ? 1 : 0);
    gl.uniform4fv(U.u_tf, g.tf);
    if (g.tex) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, g.tex);
      gl.uniform1i(U.u_tex, 0);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function step(g, now, t) {
    var tx, ty, r = g.el.getBoundingClientRect();
    var near = pointer && now - pointer.t < 5000 &&
      pointer.x > r.left - 60 && pointer.x < r.right + 60 &&
      pointer.y > r.top - 60 && pointer.y < r.bottom + 60;
    if (near) {
      tx = (pointer.x - r.left) / r.width;
      ty = (pointer.y - r.top) / r.height;
    } else {
      // parado: a luz passeia devagar em volta da posição base
      tx = g.base[0] + Math.sin(t * 0.35 + g.seed) * 0.2;
      ty = g.base[1] + Math.cos(t * 0.27 + g.seed) * 0.15;
    }
    g.lx += (tx - g.lx) * 0.06;
    g.ly += (ty - g.ly) * 0.06;
  }

  function frame(now) {
    raf = 0;
    // GH_GLASS_STATIC: um quadro fixo (exportação de banners e capturas)
    var fixedTime = typeof window.GH_GLASS_STATIC === 'number' ? window.GH_GLASS_STATIC : null;
    var t = fixedTime !== null ? fixedTime : (now - t0) / 1000;
    var animate = !reduce && fixedTime === null && !document.hidden;
    var drew = false;
    list.forEach(function (g) {
      if (!g.visible) return;
      if (g.slide && !g.slide.classList.contains('is-active')) return;
      if (animate) step(g, now, t);
      draw(g, reduce ? 2 : t);
      drew = true;
    });
    if (animate && drew) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  document.addEventListener('visibilitychange', kick);
  // troca de banner no hero: volta a desenhar
  document.addEventListener('click', function () { setTimeout(kick, 30); }, true);
  var mo = 'MutationObserver' in window ? new MutationObserver(kick) : null;
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.slide').forEach(function (s) { if (mo) mo.observe(s, { attributes: true, attributeFilter: ['class'] }); });
  });

  window.GHGlass = { attach: attach, kick: kick };
})();
