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
