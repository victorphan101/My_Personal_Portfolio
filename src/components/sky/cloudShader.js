export const vertexShader = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

/** Layered noise clouds over a pale sky. The cursor parts the clouds, drags them along and lights their edges. */
export const fragmentShader = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec2 u_wind;
uniform float u_presence;
uniform float u_scroll;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

const mat2 TURN = mat2(1.6, 1.2, -1.2, 1.6);

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += amp * noise(p);
    p = TURN * p;
    amp *= 0.5;
  }
  return sum;
}

float clouds(vec2 p, float t) {
  vec2 warp = vec2(noise(p * 1.3 + t * 0.12), noise(p * 1.3 + 7.7 - t * 0.1));
  return fbm(p + warp * 0.7);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 aspect = vec2(u_resolution.x / u_resolution.y, 1.0);
  vec2 p = uv * aspect;
  vec2 toCursor = p - u_mouse * aspect;
  float near = exp(-dot(toCursor, toCursor) * 9.0) * u_presence;

  // Push clouds outward from the cursor, and trail them behind its movement.
  vec2 q = p - toCursor * near * 0.6 - clamp(u_wind * aspect, -1.5, 1.5) * near * 0.12;
  vec2 parallax = (u_mouse - 0.5) * u_presence;

  vec3 sky = mix(vec3(0.86, 0.94, 0.995), vec3(0.56, 0.77, 0.96), smoothstep(0.0, 1.0, uv.y));
  sky += vec3(0.10, 0.07, 0.02) * near;

  // Far layer: thin and slow.
  vec2 farP = q * vec2(1.7, 2.6) + vec2(u_time * 0.012, -u_scroll * 0.12) + parallax * 0.08 + 11.0;
  float far = smoothstep(0.42, 0.85, clouds(farP, u_time));
  vec3 color = mix(sky, vec3(0.95, 0.975, 1.0), far * 0.65);

  // Near layer: fuller, lit from the upper left and from the cursor.
  vec2 nearP = q * vec2(1.5, 2.1) + vec2(u_time * 0.028, -u_scroll * 0.3) + parallax * 0.22;
  float density = clouds(nearP, u_time);
  vec2 light = mix(vec2(-0.6, 0.8), -toCursor * 3.0, near * 0.7);
  float shade = clamp(0.5 + (density - clouds(nearP + light * 0.16, u_time)) * 2.6, 0.0, 1.0);
  float cover = smoothstep(0.43, 0.70, density) * (1.0 - near * 0.55);
  vec3 cloud = mix(vec3(0.80, 0.87, 0.94), vec3(1.0), shade);
  color = mix(color, cloud, cover * 0.95);

  // Tiny dither so the gradients don't band.
  color += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(color, 1.0);
}
`;
