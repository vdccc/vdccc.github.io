(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const lf={width:["jet","M13 26H19V21H13ZM16 17V5M11 17L4 8M21 17L28 8"],reach:["jet","M4 13H10V19H4ZM14 16H28M22 10L28 16L22 22M14 9H18M14 23H18"],force:["jet","M5 23A12 12 0 1 1 27 23M16 20L24 11M14 20A2 2 0 1 0 18 20A2 2 0 1 0 14 20M8 16H9M16 8V9"],tank:["jet","M11 8V4H21V8M7 8H25V27H7ZM7 18Q12 14 16 18T25 18"],reserve:["supply","M7 6H13V11L15 14V27H5V14L7 11ZM21 5V15M16 10H26M18 27H27"],refill:["jet","M16 5Q8 15 8 20A8 8 0 0 0 24 20Q24 15 16 5ZM12 19H20M16 15V23"],recycle:["jet","M6 13A10 10 0 0 1 24 10L26 13M26 7V13H20M26 19A10 10 0 0 1 8 22L6 19M6 25V19H12"],sprinkler:["works","M8 27H24M16 27V18M12 17H20M14 13Q9 4 4 12M18 13Q23 4 28 12M16 8V4"],barrier:["works","M4 10H28V20H4ZM7 20V26M25 20V26M6 20L13 10M13 20L20 10M20 20L27 10"],helper:["gear","M6 10H26V25H6ZM16 10V5M14 5H18M12 16V18M20 16V18M3 15V20M29 15V20"],permit:["works","M7 5H20L25 10V27H7ZM19 5V11H25M11 18L15 22L21 15"],economy:["works","M6 9C6 3 26 3 26 9S6 15 6 9V23C6 29 26 29 26 23V9M6 16C6 22 26 22 26 16"],rotor:["gear","M11 12H21L24 18L16 25L8 18ZM3 8H11M21 8H29M7 8V15M25 8V15M14 17H18"],ring:["gear","M5 16A11 11 0 1 0 27 16A11 11 0 1 0 5 16M11 16A5 5 0 1 0 21 16A5 5 0 1 0 11 16"],gate:["gear","M9 5H5V27H9M23 5H27V27H23M18 6L11 17H21L14 26"],coil:["gear","M4 16H9C9 5 24 5 24 12S8 20 8 13S23 5 23 16S8 27 8 20S23 13 23 16H28"],echo:["gear","M5 10Q1 16 5 22M10 7Q1 16 10 25M27 10Q31 16 27 22M22 7Q31 16 22 25M16 10L20 16L16 22L12 16Z"],rust:["gear","M16 3Q9 12 9 16A7 7 0 0 0 23 16Q23 12 16 3ZM13 16Q13 19 16 19M5 22L11 28H21L27 22M16 24V28"],kickturn:["jet","M26 23H13A8 8 0 0 1 13 7H23M18 2L23 7L18 12M4 23H8M5 28H14"],magnet:["gear","M5 6H12V17A4 4 0 0 0 20 17V6H27V17A11 11 0 0 1 5 17ZM5 11H12M20 11H27"],basin:["evolution","M4 14Q6 26 16 26T28 14M16 4V18M10 12L16 18L22 12M11 28H21"],surge:["evolution","M16 5L12 16H20L16 27M9 10Q4 16 9 22M23 10Q28 16 23 22"],wing:["evolution","M13 13H19V19L16 23L13 19ZM9 13L4 10L7 18L10 19M23 13L28 10L25 18L22 19M16 9V6"],patch:["supply","M12 5H20V12H27V20H20V27H12V20H5V12H12Z"],flush:["supply","M16 4Q8 14 8 19A8 8 0 0 0 24 19Q24 14 16 4ZM12 19Q12 23 16 23"],voucher:["supply","M4 8H28V13A3 3 0 0 0 28 19V24H4V19A3 3 0 0 0 4 13ZM19 8V11M19 15V17M19 21V24M9 16H14"]};function Op(i){return lf[i][1]}function hf(i,t){const[e,n]=lf[t];i.dataset.stamp=e;const s=document.createElement("span");s.className="part-stamp",s.setAttribute("aria-hidden","true");const r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.setAttribute("viewBox","0 0 32 32");const o=document.createElementNS(r.namespaceURI,"path");o.setAttribute("d",n),r.append(o),s.append(r),i.prepend(s)}class Bp{pause=document.querySelector("#pause-controls");spawn=document.getElementById("spawn-controls");run=null;dismissed=!1;constructor(t){const e=document.querySelector("#field-controls-guide").content;for(const n of document.querySelectorAll("[data-field-controls]")){const s=e.cloneNode(!0);if(n.dataset.fieldControls==="quick")for(const r of s.querySelectorAll("dl > div"))r.dataset.quick?r.querySelector("dd").textContent=r.dataset.quick:r.remove();n.append(s)}document.getElementById("dismiss-spawn-controls").addEventListener("click",()=>{this.dismissed=!0,this.spawn.hidden=!0,t()})}drawPause(t){this.pause.hidden=!t,this.pause.open=!1}drawSpawn(t,e){t!==this.run&&(this.run=t,this.dismissed=!1);const n=e&&!this.dismissed&&t?.phase==="prep"&&t.wave===1&&t.map.district==="croatia";this.spawn.hidden===n&&(this.spawn.hidden=!n)}}const kh=["performance","balanced","ultra"],uf={ultra:{maxDpr:2,pixels:43e5,effects:1},balanced:{maxDpr:1,pixels:2e6,effects:.57},performance:{maxDpr:.76,pixels:9e5,effects:.3}};function df(i){return i==="ultra"||i==="balanced"||i==="performance"?i:"auto"}function Hp(i,t,e,n){const{maxDpr:s,pixels:r}=uf[i];return Math.min(n,s,Math.sqrt(r/Math.max(1,t*e)))}class Vp{mode="auto";index=2;time=0;frames=0;slow=0;stableWindows=0;get tier(){return this.mode==="auto"?kh[this.index]:this.mode}select(t){t!==this.mode&&(this.mode=t,this.index=2,this.time=this.frames=this.slow=this.stableWindows=0)}sample(t){if(this.mode!=="auto"||t<=0||t>=.5||(this.time+=t,this.frames++,t>.025&&this.slow++,this.time<1.6))return;const e=this.time/this.frames,n=this.slow/this.frames;e>.023||n>.28?(this.index=Math.max(0,this.index-1),this.stableWindows=0):e<.018&&n<.06?(this.stableWindows++,this.stableWindows>=4&&(this.index=Math.min(kh.length-1,this.index+1),this.stableWindows=0)):this.stableWindows=0,this.time=this.frames=this.slow=0}}const Gp={croatia:{name:"Croatia",site:"Luka District",code:"HR–01"},europe:{name:"Central Europe",site:"Tram Quarter",code:"CE–02"},canada:{name:"Canada",site:"Northbank",code:"CA–03"}},ai={planter:{name:"Planter",cost:8,hp:34,description:"Absorbs nearby sludge and briefly blocks machines, but breaks easily."},barrier:{name:"Technical Debt",cost:6,hp:180,description:"Reinforced barricade that resists enemy strikes; expires when the shift ends."},sprinkler:{name:"Sprinkler",cost:18,hp:28,description:"Softens bots and cleans pavement. Clustered heads share one line and lose pressure."},tap:{name:"Field tap",cost:22,hp:38,description:"A backup tap that refills an idle hose automatically."}},Ic=300,Dc=Ic/4,Hr={width:{name:"Mist Conduct",description:"Widen the hose stream by 25%."},reach:{name:"Extended Jurisdiction",description:"Spray 1.5 m farther."},force:{name:"Water Under Pressure",description:"Increase knockback and saturation."},tank:{name:"Context Window",description:`Add ${Dc} L to your tank and refill the extra space.`},refill:{name:"Constitutional Plumbing",description:"Refill 40% faster."},recycle:{name:"Prompt Caching",description:"Use 12% less water per second of spraying."},sprinkler:{name:"Prompt Injection",description:"Adds a light sprinkler pulse every 9, 7, or 5 seconds at ranks 1–3."},barrier:{name:"Debt Restructuring",description:"Existing and new barricades and planters gain 40 HP."},helper:{name:"AGI Soon™",description:"Clanker field grants recharge faster."},permit:{name:"Hallucinated Permit",description:"Your next repair costs 4 CP instead of 10 CP."},economy:{name:"Token Economy",description:"Earn 2 extra CP at the end of each wave."},reserve:{name:"Reserve Rack",description:"Carry one more emergency bottle per rank."}},Ze=192,ye={courier:{cost:1,hp:18,speed:3.05,radius:.34,mass:.77,reward:2,hit:8},clerk:{cost:1,hp:20,speed:2.15,radius:.39,mass:1,reward:2,hit:11},sludge:{cost:1,hp:21,speed:1.65,radius:.46,mass:.8,reward:2,hit:8},dozer:{cost:4,hp:92,speed:1.35,radius:.62,mass:4,reward:6,hit:26},inspector:{cost:3,hp:45,speed:1.85,radius:.42,mass:1.3,reward:4,hit:19},drone:{cost:3,hp:32,speed:1.9,radius:.45,mass:1.2,reward:4,hit:11},replicator:{cost:6,hp:110,speed:1.05,radius:.66,mass:3.5,reward:8,hit:22},developer:{cost:5,hp:80,speed:1.42,radius:.63,mass:3.8,reward:7,hit:18},permit:{cost:0,hp:180,speed:1.05,radius:.87,mass:7,reward:16,hit:32},fund:{cost:0,hp:230,speed:1.15,radius:.97,mass:8,reward:18,hit:39},market:{cost:0,hp:345,speed:1.15,radius:1.05,mass:10,reward:26,hit:52}},Rr=1.1,ff=i=>i==="inspector"?.72:ye[i].mass>=4?.9:.45,zs={drone:{radius:1.35,windup:.85},developer:{radius:2.1,windup:1.55},permit:{radius:2.1,windup:1.35},fund:{radius:2.8,windup:1.15},market:{radius:3,windup:1.7}},Wp={permit:"The Permit Office is filing a claim. Spray it hard during the windup to shred the paperwork.",fund:"The Property Fund aims at where you were. Bait its buyout away from the neighborhood.",market:"The Housing Market opens its shutters after stamping. Dodge the stamp, then soak the core."},Xp={3:"permit",6:"fund",10:"market"},Qo={3:"Your hose now uses 15% more water per second. Procurement calls it extended streaming.",4:"Dispatch to the Tram Quarter. Upgrades and civic points carry over.",5:"One public tap has closed. The other remains on the municipal supply.",7:"Dispatch to Northbank. The old rail yard is now a construction zone.",9:"Barricade permits are revoked. Existing barriers lose HP during combat.",10:"The Housing Market is inbound. Hold at least one objective until the clock runs out."},qp=[{question:"How does this shit work?",answer:"Hold LMB to spray. Hold RMB and release Counterjet to shove clankers. Space fires Pulse. Buy defenses during prep. I can write your work order, but I cannot get the hose wet for you."},{question:"Why is my water gone?",answer:"Stop spraying beside an active blue tap to refill automatically. An empty tank still gives you a weak trickle. You're absolutely right. Water should not have a token limit."},{question:"Why are there more bots?",answer:"More units are budgeted each wave. A cleaner district earns more civic points but attracts more investment. I regret to inform you that your street has scaled."},{question:"Can I win?",answer:"Keep an objective standing through ten waves to complete the run. Rezoning still goes through. I can help draft an appeal, but not a lease."},{question:"Fix my build.",answer:"Put a barrier and a sprinkler near the objective, leaving a lane open. Use the pulse to buy time to refill. I have prepared a patch. Permission to turn on the tap?"}],Pr=256,Yp=[13982779,7519924,15181891,9545392,11233664,6982593,10663044,12884848];class Zp{parts=[];cache=[];next=0;clear(){for(;this.parts.length;)this.cache.push(this.parts.pop());this.next=0}shatter(t,e=0,n){let s=(t.livery^Math.imul(t.id,73244475))>>>0;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,o=ye[t.kind].radius,a=o>.8?9:o>.48?6:4,c=a+(e>=20?2:e>=3?1:0);for(let l=0;l<c;l++){let h;this.parts.length===Pr?h=this.parts[this.next++%Pr]:(h=this.cache.pop()??{},this.parts.push(h));const d=t.facing+(l+r()*.4)*Math.PI*2/c;h.shape=l>=a?1:l%3;const u=h.shape===1,f=(u?2:1.18)+r()*(u?3.2:2);h.x=h.originX=t.x+Math.sin(d)*o*.5,h.z=h.originZ=t.z+Math.cos(d)*o*.5,h.y=(t.kind==="drone"?1.15:.25)+r()*o;const g=u?.31:.18;h.vx=Math.sin(d)*f+Math.max(-3,Math.min(3,(t.vx??0)*g)),h.vz=Math.cos(d)*f+Math.max(-3,Math.min(3,(t.vz??0)*g)),n&&(h.vx+=(t.x-n.x)*3.8,h.vz+=(t.z-n.z)*3.8),h.vy=(u?2.8:1.25)+r()*2.9,h.spin=(r()<.5?-1:1)*(u?10:4.7)*(.58+r()),h.angle=d,h.size=(.18+r()*.23+(u?.1:0))*Math.sqrt(o/.4),h.age=0,h.life=1.6+r()*1.45,h.color=h.shape===0?3292489:h.shape===2?10726059:Yp[t.livery&7]}}jet(t,e,n,s,r,o,a=0){for(const c of this.parts){const l=c.x-t.x,h=c.z-t.z,d=l*e+h*n;if(d<0||d>s||Math.abs(l*n-h*e)>r+d*a+c.size*.4)continue;const u=Math.min(7,o/Math.max(.27,c.size));c.vx=Math.max(-9,Math.min(9,c.vx+e*u)),c.vz=Math.max(-9,Math.min(9,c.vz+n*u)),c.vy=Math.min(5.8,c.vy+u*.17),c.spin=Math.min(13,c.spin+u*.5)}}step(t,e){for(let n=this.parts.length-1;n>=0;n--){const s=this.parts[n];if((s.age+=t)>=s.life){const h=this.parts.pop();n<this.parts.length&&(this.parts[n]=h),this.cache.push(s);continue}const r=s.x+s.vx*t,o=s.z+s.vz*t;e?.(r,s.z)?s.vx*=-.32:s.x=r,e?.(s.x,o)?s.vz*=-.32:s.z=o,s.vy-=9.8*t,s.y+=s.vy*t;let a=.4;const c=Math.max(.055,s.size*(s.shape===1?.18:.32));s.y<=c&&(s.y=c,s.vy=s.vy<-.75?-s.vy*(s.shape===0?.49:s.shape===1?.34:.23):0,a=s.shape===0?2.4:4.1);const l=Math.max(0,1-t*a);s.vx*=l,s.vz*=l,s.spin*=l,s.angle+=s.spin*t}}}const Uh={x:-3.5,z:2.5},zh={croatia:2,europe:5,canada:8},$p=["refill","recycle","sprinkler"],Nh={1:"Clerks file claims on buildings; sludge fouls lanes. Put a sprinkler by a property.",2:"Dozers can break barricades. Save a pulse for lighter machines piling up behind them.",3:"Permit Office: interrupt its windup with sustained spray.",4:"Inspectors target field equipment. Interrupt them before they can disable it.",5:"Drones fly over barricades and foul the ground. Keep a lane clear to the west tap.",6:"Developers convert damaged buildings. Bait the Property Fund’s marked attack away from homes.",7:"Replicators print clerks. Hit the printers first or budget for a lot of paper.",9:"Pressure Echo equipped? Finish a heavy bot in the inner ⅔ of Pulse to blast its pack.",10:"The Housing Market opens its shutters after stamping. Spray then, and hold one property."},Fh=["Technically, you increased the value of the property you are being evicted from.","No bugs found. Four new laws generated.","The investors have proposed affordable square footage. Singular."],pf=21,jp=30,Kp=24;function _n(i){return i==="canada"?28:i==="europe"?25:pf}function qi(i,t="croatia"){return _n(t)+.43*Math.sin(3*i+.58)+.26*Math.cos(5*i-.8)}function Gn({x:i,z:t},e="croatia"){return qi(Math.atan2(t,i),e)-Math.hypot(i,t)}function Jl({x:i,z:t}){return Math.abs(i)>=jp/2||Math.abs(t)>=Kp/2}function Ql(i){if(!(i.z<-17||i.z>=-14||i.x<-15||i.x>=9))return Math.abs(i.x)<2||Math.abs(i.x+10)<2?"bridge":"water"}function Jp({x:i,z:t}){return i>=5&&i<17&&t>=12&&t<19}function Qp(i,t){const e=Gn(i,t),{x:n,z:s}=i;if(t==="europe"){if(Ql(i))return"paving";if(s>=-19&&s<-17&&Math.abs(n)<15)return"rail";if(s>=-21&&s<-12&&Math.abs(n)<15)return"paving"}return t==="canada"&&Jp(i)?"paving":Math.min(Math.abs(n),Math.abs(s))<2?"road":e<1.3?"paving":e<4.3||Math.abs(Math.abs(n)-Math.abs(s))*.7071<(t==="canada"?2.5:1.5)?"road":"garden"}const Nt=(_n("canada")+1)*2,Ie=Nt,wr=Nt*Ie,ce=-1;function Bt(i,t){const e=Math.floor(i+Nt/2),n=Math.floor(t+Ie/2);return e<0||e>=Nt||n<0||n>=Ie?ce:n*Nt+e}function Jt(i,t){return Math.hypot(i.x-t.x,i.z-t.z)}function t0(i){return i<=3?"croatia":i<=6?"europe":"canada"}function Ve(i,t,e,n,s){return{x:i,z:t,w:e,d:n,style:s}}function Pa(i,t,e,n,s,r=3){return{...Ve(i,t,r,3,s),name:e,hp:n,capacity:n}}const e0={croatia:()=>[Ve(-10.5,-9.5,5,3,0),Ve(-5,-10,4,2,1),Ve(10.5,-9.5,5,3,2),Ve(-10,8.5,2,3,2),Ve(-11.5,10.5,3,1,1),Ve(9.5,9.5,5,3,0)],europe:()=>[Ve(-11,-9,4,4,1),Ve(-5.5,-9,3,4,2),Ve(10.5,-9,5,4,0),Ve(-11.5,9.5,3,3,2),Ve(9,9.5,4,3,1)],canada:()=>[Ve(-10,-9.5,6,3,1),Ve(10,-9.5,6,3,2),Ve(-11,9.5,4,3,0),Ve(11,6,4,2,0)]},n0={croatia:["Marina Flats","Old Post House","Market Square"],europe:["Co-op Housing","Tram Depot","Union Square"],canada:["Northbank Co-op","Maple Court","Library Commons"]},kc={croatia:{avenue:2,cross:2},europe:{avenue:3,cross:2},canada:{avenue:4,cross:3}};function i0({x:i,z:t}){const e=!Jl({x:i,z:t})&&Math.abs(i)>=13.5&&Math.abs(t)>=5.5,n=Math.abs(i)>=3.5&&Math.abs(i)<=5.5&&t===-8.5;return e||n}function mf({x:i,z:t}){return i>=5&&i<15&&t>=7&&t<12}function s0(i,t,e){const n=Math.abs(t.x),s=Math.abs(t.z),{avenue:r,cross:o}=kc[i];return ta(e,t.x,t.z)?"paving":i==="europe"&&t.z===-.5?"rail":n<r||s<o||t.z===-5.5&&n>4||t.z>=3&&t.z<5&&n>7?"road":i==="croatia"&&t.z>3&&t.x<-11&&t.x>-14||i==="canada"&&mf(t)?"paving":n>9&&s>3?"garden":"paving"}function r0(i,t,e,n){const s=i%Nt-Nt/2+.5,r=Math.floor(i/Nt)-Ie/2+.5,o={x:s,z:r,ground:"paving",solid:!1,dirt:0,wet:0,claimed:!1};if(Gn(o,t)<0)return o.solid=!0,o;if(Jl(o))return o.ground=Qp(o,t),t==="europe"&&Ql(o)==="water"&&(o.solid=!0),t==="canada"&&(r===12.5||r===18.5)&&s>9&&s<13&&(o.solid=!0),t==="europe"&&r===-2.5&&Math.abs(s-16.8)<1.35&&(o.solid=!0),o;const a=t==="canada"&&i0(o);return o.solid=a||e.some(c=>ta(c,s,r))||ta(n[0],s,r)||ta(n[1],s,r),a?o.ground="garden":o.solid||(o.ground=s0(t,o,n[2])),o}function Oh(i){const t=e0[i]();t.push({...Ve(-6,6.5,4,1,0),inhabited:!0});const[e,n,s]=n0[i],r=[Pa(-6.5,-3.5,e,150,0),Pa(6.5,-3.5,n,150,1),Pa(.5,1.5,s,170,2,i==="europe"?5:3)],o=Array.from({length:wr},(l,h)=>r0(h,i,t,r)),a=[{x:-14.5,z:-.5},{x:14.5,z:-.5},{x:.5,z:-11.5},{x:.5,z:11.5}];i==="europe"&&a.push({x:-14.5,z:4.5},{x:14.5,z:-4.5});const c=_n(i)-2.5;return a.push({x:-c,z:-.5},{x:c,z:-.5},{x:.5,z:-c},{x:.5,z:c}),{district:i,tiles:o,buildings:t,objectives:r,taps:[{x:-4.5,z:3.5,active:!0},{x:5.5,z:4.5,active:i!=="canada"}],helper:{x:-2.5,z:5.5},start:{x:.5,z:5.5},gates:a}}function o0(i){for(const t of i.tiles)t.solid||!mf(t)||(t.ground="construction",t.claimed=!0)}function ta(i,t,e){return Math.abs(t-i.x)<i.w/2&&Math.abs(e-i.z)<i.d/2}function Lr(i,t){const e=Math.abs(t.x-i.x),n=Math.abs(t.z-i.z);return e<=i.w/2+.5&&n<=i.d/2+.5&&(e<=i.w/2||n<=i.d/2)}class Ns{distance=new Int16Array(wr);target=new Int8Array(wr);queue=new Int16Array(wr);count=0;clear(){this.distance.fill(-1),this.target.fill(-1),this.count=0}seed(t,e=0){this.distance[t]>=0||(this.distance[t]=0,this.target[t]=e,this.queue[this.count++]=t)}fill(t,e=ce){const n=this.distance;for(let s=0;s<this.count;s++){const r=this.queue[s],o=r%Nt;for(let a=0;a<4;a++){if(a===0&&o===0||a===1&&o===Nt-1)continue;const c=r+Bh[a];c<0||c>=wr||n[c]>=0||c===e||t(c)||(n[c]=n[r]+1,this.target[c]=this.target[r],this.queue[this.count++]=c)}}}next(t){if(this.distance[t]<=0)return t;const e=t%Nt;for(let n=0;n<4;n++){if(n===0&&e===0||n===1&&e===Nt-1)continue;const s=t+Bh[n];if(this.distance[s]===this.distance[t]-1)return s}return t}}const Bh=[-1,1,-Nt,Nt],ji=5,ho=1.65,Hh=Array.from({length:ji},(i,t)=>{const e=t/ji*Math.PI*2-Math.PI/2;return{x:1.4*Math.cos(e),z:1.4*Math.sin(e)}}),a0=[[0,1],[1,0],[0,-1],[-1,0]],uo=(i,t)=>(i.x-t.x)**2+(i.z-t.z)**2;function Vh(i,t,e,n){const s=Bt(e.x,e.z);if(s===ce||i.blocked(s))return;const r=new Set([s]),o=[s],a=new Set;for(let l=0;l<o.length;l++){const h=i.map.tiles[o[l]];i.navigation.distance[o[l]]>=0&&uo(h,i.player)>=.85**2&&!t.some(d=>d.hp>0&&uo(h,d)<(ye.courier.radius+ye[d.kind].radius+.1)**2)&&a.add(h);for(const[d,u]of a0){const f=Bt(h.x+d,h.z+u);f===ce||r.has(f)||(r.add(f),uo(i.map.tiles[f],e)<=4.5**2&&!i.blocked(f)&&o.push(f))}}if(a.size<ji)return;const c=[];if(n)for(let l=0;l<n.length;l++){const h=i.map.tiles[Bt(n[l].x,n[l].z)];a.delete(h)&&(c[l]={x:h.x,z:h.z})}for(let l=0;l<ji;l++){if(c[l])continue;const h=n?.[l]??{x:e.x+Hh[l].x,z:e.z+Hh[l].z};let d,u=1/0;for(const f of a){const g=uo(f,h);g<u&&(d=f,u=g)}if(!d)return;a.delete(d),c[l]={x:d.x,z:d.z}}return c}const Ls=["south","east","west"],c0=Ls.length,Gh=4,Wh=9,er=.54,Xh=2.6,l0=3,Uc=i=>Math.min(1,Math.max(0,i)),fo=i=>{const t=Uc(i);return t*t*(3-2*t)};function qh(i,t){const e=t==="south",n=t==="west"?-1:1;return{quay:t,apron:e?{x:.5,z:i-2.5}:{x:n*(i-2.5),z:-.5},lip:e?{x:.5,z:i-.6}:{x:n*(i-.6),z:-.5},outward:e?{x:0,z:1}:{x:n,z:0},yaw:e?Math.PI:-n*Math.PI/2}}class h0{vessels=[];shipments=[];schedule(t,e,n){e.length&&this.shipments.push({berth:t,cargo:e.slice(),delay:n,craft:null,phaseTime:0,gap:0,waited:0,stalled:!1})}redirect(t,e){const n=this.shipments.find(s=>s.berth.quay===t.quay&&s.craft&&s.craft.phase!=="depart");n?n.cargo.push(...e):this.schedule(t,e,0)}get pendingCargo(){return this.shipments.some(t=>t.craft?.phase!=="depart")}callNext(){let t=1/0;for(const e of this.shipments)if(e.craft?.phase!=="depart"){if(e.craft||e.delay<=0)return;t=Math.min(t,e.delay)}if(t<1/0)for(const e of this.shipments)e.craft||(e.delay-=t)}clear(){this.shipments.length=this.vessels.length=0}step(t,e,n){const s=e?3.6:Wh,r=e?.18:.32;for(let o=0;o<this.shipments.length;o++){const a=this.shipments[o];let c=a.craft;if(!c){if(a.delay-=t,a.delay>1e-8||this.vessels.some(d=>d.quay===a.berth.quay))continue;const{berth:l,cargo:h}=a;a.craft=c={quay:l.quay,berth:l,phase:"approach",x:l.lip.x,z:l.lip.z,ramp:0,wake:.34,cargo:h,unloaded:0,crossing:0},this.position(c,s),this.vessels.push(c),n.inbound(c)}switch(a.phaseTime+=t,c.phase){case"approach":{const l=Uc(a.phaseTime/(e?.93:2.35)),h=l*(2-l);this.position(c,(1-h)*s),c.wake=(1-l)*.92,l>=1&&(c.phase="ramp",a.phaseTime=0);break}case"ramp":c.ramp=fo(a.phaseTime/er),a.phaseTime>=er&&(c.phase="unload",a.phaseTime=0,a.gap=r,n.ramp(c));break;case"unload":{if(a.gap-=t,a.waited+=t,c.crossing=a.stalled?.88:fo(1-a.gap/r),a.gap>0)break;a.gap=r;const l=c.unloaded,h=Math.min(a.cargo.length,c.unloaded+l0);for(;c.unloaded<h&&n.unload(a.cargo[c.unloaded],a.berth,c.unloaded);)c.unloaded++,a.waited=0;a.stalled=l===c.unloaded,c.crossing=a.stalled?.88:0,a.stalled&&a.waited>=(e?1:2.5)&&(a.waited=0,n.divert(a.cargo.slice(c.unloaded),a.berth)&&(a.cargo.length=c.unloaded)),c.unloaded===a.cargo.length&&(c.phase="depart",a.phaseTime=0);break}case"depart":{const l=a.phaseTime;c.ramp=1-fo(l/er);const h=Uc((l-er)/(Xh-er));this.position(c,fo(h)*Wh),c.wake=h*.72,l>=Xh&&(this.vessels.splice(this.vessels.indexOf(c),1),this.shipments.splice(o--,1));break}}}}position(t,e){const{lip:n,outward:s}=t.berth;t.x=n.x+s.x*(Gh+e),t.z=n.z+s.z*(Gh+e)}}const hi=5,Fs=3,ha=43.2*Math.PI/180,th=1,gf=Math.tan(ha);function u0(i,t){return i>=0&&Math.abs(t)<=th+i*gf}function Yh(i){return 22*(1-i/hi)*Math.max(0,Math.min(1,Fs-i))}const La=ha+Math.asin(th*Math.cos(ha)/hi),ea=Array.from({length:41},(i,t)=>{const e=Math.abs(t-20),n=e<=12?La*e/12:La+(Math.PI/2-La)*(e-12)/8,s=Math.cos(n),r=Math.sin(n);return{forward:s,lateral:Math.sign(t-20)*r,reach:e<=12?hi:th/(r-s*gf)}}),ua=36,da=7,xf=.23,d0=[-.31,0,.31],f0=[-.52,-.26,0,.26,.52],p0=Array.from({length:da},(i,t)=>t*Math.PI*2/da),m0={offsets:[0],reach:5.25,travel:6.25,windup:.39,damage:6,speed:9,recharge:2.4,turnRate:1.04},eh={offsets:d0,reach:7.5,travel:9,windup:.43,damage:11,speed:10.8,recharge:1.28,turnRate:.87},g0={...eh,offsets:[0]},x0={...eh,offsets:f0,damage:12,recharge:.7},v0={offsets:p0,reach:7,travel:8.5,windup:.525,damage:13,speed:8.9,recharge:.7,turnRate:.73};function nr(i,t){return t===1&&i==="sludge"?m0:t>=2&&i==="dozer"?t<6?eh:x0:t>=6&&i==="developer"?g0:t>=7&&i==="replicator"?v0:void 0}const Er=.45,Zh=Er+.32,_0=Math.cos(ha);function po(i,t,e,n,s,r){if(i(Bt(t,e)))return 0;const o=Math.ceil(r*7);for(let a=1;a<=o;a++){const c=r*a/o;if(i(Bt(t+n*c,e+s*c)))return r*(a-1)/o}return r}class M0{bolts=[];pool=[];owner=null;recharge=0;guardTime=0;guardBudget=0;guardX=0;guardZ=0;ready(t){return this.owner===null&&this.recharge<=0&&this.bolts.length+t<=ua}arm(t,e,n,s,r){if(!this.ready(s.offsets.length))return;const o={from:{x:e.x,z:e.z},heading:Math.atan2(n.z-e.z,n.x-e.x),duration:s.windup,rays:s.offsets.map(()=>({dx:0,dz:0,length:0}))};return this.track(o,e,n,s,0,0,r),this.owner=t,o}track(t,e,n,s,r,o,a){const c=Math.min(o,r-xf),l=n.x-e.x,h=n.z-e.z;if(c>0&&l*l+h*h>.01){let d=Math.atan2(h,l)-t.heading;const u=2*Math.PI;d>Math.PI?d-=u:d<-Math.PI&&(d+=u);const f=s.turnRate*c;t.heading+=Math.max(-f,Math.min(f,d)),t.heading>Math.PI?t.heading-=u:t.heading<-Math.PI&&(t.heading+=u)}t.from.x=e.x,t.from.z=e.z;for(const[d,u]of t.rays.entries()){const f=t.heading+s.offsets[d];u.dx=Math.cos(f),u.dz=Math.sin(f),u.length=po(a,e.x,e.z,u.dx,u.dz,s.travel)}}fire(t,e,n){if(t===this.owner){this.owner=null,this.recharge=n.recharge;for(const s of e.rays){if(s.length<.18||this.bolts.length>=ua)continue;const r=this.pool.pop()??{x:0,z:0,dx:0,dz:0,speed:0,damage:0,remaining:0,pass:"new"};r.pass="new",r.x=e.from.x,r.z=e.from.z,r.dx=s.dx,r.dz=s.dz,r.remaining=s.length,r.speed=n.speed,r.damage=n.damage,this.bolts.push(r)}}}cancel(t){t===this.owner&&(this.owner=null,this.recharge=.45)}startCounterjet(t,e){this.guardTime=.2,this.guardBudget=3,this.guardX=t,this.guardZ=e}sweepCounterjet(t,e,n,s){if(!(this.guardTime<=1e-8))for(this.guardTime-=t;this.guardBudget>0;){let r=-1,o=hi;for(let c=0;c<this.bolts.length;c++){const l=this.bolts[c],h=l.x-e.x,d=l.z-e.z;if(h*l.dx+d*l.dz>=0)continue;const u=Math.hypot(h,d);u>o||h*this.guardX+d*this.guardZ<u*_0||po(n,e.x,e.z,h/u,d/u,u)<u||(o=u,r=c)}if(r<0)return;const[a]=this.bolts.splice(r,1);s.push({kind:"splash",at:{x:a.x,z:a.z},strength:1.1}),this.pool.push(a),this.guardBudget--}}clear(){this.guardTime=0,this.pool.push(...this.bolts),this.bolts.length=0,this.owner=null,this.recharge=0}step(t,e,n,s,r){this.recharge=Math.max(0,this.recharge-t);for(let o=this.bolts.length-1;o>=0;o--){const a=this.bolts[o],c=Math.min(a.remaining,a.speed*t),l=po(n,a.x,a.z,a.dx,a.dz,c),h=e.x-a.x,d=e.z-a.z,u=h*a.dx+d*a.dz,f=Math.max(0,Math.min(l,u)),g=a.x+f*a.dx,x=a.z+f*a.dz,m=e.x-g,p=e.z-x,M=m*m+p*p,v=M<=Er*Er&&!n(Bt(g+m*.5,x+p*.5));v?s(a.damage):a.pass!=="past"&&l>0&&(u>l?a.pass="approaching":(r&&(u>=0||a.pass==="approaching")&&M>Er*Er&&M<=Zh*Zh&&po(n,g,x,m,p,1)===1&&r(),a.pass="past")),a.x+=a.dx*l,a.z+=a.dz*l,a.remaining-=l,(v||l<c||a.remaining<=1e-8)&&(this.pool.push(a),this.bolts[o]=this.bolts[this.bolts.length-1],this.bolts.pop())}}}const y0=[0,.36,.42,.48,.48],vf=.5,nh=[{wave:1,level:4},{wave:4,level:6},{wave:6,level:8},{wave:7,level:10}];function _f(i){return y0[i]??0}const Mf=.7,$h=Mf+1,b0=.5;function zc(i=0){return Math.max(0,i-Mf)}const ir=Math.ceil(Nt/2),Ia=Math.ceil(Ie/2);class S0{head=new Int16Array(ir*Ia);next=new Int16Array(Ze);separate(t){this.head.fill(-1);for(let e=0;e<t.length;e++){const n=t[e];if(n.hp<=0)continue;const s=Math.floor((n.x+Nt/2)*.5),r=Math.floor((n.z+Ie/2)*.5);if(s<0||s>=ir||r<0||r>=Ia)continue;for(let a=Math.max(0,r-1);a<=Math.min(Ia-1,r+1);a++)for(let c=Math.max(0,s-1);c<=Math.min(ir-1,s+1);c++)for(let l=this.head[a*ir+c];l>=0;l=this.next[l]){const h=t[l];if(n.kind==="drone"!=(h.kind==="drone"))continue;const d=Math.min(1.05,(ye[n.kind].radius+ye[h.kind].radius)*.83);let u=n.x-h.x,f=n.z-h.z;const g=u*u+f*f;if(g>=d*d)continue;const x=Math.sqrt(g);x<.001?(u=(n.id^h.id)&1?1:-1,f=0):(u/=x,f/=x);const m=Math.min(.52,(d-x)*1.6),p=m/Math.max(1,ye[n.kind].mass),M=m/Math.max(1,ye[h.kind].mass);n.vx+=u*p,n.vz+=f*p,h.vx-=u*M,h.vz-=f*M}const o=r*ir+s;this.next[e]=this.head[o],this.head[o]=e}}}const jh=[2,2,2,1,0,2,1,0,1,2],w0=3;function E0(i,t){return Math.round((9+(i-1)*2.4)*(t?.62:1))}const Ir=["narrow","triple","wide","rotary","hammer"],Nc={standard:{label:"Standard",reach:1,consumption:1,push:1},bank:{label:"Bank Shot",reach:.85,consumption:1.15,push:1},saver:{label:"Flow Saver",reach:1,consumption:.8,push:.7}},ri={narrow:{label:"Needle",description:"Long, precise jet. Pick off the lead clanker.",reach:1.24,damage:1.1,push:1.05,consumption:.88,width:.2,flare:.025,angles:[0]},triple:{label:"Trident",description:"Three angled jets cover one street and both flanks.",reach:1,damage:.88,push:.89,consumption:1.02,width:.22,flare:.035,angles:[0,-.31,.31]},wide:{label:"Street Fan",description:"A short, broad sheet for clearing a whole crowd.",reach:.78,damage:.64,push:.82,consumption:1.06,width:.26,flare:.074,angles:[0,-.24,.24,-.48,.48]},rotary:{label:"Twin Rotor",description:"Two jets sweep from side to side without turning the hose.",reach:1.06,damage:.76,push:1.02,consumption:.97,width:.24,flare:.052,angles:[-.16,.16]},hammer:{label:"Water Hammer",description:"Heavy pressure slugs knock the lead clanker back.",reach:.94,damage:1.8,push:6.4,consumption:2.45,width:.39,flare:.068,angles:[0]}};function T0(i,t){return i!=="hammer"||t%.48<.18}function A0(i,t){return i==="rotary"?Math.sin(t*7.5)*.48:0}class C0{heading=0;front=0;turning=0;live=!1;reset(){this.live=!1,this.front=this.turning=0}advance(t,e,n,s){const r=Math.hypot(e,n)<.03?-Math.PI/2:Math.atan2(n,e);this.live||(this.heading=r,this.live=!0);const o=Math.atan2(Math.sin(r-this.heading),Math.cos(r-this.heading)),a=15,c=Math.exp(-a*t),l=this.turning-a*o;this.heading+=o+(-o+l*t)*c,this.turning=(this.turning-a*l*t)*c,this.front=Math.min(s,this.front+44*t)}}const Kh=19,R0=6.5,Os=13,Jh=12,P0=33,Qh=Os*.78,L0=12,Tr=.25,I0=48,D0=24,k0=108;function U0(i,t,e,n,s){let r=k0*n;if(s!=="walk"){const l=Math.hypot(t,e),h=Math.hypot(i.x,i.z),d=h*l>1e-8?(i.x*t+i.z*e)/(h*l):1,u=s==="thrust"?Jh:l>0?D0:L0;if(r=(u+Math.max(0,-d)*(I0-u))*n,s==="thrust"&&h<Qh){const g=1+Math.max(0,Math.min(1,(d-.9)/.08))*(P0/Jh-1),x=Math.min(Qh-h,r*g);r+=x*(1-1/g)}}const o=t-i.x,a=e-i.z,c=Math.hypot(o,a);c<=r?(i.x=t,i.z=e):(i.x+=o/c*r,i.z+=a/c*r)}const Fc=4,z0=i=>i>=3?1/0:1+i;class N0{window=0;used=0;braking=!1;reset(){this.window=0,this.used=0,this.braking=!1}remaining(t,e){return Math.max(0,z0(t)-(e?this.used:0))}steer(t,e,n,s,r=0){if(t.gliding||this.reset(),!t.gliding)return!1;const o=t.glideVelocity,a=Math.hypot(o.x,o.z),c=n>=.5&&o.x*e.x+o.z*e.z<-.5*a*n;if(e.glide)return this.braking=c,this.window=0,!1;if(t.thrusting&&!this.braking&&(this.window=.15),this.window<=1e-8||(this.window=Math.max(0,this.window-s),!c)||(this.window=0,a<8||t.water<Fc||!this.remaining(r,!0)))return!1;const l=a*.8/n;return o.x=e.x*l,o.z=e.z*l,this.used++,!0}}const F0=8,O0=3,B0=4.3,H0=9.5,V0={drone:7,permit:8,fund:8.75,market:9.25},G0=12.5,W0=1.5,X0=23,tu=2.35,q0=.55,eu=1.45*Rr,nu=2.45,iu=[1/0,9,7,5],Y0=Array.from({length:25},(i,t)=>({x:t%5-2,z:Math.floor(t/5)-2})).filter(({x:i,z:t})=>i*i+t*t>0&&i*i+t*t<=5),su=[[-1,0,1],[0,-1,1],[1,0,-1]],yf=[-1,1,-Nt,Nt],Z0=[...yf,-Nt-1,-Nt+1,Nt-1,Nt+1],Dr=19,$0=.7,Oc=8,bf=5,Wn=5.2,j0=Wn*2/3,ru=5,ou=.65,K0=.3,J0=[{radius:1.6,damage:3},{radius:2.5,damage:10},{radius:3.2,damage:15}],Q0=[{radius:2.5,damage:5},{radius:3.75,damage:16},{radius:4.7,damage:24}],tm=[{radius:3.75,damage:10},{radius:6,damage:32},{radius:7.5,damage:48}];function au(i,t,e,n=1/0){const{mass:s}=ye[i.kind],r=(s>=7?tm:s>=3?Q0:J0)[t-1],o=Math.min(r.damage*ou**(e-1),n*ou);return{unit:i,radius:r.radius,damage:o}}const em=.25,cu=1;function mo(i){return i.hp>0&&i.hp<=i.capacity*q0}const nm=[{kind:"clerk",from:1,weight:5},{kind:"sludge",from:1,weight:4},{kind:"dozer",from:2,weight:3},{kind:"inspector",from:4,weight:3},{kind:"drone",from:5,weight:2},{kind:"developer",from:6,weight:2},{kind:"replicator",from:7,weight:1}];class im{constructor(t){this.game=t}game;enemies=[];airdrops=[];landings=new h0;threats=new M0;airdropClock=1/0;dropSerial=0;crowd=new S0;crowdClock=0;nextId=0;sprinklerClock=0;sprinklerSoaked=new Map;exposedUtilities=[];injectionClock=0;priorityClock=0;replicas=0;courierAnnounced=!1;pursuit=new Ns;condemnation=new Ns;utilities=new Ns;hoseClock=0;pump=0;rotorTime=0;nozzleMotion=new C0;echoSources=[];washedUnits=new Set;washedProps=new Set;boltHit=t=>this.hitPlayer(this.game.player,0,t);grazeCredit=0;nearMiss=()=>{const{player:t,notice:e}=this.game;if(!t.gliding||t.hp<=0||!t.pulseCooldown||this.grazeCredit>=cu)return;const n=Math.min(em,t.pulseCooldown,cu-this.grazeCredit);this.grazeCredit+=n,t.pulseCooldown-=n,(!e||e.subtitle||e.speaker==="Near miss")&&this.game.say("Near miss",t.pulseCooldown?"Pulse −0.25s":"Pulse recharged",1.15)};begin(t,e){this.clear();const{short:n,wave:s,pressure:r}=this.game;s>=2&&(this.airdropClock=n?3.5:7);const o=28+(s-1)*2,a=Math.max(o,12*1.31**(s-1)),c=(1+r*.045)*(n?.27:1);let l=this.game.call?E0(s,n):Math.ceil(a*c);const h=[];let d=0;for(;l>0;){const m=nm.filter(v=>v.from<=s&&ye[v.kind].cost<=l);let p=this.game.random()*m.reduce((v,_)=>v+_.weight,0);const M=m.find(v=>(p-=v.weight)<0)??m[0];h.push(M.kind),d++,d%4===2&&h.push(d%8===2?"courier":"clerk"),l-=ye[M.kind].cost}const u=[];for(let m=0;m<h.length;m++)e&&m===(n?0:Math.floor(h.length*.4))&&u.push({kind:e,escort:!1}),u.push({kind:h[m],escort:!1},{kind:m%3===0?"courier":"clerk",escort:!0},{kind:"sludge",escort:!0},{kind:m%2?"courier":"clerk",escort:!0});const f=Math.min(Math.ceil(h.length/2),Math.max(Ls.length,Math.floor(t/8))),g=t<=11?.65:t*.7/f,x=_n(this.game.map.district);for(let m=0;m<f;m++){const p=Ls[(m+(s%2===1?0:1))%Ls.length],M=Math.ceil(u.length/(f-m));this.landings.schedule(qh(x,p),u.splice(0,M),m*g)}}cancelAirdrops(){this.airdrops.length=0,this.airdropClock=1/0}clear(){this.cancelAirdrops(),this.landings.clear(),this.threats.clear(),this.echoSources.length=0,this.grazeCredit=0,this.enemies.length=0,this.crowdClock=0,this.game.player.burstCharge=0,this.hoseClock=0,this.pump=this.rotorTime=0,this.nozzleMotion.reset(),this.game.player.streamLanes.length=0,this.sprinklerClock=0,this.exposedUtilities.length=0,this.injectionClock=0,this.priorityClock=0,this.replicas=0,this.pursuit.clear(),this.condemnation.clear(),this.utilities.clear()}step(t,e){this.game.refreshRoutes(),this.serviceAirdrops(t),this.landings.step(t,this.game.short,this.landingEvents);const n=this.game.player;this.tools(t,e),this.echoSources.length&&this.resolveEchoes(),this.threats.sweepCounterjet(t,n,this.game.blocked,this.game.events),this.threats.step(t,n,this.game.blocked,this.boltHit,this.nearMiss),this.sprinklerClock+=t,this.sprinklerClock>=.2&&(this.serviceDefenses(this.sprinklerClock),this.sprinklerClock=0),this.crowdClock-=t,this.crowdClock<=0&&(this.crowd.separate(this.enemies),this.crowdClock=.075),this.refreshPriorityRoutes(t);for(let s=this.enemies.length-1;s>=0;s--){const r=this.enemies[s];r.hp>0?this.moveUnit(r,t):this.wreckUnit(s)}}wreckUnit(t){const e=this.enemies[t];this.threats.cancel(e.id);const n=this.game.wreck(e,e.escort?1:ye[e.kind].reward,(e.directHit??0)>0,e.ramFrom);this.game.scrap.shatter(e,n,e.ramFrom),e.replica&&this.replicas--,this.enemies.splice(t,1),!this.enemies.length&&!this.airdrops.length&&this.landings.callNext()}stepGear(t){let e=!1;if(this.game.survivors.tick(t,this.game.player,this.enemies,(n,s)=>{this.sideHit(n,s),n.hp<=0&&(e=!0)}),e)for(let n=this.enemies.length-1;n>=0;n--)this.enemies[n].hp<=0&&this.wreckUnit(n)}get cleared(){return!this.enemies.length&&!this.airdrops.length&&!this.landings.pendingCargo}get groundCap(){return Ze-(this.airdrops.length?ji:0)}serviceAirdrops(t){const e=this.game,n=this.airdrops[0];if(n){if(n.remaining=Math.max(0,n.remaining-t),n.remaining>1e-8)return;this.airdrops.length=0;const a=Vh(e,this.enemies,n,n.sites);if(a){for(const c of a)this.spawn("courier",c,!1,!0,!0);e.signal("airdrop",n,1),this.hitPlayer(n,1.35,7)}this.airdropClock=e.short?10:18;return}if(this.airdropClock-=t,this.airdropClock>0||(this.airdropClock=.6,this.enemies.length>Ze-ji)||e.phase==="combat"&&e.timer<=ho+t||!this.landings.pendingCargo&&this.enemies.filter(a=>a.hp>0&&!a.airdropped).length<ji)return;const{x:s,z:r}=e.player,o=Vh(e,this.enemies,{x:s,z:r});o&&(this.airdrops.push({id:++this.dropSerial,x:s,z:r,sites:o,remaining:ho,duration:ho}),e.signal("flyover",{x:s,z:r},ho))}landingEvents={inbound:t=>this.game.signal("foghorn",t.berth.lip),ramp:t=>this.game.signal("landing-ramp",t.berth.lip),unload:(t,e,n)=>this.unload(t,e,n),divert:(t,e)=>{if(this.enemies.length>=this.groundCap)return!1;for(const n of Ls){if(n===e.quay)continue;const s=qh(_n(this.game.map.district),n);if(this.landingSpot(t[0],s,0))return this.landings.redirect(s,t),!0}return!1}};unload(t,e,n){if(this.enemies.length>=this.groundCap)return!1;const s=this.landingSpot(t,e,n);return s?(this.spawn(t.kind,s,!1,t.escort,!1,!0),!0):!1}landingSpot(t,{apron:e,outward:n},s){for(const r of su[s%su.length])for(let o=0;o<=3;o++){const a={x:e.x-n.x*o+n.z*r,z:e.z-n.z*o-n.x*r};if(this.game.blocked(Bt(a.x,a.z)))break;if(this.safeSpawn(t.kind,a,1.7))return a}}safeSpawn(t,e,n=B0){const s=this.game,r=Bt(e.x,e.z);if(s.blocked(r)||Jt(e,s.player)<n||t!=="drone"&&s.navigation.distance[r]<0)return!1;const o=ye[t].radius;for(const a of this.enemies){if(a.hp<=0)continue;const c=a.x-e.x,l=a.z-e.z,h=o+ye[a.kind].radius+.1;if(c*c+l*l<h*h)return!1}return!0}spawn(t,e,n=!1,s=!1,r=!1,o=!1){const a=ye[t].hp*(s?.56:1)*(1+this.game.pressure*.038);this.enemies.push({id:++this.nextId,airdropped:r,landed:o,kind:t,x:e.x,z:e.z,hp:a,capacity:a,livery:Math.floor(this.game.random()*65536),facing:0,wet:0,windup:0,vx:0,vz:0,travelX:0,travelZ:0,cooldown:.35,waypoint:ce,windupDamage:0,spawnClock:5,offspring:0,replica:n,escort:s,pursuingPlayer:!1,target:null}),n&&this.replicas++;const c=Wp[t];c&&this.game.say("Neon",c,8),t==="courier"&&!this.courierAnnounced&&!this.game.notice&&(this.courierAnnounced=!0,this.game.say("Neon","Red pennant! Couriers follow you farther than the other machines. Sidestep the windup.",4,{subtitle:!0}))}practiceHose(t,e){this.tools(t,{...e,pulse:!1,burst:!1,releaseBurst:!1})}tools(t,e){const n=this.game,s=n.player,r=n.levels,o=e.releaseBurst&&s.burstCharge===1,a=e.burst&&!e.releaseBurst;s.burstCharge=a&&s.water>=Dr?Math.min(1,s.burstCharge+t/$0):0;const c=e.spray&&!a&&!o;s.spraying=c;const l=s.streamLanes;c||(this.nozzleMotion.reset(),l.length=0,this.hoseClock=0);const h=this.pump;if(c&&(this.rotorTime+=t),(c||this.pump>0)&&(this.pump=(this.pump+t)%.48),!c&&this.pump<h&&(this.pump=0),!c&&!e.pulse&&!o)return;const d=s.aim.x-s.x,u=s.aim.z-s.z,f=Math.hypot(d,u),g=f<.03?0:d/f,x=f<.03?-1:u/f,m=7.6+r.reach*1.5,p=1+r.force*.19;if(e.pulse&&this.spendPulse()){n.signal("pulse",s),n.survivors.catchBasin(s,Wn);const O=p*1.2;n.scenery.impact(s,3.8,24*O);for(const Q of this.enemies){const at=Jt(s,Q);if(Q.hp<=0||at>=Wn)continue;const _t=1-(at/Wn)**2,kt=Math.min(1,(Wn-at)/(Wn-3.5)),Ut=n.survivors.basin&&Q.wet>0?1.5:1;this.soak(Q,23*O*_t,7.3*O*kt**3*Ut,!0),Q.hp<=0&&n.survivors.rank.echo&&at<=j0&&this.echoSources.push(au(Q,n.survivors.rank.echo,1))}for(let Q=-3;Q<=3;Q++)for(let at=-3;at<=3;at++)at*at+Q*Q<=12&&n.clean(Bt(s.x+at,s.z+Q),.38)}if(o&&s.water>=Dr&&(this.spend(Dr),this.counterjet(g,x,p)),!c)return;const M=s.water===0,v=M?.24:1,_=ri[s.nozzle],E=s.mutator==="bank"&&s.nozzle==="narrow",T=Nc[s.mutator==="bank"&&!E?"standard":s.mutator],A=this.nozzleMotion;if(A.advance(t,d,u,m*_.reach*T.reach*(M?.57:1)),!T0(s.nozzle,h)){l.length=0,s.spraying=!1,this.hoseClock=0;return}M||this.spend(t*(n.call?5:9)*(1-.12*r.recycle)*(n.wave>=3?1.15:1)*_.consumption*T.consumption);const I=A.heading+A0(s.nozzle,this.rotorTime),S=_.width*(1+.2*r.width),b=_.flare*(1+.25*r.width);this.washedUnits.clear(),this.washedProps.clear(),this.hoseClock-=t;const P=this.hoseClock<=0;P&&(this.hoseClock=.075);const U=33*t*v*p*_.damage,B=11*t*v*p*_.push*T.push,Y=E?{}:void 0;let H=_.angles.length,q=A.front;for(let O=0;O<H;O++){const Q=O>=_.angles.length,at=I+(Q?0:_.angles[O]),_t=Math.cos(at)*(Y?.axis==="x"?-1:1),kt=Math.sin(at)*(Y?.axis==="z"?-1:1),Ut=l[O]??(l[O]={from:{x:0,z:0},at:{x:0,z:0},width:0});Ut.reflected=Q,Q?(Ut.from.x=l[0].at.x-Math.cos(I)*1e-4,Ut.from.z=l[0].at.z-Math.sin(I)*1e-4):(Ut.from.x=s.x,Ut.from.z=s.z);const se=Q?l[0].width:S,Gt=this.sweep(_t,kt,q,se,b,U,B,t*1.45*v,Ut.from,Q?void 0:Y);Ut.at.x=Ut.from.x+_t*Gt,Ut.at.z=Ut.from.z+kt*Gt,Ut.width=se+Gt*b,(O===0||Q)&&Object.assign(s.streamEnd,Ut.at),P&&n.events.push({kind:"spray",at:{...Ut.at},from:{...Ut.from},nozzle:s.nozzle,lane:O,strength:v/_.angles.length}),!Q&&Y?.axis&&q-Gt>.001&&(q-=Gt,H++)}l.length=H;const Z=E&&H===2?l[1].from:s;for(const O of this.washedUnits){this.soak(O,U,B,!0,Z);const Q=n.survivors.rank.rust;Q&&O.hp>0&&(O.corrosion=Math.min($h,(O.corrosion??0)+t),O.rustHold=b0+t,Q===nh.length&&O.corrosion+1e-8>=$h&&!O.rustStunned&&(O.rustStunned=!0,this.stunUnit(O,vf)))}}counterjet(t,e,n){const{game:s}=this,r=s.player;this.threats.startCounterjet(t,e);const o=45*n,a=this.trace(t,e,hi),c=ea.map(({forward:h,lateral:d,reach:u})=>{const f=t*h-e*d,g=e*h+t*d,x=this.trace(f,g,u);return{x:r.x+f*x,z:r.z+g*x}});s.events.push({kind:"counterjet",from:{x:r.x,z:r.z},at:{x:r.x+t*a,z:r.z+e*a},fan:c});for(const h of this.enemies){const d=h.x-r.x,u=h.z-r.z;if(h.hp<=0||!u0(d*t+u*e,u*t-d*e))continue;const f=Math.hypot(d,u);if(f>=hi||f>0&&this.trace(d/f,u/f,f)<f-1e-5)continue;const g=o*(1-(f/hi)**3);f<Fs?this.soak(h,Yh(f)*n,g,!0):this.shove(h,g,r)}const l=Math.min(a,Fs);this.washedProps.clear(),this.trace(t,e,l,.88,Yh(l)*n),s.scrap.jet(r,t,e,a,.92,o,.26),s.signal("burst",{x:r.x+t*l,z:r.z+e*l},l)}spendPulse(){const t=this.game.player;return t.pulseCooldown>0||t.water<Oc?!1:(this.spend(Oc),t.pulseCooldown=bf,this.grazeCredit=0,!0)}spend(t){const e=this.game.player,n=Math.min(t,e.water);e.water-=n,this.game.liters+=n}sweep(t,e,n,s,r,o,a,c,l,h){const d=this.game;let u=n,f;for(const x of this.enemies){const m=x.x-l.x,p=x.z-l.z,M=m*t+p*e;if(x.hp<=0||M<0)continue;const v=ye[x.kind].radius;if(M>u+v)continue;const _=Math.abs(m*e-p*t),E=Math.max(0,_-(s+M*r));if(E>v*.45)continue;const T=Math.max(0,M-Math.sqrt(v*v-E*E));if(T>u)continue;const A=Math.hypot(m,p);A>0&&this.trace(m/A,p/A,A,0,0,l)<A-1e-5||(f=x,u=T)}const g=this.trace(t,e,u,c,o,l,h);return f&&g===u&&(this.washedUnits.add(f),h&&(h.axis=void 0)),d.scrap.jet(l,t,e,g,s,a,r),g}trace(t,e,n,s=0,r=0,o=this.game.player,a){const{game:c}=this;let l;const h=o.x+Nt/2,d=o.z+Ie/2;let u=Math.floor(h),f=Math.floor(d);const g=Math.sign(t),x=Math.sign(e),m=Math.abs(t)>1e-8?1/Math.abs(t):1/0,p=Math.abs(e)>1e-8?1/Math.abs(e):1/0;let M=Number.isFinite(m)?(g>0?u+1-h:h-u)*m:1/0,v=Number.isFinite(p)?(x>0?f+1-d:d-f)*p:1/0,_=0;for(;_<=n;){const E=u<0||f<0||u>=Nt||f>=Ie?ce:f*Nt+u;if(c.blocked(E)){if(a&&l&&E!==ce){const T=c.map.tiles[E],A=c.map.district;(c.obstacle(E)?.kind==="barrier"||T.solid&&Gn(T,A)>=0&&!(A==="europe"&&Ql(T)==="water"))&&(a.axis=l)}return r&&!this.washedProps.has(E)&&(this.washedProps.add(E),c.scenery.strike(E,r)),_}s&&c.clean(E,s),M<v?(l="x",_=M,u+=g,M+=m):(l="z",_=v,f+=x,v+=p)}return n}echoPath(t,e,n){return!n||this.trace((e.x-t.x)/n,(e.z-t.z)/n,n,0,0,t)===n}hullDamage(t,e){return t.kind==="market"&&!t.open?e*.45:e}resolveEchoes(){let t=this.echoSources;for(let e=1;t.length&&e<=ru;e++){const n=[];for(const{unit:s,radius:r}of t)this.game.events.push({kind:"echo",at:{x:s.x,z:s.z},strength:r,echoHop:e});for(const s of this.enemies){if(s.hp<=0)continue;let r=0;for(const{unit:a,radius:c,damage:l}of t){if(r>=l)continue;const h=Jt(a,s);h<c&&this.echoPath(a,s,h)&&(r=l)}if(!r)continue;const o=this.hullDamage(s,r);s.hp-=o,s.hp<=0?(s.stun=0,e<ru&&n.push(au(s,this.game.survivors.rank.echo,e+1,o))):e<=3&&this.stunUnit(s,K0)}t=n}this.echoSources.length=0}sideHit(t,e){this.soak(t,e,0)}soak(t,e,n,s=!1,r=this.game.player){if(t.hp<=0)return;s&&(t.directHit=.95);const o=this.hullDamage(t,e);t.hp-=o,t.wet=1,t.kind==="permit"&&t.target&&t.hp>0&&(t.windupDamage+=o,t.windupDamage>=X0&&(this.endWindup(t),t.cooldown=1.4,this.game.signal("splash",t,1.7))),n&&this.shove(t,n,r)}shove(t,e,n){const s=t.x-n.x,r=t.z-n.z,o=e/(Math.max(.1,Math.hypot(s,r))*ye[t.kind].mass);t.vx+=s*o,t.vz+=r*o}serviceDefenses(t){const e=this.game,n=iu[e.levels.sprinkler]??iu[3];this.injectionClock+=t;const s=this.injectionClock>=n;s&&(this.injectionClock-=n),this.exposedUtilities.length=0,this.sprinklerSoaked.clear();for(let r=e.deployables.length-1;r>=0;r--){const o=e.deployables[r];if(e.wave>=9&&o.kind==="barrier"&&e.damageBuild(o,(e.short?5:1.25)*t),(o.kind==="tap"||o.kind==="sprinkler")&&this.exposedUtilities.push(o),o.kind!=="planter"&&o.kind!=="sprinkler")continue;const a=o.kind==="sprinkler",c=a&&s,l=a?nu:1.3,h=a?this.sprinklerPressure(o):1,d=(t*(a?.55:.36)+(c?.38:0))*h,u=Math.floor(l);for(let g=-u;g<=u;g++)for(let x=-u;x<=u;x++)x*x+g*g<=l*l&&e.clean(Bt(o.x+x,o.z+g),d);if(!a)continue;e.signal(c?"pulse":"splash",o,l*(.65+h*.35));const f=(t*6.5+(c?5:0))*h;for(const g of this.enemies){if(g.hp<=0||(this.sprinklerSoaked.get(g)??0)>=f)continue;const x=Jt(o,g);x>=l||!this.clearLane(o,g,x)||this.sprinklerSoaked.set(g,f)}}for(const[r,o]of this.sprinklerSoaked)this.soak(r,o,0);this.sprinklerSoaked.clear()}sprinklerPressure(t){let e=0;for(const{x:n,z:s}of Y0)if(this.game.obstacle(Bt(t.x+n,t.z+s))?.kind==="sprinkler"&&++e===3)break;return 1/(1+e/3)}refreshPriorityRoutes(t){if(this.priorityClock-=t,this.priorityClock>0)return;const e=this.enemies.some(r=>r.kind==="developer"&&r.hp>0&&!this.inHuntRange(r)),n=this.enemies.some(r=>r.kind==="inspector"&&r.hp>0&&!this.inHuntRange(r)),s=this.enemies.some(r=>r.kind!=="drone"&&r.hp>0&&this.inHuntRange(r));if(this.priorityClock=.2,s){const{player:r,blocked:o}=this.game,a=Bt(r.x,r.z);this.pursuit.clear(),o(a)||(this.pursuit.seed(a),this.pursuit.fill(o))}else this.pursuit.clear();e&&this.routeToDamagedProperty(),n&&this.routeToUtilities()}inHuntRange(t){const{player:e}=this.game,n=t.kind==="courier"?W0:0,s=(t.pursuingPlayer?G0:H0)+n;return(t.x-e.x)**2+(t.z-e.z)**2<=s**2}routeToDamagedProperty(){const{map:t,blocked:e}=this.game,n=this.condemnation;n.clear();for(let s=0;s<t.objectives.length;s++){const r=t.objectives[s];if(!(!this.game.attackable(s)||!mo(r)))for(let o=0;o<t.tiles.length;o++)!e(o)&&Lr(r,t.tiles[o])&&n.seed(o,s)}n.fill(e)}routeToUtilities(){const{blocked:t,deployables:e}=this.game,n=this.utilities;n.clear();for(const s of e)if(s.kind!=="barrier")for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){if(Math.abs(o)+Math.abs(r)>1)continue;const a=Bt(s.x+o,s.z+r);t(a)||n.seed(a)}n.fill(t)}ramGlide(t,e,n){if(n<Tr)return;const s=n>=R0,r=e.x-t.x,o=e.z-t.z,a=r*r+o*o;if(a<1e-8)return;const c=Math.sqrt(a),l=r/c,h=o/c,d=Math.min(t.x,e.x),u=Math.max(t.x,e.x),f=Math.min(t.z,e.z),g=Math.max(t.z,e.z);for(const x of this.enemies){if(x.hp<=0||x.kind==="drone"||(x.ramCooldown??0)>0)continue;const m=(x.x-t.x)*r+(x.z-t.z)*o;if(!s&&(m<=0||(x.glideShoveCooldown??0)>0))continue;const p=ye[x.kind],M=.29+p.radius;if(x.x<d-M||x.x>u+M||x.z<f-M||x.z>g+M)continue;const v=Math.max(0,Math.min(1,m/a)),_={x:t.x+r*v,z:t.z+o*v},E=x.x-_.x,T=x.z-_.z,A=E**2+T**2;if(A>M**2)continue;const I=Math.sqrt(A);if(s?!this.clearLane(_,x,I):I>0&&this.trace(E/I,T/I,I,0,0,_)<I)continue;const S=n*(s?.77:.42)/p.mass;if(x.vx+=l*S,x.vz+=h*S,!s){x.glideShoveCooldown=.18;continue}x.ramCooldown=.5;const b=n>=11&&p.cost===1;this.soak(x,b?Math.max(x.hp,3+n*1.8):3+n*1.8,0,!0);const P={x:x.x-l,z:x.z-h};x.hp<=0&&(x.ramFrom=P),this.game.events.push({kind:"ram",at:{x:x.x,z:x.z},from:P,lethalRam:x.hp<=0,streak:this.game.streak.count,strength:Math.min(1,n/13)})}}stunUnit(t,e){t.hp>0&&!t.stun&&(t.stun=e)}moveUnit(t,e){const n=this.game,s=ye[t.kind],r=t.kind==="drone",o=Math.min(s.radius,.41);if(t.wet=Math.max(0,t.wet-e*2.5),t.rustHold?t.rustHold=Math.max(0,t.rustHold-e):t.corrosion&&(t.corrosion=Math.max(0,t.corrosion-e),t.corrosion||(t.rustStunned=!1)),t.ramCooldown&&(t.ramCooldown=Math.max(0,t.ramCooldown-e)),t.glideShoveCooldown&&(t.glideShoveCooldown=Math.max(0,t.glideShoveCooldown-e)),t.directHit&&(t.directHit=Math.max(0,t.directHit-e)),n.slide(t,t.vx*e,t.vz*e,o,r),t.vx*=1-e*6,t.vz*=1-e*6,t.stun){if(t.stun=t.stun<=e+1e-8?0:t.stun-e,t.travelX=t.travelZ=0,t.sprint=void 0,t.threat){const Z=nr(t.kind,n.wave);Z&&this.threats.track(t.threat,t,n.player,Z,t.windup,0,n.blocked)}return}t.cooldown=Math.max(0,t.cooldown-e);const a=Bt(t.x,t.z);!r&&a!==ce&&this.dirty(a,e*(t.escort?.32:1)*(t.kind==="sludge"?.55:.048)),this.spawnClerk(t,e);const c=this.inHuntRange(t);if(c!==t.pursuingPlayer&&(t.pursuingPlayer=c,t.waypoint=ce,c&&(t.target?.type==="property"||t.target?.type==="build")&&this.endWindup(t)),t.target){if(this.brakeUnit(t,e,o,r),t.threat){const Z=nr(t.kind,n.wave);Z&&(this.threats.track(t.threat,t,n.player,Z,t.windup,e,n.blocked),t.facing=Math.PI/2-t.threat.heading)}t.windup=Math.max(0,t.windup-e),t.windup===0&&this.attack(t,t.target);return}if(t.open){if(t.cooldown>0){this.brakeUnit(t,e,o,r);return}t.open=!1}const l=this.aimUnit(t,a),h=l.at.x-t.x,d=l.at.z-t.z,u=Math.hypot(h,d);if(l.target||u<=.04){u>.04&&(t.facing=Math.atan2(h,d)),this.brakeUnit(t,e,o,r),l.target&&t.cooldown===0&&this.startWindup(t,l.at,l.target);return}const f=s.mass<2?c?1.4:1.32:1.2,g=s.speed*f*(n.short?1.3:1),x=1-_f(n.survivors.rank.rust)*zc(t.corrosion);let m=g*(1-t.wet*.19)*x;const p=g*e/Math.min(.49,.28+.04*s.mass),M=h/u,v=d/u,_=t.travelX??0,E=t.travelZ??0,T=_*M+E*v,A=E*M-_*v;if(t.kind==="courier")if(t.wet||t.directHit||T<g*.95||Math.abs(A)>T*.2||t.sprint&&t.sprint.x*M+t.sprint.z*v<.98||!this.clearRunway(t,M,v,o))t.sprint=void 0;else{const Z=t.sprint??={x:M,z:v,seconds:0};Z.seconds=Math.min(.6,Z.seconds+e),m*=1+.5*Math.max(0,(Z.seconds-.25)/.35)}let I=T<m?Math.min(m,T+p*(T<0?1.65:1)):Math.max(m,T-p*1.65),S=Math.sign(A)*Math.max(0,Math.abs(A)-p*(u<.42?2.8:1.55));const b=Math.hypot(I,S),P=b>m?m/b:1;I*=P,S*=P;const U=M*I-v*S,B=v*I+M*S,Y=Math.min(e,Math.min(.28,u)/Math.max(.01,b*P)),H=t.x,q=t.z;n.slide(t,U*Y,B*Y,o,r),t.travelX=t.x!==H?U:0,t.travelZ=t.z!==q?B:0,Math.abs(t.travelX)+Math.abs(t.travelZ)>.04&&(t.facing=Math.atan2(t.travelX,t.travelZ))}clearRunway(t,e,n,s){const r={x:t.x,z:t.z},o=e*.4,a=n*.4;for(let c=0;c<3;c++){const l=r.x+o,h=r.z+a;if(this.game.slide(r,o,a,s),r.x!==l||r.z!==h)return!1}return!0}brakeUnit(t,e,n,s){t.sprint=void 0;const r=Math.max(0,1-e*30),o=(t.travelX??0)*r,a=(t.travelZ??0)*r;t.travelX=Math.abs(o)>.04?o:0,t.travelZ=Math.abs(a)>.04?a:0,(t.travelX||t.travelZ)&&this.game.slide(t,t.travelX*e,t.travelZ*e,n,s)}aimUnit(t,e){const n=this.game;if(t.pursuingPlayer)return this.aimPlayer(t,e);if(t.kind==="drone")return this.aimDroneProperty(t);const s=this.aimExposedUtility(t);if(s)return s;const r=this.condemnation,o=t.kind==="developer"&&r.distance[e]>=0?r:n.navigation,a=o.target[e],c=n.map.objectives[a];if(o.distance[e]===0&&c?.hp>0)return{at:c,target:{type:"property",index:a}};const l=c??this.nearestObjective(t)??n.player,h=this.nearBreach(t,l,o.distance[e]<0);if(h)return h;const d=t.waypoint;if(d!==ce){const u=n.map.tiles[d];if(!n.blocked(d)&&Jt(u,t)>.08)return{at:u};t.waypoint=ce}if(t.kind==="inspector"){const u=this.aimInspector(t,e);if(u)return u}return this.followRoute(t,e,o)??{at:l}}aimExposedUtility(t){let e=nu+.35,n;for(const s of this.exposedUtilities){if(s.hp<=0)continue;const r=Jt(t,s);r>=e||!this.clearLane(t,s,r)||(n=s,e=r)}if(n)return t.waypoint=ce,e<=eu?{at:n,target:{type:"build",item:n}}:{at:n}}aimPlayer(t,e){const{player:n,map:s,blocked:r}=this.game,o=Jt(t,n),a=t.escort?void 0:nr(t.kind,this.game.wave);if(a&&o>1.6&&o<a.reach&&t.cooldown===0&&this.threats.ready(a.offsets.length)&&this.clearLane(t,n,o))return{at:n,target:{type:"volley"}};const c=V0[t.kind]??0;if(t.kind==="drone")return o<c?{at:n,target:{type:"area"}}:{at:n};const l=o<(ye[t.kind].radius+.63)*Rr;if((l||t.cooldown===0&&o<c)&&this.clearLane(t,n,o))return t.waypoint=ce,{at:n,target:{type:l?"player":"area"}};const h=this.pursuit,d=this.nearBreach(t,n,h.distance[e]<0);if(d)return d;if(t.kind==="courier"&&!t.directHit&&o>1.65&&o<=7&&(this.enemies.length>1||n.gliding)){const f=this.flank(t,o);if(f)return t.waypoint=ce,{at:f}}const u=t.waypoint;return u!==ce&&(u===e||h.distance[u]===h.distance[e]-1)&&!r(u)&&Jt(s.tiles[u],t)>.08?{at:s.tiles[u]}:(t.waypoint=ce,this.followRoute(t,e,h)??{at:n})}flank(t,e){const{player:n,blocked:s}=this.game,r=n.glideVelocity,o=n.gliding?Math.hypot(r.x,r.z):0,a=o>1?Math.min(.26,2.45/o,e*.62/o):0,c=(t.id&1?1:-1)*Math.min(1.95,(e-1.65)*.65)/e,l={x:n.x+r.x*a-(n.z-t.z)*c,z:n.z+r.z*a+(n.x-t.x)*c};if(!(s(Bt(l.x,l.z))||!this.clearLane(t,l,Jt(t,l))))return l}clearLane(t,e,n){const s=Math.ceil(n*3);for(let r=1;r<s;r++){const o=r/s;if(this.game.blocked(Bt(t.x+(e.x-t.x)*o,t.z+(e.z-t.z)*o)))return!1}return!0}breachReach(t){return 1.12+Math.min(.55,ye[t.kind].radius)}nearBreach(t,e,n){const s=e.x-t.x,r=e.z-t.z,o=s*s+r*r;if(o<.01)return;const a=this.game,c=ye[t.kind].mass>=3.5,l=n?.27:c?.63:.82,h=l*l*o;let d=Math.min(this.breachReach(t)**2,o),u,f;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){const m=Bt(t.x+x,t.z+g),p=a.map.tiles[m];if(!p||p.solid)continue;const M=p.x-t.x,v=p.z-t.z,_=M*M+v*v,E=M*s+v*r;if(_>=d||E<=0||E*E<h*_)continue;const T=a.scenery.propAt(m),A=T?void 0:a.obstacle(m);!T&&A?.kind!=="barrier"&&A?.kind!=="planter"||A?.kind==="barrier"&&!c&&!n&&E*E<.91*_*o||this.breachLane(t,p,m)&&(d=_,u=T??A,f=T?{type:"prop",prop:T}:{type:"build",item:A})}if(u&&f)return{at:u,target:f}}breachLane(t,e,n){const s=e.x-t.x,r=e.z-t.z,o=Math.sign(s),a=Math.sign(r),c=o?1/Math.abs(s):1/0,l=a?1/Math.abs(r):1/0;let h=Math.floor(t.x),d=Math.floor(t.z),u=o?(o>0?h+1-t.x:t.x-h)*c:1/0,f=a?(a>0?d+1-t.z:t.z-d)*l:1/0;const g=(x,m)=>{const p=Bt(x+.5,m+.5);return p!==n&&this.game.blocked(p)};if(g(h,d))return!1;for(;u<1||f<1;){if(Math.abs(u-f)<1e-8){if(g(h+o,d)&&g(h,d+a))return!1;h+=o,d+=a,u+=c,f+=l}else u<f?(h+=o,u+=c):(d+=a,f+=l);if(g(h,d))return!1}return!0}aimInspector(t,e){if(this.utilities.distance[e]===0){const n=this.game.deployables.find(s=>s.kind!=="barrier"&&Jt(t,s)<eu);if(n)return{at:n,target:{type:"build",item:n}}}return this.followRoute(t,e,this.utilities)}followRoute(t,e,n){let s=n.next(e);if(s!==e){if(t.kind==="sludge"){const r=this.game.map.tiles;for(const o of yf){const a=e+o;n.distance[a]===n.distance[e]-1&&(Math.abs(r[a].x-r[e].x)>1||r[a].dirt>r[s].dirt&&(s=a))}}return t.waypoint=s,{at:this.game.map.tiles[s]}}}aimDroneProperty(t){const e=this.nearestObjective(t);return e&&Jt(t,e)<2.7&&t.cooldown===0?{at:e,target:{type:"property",index:this.game.map.objectives.indexOf(e)}}:{at:e??this.game.player}}nearestObjective(t){let e,n=1/0;for(const[s,r]of this.game.map.objectives.entries()){if(!this.game.attackable(s))continue;const o=Jt(t,r);o>=n||(e=r,n=o)}return e}startWindup(t,e,n){if(n.type==="volley"){const o=nr(t.kind,this.game.wave),a=o&&this.threats.arm(t.id,t,e,o,this.game.blocked);if(!a)return;t.threat=a,t.windup=a.duration,t.target=n,t.windupDamage=0;return}t.target=n,t.windupDamage=0;const s=zs[t.kind],r=n.type==="area"||n.type==="property"&&(t.kind!=="developer"||mo(this.game.map.objectives[n.index]));s&&r?(t.impact={x:e.x,z:e.z},t.windup=s.windup+(this.game.call?t.kind==="permit"?.45:t.kind==="market"?.75:0:0)):t.windup=ff(t.kind)}endWindup(t){t.threat&&(this.threats.cancel(t.id),t.threat=void 0),t.target=null,t.impact=void 0,t.windup=0}attack(t,e){if(e.type==="volley"){const o=t.threat,a=nr(t.kind,this.game.wave);o&&a&&(this.threats.fire(t.id,o,a),this.game.signal("volley",o.from)),this.endWindup(t),t.cooldown=2.45;return}const n=t.impact;this.endWindup(t);const s=ye[t.kind],r=s.hit*(t.escort?.34:1)*(1+this.game.pressure*.07);if(t.cooldown=s.mass>=4?1.35:t.kind==="courier"?.78:.92,n||(t.cooldown*=.85),n&&e.type==="area"){this.landArea(t,n,t.kind==="permit"?r*.65:r,!1);return}if(n&&e.type==="property"&&(t.kind==="drone"||t.kind==="fund"||t.kind==="market")){this.landArea(t,n,r,!0);return}switch(e.type){case"player":{const o=Jt(t,this.game.player),a=(s.radius+.76)*Rr;o<=a&&this.clearLane(t,this.game.player,o)&&this.hitPlayer(t,a,r),t.kind==="market"&&(t.open=!0,t.cooldown=tu);break}case"build":this.hitBuild(t,e.item,r);break;case"prop":{const o=e.prop;if(this.game.scenery.propAt(o.cell)===o&&Jt(t,o)<=this.breachReach(t)&&this.breachLane(t,o,o.cell)){const a=s.mass>=3.5?1.7:1;this.game.scenery.strike(o.cell,Math.max(5,r)*a)}break}case"property":this.hitProperty(t,e.index,r,n);break}}hitPlayer(t,e,n){const{player:s}=this.game;s.hurt>0||Jt(s,t)>e||(s.hurt=.55,s.hp=Math.max(0,s.hp-n*(this.game.call?.66:1)),this.game.signal("hit",s,1))}hitBuild(t,e,n){const s=Bt(e.x,e.z);e.hp<=0||this.game.obstacle(s)!==e||Jt(t,e)>1.7*Rr||!this.breachLane(t,e,s)||(t.kind==="inspector"&&e.kind!=="barrier"&&(n=e.hp),t.kind==="dozer"&&(n*=2.25),e.kind==="barrier"&&(n*=.66),e.kind==="sprinkler"&&(n*=1.35),this.game.damageBuild(e,n))}hitProperty(t,e,n,s){const r=this.game,o=r.map.objectives[e];if(!(!r.attackable(e)||Jt(t,o)>3.6)){if(!r.call&&t.kind==="developer"&&s&&mo(o)){r.damageObjective(e,o.hp),o.construction=!0;for(const a of r.map.tiles)Lr(o,a)&&(a.ground="construction");r.say("Neon",`${o.name} is a permanent construction site.`);return}t.kind==="permit"&&s&&(this.hitPlayer(s,zs.permit.radius,n*.65),r.signal("claim",s)),r.damageObjective(e,n*(r.call?t.kind==="permit"?.56:.72:1)),o.hp>0&&r.signal("hit",o,.4),mo(o)&&r.say("Neon",`${o.name} is vulnerable to redevelopment.`)}}landArea(t,e,n,s){const r=this.game,o=zs[t.kind].radius;if(r.scenery.impact(e,o,n),this.hitPlayer(e,o,n*(r.call&&t.kind==="market"?.58:1)),s)for(let a=0;a<r.map.objectives.length;a++){const c=r.map.objectives[a];!r.attackable(a)||Jt(c,e)>o||r.damageObjective(a,n*(t.kind==="drone"?.45:1)*(r.call?.72:1))}if(t.kind==="permit"){r.signal("claim",e,o);return}if(t.kind==="market")t.open=!0,t.cooldown=tu,r.signal("stamp",e,o);else{this.paintImpact(e,o,t.kind==="fund");const a=t.kind==="drone"?3.2:2.5;t.cooldown=s?a:a*.88,r.signal(t.kind==="drone"?"sludge":"claim",e,o)}}paintImpact(t,e,n){const s=Math.ceil(e);for(let r=-s;r<=s;r++)for(let o=-s;o<=s;o++){const a=Bt(t.x+o,t.z+r);if(a===ce)continue;const c=this.game.map.tiles[a];c.solid||Jt(c,t)>e||(this.dirty(a,n?.67:.92),n&&(c.claimed=!0))}}spawnClerk(t,e){if(t.kind!=="replicator"||t.offspring>=O0||(t.spawnClock-=e,t.spawnClock>0)||(t.spawnClock=.5,this.replicas>=F0||this.enemies.length>=this.groundCap-4))return;const n=Bt(t.x,t.z);for(const s of Z0){const r=this.game.map.tiles[n+s];if(!(!r||Jt(t,r)>1.65||!this.safeSpawn("clerk",r))){this.spawn("clerk",r,!0),t.offspring++,t.spawnClock=7;return}}}dirty(t,e){const n=this.game.map.tiles[t];n.dirt=Math.min(1,n.dirt+e*(1-n.wet*.78))}}const Bc={rotor:["Meter Wasp","An orbiting service drone chips at a nearby machine. Higher ranks hit harder."],ring:["Drain Bell","Automatically sends a pressure ring through nearby machines. Higher ranks widen the ring."],echo:["Pressure Echo","Manual Pulse kills in the inner ⅔ start up to 5 fading blasts. First 3 stun. II: wave 4+ · III: wave 7+."],gate:["Pressure Gate","Adds 12% side-gear impact per rank. Pair with Drain Bell III from wave 4."],coil:["Return Coil","Gear recharges 12% faster per rank. Pair with Meter Wasp III from wave 4."],rust:["Rust Injector","Keep the hose on a bot for 0.7s to rust its drive. Slows movement up to 36%, even on bosses."],kickturn:["Kickturn","Upgrade your brake dash: release Glide and steer back at speed. Each turn still costs 4 L."],magnet:["Salvage Reel","Adds 1.4 m of pickup range per rank. Pair with Drain Bell III from wave 4."],surge:["Gutter Surge","Drain Bell fork: a second wave hits beyond the ring. Locks out Catch Basin."],basin:["Catch Basin","Drain Bell fork: manual Pulse reels in salvage and pushes wet bots 50% harder. Locks out Gutter Surge."],wing:["Wasp Fleet","Evolution: Meter Wasp clips a second machine for half damage per volley."],patch:["Pit Stop","Restore 25 crew health immediately."],flush:["Tank Flush","Restore 40 litres of hose water immediately."],voucher:["Overtime Voucher","Bank 12 civic points for field works or repairs."]},Sf=128,sm=["rotor","ring","gate","coil","magnet"],rm=[{wave:1,level:2},{wave:4,level:6},{wave:7,level:8}],om=4,am=[2,4,7],cm=Object.freeze([]),lm=8,hm=4.5,lu=.12,um=4.5,dm=1.65,fm=3.1,pm=.5;class mm{drops=[];rank={kickturn:0,echo:0,rust:0,rotor:0,ring:0,gate:0,coil:0,magnet:0};surge=!1;basin=!1;wing=!1;xp=0;level=1;unspent=0;offers=[];drafting=!1;rerolls=1;time=0;ringFlash=0;ringRadius=0;ringOrigin={x:0,z:0};beams=[];drone={x:0,z:0};serial=0;defeats=0;wavesStarted=0;echoOfferedAt=0;echoOfferedRank=-1;rustOfferedRank=0;nextOpeningDraftAt=0;drawSeed;rotorClock=0;ringClock=0;echoClock=-1;constructor(t){this.drawSeed=(t^1919247724)>>>0}random(){return this.drawSeed=Math.imul(this.drawSeed,1664525)+1013904223>>>0,this.drawSeed/4294967296}get goal(){return this.level===1?lm:this.level*5+Math.max(0,this.level-4)*2}get pending(){return this.unspent}get draftLevel(){return this.unspent?this.level-this.unspent+1:this.level}get choices(){return this.drafting?this.offers:cm}openDraft(){return!this.unspent||this.drafting?!1:(this.offers.length||this.roll(),this.drafting=!0,!0)}closeDraft(){return this.drafting?(this.drafting=!1,!0):!1}roll(t=[]){const e=this.draftLevel,n=sm.filter(m=>this.rank[m]<3),s=nh[this.rank.rust],r=s&&this.wavesStarted>=s.wave&&e>=s.level,o=e===4&&!this.rank.rust&&!t.length;r&&!o&&n.push("rust");const a=[];this.wavesStarted>=om&&(!this.surge&&!this.basin&&this.rank.ring===3&&(this.rank.gate&&a.push("surge"),this.rank.magnet&&a.push("basin")),!this.wing&&this.rank.rotor===3&&this.rank.coil&&a.push("wing"));const c=rm.filter(m=>this.wavesStarted>=m.wave&&e>=m.level).length,l=e>=3&&e%2===1,h=this.rank.echo<c,d=h&&!t.length&&a.length<(l?2:3)&&(c>this.echoOfferedAt||this.rank.echo!==this.echoOfferedRank);h&&!d&&e>=5&&n.push("echo");const u=am[this.rank.kickturn];u&&this.wavesStarted>=u&&n.push("kickturn");const f=n.map(m=>({card:m,order:this.random()+(t.includes(m)?2:0)})).sort((m,p)=>m.order-p.order).map(m=>m.card),g=[...a,...f];d&&(g.splice(l?1:2,0,"echo"),this.echoOfferedAt=c,this.echoOfferedRank=this.rank.echo),o&&g.splice(a.length,0,"rust");const x=["patch","flush","voucher"];if(a.length<3&&l){const m=(e-3)/2%x.length,p=x.slice(m).concat(x.slice(0,m)).find(M=>!t.includes(M));p&&(x.splice(x.indexOf(p),1),g.splice(2,0,p))}if(t.length&&g.length<6){const m=g.filter(M=>!a.includes(M)&&t.includes(M)),p=[...g.filter(M=>!m.includes(M)),...x.filter(M=>!t.includes(M)),...m,...x.filter(M=>t.includes(M))];this.offers=p.slice(0,3)}else this.offers=[...g,...x].slice(0,3);if(r&&!t.length&&this.rank.rust>this.rustOfferedRank){if(!this.offers.includes("rust")){const m=this.offers.findLastIndex(p=>f.includes(p)&&p!=="echo");m!==-1&&(this.offers[m]="rust")}this.offers.includes("rust")&&(this.rustOfferedRank=this.rank.rust)}!t.length&&e===2&&!this.rank.ring&&!this.rank.rotor&&!this.offers.some(m=>m==="ring"||m==="rotor")&&(this.offers[1]=f.find(m=>m==="ring"||m==="rotor"))}reroll(){return!this.rerolls||!this.choices.length?!1:(this.rerolls--,this.roll(this.choices),!0)}bankDrafts(){const t=this.wavesStarted===1;if(!(t&&this.time+1e-8<this.nextOpeningDraftAt)){for(;this.xp>=this.goal;)if(this.xp-=this.goal,this.level++,this.unspent++,t){this.nextOpeningDraftAt=this.time+hm;break}}}choose(t){return this.choices.includes(t)?(t==="surge"?this.surge=!0:t==="basin"?this.basin=!0:t==="wing"?this.wing=!0:t in this.rank&&this.rank[t]++,this.unspent--,this.offers=[],this.closeDraft(),!0):!1}drop(t,e){this.defeats++;const n=e>=16?"cache":this.defeats%17===0?"magnet":"xp",s=n==="cache"?12:Math.max(1,Math.min(5,Math.round(e/2)));if(this.drops.length>=Sf){let r=this.drops[0],o=1/0;for(const a of this.drops){const c=(a.x-t.x)**2+(a.z-t.z)**2;c<o&&(o=c,r=a)}r.value+=s,(n==="cache"||n==="magnet"&&r.kind==="xp")&&(r.kind=n);return}this.drops.push({x:t.x,z:t.z,id:++this.serial,kind:n,value:s,pulling:!1})}clearDistrict(){this.drops.length=0,this.endWave()}endWave(){this.closeDraft(),this.beams.length=0,this.ringFlash=0,this.echoClock=-1}startWave(){this.wavesStarted++,this.bankDrafts(),this.rerolls=1,this.rotorClock=0,this.ringClock=0,this.echoClock=-1}get pickupReach(){return 2.2+1.4*this.rank.magnet}catchBasin(t,e){if(!this.basin)return;const n=(this.pickupReach+e)**2;for(const s of this.drops)(s.x-t.x)**2+(s.z-t.z)**2<=n&&(s.pulling=!0)}pickup(t,e){const n=this.pickupReach;for(let s=this.drops.length-1;s>=0;s--){const r=this.drops[s],o=e.x-r.x,a=e.z-r.z,c=Math.hypot(o,a);if(c<n&&(r.pulling=!0),!r.pulling)continue;const l=t*(8+Math.min(c*2,16));if(c>l+.38){r.x+=o*l/c,r.z+=a*l/c;continue}if(this.xp+=r.value,r.kind!=="xp")for(const h of this.drops)h.pulling=!0;this.drops[s]=this.drops[this.drops.length-1],this.drops.pop()}this.bankDrafts()}tick(t,e,n,s){this.time+=t,this.pickup(t,e);const r=this.time*2.35;this.drone.x=e.x+Math.cos(r)*.84,this.drone.z=e.z+Math.sin(r)*.84;for(let h=this.beams.length-1;h>=0;h--)(this.beams[h].life-=t)<=0&&this.beams.splice(h,1);this.ringFlash=Math.max(0,this.ringFlash-t);const o=1+this.rank.gate*lu,a=1/(1+this.rank.coil*lu);if(this.rank.rotor&&(this.rotorClock-=t)<=0){let h;for(let d=0;d<(this.wing?2:1);d++){let u,f=um**2;for(const g of n){if(g.hp<=0||g===h)continue;const x=(g.x-this.drone.x)**2+(g.z-this.drone.z)**2;x<f&&(f=x,u=g)}if(!u)break;s(u,(2+2*this.rank.rotor)*o*(d===0?1:.5)),h??=u,this.beams.push({x:u.x,z:u.z,life:.17})}this.rotorClock=h?dm*a:.18}if(!this.rank.ring)return;const c=1.7+this.rank.ring*.5,l=(h,d,u)=>{const f=h**2,g=u===void 0?-1:u**2,x=(4+this.rank.ring)*o*d;let m=!1;for(const p of n){if(p.hp<=0)continue;const M=(p.x-e.x)**2+(p.z-e.z)**2;M>f||M<=g||(s(p,x),m=!0)}return m&&(this.ringOrigin.x=e.x,this.ringOrigin.z=e.z,this.ringRadius=h,this.ringFlash=.38),m};if(this.echoClock>=0&&(this.echoClock-=t)<=0&&(l(3.6+this.rank.ring*.5,pm,c),this.echoClock=-1),(this.ringClock-=t)<=0){const h=l(c,1);this.ringClock=h?fm*a:.21,h&&this.surge&&(this.echoClock=.37)}}}const gm=[[2.5,8.5],[-5.5,-.5],[-9.5,2.5],[8.5,1.5],[3.5,-5.5],[-2.5,-5.5],[-4.5,9.5],[11.5,-1.5],[-11.5,-2.5,"crate"],[4.5,10.5],[-15.5,-4.5],[15.5,4.5],[18.5,-11.5],[-15.5,13.5],[5.5,14.5],[-22.5,2.5],[22.5,-2.5],[3.5,-13.5],[4.5,7.5],[-9.5,-6.5],[9.5,-6.5],[7.5,-12.5],[-7.5,-12.5],[6.5,13.5],[9.5,15.5],[12.5,17.5],[14.5,14.5]],hu=["sawhorse","crate","drum"],uu={sawhorse:12,crate:19,drum:30};class xm{constructor(t){this.opened=t}opened;props=[];cells=new Map;revision=0;populate(t,e){for(const[n,[s,r,o]]of gm.entries()){if(e.some(u=>Math.hypot(u.x-s,u.z-r)<1.7)||t.objectives.some(u=>Math.abs(s-u.x)<=u.w/2+1&&Math.abs(r-u.z)<=u.d/2+1))continue;const a=Bt(s,r),c=t.tiles[a];if(!c||c.ground!=="paving")continue;let l=!0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const g=Bt(s+f,r+u);(!t.tiles[g]||t.tiles[g].solid||this.cells.has(g))&&(l=!1)}if(!l)continue;const h=o??hu[this.props.length%hu.length],d={x:s,z:r,kind:h,cell:a,capacity:uu[h],hp:uu[h],stage:0,angle:n%4*Math.PI/2+.13};this.props.push(d),this.cells.set(a,d)}this.revision++}blocked(t){return this.cells.has(t)}propAt(t){return this.cells.get(t)}strike(t,e){const n=this.cells.get(t);n&&this.damage(n,e)}impact(t,e,n){for(const s of this.props){if(s.hp===0)continue;const r=Math.hypot(s.x-t.x,s.z-t.z);r<e&&this.damage(s,n*(1-.45*r/e))}}damage(t,e){if(!(e>0)||t.hp===0)return;t.hp=Math.max(0,t.hp-e);const n=t.hp===0?2:t.hp<t.capacity*.65?1:0;t.stage!==n&&(t.stage=n,this.revision++,n===2&&(this.cells.delete(t.cell),this.opened()))}}const du=2.4,fu=3;class vm{count=0;best=0;bonus=0;remaining=0;get progress(){return this.remaining/du}get badge(){return this.count<fu?null:this.count>=16?"OVERPRESSURE":this.count>=10?"SCRAP STORM":this.count>=6?"PILEUP":"CHAIN REACTION"}step(t){this.count&&(this.remaining-=t,this.remaining<1e-8&&this.end())}add(){this.count++,this.best=Math.max(this.count,this.best),this.remaining=du,this.count>=fu&&(this.bonus+=Math.min(24,this.count*2))}end(){this.count=0,this.remaining=0}}const Da=1/60,Yi={price:12,liters:40,limit:5},ci={price:12,health:25,maxHealth:100},pu=10,_m=10,Mm=4,ym=3.1,mu=4.4,bm=2,sr=.25,Sm=5.4,wm=48,gu=2,xu="Protect the marked properties. Keep an open lane to a tap.",Em={normal:[20,90],short:[9,11]},Tm={normal:[20,46],short:[9,24]},Am=Object.keys(Hr),Cm={width:0,reach:0,force:0,tank:0,refill:0,recycle:0,sprinkler:0,barrier:0,helper:0,permit:0,economy:0,reserve:0};function vu(i){const t=_n("croatia")+1,e=i.tiles.filter(({x:n,z:s})=>Math.max(Math.abs(n),Math.abs(s))<t);return{report:e,pavement:e.filter(n=>Gn(n)>=0)}}class _u{constructor(t=!1,e=1396856147,n=!1){this.short=t,this.rng=e||1,this.survivors=new mm(e),this.survivors.startWave();const s=n?Tm:Em;this.durations=t?s.short:s.normal,this.timer=this.durations[0],this.loadCivicSites(),n?(this.call={target:jh[0],missed:0,limit:w0},this.say("Dispatch","One address per wave. Start when you’re ready.",6)):this.say("Dispatch","Protect the marked properties. Use prep to place a sprinkler.",9)}short;map=Oh("croatia");scoring=vu(this.map);scrap=new Zp;streak=new vm;scrapBlocked=(t,e)=>this.blocked(Bt(t,e));scenery=this.newScenery();player=this.newPlayer();phase="prep";timer;wave=1;pressure=0;points=36;emergencyTanks=0;deployables=[];events=[];notice=null;build=null;choices=[];levels={...Cm};pickup=null;stamp=0;evicted=!1;disabled=0;liters=0;completed=0;call=null;navigation=new Ns;housingCheck=new Ns;placementKey=ce;placementValid=!1;durations;survivors;fight=new im(this);occupied=new Map;noticeTime=0;fragranceSite=Uh;clankerGrants=0;lastClankerWave=0;repairPermits=0;hintTimes=new Map;runningClock=0;worldClock=0;cleanSeconds=0;desirability=0;defenseScore=0;cleanWork=0;efficiencyCredit=0;announcedWater=!1;glideHeld=!1;kickturn=new N0;hoseBusy=!1;refillTap;refillSeconds=0;layoutChanged=!0;rng;get threats(){return this.fight.threats.bolts}get airdrops(){return this.fight.airdrops}get landings(){return this.fight.landings.vessels}get enemies(){return this.fight.enemies}get score(){const t=260*this.completed,e=Math.floor(this.cleanSeconds*(this.short?5:1)),n=this.defenseScore,s=Math.max(0,Math.floor(this.efficiencyCredit-this.liters*.75)),r=this.streak.bonus;return{total:t+e+n+s+r,waves:t,clean:e,defense:n,efficiency:s,chain:r}}get forecast(){const t=this.phase==="prep"?this.wave:Math.min(this.wave+1,pu),e=Nh[t]??xu,n=Qo[t],s=this.map.objectives.find(o=>o.hp>0&&o.hp<o.capacity*.55);let r="";return this.player.water<this.player.tank*.3?r=" Your tank is low. Refill at the west blue tap.":s?r=` ${s.name} is exposed. Repair it during prep.`:t>1&&!this.deployables.length&&(r=" Use prep to place a defense."),`Wave ${t}: ${e}${n?` ${n}`:""}${r}`}get interaction(){return this.findInteraction()}get placement(){return this.placementAt(this.player.aim)}placementAt(t){if(this.phase!=="prep"||!this.build)return null;const e=Bt(t.x,t.z);return e===ce?null:{at:this.map.tiles[e],valid:this.canPlace(this.build,e)}}step(t,e){if(!(this.phase==="upgrade"||this.phase==="summary"||this.survivors.choices.length)){if(this.phase==="eviction"||this.phase==="defeat"){const n=this.timer-t;this.timer=n<=1e-8?0:n,this.evicted&&(this.stamp=1-this.timer/mu),this.timer===0&&(this.phase="summary");return}if(this.clock(t),this.movePlayer(t,e),this.phase==="combat"&&(this.streak.step(t),this.fight.step(t,e),this.player.water<=0&&(this.player.thrusting=!1)),this.player.hp<=0||!this.call&&!this.map.objectives.some(n=>n.hp>0)){this.finish(!1);return}if(!(this.phase==="prep"&&(this.survivors.pickup(t,this.player),this.call))){if(this.call&&this.phase==="combat"&&this.map.objectives[this.call.target].hp<=0){this.resolve(!0);return}this.phase==="combat"&&this.fight.stepGear(t),this.timer=Math.max(0,this.timer-t),(this.timer<=1e-8||this.phase==="combat"&&this.fight.cleared)&&this.advance()}}}stepPractice(t,e){this.clock(t),this.movePlayer(t,e),this.fight.practiceHose(t,e),this.player.water<=0&&(this.player.thrusting=!1)}get emergencyTankLimit(){return Yi.limit+this.levels.reserve}get kickturnsRemaining(){return this.kickturn.remaining(this.survivors.rank.kickturn,this.player.gliding)}get canBuyTank(){return this.phase==="prep"&&this.player.hp>0&&!this.survivors.choices.length&&this.emergencyTanks<this.emergencyTankLimit&&this.points>=Yi.price}buyEmergencyTank(){return this.canBuyTank?(this.points-=Yi.price,this.emergencyTanks++,this.signal("build",this.player),!0):!1}get canUseTank(){return(this.phase==="prep"||this.phase==="combat")&&this.player.hp>0&&!this.survivors.choices.length&&this.emergencyTanks>0&&Math.ceil(this.player.water)<this.player.tank}useEmergencyTank(){return this.canUseTank?(this.emergencyTanks--,this.player.water=Math.min(this.player.tank,this.player.water+Yi.liters),this.signal("refill",this.player),!0):!1}get mechRepairHealth(){return Math.max(0,Math.min(ci.health,ci.maxHealth-this.player.hp))}get canRepairMech(){return(this.phase==="prep"||this.phase==="upgrade")&&!this.survivors.choices.length&&this.player.hp>0&&this.mechRepairHealth>0&&this.points>=ci.price}repairMech(){return this.canRepairMech?(this.points-=ci.price,this.player.hp+=this.mechRepairHealth,this.signal("build",this.player),!0):!1}skip(){this.phase==="prep"&&!this.survivors.choices.length&&this.advance()}select(t){this.phase==="prep"&&!this.survivors.choices.length&&(this.build=t===this.build?null:t)}place(t,e=!0){if(this.phase!=="prep"||!this.build||this.survivors.choices.length)return!1;const n=Bt(t.x,t.z);if(!this.canPlace(this.build,n)){const l=this.points<ai[this.build].cost?"Not enough civic points.":"Invalid site. Keep routes to the tap, terminal and properties.";return e&&this.say("Dispatch",l,2.4),!1}const{x:s,z:r}=this.map.tiles[n],o=this.build,a=ai[o].hp+(o==="barrier"||o==="planter"?this.levels.barrier*40:0),c={x:s,z:r,kind:o,hp:a,capacity:a};return this.points-=ai[o].cost,this.deployables.push(c),this.occupied.set(n,c),this.layoutChanged=!0,this.placementKey=ce,this.signal("build",c),!0}interact(){if(this.survivors.choices.length)return!1;const t=this.findInteraction();if(!t)return!1;switch(t.kind){case"helper":return this.grantUtility(),!0;case"pickup":this.pickup=null,this.placementKey=ce,this.points+=9,this.say("Clanker","Claude Code Fragrance: +9 CP. Top notes of cedar. Dry-down of permission prompts.",6);break;case"repair":this.repair(t.target);break}return!1}get canDraft(){return this.player.hp>0&&(this.phase==="prep"||this.phase==="combat")}openFieldDraft(){return!this.canDraft||!this.survivors.openDraft()?!1:(this.player.spraying=!1,this.player.thrusting=!1,this.signal("upgrade",this.player),!0)}closeFieldDraft(){return this.survivors.closeDraft()}chooseFieldCard(t){return!this.canDraft||!this.survivors.choose(t)?!1:(t==="patch"&&(this.player.hp=Math.min(100,this.player.hp+25)),t==="flush"&&(this.player.water=Math.min(this.player.tank,this.player.water+40)),t==="voucher"&&(this.points+=12),this.signal("stamp",this.player),!0)}buyUpgrade(t){return this.phase!=="upgrade"||!this.choices.includes(t)?!1:(this.applyUpgrade(t),this.choices=[],this.nextWave(),!0)}applyUpgrade(t){if(this.levels[t]++,t==="permit"&&this.repairPermits++,t==="tank"&&(this.player.tank+=Dc,this.player.water+=Dc),t==="barrier")for(const e of this.deployables)this.isWall(e.kind)&&(e.capacity+=40,e.hp+=40);this.signal("upgrade",this.player)}grantUtility(){if(this.notice?.grant&&(this.notice=null),this.clankerGrants>=4)return;if(!this.clankerGrants){this.points+=5,this.clankerGrants++,this.lastClankerWave=this.wave,this.say("Clanker","Field grant issued: +5 CP. I put the rest of the funding in the plan.",4.5,{grant:!0});return}if(this.wave-this.lastClankerWave<4-this.levels.helper)return;const t=this.deployables.some(n=>n.kind==="sprinkler");let e;this.player.water<this.player.tank/2&&this.levels.refill<3?e="refill":t&&this.levels.sprinkler<3?e="sprinkler":e=$p.find(n=>this.levels[n]<3),e&&(this.clankerGrants++,this.lastClankerWave=this.wave,this.applyUpgrade(e),this.say("Clanker",`Free field upgrade: ${Hr[e].name}. ${Hr[e].description}`,6,{grant:!0}))}random(){return this.rng^=this.rng<<13,this.rng^=this.rng>>>17,this.rng^=this.rng<<5,(this.rng>>>0)/4294967296}signal(t,e,n){this.events.push({kind:t,at:{x:e.x,z:e.z},strength:n})}say(t,e,n=5,s){if(!(s?.subtitle&&this.notice&&!this.notice.subtitle)){if(t==="Neon"||t==="Hydrogen"){const r=`${t}:${e}`;if((this.hintTimes.get(r)??0)>this.runningClock)return;this.hintTimes.set(r,this.runningClock+(t==="Neon"?22:55))}this.notice={speaker:t,text:e,...s},this.noticeTime=n}}blocked=t=>{const e=this.occupied.get(t);return this.scenery.blocked(t)||t===ce||this.map.tiles[t].solid||e!==void 0&&this.isWall(e.kind)};slide(t,e,n,s,r=!1){this.clearAt(t.x+e,t.z,s,r)&&(t.x+=e),this.clearAt(t.x,t.z+n,s,r)&&(t.z+=n)}obstacle(t){return this.occupied.get(t)}refreshRoutes(){this.layoutChanged&&(this.layoutChanged=!1,this.buildFlow(this.navigation,ce,!0))}attackable(t){return(!this.call||this.call.target===t)&&(this.map.objectives[t]?.hp??0)>0}damageObjective(t,e){if(!this.attackable(t))return;const n=this.map.objectives[t];if(n.hp=Math.max(0,n.hp-e),!(n.hp>0)){if(this.layoutChanged=!0,this.call){this.signal("claim",n);return}for(const s of this.map.tiles)Lr(n,s)&&(s.claimed=!0,s.dirt=Math.max(s.dirt,.75));this.say("Neon",`${n.name} has been claimed. Defend the remaining properties.`,6),this.signal("claim",n)}}removeBuild(t){this.occupied.delete(Bt(t.x,t.z)),this.deployables.splice(this.deployables.indexOf(t),1),this.layoutChanged=!0,this.placementKey=ce}damageBuild(t,e){t.hp-=e,!(t.hp>0)&&(this.removeBuild(t),this.signal("claim",t))}wreck(t,e,n=!1,s){n&&this.phase==="combat"&&this.streak.add(),this.survivors.drop(t,e),this.disabled++,this.points+=e,this.efficiencyCredit+=e*3;const r=n&&this.phase==="combat"?this.streak.count:0;return this.events.push({kind:"shutdown",at:{x:t.x,z:t.z},from:s,streak:r}),r}clean(t,e){if(t===ce)return;const n=this.map.tiles[t],s=Math.min(n.dirt,e);n.dirt-=s,n.dirt<.001&&(n.dirt=0),n.wet=Math.max(n.wet,.8),this.cleanWork+=s,this.cleanWork>=2.5&&(this.points++,this.cleanWork-=2.5),this.efficiencyCredit+=s*1.4}isWall(t){return t==="barrier"||t==="planter"}newPlayer(){const{x:t,z:e}=this.map.start;return{x:t,z:e,hp:100,water:Ic,tank:Ic,pulseCooldown:0,burstCharge:0,glideVelocity:{x:0,z:0},thrusting:!1,gliding:!1,refilling:!1,hurt:0,aim:{x:t,z:e-1},moving:!1,spraying:!1,streamEnd:{x:t,z:e},nozzle:"narrow",mutator:"standard",streamLanes:[]}}advance(){this.phase==="prep"?(this.phase="combat",this.timer=this.durations[1],this.build=null,this.announcedWater=!1,this.refreshRoutes(),this.fight.begin(this.timer,Xp[this.wave]),this.signal("wave",this.player),this.say("Neon",Nh[this.wave]??xu)):this.phase==="combat"&&this.resolve()}resolve(t=!1){t&&this.call?this.call.missed++:this.completed++,this.survivors.endWave(),this.streak.end(),this.fight.clear(),this.player.moving=!1,this.player.spraying=!1,this.stopRefill(),this.stopGlide();for(let c=this.deployables.length-1;c>=0;c--){const l=this.deployables[c];l.kind==="barrier"&&this.removeBuild(l)}const e=this.call&&this.map.objectives[this.call.target],n=e?3*e.hp/e.capacity:this.map.objectives.reduce((c,l)=>c+l.hp/l.capacity,0),s=this.scoring.report.reduce((c,l)=>c+(1-l.dirt)*(l.claimed?.25:1),0)/this.scoring.report.length;this.defenseScore+=Math.round(42*n);const r=t?7:6+Math.floor(4*n+s*5);if(this.points+=r+bm*this.levels.economy,this.desirability=Math.min(1.5,this.desirability+s*n*.06),this.pressure=(this.call?this.wave:this.completed)*.58+this.desirability,this.call&&this.call.missed>=this.call.limit){this.finish(!1);return}if(this.wave===pu){this.finish(!0);return}(this.call||this.wave>=3)&&(this.player.hp=Math.min(ci.maxHealth,this.player.hp+(this.call?32:10))),this.timer=0,this.phase="upgrade";const o=Am.filter(c=>this.levels[c]<3);this.choices=Array.from({length:3},()=>o.splice(Math.floor(this.random()*o.length),1)[0]);const a=Qo[this.wave+1];a?this.say("Hydrogen",`Next shift: ${a}`,8):this.completed===1&&this.say("Hydrogen","Clean streets earn more CP and draw investors.",8),this.signal("upgrade",this.player)}nextWave(){this.wave++,this.survivors.startWave(),this.phase="prep",this.timer=this.durations[0];const t=t0(this.wave);if(this.map.district!==t){this.survivors.clearDistrict(),this.map=Oh(t),this.scoring=vu(this.map);const{x:n,z:s}=this.map.start;Object.assign(this.player,{x:n,z:s,aim:{x:n,z:s-1},streamEnd:{x:n,z:s}}),this.deployables=[],this.occupied.clear(),this.pickup=null,this.layoutChanged=!0,this.loadCivicSites()}if(this.wave>=5&&(this.map.taps[1].active=!1),this.wave===7&&o0(this.map),this.wave===zh[this.map.district]&&(this.pickup=this.fragranceSite),this.call){const n=this.call.target;this.call.target=jh[this.wave-1];for(const s of this.map.objectives)s.hp=s.capacity,delete s.construction;this.layoutChanged=!0,this.call.target!==n&&this.stageCrew(this.map.objectives[this.call.target]),this.player.water=this.player.tank}this.placementKey=ce;const e=Qo[this.wave];if(e)this.say("Hydrogen",e,8);else{const n=Fh[this.wave%Fh.length];this.say("Hydrogen",n,5,{subtitle:!0})}}finish(t){this.fight.cancelAirdrops(),this.fight.landings.clear(),this.fight.threats.clear(),this.survivors.endWave(),this.streak.end(),this.evicted=t,this.player.burstCharge=0,this.player.spraying=!1,this.stopRefill(),this.stopGlide(),this.player.moving=!1,this.build=null,this.notice=null,this.phase=t?"eviction":"defeat",this.timer=t?mu:ym,this.signal(t?"stamp":"defeat",this.player)}clearAt(t,e,n,s){const r=Bt(t-n,e-n),o=Bt(t+n,e+n);return r===ce||o===ce?!1:s?!0:!this.blocked(r)&&!this.blocked(o)&&!this.blocked(Bt(t+n,e-n))&&!this.blocked(Bt(t-n,e+n))}canPlace(t,e){if(e===ce||this.scenery.blocked(e)||this.points<ai[t].cost||this.occupied.has(e))return!1;const n=this.map.tiles[e],s=Math.max(Math.abs(n.x-this.player.x),Math.abs(n.z-this.player.z));if(n.solid||n.claimed||n.ground==="construction"||s<=.5+sr)return!1;const{gates:r,objectives:o,taps:a,helper:c,start:l}=this.map,h=this.pendingFragrance;if(r.some(x=>Jt(n,x)<1.5)||o.some(x=>Jt(n,x)<1.65)||a.some(x=>Jt(n,x)<1.15)||Jt(n,c)<1.15||Jt(n,l)<1.15||h&&Jt(n,h)<1.15)return!1;if(!this.isWall(t))return!0;const d=Bt(this.player.x,this.player.z),u=e*this.map.tiles.length+d;if(u===this.placementKey)return this.placementValid;this.placementKey=u;const f=this.housingCheck;if(this.buildFlow(f,e),r.some(x=>f.distance[Bt(x.x,x.z)]<0))return this.placementValid=!1;f.clear(),f.seed(d),f.fill(this.blocked,e);const g=x=>f.distance[Bt(x.x,x.z)]>=0;return this.placementValid=g(a[0])&&g(c)&&(!h||g(h))&&o.every(x=>x.hp<=0||this.map.tiles.some((m,p)=>f.distance[p]>=0&&Lr(x,m))),this.placementValid}gatesForCall(){return this.map.gates.filter(t=>this.navigation.distance[Bt(t.x,t.z)]>=0).sort((t,e)=>this.navigation.distance[Bt(t.x,t.z)]-this.navigation.distance[Bt(e.x,e.z)])}stageCrew(t){this.refreshRoutes();const e=this.gatesForCall().find(h=>this.navigation.distance[Bt(h.x,h.z)]>=5),n=e&&{cell:Bt(e.x,e.z)};if(n){let h=n.cell;for(;this.navigation.distance[h]>2;){const u=this.navigation.next(h);if(u===h)break;h=u}const d=this.map.tiles[h];if(d&&this.clearAt(d.x,d.z,sr,!1)){this.moveCrewTo(d);return}}const s=[...this.map.taps].filter(h=>h.active).sort((h,d)=>Jt(h,t)-Jt(d,t))[0],r=s?{x:s.x-t.x,z:s.z-t.z}:{x:0,z:1},o=Math.hypot(r.x,r.z)||1,a={x:t.x+r.x*3.1/o,z:t.z+r.z*3.1/o};let c=null,l=1/0;for(const h of this.map.tiles){const d=Jt(h,a);d>=l||Jt(h,t)<2.5||!this.clearAt(h.x,h.z,sr,!1)||(l=d,c=h)}c&&this.moveCrewTo(c)}moveCrewTo({x:t,z:e}){Object.assign(this.player,{x:t,z:e,aim:{x:t,z:e-1},streamEnd:{x:t,z:e}})}buildFlow(t,e=ce,n=!1){t.clear();for(let s=0;s<this.map.objectives.length;s++){const r=this.map.objectives[s];if(!(r.hp<=0||n&&!this.attackable(s)))for(let o=0;o<this.map.tiles.length;o++)o!==e&&!this.blocked(o)&&Lr(r,this.map.tiles[o])&&t.seed(o,s)}t.fill(this.blocked,e)}get pendingFragrance(){return this.wave<zh[this.map.district]?this.fragranceSite:this.pickup}newScenery(){return new xm(()=>{this.layoutChanged=!0,this.placementKey=ce})}loadCivicSites(){this.scrap.clear(),this.scenery=this.newScenery();const t=this.housingCheck,{start:e,taps:n,helper:s}=this.map;t.clear(),t.seed(Bt(e.x,e.z)),t.fill(this.blocked);const r=[...n,s,e];this.fragranceSite=this.nearestCivicSite(Uh,r,1.2),this.scenery.populate(this.map,[...r,...this.map.gates,this.fragranceSite])}nearestCivicSite(t,e,n){let s,r=1/0;for(let o=0;o<this.map.tiles.length;o++){if(this.housingCheck.distance[o]<0)continue;const a=this.map.tiles[o],c=Jt(t,a);c>=r||e.some(l=>Jt(a,l)<n)||(s=a,r=c)}if(!s)throw new Error(`No reachable civic site in ${this.map.district}`);return s}findInteraction(){if(this.phase!=="prep"&&this.phase!=="combat")return null;if(this.pickup&&Jt(this.player,this.pickup)<1.65)return{kind:"pickup",label:"Collect Claude Code Fragrance"};if(Jt(this.player,this.map.helper)<1.8)return{kind:"helper",label:"Ask a Clanker"};const t=this.phase==="prep"?this.nearRepair():null;return t?{kind:"repair",label:`Repair ${"name"in t?t.name:ai[t.kind].name} · ${this.repairCost} CP`,target:t}:this.closestTap()?{kind:"refill",label:this.player.water>=this.player.tank?"Tank full":this.hoseBusy?"Release spray to refill":this.glideHeld?"Release glide to refill":this.player.gliding?"Refill after coasting":"Auto-refilling"}:null}closestTap(){return this.map.taps.find(t=>t.active&&Jt(t,this.player)<1.85)??this.deployables.find(t=>t.kind==="tap"&&t.hp>0&&Jt(t,this.player)<1.85)}nearRepair(){return this.map.objectives.find(t=>t.hp>0&&t.hp<t.capacity&&Jt(t,this.player)<3)??this.deployables.find(t=>t.hp<t.capacity&&Jt(t,this.player)<1.6)}get repairCost(){return this.repairPermits>0?Mm:_m}repair(t){const e=this.repairCost;if(this.points<e){this.say("Dispatch",`A repair costs ${e} civic points.`,3);return}this.points-=e,this.repairPermits>0&&this.repairPermits--,t.hp=Math.min(t.capacity,t.hp+65),this.signal("build",t),this.say("Dispatch","Repair approved and billed.")}movePlayer(t,e){const n=this.player,s=this.map.tiles[Bt(n.x,n.z)],r=Sm*(s.claimed?.69:1-s.dirt*.22),o=Math.hypot(e.x,e.z),{x:a,z:c}=n,l=n.glideVelocity,h=e.glide&&n.water>0?Math.min(t,n.water/Kh):0,d=!n.thrusting&&h>0,u=Math.hypot(l.x,l.z)>=Tr,f=h>0||n.gliding;if(this.glideHeld=!!e.glide,this.kickturn.steer(n,e,o,t,this.survivors.rank.kickturn)&&(n.water-=Fc,this.liters+=Fc,this.events.push({kind:"glide",at:{x:a,z:c},from:{x:a-e.x/o,z:c-e.z/o}})),n.thrusting=h>0,n.thrusting){const p=o>.08;let M=p?e.x:u?l.x:e.aim.x-a,v=p?e.z:u?l.z:e.aim.z-c;const _=Math.hypot(M,v);M=_>.001?M/_:0,v=_>.001?v/_:-1,d&&this.events.push({kind:"glide",at:{x:a,z:c},from:{x:a-M,z:c-v}});const E=Math.min(n.water,h*Kh);n.water=Math.max(0,n.water-E),n.water<=1e-8&&(n.water=0),this.liters+=E,this.travel(h,M*Os,v*Os,"thrust")}const g=t-h;if(g>0&&(o||l.x||l.z)){const p=r/Math.max(1,o);this.travel(g,e.x*p,e.z*p,f?"coast":"walk")}n.thrusting&&=n.water>0;const x=Math.hypot(l.x,l.z);n.gliding=n.thrusting||f&&(o?x>r+1e-6:x>=Tr),!o&&x<Tr&&!n.thrusting&&(l.x=l.z=0),n.moving=Math.abs(n.x-a)+Math.abs(n.z-c)>.001,n.aim.x=e.aim.x,n.aim.z=e.aim.z,n.pulseCooldown=Math.max(0,n.pulseCooldown-t),n.hurt=Math.max(0,n.hurt-t),this.hoseBusy=e.spray||e.burst||!!e.releaseBurst||e.pulse;const m=!this.hoseBusy&&!this.glideHeld&&!f&&n.water<n.tank&&this.closestTap();m?this.refill(t,m):this.stopRefill(),this.phase==="combat"&&n.water<n.tank*.15&&!this.announcedWater&&(this.announcedWater=!0,this.say("Neon","Low water. Release the hose near a blue tap to refill automatically. The hose still trickles at empty.")),n.water>n.tank*.45&&(this.announcedWater=!1)}refill(t,e){const n=this.player,s=e===this.refillTap?this.refillSeconds:0;this.refillTap=e;const r=Math.min(t,gu-s);this.refillSeconds=s+r;const o=1+(s+this.refillSeconds)/(2*gu),a=wm*(o*r+2*(t-r));n.water=Math.min(n.tank,n.water+a*(1+.4*this.levels.refill)),n.refilling=n.water<n.tank,n.refilling||this.stopRefill(),this.runningClock%.25<t&&this.signal("refill",n)}stopRefill(){this.refillTap=void 0,this.refillSeconds=0,this.player.refilling=!1}stopGlide(){this.kickturn.reset(),this.player.thrusting=!1,this.player.gliding=!1,this.player.glideVelocity.x=this.player.glideVelocity.z=0,this.glideHeld=!1}travel(t,e,n,s){const r=this.player,o=r.glideVelocity,a=Math.ceil(t*Os/sr),c=t/a;for(let l=0;l<a;l++){const h=o.x,d=o.z;U0(o,e,n,c,s);const u=(h+o.x)*c*.5,f=(d+o.z)*c*.5,{x:g,z:x}=r;if(this.slide(r,u,f,sr),u&&r.x===g&&(o.x=0),f&&r.z===x&&(o.z=0),s==="walk"||this.phase!=="combat")continue;const m=Math.hypot(r.x-g,r.z-x)/c;m>=Tr&&this.fight.ramGlide({x:g,z:x},r,m)}}clock(t){if(this.scrap.step(t,this.scrapBlocked),this.runningClock+=t,this.noticeTime-=t,this.noticeTime<=0&&(this.notice=null),this.worldClock+=t,this.worldClock<.2)return;const e=this.worldClock;this.worldClock=0;let n=0;for(const s of this.map.tiles)s.wet=Math.max(0,s.wet-e*.65);if(this.phase==="combat"){for(const s of this.scoring.pavement)!s.solid&&!s.claimed&&(n+=1-s.dirt);this.cleanSeconds+=e*n/70}}}const Rm={prep:"Preparation",combat:"Defense",upgrade:"Equipment",eviction:"Rezoned",defeat:"Evacuation",summary:"Report"},Pm=["planter","barrier","sprinkler","tap"],Lm=new Intl.NumberFormat,En=i=>Lm.format(Math.round(i)),Im=i=>`${Math.round(i*100)}%`,Hc=()=>document.documentElement.classList.contains("touch-play"),Vr=i=>Hc()?i.replace(/Tap E/g,"Tap Use"):i;function Xt(i){return document.getElementById(i)}function vn(i,t){i.textContent!==t&&(i.textContent=t)}function Ue(i,t){i.hidden!==t&&(i.hidden=t)}function _e(i,t=String){const e=Xt(i);let n;return s=>{s!==n&&(n=s,vn(e,t(s)))}}function Ye(i,t){Xt(i).addEventListener("click",t)}function Dm(i){return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}function km(i,t,e){i.max!==e&&(i.max=e),i.value!==t&&(i.value=t)}function na(i,t){const e=t?"true":"false";i.getAttribute("aria-pressed")!==e&&i.setAttribute("aria-pressed",e)}function Xn(i,t,e,n=""){const s=document.createElement(t);return n&&(s.className=n),s.textContent=e,i.append(s),s}function ih(i,t=""){const e=document.createElement("button");return e.type="button",e.className=t,i.append(e),e}function Um(i,t,e,n){const s=ai[t],r=ih(i,"build-button");r.dataset.kind=t,r.title=`${s.name} · ${s.cost} civic points. ${Vr(s.description)}`,r.setAttribute("aria-label",`${s.name}, ${s.cost} civic points`),r.setAttribute("aria-description",Vr(s.description)),r.setAttribute("aria-pressed","false");const o=document.createElementNS("http://www.w3.org/2000/svg","svg"),a=document.createElementNS(o.namespaceURI,"use");o.setAttribute("aria-hidden","true"),a.setAttribute("href",`#${t}-icon`),o.append(a),r.append(o);const c=String(e+1);return r.setAttribute("aria-keyshortcuts",c),Xn(r,"kbd",c).setAttribute("aria-hidden","true"),Xn(r,"span",s.name,"tool-name"),Xn(r,"span",String(s.cost),"tool-cost"),r.addEventListener("click",()=>n(t)),{choice:r,kind:t,cost:s.cost}}function zm(i){return i.map.objectives.some(({hp:t,capacity:e})=>t>0&&t<=e*.25)?"An objective is close to being claimed.":i.player.hp<=28?"Low health. Keep clear of the machines.":i.player.water<=i.player.tank*.2?"Low water. Refill at a blue tap.":""}const Nm={"Marina Flats":"Marina","Old Post House":"Post","Market Square":"Market","Co-op Housing":"Co-op","Tram Depot":"Depot","Union Square":"Union","Northbank Co-op":"Northbank","Maple Court":"Maple","Library Commons":"Library"};function Fm(i,t){const e=document.createElement("div");e.className="objective",Xn(e,"span",t,"objective-full"),Xn(e,"span",Nm[t]??t,"objective-short").setAttribute("aria-hidden","true"),e.title=t;const n=Xn(e,"strong",""),s=document.createElement("progress");return s.setAttribute("aria-label",`${t} integrity`),e.append(s),i.append(e),{row:e,value:n,bar:s,shown:-1}}class Om{constructor(t,e){this.dashboard=e;const n=Xt("build-buttons");this.tools=Pm.map((s,r)=>Um(n,s,r,t.select)),Ye("skip-prep",t.skip),Ye("open-bench",t.openBench),Ye("repair-mech",()=>t.repairMech("field")),Ye("pause-game",t.pause),this.measureHudHeader(),this.mountLeftRail()}dashboard;root=Xt("hud");skip=Xt("prep-actions");bench=Xt("open-bench");repair=Xt("repair-mech");repairQuote=Xt("repair-mech-quote");phase=_e("phase-name",t=>Rm[t]);wave=_e("wave-number",t=>`Wave ${t}`);time=_e("wave-clock",Dm);districtCode=_e("district-code");districtName=_e("district-name");chain=Xt("scrap-chain");chainCount=_e("scrap-chain-count",t=>`${t}×`);chainLabel=_e("scrap-chain-label");chainProgress=-1;objectives=Xt("objective-list");trackedObjectives=null;gauges=[];build=Xt("build-tools");tools;hint=_e("build-hint");interaction=Xt("interaction");interactionKey=Xt("interaction-key");interactionLabel=_e("interaction-label");warning=Xt("warning");notice=Xt("notice");noticeSpeaker=_e("notice-speaker");noticeText=_e("notice-text");policy=Xt("policy-notice");policyText=_e("policy-text");measureHudHeader(){const t=this.root.querySelector(".hud-top");t&&new ResizeObserver(()=>{if(this.root.hidden)return;const e=t.getBoundingClientRect().bottom-this.root.getBoundingClientRect().top;this.root.style.setProperty("--hud-header-end",`${Math.ceil(e)}px`)}).observe(t)}mountLeftRail(){const t=this.root.querySelector(".hud-overview"),e=this.objectives.closest(".objectives");if(!t||!e)return;const n=matchMedia("(min-width: 1100px) and (min-height: 720px)"),s=[e,this.build,this.policy].map(a=>{const c=document.createComment("Compact HUD position");return a.before(c),{node:a,home:c}});let r=!1;const o=()=>{const a=n.matches&&!Hc();if(a===r)return;r=a;const c=document.activeElement;for(const{node:l,home:h}of s)r?t.append(l):h.after(l);this.root.classList.toggle("hud-left-stacked",r),c instanceof HTMLElement&&document.activeElement!==c&&this.root.contains(c)&&c.focus({preventScroll:!0})};n.addEventListener("change",o),new MutationObserver(o).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),o()}draw(t,e,n){const{phase:s}=t,r=Gp[t.map.district];this.root.dataset.phase!==s&&(this.root.dataset.phase=s),this.districtCode(r.code),this.districtName(r.site),this.phase(s),this.wave(t.wave),this.time(Math.max(0,Math.ceil(t.timer))),this.dashboard.draw(t),Ue(this.skip,s!=="prep"),Ue(this.bench,s!=="prep"),this.drawRepair(t),this.drawChain(t),this.drawObjectives(t.map.objectives),this.drawTools(t,n),this.drawBulletins(t,e)}drawRepair(t){const e=t.phase==="prep"&&t.player.hp>0&&t.mechRepairHealth>0;Ue(this.repair,!e);const n=!e||!t.canRepairMech;if(this.repair.disabled!==n&&(this.repair.disabled=n),!e)return;const s=Math.ceil(t.mechRepairHealth),r=ci.price,o=t.canRepairMech?`+${s} HP · ${r} CP`:`Need ${r} CP`;vn(this.repairQuote,o);const a=`Repair mech: restore ${s} HP for ${r} CP`;this.repair.title!==a&&(this.repair.title=a)}drawChain(t){const e=t.streak,n=e?.badge;if(t.phase!=="combat"||!e||!n){Ue(this.chain,!0);return}this.chainCount(e.count),this.chainLabel(n);const s=e.count>=16?"3":e.count>=6?"2":"1";this.chain.dataset.tier!==s&&(this.chain.dataset.tier=s);const r=Math.round(e.progress*100);this.chainProgress!==r&&(this.chainProgress=r,this.chain.style.setProperty("--chain",String(r/100))),Ue(this.chain,!1)}drawObjectives(t){this.trackedObjectives!==t&&(this.trackedObjectives=t,this.objectives.replaceChildren(),this.gauges=t.map(({name:e})=>Fm(this.objectives,e)));for(let e=0;e<t.length;e++){const{hp:n,capacity:s}=t[e],r=this.gauges[e],{row:o,value:a,bar:c}=r,l=Math.max(0,Math.ceil(n));if(r.shown===l&&c.max===s)continue;r.shown=l;const h=l===0?"lost":l<=s*.25?"low":"intact";o.dataset.state!==h&&(o.dataset.state=h),vn(a,l?String(l):"Lost"),km(c,l,s)}}drawTools(t,e){const n=t.phase==="prep";Ue(this.build,!n),this.build.dataset.placement!==e.state&&(this.build.dataset.placement=e.state);const s=e.preview?e.preview.valid?"valid":"blocked":"none";this.build.dataset.preview!==s&&(this.build.dataset.preview=s);const r=String(e.suggestions.length);this.build.dataset.options!==r&&(this.build.dataset.options=r),this.hint(e.hint);for(const{choice:o,kind:a,cost:c}of this.tools){const l=a===t.build,h=!n||!l&&t.points<c;o.disabled!==h&&(o.disabled=h),na(o,l)}}drawBulletins(t,e){const{interaction:n,notice:s}=t;if(n){const c=Hc();this.interactionLabel(Vr(n.label)),Ue(this.interactionKey,c||n.kind==="refill")}Ue(this.interaction,!n);const r=zm(t);vn(this.warning,r),Ue(this.warning,!r);const o=t.phase==="prep"?Qo[t.wave]:void 0;o&&this.policyText(o),Ue(this.policy,!o);const a=s&&s.text!==o&&(!s.subtitle||e);a&&(this.noticeSpeaker(s.speaker),this.noticeText(Vr(s.text))),Ue(this.notice,!a)}}function Mu(i,t,e){const n=Xt(i),s=Xt(`${i}-value`),r=()=>vn(s,Im(n.valueAsNumber));n.valueAsNumber=t,r(),n.addEventListener("input",()=>{r();const o=n.valueAsNumber;e(i==="volume"?{volume:o}:{sensitivity:o})})}function Bm(i,t){Mu("volume",i.volume,t),Mu("sensitivity",i.sensitivity,t);const e=Xt("graphics-quality");e.value=i.graphics,e.addEventListener("change",()=>t({graphics:df(e.value)}));const n=Xt("reduce-effects");n.checked=i.reduced,document.documentElement.dataset.reduced=String(n.checked),n.addEventListener("change",()=>{document.documentElement.dataset.reduced=String(n.checked),t({reduced:n.checked})});const s=Xt("subtitles");s.checked=i.subtitles,s.addEventListener("change",()=>t({subtitles:s.checked}))}class Hm{answer=Xt("answer");forecast=_e("clanker-forecast");grant=Xt("clanker-grant");selected=null;constructor(t){const e=Xt("questions");for(const{question:n,answer:s}of qp){const r=ih(e);r.textContent=n,r.setAttribute("aria-pressed","false"),r.addEventListener("click",()=>this.reply(r,s))}Ye("close-helper",t)}reset({forecast:t,notice:e}){this.selected&&na(this.selected,!1),this.selected=null,vn(this.answer,"Choose a question to get field advice."),this.forecast(t),e?.grant&&vn(this.grant,e.text),Ue(this.grant,!e?.grant)}reply(t,e){this.selected!==t&&(this.selected&&na(this.selected,!1),this.selected=t,na(t,!0),vn(this.answer,Vr(e)))}}class Vm{total=_e("score-total",En);wavePoints=_e("score-waves",En);clean=_e("score-clean",En);defense=_e("score-defense",En);efficiency=_e("score-efficiency",En);chain=_e("score-chain",En);waves=_e("record-waves",En);disabled=_e("record-disabled",En);longest=_e("record-chain",En);water=_e("record-liters",t=>`${En(t)} L`);title=_e("summary-title");caption=_e("summary-caption");draw(t){const{score:e}=t;this.title(t.evicted?"YOU HAVE BEEN EVICTED":"EMERGENCY EVACUATION"),this.caption(t.evicted?"Shift complete. The city has rezoned the block. Your lease was outside the context window.":"The work order closed before the shift was complete."),this.total(e.total),this.wavePoints(e.waves),this.clean(e.clean),this.defense(e.defense),this.efficiency(e.efficiency),this.chain(e.chain),this.waves(t.completed),this.disabled(t.disabled),this.longest(t.streak?.best??0),this.water(t.liters)}}function Gm(i,t,e,n){return i?i.phase==="summary"?"summary":i.phase==="defeat"?"evacuation":i.phase==="eviction"?"stamp":t||(e?"helper":i.phase==="upgrade"?"upgrade":"field"):n?"settings":"dispatch"}function Wm(i){const t=Xt("upgrade-service");t.append(Xt("mech-service").content.cloneNode(!0));const e=t.querySelector("[data-mech-service-status]"),n=t.querySelector("[data-mech-repair]");return e.id="upgrade-repair-status",n.setAttribute("aria-describedby",e.id),n.addEventListener("click",()=>i.repairMech("upgrade")),s=>{const r=Math.floor(s.player.hp),o=Math.ceil(s.mechRepairHealth),a=o===0;vn(e,`${r}/${ci.maxHealth} HP · ${s.points} CP available`),vn(n,a?"Full health":`+${o} HP · ${ci.price} CP`),n.disabled!==!s.canRepairMech&&(!s.canRepairMech&&document.activeElement===n&&e.focus({preventScroll:!0}),n.disabled=!s.canRepairMech);const c=a?"Mech at full health":`Repair mech: restore ${o} HP for ${ci.price} CP`;n.getAttribute("aria-label")!==c&&n.setAttribute("aria-label",c)}}class Xm{constructor(t,e,n){this.actions=t,this.settings=e,this.field=new Om(t,n),this.controlsHelp=new Bp(()=>this.street.focus({preventScroll:!0})),this.clanker=new Hm(t.closeHelper),this.mechService=Wm(t),Bm(e,t.settings),Ye("start-run",()=>t.start(!1)),Ye("start-short",()=>t.start(!0)),Ye("open-settings",()=>this.configure(!0)),Ye("settings-back",()=>this.configure(!1)),Ye("resume-game",t.resume),Ye("close-bench",t.resume),Ye("pause-restart",t.restart),Ye("pause-menu",t.menu),Ye("evacuation-restart",t.restart),Ye("summary-restart",t.restart),Ye("summary-menu",t.menu),document.addEventListener("keydown",s=>this.modalKeys(s))}actions;settings;dispatch=Xt("dispatch");hud=Xt("hud");street=document.getElementById("street");cover=Xt("cover");overlays={settings:Xt("settings"),bench:Xt("bench"),helper:Xt("helper"),upgrade:Xt("upgrade"),stamp:Xt("stamp"),evacuation:Xt("evacuation"),summary:Xt("summary")};field;controlsHelp;clanker;mechService;report=new Vm;menuBest=_e("menu-best",En);summaryBest=_e("summary-best",En);surface="dispatch";configuring=!1;draw(t,e,n,s,r){const o=Gm(t,e,n,this.configuring);this.controlsHelp.drawSpawn(t,o==="field"),t||this.menuBest(s);const a=o!==this.surface;if(o==="summary"&&t?(a&&this.report.draw(t),this.summaryBest(s)):t&&(o==="field"||a)&&this.field.draw(t,this.settings.subtitles,r),t&&o==="stamp"){const c=String(t.stamp>=.4);this.cover.dataset.departing!==c&&(this.cover.dataset.departing=c)}a&&(o==="settings"&&this.drawSettings(!!t),t&&o==="helper"&&this.clanker.reset(t),t&&o==="upgrade"&&this.drawUpgrade(t)),t&&o==="upgrade"&&this.mechService(t),this.show(o,!!t)}configure(t){this.configuring=t,t&&this.drawSettings(!1),this.show(t?"settings":"dispatch",!1)}drawSettings(t){this.controlsHelp.drawPause(t),vn(Xt("settings-title"),t?"Shift paused":"Settings"),vn(Xt("settings-caption"),"Adjust audio, aim, effects and subtitles."),Ue(Xt("settings-back"),t),Ue(Xt("resume-game"),!t),Ue(Xt("pause-restart"),!t),Ue(Xt("pause-menu"),!t)}drawUpgrade(t){vn(Xt("upgrade-caption"),`Wave ${t.wave} cleared. Pick one to continue.`);const e=Xt("upgrade-choices");e.replaceChildren();for(const[n,s]of t.choices.entries())this.mountUpgrade(e,t,s,n)}mountUpgrade(t,e,n,s){const r=Hr[n],o=ih(t,"upgrade-choice"),a=String(s+1);o.setAttribute("aria-keyshortcuts",a),hf(o,n),Xn(o,"strong",r.name),Xn(o,"span",r.description,"upgrade-description");const c=Xn(o,"span",`Level ${e.levels[n]+1}/3`,"upgrade-level");Xn(c,"kbd",a).setAttribute("aria-hidden","true"),o.addEventListener("click",()=>this.actions.upgrade(n))}show(t,e){const n=t!=="dispatch"&&t!=="field";if(Ue(this.dispatch,e),Ue(this.hud,!e||t==="summary"||t==="stamp"||t==="evacuation"),t===this.surface)return;const s=this.surface;this.surface=t,this.dispatch.inert=n,this.hud.inert=n,this.street.inert=n,Ue(this.cover,!n),this.cover.dataset.surface=t;for(const[r,o]of Object.entries(this.overlays))Ue(o,r!==t);n?this.overlays[t].querySelector("h2")?.focus({preventScroll:!0}):t==="field"?this.street.focus({preventScroll:!0}):Xt(s==="settings"?"open-settings":"game-title").focus({preventScroll:!0})}modalKeys(t){if(this.cover.hidden)return;if(t.key==="Escape"&&this.configuring){this.configure(!1);return}if(t.key!=="Tab")return;const e="button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], details > summary",n=this.cover.querySelector(":scope > :not([hidden])"),s=Array.from(n?.querySelectorAll(e)??[]).filter(c=>c.getClientRects().length>0);if(!s.length){t.preventDefault();return}const r=s[0],o=s[s.length-1],a=document.activeElement;a&&s.includes(a)&&a!==(t.shiftKey?r:o)||(t.preventDefault(),(t.shiftKey?o:r).focus())}}const qm=`<svg xmlns="http://www.w3.org/2000/svg" id="dashboard-art" width="1312" height="291" viewBox="64 43 1312 291" role="group" aria-labelledby="dashboard-title desktop-hud-description">
  <title id="dashboard-title">Breakwater cockpit</title>
  <desc id="desktop-hud-description">Live water and health dials, nozzle fittings, reserves, civic points, Pulse recharge, and acquired mech gadgets.</desc>
  <defs>
    <clipPath id="water-clip"><circle cx="450" cy="215" r="79"/></clipPath>
    <clipPath id="health-clip"><circle cx="990" cy="215" r="79"/></clipPath>
    <path id="dash-reserve-bottle" d="M5 0H11V4L15 7V22H1V7L5 4Z"/>
    <path id="dash-nozzle-body" d="M4 13H10V9H17V23H10V19H4Z"/>
    <path id="dash-gadget-back" d="M0 5L5 0H63L68 5V29L63 34H5L0 29Z"/>
    <path id="dash-dial-track" d="M-71 52 A88 88 0 1 1 71 52" pathLength="100"/>
    <g id="dash-dial-ticks" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M0 -77v9 M-37.3 -67.3l2.4 4.4 M37.3 -67.3l-2.4 4.4 M-63.8 -43.1l4.1 2.8 M63.8 -43.1l-4.1 2.8"/>
    </g>
    <g id="dash-pulse-segments">
      <path d="M608 238h13l-2 10h-13Z"/>
      <path d="M627 238h13l-2 10h-13Z"/>
      <path d="M646 238h13l-2 10h-13Z"/>
      <path d="M665 238h13l-2 10h-13Z"/>
      <path d="M684 238h13l-2 10h-13Z"/>
      <path d="M703 238h13l-2 10h-13Z"/>
      <path d="M722 238h13l-2 10h-13Z"/>
      <path d="M741 238h13l-2 10h-13Z"/>
      <path d="M760 238h13l-2 10h-13Z"/>
      <path d="M779 238h13l-2 10h-13Z"/>
      <path d="M798 238h13l-2 10h-13Z"/>
      <path d="M817 238h13l-2 10h-13Z"/>
      <path d="M836 238h13l-2 10h-13Z"/>
      <path d="M855 238h13l-2 10h-13Z"/>
    </g>
    <clipPath id="dash-pulse-charge">
      <rect id="dash-pulse-level" x="606" y="238" width="262" height="10"/>
    </clipPath>
  </defs>
  <g id="dashboard-face" font-family="Bahnschrift, system-ui, sans-serif" font-weight="680" fill="#fff">
    <!-- One silhouette around both dials, with a lowered channel for Pulse. -->
    <path id="dash-structure" class="dash-back" d="M527 159L554 214L580 238H860L886 214L913 159A95 95 0 1 1 913 271L888 279L866 285H574L552 279L527 271A95 95 0 1 1 527 159Z"/>
    <path id="dash-nozzle-dock" class="dash-back dash-wing" d="M218 171L235 154H308Q313 154 320 157L364 172Q371 175 377 180L394 192V235Q394 241 388 244L361 254Q351 259 340 259H235L218 244Z"/>
    <path class="dash-wing" d="M229 174L240 164H304Q309 164 315 166L334 173H345Q351 173 349 180L343 201H229Z M229 211H342Q348 211 347 217L344 229Q343 232 340 235L331 245Q329 247 325 247H239L229 238Z" fill="#122738"/>
    <path class="dash-wing" d="M229 205H343" fill="none" stroke="#304758" stroke-width="1.5"/>
    <g id="dash-pulse">
      <path id="dash-pulse-recess" d="M558 229L578 244H862L882 229L889 234L874 265L860 275H580L566 265L551 234Z" fill="#122738"/>
      <g id="dash-pulse-readout" transform="translate(0 16.5)">
        <use href="#dash-pulse-segments" fill="#263d50"/>
        <use href="#dash-pulse-segments" fill="#6ab7bd" clip-path="url(#dash-pulse-charge)"/>
        <path d="M580 232L571 244H578L575 254L587 240H580L582 232Z" class="dash-bolt" fill="#6ab7bd"/>
      </g>
      <foreignObject id="dash-pulse-mount" x="553" y="236" width="334" height="47"/>
    </g>
    <g id="nozzle-1" class="dash-wing dash-nozzle-row" transform="translate(230 162)">
      <text id="dash-mod-0" x="69" y="25" font-size="15" fill="#8dffe7"></text>
      <title id="dash-nozzle-0">Nozzle 1</title>
      <g transform="translate(23 4)" class="dash-nozzle-sign">
        <use href="#dash-nozzle-body"/>
        <path id="dash-jet-0" transform="translate(7 4)" d="M12 12H34" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <rect class="dash-nozzle-active" x="10" y="14" width="3" height="12" rx="1"/>
    </g>
    <g id="nozzle-2" class="dash-wing dash-nozzle-row" transform="translate(230 209)">
      <text id="dash-mod-1" x="69" y="25" font-size="15" fill="#8dffe7"></text>
      <title id="dash-nozzle-1">Nozzle 2</title>
      <g transform="translate(23 4)" class="dash-nozzle-sign">
        <use href="#dash-nozzle-body"/>
        <path id="dash-jet-1" transform="translate(7 4)" d="M12 12H34" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <rect class="dash-nozzle-active" x="10" y="14" width="3" height="12" rx="1"/>
      <text x="91" y="25" font-size="15" text-anchor="middle">Q</text>
      <foreignObject id="dash-nozzle-mount" x="0" y="-2" width="118" height="40"/>
    </g>
    <g id="reserve" class="dash-wing" aria-hidden="true">
      <path id="dash-reserve-back" class="dash-back" d="M372 294H393L408 286H488L512 300V321L504 331H365L351 320V307Z"/>
      <g id="dash-reserve-segments" transform="translate(0 301)">
        <use href="#dash-reserve-bottle" x="364"/>
        <use href="#dash-reserve-bottle" x="386"/>
        <use href="#dash-reserve-bottle" x="408"/>
        <use href="#dash-reserve-bottle" x="430"/>
        <use href="#dash-reserve-bottle" x="452"/>
      </g>
      <text id="dash-reserve-value" x="490" y="321" font-size="20" text-anchor="middle">0/5</text>
    </g>
    <g id="civil-points" class="dash-wing" aria-hidden="true">
      <path id="dash-points-back" class="dash-back" d="M972 294H1043L1053 302V322L1044 331H985L976 322Z"/>
      <path transform="translate(65 -2)" d="M969 312C965 312 961 314 961 316C961 319 976 319 976 316C976 314 973 312 969 312ZM961 318C963 321 974 321 976 318V321C973 324 964 324 961 321ZM961 323C964 326 973 326 976 323V325C973 328 964 328 961 325Z" fill="#ff8201"/>
      <text id="dash-points-value" x="1007" y="321" font-size="20" text-anchor="middle">36</text>
    </g>
    <!-- The backing only extends under columns that have earned gadgets. -->
    <path id="dash-gadget-upper" class="dash-back dash-wing" d="M1041 185L1089 163H1148L1157 172V209H1041Z"/>
    <path id="dash-gadget-upper-extension" class="dash-back dash-wing" d="M1129 163H1211L1221 173V209H1129Z"/>
    <path id="dash-gadget-lower" class="dash-back dash-wing" d="M1041 207H1157V244L1147 254H1089L1041 238Z"/>
    <path id="dash-gadget-lower-extension" class="dash-back dash-wing" d="M1129 207H1221V244L1211 254H1129Z"/>
    <g id="gadget-row-1" class="dash-wing dash-gadget-row" transform="translate(1083 168)">
      <g id="gadget-1" class="dash-gadget" data-empty="true">
        <title id="dash-gadget-title-1">Empty gadget slot</title>
        <use href="#dash-gadget-back" class="dash-module"/>
        <use id="dash-gadget-icon-1" x="10" y="4" width="26" height="26" class="dash-gadget-sign"/>
        <text id="dash-gadget-rank-1" x="50" y="23" font-size="17" text-anchor="middle"/>
      </g>
      <g id="gadget-2" class="dash-gadget" data-empty="true" transform="translate(64 0)">
        <title id="dash-gadget-title-2">Empty gadget slot</title>
        <use href="#dash-gadget-back" class="dash-module"/>
        <use id="dash-gadget-icon-2" x="10" y="4" width="26" height="26" class="dash-gadget-sign"/>
        <text id="dash-gadget-rank-2" x="50" y="23" font-size="17" text-anchor="middle"/>
      </g>
    </g>
    <g id="gadget-row-2" class="dash-wing dash-gadget-row" transform="translate(1083 214)">
      <g id="gadget-3" class="dash-gadget" data-empty="true">
        <title id="dash-gadget-title-3">Empty gadget slot</title>
        <use href="#dash-gadget-back" class="dash-module"/>
        <use id="dash-gadget-icon-3" x="10" y="4" width="26" height="26" class="dash-gadget-sign"/>
        <text id="dash-gadget-rank-3" x="50" y="23" font-size="17" text-anchor="middle"/>
      </g>
      <g id="gadget-4" class="dash-gadget" data-empty="true" transform="translate(64 0)">
        <title id="dash-gadget-title-4">Empty gadget slot</title>
        <use href="#dash-gadget-back" class="dash-module"/>
        <use id="dash-gadget-icon-4" x="10" y="4" width="26" height="26" class="dash-gadget-sign"/>
        <text id="dash-gadget-rank-4" x="50" y="23" font-size="17" text-anchor="middle"/>
      </g>
    </g>
    <!-- The moving readouts sit inside the fixed chassis. -->
    <g id="water" class="dash-water" aria-hidden="true">
      <g class="dash-dial-body">
        <circle id="water-back" class="dash-dial-face" cx="450" cy="215" r="79"/>
        <path id="water-liquid" d="M352 198H548V311H352Z" fill="#57b0f2" fill-opacity="0.35" clip-path="url(#water-clip)"/>
        <g transform="translate(450 215)" fill="none" stroke-width="3.5">
          <use href="#dash-dial-track" stroke="#263d50"/>
          <path id="water-sweep" d="M-71 52 A88 88 0 1 1 71 52" pathLength="100" stroke="#57b0f2" stroke-dasharray="100 100"/>
        </g>
        <use href="#dash-dial-ticks" transform="translate(450 215)" color="#57b0f2" opacity="0.62"/>
        <path fill="#57b0f2" transform="translate(0 71)" d="M450 174C448 179 443 183 443 187A7 7 0 0 0 457 187C457 183 452 179 450 174Z"/>
        <text id="dash-kickturns" x="450" y="185" text-anchor="middle" font-size="16" fill="#9bd5ff">TURN 1</text>
        <text id="water-value" x="450" y="235" font-size="44" text-anchor="middle" class="dash-face-value">300</text>
      </g>
      <g id="dash-splashes">
        <circle cx="360" cy="176" r="3.3" style="--splash-delay:0.000s"/>
        <circle cx="346" cy="172" r="2.4" style="--splash-delay:-0.048s"/>
        <circle cx="335" cy="162" r="2" style="--splash-delay:-0.096s"/>
        <circle cx="343" cy="189" r="3.2" style="--splash-delay:-0.144s"/>
        <circle cx="329" cy="198" r="2.7" style="--splash-delay:-0.192s"/>
        <circle cx="323" cy="178" r="1.8" style="--splash-delay:-0.240s"/>
        <circle cx="359" cy="200" r="3.5" style="--splash-delay:-0.288s"/>
        <circle cx="349" cy="205" r="1.8" style="--splash-delay:-0.336s"/>
      </g>
    </g>
    <g id="health" class="dash-health" aria-hidden="true">
      <circle id="health-back" class="dash-dial-face" cx="990" cy="215" r="79"/>
      <path id="health-liquid" d="M892 198H1088V311H892Z" fill="#b50023" fill-opacity="0.57" clip-path="url(#health-clip)"/>
      <g transform="translate(990 215)" fill="none" stroke-width="3.5">
        <use href="#dash-dial-track" stroke="#263d50"/>
        <path id="health-sweep" d="M-71 52 A88 88 0 1 1 71 52" pathLength="100" stroke="#e14b61" stroke-dasharray="100 100"/>
      </g>
      <use href="#dash-dial-ticks" transform="translate(990 215)" color="#e14b61" opacity="0.68"/>
      <path fill="#e14b61" transform="translate(0 71)" d="M987.5 176H992.5V181.5H998V186.5H992.5V192H987.5V186.5H982V181.5H987.5Z"/>
      <text id="health-value" x="990" y="235" font-size="44" text-anchor="middle" class="dash-face-value">100</text>
    </g>
  </g>
</svg>
`,wf=["rotor","ring","echo","rust","kickturn","gate","coil","magnet"],Ef=["width","reach","force","tank","refill","recycle","reserve"],Vc=4,Ym=[...wf,"wing","surge","basin",...Ef];function Zm({survivors:i,levels:t}){const e=[];if(i)for(const n of wf){const s=i.rank[n];if(!s)continue;let r=n;if(n==="rotor"&&i.wing&&(r="wing"),n==="ring"&&i.surge&&(r="surge"),n==="ring"&&i.basin&&(r="basin"),e.push({id:r,name:Bc[r][0],rank:n==="kickturn"?s+1:s,evolved:r!==n}),e.length===Vc)return e}for(const n of Ef){const s=t[n];if(s&&(e.push({id:n,name:Hr[n].name,rank:s,evolved:!1}),e.length===Vc))break}return e}const $m={narrow:"M12 12H34",triple:"M12 12H35M12 10L32 4M12 14L32 20",wide:"M12 12H34M12 9L29 2M12 15L29 22",rotary:"M12 9C20 0 25 21 34 10M12 15C20 24 25 3 34 14",hammer:"M12 12H19M24 12H31M12 9H19M12 15H19"},jm=i=>Math.min(1,Math.max(0,i)),Sn=(i,t)=>{i.textContent!==t&&(i.textContent=t)},ze=(i,t,e)=>{i.getAttribute(t)!==e&&i.setAttribute(t,e)};class Km{root=document.getElementById("dashboard");items=new Map;reduced=matchMedia("(prefers-reduced-motion: reduce)");art;switcher=document.querySelector("#swap-nozzle");switchHome=document.getElementById("dashboard-switch-home");visibleSize=matchMedia("(min-width: 1030px) and (min-height: 610px)");water=document.querySelector("#water-meter");health=document.querySelector("#health-meter");pointReadout=document.getElementById("civic-points");pressure=document.getElementById("structural-pressure");gadgets;pulse;pulseReadout=document.getElementById("pulse-status");previous={water:-1,hp:-1,pulse:-1,points:-1,pressure:-1,reserves:-1,reserveLimit:-1};lastHP=100;previousPlayer;item(t){return this.items.get(t)}constructor(t){this.root.insertAdjacentHTML("afterbegin",qm),this.art=this.root.querySelector("svg");for(const n of this.art.querySelectorAll("[id]"))this.items.set(n.id,n);const e=this.art.querySelector("defs");for(const n of Ym){const s=document.createElementNS("http://www.w3.org/2000/svg","symbol");s.id=`dash-part-${n}`,s.setAttribute("viewBox","0 0 32 32");const r=document.createElementNS(s.namespaceURI,"path");r.setAttribute("d",Op(n)),r.setAttribute("stroke","currentColor"),r.setAttribute("stroke-width","2.4"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),r.setAttribute("fill","none"),s.append(r),e.append(s)}this.pulse=this.installButton("dash-pulse-mount","dash-fire-pulse","Fire water pulse",t),this.pulse.setAttribute("aria-keyshortcuts","Space"),this.visibleSize.addEventListener("change",this.layout),new MutationObserver(this.layout).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),this.layout()}installButton(t,e,n,s){const r=document.createElement("button");return r.type="button",r.id=e,r.className="dash-hit",r.setAttribute("aria-label",n),r.title=n,r.addEventListener("click",s),this.item(t).append(r),r}layout=()=>{const t=this.visibleSize.matches&&!document.documentElement.classList.contains("touch-play"),e=document.getElementById("hud");e.dataset.dashboard!==(t?"wide":"compact")&&(e.dataset.dashboard=t?"wide":"compact",this.art.setAttribute("viewBox",t?"64 43 1312 291":"336 104 768 224"),this.art.setAttribute("width",t?"1312":"768"),this.art.setAttribute("height",t?"291":"224"),(t?this.item("dash-nozzle-mount"):this.switchHome).append(this.switcher))};nozzlePair(t){for(const e of[0,1]){Sn(this.item(`dash-nozzle-${e}`),ri[t.slots[e]].label.toUpperCase());const n=t.mutators[e];Sn(this.item(`dash-mod-${e}`),n==="bank"?"↗":n==="saver"?"S":""),ze(this.item(`nozzle-${e+1}`),"data-active",String(e===t.active)),ze(this.item(`dash-jet-${e}`),"d",$m[t.slots[e]])}}liquid(t,e){const n=t==="water"?450:990,s=e===0?301:Math.round(294-96*e),r=t==="water"?`M${n-98} ${s+2}Q${n-43} ${s-7} ${n} ${s}T${n+98} ${s-2}`:`M${n-98} ${s}H${n+98}`;ze(this.item(`${t}-liquid`),"d",`${r}V311H${n-98}Z`);const o=this.item(`${t}-sweep`);ze(o,"stroke-dashoffset",String(100-Math.round(e*100))),ze(o,"opacity",e>0?"1":"0")}draw(t){const{player:e}=t,n=Math.max(0,Math.min(e.tank,Math.ceil(e.water))),s=Math.max(0,Math.min(100,Math.ceil(e.hp)));this.water.max!==e.tank&&(this.water.max=e.tank),this.water.value!==n&&(this.water.value=n),this.health.value!==s&&(this.health.value=s);const r=Math.round(100*n/e.tank);Sn(this.item("water-value"),String(n)),r!==this.previous.water&&(this.liquid("water",r/100),this.previous.water=r),s!==this.previous.hp&&(this.liquid("health",s/100),Sn(this.item("health-value"),String(s)),this.previous.hp=s);const o=t.kickturnsRemaining??1;Sn(this.item("dash-kickturns"),`TURN ${o===1/0?"∞":o}`);const a=this.item("water");ze(a,"data-pressure",e.thrusting?e.spraying?"dual":"jet":e.spraying&&n?"hose":"idle"),ze(a,"data-jet",e.thrusting?"thrust":e.gliding?"coast":n?"ready":"dry"),ze(a,"data-low",String(r<=20));const c=this.item("health");ze(c,"data-low",String(s<=28)),this.previousPlayer===e&&this.lastHP>s&&document.documentElement.dataset.reduced!=="true"&&!this.reduced.matches&&c.animate([{opacity:.74},{opacity:1}],{duration:175}),this.previousPlayer=e,this.lastHP=s;const l=Math.floor(t.points);l!==this.previous.points&&(Sn(this.item("dash-points-value"),String(l)),Sn(this.pointReadout,String(l)),this.previous.points=l);const h=Math.round(t.pressure*10);h!==this.previous.pressure&&(Sn(this.pressure,(h/10).toFixed(1)),this.previous.pressure=h);const d=t.emergencyTanks??0,u=t.emergencyTankLimit??Yi.limit,f=this.item("dash-reserve-segments");if(u!==this.previous.reserveLimit){for(;f.children.length>u;)f.lastElementChild.remove();for(;f.children.length<u;){const M=document.createElementNS(f.namespaceURI,"use");M.setAttribute("href","#dash-reserve-bottle"),f.append(M)}const m=Yi.limit*22/u,p=Math.min(1,(m-4)/14);for(const[M,v]of Array.from(f.children).entries())ze(v,"x","0"),ze(v,"transform",`translate(${364+M*m} 0) scale(${p} 1)`)}if(d!==this.previous.reserves||u!==this.previous.reserveLimit){Sn(this.item("dash-reserve-value"),`${d}/${u}`);for(let m=0;m<f.children.length;m++)ze(f.children[m],"data-filled",String(m<d));this.previous.reserves=d,this.previous.reserveLimit=u}const g=Math.round(jm(1-e.pulseCooldown/bf)*100);g!==this.previous.pulse&&(ze(this.item("dash-pulse-level"),"width",String(262*g/100)),this.previous.pulse=g);const x=e.pulseCooldown>0?`${Math.ceil(e.pulseCooldown)}s`:e.water<Oc?"DRY":"READY";Sn(this.pulseReadout,x),ze(this.item("dash-pulse"),"data-state",x==="READY"?"ready":x==="DRY"?"dry":"cooldown"),this.pulse.disabled=t.phase!=="combat"||x!=="READY",this.drawGadgets(t)}drawGadgets(t){const e=Zm(t);for(let n=0;n<Vc;n++){const s=e[n],r=this.gadgets?.[n];if(this.gadgets&&r?.id===s?.id&&r?.rank===s?.rank)continue;const o=n+1,a=this.item(`gadget-${o}`),c=this.item(`dash-gadget-icon-${o}`);ze(a,"data-empty",String(!s)),ze(a,"data-kind",s?.id??""),ze(a,"data-evolved",String(s?.evolved??!1)),s?ze(c,"href",`#dash-part-${s.id}`):c.removeAttribute("href"),Sn(this.item(`dash-gadget-rank-${o}`),s?String(s.rank):"");const l=s?`${s.name}, rank ${s.rank}${s.evolved?", evolved":""}`:"Empty gadget slot";Sn(this.item(`dash-gadget-title-${o}`),l),ze(a,"aria-label",l)}this.gadgets=e}}class Jm{meter=document.createElement("div");constructor(t){this.meter.id="burst-charge",this.meter.hidden=!0,t.append(this.meter)}draw(t,e){const n=this.meter;if(!t){n.hidden||(n.hidden=!0);return}n.hidden=!1;const s=t.water<Dr?"dry":t.burstCharge===1?"ready":"charging";n.dataset.state!==s&&(n.dataset.state=s,n.textContent=s==="dry"?`Need ${Dr} L`:s==="ready"?"Release!":"Charging"),n.style.setProperty("--charge",String(t.burstCharge)),n.style.left=e?`${Math.max(58,Math.min(innerWidth-58,e.x))}px`:"50%",n.style.top=e?`${e.z+(e.z>innerHeight-60?-30:30)}px`:"60%"}}const Tf=18,yu=(i,t)=>i&&Math.floor(i.x)===Math.floor(t.x)&&Math.floor(i.z)===Math.floor(t.z);class Qm{constructor(t=!1){this.explicit=t}explicit;focus=null;failed=null;nearby=[];pending=[];version={game:null,player:ce,tool:"",points:-1};reset(){this.focus=null,this.failed=null,this.version.game=null}hover(t){(!t||!yu(this.focus,t))&&(this.failed=null),this.focus=t}tap(t,e){return!t.build||t.phase!=="prep"?!1:!this.explicit&&yu(this.focus,e)?this.attempt(t,e):(this.focus=e,this.failed=null,!1)}confirm(t){return this.focus!==null&&this.attempt(t,this.focus)}attempt(t,e){return!t.build||t.phase!=="prep"?!1:(this.focus=e,t.place(e,!1)?(this.failed=null,this.focus=null,this.version.game=null,!0):(this.failed=t.points<ai[t.build].cost?"costly":"invalid",!1))}draw(t,e){if(!t?.build||t.phase!=="prep")return{hint:this.explicit?"Choose gear":"Pick something to build.",state:"choose",preview:null,suggestions:[]};const n=Bt(t.player.x,t.player.z),s=this.version;if(s.game!==t||s.player!==n||s.tool!==t.build||s.points!==t.points){this.version={game:t,player:n,tool:t.build,points:t.points},this.nearby=[],this.pending=[];const h=Math.floor(t.player.x)+.5,d=Math.floor(t.player.z)+.5;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++){if(Math.max(Math.abs(f),Math.abs(u))<2||f*f+u*u>21)continue;const x=Bt(h+f,d+u),m=t.map.tiles[x];m&&!m.solid&&!m.claimed&&this.pending.push(m)}this.pending.sort((u,f)=>bu(u,h,d)-bu(f,h,d))}const r=this.explicit?8:Tf;if(t.points>=ai[t.build].cost)for(let h=0;h<3&&this.nearby.length<r&&this.pending.length;h++){const d=this.pending.shift();t.placementAt(d)?.valid&&this.nearby.push(d)}const o=this.focus??this.nearby[0],a=o?t.placementAt(o):null;if(this.failed)return{hint:this.failed==="costly"?"Not enough civic points.":"This tile is unavailable.",state:this.failed,preview:a,suggestions:this.nearby};const c=e&&!!this.focus;return{hint:this.explicit?e?c?ai[t.build].name:"Tap a tile to preview":"Click a tile to place":e?c?"Tap again to place, or pick another tile.":"Tap a tile to preview.":"Move to preview, click to place.",state:c?"confirm":"ready",preview:a,suggestions:this.nearby}}}function bu(i,t,e){return(i.x-t)**2+(i.z-e)**2}const Gr=22050,Su=60/156/4,Af=16,rr=Math.PI*2,tg=[38,38,41,39,38,43,41,37,46,43,38,39,38,38,41,37],eg=["100.0.00.1000.0.","0.001..00.001.0.","1...0.001..0.00.","000.1...0.0.1..."],ng=["1.....0.1...0.0.","1...1.....0.00.."];function ig(i){for(let t=0;t<Af;t++){const e=t>=8&&t<12,n=e?ng[t%2]:eg[t%4],s=tg[t];for(let r=0;r<16;r++){const o=t*16+r;if(n[r]!=="."){const a=n[r]==="1",c=a?s:38;i(o,a?"chord":"chug",c,a?.26:r%2?.17:.22),i(o,"bass",c-12,a?.2:.15)}if(r===0||r===8||!e&&(r===6||t%2&&r===11)?i(o,"kick",0,.39):(r===1||r===7||r===9||t%2&&r>=13)&&i(o,"kick",0,.28,!0),(e?r===8:r===4||r===12)?i(o,"snare",0,.3):t%4===3&&r>=13&&i(o,"snare",0,.1+(r-13)*.055),r%2||i(o,"hat",0,r%4?.055:.09),r===0&&(t%4===0||t===15)&&i(o,"crash",0,.16),[0,6,10].includes(r)){const a=s+12+(r===6?7:r===10?t%2?3:10:0);i(o,"lead",a,e?.105:.08,!e)}}}}const sg={chug:.079,chord:.31,bass:.14,kick:.17,snare:.17,hat:.064,crash:.55,lead:.22};function rg(i,t){const e=new Float32Array(Math.round(sg[i]*Gr)),n=rr*440*2**((t-69)/12);let s=113,r=0,o=0,a=0;for(let c=0;c<e.length;c++){const l=c/Gr,h=n*l;s=Math.imul(s,1664525)+1013904223>>>0;const d=s/2147483648-1,u=(d-r)*.5;r=d;let f=0;switch(i){case"chord":case"chug":{const g=i==="chug",m=Math.sin(h)+.72*Math.sin(1.498*h)+.42*Math.sin(2.008*h)+.27*Math.sin(3*h)+.24*u*Math.exp(-l*180);o+=(Math.tanh(3.2*m)-o)*(g?.25:.42),a+=(o-a)*.014,f=(o-.6*a)*Math.exp(-l*(g?33:6));break}case"bass":f=(.85*Math.sin(h)+.28*Math.sin(2*h))*Math.exp(-l*11);break;case"kick":f=Math.sin(rr*(47*l+2.4*(1-Math.exp(-l*65))))*Math.exp(-l*23)+u*.27*Math.exp(-l*260);break;case"snare":f=(.42*Math.sin(rr*183*l)+.22*Math.sin(rr*339*l))*Math.exp(-l*39)+d*.8*Math.exp(-l*26);break;case"hat":case"crash":f=(u+.16*Math.sin(25313*l)*Math.sin(33131*l))*Math.exp(-l*(i==="hat"?64:7));break;case"lead":{const g=h+.17*Math.sin(rr*5.5*l);f=(Math.sin(g)+.28*Math.sin(3*g))*Math.exp(-l*7);break}}e[c]=f*Math.min(1,c/30,(e.length-1-c)/90)}return e}function og(){const i=Math.round(Af*16*Su*Gr),t=new Float32Array(i),e=new Float32Array(i),n=new Map;return ig((s,r,o,a,c)=>{const l=`${r}:${o}`;let h=n.get(l);h||(h=rg(r,o),n.set(l,h));const d=c?e:t,u=Math.round(s*Su*Gr);for(let f=0;f<h.length;f++)d[(u+f)%i]+=h[f]*a*.78}),{main:t,battle:e}}function ag(i){const{main:t,battle:e}=og();return[t,e].map(n=>{const s=i.createBuffer(1,n.length,Gr);return s.getChannelData(0).set(n),s})}const cg={calm:[],game:[]};class lg{constructor(t,e,n=Math.random){this.audio=t,this.tracks=e,this.random=n,t.preload="none",t.addEventListener("ended",()=>{t.ended&&this.advance(!0)}),t.addEventListener("loadedmetadata",()=>{!this.restoring||!this.cue||!t.readyState||(t.currentTime=this.cursor[this.cue].seconds,this.restoring=!1,this.retry())}),t.addEventListener("error",()=>{t.error&&this.failed()})}audio;tracks;random;cue;active=!1;current="";generation=0;pending=!1;skip=new Set;cursor={calm:{order:[],index:0,seconds:0,lastFinished:""},game:{order:[],index:0,seconds:0,lastFinished:""}};restoring=!1;select(t,e){const n=this.active!==e;return this.active=e,this.cue!==t?(this.cue&&this.current&&!this.restoring&&!this.audio.seeking&&(this.cursor[this.cue].seconds=this.audio.currentTime),this.cue=t,this.loadTrack()):n&&(e?this.retry():(this.generation++,this.pending=!1,this.audio.pause())),!!this.current}retry(){if(!this.active||!this.current||this.restoring||this.pending||!this.audio.paused)return;this.pending=!0;const t=this.generation;this.audio.play().catch(e=>{if(t!==this.generation)return;const n=e instanceof DOMException?e.name:"";n!=="AbortError"&&n!=="NotAllowedError"&&this.failed()}).finally(()=>{t===this.generation&&(this.pending=!1)})}failed(){this.current&&(this.skip.add(this.current),this.advance())}advance(t=!1){if(!this.cue||!this.current)return;const e=this.cursor[this.cue];t&&(e.lastFinished=this.current),e.index++,e.seconds=0,this.loadTrack()}reshuffle(t){for(let e=t.length-1;e>0;e--){const n=Math.floor(this.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}loadTrack(){this.restoring=!1,this.generation++,this.pending=!1,this.audio.pause();const t=this.cue;if(!t)return;const e=[...new Set(this.tracks[t])].filter(s=>!this.skip.has(s));if(!e.length){this.current="",this.audio.getAttribute("src")&&(this.audio.removeAttribute("src"),this.audio.load());return}const n=this.cursor[t];for(;n.index<n.order.length&&this.skip.has(n.order[n.index]);)n.index++,n.seconds=0;if(n.index>=n.order.length&&(n.order=this.reshuffle(e),n.index=0,n.seconds=0),n.order[n.index]===n.lastFinished){const s=n.order.flatMap((r,o)=>o>n.index&&!this.skip.has(r)?[o]:[]);if(s.length){const r=s[Math.floor(this.random()*s.length)];[n.order[n.index],n.order[r]]=[n.order[r],n.order[n.index]]}}this.current=n.order[n.index],this.restoring=n.seconds>0,this.audio.preload=this.restoring?"metadata":"none",this.audio.loop=e.length===1,this.audio.src=this.current,this.restoring?this.audio.load():this.retry()}}const hg={airdrop:[142,31,.48,.38,"triangle"],"landing-ramp":[112,42,.21,.24,"triangle"],volley:[311,99,.28,.16,"sawtooth"],glide:[92,178,.19,.19,"triangle"],ram:[156,58,.16,.25,"square"],burst:[170,55,.28,.31,"triangle"],counterjet:[320,1060,.19,.17,"triangle"],echo:[760,205,.24,.085,"sine"],pulse:[410,89,.43,.29,"sine"],shutdown:[260,37,.29,.25,"square"],sludge:[116,37,.29,.17,"triangle"],hit:[93,46,.18,.22,"triangle"],refill:[630,880,.11,.055,"sine"],build:[198,380,.16,.18,"triangle"],claim:[144,48,.31,.24,"sawtooth"],wave:[385,550,.32,.18,"triangle"],upgrade:[490,790,.3,.16,"sine"],stamp:[64,32,.63,.38,"triangle"],defeat:[240,46,.55,.23,"triangle"]};class ug{constructor(t=cg){if(this.tracks=t,typeof document>"u"||!(t.calm.length||t.game.length))return;const e=()=>{this.unlock(),document.removeEventListener("pointerup",e),document.removeEventListener("keydown",e)};document.addEventListener("pointerup",e,{once:!0}),document.addEventListener("keydown",e,{once:!0})}tracks;context;output;hose;hiss;thruster;lastThrust=!1;music;opus;cue="calm";battle;lastBattle=0;playingMusic=!1;lastVolume=0;lastPressure=0;heard=new Set;unlock(){this.context||this.setup(),this.context?.state==="suspended"&&this.context.resume().catch(()=>{}),this.syncMusic(),this.opus?.retry()}render(t,e,n,s,r,o=0,a=!1){this.cue=r;const c=this.context;if(!c||!this.hose||!this.output||!this.hiss)return;const l=c.currentTime;s!==this.lastVolume&&(this.lastVolume=s,this.output.gain.setTargetAtTime(s*.48,l,.025)),this.syncMusic();const h=r==="game"?Math.min(1,Math.max(0,(o-5)/22)):0;h!==this.lastBattle&&(this.lastBattle=h,this.battle?.gain.setTargetAtTime(h,l,.4));const d=e?n>.18?1:.4:0;d!==this.lastPressure&&(this.lastPressure=d,this.hose.gain.setTargetAtTime(d*.29,l,.04),this.hiss.frequency.setTargetAtTime(d===1?1700:680,l,.08));const u=a&&!document.hidden;if(u!==this.lastThrust&&(this.lastThrust=u,this.thruster?.gain.setTargetAtTime(u?.29:0,l,u?.045:.072)),s===0||!t.length)return;const f=this.heard;f.clear();for(const{kind:g,strength:x}of t)g==="splash"||g==="spray"||f.has(g)||(f.add(g),g==="flyover"?this.flyover(c,this.output,x??1.65):g==="foghorn"?this.foghorn(c,this.output):this.note(c,this.output,hg[g]))}syncMusic(){if(!this.context)return;const t=!document.hidden,e=this.opus?.select(this.cue,t);this.playMusic(t&&!e)}playMusic(t){t===this.playingMusic||!this.music||!this.context||(this.playingMusic=t,this.music.gain.setTargetAtTime(Number(t),this.context.currentTime,.06))}setup(){if(typeof AudioContext>"u")return;const t=new AudioContext,e=t.createGain();if(e.gain.value=0,e.connect(t.destination),typeof Audio<"u"&&(this.tracks.calm.length||this.tracks.game.length)){const g=new Audio,x=t.createGain();x.gain.value=.72,t.createMediaElementSource(g).connect(x).connect(e),this.opus=new lg(g,this.tracks)}const n=t.createBiquadFilter();n.type="bandpass",n.Q.value=.83;const s=t.createGain();s.gain.value=0,n.connect(s).connect(e);const r=t.createBufferSource(),o=t.createBuffer(1,t.sampleRate,t.sampleRate),a=o.getChannelData(0);for(let g=0;g<a.length;g++)a[g]=Math.random()*2-1;r.buffer=o,r.loop=!0,r.connect(n);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=540,c.Q.value=.48;const l=t.createGain();l.gain.value=0,r.connect(c).connect(l).connect(e),r.start();const h=t.createGain();h.gain.value=0;const d=t.createGain();d.gain.value=0,d.connect(h),h.connect(e);const u=ag(t),f=t.currentTime+.01;for(const[g,x]of u.entries()){const m=t.createBufferSource();m.buffer=x,m.loop=!0,m.connect(g===0?h:d),m.start(f)}this.battle=d,this.music=h,document.addEventListener("visibilitychange",()=>{this.syncMusic(),document.hidden&&(this.lastThrust=!1,l.gain.setTargetAtTime(0,t.currentTime,.045))}),this.context=t,this.output=e,this.hiss=n,this.hose=s,this.thruster=l}flyover(t,e,n){const s=t.currentTime,r=s+n*.6,o=s+n,a=t.createGain();a.gain.setValueAtTime(.001,s),a.gain.linearRampToValueAtTime(.15,r),a.gain.exponentialRampToValueAtTime(.001,o),a.connect(e);let c=2;for(const l of[104,139]){const h=t.createOscillator();h.type="triangle",h.frequency.setValueAtTime(l,s),h.frequency.linearRampToValueAtTime(l*1.22,r),h.frequency.exponentialRampToValueAtTime(l*.67,o),h.connect(a),h.onended=()=>{h.disconnect(),--c===0&&a.disconnect()},h.start(s),h.stop(o+.02)}}foghorn(t,e){const n=t.currentTime,s=t.createGain();s.gain.setValueAtTime(.001,n),s.gain.exponentialRampToValueAtTime(.16,n+.16),s.gain.linearRampToValueAtTime(.11,n+.82),s.gain.exponentialRampToValueAtTime(.001,n+1.18),s.connect(e);let r=2;for(const o of[81,122]){const a=t.createOscillator();a.type="triangle",a.frequency.setValueAtTime(o*.96,n),a.frequency.linearRampToValueAtTime(o,n+.2),a.connect(s),a.onended=()=>{a.disconnect(),--r===0&&s.disconnect()},a.start(n),a.stop(n+1.2)}}note(t,e,[n,s,r,o,a]){const c=t.currentTime,l=t.createOscillator();l.type=a,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(s,c+r);const h=t.createGain();h.gain.setValueAtTime(.001,c),h.gain.linearRampToValueAtTime(o,c+.013),h.gain.exponentialRampToValueAtTime(.001,c+r),l.connect(h).connect(e),l.start(c),l.stop(c+r+.02)}}const dg="/assets/calm_mutualism-Cgu8PpLA.opus",fg="/assets/calm_plaid_safety_in_solutide-CTCqLQ43.opus",pg="/assets/game_cynthoni_dead_doom_scrolls-Ep6f4eXm.opus",mg="/assets/game_goreshit_puffy-CMvoihnm.opus",gg="/assets/game_goreshit_tonkatsu-Dn0nu3jY.opus",xg="/assets/game_harmful_logic_uh_uh-D-xFfd9j.opus",vg="/assets/game_hx_extreme_guns-CkUhl572.opus",_g="/assets/game_nagareboshi-BaAcXpB-.opus",Mg="/assets/game_neko_fuckiretta-qjrLpp_V.opus",yg="/assets/game_sewersvlt_dying_machine-zV4uneGD.opus",bg="/assets/game_sewersvlt_enshittification-CUHP7rbP.opus",Sg="/assets/game_sewersvlt_inpeace-BxvX-T5D.opus",wg="/assets/game_sw_cyberia_lyr3-UX4xV4s1.opus",Eg="/assets/game_sw_the_maw-XP28hJTl.opus",Tg="/assets/game_terf_war-BFu6JLyJ.opus",Gc=Object.assign({"/music/calm_mutualism.opus":dg,"/music/calm_plaid_safety_in_solutide.opus":fg,"/music/game_cynthoni_dead_doom_scrolls.opus":pg,"/music/game_goreshit_puffy.opus":mg,"/music/game_goreshit_tonkatsu.opus":gg,"/music/game_harmful_logic_uh_uh.opus":xg,"/music/game_hx_extreme_guns.opus":vg,"/music/game_nagareboshi.opus":_g,"/music/game_neko_fuckiretta.opus":Mg,"/music/game_sewersvlt_dying_machine.opus":yg,"/music/game_sewersvlt_enshittification.opus":bg,"/music/game_sewersvlt_inpeace.opus":Sg,"/music/game_sw_cyberia_lyr3.opus":wg,"/music/game_sw_the_maw.opus":Eg,"/music/game_terf_war.opus":Tg}),wu=Object.keys(Gc).sort(),Ag={calm:wu.filter(i=>i.startsWith("/music/calm_")).map(i=>Gc[i]),game:wu.filter(i=>i.startsWith("/music/game_")).map(i=>Gc[i])};const sh="180",Cg=0,Eu=1,Rg=2,Cf=1,Pg=2,si=3,Pi=0,cn=1,$e=2,Ci=0,Bs=1,Tu=2,Au=3,Cu=4,Lg=5,Wi=100,Ig=101,Dg=102,kg=103,Ug=104,zg=200,Ng=201,Fg=202,Og=203,Wc=204,Xc=205,Bg=206,Hg=207,Vg=208,Gg=209,Wg=210,Xg=211,qg=212,Yg=213,Zg=214,qc=0,Yc=1,Zc=2,Vs=3,$c=4,jc=5,Kc=6,Jc=7,rh=0,$g=1,jg=2,Ri=0,Kg=1,Jg=2,Qg=3,t1=4,e1=5,n1=6,i1=7,Rf=300,Gs=301,Ws=302,Qc=303,tl=304,wa=306,el=1e3,Zi=1001,nl=1002,ln=1003,s1=1004,go=1005,An=1006,ka=1007,$i=1008,$n=1009,Pf=1010,Lf=1011,Wr=1012,oh=1013,Ji=1014,qn=1015,so=1016,ah=1017,ch=1018,Xr=1020,If=35902,Df=35899,kf=1021,Uf=1022,Dn=1023,qr=1026,Yr=1027,ro=1028,lh=1029,zf=1030,hh=1031,uh=1033,ia=33776,sa=33777,ra=33778,oa=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,cl=37492,ll=37496,hl=37808,ul=37809,dl=37810,fl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,_l=37817,Ml=37818,yl=37819,bl=37820,Sl=37821,wl=36492,El=36494,Tl=36495,Al=36283,Cl=36284,Rl=36285,Pl=36286,r1=3200,o1=3201,dh=0,a1=1,Si="",nn="srgb",Xs="srgb-linear",fa="linear",pe="srgb",rs=7680,Ru=519,c1=512,l1=513,h1=514,Nf=515,u1=516,d1=517,f1=518,p1=519,Ll=35044,De=35048,Pu="300 es",Yn=2e3,pa=2001;class $s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Lu=1234567;const kr=Math.PI/180,Zr=180/Math.PI;function Zn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function fh(i,t){return(i%t+t)%t}function m1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function g1(i,t,e){return i!==t?(e-i)/(t-i):0}function Ur(i,t,e){return(1-e)*i+e*t}function x1(i,t,e,n){return Ur(i,t,1-Math.exp(-e*n))}function v1(i,t=1){return t-Math.abs(fh(i,t*2)-t)}function _1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function M1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function y1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function b1(i,t){return i+Math.random()*(t-i)}function S1(i){return i*(.5-Math.random())}function w1(i){i!==void 0&&(Lu=i);let t=Lu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function E1(i){return i*kr}function T1(i){return i*Zr}function A1(i){return(i&i-1)===0&&i!==0}function C1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function R1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function P1(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function In(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const kn={DEG2RAD:kr,RAD2DEG:Zr,generateUUID:Zn,clamp:Qt,euclideanModulo:fh,mapLinear:m1,inverseLerp:g1,lerp:Ur,damp:x1,pingpong:v1,smoothstep:_1,smootherstep:M1,randInt:y1,randFloat:b1,randFloatSpread:S1,seededRandom:w1,degToRad:E1,radToDeg:T1,isPowerOfTwo:A1,ceilPowerOfTwo:C1,floorPowerOfTwo:R1,setQuaternionFromProperEuler:P1,normalize:ue,denormalize:In};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class js{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const E=Math.sqrt(v),T=Math.atan2(E,p*M);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}const _=a*M;if(c=c*m+u*_,l=l*m+f*_,h=h*m+g*_,d=d*m+x*_,m===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Iu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new D,Iu=new js;class Zt{constructor(t,e,n,s,r,o,a,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],_=s[7],E=s[2],T=s[5],A=s[8];return r[0]=o*x+a*M+c*E,r[3]=o*m+a*v+c*T,r[6]=o*p+a*_+c*A,r[1]=l*x+h*M+d*E,r[4]=l*m+h*v+d*T,r[7]=l*p+h*_+d*A,r[2]=u*x+f*M+g*E,r[5]=u*m+f*v+g*T,r[8]=u*p+f*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(za.makeScale(t,e)),this}rotate(t){return this.premultiply(za.makeRotation(-t)),this}translate(t,e){return this.premultiply(za.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const za=new Zt;function Ff(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function L1(){const i=ma("canvas");return i.style.display="block",i}const Du={};function $r(i){i in Du||(Du[i]=!0,console.warn(i))}function I1(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ku=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D1(){const i={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xs]:{primaries:t,whitePoint:n,transfer:fa,toXYZ:ku,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:ku,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}const le=D1();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class k1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=ma("canvas")),os.width=t.width,os.height=t.height;const s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ma("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let U1=0;class ph{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Na(s[o].image)):r.push(Na(s[o]))}else r=Na(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Na(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?k1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let z1=0;const Fa=new D;class je extends $s{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=Zi,s=Zi,r=An,o=$i,a=Dn,c=$n,l=je.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=Zn(),this.name="",this.source=new ph(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case el:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case el:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Rf;je.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(f+1)/2,E=(p+1)/2,T=(h+u)/4,A=(d+x)/4,I=(g+m)/4;return v>_&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=A/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=I/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=A/r,s=I/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class N1 extends $s{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new je(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ph(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends N1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Of extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class F1 extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class is{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),vo.subVectors(this.max,or),as.subVectors(t.a,or),cs.subVectors(t.b,or),ls.subVectors(t.c,or),fi.subVectors(cs,as),pi.subVectors(ls,cs),ki.subVectors(as,ls);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-ki.z,ki.y,fi.z,0,-fi.x,pi.z,0,-pi.x,ki.z,0,-ki.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-ki.y,ki.x,0];return!Oa(e,as,cs,ls,vo)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,as,cs,ls,vo))?!1:(_o.crossVectors(fi,pi),e=[_o.x,_o.y,_o.z],Oa(e,as,cs,ls,vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Jn=[new D,new D,new D,new D,new D,new D,new D,new D],Cn=new D,xo=new is,as=new D,cs=new D,ls=new D,fi=new D,pi=new D,ki=new D,or=new D,vo=new D,_o=new D,Ui=new D;function Oa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);const a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=t.dot(Ui),l=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const O1=new is,ar=new D,Ba=new D;class Ks{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):O1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ar.subVectors(t,this.center);const e=ar.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ar.copy(t.center).add(Ba)),this.expandByPoint(ar.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Qn=new D,Ha=new D,Mo=new D,mi=new D,Va=new D,yo=new D,Ga=new D;class mh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ha.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Ha);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Mo),a=mi.dot(this.direction),c=-mi.dot(Mo),l=mi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ha).addScaledVector(Mo,u),f}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){Va.subVectors(e,t),yo.subVectors(n,t),Ga.crossVectors(Va,yo);let o=this.direction.dot(Ga),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);const c=a*this.direction.dot(yo.crossVectors(mi,yo));if(c<0)return null;const l=a*this.direction.dot(Va.cross(mi));if(l<0||c+l>o)return null;const h=-a*mi.dot(Ga);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,g,x,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,x=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(B1,t,H1)}lookAt(t,e,n){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),gi.crossVectors(n,fn),gi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),gi.crossVectors(n,fn)),gi.normalize(),bo.crossVectors(fn,gi),s[0]=gi.x,s[4]=bo.x,s[8]=fn.x,s[1]=gi.y,s[5]=bo.y,s[9]=fn.y,s[2]=gi.z,s[6]=bo.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],v=n[7],_=n[11],E=n[15],T=s[0],A=s[4],I=s[8],S=s[12],b=s[1],P=s[5],U=s[9],B=s[13],Y=s[2],H=s[6],q=s[10],Z=s[14],O=s[3],Q=s[7],at=s[11],_t=s[15];return r[0]=o*T+a*b+c*Y+l*O,r[4]=o*A+a*P+c*H+l*Q,r[8]=o*I+a*U+c*q+l*at,r[12]=o*S+a*B+c*Z+l*_t,r[1]=h*T+d*b+u*Y+f*O,r[5]=h*A+d*P+u*H+f*Q,r[9]=h*I+d*U+u*q+f*at,r[13]=h*S+d*B+u*Z+f*_t,r[2]=g*T+x*b+m*Y+p*O,r[6]=g*A+x*P+m*H+p*Q,r[10]=g*I+x*U+m*q+p*at,r[14]=g*S+x*B+m*Z+p*_t,r[3]=M*T+v*b+_*Y+E*O,r[7]=M*A+v*P+_*H+E*Q,r[11]=M*I+v*U+_*q+E*at,r[15]=M*S+v*B+_*Z+E*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*f-n*c*f)+x*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=d*m*l-x*u*l+x*c*f-a*m*f-d*c*p+a*u*p,v=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,_=h*x*l-g*d*l+g*a*f-o*x*f-h*a*p+o*d*p,E=g*d*c-h*x*c-g*a*u+o*x*u+h*a*m-o*d*m,T=e*M+n*v+s*_+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=M*A,t[1]=(x*u*r-d*m*r-x*s*f+n*m*f+d*s*p-n*u*p)*A,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*A,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*f-n*c*f)*A,t[4]=v*A,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*A,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*A,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*A,t[8]=_*A,t[9]=(g*d*r-h*x*r-g*n*f+e*x*f+h*n*p-e*d*p)*A,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*A,t[12]=E*A,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*A,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*A,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,x=o*h,m=o*d,p=a*d,M=c*l,v=c*h,_=c*d,E=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+_)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(u+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+v)*A,s[9]=(m-M)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=hs.set(s[0],s[1],s[2]).length();const o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);const l=1/r,h=1/o,d=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Yn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===pa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Yn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===pa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hs=new D,Rn=new ge,B1=new D(0,0,0),H1=new D(1,1,1),gi=new D,bo=new D,fn=new D,zu=new ge,Nu=new js;class Un{constructor(t=0,e=0,n=0,s=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let V1=0;const Fu=new D,us=new js,ti=new ge,So=new D,cr=new D,G1=new D,W1=new js,Ou=new D(1,0,0),Bu=new D(0,1,0),Hu=new D(0,0,1),Vu={type:"added"},X1={type:"removed"},ds={type:"childadded",child:null},Wa={type:"childremoved",child:null};class ne extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ne.DEFAULT_UP.clone();const t=new D,e=new Un,n=new js,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Ou,t)}rotateY(t){return this.rotateOnAxis(Bu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Fu.copy(t).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ou,t)}translateY(t){return this.translateOnAxis(Bu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(cr,So,this.up):ti.lookAt(So,cr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ti),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(X1),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,G1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,W1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ne.DEFAULT_UP=new D(0,1,0);ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new D,ei=new D,Xa=new D,ni=new D,fs=new D,ps=new D,Gu=new D,qa=new D,Ya=new D,Za=new D,$a=new Le,ja=new Le,Ka=new Le;class Tn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),ei.subVectors(n,e),Xa.subVectors(t,e);const o=Pn.dot(Pn),a=Pn.dot(ei),c=Pn.dot(Xa),l=ei.dot(ei),h=ei.dot(Xa),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(o,ni.y),c.addScaledVector(a,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return $a.setScalar(0),ja.setScalar(0),Ka.setScalar(0),$a.fromBufferAttribute(t,e),ja.fromBufferAttribute(t,n),Ka.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector($a,r.x),o.addScaledVector(ja,r.y),o.addScaledVector(Ka,r.z),o}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),ei.subVectors(t,e),Pn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Pn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;fs.subVectors(s,n),ps.subVectors(r,n),qa.subVectors(t,n);const c=fs.dot(qa),l=ps.dot(qa);if(c<=0&&l<=0)return e.copy(n);Ya.subVectors(t,s);const h=fs.dot(Ya),d=ps.dot(Ya);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(fs,o);Za.subVectors(t,r);const f=fs.dot(Za),g=ps.dot(Za);if(g>=0&&f<=g)return e.copy(r);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ps,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Gu.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Gu,a);const p=1/(m+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(fs,o).addScaledVector(ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},wo={h:0,s:0,l:0};function Ja(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class It{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=fh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ja(o,r,t+1/3),this.g=Ja(o,r,t),this.b=Ja(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=Bf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return le.workingToColorSpace(Xe.copy(this),t),Math.round(Qt(Xe.r*255,0,255))*65536+Math.round(Qt(Xe.g*255,0,255))*256+Math.round(Qt(Xe.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=nn){le.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(wo);const n=Ur(xi.h,wo.h,e),s=Ur(xi.s,wo.s,e),r=Ur(xi.l,wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new It;It.NAMES=Bf;let q1=0;class Li extends $s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Bs,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wc&&(n.blendSrc=this.blendSrc),this.blendDst!==Xc&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ne extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ke=new D,Eo=new lt;let Y1=0;class hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Y1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}}class Hf extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Vf extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Z1=0;const wn=new ge,Qa=new ne,ms=new D,pn=new is,lr=new is,Be=new D;class Ee extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ff(t)?Vf:Hf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(pn.min,lr.min),pn.expandByPoint(Be),Be.addVectors(pn.max,lr.max),pn.expandByPoint(Be)):(pn.expandByPoint(lr.min),pn.expandByPoint(lr.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(ms.fromBufferAttribute(t,l),Be.add(ms)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new D,c[I]=new D;const l=new D,h=new D,d=new D,u=new lt,f=new lt,g=new lt,x=new D,m=new D;function p(I,S,b){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[I].add(x),a[S].add(x),a[b].add(x),c[I].add(m),c[S].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,S=M.length;I<S;++I){const b=M[I],P=b.start,U=b.count;for(let B=P,Y=P+U;B<Y;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new D,_=new D,E=new D,T=new D;function A(I){E.fromBufferAttribute(s,I),T.copy(E);const S=a[I];v.copy(S),v.sub(E.multiplyScalar(E.dot(S))).normalize(),_.crossVectors(T,S);const P=_.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,S=M.length;I<S;++I){const b=M[I],P=b.start,U=b.count;for(let B=P,Y=P+U;B<Y;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new hn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wu=new ge,zi=new mh,To=new Ks,Xu=new D,Ao=new D,Co=new D,Ro=new D,tc=new D,Po=new D,qu=new D,Lo=new D;class de extends ne{constructor(t=new Ee,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(tc.fromBufferAttribute(d,t),o?Po.addScaledVector(tc,h):Po.addScaledVector(tc.sub(e),h))}e.add(Po)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(To.containsPoint(zi.origin)===!1&&(zi.intersectSphere(To,Xu)===null||zi.origin.distanceToSquared(Xu)>(t.far-t.near)**2))&&(Wu.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Wu),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,E=v;_<E;_+=3){const T=a.getX(_),A=a.getX(_+1),I=a.getX(_+2);s=Io(this,p,t,n,l,h,d,T,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Io(this,o,t,n,l,h,d,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){const m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,E=v;_<E;_+=3){const T=_,A=_+1,I=_+2;s=Io(this,p,t,n,l,h,d,T,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=m,v=m+1,_=m+2;s=Io(this,o,t,n,l,h,d,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function $1(i,t,e,n,s,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Pi,a),c===null)return null;Lo.copy(a),Lo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Lo);return l<e.near||l>e.far?null:{distance:l,point:Lo.clone(),object:i}}function Io(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ao),i.getVertexPosition(c,Co),i.getVertexPosition(l,Ro);const h=$1(i,t,e,n,Ao,Co,Ro,qu);if(h){const d=new D;Tn.getBarycoord(qu,Ao,Co,Ro,d),s&&(h.uv=Tn.getInterpolatedAttribute(s,a,c,l,d,new lt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,a,c,l,d,new lt)),o&&(h.normal=Tn.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new D,materialIndex:0};Tn.getNormal(Ao,Co,Ro,u.normal),h.face=u,h.barycoord=d}return h}class di extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function g(x,m,p,M,v,_,E,T,A,I,S){const b=_/A,P=E/I,U=_/2,B=E/2,Y=T/2,H=A+1,q=I+1;let Z=0,O=0;const Q=new D;for(let at=0;at<q;at++){const _t=at*P-B;for(let kt=0;kt<H;kt++){const Ut=kt*b-U;Q[x]=Ut*M,Q[m]=_t*v,Q[p]=Y,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(kt/A),d.push(1-at/I),Z+=1}}for(let at=0;at<I;at++)for(let _t=0;_t<A;_t++){const kt=u+_t+H*at,Ut=u+_t+H*(at+1),se=u+(_t+1)+H*(at+1),Gt=u+(_t+1)+H*at;c.push(kt,Ut,Gt),c.push(Ut,se,Gt),O+=6}a.addGroup(f,O,S),f+=O,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new di(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=qs(i[e]);for(const s in n)t[s]=n[s]}return t}function j1(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const K1={clone:qs,merge:tn};var J1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=j1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wf extends ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vi=new D,Yu=new lt,Zu=new lt;class Ln extends Wf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,Zu),e.subVectors(Zu,Yu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gs=-90,xs=1;class tx extends ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ln(gs,xs,t,e);s.layers=this.layers,this.add(s);const r=new Ln(gs,xs,t,e);r.layers=this.layers,this.add(r);const o=new Ln(gs,xs,t,e);o.layers=this.layers,this.add(o);const a=new Ln(gs,xs,t,e);a.layers=this.layers,this.add(a);const c=new Ln(gs,xs,t,e);c.layers=this.layers,this.add(c);const l=new Ln(gs,xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Xf extends je{constructor(t=[],e=Gs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ex extends Qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ci});r.uniforms.tEquirect.value=e;const o=new de(s,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=An),new tx(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Re extends ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nx={type:"move"};class ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class xh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new xh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ix extends ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new D;class ga{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ga(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class qf extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vs;const hr=new D,_s=new D,Ms=new D,ys=new lt,ur=new lt,Yf=new ge,Do=new D,dr=new D,ko=new D,$u=new lt,nc=new lt,ju=new lt;class rx extends ne{constructor(t=new qf){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sx(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new ga(n,3,0,!1)),vs.setAttribute("uv",new ga(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),Yf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-Ms.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Uo(Do.set(-.5,-.5,0),Ms,o,_s,s,r),Uo(dr.set(.5,-.5,0),Ms,o,_s,s,r),Uo(ko.set(.5,.5,0),Ms,o,_s,s,r),$u.set(0,0),nc.set(1,0),ju.set(1,1);let a=t.ray.intersectTriangle(Do,dr,ko,!1,hr);if(a===null&&(Uo(dr.set(-.5,.5,0),Ms,o,_s,s,r),nc.set(0,1),a=t.ray.intersectTriangle(Do,ko,dr,!1,hr),a===null))return;const c=t.ray.origin.distanceTo(hr);c<t.near||c>t.far||e.push({distance:c,point:hr.clone(),uv:Tn.getInterpolation(hr,Do,dr,ko,$u,nc,ju,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Uo(i,t,e,n,s,r){ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ur.x=r*ys.x-s*ys.y,ur.y=s*ys.x+r*ys.y):ur.copy(ys),i.copy(t),i.x+=ur.x,i.y+=ur.y,i.applyMatrix4(Yf)}class vh extends je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ln,h=ln,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ts extends hn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const bs=new ge,Ku=new ge,zo=[],Ju=new is,ox=new ge,fr=new de,pr=new Ks;class rn extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ts(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ox)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),Ju.copy(t.boundingBox).applyMatrix4(bs),this.boundingBox.union(Ju)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ks),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bs),pr.copy(t.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Ku.multiplyMatrices(n,bs),fr.matrixWorld=Ku,fr.raycast(t,zo);for(let o=0,a=zo.length;o<a;o++){const c=zo[o];c.instanceId=r,c.object=this,e.push(c)}zo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vh(new Float32Array(s*this.count),s,this.count,ro,qn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ic=new D,ax=new D,cx=new Zt;class yi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ic.subVectors(n,e).cross(ax.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cx.getNormalMatrix(t),s=this.coplanarPoint(ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ni=new Ks,lx=new lt(.5,.5),No=new D;class _h{constructor(t=new yi,e=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],v=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-o,f-h,p-g,E-M).normalize(),s[1].setComponents(l+o,f+h,p+g,E+M).normalize(),s[2].setComponents(l+a,f+d,p+x,E+v).normalize(),s[3].setComponents(l-a,f-d,p-x,E-v).normalize(),n)s[4].setComponents(c,u,m,_).normalize(),s[5].setComponents(l-c,f-u,p-m,E-_).normalize();else if(s[4].setComponents(l-c,f-u,p-m,E-_).normalize(),e===Yn)s[5].setComponents(l+c,f+u,p+m,E+_).normalize();else if(e===pa)s[5].setComponents(c,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){Ni.center.set(0,0,0);const e=lx.distanceTo(t.center);return Ni.radius=.7071067811865476+e,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zf extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xa=new D,va=new D,Qu=new ge,mr=new mh,Fo=new Ks,sc=new D,td=new D;class hx extends ne{constructor(t=new Ee,e=new Zf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xa.fromBufferAttribute(e,s-1),va.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xa.distanceTo(va);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;Qu.copy(s).invert(),mr.copy(t.ray).applyMatrix4(Qu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){const p=h.getX(x),M=h.getX(x+1),v=Oo(this,t,mr,c,p,M,x);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=Oo(this,t,mr,c,x,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){const p=Oo(this,t,mr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Oo(this,t,mr,c,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Oo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(xa.fromBufferAttribute(a,s),va.fromBufferAttribute(a,r),e.distanceSqToSegment(xa,va,sc,td)>n)return;sc.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(sc);if(!(l<t.near||l>t.far))return{distance:l,point:td.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const ed=new D,nd=new D;class ux extends hx{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ed.fromBufferAttribute(e,s),nd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ed.distanceTo(nd);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mh extends je{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $f extends je{constructor(t,e,n=Ji,s,r,o,a=ln,c=ln,l,h=qr,d=1){if(h!==qr&&h!==Yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ph(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class jf extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class jr extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const x=[],m=n/2;let p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function M(){const _=new D,E=new D;let T=0;const A=(e-t)/n;for(let I=0;I<=r;I++){const S=[],b=I/r,P=b*(e-t)+t;for(let U=0;U<=s;U++){const B=U/s,Y=B*c+a,H=Math.sin(Y),q=Math.cos(Y);E.x=P*H,E.y=-b*n+m,E.z=P*q,d.push(E.x,E.y,E.z),_.set(H,A,q).normalize(),u.push(_.x,_.y,_.z),f.push(B,1-b),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){const b=x[S][I],P=x[S+1][I],U=x[S+1][I+1],B=x[S][I+1];(t>0||S!==0)&&(h.push(b,P,B),T+=3),(e>0||S!==r-1)&&(h.push(P,U,B),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){const E=g,T=new lt,A=new D;let I=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*b,0),u.push(0,b,0),f.push(.5,.5),g++;const P=g;for(let U=0;U<=s;U++){const Y=U/s*c+a,H=Math.cos(Y),q=Math.sin(Y);A.x=S*q,A.y=m*b,A.z=S*H,d.push(A.x,A.y,A.z),u.push(0,b,0),T.x=H*.5+.5,T.y=q*.5*b+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){const B=E+U,Y=P+U;_===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ea extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const v=new D,_=new D,E=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],_),f(e[T+2],E),c(v,_,E,M)}function c(M,v,_,E){const T=E+1,A=[];for(let I=0;I<=T;I++){A[I]=[];const S=M.clone().lerp(_,I/T),b=v.clone().lerp(_,I/T),P=T-I;for(let U=0;U<=P;U++)U===0&&I===T?A[I][U]=S:A[I][U]=S.clone().lerp(b,U/P)}for(let I=0;I<T;I++)for(let S=0;S<2*(T-I)-1;S++){const b=Math.floor(S/2);S%2===0?(u(A[I][b+1]),u(A[I+1][b]),u(A[I][b])):(u(A[I][b+1]),u(A[I+1][b+1]),u(A[I+1][b]))}}function l(M){const v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=m(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(_,1-E)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){const v=o[M+0],_=o[M+2],E=o[M+4],T=Math.max(v,_,E),A=Math.min(v,_,E);T>.9&&A<.1&&(v<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const M=new D,v=new D,_=new D,E=new D,T=new lt,A=new lt,I=new lt;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),E.copy(M).add(v).add(_).divideScalar(3);const P=m(E);x(T,b+0,M,P),x(A,b+2,v,P),x(I,b+4,_,P)}}function x(M,v,_,E){E<0&&M.x===1&&(o[v]=M.x-1),_.x===0&&_.z===0&&(o[v]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ea(t.vertices,t.indices,t.radius,t.details)}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new lt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,c=new ge;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yh extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dx extends yh{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function bh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Bo=new D,rc=new bh,oc=new bh,ac=new bh;class fx extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),l=Bo);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),rc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,x,m),oc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,x,m),ac.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),oc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),ac.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(rc.calc(c),oc.calc(c),ac.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function id(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function px(i,t){const e=1-i;return e*e*t}function mx(i,t){return 2*(1-i)*i*t}function gx(i,t){return i*i*t}function zr(i,t,e,n){return px(i,t)+mx(i,e)+gx(i,n)}function xx(i,t){const e=1-i;return e*e*e*t}function vx(i,t){const e=1-i;return 3*e*e*i*t}function _x(i,t){return 3*(1-i)*i*i*t}function Mx(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return xx(i,t)+vx(i,e)+_x(i,n)+Mx(i,s)}class Kf extends jn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yx extends jn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y),Nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Jf extends jn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bx extends jn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qf extends jn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sx extends jn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(zr(t,s.x,r.x,o.x),zr(t,s.y,r.y,o.y),zr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tp extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(id(a,c.x,l.x,h.x,d.x),id(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var Il=Object.freeze({__proto__:null,ArcCurve:dx,CatmullRomCurve3:fx,CubicBezierCurve:Kf,CubicBezierCurve3:yx,EllipseCurve:yh,LineCurve:Jf,LineCurve3:bx,QuadraticBezierCurve:Qf,QuadraticBezierCurve3:Sx,SplineCurve:tp});class wx extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Il[s.type]().fromJSON(s))}return this}}class sd extends wx{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Jf(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Qf(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Kf(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new tp(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new yh(t,e,n,s,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ep extends sd{constructor(t){super(t),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new sd().fromJSON(s))}return this}}function Ex(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=np(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Px(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=e;u<s;u+=e){const f=i[u],g=i[u+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>d&&(d=g)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Kr(r,o,e,a,c,l,0),o}function np(i,t,e,n,s){let r;if(s===Hx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=rd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=rd(o/n|0,i[o],i[o+1],r);return r&&Ys(r,r.next)&&(Qr(r),r=r.next),r}function es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ys(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Kr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Ux(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Ax(i,n,s,r):Tx(i)){t.push(c.i,i.i,l.i),Qr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Cx(es(i),t),Kr(i,t,e,n,s,r,2)):o===2&&Rx(i,t,e,n,s,r):Kr(es(i),t,e,n,s,r,1);break}}}function Tx(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),d=Math.min(a,c,l),u=Math.max(s,r,o),f=Math.max(a,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ar(s,a,r,c,o,l,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ax(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,c,l),g=Math.min(h,d,u),x=Math.max(a,c,l),m=Math.max(h,d,u),p=Dl(f,g,t,e,n),M=Dl(x,m,t,e,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ar(a,h,c,d,l,u,v.x,v.y)&&Ce(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ar(a,h,c,d,l,u,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ar(a,h,c,d,l,u,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ar(a,h,c,d,l,u,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Cx(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Ys(n,s)&&sp(n,e,e.next,s)&&Jr(n,s)&&Jr(s,n)&&(t.push(n.i,e.i,s.i),Qr(e),Qr(e.next),e=i=s),e=e.next}while(e!==i);return es(e)}function Rx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fx(o,a)){let c=rp(o,a);o=es(o,o.next),c=es(c,c.next),Kr(o,t,e,n,s,r,0),Kr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Px(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=np(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Nx(l))}s.sort(Lx);for(let r=0;r<s.length;r++)e=Ix(s[r],e);return e}function Lx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Ix(i,t){const e=Dx(i,t);if(!e)return t;const n=rp(e,i);return es(n,n.next),es(e,e.next)}function Dx(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Ys(i,e))return e;do{if(Ys(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ip(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Jr(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&kx(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function kx(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Ux(i,t,e,n){let s=i;do s.z===0&&(s.z=Dl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zx(s)}function zx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Dl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ip(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ar(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&ip(i,t,e,n,s,r,o,a)}function Fx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ox(i,t)&&(Jr(i,t)&&Jr(t,i)&&Bx(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||Ys(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ys(i,t){return i.x===t.x&&i.y===t.y}function sp(i,t,e,n){const s=Vo(Ce(i,t,e)),r=Vo(Ce(i,t,n)),o=Vo(Ce(e,n,i)),a=Vo(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&Ho(i,e,t)||r===0&&Ho(i,n,t)||o===0&&Ho(e,i,n)||a===0&&Ho(e,t,n))}function Ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Vo(i){return i>0?1:i<0?-1:0}function Ox(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&sp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jr(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function Bx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function rp(i,t){const e=kl(i.i,i.x,i.y),n=kl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rd(i,t,e,n){const s=kl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Vx{static triangulate(t,e,n=2){return Ex(t,e,n)}}class Is{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Is.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];od(t),ad(n,t);let o=t.length;e.forEach(od);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,ad(n,e[c]);const a=Vx.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function od(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Sh extends Ee{constructor(t=new ep([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Gx;let v,_=!1,E,T,A,I;p&&(v=p.getSpacedPoints(h),_=!0,u=!1,E=p.computeFrenetFrames(h,!1),T=new D,A=new D,I=new D),u||(m=0,f=0,g=0,x=0);const S=a.extractPoints(l);let b=S.shape;const P=S.holes;if(!Is.isClockWise(b)){b=b.reverse();for(let nt=0,J=P.length;nt<J;nt++){const j=P[nt];Is.isClockWise(j)&&(P[nt]=j.reverse())}}function B(nt){const j=10000000000000001e-36;let K=nt[0];for(let ut=1;ut<=nt.length;ut++){const it=ut%nt.length,dt=nt[it],Wt=dt.x-K.x,Ht=dt.y-K.y,C=Wt*Wt+Ht*Ht,y=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(K.x),Math.abs(K.y)),F=j*y*y;if(C<=F){nt.splice(it,1),ut--;continue}K=dt}}B(b),P.forEach(B);const Y=P.length,H=b;for(let nt=0;nt<Y;nt++){const J=P[nt];b=b.concat(J)}function q(nt,J,j){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(J,j)}const Z=b.length;function O(nt,J,j){let K,ut,it;const dt=nt.x-J.x,Wt=nt.y-J.y,Ht=j.x-nt.x,C=j.y-nt.y,y=dt*dt+Wt*Wt,F=dt*C-Wt*Ht;if(Math.abs(F)>Number.EPSILON){const R=Math.sqrt(y),V=Math.sqrt(Ht*Ht+C*C),G=J.x-Wt/R,Mt=J.y+dt/R,ht=j.x-C/V,St=j.y+Ht/V,Et=((ht-G)*C-(St-Mt)*Ht)/(dt*C-Wt*Ht);K=G+dt*Et-nt.x,ut=Mt+Wt*Et-nt.y;const st=K*K+ut*ut;if(st<=2)return new lt(K,ut);it=Math.sqrt(st/2)}else{let R=!1;dt>Number.EPSILON?Ht>Number.EPSILON&&(R=!0):dt<-Number.EPSILON?Ht<-Number.EPSILON&&(R=!0):Math.sign(Wt)===Math.sign(C)&&(R=!0),R?(K=-Wt,ut=dt,it=Math.sqrt(y)):(K=dt,ut=Wt,it=Math.sqrt(y/2))}return new lt(K/it,ut/it)}const Q=[];for(let nt=0,J=H.length,j=J-1,K=nt+1;nt<J;nt++,j++,K++)j===J&&(j=0),K===J&&(K=0),Q[nt]=O(H[nt],H[j],H[K]);const at=[];let _t,kt=Q.concat();for(let nt=0,J=Y;nt<J;nt++){const j=P[nt];_t=[];for(let K=0,ut=j.length,it=ut-1,dt=K+1;K<ut;K++,it++,dt++)it===ut&&(it=0),dt===ut&&(dt=0),_t[K]=O(j[K],j[it],j[dt]);at.push(_t),kt=kt.concat(_t)}let Ut;if(m===0)Ut=Is.triangulateShape(H,P);else{const nt=[],J=[];for(let j=0;j<m;j++){const K=j/m,ut=f*Math.cos(K*Math.PI/2),it=g*Math.sin(K*Math.PI/2)+x;for(let dt=0,Wt=H.length;dt<Wt;dt++){const Ht=q(H[dt],Q[dt],it);Lt(Ht.x,Ht.y,-ut),K===0&&nt.push(Ht)}for(let dt=0,Wt=Y;dt<Wt;dt++){const Ht=P[dt];_t=at[dt];const C=[];for(let y=0,F=Ht.length;y<F;y++){const R=q(Ht[y],_t[y],it);Lt(R.x,R.y,-ut),K===0&&C.push(R)}K===0&&J.push(C)}}Ut=Is.triangulateShape(nt,J)}const se=Ut.length,Gt=g+x;for(let nt=0;nt<Z;nt++){const J=u?q(b[nt],kt[nt],Gt):b[nt];_?(A.copy(E.normals[0]).multiplyScalar(J.x),T.copy(E.binormals[0]).multiplyScalar(J.y),I.copy(v[0]).add(A).add(T),Lt(I.x,I.y,I.z)):Lt(J.x,J.y,0)}for(let nt=1;nt<=h;nt++)for(let J=0;J<Z;J++){const j=u?q(b[J],kt[J],Gt):b[J];_?(A.copy(E.normals[nt]).multiplyScalar(j.x),T.copy(E.binormals[nt]).multiplyScalar(j.y),I.copy(v[nt]).add(A).add(T),Lt(I.x,I.y,I.z)):Lt(j.x,j.y,d/h*nt)}for(let nt=m-1;nt>=0;nt--){const J=nt/m,j=f*Math.cos(J*Math.PI/2),K=g*Math.sin(J*Math.PI/2)+x;for(let ut=0,it=H.length;ut<it;ut++){const dt=q(H[ut],Q[ut],K);Lt(dt.x,dt.y,d+j)}for(let ut=0,it=P.length;ut<it;ut++){const dt=P[ut];_t=at[ut];for(let Wt=0,Ht=dt.length;Wt<Ht;Wt++){const C=q(dt[Wt],_t[Wt],K);_?Lt(C.x,C.y+v[h-1].y,v[h-1].x+j):Lt(C.x,C.y,d+j)}}}$(),et();function $(){const nt=s.length/3;if(u){let J=0,j=Z*J;for(let K=0;K<se;K++){const ut=Ut[K];wt(ut[2]+j,ut[1]+j,ut[0]+j)}J=h+m*2,j=Z*J;for(let K=0;K<se;K++){const ut=Ut[K];wt(ut[0]+j,ut[1]+j,ut[2]+j)}}else{for(let J=0;J<se;J++){const j=Ut[J];wt(j[2],j[1],j[0])}for(let J=0;J<se;J++){const j=Ut[J];wt(j[0]+Z*h,j[1]+Z*h,j[2]+Z*h)}}n.addGroup(nt,s.length/3-nt,0)}function et(){const nt=s.length/3;let J=0;xt(H,J),J+=H.length;for(let j=0,K=P.length;j<K;j++){const ut=P[j];xt(ut,J),J+=ut.length}n.addGroup(nt,s.length/3-nt,1)}function xt(nt,J){let j=nt.length;for(;--j>=0;){const K=j;let ut=j-1;ut<0&&(ut=nt.length-1);for(let it=0,dt=h+m*2;it<dt;it++){const Wt=Z*it,Ht=Z*(it+1),C=J+K+Wt,y=J+ut+Wt,F=J+ut+Ht,R=J+K+Ht;Kt(C,y,F,R)}}}function Lt(nt,J,j){c.push(nt),c.push(J),c.push(j)}function wt(nt,J,j){ie(nt),ie(J),ie(j);const K=s.length/3,ut=M.generateTopUV(n,s,K-3,K-2,K-1);L(ut[0]),L(ut[1]),L(ut[2])}function Kt(nt,J,j,K){ie(nt),ie(J),ie(K),ie(J),ie(j),ie(K);const ut=s.length/3,it=M.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);L(it[0]),L(it[1]),L(it[3]),L(it[1]),L(it[2]),L(it[3])}function ie(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function L(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wx(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Il[s.type]().fromJSON(s)),new Sh(n,t.options)}}const Gx={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new lt(r,o),new lt(a,c),new lt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new lt(o,1-c),new lt(l,1-d),new lt(u,1-g),new lt(x,1-p)]:[new lt(a,1-c),new lt(h,1-d),new lt(f,1-g),new lt(m,1-p)]}};function Wx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class to extends Ea{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new to(t.radius,t.detail)}}class oo extends Ea{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oo(t.radius,t.detail)}}class Mn extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*u-o;for(let v=0;v<l;v++){const _=v*d-r;g.push(_,-M,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const v=M+l*p,_=M+l*(p+1),E=M+1+l*(p+1),T=M+1+l*p;f.push(v,_,T),f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ta extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new D,g=new lt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const M=p+m,v=M,_=M+n+1,E=M+n+2,T=M+1;a.push(v,_,T),a.push(_,E,T)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ns extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new D,u=new D,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){const T=E/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(T+_,1-v),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],_=h[p][M],E=h[p+1][M],T=h[p+1][M+1];(p!==0||o>0)&&f.push(v,_,T),(p!==n-1||c<Math.PI)&&f.push(_,E,T)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class aa extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zs extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xx extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qx extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class op extends ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Yx extends op{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const cc=new ge,cd=new D,ld=new D;class Zx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _h,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(cd),ld.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ld),e.updateMatrixWorld(),cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class wh extends Wf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $x extends Zx{constructor(){super(new wh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hd extends op{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ne.DEFAULT_UP),this.updateMatrix(),this.target=new ne,this.shadow=new $x}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class ap extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class jx extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ud=new ge;class Kx{constructor(t,e,n=0,s=1/0){this.ray=new mh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new gh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ud.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ud),this}intersectObject(t,e=!0,n=[]){return Ul(t,this,n,e),n.sort(dd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ul(t[s],this,n,e);return n.sort(dd),n}}function dd(i,t){return i.distance-t.distance}function Ul(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ul(r[o],t,e,!0)}}function fd(i,t,e,n){const s=Jx(n);switch(e){case kf:return i*t;case ro:return i*t/s.components*s.byteLength;case lh:return i*t/s.components*s.byteLength;case zf:return i*t*2/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case Uf:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case uh:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:case ol:return Math.max(i,16)*Math.max(t,8)/4;case il:case rl:return Math.max(i,8)*Math.max(t,8)/2;case al:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wl:case El:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Al:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jx(i){switch(i){case $n:case Pf:return{byteLength:1,components:1};case Wr:case Lf:case so:return{byteLength:2,components:1};case ah:case ch:return{byteLength:2,components:4};case Ji:case oh:case qn:return{byteLength:4,components:1};case If:case Df:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sh);function cp(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qx(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const x=d[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var tv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ev=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ov=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cv=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fv=`#ifdef USE_IRIDESCENCE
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
#endif`,pv=`#ifdef USE_BUMPMAP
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sv=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,wv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ev=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,qv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Jv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,h_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m_=`#ifdef USE_MORPHTARGETS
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
#endif`,g_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,__=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,N_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,F_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,O_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y_=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tM=`uniform sampler2D t2D;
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rM=`#include <common>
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
}`,oM=`#if DEPTH_PACKING == 3200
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
}`,aM=`#define DISTANCE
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
}`,cM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uM=`uniform float scale;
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
}`,dM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#define LAMBERT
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
}`,gM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xM=`#define MATCAP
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
}`,vM=`#define MATCAP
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
}`,_M=`#define NORMAL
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
}`,MM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yM=`#define PHONG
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
}`,bM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,SM=`#define STANDARD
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
}`,wM=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,EM=`#define TOON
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
}`,TM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,AM=`uniform float size;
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
}`,CM=`uniform vec3 diffuse;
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
}`,RM=`#include <common>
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
}`,PM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,LM=`uniform float rotation;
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
}`,IM=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:tv,alphahash_pars_fragment:ev,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:rv,aomap_fragment:ov,aomap_pars_fragment:av,batching_pars_vertex:cv,batching_vertex:lv,begin_vertex:hv,beginnormal_vertex:uv,bsdfs:dv,iridescence_fragment:fv,bumpmap_pars_fragment:pv,clipping_planes_fragment:mv,clipping_planes_pars_fragment:gv,clipping_planes_pars_vertex:xv,clipping_planes_vertex:vv,color_fragment:_v,color_pars_fragment:Mv,color_pars_vertex:yv,color_vertex:bv,common:Sv,cube_uv_reflection_fragment:wv,defaultnormal_vertex:Ev,displacementmap_pars_vertex:Tv,displacementmap_vertex:Av,emissivemap_fragment:Cv,emissivemap_pars_fragment:Rv,colorspace_fragment:Pv,colorspace_pars_fragment:Lv,envmap_fragment:Iv,envmap_common_pars_fragment:Dv,envmap_pars_fragment:kv,envmap_pars_vertex:Uv,envmap_physical_pars_fragment:qv,envmap_vertex:zv,fog_vertex:Nv,fog_pars_vertex:Fv,fog_fragment:Ov,fog_pars_fragment:Bv,gradientmap_pars_fragment:Hv,lightmap_pars_fragment:Vv,lights_lambert_fragment:Gv,lights_lambert_pars_fragment:Wv,lights_pars_begin:Xv,lights_toon_fragment:Yv,lights_toon_pars_fragment:Zv,lights_phong_fragment:$v,lights_phong_pars_fragment:jv,lights_physical_fragment:Kv,lights_physical_pars_fragment:Jv,lights_fragment_begin:Qv,lights_fragment_maps:t_,lights_fragment_end:e_,logdepthbuf_fragment:n_,logdepthbuf_pars_fragment:i_,logdepthbuf_pars_vertex:s_,logdepthbuf_vertex:r_,map_fragment:o_,map_pars_fragment:a_,map_particle_fragment:c_,map_particle_pars_fragment:l_,metalnessmap_fragment:h_,metalnessmap_pars_fragment:u_,morphinstance_vertex:d_,morphcolor_vertex:f_,morphnormal_vertex:p_,morphtarget_pars_vertex:m_,morphtarget_vertex:g_,normal_fragment_begin:x_,normal_fragment_maps:v_,normal_pars_fragment:__,normal_pars_vertex:M_,normal_vertex:y_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:E_,iridescence_pars_fragment:T_,opaque_fragment:A_,packing:C_,premultiplied_alpha_fragment:R_,project_vertex:P_,dithering_fragment:L_,dithering_pars_fragment:I_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:U_,shadowmap_pars_vertex:z_,shadowmap_vertex:N_,shadowmask_pars_fragment:F_,skinbase_vertex:O_,skinning_pars_vertex:B_,skinning_vertex:H_,skinnormal_vertex:V_,specularmap_fragment:G_,specularmap_pars_fragment:W_,tonemapping_fragment:X_,tonemapping_pars_fragment:q_,transmission_fragment:Y_,transmission_pars_fragment:Z_,uv_pars_fragment:$_,uv_pars_vertex:j_,uv_vertex:K_,worldpos_vertex:J_,background_vert:Q_,background_frag:tM,backgroundCube_vert:eM,backgroundCube_frag:nM,cube_vert:iM,cube_frag:sM,depth_vert:rM,depth_frag:oM,distanceRGBA_vert:aM,distanceRGBA_frag:cM,equirect_vert:lM,equirect_frag:hM,linedashed_vert:uM,linedashed_frag:dM,meshbasic_vert:fM,meshbasic_frag:pM,meshlambert_vert:mM,meshlambert_frag:gM,meshmatcap_vert:xM,meshmatcap_frag:vM,meshnormal_vert:_M,meshnormal_frag:MM,meshphong_vert:yM,meshphong_frag:bM,meshphysical_vert:SM,meshphysical_frag:wM,meshtoon_vert:EM,meshtoon_frag:TM,points_vert:AM,points_frag:CM,shadow_vert:RM,shadow_frag:PM,sprite_vert:LM,sprite_frag:IM},gt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Hn={basic:{uniforms:tn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:tn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:tn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:tn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:tn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new It(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:tn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:tn([gt.points,gt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:tn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:tn([gt.common,gt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:tn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:tn([gt.sprite,gt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:tn([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:tn([gt.lights,gt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Hn.physical={uniforms:tn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Go={r:0,b:0,g:0},Fi=new Un,DM=new ge;function kM(i,t,e,n,s,r,o){const a=new It(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const E=g(v);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){const E=g(_);E&&(E.isCubeTexture||E.mapping===wa)?(h===void 0&&(h=new de(new di(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:qs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(_.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(DM.makeRotationFromEuler(Fi)),h.material.toneMapped=le.getTransfer(E.colorSpace)!==pe,(d!==E||u!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new de(new Mn(2,2),new Ke({name:"BackgroundMaterial",uniforms:qs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=le.getTransfer(E.colorSpace)!==pe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=E,u=E.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Go,Gf(i)),n.buffers.color.setClear(Go.r,Go.g,Go.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:M}}function UM(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(b,P,U,B,Y){let H=!1;const q=d(B,U,P);r!==q&&(r=q,l(r.object)),H=f(b,B,U,Y),H&&g(b,B,U,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,P,U,B),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,P,U){const B=U.wireframe===!0;let Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let H=Y[P.id];H===void 0&&(H={},Y[P.id]=H);let q=H[B];return q===void 0&&(q=u(c()),H[B]=q),q}function u(b){const P=[],U=[],B=[];for(let Y=0;Y<e;Y++)P[Y]=0,U[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,P,U,B){const Y=r.attributes,H=P.attributes;let q=0;const Z=U.getAttributes();for(const O in Z)if(Z[O].location>=0){const at=Y[O];let _t=H[O];if(_t===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),at===void 0||at.attribute!==_t||_t&&at.data!==_t.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(b,P,U,B){const Y={},H=P.attributes;let q=0;const Z=U.getAttributes();for(const O in Z)if(Z[O].location>=0){let at=H[O];at===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(at=b.instanceColor));const _t={};_t.attribute=at,at&&at.data&&(_t.data=at.data),Y[O]=_t,q++}r.attributes=Y,r.attributesNum=q,r.index=B}function x(){const b=r.newAttributes;for(let P=0,U=b.length;P<U;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const U=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;U[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),Y[b]!==P&&(i.vertexAttribDivisor(b,P),Y[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==b[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function v(b,P,U,B,Y,H,q){q===!0?i.vertexAttribIPointer(b,P,U,Y,H):i.vertexAttribPointer(b,P,U,B,Y,H)}function _(b,P,U,B){x();const Y=B.attributes,H=U.getAttributes(),q=P.defaultAttributeValues;for(const Z in H){const O=H[Z];if(O.location>=0){let Q=Y[Z];if(Q===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){const at=Q.normalized,_t=Q.itemSize,kt=t.get(Q);if(kt===void 0)continue;const Ut=kt.buffer,se=kt.type,Gt=kt.bytesPerElement,$=se===i.INT||se===i.UNSIGNED_INT||Q.gpuType===oh;if(Q.isInterleavedBufferAttribute){const et=Q.data,xt=et.stride,Lt=Q.offset;if(et.isInstancedInterleavedBuffer){for(let wt=0;wt<O.locationSize;wt++)p(O.location+wt,et.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let wt=0;wt<O.locationSize;wt++)m(O.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let wt=0;wt<O.locationSize;wt++)v(O.location+wt,_t/O.locationSize,se,at,xt*Gt,(Lt+_t/O.locationSize*wt)*Gt,$)}else{if(Q.isInstancedBufferAttribute){for(let et=0;et<O.locationSize;et++)p(O.location+et,Q.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let et=0;et<O.locationSize;et++)m(O.location+et);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let et=0;et<O.locationSize;et++)v(O.location+et,_t/O.locationSize,se,at,_t*Gt,_t/O.locationSize*et*Gt,$)}}else if(q!==void 0){const at=q[Z];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(O.location,at);break;case 3:i.vertexAttrib3fv(O.location,at);break;case 4:i.vertexAttrib4fv(O.location,at);break;default:i.vertexAttrib1fv(O.location,at)}}}}M()}function E(){I();for(const b in n){const P=n[b];for(const U in P){const B=P[U];for(const Y in B)h(B[Y].object),delete B[Y];delete P[U]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const U in P){const B=P[U];for(const Y in B)h(B[Y].object),delete B[Y];delete P[U]}delete n[b.id]}function A(b){for(const P in n){const U=n[P];if(U[b.id]===void 0)continue;const B=U[b.id];for(const Y in B)h(B[Y].object),delete B[Y];delete U[b.id]}}function I(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function zM(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function NM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Dn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===so&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==$n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==qn&&!I)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:T}}function FM(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new yi,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,v=M*4;let _=p.clippingState||null;c.value=_,_=h(g,u,v,f);for(let E=0;E!==v;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const x=d!==null?d.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=f+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(d[v]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function OM(i){let t=new WeakMap;function e(o,a){return a===Qc?o.mapping=Gs:a===tl&&(o.mapping=Ws),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Qc||a===tl)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new ex(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ds=4,pd=[.125,.215,.35,.446,.526,.582],Xi=20,lc=new wh,md=new It;let hc=null,uc=0,dc=0,fc=!1;const Vi=(1+Math.sqrt(5))/2,Ss=1/Vi,gd=[new D(-Vi,Ss,0),new D(Vi,Ss,0),new D(-Ss,0,Vi),new D(Ss,0,Vi),new D(0,Vi,-Ss),new D(0,Vi,Ss),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],BM=new D;class xd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=BM}=r;hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hc,uc,dc),this._renderer.xr.enabled=fc,t.scissorTest=!1,Wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hc=this._renderer.getRenderTarget(),uc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:so,format:Dn,colorSpace:Xs,depthBuffer:!1},s=vd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=HM(r)),this._blurMaterial=VM(r,t,e)}return s}_compileMaterial(t){const e=new de(this._lodPlanes[0],t);this._renderer.compile(e,lc)}_sceneToCubeUV(t,e,n,s,r){const c=new Ln(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(md),d.toneMapping=Ri,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const x=new Ne({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new de(new di,x);let p=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(md),p=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const E=this._cubeSize;Wo(s,_*E,v>2?E:0,E,E),d.setRenderTarget(s),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Gs||t.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_d());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Wo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,lc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gd[(s-r-1)%gd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new de(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Xi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Xi;m>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xi}`);const p=[];let M=0;for(let A=0;A<Xi;++A){const I=A/x,S=Math.exp(-I*I/2);p.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;const _=this._sizeLods[s],E=3*_*(s>v-Ds?s-v+Ds:0),T=4*(this._cubeSize-_);Wo(e,E,T,3*_,2*_),c.setRenderTarget(e),c.render(d,lc)}}function HM(i){const t=[],e=[],n=[];let s=i;const r=i-Ds+1+pd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ds?c=pd[o-i+Ds-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,I=T>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];M.set(S,x*g*T),v.set(u,m*g*T);const b=[T,T,T,T,T,T];_.set(b,p*g*T)}const E=new Ee;E.setAttribute("position",new hn(M,x)),E.setAttribute("uv",new hn(v,m)),E.setAttribute("faceIndex",new hn(_,p)),t.push(E),s>Ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vd(i,t,e){const n=new Qi(i,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function VM(i,t,e){const n=new Float32Array(Xi),s=new D(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function _d(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Md(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Eh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function GM(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Qc||c===tl,h=c===Gs||c===Ws;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new xd(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new xd(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function WM(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function XM(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){const E=M[v+0],T=M[v+1],A=M[v+2];u.push(E,T,T,A,A,E)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const E=v+0,T=v+1,A=v+2;u.push(E,T,T,A,A,E)}}else return;const m=new(Ff(u)?Vf:Hf)(u,1);m.version=x;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function qM(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function YM(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ZM(i,t,e){const n=new WeakMap,s=new Le;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let E=a.attributes.position.count*_,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*T*4*d),I=new Of(A,E,T,d);I.type=qn,I.needsUpdate=!0;const S=_*4;for(let P=0;P<d;P++){const U=p[P],B=M[P],Y=v[P],H=E*T*4*P;for(let q=0;q<U.count;q++){const Z=q*S;g===!0&&(s.fromBufferAttribute(U,q),A[H+Z+0]=s.x,A[H+Z+1]=s.y,A[H+Z+2]=s.z,A[H+Z+3]=0),x===!0&&(s.fromBufferAttribute(B,q),A[H+Z+4]=s.x,A[H+Z+5]=s.y,A[H+Z+6]=s.z,A[H+Z+7]=0),m===!0&&(s.fromBufferAttribute(Y,q),A[H+Z+8]=s.x,A[H+Z+9]=s.y,A[H+Z+10]=s.z,A[H+Z+11]=Y.itemSize===4?s.w:1)}}u={count:d,texture:I,size:new lt(E,T)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $M(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const lp=new je,yd=new $f(1,1),hp=new Of,up=new F1,dp=new Xf,bd=[],Sd=[],wd=new Float32Array(16),Ed=new Float32Array(9),Td=new Float32Array(4);function Js(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Aa(i,t){let e=Sd[t];e===void 0&&(e=new Int32Array(t),Sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function KM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function JM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function QM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function t2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Td.set(n),i.uniformMatrix2fv(this.addr,!1,Td),Oe(e,n)}}function e2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),Oe(e,n)}}function n2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;wd.set(n),i.uniformMatrix4fv(this.addr,!1,wd),Oe(e,n)}}function i2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function r2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function o2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function a2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function l2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function h2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function u2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yd.compareFunction=Nf,r=yd):r=lp,e.setTexture2D(t||r,s)}function d2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||up,s)}function f2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dp,s)}function p2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hp,s)}function m2(i){switch(i){case 5126:return jM;case 35664:return KM;case 35665:return JM;case 35666:return QM;case 35674:return t2;case 35675:return e2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return s2;case 35668:case 35672:return r2;case 35669:case 35673:return o2;case 5125:return a2;case 36294:return c2;case 36295:return l2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return d2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return p2}}function g2(i,t){i.uniform1fv(this.addr,t)}function x2(i,t){const e=Js(t,this.size,2);i.uniform2fv(this.addr,e)}function v2(i,t){const e=Js(t,this.size,3);i.uniform3fv(this.addr,e)}function _2(i,t){const e=Js(t,this.size,4);i.uniform4fv(this.addr,e)}function M2(i,t){const e=Js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function y2(i,t){const e=Js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b2(i,t){const e=Js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S2(i,t){i.uniform1iv(this.addr,t)}function w2(i,t){i.uniform2iv(this.addr,t)}function E2(i,t){i.uniform3iv(this.addr,t)}function T2(i,t){i.uniform4iv(this.addr,t)}function A2(i,t){i.uniform1uiv(this.addr,t)}function C2(i,t){i.uniform2uiv(this.addr,t)}function R2(i,t){i.uniform3uiv(this.addr,t)}function P2(i,t){i.uniform4uiv(this.addr,t)}function L2(i,t,e){const n=this.cache,s=t.length,r=Aa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lp,r[o])}function I2(i,t,e){const n=this.cache,s=t.length,r=Aa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||up,r[o])}function D2(i,t,e){const n=this.cache,s=t.length,r=Aa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dp,r[o])}function k2(i,t,e){const n=this.cache,s=t.length,r=Aa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hp,r[o])}function U2(i){switch(i){case 5126:return g2;case 35664:return x2;case 35665:return v2;case 35666:return _2;case 35674:return M2;case 35675:return y2;case 35676:return b2;case 5124:case 35670:return S2;case 35667:case 35671:return w2;case 35668:case 35672:return E2;case 35669:case 35673:return T2;case 5125:return A2;case 36294:return C2;case 36295:return R2;case 36296:return P2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return D2;case 36289:case 36303:case 36311:case 36292:return k2}}class z2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m2(e.type)}}class N2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U2(e.type)}}class F2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const pc=/(\w+)(\])?(\[|\.)?/g;function Ad(i,t){i.seq.push(t),i.map[t.id]=t}function O2(i,t,e){const n=i.name,s=n.length;for(pc.lastIndex=0;;){const r=pc.exec(n),o=pc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ad(e,l===void 0?new z2(a,i,t):new N2(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new F2(a),Ad(e,d)),e=d}}}class ca{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);O2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Cd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const B2=37297;let H2=0;function V2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Rd=new Zt;function G2(i){le._getMatrix(Rd,le.workingColorSpace,i);const t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case fa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+V2(i.getShaderSource(t),a)}else return r}function W2(i,t){const e=G2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function X2(i,t){let e;switch(t){case Kg:e="Linear";break;case Jg:e="Reinhard";break;case Qg:e="Cineon";break;case t1:e="ACESFilmic";break;case n1:e="AgX";break;case i1:e="Neutral";break;case e1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xo=new D;function q2(){le.getLuminanceCoefficients(Xo);const i=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function Z2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Cr(i){return i!==""}function Ld(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const j2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zl(i){return i.replace(j2,J2)}const K2=new Map;function J2(i,t){let e=$t[t];if(e===void 0){const n=K2.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zl(e)}const Q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dd(i){return i.replace(Q2,ty)}function ty(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ey(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(t="SHADOWMAP_TYPE_VSM"),t}function ny(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Gs:case Ws:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ws&&(t="ENVMAP_MODE_REFRACTION"),t}function sy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rh:t="ENVMAP_BLENDING_MULTIPLY";break;case $g:t="ENVMAP_BLENDING_MIX";break;case jg:t="ENVMAP_BLENDING_ADD";break}return t}function ry(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function oy(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=ey(e),l=ny(e),h=iy(e),d=sy(e),u=ry(e),f=Y2(e),g=Z2(r),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(m=[kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ri?X2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,W2("linearToOutputTexel",e.outputColorSpace),q2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),o=zl(o),o=Ld(o,e),o=Id(o,e),a=zl(a),a=Ld(a,e),a=Id(a,e),o=Dd(o),a=Dd(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+o,_=M+p+a,E=Cd(s,s.VERTEX_SHADER,v),T=Cd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(E)||"",Y=s.getShaderInfoLog(T)||"",H=U.trim(),q=B.trim(),Z=Y.trim();let O=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,T);else{const at=Pd(s,E,"vertex"),_t=Pd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+at+`
`+_t)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(q===""||Z==="")&&(Q=!1);Q&&(P.diagnostics={runnable:O,programLog:H,vertexShader:{log:q,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(E),s.deleteShader(T),I=new ca(s,x),S=$2(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,B2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=H2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}let ay=0;class cy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ly(t),e.set(t,n)),n}}class ly{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}}function hy(i,t,e,n,s,r,o){const a=new gh,c=new cy,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,P,U,B){const Y=U.fog,H=B.geometry,q=S.isMeshStandardMaterial?U.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),O=Z&&Z.mapping===wa?Z.image.height:null,Q=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_t=at!==void 0?at.length:0;let kt=0;H.morphAttributes.position!==void 0&&(kt=1),H.morphAttributes.normal!==void 0&&(kt=2),H.morphAttributes.color!==void 0&&(kt=3);let Ut,se,Gt,$;if(Q){const he=Hn[Q];Ut=he.vertexShader,se=he.fragmentShader}else Ut=S.vertexShader,se=S.fragmentShader,c.update(S),Gt=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const et=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Lt=B.isInstancedMesh===!0,wt=B.isBatchedMesh===!0,Kt=!!S.map,ie=!!S.matcap,L=!!Z,nt=!!S.aoMap,J=!!S.lightMap,j=!!S.bumpMap,K=!!S.normalMap,ut=!!S.displacementMap,it=!!S.emissiveMap,dt=!!S.metalnessMap,Wt=!!S.roughnessMap,Ht=S.anisotropy>0,C=S.clearcoat>0,y=S.dispersion>0,F=S.iridescence>0,R=S.sheen>0,V=S.transmission>0,G=Ht&&!!S.anisotropyMap,Mt=C&&!!S.clearcoatMap,ht=C&&!!S.clearcoatNormalMap,St=C&&!!S.clearcoatRoughnessMap,Et=F&&!!S.iridescenceMap,st=F&&!!S.iridescenceThicknessMap,ft=R&&!!S.sheenColorMap,Dt=R&&!!S.sheenRoughnessMap,yt=!!S.specularMap,mt=!!S.specularColorMap,qt=!!S.specularIntensityMap,k=V&&!!S.transmissionMap,ct=V&&!!S.thicknessMap,pt=!!S.gradientMap,Tt=!!S.alphaMap,rt=S.alphaTest>0,tt=!!S.alphaHash,Ct=!!S.extensions;let Yt=Ri;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const Me={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Ut,fragmentShader:se,defines:S.defines,customVertexShaderID:Gt,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:wt,batchingColor:wt&&B._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&B.instanceColor!==null,instancingMorph:Lt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Xs,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:ie,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:O,aoMap:nt,lightMap:J,bumpMap:j,normalMap:K,displacementMap:u&&ut,emissiveMap:it,normalMapObjectSpace:K&&S.normalMapType===a1,normalMapTangentSpace:K&&S.normalMapType===dh,metalnessMap:dt,roughnessMap:Wt,anisotropy:Ht,anisotropyMap:G,clearcoat:C,clearcoatMap:Mt,clearcoatNormalMap:ht,clearcoatRoughnessMap:St,dispersion:y,iridescence:F,iridescenceMap:Et,iridescenceThicknessMap:st,sheen:R,sheenColorMap:ft,sheenRoughnessMap:Dt,specularMap:yt,specularColorMap:mt,specularIntensityMap:qt,transmission:V,transmissionMap:k,thicknessMap:ct,gradientMap:pt,opaque:S.transparent===!1&&S.blending===Bs&&S.alphaToCoverage===!1,alphaMap:Tt,alphaTest:rt,alphaHash:tt,combine:S.combine,mapUv:Kt&&x(S.map.channel),aoMapUv:nt&&x(S.aoMap.channel),lightMapUv:J&&x(S.lightMap.channel),bumpMapUv:j&&x(S.bumpMap.channel),normalMapUv:K&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:it&&x(S.emissiveMap.channel),metalnessMapUv:dt&&x(S.metalnessMap.channel),roughnessMapUv:Wt&&x(S.roughnessMap.channel),anisotropyMapUv:G&&x(S.anisotropyMap.channel),clearcoatMapUv:Mt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(S.sheenRoughnessMap.channel),specularMapUv:yt&&x(S.specularMap.channel),specularColorMapUv:mt&&x(S.specularColorMap.channel),specularIntensityMapUv:qt&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:Tt&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(K||Ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Kt||Tt),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:kt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:it&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===$e,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ct&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(b,S),v(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){const b=g[S.type];let P;if(b){const U=Hn[b];P=K1.clone(U.uniforms)}else P=S.uniforms;return P}function E(S,b){let P;for(let U=0,B=h.length;U<B;U++){const Y=h[U];if(Y.cacheKey===b){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new oy(i,b,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:I}}function uy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,u,f,g,x,m){const p=o(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,g,x,m){const p=o(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||dy),n.length>1&&n.sort(u||Ud),s.length>1&&s.sort(u||Ud)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function fy(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new zd,i.set(n,[o])):s>=r.length?(o=new zd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function py(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new It};break;case"SpotLight":e={position:new D,direction:new D,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function my(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let gy=0;function xy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vy(i){const t=new py,e=my(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new ge,o=new ge;function a(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,v=0,_=0,E=0,T=0,A=0;l.sort(xy);for(let S=0,b=l.length;S<b;S++){const P=l[S],U=P.color,B=P.intensity,Y=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*B,d+=U.g*B,u+=U.b*B;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],B);A++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,O=e.get(P);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=q,f++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(U).multiplyScalar(B),q.distance=Y,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[x]=q;const Z=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,Z.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=Z.matrix,P.castShadow){const O=e.get(P);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=H,_++}x++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(U).multiplyScalar(B),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const Z=P.shadow,O=e.get(P);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(B),q.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==E||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=E,I.numLightProbes=A,n.version=gy++)}function c(l,h){let d=0,u=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Nd(i){const t=new vy(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function _y(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Nd(i),t.set(s,[a])):r>=o.length?(a=new Nd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function by(i,t,e){let n=new _h;const s=new lt,r=new lt,o=new Le,a=new Xx({depthPacking:o1}),c=new qx,l={},h=e.maxTextureSize,d={[Pi]:cn,[cn]:Pi,[$e]:$e},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:My,fragmentShader:yy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ee;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new de(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let p=this.type;this.render=function(T,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ci),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=p!==si&&this.type===si,Y=p===si&&this.type!==si;for(let H=0,q=T.length;H<q;H++){const Z=T[H],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const Q=O.getFrameExtents();if(s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||B===!0||Y===!0){const _t=this.type!==si?{minFilter:ln,magFilter:ln}:{};O.map!==null&&O.map.dispose(),O.map=new Qi(s.x,s.y,_t),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const at=O.getViewportCount();for(let _t=0;_t<at;_t++){const kt=O.getViewport(_t);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),U.viewport(o),O.updateMatrices(Z,_t),n=O.getFrustum(),_(A,I,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===si&&M(O,I),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,P)};function M(T,A){const I=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qi(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,I,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,I,f,x,null)}function v(T,A,I,S){let b=null;const P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=b.uuid,B=A.uuid;let Y=l[U];Y===void 0&&(Y={},l[U]=Y);let H=Y[B];H===void 0&&(H=b.clone(),Y[B]=H,A.addEventListener("dispose",E)),b=H}if(b.visible=A.visible,b.wireframe=A.wireframe,S===si?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=i.properties.get(b);U.light=I}return b}function _(T,A,I,S,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const B=t.update(T),Y=T.material;if(Array.isArray(Y)){const H=B.groups;for(let q=0,Z=H.length;q<Z;q++){const O=H[q],Q=Y[O.materialIndex];if(Q&&Q.visible){const at=v(T,Q,S,b);T.onBeforeShadow(i,T,A,I,B,at,O),i.renderBufferDirect(I,null,B,at,T,O),T.onAfterShadow(i,T,A,I,B,at,O)}}}else if(Y.visible){const H=v(T,Y,S,b);T.onBeforeShadow(i,T,A,I,B,H,null),i.renderBufferDirect(I,null,B,H,T,null),T.onAfterShadow(i,T,A,I,B,H,null)}}const U=T.children;for(let B=0,Y=U.length;B<Y;B++)_(U[B],A,I,S,b)}function E(T){T.target.removeEventListener("dispose",E);for(const I in l){const S=l[I],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Sy={[qc]:Yc,[Zc]:Kc,[$c]:Jc,[Vs]:jc,[Yc]:qc,[Kc]:Zc,[Jc]:$c,[jc]:Vs};function wy(i,t){function e(){let k=!1;const ct=new Le;let pt=null;const Tt=new Le(0,0,0,0);return{setMask:function(rt){pt!==rt&&!k&&(i.colorMask(rt,rt,rt,rt),pt=rt)},setLocked:function(rt){k=rt},setClear:function(rt,tt,Ct,Yt,Me){Me===!0&&(rt*=Yt,tt*=Yt,Ct*=Yt),ct.set(rt,tt,Ct,Yt),Tt.equals(ct)===!1&&(i.clearColor(rt,tt,Ct,Yt),Tt.copy(ct))},reset:function(){k=!1,pt=null,Tt.set(-1,0,0,0)}}}function n(){let k=!1,ct=!1,pt=null,Tt=null,rt=null;return{setReversed:function(tt){if(ct!==tt){const Ct=t.get("EXT_clip_control");tt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ct=tt;const Yt=rt;rt=null,this.setClear(Yt)}},getReversed:function(){return ct},setTest:function(tt){tt?et(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(tt){pt!==tt&&!k&&(i.depthMask(tt),pt=tt)},setFunc:function(tt){if(ct&&(tt=Sy[tt]),Tt!==tt){switch(tt){case qc:i.depthFunc(i.NEVER);break;case Yc:i.depthFunc(i.ALWAYS);break;case Zc:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case $c:i.depthFunc(i.EQUAL);break;case jc:i.depthFunc(i.GEQUAL);break;case Kc:i.depthFunc(i.GREATER);break;case Jc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=tt}},setLocked:function(tt){k=tt},setClear:function(tt){rt!==tt&&(ct&&(tt=1-tt),i.clearDepth(tt),rt=tt)},reset:function(){k=!1,pt=null,Tt=null,rt=null,ct=!1}}}function s(){let k=!1,ct=null,pt=null,Tt=null,rt=null,tt=null,Ct=null,Yt=null,Me=null;return{setTest:function(he){k||(he?et(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(he){ct!==he&&!k&&(i.stencilMask(he),ct=he)},setFunc:function(he,Kn,zn){(pt!==he||Tt!==Kn||rt!==zn)&&(i.stencilFunc(he,Kn,zn),pt=he,Tt=Kn,rt=zn)},setOp:function(he,Kn,zn){(tt!==he||Ct!==Kn||Yt!==zn)&&(i.stencilOp(he,Kn,zn),tt=he,Ct=Kn,Yt=zn)},setLocked:function(he){k=he},setClear:function(he){Me!==he&&(i.clearStencil(he),Me=he)},reset:function(){k=!1,ct=null,pt=null,Tt=null,rt=null,tt=null,Ct=null,Yt=null,Me=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,E=null,T=null,A=new It(0,0,0),I=0,S=!1,b=null,P=null,U=null,B=null,Y=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Z=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),q=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),q=Z>=2);let Q=null,at={};const _t=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Ut=new Le().fromArray(_t),se=new Le().fromArray(kt);function Gt(k,ct,pt,Tt){const rt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(k,tt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<pt;Ct++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(ct+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return tt}const $={};$[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Vs),j(!1),K(Eu),et(i.CULL_FACE),nt(Ci);function et(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function xt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Lt(k,ct){return d[k]!==ct?(i.bindFramebuffer(k,ct),d[k]=ct,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ct),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function wt(k,ct){let pt=f,Tt=!1;if(k){pt=u.get(ct),pt===void 0&&(pt=[],u.set(ct,pt));const rt=k.textures;if(pt.length!==rt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Ct=rt.length;tt<Ct;tt++)pt[tt]=i.COLOR_ATTACHMENT0+tt;pt.length=rt.length,Tt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(pt)}function Kt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const ie={[Wi]:i.FUNC_ADD,[Ig]:i.FUNC_SUBTRACT,[Dg]:i.FUNC_REVERSE_SUBTRACT};ie[kg]=i.MIN,ie[Ug]=i.MAX;const L={[zg]:i.ZERO,[Ng]:i.ONE,[Fg]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[Wg]:i.SRC_ALPHA_SATURATE,[Vg]:i.DST_COLOR,[Bg]:i.DST_ALPHA,[Og]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[Gg]:i.ONE_MINUS_DST_COLOR,[Hg]:i.ONE_MINUS_DST_ALPHA,[Xg]:i.CONSTANT_COLOR,[qg]:i.ONE_MINUS_CONSTANT_COLOR,[Yg]:i.CONSTANT_ALPHA,[Zg]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(k,ct,pt,Tt,rt,tt,Ct,Yt,Me,he){if(k===Ci){x===!0&&(xt(i.BLEND),x=!1);return}if(x===!1&&(et(i.BLEND),x=!0),k!==Lg){if(k!==m||he!==S){if((p!==Wi||_!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,_=Wi),he)switch(k){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tu:i.blendFunc(i.ONE,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Au:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,v=null,E=null,T=null,A.set(0,0,0),I=0,m=k,S=he}return}rt=rt||ct,tt=tt||pt,Ct=Ct||Tt,(ct!==p||rt!==_)&&(i.blendEquationSeparate(ie[ct],ie[rt]),p=ct,_=rt),(pt!==M||Tt!==v||tt!==E||Ct!==T)&&(i.blendFuncSeparate(L[pt],L[Tt],L[tt],L[Ct]),M=pt,v=Tt,E=tt,T=Ct),(Yt.equals(A)===!1||Me!==I)&&(i.blendColor(Yt.r,Yt.g,Yt.b,Me),A.copy(Yt),I=Me),m=k,S=!1}function J(k,ct){k.side===$e?xt(i.CULL_FACE):et(i.CULL_FACE);let pt=k.side===cn;ct&&(pt=!pt),j(pt),k.blending===Bs&&k.transparent===!1?nt(Ci):nt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Tt=k.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),it(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function K(k){k!==Cg?(et(i.CULL_FACE),k!==P&&(k===Eu?i.cullFace(i.BACK):k===Rg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),P=k}function ut(k){k!==U&&(q&&i.lineWidth(k),U=k)}function it(k,ct,pt){k?(et(i.POLYGON_OFFSET_FILL),(B!==ct||Y!==pt)&&(i.polygonOffset(ct,pt),B=ct,Y=pt)):xt(i.POLYGON_OFFSET_FILL)}function dt(k){k?et(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Wt(k){k===void 0&&(k=i.TEXTURE0+H-1),Q!==k&&(i.activeTexture(k),Q=k)}function Ht(k,ct,pt){pt===void 0&&(Q===null?pt=i.TEXTURE0+H-1:pt=Q);let Tt=at[pt];Tt===void 0&&(Tt={type:void 0,texture:void 0},at[pt]=Tt),(Tt.type!==k||Tt.texture!==ct)&&(Q!==pt&&(i.activeTexture(pt),Q=pt),i.bindTexture(k,ct||$[k]),Tt.type=k,Tt.texture=ct)}function C(){const k=at[Q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function R(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(k){Ut.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ut.copy(k))}function Dt(k){se.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),se.copy(k))}function yt(k,ct){let pt=l.get(ct);pt===void 0&&(pt=new WeakMap,l.set(ct,pt));let Tt=pt.get(k);Tt===void 0&&(Tt=i.getUniformBlockIndex(ct,k.name),pt.set(k,Tt))}function mt(k,ct){const Tt=l.get(ct).get(k);c.get(ct)!==Tt&&(i.uniformBlockBinding(ct,Tt,k.__bindingPointIndex),c.set(ct,Tt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,at={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,E=null,T=null,A=new It(0,0,0),I=0,S=!1,b=null,P=null,U=null,B=null,Y=null,Ut.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:xt,bindFramebuffer:Lt,drawBuffers:wt,useProgram:Kt,setBlending:nt,setMaterial:J,setFlipSided:j,setCullFace:K,setLineWidth:ut,setPolygonOffset:it,setScissorTest:dt,activeTexture:Wt,bindTexture:Ht,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:Et,texImage3D:st,updateUBOMapping:yt,uniformBlockBinding:mt,texStorage2D:ht,texStorage3D:St,texSubImage2D:R,texSubImage3D:V,compressedTexSubImage2D:G,compressedTexSubImage3D:Mt,scissor:ft,viewport:Dt,reset:qt}}function Ey(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):ma("canvas")}function x(C,y,F){let R=1;const V=Ht(C);if((V.width>F||V.height>F)&&(R=F/Math.max(V.width,V.height)),R<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const G=Math.floor(R*V.width),Mt=Math.floor(R*V.height);d===void 0&&(d=g(G,Mt));const ht=y?g(G,Mt):d;return ht.width=G,ht.height=Mt,ht.getContext("2d").drawImage(C,0,0,G,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+G+"x"+Mt+")."),ht}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,y,F,R,V=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let G=y;if(y===i.RED&&(F===i.FLOAT&&(G=i.R32F),F===i.HALF_FLOAT&&(G=i.R16F),F===i.UNSIGNED_BYTE&&(G=i.R8)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.R8UI),F===i.UNSIGNED_SHORT&&(G=i.R16UI),F===i.UNSIGNED_INT&&(G=i.R32UI),F===i.BYTE&&(G=i.R8I),F===i.SHORT&&(G=i.R16I),F===i.INT&&(G=i.R32I)),y===i.RG&&(F===i.FLOAT&&(G=i.RG32F),F===i.HALF_FLOAT&&(G=i.RG16F),F===i.UNSIGNED_BYTE&&(G=i.RG8)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RG8UI),F===i.UNSIGNED_SHORT&&(G=i.RG16UI),F===i.UNSIGNED_INT&&(G=i.RG32UI),F===i.BYTE&&(G=i.RG8I),F===i.SHORT&&(G=i.RG16I),F===i.INT&&(G=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGB8UI),F===i.UNSIGNED_SHORT&&(G=i.RGB16UI),F===i.UNSIGNED_INT&&(G=i.RGB32UI),F===i.BYTE&&(G=i.RGB8I),F===i.SHORT&&(G=i.RGB16I),F===i.INT&&(G=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),F===i.UNSIGNED_INT&&(G=i.RGBA32UI),F===i.BYTE&&(G=i.RGBA8I),F===i.SHORT&&(G=i.RGBA16I),F===i.INT&&(G=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),y===i.RGBA){const Mt=V?fa:le.getTransfer(R);F===i.FLOAT&&(G=i.RGBA32F),F===i.HALF_FLOAT&&(G=i.RGBA16F),F===i.UNSIGNED_BYTE&&(G=Mt===pe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function _(C,y){let F;return C?y===null||y===Ji||y===Xr?F=i.DEPTH24_STENCIL8:y===qn?F=i.DEPTH32F_STENCIL8:y===Wr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ji||y===Xr?F=i.DEPTH_COMPONENT24:y===qn?F=i.DEPTH_COMPONENT32F:y===Wr&&(F=i.DEPTH_COMPONENT16),F}function E(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==An?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function T(C){const y=C.target;y.removeEventListener("dispose",T),I(y),y.isVideoTexture&&h.delete(y)}function A(C){const y=C.target;y.removeEventListener("dispose",A),b(y)}function I(C){const y=n.get(C);if(y.__webglInit===void 0)return;const F=C.source,R=u.get(F);if(R){const V=R[y.__cacheKey];V.usedTimes--,V.usedTimes===0&&S(C),Object.keys(R).length===0&&u.delete(F)}n.remove(C)}function S(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const F=C.source,R=u.get(F);delete R[y.__cacheKey],o.memory.textures--}function b(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(y.__webglFramebuffer[R]))for(let V=0;V<y.__webglFramebuffer[R].length;V++)i.deleteFramebuffer(y.__webglFramebuffer[R][V]);else i.deleteFramebuffer(y.__webglFramebuffer[R]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[R])}else{if(Array.isArray(y.__webglFramebuffer))for(let R=0;R<y.__webglFramebuffer.length;R++)i.deleteFramebuffer(y.__webglFramebuffer[R]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let R=0;R<y.__webglColorRenderbuffer.length;R++)y.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[R]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const F=C.textures;for(let R=0,V=F.length;R<V;R++){const G=n.get(F[R]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(F[R])}n.remove(C)}let P=0;function U(){P=0}function B(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function Y(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function H(C,y){const F=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){const R=C.image;if(R===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(R.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,C,y);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function q(C,y){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){$(F,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function Z(C,y){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){$(F,C,y);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function O(C,y){const F=n.get(C);if(C.version>0&&F.__version!==C.version){et(F,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}const Q={[el]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},at={[ln]:i.NEAREST,[s1]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},_t={[c1]:i.NEVER,[p1]:i.ALWAYS,[l1]:i.LESS,[Nf]:i.LEQUAL,[h1]:i.EQUAL,[f1]:i.GEQUAL,[u1]:i.GREATER,[d1]:i.NOTEQUAL};function kt(C,y){if(y.type===qn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===An||y.magFilter===ka||y.magFilter===go||y.magFilter===$i||y.minFilter===An||y.minFilter===ka||y.minFilter===go||y.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,at[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,at[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==go&&y.minFilter!==$i||y.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ut(C,y){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",T));const R=y.source;let V=u.get(R);V===void 0&&(V={},u.set(R,V));const G=Y(y);if(G!==C.__cacheKey){V[G]===void 0&&(V[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),V[G].usedTimes++;const Mt=V[C.__cacheKey];Mt!==void 0&&(V[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(y)),C.__cacheKey=G,C.__webglTexture=V[G].texture}return F}function se(C,y,F){return Math.floor(Math.floor(C/F)/y)}function Gt(C,y,F,R){const G=C.updateRanges;if(G.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,R,y.data);else{G.sort((st,ft)=>st.start-ft.start);let Mt=0;for(let st=1;st<G.length;st++){const ft=G[Mt],Dt=G[st],yt=ft.start+ft.count,mt=se(Dt.start,y.width,4),qt=se(ft.start,y.width,4);Dt.start<=yt+1&&mt===qt&&se(Dt.start+Dt.count-1,y.width,4)===mt?ft.count=Math.max(ft.count,Dt.start+Dt.count-ft.start):(++Mt,G[Mt]=Dt)}G.length=Mt+1;const ht=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let st=0,ft=G.length;st<ft;st++){const Dt=G[st],yt=Math.floor(Dt.start/4),mt=Math.ceil(Dt.count/4),qt=yt%y.width,k=Math.floor(yt/y.width),ct=mt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,qt,k,ct,pt,F,R,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ht),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function $(C,y,F){let R=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(R=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(R=i.TEXTURE_3D);const V=Ut(C,y),G=y.source;e.bindTexture(R,C.__webglTexture,i.TEXTURE0+F);const Mt=n.get(G);if(G.version!==Mt.__version||V===!0){e.activeTexture(i.TEXTURE0+F);const ht=le.getPrimaries(le.workingColorSpace),St=y.colorSpace===Si?null:le.getPrimaries(y.colorSpace),Et=y.colorSpace===Si||ht===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let st=x(y.image,!1,s.maxTextureSize);st=Wt(y,st);const ft=r.convert(y.format,y.colorSpace),Dt=r.convert(y.type);let yt=v(y.internalFormat,ft,Dt,y.colorSpace,y.isVideoTexture);kt(R,y);let mt;const qt=y.mipmaps,k=y.isVideoTexture!==!0,ct=Mt.__version===void 0||V===!0,pt=G.dataReady,Tt=E(y,st);if(y.isDepthTexture)yt=_(y.format===Yr,y.type),ct&&(k?e.texStorage2D(i.TEXTURE_2D,1,yt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,yt,st.width,st.height,0,ft,Dt,null));else if(y.isDataTexture)if(qt.length>0){k&&ct&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,qt[0].width,qt[0].height);for(let rt=0,tt=qt.length;rt<tt;rt++)mt=qt[rt],k?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,ft,Dt,mt.data):e.texImage2D(i.TEXTURE_2D,rt,yt,mt.width,mt.height,0,ft,Dt,mt.data);y.generateMipmaps=!1}else k?(ct&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,st.width,st.height),pt&&Gt(y,st,ft,Dt)):e.texImage2D(i.TEXTURE_2D,0,yt,st.width,st.height,0,ft,Dt,st.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){k&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,yt,qt[0].width,qt[0].height,st.depth);for(let rt=0,tt=qt.length;rt<tt;rt++)if(mt=qt[rt],y.format!==Dn)if(ft!==null)if(k){if(pt)if(y.layerUpdates.size>0){const Ct=fd(mt.width,mt.height,y.format,y.type);for(const Yt of y.layerUpdates){const Me=mt.data.subarray(Yt*Ct/mt.data.BYTES_PER_ELEMENT,(Yt+1)*Ct/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Yt,mt.width,mt.height,1,ft,Me)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,st.depth,ft,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,yt,mt.width,mt.height,st.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,st.depth,ft,Dt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,yt,mt.width,mt.height,st.depth,0,ft,Dt,mt.data)}else{k&&ct&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,qt[0].width,qt[0].height);for(let rt=0,tt=qt.length;rt<tt;rt++)mt=qt[rt],y.format!==Dn?ft!==null?k?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,ft,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,yt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,ft,Dt,mt.data):e.texImage2D(i.TEXTURE_2D,rt,yt,mt.width,mt.height,0,ft,Dt,mt.data)}else if(y.isDataArrayTexture)if(k){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,yt,st.width,st.height,st.depth),pt)if(y.layerUpdates.size>0){const rt=fd(st.width,st.height,y.format,y.type);for(const tt of y.layerUpdates){const Ct=st.data.subarray(tt*rt/st.data.BYTES_PER_ELEMENT,(tt+1)*rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,ft,Dt,Ct)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,Dt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,st.width,st.height,st.depth,0,ft,Dt,st.data);else if(y.isData3DTexture)k?(ct&&e.texStorage3D(i.TEXTURE_3D,Tt,yt,st.width,st.height,st.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,Dt,st.data)):e.texImage3D(i.TEXTURE_3D,0,yt,st.width,st.height,st.depth,0,ft,Dt,st.data);else if(y.isFramebufferTexture){if(ct)if(k)e.texStorage2D(i.TEXTURE_2D,Tt,yt,st.width,st.height);else{let rt=st.width,tt=st.height;for(let Ct=0;Ct<Tt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,yt,rt,tt,0,ft,Dt,null),rt>>=1,tt>>=1}}else if(qt.length>0){if(k&&ct){const rt=Ht(qt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,yt,rt.width,rt.height)}for(let rt=0,tt=qt.length;rt<tt;rt++)mt=qt[rt],k?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ft,Dt,mt):e.texImage2D(i.TEXTURE_2D,rt,yt,ft,Dt,mt);y.generateMipmaps=!1}else if(k){if(ct){const rt=Ht(st);e.texStorage2D(i.TEXTURE_2D,Tt,yt,rt.width,rt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Dt,st)}else e.texImage2D(i.TEXTURE_2D,0,yt,ft,Dt,st);m(y)&&p(R),Mt.__version=G.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function et(C,y,F){if(y.image.length!==6)return;const R=Ut(C,y),V=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F);const G=n.get(V);if(V.version!==G.__version||R===!0){e.activeTexture(i.TEXTURE0+F);const Mt=le.getPrimaries(le.workingColorSpace),ht=y.colorSpace===Si?null:le.getPrimaries(y.colorSpace),St=y.colorSpace===Si||Mt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Et=y.isCompressedTexture||y.image[0].isCompressedTexture,st=y.image[0]&&y.image[0].isDataTexture,ft=[];for(let tt=0;tt<6;tt++)!Et&&!st?ft[tt]=x(y.image[tt],!0,s.maxCubemapSize):ft[tt]=st?y.image[tt].image:y.image[tt],ft[tt]=Wt(y,ft[tt]);const Dt=ft[0],yt=r.convert(y.format,y.colorSpace),mt=r.convert(y.type),qt=v(y.internalFormat,yt,mt,y.colorSpace),k=y.isVideoTexture!==!0,ct=G.__version===void 0||R===!0,pt=V.dataReady;let Tt=E(y,Dt);kt(i.TEXTURE_CUBE_MAP,y);let rt;if(Et){k&&ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,qt,Dt.width,Dt.height);for(let tt=0;tt<6;tt++){rt=ft[tt].mipmaps;for(let Ct=0;Ct<rt.length;Ct++){const Yt=rt[Ct];y.format!==Dn?yt!==null?k?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,Yt.width,Yt.height,yt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,qt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,0,0,Yt.width,Yt.height,yt,mt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct,qt,Yt.width,Yt.height,0,yt,mt,Yt.data)}}}else{if(rt=y.mipmaps,k&&ct){rt.length>0&&Tt++;const tt=Ht(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,qt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ft[tt].width,ft[tt].height,yt,mt,ft[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,qt,ft[tt].width,ft[tt].height,0,yt,mt,ft[tt].data);for(let Ct=0;Ct<rt.length;Ct++){const Me=rt[Ct].image[tt].image;k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,Me.width,Me.height,yt,mt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,qt,Me.width,Me.height,0,yt,mt,Me.data)}}else{k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt,mt,ft[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,qt,yt,mt,ft[tt]);for(let Ct=0;Ct<rt.length;Ct++){const Yt=rt[Ct];k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,0,0,yt,mt,Yt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ct+1,qt,yt,mt,Yt.image[tt])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),G.__version=V.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function xt(C,y,F,R,V,G){const Mt=r.convert(F.format,F.colorSpace),ht=r.convert(F.type),St=v(F.internalFormat,Mt,ht,F.colorSpace),Et=n.get(y),st=n.get(F);if(st.__renderTarget=y,!Et.__hasExternalTextures){const ft=Math.max(1,y.width>>G),Dt=Math.max(1,y.height>>G);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,G,St,ft,Dt,y.depth,0,Mt,ht,null):e.texImage2D(V,G,St,ft,Dt,0,Mt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),it(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,R,V,st.__webglTexture,0,ut(y)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,R,V,st.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const R=y.depthTexture,V=R&&R.isDepthTexture?R.type:null,G=_(y.stencilBuffer,V),Mt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=ut(y);it(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,G,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,G,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,G,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,C)}else{const R=y.textures;for(let V=0;V<R.length;V++){const G=R[V],Mt=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),St=v(G.internalFormat,Mt,ht,G.colorSpace),Et=ut(y);F&&it(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,St,y.width,y.height):it(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,St,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,St,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const R=n.get(y.depthTexture);R.__renderTarget=y,(!R.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);const V=R.__webglTexture,G=ut(y);if(y.depthTexture.format===qr)it(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(y.depthTexture.format===Yr)it(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Kt(C){const y=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const R=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),R){const V=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,R.removeEventListener("dispose",V)};R.addEventListener("dispose",V),y.__depthDisposeCallback=V}y.__boundDepthTexture=R}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const R=C.texture.mipmaps;R&&R.length>0?wt(y.__webglFramebuffer[0],C):wt(y.__webglFramebuffer,C)}else if(F){y.__webglDepthbuffer=[];for(let R=0;R<6;R++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[R]),y.__webglDepthbuffer[R]===void 0)y.__webglDepthbuffer[R]=i.createRenderbuffer(),Lt(y.__webglDepthbuffer[R],C,!1);else{const V=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=y.__webglDepthbuffer[R];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,G)}}else{const R=C.texture.mipmaps;if(R&&R.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Lt(y.__webglDepthbuffer,C,!1);else{const V=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,G)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(C,y,F){const R=n.get(C);y!==void 0&&xt(R.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Kt(C)}function L(C){const y=C.texture,F=n.get(C),R=n.get(y);C.addEventListener("dispose",A);const V=C.textures,G=C.isWebGLCubeRenderTarget===!0,Mt=V.length>1;if(Mt||(R.__webglTexture===void 0&&(R.__webglTexture=i.createTexture()),R.__version=y.version,o.memory.textures++),G){F.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[ht]=[];for(let St=0;St<y.mipmaps.length;St++)F.__webglFramebuffer[ht][St]=i.createFramebuffer()}else F.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)F.__webglFramebuffer[ht]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ht=0,St=V.length;ht<St;ht++){const Et=n.get(V[ht]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&it(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ht=0;ht<V.length;ht++){const St=V[ht];F.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ht]);const Et=r.convert(St.format,St.colorSpace),st=r.convert(St.type),ft=v(St.internalFormat,Et,st,St.colorSpace,C.isXRRenderTarget===!0),Dt=ut(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,F.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture),kt(i.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)xt(F.__webglFramebuffer[ht][St],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St);else xt(F.__webglFramebuffer[ht],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ht=0,St=V.length;ht<St;ht++){const Et=V[ht],st=n.get(Et);let ft=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,st.__webglTexture),kt(ft,Et),xt(F.__webglFramebuffer,C,Et,i.COLOR_ATTACHMENT0+ht,ft,0),m(Et)&&p(ft)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,R.__webglTexture),kt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)xt(F.__webglFramebuffer[St],C,y,i.COLOR_ATTACHMENT0,ht,St);else xt(F.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,ht,0);m(y)&&p(ht),e.unbindTexture()}C.depthBuffer&&Kt(C)}function nt(C){const y=C.textures;for(let F=0,R=y.length;F<R;F++){const V=y[F];if(m(V)){const G=M(C),Mt=n.get(V).__webglTexture;e.bindTexture(G,Mt),p(G),e.unbindTexture()}}}const J=[],j=[];function K(C){if(C.samples>0){if(it(C)===!1){const y=C.textures,F=C.width,R=C.height;let V=i.COLOR_BUFFER_BIT;const G=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(C),ht=y.length>1;if(ht)for(let Et=0;Et<y.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const St=C.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Et=0;Et<y.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);const st=n.get(y[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,F,R,0,0,F,R,V,i.NEAREST),c===!0&&(J.length=0,j.length=0,J.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(J.push(G),j.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Et=0;Et<y.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);const st=n.get(y[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ut(C){return Math.min(s.maxSamples,C.samples)}function it(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function dt(C){const y=o.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Wt(C,y){const F=C.colorSpace,R=C.format,V=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==Xs&&F!==Si&&(le.getTransfer(F)===pe?(R!==Dn||V!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=q,this.setTexture3D=Z,this.setTextureCube=O,this.rebindTextures=ie,this.setupRenderTarget=L,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=it}function Ty(i,t){function e(n,s=Si){let r;const o=le.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===If)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pf)return i.BYTE;if(n===Lf)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===oh)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===so)return i.HALF_FLOAT;if(n===kf)return i.ALPHA;if(n===Uf)return i.RGB;if(n===Dn)return i.RGBA;if(n===qr)return i.DEPTH_COMPONENT;if(n===Yr)return i.DEPTH_STENCIL;if(n===ro)return i.RED;if(n===lh)return i.RED_INTEGER;if(n===zf)return i.RG;if(n===hh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===oa)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===cl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===Ml||n===yl||n===bl||n===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ml)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_l)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===El||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===El)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===Cl||n===Rl||n===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cy=`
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

}`;class Ry{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new jf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ke({vertexShader:Ay,fragmentShader:Cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Py extends $s{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Ry,p={},M=e.getContextAttributes();let v=null,_=null;const E=[],T=[],A=new lt;let I=null;const S=new Ln;S.viewport=new Le;const b=new Ln;b.viewport=new Le;const P=[S,b],U=new jx;let B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let et=E[$];return et===void 0&&(et=new ec,E[$]=et),et.getTargetRaySpace()},this.getControllerGrip=function($){let et=E[$];return et===void 0&&(et=new ec,E[$]=et),et.getGripSpace()},this.getHand=function($){let et=E[$];return et===void 0&&(et=new ec,E[$]=et),et.getHandSpace()};function H($){const et=T.indexOf($.inputSource);if(et===-1)return;const xt=E[et];xt!==void 0&&(xt.update($.inputSource,$.frame,l||o),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<E.length;$++){const et=T[$];et!==null&&(T[$]=null,E[$].disconnect(et))}B=null,Y=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(v),f=null,u=null,d=null,s=null,_=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Lt=null,wt=null;M.depth&&(wt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=M.stencil?Yr:qr,Lt=M.stencil?Xr:Ji);const Kt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Qi(u.textureWidth,u.textureHeight,{format:Dn,type:$n,depthTexture:new $f(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Qi(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z($){for(let et=0;et<$.removed.length;et++){const xt=$.removed[et],Lt=T.indexOf(xt);Lt>=0&&(T[Lt]=null,E[Lt].disconnect(xt))}for(let et=0;et<$.added.length;et++){const xt=$.added[et];let Lt=T.indexOf(xt);if(Lt===-1){for(let Kt=0;Kt<E.length;Kt++)if(Kt>=T.length){T.push(xt),Lt=Kt;break}else if(T[Kt]===null){T[Kt]=xt,Lt=Kt;break}if(Lt===-1)break}const wt=E[Lt];wt&&wt.connect(xt)}}const O=new D,Q=new D;function at($,et,xt){O.setFromMatrixPosition(et.matrixWorld),Q.setFromMatrixPosition(xt.matrixWorld);const Lt=O.distanceTo(Q),wt=et.projectionMatrix.elements,Kt=xt.projectionMatrix.elements,ie=wt[14]/(wt[10]-1),L=wt[14]/(wt[10]+1),nt=(wt[9]+1)/wt[5],J=(wt[9]-1)/wt[5],j=(wt[8]-1)/wt[0],K=(Kt[8]+1)/Kt[0],ut=ie*j,it=ie*K,dt=Lt/(-j+K),Wt=dt*-j;if(et.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Wt),$.translateZ(dt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),wt[10]===-1)$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ht=ie+dt,C=L+dt,y=ut-Wt,F=it+(Lt-Wt),R=nt*L/C*Ht,V=J*L/C*Ht;$.projectionMatrix.makePerspective(y,F,R,V,Ht,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function _t($,et){et===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(et.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let et=$.near,xt=$.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),U.near=b.near=S.near=et,U.far=b.far=S.far=xt,(B!==U.near||Y!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,Y=U.far),U.layers.mask=$.layers.mask|6,S.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;const Lt=$.parent,wt=U.cameras;_t(U,Lt);for(let Kt=0;Kt<wt.length;Kt++)_t(wt[Kt],Lt);wt.length===2?at(U,S,b):U.projectionMatrix.copy(S.projectionMatrix),kt($,U,Lt)};function kt($,et,xt){xt===null?$.matrix.copy(et.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(et.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function($){return p[$]};let Ut=null;function se($,et){if(h=et.getViewerPose(l||o),g=et,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Lt=!1;xt.length!==U.cameras.length&&(U.cameras.length=0,Lt=!0);for(let L=0;L<xt.length;L++){const nt=xt[L];let J=null;if(f!==null)J=f.getViewport(nt);else{const K=d.getViewSubImage(u,nt);J=K.viewport,L===0&&(t.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(_))}let j=P[L];j===void 0&&(j=new Ln,j.layers.enable(L),j.viewport=new Le,P[L]=j),j.matrix.fromArray(nt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(nt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(J.x,J.y,J.width,J.height),L===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Lt===!0&&U.cameras.push(j)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const L=d.getDepthInformation(xt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let L=0;L<xt.length;L++){const nt=xt[L].camera;if(nt){let J=p[nt];J||(J=new jf,p[nt]=J);const j=d.getCameraImage(nt);J.sourceTexture=j}}}}for(let xt=0;xt<E.length;xt++){const Lt=T[xt],wt=E[xt];Lt!==null&&wt!==void 0&&wt.update(Lt,et,l||o)}Ut&&Ut($,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Gt=new cp;Gt.setAnimationLoop(se),this.setAnimationLoop=function($){Ut=$},this.dispose=function(){}}}const Oi=new Un,Ly=new ge;function Iy(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,Oi.copy(_),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(Oi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dy(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const E=v.program;n.updateUBOMapping(M,E);const T=t.render.frame;r[M.id]!==T&&(u(M),r[M.id]=T)}function h(M){const v=d();M.__bindingPointIndex=v;const _=i.createBuffer(),E=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=s[M.id],_=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,A=_.length;T<A;T++){const I=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,b=I.length;S<b;S++){const P=I[S];if(f(P,T,S,E)===!0){const U=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let H=0;H<B.length;H++){const q=B[H],Z=x(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,U+Y,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,Y),Y+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,E){const T=M.value,A=v+"_"+_;if(E[A]===void 0)return typeof T=="number"||typeof T=="boolean"?E[A]=T:E[A]=T.clone(),!0;{const I=E[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return E[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(M){const v=M.uniforms;let _=0;const E=16;for(let A=0,I=v.length;A<I;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,P=S.length;b<P;b++){const U=S[b],B=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,H=B.length;Y<H;Y++){const q=B[Y],Z=x(q),O=_%E,Q=O%Z.boundary,at=O+Q;_+=Q,at!==0&&E-at<Z.storage&&(_+=E-at),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=Z.storage}}}const T=_%E;return T>0&&(_+=E-T),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class ky{constructor(t={}){const{canvas:e=L1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let E=!1;this._outputColorSpace=nn;let T=0,A=0,I=null,S=-1,b=null;const P=new Le,U=new Le;let B=null;const Y=new It(0);let H=0,q=e.width,Z=e.height,O=1,Q=null,at=null;const _t=new Le(0,0,q,Z),kt=new Le(0,0,q,Z);let Ut=!1;const se=new _h;let Gt=!1,$=!1;const et=new ge,xt=new D,Lt=new Le,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function ie(){return I===null?O:1}let L=n;function nt(w,z){return e.getContext(w,z)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sh}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),L===null){const z="webgl2";if(L=nt(z,w),L===null)throw nt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let J,j,K,ut,it,dt,Wt,Ht,C,y,F,R,V,G,Mt,ht,St,Et,st,ft,Dt,yt,mt,qt;function k(){J=new WM(L),J.init(),yt=new Ty(L,J),j=new NM(L,J,t,yt),K=new wy(L,J),j.reversedDepthBuffer&&u&&K.buffers.depth.setReversed(!0),ut=new YM(L),it=new uy,dt=new Ey(L,J,K,it,j,yt,ut),Wt=new OM(_),Ht=new GM(_),C=new Qx(L),mt=new UM(L,C),y=new XM(L,C,ut,mt),F=new $M(L,y,C,ut),st=new ZM(L,j,dt),ht=new FM(it),R=new hy(_,Wt,Ht,J,j,mt,ht),V=new Iy(_,it),G=new fy,Mt=new _y(J),Et=new kM(_,Wt,Ht,K,F,f,c),St=new by(_,F,j),qt=new Dy(L,ut,j,K),ft=new zM(L,J,ut),Dt=new qM(L,J,ut),ut.programs=R.programs,_.capabilities=j,_.extensions=J,_.properties=it,_.renderLists=G,_.shadowMap=St,_.state=K,_.info=ut}k();const ct=new Py(_,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=J.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=J.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(w){w!==void 0&&(O=w,this.setSize(q,Z,!1))},this.getSize=function(w){return w.set(q,Z)},this.setSize=function(w,z,W=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,Z=z,e.width=Math.floor(w*O),e.height=Math.floor(z*O),W===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(q*O,Z*O).floor()},this.setDrawingBufferSize=function(w,z,W){q=w,Z=z,O=W,e.width=Math.floor(w*W),e.height=Math.floor(z*W),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,z,W,X){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,z,W,X),K.viewport(P.copy(_t).multiplyScalar(O).round())},this.getScissor=function(w){return w.copy(kt)},this.setScissor=function(w,z,W,X){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,z,W,X),K.scissor(U.copy(kt).multiplyScalar(O).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(w){K.setScissorTest(Ut=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){at=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,W=!0){let X=0;if(w){let N=!1;if(I!==null){const ot=I.texture.format;N=ot===uh||ot===hh||ot===lh}if(N){const ot=I.texture.type,vt=ot===$n||ot===Ji||ot===Wr||ot===Xr||ot===ah||ot===ch,At=Et.getClearColor(),bt=Et.getClearAlpha(),Ot=At.r,Vt=At.g,zt=At.b;vt?(g[0]=Ot,g[1]=Vt,g[2]=zt,g[3]=bt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ot,x[1]=Vt,x[2]=zt,x[3]=bt,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}z&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Et.dispose(),G.dispose(),Mt.dispose(),it.dispose(),Wt.dispose(),Ht.dispose(),F.dispose(),mt.dispose(),qt.dispose(),R.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",zn),ct.removeEventListener("sessionend",Ch),Ii.stop()};function pt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=ut.autoReset,z=St.enabled,W=St.autoUpdate,X=St.needsUpdate,N=St.type;k(),ut.autoReset=w,St.enabled=z,St.autoUpdate=W,St.needsUpdate=X,St.type=N}function rt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){const z=w.target;z.removeEventListener("dispose",tt),Ct(z)}function Ct(w){Yt(w),it.remove(w)}function Yt(w){const z=it.get(w).programs;z!==void 0&&(z.forEach(function(W){R.releaseProgram(W)}),w.isShaderMaterial&&R.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,W,X,N,ot){z===null&&(z=wt);const vt=N.isMesh&&N.matrixWorld.determinant()<0,At=Dp(w,z,W,X,N);K.setMaterial(X,vt);let bt=W.index,Ot=1;if(X.wireframe===!0){if(bt=y.getWireframeAttribute(W),bt===void 0)return;Ot=2}const Vt=W.drawRange,zt=W.attributes.position;let te=Vt.start*Ot,fe=(Vt.start+Vt.count)*Ot;ot!==null&&(te=Math.max(te,ot.start*Ot),fe=Math.min(fe,(ot.start+ot.count)*Ot)),bt!==null?(te=Math.max(te,0),fe=Math.min(fe,bt.count)):zt!=null&&(te=Math.max(te,0),fe=Math.min(fe,zt.count));const Pe=fe-te;if(Pe<0||Pe===1/0)return;mt.setup(N,X,At,W,bt);let be,xe=ft;if(bt!==null&&(be=C.get(bt),xe=Dt,xe.setIndex(be)),N.isMesh)X.wireframe===!0?(K.setLineWidth(X.wireframeLinewidth*ie()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(N.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),K.setLineWidth(Ft*ie()),N.isLineSegments?xe.setMode(L.LINES):N.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else N.isPoints?xe.setMode(L.POINTS):N.isSprite&&xe.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)$r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))xe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ft=N._multiDrawStarts,Te=N._multiDrawCounts,ae=N._multiDrawCount,un=bt?C.get(bt).bytesPerElement:1,ss=it.get(X).currentProgram.getUniforms();for(let dn=0;dn<ae;dn++)ss.setValue(L,"_gl_DrawID",dn),xe.render(Ft[dn]/un,Te[dn])}else if(N.isInstancedMesh)xe.renderInstances(te,Pe,N.count);else if(W.isInstancedBufferGeometry){const Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Ft);xe.renderInstances(te,Pe,Te)}else xe.render(te,Pe)};function Me(w,z,W){w.transparent===!0&&w.side===$e&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,lo(w,z,W),w.side=Pi,w.needsUpdate=!0,lo(w,z,W),w.side=$e):lo(w,z,W)}this.compile=function(w,z,W=null){W===null&&(W=w),p=Mt.get(W),p.init(z),v.push(p),W.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==W&&w.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const X=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ot=N.material;if(ot)if(Array.isArray(ot))for(let vt=0;vt<ot.length;vt++){const At=ot[vt];Me(At,W,N),X.add(At)}else Me(ot,W,N),X.add(ot)}),p=v.pop(),X},this.compileAsync=function(w,z,W=null){const X=this.compile(w,z,W);return new Promise(N=>{function ot(){if(X.forEach(function(vt){it.get(vt).currentProgram.isReady()&&X.delete(vt)}),X.size===0){N(w);return}setTimeout(ot,10)}J.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let he=null;function Kn(w){he&&he(w)}function zn(){Ii.stop()}function Ch(){Ii.start()}const Ii=new cp;Ii.setAnimationLoop(Kn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(w){he=w,ct.setAnimationLoop(w),w===null?Ii.stop():Ii.start()},ct.addEventListener("sessionstart",zn),ct.addEventListener("sessionend",Ch),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(z),z=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,z,I),p=Mt.get(w,v.length),p.init(z),v.push(p),et.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),se.setFromProjectionMatrix(et,Yn,z.reversedDepth),$=this.localClippingEnabled,Gt=ht.init(this.clippingPlanes,$),m=G.get(w,M.length),m.init(),M.push(m),ct.enabled===!0&&ct.isPresenting===!0){const ot=_.xr.getDepthSensingMesh();ot!==null&&Ca(ot,z,-1/0,_.sortObjects)}Ca(w,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,at),Kt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Kt&&Et.addToRenderList(m,w),this.info.render.frame++,Gt===!0&&ht.beginShadows();const W=p.state.shadowsArray;St.render(W,w,z),Gt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,N=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ot=z.cameras;if(N.length>0)for(let vt=0,At=ot.length;vt<At;vt++){const bt=ot[vt];Ph(X,N,w,bt)}Kt&&Et.render(w);for(let vt=0,At=ot.length;vt<At;vt++){const bt=ot[vt];Rh(m,w,bt,bt.viewport)}}else N.length>0&&Ph(X,N,w,z),Kt&&Et.render(w),Rh(m,w,z);I!==null&&A===0&&(dt.updateMultisampleRenderTarget(I),dt.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(_,w,z),mt.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Gt===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ca(w,z,W,X){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||se.intersectsSprite(w)){X&&Lt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(et);const vt=F.update(w),At=w.material;At.visible&&m.push(w,vt,At,W,Lt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||se.intersectsObject(w))){const vt=F.update(w),At=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Lt.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Lt.copy(vt.boundingSphere.center)),Lt.applyMatrix4(w.matrixWorld).applyMatrix4(et)),Array.isArray(At)){const bt=vt.groups;for(let Ot=0,Vt=bt.length;Ot<Vt;Ot++){const zt=bt[Ot],te=At[zt.materialIndex];te&&te.visible&&m.push(w,vt,te,W,Lt.z,zt)}}else At.visible&&m.push(w,vt,At,W,Lt.z,null)}}const ot=w.children;for(let vt=0,At=ot.length;vt<At;vt++)Ca(ot[vt],z,W,X)}function Rh(w,z,W,X){const N=w.opaque,ot=w.transmissive,vt=w.transparent;p.setupLightsView(W),Gt===!0&&ht.setGlobalState(_.clippingPlanes,W),X&&K.viewport(P.copy(X)),N.length>0&&co(N,z,W),ot.length>0&&co(ot,z,W),vt.length>0&&co(vt,z,W),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Ph(w,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Qi(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?so:$n,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const ot=p.state.transmissionRenderTarget[X.id],vt=X.viewport||P;ot.setSize(vt.z*_.transmissionResolutionScale,vt.w*_.transmissionResolutionScale);const At=_.getRenderTarget(),bt=_.getActiveCubeFace(),Ot=_.getActiveMipmapLevel();_.setRenderTarget(ot),_.getClearColor(Y),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Kt&&Et.render(W);const Vt=_.toneMapping;_.toneMapping=Ri;const zt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Gt===!0&&ht.setGlobalState(_.clippingPlanes,X),co(w,W,X),dt.updateMultisampleRenderTarget(ot),dt.updateRenderTargetMipmap(ot),J.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let fe=0,Pe=z.length;fe<Pe;fe++){const be=z[fe],xe=be.object,Ft=be.geometry,Te=be.material,ae=be.group;if(Te.side===$e&&xe.layers.test(X.layers)){const un=Te.side;Te.side=cn,Te.needsUpdate=!0,Lh(xe,W,X,Ft,Te,ae),Te.side=un,Te.needsUpdate=!0,te=!0}}te===!0&&(dt.updateMultisampleRenderTarget(ot),dt.updateRenderTargetMipmap(ot))}_.setRenderTarget(At,bt,Ot),_.setClearColor(Y,H),zt!==void 0&&(X.viewport=zt),_.toneMapping=Vt}function co(w,z,W){const X=z.isScene===!0?z.overrideMaterial:null;for(let N=0,ot=w.length;N<ot;N++){const vt=w[N],At=vt.object,bt=vt.geometry,Ot=vt.group;let Vt=vt.material;Vt.allowOverride===!0&&X!==null&&(Vt=X),At.layers.test(W.layers)&&Lh(At,z,W,bt,Vt,Ot)}}function Lh(w,z,W,X,N,ot){w.onBeforeRender(_,z,W,X,N,ot),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(_,z,W,X,w,ot),N.transparent===!0&&N.side===$e&&N.forceSinglePass===!1?(N.side=cn,N.needsUpdate=!0,_.renderBufferDirect(W,z,X,N,w,ot),N.side=Pi,N.needsUpdate=!0,_.renderBufferDirect(W,z,X,N,w,ot),N.side=$e):_.renderBufferDirect(W,z,X,N,w,ot),w.onAfterRender(_,z,W,X,N,ot)}function lo(w,z,W){z.isScene!==!0&&(z=wt);const X=it.get(w),N=p.state.lights,ot=p.state.shadowsArray,vt=N.state.version,At=R.getParameters(w,N.state,ot,z,W),bt=R.getProgramCacheKey(At);let Ot=X.programs;X.environment=w.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(w.isMeshStandardMaterial?Ht:Wt).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ot===void 0&&(w.addEventListener("dispose",tt),Ot=new Map,X.programs=Ot);let Vt=Ot.get(bt);if(Vt!==void 0){if(X.currentProgram===Vt&&X.lightsStateVersion===vt)return Dh(w,At),Vt}else At.uniforms=R.getUniforms(w),w.onBeforeCompile(At,_),Vt=R.acquireProgram(At,bt),Ot.set(bt,Vt),X.uniforms=At.uniforms;const zt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(zt.clippingPlanes=ht.uniform),Dh(w,At),X.needsLights=Up(w),X.lightsStateVersion=vt,X.needsLights&&(zt.ambientLightColor.value=N.state.ambient,zt.lightProbe.value=N.state.probe,zt.directionalLights.value=N.state.directional,zt.directionalLightShadows.value=N.state.directionalShadow,zt.spotLights.value=N.state.spot,zt.spotLightShadows.value=N.state.spotShadow,zt.rectAreaLights.value=N.state.rectArea,zt.ltc_1.value=N.state.rectAreaLTC1,zt.ltc_2.value=N.state.rectAreaLTC2,zt.pointLights.value=N.state.point,zt.pointLightShadows.value=N.state.pointShadow,zt.hemisphereLights.value=N.state.hemi,zt.directionalShadowMap.value=N.state.directionalShadowMap,zt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,zt.spotShadowMap.value=N.state.spotShadowMap,zt.spotLightMatrix.value=N.state.spotLightMatrix,zt.spotLightMap.value=N.state.spotLightMap,zt.pointShadowMap.value=N.state.pointShadowMap,zt.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=Vt,X.uniformsList=null,Vt}function Ih(w){if(w.uniformsList===null){const z=w.currentProgram.getUniforms();w.uniformsList=ca.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Dh(w,z){const W=it.get(w);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Dp(w,z,W,X,N){z.isScene!==!0&&(z=wt),dt.resetTextureUnits();const ot=z.fog,vt=X.isMeshStandardMaterial?z.environment:null,At=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Xs,bt=(X.isMeshStandardMaterial?Ht:Wt).get(X.envMap||vt),Ot=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Vt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color;let Pe=Ri;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Pe=_.toneMapping);const be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xe=be!==void 0?be.length:0,Ft=it.get(X),Te=p.state.lights;if(Gt===!0&&($===!0||w!==b)){const Je=w===b&&X.id===S;ht.setState(X,w,Je)}let ae=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Te.state.version||Ft.outputColorSpace!==At||N.isBatchedMesh&&Ft.batching===!1||!N.isBatchedMesh&&Ft.batching===!0||N.isBatchedMesh&&Ft.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ft.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ft.instancing===!1||!N.isInstancedMesh&&Ft.instancing===!0||N.isSkinnedMesh&&Ft.skinning===!1||!N.isSkinnedMesh&&Ft.skinning===!0||N.isInstancedMesh&&Ft.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ft.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ft.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ft.instancingMorph===!1&&N.morphTexture!==null||Ft.envMap!==bt||X.fog===!0&&Ft.fog!==ot||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ht.numPlanes||Ft.numIntersection!==ht.numIntersection)||Ft.vertexAlphas!==Ot||Ft.vertexTangents!==Vt||Ft.morphTargets!==zt||Ft.morphNormals!==te||Ft.morphColors!==fe||Ft.toneMapping!==Pe||Ft.morphTargetsCount!==xe)&&(ae=!0):(ae=!0,Ft.__version=X.version);let un=Ft.currentProgram;ae===!0&&(un=lo(X,z,N));let ss=!1,dn=!1,tr=!1;const Ae=un.getUniforms(),yn=Ft.uniforms;if(K.useProgram(un.program)&&(ss=!0,dn=!0,tr=!0),X.id!==S&&(S=X.id,dn=!0),ss||b!==w){K.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ae.setValue(L,"projectionMatrix",w.projectionMatrix),Ae.setValue(L,"viewMatrix",w.matrixWorldInverse);const on=Ae.map.cameraPosition;on!==void 0&&on.setValue(L,xt.setFromMatrixPosition(w.matrixWorld)),j.logarithmicDepthBuffer&&Ae.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ae.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,dn=!0,tr=!0)}if(N.isSkinnedMesh){Ae.setOptional(L,N,"bindMatrix"),Ae.setOptional(L,N,"bindMatrixInverse");const Je=N.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ae.setValue(L,"boneTexture",Je.boneTexture,dt))}N.isBatchedMesh&&(Ae.setOptional(L,N,"batchingTexture"),Ae.setValue(L,"batchingTexture",N._matricesTexture,dt),Ae.setOptional(L,N,"batchingIdTexture"),Ae.setValue(L,"batchingIdTexture",N._indirectTexture,dt),Ae.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&Ae.setValue(L,"batchingColorTexture",N._colorsTexture,dt));const bn=W.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&st.update(N,W,un),(dn||Ft.receiveShadow!==N.receiveShadow)&&(Ft.receiveShadow=N.receiveShadow,Ae.setValue(L,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(yn.envMap.value=bt,yn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(yn.envMapIntensity.value=z.environmentIntensity),dn&&(Ae.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&kp(yn,tr),ot&&X.fog===!0&&V.refreshFogUniforms(yn,ot),V.refreshMaterialUniforms(yn,X,O,Z,p.state.transmissionRenderTarget[w.id]),ca.upload(L,Ih(Ft),yn,dt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ca.upload(L,Ih(Ft),yn,dt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ae.setValue(L,"center",N.center),Ae.setValue(L,"modelViewMatrix",N.modelViewMatrix),Ae.setValue(L,"normalMatrix",N.normalMatrix),Ae.setValue(L,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Je=X.uniformsGroups;for(let on=0,Ra=Je.length;on<Ra;on++){const Di=Je[on];qt.update(Di,un),qt.bind(Di,un)}}return un}function kp(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Up(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,z,W){const X=it.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),it.get(w.texture).__webglTexture=z,it.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){const W=it.get(w);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};const zp=L.createFramebuffer();this.setRenderTarget=function(w,z=0,W=0){I=w,T=z,A=W;let X=!0,N=null,ot=!1,vt=!1;if(w){const bt=it.get(w);if(bt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)dt.setupRenderTarget(w);else if(bt.__hasExternalTextures)dt.rebindTextures(w,it.get(w.texture).__webglTexture,it.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const zt=w.depthTexture;if(bt.__boundDepthTexture!==zt){if(zt!==null&&it.has(zt)&&(w.width!==zt.image.width||w.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(w)}}const Ot=w.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(vt=!0);const Vt=it.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[z])?N=Vt[z][W]:N=Vt[z],ot=!0):w.samples>0&&dt.useMultisampledRTT(w)===!1?N=it.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?N=Vt[W]:N=Vt,P.copy(w.viewport),U.copy(w.scissor),B=w.scissorTest}else P.copy(_t).multiplyScalar(O).floor(),U.copy(kt).multiplyScalar(O).floor(),B=Ut;if(W!==0&&(N=zp),K.bindFramebuffer(L.FRAMEBUFFER,N)&&X&&K.drawBuffers(w,N),K.viewport(P),K.scissor(U),K.setScissorTest(B),ot){const bt=it.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,W)}else if(vt){const bt=z;for(let Ot=0;Ot<w.textures.length;Ot++){const Vt=it.get(w.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,Vt.__webglTexture,W,bt)}}else if(w!==null&&W!==0){const bt=it.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bt.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(w,z,W,X,N,ot,vt,At=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt){K.bindFramebuffer(L.FRAMEBUFFER,bt);try{const Ot=w.textures[At],Vt=Ot.format,zt=Ot.type;if(!j.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-X&&W>=0&&W<=w.height-N&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(z,W,X,N,yt.convert(Vt),yt.convert(zt),ot))}finally{const Ot=I!==null?it.get(I).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(w,z,W,X,N,ot,vt,At=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt)if(z>=0&&z<=w.width-X&&W>=0&&W<=w.height-N){K.bindFramebuffer(L.FRAMEBUFFER,bt);const Ot=w.textures[At],Vt=Ot.format,zt=Ot.type;if(!j.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,te),L.bufferData(L.PIXEL_PACK_BUFFER,ot.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(z,W,X,N,yt.convert(Vt),yt.convert(zt),0);const fe=I!==null?it.get(I).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,fe);const Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await I1(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ot),L.deleteBuffer(te),L.deleteSync(Pe),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,W=0){const X=Math.pow(2,-W),N=Math.floor(w.image.width*X),ot=Math.floor(w.image.height*X),vt=z!==null?z.x:0,At=z!==null?z.y:0;dt.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,vt,At,N,ot),K.unbindTexture()};const Np=L.createFramebuffer(),Fp=L.createFramebuffer();this.copyTextureToTexture=function(w,z,W=null,X=null,N=0,ot=null){ot===null&&(N!==0?($r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=N,N=0):ot=0);let vt,At,bt,Ot,Vt,zt,te,fe,Pe;const be=w.isCompressedTexture?w.mipmaps[ot]:w.image;if(W!==null)vt=W.max.x-W.min.x,At=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,Vt=W.min.y,zt=W.isBox3?W.min.z:0;else{const bn=Math.pow(2,-N);vt=Math.floor(be.width*bn),At=Math.floor(be.height*bn),w.isDataArrayTexture?bt=be.depth:w.isData3DTexture?bt=Math.floor(be.depth*bn):bt=1,Ot=0,Vt=0,zt=0}X!==null?(te=X.x,fe=X.y,Pe=X.z):(te=0,fe=0,Pe=0);const xe=yt.convert(z.format),Ft=yt.convert(z.type);let Te;z.isData3DTexture?(dt.setTexture3D(z,0),Te=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(dt.setTexture2DArray(z,0),Te=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(z,0),Te=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);const ae=L.getParameter(L.UNPACK_ROW_LENGTH),un=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ss=L.getParameter(L.UNPACK_SKIP_PIXELS),dn=L.getParameter(L.UNPACK_SKIP_ROWS),tr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,be.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zt);const Ae=w.isDataArrayTexture||w.isData3DTexture,yn=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){const bn=it.get(w),Je=it.get(z),on=it.get(bn.__renderTarget),Ra=it.get(Je.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,on.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ra.__webglFramebuffer);for(let Di=0;Di<bt;Di++)Ae&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,it.get(w).__webglTexture,N,zt+Di),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,it.get(z).__webglTexture,ot,Pe+Di)),L.blitFramebuffer(Ot,Vt,vt,At,te,fe,vt,At,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(N!==0||w.isRenderTargetTexture||it.has(w)){const bn=it.get(w),Je=it.get(z);K.bindFramebuffer(L.READ_FRAMEBUFFER,Np),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Fp);for(let on=0;on<bt;on++)Ae?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bn.__webglTexture,N,zt+on):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bn.__webglTexture,N),yn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Je.__webglTexture,ot,Pe+on):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Je.__webglTexture,ot),N!==0?L.blitFramebuffer(Ot,Vt,vt,At,te,fe,vt,At,L.COLOR_BUFFER_BIT,L.NEAREST):yn?L.copyTexSubImage3D(Te,ot,te,fe,Pe+on,Ot,Vt,vt,At):L.copyTexSubImage2D(Te,ot,te,fe,Ot,Vt,vt,At);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else yn?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(Te,ot,te,fe,Pe,vt,At,bt,xe,Ft,be.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Te,ot,te,fe,Pe,vt,At,bt,xe,be.data):L.texSubImage3D(Te,ot,te,fe,Pe,vt,At,bt,xe,Ft,be):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,te,fe,vt,At,xe,Ft,be.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,te,fe,be.width,be.height,xe,be.data):L.texSubImage2D(L.TEXTURE_2D,ot,te,fe,vt,At,xe,Ft,be);L.pixelStorei(L.UNPACK_ROW_LENGTH,ae),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,un),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ss),L.pixelStorei(L.UNPACK_SKIP_ROWS,dn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,tr),ot===0&&z.generateMipmaps&&L.generateMipmap(Te),K.unbindTexture()},this.initRenderTarget=function(w){it.get(w).__webglFramebuffer===void 0&&dt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?dt.setTextureCube(w,0):w.isData3DTexture?dt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?dt.setTexture2DArray(w,0):dt.setTexture2D(w,0),K.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,K.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}function Uy(){const i=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[0,4,1,3,2,5,0,3,5,0,5,4,4,5,2,4,2,1,0,1,2,0,2,3],e=new Ee;return e.setAttribute("position",new ee(t.flatMap(n=>i[n]),3)),e.computeVertexNormals(),e}function zy(){const i=[[-.36,-.5],[-.5,-.23],[-.35,.21],[0,.5],[.35,.21],[.5,-.23],[.36,-.5]],t=[{y:-.5,xScale:.88,zScale:.9,sweep:0},{y:-.18,xScale:1,zScale:1,sweep:0},{y:.5,xScale:.79,zScale:.84,sweep:-.06}],e=t.flatMap(({y:a,xScale:c,zScale:l,sweep:h})=>i.map(([d,u])=>[d*c,a,u*l+h])),n=i.length,s=[];for(let a=0;a<t.length-1;a++)for(let c=0;c<n;c++){const l=a*n,h=(c+1)%n;s.push(l+c,l+h,l+n+h),s.push(l+c,l+n+h,l+n+c)}const r=(t.length-1)*n;for(let a=1;a<n-1;a++)s.push(0,a+1,a),s.push(r,r+a,r+a+1);const o=new Ee;return o.setAttribute("position",new ee(s.flatMap(a=>e[a]),3)),o.computeVertexNormals(),o}const Ny={box:new di(1,1,1),ball:new ns(.5,10,6),rock:new to(.63,0),bevel:new jr(.42,.5,1,8,1,!1,Math.PI/8),tube:new jr(.5,.5,1,12),ridge:Uy(),armor:zy()},Fy=new Zs({vertexColors:!0,flatShading:!0}),Fd=new Map,Pt=2243392,jt=16181967,xn=1532577,Se=5035514,Rt=16038995,He=11093304,Ei=12807505;function Od(i){let t=Fd.get(i);return t||(t=new It(i),Fd.set(i,t)),t}function re(i,t){const e=n=>Math.min(255,Math.round((i>>n&255)*t));return e(16)<<16|e(8)<<8|e(0)}function me(i,t,e=0){let n=Math.imul(Math.round(i*16),73244475)^Math.imul(Math.round(t*16),695872825);return n^=Math.imul(e,668265261),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}class fp{constructor(t=Fy,e){this.material=t,this.whiteUV=e}material;whiteUV;positions=[];normals=[];colors=[];indices=[];uvs=[];transform=new ne;normalMatrix=new Zt;vertex=new D;part(t,e,n,s,r,o,a,c,l=0,h=0,d=0){const u=Ny[t],f=u.getAttribute("position"),g=u.getAttribute("normal"),x=u.getIndex(),m=Od(c),p=this.transform;p.position.set(e,n,s),p.scale.set(r,o,a),p.rotation.set(l,h,d),p.updateMatrix(),this.normalMatrix.getNormalMatrix(p.matrix);const M=this.positions.length/3;for(let v=0;v<f.count;v++){this.vertex.fromBufferAttribute(f,v).applyMatrix4(p.matrix),this.positions.push(this.vertex.x,this.vertex.y,this.vertex.z),this.vertex.fromBufferAttribute(g,v).applyNormalMatrix(this.normalMatrix),this.normals.push(this.vertex.x,this.vertex.y,this.vertex.z);const _=Math.max(0,-f.getY(v))*(1-Math.abs(this.vertex.y));this.colors.push(m.r*(1-_*.28),m.g*(1-_*.22),m.b*(1-_*.14)),this.whiteUV&&this.uvs.push(...this.whiteUV)}for(let v=0,_=x?.count??f.count;v<_;v++)this.indices.push(M+(x?x.getX(v):v))}box(t,e,n,s,r,o,a){this.part("box",t,e,n,s,r,o,a)}tile(t,e,n,s,r,o=!1){const a=this.positions.length/3,c=Od(s);this.positions.push(t-.5,e,n-.5,t-.5,e,n+.5,t+.5,e,n+.5,t+.5,e,n-.5);for(let f=0;f<4;f++)this.normals.push(0,1,0),this.colors.push(c.r,c.g,c.b);const[l,h,d,u]=r;this.uvs.push(...o?[l,h,d,h,d,u,l,u]:[l,u,l,h,d,h,d,u]),this.indices.push(a,a+1,a+2,a,a+2,a+3)}mesh(){const t=new Ee;return t.setAttribute("position",new ee(this.positions,3)),t.setAttribute("normal",new ee(this.normals,3)),t.setAttribute("color",new ee(this.colors,3)),t.setIndex(this.indices),this.whiteUV&&t.setAttribute("uv",new ee(this.uvs,2)),new de(t,this.material)}}function we(i){const t=new fp;return i(t),t.mesh()}const pp=new Mn(1,1);pp.rotateX(-Math.PI/2);function Qs(i,t,e=32){const n=new Ta(i,t,e);return n.rotateX(-Math.PI/2),n}class li{mesh;brush=new ne;color=new It;constructor(t,e=1,n=0,s=pp){const r=new Ne({transparent:e<1,opacity:e,depthWrite:e===1,polygonOffset:!0,polygonOffsetFactor:-1});this.mesh=new rn(s,r,t),this.mesh.instanceMatrix.setUsage(De),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n,this.mesh.count=0}at(t,e,n,s,r,o,a,c=0,l=1){this.brush.position.set(e,n,s),this.brush.rotation.y=c,this.brush.scale.set(r,l,o),this.brush.updateMatrix(),this.mesh.setMatrixAt(t,this.brush.matrix),this.mesh.setColorAt(t,this.color.setHex(a))}show(t){this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.material.dispose()}}function ks(i,t,e=0){i.position.set(t.x,e,t.z)}function Vn(i,t,e){const n=kn.clamp((e-i)/(t-i),0,1);return n*n*(3-2*n)}const Ti={croatia:{backdrop:3435891,rim:4610132,stone:13615009,road:6780275,green:9545080,plaster:[14469789,14457722,11192247,15318407],roofs:[11751221,10308662,12806725],trim:15390898,shutter:4487535},europe:{backdrop:5397847,rim:5852232,stone:12167053,road:6580595,green:9806202,plaster:[14265963,12153958,11384219,14006669],roofs:[5399901,5591905,7753804],trim:15322269,shutter:4811618},canada:{backdrop:5532796,rim:5398893,stone:12107456,road:6649733,green:12242120,plaster:[11630436,12627354,10464944,9996411],roofs:[5005931,5858675,6710897],trim:14605264,shutter:3957104}},mp=3231057,gp=6837066,xp=[5535575,6653001,8427863];function _a(i,t,e,n,s,r,o,a=0){i.box(t,e,n,s+.09,r+.09,.044,o);const c=me(t,e,n*101)>.71;if(i.box(t,e,n+.03,s,r,.023,c?15247708:4351604),i.box(t,e+r*.25,n+.043,s*.95,r*.24,.004,c?16767628:8825002),i.box(t,e,n+.046,.025,r,.012,re(o,.8)),i.box(t,e+r*.11,n+.047,s,.025,.014,re(o,.8)),i.box(t,e-r/2-.032,n+.055,s+.14,.065,.097,o),!a)return;const l=s*.68;for(const h of[-1,1]){const d=t+l*h;i.box(d,e,n+.032,s*.29,r*1.04,.035,a),i.box(d,e-.085,n+.052,s*.24,.025,.018,re(a,.8))}}function Oy(i,t,e,n,s){for(let r=1;r<=Math.floor(n*5);r++){const o=r*.2;i.box(t.x,o,e,t.w,.013,.015,re(s,.83));for(let a=-.5+r%2*.12;a<.48;a+=.22)i.box(t.x+a*t.w,o+.086,e,.014,.18,.016,re(s,.87))}}function By(i,t,e,n,s){const{x:r,z:o,w:a,d:c}=t,l=a+.22,h=c+.25,d=Math.hypot(l/2,n),u=Math.atan2(n,l/2);i.part("ridge",r,e,o,l,n,h,s),i.box(r,e,o,l+.035,.08,h+.035,re(s,.64)),i.box(r,e+n,o,.11,.073,h+.045,re(s,1.12));const f=Math.max(4,Math.ceil(h*5));for(let g=0;g<f;g++){const x=o+(g/(f-1)-.5)*(h-.05),m=re(s,.87+me(r,x,g)*.28);for(const p of[-1,1])i.part("box",r+l/4*p,e+n/2+.025,x,d,.045,.048,m,0,0,-p*u)}}function Hy(i,t,e,n){const s=Math.atan2(n,(t.w+.22)/2),r=t.x+t.w*.23,o=t.z-t.d*.1,a=e+n-Math.tan(s)*(r-t.x),c=Math.min(1.02,t.w*.29),l=Math.min(1.16,t.d*.43),h=(d,u,f,g,x,m,p)=>{i.part("box",r+d*Math.cos(s)+f*Math.sin(s),a-d*Math.sin(s)+f*Math.cos(s),o+u,g,x,m,p,0,0,-s)};h(0,0,.092,c,.12,l,4738899),h(0,0,.159,c*.91,.022,l*.92,4487300),h(-c*.23,-l*.23,.173,c*.4,.009,l*.39,8890796),h(0,0,.179,.035,.021,l,12172972),h(0,0,.179,c,.021,.032,12172972)}function Vy(i,t,e,n,s,r){const{x:o,z:a,w:c,d:l}=t,h=a+l/2+.2;for(let d=0;d<4;d++){const u=c*(.94-d*.14),f=e+n*d*.19;i.box(o,f+n*.086,h,u,n*.2,.17,s),i.box(o,f+n*.18,h,u+.075,.05,.224,r)}_a(i,o,e+n*.27,h+.112,.23,.21,r)}function Gy(i,t,e,n,s){const{x:r,z:o,w:a,d:c}=t;i.box(r,e,o,a+.19,.12,c+.19,n),i.box(r,e+.065,o,a-.15,.035,c-.14,13162460);for(const l of[-1,1])i.box(r+l*a/2,e+.09,o,.125,.17,c+.12,re(n,.86)),i.box(r,e+.09,o+l*c/2,a,.17,.11,re(n,.86));i.box(r+a*.19,e+.16,o-c*.19,.27,.23,.36,9016464);for(let l=0;l<3;l++)i.box(r+a*.19,e+.19+l*.036,o-c*.19+.186,.19,.013,.018,mp)}function Wy(i,t,e,n){i.box(t,e,n,.41,.11,.16,He);for(let s=0;s<3;s++){const r=t+(s-1)*.115;i.part("rock",r,e+.088,n+.011,.16,.15,.13,xp[s]),i.part("rock",r,e+.142,n+.037,.095,.08,.08,s%2?Rt:11950674)}}const Bd=[{coat:8214890,scarf:15776872,skin:10447697,hair:3156529},{coat:3767669,scarf:15783594,skin:14130293,hair:6179127},{coat:10904647,scarf:7911353,skin:8869448,hair:2959657}];function Xy(i,t,e,n){const{coat:s,scarf:r,skin:o,hair:a}=Bd[n%Bd.length];i.box(t,.61,e+.06,.85,.82,.1,Pt),i.box(t,.61,e+.12,.73,.72,.04,16764784),i.part("bevel",t,.395,e+.17,.48,.29,.14,s),i.part("tube",t,.52,e+.19,.29,.08,.17,r),i.part("ball",t,.676,e+.21,.337,.34,.2,o),i.part("ball",t,.785,e+.18,.35,.19,.22,a);for(const c of[-1,1])i.box(t+c*.065,.668,e+.304,.04,.037,.021,Pt),i.box(t+c*.325,.61,e+.18,.071,.73,.08,He),i.part("ball",t+c*.21,.34,e+.29,.109,.097,.12,o);i.box(t,.252,e+.2,.93,.087,.38,jt)}function vp(i,t,e,n=!1){const{x:s,z:r,w:o,d:a}=t,c=Ti[e],l=Math.abs(Math.trunc(t.style)),h=r>3,d=h?1:2+ +(e==="canada"&&!n&&l%3===0),u=c.plaster[l%c.plaster.length],f=c.roofs[l%c.roofs.length],g=.43+d*.68+Number(n)*.18,x=r+a/2;i.box(s,.12,r,o+.12,.24,a+.12,re(u,.81)),i.box(s,g/2,r,o,g,a,u),Oy(i,t,x+.008,e==="canada"?g:.45,u),i.box(s,g-.09,r,o+.11,.11,a+.11,c.trim);for(const E of[-1,1])i.box(s+E*(o/2-.05),g/2,x+.02,.1,g,.08,c.trim);const m=s+o*.42;i.box(m,g*.47,x+.038,.07,g*.92,.04,re(u,.68)),i.part("tube",m-.033,g*.47,x+.07,.064,g*.94,.064,6918794);for(const E of[.19,.65])i.box(m-.033,g*E,x+.07,.083,.036,.087,Pt);const p=Math.max(2,Math.floor(o/.6)),M=o/(p+.24),v=e==="croatia"?c.shutter:0;for(let E=0;E<d;E++)for(let T=0;T<p;T++){const A=s+(T-(p-1)/2)*M;if(t.inhabited&&E===0&&(T===0||T===p-1)){const S=e==="croatia"?0:e==="europe"?1:2;Xy(i,s+Math.sign(A-s)*(o/2-.5),x,S+ +(T!==0));continue}if(E===0&&T===Math.floor(p/2)){i.box(A,.42,x+.027,.36,.76,.07,re(c.trim,.9)),i.box(A,.39,x+.07,.27,.64,.035,n?c.shutter:gp),i.box(A-.077,.37,x+.094,.046,.037,.02,Rt);continue}const I=.66+E*.66;_a(i,A,I,x+.029,.26,.35,c.trim,v),(T+E+l)%4===0&&Wy(i,A,I-.244,x+.129)}for(const E of[-1,1])for(let T=1;T<=Math.floor(a/.79);T++){const A=r-a/2+(T-.4)*.69;i.box(s+E*o/2,.75,A,.051,.36,.32,c.trim),i.box(s+E*(o/2+.027),.77,A,.019,.255,.217,mp)}if(!h&&(n||l%3===1)){const E=s-o*.38,T=Math.min(1.34,g-.18);i.box(E,T,x+.23,.041,.047,.47,Pt),i.box(E,T-.16,x+.34,.08,.26,.27,Pt),i.box(E,T-.16,x+.34,.086,.2,.21,n?Rt:c.shutter),i.box(E,T-.16,x+.34,.09,.062,.135,jt)}const _=h?.34:e==="europe"?.92+l%2*.17:.56+l%2*.22;if(e==="canada")Gy(i,t,g,f);else{if(By(i,t,g,_,f),!n&&l%3!==2&&o>=3&&a>=2.5&&Hy(i,t,g,_),e==="europe"&&l%3!==2)Vy(i,t,g,_,u,c.trim);else if(e==="croatia"&&l%3===2){const E=s+o*.23,T=g+_*.49;i.box(E,T,r+a*.35,.5,.31,.48,c.trim),i.part("ridge",E,T+.144,r+a*.35,.59,.25,.57,f),_a(i,E,T,r+a*.35+.247,.18,.19,u,c.shutter)}i.box(s-o*.29,g+_*.57,r-a*.23,.22,.58,.25,re(u,.82)),i.box(s-o*.29,g+_*.57+.3,r-a*.23,.28,.072,.31,re(f,.76))}if(n){i.box(s,.25,x+.12,o*.76,.12,.33,c.trim),i.box(s,g-.25,x+.083,o*.56,.17,.08,Pt);for(let E=-2;E<3;E++)i.box(s+E*o*.071,g-.25,x+.128,o*.04,.045,.04,Rt)}else if(l%3===1&&e!=="canada"){const E=s-o*.19,T=l%2?11887434:5669752;i.part("box",E,.94,x+.21,o*.53,.07,.39,T,.12);for(let A=-2;A<=2;A++)i.part("box",E+A*o*.094,.982,x+.21,o*.035,.012,.39,jt,.12)}}function qy(i,t,e){const{x:n,z:s,w:r,d:o}=t,a=Math.min(r,o);i.part("tube",n,.09,s,a*.96,.18,a*.96,re(e,.83)),i.part("tube",n,.22,s,a*.78,.23,a*.78,e),i.part("tube",n,.344,s,a*.65,.025,a*.65,4427676),i.part("tube",n,.49,s,.23,.34,.23,re(e,.86)),i.part("bevel",n,.7,s,.46,.1,.46,e,Math.PI),i.part("tube",n,.758,s,.34,.025,.34,Se),i.part("rock",n,.89,s,.19,.25,.19,8903123);for(let c=0;c<12;c++){const l=c*Math.PI/6;i.part("box",n+Math.cos(l)*a*.354,.35,s+Math.sin(l)*a*.354,a*.04,.025,a*.16,re(e,1+(c%3-1)*.06),0,-l)}}function Yy(i,{x:t,z:e,w:n,d:s},r){for(const o of[-1,1])i.box(t,.025,e+o*(s/2-.18),n-.2,.05,.12,r),i.box(t+o*(n/2-.18),.025,e,.12,.05,s-.25,r),i.box(t+o*(n/2-.59),.18,e+s*.29,.77,.22,.37,gp),i.box(t+o*(n/2-.59),.31,e+s*.29,.82,.084,.39,r);i.part("bevel",t,.107,e,1.21,.21,1.21,r),i.box(t,.42,e,.73,.54,.65,re(r,.8)),i.box(t,.47,e+.336,.31,.18,.028,Rt),i.part("rock",t,.99,e,.62,.74,.53,5798507)}function Zy(i,{x:t,z:e,w:n,d:s},r){i.part("bevel",t,.103,e,n*.69,.19,s*.55,re(r,.81)),i.box(t,.22,e,n*.57,.065,s*.47,14477804);for(let o=0;o<3;o++){const a=.53+o*.21,c=t+(o-1)*.37;i.part("box",c,a/2+.23,e,.24,a,.48,5865619,0,o*.19,.08),i.box(c-.026,a+.23,e+.024,.23,.06,.41,15199981)}}function $y(i,t,e){const n=Ti[e].trim;e==="croatia"?qy(i,t,n):e==="europe"?Yy(i,t,n):Zy(i,t,n)}function Nl(i,t,e,n=!1){const{x:s,z:r,w:o,d:a}=t,c=(r>3?3:5)+e%2,l=c*.53+.34,h=13093827;i.box(s,.16,r,o+.18,.31,a+.18,6452084),i.box(s,l/2,r,o*.94,l,a*.92,6720919),i.box(s-o*.29,(l+.33)/2,r,o*.43,l+.33,a*.9,h),i.box(s,l+.04,r,o+.05,.13,a,h),i.box(s+o*.21,l+.16,r-a*.18,o*.35,.29,a*.46,8756895),n&&i.box(s,l+.113,r+a*.16,o*.96,.033,a*.61,14476774);for(let d=0;d<c;d++){const u=.37+d*.53;i.box(s+o*.18,u,r+a*.48,o*.64,.08,a*.18,h),n&&i.box(s+o*.41,u+.054,r+a*.51,o*.17,.033,a*.12,15002600),i.box(s+o*.18,u+.13,r+a*.56,o*.59,.15,.028,9152942);for(let f=-1;f<=1;f++)i.box(s+o*(.12+f*.18),u+.235,r+a*.468,.027,.39,.03,3562086);_a(i,s-o*.31,u+.18,r+a*.46,Math.min(.25,o*.19),.28,h)}}function Fl(i,{x:t,z:e},n="open"){const s=n==="open"?xn:7832972,r=n==="frozen"?12112861:n==="closed"?9206129:Se;i.part("bevel",t,.086,e,.75,.17,.64,7897985),i.box(t,.4,e,.31,.68,.31,s),i.part("bevel",t,.765,e,.43,.14,.42,s),i.box(t,.609,e+.183,.43,.13,.14,r),i.part("tube",t+.21,.58,e+.225,.085,.17,.085,re(s,.73)),i.box(t,.426,e+.162,.191,.201,.027,jt),n==="frozen"?(i.part("rock",t,.847,e+.096,.34,.19,.26,r),i.part("rock",t+.174,.52,e+.239,.11,.34,.1,r),i.part("rock",t-.24,.102,e+.15,.39,.2,.34,15134446)):n==="closed"?(i.box(t,.426,e+.19,.156,.121,.03,He),i.box(t,.426,e+.212,.103,.026,.015,jt)):(i.box(t,.425,e+.18,.043,.115,.018,xn),i.box(t,.425,e+.19,.115,.043,.018,xn))}function Ma(i,t,e,n,s,r){i.part("tube",t,n*.28,e,n*.115,n*.56,n*.115,6510923);for(let o=0;o<3;o++){const a=o*2.4+r,c=t+Math.sin(a)*n*.25,l=e+Math.cos(a)*n*.21;i.part("rock",c,n*(.64+o*.13),l,n*.74,n*.79,n*.68,xp[o],.3,a),s&&i.part("rock",c-.034,n*(.9+o*.13),l,n*.55,n*.34,n*.48,14410719)}}function Ol(i,t,e,n=!1){i.part("tube",t,.16,e,.115,.3,.115,Pt),i.part("bevel",t,.32,e,.13,.071,.13,n?Rt:8689290),i.part("tube",t,.061,e,.162,.055,.162,9144183)}const an=8230548,Gi=16761700,ve=4410706,On=12217414,Bi=8080492,Bl=2110777,Hd=12807244,Ai=12999491,Rs=4610132,en=Math.PI/2;function _i(i,t,e,n,s,r){i.box(t,e,n,s,.15,.043,Bl);for(const o of[-1,1])i.box(t+s*.23*o,e+.002,n+.027,s*.2,.048,.017,r)}function ws(i,t,e,n){for(const s of[-1,1]){const r=t*.38*s;i.box(r,.203,0,t*.31,.383,e,ve);for(let o=-3;o<=3;o++){const a=o*e*.126;i.box(r,.403,a,t*.32,.048,.077,an),i.part("tube",r+.158*s,.205,a,.13,.047,.13,o%2?n:ve,0,0,en)}}}const _p={courier(i){for(const t of[-1,1]){i.box(t*.26,.17,0,.1,.13,.65,ve);for(const e of[-.24,.23])i.part("tube",t*.28,.14,e,.24,.12,.24,Pt,0,0,en);i.part("box",t*.19,.45,-.15,.1,.13,.48,Rt,-.19)}i.part("bevel",0,.35,.07,.49,.32,.67,16412753,.11),i.part("box",0,.57,-.06,.37,.17,.39,jt,.12),_i(i,0,.39,.378,.36,10354687),i.part("box",-.16,.73,-.23,.035,.65,.035,an,-.24),i.part("ridge",-.16,.96,-.36,.06,.21,.31,16736573,0,Math.PI)},clerk(i){for(const t of[-.21,.21])i.box(t,.14,.06,.235,.27,.33,Rs),i.box(t,.08,.22,.245,.12,.18,an);i.box(0,.47,0,.62,.46,.42,Ai),i.box(0,.83,0,.62,.3,.49,Hd),_i(i,0,.86,.257,.49,Gi),i.box(-.16,1.022,-.105,.042,.18,.042,Pt),i.part("ball",-.16,1.113,-.105,.088,.09,.088,Ai),i.part("box",0,.485,.34,.41,.465,.065,jt,-.32,0,-.12);for(let t=0;t<3;t++)i.box(-.027,.48+t*.061,.392-t*.023,.235,.018,.014,On)},sludge(i){for(const e of[-1,1]){const n=e*.37;i.part("bevel",n,.16,-.02,.26,.3,.97,ve);for(let s=-3;s<=3;s++)i.box(n,.32,s*.124-.035,.244,.048,.072,an);for(const s of[-.32,.27])i.part("tube",n+e*.117,.156,s,.19,.043,.19,Rs,0,0,en);i.box(n,.386,-.04,.28,.084,.95,Bi)}i.part("bevel",0,.343,0,.68,.31,.95,Rs),i.part("box",0,.497,.313,.61,.31,.36,Bi,-.11),i.box(0,.405,.516,.74,.094,.07,ve),_i(i,0,.527,.493,.43,16771216);for(const e of[-.279,.279])i.box(e,.52,.504,.071,.065,.055,12840684);const t=11233664;i.box(0,.47,-.211,.59,.07,.54,Pt),i.part("tube",0,.688,-.206,.464,.66,.467,t,0,0,en);for(const e of[-1,1])i.part("tube",e*.215,.688,-.206,.481,.071,.486,an,0,0,en),i.part("tube",e*.333,.688,-.206,.288,.048,.284,ve,0,0,en),i.box(e*.34,.47,-.46,.124,.11,.16,Rt);i.part("tube",-.11,.916,-.202,.142,.082,.142,Pt),i.box(.083,.904,-.2,.165,.03,.164,Rt);for(const e of[.031,.104])i.part("box",e,.923,-.2,.028,.01,.157,Rs,0,-.46);i.box(0,.29,-.49,.49,.12,.145,ve);for(const e of[-.163,.163])i.part("tube",e,.275,-.579,.121,.154,.126,On,en),i.part("tube",e,.275,-.662,.086,.021,.086,Pt,en)},dozer(i){ws(i,1.08,1.19,On),i.box(0,.51,0,.68,.47,.83,On),i.box(0,.77,-.16,.53,.29,.57,13213792),_i(i,0,.79,.135,.46,Gi),i.box(-.25,.92,-.33,.1,.25,.1,ve),i.part("box",0,.315,.662,1.31,.34,.23,Rs,-.14),i.box(0,.18,.799,1.36,.088,.17,an);for(let t=-2;t<3;t++)i.part("box",t*.23,.327,.782,.114,.26,.023,Rt,-.14,0,-.37)},inspector(i){for(const t of[-.176,.176])i.box(t,.17,0,.172,.29,.17,ve),i.box(t,.067,.117,.218,.12,.252,an);i.part("bevel",0,.62,0,.63,.67,.46,Bi),i.box(0,.69,.218,.48,.24,.04,11824263),i.part("ball",0,1.085,0,.456,.438,.425,ve),_i(i,0,1.095,.196,.39,Gi),i.part("bevel",0,1.28,0,.57,.091,.51,Bi),i.box(.35,.786,.254,.119,.34,.14,an),i.part("box",.31,.84,.346,.27,.423,.074,jt,-.14,0,-.2),i.box(.33,1.011,.412,.118,.068,.031,ve)},drone(i){i.part("ball",0,.35,0,.66,.35,.64,11894879),i.part("bevel",0,.493,0,.46,.17,.46,Pt);for(const t of[-1,1])i.box(t*.37,.373,0,.43,.079,.13,ve),i.part("tube",t*.56,.411,0,.46,.17,.46,11637102),i.part("tube",t*.56,.505,0,.35,.034,.35,ve);i.box(0,.106,0,.37,.213,.37,Bi),_i(i,0,.347,.32,.32,Gi)},replicator(i){ws(i,1.17,1.2,Bi),i.box(0,.795,0,1.19,1.01,1.05,Bi),i.box(0,1.295,0,1.24,.19,1.11,11568011),i.box(0,.81,.546,.79,.733,.11,ve),i.box(0,.78,.612,.604,.513,.032,15773548),i.box(0,.82,.64,.48,.393,.02,Bl),i.part("rock",0,.82,.666,.258,.253,.13,Gi,0,0,.35);for(const t of[-1,1])for(let e=-1;e<=1;e++)i.box(t*.607,.89,e*.229,.031,.45,.092,Rt)},permit(i){ws(i,1.55,1.45,Ai),i.box(0,.77,0,1.41,.89,1.36,Ai),i.box(0,1.27,0,1.54,.28,1.43,jt),i.box(-.35,1.66,-.36,.55,.81,.52,Hd),_i(i,0,1.072,.707,1.075,Rt);for(let t=-2;t<=2;t++)i.box(t*.189,.66,.711,.089,.29,.041,9324346)},fund(i){ws(i,1.72,1.59,On),i.part("bevel",0,1.02,0,1.65,1.25,1.55,6249335,0,Math.PI/8),i.part("bevel",0,1.64,0,1.82,.12,1.65,11375493,0,Math.PI/8),i.part("tube",0,1.76,0,1.34,.18,1.25,Rt),i.part("tube",0,1.868,0,.93,.058,.89,13205826),i.part("rock",0,2,0,.63,.32,.6,Gi),i.part("bevel",0,1.05,.72,.88,.22,.88,ve,en)},market(i){ws(i,2.04,1.79,10572099),i.box(0,.53,0,1.77,.44,1.63,He),i.box(0,1.27,-.08,1.66,1.3,1.37,12366498),i.box(0,1.96,-.09,1.77,.19,1.44,He),i.part("ridge",0,2.045,-.1,1.84,.31,1.56,10175289,0,en);for(const t of[-1,1])i.box(t*.64,1.3,.643,.19,1.24,.24,jt),i.box(t*.86,.79,.31,.24,.38,1,On);_i(i,0,1.713,.633,.91,16745301),i.part("bevel",0,1.06,.613,.68,.46,.14,Pt),i.box(0,1.06,.696,.52,.32,.036,xn);for(const t of[-.15,0,.15])i.box(t,1.06,.722,.079,.22,.024,Se)},developer(i){ws(i,1.55,1.65,ve),i.box(0,.53,0,1.32,.34,1.51,Pt),i.part("bevel",-.19,.91,-.16,1.13,.57,.92,Rt),i.box(-.2,1.105,.31,.75,.21,.057,Bl),i.box(-.45,1.11,.345,.09,.092,.029,Se),i.box(.52,.84,-.39,.43,.42,.78,On),i.part("tube",0,1.22,0,.58,.17,.58,ve),i.part("bevel",0,1.34,0,.46,.25,.45,Rt);for(const t of[-.44,0,.44])i.part("box",t,.56,.767,.16,.17,.04,Rt,0,0,-.38)}};function jy(i){i.part("box",-.35,2.021,.24,.23,.22,1.32,On,-.23),i.part("tube",-.35,1.817,.852,.137,.33,.137,ve),i.box(-.35,1.62,.852,.47,.17,.49,Pt),i.box(-.35,1.545,.852,.43,.057,.47,Ai)}function Ky(i){i.part("tube",0,0,0,.68,.095,.68,On,en),i.part("tube",0,0,.07,.22,.134,.22,Gi,en);for(let t=0;t<4;t++)i.part("box",0,0,.058,.65,.041,.063,jt,0,0,t*Math.PI/4)}function Jy(i){i.box(0,1.4,.8,.28,.72,.29,ve),i.box(0,1.06,.98,1.2,.35,.61,Ai),i.box(0,.877,.98,1.26,.069,.62,7880252);for(let t=-2;t<=2;t++)i.part("box",t*.22,1.06,1.293,.113,.26,.021,Rt,0,0,-.38)}function Qy(i){i.box(0,.098,.49,.23,.073,1.08,Rt),i.box(0,-.098,.49,.23,.073,1.08,Rt);for(let t=0;t<4;t++)i.part("box",0,0,t*.25+.095,.19,.055,.31,On,.58*(t%2?-1:1));i.part("tube",0,0,.99,.25,.28,.25,ve,0,0,en)}function tb(i){i.box(0,-.5,0,.029,1,.029,Pt)}function eb(i){i.part("bevel",0,-.052,0,.25,.12,.24,Rt);for(const t of[-.076,.076])i.part("box",t,-.16,.015,.056,.17,.095,ve,0,0,t*-4.8)}const nb={planter(i){i.box(0,.19,0,.82,.37,.77,12154710),i.box(0,.377,0,.91,.104,.85,14194018),i.box(0,.432,0,.73,.028,.65,7689795);for(const[t,e,n]of[[-.22,.15,.27],[.21,.09,.38],[.03,-.19,.45]])i.part("rock",t,.48+n*.37,e,.35,n,.34,7382123,.32,t*4),i.part("rock",t,.53+n*.66,e,.13,.14,.12,n>.4?Rt:Ai)},barrier(i){i.box(0,.11,0,.94,.22,.85,Rs),i.box(0,.4,0,.88,.48,.34,6712675),i.box(0,.64,0,.91,.075,.37,an);for(const t of[-1,1]){i.box(0,.46,t*.179,.81,.253,.042,ve);for(let e=-1;e<2;e++)i.part("box",e*.25,.457,t*.207,.116,.248,.028,Rt,0,0,-.37)}},sprinkler(i){i.part("bevel",0,.1,0,.76,.2,.76,ve),i.part("tube",0,.348,0,.22,.48,.22,xn),i.part("bevel",0,.575,0,.42,.16,.33,Se),i.box(0,.553,0,.59,.08,.115,Pt),i.box(0,.59,0,.61,.061,.14,xn)},tap:i=>Fl(i,{x:0,z:0})};function ib(i){i.box(0,.45,0,1.35,.21,2.55,ve),i.box(0,.81,.699,1.3,.65,1.23,xn),i.box(0,1.16,.55,1.21,.47,.85,3509680),i.part("box",0,1.197,.98,1.058,.323,.06,Pt,-.21),i.box(0,1.174,-.53,1.29,1.33,1.47,jt),i.box(0,1.81,-.54,1.455,.124,1.51,14734520),i.box(.649,1.176,-.27,.029,1.12,.86,Pt),i.box(.683,1.192,-1.087,.086,1.23,.39,jt),i.box(.728,.93,-1.08,.036,.28,.386,xn),i.box(-.706,1.174,-.53,.081,1.3,1.47,jt),i.box(-.751,.93,-.525,.037,.28,1.481,xn),i.box(-.756,1.292,-.55,.031,.103,.756,an),i.box(0,1.884,-.045,.54,.061,.19,ve),i.part("bevel",0,1.946,-.045,.45,.104,.142,Rt),i.box(0,.927,-1.275,1.359,.25,.041,xn),i.box(0,1.342,-1.281,.034,.652,.047,an);for(const t of[-1,1])i.box(t*.66,1.179,.649,.031,.26,.42,Pt),i.box(t*.66,.842,.65,.03,.038,.155,an),i.box(t*.452,.727,1.321,.239,.13,.054,Rt),i.box(t*.53,.71,-1.287,.156,.11,.065,Ai);i.box(0,.638,1.335,.451,.093,.045,ve)}function sb(i){i.box(.693,1.174,-.344,.089,1.211,1.104,jt),i.box(.743,.93,-.344,.037,.28,1.104,xn),i.box(.744,1.291,-.35,.029,.103,.59,an),i.box(.763,1.291,-.105,.034,.103,.09,Pt)}function rb(i){i.part("tube",0,0,0,.53,.22,.53,Pt,0,0,en);for(const t of[-1,1]){i.part("tube",.119*t,0,0,.28,.043,.28,an,0,0,en);for(let e=0;e<3;e++)i.part("box",.143*t,0,0,.02,.23,.025,ve,e*Math.PI/3)}}const Hl=Math.PI*2,gr=4,mc=80,gc=2,xc=.76,qo=.5,Vd=3.72,Gd=2697003,Wd=[4539473,7826274,9536633,10851713],ob=new Ne({vertexColors:!0,side:$e});function ab(){const i=[],t=[],e=new It;function n(c,l){i.push(c,0,l),t.push(e.r,e.g,e.b)}function s(c,l,h,d,u,f,g){e.setHex(g);const x=Math.hypot(h-c,d-l),m=(d-l)/x,p=(c-h)/x;n(c+u*m,l+u*p),n(c-u*m,l-u*p),n(h+f*m,d+f*p),n(h+f*m,d+f*p),n(c-u*m,l-u*p),n(h-f*m,d-f*p)}let r=41;const o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<10;c++){const l=Hl*(c+.45*o())/10;let h=Math.cos(l)*.1,d=Math.sin(l)*.1;for(let u=0;u<4;u++){const f=l+(o()-.5)*.88,g=.34+o()*.36,x=h+Math.cos(f)*g,m=d+Math.sin(f)*g,p=.074*(1-u/5);if(s(h+.023,d+.032,x+.023,m+.032,p*1.25,u===3?0:p,11507590),s(h,d,x,m,p,u===3?0:p*.83,Gd),u===1||u===2){const M=f+(c%2?1:-1)*(.5+o()*.58);s(x,m,x+Math.cos(M)*(.35+o()*.38),m+Math.sin(M)*.57,p*.72,0,Gd)}h=x,d=m}}const a=new Ee;return a.setAttribute("position",new ee(i,3)),a.setAttribute("color",new ee(t,3)),a}function cb(i){i.part("bevel",0,.04,0,1.58,.43,2.32,2702140),i.part("bevel",0,.29,.14,1.23,.36,1.92,5727310),i.part("bevel",0,.44,.26,.94,.19,1.13,9016954),i.part("bevel",0,.36,.91,.81,.19,.64,2975088,-.18),i.box(0,.153,1.15,.54,.12,.125,12580335),i.box(0,-.16,-.12,1.06,.18,1.31,3746864),i.box(0,-.247,-.12,.62,.025,.94,16761947);for(const o of[-1,1]){const a=o*.27;i.box(a,.523,.04,.09,.028,.68,7701638),i.part("box",o*.44,.36,-.88,.12,.45,.36,9016954,-.46,0,o*.31),i.box(o*.55,.219,-1.059,.19,.13,.09,16740424);for(const c of[-.79,.78]){const l=o*1.33;i.part("box",o*.89,.16,c*.84,.9,.18,.32,5727310,0,c*o*.34),i.part("bevel",l,.16,c,1.03,.25,1.04,2702140),i.part("tube",l,.306,c,.913,.097,.913,7701638),i.part("tube",l,.364,c,.692,.034,.692,1780781);for(const h of[-.54,.54])i.part("box",l,.39,c,.67,.03,.115,5729129,0,h);i.part("tube",l,.435,c,.176,.067,.176,5727310),i.part("box",l+o*.38,.304,c,.14,.078,.32,16163651)}}}function Es(i,t,e){const n=new rn(i,t,e);return n.count=0,n.instanceMatrix.setUsage(De),n.frustumCulled=!1,n}function lb(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class hb{group=new Re;brush=new ne;color=new It;drone=(()=>{const t=we(cb);return Es(t.geometry,t.material,gc)})();scar=Es(ab(),ob,gr);ring=Es(Qs(.92,1,44),new Ne({transparent:!0,opacity:.8,depthWrite:!1}),gr);hull=(()=>{const t=we(_p.courier);return Es(t.geometry,t.material,gc*5)})();rocks=Es(new to(.63,0),new Zs({flatShading:!0}),mc);smoke=Es(new to(.62,0),new Zs({transparent:!0,opacity:.36,depthWrite:!1}),gr*12);batches=[this.drone,this.scar,this.ring,this.hull,this.rocks,this.smoke];hits=Array.from({length:gr},()=>({x:0,z:0,age:99,angle:0,detail:1}));chips=Array.from({length:mc},lb);serial=0;cursor=0;constructor(){this.batches.forEach((t,e)=>{t.name=["airdrop-carriers","cracks","shock-ring","falling-couriers","rubble","dust"][e]}),this.group.add(...this.batches),this.ring.renderOrder=3,this.smoke.renderOrder=4,this.group.visible=!1}clear(){for(const t of this.hits)t.age=99;for(const t of this.chips)t.age=99;this.group.visible=!1;for(const t of this.batches)t.count=0}put(t,e,n,s,r,o,a,c=0,l=0,h){this.brush.position.set(e,n,s),this.brush.rotation.set(l,c,l*.61),this.brush.scale.set(r,o,a),this.brush.updateMatrix();const d=t.count++;t.setMatrixAt(d,this.brush.matrix),h!==void 0&&t.setColorAt(d,this.color.setHex(h))}land(t,e,n){const s=this.hits[this.serial++%gr];if(s.x=t.x,s.z=t.z,s.age=0,s.angle=this.serial*2.39,s.detail=n,e)return;let r=this.serial*149+733>>>0;const o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=Math.round(9+20*n);for(let c=0;c<a;c++){const l=this.chips[this.cursor++%mc],h=Hl*(c+o())/a,d=1.3+o()*2.9,u=.14+o()*.68;l.x=t.x+Math.cos(h)*u,l.z=t.z+Math.sin(h)*u,l.y=.09,l.vx=Math.cos(h)*d,l.vz=Math.sin(h)*d,l.vy=2.2+o()*4.6,l.age=0,l.spin=3+o()*8,l.size=.09+o()*.18,l.tint=Wd[c%Wd.length]}}draw(t,e,n,s,r){if(!this.group.visible&&!t?.length&&!e.some(a=>a.kind==="airdrop"))return;for(const a of this.batches)a.count=0;const o=Math.min(n,.1);for(const a of this.hits)a.age+=n;for(const a of e)a.kind==="airdrop"&&this.land(a.at,s,r);if(t)for(let a=0;a<Math.min(t.length,gc);a++){const c=t[a],l=1-kn.clamp(c.remaining/c.duration,0,1),h=c.id%2?1:-1,d=s?0:(l-qo)*13.2,u=s?0:kn.smoothstep(l,.84,1),f=h*Math.PI*.43,g=Math.sin(f),x=Math.cos(f),m=Vd+u*1.35,p=s?0:Math.sin(l*Math.PI*2)*.075;if(this.put(this.drone,c.x+g*(d+u*2.6),m,c.z+x*(d+u*2.6),1,1,1,f,p),!s&&l>=qo){const M=(l-qo)/(1-qo),v=1-(1-M)**2;for(let _=0;_<5;_++){const E=c.sites[_];if(!E)continue;const T=Math.atan2(c.x-E.x,c.z-E.z),A=(_-2)*.245,I=(Vd-.64)*(1-M*M);this.put(this.hull,kn.lerp(c.x+x*A,E.x,v),I+.027,kn.lerp(c.z-g*A,E.z,v),xc,xc,xc,T)}}}for(const a of this.hits){if(a.age>=8)continue;const c=Math.min(1,8-a.age);if(this.put(this.scar,a.x,.048,a.z,c,1,c,a.angle),!s){if(a.age<.35){const l=a.age/.35,h=.56+2.55*(1-(1-l)**2);this.put(this.ring,a.x,.078,a.z,h,1,h,0,0,12627342)}if(a.age<.68){const l=a.age/.68,h=4+Math.floor(a.detail*8);for(let d=0;d<h;d++){const u=a.angle+Hl*d/h,f=.48+1.62*(1-(1-l)**2),g=(.24+Math.sin(l*Math.PI)*.44)*(1-l*l);this.put(this.smoke,a.x+Math.cos(u)*f,.13+l*.6,a.z+Math.sin(u)*f,g*1.7,g,g*1.33,u,l*.75,13285797)}}}}for(const a of this.chips){if(a.age>=2.15)continue;if(s){a.age=99;continue}a.age+=n,a.vy-=13.8*o,a.x+=a.vx*o,a.z+=a.vz*o,a.y+=a.vy*o;const c=a.size*.34+.035;a.y<=c&&(a.y=c,a.vy=a.vy<-.7?-a.vy*.44:0,a.vx*=.66,a.vz*=.66,a.spin*=.82);const l=a.size*Math.min(1,Math.max(0,(2.15-a.age)*3));this.put(this.rocks,a.x,a.y,a.z,l*1.7,l*.79,l*1.15,a.age*a.spin*.64,a.age*a.spin,a.tint)}this.group.visible=!1;for(const a of this.batches)a.count&&(this.group.visible=!0,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0))}}const Ps=2443603,vc=11358795,Ts=4549486,Xd=4085075,ub=4281688,Yo=16761447,Mp=12,yp=12,Nn=new ne;function db(){const i=new ep;i.moveTo(-1.37,-2.96),i.lineTo(1.37,-2.96),i.lineTo(1.87,-2.28),i.lineTo(1.95,1.66),i.lineTo(1.54,3.42),i.lineTo(-1.54,3.42),i.lineTo(-1.95,1.66),i.lineTo(-1.87,-2.28),i.closePath();const t=new Sh(i,{depth:.63,bevelEnabled:!0,bevelSize:.11,bevelThickness:.095,bevelSegments:1,steps:1,curveSegments:1});return t.rotateX(-Math.PI/2),t.translate(0,-.5,.04),new de(t,new Zs({color:Ps,flatShading:!0}))}function fb(){const i=new Re;i.name="clanker-landing-craft",i.visible=!1;const t=new Re;i.add(t,db()),t.add(we(h=>{h.box(0,.2,.1,3.45,.25,6.05,Xd),h.box(0,.35,-2.25,3.74,.32,1.22,Ts);for(const d of[-1,1]){h.box(d*1.78,.48,.12,.29,.58,5.34,Ts),h.box(d*1.93,.31,.12,.08,.13,5.05,vc),h.box(d*1.77,.8,.13,.23,.12,5.3,re(Ts,1.18));for(const u of[-1.6,-.25,1.08,2.26])h.box(d*1.93,.52,u,.11,.38,.18,Ps),h.box(d*1.98,.65,u,.04,.095,.13,re(Ts,1.26));for(const u of[-.62,.45,1.53])h.box(d*1.21,.339,u,.48,.014,.85,ub),h.box(d*1.47,.347,u,.047,.018,.73,Rt);h.box(d*1.45,.6,2.84,.27,.47,.38,Ps),h.part("tube",d*1.46,.89,2.88,.19,.14,.19,Yo),h.part("tube",d*1.2,.56,-2.52,.22,.35,.22,Pt)}h.part("bevel",-.63,.96,-2.06,1.43,1.31,1.36,re(Ts,1.18),0,.11),h.box(-.56,1.18,-1.42,.99,.31,.065,Pt),h.box(-.56,1.225,-1.375,.87,.149,.022,9288636),h.box(-.54,1.3,-1.37,.04,.36,.03,Ps),h.box(-.66,1.59,-2.07,1.5,.12,1.43,vc),h.box(-.71,1.66,-2.11,.86,.019,.36,jt),h.part("tube",1.08,.98,-2.51,.38,1.13,.38,Ps),h.part("tube",1.08,1.58,-2.51,.46,.16,.46,Pt),h.part("tube",-.45,1.96,-2.03,.06,.66,.06,Pt),h.box(-.45,2.24,-2.03,.62,.056,.086,Yo),h.box(1.03,.43,-1.86,.75,.36,.66,Ei),h.box(1.03,.61,-1.86,.61,.029,.42,Rt),h.box(0,.334,2.52,2.55,.018,.18,Rt);for(let d=0;d<7;d++)h.part("box",(d-3)*.35,.351,2.535,.16,.012,.24,Pt,0,-.49)}));const e=new Re;e.position.set(0,.31,2.32),e.name="landing-ramp",e.add(we(h=>{h.box(0,.012,1.26,2.87,.17,2.55,Ps),h.box(0,.111,1.24,2.5,.04,2.35,Xd);for(const d of[-1.3,1.3])h.box(d,.14,1.25,.19,.08,2.52,Yo);for(let d=0;d<9;d++)h.box(0,.143,.29+d*.235,2.43,.028,.072,Ts);h.box(0,.14,2.41,2.62,.068,.18,vc);for(let d=0;d<5;d++)h.part("box",(d-2)*.49,.18,2.4,.21,.019,.185,Yo,0,-.48)})),t.add(e);const n=we(h=>{h.box(-.165,.13,.009,.16,.22,.33,Pt),h.box(.165,.13,.009,.16,.22,.33,Pt),h.part("bevel",0,.39,0,.52,.42,.42,10659737,0,Math.PI*.25),h.box(0,.46,.207,.36,.132,.07,Pt);for(const d of[-.09,.09])h.box(d,.46,.257,.075,.063,.035,16749178);h.box(0,.62,-.03,.26,.08,.26,Ei)}),s=new rn(n.geometry,n.material,Mp);s.name="landing-craft-clankers",s.instanceMatrix.setUsage(De),s.frustumCulled=!1,t.add(s);const r=new de(new ns(.135,8,6),new Ne({color:16762476}));r.position.set(-.43,2.28,-2.035),t.add(r);const o=new de(new ns(.13,10,6),new Ne({color:16773324}));o.position.set(-.74,1.7,-1.32),t.add(o);const a=new Ee;a.setAttribute("position",new ee([-.13,0,0,.13,0,0,-2.13,0,6.7,2.13,0,6.7],3)),a.setAttribute("uv",new ee([0,0,1,0,0,1,1,1],2)),a.setIndex([0,2,1,1,2,3]);const c=new de(a,new Ke({uniforms:{glow:{value:.19}},transparent:!0,depthWrite:!1,side:$e,vertexShader:`
        varying vec2 area;
        void main() {
          area = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,fragmentShader:`
        uniform float glow;
        varying vec2 area;
        void main() {
          float edges = smoothstep(0.0, 0.32, area.x) * (1.0 - smoothstep(0.68, 1.0, area.x));
          float falloff = smoothstep(0.0, 0.12, area.y) * (1.0 - smoothstep(0.45, 1.0, area.y));
          gl_FragColor = vec4(0.96, 0.94, 0.76, glow * falloff * edges);
        }`}));c.name="landing-approach-light",c.position.set(-.5,.052,3.06),i.add(c);const l=new rn(new Mn(1,1),new Ne({color:12838873,opacity:.26,depthWrite:!1,transparent:!0,side:$e}),yp);return l.name="landing-craft-wake",l.instanceMatrix.setUsage(De),l.frustumCulled=!1,i.add(l),{root:i,frame:t,ramp:e,cargo:s,wake:l,warningLamp:r,beam:c}}class pb{group=new Re;models=Array.from({length:c0},fb);constructor(){this.group.name="landing-fleet",this.group.visible=!1,this.group.add(...this.models.map(t=>t.root))}draw(t,e,n,s){this.group.visible=t.length>0;for(let r=0;r<this.models.length;r++){const o=this.models[r],a=t[r];if(o.root.visible=!!a,!a)continue;o.root.position.set(a.x,0,a.z),o.root.rotation.y=a.berth.yaw;const c=a.phase==="approach"||a.phase==="depart";o.frame.position.y=c&&!n?Math.sin(e*2.9+r*.71)*.04:0,o.frame.rotation.z=c&&!n?Math.cos(e*1.9+r)*.017:0,o.ramp.rotation.x=-1.37+a.ramp*1.43,o.warningLamp.scale.setScalar(n?1:.92+.16*Math.sin(e*4.1+r)),o.beam.visible=a.phase==="approach"||a.phase==="ramp",o.beam.rotation.y=n?0:Math.sin(e*1.28+r*.7)*.22,o.beam.material.uniforms.glow.value=s>=.5?.24:.17;const l=Math.min(Mp,a.cargo.length-a.unloaded);o.cargo.count=l;for(let u=0;u<l;u++){const f=a.cargo[a.unloaded+u],g=u%3,x=Math.floor(u/3),m=f.escort?.86:1,p=n||a.phase!=="unload"?0:Math.sin(e*13+u*1.87)*.053,M=a.phase==="unload"?a.crossing:0,v=x===0;Nn.position.set((g-1)*.86,.33+Math.abs(p)-(v?.23*M:0),1.88-x*.86+M*(v?2.98:.69)),Nn.rotation.set(p*.61,(g-1)*.14+p,0),Nn.scale.set(m,m,m),Nn.updateMatrix(),o.cargo.setMatrixAt(u,Nn.matrix)}o.cargo.instanceMatrix.needsUpdate=!0;const d=!n&&a.wake>.018?s>=.8?yp:s>=.5?8:4:0;o.wake.count=d;for(let u=0;u<d;u++){const f=u%2?1:-1,g=Math.floor(u/2),x=(e*1.35+r*.5)%1+g,m=a.phase==="depart"?1:-1;Nn.position.set(f*(.86+x*.55),-.15,m*(3.3+x*.83)),Nn.rotation.set(-Math.PI/2,0,f*(.37+x*.038)*m),Nn.scale.set(.08+.07*a.wake,(1.75-g*.15)*(.5+a.wake),1),Nn.updateMatrix(),o.wake.setMatrixAt(u,Nn.matrix)}o.wake.instanceMatrix.needsUpdate=!0}}}const xr=4;class mb{group=new Re;matrix=new ne;box=new di(1,1,1);warming=new It(16756323);ready=new It(16770728);rail=this.batch(this.box,6497829,da*xr);charge=this.batch(this.box,16756323,da*xr);trail=this.batch(this.box,16737595,ua);core=this.batch(new ns(1,8,6),16773036,ua);constructor(){this.group.name="Machine pressure patterns",this.group.visible=!1}batch(t,e,n){const s=new rn(t,new Ne({color:e}),n);return s.instanceMatrix.setUsage(De),s.count=0,s.frustumCulled=!1,this.group.add(s),s}draw(t,e,n){const s=t.find(a=>a.hp>0&&a.threat),r=s?.threat,o=e?.length??0;if(this.group.visible=!!r||o>0,this.rail.count=this.charge.count=0,this.core.count=this.trail.count=o,r){const a=n?.85:1-s.windup/r.duration;this.charge.material.color.copy(s.windup<=xf?this.ready:this.warming);for(const{dx:c,dz:l,length:h}of r.rays){const d=h-.42;if(d<.16)continue;const u=Math.atan2(c,l);for(let f=0;f<xr;f++){const g=.42+d*(f+.44)/xr,x=r.from.x+c*g,m=r.from.z+l*g,p=d*.81/xr,M=.12+.09*a;this.place(this.rail,this.rail.count++,x,.081,m,M,p,u,.018),this.place(this.charge,this.charge.count++,x,.098,m,M*.52,p*.96,u,.016)}}this.rail.instanceMatrix.needsUpdate=this.charge.instanceMatrix.needsUpdate=!0}for(let a=0;a<o;a++){const{x:c,z:l,dx:h,dz:d}=e[a],u=Math.atan2(h,d);this.place(this.trail,a,c-h*.24,.23,l-d*.24,.16,n?.3:.53,u,.065),this.place(this.core,a,c,.27,l,.13,.2,u,.11)}o&&(this.core.instanceMatrix.needsUpdate=this.trail.instanceMatrix.needsUpdate=!0)}hide(){this.group.visible=!1}place(t,e,n,s,r,o,a,c,l){this.matrix.position.set(n,s,r),this.matrix.rotation.y=c,this.matrix.scale.set(o,l,a),this.matrix.updateMatrix(),t.setMatrixAt(e,this.matrix.matrix)}}const sn=1060421,Ki=2639964,eo=1596562,ya=2264256,bp=931141,no=16354100,_c=9287613,Fr=8060913,io=15201782,oe=Math.PI/2,Sp=-.398,wp=.87,Ep=.525,Tp={narrow:.575,triple:.41,wide:.325,rotary:.425,hammer:.365},gb=[0,.19,-.19],xb=[0,.12,-.12,.24,-.24],bi={side:.3,height:.565,back:.545};function Th(i){const t=i.aim.x-i.x,e=i.aim.z-i.z;return Math.hypot(t,e)>.03?Math.atan2(t,e):Math.PI}function Ap(i){const t=i.glideVelocity;return i.gliding&&Math.hypot(t.x,t.z)>.16?Math.atan2(t.x,t.z):Th(i)}function Mc(i,t,e){const n=Th(i),s=Math.sin(n),r=Math.cos(n);let o=Sp;e!==void 0&&(i.nozzle==="triple"&&(o+=gb[e]??0),i.nozzle==="wide"&&(o+=xb[e]??0),i.nozzle==="rotary"&&(o+=e?-.108:.108));const a=Ep+Tp[i.nozzle];return t.set(i.x+s*a+r*o,wp,i.z+r*a-s*o)}function vb(i){i.part("tube",0,1.21,.028,.249,.194,.249,Ki),i.part("armor",0,1.367,.062,.435,.34,.424,sn),i.part("armor",0,1.438,.018,.408,.235,.362,io),i.part("armor",0,1.407,.182,.357,.145,.279,bp,.16),i.part("armor",0,1.294,.142,.283,.161,.324,jt,.06);for(const t of[-1,1])i.part("box",t*.067,1.42,.294,.128,.048,.063,Fr,.27,t*.33,t*.22),i.part("armor",t*.148,1.345,.126,.142,.17,.26,io,-.09,t*.27,-t*.24),i.part("armor",t*.097,1.555,.108,.095,.235,.141,Rt,-.46,0,-t*.71);i.part("armor",0,1.512,.208,.115,.127,.117,no,.14),i.box(0,1.527,-.095,.13,.028,.216,eo)}function _b(i){i.part("bevel",0,.685,0,.62,.31,.52,Ki),i.part("armor",0,.788,.015,.661,.145,.597,Rt),i.part("armor",0,.955,-.022,.758,.404,.711,sn,.08),i.part("armor",0,1.059,.057,.777,.342,.726,eo,.14),i.part("armor",0,1.065,.284,.463,.191,.337,io,.41),i.part("armor",0,1.049,.392,.192,.091,.133,no,.43),vb(i);for(const t of[-1,1]){const e=t*.457;i.part("tube",e,.969,0,.344,.263,.344,Ki,0,0,oe),i.part("armor",e,1.036,-.024,.512,.227,.644,sn,.15,t*.24,t*.16),i.part("armor",e,1.131,-.022,.541,.242,.627,no,.14,t*.24,t*.16),i.part("armor",e,1.221,-.035,.438,.11,.517,io,.14,t*.24,t*.16),i.part("box",e+t*.051,1.271,-.079,.077,.019,.281,Rt,.14,t*.24,t*.16),i.part("box",t*.244,1.105,.298,.141,.064,.085,Fr,.43,t*.24,0),i.part("box",t*.185,.965,-.288,.26,.42,.24,Ki,-.18),i.part("armor",t*.204,1.049,-.351,.3,.452,.317,ya,-.24,Math.PI),i.part("armor",t*.204,1.251,-.359,.238,.123,.299,jt,-.24,Math.PI),i.part("box",t*.204,1.067,-.497,.108,.186,.031,Se,-.22)}i.part("tube",.412,.842,.269,.34,.47,.34,sn,oe),i.part("bevel",.412,.842,.368,.403,.243,.403,ya,oe),i.part("tube",.412,.842,.518,.405,.102,.405,jt,oe),i.part("tube",.412,.842,.589,.36,.079,.36,bp,oe),i.part("tube",.412,.842,.64,.251,.039,.251,Fr,oe),i.part("tube",.412,.842,.67,.124,.04,.124,eo,oe);for(const t of[.255,.335,.415])i.box(.412,1.022,t,.204,.068,.035,Fr)}function Mb(i){i.part("bevel",0,.542,0,.68,.26,.495,sn);for(const t of[-1,1]){const e=bi.side*t,n=bi.height;i.part("box",e,n,-.14,.244,.248,.37,Ki),i.part("bevel",e,n,-.288,.311,.285,.311,eo,oe),i.part("tube",e,n,-.4,.299,.099,.299,jt,oe),i.part("tube",e,n,-.473,.28,.115,.28,sn,oe),i.part("tube",e,n,-.545+.011,.193,.04,.193,Se,oe)}}function qd(i){i.part("bevel",0,-.082,0,.239,.217,.216,Ki),i.part("tube",0,-.181,.063,.214,.251,.214,sn,0,0,oe),i.part("armor",0,-.207,-.012,.302,.248,.257,eo,-.14),i.part("armor",0,-.202,.13,.261,.116,.284,io,oe+.18),i.part("box",0,-.162,.19,.147,.047,.036,Rt,-.19),i.part("armor",0,-.391,.066,.377,.106,.514,sn),i.part("armor",0,-.343,.061,.363,.137,.48,ya,.06),i.part("armor",0,-.339,.225,.356,.108,.267,jt,.16)}function yb(i){i.part("tube",0,0,-.296,.322,.507,.322,sn,oe),i.part("bevel",0,0,-.227,.343,.355,.343,ya,oe),i.part("tube",0,0,-.079,.298,.088,.298,Rt,oe),i.box(0,.163,-.218,.093,.07,.287,Se),i.part("tube",0,0,-.017,.28,.105,.28,Ki,oe)}function bb(i,t){const e=Tp[i];switch(i){case"narrow":t.part("bevel",0,0,.199,.234,.376,.234,_c,oe),t.part("tube",0,0,.411,.118,.29,.118,sn,oe),t.part("tube",0,0,e-.084,.172,.11,.172,Rt,oe),t.part("tube",0,0,e-.018,.136,.036,.136,Se,oe);break;case"triple":t.box(0,0,.106,.54,.192,.158,no);for(const n of[-1,0,1]){const s=n*.19;t.part("tube",s,0,.269,.131,.269,.131,sn,oe),t.part("tube",s,0,.34,.156,.081,.156,jt,oe),t.part("tube",s,0,e-.018,.125,.036,.125,Se,oe)}break;case"wide":t.part("bevel",0,0,.13,.573,.24,.196,jt,-oe),t.box(0,0,.25,.606,.125,.123,sn),t.box(0,0,e-.022,.548,.063,.044,Se);for(const n of[-1,1])t.box(n*.286,0,.259,.055,.152,.14,Rt);break;case"rotary":t.part("tube",0,0,.116,.478,.192,.478,sn,oe),t.part("tube",0,0,.212,.413,.116,.413,Rt,oe);for(const n of[-1,1]){const s=n*.108;t.part("tube",s,0,.306,.184,.192,.184,_c,oe),t.part("tube",s,0,e-.038,.161,.076,.161,Fr,oe)}break;case"hammer":t.part("bevel",0,0,.129,.443,.322,.443,sn,-oe),t.part("tube",0,0,.225,.485,.194,.485,no,oe),t.part("tube",0,0,.324,.41,.052,.41,sn,oe),t.part("tube",0,0,e-.016,.328,.032,.328,Se,oe);for(const n of[-1,1])t.box(n*.236,0,.17,.066,.148,.33,_c)}}class Sb{group=new Re;upper=we(_b);lower=we(Mb);boots=[we(qd),we(qd)];arm=we(yb);heads=Ir.map(t=>we(e=>bb(t,e)));mount=new Re;constructor(){this.group.name="Breakwater • municipal response rig",this.lower.name="Vector drive",this.upper.name="Pilot cab and pulse unit",this.mount.name="Pressure arm",this.group.add(this.upper,this.lower,this.mount),this.lower.add(...this.boots),this.mount.add(this.arm,...this.heads),this.mount.position.set(Sp,wp,Ep),this.heads.forEach((t,e)=>{t.name=Ir[e],t.visible=e===0})}pose(t,e,n,s){const r=!s&&t.gliding,o=r?Math.min(1,Math.hypot(t.glideVelocity.x,t.glideVelocity.z)/Os):0,a=n||r?0:e,c=r&&!n?.185*o:0,l=r?Ap(t)-this.group.rotation.y:0;this.lower.rotation.y=l,this.upper.rotation.set(c*Math.cos(l),0,-c*Math.sin(l)+.035*a),this.upper.position.set(0,Math.abs(a)*.048,0);for(let h=0;h<2;h++){const d=h?1:-1,u=this.boots[h];u.position.set(d*.203,.448+Math.max(0,a*d)*.093,r?-.14*o-d*.085:0),u.rotation.x=a*d*.46+c}for(let h=0;h<this.heads.length;h++)this.heads[h].visible=Ir[h]===t.nozzle}}const wb=[16770771,11527391,16762810,13289983,16772005,12179455,16777215,15188695],Eb=Qs(0,.5,16),Tb=Qs(.453,.5,32),Ab=Qs(0,.5,4),Yd=new Mn(1,1),Cb={clerk:1.28,courier:1.19,sludge:1.06,dozer:1.25,inspector:1.54,drone:1.93,replicator:1.6,permit:2.45,fund:2.42,market:2.66,developer:3.13};function gn(i,t){const{geometry:e,material:n}=we(i),s=new rn(e,n,t);return s.count=0,s.instanceMatrix.setUsage(De),s.frustumCulled=!1,s}function Zd(i,t){const e=Object.keys(i),n={};for(const s of e)n[s]=gn(i[s],t);return n}class Rb{group=new Re;brush=new ne;tint=new It;back;bars;count=0;constructor(t){const e=new Ne({depthWrite:!1});this.back=new rn(Yd,e,Ze+Nt*Ie),this.bars=new rn(Yd,e,this.back.instanceMatrix.count);for(const n of[this.back,this.bars])n.count=0,n.instanceMatrix.setUsage(De),n.frustumCulled=!1,this.group.add(n);this.back.renderOrder=5,this.bars.renderOrder=6,this.brush.quaternion.copy(t)}put(t,e,n,s,r,o){const a=this.count++;this.brush.position.set(t,e,n),this.brush.scale.set(s,.109,1),this.brush.updateMatrix(),this.back.setMatrixAt(a,this.brush.matrix),this.back.setColorAt(a,this.tint.setHex(Pt));const c=(s-.064)*r;this.brush.position.set(t-(s-.064-c)/2,e+.011,n+.011),this.brush.scale.set(c,.061,1),this.brush.updateMatrix(),this.bars.setMatrixAt(a,this.brush.matrix),this.bars.setColorAt(a,this.tint.setHex(o))}show(){if(this.back.count=this.bars.count=this.count,this.count=0,!!this.back.count)for(const t of[this.back,this.bars])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function Pb(i){const t=new ee([0,-.18,0,.21,.03,0,-.21,.03,0,-.15,.12,0,.15,.12,0,0,-.025,0],3),e=new Ee;e.setAttribute("position",t);const n=new Ne({color:12185087,side:$e,depthTest:!1,depthWrite:!1}),s=new de(e,n);return s.quaternion.copy(i),s.renderOrder=10,s}const Lb={permit:16755817,fund:16768900,market:16745585,developer:16172889,drone:14455228};class Ib{rings=new li(Ze*2,.88,5,Tb);marks=new li(Ze*8,.86,5);ringCount=0;markCount=0;put(t,e){if(t.windup<=0)return;const n=zs[t.kind];if(!n||!t.impact){const{radius:c}=ye[t.kind];this.ring(t,(c+.76)*Rr,t.kind==="courier"?16745817:Rt);return}const s=t.impact,{radius:r}=n,o=Lb[t.kind]??Rt,a=e?.36:t.windup/n.windup;switch(this.ring(s,r,o),t.kind){case"permit":this.frame(s,r*(.53+.1*a),o);break;case"fund":this.ring(s,r*(.53+.28*a),o),this.ticks(s,r*.88,.43,o);break;case"market":this.ring(s,r*(.58+.31*a),o),this.ticks(s,r*.78,r*.44,o);break;case"developer":this.brackets(s,r*.83,o);break;case"drone":this.ring(s,r*(.29+.36*a),o),this.ticks(s,r*.85,.37,o);break}}ring(t,e,n){const s=e*2;this.rings.at(this.ringCount++,t.x,.059,t.z,s,s,n)}mark(t,e,n,s,r){this.marks.at(this.markCount++,t,.067,e,n,s,r)}frame(t,e,n){for(const s of[-e,e])this.mark(t.x+s,t.z,.12,e*2,n),this.mark(t.x,t.z+s,e*2,.12,n)}ticks(t,e,n,s){for(const r of[-e,e])this.mark(t.x+r,t.z,n,.108,s),this.mark(t.x,t.z+r,.108,n,s)}brackets(t,e,n){for(const s of[-1,1])for(const r of[-1,1])this.mark(t.x+s*e,t.z+r*(e-.23),.13,.57,n),this.mark(t.x+s*(e-.23),t.z+r*e,.57,.13,n)}show(){this.rings.show(this.ringCount),this.marks.show(this.markCount),this.ringCount=this.markCount=0}}class Db{permit=gn(jy,Ze);fund=gn(Ky,Ze);market=gn(Jy,Ze);boom=gn(Qy,Ze);cable=gn(tb,Ze);hook=gn(eb,Ze);meshes=[this.permit,this.fund,this.market,this.boom,this.cable,this.hook];joint=new ne;put(t,e,n,s,r){const{kind:o,windup:a,impact:c}=t,l=zs[o];if(!l||o==="drone")return;const h=t.threat?.duration??(c?l.windup:ff(o)),d=a>0?Math.max(0,1-a/h):0,u=Vn(0,.7,d),f=Vn(.82,1,d);switch(this.joint.rotation.set(0,n,0,"YXZ"),this.joint.scale.set(1,1,1),this.joint.position.set(t.x,e,t.z),o){case"permit":this.joint.position.y+=u*.22-f*.78,this.write(this.permit,r);break;case"market":this.joint.position.y+=t.open?.43:u*.26-f*.72,this.write(this.market,r);break;case"fund":{const g=.85+u*.16;this.joint.position.x+=Math.sin(n)*g,this.joint.position.y+=1.05,this.joint.position.z+=Math.cos(n)*g,this.joint.rotation.z=s?0:d*d*4.5,this.write(this.fund,r);break}case"developer":this.crane(t,e,n,c,u,r);break}}crane(t,e,n,s,r,o){const a=s?Math.max(.95,Math.hypot(s.x-t.x,s.z-t.z)):1.55,c=s?.52-r*.15:.63,l=.31+r*.79,h=e+1.4;this.joint.position.y=h,this.joint.rotation.x=-c,this.joint.scale.z=a/Math.cos(c),this.write(this.boom,o),this.joint.position.set(t.x+Math.sin(n)*a,h+Math.tan(c)*a,t.z+Math.cos(n)*a),this.joint.rotation.x=0,this.joint.scale.set(1,l,1),this.write(this.cable,o),this.joint.position.y-=l,this.joint.scale.y=1,this.write(this.hook,o)}write(t,e){const n=t.count++;this.joint.updateMatrix(),t.setMatrixAt(n,this.joint.matrix),t.setColorAt(n,e)}}function kb(i,t){const e=i.gates.reduce((n,s)=>s.x<n.x?s:n).z;for(const n of[0,-1,1,-2,2]){const s=e+n,r=Bt(.5-Nt/2,s);let o=r;for(;o<r+Nt;){const{ground:a,solid:c}=i.tiles[o];if(c||t.has(o)||a!=="road"&&a!=="rail")break;o++}if(o===r+Nt)return s}return e}function Ub({player:i,map:t,deployables:e}){const n=new Map;for(const f of e)n.set(Bt(f.x,f.z),f.kind);const s=kb(t,n),r=f=>{const g=n.get(f);return t.tiles[f].solid||g==="barrier"||g==="planter"},o=new Ns;for(let f=0;f<t.tiles.length;f++)t.tiles[f].z===s&&!r(f)&&o.seed(f,0);o.fill(r);const a=[i];let c=Bt(i.x,i.z);for(;o.distance[c]>1;)c=o.next(c),a.push(t.tiles[c]);const l=o.distance[c]>=0?t.tiles[o.next(c)]:{x:i.x},h=a[a.length-1].z<=s?1:-1;a.push({x:l.x,z:s-.95*h}),a.push({x:l.x,z:s-.28*h});let d=0;for(let f=1;f<a.length;f++)d+=Math.hypot(a[f].x-a[f-1].x,a[f].z-a[f-1].z);const u={x:l.x+h*.34,z:s};return{points:a,length:d,stop:u,facing:h*Math.PI/2,direction:h}}const $d=Nt/2+9.5;class zb{group=new Re;passenger=new ne;aboard=!1;travel=0;hatch=we(sb);wheels=gn(rb,4);axle=new ne;route;duration=0;constructor(){this.group.add(we(ib),this.hatch,this.wheels),this.turnWheels(0)}update(t,e){const n=t.phase==="defeat";if(!n&&t.phase!=="eviction"){this.group.visible=!1,this.route=void 0,this.aboard=!1,this.travel=0;return}this.route||(this.route=Ub(t),this.duration=t.timer);const s=this.route,r=n?1-t.timer/this.duration:t.stamp,o=Vn(n?.03:.33,n?.48:.64,r),a=Vn(n?.68:.79,.99,r),c=Vn(n?.42:.58,n?.51:.66,r),l=Vn(n?.61:.73,n?.68:.79,r),h=c*(1-l),d=s.direction,u=-d*$d,f=d*$d,g=kn.lerp(u,s.stop.x,o)+(f-s.stop.x)*a;this.group.position.set(g,0,s.stop.z),this.group.rotation.y=s.facing,this.group.visible=o>0&&a<1,this.hatch.position.set(h*.11,0,h*-.66),this.turnWheels(e?0:Math.abs(g-u)/.265);const x=Vn(n?.07:.35,n?.62:.74,r);this.travel=x*s.length,this.aboard=x>=1,this.followPath(s,this.travel),this.passenger.position.y=Vn(.91,1,x)*.24}turnWheels(t){if(this.wheels.count&&this.axle.rotation.x===t)return;this.axle.rotation.x=t;let e=0;for(const n of[-.56,.56])for(const s of[-.85,.85])this.axle.position.set(n,.272,s),this.axle.updateMatrix(),this.wheels.setMatrixAt(e++,this.axle.matrix);this.wheels.count=e,this.wheels.instanceMatrix.needsUpdate=!0}followPath(t,e){const{points:n}=t;for(let s=1;s<n.length;s++){const r=n[s-1],o=n[s],a=o.x-r.x,c=o.z-r.z,l=Math.hypot(a,c);if(e>l&&s<n.length-1){e-=l;continue}const h=l>0?Math.min(1,e/l):1;this.passenger.position.set(r.x+a*h,0,r.z+c*h),this.passenger.rotation.y=Math.atan2(a,c);break}}}class Nb{group=new Re;rig=new Sb;worker=this.rig.group;badge;transport=new zb;perfume=we(t=>{t.part("bevel",0,.27,0,.39,.5,.28,Ei),t.box(0,.29,.14,.25,.235,.027,jt),t.box(0,.325,.16,.15,.038,.015,Ei),t.box(0,.254,.16,.09,.021,.015,Pt),t.part("tube",0,.55,0,.155,.13,.155,Rt),t.box(0,.64,0,.16,.13,.155,Pt)});scrap=[gn(t=>{t.part("tube",0,0,0,.85,.53,.85,7501950),t.part("tube",0,.28,0,.43,.13,.43,15790315)},Pr),gn(t=>{t.part("bevel",0,0,0,1.19,.13,.88,16777215),t.part("box",.02,.135,.32,.91,.19,.15,10661299,-.26,0,-.14),t.box(-.31,.098,-.14,.14,.09,.14,15194555),t.box(.29,.098,-.14,.14,.09,.14,15194555)},Pr),gn(t=>{t.part("bevel",0,0,0,.78,.43,.82,6976128);for(const e of[-.25,0,.25])t.part("box",e,.21,.24,.16,.31,.46,15194555,.47,0,e*.9);t.box(0,.045,-.41,.64,.12,.12,4409685)},Pr)];enemies=Zd(_p,Ze);mast=gn(t=>{t.box(0,.1,0,.046,.32,.046,Pt),t.part("bevel",0,.29,0,.18,.13,.18,Rt)},Ze);fins=gn(t=>{for(const e of[-1,1])t.part("box",e*.14,.055,0,.075,.25,.22,10674390,-.32,0,e*-.22)},Ze);defenses=Zd(nb,Nt*Ie);instances=[...Object.values(this.enemies),...Object.values(this.defenses),this.mast,this.fins];tools=new Db;brush=new ne;shade=new It;stunned=new It(5566666);oxide=new It(15557921);damp=new It(Se);bars;shadows=new li(Ze+2,.28,1,Eb);danger=new Ib;cursor=new li(15,.86,5);symbols=new li(4,.94,6,Ab);buildMarks=new li(Tf,.78,5,Qs(.36,.5,4));ghostMaterial=new Ne({transparent:!0,opacity:.43,depthWrite:!1});ghost;constructor(t){this.badge=Pb(t),this.bars=new Rb(t),this.ghost=new de(this.defenses.planter.geometry,this.ghostMaterial),this.ghost.renderOrder=7,this.group.add(this.worker,this.badge,this.transport.group,this.perfume,this.ghost,this.bars.group),this.group.add(this.cursor.mesh,this.symbols.mesh,this.shadows.mesh,this.buildMarks.mesh),this.group.add(this.danger.rings.mesh,this.danger.marks.mesh),this.group.add(...this.instances,...this.tools.meshes,...this.scrap)}animateWorker(t,e,n){const{player:s,phase:r}=t,o=r==="eviction"||r==="defeat",a=this.transport;a.update(t,n);let c=s.moving?Math.sin(e*16):0;o&&!a.aboard&&(c=Math.sin(a.travel*7.5)),o?(this.worker.position.copy(a.passenger.position),this.worker.rotation.y=a.passenger.rotation.y):(ks(this.worker,s),this.worker.rotation.y=Th(s)),this.worker.rotation.x=!n&&r==="defeat"?.12:0,this.worker.visible=r!=="summary"&&!a.aboard,this.badge.visible=!o&&this.worker.visible,ks(this.badge,s,1.88),this.badge.material.color.setHex(s.hurt>0?16165257:11529471),this.rig.pose(s,c,n,o)}shapeEnemy(t,e,n){const s=this.enemies[t.kind],r=s.count++,a=(n?0:e)*8+t.id*2.39,{mass:c}=ye[t.kind];let l=c>3?.017:.036;const h=t.kind==="sludge";t.kind==="drone"?l=t.windup>0?1:.96+Math.sin(a*.71)*.13:h?l=n?.018:.018+Math.sin(a*1.47)*.008:l*=1+Math.sin(a),this.brush.position.set(t.x,l,t.z);const d=t.impact?Math.atan2(t.impact.x-t.x,t.impact.z-t.z):t.facing,u=n||c>=7?0:Math.sin(a)*(h?.015:.038/c);this.brush.rotation.set(0,d,u);const f=t.livery,g=t.airdropped?.76:1,x=c>3?1:.91+(f>>3&7)*.025,m=c>3?1:.93+(f>>6&7)*.022;if(this.brush.scale.set(x*g,m*g,g),this.brush.updateMatrix(),s.setMatrixAt(r,this.brush.matrix),this.shade.setHex(wb[f&7]).lerp(this.damp,t.wet*.46),t.corrosion&&this.shade.lerp(this.oxide,.82*zc(t.corrosion)),t.stun&&this.shade.lerp(this.stunned,.74),s.setColorAt(r,this.shade),this.tools.put(t,l,d,n,this.shade),t.kind==="clerk"||t.kind==="courier"||t.kind==="inspector"){const p=f>>9&3;if(p>1)return;const M=p===0?this.mast:this.fins,v=t.kind==="clerk"?.98:t.kind==="courier"?.62:1.32;this.brush.translateY(v*m*g),this.brush.translateZ(-.1*g),this.brush.updateMatrix(),M.setMatrixAt(M.count++,this.brush.matrix)}}drawFleet(t,e,n){for(const o of this.instances)o.count=0;for(const o of this.tools.meshes)o.count=0;let s=0;if(this.worker.visible){const{x:o,z:a}=this.worker.position;this.shadows.at(s++,o,.051,a+.1,1.29,.925,Pt)}if(this.transport.group.visible){const{position:{x:o,z:a},rotation:{y:c}}=this.transport.group;this.shadows.at(s++,o,.031,a,1.55,2.64,Pt,c)}const r=t.phase==="combat";for(const o of t.enemies){this.shapeEnemy(o,e,n||!r);const{radius:a,mass:c}=ye[o.kind],l=o.airdropped?.76:1;if(this.shadows.at(s++,o.x+.08,.045,o.z+.12,a*2.37*l,a*1.8*l,Pt),r&&this.danger.put(o,n),o.hp===o.capacity&&c<7)continue;const h=Cb[o.kind]*l;this.bars.put(o.x,h,o.z,a*2.4,o.hp/o.capacity,zc(o.corrosion)>0?15557921:o.wet>.45?Se:15767913)}this.danger.show(),this.shadows.show(s);for(const o of t.deployables){const a=this.defenses[o.kind];this.brush.position.set(o.x,0,o.z),this.brush.rotation.set(0,0,0),this.brush.scale.set(1,1,1),this.brush.updateMatrix(),a.setMatrixAt(a.count++,this.brush.matrix),o.hp<o.capacity&&this.bars.put(o.x,1,o.z,.83,o.hp/o.capacity,Rt)}this.bars.show(),this.uploadFleet(this.instances),this.uploadFleet(this.tools.meshes)}uploadFleet(t){for(const e of t)e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}feedback(t,e,n,s){const{build:r,player:o,phase:a,pickup:c}=t,l=s?.preview;let h=0;for(const g of s?.suggestions??[]){if(l?.at.x===g.x&&l.at.z===g.z)continue;const x=.56;this.buildMarks.at(h++,g.x,.06,g.z,x,x,2592360,Math.PI/4)}this.buildMarks.show(h);let d=0,u=0;this.ghost.visible=!1;const f=a==="prep"||a==="combat";if(f&&c){const g=n?.21:.21+Math.sin(e*4)*.11;ks(this.perfume,c,g),this.perfume.rotation.y=n?.43:e*1.7,this.symbols.at(u++,c.x,.06,c.z,.86,.86,Rt)}if(this.perfume.visible=f&&!!c,l&&r){const{x:g,z:x}=l.at,m=l.valid?9757865:15560292;this.ghost.visible=!0,this.ghost.geometry=this.defenses[r].geometry,this.ghostMaterial.color.setHex(m),this.ghostMaterial.depthTest=l.valid,ks(this.ghost,l.at,.031);for(const p of[-.47,.47])this.cursor.at(d++,g+p,.065,x,.045,.94,m),this.cursor.at(d++,g,.066,x+p,.94,.045,m);l.valid||(this.cursor.at(d++,g,.069,x,.049,.84,m,Math.PI/4),this.cursor.at(d++,g,.07,x,.049,.84,m,-Math.PI/4))}else if(f&&!r){const{x:g,z:x}=o.aim,m=Math.hypot(g-o.x,x-o.z);if(m>.8&&Math.abs(g)<Nt/2&&Math.abs(x)<Ie/2){const p=o.spraying?Se:xn;for(const M of[-.26,.26])this.cursor.at(d++,g+M,.082,x,.19,.035,p),this.cursor.at(d++,g,.082,x+M,.035,.19,p);this.symbols.at(u++,g,.084,x,.104,.104,jt)}if(m>.14){const p=(g-o.x)/m,M=(x-o.z)/m,v=Math.min(m,.98);this.symbols.at(u++,o.x+v*p,.067,o.z+v*M,.27,.34,Se,Math.atan2(p,M))}}this.cursor.show(d),this.symbols.show(u)}draw(t,e,n,s){this.animateWorker(t,e,n),this.drawFleet(t,e,n);for(const r of this.scrap)r.count=0;for(const r of t.scrap?.parts??[]){if(n&&r.shape!==1)continue;const o=this.scrap[r.shape],a=o.count++,c=Math.min(1,(r.life-r.age)*2.8);this.brush.scale.setScalar(r.size*c),n?(this.brush.position.set(r.originX,.08,r.originZ),this.brush.rotation.set(0,r.originX*3,0)):(this.brush.position.set(r.x,r.y,r.z),this.brush.rotation.set(r.angle,r.angle*.6,r.angle*.33)),this.brush.updateMatrix(),o.setMatrixAt(a,this.brush.matrix),o.setColorAt(a,this.shade.setHex(r.color))}this.uploadFleet(this.scrap),this.feedback(t,e,n,s)}}function Fb(i,t,e){const n=e==="west"?-1:1;function s(r,o,a,c,l,h,d){e!=="south"?i.box(n*(t-a),o,r-.5,h,l,c,d):i.box(r+.5,o,t-a,c,l,h,d)}s(0,-.238,2.2,4.2,.496,4.6,4215386);for(let r=0;r<14;r++)s(0,.012,.07+r*.32,4.16,.004,.3,r%2?8885132:8227721);s(0,.016,.06,4.18,.004,.24,Pt);for(let r=-5;r<=5;r++)s(r*.38,.02,.06,.2,.004,.2,Rt);for(const r of[-1,1]){s(r*1.78,.017,2.34,.075,.005,4.2,jt);for(const o of[.34,3.8])s(r*2.08,.14,o,.24,.31,.26,Pt),s(r*2.08,.32,o,.29,.07,.29,Rt);for(let o=0;o<3;o++)s(r*1.22,.018,1+o*.92,.12,.006,.42,jt)}}function Ob(i){for(const[t,e]of[[-15,-12],[-8,-2],[2,9]]){const n=(t+e)/2;i.box(n,-.018,-15.5,e-t,.06,3,3303541);for(let s=t;s<e;s++){for(let r=0;r<3;r++)i.box(s+.5,.017,-16.5+r+me(s,r,7)*.5,.25+me(s,r,11)*.61,.004,.05,r===0?2377557:6399147);for(const r of[-16.95,-14.05])i.box(s+.5,.055,r,.98,.11,.14,7631979),i.box(s+.5,.12,r,.23,.02,.15,s%2?jt:Rt)}}for(const t of[-10,0]){i.box(t,.005,-15.5,4,.02,3.4,5463908);for(let e=0;e<10;e++)i.box(t,.018,-16.94+e*.32,3.77,.005,.04,8491667);for(const e of[-1,1]){i.box(t+e*1.92,.28,-15.5,.08,.08,3.2,He);for(const n of[-17,-15.5,-14])i.box(t+e*1.92,.15,n,.14,.32,.14,Pt),i.box(t+e*1.92,.36,n,.16,.08,.16,Rt)}}}function Bb(i){for(const t of[12.5,18.5]){for(let e=0;e<5;e++){const n=e>=3,s=(n?e-3.5:e-1)*.31,r=n?.436:.166;i.part("tube",11,r,t+s,.31,3.86,.31,8934979,0,0,Math.PI/2);for(const o of[-1,1])i.part("tube",11+o*1.933,r,t+s,.23,.018,.23,15119229,0,0,Math.PI/2)}for(const e of[9.58,12.42])i.box(e,.298,t,.09,.6,.95,Pt);for(const e of[-.16,.16])i.box(11,.59,t+e,3.8,.055,.15,14411495);for(const e of[6,7,8,14,15,16])i.box(e,.016,t,.56,.01,.11,He)}for(let t=0;t<8;t++)i.part("box",6.15+t*1.33,.012,13.3+t*.62,.89,.009,.092,12943927,0,-.436)}function Hb(i,t){const e=_n(t);for(const n of Ls)Fb(i,e,n);t==="europe"&&Ob(i),t==="canada"&&Bb(i)}const Mi=112,Vl=Math.PI*2;function jd(i,t,e){const n=[],s=[],r=[],o=new It;for(const[c,[l,h,d]]of i.entries())for(let u=0;u<Mi;u++){const f=u*Vl/Mi,g=Math.max(0,qi(f,e)+l);if(n.push(g*Math.cos(f),h,g*Math.sin(f)),o.setHex(d).multiplyScalar(.94+.06*me(u,c,24)),s.push(o.r,o.g,o.b),c===0)continue;const x=(c-1)*Mi+u,m=(c-1)*Mi+(u+1)%Mi;r.push(x,m,x+Mi,m,m+Mi,x+Mi)}const a=new Ee;return a.setAttribute("position",new ee(n,3)),a.setAttribute("color",new ee(s,3)),a.setIndex(r),a.computeVertexNormals(),new de(a,t)}const Vb=new Zs({vertexColors:!0});class Gb{group=new Re;time={value:0};seaMaterial=new Ne({vertexColors:!0});beach;sea;constructor(t){const e=_n(t),n=t==="canada";this.beach=jd([[-e-1,-.07,10263426],[-4.42,-.055,n?11912378:10857863],[-4.3,.006,n?9349800:11903360],[-4.16,.007,n?8954538:6582388],[-1.4,.007,n?7901080:5005157],[-1.28,.008,n?12437956:14864293],[-.48,.008,n?12831683:15192739],[.74,-.075,n?12503752:14469279],[1.32,-.36,n?10400172:12891530],[1.85,-.65,n?8494492:9608835]],Vb,t),this.seaMaterial.customProgramCacheKey=()=>`sea-${e}`,this.seaMaterial.onBeforeCompile=s=>{s.uniforms.uSurfClock=this.time,s.vertexShader=`varying vec2 vSea;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSea = position.xz;`),s.fragmentShader=`varying vec2 vSea; uniform float uSurfClock;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
         float a = atan(vSea.y,vSea.x);
         float edge = length(vSea) - (${e.toFixed(1)} + .43*sin(3.*a+.58) + .26*cos(5.*a-.8));
         float crest = sin(edge*5.2 + uSurfClock*1.35 + .35*sin(a*22.+uSurfClock*.5));
         float shoal = smoothstep(.3,1.3,edge)*(1.-smoothstep(2.,5.,edge));
         float breaks = smoothstep(-.45,.35,sin(a*16.+edge)+.68*sin(a*41.-uSurfClock*.35));
         float foam = smoothstep(.72,.97,crest)*shoal*(.2+.63*breaks);
         float rip = sin(vSea.x*2.7 + vSea.y*5.8 + uSurfClock*1.07 + sin(vSea.y*1.7 - vSea.x*.5));
         diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72,.93,.9), foam);
         diffuseColor.rgb += .023*smoothstep(.78,.97,rip)*smoothstep(1.7,4.,edge) * (.5+.5*sin(vSea.x*.78-vSea.y*.81+uSurfClock*.29)); `)},this.sea=jd([[.36,-.49,n?7904155:8436142],[2.4,-.49,n?6853531:6464927],[5,-.49,n?5537421:4357769],[12,-.49,n?4549501:3563380],[155,-.49,n?4549501:3563380]],this.seaMaterial,t),this.group.add(this.sea,this.beach)}update(t,e){this.time.value=e?0:t}dispose(){this.sea.geometry.dispose(),this.beach.geometry.dispose(),this.seaMaterial.dispose()}}function Wb(i,t){const e=_n(t)*2;for(let a=0;a<e;a++){const c=Vl*(a+.5)/e,l=qi(c,t)-2.8,h=l*Math.cos(c),d=l*Math.sin(c);Math.min(Math.abs(h),Math.abs(d))<2.8||t==="europe"&&d<-12&&Math.abs(h)<15||i.part("box",h,.014,d,.88,.008,.075,16767892,0,-c-Math.PI/2)}for(const a of[.48,1.17,2.15,2.82,3.64,4.13,5.09,5.76]){const c=qi(a,t)-.86,l=c*Math.cos(a),h=c*Math.sin(a),d=-a-Math.PI/2,u=Math.sin(a),f=-Math.cos(a);i.part("box",l,.27,h,1.14,.085,.29,9858384,0,d),i.part("box",l-Math.cos(a)*.12,.43,h-Math.sin(a)*.12,1.14,.16,.063,11501657,0,d);for(const g of[-.38,.38])i.part("box",l+g*u,.125,h+g*f,.065,.25,.24,Pt,0,d)}const n=-.81,s=qi(n,t)+2.85,r=Math.cos(n)*s,o=Math.sin(n)*s;i.part("rock",r,-.43,o,2.9,1.33,2.4,8225140,0,.3),i.part("bevel",r,.28,o,1.05,.64,1.05,9799799),i.part("bevel",r,.95,o,.83,.97,.83,jt),i.part("bevel",r,1.59,o,.72,.38,.72,He),i.part("bevel",r,1.96,o,.66,.52,.66,jt),i.part("tube",r,2.26,o,.86,.09,.86,Pt),i.part("tube",r,2.49,o,.5,.42,.5,16762983),i.part("bevel",r,2.76,o,.78,.17,.78,He),i.part("tube",r,2.95,o,.05,.32,.05,Pt);for(let a=0;a<34;a++){const c=Vl*(a+me(a,5,12)*.46)/34,l=qi(c,t)+.48+me(a,3,7)*1.95;if(Math.abs(Math.sin(c)*l+.5)<3.3||Math.sin(c)>0&&Math.abs(Math.cos(c)*l-.5)<3.3)continue;const h=.26+me(a,5,22)*.71;i.part("rock",Math.cos(c)*l,-.36,Math.sin(c)*l,h*1.29,h*.66,h,re(9542026,.8+me(a,3,12)*.36),0,c)}}const Bn=8,Ge=128;function ao(i){const t=i%Bn/Bn,e=1-Math.floor(i/Bn)/Bn,n=4/(Bn*Ge);return[t+n,e-1/Bn+n,t+1/Bn-n,e-n]}const Zo=ao(0);function Xb(i){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function yc(i){const t=Math.round(i);return"rgb("+t+","+t+","+t+")"}function qb(i,t,e){const n=i.createImageData(Ge,Ge);for(let s=0;s<n.data.length;s+=4){const r=s/4%Ge,o=Math.max(0,1-Math.min(Math.abs(r-31),Math.abs(r-94))/18),a=229+(e()-.5)*28-11*o;n.data[s]=n.data[s+1]=n.data[s+2]=a,n.data[s+3]=255}if(i.putImageData(n,0,0),t%4===2){i.strokeStyle="#aaa7a1",i.lineWidth=1.7;let s=18+e()*36,r=18+e()*24;i.beginPath(),i.moveTo(s,r);for(let o=0;o<8;o++)s+=e()*12-2,r+=e()*9+1,i.lineTo(s,r);i.stroke()}if(t===17){i.save(),i.translate(62,64),i.fillStyle="#494e50",i.beginPath(),i.arc(0,0,23,0,Math.PI*2),i.fill(),i.strokeStyle="#f1ead5",i.lineWidth=2,i.beginPath(),i.arc(0,0,21,.15,3.9),i.stroke(),i.fillStyle="#919695",i.beginPath(),i.arc(0,0,17,0,Math.PI*2),i.fill(),i.rotate(-.45);for(let s=-10;s<=10;s+=5){const r=Math.sqrt(140-s*s);i.fillStyle="#41494b",i.fillRect(-r,s,r*2,2.4)}i.restore()}else if(t===18){i.fillStyle="#b7b9b6",i.fillRect(20,33,75,58),i.strokeStyle="#9b9e9a",i.lineWidth=2,i.strokeRect(20,33,75,58),i.strokeStyle="#c9c9c1",i.lineWidth=1.2;for(let s=0;s<13;s++){const r=24+e()*65,o=38+e()*45;i.beginPath(),i.moveTo(r,o),i.lineTo(r+2,o+1),i.stroke()}}}function Yb(i,t,e){i.fillStyle="#9f9e9a",i.fillRect(0,0,Ge,Ge);const n=t?5:2,s=t?41:61,r=Ge-8,o=r/n;for(let a=-1;a<=n;a++)for(let c=-1;c<=Math.ceil(r/s);c++){const l=4+c*s+(a&1)*s/2,h=4+a*o;i.fillStyle=yc(241+e()*13),i.fillRect(l+.8,h+.7,s-1.5,o-1.6),i.fillStyle=yc(215+e()*27),i.fillRect(l+1.8,h+2.1,s-3.2,o-3.7),i.fillStyle=yc(164+e()*17),i.fillRect(l+2,h+o-2.6,s-2.9,1.4)}i.fillStyle="rgba(77,70,62,0.12)";for(let a=0;a<475;a++)i.fillRect(e()*Ge,e()*Ge,1+e()*1.2,1)}function Zb(i,t,e){i.fillStyle=t?"#f5f7f5":"#f1f3eb",i.fillRect(0,0,Ge,Ge);for(let n=0;n<(t?26:84);n++){const s=e()*Ge,r=e()*Ge;i.lineWidth=t?1.8:1,i.strokeStyle=t?"rgba(147,171,185,0.27)":"rgba(80,113,77,0.28)",i.beginPath(),t?(i.moveTo(s,r),i.quadraticCurveTo(s+4,r-2,s+7+e()*7,r-1)):(i.moveTo(s-2,r-2),i.lineTo(s,r+1),i.lineTo(s+1.6,r-3)),i.stroke()}}class $b{material;constructor(){const t=document.createElement("canvas");t.width=t.height=Ge*Bn;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=n.height=Ge;const s=n.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,t.width,t.height);for(let o=1;o<51;o++){const a=Xb(o*8971);o<=18?qb(s,o,a):o<35?Yb(s,o>=27,a):Zb(s,o>=43,a),e.drawImage(n,o%Bn*Ge,Math.floor(o/Bn)*Ge)}const r=new Mh(t);r.colorSpace=nn,r.anisotropy=2,this.material=new Zs({map:r,vertexColors:!0,flatShading:!0})}dispose(){this.material.map?.dispose(),this.material.dispose()}}function jb(i,t){const e=me(i,t,132);return e<.022?17:e>.956?18:1+Math.floor(me(i,t,120)*16)}const Gl=10585708,Kb=4737349,Jb=15717537;function Qb(i,t,e,n){const{x:s,z:r}=t,o=(n==="europe"?27:19)+Math.floor(me(s,r,11)*8);i.tile(s,.002,r,re(e,.98+me(s,r,4)*.07),ao(o))}function Wl(i,t,e,n){const{x:s,z:r,ground:o}=t,a=Math.abs(r)<kc[n].cross||o==="rail";i.tile(s,-.005,r,re(e,.97+me(s,r,4)*.055),ao(jb(s,r)),a);const{avenue:c,cross:l}=kc[n],h=Math.abs(s)<c,d=Math.abs(r)<l;if(o==="rail"){for(const u of[-.25,.25])i.box(s,.008,r+u,1,.011,.075,Kb),i.box(s,.017,r+u,1,.009,.026,11773582);for(const u of[-.31,.29])i.box(s+u,.003,r,.072,.011,.78,6642512)}else if(h&&!d&&s===.5&&Math.floor(r)%2===0){const u=n==="canada"?15778636:15193509;i.box(0,.006,r,.067,.009,.68,u),n==="canada"&&i.box(.13,.006,r,.04,.009,.68,u)}else d&&!h&&r===-.5&&Math.floor(s)%2===0&&i.box(s,.005,0,.61,.009,.057,Jb);if(h&&Math.abs(r)===l+.5)for(const u of[-.32,0,.32])i.box(s+u,.008,r,.14,.01,.54,14866107);if(n==="canada"&&h&&!d&&Math.abs(s)===c-.5){const u=.14+me(s,r,7)*.2;i.box(s+Math.sign(s)*.28,.003,r,u,.012,.98,10663100)}}function tS(i,t,e,n){const{x:s,z:r}=t,o=me(s,r,13),a=n==="canada",c=(a?43:35)+Math.floor(o*8),l=Math.sin(s*.52+r*.28)*.04+Math.cos(r*.64-s*.18)*.025;if(i.tile(s,-.001,r,re(e,.98+l+o*.04),ao(c)),t.solid){a&&rS(i,t);return}if(o<.12){const h=r<0&&Math.abs(s)>12?1.2+o:.33+o;Ma(i,s+.24,r-.18,h,a,o*30)}else if(o>.67)for(let h=0;h<3;h++){const d=s+me(s,r,h+7)*.58-.29,u=r+me(s,r,h+31)*.58-.29;i.part("rock",d,.054,u,.29,.15,.2,a?14739426:re(e,.61+h*.09),0,h)}}function eS(i,{x:t,z:e}){i.box(t,-.039,e,.996,.071,.996,re(Gl,.83+me(t,e,77)*.21));for(const n of[-.24,.24])i.box(t+n,.008,e,.105,.011,.93,re(Gl,.74));me(t,e,78)>.67&&i.part("rock",t-.24,.06,e+.26,.19,.16,.21,7761764)}function nS(i,t){const e=t==="canada";for(const n of[-14.04,-7.9,-3.2,3.9,8.6,14.06])Ma(i,n,-11.39,.87+me(n,-11.39,3)*.53,e,n*2),Ol(i,n+.44,-11.36);for(const n of[-13.7,-5.3,5.75,12.35])Ma(i,n,11.2,.54+me(n,11.2,3)*.28,e,n*3),Ol(i,n+.56,11.47);t==="europe"&&sS(i)}function iS(i){for(const{angle:t,c:e}of[{angle:2.72,c:12807240},{angle:-.35,c:14600350}]){const n=qi(t)+3.5,s=n*Math.cos(t),r=n*Math.sin(t),o=-.41;i.part("bevel",s,o-.11,r,.88,.27,2.21,e,Math.PI,.05),i.part("bevel",s,o+.029,r,.73,.073,1.97,15325366),i.box(s,o+.055,r+.19,.51,.05,.82,8413268),i.box(s,o+.395,r+.17,.044,.7,.047,jt),i.part("ridge",s+.13,o+.167,r+.14,.43,.52,.028,15588290,0,0,-.19);for(let a=0;a<3;a++)i.box(s-.29+a*.29,-.47,r+1.25,.192,.02,.09+a*.06,8497316)}}function sS(i){for(const n of[-.25,.25])i.box(16.8,.04,-2.5+n,3.3,.06,.048,7171162);i.box(16.8,.45,-2.5,2.65,.34,.78,11893563),i.box(16.8,.74,-2.5,2.49,.43,.77,14663035),i.box(16.8,.97,-2.5,2.54,.12,.87,5660244);for(let n=-3;n<=3;n++)i.box(16.8+n*.33,.74,-2.5+.391,.23,.24,.034,4085076),i.box(16.8+n*.33,.57,-2.5+.404,.22,.031,.035,jt);for(const n of[-.82,.82])i.part("tube",16.8+n,.23,-2.5+.22,.27,.61,.27,Pt,Math.PI/2);for(const n of[-.28,.29])i.part("box",16.8+n,1.16,-2.5,.42,.047,.035,Pt,0,0,n>0?-.67:.67);i.box(16.8,1.336,-2.5,.45,.046,.08,Pt)}function rS(i,{x:t,z:e}){for(let n=0;n<3;n++){const s=(n-1)*.31,r=(me(t,e,40+n)-.5)*.41,o=.28+me(t,e,n)*.29,a=re(15003373,.88+n*.055);i.part("rock",t+s,o*.37,e+r,.6,o,.73,a,0,n)}}function oS(i,t){const e=Math.abs(t.x)>Math.abs(t.z),n=Math.sign(e?t.x:t.z),s=t.x+(e?n*.37:0),r=t.z+(e?0:n*.37),o=4.65,a=e?-n*Math.PI/2:n>0?Math.PI:0,c=e?0:1,l=e?1:0;i.part("box",s,.011,r,o,.015,.32,Pt,0,a);for(let h=-6;h<=6;h++){const d=s+c*h*.35,u=r+l*h*.35;i.part("box",d,.022,u,.18,.005,.265,Rt,0,a+.26)}for(const h of[-o*.53,o*.53]){const d=s+c*h,u=r+l*h;i.part("bevel",d,.24,u,.48,.47,.54,Pt),i.box(d,.52,u,.24,.15,.27,12672838),i.box(d,.607,u,.27,.035,.31,Rt)}}function aS(i,{x:t,z:e}){i.part("bevel",t,.13,e,.86,.22,.66,Pt),i.box(t,.5,e,.72,.72,.51,Ei),i.box(t,.82,e,.9,.41,.57,jt),i.box(t,.802,e+.297,.72,.29,.04,Pt),i.box(t,.808,e+.324,.6,.21,.025,7685691),i.box(t-.183,.805,e+.343,.044,.123,.018,jt),i.part("box",t-.111,.808,e+.343,.065,.031,.018,jt,0,0,-.5),i.box(t+.053,.836,e+.343,.169,.021,.018,jt),i.box(t+.02,.779,e+.343,.103,.021,.018,Ei),i.box(t+.28,1.1,e-.1,.031,.22,.031,Pt),i.part("ball",t+.28,1.25,e-.1,.105,.105,.105,Ei),i.box(t,.48,e+.273,.45,.12,.039,jt),i.box(t+.063,.48,e+.3,.21,.024,.018,Ei)}function cS(i,t){const{x:e,z:n,w:s,d:r}=t;for(let o=0;o<14;o++){const a=me(e,n,100+o)-.5,c=me(e,n,200+o)-.5,l=Math.max(.22,.72-Math.hypot(a,c)),h=o%3?9799798:8933705;i.part("rock",e+a*s,l/2,n+c*r,.62,l,.55,h,.35,o*.57)}for(const o of[-.41,.41])i.box(e+o*s,.33,n+r/2,.08,.68,.1,Pt);i.box(e,.53,n+r/2,s*.85,.23,.096,He);for(let o=-3;o<4;o++)i.part("box",e+o*.35,.53,n+r/2+.056,.15,.23,.024,Rt,0,0,-.32)}function lS(i,{x:t,z:e,w:n,d:s}){i.box(t,.041,e,n*.97,.096,s*.97,Gl),i.box(t,.17,e,n*.55,.27,s*.53,9213073);for(const r of[-1,1]){const o=t+r*n*.34;i.box(o,.82,e-s*.32,.12,1.64,.12,He),i.box(o,.82,e+s*.32,.12,1.64,.12,He),i.box(o,1.47,e,.12,.12,s*.69,Rt),i.box(o,.55,e,.12,.12,s*.69,Rt),i.box(o,.18,e+s*.32,.29,.36,.28,Pt)}i.box(t,1.47,e-s*.32,n*.72,.12,.12,Rt),i.box(t,.55,e+s*.32,n*.73,.19,.12,He);for(let r=-3;r<=3;r++)i.part("box",t+r*n*.094,.55,e+s*.32+.065,.1,.17,.022,Rt,0,0,-.3)}function hS(i,t){const e=document.createElement("canvas");e.width=512,e.height=92;const n=e.getContext("2d");n.fillStyle="#263d40",n.fillRect(0,0,512,92),n.fillStyle="#f6eacf",n.fillRect(4,4,504,84),n.fillStyle="#e6ab44",n.fillRect(4,4,79,84),n.fillStyle="#263d40",n.font="bold 43px monospace",n.textBaseline="middle",n.textAlign="center",n.fillText(String(t+1).padStart(2,"0"),44,49),n.textAlign="left",n.font="bold 39px sans-serif",n.fillText(i,100,48,390);const s=new Mh(e);s.colorSpace=nn;const r=new rx(new qf({map:s,depthTest:!1,depthWrite:!1}));return r.renderOrder=8,r.scale.set(3.55,.638,1),r}const Kd=new Mn(1,1),uS=new Ne({color:Pt,depthWrite:!1,depthTest:!1});class dS{group=new Re;original;closed;site;towers;marker;back;fill;constructor(t,e,n,s){this.original=we(o=>{e===2?$y(o,t,n):vp(o,t,n,!0)}),this.closed=we(o=>cS(o,t)),this.site=we(o=>lS(o,t)),this.towers=we(o=>Nl(o,t,e,n==="canada")),this.marker=hS(t.name,e);const r=e===2?1.65:3.16;ks(this.marker,t,r),this.back=new de(Kd,uS),this.fill=new de(Kd,new Ne({color:Rt,depthTest:!1,depthWrite:!1}));for(const o of[this.back,this.fill])o.quaternion.copy(s),ks(o,t,r-.39),o.position.z+=.06;this.back.scale.set(3.55,.17,1),this.fill.scale.set(3.44,.093,1),this.back.renderOrder=8,this.fill.renderOrder=9,this.group.add(this.original,this.closed,this.site,this.towers,this.marker,this.back,this.fill)}update(t,e,n,s,r){const o=Vn(.31,.72,e),a=t.hp>0,c=o>0;this.original.visible=a&&!t.construction&&!c,this.closed.visible=!a&&!t.construction&&!c,this.site.visible=!!t.construction&&!c,this.towers.visible=c,this.towers.scale.y=n?1:.16+o*.84,this.marker.visible=!c&&!s,this.back.visible=this.fill.visible=!c&&!s&&r;const l=Math.max(0,t.hp/t.capacity);this.fill.scale.x=3.44*l,this.fill.position.x=t.x-1.72*(1-l),this.fill.material.color.setHex(l>.55?Rt:l>.25?14909763:He),this.marker.material.color.setHex(t.construction?15907953:a?16777215:13667191)}dispose(){this.original.geometry.dispose(),this.closed.geometry.dispose(),this.site.geometry.dispose(),this.towers.geometry.dispose(),this.marker.material.map?.dispose(),this.marker.material.dispose(),this.fill.material.dispose()}}const fS={road:(i,t,e)=>Wl(i,t,Ti[e].road,e),rail:(i,t,e)=>Wl(i,t,Ti[e].road,e),paving:(i,t,e)=>Qb(i,t,Ti[e].stone,e),garden:(i,t,e)=>tS(i,t,Ti[e].green,e),construction:eS};function pS(i){return we(t=>{Wb(t,i.district),Hb(t,i.district),i.district==="croatia"&&iS(t),nS(t,i.district);const e=_n(i.district)-2.5;for(const n of i.gates)Math.abs(n.x)===e||n.z===e||oS(t,n);aS(t,i.helper)})}const vr=Nt*4;class mS{constructor(t){this.map=t,this.ground=t.tiles.map(n=>n.ground);const e=Math.ceil(t.tiles.length/vr);this.chunks=Array.from({length:e},(n,s)=>this.paintChunk(s)),this.group.add(...this.chunks)}map;group=new Re;ground;chunks;atlas=new $b;update(){const{tiles:t}=this.map;let e=0;for(let n=0;n<t.length;n++){const{ground:s}=t[n];s!==this.ground[n]&&(this.ground[n]=s,e|=1<<Math.floor(n/vr),n+Nt<t.length&&(e|=1<<Math.floor((n+Nt)/vr)))}for(let n=0;e&&n<this.chunks.length;n++){const s=1<<n;if(!(e&s))continue;e^=s;const r=this.chunks[n];r.geometry.dispose(),this.group.remove(r),this.chunks[n]=this.paintChunk(n),this.group.add(this.chunks[n])}}paintChunk(t){const{district:e,tiles:n}=this.map,s=t*vr,r=Math.min(n.length,s+vr),o=new fp(this.atlas.material,[(Zo[0]+Zo[2])/2,(Zo[1]+Zo[3])/2]);for(let a=s;a<r;a++){const c=n[a];if(Jl(c)){const l=Gn(c,e);if(l<0)continue;if(c.ground==="rail"||c.ground==="road"&&l>4.1){Wl(o,c,Ti[e].road,e);continue}const h=e==="canada",d=me(c.x,c.z,67),u=c.ground==="garden"?h?11716285:9873020:c.ground==="road"?h?10202023:12364424:h?12963780:14929056;o.tile(c.x,-.003,c.z,re(u,.97+d*.055),ao((c.ground==="garden"?h?43:35:19)+Math.floor(d*8))),c.ground==="garden"&&d>.976?Ma(o,c.x,c.z,.41+me(c.x,c.z,7)*.33,h,d*20):c.ground==="garden"&&d<.065&&o.part("rock",c.x,.07,c.z,.3,.2,.39,re(u,.8),0,d*32);continue}fS[c.ground](o,c,e),!(c.solid||c.ground!=="construction"||n[a-Nt]?.ground==="construction")&&(a%2===0&&Ol(o,c.x,c.z-.41,!0),o.box(c.x+.25,.07,c.z-.41,.45,.13,.1,13603930))}return o.mesh()}dispose(){for(const t of this.chunks)t.geometry.dispose();this.atlas.dispose()}}class gS{edges;claimed;constructor(t){this.edges=new li(t*2+Nt+Math.ceil(t/Nt),.86,4),this.edges.mesh.name="claimed-ground-boundaries",this.claimed=new Uint8Array(t)}get mesh(){return this.edges.mesh}update(t){let e=!1;for(let r=0;r<t.length;r++){const o=t[r],a=Number(o.claimed&&!o.solid);e||=this.claimed[r]!==a,this.claimed[r]=a}if(!e)return;const n=11900916;let s=0;for(let r=0;r<t.length;r++){if(!this.claimed[r])continue;const{x:o,z:a}=t[r],c=r%Nt;(!c||!this.claimed[r-1])&&this.edges.at(s++,o-.46,.036,a,.072,1,n),(c===Nt-1||!this.claimed[r+1])&&this.edges.at(s++,o+.46,.036,a,.072,1,n),this.claimed[r-Nt]||this.edges.at(s++,o,.036,a-.46,1,.072,n),this.claimed[r+Nt]||this.edges.at(s++,o,.036,a+.46,1,.072,n)}this.edges.show(s)}dispose(){this.edges.dispose()}}let bc;function xS(i){if(!bc){const n=document.createElement("canvas");n.width=n.height=96;const s=n.getContext("2d");s.fillStyle=s.shadowColor="#fff",s.shadowBlur=20,s.fillRect(22,22,52,52),bc=new Mh(n)}const t=[...i.buildings,...i.objectives],e=new li(t.length,.32);e.mesh.material.map=bc;for(let n=0;n<t.length;n++){const{x:s,z:r,w:o,d:a}=t[n];e.at(n,s+.62,.006,r-.47,o*1.96+.61,a*1.88+.52,Pt)}return e.show(t.length),e}const vS=new oo(1),_S=new Ne({color:Se});class MS{constructor(t,e){this.map=t,this.coast=new Gb(t.district),this.scenery=pS(t),this.terrain=new mS(t);const n=t.district==="canada";this.blocks=we(r=>{t.buildings.forEach((o,a)=>{n&&o.style!==1&&o.d>1?Nl(r,o,a,n):vp(r,o,t.district)})}),this.newBlocks=we(r=>t.buildings.forEach((o,a)=>Nl(r,o,a,n))),this.properties=t.objectives.map((r,o)=>new dS(r,o,t.district,e)),this.taps=t.taps.map(r=>[we(o=>Fl(o,r)),we(o=>Fl(o,r,n?"frozen":"closed"))]),this.claims=new gS(t.tiles.length),this.shades=xS(t),t.district==="croatia"&&(this.spray=new rn(vS,_S,6),this.spray.frustumCulled=!1,this.spray.instanceMatrix.setUsage(De),this.group.add(this.spray)),this.supplies=new li(t.taps.length*3+2,1,1),this.group.add(this.scenery,this.coast.group,this.terrain.group,this.blocks,this.newBlocks,this.claims.mesh,this.supplies.mesh,this.shades.mesh);for(const r of this.properties)this.group.add(r.group);for(const r of this.taps)this.group.add(...r);const s=t.taps.length*3;this.supplies.at(s,t.helper.x,.013,t.helper.z,.92,.91,Pt),this.supplies.at(s+1,t.helper.x,.015,t.helper.z,.76,.75,Rt),this.updateTaps()}map;group=new Re;scenery;coast;nextTerrainCheck=0;nextClaimCheck=0;terrain;blocks;newBlocks;properties;spray;pump=new ne;shades;taps;supplies;claims;update(t,e,n,s=!1){const{stamp:r}=t,o=Vn(.42,.83,r);this.blocks.visible=o===0,this.newBlocks.visible=o>0,this.newBlocks.scale.y=n?1:.4+o*.6,this.coast.update(e,n),e>=this.nextTerrainCheck&&(this.terrain.update(),this.nextTerrainCheck=e+.2),e>=this.nextClaimCheck&&(this.claims.update(this.map.tiles),this.nextClaimCheck=e+1/15);for(let a=0;a<this.properties.length;a++)this.properties[a].update(this.map.objectives[a],r,n,s,!t.call||t.call.target===a);this.updateTaps(),this.updateFountain(e,r,n)}updateTaps(){let t=!1;for(let e=0;e<this.taps.length;e++){const[n,s]=this.taps[e],{x:r,z:o,active:a}=this.map.taps[e];if(n.visible===a&&s.visible!==a)continue;n.visible=a,s.visible=!a,t=!0;const c=e*3;this.supplies.at(c,r,.013,o,.96,.96,a?xn:Pt),this.supplies.at(c+1,r,.016,o,.79,.79,a?7515836:12101024),this.supplies.at(c+2,r,.018,o,.66,.66,a?11649978:12240840)}t&&this.supplies.show(this.taps.length*3+2)}updateFountain(t,e,n){if(!this.spray)return;const s=this.map.objectives[2];if(this.spray.visible=!n&&!s.construction&&s.hp>0&&e<=.31,!!this.spray.visible){for(let r=0;r<this.spray.count;r++){const o=(t*1.3+r/this.spray.count)%1,a=r*2.4,c=o*o*.88;this.pump.position.set(s.x+Math.cos(a)*c,.78+Math.sin(o*Math.PI)*.43-.45*o,s.z+Math.sin(a)*c),this.pump.scale.set(.039,.077-.045*o,.039),this.pump.updateMatrix(),this.spray.setMatrixAt(r,this.pump.matrix)}this.spray.instanceMatrix.needsUpdate=!0}}dispose(){this.coast.dispose(),this.scenery.geometry.dispose(),this.terrain.dispose(),this.blocks.geometry.dispose(),this.newBlocks.geometry.dispose();for(const t of this.properties)t.dispose();for(const t of this.taps)for(const e of t)e.geometry.dispose();this.claims.dispose(),this.supplies.dispose(),this.shades.dispose(),this.spray?.dispose()}}class yS{positions=new hn(new Float32Array((ea.length-1)*9),3).setUsage(De);fade={value:0};mesh=new de(new Ee().setAttribute("position",this.positions),new Ke({transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0,uniforms:{fade:this.fade},vertexShader:`
        varying vec2 offset;
        void main() {
          offset = position.xz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 offset;
        uniform float fade;
        void main() {
          float d = length(offset);
          float core = 1. - smoothstep(${Fs.toFixed(1)} - .33, ${Fs.toFixed(1)}, d);
          float crest = 1. - smoothstep(.02, .16, abs(d - ${Fs.toFixed(1)} + .1));
          float edge = smoothstep(${hi.toFixed(1)} - .25, ${hi.toFixed(1)}, d);
          vec3 blue = mix(vec3(.015,.39,.66), vec3(.55,.96,1.), crest + edge);
          gl_FragColor = vec4(blue, fade * (.16 + .28*core + .46*crest + .54*edge));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));constructor(){this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}show(t,e,n){this.mesh.position.set(t.x,.1,t.z),this.fade.value=n?.58:1,this.mesh.visible=!0;for(let s=1;s<e.length;s++){const r=e[s-1],o=e[s],a=r.x-t.x,c=r.z-t.z,l=o.x-t.x,h=o.z-t.z,d=Math.hypot(a,c),u=Math.hypot(l,h),f=Math.abs(d-u)>.5&&(d<ea[s-1].reach-.001||u<ea[s].reach-.001),g=f&&d>u?u/d:1,x=f&&u>d?d/u:1,m=(s-1)*3;this.positions.setXYZ(m+1,a*g,0,c*g),this.positions.setXYZ(m+2,l*x,0,h*x)}this.positions.needsUpdate=!0}draw(t){this.mesh.visible&&(this.fade.value=Math.max(0,this.fade.value-t/.3),this.mesh.visible=this.fade.value>0)}}const Xl=8,Or=5,bS=6,Jd=new Mn(1,1,30,7),SS={narrow:[.8,1,.24,.26],triple:[.88,.91,.35,.43],wide:[.76,.42,.16,.63],rotary:[1.01,.9,1.1,.53],hammer:[2.28,1,.36,1],burst:[2.35,1,.6,.88],thruster:[1.06,1,0,0]},wS=new Ke({transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0,vertexShader:`
    attribute vec4 mouth, tip, stream, style;
    attribute vec2 sweep;
    varying vec3 vNormal, vWorld;
    varying vec2 vJet;
    varying float vDrive;
    varying vec3 vTint;
    void main(){
      float t=mix(stream.x,stream.y,uv.x), theta=uv.y*6.2831853;
      float flow=stream.z;
      vDrive=stream.w;
      vec3 delta=tip.xyz-mouth.xyz;
      vec3 axis=normalize(vec3(delta.x,mix(2.*delta.y*t+.48*(1.-2.*t),delta.y,vDrive),delta.z));
      vec3 side=normalize(vec3(-axis.z,0.,axis.x));
      vec3 crown=normalize(cross(side,axis));
      float arch=t*(1.-t);
      float spiral=t*26.-flow*19.;
      vec3 center=mix(mouth.xyz,tip.xyz,t);
      center.y=mix(mouth.y+delta.y*t*t+.48*arch,center.y,vDrive);
      center.xz+=sweep*arch;
      center+=style.z*arch*(.23*sin(spiral)*side+.13*cos(spiral)*crown);
      vNormal=cos(theta)*side+sin(theta)*crown;
      float width=style.x*mouth.w*(.065+.068*t+.044*t*t);
      width*=1.+(.085+.045*style.z)*sin(spiral+theta*2.)+.07*sin(spiral*1.6-theta*3.);
      if (vDrive>.5) {
        // Straight, tightly tapered propulsion cone; small compression cells instead of hose curl.
        float cell=sin(t*22.-flow*15.);
        width=mouth.w*(.115+.025*sin(t*3.14))*(1.-pow(t,1.3))*(1.+.055*cell);
      }
      // A fan has a flatter ribbon, the hammer a thick knuckled pressure slug.
      vWorld=center+width*(cos(theta)*side/style.y+sin(theta)*crown*style.y);
      vJet=vec2(t,uv.y);
      vTint=vec3(flow,tip.w,style.w);
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
    }`,fragmentShader:`
    varying vec3 vNormal,vWorld,vTint;
    varying vec2 vJet;
    varying float vDrive;
    void main(){
      vec3 eye=normalize(cameraPosition-vWorld);
      vec3 n=normalize(vNormal);
      float rim=pow(1.-abs(dot(eye,n)),2.);
      float veins=sin(vJet.x*49.-vTint.x*32.+vJet.y*12.56637);
      float flash=pow(max(0.,dot(n,normalize(vec3(-.25,.84,.48)+eye))),12.);
      float foam=smoothstep(.72,1.,veins)*smoothstep(.15,.95,vJet.x)*vTint.z;
      vec3 color=mix(vec3(.015,.39,.62),vec3(.69,.98,1.),clamp(.19+rim*.59+flash*.73+foam*.51,0.,1.));
      gl_FragColor=vec4(color,vTint.y*(.69+.24*rim));
      if (vDrive>.5) {
        float t=vJet.x;
        float center=pow(abs(dot(eye,n)),1.6);
        float cell=.15*sin(t*22.-vTint.x*15.);
        float core=smoothstep(.22,.62,center-.42*t+cell);
        vec3 plume=mix(vec3(.012,.33,1.),vec3(.11,.9,1.),center);
        gl_FragColor=vec4(mix(plume,vec3(.91,.995,1.),core),vTint.y*(1.-smoothstep(.72,1.,t)));
      }
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),_r=i=>new ts(new Float32Array(Xl*i),i).setUsage(De);class ES{geo=new ap;mouths=_r(4);tips=_r(4);streams=_r(4);styles=_r(4);sweeps=_r(2);mesh=new de(this.geo,wS);lanes=Array.from({length:Xl},(t,e)=>({x:0,z:0,y:0,ex:0,ez:0,ey:0,lastX:0,lastZ:0,lagX:0,lagZ:0,front:0,tail:0,travel:0,flow:e*.67,width:1,alpha:1,mode:"narrow",seen:!1,alive:!1}));burstTime=0;constructor(){this.geo.setIndex(Jd.index);for(const t of["position","uv"])this.geo.setAttribute(t,Jd.getAttribute(t));this.geo.setAttribute("mouth",this.mouths),this.geo.setAttribute("tip",this.tips),this.geo.setAttribute("stream",this.streams),this.geo.setAttribute("style",this.styles),this.geo.setAttribute("sweep",this.sweeps),this.mesh.name="Traveling water",this.mesh.renderOrder=6,this.mesh.frustumCulled=!1,this.clear()}feed(t,e,n,s,r,o,a,c){const l=this.lanes[t],h=n.x-e.x,d=n.z-e.z,u=Math.hypot(h,d);if(u<.1){l.alive=!1;return}(!l.alive||l.mode!==s||l.tail>0)&&(l.front=l.tail=0,l.lastX=h,l.lastZ=d);const f=c||s==="thruster"?1:-Math.expm1(-a*12.5);l.lastX+=(h-l.lastX)*f,l.lastZ+=(d-l.lastZ)*f;const g=l.lastX-h,x=l.lastZ-d,m=Math.min(1,Math.min(u*.24,1.65)/(Math.hypot(g,x)||1));l.lagX=g*m,l.lagZ=x*m,l.x=e.x,l.y=e.y,l.z=e.z,l.ex=n.x,l.ey=s==="thruster"?e.y-.145:.095,l.ez=n.z,l.mode=s,l.width=r,l.alpha=o,l.travel=Math.max(.052,Math.min(.18,u/(s==="hammer"?75:53))),l.seen=l.alive=!0,t===Or&&(this.burstTime=.18)}draw(t,e){let n=0;for(let s=0;s<Xl;s++){const r=this.lanes[s];if(!r.alive)continue;const o=r.seen||s===Or&&this.burstTime>0;if(r.seen=!1,r.front=s!==Or||e?1:Math.min(1,r.front+t/r.travel),o||(r.tail=e||r.mode==="thruster"?1:Math.min(1,r.tail+t/r.travel)),r.tail>=r.front){r.alive=!1;continue}e||(r.flow=(r.flow+t)%1024),this.mouths.setXYZW(n,r.x,r.y,r.z,r.width),this.tips.setXYZW(n,r.ex,r.ey,r.ez,r.alpha*(1-.58*r.tail)),this.streams.setXYZW(n,r.tail,r.front,r.flow,+(r.mode==="thruster")),this.styles.setXYZW(n,...SS[r.mode]),this.sweeps.setXY(n++,r.lagX,r.lagZ)}this.burstTime=Math.max(0,this.burstTime-t),this.geo.instanceCount=n,this.mesh.visible=n>0,n&&(this.mouths.needsUpdate=this.tips.needsUpdate=this.streams.needsUpdate=this.styles.needsUpdate=this.sweeps.needsUpdate=!0)}clear(){for(const t of this.lanes)t.alive=t.seen=!1;this.burstTime=this.geo.instanceCount=0,this.mesh.visible=!1}}function TS(i,t={x:0,z:0}){const e=-.56+.63*Math.sin(i*.113)+.24*Math.sin(i*.29),n=1.65+.71*Math.sin(i*.47)+.33*Math.sin(i*1.13);return t.x=Math.cos(e)*n,t.z=Math.sin(e)*n,t}const Sc=52;function AS(i,t,e){if(e)return 0;const n=Math.min(1,Math.max(0,(t-24)/72));return Math.round((6+46*Math.max(0,Math.min(1,i))**1.65)*(1-.55*n))}const wc=new Mn(1,1),CS=new Ke({transparent:!0,depthWrite:!1,vertexShader:`
    attribute vec4 centerSize;
    attribute vec4 curl;
    varying vec2 vUV;
    varying vec4 vCurl;
    void main() {
      vUV=uv*2.-1.;
      vCurl=curl;
      vec4 mv=modelViewMatrix*vec4(centerSize.xyz,1.);
      float sn=sin(curl.z), cs=cos(curl.z);
      vec2 card=position.xy*vec2(1.38,.88);
      mv.xy+=mat2(cs,sn,-sn,cs)*card*centerSize.w;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec2 vUV;
    varying vec4 vCurl;
    void main(){
      vec2 q=vUV;
      float seed=vCurl.y, age=vCurl.w;
      q.y+=.13*sin(q.x*4.+seed+age*1.6)+.07*sin(q.x*9.-seed);
      float body=1.-smoothstep(.15,.94,length(q*vec2(1.05,1.35)));
      float billow=1.-smoothstep(.14,.66,length((q-vec2(.24,.18))*vec2(1.,1.4)));
      float wisps=.78+.22*sin(q.x*8.+q.y*3.+seed);
      float alpha=vCurl.x*(body*.68+billow*.32)*wisps;
      if(alpha<.008)discard;
      vec3 tint=mix(vec3(.32,.68,.78),vec3(.86,.95,.97),clamp(.5+.32*q.y+billow*.31,0.,1.));
      gl_FragColor=vec4(tint,alpha);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});class RS{geo=new ap;centers=new ts(new Float32Array(Sc*4),4).setUsage(De);curls=new ts(new Float32Array(Sc*4),4).setUsage(De);mesh=new de(this.geo,CS);puffs=Array.from({length:Sc},()=>({x:0,y:0,z:0,vx:0,vz:0,rise:0,age:0,life:0,size:0,density:0,seed:0}));limit=0;clock=0;serial=0;wind={x:0,z:0};constructor(){this.geo.setIndex(wc.index),this.geo.setAttribute("position",wc.getAttribute("position")),this.geo.setAttribute("uv",wc.getAttribute("uv")),this.geo.setAttribute("centerSize",this.centers),this.geo.setAttribute("curl",this.curls),this.geo.instanceCount=0,this.mesh.name="Downwind spray",this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}configure(t,e,n,s){const r=AS(e,n,s);for(let o=r;o<this.limit;o++)this.puffs[o].life=0;return this.limit=r,this.clock+=t,TS(this.clock,this.wind),r}add(t,e,n,s,r,o){if(!this.limit)return;const a=this.puffs[this.serial++%this.limit],c=Math.random();a.x=t,a.y=e,a.z=n,a.vx=s,a.vz=r,a.rise=o?.47+c*.41:.15+c*.25,a.age=0,a.life=o?1.1+c*.68:.67+c*.4,a.size=o?1.09+c*.58:.56+c*.38,a.density=o?.39:.29,a.seed=Math.random()*6.2831853}draw(t){let e=0;const n=-Math.expm1(-3.1*t);for(let s=0;s<this.limit;s++){const r=this.puffs[s];if(!r.life||(r.age+=t)>=r.life)continue;const o=r.age/r.life;r.vx+=(this.wind.x-r.vx)*n,r.vz+=(this.wind.z-r.vz)*n,r.x+=r.vx*t,r.z+=r.vz*t,r.y+=r.rise*(1-.45*o)*t;const a=r.size*(.42+1.5*o),c=r.density*Math.min(1,o*13)*(1-o)**1.28;this.centers.setXYZW(e,r.x,r.y,r.z,a),this.curls.setXYZW(e++,c,r.seed,.28*Math.sin(r.seed)+o*.16,o)}this.geo.instanceCount=e,this.mesh.visible=e>0,e&&(this.centers.needsUpdate=this.curls.needsUpdate=!0)}clear(){for(const t of this.puffs)t.life=0;this.geo.instanceCount=this.clock=this.serial=this.limit=0,this.mesh.visible=!1}}const oi=6,Hi=Nt*oi,$o=Ie*oi,PS=1/12,LS=new Mn(1,1).rotateX(-Math.PI/2);class IS{coverage=new Uint8Array(Hi*$o);active=[];atlas=new vh(this.coverage,Hi,$o,ro);material=new Ke({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},extent:{value:new lt(Nt,Ie)},time:{value:0}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 p = modelMatrix * vec4(position, 1.);
        vWorld = p.xyz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      uniform sampler2D film;
      uniform vec2 extent;
      uniform float time;
      varying vec3 vWorld;
      void main() {
        vec2 p = vWorld.xz;
        float coverage = texture2D(film, p / extent + .5).r;
        if (coverage < .012) discard;
        // The uneven pavement leaves islands of dry aggregate at the waterline.
        float grain = .5 + .21 * sin(dot(p, vec2(12., 9.))) + .16 * sin(p.x*19.-p.y*11.);
        float flood = smoothstep(.01, .42, coverage - grain*.12);
        // Long, broken sky reflections bend in small crossing wave trains.
        float wave = sin(p.y*18.+p.x*2.-time*2.7) + .5*sin(p.x*15.+p.y*6.+time*1.6);
        float sweep = .5 + .5*sin(p.x*3.1+p.y*.78+wave*.19);
        float glint = smoothstep(.83, .995, sweep) * smoothstep(.04, .63, coverage);
        vec3 eye = normalize(cameraPosition - vWorld);
        float fresnel = pow(1.-clamp(eye.y, 0., 1.), 2.);
        vec3 sky = mix(vec3(.085,.20,.27), vec3(.38,.60,.69), glint + .12*fresnel);
        vec3 ink = mix(vec3(.012,.036,.047), sky, .27 + .65*glint);
        gl_FragColor = vec4(ink, flood*(.41 + .33*coverage));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});mesh=new de(LS,this.material);clock=0;sinceUpload=0;dryRemainder=0;constructor(){this.atlas.magFilter=this.atlas.minFilter=An,this.atlas.generateMipmaps=!1,this.atlas.unpackAlignment=1,this.atlas.needsUpdate=!0,this.mesh.renderOrder=3.5,this.mesh.visible=!1}wet(t,e,n,s){const r=(t+Nt/2)*oi-.5,o=(e+Ie/2)*oi-.5,a=Math.max(1.2,n*oi);for(let c=Math.max(0,Math.ceil(o-a));c<=Math.min($o-1,Math.floor(o+a));c++)for(let l=Math.max(0,Math.ceil(r-a));l<=Math.min(Hi-1,Math.floor(r+a));l++){const h=((l-r)**2+(c-o)**2)/(a*a);if(h>=1)continue;const d=c*Hi+l,u=Math.round(s*(1-h)*(1-h)*255);u&&(this.coverage[d]||this.active.push(d),this.coverage[d]=Math.min(255,this.coverage[d]+u))}}draw(t,e){if(!this.active.length||(e||(this.clock+=t),this.material.uniforms.time.value=this.clock,this.sinceUpload+=t,this.mesh.visible&&this.sinceUpload<PS))return;const n=this.sinceUpload*13+this.dryRemainder,s=Math.floor(n);this.dryRemainder=n-s,this.sinceUpload=0;let r=Hi,o=-1,a=$o,c=-1,l=0;for(const h of this.active){if(this.coverage[h]=Math.max(0,this.coverage[h]-s),!this.coverage[h])continue;this.active[l++]=h;const d=h%Hi,u=Math.floor(h/Hi);r=Math.min(r,d),o=Math.max(o,d),a=Math.min(a,u),c=Math.max(c,u)}this.active.length=l,this.mesh.visible=l>0,l&&(this.mesh.position.set((r+o+1)/(2*oi)-Nt/2,.034,(a+c+1)/(2*oi)-Ie/2),this.mesh.scale.set((o-r+3)/oi,1,(c-a+3)/oi),this.atlas.needsUpdate=!0)}clear(){this.coverage.fill(0),this.active.length=0,this.sinceUpload=this.dryRemainder=this.clock=0,this.mesh.visible=!1}}const ql=144,Cp=12,Yl=29,Zl=24,$l=8,Qd=ql+Cp+Yl+Zl+$l,Mr=Math.PI*2,tf=new D(1,0,0),DS=new Mn(1,1),kS=new Ke({transparent:!0,depthWrite:!1,vertexShader:`
    attribute vec4 wreckFx;
    varying vec2 vLocal;
    varying vec4 vFx;
    void main() {
      vec4 center = modelViewMatrix * instanceMatrix[3];
      vec3 velocity = (modelViewMatrix * vec4(instanceMatrix[0].xyz, 0.)).xyz;
      bool arc = wreckFx.x > 2.5 && wreckFx.x < 3.5;
      vec2 right = wreckFx.x < .5 || arc ? normalize(velocity.xy + vec2(.0001,0.)) : vec2(1.,0.);
      vec2 up = vec2(-right.y, right.x);
      float span = arc ? length(velocity.xy) : length(instanceMatrix[0].xyz);
      center.xy += position.x * right * span
                + position.y * up * length(instanceMatrix[1].xyz);
      vLocal = uv * 2. - 1.;
      vFx = wreckFx;
      gl_Position = projectionMatrix * center;
    }`,fragmentShader:`
    varying vec2 vLocal;
    varying vec4 vFx;
    void main() {
      vec2 p = vLocal;
      float r = length(p);
      vec3 tint;
      float alpha;
      if(vFx.x < .5) {
        float head = smoothstep(-.75,.6,p.x);
        float taper = .20 + .75 * head;
        float body = 1. - smoothstep(.16,1.,abs(p.y) / taper);
        alpha = body * smoothstep(-1.,-.51,p.x) * (1.-smoothstep(.72,1.,p.x));
        tint = mix(vec3(1.,.165,.017),vec3(1.,.84,.32),head * head);
      } else if(vFx.x < 1.5) {
        float flare = min(abs(p.x),abs(p.y))*2.2 + max(abs(p.x),abs(p.y))*.92;
        float star = 1.-smoothstep(.11,.9,flare);
        float glow = (1.-smoothstep(.09,.92,r))*.62;
        alpha = max(star,glow);
        tint = mix(vec3(1.,.26,.035),vec3(1.,.91,.56),1.-smoothstep(.08,.72,r));
      } else if(vFx.x < 2.5) {
        float lobes = .055 * sin(p.x*11.+p.y*9.+vFx.w*6.28) + .043 * sin(p.y*18.-p.x*7.);
        float edge = r + lobes;
        alpha = 1. - smoothstep(.09,.98,edge);
        tint = mix(vec3(.20,.17,.16), vec3(.50,.40,.31),smoothstep(.06,.9,edge));
      } else if(vFx.x < 3.5) {
        // Piecewise angular folds make a compact, forked electric arc. The
        // endpoints are fixed to two world-space contacts, not random UV jitter.
        float phase = vFx.w * 19. + floor(vFx.z * 3.);
        float u = p.x * 4.6 + phase;
        float tooth = abs(fract(u) * 2. - 1.) - .5;
        float bend = (tooth * .81 + .17 * sin(u * 3.9)) * (1.-p.x*p.x);
        float d = abs(p.y - bend);
        float branch = abs(p.y - bend + .44*(p.x+.45));
        float wire = 1.-smoothstep(.035,.145,d);
        float fringe = 1.-smoothstep(.10,.52,d);
        float fork = (1.-smoothstep(.03,.13,branch)) * smoothstep(-.46,-.2,p.x)
                   * (1.-smoothstep(.36,.86,p.x));
        alpha = (1.-smoothstep(.89,1.,abs(p.x))) * max(max(wire,fringe*.51),fork*.7);
        tint = mix(vec3(.04,.44,1.),vec3(.69,1.,1.),wire);
      } else {
        float edge = r + .042*sin(atan(p.y,p.x)*10. + vFx.w*6.28);
        float shell = 1.-smoothstep(.045,.18,abs(edge-.71));
        float boil = (1.-smoothstep(.1,.69,edge)) * (1.-vFx.z);
        alpha = max(shell,boil*.8);
        tint = mix(vec3(.93,.07,.012),vec3(1.,.55,.18),shell);
      }
      gl_FragColor = vec4(tint, alpha * vFx.y);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function yr(i){return{type:i,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:1,life:0,size:0,seed:0}}class US{brush=new ne;axis=new D;geometry=DS.clone();params=new ts(new Float32Array(Qd*4),4).setUsage(De);mesh=new rn(this.geometry,kS,Qd);sparks=Array.from({length:ql},()=>yr(0));cores=Array.from({length:Cp},()=>yr(1));smoke=Array.from({length:Yl},()=>yr(2));arcs=Array.from({length:Zl},()=>yr(3));rings=Array.from({length:$l},()=>yr(4));arc=0;ring=0;spark=0;core=0;puff=0;rng=45021;active=!1;wasReduced=!1;constructor(){this.geometry.setAttribute("wreckFx",this.params),this.mesh.name="robot-impact-effects",this.mesh.count=0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(De),this.mesh.renderOrder=5}roll(){return this.rng=Math.imul(this.rng,1664525)+1013904223>>>0,this.rng/4294967296}fill(t,e,n,s,r,o,a=0,c=0,l=0){t.x=e,t.y=n,t.z=s,t.age=0,t.life=r,t.size=o,t.vx=a,t.vy=c,t.vz=l,t.seed=this.roll()}discharge(t,e,n,s,r){const{at:o}=t;let a,c=2.9**2;for(const d of this.cores){if(d.age>=d.life)continue;const u=(o.x-d.x)**2+(o.z-d.z)**2;u<c&&u>.4**2&&(c=u,a=d)}const l=1+ +(s>=.55)+Number(r&&s>=.8),h=t.from?n:this.roll()*Mr;for(let d=0;d<l;d++){const u=d===0&&a,f=h+(t.from?(this.roll()-.5)*2.2:d*Mr/l),g=.8+this.roll()*(r?1.1:.68),x=u?u.x-o.x:Math.cos(f)*g,m=u?u.y-e:this.roll()*.89-.26,p=u?u.z-o.z:Math.sin(f)*g;this.fill(this.arcs[this.arc++%Math.round(4+(Zl-4)*s)],o.x+x/2,e+m/2,o.z+p/2,.2+this.roll()*.08,.54+g*.14,x,m,p)}r&&this.fill(this.rings[this.ring++%Math.round(2+($l-2)*s)],o.x,e,o.z,.29,1.85+s*.52)}burst(t,e,n){const{at:s,kind:r,from:o,strength:a}=t,c=r==="stamp",l=r==="ram"||r==="shutdown"&&!!o,h=t.streak??0,d=h>=20?3:h>=10?2:h>=3?1:0,u=c?1.32:l?.88+(a??1)*.32:1,f=c?.19:l?.46:.55,g=o?Math.atan2(s.z-o.z,s.x-o.x):0;if(!n){d>=2&&this.discharge(t,f,g,e,d===3),this.fill(this.cores[this.core++%Math.round(6+6*e)],s.x,f,s.z,.14,(.95+d*.22)*u);const m=Math.round((l||c?8:5)+(l||c?10:9)*e+d*(1+4*e)),p=this.roll()*Mr;for(let M=0;M<m;M++){const v=l&&o?g+(this.roll()-.5)*1.95:p+Mr*(M+this.roll()*.63)/m,_=u*(2.5+d*.52+this.roll()*5.6),E=Math.cos(v)*_,T=Math.sin(v)*_;this.fill(this.sparks[this.spark++%Math.round(52+(ql-52)*e)],s.x+.028*E,f+this.roll()*.17,s.z+.028*T,.17+this.roll()*.31,.076+this.roll()*.078,E,1.3+this.roll()*4.1,T)}}const x=n?1:Math.round(1.5+e*(c?3.2:1.6));for(let m=0;m<x;m++){const p=m*Mr/x+this.roll()*.92,M=Math.cos(p)*u,v=Math.sin(p)*u;this.fill(this.smoke[this.puff++%Math.round(12+(Yl-12)*e)],s.x+M*.24,f*.76,s.z+v*.24,n?.31:.41+this.roll()*.23,.66*u,n?0:M*.92,n?0:.65+this.roll()*.34,n?0:v*.92)}this.active=!0}draw(t,e,n,s){if(n&&!this.wasReduced&&this.clear(),this.wasReduced=n,t.length){let o=0,a=0;for(const l of t){if(o>=3)break;l.lethalRam||l.kind!=="ram"&&!(l.kind==="stamp"&&l.strength!==void 0)||(this.burst(l,s,n),o++)}const c=Math.round(3+s*4);for(let l=t.length-1;l>=0&&a<c;l--){const h=t[l];h.kind==="shutdown"&&(this.burst(h,s,n),a++)}}if(!this.active)return;this.mesh.count=0;const r=Math.min(e,.07);this.advance(this.smoke,e,r,n),n||(this.advance(this.rings,e,r,!1),this.advance(this.cores,e,r,!1),this.advance(this.arcs,e,r,!1),this.advance(this.sparks,e,r,!1)),this.active=this.mesh.visible=this.mesh.count>0,this.active&&(this.mesh.instanceMatrix.needsUpdate=this.params.needsUpdate=!0)}advance(t,e,n,s){for(const r of t){if(r.age>=r.life||(r.age+=e)>=r.life)continue;const o=r.age/r.life;r.type===0&&(r.vy-=n*12.2),r.type!==3&&(r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n),r.type===0&&r.y<.055&&(r.y=.055,r.vy=Math.abs(r.vy)*.38,r.vx*=.8,r.vz*=.8);let a=r.size,c=r.size,l=1;if(this.brush.rotation.set(0,0,0),r.type===0){this.axis.set(r.vx,r.vy,r.vz);const d=this.axis.length();this.brush.quaternion.setFromUnitVectors(tf,this.axis.normalize()),a*=1.8+d*.32,c*=1-.63*o,l=.95*(1-o*o)}else r.type===1?(a*=.89+.42*o,c=a,l=.76*(1-o)**1.28):r.type===3?(this.axis.set(r.vx,r.vy,r.vz),a=this.axis.length(),this.brush.quaternion.setFromUnitVectors(tf,this.axis.normalize()),l=.95*(1-o*o)):r.type===4?(a*=.3+.95*Math.sqrt(o),c=a*.84,l=.85*(1-o)**1.3):(a*=s?1.1:.86+1.35*o,c=a*.8,l=(s?.22:.54)*(1-o)**1.25);this.brush.position.set(r.x,r.y,r.z),this.brush.scale.set(a,c,1),this.brush.updateMatrix();const h=this.mesh.count++;this.mesh.setMatrixAt(h,this.brush.matrix),this.params.setXYZW(h,r.type,l,o,r.seed)}}clear(){for(const t of this.sparks)t.life=0;for(const t of this.cores)t.life=0;for(const t of this.smoke)t.life=0;for(const t of this.arcs)t.life=0;for(const t of this.rings)t.life=0;this.spark=this.core=this.puff=this.arc=this.ring=0,this.active=this.mesh.visible=!1,this.mesh.count=0}}const zS=Math.PI*2,wi=13170431,ii=[Se,7855603,wi],NS=[Rt,15981972,wi],jo=[He,14190436,jt],Br=[10312324,13339823,6370385],Rp=zs.drone,ef=Rp.windup*.66,Pp=new oo(.5,0),FS=new D(0,1,0),OS=Qs(.88,1,40),Ec=360,Ko=19;class BS{mesh=new rn(Pp,new Ne,Ec);brush=new ne;velocity=new D;color=new It;pool=Array.from({length:Ec},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,life:0,full:1,color:wi}));cursor=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(De)}add(t,e,n,s,r,o,a,c,l){const h=this.pool[this.cursor++%Ec];h.x=t,h.y=e,h.z=n,h.vx=s,h.vy=r,h.vz=o,h.size=a,h.life=h.full=c,h.color=l}show(t){let e=0;for(const n of this.pool){if(n.life<=0)continue;if(n.life-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=9.5*t,n.life<=0||n.y<.015){n.life=0;continue}const s=this.velocity.set(n.vx,n.vy,n.vz).length(),r=n.size*(.45+.55*n.life/n.full);s>.01&&this.brush.quaternion.setFromUnitVectors(FS,this.velocity.multiplyScalar(1/s)),this.brush.position.set(n.x,n.y,n.z),this.brush.scale.set(r,r*(1.13+Math.min(s,13)*.17),r),this.brush.updateMatrix(),this.mesh.setMatrixAt(e,this.brush.matrix),this.mesh.setColorAt(e++,this.color.setHex(n.color))}this.mesh.count=e,e&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}clear(){for(const t of this.pool)t.life=0;this.mesh.count=0,this.cursor=0}}class HS{mesh=new rn(Pp,new Ne,144);brush=new ne;tint=new It;origins=new Map;frame=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(De)}show(t,e){if(this.mesh.count=0,t.phase!=="combat"){this.origins.clear();return}const n=++this.frame;for(const s of t.enemies){if(s.kind!=="drone"||!s.impact||s.windup<=0||s.windup>ef)continue;let r=this.origins.get(s);r||(r={x:s.x,z:s.z,frame:n},this.origins.set(s,r)),r.frame=n;const o=1-s.windup/ef;this.put(r,s.impact,o,.32,Br[0]),!e&&(o>.09&&this.put(r,s.impact,o-.09,.17,Br[1]),o>.18&&this.put(r,s.impact,o-.18,.105,Br[2]))}for(const[s,r]of this.origins)r.frame!==n&&this.origins.delete(s);this.mesh.count&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}put(t,e,n,s,r){if(this.brush.position.set(kn.lerp(t.x,e.x,n),1.1+1.38*n-2.37*n**2,kn.lerp(t.z,e.z,n)),this.brush.rotation.set(n*2.1,n*3.4,.3),this.brush.scale.set(s,s*.89,s*1.15),this.brush.updateMatrix(),this.mesh.count>=this.mesh.instanceMatrix.count)return;const o=this.mesh.count++;this.mesh.setMatrixAt(o,this.brush.matrix),this.mesh.setColorAt(o,this.tint.setHex(r))}clear(){this.mesh.count=0,this.origins.clear()}}class VS{alpha=new ts(new Float32Array(Ko),1).setUsage(De);brush=new ne;tint=new It;mesh=new rn(OS.clone(),new Ke({transparent:!0,depthWrite:!1,vertexShader:`
      attribute float strength;
      varying vec4 vColor;
      void main() {
        vColor = vec4(instanceColor, strength);
        gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position,1.);
      }`,fragmentShader:`
      varying vec4 vColor;
      void main() {
        gl_FragColor = vColor;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),Ko);pool=Array.from({length:Ko},()=>({x:0,z:0,lift:0,age:0,duration:0,end:0,strength:0,color:0}));cursor=0;constructor(){this.mesh.geometry.setAttribute("strength",this.alpha),this.mesh.setColorAt(0,this.tint),this.mesh.instanceMatrix.setUsage(De),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.count=0}add(t,e,n,s,r=.8,o=.055,a=0){const c=this.pool[this.cursor++%Ko];c.x=t.x,c.z=t.z,c.lift=o,c.age=-a,c.duration=n,c.end=e,c.strength=r,c.color=s}show(t){let e=0;for(const n of this.pool){if(n.age>=n.duration||(n.age+=t,n.age<0))continue;const s=n.age/n.duration;if(s>=1)continue;const r=n.end*(.11+s*.89);this.brush.scale.set(r,1,r),this.brush.position.set(n.x,n.lift,n.z),this.brush.updateMatrix(),this.mesh.setMatrixAt(e,this.brush.matrix),this.mesh.setColorAt(e,this.tint.setHex(n.color)),this.alpha.setX(e++,n.strength*(1-s)**2)}this.mesh.count=e,e&&(this.mesh.instanceMatrix.needsUpdate=this.alpha.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0)}clear(){for(const t of this.pool)t.age=t.duration=0;this.mesh.count=this.cursor=0}}class GS{group=new Re;droplets=new BS;ripples=new VS;packets=new HS;film=new IS;wreck=new US;detail=1;jets=new ES;counterjet=new yS;mist=new RS;muzzle=new D;mistDebt=0;laneCursor=0;origin=new D;sprayDebt=0;exhaustMouth=new D;exhaustTip={x:0,z:0};exhaustMistDebt=0;exhaustWakeDebt=0;exhaustSide=0;ignition=0;constructor(){this.group.add(this.jets.mesh,this.counterjet.mesh,this.mist.mesh,this.droplets.mesh,this.ripples.mesh,this.film.mesh,this.wreck.mesh),this.group.add(this.packets.mesh)}scatter(t,e,n,s,r=.12){e=Math.max(1,Math.round(e*(.32+.68*this.detail)));for(let o=0;o<e;o++){const a=(o/e+(Math.random()-.5)*.13)*zS,c=n*(.4+Math.random()*.6),l=Math.cos(a)*c,h=Math.sin(a)*c,d=.65+Math.random()*n*.62;this.droplets.add(t.x,r,t.z,l,d,h,.07+Math.random()*.074,.3+Math.random()*.35,s[o%s.length])}}stream(t,e,n,s){const{player:r}=t,o=r.streamLanes;if(!r.spraying||!o.length||t.phase!=="combat"&&t.phase!=="prep"){this.sprayDebt=this.mistDebt=0;return}const a=r.water>0?1:.44;for(let c=0;c<o.length&&c<Or;c++){const{from:l,at:h,reflected:d}=o[c];d?this.origin.set(r.x,.095,r.z):Mc(r,this.origin,c);const u=Math.hypot(h.x-l.x,h.z-l.z),f=Math.min(1,u*.73);this.muzzle.set(l.x+(this.origin.x-r.x)*f,this.origin.y,l.z+(this.origin.z-r.z)*f),this.jets.feed(c,this.muzzle,h,r.nozzle,a*(1+t.levels.width*.13),a*.96,e,n)}if(!n)for(this.sprayDebt+=e*(48+a*86)*(.2+.8*this.detail),this.mistDebt+=e*s*(.53+a*.34);this.sprayDebt>=1||this.mistDebt>=1;){const c=this.mistDebt>=1;c?this.mistDebt--:this.sprayDebt--;const l=this.laneCursor++%o.length,{at:h,width:d,from:u}=o[l];o[l].reflected?this.origin.set(r.x,.095,r.z):Mc(r,this.origin,l);const f=h.x-u.x,g=h.z-u.z,x=Math.hypot(f,g);if(x<.15)continue;const m=c&&Math.random()<.67,p=m?.98:c?.35+Math.random()*.61:.09+Math.random()*.87,M=(1-p)*Math.min(1,x*.73),v=(Math.random()-.5)*p*Math.min(d*.37,.34),_=u.x+f*p+(this.origin.x-r.x)*M+g/x*v,E=u.z+g*p+(this.origin.z-r.z)*M-f/x*v,T=this.origin.y+(.095-this.origin.y)*p*p+.48*p*(1-p);if(c){const A=m?-.48:1.8;this.mist.add(_,T+.08,E,A*f/x,A*g/x,m)}else{const A=1.65+Math.random()*1.45;this.droplets.add(_,T,E,f*A,-.27-p*1.91,g*A,(.049+Math.random()*.064)*a,Math.min(.25,.02+(1-p)/A),ii[Math.floor(Math.random()*3)])}}}showPulse(t,e,n){if(e!==void 0){this.ripples.add(t,e,.43,Se,.78,.089),n||this.scatter(t,8,3.8,ii,.44);return}this.scatter(t,n?11:38,7.9,ii,.28),this.ripples.add(t,Wn,.38,wi,.97,.089),this.ripples.add(t,Wn-.12,.47,Se,1,.105),n||this.ripples.add(t,Wn*.75,.42,Se,.77,.119)}showSignal(t,e){const{at:n,kind:s,strength:r}=t,o=e?.28:1;switch(s){case"glide":{this.ignition=0,this.exhaustWakeDebt=1,this.film.wet(n.x,n.z,1.03,.93),this.ripples.add(n,1.16,.28,wi,.92);break}case"ram":{e||this.scatter(n,10,4.8,ii,.19),this.ripples.add(n,1.46,.31,wi,.9),this.film.wet(n.x,n.z,.74,.6);break}case"spray":{const a=r??1,c=t.from??this.origin;this.film.wet(n.x,n.z,.96,.65*a);for(let l=1;l<=5;l++){const h=.42+l*.092;this.film.wet(kn.lerp(c.x,n.x,h),kn.lerp(c.z,n.z,h),.34+h*.18,h*h*.19*a)}e||this.scatter(n,(r??1)>.5?7:2,1.55,ii),this.ripples.add(n,.32+(r??1)*.27,.32,wi,.55);break}case"burst":this.film.wet(n.x,n.z,1.65,.94),this.jets.feed(Or,this.origin,n,"burst",1,.94,0,e),e||this.mist.add(n.x,.32,n.z,0,0,!0),this.scatter(n,Math.ceil(33*o),4.25,ii,.25),this.ripples.add(n,1.93,.41,Se),this.ripples.add(n,1.49,.3,wi,1,.081);break;case"counterjet":{const{from:a,fan:c}=t;if(!a||!c)break;this.counterjet.show(a,c,e);for(let l=0;l<c.length;l+=e?8:4)this.film.wet(c[l].x,c[l].z,.31,.45),this.scatter(c[l],e?1:3,.85,ii,.22);break}case"pulse":this.film.wet(n.x,n.z,r??Wn,.82),this.showPulse(n,r,e);break;case"echo":r&&this.ripples.add(n,r,.48,5566666,e?.5:1,.12,((t.echoHop??1)-1)*.05);break;case"splash":this.film.wet(n.x,n.z,Math.min(2.4,(r??3)*.65),.74),e||this.scatter(n,7,Math.min(7.5,(r??3)*2),ii,.56),this.ripples.add(n,(r??3)*.63,.34,Se,.53);break;case"sludge":this.scatter(n,e?5:17,3.3,Br,.17),this.ripples.add(n,r??Rp.radius,.49,Br[1],.92,.083);break;case"hit":this.scatter(n,Math.ceil(9*o),2.7,jo,.56),this.ripples.add(n,1.43,.39,He,.89,.087);break;case"claim":this.scatter(n,Math.ceil(17*o),3.64,jo,.46),this.ripples.add(n,r??2.24,.62,r===void 0?He:Rt);break;case"refill":this.film.wet(n.x,n.z,.76,.35),this.scatter(n,Math.ceil(9*o),1.2,ii,.74),this.ripples.add(n,1.1,.38,Se,.8);break;case"build":this.scatter(n,Math.ceil(12*o),2.56,NS,.12),this.ripples.add(n,1.27,.47,jt,.83);break;case"wave":this.ripples.add(n,2.23,.42,Rt,.68);break;case"upgrade":this.ripples.add(n,1.68,.48,Rt,.72);break;case"stamp":r!==void 0&&(this.ripples.add(n,r,.45,16749950,.95,.091),e||this.scatter(n,21,5.2,jo,.33));break;case"defeat":this.scatter(n,Math.ceil(23*o),3.9,jo,.44),this.ripples.add(n,2.1,.54,He,.91);break}}thrusterWake(t,e,n,s){const{player:r}=t;if(!r.thrusting){this.exhaustWakeDebt=this.exhaustMistDebt=this.ignition=0;return}const{x:o,z:a,glideVelocity:c}=r,l=Ap(r),h=Math.sin(l),d=Math.cos(l),u=Math.min(1,Math.hypot(c.x,c.z)/Os);this.ignition=Math.min(1,this.ignition+e*10);const f=n?1:.35+.65*this.ignition,g=bi.back+(1.14+.74*u)*f;for(let x=-1;x<=1;x+=2)this.exhaustMouth.set(o-h*bi.back+d*bi.side*x,bi.height,a-d*bi.back-h*bi.side*x),this.exhaustTip.x=o-h*g+d*.395*x,this.exhaustTip.z=a-d*g-h*.395*x,this.jets.feed(bS+ +(x===1),this.exhaustMouth,this.exhaustTip,"thruster",.92+u*.23,.98,e,n);for(this.exhaustWakeDebt=Math.min(3,this.exhaustWakeDebt+e*(n?12:22+24*this.detail));this.exhaustWakeDebt>=1;)this.exhaustWakeDebt--,this.film.wet(o-h*(g-.14),a-d*(g-.14),.87,.7);if(!n)for(this.exhaustMistDebt+=e*s*.42;this.exhaustMistDebt>=1;){this.exhaustMistDebt--;const x=this.exhaustSide++%2?1:-1;this.mist.add(o-h*g+d*.39*x,.35,a-d*g-h*.39*x,-h*2.35,-d*2.35,!0)}}draw(t,e,n,s=1){const r=this.mist.configure(e,s,t.enemies.length,n),o=Math.min(1,Math.max(0,(t.enemies.length-24)/80));this.detail=kn.clamp(s*(1-.46*o),0,1),Mc(t.player,this.origin);for(const a of t.events)this.showSignal(a,n);this.wreck.draw(t.events,e,n,this.detail),this.thrusterWake(t,e,n,r),this.stream(t,e,n,r),this.jets.draw(e,n),this.counterjet.draw(e),this.mist.draw(e),this.packets.show(t,n),this.droplets.show(e),this.ripples.show(e),this.film.draw(e,n)}clear(){this.jets.clear(),this.counterjet.mesh.visible=!1,this.mist.clear(),this.droplets.clear(),this.ripples.clear(),this.film.clear(),this.wreck.clear(),this.packets.clear(),this.ignition=0,this.exhaustSide=this.exhaustWakeDebt=this.exhaustMistDebt=this.sprayDebt=this.mistDebt=this.laneCursor=0}}const mn=8,qe=Nt*mn,Fn=Ie*mn,br=0,Tc=42,Jo=6,nf=.6,WS=1/12,XS=1.68,qS=.57,YS=96,ZS=new Mn(1,1).rotateX(-Math.PI/2),As=i=>(i+Nt/2)*mn-.5,Cs=i=>(i+Ie/2)*mn-.5,Ac=i=>(i+.5)/mn-Nt/2,Cc=i=>(i+.5)/mn-Ie/2;function sf(i,t,e,n){const s=new vh(i,t,e,ro);return s.minFilter=s.magFilter=n,s.generateMipmaps=!1,s.unpackAlignment=1,s.needsUpdate=!0,s}class $S{ink=new Uint8Array(qe*Fn);expiry=new Float32Array(qe*Fn);active=new Uint32Array(qe*Fn);coverage=new Uint8Array(qe*Fn);atlas=sf(this.coverage,qe,Fn,An);openTiles=new Uint8Array(Nt*Ie);landMask=sf(this.openTiles,Nt,Ie,ln);rinsePressure=new Uint8Array(qe*Fn);rinsed=[];barriers=new Set;spills=[];spillSlot=0;previous;previousScenery;previousRevision=-1;material=new Ke({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},openTiles:{value:this.landMask},extent:{value:new lt(Nt,Ie)},islandRadius:{value:pf}},vertexShader:`
      varying vec2 vPavement;
      void main() {
        vec4 p = modelMatrix * vec4(position,1.);
        vPavement = p.xz;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,fragmentShader:`
      uniform sampler2D film;
      uniform sampler2D openTiles;
      uniform vec2 extent;
      uniform float islandRadius;
      varying vec2 vPavement;

      float grit(vec2 p) {
        return fract(sin(dot(p,vec2(21.987,17.549))) * 4163.97);
      }

      void main() {
        vec2 p = vPavement;
        vec2 uv = p / extent + .5;
        float density = texture2D(film, uv).r;
        if(density < .014 || texture2D(openTiles, uv).r < .5) discard;
        // Exact masks keep the bilinear filter from revealing rust across walls or waves.
        float theta = atan(p.y,p.x);
        float shore = islandRadius + .43*sin(3.*theta+.58) + .26*cos(5.*theta-.8);
        if(length(p) > shore-.035) discard;

        // Color and grit belong to the road, not to whichever bot supplied the rust.
        float grain = grit(floor(p * 56.));
        float aggregate = sin(p.x*23.+p.y*9.)*.014 + cos(p.y*18.-p.x*11.)*.01;
        float flood = smoothstep(.024, .46, density + aggregate - grain*.022);
        float oxide = clamp(.72 - density*.66 + grain*.26 + .1*sin(p.x*3.1-p.y*4.8),0.,1.);
        vec3 color = mix(vec3(.12,.026,.014),vec3(.62,.205,.048),oxide);
        gl_FragColor = vec4(color, flood * (.48 + density * .25));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});mesh=new de(ZS,this.material);count=0;clock=0;serial=0;untilUpload=0;constructor(){this.mesh.name="bot-rust-stains",this.mesh.visible=!1,this.mesh.renderOrder=2.75,this.mesh.frustumCulled=!1}updateGround(t){let e=0,n=!1;for(const r of t.deployables){if(r.kind!=="planter"&&r.kind!=="barrier")continue;const o=Bt(r.x,r.z);e++,this.barriers.has(o)||(n=!0)}const s=t.scenery?.revision??-1;if(!(!n&&e===this.barriers.size&&t.map===this.previous&&t.scenery===this.previousScenery&&s===this.previousRevision)){this.barriers.clear();for(const r of t.deployables)(r.kind==="planter"||r.kind==="barrier")&&this.barriers.add(Bt(r.x,r.z));this.previous=t.map,this.material.uniforms.islandRadius.value=_n(t.map.district),this.previousScenery=t.scenery,this.previousRevision=s;for(let r=0;r<this.openTiles.length;r++){const o=!t.map.tiles[r].solid&&!t.scenery?.blocked(r)&&!this.barriers.has(r);this.openTiles[r]=o?255:0}this.landMask.needsUpdate=!0}}open(t,e){return this.openTiles[Bt(t,e)]===255}openSegment(t,e,n,s){if(!this.open(t,e)||!this.open(n,s))return!1;let r=Math.floor(t),o=Math.floor(e);const a=Math.floor(n),c=Math.floor(s),l=Math.sign(a-r),h=Math.sign(c-o),d=l?1/Math.abs(n-t):1/0,u=h?1/Math.abs(s-e):1/0;let f=l?((l>0?r+1:r)-t)/(n-t):1/0,g=h?((h>0?o+1:o)-e)/(s-e):1/0;for(;r!==a||o!==c;){if(Math.abs(f-g)<1e-8){if(!this.open(r+l,o)&&!this.open(r,o+h))return!1;r+=l,o+=h,f+=d,g+=u}else f<g?(r+=l,f=r===a?1/0:f+d):(o+=h,g=o===c?1/0:g+u);if(!this.open(r,o))return!1}return!0}deposit(t,e,n){this.expiry[t]||(this.active[this.count++]=t);const s=this.ink[t]*Math.min(1,Math.max(0,(this.expiry[t]-this.clock)/Jo));this.ink[t]=Math.min(255,Math.round(s)+e),this.expiry[t]=Math.max(this.expiry[t],n)}densityAt(t,e){const n=Math.round(Cs(e))*qe+Math.round(As(t));return this.ink[n]*Math.min(1,Math.max(0,(this.expiry[n]-this.clock)/Jo))}join(t,e,n,s){const r=(t.x-e.x)/n,o=(t.z-e.z)/n,a=.56,c=Math.max(0,Math.ceil(As(Math.min(t.x,e.x)-a))),l=Math.min(qe-1,Math.floor(As(Math.max(t.x,e.x)+a))),h=Math.max(0,Math.ceil(Cs(Math.min(t.z,e.z)-a))),d=Math.min(Fn-1,Math.floor(Cs(Math.max(t.z,e.z)+a))),u=s%7;for(let f=h;f<=d;f++){const g=Cc(f),x=g-e.z;for(let m=c;m<=l;m++){const p=Ac(m),M=p-e.x,v=(M*r+x*o)/n;if(v<=0||v>=1)continue;const _=Math.sin(v*Math.PI)*(.055+.037*Math.sin(v*11+u)),E=.28+.18*Math.sin(v*Math.PI)+.04*Math.sin(v*19+u),T=1-Math.abs(M*o-x*r-_)/E;if(T<.09)continue;const A=v<.5?e:t;if(!this.openSegment(A.x,A.z,p,g)||Gn({x:p,z:g},this.previous?.district)<=.035)continue;const I=Math.round(T*T*(3-2*T)*(128+16*Math.sin(v*27+u)));this.deposit(f*qe+m,I,e.expires)}}}linkNearby(t,e,n){const s=[];for(const o of this.spills){if(o.expires-this.clock<=Jo)continue;const a=Math.hypot(t.x-o.x,t.z-o.z);if(a<qS||a>XS||this.densityAt(o.x,o.z)<66)continue;const c=(t.x+o.x)*.5,l=(t.z+o.z)*.5;this.densityAt(c,l)>89||Gn({x:c,z:l},this.previous?.district)<=.045||!this.openSegment(o.x,o.z,t.x,t.z)||s.push({at:o,distance:a})}s.sort((o,a)=>o.distance-a.distance);let r;for(const o of s){const a=(o.at.x-t.x)/o.distance,c=(o.at.z-t.z)/o.distance;if(!(r&&a*r.x+c*r.z>.6)){if(this.join(t,o.at,o.distance,e),r)break;r={x:a,z:c}}}this.spills[this.spillSlot]={x:t.x,z:t.z,expires:n},this.spillSlot=(this.spillSlot+1)%YS}leave(t){if(!this.open(t.x,t.z)||Gn(t,this.previous?.district)<=.045)return;const e=this.serial++,n=e*2.399,s=Math.cos(n),r=Math.sin(n),o=.64+e%7*.046,a=(o+.125)*mn,c=As(t.x),l=Cs(t.z),h=this.clock+Tc,d=Gn(t,this.previous?.district)<o+.2;for(let u=Math.max(0,Math.ceil(l-a));u<=Math.min(Fn-1,l+a);u++)for(let f=Math.max(0,Math.ceil(c-a));f<=Math.min(qe-1,c+a);f++){const g=(f-c)/mn,x=(u-l)/mn,m=(g*s-x*r)/o,p=(g*r+x*s)/(o*.83),M=Math.hypot(m,p)+.078*Math.sin(m*8+p*5+e)+.074*Math.sin(p*12-m*5),v=Math.min(1,Math.max(0,(1-M)/.88)),_=Math.round(v*v*(3-2*v)*255);if(_<3)continue;const E=Ac(f),T=Cc(u);!this.openSegment(t.x,t.z,E,T)||d&&Gn({x:E,z:T},this.previous?.district)<=.035||this.deposit(u*qe+f,_,h)}this.linkNearby(t,e,h)}rinse(t,e){const{at:n,from:s,nozzle:r,strength:o}=t;if(!s)return;const a=n.x-s.x,c=n.z-s.z,l=Math.hypot(a,c);if(l<.06)return;const h=l-.025,d=a/l,u=c/l,f=(r==="wide"?.52:.38)+Math.min(.25,e*.045),g=f*f,x=Math.min(1,o??1),m=Math.max(0,Math.ceil(As(Math.min(s.x,n.x)-f))),p=Math.min(qe-1,Math.floor(As(Math.max(s.x,n.x)+f))),M=Math.max(0,Math.ceil(Cs(Math.min(s.z,n.z)-f))),v=Math.min(Fn-1,Math.floor(Cs(Math.max(s.z,n.z)+f)));for(let _=M;_<=v;_++){const E=Cc(_),T=E-s.z;for(let A=m;A<=p;A++){const I=_*qe+A;if(!this.ink[I]||this.expiry[I]-this.clock>Tc-nf)continue;const S=Ac(A),P=(S-s.x)*d+T*u;if(P<=-.13||P>=l+.15)continue;const U=Math.max(0,Math.min(h,P)),B=s.x+U*d,Y=s.z+U*u,H=(S-B)**2+(E-Y)**2;if(H>=g||!this.openSegment(B,Y,S,E))continue;const q=Math.round((1-H/g)*x*255);q&&(this.rinsePressure[I]||this.rinsed.push(I),this.rinsePressure[I]=Math.max(q,this.rinsePressure[I]))}}}publish(){let t=0,e=qe,n=-1,s=Fn,r=-1,o=!1;for(let a=0;a<this.count;a++){const c=this.active[a],l=Math.min(1,Math.max(0,(this.expiry[c]-this.clock)/Jo)),h=Math.round(this.ink[c]*l);if(o||=this.coverage[c]!==h,this.coverage[c]=h,!h){this.ink[c]=this.expiry[c]=br;continue}this.active[t++]=c;const d=c%qe,u=c/qe|0;e=Math.min(e,d),n=Math.max(n,d),s=Math.min(s,u),r=Math.max(r,u)}this.count=t,this.mesh.visible=t>0,!(!t||!o)&&(this.mesh.position.set((e+n+1)/(2*mn)-Nt/2,.024,(s+r+1)/(2*mn)-Ie/2),this.mesh.scale.set((n-e+3)/mn,1,(r-s+3)/mn),this.atlas.needsUpdate=!0)}draw(t,e){if(!(!this.count&&!t.events.some(n=>n.kind==="shutdown"))){this.clock+=e,this.untilUpload-=e,this.updateGround(t);for(const n of t.events)n.kind==="shutdown"&&this.leave(n.at),n.kind==="spray"&&this.rinse(n,t.levels.width);for(const n of this.rinsed)this.expiry[n]-this.clock<=Tc-nf&&(this.ink[n]=Math.max(0,this.ink[n]-Math.ceil(44*Math.sqrt(this.rinsePressure[n]/255)))),this.rinsePressure[n]=br;this.rinsed.length=0,!(this.mesh.visible&&this.untilUpload>0)&&(this.untilUpload=WS,this.publish())}}clear(){this.ink.fill(br),this.expiry.fill(br),this.coverage.fill(br),this.atlas.needsUpdate=!0,this.previous=void 0,this.previousScenery=void 0,this.spills.length=this.spillSlot=0,this.count=this.serial=this.clock=this.untilUpload=0,this.mesh.visible=!1}}class jS{x=0;y=0;age=1;power=0;dx=0;dy=1;lock=0;chain=0;chainTime=0;distantLock=0;ramLock=0;reset(){this.x=this.y=this.power=this.chain=this.chainTime=this.distantLock=this.lock=0,this.ramLock=0,this.age=1}kick(t,e,n){if(t<this.power*Math.exp(-this.age*10)||this.lock>0&&t<=this.power)return;const s=Math.hypot(e,n);this.dx=s>.001?e/s:0,this.dy=s>.001?n/s:-1,this.power=t,this.age=0,this.lock=.085}step(t,e,n,s){if(s)return this.reset();this.age+=t,this.lock-=t,this.distantLock-=t,this.ramLock-=t,this.chainTime-=t,this.chainTime<=0&&(this.chain=0);for(const{kind:c,at:l,from:h,strength:d}of e){const u=l.x-(h?.x??n.x),f=l.z-(h?.z??n.z);switch(c){case"glide":this.kick(4.5,-u,f);break;case"ram":this.ramLock<=0&&(this.kick(6.7,-u,f),this.ramLock=.26);break;case"burst":this.kick(6.5,-u,f);break;case"pulse":d===void 0&&this.kick(9.5,0,-1);break;case"hit":(d===1||d===void 0)&&this.kick(8,u,-f);break;case"airdrop":this.kick(15/(1+Math.hypot(u,f)*.1),.14,-1);break;case"stamp":this.kick(d===void 0?11:6,0,-1);break;case"claim":d===void 0&&this.distantLock<=0&&(this.kick(5.5,-u,f),this.distantLock=.45);break;case"shutdown":if(this.distantLock>0)break;this.chain||(this.chainTime=.24),++this.chain>=3&&(this.kick(3.5,u,-f),this.distantLock=.52,this.chain=0);break}}if(!this.power||this.age>=.34){this.x=this.y=0;return}const r=this.power*Math.exp(-this.age*15)*(1-this.age/.34),o=r*Math.cos(this.age*41),a=r*Math.sin(this.age*65)*.23;this.x=this.dx*o-this.dy*a,this.y=this.dy*o+this.dx*a}}const rf=new di(1,1,1),KS=new jr(.5,.5,1,10),JS=new aa({roughness:.79,metalness:.12}),jl=13208407,Us=4341310,Kl=6522773,Lp=16163637,ba=16770728,of={sawhorse:[Lp,ba,Us],drum:[Kl,ba,Us],crate:[jl,8541760,15185022]};function Rc(i,t){const e=new rn(i,JS,t);return e.count=0,e.frustumCulled=!1,e}const Pc=80;function QS(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class tw{group=new Re;boxes=Rc(rf,420);drums=Rc(KS,100);chips=Rc(rf,Pc);pieces=Array.from({length:Pc},QS);brush=new ne;color=new It;last;revision=-1;stages=[];cursor=0;constructor(){this.chips.instanceMatrix.setUsage(De),this.group.add(this.boxes,this.drums,this.chips)}draw(t,e,n,s=1){if(this.group.visible=!!t,!t)return;const r=this.last!==t;if(r){this.last=t,this.stages.length=0;for(const o of this.pieces)o.age=99}if(r||this.revision!==t.revision){this.boxes.count=this.drums.count=0;for(const[o,a]of t.props.entries())this.model(a),!r&&a.stage>this.stages[o]&&!n&&this.scatter(a,s),this.stages[o]=a.stage;this.finish(this.boxes),this.finish(this.drums),this.revision=t.revision}if(n){for(const o of this.pieces)o.age=99;this.chips.count=0}else this.animate(Math.min(e,.1))}finish(t){t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}put(t,e){const n=t.count++;this.brush.updateMatrix(),t.setMatrixAt(n,this.brush.matrix),t.setColorAt(n,this.color.setHex(e))}model(t){const e=Math.cos(t.angle),n=Math.sin(t.angle),s=(o,a,c,l,h,d,u,f=0,g=!1)=>{this.brush.position.set(t.x+o*e+c*n,a,t.z-o*n+c*e),this.brush.rotation.set(0,t.angle,f,"YXZ"),this.brush.scale.set(l,h,d),this.put(g?this.drums:this.boxes,u)};if(t.stage===2){for(let o=0;o<3;o++)s(-.25+o*.23,.032,Math.sin(o*3.9)*.33,.13+o*.06,.046,.095,of[t.kind][o]);return}const r=t.stage===1;if(s(.04,.018,.06,.88,.023,.6,5590857),t.kind==="drum"){s(0,.41,0,.66,.77,r?.46:.66,Kl,r?-.19:0,!0);for(const o of[.19,.6])s(0,o,0,.69,.064,r?.49:.69,Us,r?-.19:0,!0);s(0,.43,0,.68,.14,r?.49:.68,ba,r?-.19:0,!0),s(r?-.11:0,.8,0,.65,.035,.65,Kl,r?.47:0,!0),s(.13,.84,.1,.1,.032,.1,Us,0,!0)}else if(t.kind==="crate"){s(0,.34,0,.75,.55,.61,8541760);for(let o=0;o<4;o++)r&&o===1||(s(-.29+.19*o,.38,.31,.17,.59,.037,jl),s(-.29+.19*o,.655,0,.17,.041,.64,14263156));s(0,.39,.348,.79,.099,.05,15185022,r?-.62:.48);for(const o of[-.28,.28])s(o,.08,0,.12,.14,.71,Us)}else{for(const a of[-.34,.34])s(a,.08,0,.15,.12,.64,Us),s(a,.36,0,.08,.56,.1,jl,r?.18:0);const o=r?-.27:0;s(0,.55,0,.97,.28,.13,Lp,o);for(const a of[-.32,0,.32])for(const c of[-.068,.068])s(a,.55+a*o,c,.102,.26,.013,ba,-.34+o)}}scatter(t,e){let n=t.cell*21+7*t.stage;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=Math.ceil((t.stage===2?11:4)*(.35+.65*e));for(let o=0;o<r;o++){const a=this.pieces[this.cursor++%Pc],c=s()*Math.PI*2,l=.4+1.75*s();a.x=t.x+.16*Math.cos(c),a.z=t.z+.16*Math.sin(c),a.y=.3+s()*.29,a.vx=Math.cos(c)*l,a.vz=Math.sin(c)*l,a.vy=1.25+s()*1.85,a.age=0,a.spin=s()*14-7,a.size=(t.stage===2?.13:.065)*(.6+s()),a.tint=of[t.kind][o%3]}}animate(t){this.chips.count=0;for(const e of this.pieces){if(e.age>=1.5)continue;if(e.age+=t,e.x+=e.vx*t,e.z+=e.vz*t,e.vy-=9.81*t,e.y+=e.vy*t,e.y<.052){e.y=.052,e.vy=e.vy<-.45?-e.vy*.25:0;const s=Math.exp(-11*t);e.vx*=s,e.vz*=s}const n=e.size*Math.max(0,Math.min(1,(1.5-e.age)*3));this.brush.position.set(e.x,e.y,e.z),this.brush.rotation.set(e.spin*e.age,e.spin*.4,e.spin*e.age*.7),this.brush.scale.set(n*1.6,n*.56,n),this.put(this.chips,e.tint)}this.chips.count&&this.finish(this.chips)}}const ew={xp:new It(5566666),magnet:new It(11967231),cache:new It(16763715)};class nw{group=new Re;chips=new rn(new oo(.2),new aa({roughness:.27,metalness:.28,emissive:1454378}),Sf);rotor=new Re;bell=new de(new Ta(.96,1,48),new Ne({color:4912598,transparent:!0,opacity:.75,depthWrite:!1,side:$e}));lines=new Float32Array(18);geometry=new Ee;line=new ux(this.geometry,new Zf({color:9239039,transparent:!0,opacity:.9}));transform=new ne;constructor(){this.chips.instanceMatrix.setUsage(De),this.chips.frustumCulled=!1;const t=new de(new ns(.16,8,6),new aa({color:16495938,emissive:3678217}));t.scale.set(1.25,.78,1),this.rotor.add(t);const e=new de(new di(.78,.035,.13),new aa({color:4844239,emissive:1325106}));e.position.y=.12,this.rotor.add(e),this.bell.rotation.x=-Math.PI/2,this.geometry.setAttribute("position",new hn(this.lines,3).setUsage(De)),this.line.frustumCulled=!1,this.group.add(this.chips,this.rotor,this.bell,this.line)}draw(t,e,n){if(this.group.visible=!!t,!t)return;const s=n?0:t.time,r=this.transform;this.chips.count=t.drops.length;for(let a=0;a<t.drops.length;a++){const c=t.drops[a],l=c.kind!=="xp",h=l?1.7:Math.min(1.28,.85+c.value*.045);r.position.set(c.x,.24+(l?.1:0)+Math.sin(s*3+c.id)*.035,c.z),r.rotation.set(0,c.id+s*1.35,l?.18:0),r.scale.set(h,h*(l?1.1:.88),h),r.updateMatrix(),this.chips.setMatrixAt(a,r.matrix),this.chips.setColorAt(a,ew[c.kind])}this.chips.count&&(this.chips.instanceMatrix.needsUpdate=!0,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0)),this.rotor.visible=!!t.rank.rotor,this.rotor.position.set(e.x+Math.cos(t.time*2.35)*.84,1.3+Math.sin(s*4)*.06,e.z+Math.sin(t.time*2.35)*.84),this.rotor.rotation.y=s*6,this.bell.visible=t.ringFlash>0,this.bell.visible&&(this.bell.position.set(t.ringOrigin.x,.13,t.ringOrigin.z),this.bell.scale.setScalar(t.ringRadius*(n?.87:1-t.ringFlash/.42)),this.bell.material.opacity=.3+t.ringFlash);const o=Math.min(3,t.beams.length);if(this.line.visible=o>0,o){for(let a=0;a<o;a++){const c=t.beams[a];this.lines.set([t.drone.x,1.3,t.drone.z,c.x,.55,c.z],a*6)}this.geometry.attributes.position.needsUpdate=!0,this.geometry.setDrawRange(0,o*2)}}}const af=25,cf=24,iw=11.9,sw=17.5;class rw{constructor(t){this.canvas=t,this.renderer=new ky({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=nn,this.camera.position.set(0,af,cf),this.camera.lookAt(0,0,0),this.streetAngle.copy(this.camera.quaternion),this.camera.updateMatrixWorld(),this.up.set(0,1,0).applyQuaternion(this.camera.quaternion),this.actors=new Nb(this.camera.quaternion);const e=new Yx(16773335,8885655,2.25),n=new hd(16770758,2.05),s=new hd(12445679,.72);n.position.set(-11,24,13),s.position.set(16,8,-14),this.scene.background=this.backdrop,this.scene.fog=this.aerialHaze,this.scene.add(e,n,s,this.actors.group,this.water.group,this.rust.mesh,this.airdrop.group,this.landing.group,this.threats.group,this.debris.group,this.fieldKit.group),new ResizeObserver(()=>this.needsResize=!0).observe(t),this.resize()}canvas;renderer;scene=new ix;camera=new wh(-1,1,1,-1,.1,110);backdrop=new It;aerialHaze=new xh(11254200,39,93);streetAngle=new js;ray=new Kx;screen=new lt;plane=new yi(new D(0,1,0),0);hit=new D;projected=new D;up=new D;actors;water=new GS;rust=new $S;airdrop=new hb;landing=new pb;threats=new mb;impact=new jS;motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");debris=new tw;fieldKit=new nw;quality=new Vp;needsResize=!0;dpr=0;district=null;width=0;height=0;density=0;time=0;mode="district";focus={x:0,z:0};tracked=null;radius=_n("croatia");projection(){const t=this.width/this.height,e=this.mode==="district"?Math.max(this.radius+7.8,(this.radius*Math.abs(this.up.z)+5.6)*t):this.mode==="field"?Math.max(sw,iw*t):Math.max(this.mode==="attract"?8.5:6.4,7.4*t),n=e/t;this.camera.left=-e,this.camera.right=e,this.camera.top=n,this.camera.bottom=-n,this.camera.updateProjectionMatrix()}resize(){const t=window.devicePixelRatio||1;if(!this.needsResize&&t===this.dpr)return;const e=this.canvas.clientWidth,n=this.canvas.clientHeight;if(e<=0||n<=0)return;this.needsResize=!1,this.dpr=t;const s=Hp(this.quality.tier,e,n,t);if(e===this.width&&n===this.height&&s===this.density)return;const r=e!==this.width||n!==this.height;this.width=e,this.height=n,this.density=s,this.renderer.setDrawingBufferSize(e,n,s),r&&this.projection()}setGraphics(t){this.quality.select(t),this.canvas.dataset.graphicsMode=t,this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0}sampleFrame(t){const e=this.quality.tier;this.quality.sample(t),e!==this.quality.tier&&(this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0)}screenPoint(t,e=0){return this.projected.set(t.x,e,t.z).project(this.camera),{x:(this.projected.x+1)*this.width*.5,y:(1-this.projected.y)*this.height*.5}}aim(t,e){const n=this.canvas.getBoundingClientRect();if(!n.width||!n.height)return null;const s=(t-n.left)/n.width,r=(e-n.top)/n.height;return s<0||s>1||r<0||r>1||(this.resize(),this.screen.set(s*2-1,1-r*2),this.ray.setFromCamera(this.screen,this.camera),!this.ray.ray.intersectPlane(this.plane,this.hit))?null:{x:this.hit.x,z:this.hit.z}}draw(t,e,n,s="district",r){n||=this.motionPreference.matches,this.tracked!==t.player&&(this.impact.reset(),this.airdrop.clear());const o=_n(t.map.district),a=this.mode!==s||this.radius!==o;this.radius=o,this.mode=s,this.resize(),a&&(this.projection(),this.canvas.dataset.camera=s);const c=s==="follow",l=Math.max(0,this.radius-this.camera.right+4),h=Math.max(0,this.radius-this.camera.top/Math.abs(this.up.z)+4),d=s==="field",u=(b,P,U)=>Math.sign(b)*Math.min(U,Math.max(0,Math.abs(b)-P)),f=s==="attract",g=f&&this.width/this.height>=1.22,x=g?t.player.x-this.camera.right*.37:c?t.player.x:d?u(t.player.x,this.camera.right*.66,l):0,m=f?t.player.z+(g?-2.3:4):c?t.player.z:d?u(t.player.z,this.camera.top/Math.abs(this.up.z)*.64,h):0,p=a||this.tracked!==t.player||n?1:1-Math.exp(-18*e);this.focus.x+=(x-this.focus.x)*p,this.focus.z+=(m-this.focus.z)*p,this.tracked=t.player,this.district?.map!==t.map&&(this.district&&(this.scene.remove(this.district.group),this.district.dispose()),this.district=new MS(t.map,this.camera.quaternion),this.scene.add(this.district.group),this.backdrop.setHex(Ti[t.map.district].backdrop),this.aerialHaze.color.copy(this.backdrop),this.water.clear(),this.rust.clear()),this.time+=e,this.district.update(t,this.time,n,f),this.actors.draw(t,this.time,n,r);const M=uf[this.quality.tier].effects;if(this.landing.draw(t.phase==="combat"&&!f?t.landings??[]:[],this.time,n,M),t.phase==="combat"&&!f?this.airdrop.draw(t.airdrops,t.events,e,n,M):this.airdrop.group.visible&&this.airdrop.clear(),t.phase==="combat"&&!f?this.threats.draw(t.enemies,t.threats,n):this.threats.hide(),f||this.rust.draw(t,e),this.water.draw(t,e,n,M),this.debris.draw(t.scenery,e,n,M),this.fieldKit.draw(f?void 0:t.survivors,t.player,n),f){const b=n?0:Math.sin(this.time*.28)*.55;this.camera.position.set(this.focus.x+12+b,18,this.focus.z+24),this.camera.lookAt(this.focus.x,0,this.focus.z)}else this.camera.quaternion.copy(this.streetAngle),this.camera.position.set(this.focus.x,af,cf+this.focus.z);this.impact.step(e,t.events,t.player,n||f);const{x:v,y:_}=this.impact,E=this.camera.position,T=E.x,A=E.y,I=E.z,S=2*this.camera.top/Math.max(1,this.height);(v||_)&&(E.x+=v*S,E.y+=_*this.up.y*S,E.z+=_*this.up.z*S),this.camera.updateMatrixWorld(),this.renderer.render(this.scene,this.camera),(v||_)&&(E.set(T,A,I),this.camera.updateMatrixWorld())}}const la=i=>Ir.some(t=>t===i);function Sa(i,t){return t==="bank"&&i==="narrow"?"bank":t==="saver"?t:"standard"}function ow(i,t){if(i&&typeof i=="object"&&"slots"in i&&Array.isArray(i.slots)){const[n,s]=i.slots;if(la(n)&&la(s)&&n!==s){const r="mutators"in i&&Array.isArray(i.mutators)?i.mutators:[];return{slots:[n,s],mutators:[Sa(n,r[0]),Sa(s,r[1])],active:"active"in i&&i.active===1?1:0}}}const e=la(t)?t:"narrow";return{slots:[e,e==="wide"?"narrow":"wide"],mutators:["standard","standard"],active:0}}function aw(i,t,e){const n=[...i.mutators];return n[t]=Sa(i.slots[t],e),{...i,mutators:n}}function cw(i,t,e){if(!la(e)||i.slots[t]===e)return i;const n=[...i.slots],s=[...i.mutators],r=t===0?1:0;return n[r]===e?(n[r]=n[t],s.reverse()):s[t]=Sa(e,s[t]),n[t]=e,{slots:n,mutators:s,active:i.active}}const lw={narrow:"M12 12H34",triple:"M12 10L32 4M12 12H34M12 14L32 20",wide:"M12 10L26 2M12 11L30 7M12 12H31M12 13L30 17M12 14L26 22",rotary:"M12 9C20 0 25 21 34 10M12 15C20 24 25 3 34 14",hammer:"M12 9H19M12 12H19M12 15H19M24 9H30M24 12H30M24 15H30"};function hw(i,t,e,n){const s=document.querySelector("#swap-nozzle"),r=s.querySelector("strong"),o=s.querySelector("small"),a=s.querySelector("#nozzle-jet"),c=[document.querySelector("#nozzle-a"),document.querySelector("#nozzle-b")],l=[document.querySelector("#mutator-a"),document.querySelector("#mutator-b")];function h(){const u=i.slots[i.active],f=i.slots[i.active===0?1:0],g=i.mutators[i.active],x=ri[u].label+(g==="standard"?"":" · "+Nc[g].label);r.textContent=x,s.dataset.mutator=g,o.textContent=ri[f].label,a.setAttribute("d",lw[u]),s.dataset.nozzle=u,s.title=x+": "+ri[u].description+" Edit at the bench between waves.",s.setAttribute("aria-label",x+" equipped. Switch to "+ri[f].label);for(const m of[0,1]){const p=i.slots[m];c[m].value=p,l[m].value=i.mutators[m],l[m].querySelector("[value=bank]").disabled=p!=="narrow",c[m].title=ri[p].description,c[m].parentElement.dataset.active=String(m===i.active)}}for(const u of[0,1]){const f=c[u];for(const g of Ir){const x=new Option(ri[g].label,g);x.title=ri[g].description,f.add(x)}for(const[g,x]of Object.entries(Nc))l[u].add(new Option(x.label,g));l[u].addEventListener("change",()=>{n()&&(i=aw(i,u,l[u].value),t(i)),h()}),f.addEventListener("change",()=>{n()&&(i=cw(i,u,f.value),t(i)),h()})}function d(){e()&&(i={...i,active:i.active===0?1:0},h(),t(i))}return s.addEventListener("click",d),h(),{swap:d,current:()=>i}}class uw{queue=document.querySelector("#field-upgrades");count=this.queue.querySelector("span");meter=document.createElement("div");label=document.createElement("span");bar=document.createElement("progress");sheet=document.createElement("dialog");caption=document.createElement("p");options=document.createElement("div");reroll=document.createElement("button");cards=null;game=null;constructor(t){this.queue.onclick=t,this.meter.className="kit-meter",this.bar.setAttribute("aria-label","Salvage experience"),this.meter.append(this.label,this.bar),document.querySelector(".mission-strip").append(this.meter),this.meter.title="Collect turquoise salvage to bank upgrades. Violet reels and gold boss caches attract the whole street.",this.sheet.className="kit-draft",this.sheet.setAttribute("aria-labelledby","kit-heading");const e=document.createElement("header"),n=document.createElement("small"),s=document.createElement("h2");n.textContent="STREET WORKS  /  FIELD REQUISITION",s.id="kit-heading",s.textContent="Choose your field kit",e.append(n,s,this.caption),this.options.className="kit-options",this.reroll.type="button",this.reroll.className="kit-reroll",this.reroll.onclick=()=>{this.game?.survivors.reroll(),this.draw(this.game)};const r=document.createElement("footer"),o=document.createElement("button");o.id="field-later",o.type="button",o.textContent="Later",o.setAttribute("aria-keyshortcuts","Escape"),o.onclick=()=>this.dismiss(),r.append(this.reroll,o),this.sheet.append(e,this.options,r),document.body.append(this.sheet),this.sheet.addEventListener("cancel",a=>{a.preventDefault(),this.dismiss()}),window.addEventListener("keydown",a=>{this.sheet.open&&(/^Digit[123]$/.test(a.code)||/^Numpad[123]$/.test(a.code)?(a.preventDefault(),a.stopImmediatePropagation(),a.repeat||this.choose(Number(a.code.slice(-1))-1)):a.key==="Escape"?(a.preventDefault(),a.stopImmediatePropagation(),a.repeat||this.dismiss()):a.key!=="Tab"&&a.key!==" "&&a.key!=="Enter"&&a.stopImmediatePropagation())},!0)}dismiss(){this.game?.closeFieldDraft()&&this.returnToField(this.game)}returnToField(t){this.draw(t),document.getElementById("street")?.focus({preventScroll:!0})}choose(t){const e=this.game,n=e?.survivors.choices[t];!e||!n||!e.chooseFieldCard(n)||this.returnToField(e)}draw(t){this.game=t;const e=t?.survivors;if(this.meter.hidden=t?.phase!=="prep"&&t?.phase!=="combat",e&&!this.meter.hidden){const s=Math.min(e.xp,e.goal),r="KIT "+e.level+"  ·  "+s+"/"+e.goal+" XP";this.label.textContent!==r&&(this.label.textContent=r,this.bar.max=e.goal,this.bar.value=s)}const n=e&&!this.meter.hidden&&!e.choices.length?e.pending:0;if(this.queue.hidden!==!n&&(this.queue.hidden=!n),n&&this.count.textContent!==String(n)){this.count.textContent=String(n);const s=n+(n===1?" upgrade":" upgrades");this.queue.setAttribute("aria-label",s+" ready")}if(!e||!e.choices.length||this.meter.hidden){this.sheet.open&&this.sheet.close(),this.cards=null;return}this.cards!==e.choices&&(this.cards=e.choices,this.caption.textContent=`Level ${e.draftLevel} · ${e.pending} ready. Pick one to resume, or save it for later.`,this.options.replaceChildren(),e.choices.forEach((s,r)=>{const o=document.createElement("button"),a=document.createElement("small"),c=document.createElement("strong"),l=document.createElement("span");o.type="button",o.dataset.fieldCard=s,o.setAttribute("aria-keyshortcuts",String(r+1)),hf(o,s);const h=s in e.rank;a.textContent=r+1+"  /  "+(s==="kickturn"?"RANK "+(e.rank.kickturn+2)+"/4":s==="rust"?"RANK "+(e.rank.rust+1)+"/4":h?"RANK "+(e.rank[s]+1)+"/3":s==="wing"||s==="surge"||s==="basin"?"EVOLUTION":"SUPPLY"),c.textContent=Bc[s][0],l.textContent=s==="kickturn"?`${e.rank.kickturn===2?"Unlimited":e.rank.kickturn+2} Kickturns per glide. Release Glide and steer back at speed. 4 L per turn.`:s==="rust"&&e.rank.rust>0?e.rank.rust===nh.length-1?`Full corrosion briefly stuns a bot for ${vf}s, once until the rust wears off.`:`Sustained hose spray slows movement by up to ${Math.round(_f(e.rank.rust+1)*100)}%, even on bosses.`:Bc[s][1],o.append(a,c,l),o.onclick=()=>this.choose(r),this.options.append(o)}),this.reroll.disabled=!e.rerolls,this.reroll.textContent=e.rerolls?"Redraw requisition · 1 this wave":"Redraw spent this wave",this.sheet.open||this.sheet.showModal(),this.options.querySelector("button")?.focus({preventScroll:!0}))}}class dw{root=document.createElement("div");count;buy;use;constructor(t){const{price:e,liters:n}=Yi;this.root.className="tank-rack",this.root.setAttribute("role","group"),this.root.setAttribute("aria-label","Emergency water tanks"),this.root.innerHTML=`
      <span aria-live="polite">Reserve <strong></strong></span>
      <button type="button" id="buy-tank" aria-label="Buy emergency tank for ${e} CP" title="Buy an emergency tank during prep">Buy <b>${e} CP</b></button>
      <button type="button" id="use-tank" aria-label="Use emergency tank, +${n} L" title="Use one emergency tank (R)" aria-keyshortcuts="R">
        <kbd>R</kbd> +${n} L
      </button>`,this.count=this.root.querySelector("strong"),this.buy=this.root.querySelector("#buy-tank"),this.use=this.root.querySelector("#use-tank"),this.buy.addEventListener("click",()=>t("buy")),this.use.addEventListener("click",()=>t("use")),document.querySelector("#hud .hud-top").append(this.root)}draw(t){const e=`${t.emergencyTanks}/${t.emergencyTankLimit}`;this.count.textContent!==e&&(this.count.textContent=e),this.buy.disabled===t.canBuyTank&&(this.buy.disabled=!t.canBuyTank),this.use.disabled===t.canUseTank&&(this.use.disabled=!t.canUseTank);const n=t.phase!=="prep";this.buy.hidden!==n&&(this.buy.hidden=n);const s=n&&!t.emergencyTanks;this.root.hidden!==s&&(this.root.hidden=s)}}function fw(){const i=matchMedia("(pointer: coarse)"),t=document.documentElement,e=()=>t.classList.toggle("touch-play",i.matches);return e(),i.addEventListener("change",e),document.addEventListener("pointerdown",n=>{n.pointerType==="touch"?t.classList.add("touch-play"):!i.matches&&n.pointerType==="mouse"&&t.classList.remove("touch-play")},{capture:!0}),()=>t.classList.contains("touch-play")}class pw{root=document.createElement("div");pad=document.createElement("div");vector={x:0,z:0};buttons=new Map;releases=[];constructor(t,e){this.root.className="touch-rig",this.root.hidden=!0,this.pad.className="touch-pad",this.pad.setAttribute("role","group"),this.pad.setAttribute("aria-label","Movement joystick");const n=document.createElement("span");n.setAttribute("aria-hidden","true");const s=document.createElement("small");s.textContent="Move",this.pad.append(n,s);const r=document.createElement("div");r.className="touch-actions";const o=({clientX:a,clientY:c})=>{const l=this.pad.getBoundingClientRect(),h=a-l.left-l.width/2,d=c-l.top-l.height/2,u=Math.hypot(h,d),f=l.width*.3,g=u<5?0:Math.min(1,(u-5)/(f-5));this.vector.x=u?h/u*g:0,this.vector.z=u?d/u*g:0,n.style.transform=`translate(${this.vector.x*f}px, ${this.vector.z*f}px)`};this.bind(this.pad,o,()=>{this.vector.x=this.vector.z=0,n.style.transform=""},o);for(const[a,c]of Object.entries(e)){const l=document.createElement("button");l.type="button",l.className="touch-action",l.dataset.action=a,l.textContent=c.label,this.buttons.set(a,l),this.bind(l,()=>{l.classList.add("is-held"),c.press()},h=>{l.classList.remove("is-held"),c.release?.(h)}),l.addEventListener("click",h=>{h.detail!==0||this.root.hidden||(c.press(),c.release?.(!1))}),r.append(l)}this.root.append(this.pad,r),t.append(this.root)}bind(t,e,n,s){let r=null;const o=(a=!0)=>{if(r===null)return;const c=r;r=null,t.hasPointerCapture(c)&&t.releasePointerCapture(c),n(a)};this.releases.push(o),t.addEventListener("pointerdown",a=>{r!==null||a.button!==0||this.root.hidden||(a.preventDefault(),r=a.pointerId,t.setPointerCapture(r),e(a))}),s&&t.addEventListener("pointermove",a=>{a.pointerId===r&&s(a)});for(const a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,c=>{c.pointerId===r&&o(a!=="pointerup")})}active(t){this.root.hidden!==!t&&(this.root.hidden=!t,t||this.reset())}reset(){this.releases.forEach(t=>t())}}const mw={volume:.6,sensitivity:1,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,subtitles:!0,graphics:"auto"},Ip="streetbusters.v1",gw={Digit1:"planter",Digit2:"barrier",Digit3:"sprinkler",Digit4:"tap"},xw={KeyW:!0,KeyA:!0,KeyS:!0,KeyD:!0,ArrowUp:!0,ArrowLeft:!0,ArrowDown:!0,ArrowRight:!0},vw={prep:!0,combat:!0,upgrade:!0};function Sr(i,t){try{const e=localStorage.getItem(`${Ip}.${i}`);return e===null?t:JSON.parse(e)}catch{return t}}function Lc(i,t){try{localStorage.setItem(`${Ip}.${i}`,JSON.stringify(t))}catch{}}function _w(i,t,e){const n=new ug(Ag),s=new uw(U),r=new _u,o={...mw,...Sr("settings",{})};o.graphics=df(o.graphics),t.setGraphics(o.graphics);const a={normal:Sr("best",0),short:Sr("shortBest",0)};let c=null,l=null,h=!1,d=!1,u=!1,f=null,g=!1,x=null,m=0,p=performance.now();const M=new Set,v={x:0,z:0,aim:{x:.5,z:4.5},spray:!1,refill:!1,burst:!1,pulse:!1,glide:!1},_=fw(),E=new Qm;let T=null,A=!1,I=!1;const S=document.querySelector("#map-view"),b=document.querySelector("#landing-alert"),P=()=>!!c?.survivors.choices.length;function U(){!kt()||!c?.openFieldDraft()||(n.unlock(),ie("draft"),s.draw(c))}function B(){c?.phase!=="combat"||l||h||P()||(n.unlock(),v.pulse=!0,L())}const Y=new Km(B),H=ow(Sr("nozzlePair",null),Sr("nozzle",null));Y.nozzlePair(H);const q=hw(H,R=>{Lc("nozzlePair",R),Y.nozzlePair(R),O(R),l||L()},kt,Z);function Z(){return l==="bench"&&c?.phase==="prep"}function O(R){c&&(c.player.nozzle=R.slots[R.active],c.player.mutator=R.mutators[R.active])}function Q(){if(!T)return;const{id:R}=T;T=null,i.hasPointerCapture(R)&&i.releasePointerCapture(R),v.spray=!1}function at(R){A=R,E.reset(),Q(),x=null,S.setAttribute("aria-pressed",String(R)),L()}S.addEventListener("click",()=>at(!A));function _t(){!c||l||h||P()||c.interact()&&(ie(),h=!0)}function kt(){return!l&&!h&&!P()&&(c?.phase==="prep"||c?.phase==="combat")}const Ut={label:"Glide",press:()=>{kt()&&(n.unlock(),I=!0)},release:()=>{I=!1}},se=new Jm(document.getElementById("hud"));let Gt=0;function $(){c?.phase!=="combat"||l||h||P()||(n.unlock(),Gt>0&&(c.player.burstCharge=Gt,Gt=0),v.burst=!0)}function et(R){if(v.burst){if(v.burst=!1,c&&P()){Gt=c.player.burstCharge,v.releaseBurst=!1;return}v.releaseBurst=!R,R&&c&&(c.player.burstCharge=0)}}const xt=new pw(document.getElementById("hud"),{burst:{label:"Counterjet",press:$,release:et},pulse:{label:"Pulse",press:()=>{c?.phase==="combat"&&(v.pulse=!0)}},glide:Ut,use:{label:"Use",press:()=>{n.unlock(),_t()}}}),Lt=xt.buttons.get("pulse"),wt=xt.buttons.get("glide");wt.setAttribute("aria-label","Hold to glide");function Kt(R,V,G=!0){R.disabled===G&&(R.disabled=!G);const Mt=V.thrusting?"thrust":V.gliding?"coast":V.water<=0?"dry":"ready";R.dataset.glide!==Mt&&(R.dataset.glide=Mt)}function ie(R="all"){M.clear(),Q(),R!=="phase"&&xt.reset(),v.spray=!1,R!=="draft"&&(v.burst=!1,Gt=0),v.releaseBurst=!1,v.pulse=!1,v.glide=!1,I=!1,m=0;const V=c;V&&(V.player.spraying=!1,R!=="draft"&&(V.player.burstCharge=0),V.player.thrusting=!1,V.player.moving=!1)}function L(){i.focus({preventScroll:!0})}function nt(R){ie(),at(!1),c=new _u(R),O(q.current()),x=null,f=null,Object.assign(v.aim,c.player.aim),l=null,h=!1,u=R,d=!1,navigator.userActivation?.hasBeenActive&&n.unlock(),L()}function J(R="settings"){!c||!vw[c.phase]||l||h||P()||R==="bench"&&c.phase!=="prep"||(ie(),l=R)}function j(){l=null,n.unlock(),L()}function K(){l||h||P()||(c?.skip(),L())}function ut(R){l||!c?.buyUpgrade(R)||(ie(),E.reset(),L())}function it(R){!l&&!h&&(c?.select(R),g=!1,E.reset()),L()}function dt(){h=!1,L()}const Wt=new Xm({start:nt,resume:j,pause:()=>J(),openBench:()=>J("bench"),menu:()=>{ie(),c=null,at(!1),h=!1,l=null},restart:()=>nt(u),skip:K,select:it,upgrade:ut,repairMech:R=>{l||h||P()||c?.phase!==(R==="field"?"prep":"upgrade")||c.repairMech()&&R==="field"&&L()},settings:R=>{Object.assign(o,R),R.graphics&&t.setGraphics(R.graphics),Lc("settings",o)},closeHelper:dt},o,Y),Ht=new dw(R=>{!c||l||h||P()||(R==="buy"?c.buyEmergencyTank():c.useEmergencyTank(),L())});function C(R){d=!0;const V=R.short?"short":"normal",G=R.score.total;G>a[V]&&(a[V]=G,Lc(R.short?"shortBest":"best",G))}function y(R){R.pointerType!=="touch"&&(g=R.target===i,f===null?f={x:R.clientX,z:R.clientY}:(f.x=R.clientX,f.z=R.clientY),x=t.aim(f.x,f.z))}window.addEventListener("pointermove",y),window.addEventListener("resize",()=>{f&&(x=t.aim(f.x,f.z))}),i.addEventListener("pointerdown",R=>{if(!(!c||l||h||P())){if(R.pointerType==="touch"){if(T||c?.phase!=="prep"&&c?.phase!=="combat")return;R.preventDefault(),n.unlock();const V=c?.phase==="prep";T={id:R.pointerId,x:R.clientX,y:R.clientY,aimX:R.clientX,aimY:R.clientY,place:V},x=t.aim(R.clientX,R.clientY),i.setPointerCapture(R.pointerId),v.spray=!V;return}y(R),L(),n.unlock(),c?.phase==="prep"&&R.button===0&&x&&E.attempt(c,x),c?.phase==="combat"&&(R.button===0&&(v.spray=!0,i.setPointerCapture(R.pointerId)),R.button===2&&(i.setPointerCapture(R.pointerId),$()))}}),i.addEventListener("pointermove",R=>{R.pointerType==="mouse"&&(R.button===2&&(R.buttons&2?$():et(!1)),R.button===0&&c?.phase==="combat"&&!l&&!h&&!P()&&(v.spray=!!(R.buttons&1))),T?.id===R.pointerId&&(T.aimX=R.clientX,T.aimY=R.clientY,x=t.aim(R.clientX,R.clientY))}),i.addEventListener("pointerup",R=>{if(T?.id===R.pointerId){if(T.place&&c?.phase==="prep"&&!l&&!h&&Math.hypot(T.x-R.clientX,T.y-R.clientY)<14){const V=t.aim(R.clientX,R.clientY);V&&E.tap(c,V)}Q()}});for(const R of["pointercancel","lostpointercapture"])i.addEventListener(R,V=>{T?.id===V.pointerId?Q():V.pointerType!=="touch"&&(v.spray=!1,(R!=="lostpointercapture"||!P())&&et(!0))});window.addEventListener("pointerup",R=>{R.pointerType!=="touch"&&(R.button===0&&(v.spray=!1),R.button===2&&et(!1))}),i.addEventListener("contextmenu",R=>R.preventDefault()),window.addEventListener("keydown",R=>{if(!c||P())return;if(R.code==="Escape"&&!R.repeat){R.preventDefault(),l==="bench"?j():A?at(!1):h?dt():l?j():J();return}if(l||h||R.altKey||R.ctrlKey||R.metaKey)return;if(c?.phase==="upgrade"&&/^(Digit|Numpad)[123]$/.test(R.code)){if(R.preventDefault(),!R.repeat){const Mt=c.choices[Number(R.code.at(-1))-1];Mt&&ut(Mt)}return}if(R.target instanceof HTMLElement&&R.target.closest("button, input, select, textarea, a[href]"))return;const{code:V}=R;if(n.unlock(),(xw[V]||V==="Space")&&(R.preventDefault(),M.add(V)),R.repeat)return;if(V==="ShiftLeft"||V==="ShiftRight"){R.preventDefault(),kt()&&M.add(V);return}if(V==="KeyF"){R.preventDefault(),U();return}if(V==="KeyQ"){R.preventDefault(),q.swap();return}V==="KeyE"&&_t(),V==="KeyR"&&c.useEmergencyTank(),V==="Space"&&c.phase==="combat"&&(v.pulse=!0);const G=gw[V];G&&it(G),V==="Enter"&&c.phase==="prep"&&K()}),window.addEventListener("keyup",R=>M.delete(R.code)),document.addEventListener("visibilitychange",()=>{document.hidden&&!h&&J()}),window.addEventListener("blur",()=>ie());function F(R){const V=(R-p)/1e3,G=Math.min(.1,V);p=R;const Mt=_()&&!!c&&!l&&!h&&!P()&&(c.phase==="prep"||c.phase==="combat");if(xt.active(Mt),Mt&&c){const ft=c.phase==="combat";for(const mt of["burst","pulse"]){const qt=xt.buttons.get(mt);qt.hidden!==!ft&&(qt.hidden=!ft)}const Dt=Math.ceil(c.player.pulseCooldown),yt=Dt?`Pulse ${Dt}s`:"Pulse";Lt.textContent!==yt&&(Lt.textContent=yt),Kt(wt,c.player,c.phase==="prep"||ft)}if(c&&!l&&!h&&!P()){const ft=+!!(M.has("KeyD")||M.has("ArrowRight"))-+!!(M.has("KeyA")||M.has("ArrowLeft")),Dt=+!!(M.has("KeyS")||M.has("ArrowDown"))-+!!(M.has("KeyW")||M.has("ArrowUp"));if(v.x=ft||xt.vector.x,v.z=Dt||xt.vector.z,v.glide=kt()&&(I||M.has("ShiftLeft")||M.has("ShiftRight")),T?x=t.aim(T.aimX,T.aimY):f&&(x=t.aim(f.x,f.z)),x){const yt=c?.phase==="prep"?1:1-Math.exp(-G*38*o.sensitivity);v.aim.x+=(x.x-v.aim.x)*yt,v.aim.z+=(x.z-v.aim.z)*yt}for(m+=G;m>=Da;){const yt=c.phase;v.spray&&!v.burst&&(Gt=0),c.step(Da,v),v.releaseBurst=!1,v.pulse=!1,m-=Da,yt!==c.phase&&(ie("phase"),E.reset())}}c&&!d&&(c.evicted||c.phase==="defeat")&&C(c),c?.build&&c.phase==="prep"&&!l&&!h&&!P()&&!_()&&g&&f&&E.hover(t.aim(f.x,f.z));const ht=E.draw(l||h?null:c,_());Wt.draw(c,l,h,c?.short?a.short:a.normal,ht),c&&Ht.draw(c),se.draw(v.burst&&c&&!P()?c.player:null,_()?null:f);const St=[];if(c?.phase==="combat")for(const ft of c.landings){if(ft.phase==="depart")continue;const Dt=ft.quay[0].toUpperCase()+ft.quay.slice(1)+" quay";St.push(`${Dt} · ${ft.phase==="unload"?"Ramp down":"Ship inbound"}`)}b.hidden=St.length===0;const Et=St.join(`
`);b.textContent!==Et&&(b.textContent=Et),s.draw(c&&!l&&!h?c:null);const st=c?A?"district":_()?"follow":"field":"attract";!document.hidden&&!l&&!h&&t.sampleFrame(V),t.draw(c??r,G,o.reduced,st,ht),c?(n.render(c.events,!l&&!h&&!P()&&c.player.spraying,c.player.water,o.volume,!l&&!h&&!P()&&c.phase==="combat"?"game":"calm",c.enemies.length,!l&&!h&&!P()&&c.player.thrusting),c.events.length=0):n.render(r.events,!1,r.player.water,o.volume,"calm"),requestAnimationFrame(F)}e&&nt(!0),requestAnimationFrame(F)}const Ah=document.querySelector("#street");if(!Ah)throw new Error("Missing street canvas");Ah.tabIndex=-1;Mw(Ah);function Mw(i){const t=new URLSearchParams(location.search);try{_w(i,new rw(i),t.get("short")==="1")}catch(e){const n=document.createElement("p");n.setAttribute("role","alert"),n.className="startup-error",n.textContent="Streetbusters could not open the street. Try a browser with WebGL 2 enabled, then reload.",document.body.append(n),console.error(e)}}
