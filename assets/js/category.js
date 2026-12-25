/* Draws one category page from window.CAT (see data/<category>.js) */
{
const D=window.CAT, I=D.inst, Y=D.years, yN=Y[Y.length-1], accent=D.color;
const R=D.rows.map(r=>({i:I[r[0]],y:r[1],rank:r[2],TLR:r[3],RPC:r[4],GO:r[5],OI:r[6],PR:r[7],Score:r[8],s:r[9]}));
R.forEach(r=>r.i.st=r.s); /* latest state of each institution in this list */
let star=[],hasR=false,near=null;
const pick=()=>{star=R.filter(r=>isR(r.i));hasR=star.length>0;R.forEach(r=>r.k=r.s===SEL.sid)},open=i=>'explorer.html#'+D.slug+'-'+i.id;

/* sentences about the chosen state and institution */
function words(){pick();const S=esc(SEL.state),ic=SEL.icon,N=D.N,all=R.filter(r=>r.k),L=R.filter(r=>r.y===yN),K=L.filter(r=>r.k),yP=Y[Y.length-2],me=SEL.inst,A=star[0],Z=star[star.length-1],cur=star.find(r=>r.y===yN),q=[...PS,'Score'],nm=r=>esc(r.i.name);
  put('kpi-n',String(K.length));put('kpi-nl',`${ic} ${S} ${K.length===1?'institution':'institutions'} in ${yN}`);put('kpi-b',K.length?'#'+K[0].rank:'–');put('kpi-bl',K.length?`best ${S} rank: ${nm(K[0])}`:`no ${S} rank in ${yN}`);
  put('state',S);put('stlab',ic+' '+S);
  const others=me?me.cats.map(c=>IDX.cats[c]).filter(c=>c[0]!==D.slug):[];
  put('norc',!me?'Choose your institution below to follow it on this page.':hasR?'':`${esc(me.name)} is not in this list. It is ranked in: ${join(others.map(c=>`<a href="${c[0]}.html" style="color:#ffd95a">${c[2]} ${esc(c[1])}</a>`))}.`);
  put('st-none',K.length?'':`${ic} ${S} has no institution in the ${yN} list.`+(all.length?` Its last entry was in ${all[all.length-1].y}: ${nm(all[all.length-1])}, rank ${all[all.length-1].rank}.`:' It has never appeared here.'));
  {const more=D.states.filter(s=>s[1]>K.length).length;put('st-place',K.length?`${ic} ${S} has ${pl(K.length,'place')}; ${more?`${pl(more,'state')} ${more===1?'has':'have'} more`:'no state has more'}.`:`${ic} ${S} has no institution in the ${yN} list.`)}
  vis('kmat',all.length&&D.scored);vis('mine',hasR);
  if(all.length){const b=all.reduce((m,r)=>r.rank<m.rank?r:m),cnt={};all.forEach(r=>(cnt[r.i.id]=cnt[r.i.id]||new Set).add(r.y));const n=Object.keys(cnt).length,ev=Object.values(cnt).filter(s=>s.size===Y.length).length;
    put('km-best',`Best ${S} rank so far: ${nm(b)}, rank ${b.rank} in ${b.y}.`);put('km-n',`${n} different ${S} ${n===1?'institution has':'institutions have'} appeared; ${ev?ev:'none'} in every year.`);put('km-note',n>22?`${me&&hasR?'Your institution and those':'The 22'} with the best ranks are shown.`:'');
    let m=null;if(yP)K.forEach(r=>{const p=R.find(x=>x.y===yP&&x.i===r.i);if(p&&(!m||p.rank-r.rank>m[0]))m=[p.rank-r.rank,r]});put('km-climb',m&&m[0]>0?`Biggest ${S} climb since ${yP}: ${nm(m[1])}, up ${pl(m[0],'place')}.`:'');
    put('km-me',hasR?`⭐ ${nm(Z)} is listed in ${star.length} of the ${Y.length} years.`:'')}
  near=null;
  if(D.scored){const T=K.filter(r=>r.rank<=N),tl=D.top.Score[Y.length-1];
    if(T.length){const v=mean(T.map(r=>r.Score)),g=v-tl;put('sc-st',`${ic} ${S}: ${pl(T.length)} in the top ${N}, ${T.length===1?'with a score of':'averaging'} ${f1(v)} in ${yN}, ${f1(Math.abs(g))} points ${g>0?'above':'below'} the group average.`)}else put('sc-st',`${ic} ${S} has no institution in the top ${N} of ${yN}.`);
    put('sc-me',hasR?(star.length>1?`⭐ ${nm(Z)} moved from ${f2(A.Score)} in ${A.y} to ${f2(Z.Score)} in ${Z.y}.`:`⭐ ${nm(Z)} scored ${f2(Z.Score)} in ${Z.y}, its only year in this list.`)+(cur?` In ${yN} it was ${f1(Math.abs(cur.Score-tl))} points ${cur.Score>tl?'above':'below'} the top ${N} average.`:` It is not in the ${yN} list.`):'');
    put('sf-me',hasR&&star.length>1?`⭐ The path of ${nm(Z)} runs from rank ${A.rank} in ${A.y} to rank ${Z.rank} in ${Z.y}.`:'');
    put('cl-me',cur?`⭐ In ${yN} ${nm(cur)} stands at TLR ${f1(cur.TLR)}, RPC ${f1(cur.RPC)} and GO ${f1(cur.GO)}; the list averages are ${['TLR','RPC','GO'].map(p=>f1(mean(L.map(r=>r[p])))).join(', ').replace(/, ([^,]*)$/,' and $1')}.`:'');
    const O=L.filter(r=>!r.k);vis('ker',K.length&&O.length);
    if(K.length&&O.length){near={};q.forEach(p=>near[p]={k:mean(K.map(r=>r[p])),o:mean(O.map(r=>r[p]))});const df=PS.map(p=>[near[p].k-near[p].o,p]).sort((a,b)=>b[0]-a[0]),hi=df[0],lo=df[4];
      put('kr-1',`${pl(K.length,S+' institution')} ${K.length===1?'scored':'averaged'} ${f1(near.Score.k)}, against ${f1(near.Score.o)} for the other ${O.length}.`);
      put('kr-2',(hi[0]>0?`Largest advantage: ${hi[1]} (${sg(hi[0])}).`:`${S} is not ahead on any parameter; it is closest on ${hi[1]} (${sg(hi[0])}).`)+(lo[0]<0?` Largest gap: ${lo[1]} (${sg(lo[0])}).`:' It is ahead on all five parameters.'));
      if(K.length>=5&&O.length>=5){const w=q.map(p=>mannWhitney(K.map(r=>r[p]),O.map(r=>r[p]))),a=bh(w.map(x=>x.p)),s=q.map((p,i)=>[p,w[i].d,a[i]]).filter(x=>x[2]<.05);put('kr-3','Mann–Whitney tests, p adjusted for six comparisons: '+(s.length?join(s.map(x=>`${x[0]} (Cliff’s δ = ${sg(x[1],2)}, p ${fp(x[2])})`))+` ${s.length===1?'differs':'differ'} significantly`+(s.length<6?'; the other gaps could be chance.':'.'):'none of the gaps is significant.'))}
      else put('kr-3',`A test needs at least five institutions on each side, so these are descriptions only.`)}
    const pv=star.find(r=>r.y===yP);put('mv-me',cur&&pv?`⭐ ${nm(cur)} ${cur.Score>=pv.Score?'gained':'lost'} ${f1(Math.abs(cur.Score-pv.Score))} points and ${cur.rank===pv.rank?`stayed at rank ${cur.rank}`:`${cur.rank<pv.rank?'rose':'fell'} from rank ${pv.rank} to ${cur.rank}`}.`:'');
  }
  if(hasR){const best=star.reduce((m,r)=>r.rank<m.rank?r:m);let t=[['#'+Z.rank,`rank in ${Z.y}`],['#'+best.rank,`best rank (${best.y})`],[star.length+' of '+Y.length,'years in this list']],p=`Your institution in the ${esc(D.name)} list.`;
    if(D.scored){t.splice(1,0,[f2(Z.Score),`score in ${Z.y}`]);const w=D.w[Y.indexOf(Z.y)],b=star.find(r=>String(D.w[Y.indexOf(r.y)])===String(w));if(b&&b!==Z){const c=PS.map((x,i)=>w[i]*(Z[x]-b[x]));t=t.concat(c.map((v,i)=>[sg(v),`score points from ${PS[i]}`]));p=`From ${b.y} to ${Z.y}, with the same weights, its score changed by ${sg(Z.Score-b.Score,2)} points. The tiles show how much each parameter contributed.`}}
    put('me-name',nm(Z));put('me-text',p);put('me-tiles',t.map(x=>`<div class="tile"><b>${x[0]}</b><span>${x[1]}</span></div>`).join(''));put('me-link',`<a class="btn rc" href="${open(Z.i)}">⭐ Open the full history</a>`)}
}
const mix=(h,a)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*a*(a===1?.62:1)+255*(1-a)).toString(16).padStart(2,'0')).join('');
drawPicker();words();onSel.push(words);
if(D.scored){
/* 1 score trend */
lazy('c-score',el=>{const t=[
  {x:Y,y:D.best,name:'Rank 1',line:{color:'#c9bfe0',width:2,dash:'dot'},marker:{size:7}},
  {x:Y,y:D.top.Score,name:`Top ${D.N} average`,line:{color:'#3a2b66',width:4},marker:{size:10,line:{color:'#fff',width:2}}},
  {x:Y,y:D.cut,name:`Score at rank ${D.N}`,line:{color:'#8a80a8',width:2,dash:'dash'},marker:{size:7}}];
  const sm=Y.map(y=>R.filter(r=>r.y===y&&r.k&&r.rank<=D.N).map(r=>r.Score));if(sm.some(a=>a.length))t.push({x:Y,y:sm.map(mean),customdata:sm.map(a=>a.length),name:stLab()+' average',connectgaps:false,line:{color:C.st,width:3},marker:{symbol:'diamond',size:12,line:{color:'#fff',width:2}},hovertemplate:'%{y:.1f} (%{customdata} in top '+D.N+')'});
  if(hasR)t.push({x:star.map(r=>r.y),y:star.map(r=>r.Score),name:'⭐ '+myName(),line:{color:C.rcss,width:3},marker:{symbol:'star',size:19,color:C.gold,line:{color:C.rcss,width:2}}});
  t.forEach(s=>{s.mode='lines+markers';s.type='scatter';s.hovertemplate=s.hovertemplate||'%{y:.1f}'});
  Plotly.react(el,t,lay({hovermode:'x unified',xaxis:yaxYears(Y),yaxis:{title:{text:'NIRF score (0–100)'}}}),CFG)},true);
/* 2 parameters */
lazy('c-param',el=>Plotly.react(el,PS.map(p=>({x:Y,y:D.top[p],name:p,mode:'lines+markers',line:{color:PCOL[p],width:3},marker:{size:9,line:{color:'#fff',width:1.5}},hovertemplate:'%{y:.1f}'})),lay({hovermode:'x unified',margin:{l:56,r:56,t:16,b:46},xaxis:yaxYears(Y),yaxis:{title:{text:`Top ${D.N} average`},rangemode:'tozero'},annotations:PS.map(p=>({x:yN,y:D.top[p][Y.length-1],text:p,xanchor:'left',xshift:9,showarrow:false,font:{size:13,color:C.ink}}))}),CFG));
/* 3 forest plot of within-institution slopes */
lazy('c-forest',el=>{const q=['Score','PR','OI','GO','RPC','TLR'],t=q.map(p=>D.tests[p].fe);
  Plotly.react(el,[{type:'scatter',mode:'markers',x:t.map(f=>f.b),y:q,error_x:{type:'data',symmetric:false,array:t.map(f=>f.hi-f.b),arrayminus:t.map(f=>f.b-f.lo),thickness:3,width:7,color:'#8a80a8'},marker:{size:16,color:q.map(p=>PCOL[p]),symbol:t.map(f=>f.q<.05?'circle':'circle-open'),line:{width:2,color:q.map(p=>PCOL[p])}},customdata:t.map(f=>[f.lo,f.hi,f.q<.001?'< 0.001':f.q.toFixed(3),f.G]),hovertemplate:'<b>%{y}</b>: %{x:.2f} points a year<br>95% CI %{customdata[0]:.2f} to %{customdata[1]:.2f}<br>adjusted p %{customdata[2]}, %{customdata[3]} institutions<extra></extra>'}],
  lay({showlegend:false,xaxis:{title:{text:'Points a year, same institution'},zeroline:true,zerolinewidth:2},yaxis:{ticksuffix:'  '}}),CFG)});
/* 4 3D landscape: mean of each rank band per year */
const step=D.N>=100?5:D.N>=40?4:D.N>=25?3:1, bands=[];for(let a=1;a<=D.N;a+=step)bands.push([a,Math.min(D.N,a+step-1)]);
function surf(p){const z=bands.map(b=>Y.map(y=>mean(R.filter(r=>r.y===y&&r.rank>=b[0]&&r.rank<=b[1]).map(r=>r[p])))),mid=bands.map(b=>(b[0]+b[1])/2);
  const t=[{type:'surface',x:Y,y:mid,z,colorscale:[[0,'#3b1b8f'],[.25,'#257de0'],[.5,'#00b894'],[.75,'#ffc928'],[1,'#f4502a']],opacity:.93,showscale:!NAR,colorbar:{title:{text:p==='Score'?'Score':p},thickness:14,len:.6},contours:{z:{show:true,usecolormap:true,project:{z:true}}},hovertemplate:'%{x}, rank about %{y}<br>'+p+' %{z:.1f}<extra></extra>',showlegend:false}];
  const k=R.filter(r=>r.k&&!isR(r.i)&&r.rank<=D.N);
  if(k.length)t.push({type:'scatter3d',mode:'markers',name:stLab(),x:k.map(r=>r.y),y:k.map(r=>r.rank),z:k.map(r=>r[p]+.8),text:k.map(r=>esc(r.i.name)),marker:{symbol:'diamond',size:4.5,color:C.st,line:{color:'#fff',width:1}},hovertemplate:SEL.icon+' %{text}<br>%{x}, rank %{y}<br>'+p+' %{z:.1f}<extra></extra>'});
  if(hasR){t.push({type:'scatter3d',mode:'lines+text',name:'⭐ '+myName(),x:star.map(r=>r.y),y:star.map(r=>r.rank),z:star.map(r=>r[p]+1.5),text:star.map(()=>'★'),textfont:{size:27,color:C.rcss},textposition:'middle center',line:{color:C.rcss,width:7},hovertemplate:'⭐ '+myName(50)+'<br>%{x}, rank %{y}<extra></extra>'})}
  return t}
lazy('c-surf',el=>{const d=p=>Plotly.react(el,surf(p),lay({margin:{l:0,r:0,t:10,b:0},scene:scene({title:{text:'Year'},tickvals:Y},{title:{text:'Rank'},autorange:'reversed'},p==='Score'?'Score':p,{aspectratio:{x:1.25,y:1.25,z:.75}}),uirevision:1}),CFG);d($('s-surf').value);$('s-surf').onchange=e=>d(e.target.value)},true);
/* 5 3D scatter of institutions */
function cloud(y,ax){const A=R.filter(r=>r.y===y),g=[['Other institutions',A.filter(r=>!r.k),C.other,'circle',.62],[stLab(),A.filter(r=>r.k&&!isR(r.i)),C.st,'diamond',1]];
  const t=g.filter(x=>x[1].length).map(([n,a,c,s,o])=>({type:'scatter3d',mode:'markers',name:n,x:a.map(r=>r[ax[0]]),y:a.map(r=>r[ax[1]]),z:a.map(r=>r[ax[2]]),text:a.map(r=>`<b>${esc(cut(r.i.name,60))}</b><br>${esc(r.i.state)} · rank ${r.rank} · score ${f1(r.Score)}`),marker:{symbol:s,size:a.map(r=>Math.max(4,(r.Score-20)/5.5)),color:c,opacity:o,line:{color:'#fff',width:.6}},hovertemplate:'%{text}<br>'+ax.map((p,i)=>p+' %{'+'xyz'[i]+':.1f}').join(' · ')+'<extra></extra>'}));
  const s=A.find(r=>isR(r.i));if(s)t.push({type:'scatter3d',mode:'text',name:'⭐ '+myName(),x:[s[ax[0]]],y:[s[ax[1]]],z:[s[ax[2]]],text:['★ '+myName(NAR?14:24)],textfont:{size:20,color:C.rcss},hovertemplate:`⭐ ${myName(50)} · rank ${s.rank} · score ${f1(s.Score)}<extra></extra>`});
  return t}
lazy('c-cloud',el=>{const go=()=>{const ax=$('s-axes').value.split(','),y=+$('s-year').value,rg={range:[0,102]};Plotly.react(el,cloud(y,ax),lay({margin:{l:0,r:0,t:10,b:0},scene:scene({title:{text:ax[0]},...rg},{title:{text:ax[1]},...rg},{title:{text:ax[2]},...rg}),uirevision:1}),CFG)};go();$('s-axes').onchange=$('s-year').onchange=go},true);
/* 6 what separates the ranks */
lazy('c-share',el=>Plotly.react(el,[{type:'bar',orientation:'h',y:[...PS].reverse(),x:D.share.map(v=>v*100).reverse(),marker:{color:[...PS].reverse().map(p=>PCOL[p]),cornerradius:4},text:D.share.map(v=>(v*100).toFixed(0)+'%').reverse(),textposition:'outside',cliponaxis:false,customdata:[...PS].reverse().map((p,i)=>[PNAME[p],D.w[D.w.length-1][4-i]*100]),hovertemplate:'%{customdata[0]}<br>explains %{x:.0f}% of the score spread<br>official weight %{customdata[1]:.0f}%<extra></extra>'},{type:'scatter',mode:'markers',y:PS,x:D.w[D.w.length-1].map(v=>v*100),marker:{symbol:'line-ns',size:22,line:{color:C.ink,width:4}},name:'Official weight',hovertemplate:'official weight %{x:.0f}%<extra></extra>'}],lay({showlegend:false,margin:{l:56,r:50,t:16,b:46},xaxis:{title:{text:'Share of the spread in scores (black tick = official weight)'},ticksuffix:'%'},yaxis:{ticksuffix:'  '}}),CFG));
/* 7 chosen state against the rest */
lazy('c-ker',el=>{if(!near)return;const q=[...PS,'Score'];Plotly.react(el,[['o','Rest of India','#9a92b8'],['k',stLab(),C.st]].map(([k,n,c])=>({type:'bar',name:n,x:q,y:q.map(p=>near[p][k]),marker:{color:c,cornerradius:4},hovertemplate:n+' %{x}: %{y:.1f}<extra></extra>'})).concat(star.some(r=>r.y===yN)?[{type:'scatter',mode:'markers',name:'⭐ '+myName(),x:q,y:q.map(p=>star.find(r=>r.y===yN)[p]),marker:{symbol:'star',size:20,color:C.gold,line:{color:C.rcss,width:2}},hovertemplate:'⭐ '+myName(50)+' %{x}: %{y:.1f}<extra></extra>'}]:[]),lay({barmode:'group',bargap:.3,bargroupgap:.06,yaxis:{title:{text:`Average in ${yN}`}}}),CFG)},true);
/* 8 chosen state, year by year */
lazy('c-kmat',el=>{if(!R.some(r=>r.k))return;const m={};R.filter(r=>r.k).forEach(r=>(m[r.i.id]=m[r.i.id]||{i:r.i,v:{}}).v[r.y]=r);
  let L=Object.values(m).sort((a,b)=>isR(b.i)-isR(a.i)||Math.min(...Object.values(a.v).map(r=>r.rank))-Math.min(...Object.values(b.v).map(r=>r.rank))).slice(0,22).reverse();
  el.style.height=Math.max(230,L.length*33+110)+'px';
  const nm=L.map((o,i)=>(isR(o.i)?'<b>⭐ '+esc(cut(o.i.name,NAR?17:38))+'</b>':SEL.icon+' '+esc(cut(o.i.name,NAR?17:38)))+'\u200b'.repeat(i));
  Plotly.react(el,[{type:'heatmap',x:Y.map(String),y:nm,z:L.map(o=>Y.map(y=>o.v[y]?o.v[y].Score:null)),text:L.map(o=>Y.map(y=>o.v[y]?'#'+o.v[y].rank:'')),texttemplate:'%{text}',textfont:NAR?{size:9}:{},showscale:!NAR,colorscale:[[0,mix(C.st,.12)],[.5,mix(C.st,.55)],[1,mix(C.st,1)]],xgap:3,ygap:3,colorbar:{title:{text:'Score'},thickness:14},hovertemplate:'%{y}<br>%{x}: score %{z:.1f}, rank %{text}<extra></extra>',hoverongaps:false}],
  lay({margin:{l:20,r:10,t:34,b:10},xaxis:{side:'top',type:'category',showgrid:false},yaxis:{showgrid:false,tickfont:{size:13}},shapes:L.flatMap((o,i)=>isR(o.i)?[{type:'rect',xref:'paper',x0:0,x1:1,y0:i-.5,y1:i+.5,line:{color:C.gold,width:4}}]:[])}),CFG)},true);
/* 9 movers */
lazy('c-mov',el=>{const L=[...D.mov].sort((a,b)=>a[1]-b[1]),lo=Math.min(0,L[0][1]),hi=Math.max(0,L[L.length-1][1]),pad=(hi-lo)*.15,n=L.map((m,i)=>{const o=I[m[0]];return tag(o)+esc(cut(o.name,NAR?17:34))+'\u200b'.repeat(i)});el.style.height='520px';
  Plotly.react(el,[{type:'bar',orientation:'h',y:n,x:L.map(m=>m[1]),marker:{cornerradius:4,color:L.map(m=>isR(I[m[0]])?C.gold:inS(I[m[0]])?C.st:m[1]>0?'#9cc3ee':'#f3a6a3'),line:{width:L.map(m=>isR(I[m[0]])?3:0),color:C.rcss}},customdata:L.map(m=>[m[2],m[3]]),text:L.map(m=>sg(m[1])),textposition:'outside',cliponaxis:false,hovertemplate:'%{y}<br>%{x:+.1f} points<br>rank %{customdata[0]} to %{customdata[1]}<extra></extra>'}],lay({showlegend:false,margin:{l:20,r:46,t:10,b:46},xaxis:{range:[lo-(lo<0?pad:0),hi+pad],title:{text:`Score change, ${Y[Y.length-2]} to ${yN}`}},yaxis:{tickfont:{size:13}}}),CFG)},true);
}
/* states */
lazy('c-state',el=>{let L=D.states.slice(0,14);const me=D.states.find(s=>s[0]===SEL.state);if(me&&!L.includes(me))L=[...L.slice(0,13),me];L.reverse();el.style.height=(D.scored?520:Math.max(240,L.length*30+80))+'px';Plotly.react(el,[{type:'bar',orientation:'h',y:L.map(s=>(s[0]===SEL.state?'<b>'+stLab()+'</b>':esc(s[0]))),x:L.map(s=>s[1]),text:L.map(s=>s[1]),textposition:'outside',cliponaxis:false,marker:{cornerradius:4,color:L.map(s=>s[0]===SEL.state?C.st:'#b7acd3')},hovertemplate:'%{y}: %{x}<extra></extra>'}],lay({showlegend:false,margin:{l:20,r:40,t:10,b:46},xaxis:{...(L[L.length-1][1]<6?{dtick:1}:{}),title:{text:`Institutions in the ${yN} list`}}}),CFG)},true);
/* rank lines for lists that carry ranks only */
lazy('c-rank',el=>{const m={};R.forEach(r=>(m[r.i.id]=m[r.i.id]||{i:r.i,a:[]}).a.push(r));const pal=['#257de0','#f47230','#00b894','#f2a600','#ee7fac','#008a17','#6a4ce2','#ec4647'];
  Plotly.react(el,Object.values(m).map((o,j)=>({x:o.a.map(r=>r.y),y:o.a.map(r=>r.rank),mode:'lines+markers+text',name:tag(o.i)+esc(cut(o.i.name,44)),text:o.a.map((r,i)=>i===o.a.length-1&&r.y===yN?'  '+esc(cut(o.i.name.replace('Indian Institute of Technology','IIT').replace('Indian Institute of Science','IISc'),NAR?13:26)):''),textposition:'middle right',cliponaxis:false,line:{color:isR(o.i)?C.rcss:inS(o.i)?C.st:pal[j%8],width:isR(o.i)?6:4,dash:j>7?'dot':'solid'},marker:isR(o.i)?{size:24,symbol:'star',color:C.gold,line:{color:C.rcss,width:2}}:{size:16,symbol:inS(o.i)?'diamond':'circle',line:{color:'#fff',width:2}},hovertemplate:'%{x}: rank %{y}'})),lay({showlegend:false,margin:{l:56,r:NAR?105:200,t:16,b:46},xaxis:yaxYears(Y),yaxis:{title:{text:'Rank'},autorange:'reversed',dtick:1}}),CFG)},true);
/* table */
{const box=$('t-board'),ys=$('t-year'),q=$('t-q'),kk=$('t-k');
 const draw=()=>{const y=+ys.value,s=q.value.trim().toLowerCase(),L=R.filter(r=>r.y===y&&(!kk.checked||r.k)&&(!s||(r.i.name+' '+r.i.city+' '+r.i.state).toLowerCase().includes(s))),cols=D.scored?[...PS,'Score']:[];
  box.innerHTML='<table><thead><tr><th class="n">Rank</th><th>Institution</th><th>City</th><th>State</th>'+cols.map(c=>`<th class="n">${c}</th>`).join('')+'</tr></thead><tbody>'+(L.map(r=>`<tr class="${isR(r.i)?'r':r.k?'k':''}"><td class="n">${r.rank}</td><td><a href="${open(r.i)}">${esc(r.i.name)}</a>${badge(r.i,r.k)}</td><td>${esc(r.i.city||'–')}</td><td>${esc(r.i.state||'–')}</td>${cols.map(c=>`<td class="n">${f2(r[c])}</td>`).join('')}</tr>`).join('')||'<tr><td colspan="10">No institution matches this search.</td></tr>')+'</tbody></table>';$('t-n').textContent=L.length+' shown'};
 [ys,q,kk].forEach(e=>e.addEventListener('input',draw));onSel.push(draw);draw()}
}
