import { theme } from '../theme.js';

class VbCheckbox extends HTMLElement {
  static get formAssociated() { return true; }
  static get observedAttributes() { return ['checked', 'disabled', 'name', 'value']; }

  constructor() { super(); this._internals = this.attachInternals(); }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: inline-flex; }
        .wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; }
        input {
          appearance: none; width: 1rem; height: 1rem; flex-shrink: 0;
          border-radius: var(--vb-radius-sm); border: 1px solid var(--vb-border);
          background: var(--vb-background); cursor: pointer; transition: background 150ms, border-color 150ms;
          margin: 0;
        }
        input:checked { background: var(--vb-primary); border-color: var(--vb-primary); }
        input:focus-visible { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
        input:disabled { cursor: not-allowed; opacity: 0.5; }
        svg {
          position: absolute; pointer-events: none; width: 12px; height: 12px;
          color: var(--vb-primary-foreground); opacity: 0; transition: opacity 150ms;
        }
        input:checked + svg { opacity: 1; }
      </style>
      <span class="wrap">
        <input type="checkbox"
          ${this.hasAttribute('checked') ? 'checked' : ''}
          ${this.hasAttribute('disabled') ? 'disabled' : ''}
        />
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
      </span>`;

    this._syncForm();
    this.shadowRoot.querySelector('input').addEventListener('change', (e) => {
      this.toggleAttribute('checked', e.target.checked);
      this._syncForm();
      this.dispatchEvent(new CustomEvent('change', { detail: { checked: e.target.checked }, bubbles: true }));
    });
  }

  _syncForm() {
    const val = this.getAttribute('value') || 'on';
    this._internals.setFormValue(this.checked ? val : null);
  }

  get checked() { return this.shadowRoot?.querySelector('input')?.checked ?? false; }
  set checked(v) { const i = this.shadowRoot?.querySelector('input'); if (i) { i.checked = v; this.toggleAttribute('checked', v); this._syncForm(); } }
}

customElements.define('vb-checkbox', VbCheckbox);
