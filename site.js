(() => {
 const year=document.getElementById('year');
 if(year) year.textContent=String(new Date().getFullYear());
 document.querySelectorAll('[data-language-link]').forEach(link=>link.addEventListener('click',()=>{
  const destination=new URL(link.href);destination.hash=window.location.hash;link.href=destination.href;
 }));
 const links=[...document.querySelectorAll('.top-nav a[href^="#"]')];
 const sections=[...document.querySelectorAll('.page__content>section[id]')];
 if(!('IntersectionObserver' in window))return;
 const visible=new Set();
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting)visible.add(entry.target.id);else visible.delete(entry.target.id);});
  const current=sections.find(section=>visible.has(section.id));
  links.forEach(link=>{if(current&&link.hash==='#'+current.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
 },{rootMargin:'-15% 0px -50% 0px',threshold:0});
 sections.forEach(section=>observer.observe(section));
})();
