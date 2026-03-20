import { theme } from '../theme.js';

const variants = {
  default: 'background:color-mix(in oklch,var(--vb-muted) 80%,transparent);color:var(--vb-foreground)',
  destructive: 'background:color-mix(in oklch,var(--vb-destructive) 5%,transparent);color:var(--vb-foreground)',
  success: 'background:color-mix(in oklch,var(--vb-success) 5%,transparent);color:var(--vb-foreground)',
  warning: 'background:color-mix(in oklch,var(--vb-warning) 5%,transparent);color:var(--vb-foreground)',
  info: 'background:color-mix(in oklch,var(--vb-info) 5%,transparent);color:var(--vb-foreground)',
};

const iconColors = {
  default: 'color:var(--vb-foreground)',
  destructive: 'color:var(--vb-destructive)',
  success: 'color:var(--vb-success)',
  warning: 'color:var(--vb-warning)',
  info: 'color:var(--vb-info)',
};

class VbAlert extends HTMLElement {
  static get observedAttributes() { return ['variant']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._render(); }

  _render() {
    const v = this.getAttribute('variant') || 'default';
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: block; }
        .alert {
          position: relative; width: 100%; border-radius: var(--vb-radius-lg);
          padding: 1rem; ${variants[v] || variants.default};
        }
        ::slotted(svg) { position: absolute; left: 1rem; top: 1rem; ${iconColors[v] || iconColors.default}; }
        ::slotted(*:not(svg)) { padding-left: 1.75rem; }
      </style>
      <div class="alert" role="alert"><slot></slot></div>`;
  }
}

class VbAlertTitle extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme}:host{display:block;font-weight:500;line-height:1;letter-spacing:-0.01em;margin-bottom:0.25rem}</style>
      <slot></slot>`;
  }
}

class VbAlertDescription extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme}:host{display:block;font-size:0.875rem;opacity:0.9}</style>
      <slot></slot>`;
  }
}

customElements.define('vb-alert', VbAlert);
customElements.define('vb-alert-title', VbAlertTitle);
customElements.define('vb-alert-description', VbAlertDescription);
