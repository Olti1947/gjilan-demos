// Sample booking store shared by the website and the admin page.
// Everything stays in this browser (localStorage). In a real setup load/save become calls to a Google Apps Script.
const B=(()=>{
const KEY='dental-plus-demo-1',OPEN=600,CLOSE=1260,STEP=30,DUR={'':30,vis:60,imp:60,bond:60,gap:60,wh:60,gem:30};
const DR=['Prof. Dr. Agim Begzati','Dr. Spec. Donat Begzati'];
const PART={1:[600,780],2:[780,1020],3:[1020,1260]};
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),day=s=>new Date(s+'T12:00'),add=(s,n)=>{const d=day(s);d.setDate(d.getDate()+n);return iso(d)};
const today=()=>iso(new Date),sun=s=>!day(s).getDay(),work=(s,n)=>{while(sun(s))s=add(s,1);while(n--){s=add(s,1);if(sun(s))s=add(s,1)}return s};
const week=s=>add(s,-((day(s).getDay()+6)%7)),hm=t=>String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),dmy=s=>s.split('-').reverse().join('.');
let mem=null;
function seed(){const a=(n,t,dr,tr,name,st,lang='sq',x={})=>({date:work(today(),n),t,dr,tr,name,st,lang,...x});
 const l=[a(1,660,1,'vis','Lirie Hoxha','p','de',{ab:1}),a(2,990,1,'imp','Besnik Gashi','p'),a(3,1080,0,'','Era Shala','p'),
 a(0,600,0,'','Drita Berisha','c'),a(0,690,1,'imp','Ilir Morina','c'),a(0,840,1,'vis','Blerta Kelmendi','c'),a(0,1020,0,'','Agron Rama','c'),
 a(1,600,0,'','Albana Krasniqi','c'),a(1,720,0,'gap','Fatos Bytyqi','c'),a(1,780,1,'imp','Arben Zeqiri','c'),a(1,870,1,'wh','Vjosa Hasani','c'),a(1,900,0,'','Teuta Osmani','c'),a(1,1020,1,'bond','Yll Sadiku','c'),a(1,1110,0,'','Mirlinda Aliu','c'),a(1,1140,1,'vis','Sarah Meier','s','de',{ab:1}),
 a(2,630,1,'imp','Naim Ibrahimi','c'),a(2,720,0,'','Kaltrina Dervishi','c'),a(2,900,1,'gem','Rina Hyseni','c'),a(2,1050,0,'gap','Leon Mustafa','c'),
 a(3,660,1,'vis','Diellza Ahmeti','c'),a(3,810,0,'','Valon Kryeziu','c'),a(4,720,1,'wh','Arta Bajraktari','c'),a(4,960,0,'','Genta Rexhepi','c'),a(5,870,1,'imp','Hana Limani','c')];
 return{made:today(),reqs:l.map((r,i)=>({id:'s'+i,phone:'+383 44 000 '+String(101+i),...r})),off:[]}}
function load(){let d=null;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){d=mem}if(!d||!d.reqs||add(d.made,3)<today())save(d=seed());return d}
function save(d){mem=d;try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
const isOff=(d,date,dr)=>d.off.includes(date+'|'+dr);
const clash=(d,date,t,len,dr,skip)=>d.reqs.some(r=>r.id!=skip&&r.st!='d'&&r.dr==dr&&r.date==date&&t<r.t+DUR[r.tr]&&r.t<t+len);
// index of a doctor who is free, or -1. pref: '' = either
const doctor=(d,date,t,tr,pref,skip)=>[0,1].filter(i=>pref===''||pref==null||i==pref).find(i=>t+DUR[tr]<=CLOSE&&!sun(date)&&!isOff(d,date,i)&&!clash(d,date,t,DUR[tr],i,skip))??-1;
const slots=(date,tr,pref,part,skip)=>{const d=load(),o=[];for(let t=PART[part][0];t<PART[part][1];t+=STEP)if(t+DUR[tr]<=CLOSE)o.push({t,ok:doctor(d,date,t,tr,pref,skip)>=0});return o};
const put=r=>{const d=load(),dr=doctor(d,r.date,r.t,r.tr,r.pref);if(dr<0)return null;const n={...r,dr,id:'n'+Date.now(),st:r.st||'p',isnew:1};delete n.pref;d.reqs.unshift(n);save(d);return n};
const set=(id,x)=>{const d=load(),r=d.reqs.find(r=>r.id==id);Object.assign(r,x);save(d);return r};
// week strip: Monday to Saturday
function strip(el,wk,sel,names,can,pick,move,lab,badge){el.innerHTML='<button type="button" class="ar" data-w="-7" aria-label="'+lab[0]+'"><svg viewBox="0 0 12 20"><path d="M10 2 2 10l8 8"/></svg></button><div>'+[0,1,2,3,4,5].map(i=>{const s=add(wk,i),n=badge?badge(s):0;return'<button type="button" class="dy" data-d="'+s+'" aria-pressed="'+(s==sel)+'"'+(can(s)?'':' disabled')+'><span>'+names[i]+'</span><b>'+day(s).getDate()+'</b>'+(n?'<em>'+n+'</em>':'')+'</button>'}).join('')+'</div><button type="button" class="ar" data-w="7" aria-label="'+lab[1]+'"><svg viewBox="0 0 12 20"><path d="m2 2 8 8-8 8"/></svg></button>';
 el.querySelectorAll('.dy').forEach(b=>b.onclick=()=>pick(b.dataset.d));el.querySelectorAll('.ar').forEach(b=>b.onclick=()=>move(add(wk,+b.dataset.w)))}
return{KEY,OPEN,CLOSE,STEP,DUR,DR,iso,day,add,today,sun,work,week,hm,dmy,load,save,seed,isOff,doctor,slots,put,set,strip}})();
