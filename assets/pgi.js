// Menu di layar kecil
{
  const t = document.getElementById('s-top'), b = document.getElementById('s-menu');
  const buka = v => { t.classList.toggle('buka', v); b.setAttribute('aria-expanded', v); b.textContent = v ? 'Tutup' : 'Menu'; };
  b.addEventListener('click', () => buka(!t.classList.contains('buka')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') buka(false); });
  document.addEventListener('click', e => { if (!t.contains(e.target)) buka(false); });
}
