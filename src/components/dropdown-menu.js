import { theme } from '../theme.js';

class VbDropdownMenu extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { position: relative; display: inline-block; }</style><slot></slot>`;
    this.addEventListener('click', (e) => {
      if (e.target.closest('vb-dropdown-trigger')) { const c = this.querySelector('vb-dropdown-content'); if (c) c.toggle(); }
    });
    this._onOut = (e) => { if (!this.contains(e.target)) this.querySelector('vb-dropdown-content')?.hide(); };
    this._onKey = (e) => { if (e.key === 'Escape') this.querySelector('vb-dropdown-content')?.hide(); };
    document.addEventListener('click', this._onOut);
    document.addEventListener('keydown', this._onKey);
  }
  disconnectedCallback() { document.removeEventListener('click', this._onOut); document.removeEventListener('keydown', this._onKey); }
}

class VbDropdownTrigger extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: inline-flex; cursor: pointer; }</style><slot></slot>`;
    this.setAttribute('role', 'button'); this.setAttribute('tabindex', '0'); this.setAttribute('aria-haspopup', 'true');
    this.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); } });
  }
}

class VbDropdownContent extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const a = this.getAttribute('align') || 'end';
    const css = a === 'start' ? 'left:0;' : a === 'center' ? 'left:50%;transform:translateX(-50%);' : 'right:0;';
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: none; position: absolute; top: 100%; margin-top: 0.25rem; ${css} z-index: 50; min-width: 8rem;
          border-radius: var(--vb-radius-lg, 0.5rem); border: 1px solid var(--vb-border);
          background: var(--vb-popover); color: var(--vb-popover-foreground);
          box-shadow: 0 4px 12px rgba(0,0,0,.08); transform-origin: top; }
        :host([open]) { display: block; animation: dropIn 150ms ease; }
        :host([closing]) { display: block; animation: dropOut 100ms ease forwards; }
        .menu { padding: 0.25rem; }
        @keyframes dropIn { from { opacity: 0; transform: scaleY(0.96) translateY(-4px); } to { opacity: 1; transform: scaleY(1) translateY(0); } }
        @keyframes dropOut { from { opacity: 1; transform: scaleY(1) translateY(0); } to { opacity: 0; transform: scaleY(0.96) translateY(-4px); } }
      </style>
      <div class="menu" role="menu"><slot></slot></div>`;
    this.addEventListener('keydown', (e) => {
      const items = [...this.querySelectorAll('vb-dropdown-item:not([disabled])')];
      if (!items.length) return;
      const i = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    });
  }
  toggle() { this.hasAttribute('open') ? this.hide() : this.show(); }
  show() { this.removeAttribute('closing'); this.setAttribute('open', ''); const f = this.querySelector('vb-dropdown-item:not([disabled])'); if (f) f.focus(); }
  hide() {
    if (!this.hasAttribute('open')) return;
    this.setAttribute('closing', '');
    setTimeout(() => {
      this.removeAttribute('closing');
      this.removeAttribute('open');
      this.closest('vb-dropdown-menu')?.querySelector('vb-dropdown-trigger')?.focus();
    }, 100);
  }
}

class VbDropdownItem extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const d = this.hasAttribute('destructive');
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: flex; width: 100%; align-items: center; padding: 0.375rem 0.5rem; border-radius: var(--vb-radius-sm, 0.25rem);
          font-size: 0.875rem; cursor: pointer; outline: none; transition: background 100ms; color: ${d ? 'var(--vb-destructive)' : 'inherit'}; }
        :host(:hover), :host(:focus) { background: var(--vb-accent); color: var(--vb-accent-foreground); }
        :host([disabled]) { pointer-events: none; opacity: 0.5; }
      </style><slot></slot>`;
    this.setAttribute('role', 'menuitem'); this.setAttribute('tabindex', '-1');
    this.addEventListener('click', () => { this.closest('vb-dropdown-menu')?.querySelector('vb-dropdown-content')?.hide(); });
  }
}

class VbDropdownSeparator extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme} :host { display: block; height: 1px; margin: 0.25rem -0.25rem; background: var(--vb-muted); }</style>`;
  }
}

class VbDropdownLabel extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host { display: block; padding: 0.375rem 0.5rem; font-size: 0.875rem; font-weight: 600; }</style><slot></slot>`;
  }
}

customElements.define('vb-dropdown-menu', VbDropdownMenu);
customElements.define('vb-dropdown-trigger', VbDropdownTrigger);
customElements.define('vb-dropdown-content', VbDropdownContent);
customElements.define('vb-dropdown-item', VbDropdownItem);
customElements.define('vb-dropdown-separator', VbDropdownSeparator);
customElements.define('vb-dropdown-label', VbDropdownLabel);
