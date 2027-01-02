(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)],root=document.documentElement;

/* theme, shared with the home page */
$('#themeBtn').onclick=()=>{const d=!root.classList.contains('is-dark');root.classList.toggle('is-dark',d);root.dataset.theme=d?'dark':'light';try{localStorage.setItem('sk-theme',d?'dark':'light')}catch(e){}};

/* header: out of the way going down, back going up */
const hd=$('#hd'),hero=$('.hero');let last=scrollY,tick=0;
const onScroll=()=>{tick=0;const y=scrollY;if(Math.abs(y-last)>6){hd.classList.toggle('hide',y>last&&y>240);last=y}hd.classList.toggle('off',y>hero.offsetHeight-50)};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(onScroll)},{passive:true});onScroll();

/* contents */
const toc=$('#toc');
if(toc){const links=$$('a',toc),map=new Map(links.map(a=>[a.hash.slice(1),a]));
 const wide=matchMedia('(min-width:1001px)');const set=()=>{toc.open=wide.matches};set();wide.addEventListener('change',set);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;links.forEach(a=>{a.classList.remove('cur');a.removeAttribute('aria-current')});const a=map.get(e.target.id);if(a){a.classList.add('cur');a.setAttribute('aria-current','location')}}),{rootMargin:'-20% 0px -70%'});
 $$('.sec[id]').forEach(s=>io.observe(s));
 toc.addEventListener('click',e=>{if(e.target.closest('a')&&!wide.matches)toc.open=false})}

/* screen viewer */
const dlg=$('#view');
if(dlg){const img=$('img',dlg),box=$('.vs',dlg),out=$('output',dlg),minus=$('#vOut'),plus=$('#vIn'),Z=[1,1.5,2,3];let z=0,nat=0;
 const size=()=>{const ow=box.scrollWidth,oh=box.scrollHeight,fx=(box.scrollLeft+box.clientWidth/2)/ow,fy=(box.scrollTop+box.clientHeight/2)/oh;img.style.width=Math.round(Math.min(box.clientWidth,nat*1.5)*Z[z])+'px';if(z){box.scrollLeft=fx*box.scrollWidth-box.clientWidth/2;box.scrollTop=fy*box.scrollHeight-box.clientHeight/2}out.textContent=Z[z]*100+'%';minus.disabled=!z;plus.disabled=z===Z.length-1};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(!b)return;const s=$('img',b);img.src=s.currentSrc||s.src;img.alt=s.alt;nat=+s.getAttribute('width');img.width=nat;img.height=+s.getAttribute('height');$('#vT').textContent=b.dataset.title;z=0;dlg.showModal();box.scrollTop=box.scrollLeft=0;size()});
 minus.onclick=()=>{z=Math.max(0,z-1);size()};plus.onclick=()=>{z=Math.min(Z.length-1,z+1);size()};
 $('#vX').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});addEventListener('resize',()=>{if(dlg.open)size()})}

/* the smallest amount that completes a payment */
const calc=$('#calc');
if(calc){const inr=n=>'₹'+n.toLocaleString('en-IN'),bal=$('#cBal'),pay=$('#cPay');
 const up=()=>{const b=+bal.value,p=+pay.value,m=Math.max(0,p-b);$('#cBalO').textContent=inr(b);$('#cPayO').textContent=inr(p);
  $('#cMsg').textContent=m?'Add at least':'The balance covers it. Nothing to add.';$('#cChips').hidden=!m;$('#cChips').style.display=m?'':'none';$('#cChips').innerHTML=`<b>${inr(m)}</b>`+[500,1000].filter(v=>v>m).map(v=>`<span>${inr(v)}</span>`).join('');
  $('#cCta').textContent=m?`Add ${inr(m)} and pay`:`Pay ${inr(p)}`};
 calc.addEventListener('input',up);up()}

/* button pairs */
const pair=$('#pair');
if(pair){const up=()=>{const v=n=>+pair.elements[n].value,a=v('pa'),b=v('pb'),hi=Math.max(a,b),lo=Math.min(a,b),d=hi-lo,eq=a===1&&b===1,ok=eq||d>=2,m=$('#pMsg');
  $('#pA').className='bt e'+a;$('#pB').className='bt e'+b;m.className=ok?'':'bad';
  m.innerHTML=eq?'<b>Works.</b> Two low-emphasis buttons offer equal choices.':`<b>${ok?'Works.':'Does not work.'}</b> ${hi} minus ${lo} is ${d}. ${ok?'One action leads.':d?'The two are too close to tell apart.':'Both ask for the same attention.'}`};
 pair.addEventListener('change',up);up()}
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();

/* opened over its note on the home page: links and Escape are handed to that page, and nothing is added to the browser history */
if(root.classList.contains('in')){const say=m=>parent.postMessage({sk:m},location.origin==='null'?'*':location.origin);
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank'||!/^(https?|file):/.test(a.protocol))return;
  if(a.pathname===location.pathname){const s=document.getElementById(a.hash.slice(1));if(!s)return;e.preventDefault();s.scrollIntoView();s.tabIndex=-1;s.focus({preventScroll:true});return}
  const c=a.pathname.match(/\/case-studies\/([\w-]+)\/$/);e.preventDefault();say(c?{open:c[1]}:{home:a.hash.slice(1),law:a.classList.contains('law')?a.textContent:''})});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!(dlg&&dlg.open)){e.preventDefault();say({close:1})}});
 say({ready:1})}
})();
