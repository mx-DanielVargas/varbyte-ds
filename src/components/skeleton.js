import { theme } from '../theme.js';

class VbSkeleton extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host {
          display: block; background: var(--vb-muted); border-radius: var(--vb-radius-md);
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse { 50% { opacity: 0.5; } }
      </style>
      <slot></slot>`;
  }
}

customElements.define('vb-skeleton', VbSkeleton);
