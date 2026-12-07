(function(){"use strict";var e,n,s,a,c,d,u,m,p,g,v,b,t=document.getElementById("galaxy");if(!t)return;if(e=t.getContext("webgl",{alpha:!0,antialias:!0}),!e)return;g=`attribute vec3 position;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uPixelRatio;
uniform float uSize;
const mat4 modelMatrix = mat4(1.0);
`,p=`precision mediump float;
`,n={radius:3.2,count:5500,size:1,vertex:`uniform float uTime;
uniform float uRadius;
varying float vDistance;
mat3 rotation3dY(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
}
mat3 rotation3dZ(float angle) {
  float s = sin(angle);
  float c = cos(angle);
  return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0);
}
void main() {
  float distToCenter = distance(position, vec3(0.0));
  float normalized = clamp(distToCenter / uRadius, 0.0, 1.0);
  vec3 particlePosition = position;
  float swirl = mix(0.6, 0.15, normalized);
  particlePosition = rotation3dY(uTime * swirl) * particlePosition;
  particlePosition = rotation3dZ(uTime * 0.18 * (1.0 - normalized)) * particlePosition;
  particlePosition.y += sin(uTime * 1.4 + distToCenter * 5.0) * 0.04 * (1.0 - normalized);
  vDistance = 1.0 - normalized;
  vec4 viewPosition = viewMatrix * modelMatrix * vec4(particlePosition, 1.0);
  gl_Position = projectionMatrix * viewPosition;
  float baseSize = mix(14.0, 5.0, normalized);
  float flicker = sin(uTime * 1.8 + distToCenter * 6.5) * 1.4;
  float size = max(baseSize + flicker, 4.0);
  gl_PointSize = size * uSize * uPixelRatio * (1.0 / -viewPosition.z);
}
`,fragment:`varying float vDistance;
void main() {
  float dist = distance(gl_PointCoord, vec2(0.5));
  float halo = 1.0 - smoothstep(0.12, 0.68, dist);
  float core = 1.0 - smoothstep(0.04, 0.22, dist);
  vec3 deep = vec3(0.28, 0.1, 0.52);
  vec3 mid = vec3(0.56, 0.32, 0.92);
  vec3 glow = vec3(0.74, 0.46, 0.98);
  vec3 highlight = vec3(0.86, 0.58, 1.0);
  vec3 color = mix(deep, mid, halo);
  color = mix(color, glow, clamp(vDistance * 0.65 + 0.25, 0.0, 1.0));
  color = mix(color, highlight, core * 0.45);
  float alpha = clamp(pow(halo, 1.15) + core * 0.42, 0.0, 1.0);
  gl_FragColor = vec4(color, alpha);
}
`,positions:function(){for(var e,n,r,c,l,d,u,h,t=this.radius,a=new Float32Array(this.count*3),s=0;s<this.count;s++)u=Math.random(),u<.55?(e=Math.random()**.65*t*1.05,n=Math.random()*Math.PI*2,h=(e/(t*1.05))**1.2*1.4,r=Math.cos(n+h)*e,l=Math.sin(n+h)*e,c=i()*.22*(1-e/(t*1.05))):u<.85?(d=t*.45,r=i()*d*.55,c=i()*d*.45,l=i()*d*.55):(e=t*.75+Math.random()**.25*t*.7,n=Math.random()*Math.PI*2,r=Math.cos(n)*e+o(.25),l=Math.sin(n)*e+o(.25),c=o(.6)*(1-e/(t*1.45))),a[s*3]=r+o(.08),a[s*3+1]=c,a[s*3+2]=l+o(.08);return a}},c={radius:n.radius,count:n.count,size:2.4,vertex:n.vertex,fragment:`varying float vDistance;
void main() {
  vec3 color = vec3(0.58, 0.0, 0.83);
  float strength = distance(gl_PointCoord, vec2(0.5));
  strength = 1.0 - strength;
  strength = pow(strength, 3.0);
  color = mix(color, vec3(0.5, 0.5, 1.0), vDistance * 0.5);
  color = mix(vec3(0.0), color, strength);
  gl_FragColor = vec4(color, strength);
}
`,positions:n.positions};function o(e){return e*(.5-Math.random())}function i(){for(var e=0,t=0;e===0;)e=Math.random();for(;t===0;)t=Math.random();return Math.sqrt(-2*Math.log(e))*Math.cos(2*Math.PI*t)}function h(t,n){var s=e.createShader(t);if(e.shaderSource(s,n),e.compileShader(s),!e.getShaderParameter(s,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(s));return s}function y(t){var s,n=e.createProgram();if(e.attachShader(n,h(e.VERTEX_SHADER,g+t.vertex)),e.attachShader(n,h(e.FRAGMENT_SHADER,p+t.fragment)),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(n));s=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,t.positions(),e.STATIC_DRAW),t.program=n,t.buffer=s,t.attribute=e.getAttribLocation(n,"position"),t.uniforms={},["uTime","uRadius","uPixelRatio","uSize","viewMatrix","projectionMatrix"].forEach(function(s){t.uniforms[s]=e.getUniformLocation(n,s)})}function w(){var n=[2,2,2],o=Math.hypot(n[0],n[1],n[2]),t=[-n[0]/o,-n[1]/o,-n[2]/o],e=[t[1]*0-t[2]*1,t[2]*0-t[0]*0,t[0]*1-t[1]*0],i=Math.hypot(e[0],e[1],e[2]),e=[e[0]/i,e[1]/i,e[2]/i],s=[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],a=function(e){return e[0]*n[0]+e[1]*n[1]+e[2]*n[2]};return new Float32Array([e[0],s[0],-t[0],0,e[1],s[1],-t[1],0,e[2],s[2],-t[2],0,-a(e),-a(s),a(t),1])}function _(e){var t=.1,n=1e3,s=1/Math.tan(75*Math.PI/360);return new Float32Array([s/e,0,0,0,0,s,0,0,0,0,(n+t)/(t-n),-1,0,0,2*n*t/(t-n),0])}try{y(c),y(n)}catch(e){console.warn("galaxy: "+e.message);return}u=w(),s=1;function f(){s=Math.min(window.devicePixelRatio||1,2),t.width=Math.round(window.innerWidth*s),t.height=Math.round(window.innerHeight*s),e.viewport(0,0,t.width,t.height),m=_(t.width/t.height)}d=window.matchMedia("(prefers-color-scheme: dark)");function O(){var e=document.body.classList;return!!e.contains("colorscheme-dark")||!e.contains("colorscheme-light")&&d.matches}function r(o){var i=O()?c:n;t.classList.toggle("galaxy--light",i===n),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.enable(e.BLEND),e.blendFunc(e.SRC_ALPHA,e.ONE),e.useProgram(i.program),e.bindBuffer(e.ARRAY_BUFFER,i.buffer),e.enableVertexAttribArray(i.attribute),e.vertexAttribPointer(i.attribute,3,e.FLOAT,!1,0,0),e.uniform1f(i.uniforms.uTime,o),e.uniform1f(i.uniforms.uRadius,i.radius),e.uniform1f(i.uniforms.uPixelRatio,s),e.uniform1f(i.uniforms.uSize,i.size),e.uniformMatrix4fv(i.uniforms.viewMatrix,!1,u),e.uniformMatrix4fv(i.uniforms.projectionMatrix,!1,m),e.drawArrays(e.POINTS,0,i.count)}a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=.4,b=performance.now();function j(e){r((e-b)/1e3*v),a||requestAnimationFrame(j)}function l(){a&&r(8)}window.addEventListener("resize",function(){f(),l()}),d.addEventListener("change",l),new MutationObserver(l).observe(document.body,{attributes:!0,attributeFilter:["class"]}),f(),a?r(8):requestAnimationFrame(j)})()