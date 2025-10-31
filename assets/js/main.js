document.addEventListener('DOMContentLoaded', () => {
  const y = document.querySelector('#year'); if (y) y.textContent = new Date().getFullYear();
  // Exemplo: toast inicial
  setTimeout(() => { try { showToast('Bem-vindo! Plataforma pronta para estilos responsivos.'); } catch(e){} }, 800);
});