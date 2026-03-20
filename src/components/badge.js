import { theme } from '../theme.js';

const variants = {
  default: 'background:var(--vb-primary);color:var(--vb-primary-foreground)',
  secondary: 'background:var(--vb-secondary);color:var(--vb-secondary-foreground)',
  destructive: 'background:color-mix(in oklch,var(--vb-destructive) 10%,transparent);color:var(--vb-destructive)',
  outline: 'background:transparent;border:1px solid var(--vb-input);color:var(--vb-foreground)',
  success: 'background:color-mix(in oklch,var(--vb-success) 10%,transparent);color:var(--vb-success)',
  warning: 'background:color-mix(in oklch,var(--vb-warning) 10%,transparent);color:var(--vb-warning)',
  info: 'background:color-mix(in oklch,var(--vb-info) 10%,transparent);color:var(--vb-info)',
};

class VbBadge extends HTMLElement {
  static get observedAttributes() { return ['variant', 'href']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._render(); }

  _render() {
    const v = this.getAttribute('variant') || 'default';
    const href = this.getAttribute('href');
    const tag = href ? 'a' : 'span';

    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: inline-flex; }
        .badge {
          display: inline-flex; align-items: center; gap: 0.25rem;
          border-radius: var(--vb-radius-sm); padding: 0.125rem 0.625rem;
          font-size: 0.75rem; font-weight: 500; font-family: inherit;
          text-decoration: none; transition: background 150ms;
          ${variants[v] || variants.default};
        }
        .badge:focus-visible { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
        ::slotted(svg) { width: 12px; height: 12px; flex-shrink: 0; }
      </style>
      <${tag} class="badge" ${href ? `href="${href}"` : ''}><slot></slot></${tag}>`;
  }
}

customElements.define('vb-badge', VbBadge);
