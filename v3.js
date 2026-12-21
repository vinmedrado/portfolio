(function(){
const current=document.documentElement.lang.slice(0,2);
const flags=Array.from(document.querySelectorAll('.flags a'));
const saveLang=value=>{try{localStorage.setItem('vm-choice',value)}catch{}};
flags.forEach(a=>a.addEventListener('click',()=>saveLang(a.hreflang.slice(0,2))));
if(new URLSearchParams(location.search).get('lang')==='pt')saveLang('pt');
if(!flags[0].getAttribute('href').startsWith('?')&&current==='pt'&&!location.hash&&!location.search){
 let preferred=navigator.language.slice(0,2);
 try{preferred=localStorage.getItem('vm-choice')||preferred}catch{}
 const target=flags.find(a=>a.hreflang.slice(0,2)===preferred);
 if(target&&preferred!=='pt'){location.replace(target.href);return}
}

var $=function(s){return document.querySelector(s)},all=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches,E='cubic-bezier(.2,.8,.2,1)',FINE=matchMedia('(pointer:fine)').matches;
function an(el,kf,o){if(!el||RM)return null;o=o||{};o.fill='both';o.easing=o.easing||E;return el.animate(kf,o)}
var sec=$('#projetos'),C=[];try{C=JSON.parse(sec.dataset.cases)}catch(e){}
var B=document.body.dataset,ci=0,busy=false,tk=$('#tk'),sh=$('.view .shot'),dc=$('#desc'),pv=$('.cb.pv'),nx=$('.cb.nx'),tn=$('#tk h3');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function fill(i){var c=C[i];tn.textContent=c.t;tn.style.fontSize=c.t.length>11?(c.t.length>13?'36px':'42px'):'50px';tk.querySelector('.rw').innerHTML=c.r.slice(0,1).map(function(x){return '<div>'+esc(x)+'</div>'}).join('');
dc.querySelector('.kd').textContent=c.kd;dc.querySelector('.k').textContent=c.k;dc.querySelector('p').textContent=c.d;var a=dc.querySelector('a');a.textContent=B.view;a.style.display=c.l?'':'none';if(c.l)a.href=c.l;
dc.querySelector('.hl').innerHTML=(c.h||[]).map(function(x){return '<li>'+esc(x)+'</li>'}).join('');dc.querySelector('.n').textContent=('0'+(i+1)).slice(-2)+' / '+('0'+C.length).slice(-2);
if(c.f){sh.classList.add('dgm');sh.innerHTML='<div class="dg"><div class="dm">'+esc(c.m)+'</div><div class="dl">'+esc(c.ml)+'</div><ol class="df">'+c.f.map(function(s,j){return '<li><span style="animation-delay:'+(j*1.25)+'s">'+esc(s)+'</span></li>'}).join('')+'</ol><div class="dn">'+esc(i===5?tr("Fluxo de agendamento","Booking flow","Proceso de reserva"):B.note)+'</div></div>'}
else{sh.classList.remove('dgm');sh.innerHTML='<img alt="'+esc(c.t)+'" decoding="async" src="'+c.i+'" style="object-fit:cover;object-position:'+(c.i.indexOf('meudia')>-1?'center':'top left')+'"/>'}
mark(i)}
function kids(){return [dc.querySelector('.kd'),dc.querySelector('.k'),dc.querySelector('p'),dc.querySelector('.hl'),dc.querySelector('a'),dc.querySelector('.n')]}
function inC(first){an(tk,[{opacity:0,transform:'translateY(-60px) rotate(-6deg)'},{opacity:1,transform:'translateY(6px) rotate(1.2deg)',offset:.7},{opacity:1,transform:'none'}],{duration:800,delay:first?0:60});
kids().forEach(function(k,j){an(k,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:600,delay:80+j*60})});
an(sh,[{clipPath:'inset(0 100% 0 0)',transform:'scale(1.04)'},{clipPath:'inset(0 0 0 0)',transform:'none'}],{duration:850,easing:'cubic-bezier(.7,0,.2,1)'})}
function go(n){choose(pool[(pool.indexOf(ci)+(n>ci?1:-1)+pool.length)%pool.length])}
const language=document.documentElement.lang.slice(0,2),idx=['pt','en','es'].indexOf(language);
const tr=(...v)=>v[idx]||v[0],words=row=>row.split('|')[idx],node=(name,cls,label)=>{let item=document.createElement(name);item.className=cls;if(label)item.textContent=label;return item};
const challenges=[
'Como verificar uma decisão financeira simulada antes de mudar o modelo?|How can we verify a simulated financial decision before changing the model?|¿Cómo comprobar una decisión financiera simulada antes de cambiar el modelo?',
'Como centralizar rotinas da equipe e identificar falhas de execução?|How can a team run recurring tasks in one place and diagnose failures?|¿Cómo centralizar las tareas del equipo y detectar fallos de ejecución?',
'O relatório diário de NPS levava 13 minutos para ficar pronto.|Preparing the daily NPS report took 13 minutes.|Preparar el informe diario de NPS llevaba 13 minutos.',
'Como transformar dados do Mercado Livre em consultas separadas por cliente?|How can sellers analyze Mercado Livre data while keeping client records separate?|¿Cómo analizar datos de Mercado Livre por separado para cada cliente?',
'Como reduzir a conferência manual de documentos sem perder a revisão de exceções?|How can we reduce manual document checks while keeping people in charge of exceptions?|¿Cómo reducir las comprobaciones manuales sin perder la revisión de excepciones?',
'Como avaliar vagas repetidas em diferentes plataformas e acompanhar cada candidatura?|How can applicants compare duplicate listings across platforms and track applications?|¿Cómo comparar ofertas duplicadas en varios portales y seguir cada candidatura?',
'Como registrar tarefas quando a conexão cai?|How can people keep recording tasks when they lose connectivity?|¿Cómo registrar tareas cuando se pierde la conexión?',
'Como manter confirmações, mesas e mensagens em sincronia durante um evento?|How can event planners keep RSVPs, seating and messages in sync?|¿Cómo coordinar confirmaciones, mesas y mensajes durante un evento?',
'Como comparar a referência FIPE com preços de anúncios mesmo quando a API oscila?|How can buyers compare FIPE values with listings when the API is unreliable?|¿Cómo comparar los valores de FIPE con los anuncios cuando falla la API?'
];
const outcomes=[
'629 testes aprovados em ambiente de simulação. Cada decisão pode ser rastreada pelo identificador.|629 tests passed in simulation. Each decision can be traced by ID.|629 pruebas superadas en simulación. Cada decisión se puede rastrear por su identificador.',
'16 pessoas de diferentes áreas utilizam o portal. Registros e capturas de tela ajudam a investigar falhas.|16 people across several teams use the portal. Logs and screenshots help diagnose failures.|16 personas de distintas áreas utilizan el portal. Los registros y las capturas de pantalla ayudan a investigar fallos.',
'O tempo caiu para cerca de 20 segundos, uma redução de 97%.|Preparation time fell to about 20 seconds, a 97% reduction.|El tiempo bajó a unos 20 segundos, un 97 % menos.',
'Os dados passam por três camadas até chegarem às tabelas de análise.|Data flows through three layers before reaching the reporting tables.|Los datos pasan por tres capas antes de llegar a las tablas de análisis.',
'92% dos documentos validados sem intervenção humana. A plataforma conta com 978 testes automatizados.|92% of documents were validated without human intervention. The platform has 978 automated tests.|El 92 % de los documentos se validó sin intervención humana. La plataforma cuenta con 978 pruebas automatizadas.',
'Vagas de seis plataformas em um só lugar, com revisão humana antes da ação final.|Listings from six platforms in one place, with human review before the final action.|Ofertas de seis portales en un solo lugar, con revisión humana antes de la acción final.',
'Alterações feitas sem conexão entram na fila de sincronização.|Offline changes are queued for synchronization.|Los cambios sin conexión quedan en cola para sincronizarse.',
'A equipe acompanha as confirmações em tempo real, com dados separados por cliente.|Planners can track RSVPs in real time while keeping client data separate.|El equipo sigue las confirmaciones en tiempo real con datos separados por cliente.',
'A avaliação pode ser exportada em PDF com base nos preços comparados.|The valuation based on comparable prices can be exported as a PDF.|La valoración basada en precios comparables se puede exportar en PDF.'
];
challenges.push('Como conciliar reservas online e horários bloqueados pela barbearia?|How can online bookings reflect the hours blocked by the barber?|¿Cómo coordinar las reservas en línea con los horarios bloqueados por la barbería?');
outcomes.push('O cliente pode remarcar pelo celular e a barbearia gerencia a disponibilidade no painel.|Customers can reschedule on mobile and staff can manage availability in the dashboard.|Los clientes pueden cambiar citas desde el móvil y el personal gestiona la disponibilidad en el panel.');
const study=node('button','action',tr('Estudo de caso','Case study','Caso práctico')+' ↗');
const picker=node('div','explorer'),groups=node('div','categories'),rail=node('div','rail');
const category=[1,2,2,1,2,2,3,3,1,3],icons=['sliders','python','bars','airflow','ocr','selenium','svelte','react','db','typescript'];
const order=[1,4,2,3,0,9,5,7,6,8];
for(const values of [C,category,icons,challenges,outcomes]){
 const copy=values.slice();order.forEach((k,i)=>values[i]=copy[k])
}
let pool=C.map((_,i)=>i),chips=[],tiles=[];
function mark(i){
 tiles.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 let b=tiles[i];if(!b)return;
 rail.scrollLeft=b.offsetLeft-rail.clientWidth/2+b.offsetWidth/2;
 pv.classList.toggle('dim',false)
}
function choose(i){
 ci=i;fill(i);if(!RM)sh.animate([{opacity:.35},{opacity:1}],{duration:220})
}
function filterCases(n){
 pool=category.map((_,i)=>i).filter(i=>!n||category[i]===n);
 chips.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 tiles.forEach((b,i)=>b.hidden=!pool.includes(i));
 choose(pool.includes(ci)?ci:pool[0])
}
[tr('Todos','All','Todos'),tr('Dados','Data','Datos'),tr('Automação','Automation','Automatización'),tr('Aplicações','Apps','Aplicaciones')].forEach((label,i)=>{
 let b=node('button','groupBtn',label);b.append(node('small','',String(i?category.filter(x=>x===i).length:C.length)));
 b.onclick=()=>filterCases(i);b.setAttribute('aria-pressed',String(!i));chips.push(b);groups.append(b)
});
C.forEach((c,i)=>{
 const b=node('button','projectTile');b.innerHTML='<svg aria-hidden="true"><use href="#i-'+icons[i]+'"/></svg>';
 b.append(node('strong','',c.t),node('small','',c.r[0].split(' / ')[0]));b.onclick=()=>choose(i);tiles.push(b);rail.append(b)
});
const prevSet=node('button','railMove','‹'),nextSet=node('button','railMove','›');
prevSet.setAttribute('aria-label',pv.getAttribute('aria-label'));nextSet.setAttribute('aria-label',nx.getAttribute('aria-label'));
prevSet.onclick=()=>go(ci-1);nextSet.onclick=()=>go(ci+1);
const row=node('div','tileRow');row.append(prevSet,rail,nextSet);picker.append(groups,row);$('.stg').before(picker);dc.querySelector('.n').before(study);
const sheet=node('dialog','sheet'),closeSheet=node('button','dismiss','×'),story=node('div','story');
sheet.setAttribute('aria-labelledby','storyTitle');closeSheet.setAttribute('aria-label',tr('Fechar','Close','Cerrar'));
sheet.append(closeSheet,story);document.body.append(sheet);closeSheet.onclick=()=>sheet.close();
sheet.addEventListener('click',e=>{if(e.target===sheet)sheet.close()});
function show(title,items,link){
 let heading=node('h2','',title);heading.id='storyTitle';story.replaceChildren(heading);
 items.forEach(([label,value])=>{if(label)story.append(node('h3','',label));story.append(node('p','',value))});
 if(link){let a=node('a','action',B.view);a.href=link;a.target='_blank';a.rel='noopener';story.append(a)}
 sheet.showModal();sheet.scrollTop=0
}
function caseStudy(i){
 let c=C[i];show(c.t,[[tr('Desafio','Challenge','Reto'),words(challenges[i])],[tr('Solução','Solution','Solución'),c.d.replace(/^— /,'')],[tr('Arquitetura e tecnologias','Architecture and tools','Arquitectura y tecnologías'),[c.r[0],...c.h].join('\n')],[tr('Resultado','Outcome','Resultado'),words(outcomes[i])]],c.l)
}
study.onclick=()=>caseStudy(ci);
all('.res>div').forEach((el,i)=>{if([0,1,4,5].includes(i)){let btn=node('button','metricLink',tr('Ver caso','View case','Ver caso')+' ↗');btn.onclick=()=>caseStudy(i===0?2:1);el.append(btn)}});
all('.log-content').forEach((el,i)=>{
 let list=el.querySelector('ul');if(!list)return;
 let details=node('details','career'),summary=node('summary','',tr('Conquistas e atividades','Achievements and responsibilities','Logros y funciones'));
 list.before(details);details.append(summary,list);details.open=false
});
const toolsInfo=[
'Automação de rotinas e processamento de documentos.|Workflow automation and document processing.|Automatización de tareas y procesamiento de documentos.',
'Consultas e validação de dados relacionais.|Querying and validating relational data.|Consulta y validación de datos relacionales.',
'Extração, transformação e carga de dados.|Extracting, transforming and loading data.|Extracción, transformación y carga de datos.',
'Comunicação entre sistemas por HTTP.|Connecting systems over HTTP.|Comunicación entre sistemas por HTTP.',
'Criação de APIs em Python.|Building APIs in Python.|Desarrollo de API en Python.',
'Agendamento e monitoramento de fluxos de dados.|Scheduling and monitoring data pipelines.|Programación y seguimiento de flujos de datos.',
'Empacotamento de aplicações em contêineres.|Packaging applications in containers.|Empaquetado de aplicaciones en contenedores.',
'Automação e testes de navegadores.|Browser automation and testing.|Automatización y pruebas de navegadores.',
'Automação de ações em páginas web.|Automating actions on web pages.|Automatización de tareas en páginas web.',
'Banco de dados relacional para aplicações e análises.|Relational database for applications and analytics.|Base de datos relacional para aplicaciones y análisis.',
'Desenvolvimento de aplicações web com Svelte.|Building web applications with Svelte.|Desarrollo de aplicaciones web con Svelte.',
'Modelos que aprendem padrões a partir de dados.|Models that learn patterns from data.|Modelos que aprenden patrones a partir de datos.'
];
const tape=$('.mq');tape.removeAttribute('aria-hidden');
all('.mq span').forEach((el,i)=>{
 let k=i%12;el.style.setProperty('--brand',['#3776ab','#27536b','#02765e','#7645a3','#009688','#007b83','#177bdb','#205da9','#328519','#336791','#ff3e00','#aa5700'][k]);
 el.tabIndex=i<12?0:-1;el.setAttribute('role','button');el.onclick=()=>show(el.textContent,[['',words(toolsInfo[k])]]);
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}}
});
all('.mq em').forEach(e=>e.setAttribute('aria-hidden','true'));
const theme=node('button','mode'),topButton=node('button','toTop','↑');
function palette(light){
 document.body.classList.toggle('light',light);theme.setAttribute("aria-pressed",String(light));theme.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(light?'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>')+'</svg>';
 theme.title=light?tr('Modo escuro','Dark mode','Modo oscuro'):tr('Modo claro','Light mode','Modo claro');theme.setAttribute('aria-label',theme.title)
}
palette(false);try{palette(localStorage.getItem('vm-mode')==='light')}catch{}
theme.onclick=()=>{palette(!document.body.classList.contains('light'));try{localStorage.setItem('vm-mode',document.body.classList.contains('light')?'light':'dark')}catch{}};
$('.mono').after(theme);document.body.append(topButton);
topButton.setAttribute('aria-label',tr('Voltar ao topo','Back to top','Volver arriba'));
topButton.onclick=()=>{window.scrollTo({top:0,behavior:RM?'instant':'smooth'});$('.mono').focus({preventScroll:true})};
let jump=node('button','jump','↓');jump.setAttribute('aria-label',tr('Ver projetos','View projects','Ver proyectos'));jump.onclick=()=>$('#resultados').scrollIntoView({behavior:RM?'instant':'smooth'});$('.hero').append(jump);
let last=0,offset=0,pausedUntil=0;
function moveTape(t){
 let half=tape.firstElementChild.offsetWidth/2;
 if(half&&t>pausedUntil&&!tape.matches(':hover,:focus-within')&&!sheet.open){
 offset=(offset+Math.min(50,t-last)*half/42000)%half;tape.scrollLeft=offset
 }else offset=tape.scrollLeft;
 last=t;requestAnimationFrame(moveTape)
}
tape.addEventListener('touchstart',()=>pausedUntil=Infinity,{passive:true});
['touchend','touchcancel'].forEach(n=>tape.addEventListener(n,()=>pausedUntil=performance.now()+2500,{passive:true}));
if(!RM)requestAnimationFrame(moveTape);
const card=$('.badge .idc'),dialog=$('#profileQR');
const flip=node('button','reverse',tr('Virar crachá','Flip badge','Girar credencial'));
const back=node('div','reverseInfo');back.hidden=true;
back.append(node('strong','','Vinicius Medrado'),node('p','',card.querySelector('.position').textContent),node('p','','Santo André · SP · Brasil'),node('p','','Python · SQL · FastAPI'),node('p','','vinicius.medrado@outlook.com'));
dialog.append(back,flip);
flip.onclick=()=>{
 back.hidden=!back.hidden;
 dialog.classList.toggle('flipped',!back.hidden);
 flip.textContent=back.hidden?tr('Virar crachá','Flip badge','Girar credencial'):tr('Exibir QR Code','Show QR code','Ver código QR');
 if(!RM)dialog.animate([{transform:'rotateY(75deg)'},{transform:'rotateY(0)'}],{duration:330})
};
dialog.addEventListener('close',()=>{if(!back.hidden)flip.click()});
card.addEventListener('pointermove',e=>{if(!RM){let r=card.getBoundingClientRect();card.style.setProperty('--shine',Math.round((e.clientX-r.left)*100/r.width)+'%')}});

if(tk&&C.length){fill(0);nx.onclick=function(){go(ci+1)};pv.onclick=function(){go(ci-1)};const preview=$('.view');
preview.onclick=()=>{story.replaceChildren(node('h2','',C[ci].t));story.firstChild.id='storyTitle';const full=sh.cloneNode(true);full.classList.add('largeShot');story.append(full);sheet.classList.add('wide');sheet.showModal()};
preview.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();preview.click()}};
sheet.addEventListener('close',()=>sheet.classList.remove('wide'));
var vis=false;new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:.4}).observe(sec);
addEventListener('keydown',function(e){if(!vis||sheet.open||dialog.open)return;if(e.key==='ArrowRight')go(ci+1);if(e.key==='ArrowLeft')go(ci-1)});
var sx=0;$('.view').addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});$('.view').addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(d<0?ci+1:ci-1)})}
/* digitação */
var tt=$('#ty'),full=tt?tt.dataset.t:'';
function type(){if(!tt)return;if(RM||innerWidth<=820){var line=document.createElement('span');line.className='typed';line.textContent=full;tt.replaceChildren(line);return}var i=0,t0=document.createTextNode(''),cur=document.createElement('span');cur.className='cur';tt.textContent='';var wrap=document.createElement('span');wrap.className='typed';wrap.append(t0,cur);tt.appendChild(wrap);var t=setInterval(function(){i++;t0.nodeValue=full.slice(0,i);if(i>=full.length){clearInterval(t);cur.remove()}},28)}
all('.cp').forEach(function(cp){cp.onclick=function(e){e.preventDefault();e.stopPropagation();var s=cp.querySelector('u'),old=s.textContent;try{navigator.clipboard.writeText('vinicius.medrado@outlook.com')}catch(x){}s.textContent=B.copied;setTimeout(function(){s.textContent=old},1600)}});
/* entrada */
function enter(){if(document.documentElement.dataset.in)return;document.documentElement.dataset.in=1;document.body.classList.add('go');
all('.nav .pre').forEach(function(t,i){t.style.opacity=1;an(t,[{opacity:0,transform:'translateY(-24px)'},{opacity:1,transform:'none'}],{duration:700,delay:120+i*80,easing:'cubic-bezier(.3,1.5,.5,1)'})});
['.wm','.sc','.badge','.txt','.fan'].forEach(function(s){var e=$(s);if(e)e.style.opacity=1});
an($('.wm'),[{opacity:0,transform:'translateY(60px)',clipPath:'inset(100% 0 0 0)'},{opacity:1,transform:'none',clipPath:'inset(0)'}],{duration:1100,delay:260});
an($('.sc'),[{opacity:0,clipPath:'inset(0 100% 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:900,delay:1050,easing:'cubic-bezier(.5,0,.3,1)'});
var b=$('.badge'),d=an(b,[{opacity:0,transform:'translateY(-120%) rotate(8deg)'},{transform:'translateY(0) rotate(-3deg)',offset:.6},{transform:'rotate(1.6deg)',offset:.8},{opacity:1,transform:'rotate(0)'}],{duration:1500,delay:700});
var ang=0,vel=0,lt=0,run=false;
var card=b.querySelector('.idc'),dialog=$('#profileQR'),drag=null,moved=false;
card.addEventListener('pointerdown',function(e){
 if(!e.isPrimary||e.button!==0)return;
 moved=false;drag={id:e.pointerId,x:e.clientX,angle:ang};card.setPointerCapture(e.pointerId);
});
card.addEventListener('pointermove',function(e){
 if(!drag||drag.id!==e.pointerId)return;
 var dx=e.clientX-drag.x;
 if(Math.abs(dx)>7)moved=true;
 if(!moved||RM)return;
 ang=Math.max(-24,Math.min(24,drag.angle-dx*.24));vel=0;b.style.rotate=ang+'deg';
});
card.addEventListener('lostpointercapture',function(){drag=null});
card.addEventListener('click',function(e){
 if(moved&&e.detail){moved=false;return}
 if(!dialog.open)dialog.showModal();
});
dialog.addEventListener('click',function(e){
 var r=dialog.getBoundingClientRect();
 if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
});
function spring(){if(run||RM)return;run=true;lt=performance.now();(function f(t){var dt=Math.min(.04,(t-lt)/1000);lt=t;if(drag||dialog.open){requestAnimationFrame(f);return}var tg=Math.sin(t/1700)*1.2;vel+=(-55*(ang-tg)-3.2*vel)*dt;ang+=vel*dt;ang=Math.max(-38,Math.min(38,ang));b.style.rotate=ang.toFixed(2)+'deg';requestAnimationFrame(f)})(lt)}
var ly=0;addEventListener('scroll',function(){if(!run)return;vel+=(scrollY-ly)*.05;ly=scrollY},{passive:true});
if(d){d.onfinish=function(){d.cancel();spring()}}else if(!RM){spring()}
an($('.lb'),[{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:700,delay:600});
an($('.pills'),[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:500,delay:400});
all('.fan img').forEach(function(im,i){an(im,[{opacity:0,transform:'translateY(80px)'},{opacity:1,transform:'none'}],{duration:900,delay:900+i*140})});
setTimeout(type,700)}
var fr=(document.fonts&&document.fonts.ready)||Promise.resolve();Promise.race([fr,new Promise(function(r){setTimeout(r,2500)})]).then(function(){requestAnimationFrame(enter)});setTimeout(enter,4000);
/* paralaxe do mouse */
if(!RM&&FINE)addEventListener('pointermove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;all('.fan img').forEach(function(im,i){var k=[18,30,40][i]||20;im.style.transform='translate('+(-x*k)+'px,'+(-y*k)+'px)'})});
/* magnético */
if(!RM&&FINE)all('.tag,.pill,.cb').forEach(function(el){var t=el.classList.contains('cb')?el.querySelector('span'):el;el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();t.style.translate=((e.clientX-r.left-r.width/2)*.18)+'px '+((e.clientY-r.top-r.height/2)*.28)+'px'});el.addEventListener('pointerleave',function(){t.style.translate=''})});
/* títulos e revelar */
all('h2.big').forEach(function(h){h.innerHTML='<span class="hi"><span>'+h.textContent+'</span></span>';h.classList.add('rh')});
all('.log-entry').forEach(function(e,i){e.classList.add('rv');e.style.transitionDelay=(i*90)+'ms'});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.12});all('.rv,.rh').forEach(function(el){io.observe(el)});
all('[data-n]').forEach(function(el){var to=+el.dataset.n,pre=el.dataset.p||'',suf=el.dataset.s||'',i=0;var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();if(RM){el.textContent=pre+to.toLocaleString(document.documentElement.lang)+suf;return}var k=setInterval(function(){i+=Math.max(1,Math.ceil(to/30));if(i>=to){i=to;clearInterval(k)}el.textContent=pre+i.toLocaleString(document.documentElement.lang)+suf},35)}});o.observe(el)});
/* menu mobile */
var bg=$('.bg'),mn=$('#menu');function tgl(o){mn.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);mn.setAttribute('aria-hidden',!o);document.body.style.overflow=o?'hidden':''}
if(bg){bg.onclick=function(){tgl(!mn.classList.contains('open'))};mn.addEventListener('click',function(e){if(e.target.closest('a'))tgl(false)});addEventListener('keydown',function(e){if(e.key==='Escape')tgl(false)})}
/* cortina entre seções */
var cur=$('#cur');all('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');if(id.length<2||a.classList.contains('cp'))return;var t=$(id);if(!t)return;e.preventDefault();if(RM||!cur){t.scrollIntoView();return}cur.firstChild.textContent=a.textContent.trim().toLowerCase().slice(0,18)||'';an(cur,[{transform:'translateY(100%)'},{transform:'none',offset:.42},{transform:'none',offset:.58},{transform:'translateY(-100%)'}],{duration:950,easing:'cubic-bezier(.7,0,.3,1)'});setTimeout(function(){var h=document.documentElement;h.style.scrollBehavior='auto';t.scrollIntoView();h.style.scrollBehavior=''},440)})});
/* spotlight da capa */
var hr=$('.hero');if(hr&&FINE&&!RM)hr.addEventListener('pointermove',function(e){var r=hr.getBoundingClientRect();hr.style.setProperty('--mx',(e.clientX-r.left)+'px');hr.style.setProperty('--my',(e.clientY-r.top)+'px')});
/* aviso de idioma */
/* rolagem: progresso, paralaxe e logo */
var hero=$('.hero'),pg=$('#pg'),txt=$('.txt'),tick=false;
const sectionLinks=all('.gl a');
function sc(){sectionLinks.forEach(link=>{const r=$(link.getAttribute('href')).getBoundingClientRect();link.classList.toggle('active',r.top<innerHeight*.55&&r.bottom>=innerHeight*.55)});tick=false;var y=innerWidth<=820?0:scrollY,h=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(h>0?scrollY/h:0)+')';hero.style.setProperty('--sy',Math.min(y,innerHeight));txt.style.opacity=Math.max(0,1-y/(innerHeight*.9));document.body.classList.toggle('past',scrollY>innerHeight*.55)}
addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(sc)}},{passive:true});
})();
