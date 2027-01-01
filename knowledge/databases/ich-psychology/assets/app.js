const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),q=$('#q')
let dims=[],refs=[],rows=[]
const levels={a:'项目相关研究',b:'同类活动研究',c:'待验证假设'},icon=p=>'<svg viewBox="0 0 24 24"><path d="'+p+'"/></svg>',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let page=0,term='',cat='',lev='',dim='',i=0,j=0,group='社区成年居民',method=0,note='',saved=JSON.parse(localStorage.getItem('heritage1')||'[]')
const DRAFT_KEY='heritage1:draft'
let evByRel={}
const EV_TYPE={rct:'随机对照试验',quasi_experimental:'准实验',pre_post:'前后测',cross_sectional:'横断研究',qualitative:'质性研究',systematic_review:'系统综述',meta_analysis:'元分析',scoping_review:'范围综述',other:'其他'}
const RISK={low:'低',some_concerns:'有一些担忧',high:'高',not_assessed:'未评估'}
const DIR={positive:'正向（指标改善）',negative:'负向',null_effect:'无显著差异',mixed:'混合',not_reported:'未报告'}
function evBlock(id){
  let v=evByRel[id];if(!v)return ''
  let h=''
  if(v.evidence&&v.evidence.length){
    h+='<h3>证据核实 · '+esc(v.evidence.length)+' 条</h3><div class="ev-list">'+v.evidence.map(e=>{
      let kv=[['样本',e.sample_n==null?'未报告':e.sample_n+' 人'],['人群',e.population],['设计',e.design],['结局',e.outcome],['效应量',e.effect_size],['方向',DIR[e.direction]||'未报告'],['偏倚风险',RISK[e.risk_of_bias]||'未评估'],['随访',e.follow_up],['核对',e.extraction_date+' · '+e.extractor]]
      return '<article class="ev-card"><div class="ev-top"><b>'+esc(e.ref_authors_year||'')+'</b><span class="ev-tag">'+esc(EV_TYPE[e.study_type]||e.study_type||'')+'</span></div><p class="ev-title">'+link(e.ref_url,esc(e.ref_title||''))+'</p><div class="ev-kv">'+kv.filter(x=>x[1]).map(x=>'<span>'+esc(x[0])+'</span><b>'+esc(x[1])+'</b>').join('')+'</div><p class="ev-note">'+esc(e.note||'')+'</p></article>'
    }).join('')+'</div>'
  }
  if(v.hypothesis_note)h+='<h3>假设推导</h3><div class="ev-hyp">'+esc(v.hypothesis_note)+'</div>'
  return h
}
const state=()=>({v:page,q:term,c:cat,d:dim,l:lev,cell:dlg.open?key():''})
function syncHash(){let p=state(),parts=[];for(let k of ['v','q','c','d','l','cell'])if(p[k]!==''&&p[k]!==0)parts.push(k+'='+encodeURIComponent(p[k]));try{history.replaceState(null,'',location.pathname+'#'+parts.join('&'))}catch(e){}}
function applyHash(){let h=new URLSearchParams(location.hash.slice(1));page=Math.min(4,Math.max(0,+(h.get('v')||0)||0));term=h.get('q')||'';cat=h.get('c')||'';dim=h.get('d')||'';lev=h.get('l')||'';q.value=term;let c=h.get('cell');if(c&&/^\d+-\d+$/.test(c)){let [k,l]=c.split('-').map(Number);if(rows[k]&&dims[l]&&rows[k][7][l]!=='-')return [k,l]}return null}
function saveDraft(){localStorage.setItem(DRAFT_KEY,JSON.stringify({i,j,group,method,note}))}
function loadDraft(){let d={};try{d=JSON.parse(localStorage.getItem(DRAFT_KEY)||'{}')}catch(e){}i=+d.i||0;j=+d.j||0;group=d.group||'社区成年居民';method=+d.method||0;note=d.note||''}
async function loadData(){
  try{let [a,b,c,e]=await Promise.all(['dims','refs','rows','evidence'].map(n=>fetch('./data/'+n+'.json').then(r=>{if(!r.ok)throw 0;return r.json()})));dims=a;refs=b;rows=c;evByRel=e}
  catch(e){let d=window.HERITAGE_DATA||{};dims=d.dims||[];refs=d.refs||[];rows=d.rows||[];evByRel=d.evidence||{}}
  loadDraft();let cell=applyHash();counter();go(page);if(cell)detail(cell[0],cell[1])
}

function opt(a,v){return a.map((x,k)=>'<option value="'+k+'" '+(k==v?'selected':'')+'>'+esc(x)+'</option>').join('')}
function filter(a,v,t,f){return '<select aria-label="'+t+'" onchange="'+f+'"><option value="">'+t+'</option>'+a.map(x=>'<option '+(x==v?'selected':'')+'>'+x+'</option>').join('')+'</select>'}
function go(n){dlg.close();page=n;$('.hero').hidden=n!==0;$('nav').innerHTML=['关联图谱','理论索引','文献库','选题工作台'].map((x,k)=>'<button class="'+(k===n?'active':'')+'" onclick="go('+k+')">'+x+'</button>').join('');counter();[matrix,theories,books,work,library][n]();scrollTo(0,0);syncHash()}
function counter(){$('#save').innerHTML=icon('M5 3H19V22L12 17L5 22Z')+'我的收藏 '+saved.length}
function searchBy(v){term=q.value=v.trim();cat=lev=dim='';matrix()}
document.querySelectorAll('.hot button').forEach(b=>b.onclick=()=>searchBy(b.innerText))
q.oninput=()=>{term=q.value.trim();matrix()}
function matrix(){
let count=0,html=rows.map((r,k)=>{
if(cat&&cat!==r[1])return ''
let hit=false,cells=dims.map((d,l)=>{
let a=r[7][l],m=a!='-'&&(!lev||lev==levels[a])&&(!dim||dim==d[0])&&[r[0],r[1],r[3],r[4],r[8].split('|')[l],...d.slice(0,5)].join(' ').toLowerCase().includes(term.toLowerCase())
if(m)hit=true
return '<td>'+(m?'<button class="cell" title="'+r[0]+' · '+d[0]+' · '+levels[a]+'" onclick="detail('+k+','+l+')"><i class="dot '+a+'"></i></button>':a=='-'?'–':'')+'</td>'}).join('')
if(!hit)return ''
count++;return '<tr><td><button class="row" onclick="this.closest(\'tr\').querySelector(\'.cell\').click()">'+icon(r[9])+'<span><b class="name">'+r[0]+'</b><small>'+r[1]+'</small></span></button></td>'+cells+'</tr>'}).join('')
main.innerHTML='<div class="flex"><h2>关联矩阵</h2><div class="tools">'+filter([...new Set(rows.map(r=>r[1]))],cat,'全部门类','cat=this.value;matrix()')+filter(dims.map(d=>d[0]),dim,'全部心理维度','dim=this.value;matrix()')+filter(Object.values(levels),lev,'全部依据','lev=this.value;matrix()')+((term||lev||dim||cat)?'<button onclick="searchBy(\'\')">重置</button>':'')+'</div></div><div class="legend">'+Object.keys(levels).map(a=>'<span><i class="dot '+a+'"></i>'+levels[a]+'</span>').join('')+'<small>共 '+count+' 项非遗 · 点击圆点查看研究线索</small></div><div class="panel">'+(count?'<table><thead><tr><th>非遗项目</th>'+dims.map(d=>'<th>'+icon(d[5])+d[0]+'</th>').join('')+'</tr></thead><tbody>'+html+'</tbody></table>':'<div class="empty">未找到匹配线索，请试试“书法”或“社会联结”。 <button class="soft" onclick="searchBy(\'\')">显示全部</button></div>')+'</div><footer>圆点表示所收录资料与选题的关系，不代表疗效强弱。短横线表示暂未收录，筛选时不匹配的圆点会隐藏。本图谱仅用于科研构思。</footer>'
}
function source(k){return 'https://ich.unesco.org/en/RL/'+rows[k][2]}
function url(k){return k==5?refs[k][2]:'https://pubmed.ncbi.nlm.nih.gov/'+refs[k][2]+'/'}
function link(u,t){return '<a href="'+u+'" target="_blank" rel="noopener">'+t+'</a>'}
function paper(k){let r=refs[k];return '<article><small>'+r[0]+'</small><p>'+link(url(k),r[1])+'</p>'+r[3]+'</article>'}
function theories(){main.innerHTML='<h2>理论索引</h2><p>选择一个理论视角，查看可用于探索它的非遗活动。</p><div class="grid">'+dims.map((d,l)=>'<article><h3>'+icon(d[5])+d[1]+'</h3>'+d[2]+'<p class="muted">候选指标 · '+d[3]+'</p><div class="tools">'+rows.map((r,k)=>r[7][l]=='-'?'':'<button class="soft" onclick="detail('+k+','+l+')">'+r[0]+'</button>').join('')+'</div></article>').join('')+'</div>'}
function books(){main.innerHTML='<h2>文献库</h2><p>按非遗项目查阅研究起点和联合国教科文组织名录。综述与单项研究的适用范围见各条说明。</p>'+filter(rows.map(r=>r[0]),'','全部项目','booklist(this.value)')+'<section id="list"></section>';booklist('')}
function booklist(v){$('#list').innerHTML=rows.map((r,k)=>v&&v!==r[0]?'':'<h3>'+r[0]+'　<small>'+link(source(k),'UNESCO 项目介绍')+'</small></h3>'+paper(k)).join('')}
const key=()=>i+'-'+j,title=(k,l)=>rows[k][0]+' × '+dims[l][0],focus=()=>rows[i][8].split('|')[j],ref=()=>rows[i][7][j]=='c'?5:i
function detail(k,l){
i=k;j=l;let r=rows[i],d=dims[j],a=r[7][j]
dlg.innerHTML='<div class="flex"><small>关联图谱 / 研究线索</small><button class="close" aria-label="关闭" onclick="dlg.close()">×</button></div><h2>'+title(i,j)+'</h2><div class="tabs">'+dims.map((x,m)=>r[7][m]=='-'?'':'<button class="'+(m==j?'solid':'outline')+'" onclick="detail('+i+','+m+')">'+x[0]+'</button>').join('')+'</div><div class="tools"><button class="solid" onclick="go(3)">带入选题工作台</button><button class="outline" onclick="toggleSave()">'+(saved.includes(key())?'取消收藏':'收藏线索')+'</button></div><h3>从哪里观察</h3>'+focus()+'。<p class="muted">'+link(source(i),'查看非遗项目原始资料 · UNESCO')+'</p><h3>'+d[1]+'</h3><p>'+d[2]+'</p>可尝试记录'+d[3]+'。<h3><i class="dot '+a+'"></i> '+levels[a]+'</h3>'+(a=='c'?'这是供探索的假设，本站尚未收录该对应关系的实证研究。以下为背景阅读。':a=='b'?'可借用研究方法，具体项目的效果仍需检验。':'文献涉及该实践与相关指标，具体机制仍需验证。')+evBlock(key())+'<h3>书目依据</h3>'+paper(ref())
if(!dlg.open)dlg.showModal();dlg.scrollTop=0;syncHash()}
dlg.onclick=e=>{if(e.clientX<dlg.getBoundingClientRect().left){dlg.close();syncHash()}}
dlg.addEventListener('close',syncHash)
function toggleSave(){if(saved.includes(key()))saved=saved.filter(s=>s!=key());else saved.push(key());localStorage.setItem('heritage1',JSON.stringify(saved));counter();if(page==4)library();detail(i,j)}
function library(){main.innerHTML='<h2>我的收藏</h2><p>收藏保存在当前浏览器中。</p>'+(saved.length?saved.map(s=>{let [k,l]=s.split('-').map(Number);return '<article><button onclick="detail('+k+','+l+')"><b>'+title(k,l)+'</b>　'+dims[l][1]+'</button></article>'}).join(''):'<button class="solid" onclick="go(0)">去图谱收藏线索</button>')}
function work(){
let ds=dims.map((d,k)=>rows[i][7][k]=='-'?'':d[0])
main.innerHTML='<h2>选题工作台</h2><p>组合研究要素，实时生成一份可修改的研究提纲。</p><div class="grid"><section><label>非遗项目<select onchange="i=+this.value;if(rows[i][7][j]==\'-\')j=rows[i][7].search(/[abc]/);work()">'+opt(rows.map(r=>r[0]),i)+'</select></label><label>心理维度<select onchange="j=+this.value;draft()">'+ds.map((d,k)=>d?'<option value="'+k+'" '+(k===j?'selected':'')+'>'+d+'</option>':'').join('')+'</select></label><label>研究对象<input value="'+esc(group)+'" oninput="group=this.value;draft()"></label><label>方法<select onchange="method=+this.value;draft()">'+opt(['组间对照','半结构式访谈','混合方法'],method)+'</select></label><label>个人笔记<textarea placeholder="记录场地、资源或需要排除的其他解释…" oninput="note=this.value;draft()">'+esc(note)+'</textarea></label></section><article><div class="flex"><b>研究提纲</b><button class="solid" onclick="download()">导出提纲 .txt</button></div><p class="result" id="out"></p></article></div>'
draft()}
function draft(){saveDraft();
let r=rows[i],d=dims[j],g=group.trim()||'目标人群',f=ref(),a=r[7][j]
let comparison='在'+g+'中，与'+r[5]+'相比，'+r[4]+'时，'+d[3]+'有何差异？'
let interview=g+'如何描述“'+focus()+'”与'+d[0]+'的关系？'
let plan='在知情同意后尝试随机分组，匹配时长、人数与指导强度。记录基线特征，活动后比较两组指标并报告差异与不确定性。'
let ask='请参与者回顾一个具体时刻，追问“当时发生了什么？有没有相反的体验？”对访谈做主题分析并保留反例。'
$('#out').textContent=[title(i,j), '研究问题\n'+[comparison,interview,comparison+interview][method], '理论与观察\n'+d[1]+' · '+d[2]+'\n观察切口为'+focus()+'。', '方法建议\n'+[plan,ask,plan+'再选取不同体验者访谈。'+ask+'对照两类结果，解释不一致之处。'][method], '需要核查\n关注'+r[6]+'。与传承人共同确认活动形式与记录授权，允许随时退出。试测指标的适用性，避免将短期体验解释为临床疗效。','检索式\n("'+r[3]+'" OR "'+r[0]+'") AND ("'+d[4]+'" OR "'+d[0]+'")','资料依据 · '+levels[a]+'\n'+refs[f][0]+' · '+refs[f][1]+'\n'+url(f)+'\n'+refs[f][3]+'\n'+source(i),note?'笔记\n'+note:''].filter(Boolean).join('\n\n')}
function download(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+$('#out').textContent],{type:'text/plain;charset=utf-8'}));a.download=title(i,j)+'研究提纲.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
loadData()
