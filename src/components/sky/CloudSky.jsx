import React, { useEffect, useRef } from 'react';
import { fragmentShader, vertexShader } from './cloudShader';
import './sky.css';

/** Clouds are soft, so render below screen resolution and let CSS scale the canvas up. */
const RENDER_SCALE = 0.5;
const MAX_PIXELS = 700000;

function createProgram(gl) {
  const program = gl.createProgram();
  [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/** Full-page animated sky. Without WebGL the CSS gradient behind the canvas shows instead. */
const CloudSky = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
    const program = gl && createProgram(gl);
    if (!program) {
      canvas.style.display = 'none';
      return undefined;
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name) => gl.getUniformLocation(program, name);
    const uResolution = uniform('u_resolution');
    const uTime = uniform('u_time');
    const uMouse = uniform('u_mouse');
    const uWind = uniform('u_wind');
    const uPresence = uniform('u_presence');
    const uScroll = uniform('u_scroll');

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Positions are 0–1 across the window with y pointing up, like the shader's.
    const target = { x: 0.5, y: 0.5, presence: 0 };
    const mouse = { x: 0.5, y: 0.5, presence: 0, windX: 0, windY: 0 };
    let time = 20;
    let last = 0;
    let frame = 0;

    const draw = () => {
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform2f(uWind, mouse.windX, mouse.windY);
      gl.uniform1f(uPresence, mouse.presence);
      gl.uniform1f(uScroll, window.scrollY / window.innerHeight);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      time += dt;

      const follow = 1 - Math.exp(-dt * 5);
      const settle = 1 - Math.exp(-dt * 2.5);
      const dx = (target.x - mouse.x) * follow;
      const dy = (target.y - mouse.y) * follow;
      mouse.x += dx;
      mouse.y += dy;
      // The wake left by the cursor: follows its speed, then dies down.
      if (dt > 0) {
        mouse.windX += (dx / dt - mouse.windX) * settle;
        mouse.windY += (dy / dt - mouse.windY) * settle;
      }
      mouse.presence += (target.presence - mouse.presence) * settle;

      draw();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };

    /** Animates only while the tab is visible; reduced-motion users get one still frame. */
    const sync = () => {
      stop();
      if (gl.isContextLost()) return;
      if (motionQuery.matches) {
        mouse.presence = 0;
        draw();
      } else if (!document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const { innerWidth: w, innerHeight: h } = window;
      const scale = Math.min(RENDER_SCALE * Math.min(window.devicePixelRatio || 1, 2), Math.sqrt(MAX_PIXELS / (w * h)));
      canvas.width = Math.max(1, Math.round(w * scale));
      canvas.height = Math.max(1, Math.round(h * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    };

    const onPointer = (e) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
      if (target.presence === 0 && mouse.presence < 0.05) {
        // First contact: open the sky where the cursor is instead of sweeping in from the last spot.
        mouse.x = target.x;
        mouse.y = target.y;
      }
      target.presence = 1;
    };
    const onLeave = () => {
      target.presence = 0;
    };
    const onContextLost = () => {
      stop();
      canvas.style.display = 'none';
    };

    resize();
    sync();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('pointercancel', onLeave);
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', sync);
    motionQuery.addEventListener?.('change', sync);
    canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('pointercancel', onLeave);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', sync);
      motionQuery.removeEventListener?.('change', sync);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div className="sky" aria-hidden="true">
      <canvas ref={canvasRef} className="sky__canvas" />
    </div>
  );
};

export default CloudSky;
