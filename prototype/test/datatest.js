const fs=require('fs'),crypto=require('crypto');
global.matchMedia=()=>({matches:false});global.document={};
eval(fs.readFileSync(__dirname+'/../src/part2.js','utf8')+`
;globalThis.__x={sha256,status,q,uniq,exists,holders,t,num,fd,ha,setLang:l=>{lang=l},RS}`);
const X=globalThis.__x;
for(const s of ['','abc','Junu B.|served|2026-12-13T10:00','x'.repeat(1000),'অসমীয়া ৰচিদ']){
  const ok=X.sha256(s)===crypto.createHash('sha256').update(s,'utf8').digest('hex');
  console.log('sha256', JSON.stringify(s.slice(0,20)), ok?'OK':'MISMATCH');
}
const cases=[['310','2005-01-01','stood','ok'],['310','2005-01-01','knew','bad'],['310','2010-01-01','stood','bad'],['310','2013-01-01','knew','bad'],
['N41','2027-12-01','stood','ok'],['N42','2027-12-01','stood','bad'],['N43','2027-12-01','stood','gap'],['120','2004-07-01','knew','ok'],['201','2005-01-01','stood','ok']];
for(const [dag,d,m,exp] of cases){const s=X.status(dag,d,m);console.log(dag,d,m,'->',s.c,s.c===exp?'':'  EXPECTED '+exp, s.why.map(w=>w.k+':'+(w.fs?X.uniq(w.fs).join('/'):'')).join(' '))}
console.log('120 area 2004-07-01 knew:',X.uniq(X.q('120','area','2004-07-01','knew')),' stood:',X.uniq(X.q('120','area','2004-07-01','stood')));
console.log('310 exists 2004-07-01 knew/stood:',X.exists('310','2004-07-01','knew'),X.exists('310','2004-07-01','stood'));
console.log('holders P12 2005 stood:',X.holders('12','2005-01-01','stood'),' 2001-06-01 knew:',X.holders('12','2001-06-01','knew'),' stood:',X.holders('12','2001-06-01','stood'));
X.setLang('as');console.log('AS:',X.fd('2005-01-01'),X.ha(0.7),X.t('caution_t'));
X.setLang('bn');console.log('BN:',X.fd('2027-12-01'),X.ha(1.1),X.t('not_cert'));
