const b=document.querySelector('.burger'),n=document.querySelector('nav');
b&&b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('.filters button').forEach(btn=>btn.addEventListener('click',()=>{
document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('on'));btn.classList.add('on');
const f=btn.dataset.f;document.querySelectorAll('[data-cat]').forEach(c=>{c.style.display=(f==='all'||c.dataset.cat===f)?'':'none'})}));
