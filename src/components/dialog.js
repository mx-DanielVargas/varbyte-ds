import { theme } from '../theme.js';

class VbDialog extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme}:host{display:contents}</style><slot></slot>`;

    this.addEventListener('vb-dialog-open', () => this.open());
    this.addEventListener('vb-dialog-close', () => this.close());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.hasAttribute('open')) this.close();
    });
  }

  open() {
    this.setAttribute('open', '');
    const content = this.querySelector('vb-dialog-content');
    if (content) {
      content.removeAttribute('closing');
      content.setAttribute('open', '');
      requestAnimationFrame(() => {
        const first = content.shadowRoot?.querySelector('button, [tabindex]') ||
                      content.querySelector('button, input, [tabindex]');
        first?.focus();
      });
    }
  }

  close() {
    const content = this.querySelector('vb-dialog-content');
    if (content) {
      content.setAttribute('closing', '');
      setTimeout(() => {
        content.removeAttribute('closing');
        content.removeAttribute('open');
        this.removeAttribute('open');
        this.querySelector('vb-dialog-trigger')?.focus();
      }, 150);
    } else {
      this.removeAttribute('open');
    }
  }
}

class VbDialogTrigger extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host{display:inline-block;cursor:pointer}</style><slot></slot>`;
    this.setAttribute('tabindex', '0');
    this.setAttribute('role', 'button');

    const fire = () => this.dispatchEvent(new Event('vb-dialog-open', { bubbles: true }));
    this.addEventListener('click', fire);
    this.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fire(); } });
  }
}

class VbDialogContent extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { display: none; }
        :host([open]) { display: block; }
        .overlay {
          position: fixed; inset: 0; z-index: 50;
          background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center;
          animation: fadeIn 150ms ease;
        }
        :host([closing]) .overlay { animation: fadeOut 150ms ease forwards; }
        .panel {
          position: relative; width: 100%; max-width: 32rem;
          background: var(--vb-background); border: 1px solid var(--vb-border);
          border-radius: var(--vb-radius-lg); padding: 1.5rem;
          box-shadow: var(--vb-shadow-lg); display: grid; gap: 1rem;
          animation: scaleIn 150ms ease;
        }
        :host([closing]) .panel { animation: scaleOut 150ms ease forwards; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeOut { from { opacity: 1; } to { opacity: 0; } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes scaleOut { from { opacity: 1; transform: scale(1); } to { opacity: 0; transform: scale(0.95); } }
        .close {
          position: absolute; right: 1rem; top: 1rem; background: none; border: none;
          cursor: pointer; opacity: 0.7; color: var(--vb-foreground); padding: 0.25rem;
          border-radius: var(--vb-radius-sm); transition: opacity 150ms;
        }
        .close:hover { opacity: 1; }
        .close:focus-visible { outline: 2px solid var(--vb-ring); outline-offset: 2px; }
        .close svg { width: 16px; height: 16px; }
      </style>
      <div class="overlay" part="overlay">
        <div class="panel" role="dialog" aria-modal="true" part="panel">
          <slot></slot>
          <button class="close" type="button" aria-label="Close">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
      </div>`;

    this.shadowRoot.querySelector('.overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) this.dispatchEvent(new Event('vb-dialog-close', { bubbles: true }));
    });
    this.shadowRoot.querySelector('.close').addEventListener('click', () => {
      this.dispatchEvent(new Event('vb-dialog-close', { bubbles: true }));
    });
  }
}

class VbDialogHeader extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme}:host{display:flex;flex-direction:column;gap:0.375rem;text-align:center}@media(min-width:640px){:host{text-align:left}}</style><slot></slot>`;
  }
}

class VbDialogTitle extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme}:host{display:block;font-size:1.125rem;font-weight:600;line-height:1;letter-spacing:-0.01em}</style><slot></slot>`;
  }
}

class VbDialogDescription extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme}:host{display:block;font-size:0.875rem;color:var(--vb-muted-foreground)}</style><slot></slot>`;
  }
}

class VbDialogFooter extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>${theme}:host{display:flex;flex-direction:column-reverse;gap:0.5rem}@media(min-width:640px){:host{flex-direction:row;justify-content:flex-end}}</style><slot></slot>`;
  }
}

class VbDialogClose extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `<style>:host{display:inline-block;cursor:pointer}</style><slot></slot>`;
    this.addEventListener('click', () => this.dispatchEvent(new Event('vb-dialog-close', { bubbles: true })));
  }
}

customElements.define('vb-dialog', VbDialog);
customElements.define('vb-dialog-trigger', VbDialogTrigger);
customElements.define('vb-dialog-content', VbDialogContent);
customElements.define('vb-dialog-header', VbDialogHeader);
customElements.define('vb-dialog-title', VbDialogTitle);
customElements.define('vb-dialog-description', VbDialogDescription);
customElements.define('vb-dialog-footer', VbDialogFooter);
customElements.define('vb-dialog-close', VbDialogClose);
