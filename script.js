const $=id=>document.getElementById(id);let people=['Ali','Sara','Usman'],expenses=[{desc:'Dinner',payer:'Ali',amount:4500},{desc:'Petrol',payer:'Sara',amount:3000}];
const fmt=n=>'Rs '+Math.round(Math.abs(n)).toLocaleString('en-PK');
function render(){$('payer').innerHTML=people.map(p=>'<option>'+p.replace(/</g,'&lt;')+'</option>').join('');let total=expenses.reduce((s,e)=>s+e.amount,0),share=people.length?total/people.length:0,bal={};people.forEach(p=>bal[p]=-share);expenses.forEach(e=>{if(bal[e.payer]!==undefined)bal[e.payer]+=e.amount});
$('balances').innerHTML=people.length?people.map(p=>'<div class="item"><span><strong>'+p.replace(/</g,'&lt;')+'</strong><br><small>'+(bal[p]>=0?'Should receive':'Should pay')+'</small></span><b>'+fmt(bal[p])+'</b></div>').join(''):'<p class="muted">Add at least two people.</p>';
let debtors=people.filter(p=>bal[p]<-0.5).map(p=>[p,-bal[p]]),creditors=people.filter(p=>bal[p]>0.5).map(p=>[p,bal[p]]),out=[];
while(debtors.length&&creditors.length){let d=debtors[0],c=creditors[0],pay=Math.min(d[1],c[1]);out.push('<div class="item"><span><strong>'+d[0].replace(/</g,'&lt;')+' → '+c[0].replace(/</g,'&lt;')+'</strong></span><b>'+fmt(pay)+'</b></div>');d[1]-=pay;c[1]-=pay;if(d[1]<0.5)debtors.shift();if(c[1]<0.5)creditors.shift()}
$('settlements').innerHTML=out.length?out.join(''):'<p class="muted">Everyone is settled ✓</p>';
$('expenses').innerHTML=expenses.map((e,i)=>'<div class="item"><span><strong>'+e.desc.replace(/</g,'&lt;')+'</strong><br><small>Paid by '+e.payer.replace(/</g,'&lt;')+'</small></span><span><b>'+fmt(e.amount)+'</b> <button class="ghost" data-del="'+i+'">×</button></span></div>').join('');
document.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{expenses.splice(+b.dataset.del,1);render()});
$('peopleCount').textContent=people.length;$('total').textContent=fmt(total);$('share').textContent=fmt(share)}
$('addPerson').onclick=()=>{let n=$('person').value.trim();if(!n)return;if(people.includes(n))return alert('That person is already added.');people.push(n);$('person').value='';render()};
$('addExpense').onclick=()=>{let d=$('desc').value.trim()||'Expense',a=+$('amount').value;if(!people.length||!(a>0))return alert('Add people and a valid amount.');expenses.push({desc:d,payer:$('payer').value,amount:a});$('desc').value='';$('amount').value='';render()};
$('sample').onclick=()=>{people=['Ali','Sara','Usman','Ayesha'];expenses=[{desc:'Dinner',payer:'Ali',amount:6400},{desc:'Petrol',payer:'Sara',amount:3000},{desc:'Tickets',payer:'Ayesha',amount:2400}];render()};
$('clear').onclick=()=>{people=[];expenses=[];render()};render();
