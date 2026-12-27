import { css, html, nothing, unsafeCSS, PropertyValues } from 'lit';
import { state } from 'lit/decorators.js';
import { keyed } from 'lit/directives/keyed.js';
import Swiper from 'swiper';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import coreStyles from 'swiper/css?inline';
import paginationStyles from 'swiper/css/pagination?inline';
import accessibilityStyles from 'swiper/css/a11y?inline';
import { SelectionSection } from '../../collection/selection';
import { bounded, safeUrl, Settings, shared } from '../../collection/section';
import {
  MotionConfig,
  animateImageReveal,
  createEntranceTimeline,
  gsap,
  isTestEnvironment,
  motionTiming,
} from '../../collection/motion';
import { defaults, translations } from './defaults';

export default class InMotion extends SelectionSection {
  protected defaults = defaults;
  protected translations = translations;
  @state() private playing = -1;
  private swiper?: Swiper;
  private signature = '';
  private switchTl?: gsap.core.Timeline;

  static styles = [
    unsafeCSS(coreStyles),
    unsafeCSS(paginationStyles),
    unsafeCSS(accessibilityStyles),
    shared,
    css`
      .top-bar {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        gap: 24px;
        padding-block-end: 20px;
        border-block-end: 1px solid var(--hairline);
      }

      .top-bar header {
        max-width: 44rem;
      }

      .reel-counter {
        font-family: var(--font-editorial);
        font-size: 1.1rem;
        letter-spacing: 0.08em;
        opacity: 0.72;
        white-space: nowrap;
      }

      .feature {
        display: grid;
        grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
        gap: clamp(24px, 4.5vw, 64px);
        align-items: start;
        margin-block-start: clamp(24px, 3.5vw, 40px);
      }

      .gallery-body {
        margin-block-start: clamp(24px, 3.5vw, 40px);
      }

      .frame {
        position: relative;
        aspect-ratio: 16 / 9;
        background: #161513;
        color: #ffffff;
        overflow: hidden;
      }

      .frame img,
      .frame video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.9s var(--motion-ease, cubic-bezier(0.22, 1, 0.36, 1));
      }

      section[data-hover='on'] .frame:hover img {
        transform: scale(1.03);
      }

      .frame button {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        width: 100%;
        color: #ffffff;
        background: linear-gradient(
          to top,
          rgba(16, 15, 14, 0.42),
          rgba(16, 15, 14, 0.08) 50%,
          transparent
        );
      }

      .play {
        display: grid;
        place-items: center;
        width: 64px;
        height: 64px;
        border: 1px solid rgba(255, 255, 255, 0.85);
        border-radius: 50%;
        background: rgba(18, 17, 15, 0.42);
        font-size: 1rem;
        transition:
          transform var(--motion-duration, 360ms) var(--motion-ease, ease),
          background-color var(--motion-duration, 360ms) ease;
      }

      section[data-hover='on'] .frame button:hover .play {
        transform: scale(1.08);
        background: rgba(18, 17, 15, 0.78);
      }

      .play-label {
        font-size: 0.68rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        opacity: 0.88;
      }

      [dir='rtl'] .play-label {
        letter-spacing: 0.02em;
      }

      .story-meta {
        padding-block-start: 16px;
      }

      .story-meta .eyebrow {
        margin-block-end: 6px;
      }

      .story h3 {
        font-size: clamp(1.35rem, 2.2vw, 1.9rem);
        margin-block-end: 6px;
      }

      /* Featured Reel Index */
      .index {
        border-block-start: 1px solid var(--hairline);
      }

      .index button {
        position: relative;
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 16px;
        text-align: start;
        width: 100%;
        padding: 18px 0;
        border-block-end: 1px solid var(--hairline);
        opacity: 0.58;
        transition: opacity var(--motion-duration, 300ms) ease;
      }

      .index button .reel-title {
        display: inline-flex;
        align-items: baseline;
        gap: 14px;
        font-family: var(--font-editorial);
        font-size: 1.2rem;
      }

      .index button .reel-num {
        font-size: 0.85rem;
        opacity: 0.65;
      }

      .index button .reel-tag {
        font-size: 0.68rem;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        opacity: 0.65;
      }

      [dir='rtl'] .index button .reel-tag {
        letter-spacing: 0.02em;
      }

      section[data-hover='on'] .index button:hover,
      .index button[aria-pressed='true'] {
        opacity: 1;
      }

      .index button[aria-pressed='true']::before {
        content: '';
        position: absolute;
        inset-inline-start: 0;
        bottom: -1px;
        width: 44px;
        height: 2px;
        background: currentColor;
      }

      /* Gallery Swiper */
      .swiper {
        min-width: 0;
      }

      .swiper-slide {
        height: auto;
      }

      .gallery .frame {
        aspect-ratio: 4 / 3;
      }

      .controls-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        margin-block-start: 22px;
        padding-block-start: 16px;
        border-block-start: 1px solid var(--hairline);
      }

      .progress-track {
        flex: 1;
        max-width: 260px;
        height: 2px;
        background: var(--hairline);
        position: relative;
        overflow: hidden;
      }

      .progress-fill {
        position: absolute;
        inset: 0;
        background: currentColor;
        transform-origin: left center;
        transform: scaleX(0.33);
        transition: transform 0.25s ease-out;
      }

      [dir='rtl'] .progress-fill {
        transform-origin: right center;
      }

      .controls {
        display: flex;
        gap: 12px;
        align-items: center;
      }

      .controls button {
        border: 1px solid var(--hairline-strong);
        width: 42px;
        height: 42px;
        display: grid;
        place-items: center;
        transition:
          background-color var(--motion-duration, 300ms) ease,
          color var(--motion-duration, 300ms) ease;
      }

      section[data-hover='on'] .controls button:not(:disabled):hover {
        background: currentColor;
        color: var(--card-surface, #f7f5f1);
      }

      .controls button:disabled {
        opacity: 0.35;
      }

      .swiper-pagination {
        position: static;
        width: auto;
        --swiper-pagination-color: currentColor;
      }

      .swiper-button-lock,
      .swiper-pagination-lock {
        display: none !important;
      }

      .controls .swiper-pagination-bullet {
        padding: 0;
      }

      @media (max-width: 767px) {
        .top-bar {
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
        }
        .feature {
          display: block;
        }
        .index {
          margin-block-start: 24px;
        }
        .gallery .frame {
          aspect-ratio: 4 / 5;
        }
        .controls-bar {
          flex-wrap: wrap;
        }
        .progress-track {
          max-width: none;
          flex-basis: 100%;
        }
      }
    `,
  ];

  private stop() {
    this.shadowRoot?.querySelectorAll('video').forEach((v) => v.pause());
    this.playing = -1;
  }

  private destroy() {
    this.swiper?.destroy(true, true);
    this.swiper = undefined;
    this.signature = '';
  }

  disconnectedCallback() {
    this.switchTl?.kill();
    this.switchTl = undefined;
    this.stop();
    this.destroy();
    super.disconnectedCallback();
  }

  protected willUpdate(changes: PropertyValues) {
    super.willUpdate(changes);
    if (changes.has('config')) this.stop();
  }

  protected choose(index: number) {
    if (index === this.active) return;
    if (!this.motion.enabled || isTestEnvironment()) {
      super.choose(index);
      return;
    }

    this.switchTl?.kill();
    const frame = this.renderRoot.querySelector<HTMLElement>('.feature .frame');
    const media = frame?.querySelector<HTMLElement>('img, video') ?? null;
    const meta = this.renderRoot.querySelector<HTMLElement>('.feature .story-meta');
    const t = motionTiming(this.motion);
    const clipEase =
      this.motion.style === 'architectural' ? 'expo.inOut' : 'power3.inOut';

    const openNext = () => {
      super.choose(index);
      this.updateComplete.then(() => {
        if (!this.isConnected) return;
        const nextFrame =
          this.renderRoot.querySelector<HTMLElement>('.feature .frame');
        const nextImg = nextFrame?.querySelector<HTMLElement>('img') ?? null;
        const nextPlay = nextFrame?.querySelector<HTMLElement>('button');
        const nextMeta =
          this.renderRoot.querySelector<HTMLElement>('.feature .story-meta');

        const openTl = gsap.timeline();
        this.switchTl = openTl;

        if (nextFrame) {
          animateImageReveal(openTl, nextFrame, nextImg, this.motion, 0);
        }
        if (nextPlay) {
          openTl.fromTo(
            nextPlay,
            { opacity: 0, scale: 0.88 },
            {
              opacity: 1,
              scale: 1,
              duration: t.textDuration * 0.7,
              ease: t.ease,
              clearProps: 'opacity,transform',
            },
            0.16,
          );
        }
        if (nextMeta) {
          openTl.fromTo(
            nextMeta,
            { opacity: 0, y: 12 },
            {
              opacity: 1,
              y: 0,
              duration: t.textDuration * 0.7,
              ease: t.ease,
              clearProps: 'opacity,transform',
            },
            0.1,
          );
        }
      });
    };

    if (!frame) {
      openNext();
      return;
    }

    const closeTl = gsap.timeline({ onComplete: openNext });
    this.switchTl = closeTl;

    const closeClip =
      this.motion.imageReveal === 'iris'
        ? 'inset(14% 12% 14% 12%)'
        : this.motion.imageReveal === 'none'
          ? undefined
          : 'inset(0% 0% 100% 0%)';

    if (closeClip) {
      closeTl.fromTo(
        frame,
        { clipPath: 'inset(0% 0% 0% 0%)' },
        {
          clipPath: closeClip,
          duration: t.revealDuration * 0.52,
          ease: clipEase,
        },
        0,
      );
    }
    if (media) {
      closeTl.to(
        media,
        {
          scale: 1.06,
          opacity: this.motion.imageReveal === 'none' ? 0 : 0.85,
          duration: t.revealDuration * 0.52,
          ease: clipEase,
        },
        0,
      );
    }
    if (meta) {
      closeTl.to(
        meta,
        {
          opacity: 0,
          y: -8,
          duration: t.textDuration * 0.45,
          ease: t.ease,
        },
        0,
      );
    }
  }

  private updateProgress(progress: number) {
    const fill = this.renderRoot.querySelector<HTMLElement>('.progress-fill');
    if (!fill) return;
    const clamped = Math.max(0.15, Math.min(1, progress));
    fill.style.transform = `scaleX(${clamped})`;
  }

  protected updated() {
    super.updated();
    const el = this.renderRoot.querySelector<HTMLElement>('.swiper');
    if (!el || !this.isConnected) {
      this.destroy();
      return;
    }
    const s = this.settings;
    const desktop = bounded(s.desktop, 1, 4, 2);
    const gap = bounded(s.gap, 0, 48, 16);
    const signature = JSON.stringify([
      desktop,
      gap,
      s.arrows,
      s.pagination,
      this.rows,
      this.ar,
    ]);
    if (signature !== this.signature || el !== this.swiper?.el) {
      this.destroy();
      this.signature = signature;
      const root = this.renderRoot;
      this.swiper = new Swiper(el, {
        modules: [Navigation, Pagination, A11y],
        direction: 'horizontal',
        slidesPerView: 1,
        spaceBetween: gap,
        watchOverflow: true,
        speed: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 420,
        breakpoints: {
          768: { slidesPerView: Math.min(2, desktop) },
          1025: { slidesPerView: desktop },
        },
        navigation: this.on(s.arrows)
          ? {
              prevEl: root.querySelector<HTMLElement>('.prev'),
              nextEl: root.querySelector<HTMLElement>('.next'),
            }
          : false,
        pagination: this.on(s.pagination)
          ? {
              el: root.querySelector<HTMLElement>('.swiper-pagination'),
              clickable: true,
            }
          : false,
        a11y: {
          enabled: true,
          prevSlideMessage: this.ar ? 'المشهد السابق' : 'Previous story',
          nextSlideMessage: this.ar ? 'المشهد التالي' : 'Next story',
          paginationBulletMessage: this.ar
            ? 'المشهد {{index}}'
            : 'Story {{index}}',
        },
        on: {
          slideChange: () => {
            this.stop();
          },
          slideChangeTransitionStart: (sw) => {
            if (!this.motion.enabled) return;
            const activeSlide = sw.slides[sw.activeIndex];
            const meta = activeSlide?.querySelector<HTMLElement>('.story-meta');
            if (meta) {
              const t = motionTiming(this.motion);
              gsap.fromTo(
                meta,
                { opacity: 0, y: 14 },
                {
                  opacity: 1,
                  y: 0,
                  duration: t.textDuration * 0.8,
                  ease: t.ease,
                  clearProps: 'opacity,transform',
                },
              );
            }
          },
          progress: (_sw, progress) => {
            this.updateProgress(progress);
          },
        },
      });
    }
    this.swiper!.changeLanguageDirection(this.direction);
    this.swiper!.update();
    this.updateProgress(
      this.rows.length > 1 ? (this.swiper!.progress || 1 / this.rows.length) : 1,
    );
  }

  protected setupMotion(root: HTMLElement, motion: MotionConfig): void {
    const t = motionTiming(motion);
    const heading = root.querySelector<HTMLElement>('h2');
    const lines = heading
      ? Array.from(heading.querySelectorAll<HTMLElement>('.ed-line-inner'))
      : [];
    const frames = Array.from(root.querySelectorAll<HTMLElement>('.frame'));
    const indexItems = Array.from(
      root.querySelectorAll<HTMLElement>('.index button, .story-meta'),
    );

    const tl = createEntranceTimeline(root);

    if (lines.length) {
      tl.from(
        lines,
        {
          yPercent: 112,
          duration: t.textDuration,
          stagger: t.stagger,
          ease: t.ease,
          clearProps: 'transform',
        },
        0,
      );
    }

    if (frames[0]) {
      animateImageReveal(
        tl,
        frames[0],
        frames[0].querySelector('img'),
        motion,
        0.08,
      );
    }

    if (indexItems.length) {
      tl.from(
        indexItems,
        {
          opacity: 0,
          y: t.offsetY * 0.5,
          duration: t.textDuration * 0.85,
          stagger: t.stagger,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
        0.24,
      );
    }
  }

  private async play(i: number) {
    this.stop();
    this.playing = i;
    await this.updateComplete;
    const video = this.renderRoot.querySelector('video');
    if (video && this.motion.enabled && !isTestEnvironment()) {
      const t = motionTiming(this.motion);
      gsap.fromTo(
        video,
        { opacity: 0.35, scale: 1.04 },
        {
          opacity: 1,
          scale: 1,
          duration: t.textDuration * 0.85,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
      );
    }
    try {
      await video?.play();
    } catch {
      /* Native playback controls remain available. */
    }
  }

  private story(r: Settings, i: number) {
    const clip = safeUrl(r.clip);
    const ar = this.ar;
    return html`<article class="story">
      <div class="frame">
        ${this.playing === i && clip
          ? keyed(
              clip,
              html`<video
                controls
                playsinline
                preload="metadata"
                .muted=${this.on(this.settings.muted)}
                src=${clip}
                poster=${safeUrl(r.poster)}
                aria-label=${this.text(r.title)}
              >
                ${safeUrl(r.captions)
                  ? html`<track
                      kind="captions"
                      src=${safeUrl(r.captions)}
                      srclang=${ar ? 'ar' : 'en'}
                      default
                    />`
                  : nothing}
              </video>`,
            )
          : html`${this.photo(r.poster, r.title)}${clip
              ? html`<button
                  aria-label=${(ar ? 'تشغيل ' : 'Play ') +
                  this.text(r.title)}
                  @click=${() => this.play(i)}
                >
                  <span aria-hidden="true" class="play">▶</span>
                  <span class="play-label"
                    >${ar ? 'تشغيل الفيلم' : 'Watch film'}</span
                  >
                </button>`
              : nothing}`}
      </div>
      <div class="story-meta">
        <span class="eyebrow"
          >${ar
            ? `مشهد ${String(i + 1).padStart(2, '0')}`
            : `Scene ${String(i + 1).padStart(2, '0')}`}</span
        >
        <h3>${this.text(r.title)}</h3>
        <p>${this.text(r.note)}</p>
        ${this.on(this.settings.products)
          ? this.catalog(r.product, 'selected', 1, i)
          : nothing}
      </div>
    </article>`;
  }

  body() {
    const rows = this.rows;
    const s = this.settings;
    const ar = this.ar;

    const top = html`<div
      class="top-bar"
      style=${`--card-surface:${String(s.surface || '#f7f5f1')}`}
    >
      <header>
        <span class="eyebrow"
          >${ar ? '05 — في الحركة' : '05 — In Motion'}</span
        >
        ${s.heading
          ? html`<h2>${this.editorialLines(this.text(s.heading))}</h2>`
          : nothing}
        ${s.intro ? html`<p>${this.text(s.intro)}</p>` : nothing}
      </header>
      ${rows.length
        ? html`<div class="reel-counter">
            ${ar ? 'الفيلم' : 'REEL'}
            ${String(this.active + 1).padStart(2, '0')} /
            ${String(rows.length).padStart(2, '0')}
          </div>`
        : nothing}
    </div>`;

    if (!rows.length) return top;

    return html`${top}
    ${this.layout === 'gallery'
      ? html`<div class="gallery-body">
          <div class="swiper" dir=${this.direction}>
            <div class="swiper-wrapper">
              ${rows.map(
                (r, i) => html`<div class="swiper-slide">${this.story(r, i)}</div>`,
              )}
            </div>
          </div>
          ${rows.length > 1
            ? html`<div class="controls-bar">
                <div class="progress-track" aria-hidden="true">
                  <div class="progress-fill"></div>
                </div>
                <div class="controls">
                  ${this.on(s.pagination)
                    ? html`<div class="swiper-pagination"></div>`
                    : nothing}
                  ${this.on(s.arrows)
                    ? html`<button
                          class="prev"
                          aria-label=${ar ? 'السابق' : 'Previous'}
                        >
                          ${ar ? '→' : '←'}
                        </button>
                        <button
                          class="next"
                          aria-label=${ar ? 'التالي' : 'Next'}
                        >
                          ${ar ? '←' : '→'}
                        </button>`
                    : nothing}
                </div>
              </div>`
            : nothing}
        </div>`
      : html`<div class="feature">
          ${this.story(rows[this.active] ?? rows[0], this.active)}
          <div class="index">
            ${rows.map(
              (r, i) =>
                html`<button
                  aria-pressed=${this.active === i}
                  @click=${() => {
                    this.stop();
                    this.choose(i);
                  }}
                >
                  <span class="reel-title">
                    <span class="reel-num"
                      >${String(i + 1).padStart(2, '0')}</span
                    >
                    <span>${this.text(r.title)}</span>
                  </span>
                  <span class="reel-tag"
                    >${safeUrl(r.clip)
                      ? ar
                        ? 'فيلم'
                        : 'Film'
                      : ar
                        ? 'لقطة'
                        : 'Still'}</span
                  >
                </button>`,
            )}
          </div>
        </div>`}`;
  }
}
