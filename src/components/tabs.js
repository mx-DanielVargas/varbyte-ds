import { theme } from '../theme.js';

class VbTabs extends HTMLElement {
  static get observedAttributes() { return ['value']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme}:host{display:block;width:100%}</style><slot></slot>`;

    // Activate default tab
    requestAnimationFrame(() => {
      const v = this.getAttribute('value');
      if (v) this._activate(v);
    });
  }

  attributeChangedCallback(_, __, val) { if (val) this._activate(val); }

  _activate(val) {
    this.querySelectorAll('vb-tabs-trigger').forEach(t => {
      t.toggleAttribute('active', t.getAttribute('value') === val);
    });
    this.querySelectorAll('vb-tabs-content').forEach(c => {
      c.toggleAttribute('active', c.getAttribute('value') === val);
    });
  }
}

class VbTabsList extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host {
          display: inline-flex; align-items: center; justify-content: center;
          height: 2.5rem; border-radius: var(--vb-radius-lg); background: var(--vb-muted);
          padding: 0.25rem; color: var(--vb-muted-foreground); gap: 0.25rem;
        }
      </style>
      <div role="tablist" style="display:contents"><slot></slot></div>`;

    // Keyboard navigation
    this.addEventListener('keydown', (e) => {
      const triggers = [...this.querySelectorAll('vb-tabs-trigger')];
      const idx = triggers.indexOf(document.activeElement);
      if (idx === -1) return;
      let next = idx;
      if (e.key === 'ArrowRight') next = (idx + 1) % triggers.length;
      else if (e.key === 'ArrowLeft') next = (idx - 1 + triggers.length) % triggers.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = triggers.length - 1;
      else return;
      e.preventDefault();
      triggers[next].focus();
      triggers[next].click();
    });
  }
}

class VbTabsTrigger extends HTMLElement {
  static get observedAttributes() { return ['active']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host {
          display: inline-flex; align-items: center; justify-content: center;
          white-space: nowrap; border-radius: var(--vb-radius-md); padding: 0.375rem 0.75rem;
          font-size: 0.875rem; font-weight: 500; font-family: inherit;
          color: var(--vb-muted-foreground); cursor: pointer; transition: all 150ms;
          background: transparent; border: none; outline: none;
        }
        :host(:hover) { color: var(--vb-foreground); }
        :host(:active) { transform: scale(0.97); }
        :host([active]) { background: var(--vb-background); color: var(--vb-foreground); box-shadow: var(--vb-shadow-sm); }
        :host(:focus-visible) { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
      </style>
      <slot></slot>`;

    this.setAttribute('role', 'tab');
    this.setAttribute('tabindex', '0');

    this.addEventListener('click', () => {
      const tabs = this.closest('vb-tabs');
      if (tabs) tabs.setAttribute('value', this.getAttribute('value'));
    });
  }

  attributeChangedCallback(name) {
    if (name === 'active') {
      this.setAttribute('aria-selected', String(this.hasAttribute('active')));
      this.setAttribute('tabindex', this.hasAttribute('active') ? '0' : '-1');
    }
  }
}

class VbTabsContent extends HTMLElement {
  static get observedAttributes() { return ['active']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: none; margin-top: 0.5rem; }
        :host([active]) { display: block; }
        :host(:focus-visible) { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
      </style>
      <slot></slot>`;
    this.setAttribute('role', 'tabpanel');
    this.setAttribute('tabindex', '0');
  }
}

customElements.define('vb-tabs', VbTabs);
customElements.define('vb-tabs-list', VbTabsList);
customElements.define('vb-tabs-trigger', VbTabsTrigger);
customElements.define('vb-tabs-content', VbTabsContent);
