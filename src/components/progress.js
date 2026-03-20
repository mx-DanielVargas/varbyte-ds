import { theme } from '../theme.js';

class VbProgress extends HTMLElement {
  static get observedAttributes() { return ['value', 'max']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._render(); }

  _render() {
    const value = Number(this.getAttribute('value')) || 0;
    const max = Number(this.getAttribute('max')) || 100;
    const pct = Math.min(Math.max((value / max) * 100, 0), 100);

    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: block; }
        .track { position: relative; height: 0.25rem; width: 100%; overflow: hidden; border-radius: 9999px; background: var(--vb-secondary); }
        .bar { height: 100%; background: var(--vb-primary); transition: transform 300ms; border-radius: 9999px; }
      </style>
      <div class="track" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="${max}">
        <div class="bar" style="width:${pct}%"></div>
      </div>`;
  }
}

customElements.define('vb-progress', VbProgress);
