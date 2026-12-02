/* ↔️ ترتيب الكلمات البرتغالية داخل النص العربي:
   كل جملة برتغالية متصلة (حتى لو كانت موزّعة على عناصر مثل <b>o</b> Egito، أو فيها ___ أو + و =)
   تُجمع في عنصر واحد باتجاه يسار←يمين، فلا ينقلب ترتيبها داخل الفقرة العربية. */
(function(){
const AR=/[؀-ۿݐ-ݿ]/, LAT=/[A-Za-zÀ-ÖØ-öø-ÿ]/;
const NEU=/^[\s_.,;:?!=+·…\-–—/()0-9%'"’]*$/;
const INLINE=new Set(['B','STRONG','I','EM','SPAN','U','SMALL','MARK','CODE','BDI','A','SUB','SUP']);
const SKIP='input,textarea,select,script,style,svg,[contenteditable],.ltrrun,bdi,button.opt,.tile2,.ncdeep';
const pieceKind=n=>{ // 'L' لاتيني · 'N' محايد · 'A' عربي/حدّ
  if(n.nodeType===3){ const t=n.nodeValue; if(AR.test(t)) return 'X'; if(LAT.test(t)) return 'L'; return NEU.test(t)?'N':'A'; }
  if(n.nodeType!==1) return 'A';
  if(n.classList&&n.classList.contains('ltrrun')) return 'A';
  if(n.tagName!=='BDI'&&n.getAttribute&&n.getAttribute('dir')) return 'A'; // عنصر معزول عمدًا: يبقى كما هو
  if(!INLINE.has(n.tagName)) return 'A';
  const t=n.textContent; if(AR.test(t)) return 'A'; if(LAT.test(t)) return 'L'; return NEU.test(t)?'N':'A'; };
function splitMixed(tn){ // يقسم نصًا فيه عربي ولاتيني إلى أجزاء متجاورة
  const t=tn.nodeValue, re=/[A-Za-zÀ-ÖØ-öø-ÿ_0-9][A-Za-zÀ-ÖØ-öø-ÿ0-9'’_\s.,;:?!=+·…\-–/()%]*/g; const parts=[]; let last=0, m;
  while((m=re.exec(t))){ let s=m[0]; let trail=s.match(/[\s.,;:?!·…\-–(]*$/)[0]; { const keep=trail.match(/^[?!.…]+/); if(keep&&/\s/.test(s.trim())) trail=trail.slice(keep[0].length); } s=s.slice(0,s.length-trail.length); while(/\)$/.test(s)&&(s.split('(').length<s.split(')').length)) s=s.slice(0,-1).replace(/[\s.,;:·…]+$/,''); if(!s||!LAT.test(s)&&!/_/.test(s)){ continue; }
    if(m.index>last) parts.push(document.createTextNode(t.slice(last,m.index))); parts.push(document.createTextNode(s)); last=m.index+s.length; re.lastIndex=last; }
  if(!parts.length) return null; if(last<t.length) parts.push(document.createTextNode(t.slice(last))); return parts; }
function fixBlock(el){
  if(!el||el.nodeType!==1||el.closest(SKIP)||el.getAttribute('dir')==='ltr') return;
  // 1) قسّم النصوص المختلطة
  [...el.childNodes].forEach(n=>{ if(n.nodeType===3&&AR.test(n.nodeValue)&&LAT.test(n.nodeValue)){ const p=splitMixed(n); if(p){ const f=document.createDocumentFragment(); p.forEach(x=>f.appendChild(x)); el.replaceChild(f,n); } } });
  // 2) اجمع الأجزاء اللاتينية المتجاورة (مع المحايدة بينها)
  const kids=[...el.childNodes]; let grp=[];
  const flush=()=>{ while(grp.length&&pieceKind(grp[grp.length-1])==='N') grp.pop(); while(grp.length&&pieceKind(grp[0])==='N') grp.shift();
    const nL=grp.filter(n=>pieceKind(n)==='L').length, txt=grp.map(n=>n.textContent).join('');
    if(nL>=2||(nL>=1&&(/[_=+]|[A-Za-zÀ-ÿ]\s*[.,;:?!]\s*[A-Za-zÀ-ÿ]/.test(txt)||/[A-Za-zÀ-ÿ]\s+[A-Za-zÀ-ÿ]/.test(txt)))){ const w=document.createElement('span'); w.className='ltrrun'; w.dir='ltr'; el.insertBefore(w,grp[0]); grp.forEach(n=>w.appendChild(n)); }
    grp=[]; };
  kids.forEach(n=>{ const k=pieceKind(n); if(k==='L'||(k==='N'&&grp.length)) grp.push(n); else flush(); }); flush();
  // 3) العناصر المضمّنة التي فيها عربي ولاتيني: عالجها هي أيضًا
  [...el.children].forEach(c=>{ if(INLINE.has(c.tagName)&&AR.test(c.textContent)&&LAT.test(c.textContent)) fixBlock(c); });
}
/* ⁿ (علامة الأنف) حرف لاتيني لا يتصل بالعربي فيكسر شكل الكلمة (ڤيⁿتشي ← ڤ ⁿتشي): نربطه بالحروف حوله بـ ZWJ */
const NAS=/ⁿ/, J='\u200D';
function nasFix(root){ const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>NAS.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}); const a=[]; while(tw.nextNode()) a.push(tw.currentNode);
  a.forEach(n=>{ const p=n.parentElement; if(!p||p.closest('input,textarea,script,style,option')) return;
    let v=n.nodeValue.replace(/([ؠ-يٮ-ۓً-ْ])ⁿ/g,'$1'+J+'ⁿ').replace(/ⁿ(?=[ؠ-يٮ-ۓ])/g,'ⁿ'+J);
    if(p.classList&&p.classList.contains('nasw')){ if(v!==n.nodeValue) n.nodeValue=v; return; }
    /* ⁿ حرف «يسار-يمين» فيقسم الكلمة العربية إذا كانت داخل سياق لاتيني (كواⁿتوس ← توس كوا): نعزل المقطع العربي كله باتجاه يمين-يسار */
    const RX=/[ؠ-ۓ‍ⁿ](?:[؀-ۿ‍ⁿ\s،؛.!?,:\-]*[ؠ-ۓ‍ⁿ])?/g; let m, last=0, parts=[], hit=false;
    while((m=RX.exec(v))){ if(!/ⁿ/.test(m[0])) continue; hit=true; parts.push(document.createTextNode(v.slice(last,m.index))); const sp=document.createElement('span'); sp.className='nasw'; sp.dir='rtl'; sp.textContent=m[0]; parts.push(sp); last=m.index+m[0].length; }
    if(!hit){ if(v!==n.nodeValue) n.nodeValue=v; return; }
    parts.push(document.createTextNode(v.slice(last))); const fr=document.createDocumentFragment(); parts.forEach(x=>{ if(x.nodeType!==3||x.nodeValue) fr.appendChild(x); }); p.replaceChild(fr,n); }); }
window.nasFix=nasFix;
window.bidiFix=function(root){ if(!root||root.nodeType!==1) return; try{ nasFix(root); }catch(e){}
  const blocks=new Set(); const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>LAT.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT});
  while(tw.nextNode()){ let p=tw.currentNode.parentElement; while(p&&p!==root.parentElement&&INLINE.has(p.tagName)&&!p.classList.contains('ltrrun')) p=p.parentElement; if(p) blocks.add(p); }
  blocks.forEach(b=>{ try{ if(b.closest(SKIP)||b.getAttribute('dir')==='ltr') return; if(AR.test(b.textContent)) fixBlock(b); else if(!b.hasAttribute('dir')&&[...b.childNodes].every(c=>c.nodeType===3||(c.nodeType===1&&INLINE.has(c.tagName)))&&/[_=+·]|\s/.test(b.textContent.trim())) b.dir='ltr'; }catch(e){} }); };
let pend=new Set(), raf=0, busy=false;
const mo=new MutationObserver(ms=>{ if(busy) return; ms.forEach(m=>m.addedNodes.forEach(n=>{ if(n.nodeType===1) pend.add(n); else if(n.parentElement) pend.add(n.parentElement); })); if(!raf) raf=requestAnimationFrame(()=>{ raf=0; busy=true; try{ pend.forEach(n=>{ if(n.isConnected) bidiFix(n.nodeType===1&&n.children.length?n:n.parentElement||n); }); }finally{ pend.clear(); mo.takeRecords(); busy=false; } }); });
window.addEventListener('DOMContentLoaded',()=>{ try{ mo.observe(document.body,{childList:true,subtree:true}); bidiFix(document.body); }catch(e){} });
})();
