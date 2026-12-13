(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const $d={width:["jet","M13 26H19V21H13ZM16 17V5M11 17L4 8M21 17L28 8"],reach:["jet","M4 13H10V19H4ZM14 16H28M22 10L28 16L22 22M14 9H18M14 23H18"],force:["jet","M5 23A12 12 0 1 1 27 23M16 20L24 11M14 20A2 2 0 1 0 18 20A2 2 0 1 0 14 20M8 16H9M16 8V9"],tank:["jet","M11 8V4H21V8M7 8H25V27H7ZM7 18Q12 14 16 18T25 18"],refill:["jet","M16 5Q8 15 8 20A8 8 0 0 0 24 20Q24 15 16 5ZM12 19H20M16 15V23"],recycle:["jet","M6 13A10 10 0 0 1 24 10L26 13M26 7V13H20M26 19A10 10 0 0 1 8 22L6 19M6 25V19H12"],sprinkler:["works","M8 27H24M16 27V18M12 17H20M14 13Q9 4 4 12M18 13Q23 4 28 12M16 8V4"],barrier:["works","M4 10H28V20H4ZM7 20V26M25 20V26M6 20L13 10M13 20L20 10M20 20L27 10"],helper:["gear","M6 10H26V25H6ZM16 10V5M14 5H18M12 16V18M20 16V18M3 15V20M29 15V20"],permit:["works","M7 5H20L25 10V27H7ZM19 5V11H25M11 18L15 22L21 15"],economy:["works","M6 9C6 3 26 3 26 9S6 15 6 9V23C6 29 26 29 26 23V9M6 16C6 22 26 22 26 16"],rotor:["gear","M11 12H21L24 18L16 25L8 18ZM3 8H11M21 8H29M7 8V15M25 8V15M14 17H18"],ring:["gear","M5 16A11 11 0 1 0 27 16A11 11 0 1 0 5 16M11 16A5 5 0 1 0 21 16A5 5 0 1 0 11 16"],gate:["gear","M9 5H5V27H9M23 5H27V27H23M18 6L11 17H21L14 26"],coil:["gear","M4 16H9C9 5 24 5 24 12S8 20 8 13S23 5 23 16S8 27 8 20S23 13 23 16H28"],magnet:["gear","M5 6H12V17A4 4 0 0 0 20 17V6H27V17A11 11 0 0 1 5 17ZM5 11H12M20 11H27"],basin:["evolution","M4 14Q6 26 16 26T28 14M16 4V18M10 12L16 18L22 12M11 28H21"],surge:["evolution","M16 5L12 16H20L16 27M9 10Q4 16 9 22M23 10Q28 16 23 22"],wing:["evolution","M13 13H19V19L16 23L13 19ZM9 13L4 10L7 18L10 19M23 13L28 10L25 18L22 19M16 9V6"],patch:["supply","M12 5H20V12H27V20H20V27H12V20H5V12H12Z"],flush:["supply","M16 4Q8 14 8 19A8 8 0 0 0 24 19Q24 14 16 4ZM12 19Q12 23 16 23"],voucher:["supply","M4 8H28V13A3 3 0 0 0 28 19V24H4V19A3 3 0 0 0 4 13ZM19 8V11M19 15V17M19 21V24M9 16H14"]};function Ep(i){return $d[i][1]}function jd(i,t){const[e,n]=$d[t];i.dataset.stamp=e;const s=document.createElement("span");s.className="part-stamp",s.setAttribute("aria-hidden","true");const r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.setAttribute("viewBox","0 0 32 32");const a=document.createElementNS(r.namespaceURI,"path");a.setAttribute("d",n),r.append(a),s.append(r),i.prepend(s)}class Tp{pause=document.querySelector("#pause-controls");spawn=document.getElementById("spawn-controls");run=null;dismissed=!1;constructor(t){const e=document.querySelector("#field-controls-guide").content;for(const n of document.querySelectorAll("[data-field-controls]")){const s=e.cloneNode(!0);if(n.dataset.fieldControls==="quick")for(const r of s.querySelectorAll("dl > div"))r.dataset.quick?r.querySelector("dd").textContent=r.dataset.quick:r.remove();n.append(s)}document.getElementById("dismiss-spawn-controls").addEventListener("click",()=>{this.dismissed=!0,this.spawn.hidden=!0,t()})}drawPause(t){this.pause.hidden=!t,this.pause.open=!1}drawSpawn(t,e){t!==this.run&&(this.run=t,this.dismissed=!1);const n=e&&!this.dismissed&&t?.phase==="prep"&&t.wave===1&&t.map.district==="croatia";this.spawn.hidden===n&&(this.spawn.hidden=!n)}}const Th=["performance","balanced","ultra"],Kd={ultra:{maxDpr:2,pixels:43e5,effects:1},balanced:{maxDpr:1,pixels:2e6,effects:.57},performance:{maxDpr:.76,pixels:9e5,effects:.3}};function Jd(i){return i==="ultra"||i==="balanced"||i==="performance"?i:"auto"}function Ap(i,t,e,n){const{maxDpr:s,pixels:r}=Kd[i];return Math.min(n,s,Math.sqrt(r/Math.max(1,t*e)))}class Cp{mode="auto";index=2;time=0;frames=0;slow=0;stableWindows=0;get tier(){return this.mode==="auto"?Th[this.index]:this.mode}select(t){t!==this.mode&&(this.mode=t,this.index=2,this.time=this.frames=this.slow=this.stableWindows=0)}sample(t){if(this.mode!=="auto"||t<=0||t>=.5||(this.time+=t,this.frames++,t>.025&&this.slow++,this.time<1.6))return;const e=this.time/this.frames,n=this.slow/this.frames;e>.023||n>.28?(this.index=Math.max(0,this.index-1),this.stableWindows=0):e<.018&&n<.06?(this.stableWindows++,this.stableWindows>=4&&(this.index=Math.min(Th.length-1,this.index+1),this.stableWindows=0)):this.stableWindows=0,this.time=this.frames=this.slow=0}}const Rp={croatia:{name:"Croatia",site:"Luka District",code:"HR–01"},europe:{name:"Central Europe",site:"Tram Quarter",code:"CE–02"},canada:{name:"Canada",site:"Northbank",code:"CA–03"}},ai={planter:{name:"Planter",cost:8,hp:34,description:"Absorbs nearby sludge and briefly blocks machines, but breaks easily."},barrier:{name:"Technical Debt",cost:6,hp:180,description:"Reinforced barricade that resists enemy strikes; expires when the shift ends."},sprinkler:{name:"Sprinkler",cost:18,hp:28,description:"Softens bots and cleans pavement. Clustered heads share one line and lose pressure."},tap:{name:"Field tap",cost:22,hp:38,description:"A backup tap that refills an idle hose automatically."}},Ac=300,Cc=Ac/4,Fr={width:{name:"Mist Conduct",description:"Widen the hose stream by 25%."},reach:{name:"Extended Jurisdiction",description:"Spray 1.5 m farther."},force:{name:"Water Under Pressure",description:"Increase knockback and saturation."},tank:{name:"Context Window",description:`Add ${Cc} L to your tank and refill the extra space.`},refill:{name:"Constitutional Plumbing",description:"Refill 40% faster."},recycle:{name:"Prompt Caching",description:"Use 12% less water per second of spraying."},sprinkler:{name:"Prompt Injection",description:"Adds a light sprinkler pulse every 9, 7, or 5 seconds at ranks 1–3."},barrier:{name:"Debt Restructuring",description:"Existing and new barricades and planters gain 40 HP."},helper:{name:"AGI Soon™",description:"Clanker field grants recharge faster."},permit:{name:"Hallucinated Permit",description:"Your next repair costs 4 CP instead of 10 CP."},economy:{name:"Token Economy",description:"Earn 2 extra CP at the end of each wave."}},Ze=192,be={courier:{cost:1,hp:18,speed:3.05,radius:.34,mass:.77,reward:2,hit:8},clerk:{cost:1,hp:20,speed:2.15,radius:.39,mass:1,reward:2,hit:11},sludge:{cost:1,hp:21,speed:1.65,radius:.46,mass:.8,reward:2,hit:8},dozer:{cost:4,hp:92,speed:1.35,radius:.62,mass:4,reward:6,hit:26},inspector:{cost:3,hp:45,speed:1.85,radius:.42,mass:1.3,reward:4,hit:19},drone:{cost:3,hp:32,speed:1.9,radius:.45,mass:1.2,reward:4,hit:11},replicator:{cost:6,hp:110,speed:1.05,radius:.66,mass:3.5,reward:8,hit:22},developer:{cost:5,hp:80,speed:1.42,radius:.63,mass:3.8,reward:7,hit:18},permit:{cost:0,hp:180,speed:1.05,radius:.87,mass:7,reward:16,hit:32},fund:{cost:0,hp:230,speed:1.15,radius:.97,mass:8,reward:18,hit:39},market:{cost:0,hp:345,speed:1.15,radius:1.05,mass:10,reward:26,hit:52}},Tr=1.1,Qd=i=>i==="inspector"?.72:be[i].mass>=4?.9:.45,Us={drone:{radius:1.35,windup:.85},developer:{radius:2.1,windup:1.55},permit:{radius:2.1,windup:1.35},fund:{radius:2.8,windup:1.15},market:{radius:3,windup:1.7}},Pp={permit:"The Permit Office is filing a claim. Spray it hard during the windup to shred the paperwork.",fund:"The Property Fund aims at where you were. Bait its buyout away from the neighborhood.",market:"The Housing Market opens its shutters after stamping. Dodge the stamp, then soak the core."},Lp={3:"permit",6:"fund",10:"market"},$a={3:"Your hose now uses 15% more water per second. Procurement calls it extended streaming.",4:"Dispatch to the Tram Quarter. Upgrades and civic points carry over.",5:"One public tap has closed. The other remains on the municipal supply.",7:"Dispatch to Northbank. The old rail yard is now a construction zone.",9:"Barricade permits are revoked. Existing barriers lose HP during combat.",10:"The Housing Market is inbound. Hold at least one objective until the clock runs out."},Ip=[{question:"How does this shit work?",answer:"Hold LMB to spray. Hold RMB and release Counterjet to shove clankers. Space fires Pulse. Buy defenses during prep. I can write your work order, but I cannot get the hose wet for you."},{question:"Why is my water gone?",answer:"Stop spraying beside an active blue tap to refill automatically. An empty tank still gives you a weak trickle. You're absolutely right. Water should not have a token limit."},{question:"Why are there more bots?",answer:"More units are budgeted each wave. A cleaner district earns more civic points but attracts more investment. I regret to inform you that your street has scaled."},{question:"Can I win?",answer:"Keep an objective standing through ten waves to complete the run. Rezoning still goes through. I can help draft an appeal, but not a lease."},{question:"Fix my build.",answer:"Put a barrier and a sprinkler near the objective, leaving a lane open. Use the pulse to buy time to refill. I have prepared a patch. Permission to turn on the tap?"}],Ar=256,Dp=[13982779,7519924,15181891,9545392,11233664,6982593,10663044,12884848];class Up{parts=[];cache=[];next=0;clear(){for(;this.parts.length;)this.cache.push(this.parts.pop());this.next=0}shatter(t,e=0,n){let s=(t.livery^Math.imul(t.id,73244475))>>>0;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=be[t.kind].radius,o=a>.8?9:a>.48?6:4,c=o+(e>=20?2:e>=3?1:0);for(let l=0;l<c;l++){let h;this.parts.length===Ar?h=this.parts[this.next++%Ar]:(h=this.cache.pop()??{},this.parts.push(h));const d=t.facing+(l+r()*.4)*Math.PI*2/c;h.shape=l>=o?1:l%3;const u=h.shape===1,f=(u?2:1.18)+r()*(u?3.2:2);h.x=h.originX=t.x+Math.sin(d)*a*.5,h.z=h.originZ=t.z+Math.cos(d)*a*.5,h.y=(t.kind==="drone"?1.15:.25)+r()*a;const m=u?.31:.18;h.vx=Math.sin(d)*f+Math.max(-3,Math.min(3,(t.vx??0)*m)),h.vz=Math.cos(d)*f+Math.max(-3,Math.min(3,(t.vz??0)*m)),n&&(h.vx+=(t.x-n.x)*3.8,h.vz+=(t.z-n.z)*3.8),h.vy=(u?2.8:1.25)+r()*2.9,h.spin=(r()<.5?-1:1)*(u?10:4.7)*(.58+r()),h.angle=d,h.size=(.18+r()*.23+(u?.1:0))*Math.sqrt(a/.4),h.age=0,h.life=1.6+r()*1.45,h.color=h.shape===0?3292489:h.shape===2?10726059:Dp[t.livery&7]}}jet(t,e,n,s,r,a,o=0){for(const c of this.parts){const l=c.x-t.x,h=c.z-t.z,d=l*e+h*n;if(d<0||d>s||Math.abs(l*n-h*e)>r+d*o+c.size*.4)continue;const u=Math.min(7,a/Math.max(.27,c.size));c.vx=Math.max(-9,Math.min(9,c.vx+e*u)),c.vz=Math.max(-9,Math.min(9,c.vz+n*u)),c.vy=Math.min(5.8,c.vy+u*.17),c.spin=Math.min(13,c.spin+u*.5)}}step(t,e){for(let n=this.parts.length-1;n>=0;n--){const s=this.parts[n];if((s.age+=t)>=s.life){const h=this.parts.pop();n<this.parts.length&&(this.parts[n]=h),this.cache.push(s);continue}const r=s.x+s.vx*t,a=s.z+s.vz*t;e?.(r,s.z)?s.vx*=-.32:s.x=r,e?.(s.x,a)?s.vz*=-.32:s.z=a,s.vy-=9.8*t,s.y+=s.vy*t;let o=.4;const c=Math.max(.055,s.size*(s.shape===1?.18:.32));s.y<=c&&(s.y=c,s.vy=s.vy<-.75?-s.vy*(s.shape===0?.49:s.shape===1?.34:.23):0,o=s.shape===0?2.4:4.1);const l=Math.max(0,1-t*o);s.vx*=l,s.vz*=l,s.spin*=l,s.angle+=s.spin*t}}}const Ah={x:-3.5,z:2.5},Ch={croatia:2,europe:5,canada:8},kp=["refill","recycle","sprinkler"],Rh={1:"Clerks file claims on buildings; sludge fouls lanes. Put a sprinkler by a property.",2:"Dozers can break barricades. Save a pulse for lighter machines piling up behind them.",3:"Permit Office: interrupt its windup with sustained spray.",4:"Inspectors target field equipment. Interrupt them before they can disable it.",5:"Drones fly over barricades and foul the ground. Keep a lane clear to the west tap.",6:"Developers convert damaged buildings. Bait the Property Fund’s marked attack away from homes.",7:"Replicators print clerks. Hit the printers first or budget for a lot of paper.",10:"The Housing Market opens its shutters after stamping. Spray then, and hold one property."},Ph=["Technically, you increased the value of the property you are being evicted from.","No bugs found. Four new laws generated.","The investors have proposed affordable square footage. Singular."],tf=21,zp=30,Np=24;function Mn(i){return i==="canada"?28:i==="europe"?25:tf}function Xi(i,t="croatia"){return Mn(t)+.43*Math.sin(3*i+.58)+.26*Math.cos(5*i-.8)}function Gn({x:i,z:t},e="croatia"){return Xi(Math.atan2(t,i),e)-Math.hypot(i,t)}function ql({x:i,z:t}){return Math.abs(i)>=zp/2||Math.abs(t)>=Np/2}function Yl(i){if(!(i.z<-17||i.z>=-14||i.x<-15||i.x>=9))return Math.abs(i.x)<2||Math.abs(i.x+10)<2?"bridge":"water"}function Fp({x:i,z:t}){return i>=5&&i<17&&t>=12&&t<19}function Op(i,t){const e=Gn(i,t),{x:n,z:s}=i;if(t==="europe"){if(Yl(i))return"paving";if(s>=-19&&s<-17&&Math.abs(n)<15)return"rail";if(s>=-21&&s<-12&&Math.abs(n)<15)return"paving"}return t==="canada"&&Fp(i)?"paving":Math.min(Math.abs(n),Math.abs(s))<2?"road":e<1.3?"paving":e<4.3||Math.abs(Math.abs(n)-Math.abs(s))*.7071<(t==="canada"?2.5:1.5)?"road":"garden"}const zt=(Mn("canada")+1)*2,Ie=zt,br=zt*Ie,ce=-1;function Bt(i,t){const e=Math.floor(i+zt/2),n=Math.floor(t+Ie/2);return e<0||e>=zt||n<0||n>=Ie?ce:n*zt+e}function ee(i,t){return Math.hypot(i.x-t.x,i.z-t.z)}function Bp(i){return i<=3?"croatia":i<=6?"europe":"canada"}function Ve(i,t,e,n,s){return{x:i,z:t,w:e,d:n,style:s}}function Eo(i,t,e,n,s,r=3){return{...Ve(i,t,r,3,s),name:e,hp:n,capacity:n}}const Hp={croatia:()=>[Ve(-10.5,-9.5,5,3,0),Ve(-5,-10,4,2,1),Ve(10.5,-9.5,5,3,2),Ve(-10,8.5,2,3,2),Ve(-11.5,10.5,3,1,1),Ve(9.5,9.5,5,3,0)],europe:()=>[Ve(-11,-9,4,4,1),Ve(-5.5,-9,3,4,2),Ve(10.5,-9,5,4,0),Ve(-11.5,9.5,3,3,2),Ve(9,9.5,4,3,1)],canada:()=>[Ve(-10,-9.5,6,3,1),Ve(10,-9.5,6,3,2),Ve(-11,9.5,4,3,0),Ve(11,6,4,2,0)]},Vp={croatia:["Marina Flats","Old Post House","Market Square"],europe:["Co-op Housing","Tram Depot","Union Square"],canada:["Northbank Co-op","Maple Court","Library Commons"]},Rc={croatia:{avenue:2,cross:2},europe:{avenue:3,cross:2},canada:{avenue:4,cross:3}};function Gp({x:i,z:t}){const e=!ql({x:i,z:t})&&Math.abs(i)>=13.5&&Math.abs(t)>=5.5,n=Math.abs(i)>=3.5&&Math.abs(i)<=5.5&&t===-8.5;return e||n}function ef({x:i,z:t}){return i>=5&&i<15&&t>=7&&t<12}function Wp(i,t,e){const n=Math.abs(t.x),s=Math.abs(t.z),{avenue:r,cross:a}=Rc[i];return ja(e,t.x,t.z)?"paving":i==="europe"&&t.z===-.5?"rail":n<r||s<a||t.z===-5.5&&n>4||t.z>=3&&t.z<5&&n>7?"road":i==="croatia"&&t.z>3&&t.x<-11&&t.x>-14||i==="canada"&&ef(t)?"paving":n>9&&s>3?"garden":"paving"}function Xp(i,t,e,n){const s=i%zt-zt/2+.5,r=Math.floor(i/zt)-Ie/2+.5,a={x:s,z:r,ground:"paving",solid:!1,dirt:0,wet:0,claimed:!1};if(Gn(a,t)<0)return a.solid=!0,a;if(ql(a))return a.ground=Op(a,t),t==="europe"&&Yl(a)==="water"&&(a.solid=!0),t==="canada"&&(r===12.5||r===18.5)&&s>9&&s<13&&(a.solid=!0),t==="europe"&&r===-2.5&&Math.abs(s-16.8)<1.35&&(a.solid=!0),a;const o=t==="canada"&&Gp(a);return a.solid=o||e.some(c=>ja(c,s,r))||ja(n[0],s,r)||ja(n[1],s,r),o?a.ground="garden":a.solid||(a.ground=Wp(t,a,n[2])),a}function Lh(i){const t=Hp[i]();t.push({...Ve(-6,6.5,4,1,0),inhabited:!0});const[e,n,s]=Vp[i],r=[Eo(-6.5,-3.5,e,150,0),Eo(6.5,-3.5,n,150,1),Eo(.5,1.5,s,170,2,i==="europe"?5:3)],a=Array.from({length:br},(l,h)=>Xp(h,i,t,r)),o=[{x:-14.5,z:-.5},{x:14.5,z:-.5},{x:.5,z:-11.5},{x:.5,z:11.5}];i==="europe"&&o.push({x:-14.5,z:4.5},{x:14.5,z:-4.5});const c=Mn(i)-2.5;return o.push({x:-c,z:-.5},{x:c,z:-.5},{x:.5,z:-c},{x:.5,z:c}),{district:i,tiles:a,buildings:t,objectives:r,taps:[{x:-4.5,z:3.5,active:!0},{x:5.5,z:4.5,active:i!=="canada"}],helper:{x:-2.5,z:5.5},start:{x:.5,z:5.5},gates:o}}function qp(i){for(const t of i.tiles)t.solid||!ef(t)||(t.ground="construction",t.claimed=!0)}function ja(i,t,e){return Math.abs(t-i.x)<i.w/2&&Math.abs(e-i.z)<i.d/2}function Cr(i,t){const e=Math.abs(t.x-i.x),n=Math.abs(t.z-i.z);return e<=i.w/2+.5&&n<=i.d/2+.5&&(e<=i.w/2||n<=i.d/2)}class ks{distance=new Int16Array(br);target=new Int8Array(br);queue=new Int16Array(br);count=0;clear(){this.distance.fill(-1),this.target.fill(-1),this.count=0}seed(t,e=0){this.distance[t]>=0||(this.distance[t]=0,this.target[t]=e,this.queue[this.count++]=t)}fill(t,e=ce){const n=this.distance;for(let s=0;s<this.count;s++){const r=this.queue[s],a=r%zt;for(let o=0;o<4;o++){if(o===0&&a===0||o===1&&a===zt-1)continue;const c=r+Ih[o];c<0||c>=br||n[c]>=0||c===e||t(c)||(n[c]=n[r]+1,this.target[c]=this.target[r],this.queue[this.count++]=c)}}}next(t){if(this.distance[t]<=0)return t;const e=t%zt;for(let n=0;n<4;n++){if(n===0&&e===0||n===1&&e===zt-1)continue;const s=t+Ih[n];if(this.distance[s]===this.distance[t]-1)return s}return t}}const Ih=[-1,1,-zt,zt],Os=5,oa=1.65,Dh=Array.from({length:Os},(i,t)=>{const e=t/Os*Math.PI*2-Math.PI/2;return{x:1.4*Math.cos(e),z:1.4*Math.sin(e)}}),Yp=[[0,1],[1,0],[0,-1],[-1,0]],ca=(i,t)=>(i.x-t.x)**2+(i.z-t.z)**2;function Uh(i,t,e,n){const s=Bt(e.x,e.z);if(s===ce||i.blocked(s))return;const r=new Set([s]),a=[s],o=new Set;for(let l=0;l<a.length;l++){const h=i.map.tiles[a[l]];i.navigation.distance[a[l]]>=0&&ca(h,i.player)>=.85**2&&!t.some(d=>d.hp>0&&ca(h,d)<(be.courier.radius+be[d.kind].radius+.1)**2)&&o.add(h);for(const[d,u]of Yp){const f=Bt(h.x+d,h.z+u);f===ce||r.has(f)||(r.add(f),ca(i.map.tiles[f],e)<=4.5**2&&!i.blocked(f)&&a.push(f))}}if(o.size<Os)return;const c=[];if(n)for(let l=0;l<n.length;l++){const h=i.map.tiles[Bt(n[l].x,n[l].z)];o.delete(h)&&(c[l]={x:h.x,z:h.z})}for(let l=0;l<Os;l++){if(c[l])continue;const h=n?.[l]??{x:e.x+Dh[l].x,z:e.z+Dh[l].z};let d,u=1/0;for(const f of o){const m=ca(f,h);m<u&&(d=f,u=m)}if(!d)return;o.delete(d),c[l]={x:d.x,z:d.z}}return c}const Zp=2,kh=4,zh=9,Qs=.54,Nh=2.6,$p=3,Pc=i=>Math.min(1,Math.max(0,i)),la=i=>{const t=Pc(i);return t*t*(3-2*t)};function Fh(i,t){const e=t==="south";return{quay:t,apron:e?{x:.5,z:i-2.5}:{x:i-2.5,z:-.5},lip:e?{x:.5,z:i-.6}:{x:i-.6,z:-.5},outward:e?{x:0,z:1}:{x:1,z:0},yaw:e?Math.PI:-Math.PI/2}}class jp{vessels=[];shipments=[];schedule(t,e,n){e.length&&this.shipments.push({berth:t,cargo:e.slice(),delay:n,craft:null,phaseTime:0,gap:0,waited:0,stalled:!1})}redirect(t,e){const n=this.shipments.find(s=>s.berth.quay===t.quay&&s.craft&&s.craft.phase!=="depart");n?n.cargo.push(...e):this.schedule(t,e,0)}clear(){this.shipments.length=this.vessels.length=0}step(t,e,n){const s=e?3.6:zh,r=e?.18:.32;for(let a=0;a<this.shipments.length;a++){const o=this.shipments[a];let c=o.craft;if(!c){if(o.delay-=t,o.delay>1e-8||this.vessels.some(d=>d.quay===o.berth.quay))continue;const{berth:l,cargo:h}=o;o.craft=c={quay:l.quay,berth:l,phase:"approach",x:l.lip.x,z:l.lip.z,ramp:0,wake:.34,cargo:h,unloaded:0,crossing:0},this.position(c,s),this.vessels.push(c),n.inbound(c)}switch(o.phaseTime+=t,c.phase){case"approach":{const l=Pc(o.phaseTime/(e?.93:2.35)),h=l*(2-l);this.position(c,(1-h)*s),c.wake=(1-l)*.92,l>=1&&(c.phase="ramp",o.phaseTime=0);break}case"ramp":c.ramp=la(o.phaseTime/Qs),o.phaseTime>=Qs&&(c.phase="unload",o.phaseTime=0,o.gap=r,n.ramp(c));break;case"unload":{if(o.gap-=t,o.waited+=t,c.crossing=o.stalled?.88:la(1-o.gap/r),o.gap>0)break;o.gap=r;const l=c.unloaded,h=Math.min(o.cargo.length,c.unloaded+$p);for(;c.unloaded<h&&n.unload(o.cargo[c.unloaded],o.berth,c.unloaded);)c.unloaded++,o.waited=0;o.stalled=l===c.unloaded,c.crossing=o.stalled?.88:0,o.stalled&&o.waited>=(e?1:2.5)&&(o.waited=0,n.divert(o.cargo.slice(c.unloaded),o.berth)&&(o.cargo.length=c.unloaded)),c.unloaded===o.cargo.length&&(c.phase="depart",o.phaseTime=0);break}case"depart":{const l=o.phaseTime;c.ramp=1-la(l/Qs);const h=Pc((l-Qs)/(Nh-Qs));this.position(c,la(h)*zh),c.wake=h*.72,l>=Nh&&(this.vessels.splice(this.vessels.indexOf(c),1),this.shipments.splice(a--,1));break}}}}position(t,e){const{lip:n,outward:s}=t.berth;t.x=n.x+s.x*(kh+e),t.z=n.z+s.z*(kh+e)}}const ro=36,ao=7,nf=.23,Kp=[-.31,0,.31],Jp=[-.52,-.26,0,.26,.52],Qp=Array.from({length:ao},(i,t)=>t*Math.PI*2/ao),t0={offsets:[0],reach:5.25,travel:6.25,windup:.39,damage:6,speed:9,recharge:2.4,turnRate:1.04},Zl={offsets:Kp,reach:7.5,travel:9,windup:.43,damage:11,speed:10.8,recharge:1.28,turnRate:.87},e0={...Zl,offsets:[0]},n0={...Zl,offsets:Jp,damage:12,recharge:.7},i0={offsets:Qp,reach:7,travel:8.5,windup:.525,damage:13,speed:8.9,recharge:.7,turnRate:.73};function ha(i,t){return t===1&&i==="sludge"?t0:t>=2&&i==="dozer"?t<6?Zl:n0:t>=6&&i==="developer"?e0:t>=7&&i==="replicator"?i0:void 0}const Sr=.45,Oh=Sr+.32,Cs=5,sf=43.2*Math.PI/180,rf=Math.cos(sf);function tr(i,t,e,n,s,r){if(i(Bt(t,e)))return 0;const a=Math.ceil(r*7);for(let o=1;o<=a;o++){const c=r*o/a;if(i(Bt(t+n*c,e+s*c)))return r*(o-1)/a}return r}class s0{bolts=[];pool=[];owner=null;recharge=0;guardTime=0;guardBudget=0;guardX=0;guardZ=0;ready(t){return this.owner===null&&this.recharge<=0&&this.bolts.length+t<=ro}arm(t,e,n,s,r){if(!this.ready(s.offsets.length))return;const a={from:{x:e.x,z:e.z},heading:Math.atan2(n.z-e.z,n.x-e.x),duration:s.windup,rays:s.offsets.map(()=>({dx:0,dz:0,length:0}))};return this.track(a,e,n,s,0,0,r),this.owner=t,a}track(t,e,n,s,r,a,o){const c=Math.min(a,r-nf),l=n.x-e.x,h=n.z-e.z;if(c>0&&l*l+h*h>.01){let d=Math.atan2(h,l)-t.heading;const u=2*Math.PI;d>Math.PI?d-=u:d<-Math.PI&&(d+=u);const f=s.turnRate*c;t.heading+=Math.max(-f,Math.min(f,d)),t.heading>Math.PI?t.heading-=u:t.heading<-Math.PI&&(t.heading+=u)}t.from.x=e.x,t.from.z=e.z;for(const[d,u]of t.rays.entries()){const f=t.heading+s.offsets[d];u.dx=Math.cos(f),u.dz=Math.sin(f),u.length=tr(o,e.x,e.z,u.dx,u.dz,s.travel)}}fire(t,e,n){if(t===this.owner){this.owner=null,this.recharge=n.recharge;for(const s of e.rays){if(s.length<.18||this.bolts.length>=ro)continue;const r=this.pool.pop()??{x:0,z:0,dx:0,dz:0,speed:0,damage:0,remaining:0,pass:"new"};r.pass="new",r.x=e.from.x,r.z=e.from.z,r.dx=s.dx,r.dz=s.dz,r.remaining=s.length,r.speed=n.speed,r.damage=n.damage,this.bolts.push(r)}}}cancel(t){t===this.owner&&(this.owner=null,this.recharge=.45)}startCounterjet(t,e,n,s){const{x:r,z:a}=t,o=e.x-r,c=e.z-a,l=Math.hypot(o,c)<.03?-Math.PI/2:Math.atan2(c,o);this.guardTime=.2,this.guardBudget=3,this.guardX=Math.cos(l),this.guardZ=Math.sin(l);const h={x:r,z:a};for(let d=-2;d<=2;d++){const u=l+d*sf/2,f=Math.cos(u),m=Math.sin(u),x=tr(n,r,a,f,m,Cs);x>0&&s.push({kind:"counterjet",from:h,at:{x:r+f*x,z:a+m*x}})}}sweepCounterjet(t,e,n,s){if(!(this.guardTime<=1e-8))for(this.guardTime-=t;this.guardBudget>0;){let r=-1,a=Cs;for(let c=0;c<this.bolts.length;c++){const l=this.bolts[c],h=l.x-e.x,d=l.z-e.z;if(h*l.dx+d*l.dz>=0)continue;const u=Math.hypot(h,d);u>a||h*this.guardX+d*this.guardZ<u*rf||tr(n,e.x,e.z,h/u,d/u,u)<u||(a=u,r=c)}if(r<0)return;const[o]=this.bolts.splice(r,1);s.push({kind:"splash",at:{x:o.x,z:o.z},strength:1.1}),this.pool.push(o),this.guardBudget--}}clear(){this.guardTime=0,this.pool.push(...this.bolts),this.bolts.length=0,this.owner=null,this.recharge=0}step(t,e,n,s,r){this.recharge=Math.max(0,this.recharge-t);for(let a=this.bolts.length-1;a>=0;a--){const o=this.bolts[a],c=Math.min(o.remaining,o.speed*t),l=tr(n,o.x,o.z,o.dx,o.dz,c),h=e.x-o.x,d=e.z-o.z,u=h*o.dx+d*o.dz,f=Math.max(0,Math.min(l,u)),m=o.x+f*o.dx,x=o.z+f*o.dz,g=e.x-m,p=e.z-x,M=g*g+p*p,v=M<=Sr*Sr&&!n(Bt(m+g*.5,x+p*.5));v?s(o.damage):o.pass!=="past"&&l>0&&(u>l?o.pass="approaching":(r&&(u>=0||o.pass==="approaching")&&M>Sr*Sr&&M<=Oh*Oh&&tr(n,m,x,g,p,1)===1&&r(),o.pass="past")),o.x+=o.dx*l,o.z+=o.dz*l,o.remaining-=l,(v||l<c||o.remaining<=1e-8)&&(this.pool.push(o),this.bolts[a]=this.bolts[this.bolts.length-1],this.bolts.pop())}}}const er=Math.ceil(zt/2),To=Math.ceil(Ie/2);class r0{head=new Int16Array(er*To);next=new Int16Array(Ze);separate(t){this.head.fill(-1);for(let e=0;e<t.length;e++){const n=t[e];if(n.hp<=0)continue;const s=Math.floor((n.x+zt/2)*.5),r=Math.floor((n.z+Ie/2)*.5);if(s<0||s>=er||r<0||r>=To)continue;for(let o=Math.max(0,r-1);o<=Math.min(To-1,r+1);o++)for(let c=Math.max(0,s-1);c<=Math.min(er-1,s+1);c++)for(let l=this.head[o*er+c];l>=0;l=this.next[l]){const h=t[l];if(n.kind==="drone"!=(h.kind==="drone"))continue;const d=Math.min(1.05,(be[n.kind].radius+be[h.kind].radius)*.83);let u=n.x-h.x,f=n.z-h.z;const m=u*u+f*f;if(m>=d*d)continue;const x=Math.sqrt(m);x<.001?(u=(n.id^h.id)&1?1:-1,f=0):(u/=x,f/=x);const g=Math.min(.52,(d-x)*1.6),p=g/Math.max(1,be[n.kind].mass),M=g/Math.max(1,be[h.kind].mass);n.vx+=u*p,n.vz+=f*p,h.vx-=u*M,h.vz-=f*M}const a=r*er+s;this.next[e]=this.head[a],this.head[a]=e}}}const Bh=[2,2,2,1,0,2,1,0,1,2],a0=3;function o0(i,t){return Math.round((9+(i-1)*2.4)*(t?.62:1))}const Rr=["narrow","triple","wide","rotary","hammer"],Lc={standard:{label:"Standard",reach:1,consumption:1,push:1},bank:{label:"Bank Shot",reach:.85,consumption:1.15,push:1},saver:{label:"Flow Saver",reach:1,consumption:.8,push:.7}},si={narrow:{label:"Needle",description:"Long, precise jet. Pick off the lead clanker.",reach:1.24,damage:1.1,push:1.05,consumption:.88,width:.2,flare:.025,angles:[0]},triple:{label:"Trident",description:"Three angled jets cover one street and both flanks.",reach:1,damage:.88,push:.89,consumption:1.02,width:.22,flare:.035,angles:[0,-.31,.31]},wide:{label:"Street Fan",description:"A short, broad sheet for clearing a whole crowd.",reach:.78,damage:.64,push:.82,consumption:1.06,width:.26,flare:.074,angles:[0,-.24,.24,-.48,.48]},rotary:{label:"Twin Rotor",description:"Two jets sweep from side to side without turning the hose.",reach:1.06,damage:.76,push:1.02,consumption:.97,width:.24,flare:.052,angles:[-.16,.16]},hammer:{label:"Water Hammer",description:"Heavy pressure slugs knock the lead clanker back.",reach:.94,damage:1.8,push:6.4,consumption:2.45,width:.39,flare:.068,angles:[0]}};function c0(i,t){return i!=="hammer"||t%.48<.18}function l0(i,t){return i==="rotary"?Math.sin(t*7.5)*.48:0}class h0{heading=0;front=0;turning=0;live=!1;reset(){this.live=!1,this.front=this.turning=0}advance(t,e,n,s){const r=Math.hypot(e,n)<.03?-Math.PI/2:Math.atan2(n,e);this.live||(this.heading=r,this.live=!0);const a=Math.atan2(Math.sin(r-this.heading),Math.cos(r-this.heading)),o=15,c=Math.exp(-o*t),l=this.turning-o*a;this.heading+=a+(-a+l*t)*c,this.turning=(this.turning-o*l*t)*c,this.front=Math.min(s,this.front+44*t)}}const Hh=19,af=6.5,zs=13,Vh=12,u0=33,Gh=zs*.78,d0=12,Ao=.25,f0=48,p0=24,m0=108;function g0(i,t,e,n,s){let r=m0*n;if(s!=="walk"){const l=Math.hypot(t,e),h=Math.hypot(i.x,i.z),d=h*l>1e-8?(i.x*t+i.z*e)/(h*l):1,u=s==="thrust"?Vh:l>0?p0:d0;if(r=(u+Math.max(0,-d)*(f0-u))*n,s==="thrust"&&h<Gh){const m=1+Math.max(0,Math.min(1,(d-.9)/.08))*(u0/Vh-1),x=Math.min(Gh-h,r*m);r+=x*(1-1/m)}}const a=t-i.x,o=e-i.z,c=Math.hypot(a,o);c<=r?(i.x=t,i.z=e):(i.x+=a/c*r,i.z+=o/c*r)}const Ic=4;class x0{window=0;used=!1;braking=!1;reset(){this.window=0,this.used=this.braking=!1}steer(t,e,n,s){if(t.gliding||this.reset(),this.used||!t.gliding)return!1;const r=t.glideVelocity,a=Math.hypot(r.x,r.z),o=n>=.5&&r.x*e.x+r.z*e.z<-.5*a*n;if(e.glide)return this.braking=o,this.window=0,!1;if(t.thrusting&&!this.braking&&(this.window=.15),this.window<=1e-8||(this.window=Math.max(0,this.window-s),!o)||(this.window=0,a<8||t.water<Ic))return!1;const c=a*.8/n;return r.x=e.x*c,r.z=e.z*c,this.used=!0,!0}}const v0=8,_0=3,M0=4.3,y0=9.5,b0={drone:7,permit:8,fund:8.75,market:9.25},S0=12.5,w0=1.5,E0=23,Wh=2.35,T0=.55,Xh=1.45*Tr,qh=2.45,Yh=[1/0,9,7,5],A0=Array.from({length:25},(i,t)=>({x:t%5-2,z:Math.floor(t/5)-2})).filter(({x:i,z:t})=>i*i+t*t>0&&i*i+t*t<=5),Zh=[[-1,0,1],[0,-1,1],[1,0,-1]],of=[-1,1,-zt,zt],C0=[...of,-zt-1,-zt+1,zt-1,zt+1],Pr=19,R0=.7,Dc=8,cf=5,oi=5.2,P0=.25,$h=1;function ua(i){return i.hp>0&&i.hp<=i.capacity*T0}const L0=[{kind:"clerk",from:1,weight:5},{kind:"sludge",from:1,weight:4},{kind:"dozer",from:2,weight:3},{kind:"inspector",from:4,weight:3},{kind:"drone",from:5,weight:2},{kind:"developer",from:6,weight:2},{kind:"replicator",from:7,weight:1}];class I0{constructor(t){this.game=t}game;enemies=[];airdrops=[];landings=new jp;threats=new s0;airdropClock=1/0;dropSerial=0;crowd=new r0;crowdClock=0;nextId=0;sprinklerClock=0;sprinklerSoaked=new Map;exposedUtilities=[];injectionClock=0;priorityClock=0;replicas=0;courierAnnounced=!1;pursuit=new ks;condemnation=new ks;utilities=new ks;hoseClock=0;pump=0;rotorTime=0;nozzleMotion=new h0;washedUnits=new Set;washedProps=new Set;boltHit=t=>this.hitPlayer(this.game.player,0,t);grazeCredit=0;nearMiss=()=>{const{player:t,notice:e}=this.game;if(!t.gliding||t.hp<=0||!t.pulseCooldown||this.grazeCredit>=$h)return;const n=Math.min(P0,t.pulseCooldown,$h-this.grazeCredit);this.grazeCredit+=n,t.pulseCooldown-=n,(!e||e.subtitle||e.speaker==="Near miss")&&this.game.say("Near miss",t.pulseCooldown?"Pulse −0.25s":"Pulse recharged",1.15)};begin(t,e){this.clear();const{short:n,wave:s,pressure:r}=this.game;s>=2&&(this.airdropClock=n?3.5:7);const a=28+(s-1)*2,o=Math.max(a,12*1.31**(s-1)),c=(1+r*.045)*(n?.27:1);let l=this.game.call?o0(s,n):Math.ceil(o*c);const h=[];let d=0;for(;l>0;){const g=L0.filter(v=>v.from<=s&&be[v.kind].cost<=l);let p=this.game.random()*g.reduce((v,_)=>v+_.weight,0);const M=g.find(v=>(p-=v.weight)<0)??g[0];h.push(M.kind),d++,d%4===2&&h.push(d%8===2?"courier":"clerk"),l-=be[M.kind].cost}const u=[];for(let g=0;g<h.length;g++)e&&g===(n?0:Math.floor(h.length*.4))&&u.push({kind:e,escort:!1}),u.push({kind:h[g],escort:!1},{kind:g%3===0?"courier":"clerk",escort:!0},{kind:"sludge",escort:!0},{kind:g%2?"courier":"clerk",escort:!0});const f=Math.min(Math.ceil(h.length/2),Math.max(2,Math.floor(t/8))),m=t<=11?.65:t*.7/f,x=Mn(this.game.map.district);for(let g=0;g<f;g++){const p=(s+g)%2===1?"south":"east",M=Math.ceil(u.length/(f-g));this.landings.schedule(Fh(x,p),u.splice(0,M),g*m)}}cancelAirdrops(){this.airdrops.length=0,this.airdropClock=1/0}clear(){this.cancelAirdrops(),this.landings.clear(),this.threats.clear(),this.grazeCredit=0,this.enemies.length=0,this.crowdClock=0,this.game.player.burstCharge=0,this.hoseClock=0,this.pump=this.rotorTime=0,this.nozzleMotion.reset(),this.game.player.streamLanes.length=0,this.sprinklerClock=0,this.exposedUtilities.length=0,this.injectionClock=0,this.priorityClock=0,this.replicas=0,this.pursuit.clear(),this.condemnation.clear(),this.utilities.clear()}step(t,e){this.game.refreshRoutes(),this.serviceAirdrops(t),this.landings.step(t,this.game.short,this.landingEvents);const n=this.game.player;this.tools(t,e),this.threats.sweepCounterjet(t,n,this.game.blocked,this.game.events),this.threats.step(t,n,this.game.blocked,this.boltHit,this.nearMiss),this.sprinklerClock+=t,this.sprinklerClock>=.2&&(this.serviceDefenses(this.sprinklerClock),this.sprinklerClock=0),this.crowdClock-=t,this.crowdClock<=0&&(this.crowd.separate(this.enemies),this.crowdClock=.075),this.refreshPriorityRoutes(t);for(let s=this.enemies.length-1;s>=0;s--){const r=this.enemies[s];if(r.hp>0)this.moveUnit(r,t);else{this.threats.cancel(r.id);const a=this.game.wreck(r,r.escort?1:be[r.kind].reward,(r.directHit??0)>0,r.ramFrom);this.game.scrap.shatter(r,a,r.ramFrom),r.replica&&this.replicas--,this.enemies.splice(s,1)}}}get groundCap(){return Ze-(this.airdrops.length?Os:0)}serviceAirdrops(t){const e=this.game,n=this.airdrops[0];if(n){if(n.remaining=Math.max(0,n.remaining-t),n.remaining>1e-8)return;this.airdrops.length=0;const o=Uh(e,this.enemies,n,n.sites);if(o){for(const c of o)this.spawn("courier",c,!1,!0,!0);e.signal("airdrop",n,1),this.hitPlayer(n,1.35,7)}this.airdropClock=e.short?10:18;return}if(this.airdropClock-=t,this.airdropClock>0||(this.airdropClock=.6,this.enemies.length>Ze-Os)||e.phase==="combat"&&e.timer<=oa+t)return;const{x:s,z:r}=e.player,a=Uh(e,this.enemies,{x:s,z:r});a&&(this.airdrops.push({id:++this.dropSerial,x:s,z:r,sites:a,remaining:oa,duration:oa}),e.signal("flyover",{x:s,z:r},oa))}landingEvents={inbound:t=>this.game.signal("foghorn",t.berth.lip),ramp:t=>this.game.signal("landing-ramp",t.berth.lip),unload:(t,e,n)=>this.unload(t,e,n),divert:(t,e)=>{if(this.enemies.length>=this.groundCap)return!1;const n=e.quay==="south"?"east":"south",s=Fh(Mn(this.game.map.district),n);return this.landingSpot(t[0],s,0)?(this.landings.redirect(s,t),!0):!1}};unload(t,e,n){if(this.enemies.length>=this.groundCap)return!1;const s=this.landingSpot(t,e,n);return s?(this.spawn(t.kind,s,!1,t.escort,!1,!0),!0):!1}landingSpot(t,{apron:e,outward:n},s){for(const r of Zh[s%Zh.length])for(let a=0;a<=3;a++){const o={x:e.x-n.x*a+n.z*r,z:e.z-n.z*a-n.x*r};if(this.game.blocked(Bt(o.x,o.z)))break;if(this.safeSpawn(t.kind,o,1.7))return o}}safeSpawn(t,e,n=M0){const s=this.game,r=Bt(e.x,e.z);if(s.blocked(r)||ee(e,s.player)<n||t!=="drone"&&s.navigation.distance[r]<0)return!1;const a=be[t].radius;for(const o of this.enemies){if(o.hp<=0)continue;const c=o.x-e.x,l=o.z-e.z,h=a+be[o.kind].radius+.1;if(c*c+l*l<h*h)return!1}return!0}spawn(t,e,n=!1,s=!1,r=!1,a=!1){const o=be[t].hp*(s?.56:1)*(1+this.game.pressure*.038);this.enemies.push({id:++this.nextId,airdropped:r,landed:a,kind:t,x:e.x,z:e.z,hp:o,capacity:o,livery:Math.floor(this.game.random()*65536),facing:0,wet:0,windup:0,vx:0,vz:0,travelX:0,travelZ:0,cooldown:.35,waypoint:ce,windupDamage:0,spawnClock:5,offspring:0,replica:n,escort:s,pursuingPlayer:!1,target:null}),n&&this.replicas++;const c=Pp[t];c&&this.game.say("Neon",c,8),t==="courier"&&!this.courierAnnounced&&!this.game.notice&&(this.courierAnnounced=!0,this.game.say("Neon","Red pennant! Couriers follow you farther than the other machines. Sidestep the windup.",4,{subtitle:!0}))}practiceHose(t,e){this.tools(t,{...e,pulse:!1,burst:!1,releaseBurst:!1})}tools(t,e){const n=this.game,s=n.player,r=n.levels,a=e.releaseBurst&&s.burstCharge===1,o=e.burst&&!e.releaseBurst;s.burstCharge=o&&s.water>=Pr?Math.min(1,s.burstCharge+t/R0):0;const c=e.spray&&!o&&!a;s.spraying=c;const l=s.streamLanes;c||(this.nozzleMotion.reset(),l.length=0,this.hoseClock=0);const h=this.pump;if(c&&(this.rotorTime+=t),(c||this.pump>0)&&(this.pump=(this.pump+t)%.48),!c&&this.pump<h&&(this.pump=0),!c&&!e.pulse&&!a)return;const d=s.aim.x-s.x,u=s.aim.z-s.z,f=Math.hypot(d,u),m=f<.03?0:d/f,x=f<.03?-1:u/f,g=7.6+r.reach*1.5,p=1+r.force*.19;if(e.pulse&&this.spendPulse()){n.signal("pulse",s),n.survivors.catchBasin(s,oi);const O=p*1.2;n.scenery.impact(s,3.8,24*O);for(const nt of this.enemies){const ht=ee(s,nt);if(ht>=oi)continue;const xt=1-(ht/oi)**2,Ft=Math.min(1,(oi-ht)/(oi-3.5)),Ut=n.survivors.basin&&nt.wet>0?1.5:1;this.soak(nt,23*O*xt,7.3*O*Ft**3*Ut,!0)}for(let nt=-3;nt<=3;nt++)for(let ht=-3;ht<=3;ht++)ht*ht+nt*nt<=12&&n.clean(Bt(s.x+ht,s.z+nt),.38)}if(a&&s.water>=Pr&&(this.spend(Pr),this.counterjet(m,x,p)),!c)return;const M=s.water===0,v=M?.24:1,_=si[s.nozzle],w=s.mutator==="bank"&&s.nozzle==="narrow",T=Lc[s.mutator==="bank"&&!w?"standard":s.mutator],C=this.nozzleMotion;if(C.advance(t,d,u,g*_.reach*T.reach*(M?.57:1)),!c0(s.nozzle,h)){l.length=0,s.spraying=!1,this.hoseClock=0;return}M||this.spend(t*(n.call?5:9)*(1-.12*r.recycle)*(n.wave>=3?1.15:1)*_.consumption*T.consumption);const I=C.heading+l0(s.nozzle,this.rotorTime),S=_.width*(1+.2*r.width),b=_.flare*(1+.25*r.width);this.washedUnits.clear(),this.washedProps.clear(),this.hoseClock-=t;const P=this.hoseClock<=0;P&&(this.hoseClock=.075);const z=33*t*v*p*_.damage,B=11*t*v*p*_.push*T.push,q=w?{}:void 0;let H=_.angles.length,W=C.front;for(let O=0;O<H;O++){const nt=O>=_.angles.length,ht=I+(nt?0:_.angles[O]),xt=Math.cos(ht)*(q?.axis==="x"?-1:1),Ft=Math.sin(ht)*(q?.axis==="z"?-1:1),Ut=l[O]??(l[O]={from:{x:0,z:0},at:{x:0,z:0},width:0});Ut.reflected=nt,nt?(Ut.from.x=l[0].at.x-Math.cos(I)*1e-4,Ut.from.z=l[0].at.z-Math.sin(I)*1e-4):(Ut.from.x=s.x,Ut.from.z=s.z);const Kt=nt?l[0].width:S,qt=this.sweep(xt,Ft,W,Kt,b,z,B,t*1.45*v,Ut.from,nt?void 0:q);Ut.at.x=Ut.from.x+xt*qt,Ut.at.z=Ut.from.z+Ft*qt,Ut.width=Kt+qt*b,(O===0||nt)&&Object.assign(s.streamEnd,Ut.at),P&&n.events.push({kind:"spray",at:{...Ut.at},from:{...Ut.from},nozzle:s.nozzle,lane:O,strength:v/_.angles.length}),!nt&&q?.axis&&W-qt>.001&&(W-=qt,H++)}l.length=H;const K=w&&H===2?l[1].from:s;for(const O of this.washedUnits)this.soak(O,z,B,!0,K)}counterjet(t,e,n){const{game:s}=this,r=s.player;this.threats.startCounterjet(r,r.aim,s.blocked,s.events);const a=22*n,o=30*n,c=this.trace(t,e,Cs);this.washedProps.clear(),this.trace(t,e,c,.88,a*(1-c/Cs));for(const l of this.enemies){const h=l.x-r.x,d=l.z-r.z,u=Math.hypot(h,d);if(u>=Cs||h*t+d*e<u*rf||u>0&&this.trace(h/u,d/u,u)<u-1e-5)continue;const f=u/Cs;this.soak(l,a*(1-f),o*(1-f**3),!0)}s.scrap.jet(r,t,e,c,.92,o,.26),s.signal("burst",{x:r.x+t*c,z:r.z+e*c},c)}spendPulse(){const t=this.game.player;return t.pulseCooldown>0||t.water<Dc?!1:(this.spend(Dc),t.pulseCooldown=cf,this.grazeCredit=0,!0)}spend(t){const e=this.game.player,n=Math.min(t,e.water);e.water-=n,this.game.liters+=n}sweep(t,e,n,s,r,a,o,c,l,h){const d=this.game;let u=n,f;for(const x of this.enemies){const g=x.x-l.x,p=x.z-l.z,M=g*t+p*e;if(x.hp<=0||M<0)continue;const v=be[x.kind].radius;if(M>u+v)continue;const _=Math.abs(g*e-p*t),w=Math.max(0,_-(s+M*r));if(w>v*.45)continue;const T=Math.max(0,M-Math.sqrt(v*v-w*w));if(T>u)continue;const C=Math.hypot(g,p);C>0&&this.trace(g/C,p/C,C,0,0,l)<C-1e-5||(f=x,u=T)}const m=this.trace(t,e,u,c,a,l,h);return f&&m===u&&(this.washedUnits.add(f),h&&(h.axis=void 0)),d.scrap.jet(l,t,e,m,s,o,r),m}trace(t,e,n,s=0,r=0,a=this.game.player,o){const{game:c}=this;let l;const h=a.x+zt/2,d=a.z+Ie/2;let u=Math.floor(h),f=Math.floor(d);const m=Math.sign(t),x=Math.sign(e),g=Math.abs(t)>1e-8?1/Math.abs(t):1/0,p=Math.abs(e)>1e-8?1/Math.abs(e):1/0;let M=Number.isFinite(g)?(m>0?u+1-h:h-u)*g:1/0,v=Number.isFinite(p)?(x>0?f+1-d:d-f)*p:1/0,_=0;for(;_<=n;){const w=u<0||f<0||u>=zt||f>=Ie?ce:f*zt+u;if(c.blocked(w)){if(o&&l&&w!==ce){const T=c.map.tiles[w],C=c.map.district;(c.obstacle(w)?.kind==="barrier"||T.solid&&Gn(T,C)>=0&&!(C==="europe"&&Yl(T)==="water"))&&(o.axis=l)}return r&&!this.washedProps.has(w)&&(this.washedProps.add(w),c.scenery.strike(w,r)),_}s&&c.clean(w,s),M<v?(l="x",_=M,u+=m,M+=g):(l="z",_=v,f+=x,v+=p)}return n}sideHit(t,e){this.soak(t,e,0)}soak(t,e,n,s=!1,r=this.game.player){if(t.hp<=0)return;s&&(t.directHit=.95);const a=t.kind==="market"&&!t.open?e*.45:e;if(t.hp-=a,t.wet=1,t.kind==="permit"&&t.target&&t.hp>0&&(t.windupDamage+=a,t.windupDamage>=E0&&(this.endWindup(t),t.cooldown=1.4,this.game.signal("splash",t,1.7))),!n)return;const o=t.x-r.x,c=t.z-r.z,l=n/(Math.max(.1,Math.hypot(o,c))*be[t.kind].mass);t.vx+=o*l,t.vz+=c*l}serviceDefenses(t){const e=this.game,n=Yh[e.levels.sprinkler]??Yh[3];this.injectionClock+=t;const s=this.injectionClock>=n;s&&(this.injectionClock-=n),this.exposedUtilities.length=0,this.sprinklerSoaked.clear();for(let r=e.deployables.length-1;r>=0;r--){const a=e.deployables[r];if(e.wave>=9&&a.kind==="barrier"&&e.damageBuild(a,(e.short?5:1.25)*t),(a.kind==="tap"||a.kind==="sprinkler")&&this.exposedUtilities.push(a),a.kind!=="planter"&&a.kind!=="sprinkler")continue;const o=a.kind==="sprinkler",c=o&&s,l=o?qh:1.3,h=o?this.sprinklerPressure(a):1,d=(t*(o?.55:.36)+(c?.38:0))*h,u=Math.floor(l);for(let m=-u;m<=u;m++)for(let x=-u;x<=u;x++)x*x+m*m<=l*l&&e.clean(Bt(a.x+x,a.z+m),d);if(!o)continue;e.signal(c?"pulse":"splash",a,l*(.65+h*.35));const f=(t*6.5+(c?5:0))*h;for(const m of this.enemies){if(m.hp<=0||(this.sprinklerSoaked.get(m)??0)>=f)continue;const x=ee(a,m);x>=l||!this.clearLane(a,m,x)||this.sprinklerSoaked.set(m,f)}}for(const[r,a]of this.sprinklerSoaked)this.soak(r,a,0);this.sprinklerSoaked.clear()}sprinklerPressure(t){let e=0;for(const{x:n,z:s}of A0)if(this.game.obstacle(Bt(t.x+n,t.z+s))?.kind==="sprinkler"&&++e===3)break;return 1/(1+e/3)}refreshPriorityRoutes(t){if(this.priorityClock-=t,this.priorityClock>0)return;const e=this.enemies.some(r=>r.kind==="developer"&&r.hp>0&&!this.inHuntRange(r)),n=this.enemies.some(r=>r.kind==="inspector"&&r.hp>0&&!this.inHuntRange(r)),s=this.enemies.some(r=>r.kind!=="drone"&&r.hp>0&&this.inHuntRange(r));if(this.priorityClock=.2,s){const{player:r,blocked:a}=this.game,o=Bt(r.x,r.z);this.pursuit.clear(),a(o)||(this.pursuit.seed(o),this.pursuit.fill(a))}else this.pursuit.clear();e&&this.routeToDamagedProperty(),n&&this.routeToUtilities()}inHuntRange(t){const{player:e}=this.game,n=t.kind==="courier"?w0:0,s=(t.pursuingPlayer?S0:y0)+n;return(t.x-e.x)**2+(t.z-e.z)**2<=s**2}routeToDamagedProperty(){const{map:t,blocked:e}=this.game,n=this.condemnation;n.clear();for(let s=0;s<t.objectives.length;s++){const r=t.objectives[s];if(!(!this.game.attackable(s)||!ua(r)))for(let a=0;a<t.tiles.length;a++)!e(a)&&Cr(r,t.tiles[a])&&n.seed(a,s)}n.fill(e)}routeToUtilities(){const{blocked:t,deployables:e}=this.game,n=this.utilities;n.clear();for(const s of e)if(s.kind!=="barrier")for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){if(Math.abs(a)+Math.abs(r)>1)continue;const o=Bt(s.x+a,s.z+r);t(o)||n.seed(o)}n.fill(t)}ramGlide(t,e,n){if(n<af)return;const s=e.x-t.x,r=e.z-t.z,a=s*s+r*r;if(a<1e-8)return;const o=Math.sqrt(a),c=s/o,l=r/o,h=Math.min(t.x,e.x),d=Math.max(t.x,e.x),u=Math.min(t.z,e.z),f=Math.max(t.z,e.z);for(const m of this.enemies){if(m.hp<=0||m.kind==="drone"||(m.ramCooldown??0)>0)continue;const x=be[m.kind],g=.29+x.radius;if(m.x<h-g||m.x>d+g||m.z<u-g||m.z>f+g)continue;const p=Math.max(0,Math.min(1,((m.x-t.x)*s+(m.z-t.z)*r)/a)),M={x:t.x+s*p,z:t.z+r*p},v=(m.x-M.x)**2+(m.z-M.z)**2;if(v>g**2||!this.clearLane(M,m,Math.sqrt(v)))continue;m.ramCooldown=.5;const _=n>=11&&x.cost===1;this.soak(m,_?Math.max(m.hp,3+n*1.8):3+n*1.8,0,!0);const w=n*.77/x.mass;m.vx+=c*w,m.vz+=l*w;const T={x:m.x-c,z:m.z-l};m.hp<=0&&(m.ramFrom=T),this.game.events.push({kind:"ram",at:{x:m.x,z:m.z},from:T,lethalRam:m.hp<=0,streak:this.game.streak.count,strength:Math.min(1,n/13)})}}moveUnit(t,e){const n=this.game,s=be[t.kind],r=t.kind==="drone",a=Math.min(s.radius,.41);t.wet=Math.max(0,t.wet-e*2.5),t.cooldown=Math.max(0,t.cooldown-e),t.ramCooldown&&(t.ramCooldown=Math.max(0,t.ramCooldown-e)),t.directHit&&(t.directHit=Math.max(0,t.directHit-e)),n.slide(t,t.vx*e,t.vz*e,a,r),t.vx*=1-e*6,t.vz*=1-e*6;const o=Bt(t.x,t.z);!r&&o!==ce&&this.dirty(o,e*(t.escort?.32:1)*(t.kind==="sludge"?.55:.048)),this.spawnClerk(t,e);const c=this.inHuntRange(t);if(c!==t.pursuingPlayer&&(t.pursuingPlayer=c,t.waypoint=ce,c&&(t.target?.type==="property"||t.target?.type==="build")&&this.endWindup(t)),t.target){if(this.brakeUnit(t,e,a,r),t.threat){const W=ha(t.kind,n.wave);W&&(this.threats.track(t.threat,t,n.player,W,t.windup,e,n.blocked),t.facing=Math.PI/2-t.threat.heading)}t.windup=Math.max(0,t.windup-e),t.windup===0&&this.attack(t,t.target);return}if(t.open){if(t.cooldown>0){this.brakeUnit(t,e,a,r);return}t.open=!1}const l=this.aimUnit(t,o),h=l.at.x-t.x,d=l.at.z-t.z,u=Math.hypot(h,d);if(l.target||u<=.04){u>.04&&(t.facing=Math.atan2(h,d)),this.brakeUnit(t,e,a,r),l.target&&t.cooldown===0&&this.startWindup(t,l.at,l.target);return}const f=s.mass<2?c?1.4:1.32:1.2,m=s.speed*f*(n.short?1.3:1);let x=m*(1-t.wet*.19);const g=m*e/Math.min(.49,.28+.04*s.mass),p=h/u,M=d/u,v=t.travelX??0,_=t.travelZ??0,w=v*p+_*M,T=_*p-v*M;if(t.kind==="courier")if(t.wet||t.directHit||w<m*.95||Math.abs(T)>w*.2||t.sprint&&t.sprint.x*p+t.sprint.z*M<.98||!this.clearRunway(t,p,M,a))t.sprint=void 0;else{const W=t.sprint??={x:p,z:M,seconds:0};W.seconds=Math.min(.6,W.seconds+e),x*=1+.5*Math.max(0,(W.seconds-.25)/.35)}let C=w<x?Math.min(x,w+g*(w<0?1.65:1)):Math.max(x,w-g*1.65),I=Math.sign(T)*Math.max(0,Math.abs(T)-g*(u<.42?2.8:1.55));const S=Math.hypot(C,I),b=S>x?x/S:1;C*=b,I*=b;const P=p*C-M*I,z=M*C+p*I,B=Math.min(e,Math.min(.28,u)/Math.max(.01,S*b)),q=t.x,H=t.z;n.slide(t,P*B,z*B,a,r),t.travelX=t.x!==q?P:0,t.travelZ=t.z!==H?z:0,Math.abs(t.travelX)+Math.abs(t.travelZ)>.04&&(t.facing=Math.atan2(t.travelX,t.travelZ))}clearRunway(t,e,n,s){const r={x:t.x,z:t.z},a=e*.4,o=n*.4;for(let c=0;c<3;c++){const l=r.x+a,h=r.z+o;if(this.game.slide(r,a,o,s),r.x!==l||r.z!==h)return!1}return!0}brakeUnit(t,e,n,s){t.sprint=void 0;const r=Math.max(0,1-e*30),a=(t.travelX??0)*r,o=(t.travelZ??0)*r;t.travelX=Math.abs(a)>.04?a:0,t.travelZ=Math.abs(o)>.04?o:0,(t.travelX||t.travelZ)&&this.game.slide(t,t.travelX*e,t.travelZ*e,n,s)}aimUnit(t,e){const n=this.game;if(t.pursuingPlayer)return this.aimPlayer(t,e);if(t.kind==="drone")return this.aimDroneProperty(t);const s=this.aimExposedUtility(t);if(s)return s;const r=this.condemnation,a=t.kind==="developer"&&r.distance[e]>=0?r:n.navigation,o=a.target[e],c=n.map.objectives[o];if(a.distance[e]===0&&c?.hp>0)return{at:c,target:{type:"property",index:o}};const l=c??this.nearestObjective(t)??n.player,h=this.nearBreach(t,l,a.distance[e]<0);if(h)return h;const d=t.waypoint;if(d!==ce){const u=n.map.tiles[d];if(!n.blocked(d)&&ee(u,t)>.08)return{at:u};t.waypoint=ce}if(t.kind==="inspector"){const u=this.aimInspector(t,e);if(u)return u}return this.followRoute(t,e,a)??{at:l}}aimExposedUtility(t){let e=qh+.35,n;for(const s of this.exposedUtilities){if(s.hp<=0)continue;const r=ee(t,s);r>=e||!this.clearLane(t,s,r)||(n=s,e=r)}if(n)return t.waypoint=ce,e<=Xh?{at:n,target:{type:"build",item:n}}:{at:n}}aimPlayer(t,e){const{player:n,map:s,blocked:r}=this.game,a=ee(t,n),o=t.escort?void 0:ha(t.kind,this.game.wave);if(o&&a>1.6&&a<o.reach&&t.cooldown===0&&this.threats.ready(o.offsets.length)&&this.clearLane(t,n,a))return{at:n,target:{type:"volley"}};const c=b0[t.kind]??0;if(t.kind==="drone")return a<c?{at:n,target:{type:"area"}}:{at:n};const l=a<(be[t.kind].radius+.63)*Tr;if((l||t.cooldown===0&&a<c)&&this.clearLane(t,n,a))return t.waypoint=ce,{at:n,target:{type:l?"player":"area"}};const h=this.pursuit,d=this.nearBreach(t,n,h.distance[e]<0);if(d)return d;if(t.kind==="courier"&&!t.directHit&&a>1.65&&a<=7&&(this.enemies.length>1||n.gliding)){const f=this.flank(t,a);if(f)return t.waypoint=ce,{at:f}}const u=t.waypoint;return u!==ce&&(u===e||h.distance[u]===h.distance[e]-1)&&!r(u)&&ee(s.tiles[u],t)>.08?{at:s.tiles[u]}:(t.waypoint=ce,this.followRoute(t,e,h)??{at:n})}flank(t,e){const{player:n,blocked:s}=this.game,r=n.glideVelocity,a=n.gliding?Math.hypot(r.x,r.z):0,o=a>1?Math.min(.26,2.45/a,e*.62/a):0,c=(t.id&1?1:-1)*Math.min(1.95,(e-1.65)*.65)/e,l={x:n.x+r.x*o-(n.z-t.z)*c,z:n.z+r.z*o+(n.x-t.x)*c};if(!(s(Bt(l.x,l.z))||!this.clearLane(t,l,ee(t,l))))return l}clearLane(t,e,n){const s=Math.ceil(n*3);for(let r=1;r<s;r++){const a=r/s;if(this.game.blocked(Bt(t.x+(e.x-t.x)*a,t.z+(e.z-t.z)*a)))return!1}return!0}breachReach(t){return 1.12+Math.min(.55,be[t.kind].radius)}nearBreach(t,e,n){const s=e.x-t.x,r=e.z-t.z,a=s*s+r*r;if(a<.01)return;const o=this.game,c=be[t.kind].mass>=3.5,l=n?.27:c?.63:.82,h=l*l*a;let d=Math.min(this.breachReach(t)**2,a),u,f;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){const g=Bt(t.x+x,t.z+m),p=o.map.tiles[g];if(!p||p.solid)continue;const M=p.x-t.x,v=p.z-t.z,_=M*M+v*v,w=M*s+v*r;if(_>=d||w<=0||w*w<h*_)continue;const T=o.scenery.propAt(g),C=T?void 0:o.obstacle(g);!T&&C?.kind!=="barrier"&&C?.kind!=="planter"||C?.kind==="barrier"&&!c&&!n&&w*w<.91*_*a||this.breachLane(t,p,g)&&(d=_,u=T??C,f=T?{type:"prop",prop:T}:{type:"build",item:C})}if(u&&f)return{at:u,target:f}}breachLane(t,e,n){const s=e.x-t.x,r=e.z-t.z,a=Math.sign(s),o=Math.sign(r),c=a?1/Math.abs(s):1/0,l=o?1/Math.abs(r):1/0;let h=Math.floor(t.x),d=Math.floor(t.z),u=a?(a>0?h+1-t.x:t.x-h)*c:1/0,f=o?(o>0?d+1-t.z:t.z-d)*l:1/0;const m=(x,g)=>{const p=Bt(x+.5,g+.5);return p!==n&&this.game.blocked(p)};if(m(h,d))return!1;for(;u<1||f<1;){if(Math.abs(u-f)<1e-8){if(m(h+a,d)&&m(h,d+o))return!1;h+=a,d+=o,u+=c,f+=l}else u<f?(h+=a,u+=c):(d+=o,f+=l);if(m(h,d))return!1}return!0}aimInspector(t,e){if(this.utilities.distance[e]===0){const n=this.game.deployables.find(s=>s.kind!=="barrier"&&ee(t,s)<Xh);if(n)return{at:n,target:{type:"build",item:n}}}return this.followRoute(t,e,this.utilities)}followRoute(t,e,n){let s=n.next(e);if(s!==e){if(t.kind==="sludge"){const r=this.game.map.tiles;for(const a of of){const o=e+a;n.distance[o]===n.distance[e]-1&&(Math.abs(r[o].x-r[e].x)>1||r[o].dirt>r[s].dirt&&(s=o))}}return t.waypoint=s,{at:this.game.map.tiles[s]}}}aimDroneProperty(t){const e=this.nearestObjective(t);return e&&ee(t,e)<2.7&&t.cooldown===0?{at:e,target:{type:"property",index:this.game.map.objectives.indexOf(e)}}:{at:e??this.game.player}}nearestObjective(t){let e,n=1/0;for(const[s,r]of this.game.map.objectives.entries()){if(!this.game.attackable(s))continue;const a=ee(t,r);a>=n||(e=r,n=a)}return e}startWindup(t,e,n){if(n.type==="volley"){const a=ha(t.kind,this.game.wave),o=a&&this.threats.arm(t.id,t,e,a,this.game.blocked);if(!o)return;t.threat=o,t.windup=o.duration,t.target=n,t.windupDamage=0;return}t.target=n,t.windupDamage=0;const s=Us[t.kind],r=n.type==="area"||n.type==="property"&&(t.kind!=="developer"||ua(this.game.map.objectives[n.index]));s&&r?(t.impact={x:e.x,z:e.z},t.windup=s.windup+(this.game.call?t.kind==="permit"?.45:t.kind==="market"?.75:0:0)):t.windup=Qd(t.kind)}endWindup(t){t.threat&&(this.threats.cancel(t.id),t.threat=void 0),t.target=null,t.impact=void 0,t.windup=0}attack(t,e){if(e.type==="volley"){const a=t.threat,o=ha(t.kind,this.game.wave);a&&o&&(this.threats.fire(t.id,a,o),this.game.signal("volley",a.from)),this.endWindup(t),t.cooldown=2.45;return}const n=t.impact;this.endWindup(t);const s=be[t.kind],r=s.hit*(t.escort?.34:1)*(1+this.game.pressure*.07);if(t.cooldown=s.mass>=4?1.35:t.kind==="courier"?.78:.92,n||(t.cooldown*=.85),n&&e.type==="area"){this.landArea(t,n,t.kind==="permit"?r*.65:r,!1);return}if(n&&e.type==="property"&&(t.kind==="drone"||t.kind==="fund"||t.kind==="market")){this.landArea(t,n,r,!0);return}switch(e.type){case"player":{const a=ee(t,this.game.player),o=(s.radius+.76)*Tr;a<=o&&this.clearLane(t,this.game.player,a)&&this.hitPlayer(t,o,r),t.kind==="market"&&(t.open=!0,t.cooldown=Wh);break}case"build":this.hitBuild(t,e.item,r);break;case"prop":{const a=e.prop;if(this.game.scenery.propAt(a.cell)===a&&ee(t,a)<=this.breachReach(t)&&this.breachLane(t,a,a.cell)){const o=s.mass>=3.5?1.7:1;this.game.scenery.strike(a.cell,Math.max(5,r)*o)}break}case"property":this.hitProperty(t,e.index,r,n);break}}hitPlayer(t,e,n){const{player:s}=this.game;s.hurt>0||ee(s,t)>e||(s.hurt=.55,s.hp=Math.max(0,s.hp-n*(this.game.call?.66:1)),this.game.signal("hit",s,1))}hitBuild(t,e,n){const s=Bt(e.x,e.z);e.hp<=0||this.game.obstacle(s)!==e||ee(t,e)>1.7*Tr||!this.breachLane(t,e,s)||(t.kind==="inspector"&&e.kind!=="barrier"&&(n=e.hp),t.kind==="dozer"&&(n*=2.25),e.kind==="barrier"&&(n*=.66),e.kind==="sprinkler"&&(n*=1.35),this.game.damageBuild(e,n))}hitProperty(t,e,n,s){const r=this.game,a=r.map.objectives[e];if(!(!r.attackable(e)||ee(t,a)>3.6)){if(!r.call&&t.kind==="developer"&&s&&ua(a)){r.damageObjective(e,a.hp),a.construction=!0;for(const o of r.map.tiles)Cr(a,o)&&(o.ground="construction");r.say("Neon",`${a.name} is a permanent construction site.`);return}t.kind==="permit"&&s&&(this.hitPlayer(s,Us.permit.radius,n*.65),r.signal("claim",s)),r.damageObjective(e,n*(r.call?t.kind==="permit"?.56:.72:1)),a.hp>0&&r.signal("hit",a,.4),ua(a)&&r.say("Neon",`${a.name} is vulnerable to redevelopment.`)}}landArea(t,e,n,s){const r=this.game,a=Us[t.kind].radius;if(r.scenery.impact(e,a,n),this.hitPlayer(e,a,n*(r.call&&t.kind==="market"?.58:1)),s)for(let o=0;o<r.map.objectives.length;o++){const c=r.map.objectives[o];!r.attackable(o)||ee(c,e)>a||r.damageObjective(o,n*(t.kind==="drone"?.45:1)*(r.call?.72:1))}if(t.kind==="permit"){r.signal("claim",e,a);return}if(t.kind==="market")t.open=!0,t.cooldown=Wh,r.signal("stamp",e,a);else{this.paintImpact(e,a,t.kind==="fund");const o=t.kind==="drone"?3.2:2.5;t.cooldown=s?o:o*.88,r.signal(t.kind==="drone"?"sludge":"claim",e,a)}}paintImpact(t,e,n){const s=Math.ceil(e);for(let r=-s;r<=s;r++)for(let a=-s;a<=s;a++){const o=Bt(t.x+a,t.z+r);if(o===ce)continue;const c=this.game.map.tiles[o];c.solid||ee(c,t)>e||(this.dirty(o,n?.67:.92),n&&(c.claimed=!0))}}spawnClerk(t,e){if(t.kind!=="replicator"||t.offspring>=_0||(t.spawnClock-=e,t.spawnClock>0)||(t.spawnClock=.5,this.replicas>=v0||this.enemies.length>=this.groundCap-4))return;const n=Bt(t.x,t.z);for(const s of C0){const r=this.game.map.tiles[n+s];if(!(!r||ee(t,r)>1.65||!this.safeSpawn("clerk",r))){this.spawn("clerk",r,!0),t.offspring++,t.spawnClock=7;return}}}dirty(t,e){const n=this.game.map.tiles[t];n.dirt=Math.min(1,n.dirt+e*(1-n.wet*.78))}}const Uc={rotor:["Meter Wasp","An orbiting service drone chips at a nearby machine. Higher ranks hit harder."],ring:["Drain Bell","Automatically sends a pressure ring through nearby machines. Higher ranks widen the ring."],gate:["Pressure Gate","Adds 12% side-gear impact per rank. Pair with Drain Bell III from wave 4."],coil:["Return Coil","Gear recharges 12% faster per rank. Pair with Meter Wasp III from wave 4."],magnet:["Salvage Reel","Adds 1.4 m of pickup range per rank. Pair with Drain Bell III from wave 4."],surge:["Gutter Surge","Drain Bell fork: an automatic echo hits beyond the ring. Locks out Catch Basin."],basin:["Catch Basin","Drain Bell fork: manual Pulse reels in salvage and pushes wet bots 50% harder. Locks out Gutter Surge."],wing:["Wasp Fleet","Evolution: Meter Wasp clips a second machine for half damage per volley."],patch:["Pit Stop","Restore 25 crew health immediately."],flush:["Tank Flush","Restore 40 litres of hose water immediately."],voucher:["Overtime Voucher","Bank 12 civic points for field works or repairs."]},lf=128,D0=["rotor","ring","gate","coil","magnet"],U0=4,k0=8,z0=4.5,jh=.12,N0=4.5,F0=1.65,O0=3.1,B0=.5;class H0{drops=[];rank={rotor:0,ring:0,gate:0,coil:0,magnet:0};surge=!1;basin=!1;wing=!1;xp=0;level=1;choices=[];rerolls=1;time=0;ringFlash=0;ringRadius=0;ringOrigin={x:0,z:0};beams=[];drone={x:0,z:0};serial=0;defeats=0;wavesStarted=0;nextOpeningDraftAt=0;drawSeed;rotorClock=0;ringClock=0;echoClock=-1;constructor(t){this.drawSeed=(t^1919247724)>>>0}random(){return this.drawSeed=Math.imul(this.drawSeed,1664525)+1013904223>>>0,this.drawSeed/4294967296}get goal(){return this.level===1?k0:this.level*5+Math.max(0,this.level-4)*2}roll(t=[]){const e=D0.filter(o=>this.rank[o]<3),n=[];this.wavesStarted>=U0&&(!this.surge&&!this.basin&&this.rank.ring===3&&(this.rank.gate&&n.push("surge"),this.rank.magnet&&n.push("basin")),!this.wing&&this.rank.rotor===3&&this.rank.coil&&n.push("wing"));const s=e.map(o=>({card:o,order:this.random()+(t.includes(o)?2:0)})).sort((o,c)=>o.order-c.order).map(o=>o.card),r=[...n,...s],a=["patch","flush","voucher"];if(n.length<3&&this.level>=3&&this.level%2===1){const o=(this.level-3)/2%a.length,c=a.slice(o).concat(a.slice(0,o)).find(l=>!t.includes(l));c&&(a.splice(a.indexOf(c),1),r.splice(2,0,c))}if(t.length&&r.length<6){const o=r.filter(l=>!n.includes(l)&&t.includes(l)),c=[...r.filter(l=>!o.includes(l)),...a.filter(l=>!t.includes(l)),...o,...a.filter(l=>t.includes(l))];this.choices=c.slice(0,3)}else this.choices=[...r,...a].slice(0,3);!t.length&&this.level===2&&!this.rank.ring&&!this.rank.rotor&&!this.choices.some(o=>o==="ring"||o==="rotor")&&(this.choices[2]=s.find(o=>o==="ring"||o==="rotor"))}reroll(){return!this.rerolls||!this.choices.length?!1:(this.rerolls--,this.roll(this.choices),!0)}nextDraft(){if(this.choices.length||this.xp<this.goal)return;const t=this.wavesStarted===1;t&&this.time+1e-8<this.nextOpeningDraftAt||(this.xp-=this.goal,this.level++,t&&(this.nextOpeningDraftAt=this.time+z0),this.roll())}choose(t){return this.choices.includes(t)?(t==="surge"?this.surge=!0:t==="basin"?this.basin=!0:t==="wing"?this.wing=!0:t in this.rank&&this.rank[t]++,this.choices=[],this.nextDraft(),!0):!1}drop(t,e){this.defeats++;const n=e>=16?"cache":this.defeats%17===0?"magnet":"xp",s=n==="cache"?12:Math.max(1,Math.min(5,Math.round(e/2)));if(this.drops.length>=lf){let r=this.drops[0],a=1/0;for(const o of this.drops){const c=(o.x-t.x)**2+(o.z-t.z)**2;c<a&&(a=c,r=o)}r.value+=s,(n==="cache"||n==="magnet"&&r.kind==="xp")&&(r.kind=n);return}this.drops.push({x:t.x,z:t.z,id:++this.serial,kind:n,value:s,pulling:!1})}clearDistrict(){this.drops.length=0,this.endWave()}endWave(){this.beams.length=0,this.ringFlash=0,this.echoClock=-1}startWave(){this.wavesStarted++,this.rerolls=1,this.rotorClock=0,this.ringClock=0,this.echoClock=-1}get pickupReach(){return 2.2+1.4*this.rank.magnet}catchBasin(t,e){if(!this.basin)return;const n=(this.pickupReach+e)**2;for(const s of this.drops)(s.x-t.x)**2+(s.z-t.z)**2<=n&&(s.pulling=!0)}pickup(t,e){const n=this.pickupReach;for(let s=this.drops.length-1;s>=0;s--){const r=this.drops[s],a=e.x-r.x,o=e.z-r.z,c=Math.hypot(a,o);if(c<n&&(r.pulling=!0),!r.pulling)continue;const l=t*(8+Math.min(c*2,16));if(c>l+.38){r.x+=a*l/c,r.z+=o*l/c;continue}if(this.xp+=r.value,r.kind!=="xp")for(const h of this.drops)h.pulling=!0;this.drops[s]=this.drops[this.drops.length-1],this.drops.pop()}this.nextDraft()}tick(t,e,n,s){this.time+=t,this.pickup(t,e);const r=this.time*2.35;this.drone.x=e.x+Math.cos(r)*.84,this.drone.z=e.z+Math.sin(r)*.84;for(let h=this.beams.length-1;h>=0;h--)(this.beams[h].life-=t)<=0&&this.beams.splice(h,1);this.ringFlash=Math.max(0,this.ringFlash-t);const a=1+this.rank.gate*jh,o=1/(1+this.rank.coil*jh);if(this.rank.rotor&&(this.rotorClock-=t)<=0){let h;for(let d=0;d<(this.wing?2:1);d++){let u,f=N0**2;for(const m of n){if(m.hp<=0||m===h)continue;const x=(m.x-this.drone.x)**2+(m.z-this.drone.z)**2;x<f&&(f=x,u=m)}if(!u)break;s(u,(2+2*this.rank.rotor)*a*(d===0?1:.5)),h??=u,this.beams.push({x:u.x,z:u.z,life:.17})}this.rotorClock=h?F0*o:.18}if(!this.rank.ring)return;const c=1.7+this.rank.ring*.5,l=(h,d,u)=>{const f=h**2,m=u===void 0?-1:u**2,x=(4+this.rank.ring)*a*d;let g=!1;for(const p of n){if(p.hp<=0)continue;const M=(p.x-e.x)**2+(p.z-e.z)**2;M>f||M<=m||(s(p,x),g=!0)}return g&&(this.ringOrigin.x=e.x,this.ringOrigin.z=e.z,this.ringRadius=h,this.ringFlash=.38),g};if(this.echoClock>=0&&(this.echoClock-=t)<=0&&(l(3.6+this.rank.ring*.5,B0,c),this.echoClock=-1),(this.ringClock-=t)<=0){const h=l(c,1);this.ringClock=h?O0*o:.21,h&&this.surge&&(this.echoClock=.37)}}}const V0=[[2.5,8.5],[-5.5,-.5],[-9.5,2.5],[8.5,1.5],[3.5,-5.5],[-2.5,-5.5],[-4.5,9.5],[11.5,-1.5],[-11.5,-2.5,"crate"],[4.5,10.5],[-15.5,-4.5],[15.5,4.5],[18.5,-11.5],[-15.5,13.5],[5.5,14.5],[-22.5,2.5],[22.5,-2.5],[3.5,-13.5],[4.5,7.5],[-9.5,-6.5],[9.5,-6.5],[7.5,-12.5],[-7.5,-12.5],[6.5,13.5],[9.5,15.5],[12.5,17.5],[14.5,14.5]],Kh=["sawhorse","crate","drum"],Jh={sawhorse:12,crate:19,drum:30};class G0{constructor(t){this.opened=t}opened;props=[];cells=new Map;revision=0;populate(t,e){for(const[n,[s,r,a]]of V0.entries()){if(e.some(u=>Math.hypot(u.x-s,u.z-r)<1.7)||t.objectives.some(u=>Math.abs(s-u.x)<=u.w/2+1&&Math.abs(r-u.z)<=u.d/2+1))continue;const o=Bt(s,r),c=t.tiles[o];if(!c||c.ground!=="paving")continue;let l=!0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){const m=Bt(s+f,r+u);(!t.tiles[m]||t.tiles[m].solid||this.cells.has(m))&&(l=!1)}if(!l)continue;const h=a??Kh[this.props.length%Kh.length],d={x:s,z:r,kind:h,cell:o,capacity:Jh[h],hp:Jh[h],stage:0,angle:n%4*Math.PI/2+.13};this.props.push(d),this.cells.set(o,d)}this.revision++}blocked(t){return this.cells.has(t)}propAt(t){return this.cells.get(t)}strike(t,e){const n=this.cells.get(t);n&&this.damage(n,e)}impact(t,e,n){for(const s of this.props){if(s.hp===0)continue;const r=Math.hypot(s.x-t.x,s.z-t.z);r<e&&this.damage(s,n*(1-.45*r/e))}}damage(t,e){if(!(e>0)||t.hp===0)return;t.hp=Math.max(0,t.hp-e);const n=t.hp===0?2:t.hp<t.capacity*.65?1:0;t.stage!==n&&(t.stage=n,this.revision++,n===2&&(this.cells.delete(t.cell),this.opened()))}}const Qh=2.4,tu=3;class W0{count=0;best=0;bonus=0;remaining=0;get progress(){return this.remaining/Qh}get badge(){return this.count<tu?null:this.count>=16?"OVERPRESSURE":this.count>=10?"SCRAP STORM":this.count>=6?"PILEUP":"CHAIN REACTION"}step(t){this.count&&(this.remaining-=t,this.remaining<1e-8&&this.end())}add(){this.count++,this.best=Math.max(this.count,this.best),this.remaining=Qh,this.count>=tu&&(this.bonus+=Math.min(24,this.count*2))}end(){this.count=0,this.remaining=0}}const Co=1/60,Rs={price:12,liters:40,limit:5},ci={price:12,health:25,maxHealth:100},eu=10,X0=10,q0=4,Y0=3.1,nu=4.4,Z0=2,nr=.25,$0=5.4,iu="Protect the marked properties. Keep an open lane to a tap.",j0={normal:[20,90],short:[9,11]},K0={normal:[20,46],short:[9,24]},J0=Object.keys(Fr),Q0={width:0,reach:0,force:0,tank:0,refill:0,recycle:0,sprinkler:0,barrier:0,helper:0,permit:0,economy:0};function su(i){const t=Mn("croatia")+1,e=i.tiles.filter(({x:n,z:s})=>Math.max(Math.abs(n),Math.abs(s))<t);return{report:e,pavement:e.filter(n=>Gn(n)>=0)}}class ru{constructor(t=!1,e=1396856147,n=!1){this.short=t,this.rng=e||1,this.survivors=new H0(e);const s=n?K0:j0;this.durations=t?s.short:s.normal,this.timer=this.durations[0],this.loadCivicSites(),n?(this.call={target:Bh[0],missed:0,limit:a0},this.say("Dispatch","One address per wave. Start when you’re ready.",6)):this.say("Dispatch","Protect the marked properties. Use prep to place a sprinkler.",9)}short;map=Lh("croatia");scoring=su(this.map);scrap=new Up;streak=new W0;scrapBlocked=(t,e)=>this.blocked(Bt(t,e));scenery=this.newScenery();player=this.newPlayer();phase="prep";timer;wave=1;pressure=0;points=36;emergencyTanks=0;deployables=[];events=[];notice=null;build=null;choices=[];levels={...Q0};pickup=null;stamp=0;evicted=!1;disabled=0;liters=0;completed=0;call=null;navigation=new ks;housingCheck=new ks;placementKey=ce;placementValid=!1;durations;survivors;fight=new I0(this);occupied=new Map;noticeTime=0;fragranceSite=Ah;clankerGrants=0;lastClankerWave=0;repairPermits=0;hintTimes=new Map;runningClock=0;worldClock=0;cleanSeconds=0;desirability=0;defenseScore=0;cleanWork=0;efficiencyCredit=0;announcedWater=!1;glideHeld=!1;kickturn=new x0;hoseBusy=!1;layoutChanged=!0;rng;get threats(){return this.fight.threats.bolts}get airdrops(){return this.fight.airdrops}get landings(){return this.fight.landings.vessels}get enemies(){return this.fight.enemies}get score(){const t=260*this.completed,e=Math.floor(this.cleanSeconds*(this.short?5:1)),n=this.defenseScore,s=Math.max(0,Math.floor(this.efficiencyCredit-this.liters*.75)),r=this.streak.bonus;return{total:t+e+n+s+r,waves:t,clean:e,defense:n,efficiency:s,chain:r}}get forecast(){const t=this.phase==="prep"?this.wave:Math.min(this.wave+1,eu),e=Rh[t]??iu,n=$a[t],s=this.map.objectives.find(a=>a.hp>0&&a.hp<a.capacity*.55);let r="";return this.player.water<this.player.tank*.3?r=" Your tank is low. Refill at the west blue tap.":s?r=` ${s.name} is exposed. Repair it during prep.`:t>1&&!this.deployables.length&&(r=" Use prep to place a defense."),`Wave ${t}: ${e}${n?` ${n}`:""}${r}`}get interaction(){return this.findInteraction()}get placement(){return this.placementAt(this.player.aim)}placementAt(t){if(this.phase!=="prep"||!this.build)return null;const e=Bt(t.x,t.z);return e===ce?null:{at:this.map.tiles[e],valid:this.canPlace(this.build,e)}}step(t,e){if(!(this.phase==="upgrade"||this.phase==="summary"||this.survivors.choices.length)){if(this.phase==="eviction"||this.phase==="defeat"){const n=this.timer-t;this.timer=n<=1e-8?0:n,this.evicted&&(this.stamp=1-this.timer/nu),this.timer===0&&(this.phase="summary");return}if(this.clock(t),this.movePlayer(t,e),this.phase==="combat"&&(this.streak.step(t),this.fight.step(t,e),this.player.water<=0&&(this.player.thrusting=!1)),this.player.hp<=0||!this.call&&!this.map.objectives.some(n=>n.hp>0)){this.finish(!1);return}if(!(this.call&&this.phase==="prep")){if(this.call&&this.phase==="combat"&&this.map.objectives[this.call.target].hp<=0){this.resolve(!0);return}if(this.phase==="combat"&&(this.survivors.tick(t,this.player,this.fight.enemies,(n,s)=>this.fight.sideHit(n,s)),this.survivors.choices.length)){this.player.spraying=!1,this.player.thrusting=!1,this.signal("upgrade",this.player);return}this.timer=Math.max(0,this.timer-t),this.timer<=1e-8&&this.advance()}}}stepPractice(t,e){this.clock(t),this.movePlayer(t,e),this.fight.practiceHose(t,e),this.player.water<=0&&(this.player.thrusting=!1)}get canBuyTank(){return this.phase==="prep"&&this.player.hp>0&&!this.survivors.choices.length&&this.emergencyTanks<Rs.limit&&this.points>=Rs.price}buyEmergencyTank(){return this.canBuyTank?(this.points-=Rs.price,this.emergencyTanks++,this.signal("build",this.player),!0):!1}get canUseTank(){return(this.phase==="prep"||this.phase==="combat")&&this.player.hp>0&&!this.survivors.choices.length&&this.emergencyTanks>0&&this.player.water<this.player.tank}useEmergencyTank(){return this.canUseTank?(this.emergencyTanks--,this.player.water=Math.min(this.player.tank,this.player.water+Rs.liters),this.signal("refill",this.player),!0):!1}get mechRepairHealth(){return Math.max(0,Math.min(ci.health,ci.maxHealth-this.player.hp))}get canRepairMech(){return(this.phase==="prep"||this.phase==="upgrade")&&!this.survivors.choices.length&&this.player.hp>0&&this.mechRepairHealth>0&&this.points>=ci.price}repairMech(){return this.canRepairMech?(this.points-=ci.price,this.player.hp+=this.mechRepairHealth,this.signal("build",this.player),!0):!1}skip(){this.phase==="prep"&&this.advance()}select(t){this.phase==="prep"&&(this.build=t===this.build?null:t)}place(t,e=!0){if(this.phase!=="prep"||!this.build)return!1;const n=Bt(t.x,t.z);if(!this.canPlace(this.build,n)){const l=this.points<ai[this.build].cost?"Not enough civic points.":"Invalid site. Keep routes to the tap, terminal and properties.";return e&&this.say("Dispatch",l,2.4),!1}const{x:s,z:r}=this.map.tiles[n],a=this.build,o=ai[a].hp+(a==="barrier"||a==="planter"?this.levels.barrier*40:0),c={x:s,z:r,kind:a,hp:o,capacity:o};return this.points-=ai[a].cost,this.deployables.push(c),this.occupied.set(n,c),this.layoutChanged=!0,this.placementKey=ce,this.signal("build",c),!0}interact(){const t=this.findInteraction();if(!t)return!1;switch(t.kind){case"helper":return this.grantUtility(),!0;case"pickup":this.pickup=null,this.placementKey=ce,this.points+=9,this.say("Clanker","Claude Code Fragrance: +9 CP. Top notes of cedar. Dry-down of permission prompts.",6);break;case"repair":this.repair(t.target);break}return!1}chooseFieldCard(t){return this.phase!=="combat"||!this.survivors.choose(t)?!1:(t==="patch"&&(this.player.hp=Math.min(100,this.player.hp+25)),t==="flush"&&(this.player.water=Math.min(this.player.tank,this.player.water+40)),t==="voucher"&&(this.points+=12),this.signal("stamp",this.player),!0)}buyUpgrade(t){return this.phase!=="upgrade"||!this.choices.includes(t)?!1:(this.applyUpgrade(t),this.choices=[],this.nextWave(),!0)}applyUpgrade(t){if(this.levels[t]++,t==="permit"&&this.repairPermits++,t==="tank"&&(this.player.tank+=Cc,this.player.water+=Cc),t==="barrier")for(const e of this.deployables)this.isWall(e.kind)&&(e.capacity+=40,e.hp+=40);this.signal("upgrade",this.player)}grantUtility(){if(this.notice?.grant&&(this.notice=null),this.clankerGrants>=4)return;if(!this.clankerGrants){this.points+=5,this.clankerGrants++,this.lastClankerWave=this.wave,this.say("Clanker","Field grant issued: +5 CP. I put the rest of the funding in the plan.",4.5,{grant:!0});return}if(this.wave-this.lastClankerWave<4-this.levels.helper)return;const t=this.deployables.some(n=>n.kind==="sprinkler");let e;this.player.water<this.player.tank/2&&this.levels.refill<3?e="refill":t&&this.levels.sprinkler<3?e="sprinkler":e=kp.find(n=>this.levels[n]<3),e&&(this.clankerGrants++,this.lastClankerWave=this.wave,this.applyUpgrade(e),this.say("Clanker",`Free field upgrade: ${Fr[e].name}. ${Fr[e].description}`,6,{grant:!0}))}random(){return this.rng^=this.rng<<13,this.rng^=this.rng>>>17,this.rng^=this.rng<<5,(this.rng>>>0)/4294967296}signal(t,e,n){this.events.push({kind:t,at:{x:e.x,z:e.z},strength:n})}say(t,e,n=5,s){if(!(s?.subtitle&&this.notice&&!this.notice.subtitle)){if(t==="Neon"||t==="Hydrogen"){const r=`${t}:${e}`;if((this.hintTimes.get(r)??0)>this.runningClock)return;this.hintTimes.set(r,this.runningClock+(t==="Neon"?22:55))}this.notice={speaker:t,text:e,...s},this.noticeTime=n}}blocked=t=>{const e=this.occupied.get(t);return this.scenery.blocked(t)||t===ce||this.map.tiles[t].solid||e!==void 0&&this.isWall(e.kind)};slide(t,e,n,s,r=!1){this.clearAt(t.x+e,t.z,s,r)&&(t.x+=e),this.clearAt(t.x,t.z+n,s,r)&&(t.z+=n)}obstacle(t){return this.occupied.get(t)}refreshRoutes(){this.layoutChanged&&(this.layoutChanged=!1,this.buildFlow(this.navigation,ce,!0))}attackable(t){return(!this.call||this.call.target===t)&&(this.map.objectives[t]?.hp??0)>0}damageObjective(t,e){if(!this.attackable(t))return;const n=this.map.objectives[t];if(n.hp=Math.max(0,n.hp-e),!(n.hp>0)){if(this.layoutChanged=!0,this.call){this.signal("claim",n);return}for(const s of this.map.tiles)Cr(n,s)&&(s.claimed=!0,s.dirt=Math.max(s.dirt,.75));this.say("Neon",`${n.name} has been claimed. Defend the remaining properties.`,6),this.signal("claim",n)}}removeBuild(t){this.occupied.delete(Bt(t.x,t.z)),this.deployables.splice(this.deployables.indexOf(t),1),this.layoutChanged=!0,this.placementKey=ce}damageBuild(t,e){t.hp-=e,!(t.hp>0)&&(this.removeBuild(t),this.signal("claim",t))}wreck(t,e,n=!1,s){n&&this.phase==="combat"&&this.streak.add(),this.survivors.drop(t,e),this.disabled++,this.points+=e,this.efficiencyCredit+=e*3;const r=n&&this.phase==="combat"?this.streak.count:0;return this.events.push({kind:"shutdown",at:{x:t.x,z:t.z},from:s,streak:r}),r}clean(t,e){if(t===ce)return;const n=this.map.tiles[t],s=Math.min(n.dirt,e);n.dirt-=s,n.dirt<.001&&(n.dirt=0),n.wet=Math.max(n.wet,.8),this.cleanWork+=s,this.cleanWork>=2.5&&(this.points++,this.cleanWork-=2.5),this.efficiencyCredit+=s*1.4}isWall(t){return t==="barrier"||t==="planter"}newPlayer(){const{x:t,z:e}=this.map.start;return{x:t,z:e,hp:100,water:Ac,tank:Ac,pulseCooldown:0,burstCharge:0,glideVelocity:{x:0,z:0},thrusting:!1,gliding:!1,refilling:!1,hurt:0,aim:{x:t,z:e-1},moving:!1,spraying:!1,streamEnd:{x:t,z:e},nozzle:"narrow",mutator:"standard",streamLanes:[]}}advance(){this.phase==="prep"?(this.phase="combat",this.timer=this.durations[1],this.build=null,this.announcedWater=!1,this.refreshRoutes(),this.survivors.startWave(),this.fight.begin(this.timer,Lp[this.wave]),this.signal("wave",this.player),this.say("Neon",Rh[this.wave]??iu)):this.phase==="combat"&&this.resolve()}resolve(t=!1){t&&this.call?this.call.missed++:this.completed++,this.survivors.endWave(),this.streak.end(),this.fight.clear(),this.player.moving=!1,this.player.spraying=!1,this.player.refilling=!1,this.stopGlide();for(let c=this.deployables.length-1;c>=0;c--){const l=this.deployables[c];l.kind==="barrier"&&this.removeBuild(l)}const e=this.call&&this.map.objectives[this.call.target],n=e?3*e.hp/e.capacity:this.map.objectives.reduce((c,l)=>c+l.hp/l.capacity,0),s=this.scoring.report.reduce((c,l)=>c+(1-l.dirt)*(l.claimed?.25:1),0)/this.scoring.report.length;this.defenseScore+=Math.round(42*n);const r=t?7:6+Math.floor(4*n+s*5);if(this.points+=r+Z0*this.levels.economy,this.desirability=Math.min(1.5,this.desirability+s*n*.06),this.pressure=(this.call?this.wave:this.completed)*.58+this.desirability,this.call&&this.call.missed>=this.call.limit){this.finish(!1);return}if(this.wave===eu){this.finish(!0);return}(this.call||this.wave>=3)&&(this.player.hp=Math.min(ci.maxHealth,this.player.hp+(this.call?32:10))),this.timer=0,this.phase="upgrade";const a=J0.filter(c=>this.levels[c]<3);this.choices=Array.from({length:3},()=>a.splice(Math.floor(this.random()*a.length),1)[0]);const o=$a[this.wave+1];o?this.say("Hydrogen",`Next shift: ${o}`,8):this.completed===1&&this.say("Hydrogen","Clean streets earn more CP and draw investors.",8),this.signal("upgrade",this.player)}nextWave(){this.wave++,this.phase="prep",this.timer=this.durations[0];const t=Bp(this.wave);if(this.map.district!==t){this.survivors.clearDistrict(),this.map=Lh(t),this.scoring=su(this.map);const{x:n,z:s}=this.map.start;Object.assign(this.player,{x:n,z:s,aim:{x:n,z:s-1},streamEnd:{x:n,z:s}}),this.deployables=[],this.occupied.clear(),this.pickup=null,this.layoutChanged=!0,this.loadCivicSites()}if(this.wave>=5&&(this.map.taps[1].active=!1),this.wave===7&&qp(this.map),this.wave===Ch[this.map.district]&&(this.pickup=this.fragranceSite),this.call){const n=this.call.target;this.call.target=Bh[this.wave-1];for(const s of this.map.objectives)s.hp=s.capacity,delete s.construction;this.layoutChanged=!0,this.call.target!==n&&this.stageCrew(this.map.objectives[this.call.target]),this.player.water=this.player.tank}this.placementKey=ce;const e=$a[this.wave];if(e)this.say("Hydrogen",e,8);else{const n=Ph[this.wave%Ph.length];this.say("Hydrogen",n,5,{subtitle:!0})}}finish(t){this.fight.cancelAirdrops(),this.fight.landings.clear(),this.fight.threats.clear(),this.survivors.endWave(),this.streak.end(),this.evicted=t,this.player.burstCharge=0,this.player.spraying=!1,this.player.refilling=!1,this.stopGlide(),this.player.moving=!1,this.build=null,this.notice=null,this.phase=t?"eviction":"defeat",this.timer=t?nu:Y0,this.signal(t?"stamp":"defeat",this.player)}clearAt(t,e,n,s){const r=Bt(t-n,e-n),a=Bt(t+n,e+n);return r===ce||a===ce?!1:s?!0:!this.blocked(r)&&!this.blocked(a)&&!this.blocked(Bt(t+n,e-n))&&!this.blocked(Bt(t-n,e+n))}canPlace(t,e){if(e===ce||this.scenery.blocked(e)||this.points<ai[t].cost||this.occupied.has(e))return!1;const n=this.map.tiles[e],s=Math.max(Math.abs(n.x-this.player.x),Math.abs(n.z-this.player.z));if(n.solid||n.claimed||n.ground==="construction"||s<=.5+nr)return!1;const{gates:r,objectives:a,taps:o,helper:c,start:l}=this.map,h=this.pendingFragrance;if(r.some(x=>ee(n,x)<1.5)||a.some(x=>ee(n,x)<1.65)||o.some(x=>ee(n,x)<1.15)||ee(n,c)<1.15||ee(n,l)<1.15||h&&ee(n,h)<1.15)return!1;if(!this.isWall(t))return!0;const d=Bt(this.player.x,this.player.z),u=e*this.map.tiles.length+d;if(u===this.placementKey)return this.placementValid;this.placementKey=u;const f=this.housingCheck;if(this.buildFlow(f,e),r.some(x=>f.distance[Bt(x.x,x.z)]<0))return this.placementValid=!1;f.clear(),f.seed(d),f.fill(this.blocked,e);const m=x=>f.distance[Bt(x.x,x.z)]>=0;return this.placementValid=m(o[0])&&m(c)&&(!h||m(h))&&a.every(x=>x.hp<=0||this.map.tiles.some((g,p)=>f.distance[p]>=0&&Cr(x,g))),this.placementValid}gatesForCall(){return this.map.gates.filter(t=>this.navigation.distance[Bt(t.x,t.z)]>=0).sort((t,e)=>this.navigation.distance[Bt(t.x,t.z)]-this.navigation.distance[Bt(e.x,e.z)])}stageCrew(t){this.refreshRoutes();const e=this.gatesForCall().find(h=>this.navigation.distance[Bt(h.x,h.z)]>=5),n=e&&{cell:Bt(e.x,e.z)};if(n){let h=n.cell;for(;this.navigation.distance[h]>2;){const u=this.navigation.next(h);if(u===h)break;h=u}const d=this.map.tiles[h];if(d&&this.clearAt(d.x,d.z,nr,!1)){this.moveCrewTo(d);return}}const s=[...this.map.taps].filter(h=>h.active).sort((h,d)=>ee(h,t)-ee(d,t))[0],r=s?{x:s.x-t.x,z:s.z-t.z}:{x:0,z:1},a=Math.hypot(r.x,r.z)||1,o={x:t.x+r.x*3.1/a,z:t.z+r.z*3.1/a};let c=null,l=1/0;for(const h of this.map.tiles){const d=ee(h,o);d>=l||ee(h,t)<2.5||!this.clearAt(h.x,h.z,nr,!1)||(l=d,c=h)}c&&this.moveCrewTo(c)}moveCrewTo({x:t,z:e}){Object.assign(this.player,{x:t,z:e,aim:{x:t,z:e-1},streamEnd:{x:t,z:e}})}buildFlow(t,e=ce,n=!1){t.clear();for(let s=0;s<this.map.objectives.length;s++){const r=this.map.objectives[s];if(!(r.hp<=0||n&&!this.attackable(s)))for(let a=0;a<this.map.tiles.length;a++)a!==e&&!this.blocked(a)&&Cr(r,this.map.tiles[a])&&t.seed(a,s)}t.fill(this.blocked,e)}get pendingFragrance(){return this.wave<Ch[this.map.district]?this.fragranceSite:this.pickup}newScenery(){return new G0(()=>{this.layoutChanged=!0,this.placementKey=ce})}loadCivicSites(){this.scrap.clear(),this.scenery=this.newScenery();const t=this.housingCheck,{start:e,taps:n,helper:s}=this.map;t.clear(),t.seed(Bt(e.x,e.z)),t.fill(this.blocked);const r=[...n,s,e];this.fragranceSite=this.nearestCivicSite(Ah,r,1.2),this.scenery.populate(this.map,[...r,...this.map.gates,this.fragranceSite])}nearestCivicSite(t,e,n){let s,r=1/0;for(let a=0;a<this.map.tiles.length;a++){if(this.housingCheck.distance[a]<0)continue;const o=this.map.tiles[a],c=ee(t,o);c>=r||e.some(l=>ee(o,l)<n)||(s=o,r=c)}if(!s)throw new Error(`No reachable civic site in ${this.map.district}`);return s}findInteraction(){if(this.phase!=="prep"&&this.phase!=="combat")return null;if(this.pickup&&ee(this.player,this.pickup)<1.65)return{kind:"pickup",label:"Collect Claude Code Fragrance"};if(ee(this.player,this.map.helper)<1.8)return{kind:"helper",label:"Ask a Clanker"};const t=this.phase==="prep"?this.nearRepair():null;return t?{kind:"repair",label:`Repair ${"name"in t?t.name:ai[t.kind].name} · ${this.repairCost} CP`,target:t}:this.closestTap()?{kind:"refill",label:this.player.water>=this.player.tank?"Tank full":this.hoseBusy?"Release spray to refill":this.glideHeld?"Release glide to refill":this.player.gliding?"Refill after coasting":"Auto-refilling"}:null}closestTap(){return this.map.taps.find(t=>t.active&&ee(t,this.player)<1.85)??this.deployables.find(t=>t.kind==="tap"&&t.hp>0&&ee(t,this.player)<1.85)}nearRepair(){return this.map.objectives.find(t=>t.hp>0&&t.hp<t.capacity&&ee(t,this.player)<3)??this.deployables.find(t=>t.hp<t.capacity&&ee(t,this.player)<1.6)}get repairCost(){return this.repairPermits>0?q0:X0}repair(t){const e=this.repairCost;if(this.points<e){this.say("Dispatch",`A repair costs ${e} civic points.`,3);return}this.points-=e,this.repairPermits>0&&this.repairPermits--,t.hp=Math.min(t.capacity,t.hp+65),this.signal("build",t),this.say("Dispatch","Repair approved and billed.")}movePlayer(t,e){const n=this.player,s=this.map.tiles[Bt(n.x,n.z)],r=$0*(s.claimed?.69:1-s.dirt*.22),a=Math.hypot(e.x,e.z),{x:o,z:c}=n,l=n.glideVelocity,h=e.glide&&n.water>0?Math.min(t,n.water/Hh):0,d=!n.thrusting&&h>0,u=Math.hypot(l.x,l.z)>=Ao,f=h>0||n.gliding;if(this.glideHeld=!!e.glide,this.kickturn.steer(n,e,a,t)&&(n.water-=Ic,this.liters+=Ic,this.events.push({kind:"glide",at:{x:o,z:c},from:{x:o-e.x/a,z:c-e.z/a}})),n.thrusting=h>0,n.thrusting){const g=a>.08;let p=g?e.x:u?l.x:e.aim.x-o,M=g?e.z:u?l.z:e.aim.z-c;const v=Math.hypot(p,M);p=v>.001?p/v:0,M=v>.001?M/v:-1,d&&this.events.push({kind:"glide",at:{x:o,z:c},from:{x:o-p,z:c-M}});const _=Math.min(n.water,h*Hh);n.water=Math.max(0,n.water-_),n.water<=1e-8&&(n.water=0),this.liters+=_,this.travel(h,p*zs,M*zs,"thrust")}const m=t-h;if(m>0&&(a||l.x||l.z)){const g=r/Math.max(1,a);this.travel(m,e.x*g,e.z*g,f?"coast":"walk")}n.thrusting&&=n.water>0;const x=Math.hypot(l.x,l.z);n.gliding=n.thrusting||f&&(a?x>r+1e-6:x>=Ao),!a&&x<Ao&&!n.thrusting&&(l.x=l.z=0),n.moving=Math.abs(n.x-o)+Math.abs(n.z-c)>.001,n.aim.x=e.aim.x,n.aim.z=e.aim.z,n.pulseCooldown=Math.max(0,n.pulseCooldown-t),n.hurt=Math.max(0,n.hurt-t),this.hoseBusy=e.spray||e.burst||!!e.releaseBurst||e.pulse,n.refilling=!1,!this.hoseBusy&&!this.glideHeld&&!f&&n.water<n.tank&&this.closestTap()&&(n.water=Math.min(n.tank,n.water+t*48*(1+.4*this.levels.refill)),n.refilling=n.water<n.tank,this.runningClock%.25<t&&this.signal("refill",n)),this.phase==="combat"&&n.water<n.tank*.15&&!this.announcedWater&&(this.announcedWater=!0,this.say("Neon","Low water. Release the hose near a blue tap to refill automatically. The hose still trickles at empty.")),n.water>n.tank*.45&&(this.announcedWater=!1)}stopGlide(){this.kickturn.reset(),this.player.thrusting=!1,this.player.gliding=!1,this.player.glideVelocity.x=this.player.glideVelocity.z=0,this.glideHeld=!1}travel(t,e,n,s){const r=this.player,a=r.glideVelocity,o=Math.ceil(t*zs/nr),c=t/o;for(let l=0;l<o;l++){const h=a.x,d=a.z;g0(a,e,n,c,s);const u=(h+a.x)*c*.5,f=(d+a.z)*c*.5,{x:m,z:x}=r;if(this.slide(r,u,f,nr),u&&r.x===m&&(a.x=0),f&&r.z===x&&(a.z=0),this.phase!=="combat")continue;const g=Math.hypot(r.x-m,r.z-x)/c;g>=af&&this.fight.ramGlide({x:m,z:x},r,g)}}clock(t){if(this.scrap.step(t,this.scrapBlocked),this.runningClock+=t,this.noticeTime-=t,this.noticeTime<=0&&(this.notice=null),this.worldClock+=t,this.worldClock<.2)return;const e=this.worldClock;this.worldClock=0;let n=0;for(const s of this.map.tiles)s.wet=Math.max(0,s.wet-e*.65);if(this.phase==="combat"){for(const s of this.scoring.pavement)!s.solid&&!s.claimed&&(n+=1-s.dirt);this.cleanSeconds+=e*n/70}}}const tm={prep:"Preparation",combat:"Defense",upgrade:"Equipment",eviction:"Rezoned",defeat:"Evacuation",summary:"Report"},em=["planter","barrier","sprinkler","tap"],nm=new Intl.NumberFormat,En=i=>nm.format(Math.round(i)),im=i=>`${Math.round(i*100)}%`,kc=()=>document.documentElement.classList.contains("touch-play"),Or=i=>kc()?i.replace(/Tap E/g,"Tap Use"):i;function Xt(i){return document.getElementById(i)}function vn(i,t){i.textContent!==t&&(i.textContent=t)}function Ue(i,t){i.hidden!==t&&(i.hidden=t)}function _e(i,t=String){const e=Xt(i);let n;return s=>{s!==n&&(n=s,vn(e,t(s)))}}function Ye(i,t){Xt(i).addEventListener("click",t)}function sm(i){return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}function rm(i,t,e){i.max!==e&&(i.max=e),i.value!==t&&(i.value=t)}function Ka(i,t){const e=t?"true":"false";i.getAttribute("aria-pressed")!==e&&i.setAttribute("aria-pressed",e)}function Wn(i,t,e,n=""){const s=document.createElement(t);return n&&(s.className=n),s.textContent=e,i.append(s),s}function $l(i,t=""){const e=document.createElement("button");return e.type="button",e.className=t,i.append(e),e}function am(i,t,e,n){const s=ai[t],r=$l(i,"build-button");r.dataset.kind=t,r.title=`${s.name} · ${s.cost} civic points. ${Or(s.description)}`,r.setAttribute("aria-label",`${s.name}, ${s.cost} civic points`),r.setAttribute("aria-description",Or(s.description)),r.setAttribute("aria-pressed","false");const a=document.createElementNS("http://www.w3.org/2000/svg","svg"),o=document.createElementNS(a.namespaceURI,"use");a.setAttribute("aria-hidden","true"),o.setAttribute("href",`#${t}-icon`),a.append(o),r.append(a);const c=String(e+1);return r.setAttribute("aria-keyshortcuts",c),Wn(r,"kbd",c).setAttribute("aria-hidden","true"),Wn(r,"span",s.name,"tool-name"),Wn(r,"span",String(s.cost),"tool-cost"),r.addEventListener("click",()=>n(t)),{choice:r,kind:t,cost:s.cost}}function om(i){return i.map.objectives.some(({hp:t,capacity:e})=>t>0&&t<=e*.25)?"An objective is close to being claimed.":i.player.hp<=28?"Low health. Keep clear of the machines.":i.player.water<=i.player.tank*.2?"Low water. Refill at a blue tap.":""}const cm={"Marina Flats":"Marina","Old Post House":"Post","Market Square":"Market","Co-op Housing":"Co-op","Tram Depot":"Depot","Union Square":"Union","Northbank Co-op":"Northbank","Maple Court":"Maple","Library Commons":"Library"};function lm(i,t){const e=document.createElement("div");e.className="objective",Wn(e,"span",t,"objective-full"),Wn(e,"span",cm[t]??t,"objective-short").setAttribute("aria-hidden","true"),e.title=t;const n=Wn(e,"strong",""),s=document.createElement("progress");return s.setAttribute("aria-label",`${t} integrity`),e.append(s),i.append(e),{row:e,value:n,bar:s,shown:-1}}class hm{constructor(t,e){this.dashboard=e;const n=Xt("build-buttons");this.tools=em.map((s,r)=>am(n,s,r,t.select)),Ye("skip-prep",t.skip),Ye("open-bench",t.openBench),Ye("repair-mech",()=>t.repairMech("field")),Ye("pause-game",t.pause),this.measureHudHeader(),this.mountLeftRail()}dashboard;root=Xt("hud");skip=Xt("prep-actions");bench=Xt("open-bench");repair=Xt("repair-mech");repairQuote=Xt("repair-mech-quote");phase=_e("phase-name",t=>tm[t]);wave=_e("wave-number",t=>`Wave ${t}`);time=_e("wave-clock",sm);districtCode=_e("district-code");districtName=_e("district-name");chain=Xt("scrap-chain");chainCount=_e("scrap-chain-count",t=>`${t}×`);chainLabel=_e("scrap-chain-label");chainProgress=-1;objectives=Xt("objective-list");trackedObjectives=null;gauges=[];build=Xt("build-tools");tools;hint=_e("build-hint");interaction=Xt("interaction");interactionKey=Xt("interaction-key");interactionLabel=_e("interaction-label");warning=Xt("warning");notice=Xt("notice");noticeSpeaker=_e("notice-speaker");noticeText=_e("notice-text");policy=Xt("policy-notice");policyText=_e("policy-text");measureHudHeader(){const t=this.root.querySelector(".hud-top");t&&new ResizeObserver(()=>{if(this.root.hidden)return;const e=t.getBoundingClientRect().bottom-this.root.getBoundingClientRect().top;this.root.style.setProperty("--hud-header-end",`${Math.ceil(e)}px`)}).observe(t)}mountLeftRail(){const t=this.root.querySelector(".hud-overview"),e=this.objectives.closest(".objectives");if(!t||!e)return;const n=matchMedia("(min-width: 1100px) and (min-height: 720px)"),s=[e,this.build,this.policy].map(o=>{const c=document.createComment("Compact HUD position");return o.before(c),{node:o,home:c}});let r=!1;const a=()=>{const o=n.matches&&!kc();if(o===r)return;r=o;const c=document.activeElement;for(const{node:l,home:h}of s)r?t.append(l):h.after(l);this.root.classList.toggle("hud-left-stacked",r),c instanceof HTMLElement&&document.activeElement!==c&&this.root.contains(c)&&c.focus({preventScroll:!0})};n.addEventListener("change",a),new MutationObserver(a).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),a()}draw(t,e,n){const{phase:s}=t,r=Rp[t.map.district];this.root.dataset.phase!==s&&(this.root.dataset.phase=s),this.districtCode(r.code),this.districtName(r.site),this.phase(s),this.wave(t.wave),this.time(Math.max(0,Math.ceil(t.timer))),this.dashboard.draw(t),Ue(this.skip,s!=="prep"),Ue(this.bench,s!=="prep"),this.drawRepair(t),this.drawChain(t),this.drawObjectives(t.map.objectives),this.drawTools(t,n),this.drawBulletins(t,e)}drawRepair(t){const e=t.phase==="prep"&&t.player.hp>0&&t.mechRepairHealth>0;Ue(this.repair,!e);const n=!e||!t.canRepairMech;if(this.repair.disabled!==n&&(this.repair.disabled=n),!e)return;const s=Math.ceil(t.mechRepairHealth),r=ci.price,a=t.canRepairMech?`+${s} HP · ${r} CP`:`Need ${r} CP`;vn(this.repairQuote,a);const o=`Repair mech: restore ${s} HP for ${r} CP`;this.repair.title!==o&&(this.repair.title=o)}drawChain(t){const e=t.streak,n=e?.badge;if(t.phase!=="combat"||!e||!n){Ue(this.chain,!0);return}this.chainCount(e.count),this.chainLabel(n);const s=e.count>=16?"3":e.count>=6?"2":"1";this.chain.dataset.tier!==s&&(this.chain.dataset.tier=s);const r=Math.round(e.progress*100);this.chainProgress!==r&&(this.chainProgress=r,this.chain.style.setProperty("--chain",String(r/100))),Ue(this.chain,!1)}drawObjectives(t){this.trackedObjectives!==t&&(this.trackedObjectives=t,this.objectives.replaceChildren(),this.gauges=t.map(({name:e})=>lm(this.objectives,e)));for(let e=0;e<t.length;e++){const{hp:n,capacity:s}=t[e],r=this.gauges[e],{row:a,value:o,bar:c}=r,l=Math.max(0,Math.ceil(n));if(r.shown===l&&c.max===s)continue;r.shown=l;const h=l===0?"lost":l<=s*.25?"low":"intact";a.dataset.state!==h&&(a.dataset.state=h),vn(o,l?String(l):"Lost"),rm(c,l,s)}}drawTools(t,e){const n=t.phase==="prep";Ue(this.build,!n),this.build.dataset.placement!==e.state&&(this.build.dataset.placement=e.state);const s=e.preview?e.preview.valid?"valid":"blocked":"none";this.build.dataset.preview!==s&&(this.build.dataset.preview=s);const r=String(e.suggestions.length);this.build.dataset.options!==r&&(this.build.dataset.options=r),this.hint(e.hint);for(const{choice:a,kind:o,cost:c}of this.tools){const l=o===t.build,h=!n||!l&&t.points<c;a.disabled!==h&&(a.disabled=h),Ka(a,l)}}drawBulletins(t,e){const{interaction:n,notice:s}=t;if(n){const c=kc();this.interactionLabel(Or(n.label)),Ue(this.interactionKey,c||n.kind==="refill")}Ue(this.interaction,!n);const r=om(t);vn(this.warning,r),Ue(this.warning,!r);const a=t.phase==="prep"?$a[t.wave]:void 0;a&&this.policyText(a),Ue(this.policy,!a);const o=s&&s.text!==a&&(!s.subtitle||e);o&&(this.noticeSpeaker(s.speaker),this.noticeText(Or(s.text))),Ue(this.notice,!o)}}function au(i,t,e){const n=Xt(i),s=Xt(`${i}-value`),r=()=>vn(s,im(n.valueAsNumber));n.valueAsNumber=t,r(),n.addEventListener("input",()=>{r();const a=n.valueAsNumber;e(i==="volume"?{volume:a}:{sensitivity:a})})}function um(i,t){au("volume",i.volume,t),au("sensitivity",i.sensitivity,t);const e=Xt("graphics-quality");e.value=i.graphics,e.addEventListener("change",()=>t({graphics:Jd(e.value)}));const n=Xt("reduce-effects");n.checked=i.reduced,document.documentElement.dataset.reduced=String(n.checked),n.addEventListener("change",()=>{document.documentElement.dataset.reduced=String(n.checked),t({reduced:n.checked})});const s=Xt("subtitles");s.checked=i.subtitles,s.addEventListener("change",()=>t({subtitles:s.checked}))}class dm{answer=Xt("answer");forecast=_e("clanker-forecast");grant=Xt("clanker-grant");selected=null;constructor(t){const e=Xt("questions");for(const{question:n,answer:s}of Ip){const r=$l(e);r.textContent=n,r.setAttribute("aria-pressed","false"),r.addEventListener("click",()=>this.reply(r,s))}Ye("close-helper",t)}reset({forecast:t,notice:e}){this.selected&&Ka(this.selected,!1),this.selected=null,vn(this.answer,"Choose a question to get field advice."),this.forecast(t),e?.grant&&vn(this.grant,e.text),Ue(this.grant,!e?.grant)}reply(t,e){this.selected!==t&&(this.selected&&Ka(this.selected,!1),this.selected=t,Ka(t,!0),vn(this.answer,Or(e)))}}class fm{total=_e("score-total",En);wavePoints=_e("score-waves",En);clean=_e("score-clean",En);defense=_e("score-defense",En);efficiency=_e("score-efficiency",En);chain=_e("score-chain",En);waves=_e("record-waves",En);disabled=_e("record-disabled",En);longest=_e("record-chain",En);water=_e("record-liters",t=>`${En(t)} L`);title=_e("summary-title");caption=_e("summary-caption");draw(t){const{score:e}=t;this.title(t.evicted?"YOU HAVE BEEN EVICTED":"EMERGENCY EVACUATION"),this.caption(t.evicted?"Shift complete. The city has rezoned the block. Your lease was outside the context window.":"The work order closed before the shift was complete."),this.total(e.total),this.wavePoints(e.waves),this.clean(e.clean),this.defense(e.defense),this.efficiency(e.efficiency),this.chain(e.chain),this.waves(t.completed),this.disabled(t.disabled),this.longest(t.streak?.best??0),this.water(t.liters)}}function pm(i,t,e,n){return i?i.phase==="summary"?"summary":i.phase==="defeat"?"evacuation":i.phase==="eviction"?"stamp":t||(e?"helper":i.phase==="upgrade"?"upgrade":"field"):n?"settings":"dispatch"}function mm(i){const t=Xt("upgrade-service");t.append(Xt("mech-service").content.cloneNode(!0));const e=t.querySelector("[data-mech-service-status]"),n=t.querySelector("[data-mech-repair]");return e.id="upgrade-repair-status",n.setAttribute("aria-describedby",e.id),n.addEventListener("click",()=>i.repairMech("upgrade")),s=>{const r=Math.floor(s.player.hp),a=Math.ceil(s.mechRepairHealth),o=a===0;vn(e,`${r}/${ci.maxHealth} HP · ${s.points} CP available`),vn(n,o?"Full health":`+${a} HP · ${ci.price} CP`),n.disabled!==!s.canRepairMech&&(!s.canRepairMech&&document.activeElement===n&&e.focus({preventScroll:!0}),n.disabled=!s.canRepairMech);const c=o?"Mech at full health":`Repair mech: restore ${a} HP for ${ci.price} CP`;n.getAttribute("aria-label")!==c&&n.setAttribute("aria-label",c)}}class gm{constructor(t,e,n){this.actions=t,this.settings=e,this.field=new hm(t,n),this.controlsHelp=new Tp(()=>this.street.focus({preventScroll:!0})),this.clanker=new dm(t.closeHelper),this.mechService=mm(t),um(e,t.settings),Ye("start-run",()=>t.start(!1)),Ye("start-short",()=>t.start(!0)),Ye("open-settings",()=>this.configure(!0)),Ye("settings-back",()=>this.configure(!1)),Ye("resume-game",t.resume),Ye("close-bench",t.resume),Ye("pause-restart",t.restart),Ye("pause-menu",t.menu),Ye("evacuation-restart",t.restart),Ye("summary-restart",t.restart),Ye("summary-menu",t.menu),document.addEventListener("keydown",s=>this.modalKeys(s))}actions;settings;dispatch=Xt("dispatch");hud=Xt("hud");street=document.getElementById("street");cover=Xt("cover");overlays={settings:Xt("settings"),bench:Xt("bench"),helper:Xt("helper"),upgrade:Xt("upgrade"),stamp:Xt("stamp"),evacuation:Xt("evacuation"),summary:Xt("summary")};field;controlsHelp;clanker;mechService;report=new fm;menuBest=_e("menu-best",En);summaryBest=_e("summary-best",En);surface="dispatch";configuring=!1;draw(t,e,n,s,r){const a=pm(t,e,n,this.configuring);this.controlsHelp.drawSpawn(t,a==="field"),t||this.menuBest(s);const o=a!==this.surface;if(a==="summary"&&t?(o&&this.report.draw(t),this.summaryBest(s)):t&&(a==="field"||o)&&this.field.draw(t,this.settings.subtitles,r),t&&a==="stamp"){const c=String(t.stamp>=.4);this.cover.dataset.departing!==c&&(this.cover.dataset.departing=c)}o&&(a==="settings"&&this.drawSettings(!!t),t&&a==="helper"&&this.clanker.reset(t),t&&a==="upgrade"&&this.drawUpgrade(t)),t&&a==="upgrade"&&this.mechService(t),this.show(a,!!t)}configure(t){this.configuring=t,t&&this.drawSettings(!1),this.show(t?"settings":"dispatch",!1)}drawSettings(t){this.controlsHelp.drawPause(t),vn(Xt("settings-title"),t?"Shift paused":"Settings"),vn(Xt("settings-caption"),"Adjust audio, aim, effects and subtitles."),Ue(Xt("settings-back"),t),Ue(Xt("resume-game"),!t),Ue(Xt("pause-restart"),!t),Ue(Xt("pause-menu"),!t)}drawUpgrade(t){vn(Xt("upgrade-caption"),`Wave ${t.wave} cleared. Pick one to continue.`);const e=Xt("upgrade-choices");e.replaceChildren();for(const[n,s]of t.choices.entries())this.mountUpgrade(e,t,s,n)}mountUpgrade(t,e,n,s){const r=Fr[n],a=$l(t,"upgrade-choice"),o=String(s+1);a.setAttribute("aria-keyshortcuts",o),jd(a,n),Wn(a,"strong",r.name),Wn(a,"span",r.description,"upgrade-description");const c=Wn(a,"span",`Level ${e.levels[n]+1}/3`,"upgrade-level");Wn(c,"kbd",o).setAttribute("aria-hidden","true"),a.addEventListener("click",()=>this.actions.upgrade(n))}show(t,e){const n=t!=="dispatch"&&t!=="field";if(Ue(this.dispatch,e),Ue(this.hud,!e||t==="summary"||t==="stamp"||t==="evacuation"),t===this.surface)return;const s=this.surface;this.surface=t,this.dispatch.inert=n,this.hud.inert=n,this.street.inert=n,Ue(this.cover,!n),this.cover.dataset.surface=t;for(const[r,a]of Object.entries(this.overlays))Ue(a,r!==t);n?this.overlays[t].querySelector("h2")?.focus({preventScroll:!0}):t==="field"?this.street.focus({preventScroll:!0}):Xt(s==="settings"?"open-settings":"game-title").focus({preventScroll:!0})}modalKeys(t){if(this.cover.hidden)return;if(t.key==="Escape"&&this.configuring){this.configure(!1);return}if(t.key!=="Tab")return;const e="button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], details > summary",n=this.cover.querySelector(":scope > :not([hidden])"),s=Array.from(n?.querySelectorAll(e)??[]).filter(c=>c.getClientRects().length>0);if(!s.length){t.preventDefault();return}const r=s[0],a=s[s.length-1],o=document.activeElement;o&&s.includes(o)&&o!==(t.shiftKey?r:a)||(t.preventDefault(),(t.shiftKey?a:r).focus())}}const xm=`<svg xmlns="http://www.w3.org/2000/svg" id="dashboard-art" width="1312" height="291" viewBox="64 43 1312 291" role="group" aria-labelledby="dashboard-title desktop-hud-description">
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
`,hf=["rotor","ring","gate","coil","magnet"],uf=["width","reach","force","tank","refill","recycle"],zc=4,vm=[...hf,"wing","surge","basin",...uf];function _m({survivors:i,levels:t}){const e=[];if(i)for(const n of hf){const s=i.rank[n];if(!s)continue;let r=n;if(n==="rotor"&&i.wing&&(r="wing"),n==="ring"&&i.surge&&(r="surge"),n==="ring"&&i.basin&&(r="basin"),e.push({id:r,name:Uc[r][0],rank:s,evolved:r!==n}),e.length===zc)return e}for(const n of uf){const s=t[n];if(s&&(e.push({id:n,name:Fr[n].name,rank:s,evolved:!1}),e.length===zc))break}return e}const Mm={narrow:"M12 12H34",triple:"M12 12H35M12 10L32 4M12 14L32 20",wide:"M12 12H34M12 9L29 2M12 15L29 22",rotary:"M12 9C20 0 25 21 34 10M12 15C20 24 25 3 34 14",hammer:"M12 12H19M24 12H31M12 9H19M12 15H19"},ym=i=>Math.min(1,Math.max(0,i)),Cn=(i,t)=>{i.textContent!==t&&(i.textContent=t)},He=(i,t,e)=>{i.getAttribute(t)!==e&&i.setAttribute(t,e)};class bm{root=document.getElementById("dashboard");items=new Map;reduced=matchMedia("(prefers-reduced-motion: reduce)");art;switcher=document.querySelector("#swap-nozzle");switchHome=document.getElementById("dashboard-switch-home");visibleSize=matchMedia("(min-width: 1030px) and (min-height: 610px)");water=document.querySelector("#water-meter");health=document.querySelector("#health-meter");pointReadout=document.getElementById("civic-points");pressure=document.getElementById("structural-pressure");gadgets;pulse;pulseReadout=document.getElementById("pulse-status");previous={water:-1,hp:-1,pulse:-1,points:-1,pressure:-1,reserves:-1};lastHP=100;previousPlayer;item(t){return this.items.get(t)}constructor(t){this.root.insertAdjacentHTML("afterbegin",xm),this.art=this.root.querySelector("svg");for(const n of this.art.querySelectorAll("[id]"))this.items.set(n.id,n);const e=this.art.querySelector("defs");for(const n of vm){const s=document.createElementNS("http://www.w3.org/2000/svg","symbol");s.id=`dash-part-${n}`,s.setAttribute("viewBox","0 0 32 32");const r=document.createElementNS(s.namespaceURI,"path");r.setAttribute("d",Ep(n)),r.setAttribute("stroke","currentColor"),r.setAttribute("stroke-width","2.4"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),r.setAttribute("fill","none"),s.append(r),e.append(s)}this.pulse=this.installButton("dash-pulse-mount","dash-fire-pulse","Fire water pulse",t),this.pulse.setAttribute("aria-keyshortcuts","Space"),this.visibleSize.addEventListener("change",this.layout),new MutationObserver(this.layout).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),this.layout()}installButton(t,e,n,s){const r=document.createElement("button");return r.type="button",r.id=e,r.className="dash-hit",r.setAttribute("aria-label",n),r.title=n,r.addEventListener("click",s),this.item(t).append(r),r}layout=()=>{const t=this.visibleSize.matches&&!document.documentElement.classList.contains("touch-play"),e=document.getElementById("hud");e.dataset.dashboard!==(t?"wide":"compact")&&(e.dataset.dashboard=t?"wide":"compact",this.art.setAttribute("viewBox",t?"64 43 1312 291":"336 104 768 224"),this.art.setAttribute("width",t?"1312":"768"),this.art.setAttribute("height",t?"291":"224"),(t?this.item("dash-nozzle-mount"):this.switchHome).append(this.switcher))};nozzlePair(t){for(const e of[0,1]){Cn(this.item(`dash-nozzle-${e}`),si[t.slots[e]].label.toUpperCase());const n=t.mutators[e];Cn(this.item(`dash-mod-${e}`),n==="bank"?"↗":n==="saver"?"S":""),He(this.item(`nozzle-${e+1}`),"data-active",String(e===t.active)),He(this.item(`dash-jet-${e}`),"d",Mm[t.slots[e]])}}liquid(t,e){const n=t==="water"?450:990,s=e===0?301:Math.round(294-96*e),r=t==="water"?`M${n-98} ${s+2}Q${n-43} ${s-7} ${n} ${s}T${n+98} ${s-2}`:`M${n-98} ${s}H${n+98}`;He(this.item(`${t}-liquid`),"d",`${r}V311H${n-98}Z`);const a=this.item(`${t}-sweep`);He(a,"stroke-dashoffset",String(100-Math.round(e*100))),He(a,"opacity",e>0?"1":"0")}draw(t){const{player:e}=t,n=Math.max(0,Math.min(e.tank,Math.ceil(e.water))),s=Math.max(0,Math.min(100,Math.ceil(e.hp)));this.water.max!==e.tank&&(this.water.max=e.tank),this.water.value!==n&&(this.water.value=n),this.health.value!==s&&(this.health.value=s);const r=Math.round(100*n/e.tank);Cn(this.item("water-value"),String(n)),r!==this.previous.water&&(this.liquid("water",r/100),this.previous.water=r),s!==this.previous.hp&&(this.liquid("health",s/100),Cn(this.item("health-value"),String(s)),this.previous.hp=s);const a=this.item("water");He(a,"data-pressure",e.thrusting?e.spraying?"dual":"jet":e.spraying&&n?"hose":"idle"),He(a,"data-jet",e.thrusting?"thrust":e.gliding?"coast":n?"ready":"dry"),He(a,"data-low",String(r<=20));const o=this.item("health");He(o,"data-low",String(s<=28)),this.previousPlayer===e&&this.lastHP>s&&document.documentElement.dataset.reduced!=="true"&&!this.reduced.matches&&o.animate([{opacity:.74},{opacity:1}],{duration:175}),this.previousPlayer=e,this.lastHP=s;const c=Math.floor(t.points);c!==this.previous.points&&(Cn(this.item("dash-points-value"),String(c)),Cn(this.pointReadout,String(c)),this.previous.points=c);const l=Math.round(t.pressure*10);l!==this.previous.pressure&&(Cn(this.pressure,(l/10).toFixed(1)),this.previous.pressure=l);const h=t.emergencyTanks??0;if(h!==this.previous.reserves){Cn(this.item("dash-reserve-value"),`${h}/${Rs.limit}`);const f=this.item("dash-reserve-segments").children;for(let m=0;m<f.length;m++)He(f[m],"data-filled",String(m<h));this.previous.reserves=h}const d=Math.round(ym(1-e.pulseCooldown/cf)*100);d!==this.previous.pulse&&(He(this.item("dash-pulse-level"),"width",String(262*d/100)),this.previous.pulse=d);const u=e.pulseCooldown>0?`${Math.ceil(e.pulseCooldown)}s`:e.water<Dc?"DRY":"READY";Cn(this.pulseReadout,u),He(this.item("dash-pulse"),"data-state",u==="READY"?"ready":u==="DRY"?"dry":"cooldown"),this.pulse.disabled=t.phase!=="combat"||u!=="READY",this.drawGadgets(t)}drawGadgets(t){const e=_m(t);for(let n=0;n<zc;n++){const s=e[n],r=this.gadgets?.[n];if(this.gadgets&&r?.id===s?.id&&r?.rank===s?.rank)continue;const a=n+1,o=this.item(`gadget-${a}`),c=this.item(`dash-gadget-icon-${a}`);He(o,"data-empty",String(!s)),He(o,"data-kind",s?.id??""),He(o,"data-evolved",String(s?.evolved??!1)),s?He(c,"href",`#dash-part-${s.id}`):c.removeAttribute("href"),Cn(this.item(`dash-gadget-rank-${a}`),s?String(s.rank):"");const l=s?`${s.name}, rank ${s.rank}${s.evolved?", evolved":""}`:"Empty gadget slot";Cn(this.item(`dash-gadget-title-${a}`),l),He(o,"aria-label",l)}this.gadgets=e}}class Sm{meter=document.createElement("div");constructor(t){this.meter.id="burst-charge",this.meter.hidden=!0,t.append(this.meter)}draw(t,e){const n=this.meter;if(!t){n.hidden||(n.hidden=!0);return}n.hidden=!1;const s=t.water<Pr?"dry":t.burstCharge===1?"ready":"charging";n.dataset.state!==s&&(n.dataset.state=s,n.textContent=s==="dry"?`Need ${Pr} L`:s==="ready"?"Release!":"Charging"),n.style.setProperty("--charge",String(t.burstCharge)),n.style.left=e?`${Math.max(58,Math.min(innerWidth-58,e.x))}px`:"50%",n.style.top=e?`${e.z+(e.z>innerHeight-60?-30:30)}px`:"60%"}}const df=18,ou=(i,t)=>i&&Math.floor(i.x)===Math.floor(t.x)&&Math.floor(i.z)===Math.floor(t.z);class wm{constructor(t=!1){this.explicit=t}explicit;focus=null;failed=null;nearby=[];pending=[];version={game:null,player:ce,tool:"",points:-1};reset(){this.focus=null,this.failed=null,this.version.game=null}hover(t){(!t||!ou(this.focus,t))&&(this.failed=null),this.focus=t}tap(t,e){return!t.build||t.phase!=="prep"?!1:!this.explicit&&ou(this.focus,e)?this.attempt(t,e):(this.focus=e,this.failed=null,!1)}confirm(t){return this.focus!==null&&this.attempt(t,this.focus)}attempt(t,e){return!t.build||t.phase!=="prep"?!1:(this.focus=e,t.place(e,!1)?(this.failed=null,this.focus=null,this.version.game=null,!0):(this.failed=t.points<ai[t.build].cost?"costly":"invalid",!1))}draw(t,e){if(!t?.build||t.phase!=="prep")return{hint:this.explicit?"Choose gear":"Pick something to build.",state:"choose",preview:null,suggestions:[]};const n=Bt(t.player.x,t.player.z),s=this.version;if(s.game!==t||s.player!==n||s.tool!==t.build||s.points!==t.points){this.version={game:t,player:n,tool:t.build,points:t.points},this.nearby=[],this.pending=[];const h=Math.floor(t.player.x)+.5,d=Math.floor(t.player.z)+.5;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++){if(Math.max(Math.abs(f),Math.abs(u))<2||f*f+u*u>21)continue;const x=Bt(h+f,d+u),g=t.map.tiles[x];g&&!g.solid&&!g.claimed&&this.pending.push(g)}this.pending.sort((u,f)=>cu(u,h,d)-cu(f,h,d))}const r=this.explicit?8:df;if(t.points>=ai[t.build].cost)for(let h=0;h<3&&this.nearby.length<r&&this.pending.length;h++){const d=this.pending.shift();t.placementAt(d)?.valid&&this.nearby.push(d)}const a=this.focus??this.nearby[0],o=a?t.placementAt(a):null;if(this.failed)return{hint:this.failed==="costly"?"Not enough civic points.":"This tile is unavailable.",state:this.failed,preview:o,suggestions:this.nearby};const c=e&&!!this.focus;return{hint:this.explicit?e?c?ai[t.build].name:"Tap a tile to preview":"Click a tile to place":e?c?"Tap again to place, or pick another tile.":"Tap a tile to preview.":"Move to preview, click to place.",state:c?"confirm":"ready",preview:o,suggestions:this.nearby}}}function cu(i,t,e){return(i.x-t)**2+(i.z-e)**2}const Br=22050,lu=60/156/4,ff=16,ir=Math.PI*2,Em=[38,38,41,39,38,43,41,37,46,43,38,39,38,38,41,37],Tm=["100.0.00.1000.0.","0.001..00.001.0.","1...0.001..0.00.","000.1...0.0.1..."],Am=["1.....0.1...0.0.","1...1.....0.00.."];function Cm(i){for(let t=0;t<ff;t++){const e=t>=8&&t<12,n=e?Am[t%2]:Tm[t%4],s=Em[t];for(let r=0;r<16;r++){const a=t*16+r;if(n[r]!=="."){const o=n[r]==="1",c=o?s:38;i(a,o?"chord":"chug",c,o?.26:r%2?.17:.22),i(a,"bass",c-12,o?.2:.15)}if(r===0||r===8||!e&&(r===6||t%2&&r===11)?i(a,"kick",0,.39):(r===1||r===7||r===9||t%2&&r>=13)&&i(a,"kick",0,.28,!0),(e?r===8:r===4||r===12)?i(a,"snare",0,.3):t%4===3&&r>=13&&i(a,"snare",0,.1+(r-13)*.055),r%2||i(a,"hat",0,r%4?.055:.09),r===0&&(t%4===0||t===15)&&i(a,"crash",0,.16),[0,6,10].includes(r)){const o=s+12+(r===6?7:r===10?t%2?3:10:0);i(a,"lead",o,e?.105:.08,!e)}}}}const Rm={chug:.079,chord:.31,bass:.14,kick:.17,snare:.17,hat:.064,crash:.55,lead:.22};function Pm(i,t){const e=new Float32Array(Math.round(Rm[i]*Br)),n=ir*440*2**((t-69)/12);let s=113,r=0,a=0,o=0;for(let c=0;c<e.length;c++){const l=c/Br,h=n*l;s=Math.imul(s,1664525)+1013904223>>>0;const d=s/2147483648-1,u=(d-r)*.5;r=d;let f=0;switch(i){case"chord":case"chug":{const m=i==="chug",g=Math.sin(h)+.72*Math.sin(1.498*h)+.42*Math.sin(2.008*h)+.27*Math.sin(3*h)+.24*u*Math.exp(-l*180);a+=(Math.tanh(3.2*g)-a)*(m?.25:.42),o+=(a-o)*.014,f=(a-.6*o)*Math.exp(-l*(m?33:6));break}case"bass":f=(.85*Math.sin(h)+.28*Math.sin(2*h))*Math.exp(-l*11);break;case"kick":f=Math.sin(ir*(47*l+2.4*(1-Math.exp(-l*65))))*Math.exp(-l*23)+u*.27*Math.exp(-l*260);break;case"snare":f=(.42*Math.sin(ir*183*l)+.22*Math.sin(ir*339*l))*Math.exp(-l*39)+d*.8*Math.exp(-l*26);break;case"hat":case"crash":f=(u+.16*Math.sin(25313*l)*Math.sin(33131*l))*Math.exp(-l*(i==="hat"?64:7));break;case"lead":{const m=h+.17*Math.sin(ir*5.5*l);f=(Math.sin(m)+.28*Math.sin(3*m))*Math.exp(-l*7);break}}e[c]=f*Math.min(1,c/30,(e.length-1-c)/90)}return e}function Lm(){const i=Math.round(ff*16*lu*Br),t=new Float32Array(i),e=new Float32Array(i),n=new Map;return Cm((s,r,a,o,c)=>{const l=`${r}:${a}`;let h=n.get(l);h||(h=Pm(r,a),n.set(l,h));const d=c?e:t,u=Math.round(s*lu*Br);for(let f=0;f<h.length;f++)d[(u+f)%i]+=h[f]*o*.78}),{main:t,battle:e}}function Im(i){const{main:t,battle:e}=Lm();return[t,e].map(n=>{const s=i.createBuffer(1,n.length,Br);return s.getChannelData(0).set(n),s})}const Dm={calm:[],game:[]};class Um{constructor(t,e,n=Math.random){this.audio=t,this.tracks=e,this.random=n,t.preload="none",t.addEventListener("ended",()=>{t.ended&&this.advance(!0)}),t.addEventListener("loadedmetadata",()=>{!this.restoring||!this.cue||!t.readyState||(t.currentTime=this.cursor[this.cue].seconds,this.restoring=!1,this.retry())}),t.addEventListener("error",()=>{t.error&&this.failed()})}audio;tracks;random;cue;active=!1;current="";generation=0;pending=!1;skip=new Set;cursor={calm:{order:[],index:0,seconds:0,lastFinished:""},game:{order:[],index:0,seconds:0,lastFinished:""}};restoring=!1;select(t,e){const n=this.active!==e;return this.active=e,this.cue!==t?(this.cue&&this.current&&!this.restoring&&!this.audio.seeking&&(this.cursor[this.cue].seconds=this.audio.currentTime),this.cue=t,this.loadTrack()):n&&(e?this.retry():(this.generation++,this.pending=!1,this.audio.pause())),!!this.current}retry(){if(!this.active||!this.current||this.restoring||this.pending||!this.audio.paused)return;this.pending=!0;const t=this.generation;this.audio.play().catch(e=>{if(t!==this.generation)return;const n=e instanceof DOMException?e.name:"";n!=="AbortError"&&n!=="NotAllowedError"&&this.failed()}).finally(()=>{t===this.generation&&(this.pending=!1)})}failed(){this.current&&(this.skip.add(this.current),this.advance())}advance(t=!1){if(!this.cue||!this.current)return;const e=this.cursor[this.cue];t&&(e.lastFinished=this.current),e.index++,e.seconds=0,this.loadTrack()}reshuffle(t){for(let e=t.length-1;e>0;e--){const n=Math.floor(this.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}loadTrack(){this.restoring=!1,this.generation++,this.pending=!1,this.audio.pause();const t=this.cue;if(!t)return;const e=[...new Set(this.tracks[t])].filter(s=>!this.skip.has(s));if(!e.length){this.current="",this.audio.getAttribute("src")&&(this.audio.removeAttribute("src"),this.audio.load());return}const n=this.cursor[t];for(;n.index<n.order.length&&this.skip.has(n.order[n.index]);)n.index++,n.seconds=0;if(n.index>=n.order.length&&(n.order=this.reshuffle(e),n.index=0,n.seconds=0),n.order[n.index]===n.lastFinished){const s=n.order.flatMap((r,a)=>a>n.index&&!this.skip.has(r)?[a]:[]);if(s.length){const r=s[Math.floor(this.random()*s.length)];[n.order[n.index],n.order[r]]=[n.order[r],n.order[n.index]]}}this.current=n.order[n.index],this.restoring=n.seconds>0,this.audio.preload=this.restoring?"metadata":"none",this.audio.loop=e.length===1,this.audio.src=this.current,this.restoring?this.audio.load():this.retry()}}const km={airdrop:[142,31,.48,.38,"triangle"],"landing-ramp":[112,42,.21,.24,"triangle"],volley:[311,99,.28,.16,"sawtooth"],glide:[92,178,.19,.19,"triangle"],ram:[156,58,.16,.25,"square"],burst:[170,55,.28,.31,"triangle"],counterjet:[320,1060,.19,.17,"triangle"],pulse:[410,89,.43,.29,"sine"],shutdown:[260,37,.29,.25,"square"],sludge:[116,37,.29,.17,"triangle"],hit:[93,46,.18,.22,"triangle"],refill:[630,880,.11,.055,"sine"],build:[198,380,.16,.18,"triangle"],claim:[144,48,.31,.24,"sawtooth"],wave:[385,550,.32,.18,"triangle"],upgrade:[490,790,.3,.16,"sine"],stamp:[64,32,.63,.38,"triangle"],defeat:[240,46,.55,.23,"triangle"]};class zm{constructor(t=Dm){if(this.tracks=t,typeof document>"u"||!(t.calm.length||t.game.length))return;const e=()=>{this.unlock(),document.removeEventListener("pointerup",e),document.removeEventListener("keydown",e)};document.addEventListener("pointerup",e,{once:!0}),document.addEventListener("keydown",e,{once:!0})}tracks;context;output;hose;hiss;thruster;lastThrust=!1;music;opus;cue="calm";battle;lastBattle=0;playingMusic=!1;lastVolume=0;lastPressure=0;heard=new Set;unlock(){this.context||this.setup(),this.context?.state==="suspended"&&this.context.resume().catch(()=>{}),this.syncMusic(),this.opus?.retry()}render(t,e,n,s,r,a=0,o=!1){this.cue=r;const c=this.context;if(!c||!this.hose||!this.output||!this.hiss)return;const l=c.currentTime;s!==this.lastVolume&&(this.lastVolume=s,this.output.gain.setTargetAtTime(s*.48,l,.025)),this.syncMusic();const h=r==="game"?Math.min(1,Math.max(0,(a-5)/22)):0;h!==this.lastBattle&&(this.lastBattle=h,this.battle?.gain.setTargetAtTime(h,l,.4));const d=e?n>.18?1:.4:0;d!==this.lastPressure&&(this.lastPressure=d,this.hose.gain.setTargetAtTime(d*.29,l,.04),this.hiss.frequency.setTargetAtTime(d===1?1700:680,l,.08));const u=o&&!document.hidden;if(u!==this.lastThrust&&(this.lastThrust=u,this.thruster?.gain.setTargetAtTime(u?.29:0,l,u?.045:.072)),s===0||!t.length)return;const f=this.heard;f.clear();for(const{kind:m,strength:x}of t)m==="splash"||m==="spray"||f.has(m)||(f.add(m),m==="flyover"?this.flyover(c,this.output,x??1.65):m==="foghorn"?this.foghorn(c,this.output):this.note(c,this.output,km[m]))}syncMusic(){if(!this.context)return;const t=!document.hidden,e=this.opus?.select(this.cue,t);this.playMusic(t&&!e)}playMusic(t){t===this.playingMusic||!this.music||!this.context||(this.playingMusic=t,this.music.gain.setTargetAtTime(Number(t),this.context.currentTime,.06))}setup(){if(typeof AudioContext>"u")return;const t=new AudioContext,e=t.createGain();if(e.gain.value=0,e.connect(t.destination),typeof Audio<"u"&&(this.tracks.calm.length||this.tracks.game.length)){const m=new Audio,x=t.createGain();x.gain.value=.72,t.createMediaElementSource(m).connect(x).connect(e),this.opus=new Um(m,this.tracks)}const n=t.createBiquadFilter();n.type="bandpass",n.Q.value=.83;const s=t.createGain();s.gain.value=0,n.connect(s).connect(e);const r=t.createBufferSource(),a=t.createBuffer(1,t.sampleRate,t.sampleRate),o=a.getChannelData(0);for(let m=0;m<o.length;m++)o[m]=Math.random()*2-1;r.buffer=a,r.loop=!0,r.connect(n);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=540,c.Q.value=.48;const l=t.createGain();l.gain.value=0,r.connect(c).connect(l).connect(e),r.start();const h=t.createGain();h.gain.value=0;const d=t.createGain();d.gain.value=0,d.connect(h),h.connect(e);const u=Im(t),f=t.currentTime+.01;for(const[m,x]of u.entries()){const g=t.createBufferSource();g.buffer=x,g.loop=!0,g.connect(m===0?h:d),g.start(f)}this.battle=d,this.music=h,document.addEventListener("visibilitychange",()=>{this.syncMusic(),document.hidden&&(this.lastThrust=!1,l.gain.setTargetAtTime(0,t.currentTime,.045))}),this.context=t,this.output=e,this.hiss=n,this.hose=s,this.thruster=l}flyover(t,e,n){const s=t.currentTime,r=s+n*.6,a=s+n,o=t.createGain();o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.15,r),o.gain.exponentialRampToValueAtTime(.001,a),o.connect(e);let c=2;for(const l of[104,139]){const h=t.createOscillator();h.type="triangle",h.frequency.setValueAtTime(l,s),h.frequency.linearRampToValueAtTime(l*1.22,r),h.frequency.exponentialRampToValueAtTime(l*.67,a),h.connect(o),h.onended=()=>{h.disconnect(),--c===0&&o.disconnect()},h.start(s),h.stop(a+.02)}}foghorn(t,e){const n=t.currentTime,s=t.createGain();s.gain.setValueAtTime(.001,n),s.gain.exponentialRampToValueAtTime(.16,n+.16),s.gain.linearRampToValueAtTime(.11,n+.82),s.gain.exponentialRampToValueAtTime(.001,n+1.18),s.connect(e);let r=2;for(const a of[81,122]){const o=t.createOscillator();o.type="triangle",o.frequency.setValueAtTime(a*.96,n),o.frequency.linearRampToValueAtTime(a,n+.2),o.connect(s),o.onended=()=>{o.disconnect(),--r===0&&s.disconnect()},o.start(n),o.stop(n+1.2)}}note(t,e,[n,s,r,a,o]){const c=t.currentTime,l=t.createOscillator();l.type=o,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(s,c+r);const h=t.createGain();h.gain.setValueAtTime(.001,c),h.gain.linearRampToValueAtTime(a,c+.013),h.gain.exponentialRampToValueAtTime(.001,c+r),l.connect(h).connect(e),l.start(c),l.stop(c+r+.02)}}const Nm="/assets/calm_plaid_safety_in_solutide-CTCqLQ43.opus",Fm="/assets/game_cynthoni_dead_doom_scrolls-Ep6f4eXm.opus",Om="/assets/game_goreshit_puffy-CMvoihnm.opus",Bm="/assets/game_goreshit_tonkatsu-Dn0nu3jY.opus",Hm="/assets/game_neko_fuckiretta-qjrLpp_V.opus",Vm="/assets/game_sewersvlt_dying_machine-zV4uneGD.opus",Gm="/assets/game_sewersvlt_enshittification-CUHP7rbP.opus",Wm="/assets/game_sewersvlt_inpeace-BxvX-T5D.opus",Nc=Object.assign({"/music/calm_plaid_safety_in_solutide.opus":Nm,"/music/game_cynthoni_dead_doom_scrolls.opus":Fm,"/music/game_goreshit_puffy.opus":Om,"/music/game_goreshit_tonkatsu.opus":Bm,"/music/game_neko_fuckiretta.opus":Hm,"/music/game_sewersvlt_dying_machine.opus":Vm,"/music/game_sewersvlt_enshittification.opus":Gm,"/music/game_sewersvlt_inpeace.opus":Wm}),hu=Object.keys(Nc).sort(),Xm={calm:hu.filter(i=>i.startsWith("/music/calm_")).map(i=>Nc[i]),game:hu.filter(i=>i.startsWith("/music/game_")).map(i=>Nc[i])};const jl="180",qm=0,uu=1,Ym=2,pf=1,Zm=2,ii=3,Ri=0,cn=1,nn=2,Ai=0,Ns=1,du=2,fu=3,pu=4,$m=5,Gi=100,jm=101,Km=102,Jm=103,Qm=104,tg=200,eg=201,ng=202,ig=203,Fc=204,Oc=205,sg=206,rg=207,ag=208,og=209,cg=210,lg=211,hg=212,ug=213,dg=214,Bc=0,Hc=1,Vc=2,Bs=3,Gc=4,Wc=5,Xc=6,qc=7,Kl=0,fg=1,pg=2,Ci=0,mg=1,gg=2,xg=3,vg=4,_g=5,Mg=6,yg=7,mf=300,Hs=301,Vs=302,Yc=303,Zc=304,_o=306,$c=1e3,qi=1001,jc=1002,ln=1003,bg=1004,da=1005,An=1006,Ro=1007,Yi=1008,Zn=1009,gf=1010,xf=1011,Hr=1012,Jl=1013,$i=1014,Xn=1015,ea=1016,Ql=1017,th=1018,Vr=1020,vf=35902,_f=35899,Mf=1021,yf=1022,Un=1023,Gr=1026,Wr=1027,na=1028,eh=1029,bf=1030,nh=1031,ih=1033,Ja=33776,Qa=33777,to=33778,eo=33779,Kc=35840,Jc=35841,Qc=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37808,rl=37809,al=37810,ol=37811,cl=37812,ll=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,xl=37821,vl=36492,_l=36494,Ml=36495,yl=36283,bl=36284,Sl=36285,wl=36286,Sg=3200,wg=3201,sh=0,Eg=1,bi="",tn="srgb",Gs="srgb-linear",oo="linear",fe="srgb",ns=7680,mu=519,Tg=512,Ag=513,Cg=514,Sf=515,Rg=516,Pg=517,Lg=518,Ig=519,El=35044,ke=35048,gu="300 es",qn=2e3,co=2001;class Ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let xu=1234567;const Lr=Math.PI/180,Xr=180/Math.PI;function Yn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function rh(i,t){return(i%t+t)%t}function Dg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ug(i,t,e){return i!==t?(e-i)/(t-i):0}function Ir(i,t,e){return(1-e)*i+e*t}function kg(i,t,e,n){return Ir(i,t,1-Math.exp(-e*n))}function zg(i,t=1){return t-Math.abs(rh(i,t*2)-t)}function Ng(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Og(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bg(i,t){return i+Math.random()*(t-i)}function Hg(i){return i*(.5-Math.random())}function Vg(i){i!==void 0&&(xu=i);let t=xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gg(i){return i*Lr}function Wg(i){return i*Xr}function Xg(i){return(i&i-1)===0&&i!==0}function qg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zg(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const gn={DEG2RAD:Lr,RAD2DEG:Xr,generateUUID:Yn,clamp:te,euclideanModulo:rh,mapLinear:Dg,inverseLerp:Ug,lerp:Ir,damp:kg,pingpong:zg,smoothstep:Ng,smootherstep:Fg,randInt:Og,randFloat:Bg,randFloatSpread:Hg,seededRandom:Vg,degToRad:Gg,radToDeg:Wg,isPowerOfTwo:Xg,ceilPowerOfTwo:qg,floorPowerOfTwo:Yg,setQuaternionFromProperEuler:Zg,normalize:ue,denormalize:Dn};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==m){let g=1-o;const p=c*u+l*f+h*m+d*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const w=Math.sqrt(v),T=Math.atan2(w,p*M);g=Math.sin(g*T)/w,o=Math.sin(o*T)/w}const _=o*M;if(c=c*g+u*_,l=l*g+f*_,h=h*g+m*_,d=d*g+x*_,g===1-o){const w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-o*f,t[e+2]=l*m+h*f+o*u-c*d,t[e+3]=h*m-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new D,vu=new Zs;class Zt{constructor(t,e,n,s,r,a,o,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],v=s[4],_=s[7],w=s[2],T=s[5],C=s[8];return r[0]=a*x+o*M+c*w,r[3]=a*g+o*v+c*T,r[6]=a*p+o*_+c*C,r[1]=l*x+h*M+d*w,r[4]=l*g+h*v+d*T,r[7]=l*p+h*_+d*C,r[2]=u*x+f*M+m*w,r[5]=u*g+f*v+m*T,r[8]=u*p+f*_+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lo=new Zt;function wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $g(){const i=lo("canvas");return i.style.display="block",i}const _u={};function qr(i){i in _u||(_u[i]=!0,console.warn(i))}function jg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Mu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kg(){const i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:oo,toXYZ:Mu,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Mu,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const le=Kg();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let is;class Jg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{is===void 0&&(is=lo("canvas")),is.width=t.width,is.height=t.height;const s=is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hi(e[n]/255)*255):e[n]=hi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qg=0;class ah{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Io(s[a].image)):r.push(Io(s[a]))}else r=Io(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let t1=0;const Do=new D;class $e extends Ys{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=qi,s=qi,r=An,a=Yi,o=Un,c=Zn,l=$e.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Yn(),this.name="",this.source=new ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $c:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case jc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $c:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case jc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=mf;$e.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(f+1)/2,w=(p+1)/2,T=(h+u)/4,C=(d+x)/4,I=(m+g)/4;return v>_&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=C/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=C/r,s=I/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class e1 extends Ys{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new $e(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ah(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends e1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ef extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class n1 extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ts{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),pa.subVectors(this.max,sr),ss.subVectors(t.a,sr),rs.subVectors(t.b,sr),as.subVectors(t.c,sr),di.subVectors(rs,ss),fi.subVectors(as,rs),Di.subVectors(ss,as);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Di.z,Di.y,di.z,0,-di.x,fi.z,0,-fi.x,Di.z,0,-Di.x,-di.y,di.x,0,-fi.y,fi.x,0,-Di.y,Di.x,0];return!Uo(e,ss,rs,as,pa)||(e=[1,0,0,0,1,0,0,0,1],!Uo(e,ss,rs,as,pa))?!1:(ma.crossVectors(di,fi),e=[ma.x,ma.y,ma.z],Uo(e,ss,rs,as,pa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Kn=[new D,new D,new D,new D,new D,new D,new D,new D],Rn=new D,fa=new ts,ss=new D,rs=new D,as=new D,di=new D,fi=new D,Di=new D,sr=new D,pa=new D,ma=new D,Ui=new D;function Uo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);const o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=t.dot(Ui),l=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const i1=new ts,rr=new D,ko=new D;class $s{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):i1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);const e=rr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(ko)),this.expandByPoint(rr.copy(t.center).sub(ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Jn=new D,zo=new D,ga=new D,pi=new D,No=new D,xa=new D,Fo=new D;class oh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zo.copy(t).add(e).multiplyScalar(.5),ga.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(zo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ga),o=pi.dot(this.direction),c=-pi.dot(ga),l=pi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){const x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zo).addScaledVector(ga,u),f}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){No.subVectors(e,t),xa.subVectors(n,t),Fo.crossVectors(No,xa);let a=this.direction.dot(Fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;pi.subVectors(this.origin,t);const c=o*this.direction.dot(xa.crossVectors(pi,xa));if(c<0)return null;const l=o*this.direction.dot(No.cross(pi));if(l<0||c+l>a)return null;const h=-o*pi.dot(Fo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,m,x,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,m,x,g)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),a=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=a*h,f=a*d,m=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u+x*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,m=l*h,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const u=a*h,f=a*d,m=o*h,x=o*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const u=a*c,f=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-x*d}else if(t.order==="XZY"){const u=a*c,f=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s1,t,r1)}lookAt(t,e,n){const s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),mi.crossVectors(n,dn),mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),mi.crossVectors(n,dn)),mi.normalize(),va.crossVectors(dn,mi),s[0]=mi.x,s[4]=va.x,s[8]=dn.x,s[1]=mi.y,s[5]=va.y,s[9]=dn.y,s[2]=mi.z,s[6]=va.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],v=n[7],_=n[11],w=n[15],T=s[0],C=s[4],I=s[8],S=s[12],b=s[1],P=s[5],z=s[9],B=s[13],q=s[2],H=s[6],W=s[10],K=s[14],O=s[3],nt=s[7],ht=s[11],xt=s[15];return r[0]=a*T+o*b+c*q+l*O,r[4]=a*C+o*P+c*H+l*nt,r[8]=a*I+o*z+c*W+l*ht,r[12]=a*S+o*B+c*K+l*xt,r[1]=h*T+d*b+u*q+f*O,r[5]=h*C+d*P+u*H+f*nt,r[9]=h*I+d*z+u*W+f*ht,r[13]=h*S+d*B+u*K+f*xt,r[2]=m*T+x*b+g*q+p*O,r[6]=m*C+x*P+g*H+p*nt,r[10]=m*I+x*z+g*W+p*ht,r[14]=m*S+x*B+g*K+p*xt,r[3]=M*T+v*b+_*q+w*O,r[7]=M*C+v*P+_*H+w*nt,r[11]=M*I+v*z+_*W+w*ht,r[15]=M*S+v*B+_*K+w*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*f-n*c*f)+x*(+e*c*f-e*l*u+r*a*u-s*a*f+s*l*h-r*c*h)+g*(+e*l*d-e*o*f-r*a*d+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*u+s*a*d-n*a*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=d*g*l-x*u*l+x*c*f-o*g*f-d*c*p+o*u*p,v=m*u*l-h*g*l-m*c*f+a*g*f+h*c*p-a*u*p,_=h*x*l-m*d*l+m*o*f-a*x*f-h*o*p+a*d*p,w=m*d*c-h*x*c-m*o*u+a*x*u+h*o*g-a*d*g,T=e*M+n*v+s*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=M*C,t[1]=(x*u*r-d*g*r-x*s*f+n*g*f+d*s*p-n*u*p)*C,t[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*p+n*c*p)*C,t[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*f-n*c*f)*C,t[4]=v*C,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*C,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*C,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*f+e*c*f)*C,t[8]=_*C,t[9]=(m*d*r-h*x*r-m*n*f+e*x*f+h*n*p-e*d*p)*C,t[10]=(a*x*r-m*o*r+m*n*l-e*x*l-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*f-e*o*f)*C,t[12]=w*C,t[13]=(h*x*s-m*d*s+m*n*u-e*x*u-h*n*g+e*d*g)*C,t[14]=(m*o*s-a*x*s-m*n*c+e*x*c+a*n*g-e*o*g)*C,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*u+e*o*u)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,m=r*d,x=a*h,g=a*d,p=o*d,M=c*l,v=c*h,_=c*d,w=n.x,T=n.y,C=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+_)*w,s[2]=(m-v)*w,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(u+p))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+v)*C,s[9]=(g-M)*C,s[10]=(1-(u+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=os.set(s[0],s[1],s[2]).length();const a=os.set(s[4],s[5],s[6]).length(),o=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const l=1/r,h=1/a,d=1/o;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=qn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===qn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===co)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===qn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===co)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new D,Pn=new ge,s1=new D(0,0,0),r1=new D(1,1,1),mi=new D,va=new D,dn=new D,bu=new ge,Su=new Zs;class kn{constructor(t=0,e=0,n=0,s=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let a1=0;const wu=new D,cs=new Zs,Qn=new ge,_a=new D,ar=new D,o1=new D,c1=new Zs,Eu=new D(1,0,0),Tu=new D(0,1,0),Au=new D(0,0,1),Cu={type:"added"},l1={type:"removed"},ls={type:"childadded",child:null},Oo={type:"childremoved",child:null};class se extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=se.DEFAULT_UP.clone();const t=new D,e=new kn,n=new Zs,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Eu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(ar,_a,this.up):Qn.lookAt(_a,ar,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Qn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),ls.child=t,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(l1),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),ls.child=t,this.dispatchEvent(ls),ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,o1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,c1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}se.DEFAULT_UP=new D(0,1,0);se.DEFAULT_MATRIX_AUTO_UPDATE=!0;se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ln=new D,ti=new D,Bo=new D,ei=new D,hs=new D,us=new D,Ru=new D,Ho=new D,Vo=new D,Go=new D,Wo=new Le,Xo=new Le,qo=new Le;class Tn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ti.subVectors(n,e),Bo.subVectors(t,e);const a=Ln.dot(Ln),o=Ln.dot(ti),c=Ln.dot(Bo),l=ti.dot(ti),h=ti.dot(Bo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ei.x),c.addScaledVector(a,ei.y),c.addScaledVector(o,ei.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Wo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Wo.fromBufferAttribute(t,e),Xo.fromBufferAttribute(t,n),qo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Wo,r.x),a.addScaledVector(Xo,r.y),a.addScaledVector(qo,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ti.subVectors(t,e),Ln.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Ln.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;hs.subVectors(s,n),us.subVectors(r,n),Ho.subVectors(t,n);const c=hs.dot(Ho),l=us.dot(Ho);if(c<=0&&l<=0)return e.copy(n);Vo.subVectors(t,s);const h=hs.dot(Vo),d=us.dot(Vo);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(hs,a);Go.subVectors(t,r);const f=hs.dot(Go),m=us.dot(Go);if(m>=0&&f<=m)return e.copy(r);const x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(us,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Ru.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Ru,o);const p=1/(g+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(hs,a).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function Yo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=rh(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yo(a,r,t+1/3),this.g=Yo(a,r,t),this.b=Yo(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=Tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hi(t.r),this.g=hi(t.g),this.b=hi(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return le.workingToColorSpace(Xe.copy(this),t),Math.round(te(Xe.r*255,0,255))*65536+Math.round(te(Xe.g*255,0,255))*256+Math.round(te(Xe.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=tn){le.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Ma);const n=Ir(gi.h,Ma.h,e),s=Ir(gi.s,Ma.s,e),r=Ir(gi.l,Ma.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Dt;Dt.NAMES=Tf;let h1=0;class Pi extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=Ns,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Oc,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ze extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new D,ya=new lt;let u1=0;class _n{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=El,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==El&&(t.usage=this.usage),t}}class Af extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cf extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ie extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}let d1=0;const wn=new ge,Zo=new se,ds=new D,fn=new ts,or=new ts,Oe=new D;class Re extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wf(t)?Cf:Af)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return Zo.lookAt(t),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Oe.addVectors(fn.min,or.min),fn.expandByPoint(Oe),Oe.addVectors(fn.max,or.max),fn.expandByPoint(Oe)):(fn.expandByPoint(or.min),fn.expandByPoint(or.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Oe.fromBufferAttribute(o,l),c&&(ds.fromBufferAttribute(t,l),Oe.add(ds)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new D,c[I]=new D;const l=new D,h=new D,d=new D,u=new lt,f=new lt,m=new lt,x=new D,g=new D;function p(I,S,b){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),o[I].add(x),o[S].add(x),o[b].add(x),c[I].add(g),c[S].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,S=M.length;I<S;++I){const b=M[I],P=b.start,z=b.count;for(let B=P,q=P+z;B<q;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new D,_=new D,w=new D,T=new D;function C(I){w.fromBufferAttribute(s,I),T.copy(w);const S=o[I];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(T,S);const P=_.dot(c[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,P)}for(let I=0,S=M.length;I<S;++I){const b=M[I],P=b.start,z=b.count;for(let B=P,q=P+z;B<q;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){const m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new _n(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pu=new ge,ki=new oh,ba=new $s,Lu=new D,Sa=new D,wa=new D,Ea=new D,$o=new D,Ta=new D,Iu=new D,Aa=new D;class pe extends se{constructor(t=new Re,e=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&($o.fromBufferAttribute(d,t),a?Ta.addScaledVector($o,h):Ta.addScaledVector($o.sub(e),h))}e.add(Ta)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(ba.containsPoint(ki.origin)===!1&&(ki.intersectSphere(ba,Lu)===null||ki.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Pu.copy(r).invert(),ki.copy(t.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,w=v;_<w;_+=3){const T=o.getX(_),C=o.getX(_+1),I=o.getX(_+2);s=Ca(this,p,t,n,l,h,d,T,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const M=o.getX(g),v=o.getX(g+1),_=o.getX(g+2);s=Ca(this,a,t,n,l,h,d,M,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){const g=u[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=M,w=v;_<w;_+=3){const T=_,C=_+1,I=_+2;s=Ca(this,p,t,n,l,h,d,T,C,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const M=g,v=g+1,_=g+2;s=Ca(this,a,t,n,l,h,d,M,v,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function f1(i,t,e,n,s,r,a,o){let c;if(t.side===cn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ri,o),c===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Aa);return l<e.near||l>e.far?null:{distance:l,point:Aa.clone(),object:i}}function Ca(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Sa),i.getVertexPosition(c,wa),i.getVertexPosition(l,Ea);const h=f1(i,t,e,n,Sa,wa,Ea,Iu);if(h){const d=new D;Tn.getBarycoord(Iu,Sa,wa,Ea,d),s&&(h.uv=Tn.getInterpolatedAttribute(s,o,c,l,d,new lt)),r&&(h.uv1=Tn.getInterpolatedAttribute(r,o,c,l,d,new lt)),a&&(h.normal=Tn.getInterpolatedAttribute(a,o,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new D,materialIndex:0};Tn.getNormal(Sa,wa,Ea,u.normal),h.face=u,h.barycoord=d}return h}class ui extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(d,2));function m(x,g,p,M,v,_,w,T,C,I,S){const b=_/C,P=w/I,z=_/2,B=w/2,q=T/2,H=C+1,W=I+1;let K=0,O=0;const nt=new D;for(let ht=0;ht<W;ht++){const xt=ht*P-B;for(let Ft=0;Ft<H;Ft++){const Ut=Ft*b-z;nt[x]=Ut*M,nt[g]=xt*v,nt[p]=q,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[g]=0,nt[p]=T>0?1:-1,h.push(nt.x,nt.y,nt.z),d.push(Ft/C),d.push(1-ht/I),K+=1}}for(let ht=0;ht<I;ht++)for(let xt=0;xt<C;xt++){const Ft=u+xt+H*ht,Ut=u+xt+H*(ht+1),Kt=u+(xt+1)+H*(ht+1),qt=u+(xt+1)+H*ht;c.push(Ft,Ut,qt),c.push(Ut,Kt,qt),O+=6}o.addGroup(f,O,S),f+=O,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ws(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){const t={};for(let e=0;e<i.length;e++){const n=Ws(i[e]);for(const s in n)t[s]=n[s]}return t}function p1(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const m1={clone:Ws,merge:Je};var g1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=p1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Pf extends se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new D,Du=new lt,Uu=new lt;class In extends Pf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Uu),e.subVectors(Uu,Du)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fs=-90,ps=1;class v1 extends se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(fs,ps,t,e);s.layers=this.layers,this.add(s);const r=new In(fs,ps,t,e);r.layers=this.layers,this.add(r);const a=new In(fs,ps,t,e);a.layers=this.layers,this.add(a);const o=new In(fs,ps,t,e);o.layers=this.layers,this.add(o);const c=new In(fs,ps,t,e);c.layers=this.layers,this.add(c);const l=new In(fs,ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Lf extends $e{constructor(t=[],e=Hs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _1 extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ai});r.uniforms.tEquirect.value=e;const a=new pe(s,r),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=An),new v1(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Ce extends se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const M1={type:"move"};class jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M1)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class lh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new lh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class y1 extends se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class b1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=El,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ke=new D;class ho{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ho(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class If extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ms;const cr=new D,gs=new D,xs=new D,vs=new lt,lr=new lt,Df=new ge,Ra=new D,hr=new D,Pa=new D,ku=new lt,Ko=new lt,zu=new lt;class S1 extends se{constructor(t=new If){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new b1(e,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new ho(n,3,0,!1)),ms.setAttribute("uv",new ho(n,2,3,!1))}this.geometry=ms,this.material=t,this.center=new lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),Df.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-xs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;La(Ra.set(-.5,-.5,0),xs,a,gs,s,r),La(hr.set(.5,-.5,0),xs,a,gs,s,r),La(Pa.set(.5,.5,0),xs,a,gs,s,r),ku.set(0,0),Ko.set(1,0),zu.set(1,1);let o=t.ray.intersectTriangle(Ra,hr,Pa,!1,cr);if(o===null&&(La(hr.set(-.5,.5,0),xs,a,gs,s,r),Ko.set(0,1),o=t.ray.intersectTriangle(Ra,Pa,hr,!1,cr),o===null))return;const c=t.ray.origin.distanceTo(cr);c<t.near||c>t.far||e.push({distance:c,point:cr.clone(),uv:Tn.getInterpolation(cr,Ra,hr,Pa,ku,Ko,zu,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function La(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lr.x=r*vs.x-s*vs.y,lr.y=s*vs.x+r*vs.y):lr.copy(vs),i.copy(t),i.x+=lr.x,i.y+=lr.y,i.applyMatrix4(Df)}class hh extends $e{constructor(t=null,e=1,n=1,s,r,a,o,c,l=ln,h=ln,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki extends _n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _s=new ge,Nu=new ge,Ia=[],Fu=new ts,w1=new ge,ur=new pe,dr=new $s;class rn extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,w1)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Fu.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Fu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),dr.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),t.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Nu.multiplyMatrices(n,_s),ur.matrixWorld=Nu,ur.raycast(t,Ia);for(let a=0,o=Ia.length;a<o;a++){const c=Ia[a];c.instanceId=r,c.object=this,e.push(c)}Ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(s*this.count),s,this.count,na,Xn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Jo=new D,E1=new D,T1=new Zt;class Mi{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Jo.subVectors(n,e).cross(E1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Jo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||T1.getNormalMatrix(t),s=this.coplanarPoint(Jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new $s,A1=new lt(.5,.5),Da=new D;class uh{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,p-m,w-M).normalize(),s[1].setComponents(l+a,f+h,p+m,w+M).normalize(),s[2].setComponents(l+o,f+d,p+x,w+v).normalize(),s[3].setComponents(l-o,f-d,p-x,w-v).normalize(),n)s[4].setComponents(c,u,g,_).normalize(),s[5].setComponents(l-c,f-u,p-g,w-_).normalize();else if(s[4].setComponents(l-c,f-u,p-g,w-_).normalize(),e===qn)s[5].setComponents(l+c,f+u,p+g,w+_).normalize();else if(e===co)s[5].setComponents(c,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);const e=A1.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Uf extends Pi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const uo=new D,fo=new D,Ou=new ge,fr=new oh,Ua=new $s,Qo=new D,Bu=new D;class C1 extends se{constructor(t=new Re,e=new Uf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)uo.fromBufferAttribute(e,s-1),fo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=uo.distanceTo(fo);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;Ou.copy(s).invert(),fr.copy(t.ray).applyMatrix4(Ou);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){const p=h.getX(x),M=h.getX(x+1),v=ka(this,t,fr,c,p,M,x);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=ka(this,t,fr,c,x,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){const p=ka(this,t,fr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=ka(this,t,fr,c,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ka(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(uo.fromBufferAttribute(o,s),fo.fromBufferAttribute(o,r),e.distanceSqToSegment(uo,fo,Qo,Bu)>n)return;Qo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Qo);if(!(l<t.near||l>t.far))return{distance:l,point:Bu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Hu=new D,Vu=new D;class R1 extends C1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Hu.fromBufferAttribute(e,s),Vu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hu.distanceTo(Vu);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dh extends $e{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kf extends $e{constructor(t,e,n=$i,s,r,a,o=ln,c=ln,l,h=Gr,d=1){if(h!==Gr&&h!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ah(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class zf extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Yr extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let m=0;const x=[],g=n/2;let p=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(f,2));function M(){const _=new D,w=new D;let T=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const S=[],b=I/r,P=b*(e-t)+t;for(let z=0;z<=s;z++){const B=z/s,q=B*c+o,H=Math.sin(q),W=Math.cos(q);w.x=P*H,w.y=-b*n+g,w.z=P*W,d.push(w.x,w.y,w.z),_.set(H,C,W).normalize(),u.push(_.x,_.y,_.z),f.push(B,1-b),S.push(m++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){const b=x[S][I],P=x[S+1][I],z=x[S+1][I+1],B=x[S][I+1];(t>0||S!==0)&&(h.push(b,P,B),T+=3),(e>0||S!==r-1)&&(h.push(P,z,B),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){const w=m,T=new lt,C=new D;let I=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*b,0),u.push(0,b,0),f.push(.5,.5),m++;const P=m;for(let z=0;z<=s;z++){const q=z/s*c+o,H=Math.cos(q),W=Math.sin(q);C.x=S*W,C.y=g*b,C.z=S*H,d.push(C.x,C.y,C.z),u.push(0,b,0),T.x=H*.5+.5,T.y=W*.5*b+.5,f.push(T.x,T.y),m++}for(let z=0;z<s;z++){const B=w+z,q=P+z;_===!0?h.push(q,q+1,B):h.push(q+1,q,B),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mo extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const v=new D,_=new D,w=new D;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],_),f(e[T+2],w),c(v,_,w,M)}function c(M,v,_,w){const T=w+1,C=[];for(let I=0;I<=T;I++){C[I]=[];const S=M.clone().lerp(_,I/T),b=v.clone().lerp(_,I/T),P=T-I;for(let z=0;z<=P;z++)z===0&&I===T?C[I][z]=S:C[I][z]=S.clone().lerp(b,z/P)}for(let I=0;I<T;I++)for(let S=0;S<2*(T-I)-1;S++){const b=Math.floor(S/2);S%2===0?(u(C[I][b+1]),u(C[I+1][b]),u(C[I][b])):(u(C[I][b+1]),u(C[I+1][b+1]),u(C[I+1][b]))}}function l(M){const v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new D;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=g(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(_,1-w)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){const v=a[M+0],_=a[M+2],w=a[M+4],T=Math.max(v,_,w),C=Math.min(v,_,w);T>.9&&C<.1&&(v<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function m(){const M=new D,v=new D,_=new D,w=new D,T=new lt,C=new lt,I=new lt;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(a[b+0],a[b+1]),C.set(a[b+2],a[b+3]),I.set(a[b+4],a[b+5]),w.copy(M).add(v).add(_).divideScalar(3);const P=g(w);x(T,b+0,M,P),x(C,b+2,v,P),x(I,b+4,_,P)}}function x(M,v,_,w){w<0&&M.x===1&&(a[v]=M.x-1),_.x===0&&_.z===0&&(a[v]=w/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.vertices,t.indices,t.radius,t.details)}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new lt:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],a=[],o=new D,c=new ge;for(let f=0;f<=t;f++){const m=f/t;s[f]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fh extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class P1 extends fh{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ph(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const za=new D,tc=new ph,ec=new ph,nc=new ph;class L1 extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(za.subVectors(s[0],s[1]).add(s[0]),l=za);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(za.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=za),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),tc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,g),ec.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,g),nc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),ec.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),nc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(tc.calc(c),ec.calc(c),nc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gu(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function I1(i,t){const e=1-i;return e*e*t}function D1(i,t){return 2*(1-i)*i*t}function U1(i,t){return i*i*t}function Dr(i,t,e,n){return I1(i,t)+D1(i,e)+U1(i,n)}function k1(i,t){const e=1-i;return e*e*e*t}function z1(i,t){const e=1-i;return 3*e*e*i*t}function N1(i,t){return 3*(1-i)*i*i*t}function F1(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return k1(i,t)+z1(i,e)+N1(i,n)+F1(i,s)}class Nf extends $n{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class O1 extends $n{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y),Ur(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ff extends $n{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class B1 extends $n{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Of extends $n{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class H1 extends $n{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bf extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Gu(o,c.x,l.x,h.x,d.x),Gu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var Tl=Object.freeze({__proto__:null,ArcCurve:P1,CatmullRomCurve3:L1,CubicBezierCurve:Nf,CubicBezierCurve3:O1,EllipseCurve:fh,LineCurve:Ff,LineCurve3:B1,QuadraticBezierCurve:Of,QuadraticBezierCurve3:H1,SplineCurve:Bf});class V1 extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Tl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Tl[s.type]().fromJSON(s))}return this}}class Wu extends V1{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ff(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Of(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Nf(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Bf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new fh(t,e,n,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Hf extends Wu{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Wu().fromJSON(s))}return this}}function G1(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Vf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Z1(i,t,r,e)),i.length>80*e){o=1/0,c=1/0;let h=-1/0,d=-1/0;for(let u=e;u<s;u+=e){const f=i[u],m=i[u+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>d&&(d=m)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Zr(r,a,e,o,c,l,0),a}function Vf(i,t,e,n,s){let r;if(s===rx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Xu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Xu(a/n|0,i[a],i[a+1],r);return r&&Xs(r,r.next)&&(jr(r),r=r.next),r}function Ji(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xs(e,e.next)||Ae(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Q1(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?X1(i,n,s,r):W1(i)){t.push(c.i,i.i,l.i),jr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=q1(Ji(i),t),Zr(i,t,e,n,s,r,2)):a===2&&Y1(i,t,e,n,s,r):Zr(Ji(i),t,e,n,s,r,1);break}}}function W1(i){const t=i.prev,e=i,n=i.next;if(Ae(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l);let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&wr(s,o,r,c,a,l,m.x,m.y)&&Ae(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function X1(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ae(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),m=Math.min(h,d,u),x=Math.max(o,c,l),g=Math.max(h,d,u),p=Al(f,m,t,e,n),M=Al(x,g,t,e,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&wr(o,h,c,d,l,u,v.x,v.y)&&Ae(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&wr(o,h,c,d,l,u,_.x,_.y)&&Ae(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&wr(o,h,c,d,l,u,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&wr(o,h,c,d,l,u,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function q1(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Xs(n,s)&&Wf(n,e,e.next,s)&&$r(n,s)&&$r(s,n)&&(t.push(n.i,e.i,s.i),jr(e),jr(e.next),e=i=s),e=e.next}while(e!==i);return Ji(e)}function Y1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nx(a,o)){let c=Xf(a,o);a=Ji(a,a.next),c=Ji(c,c.next),Zr(a,t,e,n,s,r,0),Zr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Z1(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Vf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ex(l))}s.sort($1);for(let r=0;r<s.length;r++)e=j1(s[r],e);return e}function $1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function j1(i,t){const e=K1(i,t);if(!e)return t;const n=Xf(e,i);return Ji(n,n.next),Ji(e,e.next)}function K1(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Xs(i,e))return e;do{if(Xs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Gf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);$r(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&J1(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function J1(i,t){return Ae(i.prev,i,t.prev)<0&&Ae(t.next,i,i.next)<0}function Q1(i,t,e,n){let s=i;do s.z===0&&(s.z=Al(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tx(s)}function tx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Al(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ex(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function wr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Gf(i,t,e,n,s,r,a,o)}function nx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ix(i,t)&&($r(i,t)&&$r(t,i)&&sx(i,t)&&(Ae(i.prev,i,t.prev)||Ae(i,t.prev,t))||Xs(i,t)&&Ae(i.prev,i,i.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xs(i,t){return i.x===t.x&&i.y===t.y}function Wf(i,t,e,n){const s=Fa(Ae(i,t,e)),r=Fa(Ae(i,t,n)),a=Fa(Ae(e,n,i)),o=Fa(Ae(e,n,t));return!!(s!==r&&a!==o||s===0&&Na(i,e,t)||r===0&&Na(i,n,t)||a===0&&Na(e,i,n)||o===0&&Na(e,t,n))}function Na(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Fa(i){return i>0?1:i<0?-1:0}function ix(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $r(i,t){return Ae(i.prev,i,i.next)<0?Ae(i,t,i.next)>=0&&Ae(i,i.prev,t)>=0:Ae(i,t,i.prev)<0||Ae(i,i.next,t)<0}function sx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Xf(i,t){const e=Cl(i.i,i.x,i.y),n=Cl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xu(i,t,e,n){const s=Cl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ax{static triangulate(t,e,n=2){return G1(t,e,n)}}class Ps{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ps.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];qu(t),Yu(n,t);let a=t.length;e.forEach(qu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Yu(n,e[c]);const o=ax.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function qu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class mh extends Re{constructor(t=new Hf([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new ie(s,3)),this.setAttribute("uv",new ie(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:ox;let v,_=!1,w,T,C,I;p&&(v=p.getSpacedPoints(h),_=!0,u=!1,w=p.computeFrenetFrames(h,!1),T=new D,C=new D,I=new D),u||(g=0,f=0,m=0,x=0);const S=o.extractPoints(l);let b=S.shape;const P=S.holes;if(!Ps.isClockWise(b)){b=b.reverse();for(let et=0,J=P.length;et<J;et++){const $=P[et];Ps.isClockWise($)&&(P[et]=$.reverse())}}function B(et){const $=10000000000000001e-36;let Z=et[0];for(let ut=1;ut<=et.length;ut++){const st=ut%et.length,dt=et[st],Wt=dt.x-Z.x,Ht=dt.y-Z.y,R=Wt*Wt+Ht*Ht,y=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(Z.x),Math.abs(Z.y)),A=$*y*y;if(R<=A){et.splice(st,1),ut--;continue}Z=dt}}B(b),P.forEach(B);const q=P.length,H=b;for(let et=0;et<q;et++){const J=P[et];b=b.concat(J)}function W(et,J,$){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(J,$)}const K=b.length;function O(et,J,$){let Z,ut,st;const dt=et.x-J.x,Wt=et.y-J.y,Ht=$.x-et.x,R=$.y-et.y,y=dt*dt+Wt*Wt,A=dt*R-Wt*Ht;if(Math.abs(A)>Number.EPSILON){const N=Math.sqrt(y),j=Math.sqrt(Ht*Ht+R*R),X=J.x-Wt/N,wt=J.y+dt/N,ot=$.x-R/j,yt=$.y+Ht/j,Et=((ot-X)*R-(yt-wt)*Ht)/(dt*R-Wt*Ht);Z=X+dt*Et-et.x,ut=wt+Wt*Et-et.y;const it=Z*Z+ut*ut;if(it<=2)return new lt(Z,ut);st=Math.sqrt(it/2)}else{let N=!1;dt>Number.EPSILON?Ht>Number.EPSILON&&(N=!0):dt<-Number.EPSILON?Ht<-Number.EPSILON&&(N=!0):Math.sign(Wt)===Math.sign(R)&&(N=!0),N?(Z=-Wt,ut=dt,st=Math.sqrt(y)):(Z=dt,ut=Wt,st=Math.sqrt(y/2))}return new lt(Z/st,ut/st)}const nt=[];for(let et=0,J=H.length,$=J-1,Z=et+1;et<J;et++,$++,Z++)$===J&&($=0),Z===J&&(Z=0),nt[et]=O(H[et],H[$],H[Z]);const ht=[];let xt,Ft=nt.concat();for(let et=0,J=q;et<J;et++){const $=P[et];xt=[];for(let Z=0,ut=$.length,st=ut-1,dt=Z+1;Z<ut;Z++,st++,dt++)st===ut&&(st=0),dt===ut&&(dt=0),xt[Z]=O($[Z],$[st],$[dt]);ht.push(xt),Ft=Ft.concat(xt)}let Ut;if(g===0)Ut=Ps.triangulateShape(H,P);else{const et=[],J=[];for(let $=0;$<g;$++){const Z=$/g,ut=f*Math.cos(Z*Math.PI/2),st=m*Math.sin(Z*Math.PI/2)+x;for(let dt=0,Wt=H.length;dt<Wt;dt++){const Ht=W(H[dt],nt[dt],st);Lt(Ht.x,Ht.y,-ut),Z===0&&et.push(Ht)}for(let dt=0,Wt=q;dt<Wt;dt++){const Ht=P[dt];xt=ht[dt];const R=[];for(let y=0,A=Ht.length;y<A;y++){const N=W(Ht[y],xt[y],st);Lt(N.x,N.y,-ut),Z===0&&R.push(N)}Z===0&&J.push(R)}}Ut=Ps.triangulateShape(et,J)}const Kt=Ut.length,qt=m+x;for(let et=0;et<K;et++){const J=u?W(b[et],Ft[et],qt):b[et];_?(C.copy(w.normals[0]).multiplyScalar(J.x),T.copy(w.binormals[0]).multiplyScalar(J.y),I.copy(v[0]).add(C).add(T),Lt(I.x,I.y,I.z)):Lt(J.x,J.y,0)}for(let et=1;et<=h;et++)for(let J=0;J<K;J++){const $=u?W(b[J],Ft[J],qt):b[J];_?(C.copy(w.normals[et]).multiplyScalar($.x),T.copy(w.binormals[et]).multiplyScalar($.y),I.copy(v[et]).add(C).add(T),Lt(I.x,I.y,I.z)):Lt($.x,$.y,d/h*et)}for(let et=g-1;et>=0;et--){const J=et/g,$=f*Math.cos(J*Math.PI/2),Z=m*Math.sin(J*Math.PI/2)+x;for(let ut=0,st=H.length;ut<st;ut++){const dt=W(H[ut],nt[ut],Z);Lt(dt.x,dt.y,d+$)}for(let ut=0,st=P.length;ut<st;ut++){const dt=P[ut];xt=ht[ut];for(let Wt=0,Ht=dt.length;Wt<Ht;Wt++){const R=W(dt[Wt],xt[Wt],Z);_?Lt(R.x,R.y+v[h-1].y,v[h-1].x+$):Lt(R.x,R.y,d+$)}}}Y(),tt();function Y(){const et=s.length/3;if(u){let J=0,$=K*J;for(let Z=0;Z<Kt;Z++){const ut=Ut[Z];St(ut[2]+$,ut[1]+$,ut[0]+$)}J=h+g*2,$=K*J;for(let Z=0;Z<Kt;Z++){const ut=Ut[Z];St(ut[0]+$,ut[1]+$,ut[2]+$)}}else{for(let J=0;J<Kt;J++){const $=Ut[J];St($[2],$[1],$[0])}for(let J=0;J<Kt;J++){const $=Ut[J];St($[0]+K*h,$[1]+K*h,$[2]+K*h)}}n.addGroup(et,s.length/3-et,0)}function tt(){const et=s.length/3;let J=0;_t(H,J),J+=H.length;for(let $=0,Z=P.length;$<Z;$++){const ut=P[$];_t(ut,J),J+=ut.length}n.addGroup(et,s.length/3-et,1)}function _t(et,J){let $=et.length;for(;--$>=0;){const Z=$;let ut=$-1;ut<0&&(ut=et.length-1);for(let st=0,dt=h+g*2;st<dt;st++){const Wt=K*st,Ht=K*(st+1),R=J+Z+Wt,y=J+ut+Wt,A=J+ut+Ht,N=J+Z+Ht;Gt(R,y,A,N)}}}function Lt(et,J,$){c.push(et),c.push(J),c.push($)}function St(et,J,$){Jt(et),Jt(J),Jt($);const Z=s.length/3,ut=M.generateTopUV(n,s,Z-3,Z-2,Z-1);L(ut[0]),L(ut[1]),L(ut[2])}function Gt(et,J,$,Z){Jt(et),Jt(J),Jt(Z),Jt(J),Jt($),Jt(Z);const ut=s.length/3,st=M.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);L(st[0]),L(st[1]),L(st[3]),L(st[1]),L(st[2]),L(st[3])}function Jt(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function L(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cx(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Tl[s.type]().fromJSON(s)),new mh(n,t.options)}}const ox={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new lt(r,a),new lt(o,c),new lt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new lt(a,1-c),new lt(l,1-d),new lt(u,1-m),new lt(x,1-p)]:[new lt(o,1-c),new lt(h,1-d),new lt(f,1-m),new lt(g,1-p)]}};function cx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Kr extends Mo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Kr(t.radius,t.detail)}}class ia extends Mo{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ia(t.radius,t.detail)}}class yn extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const M=p*u-a;for(let v=0;v<l;v++){const _=v*d-r;m.push(_,-M,0),x.push(0,0,1),g.push(v/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const v=M+l*p,_=M+l*(p+1),w=M+1+l*(p+1),T=M+1+l*p;f.push(v,_,T),f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class yo extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new D,m=new lt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){const g=x*(n+1);for(let p=0;p<n;p++){const M=p+g,v=M,_=M+n+1,w=M+n+2,T=M+1;o.push(v,_,T),o.push(_,w,T)}}this.setIndex(o),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qi extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new D,u=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const T=w/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(T+_,1-v),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],_=h[p][M],w=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&f.push(v,_,T),(p!==n-1||c<Math.PI)&&f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new ie(m,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class no extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qs extends Pi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lx extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hx extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qf extends se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ux extends qf{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ic=new ge,Zu=new D,$u=new D;class dx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uh,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zu),$u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($u),e.updateMatrixWorld(),ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ic,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gh extends Pf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class fx extends dx{constructor(){super(new gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ju extends qf{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.target=new se,this.shadow=new fx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Yf extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class px extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ku=new ge;class mx{constructor(t,e,n=0,s=1/0){this.ray=new oh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ch,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ku),this}intersectObject(t,e=!0,n=[]){return Rl(t,this,n,e),n.sort(Ju),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Rl(t[s],this,n,e);return n.sort(Ju),n}}function Ju(i,t){return i.distance-t.distance}function Rl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Rl(r[a],t,e,!0)}}function Qu(i,t,e,n){const s=gx(n);switch(e){case Mf:return i*t;case na:return i*t/s.components*s.byteLength;case eh:return i*t/s.components*s.byteLength;case bf:return i*t*2/s.components*s.byteLength;case nh:return i*t*2/s.components*s.byteLength;case yf:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case ih:return i*t*4/s.components*s.byteLength;case Ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:case tl:return Math.max(i,16)*Math.max(t,8)/4;case Kc:case Qc:return Math.max(i,8)*Math.max(t,8)/2;case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case _l:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yl:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gx(i){switch(i){case Zn:case gf:return{byteLength:1,components:1};case Hr:case xf:case ea:return{byteLength:2,components:1};case Ql:case th:return{byteLength:2,components:4};case $i:case Jl:case Xn:return{byteLength:4,components:1};case vf:case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);function Zf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xx(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const x=d[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_x=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Ex=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tx=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ix=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hx=`#define PI 3.141592653589793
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
} // validated`,Vx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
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
#endif`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mv=`PhysicalMaterial material;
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
#endif`,gv=`struct PhysicalMaterial {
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
}`,xv=`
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Av=`#if defined( USE_POINTS_UV )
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
#endif`,Cv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Iv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dv=`#ifdef USE_MORPHTARGETS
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
#endif`,Uv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bv=`#ifdef USE_NORMALMAP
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
#endif`,Hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$v=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n_=`float getShadowMask() {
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v_=`uniform sampler2D t2D;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,T_=`#define DISTANCE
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,L_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,U_=`#define LAMBERT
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
}`,k_=`#define MATCAP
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
}`,z_=`#define MATCAP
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
}`,N_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,H_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
}`,G_=`#define TOON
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
}`,W_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,$_=`uniform float rotation;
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
}`,j_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:vx,alphahash_pars_fragment:_x,alphamap_fragment:Mx,alphamap_pars_fragment:yx,alphatest_fragment:bx,alphatest_pars_fragment:Sx,aomap_fragment:wx,aomap_pars_fragment:Ex,batching_pars_vertex:Tx,batching_vertex:Ax,begin_vertex:Cx,beginnormal_vertex:Rx,bsdfs:Px,iridescence_fragment:Lx,bumpmap_pars_fragment:Ix,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:kx,clipping_planes_vertex:zx,color_fragment:Nx,color_pars_fragment:Fx,color_pars_vertex:Ox,color_vertex:Bx,common:Hx,cube_uv_reflection_fragment:Vx,defaultnormal_vertex:Gx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:Zx,colorspace_pars_fragment:$x,envmap_fragment:jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:Jx,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:hv,envmap_vertex:tv,fog_vertex:ev,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:sv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:av,lights_lambert_fragment:ov,lights_lambert_pars_fragment:cv,lights_pars_begin:lv,lights_toon_fragment:uv,lights_toon_pars_fragment:dv,lights_phong_fragment:fv,lights_phong_pars_fragment:pv,lights_physical_fragment:mv,lights_physical_pars_fragment:gv,lights_fragment_begin:xv,lights_fragment_maps:vv,lights_fragment_end:_v,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:yv,logdepthbuf_pars_vertex:bv,logdepthbuf_vertex:Sv,map_fragment:wv,map_pars_fragment:Ev,map_particle_fragment:Tv,map_particle_pars_fragment:Av,metalnessmap_fragment:Cv,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Pv,morphcolor_vertex:Lv,morphnormal_vertex:Iv,morphtarget_pars_vertex:Dv,morphtarget_vertex:Uv,normal_fragment_begin:kv,normal_fragment_maps:zv,normal_pars_fragment:Nv,normal_pars_vertex:Fv,normal_vertex:Ov,normalmap_pars_fragment:Bv,clearcoat_normal_fragment_begin:Hv,clearcoat_normal_fragment_maps:Vv,clearcoat_pars_fragment:Gv,iridescence_pars_fragment:Wv,opaque_fragment:Xv,packing:qv,premultiplied_alpha_fragment:Yv,project_vertex:Zv,dithering_fragment:$v,dithering_pars_fragment:jv,roughnessmap_fragment:Kv,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:t_,shadowmap_vertex:e_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:a_,specularmap_fragment:o_,specularmap_pars_fragment:c_,tonemapping_fragment:l_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:d_,uv_pars_fragment:f_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:x_,background_frag:v_,backgroundCube_vert:__,backgroundCube_frag:M_,cube_vert:y_,cube_frag:b_,depth_vert:S_,depth_frag:w_,distanceRGBA_vert:E_,distanceRGBA_frag:T_,equirect_vert:A_,equirect_frag:C_,linedashed_vert:R_,linedashed_frag:P_,meshbasic_vert:L_,meshbasic_frag:I_,meshlambert_vert:D_,meshlambert_frag:U_,meshmatcap_vert:k_,meshmatcap_frag:z_,meshnormal_vert:N_,meshnormal_frag:F_,meshphong_vert:O_,meshphong_frag:B_,meshphysical_vert:H_,meshphysical_frag:V_,meshtoon_vert:G_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:Z_,sprite_vert:$_,sprite_frag:j_},gt={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Hn={basic:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Je([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Je([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Je([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Dt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Je([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Je([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Je([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Je([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Je([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Je([gt.common,gt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Je([gt.lights,gt.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Hn.physical={uniforms:Je([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Oa={r:0,b:0,g:0},Ni=new kn,K_=new ge;function J_(i,t,e,n,s,r,a){const o=new Dt(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const w=m(v);w===null?p(o,c):w&&w.isColor&&(p(w,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,_){const w=m(_);w&&(w.isCubeTexture||w.mapping===_o)?(h===void 0&&(h=new pe(new ui(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ws(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(_.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler(Ni)),h.material.toneMapped=le.getTransfer(w.colorSpace)!==fe,(d!==w||u!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new pe(new yn(2,2),new sn({name:"BackgroundMaterial",uniforms:Ws(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=le.getTransfer(w.colorSpace)!==fe,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||u!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=w,u=w.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Oa,Rf(i)),n.buffers.color.setClear(Oa.r,Oa.g,Oa.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:x,addToRenderList:g,dispose:M}}function Q_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(b,P,z,B,q){let H=!1;const W=d(B,z,P);r!==W&&(r=W,l(r.object)),H=f(b,B,z,q),H&&m(b,B,z,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(b,P,z,B),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,P,z){const B=z.wireframe===!0;let q=n[b.id];q===void 0&&(q={},n[b.id]=q);let H=q[P.id];H===void 0&&(H={},q[P.id]=H);let W=H[B];return W===void 0&&(W=u(c()),H[B]=W),W}function u(b){const P=[],z=[],B=[];for(let q=0;q<e;q++)P[q]=0,z[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,P,z,B){const q=r.attributes,H=P.attributes;let W=0;const K=z.getAttributes();for(const O in K)if(K[O].location>=0){const ht=q[O];let xt=H[O];if(xt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),ht===void 0||ht.attribute!==xt||xt&&ht.data!==xt.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function m(b,P,z,B){const q={},H=P.attributes;let W=0;const K=z.getAttributes();for(const O in K)if(K[O].location>=0){let ht=H[O];ht===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));const xt={};xt.attribute=ht,ht&&ht.data&&(xt.data=ht.data),q[O]=xt,W++}r.attributes=q,r.attributesNum=W,r.index=B}function x(){const b=r.newAttributes;for(let P=0,z=b.length;P<z;P++)b[P]=0}function g(b){p(b,0)}function p(b,P){const z=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;z[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),q[b]!==P&&(i.vertexAttribDivisor(b,P),q[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let z=0,B=P.length;z<B;z++)P[z]!==b[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function v(b,P,z,B,q,H,W){W===!0?i.vertexAttribIPointer(b,P,z,q,H):i.vertexAttribPointer(b,P,z,B,q,H)}function _(b,P,z,B){x();const q=B.attributes,H=z.getAttributes(),W=P.defaultAttributeValues;for(const K in H){const O=H[K];if(O.location>=0){let nt=q[K];if(nt===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),nt!==void 0){const ht=nt.normalized,xt=nt.itemSize,Ft=t.get(nt);if(Ft===void 0)continue;const Ut=Ft.buffer,Kt=Ft.type,qt=Ft.bytesPerElement,Y=Kt===i.INT||Kt===i.UNSIGNED_INT||nt.gpuType===Jl;if(nt.isInterleavedBufferAttribute){const tt=nt.data,_t=tt.stride,Lt=nt.offset;if(tt.isInstancedInterleavedBuffer){for(let St=0;St<O.locationSize;St++)p(O.location+St,tt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let St=0;St<O.locationSize;St++)g(O.location+St);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let St=0;St<O.locationSize;St++)v(O.location+St,xt/O.locationSize,Kt,ht,_t*qt,(Lt+xt/O.locationSize*St)*qt,Y)}else{if(nt.isInstancedBufferAttribute){for(let tt=0;tt<O.locationSize;tt++)p(O.location+tt,nt.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let tt=0;tt<O.locationSize;tt++)g(O.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let tt=0;tt<O.locationSize;tt++)v(O.location+tt,xt/O.locationSize,Kt,ht,xt*qt,xt/O.locationSize*tt*qt,Y)}}else if(W!==void 0){const ht=W[K];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(O.location,ht);break;case 3:i.vertexAttrib3fv(O.location,ht);break;case 4:i.vertexAttrib4fv(O.location,ht);break;default:i.vertexAttrib1fv(O.location,ht)}}}}M()}function w(){I();for(const b in n){const P=n[b];for(const z in P){const B=P[z];for(const q in B)h(B[q].object),delete B[q];delete P[z]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const z in P){const B=P[z];for(const q in B)h(B[q].object),delete B[q];delete P[z]}delete n[b.id]}function C(b){for(const P in n){const z=n[P];if(z[b.id]===void 0)continue;const B=z[b.id];for(const q in B)h(B[q].object),delete B[q];delete z[b.id]}}function I(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function tM(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let x=0;x<d;x++)m+=h[x]*u[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function eM(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Un&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===ea&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Xn&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function nM(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Mi,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,v=M*4;let _=p.clippingState||null;c.value=_,_=h(m,u,v,f);for(let w=0;w!==v;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(d[v]).applyMatrix4(M,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function iM(i){let t=new WeakMap;function e(a,o){return o===Yc?a.mapping=Hs:o===Zc&&(a.mapping=Vs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Yc||o===Zc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new _1(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ls=4,td=[.125,.215,.35,.446,.526,.582],Wi=20,sc=new gh,ed=new Dt;let rc=null,ac=0,oc=0,cc=!1;const Hi=(1+Math.sqrt(5))/2,Ms=1/Hi,nd=[new D(-Hi,Ms,0),new D(Hi,Ms,0),new D(-Ms,0,Hi),new D(Ms,0,Hi),new D(0,Hi,-Ms),new D(0,Hi,Ms),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],sM=new D;class id{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=sM}=r;rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,ac,oc),this._renderer.xr.enabled=cc,t.scissorTest=!1,Ba(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:ea,format:Un,colorSpace:Gs,depthBuffer:!1},s=sd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rM(r)),this._blurMaterial=aM(r,t,e)}return s}_compileMaterial(t){const e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,n,s,r){const c=new In(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(ed),d.toneMapping=Ci,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const x=new ze({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new pe(new ui,x);let p=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(ed),p=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const w=this._cubeSize;Ba(s,_*w,v>2?w:0,w,w),d.setRenderTarget(s),p&&d.render(g,c),d.render(t,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Hs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Ba(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,sc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nd[(s-r-1)%nd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new pe(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Wi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Wi;g>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Wi}`);const p=[];let M=0;for(let C=0;C<Wi;++C){const I=C/x,S=Math.exp(-I*I/2);p.push(S),C===0?M+=S:C<g&&(M+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;const _=this._sizeLods[s],w=3*_*(s>v-Ls?s-v+Ls:0),T=4*(this._cubeSize-_);Ba(e,w,T,3*_,2*_),c.setRenderTarget(e),c.render(d,sc)}}function rM(i){const t=[],e=[],n=[];let s=i;const r=i-Ls+1+td.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ls?c=td[a-i+Ls-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*f),v=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,I=T>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];M.set(S,x*m*T),v.set(u,g*m*T);const b=[T,T,T,T,T,T];_.set(b,p*m*T)}const w=new Re;w.setAttribute("position",new _n(M,x)),w.setAttribute("uv",new _n(v,g)),w.setAttribute("faceIndex",new _n(_,p)),t.push(w),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sd(i,t,e){const n=new ji(i,t,e);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ba(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function aM(i,t,e){const n=new Float32Array(Wi),s=new D(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function rd(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function ad(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function oM(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Yc||c===Zc,h=c===Hs||c===Vs;if(l||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new id(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new id(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function cM(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lM(i,t,e,n){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,m=d.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){const w=M[v+0],T=M[v+1],C=M[v+2];u.push(w,T,T,C,C,w)}}else if(m!==void 0){const M=m.array;x=m.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const w=v+0,T=v+1,C=v+2;u.push(w,T,T,C,C,w)}}else return;const g=new(wf(u)?Cf:Af)(u,1);g.version=x;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function hM(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function uM(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dM(i,t,e){const n=new WeakMap,s=new Le;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let b=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let w=o.attributes.position.count*_,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const C=new Float32Array(w*T*4*d),I=new Ef(C,w,T,d);I.type=Xn,I.needsUpdate=!0;const S=_*4;for(let P=0;P<d;P++){const z=p[P],B=M[P],q=v[P],H=w*T*4*P;for(let W=0;W<z.count;W++){const K=W*S;m===!0&&(s.fromBufferAttribute(z,W),C[H+K+0]=s.x,C[H+K+1]=s.y,C[H+K+2]=s.z,C[H+K+3]=0),x===!0&&(s.fromBufferAttribute(B,W),C[H+K+4]=s.x,C[H+K+5]=s.y,C[H+K+6]=s.z,C[H+K+7]=0),g===!0&&(s.fromBufferAttribute(q,W),C[H+K+8]=s.x,C[H+K+9]=s.y,C[H+K+10]=s.z,C[H+K+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:I,size:new lt(w,T)},n.set(o,u),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function fM(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const $f=new $e,od=new kf(1,1),jf=new Ef,Kf=new n1,Jf=new Lf,cd=[],ld=[],hd=new Float32Array(16),ud=new Float32Array(9),dd=new Float32Array(4);function js(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=cd[s];if(r===void 0&&(r=new Float32Array(s),cd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bo(i,t){let e=ld[t];e===void 0&&(e=new Int32Array(t),ld[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function gM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function xM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function vM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;dd.set(n),i.uniformMatrix2fv(this.addr,!1,dd),Fe(e,n)}}function _M(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;ud.set(n),i.uniformMatrix3fv(this.addr,!1,ud),Fe(e,n)}}function MM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;hd.set(n),i.uniformMatrix4fv(this.addr,!1,hd),Fe(e,n)}}function yM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function SM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function wM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function EM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function TM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function AM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function CM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function RM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(od.compareFunction=Sf,r=od):r=$f,e.setTexture2D(t||r,s)}function PM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kf,s)}function LM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Jf,s)}function IM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jf,s)}function DM(i){switch(i){case 5126:return pM;case 35664:return mM;case 35665:return gM;case 35666:return xM;case 35674:return vM;case 35675:return _M;case 35676:return MM;case 5124:case 35670:return yM;case 35667:case 35671:return bM;case 35668:case 35672:return SM;case 35669:case 35673:return wM;case 5125:return EM;case 36294:return TM;case 36295:return AM;case 36296:return CM;case 35678:case 36198:case 36298:case 36306:case 35682:return RM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return IM}}function UM(i,t){i.uniform1fv(this.addr,t)}function kM(i,t){const e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function zM(i,t){const e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function NM(i,t){const e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function FM(i,t){const e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function OM(i,t){const e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function BM(i,t){const e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function HM(i,t){i.uniform1iv(this.addr,t)}function VM(i,t){i.uniform2iv(this.addr,t)}function GM(i,t){i.uniform3iv(this.addr,t)}function WM(i,t){i.uniform4iv(this.addr,t)}function XM(i,t){i.uniform1uiv(this.addr,t)}function qM(i,t){i.uniform2uiv(this.addr,t)}function YM(i,t){i.uniform3uiv(this.addr,t)}function ZM(i,t){i.uniform4uiv(this.addr,t)}function $M(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||$f,r[a])}function jM(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kf,r[a])}function KM(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Jf,r[a])}function JM(i,t,e){const n=this.cache,s=t.length,r=bo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jf,r[a])}function QM(i){switch(i){case 5126:return UM;case 35664:return kM;case 35665:return zM;case 35666:return NM;case 35674:return FM;case 35675:return OM;case 35676:return BM;case 5124:case 35670:return HM;case 35667:case 35671:return VM;case 35668:case 35672:return GM;case 35669:case 35673:return WM;case 5125:return XM;case 36294:return qM;case 36295:return YM;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return $M;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return JM}}class t2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=DM(e.type)}}class e2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=QM(e.type)}}class n2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const lc=/(\w+)(\])?(\[|\.)?/g;function fd(i,t){i.seq.push(t),i.map[t.id]=t}function i2(i,t,e){const n=i.name,s=n.length;for(lc.lastIndex=0;;){const r=lc.exec(n),a=lc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){fd(e,l===void 0?new t2(o,i,t):new e2(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new n2(o),fd(e,d)),e=d}}}class io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);i2(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function pd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const s2=37297;let r2=0;function a2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const md=new Zt;function o2(i){le._getMatrix(md,le.workingColorSpace,i);const t=`mat3( ${md.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case oo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+a2(i.getShaderSource(t),o)}else return r}function c2(i,t){const e=o2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function l2(i,t){let e;switch(t){case mg:e="Linear";break;case gg:e="Reinhard";break;case xg:e="Cineon";break;case vg:e="ACESFilmic";break;case Mg:e="AgX";break;case yg:e="Neutral";break;case _g:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ha=new D;function h2(){le.getLuminanceCoefficients(Ha);const i=Ha.x.toFixed(4),t=Ha.y.toFixed(4),e=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function d2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Er(i){return i!==""}function xd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pl(i){return i.replace(p2,g2)}const m2=new Map;function g2(i,t){let e=jt[t];if(e===void 0){const n=m2.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Pl(e)}const x2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _d(i){return i.replace(x2,v2)}function v2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Zm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function M2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y2(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function b2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kl:t="ENVMAP_BLENDING_MULTIPLY";break;case fg:t="ENVMAP_BLENDING_MIX";break;case pg:t="ENVMAP_BLENDING_ADD";break}return t}function S2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function w2(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=_2(e),l=M2(e),h=y2(e),d=b2(e),u=S2(e),f=u2(e),m=d2(r),x=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Er).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(g=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ci?l2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,c2("linearToOutputTexel",e.outputColorSpace),h2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),a=Pl(a),a=xd(a,e),a=vd(a,e),o=Pl(o),o=xd(o,e),o=vd(o,e),a=_d(a),o=_d(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+g+a,_=M+p+o,w=pd(s,s.VERTEX_SHADER,v),T=pd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(P){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(w)||"",q=s.getShaderInfoLog(T)||"",H=z.trim(),W=B.trim(),K=q.trim();let O=!0,nt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{const ht=gd(s,w,"vertex"),xt=gd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+ht+`
`+xt)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(W===""||K==="")&&(nt=!1);nt&&(P.diagnostics={runnable:O,programLog:H,vertexShader:{log:W,prefix:g},fragmentShader:{log:K,prefix:p}})}s.deleteShader(w),s.deleteShader(T),I=new io(s,x),S=f2(s,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,s2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r2++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}let E2=0;class T2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new A2(t),e.set(t,n)),n}}class A2{constructor(t){this.id=E2++,this.code=t,this.usedTimes=0}}function C2(i,t,e,n,s,r,a){const o=new ch,c=new T2,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,P,z,B){const q=z.fog,H=B.geometry,W=S.isMeshStandardMaterial?z.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),O=K&&K.mapping===_o?K.image.height:null,nt=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ht=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,xt=ht!==void 0?ht.length:0;let Ft=0;H.morphAttributes.position!==void 0&&(Ft=1),H.morphAttributes.normal!==void 0&&(Ft=2),H.morphAttributes.color!==void 0&&(Ft=3);let Ut,Kt,qt,Y;if(nt){const he=Hn[nt];Ut=he.vertexShader,Kt=he.fragmentShader}else Ut=S.vertexShader,Kt=S.fragmentShader,c.update(S),qt=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);const tt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Lt=B.isInstancedMesh===!0,St=B.isBatchedMesh===!0,Gt=!!S.map,Jt=!!S.matcap,L=!!K,et=!!S.aoMap,J=!!S.lightMap,$=!!S.bumpMap,Z=!!S.normalMap,ut=!!S.displacementMap,st=!!S.emissiveMap,dt=!!S.metalnessMap,Wt=!!S.roughnessMap,Ht=S.anisotropy>0,R=S.clearcoat>0,y=S.dispersion>0,A=S.iridescence>0,N=S.sheen>0,j=S.transmission>0,X=Ht&&!!S.anisotropyMap,wt=R&&!!S.clearcoatMap,ot=R&&!!S.clearcoatNormalMap,yt=R&&!!S.clearcoatRoughnessMap,Et=A&&!!S.iridescenceMap,it=A&&!!S.iridescenceThicknessMap,pt=N&&!!S.sheenColorMap,It=N&&!!S.sheenRoughnessMap,Ct=!!S.specularMap,mt=!!S.specularColorMap,$t=!!S.specularIntensityMap,U=j&&!!S.transmissionMap,ct=j&&!!S.thicknessMap,ft=!!S.gradientMap,bt=!!S.alphaMap,rt=S.alphaTest>0,Q=!!S.alphaHash,At=!!S.extensions;let Yt=Ci;S.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const Me={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Ut,fragmentShader:Kt,defines:S.defines,customVertexShaderID:qt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:St,batchingColor:St&&B._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&B.instanceColor!==null,instancingMorph:Lt&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Gs,alphaToCoverage:!!S.alphaToCoverage,map:Gt,matcap:Jt,envMap:L,envMapMode:L&&K.mapping,envMapCubeUVHeight:O,aoMap:et,lightMap:J,bumpMap:$,normalMap:Z,displacementMap:u&&ut,emissiveMap:st,normalMapObjectSpace:Z&&S.normalMapType===Eg,normalMapTangentSpace:Z&&S.normalMapType===sh,metalnessMap:dt,roughnessMap:Wt,anisotropy:Ht,anisotropyMap:X,clearcoat:R,clearcoatMap:wt,clearcoatNormalMap:ot,clearcoatRoughnessMap:yt,dispersion:y,iridescence:A,iridescenceMap:Et,iridescenceThicknessMap:it,sheen:N,sheenColorMap:pt,sheenRoughnessMap:It,specularMap:Ct,specularColorMap:mt,specularIntensityMap:$t,transmission:j,transmissionMap:U,thicknessMap:ct,gradientMap:ft,opaque:S.transparent===!1&&S.blending===Ns&&S.alphaToCoverage===!1,alphaMap:bt,alphaTest:rt,alphaHash:Q,combine:S.combine,mapUv:Gt&&x(S.map.channel),aoMapUv:et&&x(S.aoMap.channel),lightMapUv:J&&x(S.lightMap.channel),bumpMapUv:$&&x(S.bumpMap.channel),normalMapUv:Z&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:st&&x(S.emissiveMap.channel),metalnessMapUv:dt&&x(S.metalnessMap.channel),roughnessMapUv:Wt&&x(S.roughnessMap.channel),anisotropyMapUv:X&&x(S.anisotropyMap.channel),clearcoatMapUv:wt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(S.sheenRoughnessMap.channel),specularMapUv:Ct&&x(S.specularMap.channel),specularColorMapUv:mt&&x(S.specularColorMap.channel),specularIntensityMapUv:$t&&x(S.specularIntensityMap.channel),transmissionMapUv:U&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:bt&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Z||Ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Gt||bt),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Gt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:st&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===nn,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:At&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&S.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(b,S),v(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const b=m[S.type];let P;if(b){const z=Hn[b];P=m1.clone(z.uniforms)}else P=S.uniforms;return P}function w(S,b){let P;for(let z=0,B=h.length;z<B;z++){const q=h[z];if(q.cacheKey===b){P=q,++P.usedTimes;break}}return P===void 0&&(P=new w2(i,b,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function R2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function P2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,m,x,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:x,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function o(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,m,x,g){const p=a(d,u,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||P2),n.length>1&&n.sort(u||yd),s.length>1&&s.sort(u||yd)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function L2(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new bd,i.set(n,[a])):s>=r.length?(a=new bd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function I2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Dt};break;case"SpotLight":e={position:new D,direction:new D,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function D2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let U2=0;function k2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function z2(i){const t=new I2,e=D2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,r=new ge,a=new ge;function o(l){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,v=0,_=0,w=0,T=0,C=0;l.sort(k2);for(let S=0,b=l.length;S<b;S++){const P=l[S],z=P.color,B=P.intensity,q=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=z.r*B,d+=z.g*B,u+=z.b*B;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],B);C++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,O=e.get(P);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=W,f++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(z).multiplyScalar(B),W.distance=q,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[x]=W;const K=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,K.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=K.matrix,P.castShadow){const O=e.get(P);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=H,_++}x++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(z).multiplyScalar(B),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=W,g++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const K=P.shadow,O=e.get(P);O.shadowIntensity=K.intensity,O.shadowBias=K.bias,O.shadowNormalBias=K.normalBias,O.shadowRadius=K.radius,O.shadowMapSize=K.mapSize,O.shadowCameraNear=K.camera.near,O.shadowCameraFar=K.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=P.shadow.matrix,v++}n.point[m]=W,m++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(B),W.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=x,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=C,n.version=U2++)}function c(l,h){let d=0,u=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(v.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Sd(i){const t=new z2(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function N2(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Sd(i),t.set(s,[o])):r>=a.length?(o=new Sd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const F2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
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
}`;function B2(i,t,e){let n=new uh;const s=new lt,r=new lt,a=new Le,o=new lx({depthPacking:wg}),c=new hx,l={},h=e.maxTextureSize,d={[Ri]:cn,[cn]:Ri,[nn]:nn},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:F2,fragmentShader:O2}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Re;m.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new pe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pf;let p=this.type;this.render=function(T,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ai),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const B=p!==ii&&this.type===ii,q=p===ii&&this.type!==ii;for(let H=0,W=T.length;H<W;H++){const K=T[H],O=K.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const nt=O.getFrameExtents();if(s.multiply(nt),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,O.mapSize.y=r.y)),O.map===null||B===!0||q===!0){const xt=this.type!==ii?{minFilter:ln,magFilter:ln}:{};O.map!==null&&O.map.dispose(),O.map=new ji(s.x,s.y,xt),O.map.texture.name=K.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const ht=O.getViewportCount();for(let xt=0;xt<ht;xt++){const Ft=O.getViewport(xt);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),z.viewport(a),O.updateMatrices(K,xt),n=O.getFrustum(),_(C,I,O.camera,K,this.type)}O.isPointLightShadow!==!0&&this.type===ii&&M(O,I),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,P)};function M(T,C){const I=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ji(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,I,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,I,f,x,null)}function v(T,C,I,S){let b=null;const P=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const z=b.uuid,B=C.uuid;let q=l[z];q===void 0&&(q={},l[z]=q);let H=q[B];H===void 0&&(H=b.clone(),q[B]=H,C.addEventListener("dispose",w)),b=H}if(b.visible=C.visible,b.wireframe=C.wireframe,S===ii?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:d[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=i.properties.get(b);z.light=I}return b}function _(T,C,I,S,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ii)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const B=t.update(T),q=T.material;if(Array.isArray(q)){const H=B.groups;for(let W=0,K=H.length;W<K;W++){const O=H[W],nt=q[O.materialIndex];if(nt&&nt.visible){const ht=v(T,nt,S,b);T.onBeforeShadow(i,T,C,I,B,ht,O),i.renderBufferDirect(I,null,B,ht,T,O),T.onAfterShadow(i,T,C,I,B,ht,O)}}}else if(q.visible){const H=v(T,q,S,b);T.onBeforeShadow(i,T,C,I,B,H,null),i.renderBufferDirect(I,null,B,H,T,null),T.onAfterShadow(i,T,C,I,B,H,null)}}const z=T.children;for(let B=0,q=z.length;B<q;B++)_(z[B],C,I,S,b)}function w(T){T.target.removeEventListener("dispose",w);for(const I in l){const S=l[I],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const H2={[Bc]:Hc,[Vc]:Xc,[Gc]:qc,[Bs]:Wc,[Hc]:Bc,[Xc]:Vc,[qc]:Gc,[Wc]:Bs};function V2(i,t){function e(){let U=!1;const ct=new Le;let ft=null;const bt=new Le(0,0,0,0);return{setMask:function(rt){ft!==rt&&!U&&(i.colorMask(rt,rt,rt,rt),ft=rt)},setLocked:function(rt){U=rt},setClear:function(rt,Q,At,Yt,Me){Me===!0&&(rt*=Yt,Q*=Yt,At*=Yt),ct.set(rt,Q,At,Yt),bt.equals(ct)===!1&&(i.clearColor(rt,Q,At,Yt),bt.copy(ct))},reset:function(){U=!1,ft=null,bt.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,ft=null,bt=null,rt=null;return{setReversed:function(Q){if(ct!==Q){const At=t.get("EXT_clip_control");Q?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),ct=Q;const Yt=rt;rt=null,this.setClear(Yt)}},getReversed:function(){return ct},setTest:function(Q){Q?tt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(Q){ft!==Q&&!U&&(i.depthMask(Q),ft=Q)},setFunc:function(Q){if(ct&&(Q=H2[Q]),bt!==Q){switch(Q){case Bc:i.depthFunc(i.NEVER);break;case Hc:i.depthFunc(i.ALWAYS);break;case Vc:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case Gc:i.depthFunc(i.EQUAL);break;case Wc:i.depthFunc(i.GEQUAL);break;case Xc:i.depthFunc(i.GREATER);break;case qc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Q}},setLocked:function(Q){U=Q},setClear:function(Q){rt!==Q&&(ct&&(Q=1-Q),i.clearDepth(Q),rt=Q)},reset:function(){U=!1,ft=null,bt=null,rt=null,ct=!1}}}function s(){let U=!1,ct=null,ft=null,bt=null,rt=null,Q=null,At=null,Yt=null,Me=null;return{setTest:function(he){U||(he?tt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(he){ct!==he&&!U&&(i.stencilMask(he),ct=he)},setFunc:function(he,jn,zn){(ft!==he||bt!==jn||rt!==zn)&&(i.stencilFunc(he,jn,zn),ft=he,bt=jn,rt=zn)},setOp:function(he,jn,zn){(Q!==he||At!==jn||Yt!==zn)&&(i.stencilOp(he,jn,zn),Q=he,At=jn,Yt=zn)},setLocked:function(he){U=he},setClear:function(he){Me!==he&&(i.clearStencil(he),Me=he)},reset:function(){U=!1,ct=null,ft=null,bt=null,rt=null,Q=null,At=null,Yt=null,Me=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,_=null,w=null,T=null,C=new Dt(0,0,0),I=0,S=!1,b=null,P=null,z=null,B=null,q=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,K=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(O)[1]),W=K>=1):O.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),W=K>=2);let nt=null,ht={};const xt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Ut=new Le().fromArray(xt),Kt=new Le().fromArray(Ft);function qt(U,ct,ft,bt){const rt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(U,Q),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<ft;At++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(ct+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return Q}const Y={};Y[i.TEXTURE_2D]=qt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(Bs),$(!1),Z(uu),tt(i.CULL_FACE),et(Ai);function tt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function _t(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Lt(U,ct){return d[U]!==ct?(i.bindFramebuffer(U,ct),d[U]=ct,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ct),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function St(U,ct){let ft=f,bt=!1;if(U){ft=u.get(ct),ft===void 0&&(ft=[],u.set(ct,ft));const rt=U.textures;if(ft.length!==rt.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,At=rt.length;Q<At;Q++)ft[Q]=i.COLOR_ATTACHMENT0+Q;ft.length=rt.length,bt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,bt=!0);bt&&i.drawBuffers(ft)}function Gt(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const Jt={[Gi]:i.FUNC_ADD,[jm]:i.FUNC_SUBTRACT,[Km]:i.FUNC_REVERSE_SUBTRACT};Jt[Jm]=i.MIN,Jt[Qm]=i.MAX;const L={[tg]:i.ZERO,[eg]:i.ONE,[ng]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[cg]:i.SRC_ALPHA_SATURATE,[ag]:i.DST_COLOR,[sg]:i.DST_ALPHA,[ig]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[og]:i.ONE_MINUS_DST_COLOR,[rg]:i.ONE_MINUS_DST_ALPHA,[lg]:i.CONSTANT_COLOR,[hg]:i.ONE_MINUS_CONSTANT_COLOR,[ug]:i.CONSTANT_ALPHA,[dg]:i.ONE_MINUS_CONSTANT_ALPHA};function et(U,ct,ft,bt,rt,Q,At,Yt,Me,he){if(U===Ai){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(tt(i.BLEND),x=!0),U!==$m){if(U!==g||he!==S){if((p!==Gi||_!==Gi)&&(i.blendEquation(i.FUNC_ADD),p=Gi,_=Gi),he)switch(U){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,v=null,w=null,T=null,C.set(0,0,0),I=0,g=U,S=he}return}rt=rt||ct,Q=Q||ft,At=At||bt,(ct!==p||rt!==_)&&(i.blendEquationSeparate(Jt[ct],Jt[rt]),p=ct,_=rt),(ft!==M||bt!==v||Q!==w||At!==T)&&(i.blendFuncSeparate(L[ft],L[bt],L[Q],L[At]),M=ft,v=bt,w=Q,T=At),(Yt.equals(C)===!1||Me!==I)&&(i.blendColor(Yt.r,Yt.g,Yt.b,Me),C.copy(Yt),I=Me),g=U,S=!1}function J(U,ct){U.side===nn?_t(i.CULL_FACE):tt(i.CULL_FACE);let ft=U.side===cn;ct&&(ft=!ft),$(ft),U.blending===Ns&&U.transparent===!1?et(Ai):et(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const bt=U.stencilWrite;o.setTest(bt),bt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),st(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function Z(U){U!==qm?(tt(i.CULL_FACE),U!==P&&(U===uu?i.cullFace(i.BACK):U===Ym?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),P=U}function ut(U){U!==z&&(W&&i.lineWidth(U),z=U)}function st(U,ct,ft){U?(tt(i.POLYGON_OFFSET_FILL),(B!==ct||q!==ft)&&(i.polygonOffset(ct,ft),B=ct,q=ft)):_t(i.POLYGON_OFFSET_FILL)}function dt(U){U?tt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function Wt(U){U===void 0&&(U=i.TEXTURE0+H-1),nt!==U&&(i.activeTexture(U),nt=U)}function Ht(U,ct,ft){ft===void 0&&(nt===null?ft=i.TEXTURE0+H-1:ft=nt);let bt=ht[ft];bt===void 0&&(bt={type:void 0,texture:void 0},ht[ft]=bt),(bt.type!==U||bt.texture!==ct)&&(nt!==ft&&(i.activeTexture(ft),nt=ft),i.bindTexture(U,ct||Y[U]),bt.type=U,bt.texture=ct)}function R(){const U=ht[nt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function N(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(U){Ut.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ut.copy(U))}function It(U){Kt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Kt.copy(U))}function Ct(U,ct){let ft=l.get(ct);ft===void 0&&(ft=new WeakMap,l.set(ct,ft));let bt=ft.get(U);bt===void 0&&(bt=i.getUniformBlockIndex(ct,U.name),ft.set(U,bt))}function mt(U,ct){const bt=l.get(ct).get(U);c.get(ct)!==bt&&(i.uniformBlockBinding(ct,bt,U.__bindingPointIndex),c.set(ct,bt))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},nt=null,ht={},d={},u=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,v=null,_=null,w=null,T=null,C=new Dt(0,0,0),I=0,S=!1,b=null,P=null,z=null,B=null,q=null,Ut.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:_t,bindFramebuffer:Lt,drawBuffers:St,useProgram:Gt,setBlending:et,setMaterial:J,setFlipSided:$,setCullFace:Z,setLineWidth:ut,setPolygonOffset:st,setScissorTest:dt,activeTexture:Wt,bindTexture:Ht,unbindTexture:R,compressedTexImage2D:y,compressedTexImage3D:A,texImage2D:Et,texImage3D:it,updateUBOMapping:Ct,uniformBlockBinding:mt,texStorage2D:ot,texStorage3D:yt,texSubImage2D:N,texSubImage3D:j,compressedTexSubImage2D:X,compressedTexSubImage3D:wt,scissor:pt,viewport:It,reset:$t}}function G2(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return f?new OffscreenCanvas(R,y):lo("canvas")}function x(R,y,A){let N=1;const j=Ht(R);if((j.width>A||j.height>A)&&(N=A/Math.max(j.width,j.height)),N<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const X=Math.floor(N*j.width),wt=Math.floor(N*j.height);d===void 0&&(d=m(X,wt));const ot=y?m(X,wt):d;return ot.width=X,ot.height=wt,ot.getContext("2d").drawImage(R,0,0,X,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+wt+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,y,A,N,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=y;if(y===i.RED&&(A===i.FLOAT&&(X=i.R32F),A===i.HALF_FLOAT&&(X=i.R16F),A===i.UNSIGNED_BYTE&&(X=i.R8)),y===i.RED_INTEGER&&(A===i.UNSIGNED_BYTE&&(X=i.R8UI),A===i.UNSIGNED_SHORT&&(X=i.R16UI),A===i.UNSIGNED_INT&&(X=i.R32UI),A===i.BYTE&&(X=i.R8I),A===i.SHORT&&(X=i.R16I),A===i.INT&&(X=i.R32I)),y===i.RG&&(A===i.FLOAT&&(X=i.RG32F),A===i.HALF_FLOAT&&(X=i.RG16F),A===i.UNSIGNED_BYTE&&(X=i.RG8)),y===i.RG_INTEGER&&(A===i.UNSIGNED_BYTE&&(X=i.RG8UI),A===i.UNSIGNED_SHORT&&(X=i.RG16UI),A===i.UNSIGNED_INT&&(X=i.RG32UI),A===i.BYTE&&(X=i.RG8I),A===i.SHORT&&(X=i.RG16I),A===i.INT&&(X=i.RG32I)),y===i.RGB_INTEGER&&(A===i.UNSIGNED_BYTE&&(X=i.RGB8UI),A===i.UNSIGNED_SHORT&&(X=i.RGB16UI),A===i.UNSIGNED_INT&&(X=i.RGB32UI),A===i.BYTE&&(X=i.RGB8I),A===i.SHORT&&(X=i.RGB16I),A===i.INT&&(X=i.RGB32I)),y===i.RGBA_INTEGER&&(A===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),A===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),A===i.UNSIGNED_INT&&(X=i.RGBA32UI),A===i.BYTE&&(X=i.RGBA8I),A===i.SHORT&&(X=i.RGBA16I),A===i.INT&&(X=i.RGBA32I)),y===i.RGB&&(A===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),A===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),y===i.RGBA){const wt=j?oo:le.getTransfer(N);A===i.FLOAT&&(X=i.RGBA32F),A===i.HALF_FLOAT&&(X=i.RGBA16F),A===i.UNSIGNED_BYTE&&(X=wt===fe?i.SRGB8_ALPHA8:i.RGBA8),A===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),A===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(R,y){let A;return R?y===null||y===$i||y===Vr?A=i.DEPTH24_STENCIL8:y===Xn?A=i.DEPTH32F_STENCIL8:y===Hr&&(A=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===$i||y===Vr?A=i.DEPTH_COMPONENT24:y===Xn?A=i.DEPTH_COMPONENT32F:y===Hr&&(A=i.DEPTH_COMPONENT16),A}function w(R,y){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==ln&&R.minFilter!==An?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function T(R){const y=R.target;y.removeEventListener("dispose",T),I(y),y.isVideoTexture&&h.delete(y)}function C(R){const y=R.target;y.removeEventListener("dispose",C),b(y)}function I(R){const y=n.get(R);if(y.__webglInit===void 0)return;const A=R.source,N=u.get(A);if(N){const j=N[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(R),Object.keys(N).length===0&&u.delete(A)}n.remove(R)}function S(R){const y=n.get(R);i.deleteTexture(y.__webglTexture);const A=R.source,N=u.get(A);delete N[y.__cacheKey],a.memory.textures--}function b(R){const y=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(y.__webglFramebuffer[N]))for(let j=0;j<y.__webglFramebuffer[N].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[N][j]);else i.deleteFramebuffer(y.__webglFramebuffer[N]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[N])}else{if(Array.isArray(y.__webglFramebuffer))for(let N=0;N<y.__webglFramebuffer.length;N++)i.deleteFramebuffer(y.__webglFramebuffer[N]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let N=0;N<y.__webglColorRenderbuffer.length;N++)y.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[N]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const A=R.textures;for(let N=0,j=A.length;N<j;N++){const X=n.get(A[N]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(A[N])}n.remove(R)}let P=0;function z(){P=0}function B(){const R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function q(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function H(R,y){const A=n.get(R);if(R.isVideoTexture&&dt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&A.__version!==R.version){const N=R.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(A,R,y);return}}else R.isExternalTexture&&(A.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,A.__webglTexture,i.TEXTURE0+y)}function W(R,y){const A=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&A.__version!==R.version){Y(A,R,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,A.__webglTexture,i.TEXTURE0+y)}function K(R,y){const A=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&A.__version!==R.version){Y(A,R,y);return}e.bindTexture(i.TEXTURE_3D,A.__webglTexture,i.TEXTURE0+y)}function O(R,y){const A=n.get(R);if(R.version>0&&A.__version!==R.version){tt(A,R,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+y)}const nt={[$c]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[jc]:i.MIRRORED_REPEAT},ht={[ln]:i.NEAREST,[bg]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Ro]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},xt={[Tg]:i.NEVER,[Ig]:i.ALWAYS,[Ag]:i.LESS,[Sf]:i.LEQUAL,[Cg]:i.EQUAL,[Lg]:i.GEQUAL,[Rg]:i.GREATER,[Pg]:i.NOTEQUAL};function Ft(R,y){if(y.type===Xn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===An||y.magFilter===Ro||y.magFilter===da||y.magFilter===Yi||y.minFilter===An||y.minFilter===Ro||y.minFilter===da||y.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,nt[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,nt[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,nt[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ht[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ht[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==da&&y.minFilter!==Yi||y.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const A=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ut(R,y){let A=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",T));const N=y.source;let j=u.get(N);j===void 0&&(j={},u.set(N,j));const X=q(y);if(X!==R.__cacheKey){j[X]===void 0&&(j[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,A=!0),j[X].usedTimes++;const wt=j[R.__cacheKey];wt!==void 0&&(j[R.__cacheKey].usedTimes--,wt.usedTimes===0&&S(y)),R.__cacheKey=X,R.__webglTexture=j[X].texture}return A}function Kt(R,y,A){return Math.floor(Math.floor(R/A)/y)}function qt(R,y,A,N){const X=R.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,A,N,y.data);else{X.sort((it,pt)=>it.start-pt.start);let wt=0;for(let it=1;it<X.length;it++){const pt=X[wt],It=X[it],Ct=pt.start+pt.count,mt=Kt(It.start,y.width,4),$t=Kt(pt.start,y.width,4);It.start<=Ct+1&&mt===$t&&Kt(It.start+It.count-1,y.width,4)===mt?pt.count=Math.max(pt.count,It.start+It.count-pt.start):(++wt,X[wt]=It)}X.length=wt+1;const ot=i.getParameter(i.UNPACK_ROW_LENGTH),yt=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let it=0,pt=X.length;it<pt;it++){const It=X[it],Ct=Math.floor(It.start/4),mt=Math.ceil(It.count/4),$t=Ct%y.width,U=Math.floor(Ct/y.width),ct=mt,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,$t),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,$t,U,ct,ft,A,N,y.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ot),i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function Y(R,y,A){let N=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(N=i.TEXTURE_3D);const j=Ut(R,y),X=y.source;e.bindTexture(N,R.__webglTexture,i.TEXTURE0+A);const wt=n.get(X);if(X.version!==wt.__version||j===!0){e.activeTexture(i.TEXTURE0+A);const ot=le.getPrimaries(le.workingColorSpace),yt=y.colorSpace===bi?null:le.getPrimaries(y.colorSpace),Et=y.colorSpace===bi||ot===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let it=x(y.image,!1,s.maxTextureSize);it=Wt(y,it);const pt=r.convert(y.format,y.colorSpace),It=r.convert(y.type);let Ct=v(y.internalFormat,pt,It,y.colorSpace,y.isVideoTexture);Ft(N,y);let mt;const $t=y.mipmaps,U=y.isVideoTexture!==!0,ct=wt.__version===void 0||j===!0,ft=X.dataReady,bt=w(y,it);if(y.isDepthTexture)Ct=_(y.format===Wr,y.type),ct&&(U?e.texStorage2D(i.TEXTURE_2D,1,Ct,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,pt,It,null));else if(y.isDataTexture)if($t.length>0){U&&ct&&e.texStorage2D(i.TEXTURE_2D,bt,Ct,$t[0].width,$t[0].height);for(let rt=0,Q=$t.length;rt<Q;rt++)mt=$t[rt],U?ft&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,pt,It,mt.data):e.texImage2D(i.TEXTURE_2D,rt,Ct,mt.width,mt.height,0,pt,It,mt.data);y.generateMipmaps=!1}else U?(ct&&e.texStorage2D(i.TEXTURE_2D,bt,Ct,it.width,it.height),ft&&qt(y,it,pt,It)):e.texImage2D(i.TEXTURE_2D,0,Ct,it.width,it.height,0,pt,It,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Ct,$t[0].width,$t[0].height,it.depth);for(let rt=0,Q=$t.length;rt<Q;rt++)if(mt=$t[rt],y.format!==Un)if(pt!==null)if(U){if(ft)if(y.layerUpdates.size>0){const At=Qu(mt.width,mt.height,y.format,y.type);for(const Yt of y.layerUpdates){const Me=mt.data.subarray(Yt*At/mt.data.BYTES_PER_ELEMENT,(Yt+1)*At/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Yt,mt.width,mt.height,1,pt,Me)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,it.depth,pt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,Ct,mt.width,mt.height,it.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,it.depth,pt,It,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,Ct,mt.width,mt.height,it.depth,0,pt,It,mt.data)}else{U&&ct&&e.texStorage2D(i.TEXTURE_2D,bt,Ct,$t[0].width,$t[0].height);for(let rt=0,Q=$t.length;rt<Q;rt++)mt=$t[rt],y.format!==Un?pt!==null?U?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ft&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,pt,It,mt.data):e.texImage2D(i.TEXTURE_2D,rt,Ct,mt.width,mt.height,0,pt,It,mt.data)}else if(y.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Ct,it.width,it.height,it.depth),ft)if(y.layerUpdates.size>0){const rt=Qu(it.width,it.height,y.format,y.type);for(const Q of y.layerUpdates){const At=it.data.subarray(Q*rt/it.data.BYTES_PER_ELEMENT,(Q+1)*rt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,it.width,it.height,1,pt,It,At)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,pt,It,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,it.width,it.height,it.depth,0,pt,It,it.data);else if(y.isData3DTexture)U?(ct&&e.texStorage3D(i.TEXTURE_3D,bt,Ct,it.width,it.height,it.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,pt,It,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,it.width,it.height,it.depth,0,pt,It,it.data);else if(y.isFramebufferTexture){if(ct)if(U)e.texStorage2D(i.TEXTURE_2D,bt,Ct,it.width,it.height);else{let rt=it.width,Q=it.height;for(let At=0;At<bt;At++)e.texImage2D(i.TEXTURE_2D,At,Ct,rt,Q,0,pt,It,null),rt>>=1,Q>>=1}}else if($t.length>0){if(U&&ct){const rt=Ht($t[0]);e.texStorage2D(i.TEXTURE_2D,bt,Ct,rt.width,rt.height)}for(let rt=0,Q=$t.length;rt<Q;rt++)mt=$t[rt],U?ft&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt,It,mt):e.texImage2D(i.TEXTURE_2D,rt,Ct,pt,It,mt);y.generateMipmaps=!1}else if(U){if(ct){const rt=Ht(it);e.texStorage2D(i.TEXTURE_2D,bt,Ct,rt.width,rt.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,It,it)}else e.texImage2D(i.TEXTURE_2D,0,Ct,pt,It,it);g(y)&&p(N),wt.__version=X.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function tt(R,y,A){if(y.image.length!==6)return;const N=Ut(R,y),j=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+A);const X=n.get(j);if(j.version!==X.__version||N===!0){e.activeTexture(i.TEXTURE0+A);const wt=le.getPrimaries(le.workingColorSpace),ot=y.colorSpace===bi?null:le.getPrimaries(y.colorSpace),yt=y.colorSpace===bi||wt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Et=y.isCompressedTexture||y.image[0].isCompressedTexture,it=y.image[0]&&y.image[0].isDataTexture,pt=[];for(let Q=0;Q<6;Q++)!Et&&!it?pt[Q]=x(y.image[Q],!0,s.maxCubemapSize):pt[Q]=it?y.image[Q].image:y.image[Q],pt[Q]=Wt(y,pt[Q]);const It=pt[0],Ct=r.convert(y.format,y.colorSpace),mt=r.convert(y.type),$t=v(y.internalFormat,Ct,mt,y.colorSpace),U=y.isVideoTexture!==!0,ct=X.__version===void 0||N===!0,ft=j.dataReady;let bt=w(y,It);Ft(i.TEXTURE_CUBE_MAP,y);let rt;if(Et){U&&ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,$t,It.width,It.height);for(let Q=0;Q<6;Q++){rt=pt[Q].mipmaps;for(let At=0;At<rt.length;At++){const Yt=rt[At];y.format!==Un?Ct!==null?U?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,0,0,Yt.width,Yt.height,Ct,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,$t,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,0,0,Yt.width,Yt.height,Ct,mt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At,$t,Yt.width,Yt.height,0,Ct,mt,Yt.data)}}}else{if(rt=y.mipmaps,U&&ct){rt.length>0&&bt++;const Q=Ht(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,$t,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(it){U?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,pt[Q].width,pt[Q].height,Ct,mt,pt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,pt[Q].width,pt[Q].height,0,Ct,mt,pt[Q].data);for(let At=0;At<rt.length;At++){const Me=rt[At].image[Q].image;U?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,0,0,Me.width,Me.height,Ct,mt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,$t,Me.width,Me.height,0,Ct,mt,Me.data)}}else{U?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ct,mt,pt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,$t,Ct,mt,pt[Q]);for(let At=0;At<rt.length;At++){const Yt=rt[At];U?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,0,0,Ct,mt,Yt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,At+1,$t,Ct,mt,Yt.image[Q])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),X.__version=j.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function _t(R,y,A,N,j,X){const wt=r.convert(A.format,A.colorSpace),ot=r.convert(A.type),yt=v(A.internalFormat,wt,ot,A.colorSpace),Et=n.get(y),it=n.get(A);if(it.__renderTarget=y,!Et.__hasExternalTextures){const pt=Math.max(1,y.width>>X),It=Math.max(1,y.height>>X);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,X,yt,pt,It,y.depth,0,wt,ot,null):e.texImage2D(j,X,yt,pt,It,0,wt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),st(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,j,it.__webglTexture,0,ut(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,j,it.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,y,A){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){const N=y.depthTexture,j=N&&N.isDepthTexture?N.type:null,X=_(y.stencilBuffer,j),wt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=ut(y);st(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,X,y.width,y.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,X,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,X,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{const N=y.textures;for(let j=0;j<N.length;j++){const X=N[j],wt=r.convert(X.format,X.colorSpace),ot=r.convert(X.type),yt=v(X.internalFormat,wt,ot,X.colorSpace),Et=ut(y);A&&st(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,yt,y.width,y.height):st(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,yt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,yt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const N=n.get(y.depthTexture);N.__renderTarget=y,(!N.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);const j=N.__webglTexture,X=ut(y);if(y.depthTexture.format===Gr)st(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(y.depthTexture.format===Wr)st(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Gt(R){const y=n.get(R),A=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const N=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),N){const j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,N.removeEventListener("dispose",j)};N.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=N}if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(A)throw new Error("target.depthTexture not supported in Cube render targets");const N=R.texture.mipmaps;N&&N.length>0?St(y.__webglFramebuffer[0],R):St(y.__webglFramebuffer,R)}else if(A){y.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[N]),y.__webglDepthbuffer[N]===void 0)y.__webglDepthbuffer[N]=i.createRenderbuffer(),Lt(y.__webglDepthbuffer[N],R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}else{const N=R.texture.mipmaps;if(N&&N.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Lt(y.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(R,y,A){const N=n.get(R);y!==void 0&&_t(N.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),A!==void 0&&Gt(R)}function L(R){const y=R.texture,A=n.get(R),N=n.get(y);R.addEventListener("dispose",C);const j=R.textures,X=R.isWebGLCubeRenderTarget===!0,wt=j.length>1;if(wt||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=y.version,a.memory.textures++),X){A.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0){A.__webglFramebuffer[ot]=[];for(let yt=0;yt<y.mipmaps.length;yt++)A.__webglFramebuffer[ot][yt]=i.createFramebuffer()}else A.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){A.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)A.__webglFramebuffer[ot]=i.createFramebuffer()}else A.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ot=0,yt=j.length;ot<yt;ot++){const Et=n.get(j[ot]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&st(R)===!1){A.__webglMultisampledFramebuffer=i.createFramebuffer(),A.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let ot=0;ot<j.length;ot++){const yt=j[ot];A.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,A.__webglColorRenderbuffer[ot]);const Et=r.convert(yt.format,yt.colorSpace),it=r.convert(yt.type),pt=v(yt.internalFormat,Et,it,yt.colorSpace,R.isXRRenderTarget===!0),It=ut(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,pt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,A.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(A.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(A.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0)for(let yt=0;yt<y.mipmaps.length;yt++)_t(A.__webglFramebuffer[ot][yt],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,yt);else _t(A.__webglFramebuffer[ot],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ot=0,yt=j.length;ot<yt;ot++){const Et=j[ot],it=n.get(Et);let pt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,it.__webglTexture),Ft(pt,Et),_t(A.__webglFramebuffer,R,Et,i.COLOR_ATTACHMENT0+ot,pt,0),g(Et)&&p(pt)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,N.__webglTexture),Ft(ot,y),y.mipmaps&&y.mipmaps.length>0)for(let yt=0;yt<y.mipmaps.length;yt++)_t(A.__webglFramebuffer[yt],R,y,i.COLOR_ATTACHMENT0,ot,yt);else _t(A.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,ot,0);g(y)&&p(ot),e.unbindTexture()}R.depthBuffer&&Gt(R)}function et(R){const y=R.textures;for(let A=0,N=y.length;A<N;A++){const j=y[A];if(g(j)){const X=M(R),wt=n.get(j).__webglTexture;e.bindTexture(X,wt),p(X),e.unbindTexture()}}}const J=[],$=[];function Z(R){if(R.samples>0){if(st(R)===!1){const y=R.textures,A=R.width,N=R.height;let j=i.COLOR_BUFFER_BIT;const X=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),ot=y.length>1;if(ot)for(let Et=0;Et<y.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);const yt=R.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Et=0;Et<y.length;Et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]);const it=n.get(y[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,A,N,0,0,A,N,j,i.NEAREST),c===!0&&(J.length=0,$.length=0,J.push(i.COLOR_ATTACHMENT0+Et),R.depthBuffer&&R.resolveDepthBuffer===!1&&(J.push(X),$.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Et=0;Et<y.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Et]);const it=n.get(y[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ut(R){return Math.min(s.maxSamples,R.samples)}function st(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function dt(R){const y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Wt(R,y){const A=R.colorSpace,N=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||A!==Gs&&A!==bi&&(le.getTransfer(A)===fe?(N!==Un||j!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",A)),y}function Ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=z,this.setTexture2D=H,this.setTexture2DArray=W,this.setTexture3D=K,this.setTextureCube=O,this.rebindTextures=Jt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=st}function W2(i,t){function e(n,s=bi){let r;const a=le.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gf)return i.BYTE;if(n===xf)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===ea)return i.HALF_FLOAT;if(n===Mf)return i.ALPHA;if(n===yf)return i.RGB;if(n===Un)return i.RGBA;if(n===Gr)return i.DEPTH_COMPONENT;if(n===Wr)return i.DEPTH_STENCIL;if(n===na)return i.RED;if(n===eh)return i.RED_INTEGER;if(n===bf)return i.RG;if(n===nh)return i.RG_INTEGER;if(n===ih)return i.RGBA_INTEGER;if(n===Ja||n===Qa||n===to||n===eo)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kc||n===Jc||n===Qc||n===tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===nl)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===al||n===ol||n===cl||n===ll||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===_l||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vl)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===bl||n===Sl||n===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q2=`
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

}`;class Y2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new zf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new sn({vertexShader:X2,fragmentShader:q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z2 extends Ys{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new Y2,p={},M=e.getContextAttributes();let v=null,_=null;const w=[],T=[],C=new lt;let I=null;const S=new In;S.viewport=new Le;const b=new In;b.viewport=new Le;const P=[S,b],z=new px;let B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=w[Y];return tt===void 0&&(tt=new jo,w[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=w[Y];return tt===void 0&&(tt=new jo,w[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=w[Y];return tt===void 0&&(tt=new jo,w[Y]=tt),tt.getHandSpace()};function H(Y){const tt=T.indexOf(Y.inputSource);if(tt===-1)return;const _t=w[tt];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,l||a),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<w.length;Y++){const tt=T[Y];tt!==null&&(T[Y]=null,w[Y].disconnect(tt))}B=null,q=null,g.reset();for(const Y in p)delete p[Y];t.setRenderTarget(v),f=null,u=null,d=null,s=null,_=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Lt=null,St=null;M.depth&&(St=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=M.stencil?Wr:Gr,Lt=M.stencil?Vr:$i);const Gt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new ji(u.textureWidth,u.textureHeight,{format:Un,type:Zn,depthTexture:new kf(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ji(f.framebufferWidth,f.framebufferHeight,{format:Un,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Y){for(let tt=0;tt<Y.removed.length;tt++){const _t=Y.removed[tt],Lt=T.indexOf(_t);Lt>=0&&(T[Lt]=null,w[Lt].disconnect(_t))}for(let tt=0;tt<Y.added.length;tt++){const _t=Y.added[tt];let Lt=T.indexOf(_t);if(Lt===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=T.length){T.push(_t),Lt=Gt;break}else if(T[Gt]===null){T[Gt]=_t,Lt=Gt;break}if(Lt===-1)break}const St=w[Lt];St&&St.connect(_t)}}const O=new D,nt=new D;function ht(Y,tt,_t){O.setFromMatrixPosition(tt.matrixWorld),nt.setFromMatrixPosition(_t.matrixWorld);const Lt=O.distanceTo(nt),St=tt.projectionMatrix.elements,Gt=_t.projectionMatrix.elements,Jt=St[14]/(St[10]-1),L=St[14]/(St[10]+1),et=(St[9]+1)/St[5],J=(St[9]-1)/St[5],$=(St[8]-1)/St[0],Z=(Gt[8]+1)/Gt[0],ut=Jt*$,st=Jt*Z,dt=Lt/(-$+Z),Wt=dt*-$;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Wt),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),St[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Ht=Jt+dt,R=L+dt,y=ut-Wt,A=st+(Lt-Wt),N=et*L/R*Ht,j=J*L/R*Ht;Y.projectionMatrix.makePerspective(y,A,N,j,Ht,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function xt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let tt=Y.near,_t=Y.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),z.near=b.near=S.near=tt,z.far=b.far=S.far=_t,(B!==z.near||q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),B=z.near,q=z.far),z.layers.mask=Y.layers.mask|6,S.layers.mask=z.layers.mask&3,b.layers.mask=z.layers.mask&5;const Lt=Y.parent,St=z.cameras;xt(z,Lt);for(let Gt=0;Gt<St.length;Gt++)xt(St[Gt],Lt);St.length===2?ht(z,S,b):z.projectionMatrix.copy(S.projectionMatrix),Ft(Y,z,Lt)};function Ft(Y,tt,_t){_t===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Xr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(Y){return p[Y]};let Ut=null;function Kt(Y,tt){if(h=tt.getViewerPose(l||a),m=tt,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Lt=!1;_t.length!==z.cameras.length&&(z.cameras.length=0,Lt=!0);for(let L=0;L<_t.length;L++){const et=_t[L];let J=null;if(f!==null)J=f.getViewport(et);else{const Z=d.getViewSubImage(u,et);J=Z.viewport,L===0&&(t.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(_))}let $=P[L];$===void 0&&($=new In,$.layers.enable(L),$.viewport=new Le,P[L]=$),$.matrix.fromArray(et.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(et.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(J.x,J.y,J.width,J.height),L===0&&(z.matrix.copy($.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Lt===!0&&z.cameras.push($)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const L=d.getDepthInformation(_t[0]);L&&L.isValid&&L.texture&&g.init(L,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let L=0;L<_t.length;L++){const et=_t[L].camera;if(et){let J=p[et];J||(J=new zf,p[et]=J);const $=d.getCameraImage(et);J.sourceTexture=$}}}}for(let _t=0;_t<w.length;_t++){const Lt=T[_t],St=w[_t];Lt!==null&&St!==void 0&&St.update(Lt,tt,l||a)}Ut&&Ut(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}const qt=new Zf;qt.setAnimationLoop(Kt),this.setAnimationLoop=function(Y){Ut=Y},this.dispose=function(){}}}const Fi=new kn,$2=new ge;function j2(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Rf(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,M,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,_=M.envMapRotation;v&&(g.envMap.value=v,Fi.copy(_),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),g.envMapRotation.value.setFromMatrix4($2.makeRotationFromEuler(Fi)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K2(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(m(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",g));const w=v.program;n.updateUBOMapping(M,w);const T=t.render.frame;r[M.id]!==T&&(u(M),r[M.id]=T)}function h(M){const v=d();M.__bindingPointIndex=v;const _=i.createBuffer(),w=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const v=s[M.id],_=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,C=_.length;T<C;T++){const I=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,b=I.length;S<b;S++){const P=I[S];if(f(P,T,S,w)===!0){const z=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let H=0;H<B.length;H++){const W=B[H],K=x(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,z+q,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,q),q+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,w){const T=M.value,C=v+"_"+_;if(w[C]===void 0)return typeof T=="number"||typeof T=="boolean"?w[C]=T:w[C]=T.clone(),!0;{const I=w[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return w[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function m(M){const v=M.uniforms;let _=0;const w=16;for(let C=0,I=v.length;C<I;C++){const S=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,P=S.length;b<P;b++){const z=S[b],B=Array.isArray(z.value)?z.value:[z.value];for(let q=0,H=B.length;q<H;q++){const W=B[q],K=x(W),O=_%w,nt=O%K.boundary,ht=O+nt;_+=nt,ht!==0&&w-ht<K.storage&&(_+=w-ht),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=K.storage}}}const T=_%w;return T>0&&(_+=w-T),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function g(M){const v=M.target;v.removeEventListener("dispose",g);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class J2{constructor(t={}){const{canvas:e=$g(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=tn;let T=0,C=0,I=null,S=-1,b=null;const P=new Le,z=new Le;let B=null;const q=new Dt(0);let H=0,W=e.width,K=e.height,O=1,nt=null,ht=null;const xt=new Le(0,0,W,K),Ft=new Le(0,0,W,K);let Ut=!1;const Kt=new uh;let qt=!1,Y=!1;const tt=new ge,_t=new D,Lt=new Le,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function Jt(){return I===null?O:1}let L=n;function et(E,k){return e.getContext(E,k)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jl}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),L===null){const k="webgl2";if(L=et(k,E),L===null)throw et(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,$,Z,ut,st,dt,Wt,Ht,R,y,A,N,j,X,wt,ot,yt,Et,it,pt,It,Ct,mt,$t;function U(){J=new cM(L),J.init(),Ct=new W2(L,J),$=new eM(L,J,t,Ct),Z=new V2(L,J),$.reversedDepthBuffer&&u&&Z.buffers.depth.setReversed(!0),ut=new uM(L),st=new R2,dt=new G2(L,J,Z,st,$,Ct,ut),Wt=new iM(_),Ht=new oM(_),R=new xx(L),mt=new Q_(L,R),y=new lM(L,R,ut,mt),A=new fM(L,y,R,ut),it=new dM(L,$,dt),ot=new nM(st),N=new C2(_,Wt,Ht,J,$,mt,ot),j=new j2(_,st),X=new L2,wt=new N2(J),Et=new J_(_,Wt,Ht,Z,A,f,c),yt=new B2(_,A,$),$t=new K2(L,ut,$,Z),pt=new tM(L,J,ut),It=new hM(L,J,ut),ut.programs=N.programs,_.capabilities=$,_.extensions=J,_.properties=st,_.renderLists=X,_.shadowMap=yt,_.state=Z,_.info=ut}U();const ct=new Z2(_,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(W,K,!1))},this.getSize=function(E){return E.set(W,K)},this.setSize=function(E,k,V=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,K=k,e.width=Math.floor(E*O),e.height=Math.floor(k*O),V===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(W*O,K*O).floor()},this.setDrawingBufferSize=function(E,k,V){W=E,K=k,O=V,e.width=Math.floor(E*V),e.height=Math.floor(k*V),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,k,V,G){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,k,V,G),Z.viewport(P.copy(xt).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(Ft)},this.setScissor=function(E,k,V,G){E.isVector4?Ft.set(E.x,E.y,E.z,E.w):Ft.set(E,k,V,G),Z.scissor(z.copy(Ft).multiplyScalar(O).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(E){Z.setScissorTest(Ut=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,V=!0){let G=0;if(E){let F=!1;if(I!==null){const at=I.texture.format;F=at===ih||at===nh||at===eh}if(F){const at=I.texture.type,vt=at===Zn||at===$i||at===Hr||at===Vr||at===Ql||at===th,Tt=Et.getClearColor(),Mt=Et.getClearAlpha(),Ot=Tt.r,Vt=Tt.g,kt=Tt.b;vt?(m[0]=Ot,m[1]=Vt,m[2]=kt,m[3]=Mt,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Ot,x[1]=Vt,x[2]=kt,x[3]=Mt,L.clearBufferiv(L.COLOR,0,x))}else G|=L.COLOR_BUFFER_BIT}k&&(G|=L.DEPTH_BUFFER_BIT),V&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Et.dispose(),X.dispose(),wt.dispose(),st.dispose(),Wt.dispose(),Ht.dispose(),A.dispose(),mt.dispose(),$t.dispose(),N.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",zn),ct.removeEventListener("sessionend",Mh),Li.stop()};function ft(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=ut.autoReset,k=yt.enabled,V=yt.autoUpdate,G=yt.needsUpdate,F=yt.type;U(),ut.autoReset=E,yt.enabled=k,yt.autoUpdate=V,yt.needsUpdate=G,yt.type=F}function rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Q(E){const k=E.target;k.removeEventListener("dispose",Q),At(k)}function At(E){Yt(E),st.remove(E)}function Yt(E){const k=st.get(E).programs;k!==void 0&&(k.forEach(function(V){N.releaseProgram(V)}),E.isShaderMaterial&&N.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,V,G,F,at){k===null&&(k=St);const vt=F.isMesh&&F.matrixWorld.determinant()<0,Tt=_p(E,k,V,G,F);Z.setMaterial(G,vt);let Mt=V.index,Ot=1;if(G.wireframe===!0){if(Mt=y.getWireframeAttribute(V),Mt===void 0)return;Ot=2}const Vt=V.drawRange,kt=V.attributes.position;let ne=Vt.start*Ot,de=(Vt.start+Vt.count)*Ot;at!==null&&(ne=Math.max(ne,at.start*Ot),de=Math.min(de,(at.start+at.count)*Ot)),Mt!==null?(ne=Math.max(ne,0),de=Math.min(de,Mt.count)):kt!=null&&(ne=Math.max(ne,0),de=Math.min(de,kt.count));const Pe=de-ne;if(Pe<0||Pe===1/0)return;mt.setup(F,G,Tt,V,Mt);let ye,xe=pt;if(Mt!==null&&(ye=R.get(Mt),xe=It,xe.setIndex(ye)),F.isMesh)G.wireframe===!0?(Z.setLineWidth(G.wireframeLinewidth*Jt()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(F.isLine){let Nt=G.linewidth;Nt===void 0&&(Nt=1),Z.setLineWidth(Nt*Jt()),F.isLineSegments?xe.setMode(L.LINES):F.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else F.isPoints?xe.setMode(L.POINTS):F.isSprite&&xe.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))xe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Nt=F._multiDrawStarts,Ee=F._multiDrawCounts,oe=F._multiDrawCount,hn=Mt?R.get(Mt).bytesPerElement:1,es=st.get(G).currentProgram.getUniforms();for(let un=0;un<oe;un++)es.setValue(L,"_gl_DrawID",un),xe.render(Nt[un]/hn,Ee[un])}else if(F.isInstancedMesh)xe.renderInstances(ne,Pe,F.count);else if(V.isInstancedBufferGeometry){const Nt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ee=Math.min(V.instanceCount,Nt);xe.renderInstances(ne,Pe,Ee)}else xe.render(ne,Pe)};function Me(E,k,V){E.transparent===!0&&E.side===nn&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,aa(E,k,V),E.side=Ri,E.needsUpdate=!0,aa(E,k,V),E.side=nn):aa(E,k,V)}this.compile=function(E,k,V=null){V===null&&(V=E),p=wt.get(V),p.init(k),v.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==V&&E.traverseVisible(function(F){F.isLight&&F.layers.test(k.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const G=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const at=F.material;if(at)if(Array.isArray(at))for(let vt=0;vt<at.length;vt++){const Tt=at[vt];Me(Tt,V,F),G.add(Tt)}else Me(at,V,F),G.add(at)}),p=v.pop(),G},this.compileAsync=function(E,k,V=null){const G=this.compile(E,k,V);return new Promise(F=>{function at(){if(G.forEach(function(vt){st.get(vt).currentProgram.isReady()&&G.delete(vt)}),G.size===0){F(E);return}setTimeout(at,10)}J.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let he=null;function jn(E){he&&he(E)}function zn(){Li.stop()}function Mh(){Li.start()}const Li=new Zf;Li.setAnimationLoop(jn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(E){he=E,ct.setAnimationLoop(E),E===null?Li.stop():Li.start()},ct.addEventListener("sessionstart",zn),ct.addEventListener("sessionend",Mh),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,k,I),p=wt.get(E,v.length),p.init(k),v.push(p),tt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Kt.setFromProjectionMatrix(tt,qn,k.reversedDepth),Y=this.localClippingEnabled,qt=ot.init(this.clippingPlanes,Y),g=X.get(E,M.length),g.init(),M.push(g),ct.enabled===!0&&ct.isPresenting===!0){const at=_.xr.getDepthSensingMesh();at!==null&&So(at,k,-1/0,_.sortObjects)}So(E,k,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(nt,ht),Gt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Gt&&Et.addToRenderList(g,E),this.info.render.frame++,qt===!0&&ot.beginShadows();const V=p.state.shadowsArray;yt.render(V,E,k),qt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,F=g.transmissive;if(p.setupLights(),k.isArrayCamera){const at=k.cameras;if(F.length>0)for(let vt=0,Tt=at.length;vt<Tt;vt++){const Mt=at[vt];bh(G,F,E,Mt)}Gt&&Et.render(E);for(let vt=0,Tt=at.length;vt<Tt;vt++){const Mt=at[vt];yh(g,E,Mt,Mt.viewport)}}else F.length>0&&bh(G,F,E,k),Gt&&Et.render(E),yh(g,E,k);I!==null&&C===0&&(dt.updateMultisampleRenderTarget(I),dt.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(_,E,k),mt.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],qt===!0&&ot.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function So(E,k,V,G){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Kt.intersectsSprite(E)){G&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(tt);const vt=A.update(E),Tt=E.material;Tt.visible&&g.push(E,vt,Tt,V,Lt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Kt.intersectsObject(E))){const vt=A.update(E),Tt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Lt.copy(vt.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(tt)),Array.isArray(Tt)){const Mt=vt.groups;for(let Ot=0,Vt=Mt.length;Ot<Vt;Ot++){const kt=Mt[Ot],ne=Tt[kt.materialIndex];ne&&ne.visible&&g.push(E,vt,ne,V,Lt.z,kt)}}else Tt.visible&&g.push(E,vt,Tt,V,Lt.z,null)}}const at=E.children;for(let vt=0,Tt=at.length;vt<Tt;vt++)So(at[vt],k,V,G)}function yh(E,k,V,G){const F=E.opaque,at=E.transmissive,vt=E.transparent;p.setupLightsView(V),qt===!0&&ot.setGlobalState(_.clippingPlanes,V),G&&Z.viewport(P.copy(G)),F.length>0&&ra(F,k,V),at.length>0&&ra(at,k,V),vt.length>0&&ra(vt,k,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function bh(E,k,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new ji(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?ea:Zn,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const at=p.state.transmissionRenderTarget[G.id],vt=G.viewport||P;at.setSize(vt.z*_.transmissionResolutionScale,vt.w*_.transmissionResolutionScale);const Tt=_.getRenderTarget(),Mt=_.getActiveCubeFace(),Ot=_.getActiveMipmapLevel();_.setRenderTarget(at),_.getClearColor(q),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Gt&&Et.render(V);const Vt=_.toneMapping;_.toneMapping=Ci;const kt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),qt===!0&&ot.setGlobalState(_.clippingPlanes,G),ra(E,V,G),dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at),J.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let de=0,Pe=k.length;de<Pe;de++){const ye=k[de],xe=ye.object,Nt=ye.geometry,Ee=ye.material,oe=ye.group;if(Ee.side===nn&&xe.layers.test(G.layers)){const hn=Ee.side;Ee.side=cn,Ee.needsUpdate=!0,Sh(xe,V,G,Nt,Ee,oe),Ee.side=hn,Ee.needsUpdate=!0,ne=!0}}ne===!0&&(dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at))}_.setRenderTarget(Tt,Mt,Ot),_.setClearColor(q,H),kt!==void 0&&(G.viewport=kt),_.toneMapping=Vt}function ra(E,k,V){const G=k.isScene===!0?k.overrideMaterial:null;for(let F=0,at=E.length;F<at;F++){const vt=E[F],Tt=vt.object,Mt=vt.geometry,Ot=vt.group;let Vt=vt.material;Vt.allowOverride===!0&&G!==null&&(Vt=G),Tt.layers.test(V.layers)&&Sh(Tt,k,V,Mt,Vt,Ot)}}function Sh(E,k,V,G,F,at){E.onBeforeRender(_,k,V,G,F,at),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,k,V,G,E,at),F.transparent===!0&&F.side===nn&&F.forceSinglePass===!1?(F.side=cn,F.needsUpdate=!0,_.renderBufferDirect(V,k,G,F,E,at),F.side=Ri,F.needsUpdate=!0,_.renderBufferDirect(V,k,G,F,E,at),F.side=nn):_.renderBufferDirect(V,k,G,F,E,at),E.onAfterRender(_,k,V,G,F,at)}function aa(E,k,V){k.isScene!==!0&&(k=St);const G=st.get(E),F=p.state.lights,at=p.state.shadowsArray,vt=F.state.version,Tt=N.getParameters(E,F.state,at,k,V),Mt=N.getProgramCacheKey(Tt);let Ot=G.programs;G.environment=E.isMeshStandardMaterial?k.environment:null,G.fog=k.fog,G.envMap=(E.isMeshStandardMaterial?Ht:Wt).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",Q),Ot=new Map,G.programs=Ot);let Vt=Ot.get(Mt);if(Vt!==void 0){if(G.currentProgram===Vt&&G.lightsStateVersion===vt)return Eh(E,Tt),Vt}else Tt.uniforms=N.getUniforms(E),E.onBeforeCompile(Tt,_),Vt=N.acquireProgram(Tt,Mt),Ot.set(Mt,Vt),G.uniforms=Tt.uniforms;const kt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=ot.uniform),Eh(E,Tt),G.needsLights=yp(E),G.lightsStateVersion=vt,G.needsLights&&(kt.ambientLightColor.value=F.state.ambient,kt.lightProbe.value=F.state.probe,kt.directionalLights.value=F.state.directional,kt.directionalLightShadows.value=F.state.directionalShadow,kt.spotLights.value=F.state.spot,kt.spotLightShadows.value=F.state.spotShadow,kt.rectAreaLights.value=F.state.rectArea,kt.ltc_1.value=F.state.rectAreaLTC1,kt.ltc_2.value=F.state.rectAreaLTC2,kt.pointLights.value=F.state.point,kt.pointLightShadows.value=F.state.pointShadow,kt.hemisphereLights.value=F.state.hemi,kt.directionalShadowMap.value=F.state.directionalShadowMap,kt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,kt.spotShadowMap.value=F.state.spotShadowMap,kt.spotLightMatrix.value=F.state.spotLightMatrix,kt.spotLightMap.value=F.state.spotLightMap,kt.pointShadowMap.value=F.state.pointShadowMap,kt.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Vt,G.uniformsList=null,Vt}function wh(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=io.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Eh(E,k){const V=st.get(E);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function _p(E,k,V,G,F){k.isScene!==!0&&(k=St),dt.resetTextureUnits();const at=k.fog,vt=G.isMeshStandardMaterial?k.environment:null,Tt=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Gs,Mt=(G.isMeshStandardMaterial?Ht:Wt).get(G.envMap||vt),Ot=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Vt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),kt=!!V.morphAttributes.position,ne=!!V.morphAttributes.normal,de=!!V.morphAttributes.color;let Pe=Ci;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Pe=_.toneMapping);const ye=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xe=ye!==void 0?ye.length:0,Nt=st.get(G),Ee=p.state.lights;if(qt===!0&&(Y===!0||E!==b)){const je=E===b&&G.id===S;ot.setState(G,E,je)}let oe=!1;G.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ee.state.version||Nt.outputColorSpace!==Tt||F.isBatchedMesh&&Nt.batching===!1||!F.isBatchedMesh&&Nt.batching===!0||F.isBatchedMesh&&Nt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Nt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Nt.instancing===!1||!F.isInstancedMesh&&Nt.instancing===!0||F.isSkinnedMesh&&Nt.skinning===!1||!F.isSkinnedMesh&&Nt.skinning===!0||F.isInstancedMesh&&Nt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Nt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Nt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Nt.instancingMorph===!1&&F.morphTexture!==null||Nt.envMap!==Mt||G.fog===!0&&Nt.fog!==at||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ot.numPlanes||Nt.numIntersection!==ot.numIntersection)||Nt.vertexAlphas!==Ot||Nt.vertexTangents!==Vt||Nt.morphTargets!==kt||Nt.morphNormals!==ne||Nt.morphColors!==de||Nt.toneMapping!==Pe||Nt.morphTargetsCount!==xe)&&(oe=!0):(oe=!0,Nt.__version=G.version);let hn=Nt.currentProgram;oe===!0&&(hn=aa(G,k,F));let es=!1,un=!1,Js=!1;const Te=hn.getUniforms(),bn=Nt.uniforms;if(Z.useProgram(hn.program)&&(es=!0,un=!0,Js=!0),G.id!==S&&(S=G.id,un=!0),es||b!==E){Z.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Te.setValue(L,"projectionMatrix",E.projectionMatrix),Te.setValue(L,"viewMatrix",E.matrixWorldInverse);const an=Te.map.cameraPosition;an!==void 0&&an.setValue(L,_t.setFromMatrixPosition(E.matrixWorld)),$.logarithmicDepthBuffer&&Te.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Te.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,un=!0,Js=!0)}if(F.isSkinnedMesh){Te.setOptional(L,F,"bindMatrix"),Te.setOptional(L,F,"bindMatrixInverse");const je=F.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Te.setValue(L,"boneTexture",je.boneTexture,dt))}F.isBatchedMesh&&(Te.setOptional(L,F,"batchingTexture"),Te.setValue(L,"batchingTexture",F._matricesTexture,dt),Te.setOptional(L,F,"batchingIdTexture"),Te.setValue(L,"batchingIdTexture",F._indirectTexture,dt),Te.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&Te.setValue(L,"batchingColorTexture",F._colorsTexture,dt));const Sn=V.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&it.update(F,V,hn),(un||Nt.receiveShadow!==F.receiveShadow)&&(Nt.receiveShadow=F.receiveShadow,Te.setValue(L,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(bn.envMap.value=Mt,bn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&k.environment!==null&&(bn.envMapIntensity.value=k.environmentIntensity),un&&(Te.setValue(L,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&Mp(bn,Js),at&&G.fog===!0&&j.refreshFogUniforms(bn,at),j.refreshMaterialUniforms(bn,G,O,K,p.state.transmissionRenderTarget[E.id]),io.upload(L,wh(Nt),bn,dt)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(io.upload(L,wh(Nt),bn,dt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Te.setValue(L,"center",F.center),Te.setValue(L,"modelViewMatrix",F.modelViewMatrix),Te.setValue(L,"normalMatrix",F.normalMatrix),Te.setValue(L,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const je=G.uniformsGroups;for(let an=0,wo=je.length;an<wo;an++){const Ii=je[an];$t.update(Ii,hn),$t.bind(Ii,hn)}}return hn}function Mp(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function yp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,k,V){const G=st.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),st.get(E.texture).__webglTexture=k,st.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const V=st.get(E);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0};const bp=L.createFramebuffer();this.setRenderTarget=function(E,k=0,V=0){I=E,T=k,C=V;let G=!0,F=null,at=!1,vt=!1;if(E){const Mt=st.get(E);if(Mt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(L.FRAMEBUFFER,null),G=!1;else if(Mt.__webglFramebuffer===void 0)dt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)dt.rebindTextures(E,st.get(E.texture).__webglTexture,st.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const kt=E.depthTexture;if(Mt.__boundDepthTexture!==kt){if(kt!==null&&st.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(E)}}const Ot=E.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(vt=!0);const Vt=st.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[k])?F=Vt[k][V]:F=Vt[k],at=!0):E.samples>0&&dt.useMultisampledRTT(E)===!1?F=st.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?F=Vt[V]:F=Vt,P.copy(E.viewport),z.copy(E.scissor),B=E.scissorTest}else P.copy(xt).multiplyScalar(O).floor(),z.copy(Ft).multiplyScalar(O).floor(),B=Ut;if(V!==0&&(F=bp),Z.bindFramebuffer(L.FRAMEBUFFER,F)&&G&&Z.drawBuffers(E,F),Z.viewport(P),Z.scissor(z),Z.setScissorTest(B),at){const Mt=st.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,V)}else if(vt){const Mt=k;for(let Ot=0;Ot<E.textures.length;Ot++){const Vt=st.get(E.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,Vt.__webglTexture,V,Mt)}}else if(E!==null&&V!==0){const Mt=st.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(E,k,V,G,F,at,vt,Tt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Mt=Mt[vt]),Mt){Z.bindFramebuffer(L.FRAMEBUFFER,Mt);try{const Ot=E.textures[Tt],Vt=Ot.format,kt=Ot.type;if(!$.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-G&&V>=0&&V<=E.height-F&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(k,V,G,F,Ct.convert(Vt),Ct.convert(kt),at))}finally{const Ot=I!==null?st.get(I).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,k,V,G,F,at,vt,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Mt=Mt[vt]),Mt)if(k>=0&&k<=E.width-G&&V>=0&&V<=E.height-F){Z.bindFramebuffer(L.FRAMEBUFFER,Mt);const Ot=E.textures[Tt],Vt=Ot.format,kt=Ot.type;if(!$.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.bufferData(L.PIXEL_PACK_BUFFER,at.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(k,V,G,F,Ct.convert(Vt),Ct.convert(kt),0);const de=I!==null?st.get(I).__webglFramebuffer:null;Z.bindFramebuffer(L.FRAMEBUFFER,de);const Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await jg(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,at),L.deleteBuffer(ne),L.deleteSync(Pe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,V=0){const G=Math.pow(2,-V),F=Math.floor(E.image.width*G),at=Math.floor(E.image.height*G),vt=k!==null?k.x:0,Tt=k!==null?k.y:0;dt.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,vt,Tt,F,at),Z.unbindTexture()};const Sp=L.createFramebuffer(),wp=L.createFramebuffer();this.copyTextureToTexture=function(E,k,V=null,G=null,F=0,at=null){at===null&&(F!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=F,F=0):at=0);let vt,Tt,Mt,Ot,Vt,kt,ne,de,Pe;const ye=E.isCompressedTexture?E.mipmaps[at]:E.image;if(V!==null)vt=V.max.x-V.min.x,Tt=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,Ot=V.min.x,Vt=V.min.y,kt=V.isBox3?V.min.z:0;else{const Sn=Math.pow(2,-F);vt=Math.floor(ye.width*Sn),Tt=Math.floor(ye.height*Sn),E.isDataArrayTexture?Mt=ye.depth:E.isData3DTexture?Mt=Math.floor(ye.depth*Sn):Mt=1,Ot=0,Vt=0,kt=0}G!==null?(ne=G.x,de=G.y,Pe=G.z):(ne=0,de=0,Pe=0);const xe=Ct.convert(k.format),Nt=Ct.convert(k.type);let Ee;k.isData3DTexture?(dt.setTexture3D(k,0),Ee=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(dt.setTexture2DArray(k,0),Ee=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(k,0),Ee=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);const oe=L.getParameter(L.UNPACK_ROW_LENGTH),hn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),es=L.getParameter(L.UNPACK_SKIP_PIXELS),un=L.getParameter(L.UNPACK_SKIP_ROWS),Js=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ye.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,kt);const Te=E.isDataArrayTexture||E.isData3DTexture,bn=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const Sn=st.get(E),je=st.get(k),an=st.get(Sn.__renderTarget),wo=st.get(je.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,wo.__webglFramebuffer);for(let Ii=0;Ii<Mt;Ii++)Te&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,st.get(E).__webglTexture,F,kt+Ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,st.get(k).__webglTexture,at,Pe+Ii)),L.blitFramebuffer(Ot,Vt,vt,Tt,ne,de,vt,Tt,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||st.has(E)){const Sn=st.get(E),je=st.get(k);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Sp),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,wp);for(let an=0;an<Mt;an++)Te?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,F,kt+an):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,F),bn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,at,Pe+an):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,je.__webglTexture,at),F!==0?L.blitFramebuffer(Ot,Vt,vt,Tt,ne,de,vt,Tt,L.COLOR_BUFFER_BIT,L.NEAREST):bn?L.copyTexSubImage3D(Ee,at,ne,de,Pe+an,Ot,Vt,vt,Tt):L.copyTexSubImage2D(Ee,at,ne,de,Ot,Vt,vt,Tt);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ee,at,ne,de,Pe,vt,Tt,Mt,xe,Nt,ye.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Ee,at,ne,de,Pe,vt,Tt,Mt,xe,ye.data):L.texSubImage3D(Ee,at,ne,de,Pe,vt,Tt,Mt,xe,Nt,ye):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,at,ne,de,vt,Tt,xe,Nt,ye.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,at,ne,de,ye.width,ye.height,xe,ye.data):L.texSubImage2D(L.TEXTURE_2D,at,ne,de,vt,Tt,xe,Nt,ye);L.pixelStorei(L.UNPACK_ROW_LENGTH,oe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,hn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,es),L.pixelStorei(L.UNPACK_SKIP_ROWS,un),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Js),at===0&&k.generateMipmaps&&L.generateMipmap(Ee),Z.unbindTexture()},this.initRenderTarget=function(E){st.get(E).__webglFramebuffer===void 0&&dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?dt.setTextureCube(E,0):E.isData3DTexture?dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?dt.setTexture2DArray(E,0):dt.setTexture2D(E,0),Z.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,Z.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}function Q2(){const i=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[0,4,1,3,2,5,0,3,5,0,5,4,4,5,2,4,2,1,0,1,2,0,2,3],e=new Re;return e.setAttribute("position",new ie(t.flatMap(n=>i[n]),3)),e.computeVertexNormals(),e}function ty(){const i=[[-.36,-.5],[-.5,-.23],[-.35,.21],[0,.5],[.35,.21],[.5,-.23],[.36,-.5]],t=[{y:-.5,xScale:.88,zScale:.9,sweep:0},{y:-.18,xScale:1,zScale:1,sweep:0},{y:.5,xScale:.79,zScale:.84,sweep:-.06}],e=t.flatMap(({y:o,xScale:c,zScale:l,sweep:h})=>i.map(([d,u])=>[d*c,o,u*l+h])),n=i.length,s=[];for(let o=0;o<t.length-1;o++)for(let c=0;c<n;c++){const l=o*n,h=(c+1)%n;s.push(l+c,l+h,l+n+h),s.push(l+c,l+n+h,l+n+c)}const r=(t.length-1)*n;for(let o=1;o<n-1;o++)s.push(0,o+1,o),s.push(r,r+o,r+o+1);const a=new Re;return a.setAttribute("position",new ie(s.flatMap(o=>e[o]),3)),a.computeVertexNormals(),a}const ey={box:new ui(1,1,1),ball:new Qi(.5,10,6),rock:new Kr(.63,0),bevel:new Yr(.42,.5,1,8,1,!1,Math.PI/8),tube:new Yr(.5,.5,1,12),ridge:Q2(),armor:ty()},ny=new qs({vertexColors:!0,flatShading:!0}),wd=new Map,Pt=2243392,Qt=16181967,xn=1532577,Se=5035514,Rt=16038995,Be=11093304,wi=12807505;function Ed(i){let t=wd.get(i);return t||(t=new Dt(i),wd.set(i,t)),t}function re(i,t){const e=n=>Math.min(255,Math.round((i>>n&255)*t));return e(16)<<16|e(8)<<8|e(0)}function me(i,t,e=0){let n=Math.imul(Math.round(i*16),73244475)^Math.imul(Math.round(t*16),695872825);return n^=Math.imul(e,668265261),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}class Qf{constructor(t=ny,e){this.material=t,this.whiteUV=e}material;whiteUV;positions=[];normals=[];colors=[];indices=[];uvs=[];transform=new se;normalMatrix=new Zt;vertex=new D;part(t,e,n,s,r,a,o,c,l=0,h=0,d=0){const u=ey[t],f=u.getAttribute("position"),m=u.getAttribute("normal"),x=u.getIndex(),g=Ed(c),p=this.transform;p.position.set(e,n,s),p.scale.set(r,a,o),p.rotation.set(l,h,d),p.updateMatrix(),this.normalMatrix.getNormalMatrix(p.matrix);const M=this.positions.length/3;for(let v=0;v<f.count;v++){this.vertex.fromBufferAttribute(f,v).applyMatrix4(p.matrix),this.positions.push(this.vertex.x,this.vertex.y,this.vertex.z),this.vertex.fromBufferAttribute(m,v).applyNormalMatrix(this.normalMatrix),this.normals.push(this.vertex.x,this.vertex.y,this.vertex.z);const _=Math.max(0,-f.getY(v))*(1-Math.abs(this.vertex.y));this.colors.push(g.r*(1-_*.28),g.g*(1-_*.22),g.b*(1-_*.14)),this.whiteUV&&this.uvs.push(...this.whiteUV)}for(let v=0,_=x?.count??f.count;v<_;v++)this.indices.push(M+(x?x.getX(v):v))}box(t,e,n,s,r,a,o){this.part("box",t,e,n,s,r,a,o)}tile(t,e,n,s,r,a=!1){const o=this.positions.length/3,c=Ed(s);this.positions.push(t-.5,e,n-.5,t-.5,e,n+.5,t+.5,e,n+.5,t+.5,e,n-.5);for(let f=0;f<4;f++)this.normals.push(0,1,0),this.colors.push(c.r,c.g,c.b);const[l,h,d,u]=r;this.uvs.push(...a?[l,h,d,h,d,u,l,u]:[l,u,l,h,d,h,d,u]),this.indices.push(o,o+1,o+2,o,o+2,o+3)}mesh(){const t=new Re;return t.setAttribute("position",new ie(this.positions,3)),t.setAttribute("normal",new ie(this.normals,3)),t.setAttribute("color",new ie(this.colors,3)),t.setIndex(this.indices),this.whiteUV&&t.setAttribute("uv",new ie(this.uvs,2)),new pe(t,this.material)}}function we(i){const t=new Qf;return i(t),t.mesh()}const tp=new yn(1,1);tp.rotateX(-Math.PI/2);function Ks(i,t,e=32){const n=new yo(i,t,e);return n.rotateX(-Math.PI/2),n}class li{mesh;brush=new se;color=new Dt;constructor(t,e=1,n=0,s=tp){const r=new ze({transparent:e<1,opacity:e,depthWrite:e===1,polygonOffset:!0,polygonOffsetFactor:-1});this.mesh=new rn(s,r,t),this.mesh.instanceMatrix.setUsage(ke),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n,this.mesh.count=0}at(t,e,n,s,r,a,o,c=0,l=1){this.brush.position.set(e,n,s),this.brush.rotation.y=c,this.brush.scale.set(r,l,a),this.brush.updateMatrix(),this.mesh.setMatrixAt(t,this.brush.matrix),this.mesh.setColorAt(t,this.color.setHex(o))}show(t){this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.material.dispose()}}function Is(i,t,e=0){i.position.set(t.x,e,t.z)}function Vn(i,t,e){const n=gn.clamp((e-i)/(t-i),0,1);return n*n*(3-2*n)}const Ei={croatia:{backdrop:3435891,rim:4610132,stone:13615009,road:6780275,green:9545080,plaster:[14469789,14457722,11192247,15318407],roofs:[11751221,10308662,12806725],trim:15390898,shutter:4487535},europe:{backdrop:5397847,rim:5852232,stone:12167053,road:6580595,green:9806202,plaster:[14265963,12153958,11384219,14006669],roofs:[5399901,5591905,7753804],trim:15322269,shutter:4811618},canada:{backdrop:5532796,rim:5398893,stone:12107456,road:6649733,green:12242120,plaster:[11630436,12627354,10464944,9996411],roofs:[5005931,5858675,6710897],trim:14605264,shutter:3957104}},ep=3231057,np=6837066,ip=[5535575,6653001,8427863];function po(i,t,e,n,s,r,a,o=0){i.box(t,e,n,s+.09,r+.09,.044,a);const c=me(t,e,n*101)>.71;if(i.box(t,e,n+.03,s,r,.023,c?15247708:4351604),i.box(t,e+r*.25,n+.043,s*.95,r*.24,.004,c?16767628:8825002),i.box(t,e,n+.046,.025,r,.012,re(a,.8)),i.box(t,e+r*.11,n+.047,s,.025,.014,re(a,.8)),i.box(t,e-r/2-.032,n+.055,s+.14,.065,.097,a),!o)return;const l=s*.68;for(const h of[-1,1]){const d=t+l*h;i.box(d,e,n+.032,s*.29,r*1.04,.035,o),i.box(d,e-.085,n+.052,s*.24,.025,.018,re(o,.8))}}function iy(i,t,e,n,s){for(let r=1;r<=Math.floor(n*5);r++){const a=r*.2;i.box(t.x,a,e,t.w,.013,.015,re(s,.83));for(let o=-.5+r%2*.12;o<.48;o+=.22)i.box(t.x+o*t.w,a+.086,e,.014,.18,.016,re(s,.87))}}function sy(i,t,e,n,s){const{x:r,z:a,w:o,d:c}=t,l=o+.22,h=c+.25,d=Math.hypot(l/2,n),u=Math.atan2(n,l/2);i.part("ridge",r,e,a,l,n,h,s),i.box(r,e,a,l+.035,.08,h+.035,re(s,.64)),i.box(r,e+n,a,.11,.073,h+.045,re(s,1.12));const f=Math.max(4,Math.ceil(h*5));for(let m=0;m<f;m++){const x=a+(m/(f-1)-.5)*(h-.05),g=re(s,.87+me(r,x,m)*.28);for(const p of[-1,1])i.part("box",r+l/4*p,e+n/2+.025,x,d,.045,.048,g,0,0,-p*u)}}function ry(i,t,e,n){const s=Math.atan2(n,(t.w+.22)/2),r=t.x+t.w*.23,a=t.z-t.d*.1,o=e+n-Math.tan(s)*(r-t.x),c=Math.min(1.02,t.w*.29),l=Math.min(1.16,t.d*.43),h=(d,u,f,m,x,g,p)=>{i.part("box",r+d*Math.cos(s)+f*Math.sin(s),o-d*Math.sin(s)+f*Math.cos(s),a+u,m,x,g,p,0,0,-s)};h(0,0,.092,c,.12,l,4738899),h(0,0,.159,c*.91,.022,l*.92,4487300),h(-c*.23,-l*.23,.173,c*.4,.009,l*.39,8890796),h(0,0,.179,.035,.021,l,12172972),h(0,0,.179,c,.021,.032,12172972)}function ay(i,t,e,n,s,r){const{x:a,z:o,w:c,d:l}=t,h=o+l/2+.2;for(let d=0;d<4;d++){const u=c*(.94-d*.14),f=e+n*d*.19;i.box(a,f+n*.086,h,u,n*.2,.17,s),i.box(a,f+n*.18,h,u+.075,.05,.224,r)}po(i,a,e+n*.27,h+.112,.23,.21,r)}function oy(i,t,e,n,s){const{x:r,z:a,w:o,d:c}=t;i.box(r,e,a,o+.19,.12,c+.19,n),i.box(r,e+.065,a,o-.15,.035,c-.14,13162460);for(const l of[-1,1])i.box(r+l*o/2,e+.09,a,.125,.17,c+.12,re(n,.86)),i.box(r,e+.09,a+l*c/2,o,.17,.11,re(n,.86));i.box(r+o*.19,e+.16,a-c*.19,.27,.23,.36,9016464);for(let l=0;l<3;l++)i.box(r+o*.19,e+.19+l*.036,a-c*.19+.186,.19,.013,.018,ep)}function cy(i,t,e,n){i.box(t,e,n,.41,.11,.16,Be);for(let s=0;s<3;s++){const r=t+(s-1)*.115;i.part("rock",r,e+.088,n+.011,.16,.15,.13,ip[s]),i.part("rock",r,e+.142,n+.037,.095,.08,.08,s%2?Rt:11950674)}}const Td=[{coat:8214890,scarf:15776872,skin:10447697,hair:3156529},{coat:3767669,scarf:15783594,skin:14130293,hair:6179127},{coat:10904647,scarf:7911353,skin:8869448,hair:2959657}];function ly(i,t,e,n){const{coat:s,scarf:r,skin:a,hair:o}=Td[n%Td.length];i.box(t,.61,e+.06,.85,.82,.1,Pt),i.box(t,.61,e+.12,.73,.72,.04,16764784),i.part("bevel",t,.395,e+.17,.48,.29,.14,s),i.part("tube",t,.52,e+.19,.29,.08,.17,r),i.part("ball",t,.676,e+.21,.337,.34,.2,a),i.part("ball",t,.785,e+.18,.35,.19,.22,o);for(const c of[-1,1])i.box(t+c*.065,.668,e+.304,.04,.037,.021,Pt),i.box(t+c*.325,.61,e+.18,.071,.73,.08,Be),i.part("ball",t+c*.21,.34,e+.29,.109,.097,.12,a);i.box(t,.252,e+.2,.93,.087,.38,Qt)}function sp(i,t,e,n=!1){const{x:s,z:r,w:a,d:o}=t,c=Ei[e],l=Math.abs(Math.trunc(t.style)),h=r>3,d=h?1:2+ +(e==="canada"&&!n&&l%3===0),u=c.plaster[l%c.plaster.length],f=c.roofs[l%c.roofs.length],m=.43+d*.68+Number(n)*.18,x=r+o/2;i.box(s,.12,r,a+.12,.24,o+.12,re(u,.81)),i.box(s,m/2,r,a,m,o,u),iy(i,t,x+.008,e==="canada"?m:.45,u),i.box(s,m-.09,r,a+.11,.11,o+.11,c.trim);for(const w of[-1,1])i.box(s+w*(a/2-.05),m/2,x+.02,.1,m,.08,c.trim);const g=s+a*.42;i.box(g,m*.47,x+.038,.07,m*.92,.04,re(u,.68)),i.part("tube",g-.033,m*.47,x+.07,.064,m*.94,.064,6918794);for(const w of[.19,.65])i.box(g-.033,m*w,x+.07,.083,.036,.087,Pt);const p=Math.max(2,Math.floor(a/.6)),M=a/(p+.24),v=e==="croatia"?c.shutter:0;for(let w=0;w<d;w++)for(let T=0;T<p;T++){const C=s+(T-(p-1)/2)*M;if(t.inhabited&&w===0&&(T===0||T===p-1)){const S=e==="croatia"?0:e==="europe"?1:2;ly(i,s+Math.sign(C-s)*(a/2-.5),x,S+ +(T!==0));continue}if(w===0&&T===Math.floor(p/2)){i.box(C,.42,x+.027,.36,.76,.07,re(c.trim,.9)),i.box(C,.39,x+.07,.27,.64,.035,n?c.shutter:np),i.box(C-.077,.37,x+.094,.046,.037,.02,Rt);continue}const I=.66+w*.66;po(i,C,I,x+.029,.26,.35,c.trim,v),(T+w+l)%4===0&&cy(i,C,I-.244,x+.129)}for(const w of[-1,1])for(let T=1;T<=Math.floor(o/.79);T++){const C=r-o/2+(T-.4)*.69;i.box(s+w*a/2,.75,C,.051,.36,.32,c.trim),i.box(s+w*(a/2+.027),.77,C,.019,.255,.217,ep)}if(!h&&(n||l%3===1)){const w=s-a*.38,T=Math.min(1.34,m-.18);i.box(w,T,x+.23,.041,.047,.47,Pt),i.box(w,T-.16,x+.34,.08,.26,.27,Pt),i.box(w,T-.16,x+.34,.086,.2,.21,n?Rt:c.shutter),i.box(w,T-.16,x+.34,.09,.062,.135,Qt)}const _=h?.34:e==="europe"?.92+l%2*.17:.56+l%2*.22;if(e==="canada")oy(i,t,m,f);else{if(sy(i,t,m,_,f),!n&&l%3!==2&&a>=3&&o>=2.5&&ry(i,t,m,_),e==="europe"&&l%3!==2)ay(i,t,m,_,u,c.trim);else if(e==="croatia"&&l%3===2){const w=s+a*.23,T=m+_*.49;i.box(w,T,r+o*.35,.5,.31,.48,c.trim),i.part("ridge",w,T+.144,r+o*.35,.59,.25,.57,f),po(i,w,T,r+o*.35+.247,.18,.19,u,c.shutter)}i.box(s-a*.29,m+_*.57,r-o*.23,.22,.58,.25,re(u,.82)),i.box(s-a*.29,m+_*.57+.3,r-o*.23,.28,.072,.31,re(f,.76))}if(n){i.box(s,.25,x+.12,a*.76,.12,.33,c.trim),i.box(s,m-.25,x+.083,a*.56,.17,.08,Pt);for(let w=-2;w<3;w++)i.box(s+w*a*.071,m-.25,x+.128,a*.04,.045,.04,Rt)}else if(l%3===1&&e!=="canada"){const w=s-a*.19,T=l%2?11887434:5669752;i.part("box",w,.94,x+.21,a*.53,.07,.39,T,.12);for(let C=-2;C<=2;C++)i.part("box",w+C*a*.094,.982,x+.21,a*.035,.012,.39,Qt,.12)}}function hy(i,t,e){const{x:n,z:s,w:r,d:a}=t,o=Math.min(r,a);i.part("tube",n,.09,s,o*.96,.18,o*.96,re(e,.83)),i.part("tube",n,.22,s,o*.78,.23,o*.78,e),i.part("tube",n,.344,s,o*.65,.025,o*.65,4427676),i.part("tube",n,.49,s,.23,.34,.23,re(e,.86)),i.part("bevel",n,.7,s,.46,.1,.46,e,Math.PI),i.part("tube",n,.758,s,.34,.025,.34,Se),i.part("rock",n,.89,s,.19,.25,.19,8903123);for(let c=0;c<12;c++){const l=c*Math.PI/6;i.part("box",n+Math.cos(l)*o*.354,.35,s+Math.sin(l)*o*.354,o*.04,.025,o*.16,re(e,1+(c%3-1)*.06),0,-l)}}function uy(i,{x:t,z:e,w:n,d:s},r){for(const a of[-1,1])i.box(t,.025,e+a*(s/2-.18),n-.2,.05,.12,r),i.box(t+a*(n/2-.18),.025,e,.12,.05,s-.25,r),i.box(t+a*(n/2-.59),.18,e+s*.29,.77,.22,.37,np),i.box(t+a*(n/2-.59),.31,e+s*.29,.82,.084,.39,r);i.part("bevel",t,.107,e,1.21,.21,1.21,r),i.box(t,.42,e,.73,.54,.65,re(r,.8)),i.box(t,.47,e+.336,.31,.18,.028,Rt),i.part("rock",t,.99,e,.62,.74,.53,5798507)}function dy(i,{x:t,z:e,w:n,d:s},r){i.part("bevel",t,.103,e,n*.69,.19,s*.55,re(r,.81)),i.box(t,.22,e,n*.57,.065,s*.47,14477804);for(let a=0;a<3;a++){const o=.53+a*.21,c=t+(a-1)*.37;i.part("box",c,o/2+.23,e,.24,o,.48,5865619,0,a*.19,.08),i.box(c-.026,o+.23,e+.024,.23,.06,.41,15199981)}}function fy(i,t,e){const n=Ei[e].trim;e==="croatia"?hy(i,t,n):e==="europe"?uy(i,t,n):dy(i,t,n)}function Ll(i,t,e,n=!1){const{x:s,z:r,w:a,d:o}=t,c=(r>3?3:5)+e%2,l=c*.53+.34,h=13093827;i.box(s,.16,r,a+.18,.31,o+.18,6452084),i.box(s,l/2,r,a*.94,l,o*.92,6720919),i.box(s-a*.29,(l+.33)/2,r,a*.43,l+.33,o*.9,h),i.box(s,l+.04,r,a+.05,.13,o,h),i.box(s+a*.21,l+.16,r-o*.18,a*.35,.29,o*.46,8756895),n&&i.box(s,l+.113,r+o*.16,a*.96,.033,o*.61,14476774);for(let d=0;d<c;d++){const u=.37+d*.53;i.box(s+a*.18,u,r+o*.48,a*.64,.08,o*.18,h),n&&i.box(s+a*.41,u+.054,r+o*.51,a*.17,.033,o*.12,15002600),i.box(s+a*.18,u+.13,r+o*.56,a*.59,.15,.028,9152942);for(let f=-1;f<=1;f++)i.box(s+a*(.12+f*.18),u+.235,r+o*.468,.027,.39,.03,3562086);po(i,s-a*.31,u+.18,r+o*.46,Math.min(.25,a*.19),.28,h)}}function Il(i,{x:t,z:e},n="open"){const s=n==="open"?xn:7832972,r=n==="frozen"?12112861:n==="closed"?9206129:Se;i.part("bevel",t,.086,e,.75,.17,.64,7897985),i.box(t,.4,e,.31,.68,.31,s),i.part("bevel",t,.765,e,.43,.14,.42,s),i.box(t,.609,e+.183,.43,.13,.14,r),i.part("tube",t+.21,.58,e+.225,.085,.17,.085,re(s,.73)),i.box(t,.426,e+.162,.191,.201,.027,Qt),n==="frozen"?(i.part("rock",t,.847,e+.096,.34,.19,.26,r),i.part("rock",t+.174,.52,e+.239,.11,.34,.1,r),i.part("rock",t-.24,.102,e+.15,.39,.2,.34,15134446)):n==="closed"?(i.box(t,.426,e+.19,.156,.121,.03,Be),i.box(t,.426,e+.212,.103,.026,.015,Qt)):(i.box(t,.425,e+.18,.043,.115,.018,xn),i.box(t,.425,e+.19,.115,.043,.018,xn))}function mo(i,t,e,n,s,r){i.part("tube",t,n*.28,e,n*.115,n*.56,n*.115,6510923);for(let a=0;a<3;a++){const o=a*2.4+r,c=t+Math.sin(o)*n*.25,l=e+Math.cos(o)*n*.21;i.part("rock",c,n*(.64+a*.13),l,n*.74,n*.79,n*.68,ip[a],.3,o),s&&i.part("rock",c-.034,n*(.9+a*.13),l,n*.55,n*.34,n*.48,14410719)}}function Dl(i,t,e,n=!1){i.part("tube",t,.16,e,.115,.3,.115,Pt),i.part("bevel",t,.32,e,.13,.071,.13,n?Rt:8689290),i.part("tube",t,.061,e,.162,.055,.162,9144183)}const on=8230548,Vi=16761700,ve=4410706,On=12217414,Oi=8080492,Ul=2110777,Ad=12807244,Ti=12999491,Ts=4610132,Qe=Math.PI/2;function vi(i,t,e,n,s,r){i.box(t,e,n,s,.15,.043,Ul);for(const a of[-1,1])i.box(t+s*.23*a,e+.002,n+.027,s*.2,.048,.017,r)}function ys(i,t,e,n){for(const s of[-1,1]){const r=t*.38*s;i.box(r,.203,0,t*.31,.383,e,ve);for(let a=-3;a<=3;a++){const o=a*e*.126;i.box(r,.403,o,t*.32,.048,.077,on),i.part("tube",r+.158*s,.205,o,.13,.047,.13,a%2?n:ve,0,0,Qe)}}}const rp={courier(i){for(const t of[-1,1]){i.box(t*.26,.17,0,.1,.13,.65,ve);for(const e of[-.24,.23])i.part("tube",t*.28,.14,e,.24,.12,.24,Pt,0,0,Qe);i.part("box",t*.19,.45,-.15,.1,.13,.48,Rt,-.19)}i.part("bevel",0,.35,.07,.49,.32,.67,16412753,.11),i.part("box",0,.57,-.06,.37,.17,.39,Qt,.12),vi(i,0,.39,.378,.36,10354687),i.part("box",-.16,.73,-.23,.035,.65,.035,on,-.24),i.part("ridge",-.16,.96,-.36,.06,.21,.31,16736573,0,Math.PI)},clerk(i){for(const t of[-.21,.21])i.box(t,.14,.06,.235,.27,.33,Ts),i.box(t,.08,.22,.245,.12,.18,on);i.box(0,.47,0,.62,.46,.42,Ti),i.box(0,.83,0,.62,.3,.49,Ad),vi(i,0,.86,.257,.49,Vi),i.box(-.16,1.022,-.105,.042,.18,.042,Pt),i.part("ball",-.16,1.113,-.105,.088,.09,.088,Ti),i.part("box",0,.485,.34,.41,.465,.065,Qt,-.32,0,-.12);for(let t=0;t<3;t++)i.box(-.027,.48+t*.061,.392-t*.023,.235,.018,.014,On)},sludge(i){for(const e of[-1,1]){const n=e*.37;i.part("bevel",n,.16,-.02,.26,.3,.97,ve);for(let s=-3;s<=3;s++)i.box(n,.32,s*.124-.035,.244,.048,.072,on);for(const s of[-.32,.27])i.part("tube",n+e*.117,.156,s,.19,.043,.19,Ts,0,0,Qe);i.box(n,.386,-.04,.28,.084,.95,Oi)}i.part("bevel",0,.343,0,.68,.31,.95,Ts),i.part("box",0,.497,.313,.61,.31,.36,Oi,-.11),i.box(0,.405,.516,.74,.094,.07,ve),vi(i,0,.527,.493,.43,16771216);for(const e of[-.279,.279])i.box(e,.52,.504,.071,.065,.055,12840684);const t=11233664;i.box(0,.47,-.211,.59,.07,.54,Pt),i.part("tube",0,.688,-.206,.464,.66,.467,t,0,0,Qe);for(const e of[-1,1])i.part("tube",e*.215,.688,-.206,.481,.071,.486,on,0,0,Qe),i.part("tube",e*.333,.688,-.206,.288,.048,.284,ve,0,0,Qe),i.box(e*.34,.47,-.46,.124,.11,.16,Rt);i.part("tube",-.11,.916,-.202,.142,.082,.142,Pt),i.box(.083,.904,-.2,.165,.03,.164,Rt);for(const e of[.031,.104])i.part("box",e,.923,-.2,.028,.01,.157,Ts,0,-.46);i.box(0,.29,-.49,.49,.12,.145,ve);for(const e of[-.163,.163])i.part("tube",e,.275,-.579,.121,.154,.126,On,Qe),i.part("tube",e,.275,-.662,.086,.021,.086,Pt,Qe)},dozer(i){ys(i,1.08,1.19,On),i.box(0,.51,0,.68,.47,.83,On),i.box(0,.77,-.16,.53,.29,.57,13213792),vi(i,0,.79,.135,.46,Vi),i.box(-.25,.92,-.33,.1,.25,.1,ve),i.part("box",0,.315,.662,1.31,.34,.23,Ts,-.14),i.box(0,.18,.799,1.36,.088,.17,on);for(let t=-2;t<3;t++)i.part("box",t*.23,.327,.782,.114,.26,.023,Rt,-.14,0,-.37)},inspector(i){for(const t of[-.176,.176])i.box(t,.17,0,.172,.29,.17,ve),i.box(t,.067,.117,.218,.12,.252,on);i.part("bevel",0,.62,0,.63,.67,.46,Oi),i.box(0,.69,.218,.48,.24,.04,11824263),i.part("ball",0,1.085,0,.456,.438,.425,ve),vi(i,0,1.095,.196,.39,Vi),i.part("bevel",0,1.28,0,.57,.091,.51,Oi),i.box(.35,.786,.254,.119,.34,.14,on),i.part("box",.31,.84,.346,.27,.423,.074,Qt,-.14,0,-.2),i.box(.33,1.011,.412,.118,.068,.031,ve)},drone(i){i.part("ball",0,.35,0,.66,.35,.64,11894879),i.part("bevel",0,.493,0,.46,.17,.46,Pt);for(const t of[-1,1])i.box(t*.37,.373,0,.43,.079,.13,ve),i.part("tube",t*.56,.411,0,.46,.17,.46,11637102),i.part("tube",t*.56,.505,0,.35,.034,.35,ve);i.box(0,.106,0,.37,.213,.37,Oi),vi(i,0,.347,.32,.32,Vi)},replicator(i){ys(i,1.17,1.2,Oi),i.box(0,.795,0,1.19,1.01,1.05,Oi),i.box(0,1.295,0,1.24,.19,1.11,11568011),i.box(0,.81,.546,.79,.733,.11,ve),i.box(0,.78,.612,.604,.513,.032,15773548),i.box(0,.82,.64,.48,.393,.02,Ul),i.part("rock",0,.82,.666,.258,.253,.13,Vi,0,0,.35);for(const t of[-1,1])for(let e=-1;e<=1;e++)i.box(t*.607,.89,e*.229,.031,.45,.092,Rt)},permit(i){ys(i,1.55,1.45,Ti),i.box(0,.77,0,1.41,.89,1.36,Ti),i.box(0,1.27,0,1.54,.28,1.43,Qt),i.box(-.35,1.66,-.36,.55,.81,.52,Ad),vi(i,0,1.072,.707,1.075,Rt);for(let t=-2;t<=2;t++)i.box(t*.189,.66,.711,.089,.29,.041,9324346)},fund(i){ys(i,1.72,1.59,On),i.part("bevel",0,1.02,0,1.65,1.25,1.55,6249335,0,Math.PI/8),i.part("bevel",0,1.64,0,1.82,.12,1.65,11375493,0,Math.PI/8),i.part("tube",0,1.76,0,1.34,.18,1.25,Rt),i.part("tube",0,1.868,0,.93,.058,.89,13205826),i.part("rock",0,2,0,.63,.32,.6,Vi),i.part("bevel",0,1.05,.72,.88,.22,.88,ve,Qe)},market(i){ys(i,2.04,1.79,10572099),i.box(0,.53,0,1.77,.44,1.63,Be),i.box(0,1.27,-.08,1.66,1.3,1.37,12366498),i.box(0,1.96,-.09,1.77,.19,1.44,Be),i.part("ridge",0,2.045,-.1,1.84,.31,1.56,10175289,0,Qe);for(const t of[-1,1])i.box(t*.64,1.3,.643,.19,1.24,.24,Qt),i.box(t*.86,.79,.31,.24,.38,1,On);vi(i,0,1.713,.633,.91,16745301),i.part("bevel",0,1.06,.613,.68,.46,.14,Pt),i.box(0,1.06,.696,.52,.32,.036,xn);for(const t of[-.15,0,.15])i.box(t,1.06,.722,.079,.22,.024,Se)},developer(i){ys(i,1.55,1.65,ve),i.box(0,.53,0,1.32,.34,1.51,Pt),i.part("bevel",-.19,.91,-.16,1.13,.57,.92,Rt),i.box(-.2,1.105,.31,.75,.21,.057,Ul),i.box(-.45,1.11,.345,.09,.092,.029,Se),i.box(.52,.84,-.39,.43,.42,.78,On),i.part("tube",0,1.22,0,.58,.17,.58,ve),i.part("bevel",0,1.34,0,.46,.25,.45,Rt);for(const t of[-.44,0,.44])i.part("box",t,.56,.767,.16,.17,.04,Rt,0,0,-.38)}};function py(i){i.part("box",-.35,2.021,.24,.23,.22,1.32,On,-.23),i.part("tube",-.35,1.817,.852,.137,.33,.137,ve),i.box(-.35,1.62,.852,.47,.17,.49,Pt),i.box(-.35,1.545,.852,.43,.057,.47,Ti)}function my(i){i.part("tube",0,0,0,.68,.095,.68,On,Qe),i.part("tube",0,0,.07,.22,.134,.22,Vi,Qe);for(let t=0;t<4;t++)i.part("box",0,0,.058,.65,.041,.063,Qt,0,0,t*Math.PI/4)}function gy(i){i.box(0,1.4,.8,.28,.72,.29,ve),i.box(0,1.06,.98,1.2,.35,.61,Ti),i.box(0,.877,.98,1.26,.069,.62,7880252);for(let t=-2;t<=2;t++)i.part("box",t*.22,1.06,1.293,.113,.26,.021,Rt,0,0,-.38)}function xy(i){i.box(0,.098,.49,.23,.073,1.08,Rt),i.box(0,-.098,.49,.23,.073,1.08,Rt);for(let t=0;t<4;t++)i.part("box",0,0,t*.25+.095,.19,.055,.31,On,.58*(t%2?-1:1));i.part("tube",0,0,.99,.25,.28,.25,ve,0,0,Qe)}function vy(i){i.box(0,-.5,0,.029,1,.029,Pt)}function _y(i){i.part("bevel",0,-.052,0,.25,.12,.24,Rt);for(const t of[-.076,.076])i.part("box",t,-.16,.015,.056,.17,.095,ve,0,0,t*-4.8)}const My={planter(i){i.box(0,.19,0,.82,.37,.77,12154710),i.box(0,.377,0,.91,.104,.85,14194018),i.box(0,.432,0,.73,.028,.65,7689795);for(const[t,e,n]of[[-.22,.15,.27],[.21,.09,.38],[.03,-.19,.45]])i.part("rock",t,.48+n*.37,e,.35,n,.34,7382123,.32,t*4),i.part("rock",t,.53+n*.66,e,.13,.14,.12,n>.4?Rt:Ti)},barrier(i){i.box(0,.11,0,.94,.22,.85,Ts),i.box(0,.4,0,.88,.48,.34,6712675),i.box(0,.64,0,.91,.075,.37,on);for(const t of[-1,1]){i.box(0,.46,t*.179,.81,.253,.042,ve);for(let e=-1;e<2;e++)i.part("box",e*.25,.457,t*.207,.116,.248,.028,Rt,0,0,-.37)}},sprinkler(i){i.part("bevel",0,.1,0,.76,.2,.76,ve),i.part("tube",0,.348,0,.22,.48,.22,xn),i.part("bevel",0,.575,0,.42,.16,.33,Se),i.box(0,.553,0,.59,.08,.115,Pt),i.box(0,.59,0,.61,.061,.14,xn)},tap:i=>Il(i,{x:0,z:0})};function yy(i){i.box(0,.45,0,1.35,.21,2.55,ve),i.box(0,.81,.699,1.3,.65,1.23,xn),i.box(0,1.16,.55,1.21,.47,.85,3509680),i.part("box",0,1.197,.98,1.058,.323,.06,Pt,-.21),i.box(0,1.174,-.53,1.29,1.33,1.47,Qt),i.box(0,1.81,-.54,1.455,.124,1.51,14734520),i.box(.649,1.176,-.27,.029,1.12,.86,Pt),i.box(.683,1.192,-1.087,.086,1.23,.39,Qt),i.box(.728,.93,-1.08,.036,.28,.386,xn),i.box(-.706,1.174,-.53,.081,1.3,1.47,Qt),i.box(-.751,.93,-.525,.037,.28,1.481,xn),i.box(-.756,1.292,-.55,.031,.103,.756,on),i.box(0,1.884,-.045,.54,.061,.19,ve),i.part("bevel",0,1.946,-.045,.45,.104,.142,Rt),i.box(0,.927,-1.275,1.359,.25,.041,xn),i.box(0,1.342,-1.281,.034,.652,.047,on);for(const t of[-1,1])i.box(t*.66,1.179,.649,.031,.26,.42,Pt),i.box(t*.66,.842,.65,.03,.038,.155,on),i.box(t*.452,.727,1.321,.239,.13,.054,Rt),i.box(t*.53,.71,-1.287,.156,.11,.065,Ti);i.box(0,.638,1.335,.451,.093,.045,ve)}function by(i){i.box(.693,1.174,-.344,.089,1.211,1.104,Qt),i.box(.743,.93,-.344,.037,.28,1.104,xn),i.box(.744,1.291,-.35,.029,.103,.59,on),i.box(.763,1.291,-.105,.034,.103,.09,Pt)}function Sy(i){i.part("tube",0,0,0,.53,.22,.53,Pt,0,0,Qe);for(const t of[-1,1]){i.part("tube",.119*t,0,0,.28,.043,.28,on,0,0,Qe);for(let e=0;e<3;e++)i.part("box",.143*t,0,0,.02,.23,.025,ve,e*Math.PI/3)}}const kl=Math.PI*2,pr=4,hc=80,uc=2,dc=.76,Va=.5,Cd=3.72,Rd=2697003,Pd=[4539473,7826274,9536633,10851713],wy=new ze({vertexColors:!0,side:nn});function Ey(){const i=[],t=[],e=new Dt;function n(c,l){i.push(c,0,l),t.push(e.r,e.g,e.b)}function s(c,l,h,d,u,f,m){e.setHex(m);const x=Math.hypot(h-c,d-l),g=(d-l)/x,p=(c-h)/x;n(c+u*g,l+u*p),n(c-u*g,l-u*p),n(h+f*g,d+f*p),n(h+f*g,d+f*p),n(c-u*g,l-u*p),n(h-f*g,d-f*p)}let r=41;const a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<10;c++){const l=kl*(c+.45*a())/10;let h=Math.cos(l)*.1,d=Math.sin(l)*.1;for(let u=0;u<4;u++){const f=l+(a()-.5)*.88,m=.34+a()*.36,x=h+Math.cos(f)*m,g=d+Math.sin(f)*m,p=.074*(1-u/5);if(s(h+.023,d+.032,x+.023,g+.032,p*1.25,u===3?0:p,11507590),s(h,d,x,g,p,u===3?0:p*.83,Rd),u===1||u===2){const M=f+(c%2?1:-1)*(.5+a()*.58);s(x,g,x+Math.cos(M)*(.35+a()*.38),g+Math.sin(M)*.57,p*.72,0,Rd)}h=x,d=g}}const o=new Re;return o.setAttribute("position",new ie(i,3)),o.setAttribute("color",new ie(t,3)),o}function Ty(i){i.part("bevel",0,.04,0,1.58,.43,2.32,2702140),i.part("bevel",0,.29,.14,1.23,.36,1.92,5727310),i.part("bevel",0,.44,.26,.94,.19,1.13,9016954),i.part("bevel",0,.36,.91,.81,.19,.64,2975088,-.18),i.box(0,.153,1.15,.54,.12,.125,12580335),i.box(0,-.16,-.12,1.06,.18,1.31,3746864),i.box(0,-.247,-.12,.62,.025,.94,16761947);for(const a of[-1,1]){const o=a*.27;i.box(o,.523,.04,.09,.028,.68,7701638),i.part("box",a*.44,.36,-.88,.12,.45,.36,9016954,-.46,0,a*.31),i.box(a*.55,.219,-1.059,.19,.13,.09,16740424);for(const c of[-.79,.78]){const l=a*1.33;i.part("box",a*.89,.16,c*.84,.9,.18,.32,5727310,0,c*a*.34),i.part("bevel",l,.16,c,1.03,.25,1.04,2702140),i.part("tube",l,.306,c,.913,.097,.913,7701638),i.part("tube",l,.364,c,.692,.034,.692,1780781);for(const h of[-.54,.54])i.part("box",l,.39,c,.67,.03,.115,5729129,0,h);i.part("tube",l,.435,c,.176,.067,.176,5727310),i.part("box",l+a*.38,.304,c,.14,.078,.32,16163651)}}}function bs(i,t,e){const n=new rn(i,t,e);return n.count=0,n.instanceMatrix.setUsage(ke),n.frustumCulled=!1,n}function Ay(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class Cy{group=new Ce;brush=new se;color=new Dt;drone=(()=>{const t=we(Ty);return bs(t.geometry,t.material,uc)})();scar=bs(Ey(),wy,pr);ring=bs(Ks(.92,1,44),new ze({transparent:!0,opacity:.8,depthWrite:!1}),pr);hull=(()=>{const t=we(rp.courier);return bs(t.geometry,t.material,uc*5)})();rocks=bs(new Kr(.63,0),new qs({flatShading:!0}),hc);smoke=bs(new Kr(.62,0),new qs({transparent:!0,opacity:.36,depthWrite:!1}),pr*12);batches=[this.drone,this.scar,this.ring,this.hull,this.rocks,this.smoke];hits=Array.from({length:pr},()=>({x:0,z:0,age:99,angle:0,detail:1}));chips=Array.from({length:hc},Ay);serial=0;cursor=0;constructor(){this.batches.forEach((t,e)=>{t.name=["airdrop-carriers","cracks","shock-ring","falling-couriers","rubble","dust"][e]}),this.group.add(...this.batches),this.ring.renderOrder=3,this.smoke.renderOrder=4,this.group.visible=!1}clear(){for(const t of this.hits)t.age=99;for(const t of this.chips)t.age=99;this.group.visible=!1;for(const t of this.batches)t.count=0}put(t,e,n,s,r,a,o,c=0,l=0,h){this.brush.position.set(e,n,s),this.brush.rotation.set(l,c,l*.61),this.brush.scale.set(r,a,o),this.brush.updateMatrix();const d=t.count++;t.setMatrixAt(d,this.brush.matrix),h!==void 0&&t.setColorAt(d,this.color.setHex(h))}land(t,e,n){const s=this.hits[this.serial++%pr];if(s.x=t.x,s.z=t.z,s.age=0,s.angle=this.serial*2.39,s.detail=n,e)return;let r=this.serial*149+733>>>0;const a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=Math.round(9+20*n);for(let c=0;c<o;c++){const l=this.chips[this.cursor++%hc],h=kl*(c+a())/o,d=1.3+a()*2.9,u=.14+a()*.68;l.x=t.x+Math.cos(h)*u,l.z=t.z+Math.sin(h)*u,l.y=.09,l.vx=Math.cos(h)*d,l.vz=Math.sin(h)*d,l.vy=2.2+a()*4.6,l.age=0,l.spin=3+a()*8,l.size=.09+a()*.18,l.tint=Pd[c%Pd.length]}}draw(t,e,n,s,r){if(!this.group.visible&&!t?.length&&!e.some(o=>o.kind==="airdrop"))return;for(const o of this.batches)o.count=0;const a=Math.min(n,.1);for(const o of this.hits)o.age+=n;for(const o of e)o.kind==="airdrop"&&this.land(o.at,s,r);if(t)for(let o=0;o<Math.min(t.length,uc);o++){const c=t[o],l=1-gn.clamp(c.remaining/c.duration,0,1),h=c.id%2?1:-1,d=s?0:(l-Va)*13.2,u=s?0:gn.smoothstep(l,.84,1),f=h*Math.PI*.43,m=Math.sin(f),x=Math.cos(f),g=Cd+u*1.35,p=s?0:Math.sin(l*Math.PI*2)*.075;if(this.put(this.drone,c.x+m*(d+u*2.6),g,c.z+x*(d+u*2.6),1,1,1,f,p),!s&&l>=Va){const M=(l-Va)/(1-Va),v=1-(1-M)**2;for(let _=0;_<5;_++){const w=c.sites[_];if(!w)continue;const T=Math.atan2(c.x-w.x,c.z-w.z),C=(_-2)*.245,I=(Cd-.64)*(1-M*M);this.put(this.hull,gn.lerp(c.x+x*C,w.x,v),I+.027,gn.lerp(c.z-m*C,w.z,v),dc,dc,dc,T)}}}for(const o of this.hits){if(o.age>=8)continue;const c=Math.min(1,8-o.age);if(this.put(this.scar,o.x,.048,o.z,c,1,c,o.angle),!s){if(o.age<.35){const l=o.age/.35,h=.56+2.55*(1-(1-l)**2);this.put(this.ring,o.x,.078,o.z,h,1,h,0,0,12627342)}if(o.age<.68){const l=o.age/.68,h=4+Math.floor(o.detail*8);for(let d=0;d<h;d++){const u=o.angle+kl*d/h,f=.48+1.62*(1-(1-l)**2),m=(.24+Math.sin(l*Math.PI)*.44)*(1-l*l);this.put(this.smoke,o.x+Math.cos(u)*f,.13+l*.6,o.z+Math.sin(u)*f,m*1.7,m,m*1.33,u,l*.75,13285797)}}}}for(const o of this.chips){if(o.age>=2.15)continue;if(s){o.age=99;continue}o.age+=n,o.vy-=13.8*a,o.x+=o.vx*a,o.z+=o.vz*a,o.y+=o.vy*a;const c=o.size*.34+.035;o.y<=c&&(o.y=c,o.vy=o.vy<-.7?-o.vy*.44:0,o.vx*=.66,o.vz*=.66,o.spin*=.82);const l=o.size*Math.min(1,Math.max(0,(2.15-o.age)*3));this.put(this.rocks,o.x,o.y,o.z,l*1.7,l*.79,l*1.15,o.age*o.spin*.64,o.age*o.spin,o.tint)}this.group.visible=!1;for(const o of this.batches)o.count&&(this.group.visible=!0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0))}}const As=2443603,fc=11358795,Ss=4549486,Ld=4085075,Ry=4281688,Ga=16761447,ap=12,op=12,Nn=new se;function Py(){const i=new Hf;i.moveTo(-1.37,-2.96),i.lineTo(1.37,-2.96),i.lineTo(1.87,-2.28),i.lineTo(1.95,1.66),i.lineTo(1.54,3.42),i.lineTo(-1.54,3.42),i.lineTo(-1.95,1.66),i.lineTo(-1.87,-2.28),i.closePath();const t=new mh(i,{depth:.63,bevelEnabled:!0,bevelSize:.11,bevelThickness:.095,bevelSegments:1,steps:1,curveSegments:1});return t.rotateX(-Math.PI/2),t.translate(0,-.5,.04),new pe(t,new qs({color:As,flatShading:!0}))}function Ly(){const i=new Ce;i.name="clanker-landing-craft",i.visible=!1;const t=new Ce;i.add(t,Py()),t.add(we(h=>{h.box(0,.2,.1,3.45,.25,6.05,Ld),h.box(0,.35,-2.25,3.74,.32,1.22,Ss);for(const d of[-1,1]){h.box(d*1.78,.48,.12,.29,.58,5.34,Ss),h.box(d*1.93,.31,.12,.08,.13,5.05,fc),h.box(d*1.77,.8,.13,.23,.12,5.3,re(Ss,1.18));for(const u of[-1.6,-.25,1.08,2.26])h.box(d*1.93,.52,u,.11,.38,.18,As),h.box(d*1.98,.65,u,.04,.095,.13,re(Ss,1.26));for(const u of[-.62,.45,1.53])h.box(d*1.21,.339,u,.48,.014,.85,Ry),h.box(d*1.47,.347,u,.047,.018,.73,Rt);h.box(d*1.45,.6,2.84,.27,.47,.38,As),h.part("tube",d*1.46,.89,2.88,.19,.14,.19,Ga),h.part("tube",d*1.2,.56,-2.52,.22,.35,.22,Pt)}h.part("bevel",-.63,.96,-2.06,1.43,1.31,1.36,re(Ss,1.18),0,.11),h.box(-.56,1.18,-1.42,.99,.31,.065,Pt),h.box(-.56,1.225,-1.375,.87,.149,.022,9288636),h.box(-.54,1.3,-1.37,.04,.36,.03,As),h.box(-.66,1.59,-2.07,1.5,.12,1.43,fc),h.box(-.71,1.66,-2.11,.86,.019,.36,Qt),h.part("tube",1.08,.98,-2.51,.38,1.13,.38,As),h.part("tube",1.08,1.58,-2.51,.46,.16,.46,Pt),h.part("tube",-.45,1.96,-2.03,.06,.66,.06,Pt),h.box(-.45,2.24,-2.03,.62,.056,.086,Ga),h.box(1.03,.43,-1.86,.75,.36,.66,wi),h.box(1.03,.61,-1.86,.61,.029,.42,Rt),h.box(0,.334,2.52,2.55,.018,.18,Rt);for(let d=0;d<7;d++)h.part("box",(d-3)*.35,.351,2.535,.16,.012,.24,Pt,0,-.49)}));const e=new Ce;e.position.set(0,.31,2.32),e.name="landing-ramp",e.add(we(h=>{h.box(0,.012,1.26,2.87,.17,2.55,As),h.box(0,.111,1.24,2.5,.04,2.35,Ld);for(const d of[-1.3,1.3])h.box(d,.14,1.25,.19,.08,2.52,Ga);for(let d=0;d<9;d++)h.box(0,.143,.29+d*.235,2.43,.028,.072,Ss);h.box(0,.14,2.41,2.62,.068,.18,fc);for(let d=0;d<5;d++)h.part("box",(d-2)*.49,.18,2.4,.21,.019,.185,Ga,0,-.48)})),t.add(e);const n=we(h=>{h.box(-.165,.13,.009,.16,.22,.33,Pt),h.box(.165,.13,.009,.16,.22,.33,Pt),h.part("bevel",0,.39,0,.52,.42,.42,10659737,0,Math.PI*.25),h.box(0,.46,.207,.36,.132,.07,Pt);for(const d of[-.09,.09])h.box(d,.46,.257,.075,.063,.035,16749178);h.box(0,.62,-.03,.26,.08,.26,wi)}),s=new rn(n.geometry,n.material,ap);s.name="landing-craft-clankers",s.instanceMatrix.setUsage(ke),s.frustumCulled=!1,t.add(s);const r=new pe(new Qi(.135,8,6),new ze({color:16762476}));r.position.set(-.43,2.28,-2.035),t.add(r);const a=new pe(new Qi(.13,10,6),new ze({color:16773324}));a.position.set(-.74,1.7,-1.32),t.add(a);const o=new Re;o.setAttribute("position",new ie([-.13,0,0,.13,0,0,-2.13,0,6.7,2.13,0,6.7],3)),o.setAttribute("uv",new ie([0,0,1,0,0,1,1,1],2)),o.setIndex([0,2,1,1,2,3]);const c=new pe(o,new sn({uniforms:{glow:{value:.19}},transparent:!0,depthWrite:!1,side:nn,vertexShader:`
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
        }`}));c.name="landing-approach-light",c.position.set(-.5,.052,3.06),i.add(c);const l=new rn(new yn(1,1),new ze({color:12838873,opacity:.26,depthWrite:!1,transparent:!0,side:nn}),op);return l.name="landing-craft-wake",l.instanceMatrix.setUsage(ke),l.frustumCulled=!1,i.add(l),{root:i,frame:t,ramp:e,cargo:s,wake:l,warningLamp:r,beam:c}}class Iy{group=new Ce;models=Array.from({length:Zp},Ly);constructor(){this.group.name="landing-fleet",this.group.visible=!1,this.group.add(...this.models.map(t=>t.root))}draw(t,e,n,s){this.group.visible=t.length>0;for(let r=0;r<this.models.length;r++){const a=this.models[r],o=t[r];if(a.root.visible=!!o,!o)continue;a.root.position.set(o.x,0,o.z),a.root.rotation.y=o.berth.yaw;const c=o.phase==="approach"||o.phase==="depart";a.frame.position.y=c&&!n?Math.sin(e*2.9+r*.71)*.04:0,a.frame.rotation.z=c&&!n?Math.cos(e*1.9+r)*.017:0,a.ramp.rotation.x=-1.37+o.ramp*1.43,a.warningLamp.scale.setScalar(n?1:.92+.16*Math.sin(e*4.1+r)),a.beam.visible=o.phase==="approach"||o.phase==="ramp",a.beam.rotation.y=n?0:Math.sin(e*1.28+r*.7)*.22,a.beam.material.uniforms.glow.value=s>=.5?.24:.17;const l=Math.min(ap,o.cargo.length-o.unloaded);a.cargo.count=l;for(let u=0;u<l;u++){const f=o.cargo[o.unloaded+u],m=u%3,x=Math.floor(u/3),g=f.escort?.86:1,p=n||o.phase!=="unload"?0:Math.sin(e*13+u*1.87)*.053,M=o.phase==="unload"?o.crossing:0,v=x===0;Nn.position.set((m-1)*.86,.33+Math.abs(p)-(v?.23*M:0),1.88-x*.86+M*(v?2.98:.69)),Nn.rotation.set(p*.61,(m-1)*.14+p,0),Nn.scale.set(g,g,g),Nn.updateMatrix(),a.cargo.setMatrixAt(u,Nn.matrix)}a.cargo.instanceMatrix.needsUpdate=!0;const d=!n&&o.wake>.018?s>=.8?op:s>=.5?8:4:0;a.wake.count=d;for(let u=0;u<d;u++){const f=u%2?1:-1,m=Math.floor(u/2),x=(e*1.35+r*.5)%1+m,g=o.phase==="depart"?1:-1;Nn.position.set(f*(.86+x*.55),-.15,g*(3.3+x*.83)),Nn.rotation.set(-Math.PI/2,0,f*(.37+x*.038)*g),Nn.scale.set(.08+.07*o.wake,(1.75-m*.15)*(.5+o.wake),1),Nn.updateMatrix(),a.wake.setMatrixAt(u,Nn.matrix)}a.wake.instanceMatrix.needsUpdate=!0}}}const mr=4;class Dy{group=new Ce;matrix=new se;box=new ui(1,1,1);warming=new Dt(16756323);ready=new Dt(16770728);rail=this.batch(this.box,6497829,ao*mr);charge=this.batch(this.box,16756323,ao*mr);trail=this.batch(this.box,16737595,ro);core=this.batch(new Qi(1,8,6),16773036,ro);constructor(){this.group.name="Machine pressure patterns",this.group.visible=!1}batch(t,e,n){const s=new rn(t,new ze({color:e}),n);return s.instanceMatrix.setUsage(ke),s.count=0,s.frustumCulled=!1,this.group.add(s),s}draw(t,e,n){const s=t.find(o=>o.hp>0&&o.threat),r=s?.threat,a=e?.length??0;if(this.group.visible=!!r||a>0,this.rail.count=this.charge.count=0,this.core.count=this.trail.count=a,r){const o=n?.85:1-s.windup/r.duration;this.charge.material.color.copy(s.windup<=nf?this.ready:this.warming);for(const{dx:c,dz:l,length:h}of r.rays){const d=h-.42;if(d<.16)continue;const u=Math.atan2(c,l);for(let f=0;f<mr;f++){const m=.42+d*(f+.44)/mr,x=r.from.x+c*m,g=r.from.z+l*m,p=d*.81/mr,M=.12+.09*o;this.place(this.rail,this.rail.count++,x,.081,g,M,p,u,.018),this.place(this.charge,this.charge.count++,x,.098,g,M*.52,p*.96,u,.016)}}this.rail.instanceMatrix.needsUpdate=this.charge.instanceMatrix.needsUpdate=!0}for(let o=0;o<a;o++){const{x:c,z:l,dx:h,dz:d}=e[o],u=Math.atan2(h,d);this.place(this.trail,o,c-h*.24,.23,l-d*.24,.16,n?.3:.53,u,.065),this.place(this.core,o,c,.27,l,.13,.2,u,.11)}a&&(this.core.instanceMatrix.needsUpdate=this.trail.instanceMatrix.needsUpdate=!0)}hide(){this.group.visible=!1}place(t,e,n,s,r,a,o,c,l){this.matrix.position.set(n,s,r),this.matrix.rotation.y=c,this.matrix.scale.set(a,l,o),this.matrix.updateMatrix(),t.setMatrixAt(e,this.matrix.matrix)}}const en=1060421,Zi=2639964,Jr=1596562,go=2264256,cp=931141,Qr=16354100,pc=9287613,kr=8060913,ta=15201782,ae=Math.PI/2,lp=-.398,hp=.87,up=.525,dp={narrow:.575,triple:.41,wide:.325,rotary:.425,hammer:.365},Uy=[0,.19,-.19],ky=[0,.12,-.12,.24,-.24],yi={side:.3,height:.565,back:.545};function vh(i){const t=i.aim.x-i.x,e=i.aim.z-i.z;return Math.hypot(t,e)>.03?Math.atan2(t,e):Math.PI}function fp(i){const t=i.glideVelocity;return i.gliding&&Math.hypot(t.x,t.z)>.16?Math.atan2(t.x,t.z):vh(i)}function mc(i,t,e){const n=vh(i),s=Math.sin(n),r=Math.cos(n);let a=lp;e!==void 0&&(i.nozzle==="triple"&&(a+=Uy[e]??0),i.nozzle==="wide"&&(a+=ky[e]??0),i.nozzle==="rotary"&&(a+=e?-.108:.108));const o=up+dp[i.nozzle];return t.set(i.x+s*o+r*a,hp,i.z+r*o-s*a)}function zy(i){i.part("tube",0,1.21,.028,.249,.194,.249,Zi),i.part("armor",0,1.367,.062,.435,.34,.424,en),i.part("armor",0,1.438,.018,.408,.235,.362,ta),i.part("armor",0,1.407,.182,.357,.145,.279,cp,.16),i.part("armor",0,1.294,.142,.283,.161,.324,Qt,.06);for(const t of[-1,1])i.part("box",t*.067,1.42,.294,.128,.048,.063,kr,.27,t*.33,t*.22),i.part("armor",t*.148,1.345,.126,.142,.17,.26,ta,-.09,t*.27,-t*.24),i.part("armor",t*.097,1.555,.108,.095,.235,.141,Rt,-.46,0,-t*.71);i.part("armor",0,1.512,.208,.115,.127,.117,Qr,.14),i.box(0,1.527,-.095,.13,.028,.216,Jr)}function Ny(i){i.part("bevel",0,.685,0,.62,.31,.52,Zi),i.part("armor",0,.788,.015,.661,.145,.597,Rt),i.part("armor",0,.955,-.022,.758,.404,.711,en,.08),i.part("armor",0,1.059,.057,.777,.342,.726,Jr,.14),i.part("armor",0,1.065,.284,.463,.191,.337,ta,.41),i.part("armor",0,1.049,.392,.192,.091,.133,Qr,.43),zy(i);for(const t of[-1,1]){const e=t*.457;i.part("tube",e,.969,0,.344,.263,.344,Zi,0,0,ae),i.part("armor",e,1.036,-.024,.512,.227,.644,en,.15,t*.24,t*.16),i.part("armor",e,1.131,-.022,.541,.242,.627,Qr,.14,t*.24,t*.16),i.part("armor",e,1.221,-.035,.438,.11,.517,ta,.14,t*.24,t*.16),i.part("box",e+t*.051,1.271,-.079,.077,.019,.281,Rt,.14,t*.24,t*.16),i.part("box",t*.244,1.105,.298,.141,.064,.085,kr,.43,t*.24,0),i.part("box",t*.185,.965,-.288,.26,.42,.24,Zi,-.18),i.part("armor",t*.204,1.049,-.351,.3,.452,.317,go,-.24,Math.PI),i.part("armor",t*.204,1.251,-.359,.238,.123,.299,Qt,-.24,Math.PI),i.part("box",t*.204,1.067,-.497,.108,.186,.031,Se,-.22)}i.part("tube",.412,.842,.269,.34,.47,.34,en,ae),i.part("bevel",.412,.842,.368,.403,.243,.403,go,ae),i.part("tube",.412,.842,.518,.405,.102,.405,Qt,ae),i.part("tube",.412,.842,.589,.36,.079,.36,cp,ae),i.part("tube",.412,.842,.64,.251,.039,.251,kr,ae),i.part("tube",.412,.842,.67,.124,.04,.124,Jr,ae);for(const t of[.255,.335,.415])i.box(.412,1.022,t,.204,.068,.035,kr)}function Fy(i){i.part("bevel",0,.542,0,.68,.26,.495,en);for(const t of[-1,1]){const e=yi.side*t,n=yi.height;i.part("box",e,n,-.14,.244,.248,.37,Zi),i.part("bevel",e,n,-.288,.311,.285,.311,Jr,ae),i.part("tube",e,n,-.4,.299,.099,.299,Qt,ae),i.part("tube",e,n,-.473,.28,.115,.28,en,ae),i.part("tube",e,n,-.545+.011,.193,.04,.193,Se,ae)}}function Id(i){i.part("bevel",0,-.082,0,.239,.217,.216,Zi),i.part("tube",0,-.181,.063,.214,.251,.214,en,0,0,ae),i.part("armor",0,-.207,-.012,.302,.248,.257,Jr,-.14),i.part("armor",0,-.202,.13,.261,.116,.284,ta,ae+.18),i.part("box",0,-.162,.19,.147,.047,.036,Rt,-.19),i.part("armor",0,-.391,.066,.377,.106,.514,en),i.part("armor",0,-.343,.061,.363,.137,.48,go,.06),i.part("armor",0,-.339,.225,.356,.108,.267,Qt,.16)}function Oy(i){i.part("tube",0,0,-.296,.322,.507,.322,en,ae),i.part("bevel",0,0,-.227,.343,.355,.343,go,ae),i.part("tube",0,0,-.079,.298,.088,.298,Rt,ae),i.box(0,.163,-.218,.093,.07,.287,Se),i.part("tube",0,0,-.017,.28,.105,.28,Zi,ae)}function By(i,t){const e=dp[i];switch(i){case"narrow":t.part("bevel",0,0,.199,.234,.376,.234,pc,ae),t.part("tube",0,0,.411,.118,.29,.118,en,ae),t.part("tube",0,0,e-.084,.172,.11,.172,Rt,ae),t.part("tube",0,0,e-.018,.136,.036,.136,Se,ae);break;case"triple":t.box(0,0,.106,.54,.192,.158,Qr);for(const n of[-1,0,1]){const s=n*.19;t.part("tube",s,0,.269,.131,.269,.131,en,ae),t.part("tube",s,0,.34,.156,.081,.156,Qt,ae),t.part("tube",s,0,e-.018,.125,.036,.125,Se,ae)}break;case"wide":t.part("bevel",0,0,.13,.573,.24,.196,Qt,-ae),t.box(0,0,.25,.606,.125,.123,en),t.box(0,0,e-.022,.548,.063,.044,Se);for(const n of[-1,1])t.box(n*.286,0,.259,.055,.152,.14,Rt);break;case"rotary":t.part("tube",0,0,.116,.478,.192,.478,en,ae),t.part("tube",0,0,.212,.413,.116,.413,Rt,ae);for(const n of[-1,1]){const s=n*.108;t.part("tube",s,0,.306,.184,.192,.184,pc,ae),t.part("tube",s,0,e-.038,.161,.076,.161,kr,ae)}break;case"hammer":t.part("bevel",0,0,.129,.443,.322,.443,en,-ae),t.part("tube",0,0,.225,.485,.194,.485,Qr,ae),t.part("tube",0,0,.324,.41,.052,.41,en,ae),t.part("tube",0,0,e-.016,.328,.032,.328,Se,ae);for(const n of[-1,1])t.box(n*.236,0,.17,.066,.148,.33,pc)}}class Hy{group=new Ce;upper=we(Ny);lower=we(Fy);boots=[we(Id),we(Id)];arm=we(Oy);heads=Rr.map(t=>we(e=>By(t,e)));mount=new Ce;constructor(){this.group.name="Breakwater • municipal response rig",this.lower.name="Vector drive",this.upper.name="Pilot cab and pulse unit",this.mount.name="Pressure arm",this.group.add(this.upper,this.lower,this.mount),this.lower.add(...this.boots),this.mount.add(this.arm,...this.heads),this.mount.position.set(lp,hp,up),this.heads.forEach((t,e)=>{t.name=Rr[e],t.visible=e===0})}pose(t,e,n,s){const r=!s&&t.gliding,a=r?Math.min(1,Math.hypot(t.glideVelocity.x,t.glideVelocity.z)/zs):0,o=n||r?0:e,c=r&&!n?.185*a:0,l=r?fp(t)-this.group.rotation.y:0;this.lower.rotation.y=l,this.upper.rotation.set(c*Math.cos(l),0,-c*Math.sin(l)+.035*o),this.upper.position.set(0,Math.abs(o)*.048,0);for(let h=0;h<2;h++){const d=h?1:-1,u=this.boots[h];u.position.set(d*.203,.448+Math.max(0,o*d)*.093,r?-.14*a-d*.085:0),u.rotation.x=o*d*.46+c}for(let h=0;h<this.heads.length;h++)this.heads[h].visible=Rr[h]===t.nozzle}}const Vy=[16770771,11527391,16762810,13289983,16772005,12179455,16777215,15188695],Gy=Ks(0,.5,16),Wy=Ks(.453,.5,32),Xy=Ks(0,.5,4),Dd=new yn(1,1),qy={clerk:1.28,courier:1.19,sludge:1.06,dozer:1.25,inspector:1.54,drone:1.93,replicator:1.6,permit:2.45,fund:2.42,market:2.66,developer:3.13};function mn(i,t){const{geometry:e,material:n}=we(i),s=new rn(e,n,t);return s.count=0,s.instanceMatrix.setUsage(ke),s.frustumCulled=!1,s}function Ud(i,t){const e=Object.keys(i),n={};for(const s of e)n[s]=mn(i[s],t);return n}class Yy{group=new Ce;brush=new se;tint=new Dt;back;bars;count=0;constructor(t){const e=new ze({depthWrite:!1});this.back=new rn(Dd,e,Ze+zt*Ie),this.bars=new rn(Dd,e,this.back.instanceMatrix.count);for(const n of[this.back,this.bars])n.count=0,n.instanceMatrix.setUsage(ke),n.frustumCulled=!1,this.group.add(n);this.back.renderOrder=5,this.bars.renderOrder=6,this.brush.quaternion.copy(t)}put(t,e,n,s,r,a){const o=this.count++;this.brush.position.set(t,e,n),this.brush.scale.set(s,.109,1),this.brush.updateMatrix(),this.back.setMatrixAt(o,this.brush.matrix),this.back.setColorAt(o,this.tint.setHex(Pt));const c=(s-.064)*r;this.brush.position.set(t-(s-.064-c)/2,e+.011,n+.011),this.brush.scale.set(c,.061,1),this.brush.updateMatrix(),this.bars.setMatrixAt(o,this.brush.matrix),this.bars.setColorAt(o,this.tint.setHex(a))}show(){if(this.back.count=this.bars.count=this.count,this.count=0,!!this.back.count)for(const t of[this.back,this.bars])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function Zy(i){const t=new ie([0,-.18,0,.21,.03,0,-.21,.03,0,-.15,.12,0,.15,.12,0,0,-.025,0],3),e=new Re;e.setAttribute("position",t);const n=new ze({color:12185087,side:nn,depthTest:!1,depthWrite:!1}),s=new pe(e,n);return s.quaternion.copy(i),s.renderOrder=10,s}const $y={permit:16755817,fund:16768900,market:16745585,developer:16172889,drone:14455228};class jy{rings=new li(Ze*2,.88,5,Wy);marks=new li(Ze*8,.86,5);ringCount=0;markCount=0;put(t,e){if(t.windup<=0)return;const n=Us[t.kind];if(!n||!t.impact){const{radius:c}=be[t.kind];this.ring(t,(c+.76)*Tr,t.kind==="courier"?16745817:Rt);return}const s=t.impact,{radius:r}=n,a=$y[t.kind]??Rt,o=e?.36:t.windup/n.windup;switch(this.ring(s,r,a),t.kind){case"permit":this.frame(s,r*(.53+.1*o),a);break;case"fund":this.ring(s,r*(.53+.28*o),a),this.ticks(s,r*.88,.43,a);break;case"market":this.ring(s,r*(.58+.31*o),a),this.ticks(s,r*.78,r*.44,a);break;case"developer":this.brackets(s,r*.83,a);break;case"drone":this.ring(s,r*(.29+.36*o),a),this.ticks(s,r*.85,.37,a);break}}ring(t,e,n){const s=e*2;this.rings.at(this.ringCount++,t.x,.059,t.z,s,s,n)}mark(t,e,n,s,r){this.marks.at(this.markCount++,t,.067,e,n,s,r)}frame(t,e,n){for(const s of[-e,e])this.mark(t.x+s,t.z,.12,e*2,n),this.mark(t.x,t.z+s,e*2,.12,n)}ticks(t,e,n,s){for(const r of[-e,e])this.mark(t.x+r,t.z,n,.108,s),this.mark(t.x,t.z+r,.108,n,s)}brackets(t,e,n){for(const s of[-1,1])for(const r of[-1,1])this.mark(t.x+s*e,t.z+r*(e-.23),.13,.57,n),this.mark(t.x+s*(e-.23),t.z+r*e,.57,.13,n)}show(){this.rings.show(this.ringCount),this.marks.show(this.markCount),this.ringCount=this.markCount=0}}class Ky{permit=mn(py,Ze);fund=mn(my,Ze);market=mn(gy,Ze);boom=mn(xy,Ze);cable=mn(vy,Ze);hook=mn(_y,Ze);meshes=[this.permit,this.fund,this.market,this.boom,this.cable,this.hook];joint=new se;put(t,e,n,s,r){const{kind:a,windup:o,impact:c}=t,l=Us[a];if(!l||a==="drone")return;const h=t.threat?.duration??(c?l.windup:Qd(a)),d=o>0?Math.max(0,1-o/h):0,u=Vn(0,.7,d),f=Vn(.82,1,d);switch(this.joint.rotation.set(0,n,0,"YXZ"),this.joint.scale.set(1,1,1),this.joint.position.set(t.x,e,t.z),a){case"permit":this.joint.position.y+=u*.22-f*.78,this.write(this.permit,r);break;case"market":this.joint.position.y+=t.open?.43:u*.26-f*.72,this.write(this.market,r);break;case"fund":{const m=.85+u*.16;this.joint.position.x+=Math.sin(n)*m,this.joint.position.y+=1.05,this.joint.position.z+=Math.cos(n)*m,this.joint.rotation.z=s?0:d*d*4.5,this.write(this.fund,r);break}case"developer":this.crane(t,e,n,c,u,r);break}}crane(t,e,n,s,r,a){const o=s?Math.max(.95,Math.hypot(s.x-t.x,s.z-t.z)):1.55,c=s?.52-r*.15:.63,l=.31+r*.79,h=e+1.4;this.joint.position.y=h,this.joint.rotation.x=-c,this.joint.scale.z=o/Math.cos(c),this.write(this.boom,a),this.joint.position.set(t.x+Math.sin(n)*o,h+Math.tan(c)*o,t.z+Math.cos(n)*o),this.joint.rotation.x=0,this.joint.scale.set(1,l,1),this.write(this.cable,a),this.joint.position.y-=l,this.joint.scale.y=1,this.write(this.hook,a)}write(t,e){const n=t.count++;this.joint.updateMatrix(),t.setMatrixAt(n,this.joint.matrix),t.setColorAt(n,e)}}function Jy(i,t){const e=i.gates.reduce((n,s)=>s.x<n.x?s:n).z;for(const n of[0,-1,1,-2,2]){const s=e+n,r=Bt(.5-zt/2,s);let a=r;for(;a<r+zt;){const{ground:o,solid:c}=i.tiles[a];if(c||t.has(a)||o!=="road"&&o!=="rail")break;a++}if(a===r+zt)return s}return e}function Qy({player:i,map:t,deployables:e}){const n=new Map;for(const f of e)n.set(Bt(f.x,f.z),f.kind);const s=Jy(t,n),r=f=>{const m=n.get(f);return t.tiles[f].solid||m==="barrier"||m==="planter"},a=new ks;for(let f=0;f<t.tiles.length;f++)t.tiles[f].z===s&&!r(f)&&a.seed(f,0);a.fill(r);const o=[i];let c=Bt(i.x,i.z);for(;a.distance[c]>1;)c=a.next(c),o.push(t.tiles[c]);const l=a.distance[c]>=0?t.tiles[a.next(c)]:{x:i.x},h=o[o.length-1].z<=s?1:-1;o.push({x:l.x,z:s-.95*h}),o.push({x:l.x,z:s-.28*h});let d=0;for(let f=1;f<o.length;f++)d+=Math.hypot(o[f].x-o[f-1].x,o[f].z-o[f-1].z);const u={x:l.x+h*.34,z:s};return{points:o,length:d,stop:u,facing:h*Math.PI/2,direction:h}}const kd=zt/2+9.5;class tb{group=new Ce;passenger=new se;aboard=!1;travel=0;hatch=we(by);wheels=mn(Sy,4);axle=new se;route;duration=0;constructor(){this.group.add(we(yy),this.hatch,this.wheels),this.turnWheels(0)}update(t,e){const n=t.phase==="defeat";if(!n&&t.phase!=="eviction"){this.group.visible=!1,this.route=void 0,this.aboard=!1,this.travel=0;return}this.route||(this.route=Qy(t),this.duration=t.timer);const s=this.route,r=n?1-t.timer/this.duration:t.stamp,a=Vn(n?.03:.33,n?.48:.64,r),o=Vn(n?.68:.79,.99,r),c=Vn(n?.42:.58,n?.51:.66,r),l=Vn(n?.61:.73,n?.68:.79,r),h=c*(1-l),d=s.direction,u=-d*kd,f=d*kd,m=gn.lerp(u,s.stop.x,a)+(f-s.stop.x)*o;this.group.position.set(m,0,s.stop.z),this.group.rotation.y=s.facing,this.group.visible=a>0&&o<1,this.hatch.position.set(h*.11,0,h*-.66),this.turnWheels(e?0:Math.abs(m-u)/.265);const x=Vn(n?.07:.35,n?.62:.74,r);this.travel=x*s.length,this.aboard=x>=1,this.followPath(s,this.travel),this.passenger.position.y=Vn(.91,1,x)*.24}turnWheels(t){if(this.wheels.count&&this.axle.rotation.x===t)return;this.axle.rotation.x=t;let e=0;for(const n of[-.56,.56])for(const s of[-.85,.85])this.axle.position.set(n,.272,s),this.axle.updateMatrix(),this.wheels.setMatrixAt(e++,this.axle.matrix);this.wheels.count=e,this.wheels.instanceMatrix.needsUpdate=!0}followPath(t,e){const{points:n}=t;for(let s=1;s<n.length;s++){const r=n[s-1],a=n[s],o=a.x-r.x,c=a.z-r.z,l=Math.hypot(o,c);if(e>l&&s<n.length-1){e-=l;continue}const h=l>0?Math.min(1,e/l):1;this.passenger.position.set(r.x+o*h,0,r.z+c*h),this.passenger.rotation.y=Math.atan2(o,c);break}}}class eb{group=new Ce;rig=new Hy;worker=this.rig.group;badge;transport=new tb;perfume=we(t=>{t.part("bevel",0,.27,0,.39,.5,.28,wi),t.box(0,.29,.14,.25,.235,.027,Qt),t.box(0,.325,.16,.15,.038,.015,wi),t.box(0,.254,.16,.09,.021,.015,Pt),t.part("tube",0,.55,0,.155,.13,.155,Rt),t.box(0,.64,0,.16,.13,.155,Pt)});scrap=[mn(t=>{t.part("tube",0,0,0,.85,.53,.85,7501950),t.part("tube",0,.28,0,.43,.13,.43,15790315)},Ar),mn(t=>{t.part("bevel",0,0,0,1.19,.13,.88,16777215),t.part("box",.02,.135,.32,.91,.19,.15,10661299,-.26,0,-.14),t.box(-.31,.098,-.14,.14,.09,.14,15194555),t.box(.29,.098,-.14,.14,.09,.14,15194555)},Ar),mn(t=>{t.part("bevel",0,0,0,.78,.43,.82,6976128);for(const e of[-.25,0,.25])t.part("box",e,.21,.24,.16,.31,.46,15194555,.47,0,e*.9);t.box(0,.045,-.41,.64,.12,.12,4409685)},Ar)];enemies=Ud(rp,Ze);mast=mn(t=>{t.box(0,.1,0,.046,.32,.046,Pt),t.part("bevel",0,.29,0,.18,.13,.18,Rt)},Ze);fins=mn(t=>{for(const e of[-1,1])t.part("box",e*.14,.055,0,.075,.25,.22,10674390,-.32,0,e*-.22)},Ze);defenses=Ud(My,zt*Ie);instances=[...Object.values(this.enemies),...Object.values(this.defenses),this.mast,this.fins];tools=new Ky;brush=new se;shade=new Dt;damp=new Dt(Se);bars;shadows=new li(Ze+2,.28,1,Gy);danger=new jy;cursor=new li(15,.86,5);symbols=new li(4,.94,6,Xy);buildMarks=new li(df,.78,5,Ks(.36,.5,4));ghostMaterial=new ze({transparent:!0,opacity:.43,depthWrite:!1});ghost;constructor(t){this.badge=Zy(t),this.bars=new Yy(t),this.ghost=new pe(this.defenses.planter.geometry,this.ghostMaterial),this.ghost.renderOrder=7,this.group.add(this.worker,this.badge,this.transport.group,this.perfume,this.ghost,this.bars.group),this.group.add(this.cursor.mesh,this.symbols.mesh,this.shadows.mesh,this.buildMarks.mesh),this.group.add(this.danger.rings.mesh,this.danger.marks.mesh),this.group.add(...this.instances,...this.tools.meshes,...this.scrap)}animateWorker(t,e,n){const{player:s,phase:r}=t,a=r==="eviction"||r==="defeat",o=this.transport;o.update(t,n);let c=s.moving?Math.sin(e*16):0;a&&!o.aboard&&(c=Math.sin(o.travel*7.5)),a?(this.worker.position.copy(o.passenger.position),this.worker.rotation.y=o.passenger.rotation.y):(Is(this.worker,s),this.worker.rotation.y=vh(s)),this.worker.rotation.x=!n&&r==="defeat"?.12:0,this.worker.visible=r!=="summary"&&!o.aboard,this.badge.visible=!a&&this.worker.visible,Is(this.badge,s,1.88),this.badge.material.color.setHex(s.hurt>0?16165257:11529471),this.rig.pose(s,c,n,a)}shapeEnemy(t,e,n){const s=this.enemies[t.kind],r=s.count++,o=(n?0:e)*8+t.id*2.39,{mass:c}=be[t.kind];let l=c>3?.017:.036;const h=t.kind==="sludge";t.kind==="drone"?l=t.windup>0?1:.96+Math.sin(o*.71)*.13:h?l=n?.018:.018+Math.sin(o*1.47)*.008:l*=1+Math.sin(o),this.brush.position.set(t.x,l,t.z);const d=t.impact?Math.atan2(t.impact.x-t.x,t.impact.z-t.z):t.facing,u=n||c>=7?0:Math.sin(o)*(h?.015:.038/c);this.brush.rotation.set(0,d,u);const f=t.livery,m=t.airdropped?.76:1,x=c>3?1:.91+(f>>3&7)*.025,g=c>3?1:.93+(f>>6&7)*.022;if(this.brush.scale.set(x*m,g*m,m),this.brush.updateMatrix(),s.setMatrixAt(r,this.brush.matrix),this.shade.setHex(Vy[f&7]).lerp(this.damp,t.wet*.46),s.setColorAt(r,this.shade),this.tools.put(t,l,d,n,this.shade),t.kind==="clerk"||t.kind==="courier"||t.kind==="inspector"){const p=f>>9&3;if(p>1)return;const M=p===0?this.mast:this.fins,v=t.kind==="clerk"?.98:t.kind==="courier"?.62:1.32;this.brush.translateY(v*g*m),this.brush.translateZ(-.1*m),this.brush.updateMatrix(),M.setMatrixAt(M.count++,this.brush.matrix)}}drawFleet(t,e,n){for(const a of this.instances)a.count=0;for(const a of this.tools.meshes)a.count=0;let s=0;if(this.worker.visible){const{x:a,z:o}=this.worker.position;this.shadows.at(s++,a,.051,o+.1,1.29,.925,Pt)}if(this.transport.group.visible){const{position:{x:a,z:o},rotation:{y:c}}=this.transport.group;this.shadows.at(s++,a,.031,o,1.55,2.64,Pt,c)}const r=t.phase==="combat";for(const a of t.enemies){this.shapeEnemy(a,e,n||!r);const{radius:o,mass:c}=be[a.kind],l=a.airdropped?.76:1;if(this.shadows.at(s++,a.x+.08,.045,a.z+.12,o*2.37*l,o*1.8*l,Pt),r&&this.danger.put(a,n),a.hp===a.capacity&&c<7)continue;const h=qy[a.kind]*l;this.bars.put(a.x,h,a.z,o*2.4,a.hp/a.capacity,a.wet>.45?Se:15767913)}this.danger.show(),this.shadows.show(s);for(const a of t.deployables){const o=this.defenses[a.kind];this.brush.position.set(a.x,0,a.z),this.brush.rotation.set(0,0,0),this.brush.scale.set(1,1,1),this.brush.updateMatrix(),o.setMatrixAt(o.count++,this.brush.matrix),a.hp<a.capacity&&this.bars.put(a.x,1,a.z,.83,a.hp/a.capacity,Rt)}this.bars.show(),this.uploadFleet(this.instances),this.uploadFleet(this.tools.meshes)}uploadFleet(t){for(const e of t)e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}feedback(t,e,n,s){const{build:r,player:a,phase:o,pickup:c}=t,l=s?.preview;let h=0;for(const m of s?.suggestions??[]){if(l?.at.x===m.x&&l.at.z===m.z)continue;const x=.56;this.buildMarks.at(h++,m.x,.06,m.z,x,x,2592360,Math.PI/4)}this.buildMarks.show(h);let d=0,u=0;this.ghost.visible=!1;const f=o==="prep"||o==="combat";if(f&&c){const m=n?.21:.21+Math.sin(e*4)*.11;Is(this.perfume,c,m),this.perfume.rotation.y=n?.43:e*1.7,this.symbols.at(u++,c.x,.06,c.z,.86,.86,Rt)}if(this.perfume.visible=f&&!!c,l&&r){const{x:m,z:x}=l.at,g=l.valid?9757865:15560292;this.ghost.visible=!0,this.ghost.geometry=this.defenses[r].geometry,this.ghostMaterial.color.setHex(g),this.ghostMaterial.depthTest=l.valid,Is(this.ghost,l.at,.031);for(const p of[-.47,.47])this.cursor.at(d++,m+p,.065,x,.045,.94,g),this.cursor.at(d++,m,.066,x+p,.94,.045,g);l.valid||(this.cursor.at(d++,m,.069,x,.049,.84,g,Math.PI/4),this.cursor.at(d++,m,.07,x,.049,.84,g,-Math.PI/4))}else if(f&&!r){const{x:m,z:x}=a.aim,g=Math.hypot(m-a.x,x-a.z);if(g>.8&&Math.abs(m)<zt/2&&Math.abs(x)<Ie/2){const p=a.spraying?Se:xn;for(const M of[-.26,.26])this.cursor.at(d++,m+M,.082,x,.19,.035,p),this.cursor.at(d++,m,.082,x+M,.035,.19,p);this.symbols.at(u++,m,.084,x,.104,.104,Qt)}if(g>.14){const p=(m-a.x)/g,M=(x-a.z)/g,v=Math.min(g,.98);this.symbols.at(u++,a.x+v*p,.067,a.z+v*M,.27,.34,Se,Math.atan2(p,M))}}this.cursor.show(d),this.symbols.show(u)}draw(t,e,n,s){this.animateWorker(t,e,n),this.drawFleet(t,e,n);for(const r of this.scrap)r.count=0;for(const r of t.scrap?.parts??[]){if(n&&r.shape!==1)continue;const a=this.scrap[r.shape],o=a.count++,c=Math.min(1,(r.life-r.age)*2.8);this.brush.scale.setScalar(r.size*c),n?(this.brush.position.set(r.originX,.08,r.originZ),this.brush.rotation.set(0,r.originX*3,0)):(this.brush.position.set(r.x,r.y,r.z),this.brush.rotation.set(r.angle,r.angle*.6,r.angle*.33)),this.brush.updateMatrix(),a.setMatrixAt(o,this.brush.matrix),a.setColorAt(o,this.shade.setHex(r.color))}this.uploadFleet(this.scrap),this.feedback(t,e,n,s)}}function zd(i,t,e){function n(s,r,a,o,c,l,h){e?i.box(t-a,r,s-.5,l,c,o,h):i.box(s+.5,r,t-a,o,c,l,h)}n(0,-.238,2.2,4.2,.496,4.6,4215386);for(let s=0;s<14;s++)n(0,.012,.07+s*.32,4.16,.004,.3,s%2?8885132:8227721);n(0,.016,.06,4.18,.004,.24,Pt);for(let s=-5;s<=5;s++)n(s*.38,.02,.06,.2,.004,.2,Rt);for(const s of[-1,1]){n(s*1.78,.017,2.34,.075,.005,4.2,Qt);for(const r of[.34,3.8])n(s*2.08,.14,r,.24,.31,.26,Pt),n(s*2.08,.32,r,.29,.07,.29,Rt);for(let r=0;r<3;r++)n(s*1.22,.018,1+r*.92,.12,.006,.42,Qt)}}function nb(i){for(const[t,e]of[[-15,-12],[-8,-2],[2,9]]){const n=(t+e)/2;i.box(n,-.018,-15.5,e-t,.06,3,3303541);for(let s=t;s<e;s++){for(let r=0;r<3;r++)i.box(s+.5,.017,-16.5+r+me(s,r,7)*.5,.25+me(s,r,11)*.61,.004,.05,r===0?2377557:6399147);for(const r of[-16.95,-14.05])i.box(s+.5,.055,r,.98,.11,.14,7631979),i.box(s+.5,.12,r,.23,.02,.15,s%2?Qt:Rt)}}for(const t of[-10,0]){i.box(t,.005,-15.5,4,.02,3.4,5463908);for(let e=0;e<10;e++)i.box(t,.018,-16.94+e*.32,3.77,.005,.04,8491667);for(const e of[-1,1]){i.box(t+e*1.92,.28,-15.5,.08,.08,3.2,Be);for(const n of[-17,-15.5,-14])i.box(t+e*1.92,.15,n,.14,.32,.14,Pt),i.box(t+e*1.92,.36,n,.16,.08,.16,Rt)}}}function ib(i){for(const t of[12.5,18.5]){for(let e=0;e<5;e++){const n=e>=3,s=(n?e-3.5:e-1)*.31,r=n?.436:.166;i.part("tube",11,r,t+s,.31,3.86,.31,8934979,0,0,Math.PI/2);for(const a of[-1,1])i.part("tube",11+a*1.933,r,t+s,.23,.018,.23,15119229,0,0,Math.PI/2)}for(const e of[9.58,12.42])i.box(e,.298,t,.09,.6,.95,Pt);for(const e of[-.16,.16])i.box(11,.59,t+e,3.8,.055,.15,14411495);for(const e of[6,7,8,14,15,16])i.box(e,.016,t,.56,.01,.11,Be)}for(let t=0;t<8;t++)i.part("box",6.15+t*1.33,.012,13.3+t*.62,.89,.009,.092,12943927,0,-.436)}function sb(i,t){const e=Mn(t);zd(i,e,!1),zd(i,e,!0),t==="europe"&&nb(i),t==="canada"&&ib(i)}const _i=112,zl=Math.PI*2;function Nd(i,t,e){const n=[],s=[],r=[],a=new Dt;for(const[c,[l,h,d]]of i.entries())for(let u=0;u<_i;u++){const f=u*zl/_i,m=Math.max(0,Xi(f,e)+l);if(n.push(m*Math.cos(f),h,m*Math.sin(f)),a.setHex(d).multiplyScalar(.94+.06*me(u,c,24)),s.push(a.r,a.g,a.b),c===0)continue;const x=(c-1)*_i+u,g=(c-1)*_i+(u+1)%_i;r.push(x,g,x+_i,g,g+_i,x+_i)}const o=new Re;return o.setAttribute("position",new ie(n,3)),o.setAttribute("color",new ie(s,3)),o.setIndex(r),o.computeVertexNormals(),new pe(o,t)}const rb=new qs({vertexColors:!0});class ab{group=new Ce;time={value:0};seaMaterial=new ze({vertexColors:!0});beach;sea;constructor(t){const e=Mn(t),n=t==="canada";this.beach=Nd([[-e-1,-.07,10263426],[-4.42,-.055,n?11912378:10857863],[-4.3,.006,n?9349800:11903360],[-4.16,.007,n?8954538:6582388],[-1.4,.007,n?7901080:5005157],[-1.28,.008,n?12437956:14864293],[-.48,.008,n?12831683:15192739],[.74,-.075,n?12503752:14469279],[1.32,-.36,n?10400172:12891530],[1.85,-.65,n?8494492:9608835]],rb,t),this.seaMaterial.customProgramCacheKey=()=>`sea-${e}`,this.seaMaterial.onBeforeCompile=s=>{s.uniforms.uSurfClock=this.time,s.vertexShader=`varying vec2 vSea;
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
         diffuseColor.rgb += .023*smoothstep(.78,.97,rip)*smoothstep(1.7,4.,edge) * (.5+.5*sin(vSea.x*.78-vSea.y*.81+uSurfClock*.29)); `)},this.sea=Nd([[.36,-.49,n?7904155:8436142],[2.4,-.49,n?6853531:6464927],[5,-.49,n?5537421:4357769],[12,-.49,n?4549501:3563380],[155,-.49,n?4549501:3563380]],this.seaMaterial,t),this.group.add(this.sea,this.beach)}update(t,e){this.time.value=e?0:t}dispose(){this.sea.geometry.dispose(),this.beach.geometry.dispose(),this.seaMaterial.dispose()}}function ob(i,t){const e=Mn(t)*2;for(let o=0;o<e;o++){const c=zl*(o+.5)/e,l=Xi(c,t)-2.8,h=l*Math.cos(c),d=l*Math.sin(c);Math.min(Math.abs(h),Math.abs(d))<2.8||t==="europe"&&d<-12&&Math.abs(h)<15||i.part("box",h,.014,d,.88,.008,.075,16767892,0,-c-Math.PI/2)}for(const o of[.48,1.17,2.15,2.82,3.64,4.13,5.09,5.76]){const c=Xi(o,t)-.86,l=c*Math.cos(o),h=c*Math.sin(o),d=-o-Math.PI/2,u=Math.sin(o),f=-Math.cos(o);i.part("box",l,.27,h,1.14,.085,.29,9858384,0,d),i.part("box",l-Math.cos(o)*.12,.43,h-Math.sin(o)*.12,1.14,.16,.063,11501657,0,d);for(const m of[-.38,.38])i.part("box",l+m*u,.125,h+m*f,.065,.25,.24,Pt,0,d)}const n=-.81,s=Xi(n,t)+2.85,r=Math.cos(n)*s,a=Math.sin(n)*s;i.part("rock",r,-.43,a,2.9,1.33,2.4,8225140,0,.3),i.part("bevel",r,.28,a,1.05,.64,1.05,9799799),i.part("bevel",r,.95,a,.83,.97,.83,Qt),i.part("bevel",r,1.59,a,.72,.38,.72,Be),i.part("bevel",r,1.96,a,.66,.52,.66,Qt),i.part("tube",r,2.26,a,.86,.09,.86,Pt),i.part("tube",r,2.49,a,.5,.42,.5,16762983),i.part("bevel",r,2.76,a,.78,.17,.78,Be),i.part("tube",r,2.95,a,.05,.32,.05,Pt);for(let o=0;o<34;o++){const c=zl*(o+me(o,5,12)*.46)/34,l=Xi(c,t)+.48+me(o,3,7)*1.95;if(Math.cos(c)>0&&Math.abs(Math.sin(c)*l+.5)<3.3||Math.sin(c)>0&&Math.abs(Math.cos(c)*l-.5)<3.3)continue;const h=.26+me(o,5,22)*.71;i.part("rock",Math.cos(c)*l,-.36,Math.sin(c)*l,h*1.29,h*.66,h,re(9542026,.8+me(o,3,12)*.36),0,c)}}const Bn=8,Ge=128;function sa(i){const t=i%Bn/Bn,e=1-Math.floor(i/Bn)/Bn,n=4/(Bn*Ge);return[t+n,e-1/Bn+n,t+1/Bn-n,e-n]}const Wa=sa(0);function cb(i){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function gc(i){const t=Math.round(i);return"rgb("+t+","+t+","+t+")"}function lb(i,t,e){const n=i.createImageData(Ge,Ge);for(let s=0;s<n.data.length;s+=4){const r=s/4%Ge,a=Math.max(0,1-Math.min(Math.abs(r-31),Math.abs(r-94))/18),o=229+(e()-.5)*28-11*a;n.data[s]=n.data[s+1]=n.data[s+2]=o,n.data[s+3]=255}if(i.putImageData(n,0,0),t%4===2){i.strokeStyle="#aaa7a1",i.lineWidth=1.7;let s=18+e()*36,r=18+e()*24;i.beginPath(),i.moveTo(s,r);for(let a=0;a<8;a++)s+=e()*12-2,r+=e()*9+1,i.lineTo(s,r);i.stroke()}if(t===17){i.save(),i.translate(62,64),i.fillStyle="#494e50",i.beginPath(),i.arc(0,0,23,0,Math.PI*2),i.fill(),i.strokeStyle="#f1ead5",i.lineWidth=2,i.beginPath(),i.arc(0,0,21,.15,3.9),i.stroke(),i.fillStyle="#919695",i.beginPath(),i.arc(0,0,17,0,Math.PI*2),i.fill(),i.rotate(-.45);for(let s=-10;s<=10;s+=5){const r=Math.sqrt(140-s*s);i.fillStyle="#41494b",i.fillRect(-r,s,r*2,2.4)}i.restore()}else if(t===18){i.fillStyle="#b7b9b6",i.fillRect(20,33,75,58),i.strokeStyle="#9b9e9a",i.lineWidth=2,i.strokeRect(20,33,75,58),i.strokeStyle="#c9c9c1",i.lineWidth=1.2;for(let s=0;s<13;s++){const r=24+e()*65,a=38+e()*45;i.beginPath(),i.moveTo(r,a),i.lineTo(r+2,a+1),i.stroke()}}}function hb(i,t,e){i.fillStyle="#9f9e9a",i.fillRect(0,0,Ge,Ge);const n=t?5:2,s=t?41:61,r=Ge-8,a=r/n;for(let o=-1;o<=n;o++)for(let c=-1;c<=Math.ceil(r/s);c++){const l=4+c*s+(o&1)*s/2,h=4+o*a;i.fillStyle=gc(241+e()*13),i.fillRect(l+.8,h+.7,s-1.5,a-1.6),i.fillStyle=gc(215+e()*27),i.fillRect(l+1.8,h+2.1,s-3.2,a-3.7),i.fillStyle=gc(164+e()*17),i.fillRect(l+2,h+a-2.6,s-2.9,1.4)}i.fillStyle="rgba(77,70,62,0.12)";for(let o=0;o<475;o++)i.fillRect(e()*Ge,e()*Ge,1+e()*1.2,1)}function ub(i,t,e){i.fillStyle=t?"#f5f7f5":"#f1f3eb",i.fillRect(0,0,Ge,Ge);for(let n=0;n<(t?26:84);n++){const s=e()*Ge,r=e()*Ge;i.lineWidth=t?1.8:1,i.strokeStyle=t?"rgba(147,171,185,0.27)":"rgba(80,113,77,0.28)",i.beginPath(),t?(i.moveTo(s,r),i.quadraticCurveTo(s+4,r-2,s+7+e()*7,r-1)):(i.moveTo(s-2,r-2),i.lineTo(s,r+1),i.lineTo(s+1.6,r-3)),i.stroke()}}class db{material;constructor(){const t=document.createElement("canvas");t.width=t.height=Ge*Bn;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=n.height=Ge;const s=n.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,t.width,t.height);for(let a=1;a<51;a++){const o=cb(a*8971);a<=18?lb(s,a,o):a<35?hb(s,a>=27,o):ub(s,a>=43,o),e.drawImage(n,a%Bn*Ge,Math.floor(a/Bn)*Ge)}const r=new dh(t);r.colorSpace=tn,r.anisotropy=2,this.material=new qs({map:r,vertexColors:!0,flatShading:!0})}dispose(){this.material.map?.dispose(),this.material.dispose()}}function fb(i,t){const e=me(i,t,132);return e<.022?17:e>.956?18:1+Math.floor(me(i,t,120)*16)}const Nl=10585708,pb=4737349,mb=15717537;function gb(i,t,e,n){const{x:s,z:r}=t,a=(n==="europe"?27:19)+Math.floor(me(s,r,11)*8);i.tile(s,.002,r,re(e,.98+me(s,r,4)*.07),sa(a))}function Fl(i,t,e,n){const{x:s,z:r,ground:a}=t,o=Math.abs(r)<Rc[n].cross||a==="rail";i.tile(s,-.005,r,re(e,.97+me(s,r,4)*.055),sa(fb(s,r)),o);const{avenue:c,cross:l}=Rc[n],h=Math.abs(s)<c,d=Math.abs(r)<l;if(a==="rail"){for(const u of[-.25,.25])i.box(s,.008,r+u,1,.011,.075,pb),i.box(s,.017,r+u,1,.009,.026,11773582);for(const u of[-.31,.29])i.box(s+u,.003,r,.072,.011,.78,6642512)}else if(h&&!d&&s===.5&&Math.floor(r)%2===0){const u=n==="canada"?15778636:15193509;i.box(0,.006,r,.067,.009,.68,u),n==="canada"&&i.box(.13,.006,r,.04,.009,.68,u)}else d&&!h&&r===-.5&&Math.floor(s)%2===0&&i.box(s,.005,0,.61,.009,.057,mb);if(h&&Math.abs(r)===l+.5)for(const u of[-.32,0,.32])i.box(s+u,.008,r,.14,.01,.54,14866107);if(n==="canada"&&h&&!d&&Math.abs(s)===c-.5){const u=.14+me(s,r,7)*.2;i.box(s+Math.sign(s)*.28,.003,r,u,.012,.98,10663100)}}function xb(i,t,e,n){const{x:s,z:r}=t,a=me(s,r,13),o=n==="canada",c=(o?43:35)+Math.floor(a*8),l=Math.sin(s*.52+r*.28)*.04+Math.cos(r*.64-s*.18)*.025;if(i.tile(s,-.001,r,re(e,.98+l+a*.04),sa(c)),t.solid){o&&bb(i,t);return}if(a<.12){const h=r<0&&Math.abs(s)>12?1.2+a:.33+a;mo(i,s+.24,r-.18,h,o,a*30)}else if(a>.67)for(let h=0;h<3;h++){const d=s+me(s,r,h+7)*.58-.29,u=r+me(s,r,h+31)*.58-.29;i.part("rock",d,.054,u,.29,.15,.2,o?14739426:re(e,.61+h*.09),0,h)}}function vb(i,{x:t,z:e}){i.box(t,-.039,e,.996,.071,.996,re(Nl,.83+me(t,e,77)*.21));for(const n of[-.24,.24])i.box(t+n,.008,e,.105,.011,.93,re(Nl,.74));me(t,e,78)>.67&&i.part("rock",t-.24,.06,e+.26,.19,.16,.21,7761764)}function _b(i,t){const e=t==="canada";for(const n of[-14.04,-7.9,-3.2,3.9,8.6,14.06])mo(i,n,-11.39,.87+me(n,-11.39,3)*.53,e,n*2),Dl(i,n+.44,-11.36);for(const n of[-13.7,-5.3,5.75,12.35])mo(i,n,11.2,.54+me(n,11.2,3)*.28,e,n*3),Dl(i,n+.56,11.47);t==="europe"&&yb(i)}function Mb(i){for(const{angle:t,c:e}of[{angle:2.72,c:12807240},{angle:-.35,c:14600350}]){const n=Xi(t)+3.5,s=n*Math.cos(t),r=n*Math.sin(t),a=-.41;i.part("bevel",s,a-.11,r,.88,.27,2.21,e,Math.PI,.05),i.part("bevel",s,a+.029,r,.73,.073,1.97,15325366),i.box(s,a+.055,r+.19,.51,.05,.82,8413268),i.box(s,a+.395,r+.17,.044,.7,.047,Qt),i.part("ridge",s+.13,a+.167,r+.14,.43,.52,.028,15588290,0,0,-.19);for(let o=0;o<3;o++)i.box(s-.29+o*.29,-.47,r+1.25,.192,.02,.09+o*.06,8497316)}}function yb(i){for(const n of[-.25,.25])i.box(16.8,.04,-2.5+n,3.3,.06,.048,7171162);i.box(16.8,.45,-2.5,2.65,.34,.78,11893563),i.box(16.8,.74,-2.5,2.49,.43,.77,14663035),i.box(16.8,.97,-2.5,2.54,.12,.87,5660244);for(let n=-3;n<=3;n++)i.box(16.8+n*.33,.74,-2.5+.391,.23,.24,.034,4085076),i.box(16.8+n*.33,.57,-2.5+.404,.22,.031,.035,Qt);for(const n of[-.82,.82])i.part("tube",16.8+n,.23,-2.5+.22,.27,.61,.27,Pt,Math.PI/2);for(const n of[-.28,.29])i.part("box",16.8+n,1.16,-2.5,.42,.047,.035,Pt,0,0,n>0?-.67:.67);i.box(16.8,1.336,-2.5,.45,.046,.08,Pt)}function bb(i,{x:t,z:e}){for(let n=0;n<3;n++){const s=(n-1)*.31,r=(me(t,e,40+n)-.5)*.41,a=.28+me(t,e,n)*.29,o=re(15003373,.88+n*.055);i.part("rock",t+s,a*.37,e+r,.6,a,.73,o,0,n)}}function Sb(i,t){const e=Math.abs(t.x)>Math.abs(t.z),n=Math.sign(e?t.x:t.z),s=t.x+(e?n*.37:0),r=t.z+(e?0:n*.37),a=4.65,o=e?-n*Math.PI/2:n>0?Math.PI:0,c=e?0:1,l=e?1:0;i.part("box",s,.011,r,a,.015,.32,Pt,0,o);for(let h=-6;h<=6;h++){const d=s+c*h*.35,u=r+l*h*.35;i.part("box",d,.022,u,.18,.005,.265,Rt,0,o+.26)}for(const h of[-a*.53,a*.53]){const d=s+c*h,u=r+l*h;i.part("bevel",d,.24,u,.48,.47,.54,Pt),i.box(d,.52,u,.24,.15,.27,12672838),i.box(d,.607,u,.27,.035,.31,Rt)}}function wb(i,{x:t,z:e}){i.part("bevel",t,.13,e,.86,.22,.66,Pt),i.box(t,.5,e,.72,.72,.51,wi),i.box(t,.82,e,.9,.41,.57,Qt),i.box(t,.802,e+.297,.72,.29,.04,Pt),i.box(t,.808,e+.324,.6,.21,.025,7685691),i.box(t-.183,.805,e+.343,.044,.123,.018,Qt),i.part("box",t-.111,.808,e+.343,.065,.031,.018,Qt,0,0,-.5),i.box(t+.053,.836,e+.343,.169,.021,.018,Qt),i.box(t+.02,.779,e+.343,.103,.021,.018,wi),i.box(t+.28,1.1,e-.1,.031,.22,.031,Pt),i.part("ball",t+.28,1.25,e-.1,.105,.105,.105,wi),i.box(t,.48,e+.273,.45,.12,.039,Qt),i.box(t+.063,.48,e+.3,.21,.024,.018,wi)}function Eb(i,t){const{x:e,z:n,w:s,d:r}=t;for(let a=0;a<14;a++){const o=me(e,n,100+a)-.5,c=me(e,n,200+a)-.5,l=Math.max(.22,.72-Math.hypot(o,c)),h=a%3?9799798:8933705;i.part("rock",e+o*s,l/2,n+c*r,.62,l,.55,h,.35,a*.57)}for(const a of[-.41,.41])i.box(e+a*s,.33,n+r/2,.08,.68,.1,Pt);i.box(e,.53,n+r/2,s*.85,.23,.096,Be);for(let a=-3;a<4;a++)i.part("box",e+a*.35,.53,n+r/2+.056,.15,.23,.024,Rt,0,0,-.32)}function Tb(i,{x:t,z:e,w:n,d:s}){i.box(t,.041,e,n*.97,.096,s*.97,Nl),i.box(t,.17,e,n*.55,.27,s*.53,9213073);for(const r of[-1,1]){const a=t+r*n*.34;i.box(a,.82,e-s*.32,.12,1.64,.12,Be),i.box(a,.82,e+s*.32,.12,1.64,.12,Be),i.box(a,1.47,e,.12,.12,s*.69,Rt),i.box(a,.55,e,.12,.12,s*.69,Rt),i.box(a,.18,e+s*.32,.29,.36,.28,Pt)}i.box(t,1.47,e-s*.32,n*.72,.12,.12,Rt),i.box(t,.55,e+s*.32,n*.73,.19,.12,Be);for(let r=-3;r<=3;r++)i.part("box",t+r*n*.094,.55,e+s*.32+.065,.1,.17,.022,Rt,0,0,-.3)}function Ab(i,t){const e=document.createElement("canvas");e.width=512,e.height=92;const n=e.getContext("2d");n.fillStyle="#263d40",n.fillRect(0,0,512,92),n.fillStyle="#f6eacf",n.fillRect(4,4,504,84),n.fillStyle="#e6ab44",n.fillRect(4,4,79,84),n.fillStyle="#263d40",n.font="bold 43px monospace",n.textBaseline="middle",n.textAlign="center",n.fillText(String(t+1).padStart(2,"0"),44,49),n.textAlign="left",n.font="bold 39px sans-serif",n.fillText(i,100,48,390);const s=new dh(e);s.colorSpace=tn;const r=new S1(new If({map:s,depthTest:!1,depthWrite:!1}));return r.renderOrder=8,r.scale.set(3.55,.638,1),r}const Fd=new yn(1,1),Cb=new ze({color:Pt,depthWrite:!1,depthTest:!1});class Rb{group=new Ce;original;closed;site;towers;marker;back;fill;constructor(t,e,n,s){this.original=we(a=>{e===2?fy(a,t,n):sp(a,t,n,!0)}),this.closed=we(a=>Eb(a,t)),this.site=we(a=>Tb(a,t)),this.towers=we(a=>Ll(a,t,e,n==="canada")),this.marker=Ab(t.name,e);const r=e===2?1.65:3.16;Is(this.marker,t,r),this.back=new pe(Fd,Cb),this.fill=new pe(Fd,new ze({color:Rt,depthTest:!1,depthWrite:!1}));for(const a of[this.back,this.fill])a.quaternion.copy(s),Is(a,t,r-.39),a.position.z+=.06;this.back.scale.set(3.55,.17,1),this.fill.scale.set(3.44,.093,1),this.back.renderOrder=8,this.fill.renderOrder=9,this.group.add(this.original,this.closed,this.site,this.towers,this.marker,this.back,this.fill)}update(t,e,n,s,r){const a=Vn(.31,.72,e),o=t.hp>0,c=a>0;this.original.visible=o&&!t.construction&&!c,this.closed.visible=!o&&!t.construction&&!c,this.site.visible=!!t.construction&&!c,this.towers.visible=c,this.towers.scale.y=n?1:.16+a*.84,this.marker.visible=!c&&!s,this.back.visible=this.fill.visible=!c&&!s&&r;const l=Math.max(0,t.hp/t.capacity);this.fill.scale.x=3.44*l,this.fill.position.x=t.x-1.72*(1-l),this.fill.material.color.setHex(l>.55?Rt:l>.25?14909763:Be),this.marker.material.color.setHex(t.construction?15907953:o?16777215:13667191)}dispose(){this.original.geometry.dispose(),this.closed.geometry.dispose(),this.site.geometry.dispose(),this.towers.geometry.dispose(),this.marker.material.map?.dispose(),this.marker.material.dispose(),this.fill.material.dispose()}}const Pb={road:(i,t,e)=>Fl(i,t,Ei[e].road,e),rail:(i,t,e)=>Fl(i,t,Ei[e].road,e),paving:(i,t,e)=>gb(i,t,Ei[e].stone,e),garden:(i,t,e)=>xb(i,t,Ei[e].green,e),construction:vb};function Lb(i){return we(t=>{ob(t,i.district),sb(t,i.district),i.district==="croatia"&&Mb(t),_b(t,i.district);const e=Mn(i.district)-2.5;for(const n of i.gates)n.x===e||n.z===e||Sb(t,n);wb(t,i.helper)})}const gr=zt*4;class Ib{constructor(t){this.map=t,this.ground=t.tiles.map(n=>n.ground);const e=Math.ceil(t.tiles.length/gr);this.chunks=Array.from({length:e},(n,s)=>this.paintChunk(s)),this.group.add(...this.chunks)}map;group=new Ce;ground;chunks;atlas=new db;update(){const{tiles:t}=this.map;let e=0;for(let n=0;n<t.length;n++){const{ground:s}=t[n];s!==this.ground[n]&&(this.ground[n]=s,e|=1<<Math.floor(n/gr),n+zt<t.length&&(e|=1<<Math.floor((n+zt)/gr)))}for(let n=0;e&&n<this.chunks.length;n++){const s=1<<n;if(!(e&s))continue;e^=s;const r=this.chunks[n];r.geometry.dispose(),this.group.remove(r),this.chunks[n]=this.paintChunk(n),this.group.add(this.chunks[n])}}paintChunk(t){const{district:e,tiles:n}=this.map,s=t*gr,r=Math.min(n.length,s+gr),a=new Qf(this.atlas.material,[(Wa[0]+Wa[2])/2,(Wa[1]+Wa[3])/2]);for(let o=s;o<r;o++){const c=n[o];if(ql(c)){const l=Gn(c,e);if(l<0)continue;if(c.ground==="rail"||c.ground==="road"&&l>4.1){Fl(a,c,Ei[e].road,e);continue}const h=e==="canada",d=me(c.x,c.z,67),u=c.ground==="garden"?h?11716285:9873020:c.ground==="road"?h?10202023:12364424:h?12963780:14929056;a.tile(c.x,-.003,c.z,re(u,.97+d*.055),sa((c.ground==="garden"?h?43:35:19)+Math.floor(d*8))),c.ground==="garden"&&d>.976?mo(a,c.x,c.z,.41+me(c.x,c.z,7)*.33,h,d*20):c.ground==="garden"&&d<.065&&a.part("rock",c.x,.07,c.z,.3,.2,.39,re(u,.8),0,d*32);continue}Pb[c.ground](a,c,e),!(c.solid||c.ground!=="construction"||n[o-zt]?.ground==="construction")&&(o%2===0&&Dl(a,c.x,c.z-.41,!0),a.box(c.x+.25,.07,c.z-.41,.45,.13,.1,13603930))}return a.mesh()}dispose(){for(const t of this.chunks)t.geometry.dispose();this.atlas.dispose()}}class Db{edges;claimed;constructor(t){this.edges=new li(t*2+zt+Math.ceil(t/zt),.86,4),this.edges.mesh.name="claimed-ground-boundaries",this.claimed=new Uint8Array(t)}get mesh(){return this.edges.mesh}update(t){let e=!1;for(let r=0;r<t.length;r++){const a=t[r],o=Number(a.claimed&&!a.solid);e||=this.claimed[r]!==o,this.claimed[r]=o}if(!e)return;const n=11900916;let s=0;for(let r=0;r<t.length;r++){if(!this.claimed[r])continue;const{x:a,z:o}=t[r],c=r%zt;(!c||!this.claimed[r-1])&&this.edges.at(s++,a-.46,.036,o,.072,1,n),(c===zt-1||!this.claimed[r+1])&&this.edges.at(s++,a+.46,.036,o,.072,1,n),this.claimed[r-zt]||this.edges.at(s++,a,.036,o-.46,1,.072,n),this.claimed[r+zt]||this.edges.at(s++,a,.036,o+.46,1,.072,n)}this.edges.show(s)}dispose(){this.edges.dispose()}}let xc;function Ub(i){if(!xc){const n=document.createElement("canvas");n.width=n.height=96;const s=n.getContext("2d");s.fillStyle=s.shadowColor="#fff",s.shadowBlur=20,s.fillRect(22,22,52,52),xc=new dh(n)}const t=[...i.buildings,...i.objectives],e=new li(t.length,.32);e.mesh.material.map=xc;for(let n=0;n<t.length;n++){const{x:s,z:r,w:a,d:o}=t[n];e.at(n,s+.62,.006,r-.47,a*1.96+.61,o*1.88+.52,Pt)}return e.show(t.length),e}const kb=new ia(1),zb=new ze({color:Se});class Nb{constructor(t,e){this.map=t,this.coast=new ab(t.district),this.scenery=Lb(t),this.terrain=new Ib(t);const n=t.district==="canada";this.blocks=we(r=>{t.buildings.forEach((a,o)=>{n&&a.style!==1&&a.d>1?Ll(r,a,o,n):sp(r,a,t.district)})}),this.newBlocks=we(r=>t.buildings.forEach((a,o)=>Ll(r,a,o,n))),this.properties=t.objectives.map((r,a)=>new Rb(r,a,t.district,e)),this.taps=t.taps.map(r=>[we(a=>Il(a,r)),we(a=>Il(a,r,n?"frozen":"closed"))]),this.claims=new Db(t.tiles.length),this.shades=Ub(t),t.district==="croatia"&&(this.spray=new rn(kb,zb,6),this.spray.frustumCulled=!1,this.spray.instanceMatrix.setUsage(ke),this.group.add(this.spray)),this.supplies=new li(t.taps.length*3+2,1,1),this.group.add(this.scenery,this.coast.group,this.terrain.group,this.blocks,this.newBlocks,this.claims.mesh,this.supplies.mesh,this.shades.mesh);for(const r of this.properties)this.group.add(r.group);for(const r of this.taps)this.group.add(...r);const s=t.taps.length*3;this.supplies.at(s,t.helper.x,.013,t.helper.z,.92,.91,Pt),this.supplies.at(s+1,t.helper.x,.015,t.helper.z,.76,.75,Rt),this.updateTaps()}map;group=new Ce;scenery;coast;nextTerrainCheck=0;nextClaimCheck=0;terrain;blocks;newBlocks;properties;spray;pump=new se;shades;taps;supplies;claims;update(t,e,n,s=!1){const{stamp:r}=t,a=Vn(.42,.83,r);this.blocks.visible=a===0,this.newBlocks.visible=a>0,this.newBlocks.scale.y=n?1:.4+a*.6,this.coast.update(e,n),e>=this.nextTerrainCheck&&(this.terrain.update(),this.nextTerrainCheck=e+.2),e>=this.nextClaimCheck&&(this.claims.update(this.map.tiles),this.nextClaimCheck=e+1/15);for(let o=0;o<this.properties.length;o++)this.properties[o].update(this.map.objectives[o],r,n,s,!t.call||t.call.target===o);this.updateTaps(),this.updateFountain(e,r,n)}updateTaps(){let t=!1;for(let e=0;e<this.taps.length;e++){const[n,s]=this.taps[e],{x:r,z:a,active:o}=this.map.taps[e];if(n.visible===o&&s.visible!==o)continue;n.visible=o,s.visible=!o,t=!0;const c=e*3;this.supplies.at(c,r,.013,a,.96,.96,o?xn:Pt),this.supplies.at(c+1,r,.016,a,.79,.79,o?7515836:12101024),this.supplies.at(c+2,r,.018,a,.66,.66,o?11649978:12240840)}t&&this.supplies.show(this.taps.length*3+2)}updateFountain(t,e,n){if(!this.spray)return;const s=this.map.objectives[2];if(this.spray.visible=!n&&!s.construction&&s.hp>0&&e<=.31,!!this.spray.visible){for(let r=0;r<this.spray.count;r++){const a=(t*1.3+r/this.spray.count)%1,o=r*2.4,c=a*a*.88;this.pump.position.set(s.x+Math.cos(o)*c,.78+Math.sin(a*Math.PI)*.43-.45*a,s.z+Math.sin(o)*c),this.pump.scale.set(.039,.077-.045*a,.039),this.pump.updateMatrix(),this.spray.setMatrixAt(r,this.pump.matrix)}this.spray.instanceMatrix.needsUpdate=!0}}dispose(){this.coast.dispose(),this.scenery.geometry.dispose(),this.terrain.dispose(),this.blocks.geometry.dispose(),this.newBlocks.geometry.dispose();for(const t of this.properties)t.dispose();for(const t of this.taps)for(const e of t)e.geometry.dispose();this.claims.dispose(),this.supplies.dispose(),this.shades.dispose(),this.spray?.dispose()}}const Ol=8,zr=5,Fb=6,Od=new yn(1,1,30,7),Ob={narrow:[.8,1,.24,.26],triple:[.88,.91,.35,.43],wide:[.76,.42,.16,.63],rotary:[1.01,.9,1.1,.53],hammer:[2.28,1,.36,1],burst:[2.35,1,.6,.88],thruster:[1.06,1,0,0]},Bb=new sn({transparent:!0,depthWrite:!1,side:nn,forceSinglePass:!0,vertexShader:`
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
    }`}),xr=i=>new Ki(new Float32Array(Ol*i),i).setUsage(ke);class Hb{geo=new Yf;mouths=xr(4);tips=xr(4);streams=xr(4);styles=xr(4);sweeps=xr(2);mesh=new pe(this.geo,Bb);lanes=Array.from({length:Ol},(t,e)=>({x:0,z:0,y:0,ex:0,ez:0,ey:0,lastX:0,lastZ:0,lagX:0,lagZ:0,front:0,tail:0,travel:0,flow:e*.67,width:1,alpha:1,mode:"narrow",seen:!1,alive:!1}));burstTime=0;constructor(){this.geo.setIndex(Od.index);for(const t of["position","uv"])this.geo.setAttribute(t,Od.getAttribute(t));this.geo.setAttribute("mouth",this.mouths),this.geo.setAttribute("tip",this.tips),this.geo.setAttribute("stream",this.streams),this.geo.setAttribute("style",this.styles),this.geo.setAttribute("sweep",this.sweeps),this.mesh.name="Traveling water",this.mesh.renderOrder=6,this.mesh.frustumCulled=!1,this.clear()}feed(t,e,n,s,r,a,o,c){const l=this.lanes[t],h=n.x-e.x,d=n.z-e.z,u=Math.hypot(h,d);if(u<.1){l.alive=!1;return}(!l.alive||l.mode!==s||l.tail>0)&&(l.front=l.tail=0,l.lastX=h,l.lastZ=d);const f=c||s==="thruster"?1:-Math.expm1(-o*12.5);l.lastX+=(h-l.lastX)*f,l.lastZ+=(d-l.lastZ)*f;const m=l.lastX-h,x=l.lastZ-d,g=Math.min(1,Math.min(u*.24,1.65)/(Math.hypot(m,x)||1));l.lagX=m*g,l.lagZ=x*g,l.x=e.x,l.y=e.y,l.z=e.z,l.ex=n.x,l.ey=s==="thruster"?e.y-.145:.095,l.ez=n.z,l.mode=s,l.width=r,l.alpha=a,l.travel=Math.max(.052,Math.min(.18,u/(s==="hammer"?75:53))),l.seen=l.alive=!0,t===zr&&(this.burstTime=.18)}draw(t,e){let n=0;for(let s=0;s<Ol;s++){const r=this.lanes[s];if(!r.alive)continue;const a=r.seen||s===zr&&this.burstTime>0;if(r.seen=!1,r.front=s!==zr||e?1:Math.min(1,r.front+t/r.travel),a||(r.tail=e||r.mode==="thruster"?1:Math.min(1,r.tail+t/r.travel)),r.tail>=r.front){r.alive=!1;continue}e||(r.flow=(r.flow+t)%1024),this.mouths.setXYZW(n,r.x,r.y,r.z,r.width),this.tips.setXYZW(n,r.ex,r.ey,r.ez,r.alpha*(1-.58*r.tail)),this.streams.setXYZW(n,r.tail,r.front,r.flow,+(r.mode==="thruster")),this.styles.setXYZW(n,...Ob[r.mode]),this.sweeps.setXY(n++,r.lagX,r.lagZ)}this.burstTime=Math.max(0,this.burstTime-t),this.geo.instanceCount=n,this.mesh.visible=n>0,n&&(this.mouths.needsUpdate=this.tips.needsUpdate=this.streams.needsUpdate=this.styles.needsUpdate=this.sweeps.needsUpdate=!0)}clear(){for(const t of this.lanes)t.alive=t.seen=!1;this.burstTime=this.geo.instanceCount=0,this.mesh.visible=!1}}function Vb(i,t={x:0,z:0}){const e=-.56+.63*Math.sin(i*.113)+.24*Math.sin(i*.29),n=1.65+.71*Math.sin(i*.47)+.33*Math.sin(i*1.13);return t.x=Math.cos(e)*n,t.z=Math.sin(e)*n,t}const vc=52;function Gb(i,t,e){if(e)return 0;const n=Math.min(1,Math.max(0,(t-24)/72));return Math.round((6+46*Math.max(0,Math.min(1,i))**1.65)*(1-.55*n))}const _c=new yn(1,1),Wb=new sn({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`});class Xb{geo=new Yf;centers=new Ki(new Float32Array(vc*4),4).setUsage(ke);curls=new Ki(new Float32Array(vc*4),4).setUsage(ke);mesh=new pe(this.geo,Wb);puffs=Array.from({length:vc},()=>({x:0,y:0,z:0,vx:0,vz:0,rise:0,age:0,life:0,size:0,density:0,seed:0}));limit=0;clock=0;serial=0;wind={x:0,z:0};constructor(){this.geo.setIndex(_c.index),this.geo.setAttribute("position",_c.getAttribute("position")),this.geo.setAttribute("uv",_c.getAttribute("uv")),this.geo.setAttribute("centerSize",this.centers),this.geo.setAttribute("curl",this.curls),this.geo.instanceCount=0,this.mesh.name="Downwind spray",this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}configure(t,e,n,s){const r=Gb(e,n,s);for(let a=r;a<this.limit;a++)this.puffs[a].life=0;return this.limit=r,this.clock+=t,Vb(this.clock,this.wind),r}add(t,e,n,s,r,a){if(!this.limit)return;const o=this.puffs[this.serial++%this.limit],c=Math.random();o.x=t,o.y=e,o.z=n,o.vx=s,o.vz=r,o.rise=a?.47+c*.41:.15+c*.25,o.age=0,o.life=a?1.1+c*.68:.67+c*.4,o.size=a?1.09+c*.58:.56+c*.38,o.density=a?.39:.29,o.seed=Math.random()*6.2831853}draw(t){let e=0;const n=-Math.expm1(-3.1*t);for(let s=0;s<this.limit;s++){const r=this.puffs[s];if(!r.life||(r.age+=t)>=r.life)continue;const a=r.age/r.life;r.vx+=(this.wind.x-r.vx)*n,r.vz+=(this.wind.z-r.vz)*n,r.x+=r.vx*t,r.z+=r.vz*t,r.y+=r.rise*(1-.45*a)*t;const o=r.size*(.42+1.5*a),c=r.density*Math.min(1,a*13)*(1-a)**1.28;this.centers.setXYZW(e,r.x,r.y,r.z,o),this.curls.setXYZW(e++,c,r.seed,.28*Math.sin(r.seed)+a*.16,a)}this.geo.instanceCount=e,this.mesh.visible=e>0,e&&(this.centers.needsUpdate=this.curls.needsUpdate=!0)}clear(){for(const t of this.puffs)t.life=0;this.geo.instanceCount=this.clock=this.serial=this.limit=0,this.mesh.visible=!1}}const ri=6,Bi=zt*ri,Xa=Ie*ri,qb=1/12,Yb=new yn(1,1).rotateX(-Math.PI/2);class Zb{coverage=new Uint8Array(Bi*Xa);active=[];atlas=new hh(this.coverage,Bi,Xa,na);material=new sn({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},extent:{value:new lt(zt,Ie)},time:{value:0}},vertexShader:`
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
      }`});mesh=new pe(Yb,this.material);clock=0;sinceUpload=0;dryRemainder=0;constructor(){this.atlas.magFilter=this.atlas.minFilter=An,this.atlas.generateMipmaps=!1,this.atlas.unpackAlignment=1,this.atlas.needsUpdate=!0,this.mesh.renderOrder=3.5,this.mesh.visible=!1}wet(t,e,n,s){const r=(t+zt/2)*ri-.5,a=(e+Ie/2)*ri-.5,o=Math.max(1.2,n*ri);for(let c=Math.max(0,Math.ceil(a-o));c<=Math.min(Xa-1,Math.floor(a+o));c++)for(let l=Math.max(0,Math.ceil(r-o));l<=Math.min(Bi-1,Math.floor(r+o));l++){const h=((l-r)**2+(c-a)**2)/(o*o);if(h>=1)continue;const d=c*Bi+l,u=Math.round(s*(1-h)*(1-h)*255);u&&(this.coverage[d]||this.active.push(d),this.coverage[d]=Math.min(255,this.coverage[d]+u))}}draw(t,e){if(!this.active.length||(e||(this.clock+=t),this.material.uniforms.time.value=this.clock,this.sinceUpload+=t,this.mesh.visible&&this.sinceUpload<qb))return;const n=this.sinceUpload*13+this.dryRemainder,s=Math.floor(n);this.dryRemainder=n-s,this.sinceUpload=0;let r=Bi,a=-1,o=Xa,c=-1,l=0;for(const h of this.active){if(this.coverage[h]=Math.max(0,this.coverage[h]-s),!this.coverage[h])continue;this.active[l++]=h;const d=h%Bi,u=Math.floor(h/Bi);r=Math.min(r,d),a=Math.max(a,d),o=Math.min(o,u),c=Math.max(c,u)}this.active.length=l,this.mesh.visible=l>0,l&&(this.mesh.position.set((r+a+1)/(2*ri)-zt/2,.034,(o+c+1)/(2*ri)-Ie/2),this.mesh.scale.set((a-r+3)/ri,1,(c-o+3)/ri),this.atlas.needsUpdate=!0)}clear(){this.coverage.fill(0),this.active.length=0,this.sinceUpload=this.dryRemainder=this.clock=0,this.mesh.visible=!1}}const Bl=144,pp=12,Hl=29,Vl=24,Gl=8,Bd=Bl+pp+Hl+Vl+Gl,vr=Math.PI*2,Hd=new D(1,0,0),$b=new yn(1,1),jb=new sn({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`});function _r(i){return{type:i,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:1,life:0,size:0,seed:0}}class Kb{brush=new se;axis=new D;geometry=$b.clone();params=new Ki(new Float32Array(Bd*4),4).setUsage(ke);mesh=new rn(this.geometry,jb,Bd);sparks=Array.from({length:Bl},()=>_r(0));cores=Array.from({length:pp},()=>_r(1));smoke=Array.from({length:Hl},()=>_r(2));arcs=Array.from({length:Vl},()=>_r(3));rings=Array.from({length:Gl},()=>_r(4));arc=0;ring=0;spark=0;core=0;puff=0;rng=45021;active=!1;wasReduced=!1;constructor(){this.geometry.setAttribute("wreckFx",this.params),this.mesh.name="robot-impact-effects",this.mesh.count=0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ke),this.mesh.renderOrder=5}roll(){return this.rng=Math.imul(this.rng,1664525)+1013904223>>>0,this.rng/4294967296}fill(t,e,n,s,r,a,o=0,c=0,l=0){t.x=e,t.y=n,t.z=s,t.age=0,t.life=r,t.size=a,t.vx=o,t.vy=c,t.vz=l,t.seed=this.roll()}discharge(t,e,n,s,r){const{at:a}=t;let o,c=2.9**2;for(const d of this.cores){if(d.age>=d.life)continue;const u=(a.x-d.x)**2+(a.z-d.z)**2;u<c&&u>.4**2&&(c=u,o=d)}const l=1+ +(s>=.55)+Number(r&&s>=.8),h=t.from?n:this.roll()*vr;for(let d=0;d<l;d++){const u=d===0&&o,f=h+(t.from?(this.roll()-.5)*2.2:d*vr/l),m=.8+this.roll()*(r?1.1:.68),x=u?u.x-a.x:Math.cos(f)*m,g=u?u.y-e:this.roll()*.89-.26,p=u?u.z-a.z:Math.sin(f)*m;this.fill(this.arcs[this.arc++%Math.round(4+(Vl-4)*s)],a.x+x/2,e+g/2,a.z+p/2,.2+this.roll()*.08,.54+m*.14,x,g,p)}r&&this.fill(this.rings[this.ring++%Math.round(2+(Gl-2)*s)],a.x,e,a.z,.29,1.85+s*.52)}burst(t,e,n){const{at:s,kind:r,from:a,strength:o}=t,c=r==="stamp",l=r==="ram"||r==="shutdown"&&!!a,h=t.streak??0,d=h>=20?3:h>=10?2:h>=3?1:0,u=c?1.32:l?.88+(o??1)*.32:1,f=c?.19:l?.46:.55,m=a?Math.atan2(s.z-a.z,s.x-a.x):0;if(!n){d>=2&&this.discharge(t,f,m,e,d===3),this.fill(this.cores[this.core++%Math.round(6+6*e)],s.x,f,s.z,.14,(.95+d*.22)*u);const g=Math.round((l||c?8:5)+(l||c?10:9)*e+d*(1+4*e)),p=this.roll()*vr;for(let M=0;M<g;M++){const v=l&&a?m+(this.roll()-.5)*1.95:p+vr*(M+this.roll()*.63)/g,_=u*(2.5+d*.52+this.roll()*5.6),w=Math.cos(v)*_,T=Math.sin(v)*_;this.fill(this.sparks[this.spark++%Math.round(52+(Bl-52)*e)],s.x+.028*w,f+this.roll()*.17,s.z+.028*T,.17+this.roll()*.31,.076+this.roll()*.078,w,1.3+this.roll()*4.1,T)}}const x=n?1:Math.round(1.5+e*(c?3.2:1.6));for(let g=0;g<x;g++){const p=g*vr/x+this.roll()*.92,M=Math.cos(p)*u,v=Math.sin(p)*u;this.fill(this.smoke[this.puff++%Math.round(12+(Hl-12)*e)],s.x+M*.24,f*.76,s.z+v*.24,n?.31:.41+this.roll()*.23,.66*u,n?0:M*.92,n?0:.65+this.roll()*.34,n?0:v*.92)}this.active=!0}draw(t,e,n,s){if(n&&!this.wasReduced&&this.clear(),this.wasReduced=n,t.length){let a=0,o=0;for(const l of t){if(a>=3)break;l.lethalRam||l.kind!=="ram"&&!(l.kind==="stamp"&&l.strength!==void 0)||(this.burst(l,s,n),a++)}const c=Math.round(3+s*4);for(let l=t.length-1;l>=0&&o<c;l--){const h=t[l];h.kind==="shutdown"&&(this.burst(h,s,n),o++)}}if(!this.active)return;this.mesh.count=0;const r=Math.min(e,.07);this.advance(this.smoke,e,r,n),n||(this.advance(this.rings,e,r,!1),this.advance(this.cores,e,r,!1),this.advance(this.arcs,e,r,!1),this.advance(this.sparks,e,r,!1)),this.active=this.mesh.visible=this.mesh.count>0,this.active&&(this.mesh.instanceMatrix.needsUpdate=this.params.needsUpdate=!0)}advance(t,e,n,s){for(const r of t){if(r.age>=r.life||(r.age+=e)>=r.life)continue;const a=r.age/r.life;r.type===0&&(r.vy-=n*12.2),r.type!==3&&(r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n),r.type===0&&r.y<.055&&(r.y=.055,r.vy=Math.abs(r.vy)*.38,r.vx*=.8,r.vz*=.8);let o=r.size,c=r.size,l=1;if(this.brush.rotation.set(0,0,0),r.type===0){this.axis.set(r.vx,r.vy,r.vz);const d=this.axis.length();this.brush.quaternion.setFromUnitVectors(Hd,this.axis.normalize()),o*=1.8+d*.32,c*=1-.63*a,l=.95*(1-a*a)}else r.type===1?(o*=.89+.42*a,c=o,l=.76*(1-a)**1.28):r.type===3?(this.axis.set(r.vx,r.vy,r.vz),o=this.axis.length(),this.brush.quaternion.setFromUnitVectors(Hd,this.axis.normalize()),l=.95*(1-a*a)):r.type===4?(o*=.3+.95*Math.sqrt(a),c=o*.84,l=.85*(1-a)**1.3):(o*=s?1.1:.86+1.35*a,c=o*.8,l=(s?.22:.54)*(1-a)**1.25);this.brush.position.set(r.x,r.y,r.z),this.brush.scale.set(o,c,1),this.brush.updateMatrix();const h=this.mesh.count++;this.mesh.setMatrixAt(h,this.brush.matrix),this.params.setXYZW(h,r.type,l,a,r.seed)}}clear(){for(const t of this.sparks)t.life=0;for(const t of this.cores)t.life=0;for(const t of this.smoke)t.life=0;for(const t of this.arcs)t.life=0;for(const t of this.rings)t.life=0;this.spark=this.core=this.puff=this.arc=this.ring=0,this.active=this.mesh.visible=!1,this.mesh.count=0}}const Jb=Math.PI*2,Si=13170431,ni=[Se,7855603,Si],Qb=[Rt,15981972,Si],qa=[Be,14190436,Qt],Nr=[10312324,13339823,6370385],mp=Us.drone,Vd=mp.windup*.66,gp=new ia(.5,0),tS=new D(0,1,0),eS=Ks(.88,1,40),Mc=360,Ya=19;class nS{mesh=new rn(gp,new ze,Mc);brush=new se;velocity=new D;color=new Dt;pool=Array.from({length:Mc},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,life:0,full:1,color:Si}));cursor=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ke)}add(t,e,n,s,r,a,o,c,l){const h=this.pool[this.cursor++%Mc];h.x=t,h.y=e,h.z=n,h.vx=s,h.vy=r,h.vz=a,h.size=o,h.life=h.full=c,h.color=l}show(t){let e=0;for(const n of this.pool){if(n.life<=0)continue;if(n.life-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=9.5*t,n.life<=0||n.y<.015){n.life=0;continue}const s=this.velocity.set(n.vx,n.vy,n.vz).length(),r=n.size*(.45+.55*n.life/n.full);s>.01&&this.brush.quaternion.setFromUnitVectors(tS,this.velocity.multiplyScalar(1/s)),this.brush.position.set(n.x,n.y,n.z),this.brush.scale.set(r,r*(1.13+Math.min(s,13)*.17),r),this.brush.updateMatrix(),this.mesh.setMatrixAt(e,this.brush.matrix),this.mesh.setColorAt(e++,this.color.setHex(n.color))}this.mesh.count=e,e&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}clear(){for(const t of this.pool)t.life=0;this.mesh.count=0,this.cursor=0}}class iS{mesh=new rn(gp,new ze,144);brush=new se;tint=new Dt;origins=new Map;frame=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ke)}show(t,e){if(this.mesh.count=0,t.phase!=="combat"){this.origins.clear();return}const n=++this.frame;for(const s of t.enemies){if(s.kind!=="drone"||!s.impact||s.windup<=0||s.windup>Vd)continue;let r=this.origins.get(s);r||(r={x:s.x,z:s.z,frame:n},this.origins.set(s,r)),r.frame=n;const a=1-s.windup/Vd;this.put(r,s.impact,a,.32,Nr[0]),!e&&(a>.09&&this.put(r,s.impact,a-.09,.17,Nr[1]),a>.18&&this.put(r,s.impact,a-.18,.105,Nr[2]))}for(const[s,r]of this.origins)r.frame!==n&&this.origins.delete(s);this.mesh.count&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}put(t,e,n,s,r){if(this.brush.position.set(gn.lerp(t.x,e.x,n),1.1+1.38*n-2.37*n**2,gn.lerp(t.z,e.z,n)),this.brush.rotation.set(n*2.1,n*3.4,.3),this.brush.scale.set(s,s*.89,s*1.15),this.brush.updateMatrix(),this.mesh.count>=this.mesh.instanceMatrix.count)return;const a=this.mesh.count++;this.mesh.setMatrixAt(a,this.brush.matrix),this.mesh.setColorAt(a,this.tint.setHex(r))}clear(){this.mesh.count=0,this.origins.clear()}}class sS{alpha=new Ki(new Float32Array(Ya),1).setUsage(ke);brush=new se;tint=new Dt;mesh=new rn(eS.clone(),new sn({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),Ya);pool=Array.from({length:Ya},()=>({x:0,z:0,lift:0,age:0,duration:0,end:0,strength:0,color:0}));cursor=0;constructor(){this.mesh.geometry.setAttribute("strength",this.alpha),this.mesh.setColorAt(0,this.tint),this.mesh.instanceMatrix.setUsage(ke),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.count=0}add(t,e,n,s,r=.8,a=.055){const o=this.pool[this.cursor++%Ya];o.x=t.x,o.z=t.z,o.lift=a,o.age=0,o.duration=n,o.end=e,o.strength=r,o.color=s}show(t){let e=0;for(const n of this.pool){if(n.age>=n.duration)continue;n.age+=t;const s=n.age/n.duration;if(s>=1)continue;const r=n.end*(.11+s*.89);this.brush.scale.set(r,1,r),this.brush.position.set(n.x,n.lift,n.z),this.brush.updateMatrix(),this.mesh.setMatrixAt(e,this.brush.matrix),this.mesh.setColorAt(e,this.tint.setHex(n.color)),this.alpha.setX(e++,n.strength*(1-s)**2)}this.mesh.count=e,e&&(this.mesh.instanceMatrix.needsUpdate=this.alpha.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0)}clear(){for(const t of this.pool)t.duration=0;this.mesh.count=this.cursor=0}}class rS{group=new Ce;droplets=new nS;ripples=new sS;packets=new iS;film=new Zb;wreck=new Kb;detail=1;jets=new Hb;mist=new Xb;muzzle=new D;mistDebt=0;laneCursor=0;origin=new D;sprayDebt=0;exhaustMouth=new D;exhaustTip={x:0,z:0};exhaustMistDebt=0;exhaustWakeDebt=0;exhaustSide=0;ignition=0;constructor(){this.group.add(this.jets.mesh,this.mist.mesh,this.droplets.mesh,this.ripples.mesh,this.film.mesh,this.wreck.mesh),this.group.add(this.packets.mesh)}scatter(t,e,n,s,r=.12){e=Math.max(1,Math.round(e*(.32+.68*this.detail)));for(let a=0;a<e;a++){const o=(a/e+(Math.random()-.5)*.13)*Jb,c=n*(.4+Math.random()*.6),l=Math.cos(o)*c,h=Math.sin(o)*c,d=.65+Math.random()*n*.62;this.droplets.add(t.x,r,t.z,l,d,h,.07+Math.random()*.074,.3+Math.random()*.35,s[a%s.length])}}stream(t,e,n,s){const{player:r}=t,a=r.streamLanes;if(!r.spraying||!a.length||t.phase!=="combat"&&t.phase!=="prep"){this.sprayDebt=this.mistDebt=0;return}const o=r.water>0?1:.44;for(let c=0;c<a.length&&c<zr;c++){const{from:l,at:h,reflected:d}=a[c];d?this.origin.set(r.x,.095,r.z):mc(r,this.origin,c);const u=Math.hypot(h.x-l.x,h.z-l.z),f=Math.min(1,u*.73);this.muzzle.set(l.x+(this.origin.x-r.x)*f,this.origin.y,l.z+(this.origin.z-r.z)*f),this.jets.feed(c,this.muzzle,h,r.nozzle,o*(1+t.levels.width*.13),o*.96,e,n)}if(!n)for(this.sprayDebt+=e*(48+o*86)*(.2+.8*this.detail),this.mistDebt+=e*s*(.53+o*.34);this.sprayDebt>=1||this.mistDebt>=1;){const c=this.mistDebt>=1;c?this.mistDebt--:this.sprayDebt--;const l=this.laneCursor++%a.length,{at:h,width:d,from:u}=a[l];a[l].reflected?this.origin.set(r.x,.095,r.z):mc(r,this.origin,l);const f=h.x-u.x,m=h.z-u.z,x=Math.hypot(f,m);if(x<.15)continue;const g=c&&Math.random()<.67,p=g?.98:c?.35+Math.random()*.61:.09+Math.random()*.87,M=(1-p)*Math.min(1,x*.73),v=(Math.random()-.5)*p*Math.min(d*.37,.34),_=u.x+f*p+(this.origin.x-r.x)*M+m/x*v,w=u.z+m*p+(this.origin.z-r.z)*M-f/x*v,T=this.origin.y+(.095-this.origin.y)*p*p+.48*p*(1-p);if(c){const C=g?-.48:1.8;this.mist.add(_,T+.08,w,C*f/x,C*m/x,g)}else{const C=1.65+Math.random()*1.45;this.droplets.add(_,T,w,f*C,-.27-p*1.91,m*C,(.049+Math.random()*.064)*o,Math.min(.25,.02+(1-p)/C),ni[Math.floor(Math.random()*3)])}}}showPulse(t,e,n){if(e!==void 0){this.ripples.add(t,e,.43,Se,.78,.089),n||this.scatter(t,8,3.8,ni,.44);return}this.scatter(t,n?11:38,7.9,ni,.28),this.ripples.add(t,oi,.38,Si,.97,.089),this.ripples.add(t,oi-.12,.47,Se,1,.105),n||this.ripples.add(t,oi*.75,.42,Se,.77,.119)}showSignal(t,e){const{at:n,kind:s,strength:r}=t,a=e?.28:1;switch(s){case"glide":{this.ignition=0,this.exhaustWakeDebt=1,this.film.wet(n.x,n.z,1.03,.93),this.ripples.add(n,1.16,.28,Si,.92);break}case"ram":{e||this.scatter(n,10,4.8,ni,.19),this.ripples.add(n,1.46,.31,Si,.9),this.film.wet(n.x,n.z,.74,.6);break}case"spray":{const o=r??1,c=t.from??this.origin;this.film.wet(n.x,n.z,.96,.65*o);for(let l=1;l<=5;l++){const h=.42+l*.092;this.film.wet(gn.lerp(c.x,n.x,h),gn.lerp(c.z,n.z,h),.34+h*.18,h*h*.19*o)}e||this.scatter(n,(r??1)>.5?7:2,1.55,ni),this.ripples.add(n,.32+(r??1)*.27,.32,Si,.55);break}case"burst":this.film.wet(n.x,n.z,1.65,.94),this.jets.feed(zr,this.origin,n,"burst",1,.94,0,e),e||this.mist.add(n.x,.32,n.z,0,0,!0),this.scatter(n,Math.ceil(33*a),4.25,ni,.25),this.ripples.add(n,1.93,.41,Se),this.ripples.add(n,1.49,.3,Si,1,.081);break;case"counterjet":{const o=t.from;if(!o)break;const c=e?3:7;for(let l=1;l<=c;l++){const h=l/c,d={x:gn.lerp(o.x,n.x,h),z:gn.lerp(o.z,n.z,h)};this.film.wet(d.x,d.z,.31,.45),this.scatter(d,e?1:2,.85,ni,.22)}this.ripples.add(n,.29,.21,Se,.91);break}case"pulse":this.film.wet(n.x,n.z,r??oi,.82),this.showPulse(n,r,e);break;case"splash":this.film.wet(n.x,n.z,Math.min(2.4,(r??3)*.65),.74),e||this.scatter(n,7,Math.min(7.5,(r??3)*2),ni,.56),this.ripples.add(n,(r??3)*.63,.34,Se,.53);break;case"sludge":this.scatter(n,e?5:17,3.3,Nr,.17),this.ripples.add(n,r??mp.radius,.49,Nr[1],.92,.083);break;case"hit":this.scatter(n,Math.ceil(9*a),2.7,qa,.56),this.ripples.add(n,1.43,.39,Be,.89,.087);break;case"claim":this.scatter(n,Math.ceil(17*a),3.64,qa,.46),this.ripples.add(n,r??2.24,.62,r===void 0?Be:Rt);break;case"refill":this.film.wet(n.x,n.z,.76,.35),this.scatter(n,Math.ceil(9*a),1.2,ni,.74),this.ripples.add(n,1.1,.38,Se,.8);break;case"build":this.scatter(n,Math.ceil(12*a),2.56,Qb,.12),this.ripples.add(n,1.27,.47,Qt,.83);break;case"wave":this.ripples.add(n,2.23,.42,Rt,.68);break;case"upgrade":this.ripples.add(n,1.68,.48,Rt,.72);break;case"stamp":r!==void 0&&(this.ripples.add(n,r,.45,16749950,.95,.091),e||this.scatter(n,21,5.2,qa,.33));break;case"defeat":this.scatter(n,Math.ceil(23*a),3.9,qa,.44),this.ripples.add(n,2.1,.54,Be,.91);break}}thrusterWake(t,e,n,s){const{player:r}=t;if(!r.thrusting){this.exhaustWakeDebt=this.exhaustMistDebt=this.ignition=0;return}const{x:a,z:o,glideVelocity:c}=r,l=fp(r),h=Math.sin(l),d=Math.cos(l),u=Math.min(1,Math.hypot(c.x,c.z)/zs);this.ignition=Math.min(1,this.ignition+e*10);const f=n?1:.35+.65*this.ignition,m=yi.back+(1.14+.74*u)*f;for(let x=-1;x<=1;x+=2)this.exhaustMouth.set(a-h*yi.back+d*yi.side*x,yi.height,o-d*yi.back-h*yi.side*x),this.exhaustTip.x=a-h*m+d*.395*x,this.exhaustTip.z=o-d*m-h*.395*x,this.jets.feed(Fb+ +(x===1),this.exhaustMouth,this.exhaustTip,"thruster",.92+u*.23,.98,e,n);for(this.exhaustWakeDebt=Math.min(3,this.exhaustWakeDebt+e*(n?12:22+24*this.detail));this.exhaustWakeDebt>=1;)this.exhaustWakeDebt--,this.film.wet(a-h*(m-.14),o-d*(m-.14),.87,.7);if(!n)for(this.exhaustMistDebt+=e*s*.42;this.exhaustMistDebt>=1;){this.exhaustMistDebt--;const x=this.exhaustSide++%2?1:-1;this.mist.add(a-h*m+d*.39*x,.35,o-d*m-h*.39*x,-h*2.35,-d*2.35,!0)}}draw(t,e,n,s=1){const r=this.mist.configure(e,s,t.enemies.length,n),a=Math.min(1,Math.max(0,(t.enemies.length-24)/80));this.detail=gn.clamp(s*(1-.46*a),0,1),mc(t.player,this.origin);for(const o of t.events)this.showSignal(o,n);this.wreck.draw(t.events,e,n,this.detail),this.thrusterWake(t,e,n,r),this.stream(t,e,n,r),this.jets.draw(e,n),this.mist.draw(e),this.packets.show(t,n),this.droplets.show(e),this.ripples.show(e),this.film.draw(e,n)}clear(){this.jets.clear(),this.mist.clear(),this.droplets.clear(),this.ripples.clear(),this.film.clear(),this.wreck.clear(),this.packets.clear(),this.ignition=0,this.exhaustSide=this.exhaustWakeDebt=this.exhaustMistDebt=this.sprayDebt=this.mistDebt=this.laneCursor=0}}const pn=8,qe=zt*pn,Fn=Ie*pn,Mr=0,yc=42,Za=6,Gd=.6,aS=1/12,oS=1.68,cS=.57,lS=96,hS=new yn(1,1).rotateX(-Math.PI/2),ws=i=>(i+zt/2)*pn-.5,Es=i=>(i+Ie/2)*pn-.5,bc=i=>(i+.5)/pn-zt/2,Sc=i=>(i+.5)/pn-Ie/2;function Wd(i,t,e,n){const s=new hh(i,t,e,na);return s.minFilter=s.magFilter=n,s.generateMipmaps=!1,s.unpackAlignment=1,s.needsUpdate=!0,s}class uS{ink=new Uint8Array(qe*Fn);expiry=new Float32Array(qe*Fn);active=new Uint32Array(qe*Fn);coverage=new Uint8Array(qe*Fn);atlas=Wd(this.coverage,qe,Fn,An);openTiles=new Uint8Array(zt*Ie);landMask=Wd(this.openTiles,zt,Ie,ln);rinsePressure=new Uint8Array(qe*Fn);rinsed=[];barriers=new Set;spills=[];spillSlot=0;previous;previousScenery;previousRevision=-1;material=new sn({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},openTiles:{value:this.landMask},extent:{value:new lt(zt,Ie)},islandRadius:{value:tf}},vertexShader:`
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
      }`});mesh=new pe(hS,this.material);count=0;clock=0;serial=0;untilUpload=0;constructor(){this.mesh.name="bot-rust-stains",this.mesh.visible=!1,this.mesh.renderOrder=2.75,this.mesh.frustumCulled=!1}updateGround(t){let e=0,n=!1;for(const r of t.deployables){if(r.kind!=="planter"&&r.kind!=="barrier")continue;const a=Bt(r.x,r.z);e++,this.barriers.has(a)||(n=!0)}const s=t.scenery?.revision??-1;if(!(!n&&e===this.barriers.size&&t.map===this.previous&&t.scenery===this.previousScenery&&s===this.previousRevision)){this.barriers.clear();for(const r of t.deployables)(r.kind==="planter"||r.kind==="barrier")&&this.barriers.add(Bt(r.x,r.z));this.previous=t.map,this.material.uniforms.islandRadius.value=Mn(t.map.district),this.previousScenery=t.scenery,this.previousRevision=s;for(let r=0;r<this.openTiles.length;r++){const a=!t.map.tiles[r].solid&&!t.scenery?.blocked(r)&&!this.barriers.has(r);this.openTiles[r]=a?255:0}this.landMask.needsUpdate=!0}}open(t,e){return this.openTiles[Bt(t,e)]===255}openSegment(t,e,n,s){if(!this.open(t,e)||!this.open(n,s))return!1;let r=Math.floor(t),a=Math.floor(e);const o=Math.floor(n),c=Math.floor(s),l=Math.sign(o-r),h=Math.sign(c-a),d=l?1/Math.abs(n-t):1/0,u=h?1/Math.abs(s-e):1/0;let f=l?((l>0?r+1:r)-t)/(n-t):1/0,m=h?((h>0?a+1:a)-e)/(s-e):1/0;for(;r!==o||a!==c;){if(Math.abs(f-m)<1e-8){if(!this.open(r+l,a)&&!this.open(r,a+h))return!1;r+=l,a+=h,f+=d,m+=u}else f<m?(r+=l,f=r===o?1/0:f+d):(a+=h,m=a===c?1/0:m+u);if(!this.open(r,a))return!1}return!0}deposit(t,e,n){this.expiry[t]||(this.active[this.count++]=t);const s=this.ink[t]*Math.min(1,Math.max(0,(this.expiry[t]-this.clock)/Za));this.ink[t]=Math.min(255,Math.round(s)+e),this.expiry[t]=Math.max(this.expiry[t],n)}densityAt(t,e){const n=Math.round(Es(e))*qe+Math.round(ws(t));return this.ink[n]*Math.min(1,Math.max(0,(this.expiry[n]-this.clock)/Za))}join(t,e,n,s){const r=(t.x-e.x)/n,a=(t.z-e.z)/n,o=.56,c=Math.max(0,Math.ceil(ws(Math.min(t.x,e.x)-o))),l=Math.min(qe-1,Math.floor(ws(Math.max(t.x,e.x)+o))),h=Math.max(0,Math.ceil(Es(Math.min(t.z,e.z)-o))),d=Math.min(Fn-1,Math.floor(Es(Math.max(t.z,e.z)+o))),u=s%7;for(let f=h;f<=d;f++){const m=Sc(f),x=m-e.z;for(let g=c;g<=l;g++){const p=bc(g),M=p-e.x,v=(M*r+x*a)/n;if(v<=0||v>=1)continue;const _=Math.sin(v*Math.PI)*(.055+.037*Math.sin(v*11+u)),w=.28+.18*Math.sin(v*Math.PI)+.04*Math.sin(v*19+u),T=1-Math.abs(M*a-x*r-_)/w;if(T<.09)continue;const C=v<.5?e:t;if(!this.openSegment(C.x,C.z,p,m)||Gn({x:p,z:m},this.previous?.district)<=.035)continue;const I=Math.round(T*T*(3-2*T)*(128+16*Math.sin(v*27+u)));this.deposit(f*qe+g,I,e.expires)}}}linkNearby(t,e,n){const s=[];for(const a of this.spills){if(a.expires-this.clock<=Za)continue;const o=Math.hypot(t.x-a.x,t.z-a.z);if(o<cS||o>oS||this.densityAt(a.x,a.z)<66)continue;const c=(t.x+a.x)*.5,l=(t.z+a.z)*.5;this.densityAt(c,l)>89||Gn({x:c,z:l},this.previous?.district)<=.045||!this.openSegment(a.x,a.z,t.x,t.z)||s.push({at:a,distance:o})}s.sort((a,o)=>a.distance-o.distance);let r;for(const a of s){const o=(a.at.x-t.x)/a.distance,c=(a.at.z-t.z)/a.distance;if(!(r&&o*r.x+c*r.z>.6)){if(this.join(t,a.at,a.distance,e),r)break;r={x:o,z:c}}}this.spills[this.spillSlot]={x:t.x,z:t.z,expires:n},this.spillSlot=(this.spillSlot+1)%lS}leave(t){if(!this.open(t.x,t.z)||Gn(t,this.previous?.district)<=.045)return;const e=this.serial++,n=e*2.399,s=Math.cos(n),r=Math.sin(n),a=.64+e%7*.046,o=(a+.125)*pn,c=ws(t.x),l=Es(t.z),h=this.clock+yc,d=Gn(t,this.previous?.district)<a+.2;for(let u=Math.max(0,Math.ceil(l-o));u<=Math.min(Fn-1,l+o);u++)for(let f=Math.max(0,Math.ceil(c-o));f<=Math.min(qe-1,c+o);f++){const m=(f-c)/pn,x=(u-l)/pn,g=(m*s-x*r)/a,p=(m*r+x*s)/(a*.83),M=Math.hypot(g,p)+.078*Math.sin(g*8+p*5+e)+.074*Math.sin(p*12-g*5),v=Math.min(1,Math.max(0,(1-M)/.88)),_=Math.round(v*v*(3-2*v)*255);if(_<3)continue;const w=bc(f),T=Sc(u);!this.openSegment(t.x,t.z,w,T)||d&&Gn({x:w,z:T},this.previous?.district)<=.035||this.deposit(u*qe+f,_,h)}this.linkNearby(t,e,h)}rinse(t,e){const{at:n,from:s,nozzle:r,strength:a}=t;if(!s)return;const o=n.x-s.x,c=n.z-s.z,l=Math.hypot(o,c);if(l<.06)return;const h=l-.025,d=o/l,u=c/l,f=(r==="wide"?.52:.38)+Math.min(.25,e*.045),m=f*f,x=Math.min(1,a??1),g=Math.max(0,Math.ceil(ws(Math.min(s.x,n.x)-f))),p=Math.min(qe-1,Math.floor(ws(Math.max(s.x,n.x)+f))),M=Math.max(0,Math.ceil(Es(Math.min(s.z,n.z)-f))),v=Math.min(Fn-1,Math.floor(Es(Math.max(s.z,n.z)+f)));for(let _=M;_<=v;_++){const w=Sc(_),T=w-s.z;for(let C=g;C<=p;C++){const I=_*qe+C;if(!this.ink[I]||this.expiry[I]-this.clock>yc-Gd)continue;const S=bc(C),P=(S-s.x)*d+T*u;if(P<=-.13||P>=l+.15)continue;const z=Math.max(0,Math.min(h,P)),B=s.x+z*d,q=s.z+z*u,H=(S-B)**2+(w-q)**2;if(H>=m||!this.openSegment(B,q,S,w))continue;const W=Math.round((1-H/m)*x*255);W&&(this.rinsePressure[I]||this.rinsed.push(I),this.rinsePressure[I]=Math.max(W,this.rinsePressure[I]))}}}publish(){let t=0,e=qe,n=-1,s=Fn,r=-1,a=!1;for(let o=0;o<this.count;o++){const c=this.active[o],l=Math.min(1,Math.max(0,(this.expiry[c]-this.clock)/Za)),h=Math.round(this.ink[c]*l);if(a||=this.coverage[c]!==h,this.coverage[c]=h,!h){this.ink[c]=this.expiry[c]=Mr;continue}this.active[t++]=c;const d=c%qe,u=c/qe|0;e=Math.min(e,d),n=Math.max(n,d),s=Math.min(s,u),r=Math.max(r,u)}this.count=t,this.mesh.visible=t>0,!(!t||!a)&&(this.mesh.position.set((e+n+1)/(2*pn)-zt/2,.024,(s+r+1)/(2*pn)-Ie/2),this.mesh.scale.set((n-e+3)/pn,1,(r-s+3)/pn),this.atlas.needsUpdate=!0)}draw(t,e){if(!(!this.count&&!t.events.some(n=>n.kind==="shutdown"))){this.clock+=e,this.untilUpload-=e,this.updateGround(t);for(const n of t.events)n.kind==="shutdown"&&this.leave(n.at),n.kind==="spray"&&this.rinse(n,t.levels.width);for(const n of this.rinsed)this.expiry[n]-this.clock<=yc-Gd&&(this.ink[n]=Math.max(0,this.ink[n]-Math.ceil(44*Math.sqrt(this.rinsePressure[n]/255)))),this.rinsePressure[n]=Mr;this.rinsed.length=0,!(this.mesh.visible&&this.untilUpload>0)&&(this.untilUpload=aS,this.publish())}}clear(){this.ink.fill(Mr),this.expiry.fill(Mr),this.coverage.fill(Mr),this.atlas.needsUpdate=!0,this.previous=void 0,this.previousScenery=void 0,this.spills.length=this.spillSlot=0,this.count=this.serial=this.clock=this.untilUpload=0,this.mesh.visible=!1}}class dS{x=0;y=0;age=1;power=0;dx=0;dy=1;lock=0;chain=0;chainTime=0;distantLock=0;ramLock=0;reset(){this.x=this.y=this.power=this.chain=this.chainTime=this.distantLock=this.lock=0,this.ramLock=0,this.age=1}kick(t,e,n){if(t<this.power*Math.exp(-this.age*10)||this.lock>0&&t<=this.power)return;const s=Math.hypot(e,n);this.dx=s>.001?e/s:0,this.dy=s>.001?n/s:-1,this.power=t,this.age=0,this.lock=.085}step(t,e,n,s){if(s)return this.reset();this.age+=t,this.lock-=t,this.distantLock-=t,this.ramLock-=t,this.chainTime-=t,this.chainTime<=0&&(this.chain=0);for(const{kind:c,at:l,from:h,strength:d}of e){const u=l.x-(h?.x??n.x),f=l.z-(h?.z??n.z);switch(c){case"glide":this.kick(4.5,-u,f);break;case"ram":this.ramLock<=0&&(this.kick(6.7,-u,f),this.ramLock=.26);break;case"burst":this.kick(6.5,-u,f);break;case"pulse":d===void 0&&this.kick(9.5,0,-1);break;case"hit":(d===1||d===void 0)&&this.kick(8,u,-f);break;case"airdrop":this.kick(15/(1+Math.hypot(u,f)*.1),.14,-1);break;case"stamp":this.kick(d===void 0?11:6,0,-1);break;case"claim":d===void 0&&this.distantLock<=0&&(this.kick(5.5,-u,f),this.distantLock=.45);break;case"shutdown":if(this.distantLock>0)break;this.chain||(this.chainTime=.24),++this.chain>=3&&(this.kick(3.5,u,-f),this.distantLock=.52,this.chain=0);break}}if(!this.power||this.age>=.34){this.x=this.y=0;return}const r=this.power*Math.exp(-this.age*15)*(1-this.age/.34),a=r*Math.cos(this.age*41),o=r*Math.sin(this.age*65)*.23;this.x=this.dx*a-this.dy*o,this.y=this.dy*a+this.dx*o}}const Xd=new ui(1,1,1),fS=new Yr(.5,.5,1,10),pS=new no({roughness:.79,metalness:.12}),Wl=13208407,Ds=4341310,Xl=6522773,xp=16163637,xo=16770728,qd={sawhorse:[xp,xo,Ds],drum:[Xl,xo,Ds],crate:[Wl,8541760,15185022]};function wc(i,t){const e=new rn(i,pS,t);return e.count=0,e.frustumCulled=!1,e}const Ec=80;function mS(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class gS{group=new Ce;boxes=wc(Xd,420);drums=wc(fS,100);chips=wc(Xd,Ec);pieces=Array.from({length:Ec},mS);brush=new se;color=new Dt;last;revision=-1;stages=[];cursor=0;constructor(){this.chips.instanceMatrix.setUsage(ke),this.group.add(this.boxes,this.drums,this.chips)}draw(t,e,n,s=1){if(this.group.visible=!!t,!t)return;const r=this.last!==t;if(r){this.last=t,this.stages.length=0;for(const a of this.pieces)a.age=99}if(r||this.revision!==t.revision){this.boxes.count=this.drums.count=0;for(const[a,o]of t.props.entries())this.model(o),!r&&o.stage>this.stages[a]&&!n&&this.scatter(o,s),this.stages[a]=o.stage;this.finish(this.boxes),this.finish(this.drums),this.revision=t.revision}if(n){for(const a of this.pieces)a.age=99;this.chips.count=0}else this.animate(Math.min(e,.1))}finish(t){t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}put(t,e){const n=t.count++;this.brush.updateMatrix(),t.setMatrixAt(n,this.brush.matrix),t.setColorAt(n,this.color.setHex(e))}model(t){const e=Math.cos(t.angle),n=Math.sin(t.angle),s=(a,o,c,l,h,d,u,f=0,m=!1)=>{this.brush.position.set(t.x+a*e+c*n,o,t.z-a*n+c*e),this.brush.rotation.set(0,t.angle,f,"YXZ"),this.brush.scale.set(l,h,d),this.put(m?this.drums:this.boxes,u)};if(t.stage===2){for(let a=0;a<3;a++)s(-.25+a*.23,.032,Math.sin(a*3.9)*.33,.13+a*.06,.046,.095,qd[t.kind][a]);return}const r=t.stage===1;if(s(.04,.018,.06,.88,.023,.6,5590857),t.kind==="drum"){s(0,.41,0,.66,.77,r?.46:.66,Xl,r?-.19:0,!0);for(const a of[.19,.6])s(0,a,0,.69,.064,r?.49:.69,Ds,r?-.19:0,!0);s(0,.43,0,.68,.14,r?.49:.68,xo,r?-.19:0,!0),s(r?-.11:0,.8,0,.65,.035,.65,Xl,r?.47:0,!0),s(.13,.84,.1,.1,.032,.1,Ds,0,!0)}else if(t.kind==="crate"){s(0,.34,0,.75,.55,.61,8541760);for(let a=0;a<4;a++)r&&a===1||(s(-.29+.19*a,.38,.31,.17,.59,.037,Wl),s(-.29+.19*a,.655,0,.17,.041,.64,14263156));s(0,.39,.348,.79,.099,.05,15185022,r?-.62:.48);for(const a of[-.28,.28])s(a,.08,0,.12,.14,.71,Ds)}else{for(const o of[-.34,.34])s(o,.08,0,.15,.12,.64,Ds),s(o,.36,0,.08,.56,.1,Wl,r?.18:0);const a=r?-.27:0;s(0,.55,0,.97,.28,.13,xp,a);for(const o of[-.32,0,.32])for(const c of[-.068,.068])s(o,.55+o*a,c,.102,.26,.013,xo,-.34+a)}}scatter(t,e){let n=t.cell*21+7*t.stage;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=Math.ceil((t.stage===2?11:4)*(.35+.65*e));for(let a=0;a<r;a++){const o=this.pieces[this.cursor++%Ec],c=s()*Math.PI*2,l=.4+1.75*s();o.x=t.x+.16*Math.cos(c),o.z=t.z+.16*Math.sin(c),o.y=.3+s()*.29,o.vx=Math.cos(c)*l,o.vz=Math.sin(c)*l,o.vy=1.25+s()*1.85,o.age=0,o.spin=s()*14-7,o.size=(t.stage===2?.13:.065)*(.6+s()),o.tint=qd[t.kind][a%3]}}animate(t){this.chips.count=0;for(const e of this.pieces){if(e.age>=1.5)continue;if(e.age+=t,e.x+=e.vx*t,e.z+=e.vz*t,e.vy-=9.81*t,e.y+=e.vy*t,e.y<.052){e.y=.052,e.vy=e.vy<-.45?-e.vy*.25:0;const s=Math.exp(-11*t);e.vx*=s,e.vz*=s}const n=e.size*Math.max(0,Math.min(1,(1.5-e.age)*3));this.brush.position.set(e.x,e.y,e.z),this.brush.rotation.set(e.spin*e.age,e.spin*.4,e.spin*e.age*.7),this.brush.scale.set(n*1.6,n*.56,n),this.put(this.chips,e.tint)}this.chips.count&&this.finish(this.chips)}}const xS={xp:new Dt(5566666),magnet:new Dt(11967231),cache:new Dt(16763715)};class vS{group=new Ce;chips=new rn(new ia(.2),new no({roughness:.27,metalness:.28,emissive:1454378}),lf);rotor=new Ce;bell=new pe(new yo(.96,1,48),new ze({color:4912598,transparent:!0,opacity:.75,depthWrite:!1,side:nn}));lines=new Float32Array(18);geometry=new Re;line=new R1(this.geometry,new Uf({color:9239039,transparent:!0,opacity:.9}));transform=new se;constructor(){this.chips.instanceMatrix.setUsage(ke),this.chips.frustumCulled=!1;const t=new pe(new Qi(.16,8,6),new no({color:16495938,emissive:3678217}));t.scale.set(1.25,.78,1),this.rotor.add(t);const e=new pe(new ui(.78,.035,.13),new no({color:4844239,emissive:1325106}));e.position.y=.12,this.rotor.add(e),this.bell.rotation.x=-Math.PI/2,this.geometry.setAttribute("position",new _n(this.lines,3).setUsage(ke)),this.line.frustumCulled=!1,this.group.add(this.chips,this.rotor,this.bell,this.line)}draw(t,e,n){if(this.group.visible=!!t,!t)return;const s=n?0:t.time,r=this.transform;this.chips.count=t.drops.length;for(let o=0;o<t.drops.length;o++){const c=t.drops[o],l=c.kind!=="xp",h=l?1.7:Math.min(1.28,.85+c.value*.045);r.position.set(c.x,.24+(l?.1:0)+Math.sin(s*3+c.id)*.035,c.z),r.rotation.set(0,c.id+s*1.35,l?.18:0),r.scale.set(h,h*(l?1.1:.88),h),r.updateMatrix(),this.chips.setMatrixAt(o,r.matrix),this.chips.setColorAt(o,xS[c.kind])}this.chips.count&&(this.chips.instanceMatrix.needsUpdate=!0,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0)),this.rotor.visible=!!t.rank.rotor,this.rotor.position.set(e.x+Math.cos(t.time*2.35)*.84,1.3+Math.sin(s*4)*.06,e.z+Math.sin(t.time*2.35)*.84),this.rotor.rotation.y=s*6,this.bell.visible=t.ringFlash>0,this.bell.visible&&(this.bell.position.set(t.ringOrigin.x,.13,t.ringOrigin.z),this.bell.scale.setScalar(t.ringRadius*(n?.87:1-t.ringFlash/.42)),this.bell.material.opacity=.3+t.ringFlash);const a=Math.min(3,t.beams.length);if(this.line.visible=a>0,a){for(let o=0;o<a;o++){const c=t.beams[o];this.lines.set([t.drone.x,1.3,t.drone.z,c.x,.55,c.z],o*6)}this.geometry.attributes.position.needsUpdate=!0,this.geometry.setDrawRange(0,a*2)}}}const Yd=25,Zd=24,_S=11.9,MS=17.5;class yS{constructor(t){this.canvas=t,this.renderer=new J2({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=tn,this.camera.position.set(0,Yd,Zd),this.camera.lookAt(0,0,0),this.streetAngle.copy(this.camera.quaternion),this.camera.updateMatrixWorld(),this.up.set(0,1,0).applyQuaternion(this.camera.quaternion),this.actors=new eb(this.camera.quaternion);const e=new ux(16773335,8885655,2.25),n=new ju(16770758,2.05),s=new ju(12445679,.72);n.position.set(-11,24,13),s.position.set(16,8,-14),this.scene.background=this.backdrop,this.scene.fog=this.aerialHaze,this.scene.add(e,n,s,this.actors.group,this.water.group,this.rust.mesh,this.airdrop.group,this.landing.group,this.threats.group,this.debris.group,this.fieldKit.group),new ResizeObserver(()=>this.needsResize=!0).observe(t),this.resize()}canvas;renderer;scene=new y1;camera=new gh(-1,1,1,-1,.1,110);backdrop=new Dt;aerialHaze=new lh(11254200,39,93);streetAngle=new Zs;ray=new mx;screen=new lt;plane=new Mi(new D(0,1,0),0);hit=new D;projected=new D;up=new D;actors;water=new rS;rust=new uS;airdrop=new Cy;landing=new Iy;threats=new Dy;impact=new dS;motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");debris=new gS;fieldKit=new vS;quality=new Cp;needsResize=!0;dpr=0;district=null;width=0;height=0;density=0;time=0;mode="district";focus={x:0,z:0};tracked=null;radius=Mn("croatia");projection(){const t=this.width/this.height,e=this.mode==="district"?Math.max(this.radius+7.8,(this.radius*Math.abs(this.up.z)+5.6)*t):this.mode==="field"?Math.max(MS,_S*t):Math.max(this.mode==="attract"?8.5:6.4,7.4*t),n=e/t;this.camera.left=-e,this.camera.right=e,this.camera.top=n,this.camera.bottom=-n,this.camera.updateProjectionMatrix()}resize(){const t=window.devicePixelRatio||1;if(!this.needsResize&&t===this.dpr)return;const e=this.canvas.clientWidth,n=this.canvas.clientHeight;if(e<=0||n<=0)return;this.needsResize=!1,this.dpr=t;const s=Ap(this.quality.tier,e,n,t);if(e===this.width&&n===this.height&&s===this.density)return;const r=e!==this.width||n!==this.height;this.width=e,this.height=n,this.density=s,this.renderer.setDrawingBufferSize(e,n,s),r&&this.projection()}setGraphics(t){this.quality.select(t),this.canvas.dataset.graphicsMode=t,this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0}sampleFrame(t){const e=this.quality.tier;this.quality.sample(t),e!==this.quality.tier&&(this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0)}screenPoint(t,e=0){return this.projected.set(t.x,e,t.z).project(this.camera),{x:(this.projected.x+1)*this.width*.5,y:(1-this.projected.y)*this.height*.5}}aim(t,e){const n=this.canvas.getBoundingClientRect();if(!n.width||!n.height)return null;const s=(t-n.left)/n.width,r=(e-n.top)/n.height;return s<0||s>1||r<0||r>1||(this.resize(),this.screen.set(s*2-1,1-r*2),this.ray.setFromCamera(this.screen,this.camera),!this.ray.ray.intersectPlane(this.plane,this.hit))?null:{x:this.hit.x,z:this.hit.z}}draw(t,e,n,s="district",r){n||=this.motionPreference.matches,this.tracked!==t.player&&(this.impact.reset(),this.airdrop.clear());const a=Mn(t.map.district),o=this.mode!==s||this.radius!==a;this.radius=a,this.mode=s,this.resize(),o&&(this.projection(),this.canvas.dataset.camera=s);const c=s==="follow",l=Math.max(0,this.radius-this.camera.right+4),h=Math.max(0,this.radius-this.camera.top/Math.abs(this.up.z)+4),d=s==="field",u=(b,P,z)=>Math.sign(b)*Math.min(z,Math.max(0,Math.abs(b)-P)),f=s==="attract",m=f&&this.width/this.height>=1.22,x=m?t.player.x-this.camera.right*.37:c?t.player.x:d?u(t.player.x,this.camera.right*.66,l):0,g=f?t.player.z+(m?-2.3:4):c?t.player.z:d?u(t.player.z,this.camera.top/Math.abs(this.up.z)*.64,h):0,p=o||this.tracked!==t.player||n?1:1-Math.exp(-18*e);this.focus.x+=(x-this.focus.x)*p,this.focus.z+=(g-this.focus.z)*p,this.tracked=t.player,this.district?.map!==t.map&&(this.district&&(this.scene.remove(this.district.group),this.district.dispose()),this.district=new Nb(t.map,this.camera.quaternion),this.scene.add(this.district.group),this.backdrop.setHex(Ei[t.map.district].backdrop),this.aerialHaze.color.copy(this.backdrop),this.water.clear(),this.rust.clear()),this.time+=e,this.district.update(t,this.time,n,f),this.actors.draw(t,this.time,n,r);const M=Kd[this.quality.tier].effects;if(this.landing.draw(t.phase==="combat"&&!f?t.landings??[]:[],this.time,n,M),t.phase==="combat"&&!f?this.airdrop.draw(t.airdrops,t.events,e,n,M):this.airdrop.group.visible&&this.airdrop.clear(),t.phase==="combat"&&!f?this.threats.draw(t.enemies,t.threats,n):this.threats.hide(),f||this.rust.draw(t,e),this.water.draw(t,e,n,M),this.debris.draw(t.scenery,e,n,M),this.fieldKit.draw(f?void 0:t.survivors,t.player,n),f){const b=n?0:Math.sin(this.time*.28)*.55;this.camera.position.set(this.focus.x+12+b,18,this.focus.z+24),this.camera.lookAt(this.focus.x,0,this.focus.z)}else this.camera.quaternion.copy(this.streetAngle),this.camera.position.set(this.focus.x,Yd,Zd+this.focus.z);this.impact.step(e,t.events,t.player,n||f);const{x:v,y:_}=this.impact,w=this.camera.position,T=w.x,C=w.y,I=w.z,S=2*this.camera.top/Math.max(1,this.height);(v||_)&&(w.x+=v*S,w.y+=_*this.up.y*S,w.z+=_*this.up.z*S),this.camera.updateMatrixWorld(),this.renderer.render(this.scene,this.camera),(v||_)&&(w.set(T,C,I),this.camera.updateMatrixWorld())}}const so=i=>Rr.some(t=>t===i);function vo(i,t){return t==="bank"&&i==="narrow"?"bank":t==="saver"?t:"standard"}function bS(i,t){if(i&&typeof i=="object"&&"slots"in i&&Array.isArray(i.slots)){const[n,s]=i.slots;if(so(n)&&so(s)&&n!==s){const r="mutators"in i&&Array.isArray(i.mutators)?i.mutators:[];return{slots:[n,s],mutators:[vo(n,r[0]),vo(s,r[1])],active:"active"in i&&i.active===1?1:0}}}const e=so(t)?t:"narrow";return{slots:[e,e==="wide"?"narrow":"wide"],mutators:["standard","standard"],active:0}}function SS(i,t,e){const n=[...i.mutators];return n[t]=vo(i.slots[t],e),{...i,mutators:n}}function wS(i,t,e){if(!so(e)||i.slots[t]===e)return i;const n=[...i.slots],s=[...i.mutators],r=t===0?1:0;return n[r]===e?(n[r]=n[t],s.reverse()):s[t]=vo(e,s[t]),n[t]=e,{slots:n,mutators:s,active:i.active}}const ES={narrow:"M12 12H34",triple:"M12 10L32 4M12 12H34M12 14L32 20",wide:"M12 10L26 2M12 11L30 7M12 12H31M12 13L30 17M12 14L26 22",rotary:"M12 9C20 0 25 21 34 10M12 15C20 24 25 3 34 14",hammer:"M12 9H19M12 12H19M12 15H19M24 9H30M24 12H30M24 15H30"};function TS(i,t,e,n){const s=document.querySelector("#swap-nozzle"),r=s.querySelector("strong"),a=s.querySelector("small"),o=s.querySelector("#nozzle-jet"),c=[document.querySelector("#nozzle-a"),document.querySelector("#nozzle-b")],l=[document.querySelector("#mutator-a"),document.querySelector("#mutator-b")];function h(){const u=i.slots[i.active],f=i.slots[i.active===0?1:0],m=i.mutators[i.active],x=si[u].label+(m==="standard"?"":" · "+Lc[m].label);r.textContent=x,s.dataset.mutator=m,a.textContent=si[f].label,o.setAttribute("d",ES[u]),s.dataset.nozzle=u,s.title=x+": "+si[u].description+" Edit at the bench between waves.",s.setAttribute("aria-label",x+" equipped. Switch to "+si[f].label);for(const g of[0,1]){const p=i.slots[g];c[g].value=p,l[g].value=i.mutators[g],l[g].querySelector("[value=bank]").disabled=p!=="narrow",c[g].title=si[p].description,c[g].parentElement.dataset.active=String(g===i.active)}}for(const u of[0,1]){const f=c[u];for(const m of Rr){const x=new Option(si[m].label,m);x.title=si[m].description,f.add(x)}for(const[m,x]of Object.entries(Lc))l[u].add(new Option(x.label,m));l[u].addEventListener("change",()=>{n()&&(i=SS(i,u,l[u].value),t(i)),h()}),f.addEventListener("change",()=>{n()&&(i=wS(i,u,f.value),t(i)),h()})}function d(){e()&&(i={...i,active:i.active===0?1:0},h(),t(i))}return s.addEventListener("click",d),h(),{swap:d,current:()=>i}}class AS{meter=document.createElement("div");label=document.createElement("span");bar=document.createElement("progress");sheet=document.createElement("dialog");caption=document.createElement("p");options=document.createElement("div");reroll=document.createElement("button");cards=null;game=null;constructor(){this.meter.className="kit-meter",this.bar.setAttribute("aria-label","Salvage experience"),this.meter.append(this.label,this.bar),document.querySelector(".mission-strip")?.append(this.meter),this.meter.title="Walk over turquoise salvage to draft field gear. Violet reels and gold boss caches attract the whole street.",this.sheet.className="kit-draft",this.sheet.setAttribute("aria-labelledby","kit-heading");const t=document.createElement("header"),e=document.createElement("small"),n=document.createElement("h2");e.textContent="STREET WORKS  /  FIELD REQUISITION",n.id="kit-heading",n.textContent="Choose your field kit",t.append(e,n,this.caption),this.options.className="kit-options",this.reroll.type="button",this.reroll.className="kit-reroll",this.reroll.onclick=()=>{this.game?.survivors.reroll(),this.draw(this.game)},this.sheet.append(t,this.options,this.reroll),document.body.append(this.sheet),this.sheet.addEventListener("cancel",s=>s.preventDefault()),window.addEventListener("keydown",s=>{this.sheet.open&&(/^Digit[123]$/.test(s.code)||/^Numpad[123]$/.test(s.code)?(s.preventDefault(),s.stopImmediatePropagation(),s.repeat||this.choose(Number(s.code.slice(-1))-1)):s.key==="Escape"?(s.preventDefault(),s.stopImmediatePropagation()):s.key!=="Tab"&&s.key!==" "&&s.key!=="Enter"&&s.stopImmediatePropagation())},!0)}choose(t){const e=this.game,n=e?.survivors.choices[t];!e||!n||!e.chooseFieldCard(n)||(this.draw(e),this.sheet.open||document.getElementById("street")?.focus({preventScroll:!0}))}draw(t){this.game=t;const e=t?.survivors;if(this.meter.hidden=t?.phase!=="prep"&&t?.phase!=="combat",e&&!this.meter.hidden){const n=Math.min(e.xp,e.goal),s="KIT "+e.level+"  ·  "+n+"/"+e.goal+" XP";this.label.textContent!==s&&(this.label.textContent=s,this.bar.max=e.goal,this.bar.value=n)}if(!e||!e.choices.length||t?.phase!=="combat"){this.sheet.open&&this.sheet.close(),this.cards=null;return}this.cards!==e.choices&&(this.cards=e.choices,this.caption.textContent="Salvage level "+e.level+"  ·  Shift paused. Pick one to resume.",this.options.replaceChildren(),e.choices.forEach((n,s)=>{const r=document.createElement("button"),a=document.createElement("small"),o=document.createElement("strong"),c=document.createElement("span");r.type="button",r.dataset.fieldCard=n,r.setAttribute("aria-keyshortcuts",String(s+1)),jd(r,n);const l=n in e.rank;a.textContent=s+1+"  /  "+(l?"RANK "+(e.rank[n]+1)+"/3":n==="wing"||n==="surge"||n==="basin"?"EVOLUTION":"SUPPLY"),o.textContent=Uc[n][0],c.textContent=Uc[n][1],r.append(a,o,c),r.onclick=()=>this.choose(s),this.options.append(r)}),this.reroll.disabled=!e.rerolls,this.reroll.textContent=e.rerolls?"Redraw requisition · 1 this wave":"Redraw spent this wave",this.sheet.open||this.sheet.showModal(),this.options.querySelector("button")?.focus({preventScroll:!0}))}}class CS{root=document.createElement("div");count;buy;use;constructor(t){const{price:e,limit:n,liters:s}=Rs;this.root.className="tank-rack",this.root.setAttribute("role","group"),this.root.setAttribute("aria-label","Emergency water tanks"),this.root.innerHTML=`
      <span aria-live="polite">Reserve <strong></strong>/${n}</span>
      <button type="button" id="buy-tank" aria-label="Buy emergency tank for ${e} CP" title="Buy an emergency tank during prep">Buy <b>${e} CP</b></button>
      <button type="button" id="use-tank" aria-label="Use emergency tank, +${s} L" title="Use one emergency tank (R)" aria-keyshortcuts="R">
        <kbd>R</kbd> +${s} L
      </button>`,this.count=this.root.querySelector("strong"),this.buy=this.root.querySelector("#buy-tank"),this.use=this.root.querySelector("#use-tank"),this.buy.addEventListener("click",()=>t("buy")),this.use.addEventListener("click",()=>t("use")),document.querySelector("#hud .hud-top").append(this.root)}draw(t){const e=String(t.emergencyTanks);this.count.textContent!==e&&(this.count.textContent=e),this.buy.disabled===t.canBuyTank&&(this.buy.disabled=!t.canBuyTank),this.use.disabled===t.canUseTank&&(this.use.disabled=!t.canUseTank);const n=t.phase!=="prep";this.buy.hidden!==n&&(this.buy.hidden=n);const s=n&&!t.emergencyTanks;this.root.hidden!==s&&(this.root.hidden=s)}}function RS(){const i=matchMedia("(pointer: coarse)"),t=document.documentElement,e=()=>t.classList.toggle("touch-play",i.matches);return e(),i.addEventListener("change",e),document.addEventListener("pointerdown",n=>{n.pointerType==="touch"?t.classList.add("touch-play"):!i.matches&&n.pointerType==="mouse"&&t.classList.remove("touch-play")},{capture:!0}),()=>t.classList.contains("touch-play")}class PS{root=document.createElement("div");pad=document.createElement("div");vector={x:0,z:0};buttons=new Map;releases=[];constructor(t,e){this.root.className="touch-rig",this.root.hidden=!0,this.pad.className="touch-pad",this.pad.setAttribute("role","group"),this.pad.setAttribute("aria-label","Movement joystick");const n=document.createElement("span");n.setAttribute("aria-hidden","true");const s=document.createElement("small");s.textContent="Move",this.pad.append(n,s);const r=document.createElement("div");r.className="touch-actions";const a=({clientX:o,clientY:c})=>{const l=this.pad.getBoundingClientRect(),h=o-l.left-l.width/2,d=c-l.top-l.height/2,u=Math.hypot(h,d),f=l.width*.3,m=u<5?0:Math.min(1,(u-5)/(f-5));this.vector.x=u?h/u*m:0,this.vector.z=u?d/u*m:0,n.style.transform=`translate(${this.vector.x*f}px, ${this.vector.z*f}px)`};this.bind(this.pad,a,()=>{this.vector.x=this.vector.z=0,n.style.transform=""},a);for(const[o,c]of Object.entries(e)){const l=document.createElement("button");l.type="button",l.className="touch-action",l.dataset.action=o,l.textContent=c.label,this.buttons.set(o,l),this.bind(l,()=>{l.classList.add("is-held"),c.press()},h=>{l.classList.remove("is-held"),c.release?.(h)}),l.addEventListener("click",h=>{h.detail!==0||this.root.hidden||(c.press(),c.release?.(!1))}),r.append(l)}this.root.append(this.pad,r),t.append(this.root)}bind(t,e,n,s){let r=null;const a=(o=!0)=>{if(r===null)return;const c=r;r=null,t.hasPointerCapture(c)&&t.releasePointerCapture(c),n(o)};this.releases.push(a),t.addEventListener("pointerdown",o=>{r!==null||o.button!==0||this.root.hidden||(o.preventDefault(),r=o.pointerId,t.setPointerCapture(r),e(o))}),s&&t.addEventListener("pointermove",o=>{o.pointerId===r&&s(o)});for(const o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,c=>{c.pointerId===r&&a(o!=="pointerup")})}active(t){this.root.hidden!==!t&&(this.root.hidden=!t,t||this.reset())}reset(){this.releases.forEach(t=>t())}}const LS={volume:.6,sensitivity:1,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,subtitles:!0,graphics:"auto"},vp="streetbusters.v1",IS={Digit1:"planter",Digit2:"barrier",Digit3:"sprinkler",Digit4:"tap"},DS={KeyW:!0,KeyA:!0,KeyS:!0,KeyD:!0,ArrowUp:!0,ArrowLeft:!0,ArrowDown:!0,ArrowRight:!0},US={prep:!0,combat:!0,upgrade:!0};function yr(i,t){try{const e=localStorage.getItem(`${vp}.${i}`);return e===null?t:JSON.parse(e)}catch{return t}}function Tc(i,t){try{localStorage.setItem(`${vp}.${i}`,JSON.stringify(t))}catch{}}function kS(i,t,e){const n=new zm(Xm),s=new AS,r=new ru,a={...LS,...yr("settings",{})};a.graphics=Jd(a.graphics),t.setGraphics(a.graphics);const o={normal:yr("best",0),short:yr("shortBest",0)};let c=null,l=null,h=!1,d=!1,u=!1,f=null,m=!1,x=null,g=0,p=performance.now();const M=new Set,v={x:0,z:0,aim:{x:.5,z:4.5},spray:!1,refill:!1,burst:!1,pulse:!1,glide:!1},_=RS(),w=new wm;let T=null,C=!1,I=!1;const S=document.querySelector("#map-view"),b=document.querySelector("#landing-alert"),P=()=>!!c?.survivors.choices.length;function z(){c?.phase!=="combat"||l||h||P()||(n.unlock(),v.pulse=!0,Jt())}const B=new bm(z),q=bS(yr("nozzlePair",null),yr("nozzle",null));B.nozzlePair(q);const H=TS(q,A=>{Tc("nozzlePair",A),B.nozzlePair(A),K(A),l||Jt()},xt,W);function W(){return l==="bench"&&c?.phase==="prep"}function K(A){c&&(c.player.nozzle=A.slots[A.active],c.player.mutator=A.mutators[A.active])}function O(){if(!T)return;const{id:A}=T;T=null,i.hasPointerCapture(A)&&i.releasePointerCapture(A),v.spray=!1}function nt(A){C=A,w.reset(),O(),x=null,S.setAttribute("aria-pressed",String(A)),Jt()}S.addEventListener("click",()=>nt(!C));function ht(){!c||l||h||P()||c.interact()&&(Gt(),h=!0)}function xt(){return!l&&!h&&!P()&&(c?.phase==="prep"||c?.phase==="combat")}const Ft={label:"Glide",press:()=>{xt()&&(n.unlock(),I=!0)},release:()=>{I=!1}},Ut=new Sm(document.getElementById("hud"));let Kt=0;function qt(){c?.phase!=="combat"||l||h||P()||(n.unlock(),Kt>0&&(c.player.burstCharge=Kt,Kt=0),v.burst=!0)}function Y(A){if(v.burst){if(v.burst=!1,c&&P()){Kt=c.player.burstCharge,v.releaseBurst=!1;return}v.releaseBurst=!A,A&&c&&(c.player.burstCharge=0)}}const tt=new PS(document.getElementById("hud"),{burst:{label:"Counterjet",press:qt,release:Y},pulse:{label:"Pulse",press:()=>{c?.phase==="combat"&&(v.pulse=!0)}},glide:Ft,use:{label:"Use",press:()=>{n.unlock(),ht()}}}),_t=tt.buttons.get("pulse"),Lt=tt.buttons.get("glide");Lt.setAttribute("aria-label","Hold to glide");function St(A,N,j=!0){A.disabled===j&&(A.disabled=!j);const X=N.thrusting?"thrust":N.gliding?"coast":N.water<=0?"dry":"ready";A.dataset.glide!==X&&(A.dataset.glide=X)}function Gt(A="all"){M.clear(),O(),A!=="phase"&&tt.reset(),v.spray=!1,A!=="draft"&&(v.burst=!1,Kt=0),v.releaseBurst=!1,v.pulse=!1,v.glide=!1,I=!1,g=0;const N=c;N&&(N.player.spraying=!1,A!=="draft"&&(N.player.burstCharge=0),N.player.thrusting=!1,N.player.moving=!1)}function Jt(){i.focus({preventScroll:!0})}function L(A){Gt(),nt(!1),c=new ru(A),K(H.current()),x=null,f=null,Object.assign(v.aim,c.player.aim),l=null,h=!1,u=A,d=!1,navigator.userActivation?.hasBeenActive&&n.unlock(),Jt()}function et(A="settings"){!c||!US[c.phase]||l||h||P()||A==="bench"&&c.phase!=="prep"||(Gt(),l=A)}function J(){l=null,n.unlock(),Jt()}function $(){l||h||(c?.skip(),Jt())}function Z(A){l||!c?.buyUpgrade(A)||(Gt(),w.reset(),Jt())}function ut(A){!l&&!h&&(c?.select(A),m=!1,w.reset()),Jt()}function st(){h=!1,Jt()}const dt=new gm({start:L,resume:J,pause:()=>et(),openBench:()=>et("bench"),menu:()=>{Gt(),c=null,nt(!1),h=!1,l=null},restart:()=>L(u),skip:$,select:ut,upgrade:Z,repairMech:A=>{l||h||P()||c?.phase!==(A==="field"?"prep":"upgrade")||c.repairMech()&&A==="field"&&Jt()},settings:A=>{Object.assign(a,A),A.graphics&&t.setGraphics(A.graphics),Tc("settings",a)},closeHelper:st},a,B),Wt=new CS(A=>{!c||l||h||P()||(A==="buy"?c.buyEmergencyTank():c.useEmergencyTank(),Jt())});function Ht(A){d=!0;const N=A.short?"short":"normal",j=A.score.total;j>o[N]&&(o[N]=j,Tc(A.short?"shortBest":"best",j))}function R(A){A.pointerType!=="touch"&&(m=A.target===i,f===null?f={x:A.clientX,z:A.clientY}:(f.x=A.clientX,f.z=A.clientY),x=t.aim(f.x,f.z))}window.addEventListener("pointermove",R),window.addEventListener("resize",()=>{f&&(x=t.aim(f.x,f.z))}),i.addEventListener("pointerdown",A=>{if(!(!c||l||h||P())){if(A.pointerType==="touch"){if(T||c?.phase!=="prep"&&c?.phase!=="combat")return;A.preventDefault(),n.unlock();const N=c?.phase==="prep";T={id:A.pointerId,x:A.clientX,y:A.clientY,aimX:A.clientX,aimY:A.clientY,place:N},x=t.aim(A.clientX,A.clientY),i.setPointerCapture(A.pointerId),v.spray=!N;return}R(A),Jt(),n.unlock(),c?.phase==="prep"&&A.button===0&&x&&w.attempt(c,x),c?.phase==="combat"&&(A.button===0&&(v.spray=!0,i.setPointerCapture(A.pointerId)),A.button===2&&(i.setPointerCapture(A.pointerId),qt()))}}),i.addEventListener("pointermove",A=>{A.pointerType==="mouse"&&(A.button===2&&(A.buttons&2?qt():Y(!1)),A.button===0&&c?.phase==="combat"&&!l&&!h&&!P()&&(v.spray=!!(A.buttons&1))),T?.id===A.pointerId&&(T.aimX=A.clientX,T.aimY=A.clientY,x=t.aim(A.clientX,A.clientY))}),i.addEventListener("pointerup",A=>{if(T?.id===A.pointerId){if(T.place&&c?.phase==="prep"&&!l&&!h&&Math.hypot(T.x-A.clientX,T.y-A.clientY)<14){const N=t.aim(A.clientX,A.clientY);N&&w.tap(c,N)}O()}});for(const A of["pointercancel","lostpointercapture"])i.addEventListener(A,N=>{T?.id===N.pointerId?O():N.pointerType!=="touch"&&(v.spray=!1,(A!=="lostpointercapture"||!P())&&Y(!0))});window.addEventListener("pointerup",A=>{A.pointerType!=="touch"&&(A.button===0&&(v.spray=!1),A.button===2&&Y(!1))}),i.addEventListener("contextmenu",A=>A.preventDefault()),window.addEventListener("keydown",A=>{if(!c||P())return;if(A.code==="Escape"&&!A.repeat){A.preventDefault(),l==="bench"?J():C?nt(!1):h?st():l?J():et();return}if(l||h||A.altKey||A.ctrlKey||A.metaKey)return;if(c?.phase==="upgrade"&&/^(Digit|Numpad)[123]$/.test(A.code)){if(A.preventDefault(),!A.repeat){const X=c.choices[Number(A.code.at(-1))-1];X&&Z(X)}return}if(A.target instanceof HTMLElement&&A.target.closest("button, input, select, textarea, a[href]"))return;const{code:N}=A;if(n.unlock(),(DS[N]||N==="Space")&&(A.preventDefault(),M.add(N)),A.repeat)return;if(N==="ShiftLeft"||N==="ShiftRight"){A.preventDefault(),xt()&&M.add(N);return}if(N==="KeyQ"){A.preventDefault(),H.swap();return}N==="KeyE"&&ht(),N==="KeyR"&&c.useEmergencyTank(),N==="Space"&&c.phase==="combat"&&(v.pulse=!0);const j=IS[N];j&&ut(j),N==="Enter"&&c.phase==="prep"&&$()}),window.addEventListener("keyup",A=>M.delete(A.code)),document.addEventListener("visibilitychange",()=>{document.hidden&&!h&&et()}),window.addEventListener("blur",()=>Gt());function y(A){const N=(A-p)/1e3,j=Math.min(.1,N);p=A;const X=_()&&!!c&&!l&&!h&&!P()&&(c.phase==="prep"||c.phase==="combat");if(tt.active(X),X&&c){const it=c.phase==="combat";for(const Ct of["burst","pulse"]){const mt=tt.buttons.get(Ct);mt.hidden!==!it&&(mt.hidden=!it)}const pt=Math.ceil(c.player.pulseCooldown),It=pt?`Pulse ${pt}s`:"Pulse";_t.textContent!==It&&(_t.textContent=It),St(Lt,c.player,c.phase==="prep"||it)}if(c&&!l&&!h&&!P()){const it=+!!(M.has("KeyD")||M.has("ArrowRight"))-+!!(M.has("KeyA")||M.has("ArrowLeft")),pt=+!!(M.has("KeyS")||M.has("ArrowDown"))-+!!(M.has("KeyW")||M.has("ArrowUp"));if(v.x=it||tt.vector.x,v.z=pt||tt.vector.z,v.glide=xt()&&(I||M.has("ShiftLeft")||M.has("ShiftRight")),T?x=t.aim(T.aimX,T.aimY):f&&(x=t.aim(f.x,f.z)),x){const It=c?.phase==="prep"?1:1-Math.exp(-j*38*a.sensitivity);v.aim.x+=(x.x-v.aim.x)*It,v.aim.z+=(x.z-v.aim.z)*It}for(g+=j;g>=Co;){const It=c.phase;if(v.spray&&!v.burst&&(Kt=0),c.step(Co,v),v.releaseBurst=!1,v.pulse=!1,g-=Co,P()){Gt("draft");break}It!==c.phase&&(Gt("phase"),w.reset())}}c&&!d&&(c.evicted||c.phase==="defeat")&&Ht(c),c?.build&&c.phase==="prep"&&!l&&!h&&!P()&&!_()&&m&&f&&w.hover(t.aim(f.x,f.z));const wt=w.draw(l||h?null:c,_());dt.draw(c,l,h,c?.short?o.short:o.normal,wt),c&&Wt.draw(c),Ut.draw(v.burst&&c&&!P()?c.player:null,_()?null:f);const ot=[];if(c?.phase==="combat")for(const it of c.landings){if(it.phase==="depart")continue;const pt=it.quay==="south"?"South quay":"East quay";ot.push(`${pt} · ${it.phase==="unload"?"Ramp down":"Ship inbound"}`)}b.hidden=ot.length===0;const yt=ot.join(`
`);b.textContent!==yt&&(b.textContent=yt),s.draw(c&&!l&&!h?c:null);const Et=c?C?"district":_()?"follow":"field":"attract";!document.hidden&&!l&&!h&&t.sampleFrame(N),t.draw(c??r,j,a.reduced,Et,wt),c?(n.render(c.events,!l&&!h&&!P()&&c.player.spraying,c.player.water,a.volume,!l&&!h&&!P()&&c.phase==="combat"?"game":"calm",c.enemies.length,!l&&!h&&!P()&&c.player.thrusting),c.events.length=0):n.render(r.events,!1,r.player.water,a.volume,"calm"),requestAnimationFrame(y)}e&&L(!0),requestAnimationFrame(y)}const _h=document.querySelector("#street");if(!_h)throw new Error("Missing street canvas");_h.tabIndex=-1;zS(_h);function zS(i){const t=new URLSearchParams(location.search);try{kS(i,new yS(i),t.get("short")==="1")}catch(e){const n=document.createElement("p");n.setAttribute("role","alert"),n.className="startup-error",n.textContent="Streetbusters could not open the street. Try a browser with WebGL 2 enabled, then reload.",document.body.append(n),console.error(e)}}
