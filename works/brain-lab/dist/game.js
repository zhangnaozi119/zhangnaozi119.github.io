'use strict'
const $=s=>document.querySelector(s),app=$('#app'),modal=$('#popup'),music=$('#music')
const modes=[
['极速心算','快速算出结果','#dcecff','从四个选项中选出正确答案。后面会出现乘法和连续运算。'],
['瞬间记忆','记住图案位置','#ffe1eb','记下每张牌的图案和位置。盖牌后，点出指定图案刚才的位置。'],
['规律推理','找出下一个数','#ece3ff','根据数列的加减、倍数或交替变化规律，补出下一项。'],
['算式裁判','对就点，错就停','#ffead6','算式正确就点按钮，算式错误就等进度条走完。注意克制误触！'],
['神经元回响','复现放电顺序','#d7f6ea','神经元会依次亮起。全部熄灭后，按刚才的顺序点击。'],
['色彩干扰','认字色，别读字','#fff2c6','选出汉字本身的墨水颜色，忽略字义。例如绿色的「红」要选绿。']]
modes.push(...extras)
let prefs={tutorial:true,audio:true,music:true,effects:true,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches},historyList=[],canSave=true
try{Object.assign(prefs,JSON.parse(localStorage.labPreferences||'{}'));historyList=JSON.parse(localStorage.labScores||'[]')}catch{canSave=false}
function save(){try{localStorage.labPreferences=JSON.stringify(prefs);localStorage.labScores=JSON.stringify(historyList)}catch{canSave=false}}
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[j],a[i]]=[a[i],a[j]]}return a}
let context,master,started=false,run,screen='home',toastId,lastHover=0
music.volume=.15
function enable(){started=true;try{if(!context){context=new (window.AudioContext||window.webkitAudioContext)(); master=context.createGain();master.gain.value=.42;master.connect(context.destination)}if(context.state==='suspended')context.resume()}catch{} sync()}
function sync(){
 document.body.classList.toggle('reduced',!prefs.motion)
 $('#sound').innerHTML=ic(prefs.audio?'sound':'mute')
 $('#sound').ariaLabel=prefs.audio?'关闭声音':'开启声音'
 if(master)master.gain.value=prefs.audio&&prefs.effects?.42:0
 if(started&&prefs.audio&&prefs.music&&!document.hidden&&(!run||!run.paused)){if(music.paused)music.play().catch(()=>{})}else music.pause()
}
function tone(freq,d=.14,vol=.22,delay=0,to=freq,type='sine'){
 if(!context||!prefs.audio||!prefs.effects||document.hidden)return
 let o=context.createOscillator(),g=context.createGain(),t=context.currentTime+delay;o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+d+.02);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.04)
}
function ding(f){tone(f,.33,.31);tone(f*2.01,.17,.05)}
function fx(name,n=0){
 if(name==='tap')tone(520,.085,.14,0,290)
 if(name==='start'){tone(290,.24,.27,0,880);tone(1050,.29,.19,.11,1040)}
 if(name==='flip')tone(680,.095,.14,0,180,'triangle')
 if(name==='pick')ding(335+n*35)
 if(name==='right'){let f=480+Math.min(n,12)*39;ding(f);tone(f*1.48,.27,.21,.068);if(n%5===0)tone(f*2,.45,.15,.16)}
 if(name==='wrong'){tone(270,.21,.29,0,140,'triangle');tone(183,.2,.2,.12,116)}
 if(name==='win'){tone(412,.4,.33,0,824);[850,1280,1700,2140].forEach((f,i)=>tone(f,.55,.15,.12+i*.085,f*.99))}
}
function toast(s){clearTimeout(toastId);$('#toast').textContent=s;$('#toast').classList.add('on');toastId=setTimeout(()=>$('#toast').classList.remove('on'),1500)}
function burst(el,count=18,txt=''){
 if(!prefs.motion||!el)return
 let r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.4
 for(let i=0;i<count;i++){let p=document.createElement('i'),a=Math.random()*Math.PI*2,d=(count>25?380:105)*(.5+Math.random()),x=Math.sin(a)*d,y=Math.cos(a)*d*.78-65
 p.style.cssText='top:'+cy+'px;left:'+cx+'px;background:'+pick(['#ffe038','#ff829b','#4dd8b1','#628bff','#b077ff'])
 $('#fx').appendChild(p);p.animate([{transform:'scale(.5)'},{transform:'translate('+x+'px,'+y+'px) rotate(200deg)',offset:.6,opacity:1},{transform:'translate('+x*1.2+'px,'+(y+120)+'px) rotate(440deg)',opacity:0}],{duration:510+rnd(380),easing:'ease-out'}).onfinish=()=>p.remove()}
 if(txt){let p=document.createElement('b');p.style.cssText='top:'+Math.max(cy-96,60)+'px;left:'+Math.max(90,Math.min(innerWidth-90,cx))+'px';p.textContent=txt;$('#fx').append(p);setTimeout(()=>p.remove(),900)}
}
$('#atlas').innerHTML=networkIcon+'<span>脑科学图鉴</span>'
$('#brand').innerHTML=logo+'脑力研究所'
$('#history').innerHTML=ic('history')+'<span>训练记录</span>';$('#history').ariaLabel='成长档案与训练记录'
$('#gear').innerHTML=ic('gear')
function view(s){app.innerHTML=s;scrollTo(0,0)}
function home(){
 screen='home';run=null;sync()
 const today=historyList.find(s=>s.mode===-1&&new Date(s.date).toDateString()===new Date().toDateString())
 view(`${hero(today)}${progressBar()}
 <div class="sec"><h2 class="sectionTitle">${ic('grid',28)}专项训练</h2><button class="random" data-act="random">${ic('dice',22)}随机来一局</button></div>
 <section class="grid">${modes.map(([t,d,c],i)=>`<button class="tile enter" data-act="start" data-n="${i}" style="--t:${c};animation-delay:${i*.035}s">${art(i)}<span><strong>${t}</strong><small>${d}</small></span><span class="go">${ic('play',16)}</span></button>`).join('')}</section>${ages()}`)
}
function openBox(title,html,kind){
 modal.dataset.kind=kind
 modal.innerHTML='<div class="line"><h2 id="modalTitle">'+title+'</h2><button autofocus aria-label="关闭" data-act="close" class="round">'+ic('cross',19)+'</button></div>'+html
 if(!modal.open)modal.showModal()
}
function pause(){if(run&&!run.paused){run.paused=true;sync()}}
function closeBox(){modal.close();if(run){run.paused=false;run.tick=performance.now();sync()}}
function pauseMenu(){
 pause();openBox('挑战已暂停','<div class="restScene">'+field()+brainMap()+'<b>静息态</b></div><small class="restHint">没有特定任务时，脑区之间仍有自发的协同活动。图为静息态示意。</small><p>'+modes[run.i][3]+'</p><button class="primary" data-act="close">'+ic('play')+'继续挑战</button><button style="width:100%;padding:20px 0 2px" data-act="exit">结束本局，返回大厅</button>','pause')
}
function settings(){
 pause();openBox('训练设置',[['tutorial','首次教学','每个专项首次游玩时显示规则，重新开启可重看'],['audio','总声音','一键开关所有声音'],['music','背景音乐','播放研究所主题曲'],['effects','操作音效','答题、连击和过关反馈'],['motion','动画效果','粒子、弹跳和数字滚动']].map(([k,t,d])=>`<div class="bar"><div><b>${t}</b><small>${d}</small></div><button role="switch" aria-checked="${prefs[k]}" aria-label="${t}" data-act="toggle" data-key="${k}" class="switch"></button></div>`).join('')+'<button class="primary" data-act="close">完成</button>','settings')
}
function records(){
 pause();let best=historyList.filter(x=>x.mode===-1).sort((a,b)=>a.age-b.age)[0]
 openBox('训练记录',(best?'<p>最佳游戏脑龄 <b>'+best.age+' 岁</b></p>':'')+(historyList.length?historyList.map(s=>`<div class="bar"><div><b>${s.mode===-2?'自适应训练':s.mode<0?'脑龄挑战':modes[s.mode][0]}</b><small>${new Date(s.date).toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'})} · 答对 ${s.hits}/${s.total} · ${s.combo} 连击</small></div><b>${s.mode===-1?s.age+' 岁':s.score+' 分'}</b></div>`).join(''):'<div style="text-align:center"><img width="160" src="prof.webp" alt=""><p>完成第一局，留下你的第一份报告！</p></div>')+'<small>'+(canSave?'仅在当前浏览器保留最近 60 局。':'浏览器未开启存储，记录仅在本次打开时保留。')+'</small>','history')
}
const signs=tokens,colors=['红','蓝','绿','紫'],inks=['#df2746','#2356fa','#008556','#922cc6']
function start(mode){
 const daily=mode===-1
 run={mode,seq:mode===-2?plan().flatMap(i=>Array(5).fill(i)):daily?[0,0,0,0,0,1,1,1,1,2,2,2,2]:Array(mode===3?12:8).fill(mode),index:0,combo:0,max:0,score:0,past:[],used:new Set(),tick:performance.now(),clock:0}
 screen='play';fx('start');next();sync()
}
function frame(now){
 let r=run
 if(r&&!r.paused&&!r.lesson){
 r.clock+=Math.max(0,now-r.tick);r.tick=now
 let f=$('#time');if(f)f.textContent=format(r.clock)
 if(r.meter){let left=Math.max(0,(r.due-r.clock)/r.duration);r.meter.style.transform='scaleX('+left+')'}
 if(r.todo&&r.clock>=r.due){let fn=r.todo;r.todo=null;r.meter=null;fn()}
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
function later(ms,fn,show=false){run.due=run.clock+ms;run.duration=ms;run.todo=fn;run.meter=show?$('.meter i'):null}
function format(ms){let s=Math.floor(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function note(s,style=''){let e=$('.note');e.className='note '+style;e.innerHTML=s}
function stats(){
 let r=run
 $('.stats').innerHTML='<span>'+ic('star',21)+'<strong>'+r.score+'</strong> 分</span><span class="'+(r.combo>=3?'combo':'')+'">'+ic('bolt',21)+'<strong>'+r.combo+'</strong> 连击</span><span>'+ic('clock',18)+'<b id="time">'+format(r.clock)+'</b></span>'
 $('.track').innerHTML=nerveTrack(r)
}
function next(){
 let r=run
 if(r.index===r.seq.length){finish();return}
 r.i=r.seq[r.index];r.level=r.past.filter(p=>p.i===r.i).length;r.active=false;r.t0=r.clock
 let i=r.i,m=modes[i],challenge=r.mode<0,chapter=challenge&&i!==r.seq[r.index-1]
 if(chapter&&r.index>0)fx('start')
 if(!$('.stage')||r.index===0||chapter){
 view(`<section class="stage enter" style="--t:${m[2]}"><div class="stageTop"><div class="row">${art(i)}<div><small>${r.mode===-2?'自适应 · 第 '+(1+Math.floor(r.index/5))+' / 3 项':challenge?'脑龄挑战 · 第 '+(i+1)+' / 3 关':'专项训练'}</small><h2>${m[0]}</h2></div></div><div class="row"><b id="step"></b><button class="round" aria-label="暂停与规则" data-act="pause">${ic('pause',19)}</button></div></div><div class="neuralHud"></div><div class="stats"></div><div class="track"></div><div class="training"></div></section>`)
 }
 prep(r);$('#step').textContent=(r.index+1)+' / '+r.seq.length;stats()
 if(prefs.tutorial&&!prefs['seen'+i]&&(r.index===0||chapter)){lesson(r);return}
 $('.training').innerHTML='<div class="enter" id="task"></div><div class="note" role="status"></div>'
 if(i>=6)puzzle(r);else if(i===1)memory();else if(i===4)sequence();else if(i===3)judge();else quiz();cue(r)
}
function arithmetic(level){
 let a=2+rnd(level<2?9:25),b=2+rnd(level<3?9:17),c=rnd(8)+2
 if(level>=4&&level%2===0)return [a+' + '+b+' − '+c,a+b-c]
 if(level>1&&level%3===0)return [c+' × '+(b%8+2),c*(b%8+2)]
 if(level%2===1)return [(a+b)+' − '+a,b]
 return [a+' + '+b,a+b]
}
function pattern(level){
 let a=1+rnd(7),b=2+rnd(5),v=[a],t=level%5,why=['每次加 '+b,'每次乘 2','每次多加 1，下一步加 '+(b+4),'依次交替加 '+b+'、加 1','每次乘 2 再加 1'][t]
 for(let j=0;j<5;j++){let x=v.at(-1);v.push([x+b,x*2,x+b+j,x+(j%2?1:b),x*2+1][t])}
 return [v.slice(0,5).join(','),v[5],why]
}
function quiz(){
 let r=run,i=r.i,q,ans,why='',options,title,display,key
 do{
 if(i===0){[q,ans]=arithmetic(r.level);r.math=q}
 if(i===2)[q,ans,why]=pattern(r.level)
 if(i===5){ans=rnd(4);q=(r.ad?rnd(6)<r.level+2:rnd(4))?(ans+1+rnd(3))%4:ans}
 key=i+':'+q+':'+ans
 }while(r.used.has(key))
 r.used.add(key)
 if(i===5){
 options=[0,1,2,3];title='选择文字的颜色，忽略字义';display='<span style="color:'+inks[ans]+';font-size:1.32em">'+colors[q]+'</span>';why='字的颜色是'+colors[ans]+'色'
 }else{
 let nums=new Set([ans]);while(nums.size<4)nums.add(ans+pick([-3,-2,-1,1,2,3,5,10]))
 options=shuffle(nums);title=i===0?'算一算，答案是多少？':'按规律，下一项是多少？'
 display=i===0?q+' = ?':[...q.split(','),'?'].map(v=>'<em>'+v+'</em>').join('')
 }
 if(i===5&&r.ad&&r.level>=3)options=shuffle(options);r.correct=options.indexOf(ans);r.why=why||q+' = '+ans
 $('#task').innerHTML='<h3>'+title+'</h3><div class="problem '+(i===2?'sequence':'')+'">'+display+'</div><div class="choices">'+options.map((v,j)=>'<button class="option" data-act="answer" data-n="'+j+'"><small>'+(j+1)+'</small>'+(i===5?colors[v]:v)+'</button>').join('')+'</div>'
 note(matchMedia('(pointer:fine)').matches?'点击选项或按数字键 1 – 4 作答':'点击一个选项作答');r.active=true
}
function memory(){
 let r=run,size=Math.min(6,r.ad?3+r.level:4+Math.floor(r.level/2)),list=shuffle(signs).slice(0,size)
 r.correct=rnd(size);r.why=list[r.correct]+' 在第 '+(r.correct+1)+' 张'
 $('#task').innerHTML='<h3>记住图案和它们的位置</h3><div class="memory">'+list.map((v,j)=>'<button disabled class="cell turn" aria-label="第'+(j+1)+'张" data-act="answer" data-n="'+j+'">'+v+'</button>').join('')+'</div><div class="meter"><i></i></div>'
 note('盖牌后，找出指定图案');fx('flip')
 later(r.ad?3500-350*r.level:2700+size*110-r.level*110,()=>{
 $('.memory').innerHTML=list.map((_,j)=>'<button class="cell back turn" aria-label="第'+(j+1)+'张" data-act="answer" data-n="'+j+'">?</button>').join('')
 $('.training h3').innerHTML='刚才的 <span>'+list[r.correct]+'</span> 在哪里？';r.list=list;note('点击刚才出现的位置');fx('flip');r.active=true;r.t0=r.clock;cue(r)
 },true)
}
function sequence(){
 let r=run;r.path=shuffle([0,1,2,3,4,5,6,7,8]).slice(0,r.ad?3+r.level:3+Math.floor(r.level/2));r.cursor=0
 $('#task').innerHTML='<h3>记住神经元亮起的顺序</h3><div class="matrix">'+Array.from({length:9},(_,j)=>'<button class="cell" disabled aria-label="神经元'+(j+1)+'" data-act="answer" data-n="'+j+'">'+neuralGrid()+'</button>').join('')+'</div>'
 let arr=[...document.querySelectorAll('.cell')];note('观察 '+r.path.length+' 个神经元，稍后按顺序点击')
 let j=0
 function flash(){let idx=r.path[j++];arr[idx].classList.add('lit');fx('pick',idx);later(440,()=>{arr[idx].classList.remove('lit');if(j<r.path.length)later(170,flash);else{r.t0=r.clock;r.active=true;arr.forEach(e=>e.disabled=false);$('.training h3').textContent='按刚才的顺序点击';note('轮到你了！');cue(r)}})}
 later(670,flash)
}
function judge(){
 let r=run,[q,a]=arithmetic(r.ad?r.level:r.level%4),ok=rnd(3)!==0
 r.correct=ok?0:-1;r.why=q+' = '+a
 $('#task').innerHTML='<h3>等式正确就点，错误就等</h3><div class="problem">'+q+' = '+(ok?a:a+pick([1,-1,2]))+'</div><div class="meter"><i></i></div><button style="margin-top:28px;width:100%" class="option" data-act="answer" data-n="0">正确！</button>'
 note('点击或按空格，错式请等进度条走完')
 function begin(){r.t0=r.clock;r.active=true;later(r.ad?4100-r.level*400:3200-r.level*95,()=>answer(-1),true)}
 if(r.ad?!r.past.some(p=>p.i===3):!r.level){$('.problem').innerHTML=ic('clock',54);let el=$('.option');el.dataset.act='ready';el.textContent='准备好了';r.ready=()=>{$('.problem').textContent=q+' = '+(ok?a:a+pick([-1,1,2]));el.textContent='正确！';el.dataset.act='answer';r.ready=null;begin();cue(r)}}else begin()
}
function answer(idx){
 let r=run;if(!r||!r.active||r.paused||r.lesson)return
 let cells=[...document.querySelectorAll('#task button')],el=cells[idx];if(idx>=0&&(!el||el.disabled))return
 if(r.i===4||r.i===7){
 if(el.disabled)return
 r.correct=r.path[r.cursor];r.why='亮起的数字表示正确顺序'
 if(r.correct===idx){el.classList.remove('guide');el.classList.add('lit');r.cursor++;el.textContent=r.i===7?r.digits[r.cursor-1]:r.cursor;el.disabled=true;fx('pick',idx)
 if(r.cursor<r.path.length){note('已完成 '+r.cursor+' / '+r.path.length);return}}
 else r.path.forEach((k,j)=>{cells[k].textContent=r.i===7?r.digits[j]:j+1;cells[k].classList.add('lit')})
 }
 let hit=idx===r.correct,rt=Math.max(0,r.clock-r.t0)
 r.active=false;r.combo=hit?r.combo+1:0;r.max=Math.max(r.max,r.combo)
 let points=hit?100+Math.min(5,r.combo-1)*10+Math.max(0,Math.round(40-rt/100)):0
 r.score+=points;r.past.push({hit,rt,i:r.i});learn(r,hit,rt);stats()
 cells.forEach((e,j)=>{e.disabled=true;if(r.i===1){e.className='cell turn';e.innerHTML=r.list[j]}})
 if(r.correct>=0)cells[r.correct].classList.add('right')
 if(!hit&&el)el.classList.add('wrong')
 if(r.i===3&&idx<0)cells[0].textContent=hit?'成功忍住了！':'漏点了！'
 if(hit){
 if(r.combo%3===0)tone(350,.25,.15,.09,1350)
 fx('right',r.combo);burst(el||cells[0],r.combo%5===0?34:13,r.combo%5===0?r.combo+' 连击！':'+'+points)
 note((r.combo>=3?'<span class="synReward">'+synapse()+'</span>':ic('check',19))+(r.combo>=3?r.combo+' 连击！':'答对了！')+' +'+points+' 分','good')
 }else{fx('wrong');note(ic('info',18)+r.why,'bad')}
 if(r.breakthrough){note(ic('star',23)+'独立突破！ +'+points+' 分','good');burst($('.neuralHud'),32);fx('win')}
 else if(r.ad&&hit&&r.usedHint)note('方法对了！下次撤掉提示试试','good')
 else if(r.ad&&hit&&skills[r.i].level>r.level)note('升级！下一题挑战 Lv.'+(skills[r.i].level+1),'good')
 r.index++
 later(r.breakthrough?1320:hit&&r.ad?930:hit?620:[4,6,7,10].includes(r.i)?2400:1750,next)
}
function finish(){
 const r=run,daily=r.mode===-1,total=r.past.length,hits=r.past.filter(p=>p.hit).length
 const speed=r.past.reduce((s,p)=>s+(p.hit?Math.max(0,1-p.rt/[6000,4500,10000][p.i]):0),0)
 const age=daily?Math.round(80-60*(.8*hits+.2*speed)/total):null
 let s={date:Date.now(),mode:r.mode,total,hits,score:r.score,combo:r.max,age}
 let previous=historyList.find(x=>x.mode===s.mode)
 let best=previous&&(daily?age<journal.best:s.score>(journal.top?.[s.mode]||Math.max(...historyList.filter(x=>x.mode===s.mode).map(x=>x.score))))
 if(!journal.top)journal.top={}
 journal.top[s.mode]=Math.max(s.score,journal.top[s.mode]||0,...historyList.filter(x=>x.mode===s.mode).map(x=>x.score))
 recordRound(r,s);historyList.unshift(s);historyList=historyList.slice(0,60);save()
 screen='result';run=null;fx('win')
 view(`<section class="panel report enter"><div class="cap">${field()}<h2>${daily?'今日游戏脑龄':r.ad?'自适应训练完成':modes[r.i][0]+' · 训练完成'}</h2>
 <div><strong id="number">${age??s.score}</strong><b>${daily?'岁':'分'}</b></div><div class="pill">${ic('star',18)}${hits===total?'全对！完美通关':best?'刷新个人纪录':previous&&daily&&age<previous.age?'比上次进步 '+(previous.age-age)+' 岁':hits>=total*.7?'表现出色！':'挑战完成！'}</div></div>
 <div class="results"><div class="scores"><div><small>正确率</small><strong>${Math.round(hits/total*100)}%</strong></div><div><small>总用时</small><strong>${format(r.clock)}</strong></div><div><small>最高连击</small><strong>${r.max} 次</strong></div></div>
 ${[...new Set(r.seq)].map(i=>{let data=r.past.filter(p=>p.i===i),n=data.filter(p=>p.hit).length;return `<div class="detail line">${art(i)}${modes[i][0]}<span class="fill"><i style="width:${n/data.length*100}%"></i></span>${n} / ${data.length}</div>`}).join('')}
 ${recap(r,s)}
 ${r.ad?adaptiveReport(r):''}
 ${daily?'<p class="disclaimer">仅反映本局表现，不代表真实认知年龄。<br><button data-act="ages">游戏最佳脑龄 20 岁 · 查看研究</button>　 <button data-act="explain">'+ic('info',16)+'计分规则</button></p>':''}
 <div class="row"><button class="secondary" data-act="home">返回大厅</button><button class="primary" data-act="start" data-n="${s.mode}">${ic('again',19)}再来一局</button></div></div></section>`)
 const el=$('#number'),t=performance.now()
 if(prefs.motion)requestAnimationFrame(function count(now){let f=Math.min(1,(now-t)/750);el.textContent=Math.round((daily?80:0)*(1-f)**3+(age??s.score)*(1-(1-f)**3));if(f<1)requestAnimationFrame(count)})
 burst($('.cap'),70)
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b||b.disabled)return
 let a=b.dataset.act,n=Number(b.dataset.n)
 if(!started)enable()
 if(a!=='answer'&&a!=='start')fx('tap')
 switch(a){
 case 'sound':prefs.audio=!prefs.audio;sync();save();if(prefs.audio)ding(700);toast(prefs.audio?'声音已开启':'声音已关闭');break
 case 'settings':settings();break
 case 'toggle':{let k=b.dataset.key;prefs[k]=!prefs[k];if(k==='tutorial'&&prefs[k])modes.forEach((_,i)=>delete prefs['seen'+i]);if(['music','effects'].includes(k)&&prefs[k])prefs.audio=true;save();sync();modal.querySelectorAll('.switch').forEach(el=>el.setAttribute('aria-checked',prefs[el.dataset.key]));if(prefs[k])fx('right',1);break}
 case 'home':if(run)pauseMenu();else home();break
 case 'journal':case 'history':profile();break
 case 'recent':records();modal.scrollTop=0;break
 case 'rules':rules();break
 case 'region':region();break
 case 'hint':if(run?.ad&&run.active&&!run.usedHint){run.usedHint=true;cue(run)}break
 case 'fire':impulse(b);break
 case 'demo':demoPulse(b);break
 case 'atlas':atlas(n);break
 case 'ages':ageDetails();break
 case 'start':start(n);break
 case 'random':start(rnd(modes.length));break
 case 'pause':pauseMenu();break
 case 'exit':modal.close();home();break
 case 'begin':beginLesson();break
 case 'skip':beginLesson(true);break
 case 'ready':if(run?.ready)run.ready();break
 case 'answer':answer(n);break
 case 'close':closeBox();break
 case 'explain':openBox('游戏脑龄怎么算？','<p>13 题每题权重相同。答对拿到该题 80% 的基础分，另有 20% 的速度奖励。心算、记忆、推理分别在 6 秒、4.5 秒、10 秒内随作答时间线性递减，记忆展示时间不计入。答错不计分。</p><p>游戏脑龄 = 80 − 60 × 得分率，四舍五入到整数。范围为 20–80 岁，游戏最佳为 20 岁。连击加分只计入游戏积分。</p><p>这是娱乐性换算，未经人群常模验证，不能用于健康评估。</p>','explain');break
 }
})
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&started&&e.target.closest('.tile,.primary,.round')&&performance.now()-lastHover>140){lastHover=performance.now();tone(620,.06,.055,0,870)}})
document.addEventListener('keydown',e=>{
 if(modal.open||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='Escape'&&run){pauseMenu();return}
 if(!run)return
 if(run.lesson&&e.code==='Space'){e.preventDefault();beginLesson();return}
 if(run.i===3&&e.code==='Space'){e.preventDefault();if(run.ready)run.ready();else answer(0);return}
 if(/^[1-9]$/.test(e.key))answer(Number(e.key)-1)
})
modal.oncancel=e=>{e.preventDefault();closeBox()}
modal.onclick=e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeBox()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run&&!modal.open)pauseMenu();sync()})

const skills=modes.map(()=>({level:1,clean:0,miss:0,help:false,probe:false,rounds:0}))
try{JSON.parse(localStorage.labSteps||'[]').forEach((v,i)=>Object.assign(skills[i],v))}catch{}
function plan(){
 const today=new Date(),day=Math.floor(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())/86400000)
 const rotate=skills.some(s=>s.rounds)?(day%4):0
 return [[0,3,6,10],[1,4,7,9],[2,5,8,11]].map(group=>group.slice().sort((a,b)=>skills[a].rounds-skills[b].rounds||Number(skills[b].help)-Number(skills[a].help)||((group.indexOf(a)+4-rotate)%4)-((group.indexOf(b)+4-rotate)%4))[0])
}
const areas=[
 ['额叶',91,121,'额叶的部分区域参与维持任务规则、选择策略和控制反应。'],
 ['顶叶',264,69,'顶叶的部分区域参与数量加工、空间注意和信息保持。'],
 ['枕叶',390,150,'枕叶的视觉区域参与处理图形、位置和颜色等视觉信息。']
]
const zones=[[1,0],[2,1],[0,1],[0,1],[1,0],[0,2]]
zones.push([0,1],[1,2],[2,1],[0,1],[1,2],[2,0])
const tasks=['计算数量关系，同时保留中间结果。','分辨图案，并记住图案与位置的对应。','比较相邻数字，检验可能的变化规则。','核对算式，在错误时抑制点击。','保持空间位置，依次复现顺序。','分辨墨色，并抑制读字反应。']
tasks.push('整合成对线索，推断整体顺序。','保持数字和空间位置的对应关系。','辨别缺口方向，聚焦目标。','持续更新刚刚出现的图案。','在脑中旋转拼块，匹配空白区域。','比较前后两幅图案，识别改变的位置。')
function cortex(i){
 const [a,b]=zones[i].map(k=>areas[k])
 return `<span class="scan"><img src="brain.webp" alt=""><svg viewBox="0 0 450 300"><path d="M${a[1]} ${a[2]} Q210 195 ${b[1]} ${b[2]}" stroke="#fff" stroke-width="6" stroke-dasharray="9 7" fill="none"/>${[a,b].map(([,x,y],k)=>`<g transform="translate(${x} ${y})" fill="${k?'#79ffff':'#ffe856'}"><circle class="flare" r="59"/><circle r="32" stroke="#172449" stroke-width="6"/><circle r="13" fill="white"/></g>`).join('')}</svg></span>`
}
function scanBar(r){
 let i=r.i,ad=r.mode===-2,s=skills[i]
 return `<button class="brainRead" data-act="region" aria-label="查看相关脑区示意">${cortex(i)}<span><small>相关脑区示意</small>${zones[i].map(k=>areas[k][0]).join(' · ')} ${ic('info',15)}</span></button>
 <div class="levelBox">${ad?`<b>Lv.${r.level+1} · ${r.support?'辅助练习':s.probe?'突破挑战':s.clean?'独立巩固':'适应训练'}</b><button data-act="hint" id="hint">给我提示</button>`:`<b>${modes[i][0]}</b><small>答对点亮网络</small>`}</div>`
}
function region(){
 pause();const i=run.i
 openBox('任务相关脑区',`<div class="brainLarge">${cortex(i)}</div><p><b>${modes[i][0]}</b> · ${tasks[i]}</p>${zones[i].map(k=>'<p>'+areas[k][3]+'</p>').join('')}<small>仅展示部分参与区域。亮点随题型和操作变化，未测量你的脑活动。</small><button class="primary" data-act="close">继续训练</button>`,'region')
}
function prep(r){
 r.ad=r.mode===-2;r.usedHint=false;r.support=false;r.breakthrough=false
 if(r.ad){let s=skills[r.i];r.level=s.level;r.support=s.help;r.usedHint=s.help}
 $('.neuralHud').innerHTML=scanBar(r)
 $('.neuralHud').className='neuralHud'
}
function cue(r){
 if(!r.ad)return
 const btn=$('#hint')
 if(r.usedHint){btn.textContent='提示已开启';btn.disabled=true}
 else {btn.disabled=!r.active;return}
 if(!r.active)return
 const i=r.i
 if(i>=6){if(i===7)document.querySelectorAll('#task button')[r.path[r.cursor]].classList.add('guide')
 note(r.extraHint);return}
 if(i===0){
 const [a,op,b]=r.math.split(' ')
 note(r.math.split(' ').length>3?'先算 '+a+' '+op+' '+b+' = '+(+a + +b):op==='×'?'拆成 '+a+' × '+(b-1)+' 再加 '+a:op==='−'?'想一想，'+b+' 加多少等于 '+a+'？':'把 '+b+' 拆成 '+(b-1)+' 和 1，再分步相加')
 }else if(i===1){
 let alt=(r.correct+1+rnd(r.list.length-1))%r.list.length
 document.querySelectorAll('.memory button').forEach((e,k)=>{if(k!==alt&&k!==r.correct){e.disabled=true;e.className='cell';e.innerHTML=r.list[k]}})
 note('只在剩下的两张牌里找')
 }else if(i===2)note('提示 · '+r.why)
 else if(i===3){r.due+=1800;r.duration+=1800;note('多给你 1.8 秒，算错的等式不用点')}
 else if(i===4){document.querySelectorAll('.matrix button')[r.path[r.cursor]].classList.add('guide');note('黄色是下一步')}
 else if(i===5){$('#task .problem span').textContent='●';note('暂时隐藏字义，只看颜色')}
}
function learn(r,hit,rt){
 if(hit)$('.neuralHud').classList.add('surge')
 if(!r.ad)return
 $('#hint').disabled=true
 let s=skills[r.i],fast=rt<[4400,3100,7200,5500,5600,2300,9000,5200,4500,3400,7900,4000][r.i]
 const assisted=r.usedHint
 let p=r.past.at(-1);p.assisted=assisted;p.level=r.level
 if(hit){
 s.miss=0;s.help=false
 if(assisted){s.clean=0;s.probe=true}
 else{
 if(s.probe){p.win=r.breakthrough=true;s.probe=false}
 s.clean+=fast?1:.5
 if(s.clean>=2&&s.level<4){s.level++;s.probe=true;s.clean=0}
 }
 }else{
 s.clean=0;s.miss++;s.help=true;s.probe=false
 if(s.miss>=2){s.level=Math.max(0,s.level-1);s.miss=0}
 }
 if(r.seq[r.index+1]!==r.i)s.rounds++
 try{localStorage.labSteps=JSON.stringify(skills)}catch{}
}
function adaptiveReport(r){
 let wins=r.past.filter(p=>p.win).length
 return `<div class="advance"><b>独立答对 ${r.past.filter(p=>p.hit&&!p.assisted).length} 题 · 突破 ${wins} 次</b><small>${wins?'你独立完成了加难或撤掉提示后的题目。':'连续独立答对可升级，使用提示后再试一次。'}</small>下轮推荐 · ${plan().map(i=>modes[i][0]).join('、')}</div>`
}
function rules(){openBox('自适应训练',`<p>每轮 3 项，每项 5 题。从三组任务中各选一项，优先练习次数少、仍需要提示的项目。同等条件下按日期轮换。</p><p>每项单独记录 5 档难度。连续独立答对 2–4 题后加难一档，慢一点也能进阶。</p><p>答错后，下一题会提供提示。连续失误两次就降低一档。借助提示答对后，再独立解出同类题，或独立通过升级题，即记一次突破。</p><small>训练进度仅保存在本浏览器。训练和固定规则的脑龄挑战分开计分。</small><button class="primary" data-act="close">知道了</button>`,'rules')}
initJournal();sync();home()
if(typeof location!=='undefined' && /^\?train=(-1|[0-9]|1[01])$/.test(location.search))start(Number(location.search.slice(7)))
