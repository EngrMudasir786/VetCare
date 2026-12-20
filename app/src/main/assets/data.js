const K='vetcare_v1',$=i=>document.getElementById(i);
const p2=n=>String(n).padStart(2,'0'),ld=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const today=()=>ld(new Date()),ago=n=>{const d=new Date();d.setDate(d.getDate()-n);return ld(d)};
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const fm=n=>'Rs. '+Math.round(n).toLocaleString('en-US');
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ANIMALS=['Cow','Buffalo','Goat','Sheep','Camel','Horse','Donkey','Other'];
const anl=v=>Array.isArray(v.animals)?v.animals:String(v.animal||'').split(', ').filter(Boolean);
const ACTS=['Artificial Insemination (Semen)','Pregnancy Diagnosis','Animal Examination / Checkup','Vaccination','Treatment / Medication','Deworming','Delivery Assistance','Infertility Treatment','Castration','Farm Visit','Other'];
function seed(){const c=[['Ali Hassan','03001234567','Chak 12'],['Bashir Ahmad','03111234567','Basti Malik'],['Rukhsana Bibi','03211234567','Chak 12'],['Imran Khan','03331234567','Kot Addu']].map(x=>({id:id(),name:x[0],mobile:x[1],village:x[2]}));
const d={customers:c,animals:[],visits:[],payments:[],reminders:[],acts:ACTS.slice()};
const v=(ci,dd,an,ac,ch,pd,rm)=>{const vi={id:id(),date:ago(dd),cid:c[ci].id,animal:an,aid:'',acts:ac,remarks:rm,charge:ch};d.visits.push(vi);if(pd)d.payments.push({id:id(),date:ago(dd),cid:c[ci].id,vid:vi.id,amount:pd,method:'Cash',remarks:'At visit'})};
v(0,40,'Cow',[ACTS[0]],1500,1500,'Cow inseminated with semen.');v(0,3,'Cow',[ACTS[1]],800,300,'Pregnancy diagnosis. Follow-up after 21 days.');
v(1,20,'Buffalo',[ACTS[4]],2500,1000,'Treated for fever.');v(2,8,'Goat',[ACTS[3],ACTS[5]],1200,1200,'Vaccinated and dewormed.');
v(3,0,'Cow',[ACTS[2]],700,0,'Buffalo examined.');v(1,1,'Cow',[ACTS[0]],1500,500,'AI done.');
d.reminders.push({id:id(),cid:c[0].id,date:ago(-18),text:'Pregnancy diagnosis after insemination',done:false});return d}
let D;try{D=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!D||!D.customers)D=seed();
function save(){try{localStorage.setItem(K,JSON.stringify(D))}catch(e){}}
let S={tab:'home',cid:null,sub:null,vid:null,pvid:null,nv:false,pre:null,per:'month',rf:'',rt:'',q:'',vf:''},lock=0;
const cu=i=>D.customers.find(c=>c.id==i)||{name:'?',mobile:'',village:''};
const paid=vid=>D.payments.filter(p=>p.vid==vid).reduce((s,p)=>s+p.amount,0);
const bal=v=>v.charge-paid(v.id);
const sum=a=>a.reduce((s,x)=>s+x,0);
function cs(cid){const vs=D.visits.filter(v=>v.cid==cid),ps=D.payments.filter(p=>p.cid==cid),ch=sum(vs.map(v=>v.charge)),pd=sum(ps.map(p=>p.amount));
const last=vs.map(v=>v.date).sort().pop()||'';const old=vs.filter(v=>bal(v)>0).map(v=>v.date).sort()[0]||'';return{vs,ps,ch,pd,o:ch-pd,last,old,n:vs.length}}
function toast(m){const t=$('tt');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2200)}
function ov(i){S.vid=i;r();scrollTo(0,0)}
function aid(){const n=document.querySelectorAll('input[name=an]:checked').length;$('aiw').style.display=n==1?'block':'none'}
function go(t,c){S.tab=t;S.cid=c||null;S.sub=null;S.vid=null;S.pvid=null;if(t!='visits'){S.nv=false;S.pre=null}r();scrollTo(0,0)}
function rg(p){const n=new Date(),t=ld(n);let f='0000',e='9999';
if(p=='today')f=e=t;else if(p=='week'){const d=new Date(n);d.setDate(d.getDate()-((d.getDay()+6)%7));f=ld(d)}
else if(p=='month')f=t.slice(0,7)+'-01';
else if(p=='prev'){f=ld(new Date(n.getFullYear(),n.getMonth()-1,1));e=ld(new Date(n.getFullYear(),n.getMonth(),0))}
else if(p=='year')f=t.slice(0,4)+'-01-01';else if(p=='custom'){f=S.rf||f;e=S.rt||e}return[f,e]}
const inr=(d,f,e)=>d>=f&&d<=e;
function actInc(vs){const m={};vs.forEach(v=>{const a=v.acts.length?v.acts:['—'];a.forEach(x=>{const k=x=='Other'&&v.other?'Other: '+v.other:x;m[k]=(m[k]||0)+v.charge/a.length})});return Object.entries(m).sort((a,b)=>b[1]-a[1])}
function tOt(){const o=document.querySelector('input[name=ac][value=Other]');$('ot').style.display=o&&o.checked?'block':'none'}
function addAct(){const v=$('na').value.trim();if(!v||D.acts.includes(v))return;D.acts.splice(D.acts.length-1,0,v);save();$('ch').insertAdjacentHTML('beforeend',`<label><input type="checkbox" name="ac" value="${esc(v)}" checked><span>${esc(v)}</span></label>`);$('na').value=''}
function calc(){const c=+$('vch').value||0,p=+$('vpd').value||0,b=c-p;$('vt').textContent=fm(c);$('vp').textContent=fm(p);$('vb').textContent=fm(b);const s=$('vs');s.textContent=b<=0&&c>0?'Paid':p>0?'Partial':'Unpaid';s.className='pill '+(b>0?'bad':'ok')}
function sug(){$('vc').value='';const q=$('vn').value.toLowerCase().trim();$('sg').innerHTML=q?D.customers.filter(c=>(c.name+c.mobile+c.village).toLowerCase().includes(q)).slice(0,5).map(c=>`<span onclick="pick('${c.id}')">${esc(c.name)} · ${esc(c.village)}</span>`).join(''):''}
function pick(i){const c=cu(i);$('vn').value=c.name;$('vm').value=c.mobile;$('vv').value=c.village;$('vc').value=i;$('sg').innerHTML=''}
function saveV(){if(lock)return;const nm=$('vn').value.trim(),ch=+$('vch').value,pd=+$('vpd').value||0;
if(!nm)return toast('Enter customer name');if(!(ch>=0)||$('vch').value==='')return toast('Enter service charges');if(pd<0||pd>ch)return toast('Cash cannot exceed charges');
const acts=[...document.querySelectorAll('input[name=ac]:checked')].map(x=>x.value);if(!acts.length)return toast('Select an activity');
const ans=[...document.querySelectorAll('input[name=an]:checked')].map(x=>x.value);if(!ans.length)return toast('Select animal type');
lock=1;let cid=$('vc').value;const mob=$('vm').value.trim();
if(!cid){const m=D.customers.find(c=>c.name.toLowerCase()==nm.toLowerCase()&&c.mobile==mob);if(m)cid=m.id;else{cid=id();D.customers.push({id:cid,name:nm,mobile:mob,village:$('vv').value.trim()})}}
const at=ans.join(', '),ai=ans.length==1?$('ai').value.trim():'';let aid='';if(ai){let a=D.animals.find(x=>x.cid==cid&&x.type==ans[0]&&x.name.toLowerCase()==ai.toLowerCase());if(!a){a={id:id(),cid,type:ans[0],name:ai};D.animals.push(a)}aid=a.id}
const dt=$('vd').value||today(),v={id:id(),date:dt,cid,aid,animal:at,animals:ans,acts,other:acts.includes('Other')?$('ot').value.trim():'',remarks:$('vr').value.trim(),charge:ch};D.visits.push(v);
if(pd>0)D.payments.push({id:id(),date:dt,cid,vid:v.id,amount:pd,method:'Cash',remarks:'At visit'});
const fdays=$('fd').value;if(fdays!==''){const d=new Date(dt);d.setDate(d.getDate()+(+fdays));D.reminders.push({id:id(),cid,date:ld(d),text:$('fn').value.trim()||'Follow-up',done:false})}
save();S.nv=false;S.pre=null;toast('Visit saved ✓');setTimeout(()=>lock=0,600);r()}
function saveC(){const n=$('en').value.trim();if(!n)return toast('Name required');const c=cu(S.cid);c.name=n;c.mobile=$('em').value.trim();c.village=$('ev').value.trim();save();S.sub=null;toast('Saved ✓');r()}
function savePay(){if(lock)return;const a=+$('pam').value,s=cs(S.cid);if(!(a>0))return toast('Enter amount');if(a>s.o)return toast('Amount exceeds outstanding');
lock=1;const dt=$('pdt').value||today(),me=$('pme').value,rm=$('prm').value.trim(),vi=$('pvi').value;
if(vi){D.payments.push({id:id(),date:dt,cid:S.cid,vid:vi,amount:a,method:me,remarks:rm})}
else{let left=a;s.vs.filter(v=>bal(v)>0).sort((x,y)=>x.date<y.date?-1:1).forEach(v=>{if(left<=0)return;const t=Math.min(left,bal(v));D.payments.push({id:id(),date:dt,cid:S.cid,vid:v.id,amount:t,method:me,remarks:rm});left-=t})}
save();S.sub=null;toast('Payment saved ✓');setTimeout(()=>lock=0,600);r()}
function restore(){try{const d=JSON.parse($('bk').value);if(!d.customers||!d.visits||!d.payments)throw 0;D=d;save();toast('Restored ✓');r()}catch(e){toast('Invalid backup')}}
function doneR(i){D.reminders.find(x=>x.id==i).done=true;save();r()}
function dl(n,t){if(window.Android)Android.saveFile(n,t);else toast('Works in the installed app')}
function pdf(){if(window.Android)Android.printPage();else toast('Works in the installed app')}
function expCsv(){const[f,e]=rg(S.per),q=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"';
let L=[['Date','Customer','Village','Animal','Activities','Remarks','Charges','Paid (total)','Balance']];
D.visits.filter(v=>inr(v.date,f,e)).sort((a,b)=>a.date<b.date?-1:1).forEach(v=>L.push([v.date,cu(v.cid).name,cu(v.cid).village,v.animal,v.acts.join('; '),v.remarks,v.charge,paid(v.id),bal(v)]));
L.push([]);L.push(['Payments']);L.push(['Date','Customer','Amount','Method','Remarks']);
D.payments.filter(p=>inr(p.date,f,e)).sort((a,b)=>a.date<b.date?-1:1).forEach(p=>L.push([p.date,cu(p.cid).name,p.amount,p.method,p.remarks]));
dl('VetCare_'+S.per+'_'+today()+'.csv','\uFEFF'+L.map(r=>r.map(q).join(',')).join('\n'))}
function clr(){if(!S.cc){S.cc=1;toast('Tap again to erase ALL data');setTimeout(()=>S.cc=0,4000);return}D={customers:[],animals:[],visits:[],payments:[],reminders:[],acts:ACTS.slice()};save();S.cc=0;toast('All data cleared');r()}
window.hb=function(){if(S.vid){S.vid=null;r();return true}if(S.sub){S.sub=null;r();return true}if(S.nv){S.nv=false;r();return true}if(S.cid){S.cid=null;r();return true}if(S.tab!='home'){go('home');return true}return false};
