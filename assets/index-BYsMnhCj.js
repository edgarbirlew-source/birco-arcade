const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/world-QPJFKU4P.js","assets/jungle-atlas-tJY-djCp.js","assets/beasts-CnEcxmc0.js","assets/run-CDJZulXs.js","assets/world-iWx7hz_N.js","assets/world-DwyuJ66H.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var u=[90,100,120],e=Math.PI/2,d=(e,t,n)=>Math.min(n,Math.max(t,e)),f=e=>{let t=d(e,0,1);return t*t*(3-2*t)},i=.8,a=(e,t)=>d((t+i-Math.abs(e))/i,0,1),o={kick:(e,t,n)=>t<0||t>e.L?0:e.H*(t/e.L)**1.6*a(n,e.W/2),box:(e,t,n)=>e.H*d(Math.min(t/e.ramp,(e.L-t)/e.ramp),0,1)*a(n,e.W/2),pyramid:(e,t,n)=>e.H*d((e.L/2-Math.max(Math.abs(t-e.L/2),Math.abs(n)))/e.ramp,0,1),swell:(e,t,n)=>e.H*f(1-Math.hypot((t-e.L/2)/(e.L/2),n/(e.W/2)))};function s(e,t,n){let r=t-e.x,i=n-e.z,a=Math.sin(e.turn),o=Math.cos(e.turn);return[-r*a-i*o,r*o-i*a]}function c(e,t,n){let r=Math.sin(e.turn),i=Math.cos(e.turn);return[e.x-r*t+i*n,e.z-i*t-r*n]}var l=(e,t,n,r,i)=>({type:e,x:t,z:n,turn:r,...i}),t=(e,t,n=0,r=5,i=1.7,a=4.4)=>l(`kick`,e,t,n,{L:r,H:i,W:a}),n=(e,t,n=0,r=11,i=1.2,a=4.4)=>l(`box`,e,t,n,{L:r,H:i,W:a,ramp:3.2}),r=(e,t,n=11,r=1.6)=>l(`pyramid`,e,t+n/2,0,{L:n,H:r,W:n,ramp:3.8}),p=(e,t,n=0,r=7,i=1.5,a=8)=>l(`swell`,e,t,n,{L:r,H:i,W:a}),m=(e,t,n,r,i=.7)=>({ax:e,az:t,bx:n,bz:r,top:i}),h=e=>e.flatMap(e=>[e,e.ax===void 0?{...e,x:-e.x,z:-e.z,turn:e.turn+Math.PI}:{ax:-e.ax,az:-e.az,bx:-e.bx,bz:-e.bz,top:e.top}]),g={jumps:{size:{HX:24,HZ:34,C:10,R:3.2},ramps:[...h([t(-11,13),t(11,13),t(-12,-16,-e,4.5,1.5)]),t(0,12,0,6,2.2,6),t(0,-12,Math.PI,6,2.2,6),r(0,0,10,1.5)],rails:h([m(-18,6,-18,-10)])},park:{size:{HX:24,HZ:34,C:8,R:3},ramps:[...h([n(-13,8,0,12,1.1),t(8,20,e,4.5,1.4),t(-14,-18,-e*2,4.5,1.5)]),n(0,6,0,12,1.2,5)],rails:h([m(9,14,9,-2),m(-6,18,-6,8,.6),m(15,4,19,-10,.8),m(-4,-22,6,-22)])},halfpipe:{size:{HX:13,HZ:34,C:8,R:6.5},turn:.8,ramps:[...h([t(0,21,0,4.5,1.3,4)]),r(0,0,7,.6)],rails:h([m(3.5,16,3.5,6,.6)])},pool:{size:{HX:25,HZ:32,C:18,R:4},ramps:[r(0,0,12,1.8),...h([t(-12,10,e*.5,4.5,1.5),t(12,12,-e*.5,4.5,1.5)])],rails:h([m(-8,18,8,18,.65),m(17,6,17,-6,.75)])}},_=e=>e.type===`kick`?e:e.type===`box`?p(...c(e,e.L/2,0),e.turn,e.L,e.H+.3,e.W+3):e.type===`pyramid`?p(e.x,e.z-e.L/2,e.turn,e.L,e.H,e.W):e,v=e=>{if(e.type!==`swell`)return e;let[t,n]=c(e,-e.L/2,0);return{...e,x:t,z:n}};function y(e,t,n){let{HX:r,HZ:i,C:a}=e.size,o=Math.abs(t)-(r-a),s=Math.abs(n)-(i-a);if(o>0&&s>0){let e=Math.hypot(o,s)||1;return{d:a-e,nx:Math.sign(t)*o/e,nz:Math.sign(n)*s/e}}return r-Math.abs(t)<i-Math.abs(n)?{d:r-Math.abs(t),nx:Math.sign(t)||1,nz:0}:{d:i-Math.abs(n),nx:0,nz:Math.sign(n)||1}}var b=.07;function x(e,t){if(t>=e)return 0;let n=e-Math.max(t,e*b);return e-Math.sqrt(e*e-n*n)}var S=(e,t,n)=>{let[r,i]=s(e,t,n);return o[e.type](e,r,i)};function C(e,t,n){let r=x(e.size.R,y(e,t,n).d);for(let i of e.ramps)r=Math.max(r,S(i,t,n));return r}var w={skate:[`cone`,`barrier`,`planter`],snow:[`pine`,`snowman`,`rock`],surf:[`rock`,`buoy`,`reef`]};Object.keys(g);var T=(e,t,n,r={})=>({name:e,points:t,secs:n,look:r}),E=(e,t,n,r={})=>T(e,t,n,{g:1,...r}),D={skate:{air:{G:{c:E(`Indy`,100,.3),u:E(`Nosegrab`,120,.32,{p:.5}),d:E(`Tailgrab`,120,.32,{p:-.5}),l:E(`Melon`,130,.34,{r:-.4}),r:E(`Mute`,130,.34,{r:.4})},GG:{c:E(`Method`,260,.45,{r:.6,p:-.4}),u:E(`Japan`,280,.48,{r:.8,p:.3}),d:E(`Benihana`,280,.48,{p:-.8,bz:0}),l:E(`Stalefish`,260,.45,{r:-.6,p:-.3}),r:T(`Airwalk`,300,.5,{g:.4,p:.4,by:.25})},S:{c:T(`Kickflip`,200,.4,{bz:1}),u:T(`Heelflip`,200,.4,{bz:-1}),d:T(`Pop shuvit`,180,.36,{by:.5}),l:T(`Varial kickflip`,260,.45,{bz:1,by:.5}),r:T(`Varial heelflip`,260,.45,{bz:-1,by:-.5})},SS:{c:T(`360 flip`,400,.55,{bz:1,by:1}),u:T(`Laser flip`,430,.58,{bz:-1,by:-1}),d:T(`Impossible`,380,.55,{bx:1}),l:T(`Hardflip`,360,.52,{bz:1,bx:.5}),r:T(`Inward heelflip`,360,.52,{bz:-1,bx:-.5})},SSS:{c:T(`Bigspin`,450,.6,{by:1,y:.5})},B:{c:T(`900`,700,.8,{y:2.5,g:.8}),u:T(`McTwist`,650,.78,{y:1.5,x:1,g:.8}),d:T(`540`,500,.65,{y:1.5,g:.8})}},rail:{G:{c:T(`50-50`,120,.5),u:T(`Nosegrind`,180,.5,{p:-.3}),d:T(`5-0`,170,.5,{p:.3}),l:T(`Crooked grind`,220,.5,{p:-.3,by:.1}),r:T(`Smith grind`,240,.5,{p:.25,by:-.12})},GG:{c:T(`Feeble grind`,260,.5,{p:.25,by:.12}),u:T(`Overcrook`,300,.5,{p:-.3,by:-.15}),d:T(`Salad grind`,280,.5,{p:.15,r:.2})},S:{c:T(`Boardslide`,160,.5,{s:1}),u:T(`Noseslide`,200,.5,{s:1,p:-.3}),d:T(`Tailslide`,200,.5,{s:1,p:.3}),l:T(`Lipslide`,220,.5,{s:-1}),r:T(`Bluntslide`,320,.5,{s:1,p:.7})},SS:{c:T(`Noseblunt`,340,.5,{s:1,p:-.7})}},ground:{G:{c:T(`Manual`,60,.7,{p:.35}),u:T(`Nose manual`,80,.7,{p:-.35})},GG:{c:T(`Pumping`,50,.6,{g:.6})},S:{c:T(`Shuvit`,70,.4,{by:.5}),l:T(`Carve`,60,.6,{r:-.5}),r:T(`Carve`,60,.6,{r:.5})}},lip:{G:{c:T(`Axle stall`,150,.5,{s:1}),d:T(`Drop in`,130,.5,{p:-.6})},GG:{c:T(`Rock and roll`,260,.6,{p:.6,y:.5})},S:{c:T(`Rock to fakie`,180,.55,{p:.6})},SS:{c:T(`Disaster`,280,.6,{s:1,y:.5})},B:{c:T(`Invert`,450,.8,{i:1})}}},snow:{air:{G:{c:E(`Indy`,100,.3),u:E(`Nose grab`,120,.32,{p:.5}),d:E(`Tail grab`,120,.32,{p:-.5}),l:E(`Melon`,130,.34,{r:-.4}),r:E(`Mute`,130,.34,{r:.4})},GG:{c:E(`Method`,260,.45,{r:.6,p:-.4}),u:E(`Japan`,280,.48,{r:.8,p:.3}),d:E(`Seatbelt`,280,.48,{p:-.6,r:.3}),l:E(`Stalefish`,260,.45,{r:-.6,p:-.3}),r:E(`Crail`,270,.46,{p:.6,r:-.3})},GGG:{c:E(`Roast beef`,340,.52,{p:-.3,r:-.7}),l:T(`Crippler`,520,.68,{x:1,y:.5})},S:{c:T(`360`,200,.42,{y:1}),u:T(`540`,300,.52,{y:1.5}),d:T(`Cab 360`,260,.45,{y:-1}),l:T(`Backside 180`,140,.32,{y:-.5}),r:T(`Frontside 180`,140,.32,{y:.5})},SS:{c:T(`720`,420,.62,{y:2}),u:T(`900`,520,.72,{y:2.5}),d:T(`1080`,640,.82,{y:3}),l:T(`Air-to-fakie`,220,.42,{y:.5,g:.5}),r:T(`Alley-oop`,340,.52,{y:-.5,r:.5,g:.6})},SSS:{c:T(`Cork`,460,.65,{y:1,z:1}),u:T(`Triple cork`,800,.9,{y:2,x:3}),d:T(`McTwist`,600,.76,{y:1.5,x:1}),l:T(`Backside rodeo`,520,.7,{y:-1.5,x:1}),r:T(`Haakon flip`,620,.78,{y:2,z:1})},B:{c:T(`Backflip`,350,.55,{x:1}),u:T(`Frontflip`,350,.55,{x:-1}),d:T(`Double cork`,650,.8,{y:2,x:2}),l:T(`Wildcat`,400,.6,{x:1,r:.3,g:.5}),r:T(`Tamedog`,400,.6,{x:-1,r:.3,g:.5})}},rail:{G:{c:T(`50-50`,120,.5)},GG:{c:T(`270 on`,320,.5,{s:1,y:.75})},S:{c:T(`Boardslide`,160,.5,{s:1}),u:T(`Noseslide`,200,.5,{s:1,p:-.3}),d:T(`Tailslide`,200,.5,{s:1,p:.3}),l:T(`Lipslide`,220,.5,{s:-1})},SS:{c:T(`270 off`,320,.5,{s:-1,y:-.75})}},ground:{G:{c:T(`Butter`,70,.7,{p:.3,y:1}),u:T(`Nose press`,80,.7,{p:-.35}),d:T(`Tail press`,80,.7,{p:.35})},GG:{c:T(`Tripod`,130,.7,{p:.8,g:1})},S:{c:T(`Carve`,60,.6,{r:.55}),l:T(`Carve`,60,.6,{r:-.55})}},lip:{G:{c:T(`Handplant`,420,.8,{i:1})}}},surf:{air:{G:{c:E(`Frontside air`,200,.35,{p:.3})},GG:{c:T(`Backflip`,450,.6,{x:1})},S:{c:T(`Air reverse`,250,.42,{y:1}),u:T(`Alley-oop`,320,.5,{y:-.5,r:.5,g:.6})},SS:{c:T(`Rodeo flip`,420,.6,{y:1,x:1}),u:T(`Kerrupt flip`,500,.68,{y:1.5,z:1})},B:{c:T(`Superman`,650,.8,{p:-1.2,g:.3,by:.5})}},ground:{G:{c:T(`Trimming`,40,.7,{p:-.1}),u:T(`Hang five`,120,.7,{p:-.25,g:.2}),d:T(`Duck dive`,80,.6,{p:-.6,g:1}),l:T(`Tube ride`,160,.8,{g:.9}),r:T(`Pig dog stance`,140,.8,{g:.8,r:.4})},GG:{c:T(`Cross-step`,110,.7,{r:.15,y:1}),u:T(`Hang ten`,220,.8,{p:-.35}),d:T(`Foam ball ride`,150,.8,{g:.5,p:.2}),l:T(`Drop knee`,130,.7,{g:.7,r:-.3}),r:T(`Soul arch`,150,.7,{p:.15,r:-.2})},GGG:{c:T(`Head dip`,200,.7,{g:1,p:-.2}),u:T(`Pumping`,50,.6,{g:.6})},S:{c:T(`Carve`,60,.6,{r:.55}),u:T(`Top turn`,100,.55,{r:.5,p:.35}),d:T(`Bottom turn`,90,.55,{r:-.6}),l:T(`Cutback`,130,.6,{r:-.7,y:-.3}),r:T(`Snap`,140,.45,{r:.7,y:.3})},SS:{c:T(`Off the lip`,220,.6,{p:.7,y:.5}),u:T(`Re-entry`,230,.65,{p:.6,y:-.5}),d:T(`Foam climb`,180,.7,{p:.6}),l:T(`Roundhouse cutback`,260,.75,{r:-.6,y:-1}),r:T(`Floater`,240,.7,{p:.2,s:1})},SSS:{c:T(`Layback`,280,.7,{p:.5,r:.7,g:.4})}}}},O={skate:{c:`Ollie`,u:`Nollie`,d:`Fakie ollie`},snow:{c:`Ollie`,u:`Nollie`},surf:{c:`Pop-up`}};function k(e,t,n,r=`c`){let i=D[e][t]??D[e].ground;for(let e=n;e;e=e.slice(0,-1)){let t=i[e===`B`&&!i.B?``:e];if(t)return t[r]??t.c}let a=Object.values(i)[0];return a[r]??a.c}var A=11.5,j=15,M=5.6,N=2.5,P=.8,F=4.5,ee=5,te=(e,t,n)=>Math.min(n,Math.max(t,e)),ne=class{constructor(e,t={}){this.arena=e,this.kit={speed:1,turn:1,air:1,quick:1,saves:0,guard:0,safe:1.8,magnet:0,bonus:1,...t},this.seconds=e.seconds,this.secs=0,this.over=null;let{x:n,z:r,turn:i}=e.start;this.x=n,this.z=r,this.y=C(e,n,r),this.yaw=i,this.speed=6,this.vx=0,this.vy=0,this.vz=0,this.airborne=!1,this.airTime=0,this.from=null,this.steer=0,this.throttle=0,this.coins=0,this.taken=e.coins.map(()=>0),this.score=0,this.chain=0,this.chainLeft=0,this.doing=null,this.spin=null,this.move=null,this.shout=null,this.queued=null,this.waiting=0,this.wantJump=0,this.used={},this.clean=0,this.bails=0,this.saves=this.kit.saves,this.guard=this.kit.guard,this.rail=null,this.safe=0}get left(){return Math.max(0,this.seconds-this.secs)}get combo(){return Math.min(ee,1+this.chain)}get airLeft(){let e=this.y-C(this.arena,this.x,this.z);return(this.vy+Math.sqrt(Math.max(0,this.vy*this.vy+30*Math.max(0,e))))/15}get trickSecs(){return this.doing.secs/this.kit.quick}get where(){if(this.airborne)return`air`;if(this.rail)return`rail`;let e=this.arena,t=e.size.R;return y(e,this.x,this.z).d<t&&this.y>x(t,t*.07)*.35&&D[e.sport].lip?`lip`:`ground`}jump(e=`c`){if(this.over)return;this.wantJump=.18,this.lift=0,this.jumpDir=e;let t=this.move;t&&t.t<.25&&(this.move=null,this.queued={press:t.press,dir:t.dir},this.waiting=.5)}perform(e,t=`c`,n=!1){if(this.over)return;let r=this.where,i=this.arena.sport;if(r===`rail`){let n=k(i,`rail`,e,t);this.rail.trick=n,this.shout={type:`move`,name:n.name};return}if(r!==`air`){if(this.wantJump>0){this.queued={press:e,dir:t},this.waiting=.5;return}if(this.move&&!n)return;let a=k(i,r,e,t);this.move={trick:a,press:e,dir:t,t:0},this.shout={type:`move`,name:a.name};return}let a=k(i,`air`,e,t),o=a.secs/this.kit.quick;if(this.from===`jump`&&this.airTime<.45&&(this.vy=Math.max(this.vy,this.hop(o)-15*this.airTime)),n&&this.spin!==null&&this.spin*this.trickSecs<.65){let e=this.spin*this.trickSecs;o*P-e<=this.airLeft&&(this.doing=a,this.spin=e/o)}else(!n||this.queued||o*P<=this.airLeft)&&(this.queued={press:e,dir:t},this.waiting=.5)}hop(e){return Math.max(M*this.kit.air,15*(e+.14)/2)}worth(e){let t=this.used[e.name]??0;return this.used[e.name]=t+1,e.points*Math.max(.25,1-.15*t)}add(e,t=!0){let n=(e=>Math.round(e/5)*5)(e*this.combo);return this.score+=n,t&&(this.chain++,this.chainLeft=F),n}step(e){let t=[];if(this.over)return t;if(this.secs+=e,this.safe=Math.max(0,this.safe-e),!this.airborne&&!this.rail&&this.chain&&(this.chainLeft-=e)<=0&&(this.chain=0),this.queued&&!this.airborne&&(this.waiting-=e)<=0&&(this.queued=null),this.shout&&=(t.push(this.shout),null),this.move&&!this.airborne&&!this.rail&&(this.move.t+=e)>=this.move.trick.secs){let{trick:e}=this.move;this.move=null,t.push({type:`trick`,name:e.name,points:this.add(this.worth(e))})}return this.rail?this.grind(e,t):this.airborne?this.fly(e,t):this.ride(e,t),this.collect(t),this.bump(t),this.secs>=this.seconds&&(this.over=`clear`,this.rail=null,t.push({type:`clear`})),t}slope(e,t){let n=this.arena;return te((C(n,this.x+e*.12,this.z+t*.12)-C(n,this.x-e*.12,this.z-t*.12))/.24,-2.6,2.6)}ride(e,t){let n=this.arena,r=n.size.R;this.yaw-=this.steer*N*this.kit.turn*e;let i=-Math.sin(this.yaw),a=-Math.cos(this.yaw),o=this.slope(i,a),s=(this.throttle>.4?j:A)*this.kit.speed,c=-12*o/Math.sqrt(1+o*o);this.throttle<-.4?c-=12:this.speed<s&&o<.6?c+=7:this.speed>s&&Math.abs(o)<.1&&(c-=2.5),this.speed=te(this.speed+c*e,0,20),this.speed<1.2&&o>.25&&this.throttle>=-.4&&(this.yaw+=Math.PI,i=-i,a=-a,o=-o,this.speed=1.6);let l=this.speed/Math.sqrt(1+o*o),u=this.x+i*l*e,d=this.z+a*l*e,f=C(n,u,d),p=this.y+this.vy*e-7.5*e*e,m=y(n,this.x,this.z),h=i*m.nx+a*m.nz;if(m.d<r*.16&&h>.2&&this.speed>2.5){let e=(-i*m.nz+a*m.nx)*this.speed*.45;this.takeOff(`wall`,t),this.vy=this.speed*.92*this.kit.air,this.vx=-m.nz*e-m.nx*2.6,this.vz=m.nx*e-m.nz*2.6,this.yaw=Math.atan2(-this.vx,-this.vz),this.wantJump>0&&(this.vy+=2.4,this.wantJump=0)}else if(f-this.y>.42){let e=C(n,u+.2,d)-C(n,u-.2,d),r=C(n,u,d+.2)-C(n,u,d-.2),o=Math.hypot(e,r)||1,s=(i*e+a*r)/o,c=i-2*Math.max(0,s)*(e/o),l=a-2*Math.max(0,s)*(r/o);this.yaw=s>0?Math.atan2(-c,-l):this.yaw+Math.PI,this.speed*=.6,this.vy=0,t.push({type:`bump`})}else if(this.wantJump>0){this.takeOff(o>.3?`ramp`:`jump`,t),this.vx=i*l,this.vz=a*l,this.vy=Math.max(0,this.vy)+M*this.kit.air,this.wantJump=0;let e=O[n.sport];t.push({type:`jump`,name:e[this.jumpDir]??e.c}),this.queued&&(this.vy=Math.max(this.vy,this.hop(k(n.sport,`air`,this.queued.press,this.queued.dir).secs/this.kit.quick)))}else f<p-.02&&this.speed>3?(this.takeOff(`ramp`,t),this.vx=i*l,this.vz=a*l,this.vy*=this.kit.air):(this.vy=(f-this.y)/e,this.x=u,this.z=d,this.y=f,this.catchRail(i,a,t))}takeOff(e,t){this.airborne=!0,this.airTime=0,this.from=e,this.cleanAtTakeOff=this.clean,this.move=null,e!==`jump`&&t.push({type:`launch`,from:e})}fly(e,t){let n=this.arena;this.airTime+=e,this.wantJump=Math.max(0,this.wantJump-e);let r=-this.steer*.9*e,i=Math.cos(r),a=Math.sin(r);this.from!==`wall`&&([this.vx,this.vz]=[this.vx*i+this.vz*a,this.vz*i-this.vx*a],this.yaw+=r),this.queued&&this.spin===null&&(this.doing=k(n.sport,`air`,this.queued.press,this.queued.dir),this.queued=null,this.spin=0),this.spin!==null&&(this.spin+=e/this.trickSecs,this.spin>=1&&this.land_trick(t)),this.y+=this.vy*e-7.5*e*e,this.vy-=15*e,this.x+=this.vx*e,this.z+=this.vz*e;let o=y(n,this.x,this.z),s=n.size.R*b+.1;if(o.d<s){this.x-=o.nx*(s-o.d),this.z-=o.nz*(s-o.d);let e=this.vx*o.nx+this.vz*o.nz;e>0&&(this.vx-=1.6*e*o.nx,this.vz-=1.6*e*o.nz)}if(this.vy<=0&&this.catchRail(this.vx,this.vz,t))return;let c=C(n,this.x,this.z);this.y<=c&&this.airTime>.05&&this.land(c,t)}land_trick(e){let t=this.doing;this.spin=null,this.clean++,e.push({type:`trick`,name:t.name,points:this.add(this.worth(t))})}land(e,t){let n=-Math.sin(this.yaw),r=-Math.cos(this.yaw),i=Math.hypot(this.vx,this.vz);i>.4&&(n=this.vx/i,r=this.vz/i),this.y=e;let a=this.slope(n,r),o=Math.sqrt(1+a*a),s=(i+a*this.vy)/o;s<0&&(n=-n,r=-r,s=-s),this.speed=te(s,3,17),this.yaw=Math.atan2(-n,-r),this.spin!==null&&(this.spin>=P?this.land_trick(t):this.saves>0?(this.saves--,t.push({type:`save`})):(this.chain=0,this.bails++,this.speed*=.5,t.push({type:`bail`})),this.spin=null);let c=this.from!==`jump`&&this.airTime>.55&&this.clean>this.cleanAtTakeOff;c&&t.push({type:`air`,secs:this.airTime,points:this.add(this.airTime*100)}),this.airborne=!1,this.vy=0,this.from=null,this.queued=null,t.push({type:`land`,big:c})}catchRail(e,t,n){let r=Math.hypot(e,t);if(!r)return!1;for(let i of this.arena.rails){let a=i.bx-i.ax,o=i.bz-i.az,s=Math.hypot(a,o),c=((this.x-i.ax)*a+(this.z-i.az)*o)/s;if(c<0||c>s-.5)continue;let l=Math.abs((this.x-i.ax)*o-(this.z-i.az)*a)/s,u=(e*a+t*o)/(r*s),d=this.airborne?this.y>i.top-.5&&this.y<i.top+.45:l<.5&&this.y<i.top;if(!(l>(this.airborne?.9:.6)||!d||Math.abs(u)<(this.airborne?.55:.82)||u<0&&c<.5||this.leftRail===i))return this.spin!==null&&(this.spin>=P&&this.land_trick(n),this.spin=null),this.speed=Math.max(7,this.airborne?r:this.speed),this.rail={r:i,t:c,dir:Math.sign(u),L:s,held:0},this.airborne=!1,this.from=null,this.vy=0,n.push({type:`rail`}),this.grind(0,n),!0}return this.leftRail&&!this.airborne&&(this.leftRail=null),!1}grind(e,t){let n=this.rail,{r}=n,i=(r.bx-r.ax)/n.L,a=(r.bz-r.az)/n.L;if(n.t+=n.dir*this.speed*e,n.held+=e,this.chainLeft=F,this.x=r.ax+i*n.t,this.z=r.az+a*n.t,this.y=r.top,this.yaw=Math.atan2(-i*n.dir,-a*n.dir),!(n.t<=0||n.t>=n.L)&&this.wantJump<=0)return;this.rail=null,this.leftRail=r;let o=n.trick&&n.held>.3?this.worth(n.trick):0;t.push({type:`grind`,name:n.trick?.name??(this.arena.sport===`surf`?`Rail ride`:`Grind`),points:this.add(n.held*180+o)}),this.airborne=!0,this.airTime=0,this.from=`jump`,this.cleanAtTakeOff=this.clean,this.vx=i*n.dir*this.speed,this.vz=a*n.dir*this.speed,this.vy=this.wantJump>0?M*this.kit.air:2.2,this.wantJump=0,this.vx+=Math.cos(this.yaw)*this.steer*4,this.vz-=Math.sin(this.yaw)*this.steer*4}collect(e){let t=1.25+this.kit.magnet;this.arena.coins.forEach((n,r)=>{this.taken[r]>this.secs||Math.hypot(n.x-this.x,n.y-(this.y+.8),n.z-this.z)>t||(this.taken[r]=this.secs+15,this.coins++,this.score+=10,e.push({type:`coin`,item:n}))})}bump(e){for(let t of this.arena.blocks){let n=this.x-t.x,r=this.z-t.z,i=Math.hypot(n,r),a=t.r+.35;if(i>=a||this.y>t.h)continue;let o=n/(i||1),s=r/(i||1);this.x=t.x+o*a,this.z=t.z+s*a;let c=-Math.sin(this.yaw),l=-Math.cos(this.yaw),u=c*o+l*s;u<0&&(c-=2*u*o,l-=2*u*s,this.yaw=Math.atan2(-c,-l)),this.safe>0||(this.safe=this.kit.safe,this.guard>0?(this.guard--,e.push({type:`block`})):(this.speed*=.4,this.chain=0,this.spin=null,this.queued=null,this.move=null,this.airborne&&(this.vx*=-.4,this.vz*=-.4),e.push({type:`hit`})))}}},re={skate:{halfpipe:`Half Pipe`,jumps:`Jump Arena`,park:`Street Arena`,pool:`Bowl Arena`},snow:{halfpipe:`Half Pipe`,jumps:`Big Air Arena`,park:`Rail Arena`,pool:`Snow Bowl`},surf:{halfpipe:`Wave Pipe`,jumps:`Swell Cove`,park:`Reef Cove`,pool:`Lagoon`}},ie={halfpipe:`A full half pipe. Ride from wall to wall and fly off both sides.`,jumps:`Kickers all over the arena. Ride anywhere and pick your jumps.`,park:`Rails, boxes and ramps. Ride along a rail to grind it.`,pool:`A deep bowl with a pyramid. Carve the walls all round.`},ae={halfpipe:`A wave on each side. Surf from one to the other and fly off both.`,jumps:`Launch off the waves and swells. Surf anywhere you like.`,park:`Grind the floating rails and jump the swells.`,pool:`A wide lagoon ringed by one big wave.`},I=(e,t)=>`${re[t][e.place]} ${le[e.round]}`,L=(e,t)=>(t===`surf`?ae:ie)[e.place],oe=[``,`Sunset session: taller ramps, more to dodge, 100 seconds.`,`Night final: the biggest ramps, the most to dodge, 120 seconds.`],se=e=>oe[e.round],ce=[`halfpipe`,`jumps`,`park`,`pool`],le=[`Qualifier`,`Semi-final`,`Final`],ue=[[2e3,9e3,3e4],[5e3,13e3,3e4],[7e3,17e3,4e4]],de=[[2500,1e4,5e4],[6e3,2e4,58e3],[9e3,28e3,65e3]],fe=le.flatMap((e,t)=>ce.map((e,n)=>({n:t*ce.length+n+1,place:e,round:t,marks:(e===`halfpipe`?de:ue)[t]}))),pe=(e,t)=>e.marks.filter(e=>t>=e).length,me=[{id:`maya`,name:`Maya`,price:0},{id:`malik`,name:`Malik`,price:0},{id:`mei`,name:`Mei`,price:0},{id:`finn`,name:`Finn`,price:0},{id:`amara`,name:`Amara`,price:0},{id:`leo`,name:`Leo`,price:0},{id:`priya`,name:`Priya`,price:0},{id:`jin`,name:`Jin`,price:0},{id:`ruby`,name:`Ruby`,price:0},{id:`manu`,name:`Manu`,price:0},{id:`zuri`,name:`Zuri`,price:0},{id:`skye`,name:`Skye`,price:0},{id:`kai`,name:`Kai`,price:0},{id:`june`,name:`June`,price:0}],he=[{id:`sunset`,name:`Sunset`,price:0,speed:1,turn:1,air:1,bars:[1,2,2],perk:`Easy to ride`},{id:`reef`,name:`Reef Runner`,price:120,speed:1.1,turn:1.25,air:1,bars:[2,5,2],perk:`Turns the quickest`},{id:`jaguar`,name:`Jaguar`,price:300,speed:1.2,turn:1.04,air:1.14,bars:[3,3,5],perk:`Jumps the highest`},{id:`storm`,name:`Storm`,price:600,speed:1.3,turn:1.1,air:1.08,shots:2,bars:[4,4,4],perk:`2 more cannon shots`},{id:`serpent`,name:`Golden Serpent`,price:1e3,speed:1.42,turn:1.16,air:1.08,bonus:1.25,bars:[5,4,4],perk:`25% more coins`}],ge=[{id:`river`,name:`River Kit`,price:0,pattern:0,colours:{top:`#e8432e`,sleeve:`#e8432e`,vest:`#ffb81c`,strap:`#14304f`,shorts:`#14304f`},second:`#c23420`},{id:`reef`,name:`Reef Suit`,price:60,pattern:4,colours:{top:`#0e8f9c`,sleeve:`#0e8f9c`,vest:`#ff6a3d`,strap:`#0b2740`,shorts:`#0b2740`,leg:`#0b2740`},second:`#38d0cf`},{id:`jungle`,name:`Jungle Scout`,price:120,pattern:2,colours:{top:`#5d8f36`,vest:`#e8dcb5`,strap:`#5b3d25`,shorts:`#4c6f2c`},second:`#2f5a26`},{id:`candy`,name:`Beach Pop`,price:200,pattern:1,colours:{top:`#ff5fa2`,vest:`#35c8f0`,strap:`#7a2fd0`,shorts:`#7a2fd0`},second:`#ffd9ea`},{id:`wildcat`,name:`Wildcat`,price:350,pattern:3,colours:{top:`#f0a12e`,sleeve:`#f0a12e`,vest:`#2a2d36`,strap:`#f0a12e`,shorts:`#2a2d36`,leg:`#f0a12e`},second:`#3a2212`},{id:`champion`,name:`Champion`,price:700,pattern:1,colours:{top:`#f7f7fb`,sleeve:`#f7f7fb`,vest:`#1b2a6b`,strap:`#d9a520`,shorts:`#1b2a6b`,leg:`#1b2a6b`},second:`#d9a520`}],_e=(e,t)=>e.find(e=>e.id===t)??e[0],ve=`freestyle-shred-1`,ye=[`skate`,`snow`,`surf`],be=[{id:`helmet`,name:`Helmet`,prices:[100,350],does:[`Saves one crash and one fall in every run`,`Saves two of each in every run`]},{id:`vest`,name:`Pads`,prices:[80,180,360],does:[`Safe longer after a crash`,`Safe much longer after a crash`,`Safe longest after a crash`]},{id:`magnet`,name:`Coin magnet`,prices:[90,220,450],does:[`Pulls in coins that are close`,`Pulls in coins from further away`,`Pulls in coins from a long way off`]},{id:`fins`,name:`Speed wax`,prices:[70,160,320],does:[`Tricks 10% quicker`,`Tricks 20% quicker`,`Tricks 30% quicker`]}],R={rider:me,board:he,outfit:ge},xe=(e,t)=>Number.isFinite(e)?Math.min(t,Math.max(0,Math.floor(e))):0;function Se(e){let t=e&&typeof e==`object`?e:{},n={coins:xe(t.coins,1e6),sport:ye.includes(t.sport)?t.sport:`skate`,stars:[],best:[],owned:{},pick:{},gear:{}};n.stars=fe.map((e,n)=>xe(t.stars?.[n],3)),n.best=fe.map((e,n)=>xe(t.best?.[n],1e7));for(let[e,r]of Object.entries(R)){let i=Array.isArray(t.owned?.[e])?t.owned[e]:[];n.owned[e]=r.filter(e=>e.price===0||i.includes(e.id)).map(e=>e.id),n.pick[e]=n.owned[e].includes(t.pick?.[e])?t.pick[e]:r[0].id}for(let e of be)n.gear[e.id]=xe(t.gear?.[e.id],e.prices.length);return n}function Ce(e,t=globalThis.localStorage){try{return t.setItem(ve,JSON.stringify(e)),!0}catch{return!1}}function z(e){let t=1;for(;t<fe.length&&e.stars[t-1]>=2;)t++;return t}function we(e,t,n){return t===`gear`?n.prices[e.gear[n.id]]??null:e.owned[t].includes(n.id)?null:n.price}var B=`attached`,Te=`detached`,Ee=1e3,et=1001,tt=1002,nt=1003,rt=1004,it=1005,at=1006,ot=1007,st=1008,ct=1009,lt=1010,ut=1011,dt=1012,ft=1013,pt=1014,mt=1015,ht=1016,gt=1017,_t=1018,vt=1020,yt=35902,bt=35899,xt=1021,St=1022,Ct=1023,wt=1026,Tt=1027,Et=1028,en=1029,tn=1030,nn=1031,rn=1033,an=33776,on=33777,sn=33778,cn=33779,ln=35840,un=35841,dn=35842,fn=35843,pn=36196,mn=37492,hn=37496,gn=37488,_n=37489,vn=37490,yn=37491,bn=37808,xn=37809,Sn=37810,Cn=37811,wn=37812,Tn=37813,En=37814,er=37815,tr=37816,nr=37817,rr=37818,ir=37819,ar=37820,or=37821,sr=36492,cr=36494,lr=36495,ur=36283,dr=36284,fr=36285,pr=36286,mr=2300,hr=2301,gr=2302,_r=2303,vr=2400,yr=2401,br=2402,xr=3200,Sr=`srgb`,Cr=`srgb-linear`,wr=`linear`,Tr=`srgb`,Er=7680,ei=35044,ti=35048,ni=2e3;function ri(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ii={};function ai(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function oi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=oi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=oi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function si(...e){let t=e.join(` `);t in ii||(ii[t]=!0,V(...e))}var ci={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ui=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),di=1234567,fi=Math.PI/180,pi=180/Math.PI;function mi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ui[e&255]+ui[e>>8&255]+ui[e>>16&255]+ui[e>>24&255]+`-`+ui[t&255]+ui[t>>8&255]+`-`+ui[t>>16&15|64]+ui[t>>24&255]+`-`+ui[n&63|128]+ui[n>>8&255]+`-`+ui[n>>16&255]+ui[n>>24&255]+ui[r&255]+ui[r>>8&255]+ui[r>>16&255]+ui[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function hi(e,t){return(e%t+t)%t}function gi(e,t,n){return(1-n)*e+n*t}function _i(e){return 2**Math.floor(Math.log2(e))}function vi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function yi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function bi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var xi={DEG2RAD:fi,RAD2DEG:pi,generateUUID:mi,clamp:U,euclideanModulo:hi,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:gi,damp:function(e,t,n,r){return gi(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(hi(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(di=e);let t=di+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*fi},radToDeg:function(e){return e*pi},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:_i,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:bi,denormalize:yi},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ci.copy(this).projectOnVector(e),this.sub(Ci)}reflect(e){return this.sub(Ci.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ci=new G,wi=new Si,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return si(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ti.makeScale(e,t)),this}rotate(e){return si(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ti.makeRotation(-e)),this}translate(e,t){return si(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ti.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ti=new K,Ei=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ea=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ta=function(){let e={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=na(e.r),e.g=na(e.g),e.b=na(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ra(e.r),e.g=ra(e.g),e.b=ra(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?wr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Cr]:{primaries:t,whitePoint:r,transfer:wr,toXYZ:Ei,fromXYZ:ea,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Sr},outputColorSpaceConfig:{drawingBufferColorSpace:Sr}},[Sr]:{primaries:t,whitePoint:r,transfer:Tr,toXYZ:Ei,fromXYZ:ea,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Sr}}}),e}();function na(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ra(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ia,aa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ia===void 0&&(ia=ri(`canvas`)),ia.width=e.width,ia.height=e.height;let t=ia.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ia}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ri(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=na(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(na(t[e]/255)*255):t[e]=na(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},oa=0,sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=mi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ca(r[t].image)):e.push(ca(r[t]))}else e=ca(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ca(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?aa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var la=0,ua=new G,da=class e extends li{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=et,i=et,a=at,o=st,s=Ct,c=ct,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=mi(),this.name=``,this.source=new sa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ee:e.x-=Math.floor(e.x);break;case et:e.x=e.x<0?0:1;break;case tt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ee:e.y-=Math.floor(e.y);break;case et:e.y=e.y<0?0:1;break;case tt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};da.DEFAULT_IMAGE=null,da.DEFAULT_MAPPING=300,da.DEFAULT_ANISOTROPY=1;var fa=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:at,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fa(0,0,e,t),this.scissorTest=!1,this.viewport=new fa(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new da({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:at,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ma=class extends pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends da{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nt,this.minFilter=nt,this.wrapR=et,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ga=class extends da{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=nt,this.minFilter=nt,this.wrapR=et,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_a=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/va.setFromMatrixColumn(e,0).length(),i=1/va.setFromMatrixColumn(e,1).length(),a=1/va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ba,e,xa)}lookAt(e,t,n){let r=this.elements;return wa.subVectors(e,t),wa.lengthSq()===0&&(wa.z=1),wa.normalize(),Sa.crossVectors(n,wa),Sa.lengthSq()===0&&(Math.abs(n.z)===1?wa.x+=1e-4:wa.z+=1e-4,wa.normalize(),Sa.crossVectors(n,wa)),Sa.normalize(),Ca.crossVectors(wa,Sa),r[0]=Sa.x,r[4]=Ca.x,r[8]=wa.x,r[1]=Sa.y,r[5]=Ca.y,r[9]=wa.y,r[2]=Sa.z,r[6]=Ca.z,r[10]=wa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=va.set(r[0],r[1],r[2]).length(),o=va.set(r[4],r[5],r[6]).length(),s=va.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ya.copy(this);let c=1/a,l=1/o,u=1/s;return ya.elements[0]*=c,ya.elements[1]*=c,ya.elements[2]*=c,ya.elements[4]*=l,ya.elements[5]*=l,ya.elements[6]*=l,ya.elements[8]*=u,ya.elements[9]*=u,ya.elements[10]*=u,t.setFromRotationMatrix(ya),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ni,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ni,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},va=new G,ya=new _a,ba=new G(0,0,0),xa=new G(1,1,1),Sa=new G,Ca=new G,wa=new G,Ta=new _a,Ea=new Si,eo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ta.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ta,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ea.setFromEuler(this),this.setFromQuaternion(Ea,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};eo.DEFAULT_ORDER=`XYZ`;var to=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},no=0,ro=new G,io=new Si,ao=new _a,oo=new G,so=new G,co=new G,lo=new Si,uo=new G(1,0,0),fo=new G(0,1,0),po=new G(0,0,1),mo={type:`added`},ho={type:`removed`},go={type:`childadded`,child:null},_o={type:`childremoved`,child:null},vo=!0,yo=!0,bo=class e extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:no++}),this.uuid=mi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new eo,r=new Si,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _a},normalMatrix:{value:new K}}),this.matrix=new _a,this.matrixWorld=new _a,this.matrixAutoUpdate=vo,this.matrixWorldAutoUpdate=yo,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,t){return io.setFromAxisAngle(e,t),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis(uo,e)}rotateY(e){return this.rotateOnAxis(fo,e)}rotateZ(e){return this.rotateOnAxis(po,e)}translateOnAxis(e,t){return ro.copy(e).applyQuaternion(this.quaternion),this.position.add(ro.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uo,e)}translateY(e){return this.translateOnAxis(fo,e)}translateZ(e){return this.translateOnAxis(po,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ao.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ao.lookAt(so,oo,this.up):ao.lookAt(oo,so,this.up),this.quaternion.setFromRotationMatrix(ao),r&&(ao.extractRotation(r.matrixWorld),io.setFromRotationMatrix(ao),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mo),go.child=e,this.dispatchEvent(go),go.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ho),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ao.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ao.multiply(e.parent.matrixWorld)),e.applyMatrix4(ao),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mo),go.child=e,this.dispatchEvent(go),go.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,co),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,lo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),vo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),vo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),yo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),yo=e}};bo.DEFAULT_UP=new G(0,1,0);var xo=class extends bo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},So={type:`move`},Co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(So)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},To={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function es(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ta.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ta.workingColorSpace){return this.r=e,this.g=t,this.b=n,ta.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ta.workingColorSpace){if(e=hi(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=es(i,r,e+1/3),this.g=es(i,r,e),this.b=es(i,r,e-1/3)}return ta.colorSpaceToWorking(this,r),this}setStyle(e,t=Sr){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sr){let n=wo[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sr){return ta.workingToColorSpace(ts.copy(this),e),Math.round(U(ts.r*255,0,255))*65536+Math.round(U(ts.g*255,0,255))*256+Math.round(U(ts.b*255,0,255))}getHexString(e=Sr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ta.workingColorSpace){ta.workingToColorSpace(ts.copy(this),t);let n=ts.r,r=ts.g,i=ts.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ta.workingColorSpace){return ta.workingToColorSpace(ts.copy(this),t),e.r=ts.r,e.g=ts.g,e.b=ts.b,e}getStyle(e=Sr){ta.workingToColorSpace(ts.copy(this),e);let t=ts.r,n=ts.g,r=ts.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(To),this.setHSL(To.h+e,To.s+t,To.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(To),e.getHSL(Eo),To.s===0&&(To.h=Eo.h),Eo.s===0&&(Eo.h=To.h);let n=gi(To.h,Eo.h,t),r=gi(To.s,Eo.s,t),i=gi(To.l,Eo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ts=new q;q.NAMES=wo;var ns=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rs=class extends bo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new eo,this.environmentIntensity=1,this.environmentRotation=new eo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},is=new G,as=new G,os=new G,ss=new G,cs=new G,ls=new G,us=new G,ds=new G,fs=new G,ps=new G,ms=new fa,hs=new fa,gs=new fa,_s=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),is.subVectors(e,t),r.cross(is);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){is.subVectors(r,t),as.subVectors(n,t),os.subVectors(e,t);let a=is.dot(is),o=is.dot(as),s=is.dot(os),c=as.dot(as),l=as.dot(os),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ss)!==null&&ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ss)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ss.x),s.addScaledVector(a,ss.y),s.addScaledVector(o,ss.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ms.setScalar(0),hs.setScalar(0),gs.setScalar(0),ms.fromBufferAttribute(e,t),hs.fromBufferAttribute(e,n),gs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ms,i.x),a.addScaledVector(hs,i.y),a.addScaledVector(gs,i.z),a}static isFrontFacing(e,t,n,r){return is.subVectors(n,t),as.subVectors(e,t),is.cross(as).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return is.subVectors(this.c,this.b),as.subVectors(this.a,this.b),is.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;cs.subVectors(r,n),ls.subVectors(i,n),ds.subVectors(e,n);let s=cs.dot(ds),c=ls.dot(ds);if(s<=0&&c<=0)return t.copy(n);fs.subVectors(e,r);let l=cs.dot(fs),u=ls.dot(fs);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(cs,a);ps.subVectors(e,i);let f=cs.dot(ps),p=ls.dot(ps);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ls,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return us.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(us,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(cs,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vs=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,bs):bs.fromBufferAttribute(r,t),bs.applyMatrix4(e.matrixWorld),this.expandByPoint(bs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xs.copy(e.boundingBox)),xs.applyMatrix4(e.matrixWorld),this.union(xs)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,bs),bs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tc),nc.subVectors(this.max,tc),Ss.subVectors(e.a,tc),Cs.subVectors(e.b,tc),ws.subVectors(e.c,tc),!oc(ac,Ss,Cs,ws,nc)))return!1;Ts.subVectors(Cs,Ss),Es.subVectors(ws,Cs),ec.subVectors(Ss,ws);let t=[0,-Ts.z,Ts.y,0,-Es.z,Es.y,0,-ec.z,ec.y,Ts.z,0,-Ts.x,Es.z,0,-Es.x,ec.z,0,-ec.x,-Ts.y,Ts.x,0,-Es.y,Es.x,0,-ec.y,ec.x,0];return oc(t,Ss,Cs,ws,nc)?(rc.crossVectors(Ts,Es),t=[rc.x,rc.y,rc.z],oc(t,Ss,Cs,ws,nc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ys)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ys=[new G,new G,new G,new G,new G,new G,new G,new G],bs=new G,xs=new vs,Ss=new G,Cs=new G,ws=new G,Ts=new G,Es=new G,ec=new G,tc=new G,nc=new G,rc=new G,ic=new G,ac=[1,0,0,0,1,0,0,0,1];function oc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ic.fromArray(e,a);let o=i.x*Math.abs(ic.x)+i.y*Math.abs(ic.y)+i.z*Math.abs(ic.z),s=t.dot(ic),c=n.dot(ic),l=r.dot(ic);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var sc=new G,cc=new W,lc=0,uc=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ei,this.updateRanges=[],this.gpuType=mt,this.version=0,this._normalizationScale=e===void 0?void 0:vi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cc.fromBufferAttribute(this,t),cc.applyMatrix3(e),this.setXY(t,cc.x,cc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXYZ(t,sc.x,sc.y,sc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix4(e),this.setXYZ(t,sc.x,sc.y,sc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyNormalMatrix(e),this.setXYZ(t,sc.x,sc.y,sc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.transformDirection(e),this.setXYZ(t,sc.x,sc.y,sc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?yi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bi(e,this.array):Math.round(e*t)}},dc=class extends uc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},fc=class extends uc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends uc{constructor(e,t,n){super(new Float32Array(e),t,n)}},pc=new vs,mc=new G,hc=new G,gc=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?pc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mc.subVectors(e,this.center);let t=mc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(mc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mc.copy(e.center).add(hc)),this.expandByPoint(mc.copy(e.center).sub(hc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},_c=0,vc=new _a,yc=new bo,bc=new G,xc=new vs,Sc=new vs,Cc=new G,wc=new G,Tc=new G,Ec=class e extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_c++}),this.uuid=mi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?fc:dc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vc.makeRotationFromQuaternion(e),this.applyMatrix4(vc),this}rotateX(e){return vc.makeRotationX(e),this.applyMatrix4(vc),this}rotateY(e){return vc.makeRotationY(e),this.applyMatrix4(vc),this}rotateZ(e){return vc.makeRotationZ(e),this.applyMatrix4(vc),this}translate(e,t,n){return vc.makeTranslation(e,t,n),this.applyMatrix4(vc),this}scale(e,t,n){return vc.makeScale(e,t,n),this.applyMatrix4(vc),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bc).negate(),this.translate(bc.x,bc.y,bc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xc.setFromBufferAttribute(n),this.morphTargetsRelative?(wc.addVectors(this.boundingBox.min,xc.min),Tc.addVectors(this.boundingBox.max,xc.max),this.boundingBox.expandByPoint(wc),this.boundingBox.expandByPoint(Tc)):(this.boundingBox.expandByPoint(xc.min),this.boundingBox.expandByPoint(xc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(xc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Sc.setFromBufferAttribute(n),this.morphTargetsRelative?(wc.addVectors(xc.min,Sc.min),Tc.addVectors(xc.max,Sc.max),xc.expandByPoint(wc),xc.expandByPoint(Tc)):(xc.expandByPoint(Sc.min),xc.expandByPoint(Sc.max))}xc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Cc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Cc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Cc.fromBufferAttribute(a,t),o&&(bc.fromBufferAttribute(e,t),Cc.add(bc)),r=Math.max(r,n.distanceToSquared(Cc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new uc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new uc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cc.fromBufferAttribute(e,t),Cc.normalize(),e.setXYZ(t,Cc.x,Cc.y,Cc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new uc(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},el=new G,tl=new G,nl=new K,rl=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=el.subVectors(n,t).cross(tl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(el),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nl.getNormalMatrix(e),r=this.coplanarPoint(el).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},il=0,al=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:il++}),this.uuid=mi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ol=new G,sl=new G,cl=new G,ll=new G,ul=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ol)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ol.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ol.copy(this.origin).addScaledVector(this.direction,t),ol.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){sl.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),ll.copy(this.origin).sub(sl);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cl),o=ll.dot(this.direction),s=-ll.dot(cl),c=ll.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sl).addScaledVector(cl,d),f}intersectSphere(e,t){if(e.radius<0)return null;ol.subVectors(e.center,this.origin);let n=ol.dot(this.direction),r=ol.dot(ol)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ol)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,I=M-F*N,L=ae*ie-I*re,oe=te*I-ne*ae,se=re*ne-ie*te;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=ee*(L*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dl=class extends al{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new eo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fl=new _a,pl=new ul,ml=new gc,hl=new G,gl=new G,_l=new G,vl=new G,yl=new G,bl=new G,xl=new G,Sl=new W,Cl=new W,wl=new W,Tl=new fa,El=new fa,eu=new G,tu=new G,Y=class extends bo{constructor(e=new Ec,t=new dl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){El.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Tl.fromBufferAttribute(a[e],t),o?El.addScaledVector(Tl,r):El.addScaledVector(Tl.sub(n),r))}n.add(El)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(i),pl.copy(e.ray).recast(e.near),ml.containsPoint(pl.origin)===!1&&(pl.intersectSphere(ml,hl)===null||pl.origin.distanceToSquared(hl)>(e.far-e.near)**2)||(fl.copy(i).invert(),pl.copy(e.ray).applyMatrix4(fl),(n.boundingBox===null||pl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function nu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gl),e.getVertexAttribute(`position`,c,_l),e.getVertexAttribute(`position`,l,vl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tu.copy(s),tu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tu);return c<n.near||c>n.far?null:{distance:c,point:tu.clone(),object:e}}(e,t,n,r,gl,_l,vl,eu);if(u){let t=new G;_s.getBarycoord(eu,gl,_l,vl,t),i&&(e.getVertexAttribute(`uv`,s,Sl),e.getVertexAttribute(`uv`,c,Cl),e.getVertexAttribute(`uv`,l,wl),u.uv=new W().addScaledVector(Sl,t.x).addScaledVector(Cl,t.y).addScaledVector(wl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Sl),e.getVertexAttribute(`uv1`,c,Cl),e.getVertexAttribute(`uv1`,l,wl),u.uv1=new W().addScaledVector(Sl,t.x).addScaledVector(Cl,t.y).addScaledVector(wl,t.z)),o&&(e.getVertexAttribute(`normal`,s,yl),e.getVertexAttribute(`normal`,c,bl),e.getVertexAttribute(`normal`,l,xl),u.normal=new G().addScaledVector(yl,t.x).addScaledVector(bl,t.y).addScaledVector(xl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};_s.getNormal(gl,_l,vl,n.normal),u.face=n,u.barycoord=t}return u}var ru=new fa,iu=new fa,au=new fa,ou=new fa,su=new fa,cu=new G,lu=new gc,uu=new _a,du=new ul,fu=class extends Y{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=B,this.bindMatrix=new _a,this.bindMatrixInverse=new _a,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vs),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cu),this.boundingBox.expandByPoint(cu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new gc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cu),this.boundingSphere.expandByPoint(cu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lu.copy(this.boundingSphere),lu.applyMatrix4(r),e.ray.intersectsSphere(lu)!==!1&&(uu.copy(r).invert(),du.copy(e.ray).applyMatrix4(uu),this.boundingBox===null||du.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,du))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(su.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,su),n.x=su.x,n.y=su.y,n.z=su.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new fa,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;iu.fromBufferAttribute(r.attributes.skinIndex,e),au.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ru.copy(t),t.set(0,0,0,0)):(ru.set(t.x,t.y,t.z,1),t.set(0,0,0)),ru.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=au.getComponent(e);if(r!==0){let i=iu.getComponent(e);ou.copy(ru).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ou,r)}}return t.isVector4&&(t.w=ru.w),t.applyMatrix4(this.bindMatrixInverse)}},pu=class extends bo{constructor(){super(),this.isBone=!0,this.type=`Bone`}},mu=class extends da{constructor(e=null,t=1,n=1,r,i,a,o,s,c=nt,l=nt,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hu=new _a,gu=new _a,_u=class e{constructor(e=[],t=[]){this.uuid=mi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new _a)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new _a;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:gu;hu.multiplyMatrices(i,t[r]),hu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mu(t,e,e,Ct,mt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new pu),this.bones.push(i),this.boneInverses.push(new _a().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},vu=class extends uc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yu=new _a,bu=new _a,xu=[],Su=new vs,Cu=new _a,wu=new Y,Tu=new gc,Eu=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yu),Su.copy(e.boundingBox).applyMatrix4(yu),this.boundingBox.union(Su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yu),Tu.copy(e.boundingSphere).applyMatrix4(yu),this.boundingSphere.union(Tu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wu.geometry=this.geometry,wu.material=this.material,wu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tu.copy(this.boundingSphere),Tu.applyMatrix4(n),e.ray.intersectsSphere(Tu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yu),bu.multiplyMatrices(n,yu),wu.matrixWorld=bu,wu.raycast(e,xu);for(let e=0,n=xu.length;e<n;e++){let n=xu[e];n.instanceId=i,n.object=this,t.push(n)}xu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mu(new Float32Array(r*this.count),r,this.count,Et,mt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ed=new gc,td=new W(.5,.5),nd=new G,rd=class{constructor(e=new rl,t=new rl,n=new rl,r=new rl,i=new rl,a=new rl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ed.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ed.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ed)}intersectsSprite(e){return ed.center.set(0,0,0),ed.radius=.7071067811865476+td.distanceTo(e.center),ed.applyMatrix4(e.matrixWorld),this.intersectsSphere(ed)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nd.x=r.normal.x>0?e.max.x:e.min.x,nd.y=r.normal.y>0?e.max.y:e.min.y,nd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},id=new _a,ad=class e{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rd),n[e].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},od=class extends al{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sd=new _a,cd=new ul,ld=new gc,ud=new G,dd=class extends bo{constructor(e=new Ec,t=new od){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ld.copy(n.boundingSphere),ld.applyMatrix4(r),ld.radius+=i,e.ray.intersectsSphere(ld)===!1)return;sd.copy(r).invert(),cd.copy(e.ray).applyMatrix4(sd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ud.fromBufferAttribute(l,n),fd(ud,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ud.fromBufferAttribute(l,a),fd(ud,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fd(e,t,n,r,i,a,o){let s=cd.distanceSqToPoint(e);if(s<n){let n=new G;cd.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pd=class extends da{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},md=class extends da{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hd=class extends da{constructor(e,t,n=pt,r,i,a,o=nt,s=nt,c,l=wt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gd=class extends hd{constructor(e,t=pt,n=301,r,i,a=nt,o=nt,s,c=wt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_d=class extends da{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vd=class e extends Ec{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yd=class e extends Ec{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new G,g=new G;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new J(o,3)),this.setAttribute(`normal`,new J(s,3)),this.setAttribute(`uv`,new J(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bd=class e extends Ec{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xd=class e extends Ec{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sd=class e extends xd{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cd=class e extends Ec{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wd=class e extends Cd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Td=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new _a;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ed=class extends Td{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ef=class extends Ed{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function tf(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nf=new G,rf=new G,af=new tf,of=new tf,sf=new tf,cf=class extends Td{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(rf.subVectors(n[0],n[1]).add(n[0]),s=rf);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(nf.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=nf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),af.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),of.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),sf.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(af.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),of.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),sf.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(af.calc(o),of.calc(o),sf.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function uf(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function df(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var ff=class extends Td{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(df(e,n.x,r.x,i.x,a.x),df(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pf=class extends Td{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(df(e,n.x,r.x,i.x,a.x),df(e,n.y,r.y,i.y,a.y),df(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mf=class extends Td{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hf=class extends Td{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gf=class extends Td{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(uf(e,n.x,r.x,i.x),uf(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_f=class extends Td{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(uf(e,n.x,r.x,i.x),uf(e,n.y,r.y,i.y),uf(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vf=class extends Td{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(lf(a,o.x,s.x,c.x,l.x),lf(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},yf=Object.freeze({__proto__:null,ArcCurve:ef,CatmullRomCurve3:cf,CubicBezierCurve:ff,CubicBezierCurve3:pf,EllipseCurve:Ed,LineCurve:mf,LineCurve3:hf,QuadraticBezierCurve:gf,QuadraticBezierCurve3:_f,SplineCurve:vf}),bf=class extends Td{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new yf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new yf[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},xf=class extends bf{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new mf(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new gf(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ff(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new vf([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ed(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sf=class extends xf{constructor(e){super(e),this.uuid=mi(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new xf().fromJSON(n))}return this}};function Cf(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=wf(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=wf(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(cp(o))}i.sort(ip);for(let e=0;e<i.length;e++)n=ap(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ef(a,o,n,s,c,l,0),o}function wf(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=yp(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=yp(i/r|0,e[i],e[i+1],a);return a&&pp(a,a.next)&&(bp(a),a=a.next),a}function Tf(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(pp(n,n.next)||fp(n.prev,n,n.next)===0)){if(bp(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ef(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=sp(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?tp(e,r,i,a):ep(e))t.push(c.i,e.i,l.i),bp(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=np(Tf(e),t),Ef(e,t,n,r,i,a,2)):o===2&&rp(e,t,n,r,i,a):Ef(Tf(e),t,n,r,i,a,1);break}}}function ep(e){let t=e.prev,n=e.next;if(fp(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&up(r,o,i,s,a,c,p.x,p.y)&&fp(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tp(e,t,n,r){let i=e.prev,a=e.next;if(fp(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=sp(f,p,t,n,r),_=sp(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&up(o,l,s,u,c,d,v.x,v.y)&&fp(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&up(o,l,s,u,c,d,y.x,y.y)&&fp(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&up(o,l,s,u,c,d,v.x,v.y)&&fp(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&up(o,l,s,u,c,d,y.x,y.y)&&fp(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function np(e,t){let n=e;do{let r=n.prev,i=n.next.next;!pp(r,i)&&mp(r,n,n.next,i)&&_p(r,i)&&_p(i,r)&&(t.push(r.i,n.i,i.i),bp(n),bp(n.next),n=e=i),n=n.next}while(n!==e);return Tf(n)}function rp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&dp(o,e)){let s=vp(o,e);o=Tf(o,o.next),s=Tf(s,s.next),Ef(o,t,n,r,i,a,0),Ef(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ip(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function ap(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(pp(e,n))return n;do{if(pp(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&lp(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);_p(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&op(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=vp(n,e);return Tf(r,r.next),Tf(n,n.next)}function op(e,t){return fp(e.prev,e,t.prev)<0&&fp(t.next,e,e.next)<0}function sp(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function cp(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function lp(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function up(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&lp(e,t,n,r,i,a,o,s)}function dp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&mp(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(_p(e,t)&&_p(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(fp(e.prev,e,t.prev)||fp(e,t.prev,t))||pp(e,t)&&fp(e.prev,e,e.next)>0&&fp(t.prev,t,t.next)>0)}function fp(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function pp(e,t){return e.x===t.x&&e.y===t.y}function mp(e,t,n,r){let i=gp(fp(e,t,n)),a=gp(fp(e,t,r)),o=gp(fp(n,r,e)),s=gp(fp(n,r,t));return!!(i!==a&&o!==s||i===0&&hp(e,n,t)||a===0&&hp(e,r,t)||o===0&&hp(n,e,r)||s===0&&hp(n,t,r))}function hp(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function gp(e){return e>0?1:e<0?-1:0}function _p(e,t){return fp(e.prev,e,e.next)<0?fp(e,t,e.next)>=0&&fp(e,e.prev,t)>=0:fp(e,t,e.prev)<0||fp(e,e.next,t)<0}function vp(e,t){let n=xp(e.i,e.x,e.y),r=xp(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yp(e,t,n,r){let i=xp(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bp(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xp(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Sp=class{static triangulate(e,t,n=2){return Cf(e,t,n)}},Cp=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];wp(e),Tp(n,e);let a=e.length;t.forEach(wp);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Tp(n,t[e]);let o=Sp.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function wp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Tp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ep=class e extends Ec{constructor(e=new Sf([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?em:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Cp.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Cp.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Cp.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Cp.triangulateShape(e,t)}let ee=F.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];ie(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){I(e),I(t),I(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);L(o[0]),L(o[1]),L(o[2])}function ae(e,t,i,a){I(e),I(t),I(a),I(t),I(i),I(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);L(s[0]),L(s[1]),L(s[3]),L(s[1]),L(s[2]),L(s[3])}function I(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function L(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new yf[i.type]().fromJSON(i)),new e(r,t.options)}},em={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}},tm=class e extends Cd{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},nm=class e extends Ec{constructor(e=[new W(0,-.5),new W(.5,0),new W(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=U(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new G,d=new W,f=new G,p=new G,m=new G,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`uv`,new J(o,2)),this.setAttribute(`normal`,new J(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},rm=class e extends Ec{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},im=class e extends Ec{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new G,p=new W;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new J(s,3)),this.setAttribute(`normal`,new J(c,3)),this.setAttribute(`uv`,new J(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},am=class e extends Ec{constructor(e=new Sf([new W(0,.5),new W(-.5,-.5),new W(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new J(r,3)),this.setAttribute(`normal`,new J(i,3)),this.setAttribute(`uv`,new J(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Cp.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Cp.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Cp.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},om=class e extends Ec{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},sm=class e extends Ec{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},cm=class e extends Ec{constructor(e=new _f(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,s=new G,c=new W,l=new G,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new yf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function lm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(dm(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(dm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function um(e){let t={};for(let n=0;n<e.length;n++){let r=lm(e[n]);for(let e in r)t[e]=r[e]}return t}function dm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ta.workingColorSpace}var pm={clone:lm,merge:um},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gm=class extends al{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lm(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _a().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_m=class extends gm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vm=class extends al{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new eo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ym=class extends vm{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return si(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){si(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},bm=class extends al{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new eo,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xm=class extends al{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=xr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sm=class extends al{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function wm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Tm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Em=class extends Tm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vr,endingEnd:vr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case yr:i=e,o=2*t-n;break;case br:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case yr:a=e,s=2*n-t;break;case br:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},eh=class extends Tm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},th=class extends Tm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nh=class extends Tm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ah(n,t,g,y,r);i[p]=rh(x,o,_,b,m)}return i}};function rh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ih(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ah(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ih(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var oh=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Cm(t,this.TimeBufferType),this.values=Cm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Cm(e.times,Array),values:Cm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),wm(e.settings)&&(n.settings={inTangents:Cm(e.settings.inTangents,Array),outTangents:Cm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case gr:t=this.InterpolantFactoryMethodSmooth;break;case _r:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return gr;case this.InterpolantFactoryMethodBezier:return _r}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;wm(this.settings)&&(sh(this.settings.inTangents,e),sh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;wm(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===gr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,wm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ch(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}oh.prototype.ValueTypeName=``,oh.prototype.TimeBufferType=Float32Array,oh.prototype.ValueBufferType=Float32Array,oh.prototype.DefaultInterpolation=hr;var lh=class extends oh{constructor(e,t,n){super(e,t,n)}};lh.prototype.ValueTypeName=`bool`,lh.prototype.ValueBufferType=Array,lh.prototype.DefaultInterpolation=mr,lh.prototype.InterpolantFactoryMethodLinear=void 0,lh.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}};uh.prototype.ValueTypeName=`color`;var dh=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}};dh.prototype.ValueTypeName=`number`;var fh=class extends Tm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Si.slerpFlat(i,0,a,c-o,a,c,s);return i}},ph=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}};ph.prototype.ValueTypeName=`quaternion`,ph.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends oh{constructor(e,t,n){super(e,t,n)}};mh.prototype.ValueTypeName=`string`,mh.prototype.ValueBufferType=Array,mh.prototype.DefaultInterpolation=mr,mh.prototype.InterpolantFactoryMethodLinear=void 0,mh.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends oh{constructor(e,t,n,r){super(e,t,n,r)}};hh.prototype.ValueTypeName=`vector`;var gh={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(_h(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!_h(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function _h(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var vh=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},yh=class{constructor(e){this.manager=e===void 0?vh:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yh.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var bh=new WeakMap,xh=class extends yh{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=gh.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=bh.get(a);e===void 0&&(e=[],bh.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ri(`img`);function s(){l(),t&&t(this);let n=bh.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}bh.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),gh.remove(`image:${e}`);let n=bh.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}bh.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),gh.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Sh=class extends yh{constructor(e){super(e)}load(e,t,n,r){let i=new da,a=new xh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Ch=class extends bo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wh=class extends Ch{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(bo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Th=new _a,Eh=new G,eg=new G,tg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=ct,this.map=null,this.mapPass=null,this.matrix=new _a,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rd,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new fa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),eg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Th,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ng=new G,rg=new Si,ig=new G,ag=class extends bo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _a,this.projectionMatrix=new _a,this.projectionMatrixInverse=new _a,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ng,rg,ig),ig.x===1&&ig.y===1&&ig.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ng,rg,ig.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ng,rg,ig),ig.x===1&&ig.y===1&&ig.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ng,rg,ig.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},og=new G,sg=new W,cg=new W,lg=class extends ag{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pi*2*Math.atan(Math.tan(fi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){og.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(og.x,og.y).multiplyScalar(-e/og.z),og.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(og.x,og.y).multiplyScalar(-e/og.z)}getViewSize(e,t){return this.getViewBounds(e,sg,cg),t.subVectors(cg,sg)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ug=class extends ag{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dg=class extends tg{constructor(){super(new ug(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fg=class extends Ch{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(bo.DEFAULT_UP),this.updateMatrix(),this.target=new bo,this.shadow=new dg}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pg=class extends Ec{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},mg=-90,hg=1,gg=class extends bo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lg(mg,hg,e,t);r.layers=this.layers,this.add(r);let i=new lg(mg,hg,e,t);i.layers=this.layers,this.add(i);let a=new lg(mg,hg,e,t);a.layers=this.layers,this.add(a);let o=new lg(mg,hg,e,t);o.layers=this.layers,this.add(o);let s=new lg(mg,hg,e,t);s.layers=this.layers,this.add(s);let c=new lg(mg,hg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_g=class extends lg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vg=RegExp(`[\\[\\]\\.:\\/]`,`g`),yg=`[^\\[\\]\\.:\\/]`,bg=`((?:WC+[\\/:])*)`.replace(`WC`,yg),xg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yg),Sg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yg),Cg=RegExp(`^`+bg+`([^\\[\\]:\\/]+)?`+xg+Sg+`$`),wg=[`material`,`materials`,`bones`,`map`],Tg=[`__proto__`,`constructor`,`prototype`],Eg=class{constructor(e,t,n){let r=n||e_.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},e_=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vg,``)}static parseTrackName(e){let t=Cg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Tg.includes(r)||Tg.includes(n.objectIndex)||Tg.includes(i)||Tg.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function t_(e,t,n,r){let i=function(e){switch(e){case ct:case lt:return{byteLength:1,components:1};case dt:case ut:case ht:return{byteLength:2,components:1};case gt:case _t:return{byteLength:2,components:4};case pt:case ft:case mt:return{byteLength:4,components:1};case yt:case bt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case xt:return e*t;case Et:case en:return e*t/i.components*i.byteLength;case tn:case nn:return e*t*2/i.components*i.byteLength;case St:return e*t*3/i.components*i.byteLength;case Ct:case rn:return e*t*4/i.components*i.byteLength;case an:case on:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sn:case cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case un:case fn:return Math.max(e,16)*Math.max(t,8)/4;case ln:case dn:return Math.max(e,8)*Math.max(t,8)/2;case pn:case mn:case gn:case _n:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hn:case vn:case yn:case bn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Sn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Cn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Tn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case En:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case er:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ir:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ar:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case or:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case sr:case cr:case lr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ur:case dr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fr:case pr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}e_.Composite=Eg,e_.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},e_.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},e_.prototype.GetterByBindingType=[e_.prototype._getValue_direct,e_.prototype._getValue_array,e_.prototype._getValue_arrayElement,e_.prototype._getValue_toArray],e_.prototype.SetterByBindingTypeAndVersioning=[[e_.prototype._setValue_direct,e_.prototype._setValue_direct_setNeedsUpdate,e_.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[e_.prototype._setValue_array,e_.prototype._setValue_array_setNeedsUpdate,e_.prototype._setValue_array_setMatrixWorldNeedsUpdate],[e_.prototype._setValue_arrayElement,e_.prototype._setValue_arrayElement_setNeedsUpdate,e_.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[e_.prototype._setValue_fromArray,e_.prototype._setValue_fromArray_setNeedsUpdate,e_.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function n_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function r_(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},i_=class extends ma{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vd(5,5,5),i=new gm({name:`CubemapFromEquirect`,uniforms:lm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=at),new gg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},a_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gg(1,10,null),this._boxMesh=new Y(new vd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=l_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=c_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=c_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function o_(e,t,n){return new i_(e,{minFilter:st,generateMipmaps:t,type:ht,colorSpace:Cr,depthBuffer:n})}function s_(e,t,n){return new gm({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function c_(e){return s_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function l_(e){return s_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u_=256,d_=256,f_=512,p_=class{constructor(e){this._cubeMapGenerator=new a_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_i(6/i),16),u_),o=Math.min(2*a,d_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=o_(a,!1,!1),n.texture.minFilter=at);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_i(n),d_),f_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=o_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Z={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},m_={basic:{uniforms:um([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:um([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:um([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:um([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:um([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new q(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:um([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:um([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:um([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:um([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:um([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:um([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:um([Z.common,Z.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:um([Z.lights,Z.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};m_.physical={uniforms:um([m_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var h_={r:0,b:0,g:0},g_=new _a,__=new K;__.set(-1,0,0,0,1,0,0,0,1);function v_(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new p_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(h_,fm(e)),n.buffers.color.setClear(h_.r,h_.g,h_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new vd(1,1,1),new gm({name:`BackgroundCubeMaterial`,uniforms:lm(m_.backgroundCube.uniforms),vertexShader:m_.backgroundCube.vertexShader,fragmentShader:m_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(__),l.material.toneMapped=ta.getTransfer(i.colorSpace)!==Tr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new rm(2,2),new gm({name:`BackgroundMaterial`,uniforms:lm(m_.background.uniforms),vertexShader:m_.background.vertexShader,fragmentShader:m_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ta.getTransfer(i.colorSpace)!==Tr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function y_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function b_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function x_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function S_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rl,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var C_=256,w_=3,T_=20,E_=256,e1=16,t1=3,n1=new G,r1=new q,i1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new a_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=n1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(r1));let h=new gg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(C_,_i(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?C_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=o_(e,!1,!1),n=Math.log2(e)-w_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=o_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=s_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${E_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=s_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/e1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-t1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(E_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=s_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function a1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new i1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new i1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new i_(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function o1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&si(`WebGLRenderer: `+e+` extension not supported.`),t}}}function s1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?fc:dc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function c1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function l1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function u1(e,t,n){let r=new WeakMap,i=new fa;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ha(h,p,m,u);g.type=mt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function d1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var f1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function p1(e,t,n,r,i,a){let o=new ma(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Ec;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new _m({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new ug(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ma(t,n,{type:ht,depthBuffer:!1,stencilBuffer:!1}),c=new ma(t,n,{type:ht,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hd(t,n),a===!0&&(l.format=Tt,l.type=vt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ta.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=f1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var m1=new da,h1=new hd(1,1),g1=new gd(1),_1=new ha,v1=new ga,y1=new pd,b1=[],x1=[],S1=new Float32Array(16),C1=new Float32Array(9),w1=new Float32Array(4);function T1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=b1[i];if(a===void 0&&(a=new Float32Array(i),b1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function E1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function e0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function t0(e,t){let n=x1[t];n===void 0&&(n=new Int32Array(t),x1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function n0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(E1(n,t))return;e.uniform2fv(this.addr,t),e0(n,t)}}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(E1(n,t))return;e.uniform3fv(this.addr,t),e0(n,t)}}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(E1(n,t))return;e.uniform4fv(this.addr,t),e0(n,t)}}function o0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(E1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),e0(n,t)}else{if(E1(n,r))return;w1.set(r),e.uniformMatrix2fv(this.addr,!1,w1),e0(n,r)}}function s0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(E1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),e0(n,t)}else{if(E1(n,r))return;C1.set(r),e.uniformMatrix3fv(this.addr,!1,C1),e0(n,r)}}function c0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(E1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),e0(n,t)}else{if(E1(n,r))return;S1.set(r),e.uniformMatrix4fv(this.addr,!1,S1),e0(n,r)}}function l0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(E1(n,t))return;e.uniform2iv(this.addr,t),e0(n,t)}}function d0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(E1(n,t))return;e.uniform3iv(this.addr,t),e0(n,t)}}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(E1(n,t))return;e.uniform4iv(this.addr,t),e0(n,t)}}function p0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function m0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(E1(n,t))return;e.uniform2uiv(this.addr,t),e0(n,t)}}function h0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(E1(n,t))return;e.uniform3uiv(this.addr,t),e0(n,t)}}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(E1(n,t))return;e.uniform4uiv(this.addr,t),e0(n,t)}}function _0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function v0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_0(h1):m1,n.setTexture2D(t||a,i)}function y0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||v1,i)}function b0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_0(g1):y1,n.setTextureCube(t||a,i)}function x0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_1,i)}function S0(e,t){e.uniform1fv(this.addr,t)}function C0(e,t){let n=T1(t,this.size,2);e.uniform2fv(this.addr,n)}function w0(e,t){let n=T1(t,this.size,3);e.uniform3fv(this.addr,n)}function T0(e,t){let n=T1(t,this.size,4);e.uniform4fv(this.addr,n)}function E0(e,t){let n=T1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ev(e,t){let n=T1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function tv(e,t){let n=T1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nv(e,t){e.uniform1iv(this.addr,t)}function rv(e,t){e.uniform2iv(this.addr,t)}function iv(e,t){e.uniform3iv(this.addr,t)}function av(e,t){e.uniform4iv(this.addr,t)}function ov(e,t){e.uniform1uiv(this.addr,t)}function sv(e,t){e.uniform2uiv(this.addr,t)}function cv(e,t){e.uniform3uiv(this.addr,t)}function lv(e,t){e.uniform4uiv(this.addr,t)}function uv(e,t,n){let r=this.cache,i=t.length,a=t0(n,i),o;E1(r,a)||(e.uniform1iv(this.addr,a),e0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_0(h1):m1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function dv(e,t,n){let r=this.cache,i=t.length,a=t0(n,i);E1(r,a)||(e.uniform1iv(this.addr,a),e0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||v1,a[e])}function fv(e,t,n){let r=this.cache,i=t.length,a=t0(n,i),o;E1(r,a)||(e.uniform1iv(this.addr,a),e0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_0(g1):y1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function pv(e,t,n){let r=this.cache,i=t.length,a=t0(n,i);E1(r,a)||(e.uniform1iv(this.addr,a),e0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_1,a[e])}var mv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return n0;case 35664:return r0;case 35665:return i0;case 35666:return a0;case 35674:return o0;case 35675:return s0;case 35676:return c0;case 5124:case 35670:return l0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return h0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return x0}}(t.type)}},hv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return S0;case 35664:return C0;case 35665:return w0;case 35666:return T0;case 35674:return E0;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return rv;case 35668:case 35672:return iv;case 35669:case 35673:return av;case 5125:return ov;case 36294:return sv;case 36295:return cv;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}(t.type)}},gv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_v=/(\w+)(\])?(\[|\.)?/g;function vv(e,t){e.seq.push(t),e.map[t.id]=t}function yv(e,t,n){let r=e.name,i=r.length;for(_v.lastIndex=0;;){let a=_v.exec(r),o=_v.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vv(n,l===void 0?new mv(s,e,t):new hv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gv(s),vv(n,e)),n=e}}}var bv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sv=37297,Cv=0,wv=new K;function Tv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Ev={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ey=new G;function ty(e){return e!==``}function ny(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ry(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ay(e){return e.replace(iy,oy)}function oy(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ay(n)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cy(e){return e.replace(sy,ly)}function ly(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function uy(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var dy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},fy={302:`ENVMAP_MODE_REFRACTION`},py={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function my(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return dy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:fy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:py[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ty).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ty).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ty).join(`
`)).length>0&&(g+=`
`)):(h=[uy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ty).join(`
`),g=[uy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Ev[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=function(e){ta._getMatrix(wv,ta.workingColorSpace,e);let t=`mat3( ${wv.elements.map(e=>e.toFixed(4))} )`;switch(ta.getTransfer(e)){case wr:return[t,`LinearTransferOETF`];case Tr:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ta.getLuminanceCoefficients(ey),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ey.x.toFixed(4)}, ${ey.y.toFixed(4)}, ${ey.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ty).join(`
`)),o=ay(o),o=ny(o,n),o=ry(o,n),s=ay(s),s=ny(s,n),s=ry(s,n),o=cy(o),s=cy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=xv(i,i.VERTEX_SHADER,v),x=xv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Tv(i,b,`vertex`),n=Tv(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new bv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Sv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var hy=0,gy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _y(e),t.set(e,n)),n}},_y=class{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}};function vy(e,t,n,r,i,a){let o=new to,s=new gy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=m_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,z=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,B=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=ge&&!!i.transmissionMap,et=ge&&!!i.thicknessMap,tt=!!i.gradientMap,nt=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ot=e.toneMapping);let st=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ct={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ta.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?st.length-1:null,envMapSize:ne?st[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:z,specularMap:we,specularColorMap:B,specularIntensityMap:Te,transmission:ge,transmissionMap:Ee,thicknessMap:et,gradientMap:tt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:nt,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:B&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:et&&p(i.thicknessMap.channel),alphaMapUv:nt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||nt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&ta.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&ta.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=m_[t];n=pm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new my(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function yy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function by(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||by),r.length>1&&r.sort(t||xy),i.length>1&&i.sort(t||xy)}}}function Cy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Sy,e.set(t,[i])):n>=r.length?(i=new Sy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function wy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new q};break;case`SpotLight`:n={position:new G,direction:new G,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var Ty=0;function Ey(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function e2(e){let t=new wy,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new _a,o=new _a;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Ey);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Ty++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function t2(e){let t=new e2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function n2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new t2(e),t.set(n,[a])):r>=i.length?(a=new t2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var r2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,a2=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],o2=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],s2=new _a,c2=new G,l2=new G;function u2(e,t,n){let r=new rd,i=new W,a=new W,o=new fa,s=new xm,c=new Sm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:r2,fragmentShader:i2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ec;m.setAttribute(`position`,new uc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ma(i.x,i.y,{format:tn,type:ht,minFilter:at,magFilter:at,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new hd(i.x,i.y,mt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=wt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=nt,d.map.depthTexture.magFilter=nt}else l.isPointLight?(d.map=new i_(i.x),d.map.depthTexture=new gd(i.x,pt)):(d.map=new ma(i.x,i.y),d.map.depthTexture=new hd(i.x,i.y,pt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=wt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=at,d.map.depthTexture.magFilter=at):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=nt,d.map.depthTexture.magFilter=nt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),c2.setFromMatrixPosition(l.matrixWorld),e.position.copy(c2),l2.copy(e.position),l2.add(a2[t]),e.up.copy(o2[t]),e.lookAt(l2),e.updateMatrixWorld(),n.makeTranslation(-c2.x,-c2.y,-c2.z),s2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(s2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ma(i.x,i.y,{format:tn,type:ht}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function d2(e,t){let n=new function(){let t=!1,n=new fa,r=null,i=new fa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ci[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),te=new fa().fromArray(F),ne=new fa().fromArray(ee);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ae(e.CULL_FACE),se(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function f2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):ri(`canvas`)}function v(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?wr:ta.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ta.getPrimaries(ta.workingColorSpace),r=o.colorSpace===``?null:ta.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=de(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ne(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===Tt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let F={[Ee]:e.REPEAT,[et]:e.CLAMP_TO_EDGE,[tt]:e.MIRRORED_REPEAT},ee={[nt]:e.NEAREST,[rt]:e.NEAREST_MIPMAP_NEAREST,[it]:e.NEAREST_MIPMAP_LINEAR,[at]:e.LINEAR,[ot]:e.LINEAR_MIPMAP_NEAREST,[st]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&si(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=nt,s=s!==1003&&s!==1006&&a.mipmaps.length>0?rt:nt),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ee[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ee[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ta.getPrimaries(ta.workingColorSpace),r=o.colorSpace===``?null:ta.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=de(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Tt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=t_(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=t_(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=fe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=fe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function L(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function oe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=le(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)oe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?oe(i.__webglFramebuffer[0],t,0):oe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),L(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),L(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(i.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ta.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ue(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),L(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)I(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),I(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else I(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=I,this.useMultisampledRTT=ue,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function p2(e,t){return{convert:function(n,r=``){let i,a=ta.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var m2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,g2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _d(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gm({vertexShader:m2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new rm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_2=class extends li{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new g2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new lg;T.viewport=new fa;let E=new lg;E.viewport=new fa;let D=[T,E],O=new _g,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Co,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Co,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Co,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Tt:wt,a=_.stencil?vt:pt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ma(d.textureWidth,d.textureHeight,{format:Ct,type:ct,depthTexture:new hd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ma(f.framebufferWidth,f.framebufferHeight,{format:Ct,type:ct,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,ee=new n_;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new lg,o.layers.enable(n),o.viewport=new fa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new _d,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},v2=new _a,y2=new K;y2.set(-1,0,0,0,1,0,0,0,1);function b2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(v2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(y2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function x2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var S2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),C2=null,w2=class{constructor(e={}){let{canvas:t=function(){let e=ri(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ct}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([rn,nn,en]),g=new Set([ct,pt,dt,vt,gt,_t]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Sr;let j=0,M=0,N=null,P=-1,F=null,ee=new fa,te=new fa,ne=null,re=new q(0),ie=0,ae=t.width,I=t.height,L=1,oe=null,se=null,ce=new fa(0,0,ae,I),le=new fa(0,0,ae,I),ue=!1,de=new rd,fe=new ad,pe=!1,me=!1,he=new _a,ge=new G,_e=new fa,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return N===null?L:1}let R=n;function xe(e,n){return t.getContext(e,n)}let Se,Ce,z,we,B,Te,Ee,tt,nt,rt,it,ot,lt,ut,ft,mt,yt,bt,xt,St,Ct,wt,Tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),R===null){let t=`webgl2`;if((R=xe(t,e))===null)throw xe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Et()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),H(`WebGLRenderer: `+e.message),e}function Et(){Se=new o1(R),Se.init(),Ct=new p2(R,Se),Ce=new x_(R,Se,e,Ct),z=new d2(R,Se),Ce.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),we=new l1(R),B=new yy,Te=new f2(R,Se,z,B,Ce,Ct,we),Ee=new a1(T),tt=new r_(R),wt=new y_(R,tt),nt=new s1(R,tt,we,wt),rt=new d1(R,nt,tt,wt,we),bt=new u1(R,Ce,Te),ft=new S_(B),it=new vy(T,Ee,Se,Ce,wt,ft),ot=new b2(T,B),lt=new Cy,ut=new n2(Se),yt=new v_(T,Ee,z,rt,p,s),mt=new u2(T,rt,Ce),Tt=new x2(R,we,Ce,z),xt=new b_(R,Se,we),St=new c1(R,Se,we),we.programs=it.programs,T.capabilities=Ce,T.extensions=Se,T.properties=B,T.renderLists=lt,T.shadowMap=mt,T.state=z,T.info=we}m!==1009&&(w=new p1(m,t.width,t.height,o,r,i));let an=new _2(T,R);function on(e){e.preventDefault(),ai(`WebGLRenderer: Context Lost.`),E=!0}function sn(){ai(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=mt.enabled,n=mt.autoUpdate,r=mt.needsUpdate,i=mt.type;Et(),we.autoReset=e,mt.enabled=t,mt.autoUpdate=n,mt.needsUpdate=r,mt.type=i}function cn(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){it.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&it.releaseShaderCache(e)})(e),B.remove(e)}(t)}function un(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&ft.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.xr=an,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Se.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&e!==L&&(L=e,this.setSize(ae,I,!1))},this.getSize=function(e){return e.set(ae,I)},this.setSize=function(e,n,r=!0){an.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,I=n,t.width=Math.floor(e*L),t.height=Math.floor(n*L),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*L,I*L).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,I=n,L=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(ee.copy(ce).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(te.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){oe=e},this.setTransparentSort=function(e){se=e},this.getClearColor=function(e){return e.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=yt.getClearColor(),r=yt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),w!==null&&w.dispose(),yt.dispose(),lt.dispose(),ut.dispose(),Te.dispose(),B.dispose(),Ee.dispose(),rt.dispose(),nt.dispose(),wt.dispose(),Tt.dispose(),it.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,fn),an.removeEventListener(`sessionend`,pn),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ve),Te.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ta.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ee.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==F)){let t=e===F&&r.id===P;ft.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ft.numPlanes||v.numIntersection!==ft.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):xn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),Ce.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,Te),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,Te),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,Te),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,Te)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,Te))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,Te),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,Te),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,Te));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&bt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(C2===null&&(C2=new mu(S2,16,16,tn,ht),C2.name=`DFG_LUT`,C2.minFilter=at,C2.magFilter=at,C2.wrapS=et,C2.wrapT=et,C2.generateMipmaps=!1,C2.needsUpdate=!0),C2)),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ot.refreshFogUniforms(j,a),ot.refreshMaterialUniforms(j,r,L,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}bv.upload(R,Sn(v),j,Te)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bv.upload(R,Sn(v),j,Te),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Tt.update(n,w),Tt.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=nt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;wt.setup(i,r,s,n,c);let h,g=xt;if(c!==null&&(h=tt.get(c),(g=St).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Se.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?tt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ut.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=ft.init(this.clippingPlanes,me))===!0&&ft.setGlobalState(this.clippingPlanes,t),D!==null&&mt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Se.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new n_;function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=rt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=rt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&ft.setGlobalState(T.clippingPlanes,n),r&&z.viewport(ee.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Se.has(`EXT_color_buffer_half_float`)||Se.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ma(1,1,{generateMipmaps:!0,type:e?ht:ct,minFilter:st,samples:Math.max(4,Ce.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ta.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&yt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&ft.setGlobalState(T.clippingPlanes,r),vn(e,n,r),Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a),Se.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Te.updateMultisampleRenderTarget(a),Te.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=ve);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=it.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=it.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ee.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=it.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=it.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ft.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ce.textureFormatReadable(e.format),t.__typeReadable=Ce.textureTypeReadable(e.type)),t}mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,an.setAnimationLoop(e),e===null?mn.stop():mn.start()},an.addEventListener(`sessionstart`,fn),an.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=ut.get(e,C.length),x.init(t),x.state.textureUnits=Te.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,ni,t.reversedDepth),me=this.localClippingEnabled,pe=ft.init(this.clippingPlanes,me),b=lt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,T.sortObjects)}hn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(oe,se),(ye=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&yt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&ft.beginShadows();let i=x.state.shadowsArray;if(mt.render(i,e,t),pe===!0&&ft.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);ye&&yt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(b,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),ye&&yt.render(e),gn(b,e,t)}N!==null&&M===0&&(Te.updateMultisampleRenderTarget(N),Te.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),wt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],Te.setTextureUnits(x.state.textureUnits),pe===!0&&ft.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,z.viewport(ee),z.scissor(te),z.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)Te.setupRenderTarget(e);else if(o.__hasExternalTextures)Te.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Te.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Te.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else ee.copy(ce).multiplyScalar(L).round(),te.copy(le).multiplyScalar(L).round(),ne=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ee),z.scissor(te),z.setScissorTest(ne),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Ct.convert(c),Ct.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Ct.convert(u),Ct.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Te.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Ct.convert(t.format),_=Ct.convert(t.type),v;t.isData3DTexture?(Te.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Te.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Te.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&Te.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Te.setTextureCube(e,0):e.isData3DTexture?Te.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Te.setTexture2DArray(e,0):Te.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ta._getDrawingBufferColorSpace(e),t.unpackColorSpace=ta._getUnpackColorSpace()}};function T2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ec;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=E2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=E2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function E2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?mt:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new uc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var e4=new Float64Array(1),t4=new Int32Array(e4.buffer);function n4(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)e4[0]=u[e+t],n^=t4[0]^t4[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,r4(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>r4(e,y,b));return x.setIndex(v>65535?new fc(_.buffer,1):new dc(_,1)),x}function r4(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var i4=1,a4=e=>`/art/${e}.webp?v=${i4}`;async function o4(e){let t=await new Sh().loadAsync(a4(e)).catch(()=>null);return t&&(t.wrapS=t.wrapT=Ee,t.colorSpace=Sr,t.anisotropy=4),t}function s4(e=2){let t=new Map;return{async get(e){if(!e)return null;let n=t.get(e)??o4(e);t.delete(e),t.set(e,n);let r=await n;return r||t.delete(e),r},trim(){for(;t.size>e;){let[e,n]=t.entries().next().value;t.delete(e),n.then(e=>e?.dispose())}},dispose(){for(let e of t.values())e.then(e=>e?.dispose());t.clear()}}}var c4={},l4={};function u4(e,t,n,r,i=()=>{}){let a=document.createElement(`canvas`);a.width=512,a.height=2048;let o=a.getContext(`2d`);o.scale(512/t,2048/n);let s=new md(a);s.colorSpace=Sr,s.anisotropy=8;let c=e=>{e?o.drawImage(e,0,0,t,n):r(o),i(o),s.needsUpdate=!0};return c(l4[e]),l4[e]||function(e){return c4[e]??=new Promise(t=>{let n=new Image;n.onload=()=>t(l4[e]=n),n.onerror=()=>{delete c4[e],t(null)},n.src=a4(`board/${e}`)})}(e).then(e=>e&&c(e)),s}var d4={Int8Array,Int16Array,Uint8Array,Uint16Array,Uint32Array,Float32Array};async function f4(e){let t=await fetch(`${e}?v=7`);if(!t.ok)throw Error(`Could not load ${e}`);let n=await t.arrayBuffer(),r=new DataView(n).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,r))),a=e=>{let t=i.arrays[e];return new d4[t.type](n,4+r+t.offset,t.length)},o=new Ec,s=i.arrays.position.length/i.arrays.normal.length===1?4:3,c=a(`position`),l=new Float32Array(c.length/s*3);for(let e=0;e<l.length/3;e++)for(let t=0;t<3;t++)l[e*3+t]=c[e*s+t]/1e4;if(o.setAttribute(`position`,new uc(l,3)),o.setAttribute(`normal`,new uc(a(`normal`),4,!0)),i.arrays.color){let e=a(`color`),t=new Float32Array(e.length),n=new q;for(let r=0;r<e.length;r+=3)n.setRGB(e[r]/255,e[r+1]/255,e[r+2]/255,Sr).toArray(t,r);o.setAttribute(`color`,new uc(t,3))}i.arrays.uv&&o.setAttribute(`uv`,new uc(a(`uv`),2,!0));for(let e of[`tint`,`blink`,`smile`])i.arrays[e]&&o.setAttribute(e,new uc(a(e),4,!0));return o.setIndex(new uc(a(`index`),1)),i.arrays.skinIndex&&(o.setAttribute(`skinIndex`,new uc(a(`skinIndex`),4)),o.setAttribute(`skinWeight`,new uc(a(`skinWeight`),4,!0))),{geometry:o,head:i,arr:a}}var p4=(e,t,n)=>new G(e,t,n),m4=new Si,h4=new Si,g4=1.92,_4=4,v4=[],y4={},b4=new Sh,x4={sunset:{L:1.22,w:.3,nose:3.6,tail:4.2,lift:.17,fins:[[0,.98,1.5]],fin:`#ff5a36`,base:`#fff6e2`,art(e,t){t(90,70,`#ff5a36`),t(180,46,`#ffb81c`),t(246,90,`#12b5b0`),t(700,90,`#12b5b0`),t(810,46,`#ffb81c`),t(876,200,`#ff5a36`)}},reef:{L:.94,w:.35,nose:2.1,tail:6,notch:.24,lift:.16,fins:[[-.17,.62,1.25],[.17,.62,1.25]],fin:`#ff7a4d`,base:`#0fa7b4`,art(e,t){for(let e=0;e<9;e++)t(-90+e*125,34,e%2?`#0b2740`:`#7ff0e4`);e.strokeStyle=`#ff7a4d`,e.lineCap=`round`;let n=(t,r,i,a,o)=>{if(a<14)return;let s=t+Math.sin(i)*a,c=r-Math.cos(i)*a;e.lineWidth=o,e.beginPath(),e.moveTo(t,r),e.lineTo(s,c),e.stroke(),n(s,c,i-.5,a*.72,o*.72),n(s,c,i+.45,a*.74,o*.72)};n(128,1010,0,110,20),n(128,20,Math.PI,90,18)}},jaguar:{L:1.05,w:.275,nose:2.6,tail:3.2,notch:-.08,lift:.24,fins:[[0,.82,1],[-.14,.64,1],[.14,.64,1]],fin:`#2a170c`,base:`#f3a72f`,art(e){let t=e=>{let t=Math.sin(e*91.7)*4375.5;return t-Math.floor(t)};for(let n=0;n<120;n++){let r=n%6*48+Math.floor(n/6)%2*24+t(n)*14,i=Math.floor(n/6)*52+t(n+7)*16,a=13+t(n+3)*7;e.fillStyle=`#c4761a`,e.beginPath(),e.arc(r,i,a*.7,0,7),e.fill(),e.strokeStyle=`#2a170c`,e.lineWidth=7;for(let o=0;o<3;o++){let s=o*2.1+t(n+o)*1.2;e.beginPath(),e.arc(r,i,a,s,s+1.35),e.stroke()}}}},storm:{L:1.08,w:.29,nose:1.15,tail:5,notch:.12,lift:.2,wings:.13,fins:[[-.2,.7,1.3],[.2,.7,1.3],[-.12,.88,.9],[.12,.88,.9]],fin:`#19d9ff`,base:`#121a45`,glow:`#19d9ff`,art(e){let t=e.createLinearGradient(0,0,0,1024);t.addColorStop(0,`#3a1f86`),t.addColorStop(.5,`#121a45`),t.addColorStop(1,`#0a5fa8`),e.fillStyle=t,e.fillRect(0,0,256,1024);let n=(t,n,r,i)=>{e.fillStyle=i,e.beginPath(),[[150,40],[70,470],[128,455],[84,980],[196,390],[136,408],[196,40]].forEach(([i,a],o)=>e[o?`lineTo`:`moveTo`](128+(i-128)*r+t,512+(a-512)*r+n)),e.fill()};n(0,0,1.06,`#19d9ff`),n(0,0,.9,`#f2feff`)}},serpent:{L:1.24,w:.265,nose:1.9,tail:1.25,lift:.26,fins:[[0,.8,1.2],[-.13,.6,1],[.13,.6,1]],fin:`#2f8f3e`,base:`#d99a1b`,metal:.55,art(e){for(let t=0;t<44;t++)for(let n=-1;n<9;n++){let r=n*32+t%2*16,i=t*24;e.fillStyle=[`#e9b233`,`#c98612`,`#f6cf5c`][(n*7+t*5+14)%3],e.strokeStyle=`#7a4a08`,e.lineWidth=3,e.beginPath(),e.moveTo(r,i),e.quadraticCurveTo(r+2,i+30,r+16,i+38),e.quadraticCurveTo(r+30,i+30,r+32,i),e.closePath(),e.fill(),e.stroke()}e.lineCap=`round`;for(let[t,n]of[[58,`#0d3b1c`],[44,`#2f8f3e`],[12,`#bff06a`]]){e.strokeStyle=n,e.lineWidth=t,e.beginPath();for(let t=170;t<=1030;t+=8)e.lineTo(128+Math.sin(t*.0165)*52,t);e.stroke()}e.fillStyle=`#0d3b1c`,e.beginPath(),e.ellipse(145,130,50,74,.2,0,7),e.fill(),e.fillStyle=`#2f8f3e`,e.beginPath(),e.ellipse(145,130,42,65,.2,0,7),e.fill();for(let t of[122,170])e.fillStyle=`#ffd23f`,e.beginPath(),e.arc(t,118,12,0,7),e.fill(),e.fillStyle=`#111`,e.fillRect(t-2.5,108,5,20)}}},S4={jaguar(e){let t=new vm({color:`#f3a72f`,roughness:.6}),n=new vm({color:`#2a170c`,roughness:.6});for(let r of[-1,1]){let i=new Y(new om(.062,20,14).scale(1,1.15,.5),t),a=new Y(new om(.038,16,12).scale(1,1.15,.5),n);i.position.set(r*.12,.235,-.82),a.position.set(0,0,.018),i.add(a),e.add(i)}let r=new cf([[0,.1,.98],[.02,.12,1.16],[.07,.24,1.26],[.02,.36,1.2]].map(e=>new G(...e)));e.add(new Y(new cm(r,24,.03,10),t));let i=new Y(new om(.043,16,12),n);i.position.set(.02,.36,1.2),e.add(i)},storm(e){let t=new ym({color:`#2b2f6e`,metalness:.5,roughness:.3,clearcoat:.8}),n=new dl({color:`#7ff2ff`});for(let r of[-1,1]){let i=new Y(new xd(.052,.04,.34,20).rotateX(Math.PI/2),t),a=new Y(new om(.046,16,12).scale(1,1,1.5),n);i.position.set(r*.17,.15,.78),a.position.z=.17,i.add(a),e.add(i)}},serpent(e){let t=new ym({color:`#e0a21c`,metalness:.65,roughness:.28,clearcoat:.6}),n=new vm({color:`#2f8f3e`,roughness:.4}),r=new dl({color:`#c8ff5a`}),i=(t,n,r)=>{let i=new cm(new cf(t.map(e=>new G(...e))),40,n,14),a=i.attributes.position;return e.add(new Y(i,r)),a};i([[0,.2,-1],[0,.33,-1.2],[0,.46,-1.2],[0,.52,-1.28]],.052,t);let a=new Y(new om(.085,24,18).scale(1,.72,1.45),t);a.position.set(0,.54,-1.33),e.add(a);for(let e of[-1,1]){let t=new Y(new om(.02,12,10),r),i=new Y(new Sd(.022,.13,10).rotateX(1.1),n);t.position.set(e*.062,.035,-.045),i.position.set(e*.05,.075,.08),a.add(t,i)}i([[0,.12,1.12],[.03,.18,1.3],[-.03,.32,1.38],[.03,.44,1.32]],.027,t)}};function C4(e){let t=x4[e]??x4.sunset,n=t.L,r=t.w,i=[],a=[],o=[];for(let e=0;e<=60;e++){let o=-Math.cos(e/60*Math.PI),s=r*Math.max(0,1-(Math.abs(o-.08)/(o<.08?1.08:.92))**(o<.08?t.nose:t.tail))**.62*(1+(t.wings??0)*(o>-.1&&o<.62?(o+.1)/.72*1.6:o>=.62?-.5:0)),c=.032*Math.max(0,1-o**6)**.5+.002,l=t.lift*Math.max(0,-o)**2.8+.04*Math.max(0,o)**3;for(let e=0;e<=32;e++){let u=e/32*Math.PI*2,d=Math.cos(u),f=Math.sin(u);i.push(d*s,.075+l+Math.sign(f)*Math.abs(f)**.7*c,o*n-(t.notch??0)*Math.max(0,1-Math.abs(d)*1.15)*Math.max(0,(o-.45)/.55)**1.5),a.push(d*s/(r*2)+.5,.5-o/2)}}for(let e=0;e<60;e++)for(let t=0;t<32;t++){let n=e*33+t,r=n+1,i=n+33,a=i+1;o.push(n,i,r,r,i,a)}let s=new Ec;s.setAttribute(`position`,new J(i,3)),s.setAttribute(`uv`,new J(a,2)),s.setIndex(o),s.computeVertexNormals();let c=u4(e,256,1024,n=>{n.fillStyle=t.base,n.fillRect(0,0,256,1024),t.art(n,(e,t,r)=>{n.fillStyle=r,n.beginPath(),n.moveTo(0,e+120),n.bezierCurveTo(80,e-40,150,e+200,256,e+10),n.lineTo(256,e+10+t),n.bezierCurveTo(150,e+200+t,80,e-40+t,0,e+120+t),n.fill()}),e===`sunset`&&(n.fillStyle=`rgba(20,48,79,.85)`,n.fillRect(126,0,4,1024))}),l=new ym({map:c,roughness:.28,metalness:t.metal??0,clearcoat:.8,clearcoatRoughness:.15,side:2});t.glow&&(l.emissive.set(`#ffffff`),l.emissiveMap=c,l.emissiveIntensity=.45);let u=new Y(s,l),d=new Sf;d.moveTo(-.07,0),d.quadraticCurveTo(0,-.05,.075,-.14),d.quadraticCurveTo(.05,-.05,.06,0);let f=new Ep(d,{depth:.01,bevelEnabled:!1}).rotateY(-Math.PI/2),p=new vm({color:t.fin,roughness:.4});for(let[e,n,r]of t.fins){let t=new Y(f,p);t.position.set(e,.055,n),t.scale.setScalar(r),u.add(t)}return S4[e]?.(u),u}var w4=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function T4(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e=>e*e*(3-2*e),s=o(e-r),c=o(t-i),l=o(n-a),u=xi.lerp,d=(e,t,n)=>w4(r+e,i+t,a+n);return u(u(u(d(0,0,0),d(1,0,0),s),u(d(0,1,0),d(1,1,0),s),c),u(u(d(0,0,1),d(1,0,1),s),u(d(0,1,1),d(1,1,1),s),c),l)}var E4=(e,t,n)=>T4(e,t,n)*.55+T4(e*2.1,t*2.1,n*2.1)*.28+T4(e*4.3,t*4.3,n*4.3)*.17;function e3(e,t){let n=e.attributes.position,r=e.attributes.normal,i=new Float32Array(n.count*3),a=new q;for(let e=0;e<n.count;e++)t(a,n.getX(e),n.getY(e),n.getZ(e),r.getY(e)),a.toArray(i,e*3);return e.setAttribute(`color`,new uc(i,3)),e}var t3=(e,t,n,r)=>e.set(t).lerp(t3.t.set(n),xi.clamp(r,0,1));t3.t=new q;function n3(e){let t=new vm({vertexColors:!0,...e});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  { float hot = smoothstep(1.05, 1.6, max(vColor.r, max(vColor.g, vColor.b))); totalEmissiveRadiance += vColor.rgb * hot * .8; }`)},t}var r3=(e,t,n,r,i)=>{let a=Math.abs(T4(n,r,i)-.5);a<.05&&e.lerp(t3.t.set(t).multiplyScalar(2.6),1-a/.05)};function i3(e=1,{dark:t=`#4d473f`,light:n=`#9a8d78`,moss:r=[`#6f9a2e`,`#48701f`],crack:i}={}){let a=new tm(1,26),o=a.attributes.position;for(let t=0;t<o.count;t++){let n=o.getX(t),r=o.getY(t),i=o.getZ(t),a=E4(n*1.3+e*7,r*1.3,i*1.3),s=E4(n*5+e,r*5,i*5),c=Math.abs((r*3.2+a*2.4)%1-.5)*.12,l=.62+a*.62+s*.12-c;o.setXYZ(t,n*l*.68,r*l*1.28+.12,i*l*.62)}return a.computeVertexNormals(),e3(a,(a,o,s,c,l)=>{let u=E4(o*6+e,s*6,c*6);t3(a,t,n,u*1.5-.25),s<.32&&a.multiplyScalar(.42+Math.max(0,s)*1.8),r&&s>.3&&a.lerp(t3.t.set(u>.5?r[0]:r[1]),xi.smoothstep(l+u*.7-.2+s*.15,.72,.95)),i&&r3(a,i,o*2.6+e*3,s*2.2,c*2.6)}),new Y(a,n3({roughness:.78}))}function a3({dark:e=`#2f1c10`,light:t=`#8d6440`,moss:n=`#5f8f2c`,crack:r,end:i=`#c79a63`,ridge:a=1}={}){let o=new xd(.35,.385,2.5,72,90,!0),s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=s.getZ(e),i=Math.atan2(r,t),o=1+(Math.abs(T4(Math.cos(i)*7+9,n*1.3,Math.sin(i)*7)-.5)*2-.5)*.2*a+(E4(Math.cos(i)*1.5,n*1.2,Math.sin(i)*1.5)-.5)*.24;s.setXYZ(e,t*o,n,r*o)}o.computeVertexNormals(),e3(o,(i,a,o,s)=>{let c=Math.atan2(s,a);t3(i,e,t,Math.abs(T4(Math.cos(c)*7+9,o*1.3,Math.sin(c)*7)-.5)*2*1.3);let l=-a/.35,u=E4(a*4,o*2.4,s*4)+l*.35;n&&u>.72&&i.lerp(t3.t.set(n),Math.min(1,(u-.72)*7)),l<.05&&i.multiplyScalar(.55),r&&r3(i,r,a*4,o*2,s*4)});let c=[1,-1].map(e=>e3(new bd(.3605,48,0,Math.PI*2).rotateX(-Math.PI/2*e).translate(0,e*2.5/2,0),e=>e.set(i))),l=new xd(.05,.09,.42,14,1).rotateZ(1.1).translate(-.4,.55,.02);e3(l,n=>n.set(e).lerp(t3.t.set(t),.5));let u=new xd(.035,.07,.3,14,1).rotateZ(1.35).translate(-.36,-.7,.05);e3(u,n=>n.set(e).lerp(t3.t.set(t),.5));let d=new Y(T2([o,...c,l,u]).rotateZ(-Math.PI/2),n3({roughness:.85}));d.position.y=.1,d.rotation.y=.07;let f=new xo;return f.add(d),f.userData.roll=d,f}async function o3(){let{geometry:e}=await f4(`/models/snake-head.bin`),t=new xo,n=new Y(e,new ym({vertexColors:!0,roughness:.45,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.7}));n.scale.setScalar(1.18),t.add(n);let r=new Ec,i=new Float32Array(10419),a=new Float32Array(i.length),o=[],s=[];for(let e=0;e<=150;e++)for(let t=0;t<=22;t++)if(o.push(t/22,e*.066),e<150&&t<22){let n=e*23+t,r=n+22+1;s.push(n,n+1,r,r,n+1,r+1)}r.setAttribute(`position`,new uc(i,3).setUsage(ti)),r.setAttribute(`normal`,new uc(a,3).setUsage(ti)),r.setAttribute(`uv`,new J(o,2)),r.setIndex(s);let c=new Y(r,new ym({map:function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#3c9444`,t.fillRect(0,0,512,512),t.fillStyle=`#e9d98a`,t.fillRect(0,0,70,512),t.fillRect(442,0,70,512),t.fillStyle=`#175226`;for(let e of[-256,0,256,512])t.beginPath(),t.moveTo(256,e+8),t.lineTo(352,e+128),t.lineTo(256,e+248),t.lineTo(160,e+128),t.fill();t.fillStyle=`#f0b429`;for(let e of[-256,0,256,512])t.beginPath(),t.moveTo(256,e+72),t.lineTo(300,e+128),t.lineTo(256,e+184),t.lineTo(212,e+128),t.fill();for(let e of[-128,128,384,640])for(let n of[128,384])t.fillStyle=`#123f1d`,t.beginPath(),t.ellipse(n,e,42,74,0,0,7),t.fill(),t.fillStyle=`#f0b429`,t.beginPath(),t.ellipse(n,e,23,46,0,0,7),t.fill();for(let e=-1;e<=32;e++)for(let n=-1;n<=16;n++){let r=n*32+(e%2?16:0),i=e*32/2;t.beginPath(),t.moveTo(r,i),t.quadraticCurveTo(r+16,i+33.6,r+32,i),t.strokeStyle=`rgba(6,28,12,.5)`,t.lineWidth=3,t.stroke(),t.beginPath(),t.moveTo(r+5,i+3),t.quadraticCurveTo(r+16,i+25.6,r+32-5,i+3),t.strokeStyle=`rgba(255,255,220,.13)`,t.lineWidth=3,t.stroke()}let n=new md(e);return n.colorSpace=Sr,n.wrapS=n.wrapT=Ee,n.anisotropy=8,n}(),roughness:.55,clearcoat:.18,clearcoatRoughness:.4,envMapIntensity:.28,side:2}));c.frustumCulled=n.frustumCulled=!1,t.add(c);let l=Array.from({length:14},()=>p4(0,0,0)),u=new cf(l),d=p4(0,0,0),f=p4(0,0,0),p=p4(0,0,0),m=p4(0,0,0),h=p4(0,0,0),g=p4(0,0,0),_=new bo;return{root:t,update:function(e,t,o){for(let n=0;n<9;n++){let r=n/8,i=Math.cos(n*Math.PI)*(.22+Math.sin(e*1.1+n)*.04);l[n].set(5.6-r*7.4,xi.lerp(-1.4,-.02+i,t),Math.sin(n*1.7+e*1.4)*.22)}let s=Math.sin(e*1.6)*.14;[[-2.5,-.3,-.15],[-3.05,.3,0],[-3.05,1.35,.1],[-2.6+s*.6,2.3,.05],[-2.2+s,2.75,.6]].forEach((e,n)=>l[9+n].set(e[0],xi.lerp(-1.8,e[1],t),e[2]));for(let e=0;e<=150;e++){let t=e/150;u.getPoint(t,d),u.getPoint(Math.min(1,t+.004),f),t>.996?(u.getPoint(.996,f),p.copy(d).sub(f)):p.copy(f).sub(d),p.normalize(),h.set(0,1,0).lerp(g.set(0,0,-1),xi.smoothstep(t,.62,.8)).normalize(),m.crossVectors(p,h).normalize(),h.crossVectors(m,p).normalize();let n=.5*Math.min(1,.12+t*6);for(let t=0;t<=22;t++){let r=t/22*Math.PI*2,o=Math.sin(r),s=-Math.cos(r),c=(e*23+t)*3;g.set(0,0,0).addScaledVector(m,o).addScaledVector(h,s),a[c]=g.x,a[c+1]=g.y,a[c+2]=g.z,i[c]=d.x+g.x*n,i[c+1]=d.y+g.y*n,i[c+2]=d.z+g.z*n}}r.attributes.position.needsUpdate=r.attributes.normal.needsUpdate=!0;let c=l[13];n.position.set(c.x,c.y+.02,c.z+.4),_.position.copy(n.position),_.lookAt(o.x,o.y,o.z),n.quaternion.copy(_.quaternion)},tint:(e,t=1)=>{for(let r of[c.material,n.material])r.color.set(e).multiplyScalar(t)}}}var s3=128,c3=512,l3=(e,t,n,r)=>{e.fillStyle=r,e.beginPath(),e.moveTo(0,t+40),e.bezierCurveTo(40,t-20,80,t+70,s3,t),e.lineTo(s3,t+n),e.bezierCurveTo(80,t+70+n,40,t-20+n,0,t+40+n),e.fill()},u3={sunset:{wheels:`#ffb81c`,art(e){e.fillStyle=`#fff0d0`,e.fillRect(0,0,s3,c3),e.fillStyle=`#ff5a36`,e.beginPath(),e.arc(64,250,54,0,7),e.fill();for(let t=0;t<5;t++)e.fillStyle=`#fff0d0`,e.fillRect(0,258+t*11,s3,2+t*1.5);l3(e,40,34,`#ff5a36`),l3(e,86,20,`#ffb81c`),l3(e,350,34,`#12b5b0`),l3(e,400,80,`#0d5c78`)}},reef:{wheels:`#ff7a4d`,art(e){e.fillStyle=`#0fa7b4`,e.fillRect(0,0,s3,c3);for(let t=0;t<9;t++)l3(e,-30+t*64,17,t%2?`#0b2740`:`#7ff0e4`)}},jaguar:{wheels:`#2a170c`,art(e){e.fillStyle=`#f3a72f`,e.fillRect(0,0,s3,c3);let t=e=>{let t=Math.sin(e*91.7)*4375.5;return t-Math.floor(t)};for(let n=0;n<95;n++){let r=n%5*29+Math.floor(n/5)%2*14,i=Math.floor(n/5)*28+t(n)*8,a=7+t(n+3)*4;e.fillStyle=`#c4761a`,e.beginPath(),e.arc(r,i,a*.7,0,7),e.fill(),e.strokeStyle=`#2a170c`,e.lineWidth=4;for(let o=0;o<3;o++){let s=o*2.1+t(n+o);e.beginPath(),e.arc(r,i,a,s,s+1.3),e.stroke()}}}},storm:{wheels:`#19d9ff`,glow:!0,art(e){let t=e.createLinearGradient(0,0,0,c3);t.addColorStop(0,`#3a1f86`),t.addColorStop(.5,`#121a45`),t.addColorStop(1,`#0a5fa8`),e.fillStyle=t,e.fillRect(0,0,s3,c3);for(let[t,n]of[[1.1,`#19d9ff`],[.9,`#f2feff`]])e.fillStyle=n,e.beginPath(),[[76,40],[32,240],[62,232],[42,470],[100,200],[68,208],[98,40]].forEach(([n,r],i)=>e[i?`lineTo`:`moveTo`](64+(n-64)*t,256+(r-256)*t)),e.fill()}},serpent:{wheels:`#2f8f3e`,metal:.5,art(e){for(let t=0;t<44;t++)for(let n=-1;n<9;n++)e.fillStyle=[`#e9b233`,`#c98612`,`#f6cf5c`][(n*7+t*5+14)%3],e.beginPath(),e.ellipse(n*16+t%2*8,t*12,8.5,11,0,0,7),e.fill();e.lineCap=`round`;for(let[t,n]of[[28,`#0d3b1c`],[21,`#2f8f3e`],[6,`#bff06a`]]){e.strokeStyle=n,e.lineWidth=t,e.beginPath();for(let t=70;t<=470;t+=5)e.lineTo(64+Math.sin(t*.034)*24,t);e.stroke()}}}},d3=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},f3=(e,t)=>Math.sqrt(Math.max(0,1-Math.max(0,(e-t)/(1-t))**2.2)),p3={sunset:{long:.7,wide:.145,line:(e,t)=>f3(t,.72),kick:(e,t)=>Math.max(0,t-.7)**1.35*.62,dish:.012,axle:.4,roll:.043,tread:.05},reef:{long:.92,wide:.165,line:(e,t)=>Math.max(0,1-t**2.6)**.62,kick:(e,t)=>t**4*.035,dish:.006,axle:.56,roll:.056,tread:.075},jaguar:{long:.72,wide:.2,line:(e,t)=>(e<0?.8*f3(t,.55):(.84+.16*d3(.05,.35,e)-.3*d3(.62,.98,e))*(e>.97?.94:1))*(1-.1*Math.exp(-(((e+.12)/.1)**2))),kick:(e,t)=>e>0?Math.max(0,t-.62)**1.3*.55:t**5*.03,dish:.018,axle:.42,roll:.052,tread:.066},storm:{long:.84,wide:.17,line:(e,t)=>f3(t,.8)*(1-.52*Math.exp(-(((t-.74)/.085)**4))),kick:(e,t)=>d3(.52,.64,t)*.035,dish:.014,axle:.62,roll:.066,tread:.07},serpent:{long:.8,wide:.165,line:(e,t)=>e<0?(.62+.38*d3(.95,.35,t)+.22*Math.exp(-(((t-.86)/.1)**2)))*f3(t,.86):(.88+.12*Math.cos(e*14))*(1-.25*d3(.6,1,e)),kick:(e,t)=>Math.max(0,t-.66)**1.35*.7,dish:.012,axle:.44,roll:.048,tread:.058,fork:.15}};function m3(e){let t=u3[e]??u3.sunset,n=p3[e]??p3.sunset,r=[],i=[],a=[];for(let e=0;e<2;e++)for(let t=0;t<=72;t++)for(let a=0;a<=12;a++){let o=-1+t/72*2,s=Math.abs(o),c=a/12*2-1,l=n.wide*n.line(o,s),u=o*n.long-(n.fork??0)*d3(.8,1,o)*(1-Math.abs(c));r.push(c*l,.094+n.kick(o,s)+c*c*n.dish*(1-s*.4)-e*.02,u),i.push(c*.5*(l/n.wide)+.5,.5-o/2)}for(let e=0;e<72;e++)for(let t=0;t<12;t++){let n=e*13+t,r=n+1,i=n+13,o=i+1;a.push(n,i,r,r,i,o,n+949,r+949,i+949,r+949,o+949,i+949)}for(let e=0;e<72;e++)for(let t of[0,12]){let n=e*13+t,r=n+13;a.push(...t?[n,r,n+949,r,r+949,n+949]:[n,n+949,r,r,n+949,r+949])}let o=new Ec;o.setAttribute(`position`,new J(r,3)),o.setAttribute(`uv`,new J(i,2)),o.setIndex(a),o.computeVertexNormals();let s=u4(e,s3,c3,t.art,e=>{let t=7;for(let n=0;n<2600;n++){t=t*16807%0x7fffffff;let r=t%s3;t=t*16807%0x7fffffff,e.fillStyle=n%2?`rgba(0,0,0,.16)`:`rgba(255,255,255,.13)`,e.fillRect(r,t%c3,1,1)}e.strokeStyle=`rgba(10,14,30,.85)`,e.lineWidth=7,e.strokeRect(0,0,s3,c3)}),c=new vm({map:s,roughness:.55,metalness:t.metal??0,side:2});t.glow&&(c.emissive.set(`#fff`),c.emissiveMap=s,c.emissiveIntensity=.45);let l=new xo,u=new xo;l.add(u),u.add(new Y(o,c));let d=[],f=[],{roll:p,tread:m,axle:h}=n,g=Math.min(.135,n.wide*.82);for(let e of[-h,h]){d.push(new vd(.1,.012,.13).translate(0,.069,e),new Sd(.035,.05,10).rotateX(Math.PI).translate(0,.052,e),new xd(.014,.014,g*2+m,8).rotateZ(Math.PI/2).translate(0,p,e));for(let t of[-g,g])f.push(new xd(p,p,m*.7,20).rotateZ(Math.PI/2).translate(t,p,e),new xd(p*.86,p*.86,m,20).rotateZ(Math.PI/2).translate(t,p,e)),d.push(new xd(p*.4,p*.4,m+.004,12).rotateZ(Math.PI/2).translate(t,p,e))}if(e===`serpent`){let e=[],t=.094+n.kick(-.84,.84);for(let r of[-.075,.075])e.push(new om(.028,12,8).translate(r,t+.012,-.84*n.long));u.add(new Y(T2(e),new vm({color:`#ff3b2a`,emissive:`#ff3b2a`,emissiveIntensity:.5,roughness:.2})))}return u.add(new Y(T2(d),new vm({color:e===`serpent`?`#f0c23a`:`#b8bec6`,metalness:.85,roughness:.32})),new Y(T2(f),new vm({color:t.wheels,roughness:.4,emissive:t.glow?t.wheels:`#000`,emissiveIntensity:.6}))),l.userData.spin=u,l.add(function(e){_3??=(()=>{let e=[],t=(t,n,r,i)=>{let a=[],o=[];t.forEach(([e,t,r,o=0])=>{for(let s=0;s<=18;s++){let c=s/18*Math.PI*2,l=Math.cos(c),u=Math.sin(c);a.push(Math.sign(l)*Math.abs(l)**i*t+o,n+(u>0?u**i*(r-n):0),e)}});for(let e=0;e<t.length-1;e++)for(let t=0;t<18;t++){let n=e*19+t,r=n+18+1;o.push(n,r,n+1,r,r+1,n+1)}let s=new Ec;s.setAttribute(`position`,new J(a,3)),s.setIndex(o),s.computeVertexNormals();let c=new q(r),l=[];for(let e=0;e<a.length/3;e++)l.push(c.r,c.g,c.b);s.setAttribute(`color`,new J(l,3)),e.push(s)};t([[-.088,.004,.02],[-.084,.034,.028],[-.05,.046,.03],[.04,.047,.03],[.12,.056,.03],[.165,.044,.028],[.186,.004,.02]],0,`#f4f1ea`,.5),t([[-.08,.004,.03],[-.076,.033,.1],[-.035,.043,.118],[.015,.044,.116],[.05,.046,.088],[.1,.051,.07],[.145,.043,.056],[.174,.004,.03]],.022,`#20283c`,.72);for(let t=0;t<4;t++){let n=new vd(.056-t*.003,.006,.009).translate(0,.106-t*.0115,.035+t*.021);n.deleteAttribute(`uv`),n.setAttribute(`color`,new J(Array(72).fill(.9),3)),e.push(n)}return T2(e)})();let t=new vm({vertexColors:!0,roughness:.75,side:2}),n=new xo;for(let r of[0,1]){let i=new Y(_3.clone(),t);i.frustumCulled=!1,i.matrixWorldAutoUpdate=!1,n.add(i),i.onBeforeRender=()=>{let t=null;if(e.parent?.traverseVisible(e=>{e.isSkinnedMesh&&(t=e)}),i.geometry.setDrawRange(0,t?1/0:0),!t)return;let{bone:n,fit:a}=g3(t)[r];i.matrixWorld.multiplyMatrices(n.matrixWorld,a)}}return n}(l)),l}var h3=new WeakMap;function g3(e){if(h3.has(e))return h3.get(e);let{bones:t}=e.skeleton,n=e.skeleton.boneInverses.map(e=>e.clone().invert()),r=e.geometry,i=r.attributes.position,a=r.attributes.skinIndex,o=r.attributes.skinWeight,s=t.map((e,t)=>t).sort((e,t)=>n[e].elements[13]-n[t].elements[13]).slice(0,2).map(e=>{let[r,s,c]=n[e].elements.slice(12,15),l=[];for(let t=0;t<i.count;t++){let n=0;for(let r=0;r<4;r++)a.getComponent(t,r)===e&&(n+=o.getComponent(t,r));n>.5&&i.getY(t)<s+.02&&l.push([i.getX(t)-r,i.getY(t)-s,i.getZ(t)-c])}let u=l.reduce((e,t)=>t[2]>e[2]?t:e),d=l.reduce((e,t)=>t[2]<e[2]?t:e),f=Math.atan2(u[0]-d[0],u[2]-d[2]),p=[9,9,9],m=[-9,-9,-9];for(let e of l)[e[0]*Math.cos(f)-e[2]*Math.sin(f),e[1],e[0]*Math.sin(f)+e[2]*Math.cos(f)].forEach((e,t)=>{p[t]=Math.min(p[t],e),m[t]=Math.max(m[t],e)});let h=new G((m[0]-p[0])*1.14/.112,(.045-p[1])/.112,(m[2]-p[2])*1.13/.274),g=new G((p[0]+m[0])/2,p[1]-.006,(p[2]+m[2])/2-.049*h.z),_=new Si().setFromAxisAngle(new G(0,1,0),f);return{bone:t[e],fit:new _a().compose(g.applyQuaternion(_),_,h)}});return h3.set(e,s),s}var _3,v3=(e,t,n)=>{let r=Math.sin(e*127.1+t*311.7+n*74.7)*43758.5453;return r-Math.floor(r)};function y3(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e=>e*e*(3-2*e),s=o(e-r),c=o(t-i),l=o(n-a),u=xi.lerp,d=(e,t,n)=>v3(r+e,i+t,a+n);return u(u(u(d(0,0,0),d(1,0,0),s),u(d(0,1,0),d(1,1,0),s),c),u(u(d(0,0,1),d(1,0,1),s),u(d(0,1,1),d(1,1,1),s),c),l)}var b3=(e,t,n)=>y3(e,t,n)*.55+y3(e*2.1,t*2.1,n*2.1)*.28+y3(e*4.3,t*4.3,n*4.3)*.17,x3=`#f3f8ff`,S3=1,C3=(e,t)=>{S3=e;try{return t()}finally{S3=1}},w3=new q,T3=class{constructor(){this.parts=[]}add(e,t,{smooth:n=!0}={}){let r=e.index&&!n?e.toNonIndexed():e;r.attributes.uv&&r.deleteAttribute(`uv`),n&&r.attributes.normal||r.computeVertexNormals();let i=r.attributes.position,a=r.attributes.normal,o=new Float32Array(i.count*3),s=w3;for(let e=0;e<i.count;e++)typeof t==`function`?(s.set(`#fff`),t(s,i.getX(e),i.getY(e),i.getZ(e),a.getY(e))):s.set(t),s.toArray(o,e*3);return r.setAttribute(`color`,new uc(o,3)),r.index&&(r=r.toNonIndexed()),this.parts.push(r),this}box(e,t,n,r,i,a,o,s=0){return this.add(new vd(e,t,n).rotateY(s).translate(r,i,a),o)}rod(e,t,n,r,i,a=12){let o=new G(...e),s=new G(...t),c=s.clone().sub(o),l=new xd(r,n,c.length(),a,1);return l.applyQuaternion(new Si().setFromUnitVectors(new G(0,1,0),c.clone().normalize())),l.translate(...o.add(s).multiplyScalar(.5).toArray()),this.add(l,i)}ball(e,t,n,r,i,a,o,{rough:s=0,seed:c=0,detail:l=24}={}){let u=Math.max(6,Math.round(l*S3)),d=new om(1,u,Math.round(u*.7)),f=d.attributes.position;for(let o=0;o<f.count;o++){let l=f.getX(o),u=f.getY(o),d=f.getZ(o),p=1+s*(b3(l*1.6+c,u*1.6,d*1.6+c)-.5)*2;f.setXYZ(o,e+l*p*r,t+u*p*i,n+d*p*a)}if(s)d.computeVertexNormals();else{let e=d.attributes.normal;for(let t=0;t<e.count;t++)E3.set(e.getX(t)/r,e.getY(t)/i,e.getZ(t)/a).normalize(),e.setXYZ(t,E3.x,E3.y,E3.z)}return this.add(d,o)}pillow(e,t,n,r,i,a,o=0,s=20){let c=new vd(e,t,n,Math.ceil(Math.min(e*9,s)),3,Math.ceil(Math.min(n*9,s))+2),l=c.attributes.position;for(let s=0;s<l.count;s++){let c=l.getX(s)/(e/2),u=l.getY(s)/t+.5,d=l.getZ(s)/(n/2),f=(Math.max(0,1-Math.abs(c)**6)*Math.max(0,1-Math.abs(d)**4))**.35,p=.72+.56*y3(l.getX(s)*2.2+o,o,l.getZ(s)*2.2);l.setXYZ(s,r+l.getX(s)*(.94+.06*f),i+u*t*(.25+.75*f)*p,a+l.getZ(s)*(.9+.1*f))}c.deleteAttribute(`uv`),c.deleteAttribute(`normal`);let u=n4(c,.001);return u.computeVertexNormals(),this.add(u,x3)}done(){let e=T2(this.parts);for(let e of this.parts)e.dispose();return e}},E3=new G;function e6(e,t){let n=new tm(1,Math.round(e*S3));n.deleteAttribute(`uv`),n.deleteAttribute(`normal`);let r=n4(n,1e-4),i=r.attributes.position;for(let e=0;e<i.count;e++)i.setXYZ(e,...t(i.getX(e),i.getY(e),i.getZ(e)));return r.computeVertexNormals(),r}function t6(e,t,n,r,i,a,o){let s=new xd(.72,1,1,7,3),c=s.attributes.position;for(let e=0;e<c.count;e++){let s=c.getX(e),l=c.getY(e)+.5,u=c.getZ(e),d=Math.round(Math.atan2(u,s)*3),f=.72+.5*v3(d,Math.round(l*3),o),p=l>.99?1+(v3(d,9,o)-.5)*.35+s*(v3(o,1,2)-.5)*.6:1;c.setXYZ(e,t+s*f*r+l*(v3(o,3,3)-.5)*r*.6,l*i*p-.1,n+u*f*a)}return e.add(s,(e,t,n,r,a)=>{e.set(`#4fb3e6`).lerp(n6.set(`#d2f3ff`),xi.clamp(n/i,0,1)*.75+(v3(Math.round(n*5),o,1)-.5)*.15),a>.55&&e.set(x3)},{smooth:!1})}var n6=new q,r6=(e={})=>new vm({vertexColors:!0,roughness:.85,envMapIntensity:.6,...e}),i6=()=>new ym({vertexColors:!0,roughness:.16,clearcoat:.6,clearcoatRoughness:.2,envMapIntensity:1.1,emissive:`#1c78b8`,emissiveIntensity:.22}),a6=xi.smoothstep,o6=e=>t=>Math.sqrt(Math.max(0,1-t**e)),s6=e=>(1-e)*(1+.75*e),c6=e=>t=>1-(1-e)*a6(t,0,1),l6={sunset:{long:.86,w:.155,nose:o6(3.2),tail:o6(3.2),edge:`#ff5a36`,boot:`#22304f`,art(e,t,n){let r=e.createLinearGradient(0,0,0,n);[[`#ff4b3a`,0],[`#ff9a2e`,.3],[`#ffd76a`,.5],[`#ff8a5c`,.72],[`#c23a7c`,1]].forEach(([e,t])=>r.addColorStop(t,e)),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#fff3cf`,e.beginPath(),e.arc(t/2,n*.5,66,0,7),e.fill(),e.fillStyle=`#3a2352`;for(let[r,i]of[[.6,1],[.68,.8]]){e.beginPath(),e.moveTo(0,n*r+60);for(let a=0;a<=8;a++)e.lineTo(a/8*t,n*r-a%2*70*i+20);e.lineTo(t,n*r+60),e.fill()}}},reef:{long:.84,w:.178,taper:.2,nose:o6(2.4),tail:c6(.8),fork:.16,edge:`#0b2740`,boot:`#0b2740`,art(e,t,n){e.fillStyle=`#12b5c4`,e.fillRect(0,0,t,n);for(let n=0;n<13;n++){e.strokeStyle=[`#0b2740`,`#7ff0e4`,`#ff7a4d`][n%3],e.lineWidth=22,e.beginPath();for(let r=-10;r<=t+10;r+=8)e.lineTo(r,n*86+Math.sin(r*.035+n)*34);e.stroke()}}},jaguar:{long:.74,w:.196,nose:o6(4.5),tail:o6(4.5),edge:`#2a170c`,boot:`#2a170c`,art(e,t,n){e.fillStyle=`#f3a72f`,e.fillRect(0,0,t,n);let r=e=>{let t=Math.sin(e*91.7)*4375.5;return t-Math.floor(t)};for(let t=0;t<130;t++){let n=t%6*48+Math.floor(t/6)%2*24+r(t)*14,i=Math.floor(t/6)*50+r(t+7)*16,a=13+r(t+3)*7;e.fillStyle=`#c4761a`,e.beginPath(),e.arc(n,i,a*.7,0,7),e.fill(),e.strokeStyle=`#2a170c`,e.lineWidth=7;for(let o=0;o<3;o++){let s=o*2.1+r(t+o)*1.2;e.beginPath(),e.arc(n,i,a,s,s+1.35),e.stroke()}}}},storm:{long:1,w:.15,nose:s6,tail:c6(.62),fork:-.09,edge:`#19d9ff`,boot:`#1b2468`,glow:.45,art(e,t,n){let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#3a1f86`),r.addColorStop(.5,`#121a45`),r.addColorStop(1,`#0a5fa8`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let[r,i]of[[1.08,`#19d9ff`],[.9,`#f2feff`]])e.fillStyle=i,e.beginPath(),[[150,40],[70,470],[128,455],[84,980],[196,390],[136,408],[196,40]].forEach(([i,a],o)=>e[o?`lineTo`:`moveTo`](t/2+(i-128)*r,n/2+(a-512)*r)),e.fill()}},serpent:{long:.97,w:.158,wavy:.1,nose:o6(1.7),tail:c6(.62),fork:.3,edge:`#7a4a08`,boot:`#0d3b1c`,metal:.5,art(e,t,n){for(let t=0;t<46;t++)for(let n=-1;n<9;n++){let r=n*32+t%2*16,i=t*24;e.fillStyle=[`#e9b233`,`#c98612`,`#f6cf5c`][(n*7+t*5+14)%3],e.strokeStyle=`#7a4a08`,e.lineWidth=3,e.beginPath(),e.moveTo(r,i),e.quadraticCurveTo(r+2,i+30,r+16,i+38),e.quadraticCurveTo(r+30,i+30,r+32,i),e.closePath(),e.fill(),e.stroke()}e.lineCap=`round`;for(let[r,i]of[[62,`#0d3b1c`],[46,`#2f8f3e`],[12,`#bff06a`]]){e.strokeStyle=i,e.lineWidth=r,e.beginPath();for(let r=130;r<=n;r+=8)e.lineTo(t/2+Math.sin(r*.0165)*52,r);e.stroke()}}}};function u6(e){let t=l6[e]??l6.sunset,n=t.long,r=[],i=[],a=[];for(let e=0;e<=80;e++){let a=-Math.cos(e/80*Math.PI),o=Math.abs(a),s=1-.13*(1-Math.min(1,(o/.72)**2))-(t.taper??0)*a6(a,-.6,.8)+(t.wavy??0)*Math.sin(a*11)*(1-a6(o,.5,.75)),c=o>.68?(a>0?t.tail:t.nose)((o-.68)/.32):1,l=t.w*s*c,u=o>.66?((o-.66)/.34)**2*.15:0;for(let e=0;e<=24;e++){let o=e/24*Math.PI*2,s=Math.cos(o),c=Math.sin(o);r.push(Math.sign(s)*Math.abs(s)**.6*l,.045+u+Math.sign(c)*Math.abs(c)**.4*.014,a*n-(t.fork??0)*(1-Math.abs(s)**.6)*a6(a,.62,1)),i.push(Math.cos(o)*l/(t.w*2)+.5,.5-a/2)}}for(let e=0;e<80;e++)for(let t=0;t<24;t++){let n=e*25+t,r=n+1,i=n+25,o=i+1;a.push(n,i,r,r,i,o)}let o=new Ec;o.setAttribute(`position`,new J(r,3)),o.setAttribute(`uv`,new J(i,2)),o.setIndex(a),o.computeVertexNormals();let s=u4(e,256,1024,e=>t.art(e,256,1024),e=>{e.strokeStyle=t.edge,e.lineWidth=12,e.strokeRect(0,0,256,1024)}),c=new ym({map:s,roughness:.3,metalness:t.metal??0,clearcoat:.8,clearcoatRoughness:.15,side:2});t.glow&&(c.emissive.set(`#ffffff`),c.emissiveMap=s,c.emissiveIntensity=t.glow);let l=new Y(o,c);for(let e of[-1,1])l.add(d6(e,t));return l}function d6(e,t){let n=`#e9eef6`,r=new T3,i=new T3,a=new T3,o=new T3;r.box(.27,.022,.13,.02,.08,0,`#5a6376`),r.add(new sm(.066,.013,8,20).rotateY(Math.PI/2).translate(.095,.174,0),t.edge),a.add(new sm(.078,.013,8,20).rotateY(Math.PI/2).rotateZ(.6).translate(0,.229,0),t.edge),a.add(new xd(.088,.082,.15,14,1,!0,Math.PI*1.15,Math.PI*.7).translate(-.045,.189,0),t.edge),i.add(new yd(.062,.18,6,16).rotateZ(Math.PI/2).scale(1,.55,1.05).translate(.045,.11900000000000001,0),n),i.add(new yd(.06,.16,8,18).rotateZ(Math.PI/2).scale(1,.95,1.05).translate(.045,.164,0),t.boot),o.add(new xd(.077,.066,.2,20,1).translate(-.045,.249,0),t.boot),o.add(new sm(.07,.02,10,22).rotateX(Math.PI/2).translate(-.045,.34900000000000003,0),n);let s=new xo,c=r6({roughness:.6});for(let[t,n,l]of[[r,!0,`sole`],[i,!1,`sole`],[a,!0,`leg`],[o,!1,`leg`]]){let r=new Y(t.done(),c);r.frustumCulled=!1,r.matrixWorldAutoUpdate=!1,s.add(r),r.onBeforeRender=()=>{let t=s.parent,i=null;if(t.parent?.traverseVisible(e=>{e.isSkinnedMesh&&(i=e)}),r.geometry.setDrawRange(0,i||n?1/0:0),!i){r.matrixWorld.copy(t.matrixWorld).multiply(f6.makeRotationY(-.1).scale(m6).setPosition(.01,0,e*.41));return}let a=C6(i).find(n=>t.worldToLocal(p6.setFromMatrixPosition(n.bone.matrixWorld)).z*e>0)??C6(i)[0];r.matrixWorld.multiplyMatrices(a.bone.matrixWorld,a.sole),l!==`sole`&&(r.matrixWorld.decompose(p6,y6,v6),h6.setFromMatrixPosition(a.bone.matrixWorld),g6.setFromMatrixPosition(a.bone.parent.matrixWorld),b6.setFromUnitVectors(_6.copy(S6).applyQuaternion(y6),g6.sub(h6).normalize()),r.matrixWorld.compose(h6,y6.premultiply(b6),v6.set(a.wide,.9,a.wide)).multiply(f6.makeTranslation(.045,-.155,0)))}}return s}var f6=new _a,p6=new G,m6=new G(.9,.86,.9),h6=new G,g6=new G,_6=new G,v6=new G,y6=new Si,b6=new Si,x6=new WeakMap,S6=new G(0,1,0);function C6(e){if(x6.has(e))return x6.get(e);let{bones:t,boneInverses:n}=e.skeleton,r=n.map(e=>e.clone().invert().elements),{position:i,skinIndex:a,skinWeight:o}=e.geometry.attributes,s=t.map((e,t)=>t).sort((e,t)=>r[e][13]-r[t][13]).slice(0,2).map(e=>{let[n,s,c]=r[e].slice(12,15),l=[];for(let t=0;t<i.count;t++){let r=0;for(let n=0;n<4;n++)a.getComponent(t,n)===e&&(r+=o.getComponent(t,n));r>.5&&i.getY(t)<s+.02&&l.push([i.getX(t)-n,i.getY(t)-s,i.getZ(t)-c])}let u=l.reduce((e,t)=>t[2]>e[2]?t:e),d=l.reduce((e,t)=>t[2]<e[2]?t:e),f=Math.atan2(u[0]-d[0],u[2]-d[2]),p=[9,9,9],m=[-9,-9,-9];for(let[e,t,n]of l)[e*Math.sin(f)+n*Math.cos(f),t,n*Math.sin(f)-e*Math.cos(f)].forEach((e,t)=>{p[t]=Math.min(p[t],e),m[t]=Math.max(m[t],e)});let h=new G((m[0]-p[0])*1.14/.304,.9,Math.max(.85,(m[2]-p[2])*1.16/.13)),g=new Si().setFromAxisAngle(S6,f-Math.PI/2),_=new G((p[0]+m[0])/2-.045*h.x,p[1]-.012-.069*h.y,(p[2]+m[2])/2);return{bone:t[e],wide:Math.min(1,h.z*.95),sole:new _a().compose(_.applyQuaternion(g),g,h)}});return x6.set(e,s),s}var w6=`
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
  float fbm(vec2 p){ return n(p)*.5 + n(p*2.03+7.)*.28 + n(p*4.1+3.)*.16 + n(p*8.3)*.06; }`,T6=(e,t,n,r={})=>{let i=new Y(new rm(e,t).rotateX(-Math.PI/2),new gm({transparent:!0,depthWrite:!1,uniforms:{time:{value:0},amount:{value:1},...r},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vUv; uniform float time, amount; ${w6} ${n}`}));return i.position.y=.012,i.renderOrder=-1,i},E6=class{constructor(e,t=260){this.max=t,this.i=0,this.p=Array.from({length:t},()=>({life:0}));let n=this.g=new Ec;n.setAttribute(`position`,new uc(new Float32Array(t*3),3)),n.setAttribute(`look`,new uc(new Float32Array(t*2),2)),n.setAttribute(`tint`,new uc(new Float32Array(t*3),3)),this.mat=new gm({transparent:!0,depthWrite:!1,uniforms:{px:{value:600}},vertexShader:`attribute vec2 look; attribute vec3 tint; varying float a; varying vec3 c; uniform float px;
        void main(){ a=look.y; c=tint; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=look.x*px/-m.z; }`,fragmentShader:`varying float a; varying vec3 c; void main(){ float r=length(gl_PointCoord-.5)*2.;
        gl_FragColor=vec4(c, a*(1.-smoothstep(.35,1.,r)));
        #include <colorspace_fragment>
      }`});let r=new dd(n,this.mat);r.frustumCulled=!1,e.add(r),this.points=r}add(e,t,n,r,i,a,o,s,c=[1,1,1],l=9){Object.assign(this.p[this.i++%this.max],{x:e,y:t,z:n,vx:r,vy:i,vz:a,size:o,life:s,full:s,tint:c,g:l})}update(e){let t=this.g.attributes.position,n=this.g.attributes.look,r=this.g.attributes.tint;this.p.forEach((i,a)=>{i.life>0?(i.life-=e,i.vy-=i.g*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.y<0&&(i.life=0),t.setXYZ(a,i.x,i.y,i.z),r.setXYZ(a,...i.tint),n.setXY(a,i.size*(1.4-.4*(i.life/i.full)),Math.max(0,Math.min(1,i.life/i.full*1.6))*.85)):n.setXY(a,0,0)}),t.needsUpdate=n.needsUpdate=r.needsUpdate=!0}};function eb(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=128,t(n.getContext(`2d`));let r=new md(n);r.mapping=303,r.colorSpace=Sr;let i=new i1(e),a=i.fromEquirectangular(r).texture;return i.dispose(),r.dispose(),a}var tb=2.3,nb=[-1.3,0,1.3],rb=[`surf`,`snow`,`skate`],ib=20*rb.length,ab=(e,t)=>(t-1)*rb.length+rb.indexOf(e)+1,ob=[{id:`single`,from:1,weight:e=>5-e*.3},{id:`hop`,from:1,weight:()=>3},{id:`gate`,from:2,weight:e=>1+e*.45},{id:`ramp`,from:1.5,weight:()=>1.6},{id:`rail`,from:1,weight:()=>2.2},{id:`slalom`,from:3,weight:e=>.8+e*.32},{id:`hops`,from:4,weight:e=>.5+e*.12},{id:`pit`,from:1,weight:e=>2.6+e*.3},{id:`leap`,from:1.5,weight:e=>1.8+e*.25},{id:`sway`,from:1.5,weight:e=>1+e*.18},{id:`wall`,from:6,weight:e=>e*.2}],sb=[`block`,`hop`,`pit`,`boss`],cb=.66,lb=1.42;function ub({n:e,hard:t,seed:n,hazards:r,cast:i,boss:a,duration:o,climb:s,gap:c}){let l=function(e){let t=e*48271%0x7fffffff||1,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<5;e++)n();return n}(n),u=[],d=e=>Math.round(e*100)/100,f=e=>{let t=e.reduce((e,t)=>e+t.w,0),n=l()*t;return e.find(e=>(n-=e.w)<=0)??e[e.length-1]},p=t=>Object.entries(r).filter(([n,r])=>r.role===t&&(i?i.includes(n):(r.from??1)<=e)).map(([t,n])=>({id:t,w:!i&&n.from>1&&e-n.from<2?2:1})),m=p(`block`),h=m.filter(e=>!r[e.id].moves),g=m.filter(e=>r[e.id].moves===`sway`),_=m.filter(e=>r[e.id].moves===`leap`),v=h.filter(e=>r[e.id].half<=cb),y=p(`hop`),b=p(`ramp`),x=p(`rail`),S=p(`pit`),C=p(`side`),w={ramp:b,rail:x,sway:g,leap:_,hop:y,hops:y,wall:y,pit:S},T=ob.filter(e=>e.from<=t&&(w[e.id]?.length??1)).map(e=>({id:e.id,w:e.weight(t)})),E=e=>1+s*Math.min(1,e/o),D=(e,t,n,r)=>u.push({t:d(t),type:e,x:d(n),...r}),O=(e,t,n,r)=>D(`coins`,e,t,{count:n,...r}),k=3.2,A=1,j=!1,M=``,N=0,P=(e,t=0,n=!1)=>{let r=Math.max(.62*lb*t,n&&j?1.34*lb:0,.5*lb);k+=Math.max(c*(1-k/o*.06)*e,r)*E(k),j=n},F=()=>{let e=[A-1,A,A+1].filter(e=>e>=0&&e<3);return e[Math.floor(l()*e.length)]},ee=e=>{nb.forEach((t,n)=>{n!==e&&D(f(v).id,k,t)}),A=e},te=(a?a.at??[.8]:[]).map(e=>e*o);for(O(k-1,0,4);k<o-3;){if(te.length&&k>te[0]-2.6){k=te.shift()+1.5,D(a.type,k,0),O(k,0,5,{arc:!0}),k+=2.2*E(k),j=!0,M=`hop`;continue}if(++N%7==0){P(.8),A=F(),O(k,nb[A],6),P(.4);continue}let e=f(T).id;if(e===M&&e!==`single`&&(e=f(T).id),M=e,e===`single`){P(1,1);let e=f(h).id,t=r[e].half>cb,n=t?l()<.5?0:2:F();D(e,k,t?nb[n]:nb[n]+(l()-.5)*.3),A=n===1?l()<.5?0:2:1,O(k,n===1?nb[A]:nb[2-n],4),n!==1&&(A=2-n)}else if(e===`hop`)P(1,0,!0),D(f(y).id,k,0),O(k,0,5,{arc:!0});else if(e===`pit`)P(1,0,!0),D(f(S).id,k,0),O(k,0,5,{arc:!0});else if(e===`hops`)for(let e=0;e<2;e++)P(1,0,!0),D(f(y).id,k,0),O(k,0,3,{arc:!0});else if(e===`gate`){let e=F();P(1,1),ee(e),O(k,nb[e],4)}else if(e===`slalom`){let e=t>6?4:3,n=A===0?1:A===2?-1:l()<.5?1:-1;for(let t=0;t<e;t++){let e=t?A+n:A;P(t?.72:1,1),ee(e),O(k,nb[e],2),(A===0||A===2)&&(n=A?-1:1)}}else if(e===`sway`){P(1.1,2);let e=l()<.5?1:-1;D(f(g).id,k,e*.68,{sway:{dir:e,speed:d((2.4+t*.12)*(.9+l()*.2))}}),A=e>0?0:2,O(k,nb[A],4)}else if(e===`leap`){let e=t<4?1:t<7?2:3;for(let t=0;t<e;t++){P(t?.8:1.1,1);let e=F(),n=e===1?l()<.5?1:-1:e-1;D(f(_).id,k,nb[e],{leap:n}),A=e===1?l()<.5?0:2:1,O(k,nb[A],3)}}else if(e===`ramp`){let e=F();P(1.1,1),D(f(b).id,k,nb[e]),O(k,nb[e],6,{ramp:!0}),A=e,k+=1.34*lb*E(k)*.92,j=!0}else if(e===`rail`){let e=F();P(1.1,1);let t=f(x).id,{secs:n,top:i}=r[t];D(t,k,nb[e]),O(k,nb[e],5,{rail:n,top:i}),A=e,k+=n+.3,j=!0}else if(e===`wall`){P(1,0,!0),D(f(y).id,k,0);let e=F();P(.9,1),ee(e),O(k,nb[e],3)}}return C.length&&function(){let e=(e,t,n)=>u.every(i=>{let a=r[i.type];return!a||i.t<e-.5||i.t-(a.role===`rail`?.2:0)>e+n+.3?!a||!(a.role===`rail`&&Math.abs(i.x-t*1.9)<1.2&&i.t<e&&i.t+a.secs>e-.3):!a.moves&&Math.abs(i.x-t*1.9)>a.half+.3}),n=l()<.5?1:-1;for(let i=4.5;i<o-4;i+=.2){let a=f(C).id,{secs:o}=r[a],s=[n,-n].find(t=>e(i,t,o));s&&(D(a,i,s*tb),O(i,s*2.9,4,{side:!0}),n=-s,i+=(6.5-t*.15)*(.8+l()*.4))}}(),u.filter(e=>e.t<o-1).sort((e,t)=>e.t-t.t)}var db=(e,t,n=e.seed)=>ub({...e,seed:n+t*7,gap:e.gap*(1.06-t*.37%1*.45)});function fb(e,t,n){return n.map((n,r)=>{let i=r+1,a=function(e){let t=e>30,n=t?(e-30)/(ib-30):((e-1)/29)**.88,r=(e,t)=>e+(t-e)*n;return t?{stop:e,hard:r(10,13),speed:r(31,40),climb:r(.12,.15),secs:Math.round(r(74,90)),gap:1/r(1.25,1.36),want:r(1.3,1.42)}:{stop:e,hard:1+9*n,speed:r(13,31),climb:.12,secs:Math.round(r(42,74)),gap:1/r(.45,1.25),want:r(.36,1.3)}}(ab(e,i)),o=Math.round(a.secs*(1+a.climb/2)),s={id:`${e}-${i}`,sport:e,n:i,halfWidth:1.9,duration:o,...a,seed:i*131+e.length*17,...n,hazards:t};if(!s.events){let e={...s},t;Object.defineProperty(s,"events",{enumerable:!0,configurable:!0,get:()=>t??=e.pick?db(e,e.pick%160,e.pick):function(e){let t={pit:e=>e.role===`pit`,ramp:e=>e.role===`ramp`,rail:e=>e.role===`rail`,leap:e=>e.moves===`leap`,sway:e=>e.moves===`sway`},n=Object.entries(e.hazards).filter(([t,n])=>e.cast?e.cast.includes(t):(n.from??1)<=e.n).map(([,e])=>e),r=Object.fromEntries(Object.entries(t).filter(([,e])=>n.some(e))),i=null;for(let t=0;t<160&&!(i?.off<.6);t++){let n=db(e,t),a=t=>n.filter(n=>e.hazards[n.type]&&t(e.hazards[n.type])).length,o=(e,t)=>e?Math.max(0,t-a(e)):0,s=Math.abs(a(e=>sb.includes(e.role))-e.want*e.secs)+1.2*o(r.pit,e.pits??3+e.hard*.4)+.4*(o(r.ramp,e.ramps??1.5+e.hard*.3)+o(r.rail,e.rails??1.5+e.hard*.3)+o(r.leap,1+e.hard*.8)+o(r.sway,.5+e.hard*.4));(!i||s<i.off)&&(i={off:s,events:n})}return i.events}(e)})}return s})}var pb=`modulepreload`,mb={},hb={},gb=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},_b=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e){return`/`+e}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return gb(mb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?hb[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:pb,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete hb[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(hb[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},vb={role:`block`,half:.62,depth:.5,clear:1.7,blast:1},yb={role:`block`,moves:`leap`,half:.42,depth:.45,clear:1.7,blast:1},bb={rock:{...vb,debris:`#8d8068`},prop:{...vb,debris:`#c9a24a`},tall:{...vb,half:.55,debris:`#c9a24a`},drift:{...vb,moves:`sway`,depth:.35,clear:.42,debris:`#8d6440`},salmon:{...yb,debris:`#ff9a7a`},puffer:{...yb,debris:`#ffd23a`},flyer:{...yb,debris:`#6fc4ff`},swordfish:{...yb,debris:`#5a7dd8`},piranha:{...yb,debris:`#ff6a4a`},dolphin:{...yb,half:.5,depth:.7,debris:`#8fb4d0`},clown:{...yb,debris:`#ff9a3a`},koi:{...yb,debris:`#ff7a4a`},parrot:{...yb,debris:`#3fc8d0`},bass:{...yb,debris:`#8aa84a`},log:{role:`hop`,half:1.25,depth:.32,clear:.42,blast:1,debris:`#8d6440`},buoys:{role:`hop`,half:1.3,depth:.25,clear:.42,blast:1,debris:`#ff8a2a`},ramp:{role:`ramp`,half:.66,depth:.6,clear:0},rail:{role:`rail`,half:.4,depth:.5,clear:0,secs:1,top:.5},falls:{role:`pit`,half:9,depth:1.5,clear:.12},whirl:{role:`pit`,half:1.3,depth:1.3,clear:.12},wave:{role:`side`,half:.8,depth:.3,clear:0,secs:.45},bank:{role:`side`,half:.8,depth:.3,clear:0,secs:.45},snake:{role:`boss`,half:9,depth:.5,clear:.72,blast:3,debris:`#6fbf5a`},crab:{role:`boss`,icon:`crab`,half:9,depth:.5,clear:.72,blast:3,debris:`#ff7a4a`}},xb={src:`/video/jungle-river.mp4`,poster:`/video/jungle-river.jpg`},Sb=[`rock`,`prop`,`log`,`ramp`,`rail`,`drift`,`falls`,`whirl`,`wave`,`bank`],Cb=[[`First Drop`,`Amazon River`,`Brazil`,[-62,-4],`amazon`,[`piranha`],[.84]],[`Island Hop`,`Pacific Ocean`,`Hawaii`,[-157,21],`pacific`,[`dolphin`,`flyer`,`tall`,`buoys`],null],[`Red Rock Run`,`Grand Canyon`,`USA`,[-112,36],`canyon`,[`salmon`,`tall`],null],[`Pharaoh Flow`,`The Nile`,`Egypt`,[31,26],`nile`,[`puffer`,`piranha`,`tall`],[.82]],[`Mossy Steps`,`Lost Temple`,`Mexico`,[-89,20],`temple`,[`piranha`,`salmon`,`tall`],[.82]],[`Gondola Rush`,`Venice`,`Italy`,[12,45],`venice`,[`flyer`,`puffer`,`tall`,`buoys`],null],[`Iceberg Alley`,`Glacier Bay`,`Alaska`,[-137,59],`glacier`,[`salmon`,`dolphin`,`tall`],[.85]],[`Lava Lane`,`Fire Island`,`Indonesia`,[115,-8],`volcano`,[`swordfish`,`puffer`,`tall`],[.45,.88]],[`Moonlight Dash`,`Glow River`,`New Zealand`,[172,-42],`glow`,[`flyer`,`puffer`,`tall`,`buoys`],[.5,.88],33218],[`Serpent King`,`Storm Sea`,`Edge of the map`,[-28,-46],`storm`,[`swordfish`,`dolphin`,`flyer`,`tall`,`buoys`],[.45,.9]],[`Lantern Bay`,`Ha Long Bay`,`Vietnam`,[107,21],`halong`,[`koi`,`flyer`,`tall`,`buoys`],[.84]],[`Coral Carve`,`Great Barrier Reef`,`Australia`,[146,-18],`reef`,[`clown`,`parrot`,`dolphin`,`tall`],[.84],0,`crab`],[`Golden Hour`,`Zambezi River`,`Zambia`,[26,-17],`zambezi`,[`bass`,`piranha`,`tall`],null],[`Tulip Tide`,`Windmill Canals`,`Netherlands`,[5,52.8],`tulips`,[`bass`,`salmon`,`tall`,`buoys`],null],[`Firefly Bend`,`The Bayou`,`Louisiana`,[-91,30],`bayou`,[`bass`,`piranha`,`tall`],[.45,.86]],[`Monsoon Glide`,`Kerala Backwaters`,`India`,[76,10],`kerala`,[`koi`,`parrot`,`tall`,`buoys`],null],[`Tortoise Turn`,`Galapagos`,`Ecuador`,[-91,-.5],`galapagos`,[`dolphin`,`swordfish`,`parrot`,`tall`],[.45,.87],0,`crab`],[`Crystal Rush`,`Crystal Cave`,`Bahamas`,[-77,24],`cave`,[`puffer`,`flyer`,`tall`],[.5,.88]],[`Over the Falls`,`Niagara Falls`,`Canada`,[-79,43],`niagara`,[`salmon`,`bass`,`tall`,`buoys`],null],[`Lost Kingdom`,`Sunken City`,`Atlantis`,[-33,33],`atlantis`,[`swordfish`,`dolphin`,`flyer`,`clown`,`tall`],[.45,.9],0,`crab`]],wb=[4950,2714,2867,2060,2540,2220,12310,12140,1016,8798],Tb={id:`surf`,name:`Surf`,ready:!0,hazards:bb,words:{clear:`You made it!`,boss:{snake:`Giant snake! Jump!`,crab:`Giant crab! Jump!`}},sound:{freq:700,q:.4},levels:fb(`surf`,bb,Cb.map(([e,t,n,r,i,a,o,s,c=`snake`],l)=>({...s&&{seed:s},...l>9&&{pick:wb[l-10]},name:e,place:t,country:n,pin:r,look:i,cast:[...Sb,...a],video:i===`amazon`?xb:null,boss:o&&{type:c,at:o}}))),load:()=>_b(()=>import(`./world-QPJFKU4P.js`),__vite__mapDeps([0,1,2,3]))},Eb={sky:[`#2f7fdc`,`#7db9f2`],haze:`#c4def6`,lit:`#eff4ff`,shade:`#86abe4`,trees:`#ffffff`,sunAt:[.2,.42],glow:`#fff3d6`,glowing:.55,sun:[`#fff0d6`,3.4,[5,6,3]],fill:[`#cfe2ff`,1.7,[-4,4,6]],clouds:.55,cloud:`#ffffff`,stars:0,aurora:0,fall:.25,stripes:.55,forest:1,props:[`poles`],exposure:1,bank:2.1},e8={alps:{...Eb,peaks:`alps`,forest:.7,props:[`poles`,`chalets`,`gondolas`]},rockies:{...Eb,peaks:`rockies`,sky:[`#1b62bd`,`#79b4ea`],haze:`#d5dfec`,lit:`#fdf6ec`,shade:`#7f9fdb`,sunAt:[-.16,.36],glow:`#ffe9bd`,sun:[`#ffe6bd`,3.6,[-5,5,3]],fill:[`#c5dcff`,1.6,[4,4,6]],clouds:.8,forest:.35,stripes:.85,ground:[`#a4654a`,.45],props:[`poles`,`aspens`,`hoodoos`,`trestle`,`elks`]},japan:{...Eb,peaks:`japan`,sky:[`#7a86cc`,`#f7b9c6`],haze:`#ffe1e0`,lit:`#fff1f1`,shade:`#a6a3dc`,trees:`#ffe3e4`,sunAt:[.17,.13],glow:`#ffe2c4`,glowing:.8,sun:[`#ffd2ba`,3.3,[6,4.4,2]],fill:[`#c9c6ff`,1.9,[-4,4,6]],clouds:.75,cloud:`#ffd3da`,fall:.5,stripes:.35,forest:.3,props:[`torii`,`plums`,`lanterns`,`pagodas`]},norway:{...Eb,peaks:`norway`,sky:[`#33609c`,`#f6bd78`],haze:`#ffdcab`,lit:`#ffedd4`,shade:`#7b8fc6`,trees:`#f3d2ae`,sunAt:[.02,.085],glow:`#ffd58c`,glowing:1,sun:[`#ffc47c`,3.7,[3,3.2,-1]],fill:[`#b4c3f2`,1.9,[-3,4,6]],clouds:.6,cloud:`#ffc793`,fall:.12,stripes:.5,forest:.25,ground:[`#4d4a50`,.5],props:[`poles`,`cabins`,`racks`,`cliffs`]},antarctica:{...Eb,peaks:`antarctica`,art:`snow/glacier-ice`,sky:[`#2f8fd2`,`#a9def2`],haze:`#d7f0f8`,lit:`#e9f6ff`,shade:`#6db3e0`,sunAt:[-.19,.3],glow:`#ffffff`,sun:[`#ffffff`,3.4,[-5,6,3]],fill:[`#bfe6ff`,1.9,[4,4,6]],clouds:.25,fall:.15,stripes:.1,forest:0,bank:1.1,ground:[`#4db4e4`,.75],props:[`seracs`,`icebergs`,`arches`,`penguins`,`station`]},lapland:{...Eb,peaks:`lapland`,sky:[`#04102a`,`#0f3c5e`],haze:`#28607e`,lit:`#92cbe0`,shade:`#285a8c`,trees:`#6ea6bd`,sunAt:[-.17,.4],glow:`#dfe9ff`,glowing:.28,moon:1,sun:[`#b7dcff`,2.3,[-4,6,3]],fill:[`#7fb4e8`,1.5,[4,4,6]],clouds:.1,cloud:`#4a86ad`,stars:1,aurora:1.15,fall:.35,stripes:.3,forest:.9,exposure:1.05,lamps:1,props:[`lamps`,`igloos`,`bulbs`,`deer`]},iceland:{...Eb,peaks:`iceland`,sky:[`#241a3a`,`#a3483a`],haze:`#b8604a`,lit:`#e9c2b8`,shade:`#6d5480`,trees:`#b08a90`,sunAt:[.09,.36],glow:`#ff7a2e`,glowing:.15,sun:[`#ffa071`,3,[4,5,1]],fill:[`#8f7fd0`,1.7,[-4,4,6]],clouds:1,cloud:`#6a3a44`,fall:.3,stripes:.15,forest:0,ground:[`#211c22`,1],ember:1,props:[`basalt`,`vents`,`turf`]},patagonia:{...Eb,peaks:`patagonia`,sky:[`#4a7cc8`,`#ffd58e`],haze:`#ffe7bd`,lit:`#fff3dc`,shade:`#87a4d6`,trees:`#ffe0b5`,sunAt:[-.2,.16],glow:`#ffe09a`,glowing:.95,sun:[`#ffcf83`,3.8,[-6,3.8,2]],fill:[`#bcd0ff`,1.8,[4,4,6]],clouds:.45,cloud:`#ffe0b0`,fall:.1,wind:.5,stripes:.65,forest:0,ground:[`#b39a78`,.7],bank:1.6,props:[`poles`,`lengas`,`slabs`,`herd`,`floes`]},newyork:{...Eb,peaks:`newyork`,sky:[`#1a2040`,`#5a4d72`],haze:`#8a7690`,lit:`#c3c2e4`,shade:`#5b5c96`,trees:`#a7a5c8`,sunAt:[.3,.6],glow:`#ffc98a`,glowing:.1,sun:[`#cfcaff`,2.1,[3,7,4]],fill:[`#ffc99a`,1.3,[-4,3,6]],clouds:1,cloud:`#8d7690`,fall:1,wind:.7,stripes:0,forest:0,exposure:1.05,lamps:1,bank:.55,ground:[`#2c2d3a`,.55],street:1,props:[`blocks`,`streetlamps`,`cabs`,`overpass`]},himalaya:{...Eb,peaks:`himalaya`,sky:[`#1a1650`,`#8a5cae`],haze:`#a887c4`,lit:`#d9cff6`,shade:`#5f55ae`,trees:`#a9a0dc`,sunAt:[.17,.2],glow:`#ffc7dc`,glowing:.5,sun:[`#ffd0e2`,2.8,[5,5,2]],fill:[`#8f8af2`,1.8,[-4,4,6]],clouds:.75,cloud:`#c79ccf`,stars:.6,fall:.9,wind:.8,stripes:.2,forest:0,ground:[`#4a4560`,.55],props:[`stupas`,`prayers`,`cairns`,`yaks`]},yellowstone:{...Eb,peaks:`yellowstone`,sky:[`#4b93d6`,`#f7dcae`],haze:`#f3e4cd`,lit:`#fff6e6`,shade:`#93add8`,trees:`#fff0da`,sunAt:[-.15,.2],glow:`#ffe7ae`,glowing:.9,sun:[`#ffdfa8`,3.5,[-5,4.4,2]],fill:[`#c8dcff`,1.8,[4,4,6]],clouds:.7,cloud:`#ffeccf`,fall:.12,stripes:.6,forest:.45,ground:[`#c2783a`,.6],bank:1.5,props:[`poles`,`geysers`,`hotpools`,`snags`,`bisons`,`loggate`]},highlands:{...Eb,peaks:`highlands`,sky:[`#5d7390`,`#c9cfc4`],haze:`#c6ceca`,lit:`#eef0e8`,shade:`#8395ab`,trees:`#d2dacf`,sunAt:[.16,.26],glow:`#fff2c4`,glowing:.65,sun:[`#fff0c8`,3.1,[5,4.6,1]],fill:[`#c4d2e0`,1.9,[-4,4,6]],clouds:1,cloud:`#e6e6da`,fall:.3,wind:.6,stripes:.4,forest:0,ground:[`#77693e`,.95],bank:1.8,props:[`menhirs`,`crofts`,`heather`,`coos`,`viaduct`]},icecave:{...Eb,peaks:`antarctica`,sky:[`#062a5a`,`#1c86b4`],haze:`#2b8fbc`,lit:`#b9ecfa`,shade:`#2a6cab`,trees:`#8fd6ee`,sunAt:[.02,.16],glow:`#d8fbff`,glowing:.5,sun:[`#c8f4ff`,2.8,[2,6,3]],fill:[`#7fc4ff`,2.1,[-3,3,6]],clouds:0,fall:.1,stripes:.1,forest:0,exposure:1.1,lamps:1,bank:.7,ground:[`#1f8fcc`,.9],props:[`vault`,`gems`,`pillars`,`lamps`]},bavaria:{...Eb,peaks:`bavaria`,sky:[`#2c4486`,`#e79aa6`],haze:`#f3bcae`,lit:`#ffe6e0`,shade:`#8a90cc`,trees:`#eec6c8`,sunAt:[-.2,.12],glow:`#ffc890`,glowing:.85,sun:[`#ffc79a`,3.1,[-5,3.8,3]],fill:[`#b9bcff`,1.8,[4,4,6]],clouds:.6,cloud:`#ffc0b4`,stars:.25,fall:.6,stripes:.2,forest:.12,bank:.8,lamps:1,ground:[`#7a6a70`,.35],props:[`timbered`,`stalls`,`littrees`,`towngate`,`lamps`]},mongolia:{...Eb,peaks:`mongolia`,sky:[`#1555b8`,`#8cc6ee`],haze:`#efe0bd`,lit:`#fff7e4`,shade:`#93abd4`,trees:`#ffe6c0`,sunAt:[.2,.3],glow:`#fff0c0`,glowing:.75,sun:[`#ffe2a8`,3.8,[6,4.6,2]],fill:[`#c4dcff`,1.7,[-4,4,6]],clouds:.35,fall:.06,wind:.8,stripes:.05,forest:0,ground:[`#c79a4a`,1],bank:1,props:[`gers`,`ovoos`,`camels`,`horses`,`banners`]},transylvania:{...Eb,peaks:`transylvania`,sky:[`#120e30`,`#45307a`],haze:`#5d4690`,lit:`#b7b4ec`,shade:`#46418c`,trees:`#7f7cc0`,sunAt:[-.17,.33],glow:`#efe6ff`,glowing:.35,moon:1,sun:[`#cfc8ff`,2.5,[-4,6,3]],fill:[`#a08af0`,1.6,[4,4,6]],clouds:.65,cloud:`#5c4a92`,stars:.8,fall:.2,stripes:.6,forest:.12,exposure:1.08,lamps:1,ground:[`#2c2740`,.7],bank:1.6,props:[`crooked`,`pumpkins`,`gothic`,`spooks`,`bats`,`lamps`]},quebec:{...Eb,peaks:`quebec`,sky:[`#29479a`,`#ff9f78`],haze:`#ffb898`,lit:`#ffe4d6`,shade:`#8088c8`,trees:`#f0b8a4`,sunAt:[.19,.1],glow:`#ffc07a`,glowing:1,sun:[`#ffb988`,3.4,[5,3.6,2]],fill:[`#b4b8ff`,1.9,[-4,4,6]],clouds:.8,cloud:`#ff9c88`,fall:.3,stripes:.35,forest:.1,bank:1.1,ground:[`#a4502f`,.55],props:[`maples`,`townhouses`,`sugarshacks`,`icepalace`,`poles`]},kilimanjaro:{...Eb,peaks:`kilimanjaro`,sky:[`#3f5fb0`,`#ff9a4e`],haze:`#ffbe7e`,lit:`#fff0d8`,shade:`#a08fc0`,trees:`#e8b890`,sunAt:[-.21,.1],glow:`#ffb24a`,glowing:1,sun:[`#ffbe78`,3.9,[-6,3.6,2]],fill:[`#c4b8f0`,1.8,[4,4,6]],clouds:.55,cloud:`#ffb884`,fall:.05,stripes:.15,forest:0,ground:[`#a35c30`,1.1],bank:1.3,props:[`groundsels`,`lobelias`,`camps`,`elephants`]},harbin:{...Eb,peaks:`harbin`,sky:[`#070a24`,`#2a1f5c`],haze:`#43327e`,lit:`#b9b4ea`,shade:`#4a4496`,trees:`#8a86cc`,sunAt:[.18,.4],glow:`#e6e2ff`,glowing:.28,moon:1,sun:[`#ccd4ff`,2.3,[4,6,3]],fill:[`#ff9ad4`,1.5,[-4,3,6]],clouds:.2,cloud:`#5a4290`,stars:.9,fall:.35,stripes:0,forest:0,exposure:1.1,bank:.5,ground:[`#4a56b8`,.7],props:[`icetowers`,`redlanterns`,`icelamps`,`icegate`]},northpole:{...Eb,peaks:`northpole`,sky:[`#1a1250`,`#8a4aa8`],haze:`#c07ac0`,lit:`#ecd8fa`,shade:`#7a68c0`,trees:`#c0a4e0`,sunAt:[-.16,.42],glow:`#fff0ff`,glowing:.3,moon:1,sun:[`#ffd8f4`,2.8,[-4,6,3]],fill:[`#9aa4ff`,1.8,[4,4,6]],clouds:.1,cloud:`#c080c0`,stars:1,aurora:1.1,auroraTint:1,fall:.6,stripes:.05,forest:0,exposure:1.05,bank:.9,ground:[`#8ad0f4`,.5],props:[`candypoles`,`toyhouses`,`presents`,`polarbears`,`wishtrees`,`candygate`]}},t8=(e,t,n,r,i)=>({role:`block`,half:e,depth:t,clear:n,blast:1,debris:r,...i}),n8=(e,t,n,r,i)=>({role:`hop`,half:e,depth:t,clear:n,blast:1,debris:r,...i}),r8=(e,t,n)=>t8(e,.55,1.4,t,{moves:`sway`,...n}),i8=(e,t)=>t8(e,.4,1.7,t,{moves:`leap`}),a8=e=>({role:`pit`,half:9,depth:1,clear:.12,debris:e}),o8=e=>({role:`side`,half:.8,depth:.3,clear:0,secs:.45,debris:e}),s8=e=>({role:`rail`,half:.4,depth:.5,clear:0,secs:1,top:e}),c8={role:`boss`,half:9,depth:.5,clear:.62,blast:3},l8={pine:t8(.6,.4,2.4,`#e9f3ff`),snowman:t8(.55,.45,1.7,`#ffffff`),boulder:t8(.66,.5,1.5,`#8b8f99`,{blast:2}),redrock:t8(.66,.5,1.5,`#a85f44`,{blast:2}),lavarock:t8(.66,.5,1.5,`#3a3036`,{blast:2}),spire:t8(.6,.45,2.2,`#9fe0ff`,{blast:2}),toro:t8(.5,.45,1.9,`#9a9a98`,{blast:2}),crates:t8(.6,.5,1.6,`#b0763f`),gifts:t8(.6,.5,1.5,`#ff5348`),vent:t8(.55,.5,3,`#e8e4ee`,{blast:0}),cairn:t8(.55,.45,1.7,`#8b87a0`,{blast:2}),taxi:t8(.66,1.2,1.4,`#ffc21a`,{blast:2}),cart:t8(.62,.5,2.1,`#e3262e`),hydrant:t8(.4,.35,1,`#e3262e`),log:n8(1.25,.32,.42,`#7a5638`),fence:n8(1.35,.2,.55,`#a4744a`),bamboo:n8(1.3,.25,.5,`#9db34f`),rowboat:n8(1.3,.45,.5,`#d8402f`),seal:n8(1.1,.4,.5,`#8f98a8`),sled:n8(1.2,.4,.5,`#c23a2c`),barrier:n8(1.3,.25,.55,`#ff8a1f`),ropes:n8(1.35,.2,.5,`#ff9f1a`),crevasse:a8(`#bfe8ff`),icehole:a8(`#bfe8ff`),lava:a8(`#ff7a2e`),brook:a8(`#9fd8ff`),koi:a8(`#9fd8ff`),inlet:a8(`#9fd8ff`),canyon:a8(`#c9704a`),gorge:a8(`#a08a78`),trench:a8(`#8b8494`),snowbank:o8(`#ffffff`),woodbank:o8(`#c89058`),redbank:o8(`#f3e6da`),icebank:o8(`#d3f2ff`),redlacquer:o8(`#ffffff`),ashbank:o8(`#d9bcb8`),plowbank:o8(`#dfe0f4`),cheese:r8(.62,`#ffd24a`),snowball:r8(.66,`#ffffff`),daruma:r8(.6,`#e3262e`),barrel:r8(.55,`#a8703c`),slider:r8(.45,`#1d2536`,{clear:1}),bauble:r8(.6,`#d8283c`),apple:r8(.62,`#e02a2a`),geyserpot:t8(.55,.5,3,`#f0d0a0`,{blast:0}),menhir:t8(.55,.45,1.9,`#8b8f88`,{blast:2}),phonebox:t8(.52,.5,2.1,`#d32a26`),gem:t8(.6,.5,1.7,`#c79aff`,{blast:2}),nutcracker:t8(.5,.45,2,`#d8283c`),gingerhouse:t8(.62,.5,1.6,`#c27a3e`),ovoo:t8(.62,.5,1.7,`#8b8580`,{blast:2}),chest:t8(.64,.45,1.2,`#ffc93d`),pumpkins:t8(.64,.5,1.4,`#ff8a1c`),gargoyle:t8(.55,.5,1.7,`#8a86b0`,{blast:2}),syrup:t8(.64,.45,1.6,`#d9862a`),lobelia:t8(.5,.45,1.8,`#8fa6c8`),tent:t8(.68,.6,1.3,`#ff7a1c`),icelion:t8(.55,.5,1.7,`#bdeeff`,{blast:2}),icelamp:t8(.52,.45,1.9,`#ff9ad0`),candycane:t8(.5,.4,1.8,`#ff5a6a`),stonewall:n8(1.35,.3,.52,`#9a968a`),icewall:n8(1.35,.28,.46,`#cfeeff`),bench:n8(1.25,.35,.48,`#3f8a5a`),rugs:n8(1.25,.4,.54,`#c42f3a`),ironfence:n8(1.4,.22,.56,`#3a364c`),canoe:n8(1.35,.4,.52,`#d8281f`),packs:n8(1.3,.35,.55,`#ff7a1c`),toytrain:n8(1.35,.35,.58,`#ffc93d`),hotspring:a8(`#8fe8f0`),loch:a8(`#9fc8d0`),chasm:a8(`#c8a8ff`),gully:a8(`#d9ab5a`),moat:a8(`#8fe08a`),river:a8(`#9fd8ff`),ashpit:a8(`#8a5a44`),neontrench:a8(`#ff9ad8`),logbank:o8(`#b98350`),stonebank:o8(`#d9d6c8`),crystalbank:o8(`#c8a8ff`),gingerbank:o8(`#c98242`),feltbank:o8(`#f4ead4`),cryptbank:o8(`#a7a0dc`),maplebank:o8(`#d9965a`),savannabank:o8(`#e6b478`),neonbank:o8(`#ff9ad0`),candybank:o8(`#ffffff`),haybale:r8(.62,`#e0bc58`),geode:r8(.6,`#bfeaff`),pretzel:r8(.6,`#b8641f`),drum:r8(.6,`#d6322b`),jack:r8(.62,`#ff8a1c`),melon:r8(.58,`#ff3f4a`),lanternball:r8(.58,`#ff4a2a`),peppermint:r8(.6,`#ff8a9a`),wolf:i8(.44,`#8d94a2`),stag:i8(.46,`#a2562c`),bat:i8(.42,`#4a3d66`),dachshund:i8(.4,`#8a4a26`),horse:i8(.48,`#8c5430`),eagle:i8(.44,`#6a4428`),blackcat:i8(.38,`#25222f`),beaver:i8(.38,`#7a4a2a`),colobus:i8(.38,`#ffffff`),zebra:i8(.46,`#f6f4ee`),tiger:i8(.42,`#f08a24`),polarbear:i8(.46,`#ffffff`),goat:i8(.45,`#8a6a4c`),hare:i8(.38,`#ffffff`),fox:i8(.42,`#e8752a`),whitefox:i8(.42,`#ffffff`),monkey:i8(.38,`#b59c80`),penguin:i8(.4,`#1d2536`),reindeer:i8(.48,`#7d6350`),sheep:i8(.42,`#f1ead9`),guanaco:i8(.45,`#c98a4e`),squirrel:i8(.34,`#8d8f98`),leopard:i8(.45,`#d9dce2`),rail:s8(.575),trunk:s8(.52),icebeam:s8(.5),kicker:{half:.85,depth:.9,clear:0,role:`ramp`,blast:0,debris:`#ffffff`},bear:{...c8,icon:`bear`,debris:`#8a5a38`},whale:{...c8,icon:`whale`,debris:`#2d4a6e`},troll:{...c8,icon:`troll`,debris:`#4a3a40`},yeti:{...c8,icon:`yeti`,debris:`#ffffff`},lochmonster:{...c8,icon:`loch`,debris:`#3f8a7a`},mammoth:{...c8,icon:`mammoth`,debris:`#a8683a`},moose:{...c8,icon:`moose`,debris:`#7a4a2a`},dragon:{...c8,icon:`dragon`,debris:`#bfeaff`}},u8=({sky:[e,t],haze:n,shade:r})=>`linear-gradient(${e}, ${t} 30%, ${n} 40%, ${r})`,d8={id:`snow`,name:`Snow`,ready:!0,levels:fb(`snow`,l8,[{name:`Chalet Run`,place:`The Alps`,country:`Switzerland`,pin:[7.7,46],look:`alps`,cast:[`kicker`,`woodbank`,`brook`,`trunk`,`rail`,`pine`,`snowman`,`log`,`fence`,`cheese`,`goat`],seed:40},{name:`Aspen Glade`,place:`Rocky Mountains`,country:`USA`,pin:[-105.7,40.3],look:`rockies`,cast:[`kicker`,`redbank`,`canyon`,`trunk`,`redrock`,`pine`,`log`,`snowball`,`hare`,`fox`],boss:{type:`bear`},seed:48},{name:`Torii Trail`,place:`Mount Fuji`,country:`Japan`,pin:[138.7,35.4],look:`japan`,cast:[`kicker`,`redlacquer`,`koi`,`rail`,`trunk`,`toro`,`snowman`,`bamboo`,`daruma`,`monkey`,`fox`],seed:23},{name:`Fjord Drop`,place:`The Fjords`,country:`Norway`,pin:[7.1,62.1],look:`norway`,cast:[`kicker`,`woodbank`,`inlet`,`trunk`,`rail`,`crates`,`boulder`,`rowboat`,`fence`,`barrel`,`whitefox`,`hare`],seed:19},{name:`Penguin Pass`,place:`Iceberg Coast`,country:`Antarctica`,pin:[-62,-64.8],look:`antarctica`,cast:[`kicker`,`icebank`,`icehole`,`icebeam`,`spire`,`snowman`,`seal`,`crevasse`,`slider`,`penguin`],boss:{type:`whale`},seed:29},{name:`Northern Lights`,place:`Lapland`,country:`Finland`,pin:[25.7,66.5],look:`lapland`,cast:[`kicker`,`snowbank`,`icehole`,`brook`,`trunk`,`icebeam`,`gifts`,`pine`,`snowman`,`sled`,`log`,`bauble`,`reindeer`,`whitefox`],seed:28},{name:`Lava Line`,place:`Fire Mountain`,country:`Iceland`,pin:[-19.6,63.6],look:`iceland`,cast:[`kicker`,`ashbank`,`rail`,`lavarock`,`vent`,`lava`,`fence`,`snowball`,`sheep`,`whitefox`],boss:{type:`troll`},seed:10},{name:`Granite Towers`,place:`Patagonia`,country:`Argentina`,pin:[-73,-49.3],look:`patagonia`,cast:[`kicker`,`snowbank`,`gorge`,`trunk`,`icebeam`,`boulder`,`spire`,`log`,`crevasse`,`snowball`,`guanaco`,`hare`],seed:8},{name:`Blizzard Avenue`,place:`New York`,country:`USA`,pin:[-73.9,40.8],look:`newyork`,cast:[`kicker`,`plowbank`,`trench`,`rail`,`taxi`,`cart`,`hydrant`,`snowman`,`barrier`,`apple`,`squirrel`],seed:40},{name:`Yeti Peak`,place:`The Himalayas`,country:`Nepal`,pin:[86.9,28],look:`himalaya`,cast:[`kicker`,`icebank`,`icebeam`,`rail`,`cairn`,`boulder`,`spire`,`ropes`,`crevasse`,`snowball`,`leopard`,`goat`],boss:{type:`yeti`,at:[.82]},seed:488},{name:`Geyser Gallop`,place:`Yellowstone`,country:`USA`,pin:[-110.6,44.6],look:`yellowstone`,cast:[`kicker`,`logbank`,`hotspring`,`trunk`,`rail`,`geyserpot`,`boulder`,`pine`,`log`,`snowball`,`wolf`,`hare`],pick:6685},{name:`Monster Glen`,place:`The Highlands`,country:`Scotland`,pin:[-4.6,57.2],look:`highlands`,cast:[`kicker`,`stonebank`,`loch`,`trunk`,`rail`,`menhir`,`phonebox`,`stonewall`,`haybale`,`sheep`,`stag`],boss:{type:`lochmonster`},pick:6867},{name:`Crystal Tunnel`,place:`The Ice Cave`,country:`Austria`,pin:[13.2,47.5],look:`icecave`,cast:[`kicker`,`crystalbank`,`chasm`,`icebeam`,`rail`,`gem`,`spire`,`icewall`,`geode`,`bat`,`whitefox`],pick:3025},{name:`Gingerbread Lane`,place:`Bavaria`,country:`Germany`,pin:[11.4,48.6],look:`bavaria`,cast:[`kicker`,`gingerbank`,`brook`,`rail`,`trunk`,`nutcracker`,`gingerhouse`,`gifts`,`bench`,`pretzel`,`dachshund`,`squirrel`],pick:1050},{name:`Mammoth Steppe`,place:`The Steppe`,country:`Mongolia`,pin:[103.8,46.9],look:`mongolia`,cast:[`kicker`,`feltbank`,`gully`,`trunk`,`rail`,`ovoo`,`chest`,`rugs`,`drum`,`horse`,`eagle`],boss:{type:`mammoth`},pick:8633},{name:`Pumpkin Hollow`,place:`Transylvania`,country:`Romania`,pin:[25.4,45.5],look:`transylvania`,cast:[`kicker`,`cryptbank`,`moat`,`rail`,`trunk`,`pumpkins`,`gargoyle`,`ironfence`,`jack`,`bat`,`blackcat`,`wolf`],pick:15195},{name:`Maple Dash`,place:`Quebec City`,country:`Canada`,pin:[-71.2,46.8],look:`quebec`,cast:[`kicker`,`maplebank`,`river`,`trunk`,`rail`,`syrup`,`snowman`,`crates`,`canoe`,`log`,`barrel`,`beaver`,`squirrel`],boss:{type:`moose`},pick:4469},{name:`Sunrise Summit`,place:`Kilimanjaro`,country:`Tanzania`,pin:[37.4,-3.1],look:`kilimanjaro`,cast:[`kicker`,`savannabank`,`ashpit`,`rail`,`trunk`,`lobelia`,`tent`,`lavarock`,`packs`,`melon`,`colobus`,`zebra`],pick:19982},{name:`Lantern City`,place:`Harbin`,country:`China`,pin:[126.6,45.8],look:`harbin`,cast:[`kicker`,`neonbank`,`neontrench`,`icebeam`,`rail`,`icelion`,`icelamp`,`icewall`,`lanternball`,`tiger`,`hare`],pick:1016},{name:`Top of the World`,place:`The North Pole`,country:`Arctic Ocean`,pin:[0,84],look:`northpole`,cast:[`kicker`,`candybank`,`icehole`,`icebeam`,`rail`,`candycane`,`nutcracker`,`gifts`,`toytrain`,`sled`,`peppermint`,`polarbear`,`reindeer`],boss:{type:`dragon`},pick:4479}].map(e=>({...e,backdrop:u8(e8[e.look])}))),hazards:l8,words:{go:`Drop in!`,clear:`Run cleared!`,boss:{bear:`Big bear! Jump the snow wave!`,whale:`Whale! Jump the wave!`,troll:`Lava troll! Jump the wave!`,yeti:`Yeti! Jump the snow wave!`,lochmonster:`Loch monster! Jump the wave!`,mammoth:`Mammoth! Jump the snow wave!`,moose:`Big moose! Jump the snow wave!`,dragon:`Ice dragon! Jump the wave!`}},sound:{freq:1500,q:.35},dress:e=>({...e,colours:{...e.colours,sleeve:e.colours.sleeve??e.colours.top,leg:e.colours.leg??e.colours.shorts}}),load:()=>_b(()=>import(`./world-iWx7hz_N.js`),__vite__mapDeps([4,2,3]))},f8={coast:{top:`#1f78d4`,low:`#7cc4f0`,haze:`#dfeaf0`,sun:[`#fff0cf`,4.2,[4,8,-4.5]],fill:[`#e6f2ff`,1.7],cloud:.3,near:46,exposure:1},indoor:{top:`#5aa4e6`,low:`#bfe0f4`,haze:`#f4ead8`,sun:[`#fff3d8`,3,[1.6,9,-3.5]],fill:[`#fff4e4`,2],cloud:.5,near:40,night:.62,exposure:.98},pinksea:{top:`#4a4aa0`,low:`#f58a86`,haze:`#ffb48c`,sun:[`#ff9a5a`,3.7,[2.6,4.2,-8]],fill:[`#ffd6d0`,1.6],cloud:.75,near:40,night:.4,exposure:1.05},gale:{top:`#4a5668`,low:`#8fa0ac`,haze:`#aab6bb`,sun:[`#f0f0e6`,2.6,[4,8,-5]],fill:[`#dbe6f2`,1.9],cloud:1.15,near:28,wet:.8,night:.35,exposure:1.08},morning:{top:`#2f7fd0`,low:`#8cc4ec`,haze:`#f0dcc0`,sun:[`#ffd9a0`,4,[2.6,6.5,-6]],fill:[`#dcecff`,1.7],cloud:.35,near:34,exposure:1.04},noon:{top:`#1f6fd0`,low:`#79bdf0`,haze:`#d5e6ee`,sun:[`#fff0d2`,4.3,[-3,9,-5]],fill:[`#e6f2ff`,1.7],cloud:.6,near:40,exposure:1},desert:{top:`#2a78c8`,low:`#8fc3e6`,haze:`#efd2ae`,sun:[`#ffe2b0`,4.1,[5,8,-5]],fill:[`#ffe9d4`,1.6],cloud:.25,near:36,exposure:1},golden:{top:`#4a7fc0`,low:`#f3c78a`,haze:`#ffcf93`,sun:[`#ffb866`,4,[-6,4.6,-7]],fill:[`#ffe2cc`,1.6],cloud:.55,near:30,exposure:1.04},jungle:{top:`#3d8fc4`,low:`#a8d6d8`,haze:`#d3dfc6`,sun:[`#ffe9b4`,3.7,[5,7.5,-6]],fill:[`#e4f4e2`,1.7],cloud:.5,near:28,exposure:1.06},sunset:{top:`#3b3f8c`,low:`#f2875a`,haze:`#ff9d62`,sun:[`#ff8f4a`,3.8,[1.9,3.6,-8]],fill:[`#ffd0c4`,1.5],cloud:.7,near:28,night:.35,exposure:1.06},mist:{top:`#6f9a9c`,low:`#b7cdbd`,haze:`#c3d2ba`,sun:[`#f6efc8`,2.6,[-4,8,-5]],fill:[`#dff0e6`,1.8],cloud:.85,near:14,wet:.7,night:.2,exposure:1.06},storm:{top:`#3a3f58`,low:`#8d7a86`,haze:`#b98f7c`,sun:[`#ffc9a0`,2.5,[5,6,-6]],fill:[`#d6dcf2`,1.8],cloud:1.15,near:22,wet:.8,night:.45,exposure:1.08},dusk:{top:`#121a4a`,low:`#5560a8`,haze:`#8d8fcb`,sun:[`#d6ccff`,3,[-5,6.5,-7]],fill:[`#d6dcff`,2],cloud:.6,near:26,night:.8,wet:.35,stars:.4,exposure:1.1},night:{top:`#060b26`,low:`#16245a`,haze:`#2a3a78`,sun:[`#a9b8ff`,3.2,[5,8,-6]],fill:[`#d2d8ff`,2.7],cloud:.35,near:26,night:1,wet:.9,stars:1,exposure:1.3},rosy:{top:`#5a7ac8`,low:`#f6b0a8`,haze:`#ffd0b4`,sun:[`#ffc08a`,3.9,[-5,5,-7]],fill:[`#ffe4e0`,1.7],cloud:.35,near:40,exposure:1.02},amber:{top:`#2f7ac0`,low:`#a8cce0`,haze:`#f0c090`,sun:[`#ffd9a0`,4,[2.4,9,-4.5]],fill:[`#ffe6cc`,1.9],cloud:.25,near:34,night:.3,exposure:1.02},grove:{top:`#6ab4d8`,low:`#d4ecd8`,haze:`#dcebc0`,sun:[`#fff2b8`,3.6,[-3.4,8,-6]],fill:[`#f2f8e8`,1.7],cloud:.4,near:24,exposure:1.04},tropic:{top:`#1a78d8`,low:`#86d0f0`,haze:`#d8ecee`,sun:[`#ffedc8`,4.2,[6,7.5,-4]],fill:[`#eaf6ff`,1.7],cloud:.7,near:44,exposure:1},gallery:{top:`#8ab8e0`,low:`#d8e8f4`,haze:`#f2e6d0`,sun:[`#fff0d0`,3,[5,8,-3.5]],fill:[`#fff6ea`,2],cloud:.4,near:44,night:.5,exposure:.96},autumn:{top:`#3f7ac0`,low:`#c8d4e0`,haze:`#f0d8b8`,sun:[`#ffcf90`,4.1,[-6,6,-6]],fill:[`#fff0e0`,1.6],cloud:.5,near:40,exposure:1.02},candy:{top:`#ff9ac8`,low:`#ffd8ec`,haze:`#ffe4d4`,sun:[`#fff0dc`,3,[-2,9,-3.5]],fill:[`#fff0f4`,2],cloud:.4,near:44,night:.5,exposure:.96},station:{top:`#4a5a58`,low:`#8a9a94`,haze:`#d8d2bc`,sun:[`#fff4dc`,2.7,[1.2,9,-3]],fill:[`#fff6e4`,2.1],cloud:0,near:42,night:.75,wet:.25,exposure:.98},aglow:{top:`#0c0a34`,low:`#3a1f6a`,haze:`#4a3a8a`,sun:[`#c8b0ff`,3,[-5,8,-6]],fill:[`#d8c8ff`,2.5],cloud:.4,near:26,night:1,wet:.5,stars:.8,exposure:1.25},launch:{top:`#233a7a`,low:`#f0986a`,haze:`#ffc496`,sun:[`#ffb07a`,3.9,[4.6,5,-7.5]],fill:[`#ffe0d4`,1.8],cloud:.55,near:44,night:.4,exposure:1.05}},p8={barrier:{role:`hop`,half:1.25,depth:.3,clear:.42,blast:1,debris:`#ff7a3a`},crate:{role:`block`,half:.62,depth:.5,clear:1.7,blast:1,debris:`#c08c50`},tall:{role:`block`,half:.58,depth:.5,clear:1.7,blast:1,debris:`#e8a03c`},roller:{role:`block`,half:.58,depth:.5,clear:1.7,blast:1,moves:`sway`,from:3,debris:`#e8e2d4`},ball:{role:`block`,half:.45,depth:.4,clear:1.7,blast:1,moves:`leap`,from:3,debris:`#f0a22c`},critter:{role:`block`,half:.48,depth:.4,clear:1.7,blast:0,moves:`leap`,from:4},ramp:{role:`ramp`,half:.75,depth:.8,clear:0,from:2,blast:0},big:{role:`block`,half:.88,depth:1.5,clear:1.7,from:3,blast:2,debris:`#f5b41c`},rail:{role:`rail`,half:.4,depth:.5,clear:0,secs:.8,top:.5},ledge:{role:`rail`,half:.45,depth:.5,clear:0,secs:.6,top:.42},pit:{role:`pit`,half:9,depth:1.15,clear:.12},hole:{role:`pit`,half:1.3,depth:1,clear:.12},side:{role:`side`,half:.8,depth:.3,clear:0,secs:.45},sweep:{role:`side`,half:.8,depth:.3,clear:0,secs:.65},gap:{role:`boss`,icon:`gap`,half:9,depth:1.8,clear:.3,blast:0},scorpion:{role:`boss`,icon:`scorpion`,half:9,depth:.5,clear:.72,blast:3,debris:`#e07a2a`},octopus:{role:`boss`,icon:`octopus`,half:9,depth:.5,clear:.72,blast:3,debris:`#e0603a`},robot:{role:`boss`,icon:`robot`,half:9,depth:.45,clear:.66,blast:3,debris:`#19c4e8`},dino:{role:`boss`,icon:`dino`,half:9,depth:.5,clear:.72,blast:3,debris:`#5fa84a`},dragon:{role:`boss`,icon:`longdragon`,half:9,depth:.5,clear:.72,blast:3,debris:`#d8322a`},cobra:{role:`boss`,half:9,depth:.5,clear:.72,blast:3,debris:`#2f8f6a`}},m8=[`barrier`,`crate`,`tall`,`ramp`,`rail`,`ledge`,`pit`,`hole`,`side`,`sweep`],h8=[...m8,`critter`,`ball`,`roller`,`big`],g8=[{name:`Sunny Bowls`,place:`Santa Barbara`,country:`USA`,pin:[-119.7,34.4],world:`park`,look:`coast`,build:{seed:2},cast:[...m8,`roller`],seed:26808},{name:`Mall Dash`,place:`Dubai`,country:`UAE`,pin:[55.3,25.2],world:`mall`,look:`indoor`,build:{seed:4},cast:[...m8,`roller`,`big`],seed:157970,boss:{type:`robot`}},{name:`Palm Boulevard`,place:`Los Angeles`,country:`USA`,pin:[-118.2,34.1],world:`city`,look:`noon`,build:{tall:.4,seed:8},cast:[...m8,`ball`,`big`],seed:16254,boss:{type:`gap`}},{name:`Red Rock Run`,place:`Petra`,country:`Jordan`,pin:[35.4,30.3],world:`canyon`,look:`golden`,build:{seed:9,height:20,tone:`#c07040`},cast:[...m8,`critter`,`roller`],seed:69727,boss:{type:`scorpion`}},{name:`Pier Party`,place:`Brighton`,country:`UK`,pin:[-.1,50.8],world:`pier`,look:`pinksea`,build:{seed:6},cast:[...m8,`ball`,`critter`,`roller`,`big`],seed:28878,boss:{type:`octopus`}},{name:`Temple Trail`,place:`Angkor`,country:`Cambodia`,pin:[103.9,13.4],world:`temple`,look:`mist`,build:{seed:15,leaf:`#d8ecdc`},cast:[...m8,`critter`,`roller`,`big`],seed:27605,boss:{type:`gap`}},{name:`Crane Alley`,place:`Rotterdam`,country:`Netherlands`,pin:[4.5,51.9],world:`harbor`,look:`gale`,build:{seed:3},cast:[...m8,`critter`,`roller`,`big`],seed:13094,boss:{type:`gap`,at:[.42,.84]}},{name:`Slide City`,place:`Gold Coast`,country:`Australia`,pin:[153.4,-28],world:`splash`,look:`noon`,build:{seed:5},cast:[...m8,`ball`,`roller`,`big`],seed:14532,boss:{type:`octopus`,at:[.45,.85]}},{name:`Rooftop Rush`,place:`Chicago`,country:`USA`,pin:[-87.6,41.9],world:`roofs`,look:`dusk`,build:{seed:8},cast:[...m8,`critter`,`ball`,`big`],seed:32050,boss:{type:`gap`,at:[.42,.84]}},{name:`Neon Night`,place:`Tokyo`,country:`Japan`,pin:[139.7,35.7],world:`city`,skin:`night`,look:`night`,build:{tall:1,seed:30,neon:!0,flags:!1,bridge:!1,blossom:!0},cast:[...m8,`critter`,`ball`,`roller`,`big`],seed:46976,boss:{type:`robot`,at:[.45,.86]}},{name:`Balloon Valley`,place:`Cappadocia`,country:`Türkiye`,pin:[34.8,38.6],world:`balloons`,look:`rosy`,build:{seed:3},cast:h8,seed:46976,boss:{type:`gap`,at:[.42,.84]}},{name:`Spice Lanes`,place:`Marrakech`,country:`Morocco`,pin:[-8,31.6],world:`souk`,look:`amber`,build:{seed:5},cast:h8,seed:81475,boss:{type:`cobra`,at:[.45,.85]}},{name:`Bamboo Way`,place:`Kyoto`,country:`Japan`,pin:[135.8,35],world:`bamboo`,look:`grove`,build:{seed:4},cast:h8,seed:68360,boss:{type:`gap`,at:[.42,.84]}},{name:`Sea Wall Swing`,place:`Havana`,country:`Cuba`,pin:[-82.4,23.1],world:`havana`,look:`tropic`,build:{seed:6},cast:h8,seed:123310,boss:{type:`octopus`,at:[.45,.85]}},{name:`Dino Hall`,place:`Berlin`,country:`Germany`,pin:[13.4,52.5],world:`museum`,look:`gallery`,build:{seed:7},cast:h8,seed:26965,boss:{type:`dino`,at:[.45,.85]}},{name:`Dragon Wall`,place:`Great Wall`,country:`China`,pin:[116.6,40.4],world:`greatwall`,look:`autumn`,build:{seed:5},cast:h8,seed:107100,boss:{type:`dragon`,at:[.45,.85]}},{name:`Chocolate Works`,place:`Zurich`,country:`Switzerland`,pin:[8.5,47.4],world:`sweets`,look:`candy`,build:{seed:7},cast:h8,seed:12880,boss:{type:`robot`,at:[.45,.85]}},{name:`Platform Rush`,place:`London`,country:`UK`,pin:[-.1,51.5],world:`tube`,look:`station`,build:{seed:4},cast:h8,seed:87994,boss:{type:`gap`,at:[.42,.84]}},{name:`Glow Garden`,place:`Singapore`,country:`Singapore`,pin:[103.9,1.3],world:`supertrees`,look:`aglow`,build:{seed:8},cast:h8,seed:112076,boss:{type:`octopus`,at:[.45,.85]}},{name:`Lift Off`,place:`Cape Canaveral`,country:`USA`,pin:[-80.6,28.4],world:`launchpad`,look:`launch`,build:{seed:9},cast:h8,seed:97047,boss:{type:`gap`,at:[.3,.6,.88]}}],_8=({top:e,low:t,haze:n})=>`linear-gradient(${e}, ${t} 34%, ${n} 46%, #3a3a40 60%, #26262c)`,v8=[Tb,d8,{id:`skate`,name:`Skate`,ready:!0,hazards:p8,words:{go:`Drop in!`,clear:`You nailed it!`,boss:{gap:`Big gap! Jump!`,scorpion:`Giant scorpion! Jump!`,octopus:`Giant octopus! Jump!`,robot:`Sweeper robot! Jump!`,dino:`Giant dinosaur! Jump!`,dragon:`Dragon! Jump!`,cobra:`Giant snake! Jump!`}},sound:{freq:300,q:.5},levels:fb(`skate`,p8,g8.map(e=>({...e,events:[],backdrop:_8(f8[e.look])}))).map(e=>({...e,events:ub({...e,gap:e.gap*(e=>1.06-e*.37%1*.45)(e.seed)})})),load:()=>_b(()=>import(`./world-DwyuJ66H.js`).then(e=>e.t),__vite__mapDeps([5,2,1]))}],y8=e=>v8.find(t=>t.id===e)??Tb,b8={skate:m3,snow:u6,surf:C4},x8={skate:{sky:[`#2f7fd6`,`#8ecbf2`,`#ffe2b8`],floor:`#c9c4bb`,wall:`#8f9aa6`,ramps:[`#ff6a1a`,`#12a5a0`,`#8a4bd8`,`#e8366a`],trim:`#fff6e0`,coping:`#ffc629`,deck:`#5b4a6e`,dust:[.85,.8,.72],sun:[`#fff0d8`,2.3]},snow:{sky:[`#2b62b8`,`#8fc4f2`,`#eaf7ff`],floor:`#e4eef8`,wall:`#cfe3f7`,ramps:[`#b9dcff`,`#9fd0f8`,`#c8e6ff`,`#a8d0f0`],trim:`#1f7fe0`,coping:`#ff5a36`,deck:`#f2f8ff`,dust:[1,1,1],sun:[`#ffffff`,1.9]},surf:{sky:[`#1668b8`,`#5cc4ea`,`#e0fbff`],floor:`#0f8fb0`,wall:`#19b4cc`,ramps:[`#2fd0dc`,`#2fd0dc`,`#2fd0dc`,`#2fd0dc`],trim:`#f4feff`,coping:`#f4feff`,deck:`#0d7598`,dust:[.93,1,1],sun:[`#f6ffff`,2]}},S8=200,C8=[{bright:1},{sky:[`#4a3a8a`,`#ff7a5a`,`#ffd08a`],sun:`#ffb070`,bright:.95},{sky:[`#060a24`,`#142257`,`#3a4a9a`],sun:`#cdd8ff`,bright:.72}];function w8(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new md(r);return i.colorSpace=Sr,i.anisotropy=8,i}var T8=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff;function E8(e,t){let{HX:n,HZ:r,C:i}=e.size,a=[];for(let i=0;i<=S8;i++){let o=i/S8*Math.PI*2,s=Math.cos(o),c=Math.sin(o),l=0,u=n+r;for(let n=0;n<28;n++){let n=(l+u)/2;y(e,s*n,c*n).d>t?l=n:u=n}a.push([s*l,c*l])}return a}function ex(e,t){let n=[],r=[],i=[],a=e[0].length;e.forEach((o,s)=>o.forEach((o,c)=>{if(n.push(...o),r.push(...t(o,c/(a-1),s/(e.length-1))),s<e.length-1&&c<a-1){let e=s*a+c;i.push(e,e+1,e+a,e+1,e+a+1,e+a)}}));let o=new Ec;return o.setAttribute(`position`,new J(n,3)),o.setAttribute(`uv`,new J(r,2)),o.setIndex(i),o.computeVertexNormals(),o}async function tx(e,t){let n=new w2({canvas:e,alpha:!0,antialias:!0,powerPreference:`high-performance`});n.toneMapping=4,n.toneMappingExposure=1;let r=new rs,i=new rs,a=new lg(64,1,.2,700),o=new lg(30,1,.1,50),s=e=>{let t=new fg(`#fff`,2.2);t.position.set(-4,9,7);let n=new wh(`#dff0ff`,`#7a6a5a`,1.4);return e.add(t,n),{sun:t,sky:n}},l=s(r);s(i);let u=function(){let e=new xo;e.rotation.y=g4;let t=new xo;t.add(e);let n=null,r,i,a,o=0,s=new Si().setFromAxisAngle(p4(0,1,0),-1.92);function c(e,t,n){let o=a[e],c=r.hips,l=t.clone().applyQuaternion(s),u=o.hip.clone().sub(i.hips).applyQuaternion(c.quaternion).add(c.position),d=l.clone().sub(u),f=o.thigh.length(),p=o.shin.length(),m=Math.min(d.length(),(f+p)*.995);d.normalize();let h=p4(e===`L`?.45:-.45,0,1);h.addScaledVector(d,-h.dot(d)).normalize();let g=(f*f+m*m-p*p)/(2*f*m),_=u.clone().addScaledVector(d,f*g).addScaledVector(h,f*Math.sqrt(Math.max(0,1-g*g))),v=new Si().setFromUnitVectors(o.thigh.clone().normalize(),_.clone().sub(u).normalize()),y=u.clone().addScaledVector(d,m),b=new Si().setFromUnitVectors(o.shin.clone().normalize(),y.sub(_).normalize());r[`leg${e}`].quaternion.copy(m4.copy(c.quaternion).invert()).multiply(v),r[`shin${e}`].quaternion.copy(h4.copy(v).invert()).multiply(b),r[`foot${e}`].quaternion.copy(h4.copy(b).invert()).multiply(m4.setFromAxisAngle(p4(0,1,0),n))}let l={crouch:0,lean:0,air:0,hair:p4(0,0,0),wob:0,blink:2},u=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));return{root:t,wear:async function({rider:t,outfit:s,gear:c,dress:l=e=>e}){let u=++o,d=await function(e){return y4[e]??=Promise.all([f4(`/models/rider-${e}.bin`),b4.loadAsync(`/models/rider-${e}.webp?v=7`)]).then(([{geometry:e,head:t},n])=>{n.colorSpace=Sr,n.flipY=!1,n.anisotropy=4;let r={},i={},a=[];for(let e of t.bones){let t=new pu;i[e.name]=p4(...e.at),t.position.copy(i[e.name]),e.parent&&(t.position.sub(i[e.parent]),r[e.parent].add(t)),r[e.name]=t,a.push(t)}let{mat:o,u:s}=function(e,t){let n=()=>({value:new q}),r={pattern:{value:0},second:n(),topCol:n(),shortsCol:n(),legCol:n(),vestCol:n(),strapCol:n(),longSleeve:{value:0},longLeg:{value:0},blinking:{value:0},smiling:{value:0},sway:{value:p4(0,0,0)},helmOn:{value:0},helmAt:{value:p4(0,0,0)},helmSize:{value:p4(1,1,1)},vest:{value:new W(...t.vest)},size:{value:t.scale},crown:{value:t.tall},move:{value:t.delta}},i=new vm({map:e,roughness:.62,envMapIntensity:.85});return i.onBeforeCompile=e=>{Object.assign(e.uniforms,r),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      attribute vec4 tint; attribute vec3 blink, smile; varying vec3 vRest; varying vec3 vTint; flat varying int vPart;
      uniform float blinking, smiling, helmOn, crown, move, size; uniform vec3 sway, helmAt, helmSize;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vRest = position; vTint = tint.rgb; vPart = int(tint.a * 255. / 30. + .5);
        transformed += (blink * blinking + smile * smiling) * move;
        if (vPart == 4) {
          // Hair swings more the further it hangs, and tucks in under a helmet.
          float hang = clamp((crown - .16 * size - position.y) / (.5 * size), 0., 1.); transformed += sway * hang * hang;
          vec3 q = (transformed - helmAt) / helmSize; float l = length(q), most = mix(.95, 9., smoothstep(-.12, -2.2, q.y));
          if (helmOn > .5 && l > most) transformed = helmAt + q / l * most * helmSize;
        }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vRest; varying vec3 vTint; flat varying int vPart;
      uniform int pattern; uniform vec3 second, topCol, shortsCol, legCol, vestCol, strapCol; uniform float longSleeve, longLeg, size; uniform vec2 vest;
      float rh(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
      float rn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(rh(i),rh(i+vec2(1,0)),f.x), mix(rh(i+vec2(0,1)),rh(i+vec2(1,1)),f.x), f.y); }
      float edge(float d){ float w=fwidth(d)+1e-4; return smoothstep(-w, w, d); }
      float prints(vec3 r, float run){
        float side = r.z >= .04 ? 0. : 5.;
        if (pattern == 1) return edge(abs(fract(run * 11.) - .5) - .3);
        if (pattern == 2) return edge(rn(r.xy * vec2(17.,14.) + r.z * 9. + side) * .65 + rn(r.xy * 37. + side) * .35 - .53);
        if (pattern == 3) { vec2 q = vec2(r.x + r.z, r.y) * 26.; vec2 c = floor(q), f = fract(q); float d = 9.;
          for (int i=-1;i<2;i++) for (int j=-1;j<2;j++) { vec2 g=vec2(i,j), o=vec2(rh(c+g),rh(c+g+31.))*.6+.2; d=min(d,length((g+o-f)*vec2(1.,1.15))); }
          return edge(.3 - d) * (1. - .75 * edge(.12 - d)); }
        if (pattern == 4) return edge(sin(run * 62. + sin((r.x + r.z) * 34.) * 1.5) - .55);
        return 0.;
      }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        vec3 rest = vRest / size, own = pow(vTint, vec3(2.2)); float shine = .62;
        if (vPart == 0) {
          // A tight sleeve or legging keeps the shading of the limb inside it.
          vec3 soft = textureLod(map, vMapUv, 6.).rgb; float form = clamp(dot(diffuseColor.rgb, vec3(.4)) / max(.02, dot(soft, vec3(.4))), .6, 1.25);
          float s = vTint.r, l = vTint.g, sleeve = longSleeve * edge(s - .02) * edge(.90 - s), leg = longLeg * edge(l - .02) * edge(.88 - l);
          vec3 cloth = mix(topCol, second, prints(rest, s > .08 ? 1.25 - s * .6 : rest.y)); cloth = mix(cloth, second, edge(s - .865));
          diffuseColor.rgb = mix(diffuseColor.rgb, cloth * form, sleeve);
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(mix(legCol, second, prints(rest, rest.y)), second, edge(l - .85)) * form, leg); shine = mix(shine, .5, max(sleeve, leg));
        } else if (vPart == 2) shine = .1;
        else if (vPart == 3) { diffuseColor.rgb = own; shine = .4; }
        else if (vPart == 4) { diffuseColor.rgb *= own; shine = .5; }
        else if (vPart == 5) diffuseColor.rgb = mix(topCol, second, prints(rest, rest.y)) * (.94 + .1 * rn(rest.xy * 400.));
        else if (vPart == 6) {
          float side = edge(.028 - abs(rest.z - .055)) * edge(abs(rest.x) - .1);
          diffuseColor.rgb = mix(mix(shortsCol, second, prints(rest, rest.y)), second, side) * (.92 + .14 * rn(rest.xy * 300.)); shine = .7;
        } else if (vPart == 7) {
          float up = (rest.y - vest.x) / (vest.y - vest.x), belt = edge(.075 - abs(fract(up * 3.02 + .5) - .5)) * edge(up - .2), clip = belt * edge(.024 - abs(rest.x));
          vec3 c = vestCol * (1. - .5 * smoothstep(.35, 1., vTint.g)) * (.95 + .08 * rn(rest.xy * 260.));
          c = mix(c, strapCol * (.75 + .4 * step(.5, fract((rest.x + rest.z) * 110.))), belt); c = mix(c, vec3(.03), clip);
          c = mix(c, vec3(.85,.88,.9), edge(.012 - abs(up - .84)) * edge(abs(rest.x) - .045) * edge(.115 - abs(rest.x))); // reflective tape
          diffuseColor.rgb = c; shine = mix(.72, .3, clip);
        }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = shine;`).replace(`#include <opaque_fragment>`,`float rim = pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 3.);
        outgoingLight += rim * vec3(1., .78, .48) * (.10 + diffuseColor.rgb * .55);
        #include <opaque_fragment>`)},{mat:i,u:r}}(n,t),c=t.scale,l=new fu(e,o);l.frustumCulled=!1,l.add(r.hips),l.updateMatrixWorld(!0),l.bind(new _u(a));let{min:u,max:d}=t.skull,f=function(){let e=new ym({roughness:.3,clearcoat:1,clearcoatRoughness:.12,side:2}),t=new vm({color:`#0b1f3f`,roughness:.5}),n=new xo,r=new Y(new om(1,40,20,0,Math.PI*2,0,Math.PI*.53),e),i=new Y(new sm(.995,.035,10,48).rotateX(Math.PI/2).translate(0,-.09,0),t),a=new Y(new sm(1,.055,8,40,Math.PI).rotateY(Math.PI/2).scale(2.2,1,1),t);n.add(r,i,a);for(let e of[-.42,.42])for(let r of[-.55,0,.55]){let i=new Y(new om(.09,12,8).scale(.6,.35,1.5),t);i.position.set(e,Math.sqrt(1-e*e)*Math.cos(r),Math.sqrt(1-e*e)*Math.sin(r)),i.rotation.x=r,n.add(i)}return n.userData.paint=e,n}(),p=p4(0,d[1]-.125*c,(u[2]+d[2])/2-.012*c),m=p4((d[0]-u[0])/2+.03*c,.17*c,(d[2]-u[2])/2+.032*c);f.scale.copy(m),f.position.copy(p).sub(i.head),f.rotation.x=-.12,r.head.add(f),s.helmAt.value.copy(p),s.helmSize.value.copy(m);let h=new Y(new sm(.046*c,.011*c,12,28),new vm({color:`#0b1f3f`,emissive:`#19e3ff`,emissiveIntensity:1.6}));h.position.copy(i.foreL).lerp(i.handL,.86).sub(i.foreL),h.quaternion.setFromUnitVectors(p4(0,0,1),i.handL.clone().sub(i.foreL).normalize()),r.foreL.add(h);let g={L:{hip:i.legL,thigh:i.shinL.clone().sub(i.legL),shin:i.footL.clone().sub(i.shinL)},R:{hip:i.legR,thigh:i.shinR.clone().sub(i.legR),shin:i.footR.clone().sub(i.shinR)}},_=i.foreL.clone().sub(i.armL);return{mesh:l,bones:r,at:i,rest:g,u:s,helmet:f,magnet:h,hang:Math.atan2(-_.y,_.x)-.72,legs:i.hips.y/.93}}).catch(t=>{throw delete y4[e],t}),y4[e]}(t);if(u!==o)return;n!==d&&(n&&e.remove(n.mesh),e.add(d.mesh),n=d,{bones:r,at:i,rest:a}=d,function(e){v4.splice(0,v4.length,e,...v4.filter(t=>t!==e));for(let e of v4.slice(_4)){v4.splice(v4.indexOf(e),1);let t=y4[e];delete y4[e],t?.then(({mesh:e})=>{e.traverse(e=>{e.geometry?.dispose(),e.material&&(e.material.map?.dispose(),e.material.dispose())}),e.skeleton.dispose()},()=>{})}}(t));let{colours:f,pattern:p,second:m}=l(_e(ge,s)),h=d.u;h.pattern.value=p,h.second.value.set(m),h.longSleeve.value=+!!f.sleeve,h.longLeg.value=+!!f.leg,h.topCol.value.set(f.top),h.shortsCol.value.set(f.shorts),h.legCol.value.set(f.leg??f.shorts),h.vestCol.value.set(f.vest),h.strapCol.value.set(f.strap),h.helmOn.value=+(c.helmet>0),d.helmet.visible=c.helmet>0,d.helmet.userData.paint.color.set(c.helmet>1?`#ffb52e`:`#19b9e6`),d.magnet.visible=c.magnet>0,d.magnet.scale.setScalar(1+c.magnet*.12)},pose:function(e){if(!n)return;let{time:t,dt:a}=e;l.lean=u(l.lean,e.lean,9,a),l.air=u(l.air,+!!e.airborne,12,a),l.crouch=u(l.crouch,e.show?.1:e.airborne?e.vy>0?.1:.28:.2+Math.abs(e.lean)*.07,11,a),l.wob=u(l.wob,e.hurt,8,a);let o=Math.sin(t*5.2)*.012*(1-l.air)+Math.sin(t*2.1)*.01,s=Math.sin(t*17)*.22*l.wob,d=e.cheer||0,f=r,p=n.legs;f.hips.position.set(0,.107+i.hips.y-(l.crouch*1.25+.03)*p+o,-.03),f.hips.rotation.set(.12+l.crouch*.5,.12,-.05+s*.4),f.spine.rotation.set(.12+l.crouch*.5,e.show?0:.22,s*.5);let m=e.show?.12:1;f.chest.rotation.set(.1,.28*m+l.lean*.12,-s),f.neck.rotation.set(-.12,.3*m,0),f.head.rotation.set(-.16-l.crouch*.3,.42*m,0);let h=Math.sin(t*3.1)*.06;f.armL.rotation.set(.05,-.25-l.lean*.2,.5+n.hang+h+l.air*.35+l.wob*.7+d*.85),f.foreL.rotation.set(-.1,-.35,.12+l.air*.1+d*.35),f.armR.rotation.set(-.15,.5-l.lean*.25,-.42-n.hang+h-l.air*.45-l.wob*.7-d*.95),f.foreR.rotation.set(-.3,.55,-.25-d*.3),f.handL.rotation.set(0,0,.25),f.handR.rotation.set(0,0,-.3);let g=n.u,_=+!e.show;l.hair.x=u(l.hair.x,_*(.1+l.air*.03),6,a),l.hair.y=u(l.hair.y,-e.vy*.016,7,a),l.hair.z=u(l.hair.z,-l.lean*.1,5,a),g.sway.value.set(l.hair.x+Math.sin(t*7)*.014*_,l.hair.y+Math.sin(t*9)*.01*_,l.hair.z+Math.sin(t*5.3)*.012*(.4+_)),l.blink-=a,l.blink<0&&(l.blink=1.6+Math.random()*3),g.blinking.value=Math.max(0,1-Math.abs(l.blink-.09)/.09),g.smiling.value=u(g.smiling.value,e.show?.75:1,5,a);let v=.107+i.footL.y-.012,y=e.grab??0;y&&(f.hips.position.y-=.3*p*y,f.spine.rotation.x+=.35*y,f.armR.rotation.z+=1.25*y,f.foreR.rotation.z+=.3*y,f.armL.rotation.z+=.5*y),c(`L`,p4(-.03,v,-.41*p),-.15),c(`R`,p4(-.02,v,.41*p),-.05)}}}(),d=new xo,f=new xo,p=new xo,m=new xo;f.add(u.root,m),p.add(f),d.add(p),r.add(d);let h=new E6(r,360),g=function(e){let t=new sm(.2,.034,12,40),n=new xd(.2,.2,.035,40).rotateX(Math.PI/2),r=new Sf;for(let e=0;e<10;e++){let t=e/10*Math.PI*2+Math.PI/2,n=e%2?.055:.13;r[e?`lineTo`:`moveTo`](Math.cos(t)*n,Math.sin(t)*n)}let i=new Ep(r,{depth:.078,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:1}).translate(0,0,-.039),a=new Eu(T2([[t,`#ffcf4a`],[n,`#e8930c`],[i,`#fff0a8`]].map(([e,t])=>{let n=e.index?e.toNonIndexed():e;return n.deleteAttribute(`uv`),e3(n,e=>e.set(t))})),new vm({vertexColors:!0,metalness:.35,roughness:.28,emissive:`#ff9d00`,emissiveIntensity:.3}),e);return a.frustumCulled=!1,a}(96);r.add(g);let _=new Y(new bd(.6,24).rotateX(-Math.PI/2),new dl({color:`#04203a`,transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}));r.add(_);let v=t,w=`skate`,T={},E=0,D=null,O=null,k=``,A={w:1,h:1,raise:0},j=0,M=0,N=0,P=!0,F=null,ee=new G,te=new G,ne=new G,re=new G,ie=new G,ae=new G(0,1,0),I=new G(0,.85,0),L=new Si,oe=new Si,se=new bo,ce=(e,t)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e)),le=(e,t)=>1-Math.exp(-e*t);function ue(e){v=e;let t=`${w}-${e.board}`;return T[t]??=b8[w](e.board),m.clear(),m.add(T[t]),u.wear({...e,dress:y8(w).dress})}let de=(e,t,n,r,i,a=1)=>{for(let o=0;o<r;o++)h.add(e+(Math.random()-.5)*.6,t+.1,n+(Math.random()-.5)*.6,(Math.random()-.5)*5*a,.5+Math.random()*3.5*a,(Math.random()-.5)*5*a,.07+Math.random()*.13*a,.6,i)};function fe(e,t){return ie.set(C(O,e-.25,t)-C(O,e+.25,t),.5,C(O,e,t-.25)-C(O,e,t+.25)).normalize()}return await ue(t),{renderer:n,wear:ue,setArena:async function(e){let t=++E;if(w=e.sport,await ue(v),await document.fonts?.load(`italic 800 100px Shout`).catch(()=>{}),t!==E)return!1;let n=`${e.place}-${w}-${e.round}`;if(k!==n){D&&(r.remove(D.group),D.group.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.geometry?.dispose(),e.material?.map?.dispose(),e.material?.dispose()})),D=function(e,t){let n=x8[t],r=new xo,i=e.size.R,a=i*b,o=x(i,a),s=T8(1234+e.ramps.length*77),l=(e,n={})=>new vm({color:e,roughness:t===`surf`?.28:t===`snow`?.75:.85,side:2,...n}),u=e=>new bm({color:e}),d=(e,t,n=0,i=0,a=0)=>{let o=new Y(e,t);return o.position.set(n,i,a),r.add(o),o},f=function(e,t){let{HX:n,HZ:r}=e.size,i=x8[t],a=T8(91);return w8(n*2*16,r*2*16,(e,n,r)=>{if(e.fillStyle=i.floor,e.fillRect(0,0,n,r),t===`skate`){for(let t=0;t<5e3;t++)e.fillStyle=`rgba(${a()<.5?`0,0,0`:`255,255,255`},.05)`,e.fillRect(a()*n,a()*r,3+a()*6,3+a()*6);e.strokeStyle=`rgba(0,0,0,.16)`,e.lineWidth=2;for(let t=0;t<n;t+=96)e.beginPath(),e.moveTo(t,0),e.lineTo(t,r),e.stroke();for(let t=0;t<r;t+=96)e.beginPath(),e.moveTo(0,t),e.lineTo(n,t),e.stroke();for(let[t,i,a]of[[`#ff6a1a`,.62,10],[`#12a5a0`,.55,6]])e.strokeStyle=t,e.lineWidth=a,e.globalAlpha=.8,e.beginPath(),e.ellipse(n/2,r/2,n/2*i,r/2*i,0,0,7),e.stroke();e.globalAlpha=1}else if(t===`snow`){e.strokeStyle=`rgba(120,160,210,.22)`,e.lineWidth=3;for(let t=0;t<n;t+=9){e.beginPath(),e.moveTo(t,0);for(let n=0;n<=r;n+=40)e.lineTo(t+Math.sin(n/90)*7,n);e.stroke()}for(let[t,i]of[[`#2f8fe8`,.62],[`#ff5a36`,.5]])e.strokeStyle=t,e.lineWidth=9,e.setLineDash([26,22]),e.beginPath(),e.ellipse(n/2,r/2,n/2*i,r/2*i,0,0,7),e.stroke();e.setLineDash([])}else for(let t=0;t<900;t++){let t=a()*n,i=a()*r,o=8+a()*40;e.strokeStyle=a()<.6?`rgba(140,235,240,.28)`:`rgba(255,255,255,.3)`,e.lineWidth=2+a()*4,e.beginPath(),e.arc(t,i,o,3.6+a()*.4,5.4+a()*.4),e.stroke()}t!==`surf`&&(e.save(),e.translate(n/2,r/2),e.textAlign=`center`,e.font=`italic 800 ${n*.11}px Shout, sans-serif`,e.fillStyle=t===`snow`?`rgba(20,70,140,.35)`:`rgba(20,30,60,.34)`,e.fillText(`FREESTYLE`,0,-r*.13),e.fillText(`SHRED`,0,-r*.13+n*.11),e.restore())})}(e,t),p=E8(e,i),m=[0,.25,.5,.75,1].map(e=>p.map(([t,n])=>[t*e,0,n*e])),{HX:h,HZ:g}=e.size;d(ex(m,([e,,t])=>[(e+h)/(2*h),1-(t+g)/(2*g)]),l(`#ffffff`,{map:f}));let _=w8(64,256,e=>{if(t===`surf`){let t=e.createLinearGradient(0,256,0,0);t.addColorStop(0,`#0f8fb0`),t.addColorStop(.45,`#0c6f9c`),t.addColorStop(.8,`#2fd0dc`),t.addColorStop(1,`#ffffff`),e.fillStyle=t,e.fillRect(0,0,64,256),e.fillStyle=`rgba(255,255,255,.45)`;for(let[t,n,r]of[[6,40,90],[22,10,130],[40,70,80],[52,20,60]])e.fillRect(t,n,3,r);e.fillStyle=`#fff`;for(let t=0;t<40;t++)e.beginPath(),e.arc(s()*64,s()*30,3+s()*6,0,7),e.fill()}else e.fillStyle=n.wall,e.fillRect(0,0,64,256),e.fillStyle=`rgba(0,0,0,.12)`,e.fillRect(0,0,3,256),e.fillStyle=t===`snow`?`#2f8fe8`:`#ff6a1a`,e.fillRect(0,62,64,18),e.fillStyle=t===`snow`?`#ff5a36`:`#12a5a0`,e.fillRect(0,96,64,9)});_.wrapS=Ee;let v=[];for(let t=0;t<=12;t++){let n=i-Math.sin(t/12*Math.PI/2)*(i-a);v.push(E8(e,n).map(([e,t])=>[e,x(i,n),t]))}let y=t===`surf`?40:70,C=d(ex(v,(e,t,n)=>[t*y,n]),l(`#ffffff`,{map:_})),w=v.at(-1).slice(0,S8).map(e=>new G(...e));d(new cm(new cf(w,!0),S8,t===`surf`?.22:.09,6,!0),l(n.coping,{metalness:t===`surf`?0:.5,roughness:.3}));let T=E8(e,-3.5);d(ex([v.at(-1),T.map(([e,t])=>[e,o,t])],e=>[e[0]/6,e[2]/6]),l(n.deck)),d(ex([T.map(([e,t])=>[e,o,t]),T.map(([e,t])=>[e*1.06,-1,t*1.06])],(e,t)=>[t,0]),l(n.deck));let E=d(new rm(500,500).rotateX(-Math.PI/2),l(t===`surf`?`#0a6a90`:t===`snow`?`#dcebf8`:`#7a9a6a`),0,-1,0);E.position.y=-1.2;let D=new vm({vertexColors:!0,roughness:t===`surf`?.2:.7,side:2,polygonOffset:!0,polygonOffsetFactor:-2});e.ramps.forEach((t,i)=>r.add(function(e,t,n,r,i){let a=t.W/2+(t.type===`pyramid`||t.type===`swell`?0:.8),o=t.L,s=[],l=[];for(let e=0;e<=26;e++)s.push(0+ +o*e/26);t.type===`kick`&&s.push(o+.001,o+.02);for(let e=0;e<=18;e++)l.push(-a+2*a*e/18);for(let e of[-t.W/2,t.W/2])t.type!==`swell`&&l.push(e);l.sort((e,t)=>e-t);let u=new q(n),d=new q(r),f=new q,p=[],m=[],h=[];s.forEach((e,n)=>l.forEach((r,i)=>{let[a,g]=c(t,e,r),_=e>o?0:S(t,...c(t,Math.min(o-5e-4,e),r));if(p.push(a,_+.025,g),f.copy(u),t.type===`swell`?f.lerp(d,Math.max(0,_/t.H-.62)*2.4):(Math.abs(r)>t.W/2-.35||t.type===`kick`&&e>o-.45?f.copy(d):Math.floor(e/1.2)%2&&f.multiplyScalar(.86),_<.02&&f.copy(u).multiplyScalar(.8),e>=o&&t.type===`kick`&&f.multiplyScalar(.45)),m.push(f.r,f.g,f.b),n<s.length-1&&i<l.length-1){let e=l.length,t=n*e+i;h.push(t,t+1,t+e,t+1,t+e+1,t+e)}}));let g=new Ec;g.setAttribute(`position`,new J(p,3)),g.setAttribute(`color`,new J(m,3)),g.setIndex(h);let _=g.toNonIndexed();return g.dispose(),_.computeVertexNormals(),new Y(_,i)}(e,t,n.ramps[Math.floor(i/2)%n.ramps.length],n.trim,D)));let O=l(t===`surf`?`#ff8a1f`:`#ffc629`,{metalness:.45,roughness:.3}),k=l(`#2a2f45`);for(let n of e.rails){let e=Math.hypot(n.bx-n.ax,n.bz-n.az),r=Math.atan2(n.bx-n.ax,n.bz-n.az),i=d(new xd(t===`surf`?.2:.09,t===`surf`?.2:.09,e,10).rotateX(Math.PI/2),O,(n.ax+n.bx)/2,n.top-.08,(n.az+n.bz)/2);i.rotation.y=r;for(let r=0;r<=Math.ceil(e/3);r++){let i=r/Math.ceil(e/3),a=n.ax+(n.bx-n.ax)*i,o=n.az+(n.bz-n.az)*i;d(new xd(.07,.07,n.top,6),k,a,n.top/2-.1,o),t===`surf`&&d(new om(.32,10,8),l(`#e8362c`),a,.1,o)}}for(let n of e.blocks){let e=(e,t,r,i)=>d(e,l(t,i),n.x,r,n.z);n.kind===`cone`?(e(new Sd(.45,1.1,16),`#ff6a1a`,.55),e(new xd(.24,.31,.18,16),`#ffffff`,.55),e(new vd(1,.08,1),`#2a2f45`,.04)):n.kind===`barrier`?(e(new vd(1.2,.7,.5),`#e8362c`,.55),e(new vd(1.22,.2,.52),`#ffffff`,.6),e(new vd(1.2,.2,.7),`#2a2f45`,.1)):n.kind===`planter`?(e(new xd(.6,.5,.6,14),`#8a5a3c`,.3),e(new tm(.6,1),`#3a9a3a`,.95,{flatShading:!0})):n.kind===`pine`?(e(new Sd(.75,1.3,9),`#1f6a4a`,.85),e(new Sd(.55,1,9),`#2a8a5a`,1.5),e(new Sd(.3,.5,9),`#ffffff`,2.05)):n.kind===`snowman`?(e(new om(.55,16,12),`#ffffff`,.45),e(new om(.36,16,12),`#ffffff`,1.15),e(new xd(.22,.22,.35,12),`#2a2f45`,1.55),d(new Sd(.08,.35,8).rotateX(Math.PI/2),l(`#ff8a1f`),n.x,1.18,n.z+.45)):n.kind===`buoy`?(e(new om(.55,16,12),`#e8362c`,.4),e(new xd(.08,.2,.9,10),`#ffffff`,1.1),e(new om(.16,8,8),`#ffc629`,1.6,{emissive:`#ffb000`})):n.kind===`rock`?(e(new wd(.75,0),t===`snow`?`#7a8496`:`#6a5a4a`,.4,{flatShading:!0}),t===`surf`&&d(new sm(.85,.16,6,20).rotateX(Math.PI/2),u(`#ffffff`),n.x,.06,n.z)):(e(new wd(.6,0),`#e86a8a`,.3,{flatShading:!0}),e(new Sd(.2,1,7),`#ff9a3a`,.8,{flatShading:!0}),d(new sm(.75,.14,6,20).rotateX(Math.PI/2),u(`#ffffff`),n.x,.06,n.z))}let A=E8(e,-6),j=(e,t,n)=>{let i=new Eu(e,t,n.length),a=new bo,o=new q;return n.forEach((e,t)=>{a.position.set(e[0],e[1],e[2]),a.scale.setScalar(e[3]??1),a.rotation.set(0,e[4]??0,0),a.updateMatrix(),i.setMatrixAt(t,a.matrix),e[5]&&i.setColorAt(t,o.set(e[5]))}),i.frustumCulled=!1,r.add(i),i},M=(e,t,n)=>Array.from({length:e},(r,i)=>{let[a,o]=A[Math.floor(i/e*S8)],c=Math.hypot(a,o),l=1+(t+s()*t*.5)/c;return[a*l,n,o*l,.8+s()*.6,s()*6]}),N=null;if(t===`snow`){let e=M(90,3,o);j(new Sd(1.7,4,8).translate(0,2.4,0),u(`#1f5f48`),e),j(new Sd(1,2,8).translate(0,4.2,0),u(`#eef8ff`),e),j(new Sd(34,38,6).translate(0,16,0),u(`#9fb8e0`),M(16,120,-4))}else{let e=M(t===`surf`?22:34,t===`surf`?14:4,t===`surf`?-.5:o);t===`surf`&&j(new om(4.5,14,8).scale(1,.35,1),u(`#f2dca0`),e),j(new xd(.16,.3,5,7).translate(0,2.5,0),u(`#8a6238`),e),j(new om(1,8,6).scale(1.9,.16,.5).translate(1.5,4.9,0),u(`#2f9a4a`),e.flatMap(e=>Array.from({length:6},(t,n)=>[e[0],e[1],e[2],e[3],e[4]+n*1.047]))),j(new Sd(30,22,7).translate(0,9,0),u(t===`surf`?`#3f8a6a`:`#8a7a9a`),M(11,130,-4))}if(t!==`surf`){let e=[],n=[`#ff5a36`,`#ffc629`,`#2ec4ff`,`#ff3d9a`,`#ffffff`,`#5be36a`,`#8a5bff`];for(let r of[-1,1])for(let i=0;i<3;i++){d(new vd(1.2,.6,g*1.3),l(t===`snow`?`#2a5fa0`:`#3a2f5a`),r*(h+1.6+i*1.2),o+.3+i*.6,0);for(let t=-g*.63;t<g*.63;t+=.9)e.push([r*(h+1.6+i*1.2)+s()*.2,o+1+i*.6,t+s()*.3,1,0,n[Math.floor(s()*n.length)]])}N=j(new yd(.22,.4,4,8),u(`#ffffff`),e),j(new om(.19,8,6).translate(0,.62,0),u(`#c68a5c`),e.map(e=>e.slice(0,5)));let r=w8(1024,128,(e,n,r)=>{e.fillStyle=t===`snow`?`#1a4fb0`:`#e8361c`,e.fillRect(0,0,n,r),e.fillStyle=`#fff`,e.font=`italic 800 84px Shout, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`FREESTYLE SHRED`,n/2,r/2+4)});for(let e of[-1,1]){let t=d(new rm(22,2.6),new dl({map:r}),0,o+2.4,e*(g+2.5));t.rotation.y=e>0?Math.PI:0;for(let t of[-11,11])d(new xd(.14,.14,3.8,6),k,t,o+1.9,e*(g+2.5))}}if(e.round===2)for(let e of[-1,1])for(let t of[-1,1])d(new xd(.25,.35,16,8),k,e*(h+3),8,t*(g+1)),d(new vd(3.2,1.4,.6),new dl({color:`#fffbe0`,fog:!1}),e*(h+3),16.4,t*(g+1)).lookAt(0,4,0);return j(new om(7,10,7).scale(1.7,.5,1),new dl({color:`#ffffff`,fog:!1,transparent:!0,opacity:.85}),Array.from({length:14},()=>{let e=s()*6.28;return[Math.cos(e)*190,45+s()*45,Math.sin(e)*190,.6+s()]})),{group:r,bands:_,wall:C,crowd:N,lipPts:w}}(e,w),r.add(D.group),k=n;let t=x8[w],i=C8[e.round],a=i.sky??t.sky;r.background?.dispose?.(),r.background=w8(4,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);a.forEach((e,t)=>r.addColorStop([0,.4,.62][t],e)),e.fillStyle=r,e.fillRect(0,0,t,n)}),r.fog=new ns(a[2],80,320),l.sun.color.set(i.sun??t.sun[0]),l.sun.intensity=t.sun[1]*i.bright,l.sky.intensity=1.4*i.bright}return O=e,P=!0,!0},resize:function(e,t,r,i=1,s=0){A={w:e,h:t,raise:s},n.setPixelRatio(Math.min(r,2)*i),n.setSize(e,t,!1),a.aspect=o.aspect=e/t,a.fov=e<t*.8?70:58,a.updateProjectionMatrix(),o.updateProjectionMatrix(),h.mat.uniforms.px.value=t/(2*Math.tan(a.fov*Math.PI/360))*Math.min(r,2)*i},frame:function(e,t,i,{hurt:o=0,cheer:s=0}={}){if(!O)return;d.parent!==r&&(r.add(d),u.root.visible=!0),e!==F&&(F=e,P=!0);let c=O.start,l=e?e.x:c.x,f=e?e.z:c.z,v=e?e.y:C(O,c.x,c.z),b=e?e.yaw:c.turn,x=e?.airborne??!1;d.position.set(l,v,f),M=P?b:M+(ce(M,b)-M)*le(x?5:16,i),oe.setFromAxisAngle(ae,M),L.setFromUnitVectors(ae,x||e?.rail?ae:fe(l,f)).multiply(oe),d.quaternion.slerp(L,P?1:le(x?7:20,i));let S=0,T=0,E=0,k=0,ie=0;m.rotation.set(0,0,0),m.position.y=0;let ue=e?e.spin===null?e.rail?.trick?{look:e.rail.trick.look,k:Math.min(1,e.rail.held*4),hold:!0}:e.move?{look:e.move.trick.look,k:e.move.t/e.move.trick.secs}:null:{look:e.doing.look,k:e.spin}:null;if(e?.rail&&!e.rail.trick&&(T=.6),ue){let{y:e=0,x:t=0,z:n=0,bx:r=0,by:i=0,bz:a=0,p:o=0,r:s=0,g:c=0,i:l=0,s:u=0}=ue.look,d=Math.max(0,Math.min(1,ue.k)),f=d*d*(3-2*d),p=ue.hold?d:Math.min(1,Math.sin(d*Math.PI)*1.4),h=ue.hold?0:f*6.2832;T=e*h,S=-t*h+o*p*.7+l*p*2.6,E=n*h+s*p*.7,m.rotation.set(r*h,i*h+u*p*1.45,a*h),m.position.y=a||r||i?-Math.sin(d*Math.PI)*.16:0,ie=u*p,k=c*p+(a||i?p*.4:0)}p.rotation.set(S,T+ie*.5,E),p.position.copy(I).sub(ne.copy(I).applyEuler(p.rotation)),ue?.look.i&&(p.position.y+=Math.sin(Math.min(1,ue.k)*Math.PI)*.5),u.pose({time:t,dt:i,lean:e?-e.steer*.6:0,y:v,vy:x?e.vy:0,airborne:x,hurt:o,cheer:e?.over?1:s,grab:Math.min(1,k)}),d.visible=!(e&&e.safe>.6&&!e.over&&Math.floor(t*11)%2==0);let de=C(O,l,f);if(_.position.set(l,de+.06,f),_.quaternion.setFromUnitVectors(ae,fe(l,f)),_.scale.setScalar(Math.max(.35,1-(v-de)/10)),e&&!e.over&&!x&&e.speed>4&&Math.random()<.7){let t=e.rail;h.add(l+Math.sin(b)*.7,v+.08,f+Math.cos(b)*.7,Math.sin(b)*2+(Math.random()-.5)*2,.4+Math.random()*1.6,Math.cos(b)*2+(Math.random()-.5)*2,t?.07:w===`skate`?.05:.12,.4,t?[1,.75,.25]:x8[w].dust)}if(w===`surf`&&D&&Math.random()<.9){let e=D.lipPts[Math.floor(Math.random()*S8)];h.add(e.x,e.y+.1,e.z,-e.x*.04,.8+Math.random()*1.6,-e.z*.04,.2+Math.random()*.25,.8,[1,1,1],4)}h.update(i),D&&w===`surf`&&(D.bands.offset.x=t*.12),D?.crowd&&(D.crowd.position.y=Math.abs(Math.sin(t*(e?.combo>2?8:2)))*(e?.combo>2?.18:.04));let pe=0;if(O.coins.forEach((n,r)=>{e&&e.taken[r]>e.secs||pe>=96||(se.position.set(n.x,n.y,n.z),se.rotation.set(0,t*3+r,0),se.scale.setScalar(1.3),se.updateMatrix(),g.setMatrixAt(pe++,se.matrix))}),g.count=pe,g.instanceMatrix.needsUpdate=!0,!e){let{HZ:e}=O.size,i=Math.sin(t*.2)*.45;a.position.set(Math.sin(i)*e*1.45,e*1.05,Math.cos(i)*e*1.45),a.lookAt(0,0,3),a.view?.enabled&&a.clearViewOffset(),n.render(r,a);return}let me=a.aspect<.8;N=P?b:N+(ce(N,b)-N)*le(x?1.6:e?.rail?3:3.6,i);let he=N,ge=me?7:6.4,_e=me?3.6:3;re.set(l+Math.sin(he)*ge,0,f+Math.cos(he)*ge);let ve=y(O,re.x,re.z),ye=O.size.R*.55;ve.d<ye&&(re.x-=ve.nx*(ye-ve.d),re.z-=ve.nz*(ye-ve.d));let be=Math.max(0,ge-Math.hypot(re.x-l,re.z-f));re.y=Math.max(v*.75+_e+be*.55,C(O,re.x,re.z)+2),ee.lerp(re,P?1:le(8,i)),ne.set(l-Math.sin(N)*2.6,v+.9,f-Math.cos(N)*2.6),te.lerp(ne,P?1:le(14,i)),P=!1,j=Math.max(0,j-i*2.2),a.position.copy(ee),a.position.x+=Math.sin(t*61)*j*j*.2,a.position.y+=Math.sin(t*47)*j*j*.2,a.lookAt(te),A.raise?a.setViewOffset(A.w,A.h,0,A.raise,A.w,A.h):a.view?.enabled&&a.clearViewOffset(),n.render(r,a)},showcase:function({tab:e,spin:t,y0:r,y1:a,x:s=A.w/2,wide:c=A.w},l,h){d.parent!==i&&i.add(d);let g=e===`board`,_=g?2.6:2.1,v=Math.tan(o.fov*Math.PI/360),y=Math.max(_*A.h/((a-r)*2*v),(g?.9:1.7)*A.w/(c*2*v*o.aspect)),b=g?.1:.95;o.position.set(0,b,y),o.lookAt(0,b,0),o.setViewOffset(A.w,A.h,A.w/2-s,A.h/2-(r+a)/2,A.w,A.h),d.visible=!0,d.position.set(0,0,0),d.quaternion.setFromAxisAngle(ae,t+(g?.35:-1.5)),p.position.set(0,0,0),p.rotation.set(0,0,0),m.rotation.set(0,0,0),m.position.y=0,f.rotation.x=g?Math.PI/2:0,u.root.visible=!g,u.pose({time:l,dt:h,lean:0,y:0,vy:0,airborne:!1,hurt:0,cheer:0,show:1}),n.setClearColor(0,0),n.render(i,o),f.rotation.x=0},splash:(e,t=24,n=1)=>de(e.x,e.y,e.z,t,x8[w].dust,n),sparkle:e=>de(e.x,e.y-.1,e.z,8,[1,.75,.15],.6),shake:e=>{j=e}}}var nx,rx,ix,ax,ox=!0,sx={freq:700,q:.4};function cx(){if(nx){nx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;nx=new e,rx=nx.createGain(),rx.gain.value=ox?.6:0,rx.connect(nx.destination);let t=nx.sampleRate*3,n=nx.createBuffer(1,t,nx.sampleRate),r=n.getChannelData(0),i=0;for(let e=0;e<t;e++)i=i*.97+(Math.random()*2-1)*.03,r[e]=i*6;for(let e=0;e<4e3;e++){let n=e/4e3;r[e]=r[e]*n+r[t-4e3+e]*(1-n)}let a=nx.createBufferSource();a.buffer=n,a.loop=!0,a.loopEnd=(t-4e3)/nx.sampleRate;let o=ax=nx.createBiquadFilter();o.type=`bandpass`,o.frequency.value=sx.freq,o.Q.value=sx.q,ix=nx.createGain(),ix.gain.value=0,a.connect(o).connect(ix).connect(rx),a.start()}function lx(e){nx&&(e?nx.suspend():nx.resume())}function ux(e){ix&&ix.gain.setTargetAtTime(e,nx.currentTime,.12)}function dx(e,t,n,r,i,a=0){if(!nx)return;let o=nx.currentTime+a,s=nx.createOscillator(),c=nx.createGain();s.type=r,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+n),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+.008),c.gain.exponentialRampToValueAtTime(.001,o+n),s.connect(c).connect(rx),s.start(o),s.stop(o+n+.02)}function fx(e,t,n){if(!nx)return;let r=Math.floor(nx.sampleRate*t),i=nx.createBuffer(1,r,nx.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=(Math.random()*2-1)*(1-e/r)**2;let o=nx.createBufferSource(),s=nx.createBiquadFilter(),c=nx.createGain();o.buffer=i,s.type=`bandpass`,s.frequency.value=e,s.Q.value=.7,c.gain.value=n,o.connect(s).connect(c).connect(rx),o.start()}var px=0,mx=0,hx={coin(){let e=performance.now();px=e-mx<450?Math.min(7,px+1):0,mx=e;let t=880*2**([0,2,4,7,9,12,14,16][px]/12);dx(t,t,.09,`triangle`,.22),dx(t*1.5,t*1.5,.22,`triangle`,.2,.06)},trick(){[784,988,1319].forEach((e,t)=>dx(e,e*1.02,.12,`triangle`,.18,t*.05))},rail(){fx(3800,.7,.5),dx(620,760,.5,`triangle`,.08)},buy(){[659,880,1319].forEach((e,t)=>dx(e,e,.16,`triangle`,.24,t*.07))},pick(){dx(520,700,.08,`triangle`,.16)},block(){dx(900,1500,.18,`sine`,.2),fx(1400,.3,.6)},jump(){dx(260,620,.22,`sine`,.28),fx(1800,.25,.3)},land(){fx(900,.4,.8)},hit(){dx(190,60,.35,`square`,.16),fx(500,.5,1)},launch(){dx(220,980,.4,`sine`,.3),fx(2200,.4,.4)},fire(){dx(210,48,.32,`sine`,.5),dx(900,140,.14,`square`,.07),fx(900,.3,1),fx(3200,.12,.4)},empty(){dx(240,200,.07,`square`,.06)},blast(){fx(700,.45,1),dx(320,70,.3,`triangle`,.3),dx(1320,1760,.2,`triangle`,.12,.05)},star(){dx(988,1480,.25,`triangle`,.2)},boss(){fx(5200,.9,.5),dx(110,82,.9,`sawtooth`,.1)},clear(){[523,659,784,1047].forEach((e,t)=>dx(e,e,.4,`triangle`,.24,t*.12))},wipeout(){[392,330,262].forEach((e,t)=>dx(e,e*.97,.35,`triangle`,.24,t*.16))}},gx=e=>document.getElementById(e),_x=[[`rider`,`Riders`,me],[`board`,`Boards`,he],[`outfit`,`Outfits`,ge],[`gear`,`Gear`,be]],vx={rider:`Riding`,board:`Riding`,outfit:`Wearing`},yx={storm:`Fast and steady in the air`},bx=`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-coin"/></svg>`,xx=`freestyle-shred-no-ads`;function Sx(e=Date.now){let t=0,n=-1/0;return{ran(){t++},due:()=>t>=2&&e()-n>=15e4,shown(){n=e()}}}function Cx(e=e=>Math.floor(Math.random()*e)){let t=6+e(4),n=6+e(4),r=t*n,i=[r+1+e(5),r-1-e(5)],a=e(3);return{text:`${t} × ${n}`,right:r,answers:[...i.slice(0,a),r,...i.slice(a)]}}globalThis.BircoCards=[{id:`stunt-world`,name:`Stunt World`,line:`3D car stunts: ramps, loops and 60 levels.`,play:`https://play.google.com/store/apps/details?id=com.birco.stuntworld`,appStore:null,website:`stuntworldgame.com`,kidSafe:!0,appleAge:null,icon:`data:image/webp;base64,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`},{id:`stunt-arena`,name:`Stunt Arena`,line:`Flip your truck across 12 stunt arenas.`,play:`https://play.google.com/store/apps/details?id=com.birco.stuntarena`,appStore:null,website:`stuntarenagame.com`,kidSafe:!0,appleAge:null,icon:`data:image/webp;base64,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`},{id:`freestyle-shred`,name:`Freestyle Shred`,line:`Skate, snow and surf tricks in 3D.`,play:`https://play.google.com/store/apps/details?id=com.birco.freestyleshred`,appStore:null,website:`freestyleshred.com`,kidSafe:!0,appleAge:null,icon:`data:image/webp;base64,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`},{id:`throttle-send`,name:`Throttle Send`,line:`Freestyle motocross in 12 arenas.`,play:`https://play.google.com/store/apps/details?id=com.birco.throttlesend`,appStore:null,website:null,kidSafe:!0,appleAge:null,icon:`data:image/webp;base64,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`},{id:`shred-world`,name:`Shred World`,line:`Surf, snowboard and skate on a trip round the world.`,play:`https://play.google.com/store/apps/details?id=com.birco.shredworld`,appStore:null,website:`shredworldgame.com`,kidSafe:!0,appleAge:null,icon:`data:image/webp;base64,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`},{id:`chains-and-treads`,name:`Chains and Treads`,line:`3D mountain bike trails, 60 levels.`,play:`https://play.google.com/store/apps/details?id=com.birco.chainsandtreads`,appStore:null,website:`chainsandtreads.com`,kidSafe:!1,appleAge:null,icon:`data:image/webp;base64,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`},{id:`cash-diamond`,name:`Cash Diamond`,line:`Cartoon baseball. Every hit earns game cash.`,play:`https://play.google.com/store/apps/details?id=com.birco.cashdiamond`,appStore:`https://apps.apple.com/us/app/cash-diamond/id6828503020`,website:null,kidSafe:!0,appleAge:4,icon:`data:image/webp;base64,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`},{id:`smash-yard`,name:`Smash Yard`,line:`Backyard brawler: fight bots or a friend.`,play:`https://play.google.com/store/apps/details?id=com.birco.smashyard`,appStore:`https://apps.apple.com/us/app/smash-yard-backyard-brawl/id6835434236`,website:null,kidSafe:!0,appleAge:9,icon:`data:image/webp;base64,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`},{id:`knockout-zoo`,name:`Knockout Zoo`,line:`Humans vs. beasts arcade boxing.`,play:`https://play.google.com/store/apps/details?id=com.birco.knockoutzoo`,appStore:`https://apps.apple.com/us/app/knockout-zoo-arcade-boxing/id6828700996`,website:null,kidSafe:!1,appleAge:12,icon:`data:image/webp;base64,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`},{id:`arcade-drive`,name:`Blast Buggies`,line:`Car combat down desert highways.`,play:`https://play.google.com/store/apps/details?id=com.birco.arcade.drive`,appStore:`https://apps.apple.com/us/app/blast-buggies/id6835275232`,website:null,kidSafe:!1,appleAge:12,icon:`data:image/webp;base64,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`},{id:`fampilio`,name:`Fampilio`,line:`Your family's week in one calendar.`,play:`https://play.google.com/store/apps/details?id=com.birco.fampilio`,appStore:`https://apps.apple.com/us/app/fampilio-family-organizer/id6822983632`,website:`fampilio.com`,kidSafe:!1,appleAge:4,icon:`data:image/webp;base64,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`},{id:`shopnav`,name:`ShopNav`,line:`See what your grocery list costs at nearby stores.`,play:`https://play.google.com/store/apps/details?id=com.birco.shopnav`,appStore:`https://apps.apple.com/us/app/shopnav/id6821639576`,website:`shopnavapp.com`,kidSafe:!1,appleAge:4,icon:`data:image/webp;base64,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`},{id:`sword-of-the-spirit`,name:`Sword of the Spirit`,line:`Bible adventure for kids: verses and trivia.`,play:`https://play.google.com/store/apps/details?id=com.birco.swordofthespirit`,appStore:`https://apps.apple.com/us/app/sword-of-the-spirit-kids/id6829037798`,website:null,kidSafe:!0,appleAge:9,icon:`data:image/webp;base64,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`},{id:`robo-recess`,name:`Robo Recess`,line:`Math adventure for kindergarten to grade 4.`,play:`https://play.google.com/store/apps/details?id=com.birco.roborecess`,appStore:`https://apps.apple.com/us/app/robo-recess-math-adventure/id6842779955`,website:null,kidSafe:!0,appleAge:9,icon:`data:image/webp;base64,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`}],(()=>{function e(e=globalThis.navigator,t=globalThis.Capacitor){let n=t?.getPlatform?.();if(n===`ios`||n===`android`)return n;let r=e?.userAgent||``;return/iPhone|iPad|iPod/.test(r)||/Macintosh/.test(r)&&e.maxTouchPoints>1?`ios`:/Android/.test(r)?`android`:`desktop`}function t(e,{game:t,platform:n,kids:r=!1,appleAge:i=null}){return e.filter(e=>e.id===t||r&&!e.kidSafe?!1:n===`desktop`?!r&&!!e.website:n===`android`?!!e.play:e.appStore?!r||i!==null&&e.appleAge!==null&&e.appleAge<=i:!1)}function n(e,t,n){if(t===`ios`)return{href:e.appStore,label:`Get it on the App Store`};if(t!==`android`)return null;let r=encodeURIComponent(`utm_source=${n}&utm_medium=app&utm_campaign=crosspromo`);return{href:`${e.play}&referrer=${r}`,label:`Get it on Google Play`}}globalThis.BircoBetween={create:function({game:r,email:i,kids:a=!1,appleAge:o=null,ask:s=null,platform:c=e(),cards:l=globalThis.BircoCards||[],box:u=globalThis.localStorage,doc:d=globalThis.document}){let f=`birco-between`,p={next:0},m=null;try{p={...p,...JSON.parse(u.getItem(f)||`{}`)}}catch{}let h=()=>{try{u.setItem(f,JSON.stringify(p))}catch{}},g=()=>t(l,{game:r,platform:c,kids:a,appleAge:o}).filter(e=>!a||c===`desktop`||s),_=(e,t,n)=>{let r=d.createElement(e);return t&&(r.textContent=t),n&&(r.style.cssText=n),r};return{show:async function(e=null){if(m)return!1;if(e){let t=!1;try{t=await e()}catch{}if(t)return!0}let t=g();if(!t.length)return!1;let o=t[p.next%t.length];return p={next:p.next+1},h(),function(e){return new Promise(t=>{let o=_(`div`,``,`position:fixed;inset:0;z-index:2147483000;display:flex;overflow:auto;background:rgba(4,8,20,.88);padding:calc(env(safe-area-inset-top, 0px) + 12px) 12px calc(env(safe-area-inset-bottom, 0px) + 12px);font-family:system-ui,sans-serif;touch-action:manipulation`);o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-modal`,`true`),o.setAttribute(`aria-label`,`Ad from BIRCO`),o.dataset.bircoBetween=e.id;let l=_(`div`,``,`position:relative;margin:auto;width:min(100%,420px);box-sizing:border-box;padding:min(16px,3vh) 20px min(12px,2vh);border-radius:18px;background:#fff;color:#111827;text-align:center;text-transform:none;letter-spacing:normal;text-shadow:none`),u=_(`p`,`Ad · From BIRCO`,`margin:0 48px min(10px,1vh) 0;text-align:left;font-size:13px;line-height:32px;color:#4b5563`),f=_(`button`,`×`,`position:absolute;top:8px;right:8px;width:48px;height:48px;border:0;border-radius:50%;background:#e5e7eb;color:#111827;font:400 30px/48px system-ui,sans-serif;padding:0;cursor:pointer`);f.type=`button`,f.setAttribute(`aria-label`,`Close`);let p=_(`img`,``,`width:min(96px,16vh);height:min(96px,16vh);border-radius:22%;display:block;margin:min(6px,1vh) auto min(10px,2vh)`);p.src=e.icon,p.alt=``,l.append(u,f,p,_(`h2`,e.name,`margin:0 0 4px;font:700 24px/1.15 system-ui,sans-serif;color:#111827;text-transform:none`),_(`p`,e.line,`margin:0 0 min(14px,2.5vh);font-size:16px;line-height:1.35`));let h=n(e,c,r);if(h){let e=`display:block;box-sizing:border-box;width:100%;min-height:48px;padding:13px 10px;border:0;border-radius:12px;background:#1d4ed8;color:#fff;font:700 17px/22px system-ui,sans-serif;text-decoration:none;cursor:pointer`,t=()=>{let e=_(`a`);e.href=h.href,e.target=`_blank`,e.rel=`noopener`,d.body.append(e),e.click(),e.remove()};if(a){let n=_(`button`,h.label,e);n.type=`button`,n.onclick=()=>{y(),s(t)},l.append(n)}else{let t=_(`a`,h.label,e);t.href=h.href,t.target=`_blank`,t.rel=`noopener`,l.append(t)}}e.website&&!a&&l.append(_(`p`,e.website,`margin:10px 0 0;font-size:15px;color:#374151;user-select:text;-webkit-user-select:text`));let g=_(`button`,`Report this ad`,`display:block;margin:6px auto 0;min-height:36px;border:0;background:none;color:#4b5563;font:400 13px system-ui,sans-serif;text-decoration:underline;cursor:pointer`);g.type=`button`,g.onclick=()=>{g.replaceWith(_(`p`,`To report this ad, write to ${i}`,`margin:10px 0 4px;font-size:13px;color:#374151;user-select:text;-webkit-user-select:text`))},l.append(g),o.append(l);let v=e=>{e.key===`Escape`&&y(),e.key!==`Tab`&&e.key!==`Enter`&&e.key!==` `&&e.stopPropagation()};function y(){m&&(m=null,d.removeEventListener(`keydown`,v,!0),o.remove(),t(!0))}f.onclick=y,m=y,d.addEventListener(`keydown`,v,!0),d.body.append(o),f.focus({preventScroll:!0})})}(o)},close:()=>m?(m(),!0):!1,get open(){return!!m},products:g}},eligible:t,linkFor:n,platformOf:e}})();var Q=e=>document.getElementById(e),wx=Q(`stage`),Tx=Q(`game`),Ex=matchMedia(`(pointer: coarse)`).matches,e5=Ex?`Stick to steer. Jump, then tap Grab or Spin: once, twice, three times or both. Hold the stick up, down, left or right for more tricks. They work on rails, walls and flat ground too.`:`Arrows or WASD to ride, Space jumps. G and H are Grab and Spin: tap once, twice, three times or both, with an arrow held for more tricks.`;Q(`how`).textContent=e5;var t5=function(e=globalThis.localStorage){try{return Se(JSON.parse(e.getItem(ve)))}catch{return Se(null)}}(),n5=fe[z(t5)-1],r5=null,i5=null,$=null,a5=`title`,o5=0,s5=0,c5=`title`,l5=1,u5=0,d5=0,f5=0,p5=0,m5=0,h5=function({panel:e,home:t,tap:n,quiet:r,card:i=null,store:a=globalThis.BircoStore,box:o=globalThis.localStorage,clock:s}){let c=Sx(s),l=!1,u=!1,d=e=>{l=e;try{e?o.setItem(xx,`1`):o.removeItem(xx)}catch{}return e};try{l=o.getItem(xx)===`1`}catch{}let f=(n,r)=>e({title:n,text:r,main:[`OK`,t]});async function p(){if(l){f(`No ads`,`You own this. Thank you!`);return}e({title:`No ads`,text:`Asking the store.`,main:[`Back`,t]});let n={};p.turn=n;let r=null;try{r=await a.full.price()}catch{}if(p.turn!==n||!p.open())return;let i=[`Restore purchase`,()=>h(async()=>{m(`Asking the store.`);try{f(...d(await a.full.restore())?[`No ads`,`Your purchase is back. Thank you!`]:[`Nothing to restore`,`This store account has not bought No ads yet.`])}catch{f(`Not restored`,`The store could not be reached. Try again in a moment.`)}})];e(r?{title:`No ads`,text:`Pay ${r} once and all ads are gone for good. You still get the extra coins after each run, without watching anything.`,main:[`Buy for ${r}`,()=>h(g)],alt:i,third:[`Not now`,t]}:{title:`No ads`,text:`The store could not be reached. Check your connection and try again.`,main:[`Back`,t],alt:i})}let m=t=>e({title:`No ads`,text:t});function h(t){let n=Cx(),r=e=>[String(e),e===n.right?t:()=>f(`Not quite`,`Please ask a grown-up to help.`)];e({title:`Ask a grown-up`,text:`What is ${n.text}?`,main:r(n.answers[0]),alt:r(n.answers[1]),third:r(n.answers[2])})}async function g(){m(`Waiting for the store.`);let e=!1;try{e=await a.full.buy()}catch{try{e=await a.full.owned()}catch{}}e?(d(!0),f(`No ads`,`All ads are gone. Thank you!`)):f(`Nothing bought`,`You have not been charged. If a payment is still being checked, it is added the next time the game starts.`)}return{on:!!a,begin:async function(e){if(a){try{d(await a.full.owned())}catch{}e(),l||(await a.ads.start(),e())}},between:async function(){if(c.ran(),!(a||i)||l||!c.due())return!1;let e=a?()=>a.ads.between():null;r(!0);let t=!1;try{t=i?await i.show(e):await e()}catch{}return r(!1),t&&c.shown(),t},offer:function(e,t,i){if(!a||t<1||!(l||a.ads.available()))return;e.hidden=!1,e.disabled=!1,e.textContent=l?`Take ${t} more coins`:`Watch an ad: +${t} coins`;let o=String(s?.()??performance.now());e.dataset.run=o,e.onclick=async()=>{if(u)return;u=!0,n(),e.disabled=!0;let s=l;if(!l){r(!0);try{s=await a.ads.show()}catch{s=!1}r(!1)}u=!1,s&&(i(t),l||c.shown()),e.dataset.run===o&&(e.textContent=s?`+${t} more coins`:`No ad right now. Try again`,e.disabled=s)}},shop:p,closeCard:()=>!!i?.close(),get mine(){return l},privacy:()=>a?.ads.privacyRequired()&&!l?()=>a.ads.privacyOptions():null}}({card:globalThis.BircoBetween.create({game:`freestyle-shred`,email:`support@bircoinc.com`}),store:globalThis.BircoStore,panel:({title:e,text:t=``,main:n,alt:r,third:i})=>S5({title:e,text:t,main:n?.[0],onMain:n?.[1],alt:r?.[0],onAlt:r?.[1],third:i}),home:()=>E5(),tap:()=>{cx(),hx.pick()},quiet:e=>lx(e)}),g5=e=>`<svg viewBox="0 0 24 24"${e?` class="on"`:``}><use href="#i-star"/></svg>`,_5=e=>e.toLocaleString(`en-US`);function v5(e){let t=Q(`call`);t.textContent=e,t.classList.remove(`show`),t.offsetWidth,t.classList.add(`show`)}function y5(e,t=!1,n=!1){let r=Q(`pop`);r.textContent=e,r.classList.toggle(`small`,t),r.classList.toggle(`bad`,n),r.classList.remove(`show`),r.offsetWidth,r.classList.add(`show`)}function b5(){let e=innerWidth,t=innerHeight,n=(a5===`locker`||a5===`map`)&&e>t*1.1;document.body.classList.toggle(`beside`,n);let r=a5===`map`&&!n?Math.round(Q(`sheet`).getBoundingClientRect().top)+24:t,i=n?Math.round(e*.4):e;Object.assign(wx.style,{left:0,width:`${i}px`,height:`${r}px`});let a=a5===`locker`||a5===`map`||a5===`play`?0:Math.max(0,Math.round((e-t)/2));document.body.classList.toggle(`side`,a>=130&&t<=520),document.body.style.setProperty(`--gap`,`${a}px`),r5?.resize(i,r,devicePixelRatio||1,l5,a5===`play`&&t>i?Math.round(t*.08):0)}function x5(e){Q(`tricklist`).hidden=!0,e!==`play`&&(Q(`call`).classList.remove(`show`),Q(`pop`).classList.remove(`show`)),a5=e,document.body.dataset.screen=e,h5.draw?.(),Q(`title`).hidden=e!==`title`,Q(`hud`).hidden=!(e===`play`||e===`panel`&&$&&!$.over),Q(`pad`).hidden=e!==`play`,Q(`sound`).hidden=e===`panel`&&!(!$||$.over),Q(`map`).hidden=e!==`map`,Q(`locker`).hidden=e!==`locker`,Q(`panel`).hidden=e!==`panel`,b5()}function S5({title:e,text:t,stars:n,score:r,rows:i,main:a,alt:o,onMain:s,onAlt:c,third:l,shop:u=!1,tricks:d=!1}){let f=Q(`panel-extra`);f.hidden=!0,delete f.dataset.run,Q(`panel-main`).hidden=!a,Q(`panel-alt`).hidden=!o,Q(`panel-third`).hidden=!l,Q(`panel-third`).textContent=l?.[0]??``,Q(`panel-third`).onclick=l?.[1]??null,Q(`panel-shop`).hidden=!u,Q(`panel-tricks`).hidden=!d,Q(`panel-title`).textContent=e,Q(`panel-text`).textContent=t,Q(`panel-score`).hidden=!r,Q(`panel-score`).innerHTML=r??``,Q(`panel-stars`).hidden=n===void 0,Q(`panel-stars`).innerHTML=[1,2,3].map(e=>`<svg viewBox="0 0 24 24"${e<=n?``:` class="lost"`}><use href="#i-star"/></svg>`).join(``),n!==void 0&&Q(`panel-stars`).setAttribute(`aria-label`,`${n} of 3 stars`),Q(`panel-standings`).hidden=!i,Q(`panel-standings`).replaceChildren(...(i??[]).map(e=>{let t=document.createElement(`li`);e.you&&(t.className=`you`);let n=document.createElement(`span`);return n.textContent=e.you?`You`:_e(me,e.id).name,t.append(n,_5(e.score)),t})),Q(`panel-main`).textContent=a,Q(`panel-alt`).textContent=o,Q(`panel-main`).onclick=s,Q(`panel-alt`).onclick=c,x5(`panel`),Q(`panel-main`).focus({preventScroll:!0})}async function C5(){let e=function(e,t,n){let r=function(e,t){let n=1+t*.15;return{...e,size:e.turn?{...e.size,R:e.size.R+t*.5}:e.size,ramps:e.ramps.map(e=>({...e,H:e.H*n}))}}(g[e],n),i=function(e){let t=e%0x7fffffff||1,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<6;e++)n();return n}(500+n*71+Object.keys(g).indexOf(e)*131),a={place:e,sport:t,round:n,size:r.size,seconds:u[n],start:{x:0,z:r.size.HZ-9,turn:r.turn??0},rails:r.rails.map(e=>({...e})),ramps:(t===`surf`?r.ramps.map(_).map(v):r.ramps).map(e=>({...e})),blocks:[],coins:[]},o=(e,t,n)=>Math.hypot(e-a.start.x,t-a.start.z)>9&&y(a,e,t).d>a.size.R+1.5&&a.ramps.every(r=>{let[i,a]=s(r,e,t);return i<-4||i>r.L+4||Math.abs(a)>r.W/2+n})&&a.rails.every(r=>{let i=r.bx-r.ax,a=r.bz-r.az,o=d(((e-r.ax)*i+(t-r.az)*a)/(i*i+a*a),0,1);return Math.hypot(e-r.ax-i*o,t-r.az-a*o)>n+.8})&&a.blocks.every(n=>Math.hypot(e-n.x,t-n.z)>5);for(let e=0;e<400&&a.blocks.length<4+n*3;e++){let e=(i()*2-1)*(r.size.HX-6),n=(i()*2-1)*(r.size.HZ-8);o(e,n,1.6)&&a.blocks.push({kind:w[t][Math.floor(i()*3)],x:+e.toFixed(2),z:+n.toFixed(2),r:.6,h:1.1})}let l=(e,t,n)=>a.coins.push({x:e,y:t,z:n});for(let e of a.rails)for(let t of[.2,.5,.8])l(e.ax+(e.bx-e.ax)*t,e.top+.8,e.az+(e.bz-e.az)*t);for(let e of a.ramps)if(e.type===`kick`)for(let t of[.8,2.6,4.4]){let[n,r]=c(e,e.L+t,0);y(a,n,r).d>1&&l(n,e.H+1.5-Math.abs(t-2.6)*.35,r)}for(let e=0;e<14;e++){let t=e/14*Math.PI*2,n=Math.cos(t)*(r.size.HX-7),i=Math.sin(t)*(r.size.HZ-9);l(n,C(a,n,i)+.8,i)}if(r.turn)for(let e of[-1,1])for(let t of[-16,-8,0,8,16])l(e*(r.size.HX-1.2),r.size.R+1.2,t);return a}(n5.place,t5.sport,n5.round);if(function(e){sx=e??sx,ax&&(ax.frequency.value=sx.freq,ax.Q.value=sx.q)}(y8(t5.sport).sound),!r5)return!1;try{return await r5.setArena(e)?(i5=e,!0):!1}catch(e){return console.error(e),Q(`map-ride`).textContent=`Try again`,!1}}function w5(){let e=z(t5),t=n5.n-1,n=t5.stars[t];Q(`stars`).textContent=t5.stars.reduce((e,t)=>e+t,0),Q(`level-name`).textContent=`Level ${n5.n}: ${I(n5,t5.sport)}`,Q(`level-text`).textContent=se(n5)||L(n5,t5.sport),Q(`level-best`).textContent=t5.best[t]?`Your best: ${_5(t5.best[t])}`:n5.n<fe.length?`Win 2 stars to reach Level ${n5.n+1}`:`The last level of the tournament`,Q(`level-goals`).innerHTML=n5.marks.map((e,t)=>`<li class="${t<n?`won`:``}">${[0,1,2].slice(0,t+1).map(()=>g5(!1)).join(``)} ${_5(e)}</li>`).join(``),Q(`levels`).innerHTML=fe.map(t=>{let n=t.n>e,r=t5.stars[t.n-1];return`<button data-n="${t.n}" aria-pressed="${t===n5}" aria-label="${I(t,t5.sport)}${n?`, locked`:`, ${r} of 3 stars`}"${n?` disabled`:``}><b>${t.n}</b>${n?`<svg class="lock" viewBox="0 0 24 24"><use href="#i-lock"/></svg>`:``}<span>${[1,2,3].map(e=>g5(e<=r)).join(``)}</span></button>`}).join(``);for(let e of Q(`sports`).children)e.setAttribute(`aria-pressed`,e.dataset.sport===t5.sport);Q(`map-ride`).textContent=`Ride`,Q(`levels`).querySelector(`[aria-pressed="true"]`)?.scrollIntoView({inline:`center`,block:`nearest`})}function T5(){cx(),$=null,ux(.08),lx(!1),x5(`map`),w5(),b5(),C5()}Q(`levels`).onclick=e=>{let t=e.target.closest(`[data-n]`)?.dataset.n;t&&(n5=fe[t-1],hx.pick(),w5(),C5())},Q(`sports`).onclick=e=>{let t=e.target.closest(`[data-sport]`)?.dataset.sport;ye.includes(t)&&(t5.sport=t,Ce(t5),hx.pick(),w5(),C5())},Q(`map-ride`).onclick=()=>n7(),Q(`map-back`).onclick=()=>E5();function E5(){$=null,ux(0),x5(`title`)}function e7(){c5=a5===`title`?`title`:`map`,cx(),$=null,ux(0),x5(`locker`),C7.open()}var t7=!1;async function n7(){if(cx(),r5&&!t7&&(t7=!0,await C5().finally(()=>{t7=!1})&&($=new ne(i5,function(e){let t=he.find(t=>t.id===e.pick.board)??he[0],n=e.gear;return{speed:t.speed,turn:t.turn,air:t.air,quick:t.turn*(1+n.fins*.1),saves:n.helmet,guard:n.helmet,safe:1.8+n.vest*.6,magnet:[0,.45,.9,1.5][n.magnet],bonus:t.bonus??1}}(t5)),f7.clear(),_7(),f5=0,p5=m5=0,lx(!1),ux(.25),Q(`coin-count`).textContent=0,Q(`points`).textContent=0,Q(`combo`).hidden=!0,Q(`clock`).classList.remove(`low`),x5(`play`),r7(),Q(`pause`).blur(),v5(`Level ${n5.n}`),Ex))){let e=$;setTimeout(()=>{$===e&&a5===`play`&&y5(`Jump, then tap Grab or Spin. Pause to see every trick.`,!0)},2200)}}function r7(){let e=Math.ceil($.left);Q(`clock`).textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`,Q(`clock`).classList.toggle(`low`,e<=10),Q(`fill`).style.transform=`scaleX(${1-$.left/$.seconds})`,Q(`points`).textContent=_5($.score),Q(`combo`).hidden=$.combo<2,Q(`combo`).textContent=`x${$.combo}`,Q(`coin-count`).textContent=$.coins;let t=pe(n5,$.score);Q(`next-star`).textContent=t<3?`${`★`.repeat(t+1)} at ${_5(n5.marks[t])}`:`★★★ won`}var i7={jump:e=>{hx.jump(),r5.splash($,16,.8),y5(e.name,!0)},move:e=>{hx.pick(),y5(e.name,!0)},launch:()=>{hx.launch(),r5.splash($,24,1.2),$.clean||y5(`Big air! Trick now`,!0)},land:e=>{hx.land(),r5.splash($,e.big?60:24,e.big?1.6:.9),e.big&&r5.shake(.35)},air:e=>y5(`Big air +${_5(e.points)}`,!0),bump:()=>{hx.block(),r5.shake(.4)},trick:e=>{hx.trick(),m5=.8,y5(`${e.name} +${_5(e.points)}`,$.combo>2)},save:()=>{hx.block(),y5(`Helmet save!`)},block:()=>{hx.block(),r5.shake(.6),r5.splash($,30,1.1),y5(`Helmet save!`)},bail:()=>{hx.hit(),p5=1,r5.shake(1),r5.splash($,40,1.4),y5(`Bail! Finish tricks before you land`,!0,!0),navigator.vibrate?.(60)},hit:()=>{hx.hit(),p5=1,r5.shake(1),r5.splash($,40,1.3),y5(`Crash! Combo lost`,!0,!0),navigator.vibrate?.(60)},rail:()=>{hx.rail(),r5.shake(.2)},grind:e=>y5(`${e.name} +${_5(e.points)}`,!0),coin:e=>{hx.coin(),r5.sparkle(e.item)},clear:()=>{hx.clear(),v5(`Time!`),setTimeout(a7,1100)}};async function a7(){if(!$?.over||$.banked)return;$.banked=!0,ux(.08);let e=$,t=n5,{stars:n,coins:r,record:i,opened:a}=function(e,t,n){let r=t.n-1,i=pe(t,n.score),a=Math.max(0,i-e.stars[r]),o=z(e),s=Math.round((n.coins+Math.floor(n.score/250))*n.kit.bonus)+a*25,c=n.score>e.best[r];e.stars[r]=Math.max(e.stars[r],i),c&&(e.best[r]=n.score);let l=z(e)>o,u=s+(l?100:0);return e.coins=xe(e.coins+u,1e6),{stars:i,fresh:a,coins:u,record:c,opened:l}}(t5,t,e);if(Ce(t5),await h5.between(),$!==e)return;let o=function(e,t,n){let[r,i,a]=e.marks,o=[`maya`,`malik`,`mei`,`finn`,`amara`,`leo`,`priya`,`jin`,`ruby`,`manu`,`zuri`,`skye`,`kai`,`june`].filter(e=>e!==n);return[...[a*.96,i*.97,r*1.2,r*.7].map((t,n)=>({id:o[(e.n*3+n*5)%o.length],score:Math.round(t/5)*5})),{id:n,score:t,you:!0}].sort((e,t)=>t.score-e.score||(t.you?1:-1))}(t,e.score,t5.pick.rider),s=o.findIndex(e=>e.you)+1,c=he.find(e=>we(t5,`board`,e)!==null),l=c?t5.coins>=c.price?` You can buy the ${c.name} board now!`:` ${c.price-t5.coins} more for the ${c.name} board.`:``,u=z(t5),d=2-t5.stars[t.n-1],f=t.n===fe.length,p=u>t.n||f||d<=0?``:` Win ${d} more ${d===1?`star`:`stars`} to reach Level ${t.n+1}.`,m=fe[t.n],h=a&&m,g=h?` Level ${m.n} is open: ${I(m,t5.sport)}. ${se(m)||L(m,t5.sport)} Level bonus: 100 coins.`:``,_=!f&&u>t.n;S5({title:h?`Level up!`:s===1?`You won!`:s<=3?`${[``,`1st`,`2nd`,`3rd`][s]} place`:n?`${s}th place`:`Keep at it!`,stars:n,score:`${_5(e.score)} points${i?`<small>New best!</small>`:``}`,text:`You earned ${r} coins.${g||p||l}`,rows:o,shop:!0,main:_?`Next level`:`Ride again`,alt:_?`Ride again`:`Tournament`,onMain:()=>{_&&(n5=fe[t.n],$=null),n7()},onAlt:()=>{_?n7():T5()}}),h5.offer(Q(`panel-extra`),r,e=>{t5.coins=Math.min(1e6,t5.coins+e),Ce(t5)});for(let e=0;e<n;e++)setTimeout(hx.star,e*200)}var o7={c:``,u:`↑`,d:`↓`,l:`←`,r:`→`},s7={air:`In the air (jump first)`,rail:`On a rail`,ground:`On the ground`,lip:`High on a wall`},c7={G:`Grab`,GG:`Grab ×2`,GGG:`Grab ×3`,S:`Spin`,SS:`Spin ×2`,SSS:`Spin ×3`,B:`Grab + Spin`};function l7(){let e=(e,t,n)=>{let r=document.createElement(e);return r.textContent=t,n&&(r.className=n),r},t=[e(`h3`,`Take-offs`),...Object.entries(O[t5.sport]).map(([e,t])=>n(`Jump ${o7[e]}`,t))];function n(t,n){let r=e(`p`,``,`trick-row`);return r.append(e(`b`,t),e(`span`,n)),r}for(let[r,i]of Object.entries(s7)){let a=D[t5.sport][r];if(a){t.push(e(`h3`,i));for(let[e,r]of Object.entries(a))for(let[i,a]of Object.entries(r))t.push(n(`${c7[e]} ${o7[i]}`,a.name))}}Q(`trick-list`).replaceChildren(...t),Q(`tricklist`).hidden=!1,Q(`trick-list`).scrollTop=0,Q(`trick-close`).focus({preventScroll:!0})}Q(`trick-close`).onclick=()=>{Q(`tricklist`).hidden=!0};for(let e of[`map-tricks`,`panel-tricks`])Q(e).onclick=l7;function u7(){a5===`play`&&$&&!$.over&&(lx(!0),f7.clear(),_7(),S5({title:`Paused`,text:e5,tricks:!0,main:`Keep riding`,alt:`Quit the run`,onMain:()=>{lx(!1),x5(`play`)},onAlt:T5}))}function d7(e){requestAnimationFrame(d7);let t=e-s5||0,n=Math.min(.05,t/1e3);s5=e,a5===`play`&&function(e){e>250||document.hidden?u5=d5=0:(u5++,d5+=e,u5<45||(d5/u5>21&&l5>.5&&(l5=Math.max(.5,l5-.17),b5()),u5=d5=0))}(t),function(e){if(o5+=e,p5=Math.max(0,p5-e*1.6),m5=Math.max(0,m5-e),$&&!$.over&&a5===`play`){{let e=e=>+!!f7.has(e),t=e=>Math.abs(e)<.16?0:e;$.steer=t(p7.x)||e(`right`)-e(`left`),$.throttle=t(p7.y)||e(`up`)-e(`down`)}for(let t of $.step(e))i7[t.type]?.(t);r7(),$.left<=10&&!f5&&(f5=1,v5(`10 seconds!`))}}(n),function(e){if(!r5||!i5||a5===`title`)return;if(a5===`locker`)return r5.showcase(C7.view(e),o5,e);let t=a5===`panel`&&$&&!$.over;r5.frame($,o5,t?0:e,{hurt:p5,cheer:m5})}(n)}var f7=new Set,p7={id:null,x:0,y:0,cx:0,cy:0},m7=52,h7=()=>a5===`play`&&$&&!$.over;function g7(){Q(`knob`).style.transform=`translate(${p7.x*m7}px, ${-p7.y*m7}px)`}function _7(){p7.id=null,p7.x=p7.y=0,g7(),Q(`stick`).style.transform=``}function v7(e){let t=(e.clientX-p7.cx)/m7,n=-(e.clientY-p7.cy)/m7,r=Math.max(1,Math.hypot(t,n));p7.x=t/r,p7.y=n/r,g7()}addEventListener(`pointerdown`,e=>{if(!h7()||p7.id!==null||e.target.closest?.(`button`)||e.clientX>innerWidth*.55)return;e.preventDefault(),p7.id=e.pointerId;let t=Q(`stick`).getBoundingClientRect(),n=t.left+t.width/2,r=t.top+t.height/2,i=Math.hypot(e.clientX-n,e.clientY-r)<t.width;p7.cx=i?n:e.clientX,p7.cy=i?r:e.clientY,i||(Q(`stick`).style.transform=`translate(${e.clientX-n}px, ${e.clientY-r}px)`),v7(e)}),addEventListener(`pointermove`,e=>{e.pointerId===p7.id&&v7(e)});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{e.pointerId===p7.id&&_7()});wx.addEventListener(`pointerdown`,e=>{a5===`locker`&&C7.grab(e)});var y7=function(){let e=null;return(t,n)=>{let r=e&&n-e.at<=.3,i=t===`l`?`G`:`S`,a=r?t===e.side&&e.press.length<3&&e.press!==`B`?e.press+i:t!==e.side&&e.press!==`B`?`B`:i:i,o=!!(r&&a!==i);return e={side:t,at:n,press:a},{press:a,more:o}}}();function b7(){let e=e=>+!!f7.has(e),t=p7.x||e(`right`)-e(`left`),n=p7.y||e(`up`)-e(`down`);return Math.max(Math.abs(t),Math.abs(n))<.55?`c`:Math.abs(t)>Math.abs(n)?t>0?`r`:`l`:n>0?`u`:`d`}function x7(e){if(!h7())return;if(e===`jump`)return $.jump(b7());let t=y7(e,o5);$.perform(t.press,b7(),t.more)}for(let e of Q(`pad`).querySelectorAll(`button`)){let t=e.dataset.side??e.id;e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.classList.add(`down`),x7(t)});for(let t of[`pointerup`,`pointercancel`,`pointerleave`])e.addEventListener(t,()=>e.classList.remove(`down`));e.addEventListener(`click`,e=>{e.detail===0&&x7(t)})}var S7={ArrowUp:`up`,KeyW:`up`,ArrowDown:`down`,KeyS:`down`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,Space:`jump`,KeyG:`l`,KeyH:`r`};addEventListener(`keydown`,e=>{if(!h7())return;if(e.code===`Escape`||e.code===`KeyP`)return u7();let t=S7[e.code];!t||e.code===`Space`&&e.target.closest?.(`button`)||(e.preventDefault(),[`up`,`down`,`left`,`right`].includes(t)?f7.add(t):e.repeat||x7(t))}),addEventListener(`keyup`,e=>f7.delete(S7[e.code])),addEventListener(`blur`,()=>{f7.clear(),_7()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(a5===`play`&&u7(),lx(!0)):a5!==`panel`&&lx(!1)}),document.addEventListener(`contextmenu`,e=>e.preventDefault()),Q(`pause`).onclick=u7;var C7=function({save:e,wear:t,onRide:n,onBack:r}){let i=`rider`,a={},o=0,s=0,c=null,l=()=>_x.find(e=>e[0]===i)[2],u=()=>_e(l(),a[i]??e.pick[i]),d=e=>{gx(`item-text`).textContent=e,gx(`item-text`).hidden=!e},f=0;async function p(){let n=++f,r=setTimeout(()=>{n===f&&i===`rider`&&d(`Getting ready`)},250);try{await t({...e.pick,...i===`gear`?{}:a,gear:i===`gear`?m():e.gear}),n===f&&i===`rider`&&d(``)}catch{n===f&&d(`This rider could not load. Check your connection and tap again.`)}finally{clearTimeout(r)}}let m=()=>{let t=u();return{...e.gear,[t.id]:Math.max(1,e.gear[t.id])}};function h(){let t=u(),n=we(e,i,t),r=i===`gear`;gx(`purse-count`).textContent=e.coins,gx(`tabs`).querySelectorAll(`button`).forEach(e=>{let t=e.dataset.tab===i;e.setAttribute(`aria-selected`,t),e.tabIndex=t?0:-1}),gx(`item-name`).textContent=t.name;let a=r?e.gear[t.id]:0;gx(`item-text`).textContent=r?t.does[Math.min(a,t.does.length-1)]:i===`board`&&yx[t.id]||(t.perk??``),gx(`item-text`).hidden=!gx(`item-text`).textContent,gx(`item-stats`).hidden=i!==`board`,gx(`item-stats`).innerHTML=i===`board`?[`Speed`,`Spin`,`Air`].map((e,n)=>`<div><dt>${e}</dt><dd aria-label="${t.bars[n]} of 5">${[1,2,3,4,5].map(e=>`<i${e<=t.bars[n]?` class="on"`:``}></i>`).join(``)}</dd></div>`).join(``):``;let o=gx(`item-buy`),s=n===null?0:n-e.coins;o.disabled=n===null||s>0,o.classList.toggle(`done`,n===null),o.innerHTML=n===null?r?`Full power`:vx[i]:s>0?`<small>${s} more</small>${bx}`:`${r&&a?`Upgrade`:`Buy`} ${bx}${n}`,o.setAttribute(`aria-label`,n===null?o.textContent:s>0?`You need ${s} more coins`:`${o.textContent.trim()} coins`),gx(`shelf`).innerHTML=l().map(n=>{let a=we(e,i,n),o=n.id===t.id,s=r?e.gear[n.id]:0,c=r?`<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${n.id}"/></svg>`:`<img src="/thumbs/${i}-${i===`board`?`${e.sport}-`:``}${n.id}.webp" alt="" width="160" height="160">`,l=r?`<span class="pips">${n.prices.map((e,t)=>`<i${t<s?` class="on"`:``}></i>`).join(``)}</span>`:a===null?e.pick[i]===n.id?`<span class="tag">${vx[i]}</span>`:`<span>Yours</span>`:`<span>${bx}${a}</span>`;return`<button data-id="${n.id}" aria-pressed="${o}" aria-label="${n.name}${a===null?``:`, ${a} coins`}">${c}${l}</button>`}).join(``)}gx(`tabs`).innerHTML=_x.map(([e,t])=>`<button role="tab" data-tab="${e}">${t}</button>`).join(``),gx(`tabs`).onclick=e=>{let t=e.target.closest(`[data-tab]`)?.dataset.tab;t&&t!==i&&(i=t,a={},o=0,hx.pick(),h(),p(),gx(`shelf`).scrollLeft=0)},gx(`tabs`).onkeydown=e=>{let t={ArrowRight:1,ArrowLeft:-1}[e.key];if(!t)return;let n=(_x.findIndex(e=>e[0]===i)+t+_x.length)%_x.length,r=gx(`tabs`).children[n];r.click(),r.focus()},gx(`shelf`).onclick=t=>{let n=t.target.closest(`[data-id]`)?.dataset.id;if(!n)return;let r=_e(l(),n),o=gx(`shelf`).scrollLeft;a={[i]:n},i!==`gear`&&we(e,i,r)===null&&(e.pick[i]=n,Ce(e)),hx.pick(),h(),p(),gx(`shelf`).scrollLeft=o,gx(`shelf`).querySelector(`[data-id="${n}"]`).focus({preventScroll:!0})},gx(`item-buy`).onclick=()=>{let t=gx(`shelf`).scrollLeft;(function(e,t,n){let r=we(e,t,n);return r===null||r>e.coins?!1:(e.coins-=r,t===`gear`?e.gear[n.id]++:(e.owned[t].push(n.id),e.pick[t]=n.id),!0)})(e,i,u())&&(Ce(e),hx.buy(),h(),p(),gx(`shelf`).scrollLeft=t,gx(`purse`).classList.remove(`spent`),gx(`purse`).offsetWidth,gx(`purse`).classList.add(`spent`))};let g=n=>()=>{a={},c=null,t({...e.pick,gear:e.gear}),n()};gx(`ride`).onclick=g(n),gx(`locker-back`).onclick=g(r),addEventListener(`pointermove`,e=>{c?.id===e.pointerId&&(o=c.spin+(e.clientX-c.x)*.012,s=0)});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{c?.id===e.pointerId&&(c=null)});return{open(){i=`rider`,a={},o=s=0,h(),p(),gx(`shelf`).querySelector(`[aria-pressed="true"]`).scrollIntoView({inline:`center`,block:`nearest`})},grab(e){c={id:e.pointerId,x:e.clientX,spin:o}},view(e){s+=e;let t=document.body.classList.contains(`beside`),n=gx(`locker-top`).getBoundingClientRect().bottom+(t?-34:0);return{tab:i,spin:o+Math.sin(s*.7)*.35,y0:n,y1:(t?innerHeight:gx(`counter`).getBoundingClientRect().top)-12}}}}({save:t5,wear:e=>r5?.wear(e),onRide:()=>c5===`title`?T5():n7(),onBack:()=>c5===`title`?E5():T5()});Q(`play`).onclick=T5;for(let e of[`shop`,`panel-shop`,`map-shop`])Q(e).onclick=e7;var w7=!0;if(Q(`sound`).onclick=()=>{w7=!w7,function(e){ox=e,rx&&rx.gain.setTargetAtTime(e?.6:0,nx.currentTime,.03)}(w7),Q(`sound`).setAttribute(`aria-pressed`,w7)},addEventListener(`resize`,b5),b5(),h5.on){let e=document.createElement(`button`);e.id=`to-shop`,e.className=`second`,e.textContent=`No ads`,e.onclick=()=>{cx(),hx.pick(),h5.shop()},h5.shop.open=()=>a5===`panel`,Q(`shop`).after(e);let t=document.createElement(`button`);t.textContent=`Ad choices`,t.hidden=!0,document.querySelector(`.legal`).append(t),h5.draw=()=>{let n=h5.privacy();e.hidden=!h5.on||h5.mine,t.hidden=!n,t.onclick=n},h5.draw(),h5.begin(h5.draw)}window.shredBack=()=>{if(h5.closeCard())return!0;if(!Q(`tricklist`).hidden)Q(`trick-close`).click();else if(a5===`play`)u7();else if(a5===`locker`)Q(`locker-back`).click();else if(a5===`map`)E5();else if(a5===`panel`)$&&!$.over?Q(`panel-main`).click():$?T5():E5();else return!1;return!0},(async()=>{try{r5=await tx(Tx,{...t5.pick,gear:t5.gear}),b5(),await C5(),Q(`play`).textContent=`Play`,Q(`play`).disabled=!1,document.body.classList.add(`ready`),requestAnimationFrame(e=>{s5=e,d7(e)})}catch(e){console.error(e),Q(`play`).textContent=`Reload`,Q(`play`).disabled=!1,Q(`play`).onclick=()=>location.reload(),Q(`how`).textContent=`The game could not start on this device. Check your connection and reload.`}})();export{nm as $,pu as A,fa as At,Sd as B,i3 as C,om as Ct,T2 as D,cm as Dt,s4 as E,sm as Et,md as F,eo as G,mu as H,yd as I,xo as J,Ep as K,cf as L,uc as M,Ec as N,n4 as O,W as Ot,ag as P,Eu as Q,bd as R,a3 as S,fu as St,n3 as T,Sh as Tt,Te as U,xd as V,ti as W,vu as X,tm as Y,pg as Z,m3 as _,rs as _t,T6 as a,dl as at,o3 as b,am as bt,T3 as c,bo as ct,b3 as d,dd as dt,at as et,i6 as f,od as ft,r6 as g,Sr as gt,y3 as h,im as ht,w6 as i,Y as it,vd as j,ma as jt,i1 as k,G as kt,x3 as l,xf as lt,e6 as m,Ee as mt,e8 as n,xi as nt,eb as o,bm as ot,t6 as p,Si as pt,J as q,_b as r,_a as rt,u6 as s,vm as st,f8 as t,st as tt,C3 as u,rm as ut,E4 as v,gm as vt,e3 as w,vf as wt,C4 as x,_u as xt,f4 as y,Sf as yt,q as z};