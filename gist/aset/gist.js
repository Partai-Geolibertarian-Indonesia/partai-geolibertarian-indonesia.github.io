// Menu di layar kecil
const at = document.getElementById('atas'), mn = document.getElementById('mn');
const buka = v => { at.classList.toggle('buka', v); mn.setAttribute('aria-expanded', v); mn.textContent = v ? 'Tutup' : 'Menu'; };
mn.addEventListener('click', () => buka(!at.classList.contains('buka')));
document.addEventListener('keydown', e => { if (e.key === 'Escape') buka(false); });
document.addEventListener('click', e => { if (!at.contains(e.target)) buka(false); });

// Forum di halaman depan: pilih jawaban, lalu baca bantahannya
const jw = document.getElementById('jw'), bt = document.getElementById('bt');
if (jw) jw.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  for (const x of jw.children) x.setAttribute('aria-pressed', x === b);
  const isi = id => document.getElementById(id).content.cloneNode(true);
  bt.replaceChildren(isi('t-' + b.dataset.j), isi('t-kita'));
  bt.classList.remove('baru'); void bt.offsetWidth; bt.classList.add('baru');
  if (matchMedia('(max-width:959px)').matches) bt.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
});

// Tanggal memakai WIB
const kini = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
const hari = t => new Date(t + 'T00:00:00'), lewat = t => kini >= new Date(hari(t).getTime() + 864e5);
for (const d of document.querySelectorAll('[data-akhir]')) d.hidden = lewat(d.dataset.akhir);
const st = document.getElementById('st');
if (st) {
  const sk = document.getElementById('sk'), df = document.getElementById('df'), f = df.dataset.form;
  if (lewat(st.dataset.tutup)) { st.textContent = 'Pendaftaran sudah ditutup'; sk.textContent = 'Kamu tetap bisa ikut Kelompok Baca dan Policy Dialogue.'; }
  else if (kini >= hari(st.dataset.buka)) {
    st.textContent = 'Pendaftaran dibuka sampai 7 Februari';
    sk.textContent = f ? 'Isi formulirnya, sekitar 15 menit.' : 'Kirim DM bertuliskan OPREC dan posisi yang kamu incar.';
    if (f) df.textContent = 'Isi formulir';
  } else { st.textContent = 'Pendaftaran dibuka 18 Januari 2027'; df.href = 'https://ig.me/m/geolibertarianschool.id'; }
}
