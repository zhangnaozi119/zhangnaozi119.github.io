const latest=editions.at(-1),all=editions.flatMap(e=>e.articles)
const papers=all.map(a=>[a.title,a.journal,a.year,a.topic,a.image,a.summary,a.url,a.question,a.method,a.result,a.limit,a.train])
const idsFor=e=>e.articles.map(a=>all.indexOf(a))
const recent=editions.slice().reverse().flatMap(idsFor)
const research=recent.filter(i=>all[i].kind==='研究')
const classics=recent.filter(i=>all[i].kind==='经典')
const spots=idsFor(latest).slice(0,3)
const $=s=>document.querySelector(s),main=$('main'),nav={home:'首页',news:'研究进展',topic:'专题策划',classic:'经典回顾',lab:'认知实验',about:'关于周刊'}
$('nav div').innerHTML=Object.entries(nav).map(([k,v])=>'<a href="#'+k+'">'+v+'</a>').join('')
$('.mast').insertAdjacentHTML('afterbegin','<svg class="wave" viewBox="0 0 900 140" preserveAspectRatio="none" fill="none" stroke="#539ee4" opacity=".19">'+Array.from({length:28},(_,i)=>'<path d="M0 '+(130-i)+' C280 '+(165-i*4)+' 310 '+(-100+i*9)+' 550 '+(72+i*2)+' S800 '+(130-i*7)+' 920 '+(18+i*3)+'"/>').join('')+'</svg>')
$('.issue em').textContent=String(latest.number).padStart(3,'0')
$('.bar span').textContent=latest.date+'　｜　第 '+latest.number+' 期　·　'+latest.theme
let saved=[],slide=0,timer,delay,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
try{saved=JSON.parse(localStorage.getItem('weekly001')||'[]').filter(i=>papers[i])}catch{}
const title=i=>papers[i][0].replace('<br>',''),pic=i=>'feature'+papers[i][4]+'.webp',meta=i=>papers[i][3]+'　·　'+papers[i][1]+'　'+papers[i][2]
const section=(name,id)=>'<div class="section"><h2>'+name+'</h2>'+(id?'<a href="#'+id+'">更多 〉</a>':'')+'</div>'
const row=i=>`<a class="row" href="#p${i}"><img src="${pic(i)}" alt=""><div><div class="meta">${meta(i)}</div><strong>${title(i)}</strong><p>${papers[i][5]}</p></div></a>`
const item=i=>`<a class="item" href="#p${i}">${title(i)}<small>${papers[i][1]}　·　${papers[i][2]}</small></a>`
const lab='<a class="lab" href="#lab"><span>●　◆　▲</span><b>记忆聚光灯　→</b><br>约 30 秒 · 体验记忆中的注意切换</a>'
function rotate(n){
 clearInterval(timer);slide=(n+3)%3
 let ix=spots[slide],p=papers[ix]
 $('.hero').innerHTML=`<a class="slide" href="#p${ix}" style="--pic:url(${pic(ix)})"><div class="tag">${slide?all[ix].kind+'精选':'本期焦点'}　/　${p[3]}</div><h1>${p[0].replace(/([，、])/,'$1<br>')}</h1><p>${p[5]}</p><span class="read">阅读解读　→</span></a><div class="control"><button aria-label="上一张" data-m="-1">‹</button>${[0,1,2].map(i=>'<button aria-label="焦点'+(i+1)+'" data-m="'+(i-slide)+'" class="dot '+(i===slide?'current':'')+'"></button>').join('')}<button aria-label="下一张" data-m="1">›</button><button class="pause" aria-label="${paused?'播放':'暂停'}轮播">${paused?'▶':'Ⅱ'}</button></div>`
 $('.control').onclick=e=>{if(e.target.tagName==='BUTTON'){if(e.target.className==='pause')paused=!paused;rotate(slide+Number(e.target.dataset.m||0))}}
 if(!paused)timer=setInterval(()=>{if(!document.hidden&&!$('.hero').matches(':hover,:focus-within'))rotate(slide+1)},8500)
}
function paper(i){
 let [,,year,type,,desc,url,intro,method,result,limit,train]=papers[i]
 main.innerHTML+=`<article><h1>${title(i)}</h1><div class="meta">${meta(i)}　｜　${all[i].kind==='报道'?'新闻特写':'原始研究'}解读</div><img src="${pic(i)}" alt="主题示意图"><p>${intro}</p><h3>${all[i].kind==='报道'?'如何阅读这篇报道':'研究是怎么做的？'}</h3><p>${method}</p><h3>主要发现</h3><p>${result}</p><div class="box"><b>解读边界</b><br>${limit}</div><p><a href="${url}" target="_blank" rel="noopener">查看原文 · ${papers[i][1]}（${year}） ↗</a></p><button id="save" class="btn"></button>${train===null?'':'<a class="btn" href="./?train='+train+'">'+(train===-1?'体验游戏脑龄挑战':'体验相关专项训练')+' →</a>'}${i===0?lab:''}${section('延伸阅读')}${item(recent.find(k=>k!==i&&papers[k][3]===type)??recent.find(k=>k!==i))}</article>`
 const btn=$('#save'),sync=()=>btn.textContent=saved.includes(i)?'★ 已收藏 · 取消':'☆ 收藏文章'
 sync();btn.onclick=()=>{saved=saved.includes(i)?saved.filter(x=>x!==i):[i,...saved];sync();try{localStorage.setItem('weekly001',JSON.stringify(saved))}catch{btn.textContent+='（仅本次访问）'}}
}
function experiment(choice){
 const hall=typeof BrainLabExperiments==='undefined'||typeof document.getElementById!=='function'?'':'<article id="paradigm-hall"><h1>经典范式实验馆</h1><p>移植自开源 PsyLab Classroom 的 12 个开放层课堂范式，全部使用程序化刺激与固定种子生成试次。含练习与正式阶段、可随时退出；结果仅描述本次浏览器任务表现，不用于诊断、测脑、排名或训练效果评估。</p><div class="labHall"><div class="labGrid">'+(BrainLabExperiments.definitions.map(d=>'<button type="button" class="labCard" data-paradigm="'+d.id+'"><b>'+d.title+'</b><small>'+d.category+'　·　'+d.keys+'</small></button>').join(''))+'</div></div><div id="paradigm-stage"></div></article>';
 main.innerHTML+='<article><h1>记忆聚光灯</h1>记住左右两个数字。数字消失后，先按提示在心里复述一侧的数字，再回答问题。最后问的可能是另一侧。<div class="box test" aria-live="polite"><button class="btn">开始体验 · 共 6 轮</button></div><p>这是简化的注意切换体验，无法复现论文中的神经记录。结果不计入训练档案。</p>'+item(0)+'</article>'+hall
 if(hall){
  const open=id=>{const stage=document.getElementById('paradigm-stage');if(!stage||!BrainLabExperiments.definitions.some(d=>d.id===id))return;stage.scrollIntoView&&stage.scrollIntoView({block:'start'});BrainLabExperiments.start(id,stage,()=>{stage.innerHTML='';})};
  document.querySelectorAll('.labCard').forEach(card=>card.onclick=()=>open(card.getAttribute('data-paradigm')));
  if(choice)open(choice);
 }
 let box=$('.test'),round=0,score=[0,0],order=[0,1,0,1,0,1]
 function next(){
 if(round===6){box.innerHTML='提示同侧答对 '+score[0]+' / 3　切换侧答对 '+score[1]+' / 3<p>每种情况只有三次，差异可能来自偶然波动。</p><button class="btn">再试一次</button>';box.querySelector('button').onclick=render;return}
 let a=Math.floor(Math.random()*10),b=(a+1+Math.floor(Math.random()*9))%10,cue=Math.floor(Math.random()*2),flip=order.splice(Math.floor(Math.random()*order.length),1)[0],ask=cue^flip
 let side=['左','右'],num=[a,b]
 box.innerHTML='第 '+(++round)+' / 6 轮 · 记住两个数字<div class="digits">'+a+'   '+b+'</div>'
 delay=setTimeout(()=>{box.innerHTML='<h2>在心里复述'+side[cue]+'边的数字</h2>';delay=setTimeout(()=>{
 box.innerHTML='<h2>刚才'+side[ask]+'边是几？</h2>'+Array.from({length:10},(_,i)=>'<button class="btn">'+i+'</button>').join('')
 box.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{let ok=+btn.textContent===num[ask];score[flip]+=Number(ok);box.innerHTML=(ok?'答对了！':'正确答案为 '+num[ask])+'<br><button class="btn">'+(round===6?'查看结果':'下一轮')+'</button>';box.querySelector('button').onclick=next})
 },1300)},1550)
 }
 box.querySelector('button').onclick=next
}
function render(){
 clearInterval(timer);clearTimeout(delay)
 let [id,q]=location.hash.slice(1).split('/');id=id||'home'
 let index=/^p[0-9]+$/.test(id)&&papers[Number(id.slice(1))]?Number(id.slice(1)):-1
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+(index<0?id:all[index].kind==='经典'?'classic':'news')))
 main.innerHTML=id==='home'?'':'<a class="back" href="#home">‹ 周刊首页</a>'
 if(id==='home'){
 main.innerHTML='<div class="hero"></div><div class="cols"><div>'+section('研究进展','news')+research.slice(0,3).map(row).join('')+'</div><aside>'+section('经典回顾','classic')+classics.slice(0,3).map(item).join('')+section('认知实验','lab')+lab+'</aside></div>'+section('科学报道')+row(5)+section('往期目录')+editions.slice().reverse().map(e=>'<a class="item" href="#issue/'+e.number+'">第 '+e.number+' 期　'+e.theme+'<small>'+e.date+'</small></a>').join('');rotate(slide)
 }else if(index>=0)paper(index)
 else if(id==='lab')experiment(q)
 else if(id==='issue'){let e=editions.find(e=>e.number===Number(q))||latest;main.innerHTML+=section('第 '+e.number+' 期 · '+e.date)+'<h2>'+e.theme+'</h2><p>'+e.intro+'</p>'+idsFor(e).map(row).join('')}
 else if(id==='about')main.innerHTML+='<article><h1>关于研究周刊</h1><p>脑力研究所旗下独立中文科普栏目，面向希望读懂脑科学、认知神经科学和心理学研究的读者。与中国科学院无隶属或合作关系。</p><h3>第 001 期 · 2027 年 1 月 1 日</h3>创刊号以工作记忆为线索，跨年份选编五篇研究与一篇科学报道。文章旁的年份是原文发表年份。后续各期经编辑审阅后发布。<h3>阅读与体验</h3>每篇解读均附来源。图像为示意，互动任务仅用于理解研究问题。游戏分数不具备诊断意义。收藏保存在当前浏览器中。</article>'
 else {
 let ids={news:research,classic:classics,topic:idsFor(latest),saved}[id]||[],label=nav[id]||'我的收藏'
 if(id==='search'){let term='';try{term=decodeURIComponent(q||'')}catch{}$('input').value=term;ids=papers.map((p,i)=>i).filter(i=>papers[i].join(' ').toLowerCase().includes(term.toLowerCase()));label='搜索结果（'+ids.length+'）'}
 main.innerHTML+=section(label)+(id==='topic'?'<article><h1>'+latest.theme+'</h1>'+latest.intro+'</article>':'')+(ids.map(row).join('')||'<p>'+(id==='saved'?'还没有收藏。在文章末尾点击「收藏文章」即可保存在本浏览器。':'未找到相关内容，试试“记忆”或“睡眠”。')+'</p>')+(id==='topic'?lab:'')
 }
 scrollTo(0,0)
}
$('form').onsubmit=e=>{e.preventDefault();let h='#search/'+encodeURIComponent($('input').value.trim());if(location.hash===h)render();else location.hash=h}
window.onhashchange=render;render()
