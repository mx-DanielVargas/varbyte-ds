import { theme } from '../theme.js';

class VbSeparator extends HTMLElement {
  static get observedAttributes() { return ['orientation']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._render(); }

  _render() {
    const vertical = this.getAttribute('orientation') === 'vertical';
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: block; flex-shrink: 0; background: var(--vb-border); }
        :host(:not([orientation="vertical"])) { height: 1px; width: 100%; }
        :host([orientation="vertical"]) { width: 1px; height: 100%; display: inline-block; }
      </style>
      <div role="separator" aria-orientation="${vertical ? 'vertical' : 'horizontal'}"></div>`;
  }
}

customElements.define('vb-separator', VbSeparator);
