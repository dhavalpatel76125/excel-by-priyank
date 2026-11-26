/* ---------- 4. PROGRESS ---------- */
var LS_KEY = "excelTaskLearner_v2";
var doneSet = {};
try {
  var raw = localStorage.getItem(LS_KEY);
  if (raw) {
    var arr = JSON.parse(raw);
    if (Array.isArray(arr)) arr.forEach(function(n){ if(Number.isInteger(n) && n >= 1 && n <= TASKS.length) doneSet[n] = true; });
  }
} catch(e){}

function saveDone(){
  try {
    var arr = Object.keys(doneSet).map(Number);
    localStorage.setItem(LS_KEY, JSON.stringify(arr));
  } catch(e){}
}

function updateProgress(){
  var count = Object.keys(doneSet).length;
  var pct = Math.round(count / TASKS.length * 100);
  var bar = document.getElementById("bar");
  var lab = document.getElementById("plabel");
  if (bar) bar.style.width = pct + "%";
  if (lab) lab.textContent = count + " of " + TASKS.length + " tasks completed (" + pct + "%)";
}

const taskList = document.getElementById('taskList');
const picker = document.getElementById('picker');
const query = document.getElementById('query');
const topic = document.getElementById('topic');
const matches = document.getElementById('matches');
const names = ['Add five column headings','Calculate gross sales','Calculate the discount amount','Calculate net sales','Label high and normal sales','Calculate the incentive','Total the sales columns','Find the highest net sales','Find the lowest net sales','Total sales in the West','Total electronics sales','Highlight high and low sales','Compare sales with data bars','Sort orders by net sales','Sort within each region','Show only West orders','Find high electronics orders','Find discounts of 10% or more','Summarize sales by region','Compare category and sales status','Rank salespeople in a PivotTable','Find the leading region','Find the leading category','Find the top salesperson','Recommend two sales strategies','Format the worksheet','Organize and save the workbook'];
const topicLabels = {SortFilter:'Sort and filter',Format:'Formatting',Function:'Functions',Formula:'Formulas',Pivot:'PivotTables',Logic:'IF logic'};
const cardNames = ['Column headings','Gross sales','Discount amount','Net sales','Sales status','Incentives','Column totals','Highest sale','Lowest sale','West sales','Electronics sales','Cell highlighting','Data bars','Sort by sales','Sort by region','West orders','High electronics orders','Discount filter','Region PivotTable','Category PivotTable','Salesperson PivotTable','Leading region','Leading category','Top salesperson','Sales strategies','Worksheet formatting','Save workbook'];
const modes = ['Visual example','Excel steps','Check answer'];
let currentIndex = 0;
try {
  const saved = Number(localStorage.getItem('excelClassroom_lesson'));
  if(Number.isInteger(saved) && saved >= 0 && saved < TASKS.length) currentIndex = saved;
} catch(e){}
let currentMode = 0;
function displayVisual(task){
  if(task.n===1){
    const headers=['Payment','Gross Sales','Discount Amount','Net Sales','Sales Status','Incentive'];
    const grid=headers.map((heading,i)=>'<div class="'+(i===1?'start':'')+'"><span>'+String.fromCharCode(73+i)+'</span><strong>'+heading+'</strong></div>').join('');
    return '<div class="headers-demo" aria-label="Worksheet headings from I1 to N1">'+grid+'</div><p class="visual-caption">Start in <b>J1</b>, beside Payment. Type <b>Gross Sales</b>, then press <kbd class="v-key">Tab</kbd> to move to K1. Continue across to Incentive in N1.</p>';
  }
  const illustration=document.createElement('div');
  illustration.innerHTML=visualFor(task);
  if(task.n>=2 && task.n<=4) illustration.querySelector('.v-flow').remove();
  return illustration.innerHTML;
}
function panelContent(task){
  if(currentMode===0) return displayVisual(task);
  if(currentMode===2) return '<div class="answer">'+task.answer+'</div>';
  const formula=task.formula ? '<div class="formula"><code>'+escHtml(task.formula)+'</code><button type="button" class="copy">Copy formula</button></div>' : '';
  const hint=task.tip?'<details><summary>Show tip</summary><div class="tip">'+task.tip+'</div></details>':'';
  return '<ol class="steps">'+task.steps.map(step=>'<li>'+step+'</li>').join('')+'</ol>'+formula+hint;
}
function renderTasks(){
  const task=TASKS[currentIndex];
  const modesHtml=modes.map((name,i)=>'<button type="button" data-mode="'+i+'" aria-pressed="'+(currentMode===i)+'">'+name+'</button>').join('');
  taskList.innerHTML='<article class="lesson-card"><div class="context">Task '+task.n+' of '+TASKS.length+' · '+(topicLabels[task.tag]||task.tag)+'</div><h1 tabindex="-1">'+names[currentIndex]+'</h1><div class="mode-bar" role="group" aria-label="Lesson views">'+modesHtml+'</div><div id="lesson-panel">'+panelContent(task)+'</div><div class="lesson-bottom"><label><input class="done" type="checkbox" '+(doneSet[task.n]?'checked':'')+'> Mark complete</label><div class="page-turn"><button data-move="-1" '+(currentIndex===0?'disabled':'')+'>Previous</button><button data-move="1" class="primary" '+(currentIndex===TASKS.length-1?'disabled':'')+'>Next task →</button></div></div></article>';
}
function renderChoices(){
  const term=query.value.trim().toLowerCase();
  const filtered=TASKS.filter(t=>(!topic.value||t.tag===topic.value)&&[t.n,t.title,names[t.n-1],t.formula||'',...t.steps].join(' ').toLowerCase().includes(term));
  document.getElementById('matchCount').textContent=filtered.length+' of '+TASKS.length+' tasks';
  matches.innerHTML=filtered.map(t=>{
    const active=t.n-1===currentIndex;
    const status=doneSet[t.n]?'Complete':active?'Current':'Not started';
    return '<button type="button" class="task-choice'+(doneSet[t.n]?' is-complete':'')+'" data-task-index="'+(t.n-1)+'" aria-current="'+active+'"><span class="choice-top"><span class="choice-number">'+String(t.n).padStart(2,'0')+'</span><span class="choice-status" aria-label="'+status+'">'+(doneSet[t.n]?'✓':active?'Current':'')+'</span></span><span class="choice-title">'+escHtml(cardNames[t.n-1])+'</span><span class="choice-topic">'+escHtml(topicLabels[t.tag]||t.tag)+'</span></button>';
  }).join('')||'<p class="empty-tasks">No tasks found. Try another search or topic.</p>';
}
function openTask(index){
  if(!Number.isInteger(index) || index < 0 || index >= TASKS.length) return;
  currentIndex=index;
  try { localStorage.setItem('excelClassroom_lesson', String(index)); } catch(e){}
  currentMode=0;
  picker.open=window.matchMedia('(min-width:1100px)').matches;
  renderTasks();
  renderChoices();
  taskList.querySelector('h1').focus({preventScroll:true});
  if(window.matchMedia('(min-width:1100px)').matches) window.scrollTo(0,0);
  else taskList.scrollIntoView({block:'start',behavior:'instant'});
}
for(const tag of new Set(TASKS.map(t=>t.tag))) topic.add(new Option(topicLabels[tag]||tag,tag));
query.addEventListener('input',renderChoices);
topic.addEventListener('change',renderChoices);
matches.addEventListener('click',event=>{
  const choice=event.target.closest('[data-task-index]');
  if(choice) openTask(Number(choice.dataset.taskIndex));
});
picker.addEventListener('keydown',event=>{if(event.key==='Escape'){picker.open=false;picker.querySelector('summary').focus();}});
taskList.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  if(button.hasAttribute('data-move')){openTask(currentIndex+Number(button.dataset.move));return;}
  if(button.hasAttribute('data-mode')){
    currentMode=Number(button.dataset.mode);
    taskList.querySelectorAll('[data-mode]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    document.getElementById('lesson-panel').innerHTML=panelContent(TASKS[currentIndex]);
  }
  if(button.classList.contains('copy'))copyText(TASKS[currentIndex].formula,button);
});
taskList.addEventListener('change',event=>{
  if(!event.target.matches('.done'))return;
  const n=TASKS[currentIndex].n;
  if(event.target.checked)doneSet[n]=true;
  else delete doneSet[n];
  saveDone();
  updateProgress();
  renderChoices();
});
renderChoices();

/* ---------- 8. DATA TABLE ---------- */
function renderTable(){
  var tb = document.getElementById("dataBody");
  var tf = document.getElementById("dataFoot");
  if (!tb || !tf) return;

  tb.innerHTML = ROWS.map(function(r){
    return "<tr>" +
      "<td>" + r.id + "</td><td>" + r.sp + "</td><td>" + r.region + "</td>" +
      "<td>" + r.product + "</td><td>" + r.cat + "</td>" +
      "<td>" + r.units + "</td><td>" + inr(r.price) + "</td>" +
      "<td>" + Math.round(r.disc * 100) + "%</td><td>" + r.pay + "</td>" +
      '<td class="calc">' + inr(r.gross) + "</td>" +
      '<td class="calc">' + inr(r.discAmt) + "</td>" +
      '<td class="calc">' + inr(r.net) + "</td>" +
      '<td class="calc ' + (r.status === "High" ? "high" : "normal") + '">' + r.status + "</td>" +
      '<td class="calc">' + inr(r.inc) + "</td>" +
    "</tr>";
  }).join("");

  tf.innerHTML =
    "<tr><td colspan='5'>TOTAL (25 orders)</td><td>" + TOT.units + "</td>" +
    "<td></td><td></td><td></td>" +
    '<td class="calc">' + inr(TOT.gross) + "</td>" +
    '<td class="calc">' + inr(TOT.disc) + "</td>" +
    '<td class="calc">' + inr(TOT.net) + "</td>" +
    '<td class="calc">7 High</td>' +
    '<td class="calc">' + inr(TOT.inc) + "</td></tr>";
}

var toggleCalc = document.getElementById("toggleCalc");
if (toggleCalc){
  toggleCalc.addEventListener("change", function(){
    var tbl = document.getElementById("dataTable");
    if (tbl) tbl.classList.toggle("hide-calc", !this.checked);
  });
}

/* ---------- 9. TABS ---------- */
document.querySelectorAll("nav.tabs button").forEach(function(btn){
  btn.addEventListener("click", function(){
    document.querySelectorAll("nav.tabs button").forEach(function(b){ b.classList.remove("active"); });
    document.querySelectorAll("main section").forEach(function(s){ s.classList.remove("active"); });
    btn.classList.add("active");
    var target = document.getElementById(btn.getAttribute("data-tab"));
    if (target) target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

/* ---------- 10. INIT ---------- */
renderTasks();
renderTable();
updateProgress();

// Keep shortcuts away from typing fields and native form controls.
document.addEventListener('keydown', function(event){
  if(event.target.closest('input,textarea,select,[contenteditable="true"]')) return;
  if(event.altKey && !event.ctrlKey && !event.metaKey && (event.key==='ArrowRight'||event.key==='ArrowLeft')){
    event.preventDefault();
    openTask(currentIndex+(event.key==='ArrowRight'?1:-1));
  } else if(event.key==='/' && !event.ctrlKey && !event.metaKey && !event.altKey){
    event.preventDefault();
    document.querySelector('[data-tab="tasks"]').click();
    picker.open=true; query.focus();
  }
});
let resetArmed=false;
const resetButton=document.getElementById('resetProgress');
resetButton.addEventListener('click',function(){
  if(!resetArmed){
    resetArmed=true; resetButton.textContent='Confirm reset';
    setTimeout(function(){resetArmed=false;resetButton.textContent='Reset progress';},5000);
    return;
  }
  doneSet={}; saveDone(); updateProgress(); renderTasks(); renderChoices();
  resetArmed=false; resetButton.textContent='Reset progress';
  document.getElementById('statusMessage').textContent='Completion marks cleared. Your current lesson is kept.';
});
document.getElementById('downloadData').addEventListener('click',function(){
  const headers=['Order ID','Salesperson','Region','Product','Category','Units','Unit Price','Discount %','Payment'];
  const quote=value=>'"'+String(value).replace(/"/g,'""')+'"';
  const csv='\uFEFF'+[headers,...RAW].map(row=>row.map(quote).join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  const link=document.createElement('a');link.href=url;link.download='Sales_Practice_Data.csv';
  document.body.appendChild(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  document.getElementById('statusMessage').textContent='Practice data downloaded. Open in Excel and save as .xlsx before starting.';
});
