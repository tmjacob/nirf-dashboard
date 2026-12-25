/* Institution explorer, from window.ALL (data/all.js) */
{
const A=window.ALL, cats=A.cats, col=['#c2003a','#257de0','#00a888'];
const by={};A.rows.forEach(r=>{const k=r[0]+'-'+r[1];if(by[k])by[k].st=r[10];(by[k]=by[k]||{c:cats[r[0]],ci:r[0],i:A.inst[r[1]],id:r[1],st:r[10],a:[]}).a.push({y:r[2],rank:r[3],TLR:r[4],RPC:r[5],GO:r[6],OI:r[7],PR:r[8],Score:r[9]})});
const list=Object.values(by);list.forEach(o=>{o.a.sort((a,b)=>a.y-b.y);o.scored=o.a[0].Score!=null;Object.defineProperty(o,'k',{get(){return o.st===SEL.sid}});o.t=(o.i.name+' '+o.i.alt+' '+o.i.city+' '+o.i.state+' '+o.c.name).toLowerCase()});
const label=o=>tag({id:o.id,st:o.st})+o.i.name, find=(slug,id)=>list.find(o=>o.c.slug===slug&&o.id===id);
let sel=[], act=-1; const inp=$('x-q'), box=$('x-opts'), cs=$('x-cat'), kk=$('x-k');
const matches=()=>{const w=inp.value.toLowerCase().split(/\s+/).filter(Boolean),c=cs.value;return list.filter(o=>(!c||o.c.slug===c)&&(!kk.checked||o.k)&&w.every(t=>o.t.includes(t))).sort((a,b)=>(isR(b.i)-isR(a.i))||b.a.length-a.a.length||a.a[a.a.length-1].rank-b.a[b.a.length-1].rank).slice(0,40)};
let M=[];
function show(){M=matches();act=-1;box.hidden=false;box.innerHTML=M.map((o,i)=>`<button type="button" role="option" data-i="${i}">${esc(label(o))}<small>${o.c.icon} ${esc(o.c.name)} · ${esc(o.i.city||'')}${o.i.state?', '+esc(o.i.state):''} · ${o.a.length} year${o.a.length>1?'s':''}, latest rank ${o.a[o.a.length-1].rank} (${o.a[o.a.length-1].y})</small></button>`).join('')||'<button type="button" disabled>No match. Try a shorter part of the name.</button>'}
inp.addEventListener('focus',show);inp.addEventListener('input',show);cs.addEventListener('input',show);kk.addEventListener('input',show);
inp.addEventListener('keydown',e=>{const b=[...box.querySelectorAll('button[data-i]')];if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!b.length)return;act=(act+(e.key==='ArrowDown'?1:-1)+b.length)%b.length;b.forEach((x,i)=>x.classList.toggle('on',i===act));b[act].scrollIntoView({block:'nearest'})}else if(e.key==='Enter'){e.preventDefault();if(M.length)pick(M[Math.max(0,act)])}else if(e.key==='Escape')box.hidden=true});
box.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)pick(M[+b.dataset.i])});
document.addEventListener('click',e=>{if(!e.target.closest('.combo')&&e.target!==cs&&e.target!==kk&&!e.target.closest('label'))box.hidden=true});
function pick(o){box.hidden=true;inp.value='';if(sel.includes(o))return;if($('x-add').checked&&sel.length<3)sel.push(o);else sel=[o];setHash();draw()}
function setHash(){try{history.replaceState(null,'','#'+sel[0].c.slug+'-'+sel[0].id)}catch(e){}}
$('x-chips').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&sel.length>1){sel.splice(+b.dataset.i,1);setHash();draw()}});
$('x-p').addEventListener('input',()=>line());
const wt=(o,y)=>o.c.w&&o.c.w[y];
function line(){const p=$('x-p').value,r=p==='rank',T=sel.filter(o=>r||o.scored).map(o=>({x:o.a.map(a=>a.y),y:o.a.map(a=>a[p]),customdata:o.a.map(a=>a.rank),name:label(o)+(new Set(sel.map(s=>s.c)).size>1?' ('+o.c.name+')':''),mode:NAR?'lines+markers':'lines+markers+text',text:o.a.map(a=>r?'#'+a.rank:f1(a[p])),textposition:'top center',line:{color:col[sel.indexOf(o)],width:4},marker:isR(o.i)?{symbol:'star',size:20,color:C.gold,line:{color:C.rcss,width:2}}:{symbol:o.k?'diamond':'circle',size:13,line:{color:'#fff',width:2}},hovertemplate:'%{x}: %{y} (rank %{customdata})'}));
  const o=sel[0];if(!r&&o.scored)T.push({x:o.c.years,y:o.c.avg[p],name:`Average of the ${o.c.name} list`,mode:'lines',line:{color:'#a79dc4',width:2,dash:'dash'},hovertemplate:'%{y:.1f}'});
  const ys=[...new Set(sel.flatMap(o=>o.a.map(a=>a.y)))].sort();Plotly.react('x-line',T,lay({showlegend:true,hovermode:'closest',legend:{orientation:'h',y:-.16,yanchor:'top',x:0},margin:{l:56,r:24,t:24,b:90},xaxis:yaxYears(o.scored&&!r?o.c.years:ys),yaxis:{title:{text:r?'Rank':PNAME[p]||p},...(r?{autorange:'reversed'}:{})}}),CFG)}
function draw(){const o=sel[0],a=o.a,L=a[a.length-1],F=a[0];
  $('x-chips').innerHTML=sel.map((s,i)=>`<span class="chip" style="--c:${col[i]}">${esc(label(s))} · ${esc(s.c.name)}${sel.length>1?` <button type="button" data-i="${i}" aria-label="Remove ${esc(s.i.name)}">✕</button>`:''}</span>`).join('');
  $('x-head').innerHTML=`<h2>${esc(label(o))}</h2><p class="sub">${o.c.icon} ${esc(o.c.name)} list · ${esc([o.i.city,o.i.state].filter(Boolean).join(', '))}${badge(o.i,o.k)}</p>`;
  const best=a.reduce((m,r)=>r.rank<m.rank?r:m),tl=[[`#${L.rank}`,`rank in ${L.y}`],[`#${best.rank}`,`best rank (${best.y})`],[a.length,'years in the list']];if(o.scored){tl.splice(1,0,[f2(L.Score),`score in ${L.y}`]);if(a.length>1)tl.push([sg(L.Score-F.Score),`points since ${F.y}`])}
  $('x-tiles').innerHTML=tl.map(t=>`<div class="tile"><b>${t[0]}</b><span>${t[1]}</span></div>`).join('');
  if(!o.scored&&$('x-p').value!=='rank')$('x-p').value='rank';line();
  $('x-scored').hidden=!o.scored;
  const out=[];
  if(o.scored){
    Plotly.react('x-par',PS.map(p=>({x:a.map(r=>r.y),y:a.map(r=>r[p]),name:p,mode:'lines+markers',line:{color:PCOL[p],width:3},marker:{size:9},hovertemplate:'%{y:.1f}'})),lay({hovermode:'x unified',xaxis:yaxYears(a.map(r=>r.y)),yaxis:{title:{text:'Parameter score'},range:[-3,104]}}),CFG);
    Plotly.react('x-3d',sel.filter(s=>s.scored).map((s,i)=>({type:'scatter3d',mode:'lines+markers+text',name:cut(label(s),40),x:s.a.map(r=>r.TLR),y:s.a.map(r=>r.RPC),z:s.a.map(r=>r.GO),text:s.a.map(r=>(isR(s.i)?'★ ':'')+r.y),textfont:{size:14,color:col[sel.indexOf(s)]},textposition:'top center',line:{color:col[sel.indexOf(s)],width:7},marker:{size:s.a.map(r=>r.Score/11),color:isR(s.i)?C.gold:s.k?C.st:col[sel.indexOf(s)],symbol:s.k?'diamond':'circle',line:{color:'#fff',width:1}},hovertemplate:'TLR %{x:.1f} · RPC %{y:.1f} · GO %{z:.1f}<extra>%{text}</extra>'})),lay({margin:{l:0,r:0,t:10,b:0},scene:(()=>{const S=sel.filter(s=>s.scored).flatMap(s=>s.a),g=p=>{const v=S.map(r=>r[p]),l=Math.min(...v),h=Math.max(...v),d=Math.max(4,(h-l)*.18);return{title:{text:p},range:[l-d,h+d]}};return scene(g('TLR'),g('RPC'),g('GO'))})()}),CFG);
    let base=F;if(a.length>1&&String(wt(o,F.y))!==String(wt(o,L.y)))base=a.find(r=>String(wt(o,r.y))===String(wt(o,L.y)))||F;
    const w=wt(o,L.y),con=PS.map((p,i)=>w[i]*(L[p]-base[p]));
    $('x-con-t').textContent=a.length>1&&base.y!==L.y?`Where the change from ${base.y} to ${L.y} came from`:'Only one comparable year';
    Plotly.react('x-con',[{type:'waterfall',x:[String(base.y),...PS,String(L.y)],measure:['absolute',...PS.map(()=>'relative'),'total'],y:[base.Score,...con,L.Score],text:[f1(base.Score),...con.map(v=>sg(v)),f1(L.Score)],textposition:'outside',cliponaxis:false,increasing:{marker:{color:'#257de0'}},decreasing:{marker:{color:'#ec4647'}},totals:{marker:{color:'#5b2bbf'}},connector:{line:{color:'#b9a5ec'}},hovertemplate:'%{x}: %{text}<extra></extra>'}],lay({showlegend:false,xaxis:{type:'category'},yaxis:{title:{text:'Score'},range:[Math.max(0,Math.min(base.Score,L.Score,base.Score+con[0])-12),Math.max(base.Score,L.Score)+9]}}),CFG);
    const big=con.map((v,i)=>[v,PS[i]]).sort((x,y)=>y[0]-x[0]);
    if(a.length>=3){const m=kendall(a.map(r=>r.Score)),s=sen(a.map(r=>r.y),a.map(r=>r.Score));out.push(`The score ${m.p<.05?(m.tau>0?'rose':'fell')+' in a statistically clear trend':'shows no statistically clear trend'}: Mann–Kendall τ = ${m.tau.toFixed(2)}, p ${fp(m.p)}, typical change ${sg(s,2)} points a year (Sen slope).`+(m.n<5?` With ${m.n} years the test cannot reach p < 0.05, so read it as a description.`:''))}
    else out.push('Fewer than three years are listed, so no trend test is possible.');
    if(a.length>1&&base.y!==L.y)out.push(`From ${base.y} to ${L.y} the biggest push came from ${PNAME[big[0][1]]} (${sg(big[0][0])} score points)`+(big[4][0]<-.05?`; the biggest drag was ${PNAME[big[4][1]]} (${sg(big[4][0])}).`:'.'));
    const av=PS.map(p=>[L[p]-o.c.avg[p][o.c.years.indexOf(L.y)],p]).sort((x,y)=>y[0]-x[0]);out.push(`Against the ${L.y} list average, the strongest parameter is ${av[0][1]} (${sg(av[0][0])}) and the weakest is ${av[4][1]} (${sg(av[4][0])}).`);
    $('x-tab').innerHTML='<table><thead><tr><th>Year</th><th class="n">Rank</th>'+[...PS,'Score'].map(p=>`<th class="n">${p}</th>`).join('')+'</tr></thead><tbody>'+a.map(r=>`<tr><td>${r.y}</td><td class="n">${r.rank}</td>${[...PS,'Score'].map(p=>`<td class="n">${f2(r[p])}</td>`).join('')}</tr>`).join('')+(a.length>=3?'<tr><td colspan="2"><b>Trend, points a year (p)</b></td>'+[...PS,'Score'].map(p=>{const v=a.map(r=>r[p]),m=kendall(v);return `<td class="n ${m.p<.05?'sig':'ns'}">${sg(sen(a.map(r=>r.y),v),2)}<br>(${m.p<.001?'<0.001':m.p.toFixed(3)})</td>`}).join('')+'</tr>':'')+'</tbody></table>';
    simSet(o.c.slug,L)
  }else out.push('This list publishes ranks without scores in the dataset, so only the rank history can be shown.');
  $('x-find').innerHTML=out.map(s=>`<li>${esc(s)}</li>`).join('')}
/* score simulator */
const sc=$('m-cat');sc.innerHTML=cats.filter(c=>c.scored).map(c=>`<option value="${c.slug}">${c.icon} ${esc(c.name)}</option>`).join('');
$('m-sl').innerHTML=PS.map(p=>`<div class="sl" style="--c:${PCOL[p]}"><label for="m-${p}">${p} <span class="note" id="w-${p}"></span></label><input type="range" min="0" max="100" step="0.1" id="m-${p}"><input type="number" min="0" max="100" step="0.01" id="n-${p}" aria-label="${p} value"></div>`).join('');
let S0=null;
function simSet(slug,r){sc.value=slug;S0=r;PS.forEach(p=>{$('m-'+p).value=r[p];$('n-'+p).value=r[p]});sim()}
function sim(){const c=cats.find(c=>c.slug===sc.value),y=c.years[c.years.length-1],w=c.w[y],v=PS.map(p=>Math.min(100,Math.max(0,+$('n-'+p).value||0))),s=v.reduce((t,x,i)=>t+x*w[i],0),ci=cats.indexOf(c),others=A.rows.filter(r=>r[0]===ci&&r[2]===y).map(r=>r[9]);
  PS.forEach((p,i)=>$('w-'+p).textContent=`weight ${(w[i]*100).toFixed(0)}%`);const above=others.filter(x=>x>s+.005).length;
  $('m-score').textContent=s.toFixed(2);$('m-rank').textContent=above>=others.length?`below the ${y} list (lowest score ${Math.min(...others).toFixed(2)})`:`would stand at about rank ${above+1} among the ${others.length} ${c.name} scores of ${y}`}
PS.forEach(p=>{$('m-'+p).addEventListener('input',e=>{$('n-'+p).value=e.target.value;sim()});$('n-'+p).addEventListener('input',e=>{$('m-'+p).value=e.target.value;sim()})});sc.addEventListener('input',sim);$('m-reset').addEventListener('click',()=>S0&&simSet(sel[0].c.slug,S0));
function mineFirst(){const L=SEL.inst?list.filter(o=>isR(o.i)).sort((a,b)=>b.scored-a.scored||b.a.length-a.a.length):list.filter(o=>o.k).sort((a,b)=>b.scored-a.scored||a.a[a.a.length-1].rank-b.a[b.a.length-1].rank);return L[0]||list[0]}
onSel.push(()=>{put('stlab',stLab());sel=[mineFirst()];setHash();draw()});drawPicker();put('stlab',stLab());
function boot(){const m=location.hash.slice(1).match(/^([a-z-]+)-(\d+)$/),o=m&&find(m[1],+m[2]);if(o&&sel[0]!==o){sel=[o];draw()}else if(!sel.length){sel=[mineFirst()];draw()}}
addEventListener('hashchange',boot);boot();
}
