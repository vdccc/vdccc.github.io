(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const up={width:["jet","M13 26H19V21H13ZM16 17V5M11 17L4 8M21 17L28 8"],reach:["jet","M4 13H10V19H4ZM14 16H28M22 10L28 16L22 22M14 9H18M14 23H18"],force:["jet","M5 23A12 12 0 1 1 27 23M16 20L24 11M14 20A2 2 0 1 0 18 20A2 2 0 1 0 14 20M8 16H9M16 8V9"],tank:["jet","M11 8V4H21V8M7 8H25V27H7ZM7 18Q12 14 16 18T25 18"],refill:["jet","M16 5Q8 15 8 20A8 8 0 0 0 24 20Q24 15 16 5ZM12 19H20M16 15V23"],recycle:["jet","M6 13A10 10 0 0 1 24 10L26 13M26 7V13H20M26 19A10 10 0 0 1 8 22L6 19M6 25V19H12"],sprinkler:["works","M8 27H24M16 27V18M12 17H20M14 13Q9 4 4 12M18 13Q23 4 28 12M16 8V4"],barrier:["works","M4 10H28V20H4ZM7 20V26M25 20V26M6 20L13 10M13 20L20 10M20 20L27 10"],helper:["gear","M6 10H26V25H6ZM16 10V5M14 5H18M12 16V18M20 16V18M3 15V20M29 15V20"],permit:["works","M7 5H20L25 10V27H7ZM19 5V11H25M11 18L15 22L21 15"],economy:["works","M6 9C6 3 26 3 26 9S6 15 6 9V23C6 29 26 29 26 23V9M6 16C6 22 26 22 26 16"],rotor:["gear","M11 12H21L24 18L16 25L8 18ZM3 8H11M21 8H29M7 8V15M25 8V15M14 17H18"],ring:["gear","M5 16A11 11 0 1 0 27 16A11 11 0 1 0 5 16M11 16A5 5 0 1 0 21 16A5 5 0 1 0 11 16"],gate:["gear","M9 5H5V27H9M23 5H27V27H23M18 6L11 17H21L14 26"],coil:["gear","M4 16H9C9 5 24 5 24 12S8 20 8 13S23 5 23 16S8 27 8 20S23 13 23 16H28"],magnet:["gear","M5 6H12V17A4 4 0 0 0 20 17V6H27V17A11 11 0 0 1 5 17ZM5 11H12M20 11H27"],surge:["evolution","M16 5L12 16H20L16 27M9 10Q4 16 9 22M23 10Q28 16 23 22"],wing:["evolution","M13 13H19V19L16 23L13 19ZM9 13L4 10L7 18L10 19M23 13L28 10L25 18L22 19M16 9V6"],patch:["supply","M12 5H20V12H27V20H20V27H12V20H5V12H12Z"],flush:["supply","M16 4Q8 14 8 19A8 8 0 0 0 24 19Q24 14 16 4ZM12 19Q12 23 16 23"],voucher:["supply","M4 8H28V13A3 3 0 0 0 28 19V24H4V19A3 3 0 0 0 4 13ZM19 8V11M19 15V17M19 21V24M9 16H14"]};function Ff(s,t){const[e,n]=up[t];s.dataset.stamp=e;const i=document.createElement("span");i.className="part-stamp",i.setAttribute("aria-hidden","true");const r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.setAttribute("viewBox","0 0 32 32");const o=document.createElementNS(r.namespaceURI,"path");o.setAttribute("d",n),r.append(o),i.append(r),s.prepend(i)}const Of=-140,fp=280,jr="M40.15 127.5a62 62 0 1 1 79.7 0",dp=Array.from({length:41},(s,t)=>{const e=t%5===0;return`<path d="M80 10v${e?7:3.4}" transform="rotate(${Of+t*7} 80 80)" stroke="${e?"#ffe4aa":"#9b8764"}" stroke-width="${e?2.2:1.2}"/>`}).join("");class pp{constructor(t){this.meter=t;const e=t.id;this.root.className="pump-dial",t.before(this.root),this.root.innerHTML=`
      <div class="pump-suspension" aria-hidden="true"><div class="pump-unit">
      <div class="pump-glass">
        <svg viewBox="0 0 160 160" fill="none" focusable="false">
          <defs>
            <pattern id="${e}-ink" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="0.85" fill="#06151d" opacity=".48"/></pattern>
            <clipPath id="${e}-well"><circle cx="80" cy="80" r="52"/></clipPath>
          </defs>
          <circle class="pump-housing" cx="80" cy="80" r="77.5" fill="#d1a96b" stroke="#100f18" stroke-width="4.5"/>
          <path d="M25 29 47 13 70 7M94 7l12 4 9 5M8 81l1 14 12 22M50 145l18 6" stroke="#fff0b0" stroke-width="2.2" stroke-linecap="square"/>
          <circle cx="80" cy="80" r="71" fill="#263741" stroke="#181522" stroke-width="3"/>
          <circle cx="80" cy="80" r="55" fill="#142833" stroke="#10131d" stroke-width="4"/>
          <g clip-path="url(#${e}-well)">
            <path d="M21 21h118v117H21z" fill="#22364a"/>
            <path d="M26 27h109l-109 54zm0 69 110-46v89H26z" fill="#142733"/>
            <path d="M24 24h112v113H24z" fill="url(#${e}-ink)"/>
            <g class="pump-level"><g class="pump-ripple">
              <path class="pump-liquid" d="M-25 0q12 -10 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0v118H-25z"/>
              <path class="pump-sheen" d="M-24 0q13 -6 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0"/>
              <path d="M-24 12q14 -9 28 -3t26 1t30 -4t23 3t21 2t27 -2t26 2t31 3" stroke="#91ffe9" stroke-width="1.25" opacity=".65"/>
              <path d="M-24 18q18 -8 34 0t28 6l27 10 29 -6 25 4 29 -8 35 13v81H-24z" fill="#113846" opacity=".43"/>
              <path d="M-25 25h208v93H-25z" fill="url(#${e}-ink)"/>
            </g></g>
          </g>
          ${dp}
          <path class="pump-rail" d="${jr}" pathLength="100" stroke="#121019" stroke-width="10"/>
          <path d="${jr}" stroke="#3b4650" stroke-width="6.5"/>
          <path class="pump-ghost" d="${jr}" pathLength="100" stroke-width="6.5" stroke-dasharray="100 100"/>
          <path class="pump-arc" d="${jr}" pathLength="100" stroke-width="6.5" stroke-dasharray="100 100"/>
          <g class="pump-trail-needle"><path d="M80 14l-2.6 9h5.2z" fill="#f3c278" opacity=".65"/></g>
          <g class="pump-needle"><path d="M80 12l-5.8 12H86z" fill="#ffefb0" stroke="#121019" stroke-width="2.2"/></g>
          <g class="pump-seal">
            <path d="M145 73h11l3 4v6l-3 4h-11" fill="#192c33" stroke="#88a5a1" stroke-width="1.25"/>
            <path class="pump-seal-light" d="M152 76v8m4-6v4" stroke-width="1.4"/>
          </g>
          <g class="pump-crank-hub">
            <circle cx="142" cy="80" r="7" fill="#12242d" stroke="#759392" stroke-width="1.3"/>
            <g class="pump-crank-handle">
              <path d="M142 80v8l4 4" stroke="#10252e" stroke-width="5.6" stroke-linecap="round"/>
              <path d="M142 80v8l4 4" stroke="#e0b371" stroke-width="2.6" stroke-linecap="round"/>
              <circle cx="142" cy="80" r="2" fill="#eacb8b"/>
            </g>
          </g>
          <path d="M61 122h38l-4 4H65z" class="pump-indicator" stroke="#100f18" stroke-width="1.5"/>
          <g stroke="#7d9997" stroke-width="1.2"><path d="m18.7 35.6 3.4 -2m115.8 0 3.4 2M77.5 152h5"/></g>
        </svg>
        <div class="pump-type"><span class="pump-kicker">TANK</span><strong class="pump-amount"><b></b> <small>L</small></strong><span class="pump-state"></span></div>
        <div class="pump-thruster"><i></i><span></span></div>
      </div>
      <div class="pump-leaks">
        <svg class="pump-spatter" viewBox="0 0 96 58" focusable="false">
          <g class="pump-stream pump-stream-hose">
            <path d="M2 28c10 2 22-4 33-11l19-9 5 5 17-8 9 2-9 9 14 2 4 4-17 1-10 9 19 3 7 11-27-6-14 3-10-4-13 1-14-6-13-1Z"/>
            <path class="pump-water-cut" d="m18 30 18-7 12 1 11-6 10-1-11 7-10 5 18 2-16 5-15-6Z"/>
            <path class="pump-spatter-sheen" d="m15 28 16-6 8-5m13 7 17-7 10-2m-30 20 13 3 12-1"/>
          </g>
          <g class="pump-stream pump-stream-jet">
            <path d="M2 29c10-1 18-12 30-16L57 4 69 1l-6 8 15-6 14 1-14 9-12 3 16 1-13 6-21 2-8 5-21 4-15-1Z"/>
            <path class="pump-water-cut" d="m18 28 15-10 24-7-10 6 16-2-26 10-15 5Z"/>
            <path class="pump-spatter-sheen" d="m14 26 16-10 21-7m0 12 15-5"/>
          </g>
          <g class="pump-stream pump-stream-dual">
            <path d="M2 28c11 1 19-9 33-15L55 7l12-6-3 9 18-6 12 3-15 9-10-1-14 10 23 1 16 10-13 3 14 9-5 5-16-9-13 5-18-6-9 2-15-8-16-3Z"/>
            <path class="pump-water-cut" d="m17 29 20-10 20-6-7 7-12 7 19 4 14-1 14 8-16-1-10 6-15-9-15 1Z"/>
            <path class="pump-spatter-sheen" d="m13 28 16-8 12-6m12 6 11-6 14-3M35 32l14 3 10 5 13-2"/>
          </g>
          <g class="pump-flare">
            <path d="m12 29 11-12 2 8 16-5-7 10 11 4-18 2-3 6-5-7-8-1Z"/>
            <path class="pump-spatter-sheen" d="m18 31 10-1 5-4"/>
          </g>
        </svg>
        <i></i><i></i><i></i><i></i><i></i>
      </div></div></div>`,this.root.append(t),this.readout=this.root.querySelector(".pump-amount"),e==="water-meter"&&(this.readout.id="water-value"),this.value=this.readout.querySelector("b"),this.label=this.root.querySelector(".pump-state"),this.jet=this.root.querySelector(".pump-thruster span")}meter;root=document.createElement("div");value;readout;label;jet;ratio=-1;draw(t){const e=Math.max(1,t.tank),n=Math.max(0,Math.min(e,t.water)),i=n>0&&t.spraying,r=n>0&&t.thrusting,o=i&&r?"dual":i?"hose":r?"jet":"idle";this.root.dataset.pressure!==o&&(this.root.dataset.pressure=o);const a=Math.ceil(n);this.meter.max!==e&&(this.meter.max=e),this.meter.value!==a&&(this.meter.value=a);const c=Math.round(100*n/e);c!==this.ratio&&(this.ratio=c,this.root.style.setProperty("--arc-gap",String(100-c)),this.root.style.setProperty("--needle",`${Of+fp*c/100}deg`),this.root.style.setProperty("--level",`${130-c}px`));const l=String(a);this.value.textContent!==l&&(this.value.textContent=l);const h=t.refilling?"refill":n<=0?"empty":n<=e*.2?"low":i||r?"flow":n>=e?"full":"idle";this.root.dataset.state!==h&&(this.root.dataset.state=h);const u={refill:"Filling",empty:"Empty",low:"Reserve",flow:o==="dual"?"Max load":o==="hose"?"Hose on":"Jet feed",full:"Tank full",idle:"Standby"}[h];this.label.textContent!==u&&(this.label.textContent=u);const f=r?"thrust":t.gliding?"coast":n>0?"ready":"dry";this.root.dataset.jet!==f&&(this.root.dataset.jet=f,this.jet.textContent={thrust:"THRUST",coast:"COASTING",dry:"JET DRY",ready:"JET READY"}[f])}}class mp{panel=document.getElementById("field-cluster");health=document.getElementById("health-value");healthMeter=document.getElementById("health-meter");points=document.getElementById("civic-points");pressure=document.getElementById("structural-pressure");motion=matchMedia("(prefers-reduced-motion: reduce)");player;priorHealth=-1;priorPoints=-1;priorPressure=-1;turns=[];tick(t,e,n,i){this.turns[e]?.cancel(),i&&(this.turns[e]=t.animate([{opacity:.74,transform:`translateY(${n?2:-2}px)`},{opacity:1,transform:"translateY(0)"}],{duration:230,easing:"cubic-bezier(.15,.55,.3,1)"}))}draw(t){const e=this.motion.matches||document.documentElement.dataset.reduced==="true",n=this.player!==t.player;if(this.player=t.player,e||n)for(const c of this.turns)c?.cancel();const i=!e&&!n,r=Math.max(0,Math.min(100,Math.ceil(t.player.hp)));r!==this.priorHealth&&(this.panel.style.setProperty("--health-gap",String(100-r)),this.panel.style.setProperty("--health-turn",`${45+r*2.7}deg`),this.panel.dataset.vital=r<=28?"critical":r<=56?"strained":"safe",this.health.textContent=`${r} HP`,this.healthMeter.value=r,this.tick(this.health,0,r>this.priorHealth,i),this.priorHealth=r);const o=Math.floor(t.points);o!==this.priorPoints&&(this.points.textContent=String(o),this.tick(this.points,1,o>this.priorPoints,i),this.priorPoints=o);const a=Math.round(t.pressure*10);a!==this.priorPressure&&(this.pressure.textContent=(a/10).toFixed(1),this.tick(this.pressure,2,a>this.priorPressure,i),this.priorPressure=a)}}const fh=["performance","balanced","ultra"],Bf={ultra:{maxDpr:2,pixels:43e5,effects:1},balanced:{maxDpr:1,pixels:2e6,effects:.57},performance:{maxDpr:.76,pixels:9e5,effects:.3}};function Hf(s){return s==="ultra"||s==="balanced"||s==="performance"?s:"auto"}function gp(s,t,e,n){const{maxDpr:i,pixels:r}=Bf[s];return Math.min(n,i,Math.sqrt(r/Math.max(1,t*e)))}class xp{mode="auto";index=2;time=0;frames=0;slow=0;stableWindows=0;get tier(){return this.mode==="auto"?fh[this.index]:this.mode}select(t){t!==this.mode&&(this.mode=t,this.index=2,this.time=this.frames=this.slow=this.stableWindows=0)}sample(t){if(this.mode!=="auto"||t<=0||t>=.5||(this.time+=t,this.frames++,t>.025&&this.slow++,this.time<1.6))return;const e=this.time/this.frames,n=this.slow/this.frames;e>.023||n>.28?(this.index=Math.max(0,this.index-1),this.stableWindows=0):e<.018&&n<.06?(this.stableWindows++,this.stableWindows>=4&&(this.index=Math.min(fh.length-1,this.index+1),this.stableWindows=0)):this.stableWindows=0,this.time=this.frames=this.slow=0}}const vp={croatia:{name:"Croatia",site:"Luka District",code:"HR–01"},europe:{name:"Central Europe",site:"Tram Quarter",code:"CE–02"},canada:{name:"Canada",site:"Northbank",code:"CA–03"}},ii={planter:{name:"Planter",cost:8,hp:34,description:"Absorbs nearby sludge and briefly blocks machines, but breaks easily."},barrier:{name:"Technical Debt",cost:6,hp:180,description:"Reinforced barricade that resists enemy strikes; expires when the shift ends."},sprinkler:{name:"Sprinkler",cost:18,hp:28,description:"Softens bots and cleans pavement. Clustered heads share one line and lose pressure."},tap:{name:"Field tap",cost:22,hp:38,description:"A backup tap that refills an idle hose automatically."}},Zo={width:{name:"Mist Conduct",description:"Widen the hose stream by 25%."},reach:{name:"Extended Jurisdiction",description:"Spray 1.5 m farther."},force:{name:"Water Under Pressure",description:"Increase knockback and saturation."},tank:{name:"Context Window",description:"Add 25 L to your tank and refill the extra space."},refill:{name:"Constitutional Plumbing",description:"Refill 40% faster."},recycle:{name:"Prompt Caching",description:"Use 12% less water per second of spraying."},sprinkler:{name:"Prompt Injection",description:"Adds a light sprinkler pulse every 9, 7, or 5 seconds at ranks 1–3."},barrier:{name:"Debt Restructuring",description:"Existing and new barricades and planters gain 40 HP."},helper:{name:"AGI Soon™",description:"Clanker field grants recharge faster."},permit:{name:"Hallucinated Permit",description:"Your next repair costs 4 CP instead of 10 CP."},economy:{name:"Token Economy",description:"Earn 2 extra CP from neighbor requests and end-of-wave grants."}},Ye=192,_e={courier:{cost:1,hp:18,speed:3.05,radius:.34,mass:.77,reward:2,hit:8},clerk:{cost:1,hp:20,speed:2.15,radius:.39,mass:1,reward:2,hit:11},sludge:{cost:1,hp:21,speed:1.65,radius:.46,mass:.8,reward:2,hit:8},dozer:{cost:4,hp:92,speed:1.35,radius:.62,mass:4,reward:6,hit:26},inspector:{cost:3,hp:45,speed:1.85,radius:.42,mass:1.3,reward:4,hit:19},drone:{cost:3,hp:32,speed:1.9,radius:.45,mass:1.2,reward:4,hit:11},replicator:{cost:6,hp:110,speed:1.05,radius:.66,mass:3.5,reward:8,hit:22},developer:{cost:5,hp:80,speed:1.42,radius:.63,mass:3.8,reward:7,hit:18},permit:{cost:0,hp:180,speed:1.05,radius:.87,mass:7,reward:16,hit:32},fund:{cost:0,hp:230,speed:1.15,radius:.97,mass:8,reward:18,hit:39},market:{cost:0,hp:345,speed:1.15,radius:1.05,mass:10,reward:26,hit:52}},Ls={drone:{radius:1.35,windup:.85},developer:{radius:2.1,windup:1.55},permit:{radius:2.1,windup:1.35},fund:{radius:2.8,windup:1.15},market:{radius:3,windup:1.7}},_p={permit:"The Permit Office is filing a claim. Spray it hard during the windup to shred the paperwork.",fund:"The Property Fund aims at where you were. Bait its buyout away from the neighborhood.",market:"The Housing Market opens its shutters after stamping. Dodge the stamp, then soak the core."},Mp={3:"permit",6:"fund",10:"market"},Ho={3:"Your hose now uses 15% more water per second. Procurement calls it extended streaming.",4:"Dispatch to the Tram Quarter. Upgrades and civic points carry over.",5:"One public tap has closed. The other remains on the municipal supply.",7:"Dispatch to Northbank. The old rail yard is now a construction zone.",9:"Barricade permits are revoked. Existing barriers lose HP during combat.",10:"The Housing Market is inbound. Hold at least one objective until the clock runs out."},yp=[{question:"How does this shit work?",answer:"Hold LMB to spray, RMB to burst, and Space for a pulse. Buy defenses during prep. I can write your work order, but I cannot get the hose wet for you."},{question:"Why is my water gone?",answer:"Stop spraying beside an active blue tap to refill automatically. An empty tank still gives you a weak trickle. You're absolutely right. Water should not have a token limit."},{question:"Why are there more bots?",answer:"More units are budgeted each wave. A cleaner district earns more civic points but attracts more investment. I regret to inform you that your street has scaled."},{question:"Can I win?",answer:"Keep an objective standing through ten waves to complete the run. Rezoning still goes through. I can help draft an appeal, but not a lease."},{question:"Fix my build.",answer:"Put a barrier and a sprinkler near the objective, leaving a lane open. Use the pulse to buy time to refill. I have prepared a patch. Permission to turn on the tap?"}],bp={prep:"Preparation",combat:"Defense",upgrade:"Equipment",eviction:"Rezoned",defeat:"Evacuation",summary:"Report"},Sp=["planter","barrier","sprinkler","tap"],wp=new Intl.NumberFormat,Je=s=>wp.format(Math.round(s)),Ep=s=>`${Math.round(s*100)}%`,Sc=()=>document.documentElement.classList.contains("touch-play"),Pr=s=>Sc()?s.replace(/Tap E/g,"Tap Use"):s;function Yt(s){return document.getElementById(s)}function Ln(s,t){s.textContent!==t&&(s.textContent=t)}function Ne(s,t){s.hidden!==t&&(s.hidden=t)}function le(s,t=String){const e=Yt(s);let n;return i=>{i!==n&&(n=i,Ln(e,t(i)))}}function mn(s,t){Yt(s).addEventListener("click",t)}function Tp(s){return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function Ap(s,t,e){s.max!==e&&(s.max=e),s.value!==t&&(s.value=t)}function Vo(s,t){const e=t?"true":"false";s.getAttribute("aria-pressed")!==e&&s.setAttribute("aria-pressed",e)}function Vn(s,t,e,n=""){const i=document.createElement(t);return n&&(i.className=n),i.textContent=e,s.append(i),i}function kl(s,t=""){const e=document.createElement("button");return e.type="button",e.className=t,s.append(e),e}function Cp(s,t,e,n){const i=ii[t],r=kl(s,"build-button");r.dataset.kind=t,r.title=`${i.name} · ${i.cost} civic points. ${Pr(i.description)}`,r.setAttribute("aria-label",`${i.name}, ${i.cost} civic points`),r.setAttribute("aria-description",Pr(i.description)),r.setAttribute("aria-pressed","false");const o=document.createElementNS("http://www.w3.org/2000/svg","svg"),a=document.createElementNS(o.namespaceURI,"use");o.setAttribute("aria-hidden","true"),a.setAttribute("href",`#${t}-icon`),o.append(a),r.append(o);const c=String(e+1);return r.setAttribute("aria-keyshortcuts",c),Vn(r,"kbd",c).setAttribute("aria-hidden","true"),Vn(r,"span",i.name,"tool-name"),Vn(r,"span",String(i.cost),"tool-cost"),r.addEventListener("click",()=>n(t)),{choice:r,kind:t,cost:i.cost}}function Rp(s){return s.map.objectives.some(({hp:t,capacity:e})=>t>0&&t<=e*.25)?"An objective is close to being claimed.":s.player.hp<=28?"Low health. Keep clear of the machines.":s.player.water<=s.player.tank*.2?"Low water. Refill at a blue tap.":""}const Pp={"Marina Flats":"Marina","Old Post House":"Post","Market Square":"Market","Co-op Housing":"Co-op","Tram Depot":"Depot","Union Square":"Union","Northbank Co-op":"Northbank","Maple Court":"Maple","Library Commons":"Library"};function Lp(s,t){const e=document.createElement("div");e.className="objective",Vn(e,"span",t,"objective-full"),Vn(e,"span",Pp[t]??t,"objective-short").setAttribute("aria-hidden","true"),e.title=t;const n=Vn(e,"strong",""),i=document.createElement("progress");return i.setAttribute("aria-label",`${t} integrity`),e.append(i),s.append(e),{row:e,value:n,bar:i,shown:-1}}class Ip{root=Yt("hud");skip=Yt("skip-prep");phase=le("phase-name",t=>bp[t]);wave=le("wave-number",t=>`Wave ${t}`);time=le("wave-clock",Tp);instruments=new mp;pulse=le("pulse-status",t=>t?`${t}s`:"Ready");districtCode=le("district-code");districtName=le("district-name");water=new pp(Yt("water-meter"));chain=Yt("scrap-chain");chainCount=le("scrap-chain-count",t=>`${t}×`);chainLabel=le("scrap-chain-label");chainProgress=-1;objectives=Yt("objective-list");trackedObjectives=null;gauges=[];build=Yt("build-tools");tools;hint=le("build-hint");interaction=Yt("interaction");interactionKey=Yt("interaction-key");interactionLabel=le("interaction-label");warning=Yt("warning");notice=Yt("notice");noticeSpeaker=le("notice-speaker");noticeText=le("notice-text");policy=Yt("policy-notice");policyText=le("policy-text");constructor(t){const e=Yt("build-buttons");this.tools=Sp.map((n,i)=>Cp(e,n,i,t.select)),mn("skip-prep",t.skip),mn("pause-game",t.pause),this.measureHudHeader(),this.mountLeftRail()}measureHudHeader(){const t=this.root.querySelector(".hud-top");t&&new ResizeObserver(()=>{if(this.root.hidden)return;const e=t.getBoundingClientRect().bottom-this.root.getBoundingClientRect().top;this.root.style.setProperty("--hud-header-end",`${Math.ceil(e)}px`)}).observe(t)}mountLeftRail(){const t=this.root.querySelector(".hud-overview"),e=this.objectives.closest(".objectives");if(!t||!e)return;const n=matchMedia("(min-width: 1100px) and (min-height: 720px)"),i=[e,this.build,this.policy].map(c=>{const l=document.createComment("Compact HUD position");return c.before(l),{node:c,home:l}});let r=!1;const o=()=>{if(r&&!this.root.hidden){const c=t.getBoundingClientRect().bottom-this.root.getBoundingClientRect().top;this.root.style.setProperty("--hud-rail-end",`${Math.ceil(c)}px`)}else this.root.style.removeProperty("--hud-rail-end")};new ResizeObserver(o).observe(t);const a=()=>{const c=n.matches&&!Sc();if(c===r)return;r=c;const l=document.activeElement;for(const{node:h,home:u}of i)r?t.append(h):u.after(h);this.root.classList.toggle("hud-left-stacked",r),o(),l instanceof HTMLElement&&document.activeElement!==l&&this.root.contains(l)&&l.focus({preventScroll:!0})};n.addEventListener("change",a),new MutationObserver(a).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),a()}draw(t,e,n){const{phase:i,player:r}=t,o=vp[t.map.district];this.root.dataset.phase!==i&&(this.root.dataset.phase=i),this.districtCode(o.code),this.districtName(o.site),this.phase(i),this.wave(t.wave),this.time(Math.max(0,Math.ceil(t.timer))),this.instruments.draw(t),Ne(this.skip,i!=="prep"),this.water.draw(r),this.drawChain(t),this.pulse(Math.max(0,Math.ceil(r.pulseCooldown))),this.drawObjectives(t.map.objectives),this.drawTools(t,n),this.drawBulletins(t,e)}drawChain(t){const e=t.streak,n=e?.badge;if(t.phase!=="combat"||!e||!n){Ne(this.chain,!0);return}this.chainCount(e.count),this.chainLabel(n);const i=e.count>=16?"3":e.count>=6?"2":"1";this.chain.dataset.tier!==i&&(this.chain.dataset.tier=i);const r=Math.round(e.progress*100);this.chainProgress!==r&&(this.chainProgress=r,this.chain.style.setProperty("--chain",String(r/100))),Ne(this.chain,!1)}drawObjectives(t){this.trackedObjectives!==t&&(this.trackedObjectives=t,this.objectives.replaceChildren(),this.gauges=t.map(({name:e})=>Lp(this.objectives,e)));for(let e=0;e<t.length;e++){const{hp:n,capacity:i}=t[e],r=this.gauges[e],{row:o,value:a,bar:c}=r,l=Math.max(0,Math.ceil(n));if(r.shown===l&&c.max===i)continue;r.shown=l;const h=l===0?"lost":l<=i*.25?"low":"intact";o.dataset.state!==h&&(o.dataset.state=h),Ln(a,l?String(l):"Lost"),Ap(c,l,i)}}drawTools(t,e){const n=t.phase==="prep";Ne(this.build,!n),this.build.dataset.placement!==e.state&&(this.build.dataset.placement=e.state);const i=e.preview?e.preview.valid?"valid":"blocked":"none";this.build.dataset.preview!==i&&(this.build.dataset.preview=i);const r=String(e.suggestions.length);this.build.dataset.options!==r&&(this.build.dataset.options=r),this.hint(e.hint);for(const{choice:o,kind:a,cost:c}of this.tools){const l=a===t.build,h=!n||!l&&t.points<c;o.disabled!==h&&(o.disabled=h),Vo(o,l)}}drawBulletins(t,e){const{interaction:n,notice:i}=t;if(n){const c=Sc();this.interactionLabel(Pr(n.label)),Ne(this.interactionKey,c||n.kind==="refill")}Ne(this.interaction,!n);const r=Rp(t);Ln(this.warning,r),Ne(this.warning,!r);const o=t.phase==="prep"?Ho[t.wave]:void 0;o&&this.policyText(o),Ne(this.policy,!o);const a=i&&i.text!==o&&(!i.subtitle||e);a&&(this.noticeSpeaker(i.speaker),this.noticeText(Pr(i.text))),Ne(this.notice,!a)}}function dh(s,t,e){const n=Yt(s),i=Yt(`${s}-value`),r=()=>Ln(i,Ep(n.valueAsNumber));n.valueAsNumber=t,r(),n.addEventListener("input",()=>{r();const o=n.valueAsNumber;e(s==="volume"?{volume:o}:{sensitivity:o})})}function Dp(s,t){dh("volume",s.volume,t),dh("sensitivity",s.sensitivity,t);const e=Yt("graphics-quality");e.value=s.graphics,e.addEventListener("change",()=>t({graphics:Hf(e.value)}));const n=Yt("reduce-effects");n.checked=s.reduced,document.documentElement.dataset.reduced=String(n.checked),n.addEventListener("change",()=>{document.documentElement.dataset.reduced=String(n.checked),t({reduced:n.checked})});const i=Yt("subtitles");i.checked=s.subtitles,i.addEventListener("change",()=>t({subtitles:i.checked}))}class Up{answer=Yt("answer");forecast=le("clanker-forecast");grant=Yt("clanker-grant");selected=null;constructor(t){const e=Yt("questions");for(const{question:n,answer:i}of yp){const r=kl(e);r.textContent=n,r.setAttribute("aria-pressed","false"),r.addEventListener("click",()=>this.reply(r,i))}mn("close-helper",t)}reset({forecast:t,notice:e}){this.selected&&Vo(this.selected,!1),this.selected=null,Ln(this.answer,"Choose a question to get field advice."),this.forecast(t),e?.grant&&Ln(this.grant,e.text),Ne(this.grant,!e?.grant)}reply(t,e){this.selected!==t&&(this.selected&&Vo(this.selected,!1),this.selected=t,Vo(t,!0),Ln(this.answer,Pr(e)))}}function Vf(s){return`Neighbors’ Commendation · ${Je(s)} residents helped`}class kp{total=le("score-total",Je);wavePoints=le("score-waves",Je);clean=le("score-clean",Je);defense=le("score-defense",Je);assistance=le("score-helped",Je);efficiency=le("score-efficiency",Je);chain=le("score-chain",Je);waves=le("record-waves",Je);helped=le("record-helped",Je);disabled=le("record-disabled",Je);longest=le("record-chain",Je);water=le("record-liters",t=>`${Je(t)} L`);title=le("summary-title");caption=le("summary-caption");commendation=le("summary-distinction");draw(t,e){const{score:n}=t;this.title(t.evicted?"YOU HAVE BEEN EVICTED":"EMERGENCY EVACUATION"),this.caption(t.evicted?"Shift complete. The city has rezoned the block. Your lease was outside the context window.":"The work order closed before the shift was complete."),this.total(n.total),this.wavePoints(n.waves),this.clean(n.clean),this.defense(n.defense),this.assistance(n.helped),this.efficiency(n.efficiency),this.chain(n.chain),this.waves(t.completed),this.helped(t.helped),this.disabled(t.disabled),this.longest(t.streak?.best??0),this.water(t.liters),this.commendation(t.evicted&&t.helped>=e?Vf(t.helped):`Help at least ${e} residents and finish the shift to earn a Neighbors’ Commendation.`)}}function Np(s,t,e,n){return s?s.phase==="summary"?"summary":s.phase==="defeat"?"evacuation":s.phase==="eviction"?"stamp":t?"settings":e?"helper":s.phase==="upgrade"?"upgrade":"field":n?"settings":"dispatch"}class zp{constructor(t,e,n){this.actions=t,this.settings=e,this.commendationTarget=n,this.field=new Ip(t),this.clanker=new Up(t.closeHelper),Dp(e,t.settings),mn("start-run",()=>t.start(!1)),mn("start-short",()=>t.start(!0)),mn("open-settings",()=>this.configure(!0)),mn("settings-back",()=>this.configure(!1)),mn("resume-game",t.resume),mn("pause-restart",t.restart),mn("pause-menu",t.menu),mn("evacuation-restart",t.restart),mn("summary-restart",t.restart),mn("summary-menu",t.menu),document.addEventListener("keydown",i=>this.modalKeys(i))}actions;settings;commendationTarget;dispatch=Yt("dispatch");hud=Yt("hud");street=document.getElementById("street");cover=Yt("cover");overlays={settings:Yt("settings"),helper:Yt("helper"),upgrade:Yt("upgrade"),stamp:Yt("stamp"),evacuation:Yt("evacuation"),summary:Yt("summary")};field;clanker;report=new kp;menuBest=le("menu-best",Je);summaryBest=le("summary-best",Je);menuCommendation=Yt("menu-distinction");surface="dispatch";configuring=!1;drawProgress(t){t&&Ln(this.menuCommendation,Vf(t)),Ne(this.menuCommendation,!t)}draw(t,e,n,i,r){const o=Np(t,e,n,this.configuring);t||this.menuBest(i);const a=o!==this.surface;if(o==="summary"&&t?(a&&this.report.draw(t,this.commendationTarget),this.summaryBest(i)):t&&(o==="field"||a)&&this.field.draw(t,this.settings.subtitles,r),t&&o==="stamp"){const c=String(t.stamp>=.4);this.cover.dataset.departing!==c&&(this.cover.dataset.departing=c)}a&&(o==="settings"&&this.drawSettings(!!t),t&&o==="helper"&&this.clanker.reset(t),t&&o==="upgrade"&&this.drawUpgrade(t)),this.show(o,!!t)}configure(t){this.configuring=t,t&&this.drawSettings(!1),this.show(t?"settings":"dispatch",!1)}drawSettings(t){const e=t?"Shift paused":"Settings",n=t?"Your work order is on hold.":"Adjust audio, aim, effects and subtitles.";Ln(Yt("settings-title"),e),Ln(Yt("settings-caption"),n),Ne(Yt("settings-back"),t),Ne(Yt("resume-game"),!t),Ne(Yt("pause-restart"),!t),Ne(Yt("pause-menu"),!t)}drawUpgrade(t){Ln(Yt("upgrade-caption"),`Wave ${t.wave} cleared. Pick one to continue.`);const e=Yt("upgrade-choices");e.replaceChildren();for(const[n,i]of t.choices.entries())this.mountUpgrade(e,t,i,n)}mountUpgrade(t,e,n,i){const r=Zo[n],o=kl(t,"upgrade-choice"),a=String(i+1);o.setAttribute("aria-keyshortcuts",a),Ff(o,n),Vn(o,"strong",r.name),Vn(o,"span",r.description,"upgrade-description");const c=Vn(o,"span",`Level ${e.levels[n]+1}/3`,"upgrade-level");Vn(c,"kbd",a).setAttribute("aria-hidden","true"),o.addEventListener("click",()=>this.actions.upgrade(n))}show(t,e){const n=t!=="dispatch"&&t!=="field";if(Ne(this.dispatch,e),Ne(this.hud,!e||t==="summary"||t==="stamp"||t==="evacuation"),t===this.surface)return;const i=this.surface;this.surface=t,this.dispatch.inert=n,this.hud.inert=n,this.street.inert=n,Ne(this.cover,!n),this.cover.dataset.surface=t;for(const[r,o]of Object.entries(this.overlays))Ne(o,r!==t);n?this.overlays[t].querySelector("h2")?.focus({preventScroll:!0}):t==="field"?this.street.focus({preventScroll:!0}):Yt(i==="settings"?"open-settings":"game-title").focus({preventScroll:!0})}modalKeys(t){if(this.cover.hidden)return;if(t.key==="Escape"&&this.configuring){this.configure(!1);return}if(t.key!=="Tab")return;const e="button:not([disabled]):not([hidden]), input:not([disabled]), a[href]:not([hidden])",n=this.cover.querySelector(":scope > :not([hidden])")?.querySelectorAll(e);if(!n?.length){t.preventDefault();return}const i=n[0],r=n[n.length-1],o=document.activeElement;o&&o.matches(e)&&o!==(t.shiftKey?i:r)||(t.preventDefault(),(t.shiftKey?r:i).focus())}}const br=256,Fp=[13982779,7519924,15181891,9545392,11233664,6982593,10663044,12884848];class Op{parts=[];cache=[];next=0;clear(){for(;this.parts.length;)this.cache.push(this.parts.pop());this.next=0}shatter(t,e=0,n){let i=(t.livery^Math.imul(t.id,73244475))>>>0;const r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,o=_e[t.kind].radius,a=o>.8?9:o>.48?6:4,c=a+(e>=20?2:e>=3?1:0);for(let l=0;l<c;l++){let h;this.parts.length===br?h=this.parts[this.next++%br]:(h=this.cache.pop()??{},this.parts.push(h));const u=t.facing+(l+r()*.4)*Math.PI*2/c;h.shape=l>=a?1:l%3;const f=h.shape===1,d=(f?2:1.18)+r()*(f?3.2:2);h.x=h.originX=t.x+Math.sin(u)*o*.5,h.z=h.originZ=t.z+Math.cos(u)*o*.5,h.y=(t.kind==="drone"?1.15:.25)+r()*o;const p=f?.31:.18;h.vx=Math.sin(u)*d+Math.max(-3,Math.min(3,(t.vx??0)*p)),h.vz=Math.cos(u)*d+Math.max(-3,Math.min(3,(t.vz??0)*p)),n&&(h.vx+=(t.x-n.x)*3.8,h.vz+=(t.z-n.z)*3.8),h.vy=(f?2.8:1.25)+r()*2.9,h.spin=(r()<.5?-1:1)*(f?10:4.7)*(.58+r()),h.angle=u,h.size=(.18+r()*.23+(f?.1:0))*Math.sqrt(o/.4),h.age=0,h.life=1.6+r()*1.45,h.color=h.shape===0?3292489:h.shape===2?10726059:Fp[t.livery&7]}}jet(t,e,n,i,r,o,a=0){for(const c of this.parts){const l=c.x-t.x,h=c.z-t.z,u=l*e+h*n;if(u<0||u>i||Math.abs(l*n-h*e)>r+u*a+c.size*.4)continue;const f=Math.min(7,o/Math.max(.27,c.size));c.vx=Math.max(-9,Math.min(9,c.vx+e*f)),c.vz=Math.max(-9,Math.min(9,c.vz+n*f)),c.vy=Math.min(5.8,c.vy+f*.17),c.spin=Math.min(13,c.spin+f*.5)}}step(t,e){for(let n=this.parts.length-1;n>=0;n--){const i=this.parts[n];if((i.age+=t)>=i.life){const h=this.parts.pop();n<this.parts.length&&(this.parts[n]=h),this.cache.push(i);continue}const r=i.x+i.vx*t,o=i.z+i.vz*t;e?.(r,i.z)?i.vx*=-.32:i.x=r,e?.(i.x,o)?i.vz*=-.32:i.z=o,i.vy-=9.8*t,i.y+=i.vy*t;let a=.4;const c=Math.max(.055,i.size*(i.shape===1?.18:.32));i.y<=c&&(i.y=c,i.vy=i.vy<-.75?-i.vy*(i.shape===0?.49:i.shape===1?.34:.23):0,a=i.shape===0?2.4:4.1);const l=Math.max(0,1-t*a);i.vx*=l,i.vz*=l,i.spin*=l,i.angle+=i.spin*t}}}const Bp={croatia:[{name:"Marija",near:{x:-7.5,z:7.5},service:"meter",request:"Could you check the water meter? Our courtyard tap has been sputtering.",thanks:"That reading is mine to take to the water board. Thanks."},{name:"Niko",near:{x:-4.5,z:7.5},service:"filing",request:"Can you file our petition to keep the market path open?",thanks:"A receipt! Last time they said the path was a rounding error."}],europe:[{name:"Irena",near:{x:-7.5,z:7.5},service:"meter",request:"Can you read the public meter? The tram crew is getting billed for a leak.",thanks:"Good. Now we can dispute the bill before they send it to the tram."},{name:"Emil",near:{x:-4.5,z:7.5},service:"filing",request:"Please file our request for a crossing by the depot.",thanks:"One day we might even be authorized to cross."}],canada:[{name:"Amrita",near:{x:-7.5,z:7.5},service:"meter",request:"Can you check the west tap before we haul the hoses over? The east one froze.",thanks:"Perfect. I can get the community garden watered before dark."},{name:"Mina",near:{x:-4.5,z:7.5},service:"filing",request:"Can you file our objections before they replace the library with lobby space?",thanks:"A filing number is not a library, but it does give us a hearing."}]},va={meter:{target:"west blue tap",action:"Read water meter",evidence:"Meter reading saved"},filing:{target:"Clanker terminal",action:"File paperwork",evidence:"Receipt printed"}},ph={x:-3.5,z:2.5},mh={croatia:2,europe:5,canada:8},Hp=["refill","recycle","sprinkler"],gh={1:"Clerks file claims on buildings; sludge fouls lanes. Put a sprinkler by a property.",2:"Dozers can break barricades. Save a pulse for lighter machines piling up behind them.",3:"Permit Office: interrupt its windup with sustained spray.",4:"Inspectors target field equipment. Interrupt them before they can disable it.",5:"Drones fly over barricades and foul the ground. Keep a lane clear to the west tap.",6:"Developers convert damaged buildings. Bait the Property Fund’s marked attack away from homes.",7:"Replicators print clerks. Hit the printers first or budget for a lot of paper.",10:"The Housing Market opens its shutters after stamping. Spray then, and hold one property."},xh=["Technically, you increased the value of the property you are being evicted from.","No bugs found. Four new laws generated.","The investors have proposed affordable square footage. Singular."],Gf=21,Vp=30,Gp=24;function wn(s){return s==="canada"?28:s==="europe"?25:Gf}function Vi(s,t="croatia"){return wn(t)+.43*Math.sin(3*s+.58)+.26*Math.cos(5*s-.8)}function si({x:s,z:t},e="croatia"){return Vi(Math.atan2(t,s),e)-Math.hypot(s,t)}function Nl({x:s,z:t}){return Math.abs(s)>=Vp/2||Math.abs(t)>=Gp/2}function Wf(s){if(!(s.z<-17||s.z>=-14||s.x<-15||s.x>=9))return Math.abs(s.x)<2||Math.abs(s.x+10)<2?"bridge":"water"}function Wp({x:s,z:t}){return s>=5&&s<17&&t>=12&&t<19}function Xp(s,t){const e=si(s,t),{x:n,z:i}=s;if(t==="europe"){if(Wf(s))return"paving";if(i>=-19&&i<-17&&Math.abs(n)<15)return"rail";if(i>=-21&&i<-12&&Math.abs(n)<15)return"paving"}return t==="canada"&&Wp(s)?"paving":Math.min(Math.abs(n),Math.abs(i))<2?"road":e<1.3?"paving":e<4.3||Math.abs(Math.abs(n)-Math.abs(i))*.7071<(t==="canada"?2.5:1.5)?"road":"garden"}const Nt=(wn("canada")+1)*2,Ie=Nt,xr=Nt*Ie,ae=-1;function Ot(s,t){const e=Math.floor(s+Nt/2),n=Math.floor(t+Ie/2);return e<0||e>=Nt||n<0||n>=Ie?ae:n*Nt+e}function Wt(s,t){return Math.hypot(s.x-t.x,s.z-t.z)}function qp(s){return s<=3?"croatia":s<=6?"europe":"canada"}function He(s,t,e,n,i){return{x:s,z:t,w:e,d:n,style:i}}function _a(s,t,e,n,i,r=3){return{...He(s,t,r,3,i),name:e,hp:n,capacity:n}}const Yp={croatia:()=>[He(-10.5,-9.5,5,3,0),He(-5,-10,4,2,1),He(10.5,-9.5,5,3,2),He(-10,8.5,2,3,2),He(-11.5,10.5,3,1,1),He(9.5,9.5,5,3,0)],europe:()=>[He(-11,-9,4,4,1),He(-5.5,-9,3,4,2),He(10.5,-9,5,4,0),He(-11.5,9.5,3,3,2),He(9,9.5,4,3,1)],canada:()=>[He(-10,-9.5,6,3,1),He(10,-9.5,6,3,2),He(-11,9.5,4,3,0),He(11,6,4,2,0)]},$p={croatia:["Marina Flats","Old Post House","Market Square"],europe:["Co-op Housing","Tram Depot","Union Square"],canada:["Northbank Co-op","Maple Court","Library Commons"]},wc={croatia:{avenue:2,cross:2},europe:{avenue:3,cross:2},canada:{avenue:4,cross:3}};function jp({x:s,z:t}){const e=!Nl({x:s,z:t})&&Math.abs(s)>=13.5&&Math.abs(t)>=5.5,n=Math.abs(s)>=3.5&&Math.abs(s)<=5.5&&t===-8.5;return e||n}function Xf({x:s,z:t}){return s>=5&&s<15&&t>=7&&t<12}function Zp(s,t,e){const n=Math.abs(t.x),i=Math.abs(t.z),{avenue:r,cross:o}=wc[s];return Go(e,t.x,t.z)?"paving":s==="europe"&&t.z===-.5?"rail":n<r||i<o||t.z===-5.5&&n>4||t.z>=3&&t.z<5&&n>7?"road":s==="croatia"&&t.z>3&&t.x<-11&&t.x>-14||s==="canada"&&Xf(t)?"paving":n>9&&i>3?"garden":"paving"}function Kp(s,t,e,n){const i=s%Nt-Nt/2+.5,r=Math.floor(s/Nt)-Ie/2+.5,o={x:i,z:r,ground:"paving",solid:!1,dirt:0,wet:0,claimed:!1};if(si(o,t)<0)return o.solid=!0,o;if(Nl(o))return o.ground=Xp(o,t),t==="europe"&&Wf(o)==="water"&&(o.solid=!0),t==="canada"&&(r===12.5||r===18.5)&&i>9&&i<13&&(o.solid=!0),t==="europe"&&r===-2.5&&Math.abs(i-16.8)<1.35&&(o.solid=!0),o;const a=t==="canada"&&jp(o);return o.solid=a||e.some(c=>Go(c,i,r))||Go(n[0],i,r)||Go(n[1],i,r),a?o.ground="garden":o.solid||(o.ground=Zp(t,o,n[2])),o}function vh(s){const t=Yp[s]();t.push(He(-6,6.5,4,1,0));const[e,n,i]=$p[s],r=[_a(-6.5,-3.5,e,150,0),_a(6.5,-3.5,n,150,1),_a(.5,1.5,i,170,2,s==="europe"?5:3)],o=Array.from({length:xr},(l,h)=>Kp(h,s,t,r)),a=[{x:-14.5,z:-.5},{x:14.5,z:-.5},{x:.5,z:-11.5},{x:.5,z:11.5}];s==="europe"&&a.push({x:-14.5,z:4.5},{x:14.5,z:-4.5});const c=wn(s)-2.5;return a.push({x:-c,z:-.5},{x:c,z:-.5},{x:.5,z:-c},{x:.5,z:c}),{district:s,tiles:o,buildings:t,objectives:r,taps:[{x:-4.5,z:3.5,active:!0},{x:5.5,z:4.5,active:s!=="canada"}],helper:{x:-2.5,z:5.5},start:{x:.5,z:5.5},gates:a}}function Jp(s){for(const t of s.tiles)t.solid||!Xf(t)||(t.ground="construction",t.claimed=!0)}function Go(s,t,e){return Math.abs(t-s.x)<s.w/2&&Math.abs(e-s.z)<s.d/2}function Sr(s,t){const e=Math.abs(t.x-s.x),n=Math.abs(t.z-s.z);return e<=s.w/2+.5&&n<=s.d/2+.5&&(e<=s.w/2||n<=s.d/2)}class Is{distance=new Int16Array(xr);target=new Int8Array(xr);queue=new Int16Array(xr);count=0;clear(){this.distance.fill(-1),this.target.fill(-1),this.count=0}seed(t,e=0){this.distance[t]>=0||(this.distance[t]=0,this.target[t]=e,this.queue[this.count++]=t)}fill(t,e=ae){const n=this.distance;for(let i=0;i<this.count;i++){const r=this.queue[i],o=r%Nt;for(let a=0;a<4;a++){if(a===0&&o===0||a===1&&o===Nt-1)continue;const c=r+_h[a];c<0||c>=xr||n[c]>=0||c===e||t(c)||(n[c]=n[r]+1,this.target[c]=this.target[r],this.queue[this.count++]=c)}}}next(t){if(this.distance[t]<=0)return t;const e=t%Nt;for(let n=0;n<4;n++){if(n===0&&e===0||n===1&&e===Nt-1)continue;const i=t+_h[n];if(this.distance[i]===this.distance[t]-1)return i}return t}}const _h=[-1,1,-Nt,Nt],Ns=5,Zr=1.65,Mh=Array.from({length:Ns},(s,t)=>{const e=t/Ns*Math.PI*2-Math.PI/2;return{x:1.4*Math.cos(e),z:1.4*Math.sin(e)}}),Qp=[[0,1],[1,0],[0,-1],[-1,0]],Kr=(s,t)=>(s.x-t.x)**2+(s.z-t.z)**2;function yh(s,t,e,n){const i=Ot(e.x,e.z);if(i===ae||s.blocked(i))return;const r=new Set([i]),o=[i],a=new Set;for(let l=0;l<o.length;l++){const h=s.map.tiles[o[l]];s.navigation.distance[o[l]]>=0&&Kr(h,s.player)>=.85**2&&!t.some(u=>u.hp>0&&Kr(h,u)<(_e.courier.radius+_e[u.kind].radius+.1)**2)&&a.add(h);for(const[u,f]of Qp){const d=Ot(h.x+u,h.z+f);d===ae||r.has(d)||(r.add(d),Kr(s.map.tiles[d],e)<=4.5**2&&!s.blocked(d)&&o.push(d))}}if(a.size<Ns)return;const c=[];if(n)for(let l=0;l<n.length;l++){const h=s.map.tiles[Ot(n[l].x,n[l].z)];a.delete(h)&&(c[l]={x:h.x,z:h.z})}for(let l=0;l<Ns;l++){if(c[l])continue;const h=n?.[l]??{x:e.x+Mh[l].x,z:e.z+Mh[l].z};let u,f=1/0;for(const d of a){const p=Kr(d,h);p<f&&(u=d,f=p)}if(!u)return;a.delete(u),c[l]={x:u.x,z:u.z}}return c}const qf=2,bh=4,Ma=9,Zs=.54,ya=.44,t0=3.15,Sh=2.6,e0=3,Ec=s=>Math.min(1,Math.max(0,s)),Jr=s=>{const t=Ec(s);return t*t*(3-2*t)};function n0(s,t){const e=t==="south";return{quay:t,apron:e?{x:.5,z:s-2.5}:{x:s-2.5,z:-.5},lip:e?{x:.5,z:s-.6}:{x:s-.6,z:-.5},outward:e?{x:0,z:1}:{x:1,z:0},yaw:e?Math.PI:-Math.PI/2}}class i0{vessels=[];shipments=[];schedule(t,e,n){!e.length||this.shipments.length>=qf||this.shipments.push({berth:t,cargo:e,delay:n,craft:null,phaseTime:0,gap:0,waited:0,stalled:!1})}clear(){this.shipments.length=this.vessels.length=0}step(t,e,n){for(let i=this.shipments.length-1;i>=0;i--){const r=this.shipments[i];let o=r.craft;if(!o){if(r.delay-=t,r.delay>1e-8)continue;const{berth:a,cargo:c}=r;r.craft=o={quay:a.quay,berth:a,phase:"approach",x:a.lip.x,z:a.lip.z,ramp:0,wake:.34,cargo:c,unloaded:0,crossing:0},this.position(o,Ma),this.vessels.push(o),n.inbound(o)}switch(r.phaseTime+=t,o.phase){case"approach":{const a=Ec(r.phaseTime/(e?2.55:4.1)),c=a*(2-a);this.position(o,(1-c)*Ma),o.wake=(1-a)*.92,a>=1&&(o.phase="ramp",r.phaseTime=0);break}case"ramp":o.ramp=Jr(r.phaseTime/Zs),r.phaseTime>=Zs&&(o.phase="unload",r.phaseTime=0,r.gap=ya,n.ramp(o));break;case"unload":{if(r.gap-=t,r.waited+=t,o.crossing=r.stalled?.88:Jr(1-r.gap/ya),r.gap>0)break;r.gap=ya;const a=o.unloaded,c=Math.min(r.cargo.length,o.unloaded+e0);for(;o.unloaded<c&&n.unload(r.cargo[o.unloaded],r.berth,o.unloaded);)o.unloaded++,r.waited=0;r.stalled=a===o.unloaded,o.crossing=r.stalled?.88:0,(o.unloaded===r.cargo.length||r.waited>=t0)&&(o.unloaded<r.cargo.length&&n.divert(r.cargo.slice(o.unloaded)),o.phase="depart",r.phaseTime=0);break}case"depart":{const a=r.phaseTime;o.ramp=1-Jr(a/Zs);const c=Ec((a-Zs)/(Sh-Zs));this.position(o,Jr(c)*Ma),o.wake=c*.72,a>=Sh&&(this.vessels.splice(this.vessels.indexOf(o),1),this.shipments.splice(i,1));break}}}}position(t,e){const{lip:n,outward:i}=t.berth;t.x=n.x+i.x*(bh+e),t.z=n.z+i.z*(bh+e)}}const Ko=36,Jo=7,Yf=.23,s0=[-.31,0,.31],r0=[-.52,-.26,0,.26,.52],o0=Array.from({length:Jo},(s,t)=>t*Math.PI*2/Jo),a0={offsets:[0],reach:3.9,travel:4.7,windup:.39,damage:6,speed:9,recharge:2.4,turnRate:1.04},$f={offsets:s0,reach:4.65,travel:6.4,windup:.43,damage:11,speed:10.8,recharge:1.28,turnRate:.87},c0={...$f,offsets:r0,damage:12,recharge:.7},l0={offsets:o0,reach:4.4,travel:6.4,windup:.525,damage:13,speed:8.9,recharge:.7,turnRate:.73};function Qr(s,t){return t===1&&s==="sludge"?a0:t>=2&&s==="dozer"?t<6?$f:c0:t>=7&&s==="replicator"?l0:void 0}const wh=.45;function Eh(s,t,e,n,i,r){if(s(Ot(t,e)))return 0;const o=Math.ceil(r*7);for(let a=1;a<=o;a++){const c=r*a/o;if(s(Ot(t+n*c,e+i*c)))return r*(a-1)/o}return r}class h0{bolts=[];pool=[];owner=null;recharge=0;ready(t){return this.owner===null&&this.recharge<=0&&this.bolts.length+t<=Ko}arm(t,e,n,i,r){if(!this.ready(i.offsets.length))return;const o={from:{x:e.x,z:e.z},heading:Math.atan2(n.z-e.z,n.x-e.x),duration:i.windup,rays:i.offsets.map(()=>({dx:0,dz:0,length:0}))};return this.track(o,e,n,i,0,0,r),this.owner=t,o}track(t,e,n,i,r,o,a){const c=Math.min(o,r-Yf),l=n.x-e.x,h=n.z-e.z;if(c>0&&l*l+h*h>.01){let u=Math.atan2(h,l)-t.heading;const f=2*Math.PI;u>Math.PI?u-=f:u<-Math.PI&&(u+=f);const d=i.turnRate*c;t.heading+=Math.max(-d,Math.min(d,u)),t.heading>Math.PI?t.heading-=f:t.heading<-Math.PI&&(t.heading+=f)}t.from.x=e.x,t.from.z=e.z;for(const[u,f]of t.rays.entries()){const d=t.heading+i.offsets[u];f.dx=Math.cos(d),f.dz=Math.sin(d),f.length=Eh(a,e.x,e.z,f.dx,f.dz,i.travel)}}fire(t,e,n){if(t===this.owner){this.owner=null,this.recharge=n.recharge;for(const i of e.rays){if(i.length<.18||this.bolts.length>=Ko)continue;const r=this.pool.pop()??{x:0,z:0,dx:0,dz:0,speed:0,damage:0,remaining:0};r.x=e.from.x,r.z=e.from.z,r.dx=i.dx,r.dz=i.dz,r.remaining=i.length,r.speed=n.speed,r.damage=n.damage,this.bolts.push(r)}}}cancel(t){t===this.owner&&(this.owner=null,this.recharge=.45)}clear(){this.pool.push(...this.bolts),this.bolts.length=0,this.owner=null,this.recharge=0}step(t,e,n,i){this.recharge=Math.max(0,this.recharge-t);for(let r=this.bolts.length-1;r>=0;r--){const o=this.bolts[r],a=Math.min(o.remaining,o.speed*t),c=Eh(n,o.x,o.z,o.dx,o.dz,a),l=e.x-o.x,h=e.z-o.z,u=Math.max(0,Math.min(c,l*o.dx+h*o.dz)),f=o.x+u*o.dx,d=o.z+u*o.dz,p=e.x-f,x=e.z-d,g=p*p+x*x<=wh*wh&&!n(Ot(f+p*.5,d+x*.5));g&&i(o.damage),o.x+=o.dx*c,o.z+=o.dz*c,o.remaining-=c,(g||c<a||o.remaining<=1e-8)&&(this.pool.push(o),this.bolts[r]=this.bolts[this.bolts.length-1],this.bolts.pop())}}}const Ks=Math.ceil(Nt/2),ba=Math.ceil(Ie/2);class u0{head=new Int16Array(Ks*ba);next=new Int16Array(Ye);separate(t){this.head.fill(-1);for(let e=0;e<t.length;e++){const n=t[e];if(n.hp<=0)continue;const i=Math.floor((n.x+Nt/2)*.5),r=Math.floor((n.z+Ie/2)*.5);if(i<0||i>=Ks||r<0||r>=ba)continue;for(let a=Math.max(0,r-1);a<=Math.min(ba-1,r+1);a++)for(let c=Math.max(0,i-1);c<=Math.min(Ks-1,i+1);c++)for(let l=this.head[a*Ks+c];l>=0;l=this.next[l]){const h=t[l];if(n.kind==="drone"!=(h.kind==="drone"))continue;const u=Math.min(1.05,(_e[n.kind].radius+_e[h.kind].radius)*.83);let f=n.x-h.x,d=n.z-h.z;const p=f*f+d*d;if(p>=u*u)continue;const x=Math.sqrt(p);x<.001?(f=(n.id^h.id)&1?1:-1,d=0):(f/=x,d/=x);const g=Math.min(.52,(u-x)*1.6),m=g/Math.max(1,_e[n.kind].mass),y=g/Math.max(1,_e[h.kind].mass);n.vx+=f*m,n.vz+=d*m,h.vx-=f*y,h.vz-=d*y}const o=r*Ks+i;this.next[e]=this.head[o],this.head[o]=e}}}const Th=[2,2,2,1,0,2,1,0,1,2],f0=3;function d0(s,t){return Math.round((9+(s-1)*2.4)*(t?.62:1))}const ni=["narrow","triple","wide","rotary","hammer"],vr={narrow:{label:"Needle",description:"Long, precise jet. Pick off the lead clanker.",reach:1.24,damage:1.1,push:1.05,consumption:.88,width:.2,flare:.025,angles:[0]},triple:{label:"Trident",description:"Three angled jets cover one street and both flanks.",reach:1,damage:.91,push:.89,consumption:1.02,width:.22,flare:.035,angles:[0,-.31,.31]},wide:{label:"Street Fan",description:"A short, broad sheet for clearing a whole crowd.",reach:.78,damage:.83,push:.82,consumption:1.06,width:.26,flare:.074,angles:[0,-.24,.24,-.48,.48]},rotary:{label:"Twin Rotor",description:"Two jets sweep from side to side without turning the hose.",reach:1.06,damage:1.12,push:1.02,consumption:.97,width:.27,flare:.052,angles:[-.16,.16]},hammer:{label:"Water Hammer",description:"Heavy pressure slugs knock the lead clanker back.",reach:.94,damage:3.15,push:6.4,consumption:2.45,width:.39,flare:.068,angles:[0]}};function p0(s,t){return s!=="hammer"||t%.48<.18}function m0(s,t){return s==="rotary"?Math.sin(t*7.5)*.48:0}class g0{heading=0;front=0;turning=0;live=!1;reset(){this.live=!1,this.front=this.turning=0}advance(t,e,n,i){const r=Math.hypot(e,n)<.03?-Math.PI/2:Math.atan2(n,e);this.live||(this.heading=r,this.live=!0);const o=Math.atan2(Math.sin(r-this.heading),Math.cos(r-this.heading)),a=15,c=Math.exp(-a*t),l=this.turning-a*o;this.heading+=o+(-o+l*t)*c,this.turning=(this.turning-a*l*t)*c,this.front=Math.min(i,this.front+44*t)}}const Ah=19,jf=6.5,Ds=13,Zf=12,x0=33,Ch=Ds*.78,v0=12,Sa=.25;function _0(s,t,e,n){const i=Math.hypot(t,e);if(i>0){const c=Math.hypot(s.x,s.z);if(c<Ch){const l=c>1e-8?(s.x*t+s.z*e)/(c*i):1,u=1+Math.max(0,Math.min(1,(l-.9)/.08))*(x0/Zf-1),f=Math.min(Ch-c,n*u);n+=f*(1-1/u)}}const r=t-s.x,o=e-s.z,a=Math.hypot(r,o);a<=n?(s.x=t,s.z=e):(s.x+=r/a*n,s.z+=o/a*n)}const M0=8,y0=3,Rh=4.3,b0=9.5,S0=12.5,w0=1.5,E0=23,T0=2.35,A0=.55,Ph=1.45,Lh=2.45,Ih=[1/0,9,7,5],C0=Array.from({length:25},(s,t)=>({x:t%5-2,z:Math.floor(t/5)-2})).filter(({x:s,z:t})=>s*s+t*t>0&&s*s+t*t<=5),Kf=[-1,1,-Nt,Nt],R0=[[0,-1],[1,0],[0,1],[-1,0]],P0=3,L0=.65,I0=[...Kf,-Nt-1,-Nt+1,Nt-1,Nt+1],Dh=19,Uh=8;function to(s){return s.hp>0&&s.hp<=s.capacity*A0}const D0=[{kind:"clerk",from:1,weight:5},{kind:"sludge",from:1,weight:4},{kind:"dozer",from:2,weight:3},{kind:"inspector",from:4,weight:3},{kind:"drone",from:5,weight:2},{kind:"developer",from:6,weight:2},{kind:"replicator",from:7,weight:1}];class U0{constructor(t){this.game=t}game;enemies=[];airdrops=[];landings=new i0;threats=new h0;airdropClock=1/0;dropSerial=0;queue=[];light=new Set;crowd=new u0;crowdClock=0;nextUnit=0;nextGate=0;nextId=0;spawnClock=0;packInterval=0;packSize=0;callGates=[];sprinklerClock=0;sprinklerSoaked=new Map;exposedSprinklers=[];injectionClock=0;priorityClock=0;replicas=0;courierAnnounced=!1;pursuit=new Is;condemnation=new Is;utilities=new Is;hoseClock=0;pump=0;rotorTime=0;nozzleMotion=new g0;washedUnits=new Set;washedProps=new Set;burstClock=0;boltHit=t=>this.hitPlayer(this.game.player,0,t);begin(t,e){this.clear();const{short:n,wave:i,pressure:r}=this.game;i>=2&&(this.airdropClock=n?3.5:7);const o=28+(i-1)*2,a=Math.max(o,12*1.31**(i-1)),c=(1+r*.045)*(n?.27:1);let l=this.game.call?d0(i,n):Math.ceil(a*c),h=0;for(;l>0;){const g=D0.filter(_=>_.from<=i&&_e[_.kind].cost<=l);let m=this.game.random()*g.reduce((_,v)=>_+v.weight,0);const y=g.find(_=>(m-=_.weight)<0)??g[0];this.queue.push(y.kind),h++,h%4===2&&this.queue.push(h%8===2?"courier":"clerk"),l-=_e[y.kind].cost}const u=this.queue.splice(0);for(let g=0;g<u.length;g++){e&&g===(n?0:Math.floor(u.length*.4))&&this.queue.push(e),this.queue.push(u[g]);for(const m of[g%3===0?"courier":"clerk","sludge",g%2?"courier":"clerk"])this.light.add(this.queue.length),this.queue.push(m)}this.packSize=i<=2?8:i<=5?10:12;const f=i>=4?2:1,d=Math.min(this.queue.length,Math.ceil(this.packSize*(n?.75:1))),p=wn(this.game.map.district),x=t<32;for(let g=0;g<f;g++){const m=Math.min(d,Math.floor(this.queue.length/(n?4:3))),y=this.queue.length-m;if(!m||e&&this.queue.slice(y).includes(e))break;const _=this.queue.splice(y).map((T,C)=>({kind:T,escort:this.light.delete(y+C)})),v=(i+g)%2===1,E=g?x?3.9:12:x?.44:1.45;this.landings.schedule(n0(p,v?"south":"east"),_,E)}this.packInterval=Math.max(L0,t*(n?.57:.72)/Math.ceil(this.queue.length/this.packSize)),this.spawnClock=this.game.call?1.8:n?.12:.9,this.game.call&&(this.nextGate=0),this.callGates=this.game.call?this.game.gatesForCall():[]}cancelAirdrops(){this.airdrops.length=0,this.airdropClock=1/0}clear(){this.cancelAirdrops(),this.landings.clear(),this.threats.clear(),this.enemies.length=0,this.queue.length=0,this.light.clear(),this.crowdClock=0,this.nextUnit=0,this.burstClock=0,this.hoseClock=0,this.pump=this.rotorTime=0,this.nozzleMotion.reset(),this.game.player.streamLanes.length=0,this.sprinklerClock=0,this.exposedSprinklers.length=0,this.injectionClock=0,this.priorityClock=0,this.replicas=0,this.pursuit.clear(),this.condemnation.clear(),this.utilities.clear()}step(t,e){this.game.refreshRoutes(),this.serviceAirdrops(t),this.landings.step(t,this.game.short,this.landingEvents),this.threats.step(t,this.game.player,this.game.blocked,this.boltHit),this.deploy(t),this.tools(t,e),this.sprinklerClock+=t,this.sprinklerClock>=.2&&(this.serviceDefenses(this.sprinklerClock),this.sprinklerClock=0),this.crowdClock-=t,this.crowdClock<=0&&(this.crowd.separate(this.enemies),this.crowdClock=.075),this.refreshPriorityRoutes(t);for(let n=this.enemies.length-1;n>=0;n--){const i=this.enemies[n];if(i.hp>0)this.moveUnit(i,t);else{this.threats.cancel(i.id);const r=this.game.wreck(i,i.escort?1:_e[i.kind].reward,(i.directHit??0)>0,i.ramFrom);this.game.scrap.shatter(i,r,i.ramFrom),i.replica&&this.replicas--,this.enemies.splice(n,1)}}}get groundCap(){return Ye-(this.airdrops.length?Ns:0)}serviceAirdrops(t){const e=this.game,n=this.airdrops[0];if(n){if(n.remaining=Math.max(0,n.remaining-t),n.remaining>1e-8)return;this.airdrops.length=0;const a=yh(e,this.enemies,n,n.sites);if(a){for(const c of a)this.spawn("courier",c,!1,!0,!0);e.signal("airdrop",n,1),this.hitPlayer(n,1.35,7)}this.airdropClock=e.short?10:18;return}if(this.airdropClock-=t,this.airdropClock>0||(this.airdropClock=.6,this.enemies.length>Ye-Ns)||e.phase==="combat"&&e.timer<=Zr+t)return;const{x:i,z:r}=e.player,o=yh(e,this.enemies,{x:i,z:r});o&&(this.airdrops.push({id:++this.dropSerial,x:i,z:r,sites:o,remaining:Zr,duration:Zr}),e.signal("flyover",{x:i,z:r},Zr))}landingEvents={inbound:t=>this.game.signal("foghorn",t.berth.lip),ramp:t=>this.game.signal("landing-ramp",t.berth.lip),unload:(t,e,n)=>this.unload(t,e,n),divert:t=>{for(const e of t)e.escort&&this.light.add(this.queue.length),this.queue.push(e.kind)}};unload(t,e,n){if(this.enemies.length>=this.groundCap)return!1;const{apron:i,outward:r}=e,o=n%3-1;for(const a of[0,1,2,3])for(const c of[o,0,-o,-1,1]){const l={x:i.x-r.x*a+r.z*c,z:i.z-r.z*a-r.x*c};if(this.safeSpawn(t.kind,l,1.7))return this.spawn(t.kind,l,!1,t.escort,!1,!0),!0}return!1}deploy(t){if(this.nextUnit>=this.queue.length||this.enemies.length>=this.groundCap||(this.spawnClock-=t,this.spawnClock>0))return;const e=this.game,n=this.callGates.length?this.callGates:e.map.gates,i=Math.min(e.wave<=3?1:2,n.length),r=this.nextGate%(e.call?i:n.length),o=Math.min(this.packSize,this.queue.length-this.nextUnit,this.groundCap-this.enemies.length);let a=[],c=r;for(let l=0;l<n.length;l++){const h=(r+l)%n.length,u=n[h];if(Wt(u,e.player)<Rh)continue;const f=this.gateApron(u),d=[];for(let p=0;p<o;p++){const x=this.queue[this.nextUnit+p],g=_e[x].radius,m=f.find(y=>d.every((_,v)=>{const E=g+_e[this.queue[this.nextUnit+v]].radius+.1;return(y.x-_.x)**2+(y.z-_.z)**2>=E**2})&&this.safeSpawn(x,y));if(!m)break;d.push(m)}if(d.length>a.length&&(a=d,c=h),d.length===o)break}if(!a.length){this.spawnClock=.25;return}for(const l of a)this.spawn(this.queue[this.nextUnit],l,!1,this.light.has(this.nextUnit)),this.nextUnit++;this.nextGate=e.call?this.nextGate+1:c+1,this.spawnClock=this.packInterval}gateApron(t){const{blocked:e,map:n}=this.game,i=Ot(t.x,t.z);if(e(i))return[];const r=[i],o=new Set(r),a=[];for(let c=0;c<r.length;c++){const l=c===0?t:n.tiles[r[c]];a.push(l);for(const[h,u]of R0){const f=Ot(l.x+h,l.z+u);if(o.has(f)||e(f))continue;o.add(f);const d=n.tiles[f];Math.abs(d.x-t.x)+Math.abs(d.z-t.z)<=P0+.01&&r.push(f)}}return a}safeSpawn(t,e,n=Rh){const i=this.game,r=Ot(e.x,e.z);if(i.blocked(r)||Wt(e,i.player)<n||t!=="drone"&&i.navigation.distance[r]<0)return!1;const o=_e[t].radius;for(const a of this.enemies){if(a.hp<=0)continue;const c=a.x-e.x,l=a.z-e.z,h=o+_e[a.kind].radius+.1;if(c*c+l*l<h*h)return!1}return!0}spawn(t,e,n=!1,i=!1,r=!1,o=!1){const a=_e[t].hp*(i?.56:1)*(1+this.game.pressure*.038);this.enemies.push({id:++this.nextId,airdropped:r,landed:o,kind:t,x:e.x,z:e.z,hp:a,capacity:a,livery:Math.floor(this.game.random()*65536),facing:0,wet:0,windup:0,vx:0,vz:0,travelX:0,travelZ:0,cooldown:.35,waypoint:ae,windupDamage:0,spawnClock:5,offspring:0,replica:n,escort:i,pursuingPlayer:!1,target:null}),n&&this.replicas++;const c=_p[t];c&&this.game.say("Neon",c,8),t==="courier"&&!this.courierAnnounced&&!this.game.notice&&(this.courierAnnounced=!0,this.game.say("Neon","Red pennant! Couriers follow you farther than the other machines. Sidestep the windup.",4,{subtitle:!0}))}practiceHose(t,e){this.tools(t,{...e,pulse:!1,burst:!1})}tools(t,e){const n=this.game,i=n.player,r=n.levels;i.spraying=e.spray;const o=i.streamLanes;e.spray||(this.nozzleMotion.reset(),o.length=0,this.hoseClock=0);const a=this.pump;if(e.spray&&(this.rotorTime+=t),(e.spray||this.pump>0)&&(this.pump=(this.pump+t)%.48),!e.spray&&this.pump<a&&(this.pump=0),this.burstClock=Math.max(0,this.burstClock-t),!e.spray&&!e.pulse&&!e.burst)return;const c=i.aim.x-i.x,l=i.aim.z-i.z,h=Math.hypot(c,l),u=h<.03?0:c/h,f=h<.03?-1:l/h,d=7.6+r.reach*1.5,p=1+r.force*.19;if(e.pulse&&i.pulseCooldown===0&&i.water>=Uh){this.spend(Uh),i.pulseCooldown=5,n.signal("pulse",i),n.scenery.impact(i,3.8,24*p);for(const S of this.enemies){const b=Wt(i,S);b>=3.8||this.soak(S,(1-b/7.6)*23*p,7.3*p,!0)}for(let S=-3;S<=3;S++)for(let b=-3;b<=3;b++)b*b+S*S<=12&&n.clean(Ot(i.x+b,i.z+S),.38)}if(e.burst&&i.water>=Dh&&this.burstClock===0){this.spend(Dh),this.burstClock=.65,this.washedProps.clear();const S=this.sweep(u,f,d+1.4,.92,.26+r.width*.045,42*p,9.5*p,.88,"burst");n.signal("burst",{x:i.x+u*S,z:i.z+f*S},S)}if(!e.spray)return;const x=i.water===0,g=x?.24:1,m=vr[i.nozzle],y=this.nozzleMotion;if(y.advance(t,c,l,d*m.reach*(x?.57:1)),!p0(i.nozzle,a)){o.length=0,i.spraying=!1,this.hoseClock=0;return}x||this.spend(t*(n.call?5:9)*(1-.12*r.recycle)*(n.wave>=3?1.15:1)*m.consumption);const _=y.heading+m0(i.nozzle,this.rotorTime),v=m.width*(1+.2*r.width),E=m.flare*(1+.25*r.width);this.washedUnits.clear(),this.washedProps.clear(),this.hoseClock-=t;const T=this.hoseClock<=0;T&&(this.hoseClock=.075);const C=33*t*g*p*m.damage,L=11*t*g*p*m.push;o.length=Math.min(o.length,m.angles.length);for(let S=0;S<m.angles.length;S++){const b=_+m.angles[S],P=Math.cos(b),k=Math.sin(b),O=this.sweep(P,k,y.front,v,E,C,L,t*1.45*g,"jet"),q=o[S]??(o[S]={from:{x:0,z:0},at:{x:0,z:0},width:0});q.from.x=i.x,q.from.z=i.z,q.at.x=i.x+P*O,q.at.z=i.z+k*O,q.width=v+O*E,S===0&&Object.assign(i.streamEnd,q.at),T&&n.events.push({kind:"spray",at:{...q.at},from:{...q.from},nozzle:i.nozzle,lane:S,strength:g/m.angles.length})}for(const S of this.washedUnits)this.soak(S,C,L,!0)}spend(t){const e=this.game.player,n=Math.min(t,e.water);e.water-=n,this.game.liters+=n}sweep(t,e,n,i,r,o,a,c,l){const h=this.game,u=h.player;let f=l==="burst"?this.trace(t,e,n,c,o):n,d;for(const p of this.enemies){const x=p.x-u.x,g=p.z-u.z,m=x*t+g*e;if(p.hp<=0||m<0)continue;const y=_e[p.kind].radius;if(m>f+(l==="jet"?y:0))continue;const _=Math.abs(x*e-g*t),v=Math.max(0,_-(i+m*r));if(v>y*.45)continue;const E=l==="jet"?Math.max(0,m-Math.sqrt(y*y-v*v)):m;if(!(E>f)){if(l==="jet"||_>.05){const T=Math.hypot(x,g);if(T>0&&this.trace(x/T,g/T,T)<T-1e-5)continue}l==="burst"?this.soak(p,o,a,!0):(d=p,f=E)}}if(l==="jet"){const p=this.trace(t,e,f,c,o);d&&p===f&&this.washedUnits.add(d),f=p}return h.scrap.jet(u,t,e,f,i,a,r),f}trace(t,e,n,i=0,r=0){const{game:o}=this,a=o.player,c=a.x+Nt/2,l=a.z+Ie/2;let h=Math.floor(c),u=Math.floor(l);const f=Math.sign(t),d=Math.sign(e),p=Math.abs(t)>1e-8?1/Math.abs(t):1/0,x=Math.abs(e)>1e-8?1/Math.abs(e):1/0;let g=Number.isFinite(p)?(f>0?h+1-c:c-h)*p:1/0,m=Number.isFinite(x)?(d>0?u+1-l:l-u)*x:1/0,y=0;for(;y<=n;){const _=h<0||u<0||h>=Nt||u>=Ie?ae:u*Nt+h;if(o.blocked(_))return r&&!this.washedProps.has(_)&&(this.washedProps.add(_),o.scenery.strike(_,r)),y;i&&o.clean(_,i),g<m?(y=g,h+=f,g+=p):(y=m,u+=d,m+=x)}return n}sideHit(t,e){this.soak(t,e,0)}soak(t,e,n,i=!1){if(t.hp<=0)return;i&&(t.directHit=.95);const r=this.game.player,o=t.kind==="market"&&!t.open?e*.45:e;if(t.hp-=o,t.wet=1,t.kind==="permit"&&t.target&&t.hp>0&&(t.windupDamage+=o,t.windupDamage>=E0&&(this.endWindup(t),t.cooldown=1.4,this.game.signal("splash",t,1.7))),!n)return;const a=t.x-r.x,c=t.z-r.z,l=n/(Math.max(.1,Math.hypot(a,c))*_e[t.kind].mass);t.vx+=a*l,t.vz+=c*l}serviceDefenses(t){const e=this.game,n=Ih[e.levels.sprinkler]??Ih[3];this.injectionClock+=t;const i=this.injectionClock>=n;i&&(this.injectionClock-=n),this.exposedSprinklers.length=0,this.sprinklerSoaked.clear();for(let r=e.deployables.length-1;r>=0;r--){const o=e.deployables[r];if(e.wave>=9&&o.kind==="barrier"&&e.damageBuild(o,(e.short?5:1.25)*t),o.kind!=="planter"&&o.kind!=="sprinkler")continue;const a=o.kind==="sprinkler",c=a&&i,l=a?Lh:1.3,h=a?this.sprinklerPressure(o):1,u=(t*(a?.55:.36)+(c?.38:0))*h,f=Math.floor(l);for(let p=-f;p<=f;p++)for(let x=-f;x<=f;x++)x*x+p*p<=l*l&&e.clean(Ot(o.x+x,o.z+p),u);if(!a)continue;this.exposedSprinklers.push(o),e.signal(c?"pulse":"splash",o,l*(.65+h*.35));const d=(t*6.5+(c?5:0))*h;for(const p of this.enemies){if(p.hp<=0||(this.sprinklerSoaked.get(p)??0)>=d)continue;const x=Wt(o,p);x>=l||!this.clearLane(o,p,x)||this.sprinklerSoaked.set(p,d)}}for(const[r,o]of this.sprinklerSoaked)this.soak(r,o,0);this.sprinklerSoaked.clear()}sprinklerPressure(t){let e=0;for(const{x:n,z:i}of C0)if(this.game.obstacle(Ot(t.x+n,t.z+i))?.kind==="sprinkler"&&++e===3)break;return 1/(1+e/3)}refreshPriorityRoutes(t){if(this.priorityClock-=t,this.priorityClock>0)return;const e=this.enemies.some(r=>r.kind==="developer"&&r.hp>0&&!this.inHuntRange(r)),n=this.enemies.some(r=>r.kind==="inspector"&&r.hp>0&&!this.inHuntRange(r)),i=this.enemies.some(r=>r.kind!=="drone"&&r.hp>0&&this.inHuntRange(r));if(this.priorityClock=.2,i){const{player:r,blocked:o}=this.game,a=Ot(r.x,r.z);this.pursuit.clear(),o(a)||(this.pursuit.seed(a),this.pursuit.fill(o))}else this.pursuit.clear();e&&this.routeToDamagedProperty(),n&&this.routeToUtilities()}inHuntRange(t){const{player:e}=this.game,n=t.kind==="courier"?w0:0,i=(t.pursuingPlayer?S0:b0)+n;return(t.x-e.x)**2+(t.z-e.z)**2<=i**2}routeToDamagedProperty(){const{map:t,blocked:e}=this.game,n=this.condemnation;n.clear();for(let i=0;i<t.objectives.length;i++){const r=t.objectives[i];if(!(!this.game.attackable(i)||!to(r)))for(let o=0;o<t.tiles.length;o++)!e(o)&&Sr(r,t.tiles[o])&&n.seed(o,i)}n.fill(e)}routeToUtilities(){const{blocked:t,deployables:e}=this.game,n=this.utilities;n.clear();for(const i of e)if(i.kind!=="barrier")for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){if(Math.abs(o)+Math.abs(r)>1)continue;const a=Ot(i.x+o,i.z+r);t(a)||n.seed(a)}n.fill(t)}ramGlide(t,e,n){if(n<jf)return;const i=e.x-t.x,r=e.z-t.z,o=i*i+r*r;if(o<1e-8)return;const a=Math.sqrt(o),c=i/a,l=r/a,h=Math.min(t.x,e.x),u=Math.max(t.x,e.x),f=Math.min(t.z,e.z),d=Math.max(t.z,e.z);for(const p of this.enemies){if(p.hp<=0||p.kind==="drone"||(p.ramCooldown??0)>0)continue;const x=_e[p.kind],g=.29+x.radius;if(p.x<h-g||p.x>u+g||p.z<f-g||p.z>d+g)continue;const m=Math.max(0,Math.min(1,((p.x-t.x)*i+(p.z-t.z)*r)/o)),y={x:t.x+i*m,z:t.z+r*m},_=(p.x-y.x)**2+(p.z-y.z)**2;if(_>g**2||!this.clearLane(y,p,Math.sqrt(_)))continue;p.ramCooldown=.5;const v=n>=11&&x.cost===1;this.soak(p,v?Math.max(p.hp,3+n*1.8):3+n*1.8,0,!0);const E=n*.77/x.mass;p.vx+=c*E,p.vz+=l*E;const T={x:p.x-c,z:p.z-l};p.hp<=0&&(p.ramFrom=T),this.game.events.push({kind:"ram",at:{x:p.x,z:p.z},from:T,lethalRam:p.hp<=0,streak:this.game.streak.count,strength:Math.min(1,n/13)})}}moveUnit(t,e){const n=this.game,i=_e[t.kind],r=t.kind==="drone",o=Math.min(i.radius,.41);t.wet=Math.max(0,t.wet-e*2.5),t.cooldown=Math.max(0,t.cooldown-e),t.ramCooldown&&(t.ramCooldown=Math.max(0,t.ramCooldown-e)),t.directHit&&(t.directHit=Math.max(0,t.directHit-e)),n.slide(t,t.vx*e,t.vz*e,o,r),t.vx*=1-e*6,t.vz*=1-e*6;const a=Ot(t.x,t.z);!r&&a!==ae&&this.dirty(a,e*(t.escort?.32:1)*(t.kind==="sludge"?.55:.048)),this.spawnClerk(t,e);const c=this.inHuntRange(t);if(c!==t.pursuingPlayer&&(t.pursuingPlayer=c,t.waypoint=ae,c&&(t.target?.type==="property"||t.target?.type==="build")&&this.endWindup(t)),t.target){if(this.brakeUnit(t,e,o,r),t.threat){const Y=Qr(t.kind,n.wave);Y&&(this.threats.track(t.threat,t,n.player,Y,t.windup,e,n.blocked),t.facing=Math.PI/2-t.threat.heading)}t.windup=Math.max(0,t.windup-e),t.windup===0&&this.attack(t,t.target);return}if(t.open){if(t.cooldown>0){this.brakeUnit(t,e,o,r);return}t.open=!1}const l=this.aimUnit(t,a),h=l.at.x-t.x,u=l.at.z-t.z,f=Math.hypot(h,u);if(l.target||f<=.04){f>.04&&(t.facing=Math.atan2(h,u)),this.brakeUnit(t,e,o,r),l.target&&t.cooldown===0&&this.startWindup(t,l.at,l.target);return}const d=i.mass<2?c?1.4:1.32:1.2,p=i.speed*d*(n.short?1.3:1),x=p*(1-t.wet*.19),g=p*e/Math.min(.49,.28+.04*i.mass),m=h/f,y=u/f,_=t.travelX??0,v=t.travelZ??0,E=_*m+v*y,T=v*m-_*y;let C=E<x?Math.min(x,E+g*(E<0?1.65:1)):Math.max(x,E-g*1.65),L=Math.sign(T)*Math.max(0,Math.abs(T)-g*(f<.42?2.8:1.55));const S=Math.hypot(C,L),b=S>x?x/S:1;C*=b,L*=b;const P=m*C-y*L,k=y*C+m*L,O=Math.min(e,Math.min(.28,f)/Math.max(.01,S*b)),q=t.x,B=t.z;n.slide(t,P*O,k*O,o,r),t.travelX=t.x!==q?P:0,t.travelZ=t.z!==B?k:0,Math.abs(t.travelX)+Math.abs(t.travelZ)>.04&&(t.facing=Math.atan2(t.travelX,t.travelZ))}brakeUnit(t,e,n,i){const r=Math.max(0,1-e*30),o=(t.travelX??0)*r,a=(t.travelZ??0)*r;t.travelX=Math.abs(o)>.04?o:0,t.travelZ=Math.abs(a)>.04?a:0,(t.travelX||t.travelZ)&&this.game.slide(t,t.travelX*e,t.travelZ*e,n,i)}aimUnit(t,e){const n=this.game;if(t.pursuingPlayer)return this.aimPlayer(t,e);if(t.kind==="drone")return this.aimDroneProperty(t);const i=this.aimSprinkler(t);if(i)return i;const r=this.condemnation,o=t.kind==="developer"&&r.distance[e]>=0?r:n.navigation,a=o.target[e],c=n.map.objectives[a];if(o.distance[e]===0&&c?.hp>0)return{at:c,target:{type:"property",index:a}};const l=c??this.nearestObjective(t)??n.player,h=this.nearBreach(t,l,o.distance[e]<0);if(h)return h;const u=t.waypoint;if(u!==ae){const f=n.map.tiles[u];if(!n.blocked(u)&&Wt(f,t)>.08)return{at:f};t.waypoint=ae}if(t.kind==="inspector"){const f=this.aimInspector(t,e);if(f)return f}return this.followRoute(t,e,o)??{at:l}}aimSprinkler(t){let e=Lh+.35,n;for(const i of this.exposedSprinklers){if(i.hp<=0)continue;const r=Wt(t,i);r>=e||!this.clearLane(t,i,r)||(n=i,e=r)}if(n)return t.waypoint=ae,e<=Ph?{at:n,target:{type:"build",item:n}}:{at:n}}aimPlayer(t,e){const{player:n,map:i,blocked:r}=this.game,o=Wt(t,n),a=t.escort?void 0:Qr(t.kind,this.game.wave);if(a&&o>1.6&&o<a.reach&&t.cooldown===0&&this.threats.ready(a.offsets.length)&&this.clearLane(t,n,o))return{at:n,target:{type:"volley"}};const c=t.kind==="drone"?5.2:t.kind==="fund"?4.6:t.kind==="market"?4.8:t.kind==="permit"?3.2:0;if(t.kind==="drone")return o<c?{at:n,target:{type:"area"}}:{at:n};if(o<(c||_e[t.kind].radius+.63)&&this.clearLane(t,n,o))return t.waypoint=ae,{at:n,target:{type:c?"area":"player"}};const l=this.pursuit,h=this.nearBreach(t,n,l.distance[e]<0);if(h)return h;if(t.kind==="courier"&&!t.directHit&&o>1.65&&o<=7&&(this.enemies.length>1||n.gliding)){const f=this.flank(t,o);if(f)return t.waypoint=ae,{at:f}}const u=t.waypoint;return u!==ae&&(u===e||l.distance[u]===l.distance[e]-1)&&!r(u)&&Wt(i.tiles[u],t)>.08?{at:i.tiles[u]}:(t.waypoint=ae,this.followRoute(t,e,l)??{at:n})}flank(t,e){const{player:n,blocked:i}=this.game,r=n.glideVelocity,o=n.gliding?Math.hypot(r.x,r.z):0,a=o>1?Math.min(.26,2.45/o,e*.62/o):0,c=(t.id&1?1:-1)*Math.min(1.95,(e-1.65)*.65)/e,l={x:n.x+r.x*a-(n.z-t.z)*c,z:n.z+r.z*a+(n.x-t.x)*c};if(!(i(Ot(l.x,l.z))||!this.clearLane(t,l,Wt(t,l))))return l}clearLane(t,e,n){const i=Math.ceil(n*3);for(let r=1;r<i;r++){const o=r/i;if(this.game.blocked(Ot(t.x+(e.x-t.x)*o,t.z+(e.z-t.z)*o)))return!1}return!0}breachReach(t){return 1.12+Math.min(.55,_e[t.kind].radius)}nearBreach(t,e,n){const i=e.x-t.x,r=e.z-t.z,o=i*i+r*r;if(o<.01)return;const a=this.game,c=_e[t.kind].mass>=3.5,l=n?.27:c?.63:.82,h=l*l*o;let u=Math.min(this.breachReach(t)**2,o),f,d;for(let p=-1;p<=1;p++)for(let x=-1;x<=1;x++){const g=Ot(t.x+x,t.z+p),m=a.map.tiles[g];if(!m||m.solid)continue;const y=m.x-t.x,_=m.z-t.z,v=y*y+_*_,E=y*i+_*r;if(v>=u||E<=0||E*E<h*v)continue;const T=a.scenery.propAt(g),C=T?void 0:a.obstacle(g);!T&&C?.kind!=="barrier"&&C?.kind!=="planter"||C?.kind==="barrier"&&!c&&!n&&E*E<.91*v*o||this.breachLane(t,m,g)&&(u=v,f=T??C,d=T?{type:"prop",prop:T}:{type:"build",item:C})}if(f&&d)return{at:f,target:d}}breachLane(t,e,n){const i=e.x-t.x,r=e.z-t.z,o=Math.sign(i),a=Math.sign(r),c=o?1/Math.abs(i):1/0,l=a?1/Math.abs(r):1/0;let h=Math.floor(t.x),u=Math.floor(t.z),f=o?(o>0?h+1-t.x:t.x-h)*c:1/0,d=a?(a>0?u+1-t.z:t.z-u)*l:1/0;const p=(x,g)=>{const m=Ot(x+.5,g+.5);return m!==n&&this.game.blocked(m)};if(p(h,u))return!1;for(;f<1||d<1;){if(Math.abs(f-d)<1e-8){if(p(h+o,u)&&p(h,u+a))return!1;h+=o,u+=a,f+=c,d+=l}else f<d?(h+=o,f+=c):(u+=a,d+=l);if(p(h,u))return!1}return!0}aimInspector(t,e){if(this.utilities.distance[e]===0){const n=this.game.deployables.find(i=>i.kind!=="barrier"&&Wt(t,i)<Ph);if(n)return{at:n,target:{type:"build",item:n}}}return this.followRoute(t,e,this.utilities)}followRoute(t,e,n){let i=n.next(e);if(i!==e){if(t.kind==="sludge"){const r=this.game.map.tiles;for(const o of Kf){const a=e+o;n.distance[a]===n.distance[e]-1&&(Math.abs(r[a].x-r[e].x)>1||r[a].dirt>r[i].dirt&&(i=a))}}return t.waypoint=i,{at:this.game.map.tiles[i]}}}aimDroneProperty(t){const e=this.nearestObjective(t);return e&&Wt(t,e)<2.7&&t.cooldown===0?{at:e,target:{type:"property",index:this.game.map.objectives.indexOf(e)}}:{at:e??this.game.player}}nearestObjective(t){let e,n=1/0;for(const[i,r]of this.game.map.objectives.entries()){if(!this.game.attackable(i))continue;const o=Wt(t,r);o>=n||(e=r,n=o)}return e}startWindup(t,e,n){if(n.type==="volley"){const o=Qr(t.kind,this.game.wave),a=o&&this.threats.arm(t.id,t,e,o,this.game.blocked);if(!a)return;t.threat=a,t.windup=a.duration,t.target=n,t.windupDamage=0;return}t.target=n,t.windupDamage=0;const i=Ls[t.kind],r=n.type==="area"||n.type==="property"&&(t.kind!=="developer"||to(this.game.map.objectives[n.index]));i&&r?(t.impact={x:e.x,z:e.z},t.windup=i.windup+(this.game.call?t.kind==="permit"?.45:t.kind==="market"?.75:0:0)):t.windup=t.kind==="inspector"?.9:_e[t.kind].mass>=4?1.12:.56}endWindup(t){t.threat&&(this.threats.cancel(t.id),t.threat=void 0),t.target=null,t.impact=void 0,t.windup=0}attack(t,e){if(e.type==="volley"){const o=t.threat,a=Qr(t.kind,this.game.wave);o&&a&&(this.threats.fire(t.id,o,a),this.game.signal("volley",o.from)),this.endWindup(t),t.cooldown=2.8;return}const n=t.impact;this.endWindup(t);const i=_e[t.kind],r=i.hit*(t.escort?.34:1)*(1+this.game.pressure*.07);if(t.cooldown=i.mass>=4?1.35:t.kind==="courier"?.78:.92,n&&e.type==="area"){this.landArea(t,n,t.kind==="permit"?r*.65:r,!1);return}if(n&&e.type==="property"&&(t.kind==="drone"||t.kind==="fund"||t.kind==="market")){this.landArea(t,n,r,!0);return}switch(e.type){case"player":{const o=Wt(t,this.game.player);o<=i.radius+.76&&this.clearLane(t,this.game.player,o)&&this.hitPlayer(t,i.radius+.76,r);break}case"build":this.hitBuild(t,e.item,r);break;case"prop":{const o=e.prop;if(this.game.scenery.propAt(o.cell)===o&&Wt(t,o)<=this.breachReach(t)&&this.breachLane(t,o,o.cell)){const a=i.mass>=3.5?1.7:1;this.game.scenery.strike(o.cell,Math.max(5,r)*a)}break}case"property":this.hitProperty(t,e.index,r,n);break}}hitPlayer(t,e,n){const{player:i}=this.game;i.hurt>0||Wt(i,t)>e||(i.hurt=.55,i.hp=Math.max(0,i.hp-n*(this.game.call?.66:1)),this.game.signal("hit",i,1))}hitBuild(t,e,n){const i=Ot(e.x,e.z);e.hp<=0||this.game.obstacle(i)!==e||Wt(t,e)>1.7||!this.breachLane(t,e,i)||(t.kind==="inspector"&&e.kind!=="barrier"&&(n=e.hp),t.kind==="dozer"&&(n*=2.25),e.kind==="barrier"&&(n*=.66),e.kind==="sprinkler"&&(n*=1.35),this.game.damageBuild(e,n))}hitProperty(t,e,n,i){const r=this.game,o=r.map.objectives[e];if(!(!r.attackable(e)||Wt(t,o)>3.6)){if(!r.call&&t.kind==="developer"&&i&&to(o)){r.damageObjective(e,o.hp),o.construction=!0;for(const a of r.map.tiles)Sr(o,a)&&(a.ground="construction");r.say("Neon",`${o.name} is a permanent construction site.`);return}t.kind==="permit"&&i&&(this.hitPlayer(i,Ls.permit.radius,n*.65),r.signal("claim",i)),r.damageObjective(e,n*(r.call?t.kind==="permit"?.56:.72:1)),o.hp>0&&r.signal("hit",o,.4),to(o)&&r.say("Neon",`${o.name} is vulnerable to redevelopment.`)}}landArea(t,e,n,i){const r=this.game,o=Ls[t.kind].radius;if(r.scenery.impact(e,o,n),this.hitPlayer(e,o,n*(r.call&&t.kind==="market"?.58:1)),i)for(let a=0;a<r.map.objectives.length;a++){const c=r.map.objectives[a];!r.attackable(a)||Wt(c,e)>o||r.damageObjective(a,n*(t.kind==="drone"?.45:1)*(r.call?.72:1))}if(t.kind==="permit"){r.signal("claim",e,o);return}t.kind==="market"?(t.open=!0,t.cooldown=T0,r.signal("stamp",e,o)):(this.paintImpact(e,o,t.kind==="fund"),t.cooldown=t.kind==="drone"?3.2:2.5,r.signal(t.kind==="drone"?"sludge":"claim",e,o))}paintImpact(t,e,n){const i=Math.ceil(e);for(let r=-i;r<=i;r++)for(let o=-i;o<=i;o++){const a=Ot(t.x+o,t.z+r);if(a===ae)continue;const c=this.game.map.tiles[a];c.solid||Wt(c,t)>e||(this.dirty(a,n?.67:.92),n&&(c.claimed=!0))}}spawnClerk(t,e){if(t.kind!=="replicator"||t.offspring>=y0||(t.spawnClock-=e,t.spawnClock>0)||(t.spawnClock=.5,this.replicas>=M0||this.enemies.length>=this.groundCap-4))return;const n=Ot(t.x,t.z);for(const i of I0){const r=this.game.map.tiles[n+i];if(!(!r||Wt(t,r)>1.65||!this.safeSpawn("clerk",r))){this.spawn("clerk",r,!0),t.offspring++,t.spawnClock=7;return}}}dirty(t,e){const n=this.game.map.tiles[t];n.dirt=Math.min(1,n.dirt+e*(1-n.wet*.78))}}const kh={rotor:["Meter Wasp","An orbiting service drone chips at a nearby machine. Higher ranks hit harder."],ring:["Drain Bell","Automatically sends a pressure ring through nearby machines. Higher ranks widen the ring."],gate:["Pressure Gate","Adds 12% side-gear impact per rank. Pair with Drain Bell III from wave 4."],coil:["Return Coil","Gear recharges 12% faster per rank. Pair with Meter Wasp III from wave 4."],magnet:["Salvage Reel","Pulls scrap from another 1.4 metres away per rank."],surge:["Gutter Surge","Evolution: a lighter pressure echo reaches machines beyond the inner ring."],wing:["Wasp Fleet","Evolution: Meter Wasp clips a second machine for half damage per volley."],patch:["Pit Stop","Restore 25 crew health immediately."],flush:["Tank Flush","Restore 40 litres of hose water immediately."],voucher:["Overtime Voucher","Bank 12 civic points for field works or repairs."]},Jf=128,k0=["rotor","ring","gate","coil","magnet"],N0=4,z0=8,F0=4.5,Nh=.12,O0=4.5,B0=1.65,H0=3.1,V0=.5;class G0{drops=[];rank={rotor:0,ring:0,gate:0,coil:0,magnet:0};surge=!1;wing=!1;xp=0;level=1;choices=[];rerolls=1;time=0;ringFlash=0;ringRadius=0;ringOrigin={x:0,z:0};beams=[];drone={x:0,z:0};serial=0;defeats=0;wavesStarted=0;nextOpeningDraftAt=0;drawSeed;rotorClock=0;ringClock=0;echoClock=-1;constructor(t){this.drawSeed=(t^1919247724)>>>0}random(){return this.drawSeed=Math.imul(this.drawSeed,1664525)+1013904223>>>0,this.drawSeed/4294967296}get goal(){return this.level===1?z0:this.level*5+Math.max(0,this.level-4)*2}roll(t=[]){const e=k0.filter(a=>this.rank[a]<3),n=[];this.wavesStarted>=N0&&(!this.surge&&this.rank.ring===3&&this.rank.gate&&n.push("surge"),!this.wing&&this.rank.rotor===3&&this.rank.coil&&n.push("wing"));const i=e.map(a=>({card:a,order:this.random()+(t.includes(a)?2:0)})).sort((a,c)=>a.order-c.order).map(a=>a.card),r=[...n,...i],o=["patch","flush","voucher"];if(this.level>=3&&this.level%2===1){const a=(this.level-3)/2%o.length,c=o.slice(a).concat(o.slice(0,a)).find(l=>!t.includes(l));c&&(o.splice(o.indexOf(c),1),r.splice(2,0,c))}if(t.length&&r.length<6){const a=r.filter(l=>!n.includes(l)&&t.includes(l)),c=[...r.filter(l=>!a.includes(l)),...o.filter(l=>!t.includes(l)),...a,...o.filter(l=>t.includes(l))];this.choices=c.slice(0,3)}else this.choices=[...r,...o].slice(0,3);!t.length&&this.level===2&&!this.rank.ring&&!this.rank.rotor&&!this.choices.some(a=>a==="ring"||a==="rotor")&&(this.choices[2]=i.find(a=>a==="ring"||a==="rotor"))}reroll(){return!this.rerolls||!this.choices.length?!1:(this.rerolls--,this.roll(this.choices),!0)}nextDraft(){if(this.choices.length||this.xp<this.goal)return;const t=this.wavesStarted===1;t&&this.time+1e-8<this.nextOpeningDraftAt||(this.xp-=this.goal,this.level++,t&&(this.nextOpeningDraftAt=this.time+F0),this.roll())}choose(t){return this.choices.includes(t)?(t==="surge"?this.surge=!0:t==="wing"?this.wing=!0:t in this.rank&&this.rank[t]++,this.choices=[],this.nextDraft(),!0):!1}drop(t,e){this.defeats++;const n=e>=16?"cache":this.defeats%17===0?"magnet":"xp",i=n==="cache"?12:Math.max(1,Math.min(5,Math.round(e/2)));if(this.drops.length>=Jf){let r=this.drops[0],o=1/0;for(const a of this.drops){const c=(a.x-t.x)**2+(a.z-t.z)**2;c<o&&(o=c,r=a)}r.value+=i,(n==="cache"||n==="magnet"&&r.kind==="xp")&&(r.kind=n);return}this.drops.push({x:t.x,z:t.z,id:++this.serial,kind:n,value:i,pulling:!1})}clearDistrict(){this.drops.length=0,this.endWave()}endWave(){this.beams.length=0,this.ringFlash=0,this.echoClock=-1}startWave(){this.wavesStarted++,this.rerolls=1,this.rotorClock=0,this.ringClock=0,this.echoClock=-1}pickup(t,e){const n=2.2+1.4*this.rank.magnet;for(let i=this.drops.length-1;i>=0;i--){const r=this.drops[i],o=e.x-r.x,a=e.z-r.z,c=Math.hypot(o,a);if(c<n&&(r.pulling=!0),!r.pulling)continue;const l=t*(8+Math.min(c*2,16));if(c>l+.38){r.x+=o*l/c,r.z+=a*l/c;continue}if(this.xp+=r.value,r.kind!=="xp")for(const h of this.drops)h.pulling=!0;this.drops[i]=this.drops[this.drops.length-1],this.drops.pop()}this.nextDraft()}tick(t,e,n,i){this.time+=t,this.pickup(t,e);const r=this.time*2.35;this.drone.x=e.x+Math.cos(r)*.84,this.drone.z=e.z+Math.sin(r)*.84;for(let h=this.beams.length-1;h>=0;h--)(this.beams[h].life-=t)<=0&&this.beams.splice(h,1);this.ringFlash=Math.max(0,this.ringFlash-t);const o=1+this.rank.gate*Nh,a=1/(1+this.rank.coil*Nh);if(this.rank.rotor&&(this.rotorClock-=t)<=0){let h;for(let u=0;u<(this.wing?2:1);u++){let f,d=O0**2;for(const p of n){if(p.hp<=0||p===h)continue;const x=(p.x-this.drone.x)**2+(p.z-this.drone.z)**2;x<d&&(d=x,f=p)}if(!f)break;i(f,(2+2*this.rank.rotor)*o*(u===0?1:.5)),h??=f,this.beams.push({x:f.x,z:f.z,life:.17})}this.rotorClock=h?B0*a:.18}if(!this.rank.ring)return;const c=1.7+this.rank.ring*.5,l=(h,u,f)=>{const d=h**2,p=f===void 0?-1:f**2,x=(4+this.rank.ring)*o*u;let g=!1;for(const m of n){if(m.hp<=0)continue;const y=(m.x-e.x)**2+(m.z-e.z)**2;y>d||y<=p||(i(m,x),g=!0)}return g&&(this.ringOrigin.x=e.x,this.ringOrigin.z=e.z,this.ringRadius=h,this.ringFlash=.38),g};if(this.echoClock>=0&&(this.echoClock-=t)<=0&&(l(3.6+this.rank.ring*.5,V0,c),this.echoClock=-1),(this.ringClock-=t)<=0){const h=l(c,1);this.ringClock=h?H0*a:.21,h&&this.surge&&(this.echoClock=.37)}}}const W0=[[2.5,8.5],[-5.5,-.5],[-9.5,2.5],[8.5,1.5],[3.5,-5.5],[-2.5,-5.5],[-4.5,9.5],[11.5,-1.5],[-11.5,-2.5,"crate"],[4.5,10.5],[-15.5,-4.5],[15.5,4.5],[18.5,-11.5],[-15.5,13.5],[5.5,14.5],[-22.5,2.5],[22.5,-2.5],[3.5,-13.5],[4.5,7.5],[-9.5,-6.5],[9.5,-6.5],[7.5,-12.5],[-7.5,-12.5],[6.5,13.5],[9.5,15.5],[12.5,17.5],[14.5,14.5]],zh=["sawhorse","crate","drum"],Fh={sawhorse:12,crate:19,drum:30};class X0{constructor(t){this.opened=t}opened;props=[];cells=new Map;revision=0;populate(t,e){for(const[n,[i,r,o]]of W0.entries()){if(e.some(f=>Math.hypot(f.x-i,f.z-r)<1.7)||t.objectives.some(f=>Math.abs(i-f.x)<=f.w/2+1&&Math.abs(r-f.z)<=f.d/2+1))continue;const a=Ot(i,r),c=t.tiles[a];if(!c||c.ground!=="paving")continue;let l=!0;for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++){const p=Ot(i+d,r+f);(!t.tiles[p]||t.tiles[p].solid||this.cells.has(p))&&(l=!1)}if(!l)continue;const h=o??zh[this.props.length%zh.length],u={x:i,z:r,kind:h,cell:a,capacity:Fh[h],hp:Fh[h],stage:0,angle:n%4*Math.PI/2+.13};this.props.push(u),this.cells.set(a,u)}this.revision++}blocked(t){return this.cells.has(t)}propAt(t){return this.cells.get(t)}strike(t,e){const n=this.cells.get(t);n&&this.damage(n,e)}impact(t,e,n){for(const i of this.props){if(i.hp===0)continue;const r=Math.hypot(i.x-t.x,i.z-t.z);r<e&&this.damage(i,n*(1-.45*r/e))}}damage(t,e){if(!(e>0)||t.hp===0)return;t.hp=Math.max(0,t.hp-e);const n=t.hp===0?2:t.hp<t.capacity*.65?1:0;t.stage!==n&&(t.stage=n,this.revision++,n===2&&(this.cells.delete(t.cell),this.opened()))}}const Oh=2.4,Bh=3;class q0{count=0;best=0;bonus=0;remaining=0;get progress(){return this.remaining/Oh}get badge(){return this.count<Bh?null:this.count>=16?"OVERPRESSURE":this.count>=10?"SCRAP STORM":this.count>=6?"PILEUP":"CHAIN REACTION"}step(t){this.count&&(this.remaining-=t,this.remaining<1e-8&&this.end())}add(){this.count++,this.best=Math.max(this.count,this.best),this.remaining=Oh,this.count>=Bh&&(this.bonus+=Math.min(24,this.count*2))}end(){this.count=0,this.remaining=0}}const wa=1/60,_r={price:12,liters:40,limit:4},Hh=10,Y0=10,$0=4,j0=3.1,Vh=4.4,Z0=8,Gh=2,Qi=.25,Wh="Protect the marked properties. Keep an open lane to a tap.",K0={normal:[20,90],short:[9,11]},J0={normal:[20,46],short:[9,24]},Q0=Object.keys(Zo),tm={width:0,reach:0,force:0,tank:0,refill:0,recycle:0,sprinkler:0,barrier:0,helper:0,permit:0,economy:0};function Xh(s){const t=wn("croatia")+1,e=s.tiles.filter(({x:n,z:i})=>Math.max(Math.abs(n),Math.abs(i))<t);return{report:e,pavement:e.filter(n=>si(n)>=0)}}class qh{constructor(t=!1,e=1396856147,n=!1){this.short=t,this.rng=e||1,this.survivors=new G0(e);const i=n?J0:K0;this.durations=t?i.short:i.normal,this.timer=this.durations[0],this.loadCivicSites(),n?(this.call={target:Th[0],missed:0,limit:f0},this.say("Dispatch","One address per wave. Start when you’re ready.",6)):this.say("Dispatch","Protect the marked properties. Buy a sprinkler or meet a neighbor before the shift.",9)}short;map=vh("croatia");scoring=Xh(this.map);scrap=new Op;streak=new q0;scrapBlocked=(t,e)=>this.blocked(Ot(t,e));scenery=this.newScenery();player=this.newPlayer();phase="prep";timer;wave=1;pressure=0;points=36;emergencyTanks=0;deployables=[];events=[];notice=null;build=null;choices=[];levels={...tm};pickup=null;residents=[];stamp=0;evicted=!1;disabled=0;helped=0;liters=0;completed=0;call=null;navigation=new Is;housingCheck=new Is;placementKey=ae;placementValid=!1;durations;survivors;fight=new U0(this);occupied=new Map;noticeTime=0;fragranceSite=ph;clankerGrants=0;lastClankerWave=0;repairPermits=0;hintTimes=new Map;runningClock=0;worldClock=0;cleanSeconds=0;desirability=0;defenseScore=0;cleanWork=0;efficiencyCredit=0;announcedWater=!1;glideHeld=!1;walkMomentum={x:0,z:0};hoseBusy=!1;layoutChanged=!0;rng;get threats(){return this.fight.threats.bolts}get airdrops(){return this.fight.airdrops}get landings(){return this.fight.landings.vessels}get enemies(){return this.fight.enemies}get score(){const t=260*this.completed,e=Math.floor(this.cleanSeconds*(this.short?5:1)),n=this.defenseScore,i=this.helped*80,r=Math.max(0,Math.floor(this.efficiencyCredit-this.liters*.75)),o=this.streak.bonus;return{total:t+e+n+i+r+o,waves:t,clean:e,defense:n,helped:i,efficiency:r,chain:o}}get forecast(){const t=this.phase==="prep"?this.wave:Math.min(this.wave+1,Hh),e=gh[t]??Wh,n=Ho[t],i=this.map.objectives.find(o=>o.hp>0&&o.hp<o.capacity*.55);let r="";return this.player.water<30?r=" Your tank is low. Refill at the west blue tap.":i?r=` ${i.name} is exposed. Repair it during prep.`:t>1&&!this.deployables.length&&(r=" Use prep to place a defense."),`Wave ${t}: ${e}${n?` ${n}`:""}${r}`}get interaction(){return this.findInteraction()}get placement(){return this.placementAt(this.player.aim)}placementAt(t){if(this.phase!=="prep"||!this.build)return null;const e=Ot(t.x,t.z);return e===ae?null:{at:this.map.tiles[e],valid:this.canPlace(this.build,e)}}step(t,e){if(!(this.phase==="upgrade"||this.phase==="summary"||this.survivors.choices.length)){if(this.phase==="eviction"||this.phase==="defeat"){const n=this.timer-t;this.timer=n<=1e-8?0:n,this.evicted&&(this.stamp=1-this.timer/Vh),this.timer===0&&(this.phase="summary");return}if(this.clock(t),this.movePlayer(t,e),this.phase==="combat"&&(this.streak.step(t),this.fight.step(t,e),this.player.water<=0&&(this.player.thrusting=!1)),this.player.hp<=0||!this.call&&!this.map.objectives.some(n=>n.hp>0)){this.finish(!1);return}if(!(this.call&&this.phase==="prep")){if(this.call&&this.phase==="combat"&&this.map.objectives[this.call.target].hp<=0){this.resolve(!0);return}if(this.phase==="combat"&&(this.survivors.tick(t,this.player,this.fight.enemies,(n,i)=>this.fight.sideHit(n,i)),this.survivors.choices.length)){this.player.spraying=!1,this.player.thrusting=!1,this.signal("upgrade",this.player);return}this.timer=Math.max(0,this.timer-t),this.timer<=1e-8&&this.advance()}}}stepPractice(t,e){this.clock(t),this.movePlayer(t,e),this.fight.practiceHose(t,e),this.player.water<=0&&(this.player.thrusting=!1)}get canBuyTank(){return this.phase==="prep"&&this.player.hp>0&&!this.survivors.choices.length&&this.emergencyTanks<_r.limit&&this.points>=_r.price}buyEmergencyTank(){return this.canBuyTank?(this.points-=_r.price,this.emergencyTanks++,this.signal("build",this.player),!0):!1}get canUseTank(){return(this.phase==="prep"||this.phase==="combat")&&this.player.hp>0&&!this.survivors.choices.length&&this.emergencyTanks>0&&this.player.water<this.player.tank}useEmergencyTank(){return this.canUseTank?(this.emergencyTanks--,this.player.water=Math.min(this.player.tank,this.player.water+_r.liters),this.signal("refill",this.player),!0):!1}skip(){this.phase==="prep"&&this.advance()}select(t){this.phase==="prep"&&(this.build=t===this.build?null:t)}place(t,e=!0){if(this.phase!=="prep"||!this.build)return!1;const n=Ot(t.x,t.z);if(!this.canPlace(this.build,n)){const l=this.points<ii[this.build].cost?"Not enough civic points.":"Invalid site. Keep routes to the tap, terminal, neighbors and properties.";return e&&this.say("Dispatch",l,2.4),!1}const{x:i,z:r}=this.map.tiles[n],o=this.build,a=ii[o].hp+(o==="barrier"||o==="planter"?this.levels.barrier*40:0),c={x:i,z:r,kind:o,hp:a,capacity:a};return this.points-=ii[o].cost,this.deployables.push(c),this.occupied.set(n,c),this.layoutChanged=!0,this.placementKey=ae,this.signal("build",c),!0}interact(){const t=this.findInteraction();if(!t)return!1;switch(t.kind){case"helper":return this.grantUtility(),!0;case"pickup":this.pickup=null,this.placementKey=ae,this.points+=9,this.say("Clanker","Claude Code Fragrance: +9 CP. Top notes of cedar. Dry-down of permission prompts.",6);break;case"neighbor":this.handleRequest(t.resident,t.service);break;case"repair":this.repair(t.target);break}return!1}chooseFieldCard(t){return this.phase!=="combat"||!this.survivors.choose(t)?!1:(t==="patch"&&(this.player.hp=Math.min(100,this.player.hp+25)),t==="flush"&&(this.player.water=Math.min(this.player.tank,this.player.water+40)),t==="voucher"&&(this.points+=12),this.signal("stamp",this.player),!0)}buyUpgrade(t){return this.phase!=="upgrade"||!this.choices.includes(t)?!1:(this.applyUpgrade(t),this.choices=[],this.nextWave(),!0)}applyUpgrade(t){if(this.levels[t]++,t==="permit"&&this.repairPermits++,t==="tank"&&(this.player.tank+=25,this.player.water+=25),t==="barrier")for(const e of this.deployables)this.isWall(e.kind)&&(e.capacity+=40,e.hp+=40);this.signal("upgrade",this.player)}grantUtility(){if(this.notice?.grant&&(this.notice=null),this.clankerGrants>=4)return;if(!this.clankerGrants){this.points+=5,this.clankerGrants++,this.lastClankerWave=this.wave,this.say("Clanker","Field grant issued: +5 CP. I put the rest of the funding in the plan.",4.5,{grant:!0});return}if(this.wave-this.lastClankerWave<4-this.levels.helper)return;const t=this.deployables.some(n=>n.kind==="sprinkler");let e;this.player.water<this.player.tank/2&&this.levels.refill<3?e="refill":t&&this.levels.sprinkler<3?e="sprinkler":e=Hp.find(n=>this.levels[n]<3),e&&(this.clankerGrants++,this.lastClankerWave=this.wave,this.applyUpgrade(e),this.say("Clanker",`Free field upgrade: ${Zo[e].name}. ${Zo[e].description}`,6,{grant:!0}))}random(){return this.rng^=this.rng<<13,this.rng^=this.rng>>>17,this.rng^=this.rng<<5,(this.rng>>>0)/4294967296}signal(t,e,n){this.events.push({kind:t,at:{x:e.x,z:e.z},strength:n})}say(t,e,n=5,i){if(!(i?.subtitle&&this.notice&&!this.notice.subtitle)){if(t==="Neon"||t==="Hydrogen"){const r=`${t}:${e}`;if((this.hintTimes.get(r)??0)>this.runningClock)return;this.hintTimes.set(r,this.runningClock+(t==="Neon"?22:55))}this.notice={speaker:t,text:e,...i},this.noticeTime=n}}blocked=t=>{const e=this.occupied.get(t);return this.scenery.blocked(t)||t===ae||this.map.tiles[t].solid||e!==void 0&&this.isWall(e.kind)};slide(t,e,n,i,r=!1){this.clearAt(t.x+e,t.z,i,r)&&(t.x+=e),this.clearAt(t.x,t.z+n,i,r)&&(t.z+=n)}obstacle(t){return this.occupied.get(t)}refreshRoutes(){this.layoutChanged&&(this.layoutChanged=!1,this.buildFlow(this.navigation,ae,!0))}attackable(t){return(!this.call||this.call.target===t)&&(this.map.objectives[t]?.hp??0)>0}damageObjective(t,e){if(!this.attackable(t))return;const n=this.map.objectives[t];if(n.hp=Math.max(0,n.hp-e),!(n.hp>0)){if(this.layoutChanged=!0,this.call){this.signal("claim",n);return}for(const i of this.map.tiles)Sr(n,i)&&(i.claimed=!0,i.dirt=Math.max(i.dirt,.75));this.say("Neon",`${n.name} has been claimed. Defend the remaining properties.`,6),this.signal("claim",n)}}removeBuild(t){this.occupied.delete(Ot(t.x,t.z)),this.deployables.splice(this.deployables.indexOf(t),1),this.layoutChanged=!0,this.placementKey=ae}damageBuild(t,e){t.hp-=e,!(t.hp>0)&&(this.removeBuild(t),this.signal("claim",t))}wreck(t,e,n=!1,i){n&&this.phase==="combat"&&this.streak.add(),this.survivors.drop(t,e),this.disabled++,this.points+=e,this.efficiencyCredit+=e*3;const r=n&&this.phase==="combat"?this.streak.count:0;return this.events.push({kind:"shutdown",at:{x:t.x,z:t.z},from:i,streak:r}),r}clean(t,e){if(t===ae)return;const n=this.map.tiles[t],i=Math.min(n.dirt,e);n.dirt-=i,n.dirt<.001&&(n.dirt=0),n.wet=Math.max(n.wet,.8),this.cleanWork+=i,this.cleanWork>=2.5&&(this.points++,this.cleanWork-=2.5),this.efficiencyCredit+=i*1.4}isWall(t){return t==="barrier"||t==="planter"}newPlayer(){const{x:t,z:e}=this.map.start;return{x:t,z:e,hp:100,water:100,tank:100,pulseCooldown:0,glideVelocity:{x:0,z:0},thrusting:!1,gliding:!1,refilling:!1,hurt:0,aim:{x:t,z:e-1},moving:!1,spraying:!1,streamEnd:{x:t,z:e},nozzle:"narrow",streamLanes:[]}}advance(){this.phase==="prep"?(this.phase="combat",this.timer=this.durations[1],this.build=null,this.announcedWater=!1,this.refreshRoutes(),this.survivors.startWave(),this.fight.begin(this.timer,Mp[this.wave]),this.signal("wave",this.player),this.say("Neon",gh[this.wave]??Wh)):this.phase==="combat"&&this.resolve()}resolve(t=!1){t&&this.call?this.call.missed++:this.completed++,this.survivors.endWave(),this.streak.end(),this.fight.clear(),this.player.moving=!1,this.player.spraying=!1,this.player.refilling=!1,this.stopGlide();for(let c=this.deployables.length-1;c>=0;c--){const l=this.deployables[c];l.kind==="barrier"&&this.removeBuild(l)}const e=this.call&&this.map.objectives[this.call.target],n=e?3*e.hp/e.capacity:this.map.objectives.reduce((c,l)=>c+l.hp/l.capacity,0),i=this.scoring.report.reduce((c,l)=>c+(1-l.dirt)*(l.claimed?.25:1),0)/this.scoring.report.length;this.defenseScore+=Math.round(42*n);const r=t?7:6+Math.floor(4*n+i*5);if(this.points+=r+Gh*this.levels.economy,this.desirability=Math.min(1.5,this.desirability+i*n*.06),this.pressure=(this.call?this.wave:this.completed)*.58+this.desirability,this.call&&this.call.missed>=this.call.limit){this.finish(!1);return}if(this.wave===Hh){this.finish(!0);return}this.timer=0,this.phase="upgrade";const o=Q0.filter(c=>this.levels[c]<3);this.choices=Array.from({length:3},()=>o.splice(Math.floor(this.random()*o.length),1)[0]);const a=Ho[this.wave+1];a?this.say("Hydrogen",`Next shift: ${a}`,8):this.completed===1&&this.say("Hydrogen","Clean streets earn more CP and draw investors. Help neighbors for extra CP.",8),this.signal("upgrade",this.player)}nextWave(){this.wave++,this.phase="prep",this.timer=this.durations[0];const t=qp(this.wave);if(this.map.district!==t){this.survivors.clearDistrict(),this.map=vh(t),this.scoring=Xh(this.map);const{x:n,z:i}=this.map.start;Object.assign(this.player,{x:n,z:i,aim:{x:n,z:i-1},streamEnd:{x:n,z:i}}),this.deployables=[],this.occupied.clear(),this.pickup=null,this.layoutChanged=!0,this.loadCivicSites()}if(this.wave>=5&&(this.map.taps[1].active=!1),this.wave===7&&Jp(this.map),this.wave===mh[this.map.district]&&(this.pickup=this.fragranceSite),this.call){const n=this.call.target;this.call.target=Th[this.wave-1];for(const i of this.map.objectives)i.hp=i.capacity,delete i.construction;this.layoutChanged=!0,this.call.target!==n&&this.stageCrew(this.map.objectives[this.call.target]),this.player.hp=Math.min(100,this.player.hp+32),this.player.water=this.player.tank}else this.wave>=4&&(this.player.hp=Math.min(100,this.player.hp+10));this.placementKey=ae;const e=Ho[this.wave];if(e)this.say("Hydrogen",e,8);else{const n=xh[this.wave%xh.length];this.say("Hydrogen",n,5,{subtitle:!0})}}finish(t){this.fight.cancelAirdrops(),this.fight.landings.clear(),this.fight.threats.clear(),this.survivors.endWave(),this.streak.end(),this.evicted=t,this.player.spraying=!1,this.player.refilling=!1,this.stopGlide(),this.player.moving=!1,this.build=null,this.notice=null,this.phase=t?"eviction":"defeat",this.timer=t?Vh:j0,this.signal(t?"stamp":"defeat",this.player)}clearAt(t,e,n,i){const r=Ot(t-n,e-n),o=Ot(t+n,e+n);return r===ae||o===ae?!1:i?!0:!this.blocked(r)&&!this.blocked(o)&&!this.blocked(Ot(t+n,e-n))&&!this.blocked(Ot(t-n,e+n))}canPlace(t,e){if(e===ae||this.scenery.blocked(e)||this.points<ii[t].cost||this.occupied.has(e))return!1;const n=this.map.tiles[e],i=Math.max(Math.abs(n.x-this.player.x),Math.abs(n.z-this.player.z));if(n.solid||n.claimed||n.ground==="construction"||i<=.5+Qi)return!1;const{gates:r,objectives:o,taps:a,helper:c,start:l}=this.map,h=this.pendingFragrance;if(r.some(x=>Wt(n,x)<1.5)||o.some(x=>Wt(n,x)<1.65)||a.some(x=>Wt(n,x)<1.15)||Wt(n,c)<1.15||Wt(n,l)<1.15||this.residents.some(x=>Wt(n,x)<1.15)||h&&Wt(n,h)<1.15)return!1;if(!this.isWall(t))return!0;const u=Ot(this.player.x,this.player.z),f=e*this.map.tiles.length+u;if(f===this.placementKey)return this.placementValid;this.placementKey=f;const d=this.housingCheck;if(this.buildFlow(d,e),r.some(x=>d.distance[Ot(x.x,x.z)]<0))return this.placementValid=!1;d.clear(),d.seed(u),d.fill(this.blocked,e);const p=x=>d.distance[Ot(x.x,x.z)]>=0;return this.placementValid=p(a[0])&&p(c)&&(!h||p(h))&&this.residents.every(x=>x.helped||p(x))&&o.every(x=>x.hp<=0||this.map.tiles.some((g,m)=>d.distance[m]>=0&&Sr(x,g))),this.placementValid}gatesForCall(){return this.map.gates.filter(t=>this.navigation.distance[Ot(t.x,t.z)]>=0).sort((t,e)=>this.navigation.distance[Ot(t.x,t.z)]-this.navigation.distance[Ot(e.x,e.z)])}stageCrew(t){this.refreshRoutes();const e=this.gatesForCall().find(h=>this.navigation.distance[Ot(h.x,h.z)]>=5),n=e&&{cell:Ot(e.x,e.z)};if(n){let h=n.cell;for(;this.navigation.distance[h]>2;){const f=this.navigation.next(h);if(f===h)break;h=f}const u=this.map.tiles[h];if(u&&this.clearAt(u.x,u.z,Qi,!1)){this.moveCrewTo(u);return}}const i=[...this.map.taps].filter(h=>h.active).sort((h,u)=>Wt(h,t)-Wt(u,t))[0],r=i?{x:i.x-t.x,z:i.z-t.z}:{x:0,z:1},o=Math.hypot(r.x,r.z)||1,a={x:t.x+r.x*3.1/o,z:t.z+r.z*3.1/o};let c=null,l=1/0;for(const h of this.map.tiles){const u=Wt(h,a);u>=l||Wt(h,t)<2.5||!this.clearAt(h.x,h.z,Qi,!1)||(l=u,c=h)}c&&this.moveCrewTo(c)}moveCrewTo({x:t,z:e}){Object.assign(this.player,{x:t,z:e,aim:{x:t,z:e-1},streamEnd:{x:t,z:e}})}buildFlow(t,e=ae,n=!1){t.clear();for(let i=0;i<this.map.objectives.length;i++){const r=this.map.objectives[i];if(!(r.hp<=0||n&&!this.attackable(i)))for(let o=0;o<this.map.tiles.length;o++)o!==e&&!this.blocked(o)&&Sr(r,this.map.tiles[o])&&t.seed(o,i)}t.fill(this.blocked,e)}get pendingFragrance(){return this.wave<mh[this.map.district]?this.fragranceSite:this.pickup}newScenery(){return new X0(()=>{this.layoutChanged=!0,this.placementKey=ae})}loadCivicSites(){this.scrap.clear(),this.scenery=this.newScenery();const t=this.housingCheck,{start:e,taps:n,helper:i,district:r}=this.map;t.clear(),t.seed(Ot(e.x,e.z)),t.fill(this.blocked);const o=[...n,i,e];this.residents=Bp[r].map(a=>{const{x:c,z:l}=this.nearestCivicSite(a.near,o,2),h={...a,x:c,z:l,stage:"waiting",helped:!1};return o.push(h),h}),this.fragranceSite=this.nearestCivicSite(ph,o,1.2),this.scenery.populate(this.map,[...o,...this.map.gates,this.fragranceSite])}nearestCivicSite(t,e,n){let i,r=1/0;for(let o=0;o<this.map.tiles.length;o++){if(this.housingCheck.distance[o]<0)continue;const a=this.map.tiles[o],c=Wt(t,a);c>=r||e.some(l=>Wt(a,l)<n)||(i=a,r=c)}if(!i)throw new Error(`No reachable civic site in ${this.map.district}`);return i}findInteraction(){if(this.phase!=="prep"&&this.phase!=="combat")return null;const t=this.pendingVisit();if(t)return{kind:"neighbor",label:`${va[t.service].action} for ${t.name}`,resident:t,service:!0};if(this.pickup&&Wt(this.player,this.pickup)<1.65)return{kind:"pickup",label:"Collect Claude Code Fragrance"};if(Wt(this.player,this.map.helper)<1.8)return{kind:"helper",label:"Ask a Clanker"};const e=this.residents.find(r=>!r.helped&&Wt(this.player,r)<1.65);if(e)return{kind:"neighbor",label:this.neighborLabel(e),resident:e,service:!1};const n=this.phase==="prep"?this.nearRepair():null;return n?{kind:"repair",label:`Repair ${"name"in n?n.name:ii[n.kind].name} · ${this.repairCost} CP`,target:n}:this.closestTap()?{kind:"refill",label:this.player.water>=this.player.tank?"Tank full":this.hoseBusy?"Release spray to refill":this.glideHeld?"Release glide to refill":this.player.gliding?"Refill after coasting":"Auto-refilling"}:null}pendingVisit(){return this.residents.find(t=>{if(t.stage!=="pending")return!1;if(t.service==="filing")return Wt(this.player,this.map.helper)<1.8;const e=this.map.taps[0];return e.active&&Wt(this.player,e)<1.85})}neighborLabel(t){return t.stage==="recorded"?`Report back to ${t.name}`:t.stage==="pending"?`${t.name} · Visit the ${va[t.service].target}`:`Talk to ${t.name}`}handleRequest(t,e){const n=va[t.service];if(e){t.stage="recorded",this.say("Dispatch",`${n.evidence}. Return to ${t.name} and press E.`,8);return}if(t.stage!=="recorded"){t.stage="pending",this.say(t.name,`${t.request} Press E at the ${n.target}.`,8);return}t.helped=!0,this.helped++;const i=Z0+Gh*this.levels.economy;this.points+=i,this.placementKey=ae,this.say(t.name,`${t.thanks} +${i} CP`,8)}closestTap(){return this.map.taps.find(t=>t.active&&Wt(t,this.player)<1.85)??this.deployables.find(t=>t.kind==="tap"&&t.hp>0&&Wt(t,this.player)<1.85)}nearRepair(){return this.map.objectives.find(t=>t.hp>0&&t.hp<t.capacity&&Wt(t,this.player)<3)??this.deployables.find(t=>t.hp<t.capacity&&Wt(t,this.player)<1.6)}get repairCost(){return this.repairPermits>0?$0:Y0}repair(t){const e=this.repairCost;if(this.points<e){this.say("Dispatch",`A repair costs ${e} civic points.`,3);return}this.points-=e,this.repairPermits>0&&this.repairPermits--,t.hp=Math.min(t.capacity,t.hp+65),this.signal("build",t),this.say("Dispatch","Repair approved and billed.")}movePlayer(t,e){const n=this.player,i=this.map.tiles[Ot(n.x,n.z)],r=5.4*(i.claimed?.69:1-i.dirt*.22),o=Math.hypot(e.x,e.z),{x:a,z:c}=n,l=n.glideVelocity,h=e.glide&&n.water>0?Math.min(t,n.water/Ah):0,u=!n.thrusting&&h>0;u&&n.moving&&Math.hypot(l.x,l.z)<Sa&&(l.x=this.walkMomentum.x,l.z=this.walkMomentum.z);const f=Math.hypot(l.x,l.z)>=Sa,d=h>0||f;if(this.glideHeld=!!e.glide,n.thrusting=h>0,n.thrusting){const x=o>.08;let g=x?e.x:f?l.x:e.aim.x-a,m=x?e.z:f?l.z:e.aim.z-c;const y=Math.hypot(g,m);g=y>.001?g/y:0,m=y>.001?m/y:-1,u&&this.events.push({kind:"glide",at:{x:a,z:c},from:{x:a-g,z:c-m}});const _=Math.min(n.water,h*Ah);n.water=Math.max(0,n.water-_),n.water<=1e-8&&(n.water=0),this.liters+=_,this.travelGlide(h,g*Ds,m*Ds,Zf)}const p=t-h;p>0&&d&&this.travelGlide(p,0,0,v0),n.thrusting&&=n.water>0,n.gliding=n.thrusting||Math.hypot(l.x,l.z)>=Sa,n.gliding||(l.x=l.z=0),!d&&o&&this.slide(n,e.x*t*r/Math.max(1,o),e.z*t*r/Math.max(1,o),Qi),this.walkMomentum.x=!d&&t>0?(n.x-a)/t:0,this.walkMomentum.z=!d&&t>0?(n.z-c)/t:0,n.moving=Math.abs(n.x-a)+Math.abs(n.z-c)>.001,n.aim.x=e.aim.x,n.aim.z=e.aim.z,n.pulseCooldown=Math.max(0,n.pulseCooldown-t),n.hurt=Math.max(0,n.hurt-t),this.hoseBusy=e.spray||e.burst||e.pulse,n.refilling=!1,!this.hoseBusy&&!this.glideHeld&&!d&&n.water<n.tank&&this.closestTap()&&(n.water=Math.min(n.tank,n.water+t*48*(1+.4*this.levels.refill)),n.refilling=n.water<n.tank,this.runningClock%.25<t&&this.signal("refill",n)),this.phase==="combat"&&n.water<15&&!this.announcedWater&&(this.announcedWater=!0,this.say("Neon","Low water. Release the hose near a blue tap to refill automatically. The hose still trickles at empty.")),n.water>45&&(this.announcedWater=!1)}stopGlide(){this.player.thrusting=!1,this.player.gliding=!1,this.player.glideVelocity.x=this.player.glideVelocity.z=0,this.walkMomentum.x=this.walkMomentum.z=0,this.glideHeld=!1}travelGlide(t,e,n,i){const r=this.player,o=r.glideVelocity,a=Math.ceil(t*Ds/Qi),c=t/a;for(let l=0;l<a;l++){const h=o.x,u=o.z;_0(o,e,n,i*c);const f=(h+o.x)*c*.5,d=(u+o.z)*c*.5,{x:p,z:x}=r;if(this.slide(r,f,d,Qi),f&&r.x===p&&(o.x=0),d&&r.z===x&&(o.z=0),this.phase!=="combat")continue;const g=Math.hypot(r.x-p,r.z-x)/c;g>=jf&&this.fight.ramGlide({x:p,z:x},r,g)}}clock(t){if(this.scrap.step(t,this.scrapBlocked),this.runningClock+=t,this.noticeTime-=t,this.noticeTime<=0&&(this.notice=null),this.worldClock+=t,this.worldClock<.2)return;const e=this.worldClock;this.worldClock=0;let n=0;for(const i of this.map.tiles)i.wet=Math.max(0,i.wet-e*.65);if(this.phase==="combat"){for(const i of this.scoring.pavement)!i.solid&&!i.claimed&&(n+=1-i.dirt);this.cleanSeconds+=e*n/70}}}const Qf=18,Yh=(s,t)=>s&&Math.floor(s.x)===Math.floor(t.x)&&Math.floor(s.z)===Math.floor(t.z);class em{constructor(t=!1){this.explicit=t}explicit;focus=null;failed=null;nearby=[];pending=[];version={game:null,player:ae,tool:"",points:-1};reset(){this.focus=null,this.failed=null,this.version.game=null}hover(t){(!t||!Yh(this.focus,t))&&(this.failed=null),this.focus=t}tap(t,e){return!t.build||t.phase!=="prep"?!1:!this.explicit&&Yh(this.focus,e)?this.attempt(t,e):(this.focus=e,this.failed=null,!1)}confirm(t){return this.focus!==null&&this.attempt(t,this.focus)}attempt(t,e){return!t.build||t.phase!=="prep"?!1:(this.focus=e,t.place(e,!1)?(this.failed=null,this.focus=null,this.version.game=null,!0):(this.failed=t.points<ii[t.build].cost?"costly":"invalid",!1))}draw(t,e){if(!t?.build||t.phase!=="prep")return{hint:this.explicit?"Choose gear":"Pick something to build.",state:"choose",preview:null,suggestions:[]};const n=Ot(t.player.x,t.player.z),i=this.version;if(i.game!==t||i.player!==n||i.tool!==t.build||i.points!==t.points){this.version={game:t,player:n,tool:t.build,points:t.points},this.nearby=[],this.pending=[];const h=Math.floor(t.player.x)+.5,u=Math.floor(t.player.z)+.5;for(let f=-4;f<=4;f++)for(let d=-4;d<=4;d++){if(Math.max(Math.abs(d),Math.abs(f))<2||d*d+f*f>21)continue;const x=Ot(h+d,u+f),g=t.map.tiles[x];g&&!g.solid&&!g.claimed&&this.pending.push(g)}this.pending.sort((f,d)=>$h(f,h,u)-$h(d,h,u))}const r=this.explicit?8:Qf;if(t.points>=ii[t.build].cost)for(let h=0;h<3&&this.nearby.length<r&&this.pending.length;h++){const u=this.pending.shift();t.placementAt(u)?.valid&&this.nearby.push(u)}const o=this.focus??this.nearby[0],a=o?t.placementAt(o):null;if(this.failed)return{hint:this.failed==="costly"?"Not enough civic points.":"This tile is unavailable.",state:this.failed,preview:a,suggestions:this.nearby};const c=e&&!!this.focus;return{hint:this.explicit?e?c?ii[t.build].name:"Tap a tile to preview":"Click a tile to place":e?c?"Tap again to place, or pick another tile.":"Tap a tile to preview.":"Move to preview, click to place.",state:c?"confirm":"ready",preview:a,suggestions:this.nearby}}}function $h(s,t,e){return(s.x-t)**2+(s.z-e)**2}const Lr=22050,jh=60/156/4,td=16,Js=Math.PI*2,nm=[38,38,41,39,38,43,41,37,46,43,38,39,38,38,41,37],im=["100.0.00.1000.0.","0.001..00.001.0.","1...0.001..0.00.","000.1...0.0.1..."],sm=["1.....0.1...0.0.","1...1.....0.00.."];function rm(s){for(let t=0;t<td;t++){const e=t>=8&&t<12,n=e?sm[t%2]:im[t%4],i=nm[t];for(let r=0;r<16;r++){const o=t*16+r;if(n[r]!=="."){const a=n[r]==="1",c=a?i:38;s(o,a?"chord":"chug",c,a?.26:r%2?.17:.22),s(o,"bass",c-12,a?.2:.15)}if(r===0||r===8||!e&&(r===6||t%2&&r===11)?s(o,"kick",0,.39):(r===1||r===7||r===9||t%2&&r>=13)&&s(o,"kick",0,.28,!0),(e?r===8:r===4||r===12)?s(o,"snare",0,.3):t%4===3&&r>=13&&s(o,"snare",0,.1+(r-13)*.055),r%2||s(o,"hat",0,r%4?.055:.09),r===0&&(t%4===0||t===15)&&s(o,"crash",0,.16),[0,6,10].includes(r)){const a=i+12+(r===6?7:r===10?t%2?3:10:0);s(o,"lead",a,e?.105:.08,!e)}}}}const om={chug:.079,chord:.31,bass:.14,kick:.17,snare:.17,hat:.064,crash:.55,lead:.22};function am(s,t){const e=new Float32Array(Math.round(om[s]*Lr)),n=Js*440*2**((t-69)/12);let i=113,r=0,o=0,a=0;for(let c=0;c<e.length;c++){const l=c/Lr,h=n*l;i=Math.imul(i,1664525)+1013904223>>>0;const u=i/2147483648-1,f=(u-r)*.5;r=u;let d=0;switch(s){case"chord":case"chug":{const p=s==="chug",g=Math.sin(h)+.72*Math.sin(1.498*h)+.42*Math.sin(2.008*h)+.27*Math.sin(3*h)+.24*f*Math.exp(-l*180);o+=(Math.tanh(3.2*g)-o)*(p?.25:.42),a+=(o-a)*.014,d=(o-.6*a)*Math.exp(-l*(p?33:6));break}case"bass":d=(.85*Math.sin(h)+.28*Math.sin(2*h))*Math.exp(-l*11);break;case"kick":d=Math.sin(Js*(47*l+2.4*(1-Math.exp(-l*65))))*Math.exp(-l*23)+f*.27*Math.exp(-l*260);break;case"snare":d=(.42*Math.sin(Js*183*l)+.22*Math.sin(Js*339*l))*Math.exp(-l*39)+u*.8*Math.exp(-l*26);break;case"hat":case"crash":d=(f+.16*Math.sin(25313*l)*Math.sin(33131*l))*Math.exp(-l*(s==="hat"?64:7));break;case"lead":{const p=h+.17*Math.sin(Js*5.5*l);d=(Math.sin(p)+.28*Math.sin(3*p))*Math.exp(-l*7);break}}e[c]=d*Math.min(1,c/30,(e.length-1-c)/90)}return e}function cm(){const s=Math.round(td*16*jh*Lr),t=new Float32Array(s),e=new Float32Array(s),n=new Map;return rm((i,r,o,a,c)=>{const l=`${r}:${o}`;let h=n.get(l);h||(h=am(r,o),n.set(l,h));const u=c?e:t,f=Math.round(i*jh*Lr);for(let d=0;d<h.length;d++)u[(f+d)%s]+=h[d]*a*.78}),{main:t,battle:e}}function lm(s){const{main:t,battle:e}=cm();return[t,e].map(n=>{const i=s.createBuffer(1,n.length,Lr);return i.getChannelData(0).set(n),i})}const hm={calm:[],game:[]};class um{constructor(t,e){this.audio=t,this.tracks=e,t.preload="none",t.addEventListener("ended",()=>{t.ended&&this.advance()}),t.addEventListener("loadedmetadata",()=>{!this.restoring||!this.cue||!t.readyState||(t.currentTime=this.cursor[this.cue].seconds,this.restoring=!1,this.retry())}),t.addEventListener("error",()=>{t.error&&this.failed()})}audio;tracks;cue;active=!1;current="";generation=0;pending=!1;skip=new Set;cursor={calm:{index:0,seconds:0},game:{index:0,seconds:0}};restoring=!1;select(t,e){const n=this.active!==e;return this.active=e,this.cue!==t?(this.cue&&this.current&&!this.restoring&&!this.audio.seeking&&(this.cursor[this.cue].seconds=this.audio.currentTime),this.cue=t,this.loadTrack()):n&&(e?this.retry():(this.generation++,this.pending=!1,this.audio.pause())),!!this.current}retry(){if(!this.active||!this.current||this.restoring||this.pending||!this.audio.paused)return;this.pending=!0;const t=this.generation;this.audio.play().catch(e=>{if(t!==this.generation)return;const n=e instanceof DOMException?e.name:"";n!=="AbortError"&&n!=="NotAllowedError"&&this.failed()}).finally(()=>{t===this.generation&&(this.pending=!1)})}failed(){this.current&&(this.skip.add(this.current),this.advance())}advance(){if(!this.cue||!this.current)return;const t=this.cursor[this.cue];t.index=(t.index+1)%this.tracks[this.cue].length,t.seconds=0,this.loadTrack()}loadTrack(){this.restoring=!1,this.generation++,this.pending=!1,this.audio.pause();const t=this.cue;if(!t)return;const e=this.tracks[t],n=e.filter(r=>!this.skip.has(r));if(!n.length){this.current="",this.audio.getAttribute("src")&&(this.audio.removeAttribute("src"),this.audio.load());return}const i=this.cursor[t];for(;this.skip.has(e[i.index]);)i.index=(i.index+1)%e.length,i.seconds=0;this.current=e[i.index],this.restoring=i.seconds>0,this.audio.preload=this.restoring?"metadata":"none",this.audio.loop=n.length===1,this.audio.src=this.current,this.restoring?this.audio.load():this.retry()}}const fm={airdrop:[142,31,.48,.38,"triangle"],"landing-ramp":[112,42,.21,.24,"triangle"],volley:[311,99,.28,.16,"sawtooth"],glide:[92,178,.19,.19,"triangle"],ram:[156,58,.16,.25,"square"],burst:[170,55,.28,.31,"triangle"],pulse:[410,89,.43,.29,"sine"],shutdown:[260,37,.29,.25,"square"],sludge:[116,37,.29,.17,"triangle"],hit:[93,46,.18,.22,"triangle"],refill:[630,880,.11,.055,"sine"],build:[198,380,.16,.18,"triangle"],claim:[144,48,.31,.24,"sawtooth"],wave:[385,550,.32,.18,"triangle"],upgrade:[490,790,.3,.16,"sine"],stamp:[64,32,.63,.38,"triangle"],defeat:[240,46,.55,.23,"triangle"]};class dm{constructor(t=hm){if(this.tracks=t,typeof document>"u"||!(t.calm.length||t.game.length))return;const e=()=>{this.unlock(),document.removeEventListener("pointerup",e),document.removeEventListener("keydown",e)};document.addEventListener("pointerup",e,{once:!0}),document.addEventListener("keydown",e,{once:!0})}tracks;context;output;hose;hiss;thruster;lastThrust=!1;music;opus;cue="calm";battle;lastBattle=0;playingMusic=!1;lastVolume=0;lastPressure=0;heard=new Set;unlock(){this.context||this.setup(),this.context?.state==="suspended"&&this.context.resume().catch(()=>{}),this.syncMusic(),this.opus?.retry()}render(t,e,n,i,r,o=0,a=!1){this.cue=r;const c=this.context;if(!c||!this.hose||!this.output||!this.hiss)return;const l=c.currentTime;i!==this.lastVolume&&(this.lastVolume=i,this.output.gain.setTargetAtTime(i*.48,l,.025)),this.syncMusic();const h=r==="game"?Math.min(1,Math.max(0,(o-5)/22)):0;h!==this.lastBattle&&(this.lastBattle=h,this.battle?.gain.setTargetAtTime(h,l,.4));const u=e?n>.18?1:.4:0;u!==this.lastPressure&&(this.lastPressure=u,this.hose.gain.setTargetAtTime(u*.29,l,.04),this.hiss.frequency.setTargetAtTime(u===1?1700:680,l,.08));const f=a&&!document.hidden;if(f!==this.lastThrust&&(this.lastThrust=f,this.thruster?.gain.setTargetAtTime(f?.29:0,l,f?.045:.072)),i===0||!t.length)return;const d=this.heard;d.clear();for(const{kind:p,strength:x}of t)p==="splash"||p==="spray"||d.has(p)||(d.add(p),p==="flyover"?this.flyover(c,this.output,x??1.65):p==="foghorn"?this.foghorn(c,this.output):this.note(c,this.output,fm[p]))}syncMusic(){if(!this.context)return;const t=!document.hidden,e=this.opus?.select(this.cue,t);this.playMusic(t&&!e)}playMusic(t){t===this.playingMusic||!this.music||!this.context||(this.playingMusic=t,this.music.gain.setTargetAtTime(Number(t),this.context.currentTime,.06))}setup(){if(typeof AudioContext>"u")return;const t=new AudioContext,e=t.createGain();if(e.gain.value=0,e.connect(t.destination),typeof Audio<"u"&&(this.tracks.calm.length||this.tracks.game.length)){const p=new Audio,x=t.createGain();x.gain.value=.72,t.createMediaElementSource(p).connect(x).connect(e),this.opus=new um(p,this.tracks)}const n=t.createBiquadFilter();n.type="bandpass",n.Q.value=.83;const i=t.createGain();i.gain.value=0,n.connect(i).connect(e);const r=t.createBufferSource(),o=t.createBuffer(1,t.sampleRate,t.sampleRate),a=o.getChannelData(0);for(let p=0;p<a.length;p++)a[p]=Math.random()*2-1;r.buffer=o,r.loop=!0,r.connect(n);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=540,c.Q.value=.48;const l=t.createGain();l.gain.value=0,r.connect(c).connect(l).connect(e),r.start();const h=t.createGain();h.gain.value=0;const u=t.createGain();u.gain.value=0,u.connect(h),h.connect(e);const f=lm(t),d=t.currentTime+.01;for(const[p,x]of f.entries()){const g=t.createBufferSource();g.buffer=x,g.loop=!0,g.connect(p===0?h:u),g.start(d)}this.battle=u,this.music=h,document.addEventListener("visibilitychange",()=>{this.syncMusic(),document.hidden&&(this.lastThrust=!1,l.gain.setTargetAtTime(0,t.currentTime,.045))}),this.context=t,this.output=e,this.hiss=n,this.hose=i,this.thruster=l}flyover(t,e,n){const i=t.currentTime,r=i+n*.6,o=i+n,a=t.createGain();a.gain.setValueAtTime(.001,i),a.gain.linearRampToValueAtTime(.15,r),a.gain.exponentialRampToValueAtTime(.001,o),a.connect(e);let c=2;for(const l of[104,139]){const h=t.createOscillator();h.type="triangle",h.frequency.setValueAtTime(l,i),h.frequency.linearRampToValueAtTime(l*1.22,r),h.frequency.exponentialRampToValueAtTime(l*.67,o),h.connect(a),h.onended=()=>{h.disconnect(),--c===0&&a.disconnect()},h.start(i),h.stop(o+.02)}}foghorn(t,e){const n=t.currentTime,i=t.createGain();i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.16,n+.16),i.gain.linearRampToValueAtTime(.11,n+.82),i.gain.exponentialRampToValueAtTime(.001,n+1.18),i.connect(e);let r=2;for(const o of[81,122]){const a=t.createOscillator();a.type="triangle",a.frequency.setValueAtTime(o*.96,n),a.frequency.linearRampToValueAtTime(o,n+.2),a.connect(i),a.onended=()=>{a.disconnect(),--r===0&&i.disconnect()},a.start(n),a.stop(n+1.2)}}note(t,e,[n,i,r,o,a]){const c=t.currentTime,l=t.createOscillator();l.type=a,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(i,c+r);const h=t.createGain();h.gain.setValueAtTime(.001,c),h.gain.linearRampToValueAtTime(o,c+.013),h.gain.exponentialRampToValueAtTime(.001,c+r),l.connect(h).connect(e),l.start(c),l.stop(c+r+.02)}}const pm="/assets/calm_plaid_safety_in_solutide-CTCqLQ43.opus",mm="/assets/game_goreshit_tonkatsu-Dn0nu3jY.opus",gm="/assets/game_neko_fuckiretta-qjrLpp_V.opus",xm="/assets/game_sewersvlt_inpeace-BxvX-T5D.opus",Tc=Object.assign({"/music/calm_plaid_safety_in_solutide.opus":pm,"/music/game_goreshit_tonkatsu.opus":mm,"/music/game_neko_fuckiretta.opus":gm,"/music/game_sewersvlt_inpeace.opus":xm}),Zh=Object.keys(Tc).sort(),vm={calm:Zh.filter(s=>s.startsWith("/music/calm_")).map(s=>Tc[s]),game:Zh.filter(s=>s.startsWith("/music/game_")).map(s=>Tc[s])};const zl="180",_m=0,Kh=1,Mm=2,ed=1,ym=2,ti=3,Ti=0,cn=1,en=2,wi=0,Us=1,Jh=2,Qh=3,tu=4,bm=5,Bi=100,Sm=101,wm=102,Em=103,Tm=104,Am=200,Cm=201,Rm=202,Pm=203,Ac=204,Cc=205,Lm=206,Im=207,Dm=208,Um=209,km=210,Nm=211,zm=212,Fm=213,Om=214,Rc=0,Pc=1,Lc=2,zs=3,Ic=4,Dc=5,Uc=6,kc=7,Fl=0,Bm=1,Hm=2,Ei=0,Vm=1,Gm=2,Wm=3,Xm=4,qm=5,Ym=6,$m=7,nd=300,Fs=301,Os=302,Nc=303,zc=304,ua=306,Fc=1e3,Gi=1001,Oc=1002,ln=1003,jm=1004,eo=1005,xn=1006,Ea=1007,Wi=1008,qn=1009,id=1010,sd=1011,Ir=1012,Ol=1013,qi=1014,Gn=1015,Gr=1016,Bl=1017,Hl=1018,Dr=1020,rd=35902,od=35899,ad=1021,cd=1022,In=1023,Ur=1026,kr=1027,Wr=1028,Vl=1029,ld=1030,Gl=1031,Wl=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Bc=35840,Hc=35841,Vc=35842,Gc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37808,$c=37809,jc=37810,Zc=37811,Kc=37812,Jc=37813,Qc=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,cl=36494,ll=36495,hl=36283,ul=36284,fl=36285,dl=36286,Zm=3200,Km=3201,Xl=0,Jm=1,_i="",qe="srgb",Bs="srgb-linear",Qo="linear",me="srgb",ts=7680,eu=519,Qm=512,tg=513,eg=514,hd=515,ng=516,ig=517,sg=518,rg=519,pl=35044,De=35048,nu="300 es",Wn=2e3,ta=2001;class Ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let iu=1234567;const wr=Math.PI/180,Nr=180/Math.PI;function Xn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Kt(s,t,e){return Math.max(t,Math.min(e,s))}function ql(s,t){return(s%t+t)%t}function og(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function ag(s,t,e){return s!==t?(e-s)/(t-s):0}function Er(s,t,e){return(1-e)*s+e*t}function cg(s,t,e,n){return Er(s,t,1-Math.exp(-e*n))}function lg(s,t=1){return t-Math.abs(ql(s,t*2)-t)}function hg(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ug(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function fg(s,t){return s+Math.floor(Math.random()*(t-s+1))}function dg(s,t){return s+Math.random()*(t-s)}function pg(s){return s*(.5-Math.random())}function mg(s){s!==void 0&&(iu=s);let t=iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gg(s){return s*wr}function xg(s){return s*Nr}function vg(s){return(s&s-1)===0&&s!==0}function _g(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Mg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function yg(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function fe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Dn={DEG2RAD:wr,RAD2DEG:Nr,generateUUID:Xn,clamp:Kt,euclideanModulo:ql,mapLinear:og,inverseLerp:ag,lerp:Er,damp:cg,pingpong:lg,smoothstep:hg,smootherstep:ug,randInt:fg,randFloat:dg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:xg,isPowerOfTwo:vg,ceilPowerOfTwo:_g,floorPowerOfTwo:Mg,setQuaternionFromProperEuler:yg,normalize:fe,denormalize:Pn};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==p){let g=1-a;const m=c*f+l*d+h*p+u*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){const E=Math.sqrt(_),T=Math.atan2(E,m*y);g=Math.sin(g*T)/E,a=Math.sin(a*T)/E}const v=a*y;if(c=c*g+f*v,l=l*g+d*v,h=h*g+p*v,u=u*g+x*v,g===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ta=new I,su=new Xs;class Xt{constructor(t,e,n,i,r,o,a,c,l){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],x=i[0],g=i[3],m=i[6],y=i[1],_=i[4],v=i[7],E=i[2],T=i[5],C=i[8];return r[0]=o*x+a*y+c*E,r[3]=o*g+a*_+c*T,r[6]=o*m+a*v+c*C,r[1]=l*x+h*y+u*E,r[4]=l*g+h*_+u*T,r[7]=l*m+h*v+u*C,r[2]=f*x+d*y+p*E,r[5]=f*g+d*_+p*T,r[8]=f*m+d*v+p*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Aa.makeScale(t,e)),this}rotate(t){return this.premultiply(Aa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Aa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Aa=new Xt;function ud(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bg(){const s=ea("canvas");return s.style.display="block",s}const ru={};function zr(s){s in ru||(ru[s]=!0,console.warn(s))}function Sg(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const ou=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wg(){const s={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?Qo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bs]:{primaries:t,whitePoint:n,transfer:Qo,toXYZ:ou,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:me,toXYZ:ou,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),s}const ce=wg();function oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let es;class Eg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=ea("canvas")),es.width=t.width,es.height=t.height;const i=es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(oi(e[n]/255)*255):e[n]=oi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Tg=0;class Yl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ca(i[o].image)):r.push(Ca(i[o]))}else r=Ca(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ca(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Eg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ag=0;const Ra=new I;class $e extends Ws{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,n=Gi,i=Gi,r=xn,o=Wi,a=In,c=qn,l=$e.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Xn(),this.name="",this.source=new Yl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fc:t.x=t.x-Math.floor(t.x);break;case Gi:t.x=t.x<0?0:1;break;case Oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fc:t.y=t.y-Math.floor(t.y);break;case Gi:t.y=t.y<0?0:1;break;case Oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=nd;$e.DEFAULT_ANISOTROPY=1;class Le{constructor(t=0,e=0,n=0,i=1){Le.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(d+1)/2,E=(m+1)/2,T=(h+f)/4,C=(u+x)/4,L=(p+g)/4;return _>v&&_>E?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=T/n,r=C/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=T/i,r=L/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=C/r,i=L/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cg extends Ws{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new $e(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Yl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends Cg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fd extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rg extends $e{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ki{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),io.subVectors(this.max,Qs),ns.subVectors(t.a,Qs),is.subVectors(t.b,Qs),ss.subVectors(t.c,Qs),ci.subVectors(is,ns),li.subVectors(ss,is),Pi.subVectors(ns,ss);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Pi.z,Pi.y,ci.z,0,-ci.x,li.z,0,-li.x,Pi.z,0,-Pi.x,-ci.y,ci.x,0,-li.y,li.x,0,-Pi.y,Pi.x,0];return!Pa(e,ns,is,ss,io)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,ns,is,ss,io))?!1:(so.crossVectors(ci,li),e=[so.x,so.y,so.z],Pa(e,ns,is,ss,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const jn=[new I,new I,new I,new I,new I,new I,new I,new I],En=new I,no=new Ki,ns=new I,is=new I,ss=new I,ci=new I,li=new I,Pi=new I,Qs=new I,io=new I,so=new I,Li=new I;function Pa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Li.fromArray(s,r);const a=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Pg=new Ki,tr=new I,La=new I;class qs{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Pg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);const e=tr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(La)),this.expandByPoint(tr.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Zn=new I,Ia=new I,ro=new I,hi=new I,Da=new I,oo=new I,Ua=new I;class $l{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ia.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(Ia);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ro),a=hi.dot(this.direction),c=-hi.dot(ro),l=hi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ia).addScaledVector(ro,f),d}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),i=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,i,r){Da.subVectors(e,t),oo.subVectors(n,t),Ua.crossVectors(Da,oo);let o=this.direction.dot(Ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);const c=a*this.direction.dot(oo.crossVectors(hi,oo));if(c<0)return null;const l=a*this.direction.dot(Da.cross(hi));if(l<0||c+l>o)return null;const h=-a*hi.dot(Ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,p,x,g){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,x,g)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),o=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){const f=o*c,d=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lg,t,Ig)}lookAt(t,e,n){const i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ui.crossVectors(n,dn),ui.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ui.crossVectors(n,dn)),ui.normalize(),ao.crossVectors(dn,ui),i[0]=ui.x,i[4]=ao.x,i[8]=dn.x,i[1]=ui.y,i[5]=ao.y,i[9]=dn.y,i[2]=ui.z,i[6]=ao.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],_=n[7],v=n[11],E=n[15],T=i[0],C=i[4],L=i[8],S=i[12],b=i[1],P=i[5],k=i[9],O=i[13],q=i[2],B=i[6],Y=i[10],K=i[14],X=i[3],ft=i[7],mt=i[11],yt=i[15];return r[0]=o*T+a*b+c*q+l*X,r[4]=o*C+a*P+c*B+l*ft,r[8]=o*L+a*k+c*Y+l*mt,r[12]=o*S+a*O+c*K+l*yt,r[1]=h*T+u*b+f*q+d*X,r[5]=h*C+u*P+f*B+d*ft,r[9]=h*L+u*k+f*Y+d*mt,r[13]=h*S+u*O+f*K+d*yt,r[2]=p*T+x*b+g*q+m*X,r[6]=p*C+x*P+g*B+m*ft,r[10]=p*L+x*k+g*Y+m*mt,r[14]=p*S+x*O+g*K+m*yt,r[3]=y*T+_*b+v*q+E*X,r[7]=y*C+_*P+v*B+E*ft,r[11]=y*L+_*k+v*Y+E*mt,r[15]=y*S+_*O+v*K+E*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+g*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=u*g*l-x*f*l+x*c*d-a*g*d-u*c*m+a*f*m,_=p*f*l-h*g*l-p*c*d+o*g*d+h*c*m-o*f*m,v=h*x*l-p*u*l+p*a*d-o*x*d-h*a*m+o*u*m,E=p*u*c-h*x*c-p*a*f+o*x*f+h*a*g-o*u*g,T=e*y+n*_+i*v+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=y*C,t[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*m-n*f*m)*C,t[2]=(a*g*r-x*c*r+x*i*l-n*g*l-a*i*m+n*c*m)*C,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*C,t[4]=_*C,t[5]=(h*g*r-p*f*r+p*i*d-e*g*d-h*i*m+e*f*m)*C,t[6]=(p*c*r-o*g*r-p*i*l+e*g*l+o*i*m-e*c*m)*C,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*C,t[8]=v*C,t[9]=(p*u*r-h*x*r-p*n*d+e*x*d+h*n*m-e*u*m)*C,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*m+e*a*m)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*C,t[12]=E*C,t[13]=(h*x*i-p*u*i+p*n*f-e*x*f-h*n*g+e*u*g)*C,t[14]=(p*a*i-o*x*i-p*n*c+e*x*c+o*n*g-e*a*g)*C,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=c*l,_=c*h,v=c*u,E=n.x,T=n.y,C=n.z;return i[0]=(1-(x+m))*E,i[1]=(d+v)*E,i[2]=(p-_)*E,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(f+m))*T,i[6]=(g+y)*T,i[7]=0,i[8]=(p+_)*C,i[9]=(g-y)*C,i[10]=(1-(f+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=rs.set(i[0],i[1],i[2]).length();const o=rs.set(i[4],i[5],i[6]).length(),a=rs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);const l=1/r,h=1/o,u=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Wn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,x;if(c)p=r/(o-r),x=o*r/(o-r);else if(a===Wn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ta)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Wn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,x;if(c)p=1/(o-r),x=o/(o-r);else if(a===Wn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===ta)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const rs=new I,Tn=new xe,Lg=new I(0,0,0),Ig=new I(1,1,1),ui=new I,ao=new I,dn=new I,cu=new xe,lu=new Xs;class Un{constructor(t=0,e=0,n=0,i=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class jl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Dg=0;const hu=new I,os=new Xs,Kn=new xe,co=new I,er=new I,Ug=new I,kg=new Xs,uu=new I(1,0,0),fu=new I(0,1,0),du=new I(0,0,1),pu={type:"added"},Ng={type:"removed"},as={type:"childadded",child:null},ka={type:"childremoved",child:null};class Qt extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const t=new I,e=new Un,n=new Xs,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Xt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(er,co,this.up):Kn.lookAt(co,er,this.up),this.quaternion.setFromRotationMatrix(Kn),i&&(Kn.extractRotation(i.matrixWorld),os.setFromRotationMatrix(Kn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ng),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,Ug),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Qt.DEFAULT_UP=new I(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new I,Jn=new I,Na=new I,Qn=new I,cs=new I,ls=new I,mu=new I,za=new I,Fa=new I,Oa=new I,Ba=new Le,Ha=new Le,Va=new Le;class Sn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){An.subVectors(i,e),Jn.subVectors(n,e),Na.subVectors(t,e);const o=An.dot(An),a=An.dot(Jn),c=An.dot(Na),l=Jn.dot(Jn),h=Jn.dot(Na),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ba.setScalar(0),Ha.setScalar(0),Va.setScalar(0),Ba.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),Va.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ba,r.x),o.addScaledVector(Ha,r.y),o.addScaledVector(Va,r.z),o}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),Jn.subVectors(t,e),An.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),An.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Sn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Sn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Sn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Sn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Sn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;cs.subVectors(i,n),ls.subVectors(r,n),za.subVectors(t,n);const c=cs.dot(za),l=ls.dot(za);if(c<=0&&l<=0)return e.copy(n);Fa.subVectors(t,i);const h=cs.dot(Fa),u=ls.dot(Fa);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(cs,o);Oa.subVectors(t,r);const d=cs.dot(Oa),p=ls.dot(Oa);if(p>=0&&d<=p)return e.copy(r);const x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ls,a);const g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return mu.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(mu,a);const m=1/(g+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector(cs,o).addScaledVector(ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const dd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Ga(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=ql(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ga(o,r,t+1/3),this.g=Ga(o,r,t),this.b=Ga(o,r,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=dd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ce.workingToColorSpace(We.copy(this),t),Math.round(Kt(We.r*255,0,255))*65536+Math.round(Kt(We.g*255,0,255))*256+Math.round(Kt(We.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(We.copy(this),e);const n=We.r,i=We.g,r=We.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=qe){ce.workingToColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(lo);const n=Er(fi.h,lo.h,e),i=Er(fi.s,lo.s,e),r=Er(fi.l,lo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new Ut;Ut.NAMES=dd;let zg=0;class Ai extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Us,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Cc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ac&&(n.blendSrc=this.blendSrc),this.blendDst!==Cc&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ke extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ue=new I,ho=new ht;let Fg=0;class hn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pl&&(t.usage=this.usage),t}}class pd extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class md extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Og=0;const bn=new xe,Wa=new Qt,hs=new I,pn=new Ki,nr=new Ki,Oe=new I;class Re extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ud(t)?md:pd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(pn.min,nr.min),pn.expandByPoint(Oe),Oe.addVectors(pn.max,nr.max),pn.expandByPoint(Oe)):(pn.expandByPoint(nr.min),pn.expandByPoint(nr.max))}pn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(hs.fromBufferAttribute(t,l),Oe.add(hs)),i=Math.max(i,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new I,c[L]=new I;const l=new I,h=new I,u=new I,f=new ht,d=new ht,p=new ht,x=new I,g=new I;function m(L,S,b){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),a[L].add(x),a[S].add(x),a[b].add(x),c[L].add(g),c[S].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,S=y.length;L<S;++L){const b=y[L],P=b.start,k=b.count;for(let O=P,q=P+k;O<q;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const _=new I,v=new I,E=new I,T=new I;function C(L){E.fromBufferAttribute(i,L),T.copy(E);const S=a[L];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(T,S);const P=v.dot(c[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,P)}for(let L=0,S=y.length;L<S;++L){const b=y[L],P=b.start,k=b.count;for(let O=P,q=P+k;O<q;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let m=0;m<h;m++)f[p++]=l[d++]}return new hn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gu=new xe,Ii=new $l,uo=new qs,xu=new I,fo=new I,po=new I,mo=new I,Xa=new I,go=new I,vu=new I,xo=new I;class de extends Qt{constructor(t=new Re,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Xa.fromBufferAttribute(u,t),o?go.addScaledVector(Xa,h):go.addScaledVector(Xa.sub(e),h))}e.add(go)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(uo.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(uo,xu)===null||Ii.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,E=_;v<E;v+=3){const T=a.getX(v),C=a.getX(v+1),L=a.getX(v+2);i=vo(this,m,t,n,l,h,u,T,C,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);i=vo(this,o,t,n,l,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],m=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,E=_;v<E;v+=3){const T=v,C=v+1,L=v+2;i=vo(this,m,t,n,l,h,u,T,C,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){const y=g,_=g+1,v=g+2;i=vo(this,o,t,n,l,h,u,y,_,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Bg(s,t,e,n,i,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Ti,a),c===null)return null;xo.copy(a),xo.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(xo);return l<e.near||l>e.far?null:{distance:l,point:xo.clone(),object:s}}function vo(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,fo),s.getVertexPosition(c,po),s.getVertexPosition(l,mo);const h=Bg(s,t,e,n,fo,po,mo,vu);if(h){const u=new I;Sn.getBarycoord(vu,fo,po,mo,u),i&&(h.uv=Sn.getInterpolatedAttribute(i,a,c,l,u,new ht)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,a,c,l,u,new ht)),o&&(h.normal=Sn.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};Sn.getNormal(fo,po,mo,f.normal),h.face=f,h.barycoord=u}return h}class ai extends Re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function p(x,g,m,y,_,v,E,T,C,L,S){const b=v/C,P=E/L,k=v/2,O=E/2,q=T/2,B=C+1,Y=L+1;let K=0,X=0;const ft=new I;for(let mt=0;mt<Y;mt++){const yt=mt*P-O;for(let Ft=0;Ft<B;Ft++){const Jt=Ft*b-k;ft[x]=Jt*y,ft[g]=yt*_,ft[m]=q,l.push(ft.x,ft.y,ft.z),ft[x]=0,ft[g]=0,ft[m]=T>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(Ft/C),u.push(1-mt/L),K+=1}}for(let mt=0;mt<L;mt++)for(let yt=0;yt<C;yt++){const Ft=f+yt+B*mt,Jt=f+yt+B*(mt+1),se=f+(yt+1)+B*(mt+1),ne=f+(yt+1)+B*mt;c.push(Ft,Jt,ne),c.push(Jt,se,ne),X+=6}a.addGroup(d,X,S),d+=X,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(s){const t={};for(let e=0;e<s.length;e++){const n=Hs(s[e]);for(const i in n)t[i]=n[i]}return t}function Hg(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function gd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Vg={clone:Hs,merge:Ke};var Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class nn extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xd extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new I,_u=new ht,Mu=new ht;class Rn extends xd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,_u,Mu),e.subVectors(Mu,_u)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const us=-90,fs=1;class Xg extends Qt{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Rn(us,fs,t,e);i.layers=this.layers,this.add(i);const r=new Rn(us,fs,t,e);r.layers=this.layers,this.add(r);const o=new Rn(us,fs,t,e);o.layers=this.layers,this.add(o);const a=new Rn(us,fs,t,e);a.layers=this.layers,this.add(a);const c=new Rn(us,fs,t,e);c.layers=this.layers,this.add(c);const l=new Rn(us,fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class vd extends $e{constructor(t=[],e=Fs,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qg extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vd(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ai(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:wi});r.uniforms.tEquirect.value=e;const o=new de(i,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=xn),new Xg(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Ce extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yg={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Zl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new Zl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $g extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pl,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ze=new I;class na{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),i=fe(i,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new na(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _d extends Ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ds;const ir=new I,ps=new I,ms=new I,gs=new ht,sr=new ht,Md=new xe,_o=new I,rr=new I,Mo=new I,yu=new ht,Ya=new ht,bu=new ht;class Zg extends Qt{constructor(t=new _d){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jg(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new na(n,3,0,!1)),ds.setAttribute("uv",new na(n,2,3,!1))}this.geometry=ds,this.material=t,this.center=new ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;yo(_o.set(-.5,-.5,0),ms,o,ps,i,r),yo(rr.set(.5,-.5,0),ms,o,ps,i,r),yo(Mo.set(.5,.5,0),ms,o,ps,i,r),yu.set(0,0),Ya.set(1,0),bu.set(1,1);let a=t.ray.intersectTriangle(_o,rr,Mo,!1,ir);if(a===null&&(yo(rr.set(-.5,.5,0),ms,o,ps,i,r),Ya.set(0,1),a=t.ray.intersectTriangle(_o,Mo,rr,!1,ir),a===null))return;const c=t.ray.origin.distanceTo(ir);c<t.near||c>t.far||e.push({distance:c,point:ir.clone(),uv:Sn.getInterpolation(ir,_o,rr,Mo,yu,Ya,bu,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function yo(s,t,e,n,i,r){gs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(sr.x=r*gs.x-i*gs.y,sr.y=i*gs.x+r*gs.y):sr.copy(gs),s.copy(t),s.x+=sr.x,s.y+=sr.y,s.applyMatrix4(Md)}class Kl extends $e{constructor(t=null,e=1,n=1,i,r,o,a,c,l=ln,h=ln,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $i extends hn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new xe,Su=new xe,bo=[],wu=new Ki,Kg=new xe,or=new de,ar=new qs;class sn extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),wu.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(wu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),ar.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,xs),Su.multiplyMatrices(n,xs),or.matrixWorld=Su,or.raycast(t,bo);for(let o=0,a=bo.length;o<a;o++){const c=bo[o];c.instanceId=r,c.object=this,e.push(c)}bo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kl(new Float32Array(i*this.count),i,this.count,Wr,Gn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $a=new I,Jg=new I,Qg=new Xt;class xi{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=$a.subVectors(n,e).cross(Jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta($a),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Qg.getNormalMatrix(t),i=this.coplanarPoint($a).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new qs,t1=new ht(.5,.5),So=new I;class Jl{constructor(t=new xi,e=new xi,n=new xi,i=new xi,r=new xi,o=new xi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){const i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],_=r[13],v=r[14],E=r[15];if(i[0].setComponents(l-o,d-h,m-p,E-y).normalize(),i[1].setComponents(l+o,d+h,m+p,E+y).normalize(),i[2].setComponents(l+a,d+u,m+x,E+_).normalize(),i[3].setComponents(l-a,d-u,m-x,E-_).normalize(),n)i[4].setComponents(c,f,g,v).normalize(),i[5].setComponents(l-c,d-f,m-g,E-v).normalize();else if(i[4].setComponents(l-c,d-f,m-g,E-v).normalize(),e===Wn)i[5].setComponents(l+c,d+f,m+g,E+v).normalize();else if(e===ta)i[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){Di.center.set(0,0,0);const e=t1.distanceTo(t.center);return Di.radius=.7071067811865476+e,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(So.x=i.normal.x>0?t.max.x:t.min.x,So.y=i.normal.y>0?t.max.y:t.min.y,So.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class yd extends Ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ia=new I,sa=new I,Eu=new xe,cr=new $l,wo=new qs,ja=new I,Tu=new I;class e1 extends Qt{constructor(t=new Re,e=new yd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ia.fromBufferAttribute(e,i-1),sa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ia.distanceTo(sa);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;Eu.copy(i).invert(),cr.copy(t.ray).applyMatrix4(Eu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){const m=h.getX(x),y=h.getX(x+1),_=Eo(this,t,cr,c,m,y,x);_&&e.push(_)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(d),m=Eo(this,t,cr,c,x,g,p-1);m&&e.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=l){const m=Eo(this,t,cr,c,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Eo(this,t,cr,c,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Eo(s,t,e,n,i,r,o){const a=s.geometry.attributes.position;if(ia.fromBufferAttribute(a,i),sa.fromBufferAttribute(a,r),e.distanceSqToSegment(ia,sa,ja,Tu)>n)return;ja.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(ja);if(!(l<t.near||l>t.far))return{distance:l,point:Tu.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Au=new I,Cu=new I;class n1 extends e1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Au.fromBufferAttribute(e,i),Cu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Au.distanceTo(Cu);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fa extends $e{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bd extends $e{constructor(t,e,n=qi,i,r,o,a=ln,c=ln,l,h=Ur,u=1){if(h!==Ur&&h!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Sd extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Fr extends Re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const x=[],g=n/2;let m=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function y(){const v=new I,E=new I;let T=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const S=[],b=L/r,P=b*(e-t)+t;for(let k=0;k<=i;k++){const O=k/i,q=O*c+a,B=Math.sin(q),Y=Math.cos(q);E.x=P*B,E.y=-b*n+g,E.z=P*Y,u.push(E.x,E.y,E.z),v.set(B,C,Y).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-b),S.push(p++)}x.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){const b=x[S][L],P=x[S+1][L],k=x[S+1][L+1],O=x[S][L+1];(t>0||S!==0)&&(h.push(b,P,O),T+=3),(e>0||S!==r-1)&&(h.push(P,k,O),T+=3)}l.addGroup(m,T,0),m+=T}function _(v){const E=p,T=new ht,C=new I;let L=0;const S=v===!0?t:e,b=v===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;const P=p;for(let k=0;k<=i;k++){const q=k/i*c+a,B=Math.cos(q),Y=Math.sin(q);C.x=S*Y,C.y=g*b,C.z=S*B,u.push(C.x,C.y,C.z),f.push(0,b,0),T.x=B*.5+.5,T.y=Y*.5*b+.5,d.push(T.x,T.y),p++}for(let k=0;k<i;k++){const O=E+k,q=P+k;v===!0?h.push(q,q+1,O):h.push(q+1,q,O),L+=3}l.addGroup(m,L,v===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class da extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new I,v=new I,E=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],_),d(e[T+1],v),d(e[T+2],E),c(_,v,E,y)}function c(y,_,v,E){const T=E+1,C=[];for(let L=0;L<=T;L++){C[L]=[];const S=y.clone().lerp(v,L/T),b=_.clone().lerp(v,L/T),P=T-L;for(let k=0;k<=P;k++)k===0&&L===T?C[L][k]=S:C[L][k]=S.clone().lerp(b,k/P)}for(let L=0;L<T;L++)for(let S=0;S<2*(T-L)-1;S++){const b=Math.floor(S/2);S%2===0?(f(C[L][b+1]),f(C[L+1][b]),f(C[L][b])):(f(C[L][b+1]),f(C[L+1][b+1]),f(C[L+1][b]))}}function l(y){const _=new I;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const y=new I;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const v=g(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;o.push(v,1-E)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){const _=o[y+0],v=o[y+2],E=o[y+4],T=Math.max(_,v,E),C=Math.min(_,v,E);T>.9&&C<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){const v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function p(){const y=new I,_=new I,v=new I,E=new I,T=new ht,C=new ht,L=new ht;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),T.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),L.set(o[b+4],o[b+5]),E.copy(y).add(_).add(v).divideScalar(3);const P=g(E);x(T,b+0,y,P),x(C,b+2,_,P),x(L,b+4,v,P)}}function x(y,_,v,E){E<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.vertices,t.indices,t.radius,t.details)}}class Yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ht:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,i=[],r=[],o=[],a=new I,c=new xe;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Kt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Kt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ql extends Yn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class i1 extends Ql{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function th(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const To=new I,Za=new th,Ka=new th,Ja=new th;class s1 extends Yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(To.subVectors(i[0],i[1]).add(i[0]),l=To);const u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(To.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Za.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,x,g),Ka.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,x,g),Ja.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Za.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ka.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ja.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Za.calc(c),Ka.calc(c),Ja.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ru(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function r1(s,t){const e=1-s;return e*e*t}function o1(s,t){return 2*(1-s)*s*t}function a1(s,t){return s*s*t}function Tr(s,t,e,n){return r1(s,t)+o1(s,e)+a1(s,n)}function c1(s,t){const e=1-s;return e*e*e*t}function l1(s,t){const e=1-s;return 3*e*e*s*t}function h1(s,t){return 3*(1-s)*s*s*t}function u1(s,t){return s*s*s*t}function Ar(s,t,e,n,i){return c1(s,t)+l1(s,e)+h1(s,n)+u1(s,i)}class wd extends Yn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,i.x,r.x,o.x,a.x),Ar(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class f1 extends Yn{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(t,i.x,r.x,o.x,a.x),Ar(t,i.y,r.y,o.y,a.y),Ar(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ed extends Yn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class d1 extends Yn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Td extends Yn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,i.x,r.x,o.x),Tr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class p1 extends Yn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Tr(t,i.x,r.x,o.x),Tr(t,i.y,r.y,o.y),Tr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ad extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ru(a,c.x,l.x,h.x,u.x),Ru(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var ml=Object.freeze({__proto__:null,ArcCurve:i1,CatmullRomCurve3:s1,CubicBezierCurve:wd,CubicBezierCurve3:f1,EllipseCurve:Ql,LineCurve:Ed,LineCurve3:d1,QuadraticBezierCurve:Td,QuadraticBezierCurve3:p1,SplineCurve:Ad});class m1 extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ml[i.type]().fromJSON(i))}return this}}class Pu extends m1{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ed(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Td(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new wd(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ad(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new Ql(t,e,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Cd extends Pu{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Pu().fromJSON(i))}return this}}function g1(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Rd(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=y1(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],p=s[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Or(r,o,e,a,c,l,0),o}function Rd(s,t,e,n,i){let r;if(i===I1(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Lu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Lu(o/n|0,s[o],s[o+1],r);return r&&Vs(r,r.next)&&(Hr(r),r=r.next),r}function ji(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Vs(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Or(s,t,e,n,i,r,o){if(!s)return;!o&&r&&T1(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?v1(s,n,i,r):x1(s)){t.push(c.i,s.i,l.i),Hr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=_1(ji(s),t),Or(s,t,e,n,i,r,2)):o===2&&M1(s,t,e,n,i,r):Or(ji(s),t,e,n,i,r,1);break}}}function x1(s){const t=s.prev,e=s,n=s.next;if(Ae(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Mr(i,a,r,c,o,l,p.x,p.y)&&Ae(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function v1(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Ae(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),m=gl(d,p,t,e,n),y=gl(x,g,t,e,n);let _=s.prevZ,v=s.nextZ;for(;_&&_.z>=m&&v&&v.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Mr(a,h,c,u,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Mr(a,h,c,u,l,f,v.x,v.y)&&Ae(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==i&&_!==o&&Mr(a,h,c,u,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&Mr(a,h,c,u,l,f,v.x,v.y)&&Ae(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function _1(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Vs(n,i)&&Ld(n,e,e.next,i)&&Br(n,i)&&Br(i,n)&&(t.push(n.i,e.i,i.i),Hr(e),Hr(e.next),e=s=i),e=e.next}while(e!==s);return ji(e)}function M1(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&R1(o,a)){let c=Id(o,a);o=ji(o,o.next),c=ji(c,c.next),Or(o,t,e,n,i,r,0),Or(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function y1(s,t,e,n){const i=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Rd(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(C1(l))}i.sort(b1);for(let r=0;r<i.length;r++)e=S1(i[r],e);return e}function b1(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function S1(s,t){const e=w1(s,t);if(!e)return t;const n=Id(e,s);return ji(n,n.next),ji(e,e.next)}function w1(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,o;if(Vs(s,e))return e;do{if(Vs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Pd(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Br(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&E1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function E1(s,t){return Ae(s.prev,s,t.prev)<0&&Ae(t.next,s,s.next)<0}function T1(s,t,e,n){let i=s;do i.z===0&&(i.z=gl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,A1(i)}function A1(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function gl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function C1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Pd(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Mr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Pd(s,t,e,n,i,r,o,a)}function R1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!P1(s,t)&&(Br(s,t)&&Br(t,s)&&L1(s,t)&&(Ae(s.prev,s,t.prev)||Ae(s,t.prev,t))||Vs(s,t)&&Ae(s.prev,s,s.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Vs(s,t){return s.x===t.x&&s.y===t.y}function Ld(s,t,e,n){const i=Co(Ae(s,t,e)),r=Co(Ae(s,t,n)),o=Co(Ae(e,n,s)),a=Co(Ae(e,n,t));return!!(i!==r&&o!==a||i===0&&Ao(s,e,t)||r===0&&Ao(s,n,t)||o===0&&Ao(e,s,n)||a===0&&Ao(e,t,n))}function Ao(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Co(s){return s>0?1:s<0?-1:0}function P1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ld(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Br(s,t){return Ae(s.prev,s,s.next)<0?Ae(s,t,s.next)>=0&&Ae(s,s.prev,t)>=0:Ae(s,t,s.prev)<0||Ae(s,s.next,t)<0}function L1(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Id(s,t){const e=xl(s.i,s.x,s.y),n=xl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lu(s,t,e,n){const i=xl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function xl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class D1{static triangulate(t,e,n=2){return g1(t,e,n)}}class As{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return As.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Iu(t),Du(n,t);let o=t.length;e.forEach(Iu);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Du(n,e[c]);const a=D1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Iu(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Du(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class eh extends Re{constructor(t=new Cd([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ee(i,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:U1;let _,v=!1,E,T,C,L;m&&(_=m.getSpacedPoints(h),v=!0,f=!1,E=m.computeFrenetFrames(h,!1),T=new I,C=new I,L=new I),f||(g=0,d=0,p=0,x=0);const S=a.extractPoints(l);let b=S.shape;const P=S.holes;if(!As.isClockWise(b)){b=b.reverse();for(let et=0,J=P.length;et<J;et++){const Z=P[et];As.isClockWise(Z)&&(P[et]=Z.reverse())}}function O(et){const Z=10000000000000001e-36;let j=et[0];for(let ut=1;ut<=et.length;ut++){const it=ut%et.length,U=et[it],at=U.x-j.x,St=U.y-j.y,A=at*at+St*St,M=Math.max(Math.abs(U.x),Math.abs(U.y),Math.abs(j.x),Math.abs(j.y)),F=Z*M*M;if(A<=F){et.splice(it,1),ut--;continue}j=U}}O(b),P.forEach(O);const q=P.length,B=b;for(let et=0;et<q;et++){const J=P[et];b=b.concat(J)}function Y(et,J,Z){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(J,Z)}const K=b.length;function X(et,J,Z){let j,ut,it;const U=et.x-J.x,at=et.y-J.y,St=Z.x-et.x,A=Z.y-et.y,M=U*U+at*at,F=U*A-at*St;if(Math.abs(F)>Number.EPSILON){const W=Math.sqrt(M),nt=Math.sqrt(St*St+A*A),G=J.x-at/W,Mt=J.y+U/W,st=Z.x-A/nt,At=Z.y+St/nt,Et=((st-G)*A-(At-Mt)*St)/(U*A-at*St);j=G+U*Et-et.x,ut=Mt+at*Et-et.y;const rt=j*j+ut*ut;if(rt<=2)return new ht(j,ut);it=Math.sqrt(rt/2)}else{let W=!1;U>Number.EPSILON?St>Number.EPSILON&&(W=!0):U<-Number.EPSILON?St<-Number.EPSILON&&(W=!0):Math.sign(at)===Math.sign(A)&&(W=!0),W?(j=-at,ut=U,it=Math.sqrt(M)):(j=U,ut=at,it=Math.sqrt(M/2))}return new ht(j/it,ut/it)}const ft=[];for(let et=0,J=B.length,Z=J-1,j=et+1;et<J;et++,Z++,j++)Z===J&&(Z=0),j===J&&(j=0),ft[et]=X(B[et],B[Z],B[j]);const mt=[];let yt,Ft=ft.concat();for(let et=0,J=q;et<J;et++){const Z=P[et];yt=[];for(let j=0,ut=Z.length,it=ut-1,U=j+1;j<ut;j++,it++,U++)it===ut&&(it=0),U===ut&&(U=0),yt[j]=X(Z[j],Z[it],Z[U]);mt.push(yt),Ft=Ft.concat(yt)}let Jt;if(g===0)Jt=As.triangulateShape(B,P);else{const et=[],J=[];for(let Z=0;Z<g;Z++){const j=Z/g,ut=d*Math.cos(j*Math.PI/2),it=p*Math.sin(j*Math.PI/2)+x;for(let U=0,at=B.length;U<at;U++){const St=Y(B[U],ft[U],it);Pt(St.x,St.y,-ut),j===0&&et.push(St)}for(let U=0,at=q;U<at;U++){const St=P[U];yt=mt[U];const A=[];for(let M=0,F=St.length;M<F;M++){const W=Y(St[M],yt[M],it);Pt(W.x,W.y,-ut),j===0&&A.push(W)}j===0&&J.push(A)}}Jt=As.triangulateShape(et,J)}const se=Jt.length,ne=p+x;for(let et=0;et<K;et++){const J=f?Y(b[et],Ft[et],ne):b[et];v?(C.copy(E.normals[0]).multiplyScalar(J.x),T.copy(E.binormals[0]).multiplyScalar(J.y),L.copy(_[0]).add(C).add(T),Pt(L.x,L.y,L.z)):Pt(J.x,J.y,0)}for(let et=1;et<=h;et++)for(let J=0;J<K;J++){const Z=f?Y(b[J],Ft[J],ne):b[J];v?(C.copy(E.normals[et]).multiplyScalar(Z.x),T.copy(E.binormals[et]).multiplyScalar(Z.y),L.copy(_[et]).add(C).add(T),Pt(L.x,L.y,L.z)):Pt(Z.x,Z.y,u/h*et)}for(let et=g-1;et>=0;et--){const J=et/g,Z=d*Math.cos(J*Math.PI/2),j=p*Math.sin(J*Math.PI/2)+x;for(let ut=0,it=B.length;ut<it;ut++){const U=Y(B[ut],ft[ut],j);Pt(U.x,U.y,u+Z)}for(let ut=0,it=P.length;ut<it;ut++){const U=P[ut];yt=mt[ut];for(let at=0,St=U.length;at<St;at++){const A=Y(U[at],yt[at],j);v?Pt(A.x,A.y+_[h-1].y,_[h-1].x+Z):Pt(A.x,A.y,u+Z)}}}$(),Q();function $(){const et=i.length/3;if(f){let J=0,Z=K*J;for(let j=0;j<se;j++){const ut=Jt[j];wt(ut[2]+Z,ut[1]+Z,ut[0]+Z)}J=h+g*2,Z=K*J;for(let j=0;j<se;j++){const ut=Jt[j];wt(ut[0]+Z,ut[1]+Z,ut[2]+Z)}}else{for(let J=0;J<se;J++){const Z=Jt[J];wt(Z[2],Z[1],Z[0])}for(let J=0;J<se;J++){const Z=Jt[J];wt(Z[0]+K*h,Z[1]+K*h,Z[2]+K*h)}}n.addGroup(et,i.length/3-et,0)}function Q(){const et=i.length/3;let J=0;_t(B,J),J+=B.length;for(let Z=0,j=P.length;Z<j;Z++){const ut=P[Z];_t(ut,J),J+=ut.length}n.addGroup(et,i.length/3-et,1)}function _t(et,J){let Z=et.length;for(;--Z>=0;){const j=Z;let ut=Z-1;ut<0&&(ut=et.length-1);for(let it=0,U=h+g*2;it<U;it++){const at=K*it,St=K*(it+1),A=J+j+at,M=J+ut+at,F=J+ut+St,W=J+j+St;Zt(A,M,F,W)}}}function Pt(et,J,Z){c.push(et),c.push(J),c.push(Z)}function wt(et,J,Z){ue(et),ue(J),ue(Z);const j=i.length/3,ut=y.generateTopUV(n,i,j-3,j-2,j-1);R(ut[0]),R(ut[1]),R(ut[2])}function Zt(et,J,Z,j){ue(et),ue(J),ue(j),ue(J),ue(Z),ue(j);const ut=i.length/3,it=y.generateSideWallUV(n,i,ut-6,ut-3,ut-2,ut-1);R(it[0]),R(it[1]),R(it[3]),R(it[1]),R(it[2]),R(it[3])}function ue(et){i.push(c[et*3+0]),i.push(c[et*3+1]),i.push(c[et*3+2])}function R(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return k1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ml[i.type]().fromJSON(i)),new eh(n,t.options)}}const U1={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ht(r,o),new ht(a,c),new ht(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ht(o,1-c),new ht(l,1-u),new ht(f,1-p),new ht(x,1-m)]:[new ht(a,1-c),new ht(h,1-u),new ht(d,1-p),new ht(g,1-m)]}};function k1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Vr extends da{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vr(t.radius,t.detail)}}class Xr extends da{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xr(t.radius,t.detail)}}class _n extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const y=m*f-o;for(let _=0;_<l;_++){const v=_*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const _=y+l*m,v=y+l*(m+1),E=y+1+l*(m+1),T=y+1+l*m;d.push(_,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.widthSegments,t.heightSegments)}}class pa extends Re{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],h=[];let u=t;const f=(e-t)/i,d=new I,p=new ht;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const m=r+g/n*o;d.x=u*Math.cos(m),d.y=u*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=f}for(let x=0;x<i;x++){const g=x*(n+1);for(let m=0;m<n;m++){const y=m+g,_=y,v=y+n+1,E=y+n+2,T=y+1;a.push(_,v,T),a.push(v,E,T)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Zi extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new I,f=new I,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const y=[],_=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){const T=E/e;u.x=-t*Math.cos(i+T*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+T*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+v,1-_),y.push(l++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const _=h[m][y+1],v=h[m][y],E=h[m+1][y],T=h[m+1][y+1];(m!==0||o>0)&&d.push(_,v,T),(m!==n-1||c<Math.PI)&&d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $o extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gs extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xl,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class N1 extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class z1 extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Dd extends Qt{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class F1 extends Dd{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qa=new xe,Uu=new I,ku=new I;class O1{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jl,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ku),e.updateMatrixWorld(),Qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nh extends xd{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class B1 extends O1{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nu extends Dd{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new B1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ud extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class H1 extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const zu=new xe;class V1{constructor(t,e,n=0,i=1/0){this.ray=new $l(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(t,e=!0,n=[]){return vl(t,this,n,e),n.sort(Fu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)vl(t[i],this,n,e);return n.sort(Fu),n}}function Fu(s,t){return s.distance-t.distance}function vl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)vl(r[o],t,e,!0)}}function Ou(s,t,e,n){const i=G1(n);switch(e){case ad:return s*t;case Wr:return s*t/i.components*i.byteLength;case Vl:return s*t/i.components*i.byteLength;case ld:return s*t*2/i.components*i.byteLength;case Gl:return s*t*2/i.components*i.byteLength;case cd:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case Wl:return s*t*4/i.components*i.byteLength;case Wo:case Xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hc:case Gc:return Math.max(s,16)*Math.max(t,8)/4;case Bc:case Vc:return Math.max(s,8)*Math.max(t,8)/2;case Wc:case Xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case jc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case al:case cl:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fl:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function G1(s){switch(s){case qn:case id:return{byteLength:1,components:1};case Ir:case sd:case Gr:return{byteLength:2,components:1};case Bl:case Hl:return{byteLength:2,components:4};case qi:case Ol:case Gn:return{byteLength:4,components:1};case rd:case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);function kd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function W1(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var X1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q1=`#ifdef USE_ALPHAHASH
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
#endif`,Y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K1=`#ifdef USE_AOMAP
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
#endif`,J1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q1=`#ifdef USE_BATCHING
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
#endif`,tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ex=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sx=`#ifdef USE_IRIDESCENCE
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
#endif`,rx=`#ifdef USE_BUMPMAP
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
#endif`,ox=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ux=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,px=`#define PI 3.141592653589793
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
} // validated`,mx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gx=`vec3 transformedNormal = objectNormal;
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
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_x=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",bx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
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
}`,Dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nx=`uniform bool receiveShadow;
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
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vx=`PhysicalMaterial material;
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
#endif`,Gx=`struct PhysicalMaterial {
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
}`,Wx=`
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tv=`#if defined( USE_POINTS_UV )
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
#endif`,ev=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`#ifdef USE_MORPHTARGETS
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
#endif`,av=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dv=`#ifdef USE_NORMALMAP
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
#endif`,pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rv=`float getShadowMask() {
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
}`,Pv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fv=`#ifdef USE_TRANSMISSION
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
#endif`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xv=`uniform sampler2D t2D;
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zv=`#include <common>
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
}`,Kv=`#if DEPTH_PACKING == 3200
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
}`,Jv=`#define DISTANCE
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
}`,Qv=`#define DISTANCE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`uniform float scale;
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
}`,i_=`uniform vec3 diffuse;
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
}`,s_=`#include <common>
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
}`,r_=`uniform vec3 diffuse;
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
}`,o_=`#define LAMBERT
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
}`,a_=`#define LAMBERT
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
}`,c_=`#define MATCAP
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
}`,l_=`#define MATCAP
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
}`,h_=`#define NORMAL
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
}`,u_=`#define NORMAL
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
}`,f_=`#define PHONG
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
}`,d_=`#define PHONG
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
}`,p_=`#define STANDARD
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
}`,m_=`#define STANDARD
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
}`,g_=`#define TOON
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
}`,x_=`#define TOON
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
}`,v_=`uniform float size;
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
}`,__=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,y_=`uniform vec3 color;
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
}`,b_=`uniform float rotation;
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
}`,S_=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:X1,alphahash_pars_fragment:q1,alphamap_fragment:Y1,alphamap_pars_fragment:$1,alphatest_fragment:j1,alphatest_pars_fragment:Z1,aomap_fragment:K1,aomap_pars_fragment:J1,batching_pars_vertex:Q1,batching_vertex:tx,begin_vertex:ex,beginnormal_vertex:nx,bsdfs:ix,iridescence_fragment:sx,bumpmap_pars_fragment:rx,clipping_planes_fragment:ox,clipping_planes_pars_fragment:ax,clipping_planes_pars_vertex:cx,clipping_planes_vertex:lx,color_fragment:hx,color_pars_fragment:ux,color_pars_vertex:fx,color_vertex:dx,common:px,cube_uv_reflection_fragment:mx,defaultnormal_vertex:gx,displacementmap_pars_vertex:xx,displacementmap_vertex:vx,emissivemap_fragment:_x,emissivemap_pars_fragment:Mx,colorspace_fragment:yx,colorspace_pars_fragment:bx,envmap_fragment:Sx,envmap_common_pars_fragment:wx,envmap_pars_fragment:Ex,envmap_pars_vertex:Tx,envmap_physical_pars_fragment:zx,envmap_vertex:Ax,fog_vertex:Cx,fog_pars_vertex:Rx,fog_fragment:Px,fog_pars_fragment:Lx,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Dx,lights_lambert_fragment:Ux,lights_lambert_pars_fragment:kx,lights_pars_begin:Nx,lights_toon_fragment:Fx,lights_toon_pars_fragment:Ox,lights_phong_fragment:Bx,lights_phong_pars_fragment:Hx,lights_physical_fragment:Vx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Wx,lights_fragment_maps:Xx,lights_fragment_end:qx,logdepthbuf_fragment:Yx,logdepthbuf_pars_fragment:$x,logdepthbuf_pars_vertex:jx,logdepthbuf_vertex:Zx,map_fragment:Kx,map_pars_fragment:Jx,map_particle_fragment:Qx,map_particle_pars_fragment:tv,metalnessmap_fragment:ev,metalnessmap_pars_fragment:nv,morphinstance_vertex:iv,morphcolor_vertex:sv,morphnormal_vertex:rv,morphtarget_pars_vertex:ov,morphtarget_vertex:av,normal_fragment_begin:cv,normal_fragment_maps:lv,normal_pars_fragment:hv,normal_pars_vertex:uv,normal_vertex:fv,normalmap_pars_fragment:dv,clearcoat_normal_fragment_begin:pv,clearcoat_normal_fragment_maps:mv,clearcoat_pars_fragment:gv,iridescence_pars_fragment:xv,opaque_fragment:vv,packing:_v,premultiplied_alpha_fragment:Mv,project_vertex:yv,dithering_fragment:bv,dithering_pars_fragment:Sv,roughnessmap_fragment:wv,roughnessmap_pars_fragment:Ev,shadowmap_pars_fragment:Tv,shadowmap_pars_vertex:Av,shadowmap_vertex:Cv,shadowmask_pars_fragment:Rv,skinbase_vertex:Pv,skinning_pars_vertex:Lv,skinning_vertex:Iv,skinnormal_vertex:Dv,specularmap_fragment:Uv,specularmap_pars_fragment:kv,tonemapping_fragment:Nv,tonemapping_pars_fragment:zv,transmission_fragment:Fv,transmission_pars_fragment:Ov,uv_pars_fragment:Bv,uv_pars_vertex:Hv,uv_vertex:Vv,worldpos_vertex:Gv,background_vert:Wv,background_frag:Xv,backgroundCube_vert:qv,backgroundCube_frag:Yv,cube_vert:$v,cube_frag:jv,depth_vert:Zv,depth_frag:Kv,distanceRGBA_vert:Jv,distanceRGBA_frag:Qv,equirect_vert:t_,equirect_frag:e_,linedashed_vert:n_,linedashed_frag:i_,meshbasic_vert:s_,meshbasic_frag:r_,meshlambert_vert:o_,meshlambert_frag:a_,meshmatcap_vert:c_,meshmatcap_frag:l_,meshnormal_vert:h_,meshnormal_frag:u_,meshphong_vert:f_,meshphong_frag:d_,meshphysical_vert:p_,meshphysical_frag:m_,meshtoon_vert:g_,meshtoon_frag:x_,points_vert:v_,points_frag:__,shadow_vert:M_,shadow_frag:y_,sprite_vert:b_,sprite_frag:S_},pt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Bn={basic:{uniforms:Ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ke([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ke([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ke([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ke([pt.points,pt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ke([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ke([pt.common,pt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ke([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ke([pt.sprite,pt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ke([pt.common,pt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ke([pt.lights,pt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Bn.physical={uniforms:Ke([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Ro={r:0,b:0,g:0},Ui=new Un,w_=new xe;function E_(s,t,e,n,i,r,o){const a=new Ut(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1;const E=p(_);E===null?m(a,c):E&&E.isColor&&(m(E,1),v=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,v){const E=p(v);E&&(E.isCubeTexture||E.mapping===ua)?(h===void 0&&(h=new de(new ai(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Hs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ui.copy(v.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(w_.makeRotationFromEuler(Ui)),h.material.toneMapped=ce.getTransfer(E.colorSpace)!==me,(u!==E||f!==E.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new de(new _n(2,2),new nn({name:"BackgroundMaterial",uniforms:Hs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ce.getTransfer(E.colorSpace)!==me,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(Ro,gd(s)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(a,c)},render:x,addToRenderList:g,dispose:y}}function T_(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(b,P,k,O,q){let B=!1;const Y=u(O,k,P);r!==Y&&(r=Y,l(r.object)),B=d(b,O,k,q),B&&p(b,O,k,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(b,P,k,O),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,P,k){const O=k.wireframe===!0;let q=n[b.id];q===void 0&&(q={},n[b.id]=q);let B=q[P.id];B===void 0&&(B={},q[P.id]=B);let Y=B[O];return Y===void 0&&(Y=f(c()),B[O]=Y),Y}function f(b){const P=[],k=[],O=[];for(let q=0;q<e;q++)P[q]=0,k[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,P,k,O){const q=r.attributes,B=P.attributes;let Y=0;const K=k.getAttributes();for(const X in K)if(K[X].location>=0){const mt=q[X];let yt=B[X];if(yt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),mt===void 0||mt.attribute!==yt||yt&&mt.data!==yt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==O}function p(b,P,k,O){const q={},B=P.attributes;let Y=0;const K=k.getAttributes();for(const X in K)if(K[X].location>=0){let mt=B[X];mt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor));const yt={};yt.attribute=mt,mt&&mt.data&&(yt.data=mt.data),q[X]=yt,Y++}r.attributes=q,r.attributesNum=Y,r.index=O}function x(){const b=r.newAttributes;for(let P=0,k=b.length;P<k;P++)b[P]=0}function g(b){m(b,0)}function m(b,P){const k=r.newAttributes,O=r.enabledAttributes,q=r.attributeDivisors;k[b]=1,O[b]===0&&(s.enableVertexAttribArray(b),O[b]=1),q[b]!==P&&(s.vertexAttribDivisor(b,P),q[b]=P)}function y(){const b=r.newAttributes,P=r.enabledAttributes;for(let k=0,O=P.length;k<O;k++)P[k]!==b[k]&&(s.disableVertexAttribArray(k),P[k]=0)}function _(b,P,k,O,q,B,Y){Y===!0?s.vertexAttribIPointer(b,P,k,q,B):s.vertexAttribPointer(b,P,k,O,q,B)}function v(b,P,k,O){x();const q=O.attributes,B=k.getAttributes(),Y=P.defaultAttributeValues;for(const K in B){const X=B[K];if(X.location>=0){let ft=q[K];if(ft===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ft!==void 0){const mt=ft.normalized,yt=ft.itemSize,Ft=t.get(ft);if(Ft===void 0)continue;const Jt=Ft.buffer,se=Ft.type,ne=Ft.bytesPerElement,$=se===s.INT||se===s.UNSIGNED_INT||ft.gpuType===Ol;if(ft.isInterleavedBufferAttribute){const Q=ft.data,_t=Q.stride,Pt=ft.offset;if(Q.isInstancedInterleavedBuffer){for(let wt=0;wt<X.locationSize;wt++)m(X.location+wt,Q.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let wt=0;wt<X.locationSize;wt++)g(X.location+wt);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let wt=0;wt<X.locationSize;wt++)_(X.location+wt,yt/X.locationSize,se,mt,_t*ne,(Pt+yt/X.locationSize*wt)*ne,$)}else{if(ft.isInstancedBufferAttribute){for(let Q=0;Q<X.locationSize;Q++)m(X.location+Q,ft.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Q=0;Q<X.locationSize;Q++)g(X.location+Q);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let Q=0;Q<X.locationSize;Q++)_(X.location+Q,yt/X.locationSize,se,mt,yt*ne,yt/X.locationSize*Q*ne,$)}}else if(Y!==void 0){const mt=Y[K];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(X.location,mt);break;case 3:s.vertexAttrib3fv(X.location,mt);break;case 4:s.vertexAttrib4fv(X.location,mt);break;default:s.vertexAttrib1fv(X.location,mt)}}}}y()}function E(){L();for(const b in n){const P=n[b];for(const k in P){const O=P[k];for(const q in O)h(O[q].object),delete O[q];delete P[k]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const k in P){const O=P[k];for(const q in O)h(O[q].object),delete O[q];delete P[k]}delete n[b.id]}function C(b){for(const P in n){const k=n[P];if(k[b.id]===void 0)continue;const O=k[b.id];for(const q in O)h(O[q].object),delete O[q];delete k[b.id]}}function L(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function A_(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function C_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==In&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Gr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==qn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Gn&&!L)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function R_(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new xi,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):l();else{const y=r?0:n,_=y*4;let v=m.clippingState||null;c.value=v,v=h(p,f,_,d);for(let E=0;E!==_;++E)v[E]=e[E];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,p!==!0||g===null){const m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function P_(s){let t=new WeakMap;function e(o,a){return a===Nc?o.mapping=Fs:a===zc&&(o.mapping=Os),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Nc||a===zc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new qg(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Cs=4,Bu=[.125,.215,.35,.446,.526,.582],Hi=20,tc=new nh,Hu=new Ut;let ec=null,nc=0,ic=0,sc=!1;const Fi=(1+Math.sqrt(5))/2,vs=1/Fi,Vu=[new I(-Fi,vs,0),new I(Fi,vs,0),new I(-vs,0,Fi),new I(vs,0,Fi),new I(0,Fi,-vs),new I(0,Fi,vs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],L_=new I;class Gu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:o=256,position:a=L_}=r;ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,nc,ic),this._renderer.xr.enabled=sc,t.scissorTest=!1,Po(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Gr,format:In,colorSpace:Bs,depthBuffer:!1},i=Wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I_(r)),this._blurMaterial=D_(r,t,e)}return i}_compileMaterial(t){const e=new de(this._lodPlanes[0],t);this._renderer.compile(e,tc)}_sceneToCubeUV(t,e,n,i,r){const c=new Rn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Hu),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new ke({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new de(new ai,x);let m=!1;const y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(Hu),m=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const E=this._cubeSize;Po(i,v*E,_>2?E:0,E,E),u.setRenderTarget(i),m&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Fs||t.mapping===Os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xu());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Po(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,tc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vu[(i-r-1)%Vu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new de(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hi-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Hi;g>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);const m=[];let y=0;for(let C=0;C<Hi;++C){const L=C/x,S=Math.exp(-L*L/2);m.push(S),C===0?y+=S:C<g&&(y+=2*S)}for(let C=0;C<m.length;C++)m[C]=m[C]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;const v=this._sizeLods[i],E=3*v*(i>_-Cs?i-_+Cs:0),T=4*(this._cubeSize-v);Po(e,E,T,3*v,2*v),c.setRenderTarget(e),c.render(u,tc)}}function I_(s){const t=[],e=[],n=[];let i=s;const r=s-Cs+1+Bu.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Cs?c=Bu[o-s+Cs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*d),_=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let T=0;T<d;T++){const C=T%3*2/3-1,L=T>2?0:-1,S=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];y.set(S,x*p*T),_.set(f,g*p*T);const b=[T,T,T,T,T,T];v.set(b,m*p*T)}const E=new Re;E.setAttribute("position",new hn(y,x)),E.setAttribute("uv",new hn(_,g)),E.setAttribute("faceIndex",new hn(v,m)),t.push(E),i>Cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wu(s,t,e){const n=new Yi(s,t,e);return n.texture.mapping=ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Po(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function D_(s,t,e){const n=new Float32Array(Hi),i=new I(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ih(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Xu(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function qu(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function ih(){return`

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
	`}function U_(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Nc||c===zc,h=c===Fs||c===Os;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Gu(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Gu(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function k_(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function N_(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,p=u.attributes.position;let x=0;if(d!==null){const y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){const E=y[_+0],T=y[_+1],C=y[_+2];f.push(E,T,T,C,C,E)}}else if(p!==void 0){const y=p.array;x=p.version;for(let _=0,v=y.length/3-1;_<v;_+=3){const E=_+0,T=_+1,C=_+2;f.push(E,T,T,C,C,E)}}else return;const g=new(ud(f)?md:pd)(f,1);g.version=x;const m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function z_(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function u(f,d,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*x[y];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F_(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function O_(s,t,e){const n=new WeakMap,i=new Le;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let b=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var d=b;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let E=a.attributes.position.count*v,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const C=new Float32Array(E*T*4*u),L=new fd(C,E,T,u);L.type=Gn,L.needsUpdate=!0;const S=v*4;for(let P=0;P<u;P++){const k=m[P],O=y[P],q=_[P],B=E*T*4*P;for(let Y=0;Y<k.count;Y++){const K=Y*S;p===!0&&(i.fromBufferAttribute(k,Y),C[B+K+0]=i.x,C[B+K+1]=i.y,C[B+K+2]=i.z,C[B+K+3]=0),x===!0&&(i.fromBufferAttribute(O,Y),C[B+K+4]=i.x,C[B+K+5]=i.y,C[B+K+6]=i.z,C[B+K+7]=0),g===!0&&(i.fromBufferAttribute(q,Y),C[B+K+8]=i.x,C[B+K+9]=i.y,C[B+K+10]=i.z,C[B+K+11]=q.itemSize===4?i.w:1)}}f={count:u,texture:L,size:new ht(E,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];const x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",x),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function B_(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Nd=new $e,Yu=new bd(1,1),zd=new fd,Fd=new Rg,Od=new vd,$u=[],ju=[],Zu=new Float32Array(16),Ku=new Float32Array(9),Ju=new Float32Array(4);function Ys(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=$u[i];if(r===void 0&&(r=new Float32Array(i),$u[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ma(s,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function H_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function V_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function G_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function W_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function X_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(ze(e,n))return;Ju.set(n),s.uniformMatrix2fv(this.addr,!1,Ju),Fe(e,n)}}function q_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(ze(e,n))return;Ku.set(n),s.uniformMatrix3fv(this.addr,!1,Ku),Fe(e,n)}}function Y_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(ze(e,n))return;Zu.set(n),s.uniformMatrix4fv(this.addr,!1,Zu),Fe(e,n)}}function $_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function j_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function Z_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function K_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function J_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Q_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function tM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function eM(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function nM(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Yu.compareFunction=hd,r=Yu):r=Nd,e.setTexture2D(t||r,i)}function iM(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Fd,i)}function sM(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Od,i)}function rM(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||zd,i)}function oM(s){switch(s){case 5126:return H_;case 35664:return V_;case 35665:return G_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return $_;case 35667:case 35671:return j_;case 35668:case 35672:return Z_;case 35669:case 35673:return K_;case 5125:return J_;case 36294:return Q_;case 36295:return tM;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}function aM(s,t){s.uniform1fv(this.addr,t)}function cM(s,t){const e=Ys(t,this.size,2);s.uniform2fv(this.addr,e)}function lM(s,t){const e=Ys(t,this.size,3);s.uniform3fv(this.addr,e)}function hM(s,t){const e=Ys(t,this.size,4);s.uniform4fv(this.addr,e)}function uM(s,t){const e=Ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fM(s,t){const e=Ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function dM(s,t){const e=Ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function pM(s,t){s.uniform1iv(this.addr,t)}function mM(s,t){s.uniform2iv(this.addr,t)}function gM(s,t){s.uniform3iv(this.addr,t)}function xM(s,t){s.uniform4iv(this.addr,t)}function vM(s,t){s.uniform1uiv(this.addr,t)}function _M(s,t){s.uniform2uiv(this.addr,t)}function MM(s,t){s.uniform3uiv(this.addr,t)}function yM(s,t){s.uniform4uiv(this.addr,t)}function bM(s,t,e){const n=this.cache,i=t.length,r=ma(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Nd,r[o])}function SM(s,t,e){const n=this.cache,i=t.length,r=ma(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Fd,r[o])}function wM(s,t,e){const n=this.cache,i=t.length,r=ma(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Od,r[o])}function EM(s,t,e){const n=this.cache,i=t.length,r=ma(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||zd,r[o])}function TM(s){switch(s){case 5126:return aM;case 35664:return cM;case 35665:return lM;case 35666:return hM;case 35674:return uM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return vM;case 36294:return _M;case 36295:return MM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return EM}}class AM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=oM(e.type)}}class CM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=TM(e.type)}}class RM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const rc=/(\w+)(\])?(\[|\.)?/g;function Qu(s,t){s.seq.push(t),s.map[t.id]=t}function PM(s,t,e){const n=s.name,i=n.length;for(rc.lastIndex=0;;){const r=rc.exec(n),o=rc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Qu(e,l===void 0?new AM(a,s,t):new CM(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new RM(a),Qu(e,u)),e=u}}}class jo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);PM(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function tf(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const LM=37297;let IM=0;function DM(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ef=new Xt;function UM(s){ce._getMatrix(ef,ce.workingColorSpace,s);const t=`mat3( ${ef.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Qo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nf(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+DM(s.getShaderSource(t),a)}else return r}function kM(s,t){const e=UM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function NM(s,t){let e;switch(t){case Vm:e="Linear";break;case Gm:e="Reinhard";break;case Wm:e="Cineon";break;case Xm:e="ACESFilmic";break;case Ym:e="AgX";break;case $m:e="Neutral";break;case qm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Lo=new I;function zM(){ce.getLuminanceCoefficients(Lo);const s=Lo.x.toFixed(4),t=Lo.y.toFixed(4),e=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function OM(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function BM(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function yr(s){return s!==""}function sf(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const HM=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(s){return s.replace(HM,GM)}const VM=new Map;function GM(s,t){let e=jt[t];if(e===void 0){const n=VM.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _l(e)}const WM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(s){return s.replace(WM,XM)}function XM(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function af(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qM(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ed?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ym?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function YM(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fs:case Os:t="ENVMAP_TYPE_CUBE";break;case ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $M(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Os&&(t="ENVMAP_MODE_REFRACTION"),t}function jM(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Fl:t="ENVMAP_BLENDING_MULTIPLY";break;case Bm:t="ENVMAP_BLENDING_MIX";break;case Hm:t="ENVMAP_BLENDING_ADD";break}return t}function ZM(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function KM(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=qM(e),l=YM(e),h=$M(e),u=jM(e),f=ZM(e),d=FM(e),p=OM(r),x=i.createProgram();let g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),m.length>0&&(m+=`
`)):(g=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),m=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?NM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,kM("linearToOutputTexel",e.outputColorSpace),zM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),o=_l(o),o=sf(o,e),o=rf(o,e),a=_l(a),a=sf(a,e),a=rf(a,e),o=of(o),a=of(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=y+g+o,v=y+m+a,E=tf(i,i.VERTEX_SHADER,_),T=tf(i,i.FRAGMENT_SHADER,v);i.attachShader(x,E),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(P){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(x)||"",O=i.getShaderInfoLog(E)||"",q=i.getShaderInfoLog(T)||"",B=k.trim(),Y=O.trim(),K=q.trim();let X=!0,ft=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,T);else{const mt=nf(i,E,"vertex"),yt=nf(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+B+`
`+mt+`
`+yt)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(Y===""||K==="")&&(ft=!1);ft&&(P.diagnostics={runnable:X,programLog:B,vertexShader:{log:Y,prefix:g},fragmentShader:{log:K,prefix:m}})}i.deleteShader(E),i.deleteShader(T),L=new jo(i,x),S=BM(i,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,LM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=IM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}let JM=0;class QM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ty(t),e.set(t,n)),n}}class ty{constructor(t){this.id=JM++,this.code=t,this.usedTimes=0}}function ey(s,t,e,n,i,r,o){const a=new jl,c=new QM,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,P,k,O){const q=k.fog,B=O.geometry,Y=S.isMeshStandardMaterial?k.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||Y),X=K&&K.mapping===ua?K.image.height:null,ft=p[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const mt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,yt=mt!==void 0?mt.length:0;let Ft=0;B.morphAttributes.position!==void 0&&(Ft=1),B.morphAttributes.normal!==void 0&&(Ft=2),B.morphAttributes.color!==void 0&&(Ft=3);let Jt,se,ne,$;if(ft){const he=Bn[ft];Jt=he.vertexShader,se=he.fragmentShader}else Jt=S.vertexShader,se=S.fragmentShader,c.update(S),ne=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const Q=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),Pt=O.isInstancedMesh===!0,wt=O.isBatchedMesh===!0,Zt=!!S.map,ue=!!S.matcap,R=!!K,et=!!S.aoMap,J=!!S.lightMap,Z=!!S.bumpMap,j=!!S.normalMap,ut=!!S.displacementMap,it=!!S.emissiveMap,U=!!S.metalnessMap,at=!!S.roughnessMap,St=S.anisotropy>0,A=S.clearcoat>0,M=S.dispersion>0,F=S.iridescence>0,W=S.sheen>0,nt=S.transmission>0,G=St&&!!S.anisotropyMap,Mt=A&&!!S.clearcoatMap,st=A&&!!S.clearcoatNormalMap,At=A&&!!S.clearcoatRoughnessMap,Et=F&&!!S.iridescenceMap,rt=F&&!!S.iridescenceThicknessMap,vt=W&&!!S.sheenColorMap,Ht=W&&!!S.sheenRoughnessMap,Dt=!!S.specularMap,gt=!!S.specularColorMap,qt=!!S.specularIntensityMap,D=nt&&!!S.transmissionMap,lt=nt&&!!S.thicknessMap,dt=!!S.gradientMap,Tt=!!S.alphaMap,ot=S.alphaTest>0,tt=!!S.alphaHash,Rt=!!S.extensions;let Gt=Ei;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Gt=s.toneMapping);const ye={shaderID:ft,shaderType:S.type,shaderName:S.name,vertexShader:Jt,fragmentShader:se,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:wt,batchingColor:wt&&O._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&O.instanceColor!==null,instancingMorph:Pt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?s.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Bs,alphaToCoverage:!!S.alphaToCoverage,map:Zt,matcap:ue,envMap:R,envMapMode:R&&K.mapping,envMapCubeUVHeight:X,aoMap:et,lightMap:J,bumpMap:Z,normalMap:j,displacementMap:f&&ut,emissiveMap:it,normalMapObjectSpace:j&&S.normalMapType===Jm,normalMapTangentSpace:j&&S.normalMapType===Xl,metalnessMap:U,roughnessMap:at,anisotropy:St,anisotropyMap:G,clearcoat:A,clearcoatMap:Mt,clearcoatNormalMap:st,clearcoatRoughnessMap:At,dispersion:M,iridescence:F,iridescenceMap:Et,iridescenceThicknessMap:rt,sheen:W,sheenColorMap:vt,sheenRoughnessMap:Ht,specularMap:Dt,specularColorMap:gt,specularIntensityMap:qt,transmission:nt,transmissionMap:D,thicknessMap:lt,gradientMap:dt,opaque:S.transparent===!1&&S.blending===Us&&S.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ot,alphaHash:tt,combine:S.combine,mapUv:Zt&&x(S.map.channel),aoMapUv:et&&x(S.aoMap.channel),lightMapUv:J&&x(S.lightMap.channel),bumpMapUv:Z&&x(S.bumpMap.channel),normalMapUv:j&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:it&&x(S.emissiveMap.channel),metalnessMapUv:U&&x(S.metalnessMap.channel),roughnessMapUv:at&&x(S.roughnessMap.channel),anisotropyMapUv:G&&x(S.anisotropyMap.channel),clearcoatMapUv:Mt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(S.sheenRoughnessMap.channel),specularMapUv:Dt&&x(S.specularMap.channel),specularColorMapUv:gt&&x(S.specularColorMap.channel),specularIntensityMapUv:qt&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:lt&&x(S.thicknessMap.channel),alphaMapUv:Tt&&x(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(j||St),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(Zt||Tt),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:_t,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ft,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Zt&&S.map.isVideoTexture===!0&&ce.getTransfer(S.map.colorSpace)===me,decodeVideoTextureEmissive:it&&S.emissiveMap.isVideoTexture===!0&&ce.getTransfer(S.emissiveMap.colorSpace)===me,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===en,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Rt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(b,S),_(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const b=p[S.type];let P;if(b){const k=Bn[b];P=Vg.clone(k.uniforms)}else P=S.uniforms;return P}function E(S,b){let P;for(let k=0,O=h.length;k<O;k++){const q=h[k];if(q.cacheKey===b){P=q,++P.usedTimes;break}}return P===void 0&&(P=new KM(s,b,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function C(S){c.remove(S)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:L}}function ny(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function iy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function cf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function lf(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,p,x,g){let m=s[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},s[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){const m=o(u,f,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):e.push(m)}function c(u,f,d,p,x,g){const m=o(u,f,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||iy),n.length>1&&n.sort(f||cf),i.length>1&&i.sort(f||cf)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function sy(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new lf,s.set(n,[o])):i>=r.length?(o=new lf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ry(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ut};break;case"SpotLight":e={position:new I,direction:new I,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function oy(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let ay=0;function cy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ly(s){const t=new ry,e=oy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new xe,o=new xe;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,y=0,_=0,v=0,E=0,T=0,C=0;l.sort(cy);for(let S=0,b=l.length;S<b;S++){const P=l[S],k=P.color,O=P.intensity,q=P.distance,B=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=k.r*O,u+=k.g*O,f+=k.b*O;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],O);C++}else if(P.isDirectionalLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,X=e.get(P);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.directionalShadow[d]=X,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=Y,d++}else if(P.isSpotLight){const Y=t.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(k).multiplyScalar(O),Y.distance=q,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[x]=Y;const K=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,K.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[x]=K.matrix,P.castShadow){const X=e.get(P);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=B,v++}x++}else if(P.isRectAreaLight){const Y=t.get(P);Y.color.copy(k).multiplyScalar(O),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=Y,g++}else if(P.isPointLight){const Y=t.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const K=P.shadow,X=e.get(P);X.shadowIntensity=K.intensity,X.shadowBias=K.bias,X.shadowNormalBias=K.normalBias,X.shadowRadius=K.radius,X.shadowMapSize=K.mapSize,X.shadowCameraNear=K.camera.near,X.shadowCameraFar=K.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=P.shadow.matrix,_++}n.point[p]=Y,p++}else if(P.isHemisphereLight){const Y=t.get(P);Y.skyColor.copy(P.color).multiplyScalar(O),Y.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[m]=Y,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==p||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==m||L.numDirectionalShadows!==y||L.numPointShadows!==_||L.numSpotShadows!==v||L.numSpotMaps!==E||L.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,L.directionalLength=d,L.pointLength=p,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=m,L.numDirectionalShadows=y,L.numPointShadows=_,L.numSpotShadows=v,L.numSpotMaps=E,L.numLightProbes=C,n.version=ay++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0;const g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const _=l[m];if(_.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(_.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function hf(s){const t=new ly(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hy(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new hf(s),t.set(i,[a])):r>=o.length?(a=new hf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
}`;function dy(s,t,e){let n=new Jl;const i=new ht,r=new ht,o=new Le,a=new N1({depthPacking:Km}),c=new z1,l={},h=e.maxTextureSize,u={[Ti]:cn,[cn]:Ti,[en]:en},f=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:uy,fragmentShader:fy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Re;p.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new de(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ed;let m=this.type;this.render=function(T,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=s.getRenderTarget(),b=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),k=s.state;k.setBlending(wi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=m!==ti&&this.type===ti,q=m===ti&&this.type!==ti;for(let B=0,Y=T.length;B<Y;B++){const K=T[B],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const ft=X.getFrameExtents();if(i.multiply(ft),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ft.x),i.x=r.x*ft.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ft.y),i.y=r.y*ft.y,X.mapSize.y=r.y)),X.map===null||O===!0||q===!0){const yt=this.type!==ti?{minFilter:ln,magFilter:ln}:{};X.map!==null&&X.map.dispose(),X.map=new Yi(i.x,i.y,yt),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const mt=X.getViewportCount();for(let yt=0;yt<mt;yt++){const Ft=X.getViewport(yt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),k.viewport(o),X.updateMatrices(K,yt),n=X.getFrustum(),v(C,L,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===ti&&y(X,L),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,b,P)};function y(T,C){const L=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Yi(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(C,null,L,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(C,null,L,d,x,null)}function _(T,C,L,S){let b=null;const P=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=L.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const k=b.uuid,O=C.uuid;let q=l[k];q===void 0&&(q={},l[k]=q);let B=q[O];B===void 0&&(B=b.clone(),q[O]=B,C.addEventListener("dispose",E)),b=B}if(b.visible=C.visible,b.wireframe=C.wireframe,S===ti?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=s.properties.get(b);k.light=L}return b}function v(T,C,L,S,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ti)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);const O=t.update(T),q=T.material;if(Array.isArray(q)){const B=O.groups;for(let Y=0,K=B.length;Y<K;Y++){const X=B[Y],ft=q[X.materialIndex];if(ft&&ft.visible){const mt=_(T,ft,S,b);T.onBeforeShadow(s,T,C,L,O,mt,X),s.renderBufferDirect(L,null,O,mt,T,X),T.onAfterShadow(s,T,C,L,O,mt,X)}}}else if(q.visible){const B=_(T,q,S,b);T.onBeforeShadow(s,T,C,L,O,B,null),s.renderBufferDirect(L,null,O,B,T,null),T.onAfterShadow(s,T,C,L,O,B,null)}}const k=T.children;for(let O=0,q=k.length;O<q;O++)v(k[O],C,L,S,b)}function E(T){T.target.removeEventListener("dispose",E);for(const L in l){const S=l[L],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const py={[Rc]:Pc,[Lc]:Uc,[Ic]:kc,[zs]:Dc,[Pc]:Rc,[Uc]:Lc,[kc]:Ic,[Dc]:zs};function my(s,t){function e(){let D=!1;const lt=new Le;let dt=null;const Tt=new Le(0,0,0,0);return{setMask:function(ot){dt!==ot&&!D&&(s.colorMask(ot,ot,ot,ot),dt=ot)},setLocked:function(ot){D=ot},setClear:function(ot,tt,Rt,Gt,ye){ye===!0&&(ot*=Gt,tt*=Gt,Rt*=Gt),lt.set(ot,tt,Rt,Gt),Tt.equals(lt)===!1&&(s.clearColor(ot,tt,Rt,Gt),Tt.copy(lt))},reset:function(){D=!1,dt=null,Tt.set(-1,0,0,0)}}}function n(){let D=!1,lt=!1,dt=null,Tt=null,ot=null;return{setReversed:function(tt){if(lt!==tt){const Rt=t.get("EXT_clip_control");tt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),lt=tt;const Gt=ot;ot=null,this.setClear(Gt)}},getReversed:function(){return lt},setTest:function(tt){tt?Q(s.DEPTH_TEST):_t(s.DEPTH_TEST)},setMask:function(tt){dt!==tt&&!D&&(s.depthMask(tt),dt=tt)},setFunc:function(tt){if(lt&&(tt=py[tt]),Tt!==tt){switch(tt){case Rc:s.depthFunc(s.NEVER);break;case Pc:s.depthFunc(s.ALWAYS);break;case Lc:s.depthFunc(s.LESS);break;case zs:s.depthFunc(s.LEQUAL);break;case Ic:s.depthFunc(s.EQUAL);break;case Dc:s.depthFunc(s.GEQUAL);break;case Uc:s.depthFunc(s.GREATER);break;case kc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Tt=tt}},setLocked:function(tt){D=tt},setClear:function(tt){ot!==tt&&(lt&&(tt=1-tt),s.clearDepth(tt),ot=tt)},reset:function(){D=!1,dt=null,Tt=null,ot=null,lt=!1}}}function i(){let D=!1,lt=null,dt=null,Tt=null,ot=null,tt=null,Rt=null,Gt=null,ye=null;return{setTest:function(he){D||(he?Q(s.STENCIL_TEST):_t(s.STENCIL_TEST))},setMask:function(he){lt!==he&&!D&&(s.stencilMask(he),lt=he)},setFunc:function(he,$n,kn){(dt!==he||Tt!==$n||ot!==kn)&&(s.stencilFunc(he,$n,kn),dt=he,Tt=$n,ot=kn)},setOp:function(he,$n,kn){(tt!==he||Rt!==$n||Gt!==kn)&&(s.stencilOp(he,$n,kn),tt=he,Rt=$n,Gt=kn)},setLocked:function(he){D=he},setClear:function(he){ye!==he&&(s.clearStencil(he),ye=he)},reset:function(){D=!1,lt=null,dt=null,Tt=null,ot=null,tt=null,Rt=null,Gt=null,ye=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,E=null,T=null,C=new Ut(0,0,0),L=0,S=!1,b=null,P=null,k=null,O=null,q=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,K=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=K>=2);let ft=null,mt={};const yt=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),Jt=new Le().fromArray(yt),se=new Le().fromArray(Ft);function ne(D,lt,dt,Tt){const ot=new Uint8Array(4),tt=s.createTexture();s.bindTexture(D,tt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<dt;Rt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,Tt,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(lt+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return tt}const $={};$[s.TEXTURE_2D]=ne(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=ne(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=ne(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=ne(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(s.DEPTH_TEST),o.setFunc(zs),Z(!1),j(Kh),Q(s.CULL_FACE),et(wi);function Q(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function _t(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Pt(D,lt){return u[D]!==lt?(s.bindFramebuffer(D,lt),u[D]=lt,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function wt(D,lt){let dt=d,Tt=!1;if(D){dt=f.get(lt),dt===void 0&&(dt=[],f.set(lt,dt));const ot=D.textures;if(dt.length!==ot.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,Rt=ot.length;tt<Rt;tt++)dt[tt]=s.COLOR_ATTACHMENT0+tt;dt.length=ot.length,Tt=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,Tt=!0);Tt&&s.drawBuffers(dt)}function Zt(D){return p!==D?(s.useProgram(D),p=D,!0):!1}const ue={[Bi]:s.FUNC_ADD,[Sm]:s.FUNC_SUBTRACT,[wm]:s.FUNC_REVERSE_SUBTRACT};ue[Em]=s.MIN,ue[Tm]=s.MAX;const R={[Am]:s.ZERO,[Cm]:s.ONE,[Rm]:s.SRC_COLOR,[Ac]:s.SRC_ALPHA,[km]:s.SRC_ALPHA_SATURATE,[Dm]:s.DST_COLOR,[Lm]:s.DST_ALPHA,[Pm]:s.ONE_MINUS_SRC_COLOR,[Cc]:s.ONE_MINUS_SRC_ALPHA,[Um]:s.ONE_MINUS_DST_COLOR,[Im]:s.ONE_MINUS_DST_ALPHA,[Nm]:s.CONSTANT_COLOR,[zm]:s.ONE_MINUS_CONSTANT_COLOR,[Fm]:s.CONSTANT_ALPHA,[Om]:s.ONE_MINUS_CONSTANT_ALPHA};function et(D,lt,dt,Tt,ot,tt,Rt,Gt,ye,he){if(D===wi){x===!0&&(_t(s.BLEND),x=!1);return}if(x===!1&&(Q(s.BLEND),x=!0),D!==bm){if(D!==g||he!==S){if((m!==Bi||v!==Bi)&&(s.blendEquation(s.FUNC_ADD),m=Bi,v=Bi),he)switch(D){case Us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jh:s.blendFunc(s.ONE,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,_=null,E=null,T=null,C.set(0,0,0),L=0,g=D,S=he}return}ot=ot||lt,tt=tt||dt,Rt=Rt||Tt,(lt!==m||ot!==v)&&(s.blendEquationSeparate(ue[lt],ue[ot]),m=lt,v=ot),(dt!==y||Tt!==_||tt!==E||Rt!==T)&&(s.blendFuncSeparate(R[dt],R[Tt],R[tt],R[Rt]),y=dt,_=Tt,E=tt,T=Rt),(Gt.equals(C)===!1||ye!==L)&&(s.blendColor(Gt.r,Gt.g,Gt.b,ye),C.copy(Gt),L=ye),g=D,S=!1}function J(D,lt){D.side===en?_t(s.CULL_FACE):Q(s.CULL_FACE);let dt=D.side===cn;lt&&(dt=!dt),Z(dt),D.blending===Us&&D.transparent===!1?et(wi):et(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const Tt=D.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),it(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Q(s.SAMPLE_ALPHA_TO_COVERAGE):_t(s.SAMPLE_ALPHA_TO_COVERAGE)}function Z(D){b!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),b=D)}function j(D){D!==_m?(Q(s.CULL_FACE),D!==P&&(D===Kh?s.cullFace(s.BACK):D===Mm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_t(s.CULL_FACE),P=D}function ut(D){D!==k&&(Y&&s.lineWidth(D),k=D)}function it(D,lt,dt){D?(Q(s.POLYGON_OFFSET_FILL),(O!==lt||q!==dt)&&(s.polygonOffset(lt,dt),O=lt,q=dt)):_t(s.POLYGON_OFFSET_FILL)}function U(D){D?Q(s.SCISSOR_TEST):_t(s.SCISSOR_TEST)}function at(D){D===void 0&&(D=s.TEXTURE0+B-1),ft!==D&&(s.activeTexture(D),ft=D)}function St(D,lt,dt){dt===void 0&&(ft===null?dt=s.TEXTURE0+B-1:dt=ft);let Tt=mt[dt];Tt===void 0&&(Tt={type:void 0,texture:void 0},mt[dt]=Tt),(Tt.type!==D||Tt.texture!==lt)&&(ft!==dt&&(s.activeTexture(dt),ft=dt),s.bindTexture(D,lt||$[D]),Tt.type=D,Tt.texture=lt)}function A(){const D=mt[ft];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Et(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(D){Jt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Jt.copy(D))}function Ht(D){se.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),se.copy(D))}function Dt(D,lt){let dt=l.get(lt);dt===void 0&&(dt=new WeakMap,l.set(lt,dt));let Tt=dt.get(D);Tt===void 0&&(Tt=s.getUniformBlockIndex(lt,D.name),dt.set(D,Tt))}function gt(D,lt){const Tt=l.get(lt).get(D);c.get(lt)!==Tt&&(s.uniformBlockBinding(lt,Tt,D.__bindingPointIndex),c.set(lt,Tt))}function qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ft=null,mt={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,y=null,_=null,v=null,E=null,T=null,C=new Ut(0,0,0),L=0,S=!1,b=null,P=null,k=null,O=null,q=null,Jt.set(0,0,s.canvas.width,s.canvas.height),se.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:_t,bindFramebuffer:Pt,drawBuffers:wt,useProgram:Zt,setBlending:et,setMaterial:J,setFlipSided:Z,setCullFace:j,setLineWidth:ut,setPolygonOffset:it,setScissorTest:U,activeTexture:at,bindTexture:St,unbindTexture:A,compressedTexImage2D:M,compressedTexImage3D:F,texImage2D:Et,texImage3D:rt,updateUBOMapping:Dt,uniformBlockBinding:gt,texStorage2D:st,texStorage3D:At,texSubImage2D:W,texSubImage3D:nt,compressedTexSubImage2D:G,compressedTexSubImage3D:Mt,scissor:vt,viewport:Ht,reset:qt}}function gy(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return d?new OffscreenCanvas(A,M):ea("canvas")}function x(A,M,F){let W=1;const nt=St(A);if((nt.width>F||nt.height>F)&&(W=F/Math.max(nt.width,nt.height)),W<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const G=Math.floor(W*nt.width),Mt=Math.floor(W*nt.height);u===void 0&&(u=p(G,Mt));const st=M?p(G,Mt):u;return st.width=G,st.height=Mt,st.getContext("2d").drawImage(A,0,0,G,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+G+"x"+Mt+")."),st}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function g(A){return A.generateMipmaps}function m(A){s.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(A,M,F,W,nt=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let G=M;if(M===s.RED&&(F===s.FLOAT&&(G=s.R32F),F===s.HALF_FLOAT&&(G=s.R16F),F===s.UNSIGNED_BYTE&&(G=s.R8)),M===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(G=s.R8UI),F===s.UNSIGNED_SHORT&&(G=s.R16UI),F===s.UNSIGNED_INT&&(G=s.R32UI),F===s.BYTE&&(G=s.R8I),F===s.SHORT&&(G=s.R16I),F===s.INT&&(G=s.R32I)),M===s.RG&&(F===s.FLOAT&&(G=s.RG32F),F===s.HALF_FLOAT&&(G=s.RG16F),F===s.UNSIGNED_BYTE&&(G=s.RG8)),M===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(G=s.RG8UI),F===s.UNSIGNED_SHORT&&(G=s.RG16UI),F===s.UNSIGNED_INT&&(G=s.RG32UI),F===s.BYTE&&(G=s.RG8I),F===s.SHORT&&(G=s.RG16I),F===s.INT&&(G=s.RG32I)),M===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(G=s.RGB8UI),F===s.UNSIGNED_SHORT&&(G=s.RGB16UI),F===s.UNSIGNED_INT&&(G=s.RGB32UI),F===s.BYTE&&(G=s.RGB8I),F===s.SHORT&&(G=s.RGB16I),F===s.INT&&(G=s.RGB32I)),M===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),F===s.UNSIGNED_INT&&(G=s.RGBA32UI),F===s.BYTE&&(G=s.RGBA8I),F===s.SHORT&&(G=s.RGBA16I),F===s.INT&&(G=s.RGBA32I)),M===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),M===s.RGBA){const Mt=nt?Qo:ce.getTransfer(W);F===s.FLOAT&&(G=s.RGBA32F),F===s.HALF_FLOAT&&(G=s.RGBA16F),F===s.UNSIGNED_BYTE&&(G=Mt===me?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function v(A,M){let F;return A?M===null||M===qi||M===Dr?F=s.DEPTH24_STENCIL8:M===Gn?F=s.DEPTH32F_STENCIL8:M===Ir&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===qi||M===Dr?F=s.DEPTH_COMPONENT24:M===Gn?F=s.DEPTH_COMPONENT32F:M===Ir&&(F=s.DEPTH_COMPONENT16),F}function E(A,M){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==ln&&A.minFilter!==xn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){const M=A.target;M.removeEventListener("dispose",T),L(M),M.isVideoTexture&&h.delete(M)}function C(A){const M=A.target;M.removeEventListener("dispose",C),b(M)}function L(A){const M=n.get(A);if(M.__webglInit===void 0)return;const F=A.source,W=f.get(F);if(W){const nt=W[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&S(A),Object.keys(W).length===0&&f.delete(F)}n.remove(A)}function S(A){const M=n.get(A);s.deleteTexture(M.__webglTexture);const F=A.source,W=f.get(F);delete W[M.__cacheKey],o.memory.textures--}function b(A){const M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(M.__webglFramebuffer[W]))for(let nt=0;nt<M.__webglFramebuffer[W].length;nt++)s.deleteFramebuffer(M.__webglFramebuffer[W][nt]);else s.deleteFramebuffer(M.__webglFramebuffer[W]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[W])}else{if(Array.isArray(M.__webglFramebuffer))for(let W=0;W<M.__webglFramebuffer.length;W++)s.deleteFramebuffer(M.__webglFramebuffer[W]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let W=0;W<M.__webglColorRenderbuffer.length;W++)M.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[W]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const F=A.textures;for(let W=0,nt=F.length;W<nt;W++){const G=n.get(F[W]);G.__webglTexture&&(s.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(F[W])}n.remove(A)}let P=0;function k(){P=0}function O(){const A=P;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),P+=1,A}function q(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function B(A,M){const F=n.get(A);if(A.isVideoTexture&&U(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){const W=A.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,A,M);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+M)}function Y(A,M){const F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){$(F,A,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+M)}function K(A,M){const F=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){$(F,A,M);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+M)}function X(A,M){const F=n.get(A);if(A.version>0&&F.__version!==A.version){Q(F,A,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+M)}const ft={[Fc]:s.REPEAT,[Gi]:s.CLAMP_TO_EDGE,[Oc]:s.MIRRORED_REPEAT},mt={[ln]:s.NEAREST,[jm]:s.NEAREST_MIPMAP_NEAREST,[eo]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[Ea]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},yt={[Qm]:s.NEVER,[rg]:s.ALWAYS,[tg]:s.LESS,[hd]:s.LEQUAL,[eg]:s.EQUAL,[sg]:s.GEQUAL,[ng]:s.GREATER,[ig]:s.NOTEQUAL};function Ft(A,M){if(M.type===Gn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===xn||M.magFilter===Ea||M.magFilter===eo||M.magFilter===Wi||M.minFilter===xn||M.minFilter===Ea||M.minFilter===eo||M.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,ft[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ft[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ft[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,mt[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,mt[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ln||M.minFilter!==eo&&M.minFilter!==Wi||M.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Jt(A,M){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",T));const W=M.source;let nt=f.get(W);nt===void 0&&(nt={},f.set(W,nt));const G=q(M);if(G!==A.__cacheKey){nt[G]===void 0&&(nt[G]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),nt[G].usedTimes++;const Mt=nt[A.__cacheKey];Mt!==void 0&&(nt[A.__cacheKey].usedTimes--,Mt.usedTimes===0&&S(M)),A.__cacheKey=G,A.__webglTexture=nt[G].texture}return F}function se(A,M,F){return Math.floor(Math.floor(A/F)/M)}function ne(A,M,F,W){const G=A.updateRanges;if(G.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,F,W,M.data);else{G.sort((rt,vt)=>rt.start-vt.start);let Mt=0;for(let rt=1;rt<G.length;rt++){const vt=G[Mt],Ht=G[rt],Dt=vt.start+vt.count,gt=se(Ht.start,M.width,4),qt=se(vt.start,M.width,4);Ht.start<=Dt+1&&gt===qt&&se(Ht.start+Ht.count-1,M.width,4)===gt?vt.count=Math.max(vt.count,Ht.start+Ht.count-vt.start):(++Mt,G[Mt]=Ht)}G.length=Mt+1;const st=s.getParameter(s.UNPACK_ROW_LENGTH),At=s.getParameter(s.UNPACK_SKIP_PIXELS),Et=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let rt=0,vt=G.length;rt<vt;rt++){const Ht=G[rt],Dt=Math.floor(Ht.start/4),gt=Math.ceil(Ht.count/4),qt=Dt%M.width,D=Math.floor(Dt/M.width),lt=gt,dt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qt),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),e.texSubImage2D(s.TEXTURE_2D,0,qt,D,lt,dt,F,W,M.data)}A.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,st),s.pixelStorei(s.UNPACK_SKIP_PIXELS,At),s.pixelStorei(s.UNPACK_SKIP_ROWS,Et)}}function $(A,M,F){let W=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(W=s.TEXTURE_3D);const nt=Jt(A,M),G=M.source;e.bindTexture(W,A.__webglTexture,s.TEXTURE0+F);const Mt=n.get(G);if(G.version!==Mt.__version||nt===!0){e.activeTexture(s.TEXTURE0+F);const st=ce.getPrimaries(ce.workingColorSpace),At=M.colorSpace===_i?null:ce.getPrimaries(M.colorSpace),Et=M.colorSpace===_i||st===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let rt=x(M.image,!1,i.maxTextureSize);rt=at(M,rt);const vt=r.convert(M.format,M.colorSpace),Ht=r.convert(M.type);let Dt=_(M.internalFormat,vt,Ht,M.colorSpace,M.isVideoTexture);Ft(W,M);let gt;const qt=M.mipmaps,D=M.isVideoTexture!==!0,lt=Mt.__version===void 0||nt===!0,dt=G.dataReady,Tt=E(M,rt);if(M.isDepthTexture)Dt=v(M.format===kr,M.type),lt&&(D?e.texStorage2D(s.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Dt,rt.width,rt.height,0,vt,Ht,null));else if(M.isDataTexture)if(qt.length>0){D&&lt&&e.texStorage2D(s.TEXTURE_2D,Tt,Dt,qt[0].width,qt[0].height);for(let ot=0,tt=qt.length;ot<tt;ot++)gt=qt[ot],D?dt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,gt.width,gt.height,vt,Ht,gt.data):e.texImage2D(s.TEXTURE_2D,ot,Dt,gt.width,gt.height,0,vt,Ht,gt.data);M.generateMipmaps=!1}else D?(lt&&e.texStorage2D(s.TEXTURE_2D,Tt,Dt,rt.width,rt.height),dt&&ne(M,rt,vt,Ht)):e.texImage2D(s.TEXTURE_2D,0,Dt,rt.width,rt.height,0,vt,Ht,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Dt,qt[0].width,qt[0].height,rt.depth);for(let ot=0,tt=qt.length;ot<tt;ot++)if(gt=qt[ot],M.format!==In)if(vt!==null)if(D){if(dt)if(M.layerUpdates.size>0){const Rt=Ou(gt.width,gt.height,M.format,M.type);for(const Gt of M.layerUpdates){const ye=gt.data.subarray(Gt*Rt/gt.data.BYTES_PER_ELEMENT,(Gt+1)*Rt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,Gt,gt.width,gt.height,1,vt,ye)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,gt.width,gt.height,rt.depth,vt,gt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,Dt,gt.width,gt.height,rt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,gt.width,gt.height,rt.depth,vt,Ht,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,Dt,gt.width,gt.height,rt.depth,0,vt,Ht,gt.data)}else{D&&lt&&e.texStorage2D(s.TEXTURE_2D,Tt,Dt,qt[0].width,qt[0].height);for(let ot=0,tt=qt.length;ot<tt;ot++)gt=qt[ot],M.format!==In?vt!==null?D?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,gt.width,gt.height,vt,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,Dt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?dt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,gt.width,gt.height,vt,Ht,gt.data):e.texImage2D(s.TEXTURE_2D,ot,Dt,gt.width,gt.height,0,vt,Ht,gt.data)}else if(M.isDataArrayTexture)if(D){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Tt,Dt,rt.width,rt.height,rt.depth),dt)if(M.layerUpdates.size>0){const ot=Ou(rt.width,rt.height,M.format,M.type);for(const tt of M.layerUpdates){const Rt=rt.data.subarray(tt*ot/rt.data.BYTES_PER_ELEMENT,(tt+1)*ot/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,vt,Ht,Rt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,Ht,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,vt,Ht,rt.data);else if(M.isData3DTexture)D?(lt&&e.texStorage3D(s.TEXTURE_3D,Tt,Dt,rt.width,rt.height,rt.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,Ht,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,vt,Ht,rt.data);else if(M.isFramebufferTexture){if(lt)if(D)e.texStorage2D(s.TEXTURE_2D,Tt,Dt,rt.width,rt.height);else{let ot=rt.width,tt=rt.height;for(let Rt=0;Rt<Tt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,Dt,ot,tt,0,vt,Ht,null),ot>>=1,tt>>=1}}else if(qt.length>0){if(D&&lt){const ot=St(qt[0]);e.texStorage2D(s.TEXTURE_2D,Tt,Dt,ot.width,ot.height)}for(let ot=0,tt=qt.length;ot<tt;ot++)gt=qt[ot],D?dt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,vt,Ht,gt):e.texImage2D(s.TEXTURE_2D,ot,Dt,vt,Ht,gt);M.generateMipmaps=!1}else if(D){if(lt){const ot=St(rt);e.texStorage2D(s.TEXTURE_2D,Tt,Dt,ot.width,ot.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Ht,rt)}else e.texImage2D(s.TEXTURE_2D,0,Dt,vt,Ht,rt);g(M)&&m(W),Mt.__version=G.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Q(A,M,F){if(M.image.length!==6)return;const W=Jt(A,M),nt=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+F);const G=n.get(nt);if(nt.version!==G.__version||W===!0){e.activeTexture(s.TEXTURE0+F);const Mt=ce.getPrimaries(ce.workingColorSpace),st=M.colorSpace===_i?null:ce.getPrimaries(M.colorSpace),At=M.colorSpace===_i||Mt===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Et=M.isCompressedTexture||M.image[0].isCompressedTexture,rt=M.image[0]&&M.image[0].isDataTexture,vt=[];for(let tt=0;tt<6;tt++)!Et&&!rt?vt[tt]=x(M.image[tt],!0,i.maxCubemapSize):vt[tt]=rt?M.image[tt].image:M.image[tt],vt[tt]=at(M,vt[tt]);const Ht=vt[0],Dt=r.convert(M.format,M.colorSpace),gt=r.convert(M.type),qt=_(M.internalFormat,Dt,gt,M.colorSpace),D=M.isVideoTexture!==!0,lt=G.__version===void 0||W===!0,dt=nt.dataReady;let Tt=E(M,Ht);Ft(s.TEXTURE_CUBE_MAP,M);let ot;if(Et){D&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,qt,Ht.width,Ht.height);for(let tt=0;tt<6;tt++){ot=vt[tt].mipmaps;for(let Rt=0;Rt<ot.length;Rt++){const Gt=ot[Rt];M.format!==In?Dt!==null?D?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,0,0,Gt.width,Gt.height,Dt,Gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,qt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,0,0,Gt.width,Gt.height,Dt,gt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt,qt,Gt.width,Gt.height,0,Dt,gt,Gt.data)}}}else{if(ot=M.mipmaps,D&&lt){ot.length>0&&Tt++;const tt=St(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,qt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){D?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,vt[tt].width,vt[tt].height,Dt,gt,vt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,qt,vt[tt].width,vt[tt].height,0,Dt,gt,vt[tt].data);for(let Rt=0;Rt<ot.length;Rt++){const ye=ot[Rt].image[tt].image;D?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,0,0,ye.width,ye.height,Dt,gt,ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,qt,ye.width,ye.height,0,Dt,gt,ye.data)}}else{D?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Dt,gt,vt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,qt,Dt,gt,vt[tt]);for(let Rt=0;Rt<ot.length;Rt++){const Gt=ot[Rt];D?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,0,0,Dt,gt,Gt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Rt+1,qt,Dt,gt,Gt.image[tt])}}}g(M)&&m(s.TEXTURE_CUBE_MAP),G.__version=nt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function _t(A,M,F,W,nt,G){const Mt=r.convert(F.format,F.colorSpace),st=r.convert(F.type),At=_(F.internalFormat,Mt,st,F.colorSpace),Et=n.get(M),rt=n.get(F);if(rt.__renderTarget=M,!Et.__hasExternalTextures){const vt=Math.max(1,M.width>>G),Ht=Math.max(1,M.height>>G);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,G,At,vt,Ht,M.depth,0,Mt,st,null):e.texImage2D(nt,G,At,vt,Ht,0,Mt,st,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),it(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,nt,rt.__webglTexture,0,ut(M)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,nt,rt.__webglTexture,G),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(A,M,F){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){const W=M.depthTexture,nt=W&&W.isDepthTexture?W.type:null,G=v(M.stencilBuffer,nt),Mt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=ut(M);it(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,G,M.width,M.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,G,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,G,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,A)}else{const W=M.textures;for(let nt=0;nt<W.length;nt++){const G=W[nt],Mt=r.convert(G.format,G.colorSpace),st=r.convert(G.type),At=_(G.internalFormat,Mt,st,G.colorSpace),Et=ut(M);F&&it(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,At,M.width,M.height):it(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,At,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,At,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function wt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(M.depthTexture);W.__renderTarget=M,(!W.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);const nt=W.__webglTexture,G=ut(M);if(M.depthTexture.format===Ur)it(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,nt,0);else if(M.depthTexture.format===kr)it(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Zt(A){const M=n.get(A),F=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const W=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),W){const nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,W.removeEventListener("dispose",nt)};W.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=W}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const W=A.texture.mipmaps;W&&W.length>0?wt(M.__webglFramebuffer[0],A):wt(M.__webglFramebuffer,A)}else if(F){M.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[W]),M.__webglDepthbuffer[W]===void 0)M.__webglDepthbuffer[W]=s.createRenderbuffer(),Pt(M.__webglDepthbuffer[W],A,!1);else{const nt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,G)}}else{const W=A.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Pt(M.__webglDepthbuffer,A,!1);else{const nt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,G)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(A,M,F){const W=n.get(A);M!==void 0&&_t(W.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Zt(A)}function R(A){const M=A.texture,F=n.get(A),W=n.get(M);A.addEventListener("dispose",C);const nt=A.textures,G=A.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=M.version,o.memory.textures++),G){F.__webglFramebuffer=[];for(let st=0;st<6;st++)if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer[st]=[];for(let At=0;At<M.mipmaps.length;At++)F.__webglFramebuffer[st][At]=s.createFramebuffer()}else F.__webglFramebuffer[st]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer=[];for(let st=0;st<M.mipmaps.length;st++)F.__webglFramebuffer[st]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let st=0,At=nt.length;st<At;st++){const Et=n.get(nt[st]);Et.__webglTexture===void 0&&(Et.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&it(A)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let st=0;st<nt.length;st++){const At=nt[st];F.__webglColorRenderbuffer[st]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[st]);const Et=r.convert(At.format,At.colorSpace),rt=r.convert(At.type),vt=_(At.internalFormat,Et,rt,At.colorSpace,A.isXRRenderTarget===!0),Ht=ut(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,vt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+st,s.RENDERBUFFER,F.__webglColorRenderbuffer[st])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Pt(F.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(G){e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,M);for(let st=0;st<6;st++)if(M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)_t(F.__webglFramebuffer[st][At],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,At);else _t(F.__webglFramebuffer[st],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(M)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let st=0,At=nt.length;st<At;st++){const Et=nt[st],rt=n.get(Et);let vt=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(vt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,rt.__webglTexture),Ft(vt,Et),_t(F.__webglFramebuffer,A,Et,s.COLOR_ATTACHMENT0+st,vt,0),g(Et)&&m(vt)}e.unbindTexture()}else{let st=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(st=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(st,W.__webglTexture),Ft(st,M),M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)_t(F.__webglFramebuffer[At],A,M,s.COLOR_ATTACHMENT0,st,At);else _t(F.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,st,0);g(M)&&m(st),e.unbindTexture()}A.depthBuffer&&Zt(A)}function et(A){const M=A.textures;for(let F=0,W=M.length;F<W;F++){const nt=M[F];if(g(nt)){const G=y(A),Mt=n.get(nt).__webglTexture;e.bindTexture(G,Mt),m(G),e.unbindTexture()}}}const J=[],Z=[];function j(A){if(A.samples>0){if(it(A)===!1){const M=A.textures,F=A.width,W=A.height;let nt=s.COLOR_BUFFER_BIT;const G=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(A),st=M.length>1;if(st)for(let Et=0;Et<M.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);const At=A.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Et=0;Et<M.length;Et++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),st){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);const rt=n.get(M[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,F,W,0,0,F,W,nt,s.NEAREST),c===!0&&(J.length=0,Z.length=0,J.push(s.COLOR_ATTACHMENT0+Et),A.depthBuffer&&A.resolveDepthBuffer===!1&&(J.push(G),Z.push(G),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Z)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),st)for(let Et=0;Et<M.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);const rt=n.get(M[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function ut(A){return Math.min(i.maxSamples,A.samples)}function it(A){const M=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function U(A){const M=o.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function at(A,M){const F=A.colorSpace,W=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==Bs&&F!==_i&&(ce.getTransfer(F)===me?(W!==In||nt!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),M}function St(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=Y,this.setTexture3D=K,this.setTextureCube=X,this.rebindTextures=ue,this.setupRenderTarget=R,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=it}function xy(s,t){function e(n,i=_i){let r;const o=ce.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Bl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Hl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===od)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===id)return s.BYTE;if(n===sd)return s.SHORT;if(n===Ir)return s.UNSIGNED_SHORT;if(n===Ol)return s.INT;if(n===qi)return s.UNSIGNED_INT;if(n===Gn)return s.FLOAT;if(n===Gr)return s.HALF_FLOAT;if(n===ad)return s.ALPHA;if(n===cd)return s.RGB;if(n===In)return s.RGBA;if(n===Ur)return s.DEPTH_COMPONENT;if(n===kr)return s.DEPTH_STENCIL;if(n===Wr)return s.RED;if(n===Vl)return s.RED_INTEGER;if(n===ld)return s.RG;if(n===Gl)return s.RG_INTEGER;if(n===Wl)return s.RGBA_INTEGER;if(n===Wo||n===Xo||n===qo||n===Yo)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===Hc||n===Vc||n===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===Xc)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yc||n===$c||n===jc||n===Zc||n===Kc||n===Jc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qc)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===cl||n===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===fl||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`;class My{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Sd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new nn({vertexShader:vy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yy extends Ws{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const x=typeof XRWebGLBinding<"u",g=new My,m={},y=e.getContextAttributes();let _=null,v=null;const E=[],T=[],C=new ht;let L=null;const S=new Rn;S.viewport=new Le;const b=new Rn;b.viewport=new Le;const P=[S,b],k=new H1;let O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=E[$];return Q===void 0&&(Q=new qa,E[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=E[$];return Q===void 0&&(Q=new qa,E[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=E[$];return Q===void 0&&(Q=new qa,E[$]=Q),Q.getHandSpace()};function B($){const Q=T.indexOf($.inputSource);if(Q===-1)return;const _t=E[Q];_t!==void 0&&(_t.update($.inputSource,$.frame,l||o),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function Y(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",K);for(let $=0;$<E.length;$++){const Q=T[$];Q!==null&&(T[$]=null,E[$].disconnect(Q))}O=null,q=null,g.reset();for(const $ in m)delete m[$];t.setRenderTarget(_),d=null,f=null,u=null,i=null,v=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Pt=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=y.stencil?kr:Ur,Pt=y.stencil?Dr:qi);const Zt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Zt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Yi(f.textureWidth,f.textureHeight,{format:In,type:qn,depthTexture:new bd(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const _t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Yi(d.framebufferWidth,d.framebufferHeight,{format:In,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ne.setContext(i),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K($){for(let Q=0;Q<$.removed.length;Q++){const _t=$.removed[Q],Pt=T.indexOf(_t);Pt>=0&&(T[Pt]=null,E[Pt].disconnect(_t))}for(let Q=0;Q<$.added.length;Q++){const _t=$.added[Q];let Pt=T.indexOf(_t);if(Pt===-1){for(let Zt=0;Zt<E.length;Zt++)if(Zt>=T.length){T.push(_t),Pt=Zt;break}else if(T[Zt]===null){T[Zt]=_t,Pt=Zt;break}if(Pt===-1)break}const wt=E[Pt];wt&&wt.connect(_t)}}const X=new I,ft=new I;function mt($,Q,_t){X.setFromMatrixPosition(Q.matrixWorld),ft.setFromMatrixPosition(_t.matrixWorld);const Pt=X.distanceTo(ft),wt=Q.projectionMatrix.elements,Zt=_t.projectionMatrix.elements,ue=wt[14]/(wt[10]-1),R=wt[14]/(wt[10]+1),et=(wt[9]+1)/wt[5],J=(wt[9]-1)/wt[5],Z=(wt[8]-1)/wt[0],j=(Zt[8]+1)/Zt[0],ut=ue*Z,it=ue*j,U=Pt/(-Z+j),at=U*-Z;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(at),$.translateZ(U),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),wt[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const St=ue+U,A=R+U,M=ut-at,F=it+(Pt-at),W=et*R/A*St,nt=J*R/A*St;$.projectionMatrix.makePerspective(M,F,W,nt,St,A),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function yt($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let Q=$.near,_t=$.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),k.near=b.near=S.near=Q,k.far=b.far=S.far=_t,(O!==k.near||q!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,q=k.far),k.layers.mask=$.layers.mask|6,S.layers.mask=k.layers.mask&3,b.layers.mask=k.layers.mask&5;const Pt=$.parent,wt=k.cameras;yt(k,Pt);for(let Zt=0;Zt<wt.length;Zt++)yt(wt[Zt],Pt);wt.length===2?mt(k,S,b):k.projectionMatrix.copy(S.projectionMatrix),Ft($,k,Pt)};function Ft($,Q,_t){_t===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Nr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function($){return m[$]};let Jt=null;function se($,Q){if(h=Q.getViewerPose(l||o),p=Q,h!==null){const _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Pt=!1;_t.length!==k.cameras.length&&(k.cameras.length=0,Pt=!0);for(let R=0;R<_t.length;R++){const et=_t[R];let J=null;if(d!==null)J=d.getViewport(et);else{const j=u.getViewSubImage(f,et);J=j.viewport,R===0&&(t.setRenderTargetTextures(v,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(v))}let Z=P[R];Z===void 0&&(Z=new Rn,Z.layers.enable(R),Z.viewport=new Le,P[R]=Z),Z.matrix.fromArray(et.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(et.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(J.x,J.y,J.width,J.height),R===0&&(k.matrix.copy(Z.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Pt===!0&&k.cameras.push(Z)}const wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const R=u.getDepthInformation(_t[0]);R&&R.isValid&&R.texture&&g.init(R,i.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let R=0;R<_t.length;R++){const et=_t[R].camera;if(et){let J=m[et];J||(J=new Sd,m[et]=J);const Z=u.getCameraImage(et);J.sourceTexture=Z}}}}for(let _t=0;_t<E.length;_t++){const Pt=T[_t],wt=E[_t];Pt!==null&&wt!==void 0&&wt.update(Pt,Q,l||o)}Jt&&Jt($,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}const ne=new kd;ne.setAnimationLoop(se),this.setAnimationLoop=function($){Jt=$},this.dispose=function(){}}}const ki=new Un,by=new xe;function Sy(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,gd(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,y,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,ki.copy(v),ki.x*=-1,ki.y*=-1,ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),g.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(ki)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wy(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=i[y.id];v===void 0&&(p(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",g));const E=_.program;n.updateUBOMapping(y,E);const T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){const _=u();y.__bindingPointIndex=_;const v=s.createBuffer(),E=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=i[y.id],v=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,C=v.length;T<C;T++){const L=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,b=L.length;S<b;S++){const P=L[S];if(d(P,T,S,E)===!0){const k=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let B=0;B<O.length;B++){const Y=O[B],K=x(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,k+q,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,q),q+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,v,E){const T=y.value,C=_+"_"+v;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{const L=E[C];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return E[C]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function p(y){const _=y.uniforms;let v=0;const E=16;for(let C=0,L=_.length;C<L;C++){const S=Array.isArray(_[C])?_[C]:[_[C]];for(let b=0,P=S.length;b<P;b++){const k=S[b],O=Array.isArray(k.value)?k.value:[k.value];for(let q=0,B=O.length;q<B;q++){const Y=O[q],K=x(Y),X=v%E,ft=X%K.boundary,mt=X+ft;v+=ft,mt!==0&&E-mt<K.storage&&(v+=E-mt),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=K.storage}}}const T=v%E;return T>0&&(v+=E-T),y.__size=v,y.__cache={},this}function x(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){const _=y.target;_.removeEventListener("dispose",g);const v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class Ey{constructor(t={}){const{canvas:e=bg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,m=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=qe;let T=0,C=0,L=null,S=-1,b=null;const P=new Le,k=new Le;let O=null;const q=new Ut(0);let B=0,Y=e.width,K=e.height,X=1,ft=null,mt=null;const yt=new Le(0,0,Y,K),Ft=new Le(0,0,Y,K);let Jt=!1;const se=new Jl;let ne=!1,$=!1;const Q=new xe,_t=new I,Pt=new Le,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function ue(){return L===null?X:1}let R=n;function et(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zl}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),R===null){const N="webgl2";if(R=et(N,w),R===null)throw et(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let J,Z,j,ut,it,U,at,St,A,M,F,W,nt,G,Mt,st,At,Et,rt,vt,Ht,Dt,gt,qt;function D(){J=new k_(R),J.init(),Dt=new xy(R,J),Z=new C_(R,J,t,Dt),j=new my(R,J),Z.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ut=new F_(R),it=new ny,U=new gy(R,J,j,it,Z,Dt,ut),at=new P_(v),St=new U_(v),A=new W1(R),gt=new T_(R,A),M=new N_(R,A,ut,gt),F=new B_(R,M,A,ut),rt=new O_(R,Z,U),st=new R_(it),W=new ey(v,at,St,J,Z,gt,st),nt=new Sy(v,it),G=new sy,Mt=new hy(J),Et=new E_(v,at,St,j,F,d,c),At=new dy(v,F,Z),qt=new wy(R,ut,Z,j),vt=new A_(R,J,ut),Ht=new z_(R,J,ut),ut.programs=W.programs,v.capabilities=Z,v.extensions=J,v.properties=it,v.renderLists=G,v.shadowMap=At,v.state=j,v.info=ut}D();const lt=new yy(v,R);this.xr=lt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const w=J.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=J.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(w){w!==void 0&&(X=w,this.setSize(Y,K,!1))},this.getSize=function(w){return w.set(Y,K)},this.setSize=function(w,N,H=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,K=N,e.width=Math.floor(w*X),e.height=Math.floor(N*X),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Y*X,K*X).floor()},this.setDrawingBufferSize=function(w,N,H){Y=w,K=N,X=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,N,H,V){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,N,H,V),j.viewport(P.copy(yt).multiplyScalar(X).round())},this.getScissor=function(w){return w.copy(Ft)},this.setScissor=function(w,N,H,V){w.isVector4?Ft.set(w.x,w.y,w.z,w.w):Ft.set(w,N,H,V),j.scissor(k.copy(Ft).multiplyScalar(X).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){j.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){ft=w},this.setTransparentSort=function(w){mt=w},this.getClearColor=function(w){return w.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,H=!0){let V=0;if(w){let z=!1;if(L!==null){const ct=L.texture.format;z=ct===Wl||ct===Gl||ct===Vl}if(z){const ct=L.texture.type,xt=ct===qn||ct===qi||ct===Ir||ct===Dr||ct===Bl||ct===Hl,Ct=Et.getClearColor(),bt=Et.getClearAlpha(),Bt=Ct.r,Vt=Ct.g,kt=Ct.b;xt?(p[0]=Bt,p[1]=Vt,p[2]=kt,p[3]=bt,R.clearBufferuiv(R.COLOR,0,p)):(x[0]=Bt,x[1]=Vt,x[2]=kt,x[3]=bt,R.clearBufferiv(R.COLOR,0,x))}else V|=R.COLOR_BUFFER_BIT}N&&(V|=R.DEPTH_BUFFER_BIT),H&&(V|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Et.dispose(),G.dispose(),Mt.dispose(),it.dispose(),at.dispose(),St.dispose(),F.dispose(),gt.dispose(),qt.dispose(),W.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",kn),lt.removeEventListener("sessionend",oh),Ci.stop()};function dt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const w=ut.autoReset,N=At.enabled,H=At.autoUpdate,V=At.needsUpdate,z=At.type;D(),ut.autoReset=w,At.enabled=N,At.autoUpdate=H,At.needsUpdate=V,At.type=z}function ot(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){const N=w.target;N.removeEventListener("dispose",tt),Rt(N)}function Rt(w){Gt(w),it.remove(w)}function Gt(w){const N=it.get(w).programs;N!==void 0&&(N.forEach(function(H){W.releaseProgram(H)}),w.isShaderMaterial&&W.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,V,z,ct){N===null&&(N=wt);const xt=z.isMesh&&z.matrixWorld.determinant()<0,Ct=rp(w,N,H,V,z);j.setMaterial(V,xt);let bt=H.index,Bt=1;if(V.wireframe===!0){if(bt=M.getWireframeAttribute(H),bt===void 0)return;Bt=2}const Vt=H.drawRange,kt=H.attributes.position;let te=Vt.start*Bt,pe=(Vt.start+Vt.count)*Bt;ct!==null&&(te=Math.max(te,ct.start*Bt),pe=Math.min(pe,(ct.start+ct.count)*Bt)),bt!==null?(te=Math.max(te,0),pe=Math.min(pe,bt.count)):kt!=null&&(te=Math.max(te,0),pe=Math.min(pe,kt.count));const Pe=pe-te;if(Pe<0||Pe===1/0)return;gt.setup(z,V,Ct,H,bt);let be,ve=vt;if(bt!==null&&(be=A.get(bt),ve=Ht,ve.setIndex(be)),z.isMesh)V.wireframe===!0?(j.setLineWidth(V.wireframeLinewidth*ue()),ve.setMode(R.LINES)):ve.setMode(R.TRIANGLES);else if(z.isLine){let zt=V.linewidth;zt===void 0&&(zt=1),j.setLineWidth(zt*ue()),z.isLineSegments?ve.setMode(R.LINES):z.isLineLoop?ve.setMode(R.LINE_LOOP):ve.setMode(R.LINE_STRIP)}else z.isPoints?ve.setMode(R.POINTS):z.isSprite&&ve.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))ve.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const zt=z._multiDrawStarts,Ee=z._multiDrawCounts,re=z._multiDrawCount,un=bt?A.get(bt).bytesPerElement:1,Ji=it.get(V).currentProgram.getUniforms();for(let fn=0;fn<re;fn++)Ji.setValue(R,"_gl_DrawID",fn),ve.render(zt[fn]/un,Ee[fn])}else if(z.isInstancedMesh)ve.renderInstances(te,Pe,z.count);else if(H.isInstancedBufferGeometry){const zt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ee=Math.min(H.instanceCount,zt);ve.renderInstances(te,Pe,Ee)}else ve.render(te,Pe)};function ye(w,N,H){w.transparent===!0&&w.side===en&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,$r(w,N,H),w.side=Ti,w.needsUpdate=!0,$r(w,N,H),w.side=en):$r(w,N,H)}this.compile=function(w,N,H=null){H===null&&(H=w),m=Mt.get(H),m.init(N),_.push(m),H.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),w!==H&&w.traverseVisible(function(z){z.isLight&&z.layers.test(N.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const V=new Set;return w.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ct=z.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){const Ct=ct[xt];ye(Ct,H,z),V.add(Ct)}else ye(ct,H,z),V.add(ct)}),m=_.pop(),V},this.compileAsync=function(w,N,H=null){const V=this.compile(w,N,H);return new Promise(z=>{function ct(){if(V.forEach(function(xt){it.get(xt).currentProgram.isReady()&&V.delete(xt)}),V.size===0){z(w);return}setTimeout(ct,10)}J.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let he=null;function $n(w){he&&he(w)}function kn(){Ci.stop()}function oh(){Ci.start()}const Ci=new kd;Ci.setAnimationLoop($n),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(w){he=w,lt.setAnimationLoop(w),w===null?Ci.stop():Ci.start()},lt.addEventListener("sessionstart",kn),lt.addEventListener("sessionend",oh),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(N),N=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,N,L),m=Mt.get(w,_.length),m.init(N),_.push(m),Q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),se.setFromProjectionMatrix(Q,Wn,N.reversedDepth),$=this.localClippingEnabled,ne=st.init(this.clippingPlanes,$),g=G.get(w,y.length),g.init(),y.push(g),lt.enabled===!0&&lt.isPresenting===!0){const ct=v.xr.getDepthSensingMesh();ct!==null&&ga(ct,N,-1/0,v.sortObjects)}ga(w,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ft,mt),Zt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Zt&&Et.addToRenderList(g,w),this.info.render.frame++,ne===!0&&st.beginShadows();const H=m.state.shadowsArray;At.render(H,w,N),ne===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=g.opaque,z=g.transmissive;if(m.setupLights(),N.isArrayCamera){const ct=N.cameras;if(z.length>0)for(let xt=0,Ct=ct.length;xt<Ct;xt++){const bt=ct[xt];ch(V,z,w,bt)}Zt&&Et.render(w);for(let xt=0,Ct=ct.length;xt<Ct;xt++){const bt=ct[xt];ah(g,w,bt,bt.viewport)}}else z.length>0&&ch(V,z,w,N),Zt&&Et.render(w),ah(g,w,N);L!==null&&C===0&&(U.updateMultisampleRenderTarget(L),U.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(v,w,N),gt.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],ne===!0&&st.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function ga(w,N,H,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||se.intersectsSprite(w)){V&&Pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);const xt=F.update(w),Ct=w.material;Ct.visible&&g.push(w,xt,Ct,H,Pt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||se.intersectsObject(w))){const xt=F.update(w),Ct=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pt.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Pt.copy(xt.boundingSphere.center)),Pt.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(Ct)){const bt=xt.groups;for(let Bt=0,Vt=bt.length;Bt<Vt;Bt++){const kt=bt[Bt],te=Ct[kt.materialIndex];te&&te.visible&&g.push(w,xt,te,H,Pt.z,kt)}}else Ct.visible&&g.push(w,xt,Ct,H,Pt.z,null)}}const ct=w.children;for(let xt=0,Ct=ct.length;xt<Ct;xt++)ga(ct[xt],N,H,V)}function ah(w,N,H,V){const z=w.opaque,ct=w.transmissive,xt=w.transparent;m.setupLightsView(H),ne===!0&&st.setGlobalState(v.clippingPlanes,H),V&&j.viewport(P.copy(V)),z.length>0&&Yr(z,N,H),ct.length>0&&Yr(ct,N,H),xt.length>0&&Yr(xt,N,H),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function ch(w,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new Yi(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Gr:qn,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ct=m.state.transmissionRenderTarget[V.id],xt=V.viewport||P;ct.setSize(xt.z*v.transmissionResolutionScale,xt.w*v.transmissionResolutionScale);const Ct=v.getRenderTarget(),bt=v.getActiveCubeFace(),Bt=v.getActiveMipmapLevel();v.setRenderTarget(ct),v.getClearColor(q),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Zt&&Et.render(H);const Vt=v.toneMapping;v.toneMapping=Ei;const kt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),ne===!0&&st.setGlobalState(v.clippingPlanes,V),Yr(w,H,V),U.updateMultisampleRenderTarget(ct),U.updateRenderTargetMipmap(ct),J.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let pe=0,Pe=N.length;pe<Pe;pe++){const be=N[pe],ve=be.object,zt=be.geometry,Ee=be.material,re=be.group;if(Ee.side===en&&ve.layers.test(V.layers)){const un=Ee.side;Ee.side=cn,Ee.needsUpdate=!0,lh(ve,H,V,zt,Ee,re),Ee.side=un,Ee.needsUpdate=!0,te=!0}}te===!0&&(U.updateMultisampleRenderTarget(ct),U.updateRenderTargetMipmap(ct))}v.setRenderTarget(Ct,bt,Bt),v.setClearColor(q,B),kt!==void 0&&(V.viewport=kt),v.toneMapping=Vt}function Yr(w,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let z=0,ct=w.length;z<ct;z++){const xt=w[z],Ct=xt.object,bt=xt.geometry,Bt=xt.group;let Vt=xt.material;Vt.allowOverride===!0&&V!==null&&(Vt=V),Ct.layers.test(H.layers)&&lh(Ct,N,H,bt,Vt,Bt)}}function lh(w,N,H,V,z,ct){w.onBeforeRender(v,N,H,V,z,ct),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),z.onBeforeRender(v,N,H,V,w,ct),z.transparent===!0&&z.side===en&&z.forceSinglePass===!1?(z.side=cn,z.needsUpdate=!0,v.renderBufferDirect(H,N,V,z,w,ct),z.side=Ti,z.needsUpdate=!0,v.renderBufferDirect(H,N,V,z,w,ct),z.side=en):v.renderBufferDirect(H,N,V,z,w,ct),w.onAfterRender(v,N,H,V,z,ct)}function $r(w,N,H){N.isScene!==!0&&(N=wt);const V=it.get(w),z=m.state.lights,ct=m.state.shadowsArray,xt=z.state.version,Ct=W.getParameters(w,z.state,ct,N,H),bt=W.getProgramCacheKey(Ct);let Bt=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?St:at).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",tt),Bt=new Map,V.programs=Bt);let Vt=Bt.get(bt);if(Vt!==void 0){if(V.currentProgram===Vt&&V.lightsStateVersion===xt)return uh(w,Ct),Vt}else Ct.uniforms=W.getUniforms(w),w.onBeforeCompile(Ct,v),Vt=W.acquireProgram(Ct,bt),Bt.set(bt,Vt),V.uniforms=Ct.uniforms;const kt=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=st.uniform),uh(w,Ct),V.needsLights=ap(w),V.lightsStateVersion=xt,V.needsLights&&(kt.ambientLightColor.value=z.state.ambient,kt.lightProbe.value=z.state.probe,kt.directionalLights.value=z.state.directional,kt.directionalLightShadows.value=z.state.directionalShadow,kt.spotLights.value=z.state.spot,kt.spotLightShadows.value=z.state.spotShadow,kt.rectAreaLights.value=z.state.rectArea,kt.ltc_1.value=z.state.rectAreaLTC1,kt.ltc_2.value=z.state.rectAreaLTC2,kt.pointLights.value=z.state.point,kt.pointLightShadows.value=z.state.pointShadow,kt.hemisphereLights.value=z.state.hemi,kt.directionalShadowMap.value=z.state.directionalShadowMap,kt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,kt.spotShadowMap.value=z.state.spotShadowMap,kt.spotLightMatrix.value=z.state.spotLightMatrix,kt.spotLightMap.value=z.state.spotLightMap,kt.pointShadowMap.value=z.state.pointShadowMap,kt.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Vt,V.uniformsList=null,Vt}function hh(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=jo.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function uh(w,N){const H=it.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function rp(w,N,H,V,z){N.isScene!==!0&&(N=wt),U.resetTextureUnits();const ct=N.fog,xt=V.isMeshStandardMaterial?N.environment:null,Ct=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Bs,bt=(V.isMeshStandardMaterial?St:at).get(V.envMap||xt),Bt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),kt=!!H.morphAttributes.position,te=!!H.morphAttributes.normal,pe=!!H.morphAttributes.color;let Pe=Ei;V.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Pe=v.toneMapping);const be=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ve=be!==void 0?be.length:0,zt=it.get(V),Ee=m.state.lights;if(ne===!0&&($===!0||w!==b)){const je=w===b&&V.id===S;st.setState(V,w,je)}let re=!1;V.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Ee.state.version||zt.outputColorSpace!==Ct||z.isBatchedMesh&&zt.batching===!1||!z.isBatchedMesh&&zt.batching===!0||z.isBatchedMesh&&zt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&zt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&zt.instancing===!1||!z.isInstancedMesh&&zt.instancing===!0||z.isSkinnedMesh&&zt.skinning===!1||!z.isSkinnedMesh&&zt.skinning===!0||z.isInstancedMesh&&zt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&zt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&zt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&zt.instancingMorph===!1&&z.morphTexture!==null||zt.envMap!==bt||V.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==st.numPlanes||zt.numIntersection!==st.numIntersection)||zt.vertexAlphas!==Bt||zt.vertexTangents!==Vt||zt.morphTargets!==kt||zt.morphNormals!==te||zt.morphColors!==pe||zt.toneMapping!==Pe||zt.morphTargetsCount!==ve)&&(re=!0):(re=!0,zt.__version=V.version);let un=zt.currentProgram;re===!0&&(un=$r(V,N,z));let Ji=!1,fn=!1,js=!1;const Te=un.getUniforms(),Mn=zt.uniforms;if(j.useProgram(un.program)&&(Ji=!0,fn=!0,js=!0),V.id!==S&&(S=V.id,fn=!0),Ji||b!==w){j.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Te.setValue(R,"projectionMatrix",w.projectionMatrix),Te.setValue(R,"viewMatrix",w.matrixWorldInverse);const rn=Te.map.cameraPosition;rn!==void 0&&rn.setValue(R,_t.setFromMatrixPosition(w.matrixWorld)),Z.logarithmicDepthBuffer&&Te.setValue(R,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Te.setValue(R,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,fn=!0,js=!0)}if(z.isSkinnedMesh){Te.setOptional(R,z,"bindMatrix"),Te.setOptional(R,z,"bindMatrixInverse");const je=z.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),Te.setValue(R,"boneTexture",je.boneTexture,U))}z.isBatchedMesh&&(Te.setOptional(R,z,"batchingTexture"),Te.setValue(R,"batchingTexture",z._matricesTexture,U),Te.setOptional(R,z,"batchingIdTexture"),Te.setValue(R,"batchingIdTexture",z._indirectTexture,U),Te.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&Te.setValue(R,"batchingColorTexture",z._colorsTexture,U));const yn=H.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&rt.update(z,H,un),(fn||zt.receiveShadow!==z.receiveShadow)&&(zt.receiveShadow=z.receiveShadow,Te.setValue(R,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Mn.envMap.value=bt,Mn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(Mn.envMapIntensity.value=N.environmentIntensity),fn&&(Te.setValue(R,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&op(Mn,js),ct&&V.fog===!0&&nt.refreshFogUniforms(Mn,ct),nt.refreshMaterialUniforms(Mn,V,X,K,m.state.transmissionRenderTarget[w.id]),jo.upload(R,hh(zt),Mn,U)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(jo.upload(R,hh(zt),Mn,U),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Te.setValue(R,"center",z.center),Te.setValue(R,"modelViewMatrix",z.modelViewMatrix),Te.setValue(R,"normalMatrix",z.normalMatrix),Te.setValue(R,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const je=V.uniformsGroups;for(let rn=0,xa=je.length;rn<xa;rn++){const Ri=je[rn];qt.update(Ri,un),qt.bind(Ri,un)}}return un}function op(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function ap(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,N,H){const V=it.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),it.get(w.texture).__webglTexture=N,it.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const H=it.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const cp=R.createFramebuffer();this.setRenderTarget=function(w,N=0,H=0){L=w,T=N,C=H;let V=!0,z=null,ct=!1,xt=!1;if(w){const bt=it.get(w);if(bt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(R.FRAMEBUFFER,null),V=!1;else if(bt.__webglFramebuffer===void 0)U.setupRenderTarget(w);else if(bt.__hasExternalTextures)U.rebindTextures(w,it.get(w.texture).__webglTexture,it.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const kt=w.depthTexture;if(bt.__boundDepthTexture!==kt){if(kt!==null&&it.has(kt)&&(w.width!==kt.image.width||w.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(w)}}const Bt=w.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(xt=!0);const Vt=it.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?z=Vt[N][H]:z=Vt[N],ct=!0):w.samples>0&&U.useMultisampledRTT(w)===!1?z=it.get(w).__webglMultisampledFramebuffer:Array.isArray(Vt)?z=Vt[H]:z=Vt,P.copy(w.viewport),k.copy(w.scissor),O=w.scissorTest}else P.copy(yt).multiplyScalar(X).floor(),k.copy(Ft).multiplyScalar(X).floor(),O=Jt;if(H!==0&&(z=cp),j.bindFramebuffer(R.FRAMEBUFFER,z)&&V&&j.drawBuffers(w,z),j.viewport(P),j.scissor(k),j.setScissorTest(O),ct){const bt=it.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,H)}else if(xt){const bt=N;for(let Bt=0;Bt<w.textures.length;Bt++){const Vt=it.get(w.textures[Bt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Bt,Vt.__webglTexture,H,bt)}}else if(w!==null&&H!==0){const bt=it.get(w.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,bt.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(w,N,H,V,z,ct,xt,Ct=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt){j.bindFramebuffer(R.FRAMEBUFFER,bt);try{const Bt=w.textures[Ct],Vt=Bt.format,kt=Bt.type;if(!Z.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&H>=0&&H<=w.height-z&&(w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ct),R.readPixels(N,H,V,z,Dt.convert(Vt),Dt.convert(kt),ct))}finally{const Bt=L!==null?it.get(L).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,V,z,ct,xt,Ct=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt)if(N>=0&&N<=w.width-V&&H>=0&&H<=w.height-z){j.bindFramebuffer(R.FRAMEBUFFER,bt);const Bt=w.textures[Ct],Vt=Bt.format,kt=Bt.type;if(!Z.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,te),R.bufferData(R.PIXEL_PACK_BUFFER,ct.byteLength,R.STREAM_READ),w.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ct),R.readPixels(N,H,V,z,Dt.convert(Vt),Dt.convert(kt),0);const pe=L!==null?it.get(L).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,pe);const Pe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Sg(R,Pe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,te),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ct),R.deleteBuffer(te),R.deleteSync(Pe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,H=0){const V=Math.pow(2,-H),z=Math.floor(w.image.width*V),ct=Math.floor(w.image.height*V),xt=N!==null?N.x:0,Ct=N!==null?N.y:0;U.setTexture2D(w,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,xt,Ct,z,ct),j.unbindTexture()};const lp=R.createFramebuffer(),hp=R.createFramebuffer();this.copyTextureToTexture=function(w,N,H=null,V=null,z=0,ct=null){ct===null&&(z!==0?(zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=z,z=0):ct=0);let xt,Ct,bt,Bt,Vt,kt,te,pe,Pe;const be=w.isCompressedTexture?w.mipmaps[ct]:w.image;if(H!==null)xt=H.max.x-H.min.x,Ct=H.max.y-H.min.y,bt=H.isBox3?H.max.z-H.min.z:1,Bt=H.min.x,Vt=H.min.y,kt=H.isBox3?H.min.z:0;else{const yn=Math.pow(2,-z);xt=Math.floor(be.width*yn),Ct=Math.floor(be.height*yn),w.isDataArrayTexture?bt=be.depth:w.isData3DTexture?bt=Math.floor(be.depth*yn):bt=1,Bt=0,Vt=0,kt=0}V!==null?(te=V.x,pe=V.y,Pe=V.z):(te=0,pe=0,Pe=0);const ve=Dt.convert(N.format),zt=Dt.convert(N.type);let Ee;N.isData3DTexture?(U.setTexture3D(N,0),Ee=R.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(U.setTexture2DArray(N,0),Ee=R.TEXTURE_2D_ARRAY):(U.setTexture2D(N,0),Ee=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,N.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,N.unpackAlignment);const re=R.getParameter(R.UNPACK_ROW_LENGTH),un=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ji=R.getParameter(R.UNPACK_SKIP_PIXELS),fn=R.getParameter(R.UNPACK_SKIP_ROWS),js=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,be.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,be.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Bt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,kt);const Te=w.isDataArrayTexture||w.isData3DTexture,Mn=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const yn=it.get(w),je=it.get(N),rn=it.get(yn.__renderTarget),xa=it.get(je.__renderTarget);j.bindFramebuffer(R.READ_FRAMEBUFFER,rn.__webglFramebuffer),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,xa.__webglFramebuffer);for(let Ri=0;Ri<bt;Ri++)Te&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,it.get(w).__webglTexture,z,kt+Ri),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,it.get(N).__webglTexture,ct,Pe+Ri)),R.blitFramebuffer(Bt,Vt,xt,Ct,te,pe,xt,Ct,R.DEPTH_BUFFER_BIT,R.NEAREST);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||w.isRenderTargetTexture||it.has(w)){const yn=it.get(w),je=it.get(N);j.bindFramebuffer(R.READ_FRAMEBUFFER,lp),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,hp);for(let rn=0;rn<bt;rn++)Te?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,yn.__webglTexture,z,kt+rn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,yn.__webglTexture,z),Mn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,je.__webglTexture,ct,Pe+rn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,je.__webglTexture,ct),z!==0?R.blitFramebuffer(Bt,Vt,xt,Ct,te,pe,xt,Ct,R.COLOR_BUFFER_BIT,R.NEAREST):Mn?R.copyTexSubImage3D(Ee,ct,te,pe,Pe+rn,Bt,Vt,xt,Ct):R.copyTexSubImage2D(Ee,ct,te,pe,Bt,Vt,xt,Ct);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Mn?w.isDataTexture||w.isData3DTexture?R.texSubImage3D(Ee,ct,te,pe,Pe,xt,Ct,bt,ve,zt,be.data):N.isCompressedArrayTexture?R.compressedTexSubImage3D(Ee,ct,te,pe,Pe,xt,Ct,bt,ve,be.data):R.texSubImage3D(Ee,ct,te,pe,Pe,xt,Ct,bt,ve,zt,be):w.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ct,te,pe,xt,Ct,ve,zt,be.data):w.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ct,te,pe,be.width,be.height,ve,be.data):R.texSubImage2D(R.TEXTURE_2D,ct,te,pe,xt,Ct,ve,zt,be);R.pixelStorei(R.UNPACK_ROW_LENGTH,re),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,un),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ji),R.pixelStorei(R.UNPACK_SKIP_ROWS,fn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,js),ct===0&&N.generateMipmaps&&R.generateMipmap(Ee),j.unbindTexture()},this.initRenderTarget=function(w){it.get(w).__webglFramebuffer===void 0&&U.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?U.setTextureCube(w,0):w.isData3DTexture?U.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?U.setTexture2DArray(w,0):U.setTexture2D(w,0),j.unbindTexture()},this.resetState=function(){T=0,C=0,L=null,j.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}function Ty(){const s=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[0,4,1,3,2,5,0,3,5,0,5,4,4,5,2,4,2,1,0,1,2,0,2,3],e=new Re;return e.setAttribute("position",new ee(t.flatMap(n=>s[n]),3)),e.computeVertexNormals(),e}const Ay={box:new ai(1,1,1),ball:new Zi(.5,10,6),rock:new Vr(.63,0),bevel:new Fr(.42,.5,1,8,1,!1,Math.PI/8),tube:new Fr(.5,.5,1,12),ridge:Ty()},Cy=new Gs({vertexColors:!0,flatShading:!0}),uf=new Map,It=2243392,$t=16181967,vn=1532577,Se=5035514,Lt=16038995,Be=11093304,yi=12807505;function ff(s){let t=uf.get(s);return t||(t=new Ut(s),uf.set(s,t)),t}function ie(s,t){const e=n=>Math.min(255,Math.round((s>>n&255)*t));return e(16)<<16|e(8)<<8|e(0)}function ge(s,t,e=0){let n=Math.imul(Math.round(s*16),73244475)^Math.imul(Math.round(t*16),695872825);return n^=Math.imul(e,668265261),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}class Bd{constructor(t=Cy,e){this.material=t,this.whiteUV=e}material;whiteUV;positions=[];normals=[];colors=[];indices=[];uvs=[];transform=new Qt;normalMatrix=new Xt;vertex=new I;part(t,e,n,i,r,o,a,c,l=0,h=0,u=0){const f=Ay[t],d=f.getAttribute("position"),p=f.getAttribute("normal"),x=f.getIndex(),g=ff(c),m=this.transform;m.position.set(e,n,i),m.scale.set(r,o,a),m.rotation.set(l,h,u),m.updateMatrix(),this.normalMatrix.getNormalMatrix(m.matrix);const y=this.positions.length/3;for(let _=0;_<d.count;_++){this.vertex.fromBufferAttribute(d,_).applyMatrix4(m.matrix),this.positions.push(this.vertex.x,this.vertex.y,this.vertex.z),this.vertex.fromBufferAttribute(p,_).applyNormalMatrix(this.normalMatrix),this.normals.push(this.vertex.x,this.vertex.y,this.vertex.z);const v=Math.max(0,-d.getY(_))*(1-Math.abs(this.vertex.y));this.colors.push(g.r*(1-v*.28),g.g*(1-v*.22),g.b*(1-v*.14)),this.whiteUV&&this.uvs.push(...this.whiteUV)}for(let _=0,v=x?.count??d.count;_<v;_++)this.indices.push(y+(x?x.getX(_):_))}box(t,e,n,i,r,o,a){this.part("box",t,e,n,i,r,o,a)}tile(t,e,n,i,r,o=!1){const a=this.positions.length/3,c=ff(i);this.positions.push(t-.5,e,n-.5,t-.5,e,n+.5,t+.5,e,n+.5,t+.5,e,n-.5);for(let d=0;d<4;d++)this.normals.push(0,1,0),this.colors.push(c.r,c.g,c.b);const[l,h,u,f]=r;this.uvs.push(...o?[l,h,u,h,u,f,l,f]:[l,f,l,h,u,h,u,f]),this.indices.push(a,a+1,a+2,a,a+2,a+3)}mesh(){const t=new Re;return t.setAttribute("position",new ee(this.positions,3)),t.setAttribute("normal",new ee(this.normals,3)),t.setAttribute("color",new ee(this.colors,3)),t.setIndex(this.indices),this.whiteUV&&t.setAttribute("uv",new ee(this.uvs,2)),new de(t,this.material)}}function we(s){const t=new Bd;return s(t),t.mesh()}const Hd=new _n(1,1);Hd.rotateX(-Math.PI/2);function $s(s,t,e=32){const n=new pa(s,t,e);return n.rotateX(-Math.PI/2),n}class ri{mesh;brush=new Qt;color=new Ut;constructor(t,e=1,n=0,i=Hd){const r=new ke({transparent:e<1,opacity:e,depthWrite:e===1,polygonOffset:!0,polygonOffsetFactor:-1});this.mesh=new sn(i,r,t),this.mesh.instanceMatrix.setUsage(De),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n,this.mesh.count=0}at(t,e,n,i,r,o,a,c=0,l=1){this.brush.position.set(e,n,i),this.brush.rotation.y=c,this.brush.scale.set(r,l,o),this.brush.updateMatrix(),this.mesh.setMatrixAt(t,this.brush.matrix),this.mesh.setColorAt(t,this.color.setHex(a))}show(t){this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.material.dispose()}}function Rs(s,t,e=0){s.position.set(t.x,e,t.z)}function Hn(s,t,e){const n=Dn.clamp((e-s)/(t-s),0,1);return n*n*(3-2*n)}const bi={croatia:{backdrop:3435891,rim:4610132,stone:13615009,road:6780275,green:9545080,plaster:[14469789,14457722,11192247,15318407],roofs:[11751221,10308662,12806725],trim:15390898,shutter:4487535},europe:{backdrop:5397847,rim:5852232,stone:12167053,road:6580595,green:9806202,plaster:[14265963,12153958,11384219,14006669],roofs:[5399901,5591905,7753804],trim:15322269,shutter:4811618},canada:{backdrop:5532796,rim:5398893,stone:12107456,road:6649733,green:12242120,plaster:[11630436,12627354,10464944,9996411],roofs:[5005931,5858675,6710897],trim:14605264,shutter:3957104}},Vd=3231057,Gd=6837066,Wd=[5535575,6653001,8427863];function ra(s,t,e,n,i,r,o,a=0){s.box(t,e,n,i+.09,r+.09,.044,o);const c=ge(t,e,n*101)>.71;if(s.box(t,e,n+.03,i,r,.023,c?15247708:4351604),s.box(t,e+r*.25,n+.043,i*.95,r*.24,.004,c?16767628:8825002),s.box(t,e,n+.046,.025,r,.012,ie(o,.8)),s.box(t,e+r*.11,n+.047,i,.025,.014,ie(o,.8)),s.box(t,e-r/2-.032,n+.055,i+.14,.065,.097,o),!a)return;const l=i*.68;for(const h of[-1,1]){const u=t+l*h;s.box(u,e,n+.032,i*.29,r*1.04,.035,a),s.box(u,e-.085,n+.052,i*.24,.025,.018,ie(a,.8))}}function Ry(s,t,e,n,i){for(let r=1;r<=Math.floor(n*5);r++){const o=r*.2;s.box(t.x,o,e,t.w,.013,.015,ie(i,.83));for(let a=-.5+r%2*.12;a<.48;a+=.22)s.box(t.x+a*t.w,o+.086,e,.014,.18,.016,ie(i,.87))}}function Py(s,t,e,n,i){const{x:r,z:o,w:a,d:c}=t,l=a+.22,h=c+.25,u=Math.hypot(l/2,n),f=Math.atan2(n,l/2);s.part("ridge",r,e,o,l,n,h,i),s.box(r,e,o,l+.035,.08,h+.035,ie(i,.64)),s.box(r,e+n,o,.11,.073,h+.045,ie(i,1.12));const d=Math.max(4,Math.ceil(h*5));for(let p=0;p<d;p++){const x=o+(p/(d-1)-.5)*(h-.05),g=ie(i,.87+ge(r,x,p)*.28);for(const m of[-1,1])s.part("box",r+l/4*m,e+n/2+.025,x,u,.045,.048,g,0,0,-m*f)}}function Ly(s,t,e,n){const i=Math.atan2(n,(t.w+.22)/2),r=t.x+t.w*.23,o=t.z-t.d*.1,a=e+n-Math.tan(i)*(r-t.x),c=Math.min(1.02,t.w*.29),l=Math.min(1.16,t.d*.43),h=(u,f,d,p,x,g,m)=>{s.part("box",r+u*Math.cos(i)+d*Math.sin(i),a-u*Math.sin(i)+d*Math.cos(i),o+f,p,x,g,m,0,0,-i)};h(0,0,.092,c,.12,l,4738899),h(0,0,.159,c*.91,.022,l*.92,4487300),h(-c*.23,-l*.23,.173,c*.4,.009,l*.39,8890796),h(0,0,.179,.035,.021,l,12172972),h(0,0,.179,c,.021,.032,12172972)}function Iy(s,t,e,n,i,r){const{x:o,z:a,w:c,d:l}=t,h=a+l/2+.2;for(let u=0;u<4;u++){const f=c*(.94-u*.14),d=e+n*u*.19;s.box(o,d+n*.086,h,f,n*.2,.17,i),s.box(o,d+n*.18,h,f+.075,.05,.224,r)}ra(s,o,e+n*.27,h+.112,.23,.21,r)}function Dy(s,t,e,n,i){const{x:r,z:o,w:a,d:c}=t;s.box(r,e,o,a+.19,.12,c+.19,n),s.box(r,e+.065,o,a-.15,.035,c-.14,13162460);for(const l of[-1,1])s.box(r+l*a/2,e+.09,o,.125,.17,c+.12,ie(n,.86)),s.box(r,e+.09,o+l*c/2,a,.17,.11,ie(n,.86));s.box(r+a*.19,e+.16,o-c*.19,.27,.23,.36,9016464);for(let l=0;l<3;l++)s.box(r+a*.19,e+.19+l*.036,o-c*.19+.186,.19,.013,.018,Vd)}function Uy(s,t,e,n){s.box(t,e,n,.41,.11,.16,Be);for(let i=0;i<3;i++){const r=t+(i-1)*.115;s.part("rock",r,e+.088,n+.011,.16,.15,.13,Wd[i]),s.part("rock",r,e+.142,n+.037,.095,.08,.08,i%2?Lt:11950674)}}function Xd(s,t,e,n=!1){const{x:i,z:r,w:o,d:a}=t,c=bi[e],l=Math.abs(Math.trunc(t.style)),h=r>3,u=h?1:2+ +(e==="canada"&&!n&&l%3===0),f=c.plaster[l%c.plaster.length],d=c.roofs[l%c.roofs.length],p=.43+u*.68+Number(n)*.18,x=r+a/2;s.box(i,.12,r,o+.12,.24,a+.12,ie(f,.81)),s.box(i,p/2,r,o,p,a,f),Ry(s,t,x+.008,e==="canada"?p:.45,f),s.box(i,p-.09,r,o+.11,.11,a+.11,c.trim);for(const E of[-1,1])s.box(i+E*(o/2-.05),p/2,x+.02,.1,p,.08,c.trim);const g=i+o*.42;s.box(g,p*.47,x+.038,.07,p*.92,.04,ie(f,.68)),s.part("tube",g-.033,p*.47,x+.07,.064,p*.94,.064,6918794);for(const E of[.19,.65])s.box(g-.033,p*E,x+.07,.083,.036,.087,It);const m=Math.max(2,Math.floor(o/.6)),y=o/(m+.24),_=e==="croatia"?c.shutter:0;for(let E=0;E<u;E++)for(let T=0;T<m;T++){const C=i+(T-(m-1)/2)*y;if(E===0&&T===Math.floor(m/2)){s.box(C,.42,x+.027,.36,.76,.07,ie(c.trim,.9)),s.box(C,.39,x+.07,.27,.64,.035,n?c.shutter:Gd),s.box(C-.077,.37,x+.094,.046,.037,.02,Lt);continue}const L=.66+E*.66;ra(s,C,L,x+.029,.26,.35,c.trim,_),(T+E+l)%4===0&&Uy(s,C,L-.244,x+.129)}for(const E of[-1,1])for(let T=1;T<=Math.floor(a/.79);T++){const C=r-a/2+(T-.4)*.69;s.box(i+E*o/2,.75,C,.051,.36,.32,c.trim),s.box(i+E*(o/2+.027),.77,C,.019,.255,.217,Vd)}if(!h&&(n||l%3===1)){const E=i-o*.38,T=Math.min(1.34,p-.18);s.box(E,T,x+.23,.041,.047,.47,It),s.box(E,T-.16,x+.34,.08,.26,.27,It),s.box(E,T-.16,x+.34,.086,.2,.21,n?Lt:c.shutter),s.box(E,T-.16,x+.34,.09,.062,.135,$t)}const v=h?.34:e==="europe"?.92+l%2*.17:.56+l%2*.22;if(e==="canada")Dy(s,t,p,d);else{if(Py(s,t,p,v,d),!n&&l%3!==2&&o>=3&&a>=2.5&&Ly(s,t,p,v),e==="europe"&&l%3!==2)Iy(s,t,p,v,f,c.trim);else if(e==="croatia"&&l%3===2){const E=i+o*.23,T=p+v*.49;s.box(E,T,r+a*.35,.5,.31,.48,c.trim),s.part("ridge",E,T+.144,r+a*.35,.59,.25,.57,d),ra(s,E,T,r+a*.35+.247,.18,.19,f,c.shutter)}s.box(i-o*.29,p+v*.57,r-a*.23,.22,.58,.25,ie(f,.82)),s.box(i-o*.29,p+v*.57+.3,r-a*.23,.28,.072,.31,ie(d,.76))}if(n){s.box(i,.25,x+.12,o*.76,.12,.33,c.trim),s.box(i,p-.25,x+.083,o*.56,.17,.08,It);for(let E=-2;E<3;E++)s.box(i+E*o*.071,p-.25,x+.128,o*.04,.045,.04,Lt)}else if(l%3===1&&e!=="canada"){const E=i-o*.19,T=l%2?11887434:5669752;s.part("box",E,.94,x+.21,o*.53,.07,.39,T,.12);for(let C=-2;C<=2;C++)s.part("box",E+C*o*.094,.982,x+.21,o*.035,.012,.39,$t,.12)}}function ky(s,t,e){const{x:n,z:i,w:r,d:o}=t,a=Math.min(r,o);s.part("tube",n,.09,i,a*.96,.18,a*.96,ie(e,.83)),s.part("tube",n,.22,i,a*.78,.23,a*.78,e),s.part("tube",n,.344,i,a*.65,.025,a*.65,4427676),s.part("tube",n,.49,i,.23,.34,.23,ie(e,.86)),s.part("bevel",n,.7,i,.46,.1,.46,e,Math.PI),s.part("tube",n,.758,i,.34,.025,.34,Se),s.part("rock",n,.89,i,.19,.25,.19,8903123);for(let c=0;c<12;c++){const l=c*Math.PI/6;s.part("box",n+Math.cos(l)*a*.354,.35,i+Math.sin(l)*a*.354,a*.04,.025,a*.16,ie(e,1+(c%3-1)*.06),0,-l)}}function Ny(s,{x:t,z:e,w:n,d:i},r){for(const o of[-1,1])s.box(t,.025,e+o*(i/2-.18),n-.2,.05,.12,r),s.box(t+o*(n/2-.18),.025,e,.12,.05,i-.25,r),s.box(t+o*(n/2-.59),.18,e+i*.29,.77,.22,.37,Gd),s.box(t+o*(n/2-.59),.31,e+i*.29,.82,.084,.39,r);s.part("bevel",t,.107,e,1.21,.21,1.21,r),s.box(t,.42,e,.73,.54,.65,ie(r,.8)),s.box(t,.47,e+.336,.31,.18,.028,Lt),s.part("rock",t,.99,e,.62,.74,.53,5798507)}function zy(s,{x:t,z:e,w:n,d:i},r){s.part("bevel",t,.103,e,n*.69,.19,i*.55,ie(r,.81)),s.box(t,.22,e,n*.57,.065,i*.47,14477804);for(let o=0;o<3;o++){const a=.53+o*.21,c=t+(o-1)*.37;s.part("box",c,a/2+.23,e,.24,a,.48,5865619,0,o*.19,.08),s.box(c-.026,a+.23,e+.024,.23,.06,.41,15199981)}}function Fy(s,t,e){const n=bi[e].trim;e==="croatia"?ky(s,t,n):e==="europe"?Ny(s,t,n):zy(s,t,n)}function Ml(s,t,e,n=!1){const{x:i,z:r,w:o,d:a}=t,c=(r>3?3:5)+e%2,l=c*.53+.34,h=13093827;s.box(i,.16,r,o+.18,.31,a+.18,6452084),s.box(i,l/2,r,o*.94,l,a*.92,6720919),s.box(i-o*.29,(l+.33)/2,r,o*.43,l+.33,a*.9,h),s.box(i,l+.04,r,o+.05,.13,a,h),s.box(i+o*.21,l+.16,r-a*.18,o*.35,.29,a*.46,8756895),n&&s.box(i,l+.113,r+a*.16,o*.96,.033,a*.61,14476774);for(let u=0;u<c;u++){const f=.37+u*.53;s.box(i+o*.18,f,r+a*.48,o*.64,.08,a*.18,h),n&&s.box(i+o*.41,f+.054,r+a*.51,o*.17,.033,a*.12,15002600),s.box(i+o*.18,f+.13,r+a*.56,o*.59,.15,.028,9152942);for(let d=-1;d<=1;d++)s.box(i+o*(.12+d*.18),f+.235,r+a*.468,.027,.39,.03,3562086);ra(s,i-o*.31,f+.18,r+a*.46,Math.min(.25,o*.19),.28,h)}}function yl(s,{x:t,z:e},n="open"){const i=n==="open"?vn:7832972,r=n==="frozen"?12112861:n==="closed"?9206129:Se;s.part("bevel",t,.086,e,.75,.17,.64,7897985),s.box(t,.4,e,.31,.68,.31,i),s.part("bevel",t,.765,e,.43,.14,.42,i),s.box(t,.609,e+.183,.43,.13,.14,r),s.part("tube",t+.21,.58,e+.225,.085,.17,.085,ie(i,.73)),s.box(t,.426,e+.162,.191,.201,.027,$t),n==="frozen"?(s.part("rock",t,.847,e+.096,.34,.19,.26,r),s.part("rock",t+.174,.52,e+.239,.11,.34,.1,r),s.part("rock",t-.24,.102,e+.15,.39,.2,.34,15134446)):n==="closed"?(s.box(t,.426,e+.19,.156,.121,.03,Be),s.box(t,.426,e+.212,.103,.026,.015,$t)):(s.box(t,.425,e+.18,.043,.115,.018,vn),s.box(t,.425,e+.19,.115,.043,.018,vn))}function oa(s,t,e,n,i,r){s.part("tube",t,n*.28,e,n*.115,n*.56,n*.115,6510923);for(let o=0;o<3;o++){const a=o*2.4+r,c=t+Math.sin(a)*n*.25,l=e+Math.cos(a)*n*.21;s.part("rock",c,n*(.64+o*.13),l,n*.74,n*.79,n*.68,Wd[o],.3,a),i&&s.part("rock",c-.034,n*(.9+o*.13),l,n*.55,n*.34,n*.48,14410719)}}function bl(s,t,e,n=!1){s.part("tube",t,.16,e,.115,.3,.115,It),s.part("bevel",t,.32,e,.13,.071,.13,n?Lt:8689290),s.part("tube",t,.061,e,.162,.055,.162,9144183)}const on=8230548,Oi=16761700,Me=4410706,Fn=12217414,Ni=8080492,Sl=2110777,df=12807244,Si=12999491,ws=4610132,Qe=Math.PI/2;function pi(s,t,e,n,i,r){s.box(t,e,n,i,.15,.043,Sl);for(const o of[-1,1])s.box(t+i*.23*o,e+.002,n+.027,i*.2,.048,.017,r)}function _s(s,t,e,n){for(const i of[-1,1]){const r=t*.38*i;s.box(r,.203,0,t*.31,.383,e,Me);for(let o=-3;o<=3;o++){const a=o*e*.126;s.box(r,.403,a,t*.32,.048,.077,on),s.part("tube",r+.158*i,.205,a,.13,.047,.13,o%2?n:Me,0,0,Qe)}}}const qd={courier(s){for(const t of[-1,1]){s.box(t*.26,.17,0,.1,.13,.65,Me);for(const e of[-.24,.23])s.part("tube",t*.28,.14,e,.24,.12,.24,It,0,0,Qe);s.part("box",t*.19,.45,-.15,.1,.13,.48,Lt,-.19)}s.part("bevel",0,.35,.07,.49,.32,.67,16412753,.11),s.part("box",0,.57,-.06,.37,.17,.39,$t,.12),pi(s,0,.39,.378,.36,10354687),s.part("box",-.16,.73,-.23,.035,.65,.035,on,-.24),s.part("ridge",-.16,.96,-.36,.06,.21,.31,16736573,0,Math.PI)},clerk(s){for(const t of[-.21,.21])s.box(t,.14,.06,.235,.27,.33,ws),s.box(t,.08,.22,.245,.12,.18,on);s.box(0,.47,0,.62,.46,.42,Si),s.box(0,.83,0,.62,.3,.49,df),pi(s,0,.86,.257,.49,Oi),s.box(-.16,1.022,-.105,.042,.18,.042,It),s.part("ball",-.16,1.113,-.105,.088,.09,.088,Si),s.part("box",0,.485,.34,.41,.465,.065,$t,-.32,0,-.12);for(let t=0;t<3;t++)s.box(-.027,.48+t*.061,.392-t*.023,.235,.018,.014,Fn)},sludge(s){for(const e of[-1,1]){const n=e*.37;s.part("bevel",n,.16,-.02,.26,.3,.97,Me);for(let i=-3;i<=3;i++)s.box(n,.32,i*.124-.035,.244,.048,.072,on);for(const i of[-.32,.27])s.part("tube",n+e*.117,.156,i,.19,.043,.19,ws,0,0,Qe);s.box(n,.386,-.04,.28,.084,.95,Ni)}s.part("bevel",0,.343,0,.68,.31,.95,ws),s.part("box",0,.497,.313,.61,.31,.36,Ni,-.11),s.box(0,.405,.516,.74,.094,.07,Me),pi(s,0,.527,.493,.43,16771216);for(const e of[-.279,.279])s.box(e,.52,.504,.071,.065,.055,12840684);const t=11233664;s.box(0,.47,-.211,.59,.07,.54,It),s.part("tube",0,.688,-.206,.464,.66,.467,t,0,0,Qe);for(const e of[-1,1])s.part("tube",e*.215,.688,-.206,.481,.071,.486,on,0,0,Qe),s.part("tube",e*.333,.688,-.206,.288,.048,.284,Me,0,0,Qe),s.box(e*.34,.47,-.46,.124,.11,.16,Lt);s.part("tube",-.11,.916,-.202,.142,.082,.142,It),s.box(.083,.904,-.2,.165,.03,.164,Lt);for(const e of[.031,.104])s.part("box",e,.923,-.2,.028,.01,.157,ws,0,-.46);s.box(0,.29,-.49,.49,.12,.145,Me);for(const e of[-.163,.163])s.part("tube",e,.275,-.579,.121,.154,.126,Fn,Qe),s.part("tube",e,.275,-.662,.086,.021,.086,It,Qe)},dozer(s){_s(s,1.08,1.19,Fn),s.box(0,.51,0,.68,.47,.83,Fn),s.box(0,.77,-.16,.53,.29,.57,13213792),pi(s,0,.79,.135,.46,Oi),s.box(-.25,.92,-.33,.1,.25,.1,Me),s.part("box",0,.315,.662,1.31,.34,.23,ws,-.14),s.box(0,.18,.799,1.36,.088,.17,on);for(let t=-2;t<3;t++)s.part("box",t*.23,.327,.782,.114,.26,.023,Lt,-.14,0,-.37)},inspector(s){for(const t of[-.176,.176])s.box(t,.17,0,.172,.29,.17,Me),s.box(t,.067,.117,.218,.12,.252,on);s.part("bevel",0,.62,0,.63,.67,.46,Ni),s.box(0,.69,.218,.48,.24,.04,11824263),s.part("ball",0,1.085,0,.456,.438,.425,Me),pi(s,0,1.095,.196,.39,Oi),s.part("bevel",0,1.28,0,.57,.091,.51,Ni),s.box(.35,.786,.254,.119,.34,.14,on),s.part("box",.31,.84,.346,.27,.423,.074,$t,-.14,0,-.2),s.box(.33,1.011,.412,.118,.068,.031,Me)},drone(s){s.part("ball",0,.35,0,.66,.35,.64,11894879),s.part("bevel",0,.493,0,.46,.17,.46,It);for(const t of[-1,1])s.box(t*.37,.373,0,.43,.079,.13,Me),s.part("tube",t*.56,.411,0,.46,.17,.46,11637102),s.part("tube",t*.56,.505,0,.35,.034,.35,Me);s.box(0,.106,0,.37,.213,.37,Ni),pi(s,0,.347,.32,.32,Oi)},replicator(s){_s(s,1.17,1.2,Ni),s.box(0,.795,0,1.19,1.01,1.05,Ni),s.box(0,1.295,0,1.24,.19,1.11,11568011),s.box(0,.81,.546,.79,.733,.11,Me),s.box(0,.78,.612,.604,.513,.032,15773548),s.box(0,.82,.64,.48,.393,.02,Sl),s.part("rock",0,.82,.666,.258,.253,.13,Oi,0,0,.35);for(const t of[-1,1])for(let e=-1;e<=1;e++)s.box(t*.607,.89,e*.229,.031,.45,.092,Lt)},permit(s){_s(s,1.55,1.45,Si),s.box(0,.77,0,1.41,.89,1.36,Si),s.box(0,1.27,0,1.54,.28,1.43,$t),s.box(-.35,1.66,-.36,.55,.81,.52,df),pi(s,0,1.072,.707,1.075,Lt);for(let t=-2;t<=2;t++)s.box(t*.189,.66,.711,.089,.29,.041,9324346)},fund(s){_s(s,1.72,1.59,Fn),s.part("bevel",0,1.02,0,1.65,1.25,1.55,6249335,0,Math.PI/8),s.part("bevel",0,1.64,0,1.82,.12,1.65,11375493,0,Math.PI/8),s.part("tube",0,1.76,0,1.34,.18,1.25,Lt),s.part("tube",0,1.868,0,.93,.058,.89,13205826),s.part("rock",0,2,0,.63,.32,.6,Oi),s.part("bevel",0,1.05,.72,.88,.22,.88,Me,Qe)},market(s){_s(s,2.04,1.79,10572099),s.box(0,.53,0,1.77,.44,1.63,Be),s.box(0,1.27,-.08,1.66,1.3,1.37,12366498),s.box(0,1.96,-.09,1.77,.19,1.44,Be),s.part("ridge",0,2.045,-.1,1.84,.31,1.56,10175289,0,Qe);for(const t of[-1,1])s.box(t*.64,1.3,.643,.19,1.24,.24,$t),s.box(t*.86,.79,.31,.24,.38,1,Fn);pi(s,0,1.713,.633,.91,16745301),s.part("bevel",0,1.06,.613,.68,.46,.14,It),s.box(0,1.06,.696,.52,.32,.036,vn);for(const t of[-.15,0,.15])s.box(t,1.06,.722,.079,.22,.024,Se)},developer(s){_s(s,1.55,1.65,Me),s.box(0,.53,0,1.32,.34,1.51,It),s.part("bevel",-.19,.91,-.16,1.13,.57,.92,Lt),s.box(-.2,1.105,.31,.75,.21,.057,Sl),s.box(-.45,1.11,.345,.09,.092,.029,Se),s.box(.52,.84,-.39,.43,.42,.78,Fn),s.part("tube",0,1.22,0,.58,.17,.58,Me),s.part("bevel",0,1.34,0,.46,.25,.45,Lt);for(const t of[-.44,0,.44])s.part("box",t,.56,.767,.16,.17,.04,Lt,0,0,-.38)}};function Oy(s){s.part("box",-.35,2.021,.24,.23,.22,1.32,Fn,-.23),s.part("tube",-.35,1.817,.852,.137,.33,.137,Me),s.box(-.35,1.62,.852,.47,.17,.49,It),s.box(-.35,1.545,.852,.43,.057,.47,Si)}function By(s){s.part("tube",0,0,0,.68,.095,.68,Fn,Qe),s.part("tube",0,0,.07,.22,.134,.22,Oi,Qe);for(let t=0;t<4;t++)s.part("box",0,0,.058,.65,.041,.063,$t,0,0,t*Math.PI/4)}function Hy(s){s.box(0,1.4,.8,.28,.72,.29,Me),s.box(0,1.06,.98,1.2,.35,.61,Si),s.box(0,.877,.98,1.26,.069,.62,7880252);for(let t=-2;t<=2;t++)s.part("box",t*.22,1.06,1.293,.113,.26,.021,Lt,0,0,-.38)}function Vy(s){s.box(0,.098,.49,.23,.073,1.08,Lt),s.box(0,-.098,.49,.23,.073,1.08,Lt);for(let t=0;t<4;t++)s.part("box",0,0,t*.25+.095,.19,.055,.31,Fn,.58*(t%2?-1:1));s.part("tube",0,0,.99,.25,.28,.25,Me,0,0,Qe)}function Gy(s){s.box(0,-.5,0,.029,1,.029,It)}function Wy(s){s.part("bevel",0,-.052,0,.25,.12,.24,Lt);for(const t of[-.076,.076])s.part("box",t,-.16,.015,.056,.17,.095,Me,0,0,t*-4.8)}const Xy={planter(s){s.box(0,.19,0,.82,.37,.77,12154710),s.box(0,.377,0,.91,.104,.85,14194018),s.box(0,.432,0,.73,.028,.65,7689795);for(const[t,e,n]of[[-.22,.15,.27],[.21,.09,.38],[.03,-.19,.45]])s.part("rock",t,.48+n*.37,e,.35,n,.34,7382123,.32,t*4),s.part("rock",t,.53+n*.66,e,.13,.14,.12,n>.4?Lt:Si)},barrier(s){s.box(0,.11,0,.94,.22,.85,ws),s.box(0,.4,0,.88,.48,.34,6712675),s.box(0,.64,0,.91,.075,.37,on);for(const t of[-1,1]){s.box(0,.46,t*.179,.81,.253,.042,Me);for(let e=-1;e<2;e++)s.part("box",e*.25,.457,t*.207,.116,.248,.028,Lt,0,0,-.37)}},sprinkler(s){s.part("bevel",0,.1,0,.76,.2,.76,Me),s.part("tube",0,.348,0,.22,.48,.22,vn),s.part("bevel",0,.575,0,.42,.16,.33,Se),s.box(0,.553,0,.59,.08,.115,It),s.box(0,.59,0,.61,.061,.14,vn)},tap:s=>yl(s,{x:0,z:0})},pf=[{coat:8214890,scarf:15776872,skin:10447697,hair:3156529},{coat:3767669,scarf:15783594,skin:14130293,hair:6179127},{coat:10904647,scarf:7911353,skin:8869448,hair:2959657}];function qy(s,t){const{coat:e,scarf:n,skin:i,hair:r}=pf[t%pf.length];s.box(0,.61,.06,.85,.82,.1,It),s.box(0,.61,.12,.73,.72,.04,16764784),s.part("bevel",0,.395,.17,.48,.29,.14,e),s.part("tube",0,.52,.19,.29,.08,.17,n),s.part("ball",0,.676,.21,.337,.34,.2,i),s.part("ball",0,.785,.18,.35,.19,.22,r);for(const o of[-1,1])s.box(o*.065,.668,.304,.04,.037,.021,It),s.box(o*.325,.61,.18,.071,.73,.08,Be),s.part("ball",o*.21,.34,.29,.109,.097,.12,i);s.box(0,.252,.2,.93,.087,.38,$t),s.box(0,.014,.52,.87,.018,.43,e),s.box(0,.025,.67,.7,.005,.038,Lt)}function Yy(s){s.box(0,.45,0,1.35,.21,2.55,Me),s.box(0,.81,.699,1.3,.65,1.23,vn),s.box(0,1.16,.55,1.21,.47,.85,3509680),s.part("box",0,1.197,.98,1.058,.323,.06,It,-.21),s.box(0,1.174,-.53,1.29,1.33,1.47,$t),s.box(0,1.81,-.54,1.455,.124,1.51,14734520),s.box(.649,1.176,-.27,.029,1.12,.86,It),s.box(.683,1.192,-1.087,.086,1.23,.39,$t),s.box(.728,.93,-1.08,.036,.28,.386,vn),s.box(-.706,1.174,-.53,.081,1.3,1.47,$t),s.box(-.751,.93,-.525,.037,.28,1.481,vn),s.box(-.756,1.292,-.55,.031,.103,.756,on),s.box(0,1.884,-.045,.54,.061,.19,Me),s.part("bevel",0,1.946,-.045,.45,.104,.142,Lt),s.box(0,.927,-1.275,1.359,.25,.041,vn),s.box(0,1.342,-1.281,.034,.652,.047,on);for(const t of[-1,1])s.box(t*.66,1.179,.649,.031,.26,.42,It),s.box(t*.66,.842,.65,.03,.038,.155,on),s.box(t*.452,.727,1.321,.239,.13,.054,Lt),s.box(t*.53,.71,-1.287,.156,.11,.065,Si);s.box(0,.638,1.335,.451,.093,.045,Me)}function $y(s){s.box(.693,1.174,-.344,.089,1.211,1.104,$t),s.box(.743,.93,-.344,.037,.28,1.104,vn),s.box(.744,1.291,-.35,.029,.103,.59,on),s.box(.763,1.291,-.105,.034,.103,.09,It)}function jy(s){s.part("tube",0,0,0,.53,.22,.53,It,0,0,Qe);for(const t of[-1,1]){s.part("tube",.119*t,0,0,.28,.043,.28,on,0,0,Qe);for(let e=0;e<3;e++)s.part("box",.143*t,0,0,.02,.23,.025,Me,e*Math.PI/3)}}const wl=Math.PI*2,lr=4,oc=80,ac=2,cc=.76,Io=.5,mf=3.72,gf=2697003,xf=[4539473,7826274,9536633,10851713],Zy=new ke({vertexColors:!0,side:en});function Ky(){const s=[],t=[],e=new Ut;function n(c,l){s.push(c,0,l),t.push(e.r,e.g,e.b)}function i(c,l,h,u,f,d,p){e.setHex(p);const x=Math.hypot(h-c,u-l),g=(u-l)/x,m=(c-h)/x;n(c+f*g,l+f*m),n(c-f*g,l-f*m),n(h+d*g,u+d*m),n(h+d*g,u+d*m),n(c-f*g,l-f*m),n(h-d*g,u-d*m)}let r=41;const o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<10;c++){const l=wl*(c+.45*o())/10;let h=Math.cos(l)*.1,u=Math.sin(l)*.1;for(let f=0;f<4;f++){const d=l+(o()-.5)*.88,p=.34+o()*.36,x=h+Math.cos(d)*p,g=u+Math.sin(d)*p,m=.074*(1-f/5);if(i(h+.023,u+.032,x+.023,g+.032,m*1.25,f===3?0:m,11507590),i(h,u,x,g,m,f===3?0:m*.83,gf),f===1||f===2){const y=d+(c%2?1:-1)*(.5+o()*.58);i(x,g,x+Math.cos(y)*(.35+o()*.38),g+Math.sin(y)*.57,m*.72,0,gf)}h=x,u=g}}const a=new Re;return a.setAttribute("position",new ee(s,3)),a.setAttribute("color",new ee(t,3)),a}function Jy(s){s.part("bevel",0,.04,0,1.58,.43,2.32,2702140),s.part("bevel",0,.29,.14,1.23,.36,1.92,5727310),s.part("bevel",0,.44,.26,.94,.19,1.13,9016954),s.part("bevel",0,.36,.91,.81,.19,.64,2975088,-.18),s.box(0,.153,1.15,.54,.12,.125,12580335),s.box(0,-.16,-.12,1.06,.18,1.31,3746864),s.box(0,-.247,-.12,.62,.025,.94,16761947);for(const o of[-1,1]){const a=o*.27;s.box(a,.523,.04,.09,.028,.68,7701638),s.part("box",o*.44,.36,-.88,.12,.45,.36,9016954,-.46,0,o*.31),s.box(o*.55,.219,-1.059,.19,.13,.09,16740424);for(const c of[-.79,.78]){const l=o*1.33;s.part("box",o*.89,.16,c*.84,.9,.18,.32,5727310,0,c*o*.34),s.part("bevel",l,.16,c,1.03,.25,1.04,2702140),s.part("tube",l,.306,c,.913,.097,.913,7701638),s.part("tube",l,.364,c,.692,.034,.692,1780781);for(const h of[-.54,.54])s.part("box",l,.39,c,.67,.03,.115,5729129,0,h);s.part("tube",l,.435,c,.176,.067,.176,5727310),s.part("box",l+o*.38,.304,c,.14,.078,.32,16163651)}}}function Ms(s,t,e){const n=new sn(s,t,e);return n.count=0,n.instanceMatrix.setUsage(De),n.frustumCulled=!1,n}function Qy(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class t2{group=new Ce;brush=new Qt;color=new Ut;drone=(()=>{const t=we(Jy);return Ms(t.geometry,t.material,ac)})();scar=Ms(Ky(),Zy,lr);ring=Ms($s(.92,1,44),new ke({transparent:!0,opacity:.8,depthWrite:!1}),lr);hull=(()=>{const t=we(qd.courier);return Ms(t.geometry,t.material,ac*5)})();rocks=Ms(new Vr(.63,0),new Gs({flatShading:!0}),oc);smoke=Ms(new Vr(.62,0),new Gs({transparent:!0,opacity:.36,depthWrite:!1}),lr*12);batches=[this.drone,this.scar,this.ring,this.hull,this.rocks,this.smoke];hits=Array.from({length:lr},()=>({x:0,z:0,age:99,angle:0,detail:1}));chips=Array.from({length:oc},Qy);serial=0;cursor=0;constructor(){this.batches.forEach((t,e)=>{t.name=["airdrop-carriers","cracks","shock-ring","falling-couriers","rubble","dust"][e]}),this.group.add(...this.batches),this.ring.renderOrder=3,this.smoke.renderOrder=4,this.group.visible=!1}clear(){for(const t of this.hits)t.age=99;for(const t of this.chips)t.age=99;this.group.visible=!1;for(const t of this.batches)t.count=0}put(t,e,n,i,r,o,a,c=0,l=0,h){this.brush.position.set(e,n,i),this.brush.rotation.set(l,c,l*.61),this.brush.scale.set(r,o,a),this.brush.updateMatrix();const u=t.count++;t.setMatrixAt(u,this.brush.matrix),h!==void 0&&t.setColorAt(u,this.color.setHex(h))}land(t,e,n){const i=this.hits[this.serial++%lr];if(i.x=t.x,i.z=t.z,i.age=0,i.angle=this.serial*2.39,i.detail=n,e)return;let r=this.serial*149+733>>>0;const o=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,a=Math.round(9+20*n);for(let c=0;c<a;c++){const l=this.chips[this.cursor++%oc],h=wl*(c+o())/a,u=1.3+o()*2.9,f=.14+o()*.68;l.x=t.x+Math.cos(h)*f,l.z=t.z+Math.sin(h)*f,l.y=.09,l.vx=Math.cos(h)*u,l.vz=Math.sin(h)*u,l.vy=2.2+o()*4.6,l.age=0,l.spin=3+o()*8,l.size=.09+o()*.18,l.tint=xf[c%xf.length]}}draw(t,e,n,i,r){if(!this.group.visible&&!t?.length&&!e.some(a=>a.kind==="airdrop"))return;for(const a of this.batches)a.count=0;const o=Math.min(n,.1);for(const a of this.hits)a.age+=n;for(const a of e)a.kind==="airdrop"&&this.land(a.at,i,r);if(t)for(let a=0;a<Math.min(t.length,ac);a++){const c=t[a],l=1-Dn.clamp(c.remaining/c.duration,0,1),h=c.id%2?1:-1,u=i?0:(l-Io)*13.2,f=i?0:Dn.smoothstep(l,.84,1),d=h*Math.PI*.43,p=Math.sin(d),x=Math.cos(d),g=mf+f*1.35,m=i?0:Math.sin(l*Math.PI*2)*.075;if(this.put(this.drone,c.x+p*(u+f*2.6),g,c.z+x*(u+f*2.6),1,1,1,d,m),!i&&l>=Io){const y=(l-Io)/(1-Io),_=1-(1-y)**2;for(let v=0;v<5;v++){const E=c.sites[v];if(!E)continue;const T=Math.atan2(c.x-E.x,c.z-E.z),C=(v-2)*.245,L=(mf-.64)*(1-y*y);this.put(this.hull,Dn.lerp(c.x+x*C,E.x,_),L+.027,Dn.lerp(c.z-p*C,E.z,_),cc,cc,cc,T)}}}for(const a of this.hits){if(a.age>=8)continue;const c=Math.min(1,8-a.age);if(this.put(this.scar,a.x,.048,a.z,c,1,c,a.angle),!i){if(a.age<.35){const l=a.age/.35,h=.56+2.55*(1-(1-l)**2);this.put(this.ring,a.x,.078,a.z,h,1,h,0,0,12627342)}if(a.age<.68){const l=a.age/.68,h=4+Math.floor(a.detail*8);for(let u=0;u<h;u++){const f=a.angle+wl*u/h,d=.48+1.62*(1-(1-l)**2),p=(.24+Math.sin(l*Math.PI)*.44)*(1-l*l);this.put(this.smoke,a.x+Math.cos(f)*d,.13+l*.6,a.z+Math.sin(f)*d,p*1.7,p,p*1.33,f,l*.75,13285797)}}}}for(const a of this.chips){if(a.age>=2.15)continue;if(i){a.age=99;continue}a.age+=n,a.vy-=13.8*o,a.x+=a.vx*o,a.z+=a.vz*o,a.y+=a.vy*o;const c=a.size*.34+.035;a.y<=c&&(a.y=c,a.vy=a.vy<-.7?-a.vy*.44:0,a.vx*=.66,a.vz*=.66,a.spin*=.82);const l=a.size*Math.min(1,Math.max(0,(2.15-a.age)*3));this.put(this.rocks,a.x,a.y,a.z,l*1.7,l*.79,l*1.15,a.age*a.spin*.64,a.age*a.spin,a.tint)}this.group.visible=!1;for(const a of this.batches)a.count&&(this.group.visible=!0,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0))}}const Es=2443603,lc=11358795,ys=4549486,vf=4085075,e2=4281688,Do=16761447,Yd=12,$d=12,Nn=new Qt;function n2(){const s=new Cd;s.moveTo(-1.37,-2.96),s.lineTo(1.37,-2.96),s.lineTo(1.87,-2.28),s.lineTo(1.95,1.66),s.lineTo(1.54,3.42),s.lineTo(-1.54,3.42),s.lineTo(-1.95,1.66),s.lineTo(-1.87,-2.28),s.closePath();const t=new eh(s,{depth:.63,bevelEnabled:!0,bevelSize:.11,bevelThickness:.095,bevelSegments:1,steps:1,curveSegments:1});return t.rotateX(-Math.PI/2),t.translate(0,-.5,.04),new de(t,new Gs({color:Es,flatShading:!0}))}function i2(){const s=new Ce;s.name="clanker-landing-craft",s.visible=!1;const t=new Ce;s.add(t,n2()),t.add(we(h=>{h.box(0,.2,.1,3.45,.25,6.05,vf),h.box(0,.35,-2.25,3.74,.32,1.22,ys);for(const u of[-1,1]){h.box(u*1.78,.48,.12,.29,.58,5.34,ys),h.box(u*1.93,.31,.12,.08,.13,5.05,lc),h.box(u*1.77,.8,.13,.23,.12,5.3,ie(ys,1.18));for(const f of[-1.6,-.25,1.08,2.26])h.box(u*1.93,.52,f,.11,.38,.18,Es),h.box(u*1.98,.65,f,.04,.095,.13,ie(ys,1.26));for(const f of[-.62,.45,1.53])h.box(u*1.21,.339,f,.48,.014,.85,e2),h.box(u*1.47,.347,f,.047,.018,.73,Lt);h.box(u*1.45,.6,2.84,.27,.47,.38,Es),h.part("tube",u*1.46,.89,2.88,.19,.14,.19,Do),h.part("tube",u*1.2,.56,-2.52,.22,.35,.22,It)}h.part("bevel",-.63,.96,-2.06,1.43,1.31,1.36,ie(ys,1.18),0,.11),h.box(-.56,1.18,-1.42,.99,.31,.065,It),h.box(-.56,1.225,-1.375,.87,.149,.022,9288636),h.box(-.54,1.3,-1.37,.04,.36,.03,Es),h.box(-.66,1.59,-2.07,1.5,.12,1.43,lc),h.box(-.71,1.66,-2.11,.86,.019,.36,$t),h.part("tube",1.08,.98,-2.51,.38,1.13,.38,Es),h.part("tube",1.08,1.58,-2.51,.46,.16,.46,It),h.part("tube",-.45,1.96,-2.03,.06,.66,.06,It),h.box(-.45,2.24,-2.03,.62,.056,.086,Do),h.box(1.03,.43,-1.86,.75,.36,.66,yi),h.box(1.03,.61,-1.86,.61,.029,.42,Lt),h.box(0,.334,2.52,2.55,.018,.18,Lt);for(let u=0;u<7;u++)h.part("box",(u-3)*.35,.351,2.535,.16,.012,.24,It,0,-.49)}));const e=new Ce;e.position.set(0,.31,2.32),e.name="landing-ramp",e.add(we(h=>{h.box(0,.012,1.26,2.87,.17,2.55,Es),h.box(0,.111,1.24,2.5,.04,2.35,vf);for(const u of[-1.3,1.3])h.box(u,.14,1.25,.19,.08,2.52,Do);for(let u=0;u<9;u++)h.box(0,.143,.29+u*.235,2.43,.028,.072,ys);h.box(0,.14,2.41,2.62,.068,.18,lc);for(let u=0;u<5;u++)h.part("box",(u-2)*.49,.18,2.4,.21,.019,.185,Do,0,-.48)})),t.add(e);const n=we(h=>{h.box(-.165,.13,.009,.16,.22,.33,It),h.box(.165,.13,.009,.16,.22,.33,It),h.part("bevel",0,.39,0,.52,.42,.42,10659737,0,Math.PI*.25),h.box(0,.46,.207,.36,.132,.07,It);for(const u of[-.09,.09])h.box(u,.46,.257,.075,.063,.035,16749178);h.box(0,.62,-.03,.26,.08,.26,yi)}),i=new sn(n.geometry,n.material,Yd);i.name="landing-craft-clankers",i.instanceMatrix.setUsage(De),i.frustumCulled=!1,t.add(i);const r=new de(new Zi(.135,8,6),new ke({color:16762476}));r.position.set(-.43,2.28,-2.035),t.add(r);const o=new de(new Zi(.13,10,6),new ke({color:16773324}));o.position.set(-.74,1.7,-1.32),t.add(o);const a=new Re;a.setAttribute("position",new ee([-.13,0,0,.13,0,0,-2.13,0,6.7,2.13,0,6.7],3)),a.setAttribute("uv",new ee([0,0,1,0,0,1,1,1],2)),a.setIndex([0,2,1,1,2,3]);const c=new de(a,new nn({uniforms:{glow:{value:.19}},transparent:!0,depthWrite:!1,side:en,vertexShader:`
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
        }`}));c.name="landing-approach-light",c.position.set(-.5,.052,3.06),s.add(c);const l=new sn(new _n(1,1),new ke({color:12838873,opacity:.26,depthWrite:!1,transparent:!0,side:en}),$d);return l.name="landing-craft-wake",l.instanceMatrix.setUsage(De),l.frustumCulled=!1,s.add(l),{root:s,frame:t,ramp:e,cargo:i,wake:l,warningLamp:r,beam:c}}class s2{group=new Ce;models=Array.from({length:qf},i2);constructor(){this.group.name="landing-fleet",this.group.visible=!1,this.group.add(...this.models.map(t=>t.root))}draw(t,e,n,i){this.group.visible=t.length>0;for(let r=0;r<this.models.length;r++){const o=this.models[r],a=t[r];if(o.root.visible=!!a,!a)continue;o.root.position.set(a.x,0,a.z),o.root.rotation.y=a.berth.yaw;const c=a.phase==="approach"||a.phase==="depart";o.frame.position.y=c&&!n?Math.sin(e*2.9+r*.71)*.04:0,o.frame.rotation.z=c&&!n?Math.cos(e*1.9+r)*.017:0,o.ramp.rotation.x=-1.37+a.ramp*1.43,o.warningLamp.scale.setScalar(n?1:.92+.16*Math.sin(e*4.1+r)),o.beam.visible=a.phase==="approach"||a.phase==="ramp",o.beam.rotation.y=n?0:Math.sin(e*1.28+r*.7)*.22,o.beam.material.uniforms.glow.value=i>=.5?.24:.17;const l=Math.min(Yd,a.cargo.length-a.unloaded);o.cargo.count=l;for(let f=0;f<l;f++){const d=a.cargo[a.unloaded+f],p=f%3,x=Math.floor(f/3),g=d.escort?.86:1,m=n||a.phase!=="unload"?0:Math.sin(e*13+f*1.87)*.053,y=a.phase==="unload"?a.crossing:0,_=x===0;Nn.position.set((p-1)*.86,.33+Math.abs(m)-(_?.23*y:0),1.88-x*.86+y*(_?2.98:.69)),Nn.rotation.set(m*.61,(p-1)*.14+m,0),Nn.scale.set(g,g,g),Nn.updateMatrix(),o.cargo.setMatrixAt(f,Nn.matrix)}o.cargo.instanceMatrix.needsUpdate=!0;const u=!n&&a.wake>.018?i>=.8?$d:i>=.5?8:4:0;o.wake.count=u;for(let f=0;f<u;f++){const d=f%2?1:-1,p=Math.floor(f/2),x=(e*1.35+r*.5)%1+p,g=a.phase==="depart"?1:-1;Nn.position.set(d*(.86+x*.55),-.15,g*(3.3+x*.83)),Nn.rotation.set(-Math.PI/2,0,d*(.37+x*.038)*g),Nn.scale.set(.08+.07*a.wake,(1.75-p*.15)*(.5+a.wake),1),Nn.updateMatrix(),o.wake.setMatrixAt(f,Nn.matrix)}o.wake.instanceMatrix.needsUpdate=!0}}}const hr=4;class r2{group=new Ce;matrix=new Qt;box=new ai(1,1,1);warming=new Ut(16756323);ready=new Ut(16770728);rail=this.batch(this.box,6497829,Jo*hr);charge=this.batch(this.box,16756323,Jo*hr);trail=this.batch(this.box,16737595,Ko);core=this.batch(new Zi(1,8,6),16773036,Ko);constructor(){this.group.name="Machine pressure patterns",this.group.visible=!1}batch(t,e,n){const i=new sn(t,new ke({color:e}),n);return i.instanceMatrix.setUsage(De),i.count=0,i.frustumCulled=!1,this.group.add(i),i}draw(t,e,n){const i=t.find(a=>a.hp>0&&a.threat),r=i?.threat,o=e?.length??0;if(this.group.visible=!!r||o>0,this.rail.count=this.charge.count=0,this.core.count=this.trail.count=o,r){const a=n?.85:1-i.windup/r.duration;this.charge.material.color.copy(i.windup<=Yf?this.ready:this.warming);for(const{dx:c,dz:l,length:h}of r.rays){const u=h-.42;if(u<.16)continue;const f=Math.atan2(c,l);for(let d=0;d<hr;d++){const p=.42+u*(d+.44)/hr,x=r.from.x+c*p,g=r.from.z+l*p,m=u*.81/hr,y=.12+.09*a;this.place(this.rail,this.rail.count++,x,.081,g,y,m,f,.018),this.place(this.charge,this.charge.count++,x,.098,g,y*.52,m*.96,f,.016)}}this.rail.instanceMatrix.needsUpdate=this.charge.instanceMatrix.needsUpdate=!0}for(let a=0;a<o;a++){const{x:c,z:l,dx:h,dz:u}=e[a],f=Math.atan2(h,u);this.place(this.trail,a,c-h*.24,.23,l-u*.24,.16,n?.3:.53,f,.065),this.place(this.core,a,c,.27,l,.13,.2,f,.11)}o&&(this.core.instanceMatrix.needsUpdate=this.trail.instanceMatrix.needsUpdate=!0)}hide(){this.group.visible=!1}place(t,e,n,i,r,o,a,c,l){this.matrix.position.set(n,i,r),this.matrix.rotation.y=c,this.matrix.scale.set(o,l,a),this.matrix.updateMatrix(),t.setMatrixAt(e,this.matrix.matrix)}}const tn=1060421,Xi=2639964,aa=1596562,ca=2264256,_f=931141,la=16354100,hc=9287613,Ts=8060913,oe=Math.PI/2,jd=-.398,Zd=.87,Kd=.525,Jd={narrow:.575,triple:.41,wide:.325,rotary:.425,hammer:.365},o2=[0,.19,-.19],a2=[0,.12,-.12,.24,-.24],vi={side:.3,height:.565,back:.545};function sh(s){const t=s.aim.x-s.x,e=s.aim.z-s.z;return Math.hypot(t,e)>.03?Math.atan2(t,e):Math.PI}function Qd(s){const t=s.glideVelocity;return s.gliding&&Math.hypot(t.x,t.z)>.16?Math.atan2(t.x,t.z):sh(s)}function uc(s,t,e){const n=sh(s),i=Math.sin(n),r=Math.cos(n);let o=jd;e!==void 0&&(s.nozzle==="triple"&&(o+=o2[e]??0),s.nozzle==="wide"&&(o+=a2[e]??0),s.nozzle==="rotary"&&(o+=e?-.108:.108));const a=Kd+Jd[s.nozzle];return t.set(s.x+i*a+r*o,Zd,s.z+r*a-i*o)}function c2(s){s.part("bevel",0,.685,0,.62,.31,.52,Xi),s.part("bevel",0,.77,0,.65,.11,.56,Lt),s.part("bevel",0,.95,0,.753,.39,.65,tn,.08),s.part("bevel",0,1.07,.02,.733,.37,.698,aa,.14),s.part("bevel",0,1.145,.055,.641,.31,.63,$t,.12),s.part("bevel",0,1.23,.075,.527,.25,.584,_f,.18),s.part("bevel",0,1.263,.084,.462,.228,.528,1341832,.18),s.part("box",0,1.278,.31,.354,.052,.082,Ts,.3),s.part("box",-.089,1.375,.077,.057,.019,.235,Ts,.18,.2),s.part("bevel",0,1.303,-.162,.49,.176,.245,$t,-.19),s.box(0,1.399,-.165,.113,.041,.211,la),s.box(0,.965,.343,.29,.15,.087,Xi);for(const t of[-1,1]){const e=t*.44;s.part("tube",e,.969,0,.344,.263,.344,Xi,0,0,oe),s.part("bevel",e,1.034,-.013,.477,.232,.557,tn,.12,0,-t*.12),s.part("bevel",e,1.129,-.018,.468,.213,.548,la,.125,0,-t*.12),s.part("bevel",e,1.178,.003,.418,.184,.455,Lt,.125,0,-t*.12),s.part("box",e,1.273,-.007,.105,.024,.343,$t,.125,0,-t*.12),s.box(t*.225,.988,.305,.113,.069,.082,Ts),s.part("box",t*.185,.965,-.288,.26,.42,.24,Xi,-.18),s.part("bevel",t*.185,1.03,-.328,.285,.45,.261,ca,-.18),s.part("bevel",t*.185,1.188,-.358,.296,.059,.284,$t,-.18),s.part("bevel",t*.185,1.259,-.367,.196,.052,.194,tn,-.18),s.part("box",t*.183,1.039,-.465,.114,.154,.029,Se,-.18)}s.part("tube",.412,.842,.269,.34,.47,.34,tn,oe),s.part("bevel",.412,.842,.368,.403,.243,.403,ca,oe),s.part("tube",.412,.842,.518,.405,.102,.405,$t,oe),s.part("tube",.412,.842,.589,.36,.079,.36,_f,oe),s.part("tube",.412,.842,.64,.251,.039,.251,Ts,oe),s.part("tube",.412,.842,.67,.124,.04,.124,aa,oe);for(const t of[.255,.335,.415])s.box(.412,1.022,t,.204,.068,.035,Ts)}function l2(s){s.part("bevel",0,.542,0,.68,.26,.495,tn);for(const t of[-1,1]){const e=vi.side*t,n=vi.height;s.part("box",e,n,-.14,.244,.248,.37,Xi),s.part("bevel",e,n,-.288,.311,.285,.311,aa,oe),s.part("tube",e,n,-.4,.299,.099,.299,$t,oe),s.part("tube",e,n,-.473,.28,.115,.28,tn,oe),s.part("tube",e,n,-.545+.011,.193,.04,.193,Se,oe)}}function Mf(s){s.part("bevel",0,-.082,0,.239,.217,.216,Xi),s.part("tube",0,-.181,.063,.214,.251,.214,tn,0,0,oe),s.part("bevel",0,-.233,-.008,.302,.206,.287,aa,-.14),s.part("box",0,-.208,.107,.195,.137,.08,Lt,-.14),s.part("bevel",0,-.393,.063,.37,.102,.502,tn),s.part("bevel",0,-.33,.098,.355,.134,.468,ca,.066),s.part("bevel",0,-.34,.227,.33,.12,.281,$t,.15)}function h2(s){s.part("tube",0,0,-.296,.322,.507,.322,tn,oe),s.part("bevel",0,0,-.227,.343,.355,.343,ca,oe),s.part("tube",0,0,-.079,.298,.088,.298,Lt,oe),s.box(0,.163,-.218,.093,.07,.287,Se),s.part("tube",0,0,-.017,.28,.105,.28,Xi,oe)}function u2(s,t){const e=Jd[s];switch(s){case"narrow":t.part("bevel",0,0,.199,.234,.376,.234,hc,oe),t.part("tube",0,0,.411,.118,.29,.118,tn,oe),t.part("tube",0,0,e-.084,.172,.11,.172,Lt,oe),t.part("tube",0,0,e-.018,.136,.036,.136,Se,oe);break;case"triple":t.box(0,0,.106,.54,.192,.158,la);for(const n of[-1,0,1]){const i=n*.19;t.part("tube",i,0,.269,.131,.269,.131,tn,oe),t.part("tube",i,0,.34,.156,.081,.156,$t,oe),t.part("tube",i,0,e-.018,.125,.036,.125,Se,oe)}break;case"wide":t.part("bevel",0,0,.13,.573,.24,.196,$t,-oe),t.box(0,0,.25,.606,.125,.123,tn),t.box(0,0,e-.022,.548,.063,.044,Se);for(const n of[-1,1])t.box(n*.286,0,.259,.055,.152,.14,Lt);break;case"rotary":t.part("tube",0,0,.116,.478,.192,.478,tn,oe),t.part("tube",0,0,.212,.413,.116,.413,Lt,oe);for(const n of[-1,1]){const i=n*.108;t.part("tube",i,0,.306,.184,.192,.184,hc,oe),t.part("tube",i,0,e-.038,.161,.076,.161,Ts,oe)}break;case"hammer":t.part("bevel",0,0,.129,.443,.322,.443,tn,-oe),t.part("tube",0,0,.225,.485,.194,.485,la,oe),t.part("tube",0,0,.324,.41,.052,.41,tn,oe),t.part("tube",0,0,e-.016,.328,.032,.328,Se,oe);for(const n of[-1,1])t.box(n*.236,0,.17,.066,.148,.33,hc)}}class f2{group=new Ce;upper=we(c2);lower=we(l2);boots=[we(Mf),we(Mf)];arm=we(h2);heads=ni.map(t=>we(e=>u2(t,e)));mount=new Ce;constructor(){this.group.name="Breakwater • municipal response rig",this.lower.name="Vector drive",this.upper.name="Pilot cab and pulse unit",this.mount.name="Pressure arm",this.group.add(this.upper,this.lower,this.mount),this.lower.add(...this.boots),this.mount.add(this.arm,...this.heads),this.mount.position.set(jd,Zd,Kd),this.heads.forEach((t,e)=>{t.name=ni[e],t.visible=e===0})}pose(t,e,n,i){const r=!i&&t.gliding,o=r?Math.min(1,Math.hypot(t.glideVelocity.x,t.glideVelocity.z)/Ds):0,a=n||r?0:e,c=r&&!n?.185*o:0,l=r?Qd(t)-this.group.rotation.y:0;this.lower.rotation.y=l,this.upper.rotation.set(c*Math.cos(l),0,-c*Math.sin(l)+.035*a),this.upper.position.set(0,Math.abs(a)*.048,0);for(let h=0;h<2;h++){const u=h?1:-1,f=this.boots[h];f.position.set(u*.203,.448+Math.max(0,a*u)*.093,r?-.14*o-u*.085:0),f.rotation.x=a*u*.46+c}for(let h=0;h<this.heads.length;h++)this.heads[h].visible=ni[h]===t.nozzle}}const d2=[16770771,11527391,16762810,13289983,16772005,12179455,16777215,15188695],Cn=8,p2=$s(0,.5,16),m2=$s(.453,.5,32),g2=$s(0,.5,4),yf=new _n(1,1),x2={clerk:1.28,courier:1.19,sludge:1.06,dozer:1.25,inspector:1.54,drone:1.93,replicator:1.6,permit:2.45,fund:2.42,market:2.66,developer:3.13};function an(s,t){const{geometry:e,material:n}=we(s),i=new sn(e,n,t);return i.count=0,i.instanceMatrix.setUsage(De),i.frustumCulled=!1,i}function bf(s,t){const e=Object.keys(s),n={};for(const i of e)n[i]=an(s[i],t);return n}class v2{group=new Ce;brush=new Qt;tint=new Ut;back;bars;count=0;constructor(t){const e=new ke({depthWrite:!1});this.back=new sn(yf,e,Ye+Nt*Ie),this.bars=new sn(yf,e,this.back.instanceMatrix.count);for(const n of[this.back,this.bars])n.count=0,n.instanceMatrix.setUsage(De),n.frustumCulled=!1,this.group.add(n);this.back.renderOrder=5,this.bars.renderOrder=6,this.brush.quaternion.copy(t)}put(t,e,n,i,r,o){const a=this.count++;this.brush.position.set(t,e,n),this.brush.scale.set(i,.109,1),this.brush.updateMatrix(),this.back.setMatrixAt(a,this.brush.matrix),this.back.setColorAt(a,this.tint.setHex(It));const c=(i-.064)*r;this.brush.position.set(t-(i-.064-c)/2,e+.011,n+.011),this.brush.scale.set(c,.061,1),this.brush.updateMatrix(),this.bars.setMatrixAt(a,this.brush.matrix),this.bars.setColorAt(a,this.tint.setHex(o))}show(){if(this.back.count=this.bars.count=this.count,this.count=0,!!this.back.count)for(const t of[this.back,this.bars])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function _2(s){const t=new ee([0,-.18,0,.21,.03,0,-.21,.03,0,-.15,.12,0,.15,.12,0,0,-.025,0],3),e=new Re;e.setAttribute("position",t);const n=new ke({color:12185087,side:en,depthTest:!1,depthWrite:!1}),i=new de(e,n);return i.quaternion.copy(s),i.renderOrder=10,i}const M2={permit:16755817,fund:16768900,market:16745585,developer:16172889,drone:14455228};class y2{rings=new ri(Ye*2,.88,5,m2);marks=new ri(Ye*8,.86,5);ringCount=0;markCount=0;put(t,e){if(t.windup<=0)return;const n=Ls[t.kind];if(!n||!t.impact){const{radius:c}=_e[t.kind];this.ring(t.impact??t,c+.76,t.kind==="courier"?16745817:Lt);return}const i=t.impact,{radius:r}=n,o=M2[t.kind]??Lt,a=e?.36:t.windup/n.windup;switch(this.ring(i,r,o),t.kind){case"permit":this.frame(i,r*(.53+.1*a),o);break;case"fund":this.ring(i,r*(.53+.28*a),o),this.ticks(i,r*.88,.43,o);break;case"market":this.ring(i,r*(.58+.31*a),o),this.ticks(i,r*.78,r*.44,o);break;case"developer":this.brackets(i,r*.83,o);break;case"drone":this.ring(i,r*(.29+.36*a),o),this.ticks(i,r*.85,.37,o);break}}ring(t,e,n){const i=e*2;this.rings.at(this.ringCount++,t.x,.059,t.z,i,i,n)}mark(t,e,n,i,r){this.marks.at(this.markCount++,t,.067,e,n,i,r)}frame(t,e,n){for(const i of[-e,e])this.mark(t.x+i,t.z,.12,e*2,n),this.mark(t.x,t.z+i,e*2,.12,n)}ticks(t,e,n,i){for(const r of[-e,e])this.mark(t.x+r,t.z,n,.108,i),this.mark(t.x,t.z+r,.108,n,i)}brackets(t,e,n){for(const i of[-1,1])for(const r of[-1,1])this.mark(t.x+i*e,t.z+r*(e-.23),.13,.57,n),this.mark(t.x+i*(e-.23),t.z+r*e,.57,.13,n)}show(){this.rings.show(this.ringCount),this.marks.show(this.markCount),this.ringCount=this.markCount=0}}class b2{permit=an(Oy,Ye);fund=an(By,Ye);market=an(Hy,Ye);boom=an(Vy,Ye);cable=an(Gy,Ye);hook=an(Wy,Ye);meshes=[this.permit,this.fund,this.market,this.boom,this.cable,this.hook];joint=new Qt;put(t,e,n,i,r){const{kind:o,windup:a,impact:c}=t,l=Ls[o]?.windup;if(!l||o==="drone")return;const h=a>0?1-a/l:0,u=Hn(0,.7,h),f=Hn(.82,1,h);switch(this.joint.rotation.set(0,n,0,"YXZ"),this.joint.scale.set(1,1,1),this.joint.position.set(t.x,e,t.z),o){case"permit":this.joint.position.y+=u*.22-f*.78,this.write(this.permit,r);break;case"market":this.joint.position.y+=t.open?.43:u*.26-f*.72,this.write(this.market,r);break;case"fund":{const d=.85+u*.16;this.joint.position.x+=Math.sin(n)*d,this.joint.position.y+=1.05,this.joint.position.z+=Math.cos(n)*d,this.joint.rotation.z=i?0:h*h*4.5,this.write(this.fund,r);break}case"developer":this.crane(t,e,n,c,u,r);break}}crane(t,e,n,i,r,o){const a=i?Math.max(.95,Math.hypot(i.x-t.x,i.z-t.z)):1.55,c=i?.52-r*.15:.63,l=.31+r*.79,h=e+1.4;this.joint.position.y=h,this.joint.rotation.x=-c,this.joint.scale.z=a/Math.cos(c),this.write(this.boom,o),this.joint.position.set(t.x+Math.sin(n)*a,h+Math.tan(c)*a,t.z+Math.cos(n)*a),this.joint.rotation.x=0,this.joint.scale.set(1,l,1),this.write(this.cable,o),this.joint.position.y-=l,this.joint.scale.y=1,this.write(this.hook,o)}write(t,e){const n=t.count++;this.joint.updateMatrix(),t.setMatrixAt(n,this.joint.matrix),t.setColorAt(n,e)}}const Uo=192,fc=72;class S2{mesh;canvas=document.createElement("canvas");ctx;texture;positions=new hn(new Float32Array(Cn*12),3);cards=new Array(Cn);styles=new Array(Cn);corners;constructor(t){this.canvas.width=Uo,this.canvas.height=fc*Cn,this.ctx=this.canvas.getContext("2d"),this.texture=new fa(this.canvas),this.texture.colorSpace=qe,this.texture.generateMipmaps=!1,this.texture.minFilter=xn,this.corners=[new I(-1.26,-.41,0),new I(1.26,-.41,0),new I(1.26,.41,0),new I(-1.26,.41,0)];for(const o of this.corners)o.applyQuaternion(t);const e=[],n=[];for(let o=0;o<Cn;o++){const a=o*4,c=1-o/Cn,l=1-(o+1)/Cn;e.push(0,l,1,l,1,c,0,c),n.push(a,a+1,a+2,a,a+2,a+3)}const i=new Re;i.setAttribute("position",this.positions.setUsage(De)),i.setAttribute("uv",new ee(e,2)),i.setIndex(n);const r=new ke({map:this.texture,transparent:!0,depthWrite:!1});this.mesh=new de(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}show(t,e){if(this.mesh.visible=e&&t.length>0,!this.mesh.visible)return;let n=!1,i=!1;const r=Math.min(Cn,t.length);for(let o=0;o<r;o++){const a=t[o],c=this.cards[o];(c?.name!==a.name||this.styles[o]!==a.helped)&&(this.paint(a,o*fc),n=!0),c!==a&&(this.place(o,a),i=!0),this.cards[o]=a,this.styles[o]=a.helped}n&&(this.texture.needsUpdate=!0),i&&(this.positions.needsUpdate=!0),this.mesh.geometry.setDrawRange(0,r*6)}place(t,e){for(let n=0;n<this.corners.length;n++){const i=this.corners[n];this.positions.setXYZ(t*4+n,e.x+i.x,1.84+i.y,e.z+i.z)}}paint({name:t,helped:e},n){const i=this.ctx;i.clearRect(0,n,Uo,fc),i.fillStyle="#294148",i.fillRect(6,n+2,Uo-12,59),i.beginPath(),i.moveTo(84,n+59),i.lineTo(108,n+59),i.lineTo(96,n+71),i.fill(),i.fillStyle=e?"#a9dbb6":"#f6e1af",i.fillRect(8,n+4,Uo-16,2),i.textAlign="center",i.textBaseline="middle",i.font="bold 31px sans-serif",i.fillText(t,96,n+24,166),i.font="bold 22px sans-serif",i.fillText(e?"HELPED":"NEEDS HELP",96,n+48)}}class w2{labels;models=[0,1,2].map(t=>an(e=>qy(e,t),Cn));brush=new Qt;constructor(t){this.labels=new S2(t)}show(t){for(const o of this.models)o.count=0;const{phase:e,residents:n}=t,i=e!=="eviction"&&e!=="defeat"&&e!=="summary";this.labels.show(n,i);const r=i?Math.min(Cn,n.length):0;for(let o=0;o<r;o++){const a=n[o];this.brush.position.set(a.x,0,a.z-.5),this.brush.updateMatrix();const c=this.models[o%this.models.length];c.setMatrixAt(c.count++,this.brush.matrix)}for(const o of this.models)o.count&&(o.instanceMatrix.needsUpdate=!0)}}function E2(s,t){const e=s.gates.reduce((n,i)=>i.x<n.x?i:n).z;for(const n of[0,-1,1,-2,2]){const i=e+n,r=Ot(.5-Nt/2,i);let o=r;for(;o<r+Nt;){const{ground:a,solid:c}=s.tiles[o];if(c||t.has(o)||a!=="road"&&a!=="rail")break;o++}if(o===r+Nt)return i}return e}function T2({player:s,map:t,deployables:e}){const n=new Map;for(const d of e)n.set(Ot(d.x,d.z),d.kind);const i=E2(t,n),r=d=>{const p=n.get(d);return t.tiles[d].solid||p==="barrier"||p==="planter"},o=new Is;for(let d=0;d<t.tiles.length;d++)t.tiles[d].z===i&&!r(d)&&o.seed(d,0);o.fill(r);const a=[s];let c=Ot(s.x,s.z);for(;o.distance[c]>1;)c=o.next(c),a.push(t.tiles[c]);const l=o.distance[c]>=0?t.tiles[o.next(c)]:{x:s.x},h=a[a.length-1].z<=i?1:-1;a.push({x:l.x,z:i-.95*h}),a.push({x:l.x,z:i-.28*h});let u=0;for(let d=1;d<a.length;d++)u+=Math.hypot(a[d].x-a[d-1].x,a[d].z-a[d-1].z);const f={x:l.x+h*.34,z:i};return{points:a,length:u,stop:f,facing:h*Math.PI/2,direction:h}}const Sf=Nt/2+9.5;class A2{group=new Ce;passenger=new Qt;aboard=!1;travel=0;hatch=we($y);wheels=an(jy,4);axle=new Qt;route;duration=0;constructor(){this.group.add(we(Yy),this.hatch,this.wheels),this.turnWheels(0)}update(t,e){const n=t.phase==="defeat";if(!n&&t.phase!=="eviction"){this.group.visible=!1,this.route=void 0,this.aboard=!1,this.travel=0;return}this.route||(this.route=T2(t),this.duration=t.timer);const i=this.route,r=n?1-t.timer/this.duration:t.stamp,o=Hn(n?.03:.33,n?.48:.64,r),a=Hn(n?.68:.79,.99,r),c=Hn(n?.42:.58,n?.51:.66,r),l=Hn(n?.61:.73,n?.68:.79,r),h=c*(1-l),u=i.direction,f=-u*Sf,d=u*Sf,p=Dn.lerp(f,i.stop.x,o)+(d-i.stop.x)*a;this.group.position.set(p,0,i.stop.z),this.group.rotation.y=i.facing,this.group.visible=o>0&&a<1,this.hatch.position.set(h*.11,0,h*-.66),this.turnWheels(e?0:Math.abs(p-f)/.265);const x=Hn(n?.07:.35,n?.62:.74,r);this.travel=x*i.length,this.aboard=x>=1,this.followPath(i,this.travel),this.passenger.position.y=Hn(.91,1,x)*.24}turnWheels(t){if(this.wheels.count&&this.axle.rotation.x===t)return;this.axle.rotation.x=t;let e=0;for(const n of[-.56,.56])for(const i of[-.85,.85])this.axle.position.set(n,.272,i),this.axle.updateMatrix(),this.wheels.setMatrixAt(e++,this.axle.matrix);this.wheels.count=e,this.wheels.instanceMatrix.needsUpdate=!0}followPath(t,e){const{points:n}=t;for(let i=1;i<n.length;i++){const r=n[i-1],o=n[i],a=o.x-r.x,c=o.z-r.z,l=Math.hypot(a,c);if(e>l&&i<n.length-1){e-=l;continue}const h=l>0?Math.min(1,e/l):1;this.passenger.position.set(r.x+a*h,0,r.z+c*h),this.passenger.rotation.y=Math.atan2(a,c);break}}}class C2{group=new Ce;rig=new f2;worker=this.rig.group;badge;transport=new A2;perfume=we(t=>{t.part("bevel",0,.27,0,.39,.5,.28,yi),t.box(0,.29,.14,.25,.235,.027,$t),t.box(0,.325,.16,.15,.038,.015,yi),t.box(0,.254,.16,.09,.021,.015,It),t.part("tube",0,.55,0,.155,.13,.155,Lt),t.box(0,.64,0,.16,.13,.155,It)});scrap=[an(t=>{t.part("tube",0,0,0,.85,.53,.85,7501950),t.part("tube",0,.28,0,.43,.13,.43,15790315)},br),an(t=>{t.part("bevel",0,0,0,1.19,.13,.88,16777215),t.part("box",.02,.135,.32,.91,.19,.15,10661299,-.26,0,-.14),t.box(-.31,.098,-.14,.14,.09,.14,15194555),t.box(.29,.098,-.14,.14,.09,.14,15194555)},br),an(t=>{t.part("bevel",0,0,0,.78,.43,.82,6976128);for(const e of[-.25,0,.25])t.part("box",e,.21,.24,.16,.31,.46,15194555,.47,0,e*.9);t.box(0,.045,-.41,.64,.12,.12,4409685)},br)];enemies=bf(qd,Ye);mast=an(t=>{t.box(0,.1,0,.046,.32,.046,It),t.part("bevel",0,.29,0,.18,.13,.18,Lt)},Ye);fins=an(t=>{for(const e of[-1,1])t.part("box",e*.14,.055,0,.075,.25,.22,10674390,-.32,0,e*-.22)},Ye);defenses=bf(Xy,Nt*Ie);instances=[...Object.values(this.enemies),...Object.values(this.defenses),this.mast,this.fins];tools=new b2;neighbors;brush=new Qt;shade=new Ut;damp=new Ut(Se);bars;shadows=new ri(Ye+Cn+2,.28,1,p2);danger=new y2;cursor=new ri(15,.86,5);symbols=new ri(4,.94,6,g2);buildMarks=new ri(Qf,.78,5,$s(.36,.5,4));ghostMaterial=new ke({transparent:!0,opacity:.43,depthWrite:!1});ghost;constructor(t){this.badge=_2(t),this.neighbors=new w2(t),this.bars=new v2(t),this.ghost=new de(this.defenses.planter.geometry,this.ghostMaterial),this.ghost.renderOrder=7,this.group.add(this.worker,this.badge,this.transport.group,this.perfume,this.ghost,this.bars.group),this.group.add(this.cursor.mesh,this.symbols.mesh,this.shadows.mesh,this.buildMarks.mesh),this.group.add(this.danger.rings.mesh,this.danger.marks.mesh),this.group.add(this.neighbors.labels.mesh,...this.neighbors.models),this.group.add(...this.instances,...this.tools.meshes,...this.scrap)}animateWorker(t,e,n){const{player:i,phase:r}=t,o=r==="eviction"||r==="defeat",a=this.transport;a.update(t,n);let c=i.moving?Math.sin(e*16):0;o&&!a.aboard&&(c=Math.sin(a.travel*7.5)),o?(this.worker.position.copy(a.passenger.position),this.worker.rotation.y=a.passenger.rotation.y):(Rs(this.worker,i),this.worker.rotation.y=sh(i)),this.worker.rotation.x=!n&&r==="defeat"?.12:0,this.worker.visible=r!=="summary"&&!a.aboard,this.badge.visible=!o&&this.worker.visible,Rs(this.badge,i,1.88),this.badge.material.color.setHex(i.hurt>0?16165257:11529471),this.rig.pose(i,c,n,o)}shapeEnemy(t,e,n){const i=this.enemies[t.kind],r=i.count++,a=(n?0:e)*8+t.id*2.39,{mass:c}=_e[t.kind];let l=c>3?.017:.036;const h=t.kind==="sludge";t.kind==="drone"?l=t.windup>0?1:.96+Math.sin(a*.71)*.13:h?l=n?.018:.018+Math.sin(a*1.47)*.008:l*=1+Math.sin(a),this.brush.position.set(t.x,l,t.z);const u=t.impact?Math.atan2(t.impact.x-t.x,t.impact.z-t.z):t.facing,f=n||c>=7?0:Math.sin(a)*(h?.015:.038/c);this.brush.rotation.set(0,u,f);const d=t.livery,p=t.airdropped?.76:1,x=c>3?1:.91+(d>>3&7)*.025,g=c>3?1:.93+(d>>6&7)*.022;if(this.brush.scale.set(x*p,g*p,p),this.brush.updateMatrix(),i.setMatrixAt(r,this.brush.matrix),this.shade.setHex(d2[d&7]).lerp(this.damp,t.wet*.46),i.setColorAt(r,this.shade),this.tools.put(t,l,u,n,this.shade),t.kind==="clerk"||t.kind==="courier"||t.kind==="inspector"){const m=d>>9&3;if(m>1)return;const y=m===0?this.mast:this.fins,_=t.kind==="clerk"?.98:t.kind==="courier"?.62:1.32;this.brush.translateY(_*g*p),this.brush.translateZ(-.1*p),this.brush.updateMatrix(),y.setMatrixAt(y.count++,this.brush.matrix)}}drawFleet(t,e,n){for(const o of this.instances)o.count=0;for(const o of this.tools.meshes)o.count=0;let i=0;if(this.worker.visible){const{x:o,z:a}=this.worker.position;this.shadows.at(i++,o,.051,a+.1,1.29,.925,It)}if(this.transport.group.visible){const{position:{x:o,z:a},rotation:{y:c}}=this.transport.group;this.shadows.at(i++,o,.031,a,1.55,2.64,It,c)}this.neighbors.show(t);const r=t.phase==="combat";for(const o of t.enemies){this.shapeEnemy(o,e,n||!r);const{radius:a,mass:c}=_e[o.kind],l=o.airdropped?.76:1;if(this.shadows.at(i++,o.x+.08,.045,o.z+.12,a*2.37*l,a*1.8*l,It),r&&this.danger.put(o,n),o.hp===o.capacity&&c<7)continue;const h=x2[o.kind]*l;this.bars.put(o.x,h,o.z,a*2.4,o.hp/o.capacity,o.wet>.45?Se:15767913)}this.danger.show(),this.shadows.show(i);for(const o of t.deployables){const a=this.defenses[o.kind];this.brush.position.set(o.x,0,o.z),this.brush.rotation.set(0,0,0),this.brush.scale.set(1,1,1),this.brush.updateMatrix(),a.setMatrixAt(a.count++,this.brush.matrix),o.hp<o.capacity&&this.bars.put(o.x,1,o.z,.83,o.hp/o.capacity,Lt)}this.bars.show(),this.uploadFleet(this.instances),this.uploadFleet(this.tools.meshes)}uploadFleet(t){for(const e of t)e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}feedback(t,e,n,i){const{build:r,player:o,phase:a,pickup:c}=t,l=i?.preview;let h=0;for(const p of i?.suggestions??[]){if(l?.at.x===p.x&&l.at.z===p.z)continue;const x=.56;this.buildMarks.at(h++,p.x,.06,p.z,x,x,2592360,Math.PI/4)}this.buildMarks.show(h);let u=0,f=0;this.ghost.visible=!1;const d=a==="prep"||a==="combat";if(d&&c){const p=n?.21:.21+Math.sin(e*4)*.11;Rs(this.perfume,c,p),this.perfume.rotation.y=n?.43:e*1.7,this.symbols.at(f++,c.x,.06,c.z,.86,.86,Lt)}if(this.perfume.visible=d&&!!c,l&&r){const{x:p,z:x}=l.at,g=l.valid?9757865:15560292;this.ghost.visible=!0,this.ghost.geometry=this.defenses[r].geometry,this.ghostMaterial.color.setHex(g),this.ghostMaterial.depthTest=l.valid,Rs(this.ghost,l.at,.031);for(const m of[-.47,.47])this.cursor.at(u++,p+m,.065,x,.045,.94,g),this.cursor.at(u++,p,.066,x+m,.94,.045,g);l.valid||(this.cursor.at(u++,p,.069,x,.049,.84,g,Math.PI/4),this.cursor.at(u++,p,.07,x,.049,.84,g,-Math.PI/4))}else if(d&&!r){const{x:p,z:x}=o.aim,g=Math.hypot(p-o.x,x-o.z);if(g>.8&&Math.abs(p)<Nt/2&&Math.abs(x)<Ie/2){const m=o.spraying?Se:vn;for(const y of[-.26,.26])this.cursor.at(u++,p+y,.082,x,.19,.035,m),this.cursor.at(u++,p,.082,x+y,.035,.19,m);this.symbols.at(f++,p,.084,x,.104,.104,$t)}if(g>.14){const m=(p-o.x)/g,y=(x-o.z)/g,_=Math.min(g,.98);this.symbols.at(f++,o.x+_*m,.067,o.z+_*y,.27,.34,Se,Math.atan2(m,y))}}this.cursor.show(u),this.symbols.show(f)}draw(t,e,n,i,r=!1){this.animateWorker(t,e,n),this.drawFleet(t,e,n);for(const o of this.scrap)o.count=0;for(const o of t.scrap?.parts??[]){if(n&&o.shape!==1)continue;const a=this.scrap[o.shape],c=a.count++,l=Math.min(1,(o.life-o.age)*2.8);this.brush.scale.setScalar(o.size*l),n?(this.brush.position.set(o.originX,.08,o.originZ),this.brush.rotation.set(0,o.originX*3,0)):(this.brush.position.set(o.x,o.y,o.z),this.brush.rotation.set(o.angle,o.angle*.6,o.angle*.33)),this.brush.updateMatrix(),a.setMatrixAt(c,this.brush.matrix),a.setColorAt(c,this.shade.setHex(o.color))}this.uploadFleet(this.scrap),this.neighbors.labels.mesh.visible=!r,this.feedback(t,e,n,i)}}function wf(s,t,e){function n(i,r,o,a,c,l,h){e?s.box(t-o,r,i-.5,l,c,a,h):s.box(i+.5,r,t-o,a,c,l,h)}n(0,-.238,2.2,4.2,.496,4.6,4215386);for(let i=0;i<14;i++)n(0,.012,.07+i*.32,4.16,.004,.3,i%2?8885132:8227721);n(0,.016,.06,4.18,.004,.24,It);for(let i=-5;i<=5;i++)n(i*.38,.02,.06,.2,.004,.2,Lt);for(const i of[-1,1]){n(i*1.78,.017,2.34,.075,.005,4.2,$t);for(const r of[.34,3.8])n(i*2.08,.14,r,.24,.31,.26,It),n(i*2.08,.32,r,.29,.07,.29,Lt);for(let r=0;r<3;r++)n(i*1.22,.018,1+r*.92,.12,.006,.42,$t)}}function R2(s){for(const[t,e]of[[-15,-12],[-8,-2],[2,9]]){const n=(t+e)/2;s.box(n,-.018,-15.5,e-t,.06,3,3303541);for(let i=t;i<e;i++){for(let r=0;r<3;r++)s.box(i+.5,.017,-16.5+r+ge(i,r,7)*.5,.25+ge(i,r,11)*.61,.004,.05,r===0?2377557:6399147);for(const r of[-16.95,-14.05])s.box(i+.5,.055,r,.98,.11,.14,7631979),s.box(i+.5,.12,r,.23,.02,.15,i%2?$t:Lt)}}for(const t of[-10,0]){s.box(t,.005,-15.5,4,.02,3.4,5463908);for(let e=0;e<10;e++)s.box(t,.018,-16.94+e*.32,3.77,.005,.04,8491667);for(const e of[-1,1]){s.box(t+e*1.92,.28,-15.5,.08,.08,3.2,Be);for(const n of[-17,-15.5,-14])s.box(t+e*1.92,.15,n,.14,.32,.14,It),s.box(t+e*1.92,.36,n,.16,.08,.16,Lt)}}}function P2(s){for(const t of[12.5,18.5]){for(let e=0;e<5;e++){const n=e>=3,i=(n?e-3.5:e-1)*.31,r=n?.436:.166;s.part("tube",11,r,t+i,.31,3.86,.31,8934979,0,0,Math.PI/2);for(const o of[-1,1])s.part("tube",11+o*1.933,r,t+i,.23,.018,.23,15119229,0,0,Math.PI/2)}for(const e of[9.58,12.42])s.box(e,.298,t,.09,.6,.95,It);for(const e of[-.16,.16])s.box(11,.59,t+e,3.8,.055,.15,14411495);for(const e of[6,7,8,14,15,16])s.box(e,.016,t,.56,.01,.11,Be)}for(let t=0;t<8;t++)s.part("box",6.15+t*1.33,.012,13.3+t*.62,.89,.009,.092,12943927,0,-.436)}function L2(s,t){const e=wn(t);wf(s,e,!1),wf(s,e,!0),t==="europe"&&R2(s),t==="canada"&&P2(s)}const mi=112,El=Math.PI*2;function Ef(s,t,e){const n=[],i=[],r=[],o=new Ut;for(const[c,[l,h,u]]of s.entries())for(let f=0;f<mi;f++){const d=f*El/mi,p=Math.max(0,Vi(d,e)+l);if(n.push(p*Math.cos(d),h,p*Math.sin(d)),o.setHex(u).multiplyScalar(.94+.06*ge(f,c,24)),i.push(o.r,o.g,o.b),c===0)continue;const x=(c-1)*mi+f,g=(c-1)*mi+(f+1)%mi;r.push(x,g,x+mi,g,g+mi,x+mi)}const a=new Re;return a.setAttribute("position",new ee(n,3)),a.setAttribute("color",new ee(i,3)),a.setIndex(r),a.computeVertexNormals(),new de(a,t)}const I2=new Gs({vertexColors:!0});class D2{group=new Ce;time={value:0};seaMaterial=new ke({vertexColors:!0});beach;sea;constructor(t){const e=wn(t),n=t==="canada";this.beach=Ef([[-e-1,-.07,10263426],[-4.42,-.055,n?11912378:10857863],[-4.3,.006,n?9349800:11903360],[-4.16,.007,n?8954538:6582388],[-1.4,.007,n?7901080:5005157],[-1.28,.008,n?12437956:14864293],[-.48,.008,n?12831683:15192739],[.74,-.075,n?12503752:14469279],[1.32,-.36,n?10400172:12891530],[1.85,-.65,n?8494492:9608835]],I2,t),this.seaMaterial.customProgramCacheKey=()=>`sea-${e}`,this.seaMaterial.onBeforeCompile=i=>{i.uniforms.uSurfClock=this.time,i.vertexShader=`varying vec2 vSea;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSea = position.xz;`),i.fragmentShader=`varying vec2 vSea; uniform float uSurfClock;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
         float a = atan(vSea.y,vSea.x);
         float edge = length(vSea) - (${e.toFixed(1)} + .43*sin(3.*a+.58) + .26*cos(5.*a-.8));
         float crest = sin(edge*5.2 + uSurfClock*1.35 + .35*sin(a*22.+uSurfClock*.5));
         float shoal = smoothstep(.3,1.3,edge)*(1.-smoothstep(2.,5.,edge));
         float breaks = smoothstep(-.45,.35,sin(a*16.+edge)+.68*sin(a*41.-uSurfClock*.35));
         float foam = smoothstep(.72,.97,crest)*shoal*(.2+.63*breaks);
         float rip = sin(vSea.x*2.7 + vSea.y*5.8 + uSurfClock*1.07 + sin(vSea.y*1.7 - vSea.x*.5));
         diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72,.93,.9), foam);
         diffuseColor.rgb += .023*smoothstep(.78,.97,rip)*smoothstep(1.7,4.,edge) * (.5+.5*sin(vSea.x*.78-vSea.y*.81+uSurfClock*.29)); `)},this.sea=Ef([[.36,-.49,n?7904155:8436142],[2.4,-.49,n?6853531:6464927],[5,-.49,n?5537421:4357769],[12,-.49,n?4549501:3563380],[155,-.49,n?4549501:3563380]],this.seaMaterial,t),this.group.add(this.sea,this.beach)}update(t,e){this.time.value=e?0:t}dispose(){this.sea.geometry.dispose(),this.beach.geometry.dispose(),this.seaMaterial.dispose()}}function U2(s,t){const e=wn(t)*2;for(let a=0;a<e;a++){const c=El*(a+.5)/e,l=Vi(c,t)-2.8,h=l*Math.cos(c),u=l*Math.sin(c);Math.min(Math.abs(h),Math.abs(u))<2.8||t==="europe"&&u<-12&&Math.abs(h)<15||s.part("box",h,.014,u,.88,.008,.075,16767892,0,-c-Math.PI/2)}for(const a of[.48,1.17,2.15,2.82,3.64,4.13,5.09,5.76]){const c=Vi(a,t)-.86,l=c*Math.cos(a),h=c*Math.sin(a),u=-a-Math.PI/2,f=Math.sin(a),d=-Math.cos(a);s.part("box",l,.27,h,1.14,.085,.29,9858384,0,u),s.part("box",l-Math.cos(a)*.12,.43,h-Math.sin(a)*.12,1.14,.16,.063,11501657,0,u);for(const p of[-.38,.38])s.part("box",l+p*f,.125,h+p*d,.065,.25,.24,It,0,u)}const n=-.81,i=Vi(n,t)+2.85,r=Math.cos(n)*i,o=Math.sin(n)*i;s.part("rock",r,-.43,o,2.9,1.33,2.4,8225140,0,.3),s.part("bevel",r,.28,o,1.05,.64,1.05,9799799),s.part("bevel",r,.95,o,.83,.97,.83,$t),s.part("bevel",r,1.59,o,.72,.38,.72,Be),s.part("bevel",r,1.96,o,.66,.52,.66,$t),s.part("tube",r,2.26,o,.86,.09,.86,It),s.part("tube",r,2.49,o,.5,.42,.5,16762983),s.part("bevel",r,2.76,o,.78,.17,.78,Be),s.part("tube",r,2.95,o,.05,.32,.05,It);for(let a=0;a<34;a++){const c=El*(a+ge(a,5,12)*.46)/34,l=Vi(c,t)+.48+ge(a,3,7)*1.95;if(Math.cos(c)>0&&Math.abs(Math.sin(c)*l+.5)<3.3||Math.sin(c)>0&&Math.abs(Math.cos(c)*l-.5)<3.3)continue;const h=.26+ge(a,5,22)*.71;s.part("rock",Math.cos(c)*l,-.36,Math.sin(c)*l,h*1.29,h*.66,h,ie(9542026,.8+ge(a,3,12)*.36),0,c)}}const On=8,Ve=128;function qr(s){const t=s%On/On,e=1-Math.floor(s/On)/On,n=4/(On*Ve);return[t+n,e-1/On+n,t+1/On-n,e-n]}const ko=qr(0);function k2(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function dc(s){const t=Math.round(s);return"rgb("+t+","+t+","+t+")"}function N2(s,t,e){const n=s.createImageData(Ve,Ve);for(let i=0;i<n.data.length;i+=4){const r=i/4%Ve,o=Math.max(0,1-Math.min(Math.abs(r-31),Math.abs(r-94))/18),a=229+(e()-.5)*28-11*o;n.data[i]=n.data[i+1]=n.data[i+2]=a,n.data[i+3]=255}if(s.putImageData(n,0,0),t%4===2){s.strokeStyle="#aaa7a1",s.lineWidth=1.7;let i=18+e()*36,r=18+e()*24;s.beginPath(),s.moveTo(i,r);for(let o=0;o<8;o++)i+=e()*12-2,r+=e()*9+1,s.lineTo(i,r);s.stroke()}if(t===17){s.save(),s.translate(62,64),s.fillStyle="#494e50",s.beginPath(),s.arc(0,0,23,0,Math.PI*2),s.fill(),s.strokeStyle="#f1ead5",s.lineWidth=2,s.beginPath(),s.arc(0,0,21,.15,3.9),s.stroke(),s.fillStyle="#919695",s.beginPath(),s.arc(0,0,17,0,Math.PI*2),s.fill(),s.rotate(-.45);for(let i=-10;i<=10;i+=5){const r=Math.sqrt(140-i*i);s.fillStyle="#41494b",s.fillRect(-r,i,r*2,2.4)}s.restore()}else if(t===18){s.fillStyle="#b7b9b6",s.fillRect(20,33,75,58),s.strokeStyle="#9b9e9a",s.lineWidth=2,s.strokeRect(20,33,75,58),s.strokeStyle="#c9c9c1",s.lineWidth=1.2;for(let i=0;i<13;i++){const r=24+e()*65,o=38+e()*45;s.beginPath(),s.moveTo(r,o),s.lineTo(r+2,o+1),s.stroke()}}}function z2(s,t,e){s.fillStyle="#9f9e9a",s.fillRect(0,0,Ve,Ve);const n=t?5:2,i=t?41:61,r=Ve-8,o=r/n;for(let a=-1;a<=n;a++)for(let c=-1;c<=Math.ceil(r/i);c++){const l=4+c*i+(a&1)*i/2,h=4+a*o;s.fillStyle=dc(241+e()*13),s.fillRect(l+.8,h+.7,i-1.5,o-1.6),s.fillStyle=dc(215+e()*27),s.fillRect(l+1.8,h+2.1,i-3.2,o-3.7),s.fillStyle=dc(164+e()*17),s.fillRect(l+2,h+o-2.6,i-2.9,1.4)}s.fillStyle="rgba(77,70,62,0.12)";for(let a=0;a<475;a++)s.fillRect(e()*Ve,e()*Ve,1+e()*1.2,1)}function F2(s,t,e){s.fillStyle=t?"#f5f7f5":"#f1f3eb",s.fillRect(0,0,Ve,Ve);for(let n=0;n<(t?26:84);n++){const i=e()*Ve,r=e()*Ve;s.lineWidth=t?1.8:1,s.strokeStyle=t?"rgba(147,171,185,0.27)":"rgba(80,113,77,0.28)",s.beginPath(),t?(s.moveTo(i,r),s.quadraticCurveTo(i+4,r-2,i+7+e()*7,r-1)):(s.moveTo(i-2,r-2),s.lineTo(i,r+1),s.lineTo(i+1.6,r-3)),s.stroke()}}class O2{material;constructor(){const t=document.createElement("canvas");t.width=t.height=Ve*On;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=n.height=Ve;const i=n.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,t.width,t.height);for(let o=1;o<51;o++){const a=k2(o*8971);o<=18?N2(i,o,a):o<35?z2(i,o>=27,a):F2(i,o>=43,a),e.drawImage(n,o%On*Ve,Math.floor(o/On)*Ve)}const r=new fa(t);r.colorSpace=qe,r.anisotropy=2,this.material=new Gs({map:r,vertexColors:!0,flatShading:!0})}dispose(){this.material.map?.dispose(),this.material.dispose()}}function B2(s,t){const e=ge(s,t,132);return e<.022?17:e>.956?18:1+Math.floor(ge(s,t,120)*16)}const Tl=10585708,H2=4737349,V2=15717537;function G2(s,t,e,n){const{x:i,z:r}=t,o=(n==="europe"?27:19)+Math.floor(ge(i,r,11)*8);s.tile(i,.002,r,ie(e,.98+ge(i,r,4)*.07),qr(o))}function Al(s,t,e,n){const{x:i,z:r,ground:o}=t,a=Math.abs(r)<wc[n].cross||o==="rail";s.tile(i,-.005,r,ie(e,.97+ge(i,r,4)*.055),qr(B2(i,r)),a);const{avenue:c,cross:l}=wc[n],h=Math.abs(i)<c,u=Math.abs(r)<l;if(o==="rail"){for(const f of[-.25,.25])s.box(i,.008,r+f,1,.011,.075,H2),s.box(i,.017,r+f,1,.009,.026,11773582);for(const f of[-.31,.29])s.box(i+f,.003,r,.072,.011,.78,6642512)}else if(h&&!u&&i===.5&&Math.floor(r)%2===0){const f=n==="canada"?15778636:15193509;s.box(0,.006,r,.067,.009,.68,f),n==="canada"&&s.box(.13,.006,r,.04,.009,.68,f)}else u&&!h&&r===-.5&&Math.floor(i)%2===0&&s.box(i,.005,0,.61,.009,.057,V2);if(h&&Math.abs(r)===l+.5)for(const f of[-.32,0,.32])s.box(i+f,.008,r,.14,.01,.54,14866107);if(n==="canada"&&h&&!u&&Math.abs(i)===c-.5){const f=.14+ge(i,r,7)*.2;s.box(i+Math.sign(i)*.28,.003,r,f,.012,.98,10663100)}}function W2(s,t,e,n){const{x:i,z:r}=t,o=ge(i,r,13),a=n==="canada",c=(a?43:35)+Math.floor(o*8),l=Math.sin(i*.52+r*.28)*.04+Math.cos(r*.64-i*.18)*.025;if(s.tile(i,-.001,r,ie(e,.98+l+o*.04),qr(c)),t.solid){a&&j2(s,t);return}if(o<.12){const h=r<0&&Math.abs(i)>12?1.2+o:.33+o;oa(s,i+.24,r-.18,h,a,o*30)}else if(o>.67)for(let h=0;h<3;h++){const u=i+ge(i,r,h+7)*.58-.29,f=r+ge(i,r,h+31)*.58-.29;s.part("rock",u,.054,f,.29,.15,.2,a?14739426:ie(e,.61+h*.09),0,h)}}function X2(s,{x:t,z:e}){s.box(t,-.039,e,.996,.071,.996,ie(Tl,.83+ge(t,e,77)*.21));for(const n of[-.24,.24])s.box(t+n,.008,e,.105,.011,.93,ie(Tl,.74));ge(t,e,78)>.67&&s.part("rock",t-.24,.06,e+.26,.19,.16,.21,7761764)}function q2(s,t){const e=t==="canada";for(const n of[-14.04,-7.9,-3.2,3.9,8.6,14.06])oa(s,n,-11.39,.87+ge(n,-11.39,3)*.53,e,n*2),bl(s,n+.44,-11.36);for(const n of[-13.7,-5.3,5.75,12.35])oa(s,n,11.2,.54+ge(n,11.2,3)*.28,e,n*3),bl(s,n+.56,11.47);t==="europe"&&$2(s)}function Y2(s){for(const{angle:t,c:e}of[{angle:2.72,c:12807240},{angle:-.35,c:14600350}]){const n=Vi(t)+3.5,i=n*Math.cos(t),r=n*Math.sin(t),o=-.41;s.part("bevel",i,o-.11,r,.88,.27,2.21,e,Math.PI,.05),s.part("bevel",i,o+.029,r,.73,.073,1.97,15325366),s.box(i,o+.055,r+.19,.51,.05,.82,8413268),s.box(i,o+.395,r+.17,.044,.7,.047,$t),s.part("ridge",i+.13,o+.167,r+.14,.43,.52,.028,15588290,0,0,-.19);for(let a=0;a<3;a++)s.box(i-.29+a*.29,-.47,r+1.25,.192,.02,.09+a*.06,8497316)}}function $2(s){for(const n of[-.25,.25])s.box(16.8,.04,-2.5+n,3.3,.06,.048,7171162);s.box(16.8,.45,-2.5,2.65,.34,.78,11893563),s.box(16.8,.74,-2.5,2.49,.43,.77,14663035),s.box(16.8,.97,-2.5,2.54,.12,.87,5660244);for(let n=-3;n<=3;n++)s.box(16.8+n*.33,.74,-2.5+.391,.23,.24,.034,4085076),s.box(16.8+n*.33,.57,-2.5+.404,.22,.031,.035,$t);for(const n of[-.82,.82])s.part("tube",16.8+n,.23,-2.5+.22,.27,.61,.27,It,Math.PI/2);for(const n of[-.28,.29])s.part("box",16.8+n,1.16,-2.5,.42,.047,.035,It,0,0,n>0?-.67:.67);s.box(16.8,1.336,-2.5,.45,.046,.08,It)}function j2(s,{x:t,z:e}){for(let n=0;n<3;n++){const i=(n-1)*.31,r=(ge(t,e,40+n)-.5)*.41,o=.28+ge(t,e,n)*.29,a=ie(15003373,.88+n*.055);s.part("rock",t+i,o*.37,e+r,.6,o,.73,a,0,n)}}function Z2(s,t){const e=Math.abs(t.x)>Math.abs(t.z),n=Math.sign(e?t.x:t.z),i=t.x+(e?n*.37:0),r=t.z+(e?0:n*.37),o=4.65,a=e?-n*Math.PI/2:n>0?Math.PI:0,c=e?0:1,l=e?1:0;s.part("box",i,.011,r,o,.015,.32,It,0,a);for(let h=-6;h<=6;h++){const u=i+c*h*.35,f=r+l*h*.35;s.part("box",u,.022,f,.18,.005,.265,Lt,0,a+.26)}for(const h of[-o*.53,o*.53]){const u=i+c*h,f=r+l*h;s.part("bevel",u,.24,f,.48,.47,.54,It),s.box(u,.52,f,.24,.15,.27,12672838),s.box(u,.607,f,.27,.035,.31,Lt)}}function K2(s,{x:t,z:e}){s.part("bevel",t,.13,e,.86,.22,.66,It),s.box(t,.5,e,.72,.72,.51,yi),s.box(t,.82,e,.9,.41,.57,$t),s.box(t,.802,e+.297,.72,.29,.04,It),s.box(t,.808,e+.324,.6,.21,.025,7685691),s.box(t-.183,.805,e+.343,.044,.123,.018,$t),s.part("box",t-.111,.808,e+.343,.065,.031,.018,$t,0,0,-.5),s.box(t+.053,.836,e+.343,.169,.021,.018,$t),s.box(t+.02,.779,e+.343,.103,.021,.018,yi),s.box(t+.28,1.1,e-.1,.031,.22,.031,It),s.part("ball",t+.28,1.25,e-.1,.105,.105,.105,yi),s.box(t,.48,e+.273,.45,.12,.039,$t),s.box(t+.063,.48,e+.3,.21,.024,.018,yi)}function J2(s,t){const{x:e,z:n,w:i,d:r}=t;for(let o=0;o<14;o++){const a=ge(e,n,100+o)-.5,c=ge(e,n,200+o)-.5,l=Math.max(.22,.72-Math.hypot(a,c)),h=o%3?9799798:8933705;s.part("rock",e+a*i,l/2,n+c*r,.62,l,.55,h,.35,o*.57)}for(const o of[-.41,.41])s.box(e+o*i,.33,n+r/2,.08,.68,.1,It);s.box(e,.53,n+r/2,i*.85,.23,.096,Be);for(let o=-3;o<4;o++)s.part("box",e+o*.35,.53,n+r/2+.056,.15,.23,.024,Lt,0,0,-.32)}function Q2(s,{x:t,z:e,w:n,d:i}){s.box(t,.041,e,n*.97,.096,i*.97,Tl),s.box(t,.17,e,n*.55,.27,i*.53,9213073);for(const r of[-1,1]){const o=t+r*n*.34;s.box(o,.82,e-i*.32,.12,1.64,.12,Be),s.box(o,.82,e+i*.32,.12,1.64,.12,Be),s.box(o,1.47,e,.12,.12,i*.69,Lt),s.box(o,.55,e,.12,.12,i*.69,Lt),s.box(o,.18,e+i*.32,.29,.36,.28,It)}s.box(t,1.47,e-i*.32,n*.72,.12,.12,Lt),s.box(t,.55,e+i*.32,n*.73,.19,.12,Be);for(let r=-3;r<=3;r++)s.part("box",t+r*n*.094,.55,e+i*.32+.065,.1,.17,.022,Lt,0,0,-.3)}function tb(s,t){const e=document.createElement("canvas");e.width=512,e.height=92;const n=e.getContext("2d");n.fillStyle="#263d40",n.fillRect(0,0,512,92),n.fillStyle="#f6eacf",n.fillRect(4,4,504,84),n.fillStyle="#e6ab44",n.fillRect(4,4,79,84),n.fillStyle="#263d40",n.font="bold 43px monospace",n.textBaseline="middle",n.textAlign="center",n.fillText(String(t+1).padStart(2,"0"),44,49),n.textAlign="left",n.font="bold 39px sans-serif",n.fillText(s,100,48,390);const i=new fa(e);i.colorSpace=qe;const r=new Zg(new _d({map:i,depthTest:!1,depthWrite:!1}));return r.renderOrder=8,r.scale.set(3.55,.638,1),r}const Tf=new _n(1,1),eb=new ke({color:It,depthWrite:!1,depthTest:!1});class nb{group=new Ce;original;closed;site;towers;marker;back;fill;constructor(t,e,n,i){this.original=we(o=>{e===2?Fy(o,t,n):Xd(o,t,n,!0)}),this.closed=we(o=>J2(o,t)),this.site=we(o=>Q2(o,t)),this.towers=we(o=>Ml(o,t,e,n==="canada")),this.marker=tb(t.name,e);const r=e===2?1.65:3.16;Rs(this.marker,t,r),this.back=new de(Tf,eb),this.fill=new de(Tf,new ke({color:Lt,depthTest:!1,depthWrite:!1}));for(const o of[this.back,this.fill])o.quaternion.copy(i),Rs(o,t,r-.39),o.position.z+=.06;this.back.scale.set(3.55,.17,1),this.fill.scale.set(3.44,.093,1),this.back.renderOrder=8,this.fill.renderOrder=9,this.group.add(this.original,this.closed,this.site,this.towers,this.marker,this.back,this.fill)}update(t,e,n,i,r){const o=Hn(.31,.72,e),a=t.hp>0,c=o>0;this.original.visible=a&&!t.construction&&!c,this.closed.visible=!a&&!t.construction&&!c,this.site.visible=!!t.construction&&!c,this.towers.visible=c,this.towers.scale.y=n?1:.16+o*.84,this.marker.visible=!c&&!i,this.back.visible=this.fill.visible=!c&&!i&&r;const l=Math.max(0,t.hp/t.capacity);this.fill.scale.x=3.44*l,this.fill.position.x=t.x-1.72*(1-l),this.fill.material.color.setHex(l>.55?Lt:l>.25?14909763:Be),this.marker.material.color.setHex(t.construction?15907953:a?16777215:13667191)}dispose(){this.original.geometry.dispose(),this.closed.geometry.dispose(),this.site.geometry.dispose(),this.towers.geometry.dispose(),this.marker.material.map?.dispose(),this.marker.material.dispose(),this.fill.material.dispose()}}const ib={road:(s,t,e)=>Al(s,t,bi[e].road,e),rail:(s,t,e)=>Al(s,t,bi[e].road,e),paving:(s,t,e)=>G2(s,t,bi[e].stone,e),garden:(s,t,e)=>W2(s,t,bi[e].green,e),construction:X2};function sb(s){return we(t=>{U2(t,s.district),L2(t,s.district),s.district==="croatia"&&Y2(t),q2(t,s.district);const e=wn(s.district)-2.5;for(const n of s.gates)n.x===e||n.z===e||Z2(t,n);K2(t,s.helper)})}const ur=Nt*4;class rb{constructor(t){this.map=t,this.ground=t.tiles.map(n=>n.ground);const e=Math.ceil(t.tiles.length/ur);this.chunks=Array.from({length:e},(n,i)=>this.paintChunk(i)),this.group.add(...this.chunks)}map;group=new Ce;ground;chunks;atlas=new O2;update(){const{tiles:t}=this.map;let e=0;for(let n=0;n<t.length;n++){const{ground:i}=t[n];i!==this.ground[n]&&(this.ground[n]=i,e|=1<<Math.floor(n/ur),n+Nt<t.length&&(e|=1<<Math.floor((n+Nt)/ur)))}for(let n=0;e&&n<this.chunks.length;n++){const i=1<<n;if(!(e&i))continue;e^=i;const r=this.chunks[n];r.geometry.dispose(),this.group.remove(r),this.chunks[n]=this.paintChunk(n),this.group.add(this.chunks[n])}}paintChunk(t){const{district:e,tiles:n}=this.map,i=t*ur,r=Math.min(n.length,i+ur),o=new Bd(this.atlas.material,[(ko[0]+ko[2])/2,(ko[1]+ko[3])/2]);for(let a=i;a<r;a++){const c=n[a];if(Nl(c)){const l=si(c,e);if(l<0)continue;if(c.ground==="rail"||c.ground==="road"&&l>4.1){Al(o,c,bi[e].road,e);continue}const h=e==="canada",u=ge(c.x,c.z,67),f=c.ground==="garden"?h?11716285:9873020:c.ground==="road"?h?10202023:12364424:h?12963780:14929056;o.tile(c.x,-.003,c.z,ie(f,.97+u*.055),qr((c.ground==="garden"?h?43:35:19)+Math.floor(u*8))),c.ground==="garden"&&u>.976?oa(o,c.x,c.z,.41+ge(c.x,c.z,7)*.33,h,u*20):c.ground==="garden"&&u<.065&&o.part("rock",c.x,.07,c.z,.3,.2,.39,ie(f,.8),0,u*32);continue}ib[c.ground](o,c,e),!(c.solid||c.ground!=="construction"||n[a-Nt]?.ground==="construction")&&(a%2===0&&bl(o,c.x,c.z-.41,!0),o.box(c.x+.25,.07,c.z-.41,.45,.13,.1,13603930))}return o.mesh()}dispose(){for(const t of this.chunks)t.geometry.dispose();this.atlas.dispose()}}class ob{edges;claimed;constructor(t){this.edges=new ri(t*2+Nt+Math.ceil(t/Nt),.86,4),this.edges.mesh.name="claimed-ground-boundaries",this.claimed=new Uint8Array(t)}get mesh(){return this.edges.mesh}update(t){let e=!1;for(let r=0;r<t.length;r++){const o=t[r],a=Number(o.claimed&&!o.solid);e||=this.claimed[r]!==a,this.claimed[r]=a}if(!e)return;const n=11900916;let i=0;for(let r=0;r<t.length;r++){if(!this.claimed[r])continue;const{x:o,z:a}=t[r],c=r%Nt;(!c||!this.claimed[r-1])&&this.edges.at(i++,o-.46,.036,a,.072,1,n),(c===Nt-1||!this.claimed[r+1])&&this.edges.at(i++,o+.46,.036,a,.072,1,n),this.claimed[r-Nt]||this.edges.at(i++,o,.036,a-.46,1,.072,n),this.claimed[r+Nt]||this.edges.at(i++,o,.036,a+.46,1,.072,n)}this.edges.show(i)}dispose(){this.edges.dispose()}}let pc;function ab(s){if(!pc){const n=document.createElement("canvas");n.width=n.height=96;const i=n.getContext("2d");i.fillStyle=i.shadowColor="#fff",i.shadowBlur=20,i.fillRect(22,22,52,52),pc=new fa(n)}const t=[...s.buildings,...s.objectives],e=new ri(t.length,.32);e.mesh.material.map=pc;for(let n=0;n<t.length;n++){const{x:i,z:r,w:o,d:a}=t[n];e.at(n,i+.62,.006,r-.47,o*1.96+.61,a*1.88+.52,It)}return e.show(t.length),e}const cb=new Xr(1),lb=new ke({color:Se});class hb{constructor(t,e){this.map=t,this.coast=new D2(t.district),this.scenery=sb(t),this.terrain=new rb(t);const n=t.district==="canada";this.blocks=we(r=>{t.buildings.forEach((o,a)=>{n&&o.style!==1&&o.d>1?Ml(r,o,a,n):Xd(r,o,t.district)})}),this.newBlocks=we(r=>t.buildings.forEach((o,a)=>Ml(r,o,a,n))),this.properties=t.objectives.map((r,o)=>new nb(r,o,t.district,e)),this.taps=t.taps.map(r=>[we(o=>yl(o,r)),we(o=>yl(o,r,n?"frozen":"closed"))]),this.claims=new ob(t.tiles.length),this.shades=ab(t),t.district==="croatia"&&(this.spray=new sn(cb,lb,6),this.spray.frustumCulled=!1,this.spray.instanceMatrix.setUsage(De),this.group.add(this.spray)),this.supplies=new ri(t.taps.length*3+2,1,1),this.group.add(this.scenery,this.coast.group,this.terrain.group,this.blocks,this.newBlocks,this.claims.mesh,this.supplies.mesh,this.shades.mesh);for(const r of this.properties)this.group.add(r.group);for(const r of this.taps)this.group.add(...r);const i=t.taps.length*3;this.supplies.at(i,t.helper.x,.013,t.helper.z,.92,.91,It),this.supplies.at(i+1,t.helper.x,.015,t.helper.z,.76,.75,Lt),this.updateTaps()}map;group=new Ce;scenery;coast;nextTerrainCheck=0;nextClaimCheck=0;terrain;blocks;newBlocks;properties;spray;pump=new Qt;shades;taps;supplies;claims;update(t,e,n,i=!1){const{stamp:r}=t,o=Hn(.42,.83,r);this.blocks.visible=o===0,this.newBlocks.visible=o>0,this.newBlocks.scale.y=n?1:.4+o*.6,this.coast.update(e,n),e>=this.nextTerrainCheck&&(this.terrain.update(),this.nextTerrainCheck=e+.2),e>=this.nextClaimCheck&&(this.claims.update(this.map.tiles),this.nextClaimCheck=e+1/15);for(let a=0;a<this.properties.length;a++)this.properties[a].update(this.map.objectives[a],r,n,i,!t.call||t.call.target===a);this.updateTaps(),this.updateFountain(e,r,n)}updateTaps(){let t=!1;for(let e=0;e<this.taps.length;e++){const[n,i]=this.taps[e],{x:r,z:o,active:a}=this.map.taps[e];if(n.visible===a&&i.visible!==a)continue;n.visible=a,i.visible=!a,t=!0;const c=e*3;this.supplies.at(c,r,.013,o,.96,.96,a?vn:It),this.supplies.at(c+1,r,.016,o,.79,.79,a?7515836:12101024),this.supplies.at(c+2,r,.018,o,.66,.66,a?11649978:12240840)}t&&this.supplies.show(this.taps.length*3+2)}updateFountain(t,e,n){if(!this.spray)return;const i=this.map.objectives[2];if(this.spray.visible=!n&&!i.construction&&i.hp>0&&e<=.31,!!this.spray.visible){for(let r=0;r<this.spray.count;r++){const o=(t*1.3+r/this.spray.count)%1,a=r*2.4,c=o*o*.88;this.pump.position.set(i.x+Math.cos(a)*c,.78+Math.sin(o*Math.PI)*.43-.45*o,i.z+Math.sin(a)*c),this.pump.scale.set(.039,.077-.045*o,.039),this.pump.updateMatrix(),this.spray.setMatrixAt(r,this.pump.matrix)}this.spray.instanceMatrix.needsUpdate=!0}}dispose(){this.coast.dispose(),this.scenery.geometry.dispose(),this.terrain.dispose(),this.blocks.geometry.dispose(),this.newBlocks.geometry.dispose();for(const t of this.properties)t.dispose();for(const t of this.taps)for(const e of t)e.geometry.dispose();this.claims.dispose(),this.supplies.dispose(),this.shades.dispose(),this.spray?.dispose()}}const Cl=8,Cr=5,ub=6,Af=new _n(1,1,30,7),fb={narrow:[.8,1,.24,.26],triple:[.88,.91,.35,.43],wide:[.76,.42,.16,.63],rotary:[1.01,.9,1.1,.53],hammer:[2.28,1,.36,1],burst:[2.35,1,.6,.88],thruster:[1.06,1,0,0]},db=new nn({transparent:!0,depthWrite:!1,side:en,forceSinglePass:!0,vertexShader:`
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
    }`}),fr=s=>new $i(new Float32Array(Cl*s),s).setUsage(De);class pb{geo=new Ud;mouths=fr(4);tips=fr(4);streams=fr(4);styles=fr(4);sweeps=fr(2);mesh=new de(this.geo,db);lanes=Array.from({length:Cl},(t,e)=>({x:0,z:0,y:0,ex:0,ez:0,ey:0,lastX:0,lastZ:0,lagX:0,lagZ:0,front:0,tail:0,travel:0,flow:e*.67,width:1,alpha:1,mode:"narrow",seen:!1,alive:!1}));burstTime=0;constructor(){this.geo.setIndex(Af.index);for(const t of["position","uv"])this.geo.setAttribute(t,Af.getAttribute(t));this.geo.setAttribute("mouth",this.mouths),this.geo.setAttribute("tip",this.tips),this.geo.setAttribute("stream",this.streams),this.geo.setAttribute("style",this.styles),this.geo.setAttribute("sweep",this.sweeps),this.mesh.name="Traveling water",this.mesh.renderOrder=6,this.mesh.frustumCulled=!1,this.clear()}feed(t,e,n,i,r,o,a,c){const l=this.lanes[t],h=n.x-e.x,u=n.z-e.z,f=Math.hypot(h,u);if(f<.1){l.alive=!1;return}(!l.alive||l.mode!==i||l.tail>0)&&(l.front=l.tail=0,l.lastX=h,l.lastZ=u);const d=c||i==="thruster"?1:-Math.expm1(-a*12.5);l.lastX+=(h-l.lastX)*d,l.lastZ+=(u-l.lastZ)*d;const p=l.lastX-h,x=l.lastZ-u,g=Math.min(1,Math.min(f*.24,1.65)/(Math.hypot(p,x)||1));l.lagX=p*g,l.lagZ=x*g,l.x=e.x,l.y=e.y,l.z=e.z,l.ex=n.x,l.ey=i==="thruster"?e.y-.145:.095,l.ez=n.z,l.mode=i,l.width=r,l.alpha=o,l.travel=Math.max(.052,Math.min(.18,f/(i==="hammer"?75:53))),l.seen=l.alive=!0,t===Cr&&(this.burstTime=.18)}draw(t,e){let n=0;for(let i=0;i<Cl;i++){const r=this.lanes[i];if(!r.alive)continue;const o=r.seen||i===Cr&&this.burstTime>0;if(r.seen=!1,r.front=i!==Cr||e?1:Math.min(1,r.front+t/r.travel),o||(r.tail=e||r.mode==="thruster"?1:Math.min(1,r.tail+t/r.travel)),r.tail>=r.front){r.alive=!1;continue}e||(r.flow=(r.flow+t)%1024),this.mouths.setXYZW(n,r.x,r.y,r.z,r.width),this.tips.setXYZW(n,r.ex,r.ey,r.ez,r.alpha*(1-.58*r.tail)),this.streams.setXYZW(n,r.tail,r.front,r.flow,+(r.mode==="thruster")),this.styles.setXYZW(n,...fb[r.mode]),this.sweeps.setXY(n++,r.lagX,r.lagZ)}this.burstTime=Math.max(0,this.burstTime-t),this.geo.instanceCount=n,this.mesh.visible=n>0,n&&(this.mouths.needsUpdate=this.tips.needsUpdate=this.streams.needsUpdate=this.styles.needsUpdate=this.sweeps.needsUpdate=!0)}clear(){for(const t of this.lanes)t.alive=t.seen=!1;this.burstTime=this.geo.instanceCount=0,this.mesh.visible=!1}}function mb(s,t={x:0,z:0}){const e=-.56+.63*Math.sin(s*.113)+.24*Math.sin(s*.29),n=1.65+.71*Math.sin(s*.47)+.33*Math.sin(s*1.13);return t.x=Math.cos(e)*n,t.z=Math.sin(e)*n,t}const mc=52;function gb(s,t,e){if(e)return 0;const n=Math.min(1,Math.max(0,(t-24)/72));return Math.round((6+46*Math.max(0,Math.min(1,s))**1.65)*(1-.55*n))}const gc=new _n(1,1),xb=new nn({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`});class vb{geo=new Ud;centers=new $i(new Float32Array(mc*4),4).setUsage(De);curls=new $i(new Float32Array(mc*4),4).setUsage(De);mesh=new de(this.geo,xb);puffs=Array.from({length:mc},()=>({x:0,y:0,z:0,vx:0,vz:0,rise:0,age:0,life:0,size:0,density:0,seed:0}));limit=0;clock=0;serial=0;wind={x:0,z:0};constructor(){this.geo.setIndex(gc.index),this.geo.setAttribute("position",gc.getAttribute("position")),this.geo.setAttribute("uv",gc.getAttribute("uv")),this.geo.setAttribute("centerSize",this.centers),this.geo.setAttribute("curl",this.curls),this.geo.instanceCount=0,this.mesh.name="Downwind spray",this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}configure(t,e,n,i){const r=gb(e,n,i);for(let o=r;o<this.limit;o++)this.puffs[o].life=0;return this.limit=r,this.clock+=t,mb(this.clock,this.wind),r}add(t,e,n,i,r,o){if(!this.limit)return;const a=this.puffs[this.serial++%this.limit],c=Math.random();a.x=t,a.y=e,a.z=n,a.vx=i,a.vz=r,a.rise=o?.47+c*.41:.15+c*.25,a.age=0,a.life=o?1.1+c*.68:.67+c*.4,a.size=o?1.09+c*.58:.56+c*.38,a.density=o?.39:.29,a.seed=Math.random()*6.2831853}draw(t){let e=0;const n=-Math.expm1(-3.1*t);for(let i=0;i<this.limit;i++){const r=this.puffs[i];if(!r.life||(r.age+=t)>=r.life)continue;const o=r.age/r.life;r.vx+=(this.wind.x-r.vx)*n,r.vz+=(this.wind.z-r.vz)*n,r.x+=r.vx*t,r.z+=r.vz*t,r.y+=r.rise*(1-.45*o)*t;const a=r.size*(.42+1.5*o),c=r.density*Math.min(1,o*13)*(1-o)**1.28;this.centers.setXYZW(e,r.x,r.y,r.z,a),this.curls.setXYZW(e++,c,r.seed,.28*Math.sin(r.seed)+o*.16,o)}this.geo.instanceCount=e,this.mesh.visible=e>0,e&&(this.centers.needsUpdate=this.curls.needsUpdate=!0)}clear(){for(const t of this.puffs)t.life=0;this.geo.instanceCount=this.clock=this.serial=this.limit=0,this.mesh.visible=!1}}const ei=6,zi=Nt*ei,No=Ie*ei,_b=1/12,Mb=new _n(1,1).rotateX(-Math.PI/2);class yb{coverage=new Uint8Array(zi*No);active=[];atlas=new Kl(this.coverage,zi,No,Wr);material=new nn({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},extent:{value:new ht(Nt,Ie)},time:{value:0}},vertexShader:`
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
      }`});mesh=new de(Mb,this.material);clock=0;sinceUpload=0;dryRemainder=0;constructor(){this.atlas.magFilter=this.atlas.minFilter=xn,this.atlas.generateMipmaps=!1,this.atlas.unpackAlignment=1,this.atlas.needsUpdate=!0,this.mesh.renderOrder=3.5,this.mesh.visible=!1}wet(t,e,n,i){const r=(t+Nt/2)*ei-.5,o=(e+Ie/2)*ei-.5,a=Math.max(1.2,n*ei);for(let c=Math.max(0,Math.ceil(o-a));c<=Math.min(No-1,Math.floor(o+a));c++)for(let l=Math.max(0,Math.ceil(r-a));l<=Math.min(zi-1,Math.floor(r+a));l++){const h=((l-r)**2+(c-o)**2)/(a*a);if(h>=1)continue;const u=c*zi+l,f=Math.round(i*(1-h)*(1-h)*255);f&&(this.coverage[u]||this.active.push(u),this.coverage[u]=Math.min(255,this.coverage[u]+f))}}draw(t,e){if(!this.active.length||(e||(this.clock+=t),this.material.uniforms.time.value=this.clock,this.sinceUpload+=t,this.mesh.visible&&this.sinceUpload<_b))return;const n=this.sinceUpload*13+this.dryRemainder,i=Math.floor(n);this.dryRemainder=n-i,this.sinceUpload=0;let r=zi,o=-1,a=No,c=-1,l=0;for(const h of this.active){if(this.coverage[h]=Math.max(0,this.coverage[h]-i),!this.coverage[h])continue;this.active[l++]=h;const u=h%zi,f=Math.floor(h/zi);r=Math.min(r,u),o=Math.max(o,u),a=Math.min(a,f),c=Math.max(c,f)}this.active.length=l,this.mesh.visible=l>0,l&&(this.mesh.position.set((r+o+1)/(2*ei)-Nt/2,.034,(a+c+1)/(2*ei)-Ie/2),this.mesh.scale.set((o-r+3)/ei,1,(c-a+3)/ei),this.atlas.needsUpdate=!0)}clear(){this.coverage.fill(0),this.active.length=0,this.sinceUpload=this.dryRemainder=this.clock=0,this.mesh.visible=!1}}const Rl=144,tp=12,Pl=29,Ll=24,Il=8,Cf=Rl+tp+Pl+Ll+Il,dr=Math.PI*2,Rf=new I(1,0,0),bb=new _n(1,1),Sb=new nn({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`});function pr(s){return{type:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:1,life:0,size:0,seed:0}}class wb{brush=new Qt;axis=new I;geometry=bb.clone();params=new $i(new Float32Array(Cf*4),4).setUsage(De);mesh=new sn(this.geometry,Sb,Cf);sparks=Array.from({length:Rl},()=>pr(0));cores=Array.from({length:tp},()=>pr(1));smoke=Array.from({length:Pl},()=>pr(2));arcs=Array.from({length:Ll},()=>pr(3));rings=Array.from({length:Il},()=>pr(4));arc=0;ring=0;spark=0;core=0;puff=0;rng=45021;active=!1;wasReduced=!1;constructor(){this.geometry.setAttribute("wreckFx",this.params),this.mesh.name="robot-impact-effects",this.mesh.count=0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(De),this.mesh.renderOrder=5}roll(){return this.rng=Math.imul(this.rng,1664525)+1013904223>>>0,this.rng/4294967296}fill(t,e,n,i,r,o,a=0,c=0,l=0){t.x=e,t.y=n,t.z=i,t.age=0,t.life=r,t.size=o,t.vx=a,t.vy=c,t.vz=l,t.seed=this.roll()}discharge(t,e,n,i,r){const{at:o}=t;let a,c=2.9**2;for(const u of this.cores){if(u.age>=u.life)continue;const f=(o.x-u.x)**2+(o.z-u.z)**2;f<c&&f>.4**2&&(c=f,a=u)}const l=1+ +(i>=.55)+Number(r&&i>=.8),h=t.from?n:this.roll()*dr;for(let u=0;u<l;u++){const f=u===0&&a,d=h+(t.from?(this.roll()-.5)*2.2:u*dr/l),p=.8+this.roll()*(r?1.1:.68),x=f?f.x-o.x:Math.cos(d)*p,g=f?f.y-e:this.roll()*.89-.26,m=f?f.z-o.z:Math.sin(d)*p;this.fill(this.arcs[this.arc++%Math.round(4+(Ll-4)*i)],o.x+x/2,e+g/2,o.z+m/2,.2+this.roll()*.08,.54+p*.14,x,g,m)}r&&this.fill(this.rings[this.ring++%Math.round(2+(Il-2)*i)],o.x,e,o.z,.29,1.85+i*.52)}burst(t,e,n){const{at:i,kind:r,from:o,strength:a}=t,c=r==="stamp",l=r==="ram"||r==="shutdown"&&!!o,h=t.streak??0,u=h>=20?3:h>=10?2:h>=3?1:0,f=c?1.32:l?.88+(a??1)*.32:1,d=c?.19:l?.46:.55,p=o?Math.atan2(i.z-o.z,i.x-o.x):0;if(!n){u>=2&&this.discharge(t,d,p,e,u===3),this.fill(this.cores[this.core++%Math.round(6+6*e)],i.x,d,i.z,.14,(.95+u*.22)*f);const g=Math.round((l||c?8:5)+(l||c?10:9)*e+u*(1+4*e)),m=this.roll()*dr;for(let y=0;y<g;y++){const _=l&&o?p+(this.roll()-.5)*1.95:m+dr*(y+this.roll()*.63)/g,v=f*(2.5+u*.52+this.roll()*5.6),E=Math.cos(_)*v,T=Math.sin(_)*v;this.fill(this.sparks[this.spark++%Math.round(52+(Rl-52)*e)],i.x+.028*E,d+this.roll()*.17,i.z+.028*T,.17+this.roll()*.31,.076+this.roll()*.078,E,1.3+this.roll()*4.1,T)}}const x=n?1:Math.round(1.5+e*(c?3.2:1.6));for(let g=0;g<x;g++){const m=g*dr/x+this.roll()*.92,y=Math.cos(m)*f,_=Math.sin(m)*f;this.fill(this.smoke[this.puff++%Math.round(12+(Pl-12)*e)],i.x+y*.24,d*.76,i.z+_*.24,n?.31:.41+this.roll()*.23,.66*f,n?0:y*.92,n?0:.65+this.roll()*.34,n?0:_*.92)}this.active=!0}draw(t,e,n,i){if(n&&!this.wasReduced&&this.clear(),this.wasReduced=n,t.length){let o=0,a=0;for(const l of t){if(o>=3)break;l.lethalRam||l.kind!=="ram"&&!(l.kind==="stamp"&&l.strength!==void 0)||(this.burst(l,i,n),o++)}const c=Math.round(3+i*4);for(let l=t.length-1;l>=0&&a<c;l--){const h=t[l];h.kind==="shutdown"&&(this.burst(h,i,n),a++)}}if(!this.active)return;this.mesh.count=0;const r=Math.min(e,.07);this.advance(this.smoke,e,r,n),n||(this.advance(this.rings,e,r,!1),this.advance(this.cores,e,r,!1),this.advance(this.arcs,e,r,!1),this.advance(this.sparks,e,r,!1)),this.active=this.mesh.visible=this.mesh.count>0,this.active&&(this.mesh.instanceMatrix.needsUpdate=this.params.needsUpdate=!0)}advance(t,e,n,i){for(const r of t){if(r.age>=r.life||(r.age+=e)>=r.life)continue;const o=r.age/r.life;r.type===0&&(r.vy-=n*12.2),r.type!==3&&(r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n),r.type===0&&r.y<.055&&(r.y=.055,r.vy=Math.abs(r.vy)*.38,r.vx*=.8,r.vz*=.8);let a=r.size,c=r.size,l=1;if(this.brush.rotation.set(0,0,0),r.type===0){this.axis.set(r.vx,r.vy,r.vz);const u=this.axis.length();this.brush.quaternion.setFromUnitVectors(Rf,this.axis.normalize()),a*=1.8+u*.32,c*=1-.63*o,l=.95*(1-o*o)}else r.type===1?(a*=.89+.42*o,c=a,l=.76*(1-o)**1.28):r.type===3?(this.axis.set(r.vx,r.vy,r.vz),a=this.axis.length(),this.brush.quaternion.setFromUnitVectors(Rf,this.axis.normalize()),l=.95*(1-o*o)):r.type===4?(a*=.3+.95*Math.sqrt(o),c=a*.84,l=.85*(1-o)**1.3):(a*=i?1.1:.86+1.35*o,c=a*.8,l=(i?.22:.54)*(1-o)**1.25);this.brush.position.set(r.x,r.y,r.z),this.brush.scale.set(a,c,1),this.brush.updateMatrix();const h=this.mesh.count++;this.mesh.setMatrixAt(h,this.brush.matrix),this.params.setXYZW(h,r.type,l,o,r.seed)}}clear(){for(const t of this.sparks)t.life=0;for(const t of this.cores)t.life=0;for(const t of this.smoke)t.life=0;for(const t of this.arcs)t.life=0;for(const t of this.rings)t.life=0;this.spark=this.core=this.puff=this.arc=this.ring=0,this.active=this.mesh.visible=!1,this.mesh.count=0}}const Eb=Math.PI*2,Mi=13170431,gi=[Se,7855603,Mi],Tb=[Lt,15981972,Mi],zo=[Be,14190436,$t],Rr=[10312324,13339823,6370385],ep=Ls.drone,Pf=ep.windup*.66,np=new Xr(.5,0),Ab=new I(0,1,0),Cb=$s(.88,1,40),xc=360,Fo=19;class Rb{mesh=new sn(np,new ke,xc);brush=new Qt;velocity=new I;color=new Ut;pool=Array.from({length:xc},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,life:0,full:1,color:Mi}));cursor=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(De)}add(t,e,n,i,r,o,a,c,l){const h=this.pool[this.cursor++%xc];h.x=t,h.y=e,h.z=n,h.vx=i,h.vy=r,h.vz=o,h.size=a,h.life=h.full=c,h.color=l}show(t){let e=0;for(const n of this.pool){if(n.life<=0)continue;if(n.life-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=9.5*t,n.life<=0||n.y<.015){n.life=0;continue}const i=this.velocity.set(n.vx,n.vy,n.vz).length(),r=n.size*(.45+.55*n.life/n.full);i>.01&&this.brush.quaternion.setFromUnitVectors(Ab,this.velocity.multiplyScalar(1/i)),this.brush.position.set(n.x,n.y,n.z),this.brush.scale.set(r,r*(1.13+Math.min(i,13)*.17),r),this.brush.updateMatrix(),this.mesh.setMatrixAt(e,this.brush.matrix),this.mesh.setColorAt(e++,this.color.setHex(n.color))}this.mesh.count=e,e&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}clear(){for(const t of this.pool)t.life=0;this.mesh.count=0,this.cursor=0}}class Pb{mesh=new sn(np,new ke,144);brush=new Qt;tint=new Ut;origins=new Map;frame=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(De)}show(t,e){if(this.mesh.count=0,t.phase!=="combat"){this.origins.clear();return}const n=++this.frame;for(const i of t.enemies){if(i.kind!=="drone"||!i.impact||i.windup<=0||i.windup>Pf)continue;let r=this.origins.get(i);r||(r={x:i.x,z:i.z,frame:n},this.origins.set(i,r)),r.frame=n;const o=1-i.windup/Pf;this.put(r,i.impact,o,.32,Rr[0]),!e&&(o>.09&&this.put(r,i.impact,o-.09,.17,Rr[1]),o>.18&&this.put(r,i.impact,o-.18,.105,Rr[2]))}for(const[i,r]of this.origins)r.frame!==n&&this.origins.delete(i);this.mesh.count&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}put(t,e,n,i,r){if(this.brush.position.set(Dn.lerp(t.x,e.x,n),1.1+1.38*n-2.37*n**2,Dn.lerp(t.z,e.z,n)),this.brush.rotation.set(n*2.1,n*3.4,.3),this.brush.scale.set(i,i*.89,i*1.15),this.brush.updateMatrix(),this.mesh.count>=this.mesh.instanceMatrix.count)return;const o=this.mesh.count++;this.mesh.setMatrixAt(o,this.brush.matrix),this.mesh.setColorAt(o,this.tint.setHex(r))}clear(){this.mesh.count=0,this.origins.clear()}}class Lb{alpha=new $i(new Float32Array(Fo),1).setUsage(De);brush=new Qt;tint=new Ut;mesh=new sn(Cb.clone(),new nn({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),Fo);pool=Array.from({length:Fo},()=>({x:0,z:0,lift:0,age:0,duration:0,end:0,strength:0,color:0}));cursor=0;constructor(){this.mesh.geometry.setAttribute("strength",this.alpha),this.mesh.setColorAt(0,this.tint),this.mesh.instanceMatrix.setUsage(De),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.count=0}add(t,e,n,i,r=.8,o=.055){const a=this.pool[this.cursor++%Fo];a.x=t.x,a.z=t.z,a.lift=o,a.age=0,a.duration=n,a.end=e,a.strength=r,a.color=i}show(t){let e=0;for(const n of this.pool){if(n.age>=n.duration)continue;n.age+=t;const i=n.age/n.duration;if(i>=1)continue;const r=n.end*(.11+i*.89);this.brush.scale.set(r,1,r),this.brush.position.set(n.x,n.lift,n.z),this.brush.updateMatrix(),this.mesh.setMatrixAt(e,this.brush.matrix),this.mesh.setColorAt(e,this.tint.setHex(n.color)),this.alpha.setX(e++,n.strength*(1-i)**2)}this.mesh.count=e,e&&(this.mesh.instanceMatrix.needsUpdate=this.alpha.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0)}clear(){for(const t of this.pool)t.duration=0;this.mesh.count=this.cursor=0}}class Ib{group=new Ce;droplets=new Rb;ripples=new Lb;packets=new Pb;film=new yb;wreck=new wb;detail=1;jets=new pb;mist=new vb;muzzle=new I;mistDebt=0;laneCursor=0;origin=new I;sprayDebt=0;exhaustMouth=new I;exhaustTip={x:0,z:0};exhaustMistDebt=0;exhaustWakeDebt=0;exhaustSide=0;ignition=0;constructor(){this.group.add(this.jets.mesh,this.mist.mesh,this.droplets.mesh,this.ripples.mesh,this.film.mesh,this.wreck.mesh),this.group.add(this.packets.mesh)}scatter(t,e,n,i,r=.12){e=Math.max(1,Math.round(e*(.32+.68*this.detail)));for(let o=0;o<e;o++){const a=(o/e+(Math.random()-.5)*.13)*Eb,c=n*(.4+Math.random()*.6),l=Math.cos(a)*c,h=Math.sin(a)*c,u=.65+Math.random()*n*.62;this.droplets.add(t.x,r,t.z,l,u,h,.07+Math.random()*.074,.3+Math.random()*.35,i[o%i.length])}}stream(t,e,n,i){const{player:r}=t,o=r.streamLanes;if(!r.spraying||!o.length||t.phase!=="combat"&&t.phase!=="prep"){this.sprayDebt=this.mistDebt=0;return}const a=r.water>0?1:.44;for(let c=0;c<o.length&&c<Cr;c++){const{from:l,at:h}=o[c];uc(r,this.origin,c);const u=Math.hypot(h.x-l.x,h.z-l.z),f=Math.min(1,u*.73);this.muzzle.set(l.x+(this.origin.x-r.x)*f,this.origin.y,l.z+(this.origin.z-r.z)*f),this.jets.feed(c,this.muzzle,h,r.nozzle,a*(1+t.levels.width*.13),a*.96,e,n)}if(!n)for(this.sprayDebt+=e*(48+a*86)*(.2+.8*this.detail),this.mistDebt+=e*i*(.53+a*.34);this.sprayDebt>=1||this.mistDebt>=1;){const c=this.mistDebt>=1;c?this.mistDebt--:this.sprayDebt--;const l=this.laneCursor++%o.length,{at:h,width:u,from:f}=o[l];uc(r,this.origin,l);const d=h.x-f.x,p=h.z-f.z,x=Math.hypot(d,p);if(x<.15)continue;const g=c&&Math.random()<.67,m=g?.98:c?.35+Math.random()*.61:.09+Math.random()*.87,y=(1-m)*Math.min(1,x*.73),_=(Math.random()-.5)*m*Math.min(u*.37,.34),v=f.x+d*m+(this.origin.x-r.x)*y+p/x*_,E=f.z+p*m+(this.origin.z-r.z)*y-d/x*_,T=this.origin.y+(.095-this.origin.y)*m*m+.48*m*(1-m);if(c){const C=g?-.48:1.8;this.mist.add(v,T+.08,E,C*d/x,C*p/x,g)}else{const C=1.65+Math.random()*1.45;this.droplets.add(v,T,E,d*C,-.27-m*1.91,p*C,(.049+Math.random()*.064)*a,Math.min(.25,.02+(1-m)/C),gi[Math.floor(Math.random()*3)])}}}showPulse(t,e,n){if(e!==void 0){this.ripples.add(t,e,.43,Se,.78,.089),n||this.scatter(t,8,3.8,gi,.44);return}this.scatter(t,n?11:38,7.9,gi,.28),this.ripples.add(t,3.8,.38,Mi,.97,.089),this.ripples.add(t,3.68,.47,Se,1,.105),n||this.ripples.add(t,2.85,.42,Se,.77,.119)}showSignal(t,e){const{at:n,kind:i,strength:r}=t,o=e?.28:1;switch(i){case"glide":{this.ignition=0,this.exhaustWakeDebt=1,this.film.wet(n.x,n.z,1.03,.93),this.ripples.add(n,1.16,.28,Mi,.92);break}case"ram":{e||this.scatter(n,10,4.8,gi,.19),this.ripples.add(n,1.46,.31,Mi,.9),this.film.wet(n.x,n.z,.74,.6);break}case"spray":{const a=r??1,c=t.from??this.origin;this.film.wet(n.x,n.z,.96,.65*a);for(let l=1;l<=5;l++){const h=.42+l*.092;this.film.wet(Dn.lerp(c.x,n.x,h),Dn.lerp(c.z,n.z,h),.34+h*.18,h*h*.19*a)}e||this.scatter(n,(r??1)>.5?7:2,1.55,gi),this.ripples.add(n,.32+(r??1)*.27,.32,Mi,.55);break}case"burst":this.film.wet(n.x,n.z,1.65,.94),this.jets.feed(Cr,this.origin,n,"burst",1,.94,0,e),e||this.mist.add(n.x,.32,n.z,0,0,!0),this.scatter(n,Math.ceil(33*o),4.25,gi,.25),this.ripples.add(n,1.93,.41,Se),this.ripples.add(n,1.49,.3,Mi,1,.081);break;case"pulse":this.film.wet(n.x,n.z,r??3.8,.82),this.showPulse(n,r,e);break;case"splash":this.film.wet(n.x,n.z,Math.min(2.4,(r??3)*.65),.74),e||this.scatter(n,7,Math.min(7.5,(r??3)*2),gi,.56),this.ripples.add(n,(r??3)*.63,.34,Se,.53);break;case"sludge":this.scatter(n,e?5:17,3.3,Rr,.17),this.ripples.add(n,r??ep.radius,.49,Rr[1],.92,.083);break;case"hit":this.scatter(n,Math.ceil(9*o),2.7,zo,.56),this.ripples.add(n,1.43,.39,Be,.89,.087);break;case"claim":this.scatter(n,Math.ceil(17*o),3.64,zo,.46),this.ripples.add(n,r??2.24,.62,r===void 0?Be:Lt);break;case"refill":this.film.wet(n.x,n.z,.76,.35),this.scatter(n,Math.ceil(9*o),1.2,gi,.74),this.ripples.add(n,1.1,.38,Se,.8);break;case"build":this.scatter(n,Math.ceil(12*o),2.56,Tb,.12),this.ripples.add(n,1.27,.47,$t,.83);break;case"wave":this.ripples.add(n,2.23,.42,Lt,.68);break;case"upgrade":this.ripples.add(n,1.68,.48,Lt,.72);break;case"stamp":r!==void 0&&(this.ripples.add(n,r,.45,16749950,.95,.091),e||this.scatter(n,21,5.2,zo,.33));break;case"defeat":this.scatter(n,Math.ceil(23*o),3.9,zo,.44),this.ripples.add(n,2.1,.54,Be,.91);break}}thrusterWake(t,e,n,i){const{player:r}=t;if(!r.thrusting){this.exhaustWakeDebt=this.exhaustMistDebt=this.ignition=0;return}const{x:o,z:a,glideVelocity:c}=r,l=Qd(r),h=Math.sin(l),u=Math.cos(l),f=Math.min(1,Math.hypot(c.x,c.z)/Ds);this.ignition=Math.min(1,this.ignition+e*10);const d=n?1:.35+.65*this.ignition,p=vi.back+(1.14+.74*f)*d;for(let x=-1;x<=1;x+=2)this.exhaustMouth.set(o-h*vi.back+u*vi.side*x,vi.height,a-u*vi.back-h*vi.side*x),this.exhaustTip.x=o-h*p+u*.395*x,this.exhaustTip.z=a-u*p-h*.395*x,this.jets.feed(ub+ +(x===1),this.exhaustMouth,this.exhaustTip,"thruster",.92+f*.23,.98,e,n);for(this.exhaustWakeDebt=Math.min(3,this.exhaustWakeDebt+e*(n?12:22+24*this.detail));this.exhaustWakeDebt>=1;)this.exhaustWakeDebt--,this.film.wet(o-h*(p-.14),a-u*(p-.14),.87,.7);if(!n)for(this.exhaustMistDebt+=e*i*.42;this.exhaustMistDebt>=1;){this.exhaustMistDebt--;const x=this.exhaustSide++%2?1:-1;this.mist.add(o-h*p+u*.39*x,.35,a-u*p-h*.39*x,-h*2.35,-u*2.35,!0)}}draw(t,e,n,i=1){const r=this.mist.configure(e,i,t.enemies.length,n),o=Math.min(1,Math.max(0,(t.enemies.length-24)/80));this.detail=Dn.clamp(i*(1-.46*o),0,1),uc(t.player,this.origin);for(const a of t.events)this.showSignal(a,n);this.wreck.draw(t.events,e,n,this.detail),this.thrusterWake(t,e,n,r),this.stream(t,e,n,r),this.jets.draw(e,n),this.mist.draw(e),this.packets.show(t,n),this.droplets.show(e),this.ripples.show(e),this.film.draw(e,n)}clear(){this.jets.clear(),this.mist.clear(),this.droplets.clear(),this.ripples.clear(),this.film.clear(),this.wreck.clear(),this.packets.clear(),this.ignition=0,this.exhaustSide=this.exhaustWakeDebt=this.exhaustMistDebt=this.sprayDebt=this.mistDebt=this.laneCursor=0}}const gn=8,Xe=Nt*gn,zn=Ie*gn,mr=0,vc=42,Oo=6,Lf=.6,Db=1/12,Ub=1.68,kb=.57,Nb=96,zb=new _n(1,1).rotateX(-Math.PI/2),bs=s=>(s+Nt/2)*gn-.5,Ss=s=>(s+Ie/2)*gn-.5,_c=s=>(s+.5)/gn-Nt/2,Mc=s=>(s+.5)/gn-Ie/2;function If(s,t,e,n){const i=new Kl(s,t,e,Wr);return i.minFilter=i.magFilter=n,i.generateMipmaps=!1,i.unpackAlignment=1,i.needsUpdate=!0,i}class Fb{ink=new Uint8Array(Xe*zn);expiry=new Float32Array(Xe*zn);active=new Uint32Array(Xe*zn);coverage=new Uint8Array(Xe*zn);atlas=If(this.coverage,Xe,zn,xn);openTiles=new Uint8Array(Nt*Ie);landMask=If(this.openTiles,Nt,Ie,ln);rinsePressure=new Uint8Array(Xe*zn);rinsed=[];barriers=new Set;spills=[];spillSlot=0;previous;previousScenery;previousRevision=-1;material=new nn({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},openTiles:{value:this.landMask},extent:{value:new ht(Nt,Ie)},islandRadius:{value:Gf}},vertexShader:`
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
      }`});mesh=new de(zb,this.material);count=0;clock=0;serial=0;untilUpload=0;constructor(){this.mesh.name="bot-rust-stains",this.mesh.visible=!1,this.mesh.renderOrder=2.75,this.mesh.frustumCulled=!1}updateGround(t){let e=0,n=!1;for(const r of t.deployables){if(r.kind!=="planter"&&r.kind!=="barrier")continue;const o=Ot(r.x,r.z);e++,this.barriers.has(o)||(n=!0)}const i=t.scenery?.revision??-1;if(!(!n&&e===this.barriers.size&&t.map===this.previous&&t.scenery===this.previousScenery&&i===this.previousRevision)){this.barriers.clear();for(const r of t.deployables)(r.kind==="planter"||r.kind==="barrier")&&this.barriers.add(Ot(r.x,r.z));this.previous=t.map,this.material.uniforms.islandRadius.value=wn(t.map.district),this.previousScenery=t.scenery,this.previousRevision=i;for(let r=0;r<this.openTiles.length;r++){const o=!t.map.tiles[r].solid&&!t.scenery?.blocked(r)&&!this.barriers.has(r);this.openTiles[r]=o?255:0}this.landMask.needsUpdate=!0}}open(t,e){return this.openTiles[Ot(t,e)]===255}openSegment(t,e,n,i){if(!this.open(t,e)||!this.open(n,i))return!1;let r=Math.floor(t),o=Math.floor(e);const a=Math.floor(n),c=Math.floor(i),l=Math.sign(a-r),h=Math.sign(c-o),u=l?1/Math.abs(n-t):1/0,f=h?1/Math.abs(i-e):1/0;let d=l?((l>0?r+1:r)-t)/(n-t):1/0,p=h?((h>0?o+1:o)-e)/(i-e):1/0;for(;r!==a||o!==c;){if(Math.abs(d-p)<1e-8){if(!this.open(r+l,o)&&!this.open(r,o+h))return!1;r+=l,o+=h,d+=u,p+=f}else d<p?(r+=l,d=r===a?1/0:d+u):(o+=h,p=o===c?1/0:p+f);if(!this.open(r,o))return!1}return!0}deposit(t,e,n){this.expiry[t]||(this.active[this.count++]=t);const i=this.ink[t]*Math.min(1,Math.max(0,(this.expiry[t]-this.clock)/Oo));this.ink[t]=Math.min(255,Math.round(i)+e),this.expiry[t]=Math.max(this.expiry[t],n)}densityAt(t,e){const n=Math.round(Ss(e))*Xe+Math.round(bs(t));return this.ink[n]*Math.min(1,Math.max(0,(this.expiry[n]-this.clock)/Oo))}join(t,e,n,i){const r=(t.x-e.x)/n,o=(t.z-e.z)/n,a=.56,c=Math.max(0,Math.ceil(bs(Math.min(t.x,e.x)-a))),l=Math.min(Xe-1,Math.floor(bs(Math.max(t.x,e.x)+a))),h=Math.max(0,Math.ceil(Ss(Math.min(t.z,e.z)-a))),u=Math.min(zn-1,Math.floor(Ss(Math.max(t.z,e.z)+a))),f=i%7;for(let d=h;d<=u;d++){const p=Mc(d),x=p-e.z;for(let g=c;g<=l;g++){const m=_c(g),y=m-e.x,_=(y*r+x*o)/n;if(_<=0||_>=1)continue;const v=Math.sin(_*Math.PI)*(.055+.037*Math.sin(_*11+f)),E=.28+.18*Math.sin(_*Math.PI)+.04*Math.sin(_*19+f),T=1-Math.abs(y*o-x*r-v)/E;if(T<.09)continue;const C=_<.5?e:t;if(!this.openSegment(C.x,C.z,m,p)||si({x:m,z:p},this.previous?.district)<=.035)continue;const L=Math.round(T*T*(3-2*T)*(128+16*Math.sin(_*27+f)));this.deposit(d*Xe+g,L,e.expires)}}}linkNearby(t,e,n){const i=[];for(const o of this.spills){if(o.expires-this.clock<=Oo)continue;const a=Math.hypot(t.x-o.x,t.z-o.z);if(a<kb||a>Ub||this.densityAt(o.x,o.z)<66)continue;const c=(t.x+o.x)*.5,l=(t.z+o.z)*.5;this.densityAt(c,l)>89||si({x:c,z:l},this.previous?.district)<=.045||!this.openSegment(o.x,o.z,t.x,t.z)||i.push({at:o,distance:a})}i.sort((o,a)=>o.distance-a.distance);let r;for(const o of i){const a=(o.at.x-t.x)/o.distance,c=(o.at.z-t.z)/o.distance;if(!(r&&a*r.x+c*r.z>.6)){if(this.join(t,o.at,o.distance,e),r)break;r={x:a,z:c}}}this.spills[this.spillSlot]={x:t.x,z:t.z,expires:n},this.spillSlot=(this.spillSlot+1)%Nb}leave(t){if(!this.open(t.x,t.z)||si(t,this.previous?.district)<=.045)return;const e=this.serial++,n=e*2.399,i=Math.cos(n),r=Math.sin(n),o=.64+e%7*.046,a=(o+.125)*gn,c=bs(t.x),l=Ss(t.z),h=this.clock+vc,u=si(t,this.previous?.district)<o+.2;for(let f=Math.max(0,Math.ceil(l-a));f<=Math.min(zn-1,l+a);f++)for(let d=Math.max(0,Math.ceil(c-a));d<=Math.min(Xe-1,c+a);d++){const p=(d-c)/gn,x=(f-l)/gn,g=(p*i-x*r)/o,m=(p*r+x*i)/(o*.83),y=Math.hypot(g,m)+.078*Math.sin(g*8+m*5+e)+.074*Math.sin(m*12-g*5),_=Math.min(1,Math.max(0,(1-y)/.88)),v=Math.round(_*_*(3-2*_)*255);if(v<3)continue;const E=_c(d),T=Mc(f);!this.openSegment(t.x,t.z,E,T)||u&&si({x:E,z:T},this.previous?.district)<=.035||this.deposit(f*Xe+d,v,h)}this.linkNearby(t,e,h)}rinse(t,e){const{at:n,from:i,nozzle:r,strength:o}=t;if(!i)return;const a=n.x-i.x,c=n.z-i.z,l=Math.hypot(a,c);if(l<.06)return;const h=l-.025,u=a/l,f=c/l,d=(r==="wide"?.52:.38)+Math.min(.25,e*.045),p=d*d,x=Math.min(1,o??1),g=Math.max(0,Math.ceil(bs(Math.min(i.x,n.x)-d))),m=Math.min(Xe-1,Math.floor(bs(Math.max(i.x,n.x)+d))),y=Math.max(0,Math.ceil(Ss(Math.min(i.z,n.z)-d))),_=Math.min(zn-1,Math.floor(Ss(Math.max(i.z,n.z)+d)));for(let v=y;v<=_;v++){const E=Mc(v),T=E-i.z;for(let C=g;C<=m;C++){const L=v*Xe+C;if(!this.ink[L]||this.expiry[L]-this.clock>vc-Lf)continue;const S=_c(C),P=(S-i.x)*u+T*f;if(P<=-.13||P>=l+.15)continue;const k=Math.max(0,Math.min(h,P)),O=i.x+k*u,q=i.z+k*f,B=(S-O)**2+(E-q)**2;if(B>=p||!this.openSegment(O,q,S,E))continue;const Y=Math.round((1-B/p)*x*255);Y&&(this.rinsePressure[L]||this.rinsed.push(L),this.rinsePressure[L]=Math.max(Y,this.rinsePressure[L]))}}}publish(){let t=0,e=Xe,n=-1,i=zn,r=-1,o=!1;for(let a=0;a<this.count;a++){const c=this.active[a],l=Math.min(1,Math.max(0,(this.expiry[c]-this.clock)/Oo)),h=Math.round(this.ink[c]*l);if(o||=this.coverage[c]!==h,this.coverage[c]=h,!h){this.ink[c]=this.expiry[c]=mr;continue}this.active[t++]=c;const u=c%Xe,f=c/Xe|0;e=Math.min(e,u),n=Math.max(n,u),i=Math.min(i,f),r=Math.max(r,f)}this.count=t,this.mesh.visible=t>0,!(!t||!o)&&(this.mesh.position.set((e+n+1)/(2*gn)-Nt/2,.024,(i+r+1)/(2*gn)-Ie/2),this.mesh.scale.set((n-e+3)/gn,1,(r-i+3)/gn),this.atlas.needsUpdate=!0)}draw(t,e){if(!(!this.count&&!t.events.some(n=>n.kind==="shutdown"))){this.clock+=e,this.untilUpload-=e,this.updateGround(t);for(const n of t.events)n.kind==="shutdown"&&this.leave(n.at),n.kind==="spray"&&this.rinse(n,t.levels.width);for(const n of this.rinsed)this.expiry[n]-this.clock<=vc-Lf&&(this.ink[n]=Math.max(0,this.ink[n]-Math.ceil(44*Math.sqrt(this.rinsePressure[n]/255)))),this.rinsePressure[n]=mr;this.rinsed.length=0,!(this.mesh.visible&&this.untilUpload>0)&&(this.untilUpload=Db,this.publish())}}clear(){this.ink.fill(mr),this.expiry.fill(mr),this.coverage.fill(mr),this.atlas.needsUpdate=!0,this.previous=void 0,this.previousScenery=void 0,this.spills.length=this.spillSlot=0,this.count=this.serial=this.clock=this.untilUpload=0,this.mesh.visible=!1}}class Ob{x=0;y=0;age=1;power=0;dx=0;dy=1;lock=0;chain=0;chainTime=0;distantLock=0;ramLock=0;reset(){this.x=this.y=this.power=this.chain=this.chainTime=this.distantLock=this.lock=0,this.ramLock=0,this.age=1}kick(t,e,n){if(t<this.power*Math.exp(-this.age*10)||this.lock>0&&t<=this.power)return;const i=Math.hypot(e,n);this.dx=i>.001?e/i:0,this.dy=i>.001?n/i:-1,this.power=t,this.age=0,this.lock=.085}step(t,e,n,i){if(i)return this.reset();this.age+=t,this.lock-=t,this.distantLock-=t,this.ramLock-=t,this.chainTime-=t,this.chainTime<=0&&(this.chain=0);for(const{kind:c,at:l,from:h,strength:u}of e){const f=l.x-(h?.x??n.x),d=l.z-(h?.z??n.z);switch(c){case"glide":this.kick(4.5,-f,d);break;case"ram":this.ramLock<=0&&(this.kick(6.7,-f,d),this.ramLock=.26);break;case"burst":this.kick(6.5,-f,d);break;case"pulse":u===void 0&&this.kick(9.5,0,-1);break;case"hit":(u===1||u===void 0)&&this.kick(8,f,-d);break;case"airdrop":this.kick(15/(1+Math.hypot(f,d)*.1),.14,-1);break;case"stamp":this.kick(u===void 0?11:6,0,-1);break;case"claim":u===void 0&&this.distantLock<=0&&(this.kick(5.5,-f,d),this.distantLock=.45);break;case"shutdown":if(this.distantLock>0)break;this.chain||(this.chainTime=.24),++this.chain>=3&&(this.kick(3.5,f,-d),this.distantLock=.52,this.chain=0);break}}if(!this.power||this.age>=.34){this.x=this.y=0;return}const r=this.power*Math.exp(-this.age*15)*(1-this.age/.34),o=r*Math.cos(this.age*41),a=r*Math.sin(this.age*65)*.23;this.x=this.dx*o-this.dy*a,this.y=this.dy*o+this.dx*a}}const Df=new ai(1,1,1),Bb=new Fr(.5,.5,1,10),Hb=new $o({roughness:.79,metalness:.12}),Dl=13208407,Ps=4341310,Ul=6522773,ip=16163637,ha=16770728,Uf={sawhorse:[ip,ha,Ps],drum:[Ul,ha,Ps],crate:[Dl,8541760,15185022]};function yc(s,t){const e=new sn(s,Hb,t);return e.count=0,e.frustumCulled=!1,e}const bc=80;function Vb(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class Gb{group=new Ce;boxes=yc(Df,420);drums=yc(Bb,100);chips=yc(Df,bc);pieces=Array.from({length:bc},Vb);brush=new Qt;color=new Ut;last;revision=-1;stages=[];cursor=0;constructor(){this.chips.instanceMatrix.setUsage(De),this.group.add(this.boxes,this.drums,this.chips)}draw(t,e,n,i=1){if(this.group.visible=!!t,!t)return;const r=this.last!==t;if(r){this.last=t,this.stages.length=0;for(const o of this.pieces)o.age=99}if(r||this.revision!==t.revision){this.boxes.count=this.drums.count=0;for(const[o,a]of t.props.entries())this.model(a),!r&&a.stage>this.stages[o]&&!n&&this.scatter(a,i),this.stages[o]=a.stage;this.finish(this.boxes),this.finish(this.drums),this.revision=t.revision}if(n){for(const o of this.pieces)o.age=99;this.chips.count=0}else this.animate(Math.min(e,.1))}finish(t){t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}put(t,e){const n=t.count++;this.brush.updateMatrix(),t.setMatrixAt(n,this.brush.matrix),t.setColorAt(n,this.color.setHex(e))}model(t){const e=Math.cos(t.angle),n=Math.sin(t.angle),i=(o,a,c,l,h,u,f,d=0,p=!1)=>{this.brush.position.set(t.x+o*e+c*n,a,t.z-o*n+c*e),this.brush.rotation.set(0,t.angle,d,"YXZ"),this.brush.scale.set(l,h,u),this.put(p?this.drums:this.boxes,f)};if(t.stage===2){for(let o=0;o<3;o++)i(-.25+o*.23,.032,Math.sin(o*3.9)*.33,.13+o*.06,.046,.095,Uf[t.kind][o]);return}const r=t.stage===1;if(i(.04,.018,.06,.88,.023,.6,5590857),t.kind==="drum"){i(0,.41,0,.66,.77,r?.46:.66,Ul,r?-.19:0,!0);for(const o of[.19,.6])i(0,o,0,.69,.064,r?.49:.69,Ps,r?-.19:0,!0);i(0,.43,0,.68,.14,r?.49:.68,ha,r?-.19:0,!0),i(r?-.11:0,.8,0,.65,.035,.65,Ul,r?.47:0,!0),i(.13,.84,.1,.1,.032,.1,Ps,0,!0)}else if(t.kind==="crate"){i(0,.34,0,.75,.55,.61,8541760);for(let o=0;o<4;o++)r&&o===1||(i(-.29+.19*o,.38,.31,.17,.59,.037,Dl),i(-.29+.19*o,.655,0,.17,.041,.64,14263156));i(0,.39,.348,.79,.099,.05,15185022,r?-.62:.48);for(const o of[-.28,.28])i(o,.08,0,.12,.14,.71,Ps)}else{for(const a of[-.34,.34])i(a,.08,0,.15,.12,.64,Ps),i(a,.36,0,.08,.56,.1,Dl,r?.18:0);const o=r?-.27:0;i(0,.55,0,.97,.28,.13,ip,o);for(const a of[-.32,0,.32])for(const c of[-.068,.068])i(a,.55+a*o,c,.102,.26,.013,ha,-.34+o)}}scatter(t,e){let n=t.cell*21+7*t.stage;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=Math.ceil((t.stage===2?11:4)*(.35+.65*e));for(let o=0;o<r;o++){const a=this.pieces[this.cursor++%bc],c=i()*Math.PI*2,l=.4+1.75*i();a.x=t.x+.16*Math.cos(c),a.z=t.z+.16*Math.sin(c),a.y=.3+i()*.29,a.vx=Math.cos(c)*l,a.vz=Math.sin(c)*l,a.vy=1.25+i()*1.85,a.age=0,a.spin=i()*14-7,a.size=(t.stage===2?.13:.065)*(.6+i()),a.tint=Uf[t.kind][o%3]}}animate(t){this.chips.count=0;for(const e of this.pieces){if(e.age>=1.5)continue;if(e.age+=t,e.x+=e.vx*t,e.z+=e.vz*t,e.vy-=9.81*t,e.y+=e.vy*t,e.y<.052){e.y=.052,e.vy=e.vy<-.45?-e.vy*.25:0;const i=Math.exp(-11*t);e.vx*=i,e.vz*=i}const n=e.size*Math.max(0,Math.min(1,(1.5-e.age)*3));this.brush.position.set(e.x,e.y,e.z),this.brush.rotation.set(e.spin*e.age,e.spin*.4,e.spin*e.age*.7),this.brush.scale.set(n*1.6,n*.56,n),this.put(this.chips,e.tint)}this.chips.count&&this.finish(this.chips)}}const Wb={xp:new Ut(5566666),magnet:new Ut(11967231),cache:new Ut(16763715)};class Xb{group=new Ce;chips=new sn(new Xr(.2),new $o({roughness:.27,metalness:.28,emissive:1454378}),Jf);rotor=new Ce;bell=new de(new pa(.96,1,48),new ke({color:4912598,transparent:!0,opacity:.75,depthWrite:!1,side:en}));lines=new Float32Array(18);geometry=new Re;line=new n1(this.geometry,new yd({color:9239039,transparent:!0,opacity:.9}));transform=new Qt;constructor(){this.chips.instanceMatrix.setUsage(De),this.chips.frustumCulled=!1;const t=new de(new Zi(.16,8,6),new $o({color:16495938,emissive:3678217}));t.scale.set(1.25,.78,1),this.rotor.add(t);const e=new de(new ai(.78,.035,.13),new $o({color:4844239,emissive:1325106}));e.position.y=.12,this.rotor.add(e),this.bell.rotation.x=-Math.PI/2,this.geometry.setAttribute("position",new hn(this.lines,3).setUsage(De)),this.line.frustumCulled=!1,this.group.add(this.chips,this.rotor,this.bell,this.line)}draw(t,e,n){if(this.group.visible=!!t,!t)return;const i=n?0:t.time,r=this.transform;this.chips.count=t.drops.length;for(let a=0;a<t.drops.length;a++){const c=t.drops[a],l=c.kind!=="xp",h=l?1.7:Math.min(1.28,.85+c.value*.045);r.position.set(c.x,.24+(l?.1:0)+Math.sin(i*3+c.id)*.035,c.z),r.rotation.set(0,c.id+i*1.35,l?.18:0),r.scale.set(h,h*(l?1.1:.88),h),r.updateMatrix(),this.chips.setMatrixAt(a,r.matrix),this.chips.setColorAt(a,Wb[c.kind])}this.chips.count&&(this.chips.instanceMatrix.needsUpdate=!0,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0)),this.rotor.visible=!!t.rank.rotor,this.rotor.position.set(e.x+Math.cos(t.time*2.35)*.84,1.3+Math.sin(i*4)*.06,e.z+Math.sin(t.time*2.35)*.84),this.rotor.rotation.y=i*6,this.bell.visible=t.ringFlash>0,this.bell.visible&&(this.bell.position.set(t.ringOrigin.x,.13,t.ringOrigin.z),this.bell.scale.setScalar(t.ringRadius*(n?.87:1-t.ringFlash/.42)),this.bell.material.opacity=.3+t.ringFlash);const o=Math.min(3,t.beams.length);if(this.line.visible=o>0,o){for(let a=0;a<o;a++){const c=t.beams[a];this.lines.set([t.drone.x,1.3,t.drone.z,c.x,.55,c.z],a*6)}this.geometry.attributes.position.needsUpdate=!0,this.geometry.setDrawRange(0,o*2)}}}const kf=25,Nf=24,qb=11.9,Yb=17.5;class $b{constructor(t){this.canvas=t,this.renderer=new Ey({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=qe,this.camera.position.set(0,kf,Nf),this.camera.lookAt(0,0,0),this.streetAngle.copy(this.camera.quaternion),this.camera.updateMatrixWorld(),this.up.set(0,1,0).applyQuaternion(this.camera.quaternion),this.actors=new C2(this.camera.quaternion);const e=new F1(16773335,8885655,2.25),n=new Nu(16770758,2.05),i=new Nu(12445679,.72);n.position.set(-11,24,13),i.position.set(16,8,-14),this.scene.background=this.backdrop,this.scene.fog=this.aerialHaze,this.scene.add(e,n,i,this.actors.group,this.water.group,this.rust.mesh,this.airdrop.group,this.landing.group,this.threats.group,this.debris.group,this.fieldKit.group),new ResizeObserver(()=>this.needsResize=!0).observe(t),this.resize()}canvas;renderer;scene=new $g;camera=new nh(-1,1,1,-1,.1,110);backdrop=new Ut;aerialHaze=new Zl(11254200,39,93);streetAngle=new Xs;ray=new V1;screen=new ht;plane=new xi(new I(0,1,0),0);hit=new I;projected=new I;up=new I;actors;water=new Ib;rust=new Fb;airdrop=new t2;landing=new s2;threats=new r2;impact=new Ob;motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");debris=new Gb;fieldKit=new Xb;quality=new xp;needsResize=!0;dpr=0;district=null;width=0;height=0;density=0;time=0;mode="district";focus={x:0,z:0};tracked=null;radius=wn("croatia");projection(){const t=this.width/this.height,e=this.mode==="district"?Math.max(this.radius+7.8,(this.radius*Math.abs(this.up.z)+5.6)*t):this.mode==="field"?Math.max(Yb,qb*t):Math.max(this.mode==="attract"?8.5:6.4,7.4*t),n=e/t;this.camera.left=-e,this.camera.right=e,this.camera.top=n,this.camera.bottom=-n,this.camera.updateProjectionMatrix()}resize(){const t=window.devicePixelRatio||1;if(!this.needsResize&&t===this.dpr)return;const e=this.canvas.clientWidth,n=this.canvas.clientHeight;if(e<=0||n<=0)return;this.needsResize=!1,this.dpr=t;const i=gp(this.quality.tier,e,n,t);if(e===this.width&&n===this.height&&i===this.density)return;const r=e!==this.width||n!==this.height;this.width=e,this.height=n,this.density=i,this.renderer.setDrawingBufferSize(e,n,i),r&&this.projection()}setGraphics(t){this.quality.select(t),this.canvas.dataset.graphicsMode=t,this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0}sampleFrame(t){const e=this.quality.tier;this.quality.sample(t),e!==this.quality.tier&&(this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0)}screenPoint(t,e=0){return this.projected.set(t.x,e,t.z).project(this.camera),{x:(this.projected.x+1)*this.width*.5,y:(1-this.projected.y)*this.height*.5}}aim(t,e){const n=this.canvas.getBoundingClientRect();if(!n.width||!n.height)return null;const i=(t-n.left)/n.width,r=(e-n.top)/n.height;return i<0||i>1||r<0||r>1||(this.resize(),this.screen.set(i*2-1,1-r*2),this.ray.setFromCamera(this.screen,this.camera),!this.ray.ray.intersectPlane(this.plane,this.hit))?null:{x:this.hit.x,z:this.hit.z}}draw(t,e,n,i="district",r){n||=this.motionPreference.matches,this.tracked!==t.player&&(this.impact.reset(),this.airdrop.clear());const o=wn(t.map.district),a=this.mode!==i||this.radius!==o;this.radius=o,this.mode=i,this.resize(),a&&(this.projection(),this.canvas.dataset.camera=i);const c=i==="follow",l=Math.max(0,this.radius-this.camera.right+4),h=Math.max(0,this.radius-this.camera.top/Math.abs(this.up.z)+4),u=i==="field",f=(b,P,k)=>Math.sign(b)*Math.min(k,Math.max(0,Math.abs(b)-P)),d=i==="attract",p=d&&this.width/this.height>=1.22,x=p?t.player.x-this.camera.right*.37:c?t.player.x:u?f(t.player.x,this.camera.right*.66,l):0,g=d?t.player.z+(p?-2.3:4):c?t.player.z:u?f(t.player.z,this.camera.top/Math.abs(this.up.z)*.64,h):0,m=a||this.tracked!==t.player||n?1:1-Math.exp(-18*e);this.focus.x+=(x-this.focus.x)*m,this.focus.z+=(g-this.focus.z)*m,this.tracked=t.player,this.district?.map!==t.map&&(this.district&&(this.scene.remove(this.district.group),this.district.dispose()),this.district=new hb(t.map,this.camera.quaternion),this.scene.add(this.district.group),this.backdrop.setHex(bi[t.map.district].backdrop),this.aerialHaze.color.copy(this.backdrop),this.water.clear(),this.rust.clear()),this.time+=e,this.district.update(t,this.time,n,d),this.actors.draw(t,this.time,n,r,d);const y=Bf[this.quality.tier].effects;if(this.landing.draw(t.phase==="combat"&&!d?t.landings??[]:[],this.time,n,y),t.phase==="combat"&&!d?this.airdrop.draw(t.airdrops,t.events,e,n,y):this.airdrop.group.visible&&this.airdrop.clear(),t.phase==="combat"&&!d?this.threats.draw(t.enemies,t.threats,n):this.threats.hide(),d||this.rust.draw(t,e),this.water.draw(t,e,n,y),this.debris.draw(t.scenery,e,n,y),this.fieldKit.draw(d?void 0:t.survivors,t.player,n),d){const b=n?0:Math.sin(this.time*.28)*.55;this.camera.position.set(this.focus.x+12+b,18,this.focus.z+24),this.camera.lookAt(this.focus.x,0,this.focus.z)}else this.camera.quaternion.copy(this.streetAngle),this.camera.position.set(this.focus.x,kf,Nf+this.focus.z);this.impact.step(e,t.events,t.player,n||d);const{x:_,y:v}=this.impact,E=this.camera.position,T=E.x,C=E.y,L=E.z,S=2*this.camera.top/Math.max(1,this.height);(_||v)&&(E.x+=_*S,E.y+=v*this.up.y*S,E.z+=v*this.up.z*S),this.camera.updateMatrixWorld(),this.renderer.render(this.scene,this.camera),(_||v)&&(E.set(T,C,L),this.camera.updateMatrixWorld())}}class jb{meter=document.createElement("div");label=document.createElement("span");bar=document.createElement("progress");sheet=document.createElement("dialog");caption=document.createElement("p");options=document.createElement("div");reroll=document.createElement("button");cards=null;game=null;constructor(){this.meter.className="kit-meter",this.bar.setAttribute("aria-label","Salvage experience"),this.meter.append(this.label,this.bar),document.querySelector(".field-condition")?.append(this.meter),this.meter.title="Walk over turquoise salvage to draft field gear. Violet reels and gold boss caches attract the whole street.",this.sheet.className="kit-draft",this.sheet.setAttribute("aria-labelledby","kit-heading");const t=document.createElement("header"),e=document.createElement("small"),n=document.createElement("h2");e.textContent="STREET WORKS  /  FIELD REQUISITION",n.id="kit-heading",n.textContent="Choose your field kit",t.append(e,n,this.caption),this.options.className="kit-options",this.reroll.type="button",this.reroll.className="kit-reroll",this.reroll.onclick=()=>{this.game?.survivors.reroll(),this.draw(this.game)},this.sheet.append(t,this.options,this.reroll),document.body.append(this.sheet),this.sheet.addEventListener("cancel",i=>i.preventDefault()),window.addEventListener("keydown",i=>{this.sheet.open&&(/^Digit[123]$/.test(i.code)||/^Numpad[123]$/.test(i.code)?(i.preventDefault(),i.stopImmediatePropagation(),i.repeat||this.choose(Number(i.code.slice(-1))-1)):i.key==="Escape"?(i.preventDefault(),i.stopImmediatePropagation()):i.key!=="Tab"&&i.key!==" "&&i.key!=="Enter"&&i.stopImmediatePropagation())},!0)}choose(t){const e=this.game,n=e?.survivors.choices[t];!e||!n||!e.chooseFieldCard(n)||(this.draw(e),this.sheet.open||document.getElementById("street")?.focus({preventScroll:!0}))}draw(t){this.game=t;const e=t?.survivors;if(this.meter.hidden=t?.phase!=="prep"&&t?.phase!=="combat",e&&!this.meter.hidden){const n=Math.min(e.xp,e.goal),i="KIT "+e.level+"  ·  "+n+"/"+e.goal+" XP";this.label.textContent!==i&&(this.label.textContent=i,this.bar.max=e.goal,this.bar.value=n)}if(!e||!e.choices.length||t?.phase!=="combat"){this.sheet.open&&this.sheet.close(),this.cards=null;return}this.cards!==e.choices&&(this.cards=e.choices,this.caption.textContent="Salvage level "+e.level+"  ·  Shift paused. Pick one to resume.",this.options.replaceChildren(),e.choices.forEach((n,i)=>{const r=document.createElement("button"),o=document.createElement("small"),a=document.createElement("strong"),c=document.createElement("span");r.type="button",r.dataset.fieldCard=n,r.setAttribute("aria-keyshortcuts",String(i+1)),Ff(r,n);const l=n in e.rank;o.textContent=i+1+"  /  "+(l?"RANK "+(e.rank[n]+1)+"/3":n==="wing"||n==="surge"?"EVOLUTION":"SUPPLY"),a.textContent=kh[n][0],c.textContent=kh[n][1],r.append(o,a,c),r.onclick=()=>this.choose(i),this.options.append(r)}),this.reroll.disabled=!e.rerolls,this.reroll.textContent=e.rerolls?"Redraw requisition · 1 this wave":"Redraw spent this wave",this.sheet.open||this.sheet.showModal(),this.options.querySelector("button")?.focus({preventScroll:!0}))}}class Zb{root=document.createElement("div");count;buy;use;constructor(t){const{price:e,limit:n,liters:i}=_r;this.root.className="tank-rack",this.root.setAttribute("role","group"),this.root.setAttribute("aria-label","Emergency water tanks"),this.root.innerHTML=`
      <span aria-live="polite">Reserve <strong></strong>/${n}</span>
      <button type="button" id="buy-tank" aria-label="Buy emergency tank for ${e} CP" title="Buy an emergency tank during prep">Buy <b>${e} CP</b></button>
      <button type="button" id="use-tank" aria-label="Use emergency tank, +${i} L" title="Use one emergency tank (R)" aria-keyshortcuts="R">
        <kbd>R</kbd> +${i} L
      </button>`,this.count=this.root.querySelector("strong"),this.buy=this.root.querySelector("#buy-tank"),this.use=this.root.querySelector("#use-tank"),this.buy.addEventListener("click",()=>t("buy")),this.use.addEventListener("click",()=>t("use")),document.querySelector("#hud .pump-dial").append(this.root)}draw(t){const e=String(t.emergencyTanks);this.count.textContent!==e&&(this.count.textContent=e),this.buy.disabled===t.canBuyTank&&(this.buy.disabled=!t.canBuyTank),this.use.disabled===t.canUseTank&&(this.use.disabled=!t.canUseTank);const n=t.phase!=="prep";this.buy.hidden!==n&&(this.buy.hidden=n);const i=n&&!t.emergencyTanks;this.root.hidden!==i&&(this.root.hidden=i)}}function Kb(){const s=matchMedia("(pointer: coarse)"),t=document.documentElement,e=()=>t.classList.toggle("touch-play",s.matches);return e(),s.addEventListener("change",e),document.addEventListener("pointerdown",n=>{n.pointerType==="touch"?t.classList.add("touch-play"):!s.matches&&n.pointerType==="mouse"&&t.classList.remove("touch-play")},{capture:!0}),()=>t.classList.contains("touch-play")}class Jb{root=document.createElement("div");pad=document.createElement("div");vector={x:0,z:0};buttons=new Map;releases=[];constructor(t,e){this.root.className="touch-rig",this.root.hidden=!0,this.pad.className="touch-pad",this.pad.setAttribute("role","group"),this.pad.setAttribute("aria-label","Movement joystick");const n=document.createElement("span");n.setAttribute("aria-hidden","true");const i=document.createElement("small");i.textContent="Move",this.pad.append(n,i);const r=document.createElement("div");r.className="touch-actions";const o=({clientX:a,clientY:c})=>{const l=this.pad.getBoundingClientRect(),h=a-l.left-l.width/2,u=c-l.top-l.height/2,f=Math.hypot(h,u),d=l.width*.3,p=f<5?0:Math.min(1,(f-5)/(d-5));this.vector.x=f?h/f*p:0,this.vector.z=f?u/f*p:0,n.style.transform=`translate(${this.vector.x*d}px, ${this.vector.z*d}px)`};this.bind(this.pad,o,()=>{this.vector.x=this.vector.z=0,n.style.transform=""},o);for(const[a,c]of Object.entries(e)){const l=document.createElement("button");l.type="button",l.className="touch-action",l.dataset.action=a,l.textContent=c.label,this.buttons.set(a,l),this.bind(l,()=>{l.classList.add("is-held"),c.press()},()=>{l.classList.remove("is-held"),c.release?.()}),l.addEventListener("click",h=>{h.detail!==0||this.root.hidden||(c.press(),c.release?.())}),r.append(l)}this.root.append(this.pad,r),t.append(this.root)}bind(t,e,n,i){let r=null;const o=()=>{if(r===null)return;const a=r;r=null,t.hasPointerCapture(a)&&t.releasePointerCapture(a),n()};this.releases.push(o),t.addEventListener("pointerdown",a=>{r!==null||a.button!==0||this.root.hidden||(a.preventDefault(),r=a.pointerId,t.setPointerCapture(r),e(a))}),i&&t.addEventListener("pointermove",a=>{a.pointerId===r&&i(a)});for(const a of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(a,c=>{c.pointerId===r&&o()})}active(t){this.root.hidden!==!t&&(this.root.hidden=!t,t||this.reset())}reset(){this.releases.forEach(t=>t())}}const Qb={volume:.6,sensitivity:1,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,subtitles:!0,graphics:"auto"},sp="streetbusters.v1",zf=5,tS={Digit1:"planter",Digit2:"barrier",Digit3:"sprinkler",Digit4:"tap"},eS={KeyW:!0,KeyA:!0,KeyS:!0,KeyD:!0,ArrowUp:!0,ArrowLeft:!0,ArrowDown:!0,ArrowRight:!0},nS={prep:!0,combat:!0,upgrade:!0};function gr(s,t){try{const e=localStorage.getItem(`${sp}.${s}`);return e===null?t:JSON.parse(e)}catch{return t}}function Bo(s,t){try{localStorage.setItem(`${sp}.${s}`,JSON.stringify(t))}catch{}}function iS(s,t,e){const n=new dm(vm),i=new jb,r=new qh,o={...Qb,...gr("settings",{})};o.graphics=Hf(o.graphics),t.setGraphics(o.graphics);const a={normal:gr("best",0),short:gr("shortBest",0)};let c=gr("neighborDistinction",0),l=null,h=!1,u=!1,f=!1,d=!1,p=null,x=!1,g=null,m=0,y=performance.now();const _=new Set,v={x:0,z:0,aim:{x:.5,z:4.5},spray:!1,refill:!1,burst:!1,pulse:!1,glide:!1},E=Kb(),T=new em;let C=null,L=!1,S=!1;const b=document.querySelector("#map-view"),P=document.querySelector("#landing-alert"),k=()=>!!l?.survivors.choices.length,O=[document.querySelector("#hose-nozzle")],q=gr("nozzle","narrow");let B=ni.find(U=>U===q)??"narrow";for(const U of O){for(const at of ni){const St=new Option(vr[at].label,at);St.title=vr[at].description,U.add(St)}U.value=B,U.title=vr[B].description,U.addEventListener("change",()=>{const at=ni.find(St=>St===U.value);at&&Y(at)})}function Y(U){B=U,Bo("nozzle",B);for(const at of O)at.value=B,at.title=vr[B].description;l&&(l.player.nozzle=U)}function K(){if(!C)return;const{id:U}=C;C=null,s.hasPointerCapture(U)&&s.releasePointerCapture(U),v.spray=!1}function X(U){L=U,T.reset(),K(),g=null,b.setAttribute("aria-pressed",String(U)),Q()}b.addEventListener("click",()=>X(!L));function ft(){!l||h||u||k()||l.interact()&&($(),u=!0)}function mt(){return!h&&!u&&!k()&&(l?.phase==="prep"||l?.phase==="combat")}const yt={label:"Glide",press:()=>{mt()&&(n.unlock(),S=!0)},release:()=>{S=!1}},Ft=new Jb(document.getElementById("hud"),{burst:{label:"Burst",press:()=>{l?.phase==="combat"&&(v.burst=!0)}},pulse:{label:"Pulse",press:()=>{l?.phase==="combat"&&(v.pulse=!0)}},glide:yt,use:{label:"Use",press:()=>{n.unlock(),ft()}}}),Jt=Ft.buttons.get("pulse"),se=Ft.buttons.get("glide");se.setAttribute("aria-label","Hold to glide");function ne(U,at,St=!0){U.disabled===St&&(U.disabled=!St);const A=at.thrusting?"thrust":at.gliding?"coast":at.water<=0?"dry":"ready";U.dataset.glide!==A&&(U.dataset.glide=A)}function $(U=!1){_.clear(),K(),U||Ft.reset(),v.spray=!1,v.burst=!1,v.pulse=!1,v.glide=!1,S=!1,m=0;const at=l;at&&(at.player.spraying=!1,at.player.thrusting=!1,at.player.moving=!1)}function Q(){s.focus({preventScroll:!0})}function _t(U){$(),X(!1),l=new qh(U),l.player.nozzle=B,g=null,p=null,Object.assign(v.aim,l.player.aim),h=!1,u=!1,d=U,f=!1,navigator.userActivation?.hasBeenActive&&n.unlock(),Q()}function Pt(){!l||!nS[l.phase]||k()||($(),h=!0)}function wt(){h=!1,n.unlock(),Q()}function Zt(){h||u||(l?.skip(),Q())}function ue(U){h||!l?.buyUpgrade(U)||($(),T.reset(),Q())}function R(U){!h&&!u&&(l?.select(U),x=!1,T.reset()),Q()}function et(){u=!1,Q()}const J=new zp({start:_t,resume:wt,pause:Pt,menu:()=>{$(),l=null,X(!1),u=!1,h=!1},restart:()=>_t(d),skip:Zt,select:R,upgrade:ue,settings:U=>{Object.assign(o,U),U.graphics&&t.setGraphics(U.graphics),Bo("settings",o)},closeHelper:et},o,zf),Z=new Zb(U=>{!l||h||u||k()||(U==="buy"?l.buyEmergencyTank():l.useEmergencyTank(),Q())});J.drawProgress(c);function j(U){f=!0;const at=U.short?"short":"normal",St=U.score.total;St>a[at]&&(a[at]=St,Bo(U.short?"shortBest":"best",St)),U.evicted&&U.helped>=zf&&U.helped>c&&(c=U.helped,Bo("neighborDistinction",c)),J.drawProgress(c)}function ut(U){U.pointerType!=="touch"&&(x=U.target===s,p===null?p={x:U.clientX,z:U.clientY}:(p.x=U.clientX,p.z=U.clientY),g=t.aim(p.x,p.z))}window.addEventListener("pointermove",ut),window.addEventListener("resize",()=>{p&&(g=t.aim(p.x,p.z))}),s.addEventListener("pointerdown",U=>{if(!(!l||h||u||k())){if(U.pointerType==="touch"){if(C||l?.phase!=="prep"&&l?.phase!=="combat")return;U.preventDefault(),n.unlock();const at=l?.phase==="prep";C={id:U.pointerId,x:U.clientX,y:U.clientY,aimX:U.clientX,aimY:U.clientY,place:at},g=t.aim(U.clientX,U.clientY),s.setPointerCapture(U.pointerId),v.spray=!at;return}ut(U),Q(),n.unlock(),l?.phase==="prep"&&U.button===0&&g&&T.attempt(l,g),l?.phase==="combat"&&(U.button===0&&(v.spray=!0,s.setPointerCapture(U.pointerId)),U.button===2&&(v.burst=!0))}}),s.addEventListener("pointermove",U=>{C?.id===U.pointerId&&(C.aimX=U.clientX,C.aimY=U.clientY,g=t.aim(U.clientX,U.clientY))}),s.addEventListener("pointerup",U=>{if(C?.id===U.pointerId){if(C.place&&l?.phase==="prep"&&!h&&!u&&Math.hypot(C.x-U.clientX,C.y-U.clientY)<14){const at=t.aim(U.clientX,U.clientY);at&&T.tap(l,at)}K()}});for(const U of["pointercancel","lostpointercapture"])s.addEventListener(U,at=>{C?.id===at.pointerId?K():at.pointerType!=="touch"&&(v.spray=!1)});window.addEventListener("pointerup",U=>{U.pointerType!=="touch"&&U.button===0&&(v.spray=!1)}),s.addEventListener("contextmenu",U=>U.preventDefault()),window.addEventListener("keydown",U=>{if(!l||k())return;if(U.code==="Escape"&&!U.repeat){U.preventDefault(),L?X(!1):u?et():h?wt():Pt();return}if(h||u||U.altKey||U.ctrlKey||U.metaKey)return;if(l?.phase==="upgrade"&&/^(Digit|Numpad)[123]$/.test(U.code)){if(U.preventDefault(),!U.repeat){const A=l.choices[Number(U.code.at(-1))-1];A&&ue(A)}return}if(U.target instanceof HTMLElement&&U.target.closest("button, input, select, textarea, a[href]"))return;const{code:at}=U;if(n.unlock(),(eS[at]||at==="Space")&&(U.preventDefault(),_.add(at)),U.repeat)return;if(at==="ShiftLeft"||at==="ShiftRight"){U.preventDefault(),mt()&&_.add(at);return}if(at==="KeyQ"){U.preventDefault(),Y(ni[(ni.indexOf(B)+1)%ni.length]);return}at==="KeyE"&&ft(),at==="KeyR"&&l.useEmergencyTank(),at==="Space"&&l.phase==="combat"&&(v.pulse=!0);const St=tS[at];St&&R(St),at==="Enter"&&l.phase==="prep"&&Zt()}),window.addEventListener("keyup",U=>_.delete(U.code)),document.addEventListener("visibilitychange",()=>{document.hidden&&!u&&Pt()}),window.addEventListener("blur",()=>$());function it(U){const at=(U-y)/1e3,St=Math.min(.1,at);y=U;const A=E()&&!!l&&!h&&!u&&!k()&&(l.phase==="prep"||l.phase==="combat");if(Ft.active(A),A&&l){const G=l.phase==="combat";for(const At of["burst","pulse"]){const Et=Ft.buttons.get(At);Et.hidden!==!G&&(Et.hidden=!G)}const Mt=Math.ceil(l.player.pulseCooldown),st=Mt?`Pulse ${Mt}s`:"Pulse";Jt.textContent!==st&&(Jt.textContent=st),ne(se,l.player,l.phase==="prep"||G)}if(l&&!h&&!u&&!k()){const G=+!!(_.has("KeyD")||_.has("ArrowRight"))-+!!(_.has("KeyA")||_.has("ArrowLeft")),Mt=+!!(_.has("KeyS")||_.has("ArrowDown"))-+!!(_.has("KeyW")||_.has("ArrowUp"));if(v.x=G||Ft.vector.x,v.z=Mt||Ft.vector.z,v.glide=mt()&&(S||_.has("ShiftLeft")||_.has("ShiftRight")),C?g=t.aim(C.aimX,C.aimY):p&&(g=t.aim(p.x,p.z)),g){const st=l?.phase==="prep"?1:1-Math.exp(-St*38*o.sensitivity);v.aim.x+=(g.x-v.aim.x)*st,v.aim.z+=(g.z-v.aim.z)*st}for(m+=St;m>=wa;){const st=l.phase;if(l.step(wa,v),v.burst=!1,v.pulse=!1,m-=wa,k()){$();break}st!==l.phase&&($(!0),T.reset())}}l&&!f&&(l.evicted||l.phase==="defeat")&&j(l),l?.build&&l.phase==="prep"&&!h&&!u&&!k()&&!E()&&x&&p&&T.hover(t.aim(p.x,p.z));const M=T.draw(h||u?null:l,E());J.draw(l,h,u,l?.short?a.short:a.normal,M),l&&Z.draw(l);const F=[];if(l?.phase==="combat")for(const G of l.landings){if(G.phase==="depart")continue;const Mt=G.quay==="south"?"South quay":"East quay";F.push(`${Mt} · ${G.phase==="unload"?"Ramp down":"Ship inbound"}`)}P.hidden=F.length===0;const W=F.join(`
`);P.textContent!==W&&(P.textContent=W),i.draw(l&&!h&&!u?l:null);const nt=l?L?"district":E()?"follow":"field":"attract";!document.hidden&&!h&&!u&&t.sampleFrame(at),t.draw(l??r,St,o.reduced,nt,M),l?(n.render(l.events,!h&&!u&&!k()&&l.player.spraying,l.player.water,o.volume,!h&&!u&&!k()&&l.phase==="combat"?"game":"calm",l.enemies.length,!h&&!u&&!k()&&l.player.thrusting),l.events.length=0):n.render(r.events,!1,r.player.water,o.volume,"calm"),requestAnimationFrame(it)}e&&_t(!0),requestAnimationFrame(it)}const rh=document.querySelector("#street");if(!rh)throw new Error("Missing street canvas");rh.tabIndex=-1;sS(rh);function sS(s){const t=new URLSearchParams(location.search);try{iS(s,new $b(s),t.get("short")==="1")}catch(e){const n=document.createElement("p");n.setAttribute("role","alert"),n.className="startup-error",n.textContent="Streetbusters could not open the street. Try a browser with WebGL 2 enabled, then reload.",document.body.append(n),console.error(e)}}
