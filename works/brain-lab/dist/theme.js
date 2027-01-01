;(()=>{
 const root=document.documentElement
 function select(name){
  root.classList.toggle('fusion',name==='fusion')
  for(const id of ['fusion','comic'])document.getElementById(id).setAttribute('aria-pressed',String(name===id))
  try{localStorage.setItem('labTheme',name)}catch{}
 }
 let theme
 try{theme=localStorage.getItem('labTheme')}catch{}
 select(theme==='comic'?'comic':'fusion')
 for(const id of ['fusion','comic'])document.getElementById(id).onclick=()=>select(id)
})()
