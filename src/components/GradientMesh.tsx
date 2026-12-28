import { useEffect, useRef } from 'react'

/**
 * Amber Dusk ethereal gradient, per the excellent web UI design
 * skill gradient system. Current pattern (directional, stretch 2.6,
 * bands 0), base 0.045/0.02/0.012, mid 0.38/0.16/0.05, peak
 * 0.95/0.58/0.24, direction 8deg, matte finish (desat 0.16, grain
 * 0.05, vignette, no sheen), speed 0.8, cursor pull 0.6 with 0.04
 * eased follow and settle to centre on pointer leave. Reduced
 * motion renders one static frame; no WebGL falls back to a static
 * radial gradient in the same palette.
 */
const STYLE = {
  c0: [0.045, 0.02, 0.012], c1: [0.38, 0.16, 0.05], c2: [0.95, 0.58, 0.24],
  angle: 8, speed: 0.8, stretch: 2.6, beam: 0.22,
  fallback: 'radial-gradient(120% 90% at 78% 12%, #8a4a18 0%, #3d2010 42%, #120b07 100%)',
} as const

const COMMON = `
precision highp float;
uniform vec2 u_res; uniform float u_time; uniform vec2 u_mouse;
uniform vec3 u_c0; uniform vec3 u_c1; uniform vec3 u_c2;
uniform float u_angle; uniform float u_speed; uniform float u_light;
uniform float u_stretch; uniform float u_bands; uniform float u_beam;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.0,a=0.6;
  for(int i=0;i<4;i++){v+=a*noise(p);p=p*1.9+vec2(13.7,7.9);a*=0.48;}return v;}
vec2 domain(){
  vec2 uv=gl_FragCoord.xy/u_res; vec2 p=uv-0.5; p.x*=u_res.x/u_res.y;
  float ca=cos(u_angle),sa=sin(u_angle);
  return vec2(ca*p.x-sa*p.y,sa*p.x+ca*p.y);
}
`

const FRAG = COMMON + `
void main(){
  vec2 uv=gl_FragCoord.xy/u_res;
  vec2 d=domain();
  float t=u_time*0.05*u_speed;
  vec2 flow=vec2(d.x*0.9-t*1.4,d.y*u_stretch);
  vec2 warp=vec2(fbm(flow*0.7+vec2(t*0.4,0.0)),
                 fbm(flow*0.7+vec2(4.7,2.9)-t*0.3));
  float f=fbm(flow*0.8+warp*1.2+(u_mouse-0.5)*0.6);
  float beam=exp(-pow((d.y+(warp.x-0.5)*0.55)*2.1,2.0));
  float strata=0.5+0.5*sin((d.y*7.0+f*4.0-t*1.2)*3.14159);
  float v=mix(f,beam,u_beam);
  v=mix(v,v*0.85+strata*0.15,u_bands);
  vec3 col=mix(u_c0,u_c1,smoothstep(0.12,0.68,v));
  col=mix(col,u_c2,pow(smoothstep(0.55,1.02,v),2.2)*0.8);
  float lum=dot(col,vec3(0.299,0.587,0.114));
  col=mix(col,vec3(lum),0.16);
  float vig=smoothstep(1.35,0.25,length(uv-vec2(0.5,0.45)));
  col*=0.62+0.5*vig;
  col+=(hash(gl_FragCoord.xy)-0.5)*0.05;
  gl_FragColor=vec4(col,1.0);
}`

const VERT = `
attribute vec2 a_pos;
void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`

export default function GradientMesh({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const style = STYLE

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
    if (!gl) return // CSS radial fallback behind canvas shows through

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      return sh
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(
      prog,
      compile(gl.FRAGMENT_SHADER, FRAG),
    )
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u = (name: string) => gl.getUniformLocation(prog, name)
    gl.uniform3f(u('u_c0'), ...style.c0)
    gl.uniform3f(u('u_c1'), ...style.c1)
    gl.uniform3f(u('u_c2'), ...style.c2)
    gl.uniform1f(u('u_angle'), (style.angle * Math.PI) / 180)
    gl.uniform1f(u('u_speed'), style.speed)
    gl.uniform1f(u('u_light'), 0)
    gl.uniform1f(u('u_stretch'), style.stretch)
    gl.uniform1f(u('u_bands'), 0)
    gl.uniform1f(u('u_beam'), style.beam)
    const uRes = u('u_res')
    const uTime = u('u_time')
    const uMouse = u('u_mouse')

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const target = { x: 0.5, y: 0.5 }
    const mouse = { x: 0.5, y: 0.5 }
    let raf = 0
    let visible = true
    const start = performance.now()

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.66
      const w = Math.max(2, Math.floor(canvas.clientWidth * scale))
      const h = Math.max(2, Math.floor(canvas.clientHeight * scale))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
    }

    const draw = (now: number) => {
      resize()
      mouse.x += (target.x - mouse.x) * 0.04
      mouse.y += (target.y - mouse.y) * 0.04
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, reduced ? 42 : (now - start) / 1000)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const frame = (now: number) => {
      if (visible) draw(now)
      if (!reduced) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const parent = canvas.parentElement
    const onMove = (e: PointerEvent) => {
      if (!parent) return
      const r = parent.getBoundingClientRect()
      target.x = (e.clientX - r.left) / r.width
      target.y = 1 - (e.clientY - r.top) / r.height
    }
    const onLeave = () => {
      target.x = 0.5
      target.y = 0.5
    }
    parent?.addEventListener('pointermove', onMove)
    parent?.addEventListener('pointerleave', onLeave)

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => (visible = e.isIntersecting)),
      { threshold: 0 },
    )
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      parent?.removeEventListener('pointermove', onMove)
      parent?.removeEventListener('pointerleave', onLeave)
      io.disconnect()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full ${className}`}
      style={{ background: style.fallback }}
    />
  )
}
