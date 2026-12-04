document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
 if(menu&&nav)menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(nav.classList.contains('open')))});
 const q=document.querySelector('#q'),cat=document.querySelector('#cat'),price=document.querySelector('#price'),cards=[...document.querySelectorAll('.event')],none=document.querySelector('#none');
 function run(){let n=0;cards.forEach(c=>{let ok=(c.dataset.words||'').includes((q?.value||'').toLocaleLowerCase('pt-BR'))&&(cat.value==='all'||c.dataset.cat===cat.value)&&(price.value==='all'||c.dataset.price===price.value);c.hidden=!ok;if(ok)n++});if(none)none.style.display=n?'none':'block'}
 [q,cat,price].forEach(x=>x&&x.addEventListener(x.tagName==='INPUT'?'input':'change',run));
 const reset=document.querySelector('#reset');if(reset)reset.addEventListener('click',()=>{q.value='';cat.value='all';price.value='all';run()});run();
});
