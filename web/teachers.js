/* 👩‍🏫👨‍🏫 المعلمون حسب جنس المتعلم: للمتعلمات سارة ويارا وليا، وللمتعلمين كريم وتياجو (لورو للجميع).
   يُطبَّق على صور المعلمين وأسمائهم في الدروس والأسئلة والمعلم الذكي والإشعارات وكارت التحدي. */
const PB_CHMAP={f:{karim:'sara',thiago:'yara'},m:{yara:'karim',sara:'thiago',lia:'thiago'}};
function pbSexK(){ try{ const s=(typeof NC_SEX==='function')?NC_SEX():''; return s==='f'?'f':s==='m'?'m':''; }catch(e){ return ''; } }
function pbCh(ch){ const k=pbSexK(); return (k&&PB_CHMAP[k][ch])||ch; }
(function(){
  const W=(name,argi)=>{ const o=window[name]; if(typeof o!=='function'||o.__pbch) return; const f=function(){ const a=[...arguments]; if(typeof a[argi]==='string') a[argi]=pbCh(a[argi]); return o.apply(this,a); }; f.__pbch=1; window[name]=f; };
  ['chImg','charFull','charSvg','charTag','stageHtml','charSay'].forEach(n=>W(n,0));
  ['charForQ','chalTeacher'].forEach(n=>{ const o=window[n]; if(typeof o!=='function') return; window[n]=function(){ return pbCh(o.apply(this,arguments)); }; });
  /* الإشعارات: رسائل المعلمين المناسبين فقط */
  if(typeof nqList==='function'){ const o=nqList; nqList=function(cat,cfg){ const L=o.apply(this,arguments), k=pbSexK(); if(!k) return L; const ok=k==='f'?['louro','yara','sara','lia']:['louro','karim','thiago']; const f=L.filter(m=>ok.includes(m[0])); return f.length?f:L; }; }
})();
