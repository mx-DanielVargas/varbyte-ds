import { theme } from '../theme.js';

class VbCard extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: block; border-radius: var(--vb-radius-lg); border: 1px solid var(--vb-border); background: var(--vb-card); color: var(--vb-card-foreground); overflow: hidden; box-shadow: var(--vb-shadow-sm); }
      </style>
      <slot></slot>`;
  }
}

class VbCardHeader extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme}:host{display:flex;flex-direction:column;gap:0.375rem;padding:1.5rem}</style>
      <slot></slot>`;
  }
}

class VbCardTitle extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme}:host{display:block;font-size:1.5rem;font-weight:600;line-height:1;letter-spacing:-0.02em}</style>
      <slot></slot>`;
  }
}

class VbCardDescription extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme}:host{display:block;font-size:0.875rem;color:var(--vb-muted-foreground)}</style>
      <slot></slot>`;
  }
}

class VbCardContent extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme}:host{display:block;padding:0 1.5rem 1.5rem}</style>
      <slot></slot>`;
  }
}

class VbCardFooter extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme}:host{display:flex;align-items:center;gap:0.5rem;padding:0 1.5rem 1.5rem}</style>
      <slot></slot>`;
  }
}

customElements.define('vb-card', VbCard);
customElements.define('vb-card-header', VbCardHeader);
customElements.define('vb-card-title', VbCardTitle);
customElements.define('vb-card-description', VbCardDescription);
customElements.define('vb-card-content', VbCardContent);
customElements.define('vb-card-footer', VbCardFooter);
