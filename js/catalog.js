(async function () {
  const cont = document.getElementById('catalogo');
  try {
    const [xml, xsl] = await Promise.all(['data/datos.xml', 'data/datos.xsl'].map(async u => {
      const r = await fetch(u);
      if (!r.ok) throw new Error(u + ' (' + r.status + ')');
      return new DOMParser().parseFromString(await r.text(), 'application/xml');
    }));
    const proc = new XSLTProcessor();
    proc.importStylesheet(xsl);
    cont.replaceChildren(proc.transformToFragment(xml, document));
    document.querySelectorAll('.filtros button').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.filtros button').forEach(x => x.classList.toggle('activo', x === b));
      const c = b.dataset.cat;
      cont.querySelectorAll('[data-cat]').forEach(el => { el.hidden = c !== 'todos' && el.dataset.cat !== c; });
    }));
  } catch (e) {
    cont.innerHTML = '<p class="error" role="alert">No se pudo cargar el catálogo: ' + e.message + '. Si abres el archivo directamente, usa un servidor local (python -m http.server).</p>';
  }
})();
