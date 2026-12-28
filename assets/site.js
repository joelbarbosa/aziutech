(() => {
  const menu = document.querySelector('.mobile-menu');
  const nav = document.getElementById('main-nav');
  function closeMenu() {
    menu?.setAttribute('aria-expanded', 'false');
    nav?.classList.remove('open');
  }
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    if (open) closeMenu();
    else { menu.setAttribute('aria-expanded', 'true'); nav?.classList.add('open'); }
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if(e.key==='Escape')closeMenu(); });
  window.matchMedia('(min-width: 791px)').addEventListener('change', e=>{if(e.matches)closeMenu();});
  const form = document.getElementById('contact-form');
  const output = document.getElementById('form-status');
  const copy = document.getElementById('copy-message');
  let text = '';
  form?.addEventListener('submit', e => {
    e.preventDefault();
    if(!form.reportValidity()) return;
    const f = new FormData(form);
    const lang = document.documentElement.lang;
    const labels = lang.startsWith('pt')?['Nome','Empresa','E-mail','Interesse','Mensagem']:['Name','Organization','Email','Interest','Message'];
    text = [labels[0]+': '+f.get('name'),labels[1]+': '+(f.get('company')||'—'),labels[2]+': '+f.get('email'),labels[3]+': '+f.get('interest'),'\n'+labels[4]+':\n'+f.get('message')].join('\n');
    output.textContent = form.dataset.status+' '+form.dataset.email+'.';
    copy.hidden = false;
    location.href = 'mailto:'+form.dataset.email+'?subject='+encodeURIComponent(form.dataset.subject)+'&body='+encodeURIComponent(text);
  });
  copy?.addEventListener('click', async () => {
    if(!text) return;
    try {await navigator.clipboard.writeText(text); output.textContent = form.dataset.copied;}
    catch { const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.style.width='100%';output.replaceChildren(t);t.select(); }
  });
})();
