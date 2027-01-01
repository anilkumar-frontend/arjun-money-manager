const KEY='arjun_money_manager_test_v1';
const today=()=>new Date().toISOString().slice(0,10);
let state=JSON.parse(localStorage.getItem(KEY)||'null')||{tx:[],targets:{'RD 1 Year':1000,'RD 2 Years':1000}};
state.tx=Array.isArray(state.tx)?state.tx:[];state.targets=state.targets||{'RD 1 Year':1000,'RD 2 Years':1000};state.goalTargets=Object.assign({Marriage:50000,Car:200000,Emergency:100000,Personal:25000},state.goalTargets||{});
['inDate','exDate','svDate','rdDate'].forEach(id=>document.getElementById(id).value=today());
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
function money(n){return '₹'+Number(n||0).toLocaleString('en-IN',{maximumFractionDigits:2})}
function total(type,filter=()=>true){return state.tx.filter(x=>x.type===type&&filter(x)).reduce((a,x)=>a+x.amount,0)}
function sumSavings(){return total('saving')+total('rd')}
function balances(){
 let cash=total('income',x=>x.account==='Cash')-total('expense',x=>x.account==='Cash')-total('saving',x=>x.account==='Cash')-total('rd',x=>x.account==='Cash');
 let bank=total('income',x=>x.account==='Bank')-total('expense',x=>x.account==='Bank')-total('saving',x=>x.account==='Bank')-total('rd',x=>x.account==='Bank');
 return {cash,bank};
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function entries(type,id,desc){let arr=state.tx.filter(x=>x.type===type).slice().reverse();document.getElementById(id).innerHTML=arr.length?arr.map(x=>`<div class="item"><div><b>${esc(desc(x))}</b><div class="muted">${esc(x.date)} · ${esc(x.account)}${x.notes?' · '+esc(x.notes):''}</div></div><div class="amount">${money(x.amount)} <button class="danger" onclick="removeTx('${x.id}')">×</button></div></div>`).join(''):'<div class="empty">No entries yet.</div>'}
function removeTx(id){if(confirm('Delete this entry?')){state.tx=state.tx.filter(x=>x.id!==id);save()}}
function render(){
 const inc=total('income'),ex=total('expense'),sv=sumSavings(),b=balances();
 document.getElementById('mIncome').textContent=money(inc);document.getElementById('mExpense').textContent=money(ex);document.getElementById('mSaved').textContent=money(sv);
 document.getElementById('mRemaining').textContent=money(inc-ex-sv);document.getElementById('mCash').textContent=money(b.cash);document.getElementById('mBank').textContent=money(b.bank);
 document.getElementById('fundCards').innerHTML=['Marriage','Car','Emergency','Personal'].map(f=>{let v=total('saving',x=>x.fund===f),t=Number(state.goalTargets[f]||0),pct=t?Math.min(100,Math.round(v/t*100)):0;return `<div class="card fund goal-card"><h3>${f==='Marriage'?'💍':f==='Car'?'🚗':f==='Emergency'?'🛡️':'💗'} ${f}</h3><strong>${money(v)}</strong><div class="muted">Target ${money(t)} · ${pct}%</div><div class="progress"><span style="width:${pct}%"></span></div></div>`}).join('');
 entries('income','incomeList',x=>x.source);entries('expense','expenseList',x=>x.category+' — '+x.purpose);entries('saving','savingList',x=>x.fund+' Fund');entries('rd','rdList',x=>x.rd);
 document.getElementById('rd1Target').value=state.targets['RD 1 Year'];document.getElementById('rd2Target').value=state.targets['RD 2 Years'];
 document.getElementById('rdSummary').innerHTML=['RD 1 Year','RD 2 Years'].map(k=>`<div class="item"><div><b>${k}</b><div class="muted">Monthly target: ${money(state.targets[k])}</div></div><b>${money(total('rd',x=>x.rd===k))} deposited</b></div>`).join('');
 report();renderSavingsReport();renderDateWise();document.getElementById('storageStatus').textContent=`Saved in this browser · ${state.tx.length} transaction(s).`;
}
function addTx(type,data){state.tx.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),type,...data});save()}
document.getElementById('incomeForm').onsubmit=e=>{e.preventDefault();addTx('income',{date:inDate.value,amount:+inAmount.value,source:inSource.value.trim(),account:inAccount.value,notes:inNotes.value.trim()});e.target.reset();inDate.value=today()};
document.getElementById('expenseForm').onsubmit=e=>{e.preventDefault();addTx('expense',{date:exDate.value,amount:+exAmount.value,category:exCategory.value,purpose:exPurpose.value.trim(),account:exAccount.value,notes:exNotes.value.trim()});e.target.reset();exDate.value=today()};
document.getElementById('savingForm').onsubmit=e=>{e.preventDefault();addTx('saving',{date:svDate.value,amount:+svAmount.value,fund:svFund.value,account:svAccount.value,notes:svNotes.value.trim()});e.target.reset();svDate.value=today()};
document.getElementById('rdSettings').onsubmit=e=>{e.preventDefault();state.targets['RD 1 Year']=+rd1Target.value;state.targets['RD 2 Years']=+rd2Target.value;save();alert('RD targets saved')};
document.getElementById('rdForm').onsubmit=e=>{e.preventDefault();addTx('rd',{date:rdDate.value,amount:+rdAmount.value,rd:rdType.value,account:rdAccount.value,notes:''});e.target.reset();rdDate.value=today()};
document.querySelectorAll('nav button').forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b===btn));
 document.querySelectorAll('main section').forEach(s=>s.classList.toggle('active',s.id===btn.dataset.tab));
 btn.scrollIntoView({behavior:'smooth',block:'nearest',inline:'nearest'});
});
function report(){let p=reportPeriod.value||'month',now=today(),ym=now.slice(0,7),yr=now.slice(0,4);let arr=state.tx.filter(x=>p==='all'||(p==='day'&&x.date===now)||(p==='month'&&x.date.startsWith(ym))||(p==='year'&&x.date.startsWith(yr)));let s=t=>arr.filter(x=>x.type===t).reduce((a,x)=>a+x.amount,0);let by={};arr.filter(x=>x.type==='expense').forEach(x=>by[x.category]=(by[x.category]||0)+x.amount);document.getElementById('reportOutput').innerHTML=`<div class="item"><span>Income</span><b class="green">${money(s('income'))}</b></div><div class="item"><span>Expenses</span><b class="red">${money(s('expense'))}</b></div><div class="item"><span>Savings + RD deposits</span><b>${money(s('saving')+s('rd'))}</b></div><div class="item"><span>Remaining from selected period</span><b>${money(s('income')-s('expense')-s('saving')-s('rd'))}</b></div><h3>Expenses by category</h3>${Object.keys(by).length?Object.entries(by).map(([k,v])=>`<div class="item"><span>${esc(k)}</span><b>${money(v)}</b></div>`).join(''):'<div class="empty">No expenses in this period.</div>'}`;}
document.getElementById('reportPeriod').onchange=report;
document.getElementById('transactionReportDate').value=today();
document.getElementById('transactionReportDate').onchange=renderDateWise;
document.getElementById('savingsReportDate').value=today();
document.getElementById('savingsReportDate').onchange=renderSavingsReport;
function renderDateWise(){
 const d=document.getElementById('transactionReportDate').value||today();
 const arr=state.tx.filter(x=>x.date===d);
 const labels={income:'Income',expense:'Expense',saving:'Savings',rd:'RD deposit'};
 document.getElementById('dateWiseOutput').innerHTML=arr.length?arr.map(x=>`<div class="item"><div><b>${labels[x.type]} · ${esc(x.source||x.category||x.fund||x.rd||'')}</b><div class="muted">${esc(x.purpose||'')} ${x.notes?'· '+esc(x.notes):''} · ${esc(x.account)}</div></div><b>${money(x.amount)}</b></div>`).join(''):'<div class="empty">No transactions for this date.</div>';
}
function renderSavingsReport(){
 const funds=['Marriage','Car','Emergency'];
 document.getElementById('savingsReportCards').innerHTML=['Marriage','Car','Emergency','Personal'].map(f=>`<div class="card fund"><h3>${f} Fund</h3><strong>${money(total('saving',x=>x.fund===f))}</strong></div>`).join('');
 const d=document.getElementById('savingsReportDate').value||today();
 const arr=state.tx.filter(x=>(x.type==='saving'||x.type==='rd')&&x.date===d);
 document.getElementById('savingsDateOutput').innerHTML=`<b>${esc(d)} — ${money(arr.reduce((a,x)=>a+x.amount,0))}</b>`+(arr.length?arr.map(x=>`<div class="item"><div><b>${esc(x.fund?x.fund+' Fund':x.rd)}</b><div class="muted">${esc(x.account)} ${x.notes?'· '+esc(x.notes):''}</div></div><b>${money(x.amount)}</b></div>`).join(''):'<div class="empty">No savings or RD deposits on this date.</div>');
 const all=state.tx.filter(x=>x.type==='saving'||x.type==='rd').slice().sort((a,b)=>b.date.localeCompare(a.date));
 const grouped={};all.forEach(x=>(grouped[x.date]??=[]).push(x));
 document.getElementById('savingsByDate').innerHTML=Object.keys(grouped).length?Object.entries(grouped).map(([date,items])=>`<div style="padding:8px 0;border-bottom:1px solid var(--line)"><div class="row"><b>${esc(date)}</b><b>${money(items.reduce((a,x)=>a+x.amount,0))}</b></div>${items.map(x=>`<div class="item"><span>${esc(x.fund?x.fund+' Fund':x.rd)} · ${esc(x.account)}</span><b>${money(x.amount)}</b></div>`).join('')}</div>`).join(''):'<div class="empty">No savings entries yet.</div>';
}
document.getElementById('exportBtn').onclick=()=>{let blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='arjun-money-manager-backup.json';a.click();URL.revokeObjectURL(a.href)};
document.getElementById('clearBtn').onclick=()=>{if(confirm('Permanently delete all entries from this browser?')){state={tx:[],targets:{'RD 1 Year':1000,'RD 2 Years':1000},goalTargets:{Marriage:50000,Car:200000,Emergency:100000,Personal:25000}};save()}};
const importInput=document.getElementById('importFile');if(importInput)importInput.onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const incoming=JSON.parse(await f.text());if(!incoming||!Array.isArray(incoming.tx))throw new Error('Invalid backup');if(confirm('Replace current data with this backup?')){state={tx:incoming.tx,targets:incoming.targets||state.targets,goalTargets:{...state.goalTargets,...(incoming.goalTargets||{})}};save();alert('Backup restored successfully.')}}catch(err){alert('Could not import this file. Please select a valid Arjun Money Manager JSON backup.')}e.target.value='';};
render();
