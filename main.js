{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5535991719021?text="+encodeURIComponent(t);
$$("[data-wa]").forEach(a=>{a.href=wa("Olá! Vi o site da Mais Fitness e quero saber como começar a treinar.");a.target="_blank";a.rel="noopener"});
$("[data-year]").textContent=new Date().getFullYear();
// texto reto dentro dos botões inclinados
$$(".btn").forEach(b=>[...b.childNodes].forEach(n=>{if(n.nodeType==3&&n.textContent.trim()){const s=document.createElement("span");s.textContent=n.textContent;n.replaceWith(s)}}));
// títulos: cada palavra sobe de trás de uma linha
const pal=el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))};
$$("h2").forEach(pal);
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Poços de Caldas
const H={1:[5,22],2:[5,22],3:[5,22],4:[5,22],5:[5,22],6:[8,12],0:null},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,o=H[d],on=!!o&&h>=o[0]&&h<o[1];let s,f="Hoje tem mais.";
if(on)s=`Aberta agora, até ${o[1]}h`;else if(o&&h<o[0])s=`Abre hoje às ${o[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;const q=(d+k)%7,n=k==1?"amanhã":D[q];s=`Abre ${n} às ${H[q][0]}h`;f=(k==1?"Amanhã":"Segunda")+" tem mais."}
document.body.classList.toggle("on",on);$("[data-status2]").textContent=s;$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=on?`até as ${o[1]}h de hoje`:s.toLowerCase();const F=$("[data-frase]");if(F.dataset.t!=f){F.textContent=f;F.dataset.t=f;pal(F)}
$$(".hor li").forEach(l=>{const t=+l.dataset.d==d;l.classList.toggle("hoje",t);l.querySelector(".agora")?.remove();if(t&&on){const a=document.createElement("i");a.className="agora"+(h>17?" dir":"");a.style.left=(h-5)/17*100+"%";l.querySelector(".tr").append(a)}})};
hora();setInterval(hora,6e4);
// monte o seu mais
const ops=$$(".ops button"),soma=()=>{const m=ops.filter(b=>b.getAttribute("aria-pressed")=="true").map(b=>b.dataset.m);const c=$("[data-conta]");c.textContent=m.join(" + ")||"Escolha pelo menos um";c.classList.remove("muda");void c.offsetWidth;c.classList.add("muda");const a=$("[data-soma]");a.href=wa(m.length?`Olá! Vi o site da Mais Fitness e tenho interesse em: ${m.join(" + ")}. Como funciona?`:"Olá! Vi o site da Mais Fitness e quero saber como começar a treinar.");a.target="_blank";a.rel="noopener"};
ops.forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!="true");soma()});soma();
// a logo do menu aparece quando a grande sai da tela; o WhatsApp, junto
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
// cada bloco entra uma vez, quando aparece
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,s=b.dataset.s||"",d=n%1?1:0,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(d).replace(".",",")+s;if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v],[data-w],.fim").forEach(e=>olho.observe(e));}
