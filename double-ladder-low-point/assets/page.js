
// Keep the final chapter indicator synchronized at the bottom of a long page.
addEventListener('scroll',()=>{if(innerHeight+scrollY>=document.documentElement.scrollHeight-4){
const sections=[...document.querySelectorAll('main>section')],last=sections.at(-1);
document.getElementById('reading-title').textContent=last.dataset.title;
document.getElementById('reading-count').textContent=sections.length+'／'+sections.length;
document.querySelectorAll('nav a[href^="#"]').forEach(a=>{if(a.hash==='#'+last.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
}},{passive:true});
