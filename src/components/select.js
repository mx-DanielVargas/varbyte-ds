import { theme } from '../theme.js';

class VbSelect extends HTMLElement {
  static get formAssociated() { return true; }
  static get observedAttributes() { return ['placeholder', 'disabled', 'required', 'name', 'value']; }

  constructor() { super(); this._internals = this.attachInternals(); }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: block; }
        select {
          display: flex; width: 100%; height: 2.5rem; align-items: center;
          padding: 0.5rem 0.75rem; font-size: 0.875rem; font-family: inherit;
          background: var(--vb-background); border: 1px solid var(--vb-input);
          border-radius: var(--vb-radius-lg); color: var(--vb-foreground);
          cursor: pointer; transition: border-color 200ms, box-shadow 200ms;
          appearance: auto;
        }
        select:focus { outline: none; border-color: var(--vb-ring); box-shadow: 0 0 0 2px color-mix(in oklch, var(--vb-ring) 20%, transparent); }
        select:disabled { cursor: not-allowed; opacity: 0.5; }
      </style>
      <select
        ${this.hasAttribute('disabled') ? 'disabled' : ''}
        ${this.hasAttribute('required') ? 'required' : ''}
      ></select>`;

    const select = this.shadowRoot.querySelector('select');
    const placeholder = this.getAttribute('placeholder');

    if (placeholder) {
      const opt = document.createElement('option');
      opt.value = ''; opt.disabled = true; opt.selected = true; opt.textContent = placeholder;
      select.appendChild(opt);
    }

    this.querySelectorAll('option').forEach(opt => select.appendChild(opt.cloneNode(true)));

    const val = this.getAttribute('value');
    if (val) select.value = val;

    this._internals.setFormValue(select.value);
    select.addEventListener('change', (e) => {
      this.setAttribute('value', e.target.value);
      this._internals.setFormValue(e.target.value);
      this.dispatchEvent(new CustomEvent('change', { detail: { value: e.target.value }, bubbles: true }));
    });
  }

  get value() { return this.shadowRoot?.querySelector('select')?.value ?? ''; }
  set value(v) { const s = this.shadowRoot?.querySelector('select'); if (s) { s.value = v; this._internals.setFormValue(v); } }
}

customElements.define('vb-select', VbSelect);
