(function(){
const $=id=>document.getElementById(id),A=window.FRAGEN,N=40;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nm=s=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[.?!,;]+$/,'').replace(/\s+/g,' ').trim();
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let cat='Alle Rubriken',qs=[],i=0,sc=0,W=[],S={},fin=false;
const cats=['Alle Rubriken',...new Set(A.map(q=>q.k))];
function tabs(){const t=$('category-tabs');t.innerHTML='';cats.forEach(c=>{const n=c==='Alle Rubriken'?A.length:A.filter(q=>q.k===c).length;
 const b=el('button','cat-btn'+(c===cat?' active':''),c+' ('+n+')');b.onclick=()=>{cat=c;tabs();start()};t.append(b)})}
function start(){const p=cat==='Alle Rubriken'?A:A.filter(q=>q.k===cat);qs=sh(p).slice(0,N);i=0;sc=0;W=[];S={};
 $('score-val').textContent=0;$('max-score-val').textContent=qs.length;$('question-view').style.display='block';$('result-view').style.display='none';show()}
function end(ok,corr){fin=true;const q=qs[i],s=S[q.k]=S[q.k]||[0,0];s[1]++;
 if(ok){sc++;s[0]++;$('score-val').textContent=sc}else W.push({q,corr});
 const f=el('div','feedback '+(ok?'ok':'err'));f.append(el('div','head',ok?'Richtig! (+1 Punkt)':'Nicht ganz. Richtig ist: '+corr),el('div','desc',q.e+(q.s?' ('+q.s+')':'')));
 $('feedback-container').append(f);if(q.tr&&q.audio){const t=el('div','desc','Text:\n'+q.tr);t.style.whiteSpace='pre-wrap';f.append(t)}
 const n=$('next-btn');n.textContent=i+1<qs.length?'Weiter':'Ergebnis';n.style.display='inline-block'}
function mc(q,o){const L='ABCD',bs=[];
 sh(q.o.map((t,n)=>({t,c:n===0}))).forEach((x,n)=>{const b=el('button','opt-btn');b.append(el('span','opt-letter',L[n]),el('span','',x.t));
  b.onclick=()=>{if(fin)return;bs.forEach(y=>{y.b.disabled=true;y.b.classList.add(y.x.c?'correct':y.b===b?'wrong':'disabled')});end(x.c,q.o[0])};
  bs.push({b,x});o.append(b)})}
function tip(q,o){const w=el('div','tip'),inp=el('input');inp.type='text';inp.autocomplete='off';inp.autocapitalize='off';inp.spellcheck=false;inp.placeholder='Antwort eingeben';
 const ks=el('div','keys');['ä','ö','ü','ß'].forEach(c=>{const k=el('button','key',c);k.type='button';
  k.onclick=()=>{if(fin)return;const a=inp.selectionStart==null?inp.value.length:inp.selectionStart,b=inp.selectionEnd==null?a:inp.selectionEnd;inp.value=inp.value.slice(0,a)+c+inp.value.slice(b);inp.focus();inp.setSelectionRange(a+1,a+1)};ks.append(k)});
 const go=el('button','btn-check','Prüfen'),chk=()=>{if(fin||!inp.value.trim())return;inp.disabled=true;end(q.a.some(a=>nm(a)===nm(inp.value)),q.a[0])};
 go.onclick=chk;inp.onkeydown=e=>{if(e.key==='Enter')chk()};w.append(inp,ks,go);o.append(w);inp.focus()}
function satz(q,o){const base=q.a[0].replace(/[.?!]+$/,''),pu=(q.a[0].match(/[.?!]+$/)||[''])[0],tk=sh(base.split(' ').map(t=>({t}))),ans=[];
 const zone=el('div','zone'),pool=el('div','tiles'),bar=el('div','bar'),go=el('button','btn-check','Prüfen'),back=el('button','btn-sec','↩ Letztes Wort zurück'),rs=el('button','btn-sec','Neu anfangen'),msg=el('div','hint','Falsches Wort? Tippen Sie es in der Antwortzeile an oder nutzen Sie die Knöpfe.');
 const draw=()=>{zone.innerHTML='';pool.innerHTML='';
  if(!ans.length)zone.append(el('span','hint','Tippen Sie die Wörter in der richtigen Reihenfolge an.'));
  ans.forEach(x=>{const b=el('button','tile on',x.t);b.onclick=()=>{if(fin)return;ans.splice(ans.indexOf(x),1);draw()};zone.append(b)});
  if(pu)zone.append(el('span','pu',pu));
  tk.filter(x=>!ans.includes(x)).forEach(x=>{const b=el('button','tile',x.t);b.onclick=()=>{if(fin)return;ans.push(x);draw()};pool.append(b)})};
 back.onclick=()=>{if(!fin&&ans.length){ans.pop();draw()}};rs.onclick=()=>{if(!fin){ans.length=0;draw()}};
 go.onclick=()=>{if(fin)return;if(ans.length<tk.length){msg.textContent='Bitte benutzen Sie alle Wörter.';return}const s=nm(ans.map(x=>x.t).join(' '));end(q.a.some(a=>nm(a)===s),q.a[0])};
 bar.append(go,back,rs);draw();o.append(zone,pool,bar,msg)}
function show(){if(i>=qs.length)return result();fin=false;const q=qs[i];if(q.h){q.audio='audio/'+q.h+'.mp3';q.tr=window.HOER[q.h].z.map(z=>z[0]+': '+z[1]).join('\n')}
 $('q-num').textContent='Frage '+(i+1)+' / '+qs.length;$('q-cat').textContent=q.k;$('q-text').textContent=q.q;$('pbi').style.width=(i/qs.length*100)+'%';
 const au=$('audio-container');au.innerHTML='';
 if(q.audio){const a=el('audio');a.controls=true;a.src=q.audio;au.append(a);const b=el('button','audio-btn','Audio funktioniert nicht? Text anzeigen'),t=el('div','transcript',q.tr||'');
  b.style.display='none';a.onerror=()=>{b.style.display='inline-block'};b.onclick=()=>{t.style.display='block'};au.append(b,t)}
 const o=$('options-container');o.innerHTML='';$('feedback-container').innerHTML='';$('next-btn').style.display='none';({mc:mc,tippen:tip,satz:satz})[q.t](q,o)}
function result(){$('pbi').style.width='100%';$('question-view').style.display='none';const r=$('result-view');r.style.display='block';
 $('final-score').textContent=sc;$('final-max').textContent=qs.length;r.querySelectorAll('.res').forEach(e=>e.remove());const d=el('div','res');
 d.append(el('h3','','Ergebnis nach Rubrik'));Object.entries(S).forEach(([k,v])=>d.append(el('div','res-row',k+': '+v[0]+' von '+v[1])));
 d.append(el('h3','',W.length?'Das sollten Sie wiederholen':'Keine Fehler – sehr gut!'));
 W.forEach(w=>{const b=el('div','res-item');b.append(el('b','',w.q.q),el('div','','Richtig: '+w.corr),el('div','',w.q.e+(w.q.s?' ('+w.q.s+')':'')));d.append(b)});
 r.insertBefore(d,r.querySelector('.btn-next'))}
$('question-view').insertAdjacentHTML('afterbegin','<div class="pb"><i id="pbi"></i></div>');
$('next-btn').onclick=()=>{i++;show();window.scrollTo(0,0)};$('reset-btn').onclick=start;tabs();start();
})();
