/* Shared helpers for every page of the NIRF dashboard */
const PCOL={TLR:'#257de0',RPC:'#f47230',GO:'#00b894',OI:'#f2a600',PR:'#ee7fac',Score:'#5b2bbf'};
const PNAME={TLR:'Teaching, Learning & Resources',RPC:'Research & Professional Practice',GO:'Graduation Outcomes',OI:'Outreach & Inclusivity',PR:'Perception',Score:'NIRF score'};
const PS=['TLR','RPC','GO','OI','PR'], C={st:'#008a17',rcss:'#c2003a',gold:'#ffc928',other:'#9a92b8',ink:'#241546',grid:'#eee6f7'};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const f1=v=>v==null?'–':v.toFixed(1), f2=v=>v==null?'–':v.toFixed(2), sg=(v,d=1)=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(d);
const fp=p=>p<0.001?'< 0.001':'= '+p.toFixed(3);
const cut=(s,n=38)=>s.length>n?s.slice(0,n-1)+'…':s;
const NAR=innerWidth<620; /* phone layout */
const CFG={responsive:true,displaylogo:false,scrollZoom:false,modeBarButtonsToRemove:['select2d','lasso2d','autoScale2d']};
function lay(o={}){const a={gridcolor:C.grid,zerolinecolor:'#cfc3e6',linecolor:'#cfc3e6',automargin:true};
  const L={font:{family:'Nunito, sans-serif',size:14,color:C.ink},paper_bgcolor:'rgba(0,0,0,0)',plot_bgcolor:'rgba(0,0,0,0)',margin:{l:56,r:24,t:16,b:46},hoverlabel:{font:{family:'Nunito, sans-serif',size:14}},legend:{orientation:'h',y:1.02,yanchor:'bottom',x:0},...o};
  L.xaxis={...a,...(o.xaxis||{})};L.yaxis={...a,...(o.yaxis||{})};return L}
function scene(x,y,z,o={}){const b={backgroundcolor:'#faf6ff',showbackground:true,gridcolor:'#d9cdf0',zerolinecolor:'#b9a5ec'},ax=t=>({...b,...(typeof t==='string'?{title:{text:t}}:t)});
  return {xaxis:ax(x),yaxis:ax(y),zaxis:ax(z),camera:{eye:NAR?{x:1.9,y:-2.1,z:1.15}:{x:1.5,y:-1.65,z:.95},center:{x:0,y:0,z:-.17}},...o}}
/* draw a chart only when it is about to be seen: keeps pages with several 3D scenes light */
const jobs=new Map(), io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const j=jobs.get(e.target);if(j){jobs.delete(e.target);io.unobserve(e.target);j()}}}),{rootMargin:'500px'}):null;
function lazy(id,fn,follows){const el=$(id);if(!el)return;if(follows)dyn.set(id,fn);const run=()=>{try{fn(el)}catch(err){console.error(id,err);el.textContent='This chart could not be drawn in your browser.'}};if(io){jobs.set(el,run);io.observe(el)}else run()}
/* ---------- the visitor's own state and institution ----------
   Kept in this browser and used on every page. DEFAULTS is what a first-time visitor sees. */
const DEFAULTS={state:'Kerala',inst:'C-11691'};
/* icon and colour of each state; change them here */
const [G,T,O,V,M]=['#008a17','#007c8a','#b8500a','#5f7000','#a21caf'];
const LOOK={'Andhra Pradesh':['🌶️',O],'Andaman and Nicobar Islands':['🏝️',T],'Arunachal Pradesh':['🌄',T],'Assam':['🦏',G],'Bihar':['📜',O],'Chandigarh':['🏙️',T],'Chhattisgarh':['🌳',G],'Delhi':['🏛️',M],'Goa':['🏖️',T],'Gujarat':['🦁',O],'Haryana':['🌾',V],'Himachal Pradesh':['🏔️',T],'Jammu and Kashmir':['❄️',T],'Jharkhand':['⛰️',V],'Karnataka':['🐘',O],'Kerala':['🌴',G],'Ladakh':['🏔️',T],'Madhya Pradesh':['🐅',O],'Maharashtra':['🏰',M],'Manipur':['🌷',M],'Meghalaya':['☁️',T],'Mizoram':['🎋',G],'Nagaland':['🪶',V],'Odisha':['🐢',G],'Pondicherry':['⛵',T],'Puducherry':['⛵',T],'Punjab':['🌻',V],'Rajasthan':['🐪',O],'Sikkim':['🌺',M],'Tamil Nadu':['🌅',O],'Telangana':['💎',T],'Tripura':['🎍',G],'Uttar Pradesh':['🦢',T],'Uttarakhand':['🏞️',G],'West Bengal':['🐯',O]};
const IDX=window.IDX, INST=IDX.inst.map((r,id)=>({id,key:r[0],name:r[1],city:r[2],states:r[3],cats:r[4]}));
const SEL={state:'',sid:-1,inst:null,icon:'📍',color:G};
const stateHas=(i,s)=>i.states.includes(IDX.states.indexOf(s));
function setSel(state,key){SEL.state=IDX.states.includes(state)?state:DEFAULTS.state;SEL.sid=IDX.states.indexOf(SEL.state);[SEL.icon,SEL.color]=LOOK[SEL.state]||['📍',G];
  SEL.inst=INST.find(i=>i.key===key&&stateHas(i,SEL.state))||null;C.st=SEL.color;document.documentElement.style.setProperty('--st',SEL.color)}
{let s=null;const q=new URLSearchParams(location.search);if(q.get('state'))s={state:q.get('state'),inst:q.get('inst')};
 if(!s)try{s=JSON.parse(localStorage.getItem('nirf-selection'))}catch(e){}
 s=s||DEFAULTS;setSel(s.state,s.inst)}
const isR=i=>!!SEL.inst&&i.id===SEL.inst.id, inS=i=>i.st===SEL.sid;
const tag=i=>isR(i)?'⭐ ':inS(i)?SEL.icon+' ':'';
const badge=(i,inState)=>isR(i)?' <span class="badge r">⭐ Selected</span>':inState?` <span class="badge k">${SEL.icon} ${esc(SEL.state)}</span>`:'';
const myName=(n=30)=>SEL.inst?esc(cut(SEL.inst.name,n)):'', stLab=()=>SEL.icon+' '+esc(SEL.state);
const pl=(n,s='institution')=>`${n} ${s}${n===1?'':'s'}`, join=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L[L.length-1];
const put=(id,h)=>document.querySelectorAll(`[data-d="${id}"]`).forEach(e=>e.innerHTML=h||'');
const vis=(id,on)=>document.querySelectorAll(`[data-show="${id}"]`).forEach(e=>e.hidden=!on);
/* pages register what must be rewritten and redrawn after a new choice */
const onSel=[], dyn=new Map();
function changed(){try{localStorage.setItem('nirf-selection',JSON.stringify({state:SEL.state,inst:SEL.inst?SEL.inst.key:''}))}catch(e){}
  if(location.search)try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}
  drawPicker();onSel.forEach(f=>f());dyn.forEach((fn,id)=>{const el=$(id);if(el&&!jobs.has(el)&&el.offsetParent){fn(el);if(el.data)Plotly.Plots.resize(el)}})}
function drawPicker(){const s=$('p-state'),n=$('p-inst');if(!s)return;
  if(!s.options.length)s.innerHTML=[...IDX.states].sort().map(x=>`<option value="${esc(x)}">${(LOOK[x]||['📍'])[0]} ${esc(x)}</option>`).join('');s.value=SEL.state;
  const L=INST.filter(i=>stateHas(i,SEL.state)).sort((a,b)=>a.name.localeCompare(b.name)),dup={};L.forEach(i=>dup[i.name]=(dup[i.name]||0)+1);
  const op=i=>`<option value="${esc(i.key)}">${esc(i.name)}${dup[i.name]>1?', '+esc(i.city):''}</option>`,here=window.CAT?IDX.cats.findIndex(c=>c[0]===CAT.slug):-1,a=L.filter(i=>i.cats.includes(here)),b=L.filter(i=>!i.cats.includes(here));
  n.innerHTML='<option value="">Choose an institution…</option>'+(here<0?L.map(op).join(''):(a.length?`<optgroup label="Ranked in the ${esc(CAT.name)} list">${a.map(op).join('')}</optgroup>`:'')+(b.length?`<optgroup label="Ranked in other lists only">${b.map(op).join('')}</optgroup>`:''));n.value=SEL.inst?SEL.inst.key:'';
  $('p-key').innerHTML=`<span class="badge k">${SEL.icon} ${esc(SEL.state)}: ${pl(L.length)}, shown as diamonds</span>`+(SEL.inst?`<span class="badge r">⭐ ${esc(SEL.inst.name)}: gold star, crimson line</span>`:'<span class="badge e">⭐ No institution chosen yet</span>')}
document.addEventListener('change',e=>{if(e.target.id==='p-state'){setSel(e.target.value,'');changed()}else if(e.target.id==='p-inst'){setSel(SEL.state,e.target.value);changed()}});
document.addEventListener('click',e=>{if(e.target.id==='p-reset'){setSel(DEFAULTS.state,DEFAULTS.inst);changed()}
  /* pages opened from a folder may not share storage, so pass the choice along in the link */
  const a=e.target.closest('a[href]');if(a&&location.protocol==='file:'){const h=a.getAttribute('href');if(/^[a-z-]+\.html/.test(h)&&!h.includes('?')){const [f,k]=h.split('#');a.setAttribute('href',f+'?'+new URLSearchParams({state:SEL.state,inst:SEL.inst?SEL.inst.key:''})+(k?'#'+k:''))}}},true);
const yaxYears=y=>({tickmode:'array',tickvals:y,ticktext:y.map(String)});
/* statistics for the explorer: exact Mann-Kendall (no ties) and Sen slope */
function kendall(y){const n=y.length;let S=0,ties=false;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const s=Math.sign(y[j]-y[i]);S+=s;if(!s)ties=true}
  const T=n*(n-1)/2;let p;
  if(!ties){let c=[1];for(let k=2;k<=n;k++){const m=Array(c.length+k-1).fill(0);c.forEach((v,i)=>{for(let j=0;j<k;j++)m[i+j]+=v});c=m}
    const tot=c.reduce((a,b)=>a+b,0),d=(T-Math.abs(S))/2;p=Math.min(1,2*c.slice(0,d+1).reduce((a,b)=>a+b,0)/tot)}
  else{const g={};y.forEach(v=>g[v]=(g[v]||0)+1);let v=n*(n-1)*(2*n+5);Object.values(g).forEach(t=>v-=t*(t-1)*(2*t+5));v/=18;p=v>0?erfc(Math.abs(S)/Math.sqrt(2*v)):1}
  return {tau:S/T,p,n}}
/* Mann-Whitney U (same rules as scipy: exact for small samples without ties, else normal with tie and continuity correction) */
function mannWhitney(a,b){const n=a.length,m=b.length,all=[...a.map(v=>[v,1]),...b.map(v=>[v,0])].sort((x,y)=>x[0]-y[0]);let R=0,tie=0;for(let i=0;i<all.length;){let j=i;while(j<all.length&&all[j][0]===all[i][0])j++;const r=(i+1+j)/2,t=j-i;tie+=t*t*t-t;for(let k=i;k<j;k++)if(all[k][1])R+=r;i=j}
  const U=R-n*(n+1)/2,hi=Math.max(U,n*m-U),N=n+m;let p;
  if(Math.min(n,m)<=8&&!tie){const s=Math.min(n,m),l=Math.max(n,m);/* number of ways to reach each U */let w=new Float64Array(s*l+1);w[0]=1;for(let i=1;i<=s;i++){for(let u=s*l;u>=l+i;u--)w[u]-=w[u-l-i];for(let u=i;u<=s*l;u++)w[u]+=w[u-i]}
    let tot=0,up=0;w.forEach((v,u)=>{tot+=v;if(u>=hi)up+=v});p=Math.min(1,2*up/tot)}
  else{const sd=Math.sqrt(n*m/12*(N+1-tie/(N*(N-1))));p=sd?Math.min(1,erfc(Math.max(0,hi-n*m/2-.5)/sd/Math.SQRT2)):1}
  return{p,d:2*U/(n*m)-1}}
function bh(p){const o=p.map((_,i)=>i).sort((a,b)=>p[b]-p[a]),q=[];let r=1;o.forEach((i,k)=>{r=Math.min(r,p[i]*p.length/(p.length-k));q[i]=r});return q}
function erfc(x){const t=1/(1+.3275911*x);return (((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x)}
function sen(x,y){const s=[];for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++)s.push((y[j]-y[i])/(x[j]-x[i]));s.sort((a,b)=>a-b);const m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2}
document.addEventListener('click',e=>{const d=document.querySelector('.bar details[open]');if(d&&!d.contains(e.target))d.open=false});
