(()=>{const mode=document.currentScript.dataset.mode||'full',rm=matchMedia('(prefers-reduced-motion:reduce)').matches,c=document.createElement('canvas'),x=c.getContext('2d'),R=Math.random;
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';document.body.prepend(c);
const D=mode=='full'?.6:.5,cols=[[255,120,170],[110,160,255],[170,120,255],[90,220,200],[255,190,90]];
let W,H,mx=.5,my=.5,tx=.5,ty=.5,last=0;
const bl=cols.map(c=>({c,x:R(),y:R(),r:.35+R()*.25,s:.00006+R()*.00008,p:R()*6.28})),ps=Array.from({length:mode=='full'?46:mode=='calm'?14:0},()=>({x:R(),y:R(),r:2+R()*7,v:.0003+R()*.0006,p:R()*6.28,c:cols[R()*5|0]}));
const dark=()=>matchMedia('(prefers-color-scheme:dark)').matches;
function size(){W=c.width=innerWidth*D|0;H=c.height=innerHeight*D|0}
function draw(t){mx+=(tx-mx)*.05;my+=(ty-my)*.05;const d=dark();
 x.globalCompositeOperation='source-over';x.fillStyle=d?'#1d1a2b':'#dfe3ee';x.fillRect(0,0,W,H);
 x.globalCompositeOperation=d?'lighter':'source-over';
 bl.forEach(b=>{const px=(b.x+Math.sin(t*b.s*6+b.p)*.18+(mx-.5)*.08)*W,py=(b.y+Math.cos(t*b.s*5+b.p)*.18+(my-.5)*.08)*H,r=b.r*Math.max(W,H),g=x.createRadialGradient(px,py,0,px,py,r);
  g.addColorStop(0,'rgba('+b.c+','+(d?.22:.5)+')');g.addColorStop(1,'rgba('+b.c+',0)');x.fillStyle=g;x.fillRect(0,0,W,H)});
 x.globalCompositeOperation='source-over';
 ps.forEach(p=>{p.y-=p.v;if(p.y<-.05){p.y=1.05;p.x=R()}
  let px=p.x+Math.sin(t/1500+p.p)*.012;const dx=px-mx,dy=(p.y-my)*H/W,q=Math.hypot(dx,dy);
  if(q<.14&&q>.001){const k=(.14-q)/.14*.05;px+=dx/q*k;p.y+=dy/q*k*W/H}
  const X=px*W,Y=p.y*H,r=p.r*D,g=x.createRadialGradient(X-r*.3,Y-r*.3,r*.1,X,Y,r);
  g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba('+p.c+',.25)');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,6.283);x.fill()})}
function loop(t){requestAnimationFrame(loop);if(document.hidden||(mode!='full'&&t-last<33))return;last=t;draw(t)}
size();addEventListener('resize',()=>{size();draw(performance.now())});
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth;ty=e.clientY/innerHeight},{passive:true});
draw(0);if(!rm&&mode!='still')requestAnimationFrame(loop);
})();
