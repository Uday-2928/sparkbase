// Five-column letter grid. Round points on the uprights meet continuous crossbars.
const alphabet = {
 A:'06021120314246 0343',B:'06003041423303 3344453606',
 C:'4130100105163645', D:'06003041453606',
 E:'40000646 0333',F:'400006 0333',G:'41301001051636454323',
 H:'0006 4046 0343',I:'0040 2026 0646',J:'1040 3035261605',
 K:'0006 031340 1346',L:'000646',M:'0600234046',N:'06004640',
 O:'103041453616050110',P:'06003041423303',Q:'103041453616050110 2446',
 R:'06003041423303 1346',S:'413010010213334445361605',
 T:'0040 2026',U:'000516364540',V:'0004264440',W:'0006234640',
 X:'0046 4006',Y:'0001234140 2326',Z:'004041050646',
 '.':'06',':':'02 05',',':'1506','?':'0110304142332324 26',
 '+':'0343 2125','-':'0343','/':'4006'
}
const narrow={'.':2,':':2,',':3,' ':2.55,I:5.66}
function lettering(text){
 let x=.55,path='',dots=''
 for(const char of text){
  for(const stroke of alphabet[char]?.split(' ')||[]){
   const points=stroke.match(/../g)
   for(let i=0;i<points.length;i++){
    const [a,b]=points[i].split('').map(Number)
    if(!i){dots+='<circle cx="'+(x+a)+'" cy="'+(b+.55)+'" r=".49"/>';continue}
    const [c,d]=points[i-1].split('').map(Number)
    if(d===b){
     path+='M'+(x+c)+' '+(b+.55)+'H'+(x+a)
    }else{
     const count=Math.round(Math.hypot(a-c,b-d))
     for(let j=1;j<=count;j++){
      const px=x+c+(a-c)*j/count,py=d+.55+(b-d)*j/count
      dots+='<circle cx="'+px.toFixed(2)+'" cy="'+py.toFixed(2)+'" r=".49"/>'
     }
    }
   }
  }
  x+=narrow[char]||5.66
 }
 return '<svg aria-hidden="true" viewBox="0 0 '+(x-.24)+' 7.1" style="width:'+((x-.24)/7.1)+'em" fill="currentColor">'+dots+'<path fill="none" stroke="currentColor" stroke-width=".98" stroke-linecap="round" d="'+path+'"/></svg>'
}
export function typeset(scope=document){
 for(const title of scope.querySelectorAll('[data-type]')){
  const lines=title.textContent.trim().toUpperCase().split('|')
  title.setAttribute('aria-label',lines.join(' '))
  title.innerHTML=lines.map(lettering).join('')
 }
}


