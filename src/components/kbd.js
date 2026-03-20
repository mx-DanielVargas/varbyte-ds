import { theme } from '../theme.js';

class VbKbd extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host {
          display: inline-flex; align-items: center; justify-content: center;
          height: 1.25rem; min-width: 1.25rem; padding: 0 0.375rem;
          border-radius: var(--vb-radius-sm, 0.25rem); border: 1px solid var(--vb-border);
          background: var(--vb-muted); color: var(--vb-muted-foreground);
          font-family: ui-monospace, monospace; font-size: 0.625rem; font-weight: 500; user-select: none;
        }
      </style>
      <slot></slot>`;
  }
}
customElements.define('vb-kbd', VbKbd);
