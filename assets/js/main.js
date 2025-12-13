document.addEventListener('DOMContentLoaded', () => {
  const y = document.querySelector('#year'); if (y) y.textContent = new Date().getFullYear();
  // Exemplo: toast inicial
  setTimeout(() => { try { showToast('Bem-vindo! Plataforma pronta para estilos responsivos.'); } catch(e){} }, 800);
});

// If SPA is present, register common init functions so they re-run after dynamic loads
if (window.SPA && typeof window.SPA.registerInit === 'function'){
  if (typeof window.initMasks === 'function') window.SPA.registerInit(window.initMasks);
  if (typeof window.initValidation === 'function') window.SPA.registerInit(window.initValidation);
}