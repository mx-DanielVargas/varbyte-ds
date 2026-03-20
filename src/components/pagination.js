import { theme } from '../theme.js';

class VbPagination extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: flex; justify-content: center; }</style><nav role="navigation" aria-label="pagination"><slot></slot></nav>`;
  }
}

class VbPaginationContent extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: flex; align-items: center; gap: 0.25rem; }</style><slot></slot>`;
  }
}

class VbPaginationItem extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const active = this.hasAttribute('active');
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: inline-flex; }
        a { display: inline-flex; align-items: center; justify-content: center; width: 2.25rem; height: 2.25rem;
          border-radius: var(--vb-radius-md); font-size: 0.875rem; font-weight: 500; text-decoration: none;
          transition: background 150ms; color: var(--vb-foreground); cursor: pointer;
          ${active ? `border: 1px solid var(--vb-input); background: var(--vb-background);` : ''} }
        a:hover { background: var(--vb-accent); color: var(--vb-accent-foreground); }
        a:focus-visible { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
      </style>
      <a href="${this.getAttribute('href') || '#'}" ${active ? 'aria-current="page"' : ''}><slot></slot></a>`;
  }
}

class VbPaginationPrev extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        a { display: inline-flex; align-items: center; gap: 0.25rem; height: 2.25rem; padding: 0 0.625rem 0 0.5rem;
          border-radius: var(--vb-radius-md); font-size: 0.875rem; font-weight: 500; text-decoration: none;
          color: var(--vb-foreground); transition: background 150ms; cursor: pointer; }
        a:hover { background: var(--vb-accent); color: var(--vb-accent-foreground); }
        svg { width: 1rem; height: 1rem; }
      </style>
      <a href="${this.getAttribute('href') || '#'}" aria-label="Previous page">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 18-6-6 6-6"/></svg>
        <slot>Previous</slot>
      </a>`;
  }
}

class VbPaginationNext extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        a { display: inline-flex; align-items: center; gap: 0.25rem; height: 2.25rem; padding: 0 0.5rem 0 0.625rem;
          border-radius: var(--vb-radius-md); font-size: 0.875rem; font-weight: 500; text-decoration: none;
          color: var(--vb-foreground); transition: background 150ms; cursor: pointer; }
        a:hover { background: var(--vb-accent); color: var(--vb-accent-foreground); }
        svg { width: 1rem; height: 1rem; }
      </style>
      <a href="${this.getAttribute('href') || '#'}" aria-label="Next page">
        <slot>Next</slot>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg>
      </a>`;
  }
}

class VbPaginationEllipsis extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme} :host { display: inline-flex; align-items: center; justify-content: center; width: 2.25rem; height: 2.25rem; color: var(--vb-muted-foreground); }</style>
      <span aria-hidden="true">…</span>`;
  }
}

customElements.define('vb-pagination', VbPagination);
customElements.define('vb-pagination-content', VbPaginationContent);
customElements.define('vb-pagination-item', VbPaginationItem);
customElements.define('vb-pagination-prev', VbPaginationPrev);
customElements.define('vb-pagination-next', VbPaginationNext);
customElements.define('vb-pagination-ellipsis', VbPaginationEllipsis);
