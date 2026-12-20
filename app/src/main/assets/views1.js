const IC={home:'<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',visits:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',customers:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.7 0 4.5 1.8 4.5 4.5"/>',udhar:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',reports:'<path d="M5 20V10M12 20V4M19 20v-7"/>',search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const PAL=['#059669','#2563eb','#d97706','#7c3aed','#e11d48','#0891b2'];
const av=(n,s)=>{let h=0;for(const ch of n)h=(h*31+ch.charCodeAt(0))%PAL.length;return`<span class="av ${s||''}" style="background:${PAL[h]}">${esc((n.trim()[0]||'?').toUpperCase())}</span>`};
const EM={Cow:'🐄',Buffalo:'🐃',Goat:'🐐',Sheep:'🐑',Camel:'🐪',Horse:'🐴',Donkey:'🐴',Other:'🐾'};
const fdt=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const actn=v=>v.acts.map(a=>a=='Other'&&v.other?v.other:a).join(', ');
const emp=t=>`<div class="empty">${t}</div>`;
function vi(v,show){const c=cu(v.cid),b=bal(v);return`<div class="li" onclick="go('customers','${v.cid}')"><span class="ic">${EM[v.animal]||'🐾'}</span><div class="mid"><b>${show?esc(c.name):esc(v.animal)}</b><small>${fdt(v.date)} · ${esc(actn(v))}</small>${v.remarks?`<small class="rm">${esc(v.remarks)}</small>`:''}</div><div class="end"><b>${fm(v.charge)}</b><span class="pill ${b>0?'bad':'ok'}">${b>0?'Due '+fm(b):'Paid'}</span></div></div>`}
function pi(p){return`<div class="li" onclick="go('customers','${p.cid}')"><span class="ic">💵</span><div class="mid"><b>${esc(cu(p.cid).name)}</b><small>${fdt(p.date)} · ${esc(p.method)}${p.remarks?' · '+esc(p.remarks):''}</small></div><div class="end"><b class="gt">+${fm(p.amount)}</b></div></div>`}
const st=(i,c,l,v,m)=>`<div class="st" style="--c:${c}"><i>${i}</i><small>${l}</small><b${m?` data-n="${v}"`:''}>${m?fm(v):v}</b></div>`;
const dstr=()=>new Date().toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
function hero(){$('hd').className='stk';const V=D.visits,P=D.payments,rev=sum(V.map(v=>v.charge)),cash=sum(P.map(p=>p.amount)),out=rev-cash,pc=rev?Math.round(cash/rev*100):0,h=new Date().getHours(),gr=h<12?'Good morning':h<17?'Good afternoon':'Good evening';
return`<div class="top"><div class="who"><span class="av big">DM</span><div><small>${gr}</small><b>Dr. Mubashir</b></div></div><div class="dt">${dstr()}</div></div>
<div class="bal"><div class="ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9155" class="rb"/><circle cx="18" cy="18" r="15.9155" class="rf" style="stroke-dasharray:${pc} 100"/></svg><b>${pc}%</b><small>collected</small></div><div class="bx"><small>Total Outstanding (Udhar)</small><b data-n="${out}">${fm(out)}</b><div class="mini"><span>Billed<b>${fm(rev)}</b></span><span>Received<b>${fm(cash)}</b></span></div></div></div>`}
const small=t=>{$('hd').className='';return`<div class="top"><div class="who"><span class="av big">DM</span><div><small>VetCare Manager</small><b>${t}</b></div></div><div class="dt">${dstr()}</div></div>`};
function srh(){if(!S.q)return'';const q=S.q.toLowerCase(),cc=D.customers.filter(c=>(c.name+c.mobile+c.village).toLowerCase().includes(q)).slice(0,5),vv=D.visits.filter(v=>(v.remarks+v.animal+v.acts.join()+cu(v.cid).name).toLowerCase().includes(q)).slice(0,5),pp=D.payments.filter(p=>(cu(p.cid).name+p.method+p.remarks).toLowerCase().includes(q)).slice(0,3);
return`<div class="cd"><h3>Search results</h3>${cc.map(c=>`<div class="li" onclick="go('customers','${c.id}')">${av(c.name)}<div class="mid"><b>${esc(c.name)}</b><small>${esc(c.mobile)} · ${esc(c.village)}</small></div></div>`).join('')}${vv.map(v=>vi(v,1)).join('')}${pp.map(pi).join('')}${!cc.length&&!vv.length&&!pp.length?emp('No match found'):''}</div>`}
function sr2(){$('srr').innerHTML=srh()}
const nd=(t,e)=>`<div class="nd"><span>${e||'📊'}</span><b>No data yet</b><small>${t}</small></div>`;
let CT='7',CD=[],CG={x:[],y:[]};
function sm(P){if(P.length<2)P=[P[0],[P[0][0]+.1,P[0][1]]];let d='M'+P[0][0].toFixed(1)+','+P[0][1].toFixed(1);for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],e=P[i+2]||c;d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`}return d}
function anim(){setTimeout(()=>{document.querySelectorAll('[data-d]').forEach(e=>e.style.strokeDasharray=e.dataset.d);document.querySelectorAll('[data-h]').forEach(e=>e.style.height=e.dataset.h+'px');document.querySelectorAll('[data-w]').forEach(e=>e.style.width=e.dataset.w+'%');document.querySelectorAll('.ln').forEach(e=>e.style.strokeDashoffset=0);document.querySelectorAll('.ar').forEach(e=>e.style.opacity=1)},80)}
function donut(){const rev=sum(D.visits.map(v=>v.charge)),cash=sum(D.payments.map(p=>p.amount)),out=rev-cash;if(!rev)return nd('Add a visit to see billing split');
const pr=Math.round(cash/rev*1000)/10,po=Math.round((100-pr)*10)/10;
return`<div class="dn-wrap"><div class="dnut"><svg viewBox="0 0 36 36"><circle class="tk" cx="18" cy="18" r="15.9155"/><circle class="sg1" cx="18" cy="18" r="15.9155" data-d="${pr} 100"/><circle class="sg2" cx="18" cy="18" r="15.9155" style="stroke-dashoffset:-${pr}" data-d="${po} 100"/></svg><div class="ct"><b>${Math.round(pr)}%</b><small>collected</small></div></div>
<div class="lg3"><div><i style="background:#f59e0b"></i><span>Billed</span><b>${fm(rev)}</b></div><div><i style="background:#10b981"></i><span>Received</span><b>${fm(cash)}</b><small>${pr}%</small></div><div><i style="background:#f43f5e"></i><span>Outstanding</span><b>${fm(out)}</b><small>${po}%</small></div></div></div>`}
function incData(){const P=D.payments,V=D.visits,o=[],f=d=>({d,b:sum(V.filter(v=>v.date==d).map(v=>v.charge)),c:sum(P.filter(p=>p.date==d).map(p=>p.amount))});
if(CT=='7'){for(let i=6;i>=0;i--){const d=ago(i);o.push({...f(d),l:new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short'})})}}
else{const n=new Date(),m=ld(n).slice(0,7);for(let i=1;i<=n.getDate();i++){const d=m+'-'+p2(i);o.push({...f(d),l:''+i})}}return o}
function incCard(){CD=incData();const tg=`<div class="tg"><button class="${CT=='7'?'on':''}" onclick="setCT('7')">7 Days</button><button class="${CT=='m'?'on':''}" onclick="setCT('m')">This Month</button></div>`;
if(!CD.some(x=>x.b||x.c))return tg+nd('No income in this period');
const W=320,H=150,ty=14,base=H-24,n=CD.length,mx=Math.max(1,...CD.map(x=>Math.max(x.b,x.c))),X=i=>n<2?W/2:16+(W-32)*i/(n-1),Y=v=>base-(base-ty)*v/mx;
const pc=CD.map((x,i)=>[X(i),Y(x.c)]),pb=CD.map((x,i)=>[X(i),Y(x.b)]);CG={x:pc.map(p=>p[0]),y:pc.map(p=>p[1])};
const grid=[0,1,2].map(i=>{const y=ty+(base-ty)*i/2;return`<line class="gl" x1="0" x2="${W}" y1="${y}" y2="${y}"/>`}).join('');
const lab=CD.map((x,i)=>(CT=='7'||i%5==0||i==n-1)?`<text x="${X(i)}" y="${H-6}">${x.l}</text>`:'').join('');
const w=n<2?W:(W-32)/(n-1),hit=CD.map((x,i)=>`<rect x="${X(i)-w/2}" y="0" width="${w}" height="${H}" fill="transparent" onclick="tip(${i})"/>`).join('');
const l=n-1;
return tg+`<svg class="ch" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10b981" stop-opacity=".45"/><stop offset="1" stop-color="#10b981" stop-opacity="0"/></linearGradient></defs>${grid}
<path class="ar" d="${sm(pc)}L${X(l)},${base}L${X(0)},${base}Z" fill="url(#ga)"/><path class="ar" d="${sm(pb)}" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path class="ln" pathLength="1" d="${sm(pc)}" fill="none" stroke="#059669" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>${lab}
<line id="mkl" x1="${CG.x[l]}" x2="${CG.x[l]}" y1="${ty}" y2="${base}" stroke="#059669" stroke-dasharray="3 3" opacity=".5"/><circle id="mk" cx="${CG.x[l]}" cy="${CG.y[l]}" r="5.5" fill="#fff" stroke="#059669" stroke-width="3"/>${hit}</svg>
<div class="tp" id="tp">${tipHtml(l)}</div><div class="lgd2"><span><i style="background:#10b981"></i>Collected</span><span><i style="background:#f59e0b"></i>Billed</span><small>Tap a point</small></div>`}
const tipHtml=i=>{const x=CD[i];return`<span>${fdt(x.d)}</span><span>Billed <b>${fm(x.b)}</b></span><span>Collected <b class="gt">${fm(x.c)}</b></span>`};
function tip(i){if(!CD[i]||!$('mk'))return;$('mk').setAttribute('cx',CG.x[i]);$('mk').setAttribute('cy',CG.y[i]);$('mkl').setAttribute('x1',CG.x[i]);$('mkl').setAttribute('x2',CG.x[i]);$('tp').innerHTML=tipHtml(i)}
function setCT(v){CT=v;$('inc').innerHTML=incCard();anim()}
function wk7(){const a=[];for(let i=6;i>=0;i--){const d=ago(i);a.push({l:new Date(d+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short'}),n:D.visits.filter(v=>v.date==d).length,t:i==0})}return a}
function wkHtml(a){if(!D.visits.length)return nd('Visits will appear here');const mx=Math.max(1,...a.map(x=>x.n));return`<div class="wk">${a.map(x=>`<div><b>${x.n}</b><i class="${x.t?'td':''}" data-h="${Math.max(5,x.n/mx*84)}"></i><small>${x.l}</small></div>`).join('')}</div>`}
function top5(){if(!D.visits.length)return nd('Udhar balances will appear here','💸');const L=D.customers.map(c=>({c,o:cs(c.id).o})).filter(x=>x.o>0).sort((a,b)=>b.o-a.o).slice(0,5);
if(!L.length)return`<div class="nd"><span>🎉</span><b>No pending Udhar</b><small>All customers are clear</small></div>`;
return L.map((x,i)=>`<div class="t5" onclick="go('customers','${x.c.id}')"><div class="rk">${i+1}</div><div class="mid"><div class="tr"><b>${esc(x.c.name)}</b><b class="red">${fm(x.o)}</b></div><div class="hb r"><u><i data-w="${x.o/L[0].o*100}"></i></u></div></div></div>`).join('')}
function home(){anim();const t=today(),m=t.slice(0,7),V=D.visits,P=D.payments,rev=sum(V.map(v=>v.charge)),cash=sum(P.map(p=>p.amount)),mv=V.filter(v=>v.date.startsWith(m)),mp=P.filter(p=>p.date.startsWith(m));
const rem=D.reminders.filter(x=>!x.done).sort((a,b)=>a.date<b.date?-1:1).slice(0,5),wk=wk7(),wt=sum(wk.map(x=>x.n));
return`<div class="sb">${ico('search')}<input id="gs" placeholder="Search customers, visits, payments…" value="${esc(S.q)}" oninput="S.q=this.value;sr2()"></div><div id="srr">${srh()}</div>
<div class="qa"><button onclick="S.pre=null;S.nv=true;go('visits')"><i>➕</i>New Visit</button><button onclick="go('udhar')"><i>💸</i>Udhar</button><button onclick="go('customers')"><i>👥</i>Customers</button><button onclick="go('reports')"><i>📊</i>Reports</button></div>
<div class="g2">${st('📋','#2563eb','Total Visits',V.length)}${st('👥','#7c3aed','Unique Customers',D.customers.length)}${st('📅','#0891b2',"Today's Visits",V.filter(v=>v.date==t).length)}${st('💵','#059669',"Today's Cash",sum(P.filter(p=>p.date==t).map(p=>p.amount)),1)}${st('💰','#d97706','Total Revenue',rev,1)}${st('✅','#059669','Cash Received',cash,1)}${st('⏳','#e11d48','Outstanding (Udhar)',rev-cash,1)}${st('📈','#2563eb','Month Revenue',sum(mv.map(v=>v.charge)),1)}${st('🏦','#059669','Month Cash',sum(mp.map(p=>p.amount)),1)}${st('🧾','#e11d48','Month Outstanding',sum(mv.map(bal)),1)}</div>
<div class="cd"><h3>Collection Overview</h3>${donut()}</div>
<div class="cd"><h3>Income Trend</h3><div id="inc">${incCard()}</div></div>
<div class="cd"><h3>Weekly Visits<span class="lgd">${wt} in last 7 days</span></h3>${wkHtml(wk)}</div>
<div class="cd"><h3>Top 5 Customers · Udhar</h3>${top5()}</div>
<div class="cd"><h3>⏰ Follow-up Reminders</h3>${rem.map(x=>`<div class="li"><span class="ic">⏰</span><div class="mid"><b>${esc(cu(x.cid).name)}</b><small>${fdt(x.date)} · ${esc(x.text)}</small>${x.date<t?'<span class="pill bad">Overdue</span>':''}</div><button class="btn2 sm" onclick="doneR('${x.id}')">Done</button></div>`).join('')||emp('No pending reminders')}</div><div class="spc"></div>`}
