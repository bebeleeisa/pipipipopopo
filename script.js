const body = document.body;
const toggleBtn = document.getElementById('toggle-mode-btn');

toggleBtn.addEventListener('click', () => {
  const isDark = body.classList.toggle('dark-mode');

  if (isDark) {
    toggleBtn.textContent = 'pipipipopopo';
    toggleBtn.setAttribute('aria-pressed', 'true');
    toggleBtn.setAttribute('aria-label', 'Ativar modo claro');
  } else {
    toggleBtn.textContent = 'Acerola!';
    toggleBtn.setAttribute('aria-pressed', 'false');
    toggleBtn.setAttribute('aria-label', 'Ativar modo escuro');
  }
});
