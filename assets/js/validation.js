/* Form validation and consistency checks for cadastro form.
   - Registers initValidation to run after SPA loads
   - Performs real-time checks and saves submissions to localStorage
*/
(function(){
  function showError(el, message){
    if (!el) return;
    el.textContent = message;
    el.setAttribute('aria-hidden', message ? 'false' : 'true');
  }

  function ageFromDOB(dobStr){
    if (!dobStr) return null;
    const dob = new Date(dobStr);
    const diff = Date.now() - dob.getTime();
    const age = new Date(diff).getUTCFullYear() - 1970;
    return age;
  }

  function initValidation(){
    const form = document.querySelector('form');
    if (!form) return;

    const fieldIds = ['nome','email','cpf','telefone','nascimento','cep','endereco','cidade','estado'];

    // quick helper to get error container
    function errorFor(id){ const el = document.getElementById(id+'-erro'); return el; }

    // On submit: validate constraints, then perform consistency checks
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // use browser validation first
      if (!form.checkValidity()){
        // trigger browser messages
        form.reportValidity();
        return;
      }

      const data = {};
      fieldIds.forEach(id => { const el = document.getElementById(id); if (el) data[id]=el.value.trim(); });

      // age check: must be >= 13
      const age = ageFromDOB(data.nascimento);
      if (age !== null && age < 13){ showError(errorFor('nasc'), 'É necessário ter 13 anos ou mais.'); return; }
      else { showError(errorFor('nasc'), ''); }

      // email uniqueness check (localStorage)
      const stored = JSON.parse(localStorage.getItem('cadastros') || '[]');
      if (stored.some(s => s.email && s.email.toLowerCase() === (data.email||'').toLowerCase())){
        showError(errorFor('email'), 'Este e-mail já foi cadastrado.'); return;
      } else { showError(errorFor('email'), ''); }

      // cpf basic digits consistency
      const cpf = (data.cpf||'').replace(/\D/g,'');
      if (cpf.length !== 11){ showError(errorFor('cpf'), 'CPF inválido: verifique os números.'); return; }
      else { showError(errorFor('cpf'), ''); }

      // all good -> save
      stored.push(Object.assign({}, data, {ts: new Date().toISOString()}));
      localStorage.setItem('cadastros', JSON.stringify(stored));

      // mark email index
      const emails = JSON.parse(localStorage.getItem('cad_emails') || '[]');
      emails.push(data.email); localStorage.setItem('cad_emails', JSON.stringify(emails));

      try{ showToast('Cadastro salvo localmente (simulado). Obrigado!'); } catch(e){ alert('Cadastro salvo (simulado).'); }
      form.reset();
    });

    // real-time cross-field checks
    const nascimento = document.getElementById('nascimento');
    if (nascimento){ nascimento.addEventListener('change', () => {
      const age = ageFromDOB(nascimento.value);
      if (age !== null && age < 13) showError(errorFor('nasc'),'É necessário ter 13 anos ou mais.');
      else showError(errorFor('nasc'),'');
    }); }

    // Register basic input listeners to clear custom messages
    ['email','cpf'].forEach(id => {
      const el = document.getElementById(id);
      if (el){ el.addEventListener('input', () => { showError(errorFor(id), ''); }); }
    });
  }

  // expose initializer and register with SPA if available
  window.initValidation = initValidation;
  if (window.SPA && typeof window.SPA.registerInit === 'function'){
    window.SPA.registerInit(initValidation);
  }

  document.addEventListener('DOMContentLoaded', () => {
    try{ initValidation(); } catch(e){}
  });

})();
