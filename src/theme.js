// Bearnie theme ported to CSS custom properties
// Variables are defined on :root so they inherit into Shadow DOM.
// Components only reference them via var(--xxx).

// Inject once into the document <head>
const THEME_ID = 'vb-ds-theme';

function injectGlobalTheme() {
  if (typeof document === 'undefined') return;
  if (document.getElementById(THEME_ID)) return;

  const style = document.createElement('style');
  style.id = THEME_ID;
  style.textContent = `
    :root {
      --vb-radius: 0.625rem;
      --vb-radius-sm: calc(var(--vb-radius) - 4px);
      --vb-radius-md: calc(var(--vb-radius) - 2px);
      --vb-radius-lg: var(--vb-radius);

      --vb-background: oklch(1 0 0);
      --vb-foreground: oklch(0.145 0 0);
      --vb-card: oklch(1 0 0);
      --vb-card-foreground: oklch(0.145 0 0);
      --vb-popover: oklch(1 0 0);
      --vb-popover-foreground: oklch(0.145 0 0);
      --vb-primary: oklch(0.205 0 0);
      --vb-primary-foreground: oklch(0.985 0 0);
      --vb-secondary: oklch(0.97 0 0);
      --vb-secondary-foreground: oklch(0.205 0 0);
      --vb-muted: oklch(0.97 0 0);
      --vb-muted-foreground: oklch(0.556 0 0);
      --vb-accent: oklch(0.97 0 0);
      --vb-accent-foreground: oklch(0.205 0 0);
      --vb-destructive: oklch(0.577 0.245 27.325);
      --vb-destructive-foreground: oklch(0.577 0.245 27.325);
      --vb-success: oklch(0.564 0.168 143.8);
      --vb-success-foreground: oklch(0.564 0.168 143.8);
      --vb-warning: oklch(0.681 0.150 59.0);
      --vb-warning-foreground: oklch(0.681 0.150 59.0);
      --vb-info: oklch(0.609 0.202 257.2);
      --vb-info-foreground: oklch(0.609 0.202 257.2);
      --vb-border: oklch(0.922 0 0);
      --vb-input: oklch(0.922 0 0);
      --vb-ring: oklch(0.708 0 0);

      --vb-shadow-sm:
        rgba(14, 63, 126, 0.04) 0px 0px 0px 1px,
        rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px,
        rgba(42, 51, 70, 0.04) 0px 2px 2px -1px;
      --vb-shadow-md:
        rgba(14, 63, 126, 0.06) 0px 0px 0px 1px,
        rgba(42, 51, 69, 0.06) 0px 1px 1px -0.5px,
        rgba(42, 51, 70, 0.06) 0px 3px 3px -1.5px,
        rgba(42, 51, 70, 0.06) 0px 6px 6px -3px;
      --vb-shadow-lg:
        rgba(14, 63, 126, 0.07) 0px 0px 0px 1px,
        rgba(42, 51, 69, 0.07) 0px 1px 1px -0.5px,
        rgba(42, 51, 70, 0.07) 0px 4px 4px -2px,
        rgba(42, 51, 70, 0.07) 0px 8px 8px -4px,
        rgba(14, 63, 126, 0.07) 0px 16px 16px -8px;
    }

    @media (prefers-color-scheme: dark) {
      :root:not(.light) {
        --vb-background: oklch(0.145 0 0);
        --vb-foreground: oklch(0.985 0 0);
        --vb-card: oklch(0.145 0 0);
        --vb-card-foreground: oklch(0.985 0 0);
        --vb-popover: oklch(0.145 0 0);
        --vb-popover-foreground: oklch(0.985 0 0);
        --vb-primary: oklch(0.985 0 0);
        --vb-primary-foreground: oklch(0.205 0 0);
        --vb-secondary: oklch(0.269 0 0);
        --vb-secondary-foreground: oklch(0.985 0 0);
        --vb-muted: oklch(0.269 0 0);
        --vb-muted-foreground: oklch(0.708 0 0);
        --vb-accent: oklch(0.269 0 0);
        --vb-accent-foreground: oklch(0.985 0 0);
        --vb-destructive: oklch(0.396 0.141 25.723);
        --vb-destructive-foreground: oklch(0.985 0 0);
        --vb-success: oklch(0.634 0.188 142.8);
        --vb-success-foreground: oklch(0.985 0 0);
        --vb-warning: oklch(0.785 0.162 64.8);
        --vb-warning-foreground: oklch(0.985 0 0);
        --vb-info: oklch(0.701 0.156 247.3);
        --vb-info-foreground: oklch(0.985 0 0);
        --vb-border: oklch(0.269 0 0);
        --vb-input: oklch(0.269 0 0);
        --vb-ring: oklch(0.439 0 0);

        --vb-shadow-sm:
          rgba(0, 0, 0, 0.15) 0px 0px 0px 1px,
          rgba(0, 0, 0, 0.12) 0px 1px 1px -0.5px,
          rgba(0, 0, 0, 0.12) 0px 2px 2px -1px;
        --vb-shadow-md:
          rgba(0, 0, 0, 0.2) 0px 0px 0px 1px,
          rgba(0, 0, 0, 0.18) 0px 1px 1px -0.5px,
          rgba(0, 0, 0, 0.18) 0px 3px 3px -1.5px,
          rgba(0, 0, 0, 0.18) 0px 6px 6px -3px;
        --vb-shadow-lg:
          rgba(0, 0, 0, 0.25) 0px 0px 0px 1px,
          rgba(0, 0, 0, 0.2) 0px 1px 1px -0.5px,
          rgba(0, 0, 0, 0.2) 0px 4px 4px -2px,
          rgba(0, 0, 0, 0.2) 0px 8px 8px -4px,
          rgba(0, 0, 0, 0.2) 0px 16px 16px -8px;
      }
    }

    :root.dark {
      --vb-background: oklch(0.145 0 0);
      --vb-foreground: oklch(0.985 0 0);
      --vb-card: oklch(0.145 0 0);
      --vb-card-foreground: oklch(0.985 0 0);
      --vb-popover: oklch(0.145 0 0);
      --vb-popover-foreground: oklch(0.985 0 0);
      --vb-primary: oklch(0.985 0 0);
      --vb-primary-foreground: oklch(0.205 0 0);
      --vb-secondary: oklch(0.269 0 0);
      --vb-secondary-foreground: oklch(0.985 0 0);
      --vb-muted: oklch(0.269 0 0);
      --vb-muted-foreground: oklch(0.708 0 0);
      --vb-accent: oklch(0.269 0 0);
      --vb-accent-foreground: oklch(0.985 0 0);
      --vb-destructive: oklch(0.396 0.141 25.723);
      --vb-destructive-foreground: oklch(0.985 0 0);
      --vb-success: oklch(0.634 0.188 142.8);
      --vb-success-foreground: oklch(0.985 0 0);
      --vb-warning: oklch(0.785 0.162 64.8);
      --vb-warning-foreground: oklch(0.985 0 0);
      --vb-info: oklch(0.701 0.156 247.3);
      --vb-info-foreground: oklch(0.985 0 0);
      --vb-border: oklch(0.269 0 0);
      --vb-input: oklch(0.269 0 0);
      --vb-ring: oklch(0.439 0 0);

      --vb-shadow-sm:
        rgba(0, 0, 0, 0.15) 0px 0px 0px 1px,
        rgba(0, 0, 0, 0.12) 0px 1px 1px -0.5px,
        rgba(0, 0, 0, 0.12) 0px 2px 2px -1px;
      --vb-shadow-md:
        rgba(0, 0, 0, 0.2) 0px 0px 0px 1px,
        rgba(0, 0, 0, 0.18) 0px 1px 1px -0.5px,
        rgba(0, 0, 0, 0.18) 0px 3px 3px -1.5px,
        rgba(0, 0, 0, 0.18) 0px 6px 6px -3px;
      --vb-shadow-lg:
        rgba(0, 0, 0, 0.25) 0px 0px 0px 1px,
        rgba(0, 0, 0, 0.2) 0px 1px 1px -0.5px,
        rgba(0, 0, 0, 0.2) 0px 4px 4px -2px,
        rgba(0, 0, 0, 0.2) 0px 8px 8px -4px,
        rgba(0, 0, 0, 0.2) 0px 16px 16px -8px;
    }
  `;
  document.head.appendChild(style);
}

injectGlobalTheme();

// Minimal base styles for :host inside shadow DOM — just inherits the vars from :root
export const theme = `
  :host {
    font-family: system-ui, -apple-system, sans-serif;
    box-sizing: border-box;
    color: var(--vb-foreground);
  }
  *, *::before, *::after { box-sizing: border-box; }
`;
