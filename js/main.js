const topo=document.getElementById('topo');let ultimoY=scrollY;
addEventListener('scroll',()=>{const y=scrollY;topo.classList.toggle('escondido',y>140&&y>ultimoY);ultimoY=y},{passive:true});

const botoes=[...document.querySelectorAll('.galeria button')];
const lb=document.getElementById('lightbox'),lbImg=lb.querySelector('img'),lbCap=lb.querySelector('figcaption');
let atual=0;
function mostrar(i){atual=(i+botoes.length)%botoes.length;const img=botoes[atual].querySelector('img');lbImg.src=img.src;lbImg.alt=img.alt;lbCap.textContent=botoes[atual].dataset.legenda+' — '+(atual+1)+' de '+botoes.length;lb.hidden=false}
botoes.forEach((b,i)=>b.addEventListener('click',()=>mostrar(i)));
lb.querySelector('.lb-fechar').onclick=()=>lb.hidden=true;
lb.querySelector('.lb-ant').onclick=()=>mostrar(atual-1);
lb.querySelector('.lb-prox').onclick=()=>mostrar(atual+1);
lb.addEventListener('click',e=>{if(e.target===lb)lb.hidden=true});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')mostrar(atual-1);if(e.key==='ArrowRight')mostrar(atual+1)});
let toqueX=null;
lb.addEventListener('touchstart',e=>toqueX=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{if(toqueX===null)return;const dx=e.changedTouches[0].clientX-toqueX;if(Math.abs(dx)>45)mostrar(atual+(dx<0?1:-1));toqueX=null},{passive:true});

document.getElementById('form-orcamento').addEventListener('submit',e=>{
 e.preventDefault();
 const f=new FormData(e.target);
 const data=f.get('data')?new Date(f.get('data')+'T12:00:00').toLocaleDateString('pt-BR'):'a definir';
 const linhas=[`Olá! Meu nome é ${f.get('nome')}. Vim pelo site e quero um orçamento.`,`Tipo de evento: ${f.get('tipo')}`,`Data prevista: ${data}`];
 if(f.get('pessoas'))linhas.push(`Número de pessoas: ${f.get('pessoas')}`);
 if(f.get('obs'))linhas.push(`Observações: ${f.get('obs')}`);
 open('https://wa.me/5521992269084?text='+encodeURIComponent(linhas.join('\n')),'_blank');
});
