import { theme } from '../theme.js';

class VbTooltip extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme}:host{position:relative;display:inline-block}</style><slot></slot>`;

    const show = () => this.querySelector('vb-tooltip-content')?.setAttribute('open', '');
    const hide = () => this.querySelector('vb-tooltip-content')?.removeAttribute('open');

    this.addEventListener('mouseenter', show);
    this.addEventListener('mouseleave', hide);
    this.addEventListener('focusin', show);
    this.addEventListener('focusout', hide);
    this.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  }
}

class VbTooltipTrigger extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host{cursor:default;display:inline-block}</style><slot></slot>`;
    this.setAttribute('tabindex', '0');
  }
}

class VbTooltipContent extends HTMLElement {
  static get observedAttributes() { return ['side']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._render(); }

  _render() {
    const side = this.getAttribute('side') || 'top';
    const positions = {
      top: 'bottom:100%;left:50%;transform:translateX(-50%);margin-bottom:0.5rem',
      bottom: 'top:100%;left:50%;transform:translateX(-50%);margin-top:0.5rem',
      left: 'right:100%;top:50%;transform:translateY(-50%);margin-right:0.5rem',
      right: 'left:100%;top:50%;transform:translateY(-50%);margin-left:0.5rem',
    };

    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host {
          display: none; position: absolute; z-index: 50;
          ${positions[side] || positions.top};
        }
        :host([open]) { display: block; }
        .tip {
          overflow: hidden; border-radius: var(--vb-radius-md); border: 1px solid var(--vb-border);
          background: var(--vb-popover); padding: 0.375rem 0.75rem;
          font-size: 0.875rem; color: var(--vb-popover-foreground);
          box-shadow: var(--vb-shadow-md); white-space: nowrap;
        }
      </style>
      <div class="tip" role="tooltip"><slot></slot></div>`;
  }
}

customElements.define('vb-tooltip', VbTooltip);
customElements.define('vb-tooltip-trigger', VbTooltipTrigger);
customElements.define('vb-tooltip-content', VbTooltipContent);
