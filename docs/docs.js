// Highlight active sidebar link
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.sidebar a').forEach(a => {
  if (a.getAttribute('href') === path || a.getAttribute('href') === './' + path) a.classList.add('active');
});

// Copy buttons
document.querySelectorAll('.code-block').forEach(block => {
  const btn = document.createElement('button');
  btn.className = 'copy'; btn.textContent = 'Copy';
  btn.onclick = () => {
    navigator.clipboard.writeText(block.querySelector('pre').textContent);
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = 'Copy', 1500);
  };
  block.appendChild(btn);
});

// Theme toggle
document.getElementById('theme-toggle')?.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
});
