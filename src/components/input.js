import { theme } from '../theme.js';

class VbInput extends HTMLElement {
  static get formAssociated() { return true; }
  static get observedAttributes() { return ['type', 'placeholder', 'disabled', 'required', 'name', 'value']; }

  constructor() { super(); this._internals = this.attachInternals(); }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._render(); }

  get value() { return this.shadowRoot?.querySelector('input')?.value ?? ''; }
  set value(v) { const i = this.shadowRoot?.querySelector('input'); if (i) { i.value = v; this._internals.setFormValue(v); } }

  _render() {
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: block; }
        input {
          display: block; width: 100%; height: 2.25rem; padding: 0.5rem 1rem;
          font-size: 0.875rem; line-height: 1.25; font-family: inherit;
          background: var(--vb-background); border: 1px solid var(--vb-border); border-radius: var(--vb-radius-md);
          color: var(--vb-foreground); transition: border-color 200ms, box-shadow 200ms;
        }
        input::placeholder { color: var(--vb-muted-foreground); }
        input:focus { outline: none; border-color: var(--vb-primary); box-shadow: 0 0 0 3px color-mix(in oklch, var(--vb-primary) 5%, transparent); }
        input:disabled { cursor: not-allowed; opacity: 0.5; }
      </style>
      <input
        type="${this.getAttribute('type') || 'text'}"
        ${this.getAttribute('placeholder') ? `placeholder="${this.getAttribute('placeholder')}"` : ''}
        ${this.hasAttribute('disabled') ? 'disabled' : ''}
        ${this.hasAttribute('required') ? 'required' : ''}
        ${this.getAttribute('value') ? `value="${this.getAttribute('value')}"` : ''}
      />`;

    const input = this.shadowRoot.querySelector('input');
    this._internals.setFormValue(input.value);
    input.addEventListener('input', (e) => {
      this._internals.setFormValue(e.target.value);
      this.dispatchEvent(new CustomEvent('input', { detail: { value: e.target.value }, bubbles: true }));
    });
  }
}

customElements.define('vb-input', VbInput);
