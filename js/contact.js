const f = document.getElementById('contacto');
const msgs = {
  nombre: 'Escribe tu nombre (mínimo 3 caracteres).',
  email: 'Introduce un correo válido, ej. nombre@dominio.com.',
  telefono: 'Formato válido: 809-555-1234.',
  asunto: 'Selecciona un asunto.',
  mensaje: 'El mensaje debe tener al menos 10 caracteres.'
};
function validar(el) {
  const err = document.getElementById('e-' + el.id);
  const ok = el.checkValidity();
  el.classList.toggle('invalido', !ok);
  el.setAttribute('aria-invalid', String(!ok));
  err.textContent = ok ? '' : msgs[el.id];
  return ok;
}
f.querySelectorAll('input,select,textarea').forEach(el => {
  el.addEventListener('blur', () => validar(el));
  el.addEventListener('input', () => el.classList.contains('invalido') && validar(el));
});
f.addEventListener('submit', e => {
  e.preventDefault();
  const todos = [...f.elements].filter(el => el.id).map(validar);
  const est = document.getElementById('estado');
  if (todos.every(Boolean)) {
    est.className = 'ok';
    est.textContent = '¡Gracias! Tu mensaje fue validado correctamente (demo sin servidor).';
    f.reset();
  } else {
    est.className = '';
    est.textContent = 'Corrige los campos marcados.';
    f.querySelector('.invalido').focus();
  }
});
