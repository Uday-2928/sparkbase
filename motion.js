const video = document.querySelector('.hero video')
const control = document.querySelector('.playback')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let paused = reduced.matches
let visible = true

function syncVideo() {
  if (paused || !visible || document.hidden) video.pause()
  else video.play().catch(() => {
    if (video.paused) updateControl()
  })
}
function updateControl() {
  control.setAttribute('aria-label',video.paused ? 'Play writing video' : 'Pause writing video')
  control.classList.toggle('paused',video.paused)
}
control.onclick = () => {
  paused = !video.paused
  syncVideo()
}
video.addEventListener('play',updateControl)
video.addEventListener('pause',updateControl)
video.addEventListener('error',()=>control.hidden=true)
document.addEventListener('visibilitychange',syncVideo)
new IntersectionObserver(([entry])=>{
  visible = entry.isIntersecting
  syncVideo()
}).observe(video)
updateControl()
syncVideo()

const story = document.querySelector('.story')
const audience = document.querySelector('#who')
const cards = [...audience.querySelectorAll('[data-type]')]
const photos = [...story.querySelectorAll('img')]
const clamp = n => Math.min(1, Math.max(0, n))
const smooth = n => n*n*(3-2*n)
let pending = false

// All distances track page position so the cards retrace their paths on scroll up.
function render() {
  pending = false
  const top = audience.getBoundingClientRect().top
  const bounds = story.getBoundingClientRect()
  const w = innerWidth, h = innerHeight
  const compact = w <= 800
  const entrance = (h-top)/h
  const progress = (h * .74 - bounds.top)/(bounds.height - h * .33)
  const targets = compact
    ? [[-32,-26,-7],[29,26,5],[32,-26,7],[-27,26,-5],[0,-32,-4]]
    : [[-29,-13,-6],[27,19,4],[29,-16,6],[-24,20,5],[1,-32,-5]]

  cards.forEach((card,i)=>{
    const t = reduced.matches ? 1 : smooth(clamp((entrance - (3-i)*.035)/.4))
    card.style.transform = 'translateX('+((t-1)*w*.24)+'px)'
  })
  photos.forEach((photo,i)=>{
    // Reveal the top and right photographs first, then clear the headline.
    const delay = [.20,.09,.03,.15,0][i]
    const [x,y,angle] = targets[i]
    const p = reduced.matches ? 1 : clamp((progress-delay)/.68)
    const t = smooth(p)
    const left = (x - (1-t)*(x<0 ? 14 : 40))*w/100
    const lift = (y*t + (1-t)*(i%2 ? 16 : -8))*h/100
    const z = -170*(1-t)
    photo.style.opacity = clamp(p*5)
    photo.style.transform = 'translate3d('+left+'px,'+lift+'px,'+z+'px) rotateY('+((1-t)*-38)+'deg) rotate('+(angle+(1-t)*-14)+'deg)'
  })
}
function schedule() {
  if (!pending) requestAnimationFrame(render)
  pending = true
}
addEventListener('scroll',schedule,{passive:true})
addEventListener('resize',schedule)
new ResizeObserver(schedule).observe(audience)
reduced.addEventListener('change',()=>{
  paused = reduced.matches
  syncVideo()
  schedule()
})
render()
