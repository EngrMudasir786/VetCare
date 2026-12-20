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
const small=t=>{$('hd').className='';return`<div class="top"><div class="who"><span class="av big">DM</span><div><small>VetCare Manager</small><b>${t}</b></div></div><div class="dt">${dstr()}</div></div>`};
function srh(){if(!S.q)return'';const q=S.q.toLowerCase(),cc=D.customers.filter(c=>(c.name+c.mobile+c.village).toLowerCase().includes(q)).slice(0,5),vv=D.visits.filter(v=>(v.remarks+v.animal+v.acts.join()+cu(v.cid).name).toLowerCase().includes(q)).slice(0,5),pp=D.payments.filter(p=>(cu(p.cid).name+p.method+p.remarks).toLowerCase().includes(q)).slice(0,3);
return`<div class="cd"><h3>Search results</h3>${cc.map(c=>`<div class="li" onclick="go('customers','${c.id}')">${av(c.name)}<div class="mid"><b>${esc(c.name)}</b><small>${esc(c.mobile)} · ${esc(c.village)}</small></div></div>`).join('')}${vv.map(v=>vi(v,1)).join('')}${pp.map(pi).join('')}${!cc.length&&!vv.length&&!pp.length?emp('No match found'):''}</div>`}
function sr2(){$('srr').innerHTML=srh()}
const nd=(t,e)=>`<div class="nd"><span>${e||'📊'}</span><b>No data yet</b><small>${t}</small></div>`;
let HP='month',HF='',HT='',CP=false;
const PLB={today:'Today',week:'This Week',month:'This Month',all:'All Time',custom:'Custom'};
function hr(){const t=today(),n=new Date();let f='0000',e='9999';if(HP=='today')f=e=t;else if(HP=='week'){const d=new Date(n);d.setDate(d.getDate()-((d.getDay()+6)%7));f=ld(d)}else if(HP=='month')f=t.slice(0,7)+'-01';else if(HP=='custom'){f=HF||'0000';e=HT||'9999';if(f>e){const x=f;f=e;e=x}}return[f,e]}
const hlab=()=>HP=='custom'&&HF&&HT?fdt(HF<HT?HF:HT)+' – '+fdt(HF<HT?HT:HF):PLB[HP];
function pstat(){const[f,e]=hr(),pv=D.visits.filter(v=>inr(v.date,f,e)),pp=D.payments.filter(p=>inr(p.date,f,e));return{pv,pp,b:sum(pv.map(v=>v.charge)),r:sum(pp.map(p=>p.amount))}}
function hero(){CP=false;$('hd').className='stk';const rev=sum(D.visits.map(v=>v.charge)),cash=sum(D.payments.map(p=>p.amount)),out=rev-cash,ps=pstat(),po=Math.max(0,ps.b-ps.r),pc=ps.b?Math.min(100,Math.round(ps.r/ps.b*100)):(ps.r>0?100:0),h=new Date().getHours(),gr=h<12?'Good morning':h<17?'Good afternoon':'Good evening',lb=hlab();
return`<div class="top"><div class="who"><span class="av big">DM</span><div><small>${gr}</small><b>Dr. Mubashir</b></div></div><div class="dt">${dstr()}</div></div>
<div class="hx"><div class="at"><div><small>BILLED · ALL TIME</small><b data-n="${rev}">${fm(rev)}</b></div><div><small>UDHAR · ALL TIME</small><b data-n="${out}">${fm(out)}</b></div></div>
<div class="pl">${Object.keys(PLB).map(k=>`<button class="${HP==k?'on':''}" onclick="setHP('${k}')">${PLB[k]}</button>`).join('')}</div>${HP=='custom'?`<div class="cr"><input type="date" value="${HF}" onchange="HF=this.value||HF;setHP('custom')"><input type="date" value="${HT}" onchange="HT=this.value||HT;setHP('custom')"></div>`:''}
<div class="pc"><div class="ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9155" class="rb"/><circle cx="18" cy="18" r="15.9155" class="rf" style="stroke-dasharray:${pc} 100"/></svg><b>${pc}%</b><small>collected</small></div><div class="pm"><small>Period · ${lb}</small><div class="g"><div><small>Billed</small><b>${fm(ps.b)}</b></div><div><small>Received</small><b>${fm(ps.r)}</b></div><div><small>Udhar</small><b>${fm(po)}</b></div></div></div></div></div>
<div class="hl" onclick="hexp()"><span>Udhar (all time) <b>${fm(out)}</b></span><span>${lb}: <b>${fm(po)}</b> ▾</span></div>`}
function hexp(){CP=false;$('hd').classList.remove('cp');scrollTo(0,0)}
addEventListener('scroll',()=>{const h=$('hd');if(!h||!h.classList.contains('stk'))return;const y=scrollY,x=h.querySelector('.hx');
if(!CP&&x&&y>x.offsetHeight+80){const a=h.offsetHeight;h.classList.add('cp');CP=true;scrollBy(0,h.offsetHeight-a)}
else if(CP&&y<40){const a=h.offsetHeight;h.classList.remove('cp');CP=false;scrollBy(0,h.offsetHeight-a)}},{passive:true});
function setHP(p){HP=p;if(p=='custom'){if(!HF)HF=today().slice(0,7)+'-01';if(!HT)HT=today()}$('hd').innerHTML=hero();$('pcd').innerHTML=pcards();const pl=document.querySelector('.pl'),on=pl&&pl.querySelector('.on');if(on)pl.scrollLeft=on.offsetLeft-24;anim()}
function anim(){setTimeout(()=>{document.querySelectorAll('[data-d]').forEach(e=>e.style.strokeDasharray=e.dataset.d);document.querySelectorAll('[data-h]').forEach(e=>e.style.height=e.dataset.h+'px');document.querySelectorAll('[data-w]').forEach(e=>e.style.width=e.dataset.w+'%')},80)}
function donut(ps){const b=ps.b,r=ps.r,n=ps.pv.length,o=Math.max(0,b-r);if(!n&&!r)return nd('No visits or payments in this period');
const pr=b?Math.min(100,Math.round(r/b*1000)/10):(r>0?100:0),po=(b||r)?Math.round((100-pr)*10)/10:0;
return`<div class="dn-wrap"><div class="dnut"><svg viewBox="0 0 36 36"><circle class="tk" cx="18" cy="18" r="15.9155"/><circle class="sg1" cx="18" cy="18" r="15.9155" data-d="${pr} 100"/><circle class="sg2" cx="18" cy="18" r="15.9155" style="stroke-dashoffset:-${pr}" data-d="${po} 100"/></svg><div class="ct"><b>${Math.round(pr)}%</b><small>collected</small></div></div>
<div class="lg3"><div><i style="background:#6366f1"></i><span>Visits</span><b>${n}</b></div><div><i style="background:#f59e0b"></i><span>Billed</span><b>${fm(b)}</b></div><div><i style="background:#10b981"></i><span>Received</span><b>${fm(r)}</b><small>${pr}%</small></div><div><i style="background:#f43f5e"></i><span>Udhar</span><b>${fm(o)}</b><small>${po}%</small></div></div></div>`}
function top5(ps){if(!ps.pv.length&&!ps.pp.length)return nd('No billing in this period','💸');const A=D.customers.map(c=>({c,o:sum(ps.pv.filter(v=>v.cid==c.id).map(v=>v.charge))-sum(ps.pp.filter(p=>p.cid==c.id).map(p=>p.amount))})).filter(x=>x.o>0).sort((a,b)=>b.o-a.o),tot=sum(A.map(x=>x.o)),L=A.slice(0,5);
if(!L.length)return`<div class="nd"><span>🎉</span><b>No pending Udhar</b><small>All clear in this period</small></div>`;
return L.map((x,i)=>`<div class="tp5" onclick="go('customers','${x.c.id}')"><span class="medal m${i<3?i+1:0}">${i+1}</span>${av(x.c.name)}<div class="tpm"><div class="tpr"><b>${esc(x.c.name)}</b><b class="red">${fm(x.o)}</b></div><small>${esc(x.c.village)||'—'} · ${Math.round(x.o/tot*100)}% of Udhar</small><div class="pb"><i data-w="${x.o/L[0].o*100}"></i></div></div></div>`).join('')}
function pcards(){const ps=pstat();return`<div class="cd"><h3>Collection Overview<span class="lgd">${hlab()}</span></h3>${donut(ps)}</div>
<div class="cuc" onclick="go('customers')"><span class="cui">👥</span><div><b>${D.customers.length}</b><small>Unique Customers</small></div><span class="cua">›</span></div>
<div class="cd"><h3>🔥 Top 5 · Udhar<span class="lgd">${hlab()}</span></h3>${top5(ps)}</div>`}
function rmHtml(){const t=today(),A=D.reminders.filter(x=>!x.done).sort((a,b)=>a.date<b.date?-1:1),L=A.slice(0,5);
if(!A.length)return`<div class="nd"><span>✅</span><b>All caught up</b><small>No follow-ups pending</small></div>`;
return L.map(x=>{const dd=Math.round((new Date(x.date+'T00:00:00')-new Date(t+'T00:00:00'))/864e5),k=dd<0?'od':dd==0?'tdy':'up',lb=dd<0?-dd+'d overdue':dd==0?'Today':'in '+dd+'d';
return`<div class="rmr"><div class="db ${k}"><b>${x.date.slice(8)}</b><small>${new Date(x.date+'T00:00:00').toLocaleString('en',{month:'short'})}</small></div><div class="rmm"><b>${esc(cu(x.cid).name)}</b><small>${esc(x.text)}</small><span class="pill ${k=='od'?'bad':k=='tdy'?'warn':'ok'}">${lb}</span></div><button class="chk" onclick="doneR('${x.id}')">✓</button></div>`}).join('')+(A.length>5?`<div class="empty">+${A.length-5} more</div>`:'')}
function home(){anim();const n=D.reminders.filter(x=>!x.done).length;
return`<div class="sb">${ico('search')}<input id="gs" placeholder="Search customers, visits, payments…" value="${esc(S.q)}" oninput="S.q=this.value;sr2()"></div><div id="srr">${srh()}</div>
<div id="pcd">${pcards()}</div>
<div class="cd"><h3>⏰ Follow-up Reminders<span class="lgd">${n} pending</span></h3>${rmHtml()}</div><div class="spc"></div>`}
