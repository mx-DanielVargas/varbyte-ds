import { theme } from '../theme.js';

class VbToggle extends HTMLElement {
  static get observedAttributes() { return ['pressed', 'disabled']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: inline-flex; }
        button {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          height: 2.25rem; padding: 0 0.625rem; min-width: 2.25rem;
          border-radius: var(--vb-radius-md); font-size: 0.875rem; font-weight: 500; font-family: inherit;
          border: 1px solid var(--vb-input); background: transparent; color: var(--vb-foreground);
          cursor: pointer; transition: background 150ms, color 150ms;
        }
        button:hover { background: var(--vb-muted); color: var(--vb-muted-foreground); }
        button[aria-pressed="true"] { background: var(--vb-accent); color: var(--vb-accent-foreground); }
        button:focus-visible { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
        button:disabled { pointer-events: none; opacity: 0.5; }
        ::slotted(svg) { width: 1rem; height: 1rem; flex-shrink: 0; }
      </style>
      <button type="button" aria-pressed="${this.hasAttribute('pressed')}" ${this.hasAttribute('disabled') ? 'disabled' : ''}>
        <slot></slot>
      </button>`;
    this.shadowRoot.querySelector('button').addEventListener('click', () => {
      this.toggleAttribute('pressed');
      this._sync();
      this.dispatchEvent(new CustomEvent('toggle', { bubbles: true, detail: { pressed: this.hasAttribute('pressed') } }));
    });
  }

  attributeChangedCallback() { this._sync(); }
  _sync() { const b = this.shadowRoot?.querySelector('button'); if (b) b.setAttribute('aria-pressed', String(this.hasAttribute('pressed'))); }
}
customElements.define('vb-toggle', VbToggle);
