/* Basic SPA router that fetches internal pages and injects the <main id="conteudo"> content.
   Also exposes SPA.registerInit(fn) to allow modules to re-run initialization after content swap.
*/
(function(){
  const inits = [];
  function registerInit(fn){ if (typeof fn === 'function') inits.push(fn); }

  function setActiveNav(path){
    try{
      document.querySelectorAll('#nav-menu a, #nav-menu button').forEach(a => a.removeAttribute('aria-current'));
      const link = document.querySelector(`#nav-menu a[href="${path}"]`) || document.querySelector(`#nav-menu a[href="${path.replace(/^[^/]*/,'')}"]`);
      if (link){ link.setAttribute('aria-current','page'); }
    }catch(e){}
  }

  async function fetchPage(url){
    const res = await fetch(url, {cache: 'no-store'});
    if (!res.ok) throw new Error('Failed to fetch');
    return await res.text();
  }

  function parseMain(html){
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const main = doc.getElementById('conteudo');
    const title = doc.querySelector('title')?.textContent || document.title;
    return { html: main ? main.innerHTML : '', title };
  }

  async function navigateTo(href, replace=false){
    try{
      const url = new URL(href, location.href);
      // Only internal same-origin
      if (url.origin !== location.origin) { location.href = href; return; }
      const data = await fetchPage(url.pathname + url.search);
      const parsed = parseMain(data);
      const container = document.getElementById('conteudo');
      if (container){ container.innerHTML = parsed.html; container.focus?.(); }
      document.title = parsed.title;
      if (replace) history.replaceState({url: url.href}, parsed.title, url.href);
      else history.pushState({url: url.href}, parsed.title, url.href);
      // set nav
      setActiveNav(url.pathname);
      // re-run registered inits (masks, validation, etc.)
      inits.forEach(fn => { try { fn(); } catch(e){} });
      // dispatch event for other listeners
      document.dispatchEvent(new CustomEvent('spa:loaded',{detail:{url:url.href}}));
    }catch(e){ console.error('SPA navigation failed', e); location.href = href; }
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || a.target === '_blank') return;
    // only intercept internal html links
    const isInternal = href.startsWith('/') || href.endsWith('.html') || !href.match(/^https?:\/\//);
    if (!isInternal) return;
    e.preventDefault();
    navigateTo(href);
  });

  window.addEventListener('popstate', (e) => {
    const url = location.href;
    navigateTo(url, true);
  });

  document.addEventListener('DOMContentLoaded', () => {
    // on initial load register default inits
    // keep existing state
    setActiveNav(location.pathname);
  });

  window.SPA = { registerInit, navigateTo };
})();
