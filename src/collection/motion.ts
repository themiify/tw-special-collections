import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let pluginsRegistered = false;

export function ensureGsapPlugins(): void {
  if (!pluginsRegistered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    pluginsRegistered = true;
  }
}

export type MotionIntensity = 'subtle' | 'balanced' | 'expressive';
export type MotionSpeed = 'slow' | 'normal' | 'crisp';
export type MotionStyle = 'editorial' | 'architectural' | 'fluid';
export type ImageReveal = 'curtain' | 'iris' | 'scale' | 'none';

export interface MotionConfig {
  enabled: boolean;
  intensity: MotionIntensity;
  speed: MotionSpeed;
  style: MotionStyle;
  imageReveal: ImageReveal;
  parallax: boolean;
  hover: boolean;
  reducedMotion: boolean;
}

export const motionDefaults = {
  motion_enabled: true,
  motion_intensity: 'balanced',
  motion_speed: 'normal',
  motion_style: 'editorial',
  image_reveal: 'curtain',
  motion_parallax: true,
  motion_hover: true,
} as const;

export const motionManifestFields = [
  {
    id: 'motion_enabled',
    label: 'تفعيل الحركة / Enable animations',
    type: 'boolean',
    format: 'switch',
    required: false,
    value: true,
  },
  {
    id: 'motion_intensity',
    label: 'شدة الحركة / Animation intensity',
    type: 'items',
    source: 'Manual',
    format: 'dropdown-list',
    required: false,
    options: [
      { value: 'subtle', key: 'subtle', label: 'هادئة / Subtle' },
      { value: 'balanced', key: 'balanced', label: 'متوازنة / Balanced' },
      { value: 'expressive', key: 'expressive', label: 'معبّرة / Expressive' },
    ],
    selected: [{ value: 'balanced', key: 'balanced', label: 'متوازنة / Balanced' }],
  },
  {
    id: 'motion_speed',
    label: 'سرعة الحركة / Animation speed',
    type: 'items',
    source: 'Manual',
    format: 'dropdown-list',
    required: false,
    options: [
      { value: 'slow', key: 'slow', label: 'بطيئة / Slow' },
      { value: 'normal', key: 'normal', label: 'طبيعية / Normal' },
      { value: 'crisp', key: 'crisp', label: 'سريعة / Crisp' },
    ],
    selected: [{ value: 'normal', key: 'normal', label: 'طبيعية / Normal' }],
  },
  {
    id: 'motion_style',
    label: 'أسلوب الدخول / Entrance style',
    type: 'items',
    source: 'Manual',
    format: 'dropdown-list',
    required: false,
    options: [
      { value: 'editorial', key: 'editorial', label: 'تحريري / Editorial' },
      { value: 'architectural', key: 'architectural', label: 'معماري / Architectural' },
      { value: 'fluid', key: 'fluid', label: 'انسيابي / Fluid' },
    ],
    selected: [{ value: 'editorial', key: 'editorial', label: 'تحريري / Editorial' }],
  },
  {
    id: 'image_reveal',
    label: 'ظهور الصورة / Image reveal',
    type: 'items',
    source: 'Manual',
    format: 'dropdown-list',
    required: false,
    options: [
      { value: 'curtain', key: 'curtain', label: 'ستارة / Curtain' },
      { value: 'iris', key: 'iris', label: 'إطار / Iris' },
      { value: 'scale', key: 'scale', label: 'تكبير ناعم / Soft scale' },
      { value: 'none', key: 'none', label: 'بدون / None' },
    ],
    selected: [{ value: 'curtain', key: 'curtain', label: 'ستارة / Curtain' }],
  },
  {
    id: 'motion_parallax',
    label: 'تأثير العمق عند التمرير / Scroll parallax',
    type: 'boolean',
    format: 'switch',
    required: false,
    value: true,
  },
  {
    id: 'motion_hover',
    label: 'حركة التفاعل بالماوس / Hover interactions',
    type: 'boolean',
    format: 'switch',
    required: false,
    value: true,
  },
];

function scalarValue(raw: unknown): unknown {
  if (Array.isArray(raw)) return scalarValue(raw[0]);
  if (raw && typeof raw === 'object') {
    const o = raw as Record<string, unknown>;
    return o.value ?? o.id ?? o.key;
  }
  return raw;
}

function boolValue(raw: unknown, fallback: boolean): boolean {
  if (raw === undefined || raw === null || raw === '') return fallback;
  return raw === true || raw === 1 || raw === 'true' || raw === '1';
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function readMotionConfig(settings: Record<string, unknown>): MotionConfig {
  const reduced = prefersReducedMotion();
  const enabled = !reduced && boolValue(settings.motion_enabled, true);

  const rawIntensity = String(scalarValue(settings.motion_intensity) || 'balanced');
  const intensity: MotionIntensity =
    rawIntensity === 'subtle' || rawIntensity === 'expressive' ? rawIntensity : 'balanced';

  const rawSpeed = String(scalarValue(settings.motion_speed) || 'normal');
  const speed: MotionSpeed =
    rawSpeed === 'slow' || rawSpeed === 'crisp' ? rawSpeed : 'normal';

  const rawStyle = String(scalarValue(settings.motion_style) || 'editorial');
  const style: MotionStyle =
    rawStyle === 'architectural' || rawStyle === 'fluid' ? rawStyle : 'editorial';

  const rawReveal = String(scalarValue(settings.image_reveal) || 'curtain');
  const imageReveal: ImageReveal =
    rawReveal === 'iris' || rawReveal === 'scale' || rawReveal === 'none'
      ? rawReveal
      : 'curtain';

  return {
    enabled,
    intensity,
    speed,
    style,
    imageReveal,
    parallax: enabled && boolValue(settings.motion_parallax, true),
    hover: !reduced && boolValue(settings.motion_hover, true),
    reducedMotion: reduced,
  };
}

export function motionTiming(config: MotionConfig) {
  const speedScale =
    config.speed === 'slow' ? 1.35 : config.speed === 'crisp' ? 0.72 : 1;
  const distanceScale =
    config.intensity === 'subtle' ? 0.55 : config.intensity === 'expressive' ? 1.45 : 1;
  const ease =
    config.style === 'architectural'
      ? 'power4.out'
      : config.style === 'fluid'
        ? 'sine.out'
        : 'power3.out';

  return {
    speedScale,
    distanceScale,
    ease,
    revealDuration: 1.05 * speedScale,
    textDuration: 0.8 * speedScale,
    stagger: 0.085 * speedScale,
    offsetY: Math.round(28 * distanceScale),
    parallaxShift: Math.round(36 * distanceScale),
  };
}

export function isTestEnvironment(): boolean {
  return (
    typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent || '')
  );
}

/**
 * Animates an image mask/scale reveal using the merchant's chosen `imageReveal` mode.
 */
export function animateImageReveal(
  tl: gsap.core.Timeline,
  wrapper: Element | null,
  img: Element | null,
  config: MotionConfig,
  position: gsap.Position = 0,
): void {
  if (!wrapper || config.imageReveal === 'none') return;
  const t = motionTiming(config);
  const clipEase = config.style === 'architectural' ? 'expo.inOut' : 'power3.inOut';

  if (config.imageReveal === 'curtain') {
    tl.fromTo(
      wrapper,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: t.revealDuration * 1.15,
        ease: clipEase,
        clearProps: 'clipPath',
      },
      position,
    );
  } else if (config.imageReveal === 'iris') {
    tl.fromTo(
      wrapper,
      { clipPath: 'inset(14% 12% 14% 12%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: t.revealDuration * 1.1,
        ease: clipEase,
        clearProps: 'clipPath',
      },
      position,
    );
  }

  if (img) {
    const startScale =
      config.imageReveal === 'scale'
        ? 1.14
        : config.intensity === 'expressive'
          ? 1.12
          : 1.06;
    tl.fromTo(
      img,
      { scale: startScale },
      {
        scale: 1,
        duration: t.revealDuration * 1.25,
        ease: t.ease,
        clearProps: 'transform',
      },
      position,
    );
  }
}

/**
 * Splits a heading's text into masked line/word spans for editorial line-by-line reveals.
 * Safe for both LTR and RTL (Arabic) without breaking ligatures: splits by line/phrase or <br> / word groups.
 */
export function splitEditorialLines(heading: HTMLElement | null): HTMLElement[] {
  if (!heading) return [];
  const existing = heading.querySelectorAll<HTMLElement>('.ed-line-inner');
  if (existing.length) return Array.from(existing);
  const raw = (heading.textContent || '').trim();
  if (!raw) return [];

  // Preserve Arabic word shaping by wrapping balanced word chunks into line masks
  const words = raw.split(/\s+/);
  const lines: string[] = [];
  if (words.length <= 2) {
    lines.push(raw);
  } else {
    const mid = Math.ceil(words.length / 2);
    lines.push(words.slice(0, mid).join(' '));
    lines.push(words.slice(mid).join(' '));
  }

  heading.textContent = '';
  const inners: HTMLElement[] = [];
  for (const line of lines) {
    const mask = document.createElement('span');
    mask.className = 'ed-line-mask';
    mask.style.display = 'block';
    mask.style.overflow = 'hidden';
    const inner = document.createElement('span');
    inner.className = 'ed-line-inner';
    inner.style.display = 'block';
    inner.textContent = line;
    mask.append(inner);
    heading.append(mask);
    inners.push(inner);
  }
  return inners;
}

export function createEntranceTimeline(_root: HTMLElement): gsap.core.Timeline {
  return gsap.timeline();
}

export function createScopedMotion(
  root: ShadowRoot | HTMLElement,
  setup: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger }) => void,
): gsap.Context | undefined {
  if (typeof window === 'undefined' || isTestEnvironment()) return undefined;
  ensureGsapPlugins();
  try {
    return gsap.context(() => {
      setup({ gsap, ScrollTrigger });
    }, root);
  } catch {
    return undefined;
  }
}

export { gsap, ScrollTrigger };
