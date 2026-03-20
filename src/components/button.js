import { theme } from '../theme.js';

const variants = {
  default: 'background:var(--vb-primary);color:var(--vb-primary-foreground)',
  destructive: 'background:color-mix(in oklch,var(--vb-destructive) 10%,transparent);color:var(--vb-destructive)',
  outline: 'background:var(--vb-background);border:1px solid var(--vb-input);color:var(--vb-foreground)',
  secondary: 'background:var(--vb-secondary);color:var(--vb-secondary-foreground)',
  ghost: 'background:transparent;color:var(--vb-foreground)',
  link: 'background:transparent;color:var(--vb-primary);text-decoration-offset:4px',
  success: 'background:color-mix(in oklch,var(--vb-success) 10%,transparent);color:var(--vb-success)',
  warning: 'background:color-mix(in oklch,var(--vb-warning) 10%,transparent);color:var(--vb-warning)',
  info: 'background:color-mix(in oklch,var(--vb-info) 10%,transparent);color:var(--vb-info)',
};

const sizes = {
  xs: 'height:1.75rem;padding:0 0.625rem;font-size:0.75rem;gap:0.375rem',
  sm: 'height:2rem;padding:0 0.75rem;font-size:0.75rem;gap:0.375rem',
  default: 'height:2.25rem;padding:0 1rem;font-size:0.875rem;gap:0.5rem',
  lg: 'height:2.5rem;padding:0 1.5rem;font-size:1rem;gap:0.625rem',
  xl: 'height:2.75rem;padding:0 2rem;font-size:1.125rem;gap:0.75rem',
};

class VbButton extends HTMLElement {
  static get observedAttributes() { return ['variant', 'size', 'pill', 'disabled', 'href']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._render(); }

  _render() {
    const v = this.getAttribute('variant') || 'default';
    const s = this.getAttribute('size') || 'default';
    const pill = this.hasAttribute('pill');
    const href = this.getAttribute('href');
    const disabled = this.hasAttribute('disabled');
    const tag = href ? 'a' : 'button';

    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: inline-flex; }
        .btn {
          display: inline-flex; align-items: center; justify-content: center;
          white-space: nowrap; font-weight: 500; font-family: inherit;
          border: none; cursor: pointer; text-decoration: none;
          transition: background 150ms, opacity 150ms;
          border-radius: ${pill ? '9999px' : 'var(--vb-radius-md)'};
          ${variants[v] || variants.default};
          ${sizes[s] || sizes.default};
        }
        .btn:hover { opacity: 0.9; }
        .btn:active { transform: scale(0.97); }
        .btn:focus-visible { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
        .btn[disabled] { pointer-events: none; opacity: 0.5; }
        ${v === 'link' ? '.btn:hover{text-decoration:underline}' : ''}
        ${v === 'ghost' ? '.btn:hover{background:var(--vb-accent);color:var(--vb-accent-foreground)}' : ''}
        ::slotted(svg) { width: 1em; height: 1em; flex-shrink: 0; pointer-events: none; }
      </style>
      <${tag} class="btn" ${href ? `href="${href}"` : ''} ${disabled ? 'disabled' : ''} ${tag === 'button' ? 'type="button"' : ''}>
        <slot name="left-icon"></slot>
        <slot></slot>
        <slot name="right-icon"></slot>
      </${tag}>`;
  }
}

customElements.define('vb-button', VbButton);
