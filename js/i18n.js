// Language switch: English, or Italian that keeps the English technical terms.
// The pages are written in English; Italian text is looked up piece by piece. A piece without a translation stays in English.
const IT={};
const trHash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
let LANG='en';try{LANG=localStorage.getItem('corso-davinci-lang')||'en'}catch(e){}
const i18n=(()=>{
 const INLINE=/^(B|I|EM|STRONG|CODE|BR|SPAN|A|SUP|SUB|SMALL|U)$/,NUM=/\d+(?:[.,]\d+)?/g,done=new WeakSet(),originals=[];
 let collect=null;
 const skip=el=>/^(SCRIPT|STYLE|TEXTAREA|INPUT|CANVAS)$/.test(el.nodeName)||el.hasAttribute('data-notr')||(el.nodeName==='A'&&el.hasAttribute('href'));
 const plain=el=>INLINE.test(el.nodeName)&&!/(^| )(st|tag|mute|big|root)( |$)/.test(el.getAttribute('class')||'')&&![...el.attributes].some(a=>a.name.startsWith('data-'))&&[...el.children].every(plain);
 const isQuote=el=>!!el.classList&&el.classList.contains('q')&&!/^\s*<em>Summary/.test(el.innerHTML);
 const isUnit=el=>isQuote(el)||el.children.length&&!/^(BUTTON|svg|DIV|UL|OL|TABLE|TBODY|TR|DETAILS|NAV|MAIN|BODY)$/.test(el.nodeName)&&[...el.childNodes].some(n=>n.nodeType===3&&/[A-Za-z]/.test(n.data))&&[...el.children].every(plain);
 // text with numbers replaced by # so that one translation serves every value
 const tpl=(s,nums)=>s.replace(/\s+/g,' ').replace(NUM,m=>{nums.push(m);return'#'});
 const fill=(s,nums)=>{let i=0;return s.replace(/#/g,()=>i<nums.length?nums[i++]:'#')};
 function find(key,nums,cls){
  if(!/[A-Za-z]/.test(key))return null;
  if(collect){if(!collect.has(key))collect.set(key,cls||'');return null}
  const v=IT[trHash(key)];
  if(v!==undefined)return fill(v,nums);
  const m=key.match(/^(Day #[:·] |Week # · )(.+)$/);
  if(m){const a=IT[trHash(m[1].trim())],b=IT[trHash(m[2])];if(a!==undefined||b!==undefined){const n=(m[1].match(/#/g)||[]).length;return fill((a===undefined?m[1].trim():a),nums.slice(0,n))+' '+(b===undefined?fill(m[2],nums.slice(n)):fill(b,nums.slice(n)))}}
  return null;
 }
 function text(node){
  const raw=node.data,s=raw.trim();if(!s)return;
  const nums=[],v=find(tpl(s,nums),nums);
  if(v===null||v===s)return;
  if(!node.parentElement.closest('#main'))originals.push([node,raw]);
  node.data=raw.match(/^\s*/)[0]+v+raw.match(/\s*$/)[0];
 }
 function unit(el){
  const nums=[],tags=[];
  const ser=n=>[...n.childNodes].map(c=>{if(c.nodeType===3)return tpl(c.data,nums);if(c.nodeType!==1)return'';const i=tags.push(c);return c.childNodes.length?'<'+i+'>'+ser(c)+'</'+i+'>':'<'+i+'/>'}).join('');
  const key=ser(el).replace(/\s+/g,' ').trim(),quote=isQuote(el);
  const v=find(key,nums,quote?'quote':'');
  if(v===null)return false;
  const out=document.createDocumentFragment(),stack=[out];
  v.split(/(<\/?\d+\/?>)/).forEach(p=>{const m=p.match(/^<(\/?)(\d+)(\/?)>$/);
   if(!m){if(p)stack[stack.length-1].append(p);return}
   if(m[1]){if(stack.length>1)stack.pop();return}
   const src=tags[m[2]-1];if(!src)return;const c=src.cloneNode(false);stack[stack.length-1].append(c);if(!m[3])stack.push(c)});
  done.add(el);
  if(quote){const d=document.createElement('div');d.className='tr';d.setAttribute('data-notr','');const b=document.createElement('b');b.textContent='Traduzione: ';d.append(b,out);el.append(d)}
  else el.replaceChildren(out);
  return true;
 }
 function walk(el){
  if(skip(el)||done.has(el))return;
  ['placeholder','aria-label'].forEach(a=>{const s=el.getAttribute(a);if(!s)return;const nums=[],v=find(tpl(s.trim(),nums),nums);if(v!==null&&v!==s)el.setAttribute(a,v)});
  if(el.nodeName==='PRE'){const k=el.textContent.replace(/\n/g,'⏎'),v=find(k,[]);if(v!==null)el.textContent=v.replace(/⏎/g,'\n');return}
  if(isUnit(el)&&unit(el))return;
  if(isUnit(el)&&collect)return;
  [...el.childNodes].forEach(n=>{if(n.nodeType===3)text(n);else if(n.nodeType===1)walk(n)});
  if(el.nodeName==='text')fit(el);
 }
 // keep a longer Italian label inside its box in a diagram
 function fit(el){
  const r=el.previousElementSibling;if(!r||r.nodeName!=='rect')return;
  const at=(o,a)=>+o.getAttribute(a)||0;
  // only when the label really sits inside that box (a person's body in a frame drawing is also a rect)
  if(at(el,'x')<at(r,'x')||at(el,'x')>at(r,'x')+at(r,'width')||at(el,'y')<at(r,'y')||at(el,'y')>at(r,'y')+at(r,'height')+4)return;
  const w=+r.getAttribute('width')-8,len=el.getComputedTextLength()||el.textContent.length*6.4;
  if(len>w){el.setAttribute('textLength',w);el.setAttribute('lengthAdjust','spacingAndGlyphs')}
 }
 const apply=el=>{if(LANG==='it'||collect)walk(el)};
 const watch=new MutationObserver(list=>{
  if(LANG!=='it'&&!collect)return;
  const seen=new Set();
  list.forEach(m=>{const t=m.target.nodeType===1?m.target:m.target.parentElement;if(t&&t.isConnected)seen.add(t)});
  seen.forEach(t=>{if(!t.closest('[data-notr]')&&!(t.nodeName==='A'&&t.hasAttribute('href')))walk(t)});
  watch.takeRecords();
 });
 const button=document.createElement('button');
 button.id='lang';button.setAttribute('data-notr','');
 const label=()=>{button.textContent=LANG==='it'?'English':'Italiano';document.documentElement.lang=LANG};
 button.onclick=()=>{
  LANG=LANG==='it'?'en':'it';try{localStorage.setItem('corso-davinci-lang',LANG)}catch(e){}
  if(LANG==='en')originals.splice(0).forEach(([n,s])=>n.data=s);
  label();
  if(LANG==='en'){const s=$('sync');s.textContent=s.dataset.en||s.textContent}
  go();apply(document.body);
 };
 document.querySelector('h1').after(button);label();
 watch.observe(document.body,{childList:true,characterData:true,subtree:true});
 return{apply,start:()=>apply(document.body),collect:m=>{collect=m;walk(document.body)}};
})();
{
 const s=status;
 status=x=>{$('sync').dataset.en=x;s(x)};
}
