window.__ModuleLoader__.load({ id: 'dsh-fish-ecosystem-theme', factory: (require) => {
var module = { exports: {} };
var exports = module.exports;
const OFFICIAL_HARNESS_THEME_CSS = "\nhtml[data-dsh-harness-official-theme] {\n  --dsh-harness-official-intensity: 0.86;\n  /* The host presenter writes the resolved scheme inline, so the replica needs\n     the important flag to keep native scrollbars and form controls dark. */\n  color-scheme: dark !important;\n  background: #071323;\n}\n\nhtml[data-dsh-harness-official-theme] body {\n  position: relative;\n  isolation: isolate;\n  color: var(--dsw-alias-label-primary);\n  background: #071323 !important;\n}\n\nhtml[data-dsh-harness-official-theme] #root {\n  position: relative;\n  z-index: 10;\n  background: transparent !important;\n}\n\nhtml[data-dsh-harness-official-theme] body::before {\n  position: fixed;\n  content: '';\n  inset: 0;\n  pointer-events: none;\n}\n\nhtml[data-dsh-harness-official-theme] body::before {\n  z-index: -2;\n  background-image:\n    radial-gradient(980px 520px at 66% -4%, rgba(195, 216, 220, 0.34), transparent 60%),\n    radial-gradient(760px 460px at 18% 20%, rgba(44, 97, 156, 0.42), transparent 68%),\n    radial-gradient(640px 420px at 54% 52%, rgba(56, 104, 155, 0.22), transparent 72%),\n    radial-gradient(560px 400px at 100% 70%, rgba(219, 221, 203, 0.15), transparent 64%),\n    linear-gradient(180deg, #15375e 0%, #0d2949 42%, #071626 100%);\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-bg,\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-field,\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-fish,\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-elastic-grid {\n  position: fixed;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  /* 宿主会将 body 下非 #root 的元素设为 no-drag，且拖拽区域不受\n     pointer-events 影响。恢复初始值 none，避免全屏装饰层扣除标题栏\n     的拖拽区域；important 用于覆盖宿主包含 #root 的高优先级选择器。 */\n  -webkit-app-region: initial !important;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-bg {\n  z-index: -1;\n  overflow: hidden;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-field {\n  z-index: 0;\n  opacity: 1;\n  -webkit-mask-image: linear-gradient(rgba(0, 0, 0, 0.99) 0%, rgba(0, 0, 0, 0.91) 8.98%, transparent 100%);\n  mask-image: linear-gradient(rgba(0, 0, 0, 0.99) 0%, rgba(0, 0, 0, 0.91) 8.98%, transparent 100%);\n  transition: opacity 180ms ease;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-elastic-grid {\n  z-index: 5;\n  opacity: 1;\n  -webkit-mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.78) 58%, transparent 100%);\n  mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.78) 58%, transparent 100%);\n  transition: opacity 180ms ease;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-fish {\n  z-index: 2;\n  opacity: 1;\n  -webkit-mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.84) 64%, transparent 100%);\n  mask-image: linear-gradient(to bottom, #000 0%, rgba(0, 0, 0, 0.84) 64%, transparent 100%);\n  transition: opacity 180ms ease;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-fish[data-disabled] {\n  opacity: 0;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-elastic-grid[data-disabled] {\n  opacity: 0;\n}\n\nhtml[data-dsh-harness-official-theme][data-dsh-harness-official-pointer-disabled] .dsh-harness-official-field {\n  opacity: 0 !important;\n}\n\n\nhtml[data-dsh-harness-official-theme] [class*='frame'],\nhtml[data-dsh-harness-official-theme] [class*='centerCol'],\nhtml[data-dsh-harness-official-theme] main {\n  background-color: transparent !important;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='centerCol'] [class$='_root'] {\n  background-color: transparent !important;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='centerCol'] > *,\nhtml[data-dsh-harness-official-theme] main > * {\n  border-color: rgba(215, 233, 255, 0.065) !important;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='_markdown_'],\nhtml[data-dsh-harness-official-theme] [class*='flowItem'] {\n  text-shadow: 0 1px 4px rgba(0, 7, 20, 0.72), 0 0 12px rgba(0, 7, 20, 0.38);\n}\n\nhtml[data-dsh-harness-official-theme] [class*='viewArea'] [class*='_scroll'] {\n  background: linear-gradient(180deg, rgba(3, 13, 27, 0.28), rgba(3, 13, 27, 0.42)) !important;\n}\n\nhtml[data-dsh-harness-official-theme] ::selection {\n  color: #071323;\n  background: #d7e8ff;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='sidebarCol'] {\n  background: linear-gradient(180deg, rgba(6, 20, 39, 0.48), rgba(3, 13, 27, 0.62)) !important;\n  border-color: rgba(205, 224, 249, 0.16) !important;\n  box-shadow: inset -1px 0 rgba(255, 255, 255, 0.045), 20px 0 70px rgba(0, 11, 30, 0.18) !important;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='sidebarCol'] [class*='_root '],\nhtml[data-dsh-harness-official-theme] [class*='sidebarCol'] [class$='_root'] {\n  background-color: transparent !important;\n  background-image: none !important;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='_splitRow_'] > [class*='_divider_']:hover::after {\n  background: linear-gradient(\n    to bottom,\n    transparent,\n    rgba(121, 169, 237, 0.28) 50%,\n    transparent\n  ) center / 1px 100% no-repeat !important;\n}\n\nhtml[data-dsh-harness-official-theme] [role='dialog'] > [class$='_content'] > [class$='_header'],\nhtml[data-dsh-harness-official-theme] [class*='titlebar'],\nhtml[data-dsh-harness-official-theme] [class*='topbar'] {\n  background: rgba(9, 27, 51, 0.34) !important;\n  border-color: rgba(210, 230, 255, 0.14) !important;\n  backdrop-filter: blur(18px) saturate(120%);\n}\n\nhtml[data-dsh-harness-official-theme] [class*='detailsCol'],\nhtml[data-dsh-harness-official-theme] [class*='details'],\nhtml[data-dsh-harness-official-theme] [class*='Details'] {\n  background: linear-gradient(180deg, rgba(12, 32, 58, 0.78), rgba(5, 16, 31, 0.9)) !important;\n  border-color: rgba(203, 223, 250, 0.14) !important;\n  backdrop-filter: blur(20px) saturate(120%);\n}\n\nhtml[data-dsh-harness-official-theme] [data-composer-seat] [class*='_card'],\nhtml[data-dsh-harness-official-theme] [data-composer-seat] [class*='Card'] {\n  color: #eef6ff !important;\n  background: linear-gradient(145deg, #1f3654, #09192f) !important;\n  border-color: rgba(225, 237, 255, 0.14) !important;\n  box-shadow: 0 18px 48px rgba(0, 5, 18, 0.28), inset 0 1px rgba(255, 255, 255, 0.07) !important;\n}\n\nhtml[data-dsh-harness-official-theme] [role='dialog'],\nhtml[data-dsh-harness-official-theme] [class*='popover'],\nhtml[data-dsh-harness-official-theme] [role='menu'],\nhtml[data-dsh-harness-official-theme] [class*='dropdown'] {\n  color: #eef6ff !important;\n  background: linear-gradient(145deg, rgba(32, 55, 84, 0.78), rgba(12, 29, 51, 0.9)) !important;\n  border-color: rgba(225, 237, 255, 0.14) !important;\n  box-shadow: 0 24px 70px rgba(0, 5, 18, 0.34), inset 0 1px rgba(255, 255, 255, 0.07) !important;\n  backdrop-filter: blur(24px) saturate(128%);\n}\n\n\nhtml[data-dsh-harness-official-theme] [class*='composer'] textarea,\nhtml[data-dsh-harness-official-theme] [class*='composer'] input,\nhtml[data-dsh-harness-official-theme] textarea,\nhtml[data-dsh-harness-official-theme] input,\nhtml[data-dsh-harness-official-theme] select {\n  color: #f5f9ff !important;\n  caret-color: #d5e8ff;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='composer'] textarea,\nhtml[data-dsh-harness-official-theme] [class*='composer'] input {\n  background: transparent !important;\n  border-color: transparent !important;\n}\n\nhtml[data-dsh-harness-official-theme] textarea::placeholder,\nhtml[data-dsh-harness-official-theme] input::placeholder {\n  color: rgba(193, 208, 228, 0.72) !important;\n}\n\nhtml[data-dsh-harness-official-theme] button,\nhtml[data-dsh-harness-official-theme] [role='button'] {\n  transition: background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease, color 160ms ease;\n}\n\nhtml[data-dsh-harness-official-theme] button:hover:not(:disabled),\nhtml[data-dsh-harness-official-theme] [role='button']:hover {\n  background-color: rgba(183, 211, 247, 0.14) !important;\n  border-color: rgba(225, 239, 255, 0.26) !important;\n  box-shadow: inset 0 1px rgba(255, 255, 255, 0.08), 0 8px 24px rgba(2, 12, 32, 0.18);\n}\n\n/* The sidebar wordmark is a full-width, borderless button. Keep the shared\n   button hover treatment from painting a rectangle behind the artwork. */\nhtml[data-dsh-harness-official-theme] [class*='_logoRow'] > button[class*='_brand']:hover:not(:disabled) {\n  background: transparent !important;\n  border-color: transparent !important;\n  box-shadow: none !important;\n}\n\nhtml[data-dsh-harness-official-theme] button:active:not(:disabled),\nhtml[data-dsh-harness-official-theme] [role='button']:active {\n  transform: translateY(1px) scale(0.995);\n}\n\nhtml[data-dsh-harness-official-theme] [aria-selected='true']:not([role='tab']),\nhtml[data-dsh-harness-official-theme] [aria-current='true'] {\n  color: #f7fbff !important;\n  background: linear-gradient(135deg, rgba(97, 132, 171, 0.46), rgba(44, 79, 121, 0.42)) !important;\n}\n\nhtml[data-dsh-harness-official-theme] [role='tab'] {\n  background: transparent !important;\n  border-color: transparent !important;\n  box-shadow: none !important;\n}\n\nhtml[data-dsh-harness-official-theme] button[role='tab']:hover:not(:disabled) {\n  background: rgba(105, 154, 218, 0.08) !important;\n}\n\nhtml[data-dsh-harness-official-theme] [role='tab']:focus-visible {\n  outline-color: rgba(121, 169, 237, 0.48) !important;\n  outline-offset: 3px;\n}\n\nhtml[data-dsh-harness-official-theme] button[data-chip='1'][class*='_active_'] {\n  color: #f7fbff !important;\n  background: rgba(105, 154, 218, 0.18) !important;\n  border-color: transparent !important;\n  box-shadow: inset 0 0 0 1px rgba(164, 199, 243, 0.38) !important;\n}\n\nhtml[data-dsh-harness-official-theme] [data-composer-card] button[class$='_add'],\nhtml[data-dsh-harness-official-theme] [data-slot='settings.general.item'] button[class$='_selector'],\nhtml[data-dsh-harness-official-theme] [data-slot='settings.general.item'] button[class*='_themeCube'][aria-pressed='true'] {\n  color: #f6fbff !important;\n  background: linear-gradient(145deg, rgba(92, 119, 151, 0.74), rgba(38, 75, 120, 0.84)) !important;\n  border: 1px solid rgba(224, 238, 255, 0.28) !important;\n  box-shadow: inset 0 1px rgba(255, 255, 255, 0.14), 0 10px 28px rgba(0, 10, 31, 0.26) !important;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='home'],\nhtml[data-dsh-harness-official-theme] [class*='Home'],\nhtml[data-dsh-harness-official-theme] [class*='welcome'],\nhtml[data-dsh-harness-official-theme] [class*='Welcome'] {\n  background-color: transparent !important;\n  background-image: none !important;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='composer']::before,\nhtml[data-dsh-harness-official-theme] [class*='composer']::after {\n  opacity: 0.16 !important;\n}\n\nhtml[data-dsh-harness-official-theme] pre,\nhtml[data-dsh-harness-official-theme] .md-code-block {\n  overflow: hidden;\n  color: #eef6ff !important;\n  background: linear-gradient(145deg, rgba(32, 52, 75, 0.78), rgba(12, 29, 51, 0.88)) !important;\n  border: 1px solid rgba(224, 237, 255, 0.15) !important;\n  border-radius: 16px;\n  box-shadow: 0 22px 56px rgba(0, 6, 20, 0.32), inset 0 1px rgba(255, 255, 255, 0.07) !important;\n}\n\nhtml[data-dsh-harness-official-theme] pre code,\nhtml[data-dsh-harness-official-theme] code {\n  color: inherit !important;\n}\n\nhtml[data-dsh-harness-official-theme] [class*='_markdown_'] :not(pre) > code {\n  color: #d8eaff !important;\n  background: rgba(137, 174, 220, 0.17) !important;\n  border: 1px solid rgba(205, 225, 250, 0.12) !important;\n}\n\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-settings {\n  display: grid;\n  grid-template-columns: minmax(240px, 1fr) auto;\n  gap: 12px 20px;\n  align-items: center;\n  width: 100%;\n  min-width: 0;\n  padding: 16px 0;\n  border-top: 1px solid rgba(210, 229, 255, 0.14);\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-copy {\n  display: grid;\n  gap: 4px;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-copy strong {\n  color: #f2f8ff;\n  font-size: 14px;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-copy span,\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-range span {\n  color: rgba(195, 212, 234, 0.82);\n  font-size: 12px;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-switch {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: #e9f4ff;\n  cursor: pointer;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-switch input {\n  width: 16px;\n  height: 16px;\n  accent-color: #c6defe;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-range {\n  display: grid;\n  grid-column: 1 / -1;\n  gap: 8px;\n}\n\nhtml[data-dsh-harness-official-theme] .dsh-harness-official-range input {\n  width: min(360px, 100%);\n  accent-color: #d5e8ff;\n}\n\n@media (max-width: 640px) {\n  html[data-dsh-harness-official-theme] [role='dialog'][class$='_panel'] {\n    flex-direction: column;\n  }\n\n  html[data-dsh-harness-official-theme] [role='dialog'] [class$='_nav'] {\n    flex: 0 0 auto;\n    width: 100%;\n  }\n\n  html[data-dsh-harness-official-theme] [role='dialog'] [class$='_navTitle'] {\n    display: none;\n  }\n\n  html[data-dsh-harness-official-theme] [role='dialog'] [class$='_navList'] {\n    flex-direction: row;\n    overflow-x: auto;\n    padding: 10px 12px 8px;\n  }\n\n  html[data-dsh-harness-official-theme] [role='dialog'] [class*='_navCell'] {\n    flex: 0 0 auto;\n    width: auto;\n    min-width: 96px;\n    white-space: nowrap;\n  }\n\n  html[data-dsh-harness-official-theme] [role='dialog'] [class$='_content'] {\n    flex: 1 1 auto;\n    width: 100%;\n    min-width: 0;\n    min-height: 0;\n  }\n\n  html[data-dsh-harness-official-theme] .dsh-harness-official-settings {\n    grid-template-columns: 1fr;\n  }\n}\n\n@media (max-width: 767px), (hover: none), (pointer: coarse) {\n  html[data-dsh-harness-official-theme] .dsh-harness-official-fish,\n  html[data-dsh-harness-official-theme] .dsh-harness-official-elastic-grid {\n    display: none;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  html[data-dsh-harness-official-theme] .dsh-harness-official-field,\n  html[data-dsh-harness-official-theme] .dsh-harness-official-fish,\n  html[data-dsh-harness-official-theme] .dsh-harness-official-elastic-grid,\n  html[data-dsh-harness-official-theme] button,\n  html[data-dsh-harness-official-theme] [role='button'] {\n    transition: none;\n  }\n}\n";
const freezeColors = (colors) => Object.freeze([...colors])

/**
 * Parameters measured from the current DeepSeek Harness homepage fluid layer.
 * Keeping them together makes visual tuning explicit and prevents shader magic
 * numbers from drifting away from the interaction model.
 */
const OFFICIAL_FLUID_PROFILE = Object.freeze({
  frameInterval: 1000 / 30,
  flowScale: 0.25,
  maxPixelRatio: 1.5,
  mouseRadius: 0.09,
  mouseStrength: 1.8,
  mouseSmoothing: 0.1,
  mouseVelocity: 0.2,
  interactionSmoothing: 0.16,
  decay: 0.925,
  distortBoost: 2.2,
  swirlBoost: 0.8,
  glowIntensity: 0.13,
  glowColors: freezeColors(['#fff7d1', '#538dca', '#2d448b']),
  speed: 0.28,
  scale: 1.77,
  offsetX: -1.24,
  offsetY: -0.48,
  grain: 0.005,
  colors: freezeColors(['#000000', '#1a3870', '#204a7e', '#eed8aa', '#000000']),
  lightX: 0.89,
  lightY: 0.46,
  lightCore: 0.14,
  lightHalo: 0.2,
  lightFollow: 0.63,
  vignette: 0.38,
  bloomThreshold: 0.61,
  bloomRange: 0.18,
  bloomStrength: 0.4,
})

const FLUID_VERTEX_SHADER = `#version 300 es
precision highp float;
out vec2 v_uv;

void main() {
  vec2 positions[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
  vec2 position = positions[gl_VertexID];
  v_uv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`

const FLOW_FRAGMENT_SHADER = `#version 300 es
precision highp float;
const int EMITTER_COUNT = 3;
uniform sampler2D u_previous;
uniform vec2 u_emitters[EMITTER_COUNT];
uniform vec2 u_velocities[EMITTER_COUNT];
uniform float u_radii[EMITTER_COUNT];
uniform float u_strengths[EMITTER_COUNT];
uniform float u_decay;
in vec2 v_uv;
out vec4 out_color;

void main() {
  vec4 previous = texture(u_previous, v_uv);
  previous.r *= u_decay;
  previous.gb = mix(vec2(0.5), previous.gb, u_decay);

  for (int emitterIndex = 0; emitterIndex < EMITTER_COUNT; emitterIndex += 1) {
    float radius = u_radii[emitterIndex];
    float strength = u_strengths[emitterIndex];
    float distanceToEmitter = distance(v_uv, u_emitters[emitterIndex]);
    float influence = exp(
      -distanceToEmitter * distanceToEmitter / max(0.0001, radius * radius * 0.5)
    );
    influence = max(0.0, influence - 0.01);

    float speed = length(u_velocities[emitterIndex]);
    float presenceStrength = strength * 0.3;
    float velocityBonus = min(speed * 3.0, 0.7) * strength;
    float totalStrength = presenceStrength + velocityBonus;

    previous.r = max(previous.r, influence * totalStrength);
    float directionBlend = influence * min(totalStrength, 0.4) * 0.3;
    previous.g = mix(
      previous.g,
      clamp(u_velocities[emitterIndex].x * 2.0 + 0.5, 0.0, 1.0),
      directionBlend
    );
    previous.b = mix(
      previous.b,
      clamp(u_velocities[emitterIndex].y * 2.0 + 0.5, 0.0, 1.0),
      directionBlend
    );
  }
  out_color = previous;
}`

const FLUID_FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform sampler2D u_flow;
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_scale;
uniform vec2 u_offset;
uniform float u_grain;
uniform float u_distortBoost;
uniform float u_swirlBoost;
uniform float u_glowIntensity;
uniform vec3 u_glowColor1;
uniform vec3 u_glowColor2;
uniform vec3 u_glowColor3;
uniform vec3 u_color1;
uniform vec3 u_color2;
uniform vec3 u_color3;
uniform vec3 u_color4;
uniform vec3 u_color5;
uniform vec2 u_lightPos;
uniform float u_lightCore;
uniform float u_lightHalo;
uniform float u_vignette;
uniform float u_bloomThreshold;
uniform float u_bloomRange;
uniform float u_bloomStrength;
uniform float u_intensity;
in vec2 v_uv;
out vec4 out_color;

vec3 mod289(vec3 value) {
  return value - floor(value * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 value) {
  return value - floor(value * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 value) {
  return mod289(((value * 34.0) + 1.0) * value);
}

vec4 taylorInvSqrt(vec4 value) {
  return 1.79284291400159 - 0.85373472095314 * value;
}

float simplexNoise(vec3 value) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 cell = floor(value + dot(value, C.yyy));
  vec3 x0 = value - cell + dot(cell, C.xxx);
  vec3 stepMask = step(x0.yzx, x0.xyz);
  vec3 inverseMask = 1.0 - stepMask;
  vec3 i1 = min(stepMask.xyz, inverseMask.zxy);
  vec3 i2 = max(stepMask.xyz, inverseMask.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  cell = mod289(cell);
  vec4 permutation = permute(
    permute(
      permute(cell.z + vec4(0.0, i1.z, i2.z, 1.0))
      + cell.y + vec4(0.0, i1.y, i2.y, 1.0)
    ) + cell.x + vec4(0.0, i1.x, i2.x, 1.0)
  );
  float scale = 0.142857142857;
  vec3 ns = scale * D.wyz - D.xzx;
  vec4 j = permutation - 49.0 * floor(permutation * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 normalization = taylorInvSqrt(vec4(
    dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)
  ));
  p0 *= normalization.x;
  p1 *= normalization.y;
  p2 *= normalization.z;
  p3 *= normalization.w;
  vec4 falloff = max(0.6 - vec4(
    dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)
  ), 0.0);
  falloff *= falloff;
  return 42.0 * dot(falloff * falloff, vec4(
    dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)
  ));
}

float hash21(vec2 point) {
  vec3 value = fract(vec3(point.xyx) * 0.1031);
  value += dot(value, value.yzx + 33.33);
  return fract((value.x + value.y) * value.z);
}

float fbm(vec3 point) {
  float value = 0.0;
  float amplitude = 0.6;
  vec3 shift = vec3(100.0);
  for (int octave = 0; octave < 1; octave += 1) {
    value += amplitude * simplexNoise(point);
    point = point * 2.0 + shift;
    amplitude *= 0.4;
  }
  return value;
}

float fluidNoise(vec2 uv, float time) {
  float n1 = fbm(vec3(uv * 0.6, time * 0.06));
  float n2 = fbm(vec3(uv * 0.6 + 5.2, time * 0.06 + 1.3));
  vec2 firstWarp = vec2(n1, n2) * 0.6;
  float n3 = fbm(vec3((uv + firstWarp) * 0.7 + 1.7, time * 0.05 + 3.1));
  float n4 = fbm(vec3((uv + firstWarp) * 0.7 + 9.2, time * 0.05 + 5.7));
  vec2 secondWarp = vec2(n3, n4) * 0.5;
  return fbm(vec3((uv + firstWarp + secondWarp) * 0.5, time * 0.04));
}

vec2 curlish(vec2 uv, float time) {
  float epsilon = 0.02;
  float center = simplexNoise(vec3(uv * 0.8, time));
  float dx = simplexNoise(vec3((uv + vec2(epsilon, 0.0)) * 0.8, time));
  float dy = simplexNoise(vec3((uv + vec2(0.0, epsilon)) * 0.8, time));
  return vec2(-(dy - center) / epsilon, (dx - center) / epsilon) * 0.003;
}

void main() {
  float aspect = u_resolution.x / max(1.0, u_resolution.y);
  vec2 uv = v_uv;
  vec2 suv = vec2(uv.x * aspect, uv.y) * u_scale + u_offset;
  vec4 flow = texture(u_flow, uv);
  float influence = flow.r;
  vec2 flowDir = (flow.gb - 0.5) * 2.0;

  suv += flowDir * influence * u_distortBoost * 0.8;
  float swirlAngle = influence * u_swirlBoost * 2.5;
  float cosine = cos(swirlAngle);
  float sine = sin(swirlAngle);
  vec2 anchor = vec2(uv.x * aspect, uv.y) * u_scale;
  vec2 delta = suv - anchor;
  suv += (mat2(cosine, sine, -sine, cosine) * delta - delta) * influence;

  vec2 curl = curlish(suv, u_time * 0.04);
  vec2 distortedUv = suv + curl * 12.0;
  float fluid = fluidNoise(distortedUv, u_time);
  float swirl = simplexNoise(vec3(distortedUv * 0.8 + fluid * 1.5, u_time * 0.035)) * 0.5 + 0.5;
  float noiseValue = fluid * 0.5 + 0.5;

  vec3 color = mix(u_color1, u_color2, smoothstep(0.2, 0.5, noiseValue));
  color = mix(color, u_color3, smoothstep(0.35, 0.65, noiseValue + swirl * 0.25));
  color = mix(color, u_color4, smoothstep(0.6, 0.85, swirl) * 0.55);
  color = mix(color, u_color5, smoothstep(0.5, 0.8, noiseValue * swirl) * 0.35);

  float glow = smoothstep(0.0, 0.8, influence);
  float glowNoise = simplexNoise(vec3(distortedUv * 1.5, u_time * 0.08)) * 0.5 + 0.5;
  float glowDistance = smoothstep(0.0, 1.0, influence);
  vec3 glowMix = mix(u_glowColor3, u_glowColor2, glowDistance);
  glowMix = mix(glowMix, u_glowColor1, glowDistance * glowNoise);
  color = mix(color, glowMix, glow * u_glowIntensity * u_intensity);

  if (u_grain > 0.0) {
    vec2 flowOffset = (distortedUv - suv) * u_resolution.y;
    vec2 grainCell = floor((gl_FragCoord.xy + flowOffset) / 5.0);
    color += (hash21(grainCell) * 2.0 - 1.0) * u_grain;
  }

  float luminance = dot(color, vec3(0.299, 0.587, 0.114));
  float bloom = smoothstep(
    u_bloomThreshold - u_bloomRange,
    u_bloomThreshold + u_bloomRange,
    luminance
  );
  color += (color * 0.85 + vec3(0.15, 0.145, 0.13))
    * bloom * u_bloomStrength * mix(0.72, 1.0, u_intensity);

  float lightDistance = length((uv - u_lightPos) * vec2(aspect, 1.0));
  float lightCore = exp(-lightDistance * lightDistance * 4.5);
  float lightHalo = exp(-lightDistance * 1.8);
  color += vec3(1.0, 0.97, 0.9) * lightCore * u_lightCore * u_intensity;
  color += vec3(0.72, 0.8, 1.0) * lightHalo * u_lightHalo * u_intensity;

  float vignette = 1.0 - smoothstep(0.35, 0.75, length(uv - 0.5));
  color = mix(color * (1.0 - u_vignette), color, vignette);
  out_color = vec4(color, 1.0);
}`

const LEVEL_BASE_THRESHOLD = 36
const LEVEL_STEP = 20

function fishLevelForLength(length) {
  if (!(length >= LEVEL_BASE_THRESHOLD)) return 1
  return 2 + Math.floor((length - LEVEL_BASE_THRESHOLD) / LEVEL_STEP)
}

const freezeFishSpec = (spec) => Object.freeze({ ...spec })

const OFFICIAL_FISH_PROFILE = Object.freeze({
  frameInterval: 1000 / 30,
  maxPixelRatio: 2,
  minWidth: 768,
  resizeDelay: 150,
  boundaryPadding: 12,
  boundaryLookAhead: 72,
  boundaryWeight: 2.8,
  mouseAvoidRadius: 150,
  mouseAvoidWeight: 2.4,
  maxTurnRate: 1.9,
  wanderAngle: Math.PI * 0.55,
  wanderMinSeconds: 1.4,
  wanderMaxSeconds: 3.4,
  tailFrequency: 2.2,
  fluidRadius: 0.065,
  fluidStrength: 0.55,

  levels: Object.freeze({
    baseThreshold: LEVEL_BASE_THRESHOLD,
    step: LEVEL_STEP,
    maxLength: Infinity,
  }),

  growth: Object.freeze({
    perShrimp: 2.0,
    fromPreyFactor: 0.25,
    minFromPrey: 2,
    perCorpseBite: 1,
  }),

  starvation: Object.freeze({
    seconds: 60,
  }),

  schooling: Object.freeze({
    separationRadius: 38,
    separationWeight: 1,
    personalSpaceFactor: 0.72,
    separationStrength: 8,
    alignmentWeight: 1.2,
    cohesionWeight: 0.9,
    pairAlignmentWeight: 1.35,
    pairCohesionWeight: 1,
    horizontalBias: 0.4,
    fleeRadius: 220,
    fleeWeight: 4.6,
    panicSeconds: 2.2,
    panicSpeedBoost: 1.5,
    startleSeconds: 0.6,
    startleSpeedBoost: 2.0,
    fleeTurnBoost: 1.7,
    pointerScareRadius: 260,
    pointerFleeRadius: 170,
    pointerFleeWeight: 8,
    pointerEscapeWeight: 4,
    pointerPanicSeconds: 1.8,
    panicCohesionScale: 0.25,
  }),

  speed: Object.freeze({
    levelGain: 0.15,
  }),

  hunting: Object.freeze({
    huntRadius: 340,
    sprintRadius: 280,
    sprintSpeed: 2.0,
    sprintAcceleration: 6,
    sprintStaminaSeconds: 1.15,
    sprintRecoverySeconds: 2.2,
    satietySeconds: 25,
    biteRadius: 15,
    biteLengthFactor: 0.16,
    mouthLengthFactor: 0.42,
    chaseDesire: 3.4,
  }),

  feeding: Object.freeze({
    foodWeight: 1.8,
    rushSpeed: 1.45,
    shrimpDetectRadius: 150,
    shrimpEatLengthFactor: 0.3,
    corpseDetectRadius: 900,
    corpseBiteRadiusFactor: 0.35,
    corpseBiteCooldown: 0.6,
  }),

  corpse: Object.freeze({
    decaySeconds: 60,
    emergencyDecaySeconds: 30,
    maxCount: 6,
    biomassMin: 6,
    biomassFactor: 0.16,
  }),

  shrimp: Object.freeze({
    count: 7,
    length: 14,
    speed: 9,
    minCount: 6,
    maxCount: 10,
    emergencyInterval: Object.freeze([1, 2]),
    normalInterval: Object.freeze([2, 4]),
    margin: 16,
    palette: Object.freeze({
      body: '#e2bd94',
      shell: '#f6e2c4',
      detail: '#4a321c',
      eye: '#1a1008',
    }),
  }),

  population: Object.freeze({
    l1Min: 6,
    l1Max: 10,
    l1EmergencyInterval: Object.freeze([0.8, 1.5]),
    l1NormalInterval: Object.freeze([1.5, 3]),
    totalFishCap: 28,
    spawnProtectionSeconds: 2,
    fadeSeconds: 0.8,
    spawnEdgeCandidates: 2,
    l1MinLength: 26,
    l1MaxLength: 35,
    l1MinSpeed: 35,
    l1MaxSpeed: 42,
    l1TailMin: 2.85,
    l1TailMax: 3.35,
    l1SwimMin: 0.082,
    l1SwimMax: 0.096,
    l1TurnRate: 2.5,
  }),

  carrying: Object.freeze({
    comfort: 8,
    release: 6,
    emergency: 12,
    recover: 9,
    pressureFactor: 1.5,
    emergencyFactor: 2.0,
  }),

  effects: Object.freeze({
    biteSeconds: 0.55,
    deathSeconds: 0.9,
    maxBites: 8,
  }),

  performance: Object.freeze({
    sampleCount: 60,
    minSamples: 3,
    degradeAvgMs: 14,
    degradeP95Ms: 24,
    recoverAvgMs: 8,
    degradeHoldSeconds: 2,
    recoverHoldSeconds: 10,
    cooldownSeconds: 2,
    qualityLevels: Object.freeze([
      Object.freeze({ fps: 30, maxPixelRatio: 2, simplified: false }),
      Object.freeze({ fps: 24, maxPixelRatio: 1.5, simplified: false }),
      Object.freeze({ fps: 20, maxPixelRatio: 1, simplified: false }),
      Object.freeze({ fps: 20, maxPixelRatio: 1, simplified: true }),
    ]),
  }),

  fish: Object.freeze([
    freezeFishSpec({
      id: 'predator',
      group: 'solitary',
      length: 68,
      speed: 50,
      maxTurnRate: 2.35,
      tailFrequency: 1.7,
      swimAmplitude: 0.045,
      variant: 0,
      initialX: 0.62,
      initialY: 0.32,
      initialHeading: 2.6,
    }),

    freezeFishSpec({ id: 'school-1', group: 'school', length: 30, speed: 38, maxTurnRate: 2.5, tailFrequency: 3.0, swimAmplitude: 0.088, variant: 0, initialX: 0.30, initialY: 0.50, initialHeading: 0.2 }),
    freezeFishSpec({ id: 'school-2', group: 'school', length: 28, speed: 41, maxTurnRate: 2.5, tailFrequency: 3.25, swimAmplitude: 0.094, variant: 1, initialX: 0.34, initialY: 0.44, initialHeading: 0.8 }),
    freezeFishSpec({ id: 'school-3', group: 'school', length: 33, speed: 36, maxTurnRate: 2.5, tailFrequency: 2.9, swimAmplitude: 0.084, variant: 0, initialX: 0.27, initialY: 0.57, initialHeading: -0.4 }),
    freezeFishSpec({ id: 'school-4', group: 'school', length: 27, speed: 42, maxTurnRate: 2.5, tailFrequency: 3.35, swimAmplitude: 0.096, variant: 1, initialX: 0.37, initialY: 0.55, initialHeading: 1.2 }),
    freezeFishSpec({ id: 'school-5', group: 'school', length: 35, speed: 35, maxTurnRate: 2.5, tailFrequency: 2.85, swimAmplitude: 0.082, variant: 0, initialX: 0.24, initialY: 0.43, initialHeading: -0.8 }),
    freezeFishSpec({ id: 'school-6', group: 'school', length: 29, speed: 40, maxTurnRate: 2.5, tailFrequency: 3.15, swimAmplitude: 0.09, variant: 1, initialX: 0.32, initialY: 0.63, initialHeading: 0.5 }),
    freezeFishSpec({ id: 'school-7', group: 'school', length: 32, speed: 37, maxTurnRate: 2.5, tailFrequency: 3.05, swimAmplitude: 0.086, variant: 0, initialX: 0.29, initialY: 0.36, initialHeading: -0.2 }),
    freezeFishSpec({ id: 'school-8', group: 'school', length: 26, speed: 40, maxTurnRate: 2.5, tailFrequency: 3.2, swimAmplitude: 0.092, variant: 1, initialX: 0.35, initialY: 0.60, initialHeading: 1.0 }),
    freezeFishSpec({ id: 'school-9', group: 'school', length: 34, speed: 35, maxTurnRate: 2.5, tailFrequency: 2.95, swimAmplitude: 0.084, variant: 0, initialX: 0.39, initialY: 0.48, initialHeading: 0.4 }),

    freezeFishSpec({ id: 'pair-1', group: 'pair', length: 44, speed: 34, maxTurnRate: 2.05, tailFrequency: 2.3, swimAmplitude: 0.07, variant: 1, initialX: 0.72, initialY: 0.64, initialHeading: 2.9 }),
    freezeFishSpec({ id: 'pair-2', group: 'pair', length: 39, speed: 36, maxTurnRate: 2.05, tailFrequency: 2.4, swimAmplitude: 0.072, variant: 1, initialX: 0.77, initialY: 0.70, initialHeading: 3.2 }),
  ]),
})

/* Level-driven fish skins: "Deep-sea luminous spirits".
   Appearance is chosen by level only (plus an optional colour variant);
   numeric behaviour never reads from this module. */

const SKIN_DEFINITIONS = [
  {
    name: '星点灯鱼',
    top: 0.158,
    bot: 0.168,
    ped: 0.04,
    eyeR: 0.06,
    eyeY: 0.3,
    tail: 'fan',
    dorsal: 'tiny',
    anal: 'tiny',
    pectoral: 'leaf',
    pelvic: 'tiny',
    pattern: 'neon',
    whiskers: 0,
    crest: false,
    aura: 0.18,
    halo: false,
    haloRings: 0,
    starCount: 5,
    palette: {
      back: '#082238', upper: '#0f4a72', flank: '#248fbc', sheen: '#8fe8ff', belly: '#e9fbff',
      fin: '#4fc7ea', finEdge: '#b9f5ff', rim: '#e2fbff', detail: '#04131f', iris: '#8ff3ff',
      accent: '#9bf7ff', glow: '#6fe6ff',
    },
    variant: {
      back: '#3b1a12', upper: '#7c3b2c', flank: '#e08a5c', sheen: '#ffd7c2', belly: '#fff1e6',
      fin: '#f0a27a', finEdge: '#ffe0c8', rim: '#fff0e6', detail: '#2a0f09', iris: '#ffe0b8',
      accent: '#ffb27a', glow: '#ffb98a',
    },
  },
  {
    name: '流线银梭',
    top: 0.118,
    bot: 0.108,
    ped: 0.03,
    eyeR: 0.048,
    eyeY: 0.26,
    tail: 'crescent',
    dorsal: 'swept',
    anal: 'swept',
    pectoral: 'slim',
    pelvic: 'slim',
    pattern: 'iridescent',
    whiskers: 0,
    crest: false,
    aura: 0.16,
    halo: false,
    haloRings: 0,
    starCount: 4,
    palette: {
      back: '#142a55', upper: '#33528f', flank: '#8aa8dd', sheen: '#eef4ff', belly: '#ffffff',
      fin: '#8ea8e2', finEdge: '#e3edff', rim: '#f8fbff', detail: '#0c1830', iris: '#d8e3ff',
      accent: '#ff9ed8', glow: '#b9cfff',
    },
    variant: {
      back: '#3e2d12', upper: '#8a6a2c', flank: '#e3c47a', sheen: '#fff6dd', belly: '#fffaf0',
      fin: '#c8a458', finEdge: '#ffedbc', rim: '#fff7e6', detail: '#2e1f08', iris: '#ffeab0',
      accent: '#ffe3a1', glow: '#ffe1a8',
    },
  },
  {
    name: '赤金鲈',
    top: 0.166,
    bot: 0.176,
    ped: 0.038,
    eyeR: 0.048,
    eyeY: 0.28,
    tail: 'broad',
    dorsal: 'spiny',
    anal: 'spinySmall',
    pectoral: 'leaf',
    pelvic: 'leaf',
    pattern: 'bars',
    whiskers: 0,
    crest: false,
    aura: 0.14,
    halo: false,
    haloRings: 0,
    starCount: 0,
    palette: {
      back: '#40190e', upper: '#92451d', flank: '#e08a45', sheen: '#ffd291', belly: '#fff1d8',
      fin: '#bf5c29', finEdge: '#ffd58f', rim: '#ffe9c4', detail: '#240c05', iris: '#ffd479',
      accent: '#ffbe58', glow: '#ffb46b', bar: '#591a0c',
    },
    variant: {
      back: '#0f2b2a', upper: '#1f5a52', flank: '#3f9c8c', sheen: '#b8f0dd', belly: '#f0fff9',
      fin: '#2c8a7c', finEdge: '#a8f0dc', rim: '#e8fff8', detail: '#071a18', iris: '#ffe08a',
      accent: '#ffd27a', glow: '#7be8d0', bar: '#16332f',
    },
  },
  {
    name: '翡翠龙鱼',
    top: 0.1,
    bot: 0.104,
    ped: 0.028,
    eyeR: 0.045,
    eyeY: 0.24,
    tail: 'veil',
    dorsal: 'ribbon',
    anal: 'ribbon',
    pectoral: 'wing',
    pelvic: 'filament',
    pattern: 'scales',
    whiskers: 2,
    crest: false,
    aura: 0.3,
    halo: false,
    haloRings: 0,
    starCount: 0,
    palette: {
      back: '#052c27', upper: '#0e5c50', flank: '#2aa889', sheen: '#c9fff1', belly: '#f2fffb',
      fin: '#2a9c86', finEdge: '#a4ffe4', rim: '#ecfff9', detail: '#031b18', iris: '#ffd77a',
      accent: '#ffd166', glow: '#8affdf',
    },
    variant: {
      back: '#1a2c44', upper: '#3a6288', flank: '#9cc4e0', sheen: '#f0fbff', belly: '#ffffff',
      fin: '#6fa8cc', finEdge: '#e0f6ff', rim: '#f6fdff', detail: '#0c1c2c', iris: '#ffd77a',
      accent: '#ffe0a0', glow: '#bfeaff',
    },
  },
  {
    name: '紫渊鲲',
    top: 0.132,
    bot: 0.128,
    ped: 0.03,
    eyeR: 0.047,
    eyeY: 0.25,
    tail: 'doubleVeil',
    dorsal: 'sail',
    anal: 'sail',
    pectoral: 'wing',
    pelvic: 'filament',
    pattern: 'stars',
    whiskers: 2,
    crest: true,
    aura: 0.46,
    halo: false,
    haloRings: 0,
    starCount: 12,
    palette: {
      back: '#100b32', upper: '#2f2377', flank: '#6a50cf', sheen: '#e6d8ff', belly: '#f7f0ff',
      fin: '#8163ea', finEdge: '#ffd9f2', rim: '#f8eeff', detail: '#07041a', iris: '#ffd56a',
      accent: '#ffd56a', glow: '#b38cff',
    },
    variant: {
      back: '#331018', upper: '#7a2638', flank: '#d1607a', sheen: '#ffd7dc', belly: '#fff5f2',
      fin: '#c95a78', finEdge: '#ffe2b8', rim: '#fff0e8', detail: '#1f0710', iris: '#ffd56a',
      accent: '#ffd08a', glow: '#ff9ab8',
    },
  },
  {
    name: '太虚鲲',
    top: 0.136,
    bot: 0.132,
    ped: 0.03,
    eyeR: 0.049,
    eyeY: 0.25,
    tail: 'doubleVeil',
    dorsal: 'sail',
    anal: 'sail',
    pectoral: 'wing',
    pelvic: 'filament',
    pattern: 'stars',
    whiskers: 2,
    crest: true,
    aura: 0.62,
    halo: true,
    haloRings: 2,
    starCount: 12,
    palette: {
      back: '#130a34', upper: '#3b2488', flank: '#8a63e6', sheen: '#f6e9ff', belly: '#fff8ff',
      fin: '#b183ff', finEdge: '#ffe1a6', rim: '#fff3d6', detail: '#080316', iris: '#ffe08a',
      accent: '#ffd98a', glow: '#e3b8ff',
    },
    variant: {
      back: '#1c0a3e', upper: '#5b2a9c', flank: '#b06be6', sheen: '#ffe9ff', belly: '#fff7ff',
      fin: '#d98aff', finEdge: '#ffd9b8', rim: '#ffeedd', detail: '#0d0420', iris: '#ffe08a',
      accent: '#ffd9a0', glow: '#f0b0ff',
    },
  },
]

function buildResolved(definition) {
  const main = Object.freeze({ ...definition.palette })
  const alt = Object.freeze({ ...definition.palette, ...definition.variant })
  const base = {
    name: definition.name,
    top: definition.top,
    bot: definition.bot,
    ped: definition.ped,
    eyeR: definition.eyeR,
    eyeY: definition.eyeY,
    tail: definition.tail,
    dorsal: definition.dorsal,
    anal: definition.anal,
    pectoral: definition.pectoral,
    pelvic: definition.pelvic,
    pattern: definition.pattern,
    whiskers: definition.whiskers,
    crest: definition.crest,
    aura: definition.aura,
    halo: definition.halo,
    haloRings: definition.haloRings,
    starCount: definition.starCount,
  }
  return Object.freeze([
    Object.freeze({ ...base, variant: 0, palette: main }),
    Object.freeze({ ...base, variant: 1, palette: alt }),
  ])
}

const FISH_SKINS = Object.freeze(SKIN_DEFINITIONS.map(buildResolved))

/** Returns the frozen skin for a level (1..), variant 0 = main, 1 = colour variant. */
function skinForLevel(level, variant = 0) {
  const numeric = Number.isFinite(level) ? Math.floor(level) : 1
  const index = Math.max(0, Math.min(FISH_SKINS.length - 1, numeric - 1))
  return FISH_SKINS[index][variant === 1 ? 1 : 0]
}

/** Extra aura / star budget for levels beyond 6. Never mutates the frozen skin. */
function mythicTuning(level, skin) {
  const tier = Number.isFinite(level) ? Math.max(0, Math.floor(level) - 6) : 0
  return {
    tier,
    aura: Math.min(1, skin.aura + tier * 0.15),
    starCount: Math.min(24, skin.starCount + tier * 2),
    haloRings: skin.halo ? Math.min(2, skin.haloRings) : 0,
  }
}

const OFFICIAL_ELASTIC_GRID_PROFILE = Object.freeze({
  spacing: 90,
  lineWidth: 0.5,
  lineOpacity: 0.08,
  pointOpacity: 0.08,
  pointRadius: 1,
  activePointOpacity: 0.28,
  activePointRadius: 2.2,
  pointerRadius: 140,
  repulsion: 2.8,
  fishRadius: 90,
  fishRepulsion: 1.4,
  spring: 0.05,
  damping: 0.85,
  maxDisplacement: 38,
  sleepVelocity: 0.01,
  sleepMovement: 0.01,
  sleepFrames: 4,
  frameInterval: 1000 / 30,
  maxPixelRatio: 2,
  resizeDelay: 150,
  minWidth: 768,
})


const OFFICIAL_INTERACTION_SOURCE_COUNT = 3

function clampInteraction(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function makeSource(id, kind, fluidRadius, fluidStrength, gridRadius, gridStrength) {
  return {
    id,
    kind,
    x: 0.5,
    y: 0.5,
    vx: 0,
    vy: 0,
    active: false,
    fluidRadius,
    fluidStrength,
    gridRadius,
    gridStrength,
  }
}

/**
 * Owns the single browser pointer lifecycle shared by every decorative layer.
 * Sources use top-left normalized viewport coordinates and stable object slots.
 */
function createOfficialInteractionSources(reducedMotion) {
  const sources = [
    makeSource(
      'pointer',
      'pointer',
      OFFICIAL_FLUID_PROFILE.mouseRadius,
      OFFICIAL_FLUID_PROFILE.mouseStrength,
      OFFICIAL_ELASTIC_GRID_PROFILE.pointerRadius,
      OFFICIAL_ELASTIC_GRID_PROFILE.repulsion,
    ),
    makeSource(
      'fish-predator',
      'fish',
      OFFICIAL_FISH_PROFILE.fluidRadius,
      OFFICIAL_FLUID_PROFILE.mouseStrength * OFFICIAL_FISH_PROFILE.fluidStrength,
      OFFICIAL_ELASTIC_GRID_PROFILE.fishRadius,
      OFFICIAL_ELASTIC_GRID_PROFILE.fishRepulsion,
    ),
    makeSource(
      'fish-school',
      'fish',
      OFFICIAL_FISH_PROFILE.fluidRadius,
      OFFICIAL_FLUID_PROFILE.mouseStrength * OFFICIAL_FISH_PROFILE.fluidStrength,
      OFFICIAL_ELASTIC_GRID_PROFILE.fishRadius,
      OFFICIAL_ELASTIC_GRID_PROFILE.fishRepulsion,
    ),
  ]
  const listeners = new Set()
  const finePointerQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)')
  let destroyed = false

  const notify = () => {
    if (destroyed) return
    for (const listener of listeners) listener(sources)
  }
  const canTrackPointer = () => !reducedMotion && finePointerQuery?.matches !== false
  const setPointer = (event) => {
    const pointer = sources[0]
    pointer.x = clampInteraction(event.clientX / Math.max(1, window.innerWidth))
    pointer.y = clampInteraction(event.clientY / Math.max(1, window.innerHeight))
    pointer.active = canTrackPointer()
    notify()
  }
  const stopPointer = () => {
    const pointer = sources[0]
    if (!pointer.active) return
    pointer.active = false
    notify()
  }
  const onVisibilityChange = () => {
    if (document.visibilityState !== 'visible') stopPointer()
  }
  const onPointerCapabilityChange = () => {
    if (!canTrackPointer()) stopPointer()
  }

  window.addEventListener('pointermove', setPointer, { passive: true })
  window.addEventListener('pointerdown', setPointer, { passive: true })
  window.addEventListener('pointerleave', stopPointer, { passive: true })
  window.addEventListener('pointercancel', stopPointer, { passive: true })
  window.addEventListener('blur', stopPointer, { passive: true })
  document.documentElement.addEventListener('pointerleave', stopPointer, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange, { passive: true })
  finePointerQuery?.addEventListener?.('change', onPointerCapabilityChange)

  return {
    getSources: () => sources,
    getActiveCount: () => {
      let count = 0
      for (const source of sources) count += source.active ? 1 : 0
      return count
    },
    updateFishSource: (index, fish, width, height) => {
      const source = sources[index + 1]
      if (source === undefined) return
      source.x = clampInteraction(fish.x / Math.max(1, width))
      source.y = clampInteraction(fish.y / Math.max(1, height))
      source.vx = fish.vx / Math.max(1, width)
      source.vy = fish.vy / Math.max(1, height)
      source.active = fish.active === true
    },
    commitFishSources: notify,
    clearFishSources: () => {
      let changed = false
      for (let index = 1; index < sources.length; index += 1) {
        changed ||= sources[index].active
        sources[index].active = false
        sources[index].vx = 0
        sources[index].vy = 0
      }
      if (changed) notify()
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    destroy: () => {
      destroyed = true
      window.removeEventListener('pointermove', setPointer)
      window.removeEventListener('pointerdown', setPointer)
      window.removeEventListener('pointerleave', stopPointer)
      window.removeEventListener('pointercancel', stopPointer)
      window.removeEventListener('blur', stopPointer)
      document.documentElement.removeEventListener('pointerleave', stopPointer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      finePointerQuery?.removeEventListener?.('change', onPointerCapabilityChange)
      listeners.clear()
    },
  }
}


const TARGET_FRAME_INTERVAL = 1000 / 30
const MIN_INTERACTION_WEIGHT = 0.0005

function clampFluid(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function hexToRgb(hex) {
  const value = hex.replace('#', '')
  return [0, 2, 4].map((offset) => Number.parseInt(value.slice(offset, offset + 2), 16) / 255)
}

/**
 * Advances the pointer state using the same two-stage smoothing as the Harness
 * homepage. The controlled mutation avoids per-frame allocations.
 */
function advancePointerMotion(motion, target, profile = OFFICIAL_FLUID_PROFILE) {
  motion.x += (target.x - motion.x) * profile.mouseSmoothing
  motion.y += (target.y - motion.y) * profile.mouseSmoothing
  motion.vx += ((target.x - motion.x) * 0.5 - motion.vx) * profile.mouseVelocity
  motion.vy += ((target.y - motion.y) * 0.5 - motion.vy) * profile.mouseVelocity
  const interactionTarget = target.inside ? 1 : 0
  motion.interaction += (interactionTarget - motion.interaction) * profile.interactionSmoothing
  if (!target.inside && motion.interaction < MIN_INTERACTION_WEIGHT) motion.interaction = 0
  return motion
}

function createShader(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || 'Unknown shader compile error'
    gl.deleteShader(shader)
    throw new Error(message)
  }
  return shader
}

function createProgram(gl, fragmentSource) {
  const vertex = createShader(gl, gl.VERTEX_SHADER, FLUID_VERTEX_SHADER)
  const fragment = createShader(gl, gl.FRAGMENT_SHADER, fragmentSource)
  const program = gl.createProgram()
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) || 'Unknown program link error'
    gl.deleteProgram(program)
    throw new Error(message)
  }
  return program
}

function getUniforms(gl, program, names) {
  return Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)]))
}

function createFlowTarget(gl, width, height) {
  const texture = gl.createTexture()
  const framebuffer = gl.createFramebuffer()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null)
  gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
    gl.deleteFramebuffer(framebuffer)
    gl.deleteTexture(texture)
    throw new Error('Unable to allocate the Harness fluid flow map')
  }
  gl.clearColor(0, 0.5, 0.5, 1)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  return { texture, framebuffer }
}

function createWebGLRenderer(
  canvas,
  profile = OFFICIAL_FLUID_PROFILE,
) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
    powerPreference: 'low-power',
  })
  if (gl === null) return null

  const flowProgram = createProgram(gl, FLOW_FRAGMENT_SHADER)
  const fluidProgram = createProgram(gl, FLUID_FRAGMENT_SHADER)
  const flowUniforms = getUniforms(gl, flowProgram, ['u_previous', 'u_decay'])
  flowUniforms.u_emitters = gl.getUniformLocation(flowProgram, 'u_emitters[0]')
  flowUniforms.u_velocities = gl.getUniformLocation(flowProgram, 'u_velocities[0]')
  flowUniforms.u_radii = gl.getUniformLocation(flowProgram, 'u_radii[0]')
  flowUniforms.u_strengths = gl.getUniformLocation(flowProgram, 'u_strengths[0]')
  const fluidUniforms = getUniforms(gl, fluidProgram, [
    'u_flow', 'u_time', 'u_resolution', 'u_scale', 'u_offset', 'u_grain',
    'u_distortBoost', 'u_swirlBoost', 'u_glowIntensity', 'u_glowColor1',
    'u_glowColor2', 'u_glowColor3', 'u_color1', 'u_color2', 'u_color3',
    'u_color4', 'u_color5', 'u_lightPos', 'u_lightCore', 'u_lightHalo',
    'u_vignette', 'u_bloomThreshold', 'u_bloomRange', 'u_bloomStrength',
    'u_intensity',
  ])
  const fluidColors = profile.colors.map(hexToRgb)
  const glowColors = profile.glowColors.map(hexToRgb)
  let width = 0
  let height = 0
  let pixelRatio = 1
  let flowWidth = 0
  let flowHeight = 0
  let targets = []
  let readIndex = 0
  const emitterPositions = new Float32Array(6)
  const emitterVelocities = new Float32Array(6)
  const emitterRadii = new Float32Array(3)
  const emitterStrengths = new Float32Array(3)

  const deleteTargets = () => {
    for (const target of targets) {
      gl.deleteFramebuffer(target.framebuffer)
      gl.deleteTexture(target.texture)
    }
    targets = []
  }

  const resize = () => {
    const nextWidth = Math.max(1, window.innerWidth)
    const nextHeight = Math.max(1, window.innerHeight)
    const nextRatio = Math.min(window.devicePixelRatio || 1, profile.maxPixelRatio)
    const nextCanvasWidth = Math.round(nextWidth * nextRatio)
    const nextCanvasHeight = Math.round(nextHeight * nextRatio)
    const nextFlowWidth = Math.max(1, Math.round(nextCanvasWidth * profile.flowScale))
    const nextFlowHeight = Math.max(1, Math.round(nextCanvasHeight * profile.flowScale))
    if (
      nextWidth === width
      && nextHeight === height
      && nextRatio === pixelRatio
      && nextFlowWidth === flowWidth
      && nextFlowHeight === flowHeight
    ) return

    width = nextWidth
    height = nextHeight
    pixelRatio = nextRatio
    flowWidth = nextFlowWidth
    flowHeight = nextFlowHeight
    canvas.width = nextCanvasWidth
    canvas.height = nextCanvasHeight
    deleteTargets()
    targets = [
      createFlowTarget(gl, flowWidth, flowHeight),
      createFlowTarget(gl, flowWidth, flowHeight),
    ]
    readIndex = 0
    canvas.dataset.renderer = 'webgl2'
    canvas.dataset.flowSize = `${flowWidth}x${flowHeight}`
    canvas.dataset.pixelRatio = String(pixelRatio)
  }

  const render = (time, motion, sources, intensity) => {
    resize()
    const writeIndex = 1 - readIndex
    const interaction = motion.interaction * intensity

    emitterPositions[0] = motion.x
    emitterPositions[1] = motion.y
    emitterVelocities[0] = motion.vx
    emitterVelocities[1] = motion.vy
    emitterRadii[0] = sources[0].fluidRadius
    emitterStrengths[0] = sources[0].fluidStrength * interaction
    for (let index = 1; index < 3; index += 1) {
      const source = sources[index]
      const offset = index * 2
      emitterPositions[offset] = source.x
      emitterPositions[offset + 1] = 1 - source.y
      emitterVelocities[offset] = source.vx
      emitterVelocities[offset + 1] = -source.vy
      emitterRadii[index] = source.fluidRadius
      emitterStrengths[index] = source.active
        ? source.fluidStrength * intensity
        : 0
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, targets[writeIndex].framebuffer)
    gl.viewport(0, 0, flowWidth, flowHeight)
    gl.useProgram(flowProgram)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, targets[readIndex].texture)
    gl.uniform1i(flowUniforms.u_previous, 0)
    gl.uniform2fv(flowUniforms.u_emitters, emitterPositions)
    gl.uniform2fv(flowUniforms.u_velocities, emitterVelocities)
    gl.uniform1fv(flowUniforms.u_radii, emitterRadii)
    gl.uniform1fv(flowUniforms.u_strengths, emitterStrengths)
    gl.uniform1f(flowUniforms.u_decay, profile.decay)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    readIndex = writeIndex

    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.useProgram(fluidProgram)
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, targets[readIndex].texture)
    gl.uniform1i(fluidUniforms.u_flow, 0)
    gl.uniform1f(fluidUniforms.u_time, time * 0.001 * profile.speed)
    gl.uniform2f(fluidUniforms.u_resolution, canvas.width, canvas.height)
    gl.uniform1f(fluidUniforms.u_scale, profile.scale)
    gl.uniform2f(fluidUniforms.u_offset, profile.offsetX, profile.offsetY)
    gl.uniform1f(fluidUniforms.u_grain, profile.grain)
    gl.uniform1f(fluidUniforms.u_distortBoost, profile.distortBoost)
    gl.uniform1f(fluidUniforms.u_swirlBoost, profile.swirlBoost)
    gl.uniform1f(fluidUniforms.u_glowIntensity, profile.glowIntensity)
    gl.uniform3fv(fluidUniforms.u_glowColor1, glowColors[0])
    gl.uniform3fv(fluidUniforms.u_glowColor2, glowColors[1])
    gl.uniform3fv(fluidUniforms.u_glowColor3, glowColors[2])
    gl.uniform3fv(fluidUniforms.u_color1, fluidColors[0])
    gl.uniform3fv(fluidUniforms.u_color2, fluidColors[1])
    gl.uniform3fv(fluidUniforms.u_color3, fluidColors[2])
    gl.uniform3fv(fluidUniforms.u_color4, fluidColors[3])
    gl.uniform3fv(fluidUniforms.u_color5, fluidColors[4])
    const lightX = profile.lightX
      + (motion.x - profile.lightX) * profile.lightFollow * motion.interaction
    gl.uniform2f(fluidUniforms.u_lightPos, lightX, profile.lightY)
    gl.uniform1f(fluidUniforms.u_lightCore, profile.lightCore)
    gl.uniform1f(fluidUniforms.u_lightHalo, profile.lightHalo)
    gl.uniform1f(fluidUniforms.u_vignette, profile.vignette)
    gl.uniform1f(fluidUniforms.u_bloomThreshold, profile.bloomThreshold)
    gl.uniform1f(fluidUniforms.u_bloomRange, profile.bloomRange)
    gl.uniform1f(fluidUniforms.u_bloomStrength, profile.bloomStrength)
    gl.uniform1f(fluidUniforms.u_intensity, intensity)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const clear = () => {
    for (const target of targets) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer)
      gl.clearColor(0, 0.5, 0.5, 1)
      gl.clear(gl.COLOR_BUFFER_BIT)
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
  }

  return {
    render,
    clear,
    destroy: () => {
      deleteTargets()
      gl.deleteProgram(flowProgram)
      gl.deleteProgram(fluidProgram)
    },
  }
}

function makePointerFieldCanvas() {
  const canvas = document.createElement('canvas')
  canvas.className = 'dsh-harness-official-field'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.appendChild(canvas)
  return canvas
}

function createOfficialPointerField(reducedMotion, interactionSources) {
  const canvas = makePointerFieldCanvas()
  let renderer = null
  try {
    renderer = createWebGLRenderer(canvas)
  } catch {
    renderer = null
  }
  if (renderer === null) {
    canvas.remove()
    return {
      setEnabled() {},
      setIntensity() {},
      getDiagnostics: () => ({
        activeEmitterCount: interactionSources?.getActiveCount?.() ?? 0,
        renderer: 'none',
        enabled: false,
      }),
      destroy() {},
    }
  }

  const target = { x: 0.5, y: 0.5, inside: false }
  const motion = { x: target.x, y: target.y, vx: 0, vy: 0, interaction: 0 }
  let intensity = 0.86
  let enabled = false
  let frame = 0
  let lastFrameTime = 0
  let renderedFrames = 0
  let startedAt = performance.now()

  const syncPointerTarget = () => {
    const pointer = interactionSources.getSources()[0]
    target.x = pointer.x
    target.y = 1 - pointer.y
    target.inside = pointer.active
  }

  const schedule = () => {
    if (enabled && frame === 0) frame = window.requestAnimationFrame(render)
  }

  function render(time) {
    frame = 0
    if (!enabled) return
    if (time - lastFrameTime < TARGET_FRAME_INTERVAL) {
      schedule()
      return
    }
    lastFrameTime = time - ((time - lastFrameTime) % TARGET_FRAME_INTERVAL)
    syncPointerTarget()
    advancePointerMotion(motion, target)
    renderer.render(time, motion, interactionSources.getSources(), intensity)
    renderedFrames += 1
    if (!reducedMotion) schedule()
  }

  return {
    setEnabled: (value) => {
      const wasEnabled = enabled
      enabled = value
      canvas.toggleAttribute('data-disabled', !enabled)
      if (enabled) {
        if (!wasEnabled) {
          renderedFrames = 0
          startedAt = performance.now()
        }
        schedule()
      }
      else {
        window.cancelAnimationFrame(frame)
        frame = 0
        target.inside = false
        renderer.clear()
      }
    },
    setIntensity: (value) => {
      intensity = clampFluid(Number(value) || 0.86, 0.18, 1)
      schedule()
    },
    getDiagnostics: () => ({
      elapsed: performance.now() - startedAt,
      activeEmitterCount: interactionSources.getActiveCount(),
      enabled,
      flowSize: canvas.dataset.flowSize || '',
      intensity,
      interaction: motion.interaction,
      pointerInside: target.inside,
      renderedFrames,
      renderer: canvas.dataset.renderer || 'none',
      velocity: { x: motion.vx, y: motion.vy },
    }),
    destroy: () => {
      window.cancelAnimationFrame(frame)
      renderer.destroy()
      canvas.remove()
    },
  }
}


const TAU = Math.PI * 2
const SNOUT_X = 0.5
const PEDUNCLE_X = -0.44
const BODY_SAMPLES = 36

/* Kept as a stable silhouette metric for tooling/tests; drawing uses per-level skin depth. */
const BODY_DEPTH_PROFILE = Object.freeze([
  [0, 0.007], [0.02, 0.022], [0.06, 0.054], [0.12, 0.081], [0.2, 0.097],
  [0.3, 0.107], [0.42, 0.112], [0.55, 0.106], [0.66, 0.095], [0.77, 0.076],
  [0.86, 0.059], [0.93, 0.042], [1, 0.029],
])

function cubicHermite(start, startSlope, end, endSlope, t) {
  const squared = t * t
  const cubed = squared * t
  return (2 * cubed - 3 * squared + 1) * start
    + (cubed - 2 * squared + t) * startSlope
    + (-2 * cubed + 3 * squared) * end
    + (cubed - squared) * endSlope
}

/** Half body depth (as a fraction of body length) at `progress` from snout to peduncle. */
function fishBodyHalfDepth(progress) {
  const anchored = Math.min(1, Math.max(0, progress))
  const keys = BODY_DEPTH_PROFILE
  let index = 0
  while (index < keys.length - 2 && anchored > keys[index + 1][0]) index += 1
  const start = keys[index]
  const end = keys[index + 1]
  const span = end[0] - start[0]
  const previous = keys[Math.max(0, index - 1)]
  const next = keys[Math.min(keys.length - 1, index + 2)]
  const local = span === 0 ? 0 : (anchored - start[0]) / span
  const startSlope = index === 0 ? 0 : ((end[1] - previous[1]) / (end[0] - previous[0])) * span
  const endSlope = index + 1 === keys.length - 1
    ? 0
    : ((next[1] - start[1]) / (next[0] - start[0])) * span
  const depth = cubicHermite(start[1], startSlope, end[1], endSlope, local)
  return Math.min(0.13, Math.max(0.005, depth))
}

function wrapAngle(angle) {
  let wrapped = angle
  while (wrapped > Math.PI) wrapped -= TAU
  while (wrapped < -Math.PI) wrapped += TAU
  return wrapped
}

/** Maps a travel heading onto the visible pose of a side-view sprite. */
function fishVisualPose(heading) {
  const normalized = wrapAngle(heading)
  const mirrored = Math.cos(normalized) < 0
  return {
    mirrored,
    rotation: mirrored ? wrapAngle(normalized - Math.PI) : normalized,
  }
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function hexToRgba(hex, alpha) {
  const value = parseInt(hex.slice(1), 16)
  return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`
}

function mixHex(hex, target, amount) {
  const a = parseInt(hex.slice(1), 16)
  const b = parseInt(target.slice(1), 16)
  const mix = (shift) => {
    const ca = (a >> shift) & 255
    const cb = (b >> shift) & 255
    return Math.round(ca + (cb - ca) * amount)
  }
  return `#${[16, 8, 0].map((shift) => mix(shift).toString(16).padStart(2, '0')).join('')}`
}

const mutedSkins = new WeakMap()
function mutedSkin(skin) {
  let muted = mutedSkins.get(skin)
  if (muted !== undefined) return muted
  const palette = {}
  for (const [key, value] of Object.entries(skin.palette)) {
    palette[key] = typeof value === 'string' && value.startsWith('#') ? mixHex(value, '#8e98a4', 0.58) : value
  }
  muted = Object.freeze({ ...skin, aura: 0, halo: false, haloRings: 0, palette: Object.freeze(palette) })
  mutedSkins.set(skin, muted)
  return muted
}

function resolveFishSkin(fish) {
  const level = Number.isFinite(fish.level) ? fish.level : fishLevelForLength(fish.length)
  return skinForLevel(level, fish.variant ?? 0)
}

/* -------------------------------- shapes -------------------------------- */

function bodyShape(ctx, L, skin) {
  const top = skin.top * L
  const bot = skin.bot * L
  const ped = skin.ped * L
  const nx = L * 0.5
  const tx = -L * 0.4
  ctx.beginPath()
  ctx.moveTo(nx, -L * 0.004)
  ctx.bezierCurveTo(L * 0.43, -top * 0.62, L * 0.25, -top, L * 0.04, -top * 0.98)
  ctx.bezierCurveTo(-L * 0.14, -top * 0.98, -L * 0.3, -top * 0.44, tx, -ped)
  ctx.quadraticCurveTo(tx - L * 0.024, 0, tx, ped)
  ctx.bezierCurveTo(-L * 0.3, bot * 0.46, -L * 0.14, bot * 0.96, L * 0.04, bot * 0.98)
  ctx.bezierCurveTo(L * 0.25, bot * 1.02, L * 0.43, bot * 0.66, nx, L * 0.004)
  ctx.closePath()
}

function topEdge(ctx, L, skin) {
  const top = skin.top * L
  ctx.beginPath()
  ctx.moveTo(L * 0.49, -L * 0.004)
  ctx.bezierCurveTo(L * 0.43, -top * 0.62, L * 0.25, -top, L * 0.04, -top * 0.98)
  ctx.bezierCurveTo(-L * 0.14, -top * 0.98, -L * 0.3, -top * 0.44, -L * 0.4, -skin.ped * L)
}

function finFill(ctx, L, skin, alpha = 0.9) {
  const palette = skin.palette
  const g = ctx.createLinearGradient(L * 0.1, 0, -L * 0.45, 0)
  g.addColorStop(0, hexToRgba(palette.fin, alpha))
  g.addColorStop(0.55, hexToRgba(palette.fin, alpha * 0.72))
  g.addColorStop(1, hexToRgba(palette.finEdge, 0.5))
  return g
}

function drawTail(ctx, L, skin) {
  const palette = skin.palette
  const tx = -L * 0.39
  const ped = skin.ped * L
  ctx.save()
  ctx.fillStyle = finFill(ctx, L, skin)
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.35)
  ctx.lineWidth = Math.max(0.7, L * 0.006)
  if (skin.tail === 'fan') {
    ctx.beginPath()
    ctx.moveTo(tx, -ped)
    ctx.bezierCurveTo(tx - L * 0.1, -L * 0.13, tx - L * 0.21, -L * 0.2, tx - L * 0.29, -L * 0.165)
    ctx.quadraticCurveTo(tx - L * 0.2, -L * 0.055, tx - L * 0.17, 0)
    ctx.quadraticCurveTo(tx - L * 0.2, L * 0.055, tx - L * 0.29, L * 0.165)
    ctx.bezierCurveTo(tx - L * 0.21, L * 0.2, tx - L * 0.1, L * 0.13, tx, ped)
    ctx.closePath()
    ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.35
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.005)
    for (const k of [-0.5, -0.17, 0.17, 0.5]) {
      ctx.beginPath()
      ctx.moveTo(tx + L * 0.005, k * ped)
      ctx.quadraticCurveTo(tx - L * 0.1, k * L * 0.1, tx - L * 0.22, k * L * 0.17)
      ctx.stroke()
    }
    ctx.restore()
  } else if (skin.tail === 'crescent') {
    ctx.beginPath()
    ctx.moveTo(tx, -ped)
    ctx.bezierCurveTo(tx - L * 0.09, -L * 0.07, tx - L * 0.19, -L * 0.19, tx - L * 0.33, -L * 0.235)
    ctx.bezierCurveTo(tx - L * 0.24, -L * 0.12, tx - L * 0.15, -L * 0.035, tx - L * 0.185, 0)
    ctx.bezierCurveTo(tx - L * 0.15, L * 0.035, tx - L * 0.24, L * 0.13, tx - L * 0.33, L * 0.225)
    ctx.bezierCurveTo(tx - L * 0.19, L * 0.18, tx - L * 0.09, L * 0.07, tx, ped)
    ctx.closePath()
    ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.4
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.005)
    for (const k of [-0.55, -0.2, 0.2, 0.55]) {
      ctx.beginPath()
      ctx.moveTo(tx, k * ped)
      ctx.quadraticCurveTo(tx - L * 0.12, k * L * 0.1, tx - L * 0.28, k * L * 0.19)
      ctx.stroke()
    }
    ctx.restore()
  } else if (skin.tail === 'broad') {
    ctx.beginPath()
    ctx.moveTo(tx, -ped)
    ctx.bezierCurveTo(tx - L * 0.1, -L * 0.09, tx - L * 0.2, -L * 0.19, tx - L * 0.27, -L * 0.2)
    ctx.quadraticCurveTo(tx - L * 0.23, -L * 0.09, tx - L * 0.2, -L * 0.02)
    ctx.lineTo(tx - L * 0.195, L * 0.02)
    ctx.quadraticCurveTo(tx - L * 0.23, L * 0.09, tx - L * 0.27, L * 0.2)
    ctx.bezierCurveTo(tx - L * 0.2, L * 0.19, tx - L * 0.1, L * 0.09, tx, ped)
    ctx.closePath()
    ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.45
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.95)
    ctx.lineWidth = Math.max(0.6, L * 0.006)
    for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
      ctx.beginPath()
      ctx.moveTo(tx, k * ped)
      ctx.quadraticCurveTo(tx - L * 0.12, k * L * 0.11, tx - L * 0.25, k * L * 0.2)
      ctx.stroke()
    }
    ctx.restore()
  } else {
    const ribbons = skin.tail === 'veil'
      ? [[-0.1, -0.28, 0.3], [0.1, 0.26, -0.28]]
      : [[-0.12, -0.3, 0.42], [0.12, 0.28, -0.4], [0, 0.02, 0.22]]
    for (const [sy, amp, reach] of ribbons) {
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(tx, sy * ped)
      ctx.bezierCurveTo(tx - L * 0.1, sy * L * 0.06, tx - L * 0.19 + reach * L * 0.35, (sy * 0.55 + amp) * L * 0.55, tx - L * 0.4, (sy * 0.5 + amp) * L * 0.74)
      ctx.quadraticCurveTo(tx - L * 0.33, (sy * 0.6 + amp * 0.45) * L * 0.55, tx - L * 0.23, sy * L * 0.075)
      ctx.quadraticCurveTo(tx - L * 0.21, sy * L * 0.03, tx, sy * ped)
      ctx.closePath()
      const g = ctx.createLinearGradient(tx, 0, tx - L * 0.42, 0)
      g.addColorStop(0, hexToRgba(palette.fin, 0.82))
      g.addColorStop(0.6, hexToRgba(palette.fin, 0.5))
      g.addColorStop(1, hexToRgba(palette.finEdge, 0.22))
      ctx.fillStyle = g
      ctx.fill(); ctx.stroke()
      ctx.save()
      ctx.globalAlpha *= 0.35
      ctx.strokeStyle = hexToRgba(palette.finEdge, 0.85)
      ctx.lineWidth = Math.max(0.5, L * 0.004)
      ctx.beginPath()
      ctx.moveTo(tx - L * 0.02, sy * L * 0.02)
      ctx.quadraticCurveTo(tx - L * 0.17, (sy * 0.8 + amp * 0.5) * L * 0.4, tx - L * 0.35, (sy * 0.55 + amp) * L * 0.6)
      ctx.stroke()
      ctx.restore()
      ctx.restore()
    }
  }
  ctx.restore()
}

function drawDorsal(ctx, L, skin) {
  const palette = skin.palette
  const top = skin.top * L
  ctx.save()
  ctx.fillStyle = finFill(ctx, L, skin)
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.38)
  ctx.lineWidth = Math.max(0.6, L * 0.006)
  if (skin.dorsal === 'tiny') {
    ctx.beginPath()
    ctx.moveTo(L * 0.02, -top * 0.96)
    ctx.bezierCurveTo(-L * 0.01, -top * 1.55, -L * 0.07, -top * 1.42, -L * 0.095, -top * 0.9)
    ctx.closePath(); ctx.fill(); ctx.stroke()
  } else if (skin.dorsal === 'swept') {
    ctx.beginPath()
    ctx.moveTo(L * 0.1, -top * 0.84)
    ctx.bezierCurveTo(L * 0.06, -top * 1.9, -L * 0.02, -top * 2.05, -L * 0.11, -top * 1.9)
    ctx.quadraticCurveTo(-L * 0.075, -top * 1.18, -L * 0.12, -top * 0.86)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.4
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.004)
    for (const k of [0.02, -0.04, -0.095]) {
      ctx.beginPath()
      ctx.moveTo(k * L + L * 0.015, -top * 0.86)
      ctx.quadraticCurveTo(k * L - L * 0.005, -top * 1.35, k * L - L * 0.03, -top * 1.85)
      ctx.stroke()
    }
    ctx.restore()
  } else if (skin.dorsal === 'spiny') {
    ctx.beginPath()
    ctx.moveTo(L * 0.14, -top * 0.82)
    ctx.bezierCurveTo(L * 0.08, -top * 1.55, L * 0, -top * 1.95, -L * 0.09, -top * 2.02)
    ctx.quadraticCurveTo(-L * 0.09, -top * 1.55, -L * 0.14, -top * 1.45)
    ctx.quadraticCurveTo(-L * 0.135, -top * 1.12, -L * 0.19, -top * 1.02)
    ctx.lineTo(-L * 0.185, -top * 0.86)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    const spikes = [
      [0.115, 0.84, 0.072, 1.62], [0.045, 0.86, 0.012, 1.78], [-0.025, 0.88, -0.052, 1.8],
      [-0.09, 0.86, -0.118, 1.68], [-0.15, 0.85, -0.188, 1.36], [-0.19, 0.84, -0.238, 1.08],
    ]
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.92)
    ctx.lineWidth = Math.max(1, L * 0.012)
    ctx.lineCap = 'round'
    for (const [x0, y0, x1, y1] of spikes) {
      ctx.beginPath()
      ctx.moveTo(x0 * L, -top * y0)
      ctx.lineTo(x1 * L, -top * y1)
      ctx.stroke()
    }
  } else {
    const h = skin.dorsal === 'sail' ? 2.5 : 1.75
    const end = skin.dorsal === 'sail' ? -L * 0.3 : -L * 0.34
    ctx.beginPath()
    ctx.moveTo(L * 0.09, -top * 0.86)
    ctx.bezierCurveTo(L * 0.03, -top * h * 0.72, -L * 0.04, -top * h, -L * 0.12, -top * h * 0.92)
    ctx.bezierCurveTo(-L * 0.18, -top * h * 0.72, end + L * 0.05, -top * 1.6, end, -top * 0.95)
    ctx.quadraticCurveTo(-L * 0.25, -top * 1.12, -L * 0.19, -top * 0.9)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.36
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.004)
    for (let i = 1; i <= 4; i += 1) {
      const t = i / 5
      ctx.beginPath()
      ctx.moveTo(L * (0.07 - 0.16 * t), -top * 0.9)
      ctx.quadraticCurveTo(L * (-0.06 - 0.1 * t), -top * (1.5 + 0.5 * (1 - t)), end * (0.55 + 0.45 * t), -top * (1.3 + 0.5 * (1 - t)))
      ctx.stroke()
    }
    ctx.restore()
  }
  ctx.restore()
}

function drawAnal(ctx, L, skin) {
  const palette = skin.palette
  const bot = skin.bot * L
  ctx.save()
  ctx.fillStyle = finFill(ctx, L, skin)
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.32)
  ctx.lineWidth = Math.max(0.6, L * 0.006)
  if (skin.anal === 'tiny') {
    ctx.beginPath()
    ctx.moveTo(-L * 0.06, bot * 0.9)
    ctx.bezierCurveTo(-L * 0.11, bot * 1.5, -L * 0.17, bot * 1.38, -L * 0.19, bot * 0.62)
    ctx.closePath(); ctx.fill(); ctx.stroke()
  } else if (skin.anal === 'swept' || skin.anal === 'spinySmall') {
    const h = skin.anal === 'spinySmall' ? 1.4 : 1.55
    ctx.beginPath()
    ctx.moveTo(L * 0.005, bot * 0.88)
    ctx.bezierCurveTo(-L * 0.02, bot * h, -L * 0.09, bot * h, -L * 0.13, bot * 0.9)
    ctx.lineTo(-L * 0.13, bot * 0.86)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    if (skin.anal === 'spinySmall') {
      ctx.strokeStyle = hexToRgba(palette.finEdge, 0.8)
      ctx.lineWidth = Math.max(0.8, L * 0.009)
      ctx.lineCap = 'round'
      for (const [x0, x1] of [[-0.015, -0.045], [-0.06, -0.095]]) {
        ctx.beginPath()
        ctx.moveTo(x0 * L, bot * 0.88)
        ctx.lineTo(x1 * L, bot * h * 0.98)
        ctx.stroke()
      }
    }
  } else {
    ctx.beginPath()
    ctx.moveTo(-L * 0.02, bot * 0.9)
    ctx.bezierCurveTo(-L * 0.07, bot * 1.85, -L * 0.22, bot * 2.35, -L * 0.35, bot * 2.05)
    ctx.quadraticCurveTo(-L * 0.25, bot * 1.35, -L * 0.24, bot * 0.72)
    ctx.closePath(); ctx.fill(); ctx.stroke()
    ctx.save()
    ctx.globalAlpha *= 0.34
    ctx.strokeStyle = hexToRgba(palette.finEdge, 0.9)
    ctx.lineWidth = Math.max(0.5, L * 0.004)
    for (let i = 0; i < 4; i += 1) {
      const t = i / 3
      ctx.beginPath()
      ctx.moveTo((-0.035 - 0.05 * t) * L, bot * 0.9)
      ctx.quadraticCurveTo((-0.12 - 0.06 * t) * L, bot * 1.5, (-0.22 - 0.1 * t) * L, bot * (1.5 + 0.45 * t))
      ctx.stroke()
    }
    ctx.restore()
  }
  ctx.restore()
}

function drawPelvic(ctx, L, skin) {
  const bot = skin.bot * L
  ctx.save()
  ctx.fillStyle = finFill(ctx, L, skin, 0.8)
  ctx.strokeStyle = hexToRgba(skin.palette.finEdge, 0.3)
  ctx.lineWidth = Math.max(0.5, L * 0.005)
  if (skin.pelvic === 'filament') {
    ctx.beginPath()
    ctx.moveTo(L * 0.06, bot * 0.92)
    ctx.bezierCurveTo(0, bot * 1.9, -L * 0.12, bot * 2.45, -L * 0.27, bot * 2.25)
    ctx.bezierCurveTo(-L * 0.14, bot * 1.75, -L * 0.03, bot * 1.28, L * 0.03, bot * 0.94)
    ctx.closePath(); ctx.fill(); ctx.stroke()
  } else {
    ctx.beginPath()
    ctx.moveTo(L * 0.07, bot * 0.9)
    ctx.quadraticCurveTo(0, bot * 1.55, -L * 0.09, bot * 1.42)
    ctx.quadraticCurveTo(-L * 0.04, bot * 1.1, L * 0.02, bot * 0.9)
    ctx.closePath(); ctx.fill(); ctx.stroke()
  }
  ctx.restore()
}

function drawCrest(ctx, L, skin) {
  if (!skin.crest) return
  const top = skin.top * L
  ctx.save()
  const g = ctx.createLinearGradient(0, -top * 2.2, 0, -top * 0.8)
  g.addColorStop(0, hexToRgba('#fff3cf', 0.95))
  g.addColorStop(0.6, hexToRgba(skin.palette.accent, 0.9))
  g.addColorStop(1, hexToRgba(skin.palette.accent, 0.2))
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.moveTo(L * 0.16, -top * 0.9)
  ctx.bezierCurveTo(L * 0.13, -top * 1.55, L * 0.06, -top * 2, -L * 0.015, -top * 2.25)
  ctx.bezierCurveTo(L * 0.01, -top * 1.8, -L * 0.005, -top * 1.5, -L * 0.05, -top * 1.35)
  ctx.bezierCurveTo(-L * 0.005, -top * 1.32, L * 0.025, -top * 1.15, L * 0.03, -top * 0.9)
  ctx.closePath(); ctx.fill()
  ctx.restore()
}

function drawPattern(ctx, L, skin, tuning) {
  const palette = skin.palette
  const top = skin.top * L
  const bot = skin.bot * L
  ctx.save()
  bodyShape(ctx, L, skin)
  ctx.clip()
  if (skin.pattern === 'neon') {
    const g = ctx.createLinearGradient(L * 0.42, 0, -L * 0.4, 0)
    g.addColorStop(0, hexToRgba(palette.accent, 0.12))
    g.addColorStop(0.2, hexToRgba(palette.accent, 0.95))
    g.addColorStop(0.8, hexToRgba(palette.accent, 0.9))
    g.addColorStop(1, hexToRgba(palette.accent, 0.2))
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(L * 0.42, -L * 0.012)
    ctx.bezierCurveTo(L * 0.2, -L * 0.055, -L * 0.1, -L * 0.045, -L * 0.37, -L * 0.01)
    ctx.lineTo(-L * 0.37, L * 0.022)
    ctx.bezierCurveTo(-L * 0.1, L * 0.03, L * 0.2, L * 0.03, L * 0.42, L * 0.02)
    ctx.closePath(); ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.85)'
    for (const [x, y, r] of [[0.26, -0.075, 0.012], [0.12, 0.07, 0.01], [-0.04, -0.08, 0.013], [-0.19, 0.06, 0.011], [-0.29, -0.06, 0.009]]) {
      ctx.beginPath(); ctx.arc(x * L, y * L, Math.max(1, r * L), 0, TAU); ctx.fill()
    }
  } else if (skin.pattern === 'iridescent') {
    const g = ctx.createLinearGradient(L * 0.38, 0, -L * 0.36, 0)
    g.addColorStop(0, 'rgba(255,255,255,0)')
    g.addColorStop(0.22, hexToRgba('#ff9ed8', 0.78))
    g.addColorStop(0.5, hexToRgba('#b8f2ff', 0.75))
    g.addColorStop(0.78, hexToRgba(palette.accent, 0.68))
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(L * 0.4, L * 0.01)
    ctx.bezierCurveTo(L * 0.15, -L * 0.06, -L * 0.12, -L * 0.05, -L * 0.38, -L * 0.005)
    ctx.lineTo(-L * 0.38, L * 0.035)
    ctx.bezierCurveTo(-L * 0.12, L * 0.045, L * 0.15, L * 0.04, L * 0.4, L * 0.03)
    ctx.closePath(); ctx.fill()
    ctx.fillStyle = 'rgba(255,255,255,0.9)'
    for (const [x, y, r] of [[0.2, -0.05, 0.008], [0.03, 0.04, 0.007], [-0.13, -0.04, 0.008], [-0.26, 0.03, 0.006]]) {
      ctx.beginPath(); ctx.arc(x * L, y * L, Math.max(0.8, r * L), 0, TAU); ctx.fill()
    }
  } else if (skin.pattern === 'bars') {
    ctx.fillStyle = hexToRgba(palette.bar, 0.72)
    for (const bx of [0.255, 0.135, 0.015, -0.105, -0.225, -0.325]) {
      const w = 0.038
      ctx.beginPath()
      ctx.moveTo(bx * L, -top * 1.02)
      ctx.bezierCurveTo((bx + w * 0.35) * L, -top * 0.35, (bx + w * 0.35) * L, bot * 0.35, bx * L, bot * 1.02)
      ctx.lineTo((bx - w) * L, bot * 1.02)
      ctx.bezierCurveTo((bx - w * 0.7) * L, bot * 0.3, (bx - w * 0.7) * L, -top * 0.3, (bx - w) * L, -top * 1.02)
      ctx.closePath(); ctx.fill()
    }
    ctx.fillStyle = hexToRgba(palette.bar, 0.38)
    ctx.beginPath(); ctx.ellipse(L * 0.32, -top * 0.16, L * 0.1, L * 0.045, -0.15, 0, TAU); ctx.fill()
  } else if (skin.pattern === 'scales') {
    ctx.strokeStyle = hexToRgba(palette.sheen, 0.28)
    ctx.lineWidth = Math.max(0.7, L * 0.006)
    const stepX = L * 0.062
    const stepY = L * 0.055
    for (let row = -2; row <= 2; row += 1) {
      for (let col = 0; col < 11; col += 1) {
        const cx = L * (0.2 - col * 0.052) + (row % 2 ? stepX * 0.5 : 0)
        const cy = row * stepY + L * 0.02
        ctx.beginPath()
        ctx.arc(cx - L * 0.02, cy, stepY * 0.72, -1.15, 1.15)
        ctx.stroke()
      }
    }
    const g = ctx.createLinearGradient(L * 0.4, 0, -L * 0.38, 0)
    g.addColorStop(0, 'rgba(255,255,255,0)')
    g.addColorStop(0.25, hexToRgba(palette.accent, 0.78))
    g.addColorStop(0.85, hexToRgba(palette.accent, 0.5))
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(-L * 0.4, -L * 0.004, L * 0.82, L * 0.02)
  } else if (skin.pattern === 'stars') {
    const patch = ctx.createRadialGradient(L * 0.16, -top * 0.42, 0, L * 0.16, -top * 0.42, L * 0.28)
    patch.addColorStop(0, hexToRgba(palette.accent, 0.55))
    patch.addColorStop(0.55, hexToRgba(palette.accent, 0.18))
    patch.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = patch
    ctx.beginPath(); ctx.ellipse(L * 0.14, -top * 0.35, L * 0.24, L * 0.12, -0.2, 0, TAU); ctx.fill()
    ctx.strokeStyle = hexToRgba(palette.accent, 0.55)
    ctx.lineWidth = Math.max(0.8, L * 0.005)
    ctx.beginPath()
    ctx.moveTo(L * 0.34, -top * 0.05); ctx.lineTo(L * 0.12, -top * 0.22); ctx.lineTo(-L * 0.06, -top * 0.08); ctx.lineTo(-L * 0.24, -top * 0.2)
    ctx.stroke()
    const baseStars = [
      [0.34, -0.1, 0.01], [0.12, -0.25, 0.013], [-0.06, -0.11, 0.009], [-0.24, -0.23, 0.012],
      [0.24, 0.12, 0.01], [0.04, 0.14, 0.009], [-0.14, 0.1, 0.011], [-0.3, -0.02, 0.008],
      [0.4, 0.02, 0.007], [-0.02, -0.3, 0.007], [0.2, -0.02, 0.006], [-0.2, 0.18, 0.006],
    ]
    const count = Math.max(0, Math.min(24, tuning.starCount || baseStars.length))
    ctx.fillStyle = hexToRgba('#fff6dc', 0.95)
    for (let i = 0; i < count; i += 1) {
      const [x, y, r] = baseStars[i % baseStars.length]
      const offset = i >= baseStars.length ? ((i * 0.37) % 0.12) - 0.06 : 0
      ctx.beginPath()
      ctx.arc((x + offset) * L, (y + offset * 0.7) * L, Math.max(0.9, r * L), 0, TAU)
      ctx.fill()
    }
  }
  ctx.restore()
}

function drawBody(ctx, L, skin) {
  const palette = skin.palette
  const top = skin.top * L
  const bot = skin.bot * L
  ctx.save()
  bodyShape(ctx, L, skin)
  const g = ctx.createLinearGradient(0, -top * 1.06, 0, bot * 1.06)
  g.addColorStop(0, palette.back)
  g.addColorStop(0.26, palette.upper)
  g.addColorStop(0.58, palette.flank)
  g.addColorStop(0.84, palette.sheen)
  g.addColorStop(1, palette.belly)
  ctx.fillStyle = g
  ctx.fill()
  ctx.strokeStyle = hexToRgba(palette.detail, 0.35)
  ctx.lineWidth = Math.max(0.8, L * 0.009)
  ctx.stroke()

  ctx.save()
  bodyShape(ctx, L, skin)
  ctx.clip()
  const sheen = ctx.createRadialGradient(L * 0.1, -top * 0.5, 0, L * 0.1, -top * 0.5, L * 0.42)
  sheen.addColorStop(0, hexToRgba(palette.rim, 0.34))
  sheen.addColorStop(0.5, hexToRgba(palette.sheen, 0.12))
  sheen.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = sheen
  ctx.fillRect(-L * 0.55, -L * 0.6, L * 1.2, L * 1.2)
  const belly = ctx.createLinearGradient(0, bot * 0.1, 0, bot * 1.1)
  belly.addColorStop(0, hexToRgba(palette.detail, 0))
  belly.addColorStop(1, hexToRgba(palette.detail, 0.22))
  ctx.fillStyle = belly
  ctx.fillRect(-L * 0.55, -L * 0.6, L * 1.2, L * 1.2)
  ctx.restore()

  ctx.save()
  topEdge(ctx, L, skin)
  ctx.strokeStyle = hexToRgba(palette.rim, 0.55)
  ctx.lineWidth = Math.max(1, L * 0.012)
  ctx.lineCap = 'round'
  ctx.stroke()
  ctx.restore()

  ctx.save()
  ctx.strokeStyle = hexToRgba(palette.detail, 0.36)
  ctx.lineWidth = Math.max(0.8, L * 0.007)
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(L * 0.215, -top * 0.66)
  ctx.quadraticCurveTo(L * 0.27, 0, L * 0.195, bot * 0.56)
  ctx.stroke()
  ctx.strokeStyle = hexToRgba(palette.rim, 0.3)
  ctx.lineWidth = Math.max(0.6, L * 0.005)
  ctx.beginPath()
  ctx.moveTo(L * 0.235, -top * 0.56)
  ctx.quadraticCurveTo(L * 0.285, 0, L * 0.215, bot * 0.46)
  ctx.stroke()
  ctx.restore()

  ctx.save()
  ctx.strokeStyle = hexToRgba(palette.detail, 0.55)
  ctx.lineWidth = Math.max(0.9, L * 0.008)
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.moveTo(L * 0.495, L * 0.004)
  ctx.quadraticCurveTo(L * 0.47, L * 0.028, L * 0.445, L * 0.02)
  ctx.stroke()
  ctx.restore()

  ctx.restore()
}

function drawPectoral(ctx, L, skin) {
  const palette = skin.palette
  const top = skin.top * L
  ctx.save()
  ctx.translate(L * 0.175, top * 0.22)
  ctx.rotate(0.32)
  ctx.fillStyle = finFill(ctx, L, skin, 0.78)
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.34)
  ctx.lineWidth = Math.max(0.5, L * 0.005)
  ctx.beginPath()
  ctx.moveTo(0, 0)
  if (skin.pectoral === 'wing') {
    ctx.bezierCurveTo(-L * 0.04, L * 0.07, -L * 0.17, L * 0.17, -L * 0.25, L * 0.21)
    ctx.quadraticCurveTo(-L * 0.14, L * 0.1, -L * 0.11, L * 0.02)
  } else if (skin.pectoral === 'slim') {
    ctx.bezierCurveTo(-L * 0.03, L * 0.04, -L * 0.13, L * 0.09, -L * 0.19, L * 0.1)
    ctx.quadraticCurveTo(-L * 0.09, L * 0.05, -L * 0.07, L * 0.005)
  } else {
    ctx.bezierCurveTo(-L * 0.03, L * 0.055, -L * 0.115, L * 0.125, -L * 0.165, L * 0.145)
    ctx.quadraticCurveTo(-L * 0.085, L * 0.07, -L * 0.075, L * 0.012)
  }
  ctx.closePath(); ctx.fill(); ctx.stroke()
  ctx.save()
  ctx.globalAlpha *= 0.35
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.85)
  ctx.lineWidth = Math.max(0.5, L * 0.004)
  const reach = skin.pectoral === 'wing' ? 0.21 : 0.13
  ctx.beginPath()
  ctx.moveTo(-L * 0.015, L * 0.008)
  ctx.quadraticCurveTo(-L * 0.06, L * reach * 0.62, -L * reach * 0.9, L * reach * 0.85)
  ctx.stroke()
  ctx.restore()
  ctx.restore()
}

function drawWhiskers(ctx, L, skin, sway) {
  if (!skin.whiskers) return
  const palette = skin.palette
  const bot = skin.bot * L
  ctx.save()
  ctx.lineCap = 'round'
  ctx.strokeStyle = hexToRgba(palette.accent, 0.85)
  ctx.lineWidth = Math.max(1, L * 0.009)
  ctx.beginPath()
  ctx.moveTo(L * 0.43, bot * 0.24)
  ctx.bezierCurveTo(L * 0.46, bot * 0.75, L * 0.34 + sway * L * 0.03, bot * 1.05, L * 0.24 + sway * L * 0.05, bot * 1.2)
  ctx.stroke()
  ctx.save()
  ctx.globalAlpha *= 0.7
  ctx.beginPath()
  ctx.moveTo(L * 0.445, bot * 0.2)
  ctx.bezierCurveTo(L * 0.52, bot * 0.6, L * 0.46 + sway * L * 0.03, bot * 0.92, L * 0.38 + sway * L * 0.04, bot * 1.04)
  ctx.stroke()
  ctx.restore()
  ctx.restore()
}

function drawEye(ctx, L, skin) {
  const palette = skin.palette
  const top = skin.top * L
  const ex = L * 0.325
  const ey = -top * skin.eyeY
  const R = L * skin.eyeR
  ctx.save()
  const glow = ctx.createRadialGradient(ex, ey, R * 0.4, ex, ey, R * 2.4)
  glow.addColorStop(0, hexToRgba(palette.glow, 0.34))
  glow.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = glow
  ctx.beginPath(); ctx.arc(ex, ey, R * 2.4, 0, TAU); ctx.fill()

  ctx.fillStyle = hexToRgba(palette.detail, 0.55)
  ctx.beginPath(); ctx.arc(ex, ey, R * 1.22, 0, TAU); ctx.fill()
  const iris = ctx.createRadialGradient(ex - R * 0.2, ey - R * 0.25, R * 0.1, ex, ey, R)
  iris.addColorStop(0, '#ffffff')
  iris.addColorStop(0.35, palette.iris)
  iris.addColorStop(1, hexToRgba(palette.detail, 0.95))
  ctx.fillStyle = iris
  ctx.beginPath(); ctx.arc(ex, ey, R, 0, TAU); ctx.fill()
  ctx.fillStyle = '#050b14'
  ctx.beginPath(); ctx.arc(ex + R * 0.06, ey + R * 0.02, R * 0.56, 0, TAU); ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,0.92)'
  ctx.beginPath(); ctx.arc(ex - R * 0.22, ey - R * 0.28, Math.max(0.8, R * 0.24), 0, TAU); ctx.fill()
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  ctx.beginPath(); ctx.arc(ex + R * 0.3, ey + R * 0.36, Math.max(0.5, R * 0.12), 0, TAU); ctx.fill()
  ctx.restore()
}

function drawAura(ctx, L, skin, tuning) {
  if (tuning.aura <= 0.02) return
  ctx.save()
  const palette = skin.palette
  const R = L * 0.62
  const g = ctx.createRadialGradient(0, 0, R * 0.15, 0, 0, R * 1.25)
  g.addColorStop(0, hexToRgba(palette.glow, tuning.aura * 0.55))
  g.addColorStop(0.55, hexToRgba(palette.glow, tuning.aura * 0.2))
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.beginPath(); ctx.ellipse(0, 0, R * 1.35, R * 0.9, 0, 0, TAU); ctx.fill()

  if (skin.halo && tuning.haloRings > 0) {
    ctx.save()
    ctx.strokeStyle = hexToRgba('#ffe3a6', 0.55)
    ctx.lineWidth = Math.max(1, L * 0.008)
    ctx.beginPath()
    ctx.ellipse(-L * 0.02, -L * 0.01, L * 0.58, L * 0.36, -0.12, 0.35, TAU - 0.55)
    ctx.stroke()
    if (tuning.haloRings > 1) {
      ctx.save()
      ctx.globalAlpha *= 0.45
      ctx.beginPath()
      ctx.ellipse(-L * 0.02, -L * 0.01, L * 0.68, L * 0.43, 0.1, 0.6, Math.PI * 1.85)
      ctx.stroke()
      ctx.restore()
    }
    ctx.restore()
  }
  ctx.restore()
}

/* Q3 simplified rendering: flat shapes, no gradients/aura/pattern detail. */
function drawFlatFish(ctx, L, skin, tailPhase) {
  const palette = skin.palette
  const top = skin.top * L
  const bot = skin.bot * L
  ctx.save()
  ctx.rotate(Math.sin(tailPhase) * 0.02)
  ctx.fillStyle = palette.fin
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.5)
  ctx.lineWidth = Math.max(0.8, L * 0.008)
  const tailLen = skin.tail === 'veil' || skin.tail === 'doubleVeil' ? 0.52 : skin.tail === 'crescent' ? 0.34 : 0.27
  ctx.beginPath()
  ctx.moveTo(-L * 0.39, -L * skin.ped)
  ctx.lineTo(-L * 0.39 - L * tailLen, -L * skin.ped * 5.5)
  ctx.lineTo(-L * 0.39 - L * tailLen * 0.82, 0)
  ctx.lineTo(-L * 0.39 - L * tailLen, L * skin.ped * 5.5)
  ctx.lineTo(-L * 0.39, L * skin.ped)
  ctx.closePath(); ctx.fill(); ctx.stroke()
  ctx.beginPath()
  ctx.moveTo(L * 0.08, -top * 0.85)
  ctx.lineTo(-L * 0.05, -top * (skin.dorsal === 'sail' ? 2.3 : 1.8))
  ctx.lineTo(-L * 0.18, -top * 0.88)
  ctx.closePath(); ctx.fill(); ctx.stroke()

  bodyShape(ctx, L, skin)
  ctx.fillStyle = palette.flank
  ctx.fill()
  ctx.strokeStyle = hexToRgba(palette.finEdge, 0.55)
  ctx.lineWidth = Math.max(0.8, L * 0.008)
  ctx.stroke()
  ctx.save()
  bodyShape(ctx, L, skin)
  ctx.clip()
  ctx.fillStyle = palette.belly
  ctx.globalAlpha *= 0.55
  ctx.beginPath()
  ctx.ellipse(-L * 0.02, bot * 0.72, L * 0.34, bot * 0.45, 0, 0, TAU)
  ctx.fill()
  ctx.restore()

  ctx.fillStyle = hexToRgba(palette.detail, 0.72)
  ctx.beginPath(); ctx.arc(L * 0.325, -top * skin.eyeY, L * skin.eyeR, 0, TAU); ctx.fill()
  ctx.restore()
}

/* ------------------------------ fish entry ------------------------------ */

function drawFishBody(ctx, fish, skin, tuning, simple) {
  const L = fish.length
  ctx.save()
  ctx.translate(fish.x, fish.y)
  const pose = fishVisualPose(fish.heading)
  const tailPhase = fish.tailPhase ?? 0
  ctx.rotate(pose.rotation + Math.sin(tailPhase - 0.7) * 0.03)
  if (pose.mirrored) ctx.scale(-1, 1)
  if (fish.bellyUp) ctx.scale(1, -1)

  const bank = clampNumber((fish.turnRate ?? 0) * 0.11, -0.6, 0.6)
  if (bank !== 0) ctx.scale(1, 1 - Math.abs(bank) * 0.18)
  const gulp = fish.gulp ?? 0
  if (gulp > 0.01) ctx.scale(1 + gulp * 0.06, 1 - gulp * 0.05)
  ctx.translate(0, Math.sin(tailPhase + 0.9) * L * 0.006)

  if (simple) {
    drawFlatFish(ctx, L, skin, tailPhase)
    ctx.restore()
    return
  }

  const alpha = clampNumber(fish.fade ?? 1, 0, 1) * (fish.opacity ?? 1)
  ctx.globalAlpha *= alpha
  const sway = Math.sin(tailPhase - 0.5)
  drawAura(ctx, L, skin, tuning)

  ctx.save()
  ctx.translate(-L * 0.39, 0)
  ctx.rotate(sway * 0.13)
  ctx.translate(L * 0.39, 0)
  drawTail(ctx, L, skin)
  ctx.restore()

  ctx.save()
  ctx.rotate(sway * 0.025)
  drawDorsal(ctx, L, skin)
  drawAnal(ctx, L, skin)
  ctx.restore()

  drawPelvic(ctx, L, skin)
  drawCrest(ctx, L, skin)
  drawBody(ctx, L, skin)
  drawPattern(ctx, L, skin, tuning)
  drawPectoral(ctx, L, skin)
  drawWhiskers(ctx, L, skin, sway)
  drawEye(ctx, L, skin)
  ctx.restore()
}

/** Draws one lit, anatomically shaded fish in local screen coordinates. */
function drawOfficialFish(context, fish) {
  const fade = fish.fade ?? 1
  if (fade <= 0.01) return
  const level = Number.isFinite(fish.level) ? fish.level : fishLevelForLength(fish.length)
  const skin = fish.skinOverride ?? skinForLevel(level, fish.variant ?? 0)
  const tuning = mythicTuning(level, skin)
  drawFishBody(context, fish, skin, tuning, fish.renderSimple === true)
}

/** Level-aware preview helper used by documentation/design checks. */
function drawFishSkinSample(context, skin, options = {}) {
  const level = options.level ?? 1
  const tuning = mythicTuning(level, skin)
  drawFishBody(context, {
    x: options.x ?? 0,
    y: options.y ?? 0,
    heading: options.heading ?? 0,
    length: options.length ?? 120,
    turnRate: 0,
    gulp: 0,
    fade: 1,
    opacity: 1,
    tailPhase: options.tailPhase ?? 0,
    renderSimple: options.simple === true,
  }, skin, tuning, options.simple === true)
}

/** A belly-up carcass drawn with the deceased fish's skin, desaturated and without aura. */
function drawFishCorpse(context, corpse, simple = false) {
  const ratio = corpse.maxBiomass > 0 ? clampNumber(corpse.biomass / corpse.maxBiomass, 0, 1) : 0
  const level = corpse.level ?? fishLevelForLength(corpse.length)
  const baseSkin = skinForLevel(level, corpse.variant ?? 0)
  const skin = mutedSkin(baseSkin)
  const tuning = { ...mythicTuning(level, baseSkin), aura: 0, haloRings: 0, starCount: 0 }
  const length = corpse.length * (0.62 + 0.38 * ratio)
  const phase = corpse.phase ?? 0
  drawFishBody(context, {
    x: corpse.x,
    y: corpse.y + Math.sin(phase) * 1.2,
    heading: corpse.heading + Math.sin(phase * 0.7) * 0.04,
    length,
    level,
    variant: corpse.variant ?? 0,
    skinOverride: skin,
    turnRate: 0,
    gulp: 0,
    tailPhase: 0,
    bellyUp: true,
    fade: 0.55 + 0.35 * ratio,
    opacity: 1,
    renderSimple: simple,
  }, skin, tuning, simple)
}

/** Small drifting prawn: curved shell, tail fan and long antennae. */
function drawShrimp(context, shrimp, palette) {
  const length = shrimp.size
  context.save()
  context.translate(shrimp.x, shrimp.y)
  context.rotate(shrimp.heading)

  context.globalAlpha = 0.9
  context.fillStyle = palette.body
  context.beginPath()
  context.moveTo(length * 0.4, -length * 0.06)
  context.bezierCurveTo(length * 0.34, -length * 0.22, length * 0.08, -length * 0.26, -length * 0.12, -length * 0.18)
  context.bezierCurveTo(-length * 0.32, -length * 0.1, -length * 0.42, -length * 0.02, -length * 0.42, length * 0.04)
  context.bezierCurveTo(-length * 0.24, length * 0.16, length * 0.04, length * 0.22, length * 0.22, length * 0.1)
  context.bezierCurveTo(length * 0.34, length * 0.04, length * 0.42, -length * 0.02, length * 0.4, -length * 0.06)
  context.closePath()
  context.fill()
  context.strokeStyle = palette.shell
  context.globalAlpha = 0.35
  context.lineWidth = Math.max(0.3, length * 0.02)
  context.stroke()

  context.globalAlpha = 0.7
  context.fillStyle = palette.shell
  context.beginPath()
  context.moveTo(-length * 0.38, length * 0.02)
  context.lineTo(-length * 0.68, -length * 0.16)
  context.lineTo(-length * 0.6, length * 0.02)
  context.lineTo(-length * 0.66, length * 0.16)
  context.closePath()
  context.fill()

  context.globalAlpha = 0.55
  context.strokeStyle = palette.detail
  context.lineWidth = Math.max(0.3, length * 0.018)
  for (let leg = 0; leg < 3; leg += 1) {
    const x = length * (0.14 - leg * 0.13)
    context.beginPath()
    context.moveTo(x, length * 0.15)
    context.lineTo(x - length * 0.05, length * 0.36)
    context.stroke()
  }

  context.globalAlpha = 0.6
  context.strokeStyle = palette.shell
  context.lineWidth = Math.max(0.3, length * 0.02)
  context.beginPath()
  context.moveTo(length * 0.36, -length * 0.04)
  context.quadraticCurveTo(length * 0.7, -length * 0.3, length * 0.82, -length * 0.08)
  context.moveTo(length * 0.36, length * 0.02)
  context.quadraticCurveTo(length * 0.62, length * 0.26, length * 0.5, length * 0.34)
  context.stroke()

  context.globalAlpha = 0.95
  context.fillStyle = palette.eye
  context.beginPath()
  context.arc(length * 0.28, -length * 0.05, Math.max(0.55, length * 0.075), 0, TAU)
  context.fill()
  context.globalAlpha = 0.8
  context.fillStyle = palette.shell
  context.beginPath()
  context.arc(length * 0.305, -length * 0.075, Math.max(0.2, length * 0.024), 0, TAU)
  context.fill()
  context.restore()
}


const FULL_TURN = Math.PI * 2

function clampFish(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function normalizeAngle(angle) {
  let normalized = angle
  while (normalized > Math.PI) normalized -= FULL_TURN
  while (normalized < -Math.PI) normalized += FULL_TURN
  return normalized
}

function steerAngle(current, target, maxStep) {
  return current + clampFish(normalizeAngle(target - current), -maxStep, maxStep)
}

function randomBetween(random, min, max) {
  return min + random() * (max - min)
}

function randomWanderSeconds(random, profile) {
  return randomBetween(random, profile.wanderMinSeconds, profile.wanderMaxSeconds)
}

function avoidanceScale(distance, radius, weight) {
  if (distance >= radius || distance <= 0.001) return 0
  return (1 - distance / radius) * weight / distance
}

function isAlive(fish) {
  return fish.alive !== false
}

function fishLevelOf(fish) {
  return fishLevelForLength(fish.length)
}

function canEat(eater, target) {
  return isAlive(eater) && isAlive(target) && fishLevelForLength(eater.length) > fishLevelForLength(target.length)
}

function createFishStates(width, height, random = Math.random, profile = OFFICIAL_FISH_PROFILE) {
  return profile.fish.map((specification, index) => ({
    ...specification,
    baseLength: specification.length,
    x: width * specification.initialX,
    y: height * specification.initialY,
    vx: Math.cos(specification.initialHeading) * specification.speed,
    vy: Math.sin(specification.initialHeading) * specification.speed,
    heading: specification.initialHeading,
    targetHeading: specification.initialHeading,
    turnRate: 0,
    tailPhase: index * Math.PI * 0.7,
    cruiseSpeed: specification.speed,
    speed: specification.speed,
    variant: specification.variant ?? 0,
    hungerElapsed: 0,
    panic: 0,
    startle: 0,
    sprintElapsed: 0,
    sprintRest: 0,
    gulp: 0,
    biteCooldown: 0,
    satiety: 0,
    wanderRemaining: randomWanderSeconds(random, profile),
    protectedRemaining: 0,
    threatNear: false,
    fade: 1,
    alive: true,
    eaten: false,
    dead: false,
    renderSimple: false,
    active: false,
  }))
}

function spawnShrimp(world, width, height, random, profile, countEvent = true) {
  const margin = profile.shrimp.margin
  const shrimp = {
    id: `shrimp-${world.nextShrimpId}`,
    size: profile.shrimp.length * (0.8 + random() * 0.4),
    baseHeading: random() * FULL_TURN,
    heading: 0,
    phase: random() * FULL_TURN,
    alive: true,
    x: margin + random() * Math.max(1, width - margin * 2),
    y: margin + random() * Math.max(1, height - margin * 2),
  }
  world.nextShrimpId += 1
  shrimp.heading = shrimp.baseHeading + Math.sin(shrimp.phase) * 0.6
  world.shrimps.push(shrimp)
  if (countEvent) world.events.spawnedShrimpTotal += 1
  return shrimp
}

function createFishWorld(width, height, random = Math.random, profile = OFFICIAL_FISH_PROFILE) {
  const world = {
    shrimps: [],
    corpses: [],
    l1SpawnTimer: null,
    shrimpSpawnTimer: null,
    pressureState: 'normal',
    pressureFactor: 1,
    nextL1Id: 1,
    nextShrimpId: 1,
    events: {
      evolvedTotal: 0,
      eatenTotal: 0,
      starvedTotal: 0,
      spawnedL1Total: 0,
      spawnedShrimpTotal: 0,
    },
  }
  for (let index = 0; index < profile.shrimp.count; index += 1) {
    spawnShrimp(world, width, height, random, profile, false)
  }
  return world
}

function collectGroups(fishes) {
  const groups = new Map()
  for (const fish of fishes) {
    if (!isAlive(fish) || fish.group === 'solitary') continue
    let stats = groups.get(fish.group)
    if (stats === undefined) {
      stats = { x: 0, y: 0, cos: 0, sin: 0, count: 0 }
      groups.set(fish.group, stats)
    }
    stats.x += fish.x
    stats.y += fish.y
    stats.cos += Math.cos(fish.heading)
    stats.sin += Math.sin(fish.heading)
    stats.count += 1
  }
  for (const stats of groups.values()) {
    stats.x /= stats.count
    stats.y /= stats.count
    const magnitude = Math.hypot(stats.cos, stats.sin)
    if (magnitude > 0.0001) {
      stats.cos /= magnitude
      stats.sin /= magnitude
    } else {
      stats.cos = 1
      stats.sin = 0
    }
  }
  return groups
}

function nearestThreat(fish, fishes, radius) {
  const level = fishLevelForLength(fish.length)
  let nearest = null
  let nearestDistance = radius
  for (const other of fishes) {
    if (other === fish || !isAlive(other)) continue
    if (fishLevelForLength(other.length) <= level) continue
    const distance = Math.hypot(other.x - fish.x, other.y - fish.y)
    if (distance < nearestDistance) {
      nearest = other
      nearestDistance = distance
    }
  }
  return nearest
}

function nearestPrey(fish, fishes, radius) {
  const level = fishLevelForLength(fish.length)
  let nearest = null
  let nearestDistance = radius
  for (const other of fishes) {
    if (other === fish || !isAlive(other)) continue
    if (other.protectedRemaining > 0) continue
    if (fishLevelForLength(other.length) >= level) continue
    const distance = Math.hypot(other.x - fish.x, other.y - fish.y)
    if (distance < nearestDistance) {
      nearest = other
      nearestDistance = distance
    }
  }
  return nearest
}

function nearestShrimp(fish, shrimps, radius) {
  let nearest = null
  let nearestDistance = radius
  for (const shrimp of shrimps) {
    if (!shrimp.alive) continue
    const distance = Math.hypot(shrimp.x - fish.x, shrimp.y - fish.y)
    if (distance < nearestDistance) {
      nearest = shrimp
      nearestDistance = distance
    }
  }
  return nearest
}

function nearestCorpse(fish, corpses, radius) {
  let nearest = null
  let nearestDistance = radius
  for (const corpse of corpses) {
    if (corpse.biomass <= 0) continue
    const distance = Math.hypot(corpse.x - fish.x, corpse.y - fish.y)
    if (distance < nearestDistance) {
      nearest = corpse
      nearestDistance = distance
    }
  }
  return nearest
}

function countHighLevel(fishes) {
  let count = 0
  for (const fish of fishes) {
    if (isAlive(fish) && fishLevelForLength(fish.length) >= 2) count += 1
  }
  return count
}

function countLowLevel(fishes) {
  let count = 0
  for (const fish of fishes) {
    if (isAlive(fish) && fishLevelForLength(fish.length) === 1) count += 1
  }
  return count
}

function updatePressure(world, fishes, profile) {
  const high = countHighLevel(fishes)
  const carrying = profile.carrying
  let state = world.pressureState
  if (state === 'normal') {
    if (high >= carrying.comfort) state = 'pressure'
  } else if (state === 'pressure') {
    if (high >= carrying.emergency) state = 'emergency'
    else if (high <= carrying.release) state = 'normal'
  } else if (high <= carrying.recover) {
    state = high <= carrying.release ? 'normal' : 'pressure'
  }
  world.pressureState = state
  world.pressureFactor = state === 'normal' ? 1 : state === 'pressure' ? carrying.pressureFactor : carrying.emergencyFactor
  return high
}

function pickEdgeSpawn(fishes, world, width, height, random, profile) {
  const candidatesPerEdge = profile.population.spawnEdgeCandidates
  const pad = 20
  const candidates = []
  for (let edge = 0; edge < 4; edge += 1) {
    for (let k = 0; k < candidatesPerEdge; k += 1) {
      const t = random()
      let x
      let y
      if (edge === 0) { x = pad + t * Math.max(1, width - pad * 2); y = pad }
      else if (edge === 1) { x = width - pad; y = pad + t * Math.max(1, height - pad * 2) }
      else if (edge === 2) { x = pad + t * Math.max(1, width - pad * 2); y = height - pad }
      else { x = pad; y = pad + t * Math.max(1, height - pad * 2) }
      let higherMin = 2000
      let mateMin = 2000
      for (const fish of fishes) {
        if (!isAlive(fish)) continue
        const distance = Math.hypot(x - fish.x, y - fish.y)
        if (fishLevelForLength(fish.length) >= 2 && distance < higherMin) higherMin = distance
        if (fish.group === 'school' && distance < mateMin) mateMin = distance
      }
      let shrimpMin = 2000
      for (const shrimp of world.shrimps) {
        if (!shrimp.alive) continue
        const distance = Math.hypot(x - shrimp.x, y - shrimp.y)
        if (distance < shrimpMin) shrimpMin = distance
      }
      candidates.push({
        edge, x, y,
        higherMin,
        shrimpMin,
        mateMin,
        centerDist: Math.hypot(x - width * 0.5, y - height * 0.5),
      })
    }
  }
  let best = candidates[0]
  for (let index = 1; index < candidates.length; index += 1) {
    const candidate = candidates[index]
    const higherDelta = candidate.higherMin - best.higherMin
    if (higherDelta > 1e-9) best = candidate
    else if (Math.abs(higherDelta) <= 1e-9) {
      if (candidate.shrimpMin < best.shrimpMin - 1e-9) best = candidate
      else if (Math.abs(candidate.shrimpMin - best.shrimpMin) <= 1e-9) {
        if (candidate.mateMin < best.mateMin - 1e-9) best = candidate
        else if (Math.abs(candidate.mateMin - best.mateMin) <= 1e-9 && candidate.centerDist < best.centerDist) best = candidate
      }
    }
  }
  return best
}

function spawnL1(world, fishes, width, height, random, profile) {
  const population = profile.population
  const spawn = pickEdgeSpawn(fishes, world, width, height, random, profile)
  const headingByEdge = [Math.PI / 2, Math.PI, -Math.PI / 2, 0]
  const heading = normalizeAngle(headingByEdge[spawn.edge] + (random() - 0.5) * 0.3)
  const length = randomBetween(random, population.l1MinLength, population.l1MaxLength)
  const speed = randomBetween(random, population.l1MinSpeed, population.l1MaxSpeed)
  const fish = {
    id: `l1-${world.nextL1Id}`,
    group: 'school',
    length,
    baseLength: length,
    speed,
    maxTurnRate: population.l1TurnRate,
    tailFrequency: randomBetween(random, population.l1TailMin, population.l1TailMax),
    swimAmplitude: randomBetween(random, population.l1SwimMin, population.l1SwimMax),
    variant: random() < 0.5 ? 0 : 1,
    x: spawn.x,
    y: spawn.y,
    heading,
    targetHeading: heading,
    vx: Math.cos(heading) * speed,
    vy: Math.sin(heading) * speed,
    turnRate: 0,
    tailPhase: random() * FULL_TURN,
    cruiseSpeed: speed,
    hungerElapsed: 0,
    panic: 0,
    startle: 0,
    sprintElapsed: 0,
    sprintRest: 0,
    gulp: 0,
    biteCooldown: 0,
    satiety: 0,
    wanderRemaining: randomWanderSeconds(random, profile),
    protectedRemaining: population.spawnProtectionSeconds,
    threatNear: false,
    fade: 0,
    alive: true,
    eaten: false,
    dead: false,
    renderSimple: false,
    active: false,
  }
  world.nextL1Id += 1
  fishes.push(fish)
  world.events.spawnedL1Total += 1
  return fish
}

function tickSpawners(world, fishes, width, height, delta, random, profile) {
  const population = profile.population
  const l1Count = countLowLevel(fishes)
  if (l1Count >= population.l1Max || fishes.length >= population.totalFishCap) {
    world.l1SpawnTimer = null
  } else if (world.l1SpawnTimer === null) {
    const raw = l1Count < population.l1Min ? population.l1EmergencyInterval : population.l1NormalInterval
    world.l1SpawnTimer = randomBetween(random, raw[0], raw[1]) * world.pressureFactor
  } else {
    world.l1SpawnTimer -= delta
    if (world.l1SpawnTimer <= 0) {
      spawnL1(world, fishes, width, height, random, profile)
      world.l1SpawnTimer = null
    }
  }

  const shrimp = profile.shrimp
  if (world.shrimps.length >= shrimp.maxCount) {
    world.shrimpSpawnTimer = null
  } else if (world.shrimpSpawnTimer === null) {
    const raw = world.shrimps.length < shrimp.minCount ? shrimp.emergencyInterval : shrimp.normalInterval
    world.shrimpSpawnTimer = randomBetween(random, raw[0], raw[1])
  } else {
    world.shrimpSpawnTimer -= delta
    if (world.shrimpSpawnTimer <= 0) {
      spawnShrimp(world, width, height, random, profile)
      world.shrimpSpawnTimer = null
    }
  }
}

function advanceWorld(world, fishes, width, height, delta, random, profile) {
  updatePressure(world, fishes, profile)
  const decay = world.pressureState === 'emergency'
    ? profile.corpse.emergencyDecaySeconds
    : profile.corpse.decaySeconds
  for (let index = world.corpses.length - 1; index >= 0; index -= 1) {
    const corpse = world.corpses[index]
    corpse.age = (corpse.age ?? 0) + delta
    corpse.phase += delta * 0.6
    if (corpse.age >= decay) world.corpses.splice(index, 1)
  }
  const margin = profile.shrimp.margin
  const maxX = Math.max(margin, width - margin)
  const maxY = Math.max(margin, height - margin)
  for (const shrimp of world.shrimps) {
    shrimp.phase += delta * 1.6
    shrimp.heading = shrimp.baseHeading + Math.sin(shrimp.phase) * 0.6
    shrimp.x += Math.cos(shrimp.heading) * profile.shrimp.speed * delta
    shrimp.y += Math.sin(shrimp.heading) * profile.shrimp.speed * delta
    if (shrimp.x < margin || shrimp.x > maxX) {
      shrimp.baseHeading = Math.PI - shrimp.baseHeading
      shrimp.x = clampFish(shrimp.x, Math.min(margin, maxX), maxX)
    }
    if (shrimp.y < margin || shrimp.y > maxY) {
      shrimp.baseHeading = -shrimp.baseHeading
      shrimp.y = clampFish(shrimp.y, Math.min(margin, maxY), maxY)
    }
  }
  tickSpawners(world, fishes, width, height, delta, random, profile)
}

function isOversize(fish, width, height, profile) {
  return fish.length >= Math.min(width, height) - 2 * profile.boundaryPadding
}

function applyBoundary(fish, width, height, profile) {
  if (isOversize(fish, width, height, profile)) {
    fish.x = clampFish(fish.x, 0, width)
    fish.y = clampFish(fish.y, 0, height)
    return
  }
  const margin = fish.length * 0.5 + profile.boundaryPadding
  const maxX = Math.max(margin, width - margin)
  const maxY = Math.max(margin, height - margin)
  if (fish.x < margin) {
    fish.x = margin + (margin - fish.x)
    fish.heading = Math.PI - fish.heading
    fish.targetHeading = fish.heading
  } else if (fish.x > maxX) {
    fish.x = maxX - (fish.x - maxX)
    fish.heading = Math.PI - fish.heading
    fish.targetHeading = fish.heading
  }
  if (fish.y < margin) {
    fish.y = margin + (margin - fish.y)
    fish.heading = -fish.heading
    fish.targetHeading = fish.heading
  } else if (fish.y > maxY) {
    fish.y = maxY - (fish.y - maxY)
    fish.heading = -fish.heading
    fish.targetHeading = fish.heading
  }
  fish.heading = normalizeAngle(fish.heading)
  fish.targetHeading = normalizeAngle(fish.targetHeading)
}

function pushEffect(effects, profile, effect) {
  if (effects === null) return
  if (effects.length >= profile.effects.maxBites) effects.shift()
  effects.push(effect)
}

function eatPrey(predator, prey, world, profile, effects) {
  const beforeLevel = fishLevelForLength(predator.length)
  prey.alive = false
  prey.eaten = true
  const gain = Math.max(profile.growth.minFromPrey, profile.growth.fromPreyFactor * prey.length)
  predator.length += gain
  predator.hungerElapsed = 0
  predator.satiety = profile.hunting.satietySeconds ?? 0
  predator.gulp = 1
  predator.sprintElapsed = 0
  predator.sprintRest = 0
  predator.ateThisFrame = true
  if (world !== null) {
    world.events.eatenTotal += 1
    if (fishLevelForLength(predator.length) > beforeLevel) world.events.evolvedTotal += 1
  }
  pushEffect(effects, profile, {
    x: prey.x, y: prey.y, life: 0, maxLife: profile.effects.biteSeconds, size: prey.length * 0.32,
  })
}

function eatShrimp(fish, shrimp, world, profile) {
  if (!shrimp || !shrimp.alive) return
  const beforeLevel = fishLevelForLength(fish.length)
  shrimp.alive = false
  fish.length += profile.growth.perShrimp
  fish.hungerElapsed = 0
  fish.gulp = 1
  fish.ateThisFrame = true
  if (world !== null) {
    const index = world.shrimps.indexOf(shrimp)
    if (index !== -1) world.shrimps.splice(index, 1)
    if (fishLevelForLength(fish.length) > beforeLevel) world.events.evolvedTotal += 1
  }
}

function biteCorpse(fish, corpse, world, profile) {
  if (!corpse || corpse.biomass <= 0) return
  const beforeLevel = fishLevelForLength(fish.length)
  corpse.biomass -= 1
  fish.length += profile.growth.perCorpseBite
  fish.hungerElapsed = 0
  fish.gulp = 1
  fish.satiety = profile.hunting.satietySeconds ?? 0
  fish.biteCooldown = profile.feeding.corpseBiteCooldown
  fish.ateThisFrame = true
  if (world !== null) {
    if (corpse.biomass <= 0) {
      const index = world.corpses.indexOf(corpse)
      if (index !== -1) world.corpses.splice(index, 1)
    }
    if (fishLevelForLength(fish.length) > beforeLevel) world.events.evolvedTotal += 1
  }
}

function starveFish(fish, world, random, profile, effects) {
  fish.alive = false
  fish.dead = true
  if (world !== null) {
    world.events.starvedTotal += 1
    const biomass = Math.max(profile.corpse.biomassMin, Math.round(fish.length * profile.corpse.biomassFactor))
    world.corpses.push({
      x: fish.x,
      y: fish.y,
      heading: fish.heading,
      length: fish.length,
      level: fishLevelForLength(fish.length),
      variant: fish.variant ?? 0,
      biomass,
      maxBiomass: biomass,
      phase: random() * FULL_TURN,
      age: 0,
    })
    if (world.corpses.length > profile.corpse.maxCount) {
      let oldest = 0
      for (let index = 1; index < world.corpses.length; index += 1) {
        if ((world.corpses[index].age ?? 0) > (world.corpses[oldest].age ?? 0)) oldest = index
      }
      world.corpses.splice(oldest, 1)
    }
  }
  pushEffect(effects, profile, {
    x: fish.x, y: fish.y, life: 0, maxLife: profile.effects.deathSeconds, size: fish.length * 0.45,
  })
}

function lookupFood(level, fish, fishes, world, profile) {
  let prey = null
  let preyDistance = 0
  let corpse = null
  let shrimp = null
  let food = null
  if (level === 1) {
    if (world !== null) {
      shrimp = nearestShrimp(fish, world.shrimps, profile.feeding.shrimpDetectRadius)
      if (shrimp !== null) {
        food = { kind: 'shrimp', entity: shrimp, distance: Math.hypot(shrimp.x - fish.x, shrimp.y - fish.y) }
      }
    }
  } else if ((fish.satiety ?? 0) > 0) {
    return { prey: null, preyDistance: 0, corpse: null, shrimp: null, food: null }
  } else {
    prey = nearestPrey(fish, fishes, profile.hunting.huntRadius)
    if (prey !== null) {
      preyDistance = Math.hypot(prey.x - fish.x, prey.y - fish.y)
    } else if (world !== null) {
      corpse = nearestCorpse(fish, world.corpses, profile.feeding.corpseDetectRadius)
      if (corpse !== null) {
        food = { kind: 'corpse', entity: corpse, distance: Math.hypot(corpse.x - fish.x, corpse.y - fish.y) }
      }
    }
  }
  return { prey, preyDistance, corpse, shrimp, food }
}

function advanceFishSchool(
  fishes,
  pointer,
  width,
  height,
  deltaSeconds,
  random = Math.random,
  profile = OFFICIAL_FISH_PROFILE,
  effects = null,
  world = null,
) {
  const delta = clampFish(deltaSeconds, 0, 0.05)
  const schooling = profile.schooling
  const huntingProfile = profile.hunting
  const feeding = profile.feeding

  if (effects !== null) {
    for (let index = effects.length - 1; index >= 0; index -= 1) {
      effects[index].life += delta
      if (effects[index].life >= effects[index].maxLife) effects.splice(index, 1)
    }
  }

  if (world !== null) {
    advanceWorld(world, fishes, width, height, delta, random, profile)
  }

  const groups = collectGroups(fishes)
  let pointerScare = false
  if (pointer?.active === true) {
    const school = groups.get('school')
    pointerScare = school !== undefined
      && Math.hypot(pointer.x - school.x, pointer.y - school.y) < schooling.pointerScareRadius
  }

  for (let index = 0; index < fishes.length; index += 1) {
    const fish = fishes[index]
    if (!isAlive(fish)) continue
    fish.ateThisFrame = false
    const level = fishLevelForLength(fish.length)

    fish.fade = Math.min(1, fish.fade + delta / profile.population.fadeSeconds)
    fish.protectedRemaining = Math.max(0, fish.protectedRemaining - delta)
    fish.gulp = Math.max(0, fish.gulp - delta * 1.4)
    fish.biteCooldown = Math.max(0, fish.biteCooldown - delta)
    fish.satiety = Math.max(0, (fish.satiety ?? 0) - delta)
    fish.hungerElapsed += delta
    fish.wanderRemaining -= delta
    if (fish.wanderRemaining <= 0) {
      fish.targetHeading = normalizeAngle(fish.heading + (random() - 0.5) * profile.wanderAngle)
      fish.wanderRemaining = randomWanderSeconds(random, profile)
    }

    /* Threat: any strictly higher-level living fish entering the flee radius. */
    const threat = nearestThreat(fish, fishes, schooling.fleeRadius)
    const threatNear = threat !== null
    if (threatNear && !fish.threatNear) {
      fish.panic = schooling.panicSeconds
      fish.startle = schooling.startleSeconds
    }
    fish.threatNear = threatNear

    const pointerDistance = pointer?.active === true
      ? Math.hypot(fish.x - pointer.x, fish.y - pointer.y)
      : Infinity
    const pointerFleeing = pointerDistance < schooling.pointerFleeRadius
    const pointerScared = pointerScare && fish.group === 'school'
    if (pointerFleeing || pointerScared) {
      fish.startle = Math.max(fish.startle, schooling.startleSeconds)
      fish.panic = Math.max(fish.panic, schooling.pointerPanicSeconds)
    }
    fish.panic = Math.max(0, fish.panic - delta)
    fish.startle = Math.max(0, fish.startle - delta)

    const targets = lookupFood(level, fish, fishes, world, profile)
    const prey = targets.prey
    const hunting = prey !== null
    const food = targets.food
    const targetDistance = targets.preyDistance

    let desiredX = Math.cos(fish.targetHeading)
    let desiredY = Math.sin(fish.targetHeading)
    desiredX += (Math.cos(fish.heading) < 0 ? -1 : 1)
      * schooling.horizontalBias
      * (hunting ? 0.6 : 1)

    if (hunting) {
      const distance = Math.max(0.001, targetDistance)
      desiredX = ((prey.x - fish.x) / distance) * huntingProfile.chaseDesire
      desiredY = ((prey.y - fish.y) / distance) * huntingProfile.chaseDesire
    }

    /* Group cohesion & alignment. */
    const panicScale = fish.panic > 0 ? schooling.panicCohesionScale : 1
    const stats = groups.get(fish.group)
    const paired = fish.group === 'pair'
    const alignmentWeight = (paired ? schooling.pairAlignmentWeight : schooling.alignmentWeight) * panicScale
    const cohesionWeight = (paired ? schooling.pairCohesionWeight : schooling.cohesionWeight) * panicScale
    if (stats !== undefined && stats.count > 1) {
      desiredX += stats.cos * alignmentWeight
      desiredY += stats.sin * alignmentWeight
      const toCentreX = stats.x - fish.x
      const toCentreY = stats.y - fish.y
      const centreDistance = Math.hypot(toCentreX, toCentreY)
      if (centreDistance > 1) {
        const cohesionScale = Math.max(0.15, Math.min(2.2, centreDistance / 70))
        desiredX += (toCentreX / centreDistance) * cohesionWeight * cohesionScale
        desiredY += (toCentreY / centreDistance) * cohesionWeight * cohesionScale
      }
    }

    /* Separation from every other living fish. */
    for (const other of fishes) {
      if (other === fish || !isAlive(other)) continue
      const dx = fish.x - other.x
      const dy = fish.y - other.y
      const distance = Math.hypot(dx, dy)
      if (distance <= 0.001) continue
      const personalSpace = Math.max(
        12,
        (fish.length + other.length) * 0.5 * schooling.personalSpaceFactor,
      )
      let weight = 0
      if (distance < personalSpace) {
        weight = (personalSpace / distance - 1) * schooling.separationStrength
      } else if (distance < schooling.separationRadius) {
        weight = (1 - distance / schooling.separationRadius) * schooling.separationWeight * 2
      }
      if (weight > 0) {
        desiredX += (dx / distance) * weight
        desiredY += (dy / distance) * weight
      }
    }

    if (threat !== null) {
      const dx = fish.x - threat.x
      const dy = fish.y - threat.y
      const distance = Math.max(0.001, Math.hypot(dx, dy))
      const weight = (1 - distance / schooling.fleeRadius) ** 2 * schooling.fleeWeight / distance
      desiredX += dx * weight
      desiredY += dy * weight
    }

    if (food !== null && !hunting) {
      const entity = food.entity
      const distance = Math.max(0.001, food.distance)
      desiredX += ((entity.x - fish.x) / distance) * feeding.foodWeight
      desiredY += ((entity.y - fish.y) / distance) * feeding.foodWeight
    }

    const oversize = isOversize(fish, width, height, profile)
    if (!oversize) {
      const margin = fish.length * 0.5 + profile.boundaryPadding
      const lookAhead = profile.boundaryLookAhead
      if (fish.x < margin + lookAhead) {
        desiredX += (1 - (fish.x - margin) / lookAhead) * profile.boundaryWeight
      } else if (fish.x > width - margin - lookAhead) {
        desiredX -= (1 - (width - margin - fish.x) / lookAhead) * profile.boundaryWeight
      }
      if (fish.y < margin + lookAhead) {
        desiredY += (1 - (fish.y - margin) / lookAhead) * profile.boundaryWeight
      } else if (fish.y > height - margin - lookAhead) {
        desiredY -= (1 - (height - margin - fish.y) / lookAhead) * profile.boundaryWeight
      }
    }

    if (pointer?.active === true) {
      const dx = fish.x - pointer.x
      const dy = fish.y - pointer.y
      const distance = Math.max(0.001, Math.hypot(dx, dy))
      if (distance < schooling.pointerFleeRadius) {
        const weight = (1 - distance / schooling.pointerFleeRadius) ** 2 * schooling.pointerFleeWeight / distance
        desiredX += dx * weight
        desiredY += dy * weight
      }
      if (pointerScare && fish.group === 'school') {
        desiredX += (dx / distance) * schooling.pointerEscapeWeight
        desiredY += (dy / distance) * schooling.pointerEscapeWeight
      }
      const scale = avoidanceScale(distance, profile.mouseAvoidRadius, profile.mouseAvoidWeight)
      desiredX += dx * scale
      desiredY += dy * scale
    }

    const desiredHeading = Math.atan2(desiredY, desiredX)
    const previousHeading = fish.heading
    const turnLimit = (fish.maxTurnRate ?? profile.maxTurnRate)
      * (fish.panic > 0 ? schooling.fleeTurnBoost : 1)
    fish.heading = steerAngle(fish.heading, desiredHeading, turnLimit * delta)
    fish.turnRate = clampFish(
      normalizeAngle(fish.heading - previousHeading) / Math.max(delta, 1 / 240),
      -8,
      8,
    )

    const effectiveCruise = fish.cruiseSpeed * (1 + profile.speed.levelGain * (level - 1))
    let targetSpeed = effectiveCruise
    let acceleration = 3
    const preyStillValid = hunting && prey !== null && isAlive(prey) && prey.protectedRemaining <= 0
      && fishLevelForLength(fish.length) > fishLevelForLength(prey.length)
    if (level > 1 && preyStillValid) {
      if (targetDistance < huntingProfile.sprintRadius) {
        if (fish.sprintRest > 0) {
          fish.sprintRest = Math.max(0, fish.sprintRest - delta)
        } else {
          targetSpeed = effectiveCruise * huntingProfile.sprintSpeed
          acceleration = huntingProfile.sprintAcceleration
          fish.sprintElapsed += delta
          if (fish.sprintElapsed >= huntingProfile.sprintStaminaSeconds) {
            fish.sprintElapsed = 0
            fish.sprintRest = huntingProfile.sprintRecoverySeconds
          }
        }
      } else {
        fish.sprintElapsed = Math.max(0, fish.sprintElapsed - delta * 0.7)
        fish.sprintRest = Math.max(0, fish.sprintRest - delta)
      }
    } else if (fish.panic > 0) {
      targetSpeed = effectiveCruise
        * (fish.startle > 0 ? schooling.startleSpeedBoost : schooling.panicSpeedBoost)
      acceleration = fish.startle > 0 ? 8 : 4
      fish.sprintElapsed = Math.max(0, fish.sprintElapsed - delta * 0.7)
      fish.sprintRest = Math.max(0, fish.sprintRest - delta)
    } else if (food !== null) {
      targetSpeed = effectiveCruise * feeding.rushSpeed
      fish.sprintElapsed = Math.max(0, fish.sprintElapsed - delta * 0.7)
      fish.sprintRest = Math.max(0, fish.sprintRest - delta)
    } else {
      fish.sprintElapsed = Math.max(0, fish.sprintElapsed - delta * 0.7)
      fish.sprintRest = Math.max(0, fish.sprintRest - delta)
    }

    fish.speed += (targetSpeed - fish.speed) * Math.min(1, delta * acceleration)
    fish.vx = Math.cos(fish.heading) * fish.speed
    fish.vy = Math.sin(fish.heading) * fish.speed
    fish.x += fish.vx * delta
    fish.y += fish.vy * delta
    applyBoundary(fish, width, height, profile)
    fish.vx = Math.cos(fish.heading) * fish.speed
    fish.vy = Math.sin(fish.heading) * fish.speed
    fish.tailPhase += delta * fish.tailFrequency * FULL_TURN
      * (0.9 + 0.25 * (fish.speed / Math.max(1, effectiveCruise)))

    /* Interactions after movement. */
    if (level > 1 && preyStillValid && prey.alive && prey.protectedRemaining <= 0
      && fishLevelForLength(fish.length) > fishLevelForLength(prey.length)) {
      const biteDistance = huntingProfile.biteRadius + prey.length * huntingProfile.biteLengthFactor
      const mouthX = fish.x + Math.cos(fish.heading) * fish.length * huntingProfile.mouthLengthFactor
      const mouthY = fish.y + Math.sin(fish.heading) * fish.length * huntingProfile.mouthLengthFactor
      if (Math.hypot(prey.x - mouthX, prey.y - mouthY) <= biteDistance) {
        eatPrey(fish, prey, world, profile, effects)
      }
    } else if (food !== null && world !== null) {
      const entity = food.entity
      if (food.kind === 'shrimp' && fishLevelForLength(fish.length) === 1) {
        if (entity.alive) {
          const distance = Math.hypot(entity.x - fish.x, entity.y - fish.y)
          const eatDistance = fish.length * feeding.shrimpEatLengthFactor + entity.size
          if (distance <= eatDistance) eatShrimp(fish, entity, world, profile)
        }
      } else if (food.kind === 'corpse' && fishLevelForLength(fish.length) > 1
        && entity.biomass > 0 && fish.biteCooldown <= 0) {
        const distance = Math.hypot(entity.x - fish.x, entity.y - fish.y)
        const biteDistance = entity.length * feeding.corpseBiteRadiusFactor + fish.length * 0.25
        if (distance <= biteDistance) biteCorpse(fish, entity, world, profile)
      }
    }

    if (fish.alive && fish.hungerElapsed >= profile.starvation.seconds) {
      starveFish(fish, world, random, profile, effects)
    }
  }

  for (let index = fishes.length - 1; index >= 0; index -= 1) {
    if (!isAlive(fishes[index])) fishes.splice(index, 1)
  }
  return fishes
}

/* ---------------------- performance quality governor ---------------------- */

function createQualityGovernor(profile = OFFICIAL_FISH_PROFILE) {
  const config = profile.performance
  const samples = []
  let level = 0
  let degradeHold = 0
  let recoverHold = 0
  let cooldown = 0

  const metrics = () => {
    if (samples.length === 0) return { avg: 0, p95: 0 }
    let sum = 0
    for (const value of samples) sum += value
    const sorted = samples.slice().sort((a, b) => a - b)
    const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil(sorted.length * 0.95) - 1))
    return { avg: sum / samples.length, p95: sorted[index] }
  }

  return {
    get level() { return level },
    get fps() { return config.qualityLevels[level].fps },
    get maxPixelRatio() { return config.qualityLevels[level].maxPixelRatio },
    get simplified() { return config.qualityLevels[level].simplified },
    record(costMs, deltaSeconds = 1 / 30) {
      const delta = clampFish(deltaSeconds, 0, 0.05)
      samples.push(costMs)
      if (samples.length > config.sampleCount) samples.shift()
      if (cooldown > 0) {
        cooldown = Math.max(0, cooldown - delta)
        return level
      }
      if (samples.length < config.minSamples) return level
      const { avg, p95 } = metrics()
      const bad = avg > config.degradeAvgMs || p95 > config.degradeP95Ms
      const good = avg < config.recoverAvgMs
      if (bad) {
        recoverHold = 0
        if (level >= config.qualityLevels.length - 1) {
          degradeHold = 0
        } else {
          degradeHold += delta
          if (degradeHold >= config.degradeHoldSeconds) {
            level += 1
            degradeHold = 0
            cooldown = config.cooldownSeconds
            samples.length = 0
          }
        }
      } else if (good) {
        degradeHold = 0
        if (level <= 0) {
          recoverHold = 0
        } else {
          recoverHold += delta
          if (recoverHold >= config.recoverHoldSeconds) {
            level -= 1
            recoverHold = 0
            cooldown = config.cooldownSeconds
            samples.length = 0
          }
        }
      } else {
        degradeHold = 0
        recoverHold = 0
      }
      return level
    },
    diagnostics() {
      const { avg, p95 } = metrics()
      const entry = config.qualityLevels[level]
      return {
        frameCostAvgMs: Math.round(avg * 100) / 100,
        frameCostP95Ms: Math.round(p95 * 100) / 100,
        effectiveFps: entry.fps,
        qualityLevel: level,
      }
    },
    reset() {
      level = 0
      degradeHold = 0
      recoverHold = 0
      cooldown = 0
      samples.length = 0
    },
  }
}

/* -------------------------- official fish school -------------------------- */

function drawBiteEffects(context, effects) {
  for (const effect of effects) {
    const progress = Math.min(1, effect.life / effect.maxLife)
    const radius = effect.size + progress * 20
    context.globalAlpha = (1 - progress) * 0.55
    context.strokeStyle = '#dff2ff'
    context.lineWidth = 1.1
    context.beginPath()
    context.arc(effect.x, effect.y, radius, 0, FULL_TURN)
    context.stroke()
    context.beginPath()
    context.arc(effect.x, effect.y, radius * 0.55, 0, FULL_TURN)
    context.stroke()
  }
  context.globalAlpha = 1
}

function makeFishCanvas() {
  const canvas = document.createElement('canvas')
  canvas.className = 'dsh-harness-official-fish'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.appendChild(canvas)
  return canvas
}

function createOfficialFishSchool(
  reducedMotion,
  interactionSources,
  profile = OFFICIAL_FISH_PROFILE,
  random = Math.random,
) {
  const canvas = makeFishCanvas()
  const context = canvas.getContext('2d')
  if (context === null) {
    canvas.remove()
    return {
      setEnabled() {},
      getDiagnostics: () => ({
        activeEmitterCount: interactionSources.getActiveCount(),
        fishCount: 0,
        l1Count: 0,
        highLevelCount: 0,
        shrimpCount: 0,
        corpseCount: 0,
        levelHistogram: {},
        fishes: [],
        renderer: 'none',
        enabled: false,
        qualityLevel: 0,
        pressureState: 'normal',
        pressureFactor: 1,
        perf: { frameCostAvgMs: 0, frameCostP95Ms: 0, effectiveFps: 0, qualityLevel: 0 },
      }),
      destroy() {},
    }
  }

  const governor = createQualityGovernor(profile)
  const finePointerQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)')
  let fishes = []
  let world = null
  let bites = []
  let width = 0
  let height = 0
  let pixelRatio = 1
  let enabled = false
  let visible = true
  let pageVisible = document.visibilityState === 'visible'
  let frame = 0
  let resizeTimer = 0
  let lastFrameTime = 0
  let renderedFrames = 0
  const pointer = { x: 0, y: 0, active: false }
  const nowMs = () => (typeof performance !== 'undefined' && typeof performance.now === 'function'
    ? performance.now()
    : Date.now())

  const canShow = () => (
    enabled
    && width >= profile.minWidth
    && finePointerQuery?.matches !== false
  )
  const canAnimate = () => canShow() && visible && pageVisible && !reducedMotion

  const draw = () => {
    context.clearRect(0, 0, width, height)
    if (!canShow()) return
    const simple = governor.simplified
    if (world !== null) {
      for (const shrimp of world.shrimps) {
        if (shrimp.alive) drawShrimp(context, shrimp, profile.shrimp.palette)
      }
      for (const corpse of world.corpses) drawFishCorpse(context, corpse, simple)
    }
    for (const fish of fishes) {
      if (!fish.alive) continue
      fish.renderSimple = simple
      drawOfficialFish(context, fish)
    }
    drawBiteEffects(context, bites)
  }

  const publish = (active) => {
    let largest = null
    let fishCount = 0
    let centreX = 0
    let centreY = 0
    let velocityX = 0
    let velocityY = 0

    for (const fish of fishes) {
      const alive = active && fish.alive !== false
      fish.active = alive
      if (!alive) continue
      fishCount += 1
      centreX += fish.x
      centreY += fish.y
      velocityX += fish.vx
      velocityY += fish.vy
      if (largest === null || fish.length > largest.length) largest = fish
    }

    interactionSources.updateFishSource(0, largest ?? {
      x: width * 0.5,
      y: height * 0.5,
      vx: 0,
      vy: 0,
      active: false,
    }, width, height)
    interactionSources.updateFishSource(1, {
      x: fishCount > 0 ? centreX / fishCount : width * 0.5,
      y: fishCount > 0 ? centreY / fishCount : height * 0.5,
      vx: fishCount > 0 ? velocityX / fishCount : 0,
      vy: fishCount > 0 ? velocityY / fishCount : 0,
      active: active && fishCount > 0,
    }, width, height)
    interactionSources.commitFishSources()
  }

  const stopSources = () => {
    for (const fish of fishes) fish.active = false
    bites.length = 0
    interactionSources.clearFishSources()
  }

  const rebuild = () => {
    const nextWidth = Math.max(1, window.innerWidth)
    const nextHeight = Math.max(1, window.innerHeight)
    const nextPixelRatio = Math.min(
      window.devicePixelRatio || 1,
      governor.maxPixelRatio,
      profile.maxPixelRatio,
    )
    if (nextWidth === width && nextHeight === height && nextPixelRatio === pixelRatio) return false
    const sizeChanged = nextWidth !== width || nextHeight !== height
    width = nextWidth
    height = nextHeight
    pixelRatio = nextPixelRatio
    if (sizeChanged) governor.reset()
    canvas.width = Math.round(width * pixelRatio)
    canvas.height = Math.round(height * pixelRatio)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    if (fishes.length === 0) fishes = createFishStates(width, height, random, profile)
    if (world === null) world = createFishWorld(width, height, random, profile)
    const shortSide = Math.min(width, height)
    const pad = profile.boundaryPadding
    for (const fish of fishes) {
      if (!fish.alive) continue
      if (fish.length >= shortSide - 2 * pad) {
        fish.x = clampFish(fish.x, 0, width)
        fish.y = clampFish(fish.y, 0, height)
      } else {
        const margin = fish.length * 0.5 + pad
        fish.x = clampFish(fish.x, margin, Math.max(margin, width - margin))
        fish.y = clampFish(fish.y, margin, Math.max(margin, height - margin))
      }
    }
    for (const shrimp of world.shrimps) {
      shrimp.x = clampFish(shrimp.x, 16, Math.max(16, width - 16))
      shrimp.y = clampFish(shrimp.y, 16, Math.max(16, height - 16))
    }
    for (const corpse of world.corpses) {
      corpse.x = clampFish(corpse.x, 16, Math.max(16, width - 16))
      corpse.y = clampFish(corpse.y, 16, Math.max(16, height - 16))
    }
    canvas.dataset.pixelRatio = String(pixelRatio)
    draw()
    return true
  }

  const schedule = () => {
    if (canAnimate() && frame === 0) frame = window.requestAnimationFrame(render)
  }

  function render(time) {
    frame = 0
    if (!canAnimate()) return
    const interval = 1000 / governor.fps
    if (time - lastFrameTime < interval) {
      schedule()
      return
    }
    const deltaSeconds = lastFrameTime === 0 ? interval / 1000 : (time - lastFrameTime) / 1000
    lastFrameTime = time - ((time - lastFrameTime) % interval)

    const desiredRatio = Math.min(
      window.devicePixelRatio || 1,
      governor.maxPixelRatio,
      profile.maxPixelRatio,
    )
    if (desiredRatio !== pixelRatio) rebuild()

    const started = nowMs()
    const pointerSource = interactionSources.getSources()[0]
    pointer.x = pointerSource.x * width
    pointer.y = pointerSource.y * height
    pointer.active = pointerSource.active
    advanceFishSchool(fishes, pointer, width, height, deltaSeconds, random, profile, bites, world)
    publish(true)
    draw()
    const cost = Math.max(0, nowMs() - started)
    governor.record(cost, deltaSeconds)
    renderedFrames += 1
    schedule()
  }

  const onResize = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      resizeTimer = 0
      if (rebuild()) {
        if (canAnimate()) publish(true)
        else stopSources()
      }
      schedule()
    }, profile.resizeDelay)
  }
  const onVisibilityChange = () => {
    pageVisible = document.visibilityState === 'visible'
    if (!pageVisible) {
      window.cancelAnimationFrame(frame)
      frame = 0
      stopSources()
    } else schedule()
  }
  const onPointerCapabilityChange = () => {
    if (!canShow()) stopSources()
    draw()
    schedule()
  }
  const observer = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting !== false
      if (!visible) {
        window.cancelAnimationFrame(frame)
        frame = 0
        stopSources()
      } else schedule()
    })
    : null

  rebuild()
  observer?.observe(canvas)
  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange, { passive: true })
  finePointerQuery?.addEventListener?.('change', onPointerCapabilityChange)

  const summarize = () => {
    const histogram = {}
    let l1Count = 0
    let highLevelCount = 0
    for (const fish of fishes) {
      if (!fish.alive) continue
      const level = fishLevelForLength(fish.length)
      histogram[level] = (histogram[level] ?? 0) + 1
      if (level === 1) l1Count += 1
      else highLevelCount += 1
    }
    return { histogram, l1Count, highLevelCount }
  }

  return {
    setEnabled: (value) => {
      enabled = value === true
      canvas.toggleAttribute('data-disabled', !enabled)
      if (canShow()) {
        if (enabled) {
          governor.reset()
          lastFrameTime = 0
        }
        draw()
        if (reducedMotion) stopSources()
        else schedule()
      } else {
        window.cancelAnimationFrame(frame)
        frame = 0
        stopSources()
        context.clearRect(0, 0, width, height)
      }
    },
    getDiagnostics: () => {
      const { histogram, l1Count, highLevelCount } = summarize()
      const events = world?.events ?? {
        evolvedTotal: 0, eatenTotal: 0, starvedTotal: 0, spawnedL1Total: 0, spawnedShrimpTotal: 0,
      }
      return {
        activeEmitterCount: interactionSources.getActiveCount(),
        enabled,
        fishCount: fishes.filter(isAlive).length,
        l1Count,
        highLevelCount,
        shrimpCount: world === null ? 0 : world.shrimps.filter((shrimp) => shrimp.alive).length,
        corpseCount: world === null ? 0 : world.corpses.length,
        levelHistogram: histogram,
        fishes: fishes.filter(isAlive).map((fish) => ({
          id: fish.id,
          group: fish.group,
          level: fishLevelForLength(fish.length),
          length: Math.round(fish.length * 10) / 10,
          x: Math.round(fish.x * 10) / 10,
          y: Math.round(fish.y * 10) / 10,
          vx: Math.round(fish.vx * 10) / 10,
          vy: Math.round(fish.vy * 10) / 10,
          speed: Math.round(fish.speed * 10) / 10,
          hungerElapsed: Math.round(fish.hungerElapsed * 10) / 10,
          protected: fish.protectedRemaining > 0,
          dead: fish.dead,
          eaten: fish.eaten,
        })),
        evolvedTotal: events.evolvedTotal,
        eatenTotal: events.eatenTotal,
        starvedTotal: events.starvedTotal,
        spawnedL1Total: events.spawnedL1Total,
        spawnedShrimpTotal: events.spawnedShrimpTotal,
        spawnerTimers: {
          l1: world === null || world.l1SpawnTimer === null ? null : Math.round(world.l1SpawnTimer * 100) / 100,
          shrimp: world === null || world.shrimpSpawnTimer === null ? null : Math.round(world.shrimpSpawnTimer * 100) / 100,
        },
        pressureState: world === null ? 'normal' : world.pressureState,
        pressureFactor: world === null ? 1 : world.pressureFactor,
        qualityLevel: governor.level,
        perf: governor.diagnostics(),
        mobileHidden: width < profile.minWidth || finePointerQuery?.matches === false,
        pixelRatio,
        reducedMotion,
        renderedFrames,
        renderer: 'canvas2d',
        running: frame !== 0,
        visible: visible && pageVisible,
      }
    },
    destroy: () => {
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      finePointerQuery?.removeEventListener?.('change', onPointerCapabilityChange)
      observer?.disconnect()
      window.clearTimeout(resizeTimer)
      window.cancelAnimationFrame(frame)
      stopSources()
      bites = []
      world = null
      canvas.remove()
    },
  }
}


function clampGrid(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value))
}

function createElasticGridNodes(width, height, profile = OFFICIAL_ELASTIC_GRID_PROFILE) {
  const columns = Math.max(2, Math.floor(width / profile.spacing) + 1)
  const rows = Math.max(2, Math.floor(height / profile.spacing) + 1)
  const offsetX = (width - (columns - 1) * profile.spacing) / 2
  const offsetY = (height - (rows - 1) * profile.spacing) / 2
  const nodes = new Array(columns * rows)

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const x = offsetX + column * profile.spacing
      const y = offsetY + row * profile.spacing
      nodes[row * columns + column] = { baseX: x, baseY: y, x, y, vx: 0, vy: 0 }
    }
  }

  return { columns, nodes, rows }
}

function advanceElasticGrid(
  nodes,
  sources,
  width,
  height,
  profile = OFFICIAL_ELASTIC_GRID_PROFILE,
) {
  let maxMovement = 0
  let maxVelocity = 0

  for (const node of nodes) {
    let forceX = 0
    let forceY = 0
    for (const source of sources) {
      if (!source.active) continue
      const radius = source.gridRadius
      const repulsion = source.gridStrength
      const dx = node.x - source.x * width
      const dy = node.y - source.y * height
      const distance = Math.hypot(dx, dy)
      if (distance < radius) {
        const strength = repulsion * (1 - distance / radius)
        if (distance > 0.001) {
          forceX += dx / distance * strength
          forceY += dy / distance * strength
        }
      }
    }

    node.vx = (node.vx + (node.baseX - node.x) * profile.spring + forceX) * profile.damping
    node.vy = (node.vy + (node.baseY - node.y) * profile.spring + forceY) * profile.damping
    const previousX = node.x
    const previousY = node.y
    node.x += node.vx
    node.y += node.vy

    const displacementX = node.x - node.baseX
    const displacementY = node.y - node.baseY
    const displacement = Math.hypot(displacementX, displacementY)
    if (displacement > profile.maxDisplacement) {
      const scale = profile.maxDisplacement / displacement
      node.x = node.baseX + displacementX * scale
      node.y = node.baseY + displacementY * scale
      node.vx *= 0.5
      node.vy *= 0.5
    }

    maxMovement = Math.max(maxMovement, Math.hypot(node.x - previousX, node.y - previousY))
    maxVelocity = Math.max(maxVelocity, Math.hypot(node.vx, node.vy))
  }

  return { maxMovement, maxVelocity }
}

function makeElasticGridCanvas() {
  const canvas = document.createElement('canvas')
  canvas.className = 'dsh-harness-official-elastic-grid'
  canvas.setAttribute('aria-hidden', 'true')
  document.body.appendChild(canvas)
  return canvas
}

function createOfficialElasticGrid(
  reducedMotion,
  interactionSources,
  profile = OFFICIAL_ELASTIC_GRID_PROFILE,
) {
  const canvas = makeElasticGridCanvas()
  const context = canvas.getContext('2d')
  if (context === null) {
    canvas.remove()
    return {
      setEnabled() {},
      getDiagnostics: () => ({
        activeEmitterCount: interactionSources.getActiveCount(),
        renderer: 'none',
        enabled: false,
      }),
      destroy() {},
    }
  }

  const finePointerQuery = window.matchMedia?.('(hover: hover) and (pointer: fine)')
  let grid = { columns: 0, nodes: [], rows: 0 }
  let width = 0
  let height = 0
  let pixelRatio = 1
  let enabled = false
  let visible = true
  let pageVisible = document.visibilityState === 'visible'
  let frame = 0
  let resizeTimer = 0
  let lastFrameTime = 0
  let renderedFrames = 0
  let stableFrames = 0

  const canAnimate = () => (
    enabled
    && visible
    && pageVisible
    && !reducedMotion
    && width >= profile.minWidth
    && finePointerQuery?.matches !== false
  )

  const draw = () => {
    context.clearRect(0, 0, width, height)
    if (!enabled || width < profile.minWidth) return

    context.save()
    context.lineWidth = profile.lineWidth
    context.strokeStyle = `rgba(255, 255, 255, ${profile.lineOpacity})`
    context.beginPath()
    for (let row = 0; row < grid.rows; row += 1) {
      for (let column = 0; column < grid.columns; column += 1) {
        const index = row * grid.columns + column
        const node = grid.nodes[index]
        if (column + 1 < grid.columns) {
          const right = grid.nodes[index + 1]
          context.moveTo(node.x, node.y)
          context.lineTo(right.x, right.y)
        }
        if (row + 1 < grid.rows) {
          const below = grid.nodes[index + grid.columns]
          context.moveTo(node.x, node.y)
          context.lineTo(below.x, below.y)
        }
      }
    }
    context.stroke()

    const sources = interactionSources.getSources()
    for (const node of grid.nodes) {
      let proximity = 0
      for (const source of sources) {
        if (!source.active) continue
        const radius = source.gridRadius
        proximity = Math.max(
          proximity,
          1 - clampGrid(Math.hypot(node.x - source.x * width, node.y - source.y * height) / radius),
        )
      }
      const eased = proximity * proximity * (3 - 2 * proximity)
      const radius = profile.pointRadius + (profile.activePointRadius - profile.pointRadius) * eased
      const opacity = profile.pointOpacity + (profile.activePointOpacity - profile.pointOpacity) * eased
      context.fillStyle = `rgba(255, 255, 255, ${opacity})`
      context.fillRect(node.x - radius, node.y - radius, radius * 2, radius * 2)
    }
    context.restore()
  }

  const rebuild = () => {
    const nextWidth = Math.max(1, window.innerWidth)
    const nextHeight = Math.max(1, window.innerHeight)
    const nextPixelRatio = Math.min(window.devicePixelRatio || 1, profile.maxPixelRatio)
    if (nextWidth === width && nextHeight === height && nextPixelRatio === pixelRatio) return false
    width = nextWidth
    height = nextHeight
    pixelRatio = nextPixelRatio
    canvas.width = Math.round(width * pixelRatio)
    canvas.height = Math.round(height * pixelRatio)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    grid = createElasticGridNodes(width, height, profile)
    canvas.dataset.gridSize = `${grid.columns}x${grid.rows}`
    canvas.dataset.pixelRatio = String(pixelRatio)
    stableFrames = 0
    draw()
    return true
  }

  const schedule = () => {
    if (canAnimate() && frame === 0) frame = window.requestAnimationFrame(render)
  }

  function render(time) {
    frame = 0
    if (!canAnimate()) return
    if (time - lastFrameTime < profile.frameInterval) {
      schedule()
      return
    }
    lastFrameTime = time - ((time - lastFrameTime) % profile.frameInterval)
    const activity = advanceElasticGrid(
      grid.nodes,
      interactionSources.getSources(),
      width,
      height,
      profile,
    )
    draw()
    renderedFrames += 1
    const isStill = activity.maxVelocity < profile.sleepVelocity
      && activity.maxMovement < profile.sleepMovement
    stableFrames = isStill ? stableFrames + 1 : 0
    if (stableFrames < profile.sleepFrames) schedule()
  }

  const onSourcesChanged = () => {
    stableFrames = 0
    schedule()
  }
  const onResize = () => {
    window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      resizeTimer = 0
      if (rebuild()) schedule()
    }, profile.resizeDelay)
  }
  const onVisibilityChange = () => {
    pageVisible = document.visibilityState === 'visible'
    if (pageVisible) schedule()
  }
  const onPointerCapabilityChange = () => {
    draw()
  }
  const observer = typeof IntersectionObserver === 'function'
    ? new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting !== false
      if (visible) schedule()
    })
    : null

  rebuild()
  observer?.observe(canvas)
  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('visibilitychange', onVisibilityChange, { passive: true })
  finePointerQuery?.addEventListener?.('change', onPointerCapabilityChange)
  const unsubscribeSources = interactionSources.subscribe(onSourcesChanged)

  return {
    setEnabled: (value) => {
      enabled = value === true
      canvas.toggleAttribute('data-disabled', !enabled)
      if (enabled) {
        stableFrames = 0
        draw()
        schedule()
      } else {
        window.cancelAnimationFrame(frame)
        frame = 0
        context.clearRect(0, 0, width, height)
      }
    },
    getDiagnostics: () => ({
      enabled,
      gridSize: canvas.dataset.gridSize || '',
      activeEmitterCount: interactionSources.getActiveCount(),
      pixelRatio,
      pointerInside: interactionSources.getSources()[0].active,
      renderedFrames,
      renderer: 'canvas2d',
      running: frame !== 0,
      visible: visible && pageVisible,
    }),
    destroy: () => {
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      finePointerQuery?.removeEventListener?.('change', onPointerCapabilityChange)
      unsubscribeSources()
      observer?.disconnect()
      window.clearTimeout(resizeTimer)
      window.cancelAnimationFrame(frame)
      canvas.remove()
    },
  }
}

const DEFAULT_SETTINGS = Object.freeze({
  enabled: true,
  fishEnabled: true,
  gridEnabled: true,
  intensity: 0.86,
})

function normalizeSettings(value) {
  const intensity = Number(value?.intensity)
  return Object.freeze({
    enabled: value?.enabled !== false,
    fishEnabled: value?.fishEnabled !== false,
    gridEnabled: value?.gridEnabled !== false,
    intensity: Number.isFinite(intensity) ? Math.min(1, Math.max(0.18, intensity)) : DEFAULT_SETTINGS.intensity,
  })
}

// Optional service children must not block the theme's root fiber at startup.
function createHostSettingsForm(ctx, entryId) {
  const listeners = new Set()
  const forms = new Map()
  const unavailable = Object.freeze({ status: 'unavailable', mode: 'host', writable: false })
  const current = () => forms.get('configForms') ?? forms.get('settingsScope')
  const notify = () => { for (const listener of listeners) listener() }
  const disposers = ['configForms', 'settingsScope'].map(service => ctx.inject([service], child => {
    child.effect(() => {
      const form = service === 'configForms'
        ? child.configForms.get(entryId)
        : child.settingsScope.bind({ namespace: entryId })
      forms.set(service, form)
      const off = form.subscribe(notify)
      notify()
      return () => {
        off()
        forms.delete(service)
        notify()
      }
    })
  }))
  return {
    getSnapshot: () => current()?.getSnapshot() ?? unavailable,
    subscribe: listener => { listeners.add(listener); return () => listeners.delete(listener) },
    mutate: ops => current()?.mutate(ops) ?? Promise.resolve(false),
    destroy: () => { listeners.clear(); return Promise.all(disposers.map(fiber => fiber.dispose())) },
  }
}

// The host owns persistence, revision checks and reconnect synchronization.
// Never seed its config from browser storage or write defaults during loading.
function createSettingsController(form) {
  const listeners = new Set()
  let saving = false
  let generation = 0
  let preview
  let error = ''
  let disposed = false
  let snapshot
  const sync = () => {
    if (disposed) return
    const host = form.getSnapshot()
    const ready = host.status === 'ready' && host.value !== undefined
    // DSH 0.2.1 dropped `mode` from ConfigFormSnapshot and leaves `writable` as
    // the only authority, while older hosts still report `mode: 'memory'` for
    // process-local scopes. Treat an absent mode as host-backed.
    const hostBacked = host.mode === undefined || host.mode === 'host'
    snapshot = Object.freeze({
      value: preview ?? normalizeSettings(ready ? host.value : DEFAULT_SETTINGS),
      ready,
      loading: host.status === 'loading',
      editable: ready && hostBacked && host.writable,
      saving,
      error,
    })
    for (const listener of listeners) listener()
  }
  const unsubscribe = form.subscribe(sync)
  sync()

  return {
    get: () => snapshot,
    subscribe: listener => {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    set: async update => {
      if (disposed || !snapshot.editable) return false
      const fields = Object.keys(DEFAULT_SETTINGS).filter(field => Object.hasOwn(update, field))
      if (fields.length === 0) return false
      preview = normalizeSettings({ ...snapshot.value, ...update })
      const ops = fields.map(field => ({ op: 'set', path: [field], value: preview[field] }))
      const current = ++generation
      saving = true
      error = ''
      sync()
      try {
        const accepted = await form.mutate(ops)
        // Legacy settingsScope hosts (DSH < 0.1.7) resolve without a verdict,
        // so only an explicit refusal may be reported as a failed save.
        if (accepted === false && current === generation) error = '设置保存失败，请重试。'
        return accepted !== false
      } catch {
        if (current === generation) error = '设置保存失败，请检查连接后重试。'
        return false
      } finally {
        if (current === generation) {
          preview = undefined
          saving = false
          sync()
        }
      }
    },
    destroy: () => {
      disposed = true
      unsubscribe()
      listeners.clear()
    },
  }
}


const PLUGIN_ID = 'dsh-fish-ecosystem-theme'
const STYLE_SELECTOR = 'style[data-plugin-css="dsh-fish-ecosystem-theme/theme.css"]'
const DARK_PALETTE_ATTRIBUTE = 'data-ds-dark-theme'

const inject = ['slots']

const OFFICIAL_HARNESS_TOKENS = Object.freeze({
  '--dsw-alias-bg-base': '#071323',
  '--dsw-alias-bg-layer-1': '#0a1a30',
  '--dsw-alias-bg-layer-2': '#102641',
  '--dsw-alias-bg-layer-3': '#183653',
  '--dsw-alias-bg-module-platform': '#183653',
  '--dsw-alias-bg-overlay': '#0f2744',
  '--dsw-alias-bg-mask-1': 'rgba(1, 7, 18, 0.74)',
  '--dsw-alias-bg-mask-2': 'rgba(4, 13, 28, 0.54)',
  '--dsw-alias-border-l1': 'rgba(210, 229, 255, 0.14)',
  '--dsw-alias-border-l2': 'rgba(220, 236, 255, 0.22)',
  '--dsw-alias-border-l3': 'rgba(231, 242, 255, 0.32)',
  '--dsw-alias-brand-primary': '#f3f8ff',
  '--dsw-alias-brand-primary-new-colorprimary-new-color': '#c8dfff',
  '--dsw-alias-brand-text': '#f6fbff',
  '--dsw-alias-label-primary': '#f5f9ff',
  '--dsw-alias-label-primary-inverted': '#102641',
  '--dsw-alias-label-secondary': '#c4d3e6',
  '--dsw-alias-label-tertiary': '#8fa4bf',
  '--dsw-alias-label-caption': '#9eb2cc',
  '--dsw-alias-markdown-code-block-banner': '#0a1a30',
  '--dsw-alias-state-business-primary': '#79a9ed',
  '--dsw-alias-state-business-tertiary': 'rgba(91, 146, 212, 0.24)',
  '--dsw-alias-button-primary-fill': '#6c8fb9',
  '--dsw-alias-button-primary-hover': '#84a8d3',
  '--dsw-alias-button-elevated-fill': '#17314f',
  '--dsw-alias-button-floating-fill': '#122942',
  '--dsw-alias-button-floating-hover': '#203d61',
  '--dsw-alias-interactive-bg-hover': 'rgba(197, 220, 251, 0.12)',
  '--dsw-alias-interactive-bg-active': 'rgba(209, 228, 253, 0.18)',
  '--dsw-alias-interactive-bg-hover-solid': '#1f4167',
  '--dsw-alias-scrollbar-bg-l1': '#244361',
  '--dsw-alias-scrollbar-bg-l2': '#345a7d',
  '--dsw-alias-scrollbar-hover-l1': '#5b7fa7',
  '--dsw-alias-scrollbar-hover-l2': '#779ac1',
  '--dsw-alias-tooltip-bg': '#16314f',
  '--dsw-alias-toast-bg': '#16314f',
  '--dsw-specific-bubble': 'rgba(16, 42, 70, 0.9)',
  '--dsw-specific-bubble-highlight': 'rgba(49, 83, 122, 0.92)',
  '--dsw-specific-sidebar-fill': '#08182c'
})

function isBrowser() {
  return typeof document !== 'undefined' && typeof window !== 'undefined'
}

function installStyle() {
  const existing = document.querySelector(STYLE_SELECTOR)
  if (existing !== null) return existing

  const style = document.createElement('style')
  style.dataset.plugin = PLUGIN_ID
  style.dataset.pluginCss = `${PLUGIN_ID}/theme.css`
  style.textContent = OFFICIAL_HARNESS_THEME_CSS
  document.head.appendChild(style)
  return style
}

function installBackgroundLayer() {
  const layer = document.createElement('div')
  layer.className = 'dsh-harness-official-bg'
  layer.setAttribute('aria-hidden', 'true')
  document.body.appendChild(layer)
  return () => { layer.remove() }
}

function installPointerEffects(settings) {
  const root = document.documentElement
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  const interactionSources = createOfficialInteractionSources(reducedMotion)
  const field = createOfficialPointerField(reducedMotion, interactionSources)
  const fish = createOfficialFishSchool(reducedMotion, interactionSources)
  const grid = createOfficialElasticGrid(reducedMotion, interactionSources)

  const applySettings = () => {
    const value = settings.get().value
    root.toggleAttribute('data-dsh-harness-official-pointer-disabled', !value.enabled)
    root.style.setProperty('--dsh-harness-official-intensity', String(value.intensity))
    field.setIntensity(value.intensity)
    field.setEnabled(value.enabled)
    fish.setEnabled(value.fishEnabled)
    grid.setEnabled(value.gridEnabled)
  }

  applySettings()
  const unsubscribe = settings.subscribe(applySettings)
  return () => {
    unsubscribe()
    field.destroy()
    grid.destroy()
    fish.destroy()
    interactionSources.destroy()
    root.style.removeProperty('--dsh-harness-official-intensity')
    root.removeAttribute('data-dsh-harness-official-pointer-disabled')
  }
}

function OfficialPointerRow(props) {
  const React = require('react')
  const state = React.useSyncExternalStore(props.pointer.subscribe, props.pointer.get, props.pointer.get)
  const settings = state.value
  const message = state.error || (state.saving ? '正在保存…' : state.loading ? '正在读取设置…' : !state.editable ? '插件配置暂不可用，无法保存设置。' : '')
  const intensityPercent = Math.round(settings.intensity * 100)
  return React.createElement('section', { className: 'dsh-harness-official-settings', 'data-dsh-harness-official-settings': '' },
    message ? React.createElement('div', { role: state.error ? 'alert' : 'status', style: { gridColumn: '1 / -1' } }, message) : null,
    React.createElement('div', { className: 'dsh-harness-official-copy' },
      React.createElement('strong', null, '流体效果'),
      React.createElement('span', null, '流体持续缓慢流动，并随鼠标方向、速度和位置产生水波、卷曲、光照与渐进恢复。')
    ),
    React.createElement('label', { className: 'dsh-harness-official-switch' },
      React.createElement('input', {
        type: 'checkbox',
        disabled: !state.editable,
        checked: settings.enabled,
        onChange: (event) => { props.pointer.set({ enabled: event.target.checked }) }
      }),
      React.createElement('span', null, '启用')
    ),
    React.createElement('label', { className: 'dsh-harness-official-range' },
      React.createElement('span', null, `流体交互强度 ${intensityPercent}%`),
      React.createElement('input', {
        type: 'range',
        min: '18',
        max: '100',
        step: '1',
        value: intensityPercent,
        disabled: !settings.enabled || !state.editable,
        onChange: (event) => { props.pointer.set({ intensity: Number(event.target.value) / 100 }) }
      })
    ),
    React.createElement('div', { className: 'dsh-harness-official-copy' },
      React.createElement('strong', null, '弹性网格'),
      React.createElement('span', null, '鼠标靠近时推开方形节点并拉伸连线，离开后通过弹簧与阻尼自然回弹。')
    ),
    React.createElement('label', { className: 'dsh-harness-official-switch' },
      React.createElement('input', {
        type: 'checkbox',
        disabled: !state.editable,
        checked: settings.gridEnabled,
        onChange: (event) => { props.pointer.set({ gridEnabled: event.target.checked }) }
      }),
      React.createElement('span', null, '启用')
    ),
    React.createElement('div', { className: 'dsh-harness-official-copy' },
      React.createElement('strong', null, '小鱼游动'),
      React.createElement('span', null, '鱼按体型分等级：高等级可捕食任意低等级鱼，同级不互吃；最低等级只吃小虾，高等级吃低级鱼与尸体。进食可无上限进化，60 秒未进食会饿死；小虾与最低等级鱼数量自动维持，可同时存在多条同等级大鱼；鼠标靠近鱼群会惊散它们。')
    ),
    React.createElement('label', { className: 'dsh-harness-official-switch' },
      React.createElement('input', {
        type: 'checkbox',
        disabled: !state.editable,
        checked: settings.fishEnabled,
        onChange: (event) => { props.pointer.set({ fishEnabled: event.target.checked }) }
      }),
      React.createElement('span', null, '启用')
    )
  )
}

/**
 * Pin the host to its dark palette while the replica is applied.
 *
 * The host theme presenter resolves the light/dark palette from the user's
 * appearance preference and only records it as `body[data-ds-dark-theme]`.
 * The official homepage replica is always dark but restates a hand-picked
 * slice of the palette, so a light host appearance leaks the remaining light
 * tokens into chrome the theme never mentions - `--dsw-specific-selector`
 * painted the composer's attachment trigger as a white sphere, and
 * `--dsw-specific-tip` whitened the goal and todo docks. Re-assert the dark
 * palette for as long as the theme is applied, then hand the host's own
 * choice back on dispose.
 */
function installDarkPaletteLock() {
  const body = document.body
  const wasDark = body.hasAttribute(DARK_PALETTE_ATTRIBUTE)
  const applyPalette = () => {
    if (!body.hasAttribute(DARK_PALETTE_ATTRIBUTE)) body.setAttribute(DARK_PALETTE_ATTRIBUTE, '')
  }

  applyPalette()
  const observer = new MutationObserver(applyPalette)
  observer.observe(body, { attributes: true, attributeFilter: [DARK_PALETTE_ATTRIBUTE] })

  return {
    applyPalette,
    restore: () => {
      observer.disconnect()
      if (!wasDark) body.removeAttribute(DARK_PALETTE_ATTRIBUTE)
    }
  }
}

function installTokenOverrides() {
  const targets = [document.documentElement, document.body]
  const previous = new Map()
  const applyTokens = () => {
    for (const target of targets) {
      for (const [name, value] of Object.entries(OFFICIAL_HARNESS_TOKENS)) {
        const key = `${target === document.body ? 'body' : 'root'}:${name}`
        if (!previous.has(key)) {
          previous.set(key, {
            target,
            name,
            value: target.style.getPropertyValue(name),
            priority: target.style.getPropertyPriority(name)
          })
        }
        target.style.setProperty(name, value)
      }
    }
  }

  applyTokens()
  return {
    applyTokens,
    restore: () => {
      for (const value of previous.values()) value.target.style.setProperty(value.name, value.value, value.priority)
    }
  }
}

function apply(ctx) {
  if (!isBrowser()) return

  ctx.effect(() => {
    const style = installStyle()
    const stopBackground = installBackgroundLayer()
    const palette = installDarkPaletteLock()
    const tokens = installTokenOverrides()
    const form = createHostSettingsForm(ctx, PLUGIN_ID)
    const pointer = createSettingsController(form)
    const stopPointerEffects = installPointerEffects(pointer)
    document.documentElement.setAttribute('data-dsh-harness-official-theme', '')
    /* The presenter rewrites the body palette attribute on every theme change;
       re-assert the replica's palette after it settled for this revision. */
    ctx.on('theme/change', () => {
      queueMicrotask(() => {
        palette.applyPalette()
        tokens.applyTokens()
      })
    })
    ctx.slots.inject('settings.general.item', () => ctx.slots.register({
      name: 'settings.general.item',
      id: 'harness-official-pointer-effects',
      order: 18,
      inject: () => ({ pointer })
    }, OfficialPointerRow))

    return () => {
      stopPointerEffects()
      pointer.destroy()
      form.destroy()
      stopBackground()
      style?.remove()
      tokens.restore()
      palette.restore()
      document.documentElement.removeAttribute('data-dsh-harness-official-theme')
    }
  }, 'harness-official-theme: fluid, elastic grid and autonomous fish')
}

module.exports = { apply, inject };
return module.exports; } });
