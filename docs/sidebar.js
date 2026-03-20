// Injects sidebar into .layout
const sidebar = `
<nav class="sidebar">
  <a href="index.html" class="sidebar-logo">VarByte DS <span>v1.0</span></a>
  <div class="sidebar-section">Getting Started</div>
  <a href="index.html">Introduction</a>
  <a href="installation.html">Installation</a>
  <a href="theming.html">Theming</a>
  <div class="sidebar-section">Layout</div>
  <a href="card.html">Card</a>
  <a href="separator.html">Separator</a>
  <a href="table.html">Table</a>
  <div class="sidebar-section">Forms</div>
  <a href="button.html">Button</a>
  <a href="checkbox.html">Checkbox</a>
  <a href="input.html">Input</a>
  <a href="input-group.html">Input Group</a>
  <a href="radio.html">Radio Group</a>
  <a href="select.html">Select</a>
  <a href="slider.html">Slider</a>
  <a href="switch.html">Switch</a>
  <a href="textarea.html">Textarea</a>
  <a href="toggle.html">Toggle</a>
  <div class="sidebar-section">Data Display</div>
  <a href="accordion.html">Accordion</a>
  <a href="alert.html">Alert</a>
  <a href="avatar.html">Avatar</a>
  <a href="badge.html">Badge</a>
  <a href="kbd.html">Kbd</a>
  <a href="progress.html">Progress</a>
  <a href="skeleton.html">Skeleton</a>
  <a href="spinner.html">Spinner</a>
  <a href="tabs.html">Tabs</a>
  <a href="tooltip.html">Tooltip</a>
  <div class="sidebar-section">Navigation</div>
  <a href="breadcrumb.html">Breadcrumb</a>
  <a href="pagination.html">Pagination</a>
  <div class="sidebar-section">Overlays</div>
  <a href="dialog.html">Dialog</a>
  <a href="dropdown-menu.html">Dropdown Menu</a>
  <a href="sheet.html">Sheet</a>
  <a href="toast.html">Toast</a>
</nav>`;

document.querySelector('.layout')?.insertAdjacentHTML('afterbegin', sidebar);
