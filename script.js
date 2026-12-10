
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
let state={xp:Number(localStorage.getItem('lua-xp')||0),done:JSON.parse(localStorage.getItem('lua-done')||'[]')};
function save(){localStorage.setItem('lua-xp',state.xp);localStorage.setItem('lua-done',JSON.stringify(state.done));renderStats()}
function renderStats(){ $('#xp').textContent=state.xp;$('#top-xp').textContent=state.xp;$('#done').textContent=state.done.length+' / 6';let p=Math.round(state.done.length/6*100);$('#progress').style.width=p+'%';$('#progress-label').textContent=p+'%';$('#top-streak').textContent=state.done.length?2:1;if(state.done.includes('intro'))$('#unit-1-status').textContent='EM PROGRESSO'}
function toast(t){let el=$('#toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2200)}
function go(id){$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));$$('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===id));$('#page-title').textContent={home:'Bom te ver por aqui!',path:'Sua jornada',practice:'Hora de praticar'}[id];}
$$('[data-view]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.view)));$$('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go)));
const lessons=[['O primeiro comando','Mostre uma mensagem usando print().','👋'],['Variáveis','Guarde informações usando local.','📦'],['Tipos de dados','Conheça strings, números e booleanos.','🧬']];
$('#lesson-list').innerHTML=lessons.map((l,i)=>'<div class="card lesson-card"><div class="lesson-number">'+(i+1)+'</div><div><strong>'+l[0]+'</strong><p>'+l[1]+'</p></div><button class="ghost" data-lesson="'+i+'">Começar →</button></div>').join('');
$$('[data-lesson]').forEach(b=>b.addEventListener('click',()=>{go('practice');toast('Lição selecionada: '+lessons[Number(b.dataset.lesson)][0])}));
let selected='';$('.answer').forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.answer;$$('.answer').forEach(x=>x.classList.toggle('selected',x===b));$('#feedback').className='feedback';}));
$('#check-answer').addEventListener('click',()=>{let f=$('#feedback');if(!selected){f.textContent='Escolha uma resposta primeiro!';f.className='feedback show bad';return}if(selected==='print'){f.textContent='Isso! print() mostra um valor no console. +20 XP';f.className='feedback show good';$$('.answer').forEach(x=>{x.disabled=true;if(x.dataset.answer==='print')x.classList.add('correct')});if(!state.done.includes('intro')){state.done.push('intro');state.xp+=20;save();toast('+20 XP conquistados!')}}else{f.textContent='Quase! Pense no comando que imprime uma mensagem no console.';f.className='feedback show bad';$$('.answer').forEach(x=>{if(x.dataset.answer===selected)x.classList.add('wrong')})}});
$('#run-code').addEventListener('click',()=>{let code=$('#code-input').value.trim();let out=$('#output');if(/^print\s*\(\s*(['"]).+\1\s*\)$/.test(code)){out.textContent='✓ Estrutura reconhecida! Seu código usa print() com uma string.';out.style.color='var(--green)'}else{out.textContent='⚠ Dica: tente escrever print("Sua mensagem")';out.style.color='#ffaaaa'}});
renderStats();

