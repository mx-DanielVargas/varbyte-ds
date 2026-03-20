import { theme } from '../theme.js';

class VbToaster extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const pos = this.getAttribute('position') || 'bottom-right';
    const m = { 'top-left':'top:1rem;left:1rem;','top-center':'top:1rem;left:50%;transform:translateX(-50%);','top-right':'top:1rem;right:1rem;',
      'bottom-left':'bottom:1rem;left:1rem;','bottom-center':'bottom:1rem;left:50%;transform:translateX(-50%);','bottom-right':'bottom:1rem;right:1rem;' };
    this.attachShadow({ mode: 'open' });
    this._dir = pos.startsWith('top') ? '-8px' : '8px';
    this.shadowRoot.innerHTML = `
      <style>
        ${theme}
        :host { position: fixed; z-index: 9999; display: flex; flex-direction: column; gap: 0.5rem; width: 100%; max-width: 24rem; pointer-events: none; ${m[pos] || m['bottom-right']} }
        .t { pointer-events: auto; display: flex; align-items: flex-start; gap: 0.75rem; padding: 1rem; border-radius: var(--vb-radius-lg, 0.5rem);
          border: 1px solid var(--vb-border); background: var(--vb-background); color: var(--vb-foreground); box-shadow: 0 4px 12px rgba(0,0,0,.1); transition: opacity 150ms, transform 150ms; position: relative;
          animation: slideIn 200ms ease; }
        .t.out { animation: slideOut 150ms ease forwards; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(var(--vb-toast-dir, 8px)); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideOut { from { opacity: 1; transform: translateY(0); } to { opacity: 0; transform: translateY(var(--vb-toast-dir, 8px)); } }
        .t.destructive { border-color: var(--vb-destructive); }
        .title { font-size: 0.875rem; font-weight: 600; }
        .desc { font-size: 0.875rem; color: var(--vb-muted-foreground); }
        .x { position: absolute; right: 0.5rem; top: 0.5rem; background: none; border: none; color: var(--vb-muted-foreground); cursor: pointer; padding: 0.25rem; line-height: 0; border-radius: 0.25rem; }
        .x:hover { color: var(--vb-foreground); }
        .i { flex-shrink: 0; width: 1.25rem; height: 1.25rem; }
        .i.success { color: #22c55e; } .i.error { color: var(--vb-destructive); } .i.warning { color: #eab308; } .i.info { color: #3b82f6; }
      </style>
      <div id="c"></div>`;
    const self = this;
    const show = (o) => self._show(typeof o === 'string' ? { description: o } : o);
    show.success = (o) => show({ ...(typeof o === 'string' ? { description: o } : o), type: 'success' });
    show.error = (o) => show({ ...(typeof o === 'string' ? { description: o } : o), type: 'error' });
    show.warning = (o) => show({ ...(typeof o === 'string' ? { description: o } : o), type: 'warning' });
    show.info = (o) => show({ ...(typeof o === 'string' ? { description: o } : o), type: 'info' });
    window.toast = show;
  }

  _ic = {
    success: '<svg class="i success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    error: '<svg class="i error" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
    warning: '<svg class="i warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
    info: '<svg class="i info" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  };

  _show({ title, description, type = 'default', variant, duration = 4000 } = {}) {
    const c = this.shadowRoot.getElementById('c');
    const el = document.createElement('div');
    el.className = `t${variant === 'destructive' ? ' destructive' : ''}`;
    el.innerHTML = `${this._ic[type] || ''}<div>${title ? `<div class="title">${title}</div>` : ''}${description ? `<div class="desc">${description}</div>` : ''}</div>
      <button class="x"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>`;
    el.style.setProperty('--vb-toast-dir', this._dir);
    el.querySelector('.x').onclick = () => this._rm(el);
    c.appendChild(el);
    if (duration > 0) setTimeout(() => this._rm(el), duration);
  }

  _rm(el) { if (!el.parentNode || el.classList.contains('out')) return; el.classList.add('out'); setTimeout(() => el.remove(), 150); }
}
customElements.define('vb-toaster', VbToaster);
