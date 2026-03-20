import { theme } from '../theme.js';

class VbInputGroup extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host {
          display: flex; align-items: stretch; min-width: 0;
          border-radius: var(--vb-radius-md); border: 1px solid var(--vb-input);
          background: var(--vb-background); overflow: hidden;
          transition: box-shadow 200ms;
        }
        :host(:focus-within) { box-shadow: 0 0 0 3px color-mix(in oklch, var(--vb-primary) 10%, transparent); }
      </style>
      <slot></slot>`;
  }
}

class VbInputGroupAddon extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    const align = this.getAttribute('align') || 'start';
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host {
          display: flex; align-items: center; gap: 0.25rem; padding: 0 0.75rem;
          color: var(--vb-muted-foreground); font-size: 0.875rem;
          border-${align === 'end' ? 'left' : 'right'}: 1px solid var(--vb-border);
          ${align === 'start' ? 'order:-1' : 'order:1'};
        }
        ::slotted(svg) { width: 1rem; height: 1rem; flex-shrink: 0; }
      </style>
      <slot></slot>`;
  }
}

class VbInputGroupInput extends HTMLElement {
  static get observedAttributes() { return ['type', 'placeholder', 'disabled', 'name', 'value']; }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this._render();
  }

  attributeChangedCallback() { if (this.shadowRoot) this._render(); }

  get value() { return this.shadowRoot?.querySelector('input')?.value ?? ''; }
  set value(v) { const i = this.shadowRoot?.querySelector('input'); if (i) i.value = v; }

  _render() {
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: flex; flex: 1; min-width: 0; }
        input {
          flex: 1; min-width: 0; height: 2.25rem; padding: 0.5rem 0.75rem;
          font-size: 0.875rem; font-family: inherit; background: transparent;
          border: none; color: var(--vb-foreground); outline: none;
        }
        input::placeholder { color: var(--vb-muted-foreground); }
        input:disabled { cursor: not-allowed; opacity: 0.5; }
      </style>
      <input
        type="${this.getAttribute('type') || 'text'}"
        ${this.getAttribute('placeholder') ? `placeholder="${this.getAttribute('placeholder')}"` : ''}
        ${this.hasAttribute('disabled') ? 'disabled' : ''}
        ${this.getAttribute('name') ? `name="${this.getAttribute('name')}"` : ''}
        ${this.getAttribute('value') ? `value="${this.getAttribute('value')}"` : ''}
      />`;

    this.shadowRoot.querySelector('input').addEventListener('input', (e) => {
      this.dispatchEvent(new CustomEvent('input', { detail: { value: e.target.value }, bubbles: true }));
    });
  }
}

customElements.define('vb-input-group', VbInputGroup);
customElements.define('vb-input-group-addon', VbInputGroupAddon);
customElements.define('vb-input-group-input', VbInputGroupInput);
