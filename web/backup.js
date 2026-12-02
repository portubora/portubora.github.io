/* PortuBora dev12 — encrypted portable progress backups.
   No voice, microphone, Gemini or server behaviors are changed. */
(function(){
'use strict';
const TYPE='portubora-encrypted-backup', VERSION=1, ROUNDS=210000, MAX_CHARS=3800000;
const encoder=new TextEncoder(), decoder=new TextDecoder();
const el=id=>document.getElementById(id);
function b64(bytes){let s='';for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode.apply(null,bytes.subarray(i,i+16384));return btoa(s);}
function from64(s){if(typeof s!=='string'||s.length>MAX_CHARS||!/^[A-Za-z0-9+/]*={0,2}$/.test(s))throw Error('صيغة بيانات النسخة غير صحيحة');const raw=atob(s);const a=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i);return a;}
function secure(){if(!globalThis.crypto||!crypto.subtle||!crypto.getRandomValues)throw Error('التشفير غير متاح على هذا الجهاز. لن يتم إخراج نسخة غير محمية.');}
function getState(){
  const profiles=JSON.parse(JSON.stringify(STATE.profiles));
  // Keep all educational profile data, but do not include possible credential fields.
  for(const p of Object.values(profiles)) for(const k of Object.keys(p||{})){
    if(/^(?:api_?key|gem_?key|password|secret|access_?token|refresh_?token)$/i.test(k)) delete p[k];
  }
  return {profiles, active:STATE.active, settings:JSON.parse(JSON.stringify(STATE.settings||{})), onboarded:!!STATE.onboarded};
}
function normalizeImported(src){
  if(!src || src.type!=='portubora-learning-state' || src.version!==1 || !src.state || typeof src.state!=='object') throw Error('النسخة لا تخص تقدم PortuBora أو إصدارها غير مدعوم.');
  const inp=src.state, list=inp.profiles;
  if(!list||Array.isArray(list)||typeof list!=='object')throw Error('لا توجد ملفات متعلمين سليمة داخل النسخة.');
  const ids=Object.keys(list);if(!ids.length||ids.length>30)throw Error('عدد ملفات المتعلمين غير صحيح.');
  const profiles={};
  for(const id of ids){
    if(!/^[A-Za-z0-9_-]{1,64}$/.test(id))throw Error('معرف متعلم غير صحيح.');
    const p=list[id];if(!p||Array.isArray(p)||typeof p!=='object'||typeof p.name!=='string'||p.name.length>100)throw Error('بيانات متعلم غير صحيحة.');
    for(const prop of ['done','wrong','srs']) if(p[prop]!==undefined&&(typeof p[prop]!=='object'||Array.isArray(p[prop])||p[prop]===null))throw Error('ملف التقدم تالف.');
    profiles[id]=normProfile(p);
  }
  const active=Object.prototype.hasOwnProperty.call(profiles,inp.active)?inp.active:ids[0];
  const settings=(inp.settings&&typeof inp.settings==='object'&&!Array.isArray(inp.settings))?inp.settings:{};
  return {profiles,active,settings:Object.assign({},STATE.settings,settings),onboarded:!!inp.onboarded};
}
async function keyFor(pass,salt){
  const base=await crypto.subtle.importKey('raw',encoder.encode(pass),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:ROUNDS,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function encryptState(pass){
  secure();if(typeof pass!=='string'||pass.length<12)throw Error('اختر كلمة مرور لا تقل عن 12 حرفًا.');
  const salt=crypto.getRandomValues(new Uint8Array(16)), iv=crypto.getRandomValues(new Uint8Array(12));
  const payload=JSON.stringify({type:'portubora-learning-state',version:1,created:new Date().toISOString(),state:getState()});
  const cipher=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyFor(pass,salt),encoder.encode(payload)));
  return JSON.stringify({type:TYPE,version:VERSION,kdf:'PBKDF2-SHA256',iterations:ROUNDS,cipher:'AES-256-GCM',salt:b64(salt),iv:b64(iv),data:b64(cipher)});
}
async function decryptState(raw,pass){
  secure();if(typeof raw!=='string'||raw.length>MAX_CHARS)throw Error('حجم النسخة أكبر من الحد المسموح.');
  let env;try{env=JSON.parse(raw,(k,v)=>['__proto__','constructor','prototype'].includes(k)?undefined:v);}catch(e){throw Error('النص ليس ملف نسخة احتياطية صالحًا.');}
  if(!env||env.type!==TYPE||env.version!==VERSION||env.kdf!=='PBKDF2-SHA256'||env.cipher!=='AES-256-GCM'||env.iterations!==ROUNDS)throw Error('تنسيق النسخة غير معروف.');
  const salt=from64(env.salt),iv=from64(env.iv),cipher=from64(env.data);
  if(salt.length!==16||iv.length!==12||cipher.length<17)throw Error('النسخة ناقصة أو تالفة.');
  try{
    const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv},await keyFor(pass,salt),cipher);
    const payload=JSON.parse(decoder.decode(plain),(k,v)=>['__proto__','constructor','prototype'].includes(k)?undefined:v);
    return normalizeImported(payload);
  }catch(e){if(e && e.message && /^(?:النسخة|لا توجد|عدد ملفات|معرف متعلم|بيانات متعلم|ملف التقدم)/.test(e.message))throw e;throw Error('كلمة المرور غير صحيحة أو الملف تالف.');}
}
function mergeAsNew(imported){
  const out=JSON.parse(JSON.stringify(STATE)), added=[];
  for(const p of Object.values(imported.profiles)){
    let id='imp_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,9);
    while(Object.prototype.hasOwnProperty.call(out.profiles,id))id+='x';
    const cp=JSON.parse(JSON.stringify(p));
    // Never assume two devices' local IDs represent the same person.
    out.profiles[id]=cp;added.push(id);
  }
  return {next:out, added};
}
function applyRestore(imported,mode){
  if(mode!=='add'&&mode!=='replace')throw Error('طريقة الاستعادة غير معروفة.');
  const snapshot=localStorage.getItem('ptState')||JSON.stringify(STATE), old=STATE;
  const next=mode==='replace'?imported:mergeAsNew(imported).next;
  const nextString=JSON.stringify(next);
  try{
    localStorage.setItem('ptBeforeRestore',snapshot); // One-step rollback protected locally.
    localStorage.setItem('ptState',nextString);
    if(localStorage.getItem('ptState')!==nextString)throw Error('تعذر التأكد من كتابة البيانات.');
    STATE=next;useProfile(next.active);
  }catch(e){
    try{localStorage.setItem('ptState',snapshot);}catch(_){}
    STATE=old;useProfile(old.active);
    throw Error('فشل الحفظ على الجهاز. لم يتم اعتماد الاستعادة. تحقق من مساحة التخزين.');
  }
}
function undoRestore(){
  const raw=localStorage.getItem('ptBeforeRestore');if(!raw)throw Error('لا توجد استعادة سابقة للتراجع عنها.');
  const parsed=JSON.parse(raw);if(!parsed||!parsed.profiles||!Object.keys(parsed.profiles).length)throw Error('بيانات التراجع غير سليمة.');
  const snapshot=localStorage.getItem('ptState')||JSON.stringify(STATE);
  localStorage.setItem('ptState',raw);localStorage.setItem('ptBeforeRestore',snapshot);
  STATE=parsed;for(const id of Object.keys(STATE.profiles))STATE.profiles[id]=normProfile(STATE.profiles[id]);
  STATE.settings=Object.assign({rate:'normal',font:1,theme:'auto',sfx:true},STATE.settings||{});
  useProfile(STATE.profiles[STATE.active]?STATE.active:Object.keys(STATE.profiles)[0]);
}
async function saveToFile(raw){
  const fn='pt-PortuBora-backup-'+new Date().toISOString().slice(0,10)+'.txt';
  if(IS_APP && window.AndroidApp && typeof AndroidApp.saveFile==='function'){
    // The existing native bridge stores data in Downloads; file name uses .txt.
    // Native MediaStore saving leaves MIME unset for pt- backups and preserves PDF MIME for reports.
    if(!AndroidApp.saveFile(fn,b64(encoder.encode(raw))))throw Error('تعذر حفظ الملف على الهاتف. استخدم نسخ رمز الاستعادة.');
    return fn;
  }
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob([raw],{type:'text/plain;charset=utf-8'}));
  a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);return fn;
}
function backupPage(){
  const box=subPage('🛡️ النسخ الاحتياطي والاستعادة','me');
  let prepared='', imported=null;
  const profiles=Object.values(STATE.profiles);
  box.innerHTML=`<div class="why">🛡️ احفظ تقدمك وكلماتك وحواراتك واستعدها على هاتف آخر. النسخة <b>مشفّرة بكلمة مرور تختارها أنت</b>، ولا تتضمن مفتاح Gemini أو إعدادات الإدارة. يمكنك أيضًا تفعيل النسخ التلقائي الأسبوعي بالأسفل.</div>
  <div class="card"><b>🔐 إنشاء نسخة احتياطية</b><p class="small">تشمل ${profiles.length} ملف متعلم، ومستويات المراجعة والإنجازات. احتفظ بكلمة المرور؛ لا يمكننا استرجاع النسخة من دونها.</p>
  <input class="wi" type="password" id="pbPass" autocomplete="new-password" placeholder="كلمة مرور للنسخة — 12 حرفًا على الأقل" style="direction:rtl"><input class="wi" type="password" id="pbPass2" autocomplete="new-password" placeholder="كرر كلمة المرور" style="direction:rtl"><button class="btn wide" id="pbGenerate">أنشئ النسخة المشفّرة</button>
  <div id="pbOutput" style="display:none"><p class="small">احفظ الملف أو انسخ الرمز وأرسله إلى جهازك الآخر بطريقة آمنة، ثم الصقه في الاستعادة.</p><div class="row2"><button class="btn" id="pbSave">📥 حفظ في التنزيلات</button><button class="btn sec" id="pbCopy">📋 نسخ الرمز</button></div><textarea class="wi" id="pbToken" readonly rows="3" style="font-family:monospace;font-size:12px;direction:ltr"></textarea></div><p class="small" id="pbMsg" role="status"></p></div>
  <div class="card"><b>📲 استعادة على هذا الهاتف</b><p class="small">الصق رمز النسخة المشفّرة؛ أو اختر ملفًا نصيًا إن كان اختيار الملفات متاحًا. إدخال النسخة لا يغيّر تقدمك حتى تؤكّد الاستعادة.</p><textarea class="wi" id="pbImport" rows="4" placeholder="الصق رمز النسخة الاحتياطية هنا" style="font-family:monospace;font-size:12px;direction:ltr"></textarea>
  <label class="small" style="display:block;margin-top:8px">📂 أو اختر ملف النسخة (من التنزيلات):<input type="file" id="pbFile" accept=".txt,.json,text/plain,application/json" style="margin-top:6px;display:block"></label>
  <input class="wi" type="password" id="pbImportPass" autocomplete="off" placeholder="كلمة مرور النسخة" style="direction:rtl"><button class="btn wide" id="pbPreview">افحص النسخة أولًا</button><div id="pbPreviewResult"></div><p class="small" id="pbRestoreMsg" role="status"></p></div>
  <div class="card"><b>↩️ التراجع عن آخر استعادة</b><p class="small">يحتفظ الجهاز بحالة التقدم السابقة للاستعادة الأخيرة، ويمكن التراجع إليها مرة واحدة. لا تحذف التطبيق أو بياناته.</p><button class="btn sec wide" id="pbUndo" ${localStorage.getItem('ptBeforeRestore')?'':'disabled'}>استرجع الحالة السابقة</button></div>`;
  const notice=(id,message)=>{const d=el(id);if(d)d.textContent=message;};
  el('pbGenerate').onclick=async()=>{const pass=el('pbPass').value;prepared='';el('pbOutput').style.display='none';
    if(pass!==el('pbPass2').value){notice('pbMsg','كلمتا المرور غير متطابقتين.');return;}
    try{notice('pbMsg','جاري تشفير تقدمك محليًا…');prepared=await encryptState(pass);el('pbPass').value='';el('pbPass2').value='';el('pbToken').value=prepared;el('pbOutput').style.display='';notice('pbMsg','✅ النسخة مشفّرة وجاهزة؛ احفظها خارج الهاتف.');}
    catch(e){notice('pbMsg',e.message||'تعذر إنشاء النسخة.');}
  };
  el('pbSave').onclick=async()=>{if(!prepared)return;try{const name=await saveToFile(prepared);notice('pbMsg','✅ تم حفظ الملف: '+name);}catch(e){notice('pbMsg',e.message);}};
  el('pbCopy').onclick=async()=>{if(!prepared)return;const t=el('pbToken');t.focus();t.select();let ok=false;
    try{ok=document.execCommand('copy');}catch(e){}
    if(!ok && navigator.clipboard){try{await navigator.clipboard.writeText(prepared);ok=true;}catch(e){}}
    notice('pbMsg',ok?'✅ تم نسخ الرمز المشفّر.':'تعذر النسخ التلقائي؛ اضغط مطوّلًا على النص واختر نسخ.');
  };
  if(el('pbFile'))el('pbFile').onchange=async ev=>{const f=ev.target.files&&ev.target.files[0];if(!f)return;if(f.size>MAX_CHARS){notice('pbRestoreMsg','حجم الملف أكبر من الحد المسموح.');return;}el('pbImport').value=await f.text();};
  el('pbPreview').onclick=async()=>{imported=null;el('pbPreviewResult').innerHTML='';const pass=el('pbImportPass').value,raw=el('pbImport').value.trim();if(!raw||!pass){notice('pbRestoreMsg','أدخل النسخة وكلمة مرورها.');return;}
    try{notice('pbRestoreMsg','جاري فك التشفير وفحص البيانات…');imported=await decryptState(raw,pass);
      const names=Object.values(imported.profiles).map(p=>esc(p.name)).join('، ');
      el('pbPreviewResult').innerHTML=`<div class="why">✅ نسخة سليمة: ${Object.keys(imported.profiles).length} ملف متعلم (${names}). اختر طريقة النقل:</div><label class="small" style="display:block;margin:10px 0"><input type="radio" name="pbMode" value="add" checked> إضافة كملفات جديدة مع الاحتفاظ ببيانات هذا الهاتف</label><label class="small" style="display:block;margin:10px 0"><input type="radio" name="pbMode" value="replace"> استبدال جميع ملفات هذا الهاتف بالنسخة المستعادة</label><button class="btn wide" id="pbApply">✅ تأكيد الاستعادة</button>`;
      el('pbApply').onclick=async()=>{if(!imported)return;const mode=(document.querySelector('input[name="pbMode"]:checked')||{}).value||'add';
        const msg=mode==='replace'?'هذا سيستبدل جميع بيانات المتعلمين على الهاتف. سنحتفظ بنسخة محلية للتراجع. هل أنت متأكد؟':'ستُضاف ملفات المتعلمين من النسخة كملفات جديدة، دون تعديل ملفات الجهاز الحالية. هل تؤكد؟';
        if(!(await confirmBox(msg)))return;
        try{applyRestore(imported,mode);notice('pbRestoreMsg','✅ تمت الاستعادة. افتح «حسابي» لاختيار ملف المتعلم.');el('pbPreviewResult').innerHTML='';el('pbUndo').disabled=false;el('pbImport').value='';el('pbImportPass').value='';imported=null;}
        catch(e){notice('pbRestoreMsg',e.message||'تعذرت الاستعادة.');}
      };
      notice('pbRestoreMsg','تحققت من البيانات؛ لم يتم تغيير تقدمك بعد.');
    }catch(e){notice('pbRestoreMsg',e.message||'تعذر قراءة النسخة.');}
  };
  el('pbUndo').onclick=async()=>{if(!(await confirmBox('التراجع عن الاستعادة سيعيد بيانات الجهاز للحالة السابقة. هل تؤكد؟')))return;
    try{undoRestore();notice('pbRestoreMsg','✅ تم الرجوع للحالة السابقة. افتح «حسابي» للتأكد.');}catch(e){notice('pbRestoreMsg',e.message||'تعذر التراجع.');}
  };
}
window.PortuBoraBackup={encryptState,decryptState,applyRestore,undoRestore,normalizeImported,mergeAsNew,backupPage};
})();
