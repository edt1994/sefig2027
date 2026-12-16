// Horario en el que la web está abierta (hora de Valencia, CET = UTC+1 en enero).
// Edita estas franjas si cambia el horario del congreso.
export const FRANJAS = [
  ['2027-01-13T08:00:00+01:00', '2027-01-13T20:00:00+01:00'],
  ['2027-01-14T08:00:00+01:00', '2027-01-14T20:00:00+01:00'],
  ['2027-01-15T08:00:00+01:00', '2027-01-15T20:00:00+01:00'],
];
export const MENSAJE = 'Esta experiencia solo está disponible durante el XVIII Congreso SEFIG (Valencia, 13–15 de enero de 2027), de 8:00 a 20:00 h (hora de Valencia).';
// Para probar fuera de horario: añade ?vista=sefig2027 a la dirección (se recuerda en ese navegador).
const CLAVE = 'sefig2027';

export function abierto(ahora = new Date()) {
  try {
    const q = new URLSearchParams(location.search).get('vista');
    if (q === CLAVE) localStorage.setItem('sefig_vista', '1');
    if (q === 'fin') localStorage.removeItem('sefig_vista');
    if (localStorage.getItem('sefig_vista') === '1') return true;
  } catch (e) { /* almacenamiento no disponible */ }
  return FRANJAS.some(([a, b]) => ahora >= new Date(a) && ahora <= new Date(b));
}

// Sustituye el contenido de la página por el aviso si está cerrada.
export function aplicar() {
  if (abierto()) return true;
  document.body.innerHTML = `
    <div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:28px;text-align:center;
                background:linear-gradient(160deg,#0E4C5A,#082f38);color:#fff;font-family:-apple-system,'Avenir Next',Avenir,'Segoe UI',Roboto,Arial,sans-serif">
      <div style="display:flex;align-items:center;gap:20px"><img src="img/logo_ull_blanco.png" alt="Universidad de La Laguna" style="height:44px"><img src="img/logo_ra.png" alt="" style="width:72px;height:72px"></div>
      <h1 style="margin:0;font-size:1.35rem;line-height:1.3;max-width:30rem">Mapeado Raman en línea para el control PAT/QbD de printlets impresos en 3D</h1>
      <p style="margin:0;max-width:30rem;line-height:1.5;opacity:.92">${MENSAJE}</p>
      <p style="margin:0;opacity:.85;font-size:.9rem;line-height:1.6">Grupo <b>DGNM · Desarrollo galénico de medicamentos</b><br>
        <a href="https://portalciencia.ull.es/grupos/6462/detalle" style="color:#E8A33D">Portal Ciencia ULL</a> · <a href="https://www.linkedin.com/in/ediaztor" style="color:#E8A33D">LinkedIn</a> · <a href="mailto:ediaztor@ull.edu.es" style="color:#E8A33D">ediaztor@ull.edu.es</a></p>
    </div>`;
  document.body.style.overflow = 'auto';
  return false;
}
