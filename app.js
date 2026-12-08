const writeups = [
  {date:'19 SEP 2026', title:'CODE Challenge 2026', category:'SECURITY ENGINEERING', summary:'Writeup covering JWT identity confusion, web exploitation, reverse engineering, and cryptography.', pdfUrl:'writeups/code-challenge-2026.pdf'},
  {date:'05–06 SEP 2026', title:'Techtomic CTF 2026 (Quals & Final)', category:'WEB/APPSEC', summary:'Unified archive covering the qualification and final stages across web exploitation, reverse engineering, cryptography, forensics, binary exploitation, and OSINT.', pdfUrl:'writeups/techtomic-ctf-2026.pdf'},
  {date:'NOV 2026', title:'Lappung CTF Vol 3.0 2026 (Quals & Final)', category:'WEB/APPSEC', summary:'Unified qualification and final archive including Python command execution / RCE analysis and phishing investigation.', pdfUrl:'writeups/lappung-ctf-vol-3-2026.pdf'},
  {date:'08 AUG 2026', title:'ITFEST CTF 2026', category:'CRYPTOGRAPHY', summary:'Team writeup covering web exploitation, reverse engineering, cryptography, and forensics.', pdfUrl:'writeups/itfest-ctf-2026.pdf'},
  {date:'08 JUL 2026', title:'TheACE CTF 2026', category:'SECURITY ENGINEERING', summary:'Structured challenge-solving notes across a broad CTF challenge set.', pdfUrl:'writeups/theace-ctf-2026.pdf'},
  {date:'MAY 2026', title:'CSC CTF Contest 2026', category:'SECURITY ENGINEERING', summary:'Challenge archive spanning web exploitation, cryptography, forensics, miscellaneous, binary exploitation, and reverse engineering.', pdfUrl:'writeups/csc-ctf-contest-2026.pdf'}
];
const list = document.querySelector('#writeup-list');
function render(filter='ALL') { list.innerHTML = writeups.filter(item => filter === 'ALL' || item.category === filter).map(item => `<a class="writeup" href="${item.pdfUrl}" target="_blank" rel="noopener noreferrer"><time>${item.date}</time><div><h3>${item.title} <span aria-hidden="true">↗</span></h3><p>${item.summary}</p></div><span class="tag">${item.category}</span></a>`).join('') || '<p class="muted">No writeups in this category yet.</p>'; }
render();
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => { document.querySelectorAll('.filter').forEach(item => { item.classList.remove('active'); item.setAttribute('aria-pressed','false'); }); button.classList.add('active'); button.setAttribute('aria-pressed','true'); render(button.dataset.filter); }));
