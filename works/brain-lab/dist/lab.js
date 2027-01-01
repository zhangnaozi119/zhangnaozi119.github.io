'use strict'
const extras=[
 ['逻辑排序','推断谁排第几','#ffe4c4','根据所有前后关系，从队首开始推算指定位置的人。'],
 ['数字闪现','由小到大点数字','#e5e4ff','记住数字位置。数字隐藏后，按从小到大的顺序点完所有亮过的格子。'],
 ['视觉搜索','找出唯一的异类','#d7f6ea','观察所有圆环，找出缺口方向不同的那一个。'],
 ['记忆更新','回想前几张图','#ffe2ed','看完连续出现的图案，判断最后一张和它之前第 N 张是否相同。每道题的 N 会标在上方。'],
 ['空间拼图','选出缺失的拼块','#d5eaff','把候选拼块按题目要求旋转，选出刚好填满白色区域的那块。'],
 ['观察侦探','找出变动的位置','#fff0bf','记住物品的位置。短暂遮挡后，一个物品会被替换，点出它的位置。']
]
draws.push(
 '<path fill="#ffb24e" d="M6 48H34V22H65V61H94V88H6Z"/><path fill="#ffe040" d="m50 3 7 13 15 2-11 11 3 15-14-7-14 7 3-15-11-11 15-2Z"/><path d="M34 48v40m31-27v27m-20-30 6-3v18" stroke-width="5"/>',
 '<rect x="15" y="12" width="69" height="78" rx="12" fill="#af98ff" transform="rotate(-9 50 50)"/><path d="M33 26h34L41 76" stroke-width="11" stroke="white"/><path d="m70 42-19 24h14l-4 19 25-29H72Z" fill="#ffe65c"/>',
 '<path d="M58 62 82 86" stroke-width="20"/><path d="M58 62 82 86" stroke="#ffae47" stroke-width="13"/><circle cx="41" cy="40" r="33" fill="#55d6ae"/><circle cx="41" cy="40" r="24" fill="white"/><path d="M22 40Q41 14 60 40 41 66 22 40Z" fill="#b3eaff"/><circle cx="41" cy="40" r="7" fill="#161522"/>',
 '<g transform="rotate(-10 50 50)"><rect x="24" y="12" width="61" height="62" rx="9" fill="#fc7999"/><rect x="12" y="25" width="61" height="62" rx="9" fill="#fff"/><path d="M43 48C24 22 8 55 43 74 77 55 62 23 43 48Z" fill="#ff719c"/></g>',
 '<path fill="#72baff" d="M13 26H36C24-2 72-2 60 26H84V49C56 37 56 82 84 69V90H13V68C42 80 39 37 13 48Z"/><path d="M40 47v8m15-8v8m-13 9q6 6 12 0"/>',
 '<path d="M7 30h24l6-12h26l7 12h22v52H7Z" fill="#fbb84d"/><path d="M7 40h85v30H7Z" fill="#ffdc65"/><circle cx="50" cy="55" r="24" fill="#fff"/><circle cx="50" cy="55" r="16" fill="#8cbcff"/><circle cx="44" cy="49" r="5" fill="white"/><circle cx="81" cy="37" r="3"/>'
)
function keyDay(date=new Date()){
 const d=new Date(date)
 return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()
}
function puzzle(r){
 const l=Math.min(4,r.ad?r.level:Math.floor(r.level*.6)),size=3+l,body=$('#task')
 r.extraHint='';r.reveal=null
 function show(title,center,options,ans,why,hint,cls='choices',style=''){
 r.correct=ans;r.why=why;r.extraHint=hint
 body.innerHTML='<h3>'+title+'</h3>'+center+'<div class="'+cls+'" style="'+style+'">'+options.map((v,j)=>'<button class="option" aria-label="选项 '+(j+1)+'" data-act="answer" data-n="'+j+'">'+(cls==='choices'?'<small>'+(j+1)+'</small>':'')+v+'</button>').join('')+'</div>'
 r.active=true;r.t0=r.clock;note(cls==='choices'?'点击选项或用数字键作答':'点击对应位置')
 }
 function preview(t,h,ms,f){
 body.innerHTML='<h3>'+t+'</h3>'+h+'<div class="meter"><i></i></div>'
 fx('flip');note('请先观察');later(ms,()=>{fx('flip');f();cue(r)},true)
 }
 if(r.i===6){
 const names=shuffle(['小林','小夏','小苏','小周','小宋','小方','小陈','小吴']).slice(0,Math.min(size,6))
 let pos=rnd(names.length),pairs=names.slice(1).map((v,j)=>l>1&&rnd(2)?v+' 在 '+names[j]+' 后面':names[j]+' 在 '+v+' 前面')
 const opts=shuffle([names[pos],...shuffle(names.filter((_,j)=>j!==pos)).slice(0,3)])
 show('从前往后，第 '+(pos+1)+' 位是谁？','<div class="clues">'+(l?shuffle(pairs):pairs).map(x=>'<span>'+x+'</span>').join('')+'</div>',opts,opts.indexOf(names[pos]),names.join(' · '),'先把前两位排好：'+names.slice(0,2).join('、'))
 }else if(r.i===7){
 const slots=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,size),nums=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,size).sort((a,b)=>a-b)
 r.path=slots;r.cursor=0;r.digits=nums
 const grid=Array.from({length:9},(_,j)=>nums[slots.indexOf(j)]||'')
 preview('记住数字的位置','<div class="board digits">'+grid.map(v=>'<span>'+v+'</span>').join('')+'</div>',2600+150*l,()=>{
 show('按数字从小到大点击','',grid.map(v=>v?'?':''),slots[0],'正确顺序：'+nums.join('、'),'黄色是下一步','board digits')
 document.querySelectorAll('#task button').forEach((e,j)=>{if(!grid[j])e.disabled=true})
 })
 }else if(r.i===8){
 const side=3+l,a=rnd(4)*90,target=rnd(side*side)
 const rings=Array.from({length:side*side},(_,j)=>'<svg viewBox="0 0 50 50" aria-hidden="true" style="transform:rotate('+(a+(j===target?(l?90:180):0))+'deg)"><circle cx="25" cy="25" r="16" fill="none" stroke="#293568" stroke-width="6" stroke-dasharray="'+(77+2*l)+' 40"/></svg>')
 show('哪个圆环的缺口方向不同？','',rings,target,'在第 '+(1+Math.floor(target/side))+' 行，第 '+(1+target%side)+' 列','留意第 '+(1+Math.floor(target/side))+' 行','board rings','--columns:'+side)
 }else if(r.i===9){
 const n=1+Math.floor(l/2),list=shuffle(tokens).slice(0,3+l),ref=list.at(-n),last=rnd(2)?ref:pick(tokens.filter(v=>v!==ref)),title='最后一张和往前第 '+n+' 张相同吗？'
 let j=0
 function flash(){
 if(j===list.length){
 show(title,'<div class="recall">'+last+'</div>',['相同','不同'],last===ref?0:1,'对比图案为 '+ref+' 和 '+last,'回看目标 '+ref)
 cue(r);return
 }
 body.innerHTML='<h3>'+title+'</h3><div class="recall enter">'+list[j++]+'</div>';note('第 '+j+' / '+(list.length+1)+' 张 · 记住最近 '+n+' 张');fx('pick',j);later(980-l*65,flash)
 }
 flash()
 }else if(r.i===10){
 const dim=l>2?4:3,range=Array.from({length:dim*dim},(_,i)=>i)
 const rot=a=>a.map(x=>(x%dim)*dim+dim-1-Math.floor(x/dim)).sort((x,y)=>x-y)
 function tiles(){
 const a=[rnd(dim*dim)]
 while(a.length<3+l){const x=pick(a),y=x+pick([1,-1,dim,-dim]);if(range.includes(y)&&!a.includes(y)&&Math.abs(x%dim-y%dim)<2)a.push(y)}
 return a.sort((x,y)=>x-y)
 }
 const opts=[];while(opts.length<4){let t=tiles();if(!opts.some(a=>a.join()==t.join()))opts.push(t)}
 const right=rnd(4),turn=l<2?0:l===4?2:1
 let hole=opts[right];for(let j=0;j<turn;j++)hole=rot(hole)
 function pic(a,inv=false){return '<span class="pixels" style="--dim:'+dim+'">'+range.map(j=>'<i class="'+(a.includes(j)!==inv?'paint':'')+'"></i>').join('')+'</span>'}
 show(turn?'哪块顺时针转 '+turn*90+'° 后能填白格？':'哪块蓝色拼图能填满白格？','<div class="recall">'+pic(hole,true)+'</div>',opts.map(a=>pic(a)),right,'正确拼块为第 '+(right+1)+' 块','拼块第一行有 '+opts[right].filter(x=>x<dim).length+' 个蓝格')
 }else{
 let count=[4,6,6,9,9][l],set=shuffle(tokens),arr=set.slice(0,count),idx=rnd(count),old=arr[idx],style='--columns:'+(count===4?2:3)
 preview('记住每个位置的图案','<div class="board detect" style="'+style+'">'+arr.map(v=>'<span>'+v+'</span>').join('')+'</div>',3000+l*130,()=>{
 body.innerHTML='<div class="recall">准备找变化</div>';later(420,()=>{arr[idx]=set[count];show('哪个位置的图案变了？','',arr,idx,old+' 变成了 '+arr[idx],'原来的图案是 '+old,'board detect',style);cue(r)})
 })
 }
}
let journal
try{journal=JSON.parse(localStorage.brainJournal||'null')}catch{}
function addEntry(s){
 const key=keyDay(s.date)
 journal.days[key]=(journal.days[key]||0)+1;journal.games++;journal.answers+=s.total;journal.hits+=s.hits;journal.combo=Math.max(journal.combo,s.combo);journal.wins+=s.wins||0
 if(s.mode===-1)journal.best=Math.min(journal.best||80,s.age)
 if(s.mode>=0)journal.played[s.mode]=true
 for(const a of s.sections||[])journal.played[a.i]=true
}
function initJournal(){
 if(!journal){journal={days:{},games:0,answers:0,hits:0,combo:0,wins:0,played:{}};historyList.forEach(addEntry)}
}
function awards(){
 return [
 ['初次放电',journal.games,1,'完成 1 局'],
 ['专注火花',journal.combo,5,'连续答对 5 题'],
 ['突触飞跃',journal.wins,3,'独立突破 3 次'],
 ['百题研究员',journal.answers,100,'完成 100 题'],
 ['探索全脑',Object.keys(journal.played).length,12,'体验 12 个专项'],
 ['一周节律',Object.keys(journal.days).length,7,'累计训练 7 天']
 ]
}
function recordRound(r,s){
 const old=awards().map(a=>a[1]>=a[2])
 s.sections=[...new Set(r.seq)].map(i=>{let p=r.past.filter(q=>q.i===i);return {i,n:p.length,h:p.filter(q=>q.hit).length}})
 s.wins=r.past.filter(p=>p.win).length;s.ms=Math.round(r.clock)
 addEntry(s)
 try{localStorage.brainJournal=JSON.stringify(journal)}catch{canSave=false}
 s.badges=awards().filter((a,i)=>!old[i]&&a[1]>=a[2]).map(a=>a[0])
}
function week(){
 return '<div class="week">'+Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()+i-6);let count=journal.days[keyDay(d)]||0;return '<span title="'+count+' 局">'+(i===6?'今天':'周'+'日一二三四五六'[d.getDay()])+'<b class="'+(count?'done':'')+'">'+(count?ic('check',16):d.getDate())+'</b></span>'}).join('')+'</div>'
}
function progressBar(){
 const dates=Object.keys(journal.days).length
 return `<button class="progressCard" data-act="journal"><span>${ic('star')} 今日已完成 ${journal.days[keyDay()]||0} 局 <small>累计 ${dates} 天 · 徽章 ${awards().filter(a=>a[1]>=a[2]).length}/6</small></span>${week()}<b>成长档案</b></button>`
}
function profile(){
 pause()
 const data=historyList.filter(s=>s.mode===-1).slice(0,10).reverse()
 const graph=data.map(s=>`<span><strong>${s.age}</strong><i style="height:${11+80-s.age}px"></i><small>${new Date(s.date).getMonth()+1}/${new Date(s.date).getDate()}</small></span>`).join('')
 const list=modes.map(([name],i)=>{
 let samples=historyList.flatMap(s=>s.sections||[]).filter(a=>a.i===i),n=samples.reduce((n,t)=>n+t.n,0),h=samples.reduce((n,t)=>n+t.h,0)
 return `<div class="metric">${art(i)}<b>${name}</b><span>Lv.${skills[i].level+1}</span><span>${n?Math.round(h/n*100)+'%':'—'}</span></div>`
 }).join('')
 openBox('成长档案',`<div class="totals"><span>训练天数<b>${Object.keys(journal.days).length}</b></span><span>总答题数<b>${journal.answers}</b></span><span>最高连击<b>${journal.combo}</b></span></div>${week()}
 <button class="secondary" data-act="recent">${ic('history',18)}最近 60 局明细</button>
 <h3>游戏脑龄 · 最近 10 次</h3>${data.length?'<div class="graph">'+graph+'</div><small>单位为岁，柱越高表示本局得分越高。仅供娱乐。</small>':'<small>完成一次脑龄挑战后，这里会记录变化。</small>'}
 <h3>研究徽章</h3><div class="medals">${awards().map(([name,n,t,desc])=>`<div class="${n>=t?'earned':''}">${ic('star',28)}<b>${name}</b><small>${desc}</small><small>${n>=t?'已获得':n+' / '+t}</small></div>`).join('')}</div>
 <h3>专项表现</h3><small>自适应等级与最近 60 局的答题正确率。旧版没有分项数据的记录不参与统计。</small>${list}
 <small>${canSave?'数据保存在当前设备的浏览器中。':'本次数据未能持久保存。'}</small>`,'journal')
 modal.scrollTop=0
}
function recap(r,s){
 const weak=s.sections.filter(a=>a.h<a.n).sort((a,b)=>a.h/a.n-b.h/b.n)[0]
 return (s.badges.length?'<div class="earnedBanner">'+ic('star')+' 解锁徽章 · '+s.badges.join('、')+'</div>':'')+
 (weak?'<button class="practice" data-act="start" data-n="'+weak.i+'">再练一项 · '+modes[weak.i][0]+'</button>':'')+
 '<button class="practice" data-act="journal">查看成长档案</button>'
}
function lesson(r){
 r.lesson=true
 const examples=[
 '例题　8 + 7 = ？　选 15。','先看图案，再回忆它藏在哪张牌下。','2、4、8、16，每次乘 2，下一项是 32。','看到 3 + 4 = 7 就点；看到 3 + 4 = 8 就等待。','等所有神经元熄灭，再依次点击。','看到 <b style="color:#2356fa">红</b> 时，选「蓝」。','小夏在小苏前，小苏在小林前。第二位是小苏。','如果出现 8、2、5，按 2、5、8 的位置点击。','从左到右逐行扫视，比较每个圆环的开口。','往前 2 张时，依次出现星、月、星，选「相同」。','先找白色空格的拐角，再比较蓝色拼块的方向。','可以按行记忆，再逐行寻找替换的图案。'
 ]
 if(r.ad)$('#hint').disabled=true
 $('.training').innerHTML=`<div class="lesson enter"><img src="prof.webp" alt="脑博士"><div><h3>${modes[r.i][0]}怎么玩？</h3><p>${modes[r.i][3]}</p></div><div class="example">${examples[r.i]}</div>
 <button class="primary" data-act="begin">${ic('play',18)}开始答题</button><button data-act="skip">跳过全部教学</button></div>`
}
function beginLesson(skip=false){
 const r=run
 if(!r?.lesson||r.paused)return
 if(skip)prefs.tutorial=false
 prefs['seen'+r.i]=true;save();r.lesson=false;r.tick=performance.now()
 fx('start');next()
}
