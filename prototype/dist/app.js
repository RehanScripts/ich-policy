{
/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad=n=>String(n).padStart(2,'0');
const nowD=new Date();
const TODAY=`${nowD.getFullYear()}-${pad(nowD.getMonth()+1)}-${pad(nowD.getDate())}`;
const stamp=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`};
const addDays=(iso,n)=>{const d=new Date(iso+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};

/* ---------- language ---------- */
const I18N={
en:{rec_title:'Rebuilt record',date:'Date',village:'Village',village_name:'S-1 (synthetic)',dag:'Dag',new_dag:'New Dag',patta:'Patta',area:'Area',ha:'ha',ha_s:'ha',holders:'Pattadars',pattadar:'Pattadar',
co_masked:'Co-holders on record: yes, identities masked',co_more:'Co-holder on record: 1 more, identity masked',restricted:'Restricted: needs the pattadar’s consent',charges:'Charges or mortgages',none_rec:'None recorded',reliability:'Reliability',
ok:'Source-linked',gap:'Gap',bad:'Contradiction',not_cert:'Not a certified record',data_asof:'Data as of',fee:'Fee',free:'Free',commercial:'Commercial per-query fee',log_ref:'Log entry',
caution_t:'Caution: protected tribal belt or block',caution_b:'This parcel lies in a belt or block notified under Chapter X of the Assam Land and Revenue Regulation, 1886. Transfer restrictions may apply. This label does not decide legality.',
chain:'Chain of events',effective:'effective',recorded:'recorded',not_exist:'did not exist on this date',see:'See',stood:'as the record stood',knew:'as the Department knew it then',
k_register:'Jamabandi',k_partition:'Partition order',k_mutation:'Mutation order',k_correction:'Correction order',k_crosswalk:'Resurvey crosswalk entry',k_overlay:'Map overlay only',k_inherit:'Inheritance mutation',k_missing:'Missing document',k_entry:'Jamabandi entry',
dec_bad:'Sources disagree. Both are shown side by side and sent to the Circle Officer, who decides. The software never chooses.',dec_gap:'A document is missing, and we name it. Pilot lenders fall back to Circle Office verification rather than rejecting on this ground alone.',dec_ok:'Every link cites a register entry, order or crosswalk entry, and the areas reconcile.',
missing:'Missing',area_check:'Area check',corrected:'Corrected by C-8/2012: recorded {r}, effective {e}.',
g0:'1996 record',g1:'After partition (2004)',g2:'After resurvey (sample)',
app_name:'My Land Record',c_req:'Consent request',c_from:'From',c_purpose:'Purpose',c_credit:'Loan check (credit)',c_fields:'Fields',c_f1:'Your name as pattadar',c_f2:'Dags and area',c_f3:'Record as on {d}',c_f4:'Charge or mortgage flags',c_until:'Valid until',c_not:'Not shared: your co-holder’s details',
approve:'Approve',decline:'Decline',withdraw:'Withdraw consent',s_active:'Consent active',s_declined:'You declined. The bank sees public fields only.',s_withdrawn:'Consent withdrawn. Access stopped.',
receipt:'Consent receipt',r_no:'Receipt no.',r_at:'Printed at',csc_name:'CSC, Circle C (synthetic)',r_req:'Requester',r_how:'To withdraw: at any CSC or in the app. Access stops at once; data is deleted under published retention rules and lawful duties.',r_keep:'Keep this receipt.',
log_title:'Who looked at my record',l_when:'When',l_who:'Who',l_why:'Purpose and route',l_out:'Outcome',l_hash:'Chain hash',
o_served:'Served',o_public:'Public fields only',o_blocked:'Blocked: consent withdrawn',o_flag:'Flagged to the District Commissioner',o_consent:'Consent given',o_withdrawn:'Consent withdrawn',o_declined:'Consent declined',sample:'sample',
r_statutory:'statutory',r_own:'own record',r_commercial:'commercial key',r_app:'in the app',r_csc:'at a CSC',p_credit:'credit',p_adj:'adjudication',p_own:'own record',p_svc:'citizen service',p_disc:'discrepancy check',
you:'You',dlt:'District Land Tribunal',x19:'Builder key X-19',co:'Circle Office',bank:'Demo Bank A',fintech:'Demo Fintech B'},
as:{rec_title:'পুনৰ্গঠিত নথি',date:'তাৰিখ',village:'গাঁও',village_name:'এছ-১ (নমুনা)',dag:'দাগ',new_dag:'নতুন দাগ',patta:'পট্টা',area:'কালি',ha:'হেক্টৰ',ha_s:'হে.',holders:'পট্টাদাৰ',pattadar:'পট্টাদাৰ',
co_masked:'সহ-পট্টাদাৰ আছে: হয়, পৰিচয় গোপন ৰখা হৈছে',co_more:'আৰু এজন সহ-পট্টাদাৰ আছে, পৰিচয় গোপন',restricted:'সীমিত: পট্টাদাৰৰ সন্মতি লাগিব',charges:'বন্ধক বা চাৰ্জ',none_rec:'কোনো লিপিবদ্ধ নাই',reliability:'বিশ্বাসযোগ্যতা',
ok:'উৎস-সংযুক্ত',gap:'ফাঁক',bad:'অসংগতি',not_cert:'প্ৰমাণিত নথি নহয়',data_asof:'তথ্যৰ সময়',fee:'মাচুল',free:'বিনামূলীয়া',commercial:'প্ৰতি প্ৰশ্নত বাণিজ্যিক মাচুল',log_ref:'লগ এণ্ট্ৰি',
caution_t:'সতৰ্কবাণী: সংৰক্ষিত জনজাতীয় বেল্ট বা ব্লক',caution_b:'এই মাটিখণ্ড অসম ভূমি আৰু ৰাজহ নিয়ন্ত্ৰণ, ১৮৮৬-ৰ দশম অধ্যায়ৰ অধীনত জাননী দিয়া বেল্ট বা ব্লকত অৱস্থিত। হস্তান্তৰত বাধা প্ৰযোজ্য হ’ব পাৰে। এই লেবেলে বৈধতা নিৰ্ধাৰণ নকৰে।',
chain:'ঘটনাক্ৰম',effective:'কাৰ্যকৰী',recorded:'লিপিবদ্ধ',not_exist:'এই তাৰিখত নাছিল',see:'চাওক',stood:'নথি যেনেকৈ আছিল',knew:'তেতিয়া বিভাগে যি জানিছিল',
k_register:'জমাবন্দী',k_partition:'বিভাজন আদেশ',k_mutation:'নামজাৰী আদেশ',k_correction:'সংশোধন আদেশ',k_crosswalk:'পুনৰ জৰীপৰ সংযোগ এণ্ট্ৰি',k_overlay:'কেৱল মানচিত্ৰ মিলোৱা',k_inherit:'উত্তৰাধিকাৰ নামজাৰী',k_missing:'অনুপস্থিত নথি',k_entry:'জমাবন্দী এণ্ট্ৰি',
dec_bad:'উৎসসমূহ একমত নহয়। দুয়োটা কাষে কাষে দেখুওৱা হৈছে আৰু চক্ৰ বিষয়াৰ ওচৰলৈ পঠোৱা হৈছে; তেওঁহে সিদ্ধান্ত লয়। ছফ্টৱেৰে কেতিয়াও বাছনি নকৰে।',dec_gap:'এখন নথি নাই, আৰু আমি তাৰ নাম উল্লেখ কৰিছোঁ। পাইলট ঋণদাতাসকলে কেৱল এই কাৰণত নাকচ নকৰি চক্ৰ কাৰ্যালয়ৰ পৰীক্ষালৈ যায়।',dec_ok:'প্ৰতিটো সংযোগে পঞ্জীৰ এণ্ট্ৰি, আদেশ বা সংযোগ এণ্ট্ৰি উল্লেখ কৰে, আৰু কালি মিলে।',
missing:'নাই',area_check:'কালিৰ মিল',corrected:'C-8/2012 দ্বাৰা সংশোধিত: লিপিবদ্ধ {r}, কাৰ্যকৰী {e}।',
g0:'১৯৯৬ৰ নথি',g1:'বিভাজনৰ পিছত (২০০৪)',g2:'পুনৰ জৰীপৰ পিছত (নমুনা)',
app_name:'মোৰ মাটিৰ নথি',c_req:'সন্মতিৰ অনুৰোধ',c_from:'প্ৰেৰক',c_purpose:'উদ্দেশ্য',c_credit:'ঋণৰ বাবে পৰীক্ষা',c_fields:'তথ্য',c_f1:'পট্টাদাৰ হিচাপে আপোনাৰ নাম',c_f2:'দাগ আৰু কালি',c_f3:'{d} তাৰিখৰ নথি',c_f4:'বন্ধক বা চাৰ্জৰ তথ্য',c_until:'বৈধতাৰ ম্যাদ',c_not:'শ্বেয়াৰ নহয়: সহ-পট্টাদাৰৰ তথ্য',
approve:'অনুমতি দিয়ক',decline:'নাকচ কৰক',withdraw:'সন্মতি প্ৰত্যাহাৰ কৰক',s_active:'সন্মতি সক্ৰিয়',s_declined:'আপুনি নাকচ কৰিলে। বেংকে কেৱল ৰাজহুৱা তথ্য দেখিব।',s_withdrawn:'সন্মতি প্ৰত্যাহাৰ কৰা হ’ল। প্ৰৱেশ বন্ধ।',
receipt:'সন্মতিৰ ৰচিদ',r_no:'ৰচিদ নং',r_at:'প্ৰিণ্ট কৰা স্থান',csc_name:'চি.এছ.চি., ৰাজহ চক্ৰ চি (নমুনা)',r_req:'অনুৰোধকাৰী',r_how:'প্ৰত্যাহাৰ কেনেকৈ কৰিব: যিকোনো চি.এছ.চি.ত বা এপত। প্ৰৱেশ তৎক্ষণাত বন্ধ হয়; প্ৰকাশিত নিয়ম আৰু আইনী দায়িত্ব অনুসৰি তথ্য মচি পেলোৱা হয়।',r_keep:'এই ৰচিদখন সযতনে ৰাখক।',
log_title:'মোৰ নথি কোনে চালে',l_when:'কেতিয়া',l_who:'কোনে',l_why:'উদ্দেশ্য আৰু পথ',l_out:'ফলাফল',l_hash:'শৃংখল হেশ্ব',
o_served:'প্ৰদান কৰা হ’ল',o_public:'কেৱল ৰাজহুৱা তথ্য',o_blocked:'অৱৰুদ্ধ: সন্মতি প্ৰত্যাহাৰ',o_flag:'জিলা আয়ুক্তলৈ সতৰ্কবাৰ্তা',o_consent:'সন্মতি দিয়া হ’ল',o_withdrawn:'সন্মতি প্ৰত্যাহাৰ',o_declined:'সন্মতি নাকচ',sample:'নমুনা',
r_statutory:'বিধিবদ্ধ',r_own:'নিজৰ নথি',r_commercial:'বাণিজ্যিক চাবি',r_app:'এপত',r_csc:'চি.এছ.চি.ত',p_credit:'ঋণ',p_adj:'বিচাৰ',p_own:'নিজৰ নথি',p_svc:'নাগৰিক সেৱা',p_disc:'অমিল পৰীক্ষা',
you:'আপুনি',dlt:'জিলা ভূমি ন্যায়াধিকৰণ',x19:'নিৰ্মাতা চাবি X-19',co:'চক্ৰ কাৰ্যালয়',bank:'Demo Bank A',fintech:'Demo Fintech B'},
bn:{rec_title:'পুনর্গঠিত রেকর্ড',date:'তারিখ',village:'গ্রাম',village_name:'এস-১ (নমুনা)',dag:'দাগ',new_dag:'নতুন দাগ',patta:'পাট্টা',area:'পরিমাণ',ha:'হেক্টর',ha_s:'হে.',holders:'পাট্টাদার',pattadar:'পাট্টাদার',
co_masked:'সহ-পাট্টাদার আছেন: হ্যাঁ, পরিচয় গোপন রাখা হয়েছে',co_more:'আরও একজন সহ-পাট্টাদার আছেন, পরিচয় গোপন',restricted:'সীমিত: পাট্টাদারের সম্মতি প্রয়োজন',charges:'বন্ধক বা চার্জ',none_rec:'কোনো নথিভুক্ত নেই',reliability:'নির্ভরযোগ্যতা',
ok:'উৎস-সংযুক্ত',gap:'ফাঁক',bad:'অসংগতি',not_cert:'প্রত্যয়িত রেকর্ড নয়',data_asof:'তথ্যের সময়',fee:'ফি',free:'বিনামূল্যে',commercial:'প্রতি অনুসন্ধানে বাণিজ্যিক ফি',log_ref:'লগ এন্ট্রি',
caution_t:'সতর্কতা: সংরক্ষিত উপজাতীয় বেল্ট বা ব্লক',caution_b:'এই জমি আসাম ভূমি ও রাজস্ব প্রবিধান, ১৮৮৬-এর দশম অধ্যায়ের অধীনে বিজ্ঞাপিত বেল্ট বা ব্লকে অবস্থিত। হস্তান্তরে বিধিনিষেধ প্রযোজ্য হতে পারে। এই লেবেল বৈধতা নির্ধারণ করে না।',
chain:'ঘটনাক্রম',effective:'কার্যকর',recorded:'নথিভুক্ত',not_exist:'এই তারিখে ছিল না',see:'দেখুন',stood:'রেকর্ড যেমন ছিল',knew:'তখন বিভাগ যা জানত',
k_register:'জমাবন্দি',k_partition:'বিভাজন আদেশ',k_mutation:'নামজারি আদেশ',k_correction:'সংশোধন আদেশ',k_crosswalk:'পুনর্জরিপের সংযোগ এন্ট্রি',k_overlay:'শুধু মানচিত্র মেলানো',k_inherit:'উত্তরাধিকার নামজারি',k_missing:'অনুপস্থিত নথি',k_entry:'জমাবন্দি এন্ট্রি',
dec_bad:'উৎসগুলি একমত নয়। দুটিই পাশাপাশি দেখানো হয়েছে এবং সার্কেল অফিসারের কাছে পাঠানো হয়েছে; তিনিই সিদ্ধান্ত নেন। সফটওয়্যার কখনও বেছে নেয় না।',dec_gap:'একটি নথি নেই, এবং আমরা তার নাম উল্লেখ করছি। পাইলট ঋণদাতারা শুধু এই কারণে প্রত্যাখ্যান না করে সার্কেল অফিসের যাচাইয়ে যান।',dec_ok:'প্রতিটি সংযোগ রেজিস্টারের এন্ট্রি, আদেশ বা সংযোগ এন্ট্রির উল্লেখ করে, এবং পরিমাণ মিলে যায়।',
missing:'নেই',area_check:'পরিমাণ মিলানো',corrected:'C-8/2012 দ্বারা সংশোধিত: নথিভুক্ত {r}, কার্যকর {e}।',
g0:'১৯৯৬-এর রেকর্ড',g1:'বিভাজনের পরে (২০০৪)',g2:'পুনর্জরিপের পরে (নমুনা)',
app_name:'আমার জমির রেকর্ড',c_req:'সম্মতির অনুরোধ',c_from:'প্রেরক',c_purpose:'উদ্দেশ্য',c_credit:'ঋণের জন্য যাচাই',c_fields:'তথ্য',c_f1:'পাট্টাদার হিসেবে আপনার নাম',c_f2:'দাগ ও পরিমাণ',c_f3:'{d} তারিখের রেকর্ড',c_f4:'বন্ধক বা চার্জের তথ্য',c_until:'বৈধতার মেয়াদ',c_not:'শেয়ার হবে না: সহ-পাট্টাদারের তথ্য',
approve:'অনুমতি দিন',decline:'প্রত্যাখ্যান করুন',withdraw:'সম্মতি প্রত্যাহার করুন',s_active:'সম্মতি সক্রিয়',s_declined:'আপনি প্রত্যাখ্যান করেছেন। ব্যাংক শুধু সাধারণ তথ্য দেখবে।',s_withdrawn:'সম্মতি প্রত্যাহার করা হয়েছে। প্রবেশাধিকার বন্ধ।',
receipt:'সম্মতির রসিদ',r_no:'রসিদ নং',r_at:'মুদ্রণের স্থান',csc_name:'সি.এস.সি., রাজস্ব চক্র সি (নমুনা)',r_req:'অনুরোধকারী',r_how:'কীভাবে প্রত্যাহার করবেন: যেকোনো সি.এস.সি-তে বা অ্যাপে। প্রবেশাধিকার সঙ্গে সঙ্গে বন্ধ হয়; প্রকাশিত নিয়ম ও আইনি দায়িত্ব অনুযায়ী তথ্য মুছে ফেলা হয়।',r_keep:'এই রসিদটি রেখে দিন।',
log_title:'আমার রেকর্ড কে দেখেছে',l_when:'কখন',l_who:'কে',l_why:'উদ্দেশ্য ও পথ',l_out:'ফলাফল',l_hash:'শৃঙ্খল হ্যাশ',
o_served:'দেওয়া হয়েছে',o_public:'শুধু সাধারণ তথ্য',o_blocked:'অবরুদ্ধ: সম্মতি প্রত্যাহার',o_flag:'জেলা কমিশনারকে সতর্কবার্তা',o_consent:'সম্মতি দেওয়া হয়েছে',o_withdrawn:'সম্মতি প্রত্যাহার',o_declined:'সম্মতি প্রত্যাখ্যান',sample:'নমুনা',
r_statutory:'বিধিবদ্ধ',r_own:'নিজের রেকর্ড',r_commercial:'বাণিজ্যিক কী',r_app:'অ্যাপে',r_csc:'সি.এস.সি-তে',p_credit:'ঋণ',p_adj:'বিচার',p_own:'নিজের রেকর্ড',p_svc:'নাগরিক পরিষেবা',p_disc:'অমিল যাচাই',
you:'আপনি',dlt:'জেলা ভূমি ট্রাইব্যুনাল',x19:'নির্মাতা কী X-19',co:'সার্কেল অফিস',bank:'Demo Bank A',fintech:'Demo Fintech B'}
};
let lang='en';
const t=(k,vars)=>{let s=(I18N[lang]&&I18N[lang][k])??I18N.en[k]??k;if(vars)for(const v in vars)s=s.replace('{'+v+'}',vars[v]);return s};
const DIG='০১২৩৪৫৬৭৮৯';
const num=v=>{const s=typeof v==='number'?(Number.isInteger(v)?String(v):String(v)):String(v);return lang==='en'?s:s.replace(/\d/g,d=>DIG[d])};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fd=iso=>{if(!iso||iso==='0000')return lang==='en'?'1996 or earlier':num('১৯৯৬')+(lang==='as'?' বা তাৰ আগতে':' বা তার আগে');const [y,m,d]=iso.slice(0,10).split('-');return lang==='en'?`${+d} ${MON[+m-1]} ${y}`:num(`${d}-${m}-${y}`)};
const fdt=ts=>{const [d,tm]=ts.split('T');return `${fd(d)}${tm?', '+num(tm):''}`};
const ha=v=>`${num(v)} ${t('ha')}`;

/* ---------- synthetic village S-1 ---------- */
const RS='2027-07-01', AFTER='2027-12-01', MIN='1996-01-01', MAX='2027-12-31';
// [dag, attribute, value, effective from, effective to, recorded, superseded, source]
const RAW=[
['120','ex',1,'0000',RS,'1996-01-01',null,'J-1996'],['121','ex',1,'0000',RS,'1996-01-01',null,'J-1996'],['122','ex',1,'0000',RS,'1996-01-01',null,'J-1996'],
['201','ex',1,'0000',RS,'1996-01-01',null,'J-1996'],['202','ex',1,'0000',RS,'1996-01-01',null,'J-1996'],
['310','ex',1,'2004-06-15',RS,'2004-09-01',null,'P-17/2004'],
['N41','ex',1,RS,null,RS,null,'CW-0412'],['N42','ex',1,RS,null,RS,null,'CW-0413'],['N43','ex',1,RS,null,RS,null,'OVL-43'],['N57','ex',1,RS,null,RS,null,'CW-0501'],['N58','ex',1,RS,null,RS,null,'CW-0502'],
['120','patta','45','0000',RS,'1996-01-01',null,'J-1996'],['121','patta','45','0000',RS,'1996-01-01',null,'J-1996'],['122','patta','63','0000',RS,'1996-01-01',null,'J-1996'],
['201','patta','12','0000',RS,'1996-01-01',null,'J-1996'],['202','patta','12','0000',RS,'1996-01-01',null,'J-1996'],
['310','patta','88','2004-06-15',RS,'2004-09-01',null,'P-17/2004'],['310','patta','91','2009-03-10',RS,'2009-03-20',null,'M-52/2009'],['310','patta','88','2009-03-10',RS,'2010-01-01',null,'J-2010'],
['N41','patta','45',RS,null,RS,null,'CW-0412'],['N42','patta','88',RS,null,RS,null,'CW-0413'],['N42','patta','91',RS,null,RS,null,'M-52/2009'],['N43','patta','63',RS,null,RS,null,'OVL-43'],['N57','patta','12',RS,null,RS,null,'CW-0501'],['N58','patta','12',RS,null,RS,null,'CW-0502'],
['120','area',1.2,'0000',null,'1996-01-01','2004-09-01','J-1996'],['120','area',1.2,'0000','2004-06-15','2004-09-01',null,'J-1996'],['120','area',0.7,'2004-06-15',RS,'2004-09-01',null,'P-17/2004'],
['121','area',0.4,'0000',RS,'1996-01-01',null,'J-1996'],['122','area',0.9,'0000',RS,'1996-01-01',null,'J-1996'],['201','area',2.5,'0000',RS,'1996-01-01',null,'J-1996'],['202','area',3.5,'0000',RS,'1996-01-01',null,'J-1996'],
['310','area',0.6,'2004-06-15',RS,'2004-09-01','2012-08-01','J-2004'],['310','area',0.5,'2004-06-15',RS,'2004-09-01',null,'P-17/2004'],['310','area',0.5,'2004-06-15',RS,'2012-08-01',null,'C-8/2012'],
['N41','area',1.1,RS,null,RS,null,'CW-0412'],['N42','area',0.5,RS,null,RS,null,'CW-0413'],['N43','area',0.9,RS,null,RS,null,'OVL-43'],['N57','area',2.5,RS,null,RS,null,'CW-0501'],['N58','area',3.5,RS,null,RS,null,'CW-0502']
];
const F=RAW.map(([dag,a,v,from,to,rec,recEnd,src])=>({dag,a,v,from,to,rec,recEnd,src}));
// holders per patta, same two-date scheme
const PH={
'45':[[['Hari D.'],'0000',null,'1996-01-01',null,'J-1996']],
'63':[[['Rupa K.'],'0000',null,'1996-01-01',null,'J-1996']],
'88':[[['Bina D.'],'2004-06-15',null,'2004-09-01',null,'P-17/2004']],
'91':[[['Anil S.'],'2009-03-10',null,'2009-03-20',null,'M-52/2009']],
'12':[[['Kamal B.'],'0000',null,'1996-01-01','2001-07-15','J-1996'],[['Kamal B.'],'0000','2001-05-02','2001-07-15',null,'J-1996'],[['Junu B.','Mridul B.'],'2001-05-02',null,'2001-07-15',null,'I-9/2001']]
};
const live=(f,d,m)=>f.from<=d&&(!f.to||d<f.to)&&(m==='stood'?!f.recEnd:(f.rec<=d&&(!f.recEnd||d<f.recEnd)));
const q=(dag,a,d,m)=>F.filter(f=>f.dag===dag&&f.a===a&&live(f,d,m));
const exists=(dag,d,m)=>q(dag,'ex',d,m).length>0;
const uniq=fs=>[...new Set(fs.map(f=>f.v))];
const holders=(patta,d,m)=>{const r=(PH[patta]||[]).map(([v,from,to,rec,recEnd,src])=>({v,from,to,rec,recEnd,src})).filter(f=>live(f,d,m));return r.length?r[0].v:[]};
function status(dag,d,m){
  const p=q(dag,'patta',d,m),a=q(dag,'area',d,m),why=[];
  if(uniq(p).length>1)why.push({k:'patta',fs:p});
  if(uniq(a).length>1)why.push({k:'area',fs:a});
  if(why.length)return{c:'bad',why};
  if(dag==='N43')return{c:'gap',why:[{k:'missing'}]};
  return{c:'ok',why:[]};
}
const isTribal=dag=>['201','202','N57','N58'].includes(dag);
const dagLabel=dag=>dag[0]==='N'?`${t('new_dag')} ${num(dag.slice(1))}`:`${t('dag')} ${num(dag)}`;

/* source documents: transcriptions of synthetic scans */
const DOCS={
'J-1996':{k:'k_register',title:'Jamabandi register, Village S-1, 1996',orig:'জমাবন্দী পঞ্জী',eff:'1996-01-01',rec:'1996-01-01',lines:['Patta 45: Dag 120 (1.2 ha), Dag 121 (0.4 ha). Pattadar: Hari D.','Patta 63: Dag 122 (0.9 ha). Pattadar: Rupa K.','Patta 12: Dag 201 (2.5 ha), Dag 202 (3.5 ha). Pattadar: Kamal B.']},
'I-9/2001':{k:'k_inherit',title:'Mutation order I-9/2001 (inheritance)',orig:'উত্তৰাধিকাৰ নামজাৰী',eff:'2001-05-02',rec:'2001-07-15',lines:['Patta 12: recorded pattadar Kamal B. deceased.','Heirs entered as co-holders: Junu B., Mridul B.','Area unchanged: 6.0 ha (Dags 201, 202).']},
'P-17/2004':{k:'k_partition',title:'Partition order P-17/2004',orig:'বিভাজন আদেশ',eff:'2004-06-15',rec:'2004-09-01',lines:['Dag 120 (1.2 ha, Patta 45) partitioned.','0.7 ha remains Dag 120, Patta 45 (Hari D.).','0.5 ha becomes new Dag 310, Patta 88 (Bina D.).']},
'J-2004':{k:'k_entry',title:'Jamabandi entry after partition, 2004',orig:'জমাবন্দী এণ্ট্ৰি',eff:'2004-06-15',rec:'2004-09-01',lines:['Dag 120: 0.7 ha, Patta 45.','Dag 310: 0.6 ha, Patta 88 (as entered).','Area check fails: 0.7 + 0.6 = 1.3, but the parent dag was 1.2 ha.']},
'M-52/2009':{k:'k_mutation',title:'Mutation order M-52/2009 (sale)',orig:'নামজাৰী আদেশ',eff:'2009-03-10',rec:'2009-03-20',lines:['Dag 310 (0.5 ha) transferred.','From Patta 88 (Bina D.) to Patta 91 (Anil S.).']},
'J-2010':{k:'k_register',title:'Jamabandi register, 2010 copy',orig:'জমাবন্দী পঞ্জী',eff:'2010-01-01',rec:'2010-01-01',lines:['Dag 310: Patta 88 (Bina D.).','Mutation M-52/2009 not carried into the register.']},
'C-8/2012':{k:'k_correction',title:'Correction order C-8/2012',orig:'সংশোধন আদেশ',eff:'2004-06-15',rec:'2012-08-01',lines:['Dag 310 area corrected from 0.6 ha to 0.5 ha.','Effective from 15 Jun 2004, the date of partition.','Decided by the Circle Officer after the area check failed.']},
'CW-0412':{k:'k_crosswalk',title:'Resurvey crosswalk entry CW-0412',orig:'সংযোগ এণ্ট্ৰি',eff:RS,rec:RS,sim:1,lines:['Old Dag 120 (0.7 ha) + old Dag 121 (0.4 ha) → New Dag 41 (1.1 ha).','Area check: 0.7 + 0.4 = 1.1.','Evidence: field sheet 7, map overlay, both in Patta 45.']},
'CW-0413':{k:'k_crosswalk',title:'Resurvey crosswalk entry CW-0413',orig:'সংযোগ এণ্ট্ৰি',eff:RS,rec:RS,sim:1,lines:['Old Dag 310 (0.5 ha) → New Dag 42 (0.5 ha).','Patta carried from the Jamabandi: 88.','Flag: mutation order M-52/2009 names Patta 91.']},
'OVL-43':{k:'k_overlay',title:'Map overlay comparison for New Dag 43',orig:'মানচিত্ৰ মিলোৱা',eff:RS,rec:RS,sim:1,lines:['Old Dag 122 boundary overlaps New Dag 43.','No crosswalk entry or order recorded for this link.','Status: possible link only.']},
'CW-0501':{k:'k_crosswalk',title:'Resurvey crosswalk entry CW-0501',orig:'সংযোগ এণ্ট্ৰি',eff:RS,rec:RS,sim:1,lines:['Old Dag 201 (2.5 ha) → New Dag 57 (2.5 ha), Patta 12.']},
'CW-0502':{k:'k_crosswalk',title:'Resurvey crosswalk entry CW-0502',orig:'সংযোগ এণ্ট্ৰি',eff:RS,rec:RS,sim:1,lines:['Old Dag 202 (3.5 ha) → New Dag 58 (3.5 ha), Patta 12.']}
};
/* lineage: nodes per generation, links cite a document */
const NODES=[
{id:'120a',dag:'120',g:0,x:20,y:44},{id:'121a',dag:'121',g:0,x:20,y:150},{id:'122a',dag:'122',g:0,x:20,y:256},
{id:'310',dag:'310',g:1,x:410,y:8},{id:'120b',dag:'120',g:1,x:410,y:92},{id:'121b',dag:'121',g:1,x:410,y:176},{id:'122b',dag:'122',g:1,x:410,y:256},
{id:'N42',dag:'N42',g:2,x:800,y:8},{id:'N41',dag:'N41',g:2,x:800,y:120},{id:'N43',dag:'N43',g:2,x:800,y:256}
];
const EDGES=[
{id:'e1',a:'120a',b:'120b',doc:'P-17/2004',est:1,lab:'split'},{id:'e2',a:'120a',b:'310',doc:'P-17/2004',est:1,lab:'split'},
{id:'e3',a:'121a',b:'121b',doc:'J-2010',est:1,lab:'no change'},{id:'e4',a:'122a',b:'122b',doc:'J-2010',est:1,lab:'no change'},
{id:'e5',a:'120b',b:'N41',doc:'CW-0412',est:1,lab:'merge'},{id:'e6',a:'121b',b:'N41',doc:'CW-0412',est:1,lab:'merge'},
{id:'e7',a:'310',b:'N42',doc:'CW-0413',est:1,lab:'renumbered'},{id:'e8',a:'122b',b:'N43',doc:'OVL-43',est:0,lab:'possible'}
];
/* events shown in a parcel's chain, by lineage group */
const GROUP={'120':'g41','121':'g41','N41':'g41','310':'g42','N42':'g42','122':'g43','N43':'g43','201':'g12','202':'g12','N57':'g12','N58':'g12'};
const CHAINS={
g41:[{doc:'J-1996',txt:()=>`${t('dag')} ${num(120)} (${ha(1.2)}), ${t('dag')} ${num(121)} (${ha(0.4)}); ${t('patta')} ${num(45)}`},
     {doc:'P-17/2004',txt:()=>`${t('dag')} ${num(120)} → ${num(120)} (${ha(0.7)}) + ${num(310)} (${ha(0.5)})`},
     {doc:'CW-0412',txt:()=>`${num(120)} + ${num(121)} → ${t('new_dag')} ${num(41)} (${ha(1.1)})`}],
g42:[{doc:'J-1996',txt:()=>`${t('dag')} ${num(120)} (${ha(1.2)}); ${t('patta')} ${num(45)}`},
     {doc:'P-17/2004',txt:()=>`${t('dag')} ${num(310)} (${ha(0.5)}); ${t('patta')} ${num(88)}`},
     {doc:'J-2004',bad:'2012-08-01',txt:()=>`${t('dag')} ${num(310)}: ${ha(0.6)} ≠ ${ha(0.5)}`},
     {doc:'M-52/2009',bad:1,txt:()=>`${t('patta')} ${num(88)} → ${num(91)}`},
     {doc:'J-2010',bad:1,txt:()=>`${t('patta')} ${num(88)} (${t('k_mutation')} ✗)`},
     {doc:'C-8/2012',txt:()=>`${ha(0.6)} → ${ha(0.5)}`},
     {doc:'CW-0413',bad:1,txt:()=>`${num(310)} → ${t('new_dag')} ${num(42)}; ${t('patta')} ${num(88)} / ${num(91)}`}],
g43:[{doc:'J-1996',txt:()=>`${t('dag')} ${num(122)} (${ha(0.9)}); ${t('patta')} ${num(63)}`},
     {doc:null,gap:1,eff:RS,txt:()=>`${t('missing')}: ${t('k_crosswalk')}, ${num(122)} → ${t('new_dag')} ${num(43)}`},
     {doc:'OVL-43',gap:1,txt:()=>`${num(122)} → ${t('new_dag')} ${num(43)}?`}],
g12:[{doc:'J-1996',txt:()=>`${t('dag')} ${num(201)} (${ha(2.5)}), ${num(202)} (${ha(3.5)}); ${t('patta')} ${num(12)}`},
     {doc:'I-9/2001',txt:()=>`${t('holders')}: Junu B., Mridul B.`},
     {doc:'CW-0501',txt:()=>`${num(201)} → ${t('new_dag')} ${num(57)}; ${num(202)} → ${t('new_dag')} ${num(58)}`}]
};

/* ---------- requesters and parcels for the gateway ---------- */
const REQ={
bank:{name:'Demo Bank A',kind:'commercial',key:'BANK-A-0193',purpose:'credit'},
fintech:{name:'Demo Fintech B',kind:'commercial',key:'FIN-B-2207',purpose:'credit'},
tribunal:{name:'District Land Tribunal',kind:'statutory',key:'STAT-DLT-07',purpose:'adjudication'},
pattadar:{name:'Junu B.',kind:'own',key:'CITIZEN',purpose:'own'}
};
const PARCEL={
p12:{patta:'12',dags:['201','202'],area:6.0,co:2,tribal:true,holders:['Junu B.','Mridul B.'],asOn:'2005-01-01'},
p63:{patta:'63',dags:['122'],area:0.9,co:1,tribal:false,holders:['Rupa K.'],asOn:'2005-01-01'}
};

/* ---------- SHA-256 for the hash-chained log ---------- */
function sha256(str){
  const bytes=new TextEncoder().encode(str);
  const K=[],H=[];let n=2,c=0;
  const isP=x=>{for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true};
  while(c<64){if(isP(n)){if(c<8)H[c]=(Math.pow(n,1/2)%1*4294967296)>>>0;K[c]=(Math.pow(n,1/3)%1*4294967296)>>>0;c++}n++}
  const l=bytes.length,bitLen=l*8,total=((l+9+63)>>6)<<6,m=new Uint8Array(total);
  m.set(bytes);m[l]=0x80;const dv=new DataView(m.buffer);
  dv.setUint32(total-8,Math.floor(bitLen/4294967296));dv.setUint32(total-4,bitLen>>>0);
  const w=new Uint32Array(64),r=(x,s)=>(x>>>s)|(x<<(32-s));
  let [h0,h1,h2,h3,h4,h5,h6,h7]=H;
  for(let o=0;o<total;o+=64){
    for(let i=0;i<16;i++)w[i]=dv.getUint32(o+i*4);
    for(let i=16;i<64;i++){const s0=r(w[i-15],7)^r(w[i-15],18)^(w[i-15]>>>3),s1=r(w[i-2],17)^r(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)>>>0}
    let a=h0,b=h1,cc=h2,d=h3,e=h4,f=h5,g=h6,h=h7;
    for(let i=0;i<64;i++){const S1=r(e,6)^r(e,11)^r(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])>>>0,S0=r(a,2)^r(a,13)^r(a,22),mj=(a&b)^(a&cc)^(b&cc),t2=(S0+mj)>>>0;h=g;g=f;f=e;e=(d+t1)>>>0;d=cc;cc=b;b=a;a=(t1+t2)>>>0}
    h0=(h0+a)>>>0;h1=(h1+b)>>>0;h2=(h2+cc)>>>0;h3=(h3+d)>>>0;h4=(h4+e)>>>0;h5=(h5+f)>>>0;h6=(h6+g)>>>0;h7=(h7+h)>>>0;
  }
  return [h0,h1,h2,h3,h4,h5,h6,h7].map(x=>x.toString(16).padStart(8,'0')).join('');
}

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

}
