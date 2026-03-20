import { theme } from '../theme.js';

class VbLabel extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: inline-block; font-size: 0.875rem; font-weight: 500; line-height: 1; color: var(--vb-foreground); }
      </style>
      <label><slot></slot></label>`;
  }
}

class VbTextarea extends HTMLElement {
  static get formAssociated() { return true; }
  static get observedAttributes() { return ['placeholder', 'disabled', 'required', 'name', 'rows']; }

  constructor() { super(); this._internals = this.attachInternals(); }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._render(); }

  get value() { return this.shadowRoot?.querySelector('textarea')?.value ?? ''; }
  set value(v) { const t = this.shadowRoot?.querySelector('textarea'); if (t) { t.value = v; this._internals.setFormValue(v); } }

  _render() {
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: block; }
        textarea {
          display: block; width: 100%; min-height: 5rem; padding: 0.5rem 0.75rem;
          font-size: 0.875rem; font-family: inherit; line-height: 1.5;
          background: var(--vb-background); border: 1px solid var(--vb-border); border-radius: var(--vb-radius-md);
          color: var(--vb-foreground); resize: vertical; transition: border-color 200ms, box-shadow 200ms;
        }
        textarea::placeholder { color: var(--vb-muted-foreground); }
        textarea:focus { outline: none; border-color: var(--vb-primary); box-shadow: 0 0 0 3px color-mix(in oklch, var(--vb-primary) 5%, transparent); }
        textarea:disabled { cursor: not-allowed; opacity: 0.5; }
      </style>
      <textarea
        ${this.getAttribute('placeholder') ? `placeholder="${this.getAttribute('placeholder')}"` : ''}
        ${this.hasAttribute('disabled') ? 'disabled' : ''}
        ${this.hasAttribute('required') ? 'required' : ''}
        rows="${this.getAttribute('rows') || '3'}"
      ></textarea>`;

    const ta = this.shadowRoot.querySelector('textarea');
    this._internals.setFormValue(ta.value);
    ta.addEventListener('input', (e) => {
      this._internals.setFormValue(e.target.value);
      this.dispatchEvent(new CustomEvent('input', { detail: { value: e.target.value }, bubbles: true }));
    });
  }
}

customElements.define('vb-label', VbLabel);
customElements.define('vb-textarea', VbTextarea);
