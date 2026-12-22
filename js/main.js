const topo=document.getElementById('topo');let ultimoY=scrollY;
addEventListener('scroll',()=>{const y=scrollY;topo.classList.toggle('escondido',y>140&&y>ultimoY);ultimoY=y},{passive:true});

const botoes=[...document.querySelectorAll('.galeria button')];
const lb=document.getElementById('lightbox'),lbImg=lb.querySelector('img'),lbCap=lb.querySelector('figcaption');
let atual=0,ultimoFoco=null;
function mostrar(i){atual=(i+botoes.length)%botoes.length;const img=botoes[atual].querySelector('img');lbImg.src=img.src;lbImg.alt=img.alt;lbCap.textContent=botoes[atual].dataset.legenda+' — '+(atual+1)+' de '+botoes.length;lb.hidden=false}
botoes.forEach((b,i)=>b.addEventListener('click',()=>{ultimoFoco=b;mostrar(i);lb.querySelector('.lb-fechar').focus()}));
function fecharLb(){lb.hidden=true;if(ultimoFoco)ultimoFoco.focus()}
lb.querySelector('.lb-fechar').onclick=fecharLb;
lb.querySelector('.lb-ant').onclick=()=>mostrar(atual-1);
lb.querySelector('.lb-prox').onclick=()=>mostrar(atual+1);
lb.addEventListener('click',e=>{if(e.target===lb)fecharLb()});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')fecharLb();if(e.key==='ArrowLeft')mostrar(atual-1);if(e.key==='ArrowRight')mostrar(atual+1)});
let toqueX=null;
lb.addEventListener('touchstart',e=>toqueX=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{if(toqueX===null)return;const dx=e.changedTouches[0].clientX-toqueX;if(Math.abs(dx)>45)mostrar(atual+(dx<0?1:-1));toqueX=null},{passive:true});

const campoData=document.querySelector('#form-orcamento [name=data]');
const hoje=new Date();const hojeISO=hoje.getFullYear()+'-'+String(hoje.getMonth()+1).padStart(2,'0')+'-'+String(hoje.getDate()).padStart(2,'0');
campoData.min=hojeISO;
const flutuante=document.querySelector('.flutuante');
new IntersectionObserver(es=>es.forEach(en=>flutuante.classList.toggle('oculto',en.isIntersecting)),{threshold:.12}).observe(document.getElementById('orcamento'));
document.getElementById('form-orcamento').addEventListener('submit',e=>{
 e.preventDefault();
 const f=new FormData(e.target);
 if(f.get('data')&&f.get('data')<hojeISO){campoData.setCustomValidity('Escolha uma data a partir de hoje.');campoData.reportValidity();return}
 campoData.setCustomValidity('');
 const data=f.get('data')?new Date(f.get('data')+'T12:00:00').toLocaleDateString('pt-BR'):'a definir';
 const linhas=[`Olá! Meu nome é ${f.get('nome')}. Vim pelo site e quero um orçamento.`,`Tipo de evento: ${f.get('tipo')}`,`Data prevista: ${data}`];
 if(f.get('pessoas'))linhas.push(`Número de pessoas: ${f.get('pessoas')}`);
 if(f.get('obs'))linhas.push(`Observações: ${f.get('obs')}`);
 open('https://wa.me/5521992269084?text='+encodeURIComponent(linhas.join('\n')),'_blank');
});
