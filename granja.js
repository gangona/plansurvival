/* Portada animada de SupervivencIA · pixel art 960×540 */
(()=>{
const A={"cow":[60,40,378,112,439,112,0,167,61,167,122,167,183,167,244,167],"cow2":[60,40,305,167,366,167,427,167,0,208,61,208,122,208,183,208],"horse":[64,54,74,0,139,0,204,0,269,0,334,0,399,0,0,57],"horse2":[64,54,65,57,130,57,195,57,260,57,325,57,390,57,0,112],"pig":[44,26,394,323,439,323,0,356,45,356,90,356,135,356,180,356],"pig2":[44,26,225,356,270,356,315,356,360,356,405,356,450,356,0,383],"sheep":[42,32,0,323,43,323,86,323,129,323,172,323,215,323,258,323],"goat":[42,38,244,208,287,208,330,208,373,208,416,208,459,208,0,249],"goat2":[42,38,43,249,86,249,129,249,172,249,215,249,258,249,301,249],"hen":[23,23,216,410,240,410,264,410,288,410,312,410,336,410,360,410],"hen2":[23,23,384,410,408,410,432,410,456,410,480,410,0,436,24,436],"rooster":[23,23,48,436,72,436,96,436,120,436,144,436,168,436,192,436],"duck":[26,25,45,383,72,383,99,383,126,383,153,383,180,383,207,383],"duck2":[26,25,234,383,261,383,288,383,315,383,342,383,369,383,396,383],"goose":[26,25,423,383,450,383,477,383,0,410,27,410,54,410,81,410],"rabbit":[20,17,61,460,82,460,103,460,124,460,145,460,166,460,187,460],"rabbit2":[20,17,208,460,229,460,250,460,271,460,292,460,313,460,334,460],"swim":[26,25,108,410,135,410],"swim2":[26,25,162,410,189,410],"cat":[20,21,216,436,237,436],"chick":[11,11,149,481,161,481,173,481,185,481,197,481,209,481,221,481],"piglet":[24,14,355,460,380,460,405,460,430,460,455,460,480,460,0,481],"lamb":[28,21,258,436,287,436,316,436,345,436,374,436,403,436,432,436],"man":[36,56,0,0,37,0],"dog":[44,34,344,249,389,249,434,249,0,288,45,288,90,288,135,288],"robot":[44,54,65,112,110,112,155,112,200,112],"cloud1":[132,44,245,112],"cloud2":[92,30,301,323],"cloud3":[60,20,0,460],"cloud4":[108,34,180,288],"fire":[34,34,289,288,324,288,359,288,394,288,429,288,464,288],"drone":[30,14,25,481,56,481],"sat":[30,12,87,481,118,481]};
const cv=document.getElementById("granja"); if(!cv) return;
const g=cv.getContext("2d"), W=960, H=540, sp=new Image();
const R=(a,b)=>a+Math.random()*(b-a), RI=(a,b)=>Math.floor(R(a,b+1));
const px=(c,x,y,w=1,h=1)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h);};
/* imagen reflejada: se dibuja con escala -1 */
function spr(n,f,x,y,flip){
  const a=A[n]; if(!a) return; const k=2+(f%((a.length-2)/2))*2; x|=0;y|=0;
  if(flip){g.save();g.translate(x+a[0],y);g.scale(-1,1);g.drawImage(sp,a[k],a[k+1],a[0],a[1],0,0,a[0],a[1]);g.restore();}
  else g.drawImage(sp,a[k],a[k+1],a[0],a[1],x,y,a[0],a[1]);
}
/* ---- animales: [sprite, zona x1,y1,x2,y2 (pies), velocidad] ---- */
const Z=[
 ["cow",44,312,96,336,7],["cow2",4,312,60,330,6],
 ["horse",176,326,214,336,9],["horse2",140,312,176,322,8],
 ["pig",10,362,98,383,7],["pig2",10,362,98,384,6],["piglet",12,364,106,385,12],["piglet",50,366,106,385,12],
 ["hen",156,392,252,410,10],["hen2",214,370,254,408,11],["rooster",156,394,252,410,9],["chick",156,396,258,411,14],["chick",170,396,258,411,14],
 ["swim",24,446,120,466,5],["swim2",60,442,130,466,5],
 ["goose",204,450,226,474,6],
 ["goat",150,434,192,440,8],["goat2",120,488,214,504,8],
 ["sheep",4,488,90,504,7],["sheep",80,486,180,504,6],["lamb",4,490,200,504,11],
 ["rabbit",206,482,240,503,16],
 ["dog",450,474,470,487,9]
].map(z=>{const o={n:z[0],z,x:R(z[1],z[3]),y:R(z[2],z[4]),f:Math.random()<.5,s:"idle",t:R(.3,4),p:R(0,9)};o.tx=o.x;o.ty=o.y;return o;});
function step(o,dt){
  o.t-=dt; o.p+=dt; const z=o.z;
  if(o.s==="walk"){
    const dx=o.tx-o.x, dy=o.ty-o.y, d=Math.hypot(dx,dy);
    if(d<.8||o.t<0){o.s=Math.random()<.6?"eat":"idle";o.t=R(1.5,6);}
    else{const v=z[5]*dt;o.x+=dx/d*Math.min(v,d);o.y+=dy/d*Math.min(v,d);if(Math.abs(dx)>1)o.f=dx<0;}
  }else if(o.t<0){
    if(Math.random()<.65){o.s="walk";o.tx=R(z[1],z[3]);o.ty=R(z[2],z[4]);o.t=14;}
    else{o.s=o.s==="eat"?"idle":"eat";o.t=R(1.5,5);}
  }
}
function shadow(x,y,w){g.fillStyle="rgba(20,34,14,.38)";g.fillRect(x+2|0,y-1|0,w-4,2);g.fillRect(x|0,y|0,w,1);}
function animal(o){
  const a=A[o.n], x=o.x|0, y=(o.y|0)-a[1]; let f=0;
  if(o.n.startsWith("swim")){spr(o.n,o.s==="eat"&&(o.p%1.6<.8)?1:0,x,y+4+(Math.sin(o.p*2)>.4?1:0),o.f);return;}
  if(o.s==="walk") f=1+(o.p*(a[1]<26?8:5.5)|0)%4;
  else if(o.s==="eat") f=/hen|chick|rooster|duck|goose/.test(o.n)?((o.p*3|0)%3===2?6:5):(o.n==="dog"?((o.p*4|0)%2?5:0):((o.p*1.6|0)%2?5:6));
  const jump=o.n.startsWith("rabbit")&&o.s==="walk"?(Math.abs(Math.sin(o.p*9))*3|0):0;
  shadow(x+2,o.y,a[0]-4); spr(o.n,f,x,y+1-jump,o.f);
}
/* ---- cielo ---- */
const stars=Array.from({length:70},()=>({x:RI(0,959),y:Math.pow(Math.random(),1.5)*92|0,p:R(0,6),b:Math.random()<.16}));
const clouds=[["cloud1",90,14,2.2],["cloud2",330,52,3],["cloud4",560,20,2.5],["cloud3",740,66,3.6],["cloud3",200,84,3.9],["cloud1",800,30,2.4],["cloud2",-60,40,2.8]].map(c=>({n:c[0],x:c[1],y:c[2],v:c[3]}));
const birds=Array.from({length:7},(_,i)=>({x:R(-40,960),y:R(70,140),v:R(13,20),p:i*.7}));
const smoke=[]; let sT=0;
function puff(x,y,c,v,life){smoke.push({x,y,c,v,t:0,life});}
const sparks=Array.from({length:9},()=>({t:R(0,2)}));
const bees=Array.from({length:7},()=>({p:R(0,9)})), fly=Array.from({length:6},(_,i)=>({p:R(0,99),x:[740,250,800,880,720,840][i],y:[480,380,360,420,440,486][i],c:["#f8f0a0","#f0a0d0","#ffffff","#a0d8ff","#f8c070","#f0a0d0"][i]}));
const glint=[]; for(let i=0;i<26;i++) glint.push(i<13?{x:RI(24,160),y:RI(438,464)}:{x:RI(44,140),y:RI(440,462)});
const satA=document.getElementById("hsSat");
let T=0;
function wheel(cx,cy,r,a){
  g.strokeStyle="#5a6c8c";g.lineWidth=1;
  for(let i=0;i<12;i++){const b=a+i*Math.PI/6,c=Math.cos(b),s=Math.sin(b);
    for(let k=4;k<r;k++){const x=cx+c*k,y=cy+s*k;px(i%2?"#8ea0bc":"#d8e0ec",x,y);if(k>r*.42)px(i%2?"#b8c6dc":"#f4f8ff",x-s*(k*.1),y+c*(k*.1),k>r*.7?2:1,1);}}
  for(let i=0;i<72;i++){const b=i*Math.PI/36;px("#8ea0bc",cx+Math.cos(b)*r,cy+Math.sin(b)*r);if(i%2)px("#5a6c8c",cx+Math.cos(b)*(r*.6),cy+Math.sin(b)*(r*.6));}
  px("#5a6c8c",cx-3,cy-3,7,7);px("#f2b632",cx-2,cy-2,5,5);px("#ffe699",cx-1,cy-2,2,2);
}
function draw(dt){
  T+=dt; g.clearRect(0,0,W,H);
  for(const s of stars){const k=Math.sin(T*1.3+s.p);if(k<-.55)continue;const c=k>.5?"#fff":"#b8ccec";px(c,s.x,s.y);if(s.b&&k>.3){px(c,s.x-1,s.y);px(c,s.x+1,s.y);px(c,s.x,s.y-1);px(c,s.x,s.y+1);}}
  const sx=(T*9+250)%1080-60, sy=26+Math.sin(sx/140)*7; spr("sat",(T*1.5|0)%2,sx,sy);
  if(satA){satA.style.left=(sx/W*100).toFixed(2)+"%";satA.style.top=((sy-3)/H*100).toFixed(2)+"%";}
  for(const c of clouds){c.x+=c.v*dt;if(c.x>W+10)c.x=-140;spr(c.n,0,c.x,c.y);}
  for(const b of birds){b.x+=b.v*dt;if(b.x>W+20){b.x=-20;b.y=R(66,140);}const y=b.y+Math.sin(T+b.p)*4,u=((T*4+b.p)|0)%2;
    px("#1a1a2a",b.x,y,2,1);px("#1a1a2a",b.x-2,y-(u?1:-1),2,1);px("#1a1a2a",b.x+2,y-(u?1:-1),2,1);px("#1a1a2a",b.x-3,y-(u?2:-1),1,1);px("#1a1a2a",b.x+4,y-(u?2:-1),1,1);}
  wheel(344,236,24,T*1.1);
  /* ondas de la antena */
  for(let i=0;i<3;i++){const q=((T*.45+i/3)%1),r=8+q*34;g.globalAlpha=(1-q)*.9;for(let a=-2.5;a<-.64;a+=.9/r)px("#9ae8ff",521+Math.cos(a)*r,181+Math.sin(a)*r);g.globalAlpha=1;}
  /* humo */
  sT-=dt; if(sT<0){sT=.34;puff(R(398,404),176,"200,204,218",11,6);puff(R(346,356),448,"150,146,150",13,4.5);}
  for(let i=smoke.length;i--;){const s=smoke[i];s.t+=dt;if(s.t>s.life){smoke.splice(i,1);continue;}const q=s.t/s.life,r=2+q*9,x=s.x+Math.sin(s.t*1.1+s.y)*2-q*22,y=s.y-s.t*s.v;
    g.fillStyle=`rgba(${s.c},${(1-q)*.42})`;for(let j=-r|0;j<=r;j++){const w=Math.sqrt(r*r-j*j)|0;g.fillRect(x-w|0,y+j|0,w*2+1,1);}}
  /* fuego */
  g.globalAlpha=.13+.05*Math.sin(T*9);g.fillStyle="#ffb040";for(let j=-26;j<=22;j++){const w=Math.sqrt(1-(j/27)**2)*46|0;g.fillRect(352-w,472+j,w*2,1);}g.globalAlpha=1;
  spr("fire",(T*9|0)%6,335,449);
  for(const s of sparks){s.t+=dt;if(s.t>2){s.t=0;s.x=R(342,362);s.k=R(-6,6);}if(s.x)px(s.t<1?"#ffd850":"#f07020",s.x+s.k*s.t,460-s.t*26);}
  /* ventanas y farol */
  g.globalAlpha=.10+.05*Math.sin(T*2.3);for(const x of [406,440,508,542])px("#fff0a0",x,304,24,23);px("#fff0a0",473,246,24,21);g.globalAlpha=1;
  /* agua */
  for(let i=0;i<glint.length;i++){const k=Math.sin(T*1.7+i*2.1);if(k>.35){const w=2+(k*4|0),d=Math.sin(T*.6+i)*4;px(k>.8?"#fff":"#b8e8f8",glint[i].x+d-(w>>1),glint[i].y,w,1);}}
  /* cámaras */
  if((T*2|0)%2) for(const [x,y] of [[301,201],[667,201],[272,461],[698,461]]) px("#ff3030",x,y,2,2);
  if(T%1.6<.8) px("#30ff60",609,415,3,3);
  /* personajes + animales, ordenados por profundidad */
  const L=Z.map(o=>[o.y,()=>animal(o)]);
  L.push([488,()=>{shadow(404,488,30);spr("man",Math.sin(T*1.6)>0?1:0,398,433);px("#e8b088",0,0,0,0);}]);
  const rx=836+Math.sin(T*.2)*68; L.push([434,()=>{shadow(rx+8,434,28);spr("robot",(T*2.4|0)%4,rx,382);if((T*2.4|0)%4===3)for(let i=0;i<4;i++)px("#8ad8ff",rx+41+i,422+((T*30+i*5)%12));}]);
  L.push([362,()=>spr("cat",(T%4)>3.6?1:0,524,342)]);
  L.sort((a,b)=>a[0]-b[0]); for(const l of L) l[1]();
  /* valla delantera del corral, por delante de los cerdos */
  if(base.complete&&base.naturalWidth){g.drawImage(base,8,386,132,18,8,386,132,18);
    /* reponer la valla principal solo donde no hay animales delante: no hace falta */ }
  /* abejas y mariposas */
  bees.forEach((b,i)=>{const t=T*1.6+b.p*3,x=254+Math.sin(t+i)*18+Math.sin(t*2.7)*6,y=440+Math.cos(t*1.3+i)*12;px("#ffd030",x,y,2,1);px("#2a2220",x+1,y);px("#ffffff",x,y-1);});
  fly.forEach(b=>{const t=T*.7+b.p,x=b.x+Math.sin(t)*24+Math.sin(t*2.3)*8,y=b.y+Math.cos(t*1.4)*14,u=(T*8+b.p|0)%2;px(b.c,x-(u?2:1),y-1,u?2:1,2);px(b.c,x+1,y-1,u?2:1,2);px("#2a2220",x,y-1,1,3);});
  /* dron */
  const dx=622+Math.sin(T*.5)*16, dy=186+Math.sin(T*1.7)*5; spr("drone",(T*14|0)%2,dx,dy);
}
const base=document.getElementById("granjaBase");
/* bucle a ~20 fps, en pausa si no se ve */
let last=0, vis=true, on=true, raf=0;
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
function loop(t){raf=requestAnimationFrame(loop);if(!vis||document.hidden||!on)return;if(t-last<48)return;const dt=Math.min(.12,(t-last)/1000);last=t;for(const o of Z)step(o,dt);draw(dt);}
sp.onload=()=>{for(let i=0;i<60;i++)for(const o of Z)step(o,.1);for(let i=0;i<40;i++)draw(.12);if(!still)raf=requestAnimationFrame(loop);};
sp.src=cv.dataset.sprites;
if("IntersectionObserver" in window) new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(cv);
/* ---- fichas y recorrido automático al azar (clave: destino → [prioridad 1-10, resumen]) ---- */
const F={"climatologia/calor-frio":[8,"Olas de calor y frío extremo: cómo reconocer el golpe de calor y la hipotermia, y mantener la casa habitable sin luz."],
"climatologia/refugio":[7,"Desde una habitación segura en casa hasta un búnker: qué refugio necesitas según el riesgo y cómo equiparlo."],
"climatologia/inundaciones":[8,"Inundaciones, DANA, incendios y terremotos: qué hacer antes, durante y después de cada uno."],
"agua-comida/agua":[10,"Lo primero de todo: cuánta agua guardar por persona, de dónde sacarla y cómo potabilizarla."],
"agua-comida/comida":[9,"Una despensa que se come y se rota: qué comprar, cuánto dura y cuántas calorías necesitas."],
"agua-comida/conservacion-alimentos":[7,"Secar, salar, envasar y fermentar: alarga la vida de la comida meses o años sin nevera."],
"agua-comida/extras":[4,"Apicultura, germinados y otros complementos que dan variedad y calorías a tu despensa."],
"agua-comida/agricultura-emergencia":[6,"Qué cultivar primero, cuándo sembrar y cómo sacar comida de un huerto, un balcón o un invernadero."],
"agua-comida/animales-granja":[4,"Gallinas, conejos, cerdos, cabras…: qué comen, cuánto viven, qué dan y qué cuidados piden."],
"herramientas/herramientas-manuales":[7,"Las que funcionan siempre, sin enchufe: hacha, sierra, palanca, pala y cómo mantenerlas."],
"herramientas/herramientas-electricas":[5,"Taladro, sierra y soldador: qué merece la pena tener y qué baterías compartir entre ellas."],
"transporte/coche-preparado":[7,"Tu coche como plan B: qué llevar siempre en el maletero y cómo tenerlo a punto para salir."],
"transporte/otros-transporte":[4,"Bici, moto, barca o a pie: alternativas cuando no hay combustible o la carretera está cortada."],
"transporte/mapas-logistica":[6,"Rutas alternativas, puntos de encuentro y mapas en papel para cuando el móvil no funcione."],
"energia-fuego/fuego":[8,"Encender, mantener y apagar un fuego con seguridad: calor, luz y agua hervida sin red."],
"energia-fuego/electricidad-baterias":[8,"Placas, baterías y generadores: cuánta energía necesitas y cómo tenerla durante un apagón."],
"tecnologia/radio-walkies":[7,"Comunicarte sin móvil ni internet: PMR446, radioafición y Meshtastic, y qué necesita licencia."],
"tecnologia/gps-moviles":[6,"Orientarte y aprovechar el móvil sin cobertura: mapas descargados, GPS y ahorro de batería."],
"tecnologia/otros-tecnologia":[4,"Una IA y una biblioteca entera en tu propio ordenador, funcionando sin internet."],
"salud/primeros-auxilios":[10,"Lo que salva vidas en los primeros minutos: RCP, hemorragias, atragantamiento y cuándo llamar al 112."],
"salud/botiquin":[9,"Qué debe llevar un botiquín de casa, coche y mochila, y cada cuánto revisarlo."],
"salud/musculacion-mantenimiento":[6,"Fuerza, movilidad y descanso: ganar músculo, no perderlo y rutinas sin material."],
"defensa/defensa-personal":[6,"Evitar, huir y pedir ayuda primero. Qué puedes hacer y llevar legalmente para protegerte."],
"defensa/defensa-avanzada":[3,"Drones, visión térmica y vigilancia del perímetro, con lo que permite la ley en España."],
"construccion/construccion-finca":[5,"Elegir terreno, construir y mantener una finca autosuficiente: agua, energía y distribución."],
"construccion/seguridad-hogar":[7,"Seguridad por capas: perímetro, puertas, ventanas, cámaras y alarmas para ganar tiempo."],
"otros/documentacion-dinero":[8,"Documentos a salvo, copias cifradas y efectivo en billetes pequeños por si fallan las tarjetas."]}
;
const game=document.getElementById("game"), msg=document.getElementById("hudMsg"), card=document.getElementById("ficha"), sc=document.getElementById("gameScroll");
if(!game||!card) return;
const hs=[...game.querySelectorAll(".hs")], touch=matchMedia("(hover:none)").matches, def=touch?"► Desliza y toca la granja":msg.textContent; msg.textContent=def;
const info=go=>{const [a,s]=go.split("/"),i=AREAS.findIndex(x=>x.id===a),A_=AREAS[i];if(!A_)return["",""];if(!s)return[i+".",A_.titulo];const k=A_.subs.findIndex(x=>x.id===s);return[i+"."+(k+1),k<0?A_.titulo:A_.subs[k].t];};
let cur=null, tour=0, hold=0;
function show(a,auto){
  if(cur===a){card.classList.toggle("auto",!!auto);return;}
  if(cur)cur.classList.remove("on"); cur=a; a.classList.add("on");
  const go=a.dataset.go, f=F[go]||[5,""], [n,t]=info(go), l=a.getAttribute("aria-label").split(" · ")[0];
  card.innerHTML="<b></b><i></i><div class='f-p'><span>Prioridad</span><em></em><strong></strong></div><p></p><small></small>";
  card.children[0].textContent=n+" "+t; card.children[1].textContent=l;
  card.querySelector("em").innerHTML=Array.from({length:10},(_,i)=>"<u class='"+(i<f[0]?"x":"")+"'></u>").join("");
  card.querySelector("strong").textContent=f[0]+"/10"; card.querySelector("p").textContent=f[1];
  card.lastChild.textContent=touch?"Toca para abrir ▸":"Clic en el objeto para abrir ▸";
  card.classList.toggle("auto",!!auto); card.classList.add("v"); place();
}
function place(){
  if(!cur)return; const g=game.getBoundingClientRect(), r=cur.getBoundingClientRect(), w=card.offsetWidth, h=card.offsetHeight, m=10;
  const big=r.width>g.width*.6; let x=(big?g.width/2:r.left-g.left+r.width/2)-w/2, y=big?(r.top-g.top<60?g.height*.34:r.top-g.top-h-m):r.top-g.top-h-m;
  if(y<m){ /* no cabe encima: al lado o debajo */
    if(r.right-g.left+m+w<g.width-m){x=r.right-g.left+m;y=r.top-g.top;}
    else if(r.left-g.left-m-w>m){x=r.left-g.left-m-w;y=r.top-g.top;}
    else y=r.bottom-g.top+m;}
  card.style.left=Math.max(m,Math.min(x,g.width-w-m))+"px"; card.style.top=Math.max(m,Math.min(y,g.height-h-m))+"px";
}
function hide(){if(cur)cur.classList.remove("on");cur=null;card.classList.remove("v");}
/* baraja: recorre todos los destinos sin repetir, en orden aleatorio */
let bag=[], lastGo="";
function next(){
  if(document.hidden||!vis||Date.now()<hold)return;
  if(!bag.length){const by={};hs.forEach(a=>(by[a.dataset.go]=by[a.dataset.go]||[]).push(a));bag=Object.values(by).map(v=>v[Math.random()*v.length|0]).sort(()=>Math.random()-.5);if(bag[bag.length-1].dataset.go===lastGo)bag.reverse();}
  const a=bag.pop(); lastGo=a.dataset.go;
  if(sc.scrollWidth>sc.clientWidth+4&&a.offsetWidth<sc.clientWidth){sc.scrollTo({left:a.offsetLeft+a.offsetWidth/2-sc.clientWidth/2,behavior:"smooth"});}
  show(a,true);
}
function pause(ms){hold=Date.now()+ms;}
sc.addEventListener("scroll",place,{passive:true}); addEventListener("resize",place);
for(const ev of ["pointerover","focusin"]) game.addEventListener(ev,e=>{if(e.pointerType==="touch")return;const a=e.target.closest(".hs");
  if(a){pause(6e5);show(a,false);}else if(ev==="pointerover"&&!e.target.closest("#hudDown")){pause(2500);}});
game.addEventListener("pointerleave",e=>{if(e.pointerType!=="touch"){hide();pause(1500);}});
game.addEventListener("focusout",()=>pause(2500));
sc.addEventListener("touchstart",()=>pause(9000),{passive:true});
card.addEventListener("click",()=>{if(cur)cur.click();});
sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2;
if(!still){setTimeout(next,1400);setInterval(next,4800);}
})();
