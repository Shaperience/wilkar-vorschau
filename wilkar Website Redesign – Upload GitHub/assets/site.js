document.body.classList.remove('no-js');

/* Header-Schatten beim Scrollen */
const header=document.querySelector('.site-header');
const onScroll=()=>header.classList.toggle('scrolled',scrollY>10);
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* Mobile-Menü */
const mb=document.querySelector('.menu-btn'),mn=document.getElementById('mnav');
mb.addEventListener('click',()=>{const o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen');document.body.style.overflow=o?'hidden':''});
mn.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mn.classList.remove('open');mb.setAttribute('aria-expanded',false);document.body.style.overflow=''}));

/* Einblenden */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));el.style.transitionDelay=(sib.indexOf(el)*80)+'ms';io.observe(el)});

/* Hinweis für Bereiche, die im Entwurf noch nicht gestaltet sind (z. B. Kunden-Login) */
(()=>{
  const d=document.createElement('div');d.className='soon';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','soon-t');
  d.innerHTML='<div class="box"><img src="https://www.wilkar.de/files/content/lp/wilkar-biene-s.png" alt=""><h2 id="soon-t"></h2><p>Dieser Bereich ist im Entwurf noch nicht gestaltet. Er folgt in einem nächsten Schritt.</p><button class="btn btn-dark" type="button">Alles klar</button></div>';
  document.body.appendChild(d);
  const btn=d.querySelector('button');let last=null;
  const close=()=>{d.classList.remove('open');if(last)last.focus()};
  document.addEventListener('click',e=>{const a=e.target.closest('[data-soon]');if(!a)return;e.preventDefault();last=a;d.querySelector('h2').textContent=a.dataset.soon;d.classList.add('open');setTimeout(()=>btn.focus(),50)});
  btn.addEventListener('click',close);
  d.addEventListener('click',e=>{if(e.target===d)close()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&d.classList.contains('open'))close()});
})();
