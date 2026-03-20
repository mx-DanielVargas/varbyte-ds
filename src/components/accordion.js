import { theme } from '../theme.js';

let idCounter = 0;
const uid = (prefix) => `${prefix}-${++idCounter}`;

class VbAccordion extends HTMLElement {
  static get observedAttributes() { return ['type']; }

  get type() { return this.getAttribute('type') || 'single'; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme}:host{display:block;width:100%}</style><slot></slot>`;
  }
}

class VbAccordionItem extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme}:host{display:block;border-bottom:1px solid var(--vb-border)}</style><slot></slot>`;
  }
}

class VbAccordionTrigger extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    const open = this.hasAttribute('default-open');
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: block; }
        button {
          display: flex; width: 100%; flex: 1; align-items: center; justify-content: space-between;
          padding: 1rem 0; font-weight: 500; font-size: inherit; font-family: inherit;
          background: none; border: none; cursor: pointer; color: var(--vb-foreground);
          transition: all 150ms;
        }
        button:hover { text-decoration: underline; }
        button:active { transform: scale(0.98); }
        svg { width: 16px; height: 16px; flex-shrink: 0; transition: transform 200ms; }
        :host([open]) svg { transform: rotate(180deg); }
      </style>
      <button type="button" aria-expanded="${open}">
        <slot></slot>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </button>`;

    if (open) this.setAttribute('open', '');

    this.shadowRoot.querySelector('button').addEventListener('click', () => {
      const item = this.closest('vb-accordion-item');
      const accordion = this.closest('vb-accordion');
      const isOpen = this.hasAttribute('open');

      if (accordion?.type === 'single') {
        accordion.querySelectorAll('vb-accordion-trigger[open]').forEach(t => {
          if (t !== this) t.removeAttribute('open');
        });
      }

      this.toggleAttribute('open', !isOpen);
    });
  }

  static get observedAttributes() { return ['open']; }

  attributeChangedCallback(name) {
    if (name !== 'open') return;
    const btn = this.shadowRoot?.querySelector('button');
    if (!btn) return;
    const open = this.hasAttribute('open');
    btn.setAttribute('aria-expanded', String(open));

    // Toggle sibling content
    const content = this.closest('vb-accordion-item')?.querySelector('vb-accordion-content');
    if (content) content.toggleAttribute('open', open);
  }
}

class VbAccordionContent extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: none; overflow: hidden; font-size: 0.875rem; }
        :host([open]) { display: block; }
        .inner { padding: 0 0 1rem; }
      </style>
      <div class="inner"><slot></slot></div>`;

    const trigger = this.closest('vb-accordion-item')?.querySelector('vb-accordion-trigger');
    if (trigger?.hasAttribute('default-open')) this.setAttribute('open', '');
  }
}

customElements.define('vb-accordion', VbAccordion);
customElements.define('vb-accordion-item', VbAccordionItem);
customElements.define('vb-accordion-trigger', VbAccordionTrigger);
customElements.define('vb-accordion-content', VbAccordionContent);
