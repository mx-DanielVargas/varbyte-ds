import { theme } from '../theme.js';

class VbSpinner extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const s = { sm: '1rem', default: '1.5rem', lg: '2rem' }[this.getAttribute('size')] || '1.5rem';
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: inline-flex; }
        svg { width: ${s}; height: ${s}; color: var(--vb-muted-foreground); animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      </style>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>`;
  }
}
customElements.define('vb-spinner', VbSpinner);
