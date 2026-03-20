import { theme } from '../theme.js';

class VbSlider extends HTMLElement {
  static get formAssociated() { return true; }
  static get observedAttributes() { return ['value', 'min', 'max', 'step', 'disabled']; }

  constructor() { super(); this._internals = this.attachInternals(); }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._update(); }

  get value() { return Number(this.getAttribute('value')) || 0; }
  set value(v) { this.setAttribute('value', String(v)); }

  _render() {
    const min = this.getAttribute('min') || '0';
    const max = this.getAttribute('max') || '100';
    const step = this.getAttribute('step') || '1';
    const disabled = this.hasAttribute('disabled');

    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: flex; width: 100%; height: 1.25rem; align-items: center; touch-action: none; user-select: none; }
        :host([disabled]) { opacity: 0.5; pointer-events: none; }
        .container { position: relative; width: 100%; height: 100%; display: flex; align-items: center; }
        .track { position: relative; width: 100%; height: 0.25rem; border-radius: 9999px; background: var(--vb-secondary); cursor: pointer; }
        .range { position: absolute; height: 100%; background: var(--vb-primary); border-radius: 9999px; }
        .thumb {
          position: absolute; top: 50%; width: 0.875rem; height: 0.875rem;
          border-radius: 9999px; border: 2px solid var(--vb-primary); background: var(--vb-background);
          transform: translate(-50%, -50%); cursor: grab; transition: box-shadow 150ms;
          z-index: 1;
        }
        .thumb:active { cursor: grabbing; }
        .thumb:focus-visible { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
      </style>
      <div class="container">
        <div class="track">
          <div class="range"></div>
        </div>
        <div class="thumb" tabindex="${disabled ? -1 : 0}" role="slider"
          aria-valuemin="${min}" aria-valuemax="${max}" aria-valuenow="${this.value}"></div>
      </div>`;

    this._update();
    this._internals.setFormValue(String(this.value));
    this._bindEvents();
  }

  _update() {
    const range = this.shadowRoot?.querySelector('.range');
    const thumb = this.shadowRoot?.querySelector('.thumb');
    if (!range || !thumb) return;
    const min = Number(this.getAttribute('min') || 0);
    const max = Number(this.getAttribute('max') || 100);
    const val = Math.min(max, Math.max(min, this.value));
    const pct = ((val - min) / (max - min)) * 100;
    range.style.width = `${pct}%`;
    thumb.style.left = `${pct}%`;
    thumb.setAttribute('aria-valuenow', String(val));
  }

  _bindEvents() {
    const track = this.shadowRoot.querySelector('.track');
    const thumb = this.shadowRoot.querySelector('.thumb');
    const min = () => Number(this.getAttribute('min') || 0);
    const max = () => Number(this.getAttribute('max') || 100);
    const step = () => Number(this.getAttribute('step') || 1);

    const valFromX = (x) => {
      const rect = track.getBoundingClientRect();
      const pct = Math.min(1, Math.max(0, (x - rect.left) / rect.width));
      const raw = pct * (max() - min()) + min();
      return Math.round(raw / step()) * step();
    };

    const set = (v) => {
      this.setAttribute('value', String(Math.min(max(), Math.max(min(), v))));
      this._internals.setFormValue(String(this.value));
      this.dispatchEvent(new CustomEvent('input', { detail: { value: this.value }, bubbles: true }));
    };

    let dragging = false;
    const onMove = (e) => { if (dragging) set(valFromX(e.touches ? e.touches[0].clientX : e.clientX)); };
    const onUp = () => { dragging = false; document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onUp); document.removeEventListener('touchmove', onMove); document.removeEventListener('touchend', onUp); this.dispatchEvent(new CustomEvent('change', { detail: { value: this.value }, bubbles: true })); };
    const startDrag = (e) => { e.preventDefault(); dragging = true; thumb.focus(); document.addEventListener('mousemove', onMove); document.addEventListener('mouseup', onUp); document.addEventListener('touchmove', onMove); document.addEventListener('touchend', onUp); };

    thumb.addEventListener('mousedown', startDrag);
    thumb.addEventListener('touchstart', startDrag);
    track.addEventListener('click', (e) => { set(valFromX(e.clientX)); });

    thumb.addEventListener('keydown', (e) => {
      const s = step();
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); set(this.value + s); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); set(this.value - s); }
      else if (e.key === 'Home') { e.preventDefault(); set(min()); }
      else if (e.key === 'End') { e.preventDefault(); set(max()); }
    });
  }
}

customElements.define('vb-slider', VbSlider);
