import { LitElement, css, html, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import {
  MotionConfig,
  createScopedMotion,
  motionTiming,
  readMotionConfig,
} from './motion';
import type gsap from 'gsap';

export type Settings = Record<string, unknown>;

export function scalar(raw: unknown): unknown {
  if (Array.isArray(raw)) return scalar(raw[0]);
  if (raw && typeof raw === 'object') {
    const item = raw as Settings;
    return item.value ?? item.id ?? item.url ?? item.key;
  }
  return raw;
}

export function safeUrl(value: unknown) {
  const raw = String(scalar(value) ?? '').trim();
  if (!raw) return '';
  try {
    return ['https:', 'http:'].includes(new URL(raw, document.baseURI).protocol)
      ? raw
      : '';
  } catch {
    return '';
  }
}

export function bounded(
  value: unknown,
  min: number,
  max: number,
  fallback: number,
) {
  const n = Number(value);
  return value !== '' && value != null && Number.isFinite(n)
    ? Math.min(max, Math.max(min, n))
    : fallback;
}

export abstract class EditorialSection extends LitElement {
  @property({ type: Object }) config: Settings = {};
  protected abstract defaults: Settings;
  protected abstract translations: Record<string, string>;
  private localeObserver = new MutationObserver(() => this.requestUpdate());
  private motionCtx?: gsap.Context;
  private entranceObserver?: IntersectionObserver;
  private motionRaf?: number;
  private lastMotionKey = '';

  connectedCallback() {
    super.connectedCallback();
    for (const el of [this, document.documentElement]) {
      this.localeObserver.observe(el, {
        attributes: true,
        attributeFilter: ['lang', 'dir'],
      });
    }
    this.requestUpdate();
  }

  disconnectedCallback() {
    if (this.motionRaf !== undefined) {
      cancelAnimationFrame(this.motionRaf);
      this.motionRaf = undefined;
    }
    this.entranceObserver?.disconnect();
    this.entranceObserver = undefined;
    this.motionCtx?.revert();
    this.motionCtx = undefined;
    this.lastMotionKey = '';
    this.localeObserver.disconnect();
    super.disconnectedCallback();
  }

  protected get ar() {
    return (
      this.closest('[lang]')?.getAttribute('lang') ||
      document.documentElement.lang ||
      'ar'
    )
      .toLowerCase()
      .startsWith('ar');
  }

  protected get direction() {
    return this.closest('[dir]')?.getAttribute('dir') === 'rtl'
      ? 'rtl'
      : this.closest('[dir]')?.getAttribute('dir') === 'ltr'
        ? 'ltr'
        : this.ar
          ? 'rtl'
          : 'ltr';
  }

  protected get settings() {
    return { ...this.defaults, ...this.config };
  }

  protected get motion(): MotionConfig {
    return readMotionConfig(this.settings);
  }

  protected text(value: unknown) {
    if (value && typeof value === 'object') {
      const s = value as Settings;
      value = s[this.ar ? 'ar' : 'en'] ?? s.ar ?? s.en ?? '';
    }
    const s = String(value ?? '');
    return this.ar ? s : (this.translations[s] ?? s);
  }

  protected get rows(): Settings[] {
    const rows = this.settings.items;
    return Array.isArray(rows)
      ? rows.filter((i) => i && typeof i === 'object')
      : [];
  }

  protected get layout() {
    return String(scalar(this.settings.layout) || this.defaults.layout);
  }

  protected on(value: unknown) {
    return value === true || value === 1 || value === 'true' || value === '1';
  }

  protected photo(src: unknown, alt: unknown, mobile?: unknown) {
    return safeUrl(src) || safeUrl(mobile)
      ? html`<picture
          >${safeUrl(mobile)
            ? html`<source media="(max-width:767px)" srcset=${safeUrl(mobile)} />`
            : nothing}<img
            loading="lazy"
            decoding="async"
            src=${safeUrl(src) || safeUrl(mobile)}
            alt=${this.text(alt)}
        /></picture>`
      : nothing;
  }

  protected editorialLines(raw: string) {
    const text = raw.trim();
    if (!text) return nothing;
    const words = text.split(/\s+/);
    const lines =
      words.length <= 2
        ? [text]
        : [
            words.slice(0, Math.ceil(words.length / 2)).join(' '),
            words.slice(Math.ceil(words.length / 2)).join(' '),
          ];
    return lines.map(
      (line) =>
        html`<span class="ed-line-mask"
          ><span class="ed-line-inner">${line}</span></span
        >`,
    );
  }

  protected header() {
    return html`<header>
      ${this.settings.heading
        ? html`<h2>${this.text(this.settings.heading)}</h2>`
        : nothing}${this.settings.intro
        ? html`<p>${this.text(this.settings.intro)}</p>`
        : nothing}
    </header>`;
  }

  protected link(row = this.settings) {
    return safeUrl(row.link) && this.text(row.cta)
      ? html`<a class="cta" href=${safeUrl(row.link)}
          ><span class="cta-label">${this.text(row.cta)}</span>
          <span class="cta-arrow" aria-hidden="true">↗</span></a
        >`
      : nothing;
  }

  protected catalog(
    raw: unknown,
    source = 'selected',
    limit = 1,
    position = 0,
  ): unknown {
    const ids = (Array.isArray(raw) ? raw : [raw])
      .map(scalar)
      .filter((v) => /^\d+$/.test(String(v)))
      .map(Number);
    if (!ids.length && source !== 'latest' && source !== 'offers')
      return nothing;
    return html`<slot
      name=${'catalog-' + position}
      data-source=${source}
      data-ids=${JSON.stringify(ids)}
      data-limit=${limit}
    ></slot>`;
  }

  /**
   * Subclasses override this to register GSAP/ScrollTrigger animations scoped to `root`.
   */
  protected setupMotion(_root: HTMLElement, _motion: MotionConfig): void {}

  protected motionSignatureKey(): string {
    const m = this.motion;
    return JSON.stringify([
      this.layout,
      this.direction,
      m.enabled,
      m.intensity,
      m.speed,
      m.style,
      m.imageReveal,
      m.parallax,
      m.hover,
      this.settings.heading,
      this.settings.image,
      this.rows.length,
    ]);
  }

  protected refreshMotion(force = false): void {
    const root = this.renderRoot.querySelector('section');
    if (!root) return;
    const key = this.motionSignatureKey();
    if (!force && key === this.lastMotionKey) return;
    this.lastMotionKey = key;
    if (this.motionRaf !== undefined) {
      cancelAnimationFrame(this.motionRaf);
      this.motionRaf = undefined;
    }
    this.entranceObserver?.disconnect();
    this.entranceObserver = undefined;
    this.motionCtx?.revert();
    this.motionCtx = undefined;
    const m = this.motion;
    if (!m.enabled) return;

    const runMotion = () => {
      if (!this.isConnected) return;
      this.motionCtx?.revert();
      this.motionCtx = createScopedMotion(this.renderRoot as ShadowRoot, () => {
        this.setupMotion(root, m);
      });
    };

    if (typeof IntersectionObserver === 'undefined') {
      runMotion();
      return;
    }

    // Wait one frame so sibling sections & aspect-ratio boxes settle their layout height
    this.motionRaf = requestAnimationFrame(() => {
      this.motionRaf = undefined;
      if (!this.isConnected) return;
      this.entranceObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            this.entranceObserver?.disconnect();
            this.entranceObserver = undefined;
            runMotion();
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -10% 0px' },
      );
      this.entranceObserver.observe(root);
    });
  }

  private ensureCatalogStyles() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('tw-editorial-catalog-styles')) return;
    const style = document.createElement('style');
    style.id = 'tw-editorial-catalog-styles';
    style.textContent = `
      salla-products-list[data-section-catalog] .s-products-list-wrapper {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
        gap: 18px;
        align-items: stretch;
      }
      salla-products-list[data-section-catalog][limit="1"] .s-products-list-wrapper {
        grid-template-columns: minmax(0, 260px);
      }
      salla-products-list[data-section-catalog] salla-product-card.s-product-card-entry {
        display: flex;
        flex-direction: column;
        border: 1px solid rgba(32, 32, 30, 0.14);
        background: #ffffff;
        color: #20201e;
        position: relative;
        overflow: hidden;
      }
      salla-products-list[data-section-catalog] .s-product-card-image {
        position: relative;
        aspect-ratio: 4 / 5;
        overflow: hidden;
        background: #f4f2ee;
      }
      salla-products-list[data-section-catalog] .s-product-card-image::before,
      salla-products-list[data-section-catalog] .s-product-card-image::after {
        content: none !important;
        display: none !important;
      }
      salla-products-list[data-section-catalog] .s-product-card-image a {
        display: block;
        width: 100%;
        height: 100%;
      }
      salla-products-list[data-section-catalog] .s-product-card-image img.s-product-card-image-cover {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
      }
      salla-products-list[data-section-catalog] salla-product-card.s-product-card-entry:hover .s-product-card-image img.s-product-card-image-cover {
        transform: scale(1.04);
      }
      salla-products-list[data-section-catalog] .s-product-card-promotion-title {
        position: absolute;
        top: 10px;
        inset-inline-start: 10px;
        background: #20201e;
        color: #f7f5f1;
        font-size: 0.68rem;
        letter-spacing: 0.08em;
        padding: 3px 8px;
        z-index: 2;
      }
      salla-products-list[data-section-catalog] salla-button.s-product-card-wishlist-btn {
        position: absolute;
        top: 8px;
        inset-inline-end: 8px;
        z-index: 2;
      }
      salla-products-list[data-section-catalog] .s-product-card-wishlist-btn button {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.9);
        border: 1px solid rgba(32, 32, 30, 0.14);
        display: grid;
        place-items: center;
        color: #20201e;
        cursor: pointer;
        padding: 0;
      }
      salla-products-list[data-section-catalog] .s-product-card-wishlist-btn svg {
        width: 14px;
        height: 14px;
        fill: currentColor;
        display: block;
      }
      salla-products-list[data-section-catalog] .s-product-card-content {
        padding: 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex: 1;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-title {
        margin: 0;
        font-size: 0.92rem;
        font-weight: 500;
        line-height: 1.4;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-title a {
        color: #20201e;
        text-decoration: none;
      }
      salla-products-list[data-section-catalog] .s-product-card-sale-price,
      salla-products-list[data-section-catalog] .s-product-card-starting-price {
        display: flex;
        align-items: baseline;
        gap: 8px;
        flex-wrap: wrap;
      }
      salla-products-list[data-section-catalog] .s-product-card-sale-price h4,
      salla-products-list[data-section-catalog] .s-product-card-starting-price h4 {
        margin: 0;
        font-size: 0.95rem;
        font-weight: 600;
        color: #20201e;
      }
      salla-products-list[data-section-catalog] .s-product-card-sale-price span {
        font-size: 0.8rem;
        text-decoration: line-through;
        opacity: 0.55;
      }
      salla-products-list[data-section-catalog] .s-product-card-starting-price p {
        margin: 0;
        font-size: 0.74rem;
        opacity: 0.65;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-footer {
        margin-top: auto;
        padding-top: 6px;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-footer button.s-button-element {
        width: 100%;
        padding: 9px 14px;
        border: 1px solid #20201e;
        background: transparent;
        color: #20201e;
        font-size: 0.78rem;
        letter-spacing: 0.06em;
        cursor: pointer;
        transition: background-color 0.25s ease, color 0.25s ease;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-footer button.s-button-element:not(:disabled):hover {
        background: #20201e;
        color: #f7f5f1;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-footer button.s-button-element:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      salla-products-list[data-section-catalog] .s-infinite-scroll-status,
      salla-products-list[data-section-catalog] .s-hidden {
        display: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  protected updated(_changed?: unknown) {
    // Project native cards into the section while retaining the host theme's styles.
    this.ensureCatalogStyles();
    const old = new Map(
      Array.from(this.children)
        .filter((el) => el.hasAttribute('data-section-catalog'))
        .map((el) => [el.slot, el]),
    );
    for (const slot of this.renderRoot.querySelectorAll<HTMLSlotElement>(
      'slot[data-source]',
    )) {
      const { source = '', ids = '[]', limit = '1' } = slot.dataset;
      const key = JSON.stringify([source, ids, limit]);
      let list = old.get(slot.name);
      old.delete(slot.name);
      if (list?.getAttribute('data-section-catalog') === key) continue;
      list?.remove();
      list = document.createElement('salla-products-list');
      list.slot = slot.name;
      list.setAttribute('data-section-catalog', key);
      list.setAttribute('source', source);
      list.setAttribute('source-value', ids);
      list.setAttribute('limit', limit);
      this.append(list);
    }
    for (const list of old.values()) list.remove();

    this.refreshMotion();
  }

  protected abstract body(): unknown;

  render() {
    const s = this.settings;
    const m = this.motion;
    const timing = motionTiming(m);
    return html`<section
      dir=${this.direction}
      class=${this.layout}
      data-motion=${m.enabled ? 'on' : 'off'}
      data-intensity=${m.intensity}
      data-speed=${m.speed}
      data-style=${m.style}
      data-reveal=${m.imageReveal}
      data-parallax=${m.parallax ? 'on' : 'off'}
      data-hover=${m.hover ? 'on' : 'off'}
      style=${styleMap({
        backgroundColor: String(s.surface),
        color: String(s.ink),
        '--motion-duration': `${Math.round(360 * timing.speedScale)}ms`,
        '--motion-ease':
          m.style === 'architectural'
            ? 'cubic-bezier(0.16, 1, 0.3, 1)'
            : 'cubic-bezier(0.22, 1, 0.36, 1)',
      })}
    >
      <div class="wrap">${this.body()}</div>
    </section>`;
  }
}

export const shared = css`
  :host {
    display: block;
    min-width: 0;
    font-family: var(
      --font-sans,
      'Plus Jakarta Sans',
      'Inter',
      'IBM Plex Sans Arabic',
      -apple-system,
      BlinkMacSystemFont,
      sans-serif
    );
    --font-editorial: 'Cormorant Garamond', 'Didot', 'Bodoni MT', 'Amiri',
      'Noto Naskh Arabic', Georgia, serif;
    --hairline: color-mix(in srgb, currentColor 18%, transparent);
    --hairline-strong: color-mix(in srgb, currentColor 42%, transparent);
    --surface-tint: color-mix(in srgb, currentColor 4%, transparent);
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  section {
    overflow-wrap: anywhere;
    line-height: 1.55;
    position: relative;
  }
  .wrap {
    max-width: 1440px;
    margin: auto;
    padding: clamp(32px, 5vw, 72px) clamp(18px, 4.5vw, 56px);
  }
  h2,
  h3,
  p,
  figure,
  dl,
  dd {
    margin: 0;
  }
  h2 {
    font-family: var(--font-editorial);
    font-size: clamp(2.1rem, 4.2vw, 4.25rem);
    line-height: 1.04;
    letter-spacing: -0.025em;
    font-weight: 400;
    text-wrap: balance;
  }
  [dir='rtl'] h2 {
    letter-spacing: normal;
    line-height: 1.24;
    font-weight: 600;
  }
  h3 {
    font-family: var(--font-editorial);
    font-size: clamp(1.25rem, 2.2vw, 1.85rem);
    line-height: 1.25;
    font-weight: 500;
  }
  p {
    max-width: 52ch;
    white-space: pre-line;
    font-size: 0.95rem;
    line-height: 1.65;
    opacity: 0.84;
  }
  header p,
  p + p {
    margin-block-start: 14px;
  }
  img,
  video,
  picture {
    display: block;
    width: 100%;
    min-width: 0;
  }
  img,
  video {
    height: 100%;
    object-fit: cover;
  }
  picture {
    height: 100%;
  }
  button,
  select {
    font: inherit;
    color: inherit;
  }
  button,
  summary {
    cursor: pointer;
  }
  button {
    background: none;
    border: 0;
  }
  button:focus-visible,
  a:focus-visible,
  select:focus-visible,
  summary:focus-visible,
  video:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 3px;
  }
  .ed-line-mask {
    display: block;
    overflow: hidden;
    padding-block-end: 0.16em;
    margin-block-end: -0.16em;
  }
  .ed-line-inner {
    display: block;
  }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 0.72rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    opacity: 0.68;
  }
  [dir='rtl'] .eyebrow {
    letter-spacing: 0.04em;
  }
  .cta {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 14px;
    padding: 13px 26px;
    border: 1px solid currentColor;
    background: transparent;
    color: currentColor;
    text-decoration: none;
    font-size: 0.82rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    font-weight: 500;
    margin-block-start: 24px;
    overflow: hidden;
    transition:
      color var(--motion-duration, 360ms) var(--motion-ease, ease),
      background-color var(--motion-duration, 360ms) var(--motion-ease, ease),
      border-color var(--motion-duration, 360ms) var(--motion-ease, ease);
  }
  [dir='rtl'] .cta {
    letter-spacing: 0.02em;
  }
  .cta .cta-arrow {
    display: inline-block;
    transition: transform var(--motion-duration, 360ms) var(--motion-ease, ease);
  }
  [dir='rtl'] .cta .cta-arrow {
    transform: scaleX(-1);
  }
  section[data-hover='on'] .cta:hover {
    background: currentColor;
  }
  section[data-hover='on'] .cta:hover .cta-label,
  section[data-hover='on'] .cta:hover .cta-arrow {
    filter: invert(1);
  }
  section[data-hover='on'] .cta:hover .cta-arrow {
    transform: translate(3px, -3px);
  }
  [dir='rtl'] section[data-hover='on'] .cta:hover .cta-arrow {
    transform: scaleX(-1) translate(3px, -3px);
  }
  .rule {
    border-block-start: 1px solid var(--hairline);
  }
  ::slotted(salla-products-list) {
    display: block;
    min-width: 0;
    margin-block-start: 20px;
  }
  button[aria-pressed='true'] {
    font-weight: 600;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      transition-duration: 0s !important;
      animation-duration: 0s !important;
    }
  }
`;
