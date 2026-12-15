/* Change these two values to your real details. WhatsApp number = country code + number, no + or spaces. */
const WHATSAPP='919876543210', EMAIL='hello@greenwoodkitchens.in';
const f=document.getElementById('cform');
if(f){let m='wa';const bs=f.querySelectorAll('.seg button'),go=f.querySelector('.send'),note=f.querySelector('.note');
const set=x=>{m=x;bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===x));go.textContent=x==='wa'?'Send on WhatsApp':'Send by Email';go.className='send '+(x==='wa'?'wa':'');
note.textContent=x==='wa'?'WhatsApp will open with your message ready. Just press send.':'Your email app will open with your message ready. Just press send.'};
bs.forEach(b=>b.addEventListener('click',()=>set(b.dataset.m)));set('wa');
const q=new URLSearchParams(location.search).get('design');if(q)f.message.value='I would like to discuss this design: '+q;
f.addEventListener('submit',e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));
const text=['Hello Greenwood Kitchens,','I would like to enquire about '+d.service+'.','','Name: '+d.name,'Phone: '+d.phone,d.email?'Email: '+d.email:null,d.area?'Location: '+d.area:null,d.message?'Message: '+d.message:null].filter(x=>x!==null).join('\n');
if(m==='wa'){window.open('https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(text),'_blank','noopener')}
else{location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('Enquiry: '+d.service+' - '+d.name)+'&body='+encodeURIComponent(text)}
note.textContent='Thank you! We will get back to you shortly.'})}
