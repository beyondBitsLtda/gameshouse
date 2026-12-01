/* Game House BH — vidro canelado nos menus laterais (WebGL)
   Só dentro de .glass-panel (base do menu esquerdo e da coluna direita):
   fitas de luz roxa e branca, desfocadas, subindo de baixo, vistas através
   de faixas verticais de vidro (lente, aberração, borda acesa).
   A luz reage ao mouse quando ele passa pelo menu e flutua sozinha no resto
   do tempo. Sem WebGL, fica o fallback em CSS do próprio .glass-panel. */
(function () {
  'use strict';

  var hosts = [].slice.call(document.querySelectorAll('.glass-panel'));
  if (!hosts.length) return;

  var VS =
    'attribute vec2 a;varying vec2 v;' +
    'void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';

  var FS = [
    'precision highp float;',
    'varying vec2 v;',
    'uniform vec2 u_res;',
    'uniform float u_time;',
    'uniform vec2 u_light;',
    'uniform float u_cols;',
    'uniform float u_flip;',
    'uniform float u_seed;',
    'uniform vec3 u_c1;',   // #7E66FF
    'uniform vec3 u_c2;',   // #D39BFF
    'uniform vec3 u_c3;',   // #892FFF

    'float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
    'float band(float d,float w){return exp(-d*d/(w*w));}',

    // luz atrás do vidro: duas fitas perto da base, com raios subindo
    'float light(vec2 p){',
    '  float t=u_time*.09+u_seed;',
    '  float x=mix(p.x,1.-p.x,u_flip);',
    '  float lift=.06*exp(-pow((p.x-u_light.x)*2.2,2.))*u_light.y;',
    '  float y1=.86-.10*x+.05*sin(x*5.0+t*2.0)+.02*sin(x*11.-t*1.3)-lift;',
    '  float y2=.96-.06*(1.-x)+.04*sin(x*4.0-t*1.6+1.9)-lift*.8;',
    '  float d1=p.y-y1; float d2=p.y-y2;',
    '  float i=band(d1,.055)*1.1+band(d2,.07);',
    '  i+=(d1<0.?exp(d1*4.2)*.42:0.)+(d2<0.?exp(d2*3.6)*.34:0.);',
    '  i+=exp(-(1.-p.y)*5.)*.22;',
    '  return i;',
    '}',

    'vec3 tone(float i){',
    '  vec3 c=u_c3*smoothstep(0.,.55,i)*.85;',
    '  c+=u_c1*smoothstep(.25,.9,i)*.7;',
    '  c+=u_c2*smoothstep(.6,1.25,i)*.75;',
    '  c+=vec3(1.)*smoothstep(1.,1.9,i)*.8;',
    '  return c;',
    '}',

    'void main(){',
    '  vec2 uv=v; float t=u_time;',
    '  float g=uv.x*u_cols; float id=floor(g); float f=fract(g)*2.-1.;',
    '  float w=1./u_cols; float c=(id+.5)*w;',
    '  float slope=f*(.5+.9*f*f);',
    '  float wob=sin(id*1.37+t*.21+u_seed)*.6+sin(id*.53-t*.13)*.4;',
    '  vec2 s=vec2(c+(uv.x-c)*1.6-slope*w*.7, uv.y+wob*.035+slope*.012);',
    '  float ca=slope*w*.14; float ir=0.; float ig=0.; float ib=0.;',
    '  for(int k=0;k<3;k++){',
    '    float o=(float(k)-1.)*.025;',
    '    ir+=light(vec2(s.x+ca,s.y+o)); ig+=light(vec2(s.x,s.y+o)); ib+=light(vec2(s.x-ca,s.y+o));',
    '  }',
    '  vec3 col=vec3(tone(ir/3.).r,tone(ig/3.).g,tone(ib/3.).b);',
    '  float lum=dot(col,vec3(.3,.5,.2));',
    '  col*=1.-smoothstep(.45,1.,-f)*.6;',
    '  col+=smoothstep(.7,1.,f)*(lum*.8+.012)*mix(vec3(1.),u_c2,.45);',
    '  col+=(hash(uv*u_res+fract(t))-.5)/255.;',
    '  gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pointer = null;
  var t0 = performance.now(), last = 0, raf = 0, lastT = 0;
  var panels = [];

  function setup(host) {
    var canvas = document.createElement('canvas');
    var opts = { alpha: false, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true, powerPreference: 'low-power' };
    var gl;
    try { gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts); } catch (e) { gl = null; }
    if (!gl) return null;
    function sh(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        if (window.console) console.warn('aurora shader:', gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return null;
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {};
    ['u_res', 'u_time', 'u_light', 'u_cols', 'u_flip', 'u_seed', 'u_c1', 'u_c2', 'u_c3'].forEach(function (n) {
      U[n] = gl.getUniformLocation(prog, n);
    });
    gl.uniform3f(U.u_c1, 0x7E / 255, 0x66 / 255, 1);
    gl.uniform3f(U.u_c2, 0xD3 / 255, 0x9B / 255, 1);
    gl.uniform3f(U.u_c3, 0x89 / 255, 0x2F / 255, 1);
    gl.uniform1f(U.u_flip, host.hasAttribute('data-flip') ? 1 : 0);
    gl.uniform1f(U.u_seed, host.hasAttribute('data-flip') ? 2.1 : 0);

    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    host.classList.add('is-gl');
    var p = { host: host, canvas: canvas, gl: gl, U: U, w: 0, h: 0, cols: 8, light: [0.5, 0], target: [0.5, 0], visible: true };
    if ('ResizeObserver' in window) new ResizeObserver(function () { resize(p); kick(); }).observe(host);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { p.visible = en[0].isIntersecting; if (p.visible) kick(); }).observe(host);
    }
    canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); host.classList.remove('is-gl'); });
    return p;
  }

  function resize(p) {
    var r = p.host.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    p.cols = Math.max(5, Math.round(r.width / (parseFloat(p.host.getAttribute('data-rib')) || 31)));
    if (p.canvas.width !== w || p.canvas.height !== h) {
      p.w = w; p.h = h;
      p.canvas.width = w; p.canvas.height = h;   // redimensionar apaga: redesenha já
      if (r.width > 0 && r.height > 0) draw(p, lastT);
    }
  }

  function draw(p, t) {
    var gl = p.gl, U = p.U;
    gl.viewport(0, 0, p.w, p.h);
    gl.uniform2f(U.u_res, p.w, p.h);
    gl.uniform1f(U.u_time, t);
    gl.uniform2f(U.u_light, p.light[0], p.light[1]);
    gl.uniform1f(U.u_cols, p.cols);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function frame(now) {
    raf = 0;
    if (document.hidden) return;
    var fixed = typeof window.GH_GLASS_STATIC === 'number' ? window.GH_GLASS_STATIC : null;
    var animate = fixed === null && !reduce;
    if (animate && now - last < 33) { raf = requestAnimationFrame(frame); return; } // ~30 fps
    last = now;
    var t = fixed !== null ? fixed : (reduce ? 2 : (now - t0) / 1000);
    lastT = t;
    var drew = false;
    panels.forEach(function (p) {
      if (!p.visible || !p.w) return;
      if (animate) {
        var r = p.host.getBoundingClientRect();
        var near = pointer && now - pointer.t < 4000 &&
          pointer.x > r.left - 40 && pointer.x < r.right + 40 && pointer.y > r.top - 40 && pointer.y < r.bottom + 40;
        p.target[0] = near ? (pointer.x - r.left) / r.width : 0.5 + Math.sin(t * 0.2) * 0.3;
        p.target[1] = near ? 1 : 0;      // com o mouse perto, a luz sobe um pouco
        p.light[0] += (p.target[0] - p.light[0]) * 0.05;
        p.light[1] += (p.target[1] - p.light[1]) * 0.05;
      }
      draw(p, t);
      drew = true;
    });
    if (animate && drew) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  window.addEventListener('pointermove', function (e) {
    pointer = { x: e.clientX, y: e.clientY, t: performance.now() };
  }, { passive: true });
  document.addEventListener('visibilitychange', kick);

  hosts.forEach(function (h) { var p = setup(h); if (p) { panels.push(p); resize(p); } });
  kick();
  window.GHAurora = { kick: kick };
})();
