// Illustrative game signals. These are not measurements of the player.
const networkIcon='<svg aria-hidden="true" viewBox="0 0 26 26" width="23" height="23" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path fill="none" d="m5 10 10-6 6 13-15 5Z M5 10l16 7M15 4 6 22"/><g fill="#fff"><circle cx="5" cy="10" r="3"/><circle cx="15" cy="4" r="3"/><circle cx="21" cy="17" r="3"/><circle cx="6" cy="22" r="2.5"/></g></svg>'
const brainNodes=[[39,146],[91,89],[117,172],[174,50],[206,127],[202,201],[281,67],[289,148],[352,115],[403,170],[324,208]]
const links=[[0,1],[0,2],[1,3],[1,2],[1,4],[2,4],[2,5],[3,4],[3,6],[4,6],[4,7],[4,5],[5,7],[6,8],[6,7],[7,8],[7,9],[8,9],[7,10],[10,9]]
function brainMap(){
 const wires=links.map(([a,b])=>'M'+brainNodes[a]+'L'+brainNodes[b]).join('')
 return `<span class="brainMap"><img src="brain.webp" alt=""><svg viewBox="0 0 450 300" aria-hidden="true"><path d="${wires}" stroke="#202358" stroke-width="4" opacity=".5" fill="none"/><path d="${wires}" fill="none" stroke="#fdf8ff" stroke-width="1.6" opacity=".85"/>
 ${brainNodes.map(([x,y],j)=>`<g transform="translate(${x},${y})"><circle class="aura" style="animation-delay:-${j*.57}s" r="14" fill="#72ffff"/><circle r="${j===4?10:7}" stroke="#0a1747" stroke-width="3" fill="${j===4?'#ffe352':'#64f5ed'}"/><circle r="3.4" fill="white"/></g>`).join('')}
 ${[[0,1,3,6,8,9],[0,2,4,7,10,9],[5,4,6,7,8],[2,1,4,5,7]].map((line,i)=>`<path class="spike" d="M${line.map(p=>brainNodes[p]).join('L')}" pathLength="100" style="animation-delay:-${i*1.3}s"/>`).join('')}
 </svg></span>`
}
function neuron(x,y,size=1,angle=0,color='#68f0fa'){
 return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size})" stroke="${color}" stroke-linejoin="round" stroke-linecap="round">
 <path d="M-4 4Q-23 8-35 24L-48 27M-34 24l-2 11-7 7m7-7 4 9M-17 10l-11-3-12 4m11-4-6-7M-6-1l-20-13-19-4m19 4-6-15m-4 13-10 5M-2-5l-5-21-10-13m10 13 6-13 6-6M4-7l7-10 3-14m-4 17 16-9m-7 4 6-12M2 5l-5 16 7 13m-7-13-10 12-8 3M8 5l14 15 14 2m-14-2 1 12 9 9" fill="none" stroke-width="2.2"/>
 <path d="M-27-14Q-7-7-7-26Q-1-1 11-17Q4-2 31 1Q8 1 19 17Q2 2-3 21Q-6 2-21 13Q-2 1-27-14" fill="${color}"/><circle r="10" fill="${color}"/><circle r="5.4" stroke="#10204d" stroke-width="2" fill="white"/></g>`
}
function field(){
 return `<svg class="field" viewBox="0 0 580 355" fill="none" aria-hidden="true"><g stroke="#50dee9" stroke-width="1.6"><path d="M-5 0Q30 120 86 76T232 100L337 45Q440-10 516 55T600 73M-4 250Q64 147 86 76M86 76C157 133 42 250 85 284S202 265 289 357M516 55Q562 110 495 201T527 286L600 265M527 286Q490 279 435 380M85 284Q108 358 80 369"/></g>
 ${neuron(86,76,1.05,14)}${neuron(516,55,.9,68,'#aba2ff')}${neuron(85,284,.89,-8,'#aaa0ff')}${neuron(527,286,1.2,160)}
 ${Array.from({length:44},(_,i)=>`<circle cx="${i*181%580}" cy="${i*i*41%355}" r="${i%3+1}" fill="${i%3?'#73edf9':'white'}"/>`).join('')}</svg>`
}
function hero(today){
 return `<section class="hero enter"><div class="copy">
 <div class="label">${ic('bolt',19)}自适应训练</div><h1>今日<span>脑力训练</span></h1>
 <p>${plan().map(i=>modes[i][0]).join(' · ')}</p>
 <div class="actions"><button class="primary" data-act="start" data-n="-2">${ic('play')}开始训练</button><button class="ageStart" data-act="start" data-n="-1">${today?'再测脑龄':'测测脑龄'}</button></div>
 <button class="how" data-act="rules">每轮 15 题 · 难度随表现调整 ${ic('info',16)}</button></div>
 ${field()}<button class="brainTouch" data-act="fire" aria-label="静息态示意，点击发送神经信号">${brainMap()}<span class="state"><i></i><span class="stateName">静息态 · 点击激活</span></span></button>
 </section>`
}
let resetImpulse,resetDemo
function impulse(b){
 clearTimeout(resetImpulse)
 b.classList.remove('firing');void b.offsetWidth;b.classList.add('firing')
 b.querySelector('.stateName').textContent='信号传递中'
 for(let i=0;i<5;i++)tone(290+i*132,.38,.16,.09*i,610+i*152)
 resetImpulse=setTimeout(()=>{b.classList.remove('firing');b.querySelector('.stateName').textContent='静息态 · 点击激活'},1800)
}
const peaks=[['信息处理速度','约 18–19 岁','数字与符号配对等速度任务的平均成绩在这一阶段接近峰值。'],['短时记忆','约 25–35 岁','一些短时记忆任务的平均成绩在 25 岁左右进入平台期，到 35 岁左右开始下降。'],['词汇知识','约 70 岁','该研究的一组在线词汇测试在 60 多岁后期至 70 岁出头达到高峰。其他样本的峰值更早。']]
function ages(){
 return `<button class="ageStrip" data-act="ages">
 <span class="targetAge">${ic('star',24)}<span>游戏最佳脑龄</span><b>20 岁</b></span>
 <span class="researchTitle">脑力几岁最强？${ic('info',17)}</span>
 <span class="findings">${peaks.map(([k,a])=>`<span>${k}<b>${a}</b></span>`).join('')}</span></button>`
}
function ageDetails(){
 pause();openBox('脑力几岁最强？',`<p><b>不同能力在不同年龄达到高峰。</b>下列年龄是研究中特定任务的群体趋势，无法预测个人表现。</p>
 ${peaks.map(([k,a,d])=>`<div class="ageRow"><div><b>${k}</b><strong>${a}</strong></div><small>${d}</small></div>`).join('')}
 <p class="gameAge">${ic('star',21)} <b>游戏最佳脑龄为 20 岁</b><br>这个目标由游戏计分规则设定，不能用于推断真实脑龄。你可以在相同设备上对比自己的历次成绩。</p>
 <div class="refs"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4441622/" rel="noopener noreferrer" target="_blank">Hartshorne 与 Germine（2015）</a> · <a href="https://news.mit.edu/2015/brain-peaks-at-different-ages-0306" rel="noopener noreferrer" target="_blank">MIT 研究解读</a></div>`, 'ages')
}
function synapse(){
 return `<svg class="synapse" role="img" aria-label="左侧末梢释放神经递质，穿过突触间隙，到达右侧受体" viewBox="0 0 400 200">
 <path d="M-4 74C81 74 72 14 144 14Q170 14 170 33V167Q170 186 145 186C72 186 76 125-4 125Z" fill="#255997" stroke="#67f4ee" stroke-width="4"/>
 <path d="M414 47Q310 58 255 15Q231-2 231 33V169Q231 203 260 187Q314 149 414 154Z" fill="#623f9b" stroke="#bc9aff" stroke-width="4"/>
 <path class="spike" pathLength="100" d="M0 100H132"/>
 ${[50,100,150].map((y,i)=>`<g transform="translate(145 ${y})"><circle r="18" stroke="#81ffff" stroke-width="2" fill="#18285a"/><g fill="#ffdd53"><circle cx="-6" cy="-3" r="4"/><circle cx="4" cy="5" r="4"/><circle cx="6" cy="-6" r="3"/></g>
 <path d="M80-10H96Q107 0 96 10H80V5Q93 0 80-5Z" fill="#ff85be" stroke="white" stroke-width="2"/>
 <circle class="molecule" r="4.3" fill="#ffde55" stroke="#fffbc5" style="animation-delay:-${i*.72}s"/>
 <circle class="molecule" r="3.6" fill="#ffde55" cy="6" style="animation-delay:-${i*.72+.22}s"/></g>`).join('')}
 <circle r="8" cx="196" cy="100" fill="#ffda43" class="staticMol"/>
 </svg>`
}
function twoNeurons(){
 return `<svg viewBox="0 0 400 200" aria-hidden="true" class="pair"><path d="M77 96Q109 115 150 99T226 94L263 96" fill="none" stroke="#6adefd" stroke-width="5"/>${neuron(331,100,1.52,0,'#ff96c9')}${neuron(77,96,1.64)}
 <path d="M213 89Q242 55 262 81M232 95Q245 125 280 117" fill="none" stroke="#6adefd" stroke-width="3"/>
 <path class="spike" d="M77 96Q109 115 150 99T226 94L263 96" pathLength="100"/>
 <circle cx="265" cy="96" r="6" fill="#ffec62"/><circle cx="263" cy="81" r="5" fill="#ffec62"/><circle cx="280" cy="117" r="5" fill="#ffec62"/></svg>`
}
const science=[
 ['静息态','休息时，大脑也在活动','没有特定任务时，大脑的许多区域仍有自发活动。有些区域的信号起伏彼此相关，研究者由此识别出静息态网络。','https://pmc.ncbi.nlm.nih.gov/articles/PMC4988751/'],
 ['神经元','信号沿着轴突传递','神经元通过树枝状的突起接收信息。电信号可沿轴突传到末梢，再经突触把信息传给其他细胞。','https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-life-and-death-neuron'],
 ['神经递质','信号如何跨过突触间隙？','在化学突触中，轴突末梢释放神经递质。黄色小点代表递质分子，它们穿过间隙，与另一侧的受体结合。连续答对三题时，留意连击提示旁的这个小动画。','https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain']
]
function atlas(i=0){
 pause()
 let [name,title,desc,url]=science[i]
 openBox('脑科学图鉴',`<div class="atlasMenu">${science.map(([t],n)=>`<button data-act="atlas" data-n="${n}" aria-pressed="${i===n}">${t}</button>`).join('')}</div>
 <button class="diagram" data-act="demo" aria-label="演示信号传递">${[brainMap,twoNeurons,synapse][i]()}<span>点击演示</span></button>
 <h3>${title}</h3><p>${desc}</p>
 <div class="refs">动画为原理示意，未采集脑活动数据。 <a href="${url}" target="_blank" rel="noopener noreferrer">参考资料</a></div>`,'atlas')
 if(i)fx('pick',i+2)
}
function demoPulse(el){
 el.classList.remove('firing');void el.offsetWidth;el.classList.add('firing')
 tone(270,.3,.2,0,1100);tone(1290,.23,.16,.25,890)
 clearTimeout(resetDemo);resetDemo=setTimeout(()=>el.classList.remove('firing'),1900)
}
function nerveTrack(r){
 const hit=r.past[r.index]?.hit
 return `<div class="circuit ${hit?'sent':''}" style="--step:calc((100cqw - 17px) / ${r.seq.length-1})" aria-label="神经网络答题进度">${r.seq.map((_,i)=>`<i class="${r.past[i]?r.past[i].hit?'ok':'miss':i===r.index?'live':''}">${i<r.seq.length-1?'<b></b>':''}</i>`).join('')}</div>`
}
function neuralGrid(){
 return `<svg viewBox="0 0 100 100" class="nerveArt" aria-hidden="true">${neuron(52,50,.95,14,'currentColor')}</svg>`
}
