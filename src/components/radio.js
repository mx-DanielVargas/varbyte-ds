import { theme } from '../theme.js';

class VbRadioGroup extends HTMLElement {
  static get formAssociated() { return true; }
  static get observedAttributes() { return ['value']; }

  constructor() { super(); this._internals = this.attachInternals(); }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    const vertical = this.getAttribute('orientation') !== 'horizontal';
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: grid; gap: 0.5rem; ${vertical ? '' : 'grid-auto-flow:column;grid-auto-columns:max-content;'} }
      </style>
      <slot></slot>`;

    this.addEventListener('vb-radio-select', (e) => {
      this.setAttribute('value', e.detail.value);
    });

    requestAnimationFrame(() => {
      const v = this.getAttribute('value');
      if (v) this._select(v);
    });
  }

  attributeChangedCallback(_, __, val) { if (val) this._select(val); }

  _select(val) {
    this.querySelectorAll('vb-radio-item').forEach(item => {
      item.toggleAttribute('checked', item.getAttribute('value') === val);
    });
    this._internals.setFormValue(val);
    this.dispatchEvent(new CustomEvent('change', { detail: { value: val }, bubbles: true }));
  }
}

class VbRadioItem extends HTMLElement {
  static get observedAttributes() { return ['checked', 'disabled']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: inline-flex; align-items: center; gap: 0.5rem; cursor: pointer; }
        :host([disabled]) { cursor: not-allowed; opacity: 0.5; pointer-events: none; }
        .radio {
          width: 1rem; height: 1rem; flex-shrink: 0; border-radius: 9999px;
          border: 1px solid var(--vb-input); background: var(--vb-background);
          display: flex; align-items: center; justify-content: center; transition: border-color 150ms;
        }
        :host([checked]) .radio { border-color: var(--vb-primary); }
        .dot {
          width: 0.5rem; height: 0.5rem; border-radius: 9999px;
          background: var(--vb-primary); transform: scale(0); transition: transform 150ms;
        }
        :host([checked]) .dot { transform: scale(1); }
        :host(:focus-visible) .radio { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
      </style>
      <span class="radio"><span class="dot"></span></span>
      <slot></slot>`;

    this.setAttribute('role', 'radio');
    this.setAttribute('tabindex', '0');
    this.addEventListener('click', () => this._select());
    this.addEventListener('keydown', (e) => {
      if (e.key === ' ') { e.preventDefault(); this._select(); }
      const group = this.closest('vb-radio-group');
      if (!group) return;
      const items = [...group.querySelectorAll('vb-radio-item:not([disabled])')];
      const idx = items.indexOf(this);
      let next = idx;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % items.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + items.length) % items.length;
      else return;
      e.preventDefault();
      items[next].focus();
      items[next]._select();
    });
  }

  _select() {
    if (this.hasAttribute('disabled')) return;
    this.dispatchEvent(new CustomEvent('vb-radio-select', { detail: { value: this.getAttribute('value') }, bubbles: true }));
  }

  attributeChangedCallback(name) {
    if (name === 'checked') this.setAttribute('aria-checked', String(this.hasAttribute('checked')));
  }
}

customElements.define('vb-radio-group', VbRadioGroup);
customElements.define('vb-radio-item', VbRadioItem);
