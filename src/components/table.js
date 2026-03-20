import { theme } from '../theme.js';

class VbTable extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: block; width: 100%; overflow: auto; }
        ::slotted(table) {
          width: 100%; border-collapse: collapse; font-size: 0.875rem; caption-side: bottom;
        }
      </style>
      <slot></slot>`;

    // Inject scoped styles into light DOM for native table elements
    if (!document.getElementById('vb-table-styles')) {
      const s = document.createElement('style');
      s.id = 'vb-table-styles';
      s.textContent = `
        vb-table table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
        vb-table thead tr { border-bottom: 1px solid var(--vb-border); }
        vb-table th {
          height: 3rem; padding: 0 1rem; text-align: left; vertical-align: middle;
          font-weight: 500; color: var(--vb-muted-foreground);
        }
        vb-table tbody tr { border-bottom: 1px solid var(--vb-border); transition: background 150ms; }
        vb-table tbody tr:last-child { border-bottom: none; }
        vb-table tbody tr:hover { background: color-mix(in oklch, var(--vb-muted) 50%, transparent); }
        vb-table td { padding: 1rem; vertical-align: middle; }
        vb-table caption { margin-top: 1rem; font-size: 0.875rem; color: var(--vb-muted-foreground); }
      `;
      document.head.appendChild(s);
    }
  }
}

customElements.define('vb-table', VbTable);
