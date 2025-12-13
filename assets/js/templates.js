/* Simple JavaScript template system
   - compile(templateString, data): returns compiled string replacing {{key}} tokens
   - renderTemplate(templateId, data): finds <template id="..."> and returns compiled HTML
*/
window.Templates = (function(){
  function compile(str, data){
    return str.replace(/{{\s*([\w\.]+)\s*}}/g, (m, key) => {
      const parts = key.split('.');
      let v = data;
      for (const p of parts){ if (v == null) return ''; v = v[p]; }
      return (v == null) ? '' : String(v);
    });
  }

  function renderTemplate(templateId, data){
    const t = document.getElementById(templateId);
    if (!t) return '';
    let html = '';
    if (t.content){ html = t.innerHTML || Array.from(t.content.childNodes).map(n => n.outerHTML || n.textContent).join(''); }
    else { html = t.innerHTML; }
    return compile(html, data || {});
  }

  return { compile, renderTemplate };
})();
