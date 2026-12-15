(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const mf={width:["jet","M13 26H19V21H13ZM16 17V5M11 17L4 8M21 17L28 8"],reach:["jet","M4 13H10V19H4ZM14 16H28M22 10L28 16L22 22M14 9H18M14 23H18"],force:["jet","M5 23A12 12 0 1 1 27 23M16 20L24 11M14 20A2 2 0 1 0 18 20A2 2 0 1 0 14 20M8 16H9M16 8V9"],tank:["jet","M11 8V4H21V8M7 8H25V27H7ZM7 18Q12 14 16 18T25 18"],reserve:["supply","M7 6H13V11L15 14V27H5V14L7 11ZM21 5V15M16 10H26M18 27H27"],refill:["jet","M16 5Q8 15 8 20A8 8 0 0 0 24 20Q24 15 16 5ZM12 19H20M16 15V23"],recycle:["jet","M6 13A10 10 0 0 1 24 10L26 13M26 7V13H20M26 19A10 10 0 0 1 8 22L6 19M6 25V19H12"],sprinkler:["works","M8 27H24M16 27V18M12 17H20M14 13Q9 4 4 12M18 13Q23 4 28 12M16 8V4"],barrier:["works","M4 10H28V20H4ZM7 20V26M25 20V26M6 20L13 10M13 20L20 10M20 20L27 10"],helper:["gear","M6 10H26V25H6ZM16 10V5M14 5H18M12 16V18M20 16V18M3 15V20M29 15V20"],permit:["works","M7 5H20L25 10V27H7ZM19 5V11H25M11 18L15 22L21 15"],economy:["works","M6 9C6 3 26 3 26 9S6 15 6 9V23C6 29 26 29 26 23V9M6 16C6 22 26 22 26 16"],rotor:["gear","M11 12H21L24 18L16 25L8 18ZM3 8H11M21 8H29M7 8V15M25 8V15M14 17H18"],ring:["gear","M5 16A11 11 0 1 0 27 16A11 11 0 1 0 5 16M11 16A5 5 0 1 0 21 16A5 5 0 1 0 11 16"],gate:["gear","M9 5H5V27H9M23 5H27V27H23M18 6L11 17H21L14 26"],coil:["gear","M4 16H9C9 5 24 5 24 12S8 20 8 13S23 5 23 16S8 27 8 20S23 13 23 16H28"],echo:["gear","M5 10Q1 16 5 22M10 7Q1 16 10 25M27 10Q31 16 27 22M22 7Q31 16 22 25M16 10L20 16L16 22L12 16Z"],rust:["gear","M16 3Q9 12 9 16A7 7 0 0 0 23 16Q23 12 16 3ZM13 16Q13 19 16 19M5 22L11 28H21L27 22M16 24V28"],bumper:["jet","M4 6L14 16L4 26M13 6L23 16L13 26M27 5V27"],kickturn:["jet","M26 23H13A8 8 0 0 1 13 7H23M18 2L23 7L18 12M4 23H8M5 28H14"],magnet:["gear","M5 6H12V17A4 4 0 0 0 20 17V6H27V17A11 11 0 0 1 5 17ZM5 11H12M20 11H27"],basin:["evolution","M4 14Q6 26 16 26T28 14M16 4V18M10 12L16 18L22 12M11 28H21"],surge:["evolution","M16 5L12 16H20L16 27M9 10Q4 16 9 22M23 10Q28 16 23 22"],wing:["evolution","M13 13H19V19L16 23L13 19ZM9 13L4 10L7 18L10 19M23 13L28 10L25 18L22 19M16 9V6"],patch:["supply","M12 5H20V12H27V20H20V27H12V20H5V12H12Z"],flush:["supply","M16 4Q8 14 8 19A8 8 0 0 0 24 19Q24 14 16 4ZM12 19Q12 23 16 23"],voucher:["supply","M4 8H28V13A3 3 0 0 0 28 19V24H4V19A3 3 0 0 0 4 13ZM19 8V11M19 15V17M19 21V24M9 16H14"]};function qp(i){return mf[i][1]}function gf(i,t){const[e,n]=mf[t];i.dataset.stamp=e;const s=document.createElement("span");s.className="part-stamp",s.setAttribute("aria-hidden","true");const r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.setAttribute("viewBox","0 0 32 32");const a=document.createElementNS(r.namespaceURI,"path");a.setAttribute("d",n),r.append(a),s.append(r),i.prepend(s)}class Yp{pause=document.querySelector("#pause-controls");spawn=document.getElementById("spawn-controls");run=null;dismissed=!1;constructor(t){const e=document.querySelector("#field-controls-guide").content;for(const n of document.querySelectorAll("[data-field-controls]")){const s=e.cloneNode(!0);if(n.dataset.fieldControls==="quick")for(const r of s.querySelectorAll("dl > div"))r.dataset.quick?r.querySelector("dd").textContent=r.dataset.quick:r.remove();n.append(s)}document.getElementById("dismiss-spawn-controls").addEventListener("click",()=>{this.dismissed=!0,this.spawn.hidden=!0,t()})}drawPause(t){this.pause.hidden=!t,this.pause.open=!1}drawSpawn(t,e){t!==this.run&&(this.run=t,this.dismissed=!1);const n=e&&!this.dismissed&&t?.phase==="prep"&&t.wave===1&&t.map.district==="croatia";this.spawn.hidden===n&&(this.spawn.hidden=!n)}}const Oh=["performance","balanced","ultra"],xf={ultra:{maxDpr:2,pixels:43e5,effects:1},balanced:{maxDpr:1,pixels:2e6,effects:.57},performance:{maxDpr:.76,pixels:9e5,effects:.3}};function vf(i){return i==="ultra"||i==="balanced"||i==="performance"?i:"auto"}function Zp(i,t,e,n){const{maxDpr:s,pixels:r}=xf[i];return Math.min(n,s,Math.sqrt(r/Math.max(1,t*e)))}class $p{mode="auto";index=2;time=0;frames=0;slow=0;stableWindows=0;get tier(){return this.mode==="auto"?Oh[this.index]:this.mode}select(t){t!==this.mode&&(this.mode=t,this.index=2,this.time=this.frames=this.slow=this.stableWindows=0)}sample(t){if(this.mode!=="auto"||t<=0||t>=.5||(this.time+=t,this.frames++,t>.025&&this.slow++,this.time<1.6))return;const e=this.time/this.frames,n=this.slow/this.frames;e>.023||n>.28?(this.index=Math.max(0,this.index-1),this.stableWindows=0):e<.018&&n<.06?(this.stableWindows++,this.stableWindows>=4&&(this.index=Math.min(Oh.length-1,this.index+1),this.stableWindows=0)):this.stableWindows=0,this.time=this.frames=this.slow=0}}const jp={croatia:{name:"Croatia",site:"Luka District",code:"HR–01"},europe:{name:"Central Europe",site:"Tram Quarter",code:"CE–02"},canada:{name:"Canada",site:"Northbank",code:"CA–03"}},ci={planter:{name:"Planter",cost:8,hp:34,description:"Absorbs nearby sludge and blocks bots, but lets sprinkler spray through. Stays until destroyed or you leave."},barrier:{name:"Technical Debt",cost:6,hp:180,description:"Resists enemy strikes. Stays until destroyed or you leave the district."},sprinkler:{name:"Sprinkler",cost:18,hp:28,description:"Softens bots and cleans pavement. Clustered heads share one line and lose pressure."},tap:{name:"Field tap",cost:22,hp:38,description:"A backup tap that refills an idle hose automatically."}},Uc=300,zc=Uc/4,Wr={width:{name:"Mist Conduct",description:"Widen the hose stream by 25%."},reach:{name:"Extended Jurisdiction",description:"Spray 1.5 m farther."},force:{name:"Water Under Pressure",description:"Increase knockback and saturation."},tank:{name:"Context Window",description:`Add ${zc} L to your tank and refill the extra space.`},refill:{name:"Constitutional Plumbing",description:"Refill 40% faster."},recycle:{name:"Prompt Caching",description:"Use 12% less water per second of spraying."},sprinkler:{name:"Prompt Injection",description:"Adds a light sprinkler pulse every 9, 7, or 5 seconds at ranks 1–3."},barrier:{name:"Debt Restructuring",description:"Existing and new barricades and planters gain 40 HP."},helper:{name:"AGI Soon™",description:"Clanker field grants recharge faster."},permit:{name:"Hallucinated Permit",description:"Your next repair costs 4 CP instead of 10 CP."},economy:{name:"Token Economy",description:"Earn 2 extra CP at the end of each wave."},reserve:{name:"Reserve Rack",description:"Carry one more emergency bottle per rank."}},He=192,me={courier:{cost:1,hp:18,speed:3.05,radius:.34,mass:.77,reward:2,hit:8},clerk:{cost:1,hp:20,speed:2.15,radius:.39,mass:1,reward:2,hit:11},sludge:{cost:1,hp:21,speed:1.65,radius:.46,mass:.8,reward:2,hit:8},dozer:{cost:4,hp:92,speed:1.35,radius:.62,mass:4,reward:6,hit:26},inspector:{cost:3,hp:45,speed:1.85,radius:.42,mass:1.3,reward:4,hit:19},drone:{cost:3,hp:32,speed:1.9,radius:.45,mass:1.2,reward:4,hit:11},replicator:{cost:6,hp:110,speed:1.05,radius:.66,mass:3.5,reward:8,hit:22},developer:{cost:5,hp:80,speed:1.42,radius:.63,mass:3.8,reward:7,hit:18},permit:{cost:0,hp:180,speed:1.05,radius:.87,mass:7,reward:16,hit:32},fund:{cost:0,hp:230,speed:1.15,radius:.97,mass:8,reward:18,hit:39},market:{cost:0,hp:345,speed:1.15,radius:1.05,mass:10,reward:26,hit:52}},kr=1.1,_f=i=>i==="inspector"?.72:me[i].mass>=4?.9:.45,Fs={drone:{radius:1.35,windup:.85},developer:{radius:2.1,windup:1.55},permit:{radius:2.1,windup:1.35},fund:{radius:2.8,windup:1.15},market:{radius:3,windup:1.7}},Kp={permit:"The Permit Office is filing a claim. Spray it hard during the windup to shred the paperwork.",fund:"The Property Fund aims at where you were. Bait its buyout away from the neighborhood.",market:"The Housing Market opens its shutters after stamping. Dodge the stamp, then soak the core."},Jp={3:"permit",6:"fund",10:"market"},to={3:"Your hose now uses 15% more water per second. Procurement calls it extended streaming.",4:"Dispatch to the Tram Quarter. Upgrades and civic points carry over.",5:"One public tap has closed. The other remains on the municipal supply.",7:"Dispatch to Northbank. The old rail yard is now a construction zone.",10:"The Housing Market is inbound. Hold at least one objective until the clock runs out."},Qp=[{question:"How does this shit work?",answer:"Hold LMB to spray. Hold RMB and release Counterjet to shove clankers. Space fires Pulse. Buy defenses during prep. I can write your work order, but I cannot get the hose wet for you."},{question:"Why is my water gone?",answer:"Stop spraying beside an active blue tap to refill automatically. An empty tank still gives you a weak trickle. You're absolutely right. Water should not have a token limit."},{question:"Why are there more bots?",answer:"More units are budgeted each wave. A cleaner district earns more civic points but attracts more investment. I regret to inform you that your street has scaled."},{question:"Can I win?",answer:"Keep an objective standing through ten waves to complete the run. Rezoning still goes through. I can help draft an appeal, but not a lease."},{question:"Fix my build.",answer:"Put a barrier and a sprinkler near the objective, leaving a lane open. Use the pulse to buy time to refill. I have prepared a patch. Permission to turn on the tap?"}],Ir=256,t0=[13982779,7519924,15181891,9545392,11233664,6982593,10663044,12884848];class e0{parts=[];cache=[];next=0;clear(){for(;this.parts.length;)this.cache.push(this.parts.pop());this.next=0}shatter(t,e=0,n){let s=(t.livery^Math.imul(t.id,73244475))>>>0;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,a=me[t.kind].radius,o=a>.8?9:a>.48?6:4,c=o+(e>=20?2:e>=3?1:0);for(let l=0;l<c;l++){let h;this.parts.length===Ir?h=this.parts[this.next++%Ir]:(h=this.cache.pop()??{},this.parts.push(h));const u=t.facing+(l+r()*.4)*Math.PI*2/c;h.shape=l>=o?1:l%3;const d=h.shape===1,f=(d?2:1.18)+r()*(d?3.2:2);h.x=h.originX=t.x+Math.sin(u)*a*.5,h.z=h.originZ=t.z+Math.cos(u)*a*.5,h.y=(t.kind==="drone"?1.15:.25)+r()*a;const g=d?.31:.18;h.vx=Math.sin(u)*f+Math.max(-3,Math.min(3,(t.vx??0)*g)),h.vz=Math.cos(u)*f+Math.max(-3,Math.min(3,(t.vz??0)*g)),n&&(h.vx+=(t.x-n.x)*3.8,h.vz+=(t.z-n.z)*3.8),h.vy=(d?2.8:1.25)+r()*2.9,h.spin=(r()<.5?-1:1)*(d?10:4.7)*(.58+r()),h.angle=u,h.size=(.18+r()*.23+(d?.1:0))*Math.sqrt(a/.4),h.age=0,h.heat=e>=20?2:e>=10?1:0,h.life=1.6+r()*1.45,h.color=h.shape===0?3292489:h.shape===2?10726059:t0[t.livery&7]}}jet(t,e,n,s,r,a,o=0){for(const c of this.parts){const l=c.x-t.x,h=c.z-t.z,u=l*e+h*n;if(u<0||u>s||Math.abs(l*n-h*e)>r+u*o+c.size*.4)continue;const d=Math.min(7,a/Math.max(.27,c.size));c.vx=Math.max(-9,Math.min(9,c.vx+e*d)),c.vz=Math.max(-9,Math.min(9,c.vz+n*d)),c.vy=Math.min(5.8,c.vy+d*.17),c.spin=Math.min(13,c.spin+d*.5)}}step(t,e){for(let n=this.parts.length-1;n>=0;n--){const s=this.parts[n];if((s.age+=t)>=s.life){const h=this.parts.pop();n<this.parts.length&&(this.parts[n]=h),this.cache.push(s);continue}const r=s.x+s.vx*t,a=s.z+s.vz*t;e?.(r,s.z)?s.vx*=-.32:s.x=r,e?.(s.x,a)?s.vz*=-.32:s.z=a,s.vy-=9.8*t,s.y+=s.vy*t;let o=.4;const c=Math.max(.055,s.size*(s.shape===1?.18:.32));s.y<=c&&(s.y=c,s.vy=s.vy<-.75?-s.vy*(s.shape===0?.49:s.shape===1?.34:.23):0,o=s.shape===0?2.4:4.1);const l=Math.max(0,1-t*o);s.vx*=l,s.vz*=l,s.spin*=l,s.angle+=s.spin*t}}}const Bh={x:-3.5,z:2.5},Hh={croatia:2,europe:5,canada:8},n0=["refill","recycle","sprinkler"],Vh={1:"Clerks file claims on buildings; sludge fouls lanes. Put a sprinkler by a property.",2:"Dozers can break barricades. Save a pulse for lighter machines piling up behind them.",3:"Permit Office: interrupt its windup with sustained spray.",4:"Inspectors target field equipment. Interrupt them before they can disable it.",5:"Drones fly over barricades and foul the ground. Keep a lane clear to the west tap.",6:"Developers convert damaged buildings. Bait the Property Fund’s marked attack away from homes.",7:"Replicators print clerks. Hit the printers first or budget for a lot of paper.",9:"Pressure Echo equipped? Finish a heavy bot in the inner ⅔ of Pulse to blast its pack.",10:"The Housing Market opens its shutters after stamping. Spray then, and hold one property."},Gh=["Technically, you increased the value of the property you are being evicted from.","No bugs found. Four new laws generated.","The investors have proposed affordable square footage. Singular."],Mf=21,i0=30,s0=24;function Mn(i){return i==="canada"?28:i==="europe"?25:Mf}function ji(i,t="croatia"){return Mn(t)+.43*Math.sin(3*i+.58)+.26*Math.cos(5*i-.8)}function Xn({x:i,z:t},e="croatia"){return ji(Math.atan2(t,i),e)-Math.hypot(i,t)}function nh({x:i,z:t}){return Math.abs(i)>=i0/2||Math.abs(t)>=s0/2}function ih(i){if(!(i.z<-17||i.z>=-14||i.x<-15||i.x>=9))return Math.abs(i.x)<2||Math.abs(i.x+10)<2?"bridge":"water"}function r0({x:i,z:t}){return i>=5&&i<17&&t>=12&&t<19}function a0(i,t){const e=Xn(i,t),{x:n,z:s}=i;if(t==="europe"){if(ih(i))return"paving";if(s>=-19&&s<-17&&Math.abs(n)<15)return"rail";if(s>=-21&&s<-12&&Math.abs(n)<15)return"paving"}return t==="canada"&&r0(i)?"paving":Math.min(Math.abs(n),Math.abs(s))<2?"road":e<1.3?"paving":e<4.3||Math.abs(Math.abs(n)-Math.abs(s))*.7071<(t==="canada"?2.5:1.5)?"road":"garden"}const Ft=(Mn("canada")+1)*2,ke=Ft,Tr=Ft*ke,se=-1;function Nt(i,t){const e=Math.floor(i+Ft/2),n=Math.floor(t+ke/2);return e<0||e>=Ft||n<0||n>=ke?se:n*Ft+e}function Jt(i,t){return Math.hypot(i.x-t.x,i.z-t.z)}function o0(i){return i<=3?"croatia":i<=6?"europe":"canada"}function Ge(i,t,e,n,s){return{x:i,z:t,w:e,d:n,style:s}}function ko(i,t,e,n,s,r=3){return{...Ge(i,t,r,3,s),name:e,hp:n,capacity:n}}const c0={croatia:()=>[Ge(-10.5,-9.5,5,3,0),Ge(-5,-10,4,2,1),Ge(10.5,-9.5,5,3,2),Ge(-10,8.5,2,3,2),Ge(-11.5,10.5,3,1,1),Ge(9.5,9.5,5,3,0)],europe:()=>[Ge(-11,-9,4,4,1),Ge(-5.5,-9,3,4,2),Ge(10.5,-9,5,4,0),Ge(-11.5,9.5,3,3,2),Ge(9,9.5,4,3,1)],canada:()=>[Ge(-10,-9.5,6,3,1),Ge(10,-9.5,6,3,2),Ge(-11,9.5,4,3,0),Ge(11,6,4,2,0)]},l0={croatia:["Marina Flats","Old Post House","Market Square"],europe:["Co-op Housing","Tram Depot","Union Square"],canada:["Northbank Co-op","Maple Court","Library Commons"]},Nc={croatia:{avenue:2,cross:2},europe:{avenue:3,cross:2},canada:{avenue:4,cross:3}};function h0({x:i,z:t}){const e=!nh({x:i,z:t})&&Math.abs(i)>=13.5&&Math.abs(t)>=5.5,n=Math.abs(i)>=3.5&&Math.abs(i)<=5.5&&t===-8.5;return e||n}function yf({x:i,z:t}){return i>=5&&i<15&&t>=7&&t<12}function u0(i,t,e){const n=Math.abs(t.x),s=Math.abs(t.z),{avenue:r,cross:a}=Nc[i];return eo(e,t.x,t.z)?"paving":i==="europe"&&t.z===-.5?"rail":n<r||s<a||t.z===-5.5&&n>4||t.z>=3&&t.z<5&&n>7?"road":i==="croatia"&&t.z>3&&t.x<-11&&t.x>-14||i==="canada"&&yf(t)?"paving":n>9&&s>3?"garden":"paving"}function d0(i,t,e,n){const s=i%Ft-Ft/2+.5,r=Math.floor(i/Ft)-ke/2+.5,a={x:s,z:r,ground:"paving",solid:!1,dirt:0,wet:0,claimed:!1};if(Xn(a,t)<0)return a.solid=!0,a;if(nh(a))return a.ground=a0(a,t),t==="europe"&&ih(a)==="water"&&(a.solid=!0),t==="canada"&&(r===12.5||r===18.5)&&s>9&&s<13&&(a.solid=!0),t==="europe"&&r===-2.5&&Math.abs(s-16.8)<1.35&&(a.solid=!0),a;const o=t==="canada"&&h0(a);return a.solid=o||e.some(c=>eo(c,s,r))||eo(n[0],s,r)||eo(n[1],s,r),o?a.ground="garden":a.solid||(a.ground=u0(t,a,n[2])),a}function Wh(i){const t=c0[i]();t.push({...Ge(-6,6.5,4,1,0),inhabited:!0});const[e,n,s]=l0[i],r=[ko(-6.5,-3.5,e,150,0),ko(6.5,-3.5,n,150,1),ko(.5,1.5,s,170,2,i==="europe"?5:3)],a=Array.from({length:Tr},(l,h)=>d0(h,i,t,r)),o=[{x:-14.5,z:-.5},{x:14.5,z:-.5},{x:.5,z:-11.5},{x:.5,z:11.5}];i==="europe"&&o.push({x:-14.5,z:4.5},{x:14.5,z:-4.5});const c=Mn(i)-2.5;return o.push({x:-c,z:-.5},{x:c,z:-.5},{x:.5,z:-c},{x:.5,z:c}),{district:i,tiles:a,buildings:t,objectives:r,taps:[{x:-4.5,z:3.5,active:!0},{x:5.5,z:4.5,active:i!=="canada"}],helper:{x:-2.5,z:5.5},start:{x:.5,z:5.5},gates:o}}function f0(i){for(const t of i.tiles)t.solid||!yf(t)||(t.ground="construction",t.claimed=!0)}function eo(i,t,e){return Math.abs(t-i.x)<i.w/2&&Math.abs(e-i.z)<i.d/2}function Dr(i,t){const e=Math.abs(t.x-i.x),n=Math.abs(t.z-i.z);return e<=i.w/2+.5&&n<=i.d/2+.5&&(e<=i.w/2||n<=i.d/2)}class Os{distance=new Int16Array(Tr);target=new Int8Array(Tr);queue=new Int16Array(Tr);count=0;clear(){this.distance.fill(-1),this.target.fill(-1),this.count=0}seed(t,e=0){this.distance[t]>=0||(this.distance[t]=0,this.target[t]=e,this.queue[this.count++]=t)}fill(t,e=se){const n=this.distance;for(let s=0;s<this.count;s++){const r=this.queue[s],a=r%Ft;for(let o=0;o<4;o++){if(o===0&&a===0||o===1&&a===Ft-1)continue;const c=r+Xh[o];c<0||c>=Tr||n[c]>=0||c===e||t(c)||(n[c]=n[r]+1,this.target[c]=this.target[r],this.queue[this.count++]=c)}}}next(t){if(this.distance[t]<=0)return t;const e=t%Ft;for(let n=0;n<4;n++){if(n===0&&e===0||n===1&&e===Ft-1)continue;const s=t+Xh[n];if(this.distance[s]===this.distance[t]-1)return s}return t}}const Xh=[-1,1,-Ft,Ft],ts=5,fa=1.65,qh=Array.from({length:ts},(i,t)=>{const e=t/ts*Math.PI*2-Math.PI/2;return{x:1.4*Math.cos(e),z:1.4*Math.sin(e)}}),p0=[[0,1],[1,0],[0,-1],[-1,0]],pa=(i,t)=>(i.x-t.x)**2+(i.z-t.z)**2;function Yh(i,t,e,n){const s=Nt(e.x,e.z);if(s===se||i.blocked(s))return;const r=new Set([s]),a=[s],o=new Set;for(let l=0;l<a.length;l++){const h=i.map.tiles[a[l]];i.navigation.distance[a[l]]>=0&&pa(h,i.player)>=.85**2&&!t.some(u=>u.hp>0&&pa(h,u)<(me.courier.radius+me[u.kind].radius+.1)**2)&&o.add(h);for(const[u,d]of p0){const f=Nt(h.x+u,h.z+d);f===se||r.has(f)||(r.add(f),pa(i.map.tiles[f],e)<=4.5**2&&!i.blocked(f)&&a.push(f))}}if(o.size<ts)return;const c=[];if(n)for(let l=0;l<n.length;l++){const h=i.map.tiles[Nt(n[l].x,n[l].z)];o.delete(h)&&(c[l]={x:h.x,z:h.z})}for(let l=0;l<ts;l++){if(c[l])continue;const h=n?.[l]??{x:e.x+qh[l].x,z:e.z+qh[l].z};let u,d=1/0;for(const f of o){const g=pa(f,h);g<d&&(u=f,d=g)}if(!u)return;o.delete(u),c[l]={x:u.x,z:u.z}}return c}const Is=["south","east","west"],m0=Is.length,Zh=4,$h=9,ir=.54,jh=2.6,g0=3,Fc=i=>Math.min(1,Math.max(0,i)),ma=i=>{const t=Fc(i);return t*t*(3-2*t)};function Kh(i,t){const e=t==="south",n=t==="west"?-1:1;return{quay:t,apron:e?{x:.5,z:i-2.5}:{x:n*(i-2.5),z:-.5},lip:e?{x:.5,z:i-.6}:{x:n*(i-.6),z:-.5},outward:e?{x:0,z:1}:{x:n,z:0},yaw:e?Math.PI:-n*Math.PI/2}}class x0{vessels=[];shipments=[];schedule(t,e,n){e.length&&this.shipments.push({berth:t,cargo:e.slice(),delay:n,craft:null,phaseTime:0,gap:0,waited:0,stalled:!1})}redirect(t,e){const n=this.shipments.find(s=>s.berth.quay===t.quay&&s.craft&&s.craft.phase!=="depart");n?n.cargo.push(...e):this.schedule(t,e,0)}get pendingCargo(){return this.shipments.some(t=>t.craft?.phase!=="depart")}callNext(){let t=1/0;for(const e of this.shipments)if(e.craft?.phase!=="depart"){if(e.craft||e.delay<=0)return;t=Math.min(t,e.delay)}if(t<1/0)for(const e of this.shipments)e.craft||(e.delay-=t)}clear(){this.shipments.length=this.vessels.length=0}step(t,e,n){const s=e?3.6:$h,r=e?.18:.32;for(let a=0;a<this.shipments.length;a++){const o=this.shipments[a];let c=o.craft;if(!c){if(o.delay-=t,o.delay>1e-8||this.vessels.some(u=>u.quay===o.berth.quay))continue;const{berth:l,cargo:h}=o;o.craft=c={quay:l.quay,berth:l,phase:"approach",x:l.lip.x,z:l.lip.z,ramp:0,wake:.34,cargo:h,unloaded:0,crossing:0},this.position(c,s),this.vessels.push(c),n.inbound(c)}switch(o.phaseTime+=t,c.phase){case"approach":{const l=Fc(o.phaseTime/(e?.93:2.35)),h=l*(2-l);this.position(c,(1-h)*s),c.wake=(1-l)*.92,l>=1&&(c.phase="ramp",o.phaseTime=0);break}case"ramp":c.ramp=ma(o.phaseTime/ir),o.phaseTime>=ir&&(c.phase="unload",o.phaseTime=0,o.gap=r,n.ramp(c));break;case"unload":{if(o.gap-=t,o.waited+=t,c.crossing=o.stalled?.88:ma(1-o.gap/r),o.gap>0)break;o.gap=r;const l=c.unloaded,h=Math.min(o.cargo.length,c.unloaded+g0);for(;c.unloaded<h&&n.unload(o.cargo[c.unloaded],o.berth,c.unloaded);)c.unloaded++,o.waited=0;o.stalled=l===c.unloaded,c.crossing=o.stalled?.88:0,o.stalled&&o.waited>=(e?1:2.5)&&(o.waited=0,n.divert(o.cargo.slice(c.unloaded),o.berth)&&(o.cargo.length=c.unloaded)),c.unloaded===o.cargo.length&&(c.phase="depart",o.phaseTime=0);break}case"depart":{const l=o.phaseTime;c.ramp=1-ma(l/ir);const h=Fc((l-ir)/(jh-ir));this.position(c,ma(h)*$h),c.wake=h*.72,l>=jh&&(this.vessels.splice(this.vessels.indexOf(c),1),this.shipments.splice(a--,1));break}}}}position(t,e){const{lip:n,outward:s}=t.berth;t.x=n.x+s.x*(Zh+e),t.z=n.z+s.z*(Zh+e)}}const ui=5,Bs=3,uo=43.2*Math.PI/180,sh=1,bf=Math.tan(uo);function v0(i,t){return i>=0&&Math.abs(t)<=sh+i*bf}function Jh(i){return 22*(1-i/ui)*Math.max(0,Math.min(1,Bs-i))}const Io=uo+Math.asin(sh*Math.cos(uo)/ui),no=Array.from({length:41},(i,t)=>{const e=Math.abs(t-20),n=e<=12?Io*e/12:Io+(Math.PI/2-Io)*(e-12)/8,s=Math.cos(n),r=Math.sin(n);return{forward:s,lateral:Math.sign(t-20)*r,reach:e<=12?ui:sh/(r-s*bf)}}),_0=.62,cn=.69,fo=36,po=7,Sf=.23,M0=[-.31,0,.31],y0=[-.52,-.26,0,.26,.52],b0=Array.from({length:po},(i,t)=>t*Math.PI*2/po),Ar={offsets:[0],reach:7.7,travel:8,windup:.65,damage:6,speed:22,recharge:2.4,turnRate:1.04},rh={offsets:M0,reach:7.5,travel:9,windup:.43,damage:11,speed:10.8,recharge:1.28,turnRate:.87},S0={...rh,offsets:[0]},w0={...rh,offsets:y0,damage:12,recharge:.7},E0={offsets:b0,reach:7,travel:8.5,windup:.525,damage:13,speed:8.9,recharge:.7,turnRate:.73};function sr(i,t){return i==="sludge"?Ar:t>=2&&i==="dozer"?t<6?rh:w0:t>=6&&i==="developer"?S0:t>=7&&i==="replicator"?E0:void 0}const Cr=.45,Qh=Cr+.32,T0=Math.cos(uo);function Wi(i,t,e,n,s,r){if(i(Nt(t,e)))return 0;const a=Math.ceil(r*7);for(let o=1;o<=a;o++){const c=r*o/a;if(i(Nt(t+n*c,e+s*c)))return r*(o-1)/a}return r}function ah(i){return Math.min(.52,.07+Math.max(0,i-cn)*.064)}function A0(i,t,e,n){if(!e.length||t<=cn)return;const s=Math.ceil((t-cn)*12);for(let r=0;r<=s;r++){const a=cn+(t-cn)*r/s,o=i.x+i.dx*a,c=i.z+i.dz*a;for(const l of e){const h=l.at.x-l.from.x,u=l.at.z-l.from.z,d=h*h+u*u;if(d<.01||h*i.dx+u*i.dz>.2*Math.sqrt(d))continue;const f=((o-l.from.x)*h+(c-l.from.z)*u)/d;if(f<0||f>1)continue;const g=l.from.x+h*f,x=l.from.z+u*f;if(!(Math.hypot(g-o,x-c)>ah(a)+l.width*.5)&&Wi(n,o,c,g-o,x-c,1)===1)return a}}}class C0{bolts=[];flameJet;flameSource;flameOwner;flameHit=!1;firingFlame(t){return this.flameOwner===t}clearFlame(){this.flameJet=void 0,this.flameSource=void 0,this.flameOwner=void 0}advanceFlame(t,e,n,s,r){const a=this.flameJet,o=this.flameSource;if(!a||!o)return;if((o.hp??1)<=0||a.age+t>=_0-1e-8){this.clearFlame();return}a.age+=t,a.x=o.x,a.z=o.z;const c=Math.min(Ar.travel,Math.max(a.length,cn)+t*Ar.speed),l=Wi(n,a.x,a.z,a.dx,a.dz,c);if(a.clash=A0(a,l,r,n),a.length=a.clash===void 0?l:Math.max(cn,a.clash-.14),this.flameHit||a.length<=cn)return;const h=e.x-a.x,u=e.z-a.z,d=h*a.dx+u*a.dz,f=h*a.dz-u*a.dx,g=Math.abs(f);d>=cn&&d<=a.length&&g<=ah(d)+.1&&!n(Nt(e.x,e.z))&&Wi(n,a.x+a.dx*d,a.z+a.dz*d,a.dz*Math.sign(f),-a.dx*Math.sign(f),g)===g&&(this.flameHit=!0,s(Ar.damage))}pool=[];owner=null;recharge=0;guardTime=0;guardBudget=0;guardX=0;guardZ=0;ready(t){return this.owner===null&&this.recharge<=0&&this.bolts.length+t<=fo}arm(t,e,n,s,r){if(!this.ready(s.offsets.length))return;const a={from:{x:e.x,z:e.z},heading:Math.atan2(n.z-e.z,n.x-e.x),duration:s.windup,rays:s.offsets.map(()=>({dx:0,dz:0,length:0}))};return this.track(a,e,n,s,0,0,r),this.owner=t,a}track(t,e,n,s,r,a,o){const c=Math.min(a,r-Sf),l=n.x-e.x,h=n.z-e.z;if(c>0&&l*l+h*h>.01){let u=Math.atan2(h,l)-t.heading;const d=2*Math.PI;u>Math.PI?u-=d:u<-Math.PI&&(u+=d);const f=s.turnRate*c;t.heading+=Math.max(-f,Math.min(f,u)),t.heading>Math.PI?t.heading-=d:t.heading<-Math.PI&&(t.heading+=d)}t.from.x=e.x,t.from.z=e.z;for(const[u,d]of t.rays.entries()){const f=t.heading+s.offsets[u];d.dx=Math.cos(f),d.dz=Math.sin(f),d.length=Wi(o,e.x,e.z,d.dx,d.dz,s.travel)}}fire(t,e,n,s=e.from){if(t===this.owner){if(this.owner=null,this.recharge=n.recharge,n===Ar){const r=e.rays[0];r.length>cn&&(this.flameJet={x:s.x,z:s.z,dx:r.dx,dz:r.dz,length:0,age:0},this.flameSource=s,this.flameOwner=t,this.flameHit=!1);return}for(const r of e.rays){if(r.length<.18||this.bolts.length>=fo)continue;const a=this.pool.pop()??{x:0,z:0,dx:0,dz:0,speed:0,damage:0,remaining:0,pass:"new"};a.pass="new",a.x=e.from.x,a.z=e.from.z,a.dx=r.dx,a.dz=r.dz,a.remaining=r.length,a.speed=n.speed,a.damage=n.damage,this.bolts.push(a)}}}cancel(t){this.flameOwner===t&&this.clearFlame(),t===this.owner&&(this.owner=null,this.recharge=.45)}startCounterjet(t,e){this.guardTime=.2,this.guardBudget=3,this.guardX=t,this.guardZ=e}sweepCounterjet(t,e,n,s){if(!(this.guardTime<=1e-8))for(this.guardTime-=t;this.guardBudget>0;){let r=-1,a=ui;for(let c=0;c<this.bolts.length;c++){const l=this.bolts[c],h=l.x-e.x,u=l.z-e.z;if(h*l.dx+u*l.dz>=0)continue;const d=Math.hypot(h,u);d>a||h*this.guardX+u*this.guardZ<d*T0||Wi(n,e.x,e.z,h/d,u/d,d)<d||(a=d,r=c)}if(r<0)return;const[o]=this.bolts.splice(r,1);s.push({kind:"splash",at:{x:o.x,z:o.z},strength:1.1}),this.pool.push(o),this.guardBudget--}}clear(){this.guardTime=0,this.clearFlame(),this.pool.push(...this.bolts),this.bolts.length=0,this.owner=null,this.recharge=0}step(t,e,n,s,r,a=[]){this.advanceFlame(t,e,n,s,a),this.recharge=Math.max(0,this.recharge-t);for(let o=this.bolts.length-1;o>=0;o--){const c=this.bolts[o],l=Math.min(c.remaining,c.speed*t),h=Wi(n,c.x,c.z,c.dx,c.dz,l),u=e.x-c.x,d=e.z-c.z,f=u*c.dx+d*c.dz,g=Math.max(0,Math.min(h,f)),x=c.x+g*c.dx,m=c.z+g*c.dz,p=e.x-x,M=e.z-m,v=p*p+M*M,_=v<=Cr*Cr&&!n(Nt(x+p*.5,m+M*.5));_?s(c.damage):c.pass!=="past"&&h>0&&(f>h?c.pass="approaching":(r&&(f>=0||c.pass==="approaching")&&v>Cr*Cr&&v<=Qh*Qh&&Wi(n,x,m,p,M,1)===1&&r(),c.pass="past")),c.x+=c.dx*h,c.z+=c.dz*h,c.remaining-=h,(_||h<l||c.remaining<=1e-8)&&(this.pool.push(c),this.bolts[o]=this.bolts[this.bolts.length-1],this.bolts.pop())}}}const R0=[0,.36,.42,.48,.48],wf=.5,oh=[{wave:1,level:4},{wave:4,level:6},{wave:6,level:8},{wave:7,level:10}];function Ef(i){return R0[i]??0}const Tf=.7,tu=Tf+1,P0=.5;function Oc(i=0){return Math.max(0,i-Tf)}const rr=Math.ceil(Ft/2),Do=Math.ceil(ke/2);class L0{head=new Int16Array(rr*Do);next=new Int16Array(He);separate(t){this.head.fill(-1);for(let e=0;e<t.length;e++){const n=t[e];if(n.packed=!1,n.hp<=0)continue;const s=Math.floor((n.x+Ft/2)*.5),r=Math.floor((n.z+ke/2)*.5);if(s<0||s>=rr||r<0||r>=Do)continue;for(let o=Math.max(0,r-1);o<=Math.min(Do-1,r+1);o++)for(let c=Math.max(0,s-1);c<=Math.min(rr-1,s+1);c++)for(let l=this.head[o*rr+c];l>=0;l=this.next[l]){const h=t[l];if(n.kind==="drone"!=(h.kind==="drone"))continue;const u=Math.min(1.05,(me[n.kind].radius+me[h.kind].radius)*.83);let d=n.x-h.x,f=n.z-h.z;const g=d*d+f*f;if(g<4&&(n.packed=h.packed=!0),g>=u*u)continue;const x=Math.sqrt(g);x<.001?(d=(n.id^h.id)&1?1:-1,f=0):(d/=x,f/=x);const m=Math.min(.52,(u-x)*1.6),p=m/Math.max(1,me[n.kind].mass),M=m/Math.max(1,me[h.kind].mass);n.vx+=d*p,n.vz+=f*p,h.vx-=d*M,h.vz-=f*M}const a=r*rr+s;this.next[e]=this.head[a],this.head[a]=e}}}const eu=[2,2,2,1,0,2,1,0,1,2],k0=3;function I0(i,t){return Math.round((9+(i-1)*2.4)*(t?.62:1))}const Ur=["narrow","triple","wide","rotary","hammer"],Bc={standard:{label:"Standard",reach:1,consumption:1,push:1},bank:{label:"Bank Shot",reach:.85,consumption:1.15,push:1},saver:{label:"Flow Saver",reach:1,consumption:.8,push:.7}},ai={narrow:{label:"Needle",description:"Long, precise jet. Pick off the lead clanker.",reach:1.24,damage:1.1,push:1.05,consumption:.88,width:.2,flare:.025,angles:[0]},triple:{label:"Trident",description:"Three angled jets cover one street and both flanks.",reach:1,damage:.88,push:.89,consumption:1.02,width:.22,flare:.035,angles:[0,-.31,.31]},wide:{label:"Street Fan",description:"A short, broad sheet for clearing a whole crowd.",reach:.78,damage:.64,push:.82,consumption:1.06,width:.26,flare:.074,angles:[0,-.24,.24,-.48,.48]},rotary:{label:"Twin Rotor",description:"Two jets sweep from side to side without turning the hose.",reach:1.06,damage:.76,push:1.02,consumption:.97,width:.24,flare:.052,angles:[-.16,.16]},hammer:{label:"Water Hammer",description:"Heavy pressure slugs knock the lead clanker back.",reach:.94,damage:1.8,push:6.4,consumption:2.45,width:.39,flare:.068,angles:[0]}};function D0(i,t){return i!=="hammer"||t%.48<.18}function U0(i,t){return i==="rotary"?Math.sin(t*7.5)*.48:0}class z0{heading=0;front=0;turning=0;live=!1;reset(){this.live=!1,this.front=this.turning=0}advance(t,e,n,s){const r=Math.hypot(e,n)<.03?-Math.PI/2:Math.atan2(n,e);this.live||(this.heading=r,this.live=!0);const a=Math.atan2(Math.sin(r-this.heading),Math.cos(r-this.heading)),o=15,c=Math.exp(-o*t),l=this.turning-o*a;this.heading+=a+(-a+l*t)*c,this.turning=(this.turning-o*l*t)*c,this.front=Math.min(s,this.front+44*t)}}const nu=19,N0=6.5,Hs=13,iu=12,F0=33,su=Hs*.78,O0=12,Rr=.25,B0=48,H0=24,V0=108;function G0(i,t,e,n,s,r=!0){let a=V0*n;if(s!=="walk"){const h=Math.hypot(t,e),u=Math.hypot(i.x,i.z),d=u*h>1e-8?(i.x*t+i.z*e)/(u*h):1,f=s==="thrust"?iu:h>0?H0:O0;if(a=(f+Math.max(0,-d)*(B0-f))*n,r&&s==="thrust"&&u<su){const x=1+Math.max(0,Math.min(1,(d-.9)/.08))*(F0/iu-1),m=Math.min(su-u,a*x);a+=m*(1-1/x)}}const o=t-i.x,c=e-i.z,l=Math.hypot(o,c);l<=a?(i.x=t,i.z=e):(i.x+=o/l*a,i.z+=c/l*a)}const Hc=4,W0=i=>i>=3?1/0:1+i;class X0{window=0;used=0;braking=!1;reset(){this.window=0,this.used=0,this.braking=!1}remaining(t,e){return Math.max(0,W0(t)-(e?this.used:0))}steer(t,e,n,s,r=0){if(t.gliding||this.reset(),!t.gliding)return!1;const a=t.glideVelocity,o=Math.hypot(a.x,a.z),c=n>=.5&&a.x*e.x+a.z*e.z<-.5*o*n;if(e.glide)return this.braking=c,this.window=0,!1;if(t.thrusting&&!this.braking&&(this.window=.15),this.window<=1e-8||(this.window=Math.max(0,this.window-s),!c)||(this.window=0,o<8||t.water<Hc||!this.remaining(r,!0)))return!1;const l=o*.8/n;return a.x=e.x*l,a.z=e.z*l,this.used++,!0}}const ru=[0,-2,2,-1,1],q0=8,Y0=3,Z0=4.3,$0=9.5,j0={drone:7,permit:8,fund:8.75,market:9.25},K0=12.5,J0=1.5,Q0=23,au=2.35,tm=.55,ou=1.45*kr,cu=2.45,lu=[1/0,9,7,5],em=Array.from({length:25},(i,t)=>({x:t%5-2,z:Math.floor(t/5)-2})).filter(({x:i,z:t})=>i*i+t*t>0&&i*i+t*t<=5),hu=[[-1,0,1],[0,-1,1],[1,0,-1]],Af=[-1,1,-Ft,Ft],nm=[...Af,-Ft-1,-Ft+1,Ft-1,Ft+1],zr=19,im=.7,Vc=8,Cf=5,An=2.7,uu=An*2/3,sm=5,rm=.65,am=.3,om=10,cm=[{radius:2.4,damage:12},{radius:3.2,damage:22},{radius:4,damage:36}],lm=[{radius:3,damage:18},{radius:4,damage:34},{radius:5,damage:52}],hm=[{radius:3.75,damage:30},{radius:6,damage:52},{radius:7.5,damage:78}],um=.25,du=1;function ga(i){return i.hp>0&&i.hp<=i.capacity*tm}const dm=[{kind:"clerk",from:1,weight:5},{kind:"sludge",from:1,weight:4},{kind:"dozer",from:2,weight:3},{kind:"inspector",from:4,weight:3},{kind:"drone",from:5,weight:2},{kind:"developer",from:6,weight:2},{kind:"replicator",from:7,weight:1}];class fm{constructor(t){this.game=t}game;enemies=[];airdrops=[];landings=new x0;threats=new C0;airdropClock=1/0;dropSerial=0;glideContacts=[];crowd=new L0;crowdClock=0;nextId=0;sprinklerClock=0;sprinklerSoaked=new Map;exposedUtilities=[];injectionClock=0;priorityClock=0;replicas=0;courierAnnounced=!1;pursuit=new Os;condemnation=new Os;utilities=new Os;hoseClock=0;pump=0;rotorTime=0;nozzleMotion=new z0;echoFronts=[];echoHits=new Set;washedUnits=new Set;washedProps=new Set;boltHit=t=>this.hitPlayer(this.game.player,0,t);grazeCredit=0;nearMiss=()=>{const{player:t,notice:e}=this.game;if(!t.gliding||t.hp<=0||!t.pulseCooldown||this.grazeCredit>=du)return;const n=Math.min(um,t.pulseCooldown,du-this.grazeCredit);this.grazeCredit+=n,t.pulseCooldown-=n,(!e||e.subtitle||e.speaker==="Near miss")&&this.game.say("Near miss",t.pulseCooldown?"Pulse −0.25s":"Pulse recharged",1.15)};begin(t,e){this.clear();const{short:n,wave:s,pressure:r}=this.game;s>=2&&(this.airdropClock=n?3.5:7);const a=28+(s-1)*2,o=Math.max(a,12*1.31**(s-1)),c=(1+r*.045)*(n?.27:1);let l=this.game.call?I0(s,n):Math.ceil(o*c);const h=[];let u=0;for(;l>0;){const m=dm.filter(v=>v.from<=s&&me[v.kind].cost<=l);let p=this.game.random()*m.reduce((v,_)=>v+_.weight,0);const M=m.find(v=>(p-=v.weight)<0)??m[0];h.push(M.kind),u++,u%4===2&&h.push(u%8===2?"courier":"clerk"),l-=me[M.kind].cost}if(!this.game.call&&s>=7){const m=n?10+(s-7):33+2*(s-7);h.length>m&&(h.length=m)}const d=[];for(let m=0;m<h.length;m++)e&&m===(n?0:Math.floor(h.length*.4))&&d.push({kind:e,escort:!1}),d.push({kind:h[m],escort:!1},{kind:m%3===0?"courier":"clerk",escort:!0},{kind:"sludge",escort:!0},{kind:m%2?"courier":"clerk",escort:!0});const f=Math.min(Math.ceil(h.length/2),Math.max(Is.length,Math.floor(t/8))),g=t<=11?.65:t*.7/f,x=Mn(this.game.map.district);for(let m=0;m<f;m++){const p=Is[(m+(s%2===1?0:1))%Is.length],M=Math.ceil(d.length/(f-m));this.landings.schedule(Kh(x,p),d.splice(0,M),m*g)}}cancelAirdrops(){this.airdrops.length=0,this.airdropClock=1/0}clear(){this.cancelAirdrops(),this.landings.clear(),this.threats.clear(),this.clearEchoes(),this.grazeCredit=0,this.enemies.length=0,this.crowdClock=0,this.game.player.burstCharge=0,this.hoseClock=0,this.pump=this.rotorTime=0,this.nozzleMotion.reset(),this.game.player.streamLanes.length=0,this.sprinklerClock=0,this.exposedUtilities.length=0,this.injectionClock=0,this.priorityClock=0,this.replicas=0,this.pursuit.clear(),this.condemnation.clear(),this.utilities.clear()}step(t,e){this.game.refreshRoutes(),this.serviceAirdrops(t),this.landings.step(t,this.game.short,this.landingEvents);const n=this.game.player;this.echoFronts.length&&t>0&&this.advanceEchoes(t);const s=n.water>0;this.tools(t,e),this.threats.sweepCounterjet(t,n,this.game.blocked,this.game.events),this.threats.step(t,n,this.game.blocked,this.boltHit,this.nearMiss,s?n.streamLanes:[]),this.sprinklerClock+=t,this.sprinklerClock>=.2&&(this.serviceDefenses(this.sprinklerClock),this.sprinklerClock=0),this.crowdClock-=t,this.crowdClock<=0&&(this.crowd.separate(this.enemies),this.crowdClock=.075),this.refreshPriorityRoutes(t);for(let r=this.enemies.length-1;r>=0;r--){const a=this.enemies[r];a.hp>0?this.moveUnit(a,t):this.wreckUnit(r)}}wreckUnit(t){const e=this.enemies[t];this.threats.cancel(e.id);const n=this.game.wreck(e,e.escort?1:me[e.kind].reward,(e.directHit??0)>0,e.ramFrom);this.game.scrap.shatter(e,n,e.ramFrom),e.replica&&this.replicas--,this.enemies.splice(t,1),!this.enemies.length&&!this.airdrops.length&&this.landings.callNext()}stepGear(t){let e=!1;if(this.game.survivors.tick(t,this.game.player,this.enemies,(n,s)=>{this.sideHit(n,s),n.hp<=0&&(e=!0)}),e)for(let n=this.enemies.length-1;n>=0;n--)this.enemies[n].hp<=0&&this.wreckUnit(n)}get cleared(){return!this.enemies.length&&!this.airdrops.length&&!this.landings.pendingCargo}get groundCap(){return He-(this.airdrops.length?ts:0)}serviceAirdrops(t){const e=this.game,n=this.airdrops[0];if(n){if(n.remaining=Math.max(0,n.remaining-t),n.remaining>1e-8)return;this.airdrops.length=0;const o=Yh(e,this.enemies,n,n.sites);if(o){for(const c of o)this.spawn("courier",c,!1,!0,!0);e.signal("airdrop",n,1),this.hitPlayer(n,1.35,7)}this.airdropClock=e.short?10:18;return}if(this.airdropClock-=t,this.airdropClock>0||(this.airdropClock=.6,this.enemies.length>He-ts)||e.phase==="combat"&&e.timer<=fa+t||!this.landings.pendingCargo&&this.enemies.filter(o=>o.hp>0&&!o.airdropped).length<ts)return;const{x:s,z:r}=e.player,a=Yh(e,this.enemies,{x:s,z:r});a&&(this.airdrops.push({id:++this.dropSerial,x:s,z:r,sites:a,remaining:fa,duration:fa}),e.signal("flyover",{x:s,z:r},fa))}landingEvents={inbound:t=>this.game.signal("foghorn",t.berth.lip),ramp:t=>this.game.signal("landing-ramp",t.berth.lip),unload:(t,e,n)=>this.unload(t,e,n),divert:(t,e)=>{if(this.enemies.length>=this.groundCap)return!1;for(const n of Is){if(n===e.quay)continue;const s=Kh(Mn(this.game.map.district),n);if(this.landingSpot(t[0],s,0))return this.landings.redirect(s,t),!0}return!1}};unload(t,e,n){if(this.enemies.length>=this.groundCap)return!1;const s=this.landingSpot(t,e,n);return s?(this.spawn(t.kind,s,!1,t.escort,!1,!0),!0):!1}landingSpot(t,{apron:e,outward:n},s){for(const r of hu[s%hu.length])for(let a=0;a<=3;a++){const o={x:e.x-n.x*a+n.z*r,z:e.z-n.z*a-n.x*r};if(this.game.blocked(Nt(o.x,o.z)))break;if(this.safeSpawn(t.kind,o,1.7))return o}}safeSpawn(t,e,n=Z0){const s=this.game,r=Nt(e.x,e.z);if(s.blocked(r)||Jt(e,s.player)<n||t!=="drone"&&s.navigation.distance[r]<0)return!1;const a=me[t].radius;for(const o of this.enemies){if(o.hp<=0)continue;const c=o.x-e.x,l=o.z-e.z,h=a+me[o.kind].radius+.1;if(c*c+l*l<h*h)return!1}return!0}spawn(t,e,n=!1,s=!1,r=!1,a=!1){const o=me[t].hp*(s?.56:1)*(1+this.game.pressure*.038);this.enemies.push({id:++this.nextId,airdropped:r,landed:a,kind:t,x:e.x,z:e.z,hp:o,capacity:o,livery:Math.floor(this.game.random()*65536),facing:0,wet:0,windup:0,vx:0,vz:0,travelX:0,travelZ:0,cooldown:.35,waypoint:se,windupDamage:0,spawnClock:5,offspring:0,replica:n,escort:s,pursuingPlayer:!1,target:null}),n&&this.replicas++;const c=Kp[t];c&&this.game.say("Neon",c,8),t==="courier"&&!this.courierAnnounced&&!this.game.notice&&(this.courierAnnounced=!0,this.game.say("Neon","Red pennant! Couriers follow you farther than the other machines. Sidestep the windup.",4,{subtitle:!0}))}practiceHose(t,e){this.tools(t,{...e,pulse:!1,burst:!1,releaseBurst:!1})}tools(t,e){const n=this.game,s=n.player,r=n.levels,a=e.releaseBurst&&s.burstCharge===1,o=e.burst&&!e.releaseBurst;s.burstCharge=o&&s.water>=zr?Math.min(1,s.burstCharge+t/im):0;const c=e.spray&&!o&&!a;s.spraying=c;const l=s.streamLanes;c||(this.nozzleMotion.reset(),l.length=0,this.hoseClock=0);const h=this.pump;if(c&&(this.rotorTime+=t),(c||this.pump>0)&&(this.pump=(this.pump+t)%.48),!c&&this.pump<h&&(this.pump=0),!c&&!e.pulse&&!a)return;const u=s.aim.x-s.x,d=s.aim.z-s.z,f=Math.hypot(u,d),g=f<.03?0:u/f,x=f<.03?-1:d/f,m=7.6+r.reach*1.5,p=1+r.force*.19;if(e.pulse&&this.spendPulse()){n.signal("pulse",s),n.survivors.catchBasin(s,An);const O=p*1.2;n.scenery.impact(s,An,24*O);for(const Q of this.enemies){const ot=Jt(s,Q);if(Q.hp<=0||ot>=An)continue;const _t=1-(ot/An)**2,Dt=Math.min(1,(An-ot)/(An-uu)),Ut=n.survivors.basin&&Q.wet>0?1.5:1;this.soak(Q,19*O*_t,7.3*O*Dt**3*Ut,!0),Q.hp<=0&&n.survivors.rank.echo&&ot<=uu&&this.emitEcho(Q,n.survivors.rank.echo,1)}for(let Q=-3;Q<=3;Q++)for(let ot=-3;ot<=3;ot++)ot*ot+Q*Q<=An**2&&n.clean(Nt(s.x+ot,s.z+Q),.38)}if(a&&s.water>=zr&&(this.spend(zr),this.counterjet(g,x,p)),!c)return;const M=s.water===0,v=M?.24:1,_=ai[s.nozzle],w=s.mutator==="bank"&&s.nozzle==="narrow",T=Bc[s.mutator==="bank"&&!w?"standard":s.mutator],A=this.nozzleMotion;if(A.advance(t,u,d,m*_.reach*T.reach*(M?.57:1)),!D0(s.nozzle,h)){l.length=0,s.spraying=!1,this.hoseClock=0;return}M||this.spend(t*(n.call?5:9)*(1-.12*r.recycle)*(n.wave>=3?1.15:1)*_.consumption*T.consumption);const k=A.heading+U0(s.nozzle,this.rotorTime),S=_.width*(1+.2*r.width),b=_.flare*(1+.25*r.width);this.washedUnits.clear(),this.washedProps.clear(),this.hoseClock-=t;const P=this.hoseClock<=0;P&&(this.hoseClock=.075);const U=33*t*v*p*_.damage,B=11*t*v*p*_.push*T.push,Y=w?{}:void 0;let H=_.angles.length,q=A.front;for(let O=0;O<H;O++){const Q=O>=_.angles.length,ot=k+(Q?0:_.angles[O]),_t=Math.cos(ot)*(Y?.axis==="x"?-1:1),Dt=Math.sin(ot)*(Y?.axis==="z"?-1:1),Ut=l[O]??(l[O]={from:{x:0,z:0},at:{x:0,z:0},width:0});Ut.reflected=Q,Q?(Ut.from.x=l[0].at.x-Math.cos(k)*1e-4,Ut.from.z=l[0].at.z-Math.sin(k)*1e-4):(Ut.from.x=s.x,Ut.from.z=s.z);const re=Q?l[0].width:S,Gt=this.sweep(_t,Dt,q,re,b,U,B,t*1.45*v,Ut.from,Q?void 0:Y);Ut.at.x=Ut.from.x+_t*Gt,Ut.at.z=Ut.from.z+Dt*Gt,Ut.width=re+Gt*b,(O===0||Q)&&Object.assign(s.streamEnd,Ut.at),P&&n.events.push({kind:"spray",at:{...Ut.at},from:{...Ut.from},nozzle:s.nozzle,lane:O,strength:v/_.angles.length}),!Q&&Y?.axis&&q-Gt>.001&&(q-=Gt,H++)}l.length=H;const Z=w&&H===2?l[1].from:s;for(const O of this.washedUnits){this.soak(O,U,B,!0,Z);const Q=n.survivors.rank.rust;Q&&O.hp>0&&(O.corrosion=Math.min(tu,(O.corrosion??0)+t),O.rustHold=P0+t,Q===oh.length&&O.corrosion+1e-8>=tu&&!O.rustStunned&&(O.rustStunned=!0,this.stunUnit(O,wf)))}}counterjet(t,e,n){const{game:s}=this,r=s.player;this.threats.startCounterjet(t,e);const a=45*n,o=this.trace(t,e,ui),c=no.map(({forward:h,lateral:u,reach:d})=>{const f=t*h-e*u,g=e*h+t*u,x=this.trace(f,g,d);return{x:r.x+f*x,z:r.z+g*x}});s.events.push({kind:"counterjet",from:{x:r.x,z:r.z},at:{x:r.x+t*o,z:r.z+e*o},fan:c});for(const h of this.enemies){const u=h.x-r.x,d=h.z-r.z;if(h.hp<=0||!v0(u*t+d*e,d*t-u*e))continue;const f=Math.hypot(u,d);if(f>=ui||f>0&&this.trace(u/f,d/f,f)<f-1e-5)continue;const g=a*(1-(f/ui)**3);f<Bs?this.soak(h,Jh(f)*n,g,!0):this.shove(h,g,r)}const l=Math.min(o,Bs);this.washedProps.clear(),this.trace(t,e,l,.88,Jh(l)*n),s.scrap.jet(r,t,e,o,.92,a,.26),s.signal("burst",{x:r.x+t*l,z:r.z+e*l},l)}spendPulse(){const t=this.game.player;return t.pulseCooldown>0||t.water<Vc?!1:(this.spend(Vc),t.pulseCooldown=Cf,this.grazeCredit=0,!0)}spend(t){const e=this.game.player,n=Math.min(t,e.water);e.water-=n,this.game.liters+=n}sweep(t,e,n,s,r,a,o,c,l,h){const u=this.game;let d=n,f;for(const x of this.enemies){const m=x.x-l.x,p=x.z-l.z,M=m*t+p*e;if(x.hp<=0||M<0)continue;const v=me[x.kind].radius;if(M>d+v)continue;const _=Math.abs(m*e-p*t),w=Math.max(0,_-(s+M*r));if(w>v*.45)continue;const T=Math.max(0,M-Math.sqrt(v*v-w*w));if(T>d)continue;const A=Math.hypot(m,p);A>0&&this.trace(m/A,p/A,A,0,0,l)<A-1e-5||(f=x,d=T)}const g=this.trace(t,e,d,c,a,l,h);return f&&g===d&&(this.washedUnits.add(f),h&&(h.axis=void 0)),u.scrap.jet(l,t,e,g,s,o,r),g}trace(t,e,n,s=0,r=0,a=this.game.player,o){const{game:c}=this;let l;const h=a.x+Ft/2,u=a.z+ke/2;let d=Math.floor(h),f=Math.floor(u);const g=Math.sign(t),x=Math.sign(e),m=Math.abs(t)>1e-8?1/Math.abs(t):1/0,p=Math.abs(e)>1e-8?1/Math.abs(e):1/0;let M=Number.isFinite(m)?(g>0?d+1-h:h-d)*m:1/0,v=Number.isFinite(p)?(x>0?f+1-u:u-f)*p:1/0,_=0;for(;_<=n;){const w=d<0||f<0||d>=Ft||f>=ke?se:f*Ft+d;if(c.blocked(w)){if(o&&l&&w!==se){const T=c.map.tiles[w],A=c.map.district;(c.obstacle(w)?.kind==="barrier"||T.solid&&Xn(T,A)>=0&&!(A==="europe"&&ih(T)==="water"))&&(o.axis=l)}return r&&!this.washedProps.has(w)&&(this.washedProps.add(w),c.scenery.strike(w,r)),_}s&&c.clean(w,s),M<v?(l="x",_=M,d+=g,M+=m):(l="z",_=v,f+=x,v+=p)}return n}echoPath(t,e,n){return!n||this.trace((e.x-t.x)/n,(e.z-t.z)/n,n,0,0,t)===n}hullDamage(t,e){return t.kind==="market"&&!t.open?e*.45:e}clearEchoes(){this.echoFronts.length=0,this.echoHits.clear()}emitEcho({x:t,z:e,kind:n},s,r,a){const{mass:o}=me[n],c=(o>=7?hm:o>=3?lm:cm)[s-1];this.echoFronts.push({x:t,z:e,rank:s,hop:r,radius:0,reach:c.radius,damage:a??c.damage,lastId:this.nextId}),this.game.events.push({kind:"echo",at:{x:t,z:e},strength:c.radius,echoHop:r})}advanceEchoes(t){const e=this.echoFronts,n=e.length;for(const r of e)r.radius=Math.min(r.reach,r.radius+t*om);for(const r of this.enemies){if(r.hp<=0||this.echoHits.has(r.id))continue;let a;for(let c=0;c<n;c++){const l=e[c];if(r.id>l.lastId||l.blocked?.has(r.id)||a&&a.damage>=l.damage)continue;const h=Jt(l,r);h>l.radius||(this.echoPath(l,r,h)?a=l:(l.blocked??=new Set).add(r.id))}if(!a)continue;this.echoHits.add(r.id);const o=this.hullDamage(r,a.damage);r.hp-=o,r.hp<=0?(r.stun=0,a.hop<sm&&this.emitEcho(r,a.rank,a.hop+1,o*rm)):a.hop<=3&&this.stunUnit(r,am)}let s=0;for(const r of e)r.radius<r.reach&&(e[s++]=r);e.length=s,s||this.echoHits.clear()}sideHit(t,e){this.soak(t,e,0)}soak(t,e,n,s=!1,r=this.game.player){if(t.hp<=0)return;s&&(t.directHit=.95);const a=this.hullDamage(t,e);t.hp-=a,t.wet=1,t.kind==="permit"&&t.target&&t.hp>0&&(t.windupDamage+=a,t.windupDamage>=Q0&&(this.endWindup(t),t.cooldown=1.4,this.game.signal("splash",t,1.7))),n&&this.shove(t,n,r)}shove(t,e,n){const s=t.x-n.x,r=t.z-n.z,a=e/(Math.max(.1,Math.hypot(s,r))*me[t.kind].mass);t.vx+=s*a,t.vz+=r*a}serviceDefenses(t){const e=this.game,n=lu[e.levels.sprinkler]??lu[3];this.injectionClock+=t;const s=this.injectionClock>=n;s&&(this.injectionClock-=n),this.exposedUtilities.length=0,this.sprinklerSoaked.clear();for(let r=e.deployables.length-1;r>=0;r--){const a=e.deployables[r];if((a.kind==="tap"||a.kind==="sprinkler")&&this.exposedUtilities.push(a),a.kind!=="planter"&&a.kind!=="sprinkler")continue;const o=a.kind==="sprinkler",c=o&&s,l=o?cu:1.3,h=o?this.sprinklerPressure(a):1,u=(t*(o?.55:.36)+(c?.38:0))*h,d=Math.floor(l);for(let g=-d;g<=d;g++)for(let x=-d;x<=d;x++)x*x+g*g<=l*l&&e.clean(Nt(a.x+x,a.z+g),u);if(!o)continue;e.signal(c?"pulse":"splash",a,l*(.65+h*.35));const f=(t*6.5+(c?5:0))*h;for(const g of this.enemies){if(g.hp<=0||(this.sprinklerSoaked.get(g)??0)>=f)continue;const x=Jt(a,g);x>=l||!this.clearLane(a,g,x,e.sprinklerBlocked)||this.sprinklerSoaked.set(g,f)}}for(const[r,a]of this.sprinklerSoaked)this.soak(r,a,0);this.sprinklerSoaked.clear()}sprinklerPressure(t){let e=0;for(const{x:n,z:s}of em)if(this.game.obstacle(Nt(t.x+n,t.z+s))?.kind==="sprinkler"&&++e===3)break;return 1/(1+e/3)}refreshPriorityRoutes(t){if(this.priorityClock-=t,this.priorityClock>0)return;const e=this.enemies.some(r=>r.kind==="developer"&&r.hp>0&&!this.inHuntRange(r)),n=this.enemies.some(r=>r.kind==="inspector"&&r.hp>0&&!this.inHuntRange(r)),s=this.enemies.some(r=>r.kind!=="drone"&&r.hp>0&&this.inHuntRange(r));if(this.priorityClock=.2,s){const{player:r,blocked:a}=this.game,o=Nt(r.x,r.z);this.pursuit.clear(),a(o)||(this.pursuit.seed(o),this.pursuit.fill(a))}else this.pursuit.clear();e&&this.routeToDamagedProperty(),n&&this.routeToUtilities()}inHuntRange(t){const{player:e}=this.game,n=t.kind==="courier"?J0:0,s=(t.pursuingPlayer?K0:$0)+n;return(t.x-e.x)**2+(t.z-e.z)**2<=s**2}routeToDamagedProperty(){const{map:t,blocked:e}=this.game,n=this.condemnation;n.clear();for(let s=0;s<t.objectives.length;s++){const r=t.objectives[s];if(!(!this.game.attackable(s)||!ga(r)))for(let a=0;a<t.tiles.length;a++)!e(a)&&Dr(r,t.tiles[a])&&n.seed(a,s)}n.fill(e)}routeToUtilities(){const{blocked:t,deployables:e}=this.game,n=this.utilities;n.clear();for(const s of e)if(s.kind!=="barrier")for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){if(Math.abs(a)+Math.abs(r)>1)continue;const o=Nt(s.x+a,s.z+r);t(o)||n.seed(o)}n.fill(t)}ramGlide(t,e,n){if(n<Rr)return 1;const s=n,r=this.glideContacts;r.length=0;const a=e.x-t.x,o=e.z-t.z,c=a*a+o*o;if(c<1e-8)return 1;const l=Math.sqrt(c),h=a/l,u=o/l,d=Math.min(t.x,e.x),f=Math.max(t.x,e.x),g=Math.min(t.z,e.z),x=Math.max(t.z,e.z);for(const m of this.enemies){if(m.hp<=0||m.kind==="drone"||(m.ramCooldown??0)>0)continue;const M=.29+me[m.kind].radius;if(m.x<d-M||m.x>f+M||m.z<g-M||m.z>x+M)continue;const v=m.x-t.x,_=m.z-t.z,w=v*h+_*u,T=v*u-_*h;if(Math.abs(T)>M)continue;const A=Math.sqrt(M**2-T**2),k=w-A;k<=l&&w+A>=0&&r.push({unit:m,forward:w,entry:k})}r.length>1&&r.sort((m,p)=>m.entry-p.entry||m.unit.id-p.unit.id);for(const{unit:m,forward:p}of r){const M=me[m.kind],v=n>=N0;if(!v&&(p<=0||(m.glideShoveCooldown??0)>0))continue;const _=Math.max(0,Math.min(l,p)),w={x:t.x+h*_,z:t.z+u*_},T=m.x-w.x,A=m.z-w.z,k=Math.hypot(T,A);if(v?!this.clearLane(w,m,k):k>0&&this.trace(T/k,A/k,k,0,0,w)<k)continue;const S=M.mass>=3,b=v?n*(S?.52:.77/M.mass):n*.42/M.mass;if(m.vx+=h*b,m.vz+=u*b,!v){m.glideShoveCooldown=.18;continue}m.ramCooldown=.5;const P=n>=11&&M.cost===1;this.soak(m,P?Math.max(m.hp,3+n*1.8):3+n*1.8,0,!0),S&&this.stunUnit(m,.22);const U={x:m.x-h,z:m.z-u};m.hp<=0&&(m.ramFrom=U),this.game.events.push({kind:"ram",at:{x:m.x,z:m.z},from:U,lethalRam:m.hp<=0,streak:this.game.streak.count,strength:Math.min(1,n/13)});const B=(S?6:2.5)*(1-.15*this.game.survivors.rank.bumper);n-=B}return n/s}stunUnit(t,e){t.hp>0&&!t.stun&&(t.stun=e)}moveUnit(t,e){const n=this.game,s=me[t.kind],r=t.kind==="drone",a=Math.min(s.radius,.41);if(t.wet=Math.max(0,t.wet-e*2.5),t.rustHold?t.rustHold=Math.max(0,t.rustHold-e):t.corrosion&&(t.corrosion=Math.max(0,t.corrosion-e),t.corrosion||(t.rustStunned=!1)),t.ramCooldown&&(t.ramCooldown=Math.max(0,t.ramCooldown-e)),t.glideShoveCooldown&&(t.glideShoveCooldown=Math.max(0,t.glideShoveCooldown-e)),t.directHit&&(t.directHit=Math.max(0,t.directHit-e)),n.slide(t,t.vx*e,t.vz*e,a,r),t.vx*=1-e*6,t.vz*=1-e*6,t.stun){if(t.stun=t.stun<=e+1e-8?0:t.stun-e,t.travelX=t.travelZ=0,t.sprint=void 0,t.threat){const Z=sr(t.kind,n.wave);Z&&this.threats.track(t.threat,t,n.player,Z,t.windup,0,n.blocked)}return}if(t.cooldown=Math.max(0,t.cooldown-e),this.threats.firingFlame(t.id)){this.brakeUnit(t,e,a,r);return}const o=Nt(t.x,t.z);!r&&o!==se&&this.dirty(o,e*(t.escort?.32:1)*(t.kind==="sludge"?.55:.048)),this.spawnClerk(t,e);const c=this.inHuntRange(t);if(c!==t.pursuingPlayer&&(t.pursuingPlayer=c,t.waypoint=se,c&&(t.target?.type==="property"||t.target?.type==="build")&&this.endWindup(t)),t.target){if(this.brakeUnit(t,e,a,r),t.threat){const Z=sr(t.kind,n.wave);Z&&(this.threats.track(t.threat,t,n.player,Z,t.windup,e,n.blocked),t.facing=Math.PI/2-t.threat.heading)}t.windup=Math.max(0,t.windup-e),t.windup===0&&this.attack(t,t.target);return}if(t.open){if(t.cooldown>0){this.brakeUnit(t,e,a,r);return}t.open=!1}const l=this.aimUnit(t,o),h=l.at.x-t.x,u=l.at.z-t.z,d=Math.hypot(h,u);if(l.target||l.hold||d<=.04){d>.04&&(t.facing=Math.atan2(h,u)),this.brakeUnit(t,e,a,r),l.target&&t.cooldown===0&&this.startWindup(t,l.at,l.target);return}const f=s.mass<2?c?1.4:1.32:1.2,g=s.speed*f*(n.short?1.3:1),x=1-Ef(n.survivors.rank.rust)*Oc(t.corrosion);let m=g*(1-t.wet*.19)*x;const p=g*e/Math.min(.49,.28+.04*s.mass),M=h/d,v=u/d,_=t.travelX??0,w=t.travelZ??0,T=_*M+w*v,A=w*M-_*v;if(t.kind==="courier")if(t.wet||t.directHit||T<g*.95||Math.abs(A)>T*.2||t.sprint&&t.sprint.x*M+t.sprint.z*v<.98||!this.clearDrive(t,M*1.2,v*1.2,a,3))t.sprint=void 0;else{const Z=t.sprint??={x:M,z:v,seconds:0};Z.seconds=Math.min(.6,Z.seconds+e),m*=1+.5*Math.max(0,(Z.seconds-.25)/.35)}let k=T<m?Math.min(m,T+p*(T<0?1.65:1)):Math.max(m,T-p*1.65),S=Math.sign(A)*Math.max(0,Math.abs(A)-p*(d<.42?2.8:1.55));const b=Math.hypot(k,S),P=b>m?m/b:1;k*=P,S*=P;const U=M*k-v*S,B=v*k+M*S,Y=Math.min(e,Math.min(.28,d)/Math.max(.01,b*P)),H=t.x,q=t.z;n.slide(t,U*Y,B*Y,a,r),t.formationGoal!==void 0&&(t.x===H&&Math.abs(U)>.01||t.z===q&&Math.abs(B)>.01)&&(t.waypoint=se),t.travelX=t.x!==H?U:0,t.travelZ=t.z!==q?B:0,Math.abs(t.travelX)+Math.abs(t.travelZ)>.04&&(t.facing=Math.atan2(t.travelX,t.travelZ))}clearDrive(t,e,n,s,r){const a={x:t.x,z:t.z},o=e/r,c=n/r;for(let l=0;l<r;l++){const h=a.x+o,u=a.z+c;if(this.game.slide(a,o,c,s),a.x!==h||a.z!==u)return!1}return!0}brakeUnit(t,e,n,s){t.sprint=void 0;const r=Math.max(0,1-e*30),a=(t.travelX??0)*r,o=(t.travelZ??0)*r;t.travelX=Math.abs(a)>.04?a:0,t.travelZ=Math.abs(o)>.04?o:0,(t.travelX||t.travelZ)&&this.game.slide(t,t.travelX*e,t.travelZ*e,n,s)}aimUnit(t,e){const n=this.game;if(t.pursuingPlayer)return this.aimPlayer(t,e);if(t.kind==="drone")return this.aimDroneProperty(t);const s=this.aimExposedUtility(t);if(s)return s;const r=this.condemnation,a=t.kind==="developer"&&r.distance[e]>=0?r:n.navigation,o=a.target[e],c=n.map.objectives[o];if(a.distance[e]===0&&c?.hp>0)return{at:c,target:{type:"property",index:o}};const l=c??this.nearestObjective(t)??n.player,h=this.nearBreach(t,l,a.distance[e]<0);if(h)return h;const u=t.waypoint;if(u!==se){const d=n.map.tiles[u];if(!n.blocked(u)&&Jt(d,t)>.08)return{at:d};t.waypoint=se}if(t.kind==="inspector"){const d=this.aimInspector(t,e);if(d)return d}return this.followRoute(t,e,a)??{at:l}}aimExposedUtility(t){let e=cu+.35,n;for(const s of this.exposedUtilities){if(s.hp<=0)continue;const r=Jt(t,s);r>=e||!this.clearLane(t,s,r)||(n=s,e=r)}if(n)return t.waypoint=se,e<=ou?{at:n,target:{type:"build",item:n}}:{at:n}}aimPlayer(t,e){const{player:n,map:s,blocked:r}=this.game,a=Jt(t,n),o=t.escort?void 0:sr(t.kind,this.game.wave);if(t.kind==="sludge"&&o){if(a>1.6&&a<=o.reach&&this.clearLane(t,n,a))return t.waypoint=se,t.cooldown===0&&this.threats.ready(o.offsets.length)?{at:n,target:{type:"volley"}}:{at:n,hold:!0}}else if(o&&a>1.6&&a<o.reach&&t.cooldown===0&&this.threats.ready(o.offsets.length)&&this.clearLane(t,n,a))return{at:n,target:{type:"volley"}};const c=j0[t.kind]??0;if(t.kind==="drone")return a<c?{at:n,target:{type:"area"}}:{at:n};const l=a<(me[t.kind].radius+.63)*kr;if((l||t.cooldown===0&&a<c)&&this.clearLane(t,n,a))return t.waypoint=se,{at:n,target:{type:l?"player":"area"}};const h=this.pursuit,u=this.nearBreach(t,n,h.distance[e]<0);if(u)return u;if(t.kind==="courier"&&!t.directHit&&a>1.65&&a<=7&&(this.enemies.length>1||n.gliding)){const f=this.flank(t,a);if(f)return t.waypoint=se,{at:f}}const d=t.waypoint;return d!==se&&(t.formationGoal===void 0?d===e||h.distance[d]===h.distance[e]-1:t.formationGoal===Nt(n.x,n.z)&&!(t.kind==="courier"&&t.directHit))&&!r(d)&&Jt(s.tiles[d],t)>.08?{at:s.tiles[d]}:(t.waypoint=se,this.followRoute(t,e,h)??{at:n})}flank(t,e){const{player:n,blocked:s}=this.game,r=n.glideVelocity,a=n.gliding?Math.hypot(r.x,r.z):0,o=a>1?Math.min(.26,2.45/a,e*.62/a):0,c=(t.id&1?1:-1)*Math.min(1.95,(e-1.65)*.65)/e,l={x:n.x+r.x*o-(n.z-t.z)*c,z:n.z+r.z*o+(n.x-t.x)*c};if(!(s(Nt(l.x,l.z))||!this.clearLane(t,l,Jt(t,l))))return l}clearLane(t,e,n,s=this.game.blocked){const r=Math.ceil(n*3);for(let a=1;a<r;a++){const o=a/r;if(s(Nt(t.x+(e.x-t.x)*o,t.z+(e.z-t.z)*o)))return!1}return!0}breachReach(t){return 1.12+Math.min(.55,me[t.kind].radius)}nearBreach(t,e,n){const s=e.x-t.x,r=e.z-t.z,a=s*s+r*r;if(a<.01)return;const o=this.game,c=me[t.kind].mass>=3.5,l=n?.27:c?.63:.82,h=l*l*a;let u=Math.min(this.breachReach(t)**2,a),d,f;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){const m=Nt(t.x+x,t.z+g),p=o.map.tiles[m];if(!p||p.solid)continue;const M=p.x-t.x,v=p.z-t.z,_=M*M+v*v,w=M*s+v*r;if(_>=u||w<=0||w*w<h*_)continue;const T=o.scenery.propAt(m),A=T?void 0:o.obstacle(m);!T&&A?.kind!=="barrier"&&A?.kind!=="planter"||A?.kind==="barrier"&&!c&&!n&&w*w<.91*_*a||this.breachLane(t,p,m)&&(u=_,d=T??A,f=T?{type:"prop",prop:T}:{type:"build",item:A})}if(d&&f)return{at:d,target:f}}breachLane(t,e,n){const s=e.x-t.x,r=e.z-t.z,a=Math.sign(s),o=Math.sign(r),c=a?1/Math.abs(s):1/0,l=o?1/Math.abs(r):1/0;let h=Math.floor(t.x),u=Math.floor(t.z),d=a?(a>0?h+1-t.x:t.x-h)*c:1/0,f=o?(o>0?u+1-t.z:t.z-u)*l:1/0;const g=(x,m)=>{const p=Nt(x+.5,m+.5);return p!==n&&this.game.blocked(p)};if(g(h,u))return!1;for(;d<1||f<1;){if(Math.abs(d-f)<1e-8){if(g(h+a,u)&&g(h,u+o))return!1;h+=a,u+=o,d+=c,f+=l}else d<f?(h+=a,d+=c):(u+=o,f+=l);if(g(h,u))return!1}return!0}aimInspector(t,e){if(this.utilities.distance[e]===0){const n=this.game.deployables.find(s=>s.kind!=="barrier"&&Jt(t,s)<ou);if(n)return{at:n,target:{type:"build",item:n}}}return this.followRoute(t,e,this.utilities)}formationStep(t,e,n){const{map:s,player:r}=this.game,a=t.pursuingPlayer?r:s.objectives[n.target[e]];if(!a||n.distance[e]<3)return;const o=s.tiles[e],c=Math.floor(a.x)+.5-o.x,l=Math.floor(a.z)+.5-o.z,h=Math.abs(c)>=Math.abs(l),u=h?c:l;if(Math.abs(u)<3)return;const d=3*Math.sign(u),f=h?l:c,g=ru[t.id%ru.length],x=f?-Math.sign(f)*Math.abs(g):g,m=Math.min(me[t.kind].radius,.41);for(let p=x;;p-=Math.sign(p)){const M=Math.max(-2,Math.min(2,f+p)),v=Nt(o.x+(h?d:M),o.z+(h?M:d));if(n.distance[v]>=0&&n.target[v]===n.target[e]&&n.distance[v]<n.distance[e]){const _=s.tiles[v];if(this.clearDrive(t,_.x-t.x,_.z-t.z,m,12))return v}if(!p)return}}followRoute(t,e,n){t.formationGoal=void 0;let s=n.next(e);if(s!==e){if(t.kind==="sludge"){const r=this.game.map.tiles;for(const a of Af){const o=e+a;n.distance[o]===n.distance[e]-1&&(Math.abs(r[o].x-r[e].x)>1||r[o].dirt>r[s].dirt&&(s=o))}}if(t.packed&&(t.kind==="clerk"||t.kind==="sludge"||t.kind==="courier"&&!t.directHit)){const r=this.formationStep(t,e,n);r!==void 0&&(s=r,t.formationGoal=t.pursuingPlayer?Nt(this.game.player.x,this.game.player.z):se)}return t.waypoint=s,{at:this.game.map.tiles[s]}}}aimDroneProperty(t){const e=this.nearestObjective(t);return e&&Jt(t,e)<2.7&&t.cooldown===0?{at:e,target:{type:"property",index:this.game.map.objectives.indexOf(e)}}:{at:e??this.game.player}}nearestObjective(t){let e,n=1/0;for(const[s,r]of this.game.map.objectives.entries()){if(!this.game.attackable(s))continue;const a=Jt(t,r);a>=n||(e=r,n=a)}return e}startWindup(t,e,n){if(n.type==="volley"){const a=sr(t.kind,this.game.wave),o=a&&this.threats.arm(t.id,t,e,a,this.game.blocked);if(!o)return;t.threat=o,t.windup=o.duration,t.target=n,t.windupDamage=0;return}t.target=n,t.windupDamage=0;const s=Fs[t.kind],r=n.type==="area"||n.type==="property"&&(t.kind!=="developer"||ga(this.game.map.objectives[n.index]));s&&r?(t.impact={x:e.x,z:e.z},t.windup=s.windup+(this.game.call?t.kind==="permit"?.45:t.kind==="market"?.75:0:0)):t.windup=_f(t.kind)}endWindup(t){t.threat&&(this.threats.cancel(t.id),t.threat=void 0),t.target=null,t.impact=void 0,t.windup=0}attack(t,e){if(e.type==="volley"){const a=t.threat,o=sr(t.kind,this.game.wave);a&&o&&(this.threats.fire(t.id,a,o,t),this.game.signal("volley",a.from),t.threat=void 0),this.endWindup(t),t.cooldown=2.45;return}const n=t.impact;this.endWindup(t);const s=me[t.kind],r=s.hit*(t.escort?.34:1)*(1+this.game.pressure*.07);if(t.cooldown=s.mass>=4?1.35:t.kind==="courier"?.78:.92,n||(t.cooldown*=.85),n&&e.type==="area"){this.landArea(t,n,t.kind==="permit"?r*.65:r,!1);return}if(n&&e.type==="property"&&(t.kind==="drone"||t.kind==="fund"||t.kind==="market")){this.landArea(t,n,r,!0);return}switch(e.type){case"player":{const a=Jt(t,this.game.player),o=(s.radius+.76)*kr;a<=o&&this.clearLane(t,this.game.player,a)&&this.hitPlayer(t,o,r),t.kind==="market"&&(t.open=!0,t.cooldown=au);break}case"build":this.hitBuild(t,e.item,r);break;case"prop":{const a=e.prop;if(this.game.scenery.propAt(a.cell)===a&&Jt(t,a)<=this.breachReach(t)&&this.breachLane(t,a,a.cell)){const o=s.mass>=3.5?1.7:1;this.game.scenery.strike(a.cell,Math.max(5,r)*o)}break}case"property":this.hitProperty(t,e.index,r,n);break}}hitPlayer(t,e,n){const{player:s}=this.game;s.hurt>0||Jt(s,t)>e||(s.hurt=.55,s.hp=Math.max(0,s.hp-n*(this.game.call?.66:1)),this.game.signal("hit",s,1))}hitBuild(t,e,n){const s=Nt(e.x,e.z);e.hp<=0||this.game.obstacle(s)!==e||Jt(t,e)>1.7*kr||!this.breachLane(t,e,s)||(t.kind==="inspector"&&e.kind!=="barrier"&&(n=e.hp),t.kind==="dozer"&&(n*=2.25),e.kind==="barrier"&&(n*=.66),e.kind==="sprinkler"&&(n*=1.35),this.game.damageBuild(e,n))}hitProperty(t,e,n,s){const r=this.game,a=r.map.objectives[e];if(!(!r.attackable(e)||Jt(t,a)>3.6)){if(!r.call&&t.kind==="developer"&&s&&ga(a)){r.damageObjective(e,a.hp),a.construction=!0;for(const o of r.map.tiles)Dr(a,o)&&(o.ground="construction");r.say("Neon",`${a.name} is a permanent construction site.`);return}t.kind==="permit"&&s&&(this.hitPlayer(s,Fs.permit.radius,n*.65),r.signal("claim",s)),r.damageObjective(e,n*(r.call?t.kind==="permit"?.56:.72:1)),a.hp>0&&r.signal("hit",a,.4),ga(a)&&r.say("Neon",`${a.name} is vulnerable to redevelopment.`)}}landArea(t,e,n,s){const r=this.game,a=Fs[t.kind].radius;if(r.scenery.impact(e,a,n),this.hitPlayer(e,a,n*(r.call&&t.kind==="market"?.58:1)),s)for(let o=0;o<r.map.objectives.length;o++){const c=r.map.objectives[o];!r.attackable(o)||Jt(c,e)>a||r.damageObjective(o,n*(t.kind==="drone"?.45:1)*(r.call?.72:1))}if(t.kind==="permit"){r.signal("claim",e,a);return}if(t.kind==="market")t.open=!0,t.cooldown=au,r.signal("stamp",e,a);else{this.paintImpact(e,a,t.kind==="fund");const o=t.kind==="drone"?3.2:2.5;t.cooldown=s?o:o*.88,r.signal(t.kind==="drone"?"sludge":"claim",e,a)}}paintImpact(t,e,n){const s=Math.ceil(e);for(let r=-s;r<=s;r++)for(let a=-s;a<=s;a++){const o=Nt(t.x+a,t.z+r);if(o===se)continue;const c=this.game.map.tiles[o];c.solid||Jt(c,t)>e||(this.dirty(o,n?.67:.92),n&&(c.claimed=!0))}}spawnClerk(t,e){if(t.kind!=="replicator"||t.offspring>=Y0||(t.spawnClock-=e,t.spawnClock>0)||(t.spawnClock=.5,this.replicas>=q0||this.enemies.length>=this.groundCap-4))return;const n=Nt(t.x,t.z);for(const s of nm){const r=this.game.map.tiles[n+s];if(!(!r||Jt(t,r)>1.65||!this.safeSpawn("clerk",r))){this.spawn("clerk",r,!0),t.offspring++,t.spawnClock=7;return}}}dirty(t,e){const n=this.game.map.tiles[t];n.dirt=Math.min(1,n.dirt+e*(1-n.wet*.78))}}const Gc={rotor:["Meter Wasp","An orbiting service drone chips at a nearby machine. Higher ranks hit harder."],ring:["Drain Bell","Automatically sends a pressure ring through nearby machines. Higher ranks widen the ring."],echo:["Pressure Echo","Manual Pulse kills in the inner ⅔ send traveling waves. Up to 5 hops, −35% per hop. First 3 stun."],gate:["Pressure Gate","Adds 12% side-gear impact per rank. Pair with Drain Bell III from wave 4."],coil:["Return Coil","Gear recharges 12% faster per rank. Pair with Meter Wasp III from wave 4."],rust:["Rust Injector","Keep the hose on a bot for 0.7s to rust its drive. Slows movement up to 36%, even on bosses."],bumper:["Momentum Plow","Lose 15% less speed per rank when ramming bots. Heavy hulls still slow you more."],kickturn:["Kickturn","Upgrade your brake dash: release Glide and steer back at speed. Each turn still costs 4 L."],magnet:["Salvage Reel","Adds 1.4 m of pickup range per rank. Pair with Drain Bell III from wave 4."],surge:["Gutter Surge","Drain Bell fork: a second wave hits beyond the ring. Locks out Catch Basin."],basin:["Catch Basin","Drain Bell fork: manual Pulse reels in salvage and pushes wet bots 50% harder. Locks out Gutter Surge."],wing:["Wasp Fleet","Evolution: Meter Wasp clips a second machine for half damage per volley."],patch:["Pit Stop","Restore 25 crew health immediately."],flush:["Tank Flush","Restore 40 litres of hose water immediately."],voucher:["Overtime Voucher","Bank 12 civic points for field works or repairs."]},Rf=128,pm=["rotor","ring","gate","coil","magnet"],mm=[{wave:1,level:2},{wave:4,level:6},{wave:7,level:8}],gm=4,fu=[2,4,7],xm=Object.freeze([]),vm=8,_m=4.5,pu=.12,Mm=4.5,ym=1.65,bm=3.1,Sm=.5;class wm{drops=[];rank={bumper:0,kickturn:0,echo:0,rust:0,rotor:0,ring:0,gate:0,coil:0,magnet:0};surge=!1;basin=!1;wing=!1;xp=0;level=1;unspent=0;offers=[];drafting=!1;rerolls=1;time=0;ringFlash=0;ringRadius=0;ringOrigin={x:0,z:0};beams=[];drone={x:0,z:0};serial=0;defeats=0;wavesStarted=0;echoOfferedAt=0;echoOfferedRank=-1;rustOfferedRank=0;nextOpeningDraftAt=0;drawSeed;rotorClock=0;ringClock=0;echoClock=-1;constructor(t){this.drawSeed=(t^1919247724)>>>0}random(){return this.drawSeed=Math.imul(this.drawSeed,1664525)+1013904223>>>0,this.drawSeed/4294967296}get goal(){return this.level===1?vm:this.level*5+Math.max(0,this.level-4)*2}get pending(){return this.unspent}get draftLevel(){return this.unspent?this.level-this.unspent+1:this.level}get choices(){return this.drafting?this.offers:xm}openDraft(){return!this.unspent||this.drafting?!1:(this.offers.length||this.roll(),this.drafting=!0,!0)}closeDraft(){return this.drafting?(this.drafting=!1,!0):!1}roll(t=[]){const e=this.draftLevel,n=pm.filter(p=>this.rank[p]<3),s=oh[this.rank.rust],r=s&&this.wavesStarted>=s.wave&&e>=s.level,a=e===4&&!this.rank.rust&&!t.length;r&&!a&&n.push("rust");const o=[];this.wavesStarted>=gm&&(!this.surge&&!this.basin&&this.rank.ring===3&&(this.rank.gate&&o.push("surge"),this.rank.magnet&&o.push("basin")),!this.wing&&this.rank.rotor===3&&this.rank.coil&&o.push("wing"));const c=mm.filter(p=>this.wavesStarted>=p.wave&&e>=p.level).length,l=e>=3&&e%2===1,h=this.rank.echo<c,u=h&&!t.length&&o.length<(l?2:3)&&(c>this.echoOfferedAt||this.rank.echo!==this.echoOfferedRank);h&&!u&&e>=5&&n.push("echo");const d=fu[this.rank.kickturn];d&&this.wavesStarted>=d&&n.push("kickturn");const f=fu[this.rank.bumper];f&&this.wavesStarted>=f&&n.push("bumper");const g=n.map(p=>({card:p,order:this.random()+(t.includes(p)?2:0)})).sort((p,M)=>p.order-M.order).map(p=>p.card),x=[...o,...g];u&&(x.splice(l?1:2,0,"echo"),this.echoOfferedAt=c,this.echoOfferedRank=this.rank.echo),a&&x.splice(o.length,0,"rust");const m=["patch","flush","voucher"];if(o.length<3&&l){const p=(e-3)/2%m.length,M=m.slice(p).concat(m.slice(0,p)).find(v=>!t.includes(v));M&&(m.splice(m.indexOf(M),1),x.splice(2,0,M))}if(t.length&&x.length<6){const p=x.filter(v=>!o.includes(v)&&t.includes(v)),M=[...x.filter(v=>!p.includes(v)),...m.filter(v=>!t.includes(v)),...p,...m.filter(v=>t.includes(v))];this.offers=M.slice(0,3)}else this.offers=[...x,...m].slice(0,3);if(r&&!t.length&&this.rank.rust>this.rustOfferedRank){if(!this.offers.includes("rust")){const p=this.offers.findLastIndex(M=>g.includes(M)&&M!=="echo");p!==-1&&(this.offers[p]="rust")}this.offers.includes("rust")&&(this.rustOfferedRank=this.rank.rust)}!t.length&&e===2&&!this.rank.ring&&!this.rank.rotor&&!this.offers.some(p=>p==="ring"||p==="rotor")&&(this.offers[1]=g.find(p=>p==="ring"||p==="rotor"))}reroll(){return!this.rerolls||!this.choices.length?!1:(this.rerolls--,this.roll(this.choices),!0)}bankDrafts(){const t=this.wavesStarted===1;if(!(t&&this.time+1e-8<this.nextOpeningDraftAt)){for(;this.xp>=this.goal;)if(this.xp-=this.goal,this.level++,this.unspent++,t){this.nextOpeningDraftAt=this.time+_m;break}}}choose(t){return this.choices.includes(t)?(t==="surge"?this.surge=!0:t==="basin"?this.basin=!0:t==="wing"?this.wing=!0:t in this.rank&&this.rank[t]++,this.unspent--,this.offers=[],this.closeDraft(),!0):!1}drop(t,e){this.defeats++;const n=e>=16?"cache":this.defeats%17===0?"magnet":"xp",s=n==="cache"?12:Math.max(1,Math.min(5,Math.round(e/2)));if(this.drops.length>=Rf){let r=this.drops[0],a=1/0;for(const o of this.drops){const c=(o.x-t.x)**2+(o.z-t.z)**2;c<a&&(a=c,r=o)}r.value+=s,(n==="cache"||n==="magnet"&&r.kind==="xp")&&(r.kind=n);return}this.drops.push({x:t.x,z:t.z,id:++this.serial,kind:n,value:s,pulling:!1})}clearDistrict(){this.drops.length=0,this.endWave()}endWave(){this.closeDraft(),this.beams.length=0,this.ringFlash=0,this.echoClock=-1}startWave(){this.wavesStarted++,this.bankDrafts(),this.rerolls=1,this.rotorClock=0,this.ringClock=0,this.echoClock=-1}get pickupReach(){return 2.2+1.4*this.rank.magnet}catchBasin(t,e){if(!this.basin)return;const n=(this.pickupReach+e)**2;for(const s of this.drops)(s.x-t.x)**2+(s.z-t.z)**2<=n&&(s.pulling=!0)}pickup(t,e){const n=this.pickupReach;for(let s=this.drops.length-1;s>=0;s--){const r=this.drops[s],a=e.x-r.x,o=e.z-r.z,c=Math.hypot(a,o);if(c<n&&(r.pulling=!0),!r.pulling)continue;const l=t*(8+Math.min(c*2,16));if(c>l+.38){r.x+=a*l/c,r.z+=o*l/c;continue}if(this.xp+=r.value,r.kind!=="xp")for(const h of this.drops)h.pulling=!0;this.drops[s]=this.drops[this.drops.length-1],this.drops.pop()}this.bankDrafts()}tick(t,e,n,s){this.time+=t,this.pickup(t,e);const r=this.time*2.35;this.drone.x=e.x+Math.cos(r)*.84,this.drone.z=e.z+Math.sin(r)*.84;for(let h=this.beams.length-1;h>=0;h--)(this.beams[h].life-=t)<=0&&this.beams.splice(h,1);this.ringFlash=Math.max(0,this.ringFlash-t);const a=1+this.rank.gate*pu,o=1/(1+this.rank.coil*pu);if(this.rank.rotor&&(this.rotorClock-=t)<=0){let h;for(let u=0;u<(this.wing?2:1);u++){let d,f=Mm**2;for(const g of n){if(g.hp<=0||g===h)continue;const x=(g.x-this.drone.x)**2+(g.z-this.drone.z)**2;x<f&&(f=x,d=g)}if(!d)break;s(d,(2+2*this.rank.rotor)*a*(u===0?1:.5)),h??=d,this.beams.push({x:d.x,z:d.z,life:.17})}this.rotorClock=h?ym*o:.18}if(!this.rank.ring)return;const c=1.7+this.rank.ring*.5,l=(h,u,d)=>{const f=h**2,g=d===void 0?-1:d**2,x=(4+this.rank.ring)*a*u;let m=!1;for(const p of n){if(p.hp<=0)continue;const M=(p.x-e.x)**2+(p.z-e.z)**2;M>f||M<=g||(s(p,x),m=!0)}return m&&(this.ringOrigin.x=e.x,this.ringOrigin.z=e.z,this.ringRadius=h,this.ringFlash=.38),m};if(this.echoClock>=0&&(this.echoClock-=t)<=0&&(l(3.6+this.rank.ring*.5,Sm,c),this.echoClock=-1),(this.ringClock-=t)<=0){const h=l(c,1);this.ringClock=h?bm*o:.21,h&&this.surge&&(this.echoClock=.37)}}}const Em=[[2.5,8.5],[-5.5,-.5],[-9.5,2.5],[8.5,1.5],[3.5,-5.5],[-2.5,-5.5],[-4.5,9.5],[11.5,-1.5],[-11.5,-2.5,"crate"],[4.5,10.5],[-15.5,-4.5],[15.5,4.5],[18.5,-11.5],[-15.5,13.5],[5.5,14.5],[-22.5,2.5],[22.5,-2.5],[3.5,-13.5],[4.5,7.5],[-9.5,-6.5],[9.5,-6.5],[7.5,-12.5],[-7.5,-12.5],[6.5,13.5],[9.5,15.5],[12.5,17.5],[14.5,14.5]],mu=["sawhorse","crate","drum"],gu={sawhorse:12,crate:19,drum:30};class Tm{constructor(t){this.opened=t}opened;props=[];cells=new Map;revision=0;populate(t,e){for(const[n,[s,r,a]]of Em.entries()){if(e.some(d=>Math.hypot(d.x-s,d.z-r)<1.7)||t.objectives.some(d=>Math.abs(s-d.x)<=d.w/2+1&&Math.abs(r-d.z)<=d.d/2+1))continue;const o=Nt(s,r),c=t.tiles[o];if(!c||c.ground!=="paving")continue;let l=!0;for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){const g=Nt(s+f,r+d);(!t.tiles[g]||t.tiles[g].solid||this.cells.has(g))&&(l=!1)}if(!l)continue;const h=a??mu[this.props.length%mu.length],u={x:s,z:r,kind:h,cell:o,capacity:gu[h],hp:gu[h],stage:0,angle:n%4*Math.PI/2+.13};this.props.push(u),this.cells.set(o,u)}this.revision++}blocked(t){return this.cells.has(t)}propAt(t){return this.cells.get(t)}strike(t,e){const n=this.cells.get(t);n&&this.damage(n,e)}impact(t,e,n){for(const s of this.props){if(s.hp===0)continue;const r=Math.hypot(s.x-t.x,s.z-t.z);r<e&&this.damage(s,n*(1-.45*r/e))}}damage(t,e){if(!(e>0)||t.hp===0)return;t.hp=Math.max(0,t.hp-e);const n=t.hp===0?2:t.hp<t.capacity*.65?1:0;t.stage!==n&&(t.stage=n,this.revision++,n===2&&(this.cells.delete(t.cell),this.opened()))}}const xu=2.4,vu=3;class Am{count=0;best=0;bonus=0;remaining=0;get progress(){return this.remaining/xu}get badge(){return this.count<vu?null:this.count>=16?"OVERPRESSURE":this.count>=10?"SCRAP STORM":this.count>=6?"PILEUP":"CHAIN REACTION"}step(t){this.count&&(this.remaining-=t,this.remaining<1e-8&&this.end())}add(){this.count++,this.best=Math.max(this.count,this.best),this.remaining=xu,this.count>=vu&&(this.bonus+=Math.min(24,this.count*2))}end(){this.count=0,this.remaining=0}}const Uo=1/60,Ki={price:12,liters:40,limit:5},li={price:12,health:25,maxHealth:100},_u=10,Cm=10,Rm=4,Pm=3.1,Mu=4.4,Lm=2,ar=.25,km=5.4,Im=48,yu=2,bu="Protect the marked properties. Keep an open lane to a tap.",Dm={normal:[20,90],short:[9,11]},Um={normal:[20,46],short:[9,24]},zm=Object.keys(Wr),Nm={width:0,reach:0,force:0,tank:0,refill:0,recycle:0,sprinkler:0,barrier:0,helper:0,permit:0,economy:0,reserve:0};function Su(i){const t=Mn("croatia")+1,e=i.tiles.filter(({x:n,z:s})=>Math.max(Math.abs(n),Math.abs(s))<t);return{report:e,pavement:e.filter(n=>Xn(n)>=0)}}class wu{constructor(t=!1,e=1396856147,n=!1){this.short=t,this.rng=e||1,this.survivors=new wm(e),this.survivors.startWave();const s=n?Um:Dm;this.durations=t?s.short:s.normal,this.timer=this.durations[0],this.loadCivicSites(),n?(this.call={target:eu[0],missed:0,limit:k0},this.say("Dispatch","One address per wave. Start when you’re ready.",6)):this.say("Dispatch","Protect the marked properties. Use prep to place a sprinkler.",9)}short;map=Wh("croatia");scoring=Su(this.map);scrap=new e0;streak=new Am;scrapBlocked=(t,e)=>this.blocked(Nt(t,e));scenery=this.newScenery();player=this.newPlayer();phase="prep";timer;wave=1;pressure=0;points=36;emergencyTanks=0;deployables=[];events=[];notice=null;build=null;choices=[];levels={...Nm};pickup=null;stamp=0;evicted=!1;disabled=0;liters=0;completed=0;call=null;navigation=new Os;housingCheck=new Os;placementKey=se;placementValid=!1;durations;survivors;fight=new fm(this);occupied=new Map;noticeTime=0;fragranceSite=Bh;clankerGrants=0;lastClankerWave=0;repairPermits=0;hintTimes=new Map;runningClock=0;worldClock=0;cleanSeconds=0;desirability=0;defenseScore=0;cleanWork=0;efficiencyCredit=0;announcedWater=!1;glideHeld=!1;ramRecovery=0;kickturn=new X0;hoseBusy=!1;refillTap;refillSeconds=0;layoutChanged=!0;rng;get echoFronts(){return this.fight.echoFronts}get flameJet(){return this.fight.threats.flameJet}get threats(){return this.fight.threats.bolts}get airdrops(){return this.fight.airdrops}get landings(){return this.fight.landings.vessels}get enemies(){return this.fight.enemies}get score(){const t=260*this.completed,e=Math.floor(this.cleanSeconds*(this.short?5:1)),n=this.defenseScore,s=Math.max(0,Math.floor(this.efficiencyCredit-this.liters*.75)),r=this.streak.bonus;return{total:t+e+n+s+r,waves:t,clean:e,defense:n,efficiency:s,chain:r}}get forecast(){const t=this.phase==="prep"?this.wave:Math.min(this.wave+1,_u),e=Vh[t]??bu,n=to[t],s=this.map.objectives.find(a=>a.hp>0&&a.hp<a.capacity*.55);let r="";return this.player.water<this.player.tank*.3?r=" Your tank is low. Refill at the west blue tap.":s?r=` ${s.name} is exposed. Repair it during prep.`:t>1&&!this.deployables.length&&(r=" Use prep to place a defense."),`Wave ${t}: ${e}${n?` ${n}`:""}${r}`}get interaction(){return this.findInteraction()}get placement(){return this.placementAt(this.player.aim)}placementAt(t){if(this.phase!=="prep"||!this.build)return null;const e=Nt(t.x,t.z);return e===se?null:{at:this.map.tiles[e],valid:this.canPlace(this.build,e)}}step(t,e){if(!(this.phase==="upgrade"||this.phase==="summary"||this.survivors.choices.length)){if(this.phase==="eviction"||this.phase==="defeat"){const n=this.timer-t;this.timer=n<=1e-8?0:n,this.evicted&&(this.stamp=1-this.timer/Mu),this.timer===0&&(this.phase="summary");return}if(this.clock(t),this.movePlayer(t,e),this.phase==="combat"&&(this.streak.step(t),this.fight.step(t,e),this.player.water<=0&&(this.player.thrusting=!1)),this.player.hp<=0||!this.call&&!this.map.objectives.some(n=>n.hp>0)){this.finish(!1);return}if(!(this.phase==="prep"&&(this.survivors.pickup(t,this.player),this.call))){if(this.call&&this.phase==="combat"&&this.map.objectives[this.call.target].hp<=0){this.resolve(!0);return}this.phase==="combat"&&this.fight.stepGear(t),this.timer=Math.max(0,this.timer-t),(this.timer<=1e-8||this.phase==="combat"&&this.fight.cleared)&&this.advance()}}}stepPractice(t,e){this.clock(t),this.movePlayer(t,e),this.fight.practiceHose(t,e),this.player.water<=0&&(this.player.thrusting=!1)}get emergencyTankLimit(){return Ki.limit+this.levels.reserve}get kickturnsRemaining(){return this.kickturn.remaining(this.survivors.rank.kickturn,this.player.gliding)}get canBuyTank(){return this.phase==="prep"&&this.player.hp>0&&!this.survivors.choices.length&&this.emergencyTanks<this.emergencyTankLimit&&this.points>=Ki.price}buyEmergencyTank(){return this.canBuyTank?(this.points-=Ki.price,this.emergencyTanks++,this.signal("build",this.player),!0):!1}get canUseTank(){return(this.phase==="prep"||this.phase==="combat")&&this.player.hp>0&&!this.survivors.choices.length&&this.emergencyTanks>0&&Math.ceil(this.player.water)<this.player.tank}useEmergencyTank(){return this.canUseTank?(this.emergencyTanks--,this.player.water=Math.min(this.player.tank,this.player.water+Ki.liters),this.signal("refill",this.player),!0):!1}get mechRepairHealth(){return Math.max(0,Math.min(li.health,li.maxHealth-this.player.hp))}get canRepairMech(){return(this.phase==="prep"||this.phase==="upgrade")&&!this.survivors.choices.length&&this.player.hp>0&&this.mechRepairHealth>0&&this.points>=li.price}repairMech(){return this.canRepairMech?(this.points-=li.price,this.player.hp+=this.mechRepairHealth,this.signal("build",this.player),!0):!1}skip(){this.phase==="prep"&&!this.survivors.choices.length&&this.advance()}select(t){this.phase==="prep"&&!this.survivors.choices.length&&(this.build=t===this.build?null:t)}place(t,e=!0){if(this.phase!=="prep"||!this.build||this.survivors.choices.length)return!1;const n=Nt(t.x,t.z);if(!this.canPlace(this.build,n)){const l=this.points<ci[this.build].cost?"Not enough civic points.":"Invalid site. Keep routes to the tap, terminal and properties.";return e&&this.say("Dispatch",l,2.4),!1}const{x:s,z:r}=this.map.tiles[n],a=this.build,o=ci[a].hp+(a==="barrier"||a==="planter"?this.levels.barrier*40:0),c={x:s,z:r,kind:a,hp:o,capacity:o};return this.points-=ci[a].cost,this.deployables.push(c),this.occupied.set(n,c),this.layoutChanged=!0,this.placementKey=se,this.signal("build",c),!0}interact(){if(this.survivors.choices.length)return!1;const t=this.findInteraction();if(!t)return!1;switch(t.kind){case"helper":return this.grantUtility(),!0;case"pickup":this.pickup=null,this.placementKey=se,this.points+=9,this.say("Clanker","Claude Code Fragrance: +9 CP. Top notes of cedar. Dry-down of permission prompts.",6);break;case"repair":this.repair(t.target);break}return!1}get canDraft(){return this.player.hp>0&&(this.phase==="prep"||this.phase==="combat")}openFieldDraft(){return!this.canDraft||!this.survivors.openDraft()?!1:(this.player.spraying=!1,this.player.thrusting=!1,this.signal("upgrade",this.player),!0)}closeFieldDraft(){return this.survivors.closeDraft()}chooseFieldCard(t){return!this.canDraft||!this.survivors.choose(t)?!1:(t==="patch"&&(this.player.hp=Math.min(100,this.player.hp+25)),t==="flush"&&(this.player.water=Math.min(this.player.tank,this.player.water+40)),t==="voucher"&&(this.points+=12),this.signal("stamp",this.player),!0)}buyUpgrade(t){return this.phase!=="upgrade"||!this.choices.includes(t)?!1:(this.applyUpgrade(t),this.choices=[],this.nextWave(),!0)}applyUpgrade(t){if(this.levels[t]++,t==="permit"&&this.repairPermits++,t==="tank"&&(this.player.tank+=zc,this.player.water+=zc),t==="barrier")for(const e of this.deployables)this.isWall(e.kind)&&(e.capacity+=40,e.hp+=40);this.signal("upgrade",this.player)}grantUtility(){if(this.notice?.grant&&(this.notice=null),this.clankerGrants>=4)return;if(!this.clankerGrants){this.points+=5,this.clankerGrants++,this.lastClankerWave=this.wave,this.say("Clanker","Field grant issued: +5 CP. I put the rest of the funding in the plan.",4.5,{grant:!0});return}if(this.wave-this.lastClankerWave<4-this.levels.helper)return;const t=this.deployables.some(n=>n.kind==="sprinkler");let e;this.player.water<this.player.tank/2&&this.levels.refill<3?e="refill":t&&this.levels.sprinkler<3?e="sprinkler":e=n0.find(n=>this.levels[n]<3),e&&(this.clankerGrants++,this.lastClankerWave=this.wave,this.applyUpgrade(e),this.say("Clanker",`Free field upgrade: ${Wr[e].name}. ${Wr[e].description}`,6,{grant:!0}))}random(){return this.rng^=this.rng<<13,this.rng^=this.rng>>>17,this.rng^=this.rng<<5,(this.rng>>>0)/4294967296}signal(t,e,n){this.events.push({kind:t,at:{x:e.x,z:e.z},strength:n})}say(t,e,n=5,s){if(!(s?.subtitle&&this.notice&&!this.notice.subtitle)){if(t==="Neon"||t==="Hydrogen"){const r=`${t}:${e}`;if((this.hintTimes.get(r)??0)>this.runningClock)return;this.hintTimes.set(r,this.runningClock+(t==="Neon"?22:55))}this.notice={speaker:t,text:e,...s},this.noticeTime=n}}terrainBlocks(t){return t===se||this.map.tiles[t].solid||this.scenery.blocked(t)}blocked=t=>{const e=this.occupied.get(t);return this.terrainBlocks(t)||e!==void 0&&this.isWall(e.kind)};sprinklerBlocked=t=>this.terrainBlocks(t)||this.occupied.get(t)?.kind==="barrier";slide(t,e,n,s,r=!1){this.clearAt(t.x+e,t.z,s,r)&&(t.x+=e),this.clearAt(t.x,t.z+n,s,r)&&(t.z+=n)}obstacle(t){return this.occupied.get(t)}refreshRoutes(){this.layoutChanged&&(this.layoutChanged=!1,this.buildFlow(this.navigation,se,!0))}attackable(t){return(!this.call||this.call.target===t)&&(this.map.objectives[t]?.hp??0)>0}damageObjective(t,e){if(!this.attackable(t))return;const n=this.map.objectives[t];if(n.hp=Math.max(0,n.hp-e),!(n.hp>0)){if(this.layoutChanged=!0,this.call){this.signal("claim",n);return}for(const s of this.map.tiles)Dr(n,s)&&(s.claimed=!0,s.dirt=Math.max(s.dirt,.75));this.say("Neon",`${n.name} has been claimed. Defend the remaining properties.`,6),this.signal("claim",n)}}removeBuild(t){this.occupied.delete(Nt(t.x,t.z)),this.deployables.splice(this.deployables.indexOf(t),1),this.layoutChanged=!0,this.placementKey=se}damageBuild(t,e){t.hp-=e,!(t.hp>0)&&(this.removeBuild(t),this.signal("claim",t))}wreck(t,e,n=!1,s){n&&this.phase==="combat"&&this.streak.add(),this.survivors.drop(t,e),this.disabled++,this.points+=e,this.efficiencyCredit+=e*3;const r=n&&this.phase==="combat"?this.streak.count:0;return this.events.push({kind:"shutdown",at:{x:t.x,z:t.z},from:s,streak:r}),r}clean(t,e){if(t===se)return;const n=this.map.tiles[t],s=Math.min(n.dirt,e);n.dirt-=s,n.dirt<.001&&(n.dirt=0),n.wet=Math.max(n.wet,.8),this.cleanWork+=s,this.cleanWork>=2.5&&(this.points++,this.cleanWork-=2.5),this.efficiencyCredit+=s*1.4}isWall(t){return t==="barrier"||t==="planter"}newPlayer(){const{x:t,z:e}=this.map.start;return{x:t,z:e,hp:100,water:Uc,tank:Uc,pulseCooldown:0,burstCharge:0,glideVelocity:{x:0,z:0},thrusting:!1,gliding:!1,refilling:!1,hurt:0,aim:{x:t,z:e-1},moving:!1,spraying:!1,streamEnd:{x:t,z:e},nozzle:"narrow",mutator:"standard",streamLanes:[]}}advance(){this.phase==="prep"?(this.phase="combat",this.timer=this.durations[1],this.build=null,this.announcedWater=!1,this.refreshRoutes(),this.fight.begin(this.timer,Jp[this.wave]),this.signal("wave",this.player),this.say("Neon",Vh[this.wave]??bu)):this.phase==="combat"&&this.resolve()}resolve(t=!1){t&&this.call?this.call.missed++:this.completed++,this.survivors.endWave(),this.streak.end(),this.fight.clear(),this.player.moving=!1,this.player.spraying=!1,this.stopRefill(),this.stopGlide();const e=this.call&&this.map.objectives[this.call.target],n=e?3*e.hp/e.capacity:this.map.objectives.reduce((c,l)=>c+l.hp/l.capacity,0),s=this.scoring.report.reduce((c,l)=>c+(1-l.dirt)*(l.claimed?.25:1),0)/this.scoring.report.length;this.defenseScore+=Math.round(42*n);const r=t?7:6+Math.floor(4*n+s*5);if(this.points+=r+Lm*this.levels.economy,this.desirability=Math.min(1.5,this.desirability+s*n*.06),this.pressure=(this.call?this.wave:this.completed)*.58+this.desirability,this.call&&this.call.missed>=this.call.limit){this.finish(!1);return}if(this.wave===_u){this.finish(!0);return}(this.call||this.wave>=3)&&(this.player.hp=Math.min(li.maxHealth,this.player.hp+(this.call?32:10))),this.timer=0,this.phase="upgrade";const a=zm.filter(c=>this.levels[c]<3);this.choices=Array.from({length:3},()=>a.splice(Math.floor(this.random()*a.length),1)[0]);const o=to[this.wave+1];o?this.say("Hydrogen",`Next shift: ${o}`,8):this.completed===1&&this.say("Hydrogen","Clean streets earn more CP and draw investors.",8),this.signal("upgrade",this.player)}nextWave(){this.wave++,this.survivors.startWave(),this.phase="prep",this.timer=this.durations[0];const t=o0(this.wave);if(this.map.district!==t){this.survivors.clearDistrict(),this.map=Wh(t),this.scoring=Su(this.map);const{x:n,z:s}=this.map.start;Object.assign(this.player,{x:n,z:s,aim:{x:n,z:s-1},streamEnd:{x:n,z:s}}),this.deployables=[],this.occupied.clear(),this.pickup=null,this.layoutChanged=!0,this.loadCivicSites()}if(this.wave>=5&&(this.map.taps[1].active=!1),this.wave===7&&f0(this.map),this.wave===Hh[this.map.district]&&(this.pickup=this.fragranceSite),this.call){const n=this.call.target;this.call.target=eu[this.wave-1];for(const s of this.map.objectives)s.hp=s.capacity,delete s.construction;this.layoutChanged=!0,this.call.target!==n&&this.stageCrew(this.map.objectives[this.call.target]),this.player.water=this.player.tank}this.placementKey=se;const e=to[this.wave];if(e)this.say("Hydrogen",e,8);else{const n=Gh[this.wave%Gh.length];this.say("Hydrogen",n,5,{subtitle:!0})}}finish(t){this.fight.cancelAirdrops(),this.fight.landings.clear(),this.fight.threats.clear(),this.fight.clearEchoes(),this.survivors.endWave(),this.streak.end(),this.evicted=t,this.player.burstCharge=0,this.player.spraying=!1,this.stopRefill(),this.stopGlide(),this.player.moving=!1,this.build=null,this.notice=null,this.phase=t?"eviction":"defeat",this.timer=t?Mu:Pm,this.signal(t?"stamp":"defeat",this.player)}clearAt(t,e,n,s){const r=Nt(t-n,e-n),a=Nt(t+n,e+n);return r===se||a===se?!1:s?!0:!this.blocked(r)&&!this.blocked(a)&&!this.blocked(Nt(t+n,e-n))&&!this.blocked(Nt(t-n,e+n))}canPlace(t,e){if(e===se||this.scenery.blocked(e)||this.points<ci[t].cost||this.occupied.has(e))return!1;const n=this.map.tiles[e],s=Math.max(Math.abs(n.x-this.player.x),Math.abs(n.z-this.player.z));if(n.solid||n.claimed||n.ground==="construction"||s<=.5+ar)return!1;const{gates:r,objectives:a,taps:o,helper:c,start:l}=this.map,h=this.pendingFragrance;if(r.some(x=>Jt(n,x)<1.5)||a.some(x=>Jt(n,x)<1.65)||o.some(x=>Jt(n,x)<1.15)||Jt(n,c)<1.15||Jt(n,l)<1.15||h&&Jt(n,h)<1.15)return!1;if(!this.isWall(t))return!0;const u=Nt(this.player.x,this.player.z),d=e*this.map.tiles.length+u;if(d===this.placementKey)return this.placementValid;this.placementKey=d;const f=this.housingCheck;if(this.buildFlow(f,e),r.some(x=>f.distance[Nt(x.x,x.z)]<0))return this.placementValid=!1;f.clear(),f.seed(u),f.fill(this.blocked,e);const g=x=>f.distance[Nt(x.x,x.z)]>=0;return this.placementValid=g(o[0])&&g(c)&&(!h||g(h))&&a.every(x=>x.hp<=0||this.map.tiles.some((m,p)=>f.distance[p]>=0&&Dr(x,m))),this.placementValid}gatesForCall(){return this.map.gates.filter(t=>this.navigation.distance[Nt(t.x,t.z)]>=0).sort((t,e)=>this.navigation.distance[Nt(t.x,t.z)]-this.navigation.distance[Nt(e.x,e.z)])}stageCrew(t){this.refreshRoutes();const e=this.gatesForCall().find(h=>this.navigation.distance[Nt(h.x,h.z)]>=5),n=e&&{cell:Nt(e.x,e.z)};if(n){let h=n.cell;for(;this.navigation.distance[h]>2;){const d=this.navigation.next(h);if(d===h)break;h=d}const u=this.map.tiles[h];if(u&&this.clearAt(u.x,u.z,ar,!1)){this.moveCrewTo(u);return}}const s=[...this.map.taps].filter(h=>h.active).sort((h,u)=>Jt(h,t)-Jt(u,t))[0],r=s?{x:s.x-t.x,z:s.z-t.z}:{x:0,z:1},a=Math.hypot(r.x,r.z)||1,o={x:t.x+r.x*3.1/a,z:t.z+r.z*3.1/a};let c=null,l=1/0;for(const h of this.map.tiles){const u=Jt(h,o);u>=l||Jt(h,t)<2.5||!this.clearAt(h.x,h.z,ar,!1)||(l=u,c=h)}c&&this.moveCrewTo(c)}moveCrewTo({x:t,z:e}){Object.assign(this.player,{x:t,z:e,aim:{x:t,z:e-1},streamEnd:{x:t,z:e}})}buildFlow(t,e=se,n=!1){t.clear();for(let s=0;s<this.map.objectives.length;s++){const r=this.map.objectives[s];if(!(r.hp<=0||n&&!this.attackable(s)))for(let a=0;a<this.map.tiles.length;a++)a!==e&&!this.blocked(a)&&Dr(r,this.map.tiles[a])&&t.seed(a,s)}t.fill(this.blocked,e)}get pendingFragrance(){return this.wave<Hh[this.map.district]?this.fragranceSite:this.pickup}newScenery(){return new Tm(()=>{this.layoutChanged=!0,this.placementKey=se})}loadCivicSites(){this.scrap.clear(),this.scenery=this.newScenery();const t=this.housingCheck,{start:e,taps:n,helper:s}=this.map;t.clear(),t.seed(Nt(e.x,e.z)),t.fill(this.blocked);const r=[...n,s,e];this.fragranceSite=this.nearestCivicSite(Bh,r,1.2),this.scenery.populate(this.map,[...r,...this.map.gates,this.fragranceSite])}nearestCivicSite(t,e,n){let s,r=1/0;for(let a=0;a<this.map.tiles.length;a++){if(this.housingCheck.distance[a]<0)continue;const o=this.map.tiles[a],c=Jt(t,o);c>=r||e.some(l=>Jt(o,l)<n)||(s=o,r=c)}if(!s)throw new Error(`No reachable civic site in ${this.map.district}`);return s}findInteraction(){if(this.phase!=="prep"&&this.phase!=="combat")return null;if(this.pickup&&Jt(this.player,this.pickup)<1.65)return{kind:"pickup",label:"Collect Claude Code Fragrance"};if(Jt(this.player,this.map.helper)<1.8)return{kind:"helper",label:"Ask a Clanker"};const t=this.phase==="prep"?this.nearRepair():null;return t?{kind:"repair",label:`Repair ${"name"in t?t.name:ci[t.kind].name} · ${this.repairCost} CP`,target:t}:this.closestTap()?{kind:"refill",label:this.player.water>=this.player.tank?"Tank full":this.hoseBusy?"Release spray to refill":this.glideHeld?"Release glide to refill":this.player.gliding?"Refill after coasting":"Auto-refilling"}:null}closestTap(){return this.map.taps.find(t=>t.active&&Jt(t,this.player)<1.85)??this.deployables.find(t=>t.kind==="tap"&&t.hp>0&&Jt(t,this.player)<1.85)}nearRepair(){return this.map.objectives.find(t=>t.hp>0&&t.hp<t.capacity&&Jt(t,this.player)<3)??this.deployables.find(t=>t.hp<t.capacity&&Jt(t,this.player)<1.6)}get repairCost(){return this.repairPermits>0?Rm:Cm}repair(t){const e=this.repairCost;if(this.points<e){this.say("Dispatch",`A repair costs ${e} civic points.`,3);return}this.points-=e,this.repairPermits>0&&this.repairPermits--,t.hp=Math.min(t.capacity,t.hp+65),this.signal("build",t),this.say("Dispatch","Repair approved and billed.")}movePlayer(t,e){const n=this.player,s=this.map.tiles[Nt(n.x,n.z)],r=km*(s.claimed?.69:1-s.dirt*.22),a=Math.hypot(e.x,e.z),{x:o,z:c}=n,l=n.glideVelocity,h=e.glide&&n.water>0?Math.min(t,n.water/nu):0,u=!n.thrusting&&h>0,d=Math.hypot(l.x,l.z)>=Rr,f=h>0||n.gliding;if(this.glideHeld=!!e.glide,this.kickturn.steer(n,e,a,t,this.survivors.rank.kickturn)&&(n.water-=Hc,this.liters+=Hc,this.events.push({kind:"glide",at:{x:o,z:c},from:{x:o-e.x/a,z:c-e.z/a}})),n.thrusting=h>0,n.thrusting){const p=a>.08;let M=p?e.x:d?l.x:e.aim.x-o,v=p?e.z:d?l.z:e.aim.z-c;const _=Math.hypot(M,v);M=_>.001?M/_:0,v=_>.001?v/_:-1,u&&this.events.push({kind:"glide",at:{x:o,z:c},from:{x:o-M,z:c-v}});const w=Math.min(n.water,h*nu);n.water=Math.max(0,n.water-w),n.water<=1e-8&&(n.water=0),this.liters+=w,this.travel(h,M*Hs,v*Hs,"thrust")}const g=t-h;if(g>0&&(a||l.x||l.z)){const p=r/Math.max(1,a);this.travel(g,e.x*p,e.z*p,f?"coast":"walk")}n.thrusting&&=n.water>0;const x=Math.hypot(l.x,l.z);n.gliding=n.thrusting||f&&(a?x>r+1e-6:x>=Rr),!a&&x<Rr&&!n.thrusting&&(l.x=l.z=0),n.moving=Math.abs(n.x-o)+Math.abs(n.z-c)>.001,n.aim.x=e.aim.x,n.aim.z=e.aim.z,n.pulseCooldown=Math.max(0,n.pulseCooldown-t),n.hurt=Math.max(0,n.hurt-t),this.hoseBusy=e.spray||e.burst||!!e.releaseBurst||e.pulse;const m=!this.hoseBusy&&!this.glideHeld&&!f&&n.water<n.tank&&this.closestTap();m?this.refill(t,m):this.stopRefill(),this.phase==="combat"&&n.water<n.tank*.15&&!this.announcedWater&&(this.announcedWater=!0,this.say("Neon","Low water. Release the hose near a blue tap to refill automatically. The hose still trickles at empty.")),n.water>n.tank*.45&&(this.announcedWater=!1)}refill(t,e){const n=this.player,s=e===this.refillTap?this.refillSeconds:0;this.refillTap=e;const r=Math.min(t,yu-s);this.refillSeconds=s+r;const a=1+(s+this.refillSeconds)/(2*yu),o=Im*(a*r+2*(t-r));n.water=Math.min(n.tank,n.water+o*(1+.4*this.levels.refill)),n.refilling=n.water<n.tank,n.refilling||this.stopRefill(),this.runningClock%.25<t&&this.signal("refill",n)}stopRefill(){this.refillTap=void 0,this.refillSeconds=0,this.player.refilling=!1}stopGlide(){this.ramRecovery=0,this.kickturn.reset(),this.player.thrusting=!1,this.player.gliding=!1,this.player.glideVelocity.x=this.player.glideVelocity.z=0,this.glideHeld=!1}travel(t,e,n,s){const r=this.player,a=r.glideVelocity,o=Math.ceil(t*Hs/ar),c=t/o;for(let l=0;l<o;l++){const h=a.x,u=a.z;G0(a,e,n,c,s,this.ramRecovery<=0),this.ramRecovery=Math.max(0,this.ramRecovery-c);const d=(h+a.x)*c*.5,f=(u+a.z)*c*.5,{x:g,z:x}=r;if(this.slide(r,d,f,ar),d&&r.x===g&&(a.x=0),f&&r.z===x&&(a.z=0),s==="walk"||this.phase!=="combat")continue;const m=Math.hypot(r.x-g,r.z-x)/c;if(m<Rr)continue;const p=this.fight.ramGlide({x:g,z:x},r,m);p<1&&(a.x*=p,a.z*=p,this.ramRecovery=.3)}}clock(t){if(this.scrap.step(t,this.scrapBlocked),this.runningClock+=t,this.noticeTime-=t,this.noticeTime<=0&&(this.notice=null),this.worldClock+=t,this.worldClock<.2)return;const e=this.worldClock;this.worldClock=0;let n=0;for(const s of this.map.tiles)s.wet=Math.max(0,s.wet-e*.65);if(this.phase==="combat"){for(const s of this.scoring.pavement)!s.solid&&!s.claimed&&(n+=1-s.dirt);this.cleanSeconds+=e*n/70}}}const Fm={prep:"Preparation",combat:"Defense",upgrade:"Equipment",eviction:"Rezoned",defeat:"Evacuation",summary:"Report"},Om=["planter","barrier","sprinkler","tap"],Bm=new Intl.NumberFormat,Tn=i=>Bm.format(Math.round(i)),Hm=i=>`${Math.round(i*100)}%`,Wc=()=>document.documentElement.classList.contains("touch-play"),Xr=i=>Wc()?i.replace(/Tap E/g,"Tap Use"):i;function Xt(i){return document.getElementById(i)}function _n(i,t){i.textContent!==t&&(i.textContent=t)}function Ue(i,t){i.hidden!==t&&(i.hidden=t)}function Me(i,t=String){const e=Xt(i);let n;return s=>{s!==n&&(n=s,_n(e,t(s)))}}function Ze(i,t){Xt(i).addEventListener("click",t)}function Vm(i){return`${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`}function Gm(i,t,e){i.max!==e&&(i.max=e),i.value!==t&&(i.value=t)}function io(i,t){const e=t?"true":"false";i.getAttribute("aria-pressed")!==e&&i.setAttribute("aria-pressed",e)}function qn(i,t,e,n=""){const s=document.createElement(t);return n&&(s.className=n),s.textContent=e,i.append(s),s}function ch(i,t=""){const e=document.createElement("button");return e.type="button",e.className=t,i.append(e),e}function Wm(i,t,e,n){const s=ci[t],r=ch(i,"build-button");r.dataset.kind=t,r.title=`${s.name} · ${s.cost} civic points. ${Xr(s.description)}`,r.setAttribute("aria-label",`${s.name}, ${s.cost} civic points`),r.setAttribute("aria-description",Xr(s.description)),r.setAttribute("aria-pressed","false");const a=document.createElementNS("http://www.w3.org/2000/svg","svg"),o=document.createElementNS(a.namespaceURI,"use");a.setAttribute("aria-hidden","true"),o.setAttribute("href",`#${t}-icon`),a.append(o),r.append(a);const c=String(e+1);return r.setAttribute("aria-keyshortcuts",c),qn(r,"kbd",c).setAttribute("aria-hidden","true"),qn(r,"span",s.name,"tool-name"),qn(r,"span",String(s.cost),"tool-cost"),r.addEventListener("click",()=>n(t)),{choice:r,kind:t,cost:s.cost}}function Xm(i){return i.map.objectives.some(({hp:t,capacity:e})=>t>0&&t<=e*.25)?"An objective is close to being claimed.":i.player.hp<=28?"Low health. Keep clear of the machines.":i.player.water<=i.player.tank*.2?"Low water. Refill at a blue tap.":""}const qm={"Marina Flats":"Marina","Old Post House":"Post","Market Square":"Market","Co-op Housing":"Co-op","Tram Depot":"Depot","Union Square":"Union","Northbank Co-op":"Northbank","Maple Court":"Maple","Library Commons":"Library"};function Ym(i,t){const e=document.createElement("div");e.className="objective",qn(e,"span",t,"objective-full"),qn(e,"span",qm[t]??t,"objective-short").setAttribute("aria-hidden","true"),e.title=t;const n=qn(e,"strong",""),s=document.createElement("progress");return s.setAttribute("aria-label",`${t} integrity`),e.append(s),i.append(e),{row:e,value:n,bar:s,shown:-1}}class Zm{constructor(t,e){this.dashboard=e;const n=Xt("build-buttons");this.tools=Om.map((s,r)=>Wm(n,s,r,t.select)),Ze("skip-prep",t.skip),Ze("open-bench",t.openBench),Ze("repair-mech",()=>t.repairMech("field")),Ze("pause-game",t.pause),this.measureHudHeader(),this.mountLeftRail()}dashboard;root=Xt("hud");skip=Xt("prep-actions");bench=Xt("open-bench");repair=Xt("repair-mech");repairQuote=Xt("repair-mech-quote");phase=Me("phase-name",t=>Fm[t]);wave=Me("wave-number",t=>`Wave ${t}`);time=Me("wave-clock",Vm);districtCode=Me("district-code");districtName=Me("district-name");chain=Xt("scrap-chain");chainCount=Me("scrap-chain-count",t=>`${t}×`);chainLabel=Me("scrap-chain-label");chainProgress=-1;objectives=Xt("objective-list");trackedObjectives=null;gauges=[];build=Xt("build-tools");tools;hint=Me("build-hint");interaction=Xt("interaction");interactionKey=Xt("interaction-key");interactionLabel=Me("interaction-label");warning=Xt("warning");notice=Xt("notice");noticeSpeaker=Me("notice-speaker");noticeText=Me("notice-text");policy=Xt("policy-notice");policyText=Me("policy-text");measureHudHeader(){const t=this.root.querySelector(".hud-top");t&&new ResizeObserver(()=>{if(this.root.hidden)return;const e=t.getBoundingClientRect().bottom-this.root.getBoundingClientRect().top;this.root.style.setProperty("--hud-header-end",`${Math.ceil(e)}px`)}).observe(t)}mountLeftRail(){const t=this.root.querySelector(".hud-overview"),e=this.objectives.closest(".objectives");if(!t||!e)return;const n=matchMedia("(min-width: 1100px) and (min-height: 720px)"),s=[e,this.build,this.policy].map(o=>{const c=document.createComment("Compact HUD position");return o.before(c),{node:o,home:c}});let r=!1;const a=()=>{const o=n.matches&&!Wc();if(o===r)return;r=o;const c=document.activeElement;for(const{node:l,home:h}of s)r?t.append(l):h.after(l);this.root.classList.toggle("hud-left-stacked",r),c instanceof HTMLElement&&document.activeElement!==c&&this.root.contains(c)&&c.focus({preventScroll:!0})};n.addEventListener("change",a),new MutationObserver(a).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),a()}draw(t,e,n){const{phase:s}=t,r=jp[t.map.district];this.root.dataset.phase!==s&&(this.root.dataset.phase=s),this.districtCode(r.code),this.districtName(r.site),this.phase(s),this.wave(t.wave),this.time(Math.max(0,Math.ceil(t.timer))),this.dashboard.draw(t),Ue(this.skip,s!=="prep"),Ue(this.bench,s!=="prep"),this.drawRepair(t),this.drawChain(t),this.drawObjectives(t.map.objectives),this.drawTools(t,n),this.drawBulletins(t,e)}drawRepair(t){const e=t.phase==="prep"&&t.player.hp>0&&t.mechRepairHealth>0;Ue(this.repair,!e);const n=!e||!t.canRepairMech;if(this.repair.disabled!==n&&(this.repair.disabled=n),!e)return;const s=Math.ceil(t.mechRepairHealth),r=li.price,a=t.canRepairMech?`+${s} HP · ${r} CP`:`Need ${r} CP`;_n(this.repairQuote,a);const o=`Repair mech: restore ${s} HP for ${r} CP`;this.repair.title!==o&&(this.repair.title=o)}drawChain(t){const e=t.streak,n=e?.badge;if(t.phase!=="combat"||!e||!n){Ue(this.chain,!0);return}this.chainCount(e.count),this.chainLabel(n);const s=e.count>=16?"3":e.count>=6?"2":"1";this.chain.dataset.tier!==s&&(this.chain.dataset.tier=s);const r=Math.round(e.progress*100);this.chainProgress!==r&&(this.chainProgress=r,this.chain.style.setProperty("--chain",String(r/100))),Ue(this.chain,!1)}drawObjectives(t){this.trackedObjectives!==t&&(this.trackedObjectives=t,this.objectives.replaceChildren(),this.gauges=t.map(({name:e})=>Ym(this.objectives,e)));for(let e=0;e<t.length;e++){const{hp:n,capacity:s}=t[e],r=this.gauges[e],{row:a,value:o,bar:c}=r,l=Math.max(0,Math.ceil(n));if(r.shown===l&&c.max===s)continue;r.shown=l;const h=l===0?"lost":l<=s*.25?"low":"intact";a.dataset.state!==h&&(a.dataset.state=h),_n(o,l?String(l):"Lost"),Gm(c,l,s)}}drawTools(t,e){const n=t.phase==="prep";Ue(this.build,!n),this.build.dataset.placement!==e.state&&(this.build.dataset.placement=e.state);const s=e.preview?e.preview.valid?"valid":"blocked":"none";this.build.dataset.preview!==s&&(this.build.dataset.preview=s);const r=String(e.suggestions.length);this.build.dataset.options!==r&&(this.build.dataset.options=r),this.hint(e.hint);for(const{choice:a,kind:o,cost:c}of this.tools){const l=o===t.build,h=!n||!l&&t.points<c;a.disabled!==h&&(a.disabled=h),io(a,l)}}drawBulletins(t,e){const{interaction:n,notice:s}=t;if(n){const c=Wc();this.interactionLabel(Xr(n.label)),Ue(this.interactionKey,c||n.kind==="refill")}Ue(this.interaction,!n);const r=Xm(t);_n(this.warning,r),Ue(this.warning,!r);const a=t.phase==="prep"?to[t.wave]:void 0;a&&this.policyText(a),Ue(this.policy,!a);const o=s&&s.text!==a&&(!s.subtitle||e);o&&(this.noticeSpeaker(s.speaker),this.noticeText(Xr(s.text))),Ue(this.notice,!o)}}function Eu(i,t,e){const n=Xt(i),s=Xt(`${i}-value`),r=()=>_n(s,Hm(n.valueAsNumber));n.valueAsNumber=t,r(),n.addEventListener("input",()=>{r();const a=n.valueAsNumber;e(i==="volume"?{volume:a}:{sensitivity:a})})}function $m(i,t){Eu("volume",i.volume,t),Eu("sensitivity",i.sensitivity,t);const e=Xt("graphics-quality");e.value=i.graphics,e.addEventListener("change",()=>t({graphics:vf(e.value)}));const n=Xt("reduce-effects");n.checked=i.reduced,document.documentElement.dataset.reduced=String(n.checked),n.addEventListener("change",()=>{document.documentElement.dataset.reduced=String(n.checked),t({reduced:n.checked})});const s=Xt("subtitles");s.checked=i.subtitles,s.addEventListener("change",()=>t({subtitles:s.checked}))}class jm{answer=Xt("answer");forecast=Me("clanker-forecast");grant=Xt("clanker-grant");selected=null;constructor(t){const e=Xt("questions");for(const{question:n,answer:s}of Qp){const r=ch(e);r.textContent=n,r.setAttribute("aria-pressed","false"),r.addEventListener("click",()=>this.reply(r,s))}Ze("close-helper",t)}reset({forecast:t,notice:e}){this.selected&&io(this.selected,!1),this.selected=null,_n(this.answer,"Choose a question to get field advice."),this.forecast(t),e?.grant&&_n(this.grant,e.text),Ue(this.grant,!e?.grant)}reply(t,e){this.selected!==t&&(this.selected&&io(this.selected,!1),this.selected=t,io(t,!0),_n(this.answer,Xr(e)))}}class Km{total=Me("score-total",Tn);wavePoints=Me("score-waves",Tn);clean=Me("score-clean",Tn);defense=Me("score-defense",Tn);efficiency=Me("score-efficiency",Tn);chain=Me("score-chain",Tn);waves=Me("record-waves",Tn);disabled=Me("record-disabled",Tn);longest=Me("record-chain",Tn);water=Me("record-liters",t=>`${Tn(t)} L`);title=Me("summary-title");caption=Me("summary-caption");draw(t){const{score:e}=t;this.title(t.evicted?"YOU HAVE BEEN EVICTED":"EMERGENCY EVACUATION"),this.caption(t.evicted?"Shift complete. The city has rezoned the block. Your lease was outside the context window.":"The work order closed before the shift was complete."),this.total(e.total),this.wavePoints(e.waves),this.clean(e.clean),this.defense(e.defense),this.efficiency(e.efficiency),this.chain(e.chain),this.waves(t.completed),this.disabled(t.disabled),this.longest(t.streak?.best??0),this.water(t.liters)}}function Jm(i,t,e,n){return i?i.phase==="summary"?"summary":i.phase==="defeat"?"evacuation":i.phase==="eviction"?"stamp":t||(e?"helper":i.phase==="upgrade"?"upgrade":"field"):n?"settings":"dispatch"}function Qm(i){const t=Xt("upgrade-service");t.append(Xt("mech-service").content.cloneNode(!0));const e=t.querySelector("[data-mech-service-status]"),n=t.querySelector("[data-mech-repair]");return e.id="upgrade-repair-status",n.setAttribute("aria-describedby",e.id),n.addEventListener("click",()=>i.repairMech("upgrade")),s=>{const r=Math.floor(s.player.hp),a=Math.ceil(s.mechRepairHealth),o=a===0;_n(e,`${r}/${li.maxHealth} HP · ${s.points} CP available`),_n(n,o?"Full health":`+${a} HP · ${li.price} CP`),n.disabled!==!s.canRepairMech&&(!s.canRepairMech&&document.activeElement===n&&e.focus({preventScroll:!0}),n.disabled=!s.canRepairMech);const c=o?"Mech at full health":`Repair mech: restore ${a} HP for ${li.price} CP`;n.getAttribute("aria-label")!==c&&n.setAttribute("aria-label",c)}}class tg{constructor(t,e,n){this.actions=t,this.settings=e,this.field=new Zm(t,n),this.controlsHelp=new Yp(()=>this.street.focus({preventScroll:!0})),this.clanker=new jm(t.closeHelper),this.mechService=Qm(t),$m(e,t.settings),Ze("start-run",()=>t.start(!1)),Ze("start-short",()=>t.start(!0)),Ze("open-settings",()=>this.configure(!0)),Ze("settings-back",()=>this.configure(!1)),Ze("resume-game",t.resume),Ze("close-bench",t.resume),Ze("pause-restart",t.restart),Ze("pause-menu",t.menu),Ze("evacuation-restart",t.restart),Ze("summary-restart",t.restart),Ze("summary-menu",t.menu),document.addEventListener("keydown",s=>this.modalKeys(s))}actions;settings;dispatch=Xt("dispatch");hud=Xt("hud");street=document.getElementById("street");cover=Xt("cover");overlays={settings:Xt("settings"),bench:Xt("bench"),helper:Xt("helper"),upgrade:Xt("upgrade"),stamp:Xt("stamp"),evacuation:Xt("evacuation"),summary:Xt("summary")};field;controlsHelp;clanker;mechService;report=new Km;menuBest=Me("menu-best",Tn);summaryBest=Me("summary-best",Tn);surface="dispatch";configuring=!1;draw(t,e,n,s,r){const a=Jm(t,e,n,this.configuring);this.controlsHelp.drawSpawn(t,a==="field"),t||this.menuBest(s);const o=a!==this.surface;if(a==="summary"&&t?(o&&this.report.draw(t),this.summaryBest(s)):t&&(a==="field"||o)&&this.field.draw(t,this.settings.subtitles,r),t&&a==="stamp"){const c=String(t.stamp>=.4);this.cover.dataset.departing!==c&&(this.cover.dataset.departing=c)}o&&(a==="settings"&&this.drawSettings(!!t),t&&a==="helper"&&this.clanker.reset(t),t&&a==="upgrade"&&this.drawUpgrade(t)),t&&a==="upgrade"&&this.mechService(t),this.show(a,!!t)}configure(t){this.configuring=t,t&&this.drawSettings(!1),this.show(t?"settings":"dispatch",!1)}drawSettings(t){this.controlsHelp.drawPause(t),_n(Xt("settings-title"),t?"Shift paused":"Settings"),_n(Xt("settings-caption"),"Adjust audio, aim, effects and subtitles."),Ue(Xt("settings-back"),t),Ue(Xt("resume-game"),!t),Ue(Xt("pause-restart"),!t),Ue(Xt("pause-menu"),!t)}drawUpgrade(t){_n(Xt("upgrade-caption"),`Wave ${t.wave} cleared. Pick one to continue.`);const e=Xt("upgrade-choices");e.replaceChildren();for(const[n,s]of t.choices.entries())this.mountUpgrade(e,t,s,n)}mountUpgrade(t,e,n,s){const r=Wr[n],a=ch(t,"upgrade-choice"),o=String(s+1);a.setAttribute("aria-keyshortcuts",o),gf(a,n),qn(a,"strong",r.name),qn(a,"span",r.description,"upgrade-description");const c=qn(a,"span",`Level ${e.levels[n]+1}/3`,"upgrade-level");qn(c,"kbd",o).setAttribute("aria-hidden","true"),a.addEventListener("click",()=>this.actions.upgrade(n))}show(t,e){const n=t!=="dispatch"&&t!=="field";if(Ue(this.dispatch,e),Ue(this.hud,!e||t==="summary"||t==="stamp"||t==="evacuation"),t===this.surface)return;const s=this.surface;this.surface=t,this.dispatch.inert=n,this.hud.inert=n,this.street.inert=n,Ue(this.cover,!n),this.cover.dataset.surface=t;for(const[r,a]of Object.entries(this.overlays))Ue(a,r!==t);n?this.overlays[t].querySelector("h2")?.focus({preventScroll:!0}):t==="field"?this.street.focus({preventScroll:!0}):Xt(s==="settings"?"open-settings":"game-title").focus({preventScroll:!0})}modalKeys(t){if(this.cover.hidden)return;if(t.key==="Escape"&&this.configuring){this.configure(!1);return}if(t.key!=="Tab")return;const e="button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], details > summary",n=this.cover.querySelector(":scope > :not([hidden])"),s=Array.from(n?.querySelectorAll(e)??[]).filter(c=>c.getClientRects().length>0);if(!s.length){t.preventDefault();return}const r=s[0],a=s[s.length-1],o=document.activeElement;o&&s.includes(o)&&o!==(t.shiftKey?r:a)||(t.preventDefault(),(t.shiftKey?a:r).focus())}}const eg=`<svg xmlns="http://www.w3.org/2000/svg" id="dashboard-art" width="1312" height="291" viewBox="64 43 1312 291" role="group" aria-labelledby="dashboard-title desktop-hud-description">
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
    <g id="gadget-dock">
      <!-- The backing only extends under columns that have earned gadgets. -->
      <path id="dash-gadget-upper" class="dash-back dash-wing" d="M1041 185L1089 163H1148L1157 172V209H1041Z"/>
      <path id="dash-gadget-upper-extension" class="dash-back dash-wing" d="M1129 163H1211L1221 173V209H1129Z"/>
      <path id="dash-gadget-lower" class="dash-back dash-wing" d="M1041 207H1157V244L1147 254H1089L1041 238Z"/>
      <path id="dash-gadget-lower-extension" class="dash-back dash-wing" d="M1129 207H1221V244L1211 254H1129Z"/>
      <path id="dash-gadget-third" class="dash-back dash-wing" d="M1056 251H1157V290L1147 300H1089L1056 284Z"/>
      <path id="dash-gadget-third-extension" class="dash-back dash-wing" d="M1129 251H1221V290L1211 300H1129Z"/>
      <path id="dash-gadget-fourth" class="dash-back dash-wing" d="M1056 297H1157V336L1147 346H1089L1056 330Z"/>
      <path id="dash-gadget-fourth-extension" class="dash-back dash-wing" d="M1129 297H1221V336L1211 346H1129Z"/>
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
      <g id="gadget-row-3" class="dash-wing dash-gadget-row" transform="translate(1083 260)">
        <g id="gadget-5" class="dash-gadget" data-empty="true">
          <title id="dash-gadget-title-5">Empty gadget slot</title>
          <use href="#dash-gadget-back" class="dash-module"/>
          <use id="dash-gadget-icon-5" x="10" y="4" width="26" height="26" class="dash-gadget-sign"/>
          <text id="dash-gadget-rank-5" x="50" y="23" font-size="17" text-anchor="middle"/>
        </g>
        <g id="gadget-6" class="dash-gadget" data-empty="true" transform="translate(64 0)">
          <title id="dash-gadget-title-6">Empty gadget slot</title>
          <use href="#dash-gadget-back" class="dash-module"/>
          <use id="dash-gadget-icon-6" x="10" y="4" width="26" height="26" class="dash-gadget-sign"/>
          <text id="dash-gadget-rank-6" x="50" y="23" font-size="17" text-anchor="middle"/>
        </g>
      </g>
      <g id="gadget-row-4" class="dash-wing dash-gadget-row" transform="translate(1083 306)">
        <g id="gadget-7" class="dash-gadget" data-empty="true">
          <title id="dash-gadget-title-7">Empty gadget slot</title>
          <use href="#dash-gadget-back" class="dash-module"/>
          <use id="dash-gadget-icon-7" x="10" y="4" width="26" height="26" class="dash-gadget-sign"/>
          <text id="dash-gadget-rank-7" x="50" y="23" font-size="17" text-anchor="middle"/>
        </g>
        <g id="gadget-8" class="dash-gadget" data-empty="true" transform="translate(64 0)">
          <title id="dash-gadget-title-8">Empty gadget slot</title>
          <use href="#dash-gadget-back" class="dash-module"/>
          <use id="dash-gadget-icon-8" x="10" y="4" width="26" height="26" class="dash-gadget-sign"/>
          <text id="dash-gadget-rank-8" x="50" y="23" font-size="17" text-anchor="middle"/>
        </g>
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
`,Pf=["rotor","ring","echo","rust","kickturn","bumper","gate","coil","magnet"],Lf=["width","reach","force","tank","refill","recycle","reserve"],Xc=8,ng=[...Pf,"wing","surge","basin",...Lf];function ig({survivors:i,levels:t}){const e=[];if(i)for(const n of Pf){const s=i.rank[n];if(!s)continue;let r=n;if(n==="rotor"&&i.wing&&(r="wing"),n==="ring"&&i.surge&&(r="surge"),n==="ring"&&i.basin&&(r="basin"),e.push({id:r,name:Gc[r][0],rank:n==="kickturn"?s+1:s,evolved:r!==n}),e.length===Xc)return e}for(const n of Lf){const s=t[n];if(s&&(e.push({id:n,name:Wr[n].name,rank:s,evolved:!1}),e.length===Xc))break}return e}const sg={narrow:"M12 12H34",triple:"M12 12H35M12 10L32 4M12 14L32 20",wide:"M12 12H34M12 9L29 2M12 15L29 22",rotary:"M12 9C20 0 25 21 34 10M12 15C20 24 25 3 34 14",hammer:"M12 12H19M24 12H31M12 9H19M12 15H19"},rg=i=>Math.min(1,Math.max(0,i)),wn=(i,t)=>{i.textContent!==t&&(i.textContent=t)},ze=(i,t,e)=>{i.getAttribute(t)!==e&&i.setAttribute(t,e)};class ag{root=document.getElementById("dashboard");items=new Map;reduced=matchMedia("(prefers-reduced-motion: reduce)");art;switcher=document.querySelector("#swap-nozzle");switchHome=document.getElementById("dashboard-switch-home");visibleSize=matchMedia("(min-width: 1030px) and (min-height: 610px)");water=document.querySelector("#water-meter");health=document.querySelector("#health-meter");pointReadout=document.getElementById("civic-points");pressure=document.getElementById("structural-pressure");gadgets;pulse;pulseReadout=document.getElementById("pulse-status");previous={water:-1,hp:-1,pulse:-1,points:-1,pressure:-1,reserves:-1,reserveLimit:-1};lastHP=100;previousPlayer;item(t){return this.items.get(t)}constructor(t){this.root.insertAdjacentHTML("afterbegin",eg),this.art=this.root.querySelector("svg");for(const n of this.art.querySelectorAll("[id]"))this.items.set(n.id,n);const e=this.art.querySelector("defs");for(const n of ng){const s=document.createElementNS("http://www.w3.org/2000/svg","symbol");s.id=`dash-part-${n}`,s.setAttribute("viewBox","0 0 32 32");const r=document.createElementNS(s.namespaceURI,"path");r.setAttribute("d",qp(n)),r.setAttribute("stroke","currentColor"),r.setAttribute("stroke-width","2.4"),r.setAttribute("stroke-linecap","round"),r.setAttribute("stroke-linejoin","round"),r.setAttribute("fill","none"),s.append(r),e.append(s)}this.pulse=this.installButton("dash-pulse-mount","dash-fire-pulse","Fire water pulse",t),this.pulse.setAttribute("aria-keyshortcuts","Space"),this.visibleSize.addEventListener("change",this.layout),new MutationObserver(this.layout).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),this.layout()}installButton(t,e,n,s){const r=document.createElement("button");return r.type="button",r.id=e,r.className="dash-hit",r.setAttribute("aria-label",n),r.title=n,r.addEventListener("click",s),this.item(t).append(r),r}layout=()=>{const t=this.visibleSize.matches&&!document.documentElement.classList.contains("touch-play"),e=document.getElementById("hud");e.dataset.dashboard!==(t?"wide":"compact")&&(e.dataset.dashboard=t?"wide":"compact",this.art.setAttribute("viewBox",t?"64 43 1312 291":"336 104 768 224"),this.art.setAttribute("width",t?"1312":"768"),this.art.setAttribute("height",t?"291":"224"),(t?this.item("dash-nozzle-mount"):this.switchHome).append(this.switcher))};nozzlePair(t){for(const e of[0,1]){wn(this.item(`dash-nozzle-${e}`),ai[t.slots[e]].label.toUpperCase());const n=t.mutators[e];wn(this.item(`dash-mod-${e}`),n==="bank"?"↗":n==="saver"?"S":""),ze(this.item(`nozzle-${e+1}`),"data-active",String(e===t.active)),ze(this.item(`dash-jet-${e}`),"d",sg[t.slots[e]])}}liquid(t,e){const n=t==="water"?450:990,s=e===0?301:Math.round(294-96*e),r=t==="water"?`M${n-98} ${s+2}Q${n-43} ${s-7} ${n} ${s}T${n+98} ${s-2}`:`M${n-98} ${s}H${n+98}`;ze(this.item(`${t}-liquid`),"d",`${r}V311H${n-98}Z`);const a=this.item(`${t}-sweep`);ze(a,"stroke-dashoffset",String(100-Math.round(e*100))),ze(a,"opacity",e>0?"1":"0")}draw(t){const{player:e}=t,n=Math.max(0,Math.min(e.tank,Math.ceil(e.water))),s=Math.max(0,Math.min(100,Math.ceil(e.hp)));this.water.max!==e.tank&&(this.water.max=e.tank),this.water.value!==n&&(this.water.value=n),this.health.value!==s&&(this.health.value=s);const r=Math.round(100*n/e.tank);wn(this.item("water-value"),String(n)),r!==this.previous.water&&(this.liquid("water",r/100),this.previous.water=r),s!==this.previous.hp&&(this.liquid("health",s/100),wn(this.item("health-value"),String(s)),this.previous.hp=s);const a=t.kickturnsRemaining??1;wn(this.item("dash-kickturns"),`TURN ${a===1/0?"∞":a}`);const o=this.item("water");ze(o,"data-pressure",e.thrusting?e.spraying?"dual":"jet":e.spraying&&n?"hose":"idle"),ze(o,"data-jet",e.thrusting?"thrust":e.gliding?"coast":n?"ready":"dry"),ze(o,"data-low",String(r<=20));const c=this.item("health");ze(c,"data-low",String(s<=28)),this.previousPlayer===e&&this.lastHP>s&&document.documentElement.dataset.reduced!=="true"&&!this.reduced.matches&&c.animate([{opacity:.74},{opacity:1}],{duration:175}),this.previousPlayer=e,this.lastHP=s;const l=Math.floor(t.points);l!==this.previous.points&&(wn(this.item("dash-points-value"),String(l)),wn(this.pointReadout,String(l)),this.previous.points=l);const h=Math.round(t.pressure*10);h!==this.previous.pressure&&(wn(this.pressure,(h/10).toFixed(1)),this.previous.pressure=h);const u=t.emergencyTanks??0,d=t.emergencyTankLimit??Ki.limit,f=this.item("dash-reserve-segments");if(d!==this.previous.reserveLimit){for(;f.children.length>d;)f.lastElementChild.remove();for(;f.children.length<d;){const M=document.createElementNS(f.namespaceURI,"use");M.setAttribute("href","#dash-reserve-bottle"),f.append(M)}const m=Ki.limit*22/d,p=Math.min(1,(m-4)/14);for(const[M,v]of Array.from(f.children).entries())ze(v,"x","0"),ze(v,"transform",`translate(${364+M*m} 0) scale(${p} 1)`)}if(u!==this.previous.reserves||d!==this.previous.reserveLimit){wn(this.item("dash-reserve-value"),`${u}/${d}`);for(let m=0;m<f.children.length;m++)ze(f.children[m],"data-filled",String(m<u));this.previous.reserves=u,this.previous.reserveLimit=d}const g=Math.round(rg(1-e.pulseCooldown/Cf)*100);g!==this.previous.pulse&&(ze(this.item("dash-pulse-level"),"width",String(262*g/100)),this.previous.pulse=g);const x=e.pulseCooldown>0?`${Math.ceil(e.pulseCooldown)}s`:e.water<Vc?"DRY":"READY";wn(this.pulseReadout,x),ze(this.item("dash-pulse"),"data-state",x==="READY"?"ready":x==="DRY"?"dry":"cooldown"),this.pulse.disabled=t.phase!=="combat"||x!=="READY",this.drawGadgets(t)}drawGadgets(t){const e=ig(t);for(let n=0;n<Xc;n++){const s=e[n],r=this.gadgets?.[n];if(this.gadgets&&r?.id===s?.id&&r?.rank===s?.rank)continue;const a=n+1,o=this.item(`gadget-${a}`),c=this.item(`dash-gadget-icon-${a}`);ze(o,"data-empty",String(!s)),ze(o,"data-kind",s?.id??""),ze(o,"data-evolved",String(s?.evolved??!1)),s?ze(c,"href",`#dash-part-${s.id}`):c.removeAttribute("href"),wn(this.item(`dash-gadget-rank-${a}`),s?String(s.rank):"");const l=s?`${s.name}, rank ${s.rank}${s.evolved?", evolved":""}`:"Empty gadget slot";wn(this.item(`dash-gadget-title-${a}`),l),ze(o,"aria-label",l)}this.gadgets=e}}class og{meter=document.createElement("div");constructor(t){this.meter.id="burst-charge",this.meter.hidden=!0,t.append(this.meter)}draw(t,e){const n=this.meter;if(!t){n.hidden||(n.hidden=!0);return}n.hidden=!1;const s=t.water<zr?"dry":t.burstCharge===1?"ready":"charging";n.dataset.state!==s&&(n.dataset.state=s,n.textContent=s==="dry"?`Need ${zr} L`:s==="ready"?"Release!":"Charging"),n.style.setProperty("--charge",String(t.burstCharge)),n.style.left=e?`${Math.max(58,Math.min(innerWidth-58,e.x))}px`:"50%",n.style.top=e?`${e.z+(e.z>innerHeight-60?-30:30)}px`:"60%"}}const kf=18,Tu=(i,t)=>i&&Math.floor(i.x)===Math.floor(t.x)&&Math.floor(i.z)===Math.floor(t.z);class cg{constructor(t=!1){this.explicit=t}explicit;focus=null;failed=null;nearby=[];pending=[];version={game:null,player:se,tool:"",points:-1};reset(){this.focus=null,this.failed=null,this.version.game=null}hover(t){(!t||!Tu(this.focus,t))&&(this.failed=null),this.focus=t}tap(t,e){return!t.build||t.phase!=="prep"?!1:!this.explicit&&Tu(this.focus,e)?this.attempt(t,e):(this.focus=e,this.failed=null,!1)}confirm(t){return this.focus!==null&&this.attempt(t,this.focus)}attempt(t,e){return!t.build||t.phase!=="prep"?!1:(this.focus=e,t.place(e,!1)?(this.failed=null,this.focus=null,this.version.game=null,!0):(this.failed=t.points<ci[t.build].cost?"costly":"invalid",!1))}draw(t,e){if(!t?.build||t.phase!=="prep")return{hint:this.explicit?"Choose gear":"Pick something to build.",state:"choose",preview:null,suggestions:[]};const n=Nt(t.player.x,t.player.z),s=this.version;if(s.game!==t||s.player!==n||s.tool!==t.build||s.points!==t.points){this.version={game:t,player:n,tool:t.build,points:t.points},this.nearby=[],this.pending=[];const h=Math.floor(t.player.x)+.5,u=Math.floor(t.player.z)+.5;for(let d=-4;d<=4;d++)for(let f=-4;f<=4;f++){if(Math.max(Math.abs(f),Math.abs(d))<2||f*f+d*d>21)continue;const x=Nt(h+f,u+d),m=t.map.tiles[x];m&&!m.solid&&!m.claimed&&this.pending.push(m)}this.pending.sort((d,f)=>Au(d,h,u)-Au(f,h,u))}const r=this.explicit?8:kf;if(t.points>=ci[t.build].cost)for(let h=0;h<3&&this.nearby.length<r&&this.pending.length;h++){const u=this.pending.shift();t.placementAt(u)?.valid&&this.nearby.push(u)}const a=this.focus??this.nearby[0],o=a?t.placementAt(a):null;if(this.failed)return{hint:this.failed==="costly"?"Not enough civic points.":"This tile is unavailable.",state:this.failed,preview:o,suggestions:this.nearby};const c=e&&!!this.focus;return{hint:this.explicit?e?c?ci[t.build].name:"Tap a tile to preview":"Click a tile to place":e?c?"Tap again to place, or pick another tile.":"Tap a tile to preview.":"Move to preview, click to place.",state:c?"confirm":"ready",preview:o,suggestions:this.nearby}}}function Au(i,t,e){return(i.x-t)**2+(i.z-e)**2}const qr=22050,Cu=60/156/4,If=16,or=Math.PI*2,lg=[38,38,41,39,38,43,41,37,46,43,38,39,38,38,41,37],hg=["100.0.00.1000.0.","0.001..00.001.0.","1...0.001..0.00.","000.1...0.0.1..."],ug=["1.....0.1...0.0.","1...1.....0.00.."];function dg(i){for(let t=0;t<If;t++){const e=t>=8&&t<12,n=e?ug[t%2]:hg[t%4],s=lg[t];for(let r=0;r<16;r++){const a=t*16+r;if(n[r]!=="."){const o=n[r]==="1",c=o?s:38;i(a,o?"chord":"chug",c,o?.26:r%2?.17:.22),i(a,"bass",c-12,o?.2:.15)}if(r===0||r===8||!e&&(r===6||t%2&&r===11)?i(a,"kick",0,.39):(r===1||r===7||r===9||t%2&&r>=13)&&i(a,"kick",0,.28,!0),(e?r===8:r===4||r===12)?i(a,"snare",0,.3):t%4===3&&r>=13&&i(a,"snare",0,.1+(r-13)*.055),r%2||i(a,"hat",0,r%4?.055:.09),r===0&&(t%4===0||t===15)&&i(a,"crash",0,.16),[0,6,10].includes(r)){const o=s+12+(r===6?7:r===10?t%2?3:10:0);i(a,"lead",o,e?.105:.08,!e)}}}}const fg={chug:.079,chord:.31,bass:.14,kick:.17,snare:.17,hat:.064,crash:.55,lead:.22};function pg(i,t){const e=new Float32Array(Math.round(fg[i]*qr)),n=or*440*2**((t-69)/12);let s=113,r=0,a=0,o=0;for(let c=0;c<e.length;c++){const l=c/qr,h=n*l;s=Math.imul(s,1664525)+1013904223>>>0;const u=s/2147483648-1,d=(u-r)*.5;r=u;let f=0;switch(i){case"chord":case"chug":{const g=i==="chug",m=Math.sin(h)+.72*Math.sin(1.498*h)+.42*Math.sin(2.008*h)+.27*Math.sin(3*h)+.24*d*Math.exp(-l*180);a+=(Math.tanh(3.2*m)-a)*(g?.25:.42),o+=(a-o)*.014,f=(a-.6*o)*Math.exp(-l*(g?33:6));break}case"bass":f=(.85*Math.sin(h)+.28*Math.sin(2*h))*Math.exp(-l*11);break;case"kick":f=Math.sin(or*(47*l+2.4*(1-Math.exp(-l*65))))*Math.exp(-l*23)+d*.27*Math.exp(-l*260);break;case"snare":f=(.42*Math.sin(or*183*l)+.22*Math.sin(or*339*l))*Math.exp(-l*39)+u*.8*Math.exp(-l*26);break;case"hat":case"crash":f=(d+.16*Math.sin(25313*l)*Math.sin(33131*l))*Math.exp(-l*(i==="hat"?64:7));break;case"lead":{const g=h+.17*Math.sin(or*5.5*l);f=(Math.sin(g)+.28*Math.sin(3*g))*Math.exp(-l*7);break}}e[c]=f*Math.min(1,c/30,(e.length-1-c)/90)}return e}function mg(){const i=Math.round(If*16*Cu*qr),t=new Float32Array(i),e=new Float32Array(i),n=new Map;return dg((s,r,a,o,c)=>{const l=`${r}:${a}`;let h=n.get(l);h||(h=pg(r,a),n.set(l,h));const u=c?e:t,d=Math.round(s*Cu*qr);for(let f=0;f<h.length;f++)u[(d+f)%i]+=h[f]*o*.78}),{main:t,battle:e}}function gg(i){const{main:t,battle:e}=mg();return[t,e].map(n=>{const s=i.createBuffer(1,n.length,qr);return s.getChannelData(0).set(n),s})}const xg={calm:[],game:[]};class vg{constructor(t,e,n=Math.random){this.audio=t,this.tracks=e,this.random=n,t.preload="none",t.addEventListener("ended",()=>{t.ended&&this.advance(!0)}),t.addEventListener("loadedmetadata",()=>{!this.restoring||!this.cue||!t.readyState||(t.currentTime=this.cursor[this.cue].seconds,this.restoring=!1,this.retry())}),t.addEventListener("error",()=>{t.error&&this.failed()})}audio;tracks;random;cue;active=!1;current="";generation=0;pending=!1;skip=new Set;cursor={calm:{order:[],index:0,seconds:0,lastFinished:""},game:{order:[],index:0,seconds:0,lastFinished:""}};restoring=!1;select(t,e){const n=this.active!==e;return this.active=e,this.cue!==t?(this.cue&&this.current&&!this.restoring&&!this.audio.seeking&&(this.cursor[this.cue].seconds=this.audio.currentTime),this.cue=t,this.loadTrack()):n&&(e?this.retry():(this.generation++,this.pending=!1,this.audio.pause())),!!this.current}retry(){if(!this.active||!this.current||this.restoring||this.pending||!this.audio.paused)return;this.pending=!0;const t=this.generation;this.audio.play().catch(e=>{if(t!==this.generation)return;const n=e instanceof DOMException?e.name:"";n!=="AbortError"&&n!=="NotAllowedError"&&this.failed()}).finally(()=>{t===this.generation&&(this.pending=!1)})}failed(){this.current&&(this.skip.add(this.current),this.advance())}advance(t=!1){if(!this.cue||!this.current)return;const e=this.cursor[this.cue];t&&(e.lastFinished=this.current),e.index++,e.seconds=0,this.loadTrack()}reshuffle(t){for(let e=t.length-1;e>0;e--){const n=Math.floor(this.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}loadTrack(){this.restoring=!1,this.generation++,this.pending=!1,this.audio.pause();const t=this.cue;if(!t)return;const e=[...new Set(this.tracks[t])].filter(s=>!this.skip.has(s));if(!e.length){this.current="",this.audio.getAttribute("src")&&(this.audio.removeAttribute("src"),this.audio.load());return}const n=this.cursor[t];for(;n.index<n.order.length&&this.skip.has(n.order[n.index]);)n.index++,n.seconds=0;if(n.index>=n.order.length&&(n.order=this.reshuffle(e),n.index=0,n.seconds=0),n.order[n.index]===n.lastFinished){const s=n.order.flatMap((r,a)=>a>n.index&&!this.skip.has(r)?[a]:[]);if(s.length){const r=s[Math.floor(this.random()*s.length)];[n.order[n.index],n.order[r]]=[n.order[r],n.order[n.index]]}}this.current=n.order[n.index],this.restoring=n.seconds>0,this.audio.preload=this.restoring?"metadata":"none",this.audio.loop=e.length===1,this.audio.src=this.current,this.restoring?this.audio.load():this.retry()}}const _g={airdrop:[142,31,.48,.38,"triangle"],"landing-ramp":[112,42,.21,.24,"triangle"],volley:[311,99,.28,.16,"sawtooth"],glide:[92,178,.19,.19,"triangle"],ram:[156,58,.16,.25,"square"],burst:[170,55,.28,.31,"triangle"],counterjet:[320,1060,.19,.17,"triangle"],echo:[760,205,.24,.085,"sine"],pulse:[410,89,.43,.29,"sine"],shutdown:[260,37,.29,.25,"square"],sludge:[116,37,.29,.17,"triangle"],hit:[93,46,.18,.22,"triangle"],refill:[630,880,.11,.055,"sine"],build:[198,380,.16,.18,"triangle"],claim:[144,48,.31,.24,"sawtooth"],wave:[385,550,.32,.18,"triangle"],upgrade:[490,790,.3,.16,"sine"],stamp:[64,32,.63,.38,"triangle"],defeat:[240,46,.55,.23,"triangle"]};function Mg(i){let t=0;for(const e of i)e.kind==="shutdown"&&(t=Math.max(t,e.streak??0));return t>=20?2:t>=10?1:0}class yg{constructor(t=xg){if(this.tracks=t,typeof document>"u"||!(t.calm.length||t.game.length))return;const e=()=>{this.unlock(),document.removeEventListener("pointerup",e),document.removeEventListener("keydown",e)};document.addEventListener("pointerup",e,{once:!0}),document.addEventListener("keydown",e,{once:!0})}tracks;context;output;hose;hiss;thruster;lastThrust=!1;music;opus;cue="calm";battle;lastBattle=0;playingMusic=!1;lastVolume=0;lastPressure=0;zapNoise;lastZap=-1/0;heard=new Set;unlock(){this.context||this.setup(),this.context?.state==="suspended"&&this.context.resume().catch(()=>{}),this.syncMusic(),this.opus?.retry()}render(t,e,n,s,r,a=0,o=!1){this.cue=r;const c=this.context;if(!c||!this.hose||!this.output||!this.hiss)return;const l=c.currentTime;s!==this.lastVolume&&(this.lastVolume=s,this.output.gain.setTargetAtTime(s*.48,l,.025)),this.syncMusic();const h=r==="game"?Math.min(1,Math.max(0,(a-5)/22)):0;h!==this.lastBattle&&(this.lastBattle=h,this.battle?.gain.setTargetAtTime(h,l,.4));const u=e?n>.18?1:.4:0;u!==this.lastPressure&&(this.lastPressure=u,this.hose.gain.setTargetAtTime(u*.29,l,.04),this.hiss.frequency.setTargetAtTime(u===1?1700:680,l,.08));const d=o&&!document.hidden;if(d!==this.lastThrust&&(this.lastThrust=d,this.thruster?.gain.setTargetAtTime(d?.29:0,l,d?.045:.072)),s===0||!t.length)return;const f=Mg(t);f&&!document.hidden&&l-this.lastZap>=.145&&this.zapNoise&&(this.lastZap=l,this.streakZap(c,this.output,this.zapNoise,f));const g=this.heard;g.clear();for(const{kind:x,strength:m}of t)x==="splash"||x==="spray"||g.has(x)||(g.add(x),x==="flyover"?this.flyover(c,this.output,m??1.65):x==="foghorn"?this.foghorn(c,this.output):this.note(c,this.output,_g[x]))}streakZap(t,e,n,s){const r=t.currentTime,a=s===2?.46:.28,o=t.createBufferSource();o.buffer=n;const c=t.createBiquadFilter();c.type="bandpass",c.Q.value=.85,c.frequency.setValueAtTime(s===2?2850:2400,r),c.frequency.exponentialRampToValueAtTime(1100,r+.075),c.frequency.exponentialRampToValueAtTime(1850,r+a);const l=t.createGain();l.gain.setValueAtTime(.001,r),l.gain.linearRampToValueAtTime(s===2?.36:.245,r+.006),l.gain.exponentialRampToValueAtTime(.044,r+.05),l.gain.linearRampToValueAtTime(s===2?.24:.13,r+.068),l.gain.exponentialRampToValueAtTime(.033,r+.13),s===2&&(l.gain.linearRampToValueAtTime(.15,r+.154),l.gain.exponentialRampToValueAtTime(.027,r+.19)),l.gain.exponentialRampToValueAtTime(.001,r+a),o.connect(c).connect(l).connect(e),o.onended=()=>{o.disconnect(),c.disconnect(),l.disconnect()},o.start(r,.17),o.stop(r+a)}syncMusic(){if(!this.context)return;const t=!document.hidden,e=this.opus?.select(this.cue,t);this.playMusic(t&&!e)}playMusic(t){t===this.playingMusic||!this.music||!this.context||(this.playingMusic=t,this.music.gain.setTargetAtTime(Number(t),this.context.currentTime,.06))}setup(){if(typeof AudioContext>"u")return;const t=new AudioContext,e=t.createGain();if(e.gain.value=0,e.connect(t.destination),typeof Audio<"u"&&(this.tracks.calm.length||this.tracks.game.length)){const g=new Audio,x=t.createGain();x.gain.value=.72,t.createMediaElementSource(g).connect(x).connect(e),this.opus=new vg(g,this.tracks)}const n=t.createBiquadFilter();n.type="bandpass",n.Q.value=.83;const s=t.createGain();s.gain.value=0,n.connect(s).connect(e);const r=t.createBufferSource(),a=t.createBuffer(1,t.sampleRate,t.sampleRate),o=a.getChannelData(0);for(let g=0;g<o.length;g++)o[g]=Math.random()*2-1;r.buffer=this.zapNoise=a,r.loop=!0,r.connect(n);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=540,c.Q.value=.48;const l=t.createGain();l.gain.value=0,r.connect(c).connect(l).connect(e),r.start();const h=t.createGain();h.gain.value=0;const u=t.createGain();u.gain.value=0,u.connect(h),h.connect(e);const d=gg(t),f=t.currentTime+.01;for(const[g,x]of d.entries()){const m=t.createBufferSource();m.buffer=x,m.loop=!0,m.connect(g===0?h:u),m.start(f)}this.battle=u,this.music=h,document.addEventListener("visibilitychange",()=>{this.syncMusic(),document.hidden&&(this.lastThrust=!1,l.gain.setTargetAtTime(0,t.currentTime,.045))}),this.context=t,this.output=e,this.hiss=n,this.hose=s,this.thruster=l}flyover(t,e,n){const s=t.currentTime,r=s+n*.6,a=s+n,o=t.createGain();o.gain.setValueAtTime(.001,s),o.gain.linearRampToValueAtTime(.15,r),o.gain.exponentialRampToValueAtTime(.001,a),o.connect(e);let c=2;for(const l of[104,139]){const h=t.createOscillator();h.type="triangle",h.frequency.setValueAtTime(l,s),h.frequency.linearRampToValueAtTime(l*1.22,r),h.frequency.exponentialRampToValueAtTime(l*.67,a),h.connect(o),h.onended=()=>{h.disconnect(),--c===0&&o.disconnect()},h.start(s),h.stop(a+.02)}}foghorn(t,e){const n=t.currentTime,s=t.createGain();s.gain.setValueAtTime(.001,n),s.gain.exponentialRampToValueAtTime(.16,n+.16),s.gain.linearRampToValueAtTime(.11,n+.82),s.gain.exponentialRampToValueAtTime(.001,n+1.18),s.connect(e);let r=2;for(const a of[81,122]){const o=t.createOscillator();o.type="triangle",o.frequency.setValueAtTime(a*.96,n),o.frequency.linearRampToValueAtTime(a,n+.2),o.connect(s),o.onended=()=>{o.disconnect(),--r===0&&s.disconnect()},o.start(n),o.stop(n+1.2)}}note(t,e,[n,s,r,a,o]){const c=t.currentTime,l=t.createOscillator();l.type=o,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(s,c+r);const h=t.createGain();h.gain.setValueAtTime(.001,c),h.gain.linearRampToValueAtTime(a,c+.013),h.gain.exponentialRampToValueAtTime(.001,c+r),l.connect(h).connect(e),l.start(c),l.stop(c+r+.02)}}const bg="/assets/calm_mutualism-Cgu8PpLA.opus",Sg="/assets/calm_plaid_safety_in_solutide-CTCqLQ43.opus",wg="/assets/game_cynthoni_dead_doom_scrolls-Ep6f4eXm.opus",Eg="/assets/game_goreshit_puffy-CMvoihnm.opus",Tg="/assets/game_goreshit_tonkatsu-Dn0nu3jY.opus",Ag="/assets/game_harmful_logic_uh_uh-D-xFfd9j.opus",Cg="/assets/game_hx_extreme_guns-CkUhl572.opus",Rg="/assets/game_nagareboshi-BaAcXpB-.opus",Pg="/assets/game_sewersvlt_dying_machine-zV4uneGD.opus",Lg="/assets/game_sewersvlt_enshittification-CUHP7rbP.opus",kg="/assets/game_sewersvlt_inpeace-BxvX-T5D.opus",Ig="/assets/game_sw_cyberia_lyr3-UX4xV4s1.opus",Dg="/assets/game_sw_the_maw-XP28hJTl.opus",qc=Object.assign({"/music/calm_mutualism.opus":bg,"/music/calm_plaid_safety_in_solutide.opus":Sg,"/music/game_cynthoni_dead_doom_scrolls.opus":wg,"/music/game_goreshit_puffy.opus":Eg,"/music/game_goreshit_tonkatsu.opus":Tg,"/music/game_harmful_logic_uh_uh.opus":Ag,"/music/game_hx_extreme_guns.opus":Cg,"/music/game_nagareboshi.opus":Rg,"/music/game_sewersvlt_dying_machine.opus":Pg,"/music/game_sewersvlt_enshittification.opus":Lg,"/music/game_sewersvlt_inpeace.opus":kg,"/music/game_sw_cyberia_lyr3.opus":Ig,"/music/game_sw_the_maw.opus":Dg}),Ru=Object.keys(qc).sort(),Ug={calm:Ru.filter(i=>i.startsWith("/music/calm_")).map(i=>qc[i]),game:Ru.filter(i=>i.startsWith("/music/game_")).map(i=>qc[i])};const lh="180",zg=0,Pu=1,Ng=2,Df=1,Fg=2,ri=3,ki=0,ln=1,$e=2,Pi=0,Vs=1,Lu=2,ku=3,Iu=4,Og=5,Zi=100,Bg=101,Hg=102,Vg=103,Gg=104,Wg=200,Xg=201,qg=202,Yg=203,Yc=204,Zc=205,Zg=206,$g=207,jg=208,Kg=209,Jg=210,Qg=211,t1=212,e1=213,n1=214,$c=0,jc=1,Kc=2,Ws=3,Jc=4,Qc=5,tl=6,el=7,hh=0,i1=1,s1=2,Li=0,r1=1,a1=2,o1=3,c1=4,l1=5,h1=6,u1=7,Uf=300,Xs=301,qs=302,nl=303,il=304,To=306,sl=1e3,Ji=1001,rl=1002,hn=1003,d1=1004,xa=1005,Rn=1006,zo=1007,Qi=1008,jn=1009,zf=1010,Nf=1011,Yr=1012,uh=1013,ns=1014,Yn=1015,oa=1016,dh=1017,fh=1018,Zr=1020,Ff=35902,Of=35899,Bf=1021,Hf=1022,Nn=1023,$r=1026,jr=1027,ca=1028,ph=1029,Vf=1030,mh=1031,gh=1033,so=33776,ro=33777,ao=33778,oo=33779,al=35840,ol=35841,cl=35842,ll=35843,hl=36196,ul=37492,dl=37496,fl=37808,pl=37809,ml=37810,gl=37811,xl=37812,vl=37813,_l=37814,Ml=37815,yl=37816,bl=37817,Sl=37818,wl=37819,El=37820,Tl=37821,Al=36492,Cl=36494,Rl=36495,Pl=36283,Ll=36284,kl=36285,Il=36286,f1=3200,p1=3201,xh=0,m1=1,Ei="",nn="srgb",Ys="srgb-linear",mo="linear",pe="srgb",cs=7680,Du=519,g1=512,x1=513,v1=514,Gf=515,_1=516,M1=517,y1=518,b1=519,Dl=35044,Ie=35048,Uu="300 es",Zn=2e3,go=2001;class Ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zu=1234567;const Nr=Math.PI/180,Kr=180/Math.PI;function $n(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function vh(i,t){return(i%t+t)%t}function S1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function w1(i,t,e){return i!==t?(e-i)/(t-i):0}function Fr(i,t,e){return(1-e)*i+e*t}function E1(i,t,e,n){return Fr(i,t,1-Math.exp(-e*n))}function T1(i,t=1){return t-Math.abs(vh(i,t*2)-t)}function A1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function C1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function R1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function P1(i,t){return i+Math.random()*(t-i)}function L1(i){return i*(.5-Math.random())}function k1(i){i!==void 0&&(zu=i);let t=zu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function I1(i){return i*Nr}function D1(i){return i*Kr}function U1(i){return(i&i-1)===0&&i!==0}function z1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function N1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function F1(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Pn={DEG2RAD:Nr,RAD2DEG:Kr,generateUUID:$n,clamp:Qt,euclideanModulo:vh,mapLinear:S1,inverseLerp:w1,lerp:Fr,damp:E1,pingpong:T1,smoothstep:A1,smootherstep:C1,randInt:R1,randFloat:P1,randFloatSpread:L1,seededRandom:k1,degToRad:I1,radToDeg:D1,isPowerOfTwo:U1,ceilPowerOfTwo:z1,floorPowerOfTwo:N1,setQuaternionFromProperEuler:F1,normalize:ue,denormalize:zn};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Js{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*x,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const w=Math.sqrt(v),T=Math.atan2(w,p*M);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}const _=o*M;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+x*_,m===1-o){const w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new I,Nu=new Js;class Zt{constructor(t,e,n,s,r,a,o,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],v=s[4],_=s[7],w=s[2],T=s[5],A=s[8];return r[0]=a*x+o*M+c*w,r[3]=a*m+o*v+c*T,r[6]=a*p+o*_+c*A,r[1]=l*x+h*M+u*w,r[4]=l*m+h*v+u*T,r[7]=l*p+h*_+u*A,r[2]=d*x+f*M+g*w,r[5]=d*m+f*v+g*T,r[8]=d*p+f*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new Zt;function Wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function O1(){const i=xo("canvas");return i.style.display="block",i}const Fu={};function Jr(i){i in Fu||(Fu[i]=!0,console.warn(i))}function B1(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Ou=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H1(){const i={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Jr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Jr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ys]:{primaries:t,whitePoint:n,transfer:mo,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}const le=H1();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ls;class V1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=xo("canvas")),ls.width=t.width,ls.height=t.height;const s=ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let G1=0;class _h{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=$n(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oo(s[a].image)):r.push(Oo(s[a]))}else r=Oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?V1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let W1=0;const Bo=new I;class je extends Ks{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=Ji,s=Ji,r=Rn,a=Qi,o=Nn,c=jn,l=je.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=$n(),this.name="",this.source=new _h(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bo).x}get height(){return this.source.getSize(Bo).y}get depth(){return this.source.getSize(Bo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sl:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sl:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Uf;je.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,s=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,_=(f+1)/2,w=(p+1)/2,T=(h+d)/4,A=(u+x)/4,k=(g+m)/4;return v>_&&v>w?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=A/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=k/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=k/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class X1 extends Ks{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new je(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new _h(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class is extends X1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Xf extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class q1 extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class as{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),_a.subVectors(this.max,cr),hs.subVectors(t.a,cr),us.subVectors(t.b,cr),ds.subVectors(t.c,cr),mi.subVectors(us,hs),gi.subVectors(ds,us),zi.subVectors(hs,ds);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-zi.z,zi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,zi.z,0,-zi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-zi.y,zi.x,0];return!Ho(e,hs,us,ds,_a)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,hs,us,ds,_a))?!1:(Ma.crossVectors(mi,gi),e=[Ma.x,Ma.y,Ma.z],Ho(e,hs,us,ds,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Qn=[new I,new I,new I,new I,new I,new I,new I,new I],Ln=new I,va=new as,hs=new I,us=new I,ds=new I,mi=new I,gi=new I,zi=new I,cr=new I,_a=new I,Ma=new I,Ni=new I;function Ho(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),c=t.dot(Ni),l=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Y1=new as,lr=new I,Vo=new I;class Qs{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Y1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);const e=lr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(Vo)),this.expandByPoint(lr.copy(t.center).sub(Vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ti=new I,Go=new I,ya=new I,xi=new I,Wo=new I,ba=new I,Xo=new I;class Mh{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Go.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(Go);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ya),o=xi.dot(this.direction),c=-xi.dot(ya),l=xi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Go).addScaledVector(ya,d),f}intersectSphere(t,e){ti.subVectors(t.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,s,r){Wo.subVectors(e,t),ba.subVectors(n,t),Xo.crossVectors(Wo,ba);let a=this.direction.dot(Xo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,t);const c=o*this.direction.dot(ba.crossVectors(xi,ba));if(c<0)return null;const l=o*this.direction.dot(Wo.cross(xi));if(l<0||c+l>a)return null;const h=-o*xi.dot(Xo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,x,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,x=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*c,f=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z1,t,$1)}lookAt(t,e,n){const s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),vi.crossVectors(n,pn),vi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),vi.crossVectors(n,pn)),vi.normalize(),Sa.crossVectors(pn,vi),s[0]=vi.x,s[4]=Sa.x,s[8]=pn.x,s[1]=vi.y,s[5]=Sa.y,s[9]=pn.y,s[2]=vi.z,s[6]=Sa.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],v=n[7],_=n[11],w=n[15],T=s[0],A=s[4],k=s[8],S=s[12],b=s[1],P=s[5],U=s[9],B=s[13],Y=s[2],H=s[6],q=s[10],Z=s[14],O=s[3],Q=s[7],ot=s[11],_t=s[15];return r[0]=a*T+o*b+c*Y+l*O,r[4]=a*A+o*P+c*H+l*Q,r[8]=a*k+o*U+c*q+l*ot,r[12]=a*S+o*B+c*Z+l*_t,r[1]=h*T+u*b+d*Y+f*O,r[5]=h*A+u*P+d*H+f*Q,r[9]=h*k+u*U+d*q+f*ot,r[13]=h*S+u*B+d*Z+f*_t,r[2]=g*T+x*b+m*Y+p*O,r[6]=g*A+x*P+m*H+p*Q,r[10]=g*k+x*U+m*q+p*ot,r[14]=g*S+x*B+m*Z+p*_t,r[3]=M*T+v*b+_*Y+w*O,r[7]=M*A+v*P+_*H+w*Q,r[11]=M*k+v*U+_*q+w*ot,r[15]=M*S+v*B+_*Z+w*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+x*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*l-x*d*l+x*c*f-o*m*f-u*c*p+o*d*p,v=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,_=h*x*l-g*u*l+g*o*f-a*x*f-h*o*p+a*u*p,w=g*u*c-h*x*c-g*o*d+a*x*d+h*o*m-a*u*m,T=e*M+n*v+s*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=M*A,t[1]=(x*d*r-u*m*r-x*s*f+n*m*f+u*s*p-n*d*p)*A,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*p+n*c*p)*A,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*A,t[4]=v*A,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*A,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*A,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*A,t[8]=_*A,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*A,t[12]=w*A,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*A,t[14]=(g*o*s-a*x*s-g*n*c+e*x*c+a*n*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,M=c*l,v=c*h,_=c*u,w=n.x,T=n.y,A=n.z;return s[0]=(1-(x+p))*w,s[1]=(f+_)*w,s[2]=(g-v)*w,s[3]=0,s[4]=(f-_)*T,s[5]=(1-(d+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+v)*A,s[9]=(m-M)*A,s[10]=(1-(d+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=fs.set(s[0],s[1],s[2]).length();const a=fs.set(s[4],s[5],s[6]).length(),o=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);const l=1/r,h=1/a,u=1/o;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Zn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Zn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===go)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Zn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===go)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const fs=new I,kn=new xe,Z1=new I(0,0,0),$1=new I(1,1,1),vi=new I,Sa=new I,pn=new I,Hu=new xe,Vu=new Js;class Fn{constructor(t=0,e=0,n=0,s=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class yh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let j1=0;const Gu=new I,ps=new Js,ei=new xe,wa=new I,hr=new I,K1=new I,J1=new Js,Wu=new I(1,0,0),Xu=new I(0,1,0),qu=new I(0,0,1),Yu={type:"added"},Q1={type:"removed"},ms={type:"childadded",child:null},qo={type:"childremoved",child:null};class ne extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ne.DEFAULT_UP.clone();const t=new I,e=new Fn,n=new Js,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new Zt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Wu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Gu.copy(t).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wa.copy(t):wa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(hr,wa,this.up):ei.lookAt(wa,hr,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ei),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),ms.child=t,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q1),qo.child=t,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,K1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,J1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ne.DEFAULT_UP=new I(0,1,0);ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const In=new I,ni=new I,Yo=new I,ii=new I,gs=new I,xs=new I,Zu=new I,Zo=new I,$o=new I,jo=new I,Ko=new Le,Jo=new Le,Qo=new Le;class Cn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ni.subVectors(n,e),Yo.subVectors(t,e);const a=In.dot(In),o=In.dot(ni),c=In.dot(Yo),l=ni.dot(ni),h=ni.dot(Yo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ii.x),c.addScaledVector(a,ii.y),c.addScaledVector(o,ii.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ko.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),Ko.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ko,r.x),a.addScaledVector(Jo,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ni.subVectors(t,e),In.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),In.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;gs.subVectors(s,n),xs.subVectors(r,n),Zo.subVectors(t,n);const c=gs.dot(Zo),l=xs.dot(Zo);if(c<=0&&l<=0)return e.copy(n);$o.subVectors(t,s);const h=gs.dot($o),u=xs.dot($o);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(gs,a);jo.subVectors(t,r);const f=gs.dot(jo),g=xs.dot(jo);if(g>=0&&f<=g)return e.copy(r);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(xs,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Zu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Zu,o);const p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(gs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function tc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ct{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=vh(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=tc(a,r,t+1/3),this.g=tc(a,r,t),this.b=tc(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=qf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return le.workingToColorSpace(qe.copy(this),t),Math.round(Qt(qe.r*255,0,255))*65536+Math.round(Qt(qe.g*255,0,255))*256+Math.round(Qt(qe.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(qe.copy(this),e);const n=qe.r,s=qe.g,r=qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=nn){le.workingToColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,s=qe.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(Ea);const n=Fr(_i.h,Ea.h,e),s=Fr(_i.s,Ea.s,e),r=Fr(_i.l,Ea.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Ct;Ct.NAMES=qf;let tx=0;class Ii extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Vs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Zc&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ne extends Ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new I,Ta=new lt;let ex=0;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ex++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}}class Yf extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zf extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let nx=0;const En=new xe,ec=new ne,vs=new I,mn=new as,ur=new as,Be=new I;class Ee extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?Zf:Yf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(mn.min,ur.min),mn.expandByPoint(Be),Be.addVectors(mn.max,ur.max),mn.expandByPoint(Be)):(mn.expandByPoint(ur.min),mn.expandByPoint(ur.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Be.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(t,l),Be.add(vs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let k=0;k<n.count;k++)o[k]=new I,c[k]=new I;const l=new I,h=new I,u=new I,d=new lt,f=new lt,g=new lt,x=new I,m=new I;function p(k,S,b){l.fromBufferAttribute(n,k),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,k),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[k].add(x),o[S].add(x),o[b].add(x),c[k].add(m),c[S].add(m),c[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let k=0,S=M.length;k<S;++k){const b=M[k],P=b.start,U=b.count;for(let B=P,Y=P+U;B<Y;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const v=new I,_=new I,w=new I,T=new I;function A(k){w.fromBufferAttribute(s,k),T.copy(w);const S=o[k];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(T,S);const P=_.dot(c[k])<0?-1:1;a.setXYZW(k,v.x,v.y,v.z,P)}for(let k=0,S=M.length;k<S;++k){const b=M[k],P=b.start,U=b.count;for(let B=P,Y=P+U;B<Y;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new un(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ee,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $u=new xe,Fi=new Mh,Aa=new Qs,ju=new I,Ca=new I,Ra=new I,Pa=new I,nc=new I,La=new I,Ku=new I,ka=new I;class de extends ne{constructor(t=new Ee,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){La.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(nc.fromBufferAttribute(u,t),a?La.addScaledVector(nc,h):La.addScaledVector(nc.sub(e),h))}e.add(La)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Aa.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Aa,ju)===null||Fi.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&($u.copy(r).invert(),Fi.copy(t.ray).applyMatrix4($u),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,w=v;_<w;_+=3){const T=o.getX(_),A=o.getX(_+1),k=o.getX(_+2);s=Ia(this,p,t,n,l,h,u,T,A,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);s=Ia(this,a,t,n,l,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=M,w=v;_<w;_+=3){const T=_,A=_+1,k=_+2;s=Ia(this,p,t,n,l,h,u,T,A,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const M=m,v=m+1,_=m+2;s=Ia(this,a,t,n,l,h,u,M,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ix(i,t,e,n,s,r,a,o){let c;if(t.side===ln?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ki,o),c===null)return null;ka.copy(o),ka.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ka);return l<e.near||l>e.far?null:{distance:l,point:ka.clone(),object:i}}function Ia(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Ca),i.getVertexPosition(c,Ra),i.getVertexPosition(l,Pa);const h=ix(i,t,e,n,Ca,Ra,Pa,Ku);if(h){const u=new I;Cn.getBarycoord(Ku,Ca,Ra,Pa,u),s&&(h.uv=Cn.getInterpolatedAttribute(s,o,c,l,u,new lt)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,o,c,l,u,new lt)),a&&(h.normal=Cn.getInterpolatedAttribute(a,o,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new I,materialIndex:0};Cn.getNormal(Ca,Ra,Pa,d.normal),h.face=d,h.barycoord=u}return h}class pi extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(x,m,p,M,v,_,w,T,A,k,S){const b=_/A,P=w/k,U=_/2,B=w/2,Y=T/2,H=A+1,q=k+1;let Z=0,O=0;const Q=new I;for(let ot=0;ot<q;ot++){const _t=ot*P-B;for(let Dt=0;Dt<H;Dt++){const Ut=Dt*b-U;Q[x]=Ut*M,Q[m]=_t*v,Q[p]=Y,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[p]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Dt/A),u.push(1-ot/k),Z+=1}}for(let ot=0;ot<k;ot++)for(let _t=0;_t<A;_t++){const Dt=d+_t+H*ot,Ut=d+_t+H*(ot+1),re=d+(_t+1)+H*(ot+1),Gt=d+(_t+1)+H*ot;c.push(Dt,Ut,Gt),c.push(Ut,re,Gt),O+=6}o.addGroup(f,O,S),f+=O,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=Zs(i[e]);for(const s in n)t[s]=n[s]}return t}function sx(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $f(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const rx={clone:Zs,merge:tn};var ax=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ke extends Ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ax,this.fragmentShader=ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=sx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class jf extends ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new I,Ju=new lt,Qu=new lt;class Un extends jf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,Qu),e.subVectors(Qu,Ju)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _s=-90,Ms=1;class cx extends ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(_s,Ms,t,e);s.layers=this.layers,this.add(s);const r=new Un(_s,Ms,t,e);r.layers=this.layers,this.add(r);const a=new Un(_s,Ms,t,e);a.layers=this.layers,this.add(a);const o=new Un(_s,Ms,t,e);o.layers=this.layers,this.add(o);const c=new Un(_s,Ms,t,e);c.layers=this.layers,this.add(c);const l=new Un(_s,Ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Kf extends je{constructor(t=[],e=Xs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class lx extends is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kf(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:Pi});r.uniforms.tEquirect.value=e;const a=new de(s,r),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Rn),new cx(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Re extends ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hx={type:"move"};class ic{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hx)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class bh{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=n}clone(){return new bh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ux extends ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class dx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Qe=new I;class vo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new vo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Jf extends Ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ys;const dr=new I,bs=new I,Ss=new I,ws=new lt,fr=new lt,Qf=new xe,Da=new I,pr=new I,Ua=new I,td=new lt,sc=new lt,ed=new lt;class fx extends ne{constructor(t=new Jf){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new Ee;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dx(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new vo(n,3,0,!1)),ys.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=ys,this.material=t,this.center=new lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),Qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ss.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ss.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;za(Da.set(-.5,-.5,0),Ss,a,bs,s,r),za(pr.set(.5,-.5,0),Ss,a,bs,s,r),za(Ua.set(.5,.5,0),Ss,a,bs,s,r),td.set(0,0),sc.set(1,0),ed.set(1,1);let o=t.ray.intersectTriangle(Da,pr,Ua,!1,dr);if(o===null&&(za(pr.set(-.5,.5,0),Ss,a,bs,s,r),sc.set(0,1),o=t.ray.intersectTriangle(Da,Ua,pr,!1,dr),o===null))return;const c=t.ray.origin.distanceTo(dr);c<t.near||c>t.far||e.push({distance:c,point:dr.clone(),uv:Cn.getInterpolation(dr,Da,pr,Ua,td,sc,ed,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function za(i,t,e,n,s,r){ws.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(fr.x=r*ws.x-s*ws.y,fr.y=s*ws.x+r*ws.y):fr.copy(ws),i.copy(t),i.x+=fr.x,i.y+=fr.y,i.applyMatrix4(Qf)}class Sh extends je{constructor(t=null,e=1,n=1,s,r,a,o,c,l=hn,h=hn,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ss extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Es=new xe,nd=new xe,Na=[],id=new as,px=new xe,mr=new de,gr=new Qs;class rn extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,px)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),id.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(id)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),gr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(n),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Es),nd.multiplyMatrices(n,Es),mr.matrixWorld=nd,mr.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){const c=Na[a];c.instanceId=r,c.object=this,e.push(c)}Na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sh(new Float32Array(s*this.count),s,this.count,ca,Yn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const rc=new I,mx=new I,gx=new Zt;class Si{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=rc.subVectors(n,e).cross(mx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(rc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gx.getNormalMatrix(t),s=this.coplanarPoint(rc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new Qs,xx=new lt(.5,.5),Fa=new I;class wh{constructor(t=new Si,e=new Si,n=new Si,s=new Si,r=new Si,a=new Si){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],v=r[13],_=r[14],w=r[15];if(s[0].setComponents(l-a,f-h,p-g,w-M).normalize(),s[1].setComponents(l+a,f+h,p+g,w+M).normalize(),s[2].setComponents(l+o,f+u,p+x,w+v).normalize(),s[3].setComponents(l-o,f-u,p-x,w-v).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,w-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,w-_).normalize(),e===Zn)s[5].setComponents(l+c,f+d,p+m,w+_).normalize();else if(e===go)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){Oi.center.set(0,0,0);const e=xx.distanceTo(t.center);return Oi.radius=.7071067811865476+e,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tp extends Ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const _o=new I,Mo=new I,sd=new xe,xr=new Mh,Oa=new Qs,ac=new I,rd=new I;class vx extends ne{constructor(t=new Ee,e=new tp){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)_o.fromBufferAttribute(e,s-1),Mo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=_o.distanceTo(Mo);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,t.ray.intersectsSphere(Oa)===!1)return;sd.copy(s).invert(),xr.copy(t.ray).applyMatrix4(sd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=l){const p=h.getX(x),M=h.getX(x+1),v=Ba(this,t,xr,c,p,M,x);v&&e.push(v)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=Ba(this,t,xr,c,x,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=l){const p=Ba(this,t,xr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Ba(this,t,xr,c,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ba(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(_o.fromBufferAttribute(o,s),Mo.fromBufferAttribute(o,r),e.distanceSqToSegment(_o,Mo,ac,rd)>n)return;ac.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ac);if(!(l<t.near||l>t.far))return{distance:l,point:rd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ad=new I,od=new I;class _x extends vx{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ad.fromBufferAttribute(e,s),od.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ad.distanceTo(od);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Eh extends je{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ep extends je{constructor(t,e,n=ns,s,r,a,o=hn,c=hn,l,h=$r,u=1){if(h!==$r&&h!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _h(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class np extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qr extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=n/2;let p=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function M(){const _=new I,w=new I;let T=0;const A=(e-t)/n;for(let k=0;k<=r;k++){const S=[],b=k/r,P=b*(e-t)+t;for(let U=0;U<=s;U++){const B=U/s,Y=B*c+o,H=Math.sin(Y),q=Math.cos(Y);w.x=P*H,w.y=-b*n+m,w.z=P*q,u.push(w.x,w.y,w.z),_.set(H,A,q).normalize(),d.push(_.x,_.y,_.z),f.push(B,1-b),S.push(g++)}x.push(S)}for(let k=0;k<s;k++)for(let S=0;S<r;S++){const b=x[S][k],P=x[S+1][k],U=x[S+1][k+1],B=x[S][k+1];(t>0||S!==0)&&(h.push(b,P,B),T+=3),(e>0||S!==r-1)&&(h.push(P,U,B),T+=3)}l.addGroup(p,T,0),p+=T}function v(_){const w=g,T=new lt,A=new I;let k=0;const S=_===!0?t:e,b=_===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;const P=g;for(let U=0;U<=s;U++){const Y=U/s*c+o,H=Math.cos(Y),q=Math.sin(Y);A.x=S*q,A.y=m*b,A.z=S*H,u.push(A.x,A.y,A.z),d.push(0,b,0),T.x=H*.5+.5,T.y=q*.5*b+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){const B=w+U,Y=P+U;_===!0?h.push(Y,Y+1,B):h.push(Y+1,Y,B),k+=3}l.addGroup(p,k,_===!0?1:2),p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ao extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const v=new I,_=new I,w=new I;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],_),f(e[T+2],w),c(v,_,w,M)}function c(M,v,_,w){const T=w+1,A=[];for(let k=0;k<=T;k++){A[k]=[];const S=M.clone().lerp(_,k/T),b=v.clone().lerp(_,k/T),P=T-k;for(let U=0;U<=P;U++)U===0&&k===T?A[k][U]=S:A[k][U]=S.clone().lerp(b,U/P)}for(let k=0;k<T;k++)for(let S=0;S<2*(T-k)-1;S++){const b=Math.floor(S/2);S%2===0?(d(A[k][b+1]),d(A[k+1][b]),d(A[k][b])):(d(A[k][b+1]),d(A[k+1][b+1]),d(A[k+1][b]))}}function l(M){const v=new I;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(M),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){const M=new I;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];const _=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(_,1-w)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const v=a[M+0],_=a[M+2],w=a[M+4],T=Math.max(v,_,w),A=Math.min(v,_,w);T>.9&&A<.1&&(v<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){const _=M*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){const M=new I,v=new I,_=new I,w=new I,T=new lt,A=new lt,k=new lt;for(let S=0,b=0;S<r.length;S+=9,b+=6){M.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),k.set(a[b+4],a[b+5]),w.copy(M).add(v).add(_).divideScalar(3);const P=m(w);x(T,b+0,M,P),x(A,b+2,v,P),x(k,b+4,_,P)}}function x(M,v,_,w){w<0&&M.x===1&&(a[v]=M.x-1),_.x===0&&_.z===0&&(a[v]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.vertices,t.indices,t.radius,t.details)}}class Kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new lt:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],a=[],o=new I,c=new xe;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Th extends Kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mx extends Th{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ah(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Ha=new I,oc=new Ah,cc=new Ah,lc=new Ah;class yx extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ha.subVectors(s[0],s[1]).add(s[0]),l=Ha);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ha.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),oc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,m),cc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,m),lc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),cc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),lc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(oc.calc(c),cc.calc(c),lc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cd(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function bx(i,t){const e=1-i;return e*e*t}function Sx(i,t){return 2*(1-i)*i*t}function wx(i,t){return i*i*t}function Or(i,t,e,n){return bx(i,t)+Sx(i,e)+wx(i,n)}function Ex(i,t){const e=1-i;return e*e*e*t}function Tx(i,t){const e=1-i;return 3*e*e*i*t}function Ax(i,t){return 3*(1-i)*i*i*t}function Cx(i,t){return i*i*i*t}function Br(i,t,e,n,s){return Ex(i,t)+Tx(i,e)+Ax(i,n)+Cx(i,s)}class ip extends Kn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rx extends Kn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y),Br(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sp extends Kn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Px extends Kn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rp extends Kn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lx extends Kn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y),Or(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ap extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(cd(o,c.x,l.x,h.x,u.x),cd(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var Ul=Object.freeze({__proto__:null,ArcCurve:Mx,CatmullRomCurve3:yx,CubicBezierCurve:ip,CubicBezierCurve3:Rx,EllipseCurve:Th,LineCurve:sp,LineCurve3:Px,QuadraticBezierCurve:rp,QuadraticBezierCurve3:Lx,SplineCurve:ap});class kx extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Ul[s.type]().fromJSON(s))}return this}}class ld extends kx{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sp(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new rp(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new ip(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ap(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Th(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class op extends ld{constructor(t){super(t),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ld().fromJSON(s))}return this}}function Ix(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=cp(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Fx(i,t,r,e)),i.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){const f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ta(r,a,e,o,c,l,0),a}function cp(i,t,e,n,s){let r;if(s===$x(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hd(a/n|0,i[a],i[a+1],r);return r&&$s(r,r.next)&&(na(r),r=r.next),r}function rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($s(e,e.next)||Ce(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ta(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Gx(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Ux(i,n,s,r):Dx(i)){t.push(c.i,i.i,l.i),na(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=zx(rs(i),t),ta(i,t,e,n,s,r,2)):a===2&&Nx(i,t,e,n,s,r):ta(rs(i),t,e,n,s,r,1);break}}}function Dx(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Pr(s,o,r,c,a,l,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ux(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ce(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),x=Math.max(o,c,l),m=Math.max(h,u,d),p=zl(f,g,t,e,n),M=zl(x,m,t,e,n);let v=i.prevZ,_=i.nextZ;for(;v&&v.z>=p&&_&&_.z<=M;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Pr(o,h,c,u,l,d,v.x,v.y)&&Ce(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Pr(o,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Pr(o,h,c,u,l,d,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&Pr(o,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function zx(i,t){let e=i;do{const n=e.prev,s=e.next.next;!$s(n,s)&&hp(n,e,e.next,s)&&ea(n,s)&&ea(s,n)&&(t.push(n.i,e.i,s.i),na(e),na(e.next),e=i=s),e=e.next}while(e!==i);return rs(e)}function Nx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qx(a,o)){let c=up(a,o);a=rs(a,a.next),c=rs(c,c.next),ta(a,t,e,n,s,r,0),ta(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Fx(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=cp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Xx(l))}s.sort(Ox);for(let r=0;r<s.length;r++)e=Bx(s[r],e);return e}function Ox(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Bx(i,t){const e=Hx(i,t);if(!e)return t;const n=up(e,i);return rs(n,n.next),rs(e,e.next)}function Hx(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if($s(i,e))return e;do{if($s(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&lp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);ea(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Vx(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Vx(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Gx(i,t,e,n){let s=i;do s.z===0&&(s.z=zl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wx(s)}function Wx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function zl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&lp(i,t,e,n,s,r,a,o)}function qx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yx(i,t)&&(ea(i,t)&&ea(t,i)&&Zx(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||$s(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $s(i,t){return i.x===t.x&&i.y===t.y}function hp(i,t,e,n){const s=Ga(Ce(i,t,e)),r=Ga(Ce(i,t,n)),a=Ga(Ce(e,n,i)),o=Ga(Ce(e,n,t));return!!(s!==r&&a!==o||s===0&&Va(i,e,t)||r===0&&Va(i,n,t)||a===0&&Va(e,i,n)||o===0&&Va(e,t,n))}function Va(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ga(i){return i>0?1:i<0?-1:0}function Yx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ea(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function Zx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function up(i,t){const e=Nl(i.i,i.x,i.y),n=Nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hd(i,t,e,n){const s=Nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $x(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class jx{static triangulate(t,e,n=2){return Ix(t,e,n)}}class Ds{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ds.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];ud(t),dd(n,t);let a=t.length;e.forEach(ud);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,dd(n,e[c]);const o=jx.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function ud(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ch extends Ee{constructor(t=new op([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Kx;let v,_=!1,w,T,A,k;p&&(v=p.getSpacedPoints(h),_=!0,d=!1,w=p.computeFrenetFrames(h,!1),T=new I,A=new I,k=new I),d||(m=0,f=0,g=0,x=0);const S=o.extractPoints(l);let b=S.shape;const P=S.holes;if(!Ds.isClockWise(b)){b=b.reverse();for(let nt=0,J=P.length;nt<J;nt++){const j=P[nt];Ds.isClockWise(j)&&(P[nt]=j.reverse())}}function B(nt){const j=10000000000000001e-36;let K=nt[0];for(let ut=1;ut<=nt.length;ut++){const it=ut%nt.length,dt=nt[it],Wt=dt.x-K.x,Ht=dt.y-K.y,C=Wt*Wt+Ht*Ht,y=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(K.x),Math.abs(K.y)),F=j*y*y;if(C<=F){nt.splice(it,1),ut--;continue}K=dt}}B(b),P.forEach(B);const Y=P.length,H=b;for(let nt=0;nt<Y;nt++){const J=P[nt];b=b.concat(J)}function q(nt,J,j){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(J,j)}const Z=b.length;function O(nt,J,j){let K,ut,it;const dt=nt.x-J.x,Wt=nt.y-J.y,Ht=j.x-nt.x,C=j.y-nt.y,y=dt*dt+Wt*Wt,F=dt*C-Wt*Ht;if(Math.abs(F)>Number.EPSILON){const R=Math.sqrt(y),V=Math.sqrt(Ht*Ht+C*C),G=J.x-Wt/R,Mt=J.y+dt/R,ht=j.x-C/V,St=j.y+Ht/V,Et=((ht-G)*C-(St-Mt)*Ht)/(dt*C-Wt*Ht);K=G+dt*Et-nt.x,ut=Mt+Wt*Et-nt.y;const st=K*K+ut*ut;if(st<=2)return new lt(K,ut);it=Math.sqrt(st/2)}else{let R=!1;dt>Number.EPSILON?Ht>Number.EPSILON&&(R=!0):dt<-Number.EPSILON?Ht<-Number.EPSILON&&(R=!0):Math.sign(Wt)===Math.sign(C)&&(R=!0),R?(K=-Wt,ut=dt,it=Math.sqrt(y)):(K=dt,ut=Wt,it=Math.sqrt(y/2))}return new lt(K/it,ut/it)}const Q=[];for(let nt=0,J=H.length,j=J-1,K=nt+1;nt<J;nt++,j++,K++)j===J&&(j=0),K===J&&(K=0),Q[nt]=O(H[nt],H[j],H[K]);const ot=[];let _t,Dt=Q.concat();for(let nt=0,J=Y;nt<J;nt++){const j=P[nt];_t=[];for(let K=0,ut=j.length,it=ut-1,dt=K+1;K<ut;K++,it++,dt++)it===ut&&(it=0),dt===ut&&(dt=0),_t[K]=O(j[K],j[it],j[dt]);ot.push(_t),Dt=Dt.concat(_t)}let Ut;if(m===0)Ut=Ds.triangulateShape(H,P);else{const nt=[],J=[];for(let j=0;j<m;j++){const K=j/m,ut=f*Math.cos(K*Math.PI/2),it=g*Math.sin(K*Math.PI/2)+x;for(let dt=0,Wt=H.length;dt<Wt;dt++){const Ht=q(H[dt],Q[dt],it);kt(Ht.x,Ht.y,-ut),K===0&&nt.push(Ht)}for(let dt=0,Wt=Y;dt<Wt;dt++){const Ht=P[dt];_t=ot[dt];const C=[];for(let y=0,F=Ht.length;y<F;y++){const R=q(Ht[y],_t[y],it);kt(R.x,R.y,-ut),K===0&&C.push(R)}K===0&&J.push(C)}}Ut=Ds.triangulateShape(nt,J)}const re=Ut.length,Gt=g+x;for(let nt=0;nt<Z;nt++){const J=d?q(b[nt],Dt[nt],Gt):b[nt];_?(A.copy(w.normals[0]).multiplyScalar(J.x),T.copy(w.binormals[0]).multiplyScalar(J.y),k.copy(v[0]).add(A).add(T),kt(k.x,k.y,k.z)):kt(J.x,J.y,0)}for(let nt=1;nt<=h;nt++)for(let J=0;J<Z;J++){const j=d?q(b[J],Dt[J],Gt):b[J];_?(A.copy(w.normals[nt]).multiplyScalar(j.x),T.copy(w.binormals[nt]).multiplyScalar(j.y),k.copy(v[nt]).add(A).add(T),kt(k.x,k.y,k.z)):kt(j.x,j.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const J=nt/m,j=f*Math.cos(J*Math.PI/2),K=g*Math.sin(J*Math.PI/2)+x;for(let ut=0,it=H.length;ut<it;ut++){const dt=q(H[ut],Q[ut],K);kt(dt.x,dt.y,u+j)}for(let ut=0,it=P.length;ut<it;ut++){const dt=P[ut];_t=ot[ut];for(let Wt=0,Ht=dt.length;Wt<Ht;Wt++){const C=q(dt[Wt],_t[Wt],K);_?kt(C.x,C.y+v[h-1].y,v[h-1].x+j):kt(C.x,C.y,u+j)}}}$(),et();function $(){const nt=s.length/3;if(d){let J=0,j=Z*J;for(let K=0;K<re;K++){const ut=Ut[K];wt(ut[2]+j,ut[1]+j,ut[0]+j)}J=h+m*2,j=Z*J;for(let K=0;K<re;K++){const ut=Ut[K];wt(ut[0]+j,ut[1]+j,ut[2]+j)}}else{for(let J=0;J<re;J++){const j=Ut[J];wt(j[2],j[1],j[0])}for(let J=0;J<re;J++){const j=Ut[J];wt(j[0]+Z*h,j[1]+Z*h,j[2]+Z*h)}}n.addGroup(nt,s.length/3-nt,0)}function et(){const nt=s.length/3;let J=0;xt(H,J),J+=H.length;for(let j=0,K=P.length;j<K;j++){const ut=P[j];xt(ut,J),J+=ut.length}n.addGroup(nt,s.length/3-nt,1)}function xt(nt,J){let j=nt.length;for(;--j>=0;){const K=j;let ut=j-1;ut<0&&(ut=nt.length-1);for(let it=0,dt=h+m*2;it<dt;it++){const Wt=Z*it,Ht=Z*(it+1),C=J+K+Wt,y=J+ut+Wt,F=J+ut+Ht,R=J+K+Ht;Kt(C,y,F,R)}}}function kt(nt,J,j){c.push(nt),c.push(J),c.push(j)}function wt(nt,J,j){ie(nt),ie(J),ie(j);const K=s.length/3,ut=M.generateTopUV(n,s,K-3,K-2,K-1);L(ut[0]),L(ut[1]),L(ut[2])}function Kt(nt,J,j,K){ie(nt),ie(J),ie(K),ie(J),ie(j),ie(K);const ut=s.length/3,it=M.generateSideWallUV(n,s,ut-6,ut-3,ut-2,ut-1);L(it[0]),L(it[1]),L(it[3]),L(it[1]),L(it[2]),L(it[3])}function ie(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function L(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jx(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ul[s.type]().fromJSON(s)),new Ch(n,t.options)}}const Kx={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new lt(r,a),new lt(o,c),new lt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new lt(a,1-c),new lt(l,1-u),new lt(d,1-g),new lt(x,1-p)]:[new lt(o,1-c),new lt(h,1-u),new lt(f,1-g),new lt(m,1-p)]}};function Jx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ia extends Ao{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ia(t.radius,t.detail)}}class la extends Ao{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new la(t.radius,t.detail)}}class yn extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const M=p*d-a;for(let v=0;v<l;v++){const _=v*u-r;g.push(_,-M,0),x.push(0,0,1),m.push(v/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const v=M+l*p,_=M+l*(p+1),w=M+1+l*(p+1),T=M+1+l*p;f.push(v,_,T),f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Co extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new I,g=new lt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const m=x*(n+1);for(let p=0;p<n;p++){const M=p+m,v=M,_=M+n+1,w=M+n+2,T=M+1;o.push(v,_,T),o.push(_,w,T)}}this.setIndex(o),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class fi extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new I,d=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){const M=[],v=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){const T=w/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+_,1-v),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const v=h[p][M+1],_=h[p][M],w=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&f.push(v,_,T),(p!==n-1||c<Math.PI)&&f.push(_,w,T)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class co extends Ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class js extends Ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qx extends Ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tv extends Ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class dp extends ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ev extends dp{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const hc=new xe,fd=new I,pd=new I;class nv{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wh,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(fd),pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pd),e.updateMatrixWorld(),hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Rh extends jf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class iv extends nv{constructor(){super(new Rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class md extends dp{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ne.DEFAULT_UP),this.updateMatrix(),this.target=new ne,this.shadow=new iv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fp extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class sv extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const gd=new xe;class rv{constructor(t,e,n=0,s=1/0){this.ray=new Mh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(t,e=!0,n=[]){return Fl(t,this,n,e),n.sort(xd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fl(t[s],this,n,e);return n.sort(xd),n}}function xd(i,t){return i.distance-t.distance}function Fl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Fl(r[a],t,e,!0)}}function vd(i,t,e,n){const s=av(n);switch(e){case Bf:return i*t;case ca:return i*t/s.components*s.byteLength;case ph:return i*t/s.components*s.byteLength;case Vf:return i*t*2/s.components*s.byteLength;case mh:return i*t*2/s.components*s.byteLength;case Hf:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case gh:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case ll:return Math.max(i,16)*Math.max(t,8)/4;case al:case cl:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Al:case Cl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function av(i){switch(i){case jn:case zf:return{byteLength:1,components:1};case Yr:case Nf:case oa:return{byteLength:2,components:1};case dh:case fh:return{byteLength:2,components:4};case ns:case uh:case Yn:return{byteLength:4,components:1};case Ff:case Of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lh);function pp(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ov(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lv=`#ifdef USE_ALPHAHASH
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
#endif`,hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pv=`#ifdef USE_AOMAP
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
#endif`,mv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gv=`#ifdef USE_BATCHING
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
#endif`,xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yv=`#ifdef USE_IRIDESCENCE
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
#endif`,bv=`#ifdef USE_BUMPMAP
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
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Av=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lv=`#define PI 3.141592653589793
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
} // validated`,kv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Iv=`vec3 transformedNormal = objectNormal;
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
#endif`,Dv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$v=`#ifdef USE_GRADIENTMAP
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
}`,jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qv=`uniform bool receiveShadow;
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
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r_=`PhysicalMaterial material;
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
#endif`,a_=`struct PhysicalMaterial {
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
}`,o_=`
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
#endif`,c_=`#if defined( RE_IndirectDiffuse )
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
#endif`,l_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x_=`#if defined( USE_POINTS_UV )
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
#endif`,v_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,__=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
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
#endif`,w_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P_=`#ifdef USE_NORMALMAP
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
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q_=`float getShadowMask() {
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
}`,Y_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z_=`#ifdef USE_SKINNING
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
#endif`,$_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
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
#endif`,K_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e2=`#ifdef USE_TRANSMISSION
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
#endif`,n2=`#ifdef USE_TRANSMISSION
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
#endif`,i2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c2=`uniform sampler2D t2D;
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
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`#include <common>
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
}`,p2=`#if DEPTH_PACKING == 3200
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
}`,m2=`#define DISTANCE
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
}`,g2=`#define DISTANCE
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
}`,x2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_2=`uniform float scale;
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
}`,M2=`uniform vec3 diffuse;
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
}`,y2=`#include <common>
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
}`,b2=`uniform vec3 diffuse;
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
}`,S2=`#define LAMBERT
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
}`,w2=`#define LAMBERT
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
}`,E2=`#define MATCAP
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
}`,T2=`#define MATCAP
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
}`,A2=`#define NORMAL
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
}`,C2=`#define NORMAL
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
}`,R2=`#define PHONG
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
}`,P2=`#define PHONG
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
}`,L2=`#define STANDARD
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
}`,k2=`#define STANDARD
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
}`,I2=`#define TOON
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
}`,D2=`#define TOON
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
}`,U2=`uniform float size;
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
}`,z2=`uniform vec3 diffuse;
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
}`,N2=`#include <common>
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
}`,F2=`uniform vec3 color;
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
}`,O2=`uniform float rotation;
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
}`,B2=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:cv,alphahash_pars_fragment:lv,alphamap_fragment:hv,alphamap_pars_fragment:uv,alphatest_fragment:dv,alphatest_pars_fragment:fv,aomap_fragment:pv,aomap_pars_fragment:mv,batching_pars_vertex:gv,batching_vertex:xv,begin_vertex:vv,beginnormal_vertex:_v,bsdfs:Mv,iridescence_fragment:yv,bumpmap_pars_fragment:bv,clipping_planes_fragment:Sv,clipping_planes_pars_fragment:wv,clipping_planes_pars_vertex:Ev,clipping_planes_vertex:Tv,color_fragment:Av,color_pars_fragment:Cv,color_pars_vertex:Rv,color_vertex:Pv,common:Lv,cube_uv_reflection_fragment:kv,defaultnormal_vertex:Iv,displacementmap_pars_vertex:Dv,displacementmap_vertex:Uv,emissivemap_fragment:zv,emissivemap_pars_fragment:Nv,colorspace_fragment:Fv,colorspace_pars_fragment:Ov,envmap_fragment:Bv,envmap_common_pars_fragment:Hv,envmap_pars_fragment:Vv,envmap_pars_vertex:Gv,envmap_physical_pars_fragment:t_,envmap_vertex:Wv,fog_vertex:Xv,fog_pars_vertex:qv,fog_fragment:Yv,fog_pars_fragment:Zv,gradientmap_pars_fragment:$v,lightmap_pars_fragment:jv,lights_lambert_fragment:Kv,lights_lambert_pars_fragment:Jv,lights_pars_begin:Qv,lights_toon_fragment:e_,lights_toon_pars_fragment:n_,lights_phong_fragment:i_,lights_phong_pars_fragment:s_,lights_physical_fragment:r_,lights_physical_pars_fragment:a_,lights_fragment_begin:o_,lights_fragment_maps:c_,lights_fragment_end:l_,logdepthbuf_fragment:h_,logdepthbuf_pars_fragment:u_,logdepthbuf_pars_vertex:d_,logdepthbuf_vertex:f_,map_fragment:p_,map_pars_fragment:m_,map_particle_fragment:g_,map_particle_pars_fragment:x_,metalnessmap_fragment:v_,metalnessmap_pars_fragment:__,morphinstance_vertex:M_,morphcolor_vertex:y_,morphnormal_vertex:b_,morphtarget_pars_vertex:S_,morphtarget_vertex:w_,normal_fragment_begin:E_,normal_fragment_maps:T_,normal_pars_fragment:A_,normal_pars_vertex:C_,normal_vertex:R_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:I_,iridescence_pars_fragment:D_,opaque_fragment:U_,packing:z_,premultiplied_alpha_fragment:N_,project_vertex:F_,dithering_fragment:O_,dithering_pars_fragment:B_,roughnessmap_fragment:H_,roughnessmap_pars_fragment:V_,shadowmap_pars_fragment:G_,shadowmap_pars_vertex:W_,shadowmap_vertex:X_,shadowmask_pars_fragment:q_,skinbase_vertex:Y_,skinning_pars_vertex:Z_,skinning_vertex:$_,skinnormal_vertex:j_,specularmap_fragment:K_,specularmap_pars_fragment:J_,tonemapping_fragment:Q_,tonemapping_pars_fragment:t2,transmission_fragment:e2,transmission_pars_fragment:n2,uv_pars_fragment:i2,uv_pars_vertex:s2,uv_vertex:r2,worldpos_vertex:a2,background_vert:o2,background_frag:c2,backgroundCube_vert:l2,backgroundCube_frag:h2,cube_vert:u2,cube_frag:d2,depth_vert:f2,depth_frag:p2,distanceRGBA_vert:m2,distanceRGBA_frag:g2,equirect_vert:x2,equirect_frag:v2,linedashed_vert:_2,linedashed_frag:M2,meshbasic_vert:y2,meshbasic_frag:b2,meshlambert_vert:S2,meshlambert_frag:w2,meshmatcap_vert:E2,meshmatcap_frag:T2,meshnormal_vert:A2,meshnormal_frag:C2,meshphong_vert:R2,meshphong_frag:P2,meshphysical_vert:L2,meshphysical_frag:k2,meshtoon_vert:I2,meshtoon_frag:D2,points_vert:U2,points_frag:z2,shadow_vert:N2,shadow_frag:F2,sprite_vert:O2,sprite_frag:B2},gt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Gn={basic:{uniforms:tn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:tn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:tn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:tn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:tn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:tn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:tn([gt.points,gt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:tn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:tn([gt.common,gt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:tn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:tn([gt.sprite,gt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:tn([gt.common,gt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:tn([gt.lights,gt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Gn.physical={uniforms:tn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Wa={r:0,b:0,g:0},Bi=new Fn,H2=new xe;function V2(i,t,e,n,s,r,a){const o=new Ct(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1;const w=g(v);w===null?p(o,c):w&&w.isColor&&(p(w,1),_=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){const w=g(_);w&&(w.isCubeTexture||w.mapping===To)?(h===void 0&&(h=new de(new pi(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Zs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Bi.copy(_.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H2.makeRotationFromEuler(Bi)),h.material.toneMapped=le.getTransfer(w.colorSpace)!==pe,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new de(new yn(2,2),new Ke({name:"BackgroundMaterial",uniforms:Zs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=le.getTransfer(w.colorSpace)!==pe,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,_){v.getRGB(Wa,$f(i)),n.buffers.color.setClear(Wa.r,Wa.g,Wa.b,_,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:x,addToRenderList:m,dispose:M}}function G2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(b,P,U,B,Y){let H=!1;const q=u(B,U,P);r!==q&&(r=q,l(r.object)),H=f(b,B,U,Y),H&&g(b,B,U,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(b,P,U,B),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,U){const B=U.wireframe===!0;let Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let H=Y[P.id];H===void 0&&(H={},Y[P.id]=H);let q=H[B];return q===void 0&&(q=d(c()),H[B]=q),q}function d(b){const P=[],U=[],B=[];for(let Y=0;Y<e;Y++)P[Y]=0,U[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,P,U,B){const Y=r.attributes,H=P.attributes;let q=0;const Z=U.getAttributes();for(const O in Z)if(Z[O].location>=0){const ot=Y[O];let _t=H[O];if(_t===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),ot===void 0||ot.attribute!==_t||_t&&ot.data!==_t.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function g(b,P,U,B){const Y={},H=P.attributes;let q=0;const Z=U.getAttributes();for(const O in Z)if(Z[O].location>=0){let ot=H[O];ot===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(ot=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(ot=b.instanceColor));const _t={};_t.attribute=ot,ot&&ot.data&&(_t.data=ot.data),Y[O]=_t,q++}r.attributes=Y,r.attributesNum=q,r.index=B}function x(){const b=r.newAttributes;for(let P=0,U=b.length;P<U;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const U=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;U[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),Y[b]!==P&&(i.vertexAttribDivisor(b,P),Y[b]=P)}function M(){const b=r.newAttributes,P=r.enabledAttributes;for(let U=0,B=P.length;U<B;U++)P[U]!==b[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function v(b,P,U,B,Y,H,q){q===!0?i.vertexAttribIPointer(b,P,U,Y,H):i.vertexAttribPointer(b,P,U,B,Y,H)}function _(b,P,U,B){x();const Y=B.attributes,H=U.getAttributes(),q=P.defaultAttributeValues;for(const Z in H){const O=H[Z];if(O.location>=0){let Q=Y[Z];if(Q===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){const ot=Q.normalized,_t=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;const Ut=Dt.buffer,re=Dt.type,Gt=Dt.bytesPerElement,$=re===i.INT||re===i.UNSIGNED_INT||Q.gpuType===uh;if(Q.isInterleavedBufferAttribute){const et=Q.data,xt=et.stride,kt=Q.offset;if(et.isInstancedInterleavedBuffer){for(let wt=0;wt<O.locationSize;wt++)p(O.location+wt,et.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let wt=0;wt<O.locationSize;wt++)m(O.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let wt=0;wt<O.locationSize;wt++)v(O.location+wt,_t/O.locationSize,re,ot,xt*Gt,(kt+_t/O.locationSize*wt)*Gt,$)}else{if(Q.isInstancedBufferAttribute){for(let et=0;et<O.locationSize;et++)p(O.location+et,Q.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let et=0;et<O.locationSize;et++)m(O.location+et);i.bindBuffer(i.ARRAY_BUFFER,Ut);for(let et=0;et<O.locationSize;et++)v(O.location+et,_t/O.locationSize,re,ot,_t*Gt,_t/O.locationSize*et*Gt,$)}}else if(q!==void 0){const ot=q[Z];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(O.location,ot);break;case 3:i.vertexAttrib3fv(O.location,ot);break;case 4:i.vertexAttrib4fv(O.location,ot);break;default:i.vertexAttrib1fv(O.location,ot)}}}}M()}function w(){k();for(const b in n){const P=n[b];for(const U in P){const B=P[U];for(const Y in B)h(B[Y].object),delete B[Y];delete P[U]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const U in P){const B=P[U];for(const Y in B)h(B[Y].object),delete B[Y];delete P[U]}delete n[b.id]}function A(b){for(const P in n){const U=n[P];if(U[b.id]===void 0)continue;const B=U[b.id];for(const Y in B)h(B[Y].object),delete B[Y];delete U[b.id]}}function k(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function W2(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function X2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const k=A===oa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Yn&&!k)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function q2(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Si,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,v=M*4;let _=p.clippingState||null;c.value=_,_=h(g,d,v,f);for(let w=0;w!==v;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=c.value,g!==!0||m===null){const p=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Y2(i){let t=new WeakMap;function e(a,o){return o===nl?a.mapping=Xs:o===il&&(a.mapping=qs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===nl||o===il)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new lx(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Us=4,_d=[.125,.215,.35,.446,.526,.582],$i=20,uc=new Rh,Md=new Ct;let dc=null,fc=0,pc=0,mc=!1;const Xi=(1+Math.sqrt(5))/2,Ts=1/Xi,yd=[new I(-Xi,Ts,0),new I(Xi,Ts,0),new I(-Ts,0,Xi),new I(Ts,0,Xi),new I(0,Xi,-Ts),new I(0,Xi,Ts),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Z2=new I;class bd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Z2}=r;dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dc,fc,pc),this._renderer.xr.enabled=mc,t.scissorTest=!1,Xa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),pc=this._renderer.getActiveMipmapLevel(),mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:oa,format:Nn,colorSpace:Ys,depthBuffer:!1},s=Sd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$2(r)),this._blurMaterial=j2(r,t,e)}return s}_compileMaterial(t){const e=new de(this._lodPlanes[0],t);this._renderer.compile(e,uc)}_sceneToCubeUV(t,e,n,s,r){const c=new Un(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Md),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const x=new Ne({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new de(new pi,x);let p=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(Md),p=!0);for(let v=0;v<6;v++){const _=v%3;_===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):_===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));const w=this._cubeSize;Xa(s,_*w,v>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Xs||t.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Xa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,uc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yd[(s-r-1)%yd.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new de(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*$i-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):$i;m>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);const p=[];let M=0;for(let A=0;A<$i;++A){const k=A/x,S=Math.exp(-k*k/2);p.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const _=this._sizeLods[s],w=3*_*(s>v-Us?s-v+Us:0),T=4*(this._cubeSize-_);Xa(e,w,T,3*_,2*_),c.setRenderTarget(e),c.render(u,uc)}}function $2(i){const t=[],e=[],n=[];let s=i;const r=i-Us+1+_d.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Us?c=_d[a-i+Us-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,k=T>2?0:-1,S=[A,k,0,A+2/3,k,0,A+2/3,k+1,0,A,k,0,A+2/3,k+1,0,A,k+1,0];M.set(S,x*g*T),v.set(d,m*g*T);const b=[T,T,T,T,T,T];_.set(b,p*g*T)}const w=new Ee;w.setAttribute("position",new un(M,x)),w.setAttribute("uv",new un(v,m)),w.setAttribute("faceIndex",new un(_,p)),t.push(w),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sd(i,t,e){const n=new is(i,t,e);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function j2(i,t,e){const n=new Float32Array($i),s=new I(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function wd(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ed(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function K2(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===nl||c===il,h=c===Xs||c===qs;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new bd(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new bd(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function J2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Jr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Q2(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let v=0,_=M.length;v<_;v+=3){const w=M[v+0],T=M[v+1],A=M[v+2];d.push(w,T,T,A,A,w)}}else if(g!==void 0){const M=g.array;x=g.version;for(let v=0,_=M.length/3-1;v<_;v+=3){const w=v+0,T=v+1,A=v+2;d.push(w,T,T,A,A,w)}}else return;const m=new(Wf(d)?Zf:Yf)(d,1);m.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function tM(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function eM(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nM(i,t,e){const n=new WeakMap,s=new Le;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let b=function(){k.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let w=o.attributes.position.count*_,T=1;w>t.maxTextureSize&&(T=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const A=new Float32Array(w*T*4*u),k=new Xf(A,w,T,u);k.type=Yn,k.needsUpdate=!0;const S=_*4;for(let P=0;P<u;P++){const U=p[P],B=M[P],Y=v[P],H=w*T*4*P;for(let q=0;q<U.count;q++){const Z=q*S;g===!0&&(s.fromBufferAttribute(U,q),A[H+Z+0]=s.x,A[H+Z+1]=s.y,A[H+Z+2]=s.z,A[H+Z+3]=0),x===!0&&(s.fromBufferAttribute(B,q),A[H+Z+4]=s.x,A[H+Z+5]=s.y,A[H+Z+6]=s.z,A[H+Z+7]=0),m===!0&&(s.fromBufferAttribute(Y,q),A[H+Z+8]=s.x,A[H+Z+9]=s.y,A[H+Z+10]=s.z,A[H+Z+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:k,size:new lt(w,T)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function iM(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const mp=new je,Td=new ep(1,1),gp=new Xf,xp=new q1,vp=new Kf,Ad=[],Cd=[],Rd=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);function tr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ro(i,t){let e=Cd[t];e===void 0&&(e=new Int32Array(t),Cd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function aM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function oM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function cM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),Oe(e,n)}}function lM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),Oe(e,n)}}function hM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),Oe(e,n)}}function uM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function fM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function pM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function mM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function xM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function vM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function _M(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Td.compareFunction=Gf,r=Td):r=mp,e.setTexture2D(t||r,s)}function MM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xp,s)}function yM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vp,s)}function bM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gp,s)}function SM(i){switch(i){case 5126:return sM;case 35664:return rM;case 35665:return aM;case 35666:return oM;case 35674:return cM;case 35675:return lM;case 35676:return hM;case 5124:case 35670:return uM;case 35667:case 35671:return dM;case 35668:case 35672:return fM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return xM;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return bM}}function wM(i,t){i.uniform1fv(this.addr,t)}function EM(i,t){const e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function TM(i,t){const e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function AM(i,t){const e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function CM(i,t){const e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function RM(i,t){const e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function PM(i,t){const e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function LM(i,t){i.uniform1iv(this.addr,t)}function kM(i,t){i.uniform2iv(this.addr,t)}function IM(i,t){i.uniform3iv(this.addr,t)}function DM(i,t){i.uniform4iv(this.addr,t)}function UM(i,t){i.uniform1uiv(this.addr,t)}function zM(i,t){i.uniform2uiv(this.addr,t)}function NM(i,t){i.uniform3uiv(this.addr,t)}function FM(i,t){i.uniform4uiv(this.addr,t)}function OM(i,t,e){const n=this.cache,s=t.length,r=Ro(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mp,r[a])}function BM(i,t,e){const n=this.cache,s=t.length,r=Ro(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xp,r[a])}function HM(i,t,e){const n=this.cache,s=t.length,r=Ro(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||vp,r[a])}function VM(i,t,e){const n=this.cache,s=t.length,r=Ro(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gp,r[a])}function GM(i){switch(i){case 5126:return wM;case 35664:return EM;case 35665:return TM;case 35666:return AM;case 35674:return CM;case 35675:return RM;case 35676:return PM;case 5124:case 35670:return LM;case 35667:case 35671:return kM;case 35668:case 35672:return IM;case 35669:case 35673:return DM;case 5125:return UM;case 36294:return zM;case 36295:return NM;case 36296:return FM;case 35678:case 36198:case 36298:case 36306:case 35682:return OM;case 35679:case 36299:case 36307:return BM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return VM}}class WM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=SM(e.type)}}class XM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=GM(e.type)}}class qM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const gc=/(\w+)(\])?(\[|\.)?/g;function kd(i,t){i.seq.push(t),i.map[t.id]=t}function YM(i,t,e){const n=i.name,s=n.length;for(gc.lastIndex=0;;){const r=gc.exec(n),a=gc.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kd(e,l===void 0?new WM(o,i,t):new XM(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new qM(o),kd(e,u)),e=u}}}class lo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);YM(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Id(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ZM=37297;let $M=0;function jM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Dd=new Zt;function KM(i){le._getMatrix(Dd,le.workingColorSpace,i);const t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case mo:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ud(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jM(i.getShaderSource(t),o)}else return r}function JM(i,t){const e=KM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function QM(i,t){let e;switch(t){case r1:e="Linear";break;case a1:e="Reinhard";break;case o1:e="Cineon";break;case c1:e="ACESFilmic";break;case h1:e="AgX";break;case u1:e="Neutral";break;case l1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qa=new I;function ty(){le.getLuminanceCoefficients(qa);const i=qa.x.toFixed(4),t=qa.y.toFixed(4),e=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ey(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function ny(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function iy(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lr(i){return i!==""}function zd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ol(i){return i.replace(sy,ay)}const ry=new Map;function ay(i,t){let e=$t[t];if(e===void 0){const n=ry.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ol(e)}const oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(oy,cy)}function cy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ly(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Df?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fg?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(t="SHADOWMAP_TYPE_VSM"),t}function hy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function uy(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===qs&&(t="ENVMAP_MODE_REFRACTION"),t}function dy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hh:t="ENVMAP_BLENDING_MULTIPLY";break;case i1:t="ENVMAP_BLENDING_MIX";break;case s1:t="ENVMAP_BLENDING_ADD";break}return t}function fy(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function py(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=ly(e),l=hy(e),h=uy(e),u=dy(e),d=fy(e),f=ey(e),g=ny(r),x=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Lr).join(`
`),p.length>0&&(p+=`
`)):(m=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),p=[Od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?$t.tonemapping_pars_fragment:"",e.toneMapping!==Li?QM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,JM("linearToOutputTexel",e.outputColorSpace),ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Ol(a),a=zd(a,e),a=Nd(a,e),o=Ol(o),o=zd(o,e),o=Nd(o,e),a=Fd(a),o=Fd(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=M+m+a,_=M+p+o,w=Id(s,s.VERTEX_SHADER,v),T=Id(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(w)||"",Y=s.getShaderInfoLog(T)||"",H=U.trim(),q=B.trim(),Z=Y.trim();let O=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{const ot=Ud(s,w,"vertex"),_t=Ud(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+ot+`
`+_t)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(q===""||Z==="")&&(Q=!1);Q&&(P.diagnostics={runnable:O,programLog:H,vertexShader:{log:q,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(w),s.deleteShader(T),k=new lo(s,x),S=iy(s,x)}let k;this.getUniforms=function(){return k===void 0&&A(this),k};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,ZM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$M++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}let my=0;class gy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new xy(t),e.set(t,n)),n}}class xy{constructor(t){this.id=my++,this.code=t,this.usedTimes=0}}function vy(i,t,e,n,s,r,a){const o=new yh,c=new gy,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,P,U,B){const Y=U.fog,H=B.geometry,q=S.isMeshStandardMaterial?U.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||q),O=Z&&Z.mapping===To?Z.image.height:null,Q=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ot=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_t=ot!==void 0?ot.length:0;let Dt=0;H.morphAttributes.position!==void 0&&(Dt=1),H.morphAttributes.normal!==void 0&&(Dt=2),H.morphAttributes.color!==void 0&&(Dt=3);let Ut,re,Gt,$;if(Q){const he=Gn[Q];Ut=he.vertexShader,re=he.fragmentShader}else Ut=S.vertexShader,re=S.fragmentShader,c.update(S),Gt=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const et=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),kt=B.isInstancedMesh===!0,wt=B.isBatchedMesh===!0,Kt=!!S.map,ie=!!S.matcap,L=!!Z,nt=!!S.aoMap,J=!!S.lightMap,j=!!S.bumpMap,K=!!S.normalMap,ut=!!S.displacementMap,it=!!S.emissiveMap,dt=!!S.metalnessMap,Wt=!!S.roughnessMap,Ht=S.anisotropy>0,C=S.clearcoat>0,y=S.dispersion>0,F=S.iridescence>0,R=S.sheen>0,V=S.transmission>0,G=Ht&&!!S.anisotropyMap,Mt=C&&!!S.clearcoatMap,ht=C&&!!S.clearcoatNormalMap,St=C&&!!S.clearcoatRoughnessMap,Et=F&&!!S.iridescenceMap,st=F&&!!S.iridescenceThicknessMap,ft=R&&!!S.sheenColorMap,It=R&&!!S.sheenRoughnessMap,yt=!!S.specularMap,mt=!!S.specularColorMap,qt=!!S.specularIntensityMap,D=V&&!!S.transmissionMap,ct=V&&!!S.thicknessMap,pt=!!S.gradientMap,Tt=!!S.alphaMap,rt=S.alphaTest>0,tt=!!S.alphaHash,Rt=!!S.extensions;let Yt=Li;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const ye={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Ut,fragmentShader:re,defines:S.defines,customVertexShaderID:Gt,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:wt,batchingColor:wt&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ys,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:ie,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:O,aoMap:nt,lightMap:J,bumpMap:j,normalMap:K,displacementMap:d&&ut,emissiveMap:it,normalMapObjectSpace:K&&S.normalMapType===m1,normalMapTangentSpace:K&&S.normalMapType===xh,metalnessMap:dt,roughnessMap:Wt,anisotropy:Ht,anisotropyMap:G,clearcoat:C,clearcoatMap:Mt,clearcoatNormalMap:ht,clearcoatRoughnessMap:St,dispersion:y,iridescence:F,iridescenceMap:Et,iridescenceThicknessMap:st,sheen:R,sheenColorMap:ft,sheenRoughnessMap:It,specularMap:yt,specularColorMap:mt,specularIntensityMap:qt,transmission:V,transmissionMap:D,thicknessMap:ct,gradientMap:pt,opaque:S.transparent===!1&&S.blending===Vs&&S.alphaToCoverage===!1,alphaMap:Tt,alphaTest:rt,alphaHash:tt,combine:S.combine,mapUv:Kt&&x(S.map.channel),aoMapUv:nt&&x(S.aoMap.channel),lightMapUv:J&&x(S.lightMap.channel),bumpMapUv:j&&x(S.bumpMap.channel),normalMapUv:K&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:it&&x(S.emissiveMap.channel),metalnessMapUv:dt&&x(S.metalnessMap.channel),roughnessMapUv:Wt&&x(S.roughnessMap.channel),anisotropyMapUv:G&&x(S.anisotropyMap.channel),clearcoatMapUv:Mt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:st&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:It&&x(S.sheenRoughnessMap.channel),specularMapUv:yt&&x(S.specularMap.channel),specularColorMapUv:mt&&x(S.specularColorMap.channel),specularIntensityMapUv:qt&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:Tt&&x(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(K||Ht),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(Kt||Tt),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:B.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:it&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===$e,flipSided:S.side===ln,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Rt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function p(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(M(b,S),v(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function M(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const b=g[S.type];let P;if(b){const U=Gn[b];P=rx.clone(U.uniforms)}else P=S.uniforms;return P}function w(S,b){let P;for(let U=0,B=h.length;U<B;U++){const Y=h[U];if(Y.cacheKey===b){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new py(i,b,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:k}}function _y(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function My(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||My),n.length>1&&n.sort(d||Bd),s.length>1&&s.sort(d||Bd)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function yy(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Hd,i.set(n,[a])):s>=r.length?(a=new Hd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function by(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ct};break;case"SpotLight":e={position:new I,direction:new I,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Sy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let wy=0;function Ey(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ty(i){const t=new by,e=Sy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,r=new xe,a=new xe;function o(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,v=0,_=0,w=0,T=0,A=0;l.sort(Ey);for(let S=0,b=l.length;S<b;S++){const P=l[S],U=P.color,B=P.intensity,Y=P.distance,H=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=U.r*B,u+=U.g*B,d+=U.b*B;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],B);A++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,O=e.get(P);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=P.shadow.matrix,M++}n.directional[f]=q,f++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(U).multiplyScalar(B),q.distance=Y,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[x]=q;const Z=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,Z.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=Z.matrix,P.castShadow){const O=e.get(P);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=H,_++}x++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(U).multiplyScalar(B),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=q,m++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const Z=P.shadow,O=e.get(P);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=P.shadow.matrix,v++}n.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(B),q.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const k=n.hash;(k.directionalLength!==f||k.pointLength!==g||k.spotLength!==x||k.rectAreaLength!==m||k.hemiLength!==p||k.numDirectionalShadows!==M||k.numPointShadows!==v||k.numSpotShadows!==_||k.numSpotMaps!==w||k.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,k.directionalLength=f,k.pointLength=g,k.spotLength=x,k.rectAreaLength=m,k.hemiLength=p,k.numDirectionalShadows=M,k.numPointShadows=v,k.numSpotShadows=_,k.numSpotMaps=w,k.numLightProbes=A,n.version=wy++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const v=l[p];if(v.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Vd(i){const t=new Ty(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Ay(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Vd(i),t.set(s,[o])):r>=a.length?(o=new Vd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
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
}`;function Py(i,t,e){let n=new wh;const s=new lt,r=new lt,a=new Le,o=new Qx({depthPacking:p1}),c=new tv,l={},h=e.maxTextureSize,u={[ki]:ln,[ln]:ki,[$e]:$e},d=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Cy,fragmentShader:Ry}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ee;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new de(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Df;let p=this.type;this.render=function(T,A,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Pi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=p!==ri&&this.type===ri,Y=p===ri&&this.type!==ri;for(let H=0,q=T.length;H<q;H++){const Z=T[H],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const Q=O.getFrameExtents();if(s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||B===!0||Y===!0){const _t=this.type!==ri?{minFilter:hn,magFilter:hn}:{};O.map!==null&&O.map.dispose(),O.map=new is(s.x,s.y,_t),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const ot=O.getViewportCount();for(let _t=0;_t<ot;_t++){const Dt=O.getViewport(_t);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),U.viewport(a),O.updateMatrices(Z,_t),n=O.getFrustum(),_(A,k,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===ri&&M(O,k),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,P)};function M(T,A){const k=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new is(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,k,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,k,f,x,null)}function v(T,A,k,S){let b=null;const P=k.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=k.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=b.uuid,B=A.uuid;let Y=l[U];Y===void 0&&(Y={},l[U]=Y);let H=Y[B];H===void 0&&(H=b.clone(),Y[B]=H,A.addEventListener("dispose",w)),b=H}if(b.visible=A.visible,b.wireframe=A.wireframe,S===ri?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,k.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=i.properties.get(b);U.light=k}return b}function _(T,A,k,S,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ri)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld);const B=t.update(T),Y=T.material;if(Array.isArray(Y)){const H=B.groups;for(let q=0,Z=H.length;q<Z;q++){const O=H[q],Q=Y[O.materialIndex];if(Q&&Q.visible){const ot=v(T,Q,S,b);T.onBeforeShadow(i,T,A,k,B,ot,O),i.renderBufferDirect(k,null,B,ot,T,O),T.onAfterShadow(i,T,A,k,B,ot,O)}}}else if(Y.visible){const H=v(T,Y,S,b);T.onBeforeShadow(i,T,A,k,B,H,null),i.renderBufferDirect(k,null,B,H,T,null),T.onAfterShadow(i,T,A,k,B,H,null)}}const U=T.children;for(let B=0,Y=U.length;B<Y;B++)_(U[B],A,k,S,b)}function w(T){T.target.removeEventListener("dispose",w);for(const k in l){const S=l[k],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Ly={[$c]:jc,[Kc]:tl,[Jc]:el,[Ws]:Qc,[jc]:$c,[tl]:Kc,[el]:Jc,[Qc]:Ws};function ky(i,t){function e(){let D=!1;const ct=new Le;let pt=null;const Tt=new Le(0,0,0,0);return{setMask:function(rt){pt!==rt&&!D&&(i.colorMask(rt,rt,rt,rt),pt=rt)},setLocked:function(rt){D=rt},setClear:function(rt,tt,Rt,Yt,ye){ye===!0&&(rt*=Yt,tt*=Yt,Rt*=Yt),ct.set(rt,tt,Rt,Yt),Tt.equals(ct)===!1&&(i.clearColor(rt,tt,Rt,Yt),Tt.copy(ct))},reset:function(){D=!1,pt=null,Tt.set(-1,0,0,0)}}}function n(){let D=!1,ct=!1,pt=null,Tt=null,rt=null;return{setReversed:function(tt){if(ct!==tt){const Rt=t.get("EXT_clip_control");tt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ct=tt;const Yt=rt;rt=null,this.setClear(Yt)}},getReversed:function(){return ct},setTest:function(tt){tt?et(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(tt){pt!==tt&&!D&&(i.depthMask(tt),pt=tt)},setFunc:function(tt){if(ct&&(tt=Ly[tt]),Tt!==tt){switch(tt){case $c:i.depthFunc(i.NEVER);break;case jc:i.depthFunc(i.ALWAYS);break;case Kc:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case Jc:i.depthFunc(i.EQUAL);break;case Qc:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=tt}},setLocked:function(tt){D=tt},setClear:function(tt){rt!==tt&&(ct&&(tt=1-tt),i.clearDepth(tt),rt=tt)},reset:function(){D=!1,pt=null,Tt=null,rt=null,ct=!1}}}function s(){let D=!1,ct=null,pt=null,Tt=null,rt=null,tt=null,Rt=null,Yt=null,ye=null;return{setTest:function(he){D||(he?et(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(he){ct!==he&&!D&&(i.stencilMask(he),ct=he)},setFunc:function(he,Jn,On){(pt!==he||Tt!==Jn||rt!==On)&&(i.stencilFunc(he,Jn,On),pt=he,Tt=Jn,rt=On)},setOp:function(he,Jn,On){(tt!==he||Rt!==Jn||Yt!==On)&&(i.stencilOp(he,Jn,On),tt=he,Rt=Jn,Yt=On)},setLocked:function(he){D=he},setClear:function(he){ye!==he&&(i.clearStencil(he),ye=he)},reset:function(){D=!1,ct=null,pt=null,Tt=null,rt=null,tt=null,Rt=null,Yt=null,ye=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,w=null,T=null,A=new Ct(0,0,0),k=0,S=!1,b=null,P=null,U=null,B=null,Y=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Z=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),q=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),q=Z>=2);let Q=null,ot={};const _t=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Ut=new Le().fromArray(_t),re=new Le().fromArray(Dt);function Gt(D,ct,pt,Tt){const rt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(D,tt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Rt=0;Rt<pt;Rt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(ct+Rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return tt}const $={};$[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(Ws),j(!1),K(Pu),et(i.CULL_FACE),nt(Pi);function et(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function xt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function kt(D,ct){return u[D]!==ct?(i.bindFramebuffer(D,ct),u[D]=ct,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function wt(D,ct){let pt=f,Tt=!1;if(D){pt=d.get(ct),pt===void 0&&(pt=[],d.set(ct,pt));const rt=D.textures;if(pt.length!==rt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Rt=rt.length;tt<Rt;tt++)pt[tt]=i.COLOR_ATTACHMENT0+tt;pt.length=rt.length,Tt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(pt)}function Kt(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const ie={[Zi]:i.FUNC_ADD,[Bg]:i.FUNC_SUBTRACT,[Hg]:i.FUNC_REVERSE_SUBTRACT};ie[Vg]=i.MIN,ie[Gg]=i.MAX;const L={[Wg]:i.ZERO,[Xg]:i.ONE,[qg]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[Jg]:i.SRC_ALPHA_SATURATE,[jg]:i.DST_COLOR,[Zg]:i.DST_ALPHA,[Yg]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[Kg]:i.ONE_MINUS_DST_COLOR,[$g]:i.ONE_MINUS_DST_ALPHA,[Qg]:i.CONSTANT_COLOR,[t1]:i.ONE_MINUS_CONSTANT_COLOR,[e1]:i.CONSTANT_ALPHA,[n1]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(D,ct,pt,Tt,rt,tt,Rt,Yt,ye,he){if(D===Pi){x===!0&&(xt(i.BLEND),x=!1);return}if(x===!1&&(et(i.BLEND),x=!0),D!==Og){if(D!==m||he!==S){if((p!==Zi||_!==Zi)&&(i.blendEquation(i.FUNC_ADD),p=Zi,_=Zi),he)switch(D){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFunc(i.ONE,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ku:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,v=null,w=null,T=null,A.set(0,0,0),k=0,m=D,S=he}return}rt=rt||ct,tt=tt||pt,Rt=Rt||Tt,(ct!==p||rt!==_)&&(i.blendEquationSeparate(ie[ct],ie[rt]),p=ct,_=rt),(pt!==M||Tt!==v||tt!==w||Rt!==T)&&(i.blendFuncSeparate(L[pt],L[Tt],L[tt],L[Rt]),M=pt,v=Tt,w=tt,T=Rt),(Yt.equals(A)===!1||ye!==k)&&(i.blendColor(Yt.r,Yt.g,Yt.b,ye),A.copy(Yt),k=ye),m=D,S=!1}function J(D,ct){D.side===$e?xt(i.CULL_FACE):et(i.CULL_FACE);let pt=D.side===ln;ct&&(pt=!pt),j(pt),D.blending===Vs&&D.transparent===!1?nt(Pi):nt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const Tt=D.stencilWrite;o.setTest(Tt),Tt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),it(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function K(D){D!==zg?(et(i.CULL_FACE),D!==P&&(D===Pu?i.cullFace(i.BACK):D===Ng?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),P=D}function ut(D){D!==U&&(q&&i.lineWidth(D),U=D)}function it(D,ct,pt){D?(et(i.POLYGON_OFFSET_FILL),(B!==ct||Y!==pt)&&(i.polygonOffset(ct,pt),B=ct,Y=pt)):xt(i.POLYGON_OFFSET_FILL)}function dt(D){D?et(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function Wt(D){D===void 0&&(D=i.TEXTURE0+H-1),Q!==D&&(i.activeTexture(D),Q=D)}function Ht(D,ct,pt){pt===void 0&&(Q===null?pt=i.TEXTURE0+H-1:pt=Q);let Tt=ot[pt];Tt===void 0&&(Tt={type:void 0,texture:void 0},ot[pt]=Tt),(Tt.type!==D||Tt.texture!==ct)&&(Q!==pt&&(i.activeTexture(pt),Q=pt),i.bindTexture(D,ct||$[D]),Tt.type=D,Tt.texture=ct)}function C(){const D=ot[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function R(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(D){Ut.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Ut.copy(D))}function It(D){re.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function yt(D,ct){let pt=l.get(ct);pt===void 0&&(pt=new WeakMap,l.set(ct,pt));let Tt=pt.get(D);Tt===void 0&&(Tt=i.getUniformBlockIndex(ct,D.name),pt.set(D,Tt))}function mt(D,ct){const Tt=l.get(ct).get(D);c.get(ct)!==Tt&&(i.uniformBlockBinding(ct,Tt,D.__bindingPointIndex),c.set(ct,Tt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,ot={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,v=null,_=null,w=null,T=null,A=new Ct(0,0,0),k=0,S=!1,b=null,P=null,U=null,B=null,Y=null,Ut.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:xt,bindFramebuffer:kt,drawBuffers:wt,useProgram:Kt,setBlending:nt,setMaterial:J,setFlipSided:j,setCullFace:K,setLineWidth:ut,setPolygonOffset:it,setScissorTest:dt,activeTexture:Wt,bindTexture:Ht,unbindTexture:C,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:Et,texImage3D:st,updateUBOMapping:yt,uniformBlockBinding:mt,texStorage2D:ht,texStorage3D:St,texSubImage2D:R,texSubImage3D:V,compressedTexSubImage2D:G,compressedTexSubImage3D:Mt,scissor:ft,viewport:It,reset:qt}}function Iy(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new lt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,y){return f?new OffscreenCanvas(C,y):xo("canvas")}function x(C,y,F){let R=1;const V=Ht(C);if((V.width>F||V.height>F)&&(R=F/Math.max(V.width,V.height)),R<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const G=Math.floor(R*V.width),Mt=Math.floor(R*V.height);u===void 0&&(u=g(G,Mt));const ht=y?g(G,Mt):u;return ht.width=G,ht.height=Mt,ht.getContext("2d").drawImage(C,0,0,G,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+G+"x"+Mt+")."),ht}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,y,F,R,V=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let G=y;if(y===i.RED&&(F===i.FLOAT&&(G=i.R32F),F===i.HALF_FLOAT&&(G=i.R16F),F===i.UNSIGNED_BYTE&&(G=i.R8)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.R8UI),F===i.UNSIGNED_SHORT&&(G=i.R16UI),F===i.UNSIGNED_INT&&(G=i.R32UI),F===i.BYTE&&(G=i.R8I),F===i.SHORT&&(G=i.R16I),F===i.INT&&(G=i.R32I)),y===i.RG&&(F===i.FLOAT&&(G=i.RG32F),F===i.HALF_FLOAT&&(G=i.RG16F),F===i.UNSIGNED_BYTE&&(G=i.RG8)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RG8UI),F===i.UNSIGNED_SHORT&&(G=i.RG16UI),F===i.UNSIGNED_INT&&(G=i.RG32UI),F===i.BYTE&&(G=i.RG8I),F===i.SHORT&&(G=i.RG16I),F===i.INT&&(G=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGB8UI),F===i.UNSIGNED_SHORT&&(G=i.RGB16UI),F===i.UNSIGNED_INT&&(G=i.RGB32UI),F===i.BYTE&&(G=i.RGB8I),F===i.SHORT&&(G=i.RGB16I),F===i.INT&&(G=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),F===i.UNSIGNED_INT&&(G=i.RGBA32UI),F===i.BYTE&&(G=i.RGBA8I),F===i.SHORT&&(G=i.RGBA16I),F===i.INT&&(G=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),y===i.RGBA){const Mt=V?mo:le.getTransfer(R);F===i.FLOAT&&(G=i.RGBA32F),F===i.HALF_FLOAT&&(G=i.RGBA16F),F===i.UNSIGNED_BYTE&&(G=Mt===pe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function _(C,y){let F;return C?y===null||y===ns||y===Zr?F=i.DEPTH24_STENCIL8:y===Yn?F=i.DEPTH32F_STENCIL8:y===Yr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ns||y===Zr?F=i.DEPTH_COMPONENT24:y===Yn?F=i.DEPTH_COMPONENT32F:y===Yr&&(F=i.DEPTH_COMPONENT16),F}function w(C,y){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==Rn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function T(C){const y=C.target;y.removeEventListener("dispose",T),k(y),y.isVideoTexture&&h.delete(y)}function A(C){const y=C.target;y.removeEventListener("dispose",A),b(y)}function k(C){const y=n.get(C);if(y.__webglInit===void 0)return;const F=C.source,R=d.get(F);if(R){const V=R[y.__cacheKey];V.usedTimes--,V.usedTimes===0&&S(C),Object.keys(R).length===0&&d.delete(F)}n.remove(C)}function S(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const F=C.source,R=d.get(F);delete R[y.__cacheKey],a.memory.textures--}function b(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(y.__webglFramebuffer[R]))for(let V=0;V<y.__webglFramebuffer[R].length;V++)i.deleteFramebuffer(y.__webglFramebuffer[R][V]);else i.deleteFramebuffer(y.__webglFramebuffer[R]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[R])}else{if(Array.isArray(y.__webglFramebuffer))for(let R=0;R<y.__webglFramebuffer.length;R++)i.deleteFramebuffer(y.__webglFramebuffer[R]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let R=0;R<y.__webglColorRenderbuffer.length;R++)y.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[R]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const F=C.textures;for(let R=0,V=F.length;R<V;R++){const G=n.get(F[R]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove(F[R])}n.remove(C)}let P=0;function U(){P=0}function B(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function Y(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function H(C,y){const F=n.get(C);if(C.isVideoTexture&&dt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){const R=C.image;if(R===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(R.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,C,y);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function q(C,y){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){$(F,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function Z(C,y){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){$(F,C,y);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function O(C,y){const F=n.get(C);if(C.version>0&&F.__version!==C.version){et(F,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}const Q={[sl]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[rl]:i.MIRRORED_REPEAT},ot={[hn]:i.NEAREST,[d1]:i.NEAREST_MIPMAP_NEAREST,[xa]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},_t={[g1]:i.NEVER,[b1]:i.ALWAYS,[x1]:i.LESS,[Gf]:i.LEQUAL,[v1]:i.EQUAL,[y1]:i.GEQUAL,[_1]:i.GREATER,[M1]:i.NOTEQUAL};function Dt(C,y){if(y.type===Yn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Rn||y.magFilter===zo||y.magFilter===xa||y.magFilter===Qi||y.minFilter===Rn||y.minFilter===zo||y.minFilter===xa||y.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ot[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ot[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hn||y.minFilter!==xa&&y.minFilter!==Qi||y.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ut(C,y){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",T));const R=y.source;let V=d.get(R);V===void 0&&(V={},d.set(R,V));const G=Y(y);if(G!==C.__cacheKey){V[G]===void 0&&(V[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),V[G].usedTimes++;const Mt=V[C.__cacheKey];Mt!==void 0&&(V[C.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(y)),C.__cacheKey=G,C.__webglTexture=V[G].texture}return F}function re(C,y,F){return Math.floor(Math.floor(C/F)/y)}function Gt(C,y,F,R){const G=C.updateRanges;if(G.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,R,y.data);else{G.sort((st,ft)=>st.start-ft.start);let Mt=0;for(let st=1;st<G.length;st++){const ft=G[Mt],It=G[st],yt=ft.start+ft.count,mt=re(It.start,y.width,4),qt=re(ft.start,y.width,4);It.start<=yt+1&&mt===qt&&re(It.start+It.count-1,y.width,4)===mt?ft.count=Math.max(ft.count,It.start+It.count-ft.start):(++Mt,G[Mt]=It)}G.length=Mt+1;const ht=i.getParameter(i.UNPACK_ROW_LENGTH),St=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let st=0,ft=G.length;st<ft;st++){const It=G[st],yt=Math.floor(It.start/4),mt=Math.ceil(It.count/4),qt=yt%y.width,D=Math.floor(yt/y.width),ct=mt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,qt,D,ct,pt,F,R,y.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ht),i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function $(C,y,F){let R=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(R=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(R=i.TEXTURE_3D);const V=Ut(C,y),G=y.source;e.bindTexture(R,C.__webglTexture,i.TEXTURE0+F);const Mt=n.get(G);if(G.version!==Mt.__version||V===!0){e.activeTexture(i.TEXTURE0+F);const ht=le.getPrimaries(le.workingColorSpace),St=y.colorSpace===Ei?null:le.getPrimaries(y.colorSpace),Et=y.colorSpace===Ei||ht===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let st=x(y.image,!1,s.maxTextureSize);st=Wt(y,st);const ft=r.convert(y.format,y.colorSpace),It=r.convert(y.type);let yt=v(y.internalFormat,ft,It,y.colorSpace,y.isVideoTexture);Dt(R,y);let mt;const qt=y.mipmaps,D=y.isVideoTexture!==!0,ct=Mt.__version===void 0||V===!0,pt=G.dataReady,Tt=w(y,st);if(y.isDepthTexture)yt=_(y.format===jr,y.type),ct&&(D?e.texStorage2D(i.TEXTURE_2D,1,yt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,yt,st.width,st.height,0,ft,It,null));else if(y.isDataTexture)if(qt.length>0){D&&ct&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,qt[0].width,qt[0].height);for(let rt=0,tt=qt.length;rt<tt;rt++)mt=qt[rt],D?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,ft,It,mt.data):e.texImage2D(i.TEXTURE_2D,rt,yt,mt.width,mt.height,0,ft,It,mt.data);y.generateMipmaps=!1}else D?(ct&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,st.width,st.height),pt&&Gt(y,st,ft,It)):e.texImage2D(i.TEXTURE_2D,0,yt,st.width,st.height,0,ft,It,st.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,yt,qt[0].width,qt[0].height,st.depth);for(let rt=0,tt=qt.length;rt<tt;rt++)if(mt=qt[rt],y.format!==Nn)if(ft!==null)if(D){if(pt)if(y.layerUpdates.size>0){const Rt=vd(mt.width,mt.height,y.format,y.type);for(const Yt of y.layerUpdates){const ye=mt.data.subarray(Yt*Rt/mt.data.BYTES_PER_ELEMENT,(Yt+1)*Rt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,Yt,mt.width,mt.height,1,ft,ye)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,st.depth,ft,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,yt,mt.width,mt.height,st.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,st.depth,ft,It,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,yt,mt.width,mt.height,st.depth,0,ft,It,mt.data)}else{D&&ct&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,qt[0].width,qt[0].height);for(let rt=0,tt=qt.length;rt<tt;rt++)mt=qt[rt],y.format!==Nn?ft!==null?D?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,ft,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,yt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,mt.width,mt.height,ft,It,mt.data):e.texImage2D(i.TEXTURE_2D,rt,yt,mt.width,mt.height,0,ft,It,mt.data)}else if(y.isDataArrayTexture)if(D){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,yt,st.width,st.height,st.depth),pt)if(y.layerUpdates.size>0){const rt=vd(st.width,st.height,y.format,y.type);for(const tt of y.layerUpdates){const Rt=st.data.subarray(tt*rt/st.data.BYTES_PER_ELEMENT,(tt+1)*rt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,st.width,st.height,1,ft,It,Rt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,ft,It,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,st.width,st.height,st.depth,0,ft,It,st.data);else if(y.isData3DTexture)D?(ct&&e.texStorage3D(i.TEXTURE_3D,Tt,yt,st.width,st.height,st.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,ft,It,st.data)):e.texImage3D(i.TEXTURE_3D,0,yt,st.width,st.height,st.depth,0,ft,It,st.data);else if(y.isFramebufferTexture){if(ct)if(D)e.texStorage2D(i.TEXTURE_2D,Tt,yt,st.width,st.height);else{let rt=st.width,tt=st.height;for(let Rt=0;Rt<Tt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,yt,rt,tt,0,ft,It,null),rt>>=1,tt>>=1}}else if(qt.length>0){if(D&&ct){const rt=Ht(qt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,yt,rt.width,rt.height)}for(let rt=0,tt=qt.length;rt<tt;rt++)mt=qt[rt],D?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,ft,It,mt):e.texImage2D(i.TEXTURE_2D,rt,yt,ft,It,mt);y.generateMipmaps=!1}else if(D){if(ct){const rt=Ht(st);e.texStorage2D(i.TEXTURE_2D,Tt,yt,rt.width,rt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,It,st)}else e.texImage2D(i.TEXTURE_2D,0,yt,ft,It,st);m(y)&&p(R),Mt.__version=G.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function et(C,y,F){if(y.image.length!==6)return;const R=Ut(C,y),V=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F);const G=n.get(V);if(V.version!==G.__version||R===!0){e.activeTexture(i.TEXTURE0+F);const Mt=le.getPrimaries(le.workingColorSpace),ht=y.colorSpace===Ei?null:le.getPrimaries(y.colorSpace),St=y.colorSpace===Ei||Mt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Et=y.isCompressedTexture||y.image[0].isCompressedTexture,st=y.image[0]&&y.image[0].isDataTexture,ft=[];for(let tt=0;tt<6;tt++)!Et&&!st?ft[tt]=x(y.image[tt],!0,s.maxCubemapSize):ft[tt]=st?y.image[tt].image:y.image[tt],ft[tt]=Wt(y,ft[tt]);const It=ft[0],yt=r.convert(y.format,y.colorSpace),mt=r.convert(y.type),qt=v(y.internalFormat,yt,mt,y.colorSpace),D=y.isVideoTexture!==!0,ct=G.__version===void 0||R===!0,pt=V.dataReady;let Tt=w(y,It);Dt(i.TEXTURE_CUBE_MAP,y);let rt;if(Et){D&&ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,qt,It.width,It.height);for(let tt=0;tt<6;tt++){rt=ft[tt].mipmaps;for(let Rt=0;Rt<rt.length;Rt++){const Yt=rt[Rt];y.format!==Nn?yt!==null?D?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,0,0,Yt.width,Yt.height,yt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,qt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,0,0,Yt.width,Yt.height,yt,mt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,qt,Yt.width,Yt.height,0,yt,mt,Yt.data)}}}else{if(rt=y.mipmaps,D&&ct){rt.length>0&&Tt++;const tt=Ht(ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,qt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(st){D?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,ft[tt].width,ft[tt].height,yt,mt,ft[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,qt,ft[tt].width,ft[tt].height,0,yt,mt,ft[tt].data);for(let Rt=0;Rt<rt.length;Rt++){const ye=rt[Rt].image[tt].image;D?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,0,0,ye.width,ye.height,yt,mt,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,qt,ye.width,ye.height,0,yt,mt,ye.data)}}else{D?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt,mt,ft[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,qt,yt,mt,ft[tt]);for(let Rt=0;Rt<rt.length;Rt++){const Yt=rt[Rt];D?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,0,0,yt,mt,Yt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,qt,yt,mt,Yt.image[tt])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),G.__version=V.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function xt(C,y,F,R,V,G){const Mt=r.convert(F.format,F.colorSpace),ht=r.convert(F.type),St=v(F.internalFormat,Mt,ht,F.colorSpace),Et=n.get(y),st=n.get(F);if(st.__renderTarget=y,!Et.__hasExternalTextures){const ft=Math.max(1,y.width>>G),It=Math.max(1,y.height>>G);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,G,St,ft,It,y.depth,0,Mt,ht,null):e.texImage2D(V,G,St,ft,It,0,Mt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),it(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,R,V,st.__webglTexture,0,ut(y)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,R,V,st.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(C,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const R=y.depthTexture,V=R&&R.isDepthTexture?R.type:null,G=_(y.stencilBuffer,V),Mt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=ut(y);it(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,G,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,G,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,G,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,C)}else{const R=y.textures;for(let V=0;V<R.length;V++){const G=R[V],Mt=r.convert(G.format,G.colorSpace),ht=r.convert(G.type),St=v(G.internalFormat,Mt,ht,G.colorSpace),Et=ut(y);F&&it(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,St,y.width,y.height):it(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,St,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,St,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const R=n.get(y.depthTexture);R.__renderTarget=y,(!R.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H(y.depthTexture,0);const V=R.__webglTexture,G=ut(y);if(y.depthTexture.format===$r)it(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(y.depthTexture.format===jr)it(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Kt(C){const y=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const R=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),R){const V=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,R.removeEventListener("dispose",V)};R.addEventListener("dispose",V),y.__depthDisposeCallback=V}y.__boundDepthTexture=R}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const R=C.texture.mipmaps;R&&R.length>0?wt(y.__webglFramebuffer[0],C):wt(y.__webglFramebuffer,C)}else if(F){y.__webglDepthbuffer=[];for(let R=0;R<6;R++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[R]),y.__webglDepthbuffer[R]===void 0)y.__webglDepthbuffer[R]=i.createRenderbuffer(),kt(y.__webglDepthbuffer[R],C,!1);else{const V=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=y.__webglDepthbuffer[R];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,G)}}else{const R=C.texture.mipmaps;if(R&&R.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),kt(y.__webglDepthbuffer,C,!1);else{const V=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,G)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(C,y,F){const R=n.get(C);y!==void 0&&xt(R.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Kt(C)}function L(C){const y=C.texture,F=n.get(C),R=n.get(y);C.addEventListener("dispose",A);const V=C.textures,G=C.isWebGLCubeRenderTarget===!0,Mt=V.length>1;if(Mt||(R.__webglTexture===void 0&&(R.__webglTexture=i.createTexture()),R.__version=y.version,a.memory.textures++),G){F.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[ht]=[];for(let St=0;St<y.mipmaps.length;St++)F.__webglFramebuffer[ht][St]=i.createFramebuffer()}else F.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)F.__webglFramebuffer[ht]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ht=0,St=V.length;ht<St;ht++){const Et=n.get(V[ht]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&it(C)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ht=0;ht<V.length;ht++){const St=V[ht];F.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ht]);const Et=r.convert(St.format,St.colorSpace),st=r.convert(St.type),ft=v(St.internalFormat,Et,st,St.colorSpace,C.isXRRenderTarget===!0),It=ut(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,F.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)xt(F.__webglFramebuffer[ht][St],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,St);else xt(F.__webglFramebuffer[ht],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ht=0,St=V.length;ht<St;ht++){const Et=V[ht],st=n.get(Et);let ft=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,st.__webglTexture),Dt(ft,Et),xt(F.__webglFramebuffer,C,Et,i.COLOR_ATTACHMENT0+ht,ft,0),m(Et)&&p(ft)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,R.__webglTexture),Dt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)xt(F.__webglFramebuffer[St],C,y,i.COLOR_ATTACHMENT0,ht,St);else xt(F.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,ht,0);m(y)&&p(ht),e.unbindTexture()}C.depthBuffer&&Kt(C)}function nt(C){const y=C.textures;for(let F=0,R=y.length;F<R;F++){const V=y[F];if(m(V)){const G=M(C),Mt=n.get(V).__webglTexture;e.bindTexture(G,Mt),p(G),e.unbindTexture()}}}const J=[],j=[];function K(C){if(C.samples>0){if(it(C)===!1){const y=C.textures,F=C.width,R=C.height;let V=i.COLOR_BUFFER_BIT;const G=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(C),ht=y.length>1;if(ht)for(let Et=0;Et<y.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const St=C.texture.mipmaps;St&&St.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Et=0;Et<y.length;Et++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);const st=n.get(y[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,F,R,0,0,F,R,V,i.NEAREST),c===!0&&(J.length=0,j.length=0,J.push(i.COLOR_ATTACHMENT0+Et),C.depthBuffer&&C.resolveDepthBuffer===!1&&(J.push(G),j.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Et=0;Et<y.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);const st=n.get(y[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,st,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ut(C){return Math.min(s.maxSamples,C.samples)}function it(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function dt(C){const y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Wt(C,y){const F=C.colorSpace,R=C.format,V=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==Ys&&F!==Ei&&(le.getTransfer(F)===pe?(R!==Nn||V!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Ht(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=H,this.setTexture2DArray=q,this.setTexture3D=Z,this.setTextureCube=O,this.rebindTextures=ie,this.setupRenderTarget=L,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=it}function Dy(i,t){function e(n,s=Ei){let r;const a=le.getTransfer(s);if(n===jn)return i.UNSIGNED_BYTE;if(n===dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ff)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Of)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zf)return i.BYTE;if(n===Nf)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===uh)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===oa)return i.HALF_FLOAT;if(n===Bf)return i.ALPHA;if(n===Hf)return i.RGB;if(n===Nn)return i.RGBA;if(n===$r)return i.DEPTH_COMPONENT;if(n===jr)return i.DEPTH_STENCIL;if(n===ca)return i.RED;if(n===ph)return i.RED_INTEGER;if(n===Vf)return i.RG;if(n===mh)return i.RG_INTEGER;if(n===gh)return i.RGBA_INTEGER;if(n===so||n===ro||n===ao||n===oo)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ol||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===Ml||n===yl||n===bl||n===Sl||n===wl||n===El||n===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ml)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_l)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Al||n===Cl||n===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Al)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pl||n===Ll||n===kl||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zy=`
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

}`;class Ny{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new np(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ke({vertexShader:Uy,fragmentShader:zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fy extends Ks{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",m=new Ny,p={},M=e.getContextAttributes();let v=null,_=null;const w=[],T=[],A=new lt;let k=null;const S=new Un;S.viewport=new Le;const b=new Un;b.viewport=new Le;const P=[S,b],U=new sv;let B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let et=w[$];return et===void 0&&(et=new ic,w[$]=et),et.getTargetRaySpace()},this.getControllerGrip=function($){let et=w[$];return et===void 0&&(et=new ic,w[$]=et),et.getGripSpace()},this.getHand=function($){let et=w[$];return et===void 0&&(et=new ic,w[$]=et),et.getHandSpace()};function H($){const et=T.indexOf($.inputSource);if(et===-1)return;const xt=w[et];xt!==void 0&&(xt.update($.inputSource,$.frame,l||a),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<w.length;$++){const et=T[$];et!==null&&(T[$]=null,w[$].disconnect(et))}B=null,Y=null,m.reset();for(const $ in p)delete p[$];t.setRenderTarget(v),f=null,d=null,u=null,s=null,_=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(k),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,kt=null,wt=null;M.depth&&(wt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=M.stencil?jr:$r,kt=M.stencil?Zr:ns);const Kt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Kt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new is(d.textureWidth,d.textureHeight,{format:Nn,type:jn,depthTexture:new ep(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new is(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z($){for(let et=0;et<$.removed.length;et++){const xt=$.removed[et],kt=T.indexOf(xt);kt>=0&&(T[kt]=null,w[kt].disconnect(xt))}for(let et=0;et<$.added.length;et++){const xt=$.added[et];let kt=T.indexOf(xt);if(kt===-1){for(let Kt=0;Kt<w.length;Kt++)if(Kt>=T.length){T.push(xt),kt=Kt;break}else if(T[Kt]===null){T[Kt]=xt,kt=Kt;break}if(kt===-1)break}const wt=w[kt];wt&&wt.connect(xt)}}const O=new I,Q=new I;function ot($,et,xt){O.setFromMatrixPosition(et.matrixWorld),Q.setFromMatrixPosition(xt.matrixWorld);const kt=O.distanceTo(Q),wt=et.projectionMatrix.elements,Kt=xt.projectionMatrix.elements,ie=wt[14]/(wt[10]-1),L=wt[14]/(wt[10]+1),nt=(wt[9]+1)/wt[5],J=(wt[9]-1)/wt[5],j=(wt[8]-1)/wt[0],K=(Kt[8]+1)/Kt[0],ut=ie*j,it=ie*K,dt=kt/(-j+K),Wt=dt*-j;if(et.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Wt),$.translateZ(dt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),wt[10]===-1)$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ht=ie+dt,C=L+dt,y=ut-Wt,F=it+(kt-Wt),R=nt*L/C*Ht,V=J*L/C*Ht;$.projectionMatrix.makePerspective(y,F,R,V,Ht,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function _t($,et){et===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(et.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let et=$.near,xt=$.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),U.near=b.near=S.near=et,U.far=b.far=S.far=xt,(B!==U.near||Y!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,Y=U.far),U.layers.mask=$.layers.mask|6,S.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;const kt=$.parent,wt=U.cameras;_t(U,kt);for(let Kt=0;Kt<wt.length;Kt++)_t(wt[Kt],kt);wt.length===2?ot(U,S,b):U.projectionMatrix.copy(S.projectionMatrix),Dt($,U,kt)};function Dt($,et,xt){xt===null?$.matrix.copy(et.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(et.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(et.projectionMatrix),$.projectionMatrixInverse.copy(et.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Kr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function($){return p[$]};let Ut=null;function re($,et){if(h=et.getViewerPose(l||a),g=et,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let kt=!1;xt.length!==U.cameras.length&&(U.cameras.length=0,kt=!0);for(let L=0;L<xt.length;L++){const nt=xt[L];let J=null;if(f!==null)J=f.getViewport(nt);else{const K=u.getViewSubImage(d,nt);J=K.viewport,L===0&&(t.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(_))}let j=P[L];j===void 0&&(j=new Un,j.layers.enable(L),j.viewport=new Le,P[L]=j),j.matrix.fromArray(nt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(nt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(J.x,J.y,J.width,J.height),L===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),kt===!0&&U.cameras.push(j)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const L=u.getDepthInformation(xt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<xt.length;L++){const nt=xt[L].camera;if(nt){let J=p[nt];J||(J=new np,p[nt]=J);const j=u.getCameraImage(nt);J.sourceTexture=j}}}}for(let xt=0;xt<w.length;xt++){const kt=T[xt],wt=w[xt];kt!==null&&wt!==void 0&&wt.update(kt,et,l||a)}Ut&&Ut($,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const Gt=new pp;Gt.setAnimationLoop(re),this.setAnimationLoop=function($){Ut=$},this.dispose=function(){}}}const Hi=new Fn,Oy=new xe;function By(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$f(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),v=M.envMap,_=M.envMapRotation;v&&(m.envMap.value=v,Hi.copy(_),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(Hi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hy(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){const _=v.program;n.uniformBlockBinding(M,_)}function l(M,v){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const w=v.program;n.updateUBOMapping(M,w);const T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){const v=u();M.__bindingPointIndex=v;const _=i.createBuffer(),w=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const v=s[M.id],_=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,A=_.length;T<A;T++){const k=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,b=k.length;S<b;S++){const P=k[S];if(f(P,T,S,w)===!0){const U=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let H=0;H<B.length;H++){const q=B[H],Z=x(q);typeof q=="number"||typeof q=="boolean"?(P.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,U+Y,P.__data)):q.isMatrix3?(P.__data[0]=q.elements[0],P.__data[1]=q.elements[1],P.__data[2]=q.elements[2],P.__data[3]=0,P.__data[4]=q.elements[3],P.__data[5]=q.elements[4],P.__data[6]=q.elements[5],P.__data[7]=0,P.__data[8]=q.elements[6],P.__data[9]=q.elements[7],P.__data[10]=q.elements[8],P.__data[11]=0):(q.toArray(P.__data,Y),Y+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,_,w){const T=M.value,A=v+"_"+_;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{const k=w[A];if(typeof T=="number"||typeof T=="boolean"){if(k!==T)return w[A]=T,!0}else if(k.equals(T)===!1)return k.copy(T),!0}return!1}function g(M){const v=M.uniforms;let _=0;const w=16;for(let A=0,k=v.length;A<k;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,P=S.length;b<P;b++){const U=S[b],B=Array.isArray(U.value)?U.value:[U.value];for(let Y=0,H=B.length;Y<H;Y++){const q=B[Y],Z=x(q),O=_%w,Q=O%Z.boundary,ot=O+Q;_+=Q,ot!==0&&w-ot<Z.storage&&(_+=w-ot),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=Z.storage}}}const T=_%w;return T>0&&(_+=w-T),M.__size=_,M.__cache={},this}function x(M){const v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){const v=M.target;v.removeEventListener("dispose",m);const _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Vy{constructor(t={}){const{canvas:e=O1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let w=!1;this._outputColorSpace=nn;let T=0,A=0,k=null,S=-1,b=null;const P=new Le,U=new Le;let B=null;const Y=new Ct(0);let H=0,q=e.width,Z=e.height,O=1,Q=null,ot=null;const _t=new Le(0,0,q,Z),Dt=new Le(0,0,q,Z);let Ut=!1;const re=new wh;let Gt=!1,$=!1;const et=new xe,xt=new I,kt=new Le,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function ie(){return k===null?O:1}let L=n;function nt(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${lh}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),L===null){const z="webgl2";if(L=nt(z,E),L===null)throw nt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let J,j,K,ut,it,dt,Wt,Ht,C,y,F,R,V,G,Mt,ht,St,Et,st,ft,It,yt,mt,qt;function D(){J=new J2(L),J.init(),yt=new Dy(L,J),j=new X2(L,J,t,yt),K=new ky(L,J),j.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),ut=new eM(L),it=new _y,dt=new Iy(L,J,K,it,j,yt,ut),Wt=new Y2(_),Ht=new K2(_),C=new ov(L),mt=new G2(L,C),y=new Q2(L,C,ut,mt),F=new iM(L,y,C,ut),st=new nM(L,j,dt),ht=new q2(it),R=new vy(_,Wt,Ht,J,j,mt,ht),V=new By(_,it),G=new yy,Mt=new Ay(J),Et=new V2(_,Wt,Ht,K,F,f,c),St=new Py(_,F,j),qt=new Hy(L,ut,j,K),ft=new W2(L,J,ut),It=new tM(L,J,ut),ut.programs=R.programs,_.capabilities=j,_.extensions=J,_.properties=it,_.renderLists=G,_.shadowMap=St,_.state=K,_.info=ut}D();const ct=new Fy(_,L);this.xr=ct,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=J.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=J.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(q,Z,!1))},this.getSize=function(E){return E.set(q,Z)},this.setSize=function(E,z,W=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,Z=z,e.width=Math.floor(E*O),e.height=Math.floor(z*O),W===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(q*O,Z*O).floor()},this.setDrawingBufferSize=function(E,z,W){q=E,Z=z,O=W,e.width=Math.floor(E*W),e.height=Math.floor(z*W),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(_t)},this.setViewport=function(E,z,W,X){E.isVector4?_t.set(E.x,E.y,E.z,E.w):_t.set(E,z,W,X),K.viewport(P.copy(_t).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(Dt)},this.setScissor=function(E,z,W,X){E.isVector4?Dt.set(E.x,E.y,E.z,E.w):Dt.set(E,z,W,X),K.scissor(U.copy(Dt).multiplyScalar(O).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(E){K.setScissorTest(Ut=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,W=!0){let X=0;if(E){let N=!1;if(k!==null){const at=k.texture.format;N=at===gh||at===mh||at===ph}if(N){const at=k.texture.type,vt=at===jn||at===ns||at===Yr||at===Zr||at===dh||at===fh,At=Et.getClearColor(),bt=Et.getClearAlpha(),Bt=At.r,Vt=At.g,zt=At.b;vt?(g[0]=Bt,g[1]=Vt,g[2]=zt,g[3]=bt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Bt,x[1]=Vt,x[2]=zt,x[3]=bt,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}z&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),Et.dispose(),G.dispose(),Mt.dispose(),it.dispose(),Wt.dispose(),Ht.dispose(),F.dispose(),mt.dispose(),qt.dispose(),R.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",On),ct.removeEventListener("sessionend",Ih),Di.stop()};function pt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const E=ut.autoReset,z=St.enabled,W=St.autoUpdate,X=St.needsUpdate,N=St.type;D(),ut.autoReset=E,St.enabled=z,St.autoUpdate=W,St.needsUpdate=X,St.type=N}function rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function tt(E){const z=E.target;z.removeEventListener("dispose",tt),Rt(z)}function Rt(E){Yt(E),it.remove(E)}function Yt(E){const z=it.get(E).programs;z!==void 0&&(z.forEach(function(W){R.releaseProgram(W)}),E.isShaderMaterial&&R.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,X,N,at){z===null&&(z=wt);const vt=N.isMesh&&N.matrixWorld.determinant()<0,At=Bp(E,z,W,X,N);K.setMaterial(X,vt);let bt=W.index,Bt=1;if(X.wireframe===!0){if(bt=y.getWireframeAttribute(W),bt===void 0)return;Bt=2}const Vt=W.drawRange,zt=W.attributes.position;let te=Vt.start*Bt,fe=(Vt.start+Vt.count)*Bt;at!==null&&(te=Math.max(te,at.start*Bt),fe=Math.min(fe,(at.start+at.count)*Bt)),bt!==null?(te=Math.max(te,0),fe=Math.min(fe,bt.count)):zt!=null&&(te=Math.max(te,0),fe=Math.min(fe,zt.count));const Pe=fe-te;if(Pe<0||Pe===1/0)return;mt.setup(N,X,At,W,bt);let be,ve=ft;if(bt!==null&&(be=C.get(bt),ve=It,ve.setIndex(be)),N.isMesh)X.wireframe===!0?(K.setLineWidth(X.wireframeLinewidth*ie()),ve.setMode(L.LINES)):ve.setMode(L.TRIANGLES);else if(N.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),K.setLineWidth(Ot*ie()),N.isLineSegments?ve.setMode(L.LINES):N.isLineLoop?ve.setMode(L.LINE_LOOP):ve.setMode(L.LINE_STRIP)}else N.isPoints?ve.setMode(L.POINTS):N.isSprite&&ve.setMode(L.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Jr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))ve.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ot=N._multiDrawStarts,Te=N._multiDrawCounts,ce=N._multiDrawCount,dn=bt?C.get(bt).bytesPerElement:1,os=it.get(X).currentProgram.getUniforms();for(let fn=0;fn<ce;fn++)os.setValue(L,"_gl_DrawID",fn),ve.render(Ot[fn]/dn,Te[fn])}else if(N.isInstancedMesh)ve.renderInstances(te,Pe,N.count);else if(W.isInstancedBufferGeometry){const Ot=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Te=Math.min(W.instanceCount,Ot);ve.renderInstances(te,Pe,Te)}else ve.render(te,Pe)};function ye(E,z,W){E.transparent===!0&&E.side===$e&&E.forceSinglePass===!1?(E.side=ln,E.needsUpdate=!0,da(E,z,W),E.side=ki,E.needsUpdate=!0,da(E,z,W),E.side=$e):da(E,z,W)}this.compile=function(E,z,W=null){W===null&&(W=E),p=Mt.get(W),p.init(z),v.push(p),W.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==W&&E.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const X=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const at=N.material;if(at)if(Array.isArray(at))for(let vt=0;vt<at.length;vt++){const At=at[vt];ye(At,W,N),X.add(At)}else ye(at,W,N),X.add(at)}),p=v.pop(),X},this.compileAsync=function(E,z,W=null){const X=this.compile(E,z,W);return new Promise(N=>{function at(){if(X.forEach(function(vt){it.get(vt).currentProgram.isReady()&&X.delete(vt)}),X.size===0){N(E);return}setTimeout(at,10)}J.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let he=null;function Jn(E){he&&he(E)}function On(){Di.stop()}function Ih(){Di.start()}const Di=new pp;Di.setAnimationLoop(Jn),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(E){he=E,ct.setAnimationLoop(E),E===null?Di.stop():Di.start()},ct.addEventListener("sessionstart",On),ct.addEventListener("sessionend",Ih),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(z),z=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,z,k),p=Mt.get(E,v.length),p.init(z),v.push(p),et.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),re.setFromProjectionMatrix(et,Zn,z.reversedDepth),$=this.localClippingEnabled,Gt=ht.init(this.clippingPlanes,$),m=G.get(E,M.length),m.init(),M.push(m),ct.enabled===!0&&ct.isPresenting===!0){const at=_.xr.getDepthSensingMesh();at!==null&&Po(at,z,-1/0,_.sortObjects)}Po(E,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,ot),Kt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Kt&&Et.addToRenderList(m,E),this.info.render.frame++,Gt===!0&&ht.beginShadows();const W=p.state.shadowsArray;St.render(W,E,z),Gt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,N=m.transmissive;if(p.setupLights(),z.isArrayCamera){const at=z.cameras;if(N.length>0)for(let vt=0,At=at.length;vt<At;vt++){const bt=at[vt];Uh(X,N,E,bt)}Kt&&Et.render(E);for(let vt=0,At=at.length;vt<At;vt++){const bt=at[vt];Dh(m,E,bt,bt.viewport)}}else N.length>0&&Uh(X,N,E,z),Kt&&Et.render(E),Dh(m,E,z);k!==null&&A===0&&(dt.updateMultisampleRenderTarget(k),dt.updateRenderTargetMipmap(k)),E.isScene===!0&&E.onAfterRender(_,E,z),mt.resetDefaultState(),S=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],Gt===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Po(E,z,W,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||re.intersectsSprite(E)){X&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(et);const vt=F.update(E),At=E.material;At.visible&&m.push(E,vt,At,W,kt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||re.intersectsObject(E))){const vt=F.update(E),At=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),kt.copy(vt.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(et)),Array.isArray(At)){const bt=vt.groups;for(let Bt=0,Vt=bt.length;Bt<Vt;Bt++){const zt=bt[Bt],te=At[zt.materialIndex];te&&te.visible&&m.push(E,vt,te,W,kt.z,zt)}}else At.visible&&m.push(E,vt,At,W,kt.z,null)}}const at=E.children;for(let vt=0,At=at.length;vt<At;vt++)Po(at[vt],z,W,X)}function Dh(E,z,W,X){const N=E.opaque,at=E.transmissive,vt=E.transparent;p.setupLightsView(W),Gt===!0&&ht.setGlobalState(_.clippingPlanes,W),X&&K.viewport(P.copy(X)),N.length>0&&ua(N,z,W),at.length>0&&ua(at,z,W),vt.length>0&&ua(vt,z,W),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Uh(E,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new is(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?oa:jn,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const at=p.state.transmissionRenderTarget[X.id],vt=X.viewport||P;at.setSize(vt.z*_.transmissionResolutionScale,vt.w*_.transmissionResolutionScale);const At=_.getRenderTarget(),bt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();_.setRenderTarget(at),_.getClearColor(Y),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Kt&&Et.render(W);const Vt=_.toneMapping;_.toneMapping=Li;const zt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Gt===!0&&ht.setGlobalState(_.clippingPlanes,X),ua(E,W,X),dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at),J.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let fe=0,Pe=z.length;fe<Pe;fe++){const be=z[fe],ve=be.object,Ot=be.geometry,Te=be.material,ce=be.group;if(Te.side===$e&&ve.layers.test(X.layers)){const dn=Te.side;Te.side=ln,Te.needsUpdate=!0,zh(ve,W,X,Ot,Te,ce),Te.side=dn,Te.needsUpdate=!0,te=!0}}te===!0&&(dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at))}_.setRenderTarget(At,bt,Bt),_.setClearColor(Y,H),zt!==void 0&&(X.viewport=zt),_.toneMapping=Vt}function ua(E,z,W){const X=z.isScene===!0?z.overrideMaterial:null;for(let N=0,at=E.length;N<at;N++){const vt=E[N],At=vt.object,bt=vt.geometry,Bt=vt.group;let Vt=vt.material;Vt.allowOverride===!0&&X!==null&&(Vt=X),At.layers.test(W.layers)&&zh(At,z,W,bt,Vt,Bt)}}function zh(E,z,W,X,N,at){E.onBeforeRender(_,z,W,X,N,at),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(_,z,W,X,E,at),N.transparent===!0&&N.side===$e&&N.forceSinglePass===!1?(N.side=ln,N.needsUpdate=!0,_.renderBufferDirect(W,z,X,N,E,at),N.side=ki,N.needsUpdate=!0,_.renderBufferDirect(W,z,X,N,E,at),N.side=$e):_.renderBufferDirect(W,z,X,N,E,at),E.onAfterRender(_,z,W,X,N,at)}function da(E,z,W){z.isScene!==!0&&(z=wt);const X=it.get(E),N=p.state.lights,at=p.state.shadowsArray,vt=N.state.version,At=R.getParameters(E,N.state,at,z,W),bt=R.getProgramCacheKey(At);let Bt=X.programs;X.environment=E.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(E.isMeshStandardMaterial?Ht:Wt).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",tt),Bt=new Map,X.programs=Bt);let Vt=Bt.get(bt);if(Vt!==void 0){if(X.currentProgram===Vt&&X.lightsStateVersion===vt)return Fh(E,At),Vt}else At.uniforms=R.getUniforms(E),E.onBeforeCompile(At,_),Vt=R.acquireProgram(At,bt),Bt.set(bt,Vt),X.uniforms=At.uniforms;const zt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=ht.uniform),Fh(E,At),X.needsLights=Vp(E),X.lightsStateVersion=vt,X.needsLights&&(zt.ambientLightColor.value=N.state.ambient,zt.lightProbe.value=N.state.probe,zt.directionalLights.value=N.state.directional,zt.directionalLightShadows.value=N.state.directionalShadow,zt.spotLights.value=N.state.spot,zt.spotLightShadows.value=N.state.spotShadow,zt.rectAreaLights.value=N.state.rectArea,zt.ltc_1.value=N.state.rectAreaLTC1,zt.ltc_2.value=N.state.rectAreaLTC2,zt.pointLights.value=N.state.point,zt.pointLightShadows.value=N.state.pointShadow,zt.hemisphereLights.value=N.state.hemi,zt.directionalShadowMap.value=N.state.directionalShadowMap,zt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,zt.spotShadowMap.value=N.state.spotShadowMap,zt.spotLightMatrix.value=N.state.spotLightMatrix,zt.spotLightMap.value=N.state.spotLightMap,zt.pointShadowMap.value=N.state.pointShadowMap,zt.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=Vt,X.uniformsList=null,Vt}function Nh(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=lo.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Fh(E,z){const W=it.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Bp(E,z,W,X,N){z.isScene!==!0&&(z=wt),dt.resetTextureUnits();const at=z.fog,vt=X.isMeshStandardMaterial?z.environment:null,At=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ys,bt=(X.isMeshStandardMaterial?Ht:Wt).get(X.envMap||vt),Bt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Vt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),zt=!!W.morphAttributes.position,te=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color;let Pe=Li;X.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Pe=_.toneMapping);const be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ve=be!==void 0?be.length:0,Ot=it.get(X),Te=p.state.lights;if(Gt===!0&&($===!0||E!==b)){const Je=E===b&&X.id===S;ht.setState(X,E,Je)}let ce=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Te.state.version||Ot.outputColorSpace!==At||N.isBatchedMesh&&Ot.batching===!1||!N.isBatchedMesh&&Ot.batching===!0||N.isBatchedMesh&&Ot.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ot.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ot.instancing===!1||!N.isInstancedMesh&&Ot.instancing===!0||N.isSkinnedMesh&&Ot.skinning===!1||!N.isSkinnedMesh&&Ot.skinning===!0||N.isInstancedMesh&&Ot.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ot.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ot.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ot.instancingMorph===!1&&N.morphTexture!==null||Ot.envMap!==bt||X.fog===!0&&Ot.fog!==at||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ht.numPlanes||Ot.numIntersection!==ht.numIntersection)||Ot.vertexAlphas!==Bt||Ot.vertexTangents!==Vt||Ot.morphTargets!==zt||Ot.morphNormals!==te||Ot.morphColors!==fe||Ot.toneMapping!==Pe||Ot.morphTargetsCount!==ve)&&(ce=!0):(ce=!0,Ot.__version=X.version);let dn=Ot.currentProgram;ce===!0&&(dn=da(X,z,N));let os=!1,fn=!1,nr=!1;const Ae=dn.getUniforms(),bn=Ot.uniforms;if(K.useProgram(dn.program)&&(os=!0,fn=!0,nr=!0),X.id!==S&&(S=X.id,fn=!0),os||b!==E){K.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(L,"projectionMatrix",E.projectionMatrix),Ae.setValue(L,"viewMatrix",E.matrixWorldInverse);const an=Ae.map.cameraPosition;an!==void 0&&an.setValue(L,xt.setFromMatrixPosition(E.matrixWorld)),j.logarithmicDepthBuffer&&Ae.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ae.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,fn=!0,nr=!0)}if(N.isSkinnedMesh){Ae.setOptional(L,N,"bindMatrix"),Ae.setOptional(L,N,"bindMatrixInverse");const Je=N.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ae.setValue(L,"boneTexture",Je.boneTexture,dt))}N.isBatchedMesh&&(Ae.setOptional(L,N,"batchingTexture"),Ae.setValue(L,"batchingTexture",N._matricesTexture,dt),Ae.setOptional(L,N,"batchingIdTexture"),Ae.setValue(L,"batchingIdTexture",N._indirectTexture,dt),Ae.setOptional(L,N,"batchingColorTexture"),N._colorsTexture!==null&&Ae.setValue(L,"batchingColorTexture",N._colorsTexture,dt));const Sn=W.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&st.update(N,W,dn),(fn||Ot.receiveShadow!==N.receiveShadow)&&(Ot.receiveShadow=N.receiveShadow,Ae.setValue(L,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(bn.envMap.value=bt,bn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(bn.envMapIntensity.value=z.environmentIntensity),fn&&(Ae.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Hp(bn,nr),at&&X.fog===!0&&V.refreshFogUniforms(bn,at),V.refreshMaterialUniforms(bn,X,O,Z,p.state.transmissionRenderTarget[E.id]),lo.upload(L,Nh(Ot),bn,dt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(lo.upload(L,Nh(Ot),bn,dt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ae.setValue(L,"center",N.center),Ae.setValue(L,"modelViewMatrix",N.modelViewMatrix),Ae.setValue(L,"normalMatrix",N.normalMatrix),Ae.setValue(L,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Je=X.uniformsGroups;for(let an=0,Lo=Je.length;an<Lo;an++){const Ui=Je[an];qt.update(Ui,dn),qt.bind(Ui,dn)}}return dn}function Hp(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Vp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,z,W){const X=it.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),it.get(E.texture).__webglTexture=z,it.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const W=it.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};const Gp=L.createFramebuffer();this.setRenderTarget=function(E,z=0,W=0){k=E,T=z,A=W;let X=!0,N=null,at=!1,vt=!1;if(E){const bt=it.get(E);if(bt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)dt.setupRenderTarget(E);else if(bt.__hasExternalTextures)dt.rebindTextures(E,it.get(E.texture).__webglTexture,it.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const zt=E.depthTexture;if(bt.__boundDepthTexture!==zt){if(zt!==null&&it.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(E)}}const Bt=E.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(vt=!0);const Vt=it.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Vt[z])?N=Vt[z][W]:N=Vt[z],at=!0):E.samples>0&&dt.useMultisampledRTT(E)===!1?N=it.get(E).__webglMultisampledFramebuffer:Array.isArray(Vt)?N=Vt[W]:N=Vt,P.copy(E.viewport),U.copy(E.scissor),B=E.scissorTest}else P.copy(_t).multiplyScalar(O).floor(),U.copy(Dt).multiplyScalar(O).floor(),B=Ut;if(W!==0&&(N=Gp),K.bindFramebuffer(L.FRAMEBUFFER,N)&&X&&K.drawBuffers(E,N),K.viewport(P),K.scissor(U),K.setScissorTest(B),at){const bt=it.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,W)}else if(vt){const bt=z;for(let Bt=0;Bt<E.textures.length;Bt++){const Vt=it.get(E.textures[Bt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Bt,Vt.__webglTexture,W,bt)}}else if(E!==null&&W!==0){const bt=it.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bt.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(E,z,W,X,N,at,vt,At=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=it.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt){K.bindFramebuffer(L.FRAMEBUFFER,bt);try{const Bt=E.textures[At],Vt=Bt.format,zt=Bt.type;if(!j.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&W>=0&&W<=E.height-N&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(z,W,X,N,yt.convert(Vt),yt.convert(zt),at))}finally{const Bt=k!==null?it.get(k).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,z,W,X,N,at,vt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=it.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(bt=bt[vt]),bt)if(z>=0&&z<=E.width-X&&W>=0&&W<=E.height-N){K.bindFramebuffer(L.FRAMEBUFFER,bt);const Bt=E.textures[At],Vt=Bt.format,zt=Bt.type;if(!j.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,te),L.bufferData(L.PIXEL_PACK_BUFFER,at.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(z,W,X,N,yt.convert(Vt),yt.convert(zt),0);const fe=k!==null?it.get(k).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,fe);const Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await B1(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,te),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,at),L.deleteBuffer(te),L.deleteSync(Pe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,W=0){const X=Math.pow(2,-W),N=Math.floor(E.image.width*X),at=Math.floor(E.image.height*X),vt=z!==null?z.x:0,At=z!==null?z.y:0;dt.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,vt,At,N,at),K.unbindTexture()};const Wp=L.createFramebuffer(),Xp=L.createFramebuffer();this.copyTextureToTexture=function(E,z,W=null,X=null,N=0,at=null){at===null&&(N!==0?(Jr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=N,N=0):at=0);let vt,At,bt,Bt,Vt,zt,te,fe,Pe;const be=E.isCompressedTexture?E.mipmaps[at]:E.image;if(W!==null)vt=W.max.x-W.min.x,At=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Bt=W.min.x,Vt=W.min.y,zt=W.isBox3?W.min.z:0;else{const Sn=Math.pow(2,-N);vt=Math.floor(be.width*Sn),At=Math.floor(be.height*Sn),E.isDataArrayTexture?bt=be.depth:E.isData3DTexture?bt=Math.floor(be.depth*Sn):bt=1,Bt=0,Vt=0,zt=0}X!==null?(te=X.x,fe=X.y,Pe=X.z):(te=0,fe=0,Pe=0);const ve=yt.convert(z.format),Ot=yt.convert(z.type);let Te;z.isData3DTexture?(dt.setTexture3D(z,0),Te=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(dt.setTexture2DArray(z,0),Te=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(z,0),Te=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);const ce=L.getParameter(L.UNPACK_ROW_LENGTH),dn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),os=L.getParameter(L.UNPACK_SKIP_PIXELS),fn=L.getParameter(L.UNPACK_SKIP_ROWS),nr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,be.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Bt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zt);const Ae=E.isDataArrayTexture||E.isData3DTexture,bn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const Sn=it.get(E),Je=it.get(z),an=it.get(Sn.__renderTarget),Lo=it.get(Je.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Lo.__webglFramebuffer);for(let Ui=0;Ui<bt;Ui++)Ae&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,it.get(E).__webglTexture,N,zt+Ui),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,it.get(z).__webglTexture,at,Pe+Ui)),L.blitFramebuffer(Bt,Vt,vt,At,te,fe,vt,At,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(N!==0||E.isRenderTargetTexture||it.has(E)){const Sn=it.get(E),Je=it.get(z);K.bindFramebuffer(L.READ_FRAMEBUFFER,Wp),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Xp);for(let an=0;an<bt;an++)Ae?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Sn.__webglTexture,N,zt+an):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Sn.__webglTexture,N),bn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Je.__webglTexture,at,Pe+an):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Je.__webglTexture,at),N!==0?L.blitFramebuffer(Bt,Vt,vt,At,te,fe,vt,At,L.COLOR_BUFFER_BIT,L.NEAREST):bn?L.copyTexSubImage3D(Te,at,te,fe,Pe+an,Bt,Vt,vt,At):L.copyTexSubImage2D(Te,at,te,fe,Bt,Vt,vt,At);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else bn?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Te,at,te,fe,Pe,vt,At,bt,ve,Ot,be.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Te,at,te,fe,Pe,vt,At,bt,ve,be.data):L.texSubImage3D(Te,at,te,fe,Pe,vt,At,bt,ve,Ot,be):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,at,te,fe,vt,At,ve,Ot,be.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,at,te,fe,be.width,be.height,ve,be.data):L.texSubImage2D(L.TEXTURE_2D,at,te,fe,vt,At,ve,Ot,be);L.pixelStorei(L.UNPACK_ROW_LENGTH,ce),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,os),L.pixelStorei(L.UNPACK_SKIP_ROWS,fn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,nr),at===0&&z.generateMipmaps&&L.generateMipmap(Te),K.unbindTexture()},this.initRenderTarget=function(E){it.get(E).__webglFramebuffer===void 0&&dt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?dt.setTextureCube(E,0):E.isData3DTexture?dt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?dt.setTexture2DArray(E,0):dt.setTexture2D(E,0),K.unbindTexture()},this.resetState=function(){T=0,A=0,k=null,K.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}function Gy(){const i=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[0,4,1,3,2,5,0,3,5,0,5,4,4,5,2,4,2,1,0,1,2,0,2,3],e=new Ee;return e.setAttribute("position",new ee(t.flatMap(n=>i[n]),3)),e.computeVertexNormals(),e}function Wy(){const i=[[-.36,-.5],[-.5,-.23],[-.35,.21],[0,.5],[.35,.21],[.5,-.23],[.36,-.5]],t=[{y:-.5,xScale:.88,zScale:.9,sweep:0},{y:-.18,xScale:1,zScale:1,sweep:0},{y:.5,xScale:.79,zScale:.84,sweep:-.06}],e=t.flatMap(({y:o,xScale:c,zScale:l,sweep:h})=>i.map(([u,d])=>[u*c,o,d*l+h])),n=i.length,s=[];for(let o=0;o<t.length-1;o++)for(let c=0;c<n;c++){const l=o*n,h=(c+1)%n;s.push(l+c,l+h,l+n+h),s.push(l+c,l+n+h,l+n+c)}const r=(t.length-1)*n;for(let o=1;o<n-1;o++)s.push(0,o+1,o),s.push(r,r+o,r+o+1);const a=new Ee;return a.setAttribute("position",new ee(s.flatMap(o=>e[o]),3)),a.computeVertexNormals(),a}const Xy={box:new pi(1,1,1),ball:new fi(.5,10,6),rock:new ia(.63,0),bevel:new Qr(.42,.5,1,8,1,!1,Math.PI/8),tube:new Qr(.5,.5,1,12),ridge:Gy(),armor:Wy()},qy=new js({vertexColors:!0,flatShading:!0}),Gd=new Map,Lt=2243392,jt=16181967,vn=1532577,Se=5035514,Pt=16038995,Ve=11093304,Ai=12807505;function Wd(i){let t=Gd.get(i);return t||(t=new Ct(i),Gd.set(i,t)),t}function ae(i,t){const e=n=>Math.min(255,Math.round((i>>n&255)*t));return e(16)<<16|e(8)<<8|e(0)}function ge(i,t,e=0){let n=Math.imul(Math.round(i*16),73244475)^Math.imul(Math.round(t*16),695872825);return n^=Math.imul(e,668265261),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}class _p{constructor(t=qy,e){this.material=t,this.whiteUV=e}material;whiteUV;positions=[];normals=[];colors=[];indices=[];uvs=[];transform=new ne;normalMatrix=new Zt;vertex=new I;part(t,e,n,s,r,a,o,c,l=0,h=0,u=0){const d=Xy[t],f=d.getAttribute("position"),g=d.getAttribute("normal"),x=d.getIndex(),m=Wd(c),p=this.transform;p.position.set(e,n,s),p.scale.set(r,a,o),p.rotation.set(l,h,u),p.updateMatrix(),this.normalMatrix.getNormalMatrix(p.matrix);const M=this.positions.length/3;for(let v=0;v<f.count;v++){this.vertex.fromBufferAttribute(f,v).applyMatrix4(p.matrix),this.positions.push(this.vertex.x,this.vertex.y,this.vertex.z),this.vertex.fromBufferAttribute(g,v).applyNormalMatrix(this.normalMatrix),this.normals.push(this.vertex.x,this.vertex.y,this.vertex.z);const _=Math.max(0,-f.getY(v))*(1-Math.abs(this.vertex.y));this.colors.push(m.r*(1-_*.28),m.g*(1-_*.22),m.b*(1-_*.14)),this.whiteUV&&this.uvs.push(...this.whiteUV)}for(let v=0,_=x?.count??f.count;v<_;v++)this.indices.push(M+(x?x.getX(v):v))}box(t,e,n,s,r,a,o){this.part("box",t,e,n,s,r,a,o)}tile(t,e,n,s,r,a=!1){const o=this.positions.length/3,c=Wd(s);this.positions.push(t-.5,e,n-.5,t-.5,e,n+.5,t+.5,e,n+.5,t+.5,e,n-.5);for(let f=0;f<4;f++)this.normals.push(0,1,0),this.colors.push(c.r,c.g,c.b);const[l,h,u,d]=r;this.uvs.push(...a?[l,h,u,h,u,d,l,d]:[l,d,l,h,u,h,u,d]),this.indices.push(o,o+1,o+2,o,o+2,o+3)}mesh(){const t=new Ee;return t.setAttribute("position",new ee(this.positions,3)),t.setAttribute("normal",new ee(this.normals,3)),t.setAttribute("color",new ee(this.colors,3)),t.setIndex(this.indices),this.whiteUV&&t.setAttribute("uv",new ee(this.uvs,2)),new de(t,this.material)}}function we(i){const t=new _p;return i(t),t.mesh()}const Mp=new yn(1,1);Mp.rotateX(-Math.PI/2);function er(i,t,e=32){const n=new Co(i,t,e);return n.rotateX(-Math.PI/2),n}class hi{mesh;brush=new ne;color=new Ct;constructor(t,e=1,n=0,s=Mp){const r=new Ne({transparent:e<1,opacity:e,depthWrite:e===1,polygonOffset:!0,polygonOffsetFactor:-1});this.mesh=new rn(s,r,t),this.mesh.instanceMatrix.setUsage(Ie),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n,this.mesh.count=0}at(t,e,n,s,r,a,o,c=0,l=1){this.brush.position.set(e,n,s),this.brush.rotation.y=c,this.brush.scale.set(r,l,a),this.brush.updateMatrix(),this.mesh.setMatrixAt(t,this.brush.matrix),this.mesh.setColorAt(t,this.color.setHex(o))}show(t){this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.material.dispose()}}function zs(i,t,e=0){i.position.set(t.x,e,t.z)}function Wn(i,t,e){const n=Pn.clamp((e-i)/(t-i),0,1);return n*n*(3-2*n)}const Ci={croatia:{backdrop:3435891,rim:4610132,stone:13615009,road:6780275,green:9545080,plaster:[14469789,14457722,11192247,15318407],roofs:[11751221,10308662,12806725],trim:15390898,shutter:4487535},europe:{backdrop:5397847,rim:5852232,stone:12167053,road:6580595,green:9806202,plaster:[14265963,12153958,11384219,14006669],roofs:[5399901,5591905,7753804],trim:15322269,shutter:4811618},canada:{backdrop:5532796,rim:5398893,stone:12107456,road:6649733,green:12242120,plaster:[11630436,12627354,10464944,9996411],roofs:[5005931,5858675,6710897],trim:14605264,shutter:3957104}},yp=3231057,bp=6837066,Sp=[5535575,6653001,8427863];function yo(i,t,e,n,s,r,a,o=0){i.box(t,e,n,s+.09,r+.09,.044,a);const c=ge(t,e,n*101)>.71;if(i.box(t,e,n+.03,s,r,.023,c?15247708:4351604),i.box(t,e+r*.25,n+.043,s*.95,r*.24,.004,c?16767628:8825002),i.box(t,e,n+.046,.025,r,.012,ae(a,.8)),i.box(t,e+r*.11,n+.047,s,.025,.014,ae(a,.8)),i.box(t,e-r/2-.032,n+.055,s+.14,.065,.097,a),!o)return;const l=s*.68;for(const h of[-1,1]){const u=t+l*h;i.box(u,e,n+.032,s*.29,r*1.04,.035,o),i.box(u,e-.085,n+.052,s*.24,.025,.018,ae(o,.8))}}function Yy(i,t,e,n,s){for(let r=1;r<=Math.floor(n*5);r++){const a=r*.2;i.box(t.x,a,e,t.w,.013,.015,ae(s,.83));for(let o=-.5+r%2*.12;o<.48;o+=.22)i.box(t.x+o*t.w,a+.086,e,.014,.18,.016,ae(s,.87))}}function Zy(i,t,e,n,s){const{x:r,z:a,w:o,d:c}=t,l=o+.22,h=c+.25,u=Math.hypot(l/2,n),d=Math.atan2(n,l/2);i.part("ridge",r,e,a,l,n,h,s),i.box(r,e,a,l+.035,.08,h+.035,ae(s,.64)),i.box(r,e+n,a,.11,.073,h+.045,ae(s,1.12));const f=Math.max(4,Math.ceil(h*5));for(let g=0;g<f;g++){const x=a+(g/(f-1)-.5)*(h-.05),m=ae(s,.87+ge(r,x,g)*.28);for(const p of[-1,1])i.part("box",r+l/4*p,e+n/2+.025,x,u,.045,.048,m,0,0,-p*d)}}function $y(i,t,e,n){const s=Math.atan2(n,(t.w+.22)/2),r=t.x+t.w*.23,a=t.z-t.d*.1,o=e+n-Math.tan(s)*(r-t.x),c=Math.min(1.02,t.w*.29),l=Math.min(1.16,t.d*.43),h=(u,d,f,g,x,m,p)=>{i.part("box",r+u*Math.cos(s)+f*Math.sin(s),o-u*Math.sin(s)+f*Math.cos(s),a+d,g,x,m,p,0,0,-s)};h(0,0,.092,c,.12,l,4738899),h(0,0,.159,c*.91,.022,l*.92,4487300),h(-c*.23,-l*.23,.173,c*.4,.009,l*.39,8890796),h(0,0,.179,.035,.021,l,12172972),h(0,0,.179,c,.021,.032,12172972)}function jy(i,t,e,n,s,r){const{x:a,z:o,w:c,d:l}=t,h=o+l/2+.2;for(let u=0;u<4;u++){const d=c*(.94-u*.14),f=e+n*u*.19;i.box(a,f+n*.086,h,d,n*.2,.17,s),i.box(a,f+n*.18,h,d+.075,.05,.224,r)}yo(i,a,e+n*.27,h+.112,.23,.21,r)}function Ky(i,t,e,n,s){const{x:r,z:a,w:o,d:c}=t;i.box(r,e,a,o+.19,.12,c+.19,n),i.box(r,e+.065,a,o-.15,.035,c-.14,13162460);for(const l of[-1,1])i.box(r+l*o/2,e+.09,a,.125,.17,c+.12,ae(n,.86)),i.box(r,e+.09,a+l*c/2,o,.17,.11,ae(n,.86));i.box(r+o*.19,e+.16,a-c*.19,.27,.23,.36,9016464);for(let l=0;l<3;l++)i.box(r+o*.19,e+.19+l*.036,a-c*.19+.186,.19,.013,.018,yp)}function Jy(i,t,e,n){i.box(t,e,n,.41,.11,.16,Ve);for(let s=0;s<3;s++){const r=t+(s-1)*.115;i.part("rock",r,e+.088,n+.011,.16,.15,.13,Sp[s]),i.part("rock",r,e+.142,n+.037,.095,.08,.08,s%2?Pt:11950674)}}const Xd=[{coat:8214890,scarf:15776872,skin:10447697,hair:3156529},{coat:3767669,scarf:15783594,skin:14130293,hair:6179127},{coat:10904647,scarf:7911353,skin:8869448,hair:2959657}];function Qy(i,t,e,n){const{coat:s,scarf:r,skin:a,hair:o}=Xd[n%Xd.length];i.box(t,.61,e+.06,.85,.82,.1,Lt),i.box(t,.61,e+.12,.73,.72,.04,16764784),i.part("bevel",t,.395,e+.17,.48,.29,.14,s),i.part("tube",t,.52,e+.19,.29,.08,.17,r),i.part("ball",t,.676,e+.21,.337,.34,.2,a),i.part("ball",t,.785,e+.18,.35,.19,.22,o);for(const c of[-1,1])i.box(t+c*.065,.668,e+.304,.04,.037,.021,Lt),i.box(t+c*.325,.61,e+.18,.071,.73,.08,Ve),i.part("ball",t+c*.21,.34,e+.29,.109,.097,.12,a);i.box(t,.252,e+.2,.93,.087,.38,jt)}function wp(i,t,e,n=!1){const{x:s,z:r,w:a,d:o}=t,c=Ci[e],l=Math.abs(Math.trunc(t.style)),h=r>3,u=h?1:2+ +(e==="canada"&&!n&&l%3===0),d=c.plaster[l%c.plaster.length],f=c.roofs[l%c.roofs.length],g=.43+u*.68+Number(n)*.18,x=r+o/2;i.box(s,.12,r,a+.12,.24,o+.12,ae(d,.81)),i.box(s,g/2,r,a,g,o,d),Yy(i,t,x+.008,e==="canada"?g:.45,d),i.box(s,g-.09,r,a+.11,.11,o+.11,c.trim);for(const w of[-1,1])i.box(s+w*(a/2-.05),g/2,x+.02,.1,g,.08,c.trim);const m=s+a*.42;i.box(m,g*.47,x+.038,.07,g*.92,.04,ae(d,.68)),i.part("tube",m-.033,g*.47,x+.07,.064,g*.94,.064,6918794);for(const w of[.19,.65])i.box(m-.033,g*w,x+.07,.083,.036,.087,Lt);const p=Math.max(2,Math.floor(a/.6)),M=a/(p+.24),v=e==="croatia"?c.shutter:0;for(let w=0;w<u;w++)for(let T=0;T<p;T++){const A=s+(T-(p-1)/2)*M;if(t.inhabited&&w===0&&(T===0||T===p-1)){const S=e==="croatia"?0:e==="europe"?1:2;Qy(i,s+Math.sign(A-s)*(a/2-.5),x,S+ +(T!==0));continue}if(w===0&&T===Math.floor(p/2)){i.box(A,.42,x+.027,.36,.76,.07,ae(c.trim,.9)),i.box(A,.39,x+.07,.27,.64,.035,n?c.shutter:bp),i.box(A-.077,.37,x+.094,.046,.037,.02,Pt);continue}const k=.66+w*.66;yo(i,A,k,x+.029,.26,.35,c.trim,v),(T+w+l)%4===0&&Jy(i,A,k-.244,x+.129)}for(const w of[-1,1])for(let T=1;T<=Math.floor(o/.79);T++){const A=r-o/2+(T-.4)*.69;i.box(s+w*a/2,.75,A,.051,.36,.32,c.trim),i.box(s+w*(a/2+.027),.77,A,.019,.255,.217,yp)}if(!h&&(n||l%3===1)){const w=s-a*.38,T=Math.min(1.34,g-.18);i.box(w,T,x+.23,.041,.047,.47,Lt),i.box(w,T-.16,x+.34,.08,.26,.27,Lt),i.box(w,T-.16,x+.34,.086,.2,.21,n?Pt:c.shutter),i.box(w,T-.16,x+.34,.09,.062,.135,jt)}const _=h?.34:e==="europe"?.92+l%2*.17:.56+l%2*.22;if(e==="canada")Ky(i,t,g,f);else{if(Zy(i,t,g,_,f),!n&&l%3!==2&&a>=3&&o>=2.5&&$y(i,t,g,_),e==="europe"&&l%3!==2)jy(i,t,g,_,d,c.trim);else if(e==="croatia"&&l%3===2){const w=s+a*.23,T=g+_*.49;i.box(w,T,r+o*.35,.5,.31,.48,c.trim),i.part("ridge",w,T+.144,r+o*.35,.59,.25,.57,f),yo(i,w,T,r+o*.35+.247,.18,.19,d,c.shutter)}i.box(s-a*.29,g+_*.57,r-o*.23,.22,.58,.25,ae(d,.82)),i.box(s-a*.29,g+_*.57+.3,r-o*.23,.28,.072,.31,ae(f,.76))}if(n){i.box(s,.25,x+.12,a*.76,.12,.33,c.trim),i.box(s,g-.25,x+.083,a*.56,.17,.08,Lt);for(let w=-2;w<3;w++)i.box(s+w*a*.071,g-.25,x+.128,a*.04,.045,.04,Pt)}else if(l%3===1&&e!=="canada"){const w=s-a*.19,T=l%2?11887434:5669752;i.part("box",w,.94,x+.21,a*.53,.07,.39,T,.12);for(let A=-2;A<=2;A++)i.part("box",w+A*a*.094,.982,x+.21,a*.035,.012,.39,jt,.12)}}function tb(i,t,e){const{x:n,z:s,w:r,d:a}=t,o=Math.min(r,a);i.part("tube",n,.09,s,o*.96,.18,o*.96,ae(e,.83)),i.part("tube",n,.22,s,o*.78,.23,o*.78,e),i.part("tube",n,.344,s,o*.65,.025,o*.65,4427676),i.part("tube",n,.49,s,.23,.34,.23,ae(e,.86)),i.part("bevel",n,.7,s,.46,.1,.46,e,Math.PI),i.part("tube",n,.758,s,.34,.025,.34,Se),i.part("rock",n,.89,s,.19,.25,.19,8903123);for(let c=0;c<12;c++){const l=c*Math.PI/6;i.part("box",n+Math.cos(l)*o*.354,.35,s+Math.sin(l)*o*.354,o*.04,.025,o*.16,ae(e,1+(c%3-1)*.06),0,-l)}}function eb(i,{x:t,z:e,w:n,d:s},r){for(const a of[-1,1])i.box(t,.025,e+a*(s/2-.18),n-.2,.05,.12,r),i.box(t+a*(n/2-.18),.025,e,.12,.05,s-.25,r),i.box(t+a*(n/2-.59),.18,e+s*.29,.77,.22,.37,bp),i.box(t+a*(n/2-.59),.31,e+s*.29,.82,.084,.39,r);i.part("bevel",t,.107,e,1.21,.21,1.21,r),i.box(t,.42,e,.73,.54,.65,ae(r,.8)),i.box(t,.47,e+.336,.31,.18,.028,Pt),i.part("rock",t,.99,e,.62,.74,.53,5798507)}function nb(i,{x:t,z:e,w:n,d:s},r){i.part("bevel",t,.103,e,n*.69,.19,s*.55,ae(r,.81)),i.box(t,.22,e,n*.57,.065,s*.47,14477804);for(let a=0;a<3;a++){const o=.53+a*.21,c=t+(a-1)*.37;i.part("box",c,o/2+.23,e,.24,o,.48,5865619,0,a*.19,.08),i.box(c-.026,o+.23,e+.024,.23,.06,.41,15199981)}}function ib(i,t,e){const n=Ci[e].trim;e==="croatia"?tb(i,t,n):e==="europe"?eb(i,t,n):nb(i,t,n)}function Bl(i,t,e,n=!1){const{x:s,z:r,w:a,d:o}=t,c=(r>3?3:5)+e%2,l=c*.53+.34,h=13093827;i.box(s,.16,r,a+.18,.31,o+.18,6452084),i.box(s,l/2,r,a*.94,l,o*.92,6720919),i.box(s-a*.29,(l+.33)/2,r,a*.43,l+.33,o*.9,h),i.box(s,l+.04,r,a+.05,.13,o,h),i.box(s+a*.21,l+.16,r-o*.18,a*.35,.29,o*.46,8756895),n&&i.box(s,l+.113,r+o*.16,a*.96,.033,o*.61,14476774);for(let u=0;u<c;u++){const d=.37+u*.53;i.box(s+a*.18,d,r+o*.48,a*.64,.08,o*.18,h),n&&i.box(s+a*.41,d+.054,r+o*.51,a*.17,.033,o*.12,15002600),i.box(s+a*.18,d+.13,r+o*.56,a*.59,.15,.028,9152942);for(let f=-1;f<=1;f++)i.box(s+a*(.12+f*.18),d+.235,r+o*.468,.027,.39,.03,3562086);yo(i,s-a*.31,d+.18,r+o*.46,Math.min(.25,a*.19),.28,h)}}function Hl(i,{x:t,z:e},n="open"){const s=n==="open"?vn:7832972,r=n==="frozen"?12112861:n==="closed"?9206129:Se;i.part("bevel",t,.086,e,.75,.17,.64,7897985),i.box(t,.4,e,.31,.68,.31,s),i.part("bevel",t,.765,e,.43,.14,.42,s),i.box(t,.609,e+.183,.43,.13,.14,r),i.part("tube",t+.21,.58,e+.225,.085,.17,.085,ae(s,.73)),i.box(t,.426,e+.162,.191,.201,.027,jt),n==="frozen"?(i.part("rock",t,.847,e+.096,.34,.19,.26,r),i.part("rock",t+.174,.52,e+.239,.11,.34,.1,r),i.part("rock",t-.24,.102,e+.15,.39,.2,.34,15134446)):n==="closed"?(i.box(t,.426,e+.19,.156,.121,.03,Ve),i.box(t,.426,e+.212,.103,.026,.015,jt)):(i.box(t,.425,e+.18,.043,.115,.018,vn),i.box(t,.425,e+.19,.115,.043,.018,vn))}function bo(i,t,e,n,s,r){i.part("tube",t,n*.28,e,n*.115,n*.56,n*.115,6510923);for(let a=0;a<3;a++){const o=a*2.4+r,c=t+Math.sin(o)*n*.25,l=e+Math.cos(o)*n*.21;i.part("rock",c,n*(.64+a*.13),l,n*.74,n*.79,n*.68,Sp[a],.3,o),s&&i.part("rock",c-.034,n*(.9+a*.13),l,n*.55,n*.34,n*.48,14410719)}}function Vl(i,t,e,n=!1){i.part("tube",t,.16,e,.115,.3,.115,Lt),i.part("bevel",t,.32,e,.13,.071,.13,n?Pt:8689290),i.part("tube",t,.061,e,.162,.055,.162,9144183)}const on=8230548,qi=16761700,_e=4410706,Dn=12217414,Vi=8080492,Gl=2110777,qd=12807244,Ri=12999491,Yi=4610132,en=Math.PI/2;function yi(i,t,e,n,s,r){i.box(t,e,n,s,.15,.043,Gl);for(const a of[-1,1])i.box(t+s*.23*a,e+.002,n+.027,s*.2,.048,.017,r)}function As(i,t,e,n){for(const s of[-1,1]){const r=t*.38*s;i.box(r,.203,0,t*.31,.383,e,_e);for(let a=-3;a<=3;a++){const o=a*e*.126;i.box(r,.403,o,t*.32,.048,.077,on),i.part("tube",r+.158*s,.205,o,.13,.047,.13,a%2?n:_e,0,0,en)}}}const Ep={courier(i){for(const t of[-1,1]){i.box(t*.26,.17,0,.1,.13,.65,_e);for(const e of[-.24,.23])i.part("tube",t*.28,.14,e,.24,.12,.24,Lt,0,0,en);i.part("box",t*.19,.45,-.15,.1,.13,.48,Pt,-.19)}i.part("bevel",0,.35,.07,.49,.32,.67,16412753,.11),i.part("box",0,.57,-.06,.37,.17,.39,jt,.12),yi(i,0,.39,.378,.36,10354687),i.part("box",-.16,.73,-.23,.035,.65,.035,on,-.24),i.part("ridge",-.16,.96,-.36,.06,.21,.31,16736573,0,Math.PI)},clerk(i){for(const t of[-.21,.21])i.box(t,.14,.06,.235,.27,.33,Yi),i.box(t,.08,.22,.245,.12,.18,on);i.box(0,.47,0,.62,.46,.42,Ri),i.box(0,.83,0,.62,.3,.49,qd),yi(i,0,.86,.257,.49,qi),i.box(-.16,1.022,-.105,.042,.18,.042,Lt),i.part("ball",-.16,1.113,-.105,.088,.09,.088,Ri),i.part("box",0,.485,.34,.41,.465,.065,jt,-.32,0,-.12);for(let t=0;t<3;t++)i.box(-.027,.48+t*.061,.392-t*.023,.235,.018,.014,Dn)},sludge(i){for(const e of[-1,1]){const n=e*.37;i.part("bevel",n,.16,-.02,.26,.3,.97,_e);for(let s=-3;s<=3;s++)i.box(n,.32,s*.124-.035,.244,.048,.072,on);for(const s of[-.32,.27])i.part("tube",n+e*.117,.156,s,.19,.043,.19,Yi,0,0,en);i.box(n,.386,-.04,.28,.084,.95,Vi)}i.part("bevel",0,.343,0,.68,.31,.95,Yi),i.part("box",0,.497,.313,.61,.31,.36,Vi,-.11),i.box(0,.405,.516,.74,.094,.07,_e),yi(i,0,.527,.493,.43,16771216),i.box(0,.6,.57,.135,.11,.21,Yi),i.box(0,.6,.685,.085,.064,.016,Dn);for(const e of[-.279,.279])i.box(e,.52,.504,.071,.065,.055,12840684);const t=11233664;i.box(0,.47,-.211,.59,.07,.54,Lt),i.part("tube",0,.688,-.206,.464,.66,.467,t,0,0,en);for(const e of[-1,1])i.part("tube",e*.215,.688,-.206,.481,.071,.486,on,0,0,en),i.part("tube",e*.333,.688,-.206,.288,.048,.284,_e,0,0,en),i.box(e*.34,.47,-.46,.124,.11,.16,Pt);i.part("tube",-.11,.916,-.202,.142,.082,.142,Lt),i.box(.083,.904,-.2,.165,.03,.164,Pt);for(const e of[.031,.104])i.part("box",e,.923,-.2,.028,.01,.157,Yi,0,-.46);i.box(0,.29,-.49,.49,.12,.145,_e);for(const e of[-.163,.163])i.part("tube",e,.275,-.579,.121,.154,.126,Dn,en),i.part("tube",e,.275,-.662,.086,.021,.086,Lt,en)},dozer(i){As(i,1.08,1.19,Dn),i.box(0,.51,0,.68,.47,.83,Dn),i.box(0,.77,-.16,.53,.29,.57,13213792),yi(i,0,.79,.135,.46,qi),i.box(-.25,.92,-.33,.1,.25,.1,_e),i.part("box",0,.315,.662,1.31,.34,.23,Yi,-.14),i.box(0,.18,.799,1.36,.088,.17,on);for(let t=-2;t<3;t++)i.part("box",t*.23,.327,.782,.114,.26,.023,Pt,-.14,0,-.37)},inspector(i){for(const t of[-.176,.176])i.box(t,.17,0,.172,.29,.17,_e),i.box(t,.067,.117,.218,.12,.252,on);i.part("bevel",0,.62,0,.63,.67,.46,Vi),i.box(0,.69,.218,.48,.24,.04,11824263),i.part("ball",0,1.085,0,.456,.438,.425,_e),yi(i,0,1.095,.196,.39,qi),i.part("bevel",0,1.28,0,.57,.091,.51,Vi),i.box(.35,.786,.254,.119,.34,.14,on),i.part("box",.31,.84,.346,.27,.423,.074,jt,-.14,0,-.2),i.box(.33,1.011,.412,.118,.068,.031,_e)},drone(i){i.part("ball",0,.35,0,.66,.35,.64,11894879),i.part("bevel",0,.493,0,.46,.17,.46,Lt);for(const t of[-1,1])i.box(t*.37,.373,0,.43,.079,.13,_e),i.part("tube",t*.56,.411,0,.46,.17,.46,11637102),i.part("tube",t*.56,.505,0,.35,.034,.35,_e);i.box(0,.106,0,.37,.213,.37,Vi),yi(i,0,.347,.32,.32,qi)},replicator(i){As(i,1.17,1.2,Vi),i.box(0,.795,0,1.19,1.01,1.05,Vi),i.box(0,1.295,0,1.24,.19,1.11,11568011),i.box(0,.81,.546,.79,.733,.11,_e),i.box(0,.78,.612,.604,.513,.032,15773548),i.box(0,.82,.64,.48,.393,.02,Gl),i.part("rock",0,.82,.666,.258,.253,.13,qi,0,0,.35);for(const t of[-1,1])for(let e=-1;e<=1;e++)i.box(t*.607,.89,e*.229,.031,.45,.092,Pt)},permit(i){As(i,1.55,1.45,Ri),i.box(0,.77,0,1.41,.89,1.36,Ri),i.box(0,1.27,0,1.54,.28,1.43,jt),i.box(-.35,1.66,-.36,.55,.81,.52,qd),yi(i,0,1.072,.707,1.075,Pt);for(let t=-2;t<=2;t++)i.box(t*.189,.66,.711,.089,.29,.041,9324346)},fund(i){As(i,1.72,1.59,Dn),i.part("bevel",0,1.02,0,1.65,1.25,1.55,6249335,0,Math.PI/8),i.part("bevel",0,1.64,0,1.82,.12,1.65,11375493,0,Math.PI/8),i.part("tube",0,1.76,0,1.34,.18,1.25,Pt),i.part("tube",0,1.868,0,.93,.058,.89,13205826),i.part("rock",0,2,0,.63,.32,.6,qi),i.part("bevel",0,1.05,.72,.88,.22,.88,_e,en)},market(i){As(i,2.04,1.79,10572099),i.box(0,.53,0,1.77,.44,1.63,Ve),i.box(0,1.27,-.08,1.66,1.3,1.37,12366498),i.box(0,1.96,-.09,1.77,.19,1.44,Ve),i.part("ridge",0,2.045,-.1,1.84,.31,1.56,10175289,0,en);for(const t of[-1,1])i.box(t*.64,1.3,.643,.19,1.24,.24,jt),i.box(t*.86,.79,.31,.24,.38,1,Dn);yi(i,0,1.713,.633,.91,16745301),i.part("bevel",0,1.06,.613,.68,.46,.14,Lt),i.box(0,1.06,.696,.52,.32,.036,vn);for(const t of[-.15,0,.15])i.box(t,1.06,.722,.079,.22,.024,Se)},developer(i){As(i,1.55,1.65,_e),i.box(0,.53,0,1.32,.34,1.51,Lt),i.part("bevel",-.19,.91,-.16,1.13,.57,.92,Pt),i.box(-.2,1.105,.31,.75,.21,.057,Gl),i.box(-.45,1.11,.345,.09,.092,.029,Se),i.box(.52,.84,-.39,.43,.42,.78,Dn),i.part("tube",0,1.22,0,.58,.17,.58,_e),i.part("bevel",0,1.34,0,.46,.25,.45,Pt);for(const t of[-.44,0,.44])i.part("box",t,.56,.767,.16,.17,.04,Pt,0,0,-.38)}};function sb(i){i.part("box",-.35,2.021,.24,.23,.22,1.32,Dn,-.23),i.part("tube",-.35,1.817,.852,.137,.33,.137,_e),i.box(-.35,1.62,.852,.47,.17,.49,Lt),i.box(-.35,1.545,.852,.43,.057,.47,Ri)}function rb(i){i.part("tube",0,0,0,.68,.095,.68,Dn,en),i.part("tube",0,0,.07,.22,.134,.22,qi,en);for(let t=0;t<4;t++)i.part("box",0,0,.058,.65,.041,.063,jt,0,0,t*Math.PI/4)}function ab(i){i.box(0,1.4,.8,.28,.72,.29,_e),i.box(0,1.06,.98,1.2,.35,.61,Ri),i.box(0,.877,.98,1.26,.069,.62,7880252);for(let t=-2;t<=2;t++)i.part("box",t*.22,1.06,1.293,.113,.26,.021,Pt,0,0,-.38)}function ob(i){i.box(0,.098,.49,.23,.073,1.08,Pt),i.box(0,-.098,.49,.23,.073,1.08,Pt);for(let t=0;t<4;t++)i.part("box",0,0,t*.25+.095,.19,.055,.31,Dn,.58*(t%2?-1:1));i.part("tube",0,0,.99,.25,.28,.25,_e,0,0,en)}function cb(i){i.box(0,-.5,0,.029,1,.029,Lt)}function lb(i){i.part("bevel",0,-.052,0,.25,.12,.24,Pt);for(const t of[-.076,.076])i.part("box",t,-.16,.015,.056,.17,.095,_e,0,0,t*-4.8)}const hb={planter(i){i.box(0,.19,0,.82,.37,.77,12154710),i.box(0,.377,0,.91,.104,.85,14194018),i.box(0,.432,0,.73,.028,.65,7689795);for(const[t,e,n]of[[-.22,.15,.27],[.21,.09,.38],[.03,-.19,.45]])i.part("rock",t,.48+n*.37,e,.35,n,.34,7382123,.32,t*4),i.part("rock",t,.53+n*.66,e,.13,.14,.12,n>.4?Pt:Ri)},barrier(i){i.box(0,.11,0,.94,.22,.85,Yi),i.box(0,.4,0,.88,.48,.34,6712675),i.box(0,.64,0,.91,.075,.37,on);for(const t of[-1,1]){i.box(0,.46,t*.179,.81,.253,.042,_e);for(let e=-1;e<2;e++)i.part("box",e*.25,.457,t*.207,.116,.248,.028,Pt,0,0,-.37)}},sprinkler(i){i.part("bevel",0,.1,0,.76,.2,.76,_e),i.part("tube",0,.348,0,.22,.48,.22,vn),i.part("bevel",0,.575,0,.42,.16,.33,Se),i.box(0,.553,0,.59,.08,.115,Lt),i.box(0,.59,0,.61,.061,.14,vn)},tap:i=>Hl(i,{x:0,z:0})};function ub(i){i.box(0,.45,0,1.35,.21,2.55,_e),i.box(0,.81,.699,1.3,.65,1.23,vn),i.box(0,1.16,.55,1.21,.47,.85,3509680),i.part("box",0,1.197,.98,1.058,.323,.06,Lt,-.21),i.box(0,1.174,-.53,1.29,1.33,1.47,jt),i.box(0,1.81,-.54,1.455,.124,1.51,14734520),i.box(.649,1.176,-.27,.029,1.12,.86,Lt),i.box(.683,1.192,-1.087,.086,1.23,.39,jt),i.box(.728,.93,-1.08,.036,.28,.386,vn),i.box(-.706,1.174,-.53,.081,1.3,1.47,jt),i.box(-.751,.93,-.525,.037,.28,1.481,vn),i.box(-.756,1.292,-.55,.031,.103,.756,on),i.box(0,1.884,-.045,.54,.061,.19,_e),i.part("bevel",0,1.946,-.045,.45,.104,.142,Pt),i.box(0,.927,-1.275,1.359,.25,.041,vn),i.box(0,1.342,-1.281,.034,.652,.047,on);for(const t of[-1,1])i.box(t*.66,1.179,.649,.031,.26,.42,Lt),i.box(t*.66,.842,.65,.03,.038,.155,on),i.box(t*.452,.727,1.321,.239,.13,.054,Pt),i.box(t*.53,.71,-1.287,.156,.11,.065,Ri);i.box(0,.638,1.335,.451,.093,.045,_e)}function db(i){i.box(.693,1.174,-.344,.089,1.211,1.104,jt),i.box(.743,.93,-.344,.037,.28,1.104,vn),i.box(.744,1.291,-.35,.029,.103,.59,on),i.box(.763,1.291,-.105,.034,.103,.09,Lt)}function fb(i){i.part("tube",0,0,0,.53,.22,.53,Lt,0,0,en);for(const t of[-1,1]){i.part("tube",.119*t,0,0,.28,.043,.28,on,0,0,en);for(let e=0;e<3;e++)i.part("box",.143*t,0,0,.02,.23,.025,_e,e*Math.PI/3)}}const Wl=Math.PI*2,vr=4,xc=80,vc=2,_c=.76,Ya=.5,Yd=3.72,Zd=2697003,$d=[4539473,7826274,9536633,10851713],pb=new Ne({vertexColors:!0,side:$e});function mb(){const i=[],t=[],e=new Ct;function n(c,l){i.push(c,0,l),t.push(e.r,e.g,e.b)}function s(c,l,h,u,d,f,g){e.setHex(g);const x=Math.hypot(h-c,u-l),m=(u-l)/x,p=(c-h)/x;n(c+d*m,l+d*p),n(c-d*m,l-d*p),n(h+f*m,u+f*p),n(h+f*m,u+f*p),n(c-d*m,l-d*p),n(h-f*m,u-f*p)}let r=41;const a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<10;c++){const l=Wl*(c+.45*a())/10;let h=Math.cos(l)*.1,u=Math.sin(l)*.1;for(let d=0;d<4;d++){const f=l+(a()-.5)*.88,g=.34+a()*.36,x=h+Math.cos(f)*g,m=u+Math.sin(f)*g,p=.074*(1-d/5);if(s(h+.023,u+.032,x+.023,m+.032,p*1.25,d===3?0:p,11507590),s(h,u,x,m,p,d===3?0:p*.83,Zd),d===1||d===2){const M=f+(c%2?1:-1)*(.5+a()*.58);s(x,m,x+Math.cos(M)*(.35+a()*.38),m+Math.sin(M)*.57,p*.72,0,Zd)}h=x,u=m}}const o=new Ee;return o.setAttribute("position",new ee(i,3)),o.setAttribute("color",new ee(t,3)),o}function gb(i){i.part("bevel",0,.04,0,1.58,.43,2.32,2702140),i.part("bevel",0,.29,.14,1.23,.36,1.92,5727310),i.part("bevel",0,.44,.26,.94,.19,1.13,9016954),i.part("bevel",0,.36,.91,.81,.19,.64,2975088,-.18),i.box(0,.153,1.15,.54,.12,.125,12580335),i.box(0,-.16,-.12,1.06,.18,1.31,3746864),i.box(0,-.247,-.12,.62,.025,.94,16761947);for(const a of[-1,1]){const o=a*.27;i.box(o,.523,.04,.09,.028,.68,7701638),i.part("box",a*.44,.36,-.88,.12,.45,.36,9016954,-.46,0,a*.31),i.box(a*.55,.219,-1.059,.19,.13,.09,16740424);for(const c of[-.79,.78]){const l=a*1.33;i.part("box",a*.89,.16,c*.84,.9,.18,.32,5727310,0,c*a*.34),i.part("bevel",l,.16,c,1.03,.25,1.04,2702140),i.part("tube",l,.306,c,.913,.097,.913,7701638),i.part("tube",l,.364,c,.692,.034,.692,1780781);for(const h of[-.54,.54])i.part("box",l,.39,c,.67,.03,.115,5729129,0,h);i.part("tube",l,.435,c,.176,.067,.176,5727310),i.part("box",l+a*.38,.304,c,.14,.078,.32,16163651)}}}function Cs(i,t,e){const n=new rn(i,t,e);return n.count=0,n.instanceMatrix.setUsage(Ie),n.frustumCulled=!1,n}function xb(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class vb{group=new Re;brush=new ne;color=new Ct;drone=(()=>{const t=we(gb);return Cs(t.geometry,t.material,vc)})();scar=Cs(mb(),pb,vr);ring=Cs(er(.92,1,44),new Ne({transparent:!0,opacity:.8,depthWrite:!1}),vr);hull=(()=>{const t=we(Ep.courier);return Cs(t.geometry,t.material,vc*5)})();rocks=Cs(new ia(.63,0),new js({flatShading:!0}),xc);smoke=Cs(new ia(.62,0),new js({transparent:!0,opacity:.36,depthWrite:!1}),vr*12);batches=[this.drone,this.scar,this.ring,this.hull,this.rocks,this.smoke];hits=Array.from({length:vr},()=>({x:0,z:0,age:99,angle:0,detail:1}));chips=Array.from({length:xc},xb);serial=0;cursor=0;constructor(){this.batches.forEach((t,e)=>{t.name=["airdrop-carriers","cracks","shock-ring","falling-couriers","rubble","dust"][e]}),this.group.add(...this.batches),this.ring.renderOrder=3,this.smoke.renderOrder=4,this.group.visible=!1}clear(){for(const t of this.hits)t.age=99;for(const t of this.chips)t.age=99;this.group.visible=!1;for(const t of this.batches)t.count=0}put(t,e,n,s,r,a,o,c=0,l=0,h){this.brush.position.set(e,n,s),this.brush.rotation.set(l,c,l*.61),this.brush.scale.set(r,a,o),this.brush.updateMatrix();const u=t.count++;t.setMatrixAt(u,this.brush.matrix),h!==void 0&&t.setColorAt(u,this.color.setHex(h))}land(t,e,n){const s=this.hits[this.serial++%vr];if(s.x=t.x,s.z=t.z,s.age=0,s.angle=this.serial*2.39,s.detail=n,e)return;let r=this.serial*149+733>>>0;const a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=Math.round(9+20*n);for(let c=0;c<o;c++){const l=this.chips[this.cursor++%xc],h=Wl*(c+a())/o,u=1.3+a()*2.9,d=.14+a()*.68;l.x=t.x+Math.cos(h)*d,l.z=t.z+Math.sin(h)*d,l.y=.09,l.vx=Math.cos(h)*u,l.vz=Math.sin(h)*u,l.vy=2.2+a()*4.6,l.age=0,l.spin=3+a()*8,l.size=.09+a()*.18,l.tint=$d[c%$d.length]}}draw(t,e,n,s,r){if(!this.group.visible&&!t?.length&&!e.some(o=>o.kind==="airdrop"))return;for(const o of this.batches)o.count=0;const a=Math.min(n,.1);for(const o of this.hits)o.age+=n;for(const o of e)o.kind==="airdrop"&&this.land(o.at,s,r);if(t)for(let o=0;o<Math.min(t.length,vc);o++){const c=t[o],l=1-Pn.clamp(c.remaining/c.duration,0,1),h=c.id%2?1:-1,u=s?0:(l-Ya)*13.2,d=s?0:Pn.smoothstep(l,.84,1),f=h*Math.PI*.43,g=Math.sin(f),x=Math.cos(f),m=Yd+d*1.35,p=s?0:Math.sin(l*Math.PI*2)*.075;if(this.put(this.drone,c.x+g*(u+d*2.6),m,c.z+x*(u+d*2.6),1,1,1,f,p),!s&&l>=Ya){const M=(l-Ya)/(1-Ya),v=1-(1-M)**2;for(let _=0;_<5;_++){const w=c.sites[_];if(!w)continue;const T=Math.atan2(c.x-w.x,c.z-w.z),A=(_-2)*.245,k=(Yd-.64)*(1-M*M);this.put(this.hull,Pn.lerp(c.x+x*A,w.x,v),k+.027,Pn.lerp(c.z-g*A,w.z,v),_c,_c,_c,T)}}}for(const o of this.hits){if(o.age>=8)continue;const c=Math.min(1,8-o.age);if(this.put(this.scar,o.x,.048,o.z,c,1,c,o.angle),!s){if(o.age<.35){const l=o.age/.35,h=.56+2.55*(1-(1-l)**2);this.put(this.ring,o.x,.078,o.z,h,1,h,0,0,12627342)}if(o.age<.68){const l=o.age/.68,h=4+Math.floor(o.detail*8);for(let u=0;u<h;u++){const d=o.angle+Wl*u/h,f=.48+1.62*(1-(1-l)**2),g=(.24+Math.sin(l*Math.PI)*.44)*(1-l*l);this.put(this.smoke,o.x+Math.cos(d)*f,.13+l*.6,o.z+Math.sin(d)*f,g*1.7,g,g*1.33,d,l*.75,13285797)}}}}for(const o of this.chips){if(o.age>=2.15)continue;if(s){o.age=99;continue}o.age+=n,o.vy-=13.8*a,o.x+=o.vx*a,o.z+=o.vz*a,o.y+=o.vy*a;const c=o.size*.34+.035;o.y<=c&&(o.y=c,o.vy=o.vy<-.7?-o.vy*.44:0,o.vx*=.66,o.vz*=.66,o.spin*=.82);const l=o.size*Math.min(1,Math.max(0,(2.15-o.age)*3));this.put(this.rocks,o.x,o.y,o.z,l*1.7,l*.79,l*1.15,o.age*o.spin*.64,o.age*o.spin,o.tint)}this.group.visible=!1;for(const o of this.batches)o.count&&(this.group.visible=!0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0))}}const ks=2443603,Mc=11358795,Rs=4549486,jd=4085075,_b=4281688,Za=16761447,Tp=12,Ap=12,Bn=new ne;function Mb(){const i=new op;i.moveTo(-1.37,-2.96),i.lineTo(1.37,-2.96),i.lineTo(1.87,-2.28),i.lineTo(1.95,1.66),i.lineTo(1.54,3.42),i.lineTo(-1.54,3.42),i.lineTo(-1.95,1.66),i.lineTo(-1.87,-2.28),i.closePath();const t=new Ch(i,{depth:.63,bevelEnabled:!0,bevelSize:.11,bevelThickness:.095,bevelSegments:1,steps:1,curveSegments:1});return t.rotateX(-Math.PI/2),t.translate(0,-.5,.04),new de(t,new js({color:ks,flatShading:!0}))}function yb(){const i=new Re;i.name="clanker-landing-craft",i.visible=!1;const t=new Re;i.add(t,Mb()),t.add(we(h=>{h.box(0,.2,.1,3.45,.25,6.05,jd),h.box(0,.35,-2.25,3.74,.32,1.22,Rs);for(const u of[-1,1]){h.box(u*1.78,.48,.12,.29,.58,5.34,Rs),h.box(u*1.93,.31,.12,.08,.13,5.05,Mc),h.box(u*1.77,.8,.13,.23,.12,5.3,ae(Rs,1.18));for(const d of[-1.6,-.25,1.08,2.26])h.box(u*1.93,.52,d,.11,.38,.18,ks),h.box(u*1.98,.65,d,.04,.095,.13,ae(Rs,1.26));for(const d of[-.62,.45,1.53])h.box(u*1.21,.339,d,.48,.014,.85,_b),h.box(u*1.47,.347,d,.047,.018,.73,Pt);h.box(u*1.45,.6,2.84,.27,.47,.38,ks),h.part("tube",u*1.46,.89,2.88,.19,.14,.19,Za),h.part("tube",u*1.2,.56,-2.52,.22,.35,.22,Lt)}h.part("bevel",-.63,.96,-2.06,1.43,1.31,1.36,ae(Rs,1.18),0,.11),h.box(-.56,1.18,-1.42,.99,.31,.065,Lt),h.box(-.56,1.225,-1.375,.87,.149,.022,9288636),h.box(-.54,1.3,-1.37,.04,.36,.03,ks),h.box(-.66,1.59,-2.07,1.5,.12,1.43,Mc),h.box(-.71,1.66,-2.11,.86,.019,.36,jt),h.part("tube",1.08,.98,-2.51,.38,1.13,.38,ks),h.part("tube",1.08,1.58,-2.51,.46,.16,.46,Lt),h.part("tube",-.45,1.96,-2.03,.06,.66,.06,Lt),h.box(-.45,2.24,-2.03,.62,.056,.086,Za),h.box(1.03,.43,-1.86,.75,.36,.66,Ai),h.box(1.03,.61,-1.86,.61,.029,.42,Pt),h.box(0,.334,2.52,2.55,.018,.18,Pt);for(let u=0;u<7;u++)h.part("box",(u-3)*.35,.351,2.535,.16,.012,.24,Lt,0,-.49)}));const e=new Re;e.position.set(0,.31,2.32),e.name="landing-ramp",e.add(we(h=>{h.box(0,.012,1.26,2.87,.17,2.55,ks),h.box(0,.111,1.24,2.5,.04,2.35,jd);for(const u of[-1.3,1.3])h.box(u,.14,1.25,.19,.08,2.52,Za);for(let u=0;u<9;u++)h.box(0,.143,.29+u*.235,2.43,.028,.072,Rs);h.box(0,.14,2.41,2.62,.068,.18,Mc);for(let u=0;u<5;u++)h.part("box",(u-2)*.49,.18,2.4,.21,.019,.185,Za,0,-.48)})),t.add(e);const n=we(h=>{h.box(-.165,.13,.009,.16,.22,.33,Lt),h.box(.165,.13,.009,.16,.22,.33,Lt),h.part("bevel",0,.39,0,.52,.42,.42,10659737,0,Math.PI*.25),h.box(0,.46,.207,.36,.132,.07,Lt);for(const u of[-.09,.09])h.box(u,.46,.257,.075,.063,.035,16749178);h.box(0,.62,-.03,.26,.08,.26,Ai)}),s=new rn(n.geometry,n.material,Tp);s.name="landing-craft-clankers",s.instanceMatrix.setUsage(Ie),s.frustumCulled=!1,t.add(s);const r=new de(new fi(.135,8,6),new Ne({color:16762476}));r.position.set(-.43,2.28,-2.035),t.add(r);const a=new de(new fi(.13,10,6),new Ne({color:16773324}));a.position.set(-.74,1.7,-1.32),t.add(a);const o=new Ee;o.setAttribute("position",new ee([-.13,0,0,.13,0,0,-2.13,0,6.7,2.13,0,6.7],3)),o.setAttribute("uv",new ee([0,0,1,0,0,1,1,1],2)),o.setIndex([0,2,1,1,2,3]);const c=new de(o,new Ke({uniforms:{glow:{value:.19}},transparent:!0,depthWrite:!1,side:$e,vertexShader:`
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
        }`}));c.name="landing-approach-light",c.position.set(-.5,.052,3.06),i.add(c);const l=new rn(new yn(1,1),new Ne({color:12838873,opacity:.26,depthWrite:!1,transparent:!0,side:$e}),Ap);return l.name="landing-craft-wake",l.instanceMatrix.setUsage(Ie),l.frustumCulled=!1,i.add(l),{root:i,frame:t,ramp:e,cargo:s,wake:l,warningLamp:r,beam:c}}class bb{group=new Re;models=Array.from({length:m0},yb);constructor(){this.group.name="landing-fleet",this.group.visible=!1,this.group.add(...this.models.map(t=>t.root))}draw(t,e,n,s){this.group.visible=t.length>0;for(let r=0;r<this.models.length;r++){const a=this.models[r],o=t[r];if(a.root.visible=!!o,!o)continue;a.root.position.set(o.x,0,o.z),a.root.rotation.y=o.berth.yaw;const c=o.phase==="approach"||o.phase==="depart";a.frame.position.y=c&&!n?Math.sin(e*2.9+r*.71)*.04:0,a.frame.rotation.z=c&&!n?Math.cos(e*1.9+r)*.017:0,a.ramp.rotation.x=-1.37+o.ramp*1.43,a.warningLamp.scale.setScalar(n?1:.92+.16*Math.sin(e*4.1+r)),a.beam.visible=o.phase==="approach"||o.phase==="ramp",a.beam.rotation.y=n?0:Math.sin(e*1.28+r*.7)*.22,a.beam.material.uniforms.glow.value=s>=.5?.24:.17;const l=Math.min(Tp,o.cargo.length-o.unloaded);a.cargo.count=l;for(let d=0;d<l;d++){const f=o.cargo[o.unloaded+d],g=d%3,x=Math.floor(d/3),m=f.escort?.86:1,p=n||o.phase!=="unload"?0:Math.sin(e*13+d*1.87)*.053,M=o.phase==="unload"?o.crossing:0,v=x===0;Bn.position.set((g-1)*.86,.33+Math.abs(p)-(v?.23*M:0),1.88-x*.86+M*(v?2.98:.69)),Bn.rotation.set(p*.61,(g-1)*.14+p,0),Bn.scale.set(m,m,m),Bn.updateMatrix(),a.cargo.setMatrixAt(d,Bn.matrix)}a.cargo.instanceMatrix.needsUpdate=!0;const u=!n&&o.wake>.018?s>=.8?Ap:s>=.5?8:4:0;a.wake.count=u;for(let d=0;d<u;d++){const f=d%2?1:-1,g=Math.floor(d/2),x=(e*1.35+r*.5)%1+g,m=o.phase==="depart"?1:-1;Bn.position.set(f*(.86+x*.55),-.15,m*(3.3+x*.83)),Bn.rotation.set(-Math.PI/2,0,f*(.37+x*.038)*m),Bn.scale.set(.08+.07*o.wake,(1.75-g*.15)*(.5+o.wake),1),Bn.updateMatrix(),a.wake.setMatrixAt(d,Bn.matrix)}a.wake.instanceMatrix.needsUpdate=!0}}}const _r=4,$a=18,yc=.6;class Sb{group=new Re;matrix=new ne;box=new pi(1,1,1);warming=new Ct(16756323);ready=new Ct(16770728);rail=this.batch(this.box,6497829,po*_r);charge=this.batch(this.box,16756323,po*_r);trail=this.batch(this.box,16737595,fo);core=this.batch(new fi(1,8,6),16773036,fo);puff=new fi(.5,9,6);plume=this.batch(this.puff,16777215,$a,.88);hotCore=this.batch(this.puff,16777215,$a);smoke=this.batch(this.puff,16777215,$a,.35);steam=this.batch(this.puff,13497855,5,.56);inner=new Ct(16774834);outer=new Ct(16729355);soot=new Ct(5787212);tint=new Ct;pilot=this.batch(new fi(1,8,6),16752438,1);constructor(){this.group.name="Machine pressure patterns",this.group.visible=!1}batch(t,e,n,s=1){const r=new rn(t,new Ne({color:e,opacity:s,transparent:s<1,depthWrite:s===1}),n);return r.instanceMatrix.setUsage(Ie),r.count=0,r.frustumCulled=!1,this.group.add(r),r}draw(t,e,n,s){const r=t.find(c=>c.hp>0&&c.threat),a=r?.threat,o=e?.length??0;if(this.group.visible=!!a||o>0||!!s,this.pilot.count=this.plume.count=this.hotCore.count=this.smoke.count=this.steam.count=0,s&&this.drawJet(s,n),this.rail.count=this.charge.count=0,this.core.count=this.trail.count=o,a){const c=n?.85:1-r.windup/a.duration;if(r.kind==="sludge"){const{dx:l,dz:h}=a.rays[0],u=.09+c*.088;this.place(this.pilot,this.pilot.count++,a.from.x+l*cn,yc,a.from.z+h*cn,u,u,0,u),this.pilot.instanceMatrix.needsUpdate=!0}this.charge.material.color.copy(r.windup<=Sf?this.ready:this.warming);for(const{dx:l,dz:h,length:u}of a.rays){const d=u-.42;if(d<.16)continue;const f=Math.atan2(l,h);for(let g=0;g<_r;g++){const x=.42+d*(g+.44)/_r,m=a.from.x+l*x,p=a.from.z+h*x,M=d*.81/_r,v=.12+.09*c;this.place(this.rail,this.rail.count++,m,.081,p,v,M,f,.018),this.place(this.charge,this.charge.count++,m,.098,p,v*.52,M*.96,f,.016)}}this.rail.instanceMatrix.needsUpdate=this.charge.instanceMatrix.needsUpdate=!0}for(let c=0;c<o;c++){const{x:l,z:h,dx:u,dz:d}=e[c],f=Math.atan2(u,d);this.place(this.trail,c,l-u*.24,.23,h-d*.24,.16,n?.3:.53,f,.065),this.place(this.core,c,l,.27,h,.13,.2,f,.11)}o&&(this.core.instanceMatrix.needsUpdate=this.trail.instanceMatrix.needsUpdate=!0)}drawJet(t,e){const n=t.length-cn,s=Math.atan2(t.dx,t.dz),r=Math.ceil(Math.max(0,n)/7.31*$a),a=n/Math.max(1,r);for(let o=0;o<r;o++){const c=a*(o+.5),l=cn+c,h=Pn.smoothstep(c,4.1,7.31),u=e?0:Math.sin(t.age*38-o*1.77),d=ah(l)*2*(1+u*.12),f=u*d*.14,g=t.x+t.dx*l+t.dz*f,x=t.z+t.dz*l-t.dx*f,m=yc+c*(.03+h*.065),p=a*(o===0||o===r-1?1:1.72);if(h<.95&&(this.plume.setColorAt(this.plume.count,this.tint.copy(this.outer).lerp(this.soot,h)),this.place(this.plume,this.plume.count++,g,m,x,d,p,s,d*.74)),h<.64){const M=Math.max(.15,1-c/6);this.hotCore.setColorAt(this.hotCore.count,this.tint.copy(this.inner).lerp(this.outer,1-M)),this.place(this.hotCore,this.hotCore.count++,g,m,x,d*M*.73,p,s,d*.49*M)}h>0&&(this.smoke.setColorAt(this.smoke.count,this.tint.copy(this.outer).lerp(this.soot,h)),this.place(this.smoke,this.smoke.count++,g,m+h*.39,x,d*(.65+h*.68),p*1.15,s,d*h))}if(t.clash!==void 0)for(let o=0;o<(e?2:5);o++){const c=o*2.4+(e?0:t.age*16),l=.23+o*.082;this.place(this.steam,this.steam.count++,t.x+t.dx*t.clash+Math.cos(c)*l*.65,yc+.14+o*.15,t.z+t.dz*t.clash+Math.sin(c)*l*.65,l,l,c,l*.78)}for(const o of[this.plume,this.hotCore,this.smoke,this.steam])o.count&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0))}hide(){this.group.visible=!1}place(t,e,n,s,r,a,o,c,l){this.matrix.position.set(n,s,r),this.matrix.rotation.y=c,this.matrix.scale.set(a,l,o),this.matrix.updateMatrix(),t.setMatrixAt(e,this.matrix.matrix)}}const sn=1060421,es=2639964,sa=1596562,So=2264256,Cp=931141,ra=16354100,bc=9287613,Hr=8060913,aa=15201782,oe=Math.PI/2,Rp=-.398,Pp=.87,Lp=.525,kp={narrow:.575,triple:.41,wide:.325,rotary:.425,hammer:.365},wb=[0,.19,-.19],Eb=[0,.12,-.12,.24,-.24],wi={side:.3,height:.565,back:.545};function Lh(i){const t=i.aim.x-i.x,e=i.aim.z-i.z;return Math.hypot(t,e)>.03?Math.atan2(t,e):Math.PI}function Ip(i){const t=i.glideVelocity;return i.gliding&&Math.hypot(t.x,t.z)>.16?Math.atan2(t.x,t.z):Lh(i)}function Sc(i,t,e){const n=Lh(i),s=Math.sin(n),r=Math.cos(n);let a=Rp;e!==void 0&&(i.nozzle==="triple"&&(a+=wb[e]??0),i.nozzle==="wide"&&(a+=Eb[e]??0),i.nozzle==="rotary"&&(a+=e?-.108:.108));const o=Lp+kp[i.nozzle];return t.set(i.x+s*o+r*a,Pp,i.z+r*o-s*a)}function Tb(i){i.part("tube",0,1.21,.028,.249,.194,.249,es),i.part("armor",0,1.367,.062,.435,.34,.424,sn),i.part("armor",0,1.438,.018,.408,.235,.362,aa),i.part("armor",0,1.407,.182,.357,.145,.279,Cp,.16),i.part("armor",0,1.294,.142,.283,.161,.324,jt,.06);for(const t of[-1,1])i.part("box",t*.067,1.42,.294,.128,.048,.063,Hr,.27,t*.33,t*.22),i.part("armor",t*.148,1.345,.126,.142,.17,.26,aa,-.09,t*.27,-t*.24),i.part("armor",t*.097,1.555,.108,.095,.235,.141,Pt,-.46,0,-t*.71);i.part("armor",0,1.512,.208,.115,.127,.117,ra,.14),i.box(0,1.527,-.095,.13,.028,.216,sa)}function Ab(i){i.part("bevel",0,.685,0,.62,.31,.52,es),i.part("armor",0,.788,.015,.661,.145,.597,Pt),i.part("armor",0,.955,-.022,.758,.404,.711,sn,.08),i.part("armor",0,1.059,.057,.777,.342,.726,sa,.14),i.part("armor",0,1.065,.284,.463,.191,.337,aa,.41),i.part("armor",0,1.049,.392,.192,.091,.133,ra,.43),Tb(i);for(const t of[-1,1]){const e=t*.457;i.part("tube",e,.969,0,.344,.263,.344,es,0,0,oe),i.part("armor",e,1.036,-.024,.512,.227,.644,sn,.15,t*.24,t*.16),i.part("armor",e,1.131,-.022,.541,.242,.627,ra,.14,t*.24,t*.16),i.part("armor",e,1.221,-.035,.438,.11,.517,aa,.14,t*.24,t*.16),i.part("box",e+t*.051,1.271,-.079,.077,.019,.281,Pt,.14,t*.24,t*.16),i.part("box",t*.244,1.105,.298,.141,.064,.085,Hr,.43,t*.24,0),i.part("box",t*.185,.965,-.288,.26,.42,.24,es,-.18),i.part("armor",t*.204,1.049,-.351,.3,.452,.317,So,-.24,Math.PI),i.part("armor",t*.204,1.251,-.359,.238,.123,.299,jt,-.24,Math.PI),i.part("box",t*.204,1.067,-.497,.108,.186,.031,Se,-.22)}i.part("tube",.412,.842,.269,.34,.47,.34,sn,oe),i.part("bevel",.412,.842,.368,.403,.243,.403,So,oe),i.part("tube",.412,.842,.518,.405,.102,.405,jt,oe),i.part("tube",.412,.842,.589,.36,.079,.36,Cp,oe),i.part("tube",.412,.842,.64,.251,.039,.251,Hr,oe),i.part("tube",.412,.842,.67,.124,.04,.124,sa,oe);for(const t of[.255,.335,.415])i.box(.412,1.022,t,.204,.068,.035,Hr)}function Cb(i){i.part("bevel",0,.542,0,.68,.26,.495,sn);for(const t of[-1,1]){const e=wi.side*t,n=wi.height;i.part("box",e,n,-.14,.244,.248,.37,es),i.part("bevel",e,n,-.288,.311,.285,.311,sa,oe),i.part("tube",e,n,-.4,.299,.099,.299,jt,oe),i.part("tube",e,n,-.473,.28,.115,.28,sn,oe),i.part("tube",e,n,-.545+.011,.193,.04,.193,Se,oe)}}function Kd(i){i.part("bevel",0,-.082,0,.239,.217,.216,es),i.part("tube",0,-.181,.063,.214,.251,.214,sn,0,0,oe),i.part("armor",0,-.207,-.012,.302,.248,.257,sa,-.14),i.part("armor",0,-.202,.13,.261,.116,.284,aa,oe+.18),i.part("box",0,-.162,.19,.147,.047,.036,Pt,-.19),i.part("armor",0,-.391,.066,.377,.106,.514,sn),i.part("armor",0,-.343,.061,.363,.137,.48,So,.06),i.part("armor",0,-.339,.225,.356,.108,.267,jt,.16)}function Rb(i){i.part("tube",0,0,-.296,.322,.507,.322,sn,oe),i.part("bevel",0,0,-.227,.343,.355,.343,So,oe),i.part("tube",0,0,-.079,.298,.088,.298,Pt,oe),i.box(0,.163,-.218,.093,.07,.287,Se),i.part("tube",0,0,-.017,.28,.105,.28,es,oe)}function Pb(i,t){const e=kp[i];switch(i){case"narrow":t.part("bevel",0,0,.199,.234,.376,.234,bc,oe),t.part("tube",0,0,.411,.118,.29,.118,sn,oe),t.part("tube",0,0,e-.084,.172,.11,.172,Pt,oe),t.part("tube",0,0,e-.018,.136,.036,.136,Se,oe);break;case"triple":t.box(0,0,.106,.54,.192,.158,ra);for(const n of[-1,0,1]){const s=n*.19;t.part("tube",s,0,.269,.131,.269,.131,sn,oe),t.part("tube",s,0,.34,.156,.081,.156,jt,oe),t.part("tube",s,0,e-.018,.125,.036,.125,Se,oe)}break;case"wide":t.part("bevel",0,0,.13,.573,.24,.196,jt,-oe),t.box(0,0,.25,.606,.125,.123,sn),t.box(0,0,e-.022,.548,.063,.044,Se);for(const n of[-1,1])t.box(n*.286,0,.259,.055,.152,.14,Pt);break;case"rotary":t.part("tube",0,0,.116,.478,.192,.478,sn,oe),t.part("tube",0,0,.212,.413,.116,.413,Pt,oe);for(const n of[-1,1]){const s=n*.108;t.part("tube",s,0,.306,.184,.192,.184,bc,oe),t.part("tube",s,0,e-.038,.161,.076,.161,Hr,oe)}break;case"hammer":t.part("bevel",0,0,.129,.443,.322,.443,sn,-oe),t.part("tube",0,0,.225,.485,.194,.485,ra,oe),t.part("tube",0,0,.324,.41,.052,.41,sn,oe),t.part("tube",0,0,e-.016,.328,.032,.328,Se,oe);for(const n of[-1,1])t.box(n*.236,0,.17,.066,.148,.33,bc)}}class Lb{group=new Re;upper=we(Ab);lower=we(Cb);boots=[we(Kd),we(Kd)];arm=we(Rb);heads=Ur.map(t=>we(e=>Pb(t,e)));mount=new Re;constructor(){this.group.name="Breakwater • municipal response rig",this.lower.name="Vector drive",this.upper.name="Pilot cab and pulse unit",this.mount.name="Pressure arm",this.group.add(this.upper,this.lower,this.mount),this.lower.add(...this.boots),this.mount.add(this.arm,...this.heads),this.mount.position.set(Rp,Pp,Lp),this.heads.forEach((t,e)=>{t.name=Ur[e],t.visible=e===0})}pose(t,e,n,s){const r=!s&&t.gliding,a=r?Math.min(1,Math.hypot(t.glideVelocity.x,t.glideVelocity.z)/Hs):0,o=n||r?0:e,c=r&&!n?.185*a:0,l=r?Ip(t)-this.group.rotation.y:0;this.lower.rotation.y=l,this.upper.rotation.set(c*Math.cos(l),0,-c*Math.sin(l)+.035*o),this.upper.position.set(0,Math.abs(o)*.048,0);for(let h=0;h<2;h++){const u=h?1:-1,d=this.boots[h];d.position.set(u*.203,.448+Math.max(0,o*u)*.093,r?-.14*a-u*.085:0),d.rotation.x=o*u*.46+c}for(let h=0;h<this.heads.length;h++)this.heads[h].visible=Ur[h]===t.nozzle}}const kb=[16770771,11527391,16762810,13289983,16772005,12179455,16777215,15188695],Ib=er(0,.5,16),Db=er(.453,.5,32),Ub=er(0,.5,4),Jd=new yn(1,1),zb={clerk:1.28,courier:1.19,sludge:1.06,dozer:1.25,inspector:1.54,drone:1.93,replicator:1.6,permit:2.45,fund:2.42,market:2.66,developer:3.13};function xn(i,t){const{geometry:e,material:n}=we(i),s=new rn(e,n,t);return s.count=0,s.instanceMatrix.setUsage(Ie),s.frustumCulled=!1,s}function Qd(i,t){const e=Object.keys(i),n={};for(const s of e)n[s]=xn(i[s],t);return n}class Nb{group=new Re;brush=new ne;tint=new Ct;back;bars;count=0;constructor(t){const e=new Ne({depthWrite:!1});this.back=new rn(Jd,e,He+Ft*ke),this.bars=new rn(Jd,e,this.back.instanceMatrix.count);for(const n of[this.back,this.bars])n.count=0,n.instanceMatrix.setUsage(Ie),n.frustumCulled=!1,this.group.add(n);this.back.renderOrder=5,this.bars.renderOrder=6,this.brush.quaternion.copy(t)}put(t,e,n,s,r,a){const o=this.count++;this.brush.position.set(t,e,n),this.brush.scale.set(s,.109,1),this.brush.updateMatrix(),this.back.setMatrixAt(o,this.brush.matrix),this.back.setColorAt(o,this.tint.setHex(Lt));const c=(s-.064)*r;this.brush.position.set(t-(s-.064-c)/2,e+.011,n+.011),this.brush.scale.set(c,.061,1),this.brush.updateMatrix(),this.bars.setMatrixAt(o,this.brush.matrix),this.bars.setColorAt(o,this.tint.setHex(a))}show(){if(this.back.count=this.bars.count=this.count,this.count=0,!!this.back.count)for(const t of[this.back,this.bars])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function Fb(i){const t=new ee([0,-.18,0,.21,.03,0,-.21,.03,0,-.15,.12,0,.15,.12,0,0,-.025,0],3),e=new Ee;e.setAttribute("position",t);const n=new Ne({color:12185087,side:$e,depthTest:!1,depthWrite:!1}),s=new de(e,n);return s.quaternion.copy(i),s.renderOrder=10,s}const Ob={permit:16755817,fund:16768900,market:16745585,developer:16172889,drone:14455228};class Bb{rings=new hi(He*2,.88,5,Db);marks=new hi(He*8,.86,5);ringCount=0;markCount=0;put(t,e){if(t.windup<=0)return;const n=Fs[t.kind];if(!n||!t.impact){const{radius:c}=me[t.kind];this.ring(t,(c+.76)*kr,t.kind==="courier"?16745817:Pt);return}const s=t.impact,{radius:r}=n,a=Ob[t.kind]??Pt,o=e?.36:t.windup/n.windup;switch(this.ring(s,r,a),t.kind){case"permit":this.frame(s,r*(.53+.1*o),a);break;case"fund":this.ring(s,r*(.53+.28*o),a),this.ticks(s,r*.88,.43,a);break;case"market":this.ring(s,r*(.58+.31*o),a),this.ticks(s,r*.78,r*.44,a);break;case"developer":this.brackets(s,r*.83,a);break;case"drone":this.ring(s,r*(.29+.36*o),a),this.ticks(s,r*.85,.37,a);break}}ring(t,e,n){const s=e*2;this.rings.at(this.ringCount++,t.x,.059,t.z,s,s,n)}mark(t,e,n,s,r){this.marks.at(this.markCount++,t,.067,e,n,s,r)}frame(t,e,n){for(const s of[-e,e])this.mark(t.x+s,t.z,.12,e*2,n),this.mark(t.x,t.z+s,e*2,.12,n)}ticks(t,e,n,s){for(const r of[-e,e])this.mark(t.x+r,t.z,n,.108,s),this.mark(t.x,t.z+r,.108,n,s)}brackets(t,e,n){for(const s of[-1,1])for(const r of[-1,1])this.mark(t.x+s*e,t.z+r*(e-.23),.13,.57,n),this.mark(t.x+s*(e-.23),t.z+r*e,.57,.13,n)}show(){this.rings.show(this.ringCount),this.marks.show(this.markCount),this.ringCount=this.markCount=0}}class Hb{permit=xn(sb,He);fund=xn(rb,He);market=xn(ab,He);boom=xn(ob,He);cable=xn(cb,He);hook=xn(lb,He);meshes=[this.permit,this.fund,this.market,this.boom,this.cable,this.hook];joint=new ne;put(t,e,n,s,r){const{kind:a,windup:o,impact:c}=t,l=Fs[a];if(!l||a==="drone")return;const h=t.threat?.duration??(c?l.windup:_f(a)),u=o>0?Math.max(0,1-o/h):0,d=Wn(0,.7,u),f=Wn(.82,1,u);switch(this.joint.rotation.set(0,n,0,"YXZ"),this.joint.scale.set(1,1,1),this.joint.position.set(t.x,e,t.z),a){case"permit":this.joint.position.y+=d*.22-f*.78,this.write(this.permit,r);break;case"market":this.joint.position.y+=t.open?.43:d*.26-f*.72,this.write(this.market,r);break;case"fund":{const g=.85+d*.16;this.joint.position.x+=Math.sin(n)*g,this.joint.position.y+=1.05,this.joint.position.z+=Math.cos(n)*g,this.joint.rotation.z=s?0:u*u*4.5,this.write(this.fund,r);break}case"developer":this.crane(t,e,n,c,d,r);break}}crane(t,e,n,s,r,a){const o=s?Math.max(.95,Math.hypot(s.x-t.x,s.z-t.z)):1.55,c=s?.52-r*.15:.63,l=.31+r*.79,h=e+1.4;this.joint.position.y=h,this.joint.rotation.x=-c,this.joint.scale.z=o/Math.cos(c),this.write(this.boom,a),this.joint.position.set(t.x+Math.sin(n)*o,h+Math.tan(c)*o,t.z+Math.cos(n)*o),this.joint.rotation.x=0,this.joint.scale.set(1,l,1),this.write(this.cable,a),this.joint.position.y-=l,this.joint.scale.y=1,this.write(this.hook,a)}write(t,e){const n=t.count++;this.joint.updateMatrix(),t.setMatrixAt(n,this.joint.matrix),t.setColorAt(n,e)}}function Vb(i,t){const e=i.gates.reduce((n,s)=>s.x<n.x?s:n).z;for(const n of[0,-1,1,-2,2]){const s=e+n,r=Nt(.5-Ft/2,s);let a=r;for(;a<r+Ft;){const{ground:o,solid:c}=i.tiles[a];if(c||t.has(a)||o!=="road"&&o!=="rail")break;a++}if(a===r+Ft)return s}return e}function Gb({player:i,map:t,deployables:e}){const n=new Map;for(const f of e)n.set(Nt(f.x,f.z),f.kind);const s=Vb(t,n),r=f=>{const g=n.get(f);return t.tiles[f].solid||g==="barrier"||g==="planter"},a=new Os;for(let f=0;f<t.tiles.length;f++)t.tiles[f].z===s&&!r(f)&&a.seed(f,0);a.fill(r);const o=[i];let c=Nt(i.x,i.z);for(;a.distance[c]>1;)c=a.next(c),o.push(t.tiles[c]);const l=a.distance[c]>=0?t.tiles[a.next(c)]:{x:i.x},h=o[o.length-1].z<=s?1:-1;o.push({x:l.x,z:s-.95*h}),o.push({x:l.x,z:s-.28*h});let u=0;for(let f=1;f<o.length;f++)u+=Math.hypot(o[f].x-o[f-1].x,o[f].z-o[f-1].z);const d={x:l.x+h*.34,z:s};return{points:o,length:u,stop:d,facing:h*Math.PI/2,direction:h}}const tf=Ft/2+9.5;class Wb{group=new Re;passenger=new ne;aboard=!1;travel=0;hatch=we(db);wheels=xn(fb,4);axle=new ne;route;duration=0;constructor(){this.group.add(we(ub),this.hatch,this.wheels),this.turnWheels(0)}update(t,e){const n=t.phase==="defeat";if(!n&&t.phase!=="eviction"){this.group.visible=!1,this.route=void 0,this.aboard=!1,this.travel=0;return}this.route||(this.route=Gb(t),this.duration=t.timer);const s=this.route,r=n?1-t.timer/this.duration:t.stamp,a=Wn(n?.03:.33,n?.48:.64,r),o=Wn(n?.68:.79,.99,r),c=Wn(n?.42:.58,n?.51:.66,r),l=Wn(n?.61:.73,n?.68:.79,r),h=c*(1-l),u=s.direction,d=-u*tf,f=u*tf,g=Pn.lerp(d,s.stop.x,a)+(f-s.stop.x)*o;this.group.position.set(g,0,s.stop.z),this.group.rotation.y=s.facing,this.group.visible=a>0&&o<1,this.hatch.position.set(h*.11,0,h*-.66),this.turnWheels(e?0:Math.abs(g-d)/.265);const x=Wn(n?.07:.35,n?.62:.74,r);this.travel=x*s.length,this.aboard=x>=1,this.followPath(s,this.travel),this.passenger.position.y=Wn(.91,1,x)*.24}turnWheels(t){if(this.wheels.count&&this.axle.rotation.x===t)return;this.axle.rotation.x=t;let e=0;for(const n of[-.56,.56])for(const s of[-.85,.85])this.axle.position.set(n,.272,s),this.axle.updateMatrix(),this.wheels.setMatrixAt(e++,this.axle.matrix);this.wheels.count=e,this.wheels.instanceMatrix.needsUpdate=!0}followPath(t,e){const{points:n}=t;for(let s=1;s<n.length;s++){const r=n[s-1],a=n[s],o=a.x-r.x,c=a.z-r.z,l=Math.hypot(o,c);if(e>l&&s<n.length-1){e-=l;continue}const h=l>0?Math.min(1,e/l):1;this.passenger.position.set(r.x+o*h,0,r.z+c*h),this.passenger.rotation.y=Math.atan2(o,c);break}}}class Xb{group=new Re;rig=new Lb;worker=this.rig.group;badge;transport=new Wb;perfume=we(t=>{t.part("bevel",0,.27,0,.39,.5,.28,Ai),t.box(0,.29,.14,.25,.235,.027,jt),t.box(0,.325,.16,.15,.038,.015,Ai),t.box(0,.254,.16,.09,.021,.015,Lt),t.part("tube",0,.55,0,.155,.13,.155,Pt),t.box(0,.64,0,.16,.13,.155,Lt)});scrap=[xn(t=>{t.part("tube",0,0,0,.85,.53,.85,7501950),t.part("tube",0,.28,0,.43,.13,.43,15790315)},Ir),xn(t=>{t.part("bevel",0,0,0,1.19,.13,.88,16777215),t.part("box",.02,.135,.32,.91,.19,.15,10661299,-.26,0,-.14),t.box(-.31,.098,-.14,.14,.09,.14,15194555),t.box(.29,.098,-.14,.14,.09,.14,15194555)},Ir),xn(t=>{t.part("bevel",0,0,0,.78,.43,.82,6976128);for(const e of[-.25,0,.25])t.part("box",e,.21,.24,.16,.31,.46,15194555,.47,0,e*.9);t.box(0,.045,-.41,.64,.12,.12,4409685)},Ir)];enemies=Qd(Ep,He);mast=xn(t=>{t.box(0,.1,0,.046,.32,.046,Lt),t.part("bevel",0,.29,0,.18,.13,.18,Pt)},He);fins=xn(t=>{for(const e of[-1,1])t.part("box",e*.14,.055,0,.075,.25,.22,10674390,-.32,0,e*-.22)},He);defenses=Qd(hb,Ft*ke);instances=[...Object.values(this.enemies),...Object.values(this.defenses),this.mast,this.fins];tools=new Hb;brush=new ne;shade=new Ct;stunned=new Ct(5566666);oxide=new Ct(15557921);damp=new Ct(Se);bars;shadows=new hi(He+2,.28,1,Ib);danger=new Bb;cursor=new hi(15,.86,5);symbols=new hi(4,.94,6,Ub);buildMarks=new hi(kf,.78,5,er(.36,.5,4));ghostMaterial=new Ne({transparent:!0,opacity:.43,depthWrite:!1});ghost;constructor(t){this.badge=Fb(t),this.bars=new Nb(t),this.ghost=new de(this.defenses.planter.geometry,this.ghostMaterial),this.ghost.renderOrder=7,this.group.add(this.worker,this.badge,this.transport.group,this.perfume,this.ghost,this.bars.group),this.group.add(this.cursor.mesh,this.symbols.mesh,this.shadows.mesh,this.buildMarks.mesh),this.group.add(this.danger.rings.mesh,this.danger.marks.mesh),this.group.add(...this.instances,...this.tools.meshes,...this.scrap)}animateWorker(t,e,n){const{player:s,phase:r}=t,a=r==="eviction"||r==="defeat",o=this.transport;o.update(t,n);let c=s.moving?Math.sin(e*16):0;a&&!o.aboard&&(c=Math.sin(o.travel*7.5)),a?(this.worker.position.copy(o.passenger.position),this.worker.rotation.y=o.passenger.rotation.y):(zs(this.worker,s),this.worker.rotation.y=Lh(s)),this.worker.rotation.x=!n&&r==="defeat"?.12:0,this.worker.visible=r!=="summary"&&!o.aboard,this.badge.visible=!a&&this.worker.visible,zs(this.badge,s,1.88),this.badge.material.color.setHex(s.hurt>0?16165257:11529471),this.rig.pose(s,c,n,a)}shapeEnemy(t,e,n){const s=this.enemies[t.kind],r=s.count++,o=(n?0:e)*8+t.id*2.39,{mass:c}=me[t.kind];let l=c>3?.017:.036;const h=t.kind==="sludge";t.kind==="drone"?l=t.windup>0?1:.96+Math.sin(o*.71)*.13:h?l=n?.018:.018+Math.sin(o*1.47)*.008:l*=1+Math.sin(o),this.brush.position.set(t.x,l,t.z);const u=t.impact?Math.atan2(t.impact.x-t.x,t.impact.z-t.z):t.facing,d=n||c>=7?0:Math.sin(o)*(h?.015:.038/c);this.brush.rotation.set(0,u,d);const f=t.livery,g=t.airdropped?.76:1,x=c>3?1:.91+(f>>3&7)*.025,m=c>3?1:.93+(f>>6&7)*.022;if(this.brush.scale.set(x*g,m*g,g),this.brush.updateMatrix(),s.setMatrixAt(r,this.brush.matrix),this.shade.setHex(kb[f&7]).lerp(this.damp,t.wet*.46),t.corrosion&&this.shade.lerp(this.oxide,.82*Oc(t.corrosion)),t.stun&&this.shade.lerp(this.stunned,.74),s.setColorAt(r,this.shade),this.tools.put(t,l,u,n,this.shade),t.kind==="clerk"||t.kind==="courier"||t.kind==="inspector"){const p=f>>9&3;if(p>1)return;const M=p===0?this.mast:this.fins,v=t.kind==="clerk"?.98:t.kind==="courier"?.62:1.32;this.brush.translateY(v*m*g),this.brush.translateZ(-.1*g),this.brush.updateMatrix(),M.setMatrixAt(M.count++,this.brush.matrix)}}drawFleet(t,e,n){for(const a of this.instances)a.count=0;for(const a of this.tools.meshes)a.count=0;let s=0;if(this.worker.visible){const{x:a,z:o}=this.worker.position;this.shadows.at(s++,a,.051,o+.1,1.29,.925,Lt)}if(this.transport.group.visible){const{position:{x:a,z:o},rotation:{y:c}}=this.transport.group;this.shadows.at(s++,a,.031,o,1.55,2.64,Lt,c)}const r=t.phase==="combat";for(const a of t.enemies){this.shapeEnemy(a,e,n||!r);const{radius:o,mass:c}=me[a.kind],l=a.airdropped?.76:1;if(this.shadows.at(s++,a.x+.08,.045,a.z+.12,o*2.37*l,o*1.8*l,Lt),r&&this.danger.put(a,n),a.hp===a.capacity&&c<7)continue;const h=zb[a.kind]*l;this.bars.put(a.x,h,a.z,o*2.4,a.hp/a.capacity,Oc(a.corrosion)>0?15557921:a.wet>.45?Se:15767913)}this.danger.show(),this.shadows.show(s);for(const a of t.deployables){const o=this.defenses[a.kind];this.brush.position.set(a.x,0,a.z),this.brush.rotation.set(0,0,0),this.brush.scale.set(1,1,1),this.brush.updateMatrix(),o.setMatrixAt(o.count++,this.brush.matrix),a.hp<a.capacity&&this.bars.put(a.x,1,a.z,.83,a.hp/a.capacity,Pt)}this.bars.show(),this.uploadFleet(this.instances),this.uploadFleet(this.tools.meshes)}uploadFleet(t){for(const e of t)e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}feedback(t,e,n,s){const{build:r,player:a,phase:o,pickup:c}=t,l=s?.preview;let h=0;for(const g of s?.suggestions??[]){if(l?.at.x===g.x&&l.at.z===g.z)continue;const x=.56;this.buildMarks.at(h++,g.x,.06,g.z,x,x,2592360,Math.PI/4)}this.buildMarks.show(h);let u=0,d=0;this.ghost.visible=!1;const f=o==="prep"||o==="combat";if(f&&c){const g=n?.21:.21+Math.sin(e*4)*.11;zs(this.perfume,c,g),this.perfume.rotation.y=n?.43:e*1.7,this.symbols.at(d++,c.x,.06,c.z,.86,.86,Pt)}if(this.perfume.visible=f&&!!c,l&&r){const{x:g,z:x}=l.at,m=l.valid?9757865:15560292;this.ghost.visible=!0,this.ghost.geometry=this.defenses[r].geometry,this.ghostMaterial.color.setHex(m),this.ghostMaterial.depthTest=l.valid,zs(this.ghost,l.at,.031);for(const p of[-.47,.47])this.cursor.at(u++,g+p,.065,x,.045,.94,m),this.cursor.at(u++,g,.066,x+p,.94,.045,m);l.valid||(this.cursor.at(u++,g,.069,x,.049,.84,m,Math.PI/4),this.cursor.at(u++,g,.07,x,.049,.84,m,-Math.PI/4))}else if(f&&!r){const{x:g,z:x}=a.aim,m=Math.hypot(g-a.x,x-a.z);if(m>.8&&Math.abs(g)<Ft/2&&Math.abs(x)<ke/2){const p=a.spraying?Se:vn;for(const M of[-.26,.26])this.cursor.at(u++,g+M,.082,x,.19,.035,p),this.cursor.at(u++,g,.082,x+M,.035,.19,p);this.symbols.at(d++,g,.084,x,.104,.104,jt)}if(m>.14){const p=(g-a.x)/m,M=(x-a.z)/m,v=Math.min(m,.98);this.symbols.at(d++,a.x+v*p,.067,a.z+v*M,.27,.34,Se,Math.atan2(p,M))}}this.cursor.show(u),this.symbols.show(d)}draw(t,e,n,s){this.animateWorker(t,e,n),this.drawFleet(t,e,n);for(const r of this.scrap)r.count=0;for(const r of t.scrap?.parts??[]){if(n&&r.shape!==1)continue;const a=this.scrap[r.shape],o=a.count++,c=Math.min(1,(r.life-r.age)*2.8);this.brush.scale.setScalar(r.size*c),n?(this.brush.position.set(r.originX,.08,r.originZ),this.brush.rotation.set(0,r.originX*3,0)):(this.brush.position.set(r.x,r.y,r.z),this.brush.rotation.set(r.angle,r.angle*.6,r.angle*.33)),this.brush.updateMatrix(),a.setMatrixAt(o,this.brush.matrix),a.setColorAt(o,this.shade.setHex(r.color))}this.uploadFleet(this.scrap),this.feedback(t,e,n,s)}}function qb(i,t,e){const n=e==="west"?-1:1;function s(r,a,o,c,l,h,u){e!=="south"?i.box(n*(t-o),a,r-.5,h,l,c,u):i.box(r+.5,a,t-o,c,l,h,u)}s(0,-.238,2.2,4.2,.496,4.6,4215386);for(let r=0;r<14;r++)s(0,.012,.07+r*.32,4.16,.004,.3,r%2?8885132:8227721);s(0,.016,.06,4.18,.004,.24,Lt);for(let r=-5;r<=5;r++)s(r*.38,.02,.06,.2,.004,.2,Pt);for(const r of[-1,1]){s(r*1.78,.017,2.34,.075,.005,4.2,jt);for(const a of[.34,3.8])s(r*2.08,.14,a,.24,.31,.26,Lt),s(r*2.08,.32,a,.29,.07,.29,Pt);for(let a=0;a<3;a++)s(r*1.22,.018,1+a*.92,.12,.006,.42,jt)}}function Yb(i){for(const[t,e]of[[-15,-12],[-8,-2],[2,9]]){const n=(t+e)/2;i.box(n,-.018,-15.5,e-t,.06,3,3303541);for(let s=t;s<e;s++){for(let r=0;r<3;r++)i.box(s+.5,.017,-16.5+r+ge(s,r,7)*.5,.25+ge(s,r,11)*.61,.004,.05,r===0?2377557:6399147);for(const r of[-16.95,-14.05])i.box(s+.5,.055,r,.98,.11,.14,7631979),i.box(s+.5,.12,r,.23,.02,.15,s%2?jt:Pt)}}for(const t of[-10,0]){i.box(t,.005,-15.5,4,.02,3.4,5463908);for(let e=0;e<10;e++)i.box(t,.018,-16.94+e*.32,3.77,.005,.04,8491667);for(const e of[-1,1]){i.box(t+e*1.92,.28,-15.5,.08,.08,3.2,Ve);for(const n of[-17,-15.5,-14])i.box(t+e*1.92,.15,n,.14,.32,.14,Lt),i.box(t+e*1.92,.36,n,.16,.08,.16,Pt)}}}function Zb(i){for(const t of[12.5,18.5]){for(let e=0;e<5;e++){const n=e>=3,s=(n?e-3.5:e-1)*.31,r=n?.436:.166;i.part("tube",11,r,t+s,.31,3.86,.31,8934979,0,0,Math.PI/2);for(const a of[-1,1])i.part("tube",11+a*1.933,r,t+s,.23,.018,.23,15119229,0,0,Math.PI/2)}for(const e of[9.58,12.42])i.box(e,.298,t,.09,.6,.95,Lt);for(const e of[-.16,.16])i.box(11,.59,t+e,3.8,.055,.15,14411495);for(const e of[6,7,8,14,15,16])i.box(e,.016,t,.56,.01,.11,Ve)}for(let t=0;t<8;t++)i.part("box",6.15+t*1.33,.012,13.3+t*.62,.89,.009,.092,12943927,0,-.436)}function $b(i,t){const e=Mn(t);for(const n of Is)qb(i,e,n);t==="europe"&&Yb(i),t==="canada"&&Zb(i)}const bi=112,Xl=Math.PI*2;function ef(i,t,e){const n=[],s=[],r=[],a=new Ct;for(const[c,[l,h,u]]of i.entries())for(let d=0;d<bi;d++){const f=d*Xl/bi,g=Math.max(0,ji(f,e)+l);if(n.push(g*Math.cos(f),h,g*Math.sin(f)),a.setHex(u).multiplyScalar(.94+.06*ge(d,c,24)),s.push(a.r,a.g,a.b),c===0)continue;const x=(c-1)*bi+d,m=(c-1)*bi+(d+1)%bi;r.push(x,m,x+bi,m,m+bi,x+bi)}const o=new Ee;return o.setAttribute("position",new ee(n,3)),o.setAttribute("color",new ee(s,3)),o.setIndex(r),o.computeVertexNormals(),new de(o,t)}const jb=new js({vertexColors:!0});class Kb{group=new Re;time={value:0};seaMaterial=new Ne({vertexColors:!0});beach;sea;constructor(t){const e=Mn(t),n=t==="canada";this.beach=ef([[-e-1,-.07,10263426],[-4.42,-.055,n?11912378:10857863],[-4.3,.006,n?9349800:11903360],[-4.16,.007,n?8954538:6582388],[-1.4,.007,n?7901080:5005157],[-1.28,.008,n?12437956:14864293],[-.48,.008,n?12831683:15192739],[.74,-.075,n?12503752:14469279],[1.32,-.36,n?10400172:12891530],[1.85,-.65,n?8494492:9608835]],jb,t),this.seaMaterial.customProgramCacheKey=()=>`sea-${e}`,this.seaMaterial.onBeforeCompile=s=>{s.uniforms.uSurfClock=this.time,s.vertexShader=`varying vec2 vSea;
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
         diffuseColor.rgb += .023*smoothstep(.78,.97,rip)*smoothstep(1.7,4.,edge) * (.5+.5*sin(vSea.x*.78-vSea.y*.81+uSurfClock*.29)); `)},this.sea=ef([[.36,-.49,n?7904155:8436142],[2.4,-.49,n?6853531:6464927],[5,-.49,n?5537421:4357769],[12,-.49,n?4549501:3563380],[155,-.49,n?4549501:3563380]],this.seaMaterial,t),this.group.add(this.sea,this.beach)}update(t,e){this.time.value=e?0:t}dispose(){this.sea.geometry.dispose(),this.beach.geometry.dispose(),this.seaMaterial.dispose()}}function Jb(i,t){const e=Mn(t)*2;for(let o=0;o<e;o++){const c=Xl*(o+.5)/e,l=ji(c,t)-2.8,h=l*Math.cos(c),u=l*Math.sin(c);Math.min(Math.abs(h),Math.abs(u))<2.8||t==="europe"&&u<-12&&Math.abs(h)<15||i.part("box",h,.014,u,.88,.008,.075,16767892,0,-c-Math.PI/2)}for(const o of[.48,1.17,2.15,2.82,3.64,4.13,5.09,5.76]){const c=ji(o,t)-.86,l=c*Math.cos(o),h=c*Math.sin(o),u=-o-Math.PI/2,d=Math.sin(o),f=-Math.cos(o);i.part("box",l,.27,h,1.14,.085,.29,9858384,0,u),i.part("box",l-Math.cos(o)*.12,.43,h-Math.sin(o)*.12,1.14,.16,.063,11501657,0,u);for(const g of[-.38,.38])i.part("box",l+g*d,.125,h+g*f,.065,.25,.24,Lt,0,u)}const n=-.81,s=ji(n,t)+2.85,r=Math.cos(n)*s,a=Math.sin(n)*s;i.part("rock",r,-.43,a,2.9,1.33,2.4,8225140,0,.3),i.part("bevel",r,.28,a,1.05,.64,1.05,9799799),i.part("bevel",r,.95,a,.83,.97,.83,jt),i.part("bevel",r,1.59,a,.72,.38,.72,Ve),i.part("bevel",r,1.96,a,.66,.52,.66,jt),i.part("tube",r,2.26,a,.86,.09,.86,Lt),i.part("tube",r,2.49,a,.5,.42,.5,16762983),i.part("bevel",r,2.76,a,.78,.17,.78,Ve),i.part("tube",r,2.95,a,.05,.32,.05,Lt);for(let o=0;o<34;o++){const c=Xl*(o+ge(o,5,12)*.46)/34,l=ji(c,t)+.48+ge(o,3,7)*1.95;if(Math.abs(Math.sin(c)*l+.5)<3.3||Math.sin(c)>0&&Math.abs(Math.cos(c)*l-.5)<3.3)continue;const h=.26+ge(o,5,22)*.71;i.part("rock",Math.cos(c)*l,-.36,Math.sin(c)*l,h*1.29,h*.66,h,ae(9542026,.8+ge(o,3,12)*.36),0,c)}}const Vn=8,We=128;function ha(i){const t=i%Vn/Vn,e=1-Math.floor(i/Vn)/Vn,n=4/(Vn*We);return[t+n,e-1/Vn+n,t+1/Vn-n,e-n]}const ja=ha(0);function Qb(i){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function wc(i){const t=Math.round(i);return"rgb("+t+","+t+","+t+")"}function tS(i,t,e){const n=i.createImageData(We,We);for(let s=0;s<n.data.length;s+=4){const r=s/4%We,a=Math.max(0,1-Math.min(Math.abs(r-31),Math.abs(r-94))/18),o=229+(e()-.5)*28-11*a;n.data[s]=n.data[s+1]=n.data[s+2]=o,n.data[s+3]=255}if(i.putImageData(n,0,0),t%4===2){i.strokeStyle="#aaa7a1",i.lineWidth=1.7;let s=18+e()*36,r=18+e()*24;i.beginPath(),i.moveTo(s,r);for(let a=0;a<8;a++)s+=e()*12-2,r+=e()*9+1,i.lineTo(s,r);i.stroke()}if(t===17){i.save(),i.translate(62,64),i.fillStyle="#494e50",i.beginPath(),i.arc(0,0,23,0,Math.PI*2),i.fill(),i.strokeStyle="#f1ead5",i.lineWidth=2,i.beginPath(),i.arc(0,0,21,.15,3.9),i.stroke(),i.fillStyle="#919695",i.beginPath(),i.arc(0,0,17,0,Math.PI*2),i.fill(),i.rotate(-.45);for(let s=-10;s<=10;s+=5){const r=Math.sqrt(140-s*s);i.fillStyle="#41494b",i.fillRect(-r,s,r*2,2.4)}i.restore()}else if(t===18){i.fillStyle="#b7b9b6",i.fillRect(20,33,75,58),i.strokeStyle="#9b9e9a",i.lineWidth=2,i.strokeRect(20,33,75,58),i.strokeStyle="#c9c9c1",i.lineWidth=1.2;for(let s=0;s<13;s++){const r=24+e()*65,a=38+e()*45;i.beginPath(),i.moveTo(r,a),i.lineTo(r+2,a+1),i.stroke()}}}function eS(i,t,e){i.fillStyle="#9f9e9a",i.fillRect(0,0,We,We);const n=t?5:2,s=t?41:61,r=We-8,a=r/n;for(let o=-1;o<=n;o++)for(let c=-1;c<=Math.ceil(r/s);c++){const l=4+c*s+(o&1)*s/2,h=4+o*a;i.fillStyle=wc(241+e()*13),i.fillRect(l+.8,h+.7,s-1.5,a-1.6),i.fillStyle=wc(215+e()*27),i.fillRect(l+1.8,h+2.1,s-3.2,a-3.7),i.fillStyle=wc(164+e()*17),i.fillRect(l+2,h+a-2.6,s-2.9,1.4)}i.fillStyle="rgba(77,70,62,0.12)";for(let o=0;o<475;o++)i.fillRect(e()*We,e()*We,1+e()*1.2,1)}function nS(i,t,e){i.fillStyle=t?"#f5f7f5":"#f1f3eb",i.fillRect(0,0,We,We);for(let n=0;n<(t?26:84);n++){const s=e()*We,r=e()*We;i.lineWidth=t?1.8:1,i.strokeStyle=t?"rgba(147,171,185,0.27)":"rgba(80,113,77,0.28)",i.beginPath(),t?(i.moveTo(s,r),i.quadraticCurveTo(s+4,r-2,s+7+e()*7,r-1)):(i.moveTo(s-2,r-2),i.lineTo(s,r+1),i.lineTo(s+1.6,r-3)),i.stroke()}}class iS{material;constructor(){const t=document.createElement("canvas");t.width=t.height=We*Vn;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=n.height=We;const s=n.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,t.width,t.height);for(let a=1;a<51;a++){const o=Qb(a*8971);a<=18?tS(s,a,o):a<35?eS(s,a>=27,o):nS(s,a>=43,o),e.drawImage(n,a%Vn*We,Math.floor(a/Vn)*We)}const r=new Eh(t);r.colorSpace=nn,r.anisotropy=2,this.material=new js({map:r,vertexColors:!0,flatShading:!0})}dispose(){this.material.map?.dispose(),this.material.dispose()}}function sS(i,t){const e=ge(i,t,132);return e<.022?17:e>.956?18:1+Math.floor(ge(i,t,120)*16)}const ql=10585708,rS=4737349,aS=15717537;function oS(i,t,e,n){const{x:s,z:r}=t,a=(n==="europe"?27:19)+Math.floor(ge(s,r,11)*8);i.tile(s,.002,r,ae(e,.98+ge(s,r,4)*.07),ha(a))}function Yl(i,t,e,n){const{x:s,z:r,ground:a}=t,o=Math.abs(r)<Nc[n].cross||a==="rail";i.tile(s,-.005,r,ae(e,.97+ge(s,r,4)*.055),ha(sS(s,r)),o);const{avenue:c,cross:l}=Nc[n],h=Math.abs(s)<c,u=Math.abs(r)<l;if(a==="rail"){for(const d of[-.25,.25])i.box(s,.008,r+d,1,.011,.075,rS),i.box(s,.017,r+d,1,.009,.026,11773582);for(const d of[-.31,.29])i.box(s+d,.003,r,.072,.011,.78,6642512)}else if(h&&!u&&s===.5&&Math.floor(r)%2===0){const d=n==="canada"?15778636:15193509;i.box(0,.006,r,.067,.009,.68,d),n==="canada"&&i.box(.13,.006,r,.04,.009,.68,d)}else u&&!h&&r===-.5&&Math.floor(s)%2===0&&i.box(s,.005,0,.61,.009,.057,aS);if(h&&Math.abs(r)===l+.5)for(const d of[-.32,0,.32])i.box(s+d,.008,r,.14,.01,.54,14866107);if(n==="canada"&&h&&!u&&Math.abs(s)===c-.5){const d=.14+ge(s,r,7)*.2;i.box(s+Math.sign(s)*.28,.003,r,d,.012,.98,10663100)}}function cS(i,t,e,n){const{x:s,z:r}=t,a=ge(s,r,13),o=n==="canada",c=(o?43:35)+Math.floor(a*8),l=Math.sin(s*.52+r*.28)*.04+Math.cos(r*.64-s*.18)*.025;if(i.tile(s,-.001,r,ae(e,.98+l+a*.04),ha(c)),t.solid){o&&fS(i,t);return}if(a<.12){const h=r<0&&Math.abs(s)>12?1.2+a:.33+a;bo(i,s+.24,r-.18,h,o,a*30)}else if(a>.67)for(let h=0;h<3;h++){const u=s+ge(s,r,h+7)*.58-.29,d=r+ge(s,r,h+31)*.58-.29;i.part("rock",u,.054,d,.29,.15,.2,o?14739426:ae(e,.61+h*.09),0,h)}}function lS(i,{x:t,z:e}){i.box(t,-.039,e,.996,.071,.996,ae(ql,.83+ge(t,e,77)*.21));for(const n of[-.24,.24])i.box(t+n,.008,e,.105,.011,.93,ae(ql,.74));ge(t,e,78)>.67&&i.part("rock",t-.24,.06,e+.26,.19,.16,.21,7761764)}function hS(i,t){const e=t==="canada";for(const n of[-14.04,-7.9,-3.2,3.9,8.6,14.06])bo(i,n,-11.39,.87+ge(n,-11.39,3)*.53,e,n*2),Vl(i,n+.44,-11.36);for(const n of[-13.7,-5.3,5.75,12.35])bo(i,n,11.2,.54+ge(n,11.2,3)*.28,e,n*3),Vl(i,n+.56,11.47);t==="europe"&&dS(i)}function uS(i){for(const{angle:t,c:e}of[{angle:2.72,c:12807240},{angle:-.35,c:14600350}]){const n=ji(t)+3.5,s=n*Math.cos(t),r=n*Math.sin(t),a=-.41;i.part("bevel",s,a-.11,r,.88,.27,2.21,e,Math.PI,.05),i.part("bevel",s,a+.029,r,.73,.073,1.97,15325366),i.box(s,a+.055,r+.19,.51,.05,.82,8413268),i.box(s,a+.395,r+.17,.044,.7,.047,jt),i.part("ridge",s+.13,a+.167,r+.14,.43,.52,.028,15588290,0,0,-.19);for(let o=0;o<3;o++)i.box(s-.29+o*.29,-.47,r+1.25,.192,.02,.09+o*.06,8497316)}}function dS(i){for(const n of[-.25,.25])i.box(16.8,.04,-2.5+n,3.3,.06,.048,7171162);i.box(16.8,.45,-2.5,2.65,.34,.78,11893563),i.box(16.8,.74,-2.5,2.49,.43,.77,14663035),i.box(16.8,.97,-2.5,2.54,.12,.87,5660244);for(let n=-3;n<=3;n++)i.box(16.8+n*.33,.74,-2.5+.391,.23,.24,.034,4085076),i.box(16.8+n*.33,.57,-2.5+.404,.22,.031,.035,jt);for(const n of[-.82,.82])i.part("tube",16.8+n,.23,-2.5+.22,.27,.61,.27,Lt,Math.PI/2);for(const n of[-.28,.29])i.part("box",16.8+n,1.16,-2.5,.42,.047,.035,Lt,0,0,n>0?-.67:.67);i.box(16.8,1.336,-2.5,.45,.046,.08,Lt)}function fS(i,{x:t,z:e}){for(let n=0;n<3;n++){const s=(n-1)*.31,r=(ge(t,e,40+n)-.5)*.41,a=.28+ge(t,e,n)*.29,o=ae(15003373,.88+n*.055);i.part("rock",t+s,a*.37,e+r,.6,a,.73,o,0,n)}}function pS(i,t){const e=Math.abs(t.x)>Math.abs(t.z),n=Math.sign(e?t.x:t.z),s=t.x+(e?n*.37:0),r=t.z+(e?0:n*.37),a=4.65,o=e?-n*Math.PI/2:n>0?Math.PI:0,c=e?0:1,l=e?1:0;i.part("box",s,.011,r,a,.015,.32,Lt,0,o);for(let h=-6;h<=6;h++){const u=s+c*h*.35,d=r+l*h*.35;i.part("box",u,.022,d,.18,.005,.265,Pt,0,o+.26)}for(const h of[-a*.53,a*.53]){const u=s+c*h,d=r+l*h;i.part("bevel",u,.24,d,.48,.47,.54,Lt),i.box(u,.52,d,.24,.15,.27,12672838),i.box(u,.607,d,.27,.035,.31,Pt)}}function mS(i,{x:t,z:e}){i.part("bevel",t,.13,e,.86,.22,.66,Lt),i.box(t,.5,e,.72,.72,.51,Ai),i.box(t,.82,e,.9,.41,.57,jt),i.box(t,.802,e+.297,.72,.29,.04,Lt),i.box(t,.808,e+.324,.6,.21,.025,7685691),i.box(t-.183,.805,e+.343,.044,.123,.018,jt),i.part("box",t-.111,.808,e+.343,.065,.031,.018,jt,0,0,-.5),i.box(t+.053,.836,e+.343,.169,.021,.018,jt),i.box(t+.02,.779,e+.343,.103,.021,.018,Ai),i.box(t+.28,1.1,e-.1,.031,.22,.031,Lt),i.part("ball",t+.28,1.25,e-.1,.105,.105,.105,Ai),i.box(t,.48,e+.273,.45,.12,.039,jt),i.box(t+.063,.48,e+.3,.21,.024,.018,Ai)}function gS(i,t){const{x:e,z:n,w:s,d:r}=t;for(let a=0;a<14;a++){const o=ge(e,n,100+a)-.5,c=ge(e,n,200+a)-.5,l=Math.max(.22,.72-Math.hypot(o,c)),h=a%3?9799798:8933705;i.part("rock",e+o*s,l/2,n+c*r,.62,l,.55,h,.35,a*.57)}for(const a of[-.41,.41])i.box(e+a*s,.33,n+r/2,.08,.68,.1,Lt);i.box(e,.53,n+r/2,s*.85,.23,.096,Ve);for(let a=-3;a<4;a++)i.part("box",e+a*.35,.53,n+r/2+.056,.15,.23,.024,Pt,0,0,-.32)}function xS(i,{x:t,z:e,w:n,d:s}){i.box(t,.041,e,n*.97,.096,s*.97,ql),i.box(t,.17,e,n*.55,.27,s*.53,9213073);for(const r of[-1,1]){const a=t+r*n*.34;i.box(a,.82,e-s*.32,.12,1.64,.12,Ve),i.box(a,.82,e+s*.32,.12,1.64,.12,Ve),i.box(a,1.47,e,.12,.12,s*.69,Pt),i.box(a,.55,e,.12,.12,s*.69,Pt),i.box(a,.18,e+s*.32,.29,.36,.28,Lt)}i.box(t,1.47,e-s*.32,n*.72,.12,.12,Pt),i.box(t,.55,e+s*.32,n*.73,.19,.12,Ve);for(let r=-3;r<=3;r++)i.part("box",t+r*n*.094,.55,e+s*.32+.065,.1,.17,.022,Pt,0,0,-.3)}function vS(i,t){const e=document.createElement("canvas");e.width=512,e.height=92;const n=e.getContext("2d");n.fillStyle="#263d40",n.fillRect(0,0,512,92),n.fillStyle="#f6eacf",n.fillRect(4,4,504,84),n.fillStyle="#e6ab44",n.fillRect(4,4,79,84),n.fillStyle="#263d40",n.font="bold 43px monospace",n.textBaseline="middle",n.textAlign="center",n.fillText(String(t+1).padStart(2,"0"),44,49),n.textAlign="left",n.font="bold 39px sans-serif",n.fillText(i,100,48,390);const s=new Eh(e);s.colorSpace=nn;const r=new fx(new Jf({map:s,depthTest:!1,depthWrite:!1}));return r.renderOrder=8,r.scale.set(3.55,.638,1),r}const nf=new yn(1,1),_S=new Ne({color:Lt,depthWrite:!1,depthTest:!1});class MS{group=new Re;original;closed;site;towers;marker;back;fill;constructor(t,e,n,s){this.original=we(a=>{e===2?ib(a,t,n):wp(a,t,n,!0)}),this.closed=we(a=>gS(a,t)),this.site=we(a=>xS(a,t)),this.towers=we(a=>Bl(a,t,e,n==="canada")),this.marker=vS(t.name,e);const r=e===2?1.65:3.16;zs(this.marker,t,r),this.back=new de(nf,_S),this.fill=new de(nf,new Ne({color:Pt,depthTest:!1,depthWrite:!1}));for(const a of[this.back,this.fill])a.quaternion.copy(s),zs(a,t,r-.39),a.position.z+=.06;this.back.scale.set(3.55,.17,1),this.fill.scale.set(3.44,.093,1),this.back.renderOrder=8,this.fill.renderOrder=9,this.group.add(this.original,this.closed,this.site,this.towers,this.marker,this.back,this.fill)}update(t,e,n,s,r){const a=Wn(.31,.72,e),o=t.hp>0,c=a>0;this.original.visible=o&&!t.construction&&!c,this.closed.visible=!o&&!t.construction&&!c,this.site.visible=!!t.construction&&!c,this.towers.visible=c,this.towers.scale.y=n?1:.16+a*.84,this.marker.visible=!c&&!s,this.back.visible=this.fill.visible=!c&&!s&&r;const l=Math.max(0,t.hp/t.capacity);this.fill.scale.x=3.44*l,this.fill.position.x=t.x-1.72*(1-l),this.fill.material.color.setHex(l>.55?Pt:l>.25?14909763:Ve),this.marker.material.color.setHex(t.construction?15907953:o?16777215:13667191)}dispose(){this.original.geometry.dispose(),this.closed.geometry.dispose(),this.site.geometry.dispose(),this.towers.geometry.dispose(),this.marker.material.map?.dispose(),this.marker.material.dispose(),this.fill.material.dispose()}}const yS={road:(i,t,e)=>Yl(i,t,Ci[e].road,e),rail:(i,t,e)=>Yl(i,t,Ci[e].road,e),paving:(i,t,e)=>oS(i,t,Ci[e].stone,e),garden:(i,t,e)=>cS(i,t,Ci[e].green,e),construction:lS};function bS(i){return we(t=>{Jb(t,i.district),$b(t,i.district),i.district==="croatia"&&uS(t),hS(t,i.district);const e=Mn(i.district)-2.5;for(const n of i.gates)Math.abs(n.x)===e||n.z===e||pS(t,n);mS(t,i.helper)})}const Mr=Ft*4;class SS{constructor(t){this.map=t,this.ground=t.tiles.map(n=>n.ground);const e=Math.ceil(t.tiles.length/Mr);this.chunks=Array.from({length:e},(n,s)=>this.paintChunk(s)),this.group.add(...this.chunks)}map;group=new Re;ground;chunks;atlas=new iS;update(){const{tiles:t}=this.map;let e=0;for(let n=0;n<t.length;n++){const{ground:s}=t[n];s!==this.ground[n]&&(this.ground[n]=s,e|=1<<Math.floor(n/Mr),n+Ft<t.length&&(e|=1<<Math.floor((n+Ft)/Mr)))}for(let n=0;e&&n<this.chunks.length;n++){const s=1<<n;if(!(e&s))continue;e^=s;const r=this.chunks[n];r.geometry.dispose(),this.group.remove(r),this.chunks[n]=this.paintChunk(n),this.group.add(this.chunks[n])}}paintChunk(t){const{district:e,tiles:n}=this.map,s=t*Mr,r=Math.min(n.length,s+Mr),a=new _p(this.atlas.material,[(ja[0]+ja[2])/2,(ja[1]+ja[3])/2]);for(let o=s;o<r;o++){const c=n[o];if(nh(c)){const l=Xn(c,e);if(l<0)continue;if(c.ground==="rail"||c.ground==="road"&&l>4.1){Yl(a,c,Ci[e].road,e);continue}const h=e==="canada",u=ge(c.x,c.z,67),d=c.ground==="garden"?h?11716285:9873020:c.ground==="road"?h?10202023:12364424:h?12963780:14929056;a.tile(c.x,-.003,c.z,ae(d,.97+u*.055),ha((c.ground==="garden"?h?43:35:19)+Math.floor(u*8))),c.ground==="garden"&&u>.976?bo(a,c.x,c.z,.41+ge(c.x,c.z,7)*.33,h,u*20):c.ground==="garden"&&u<.065&&a.part("rock",c.x,.07,c.z,.3,.2,.39,ae(d,.8),0,u*32);continue}yS[c.ground](a,c,e),!(c.solid||c.ground!=="construction"||n[o-Ft]?.ground==="construction")&&(o%2===0&&Vl(a,c.x,c.z-.41,!0),a.box(c.x+.25,.07,c.z-.41,.45,.13,.1,13603930))}return a.mesh()}dispose(){for(const t of this.chunks)t.geometry.dispose();this.atlas.dispose()}}class wS{edges;claimed;constructor(t){this.edges=new hi(t*2+Ft+Math.ceil(t/Ft),.86,4),this.edges.mesh.name="claimed-ground-boundaries",this.claimed=new Uint8Array(t)}get mesh(){return this.edges.mesh}update(t){let e=!1;for(let r=0;r<t.length;r++){const a=t[r],o=Number(a.claimed&&!a.solid);e||=this.claimed[r]!==o,this.claimed[r]=o}if(!e)return;const n=11900916;let s=0;for(let r=0;r<t.length;r++){if(!this.claimed[r])continue;const{x:a,z:o}=t[r],c=r%Ft;(!c||!this.claimed[r-1])&&this.edges.at(s++,a-.46,.036,o,.072,1,n),(c===Ft-1||!this.claimed[r+1])&&this.edges.at(s++,a+.46,.036,o,.072,1,n),this.claimed[r-Ft]||this.edges.at(s++,a,.036,o-.46,1,.072,n),this.claimed[r+Ft]||this.edges.at(s++,a,.036,o+.46,1,.072,n)}this.edges.show(s)}dispose(){this.edges.dispose()}}let Ec;function ES(i){if(!Ec){const n=document.createElement("canvas");n.width=n.height=96;const s=n.getContext("2d");s.fillStyle=s.shadowColor="#fff",s.shadowBlur=20,s.fillRect(22,22,52,52),Ec=new Eh(n)}const t=[...i.buildings,...i.objectives],e=new hi(t.length,.32);e.mesh.material.map=Ec;for(let n=0;n<t.length;n++){const{x:s,z:r,w:a,d:o}=t[n];e.at(n,s+.62,.006,r-.47,a*1.96+.61,o*1.88+.52,Lt)}return e.show(t.length),e}const TS=new la(1),AS=new Ne({color:Se});class CS{constructor(t,e){this.map=t,this.coast=new Kb(t.district),this.scenery=bS(t),this.terrain=new SS(t);const n=t.district==="canada";this.blocks=we(r=>{t.buildings.forEach((a,o)=>{n&&a.style!==1&&a.d>1?Bl(r,a,o,n):wp(r,a,t.district)})}),this.newBlocks=we(r=>t.buildings.forEach((a,o)=>Bl(r,a,o,n))),this.properties=t.objectives.map((r,a)=>new MS(r,a,t.district,e)),this.taps=t.taps.map(r=>[we(a=>Hl(a,r)),we(a=>Hl(a,r,n?"frozen":"closed"))]),this.claims=new wS(t.tiles.length),this.shades=ES(t),t.district==="croatia"&&(this.spray=new rn(TS,AS,6),this.spray.frustumCulled=!1,this.spray.instanceMatrix.setUsage(Ie),this.group.add(this.spray)),this.supplies=new hi(t.taps.length*3+2,1,1),this.group.add(this.scenery,this.coast.group,this.terrain.group,this.blocks,this.newBlocks,this.claims.mesh,this.supplies.mesh,this.shades.mesh);for(const r of this.properties)this.group.add(r.group);for(const r of this.taps)this.group.add(...r);const s=t.taps.length*3;this.supplies.at(s,t.helper.x,.013,t.helper.z,.92,.91,Lt),this.supplies.at(s+1,t.helper.x,.015,t.helper.z,.76,.75,Pt),this.updateTaps()}map;group=new Re;scenery;coast;nextTerrainCheck=0;nextClaimCheck=0;terrain;blocks;newBlocks;properties;spray;pump=new ne;shades;taps;supplies;claims;update(t,e,n,s=!1){const{stamp:r}=t,a=Wn(.42,.83,r);this.blocks.visible=a===0,this.newBlocks.visible=a>0,this.newBlocks.scale.y=n?1:.4+a*.6,this.coast.update(e,n),e>=this.nextTerrainCheck&&(this.terrain.update(),this.nextTerrainCheck=e+.2),e>=this.nextClaimCheck&&(this.claims.update(this.map.tiles),this.nextClaimCheck=e+1/15);for(let o=0;o<this.properties.length;o++)this.properties[o].update(this.map.objectives[o],r,n,s,!t.call||t.call.target===o);this.updateTaps(),this.updateFountain(e,r,n)}updateTaps(){let t=!1;for(let e=0;e<this.taps.length;e++){const[n,s]=this.taps[e],{x:r,z:a,active:o}=this.map.taps[e];if(n.visible===o&&s.visible!==o)continue;n.visible=o,s.visible=!o,t=!0;const c=e*3;this.supplies.at(c,r,.013,a,.96,.96,o?vn:Lt),this.supplies.at(c+1,r,.016,a,.79,.79,o?7515836:12101024),this.supplies.at(c+2,r,.018,a,.66,.66,o?11649978:12240840)}t&&this.supplies.show(this.taps.length*3+2)}updateFountain(t,e,n){if(!this.spray)return;const s=this.map.objectives[2];if(this.spray.visible=!n&&!s.construction&&s.hp>0&&e<=.31,!!this.spray.visible){for(let r=0;r<this.spray.count;r++){const a=(t*1.3+r/this.spray.count)%1,o=r*2.4,c=a*a*.88;this.pump.position.set(s.x+Math.cos(o)*c,.78+Math.sin(a*Math.PI)*.43-.45*a,s.z+Math.sin(o)*c),this.pump.scale.set(.039,.077-.045*a,.039),this.pump.updateMatrix(),this.spray.setMatrixAt(r,this.pump.matrix)}this.spray.instanceMatrix.needsUpdate=!0}}dispose(){this.coast.dispose(),this.scenery.geometry.dispose(),this.terrain.dispose(),this.blocks.geometry.dispose(),this.newBlocks.geometry.dispose();for(const t of this.properties)t.dispose();for(const t of this.taps)for(const e of t)e.geometry.dispose();this.claims.dispose(),this.supplies.dispose(),this.shades.dispose(),this.spray?.dispose()}}class RS{positions=new un(new Float32Array((no.length-1)*9),3).setUsage(Ie);fade={value:0};mesh=new de(new Ee().setAttribute("position",this.positions),new Ke({transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0,uniforms:{fade:this.fade},vertexShader:`
        varying vec2 offset;
        void main() {
          offset = position.xz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 offset;
        uniform float fade;
        void main() {
          float d = length(offset);
          float core = 1. - smoothstep(${Bs.toFixed(1)} - .33, ${Bs.toFixed(1)}, d);
          float crest = 1. - smoothstep(.02, .16, abs(d - ${Bs.toFixed(1)} + .1));
          float edge = smoothstep(${ui.toFixed(1)} - .25, ${ui.toFixed(1)}, d);
          vec3 blue = mix(vec3(.015,.39,.66), vec3(.55,.96,1.), crest + edge);
          gl_FragColor = vec4(blue, fade * (.16 + .28*core + .46*crest + .54*edge));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));constructor(){this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}show(t,e,n){this.mesh.position.set(t.x,.1,t.z),this.fade.value=n?.58:1,this.mesh.visible=!0;for(let s=1;s<e.length;s++){const r=e[s-1],a=e[s],o=r.x-t.x,c=r.z-t.z,l=a.x-t.x,h=a.z-t.z,u=Math.hypot(o,c),d=Math.hypot(l,h),f=Math.abs(u-d)>.5&&(u<no[s-1].reach-.001||d<no[s].reach-.001),g=f&&u>d?d/u:1,x=f&&d>u?u/d:1,m=(s-1)*3;this.positions.setXYZ(m+1,o*g,0,c*g),this.positions.setXYZ(m+2,l*x,0,h*x)}this.positions.needsUpdate=!0}draw(t){this.mesh.visible&&(this.fade.value=Math.max(0,this.fade.value-t/.3),this.mesh.visible=this.fade.value>0)}}const Zl=8,Vr=5,PS=6,sf=new yn(1,1,30,7),LS={narrow:[.8,1,.24,.26],triple:[.88,.91,.35,.43],wide:[.76,.42,.16,.63],rotary:[1.01,.9,1.1,.53],hammer:[2.28,1,.36,1],burst:[2.35,1,.6,.88],thruster:[1.06,1,0,0]},kS=new Ke({transparent:!0,depthWrite:!1,side:$e,forceSinglePass:!0,vertexShader:`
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
    }`}),yr=i=>new ss(new Float32Array(Zl*i),i).setUsage(Ie);class IS{geo=new fp;mouths=yr(4);tips=yr(4);streams=yr(4);styles=yr(4);sweeps=yr(2);mesh=new de(this.geo,kS);lanes=Array.from({length:Zl},(t,e)=>({x:0,z:0,y:0,ex:0,ez:0,ey:0,lastX:0,lastZ:0,lagX:0,lagZ:0,front:0,tail:0,travel:0,flow:e*.67,width:1,alpha:1,mode:"narrow",seen:!1,alive:!1}));burstTime=0;constructor(){this.geo.setIndex(sf.index);for(const t of["position","uv"])this.geo.setAttribute(t,sf.getAttribute(t));this.geo.setAttribute("mouth",this.mouths),this.geo.setAttribute("tip",this.tips),this.geo.setAttribute("stream",this.streams),this.geo.setAttribute("style",this.styles),this.geo.setAttribute("sweep",this.sweeps),this.mesh.name="Traveling water",this.mesh.renderOrder=6,this.mesh.frustumCulled=!1,this.clear()}feed(t,e,n,s,r,a,o,c){const l=this.lanes[t],h=n.x-e.x,u=n.z-e.z,d=Math.hypot(h,u);if(d<.1){l.alive=!1;return}(!l.alive||l.mode!==s||l.tail>0)&&(l.front=l.tail=0,l.lastX=h,l.lastZ=u);const f=c||s==="thruster"?1:-Math.expm1(-o*12.5);l.lastX+=(h-l.lastX)*f,l.lastZ+=(u-l.lastZ)*f;const g=l.lastX-h,x=l.lastZ-u,m=Math.min(1,Math.min(d*.24,1.65)/(Math.hypot(g,x)||1));l.lagX=g*m,l.lagZ=x*m,l.x=e.x,l.y=e.y,l.z=e.z,l.ex=n.x,l.ey=s==="thruster"?e.y-.145:.095,l.ez=n.z,l.mode=s,l.width=r,l.alpha=a,l.travel=Math.max(.052,Math.min(.18,d/(s==="hammer"?75:53))),l.seen=l.alive=!0,t===Vr&&(this.burstTime=.18)}draw(t,e){let n=0;for(let s=0;s<Zl;s++){const r=this.lanes[s];if(!r.alive)continue;const a=r.seen||s===Vr&&this.burstTime>0;if(r.seen=!1,r.front=s!==Vr||e?1:Math.min(1,r.front+t/r.travel),a||(r.tail=e||r.mode==="thruster"?1:Math.min(1,r.tail+t/r.travel)),r.tail>=r.front){r.alive=!1;continue}e||(r.flow=(r.flow+t)%1024),this.mouths.setXYZW(n,r.x,r.y,r.z,r.width),this.tips.setXYZW(n,r.ex,r.ey,r.ez,r.alpha*(1-.58*r.tail)),this.streams.setXYZW(n,r.tail,r.front,r.flow,+(r.mode==="thruster")),this.styles.setXYZW(n,...LS[r.mode]),this.sweeps.setXY(n++,r.lagX,r.lagZ)}this.burstTime=Math.max(0,this.burstTime-t),this.geo.instanceCount=n,this.mesh.visible=n>0,n&&(this.mouths.needsUpdate=this.tips.needsUpdate=this.streams.needsUpdate=this.styles.needsUpdate=this.sweeps.needsUpdate=!0)}clear(){for(const t of this.lanes)t.alive=t.seen=!1;this.burstTime=this.geo.instanceCount=0,this.mesh.visible=!1}}function DS(i,t={x:0,z:0}){const e=-.56+.63*Math.sin(i*.113)+.24*Math.sin(i*.29),n=1.65+.71*Math.sin(i*.47)+.33*Math.sin(i*1.13);return t.x=Math.cos(e)*n,t.z=Math.sin(e)*n,t}const Tc=52;function US(i,t,e){if(e)return 0;const n=Math.min(1,Math.max(0,(t-24)/72));return Math.round((6+46*Math.max(0,Math.min(1,i))**1.65)*(1-.55*n))}const Ac=new yn(1,1),zS=new Ke({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`});class NS{geo=new fp;centers=new ss(new Float32Array(Tc*4),4).setUsage(Ie);curls=new ss(new Float32Array(Tc*4),4).setUsage(Ie);mesh=new de(this.geo,zS);puffs=Array.from({length:Tc},()=>({x:0,y:0,z:0,vx:0,vz:0,rise:0,age:0,life:0,size:0,density:0,seed:0}));limit=0;clock=0;serial=0;wind={x:0,z:0};constructor(){this.geo.setIndex(Ac.index),this.geo.setAttribute("position",Ac.getAttribute("position")),this.geo.setAttribute("uv",Ac.getAttribute("uv")),this.geo.setAttribute("centerSize",this.centers),this.geo.setAttribute("curl",this.curls),this.geo.instanceCount=0,this.mesh.name="Downwind spray",this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}configure(t,e,n,s){const r=US(e,n,s);for(let a=r;a<this.limit;a++)this.puffs[a].life=0;return this.limit=r,this.clock+=t,DS(this.clock,this.wind),r}add(t,e,n,s,r,a){if(!this.limit)return;const o=this.puffs[this.serial++%this.limit],c=Math.random();o.x=t,o.y=e,o.z=n,o.vx=s,o.vz=r,o.rise=a?.47+c*.41:.15+c*.25,o.age=0,o.life=a?1.1+c*.68:.67+c*.4,o.size=a?1.09+c*.58:.56+c*.38,o.density=a?.39:.29,o.seed=Math.random()*6.2831853}draw(t){let e=0;const n=-Math.expm1(-3.1*t);for(let s=0;s<this.limit;s++){const r=this.puffs[s];if(!r.life||(r.age+=t)>=r.life)continue;const a=r.age/r.life;r.vx+=(this.wind.x-r.vx)*n,r.vz+=(this.wind.z-r.vz)*n,r.x+=r.vx*t,r.z+=r.vz*t,r.y+=r.rise*(1-.45*a)*t;const o=r.size*(.42+1.5*a),c=r.density*Math.min(1,a*13)*(1-a)**1.28;this.centers.setXYZW(e,r.x,r.y,r.z,o),this.curls.setXYZW(e++,c,r.seed,.28*Math.sin(r.seed)+a*.16,a)}this.geo.instanceCount=e,this.mesh.visible=e>0,e&&(this.centers.needsUpdate=this.curls.needsUpdate=!0)}clear(){for(const t of this.puffs)t.life=0;this.geo.instanceCount=this.clock=this.serial=this.limit=0,this.mesh.visible=!1}}const oi=6,Gi=Ft*oi,Ka=ke*oi,FS=1/12,OS=new yn(1,1).rotateX(-Math.PI/2);class BS{coverage=new Uint8Array(Gi*Ka);active=[];atlas=new Sh(this.coverage,Gi,Ka,ca);material=new Ke({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},extent:{value:new lt(Ft,ke)},time:{value:0}},vertexShader:`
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
      }`});mesh=new de(OS,this.material);clock=0;sinceUpload=0;dryRemainder=0;constructor(){this.atlas.magFilter=this.atlas.minFilter=Rn,this.atlas.generateMipmaps=!1,this.atlas.unpackAlignment=1,this.atlas.needsUpdate=!0,this.mesh.renderOrder=3.5,this.mesh.visible=!1}wet(t,e,n,s){const r=(t+Ft/2)*oi-.5,a=(e+ke/2)*oi-.5,o=Math.max(1.2,n*oi);for(let c=Math.max(0,Math.ceil(a-o));c<=Math.min(Ka-1,Math.floor(a+o));c++)for(let l=Math.max(0,Math.ceil(r-o));l<=Math.min(Gi-1,Math.floor(r+o));l++){const h=((l-r)**2+(c-a)**2)/(o*o);if(h>=1)continue;const u=c*Gi+l,d=Math.round(s*(1-h)*(1-h)*255);d&&(this.coverage[u]||this.active.push(u),this.coverage[u]=Math.min(255,this.coverage[u]+d))}}draw(t,e){if(!this.active.length||(e||(this.clock+=t),this.material.uniforms.time.value=this.clock,this.sinceUpload+=t,this.mesh.visible&&this.sinceUpload<FS))return;const n=this.sinceUpload*13+this.dryRemainder,s=Math.floor(n);this.dryRemainder=n-s,this.sinceUpload=0;let r=Gi,a=-1,o=Ka,c=-1,l=0;for(const h of this.active){if(this.coverage[h]=Math.max(0,this.coverage[h]-s),!this.coverage[h])continue;this.active[l++]=h;const u=h%Gi,d=Math.floor(h/Gi);r=Math.min(r,u),a=Math.max(a,u),o=Math.min(o,d),c=Math.max(c,d)}this.active.length=l,this.mesh.visible=l>0,l&&(this.mesh.position.set((r+a+1)/(2*oi)-Ft/2,.034,(o+c+1)/(2*oi)-ke/2),this.mesh.scale.set((a-r+3)/oi,1,(c-o+3)/oi),this.atlas.needsUpdate=!0)}clear(){this.coverage.fill(0),this.active.length=0,this.sinceUpload=this.dryRemainder=this.clock=0,this.mesh.visible=!1}}const $l=144,Dp=12,jl=29,Kl=32,Up=36,Jl=8,rf=$l+Dp+jl+Kl+Jl+Up,br=Math.PI*2,af=new I(1,0,0),HS=new yn(1,1),VS=new Ke({transparent:!0,depthWrite:!1,vertexShader:`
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
        float bend = (tooth * 1.05 + .23 * sin(u * 3.9) + .09 * sin(u * 13.7)) * (1.-p.x*p.x);
        float d = abs(p.y - bend);
        float branch = abs(p.y - bend + .63*(p.x+.45));
        float back = (1.-smoothstep(.032,.16,abs(p.y-bend-.65*(p.x-.2)))) * (1.-smoothstep(.05,.42,abs(p.x+.14)));
        float wire = 1.-smoothstep(.045,.17,d);
        float fringe = 1.-smoothstep(.09,.62,d);
        float fork = (1.-smoothstep(.03,.13,branch)) * smoothstep(-.46,-.2,p.x)
                   * (1.-smoothstep(.36,.86,p.x));
        alpha = (1.-smoothstep(.89,1.,abs(p.x))) * max(max(wire,fringe*.6),max(fork*.84,back*.67));
        tint = mix(vec3(.04,.44,1.),vec3(.69,1.,1.),wire);
      } else if(vFx.x < 4.5) {
        float edge = r + .042*sin(atan(p.y,p.x)*10. + vFx.w*6.28);
        float shell = 1.-smoothstep(.045,.18,abs(edge-.71));
        float boil = (1.-smoothstep(.1,.69,edge)) * (1.-vFx.z);
        alpha = max(shell,boil*.8);
        tint = mix(vec3(.93,.07,.012),vec3(1.,.55,.18),shell);
      } else {
        // Orange-hot metal carries pale, short-lived points of sizzling spray.
        // Fade the small points, not the whole sprite, to avoid a strobe.
        float angle = vFx.w * 6.28 + vFx.z * 3.5;
        vec2 q = mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p;
        float core = 1.-smoothstep(.042,.23,length(p*vec2(1.,1.4)));
        float haze = (1.-smoothstep(.075,.52,r)) * .39;
        float sparks = 0.;
        for(int i=0;i<3;i++) {
          float j = float(i);
          float t = fract(vFx.z*(4.1+j*.83)+j*.34+vFx.w);
          vec2 pos = vec2((j-1.)*(.25+.49*t),.15+.62*t);
          sparks = max(sparks,(1.-smoothstep(.035,.15,length(q-pos))) * (1.-t));
        }
        alpha = max(max(core,haze),sparks);
        tint = mix(vec3(1.,.20,.018),vec3(1.,.94,.60),max(core,sparks));
      }
      gl_FragColor = vec4(tint, alpha * vFx.y);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function Sr(i){return{type:i,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:1,life:0,size:0,seed:0}}class GS{brush=new ne;axis=new I;geometry=HS.clone();params=new ss(new Float32Array(rf*4),4).setUsage(Ie);mesh=new rn(this.geometry,VS,rf);sparks=Array.from({length:$l},()=>Sr(0));cores=Array.from({length:Dp},()=>Sr(1));smoke=Array.from({length:jl},()=>Sr(2));arcs=Array.from({length:Kl},()=>Sr(3));rings=Array.from({length:Jl},()=>Sr(4));arc=0;ring=0;spark=0;core=0;puff=0;rng=45021;active=!1;wasReduced=!1;constructor(){this.geometry.setAttribute("wreckFx",this.params),this.mesh.name="robot-impact-effects",this.mesh.count=0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Ie),this.mesh.renderOrder=5}roll(){return this.rng=Math.imul(this.rng,1664525)+1013904223>>>0,this.rng/4294967296}fill(t,e,n,s,r,a,o=0,c=0,l=0){t.x=e,t.y=n,t.z=s,t.age=0,t.life=r,t.size=a,t.vx=o,t.vy=c,t.vz=l,t.seed=this.roll()}discharge(t,e,n,s,r){const{at:a}=t;let o,c=2.9**2;for(const u of this.cores){if(u.age>=u.life)continue;const d=(a.x-u.x)**2+(a.z-u.z)**2;d<c&&d>.4**2&&(c=d,o=u)}const l=2+ +(s>=.55)+Number(r)+Number(r&&s>=.8),h=t.from?n:this.roll()*br;for(let u=0;u<l;u++){const d=u===0&&o,f=h+(t.from?(this.roll()-.5)*2.2:u*br/l),g=1.03+this.roll()*(r?1.28:.85),x=d?d.x-a.x:Math.cos(f)*g,m=d?d.y-e:this.roll()*.89-.26,p=d?d.z-a.z:Math.sin(f)*g;this.fill(this.arcs[this.arc++%Math.round(4+(Kl-4)*s)],a.x+x/2,e+m/2,a.z+p/2,(r?.33:.26)+this.roll()*.09,.72+g*.17,x,m,p)}r&&this.fill(this.rings[this.ring++%Math.round(2+(Jl-2)*s)],a.x,e,a.z,.29,1.85+s*.52)}burst(t,e,n){const{at:s,kind:r,from:a,strength:o}=t,c=r==="stamp",l=r==="ram"||r==="shutdown"&&!!a,h=t.streak??0,u=h>=20?3:h>=10?2:h>=3?1:0,d=c?1.32:l?.88+(o??1)*.32:1,f=c?.19:l?.46:.55,g=a?Math.atan2(s.z-a.z,s.x-a.x):0;if(!n){u>=2&&this.discharge(t,f,g,e,u===3),this.fill(this.cores[this.core++%Math.round(6+6*e)],s.x,f,s.z,.14,(.95+u*.22)*d);const m=Math.round((l||c?8:5)+(l||c?10:9)*e+u*(1+4*e)),p=this.roll()*br;for(let M=0;M<m;M++){const v=l&&a?g+(this.roll()-.5)*1.95:p+br*(M+this.roll()*.63)/m,_=d*(2.5+u*.52+this.roll()*5.6),w=Math.cos(v)*_,T=Math.sin(v)*_;this.fill(this.sparks[this.spark++%Math.round(52+($l-52)*e)],s.x+.028*w,f+this.roll()*.17,s.z+.028*T,.17+this.roll()*.31,.076+this.roll()*.078,w,1.3+this.roll()*4.1,T)}}const x=n?1:Math.round(1.5+e*(c?3.2:1.6));for(let m=0;m<x;m++){const p=m*br/x+this.roll()*.92,M=Math.cos(p)*d,v=Math.sin(p)*d;this.fill(this.smoke[this.puff++%Math.round(12+(jl-12)*e)],s.x+M*.24,f*.76,s.z+v*.24,n?.31:.41+this.roll()*.23,.66*d,n?0:M*.92,n?0:.65+this.roll()*.34,n?0:v*.92)}this.active=!0}draw(t,e,n,s,r=[]){if(n&&!this.wasReduced&&this.clear(),this.wasReduced=n,t.length){let o=0,c=0;for(const h of t){if(o>=3)break;h.lethalRam||h.kind!=="ram"&&!(h.kind==="stamp"&&h.strength!==void 0)||(this.burst(h,s,n),o++)}const l=Math.round(3+s*4);for(let h=t.length-1;h>=0&&c<l;h--){const u=t[h];u.kind==="shutdown"&&(this.burst(u,s,n),c++)}}if(!this.active&&(n||!r.length))return;this.mesh.count=0;const a=Math.min(e,.07);this.advance(this.smoke,e,a,n),n||(this.advance(this.rings,e,a,!1),this.advance(this.cores,e,a,!1),this.advance(this.arcs,e,a,!1),this.advance(this.sparks,e,a,!1),this.drawHotScrap(r,s)),this.active=this.mesh.visible=this.mesh.count>0,this.active&&(this.mesh.instanceMatrix.needsUpdate=this.params.needsUpdate=!0)}drawHotScrap(t,e){const n=Math.round(9+(Up-9)*e);let s=0;for(let r=t.length-1;r>=0&&s<n;r--){const a=t[r];if(!a.heat)continue;const o=a.heat===2?1.25:.8;if(a.age>=o)continue;const c=a.age/o,l=(.44+a.size*1.2)*(1-.35*c);this.brush.rotation.set(0,0,0),this.brush.position.set(a.x,a.y+a.size*.22,a.z),this.brush.scale.set(l,l,1),this.brush.updateMatrix();const h=this.mesh.count++;this.mesh.setMatrixAt(h,this.brush.matrix);const u=a.originX*.31+a.originZ*.73+a.size;this.params.setXYZW(h,5,(a.heat===2?.92:.76)*(1-c)**.65,c,u),s++}}advance(t,e,n,s){for(const r of t){if(r.age>=r.life||(r.age+=e)>=r.life)continue;const a=r.age/r.life;r.type===0&&(r.vy-=n*12.2),r.type!==3&&(r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n),r.type===0&&r.y<.055&&(r.y=.055,r.vy=Math.abs(r.vy)*.38,r.vx*=.8,r.vz*=.8);let o=r.size,c=r.size,l=1;if(this.brush.rotation.set(0,0,0),r.type===0){this.axis.set(r.vx,r.vy,r.vz);const u=this.axis.length();this.brush.quaternion.setFromUnitVectors(af,this.axis.normalize()),o*=1.8+u*.32,c*=1-.63*a,l=.95*(1-a*a)}else r.type===1?(o*=.89+.42*a,c=o,l=.76*(1-a)**1.28):r.type===3?(this.axis.set(r.vx,r.vy,r.vz),o=this.axis.length(),this.brush.quaternion.setFromUnitVectors(af,this.axis.normalize()),l=.95*(1-a*a)):r.type===4?(o*=.3+.95*Math.sqrt(a),c=o*.84,l=.85*(1-a)**1.3):(o*=s?1.1:.86+1.35*a,c=o*.8,l=(s?.22:.54)*(1-a)**1.25);this.brush.position.set(r.x,r.y,r.z),this.brush.scale.set(o,c,1),this.brush.updateMatrix();const h=this.mesh.count++;this.mesh.setMatrixAt(h,this.brush.matrix),this.params.setXYZW(h,r.type,l,a,r.seed)}}clear(){for(const t of this.sparks)t.life=0;for(const t of this.cores)t.life=0;for(const t of this.smoke)t.life=0;for(const t of this.arcs)t.life=0;for(const t of this.rings)t.life=0;this.spark=this.core=this.puff=this.arc=this.ring=0,this.active=this.mesh.visible=!1,this.mesh.count=0}}const WS=Math.PI*2,Ti=13170431,si=[Se,7855603,Ti],XS=[Pt,15981972,Ti],Ja=[Ve,14190436,jt],Gr=[10312324,13339823,6370385],zp=Fs.drone,of=zp.windup*.66,Np=new la(.5,0),qS=new I(0,1,0),YS=er(.88,1,40),Cc=360,Ql=19,cf=Ql+He;class ZS{mesh=new rn(Np,new Ne,Cc);brush=new ne;velocity=new I;color=new Ct;pool=Array.from({length:Cc},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,life:0,full:1,color:Ti}));cursor=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Ie)}add(t,e,n,s,r,a,o,c,l){const h=this.pool[this.cursor++%Cc];h.x=t,h.y=e,h.z=n,h.vx=s,h.vy=r,h.vz=a,h.size=o,h.life=h.full=c,h.color=l}show(t){let e=0;for(const n of this.pool){if(n.life<=0)continue;if(n.life-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=9.5*t,n.life<=0||n.y<.015){n.life=0;continue}const s=this.velocity.set(n.vx,n.vy,n.vz).length(),r=n.size*(.45+.55*n.life/n.full);s>.01&&this.brush.quaternion.setFromUnitVectors(qS,this.velocity.multiplyScalar(1/s)),this.brush.position.set(n.x,n.y,n.z),this.brush.scale.set(r,r*(1.13+Math.min(s,13)*.17),r),this.brush.updateMatrix(),this.mesh.setMatrixAt(e,this.brush.matrix),this.mesh.setColorAt(e++,this.color.setHex(n.color))}this.mesh.count=e,e&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}clear(){for(const t of this.pool)t.life=0;this.mesh.count=0,this.cursor=0}}class $S{mesh=new rn(Np,new Ne,144);brush=new ne;tint=new Ct;origins=new Map;frame=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(Ie)}show(t,e){if(this.mesh.count=0,t.phase!=="combat"){this.origins.clear();return}const n=++this.frame;for(const s of t.enemies){if(s.kind!=="drone"||!s.impact||s.windup<=0||s.windup>of)continue;let r=this.origins.get(s);r||(r={x:s.x,z:s.z,frame:n},this.origins.set(s,r)),r.frame=n;const a=1-s.windup/of;this.put(r,s.impact,a,.32,Gr[0]),!e&&(a>.09&&this.put(r,s.impact,a-.09,.17,Gr[1]),a>.18&&this.put(r,s.impact,a-.18,.105,Gr[2]))}for(const[s,r]of this.origins)r.frame!==n&&this.origins.delete(s);this.mesh.count&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}put(t,e,n,s,r){if(this.brush.position.set(Pn.lerp(t.x,e.x,n),1.1+1.38*n-2.37*n**2,Pn.lerp(t.z,e.z,n)),this.brush.rotation.set(n*2.1,n*3.4,.3),this.brush.scale.set(s,s*.89,s*1.15),this.brush.updateMatrix(),this.mesh.count>=this.mesh.instanceMatrix.count)return;const a=this.mesh.count++;this.mesh.setMatrixAt(a,this.brush.matrix),this.mesh.setColorAt(a,this.tint.setHex(r))}clear(){this.mesh.count=0,this.origins.clear()}}class jS{alpha=new ss(new Float32Array(cf),1).setUsage(Ie);brush=new ne;tint=new Ct;mesh=new rn(YS.clone(),new Ke({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),cf);pool=Array.from({length:Ql},()=>({x:0,z:0,lift:0,age:0,duration:0,end:0,strength:0,color:0}));cursor=0;constructor(){this.mesh.geometry.setAttribute("strength",this.alpha),this.mesh.setColorAt(0,this.tint),this.mesh.instanceMatrix.setUsage(Ie),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.count=0}add(t,e,n,s,r=.8,a=.055){const o=this.pool[this.cursor++%Ql];o.x=t.x,o.z=t.z,o.lift=a,o.age=0,o.duration=n,o.end=e,o.strength=r,o.color=s}show(t,e,n){let s=0;if(e)for(const r of e){if(s===He)break;r.radius&&(this.brush.scale.set(r.radius,1,r.radius),this.brush.position.set(r.x,.12,r.z),this.brush.updateMatrix(),this.mesh.setMatrixAt(s,this.brush.matrix),this.mesh.setColorAt(s,this.tint.setHex(5566666)),this.alpha.setX(s++,(n?.53:.96)*(1-.42*r.radius/r.reach)))}for(const r of this.pool){if(r.age>=r.duration)continue;r.age+=t;const a=r.age/r.duration;if(a>=1)continue;const o=r.end*(.11+a*.89);this.brush.scale.set(o,1,o),this.brush.position.set(r.x,r.lift,r.z),this.brush.updateMatrix(),this.mesh.setMatrixAt(s,this.brush.matrix),this.mesh.setColorAt(s,this.tint.setHex(r.color)),this.alpha.setX(s++,r.strength*(1-a)**2)}this.mesh.count=s,s&&(this.mesh.instanceMatrix.needsUpdate=this.alpha.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0)}clear(){for(const t of this.pool)t.age=t.duration=0;this.mesh.count=this.cursor=0}}class KS{group=new Re;droplets=new ZS;ripples=new jS;packets=new $S;film=new BS;wreck=new GS;detail=1;jets=new IS;counterjet=new RS;mist=new NS;muzzle=new I;mistDebt=0;laneCursor=0;origin=new I;sprayDebt=0;exhaustMouth=new I;exhaustTip={x:0,z:0};exhaustMistDebt=0;exhaustWakeDebt=0;exhaustSide=0;ignition=0;constructor(){this.group.add(this.jets.mesh,this.counterjet.mesh,this.mist.mesh,this.droplets.mesh,this.ripples.mesh,this.film.mesh,this.wreck.mesh),this.group.add(this.packets.mesh)}scatter(t,e,n,s,r=.12){e=Math.max(1,Math.round(e*(.32+.68*this.detail)));for(let a=0;a<e;a++){const o=(a/e+(Math.random()-.5)*.13)*WS,c=n*(.4+Math.random()*.6),l=Math.cos(o)*c,h=Math.sin(o)*c,u=.65+Math.random()*n*.62;this.droplets.add(t.x,r,t.z,l,u,h,.07+Math.random()*.074,.3+Math.random()*.35,s[a%s.length])}}stream(t,e,n,s){const{player:r}=t,a=r.streamLanes;if(!r.spraying||!a.length||t.phase!=="combat"&&t.phase!=="prep"){this.sprayDebt=this.mistDebt=0;return}const o=r.water>0?1:.44;for(let c=0;c<a.length&&c<Vr;c++){const{from:l,at:h,reflected:u}=a[c];u?this.origin.set(r.x,.095,r.z):Sc(r,this.origin,c);const d=Math.hypot(h.x-l.x,h.z-l.z),f=Math.min(1,d*.73);this.muzzle.set(l.x+(this.origin.x-r.x)*f,this.origin.y,l.z+(this.origin.z-r.z)*f),this.jets.feed(c,this.muzzle,h,r.nozzle,o*(1+t.levels.width*.13),o*.96,e,n)}if(!n)for(this.sprayDebt+=e*(48+o*86)*(.2+.8*this.detail),this.mistDebt+=e*s*(.53+o*.34);this.sprayDebt>=1||this.mistDebt>=1;){const c=this.mistDebt>=1;c?this.mistDebt--:this.sprayDebt--;const l=this.laneCursor++%a.length,{at:h,width:u,from:d}=a[l];a[l].reflected?this.origin.set(r.x,.095,r.z):Sc(r,this.origin,l);const f=h.x-d.x,g=h.z-d.z,x=Math.hypot(f,g);if(x<.15)continue;const m=c&&Math.random()<.67,p=m?.98:c?.35+Math.random()*.61:.09+Math.random()*.87,M=(1-p)*Math.min(1,x*.73),v=(Math.random()-.5)*p*Math.min(u*.37,.34),_=d.x+f*p+(this.origin.x-r.x)*M+g/x*v,w=d.z+g*p+(this.origin.z-r.z)*M-f/x*v,T=this.origin.y+(.095-this.origin.y)*p*p+.48*p*(1-p);if(c){const A=m?-.48:1.8;this.mist.add(_,T+.08,w,A*f/x,A*g/x,m)}else{const A=1.65+Math.random()*1.45;this.droplets.add(_,T,w,f*A,-.27-p*1.91,g*A,(.049+Math.random()*.064)*o,Math.min(.25,.02+(1-p)/A),si[Math.floor(Math.random()*3)])}}}showPulse(t,e,n){if(e!==void 0){this.ripples.add(t,e,.43,Se,.78,.089),n||this.scatter(t,8,3.8,si,.44);return}this.scatter(t,n?11:38,7.9,si,.28),this.ripples.add(t,An,.38,Ti,.97,.089),this.ripples.add(t,An-.12,.47,Se,1,.105),n||this.ripples.add(t,An*.75,.42,Se,.77,.119)}showSignal(t,e){const{at:n,kind:s,strength:r}=t,a=e?.28:1;switch(s){case"glide":{this.ignition=0,this.exhaustWakeDebt=1,this.film.wet(n.x,n.z,1.03,.93),this.ripples.add(n,1.16,.28,Ti,.92);break}case"ram":{e||this.scatter(n,10,4.8,si,.19),this.ripples.add(n,1.46,.31,Ti,.9),this.film.wet(n.x,n.z,.74,.6);break}case"spray":{const o=r??1,c=t.from??this.origin;this.film.wet(n.x,n.z,.96,.65*o);for(let l=1;l<=5;l++){const h=.42+l*.092;this.film.wet(Pn.lerp(c.x,n.x,h),Pn.lerp(c.z,n.z,h),.34+h*.18,h*h*.19*o)}e||this.scatter(n,(r??1)>.5?7:2,1.55,si),this.ripples.add(n,.32+(r??1)*.27,.32,Ti,.55);break}case"burst":this.film.wet(n.x,n.z,1.65,.94),this.jets.feed(Vr,this.origin,n,"burst",1,.94,0,e),e||this.mist.add(n.x,.32,n.z,0,0,!0),this.scatter(n,Math.ceil(33*a),4.25,si,.25),this.ripples.add(n,1.93,.41,Se),this.ripples.add(n,1.49,.3,Ti,1,.081);break;case"counterjet":{const{from:o,fan:c}=t;if(!o||!c)break;this.counterjet.show(o,c,e);for(let l=0;l<c.length;l+=e?8:4)this.film.wet(c[l].x,c[l].z,.31,.45),this.scatter(c[l],e?1:3,.85,si,.22);break}case"pulse":this.film.wet(n.x,n.z,r??An,.82),this.showPulse(n,r,e);break;case"splash":this.film.wet(n.x,n.z,Math.min(2.4,(r??3)*.65),.74),e||this.scatter(n,7,Math.min(7.5,(r??3)*2),si,.56),this.ripples.add(n,(r??3)*.63,.34,Se,.53);break;case"sludge":this.scatter(n,e?5:17,3.3,Gr,.17),this.ripples.add(n,r??zp.radius,.49,Gr[1],.92,.083);break;case"hit":this.scatter(n,Math.ceil(9*a),2.7,Ja,.56),this.ripples.add(n,1.43,.39,Ve,.89,.087);break;case"claim":this.scatter(n,Math.ceil(17*a),3.64,Ja,.46),this.ripples.add(n,r??2.24,.62,r===void 0?Ve:Pt);break;case"refill":this.film.wet(n.x,n.z,.76,.35),this.scatter(n,Math.ceil(9*a),1.2,si,.74),this.ripples.add(n,1.1,.38,Se,.8);break;case"build":this.scatter(n,Math.ceil(12*a),2.56,XS,.12),this.ripples.add(n,1.27,.47,jt,.83);break;case"wave":this.ripples.add(n,2.23,.42,Pt,.68);break;case"upgrade":this.ripples.add(n,1.68,.48,Pt,.72);break;case"stamp":r!==void 0&&(this.ripples.add(n,r,.45,16749950,.95,.091),e||this.scatter(n,21,5.2,Ja,.33));break;case"defeat":this.scatter(n,Math.ceil(23*a),3.9,Ja,.44),this.ripples.add(n,2.1,.54,Ve,.91);break}}thrusterWake(t,e,n,s){const{player:r}=t;if(!r.thrusting){this.exhaustWakeDebt=this.exhaustMistDebt=this.ignition=0;return}const{x:a,z:o,glideVelocity:c}=r,l=Ip(r),h=Math.sin(l),u=Math.cos(l),d=Math.min(1,Math.hypot(c.x,c.z)/Hs);this.ignition=Math.min(1,this.ignition+e*10);const f=n?1:.35+.65*this.ignition,g=wi.back+(1.14+.74*d)*f;for(let x=-1;x<=1;x+=2)this.exhaustMouth.set(a-h*wi.back+u*wi.side*x,wi.height,o-u*wi.back-h*wi.side*x),this.exhaustTip.x=a-h*g+u*.395*x,this.exhaustTip.z=o-u*g-h*.395*x,this.jets.feed(PS+ +(x===1),this.exhaustMouth,this.exhaustTip,"thruster",.92+d*.23,.98,e,n);for(this.exhaustWakeDebt=Math.min(3,this.exhaustWakeDebt+e*(n?12:22+24*this.detail));this.exhaustWakeDebt>=1;)this.exhaustWakeDebt--,this.film.wet(a-h*(g-.14),o-u*(g-.14),.87,.7);if(!n)for(this.exhaustMistDebt+=e*s*.42;this.exhaustMistDebt>=1;){this.exhaustMistDebt--;const x=this.exhaustSide++%2?1:-1;this.mist.add(a-h*g+u*.39*x,.35,o-u*g-h*.39*x,-h*2.35,-u*2.35,!0)}}draw(t,e,n,s=1){const r=this.mist.configure(e,s,t.enemies.length,n),a=Math.min(1,Math.max(0,(t.enemies.length-24)/80));this.detail=Pn.clamp(s*(1-.46*a),0,1),Sc(t.player,this.origin);for(const o of t.events)this.showSignal(o,n);this.wreck.draw(t.events,e,n,this.detail,t.scrap?.parts),this.thrusterWake(t,e,n,r),this.stream(t,e,n,r),this.jets.draw(e,n),this.counterjet.draw(e),this.mist.draw(e),this.packets.show(t,n),this.droplets.show(e),this.ripples.show(e,t.echoFronts,n),this.film.draw(e,n)}clear(){this.jets.clear(),this.counterjet.mesh.visible=!1,this.mist.clear(),this.droplets.clear(),this.ripples.clear(),this.film.clear(),this.wreck.clear(),this.packets.clear(),this.ignition=0,this.exhaustSide=this.exhaustWakeDebt=this.exhaustMistDebt=this.sprayDebt=this.mistDebt=this.laneCursor=0}}const gn=8,Ye=Ft*gn,Hn=ke*gn,wr=0,Rc=42,Qa=6,lf=.6,JS=1/12,QS=1.68,tw=.57,ew=96,nw=new yn(1,1).rotateX(-Math.PI/2),Ps=i=>(i+Ft/2)*gn-.5,Ls=i=>(i+ke/2)*gn-.5,Pc=i=>(i+.5)/gn-Ft/2,Lc=i=>(i+.5)/gn-ke/2;function hf(i,t,e,n){const s=new Sh(i,t,e,ca);return s.minFilter=s.magFilter=n,s.generateMipmaps=!1,s.unpackAlignment=1,s.needsUpdate=!0,s}class iw{ink=new Uint8Array(Ye*Hn);expiry=new Float32Array(Ye*Hn);active=new Uint32Array(Ye*Hn);coverage=new Uint8Array(Ye*Hn);atlas=hf(this.coverage,Ye,Hn,Rn);openTiles=new Uint8Array(Ft*ke);landMask=hf(this.openTiles,Ft,ke,hn);rinsePressure=new Uint8Array(Ye*Hn);rinsed=[];barriers=new Set;spills=[];spillSlot=0;previous;previousScenery;previousRevision=-1;material=new Ke({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},openTiles:{value:this.landMask},extent:{value:new lt(Ft,ke)},islandRadius:{value:Mf}},vertexShader:`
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
      }`});mesh=new de(nw,this.material);count=0;clock=0;serial=0;untilUpload=0;constructor(){this.mesh.name="bot-rust-stains",this.mesh.visible=!1,this.mesh.renderOrder=2.75,this.mesh.frustumCulled=!1}updateGround(t){let e=0,n=!1;for(const r of t.deployables){if(r.kind!=="planter"&&r.kind!=="barrier")continue;const a=Nt(r.x,r.z);e++,this.barriers.has(a)||(n=!0)}const s=t.scenery?.revision??-1;if(!(!n&&e===this.barriers.size&&t.map===this.previous&&t.scenery===this.previousScenery&&s===this.previousRevision)){this.barriers.clear();for(const r of t.deployables)(r.kind==="planter"||r.kind==="barrier")&&this.barriers.add(Nt(r.x,r.z));this.previous=t.map,this.material.uniforms.islandRadius.value=Mn(t.map.district),this.previousScenery=t.scenery,this.previousRevision=s;for(let r=0;r<this.openTiles.length;r++){const a=!t.map.tiles[r].solid&&!t.scenery?.blocked(r)&&!this.barriers.has(r);this.openTiles[r]=a?255:0}this.landMask.needsUpdate=!0}}open(t,e){return this.openTiles[Nt(t,e)]===255}openSegment(t,e,n,s){if(!this.open(t,e)||!this.open(n,s))return!1;let r=Math.floor(t),a=Math.floor(e);const o=Math.floor(n),c=Math.floor(s),l=Math.sign(o-r),h=Math.sign(c-a),u=l?1/Math.abs(n-t):1/0,d=h?1/Math.abs(s-e):1/0;let f=l?((l>0?r+1:r)-t)/(n-t):1/0,g=h?((h>0?a+1:a)-e)/(s-e):1/0;for(;r!==o||a!==c;){if(Math.abs(f-g)<1e-8){if(!this.open(r+l,a)&&!this.open(r,a+h))return!1;r+=l,a+=h,f+=u,g+=d}else f<g?(r+=l,f=r===o?1/0:f+u):(a+=h,g=a===c?1/0:g+d);if(!this.open(r,a))return!1}return!0}deposit(t,e,n){this.expiry[t]||(this.active[this.count++]=t);const s=this.ink[t]*Math.min(1,Math.max(0,(this.expiry[t]-this.clock)/Qa));this.ink[t]=Math.min(255,Math.round(s)+e),this.expiry[t]=Math.max(this.expiry[t],n)}densityAt(t,e){const n=Math.round(Ls(e))*Ye+Math.round(Ps(t));return this.ink[n]*Math.min(1,Math.max(0,(this.expiry[n]-this.clock)/Qa))}join(t,e,n,s){const r=(t.x-e.x)/n,a=(t.z-e.z)/n,o=.56,c=Math.max(0,Math.ceil(Ps(Math.min(t.x,e.x)-o))),l=Math.min(Ye-1,Math.floor(Ps(Math.max(t.x,e.x)+o))),h=Math.max(0,Math.ceil(Ls(Math.min(t.z,e.z)-o))),u=Math.min(Hn-1,Math.floor(Ls(Math.max(t.z,e.z)+o))),d=s%7;for(let f=h;f<=u;f++){const g=Lc(f),x=g-e.z;for(let m=c;m<=l;m++){const p=Pc(m),M=p-e.x,v=(M*r+x*a)/n;if(v<=0||v>=1)continue;const _=Math.sin(v*Math.PI)*(.055+.037*Math.sin(v*11+d)),w=.28+.18*Math.sin(v*Math.PI)+.04*Math.sin(v*19+d),T=1-Math.abs(M*a-x*r-_)/w;if(T<.09)continue;const A=v<.5?e:t;if(!this.openSegment(A.x,A.z,p,g)||Xn({x:p,z:g},this.previous?.district)<=.035)continue;const k=Math.round(T*T*(3-2*T)*(128+16*Math.sin(v*27+d)));this.deposit(f*Ye+m,k,e.expires)}}}linkNearby(t,e,n){const s=[];for(const a of this.spills){if(a.expires-this.clock<=Qa)continue;const o=Math.hypot(t.x-a.x,t.z-a.z);if(o<tw||o>QS||this.densityAt(a.x,a.z)<66)continue;const c=(t.x+a.x)*.5,l=(t.z+a.z)*.5;this.densityAt(c,l)>89||Xn({x:c,z:l},this.previous?.district)<=.045||!this.openSegment(a.x,a.z,t.x,t.z)||s.push({at:a,distance:o})}s.sort((a,o)=>a.distance-o.distance);let r;for(const a of s){const o=(a.at.x-t.x)/a.distance,c=(a.at.z-t.z)/a.distance;if(!(r&&o*r.x+c*r.z>.6)){if(this.join(t,a.at,a.distance,e),r)break;r={x:o,z:c}}}this.spills[this.spillSlot]={x:t.x,z:t.z,expires:n},this.spillSlot=(this.spillSlot+1)%ew}leave(t){if(!this.open(t.x,t.z)||Xn(t,this.previous?.district)<=.045)return;const e=this.serial++,n=e*2.399,s=Math.cos(n),r=Math.sin(n),a=.64+e%7*.046,o=(a+.125)*gn,c=Ps(t.x),l=Ls(t.z),h=this.clock+Rc,u=Xn(t,this.previous?.district)<a+.2;for(let d=Math.max(0,Math.ceil(l-o));d<=Math.min(Hn-1,l+o);d++)for(let f=Math.max(0,Math.ceil(c-o));f<=Math.min(Ye-1,c+o);f++){const g=(f-c)/gn,x=(d-l)/gn,m=(g*s-x*r)/a,p=(g*r+x*s)/(a*.83),M=Math.hypot(m,p)+.078*Math.sin(m*8+p*5+e)+.074*Math.sin(p*12-m*5),v=Math.min(1,Math.max(0,(1-M)/.88)),_=Math.round(v*v*(3-2*v)*255);if(_<3)continue;const w=Pc(f),T=Lc(d);!this.openSegment(t.x,t.z,w,T)||u&&Xn({x:w,z:T},this.previous?.district)<=.035||this.deposit(d*Ye+f,_,h)}this.linkNearby(t,e,h)}rinse(t,e){const{at:n,from:s,nozzle:r,strength:a}=t;if(!s)return;const o=n.x-s.x,c=n.z-s.z,l=Math.hypot(o,c);if(l<.06)return;const h=l-.025,u=o/l,d=c/l,f=(r==="wide"?.52:.38)+Math.min(.25,e*.045),g=f*f,x=Math.min(1,a??1),m=Math.max(0,Math.ceil(Ps(Math.min(s.x,n.x)-f))),p=Math.min(Ye-1,Math.floor(Ps(Math.max(s.x,n.x)+f))),M=Math.max(0,Math.ceil(Ls(Math.min(s.z,n.z)-f))),v=Math.min(Hn-1,Math.floor(Ls(Math.max(s.z,n.z)+f)));for(let _=M;_<=v;_++){const w=Lc(_),T=w-s.z;for(let A=m;A<=p;A++){const k=_*Ye+A;if(!this.ink[k]||this.expiry[k]-this.clock>Rc-lf)continue;const S=Pc(A),P=(S-s.x)*u+T*d;if(P<=-.13||P>=l+.15)continue;const U=Math.max(0,Math.min(h,P)),B=s.x+U*u,Y=s.z+U*d,H=(S-B)**2+(w-Y)**2;if(H>=g||!this.openSegment(B,Y,S,w))continue;const q=Math.round((1-H/g)*x*255);q&&(this.rinsePressure[k]||this.rinsed.push(k),this.rinsePressure[k]=Math.max(q,this.rinsePressure[k]))}}}publish(){let t=0,e=Ye,n=-1,s=Hn,r=-1,a=!1;for(let o=0;o<this.count;o++){const c=this.active[o],l=Math.min(1,Math.max(0,(this.expiry[c]-this.clock)/Qa)),h=Math.round(this.ink[c]*l);if(a||=this.coverage[c]!==h,this.coverage[c]=h,!h){this.ink[c]=this.expiry[c]=wr;continue}this.active[t++]=c;const u=c%Ye,d=c/Ye|0;e=Math.min(e,u),n=Math.max(n,u),s=Math.min(s,d),r=Math.max(r,d)}this.count=t,this.mesh.visible=t>0,!(!t||!a)&&(this.mesh.position.set((e+n+1)/(2*gn)-Ft/2,.024,(s+r+1)/(2*gn)-ke/2),this.mesh.scale.set((n-e+3)/gn,1,(r-s+3)/gn),this.atlas.needsUpdate=!0)}draw(t,e){if(!(!this.count&&!t.events.some(n=>n.kind==="shutdown"))){this.clock+=e,this.untilUpload-=e,this.updateGround(t);for(const n of t.events)n.kind==="shutdown"&&this.leave(n.at),n.kind==="spray"&&this.rinse(n,t.levels.width);for(const n of this.rinsed)this.expiry[n]-this.clock<=Rc-lf&&(this.ink[n]=Math.max(0,this.ink[n]-Math.ceil(44*Math.sqrt(this.rinsePressure[n]/255)))),this.rinsePressure[n]=wr;this.rinsed.length=0,!(this.mesh.visible&&this.untilUpload>0)&&(this.untilUpload=JS,this.publish())}}clear(){this.ink.fill(wr),this.expiry.fill(wr),this.coverage.fill(wr),this.atlas.needsUpdate=!0,this.previous=void 0,this.previousScenery=void 0,this.spills.length=this.spillSlot=0,this.count=this.serial=this.clock=this.untilUpload=0,this.mesh.visible=!1}}class sw{x=0;y=0;age=1;power=0;dx=0;dy=1;lock=0;chain=0;chainTime=0;distantLock=0;ramLock=0;reset(){this.x=this.y=this.power=this.chain=this.chainTime=this.distantLock=this.lock=0,this.ramLock=0,this.age=1}kick(t,e,n){if(t<this.power*Math.exp(-this.age*10)||this.lock>0&&t<=this.power)return;const s=Math.hypot(e,n);this.dx=s>.001?e/s:0,this.dy=s>.001?n/s:-1,this.power=t,this.age=0,this.lock=.085}step(t,e,n,s){if(s)return this.reset();this.age+=t,this.lock-=t,this.distantLock-=t,this.ramLock-=t,this.chainTime-=t,this.chainTime<=0&&(this.chain=0);for(const{kind:c,at:l,from:h,strength:u}of e){const d=l.x-(h?.x??n.x),f=l.z-(h?.z??n.z);switch(c){case"glide":this.kick(4.5,-d,f);break;case"ram":this.ramLock<=0&&(this.kick(6.7,-d,f),this.ramLock=.26);break;case"burst":this.kick(6.5,-d,f);break;case"pulse":u===void 0&&this.kick(9.5,0,-1);break;case"hit":(u===1||u===void 0)&&this.kick(8,d,-f);break;case"airdrop":this.kick(15/(1+Math.hypot(d,f)*.1),.14,-1);break;case"stamp":this.kick(u===void 0?11:6,0,-1);break;case"claim":u===void 0&&this.distantLock<=0&&(this.kick(5.5,-d,f),this.distantLock=.45);break;case"shutdown":if(this.distantLock>0)break;this.chain||(this.chainTime=.24),++this.chain>=3&&(this.kick(3.5,d,-f),this.distantLock=.52,this.chain=0);break}}if(!this.power||this.age>=.34){this.x=this.y=0;return}const r=this.power*Math.exp(-this.age*15)*(1-this.age/.34),a=r*Math.cos(this.age*41),o=r*Math.sin(this.age*65)*.23;this.x=this.dx*a-this.dy*o,this.y=this.dy*a+this.dx*o}}const uf=new pi(1,1,1),rw=new Qr(.5,.5,1,10),aw=new co({roughness:.79,metalness:.12}),th=13208407,Ns=4341310,eh=6522773,Fp=16163637,wo=16770728,df={sawhorse:[Fp,wo,Ns],drum:[eh,wo,Ns],crate:[th,8541760,15185022]};function kc(i,t){const e=new rn(i,aw,t);return e.count=0,e.frustumCulled=!1,e}const Ic=80;function ow(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class cw{group=new Re;boxes=kc(uf,420);drums=kc(rw,100);chips=kc(uf,Ic);pieces=Array.from({length:Ic},ow);brush=new ne;color=new Ct;last;revision=-1;stages=[];cursor=0;constructor(){this.chips.instanceMatrix.setUsage(Ie),this.group.add(this.boxes,this.drums,this.chips)}draw(t,e,n,s=1){if(this.group.visible=!!t,!t)return;const r=this.last!==t;if(r){this.last=t,this.stages.length=0;for(const a of this.pieces)a.age=99}if(r||this.revision!==t.revision){this.boxes.count=this.drums.count=0;for(const[a,o]of t.props.entries())this.model(o),!r&&o.stage>this.stages[a]&&!n&&this.scatter(o,s),this.stages[a]=o.stage;this.finish(this.boxes),this.finish(this.drums),this.revision=t.revision}if(n){for(const a of this.pieces)a.age=99;this.chips.count=0}else this.animate(Math.min(e,.1))}finish(t){t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}put(t,e){const n=t.count++;this.brush.updateMatrix(),t.setMatrixAt(n,this.brush.matrix),t.setColorAt(n,this.color.setHex(e))}model(t){const e=Math.cos(t.angle),n=Math.sin(t.angle),s=(a,o,c,l,h,u,d,f=0,g=!1)=>{this.brush.position.set(t.x+a*e+c*n,o,t.z-a*n+c*e),this.brush.rotation.set(0,t.angle,f,"YXZ"),this.brush.scale.set(l,h,u),this.put(g?this.drums:this.boxes,d)};if(t.stage===2){for(let a=0;a<3;a++)s(-.25+a*.23,.032,Math.sin(a*3.9)*.33,.13+a*.06,.046,.095,df[t.kind][a]);return}const r=t.stage===1;if(s(.04,.018,.06,.88,.023,.6,5590857),t.kind==="drum"){s(0,.41,0,.66,.77,r?.46:.66,eh,r?-.19:0,!0);for(const a of[.19,.6])s(0,a,0,.69,.064,r?.49:.69,Ns,r?-.19:0,!0);s(0,.43,0,.68,.14,r?.49:.68,wo,r?-.19:0,!0),s(r?-.11:0,.8,0,.65,.035,.65,eh,r?.47:0,!0),s(.13,.84,.1,.1,.032,.1,Ns,0,!0)}else if(t.kind==="crate"){s(0,.34,0,.75,.55,.61,8541760);for(let a=0;a<4;a++)r&&a===1||(s(-.29+.19*a,.38,.31,.17,.59,.037,th),s(-.29+.19*a,.655,0,.17,.041,.64,14263156));s(0,.39,.348,.79,.099,.05,15185022,r?-.62:.48);for(const a of[-.28,.28])s(a,.08,0,.12,.14,.71,Ns)}else{for(const o of[-.34,.34])s(o,.08,0,.15,.12,.64,Ns),s(o,.36,0,.08,.56,.1,th,r?.18:0);const a=r?-.27:0;s(0,.55,0,.97,.28,.13,Fp,a);for(const o of[-.32,0,.32])for(const c of[-.068,.068])s(o,.55+o*a,c,.102,.26,.013,wo,-.34+a)}}scatter(t,e){let n=t.cell*21+7*t.stage;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=Math.ceil((t.stage===2?11:4)*(.35+.65*e));for(let a=0;a<r;a++){const o=this.pieces[this.cursor++%Ic],c=s()*Math.PI*2,l=.4+1.75*s();o.x=t.x+.16*Math.cos(c),o.z=t.z+.16*Math.sin(c),o.y=.3+s()*.29,o.vx=Math.cos(c)*l,o.vz=Math.sin(c)*l,o.vy=1.25+s()*1.85,o.age=0,o.spin=s()*14-7,o.size=(t.stage===2?.13:.065)*(.6+s()),o.tint=df[t.kind][a%3]}}animate(t){this.chips.count=0;for(const e of this.pieces){if(e.age>=1.5)continue;if(e.age+=t,e.x+=e.vx*t,e.z+=e.vz*t,e.vy-=9.81*t,e.y+=e.vy*t,e.y<.052){e.y=.052,e.vy=e.vy<-.45?-e.vy*.25:0;const s=Math.exp(-11*t);e.vx*=s,e.vz*=s}const n=e.size*Math.max(0,Math.min(1,(1.5-e.age)*3));this.brush.position.set(e.x,e.y,e.z),this.brush.rotation.set(e.spin*e.age,e.spin*.4,e.spin*e.age*.7),this.brush.scale.set(n*1.6,n*.56,n),this.put(this.chips,e.tint)}this.chips.count&&this.finish(this.chips)}}const lw={xp:new Ct(5566666),magnet:new Ct(11967231),cache:new Ct(16763715)};class hw{group=new Re;chips=new rn(new la(.2),new co({roughness:.27,metalness:.28,emissive:1454378}),Rf);rotor=new Re;bell=new de(new Co(.96,1,48),new Ne({color:4912598,transparent:!0,opacity:.75,depthWrite:!1,side:$e}));lines=new Float32Array(18);geometry=new Ee;line=new _x(this.geometry,new tp({color:9239039,transparent:!0,opacity:.9}));transform=new ne;constructor(){this.chips.instanceMatrix.setUsage(Ie),this.chips.frustumCulled=!1;const t=new de(new fi(.16,8,6),new co({color:16495938,emissive:3678217}));t.scale.set(1.25,.78,1),this.rotor.add(t);const e=new de(new pi(.78,.035,.13),new co({color:4844239,emissive:1325106}));e.position.y=.12,this.rotor.add(e),this.bell.rotation.x=-Math.PI/2,this.geometry.setAttribute("position",new un(this.lines,3).setUsage(Ie)),this.line.frustumCulled=!1,this.group.add(this.chips,this.rotor,this.bell,this.line)}draw(t,e,n){if(this.group.visible=!!t,!t)return;const s=n?0:t.time,r=this.transform;this.chips.count=t.drops.length;for(let o=0;o<t.drops.length;o++){const c=t.drops[o],l=c.kind!=="xp",h=l?1.7:Math.min(1.28,.85+c.value*.045);r.position.set(c.x,.24+(l?.1:0)+Math.sin(s*3+c.id)*.035,c.z),r.rotation.set(0,c.id+s*1.35,l?.18:0),r.scale.set(h,h*(l?1.1:.88),h),r.updateMatrix(),this.chips.setMatrixAt(o,r.matrix),this.chips.setColorAt(o,lw[c.kind])}this.chips.count&&(this.chips.instanceMatrix.needsUpdate=!0,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0)),this.rotor.visible=!!t.rank.rotor,this.rotor.position.set(e.x+Math.cos(t.time*2.35)*.84,1.3+Math.sin(s*4)*.06,e.z+Math.sin(t.time*2.35)*.84),this.rotor.rotation.y=s*6,this.bell.visible=t.ringFlash>0,this.bell.visible&&(this.bell.position.set(t.ringOrigin.x,.13,t.ringOrigin.z),this.bell.scale.setScalar(t.ringRadius*(n?.87:1-t.ringFlash/.42)),this.bell.material.opacity=.3+t.ringFlash);const a=Math.min(3,t.beams.length);if(this.line.visible=a>0,a){for(let o=0;o<a;o++){const c=t.beams[o];this.lines.set([t.drone.x,1.3,t.drone.z,c.x,.55,c.z],o*6)}this.geometry.attributes.position.needsUpdate=!0,this.geometry.setDrawRange(0,a*2)}}}const ff=25,pf=24,uw=11.9,dw=17.5;class fw{constructor(t){this.canvas=t,this.renderer=new Vy({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=nn,this.camera.position.set(0,ff,pf),this.camera.lookAt(0,0,0),this.streetAngle.copy(this.camera.quaternion),this.camera.updateMatrixWorld(),this.up.set(0,1,0).applyQuaternion(this.camera.quaternion),this.actors=new Xb(this.camera.quaternion);const e=new ev(16773335,8885655,2.25),n=new md(16770758,2.05),s=new md(12445679,.72);n.position.set(-11,24,13),s.position.set(16,8,-14),this.scene.background=this.backdrop,this.scene.fog=this.aerialHaze,this.scene.add(e,n,s,this.actors.group,this.water.group,this.rust.mesh,this.airdrop.group,this.landing.group,this.threats.group,this.debris.group,this.fieldKit.group),new ResizeObserver(()=>this.needsResize=!0).observe(t),this.resize()}canvas;renderer;scene=new ux;camera=new Rh(-1,1,1,-1,.1,110);backdrop=new Ct;aerialHaze=new bh(11254200,39,93);streetAngle=new Js;ray=new rv;screen=new lt;plane=new Si(new I(0,1,0),0);hit=new I;projected=new I;up=new I;actors;water=new KS;rust=new iw;airdrop=new vb;landing=new bb;threats=new Sb;impact=new sw;motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");debris=new cw;fieldKit=new hw;quality=new $p;needsResize=!0;dpr=0;district=null;width=0;height=0;density=0;time=0;mode="district";focus={x:0,z:0};tracked=null;radius=Mn("croatia");projection(){const t=this.width/this.height,e=this.mode==="district"?Math.max(this.radius+7.8,(this.radius*Math.abs(this.up.z)+5.6)*t):this.mode==="field"?Math.max(dw,uw*t):Math.max(this.mode==="attract"?8.5:6.4,7.4*t),n=e/t;this.camera.left=-e,this.camera.right=e,this.camera.top=n,this.camera.bottom=-n,this.camera.updateProjectionMatrix()}resize(){const t=window.devicePixelRatio||1;if(!this.needsResize&&t===this.dpr)return;const e=this.canvas.clientWidth,n=this.canvas.clientHeight;if(e<=0||n<=0)return;this.needsResize=!1,this.dpr=t;const s=Zp(this.quality.tier,e,n,t);if(e===this.width&&n===this.height&&s===this.density)return;const r=e!==this.width||n!==this.height;this.width=e,this.height=n,this.density=s,this.renderer.setDrawingBufferSize(e,n,s),r&&this.projection()}setGraphics(t){this.quality.select(t),this.canvas.dataset.graphicsMode=t,this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0}sampleFrame(t){const e=this.quality.tier;this.quality.sample(t),e!==this.quality.tier&&(this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0)}screenPoint(t,e=0){return this.projected.set(t.x,e,t.z).project(this.camera),{x:(this.projected.x+1)*this.width*.5,y:(1-this.projected.y)*this.height*.5}}aim(t,e){const n=this.canvas.getBoundingClientRect();if(!n.width||!n.height)return null;const s=(t-n.left)/n.width,r=(e-n.top)/n.height;return s<0||s>1||r<0||r>1||(this.resize(),this.screen.set(s*2-1,1-r*2),this.ray.setFromCamera(this.screen,this.camera),!this.ray.ray.intersectPlane(this.plane,this.hit))?null:{x:this.hit.x,z:this.hit.z}}draw(t,e,n,s="district",r){n||=this.motionPreference.matches,this.tracked!==t.player&&(this.impact.reset(),this.airdrop.clear());const a=Mn(t.map.district),o=this.mode!==s||this.radius!==a;this.radius=a,this.mode=s,this.resize(),o&&(this.projection(),this.canvas.dataset.camera=s);const c=s==="follow",l=Math.max(0,this.radius-this.camera.right+4),h=Math.max(0,this.radius-this.camera.top/Math.abs(this.up.z)+4),u=s==="field",d=(b,P,U)=>Math.sign(b)*Math.min(U,Math.max(0,Math.abs(b)-P)),f=s==="attract",g=f&&this.width/this.height>=1.22,x=g?t.player.x-this.camera.right*.37:c?t.player.x:u?d(t.player.x,this.camera.right*.66,l):0,m=f?t.player.z+(g?-2.3:4):c?t.player.z:u?d(t.player.z,this.camera.top/Math.abs(this.up.z)*.64,h):0,p=o||this.tracked!==t.player||n?1:1-Math.exp(-18*e);this.focus.x+=(x-this.focus.x)*p,this.focus.z+=(m-this.focus.z)*p,this.tracked=t.player,this.district?.map!==t.map&&(this.district&&(this.scene.remove(this.district.group),this.district.dispose()),this.district=new CS(t.map,this.camera.quaternion),this.scene.add(this.district.group),this.backdrop.setHex(Ci[t.map.district].backdrop),this.aerialHaze.color.copy(this.backdrop),this.water.clear(),this.rust.clear()),this.time+=e,this.district.update(t,this.time,n,f),this.actors.draw(t,this.time,n,r);const M=xf[this.quality.tier].effects;if(this.landing.draw(t.phase==="combat"&&!f?t.landings??[]:[],this.time,n,M),t.phase==="combat"&&!f?this.airdrop.draw(t.airdrops,t.events,e,n,M):this.airdrop.group.visible&&this.airdrop.clear(),t.phase==="combat"&&!f?this.threats.draw(t.enemies,t.threats,n,t.flameJet):this.threats.hide(),f||this.rust.draw(t,e),this.water.draw(t,e,n,M),this.debris.draw(t.scenery,e,n,M),this.fieldKit.draw(f?void 0:t.survivors,t.player,n),f){const b=n?0:Math.sin(this.time*.28)*.55;this.camera.position.set(this.focus.x+12+b,18,this.focus.z+24),this.camera.lookAt(this.focus.x,0,this.focus.z)}else this.camera.quaternion.copy(this.streetAngle),this.camera.position.set(this.focus.x,ff,pf+this.focus.z);this.impact.step(e,t.events,t.player,n||f);const{x:v,y:_}=this.impact,w=this.camera.position,T=w.x,A=w.y,k=w.z,S=2*this.camera.top/Math.max(1,this.height);(v||_)&&(w.x+=v*S,w.y+=_*this.up.y*S,w.z+=_*this.up.z*S),this.camera.updateMatrixWorld(),this.renderer.render(this.scene,this.camera),(v||_)&&(w.set(T,A,k),this.camera.updateMatrixWorld())}}const ho=i=>Ur.some(t=>t===i);function Eo(i,t){return t==="bank"&&i==="narrow"?"bank":t==="saver"?t:"standard"}function pw(i,t){if(i&&typeof i=="object"&&"slots"in i&&Array.isArray(i.slots)){const[n,s]=i.slots;if(ho(n)&&ho(s)&&n!==s){const r="mutators"in i&&Array.isArray(i.mutators)?i.mutators:[];return{slots:[n,s],mutators:[Eo(n,r[0]),Eo(s,r[1])],active:"active"in i&&i.active===1?1:0}}}const e=ho(t)?t:"narrow";return{slots:[e,e==="wide"?"narrow":"wide"],mutators:["standard","standard"],active:0}}function mw(i,t,e){const n=[...i.mutators];return n[t]=Eo(i.slots[t],e),{...i,mutators:n}}function gw(i,t,e){if(!ho(e)||i.slots[t]===e)return i;const n=[...i.slots],s=[...i.mutators],r=t===0?1:0;return n[r]===e?(n[r]=n[t],s.reverse()):s[t]=Eo(e,s[t]),n[t]=e,{slots:n,mutators:s,active:i.active}}const xw={narrow:"M12 12H34",triple:"M12 10L32 4M12 12H34M12 14L32 20",wide:"M12 10L26 2M12 11L30 7M12 12H31M12 13L30 17M12 14L26 22",rotary:"M12 9C20 0 25 21 34 10M12 15C20 24 25 3 34 14",hammer:"M12 9H19M12 12H19M12 15H19M24 9H30M24 12H30M24 15H30"};function vw(i,t,e,n){const s=document.querySelector("#swap-nozzle"),r=s.querySelector("strong"),a=s.querySelector("small"),o=s.querySelector("#nozzle-jet"),c=[document.querySelector("#nozzle-a"),document.querySelector("#nozzle-b")],l=[document.querySelector("#mutator-a"),document.querySelector("#mutator-b")];function h(){const d=i.slots[i.active],f=i.slots[i.active===0?1:0],g=i.mutators[i.active],x=ai[d].label+(g==="standard"?"":" · "+Bc[g].label);r.textContent=x,s.dataset.mutator=g,a.textContent=ai[f].label,o.setAttribute("d",xw[d]),s.dataset.nozzle=d,s.title=x+": "+ai[d].description+" Edit at the bench between waves.",s.setAttribute("aria-label",x+" equipped. Switch to "+ai[f].label);for(const m of[0,1]){const p=i.slots[m];c[m].value=p,l[m].value=i.mutators[m],l[m].querySelector("[value=bank]").disabled=p!=="narrow",c[m].title=ai[p].description,c[m].parentElement.dataset.active=String(m===i.active)}}for(const d of[0,1]){const f=c[d];for(const g of Ur){const x=new Option(ai[g].label,g);x.title=ai[g].description,f.add(x)}for(const[g,x]of Object.entries(Bc))l[d].add(new Option(x.label,g));l[d].addEventListener("change",()=>{n()&&(i=mw(i,d,l[d].value),t(i)),h()}),f.addEventListener("change",()=>{n()&&(i=gw(i,d,f.value),t(i)),h()})}function u(){e()&&(i={...i,active:i.active===0?1:0},h(),t(i))}return s.addEventListener("click",u),h(),{swap:u,current:()=>i}}class _w{queue=document.querySelector("#field-upgrades");count=this.queue.querySelector("span");meter=document.createElement("div");label=document.createElement("span");bar=document.createElement("progress");sheet=document.createElement("dialog");caption=document.createElement("p");options=document.createElement("div");reroll=document.createElement("button");cards=null;game=null;constructor(t){this.queue.onclick=t,this.meter.className="kit-meter",this.bar.setAttribute("aria-label","Salvage experience"),this.meter.append(this.label,this.bar),document.querySelector(".mission-strip").append(this.meter),this.meter.title="Collect turquoise salvage to bank upgrades. Violet reels and gold boss caches attract the whole street.",this.sheet.className="kit-draft",this.sheet.setAttribute("aria-labelledby","kit-heading");const e=document.createElement("header"),n=document.createElement("small"),s=document.createElement("h2");n.textContent="STREET WORKS  /  FIELD REQUISITION",s.id="kit-heading",s.textContent="Choose your field kit",e.append(n,s,this.caption),this.options.className="kit-options",this.reroll.type="button",this.reroll.className="kit-reroll",this.reroll.onclick=()=>{this.game?.survivors.reroll(),this.draw(this.game)};const r=document.createElement("footer"),a=document.createElement("button");a.id="field-later",a.type="button",a.textContent="Later",a.setAttribute("aria-keyshortcuts","Escape"),a.onclick=()=>this.dismiss(),r.append(this.reroll,a),this.sheet.append(e,this.options,r),document.body.append(this.sheet),this.sheet.addEventListener("cancel",o=>{o.preventDefault(),this.dismiss()}),window.addEventListener("keydown",o=>{this.sheet.open&&(/^Digit[123]$/.test(o.code)||/^Numpad[123]$/.test(o.code)?(o.preventDefault(),o.stopImmediatePropagation(),o.repeat||this.choose(Number(o.code.slice(-1))-1)):o.key==="Escape"?(o.preventDefault(),o.stopImmediatePropagation(),o.repeat||this.dismiss()):o.key!=="Tab"&&o.key!==" "&&o.key!=="Enter"&&o.stopImmediatePropagation())},!0)}dismiss(){this.game?.closeFieldDraft()&&this.returnToField(this.game)}returnToField(t){this.draw(t),document.getElementById("street")?.focus({preventScroll:!0})}choose(t){const e=this.game,n=e?.survivors.choices[t];!e||!n||!e.chooseFieldCard(n)||this.returnToField(e)}draw(t){this.game=t;const e=t?.survivors;if(this.meter.hidden=t?.phase!=="prep"&&t?.phase!=="combat",e&&!this.meter.hidden){const s=Math.min(e.xp,e.goal),r="KIT "+e.level+"  ·  "+s+"/"+e.goal+" XP";this.label.textContent!==r&&(this.label.textContent=r,this.bar.max=e.goal,this.bar.value=s)}const n=e&&!this.meter.hidden&&!e.choices.length?e.pending:0;if(this.queue.hidden!==!n&&(this.queue.hidden=!n),n&&this.count.textContent!==String(n)){this.count.textContent=String(n);const s=n+(n===1?" upgrade":" upgrades");this.queue.setAttribute("aria-label",s+" ready")}if(!e||!e.choices.length||this.meter.hidden){this.sheet.open&&this.sheet.close(),this.cards=null;return}this.cards!==e.choices&&(this.cards=e.choices,this.caption.textContent=`Level ${e.draftLevel} · ${e.pending} ready. Pick one to resume, or save it for later.`,this.options.replaceChildren(),e.choices.forEach((s,r)=>{const a=document.createElement("button"),o=document.createElement("small"),c=document.createElement("strong"),l=document.createElement("span");a.type="button",a.dataset.fieldCard=s,a.setAttribute("aria-keyshortcuts",String(r+1)),gf(a,s);const h=s in e.rank;o.textContent=r+1+"  /  "+(s==="kickturn"?"RANK "+(e.rank.kickturn+2)+"/4":s==="rust"?"RANK "+(e.rank.rust+1)+"/4":h?"RANK "+(e.rank[s]+1)+"/3":s==="wing"||s==="surge"||s==="basin"?"EVOLUTION":"SUPPLY"),c.textContent=Gc[s][0],l.textContent=s==="kickturn"?`${e.rank.kickturn===2?"Unlimited":e.rank.kickturn+2} Kickturns per glide. Release Glide and steer back at speed. 4 L per turn.`:s==="rust"&&e.rank.rust>0?e.rank.rust===oh.length-1?`Full corrosion briefly stuns a bot for ${wf}s, once until the rust wears off.`:`Sustained hose spray slows movement by up to ${Math.round(Ef(e.rank.rust+1)*100)}%, even on bosses.`:Gc[s][1],a.append(o,c,l),a.onclick=()=>this.choose(r),this.options.append(a)}),this.reroll.disabled=!e.rerolls,this.reroll.textContent=e.rerolls?"Redraw requisition · 1 this wave":"Redraw spent this wave",this.sheet.open||this.sheet.showModal(),this.options.querySelector("button")?.focus({preventScroll:!0}))}}class Mw{root=document.createElement("div");count;buy;use;constructor(t){const{price:e,liters:n}=Ki;this.root.className="tank-rack",this.root.setAttribute("role","group"),this.root.setAttribute("aria-label","Emergency water tanks"),this.root.innerHTML=`
      <span aria-live="polite">Reserve <strong></strong></span>
      <button type="button" id="buy-tank" aria-label="Buy emergency tank for ${e} CP" title="Buy an emergency tank during prep">Buy <b>${e} CP</b></button>
      <button type="button" id="use-tank" aria-label="Use emergency tank, +${n} L" title="Use one emergency tank (R)" aria-keyshortcuts="R">
        <kbd>R</kbd> +${n} L
      </button>`,this.count=this.root.querySelector("strong"),this.buy=this.root.querySelector("#buy-tank"),this.use=this.root.querySelector("#use-tank"),this.buy.addEventListener("click",()=>t("buy")),this.use.addEventListener("click",()=>t("use")),document.querySelector("#hud .hud-top").append(this.root)}draw(t){const e=`${t.emergencyTanks}/${t.emergencyTankLimit}`;this.count.textContent!==e&&(this.count.textContent=e),this.buy.disabled===t.canBuyTank&&(this.buy.disabled=!t.canBuyTank),this.use.disabled===t.canUseTank&&(this.use.disabled=!t.canUseTank);const n=t.phase!=="prep";this.buy.hidden!==n&&(this.buy.hidden=n);const s=n&&!t.emergencyTanks;this.root.hidden!==s&&(this.root.hidden=s)}}function yw(){const i=matchMedia("(pointer: coarse)"),t=document.documentElement,e=()=>t.classList.toggle("touch-play",i.matches);return e(),i.addEventListener("change",e),document.addEventListener("pointerdown",n=>{n.pointerType==="touch"?t.classList.add("touch-play"):!i.matches&&n.pointerType==="mouse"&&t.classList.remove("touch-play")},{capture:!0}),()=>t.classList.contains("touch-play")}class bw{root=document.createElement("div");pad=document.createElement("div");vector={x:0,z:0};buttons=new Map;releases=[];constructor(t,e){this.root.className="touch-rig",this.root.hidden=!0,this.pad.className="touch-pad",this.pad.setAttribute("role","group"),this.pad.setAttribute("aria-label","Movement joystick");const n=document.createElement("span");n.setAttribute("aria-hidden","true");const s=document.createElement("small");s.textContent="Move",this.pad.append(n,s);const r=document.createElement("div");r.className="touch-actions";const a=({clientX:o,clientY:c})=>{const l=this.pad.getBoundingClientRect(),h=o-l.left-l.width/2,u=c-l.top-l.height/2,d=Math.hypot(h,u),f=l.width*.3,g=d<5?0:Math.min(1,(d-5)/(f-5));this.vector.x=d?h/d*g:0,this.vector.z=d?u/d*g:0,n.style.transform=`translate(${this.vector.x*f}px, ${this.vector.z*f}px)`};this.bind(this.pad,a,()=>{this.vector.x=this.vector.z=0,n.style.transform=""},a);for(const[o,c]of Object.entries(e)){const l=document.createElement("button");l.type="button",l.className="touch-action",l.dataset.action=o,l.textContent=c.label,this.buttons.set(o,l),this.bind(l,()=>{l.classList.add("is-held"),c.press()},h=>{l.classList.remove("is-held"),c.release?.(h)}),l.addEventListener("click",h=>{h.detail!==0||this.root.hidden||(c.press(),c.release?.(!1))}),r.append(l)}this.root.append(this.pad,r),t.append(this.root)}bind(t,e,n,s){let r=null;const a=(o=!0)=>{if(r===null)return;const c=r;r=null,t.hasPointerCapture(c)&&t.releasePointerCapture(c),n(o)};this.releases.push(a),t.addEventListener("pointerdown",o=>{r!==null||o.button!==0||this.root.hidden||(o.preventDefault(),r=o.pointerId,t.setPointerCapture(r),e(o))}),s&&t.addEventListener("pointermove",o=>{o.pointerId===r&&s(o)});for(const o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,c=>{c.pointerId===r&&a(o!=="pointerup")})}active(t){this.root.hidden!==!t&&(this.root.hidden=!t,t||this.reset())}reset(){this.releases.forEach(t=>t())}}const Sw={volume:.6,sensitivity:1,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,subtitles:!0,graphics:"auto"},Op="streetbusters.v1",ww={Digit1:"planter",Digit2:"barrier",Digit3:"sprinkler",Digit4:"tap"},Ew={KeyW:!0,KeyA:!0,KeyS:!0,KeyD:!0,ArrowUp:!0,ArrowLeft:!0,ArrowDown:!0,ArrowRight:!0},Tw={prep:!0,combat:!0,upgrade:!0};function Er(i,t){try{const e=localStorage.getItem(`${Op}.${i}`);return e===null?t:JSON.parse(e)}catch{return t}}function Dc(i,t){try{localStorage.setItem(`${Op}.${i}`,JSON.stringify(t))}catch{}}function Aw(i,t,e){const n=new yg(Ug),s=new _w(U),r=new wu,a={...Sw,...Er("settings",{})};a.graphics=vf(a.graphics),t.setGraphics(a.graphics);const o={normal:Er("best",0),short:Er("shortBest",0)};let c=null,l=null,h=!1,u=!1,d=!1,f=null,g=!1,x=null,m=0,p=performance.now();const M=new Set,v={x:0,z:0,aim:{x:.5,z:4.5},spray:!1,refill:!1,burst:!1,pulse:!1,glide:!1},_=yw(),w=new cg;let T=null,A=!1,k=!1;const S=document.querySelector("#map-view"),b=document.querySelector("#landing-alert"),P=()=>!!c?.survivors.choices.length;function U(){!Dt()||!c?.openFieldDraft()||(n.unlock(),ie("draft"),s.draw(c))}function B(){c?.phase!=="combat"||l||h||P()||(n.unlock(),v.pulse=!0,L())}const Y=new ag(B),H=pw(Er("nozzlePair",null),Er("nozzle",null));Y.nozzlePair(H);const q=vw(H,R=>{Dc("nozzlePair",R),Y.nozzlePair(R),O(R),l||L()},Dt,Z);function Z(){return l==="bench"&&c?.phase==="prep"}function O(R){c&&(c.player.nozzle=R.slots[R.active],c.player.mutator=R.mutators[R.active])}function Q(){if(!T)return;const{id:R}=T;T=null,i.hasPointerCapture(R)&&i.releasePointerCapture(R),v.spray=!1}function ot(R){A=R,w.reset(),Q(),x=null,S.setAttribute("aria-pressed",String(R)),L()}S.addEventListener("click",()=>ot(!A));function _t(){!c||l||h||P()||c.interact()&&(ie(),h=!0)}function Dt(){return!l&&!h&&!P()&&(c?.phase==="prep"||c?.phase==="combat")}const Ut={label:"Glide",press:()=>{Dt()&&(n.unlock(),k=!0)},release:()=>{k=!1}},re=new og(document.getElementById("hud"));let Gt=0;function $(){c?.phase!=="combat"||l||h||P()||(n.unlock(),Gt>0&&(c.player.burstCharge=Gt,Gt=0),v.burst=!0)}function et(R){if(v.burst){if(v.burst=!1,c&&P()){Gt=c.player.burstCharge,v.releaseBurst=!1;return}v.releaseBurst=!R,R&&c&&(c.player.burstCharge=0)}}const xt=new bw(document.getElementById("hud"),{burst:{label:"Counterjet",press:$,release:et},pulse:{label:"Pulse",press:()=>{c?.phase==="combat"&&(v.pulse=!0)}},glide:Ut,use:{label:"Use",press:()=>{n.unlock(),_t()}}}),kt=xt.buttons.get("pulse"),wt=xt.buttons.get("glide");wt.setAttribute("aria-label","Hold to glide");function Kt(R,V,G=!0){R.disabled===G&&(R.disabled=!G);const Mt=V.thrusting?"thrust":V.gliding?"coast":V.water<=0?"dry":"ready";R.dataset.glide!==Mt&&(R.dataset.glide=Mt)}function ie(R="all"){M.clear(),Q(),R!=="phase"&&xt.reset(),v.spray=!1,R!=="draft"&&(v.burst=!1,Gt=0),v.releaseBurst=!1,v.pulse=!1,v.glide=!1,k=!1,m=0;const V=c;V&&(V.player.spraying=!1,R!=="draft"&&(V.player.burstCharge=0),V.player.thrusting=!1,V.player.moving=!1)}function L(){i.focus({preventScroll:!0})}function nt(R){ie(),ot(!1),c=new wu(R),O(q.current()),x=null,f=null,Object.assign(v.aim,c.player.aim),l=null,h=!1,d=R,u=!1,navigator.userActivation?.hasBeenActive&&n.unlock(),L()}function J(R="settings"){!c||!Tw[c.phase]||l||h||P()||R==="bench"&&c.phase!=="prep"||(ie(),l=R)}function j(){l=null,n.unlock(),L()}function K(){l||h||P()||(c?.skip(),L())}function ut(R){l||!c?.buyUpgrade(R)||(ie(),w.reset(),L())}function it(R){!l&&!h&&(c?.select(R),g=!1,w.reset()),L()}function dt(){h=!1,L()}const Wt=new tg({start:nt,resume:j,pause:()=>J(),openBench:()=>J("bench"),menu:()=>{ie(),c=null,ot(!1),h=!1,l=null},restart:()=>nt(d),skip:K,select:it,upgrade:ut,repairMech:R=>{l||h||P()||c?.phase!==(R==="field"?"prep":"upgrade")||c.repairMech()&&R==="field"&&L()},settings:R=>{Object.assign(a,R),R.graphics&&t.setGraphics(R.graphics),Dc("settings",a)},closeHelper:dt},a,Y),Ht=new Mw(R=>{!c||l||h||P()||(R==="buy"?c.buyEmergencyTank():c.useEmergencyTank(),L())});function C(R){u=!0;const V=R.short?"short":"normal",G=R.score.total;G>o[V]&&(o[V]=G,Dc(R.short?"shortBest":"best",G))}function y(R){R.pointerType!=="touch"&&(g=R.target===i,f===null?f={x:R.clientX,z:R.clientY}:(f.x=R.clientX,f.z=R.clientY),x=t.aim(f.x,f.z))}window.addEventListener("pointermove",y),window.addEventListener("resize",()=>{f&&(x=t.aim(f.x,f.z))}),i.addEventListener("pointerdown",R=>{if(!(!c||l||h||P())){if(R.pointerType==="touch"){if(T||c?.phase!=="prep"&&c?.phase!=="combat")return;R.preventDefault(),n.unlock();const V=c?.phase==="prep";T={id:R.pointerId,x:R.clientX,y:R.clientY,aimX:R.clientX,aimY:R.clientY,place:V},x=t.aim(R.clientX,R.clientY),i.setPointerCapture(R.pointerId),v.spray=!V;return}y(R),L(),n.unlock(),c?.phase==="prep"&&R.button===0&&x&&w.attempt(c,x),c?.phase==="combat"&&(R.button===0&&(v.spray=!0,i.setPointerCapture(R.pointerId)),R.button===2&&(i.setPointerCapture(R.pointerId),$()))}}),i.addEventListener("pointermove",R=>{R.pointerType==="mouse"&&(R.button===2&&(R.buttons&2?$():et(!1)),R.button===0&&c?.phase==="combat"&&!l&&!h&&!P()&&(v.spray=!!(R.buttons&1))),T?.id===R.pointerId&&(T.aimX=R.clientX,T.aimY=R.clientY,x=t.aim(R.clientX,R.clientY))}),i.addEventListener("pointerup",R=>{if(T?.id===R.pointerId){if(T.place&&c?.phase==="prep"&&!l&&!h&&Math.hypot(T.x-R.clientX,T.y-R.clientY)<14){const V=t.aim(R.clientX,R.clientY);V&&w.tap(c,V)}Q()}});for(const R of["pointercancel","lostpointercapture"])i.addEventListener(R,V=>{T?.id===V.pointerId?Q():V.pointerType!=="touch"&&(v.spray=!1,(R!=="lostpointercapture"||!P())&&et(!0))});window.addEventListener("pointerup",R=>{R.pointerType!=="touch"&&(R.button===0&&(v.spray=!1),R.button===2&&et(!1))}),i.addEventListener("contextmenu",R=>R.preventDefault()),window.addEventListener("keydown",R=>{if(!c||P())return;if(R.code==="Escape"&&!R.repeat){R.preventDefault(),l==="bench"?j():A?ot(!1):h?dt():l?j():J();return}if(l||h||R.altKey||R.ctrlKey||R.metaKey)return;if(c?.phase==="upgrade"&&/^(Digit|Numpad)[123]$/.test(R.code)){if(R.preventDefault(),!R.repeat){const Mt=c.choices[Number(R.code.at(-1))-1];Mt&&ut(Mt)}return}if(R.target instanceof HTMLElement&&R.target.closest("button, input, select, textarea, a[href]"))return;const{code:V}=R;if(n.unlock(),(Ew[V]||V==="Space")&&(R.preventDefault(),M.add(V)),R.repeat)return;if(V==="ShiftLeft"||V==="ShiftRight"){R.preventDefault(),Dt()&&M.add(V);return}if(V==="KeyF"){R.preventDefault(),U();return}if(V==="KeyQ"){R.preventDefault(),q.swap();return}V==="KeyE"&&_t(),V==="KeyR"&&c.useEmergencyTank(),V==="Space"&&c.phase==="combat"&&(v.pulse=!0);const G=ww[V];G&&it(G),V==="Enter"&&c.phase==="prep"&&K()}),window.addEventListener("keyup",R=>M.delete(R.code)),document.addEventListener("visibilitychange",()=>{document.hidden&&!h&&J()}),window.addEventListener("blur",()=>ie());function F(R){const V=(R-p)/1e3,G=Math.min(.1,V);p=R;const Mt=_()&&!!c&&!l&&!h&&!P()&&(c.phase==="prep"||c.phase==="combat");if(xt.active(Mt),Mt&&c){const ft=c.phase==="combat";for(const mt of["burst","pulse"]){const qt=xt.buttons.get(mt);qt.hidden!==!ft&&(qt.hidden=!ft)}const It=Math.ceil(c.player.pulseCooldown),yt=It?`Pulse ${It}s`:"Pulse";kt.textContent!==yt&&(kt.textContent=yt),Kt(wt,c.player,c.phase==="prep"||ft)}if(c&&!l&&!h&&!P()){const ft=+!!(M.has("KeyD")||M.has("ArrowRight"))-+!!(M.has("KeyA")||M.has("ArrowLeft")),It=+!!(M.has("KeyS")||M.has("ArrowDown"))-+!!(M.has("KeyW")||M.has("ArrowUp"));if(v.x=ft||xt.vector.x,v.z=It||xt.vector.z,v.glide=Dt()&&(k||M.has("ShiftLeft")||M.has("ShiftRight")),T?x=t.aim(T.aimX,T.aimY):f&&(x=t.aim(f.x,f.z)),x){const yt=c?.phase==="prep"?1:1-Math.exp(-G*38*a.sensitivity);v.aim.x+=(x.x-v.aim.x)*yt,v.aim.z+=(x.z-v.aim.z)*yt}for(m+=G;m>=Uo;){const yt=c.phase;v.spray&&!v.burst&&(Gt=0),c.step(Uo,v),v.releaseBurst=!1,v.pulse=!1,m-=Uo,yt!==c.phase&&(ie("phase"),w.reset())}}c&&!u&&(c.evicted||c.phase==="defeat")&&C(c),c?.build&&c.phase==="prep"&&!l&&!h&&!P()&&!_()&&g&&f&&w.hover(t.aim(f.x,f.z));const ht=w.draw(l||h?null:c,_());Wt.draw(c,l,h,c?.short?o.short:o.normal,ht),c&&Ht.draw(c),re.draw(v.burst&&c&&!P()?c.player:null,_()?null:f);const St=[];if(c?.phase==="combat")for(const ft of c.landings){if(ft.phase==="depart")continue;const It=ft.quay[0].toUpperCase()+ft.quay.slice(1)+" quay";St.push(`${It} · ${ft.phase==="unload"?"Ramp down":"Ship inbound"}`)}b.hidden=St.length===0;const Et=St.join(`
`);b.textContent!==Et&&(b.textContent=Et),s.draw(c&&!l&&!h?c:null);const st=c?A?"district":_()?"follow":"field":"attract";!document.hidden&&!l&&!h&&t.sampleFrame(V),t.draw(c??r,G,a.reduced,st,ht),c?(n.render(c.events,!l&&!h&&!P()&&c.player.spraying,c.player.water,a.volume,!l&&!h&&!P()&&c.phase==="combat"?"game":"calm",c.enemies.length,!l&&!h&&!P()&&c.player.thrusting),c.events.length=0):n.render(r.events,!1,r.player.water,a.volume,"calm"),requestAnimationFrame(F)}e&&nt(!0),requestAnimationFrame(F)}const kh=document.querySelector("#street");if(!kh)throw new Error("Missing street canvas");kh.tabIndex=-1;Cw(kh);function Cw(i){const t=new URLSearchParams(location.search);try{Aw(i,new fw(i),t.get("short")==="1")}catch(e){const n=document.createElement("p");n.setAttribute("role","alert"),n.className="startup-error",n.textContent="Streetbusters could not open the street. Try a browser with WebGL 2 enabled, then reload.",document.body.append(n),console.error(e)}}
