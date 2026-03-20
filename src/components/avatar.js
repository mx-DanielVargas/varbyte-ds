import { theme } from '../theme.js';

class VbAvatar extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const s = { sm: '2rem', default: '2.5rem', lg: '3rem' }[this.getAttribute('size')] || '2.5rem';
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme} :host { position: relative; display: inline-flex; width: ${s}; height: ${s}; flex-shrink: 0; overflow: hidden; border-radius: 9999px; }</style>
      <slot></slot>`;
  }
}

class VbAvatarImage extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>:host { position: absolute; inset: 0; z-index: 1; } img { width: 100%; height: 100%; object-fit: cover; }</style>
      <img src="${this.getAttribute('src') || ''}" alt="${this.getAttribute('alt') || ''}" />`;
    this.shadowRoot.querySelector('img').onerror = () => { this.style.display = 'none'; };
  }
}

class VbAvatarFallback extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>${theme} :host { display: flex; width: 100%; height: 100%; align-items: center; justify-content: center; border-radius: 9999px; background: var(--vb-muted); color: var(--vb-muted-foreground); font-size: 0.875rem; font-weight: 500; }</style>
      <slot></slot>`;
  }
}

customElements.define('vb-avatar', VbAvatar);
customElements.define('vb-avatar-image', VbAvatarImage);
customElements.define('vb-avatar-fallback', VbAvatarFallback);
