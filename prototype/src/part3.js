/* ---------- state ---------- */
const SCENES=['problem','who','gateway','consent','time','log','safeguard','proves'];
const NAMES=['The problem','Who asks','Eight rules','Consent','Time Machine','Access log','Tribal-belt safeguard','What it proves'];
const S={cur:'problem',seen:new Set(),req:'bank',parcel:'p12',consent:{},receipt:{},channel:'app',cmp:false,log:[],tampered:null,lastSig:{},
  tm:{d:AFTER,m:'stood',sel:'N41',doc:'CW-0412',edge:'e5',gen:null},pm:'96',sg:{count:0,hits:[],alert:false,running:false,lawful:false},logged12:false};
const consentKey=()=>{const r=REQ[S.req].kind==='commercial'?S.req:'bank';return [r,S.parcel]};
const cstate=(r,p)=>S.consent[r+':'+p]||'none';

/* ---------- hash-chained access log ---------- */
const GEN='0'.repeat(64);
const core=e=>JSON.stringify([e.ts,e.who,e.route,e.purpose,e.parcel,e.outcome,e.fee||'',e.req||'']);
function addLog(e){const prev=S.log.length?S.log[S.log.length-1].h:GEN;const ent={ts:stamp(),...e,prev};ent.h=sha256(prev+'|'+core(ent));S.log.push(ent);return ent}
function verify(){let prev=GEN;for(let i=0;i<S.log.length;i++){const e=S.log[i];if(e.prev!==prev||sha256(prev+'|'+core(e))!==e.h)return i;prev=e.h}return -1}
addLog({ts:'2026-11-28T10:12',who:'you',route:'csc',purpose:'own',parcel:'p12',outcome:'served',fee:'free',sample:1});
addLog({ts:'2026-12-02T15:40',who:'co',route:'statutory',purpose:'disc',parcel:'p12',outcome:'served',fee:'free',sample:1});

/* ---------- router ---------- */
function go(id){
  if(!SCENES.includes(id))id='problem';
  S.cur=id;S.seen.add(id);
  const i=SCENES.indexOf(id);
  SCENES.forEach(s=>{$('#'+s).hidden=s!==id});
  $$('.steps a').forEach((a,k)=>{a.toggleAttribute('aria-current',k===i);if(k===i)a.setAttribute('aria-current','step');a.classList.toggle('seen',S.seen.has(SCENES[k]))});
  $('#progBar').style.width=((i+1)/SCENES.length*100)+'%';
  $('#pagePos').innerHTML=`Step ${i+1} of ${SCENES.length}<span class="nn">: ${esc(NAMES[i])}</span>`;
  $('#prevBtn').disabled=i===0;
  $('#nextBtn').innerHTML=i<SCENES.length-1?`<span>Next<span class="nn">: ${esc(NAMES[i+1])}</span></span>`:'Start again';
  const cur=$('.steps a[aria-current]');if(cur)cur.scrollIntoView({block:'nearest',inline:'center',behavior:reduced?'auto':'smooth'});
  render();
  window.scrollTo({top:0,behavior:'auto'});
}
function render(){({problem:renderProblem,who:renderWho,gateway:()=>renderGateway(true),consent:renderConsent,time:renderTime,log:renderLog,safeguard:renderSafeguard,proves:()=>{}})[S.cur]()}
addEventListener('hashchange',()=>go(location.hash.slice(1)));
$('#prevBtn').addEventListener('click',()=>{const i=SCENES.indexOf(S.cur);if(i>0)location.hash=SCENES[i-1]});
$('#nextBtn').addEventListener('click',()=>{const i=SCENES.indexOf(S.cur);location.hash=SCENES[(i+1)%SCENES.length]});
addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const tg=e.target;if(tg.closest&&tg.closest('input,textarea,select,[contenteditable]'))return;if(e.key==='ArrowRight')$('#nextBtn').click();if(e.key==='ArrowLeft'&&!$('#prevBtn').disabled)$('#prevBtn').click()});

/* ---------- language ---------- */
$$('.lang button').forEach(b=>b.addEventListener('click',()=>{
  lang=b.dataset.lang;document.body.dataset.lang=lang;
  $$('.lang button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.loc').forEach(e=>e.lang=lang==='en'?'en':lang);
  render();
}));

/* ---------- village map ---------- */
const POLY={blk:'18,26 252,26 252,350 18,350','201':'30,38 240,38 240,170 30,170','202':'30,180 240,180 240,338 30,338',
'120':'272,38 470,38 470,188 272,188','120s':'272,38 390,38 390,188 272,188','310':'390,38 470,38 470,188 390,188',
'121':'272,198 390,198 390,268 272,268','122':'400,198 584,198 584,338 400,338','c119':'480,38 584,38 584,188 480,188','c123':'272,278 390,278 390,338 272,338',
'N41':'272,38 390,38 390,268 272,268','N42':'390,38 470,38 470,188 390,188','N43':'406,204 584,198 580,338 398,332','N57':'30,38 240,38 240,170 30,170','N58':'30,180 240,180 240,338 30,338'};
const cen=k=>{const p=POLY[k].split(' ').map(s=>s.split(',').map(Number));return[p.reduce((a,b)=>a+b[0],0)/p.length,p.reduce((a,b)=>a+b[1],0)/p.length]};
function mapSVG(uid,d,m,o={}){
  const after=exists('N41',d,m),split=exists('310',d,m);
  const keys=after?['N57','N58','N41','N42','N43']:['201','202',split?'120s':'120',...(split?['310']:[]),'121','122'];
  const plot=k=>{const dag=k==='120s'?'120':k,st=status(dag,d,m),ps=uniq(q(dag,'patta',d,m)),as=uniq(q(dag,'area',d,m));
    const cls=o.neutral?'':(after||st.c!=='ok')?st.c:'';const [x,y]=cen(k);
    const pts=POLY[k].split(' ').map(s=>s.split(',').map(Number)),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    const wide=Math.max(...xs)-Math.min(...xs)>=110&&Math.max(...ys)-Math.min(...ys)>=100;
    const pre=dag[0]==='N'?t('new_dag'):t('dag'),nb=num(dag[0]==='N'?dag.slice(1):dag)+(o.neutral&&after?' ?':'');
    const lines=[['mpre',pre],['mnum',nb],...(wide?[['msub',t('patta')+' '+ps.map(num).join('/')]]:[]),['msub',as.map(num).join('/')+' '+t('ha_s')]];
    const off=wide?[-28,-4,17,35]:[-20,4,26];
    return `<g><polygon class="plot ${cls} ${o.sel===dag?'sel':''}" points="${POLY[k]}" data-dag="${dag}" tabindex="${o.click?0:-1}" role="${o.click?'button':'img'}" aria-label="${esc(dagLabel(dag))}"><title>${esc(dagLabel(dag)+' · '+t('patta')+' '+ps.join('/')+' · '+as.join('/')+' ha')}</title></polygon>
      ${lines.map(([c,s],i)=>`<text class="${c}" x="${x}" y="${y+off[i]}" text-anchor="middle">${esc(s)}</text>`).join('')}</g>`};
  let old='';
  if(o.links){old=['120','121','122'].map(k=>{const [x]=cen(k);const p=POLY[k].split(' ')[0].split(',').map(Number);return `<polygon points="${POLY[k]}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4" style="color:var(--ink);pointer-events:none"/><text class="sub" x="${p[0]+6}" y="${p[1]+14}" style="font-weight:700">${esc(t('dag')+' '+num(k))} (1996)</text>`}).join('')}
  return `<svg viewBox="0 0 600 378" role="group" aria-label="Synthetic village map">
  <defs><pattern id="h-${uid}" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" class="hatchl"/></pattern></defs>
  <polygon class="blk" points="${POLY.blk}" style="fill:url(#h-${uid})"/>
  <polygon class="plot ctx" points="${POLY.c119}"/><polygon class="plot ctx" points="${POLY.c123}"/>
  ${keys.map(plot).join('')}${old}
  <text class="cap" x="20" y="370">Hatched: protected tribal block</text><text class="cap" x="584" y="370" text-anchor="end">Grey: other plots</text></svg>`;
}

/* ---------- 1. problem ---------- */
function renderProblem(){
  const st=S.pm;
  $('#probMap').innerHTML=mapSVG('p',st==='96'?'1996-01-01':AFTER,'stood',{neutral:st==='RS',links:st==='link'});
  [['pm96','96'],['pmRS','RS'],['pmLink','link']].forEach(([id,v])=>$('#'+id).setAttribute('aria-pressed',st===v));
  $('#probCap').textContent={
    '96':'The 1996 record: Dags 120 and 121 in Patta 45, Dag 122 in Patta 63. Patta 12 sits in a protected tribal block.',
    'RS':'After the resurvey, every plot has a new number. Nothing on the new map says which old dag became New Dag 41, 42 or 43.',
    'link':'With recorded links: New Dag 41 comes from old Dags 120 and 121 (cited, green). New Dag 42 traces back to Dag 120 through a 2004 split, but sources disagree on its patta (red). New Dag 43 probably comes from Dag 122, on a map overlay only (amber).'}[st];
}
$('#pm96').addEventListener('click',()=>{S.pm='96';renderProblem()});
$('#pmRS').addEventListener('click',()=>{S.pm='RS';renderProblem()});
$('#pmLink').addEventListener('click',()=>{S.pm='link';renderProblem()});

/* ---------- 2. who asks ---------- */
function ticket(){
  const r=REQ[S.req],p=PARCEL[S.parcel];
  const head=`GET /v1/records/patta/${p.patta}?asOn=${p.asOn}`;
  return r.kind==='commercial'?`${head}\nkey: ${r.key}   purpose: ${r.purpose}\nread-only · reply is labelled "not a certified record"`:
    r.kind==='statutory'?`${head}\nroute: statutory (${r.key})   purpose: adjudication\nread-only · free · logged for the pattadar`:
    `${head}\nroute: own record, in the app or at a CSC\nread-only · free · logged`;
}
function renderWho(){
  $$('.req').forEach(b=>b.setAttribute('aria-pressed',b.dataset.req===S.req));
  $$('[data-parcel]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.parcel===S.parcel));
  $('#pName').textContent=PARCEL[S.parcel].holders[0];
  $('#ticket').textContent=ticket();
}
$$('.req').forEach(b=>b.addEventListener('click',()=>{S.req=b.dataset.req;renderWho()}));
$$('[data-parcel]').forEach(b=>b.addEventListener('click',()=>{S.parcel=b.dataset.parcel;renderWho()}));

/* ---------- 3. eight rules ---------- */
const RULES=['Who may connect','Purpose and fields','Consent','Joint pattas','Fees','Who answers if a record is wrong','Profiling, audit and penalties','Protected tribal belts and blocks'];
function feeRule(r,p){
  if(r.kind==='statutory')return{c:'free',chip:'Free',d:'Statutory users pay nothing.'};
  if(r.kind==='own')return{c:'free',chip:'Free',d:'A pattadar’s own record is free.'};
  const per=Math.round(p.area/p.co*100)/100;
  if(p.area<=2||per<=2)return{c:'free',chip:'Free loan check',d:p.co>1?`${p.area} ha ÷ ${p.co} recorded co-holders = ${per} ha each, 2 ha or less: free.`:`${p.area} ha, 2 ha or less: free loan check for a small or marginal holding.`};
  return{c:'fee',chip:'Commercial fee',d:`${p.area} ha ÷ ${p.co} recorded co-holders = ${per} ha each, above 2 ha: a per-query fee, at a rate the Department sets from pilot cost data.`};
}
function evalRules(rk,pk){
  const r=REQ[rk],p=PARCEL[pk],cs=cstate(rk,pk),com=r.kind==='commercial',stat=r.kind==='statutory';
  const rc=S.receipt[rk+':'+pk];
  return[
    com?{c:'ok',chip:'Admitted',d:'Security audit passed · DPDP compliance declaration filed · sandbox exit test passed on the synthetic village · standard agreement signed.'}
      :stat?{c:'info',chip:'Statutory route',d:'Not a builder: reads under its own legal authority, free, and logged like any other read.'}
      :{c:'info',chip:'Citizen',d:'Own record, in the app or at a CSC, after an identity check.'},
    com?{c:'ok',chip:'Purpose: credit',d:`Key ${r.key} is bound to one declared purpose. Read-only API, no scraping, one field matrix for every channel: public fields open, restricted fields need consent.${rk==='fintech'?' No Government branding.':''}`}
      :stat?{c:'info',chip:'Purpose: adjudication',d:'Statutory users see restricted fields as the field matrix permits.'}
      :{c:'info',chip:'Own record',d:'All fields of the pattadar’s own record.'},
    com?(cs==='granted'?{c:'ok',chip:'Consent active',d:`Receipt ${rc?rc.no:''}: purpose credit, the listed fields, valid until ${rc?fd(rc.until):''}.`}
        :cs==='withdrawn'?{c:'stop',chip:'Consent withdrawn',d:'Restricted fields are blocked from now on; copies are deleted under published retention rules and lawful duties.'}
        :cs==='declined'?{c:'stop',chip:'Consent declined',d:'Public fields only.'}
        :{c:'wait',chip:'Consent needed',d:'Restricted fields need the pattadar’s consent to a purpose, field list and expiry, in the app or at a CSC.',link:1})
      :{c:'info',chip:'Not needed',d:stat?'Statutory route. The read is still logged for the pattadar.':'Own record.'},
    p.co>1?(com?{c:'info',chip:'Co-holders masked',d:'The requester sees that a co-holder exists, not who. A co-holder’s details are released on that co-holder’s own consent, or through the Circle Office route where statute and the field matrix permit.'}
        :{c:'info',chip:'Shown',d:stat?'Visible as the field matrix permits statutory users.':'A co-holder sees the patta’s co-holders.'})
      :{c:'ok',chip:'Single holder',d:'No co-holders to mask.'},
    feeRule(r,p),
    {c:'info',chip:'Not certified',d:com?'The view says “not a certified record”. The State corrects only through the statutory process and gives no title guarantee. The builder answers for altered output, stripped labels or stale data. The lender owns its credit decision.':'The view says “not a certified record”. Certified copies come through the statutory process.'},
    {c:'ok',chip:'Logged',d:com?'One parcel, no owner-name search, no bulk download, within the purpose rate limit. A hash-chained entry goes into the pattadar’s access log.':'Logged, and visible to the pattadar.'},
    p.tribal?{c:'info',chip:'Caution label',d:'Patta 12 is in a notified tribal block, so the view carries the Chapter X caution in three languages. One lawful query raises no alert.'}
      :{c:'ok',chip:'Not flagged',d:'Not in a notified belt or block.'}
  ];
}
function cautionHTML(){return `<div class="caution loc" lang="${lang==='en'?'en':lang}"><i aria-hidden="true"></i><div><b>${esc(t('caution_t'))}</b><br>${esc(t('caution_b'))}</div></div>`}
function outcomeOf(rk,pk){const r=REQ[rk];if(r.kind!=='commercial')return'served';const cs=cstate(rk,pk);return cs==='granted'?'served':cs==='withdrawn'?'blocked':'public'}
function resultHTML(rk,pk,ent){
  const r=REQ[rk],p=PARCEL[pk],cs=cstate(rk,pk),com=r.kind==='commercial';
  const f=feeRule(r,p);
  const who=rk==='pattadar'?p.holders[0]:r.name;
  let hold,co='',chg;
  if(!com){hold=p.holders.join(', ');chg=t('none_rec')}
  else if(cs==='granted'){hold=p.holders[0];co=p.co>1?t('co_more'):'';chg=t('none_rec')}
  else{hold=cs==='withdrawn'?t('o_blocked'):t('restricted');co=p.co>1?t('co_masked'):'';chg=hold}
  const st=status(p.dags[0],p.asOn,'stood');
  return `<div class="card">
    <h3><span>What ${esc(who)} receives</span><span class="stamp loc">${esc(t('not_cert'))}</span></h3>
    ${com&&cs!=='granted'?`<p class="small" style="margin:0 0 6px"><span class="chip ${cs==='none'?'wait':'stop'}">${cs==='none'?'Public fields now; restricted fields after consent':cs==='withdrawn'?'Restricted fields blocked':'Public fields only'}</span>${cs==='none'?' <a href="#consent">Ask for consent</a>':''}</p>`:''}
    <dl class="kv loc">
      <dt>${esc(t('date'))}</dt><dd>${esc(fd(p.asOn))}</dd>
      <dt>${esc(t('village'))}</dt><dd>${esc(t('village_name'))}</dd>
      <dt>${esc(t('patta'))}</dt><dd>${esc(num(p.patta))}</dd>
      <dt>${esc(t('dag'))}</dt><dd>${esc(p.dags.map(num).join(', '))}</dd>
      <dt>${esc(t('area'))}</dt><dd>${esc(ha(p.area.toFixed(1)))}</dd>
      <dt>${esc(t('holders'))}</dt><dd>${esc(hold)}${co?`<br><span class="muted">${esc(co)}</span>`:''}</dd>
      <dt>${esc(t('charges'))}</dt><dd>${esc(chg)}</dd>
      <dt>${esc(t('reliability'))}</dt><dd><span class="chip ${st.c}">${esc(t(st.c))}</span></dd>
    </dl>
    ${p.tribal?cautionHTML():''}
    <p class="note loc" style="margin:10px 0 0">${esc(t('data_asof'))} ${esc(fdt(stamp()))} · ${esc(t('fee'))}: ${esc(f.c==='fee'?t('commercial'):t('free'))}${ent?` · ${esc(t('log_ref'))} ${esc(ent.h.slice(0,10))}`:''}</p>
  </div>`;
}
let gwTimer=[];
function renderGateway(animate){
  gwTimer.forEach(clearTimeout);gwTimer=[];
  const rk=S.req,pk=S.parcel,r=REQ[rk],p=PARCEL[pk],R=evalRules(rk,pk);
  $$('#gwReq button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.req===rk));
  $('#gwAsk').innerHTML=`<b>${esc(rk==='pattadar'?p.holders[0]:r.name)}</b> asks for <b>Patta ${esc(p.patta)}</b> as on ${esc(fd(p.asOn))} · ${esc(p.area.toFixed(1))} ha · ${p.co} holder${p.co>1?'s':''}${p.tribal?' · tribal block':''}. <span class="seg" role="group" aria-label="Parcel" style="vertical-align:middle;margin-left:4px"><button type="button" data-gwp="p12" aria-pressed="${pk==='p12'}">Patta 12</button><button type="button" data-gwp="p63" aria-pressed="${pk==='p63'}">Patta 63</button></span>`;
  $$('[data-gwp]').forEach(b=>b.addEventListener('click',()=>{S.parcel=b.dataset.gwp;renderGateway(true)}));
  $('#rules').innerHTML=R.map((x,i)=>`<li><span class="n">${i+1}</span><span class="t">${RULES[i]}</span><span class="chip ${x.c}">${esc(x.chip)}</span><span class="d">${esc(x.d)}${x.link?' <a href="#consent">Ask for consent</a>':''}</span></li>`).join('');
  $('#result').innerHTML='';
  const lis=$$('#rules li');
  const finish=()=>{
    const sig=`${rk}|${pk}|${cstate(rk,pk)}`;let ent=null;
    if(S.lastSig[rk+pk]!==sig){S.lastSig[rk+pk]=sig;ent=addLog({who:rk==='pattadar'?'you':rk==='tribunal'?'dlt':rk,route:r.kind==='commercial'?'commercial':r.kind==='statutory'?'statutory':'app',purpose:r.purpose==='adjudication'?'adj':r.purpose,parcel:pk,outcome:outcomeOf(rk,pk),fee:feeRule(r,p).c==='fee'?'commercial':'free'});S.lastEnt=ent}
    $('#result').innerHTML=resultHTML(rk,pk,ent||S.lastEnt);
    $$('#result .loc').forEach(e=>e.lang=lang==='en'?'en':lang);
  };
  if(!animate||reduced){lis.forEach(l=>l.classList.add('on'));finish()}
  else{lis.forEach((l,i)=>gwTimer.push(setTimeout(()=>l.classList.add('on'),120+i*170)));gwTimer.push(setTimeout(finish,120+lis.length*170))}
  renderCmp();
}
function renderCmp(){
  const w=$('#cmpWrap');w.classList.toggle('hide',!S.cmp);$('#gwCmp').setAttribute('aria-pressed',S.cmp);$('#gwCmp').textContent=S.cmp?'Hide comparison':'Compare all four';
  if(!S.cmp)return;
  const ks=['bank','fintech','tribunal','pattadar'],all=ks.map(k=>evalRules(k,S.parcel));
  w.innerHTML=`<table class="cmp stack"><thead><tr><th>Rule</th><th>Bank</th><th>Fintech</th><th>Tribunal</th><th>Pattadar</th></tr></thead><tbody>${RULES.map((n,i)=>`<tr><td>${i+1}. ${n}</td>${all.map(a=>`<td><span class="chip ${a[i].c}">${esc(a[i].chip)}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
$$('#gwReq button').forEach(b=>b.addEventListener('click',()=>{S.req=b.dataset.req;renderGateway(true)}));
$('#gwReplay').addEventListener('click',()=>renderGateway(true));
$('#gwCmp').addEventListener('click',()=>{S.cmp=!S.cmp;renderCmp()});

/* ---------- 4. consent ---------- */
function setConsent(v,ch){
  const [rk,pk]=consentKey(),k=rk+':'+pk;
  S.consent[k]=v;
  if(v==='granted'){const no='CR-'+sha256(k+stamp()).slice(0,4).toUpperCase();S.receipt[k]={no,until:addDays(TODAY,30),at:stamp(),ch}}
  if(v==='withdrawn'&&S.receipt[k])S.receipt[k].withdrawn=stamp();
  if(v!=='none')addLog({who:'you',route:ch,purpose:'credit',parcel:pk,outcome:v==='granted'?'consent':v==='declined'?'declined':'withdrawn',req:rk});
  renderConsent();
}
function phoneHTML(rk,pk){
  const r=REQ[rk],p=PARCEL[pk],cs=cstate(rk,pk),rc=S.receipt[rk+':'+pk];
  const top=`<div class="bar"><span>${num('9:41')}</span><span>4G</span></div><div class="app">${esc(t('app_name'))}</div>`;
  const box=`<div class="box"><b>${esc(t('c_req'))}</b><dl><dt>${esc(t('c_from'))}</dt><dd>${esc(r.name)}</dd><dt>${esc(t('c_purpose'))}</dt><dd>${esc(t('c_credit'))}</dd><dt>${esc(t('patta'))}</dt><dd>${esc(num(p.patta))}</dd><dt>${esc(t('c_until'))}</dt><dd>${esc(fd(rc?rc.until:addDays(TODAY,30)))}</dd></dl>
    <div style="margin-top:8px;font-size:14px"><b>${esc(t('c_fields'))}</b><ul><li>${esc(t('c_f1'))}</li><li>${esc(t('c_f2'))}</li><li>${esc(t('c_f3',{d:fd(p.asOn)}))}</li><li>${esc(t('c_f4'))}</li></ul>${p.co>1?`<p style="margin:6px 0 0;color:#556170">${esc(t('c_not'))}</p>`:''}</div></div>`;
  let tail;
  if(cs==='none')tail=`<div class="acts"><button type="button" class="btn" data-c="declined">${esc(t('decline'))}</button><button type="button" class="btn pri" data-c="granted">${esc(t('approve'))}</button></div>`;
  else if(cs==='granted')tail=`<div class="status ok">${esc(t('s_active'))} · ${esc(rc.no)}</div><div class="acts" style="grid-template-columns:1fr"><button type="button" class="btn" data-c="withdrawn">${esc(t('withdraw'))}</button></div>`;
  else if(cs==='declined')tail=`<div class="status bad">${esc(t('s_declined'))}</div><div class="acts" style="grid-template-columns:1fr"><button type="button" class="btn pri" data-c="granted">${esc(t('approve'))}</button></div>`;
  else tail=`<div class="status bad">${esc(t('s_withdrawn'))}</div><div class="acts" style="grid-template-columns:1fr"><button type="button" class="btn" data-c="none">Start the demo again</button></div>`;
  return top+box+tail;
}
function receiptHTML(rk,pk){
  const r=REQ[rk],p=PARCEL[pk],cs=cstate(rk,pk),rc=S.receipt[rk+':'+pk];
  if(!rc)return `<p class="small muted" style="text-align:center;margin:12px 0 0">The receipt prints when the pattadar gives consent.</p>`;
  return `<div class="receipt loc" lang="${lang==='en'?'en':lang}"><h4>${esc(t('receipt'))}</h4><hr>
    <p>${esc(t('r_no'))}: ${esc(rc.no)}</p><p>${esc(t('r_at'))}: ${esc(t('csc_name'))}</p><p>${esc(fdt(rc.at))}</p><hr>
    <p>${esc(t('pattadar'))}: ${esc(p.holders[0])} · ${esc(t('patta'))} ${esc(num(p.patta))}</p><p>${esc(t('r_req'))}: ${esc(r.name)}</p>
    <p>${esc(t('c_purpose'))}: ${esc(t('c_credit'))}</p><p>${esc(t('c_fields'))}: ${esc([t('c_f1'),t('c_f2'),t('c_f3',{d:fd(p.asOn)}),t('c_f4')].join('; '))}</p>
    <p>${esc(t('c_until'))}: ${esc(fd(rc.until))}</p>${cs==='withdrawn'?`<hr><p><b>${esc(t('o_withdrawn'))}: ${esc(fdt(rc.withdrawn))}</b></p>`:''}<hr>
    <p>${esc(t('r_how'))}</p><p>${esc(t('r_keep'))}</p><p style="text-align:center;margin-top:8px">${esc(t('not_cert'))}</p></div>`;
}
function renderConsent(){
  const [rk,pk]=consentKey(),p=PARCEL[pk],cs=cstate(rk,pk);
  $$('[data-ch]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ch===S.channel));
  const lc=lang==='en'?'en':lang;
  $('.consent-grid').classList.toggle('one',S.channel!=='app');
  if(S.channel==='app'){
    $('#phoneWrap').classList.remove('hide');
    $('#phone').innerHTML=phoneHTML(rk,pk);$('#phone').lang=lc;
    $('#cscSide').innerHTML=`<div class="csc small"><h3 style="font-size:17px">What the pattadar controls</h3><ul style="margin:0;padding-left:18px"><li>Who asks, for what purpose, which fields, until when.</li><li>Approve, decline, or withdraw at any time, in the app or at any CSC.</li><li>Withdrawal stops access at once; copies are deleted under published retention rules and lawful duties.</li><li>Every grant, refusal and withdrawal goes into the access log.</li></ul></div>`;
  }else{
    $('#phoneWrap').classList.add('hide');
    const opBtns=cs==='granted'?`<button type="button" class="btn" data-c="withdrawn">Pattadar withdraws</button>`:cs==='withdrawn'?`<button type="button" class="btn" data-c="none">Start the demo again</button>`:`<button type="button" class="btn" data-c="declined">Pattadar declines</button><button type="button" class="btn pri" data-c="granted">Pattadar approves</button>`;
    $('#cscSide').innerHTML=`<div class="csc-grid"><div class="csc"><h3 style="font-size:17px">CSC operator screen</h3><p class="small" style="margin:0 0 8px">The operator reads the request out in Assamese or Bengali, checks the pattadar’s identity, and records the choice. No smartphone needed.</p>
      <dl class="kv small"><dt>Requester</dt><dd>${esc(REQ[rk].name)}</dd><dt>Purpose</dt><dd>Loan check (credit)</dd><dt>Pattadar</dt><dd>${esc(p.holders[0])}, Patta ${esc(p.patta)}</dd><dt>Status</dt><dd><span class="chip ${cs==='granted'?'ok':cs==='none'?'wait':'stop'}">${cs==='granted'?'Consent active':cs==='none'?'Waiting':cs==='declined'?'Declined':'Withdrawn'}</span></dd></dl>
      <div class="row">${opBtns}</div></div><div>${receiptHTML(rk,pk)}</div></div>`;
  }
  $('#coHolder').innerHTML=p.co>1?`<b>Joint patta.</b> ${esc(p.holders[0])} can consent only for their own details. Co-holder ${esc(p.holders[1])} has not consented, so the bank sees that a co-holder exists but not who. A loan need not stall: the Circle Office route applies where statute and the field matrix permit.`:`<b>Single holder.</b> Patta ${esc(p.patta)} has one holder, so there is no co-holder to mask.`;
  $$('#consent [data-c]').forEach(b=>b.addEventListener('click',()=>setConsent(b.dataset.c,S.channel==='app'?'app':'csc')));
}
$$('[data-ch]').forEach(b=>b.addEventListener('click',()=>{S.channel=b.dataset.ch;renderConsent()}));
$('#bankRetry').addEventListener('click',()=>{
  const [rk,pk]=consentKey(),cs=cstate(rk,pk),r=REQ[rk],p=PARCEL[pk],f=feeRule(r,p);
  const out=cs==='granted'?'served':cs==='withdrawn'?'blocked':'public';
  const ent=addLog({who:rk,route:'commercial',purpose:'credit',parcel:pk,outcome:out,fee:f.c==='fee'?'commercial':'free'});
  $('#bankResp').textContent=cs==='granted'?`200 OK  ${r.name} · Patta ${p.patta} as on ${p.asOn}\nfields: pattadar (${p.holders[0]}), dags, area, charges${p.co>1?'\nco-holders: 1 more, identity masked':''}\nlabel: "not a certified record" · fee: ${f.c==='fee'?'commercial per-query':'free loan check'}\nlog: ${ent.h.slice(0,16)}`
    :cs==='withdrawn'?`403 consent_withdrawn · restricted fields blocked\npublic parcel view still open (dags, area, caution label)\nlog: ${ent.h.slice(0,16)}`
    :`200 OK  public fields only (dags, area${p.tribal?', caution label':''})\nrestricted fields: ${cs==='declined'?'consent declined':'consent required'}\nlog: ${ent.h.slice(0,16)}`;
});

/* ---------- 5. Time Machine ---------- */
const D0=Date.UTC(1996,0,1),DAY=864e5;
const toIdx=iso=>Math.round((Date.parse(iso+'T00:00:00Z')-D0)/DAY);
const toIso=i=>new Date(D0+i*DAY).toISOString().slice(0,10);
const TICKS=[['2001-05-02','Inheritance'],['2004-06-15','Partition'],['2009-03-10','Sale'],['2012-08-01','Correction'],[RS,'Resurvey']];
const sl=$('#tmDate');sl.max=toIdx(MAX);
$('#tmTicks').innerHTML=TICKS.map(([d,l],i)=>{const p=toIdx(d)/toIdx(MAX)*100;return `<button type="button" data-d="${d}" style="left:${p}%;top:${i%2?14:0}px${p>90?';transform:translateX(-80%)':''}">${l}</button>`}).join('');
const genOf=(d,m)=>exists('N41',d,m)?2:exists('310',d,m)?1:0;
const START={1:{stood:'2004-06-15',knew:'2004-09-01'},2:{stood:RS,knew:RS}},END={0:{stood:'2004-06-14',knew:'2004-08-31'},1:{stood:'2027-06-30',knew:'2027-06-30'}};
const refDate=(n,gen,d,m)=>n.g===gen?d:n.g<gen?END[n.g][m]:START[n.g][m];
function graphSVG(d,m){
  const gen=genOf(d,m),bw=180,bh=56,OY=30,byId=Object.fromEntries(NODES.map(n=>[n.id,n]));
  const draw=S.tm.gen!==null&&S.tm.gen!==gen&&!reduced;
  const edge=e=>{const a=byId[e.a],b=byId[e.b],x1=a.x+bw,y1=a.y+OY+bh/2,x2=b.x-4,y2=b.y+OY+bh/2;const dd=`M${x1} ${y1} C${x1+90} ${y1},${x2-90} ${y2},${x2} ${y2}`;
    const later=b.g>gen;const cls=`edge ${e.est?'':'poss'} ${later?'later':''} ${S.tm.edge===e.id?'sel':''} ${draw&&b.g===gen?'draw':''}`;
    return `<path class="${cls}" d="${dd}" marker-end="url(#ar-tm)"/><path class="ehit" d="${dd}" data-edge="${e.id}" tabindex="0" role="button" aria-label="${esc(dagLabel(a.dag)+' to '+dagLabel(b.dag)+', '+e.lab+', '+e.doc)}"><title>${esc(e.lab+' · '+e.doc)}</title></path>`};
  const node=n=>{const rd=refDate(n,gen,d,m),st=status(n.dag,rd,m),ps=uniq(q(n.dag,'patta',rd,m)),as=uniq(q(n.dag,'area',rd,m));
    const cls=n.g===2||st.c!=='ok'?st.c:'';
    return `<g class="node ${cls} ${n.g!==gen?'off':''} ${S.tm.sel===n.dag?'sel':''}" data-dag="${n.dag}" data-g="${n.g}" tabindex="0" role="button" aria-label="${esc(dagLabel(n.dag))}">
      <rect x="${n.x}" y="${n.y+OY}" width="${bw}" height="${bh}" rx="10"/>
      <text class="lab" x="${n.x+12}" y="${n.y+OY+22}">${esc(dagLabel(n.dag))}</text>
      <text class="sub" x="${n.x+12}" y="${n.y+OY+41}">${esc(t('patta')+' '+ps.map(num).join('/')+' · '+as.map(num).join('/')+' '+t('ha_s'))}</text></g>`};
  return `<svg viewBox="0 0 1000 ${256+OY+bh+8}" role="group" aria-label="Dag lineage graph">
    <defs><marker id="ar-tm" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="currentColor"/></marker></defs>
    ${[0,1,2].map(g=>`<text class="cap" x="${[20,410,800][g]}" y="16" style="${g===gen?'fill:var(--ink);font-weight:750':''}">${esc(t('g'+g))}</text>`).join('')}
    <g style="color:var(--ink)">${EDGES.map(edge).join('')}</g>${NODES.map(node).join('')}</svg>`;
}
function srcLabel(src){const D=DOCS[src];return `${t(D.k)} ${src}`}
function cardHTML(dag,d,m){
  if(!exists(dag,d,m)){
    const rel=[...new Set(EDGES.flatMap(e=>{const a=NODES.find(n=>n.id===e.a).dag,b=NODES.find(n=>n.id===e.b).dag;return a===dag?[b]:b===dag?[a]:[]}))].filter(x=>exists(x,d,m));
    const first=F.find(f=>f.dag===dag&&f.a==='ex');
    return `<h3>${esc(dagLabel(dag))}</h3><p>${esc(t('not_exist'))}: ${esc(fd(d))}.</p>
      ${rel.length?`<div class="row">${rel.map(x=>`<button type="button" class="btn" data-sel="${x}">${esc(t('see'))} ${esc(dagLabel(x))}</button>`).join('')}</div>`:''}
      <div class="row" style="margin-top:10px"><button type="button" class="btn ink" data-jump="${first.from==='0000'?'1996-01-01':first.from}">${esc(fd(first.from==='0000'?'1996-01-01':first.from))}</button></div>`;
  }
  const st=status(dag,d,m),ps=uniq(q(dag,'patta',d,m)),as=uniq(q(dag,'area',d,m));
  const hs=ps.map(p=>{const h=holders(p,d,m);return h.length?(ps.length>1?`${t('patta')} ${num(p)}: `:'')+h.join(', '):''}).filter(Boolean);
  let extra='';
  if(st.c==='bad')extra=`<div class="decide bad">${esc(t('dec_bad'))}${st.why.map(w=>`<div class="twosrc">${uniq(w.fs).map(v=>`<div><b>${esc(w.k==='patta'?t('patta')+' '+num(v):ha(v))}</b><br>${w.fs.filter(f=>f.v===v).map(f=>esc(srcLabel(f.src))).join('<br>')}</div>`).join('')}</div>`).join('')}</div>`;
  else if(st.c==='gap')extra=`<div class="decide gap">${esc(t('dec_gap'))}<br><b>${esc(t('missing'))}:</b> ${esc(t('k_crosswalk'))}, ${esc(t('dag')+' '+num(122))} → ${esc(dagLabel('N43'))}</div>`;
  else extra=`<div class="decide ok">${esc(t('dec_ok'))}</div>`;
  const corr=q(dag,'area',d,m).some(f=>f.src==='C-8/2012')||(dag==='N42');
  let check='';
  if((dag==='120'||dag==='310')&&exists('310',d,m)){const a310=uniq(q('310','area',d,m)),ok=a310.length===1&&a310[0]===0.5;check=`${t('area_check')}: ${num(0.7)} + ${a310.map(num).join('/')} ${ok?'=':'≠'} ${num(1.2)} ${ok?'✓':'✗'}`}
  if(dag==='N41')check=`${t('area_check')}: ${num(0.7)} + ${num(0.4)} = ${num(1.1)} ✓`;
  return `<h3><span>${esc(t('rec_title'))}</span><span class="stamp">${esc(t('not_cert'))}</span></h3>
    <dl class="kv"><dt>${esc(t('date'))}</dt><dd>${esc(fd(d))} · <span class="muted">${esc(t(m))}</span></dd>
    <dt>${esc(t('village'))}</dt><dd>${esc(t('village_name'))}</dd>
    <dt>${esc(t('dag'))}</dt><dd>${esc(dagLabel(dag))}</dd>
    <dt>${esc(t('patta'))}</dt><dd>${esc(ps.map(num).join(' / '))}</dd>
    <dt>${esc(t('area'))}</dt><dd>${esc(as.map(v=>ha(v)).join(' / '))}</dd>
    <dt>${esc(t('holders'))}</dt><dd>${hs.map(esc).join('<br>')||'—'}</dd>
    <dt>${esc(t('reliability'))}</dt><dd><span class="chip ${st.c}">${esc(t(st.c))}</span></dd></dl>
    ${extra}${check?`<p class="small" style="margin:8px 0 0">${esc(check)}</p>`:''}
    ${corr&&(d>='2004-06-15')&&(m==='stood'||d>='2012-08-01')?`<p class="small muted" style="margin:6px 0 0">${esc(t('corrected',{r:fd('2012-08-01'),e:fd('2004-06-15')}))}</p>`:''}
    ${isTribal(dag)?`<div style="margin-top:10px">${cautionHTML()}</div>`:''}`;
}
function chainHTML(dag,d,m){
  const C=CHAINS[GROUP[dag]]||[];
  return C.map(c=>{
    const D=c.doc?DOCS[c.doc]:null,eff=D?D.eff:c.eff,rec=D?D.rec:c.eff,when=m==='knew'?rec:eff;
    const cls=when>d?'fut':c.gap?'gap':c.bad?'bad':'ok';
    const head=D?`<button type="button" data-doc="${c.doc}">${esc(t(D.k))} ${esc(c.doc)}</button>`:`<b>${esc(t('k_missing'))}</b>`;
    return `<li class="${cls}"><div>${head} · ${esc(c.txt())}<small>${D?`${esc(t('effective'))} ${esc(fd(eff))} · ${esc(t('recorded'))} ${esc(fd(rec))}${D.sim?' · simulated':''}`:'—'}</small></div></li>`;
  }).join('');
}
function docHTML(){
  const id=S.tm.doc;if(!id)return'';const D=DOCS[id],e=S.tm.edge?EDGES.find(x=>x.id===S.tm.edge):null;
  const lk=e?`<p class="small" style="margin:0 0 8px">Link: <b>${esc(dagLabel(NODES.find(n=>n.id===e.a).dag))} → ${esc(dagLabel(NODES.find(n=>n.id===e.b).dag))}</b> · ${e.est?'established, cites this document':'possible only, no order or crosswalk entry'} · ${esc(e.lab)}</p>`:'';
  return `${lk}<div class="doc"><span class="wm">SYNTHETIC</span><h4>${esc(D.title)}</h4><div class="meta"><span lang="as">${esc(D.orig)}</span> · effective ${esc(fd(D.eff))} · recorded ${esc(fd(D.rec))}${D.sim?' · simulated future entry':''}</div><ol>${D.lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ol><div class="meta" style="margin-top:8px">Transcribed from a synthetic scanned ${D.k==='k_register'||D.k==='k_entry'?'register':'order'}.</div></div>`;
}
let tmRaf=0;
function renderTime(){
  const t0=performance.now();
  const {d,m}=S.tm,lc=lang==='en'?'en':lang;
  sl.value=toIdx(d);$('#tmOut').textContent=fd(d);
  const gen=genOf(d,m);$('#tmGen').textContent=`${t('g'+gen)}${d>TODAY?' · simulated future':''}`;
  $$('#tmQuick [data-d]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.d==='today'?TODAY:b.dataset.d)===d));
  $$('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));
  $('#tmMap').innerHTML=mapSVG('tm',d,m,{sel:S.tm.sel,click:1});
  $('#tmGraph').innerHTML=graphSVG(d,m);
  $('#tmCard').innerHTML=cardHTML(S.tm.sel,d,m);$('#tmCard').lang=lc;
  $('#tmChain').innerHTML=chainHTML(S.tm.sel,d,m);$('#tmChain').lang=lc;
  $('#chainTitle').textContent=t('chain');$('#chainTitle').lang=lc;
  $('#tmDoc').innerHTML=docHTML();
  {const gw=$('#tmGraph');if(S.tm.gen!==gen&&gw.scrollWidth>gw.clientWidth+4){gw.scrollLeft=Math.max(0,[20,410,800][gen]/1000*gw.scrollWidth-gw.clientWidth*0.15)}}
  S.tm.gen=gen;
  const ms=performance.now()-t0,n=new Set((CHAINS[GROUP[S.tm.sel]]||[]).filter(c=>c.doc).map(c=>c.doc)).size;
  $('#tmTime').textContent=`Rebuilt in ${ms<1?'under 1':Math.round(ms)} ms from ${n} indexed documents (synthetic sample)`;
  if(['201','202','N57','N58'].includes(S.tm.sel)&&!S.logged12){S.logged12=true;addLog({who:'dlt',route:'statutory',purpose:'adj',parcel:'p12',outcome:'served',fee:'free'})}
}
sl.addEventListener('input',()=>{S.tm.d=toIso(+sl.value);cancelAnimationFrame(tmRaf);tmRaf=requestAnimationFrame(renderTime)});
$('#tmQuick').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;S.tm.d=b.dataset.d==='today'?TODAY:b.dataset.d;renderTime()});
$('#tmTicks').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;S.tm.d=b.dataset.d;renderTime()});
$$('[data-mode]').forEach(b=>b.addEventListener('click',()=>{S.tm.m=b.dataset.mode;renderTime()}));
const tmPick=e=>{
  const pg=e.target.closest('[data-dag]'),ed=e.target.closest('[data-edge]'),dc=e.target.closest('[data-doc]'),sel=e.target.closest('[data-sel]'),jp=e.target.closest('[data-jump]');
  if(ed){const x=EDGES.find(z=>z.id===ed.dataset.edge);S.tm.edge=x.id;S.tm.doc=x.doc;renderTime();return true}
  if(dc){S.tm.doc=dc.dataset.doc;S.tm.edge=null;renderTime();return true}
  if(sel){S.tm.sel=sel.dataset.sel;renderTime();return true}
  if(jp){S.tm.d=jp.dataset.jump;renderTime();return true}
  if(pg&&!pg.classList.contains('ctx')){S.tm.sel=pg.dataset.dag;const c=(CHAINS[GROUP[S.tm.sel]]||[]).filter(c=>c.doc);S.tm.doc=c.length?c[c.length-1].doc:null;S.tm.edge=null;renderTime();return true}
  return false;
};
['#tmMap','#tmGraph','#tmCard','#tmChain'].forEach(s=>{$(s).addEventListener('click',tmPick);$(s).addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&tmPick(e))e.preventDefault()})});

/* ---------- 6. access log ---------- */
const whoName=e=>e.who==='bank'||e.who==='fintech'?REQ[e.who].name:t(e.who);
function renderLog(){
  const lc=lang==='en'?'en':lang,bad=S.badIdx??-1;
  const rows=S.log.map((e,i)=>({e,i})).filter(x=>x.e.parcel==='p12').reverse();
  $('#logTitle').textContent=t('log_title');$('#logTitle').lang=lc;
  $('#logTable').lang=lc;
  $('#logTable').innerHTML=`<thead><tr><th>${esc(t('l_when'))}</th><th>${esc(t('l_who'))}</th><th>${esc(t('l_why'))}</th><th>${esc(t('l_out'))}</th><th>${esc(t('l_hash'))}</th></tr></thead><tbody>${rows.map(({e,i})=>{
    const why=e.outcome==='consent'||e.outcome==='declined'||e.outcome==='withdrawn'?`${REQ[e.req]?REQ[e.req].name:''} · ${t('r_'+e.route)}`:`${t('p_'+e.purpose)} · ${t('r_'+e.route)}`;
    return `<tr class="${bad>=0&&i===bad?'broken':''}"><td>${esc(fdt(e.ts))}${e.sample?` <span class="muted">(${esc(t('sample'))})</span>`:''}</td><td>${esc(whoName(e))}</td><td>${esc(why)}</td><td>${esc(t('o_'+e.outcome))}${e.fee&&e.outcome==='served'?` · ${esc(t(e.fee==='commercial'?'commercial':'free'))}`:''}</td><td class="h">${esc(e.h.slice(0,12))}…</td></tr>`}).join('')}</tbody>`;
  $('#logNote').textContent=`Showing Patta 12. Reads of other pattas go to their own pattadars’ logs. ${S.log.filter(e=>!e.sample).length} entries were added during this visit.`;
  $('#logSample').classList.toggle('hide',S.log.some(e=>e.parcel==='p12'&&!e.sample&&e.who==='bank'));
}
$('#logVerify').addEventListener('click',()=>{
  const bad=verify(),n=S.log.length;S.badIdx=bad;
  $('#logVerdict').innerHTML=bad<0?`<div class="verdict ok">Chain verified: all ${n} entries match their hashes and links.</div>`
    :`<div class="verdict bad">Entry of ${esc(fdt(S.log[bad].ts))} no longer matches its hash. The chain is broken from that entry, so the change shows.</div>`;
  renderLog();
});
$('#logTamper').addEventListener('click',()=>{
  let i=-1;for(let k=S.log.length-1;k>=0;k--){if(S.log[k].parcel==='p12'&&(S.log[k].who==='bank'||S.log[k].who==='dlt'||S.log[k].who==='co')){i=k;break}}
  if(i<0)return;S.tampered={i,who:S.log[i].who};S.log[i].who=S.log[i].who==='bank'?'dlt':'bank';S.badIdx=-1;
  $('#logVerdict').innerHTML=`<div class="verdict bad">Someone quietly changed who made one of the reads. Press “Verify the chain”.</div>`;
  $('#logTamper').classList.add('hide');$('#logRestore').classList.remove('hide');renderLog();
});
$('#logRestore').addEventListener('click',()=>{if(S.tampered){S.log[S.tampered.i].who=S.tampered.who;S.tampered=null}S.badIdx=-1;$('#logVerdict').innerHTML='';$('#logTamper').classList.remove('hide');$('#logRestore').classList.add('hide');renderLog()});
$('#logSample').addEventListener('click',()=>{
  const k='bank:p12';
  addLog({who:'bank',route:'commercial',purpose:'credit',parcel:'p12',outcome:'public',fee:'commercial'});
  if(S.consent[k]!=='granted'){S.consent[k]='granted';S.receipt[k]={no:'CR-'+sha256(k+stamp()).slice(0,4).toUpperCase(),until:addDays(TODAY,30),at:stamp(),ch:'app'};addLog({who:'you',route:'app',purpose:'credit',parcel:'p12',outcome:'consent',req:'bank'})}
  addLog({who:'bank',route:'commercial',purpose:'credit',parcel:'p12',outcome:'served',fee:'commercial'});
  addLog({who:'dlt',route:'statutory',purpose:'adj',parcel:'p12',outcome:'served',fee:'free'});
  renderLog();
});

/* ---------- 7. safeguard ---------- */
const SGP=Array.from({length:12},(_,i)=>{const c=i%4,r=Math.floor(i/4);return{dag:String(201+i),x:28+c*138,y:30+r*100}});
function sgMap(){
  return `<svg viewBox="0 0 600 340" role="group" aria-label="Synthetic tribal block with flagged parcels">
    <defs><pattern id="h-sg" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" class="hatchl"/></pattern></defs>
    <rect x="14" y="16" width="572" height="314" rx="6" class="blk" style="fill:url(#h-sg)"/>
    ${SGP.map(p=>{const own=p.dag==='201'||p.dag==='202';return `<g><rect x="${p.x}" y="${p.y}" width="126" height="86" rx="6" class="plot ${S.sg.hits.includes(p.dag)?'hit':''} ${own?'sel':''}"/><text class="mpre" x="${p.x+63}" y="${p.y+(own?24:32)}" text-anchor="middle">${esc(t('dag'))}</text><text class="mnum" x="${p.x+63}" y="${p.y+(own?52:60)}" text-anchor="middle">${esc(num(p.dag))}</text>${own?`<text class="msub" x="${p.x+63}" y="${p.y+74}" text-anchor="middle">${esc(t('patta')+' '+num(12))}</text>`:''}</g>`}).join('')}
  </svg>`;
}
function renderSafeguard(){
  $('#sgMap').innerHTML=sgMap();
  $('#sgCount').textContent=S.sg.count;$('#sgMeter').style.width=Math.min(100,S.sg.count/5*100)+'%';
  const tri=['en','as','bn'].map(l=>{const sv=lang;lang=l;const h=`<div class="caution" lang="${l}"><i aria-hidden="true"></i><div><b>${esc(t('caution_t'))}</b><br>${esc(t('caution_b'))}</div></div>`;lang=sv;return h}).join('');
  const who=[['DLRS and District Commissioner',S.sg.alert?'Alerted':'Not alerted',S.sg.alert?'bad':'info'],['Builder key X-19',S.sg.alert?'Warned; under DLRS review':'Active',S.sg.alert?'stop':'info'],['Pattadars of queried parcels',S.sg.alert||S.sg.lawful?'See each read in their log':'Nothing to see yet','info'],['District Land Tribunal','Not alerted: decides cases filed before it','info']];
  $('#sgSide').innerHTML=`<p class="small" style="margin:0"><b>Caution label, as every view carries it</b></p>${tri}`;
  $('#sgWho').innerHTML=who.map(([a,b,c])=>`<div><b>${a}</b><span class="chip ${c}">${b}</span></div>`).join('');
  $('#sgBad').disabled=S.sg.running||S.sg.alert;$('#sgLawful').disabled=S.sg.running;
}
$('#sgLawful').addEventListener('click',()=>{
  S.sg.lawful=true;S.sg.hits=['201'];renderSafeguard();
  addLog({who:'bank',route:'commercial',purpose:'credit',parcel:'p12',outcome:cstate('bank','p12')==='granted'?'served':'public',fee:'commercial'});
  $('#sgOut').innerHTML=`<div class="card"><h3 style="font-size:17px">Lawful query: no alert</h3><p class="small" style="margin:0">Demo Bank A read Patta 12 (Dag 201) for a loan check${cstate('bank','p12')==='granted'?' with the pattadar’s consent':', public fields only until the pattadar consents'}. The view carries the caution label. One query on one parcel, within the key’s declared purpose, raises nothing.</p></div>`;
  setTimeout(()=>{S.sg.hits=[];if(S.cur==='safeguard')renderSafeguard()},900);
});
$('#sgBad').addEventListener('click',()=>{
  if(S.sg.running||S.sg.alert)return;S.sg.running=true;S.sg.count=0;S.sg.hits=[];$('#sgOut').innerHTML='';renderSafeguard();
  const seq=['203','206','201','209','211'],start=new Date();let i=0;
  const step=()=>{
    if(S.cur!=='safeguard'){S.sg.running=false;return}
    S.sg.hits=[seq[i]];S.sg.count=i+1;renderSafeguard();
    if(seq[i]==='201')addLog({who:'x19',route:'commercial',purpose:'svc',parcel:'p12',outcome:'flag',fee:'commercial'});
    i++;
    if(i<seq.length){setTimeout(step,reduced?0:520);return}
    S.sg.running=false;S.sg.alert=true;S.sg.hits=seq.slice();renderSafeguard();
    $('#sgOut').innerHTML=`<div class="alert"><h3>Alert sent to DLRS and the District Commissioner</h3>
      <dl><dt>Key</dt><dd>Builder key X-19, an admitted builder</dd><dt>Pattern</dt><dd>5 flagged parcels in under 3 minutes (trigger: 5 within 24 hours)</dd>
      <dt>Purpose</dt><dd>Declared citizen service, but no pattadar request attached: out of purpose</dd><dt>Parcels</dt><dd>Dags ${seq.join(', ')} in a protected tribal block</dd>
      <dt>Under the Order</dt><dd>A warning to the builder and a DLRS review of the key. Penalties rise with severity: warning, suspension, removal, referral to the Data Protection Board, with appeal to the Department</dd>
      <dt>Pattadars</dt><dd>Each sees these reads in their access log</dd></dl>
      <p style="margin:10px 0 0;font-size:14px">The District Commissioner is told because some transfers in belts and blocks need the District Commissioner’s permission. Land cases go to the District Land Tribunal, which is not alerted.</p></div>`;
  };
  step();
});
$('#sgReset').addEventListener('click',()=>{S.sg={count:0,hits:[],alert:false,running:false,lawful:false};$('#sgOut').innerHTML='';renderSafeguard()});

/* ---------- start ---------- */
renderWho();
go(location.hash.slice(1)||'problem');
