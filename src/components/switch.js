import { theme } from '../theme.js';

class VbSwitch extends HTMLElement {
  static get formAssociated() { return true; }
  static get observedAttributes() { return ['checked', 'disabled', 'name']; }

  constructor() { super(); this._internals = this.attachInternals(); }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: inline-flex; }
        button {
          display: inline-flex; height: 1.5rem; width: 2.75rem; flex-shrink: 0;
          align-items: center; border-radius: 9999px; border: 2px solid transparent;
          cursor: pointer; transition: background 150ms; padding: 0;
          background: var(--vb-input);
        }
        button:active { transform: scale(0.95); }
        :host([checked]) button { background: var(--vb-primary); }
        button:focus-visible { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
        button:disabled { cursor: not-allowed; opacity: 0.5; }
        .thumb {
          pointer-events: none; display: block; width: 1.25rem; height: 1.25rem;
          border-radius: 9999px; background: var(--vb-background);
          box-shadow: var(--vb-shadow-sm); transition: transform 150ms;
          transform: translateX(0);
        }
        :host([checked]) .thumb { transform: translateX(1.25rem); }
      </style>
      <button type="button" role="switch" aria-checked="${this.hasAttribute('checked')}">
        <span class="thumb"></span>
      </button>`;

    this._syncForm();
    this.shadowRoot.querySelector('button').addEventListener('click', () => {
      if (this.hasAttribute('disabled')) return;
      this.toggleAttribute('checked');
      this._syncForm();
      this.dispatchEvent(new CustomEvent('change', { detail: { checked: this.hasAttribute('checked') }, bubbles: true }));
    });
  }

  _syncForm() {
    const val = this.getAttribute('value') || 'on';
    this._internals.setFormValue(this.hasAttribute('checked') ? val : null);
  }

  attributeChangedCallback(name) {
    const btn = this.shadowRoot?.querySelector('button');
    if (!btn) return;
    if (name === 'checked') { btn.setAttribute('aria-checked', String(this.hasAttribute('checked'))); this._syncForm(); }
    if (name === 'disabled') btn.disabled = this.hasAttribute('disabled');
  }
}

customElements.define('vb-switch', VbSwitch);
