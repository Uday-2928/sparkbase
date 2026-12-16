import '@fontsource/anton/latin-400.css'
import {typeset} from './display'
typeset()
const $=s=>document.querySelector(s)
const modal=$('#draft'), form=$('form'), step=$('#step')
const toggles=document.querySelectorAll('nav [aria-controls]')
function menu(selected){
 for (const btn of toggles){
  const open=btn===selected && btn.getAttribute('aria-expanded')!=='true'
  btn.setAttribute('aria-expanded',String(open))
  document.getElementById(btn.getAttribute('aria-controls')).hidden=!open
 }
}
document.addEventListener('click',event=>menu(event.target.closest('nav [aria-controls]')))
document.addEventListener('keydown',event=>{if(event.key==='Escape')menu()})
document.querySelectorAll('.pitch').forEach(btn=>btn.onclick=()=>{
 step.close()
 modal.showModal()
})
document.querySelectorAll('.close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close())
const track=$('.track')
document.querySelectorAll('#how .switch button').forEach((btn,i)=>btn.onclick=()=>{
 const max=track.scrollWidth-track.clientWidth, current=track.scrollLeft
 const shift=track.firstElementChild.offsetWidth+2
 const left=i?(current>=max-2?0:current+shift):(current<=2?max:current-shift)
 track.scrollTo({left,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
})
const help=[
 'Start with a person and a problem. For example, “My neighbors need tools for occasional repairs. I want to build a site where we can lend them to each other.”',
 'Be precise about what someone can offer. A few hours of design help, a camera for two days or a budget for hosting tells a potential backer how to help.',
 'Pick a small test you can finish together. Show a working page to five neighbors or invite a few actors to read your script. Use their feedback to choose the next step.'
]
document.querySelectorAll('.track article button').forEach((btn,i)=>btn.onclick=()=>{
 $('#step h3').textContent=btn.parentNode.querySelector('h3').getAttribute('aria-label')
 $('#step p').textContent=help[i]
 step.showModal()
})
function logo(){
 const y=$('header').offsetHeight/2
 const onImage=[...document.querySelectorAll('.hero,.projects article,.showcase,.end')].some(section=>{
  const rect=section.getBoundingClientRect()
  return rect.top<=y && rect.bottom>=y
 })
 $('header').classList.toggle('light',!onImage)
}
addEventListener('scroll',logo,{passive:true})
addEventListener('resize',logo)
logo()
const artwork=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){
  artwork.disconnect()
  import('./art.js').catch(()=>$('.showcase').hidden=true)
 }
},{rootMargin:'600px'})
artwork.observe($('.showcase'))

try{
 const data=JSON.parse(localStorage.sparkbaseDraft || '{}')
 for(const key of ['project','idea','need'])if(data[key])form.elements[key].value=data[key]
}catch{}
form.oninput=()=>$('form output').value=''
form.onsubmit=e=>{
 e.preventDefault()
 try{
 localStorage.sparkbaseDraft=JSON.stringify(Object.fromEntries(new FormData(form)))
 $('form output').value='Draft saved on this device.'
 }catch{$('form output').value='Browser storage unavailable. Copy your pitch before closing.'}
}



import './motion.js'
