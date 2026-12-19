(function(){
const $=id=>document.getElementById(id),A=window.FRAGEN,N=40;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nm=s=>s.toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[.?!,;]+$/,'').replace(/\s+/g,' ').trim();
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const fold=s=>s.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/Ä/g,'Ae').replace(/Ö/g,'Oe').replace(/Ü/g,'Ue');
const nz=s=>s.replace(/[.?!,;]+$/,'').replace(/\s+/g,' ').trim(),lc1=s=>s?s[0].toLowerCase()+s.slice(1):s;
const sstart=q=>{const k=q.q.indexOf('___');if(k<0)return false;const p=q.q.slice(0,k).trim();return p===''||/[.!?:„“"]$/.test(p)};
function diff(a,b){a=Array.from(a);b=Array.from(b);const n=a.length,m=b.length,d=Array.from({length:n+1},()=>Array(m+1).fill(0));
 for(let i=0;i<=n;i++)d[i][0]=i;for(let j=0;j<=m;j++)d[0][j]=j;
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
 const fa=Array(n).fill(0),fb=Array(m).fill(0);let i=n,j=m;
 while(i>0||j>0){if(i>0&&j>0&&d[i][j]===d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)){if(a[i-1]!==b[j-1]){fa[i-1]=1;fb[j-1]=1}i--;j--}else if(i>0&&d[i][j]===d[i-1][j]+1){fa[i-1]=1;i--}else{fb[j-1]=1;j--}}
 return {fa,fb,d:d[n][m]}}
function judge(q,v){v=nz(v);const ss=sstart(q);let ok=false,exact=false,best=q.a[0],bd=1e9;
 q.a.forEach(a=>{const A=nz(a),same=(x,y)=>ss?lc1(x)===lc1(y):x===y;if(same(v,A))ok=exact=true;else if(same(fold(v),fold(A)))ok=true;const d=diff(v,A).d;if(d<bd){bd=d;best=a}});
 return {ok,exact,best}}
function mk(s,fl,wrong){const sp=document.createElement('span');Array.from(s).forEach((c,n)=>{if(fl[n]){const b=document.createElement('b');b.textContent=c;if(wrong){b.style.color='#b91c1c';b.style.textDecoration='underline'}sp.append(b)}else sp.append(c)});return sp}
let cat='Alle Rubriken',qs=[],i=0,sc=0,W=[],S={},fin=false;
const cats=['Alle Rubriken',...new Set(A.map(q=>q.k))];
function tabs(){const t=$('category-tabs');t.innerHTML='';cats.forEach(c=>{const n=c==='Alle Rubriken'?A.length:A.filter(q=>q.k===c).length;
 const b=el('button','cat-btn'+(c===cat?' active':''),c+' ('+n+')');b.onclick=()=>{cat=c;tabs();start()};t.append(b)})}
function start(){const p=cat==='Alle Rubriken'?A:A.filter(q=>q.k===cat);qs=sh(p).slice(0,N);i=0;sc=0;W=[];S={};
 $('score-val').textContent=0;$('max-score-val').textContent=qs.filter(q=>q.t!=='schreib').length;$('question-view').style.display='block';$('result-view').style.display='none';show()}
function end(ok,corr,info){fin=true;const q=qs[i],s=S[q.k]=S[q.k]||[0,0];s[1]++;
 if(ok){sc++;s[0]++;$('score-val').textContent=sc}else W.push({q,corr});
 const f=el('div','feedback '+(ok?'ok':'err'));f.append(el('div','head',ok?'Richtig! (+1 Punkt)':(info?'Nicht ganz.':'Nicht ganz. Richtig ist: '+corr)));
 if(info){const d=diff(info.typed,info.best);if(!ok){const l1=el('div','desc'),l2=el('div','desc');l1.append('Ihre Antwort: ',mk(info.typed,d.fa,1));l2.append('Richtig: ',mk(info.best,d.fb,0));f.append(l1,l2)}else if(info.hint){const l=el('div','desc');l.append('Achten Sie auf die Schreibweise: ',mk(info.best,d.fb,0));f.append(l)}}
 f.append(el('div','desc',q.e+(q.s?' ('+q.s+')':'')));
 $('feedback-container').append(f);if(f.scrollIntoView)f.scrollIntoView({block:'nearest',behavior:'smooth'});if(q.tr&&q.audio){const t=el('div','desc','Text:\n'+q.tr);t.style.whiteSpace='pre-wrap';f.append(t)}
 const n=$('next-btn');n.textContent=i+1<qs.length?'Weiter':'Ergebnis';n.style.display='inline-block';n.parentNode.style.display='flex'}
function mc(q,o){const L='ABCD',bs=[];
 sh(q.o.map((t,n)=>({t,c:n===0}))).forEach((x,n)=>{const b=el('button','opt-btn');b.append(el('span','opt-letter',L[n]),el('span','',x.t));
  b.onclick=()=>{if(fin)return;bs.forEach(y=>{y.b.disabled=true;y.b.classList.add(y.x.c?'correct':y.b===b?'wrong':'disabled')});end(x.c,q.o[0])};
  bs.push({b,x});o.append(b)})}
function tip(q,o){const w=el('div','tip'),inp=el('input');inp.type='text';inp.autocomplete='off';inp.autocapitalize='off';inp.spellcheck=false;inp.placeholder='Antwort eingeben';
 const ks=el('div','keys');['ä','ö','ü','ß'].forEach(c=>{const k=el('button','key',c);k.type='button';
  k.onclick=()=>{if(fin)return;const a=inp.selectionStart==null?inp.value.length:inp.selectionStart,b=inp.selectionEnd==null?a:inp.selectionEnd;inp.value=inp.value.slice(0,a)+c+inp.value.slice(b);inp.focus();inp.setSelectionRange(a+1,a+1)};ks.append(k)});
 const go=el('button','btn-check','Prüfen'),chk=()=>{if(fin||!inp.value.trim())return;inp.disabled=true;const r=judge(q,inp.value);end(r.ok,r.best,{typed:nz(inp.value),best:r.best,hint:r.ok&&!r.exact})};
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
function multi(q,o){const xs=sh(q.o.map((t,n)=>({t,c:n<q.c}))),sel=new Set(),bs=[];o.append(el('div','hint','Mehrere Antworten sind richtig. Wählen Sie alle richtigen aus.'));
 xs.forEach(x=>{const b=el('button','opt-btn'),k=el('span','opt-letter','☐');b.append(k,el('span','',x.t));
  b.onclick=()=>{if(fin)return;if(sel.has(x)){sel.delete(x);k.textContent='☐';b.classList.remove('on2')}else{sel.add(x);k.textContent='☑';b.classList.add('on2')}};bs.push({b,x});o.append(b)});
 const go=el('button','btn-check','Prüfen');go.onclick=()=>{if(fin||!sel.size)return;bs.forEach(y=>{y.b.disabled=true;y.b.classList.add(y.x.c?'correct':sel.has(y.x)?'wrong':'disabled')});end(xs.every(x=>x.c===sel.has(x)),q.o.slice(0,q.c).join(' / '))};o.append(go)}
function zu(q,o){const rs=sh([...new Set(q.p.map(p=>p[1]).concat(q.x||[]))]),ss=[];
 sh(q.p).forEach(p=>{const r=el('div','zrow'),s=el('select');s.append(new Option('– wählen –',''));rs.forEach(x=>s.append(new Option(x,x)));r.append(el('span','zl',p[0]),s);o.append(r);ss.push({s,p})});
 const go=el('button','btn-check','Prüfen');go.onclick=()=>{if(fin||ss.some(x=>!x.s.value))return;ss.forEach(x=>{x.s.disabled=true;x.s.classList.add(x.s.value===x.p[1]?'okk':'bad')});end(ss.every(x=>x.s.value===x.p[1]),q.p.map(p=>p[0]+' → '+p[1]).join('; '))};o.append(go)}
function schr(q,o){const ta=el('textarea'),wc=el('div','hint','0 Wörter (Ziel: '+q.w+')'),go=el('button','btn-check','Mustertext und Checkliste zeigen');ta.rows=6;ta.placeholder='Schreiben Sie hier Ihren Text …';
 ta.oninput=()=>{const n=ta.value.trim()?ta.value.trim().split(/\s+/).length:0;wc.textContent=n+' Wörter (Ziel: bis '+q.w+')'};
 go.onclick=()=>{if(fin)return;fin=true;ta.disabled=true;const f=el('div','feedback ok'),d=el('div','desc','Mustertext:\n'+q.m),c=el('div','desc','Prüfen Sie selbst: '+q.l.join(' · '));d.style.whiteSpace='pre-wrap';
  f.append(el('div','head','Selbstkontrolle (zählt nicht für die Punkte)'),d,c);$('feedback-container').append(f);const n=$('next-btn');n.textContent=i+1<qs.length?'Weiter':'Ergebnis';n.style.display='inline-block';n.parentNode.style.display='flex'};
 o.append(ta,wc,go)}
function show(){if(i>=qs.length)return result();fin=false;const q=qs[i];if(q.h){q.audio='audio/'+q.h+'.mp3';q.tr=window.HOER[q.h].z.map(z=>z[0]+': '+z[1]).join('\n')}
 $('q-num').textContent='Frage '+(i+1)+' / '+qs.length;$('q-cat').textContent=q.k;$('q-text').textContent=q.q;$('pbi').style.width=(i/qs.length*100)+'%';
 const au=$('audio-container');au.innerHTML='';if(q.tx)au.append(el('div','textbox',window.TEXTE[q.tx]));
 if(q.audio){const a=el('audio');a.controls=true;a.src=q.audio;au.append(a);const b=el('button','audio-btn','Audio funktioniert nicht? Text anzeigen'),t=el('div','transcript',q.tr||'');
  b.style.display='none';a.onerror=()=>{b.style.display='inline-block'};b.onclick=()=>{t.style.display='block'};au.append(b,t)}
 const o=$('options-container');o.innerHTML='';$('feedback-container').innerHTML='';$('next-btn').style.display='none';$('next-btn').parentNode.style.display='none';({mc:mc,tippen:tip,satz:satz,multi:multi,zu:zu,schreib:schr})[q.t](q,o)}
function result(){$('pbi').style.width='100%';$('question-view').style.display='none';const r=$('result-view');r.style.display='block';
 $('final-score').textContent=sc;$('final-max').textContent=qs.filter(q=>q.t!=='schreib').length;r.querySelectorAll('.res').forEach(e=>e.remove());const d=el('div','res');
 d.append(el('h3','','Ergebnis nach Rubrik'));Object.entries(S).forEach(([k,v])=>d.append(el('div','res-row',k+': '+v[0]+' von '+v[1])));
 d.append(el('h3','',W.length?'Das sollten Sie wiederholen':'Keine Fehler – sehr gut!'));
 W.forEach(w=>{const b=el('div','res-item');b.append(el('b','',w.q.q),el('div','','Richtig: '+w.corr),el('div','',w.q.e+(w.q.s?' ('+w.q.s+')':'')));d.append(b)});
 r.insertBefore(d,r.querySelector('.btn-next'))}
$('question-view').insertAdjacentHTML('afterbegin','<div class="pb"><i id="pbi"></i></div>');
$('next-btn').onclick=()=>{i++;show();window.scrollTo(0,0)};$('reset-btn').onclick=start;document.addEventListener('keydown',e=>{if(e.key==='Enter'&&fin&&$('question-view').style.display!=='none'&&!['INPUT','BUTTON'].includes(e.target.tagName))$('next-btn').click()});tabs();start();
})();
