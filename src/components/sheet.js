import { theme } from '../theme.js';

class VbSheet extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: contents; }</style><slot></slot>`;
  }
}

class VbSheetTrigger extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: inline-flex; cursor: pointer; }</style><slot></slot>`;
    this.setAttribute('role', 'button'); this.setAttribute('tabindex', '0');
    this.addEventListener('click', () => this.closest('vb-sheet')?.querySelector('vb-sheet-content')?.show());
    this.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); } });
  }
}

class VbSheetContent extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const side = this.getAttribute('side') || 'right';
    const sides = {
      top: 'inset: 0; bottom: auto; border-bottom: 1px solid var(--vb-border); transform: translateY(-100%);',
      right: 'inset: 0; left: auto; width: 75%; max-width: 24rem; border-left: 1px solid var(--vb-border); transform: translateX(100%);',
      bottom: 'inset: 0; top: auto; border-top: 1px solid var(--vb-border); transform: translateY(100%);',
      left: 'inset: 0; right: auto; width: 75%; max-width: 24rem; border-right: 1px solid var(--vb-border); transform: translateX(-100%);',
    };
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: none; }
        :host([open]) { display: block; }
        .overlay { position: fixed; inset: 0; z-index: 50; background: rgba(0,0,0,.4); backdrop-filter: blur(2px);
          animation: fadeIn 200ms ease; }
        :host([closing]) .overlay { animation: fadeOut 200ms ease forwards; }
        .panel { position: fixed; z-index: 50; background: var(--vb-background); padding: 1.5rem; box-shadow: -4px 0 16px rgba(0,0,0,.1);
          ${sides[side] || sides.right} transition: transform 200ms ease; }
        :host([open]:not([closing])) .panel { transform: translate(0); }
        :host([closing]) .panel { ${sides[side] || sides.right} }
        .close { position: absolute; right: 1rem; top: 1rem; background: none; border: none; color: var(--vb-muted-foreground); cursor: pointer; padding: 0.25rem; border-radius: 0.25rem; line-height: 0; }
        .close:hover { color: var(--vb-foreground); }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
      </style>
      <div class="overlay"></div>
      <div class="panel" role="dialog" aria-modal="true">
        <slot></slot>
        <button class="close"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>`;
    this.shadowRoot.querySelector('.overlay').addEventListener('click', () => this.hide());
    this.shadowRoot.querySelector('.close').addEventListener('click', () => this.hide());
    this._onKey = (e) => { if (e.key === 'Escape' && this.hasAttribute('open')) this.hide(); };
    document.addEventListener('keydown', this._onKey);
  }
  disconnectedCallback() { document.removeEventListener('keydown', this._onKey); }
  show() { this.removeAttribute('closing'); this.setAttribute('open', ''); document.body.style.overflow = 'hidden'; }
  hide() {
    this.setAttribute('closing', '');
    setTimeout(() => {
      this.removeAttribute('closing');
      this.removeAttribute('open');
      document.body.style.overflow = '';
      this.closest('vb-sheet')?.querySelector('vb-sheet-trigger')?.focus();
    }, 200);
  }
}

class VbSheetHeader extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }</style><slot></slot>`;
  }
}

class VbSheetTitle extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme} :host { font-size: 1.125rem; font-weight: 600; color: var(--vb-foreground); }</style><slot></slot>`;
  }
}

class VbSheetDescription extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme} :host { font-size: 0.875rem; color: var(--vb-muted-foreground); }</style><slot></slot>`;
  }
}

class VbSheetFooter extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: flex; justify-content: flex-end; gap: 0.5rem; margin-top: 1.5rem; }</style><slot></slot>`;
  }
}

customElements.define('vb-sheet', VbSheet);
customElements.define('vb-sheet-trigger', VbSheetTrigger);
customElements.define('vb-sheet-content', VbSheetContent);
customElements.define('vb-sheet-header', VbSheetHeader);
customElements.define('vb-sheet-title', VbSheetTitle);
customElements.define('vb-sheet-description', VbSheetDescription);
customElements.define('vb-sheet-footer', VbSheetFooter);
