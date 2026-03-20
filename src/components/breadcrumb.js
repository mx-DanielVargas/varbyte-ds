import { theme } from '../theme.js';

class VbBreadcrumb extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: block; }</style><nav aria-label="breadcrumb"><slot></slot></nav>`;
  }
}

class VbBreadcrumbList extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme} :host { display: flex; flex-wrap: wrap; align-items: center; gap: 0.375rem; font-size: 0.875rem; color: var(--vb-muted-foreground); }</style><slot></slot>`;
  }
}

class VbBreadcrumbItem extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: inline-flex; align-items: center; gap: 0.375rem; }</style><slot></slot>`;
  }
}

class VbBreadcrumbLink extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme} a { color: inherit; text-decoration: none; transition: color 150ms; } a:hover { color: var(--vb-foreground); }</style>
      <a href="${this.getAttribute('href') || '#'}"><slot></slot></a>`;
  }
}

class VbBreadcrumbPage extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme} :host { color: var(--vb-foreground); }</style><span aria-current="page"><slot></slot></span>`;
  }
}

class VbBreadcrumbSeparator extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme} :host { display: inline-flex; color: var(--vb-muted-foreground); } svg { width: 0.875rem; height: 0.875rem; }</style>
      <slot><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg></slot>`;
  }
}

customElements.define('vb-breadcrumb', VbBreadcrumb);
customElements.define('vb-breadcrumb-list', VbBreadcrumbList);
customElements.define('vb-breadcrumb-item', VbBreadcrumbItem);
customElements.define('vb-breadcrumb-link', VbBreadcrumbLink);
customElements.define('vb-breadcrumb-page', VbBreadcrumbPage);
customElements.define('vb-breadcrumb-separator', VbBreadcrumbSeparator);
