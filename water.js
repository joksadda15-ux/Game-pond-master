// FILE PATH: /water.js  (put directly in the main page of repo: pond master (game repo), no folder)
// Brings the pond picture to life: moving water, waterfall, bobbing lily pads, grass and reeds in the wind.
// It redraws ui-scene2.jpg with WebGL. If WebGL is not available, the still picture stays as before.
(function (w) {
  'use strict';
  var cv = null, gl = null, uT = null, ready = false, dead = false, raf = 0, last = 0, t0 = 0;

  var VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  // all positions below are 0..1 of the picture (x from left, y from top)
  var FS = [
    'precision mediump float;',
    'varying vec2 v;uniform sampler2D img;uniform float t;',
    'float water(vec2 p){vec3 c=texture2D(img,p).rgb;',
    '  float blue=smoothstep(.22,.42,c.b-c.r)*smoothstep(.55,.75,c.b);',
    '  return blue*step(.11,p.x)*step(p.x,.92)*step(.17,p.y)*step(p.y,.915);}',
    'float leaf(vec2 p){vec3 c=texture2D(img,p).rgb;return smoothstep(.03,.18,c.g-max(c.r,c.b));}',
    // one reed: c = bottom centre, s = half width and height. The bottom stays still, the tips move most.
    'vec2 reed(vec2 p,vec2 c,vec2 s,float ph){',
    '  float h=clamp((c.y-p.y)/s.y,0.,1.3);',
    '  float m=(1.-smoothstep(.6,1.2,abs(p.x-c.x)/s.x))*step(p.y,c.y)*(1.-smoothstep(1.,1.35,h));',
    '  return vec2((sin(t*1.7+ph)+.4*sin(t*3.9+ph*2.))*.009*h*h*m,0.);}',
    // one lily pad floating up and down
    'vec2 pad(vec2 p,vec2 c,float ph){',
    '  float m=1.-smoothstep(.75,1.25,length((p-c)/vec2(.09,.036)));',
    '  return vec2(sin(t*.8+ph)*.0035,sin(t*1.5+ph)*.0028)*m;}',
    'void main(){',
    '  vec2 p=v;',
    // water surface: two crossing waves
    '  float wm=min(water(p),min(water(p+vec2(.012,0.)),water(p-vec2(.012,0.))));',
    '  wm=min(wm,min(water(p+vec2(0.,.007)),water(p-vec2(0.,.007))));',
    '  vec2 d=vec2(sin(p.y*75.+t*2.1)+sin((p.x+p.y)*48.-t*1.6),cos(p.x*52.+t*1.8)+sin(p.y*44.-t*2.4));',
    '  vec2 q=p+d*vec2(.0042,.0024)*wm;',
    // lily pads
    '  q+=pad(p,vec2(.70,.236),0.)+pad(p,vec2(.218,.285),1.7)+pad(p,vec2(.826,.355),3.1);',
    '  q+=pad(p,vec2(.322,.620),4.2)+pad(p,vec2(.748,.732),2.3)+pad(p,vec2(.291,.868),5.4);',
    // reeds
    '  q+=reed(p,vec2(.215,.201),vec2(.055,.062),0.)+reed(p,vec2(.783,.201),vec2(.055,.062),2.);',
    '  q+=reed(p,vec2(.335,.188),vec2(.035,.022),4.)+reed(p,vec2(.895,.562),vec2(.055,.098),1.);',
    '  q+=reed(p,vec2(.882,.733),vec2(.050,.080),3.);',
    // wind over the grass, bushes and trees (only green parts move)
    '  float side=max(1.-smoothstep(.10,.17,p.x),smoothstep(.84,.90,p.x));',
    '  float land=max(side,max(1.-smoothstep(.15,.19,p.y),smoothstep(.90,.93,p.y)));',
    '  float gm=max(leaf(p),max(leaf(p+vec2(.012,0.)),leaf(p-vec2(.012,0.))))*land*step(.085,p.y);',
    '  float gust=.65+.35*sin(t*.55+p.y*4.);',
    '  q.x+=(sin(t*2.+p.y*55.+p.x*23.)+.5*sin(t*3.3+p.y*110.))*.0046*gust*gm;',
    '  q.y+=cos(t*1.7+p.x*60.+p.y*30.)*.0015*gm;',
    '  vec3 col=texture2D(img,q).rgb;',
    // moving light lines and sparkles on the water
    '  float a=sin(p.x*31.+t*.9+sin(p.y*37.-t*.7)*1.6);',
    '  float b=sin(p.y*43.-t*1.1+sin(p.x*29.+t*.8)*1.5);',
    '  float line=pow(1.-abs(a+b)*.5,7.);',
    '  col+=vec3(.08,.11,.10)*line*wm;',
    '  vec2 g=floor(p*vec2(34.,62.));',
    '  float r=fract(sin(dot(g,vec2(12.9,78.2)))*4375.5);',
    '  float star=max(0.,1.-length(fract(p*vec2(34.,62.))-.5)*4.);',
    '  col+=star*step(.93,r)*pow(max(0.,sin(t*1.6+r*90.)),8.)*wm;',
    // waterfall: white streaks running down, rings spreading below it
    '  float fall=(1.-smoothstep(.040,.058,abs(p.x-.503)))*smoothstep(.140,.150,p.y)*(1.-smoothstep(.180,.190,p.y));',
    '  float s=sin(p.y*420.-t*11.+sin(p.x*190.)*3.);',
    '  col+=smoothstep(.45,1.,s)*.28*fall;',
    '  float rd=length((p-vec2(.503,.188))/vec2(1.,.55));',
    '  float ring=pow(max(0.,sin(rd*230.-t*5.)),6.)*(1.-smoothstep(.05,.17,rd))*smoothstep(.185,.195,p.y);',
    '  col+=ring*.20*wm;',
    '  gl_FragColor=vec4(col,1.);}'
  ].join('\n');

  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }

  // one canvas for the whole game: it is moved into the new scene when the screen is rebuilt
  function init() {
    cv = document.createElement('canvas');
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;visibility:hidden';
    gl = cv.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) throw new Error('no webgl');
    var pr = gl.createProgram();
    gl.attachShader(pr, shader(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, shader(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link');
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var p = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
    uT = gl.getUniformLocation(pr, 't');
    cv.addEventListener('webglcontextlost', function () { dead = true; cv.style.visibility = 'hidden'; });
    var im = new Image();
    im.onload = function () {
      try {
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im);
        [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); });
        [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); });
        ready = true;
      } catch (e) { dead = true; }
    };
    im.src = 'ui-scene2.jpg';
  }

  function frame(ts) {
    if (dead || !cv.isConnected) { raf = 0; return; } // left the pond screen: stop drawing
    raf = requestAnimationFrame(frame);
    if (!ready || ts - last < 32) return; // about 30 frames per second saves battery
    last = ts;
    var dpr = Math.min(1.5, w.devicePixelRatio || 1);
    var W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
    if (!W || !H) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); }
    gl.uniform1f(uT, ((ts - t0) / 1000) % 600);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    cv.style.visibility = 'visible';
  }

  function attach(scene) {
    if (dead || !scene) return;
    try { if (!cv) { init(); t0 = performance.now(); } } catch (e) { dead = true; return; }
    scene.insertBefore(cv, scene.firstChild);
    if (!raf) raf = requestAnimationFrame(frame);
  }

  w.Water = { attach: attach };
})(window);
