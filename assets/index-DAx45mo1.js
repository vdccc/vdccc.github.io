(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const af="modulepreload",of=function(s){return"/"+s},Rl={},cf=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let a=function(l){return Promise.all(l.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");i=a(e.map(l=>{if(l=of(l),l in Rl)return;Rl[l]=!0;const h=l.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${u}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":af,h||(d.as="script"),d.crossOrigin="",d.href=l,c&&d.setAttribute("nonce",c),document.head.appendChild(d),h)return new Promise((f,m)=>{d.addEventListener("load",f),d.addEventListener("error",()=>m(Error(`Unable to preload CSS for ${l}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},ju=-140,lf=280,Lr="M40.15 127.5a62 62 0 1 1 79.7 0",hf=Array.from({length:41},(s,t)=>{const e=t%5===0;return`<path d="M80 10v${e?7:3.4}" transform="rotate(${ju+t*7} 80 80)" stroke="${e?"#ffe4aa":"#9b8764"}" stroke-width="${e?2.2:1.2}"/>`}).join("");class $u{constructor(t){this.meter=t;const e=t.id;this.root.className="pump-dial",t.before(this.root),this.root.innerHTML=`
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
          ${hf}
          <path class="pump-rail" d="${Lr}" pathLength="100" stroke="#121019" stroke-width="10"/>
          <path d="${Lr}" stroke="#3b4650" stroke-width="6.5"/>
          <path class="pump-ghost" d="${Lr}" pathLength="100" stroke-width="6.5" stroke-dasharray="100 100"/>
          <path class="pump-arc" d="${Lr}" pathLength="100" stroke-width="6.5" stroke-dasharray="100 100"/>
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
      </div></div></div>`,this.root.append(t),this.readout=this.root.querySelector(".pump-amount"),e==="water-meter"&&(this.readout.id="water-value"),this.value=this.readout.querySelector("b"),this.label=this.root.querySelector(".pump-state"),this.jet=this.root.querySelector(".pump-thruster span")}meter;root=document.createElement("div");value;readout;label;jet;ratio=-1;draw(t){const e=Math.max(1,t.tank),n=Math.max(0,Math.min(e,t.water)),i=n>0&&t.spraying,r=n>0&&t.thrusting,a=i&&r?"dual":i?"hose":r?"jet":"idle";this.root.dataset.pressure!==a&&(this.root.dataset.pressure=a);const o=Math.ceil(n);this.meter.max!==e&&(this.meter.max=e),this.meter.value!==o&&(this.meter.value=o);const c=Math.round(100*n/e);c!==this.ratio&&(this.ratio=c,this.root.style.setProperty("--arc-gap",String(100-c)),this.root.style.setProperty("--needle",`${ju+lf*c/100}deg`),this.root.style.setProperty("--level",`${130-c}px`));const l=String(o);this.value.textContent!==l&&(this.value.textContent=l);const h=t.refilling?"refill":n<=0?"empty":n<=e*.2?"low":i||r?"flow":n>=e?"full":"idle";this.root.dataset.state!==h&&(this.root.dataset.state=h);const u={refill:"Filling",empty:"Empty",low:"Reserve",flow:a==="dual"?"Max load":a==="hose"?"Hose on":"Jet feed",full:"Tank full",idle:"Standby"}[h];this.label.textContent!==u&&(this.label.textContent=u);const d=r?"thrust":t.gliding?"coast":n>0?"ready":"dry";this.root.dataset.jet!==d&&(this.root.dataset.jet=d,this.jet.textContent={thrust:"THRUST",coast:"COASTING",dry:"JET DRY",ready:"JET READY"}[d])}}class uf{panel=document.getElementById("field-cluster");health=document.getElementById("health-value");healthMeter=document.getElementById("health-meter");points=document.getElementById("civic-points");pressure=document.getElementById("structural-pressure");motion=matchMedia("(prefers-reduced-motion: reduce)");player;priorHealth=-1;priorPoints=-1;priorPressure=-1;turns=[];tick(t,e,n,i){this.turns[e]?.cancel(),i&&(this.turns[e]=t.animate([{opacity:.74,transform:`translateY(${n?2:-2}px)`},{opacity:1,transform:"translateY(0)"}],{duration:230,easing:"cubic-bezier(.15,.55,.3,1)"}))}draw(t){const e=this.motion.matches||document.documentElement.dataset.reduced==="true",n=this.player!==t.player;if(this.player=t.player,e||n)for(const c of this.turns)c?.cancel();const i=!e&&!n,r=Math.max(0,Math.min(100,Math.ceil(t.player.hp)));r!==this.priorHealth&&(this.panel.style.setProperty("--health-gap",String(100-r)),this.panel.style.setProperty("--health-turn",`${45+r*2.7}deg`),this.panel.dataset.vital=r<=28?"critical":r<=56?"strained":"safe",this.health.textContent=`${r} HP`,this.healthMeter.value=r,this.tick(this.health,0,r>this.priorHealth,i),this.priorHealth=r);const a=Math.floor(t.points);a!==this.priorPoints&&(this.points.textContent=String(a),this.tick(this.points,1,a>this.priorPoints,i),this.priorPoints=a);const o=Math.round(t.pressure*10);o!==this.priorPressure&&(this.pressure.textContent=(o/10).toFixed(1),this.tick(this.pressure,2,o>this.priorPressure,i),this.priorPressure=o)}}const Pl=["performance","balanced","ultra"],Zu={ultra:{maxDpr:2,pixels:43e5,effects:1},balanced:{maxDpr:1,pixels:2e6,effects:.57},performance:{maxDpr:.76,pixels:9e5,effects:.3}};function Ku(s){return s==="ultra"||s==="balanced"||s==="performance"?s:"auto"}function df(s,t,e,n){const{maxDpr:i,pixels:r}=Zu[s];return Math.min(n,i,Math.sqrt(r/Math.max(1,t*e)))}class ff{mode="auto";index=2;time=0;frames=0;slow=0;stableWindows=0;get tier(){return this.mode==="auto"?Pl[this.index]:this.mode}select(t){t!==this.mode&&(this.mode=t,this.index=2,this.time=this.frames=this.slow=this.stableWindows=0)}sample(t){if(this.mode!=="auto"||t<=0||t>=.5||(this.time+=t,this.frames++,t>.025&&this.slow++,this.time<1.6))return;const e=this.time/this.frames,n=this.slow/this.frames;e>.023||n>.28?(this.index=Math.max(0,this.index-1),this.stableWindows=0):e<.018&&n<.06?(this.stableWindows++,this.stableWindows>=4&&(this.index=Math.min(Pl.length-1,this.index+1),this.stableWindows=0)):this.stableWindows=0,this.time=this.frames=this.slow=0}}const Ut=typeof window<"u"&&new URLSearchParams(window.location.search).get("district")==="expanded",pf={croatia:{name:"Croatia",site:"Luka District",code:"HR–01"},europe:{name:"Central Europe",site:"Tram Quarter",code:"CE–02"},canada:{name:"Canada",site:"Northbank",code:"CA–03"}},Jn={planter:{name:"Planter",cost:8,hp:34,description:"Absorbs nearby sludge and briefly blocks machines, but breaks easily."},barrier:{name:"Technical Debt",cost:6,hp:180,description:"Reinforced barricade that resists enemy strikes; expires when the shift ends."},sprinkler:{name:"Sprinkler",cost:18,hp:28,description:"Softens bots and cleans pavement. Clustered heads share one line and lose pressure."},tap:{name:"Field tap",cost:22,hp:38,description:"A backup tap that refills an idle hose automatically."}},Pa={width:{name:"Mist Conduct",description:"Widen the hose stream by 25%."},reach:{name:"Extended Jurisdiction",description:"Spray 1.5 m farther."},force:{name:"Water Under Pressure",description:"Increase knockback and saturation."},tank:{name:"Context Window",description:"Add 25 L to your tank and refill the extra space."},refill:{name:"Constitutional Plumbing",description:"Refill 40% faster."},recycle:{name:"Prompt Caching",description:"Use 12% less water per second of spraying."},sprinkler:{name:"Prompt Injection",description:"Adds a light sprinkler pulse every 9, 7, or 5 seconds at ranks 1–3."},barrier:{name:"Debt Restructuring",description:"Existing and new barricades and planters gain 40 HP."},helper:{name:"AGI Soon™",description:"Clanker field grants recharge faster."},permit:{name:"Hallucinated Permit",description:"Your next repair costs 4 CP instead of 10 CP."},economy:{name:"Token Economy",description:"Earn 2 extra CP from neighbor requests and end-of-wave grants."}},Ye=192,Me={courier:{cost:1,hp:18,speed:3.05,radius:.34,mass:.77,reward:2,hit:8},clerk:{cost:1,hp:26,speed:2.15,radius:.39,mass:1,reward:2,hit:11},sludge:{cost:1,hp:21,speed:1.65,radius:.46,mass:.8,reward:2,hit:8},dozer:{cost:4,hp:92,speed:1.35,radius:.62,mass:4,reward:6,hit:26},inspector:{cost:3,hp:45,speed:1.85,radius:.42,mass:1.3,reward:4,hit:19},drone:{cost:3,hp:32,speed:1.9,radius:.45,mass:1.2,reward:4,hit:11},replicator:{cost:6,hp:110,speed:1.05,radius:.66,mass:3.5,reward:8,hit:22},developer:{cost:5,hp:80,speed:1.42,radius:.63,mass:3.8,reward:7,hit:18},permit:{cost:0,hp:180,speed:1.05,radius:.87,mass:7,reward:16,hit:32},fund:{cost:0,hp:230,speed:1.15,radius:.97,mass:8,reward:18,hit:39},market:{cost:0,hp:345,speed:1.15,radius:1.05,mass:10,reward:26,hit:52}},ys={drone:{radius:1.35,windup:.85},developer:{radius:2.1,windup:1.55},permit:{radius:2.1,windup:1.35},fund:{radius:2.8,windup:1.15},market:{radius:3,windup:1.7}},mf={permit:"The Permit Office is filing a claim. Spray it hard during the windup to shred the paperwork.",fund:"The Property Fund aims at where you were. Bait its buyout away from the neighborhood.",market:"The Housing Market opens its shutters after stamping. Dodge the stamp, then soak the core."},gf={3:"permit",6:"fund",10:"market"},_a={3:"Your hose now uses 15% more water per second. Procurement calls it extended streaming.",4:"Dispatch to the Tram Quarter. Upgrades and civic points carry over.",5:"One public tap has closed. The other remains on the municipal supply.",7:"Dispatch to Northbank. The old rail yard is now a construction zone.",9:"Barricade permits are revoked. Existing barriers lose HP during combat.",10:"The Housing Market is inbound. Hold at least one objective until the clock runs out."},xf=[{question:"How does this shit work?",answer:"Hold LMB to spray, RMB to burst, and Space for a pulse. Buy defenses during prep. I can write your work order, but I cannot get the hose wet for you."},{question:"Why is my water gone?",answer:"Stop spraying beside an active blue tap to refill automatically. An empty tank still gives you a weak trickle. You're absolutely right. Water should not have a token limit."},{question:"Why are there more bots?",answer:"More units are budgeted each wave. A cleaner district earns more civic points but attracts more investment. I regret to inform you that your street has scaled."},{question:"Can I win?",answer:"Keep an objective standing through ten waves to complete the run. Rezoning still goes through. I can help draft an appeal, but not a lease."},{question:"Fix my build.",answer:"Put a barrier and a sprinkler near the objective, leaving a lane open. Use the pulse to buy time to refill. I have prepared a patch. Permission to turn on the tap?"}],vf={prep:"Preparation",combat:"Defense",upgrade:"Equipment",eviction:"Rezoned",defeat:"Evacuation",summary:"Report"},_f=["planter","barrier","sprinkler","tap"],Mf=new Intl.NumberFormat,Je=s=>Mf.format(Math.round(s)),yf=s=>`${Math.round(s*100)}%`,Ma=()=>document.documentElement.classList.contains("touch-play"),pr=s=>Ma()?s.replace(/Tap E/g,"Tap Use"):s;function Dt(s){return document.getElementById(s)}function Sn(s,t){s.textContent!==t&&(s.textContent=t)}function be(s,t){s.hidden!==t&&(s.hidden=t)}function ee(s,t=String){const e=Dt(s);let n;return i=>{i!==n&&(n=i,Sn(e,t(i)))}}function Xe(s,t){Dt(s).addEventListener("click",t)}function bf(s){return`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}function Ll(s,t,e){s.max!==e&&(s.max=e),s.value!==t&&(s.value=t)}function ya(s,t){const e=t?"true":"false";s.getAttribute("aria-pressed")!==e&&s.setAttribute("aria-pressed",e)}function On(s,t,e,n=""){const i=document.createElement(t);return n&&(i.className=n),i.textContent=e,s.append(i),i}function el(s,t=""){const e=document.createElement("button");return e.type="button",e.className=t,s.append(e),e}function Sf(s,t,e,n){const i=Jn[t],r=el(s,"build-button");r.dataset.kind=t,r.title=`${i.name} · ${i.cost} civic points. ${pr(i.description)}`,r.setAttribute("aria-label",`${i.name}, ${i.cost} civic points`),r.setAttribute("aria-description",pr(i.description)),r.setAttribute("aria-pressed","false");const a=document.createElementNS("http://www.w3.org/2000/svg","svg"),o=document.createElementNS(a.namespaceURI,"use");a.setAttribute("aria-hidden","true"),o.setAttribute("href",Ut?`#gear-${t}`:`#${t}-icon`),a.append(o),r.append(a);const c=String(e+1);return r.setAttribute("aria-keyshortcuts",c),On(r,"kbd",c).setAttribute("aria-hidden","true"),On(r,"span",i.name,"tool-name"),On(r,"span",String(i.cost),"tool-cost"),r.addEventListener("click",()=>n(t)),{choice:r,kind:t,cost:i.cost}}function wf(s){return s.map.objectives.some(({hp:t,capacity:e})=>t>0&&t<=e*.25)?"An objective is close to being claimed.":s.player.hp<=28?"Low health. Keep clear of the machines.":s.player.water<=s.player.tank*.2?"Low water. Refill at a blue tap.":""}const Ef={"Marina Flats":"Marina","Old Post House":"Post","Market Square":"Market","Co-op Housing":"Co-op","Tram Depot":"Depot","Union Square":"Union","Northbank Co-op":"Northbank","Maple Court":"Maple","Library Commons":"Library"};function Tf(s,t){const e=document.createElement("div");e.className="objective",On(e,"span",t,"objective-full"),On(e,"span",Ef[t]??t,"objective-short").setAttribute("aria-hidden","true"),e.title=t;const n=On(e,"strong",""),i=document.createElement("progress");return i.setAttribute("aria-label",`${t} integrity`),e.append(i),s.append(e),{row:e,value:n,bar:i,shown:-1}}class Af{root=Dt("hud");skip=Dt("skip-prep");phase=ee("phase-name",t=>vf[t]);wave=ee("wave-number",t=>`Wave ${t}`);time=ee("wave-clock",bf);callStatus=Dt("call-status");callAddress=ee("call-address");callHealth=Dt("call-health");callMissed=ee("call-missed");firstCall=Dt("first-call");combatStartedAt=null;instruments=new uf;pulse=ee("pulse-status",t=>t?`${t}s`:"Ready");districtCode=ee("district-code");districtName=ee("district-name");water=new $u(Dt("water-meter"));chain=Dt("scrap-chain");chainCount=ee("scrap-chain-count",t=>`${t}×`);chainLabel=ee("scrap-chain-label");chainProgress=-1;objectives=Dt("objective-list");trackedObjectives=null;gauges=[];build=Dt("build-tools");tools;hint=ee("build-hint");placementActions=Dt("placement-actions");placementConfirm=Dt("placement-confirm");interaction=Dt("interaction");interactionKey=Dt("interaction-key");interactionLabel=ee("interaction-label");warning=Dt("warning");notice=Dt("notice");noticeSpeaker=ee("notice-speaker");noticeText=ee("notice-text");policy=Dt("policy-notice");policyText=ee("policy-text");constructor(t){const e=Dt("build-buttons");this.tools=_f.map((n,i)=>Sf(e,n,i,t.select)),Xe("placement-confirm",t.confirmPlacement),Xe("placement-cancel",t.cancelPlacement),Xe("skip-prep",t.skip),Xe("pause-game",t.pause),this.measureHudHeader(),this.mountLeftRail()}measureHudHeader(){const t=this.root.querySelector(".hud-top");t&&new ResizeObserver(()=>{if(this.root.hidden)return;const e=t.getBoundingClientRect().bottom-this.root.getBoundingClientRect().top;this.root.style.setProperty("--hud-header-end",`${Math.ceil(e)}px`)}).observe(t)}mountLeftRail(){if(Ut)return;const t=this.root.querySelector(".hud-overview"),e=this.objectives.closest(".objectives");if(!t||!e)return;const n=matchMedia("(min-width: 1100px) and (min-height: 720px)"),i=[e,this.build,this.policy].map(c=>{const l=document.createComment("Compact HUD position");return c.before(l),{node:c,home:l}});let r=!1;const a=()=>{if(r&&!this.root.hidden){const c=t.getBoundingClientRect().bottom-this.root.getBoundingClientRect().top;this.root.style.setProperty("--hud-rail-end",`${Math.ceil(c)}px`)}else this.root.style.removeProperty("--hud-rail-end")};new ResizeObserver(a).observe(t);const o=()=>{const c=n.matches&&!Ma();if(c===r)return;r=c;const l=document.activeElement;for(const{node:h,home:u}of i)r?t.append(h):u.after(h);this.root.classList.toggle("hud-left-stacked",r),a(),l instanceof HTMLElement&&document.activeElement!==l&&this.root.contains(l)&&l.focus({preventScroll:!0})};n.addEventListener("change",o),new MutationObserver(o).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),o()}draw(t,e,n){const{phase:i,player:r}=t,a=pf[t.map.district];if(this.root.dataset.phase!==i&&(this.root.dataset.phase=i),this.districtCode(a.code),this.districtName(a.site),this.phase(i),this.wave(t.wave),i!=="combat"?this.combatStartedAt=null:this.combatStartedAt===null&&(this.combatStartedAt=t.timer),be(this.firstCall,!!t.call||i!=="combat"||t.wave!==1||this.combatStartedAt===null||this.combatStartedAt-t.timer>=3),this.time(Math.max(0,Math.ceil(t.timer))),be(this.callStatus,!t.call),be(Dt("wave-clock"),!!t.call&&i==="prep"),t.call){const o=t.map.objectives[t.call.target];this.callAddress(`Defend ${o.name}`),Ll(this.callHealth,Math.ceil(o.hp),o.capacity),this.callMissed(`${t.call.missed}/${t.call.limit} calls lost`);const c=o.hp<=0?"lost":o.hp/o.capacity<.3?"low":"safe";this.callStatus.dataset.state!==c&&(this.callStatus.dataset.state=c)}this.instruments.draw(t),be(this.skip,i!=="prep"),this.water.draw(r),this.drawChain(t),this.pulse(Math.max(0,Math.ceil(r.pulseCooldown))),this.drawObjectives(t.map.objectives,t.call?.target),this.drawTools(t,n),this.drawBulletins(t,e)}drawChain(t){const e=t.streak,n=e?.badge;if(t.phase!=="combat"||!e||!n){be(this.chain,!0);return}this.chainCount(e.count),this.chainLabel(n);const i=e.count>=16?"3":e.count>=6?"2":"1";this.chain.dataset.tier!==i&&(this.chain.dataset.tier=i);const r=Math.round(e.progress*100);this.chainProgress!==r&&(this.chainProgress=r,this.chain.style.setProperty("--chain",String(r/100))),be(this.chain,!1)}drawObjectives(t,e){this.trackedObjectives!==t&&(this.trackedObjectives=t,this.objectives.replaceChildren(),this.gauges=t.map(({name:n})=>Tf(this.objectives,n)));for(let n=0;n<t.length;n++){const{hp:i,capacity:r}=t[n],a=this.gauges[n],{row:o,value:c,bar:l}=a,h=Math.max(0,Math.ceil(i));if(be(o,e!==void 0&&n!==e),a.shown===h&&l.max===r)continue;a.shown=h;const u=h===0?"lost":h<=r*.25?"low":"intact";o.dataset.state!==u&&(o.dataset.state=u),Sn(c,h?String(h):"Lost"),Ll(l,h,r)}}drawTools(t,e){const n=t.phase==="prep";be(this.build,!n),this.build.dataset.placement!==e.state&&(this.build.dataset.placement=e.state);const i=e.preview?e.preview.valid?"valid":"blocked":"none";this.build.dataset.preview!==i&&(this.build.dataset.preview=i);const r=String(e.suggestions.length);this.build.dataset.options!==r&&(this.build.dataset.options=r),this.hint(e.hint),be(this.placementActions,!(Ut&&n&&t.build)),be(this.placementConfirm,!Ma());const a=e.state==="confirm"||e.state==="invalid"||e.state==="costly";this.placementConfirm.disabled===a&&(this.placementConfirm.disabled=!a);for(const{choice:o,kind:c,cost:l}of this.tools){const h=c===t.build,u=!n||!h&&t.points<l;o.disabled!==u&&(o.disabled=u),ya(o,h)}}drawBulletins(t,e){const{interaction:n,notice:i}=t;if(n){const c=Ma();this.interactionLabel(pr(n.label)),be(this.interactionKey,c||n.kind==="refill")}be(this.interaction,!n);const r=wf(t);Sn(this.warning,r),be(this.warning,!r);const a=t.phase==="prep"?_a[t.wave]:void 0;a&&this.policyText(a),be(this.policy,!a);const o=i&&i.text!==a&&(!i.subtitle||e);o&&(this.noticeSpeaker(i.speaker),this.noticeText(pr(i.text))),be(this.notice,!o)}}function Il(s,t,e){const n=Dt(s),i=Dt(`${s}-value`),r=()=>Sn(i,yf(n.valueAsNumber));n.valueAsNumber=t,r(),n.addEventListener("input",()=>{r();const a=n.valueAsNumber;e(s==="volume"?{volume:a}:{sensitivity:a})})}function Cf(s,t){Il("volume",s.volume,t),Il("sensitivity",s.sensitivity,t);const e=Dt("graphics-quality");e.value=s.graphics,e.addEventListener("change",()=>t({graphics:Ku(e.value)}));const n=Dt("reduce-effects");n.checked=s.reduced,document.documentElement.dataset.reduced=String(n.checked),n.addEventListener("change",()=>{document.documentElement.dataset.reduced=String(n.checked),t({reduced:n.checked})});const i=Dt("subtitles");i.checked=s.subtitles,i.addEventListener("change",()=>t({subtitles:i.checked}))}class Rf{answer=Dt("answer");forecast=ee("clanker-forecast");grant=Dt("clanker-grant");selected=null;constructor(t){const e=Dt("questions");for(const{question:n,answer:i}of xf){const r=el(e);r.textContent=n,r.setAttribute("aria-pressed","false"),r.addEventListener("click",()=>this.reply(r,i))}Xe("close-helper",t)}reset({forecast:t,notice:e}){this.selected&&ya(this.selected,!1),this.selected=null,Sn(this.answer,"Choose a question to get field advice."),this.forecast(t),e?.grant&&Sn(this.grant,e.text),be(this.grant,!e?.grant)}reply(t,e){this.selected!==t&&(this.selected&&ya(this.selected,!1),this.selected=t,ya(t,!0),Sn(this.answer,pr(e)))}}function Ju(s){return`Neighbors’ Commendation · ${Je(s)} residents helped`}class Pf{total=ee("score-total",Je);wavePoints=ee("score-waves",Je);clean=ee("score-clean",Je);defense=ee("score-defense",Je);assistance=ee("score-helped",Je);efficiency=ee("score-efficiency",Je);chain=ee("score-chain",Je);waves=ee("record-waves",Je);helped=ee("record-helped",Je);disabled=ee("record-disabled",Je);longest=ee("record-chain",Je);water=ee("record-liters",t=>`${Je(t)} L`);title=ee("summary-title");caption=ee("summary-caption");commendation=ee("summary-distinction");draw(t,e){const{score:n}=t;this.title(t.call?t.evicted?"SHIFT COMPLETE":t.call.missed>=t.call.limit?"THREE CALLS LOST":"EMERGENCY EVACUATION":t.evicted?"YOU HAVE BEEN EVICTED":"EMERGENCY EVACUATION");const i=t.call?`${t.completed} of ${t.wave} calls held.`:"";this.caption(t.call?i:t.evicted?"Shift complete. The city has rezoned the block. Your lease was outside the context window.":"The work order closed before the shift was complete."),this.total(n.total),this.wavePoints(n.waves),this.clean(n.clean),this.defense(n.defense),this.assistance(n.helped),this.efficiency(n.efficiency),this.chain(n.chain),this.waves(t.completed),this.helped(t.helped),this.disabled(t.disabled),this.longest(t.streak?.best??0),this.water(t.liters),this.commendation(t.evicted&&t.helped>=e?Ju(t.helped):`Help at least ${e} residents and finish the shift to earn a Neighbors’ Commendation.`)}}function Lf(){const s=Dt("start-bonglandia"),t=ee("bonglandia-status");return e=>{s.disabled=!e,t(e?"Clear four drains in 42 seconds":"Unlocks after 10 waves")}}function If(s,t,e,n){return s?s.phase==="summary"?"summary":s.phase==="defeat"?"evacuation":s.phase==="eviction"?"stamp":t?"settings":e?"helper":s.phase==="upgrade"?"upgrade":"field":n?"settings":"dispatch"}class Df{constructor(t,e,n){this.actions=t,this.settings=e,this.commendationTarget=n,this.field=new Af(t),this.clanker=new Rf(t.closeHelper),Cf(e,t.settings),Xe("start-run",()=>t.start(!1)),Xe("start-short",()=>t.start(!0)),Xe("start-bonglandia",()=>location.assign(this.challengeLink.href)),Xe("open-settings",()=>this.configure(!0)),Xe("settings-back",()=>this.configure(!1)),Xe("resume-game",t.resume),Xe("pause-restart",t.restart),Xe("pause-menu",t.menu),Xe("evacuation-restart",t.restart),Xe("summary-restart",t.restart),Xe("summary-menu",t.menu),document.addEventListener("keydown",i=>this.modalKeys(i))}actions;settings;commendationTarget;dispatch=Dt("dispatch");hud=Dt("hud");street=document.getElementById("street");cover=Dt("cover");overlays={settings:Dt("settings"),helper:Dt("helper"),upgrade:Dt("upgrade"),stamp:Dt("stamp"),evacuation:Dt("evacuation"),summary:Dt("summary")};field;clanker;report=new Pf;menuBest=ee("menu-best",Je);summaryBest=ee("summary-best",Je);menuCommendation=Dt("menu-distinction");challengeLink=Dt("summary-bonglandia");updateChallenge=Lf();surface="dispatch";configuring=!1;drawProgress(t,e){this.updateChallenge(t),be(this.challengeLink,!t),e&&Sn(this.menuCommendation,Ju(e)),be(this.menuCommendation,!e)}draw(t,e,n,i,r){const a=If(t,e,n,this.configuring);t||this.menuBest(i);const o=a!==this.surface;if(a==="summary"&&t?(o&&this.report.draw(t,this.commendationTarget),this.summaryBest(i)):t&&(a==="field"||o)&&this.field.draw(t,this.settings.subtitles,r),t&&a==="stamp"){const c=String(t.stamp>=.4);this.cover.dataset.departing!==c&&(this.cover.dataset.departing=c)}o&&(a==="settings"&&this.drawSettings(!!t),t&&a==="evacuation"&&Sn(Dt("evacuation-title"),t.call&&t.call.missed>=t.call.limit?"Three calls lost":"Emergency evacuation"),t&&a==="helper"&&this.clanker.reset(t),t&&a==="upgrade"&&this.drawUpgrade(t)),this.show(a,!!t)}configure(t){this.configuring=t,t&&this.drawSettings(!1),this.show(t?"settings":"dispatch",!1)}drawSettings(t){const e=t?"Shift paused":"Settings",n=t?"Your work order is on hold.":"Adjust audio, aim, effects and subtitles.";Sn(Dt("settings-title"),e),Sn(Dt("settings-caption"),n),be(Dt("settings-back"),t),be(Dt("resume-game"),!t),be(Dt("pause-restart"),!t),be(Dt("pause-menu"),!t)}drawUpgrade(t){const e=t.call&&t.map.objectives[t.call.target].hp<=0;Sn(Dt("upgrade-caption"),e?"Call lost. Pick an upgrade and regroup at the next address.":`Wave ${t.wave} cleared. Pick one to continue.`);const n=Dt("upgrade-choices");n.replaceChildren();for(const[i,r]of t.choices.entries())this.mountUpgrade(n,t,r,i)}mountUpgrade(t,e,n,i){const r=Pa[n],a=el(t,"upgrade-choice"),o=String(i+1);a.setAttribute("aria-keyshortcuts",o),On(a,"strong",r.name),On(a,"span",r.description,"upgrade-description");const c=On(a,"span",`Level ${e.levels[n]+1}`,"upgrade-level");On(c,"kbd",o).setAttribute("aria-hidden","true"),a.addEventListener("click",()=>this.actions.upgrade(n))}show(t,e){const n=t!=="dispatch"&&t!=="field";if(be(this.dispatch,e),be(this.hud,!e||t==="summary"||t==="stamp"||t==="evacuation"),t===this.surface)return;const i=this.surface;this.surface=t,this.dispatch.inert=n,this.hud.inert=n,this.street.inert=n,be(this.cover,!n),this.cover.dataset.surface=t;for(const[r,a]of Object.entries(this.overlays))be(a,r!==t);n?this.overlays[t].querySelector("h2")?.focus({preventScroll:!0}):t==="field"?this.street.focus({preventScroll:!0}):Dt(i==="settings"?"open-settings":"game-title").focus({preventScroll:!0})}modalKeys(t){if(this.cover.hidden)return;if(t.key==="Escape"&&this.configuring){this.configure(!1);return}if(t.key!=="Tab")return;const e="button:not([disabled]):not([hidden]), input:not([disabled]), a[href]:not([hidden])",n=this.cover.querySelector(":scope > :not([hidden])")?.querySelectorAll(e);if(!n?.length){t.preventDefault();return}const i=n[0],r=n[n.length-1],a=document.activeElement;a&&a.matches(e)&&a!==(t.shiftKey?i:r)||(t.preventDefault(),(t.shiftKey?r:i).focus())}}const cr=256,Uf=[13982779,7519924,15181891,9545392,11233664,6982593,10663044,12884848];class kf{parts=[];cache=[];next=0;clear(){for(;this.parts.length;)this.cache.push(this.parts.pop());this.next=0}shatter(t){let e=(t.livery^Math.imul(t.id,73244475))>>>0;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,i=Me[t.kind].radius,r=i>.8?9:i>.48?6:4;for(let a=0;a<r;a++){let o;this.parts.length===cr?o=this.parts[this.next++%cr]:(o=this.cache.pop()??{},this.parts.push(o));const c=t.facing+(a+n()*.4)*Math.PI*2/r;o.shape=a%3;const l=o.shape===1,h=(l?2:1.18)+n()*(l?3.2:2);o.x=o.originX=t.x+Math.sin(c)*i*.5,o.z=o.originZ=t.z+Math.cos(c)*i*.5,o.y=(t.kind==="drone"?1.15:.25)+n()*i;const u=l?.31:.18;o.vx=Math.sin(c)*h+Math.max(-3,Math.min(3,(t.vx??0)*u)),o.vz=Math.cos(c)*h+Math.max(-3,Math.min(3,(t.vz??0)*u)),o.vy=(l?2.8:1.25)+n()*2.9,o.spin=(n()<.5?-1:1)*(l?10:4.7)*(.58+n()),o.angle=c,o.size=(.18+n()*.23+(l?.1:0))*Math.sqrt(i/.4),o.age=0,o.life=1.6+n()*1.45,o.color=o.shape===0?3292489:o.shape===2?10726059:Uf[t.livery&7]}}jet(t,e,n,i,r,a,o=0){for(const c of this.parts){const l=c.x-t.x,h=c.z-t.z,u=l*e+h*n;if(u<0||u>i||Math.abs(l*n-h*e)>r+u*o+c.size*.4)continue;const d=Math.min(7,a/Math.max(.27,c.size));c.vx=Math.max(-9,Math.min(9,c.vx+e*d)),c.vz=Math.max(-9,Math.min(9,c.vz+n*d)),c.vy=Math.min(5.8,c.vy+d*.17),c.spin=Math.min(13,c.spin+d*.5)}}step(t,e){for(let n=this.parts.length-1;n>=0;n--){const i=this.parts[n];if((i.age+=t)>=i.life){const h=this.parts.pop();n<this.parts.length&&(this.parts[n]=h),this.cache.push(i);continue}const r=i.x+i.vx*t,a=i.z+i.vz*t;e?.(r,i.z)?i.vx*=-.32:i.x=r,e?.(i.x,a)?i.vz*=-.32:i.z=a,i.vy-=9.8*t,i.y+=i.vy*t;let o=.4;const c=Math.max(.055,i.size*(i.shape===1?.18:.32));i.y<=c&&(i.y=c,i.vy=i.vy<-.75?-i.vy*(i.shape===0?.49:i.shape===1?.34:.23):0,o=i.shape===0?2.4:4.1);const l=Math.max(0,1-t*o);i.vx*=l,i.vz*=l,i.spin*=l,i.angle+=i.spin*t}}}const zf={croatia:[{name:"Marija",near:{x:-7.5,z:3.5},service:"meter",request:"Could you check the water meter? Our courtyard tap has been sputtering.",thanks:"That reading is mine to take to the water board. Thanks."},{name:"Niko",near:{x:-.5,z:7.5},service:"filing",request:"Can you file our petition to keep the market path open?",thanks:"A receipt! Last time they said the path was a rounding error."}],europe:[{name:"Irena",near:{x:-7.5,z:3.5},service:"meter",request:"Can you read the public meter? The tram crew is getting billed for a leak.",thanks:"Good. Now we can dispute the bill before they send it to the tram."},{name:"Emil",near:{x:-.5,z:7.5},service:"filing",request:"Please file our request for a crossing by the depot.",thanks:"One day we might even be authorized to cross."}],canada:[{name:"Amrita",near:{x:-7.5,z:3.5},service:"meter",request:"Can you check the west tap before we haul the hoses over? The east one froze.",thanks:"Perfect. I can get the community garden watered before dark."},{name:"Mina",near:{x:-.5,z:7.5},service:"filing",request:"Can you file our objections before they replace the library with lobby space?",thanks:"A filing number is not a library, but it does give us a hearing."}]},$a={meter:{target:"west blue tap",action:"Read water meter",evidence:"Meter reading saved"},filing:{target:"Clanker terminal",action:"File paperwork",evidence:"Receipt printed"}},Dl={x:-3.5,z:2.5},Ul={croatia:2,europe:5,canada:8},Nf=["refill","recycle","sprinkler"],kl={1:"Clerks file claims on buildings; sludge fouls lanes. Put a sprinkler by a property.",2:"Dozers can break barricades. Save a pulse for lighter machines piling up behind them.",3:"Permit Office: interrupt its windup with sustained spray.",4:"Inspectors target field equipment. Interrupt them before they can disable it.",5:"Drones fly over barricades and foul the ground. Keep a lane clear to the west tap.",6:"Developers convert damaged buildings. Bait the Property Fund’s marked attack away from homes.",7:"Replicators print clerks. Hit the printers first or budget for a lot of paper.",10:"The Housing Market opens its shutters after stamping. Spray then, and hold one property."},zl=["Technically, you increased the value of the property you are being evicted from.","No bugs found. Four new laws generated.","The investors have proposed affordable square footage. Singular."],xi=Ut?40:21,Ff=Ut?64:30,Of=Ut?48:24;function bs(s){return xi+.43*Math.sin(3*s+.58)+.26*Math.cos(5*s-.8)}function di({x:s,z:t}){return bs(Math.atan2(t,s))-Math.hypot(s,t)}function nl({x:s,z:t}){return Math.abs(s)>=Ff/2||Math.abs(t)>=Of/2}function Bf(s){const t=di(s);if(t<1.3)return"paving";if(t<2.8)return"road";const{x:e,z:n}=s;return Math.min(Math.abs(e),Math.abs(n),Math.abs(Math.abs(e)-Math.abs(n))*.7071)<.96?"road":"garden"}const Et=(xi+1)*2,Ce=Et,rr=Et*Ce,ce=-1;function zt(s,t){const e=Math.floor(s+Et/2),n=Math.floor(t+Ce/2);return e<0||e>=Et||n<0||n>=Ce?ce:n*Et+e}function Gt(s,t){return Math.hypot(s.x-t.x,s.z-t.z)}function Hf(s){return Ut||s<=3?"croatia":s<=6?"europe":"canada"}function $t(s,t,e,n,i){return{x:s,z:t,w:e,d:n,style:i}}function Za(s,t,e,n,i,r=3){return{...$t(s,t,r,3,i),name:e,hp:n,capacity:n}}const Gf={croatia:()=>[$t(-10.5,-8,5,4,0),$t(-5,-9,4,4,1),$t(10.5,-8,5,4,2),$t(-9,8,4,4,2),$t(-13,6,2,3,0),$t(-11.5,10.5,3,1,1),$t(7,8,4,4,0),$t(12,4.5,2,5,1)],europe:()=>[$t(-11,-7,4,4,1),$t(-5.5,-9,3,4,2),$t(10.5,-7,5,4,0),$t(-10,8,6,4,2),$t(8.5,8,5,4,1),$t(12,3.5,2,3,0)],canada:()=>[$t(-10,-8,6,4,1),$t(10,-8,6,4,2),$t(-10,8,4,6,0),$t(10.5,5.5,5,3,0)]};function Vf(){return[$t(-27,-16.5,5,3,0),$t(-24,-10,4,3,1),$t(-27.5,4.5,5,3,2),$t(-26.5,11,6,3,0),$t(-25,19.5,7,4,1),$t(-12.5,19,5,3,2),$t(-6.5,19.5,4,4,0),$t(8.5,20,6,4,1),$t(23,19,4,3,1),$t(28,19.5,4,4,0),$t(26.5,9.5,7,4,2),$t(27,4,5,3,0),$t(27.5,-17.5,6,4,1),$t(27,-8,7,4,3),$t(12.5,-19,6,4,2),$t(5.5,-19.5,4,3,0),$t(-8.5,-19,5,4,0),$t(-14,-19.5,3,3,1)]}function Ko(s){const t=Math.abs(s.x),e=Math.abs(s.z),n=t<9?0:Math.sign(s.x)*18,i=e<7?0:Math.sign(s.z)*14;return{streetX:n,streetZ:i,alongZ:Math.abs(s.x-n)<1,alongX:Math.abs(s.z-i)<1}}const Wf={croatia:["Marina Flats","Old Post House","Market Square"],europe:["Co-op Housing","Tram Depot","Union Square"],canada:["Northbank Co-op","Maple Court","Library Commons"]},Jo={croatia:{avenue:1,cross:1},europe:{avenue:2,cross:2},canada:{avenue:3,cross:3}};function Xf({x:s,z:t}){const e=!nl({x:s,z:t})&&Math.abs(s)>=13.5&&Math.abs(t)>=5.5,n=Math.abs(s)>=3.5&&Math.abs(s)<=5.5&&t===-8.5;return e||n}function Qu({x:s,z:t}){return s>=5&&s<15&&t>=7&&t<(Ut?13:12)}function qf(s,t,e){const n=Math.abs(t.x),i=Math.abs(t.z),{avenue:r,cross:a}=Jo[s];if(ba(e,t.x,t.z))return"paving";if(Ut){const{alongX:o,alongZ:c}=Ko(t);return o||c?"road":t.x<-21&&t.z>-22&&t.z<-17||t.x>20&&t.z>3&&t.z<12||t.z>16&&Math.abs(t.x)<4?"garden":"paving"}return s==="europe"&&t.z===-.5?"rail":n<r||i<a?"road":s==="croatia"&&t.z>3&&t.x<-11&&t.x>-14||s==="canada"&&Qu(t)?"paving":n>9&&i>3?"garden":"paving"}function Yf(s,t,e,n){const i=s%Et-Et/2+.5,r=Math.floor(s/Et)-Ce/2+.5,a={x:i,z:r,ground:"paving",solid:!1,dirt:0,wet:0,claimed:!1};if(di(a)<0)return a.solid=!0,a;if(nl(a))return a.ground=Bf(a),!Ut&&t==="europe"&&r===-2.5&&Math.abs(i-16.8)<1.35&&(a.solid=!0),a;const o=t==="canada"&&Xf(a);return a.solid=o||e.some(c=>ba(c,i,r))||ba(n[0],i,r)||ba(n[1],i,r),o?a.ground="garden":a.solid||(a.ground=qf(t,a,n[2])),a}function Nl(s){const t=Gf[s]();Ut&&t.push(...Vf());const[e,n,i]=Wf[s],r=[Za(Ut?-22.5:-6.5,Ut?-7.5:-3.5,e,150,0),Za(Ut?22.5:6.5,Ut?-7.5:-3.5,n,150,1),Za(.5,1.5,i,170,2,s==="europe"?5:3)],a=Array.from({length:rr},(l,h)=>Yf(h,s,t,r)),o=Ut?[{x:-18.5,z:-.5},{x:18.5,z:-.5},{x:.5,z:-13.5},{x:.5,z:13.5},{x:-18.5,z:-15.5},{x:18.5,z:-15.5}]:[{x:-14.5,z:-.5},{x:14.5,z:-.5},{x:.5,z:-11.5},{x:.5,z:11.5}];!Ut&&s==="europe"&&o.push({x:-14.5,z:4.5},{x:14.5,z:-4.5});const c=xi-2.5;return o.push({x:-c,z:-.5},{x:c,z:-.5},{x:.5,z:-c},{x:.5,z:c}),{district:s,tiles:a,buildings:t,objectives:r,taps:[{x:-4.5,z:3.5,active:!0},{x:5.5,z:4.5,active:s!=="canada"},...Ut?[{x:-19.5,z:-4.5,active:!0},{x:19.5,z:-4.5,active:!0},{x:3.5,z:-14.5,active:!0},{x:-2.5,z:17.5,active:!0}]:[]],helper:{x:-2.5,z:5.5},start:{x:.5,z:5.5},gates:o}}function jf(s){for(const t of s.tiles)t.solid||!Qu(t)||(t.ground="construction",t.claimed=!0)}function ba(s,t,e){return Math.abs(t-s.x)<s.w/2&&Math.abs(e-s.z)<s.d/2}function lr(s,t){const e=Math.abs(t.x-s.x),n=Math.abs(t.z-s.z);return e<=s.w/2+.5&&n<=s.d/2+.5&&(e<=s.w/2||n<=s.d/2)}class Ss{distance=new Int16Array(rr);target=new Int8Array(rr);queue=new Int16Array(rr);count=0;clear(){this.distance.fill(-1),this.target.fill(-1),this.count=0}seed(t,e=0){this.distance[t]>=0||(this.distance[t]=0,this.target[t]=e,this.queue[this.count++]=t)}fill(t,e=ce){const n=this.distance;for(let i=0;i<this.count;i++){const r=this.queue[i],a=r%Et;for(let o=0;o<4;o++){if(o===0&&a===0||o===1&&a===Et-1)continue;const c=r+Fl[o];c<0||c>=rr||n[c]>=0||c===e||t(c)||(n[c]=n[r]+1,this.target[c]=this.target[r],this.queue[this.count++]=c)}}}next(t){if(this.distance[t]<=0)return t;const e=t%Et;for(let n=0;n<4;n++){if(n===0&&e===0||n===1&&e===Et-1)continue;const i=t+Fl[n];if(this.distance[i]===this.distance[t]-1)return i}return t}}const Fl=[-1,1,-Et,Et],Ts=5,Ir=1.65,Ol=Array.from({length:Ts},(s,t)=>{const e=t/Ts*Math.PI*2-Math.PI/2;return{x:1.4*Math.cos(e),z:1.4*Math.sin(e)}}),$f=[[0,1],[1,0],[0,-1],[-1,0]],Dr=(s,t)=>(s.x-t.x)**2+(s.z-t.z)**2;function Bl(s,t,e,n){const i=zt(e.x,e.z);if(i===ce||s.blocked(i))return;const r=new Set([i]),a=[i],o=new Set;for(let l=0;l<a.length;l++){const h=s.map.tiles[a[l]];s.navigation.distance[a[l]]>=0&&Dr(h,s.player)>=.85**2&&!t.some(u=>u.hp>0&&Dr(h,u)<(Me.courier.radius+Me[u.kind].radius+.1)**2)&&o.add(h);for(const[u,d]of $f){const f=zt(h.x+u,h.z+d);f===ce||r.has(f)||(r.add(f),Dr(s.map.tiles[f],e)<=4.5**2&&!s.blocked(f)&&a.push(f))}}if(o.size<Ts)return;const c=[];if(n)for(let l=0;l<n.length;l++){const h=s.map.tiles[zt(n[l].x,n[l].z)];o.delete(h)&&(c[l]={x:h.x,z:h.z})}for(let l=0;l<Ts;l++){if(c[l])continue;const h=n?.[l]??{x:e.x+Ol[l].x,z:e.z+Ol[l].z};let u,d=1/0;for(const f of o){const m=Dr(f,h);m<d&&(u=f,d=m)}if(!u)return;o.delete(u),c[l]={x:u.x,z:u.z}}return c}const La=36,Ia=7,td=.23,Zf=[-.31,0,.31],Kf=[-.52,-.26,0,.26,.52],Jf=Array.from({length:Ia},(s,t)=>t*Math.PI*2/Ia),Qf={offsets:[0],reach:3.9,travel:4.7,windup:.78,damage:6,speed:4.5,recharge:2.4,turnRate:1.04},ed={offsets:Zf,reach:4.65,travel:6.4,windup:.86,damage:11,speed:5.4,recharge:1.28,turnRate:.87},tp={...ed,offsets:Kf,damage:12,recharge:.7},ep={offsets:Jf,reach:4.4,travel:6.4,windup:1.05,damage:13,speed:4.45,recharge:.7,turnRate:.73};function Ur(s,t){return t===1&&s==="sludge"?Qf:t>=2&&s==="dozer"?t<6?ed:tp:t>=7&&s==="replicator"?ep:void 0}const Hl=.45;function Gl(s,t,e,n,i,r){if(s(zt(t,e)))return 0;const a=Math.ceil(r*7);for(let o=1;o<=a;o++){const c=r*o/a;if(s(zt(t+n*c,e+i*c)))return r*(o-1)/a}return r}class np{bolts=[];pool=[];owner=null;recharge=0;ready(t){return this.owner===null&&this.recharge<=0&&this.bolts.length+t<=La}arm(t,e,n,i,r){if(!this.ready(i.offsets.length))return;const a={from:{x:e.x,z:e.z},heading:Math.atan2(n.z-e.z,n.x-e.x),duration:i.windup,rays:i.offsets.map(()=>({dx:0,dz:0,length:0}))};return this.track(a,e,n,i,0,0,r),this.owner=t,a}track(t,e,n,i,r,a,o){const c=Math.min(a,r-td),l=n.x-e.x,h=n.z-e.z;if(c>0&&l*l+h*h>.01){let u=Math.atan2(h,l)-t.heading;const d=2*Math.PI;u>Math.PI?u-=d:u<-Math.PI&&(u+=d);const f=i.turnRate*c;t.heading+=Math.max(-f,Math.min(f,u)),t.heading>Math.PI?t.heading-=d:t.heading<-Math.PI&&(t.heading+=d)}t.from.x=e.x,t.from.z=e.z;for(const[u,d]of t.rays.entries()){const f=t.heading+i.offsets[u];d.dx=Math.cos(f),d.dz=Math.sin(f),d.length=Gl(o,e.x,e.z,d.dx,d.dz,i.travel)}}fire(t,e,n){if(t===this.owner){this.owner=null,this.recharge=n.recharge;for(const i of e.rays){if(i.length<.18||this.bolts.length>=La)continue;const r=this.pool.pop()??{x:0,z:0,dx:0,dz:0,speed:0,damage:0,remaining:0};r.x=e.from.x,r.z=e.from.z,r.dx=i.dx,r.dz=i.dz,r.remaining=i.length,r.speed=n.speed,r.damage=n.damage,this.bolts.push(r)}}}cancel(t){t===this.owner&&(this.owner=null,this.recharge=.45)}clear(){this.pool.push(...this.bolts),this.bolts.length=0,this.owner=null,this.recharge=0}step(t,e,n,i){this.recharge=Math.max(0,this.recharge-t);for(let r=this.bolts.length-1;r>=0;r--){const a=this.bolts[r],o=Math.min(a.remaining,a.speed*t),c=Gl(n,a.x,a.z,a.dx,a.dz,o),l=e.x-a.x,h=e.z-a.z,u=Math.max(0,Math.min(c,l*a.dx+h*a.dz)),d=a.x+u*a.dx,f=a.z+u*a.dz,m=e.x-d,x=e.z-f,g=m*m+x*x<=Hl*Hl&&!n(zt(d+m*.5,f+x*.5));g&&i(a.damage),a.x+=a.dx*c,a.z+=a.dz*c,a.remaining-=c,(g||c<o||a.remaining<=1e-8)&&(this.pool.push(a),this.bolts[r]=this.bolts[this.bolts.length-1],this.bolts.pop())}}}const Bs=Math.ceil(Et/2),Ka=Math.ceil(Ce/2);class ip{head=new Int16Array(Bs*Ka);next=new Int16Array(Ye);separate(t){this.head.fill(-1);for(let e=0;e<t.length;e++){const n=t[e];if(n.hp<=0)continue;const i=Math.floor((n.x+Et/2)*.5),r=Math.floor((n.z+Ce/2)*.5);if(i<0||i>=Bs||r<0||r>=Ka)continue;for(let o=Math.max(0,r-1);o<=Math.min(Ka-1,r+1);o++)for(let c=Math.max(0,i-1);c<=Math.min(Bs-1,i+1);c++)for(let l=this.head[o*Bs+c];l>=0;l=this.next[l]){const h=t[l];if(n.kind==="drone"!=(h.kind==="drone"))continue;const u=Math.min(1.05,(Me[n.kind].radius+Me[h.kind].radius)*.83);let d=n.x-h.x,f=n.z-h.z;const m=d*d+f*f;if(m>=u*u)continue;const x=Math.sqrt(m);x<.001?(d=(n.id^h.id)&1?1:-1,f=0):(d/=x,f/=x);const g=Math.min(.52,(u-x)*1.6),p=g/Math.max(1,Me[n.kind].mass),M=g/Math.max(1,Me[h.kind].mass);n.vx+=d*p,n.vz+=f*p,h.vx-=d*M,h.vz-=f*M}const a=r*Bs+i;this.next[e]=this.head[a],this.head[a]=e}}}const Vl=[2,2,2,1,0,2,1,0,1,2],sp=3;function rp(s,t){return Math.round((9+(s-1)*2.4)*(t?.62:1))}const Vi=["narrow","triple","wide","rotary","hammer"],ar={narrow:{label:"Needle",description:"Long, precise jet. Punch through a file of enemies.",reach:1.24,damage:1.1,push:1.05,consumption:.88,width:.2,flare:.025,angles:[0]},triple:{label:"Trident",description:"Three angled jets cover one street and both flanks.",reach:1,damage:.91,push:.89,consumption:1.02,width:.22,flare:.035,angles:[0,-.31,.31]},wide:{label:"Street Fan",description:"A short, broad sheet for clearing a whole crowd.",reach:.78,damage:.83,push:.82,consumption:1.06,width:.26,flare:.074,angles:[0,-.24,.24,-.48,.48]},rotary:{label:"Twin Rotor",description:"Two jets sweep from side to side without turning the hose.",reach:1.06,damage:1.12,push:1.02,consumption:.97,width:.27,flare:.052,angles:[-.16,.16]},hammer:{label:"Water Hammer",description:"Heavy pressure slugs shove packs back between beats.",reach:.94,damage:3.15,push:6.4,consumption:2.45,width:.39,flare:.068,angles:[0]}};function ap(s,t){return s!=="hammer"||t%.48<.18}function op(s,t){return s==="rotary"?Math.sin(t*7.5)*.48:0}class cp{heading=0;front=0;turning=0;live=!1;reset(){this.live=!1,this.front=this.turning=0}advance(t,e,n,i){const r=Math.hypot(e,n)<.03?-Math.PI/2:Math.atan2(n,e);this.live||(this.heading=r,this.live=!0);const a=Math.atan2(Math.sin(r-this.heading),Math.cos(r-this.heading)),o=15,c=Math.exp(-o*t),l=this.turning-o*a;this.heading+=a+(-a+l*t)*c,this.turning=(this.turning-o*l*t)*c,this.front=Math.min(i,this.front+44*t)}}const Wl=19,nd=6.5,Sa=13,id=12,lp=33,Xl=Sa*.78,hp=12,Ja=.25;function up(s,t,e,n){const i=Math.hypot(t,e);if(i>0){const c=Math.hypot(s.x,s.z);if(c<Xl){const l=c>1e-8?(s.x*t+s.z*e)/(c*i):1,u=1+Math.max(0,Math.min(1,(l-.9)/.08))*(lp/id-1),d=Math.min(Xl-c,n*u);n+=d*(1-1/u)}}const r=t-s.x,a=e-s.z,o=Math.hypot(r,a);o<=n?(s.x=t,s.z=e):(s.x+=r/o*n,s.z+=a/o*n)}const dp=8,fp=3,ql=4.3,pp=9.5,mp=12.5,gp=1.5,xp=23,vp=2.35,_p=.55,Yl=1.45,jl=2.45,$l=[1/0,9,7,5],Mp=Array.from({length:25},(s,t)=>({x:t%5-2,z:Math.floor(t/5)-2})).filter(({x:s,z:t})=>s*s+t*t>0&&s*s+t*t<=5),sd=[-1,1,-Et,Et],yp=[[0,-1],[1,0],[0,1],[-1,0]],bp=3,Sp=.65,wp=[...sd,-Et-1,-Et+1,Et-1,Et+1],Zl=19,Kl=8;function kr(s){return s.hp>0&&s.hp<=s.capacity*_p}const Ep=[{kind:"clerk",from:1,weight:5},{kind:"sludge",from:1,weight:4},{kind:"dozer",from:2,weight:3},{kind:"inspector",from:4,weight:3},{kind:"drone",from:5,weight:2},{kind:"developer",from:6,weight:2},{kind:"replicator",from:7,weight:1}];class Tp{constructor(t){this.game=t}game;enemies=[];airdrops=[];threats=new np;airdropClock=1/0;dropSerial=0;queue=[];light=new Set;crowd=new ip;crowdClock=0;nextUnit=0;nextGate=0;nextId=0;spawnClock=0;packInterval=0;packSize=0;callGates=[];sprinklerClock=0;sprinklerSoaked=new Map;exposedSprinklers=[];injectionClock=0;priorityClock=0;replicas=0;courierAnnounced=!1;pursuit=new Ss;condemnation=new Ss;utilities=new Ss;hoseClock=0;pump=0;rotorTime=0;nozzleMotion=new cp;washedUnits=new Set;washedProps=new Set;burstClock=0;boltHit=t=>this.hitPlayer(this.game.player,0,t);begin(t,e){this.clear();const{short:n,wave:i,pressure:r}=this.game;i>=2&&(this.airdropClock=n?3.5:7);const a=28+(i-1)*2,o=Math.max(a,12*1.31**(i-1)),c=(1+r*.045)*(n?.27:1);let l=this.game.call?rp(i,n):Math.ceil(o*c),h=0;for(;l>0;){const d=Ep.filter(x=>x.from<=i&&Me[x.kind].cost<=l);let f=this.game.random()*d.reduce((x,g)=>x+g.weight,0);const m=d.find(x=>(f-=x.weight)<0)??d[0];this.queue.push(m.kind),h++,h%4===2&&this.queue.push(h%8===2?"courier":"clerk"),l-=Me[m.kind].cost}const u=this.queue.splice(0);for(let d=0;d<u.length;d++){e&&d===(n?0:Math.floor(u.length*.4))&&this.queue.push(e),this.queue.push(u[d]);for(const f of[d%3===0?"courier":"clerk","sludge",d%2?"courier":"clerk"])this.light.add(this.queue.length),this.queue.push(f)}this.packSize=i<=2?8:i<=5?10:12,this.packInterval=Math.max(Sp,t*(n?.57:.72)/Math.ceil(this.queue.length/this.packSize)),this.spawnClock=this.game.call?1.8:n?.12:.9,this.game.call&&(this.nextGate=0),this.callGates=this.game.call?this.game.gatesForCall():[]}cancelAirdrops(){this.airdrops.length=0,this.airdropClock=1/0}clear(){this.cancelAirdrops(),this.threats.clear(),this.enemies.length=0,this.queue.length=0,this.light.clear(),this.crowdClock=0,this.nextUnit=0,this.burstClock=0,this.hoseClock=0,this.pump=this.rotorTime=0,this.nozzleMotion.reset(),this.game.player.streamLanes.length=0,this.sprinklerClock=0,this.exposedSprinklers.length=0,this.injectionClock=0,this.priorityClock=0,this.replicas=0,this.pursuit.clear(),this.condemnation.clear(),this.utilities.clear()}step(t,e){this.game.refreshRoutes(),this.serviceAirdrops(t),this.threats.step(t,this.game.player,this.game.blocked,this.boltHit),this.deploy(t),this.tools(t,e),this.sprinklerClock+=t,this.sprinklerClock>=.2&&(this.serviceDefenses(this.sprinklerClock),this.sprinklerClock=0),this.crowdClock-=t,this.crowdClock<=0&&(this.crowd.separate(this.enemies),this.crowdClock=.075),this.refreshPriorityRoutes(t);for(let n=this.enemies.length-1;n>=0;n--){const i=this.enemies[n];i.hp>0?this.moveUnit(i,t):(this.threats.cancel(i.id),this.game.scrap.shatter(i),this.game.wreck(i,i.escort?1:Me[i.kind].reward,(i.directHit??0)>0),i.replica&&this.replicas--,this.enemies.splice(n,1))}}get groundCap(){return Ye-(this.airdrops.length?Ts:0)}serviceAirdrops(t){const e=this.game,n=this.airdrops[0];if(n){if(n.remaining=Math.max(0,n.remaining-t),n.remaining>1e-8)return;this.airdrops.length=0;const o=Bl(e,this.enemies,n,n.sites);if(o){for(const c of o)this.spawn("courier",c,!1,!0,!0);e.signal("airdrop",n,1),this.hitPlayer(n,1.35,7)}this.airdropClock=e.short?10:18;return}if(this.airdropClock-=t,this.airdropClock>0||(this.airdropClock=.6,this.enemies.length>Ye-Ts)||e.phase==="combat"&&e.timer<=Ir+t)return;const{x:i,z:r}=e.player,a=Bl(e,this.enemies,{x:i,z:r});a&&(this.airdrops.push({id:++this.dropSerial,x:i,z:r,sites:a,remaining:Ir,duration:Ir}),e.signal("flyover",{x:i,z:r},Ir))}deploy(t){if(this.nextUnit>=this.queue.length||this.enemies.length>=this.groundCap||(this.spawnClock-=t,this.spawnClock>0))return;const e=this.game,n=this.callGates.length?this.callGates:e.map.gates,i=Math.min(e.wave<=3?1:2,n.length),r=this.nextGate%(e.call?i:n.length),a=Math.min(this.packSize,this.queue.length-this.nextUnit,this.groundCap-this.enemies.length);let o=[],c=r;for(let l=0;l<n.length;l++){const h=(r+l)%n.length,u=n[h];if(Gt(u,e.player)<ql)continue;const d=this.gateApron(u),f=[];for(let m=0;m<a;m++){const x=this.queue[this.nextUnit+m],g=Me[x].radius,p=d.find(M=>f.every((y,v)=>{const T=g+Me[this.queue[this.nextUnit+v]].radius+.1;return(M.x-y.x)**2+(M.z-y.z)**2>=T**2})&&this.safeSpawn(x,M));if(!p)break;f.push(p)}if(f.length>o.length&&(o=f,c=h),f.length===a)break}if(!o.length){this.spawnClock=.25;return}for(const l of o)this.spawn(this.queue[this.nextUnit],l,!1,this.light.has(this.nextUnit)),this.nextUnit++;this.nextGate=e.call?this.nextGate+1:c+1,this.spawnClock=this.packInterval}gateApron(t){const{blocked:e,map:n}=this.game,i=zt(t.x,t.z);if(e(i))return[];const r=[i],a=new Set(r),o=[];for(let c=0;c<r.length;c++){const l=c===0?t:n.tiles[r[c]];o.push(l);for(const[h,u]of yp){const d=zt(l.x+h,l.z+u);if(a.has(d)||e(d))continue;a.add(d);const f=n.tiles[d];Math.abs(f.x-t.x)+Math.abs(f.z-t.z)<=bp+.01&&r.push(d)}}return o}safeSpawn(t,e){const n=this.game,i=zt(e.x,e.z);if(n.blocked(i)||Gt(e,n.player)<ql||t!=="drone"&&n.navigation.distance[i]<0)return!1;const r=Me[t].radius;for(const a of this.enemies){if(a.hp<=0)continue;const o=a.x-e.x,c=a.z-e.z,l=r+Me[a.kind].radius+.1;if(o*o+c*c<l*l)return!1}return!0}spawn(t,e,n=!1,i=!1,r=!1){const a=Me[t].hp*(i?.56:1)*(1+this.game.pressure*.038);this.enemies.push({id:++this.nextId,airdropped:r,kind:t,x:e.x,z:e.z,hp:a,capacity:a,livery:Math.floor(this.game.random()*65536),facing:0,wet:0,windup:0,vx:0,vz:0,travelX:0,travelZ:0,cooldown:.35,waypoint:ce,windupDamage:0,spawnClock:5,offspring:0,replica:n,escort:i,pursuingPlayer:!1,target:null}),n&&this.replicas++;const o=mf[t];o&&this.game.say("Neon",o,8),t==="courier"&&!this.courierAnnounced&&!this.game.notice&&(this.courierAnnounced=!0,this.game.say("Neon","Red pennant! Couriers follow you farther than the other machines. Sidestep the windup.",4,{subtitle:!0}))}practiceHose(t,e){this.tools(t,{...e,pulse:!1,burst:!1})}tools(t,e){const n=this.game,i=n.player,r=n.levels;i.spraying=e.spray;const a=i.streamLanes;e.spray||(this.nozzleMotion.reset(),a.length=0,this.hoseClock=0);const o=this.pump;if(e.spray&&(this.rotorTime+=t),(e.spray||this.pump>0)&&(this.pump=(this.pump+t)%.48),!e.spray&&this.pump<o&&(this.pump=0),this.burstClock=Math.max(0,this.burstClock-t),!e.spray&&!e.pulse&&!e.burst)return;const c=i.aim.x-i.x,l=i.aim.z-i.z,h=Math.hypot(c,l),u=h<.03?0:c/h,d=h<.03?-1:l/h,f=7.6+r.reach*1.5,m=1+r.force*.19;if(e.pulse&&i.pulseCooldown===0&&i.water>=Kl){this.spend(Kl),i.pulseCooldown=5,n.signal("pulse",i),n.scenery.impact(i,3.8,24*m);for(const A of this.enemies){const L=Gt(i,A);L>=3.8||this.soak(A,(1-L/7.6)*23*m,7.3*m,!0)}for(let A=-3;A<=3;A++)for(let L=-3;L<=3;L++)L*L+A*A<=12&&n.clean(zt(i.x+L,i.z+A),.38)}if(e.burst&&i.water>=Zl&&this.burstClock===0){this.spend(Zl),this.burstClock=.65,this.washedUnits.clear(),this.washedProps.clear();const A=this.sweep(u,d,f+1.4,.92,.26+r.width*.045,42*m,9.5*m,.88);n.signal("burst",{x:i.x+u*A,z:i.z+d*A},A)}if(!e.spray)return;const x=i.water===0,g=x?.24:1,p=ar[i.nozzle],M=this.nozzleMotion;if(M.advance(t,c,l,f*p.reach*(x?.57:1)),!ap(i.nozzle,o)){a.length=0,i.spraying=!1,this.hoseClock=0;return}x||this.spend(t*(n.call?5:9)*(1-.12*r.recycle)*(n.wave>=3?1.15:1)*p.consumption);const y=M.heading+op(i.nozzle,this.rotorTime),v=p.width*(1+.2*r.width),T=p.flare*(1+.25*r.width);this.washedUnits.clear(),this.washedProps.clear(),this.hoseClock-=t;const E=this.hoseClock<=0;E&&(this.hoseClock=.075),a.length=Math.min(a.length,p.angles.length);for(let A=0;A<p.angles.length;A++){const L=y+p.angles[A],b=Math.cos(L),S=Math.sin(L),R=this.sweep(b,S,M.front,v,T,33*t*g*m*p.damage,11*t*g*m*p.push,t*1.45*g),U=a[A]??(a[A]={from:{x:0,z:0},at:{x:0,z:0},width:0});U.from.x=i.x,U.from.z=i.z,U.at.x=i.x+b*R,U.at.z=i.z+S*R,U.width=v+R*T,A===0&&Object.assign(i.streamEnd,U.at),E&&n.events.push({kind:"spray",at:{...U.at},from:{...U.from},nozzle:i.nozzle,lane:A,strength:g/p.angles.length})}}spend(t){const e=this.game.player,n=Math.min(t,e.water);e.water-=n,this.game.liters+=n}sweep(t,e,n,i,r,a,o,c){const l=this.game,h=l.player,u=this.trace(t,e,n,c,a);l.scrap.jet(h,t,e,u,i,o,r);for(const d of this.enemies){const f=d.x-h.x,m=d.z-h.z,x=f*t+m*e;if(x<0||x>u||this.washedUnits.has(d.id))continue;const g=Math.abs(f*e-m*t);if(!(g>i+x*r+Me[d.kind].radius*.45)){if(g>.05){const p=Math.hypot(f,m);if(this.trace(f/p,m/p,p)<p-1e-5)continue}this.washedUnits.add(d.id),this.soak(d,a,o,!0)}}return u}trace(t,e,n,i=0,r=0){const{game:a}=this,o=a.player,c=o.x+Et/2,l=o.z+Ce/2;let h=Math.floor(c),u=Math.floor(l);const d=Math.sign(t),f=Math.sign(e),m=Math.abs(t)>1e-8?1/Math.abs(t):1/0,x=Math.abs(e)>1e-8?1/Math.abs(e):1/0;let g=Number.isFinite(m)?(d>0?h+1-c:c-h)*m:1/0,p=Number.isFinite(x)?(f>0?u+1-l:l-u)*x:1/0,M=0;for(;M<=n;){const y=h<0||u<0||h>=Et||u>=Ce?ce:u*Et+h;if(a.blocked(y))return r&&!this.washedProps.has(y)&&(this.washedProps.add(y),a.scenery.strike(y,r)),M;i&&a.clean(y,i),g<p?(M=g,h+=d,g+=m):(M=p,u+=f,p+=x)}return n}sideHit(t,e){this.soak(t,e,0)}soak(t,e,n,i=!1){if(t.hp<=0)return;i&&(t.directHit=.95);const r=this.game.player,a=t.kind==="market"&&!t.open?e*.45:e;if(t.hp-=a,t.wet=1,t.kind==="permit"&&t.target&&t.hp>0&&(t.windupDamage+=a,t.windupDamage>=xp&&(this.endWindup(t),t.cooldown=1.4,this.game.signal("splash",t,1.7))),!n)return;const o=t.x-r.x,c=t.z-r.z,l=n/(Math.max(.1,Math.hypot(o,c))*Me[t.kind].mass);t.vx+=o*l,t.vz+=c*l}serviceDefenses(t){const e=this.game,n=$l[e.levels.sprinkler]??$l[3];this.injectionClock+=t;const i=this.injectionClock>=n;i&&(this.injectionClock-=n),this.exposedSprinklers.length=0,this.sprinklerSoaked.clear();for(let r=e.deployables.length-1;r>=0;r--){const a=e.deployables[r];if(e.wave>=9&&a.kind==="barrier"&&e.damageBuild(a,(e.short?5:1.25)*t),a.kind!=="planter"&&a.kind!=="sprinkler")continue;const o=a.kind==="sprinkler",c=o&&i,l=o?jl:1.3,h=o?this.sprinklerPressure(a):1,u=(t*(o?.55:.36)+(c?.38:0))*h,d=Math.floor(l);for(let m=-d;m<=d;m++)for(let x=-d;x<=d;x++)x*x+m*m<=l*l&&e.clean(zt(a.x+x,a.z+m),u);if(!o)continue;this.exposedSprinklers.push(a),e.signal(c?"pulse":"splash",a,l*(.65+h*.35));const f=(t*6.5+(c?5:0))*h;for(const m of this.enemies){if(m.hp<=0||(this.sprinklerSoaked.get(m)??0)>=f)continue;const x=Gt(a,m);x>=l||!this.clearLane(a,m,x)||this.sprinklerSoaked.set(m,f)}}for(const[r,a]of this.sprinklerSoaked)this.soak(r,a,0);this.sprinklerSoaked.clear()}sprinklerPressure(t){let e=0;for(const{x:n,z:i}of Mp)if(this.game.obstacle(zt(t.x+n,t.z+i))?.kind==="sprinkler"&&++e===3)break;return 1/(1+e/3)}refreshPriorityRoutes(t){if(this.priorityClock-=t,this.priorityClock>0)return;const e=this.enemies.some(r=>r.kind==="developer"&&r.hp>0&&!this.inHuntRange(r)),n=this.enemies.some(r=>r.kind==="inspector"&&r.hp>0&&!this.inHuntRange(r)),i=this.enemies.some(r=>r.kind!=="drone"&&r.hp>0&&this.inHuntRange(r));if(this.priorityClock=.2,i){const{player:r,blocked:a}=this.game,o=zt(r.x,r.z);this.pursuit.clear(),a(o)||(this.pursuit.seed(o),this.pursuit.fill(a))}else this.pursuit.clear();e&&this.routeToDamagedProperty(),n&&this.routeToUtilities()}inHuntRange(t){const{player:e}=this.game,n=t.kind==="courier"?gp:0,i=(t.pursuingPlayer?mp:pp)+n;return(t.x-e.x)**2+(t.z-e.z)**2<=i**2}routeToDamagedProperty(){const{map:t,blocked:e}=this.game,n=this.condemnation;n.clear();for(let i=0;i<t.objectives.length;i++){const r=t.objectives[i];if(!(!this.game.attackable(i)||!kr(r)))for(let a=0;a<t.tiles.length;a++)!e(a)&&lr(r,t.tiles[a])&&n.seed(a,i)}n.fill(e)}routeToUtilities(){const{blocked:t,deployables:e}=this.game,n=this.utilities;n.clear();for(const i of e)if(i.kind!=="barrier")for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){if(Math.abs(a)+Math.abs(r)>1)continue;const o=zt(i.x+a,i.z+r);t(o)||n.seed(o)}n.fill(t)}ramGlide(t,e,n){if(n<nd)return;const i=e.x-t.x,r=e.z-t.z,a=i*i+r*r;if(a<1e-8)return;const o=Math.sqrt(a),c=i/o,l=r/o,h=Math.min(t.x,e.x),u=Math.max(t.x,e.x),d=Math.min(t.z,e.z),f=Math.max(t.z,e.z);for(const m of this.enemies){if(m.hp<=0||m.kind==="drone"||(m.ramCooldown??0)>0)continue;const x=Me[m.kind],g=.29+x.radius;if(m.x<h-g||m.x>u+g||m.z<d-g||m.z>f+g)continue;const p=Math.max(0,Math.min(1,((m.x-t.x)*i+(m.z-t.z)*r)/a)),M={x:t.x+i*p,z:t.z+r*p},y=(m.x-M.x)**2+(m.z-M.z)**2;if(y>g**2||!this.clearLane(M,m,Math.sqrt(y)))continue;m.ramCooldown=.5,this.soak(m,3+n*1.8,0,!0);const v=n*.77/x.mass;m.vx+=c*v,m.vz+=l*v,this.game.events.push({kind:"ram",at:{x:m.x,z:m.z},from:{x:m.x-c,z:m.z-l},strength:Math.min(1,n/13)})}}moveUnit(t,e){const n=this.game,i=Me[t.kind],r=t.kind==="drone",a=Math.min(i.radius,.41);t.wet=Math.max(0,t.wet-e*2.5),t.cooldown=Math.max(0,t.cooldown-e),t.ramCooldown&&(t.ramCooldown=Math.max(0,t.ramCooldown-e)),t.directHit&&(t.directHit=Math.max(0,t.directHit-e)),n.slide(t,t.vx*e,t.vz*e,a,r),t.vx*=1-e*6,t.vz*=1-e*6;const o=zt(t.x,t.z);!r&&o!==ce&&this.dirty(o,e*(t.escort?.32:1)*(t.kind==="sludge"?.55:.048)),this.spawnClerk(t,e);const c=this.inHuntRange(t);if(c!==t.pursuingPlayer&&(t.pursuingPlayer=c,t.waypoint=ce,c&&(t.target?.type==="property"||t.target?.type==="build")&&this.endWindup(t)),t.target){if(this.brakeUnit(t,e,a,r),t.threat){const X=Ur(t.kind,n.wave);X&&(this.threats.track(t.threat,t,n.player,X,t.windup,e,n.blocked),t.facing=Math.PI/2-t.threat.heading)}t.windup=Math.max(0,t.windup-e),t.windup===0&&this.attack(t,t.target);return}if(t.open){if(t.cooldown>0){this.brakeUnit(t,e,a,r);return}t.open=!1}const l=this.aimUnit(t,o),h=l.at.x-t.x,u=l.at.z-t.z,d=Math.hypot(h,u);if(l.target||d<=.04){d>.04&&(t.facing=Math.atan2(h,u)),this.brakeUnit(t,e,a,r),l.target&&t.cooldown===0&&this.startWindup(t,l.at,l.target);return}const f=i.mass<2?c?1.4:1.32:1.2,m=i.speed*f*(n.short?1.3:1),x=m*(1-t.wet*.19),g=m*e/Math.min(.49,.28+.04*i.mass),p=h/d,M=u/d,y=t.travelX??0,v=t.travelZ??0,T=y*p+v*M,E=v*p-y*M;let A=T<x?Math.min(x,T+g*(T<0?1.65:1)):Math.max(x,T-g*1.65),L=Math.sign(E)*Math.max(0,Math.abs(E)-g*(d<.42?2.8:1.55));const b=Math.hypot(A,L),S=b>x?x/b:1;A*=S,L*=S;const R=p*A-M*L,U=M*A+p*L,V=Math.min(e,Math.min(.28,d)/Math.max(.01,b*S)),H=t.x,O=t.z;n.slide(t,R*V,U*V,a,r),t.travelX=t.x!==H?R:0,t.travelZ=t.z!==O?U:0,Math.abs(t.travelX)+Math.abs(t.travelZ)>.04&&(t.facing=Math.atan2(t.travelX,t.travelZ))}brakeUnit(t,e,n,i){const r=Math.max(0,1-e*30),a=(t.travelX??0)*r,o=(t.travelZ??0)*r;t.travelX=Math.abs(a)>.04?a:0,t.travelZ=Math.abs(o)>.04?o:0,(t.travelX||t.travelZ)&&this.game.slide(t,t.travelX*e,t.travelZ*e,n,i)}aimUnit(t,e){const n=this.game;if(t.pursuingPlayer)return this.aimPlayer(t,e);if(t.kind==="drone")return this.aimDroneProperty(t);const i=this.aimSprinkler(t);if(i)return i;const r=this.condemnation,a=t.kind==="developer"&&r.distance[e]>=0?r:n.navigation,o=a.target[e],c=n.map.objectives[o];if(a.distance[e]===0&&c?.hp>0)return{at:c,target:{type:"property",index:o}};const l=c??this.nearestObjective(t)??n.player,h=this.nearBreach(t,l,a.distance[e]<0);if(h)return h;const u=t.waypoint;if(u!==ce){const d=n.map.tiles[u];if(!n.blocked(u)&&Gt(d,t)>.08)return{at:d};t.waypoint=ce}if(t.kind==="inspector"){const d=this.aimInspector(t,e);if(d)return d}return this.followRoute(t,e,a)??{at:l}}aimSprinkler(t){let e=jl+.35,n;for(const i of this.exposedSprinklers){if(i.hp<=0)continue;const r=Gt(t,i);r>=e||!this.clearLane(t,i,r)||(n=i,e=r)}if(n)return t.waypoint=ce,e<=Yl?{at:n,target:{type:"build",item:n}}:{at:n}}aimPlayer(t,e){const{player:n,map:i,blocked:r}=this.game,a=Gt(t,n),o=t.escort?void 0:Ur(t.kind,this.game.wave);if(o&&a>1.6&&a<o.reach&&t.cooldown===0&&this.threats.ready(o.offsets.length)&&this.clearLane(t,n,a))return{at:n,target:{type:"volley"}};const c=t.kind==="drone"?5.2:t.kind==="fund"?4.6:t.kind==="market"?4.8:t.kind==="permit"?3.2:0;if(t.kind==="drone")return a<c?{at:n,target:{type:"area"}}:{at:n};if(a<(c||Me[t.kind].radius+.63)&&this.clearLane(t,n,a))return t.waypoint=ce,{at:n,target:{type:c?"area":"player"}};const l=this.pursuit,h=this.nearBreach(t,n,l.distance[e]<0);if(h)return h;const u=t.waypoint;return u!==ce&&(u===e||l.distance[u]===l.distance[e]-1)&&!r(u)&&Gt(i.tiles[u],t)>.08?{at:i.tiles[u]}:(t.waypoint=ce,this.followRoute(t,e,l)??{at:n})}clearLane(t,e,n){const i=Math.ceil(n*3);for(let r=1;r<i;r++){const a=r/i;if(this.game.blocked(zt(t.x+(e.x-t.x)*a,t.z+(e.z-t.z)*a)))return!1}return!0}breachReach(t){return 1.12+Math.min(.55,Me[t.kind].radius)}nearBreach(t,e,n){const i=e.x-t.x,r=e.z-t.z,a=i*i+r*r;if(a<.01)return;const o=this.game,c=Me[t.kind].mass>=3.5,l=n?.27:c?.63:.82,h=l*l*a;let u=Math.min(this.breachReach(t)**2,a),d,f;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){const g=zt(t.x+x,t.z+m),p=o.map.tiles[g];if(!p||p.solid)continue;const M=p.x-t.x,y=p.z-t.z,v=M*M+y*y,T=M*i+y*r;if(v>=u||T<=0||T*T<h*v)continue;const E=o.scenery.propAt(g),A=E?void 0:o.obstacle(g);!E&&A?.kind!=="barrier"&&A?.kind!=="planter"||A?.kind==="barrier"&&!c&&!n&&T*T<.91*v*a||this.breachLane(t,p,g)&&(u=v,d=E??A,f=E?{type:"prop",prop:E}:{type:"build",item:A})}if(d&&f)return{at:d,target:f}}breachLane(t,e,n){const i=e.x-t.x,r=e.z-t.z,a=Math.sign(i),o=Math.sign(r),c=a?1/Math.abs(i):1/0,l=o?1/Math.abs(r):1/0;let h=Math.floor(t.x),u=Math.floor(t.z),d=a?(a>0?h+1-t.x:t.x-h)*c:1/0,f=o?(o>0?u+1-t.z:t.z-u)*l:1/0;const m=(x,g)=>{const p=zt(x+.5,g+.5);return p!==n&&this.game.blocked(p)};if(m(h,u))return!1;for(;d<1||f<1;){if(Math.abs(d-f)<1e-8){if(m(h+a,u)&&m(h,u+o))return!1;h+=a,u+=o,d+=c,f+=l}else d<f?(h+=a,d+=c):(u+=o,f+=l);if(m(h,u))return!1}return!0}aimInspector(t,e){if(this.utilities.distance[e]===0){const n=this.game.deployables.find(i=>i.kind!=="barrier"&&Gt(t,i)<Yl);if(n)return{at:n,target:{type:"build",item:n}}}return this.followRoute(t,e,this.utilities)}followRoute(t,e,n){let i=n.next(e);if(i!==e){if(t.kind==="sludge"){const r=this.game.map.tiles;for(const a of sd){const o=e+a;n.distance[o]===n.distance[e]-1&&(Math.abs(r[o].x-r[e].x)>1||r[o].dirt>r[i].dirt&&(i=o))}}return t.waypoint=i,{at:this.game.map.tiles[i]}}}aimDroneProperty(t){const e=this.nearestObjective(t);return e&&Gt(t,e)<2.7&&t.cooldown===0?{at:e,target:{type:"property",index:this.game.map.objectives.indexOf(e)}}:{at:e??this.game.player}}nearestObjective(t){let e,n=1/0;for(const[i,r]of this.game.map.objectives.entries()){if(!this.game.attackable(i))continue;const a=Gt(t,r);a>=n||(e=r,n=a)}return e}startWindup(t,e,n){if(n.type==="volley"){const a=Ur(t.kind,this.game.wave),o=a&&this.threats.arm(t.id,t,e,a,this.game.blocked);if(!o)return;t.threat=o,t.windup=o.duration,t.target=n,t.windupDamage=0;return}t.target=n,t.windupDamage=0;const i=ys[t.kind],r=n.type==="area"||n.type==="property"&&(t.kind!=="developer"||kr(this.game.map.objectives[n.index]));i&&r?(t.impact={x:e.x,z:e.z},t.windup=i.windup+(this.game.call?t.kind==="permit"?.45:t.kind==="market"?.75:0:0)):t.windup=t.kind==="inspector"?.9:Me[t.kind].mass>=4?1.12:.56}endWindup(t){t.threat&&(this.threats.cancel(t.id),t.threat=void 0),t.target=null,t.impact=void 0,t.windup=0}attack(t,e){if(e.type==="volley"){const a=t.threat,o=Ur(t.kind,this.game.wave);a&&o&&(this.threats.fire(t.id,a,o),this.game.signal("volley",a.from)),this.endWindup(t),t.cooldown=2.8;return}const n=t.impact;this.endWindup(t);const i=Me[t.kind],r=i.hit*(t.escort?.34:1)*(1+this.game.pressure*.07);if(t.cooldown=i.mass>=4?1.35:t.kind==="courier"?.78:.92,n&&e.type==="area"){this.landArea(t,n,t.kind==="permit"?r*.65:r,!1);return}if(n&&e.type==="property"&&(t.kind==="drone"||t.kind==="fund"||t.kind==="market")){this.landArea(t,n,r,!0);return}switch(e.type){case"player":{const a=Gt(t,this.game.player);a<=i.radius+.76&&this.clearLane(t,this.game.player,a)&&this.hitPlayer(t,i.radius+.76,r);break}case"build":this.hitBuild(t,e.item,r);break;case"prop":{const a=e.prop;if(this.game.scenery.propAt(a.cell)===a&&Gt(t,a)<=this.breachReach(t)&&this.breachLane(t,a,a.cell)){const o=i.mass>=3.5?1.7:1;this.game.scenery.strike(a.cell,Math.max(5,r)*o)}break}case"property":this.hitProperty(t,e.index,r,n);break}}hitPlayer(t,e,n){const{player:i}=this.game;i.hurt>0||Gt(i,t)>e||(i.hurt=.55,i.hp=Math.max(0,i.hp-n*(this.game.call?.66:1)),this.game.signal("hit",i,1))}hitBuild(t,e,n){const i=zt(e.x,e.z);e.hp<=0||this.game.obstacle(i)!==e||Gt(t,e)>1.7||!this.breachLane(t,e,i)||(t.kind==="inspector"&&e.kind!=="barrier"&&(n=e.hp),t.kind==="dozer"&&(n*=2.25),e.kind==="barrier"&&(n*=.66),e.kind==="sprinkler"&&(n*=1.35),this.game.damageBuild(e,n))}hitProperty(t,e,n,i){const r=this.game,a=r.map.objectives[e];if(!(!r.attackable(e)||Gt(t,a)>3.6)){if(!r.call&&t.kind==="developer"&&i&&kr(a)){r.damageObjective(e,a.hp),a.construction=!0;for(const o of r.map.tiles)lr(a,o)&&(o.ground="construction");r.say("Neon",`${a.name} is a permanent construction site.`);return}t.kind==="permit"&&i&&(this.hitPlayer(i,ys.permit.radius,n*.65),r.signal("claim",i)),r.damageObjective(e,n*(r.call?t.kind==="permit"?.56:.72:1)),a.hp>0&&r.signal("hit",a,.4),kr(a)&&r.say("Neon",`${a.name} is vulnerable to redevelopment.`)}}landArea(t,e,n,i){const r=this.game,a=ys[t.kind].radius;if(r.scenery.impact(e,a,n),this.hitPlayer(e,a,n*(r.call&&t.kind==="market"?.58:1)),i)for(let o=0;o<r.map.objectives.length;o++){const c=r.map.objectives[o];!r.attackable(o)||Gt(c,e)>a||r.damageObjective(o,n*(t.kind==="drone"?.45:1)*(r.call?.72:1))}if(t.kind==="permit"){r.signal("claim",e,a);return}t.kind==="market"?(t.open=!0,t.cooldown=vp,r.signal("stamp",e,a)):(this.paintImpact(e,a,t.kind==="fund"),t.cooldown=t.kind==="drone"?3.2:2.5,r.signal(t.kind==="drone"?"sludge":"claim",e,a))}paintImpact(t,e,n){const i=Math.ceil(e);for(let r=-i;r<=i;r++)for(let a=-i;a<=i;a++){const o=zt(t.x+a,t.z+r);if(o===ce)continue;const c=this.game.map.tiles[o];c.solid||Gt(c,t)>e||(this.dirty(o,n?.67:.92),n&&(c.claimed=!0))}}spawnClerk(t,e){if(t.kind!=="replicator"||t.offspring>=fp||(t.spawnClock-=e,t.spawnClock>0)||(t.spawnClock=.5,this.replicas>=dp||this.enemies.length>=this.groundCap-4))return;const n=zt(t.x,t.z);for(const i of wp){const r=this.game.map.tiles[n+i];if(!(!r||Gt(t,r)>1.65||!this.safeSpawn("clerk",r))){this.spawn("clerk",r,!0),t.offspring++,t.spawnClock=7;return}}}dirty(t,e){const n=this.game.map.tiles[t];n.dirt=Math.min(1,n.dirt+e*(1-n.wet*.78))}}const Jl={rotor:["Meter Wasp","An orbiting service drone chips at a nearby machine. Higher ranks hit harder."],ring:["Drain Bell","Automatically sends a pressure ring through nearby machines. Higher ranks widen the ring."],gate:["Pressure Gate","Adds 12% side-gear impact per rank. Pair with Drain Bell III from wave 4."],coil:["Return Coil","Gear recharges 12% faster per rank. Pair with Meter Wasp III from wave 4."],magnet:["Salvage Reel","Pulls scrap from another 1.4 metres away per rank."],surge:["Gutter Surge","Evolution: a lighter pressure echo reaches machines beyond the inner ring."],wing:["Wasp Fleet","Evolution: Meter Wasp clips a second machine for half damage per volley."],patch:["Pit Stop","Restore 25 crew health immediately."],flush:["Tank Flush","Restore 40 litres of hose water immediately."],voucher:["Overtime Voucher","Bank 12 civic points for field works or repairs."]},rd=128,Ap=["rotor","ring","gate","coil","magnet"],Cp=4,Rp=8,Pp=4.5,Ql=.12,Lp=4.5,Ip=1.65,Dp=3.1,Up=.5;class kp{drops=[];rank={rotor:0,ring:0,gate:0,coil:0,magnet:0};surge=!1;wing=!1;xp=0;level=1;choices=[];rerolls=1;time=0;ringFlash=0;ringRadius=0;ringOrigin={x:0,z:0};beams=[];drone={x:0,z:0};serial=0;defeats=0;wavesStarted=0;nextOpeningDraftAt=0;drawSeed;rotorClock=0;ringClock=0;echoClock=-1;constructor(t){this.drawSeed=(t^1919247724)>>>0}random(){return this.drawSeed=Math.imul(this.drawSeed,1664525)+1013904223>>>0,this.drawSeed/4294967296}get goal(){return this.level===1?Rp:this.level*5+Math.max(0,this.level-4)*2}roll(t=[]){const e=Ap.filter(o=>this.rank[o]<3),n=[];this.wavesStarted>=Cp&&(!this.surge&&this.rank.ring===3&&this.rank.gate&&n.push("surge"),!this.wing&&this.rank.rotor===3&&this.rank.coil&&n.push("wing"));const i=e.map(o=>({card:o,order:this.random()+(t.includes(o)?2:0)})).sort((o,c)=>o.order-c.order).map(o=>o.card),r=[...n,...i],a=["patch","flush","voucher"];if(this.level>=3&&this.level%2===1){const o=(this.level-3)/2%a.length,c=a.slice(o).concat(a.slice(0,o)).find(l=>!t.includes(l));c&&(a.splice(a.indexOf(c),1),r.splice(2,0,c))}if(t.length&&r.length<6){const o=r.filter(l=>!n.includes(l)&&t.includes(l)),c=[...r.filter(l=>!o.includes(l)),...a.filter(l=>!t.includes(l)),...o,...a.filter(l=>t.includes(l))];this.choices=c.slice(0,3)}else this.choices=[...r,...a].slice(0,3);!t.length&&this.level===2&&!this.rank.ring&&!this.rank.rotor&&!this.choices.some(o=>o==="ring"||o==="rotor")&&(this.choices[2]=i.find(o=>o==="ring"||o==="rotor"))}reroll(){return!this.rerolls||!this.choices.length?!1:(this.rerolls--,this.roll(this.choices),!0)}nextDraft(){if(this.choices.length||this.xp<this.goal)return;const t=this.wavesStarted===1;t&&this.time+1e-8<this.nextOpeningDraftAt||(this.xp-=this.goal,this.level++,t&&(this.nextOpeningDraftAt=this.time+Pp),this.roll())}choose(t){return this.choices.includes(t)?(t==="surge"?this.surge=!0:t==="wing"?this.wing=!0:t in this.rank&&this.rank[t]++,this.choices=[],this.nextDraft(),!0):!1}drop(t,e){this.defeats++;const n=e>=16?"cache":this.defeats%17===0?"magnet":"xp",i=n==="cache"?12:Math.max(1,Math.min(5,Math.round(e/2)));if(this.drops.length>=rd){let r=this.drops[0],a=1/0;for(const o of this.drops){const c=(o.x-t.x)**2+(o.z-t.z)**2;c<a&&(a=c,r=o)}r.value+=i,(n==="cache"||n==="magnet"&&r.kind==="xp")&&(r.kind=n);return}this.drops.push({x:t.x,z:t.z,id:++this.serial,kind:n,value:i,pulling:!1})}clearDistrict(){this.drops.length=0,this.endWave()}endWave(){this.beams.length=0,this.ringFlash=0,this.echoClock=-1}startWave(){this.wavesStarted++,this.rerolls=1,this.rotorClock=0,this.ringClock=0,this.echoClock=-1}pickup(t,e){const n=2.2+1.4*this.rank.magnet;for(let i=this.drops.length-1;i>=0;i--){const r=this.drops[i],a=e.x-r.x,o=e.z-r.z,c=Math.hypot(a,o);if(c<n&&(r.pulling=!0),!r.pulling)continue;const l=t*(8+Math.min(c*2,16));if(c>l+.38){r.x+=a*l/c,r.z+=o*l/c;continue}if(this.xp+=r.value,r.kind!=="xp")for(const h of this.drops)h.pulling=!0;this.drops[i]=this.drops[this.drops.length-1],this.drops.pop()}this.nextDraft()}tick(t,e,n,i){this.time+=t,this.pickup(t,e);const r=this.time*2.35;this.drone.x=e.x+Math.cos(r)*.84,this.drone.z=e.z+Math.sin(r)*.84;for(let h=this.beams.length-1;h>=0;h--)(this.beams[h].life-=t)<=0&&this.beams.splice(h,1);this.ringFlash=Math.max(0,this.ringFlash-t);const a=1+this.rank.gate*Ql,o=1/(1+this.rank.coil*Ql);if(this.rank.rotor&&(this.rotorClock-=t)<=0){let h;for(let u=0;u<(this.wing?2:1);u++){let d,f=Lp**2;for(const m of n){if(m.hp<=0||m===h)continue;const x=(m.x-this.drone.x)**2+(m.z-this.drone.z)**2;x<f&&(f=x,d=m)}if(!d)break;i(d,(2+2*this.rank.rotor)*a*(u===0?1:.5)),h??=d,this.beams.push({x:d.x,z:d.z,life:.17})}this.rotorClock=h?Ip*o:.18}if(!this.rank.ring)return;const c=1.7+this.rank.ring*.5,l=(h,u,d)=>{const f=h**2,m=d===void 0?-1:d**2,x=(4+this.rank.ring)*a*u;let g=!1;for(const p of n){if(p.hp<=0)continue;const M=(p.x-e.x)**2+(p.z-e.z)**2;M>f||M<=m||(i(p,x),g=!0)}return g&&(this.ringOrigin.x=e.x,this.ringOrigin.z=e.z,this.ringRadius=h,this.ringFlash=.38),g};if(this.echoClock>=0&&(this.echoClock-=t)<=0&&(l(3.6+this.rank.ring*.5,Up,c),this.echoClock=-1),(this.ringClock-=t)<=0){const h=l(c,1);this.ringClock=h?Dp*o:.21,h&&this.surge&&(this.echoClock=.37)}}}const zp=[[2.5,8.5],[-5.5,-.5],[-9.5,2.5],[8.5,1.5],[3.5,-5.5],[-2.5,-5.5],[-4.5,9.5],[11.5,-1.5],[-11.5,-2.5],[4.5,10.5],[-15.5,-4.5],[15.5,4.5],[18.5,-11.5],[-15.5,13.5],[5.5,14.5],[-22.5,2.5],[22.5,-2.5],[3.5,-13.5]],th=["sawhorse","crate","drum"],eh={sawhorse:12,crate:19,drum:30};class Np{constructor(t){this.opened=t}opened;props=[];cells=new Map;revision=0;populate(t,e){for(const[n,[i,r]]of zp.entries()){if(e.some(u=>Math.hypot(u.x-i,u.z-r)<1.7)||t.objectives.some(u=>Math.abs(i-u.x)<=u.w/2+1&&Math.abs(r-u.z)<=u.d/2+1))continue;const a=zt(i,r),o=t.tiles[a];if(!o||o.ground!=="paving")continue;let c=!0;for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){const f=zt(i+d,r+u);(!t.tiles[f]||t.tiles[f].solid||this.cells.has(f))&&(c=!1)}if(!c)continue;const l=th[this.props.length%th.length],h={x:i,z:r,kind:l,cell:a,capacity:eh[l],hp:eh[l],stage:0,angle:n%4*Math.PI/2+.13};this.props.push(h),this.cells.set(a,h)}this.revision++}blocked(t){return this.cells.has(t)}propAt(t){return this.cells.get(t)}strike(t,e){const n=this.cells.get(t);n&&this.damage(n,e)}impact(t,e,n){for(const i of this.props){if(i.hp===0)continue;const r=Math.hypot(i.x-t.x,i.z-t.z);r<e&&this.damage(i,n*(1-.45*r/e))}}damage(t,e){if(!(e>0)||t.hp===0)return;t.hp=Math.max(0,t.hp-e);const n=t.hp===0?2:t.hp<t.capacity*.65?1:0;t.stage!==n&&(t.stage=n,this.revision++,n===2&&(this.cells.delete(t.cell),this.opened()))}}const nh=2.4,ih=3;class Fp{count=0;best=0;bonus=0;remaining=0;get progress(){return this.remaining/nh}get badge(){return this.count<ih?null:this.count>=16?"OVERPRESSURE":this.count>=10?"SCRAP STORM":this.count>=6?"PILEUP":"CHAIN REACTION"}step(t){this.count&&(this.remaining-=t,this.remaining<1e-8&&this.end())}add(){this.count++,this.best=Math.max(this.count,this.best),this.remaining=nh,this.count>=ih&&(this.bonus+=Math.min(24,this.count*2))}end(){this.count=0,this.remaining=0}}const zr=1/60,sh=10,Op=10,Bp=4,Hp=3.1,rh=4.4,Gp=8,ah=2,Wi=.25,oh="Protect the marked properties. Keep an open lane to a tap.",Vp={normal:[20,90],short:[9,11]},Wp={normal:[20,46],short:[9,24]},Xp=Object.keys(Pa),qp={width:0,reach:0,force:0,tank:0,refill:0,recycle:0,sprinkler:0,barrier:0,helper:0,permit:0,economy:0};class Qo{constructor(t=!1,e=1396856147,n=Ut){this.short=t,this.rng=e||1,this.survivors=new kp(e);const i=n?Wp:Vp;this.durations=t?i.short:i.normal,this.timer=this.durations[0],this.loadCivicSites(),n?(this.call={target:Vl[0],missed:0,limit:sp},this.say("Dispatch","One address per wave. Start when you’re ready.",6)):this.say("Dispatch","Protect the marked properties. Buy a sprinkler or meet a neighbor before the shift.",9)}short;map=Nl("croatia");scrap=new kf;streak=new Fp;scrapBlocked=(t,e)=>this.blocked(zt(t,e));scenery=this.newScenery();player=this.newPlayer();phase="prep";timer;wave=1;pressure=0;points=36;deployables=[];events=[];notice=null;build=null;choices=[];levels={...qp};pickup=null;residents=[];stamp=0;evicted=!1;disabled=0;helped=0;liters=0;completed=0;call=null;navigation=new Ss;housingCheck=new Ss;placementKey=ce;placementValid=!1;durations;survivors;fight=new Tp(this);occupied=new Map;noticeTime=0;fragranceSite=Dl;clankerGrants=0;lastClankerWave=0;repairPermits=0;hintTimes=new Map;runningClock=0;worldClock=0;cleanSeconds=0;desirability=0;defenseScore=0;cleanWork=0;efficiencyCredit=0;announcedWater=!1;glideHeld=!1;walkMomentum={x:0,z:0};hoseBusy=!1;layoutChanged=!0;rng;get threats(){return this.fight.threats.bolts}get airdrops(){return this.fight.airdrops}get enemies(){return this.fight.enemies}get score(){const t=260*this.completed,e=Math.floor(this.cleanSeconds*(this.short?5:1)),n=this.defenseScore,i=this.helped*80,r=Math.max(0,Math.floor(this.efficiencyCredit-this.liters*.75)),a=this.streak.bonus;return{total:t+e+n+i+r+a,waves:t,clean:e,defense:n,helped:i,efficiency:r,chain:a}}get forecast(){const t=this.phase==="prep"?this.wave:Math.min(this.wave+1,sh),e=kl[t]??oh,n=_a[t],i=this.map.objectives.find(a=>a.hp>0&&a.hp<a.capacity*.55);let r="";return this.player.water<30?r=" Your tank is low. Refill at the west blue tap.":i?r=` ${i.name} is exposed. Repair it during prep.`:t>1&&!this.deployables.length&&(r=" Use prep to place a defense."),`Wave ${t}: ${e}${n?` ${n}`:""}${r}`}get interaction(){return this.findInteraction()}get placement(){return this.placementAt(this.player.aim)}placementAt(t){if(this.phase!=="prep"||!this.build)return null;const e=zt(t.x,t.z);return e===ce?null:{at:this.map.tiles[e],valid:this.canPlace(this.build,e)}}step(t,e){if(!(this.phase==="upgrade"||this.phase==="summary"||this.survivors.choices.length)){if(this.phase==="eviction"||this.phase==="defeat"){const n=this.timer-t;this.timer=n<=1e-8?0:n,this.evicted&&(this.stamp=1-this.timer/rh),this.timer===0&&(this.phase="summary");return}if(this.clock(t),this.movePlayer(t,e),this.phase==="combat"&&(this.streak.step(t),this.fight.step(t,e),this.player.water<=0&&(this.player.thrusting=!1)),this.player.hp<=0||!this.call&&!this.map.objectives.some(n=>n.hp>0)){this.finish(!1);return}if(!(this.call&&this.phase==="prep")){if(this.call&&this.phase==="combat"&&this.map.objectives[this.call.target].hp<=0){this.resolve(!0);return}if(this.phase==="combat"&&(this.survivors.tick(t,this.player,this.fight.enemies,(n,i)=>this.fight.sideHit(n,i)),this.survivors.choices.length)){this.player.spraying=!1,this.player.thrusting=!1,this.signal("upgrade",this.player);return}this.timer=Math.max(0,this.timer-t),this.timer<=1e-8&&this.advance()}}}stepPractice(t,e){this.clock(t),this.movePlayer(t,e),this.fight.practiceHose(t,e),this.player.water<=0&&(this.player.thrusting=!1)}skip(){this.phase==="prep"&&this.advance()}select(t){this.phase==="prep"&&(this.build=t===this.build?null:t)}place(t,e=!0){if(this.phase!=="prep"||!this.build)return!1;const n=zt(t.x,t.z);if(!this.canPlace(this.build,n)){const l=this.points<Jn[this.build].cost?"Not enough civic points.":"Invalid site. Keep routes to the tap, terminal, neighbors and properties.";return e&&this.say("Dispatch",l,2.4),!1}const{x:i,z:r}=this.map.tiles[n],a=this.build,o=Jn[a].hp+(a==="barrier"||a==="planter"?this.levels.barrier*40:0),c={x:i,z:r,kind:a,hp:o,capacity:o};return this.points-=Jn[a].cost,this.deployables.push(c),this.occupied.set(n,c),this.layoutChanged=!0,this.placementKey=ce,this.signal("build",c),!0}interact(){const t=this.findInteraction();if(!t)return!1;switch(t.kind){case"helper":return this.grantUtility(),!0;case"pickup":this.pickup=null,this.placementKey=ce,this.points+=9,this.say("Clanker","Claude Code Fragrance: +9 CP. Top notes of cedar. Dry-down of permission prompts.",6);break;case"neighbor":this.handleRequest(t.resident,t.service);break;case"repair":this.repair(t.target);break}return!1}chooseFieldCard(t){return this.phase!=="combat"||!this.survivors.choose(t)?!1:(t==="patch"&&(this.player.hp=Math.min(100,this.player.hp+25)),t==="flush"&&(this.player.water=Math.min(this.player.tank,this.player.water+40)),t==="voucher"&&(this.points+=12),this.signal("stamp",this.player),!0)}buyUpgrade(t){return this.phase!=="upgrade"||!this.choices.includes(t)?!1:(this.applyUpgrade(t),this.choices=[],this.nextWave(),!0)}applyUpgrade(t){if(this.levels[t]++,t==="permit"&&this.repairPermits++,t==="tank"&&(this.player.tank+=25,this.player.water+=25),t==="barrier")for(const e of this.deployables)this.isWall(e.kind)&&(e.capacity+=40,e.hp+=40);this.signal("upgrade",this.player)}grantUtility(){if(this.notice?.grant&&(this.notice=null),this.clankerGrants>=4)return;if(!this.clankerGrants){this.points+=5,this.clankerGrants++,this.lastClankerWave=this.wave,this.say("Clanker","Field grant issued: +5 CP. I put the rest of the funding in the plan.",4.5,{grant:!0});return}if(this.wave-this.lastClankerWave<4-this.levels.helper)return;const t=this.deployables.some(n=>n.kind==="sprinkler");let e;this.player.water<this.player.tank/2&&this.levels.refill<3?e="refill":t&&this.levels.sprinkler<3?e="sprinkler":e=Nf.find(n=>this.levels[n]<3),e&&(this.clankerGrants++,this.lastClankerWave=this.wave,this.applyUpgrade(e),this.say("Clanker",`Free field upgrade: ${Pa[e].name}. ${Pa[e].description}`,6,{grant:!0}))}random(){return this.rng^=this.rng<<13,this.rng^=this.rng>>>17,this.rng^=this.rng<<5,(this.rng>>>0)/4294967296}signal(t,e,n){this.events.push({kind:t,at:{x:e.x,z:e.z},strength:n})}say(t,e,n=5,i){if(!(i?.subtitle&&this.notice&&!this.notice.subtitle)){if(t==="Neon"||t==="Hydrogen"){const r=`${t}:${e}`;if((this.hintTimes.get(r)??0)>this.runningClock)return;this.hintTimes.set(r,this.runningClock+(t==="Neon"?22:55))}this.notice={speaker:t,text:e,...i},this.noticeTime=n}}blocked=t=>{const e=this.occupied.get(t);return this.scenery.blocked(t)||t===ce||this.map.tiles[t].solid||e!==void 0&&this.isWall(e.kind)};slide(t,e,n,i,r=!1){this.clearAt(t.x+e,t.z,i,r)&&(t.x+=e),this.clearAt(t.x,t.z+n,i,r)&&(t.z+=n)}obstacle(t){return this.occupied.get(t)}refreshRoutes(){this.layoutChanged&&(this.layoutChanged=!1,this.buildFlow(this.navigation,ce,!0))}attackable(t){return(!this.call||this.call.target===t)&&(this.map.objectives[t]?.hp??0)>0}damageObjective(t,e){if(!this.attackable(t))return;const n=this.map.objectives[t];if(n.hp=Math.max(0,n.hp-e),!(n.hp>0)){if(this.layoutChanged=!0,this.call){this.signal("claim",n);return}for(const i of this.map.tiles)lr(n,i)&&(i.claimed=!0,i.dirt=Math.max(i.dirt,.75));this.say("Neon",`${n.name} has been claimed. Defend the remaining properties.`,6),this.signal("claim",n)}}removeBuild(t){this.occupied.delete(zt(t.x,t.z)),this.deployables.splice(this.deployables.indexOf(t),1),this.layoutChanged=!0,this.placementKey=ce}damageBuild(t,e){t.hp-=e,!(t.hp>0)&&(this.removeBuild(t),this.signal("claim",t))}wreck(t,e,n=!1){n&&this.phase==="combat"&&this.streak.add(),this.survivors.drop(t,e),this.disabled++,this.points+=e,this.efficiencyCredit+=e*3,this.signal("shutdown",t)}clean(t,e){if(t===ce)return;const n=this.map.tiles[t],i=Math.min(n.dirt,e);n.dirt-=i,n.dirt<.001&&(n.dirt=0),n.wet=Math.max(n.wet,.8),this.cleanWork+=i,this.cleanWork>=2.5&&(this.points++,this.cleanWork-=2.5),this.efficiencyCredit+=i*1.4}isWall(t){return t==="barrier"||t==="planter"}newPlayer(){const{x:t,z:e}=this.map.start;return{x:t,z:e,hp:100,water:100,tank:100,pulseCooldown:0,glideVelocity:{x:0,z:0},thrusting:!1,gliding:!1,refilling:!1,hurt:0,aim:{x:t,z:e-1},moving:!1,spraying:!1,streamEnd:{x:t,z:e},nozzle:"narrow",streamLanes:[]}}advance(){this.phase==="prep"?(this.phase="combat",this.timer=this.durations[1],this.build=null,this.announcedWater=!1,this.refreshRoutes(),this.survivors.startWave(),this.fight.begin(this.timer,gf[this.wave]),this.signal("wave",this.player),this.say("Neon",kl[this.wave]??oh)):this.phase==="combat"&&this.resolve()}resolve(t=!1){t&&this.call?this.call.missed++:this.completed++,this.survivors.endWave(),this.streak.end(),this.fight.clear(),this.player.moving=!1,this.player.spraying=!1,this.player.refilling=!1,this.stopGlide();for(let c=this.deployables.length-1;c>=0;c--){const l=this.deployables[c];l.kind==="barrier"&&this.removeBuild(l)}const e=this.call&&this.map.objectives[this.call.target],n=e?3*e.hp/e.capacity:this.map.objectives.reduce((c,l)=>c+l.hp/l.capacity,0),i=this.map.tiles.reduce((c,l)=>c+(1-l.dirt)*(l.claimed?.25:1),0)/this.map.tiles.length;this.defenseScore+=Math.round(42*n);const r=t?7:6+Math.floor(4*n+i*5);if(this.points+=r+ah*this.levels.economy,this.desirability=Math.min(1.5,this.desirability+i*n*.06),this.pressure=(this.call?this.wave:this.completed)*.58+this.desirability,this.call&&this.call.missed>=this.call.limit){this.finish(!1);return}if(this.wave===sh){this.finish(!0);return}this.timer=0,this.phase="upgrade";const a=Xp.filter(c=>this.levels[c]<3);this.choices=Array.from({length:3},()=>a.splice(Math.floor(this.random()*a.length),1)[0]);const o=_a[this.wave+1];o?this.say("Hydrogen",`Next shift: ${o}`,8):this.completed===1&&this.say("Hydrogen","Clean streets earn more CP and draw investors. Help neighbors for extra CP.",8),this.signal("upgrade",this.player)}nextWave(){this.wave++,this.phase="prep",this.timer=this.durations[0];const t=Hf(this.wave);if(this.map.district!==t){this.survivors.clearDistrict(),this.map=Nl(t);const{x:n,z:i}=this.map.start;Object.assign(this.player,{x:n,z:i,aim:{x:n,z:i-1},streamEnd:{x:n,z:i}}),this.deployables=[],this.occupied.clear(),this.pickup=null,this.layoutChanged=!0,this.loadCivicSites()}if(this.wave>=5&&(this.map.taps[1].active=!1),this.wave===7&&jf(this.map),this.wave===Ul[this.map.district]&&(this.pickup=this.fragranceSite),this.call){const n=this.call.target;this.call.target=Vl[this.wave-1];for(const i of this.map.objectives)i.hp=i.capacity,delete i.construction;this.layoutChanged=!0,this.call.target!==n&&this.stageCrew(this.map.objectives[this.call.target]),this.player.hp=Math.min(100,this.player.hp+32),this.player.water=this.player.tank}else this.wave>=4&&(this.player.hp=Math.min(100,this.player.hp+10));this.placementKey=ce;const e=_a[this.wave];if(e)this.say("Hydrogen",e,8);else{const n=zl[this.wave%zl.length];this.say("Hydrogen",n,5,{subtitle:!0})}}finish(t){this.fight.cancelAirdrops(),this.fight.threats.clear(),this.survivors.endWave(),this.streak.end(),this.evicted=t,this.player.spraying=!1,this.player.refilling=!1,this.stopGlide(),this.player.moving=!1,this.build=null,this.notice=null,this.phase=t?"eviction":"defeat",this.timer=t?rh:Hp,this.signal(t?"stamp":"defeat",this.player)}clearAt(t,e,n,i){const r=zt(t-n,e-n),a=zt(t+n,e+n);return r===ce||a===ce?!1:i?!0:!this.blocked(r)&&!this.blocked(a)&&!this.blocked(zt(t+n,e-n))&&!this.blocked(zt(t-n,e+n))}canPlace(t,e){if(e===ce||this.scenery.blocked(e)||this.points<Jn[t].cost||this.occupied.has(e))return!1;const n=this.map.tiles[e],i=Math.max(Math.abs(n.x-this.player.x),Math.abs(n.z-this.player.z));if(n.solid||n.claimed||n.ground==="construction"||i<=.5+Wi)return!1;const{gates:r,objectives:a,taps:o,helper:c,start:l}=this.map,h=this.pendingFragrance;if(r.some(x=>Gt(n,x)<1.5)||a.some(x=>Gt(n,x)<1.65)||o.some(x=>Gt(n,x)<1.15)||Gt(n,c)<1.15||Gt(n,l)<1.15||this.residents.some(x=>Gt(n,x)<1.15)||h&&Gt(n,h)<1.15)return!1;if(!this.isWall(t))return!0;const u=zt(this.player.x,this.player.z),d=e*this.map.tiles.length+u;if(d===this.placementKey)return this.placementValid;this.placementKey=d;const f=this.housingCheck;if(this.buildFlow(f,e),r.some(x=>f.distance[zt(x.x,x.z)]<0))return this.placementValid=!1;f.clear(),f.seed(u),f.fill(this.blocked,e);const m=x=>f.distance[zt(x.x,x.z)]>=0;return this.placementValid=m(o[0])&&m(c)&&(!h||m(h))&&this.residents.every(x=>x.helped||m(x))&&a.every(x=>x.hp<=0||this.map.tiles.some((g,p)=>f.distance[p]>=0&&lr(x,g))),this.placementValid}gatesForCall(){return this.map.gates.filter(t=>this.navigation.distance[zt(t.x,t.z)]>=0).sort((t,e)=>this.navigation.distance[zt(t.x,t.z)]-this.navigation.distance[zt(e.x,e.z)])}stageCrew(t){this.refreshRoutes();const e=this.gatesForCall().find(h=>this.navigation.distance[zt(h.x,h.z)]>=5),n=e&&{cell:zt(e.x,e.z)};if(n){let h=n.cell;for(;this.navigation.distance[h]>2;){const d=this.navigation.next(h);if(d===h)break;h=d}const u=this.map.tiles[h];if(u&&this.clearAt(u.x,u.z,Wi,!1)){this.moveCrewTo(u);return}}const i=[...this.map.taps].filter(h=>h.active).sort((h,u)=>Gt(h,t)-Gt(u,t))[0],r=i?{x:i.x-t.x,z:i.z-t.z}:{x:0,z:1},a=Math.hypot(r.x,r.z)||1,o={x:t.x+r.x*3.1/a,z:t.z+r.z*3.1/a};let c=null,l=1/0;for(const h of this.map.tiles){const u=Gt(h,o);u>=l||Gt(h,t)<2.5||!this.clearAt(h.x,h.z,Wi,!1)||(l=u,c=h)}c&&this.moveCrewTo(c)}moveCrewTo({x:t,z:e}){Object.assign(this.player,{x:t,z:e,aim:{x:t,z:e-1},streamEnd:{x:t,z:e}})}buildFlow(t,e=ce,n=!1){t.clear();for(let i=0;i<this.map.objectives.length;i++){const r=this.map.objectives[i];if(!(r.hp<=0||n&&!this.attackable(i)))for(let a=0;a<this.map.tiles.length;a++)a!==e&&!this.blocked(a)&&lr(r,this.map.tiles[a])&&t.seed(a,i)}t.fill(this.blocked,e)}get pendingFragrance(){return this.wave<Ul[this.map.district]?this.fragranceSite:this.pickup}newScenery(){return new Np(()=>{this.layoutChanged=!0,this.placementKey=ce})}loadCivicSites(){this.scrap.clear(),this.scenery=this.newScenery();const t=this.housingCheck,{start:e,taps:n,helper:i,district:r}=this.map;t.clear(),t.seed(zt(e.x,e.z)),t.fill(this.blocked);const a=[...n,i,e];this.residents=zf[r].map(o=>{const{x:c,z:l}=this.nearestCivicSite(o.near,a,2),h={...o,x:c,z:l,stage:"waiting",helped:!1};return a.push(h),h}),this.fragranceSite=this.nearestCivicSite(Dl,a,1.2),this.scenery.populate(this.map,[...a,...this.map.gates,this.fragranceSite])}nearestCivicSite(t,e,n){let i,r=1/0;for(let a=0;a<this.map.tiles.length;a++){if(this.housingCheck.distance[a]<0)continue;const o=this.map.tiles[a],c=Gt(t,o);c>=r||e.some(l=>Gt(o,l)<n)||(i=o,r=c)}if(!i)throw new Error(`No reachable civic site in ${this.map.district}`);return i}findInteraction(){if(this.phase!=="prep"&&this.phase!=="combat")return null;const t=this.pendingVisit();if(t)return{kind:"neighbor",label:`${$a[t.service].action} for ${t.name}`,resident:t,service:!0};if(this.pickup&&Gt(this.player,this.pickup)<1.65)return{kind:"pickup",label:"Collect Claude Code Fragrance"};if(Gt(this.player,this.map.helper)<1.8)return{kind:"helper",label:"Ask a Clanker"};const e=this.residents.find(r=>!r.helped&&Gt(this.player,r)<1.65);if(e)return{kind:"neighbor",label:this.neighborLabel(e),resident:e,service:!1};const n=this.phase==="prep"?this.nearRepair():null;return n?{kind:"repair",label:`Repair ${"name"in n?n.name:Jn[n.kind].name} · ${this.repairCost} CP`,target:n}:this.closestTap()?{kind:"refill",label:this.player.water>=this.player.tank?"Tank full":this.hoseBusy?"Release spray to refill":this.glideHeld?"Release glide to refill":this.player.gliding?"Refill after coasting":"Auto-refilling"}:null}pendingVisit(){return this.residents.find(t=>{if(t.stage!=="pending")return!1;if(t.service==="filing")return Gt(this.player,this.map.helper)<1.8;const e=this.map.taps[0];return e.active&&Gt(this.player,e)<1.85})}neighborLabel(t){return t.stage==="recorded"?`Report back to ${t.name}`:t.stage==="pending"?`${t.name} · Visit the ${$a[t.service].target}`:`Talk to ${t.name}`}handleRequest(t,e){const n=$a[t.service];if(e){t.stage="recorded",this.say("Dispatch",`${n.evidence}. Return to ${t.name} and press E.`,8);return}if(t.stage!=="recorded"){t.stage="pending",this.say(t.name,`${t.request} Press E at the ${n.target}.`,8);return}t.helped=!0,this.helped++;const i=Gp+ah*this.levels.economy;this.points+=i,this.placementKey=ce,this.say(t.name,`${t.thanks} +${i} CP`,8)}closestTap(){return this.map.taps.find(t=>t.active&&Gt(t,this.player)<1.85)??this.deployables.find(t=>t.kind==="tap"&&t.hp>0&&Gt(t,this.player)<1.85)}nearRepair(){return this.map.objectives.find(t=>t.hp>0&&t.hp<t.capacity&&Gt(t,this.player)<3)??this.deployables.find(t=>t.hp<t.capacity&&Gt(t,this.player)<1.6)}get repairCost(){return this.repairPermits>0?Bp:Op}repair(t){const e=this.repairCost;if(this.points<e){this.say("Dispatch",`A repair costs ${e} civic points.`,3);return}this.points-=e,this.repairPermits>0&&this.repairPermits--,t.hp=Math.min(t.capacity,t.hp+65),this.signal("build",t),this.say("Dispatch","Repair approved and billed.")}movePlayer(t,e){const n=this.player,i=this.map.tiles[zt(n.x,n.z)],r=5.4*(i.claimed?.69:1-i.dirt*.22),a=Math.hypot(e.x,e.z),{x:o,z:c}=n,l=n.glideVelocity,h=e.glide&&n.water>0?Math.min(t,n.water/Wl):0,u=!n.thrusting&&h>0;u&&n.moving&&Math.hypot(l.x,l.z)<Ja&&(l.x=this.walkMomentum.x,l.z=this.walkMomentum.z);const d=Math.hypot(l.x,l.z)>=Ja,f=h>0||d;if(this.glideHeld=!!e.glide,n.thrusting=h>0,n.thrusting){const x=a>.08;let g=x?e.x:d?l.x:e.aim.x-o,p=x?e.z:d?l.z:e.aim.z-c;const M=Math.hypot(g,p);g=M>.001?g/M:0,p=M>.001?p/M:-1,u&&this.events.push({kind:"glide",at:{x:o,z:c},from:{x:o-g,z:c-p}});const y=Math.min(n.water,h*Wl);n.water=Math.max(0,n.water-y),n.water<=1e-8&&(n.water=0),this.liters+=y,this.travelGlide(h,g*Sa,p*Sa,id)}const m=t-h;m>0&&f&&this.travelGlide(m,0,0,hp),n.thrusting&&=n.water>0,n.gliding=n.thrusting||Math.hypot(l.x,l.z)>=Ja,n.gliding||(l.x=l.z=0),!f&&a&&this.slide(n,e.x*t*r/Math.max(1,a),e.z*t*r/Math.max(1,a),Wi),this.walkMomentum.x=!f&&t>0?(n.x-o)/t:0,this.walkMomentum.z=!f&&t>0?(n.z-c)/t:0,n.moving=Math.abs(n.x-o)+Math.abs(n.z-c)>.001,n.aim.x=e.aim.x,n.aim.z=e.aim.z,n.pulseCooldown=Math.max(0,n.pulseCooldown-t),n.hurt=Math.max(0,n.hurt-t),this.hoseBusy=e.spray||e.burst||e.pulse,n.refilling=!1,!this.hoseBusy&&!this.glideHeld&&!f&&n.water<n.tank&&this.closestTap()&&(n.water=Math.min(n.tank,n.water+t*48*(1+.4*this.levels.refill)),n.refilling=n.water<n.tank,this.runningClock%.25<t&&this.signal("refill",n)),this.phase==="combat"&&n.water<15&&!this.announcedWater&&(this.announcedWater=!0,this.say("Neon","Low water. Release the hose near a blue tap to refill automatically. The hose still trickles at empty.")),n.water>45&&(this.announcedWater=!1)}stopGlide(){this.player.thrusting=!1,this.player.gliding=!1,this.player.glideVelocity.x=this.player.glideVelocity.z=0,this.walkMomentum.x=this.walkMomentum.z=0,this.glideHeld=!1}travelGlide(t,e,n,i){const r=this.player,a=r.glideVelocity,o=Math.ceil(t*Sa/Wi),c=t/o;for(let l=0;l<o;l++){const h=a.x,u=a.z;up(a,e,n,i*c);const d=(h+a.x)*c*.5,f=(u+a.z)*c*.5,{x:m,z:x}=r;if(this.slide(r,d,f,Wi),d&&r.x===m&&(a.x=0),f&&r.z===x&&(a.z=0),this.phase!=="combat")continue;const g=Math.hypot(r.x-m,r.z-x)/c;g>=nd&&this.fight.ramGlide({x:m,z:x},r,g)}}clock(t){if(this.scrap.step(t,this.scrapBlocked),this.runningClock+=t,this.noticeTime-=t,this.noticeTime<=0&&(this.notice=null),this.worldClock+=t,this.worldClock<.2)return;const e=this.worldClock;this.worldClock=0;let n=0;for(const i of this.map.tiles)i.wet=Math.max(0,i.wet-e*.65),!i.solid&&!i.claimed&&(n+=1-i.dirt);this.phase==="combat"&&(this.cleanSeconds+=e*n/70)}}const Pi={x:.5,z:6.46},tc={x:2.5,z:10.5,active:!0},Nr={x:.5,z:10.5},ch={x:-.15,z:9};class Yp{game=this.makeYard();reset(){this.game=this.makeYard()}makeYard(){const t=new Qo;t.map.taps=[{...tc},...t.map.taps.filter(({x:e,z:n})=>e<=-5||e>=4||n<=6||n>=13)],t.residents=[],t.notice=null,Object.assign(t.player,Nr),Object.assign(t.player.aim,{x:Nr.x,z:Nr.z-1}),Object.assign(t.player.streamEnd,Nr);for(const e of t.map.tiles){const{x:n,z:i}=e,r=n>-5&&n<4&&i>6&&i<13,a=n<-1&&n>-5&&i>7&&i<10;e.solid||=!r||a||i===6.5,r&&(e.ground="paving"),i===8.5&&(n===.5||n===1.5)&&(e.dirt=.8)}return t}step(t,e){this.game.stepPractice(t,e)}}const ad=18,lh=(s,t)=>s&&Math.floor(s.x)===Math.floor(t.x)&&Math.floor(s.z)===Math.floor(t.z);class jp{constructor(t=!1){this.explicit=t}explicit;focus=null;failed=null;nearby=[];pending=[];version={game:null,player:ce,tool:"",points:-1};reset(){this.focus=null,this.failed=null,this.version.game=null}hover(t){(!t||!lh(this.focus,t))&&(this.failed=null),this.focus=t}tap(t,e){return!t.build||t.phase!=="prep"?!1:!this.explicit&&lh(this.focus,e)?this.attempt(t,e):(this.focus=e,this.failed=null,!1)}confirm(t){return this.focus!==null&&this.attempt(t,this.focus)}attempt(t,e){return!t.build||t.phase!=="prep"?!1:(this.focus=e,t.place(e,!1)?(this.failed=null,this.focus=null,this.version.game=null,!0):(this.failed=t.points<Jn[t.build].cost?"costly":"invalid",!1))}draw(t,e){if(!t?.build||t.phase!=="prep")return{hint:this.explicit?"Choose gear":"Pick something to build.",state:"choose",preview:null,suggestions:[]};const n=zt(t.player.x,t.player.z),i=this.version;if(i.game!==t||i.player!==n||i.tool!==t.build||i.points!==t.points){this.version={game:t,player:n,tool:t.build,points:t.points},this.nearby=[],this.pending=[];const h=Math.floor(t.player.x)+.5,u=Math.floor(t.player.z)+.5;for(let d=-4;d<=4;d++)for(let f=-4;f<=4;f++){if(Math.max(Math.abs(f),Math.abs(d))<2||f*f+d*d>21)continue;const x=zt(h+f,u+d),g=t.map.tiles[x];g&&!g.solid&&!g.claimed&&this.pending.push(g)}this.pending.sort((d,f)=>hh(d,h,u)-hh(f,h,u))}const r=this.explicit?8:ad;if(t.points>=Jn[t.build].cost)for(let h=0;h<3&&this.nearby.length<r&&this.pending.length;h++){const u=this.pending.shift();t.placementAt(u)?.valid&&this.nearby.push(u)}const a=this.focus??this.nearby[0],o=a?t.placementAt(a):null;if(this.failed)return{hint:this.failed==="costly"?"Not enough civic points.":"This tile is unavailable.",state:this.failed,preview:o,suggestions:this.nearby};const c=e&&!!this.focus;return{hint:this.explicit?e?c?Jn[t.build].name:"Tap a tile to preview":"Click a tile to place":e?c?"Tap again to place, or pick another tile.":"Tap a tile to preview.":"Move to preview, click to place.",state:c?"confirm":"ready",preview:o,suggestions:this.nearby}}}function hh(s,t,e){return(s.x-t)**2+(s.z-e)**2}function Xi(s){return document.getElementById(s)}function Fr(s,t){s.style.left=`${Math.round(t.x)}px`,s.style.top=`${Math.round(t.y)}px`}class $p{constructor(t){this.streets=t}streets;meters=Xi("prototype-meters");water=this.meters.querySelector("span i");refill=Xi("prototype-refill");warning=Xi("prototype-warning");callStatus=Xi("call-status");warningText=this.warning.querySelector("span");arrow=this.warning.querySelector("i");dot=Xi("prototype-position");caption=Xi("prototype-map-caption");threats=new Map;district;draw(t,e,n){const i=!!t&&t.phase!=="upgrade";if(this.meters.hidden=!i||e,this.dot.hidden=!i||!e,this.caption.hidden=!i||!e,this.refill.hidden=this.warning.hidden=!0,!i||!t)return;this.district!==t.map&&(this.district=t.map,this.threats.clear());for(const f of t.map.objectives){const m=this.threats.get(f);m?m.hp!==f.hp&&(f.hp<m.hp&&(m.expires=n+4300),m.hp=f.hp):this.threats.set(f,{hp:f.hp,expires:0})}if(e){const f=t.call&&t.phase==="prep"?"District map · Off the clock":"District map · Wave paused";this.caption.textContent!==f&&(this.caption.textContent=f),Fr(this.dot,this.streets.screenPoint(t.player,.4));return}const r=this.streets.screenPoint(t.player,.05);if(Fr(this.meters,{x:r.x,y:r.y+13}),this.water.style.transform=`scaleX(${t.player.water/t.player.tank})`,t.interaction?.kind==="refill"&&t.player.water<t.player.tank){const f=t.map.taps.filter(m=>m.active).concat(t.deployables.flatMap(m=>m.kind==="tap"&&m.hp>0?[{x:m.x,z:m.z,active:!0}]:[])).sort((m,x)=>Gt(m,t.player)-Gt(x,t.player))[0];f&&Gt(f,t.player)<2.5&&(Fr(this.refill,this.streets.screenPoint(f,1.4)),this.refill.hidden=!1)}if(t.phase!=="combat")return;const a=Math.max(75,window.innerWidth*.1),o=Math.max(65,window.innerHeight*.15),c=t.map.objectives.filter((f,m)=>f.hp>0&&(t.call?t.call.target===m:(this.threats.get(f)?.expires??0)>n)).map(f=>({lot:f,...this.streets.screenPoint(f,.5)})).filter(({x:f,y:m})=>f<42||m<36||f>innerWidth-42||m>innerHeight-36).sort((f,m)=>f.lot.hp/f.lot.capacity-m.lot.hp/m.lot.capacity)[0];if(!c)return;const l=c.x-r.x,h=c.y-r.y,u=Math.max(a,Math.min(innerWidth-a,c.x));let d=Math.max(o,Math.min(innerHeight-o,c.y));t.call&&Math.abs(u-innerWidth/2)<160&&d<150&&(d=Math.min(innerHeight-o,Math.max(d,this.callStatus.getBoundingClientRect().bottom+18))),Fr(this.warning,{x:u,y:d}),this.arrow.style.transform=`rotate(${Math.atan2(h,l)}rad)`,this.warningText.textContent!==c.lot.name&&(this.warningText.textContent=c.lot.name),this.warning.hidden=!1}}const mr=22050,uh=60/156/4,od=16,Hs=Math.PI*2,Zp=[38,38,41,39,38,43,41,37,46,43,38,39,38,38,41,37],Kp=["100.0.00.1000.0.","0.001..00.001.0.","1...0.001..0.00.","000.1...0.0.1..."],Jp=["1.....0.1...0.0.","1...1.....0.00.."];function Qp(s){for(let t=0;t<od;t++){const e=t>=8&&t<12,n=e?Jp[t%2]:Kp[t%4],i=Zp[t];for(let r=0;r<16;r++){const a=t*16+r;if(n[r]!=="."){const o=n[r]==="1",c=o?i:38;s(a,o?"chord":"chug",c,o?.26:r%2?.17:.22),s(a,"bass",c-12,o?.2:.15)}if(r===0||r===8||!e&&(r===6||t%2&&r===11)?s(a,"kick",0,.39):(r===1||r===7||r===9||t%2&&r>=13)&&s(a,"kick",0,.28,!0),(e?r===8:r===4||r===12)?s(a,"snare",0,.3):t%4===3&&r>=13&&s(a,"snare",0,.1+(r-13)*.055),r%2||s(a,"hat",0,r%4?.055:.09),r===0&&(t%4===0||t===15)&&s(a,"crash",0,.16),[0,6,10].includes(r)){const o=i+12+(r===6?7:r===10?t%2?3:10:0);s(a,"lead",o,e?.105:.08,!e)}}}}const t0={chug:.079,chord:.31,bass:.14,kick:.17,snare:.17,hat:.064,crash:.55,lead:.22};function e0(s,t){const e=new Float32Array(Math.round(t0[s]*mr)),n=Hs*440*2**((t-69)/12);let i=113,r=0,a=0,o=0;for(let c=0;c<e.length;c++){const l=c/mr,h=n*l;i=Math.imul(i,1664525)+1013904223>>>0;const u=i/2147483648-1,d=(u-r)*.5;r=u;let f=0;switch(s){case"chord":case"chug":{const m=s==="chug",g=Math.sin(h)+.72*Math.sin(1.498*h)+.42*Math.sin(2.008*h)+.27*Math.sin(3*h)+.24*d*Math.exp(-l*180);a+=(Math.tanh(3.2*g)-a)*(m?.25:.42),o+=(a-o)*.014,f=(a-.6*o)*Math.exp(-l*(m?33:6));break}case"bass":f=(.85*Math.sin(h)+.28*Math.sin(2*h))*Math.exp(-l*11);break;case"kick":f=Math.sin(Hs*(47*l+2.4*(1-Math.exp(-l*65))))*Math.exp(-l*23)+d*.27*Math.exp(-l*260);break;case"snare":f=(.42*Math.sin(Hs*183*l)+.22*Math.sin(Hs*339*l))*Math.exp(-l*39)+u*.8*Math.exp(-l*26);break;case"hat":case"crash":f=(d+.16*Math.sin(25313*l)*Math.sin(33131*l))*Math.exp(-l*(s==="hat"?64:7));break;case"lead":{const m=h+.17*Math.sin(Hs*5.5*l);f=(Math.sin(m)+.28*Math.sin(3*m))*Math.exp(-l*7);break}}e[c]=f*Math.min(1,c/30,(e.length-1-c)/90)}return e}function n0(){const s=Math.round(od*16*uh*mr),t=new Float32Array(s),e=new Float32Array(s),n=new Map;return Qp((i,r,a,o,c)=>{const l=`${r}:${a}`;let h=n.get(l);h||(h=e0(r,a),n.set(l,h));const u=c?e:t,d=Math.round(i*uh*mr);for(let f=0;f<h.length;f++)u[(d+f)%s]+=h[f]*o*.78}),{main:t,battle:e}}function i0(s){const{main:t,battle:e}=n0();return[t,e].map(n=>{const i=s.createBuffer(1,n.length,mr);return i.getChannelData(0).set(n),i})}const s0={airdrop:[142,31,.48,.38,"triangle"],volley:[311,99,.28,.16,"sawtooth"],glide:[92,178,.19,.19,"triangle"],ram:[156,58,.16,.25,"square"],burst:[170,55,.28,.31,"triangle"],pulse:[410,89,.43,.29,"sine"],shutdown:[260,37,.29,.25,"square"],sludge:[116,37,.29,.17,"triangle"],hit:[93,46,.18,.22,"triangle"],refill:[630,880,.11,.055,"sine"],build:[198,380,.16,.18,"triangle"],claim:[144,48,.31,.24,"sawtooth"],wave:[385,550,.32,.18,"triangle"],upgrade:[490,790,.3,.16,"sine"],stamp:[64,32,.63,.38,"triangle"],defeat:[240,46,.55,.23,"triangle"]};class r0{context;output;hose;hiss;thruster;lastThrust=!1;music;battle;lastBattle=0;playingMusic=!1;lastVolume=0;lastPressure=0;heard=new Set;unlock(){this.context||this.setup(),this.context?.state==="suspended"&&this.context.resume().catch(()=>{})}render(t,e,n,i,r,a=0,o=!1){const c=this.context;if(!c||!this.hose||!this.output||!this.hiss)return;const l=c.currentTime;i!==this.lastVolume&&(this.lastVolume=i,this.output.gain.setTargetAtTime(i*.48,l,.025)),this.playMusic(r&&!document.hidden);const h=Math.min(1,Math.max(0,(a-5)/22));h!==this.lastBattle&&(this.lastBattle=h,this.battle?.gain.setTargetAtTime(h,l,.4));const u=e?n>.18?1:.4:0;u!==this.lastPressure&&(this.lastPressure=u,this.hose.gain.setTargetAtTime(u*.29,l,.04),this.hiss.frequency.setTargetAtTime(u===1?1700:680,l,.08));const d=o&&!document.hidden;if(d!==this.lastThrust&&(this.lastThrust=d,this.thruster?.gain.setTargetAtTime(d?.29:0,l,d?.045:.072)),i===0||!t.length)return;const f=this.heard;f.clear();for(const{kind:m,strength:x}of t)m==="splash"||m==="spray"||f.has(m)||(f.add(m),m==="flyover"?this.flyover(c,this.output,x??1.65):this.note(c,this.output,s0[m]))}playMusic(t){t===this.playingMusic||!this.music||!this.context||(this.playingMusic=t,this.music.gain.setTargetAtTime(Number(t),this.context.currentTime,.06))}setup(){if(typeof AudioContext>"u")return;const t=new AudioContext,e=t.createGain();e.gain.value=0,e.connect(t.destination);const n=t.createBiquadFilter();n.type="bandpass",n.Q.value=.83;const i=t.createGain();i.gain.value=0,n.connect(i).connect(e);const r=t.createBufferSource(),a=t.createBuffer(1,t.sampleRate,t.sampleRate),o=a.getChannelData(0);for(let m=0;m<o.length;m++)o[m]=Math.random()*2-1;r.buffer=a,r.loop=!0,r.connect(n);const c=t.createBiquadFilter();c.type="bandpass",c.frequency.value=540,c.Q.value=.48;const l=t.createGain();l.gain.value=0,r.connect(c).connect(l).connect(e),r.start();const h=t.createGain();h.gain.value=0;const u=t.createGain();u.gain.value=0,u.connect(h),h.connect(e);const d=i0(t),f=t.currentTime+.01;for(const[m,x]of d.entries()){const g=t.createBufferSource();g.buffer=x,g.loop=!0,g.connect(m===0?h:u),g.start(f)}this.battle=u,this.music=h,document.addEventListener("visibilitychange",()=>{document.hidden&&(this.playMusic(!1),this.lastThrust=!1,l.gain.setTargetAtTime(0,t.currentTime,.045))}),this.context=t,this.output=e,this.hiss=n,this.hose=i,this.thruster=l}flyover(t,e,n){const i=t.currentTime,r=i+n*.6,a=i+n,o=t.createGain();o.gain.setValueAtTime(.001,i),o.gain.linearRampToValueAtTime(.15,r),o.gain.exponentialRampToValueAtTime(.001,a),o.connect(e);let c=2;for(const l of[104,139]){const h=t.createOscillator();h.type="triangle",h.frequency.setValueAtTime(l,i),h.frequency.linearRampToValueAtTime(l*1.22,r),h.frequency.exponentialRampToValueAtTime(l*.67,a),h.connect(o),h.onended=()=>{h.disconnect(),--c===0&&o.disconnect()},h.start(i),h.stop(a+.02)}}note(t,e,[n,i,r,a,o]){const c=t.currentTime,l=t.createOscillator();l.type=o,l.frequency.setValueAtTime(n,c),l.frequency.exponentialRampToValueAtTime(i,c+r);const h=t.createGain();h.gain.setValueAtTime(.001,c),h.gain.linearRampToValueAtTime(a,c+.013),h.gain.exponentialRampToValueAtTime(.001,c+r),l.connect(h).connect(e),l.start(c),l.stop(c+r+.02)}}const il="180",a0=0,dh=1,o0=2,cd=1,c0=2,$n=3,vi=0,an=1,mn=2,mi=0,ws=1,fh=2,ph=3,mh=4,l0=5,Di=100,h0=101,u0=102,d0=103,f0=104,p0=200,m0=201,g0=202,x0=203,ec=204,nc=205,v0=206,_0=207,M0=208,y0=209,b0=210,S0=211,w0=212,E0=213,T0=214,ic=0,sc=1,rc=2,As=3,ac=4,oc=5,cc=6,lc=7,sl=0,A0=1,C0=2,gi=0,R0=1,P0=2,L0=3,I0=4,D0=5,U0=6,k0=7,ld=300,Cs=301,Rs=302,hc=303,uc=304,Ga=306,dc=1e3,ki=1001,fc=1002,on=1003,z0=1004,Or=1005,gn=1006,Qa=1007,zi=1008,Gn=1009,hd=1010,ud=1011,gr=1012,rl=1013,Fi=1014,Bn=1015,wr=1016,al=1017,ol=1018,xr=1020,dd=35902,fd=35899,pd=1021,md=1022,Ln=1023,vr=1026,_r=1027,Er=1028,cl=1029,gd=1030,ll=1031,hl=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,pc=35840,mc=35841,gc=35842,xc=35843,vc=36196,_c=37492,Mc=37496,yc=37808,bc=37809,Sc=37810,wc=37811,Ec=37812,Tc=37813,Ac=37814,Cc=37815,Rc=37816,Pc=37817,Lc=37818,Ic=37819,Dc=37820,Uc=37821,kc=36492,zc=36494,Nc=36495,Fc=36283,Oc=36284,Bc=36285,Hc=36286,N0=3200,F0=3201,ul=0,O0=1,fi="",qe="srgb",Ps="srgb-linear",Da="linear",de="srgb",qi=7680,gh=519,B0=512,H0=513,G0=514,xd=515,V0=516,W0=517,X0=518,q0=519,Gc=35044,ke=35048,xh="300 es",Hn=2e3,Ua=2001;class Us{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vh=1234567;const hr=Math.PI/180,Mr=180/Math.PI;function ti(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function dl(s,t){return(s%t+t)%t}function Y0(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function j0(s,t,e){return s!==t?(e-s)/(t-s):0}function ur(s,t,e){return(1-e)*s+e*t}function $0(s,t,e,n){return ur(s,t,1-Math.exp(-e*n))}function Z0(s,t=1){return t-Math.abs(dl(s,t*2)-t)}function K0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function J0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Q0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function tm(s,t){return s+Math.random()*(t-s)}function em(s){return s*(.5-Math.random())}function nm(s){s!==void 0&&(vh=s);let t=vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function im(s){return s*hr}function sm(s){return s*Mr}function rm(s){return(s&s-1)===0&&s!==0}function am(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function om(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function cm(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Pn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function he(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const xn={DEG2RAD:hr,RAD2DEG:Mr,generateUUID:ti,clamp:Jt,euclideanModulo:dl,mapLinear:Y0,inverseLerp:j0,lerp:ur,damp:$0,pingpong:Z0,smoothstep:K0,smootherstep:J0,randInt:Q0,randFloat:tm,randFloatSpread:em,seededRandom:nm,degToRad:im,radToDeg:sm,isPowerOfTwo:rm,ceilPowerOfTwo:am,floorPowerOfTwo:om,setQuaternionFromProperEuler:cm,normalize:he,denormalize:Pn};class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ks{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-o;const p=c*d+l*f+h*m+u*x,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const T=Math.sqrt(y),E=Math.atan2(T,p*M);g=Math.sin(g*E)/T,o=Math.sin(o*E)/T}const v=o*M;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+x*v,g===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-o*f,t[e+2]=l*m+h*f+o*d-c*u,t[e+3]=h*m-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_h.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const to=new D,_h=new ks;class Wt{constructor(t,e,n,i,r,a,o,c,l){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=i[0],g=i[3],p=i[6],M=i[1],y=i[4],v=i[7],T=i[2],E=i[5],A=i[8];return r[0]=a*x+o*M+c*T,r[3]=a*g+o*y+c*E,r[6]=a*p+o*v+c*A,r[1]=l*x+h*M+u*T,r[4]=l*g+h*y+u*E,r[7]=l*p+h*v+u*A,r[2]=d*x+f*M+m*T,r[5]=d*g+f*y+m*E,r[8]=d*p+f*v+m*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=e*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(eo.makeScale(t,e)),this}rotate(t){return this.premultiply(eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new Wt;function vd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ka(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lm(){const s=ka("canvas");return s.style.display="block",s}const Mh={};function yr(s){s in Mh||(Mh[s]=!0,console.warn(s))}function hm(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const yh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){const s={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?Da:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ps]:{primaries:t,whitePoint:n,transfer:Da,toXYZ:yh,fromXYZ:bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:de,toXYZ:yh,fromXYZ:bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),s}const ae=um();function ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Yi;class dm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Yi===void 0&&(Yi=ka("canvas")),Yi.width=t.width,Yi.height=t.height;const i=Yi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ka("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fm=0;class fl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(no(i[a].image)):r.push(no(i[a]))}else r=no(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function no(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pm=0;const io=new D;class je extends Us{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=ki,i=ki,r=gn,a=zi,o=Ln,c=Gn,l=je.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=ti(),this.name="",this.source=new fl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(io).x}get height(){return this.source.getSize(io).y}get depth(){return this.source.getSize(io).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dc:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case fc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dc:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case fc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=ld;je.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,i=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(f+1)/2,T=(p+1)/2,E=(h+d)/4,A=(u+x)/4,L=(m+g)/4;return y>v&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=A/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=L/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=L/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mm extends Us{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new je(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new fl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends mm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _d extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gm extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hi{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Hr.subVectors(this.max,Gs),ji.subVectors(t.a,Gs),$i.subVectors(t.b,Gs),Zi.subVectors(t.c,Gs),ii.subVectors($i,ji),si.subVectors(Zi,$i),bi.subVectors(ji,Zi);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-bi.z,bi.y,ii.z,0,-ii.x,si.z,0,-si.x,bi.z,0,-bi.x,-ii.y,ii.x,0,-si.y,si.x,0,-bi.y,bi.x,0];return!so(e,ji,$i,Zi,Hr)||(e=[1,0,0,0,1,0,0,0,1],!so(e,ji,$i,Zi,Hr))?!1:(Gr.crossVectors(ii,si),e=[Gr.x,Gr.y,Gr.z],so(e,ji,$i,Zi,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Vn=[new D,new D,new D,new D,new D,new D,new D,new D],Tn=new D,Br=new Hi,ji=new D,$i=new D,Zi=new D,ii=new D,si=new D,bi=new D,Gs=new D,Hr=new D,Gr=new D,Si=new D;function so(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Si.fromArray(s,r);const o=i.x*Math.abs(Si.x)+i.y*Math.abs(Si.y)+i.z*Math.abs(Si.z),c=t.dot(Si),l=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const xm=new Hi,Vs=new D,ro=new D;class zs{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xm.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(ro)),this.expandByPoint(Vs.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Wn=new D,ao=new D,Vr=new D,ri=new D,oo=new D,Wr=new D,co=new D;class pl{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ao.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(ao);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=ri.dot(this.direction),c=-ri.dot(Vr),l=ri.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ao).addScaledVector(Vr,d),f}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,i,r){oo.subVectors(e,t),Wr.subVectors(n,t),co.crossVectors(oo,Wr);let a=this.direction.dot(co),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,t);const c=o*this.direction.dot(Wr.crossVectors(ri,Wr));if(c<0)return null;const l=o*this.direction.dot(oo.cross(ri));if(l<0||c+l>a)return null;const h=-o*ri.dot(co);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,i,r,a,o,c,l,h,u,d,f,m,x,g){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,d,f,m,x,g)}set(t,e,n,i,r,a,o,c,l,h,u,d,f,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),a=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*c,f=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,_m)}lookAt(t,e,n){const i=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ai.crossVectors(n,dn),ai.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ai.crossVectors(n,dn)),ai.normalize(),Xr.crossVectors(dn,ai),i[0]=ai.x,i[4]=Xr.x,i[8]=dn.x,i[1]=ai.y,i[5]=Xr.y,i[9]=dn.y,i[2]=ai.z,i[6]=Xr.z,i[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],y=n[7],v=n[11],T=n[15],E=i[0],A=i[4],L=i[8],b=i[12],S=i[1],R=i[5],U=i[9],V=i[13],H=i[2],O=i[6],X=i[10],tt=i[14],B=i[3],nt=i[7],ht=i[11],St=i[15];return r[0]=a*E+o*S+c*H+l*B,r[4]=a*A+o*R+c*O+l*nt,r[8]=a*L+o*U+c*X+l*ht,r[12]=a*b+o*V+c*tt+l*St,r[1]=h*E+u*S+d*H+f*B,r[5]=h*A+u*R+d*O+f*nt,r[9]=h*L+u*U+d*X+f*ht,r[13]=h*b+u*V+d*tt+f*St,r[2]=m*E+x*S+g*H+p*B,r[6]=m*A+x*R+g*O+p*nt,r[10]=m*L+x*U+g*X+p*ht,r[14]=m*b+x*V+g*tt+p*St,r[3]=M*E+y*S+v*H+T*B,r[7]=M*A+y*R+v*O+T*nt,r[11]=M*L+y*U+v*X+T*ht,r[15]=M*b+y*V+v*tt+T*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+x*(+e*c*f-e*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+g*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=u*g*l-x*d*l+x*c*f-o*g*f-u*c*p+o*d*p,y=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,v=h*x*l-m*u*l+m*o*f-a*x*f-h*o*p+a*u*p,T=m*u*c-h*x*c-m*o*d+a*x*d+h*o*g-a*u*g,E=e*M+n*y+i*v+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=M*A,t[1]=(x*d*r-u*g*r-x*i*f+n*g*f+u*i*p-n*d*p)*A,t[2]=(o*g*r-x*c*r+x*i*l-n*g*l-o*i*p+n*c*p)*A,t[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*A,t[4]=y*A,t[5]=(h*g*r-m*d*r+m*i*f-e*g*f-h*i*p+e*d*p)*A,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*p-e*c*p)*A,t[7]=(a*d*r-h*c*r+h*i*l-e*d*l-a*i*f+e*c*f)*A,t[8]=v*A,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(a*x*r-m*o*r+m*n*l-e*x*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*A,t[12]=T*A,t[13]=(h*x*i-m*u*i+m*n*d-e*x*d-h*n*g+e*u*g)*A,t[14]=(m*o*i-a*x*i-m*n*c+e*x*c+a*n*g-e*o*g)*A,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,M=c*l,y=c*h,v=c*u,T=n.x,E=n.y,A=n.z;return i[0]=(1-(x+p))*T,i[1]=(f+v)*T,i[2]=(m-y)*T,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+p))*E,i[6]=(g+M)*E,i[7]=0,i[8]=(m+y)*A,i[9]=(g-M)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ki.set(i[0],i[1],i[2]).length();const a=Ki.set(i[4],i[5],i[6]).length(),o=Ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],An.copy(this);const l=1/r,h=1/a,u=1/o;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,e.setFromRotationMatrix(An),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Hn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Hn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ua)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Hn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i);let m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Hn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ua)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ki=new D,An=new ge,vm=new D(0,0,0),_m=new D(1,1,1),ai=new D,Xr=new D,dn=new D,Sh=new ge,wh=new ks;class In{constructor(t=0,e=0,n=0,i=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wh.setFromEuler(this),this.setFromQuaternion(wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class ml{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mm=0;const Eh=new D,Ji=new ks,Xn=new ge,qr=new D,Ws=new D,ym=new D,bm=new ks,Th=new D(1,0,0),Ah=new D(0,1,0),Ch=new D(0,0,1),Rh={type:"added"},Sm={type:"removed"},Qi={type:"childadded",child:null},lo={type:"childremoved",child:null};class Qt extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const t=new D,e=new In,n=new ks,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new Wt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ws,qr,this.up):Xn.lookAt(qr,Ws,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(Xn),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sm),lo.child=t,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Qt.DEFAULT_UP=new D(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new D,qn=new D,ho=new D,Yn=new D,ts=new D,es=new D,Ph=new D,uo=new D,fo=new D,po=new D,mo=new pe,go=new pe,xo=new pe;class wn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Cn.subVectors(i,e),qn.subVectors(n,e),ho.subVectors(t,e);const a=Cn.dot(Cn),o=Cn.dot(qn),c=Cn.dot(ho),l=qn.dot(qn),h=qn.dot(ho),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yn.x),c.addScaledVector(a,Yn.y),c.addScaledVector(o,Yn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return mo.setScalar(0),go.setScalar(0),xo.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),xo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(xo,r.z),a}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),qn.subVectors(t,e),Cn.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Cn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ts.subVectors(i,n),es.subVectors(r,n),uo.subVectors(t,n);const c=ts.dot(uo),l=es.dot(uo);if(c<=0&&l<=0)return e.copy(n);fo.subVectors(t,i);const h=ts.dot(fo),u=es.dot(fo);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ts,a);po.subVectors(t,r);const f=ts.dot(po),m=es.dot(po);if(m>=0&&f<=m)return e.copy(r);const x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(es,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Ph.subVectors(r,i),o=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(Ph,o);const p=1/(g+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(ts,a).addScaledVector(es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function vo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class wt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=dl(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=vo(a,r,t+1/3),this.g=vo(a,r,t),this.b=vo(a,r,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=Md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ae.workingToColorSpace(Ve.copy(this),t),Math.round(Jt(Ve.r*255,0,255))*65536+Math.round(Jt(Ve.g*255,0,255))*256+Math.round(Jt(Ve.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,r=Ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=qe){ae.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Yr);const n=ur(oi.h,Yr.h,e),i=ur(oi.s,Yr.s,e),r=ur(oi.l,Yr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new wt;wt.NAMES=Md;let wm=0;class _i extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=ws,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=nc,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class He extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new D,jr=new Nt;let Em=0;class cn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gc&&(t.usage=this.usage),t}}class yd extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bd extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Tm=0;const yn=new ge,_o=new Qt,ns=new D,fn=new Hi,Xs=new Hi,Fe=new D;class Pe extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?bd:yd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return _o.lookAt(t),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(fn.min,Xs.min),fn.expandByPoint(Fe),Fe.addVectors(fn.max,Xs.max),fn.expandByPoint(Fe)):(fn.expandByPoint(Xs.min),fn.expandByPoint(Xs.max))}fn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fe.fromBufferAttribute(o,l),c&&(ns.fromBufferAttribute(t,l),Fe.add(ns)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new D,c[L]=new D;const l=new D,h=new D,u=new D,d=new Nt,f=new Nt,m=new Nt,x=new D,g=new D;function p(L,b,S){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),m.sub(d);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),o[L].add(x),o[b].add(x),o[S].add(x),c[L].add(g),c[b].add(g),c[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,b=M.length;L<b;++L){const S=M[L],R=S.start,U=S.count;for(let V=R,H=R+U;V<H;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const y=new D,v=new D,T=new D,E=new D;function A(L){T.fromBufferAttribute(i,L),E.copy(T);const b=o[L];y.copy(b),y.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(E,b);const R=v.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,R)}for(let L=0,b=M.length;L<b;++L){const S=M[L],R=S.start,U=S.count;for(let V=R,H=R+U;V<H;V+=3)A(t.getX(V+0)),A(t.getX(V+1)),A(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new cn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lh=new ge,wi=new pl,$r=new zs,Ih=new D,Zr=new D,Kr=new D,Jr=new D,Mo=new D,Qr=new D,Dh=new D,ta=new D;class we extends Qt{constructor(t=new Pe,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Mo.fromBufferAttribute(u,t),a?Qr.addScaledVector(Mo,h):Qr.addScaledVector(Mo.sub(e),h))}e.add(Qr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!($r.containsPoint(wi.origin)===!1&&(wi.intersectSphere($r,Ih)===null||wi.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),wi.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,T=y;v<T;v+=3){const E=o.getX(v),A=o.getX(v+1),L=o.getX(v+2);i=ea(this,p,t,n,l,h,u,E,A,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const M=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);i=ea(this,a,t,n,l,h,u,M,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,T=y;v<T;v+=3){const E=v,A=v+1,L=v+2;i=ea(this,p,t,n,l,h,u,E,A,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){const M=g,y=g+1,v=g+2;i=ea(this,a,t,n,l,h,u,M,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Am(s,t,e,n,i,r,a,o){let c;if(t.side===an?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===vi,o),c===null)return null;ta.copy(o),ta.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ta);return l<e.near||l>e.far?null:{distance:l,point:ta.clone(),object:s}}function ea(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Zr),s.getVertexPosition(c,Kr),s.getVertexPosition(l,Jr);const h=Am(s,t,e,n,Zr,Kr,Jr,Dh);if(h){const u=new D;wn.getBarycoord(Dh,Zr,Kr,Jr,u),i&&(h.uv=wn.getInterpolatedAttribute(i,o,c,l,u,new Nt)),r&&(h.uv1=wn.getInterpolatedAttribute(r,o,c,l,u,new Nt)),a&&(h.normal=wn.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new D,materialIndex:0};wn.getNormal(Zr,Kr,Jr,d.normal),h.face=d,h.barycoord=u}return h}class ni extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function m(x,g,p,M,y,v,T,E,A,L,b){const S=v/A,R=T/L,U=v/2,V=T/2,H=E/2,O=A+1,X=L+1;let tt=0,B=0;const nt=new D;for(let ht=0;ht<X;ht++){const St=ht*R-V;for(let It=0;It<O;It++){const le=It*S-U;nt[x]=le*M,nt[g]=St*y,nt[p]=H,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[g]=0,nt[p]=E>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(It/A),u.push(1-ht/L),tt+=1}}for(let ht=0;ht<L;ht++)for(let St=0;St<A;St++){const It=d+St+O*ht,le=d+St+O*(ht+1),ye=d+(St+1)+O*(ht+1),Xt=d+(St+1)+O*ht;c.push(It,le,Xt),c.push(le,ye,Xt),B+=6}o.addGroup(f,B,b),f+=B,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(s){const t={};for(let e=0;e<s.length;e++){const n=Ls(s[e]);for(const i in n)t[i]=n[i]}return t}function Cm(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Rm={clone:Ls,merge:Ke};var Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wd extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new D,Uh=new Nt,kh=new Nt;class bn extends wd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,kh),e.subVectors(kh,Uh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const is=-90,ss=1;class Im extends Qt{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new bn(is,ss,t,e);i.layers=this.layers,this.add(i);const r=new bn(is,ss,t,e);r.layers=this.layers,this.add(r);const a=new bn(is,ss,t,e);a.layers=this.layers,this.add(a);const o=new bn(is,ss,t,e);o.layers=this.layers,this.add(o);const c=new bn(is,ss,t,e);c.layers=this.layers,this.add(c);const l=new bn(is,ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ed extends je{constructor(t=[],e=Cs,n,i,r,a,o,c,l,h){super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dm extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ed(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ni(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:mi});r.uniforms.tEquirect.value=e;const a=new we(i,r),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=gn),new Im(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Ue extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Um={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class gl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=n}clone(){return new gl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class km extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ze=new D;class za{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),i=he(i,this.array),r=he(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new za(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Td extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rs;const qs=new D,as=new D,os=new D,cs=new Nt,Ys=new Nt,Ad=new ge,na=new D,js=new D,ia=new D,zh=new Nt,bo=new Nt,Nh=new Nt;class Nm extends Qt{constructor(t=new Td){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zm(e,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new za(n,3,0,!1)),rs.setAttribute("uv",new za(n,2,3,!1))}this.geometry=rs,this.material=t,this.center=new Nt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),Ad.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-os.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;sa(na.set(-.5,-.5,0),os,a,as,i,r),sa(js.set(.5,-.5,0),os,a,as,i,r),sa(ia.set(.5,.5,0),os,a,as,i,r),zh.set(0,0),bo.set(1,0),Nh.set(1,1);let o=t.ray.intersectTriangle(na,js,ia,!1,qs);if(o===null&&(sa(js.set(-.5,.5,0),os,a,as,i,r),bo.set(0,1),o=t.ray.intersectTriangle(na,ia,js,!1,qs),o===null))return;const c=t.ray.origin.distanceTo(qs);c<t.near||c>t.far||e.push({distance:c,point:qs.clone(),uv:wn.getInterpolation(qs,na,js,ia,zh,bo,Nh,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function sa(s,t,e,n,i,r){cs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ys.x=r*cs.x-i*cs.y,Ys.y=i*cs.x+r*cs.y):Ys.copy(cs),s.copy(t),s.x+=Ys.x,s.y+=Ys.y,s.applyMatrix4(Ad)}class xl extends je{constructor(t=null,e=1,n=1,i,r,a,o,c,l=on,h=on,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi extends cn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new ge,Fh=new ge,ra=[],Oh=new Hi,Fm=new ge,$s=new we,Zs=new zs;class vn extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Oh.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(Oh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Zs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ls),Fh.multiplyMatrices(n,ls),$s.matrixWorld=Fh,$s.raycast(t,ra);for(let a=0,o=ra.length;a<o;a++){const c=ra[a];c.instanceId=r,c.object=this,e.push(c)}ra.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new xl(new Float32Array(i*this.count),i,this.count,Er,Bn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const So=new D,Om=new D,Bm=new Wt;class ui{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=So.subVectors(n,e).cross(Om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(So),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bm.getNormalMatrix(t),i=this.coplanarPoint(So).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ei=new zs,Hm=new Nt(.5,.5),aa=new D;class vl{constructor(t=new ui,e=new ui,n=new ui,i=new ui,r=new ui,a=new ui){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],M=r[12],y=r[13],v=r[14],T=r[15];if(i[0].setComponents(l-a,f-h,p-m,T-M).normalize(),i[1].setComponents(l+a,f+h,p+m,T+M).normalize(),i[2].setComponents(l+o,f+u,p+x,T+y).normalize(),i[3].setComponents(l-o,f-u,p-x,T-y).normalize(),n)i[4].setComponents(c,d,g,v).normalize(),i[5].setComponents(l-c,f-d,p-g,T-v).normalize();else if(i[4].setComponents(l-c,f-d,p-g,T-v).normalize(),e===Hn)i[5].setComponents(l+c,f+d,p+g,T+v).normalize();else if(e===Ua)i[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);const e=Hm.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(aa.x=i.normal.x>0?t.max.x:t.min.x,aa.y=i.normal.y>0?t.max.y:t.min.y,aa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cd extends _i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Na=new D,Fa=new D,Bh=new ge,Ks=new pl,oa=new zs,wo=new D,Hh=new D;class Gm extends Qt{constructor(t=new Pe,e=new Cd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Na.fromBufferAttribute(e,i-1),Fa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Na.distanceTo(Fa);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;Bh.copy(i).invert(),Ks.copy(t.ray).applyMatrix4(Bh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){const p=h.getX(x),M=h.getX(x+1),y=ca(this,t,Ks,c,p,M,x);y&&e.push(y)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(f),p=ca(this,t,Ks,c,x,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=l){const p=ca(this,t,Ks,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=ca(this,t,Ks,c,m-1,f,m-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ca(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(Na.fromBufferAttribute(o,i),Fa.fromBufferAttribute(o,r),e.distanceSqToSegment(Na,Fa,wo,Hh)>n)return;wo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(wo);if(!(l<t.near||l>t.far))return{distance:l,point:Hh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const Gh=new D,Vh=new D;class Vm extends Gm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Gh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Gh.distanceTo(Vh);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Va extends je{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rd extends je{constructor(t,e,n=Fi,i,r,a,o=on,c=on,l,h=vr,u=1){if(h!==vr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pd extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ld extends Pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new D,h=new Nt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ld(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Is extends Pe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const x=[],g=n/2;let p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function M(){const v=new D,T=new D;let E=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const b=[],S=L/r,R=S*(e-t)+t;for(let U=0;U<=i;U++){const V=U/i,H=V*c+o,O=Math.sin(H),X=Math.cos(H);T.x=R*O,T.y=-S*n+g,T.z=R*X,u.push(T.x,T.y,T.z),v.set(O,A,X).normalize(),d.push(v.x,v.y,v.z),f.push(V,1-S),b.push(m++)}x.push(b)}for(let L=0;L<i;L++)for(let b=0;b<r;b++){const S=x[b][L],R=x[b+1][L],U=x[b+1][L+1],V=x[b][L+1];(t>0||b!==0)&&(h.push(S,R,V),E+=3),(e>0||b!==r-1)&&(h.push(R,U,V),E+=3)}l.addGroup(p,E,0),p+=E}function y(v){const T=m,E=new Nt,A=new D;let L=0;const b=v===!0?t:e,S=v===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;const R=m;for(let U=0;U<=i;U++){const H=U/i*c+o,O=Math.cos(H),X=Math.sin(H);A.x=b*X,A.y=g*S,A.z=b*O,u.push(A.x,A.y,A.z),d.push(0,S,0),E.x=O*.5+.5,E.y=X*.5*S+.5,f.push(E.x,E.y),m++}for(let U=0;U<i;U++){const V=T+U,H=R+U;v===!0?h.push(H,H+1,V):h.push(H+1,H,V),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Id extends Is{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Id(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wa extends Pe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const y=new D,v=new D,T=new D;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],v),f(e[E+2],T),c(y,v,T,M)}function c(M,y,v,T){const E=T+1,A=[];for(let L=0;L<=E;L++){A[L]=[];const b=M.clone().lerp(v,L/E),S=y.clone().lerp(v,L/E),R=E-L;for(let U=0;U<=R;U++)U===0&&L===E?A[L][U]=b:A[L][U]=b.clone().lerp(S,U/R)}for(let L=0;L<E;L++)for(let b=0;b<2*(E-L)-1;b++){const S=Math.floor(b/2);b%2===0?(d(A[L][S+1]),d(A[L+1][S]),d(A[L][S])):(d(A[L][S+1]),d(A[L+1][S+1]),d(A[L+1][S]))}}function l(M){const y=new D;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const M=new D;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const v=g(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(v,1-T)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){const y=a[M+0],v=a[M+2],T=a[M+4],E=Math.max(y,v,T),A=Math.min(y,v,T);E>.9&&A<.1&&(y<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,y){const v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){const M=new D,y=new D,v=new D,T=new D,E=new Nt,A=new Nt,L=new Nt;for(let b=0,S=0;b<r.length;b+=9,S+=6){M.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),E.set(a[S+0],a[S+1]),A.set(a[S+2],a[S+3]),L.set(a[S+4],a[S+5]),T.copy(M).add(y).add(v).divideScalar(3);const R=g(T);x(E,S+0,M,R),x(A,S+2,y,R),x(L,S+4,v,R)}}function x(M,y,v,T){T<0&&M.x===1&&(a[y]=M.x-1),v.x===0&&v.z===0&&(a[y]=T/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wa(t.vertices,t.indices,t.radius,t.details)}}class br extends Wa{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new br(t.radius,t.detail)}}class Tr extends Wa{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tr(t.radius,t.detail)}}class En extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const M=p*d-a;for(let y=0;y<l;y++){const v=y*u-r;m.push(v,-M,0),x.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const y=M+l*p,v=M+l*(p+1),T=M+1+l*(p+1),E=M+1+l*p;f.push(y,v,E),f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xa extends Pe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new D,m=new Nt;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<i;x++){const g=x*(n+1);for(let p=0;p<n;p++){const M=p+g,y=M,v=M+n+1,T=M+n+2,E=M+1;o.push(y,v,E),o.push(v,T,E)}}this.setIndex(o),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ar extends Pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new D,d=new D,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const M=[],y=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(i+E*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+E*r)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(E+v,1-y),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const y=h[p][M+1],v=h[p][M],T=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&f.push(y,v,E),(p!==n-1||c<Math.PI)&&f.push(v,T,E)}this.setIndex(f),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ca extends _i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sr extends _i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ul,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Wm extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xm extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class _l extends Qt{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Wh extends _l{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Eo=new ge,Xh=new D,qh=new D;class Dd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vl,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xh),qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qh),e.updateMatrixWorld(),Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Eo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yh=new ge,Js=new D,To=new D;class qm extends Dd{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new pe(2,1,1,1),new pe(0,1,1,1),new pe(3,1,1,1),new pe(1,1,1,1),new pe(3,0,1,1),new pe(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Js.setFromMatrixPosition(t.matrixWorld),n.position.copy(Js),To.copy(n.position),To.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(To),n.updateMatrixWorld(),i.makeTranslation(-Js.x,-Js.y,-Js.z),Yh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yh,n.coordinateSystem,n.reversedDepth)}}class jh extends _l{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ml extends wd{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ym extends Dd{constructor(){super(new Ml(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $h extends _l{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Ym}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ud extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class jm extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Zh=new ge;class $m{constructor(t,e,n=0,i=1/0){this.ray=new pl(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zh),this}intersectObject(t,e=!0,n=[]){return Vc(t,this,n,e),n.sort(Kh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Vc(t[i],this,n,e);return n.sort(Kh),n}}function Kh(s,t){return s.distance-t.distance}function Vc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Vc(r[a],t,e,!0)}}function Jh(s,t,e,n){const i=Zm(n);switch(e){case pd:return s*t;case Er:return s*t/i.components*i.byteLength;case cl:return s*t/i.components*i.byteLength;case gd:return s*t*2/i.components*i.byteLength;case ll:return s*t*2/i.components*i.byteLength;case md:return s*t*3/i.components*i.byteLength;case Ln:return s*t*4/i.components*i.byteLength;case hl:return s*t*4/i.components*i.byteLength;case wa:case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mc:case xc:return Math.max(s,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(s,8)*Math.max(t,8)/2;case vc:case _c:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Rc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case kc:case zc:case Nc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Bc:case Hc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zm(s){switch(s){case Gn:case hd:return{byteLength:1,components:1};case gr:case ud:case wr:return{byteLength:2,components:1};case al:case ol:return{byteLength:2,components:4};case Fi:case rl:case Bn:return{byteLength:4,components:1};case dd:case fd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function kd(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Km(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,Zg=`struct PhysicalMaterial {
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
}`,Kg=`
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o1=`#if defined( USE_POINTS_UV )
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
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`#ifdef USE_MORPHTARGETS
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
#endif`,p1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,O1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,H1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`#include <common>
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
}`,sx=`#if DEPTH_PACKING == 3200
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
}`,rx=`#define DISTANCE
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
}`,ax=`#define DISTANCE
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`uniform float scale;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#define LAMBERT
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
}`,px=`#define LAMBERT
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
}`,mx=`#define MATCAP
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
}`,gx=`#define MATCAP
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
}`,xx=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,yx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,Sx=`#define TOON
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
}`,wx=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,Ax=`#include <common>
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
}`,Cx=`uniform vec3 color;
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
}`,Rx=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Jm,alphahash_pars_fragment:Qm,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:cg,beginnormal_vertex:lg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:vg,color_pars_vertex:_g,color_vertex:Mg,common:yg,cube_uv_reflection_fragment:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Ag,colorspace_fragment:Cg,colorspace_pars_fragment:Rg,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Ig,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ug,fog_vertex:kg,fog_pars_vertex:zg,fog_fragment:Ng,fog_pars_fragment:Fg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:Bg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Vg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:jg,lights_physical_fragment:$g,lights_physical_pars_fragment:Zg,lights_fragment_begin:Kg,lights_fragment_maps:Jg,lights_fragment_end:Qg,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:e1,logdepthbuf_pars_vertex:n1,logdepthbuf_vertex:i1,map_fragment:s1,map_pars_fragment:r1,map_particle_fragment:a1,map_particle_pars_fragment:o1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:l1,morphinstance_vertex:h1,morphcolor_vertex:u1,morphnormal_vertex:d1,morphtarget_pars_vertex:f1,morphtarget_vertex:p1,normal_fragment_begin:m1,normal_fragment_maps:g1,normal_pars_fragment:x1,normal_pars_vertex:v1,normal_vertex:_1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:S1,iridescence_pars_fragment:w1,opaque_fragment:E1,packing:T1,premultiplied_alpha_fragment:A1,project_vertex:C1,dithering_fragment:R1,dithering_pars_fragment:P1,roughnessmap_fragment:L1,roughnessmap_pars_fragment:I1,shadowmap_pars_fragment:D1,shadowmap_pars_vertex:U1,shadowmap_vertex:k1,shadowmask_pars_fragment:z1,skinbase_vertex:N1,skinning_pars_vertex:F1,skinning_vertex:O1,skinnormal_vertex:B1,specularmap_fragment:H1,specularmap_pars_fragment:G1,tonemapping_fragment:V1,tonemapping_pars_fragment:W1,transmission_fragment:X1,transmission_pars_fragment:q1,uv_pars_fragment:Y1,uv_pars_vertex:j1,uv_vertex:$1,worldpos_vertex:Z1,background_vert:K1,background_frag:J1,backgroundCube_vert:Q1,backgroundCube_frag:tx,cube_vert:ex,cube_frag:nx,depth_vert:ix,depth_frag:sx,distanceRGBA_vert:rx,distanceRGBA_frag:ax,equirect_vert:ox,equirect_frag:cx,linedashed_vert:lx,linedashed_frag:hx,meshbasic_vert:ux,meshbasic_frag:dx,meshlambert_vert:fx,meshlambert_frag:px,meshmatcap_vert:mx,meshmatcap_frag:gx,meshnormal_vert:xx,meshnormal_frag:vx,meshphong_vert:_x,meshphong_frag:Mx,meshphysical_vert:yx,meshphysical_frag:bx,meshtoon_vert:Sx,meshtoon_frag:wx,points_vert:Ex,points_frag:Tx,shadow_vert:Ax,shadow_frag:Cx,sprite_vert:Rx,sprite_frag:Px},ot={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Nn={basic:{uniforms:Ke([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ke([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new wt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ke([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ke([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ke([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new wt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ke([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ke([ot.points,ot.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ke([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ke([ot.common,ot.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ke([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ke([ot.sprite,ot.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ke([ot.common,ot.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ke([ot.lights,ot.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Nn.physical={uniforms:Ke([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const la={r:0,b:0,g:0},Ti=new In,Lx=new ge;function Ix(s,t,e,n,i,r,a){const o=new wt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1;const T=m(y);T===null?p(o,c):T&&T.isColor&&(p(T,1),v=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,v){const T=m(v);T&&(T.isCubeTexture||T.mapping===Ga)?(h===void 0&&(h=new we(new ni(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Ls(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ti.copy(v.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(Ti)),h.material.toneMapped=ae.getTransfer(T.colorSpace)!==de,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new we(new En(2,2),new ln({name:"BackgroundMaterial",uniforms:Ls(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ae.getTransfer(T.colorSpace)!==de,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(la,Sd(s)),n.buffers.color.setClear(la.r,la.g,la.b,v,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),c=v,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:x,addToRenderList:g,dispose:M}}function Dx(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(S,R,U,V,H){let O=!1;const X=u(V,U,R);r!==X&&(r=X,l(r.object)),O=f(S,V,U,H),O&&m(S,V,U,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(S,R,U,V),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,R,U){const V=U.wireframe===!0;let H=n[S.id];H===void 0&&(H={},n[S.id]=H);let O=H[R.id];O===void 0&&(O={},H[R.id]=O);let X=O[V];return X===void 0&&(X=d(c()),O[V]=X),X}function d(S){const R=[],U=[],V=[];for(let H=0;H<e;H++)R[H]=0,U[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:V,object:S,attributes:{},index:null}}function f(S,R,U,V){const H=r.attributes,O=R.attributes;let X=0;const tt=U.getAttributes();for(const B in tt)if(tt[B].location>=0){const ht=H[B];let St=O[B];if(St===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(St=S.instanceColor)),ht===void 0||ht.attribute!==St||St&&ht.data!==St.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function m(S,R,U,V){const H={},O=R.attributes;let X=0;const tt=U.getAttributes();for(const B in tt)if(tt[B].location>=0){let ht=O[B];ht===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));const St={};St.attribute=ht,ht&&ht.data&&(St.data=ht.data),H[B]=St,X++}r.attributes=H,r.attributesNum=X,r.index=V}function x(){const S=r.newAttributes;for(let R=0,U=S.length;R<U;R++)S[R]=0}function g(S){p(S,0)}function p(S,R){const U=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;U[S]=1,V[S]===0&&(s.enableVertexAttribArray(S),V[S]=1),H[S]!==R&&(s.vertexAttribDivisor(S,R),H[S]=R)}function M(){const S=r.newAttributes,R=r.enabledAttributes;for(let U=0,V=R.length;U<V;U++)R[U]!==S[U]&&(s.disableVertexAttribArray(U),R[U]=0)}function y(S,R,U,V,H,O,X){X===!0?s.vertexAttribIPointer(S,R,U,H,O):s.vertexAttribPointer(S,R,U,V,H,O)}function v(S,R,U,V){x();const H=V.attributes,O=U.getAttributes(),X=R.defaultAttributeValues;for(const tt in O){const B=O[tt];if(B.location>=0){let nt=H[tt];if(nt===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const ht=nt.normalized,St=nt.itemSize,It=t.get(nt);if(It===void 0)continue;const le=It.buffer,ye=It.type,Xt=It.bytesPerElement,Z=ye===s.INT||ye===s.UNSIGNED_INT||nt.gpuType===rl;if(nt.isInterleavedBufferAttribute){const J=nt.data,dt=J.stride,Ft=nt.offset;if(J.isInstancedInterleavedBuffer){for(let yt=0;yt<B.locationSize;yt++)p(B.location+yt,J.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let yt=0;yt<B.locationSize;yt++)g(B.location+yt);s.bindBuffer(s.ARRAY_BUFFER,le);for(let yt=0;yt<B.locationSize;yt++)y(B.location+yt,St/B.locationSize,ye,ht,dt*Xt,(Ft+St/B.locationSize*yt)*Xt,Z)}else{if(nt.isInstancedBufferAttribute){for(let J=0;J<B.locationSize;J++)p(B.location+J,nt.meshPerAttribute);S.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let J=0;J<B.locationSize;J++)g(B.location+J);s.bindBuffer(s.ARRAY_BUFFER,le);for(let J=0;J<B.locationSize;J++)y(B.location+J,St/B.locationSize,ye,ht,St*Xt,St/B.locationSize*J*Xt,Z)}}else if(X!==void 0){const ht=X[tt];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(B.location,ht);break;case 3:s.vertexAttrib3fv(B.location,ht);break;case 4:s.vertexAttrib4fv(B.location,ht);break;default:s.vertexAttrib1fv(B.location,ht)}}}}M()}function T(){L();for(const S in n){const R=n[S];for(const U in R){const V=R[U];for(const H in V)h(V[H].object),delete V[H];delete R[U]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const U in R){const V=R[U];for(const H in V)h(V[H].object),delete V[H];delete R[U]}delete n[S.id]}function A(S){for(const R in n){const U=n[R];if(U[S.id]===void 0)continue;const V=U[S.id];for(const H in V)h(V[H].object),delete V[H];delete U[S.id]}}function L(){b(),a=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Ux(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function kx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Ln&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Gn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Bn&&!L)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:T,maxSamples:E}}function zx(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new ui,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,y=M*4;let v=p.clippingState||null;c.value=v,v=h(m,d,y,f);for(let T=0;T!==y;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Nx(s){let t=new WeakMap;function e(a,o){return o===hc?a.mapping=Cs:o===uc&&(a.mapping=Rs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===hc||o===uc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Dm(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const xs=4,Qh=[.125,.215,.35,.446,.526,.582],Ui=20,Ao=new Ml,tu=new wt;let Co=null,Ro=0,Po=0,Lo=!1;const Li=(1+Math.sqrt(5))/2,hs=1/Li,eu=[new D(-Li,hs,0),new D(Li,hs,0),new D(-hs,0,Li),new D(hs,0,Li),new D(0,Li,-hs),new D(0,Li,hs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Fx=new D;class nu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Fx}=r;Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ru(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=su(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Co,Ro,Po),this._renderer.xr.enabled=Lo,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:wr,format:Ln,colorSpace:Ps,depthBuffer:!1},i=iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(r)),this._blurMaterial=Bx(r,t,e)}return i}_compileMaterial(t){const e=new we(this._lodPlanes[0],t);this._renderer.compile(e,Ao)}_sceneToCubeUV(t,e,n,i,r){const c=new bn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(tu),u.toneMapping=gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const x=new He({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new we(new ni,x);let p=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,p=!0):(x.color.copy(tu),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const T=this._cubeSize;ha(i,v*T,y>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Cs||t.mapping===Rs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ru()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=su());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ha(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ao)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=eu[(i-r-1)%eu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new we(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ui-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ui;g>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ui}`);const p=[];let M=0;for(let A=0;A<Ui;++A){const L=A/x,b=Math.exp(-L*L/2);p.push(b),A===0?M+=b:A<g&&(M+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const v=this._sizeLods[i],T=3*v*(i>y-xs?i-y+xs:0),E=4*(this._cubeSize-v);ha(e,T,E,3*v,2*v),c.setRenderTarget(e),c.render(u,Ao)}}function Ox(s){const t=[],e=[],n=[];let i=s;const r=s-xs+1+Qh.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-xs?c=Qh[a-s+xs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,L=E>2?0:-1,b=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];M.set(b,x*m*E),y.set(d,g*m*E);const S=[E,E,E,E,E,E];v.set(S,p*m*E)}const T=new Pe;T.setAttribute("position",new cn(M,x)),T.setAttribute("uv",new cn(y,g)),T.setAttribute("faceIndex",new cn(v,p)),t.push(T),i>xs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function iu(s,t,e){const n=new Oi(s,t,e);return n.texture.mapping=Ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Bx(s,t,e){const n=new Float32Array(Ui),i=new D(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function su(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ru(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function yl(){return`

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
	`}function Hx(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===hc||c===uc,h=c===Cs||c===Rs;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new nu(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new nu(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Gx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Vx(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,m=u.attributes.position;let x=0;if(f!==null){const M=f.array;x=f.version;for(let y=0,v=M.length;y<v;y+=3){const T=M[y+0],E=M[y+1],A=M[y+2];d.push(T,E,E,A,A,T)}}else if(m!==void 0){const M=m.array;x=m.version;for(let y=0,v=M.length/3-1;y<v;y+=3){const T=y+0,E=y+1,A=y+2;d.push(T,E,E,A,A,T)}}else return;const g=new(vd(d)?bd:yd)(d,1);g.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Wx(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qx(s,t,e){const n=new WeakMap,i=new pe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const E=new Float32Array(v*T*4*u),A=new _d(E,v,T,u);A.type=Bn,A.needsUpdate=!0;const L=y*4;for(let S=0;S<u;S++){const R=g[S],U=p[S],V=M[S],H=v*T*4*S;for(let O=0;O<R.count;O++){const X=O*L;f===!0&&(i.fromBufferAttribute(R,O),E[H+X+0]=i.x,E[H+X+1]=i.y,E[H+X+2]=i.z,E[H+X+3]=0),m===!0&&(i.fromBufferAttribute(U,O),E[H+X+4]=i.x,E[H+X+5]=i.y,E[H+X+6]=i.z,E[H+X+7]=0),x===!0&&(i.fromBufferAttribute(V,O),E[H+X+8]=i.x,E[H+X+9]=i.y,E[H+X+10]=i.z,E[H+X+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new Nt(v,T)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Yx(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const zd=new je,au=new Rd(1,1),Nd=new _d,Fd=new gm,Od=new Ed,ou=[],cu=[],lu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function Ns(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ou[i];if(r===void 0&&(r=new Float32Array(i),ou[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function qa(s,t){let e=cu[t];e===void 0&&(e=new Int32Array(t),cu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function jx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function $x(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Zx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Kx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function Jx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(ze(e,n))return;uu.set(n),s.uniformMatrix2fv(this.addr,!1,uu),Ne(e,n)}}function Qx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(ze(e,n))return;hu.set(n),s.uniformMatrix3fv(this.addr,!1,hu),Ne(e,n)}}function tv(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(ze(e,n))return;lu.set(n),s.uniformMatrix4fv(this.addr,!1,lu),Ne(e,n)}}function ev(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function nv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function iv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function sv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function rv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function av(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function ov(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function cv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function lv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(au.compareFunction=xd,r=au):r=zd,e.setTexture2D(t||r,i)}function hv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Fd,i)}function uv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Od,i)}function dv(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nd,i)}function fv(s){switch(s){case 5126:return jx;case 35664:return $x;case 35665:return Zx;case 35666:return Kx;case 35674:return Jx;case 35675:return Qx;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}function pv(s,t){s.uniform1fv(this.addr,t)}function mv(s,t){const e=Ns(t,this.size,2);s.uniform2fv(this.addr,e)}function gv(s,t){const e=Ns(t,this.size,3);s.uniform3fv(this.addr,e)}function xv(s,t){const e=Ns(t,this.size,4);s.uniform4fv(this.addr,e)}function vv(s,t){const e=Ns(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function _v(s,t){const e=Ns(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Mv(s,t){const e=Ns(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function yv(s,t){s.uniform1iv(this.addr,t)}function bv(s,t){s.uniform2iv(this.addr,t)}function Sv(s,t){s.uniform3iv(this.addr,t)}function wv(s,t){s.uniform4iv(this.addr,t)}function Ev(s,t){s.uniform1uiv(this.addr,t)}function Tv(s,t){s.uniform2uiv(this.addr,t)}function Av(s,t){s.uniform3uiv(this.addr,t)}function Cv(s,t){s.uniform4uiv(this.addr,t)}function Rv(s,t,e){const n=this.cache,i=t.length,r=qa(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||zd,r[a])}function Pv(s,t,e){const n=this.cache,i=t.length,r=qa(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Fd,r[a])}function Lv(s,t,e){const n=this.cache,i=t.length,r=qa(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Od,r[a])}function Iv(s,t,e){const n=this.cache,i=t.length,r=qa(e,i);ze(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Nd,r[a])}function Dv(s){switch(s){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return xv;case 35674:return vv;case 35675:return _v;case 35676:return Mv;case 5124:case 35670:return yv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Rv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Iv}}class Uv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fv(e.type)}}class kv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dv(e.type)}}class zv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Io=/(\w+)(\])?(\[|\.)?/g;function du(s,t){s.seq.push(t),s.map[t.id]=t}function Nv(s,t,e){const n=s.name,i=n.length;for(Io.lastIndex=0;;){const r=Io.exec(n),a=Io.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){du(e,l===void 0?new Uv(o,s,t):new kv(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new zv(o),du(e,u)),e=u}}}class Ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Nv(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function fu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Fv=37297;let Ov=0;function Bv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const pu=new Wt;function Hv(s){ae._getMatrix(pu,ae.workingColorSpace,s);const t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Da:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function mu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Bv(s.getShaderSource(t),o)}else return r}function Gv(s,t){const e=Hv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vv(s,t){let e;switch(t){case R0:e="Linear";break;case P0:e="Reinhard";break;case L0:e="Cineon";break;case I0:e="ACESFilmic";break;case U0:e="AgX";break;case k0:e="Neutral";break;case D0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new D;function Wv(){ae.getLuminanceCoefficients(ua);const s=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function qv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function or(s){return s!==""}function gu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(s){return s.replace(jv,Zv)}const $v=new Map;function Zv(s,t){let e=qt[t];if(e===void 0){const n=$v.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wc(e)}const Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(s){return s.replace(Kv,Jv)}function Jv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _u(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Qv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===cd?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===c0?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function t_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Cs:case Rs:t="ENVMAP_TYPE_CUBE";break;case Ga:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e_(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Rs&&(t="ENVMAP_MODE_REFRACTION"),t}function n_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sl:t="ENVMAP_BLENDING_MULTIPLY";break;case A0:t="ENVMAP_BLENDING_MIX";break;case C0:t="ENVMAP_BLENDING_ADD";break}return t}function i_(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function s_(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Qv(e),l=t_(e),h=e_(e),u=n_(e),d=i_(e),f=Xv(e),m=qv(r),x=i.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(or).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(or).join(`
`),p.length>0&&(p+=`
`)):(g=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?qt.tonemapping_pars_fragment:"",e.toneMapping!==gi?Vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Gv("linearToOutputTexel",e.outputColorSpace),Wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(or).join(`
`)),a=Wc(a),a=gu(a,e),a=xu(a,e),o=Wc(o),o=gu(o,e),o=xu(o,e),a=vu(a),o=vu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=M+g+a,v=M+p+o,T=fu(i,i.VERTEX_SHADER,y),E=fu(i,i.FRAGMENT_SHADER,v);i.attachShader(x,T),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function A(R){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(x)||"",V=i.getShaderInfoLog(T)||"",H=i.getShaderInfoLog(E)||"",O=U.trim(),X=V.trim(),tt=H.trim();let B=!0,nt=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,T,E);else{const ht=mu(i,T,"vertex"),St=mu(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+ht+`
`+St)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(X===""||tt==="")&&(nt=!1);nt&&(R.diagnostics={runnable:B,programLog:O,vertexShader:{log:X,prefix:g},fragmentShader:{log:tt,prefix:p}})}i.deleteShader(T),i.deleteShader(E),L=new Ra(i,x),b=Yv(i,x)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,Fv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ov++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}let r_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new o_(t),e.set(t,n)),n}}class o_{constructor(t){this.id=r_++,this.code=t,this.usedTimes=0}}function c_(s,t,e,n,i,r,a){const o=new ml,c=new a_,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,R,U,V){const H=U.fog,O=V.geometry,X=b.isMeshStandardMaterial?U.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),B=tt&&tt.mapping===Ga?tt.image.height:null,nt=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const ht=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,St=ht!==void 0?ht.length:0;let It=0;O.morphAttributes.position!==void 0&&(It=1),O.morphAttributes.normal!==void 0&&(It=2),O.morphAttributes.color!==void 0&&(It=3);let le,ye,Xt,Z;if(nt){const jt=Nn[nt];le=jt.vertexShader,ye=jt.fragmentShader}else le=b.vertexShader,ye=b.fragmentShader,c.update(b),Xt=c.getVertexShaderID(b),Z=c.getFragmentShaderID(b);const J=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),Ft=V.isInstancedMesh===!0,yt=V.isBatchedMesh===!0,Yt=!!b.map,Ee=!!b.matcap,P=!!tt,xe=!!b.aoMap,Ot=!!b.lightMap,Rt=!!b.bumpMap,gt=!!b.normalMap,ve=!!b.displacementMap,ft=!!b.emissiveMap,Vt=!!b.metalnessMap,oe=!!b.roughnessMap,ie=b.anisotropy>0,C=b.clearcoat>0,_=b.dispersion>0,F=b.iridescence>0,$=b.sheen>0,Q=b.transmission>0,q=ie&&!!b.anisotropyMap,bt=C&&!!b.clearcoatMap,rt=C&&!!b.clearcoatNormalMap,xt=C&&!!b.clearcoatRoughnessMap,vt=F&&!!b.iridescenceMap,it=F&&!!b.iridescenceThicknessMap,ct=$&&!!b.sheenColorMap,Pt=$&&!!b.sheenRoughnessMap,k=!!b.specularMap,Y=!!b.specularColorMap,Mt=!!b.specularIntensityMap,I=Q&&!!b.transmissionMap,K=Q&&!!b.thicknessMap,at=!!b.gradientMap,pt=!!b.alphaMap,et=b.alphaTest>0,j=!!b.alphaHash,ut=!!b.extensions;let Ct=gi;b.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ct=s.toneMapping);const se={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:ye,defines:b.defines,customVertexShaderID:Xt,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:yt,batchingColor:yt&&V._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&V.instanceColor!==null,instancingMorph:Ft&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ps,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:Ee,envMap:P,envMapMode:P&&tt.mapping,envMapCubeUVHeight:B,aoMap:xe,lightMap:Ot,bumpMap:Rt,normalMap:gt,displacementMap:d&&ve,emissiveMap:ft,normalMapObjectSpace:gt&&b.normalMapType===O0,normalMapTangentSpace:gt&&b.normalMapType===ul,metalnessMap:Vt,roughnessMap:oe,anisotropy:ie,anisotropyMap:q,clearcoat:C,clearcoatMap:bt,clearcoatNormalMap:rt,clearcoatRoughnessMap:xt,dispersion:_,iridescence:F,iridescenceMap:vt,iridescenceThicknessMap:it,sheen:$,sheenColorMap:ct,sheenRoughnessMap:Pt,specularMap:k,specularColorMap:Y,specularIntensityMap:Mt,transmission:Q,transmissionMap:I,thicknessMap:K,gradientMap:at,opaque:b.transparent===!1&&b.blending===ws&&b.alphaToCoverage===!1,alphaMap:pt,alphaTest:et,alphaHash:j,combine:b.combine,mapUv:Yt&&x(b.map.channel),aoMapUv:xe&&x(b.aoMap.channel),lightMapUv:Ot&&x(b.lightMap.channel),bumpMapUv:Rt&&x(b.bumpMap.channel),normalMapUv:gt&&x(b.normalMap.channel),displacementMapUv:ve&&x(b.displacementMap.channel),emissiveMapUv:ft&&x(b.emissiveMap.channel),metalnessMapUv:Vt&&x(b.metalnessMap.channel),roughnessMapUv:oe&&x(b.roughnessMap.channel),anisotropyMapUv:q&&x(b.anisotropyMap.channel),clearcoatMapUv:bt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(b.sheenRoughnessMap.channel),specularMapUv:k&&x(b.specularMap.channel),specularColorMapUv:Y&&x(b.specularColorMap.channel),specularIntensityMapUv:Mt&&x(b.specularIntensityMap.channel),transmissionMapUv:I&&x(b.transmissionMap.channel),thicknessMapUv:K&&x(b.thicknessMap.channel),alphaMapUv:pt&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(gt||ie),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!O.attributes.uv&&(Yt||pt),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:V.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:It,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&ae.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:ft&&b.emissiveMap.isVideoTexture===!0&&ae.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===an,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&b.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(S,b),y(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const S=m[b.type];let R;if(S){const U=Nn[S];R=Rm.clone(U.uniforms)}else R=b.uniforms;return R}function T(b,S){let R;for(let U=0,V=h.length;U<V;U++){const H=h[U];if(H.cacheKey===S){R=H,++R.usedTimes;break}}return R===void 0&&(R=new s_(s,S,b,r),h.push(R)),R}function E(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:L}}function l_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function h_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Mu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,d,f,m,x,g){const p=a(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,m,x,g){const p=a(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||h_),n.length>1&&n.sort(d||Mu),i.length>1&&i.sort(d||Mu)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function u_(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new yu,s.set(n,[a])):i>=r.length?(a=new yu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function d_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new wt};break;case"SpotLight":e={position:new D,direction:new D,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function f_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let p_=0;function m_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function g_(s){const t=new d_,e=f_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const i=new D,r=new ge,a=new ge;function o(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,y=0,v=0,T=0,E=0,A=0;l.sort(m_);for(let b=0,S=l.length;b<S;b++){const R=l[b],U=R.color,V=R.intensity,H=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*V,u+=U.g*V,d+=U.b*V;else if(R.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(R.sh.coefficients[X],V);A++}else if(R.isDirectionalLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const tt=R.shadow,B=e.get(R);B.shadowIntensity=tt.intensity,B.shadowBias=tt.bias,B.shadowNormalBias=tt.normalBias,B.shadowRadius=tt.radius,B.shadowMapSize=tt.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=R.shadow.matrix,M++}n.directional[f]=X,f++}else if(R.isSpotLight){const X=t.get(R);X.position.setFromMatrixPosition(R.matrixWorld),X.color.copy(U).multiplyScalar(V),X.distance=H,X.coneCos=Math.cos(R.angle),X.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),X.decay=R.decay,n.spot[x]=X;const tt=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,tt.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=tt.matrix,R.castShadow){const B=e.get(R);B.shadowIntensity=tt.intensity,B.shadowBias=tt.bias,B.shadowNormalBias=tt.normalBias,B.shadowRadius=tt.radius,B.shadowMapSize=tt.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=O,v++}x++}else if(R.isRectAreaLight){const X=t.get(R);X.color.copy(U).multiplyScalar(V),X.halfWidth.set(R.width*.5,0,0),X.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=X,g++}else if(R.isPointLight){const X=t.get(R);if(X.color.copy(R.color).multiplyScalar(R.intensity),X.distance=R.distance,X.decay=R.decay,R.castShadow){const tt=R.shadow,B=e.get(R);B.shadowIntensity=tt.intensity,B.shadowBias=tt.bias,B.shadowNormalBias=tt.normalBias,B.shadowRadius=tt.radius,B.shadowMapSize=tt.mapSize,B.shadowCameraNear=tt.camera.near,B.shadowCameraFar=tt.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=X,m++}else if(R.isHemisphereLight){const X=t.get(R);X.skyColor.copy(R.color).multiplyScalar(V),X.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[p]=X,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==M||L.numPointShadows!==y||L.numSpotShadows!==v||L.numSpotMaps!==T||L.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,L.directionalLength=f,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=M,L.numPointShadows=y,L.numSpotShadows=v,L.numSpotMaps=T,L.numLightProbes=A,n.version=p_++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function bu(s){const t=new g_(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function x_(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new bu(s),t.set(i,[o])):r>=a.length?(o=new bu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`;function M_(s,t,e){let n=new vl;const i=new Nt,r=new Nt,a=new pe,o=new Wm({depthPacking:F0}),c=new Xm,l={},h=e.maxTextureSize,u={[vi]:an,[an]:vi,[mn]:mn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:v_,fragmentShader:__}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Pe;m.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new we(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cd;let p=this.type;this.render=function(E,A,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const V=p!==$n&&this.type===$n,H=p===$n&&this.type!==$n;for(let O=0,X=E.length;O<X;O++){const tt=E[O],B=tt.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const nt=B.getFrameExtents();if(i.multiply(nt),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/nt.x),i.x=r.x*nt.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/nt.y),i.y=r.y*nt.y,B.mapSize.y=r.y)),B.map===null||V===!0||H===!0){const St=this.type!==$n?{minFilter:on,magFilter:on}:{};B.map!==null&&B.map.dispose(),B.map=new Oi(i.x,i.y,St),B.map.texture.name=tt.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const ht=B.getViewportCount();for(let St=0;St<ht;St++){const It=B.getViewport(St);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),U.viewport(a),B.updateMatrices(tt,St),n=B.getFrustum(),v(A,L,B.camera,tt,this.type)}B.isPointLightShadow!==!0&&this.type===$n&&M(B,L),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,S,R)};function M(E,A){const L=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Oi(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,L,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,L,f,x,null)}function y(E,A,L,b){let S=null;const R=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)S=R;else if(S=L.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=S.uuid,V=A.uuid;let H=l[U];H===void 0&&(H={},l[U]=H);let O=H[V];O===void 0&&(O=S.clone(),H[V]=O,A.addEventListener("dispose",T)),S=O}if(S.visible=A.visible,S.wireframe=A.wireframe,b===$n?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=s.properties.get(S);U.light=L}return S}function v(E,A,L,b,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===$n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const V=t.update(E),H=E.material;if(Array.isArray(H)){const O=V.groups;for(let X=0,tt=O.length;X<tt;X++){const B=O[X],nt=H[B.materialIndex];if(nt&&nt.visible){const ht=y(E,nt,b,S);E.onBeforeShadow(s,E,A,L,V,ht,B),s.renderBufferDirect(L,null,V,ht,E,B),E.onAfterShadow(s,E,A,L,V,ht,B)}}}else if(H.visible){const O=y(E,H,b,S);E.onBeforeShadow(s,E,A,L,V,O,null),s.renderBufferDirect(L,null,V,O,E,null),E.onAfterShadow(s,E,A,L,V,O,null)}}const U=E.children;for(let V=0,H=U.length;V<H;V++)v(U[V],A,L,b,S)}function T(E){E.target.removeEventListener("dispose",T);for(const L in l){const b=l[L],S=E.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const y_={[ic]:sc,[rc]:cc,[ac]:lc,[As]:oc,[sc]:ic,[cc]:rc,[lc]:ac,[oc]:As};function b_(s,t){function e(){let I=!1;const K=new pe;let at=null;const pt=new pe(0,0,0,0);return{setMask:function(et){at!==et&&!I&&(s.colorMask(et,et,et,et),at=et)},setLocked:function(et){I=et},setClear:function(et,j,ut,Ct,se){se===!0&&(et*=Ct,j*=Ct,ut*=Ct),K.set(et,j,ut,Ct),pt.equals(K)===!1&&(s.clearColor(et,j,ut,Ct),pt.copy(K))},reset:function(){I=!1,at=null,pt.set(-1,0,0,0)}}}function n(){let I=!1,K=!1,at=null,pt=null,et=null;return{setReversed:function(j){if(K!==j){const ut=t.get("EXT_clip_control");j?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT),K=j;const Ct=et;et=null,this.setClear(Ct)}},getReversed:function(){return K},setTest:function(j){j?J(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(j){at!==j&&!I&&(s.depthMask(j),at=j)},setFunc:function(j){if(K&&(j=y_[j]),pt!==j){switch(j){case ic:s.depthFunc(s.NEVER);break;case sc:s.depthFunc(s.ALWAYS);break;case rc:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case ac:s.depthFunc(s.EQUAL);break;case oc:s.depthFunc(s.GEQUAL);break;case cc:s.depthFunc(s.GREATER);break;case lc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=j}},setLocked:function(j){I=j},setClear:function(j){et!==j&&(K&&(j=1-j),s.clearDepth(j),et=j)},reset:function(){I=!1,at=null,pt=null,et=null,K=!1}}}function i(){let I=!1,K=null,at=null,pt=null,et=null,j=null,ut=null,Ct=null,se=null;return{setTest:function(jt){I||(jt?J(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(jt){K!==jt&&!I&&(s.stencilMask(jt),K=jt)},setFunc:function(jt,nn,Dn){(at!==jt||pt!==nn||et!==Dn)&&(s.stencilFunc(jt,nn,Dn),at=jt,pt=nn,et=Dn)},setOp:function(jt,nn,Dn){(j!==jt||ut!==nn||Ct!==Dn)&&(s.stencilOp(jt,nn,Dn),j=jt,ut=nn,Ct=Dn)},setLocked:function(jt){I=jt},setClear:function(jt){se!==jt&&(s.clearStencil(jt),se=jt)},reset:function(){I=!1,K=null,at=null,pt=null,et=null,j=null,ut=null,Ct=null,se=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,y=null,v=null,T=null,E=null,A=new wt(0,0,0),L=0,b=!1,S=null,R=null,U=null,V=null,H=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,tt=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(B)[1]),X=tt>=1):B.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),X=tt>=2);let nt=null,ht={};const St=s.getParameter(s.SCISSOR_BOX),It=s.getParameter(s.VIEWPORT),le=new pe().fromArray(St),ye=new pe().fromArray(It);function Xt(I,K,at,pt){const et=new Uint8Array(4),j=s.createTexture();s.bindTexture(I,j),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ut=0;ut<at;ut++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,et):s.texImage2D(K+ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,et);return j}const Z={};Z[s.TEXTURE_2D]=Xt(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=Xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=Xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=Xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(s.DEPTH_TEST),a.setFunc(As),Rt(!1),gt(dh),J(s.CULL_FACE),xe(mi);function J(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function dt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Ft(I,K){return u[I]!==K?(s.bindFramebuffer(I,K),u[I]=K,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=K),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=K),!0):!1}function yt(I,K){let at=f,pt=!1;if(I){at=d.get(K),at===void 0&&(at=[],d.set(K,at));const et=I.textures;if(at.length!==et.length||at[0]!==s.COLOR_ATTACHMENT0){for(let j=0,ut=et.length;j<ut;j++)at[j]=s.COLOR_ATTACHMENT0+j;at.length=et.length,pt=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,pt=!0);pt&&s.drawBuffers(at)}function Yt(I){return m!==I?(s.useProgram(I),m=I,!0):!1}const Ee={[Di]:s.FUNC_ADD,[h0]:s.FUNC_SUBTRACT,[u0]:s.FUNC_REVERSE_SUBTRACT};Ee[d0]=s.MIN,Ee[f0]=s.MAX;const P={[p0]:s.ZERO,[m0]:s.ONE,[g0]:s.SRC_COLOR,[ec]:s.SRC_ALPHA,[b0]:s.SRC_ALPHA_SATURATE,[M0]:s.DST_COLOR,[v0]:s.DST_ALPHA,[x0]:s.ONE_MINUS_SRC_COLOR,[nc]:s.ONE_MINUS_SRC_ALPHA,[y0]:s.ONE_MINUS_DST_COLOR,[_0]:s.ONE_MINUS_DST_ALPHA,[S0]:s.CONSTANT_COLOR,[w0]:s.ONE_MINUS_CONSTANT_COLOR,[E0]:s.CONSTANT_ALPHA,[T0]:s.ONE_MINUS_CONSTANT_ALPHA};function xe(I,K,at,pt,et,j,ut,Ct,se,jt){if(I===mi){x===!0&&(dt(s.BLEND),x=!1);return}if(x===!1&&(J(s.BLEND),x=!0),I!==l0){if(I!==g||jt!==b){if((p!==Di||v!==Di)&&(s.blendEquation(s.FUNC_ADD),p=Di,v=Di),jt)switch(I){case ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fh:s.blendFunc(s.ONE,s.ONE);break;case ph:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ph:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,y=null,T=null,E=null,A.set(0,0,0),L=0,g=I,b=jt}return}et=et||K,j=j||at,ut=ut||pt,(K!==p||et!==v)&&(s.blendEquationSeparate(Ee[K],Ee[et]),p=K,v=et),(at!==M||pt!==y||j!==T||ut!==E)&&(s.blendFuncSeparate(P[at],P[pt],P[j],P[ut]),M=at,y=pt,T=j,E=ut),(Ct.equals(A)===!1||se!==L)&&(s.blendColor(Ct.r,Ct.g,Ct.b,se),A.copy(Ct),L=se),g=I,b=!1}function Ot(I,K){I.side===mn?dt(s.CULL_FACE):J(s.CULL_FACE);let at=I.side===an;K&&(at=!at),Rt(at),I.blending===ws&&I.transparent===!1?xe(mi):xe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const pt=I.stencilWrite;o.setTest(pt),pt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ft(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?J(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(I){S!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),S=I)}function gt(I){I!==a0?(J(s.CULL_FACE),I!==R&&(I===dh?s.cullFace(s.BACK):I===o0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),R=I}function ve(I){I!==U&&(X&&s.lineWidth(I),U=I)}function ft(I,K,at){I?(J(s.POLYGON_OFFSET_FILL),(V!==K||H!==at)&&(s.polygonOffset(K,at),V=K,H=at)):dt(s.POLYGON_OFFSET_FILL)}function Vt(I){I?J(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function oe(I){I===void 0&&(I=s.TEXTURE0+O-1),nt!==I&&(s.activeTexture(I),nt=I)}function ie(I,K,at){at===void 0&&(nt===null?at=s.TEXTURE0+O-1:at=nt);let pt=ht[at];pt===void 0&&(pt={type:void 0,texture:void 0},ht[at]=pt),(pt.type!==I||pt.texture!==K)&&(nt!==at&&(s.activeTexture(at),nt=at),s.bindTexture(I,K||Z[I]),pt.type=I,pt.texture=K)}function C(){const I=ht[nt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{s.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Q(){try{s.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{s.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{s.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function vt(){try{s.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function it(){try{s.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ct(I){le.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),le.copy(I))}function Pt(I){ye.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function k(I,K){let at=l.get(K);at===void 0&&(at=new WeakMap,l.set(K,at));let pt=at.get(I);pt===void 0&&(pt=s.getUniformBlockIndex(K,I.name),at.set(I,pt))}function Y(I,K){const pt=l.get(K).get(I);c.get(K)!==pt&&(s.uniformBlockBinding(K,pt,I.__bindingPointIndex),c.set(K,pt))}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ht={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,y=null,v=null,T=null,E=null,A=new wt(0,0,0),L=0,b=!1,S=null,R=null,U=null,V=null,H=null,le.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:dt,bindFramebuffer:Ft,drawBuffers:yt,useProgram:Yt,setBlending:xe,setMaterial:Ot,setFlipSided:Rt,setCullFace:gt,setLineWidth:ve,setPolygonOffset:ft,setScissorTest:Vt,activeTexture:oe,bindTexture:ie,unbindTexture:C,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:vt,texImage3D:it,updateUBOMapping:k,uniformBlockBinding:Y,texStorage2D:rt,texStorage3D:xt,texSubImage2D:$,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:bt,scissor:ct,viewport:Pt,reset:Mt}}function S_(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,_){return f?new OffscreenCanvas(C,_):ka("canvas")}function x(C,_,F){let $=1;const Q=ie(C);if((Q.width>F||Q.height>F)&&($=F/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor($*Q.width),bt=Math.floor($*Q.height);u===void 0&&(u=m(q,bt));const rt=_?m(q,bt):u;return rt.width=q,rt.height=bt,rt.getContext("2d").drawImage(C,0,0,q,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+bt+")."),rt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,_,F,$,Q=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=_;if(_===s.RED&&(F===s.FLOAT&&(q=s.R32F),F===s.HALF_FLOAT&&(q=s.R16F),F===s.UNSIGNED_BYTE&&(q=s.R8)),_===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.R8UI),F===s.UNSIGNED_SHORT&&(q=s.R16UI),F===s.UNSIGNED_INT&&(q=s.R32UI),F===s.BYTE&&(q=s.R8I),F===s.SHORT&&(q=s.R16I),F===s.INT&&(q=s.R32I)),_===s.RG&&(F===s.FLOAT&&(q=s.RG32F),F===s.HALF_FLOAT&&(q=s.RG16F),F===s.UNSIGNED_BYTE&&(q=s.RG8)),_===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RG8UI),F===s.UNSIGNED_SHORT&&(q=s.RG16UI),F===s.UNSIGNED_INT&&(q=s.RG32UI),F===s.BYTE&&(q=s.RG8I),F===s.SHORT&&(q=s.RG16I),F===s.INT&&(q=s.RG32I)),_===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGB8UI),F===s.UNSIGNED_SHORT&&(q=s.RGB16UI),F===s.UNSIGNED_INT&&(q=s.RGB32UI),F===s.BYTE&&(q=s.RGB8I),F===s.SHORT&&(q=s.RGB16I),F===s.INT&&(q=s.RGB32I)),_===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),F===s.UNSIGNED_INT&&(q=s.RGBA32UI),F===s.BYTE&&(q=s.RGBA8I),F===s.SHORT&&(q=s.RGBA16I),F===s.INT&&(q=s.RGBA32I)),_===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(q=s.R11F_G11F_B10F)),_===s.RGBA){const bt=Q?Da:ae.getTransfer($);F===s.FLOAT&&(q=s.RGBA32F),F===s.HALF_FLOAT&&(q=s.RGBA16F),F===s.UNSIGNED_BYTE&&(q=bt===de?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(C,_){let F;return C?_===null||_===Fi||_===xr?F=s.DEPTH24_STENCIL8:_===Bn?F=s.DEPTH32F_STENCIL8:_===gr&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Fi||_===xr?F=s.DEPTH_COMPONENT24:_===Bn?F=s.DEPTH_COMPONENT32F:_===gr&&(F=s.DEPTH_COMPONENT16),F}function T(C,_){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==gn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function E(C){const _=C.target;_.removeEventListener("dispose",E),L(_),_.isVideoTexture&&h.delete(_)}function A(C){const _=C.target;_.removeEventListener("dispose",A),S(_)}function L(C){const _=n.get(C);if(_.__webglInit===void 0)return;const F=C.source,$=d.get(F);if($){const Q=$[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&b(C),Object.keys($).length===0&&d.delete(F)}n.remove(C)}function b(C){const _=n.get(C);s.deleteTexture(_.__webglTexture);const F=C.source,$=d.get(F);delete $[_.__cacheKey],a.memory.textures--}function S(C){const _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let Q=0;Q<_.__webglFramebuffer[$].length;Q++)s.deleteFramebuffer(_.__webglFramebuffer[$][Q]);else s.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)s.deleteFramebuffer(_.__webglFramebuffer[$]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const F=C.textures;for(let $=0,Q=F.length;$<Q;$++){const q=n.get(F[$]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(F[$])}n.remove(C)}let R=0;function U(){R=0}function V(){const C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function H(C){const _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function O(C,_){const F=n.get(C);if(C.isVideoTexture&&Vt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,C,_);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+_)}function X(C,_){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){Z(F,C,_);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+_)}function tt(C,_){const F=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){Z(F,C,_);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+_)}function B(C,_){const F=n.get(C);if(C.version>0&&F.__version!==C.version){J(F,C,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+_)}const nt={[dc]:s.REPEAT,[ki]:s.CLAMP_TO_EDGE,[fc]:s.MIRRORED_REPEAT},ht={[on]:s.NEAREST,[z0]:s.NEAREST_MIPMAP_NEAREST,[Or]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[Qa]:s.LINEAR_MIPMAP_NEAREST,[zi]:s.LINEAR_MIPMAP_LINEAR},St={[B0]:s.NEVER,[q0]:s.ALWAYS,[H0]:s.LESS,[xd]:s.LEQUAL,[G0]:s.EQUAL,[X0]:s.GEQUAL,[V0]:s.GREATER,[W0]:s.NOTEQUAL};function It(C,_){if(_.type===Bn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===gn||_.magFilter===Qa||_.magFilter===Or||_.magFilter===zi||_.minFilter===gn||_.minFilter===Qa||_.minFilter===Or||_.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,nt[_.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,nt[_.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,nt[_.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ht[_.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ht[_.minFilter]),_.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,St[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===on||_.minFilter!==Or&&_.minFilter!==zi||_.type===Bn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function le(C,_){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",E));const $=_.source;let Q=d.get($);Q===void 0&&(Q={},d.set($,Q));const q=H(_);if(q!==C.__cacheKey){Q[q]===void 0&&(Q[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[q].usedTimes++;const bt=Q[C.__cacheKey];bt!==void 0&&(Q[C.__cacheKey].usedTimes--,bt.usedTimes===0&&b(_)),C.__cacheKey=q,C.__webglTexture=Q[q].texture}return F}function ye(C,_,F){return Math.floor(Math.floor(C/F)/_)}function Xt(C,_,F,$){const q=C.updateRanges;if(q.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,F,$,_.data);else{q.sort((it,ct)=>it.start-ct.start);let bt=0;for(let it=1;it<q.length;it++){const ct=q[bt],Pt=q[it],k=ct.start+ct.count,Y=ye(Pt.start,_.width,4),Mt=ye(ct.start,_.width,4);Pt.start<=k+1&&Y===Mt&&ye(Pt.start+Pt.count-1,_.width,4)===Y?ct.count=Math.max(ct.count,Pt.start+Pt.count-ct.start):(++bt,q[bt]=Pt)}q.length=bt+1;const rt=s.getParameter(s.UNPACK_ROW_LENGTH),xt=s.getParameter(s.UNPACK_SKIP_PIXELS),vt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let it=0,ct=q.length;it<ct;it++){const Pt=q[it],k=Math.floor(Pt.start/4),Y=Math.ceil(Pt.count/4),Mt=k%_.width,I=Math.floor(k/_.width),K=Y,at=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Mt),s.pixelStorei(s.UNPACK_SKIP_ROWS,I),e.texSubImage2D(s.TEXTURE_2D,0,Mt,I,K,at,F,$,_.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,rt),s.pixelStorei(s.UNPACK_SKIP_PIXELS,xt),s.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function Z(C,_,F){let $=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=s.TEXTURE_3D);const Q=le(C,_),q=_.source;e.bindTexture($,C.__webglTexture,s.TEXTURE0+F);const bt=n.get(q);if(q.version!==bt.__version||Q===!0){e.activeTexture(s.TEXTURE0+F);const rt=ae.getPrimaries(ae.workingColorSpace),xt=_.colorSpace===fi?null:ae.getPrimaries(_.colorSpace),vt=_.colorSpace===fi||rt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let it=x(_.image,!1,i.maxTextureSize);it=oe(_,it);const ct=r.convert(_.format,_.colorSpace),Pt=r.convert(_.type);let k=y(_.internalFormat,ct,Pt,_.colorSpace,_.isVideoTexture);It($,_);let Y;const Mt=_.mipmaps,I=_.isVideoTexture!==!0,K=bt.__version===void 0||Q===!0,at=q.dataReady,pt=T(_,it);if(_.isDepthTexture)k=v(_.format===_r,_.type),K&&(I?e.texStorage2D(s.TEXTURE_2D,1,k,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,k,it.width,it.height,0,ct,Pt,null));else if(_.isDataTexture)if(Mt.length>0){I&&K&&e.texStorage2D(s.TEXTURE_2D,pt,k,Mt[0].width,Mt[0].height);for(let et=0,j=Mt.length;et<j;et++)Y=Mt[et],I?at&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,Y.width,Y.height,ct,Pt,Y.data):e.texImage2D(s.TEXTURE_2D,et,k,Y.width,Y.height,0,ct,Pt,Y.data);_.generateMipmaps=!1}else I?(K&&e.texStorage2D(s.TEXTURE_2D,pt,k,it.width,it.height),at&&Xt(_,it,ct,Pt)):e.texImage2D(s.TEXTURE_2D,0,k,it.width,it.height,0,ct,Pt,it.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){I&&K&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,k,Mt[0].width,Mt[0].height,it.depth);for(let et=0,j=Mt.length;et<j;et++)if(Y=Mt[et],_.format!==Ln)if(ct!==null)if(I){if(at)if(_.layerUpdates.size>0){const ut=Jh(Y.width,Y.height,_.format,_.type);for(const Ct of _.layerUpdates){const se=Y.data.subarray(Ct*ut/Y.data.BYTES_PER_ELEMENT,(Ct+1)*ut/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,Ct,Y.width,Y.height,1,ct,se)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,Y.width,Y.height,it.depth,ct,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,k,Y.width,Y.height,it.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?at&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,Y.width,Y.height,it.depth,ct,Pt,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,k,Y.width,Y.height,it.depth,0,ct,Pt,Y.data)}else{I&&K&&e.texStorage2D(s.TEXTURE_2D,pt,k,Mt[0].width,Mt[0].height);for(let et=0,j=Mt.length;et<j;et++)Y=Mt[et],_.format!==Ln?ct!==null?I?at&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,et,k,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?at&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,Y.width,Y.height,ct,Pt,Y.data):e.texImage2D(s.TEXTURE_2D,et,k,Y.width,Y.height,0,ct,Pt,Y.data)}else if(_.isDataArrayTexture)if(I){if(K&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,k,it.width,it.height,it.depth),at)if(_.layerUpdates.size>0){const et=Jh(it.width,it.height,_.format,_.type);for(const j of _.layerUpdates){const ut=it.data.subarray(j*et/it.data.BYTES_PER_ELEMENT,(j+1)*et/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,ct,Pt,ut)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ct,Pt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,k,it.width,it.height,it.depth,0,ct,Pt,it.data);else if(_.isData3DTexture)I?(K&&e.texStorage3D(s.TEXTURE_3D,pt,k,it.width,it.height,it.depth),at&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ct,Pt,it.data)):e.texImage3D(s.TEXTURE_3D,0,k,it.width,it.height,it.depth,0,ct,Pt,it.data);else if(_.isFramebufferTexture){if(K)if(I)e.texStorage2D(s.TEXTURE_2D,pt,k,it.width,it.height);else{let et=it.width,j=it.height;for(let ut=0;ut<pt;ut++)e.texImage2D(s.TEXTURE_2D,ut,k,et,j,0,ct,Pt,null),et>>=1,j>>=1}}else if(Mt.length>0){if(I&&K){const et=ie(Mt[0]);e.texStorage2D(s.TEXTURE_2D,pt,k,et.width,et.height)}for(let et=0,j=Mt.length;et<j;et++)Y=Mt[et],I?at&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,ct,Pt,Y):e.texImage2D(s.TEXTURE_2D,et,k,ct,Pt,Y);_.generateMipmaps=!1}else if(I){if(K){const et=ie(it);e.texStorage2D(s.TEXTURE_2D,pt,k,et.width,et.height)}at&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,Pt,it)}else e.texImage2D(s.TEXTURE_2D,0,k,ct,Pt,it);g(_)&&p($),bt.__version=q.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function J(C,_,F){if(_.image.length!==6)return;const $=le(C,_),Q=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+F);const q=n.get(Q);if(Q.version!==q.__version||$===!0){e.activeTexture(s.TEXTURE0+F);const bt=ae.getPrimaries(ae.workingColorSpace),rt=_.colorSpace===fi?null:ae.getPrimaries(_.colorSpace),xt=_.colorSpace===fi||bt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const vt=_.isCompressedTexture||_.image[0].isCompressedTexture,it=_.image[0]&&_.image[0].isDataTexture,ct=[];for(let j=0;j<6;j++)!vt&&!it?ct[j]=x(_.image[j],!0,i.maxCubemapSize):ct[j]=it?_.image[j].image:_.image[j],ct[j]=oe(_,ct[j]);const Pt=ct[0],k=r.convert(_.format,_.colorSpace),Y=r.convert(_.type),Mt=y(_.internalFormat,k,Y,_.colorSpace),I=_.isVideoTexture!==!0,K=q.__version===void 0||$===!0,at=Q.dataReady;let pt=T(_,Pt);It(s.TEXTURE_CUBE_MAP,_);let et;if(vt){I&&K&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Mt,Pt.width,Pt.height);for(let j=0;j<6;j++){et=ct[j].mipmaps;for(let ut=0;ut<et.length;ut++){const Ct=et[ut];_.format!==Ln?k!==null?I?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,0,0,Ct.width,Ct.height,k,Ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,Mt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,0,0,Ct.width,Ct.height,k,Y,Ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut,Mt,Ct.width,Ct.height,0,k,Y,Ct.data)}}}else{if(et=_.mipmaps,I&&K){et.length>0&&pt++;const j=ie(ct[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Mt,j.width,j.height)}for(let j=0;j<6;j++)if(it){I?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ct[j].width,ct[j].height,k,Y,ct[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Mt,ct[j].width,ct[j].height,0,k,Y,ct[j].data);for(let ut=0;ut<et.length;ut++){const se=et[ut].image[j].image;I?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,0,0,se.width,se.height,k,Y,se.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,Mt,se.width,se.height,0,k,Y,se.data)}}else{I?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,k,Y,ct[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Mt,k,Y,ct[j]);for(let ut=0;ut<et.length;ut++){const Ct=et[ut];I?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,0,0,k,Y,Ct.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,ut+1,Mt,k,Y,Ct.image[j])}}}g(_)&&p(s.TEXTURE_CUBE_MAP),q.__version=Q.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function dt(C,_,F,$,Q,q){const bt=r.convert(F.format,F.colorSpace),rt=r.convert(F.type),xt=y(F.internalFormat,bt,rt,F.colorSpace),vt=n.get(_),it=n.get(F);if(it.__renderTarget=_,!vt.__hasExternalTextures){const ct=Math.max(1,_.width>>q),Pt=Math.max(1,_.height>>q);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,xt,ct,Pt,_.depth,0,bt,rt,null):e.texImage2D(Q,q,xt,ct,Pt,0,bt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ft(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Q,it.__webglTexture,0,ve(_)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Q,it.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(C,_,F){if(s.bindRenderbuffer(s.RENDERBUFFER,C),_.depthBuffer){const $=_.depthTexture,Q=$&&$.isDepthTexture?$.type:null,q=v(_.stencilBuffer,Q),bt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=ve(_);ft(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,q,_.width,_.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,q,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,q,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,C)}else{const $=_.textures;for(let Q=0;Q<$.length;Q++){const q=$[Q],bt=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),xt=y(q.internalFormat,bt,rt,q.colorSpace),vt=ve(_);F&&ft(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,xt,_.width,_.height):ft(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,xt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,xt,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(_.depthTexture);$.__renderTarget=_,(!$.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),O(_.depthTexture,0);const Q=$.__webglTexture,q=ve(_);if(_.depthTexture.format===vr)ft(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(_.depthTexture.format===_r)ft(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Yt(C){const _=n.get(C),F=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),$){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=$}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const $=C.texture.mipmaps;$&&$.length>0?yt(_.__webglFramebuffer[0],C):yt(_.__webglFramebuffer,C)}else if(F){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]===void 0)_.__webglDepthbuffer[$]=s.createRenderbuffer(),Ft(_.__webglDepthbuffer[$],C,!1);else{const Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}else{const $=C.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),Ft(_.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(C,_,F){const $=n.get(C);_!==void 0&&dt($.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Yt(C)}function P(C){const _=C.texture,F=n.get(C),$=n.get(_);C.addEventListener("dispose",A);const Q=C.textures,q=C.isWebGLCubeRenderTarget===!0,bt=Q.length>1;if(bt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=_.version,a.memory.textures++),q){F.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[rt]=[];for(let xt=0;xt<_.mipmaps.length;xt++)F.__webglFramebuffer[rt][xt]=s.createFramebuffer()}else F.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let rt=0;rt<_.mipmaps.length;rt++)F.__webglFramebuffer[rt]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(bt)for(let rt=0,xt=Q.length;rt<xt;rt++){const vt=n.get(Q[rt]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ft(C)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){const xt=Q[rt];F.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[rt]);const vt=r.convert(xt.format,xt.colorSpace),it=r.convert(xt.type),ct=y(xt.internalFormat,vt,it,xt.colorSpace,C.isXRRenderTarget===!0),Pt=ve(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,ct,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,F.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Ft(F.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),It(s.TEXTURE_CUBE_MAP,_);for(let rt=0;rt<6;rt++)if(_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)dt(F.__webglFramebuffer[rt][xt],C,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt);else dt(F.__webglFramebuffer[rt],C,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);g(_)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let rt=0,xt=Q.length;rt<xt;rt++){const vt=Q[rt],it=n.get(vt);let ct=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,it.__webglTexture),It(ct,vt),dt(F.__webglFramebuffer,C,vt,s.COLOR_ATTACHMENT0+rt,ct,0),g(vt)&&p(ct)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(rt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,$.__webglTexture),It(rt,_),_.mipmaps&&_.mipmaps.length>0)for(let xt=0;xt<_.mipmaps.length;xt++)dt(F.__webglFramebuffer[xt],C,_,s.COLOR_ATTACHMENT0,rt,xt);else dt(F.__webglFramebuffer,C,_,s.COLOR_ATTACHMENT0,rt,0);g(_)&&p(rt),e.unbindTexture()}C.depthBuffer&&Yt(C)}function xe(C){const _=C.textures;for(let F=0,$=_.length;F<$;F++){const Q=_[F];if(g(Q)){const q=M(C),bt=n.get(Q).__webglTexture;e.bindTexture(q,bt),p(q),e.unbindTexture()}}}const Ot=[],Rt=[];function gt(C){if(C.samples>0){if(ft(C)===!1){const _=C.textures,F=C.width,$=C.height;let Q=s.COLOR_BUFFER_BIT;const q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(C),rt=_.length>1;if(rt)for(let vt=0;vt<_.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const xt=C.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<_.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const it=n.get(_[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,F,$,0,0,F,$,Q,s.NEAREST),c===!0&&(Ot.length=0,Rt.length=0,Ot.push(s.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ot.push(q),Rt.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Rt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let vt=0;vt<_.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);const it=n.get(_[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,it,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const _=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function ve(C){return Math.min(i.maxSamples,C.samples)}function ft(C){const _=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Vt(C){const _=a.render.frame;h.get(C)!==_&&(h.set(C,_),C.update())}function oe(C,_){const F=C.colorSpace,$=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==Ps&&F!==fi&&(ae.getTransfer(F)===de?($!==Ln||Q!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function ie(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=X,this.setTexture3D=tt,this.setTextureCube=B,this.rebindTextures=Ee,this.setupRenderTarget=P,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ft}function w_(s,t){function e(n,i=fi){let r;const a=ae.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===al)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ol)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===fd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return s.BYTE;if(n===ud)return s.SHORT;if(n===gr)return s.UNSIGNED_SHORT;if(n===rl)return s.INT;if(n===Fi)return s.UNSIGNED_INT;if(n===Bn)return s.FLOAT;if(n===wr)return s.HALF_FLOAT;if(n===pd)return s.ALPHA;if(n===md)return s.RGB;if(n===Ln)return s.RGBA;if(n===vr)return s.DEPTH_COMPONENT;if(n===_r)return s.DEPTH_STENCIL;if(n===Er)return s.RED;if(n===cl)return s.RED_INTEGER;if(n===gd)return s.RG;if(n===ll)return s.RG_INTEGER;if(n===hl)return s.RGBA_INTEGER;if(n===wa||n===Ea||n===Ta||n===Aa)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===_c||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===_c)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Cc||n===Rc||n===Pc||n===Lc||n===Ic||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ec)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ac)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ic)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===zc||n===Nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`;class A_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Pd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ln({vertexShader:E_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C_ extends Us{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",g=new A_,p={},M=e.getContextAttributes();let y=null,v=null;const T=[],E=[],A=new Nt;let L=null;const b=new bn;b.viewport=new pe;const S=new bn;S.viewport=new pe;const R=[b,S],U=new jm;let V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let J=T[Z];return J===void 0&&(J=new yo,T[Z]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Z){let J=T[Z];return J===void 0&&(J=new yo,T[Z]=J),J.getGripSpace()},this.getHand=function(Z){let J=T[Z];return J===void 0&&(J=new yo,T[Z]=J),J.getHandSpace()};function O(Z){const J=E.indexOf(Z.inputSource);if(J===-1)return;const dt=T[J];dt!==void 0&&(dt.update(Z.inputSource,Z.frame,l||a),dt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<T.length;Z++){const J=E[Z];J!==null&&(E[Z]=null,T[Z].disconnect(J))}V=null,H=null,g.reset();for(const Z in p)delete p[Z];t.setRenderTarget(y),f=null,d=null,u=null,i=null,v=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",X),i.addEventListener("inputsourceschange",tt),M.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Ft=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=M.stencil?_r:vr,Ft=M.stencil?xr:Fi);const Yt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Oi(d.textureWidth,d.textureHeight,{format:Ln,type:Gn,depthTexture:new Rd(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const dt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,dt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Oi(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(Z){for(let J=0;J<Z.removed.length;J++){const dt=Z.removed[J],Ft=E.indexOf(dt);Ft>=0&&(E[Ft]=null,T[Ft].disconnect(dt))}for(let J=0;J<Z.added.length;J++){const dt=Z.added[J];let Ft=E.indexOf(dt);if(Ft===-1){for(let Yt=0;Yt<T.length;Yt++)if(Yt>=E.length){E.push(dt),Ft=Yt;break}else if(E[Yt]===null){E[Yt]=dt,Ft=Yt;break}if(Ft===-1)break}const yt=T[Ft];yt&&yt.connect(dt)}}const B=new D,nt=new D;function ht(Z,J,dt){B.setFromMatrixPosition(J.matrixWorld),nt.setFromMatrixPosition(dt.matrixWorld);const Ft=B.distanceTo(nt),yt=J.projectionMatrix.elements,Yt=dt.projectionMatrix.elements,Ee=yt[14]/(yt[10]-1),P=yt[14]/(yt[10]+1),xe=(yt[9]+1)/yt[5],Ot=(yt[9]-1)/yt[5],Rt=(yt[8]-1)/yt[0],gt=(Yt[8]+1)/Yt[0],ve=Ee*Rt,ft=Ee*gt,Vt=Ft/(-Rt+gt),oe=Vt*-Rt;if(J.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(oe),Z.translateZ(Vt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),yt[10]===-1)Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const ie=Ee+Vt,C=P+Vt,_=ve-oe,F=ft+(Ft-oe),$=xe*P/C*ie,Q=Ot*P/C*ie;Z.projectionMatrix.makePerspective(_,F,$,Q,ie,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function St(Z,J){J===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(J.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let J=Z.near,dt=Z.far;g.texture!==null&&(g.depthNear>0&&(J=g.depthNear),g.depthFar>0&&(dt=g.depthFar)),U.near=S.near=b.near=J,U.far=S.far=b.far=dt,(V!==U.near||H!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,H=U.far),U.layers.mask=Z.layers.mask|6,b.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const Ft=Z.parent,yt=U.cameras;St(U,Ft);for(let Yt=0;Yt<yt.length;Yt++)St(yt[Yt],Ft);yt.length===2?ht(U,b,S):U.projectionMatrix.copy(b.projectionMatrix),It(Z,U,Ft)};function It(Z,J,dt){dt===null?Z.matrix.copy(J.matrixWorld):(Z.matrix.copy(dt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(J.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(J.projectionMatrix),Z.projectionMatrixInverse.copy(J.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Mr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Z){return p[Z]};let le=null;function ye(Z,J){if(h=J.getViewerPose(l||a),m=J,h!==null){const dt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ft=!1;dt.length!==U.cameras.length&&(U.cameras.length=0,Ft=!0);for(let P=0;P<dt.length;P++){const xe=dt[P];let Ot=null;if(f!==null)Ot=f.getViewport(xe);else{const gt=u.getViewSubImage(d,xe);Ot=gt.viewport,P===0&&(t.setRenderTargetTextures(v,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(v))}let Rt=R[P];Rt===void 0&&(Rt=new bn,Rt.layers.enable(P),Rt.viewport=new pe,R[P]=Rt),Rt.matrix.fromArray(xe.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(xe.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),P===0&&(U.matrix.copy(Rt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ft===!0&&U.cameras.push(Rt)}const yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const P=u.getDepthInformation(dt[0]);P&&P.isValid&&P.texture&&g.init(P,i.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<dt.length;P++){const xe=dt[P].camera;if(xe){let Ot=p[xe];Ot||(Ot=new Pd,p[xe]=Ot);const Rt=u.getCameraImage(xe);Ot.sourceTexture=Rt}}}}for(let dt=0;dt<T.length;dt++){const Ft=E[dt],yt=T[dt];Ft!==null&&yt!==void 0&&yt.update(Ft,J,l||a)}le&&le(Z,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const Xt=new kd;Xt.setAnimationLoop(ye),this.setAnimationLoop=function(Z){le=Z},this.dispose=function(){}}}const Ai=new In,R_=new ge;function P_(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Sd(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,M,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===an&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===an&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),y=M.envMap,v=M.envMapRotation;y&&(g.envMap.value=y,Ai.copy(v),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),g.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(Ai)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function L_(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){const v=y.program;n.uniformBlockBinding(M,v)}function l(M,y){let v=i[M.id];v===void 0&&(m(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",g));const T=y.program;n.updateUBOMapping(M,T);const E=t.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){const y=u();M.__bindingPointIndex=y;const v=s.createBuffer(),T=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const y=i[M.id],v=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){const L=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,S=L.length;b<S;b++){const R=L[b];if(f(R,E,b,T)===!0){const U=R.__offset,V=Array.isArray(R.value)?R.value:[R.value];let H=0;for(let O=0;O<V.length;O++){const X=V[O],tt=x(X);typeof X=="number"||typeof X=="boolean"?(R.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,U+H,R.__data)):X.isMatrix3?(R.__data[0]=X.elements[0],R.__data[1]=X.elements[1],R.__data[2]=X.elements[2],R.__data[3]=0,R.__data[4]=X.elements[3],R.__data[5]=X.elements[4],R.__data[6]=X.elements[5],R.__data[7]=0,R.__data[8]=X.elements[6],R.__data[9]=X.elements[7],R.__data[10]=X.elements[8],R.__data[11]=0):(X.toArray(R.__data,H),H+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,y,v,T){const E=M.value,A=y+"_"+v;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{const L=T[A];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return T[A]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function m(M){const y=M.uniforms;let v=0;const T=16;for(let A=0,L=y.length;A<L;A++){const b=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,R=b.length;S<R;S++){const U=b[S],V=Array.isArray(U.value)?U.value:[U.value];for(let H=0,O=V.length;H<O;H++){const X=V[H],tt=x(X),B=v%T,nt=B%tt.boundary,ht=B+nt;v+=nt,ht!==0&&T-ht<tt.storage&&(v+=T-ht),U.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=tt.storage}}}const E=v%T;return E>0&&(v+=T-E),M.__size=v,M.__cache={},this}function x(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){const y=M.target;y.removeEventListener("dispose",g);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class I_{constructor(t={}){const{canvas:e=lm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=qe;let E=0,A=0,L=null,b=-1,S=null;const R=new pe,U=new pe;let V=null;const H=new wt(0);let O=0,X=e.width,tt=e.height,B=1,nt=null,ht=null;const St=new pe(0,0,X,tt),It=new pe(0,0,X,tt);let le=!1;const ye=new vl;let Xt=!1,Z=!1;const J=new ge,dt=new D,Ft=new pe,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Ee(){return L===null?B:1}let P=n;function xe(w,z){return e.getContext(w,z)}try{const w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${il}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",et,!1),P===null){const z="webgl2";if(P=xe(z,w),P===null)throw xe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Ot,Rt,gt,ve,ft,Vt,oe,ie,C,_,F,$,Q,q,bt,rt,xt,vt,it,ct,Pt,k,Y,Mt;function I(){Ot=new Gx(P),Ot.init(),k=new w_(P,Ot),Rt=new kx(P,Ot,t,k),gt=new b_(P,Ot),Rt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),ve=new Xx(P),ft=new l_,Vt=new S_(P,Ot,gt,ft,Rt,k,ve),oe=new Nx(v),ie=new Hx(v),C=new Km(P),Y=new Dx(P,C),_=new Vx(P,C,ve,Y),F=new Yx(P,_,C,ve),it=new qx(P,Rt,Vt),rt=new zx(ft),$=new c_(v,oe,ie,Ot,Rt,Y,rt),Q=new P_(v,ft),q=new u_,bt=new x_(Ot),vt=new Ix(v,oe,ie,gt,F,f,c),xt=new M_(v,F,Rt),Mt=new L_(P,ve,Rt,gt),ct=new Ux(P,Ot,ve),Pt=new Wx(P,Ot,ve),ve.programs=$.programs,v.capabilities=Rt,v.extensions=Ot,v.properties=ft,v.renderLists=q,v.shadowMap=xt,v.state=gt,v.info=ve}I();const K=new C_(v,P);this.xr=K,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=Ot.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ot.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(X,tt,!1))},this.getSize=function(w){return w.set(X,tt)},this.setSize=function(w,z,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=w,tt=z,e.width=Math.floor(w*B),e.height=Math.floor(z*B),G===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(X*B,tt*B).floor()},this.setDrawingBufferSize=function(w,z,G){X=w,tt=z,B=G,e.width=Math.floor(w*G),e.height=Math.floor(z*G),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(St)},this.setViewport=function(w,z,G,W){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,z,G,W),gt.viewport(R.copy(St).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,z,G,W){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,z,G,W),gt.scissor(U.copy(It).multiplyScalar(B).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(w){gt.setScissorTest(le=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,G=!0){let W=0;if(w){let N=!1;if(L!==null){const st=L.texture.format;N=st===hl||st===ll||st===cl}if(N){const st=L.texture.type,lt=st===Gn||st===Fi||st===gr||st===xr||st===al||st===ol,_t=vt.getClearColor(),mt=vt.getClearAlpha(),kt=_t.r,Bt=_t.g,Tt=_t.b;lt?(m[0]=kt,m[1]=Bt,m[2]=Tt,m[3]=mt,P.clearBufferuiv(P.COLOR,0,m)):(x[0]=kt,x[1]=Bt,x[2]=Tt,x[3]=mt,P.clearBufferiv(P.COLOR,0,x))}else W|=P.COLOR_BUFFER_BIT}z&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",et,!1),vt.dispose(),q.dispose(),bt.dispose(),ft.dispose(),oe.dispose(),ie.dispose(),F.dispose(),Y.dispose(),Mt.dispose(),$.dispose(),K.dispose(),K.removeEventListener("sessionstart",Dn),K.removeEventListener("sessionend",Sl),Mi.stop()};function at(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=ve.autoReset,z=xt.enabled,G=xt.autoUpdate,W=xt.needsUpdate,N=xt.type;I(),ve.autoReset=w,xt.enabled=z,xt.autoUpdate=G,xt.needsUpdate=W,xt.type=N}function et(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){const z=w.target;z.removeEventListener("dispose",j),ut(z)}function ut(w){Ct(w),ft.remove(w)}function Ct(w){const z=ft.get(w).programs;z!==void 0&&(z.forEach(function(G){$.releaseProgram(G)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,G,W,N,st){z===null&&(z=yt);const lt=N.isMesh&&N.matrixWorld.determinant()<0,_t=Qd(w,z,G,W,N);gt.setMaterial(W,lt);let mt=G.index,kt=1;if(W.wireframe===!0){if(mt=_.getWireframeAttribute(G),mt===void 0)return;kt=2}const Bt=G.drawRange,Tt=G.attributes.position;let Kt=Bt.start*kt,ue=(Bt.start+Bt.count)*kt;st!==null&&(Kt=Math.max(Kt,st.start*kt),ue=Math.min(ue,(st.start+st.count)*kt)),mt!==null?(Kt=Math.max(Kt,0),ue=Math.min(ue,mt.count)):Tt!=null&&(Kt=Math.max(Kt,0),ue=Math.min(ue,Tt.count));const Re=ue-Kt;if(Re<0||Re===1/0)return;Y.setup(N,W,_t,G,mt);let Se,_e=ct;if(mt!==null&&(Se=C.get(mt),_e=Pt,_e.setIndex(Se)),N.isMesh)W.wireframe===!0?(gt.setLineWidth(W.wireframeLinewidth*Ee()),_e.setMode(P.LINES)):_e.setMode(P.TRIANGLES);else if(N.isLine){let Lt=W.linewidth;Lt===void 0&&(Lt=1),gt.setLineWidth(Lt*Ee()),N.isLineSegments?_e.setMode(P.LINES):N.isLineLoop?_e.setMode(P.LINE_LOOP):_e.setMode(P.LINE_STRIP)}else N.isPoints?_e.setMode(P.POINTS):N.isSprite&&_e.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))_e.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Lt=N._multiDrawStarts,Te=N._multiDrawCounts,re=N._multiDrawCount,hn=mt?C.get(mt).bytesPerElement:1,Gi=ft.get(W).currentProgram.getUniforms();for(let un=0;un<re;un++)Gi.setValue(P,"_gl_DrawID",un),_e.render(Lt[un]/hn,Te[un])}else if(N.isInstancedMesh)_e.renderInstances(Kt,Re,N.count);else if(G.isInstancedBufferGeometry){const Lt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Te=Math.min(G.instanceCount,Lt);_e.renderInstances(Kt,Re,Te)}else _e.render(Kt,Re)};function se(w,z,G){w.transparent===!0&&w.side===mn&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,Pr(w,z,G),w.side=vi,w.needsUpdate=!0,Pr(w,z,G),w.side=mn):Pr(w,z,G)}this.compile=function(w,z,G=null){G===null&&(G=w),p=bt.get(G),p.init(z),y.push(p),G.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==G&&w.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const W=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const st=N.material;if(st)if(Array.isArray(st))for(let lt=0;lt<st.length;lt++){const _t=st[lt];se(_t,G,N),W.add(_t)}else se(st,G,N),W.add(st)}),p=y.pop(),W},this.compileAsync=function(w,z,G=null){const W=this.compile(w,z,G);return new Promise(N=>{function st(){if(W.forEach(function(lt){ft.get(lt).currentProgram.isReady()&&W.delete(lt)}),W.size===0){N(w);return}setTimeout(st,10)}Ot.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let jt=null;function nn(w){jt&&jt(w)}function Dn(){Mi.stop()}function Sl(){Mi.start()}const Mi=new kd;Mi.setAnimationLoop(nn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(w){jt=w,K.setAnimationLoop(w),w===null?Mi.stop():Mi.start()},K.addEventListener("sessionstart",Dn),K.addEventListener("sessionend",Sl),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(z),z=K.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,z,L),p=bt.get(w,y.length),p.init(z),y.push(p),J.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ye.setFromProjectionMatrix(J,Hn,z.reversedDepth),Z=this.localClippingEnabled,Xt=rt.init(this.clippingPlanes,Z),g=q.get(w,M.length),g.init(),M.push(g),K.enabled===!0&&K.isPresenting===!0){const st=v.xr.getDepthSensingMesh();st!==null&&Ya(st,z,-1/0,v.sortObjects)}Ya(w,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(nt,ht),Yt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Yt&&vt.addToRenderList(g,w),this.info.render.frame++,Xt===!0&&rt.beginShadows();const G=p.state.shadowsArray;xt.render(G,w,z),Xt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,N=g.transmissive;if(p.setupLights(),z.isArrayCamera){const st=z.cameras;if(N.length>0)for(let lt=0,_t=st.length;lt<_t;lt++){const mt=st[lt];El(W,N,w,mt)}Yt&&vt.render(w);for(let lt=0,_t=st.length;lt<_t;lt++){const mt=st[lt];wl(g,w,mt,mt.viewport)}}else N.length>0&&El(W,N,w,z),Yt&&vt.render(w),wl(g,w,z);L!==null&&A===0&&(Vt.updateMultisampleRenderTarget(L),Vt.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(v,w,z),Y.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Xt===!0&&rt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ya(w,z,G,W){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ye.intersectsSprite(w)){W&&Ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);const lt=F.update(w),_t=w.material;_t.visible&&g.push(w,lt,_t,G,Ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ye.intersectsObject(w))){const lt=F.update(w),_t=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ft.copy(w.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ft.copy(lt.boundingSphere.center)),Ft.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(_t)){const mt=lt.groups;for(let kt=0,Bt=mt.length;kt<Bt;kt++){const Tt=mt[kt],Kt=_t[Tt.materialIndex];Kt&&Kt.visible&&g.push(w,lt,Kt,G,Ft.z,Tt)}}else _t.visible&&g.push(w,lt,_t,G,Ft.z,null)}}const st=w.children;for(let lt=0,_t=st.length;lt<_t;lt++)Ya(st[lt],z,G,W)}function wl(w,z,G,W){const N=w.opaque,st=w.transmissive,lt=w.transparent;p.setupLightsView(G),Xt===!0&&rt.setGlobalState(v.clippingPlanes,G),W&&gt.viewport(R.copy(W)),N.length>0&&Rr(N,z,G),st.length>0&&Rr(st,z,G),lt.length>0&&Rr(lt,z,G),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function El(w,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Oi(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?wr:Gn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const st=p.state.transmissionRenderTarget[W.id],lt=W.viewport||R;st.setSize(lt.z*v.transmissionResolutionScale,lt.w*v.transmissionResolutionScale);const _t=v.getRenderTarget(),mt=v.getActiveCubeFace(),kt=v.getActiveMipmapLevel();v.setRenderTarget(st),v.getClearColor(H),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),Yt&&vt.render(G);const Bt=v.toneMapping;v.toneMapping=gi;const Tt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Xt===!0&&rt.setGlobalState(v.clippingPlanes,W),Rr(w,G,W),Vt.updateMultisampleRenderTarget(st),Vt.updateRenderTargetMipmap(st),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ue=0,Re=z.length;ue<Re;ue++){const Se=z[ue],_e=Se.object,Lt=Se.geometry,Te=Se.material,re=Se.group;if(Te.side===mn&&_e.layers.test(W.layers)){const hn=Te.side;Te.side=an,Te.needsUpdate=!0,Tl(_e,G,W,Lt,Te,re),Te.side=hn,Te.needsUpdate=!0,Kt=!0}}Kt===!0&&(Vt.updateMultisampleRenderTarget(st),Vt.updateRenderTargetMipmap(st))}v.setRenderTarget(_t,mt,kt),v.setClearColor(H,O),Tt!==void 0&&(W.viewport=Tt),v.toneMapping=Bt}function Rr(w,z,G){const W=z.isScene===!0?z.overrideMaterial:null;for(let N=0,st=w.length;N<st;N++){const lt=w[N],_t=lt.object,mt=lt.geometry,kt=lt.group;let Bt=lt.material;Bt.allowOverride===!0&&W!==null&&(Bt=W),_t.layers.test(G.layers)&&Tl(_t,z,G,mt,Bt,kt)}}function Tl(w,z,G,W,N,st){w.onBeforeRender(v,z,G,W,N,st),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(v,z,G,W,w,st),N.transparent===!0&&N.side===mn&&N.forceSinglePass===!1?(N.side=an,N.needsUpdate=!0,v.renderBufferDirect(G,z,W,N,w,st),N.side=vi,N.needsUpdate=!0,v.renderBufferDirect(G,z,W,N,w,st),N.side=mn):v.renderBufferDirect(G,z,W,N,w,st),w.onAfterRender(v,z,G,W,N,st)}function Pr(w,z,G){z.isScene!==!0&&(z=yt);const W=ft.get(w),N=p.state.lights,st=p.state.shadowsArray,lt=N.state.version,_t=$.getParameters(w,N.state,st,z,G),mt=$.getProgramCacheKey(_t);let kt=W.programs;W.environment=w.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(w.isMeshStandardMaterial?ie:oe).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",j),kt=new Map,W.programs=kt);let Bt=kt.get(mt);if(Bt!==void 0){if(W.currentProgram===Bt&&W.lightsStateVersion===lt)return Cl(w,_t),Bt}else _t.uniforms=$.getUniforms(w),w.onBeforeCompile(_t,v),Bt=$.acquireProgram(_t,mt),kt.set(mt,Bt),W.uniforms=_t.uniforms;const Tt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Tt.clippingPlanes=rt.uniform),Cl(w,_t),W.needsLights=ef(w),W.lightsStateVersion=lt,W.needsLights&&(Tt.ambientLightColor.value=N.state.ambient,Tt.lightProbe.value=N.state.probe,Tt.directionalLights.value=N.state.directional,Tt.directionalLightShadows.value=N.state.directionalShadow,Tt.spotLights.value=N.state.spot,Tt.spotLightShadows.value=N.state.spotShadow,Tt.rectAreaLights.value=N.state.rectArea,Tt.ltc_1.value=N.state.rectAreaLTC1,Tt.ltc_2.value=N.state.rectAreaLTC2,Tt.pointLights.value=N.state.point,Tt.pointLightShadows.value=N.state.pointShadow,Tt.hemisphereLights.value=N.state.hemi,Tt.directionalShadowMap.value=N.state.directionalShadowMap,Tt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Tt.spotShadowMap.value=N.state.spotShadowMap,Tt.spotLightMatrix.value=N.state.spotLightMatrix,Tt.spotLightMap.value=N.state.spotLightMap,Tt.pointShadowMap.value=N.state.pointShadowMap,Tt.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=Bt,W.uniformsList=null,Bt}function Al(w){if(w.uniformsList===null){const z=w.currentProgram.getUniforms();w.uniformsList=Ra.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Cl(w,z){const G=ft.get(w);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function Qd(w,z,G,W,N){z.isScene!==!0&&(z=yt),Vt.resetTextureUnits();const st=z.fog,lt=W.isMeshStandardMaterial?z.environment:null,_t=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ps,mt=(W.isMeshStandardMaterial?ie:oe).get(W.envMap||lt),kt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Bt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color;let Re=gi;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Re=v.toneMapping);const Se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_e=Se!==void 0?Se.length:0,Lt=ft.get(W),Te=p.state.lights;if(Xt===!0&&(Z===!0||w!==S)){const $e=w===S&&W.id===b;rt.setState(W,w,$e)}let re=!1;W.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Te.state.version||Lt.outputColorSpace!==_t||N.isBatchedMesh&&Lt.batching===!1||!N.isBatchedMesh&&Lt.batching===!0||N.isBatchedMesh&&Lt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Lt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Lt.instancing===!1||!N.isInstancedMesh&&Lt.instancing===!0||N.isSkinnedMesh&&Lt.skinning===!1||!N.isSkinnedMesh&&Lt.skinning===!0||N.isInstancedMesh&&Lt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Lt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Lt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Lt.instancingMorph===!1&&N.morphTexture!==null||Lt.envMap!==mt||W.fog===!0&&Lt.fog!==st||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==kt||Lt.vertexTangents!==Bt||Lt.morphTargets!==Tt||Lt.morphNormals!==Kt||Lt.morphColors!==ue||Lt.toneMapping!==Re||Lt.morphTargetsCount!==_e)&&(re=!0):(re=!0,Lt.__version=W.version);let hn=Lt.currentProgram;re===!0&&(hn=Pr(W,z,N));let Gi=!1,un=!1,Os=!1;const Ae=hn.getUniforms(),_n=Lt.uniforms;if(gt.useProgram(hn.program)&&(Gi=!0,un=!0,Os=!0),W.id!==b&&(b=W.id,un=!0),Gi||S!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ae.setValue(P,"projectionMatrix",w.projectionMatrix),Ae.setValue(P,"viewMatrix",w.matrixWorldInverse);const sn=Ae.map.cameraPosition;sn!==void 0&&sn.setValue(P,dt.setFromMatrixPosition(w.matrixWorld)),Rt.logarithmicDepthBuffer&&Ae.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ae.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,un=!0,Os=!0)}if(N.isSkinnedMesh){Ae.setOptional(P,N,"bindMatrix"),Ae.setOptional(P,N,"bindMatrixInverse");const $e=N.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ae.setValue(P,"boneTexture",$e.boneTexture,Vt))}N.isBatchedMesh&&(Ae.setOptional(P,N,"batchingTexture"),Ae.setValue(P,"batchingTexture",N._matricesTexture,Vt),Ae.setOptional(P,N,"batchingIdTexture"),Ae.setValue(P,"batchingIdTexture",N._indirectTexture,Vt),Ae.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&Ae.setValue(P,"batchingColorTexture",N._colorsTexture,Vt));const Mn=G.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&it.update(N,G,hn),(un||Lt.receiveShadow!==N.receiveShadow)&&(Lt.receiveShadow=N.receiveShadow,Ae.setValue(P,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(_n.envMap.value=mt,_n.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(_n.envMapIntensity.value=z.environmentIntensity),un&&(Ae.setValue(P,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&tf(_n,Os),st&&W.fog===!0&&Q.refreshFogUniforms(_n,st),Q.refreshMaterialUniforms(_n,W,B,tt,p.state.transmissionRenderTarget[w.id]),Ra.upload(P,Al(Lt),_n,Vt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ra.upload(P,Al(Lt),_n,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ae.setValue(P,"center",N.center),Ae.setValue(P,"modelViewMatrix",N.modelViewMatrix),Ae.setValue(P,"normalMatrix",N.normalMatrix),Ae.setValue(P,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const $e=W.uniformsGroups;for(let sn=0,ja=$e.length;sn<ja;sn++){const yi=$e[sn];Mt.update(yi,hn),Mt.bind(yi,hn)}}return hn}function tf(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function ef(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,z,G){const W=ft.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ft.get(w.texture).__webglTexture=z,ft.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){const G=ft.get(w);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};const nf=P.createFramebuffer();this.setRenderTarget=function(w,z=0,G=0){L=w,E=z,A=G;let W=!0,N=null,st=!1,lt=!1;if(w){const mt=ft.get(w);if(mt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Vt.rebindTextures(w,ft.get(w.texture).__webglTexture,ft.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Tt=w.depthTexture;if(mt.__boundDepthTexture!==Tt){if(Tt!==null&&ft.has(Tt)&&(w.width!==Tt.image.width||w.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(w)}}const kt=w.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(lt=!0);const Bt=ft.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Bt[z])?N=Bt[z][G]:N=Bt[z],st=!0):w.samples>0&&Vt.useMultisampledRTT(w)===!1?N=ft.get(w).__webglMultisampledFramebuffer:Array.isArray(Bt)?N=Bt[G]:N=Bt,R.copy(w.viewport),U.copy(w.scissor),V=w.scissorTest}else R.copy(St).multiplyScalar(B).floor(),U.copy(It).multiplyScalar(B).floor(),V=le;if(G!==0&&(N=nf),gt.bindFramebuffer(P.FRAMEBUFFER,N)&&W&&gt.drawBuffers(w,N),gt.viewport(R),gt.scissor(U),gt.setScissorTest(V),st){const mt=ft.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,mt.__webglTexture,G)}else if(lt){const mt=z;for(let kt=0;kt<w.textures.length;kt++){const Bt=ft.get(w.textures[kt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+kt,Bt.__webglTexture,G,mt)}}else if(w!==null&&G!==0){const mt=ft.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,mt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(w,z,G,W,N,st,lt,_t=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){gt.bindFramebuffer(P.FRAMEBUFFER,mt);try{const kt=w.textures[_t],Bt=kt.format,Tt=kt.type;if(!Rt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-W&&G>=0&&G<=w.height-N&&(w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),P.readPixels(z,G,W,N,k.convert(Bt),k.convert(Tt),st))}finally{const kt=L!==null?ft.get(L).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,z,G,W,N,st,lt,_t=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=ft.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt)if(z>=0&&z<=w.width-W&&G>=0&&G<=w.height-N){gt.bindFramebuffer(P.FRAMEBUFFER,mt);const kt=w.textures[_t],Bt=kt.format,Tt=kt.type;if(!Rt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Kt),P.bufferData(P.PIXEL_PACK_BUFFER,st.byteLength,P.STREAM_READ),w.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_t),P.readPixels(z,G,W,N,k.convert(Bt),k.convert(Tt),0);const ue=L!==null?ft.get(L).__webglFramebuffer:null;gt.bindFramebuffer(P.FRAMEBUFFER,ue);const Re=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await hm(P,Re,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Kt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,st),P.deleteBuffer(Kt),P.deleteSync(Re),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,G=0){const W=Math.pow(2,-G),N=Math.floor(w.image.width*W),st=Math.floor(w.image.height*W),lt=z!==null?z.x:0,_t=z!==null?z.y:0;Vt.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,lt,_t,N,st),gt.unbindTexture()};const sf=P.createFramebuffer(),rf=P.createFramebuffer();this.copyTextureToTexture=function(w,z,G=null,W=null,N=0,st=null){st===null&&(N!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=N,N=0):st=0);let lt,_t,mt,kt,Bt,Tt,Kt,ue,Re;const Se=w.isCompressedTexture?w.mipmaps[st]:w.image;if(G!==null)lt=G.max.x-G.min.x,_t=G.max.y-G.min.y,mt=G.isBox3?G.max.z-G.min.z:1,kt=G.min.x,Bt=G.min.y,Tt=G.isBox3?G.min.z:0;else{const Mn=Math.pow(2,-N);lt=Math.floor(Se.width*Mn),_t=Math.floor(Se.height*Mn),w.isDataArrayTexture?mt=Se.depth:w.isData3DTexture?mt=Math.floor(Se.depth*Mn):mt=1,kt=0,Bt=0,Tt=0}W!==null?(Kt=W.x,ue=W.y,Re=W.z):(Kt=0,ue=0,Re=0);const _e=k.convert(z.format),Lt=k.convert(z.type);let Te;z.isData3DTexture?(Vt.setTexture3D(z,0),Te=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Vt.setTexture2DArray(z,0),Te=P.TEXTURE_2D_ARRAY):(Vt.setTexture2D(z,0),Te=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);const re=P.getParameter(P.UNPACK_ROW_LENGTH),hn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Gi=P.getParameter(P.UNPACK_SKIP_PIXELS),un=P.getParameter(P.UNPACK_SKIP_ROWS),Os=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Se.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Se.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Tt);const Ae=w.isDataArrayTexture||w.isData3DTexture,_n=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){const Mn=ft.get(w),$e=ft.get(z),sn=ft.get(Mn.__renderTarget),ja=ft.get($e.__renderTarget);gt.bindFramebuffer(P.READ_FRAMEBUFFER,sn.__webglFramebuffer),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ja.__webglFramebuffer);for(let yi=0;yi<mt;yi++)Ae&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.get(w).__webglTexture,N,Tt+yi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.get(z).__webglTexture,st,Re+yi)),P.blitFramebuffer(kt,Bt,lt,_t,Kt,ue,lt,_t,P.DEPTH_BUFFER_BIT,P.NEAREST);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||w.isRenderTargetTexture||ft.has(w)){const Mn=ft.get(w),$e=ft.get(z);gt.bindFramebuffer(P.READ_FRAMEBUFFER,sf),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,rf);for(let sn=0;sn<mt;sn++)Ae?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mn.__webglTexture,N,Tt+sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mn.__webglTexture,N),_n?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$e.__webglTexture,st,Re+sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,$e.__webglTexture,st),N!==0?P.blitFramebuffer(kt,Bt,lt,_t,Kt,ue,lt,_t,P.COLOR_BUFFER_BIT,P.NEAREST):_n?P.copyTexSubImage3D(Te,st,Kt,ue,Re+sn,kt,Bt,lt,_t):P.copyTexSubImage2D(Te,st,Kt,ue,kt,Bt,lt,_t);gt.bindFramebuffer(P.READ_FRAMEBUFFER,null),gt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else _n?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Te,st,Kt,ue,Re,lt,_t,mt,_e,Lt,Se.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(Te,st,Kt,ue,Re,lt,_t,mt,_e,Se.data):P.texSubImage3D(Te,st,Kt,ue,Re,lt,_t,mt,_e,Lt,Se):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,st,Kt,ue,lt,_t,_e,Lt,Se.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,st,Kt,ue,Se.width,Se.height,_e,Se.data):P.texSubImage2D(P.TEXTURE_2D,st,Kt,ue,lt,_t,_e,Lt,Se);P.pixelStorei(P.UNPACK_ROW_LENGTH,re),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,hn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Gi),P.pixelStorei(P.UNPACK_SKIP_ROWS,un),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Os),st===0&&z.generateMipmaps&&P.generateMipmap(Te),gt.unbindTexture()},this.initRenderTarget=function(w){ft.get(w).__webglFramebuffer===void 0&&Vt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Vt.setTextureCube(w,0):w.isData3DTexture?Vt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Vt.setTexture2DArray(w,0):Vt.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){E=0,A=0,L=null,gt.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}function D_(){const s=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,1,-.5],[0,1,.5]],t=[0,4,1,3,2,5,0,3,5,0,5,4,4,5,2,4,2,1,0,1,2,0,2,3],e=new Pe;return e.setAttribute("position",new te(t.flatMap(n=>s[n]),3)),e.computeVertexNormals(),e}const U_={box:new ni(1,1,1),ball:new Ar(.5,10,6),rock:new br(.63,0),bevel:new Is(.42,.5,1,8,1,!1,Math.PI/8),tube:new Is(.5,.5,1,12),ridge:D_()},k_=new Sr({vertexColors:!0,flatShading:!0}),Su=new Map,At=2243392,me=16181967,tn=1532577,Oe=5035514,Ht=16038995,en=11093304,vs=12807505;function wu(s){let t=Su.get(s);return t||(t=new wt(s),Su.set(s,t)),t}function Zt(s,t){const e=n=>Math.min(255,Math.round((s>>n&255)*t));return e(16)<<16|e(8)<<8|e(0)}function ne(s,t,e=0){let n=Math.imul(Math.round(s*16),73244475)^Math.imul(Math.round(t*16),695872825);return n^=Math.imul(e,668265261),n=Math.imul(n^n>>>16,73244475),((n^n>>>16)>>>0)/4294967296}class Bd{constructor(t=k_,e){this.material=t,this.whiteUV=e}material;whiteUV;positions=[];normals=[];colors=[];indices=[];uvs=[];transform=new Qt;normalMatrix=new Wt;vertex=new D;part(t,e,n,i,r,a,o,c,l=0,h=0,u=0){const d=U_[t],f=d.getAttribute("position"),m=d.getAttribute("normal"),x=d.getIndex(),g=wu(c),p=this.transform;p.position.set(e,n,i),p.scale.set(r,a,o),p.rotation.set(l,h,u),p.updateMatrix(),this.normalMatrix.getNormalMatrix(p.matrix);const M=this.positions.length/3;for(let y=0;y<f.count;y++){this.vertex.fromBufferAttribute(f,y).applyMatrix4(p.matrix),this.positions.push(this.vertex.x,this.vertex.y,this.vertex.z),this.vertex.fromBufferAttribute(m,y).applyNormalMatrix(this.normalMatrix),this.normals.push(this.vertex.x,this.vertex.y,this.vertex.z);const v=Math.max(0,-f.getY(y))*(1-Math.abs(this.vertex.y));this.colors.push(g.r*(1-v*.28),g.g*(1-v*.22),g.b*(1-v*.14)),this.whiteUV&&this.uvs.push(...this.whiteUV)}for(let y=0,v=x?.count??f.count;y<v;y++)this.indices.push(M+(x?x.getX(y):y))}box(t,e,n,i,r,a,o){this.part("box",t,e,n,i,r,a,o)}tile(t,e,n,i,r,a=!1){const o=this.positions.length/3,c=wu(i);this.positions.push(t-.5,e,n-.5,t-.5,e,n+.5,t+.5,e,n+.5,t+.5,e,n-.5);for(let f=0;f<4;f++)this.normals.push(0,1,0),this.colors.push(c.r,c.g,c.b);const[l,h,u,d]=r;this.uvs.push(...a?[l,h,u,h,u,d,l,d]:[l,d,l,h,u,h,u,d]),this.indices.push(o,o+1,o+2,o,o+2,o+3)}mesh(){const t=new Pe;return t.setAttribute("position",new te(this.positions,3)),t.setAttribute("normal",new te(this.normals,3)),t.setAttribute("color",new te(this.colors,3)),t.setIndex(this.indices),this.whiteUV&&t.setAttribute("uv",new te(this.uvs,2)),new we(t,this.material)}}function De(s){const t=new Bd;return s(t),t.mesh()}const Hd=new En(1,1);Hd.rotateX(-Math.PI/2);function Fs(s,t,e=32){const n=new Xa(s,t,e);return n.rotateX(-Math.PI/2),n}class Qn{mesh;brush=new Qt;color=new wt;constructor(t,e=1,n=0,i=Hd){const r=new He({transparent:e<1,opacity:e,depthWrite:e===1,polygonOffset:!0,polygonOffsetFactor:-1});this.mesh=new vn(i,r,t),this.mesh.instanceMatrix.setUsage(ke),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n,this.mesh.count=0}at(t,e,n,i,r,a,o,c=0,l=1){this.brush.position.set(e,n,i),this.brush.rotation.y=c,this.brush.scale.set(r,l,a),this.brush.updateMatrix(),this.mesh.setMatrixAt(t,this.brush.matrix),this.mesh.setColorAt(t,this.color.setHex(o))}show(t){this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.dispose(),this.mesh.material.dispose()}}function _s(s,t,e=0){s.position.set(t.x,e,t.z)}function Fn(s,t,e){const n=xn.clamp((e-s)/(t-s),0,1);return n*n*(3-2*n)}const Ni={croatia:{backdrop:3435891,rim:4610132,stone:13615009,road:6780275,green:9545080,plaster:[14469789,14457722,11192247,15318407],roofs:[11751221,10308662,12806725],trim:15390898,shutter:4487535},europe:{backdrop:5397847,rim:5852232,stone:12167053,road:6580595,green:9806202,plaster:[14265963,12153958,11384219,14006669],roofs:[5399901,5591905,7753804],trim:15322269,shutter:4811618},canada:{backdrop:5532796,rim:5398893,stone:12107456,road:6649733,green:12242120,plaster:[11630436,12627354,10464944,9996411],roofs:[5005931,5858675,6710897],trim:14605264,shutter:3957104}},Gd=3231057,Vd=6837066,Wd=[5535575,6653001,8427863];function Oa(s,t,e,n,i,r,a,o=0){s.box(t,e,n,i+.09,r+.09,.044,a);const c=ne(t,e,n*101)>.71;if(s.box(t,e,n+.03,i,r,.023,c?15247708:4351604),s.box(t,e+r*.25,n+.043,i*.95,r*.24,.004,c?16767628:8825002),s.box(t,e,n+.046,.025,r,.012,Zt(a,.8)),s.box(t,e+r*.11,n+.047,i,.025,.014,Zt(a,.8)),s.box(t,e-r/2-.032,n+.055,i+.14,.065,.097,a),!o)return;const l=i*.68;for(const h of[-1,1]){const u=t+l*h;s.box(u,e,n+.032,i*.29,r*1.04,.035,o),s.box(u,e-.085,n+.052,i*.24,.025,.018,Zt(o,.8))}}function z_(s,t,e,n,i){for(let r=1;r<=Math.floor(n*5);r++){const a=r*.2;s.box(t.x,a,e,t.w,.013,.015,Zt(i,.83));for(let o=-.5+r%2*.12;o<.48;o+=.22)s.box(t.x+o*t.w,a+.086,e,.014,.18,.016,Zt(i,.87))}}function N_(s,t,e,n,i){const{x:r,z:a,w:o,d:c}=t,l=o+.22,h=c+.25,u=Math.hypot(l/2,n),d=Math.atan2(n,l/2);s.part("ridge",r,e,a,l,n,h,i),s.box(r,e,a,l+.035,.08,h+.035,Zt(i,.64)),s.box(r,e+n,a,.11,.073,h+.045,Zt(i,1.12));const f=Math.max(4,Math.ceil(h*5));for(let m=0;m<f;m++){const x=a+(m/(f-1)-.5)*(h-.05),g=Zt(i,.87+ne(r,x,m)*.28);for(const p of[-1,1])s.part("box",r+l/4*p,e+n/2+.025,x,u,.045,.048,g,0,0,-p*d)}}function F_(s,t,e,n){const i=Math.atan2(n,(t.w+.22)/2),r=t.x+t.w*.23,a=t.z-t.d*.1,o=e+n-Math.tan(i)*(r-t.x),c=Math.min(1.02,t.w*.29),l=Math.min(1.16,t.d*.43),h=(u,d,f,m,x,g,p)=>{s.part("box",r+u*Math.cos(i)+f*Math.sin(i),o-u*Math.sin(i)+f*Math.cos(i),a+d,m,x,g,p,0,0,-i)};h(0,0,.092,c,.12,l,4738899),h(0,0,.159,c*.91,.022,l*.92,4487300),h(-c*.23,-l*.23,.173,c*.4,.009,l*.39,8890796),h(0,0,.179,.035,.021,l,12172972),h(0,0,.179,c,.021,.032,12172972)}function O_(s,t,e,n,i,r){const{x:a,z:o,w:c,d:l}=t,h=o+l/2+.2;for(let u=0;u<4;u++){const d=c*(.94-u*.14),f=e+n*u*.19;s.box(a,f+n*.086,h,d,n*.2,.17,i),s.box(a,f+n*.18,h,d+.075,.05,.224,r)}Oa(s,a,e+n*.27,h+.112,.23,.21,r)}function B_(s,t,e,n,i){const{x:r,z:a,w:o,d:c}=t;s.box(r,e,a,o+.19,.12,c+.19,n),s.box(r,e+.065,a,o-.15,.035,c-.14,13162460);for(const l of[-1,1])s.box(r+l*o/2,e+.09,a,.125,.17,c+.12,Zt(n,.86)),s.box(r,e+.09,a+l*c/2,o,.17,.11,Zt(n,.86));s.box(r+o*.19,e+.16,a-c*.19,.27,.23,.36,9016464);for(let l=0;l<3;l++)s.box(r+o*.19,e+.19+l*.036,a-c*.19+.186,.19,.013,.018,Gd)}function H_(s,t,e,n){s.box(t,e,n,.41,.11,.16,en);for(let i=0;i<3;i++){const r=t+(i-1)*.115;s.part("rock",r,e+.088,n+.011,.16,.15,.13,Wd[i]),s.part("rock",r,e+.142,n+.037,.095,.08,.08,i%2?Ht:11950674)}}function Xd(s,t,e,n=!1){const{x:i,z:r,w:a,d:o}=t,c=Ni[e],l=Math.abs(Math.trunc(t.style)),h=r>3,u=h?1:2+ +(e==="canada"&&!n&&l%3===0),d=c.plaster[l%c.plaster.length],f=c.roofs[l%c.roofs.length],m=.43+u*.68+Number(n)*.18,x=r+o/2;s.box(i,.12,r,a+.12,.24,o+.12,Zt(d,.81)),s.box(i,m/2,r,a,m,o,d),z_(s,t,x+.008,e==="canada"?m:.45,d),s.box(i,m-.09,r,a+.11,.11,o+.11,c.trim);for(const T of[-1,1])s.box(i+T*(a/2-.05),m/2,x+.02,.1,m,.08,c.trim);const g=i+a*.42;s.box(g,m*.47,x+.038,.07,m*.92,.04,Zt(d,.68)),s.part("tube",g-.033,m*.47,x+.07,.064,m*.94,.064,6918794);for(const T of[.19,.65])s.box(g-.033,m*T,x+.07,.083,.036,.087,At);const p=Math.max(2,Math.floor(a/.6)),M=a/(p+.24),y=e==="croatia"?c.shutter:0;for(let T=0;T<u;T++)for(let E=0;E<p;E++){const A=i+(E-(p-1)/2)*M;if(T===0&&E===Math.floor(p/2)){s.box(A,.42,x+.027,.36,.76,.07,Zt(c.trim,.9)),s.box(A,.39,x+.07,.27,.64,.035,n?c.shutter:Vd),s.box(A-.077,.37,x+.094,.046,.037,.02,Ht);continue}const L=.66+T*.66;Oa(s,A,L,x+.029,.26,.35,c.trim,y),(E+T+l)%4===0&&H_(s,A,L-.244,x+.129)}for(const T of[-1,1])for(let E=1;E<=Math.floor(o/.79);E++){const A=r-o/2+(E-.4)*.69;s.box(i+T*a/2,.75,A,.051,.36,.32,c.trim),s.box(i+T*(a/2+.027),.77,A,.019,.255,.217,Gd)}if(!h&&(n||l%3===1)){const T=i-a*.38,E=Math.min(1.34,m-.18);s.box(T,E,x+.23,.041,.047,.47,At),s.box(T,E-.16,x+.34,.08,.26,.27,At),s.box(T,E-.16,x+.34,.086,.2,.21,n?Ht:c.shutter),s.box(T,E-.16,x+.34,.09,.062,.135,me)}const v=h?.34:e==="europe"?.92+l%2*.17:.56+l%2*.22;if(e==="canada")B_(s,t,m,f);else{if(N_(s,t,m,v,f),!n&&l%3!==2&&a>=3&&o>=2.5&&F_(s,t,m,v),e==="europe"&&l%3!==2)O_(s,t,m,v,d,c.trim);else if(e==="croatia"&&l%3===2){const T=i+a*.23,E=m+v*.49;s.box(T,E,r+o*.35,.5,.31,.48,c.trim),s.part("ridge",T,E+.144,r+o*.35,.59,.25,.57,f),Oa(s,T,E,r+o*.35+.247,.18,.19,d,c.shutter)}s.box(i-a*.29,m+v*.57,r-o*.23,.22,.58,.25,Zt(d,.82)),s.box(i-a*.29,m+v*.57+.3,r-o*.23,.28,.072,.31,Zt(f,.76))}if(n){s.box(i,.25,x+.12,a*.76,.12,.33,c.trim),s.box(i,m-.25,x+.083,a*.56,.17,.08,At);for(let T=-2;T<3;T++)s.box(i+T*a*.071,m-.25,x+.128,a*.04,.045,.04,Ht)}else if(l%3===1&&e!=="canada"){const T=i-a*.19,E=l%2?11887434:5669752;s.part("box",T,.94,x+.21,a*.53,.07,.39,E,.12);for(let A=-2;A<=2;A++)s.part("box",T+A*a*.094,.982,x+.21,a*.035,.012,.39,me,.12)}}function G_(s,t,e){const{x:n,z:i,w:r,d:a}=t,o=Math.min(r,a);s.part("tube",n,.09,i,o*.96,.18,o*.96,Zt(e,.83)),s.part("tube",n,.22,i,o*.78,.23,o*.78,e),s.part("tube",n,.344,i,o*.65,.025,o*.65,4427676),s.part("tube",n,.49,i,.23,.34,.23,Zt(e,.86)),s.part("bevel",n,.7,i,.46,.1,.46,e,Math.PI),s.part("tube",n,.758,i,.34,.025,.34,Oe),s.part("rock",n,.89,i,.19,.25,.19,8903123);for(let c=0;c<12;c++){const l=c*Math.PI/6;s.part("box",n+Math.cos(l)*o*.354,.35,i+Math.sin(l)*o*.354,o*.04,.025,o*.16,Zt(e,1+(c%3-1)*.06),0,-l)}}function V_(s,{x:t,z:e,w:n,d:i},r){for(const a of[-1,1])s.box(t,.025,e+a*(i/2-.18),n-.2,.05,.12,r),s.box(t+a*(n/2-.18),.025,e,.12,.05,i-.25,r),s.box(t+a*(n/2-.59),.18,e+i*.29,.77,.22,.37,Vd),s.box(t+a*(n/2-.59),.31,e+i*.29,.82,.084,.39,r);s.part("bevel",t,.107,e,1.21,.21,1.21,r),s.box(t,.42,e,.73,.54,.65,Zt(r,.8)),s.box(t,.47,e+.336,.31,.18,.028,Ht),s.part("rock",t,.99,e,.62,.74,.53,5798507)}function W_(s,{x:t,z:e,w:n,d:i},r){s.part("bevel",t,.103,e,n*.69,.19,i*.55,Zt(r,.81)),s.box(t,.22,e,n*.57,.065,i*.47,14477804);for(let a=0;a<3;a++){const o=.53+a*.21,c=t+(a-1)*.37;s.part("box",c,o/2+.23,e,.24,o,.48,5865619,0,a*.19,.08),s.box(c-.026,o+.23,e+.024,.23,.06,.41,15199981)}}function X_(s,t,e){const n=Ni[e].trim;e==="croatia"?G_(s,t,n):e==="europe"?V_(s,t,n):W_(s,t,n)}function Xc(s,t,e,n=!1){const{x:i,z:r,w:a,d:o}=t,c=(r>3?3:5)+e%2,l=c*.53+.34,h=13093827;s.box(i,.16,r,a+.18,.31,o+.18,6452084),s.box(i,l/2,r,a*.94,l,o*.92,6720919),s.box(i-a*.29,(l+.33)/2,r,a*.43,l+.33,o*.9,h),s.box(i,l+.04,r,a+.05,.13,o,h),s.box(i+a*.21,l+.16,r-o*.18,a*.35,.29,o*.46,8756895),n&&s.box(i,l+.113,r+o*.16,a*.96,.033,o*.61,14476774);for(let u=0;u<c;u++){const d=.37+u*.53;s.box(i+a*.18,d,r+o*.48,a*.64,.08,o*.18,h),n&&s.box(i+a*.41,d+.054,r+o*.51,a*.17,.033,o*.12,15002600),s.box(i+a*.18,d+.13,r+o*.56,a*.59,.15,.028,9152942);for(let f=-1;f<=1;f++)s.box(i+a*(.12+f*.18),d+.235,r+o*.468,.027,.39,.03,3562086);Oa(s,i-a*.31,d+.18,r+o*.46,Math.min(.25,a*.19),.28,h)}}function qc(s,{x:t,z:e},n="open"){const i=n==="open"?tn:7832972,r=n==="frozen"?12112861:n==="closed"?9206129:Oe;s.part("bevel",t,.086,e,.75,.17,.64,7897985),s.box(t,.4,e,.31,.68,.31,i),s.part("bevel",t,.765,e,.43,.14,.42,i),s.box(t,.609,e+.183,.43,.13,.14,r),s.part("tube",t+.21,.58,e+.225,.085,.17,.085,Zt(i,.73)),s.box(t,.426,e+.162,.191,.201,.027,me),n==="frozen"?(s.part("rock",t,.847,e+.096,.34,.19,.26,r),s.part("rock",t+.174,.52,e+.239,.11,.34,.1,r),s.part("rock",t-.24,.102,e+.15,.39,.2,.34,15134446)):n==="closed"?(s.box(t,.426,e+.19,.156,.121,.03,en),s.box(t,.426,e+.212,.103,.026,.015,me)):(s.box(t,.425,e+.18,.043,.115,.018,tn),s.box(t,.425,e+.19,.115,.043,.018,tn))}function Ds(s,t,e,n,i,r){s.part("tube",t,n*.28,e,n*.115,n*.56,n*.115,6510923);for(let a=0;a<3;a++){const o=a*2.4+r,c=t+Math.sin(o)*n*.25,l=e+Math.cos(o)*n*.21;s.part("rock",c,n*(.64+a*.13),l,n*.74,n*.79,n*.68,Wd[a],.3,o),i&&s.part("rock",c-.034,n*(.9+a*.13),l,n*.55,n*.34,n*.48,14410719)}}function Ba(s,t,e,n=!1){s.part("tube",t,.16,e,.115,.3,.115,At),s.part("bevel",t,.32,e,.13,.071,.13,n?Ht:8689290),s.part("tube",t,.061,e,.162,.055,.162,9144183)}const Qe=8230548,Ii=16761700,fe=4410706,kn=12217414,Ci=8080492,Yc=2110777,Eu=12807244,pi=12999491,gs=4610132,Ie=Math.PI/2;function li(s,t,e,n,i,r){s.box(t,e,n,i,.15,.043,Yc);for(const a of[-1,1])s.box(t+i*.23*a,e+.002,n+.027,i*.2,.048,.017,r)}function us(s,t,e,n){for(const i of[-1,1]){const r=t*.38*i;s.box(r,.203,0,t*.31,.383,e,fe);for(let a=-3;a<=3;a++){const o=a*e*.126;s.box(r,.403,o,t*.32,.048,.077,Qe),s.part("tube",r+.158*i,.205,o,.13,.047,.13,a%2?n:fe,0,0,Ie)}}}const qd={courier(s){for(const t of[-1,1]){s.box(t*.26,.17,0,.1,.13,.65,fe);for(const e of[-.24,.23])s.part("tube",t*.28,.14,e,.24,.12,.24,At,0,0,Ie);s.part("box",t*.19,.45,-.15,.1,.13,.48,Ht,-.19)}s.part("bevel",0,.35,.07,.49,.32,.67,16412753,.11),s.part("box",0,.57,-.06,.37,.17,.39,me,.12),li(s,0,.39,.378,.36,10354687),s.part("box",-.16,.73,-.23,.035,.65,.035,Qe,-.24),s.part("ridge",-.16,.96,-.36,.06,.21,.31,16736573,0,Math.PI)},clerk(s){for(const t of[-.21,.21])s.box(t,.14,.06,.235,.27,.33,gs),s.box(t,.08,.22,.245,.12,.18,Qe);s.box(0,.47,0,.62,.46,.42,pi),s.box(0,.83,0,.62,.3,.49,Eu),li(s,0,.86,.257,.49,Ii),s.box(-.16,1.022,-.105,.042,.18,.042,At),s.part("ball",-.16,1.113,-.105,.088,.09,.088,pi),s.part("box",0,.485,.34,.41,.465,.065,me,-.32,0,-.12);for(let t=0;t<3;t++)s.box(-.027,.48+t*.061,.392-t*.023,.235,.018,.014,kn)},sludge(s){for(const e of[-1,1]){const n=e*.37;s.part("bevel",n,.16,-.02,.26,.3,.97,fe);for(let i=-3;i<=3;i++)s.box(n,.32,i*.124-.035,.244,.048,.072,Qe);for(const i of[-.32,.27])s.part("tube",n+e*.117,.156,i,.19,.043,.19,gs,0,0,Ie);s.box(n,.386,-.04,.28,.084,.95,Ci)}s.part("bevel",0,.343,0,.68,.31,.95,gs),s.part("box",0,.497,.313,.61,.31,.36,Ci,-.11),s.box(0,.405,.516,.74,.094,.07,fe),li(s,0,.527,.493,.43,16771216);for(const e of[-.279,.279])s.box(e,.52,.504,.071,.065,.055,12840684);const t=11233664;s.box(0,.47,-.211,.59,.07,.54,At),s.part("tube",0,.688,-.206,.464,.66,.467,t,0,0,Ie);for(const e of[-1,1])s.part("tube",e*.215,.688,-.206,.481,.071,.486,Qe,0,0,Ie),s.part("tube",e*.333,.688,-.206,.288,.048,.284,fe,0,0,Ie),s.box(e*.34,.47,-.46,.124,.11,.16,Ht);s.part("tube",-.11,.916,-.202,.142,.082,.142,At),s.box(.083,.904,-.2,.165,.03,.164,Ht);for(const e of[.031,.104])s.part("box",e,.923,-.2,.028,.01,.157,gs,0,-.46);s.box(0,.29,-.49,.49,.12,.145,fe);for(const e of[-.163,.163])s.part("tube",e,.275,-.579,.121,.154,.126,kn,Ie),s.part("tube",e,.275,-.662,.086,.021,.086,At,Ie)},dozer(s){us(s,1.08,1.19,kn),s.box(0,.51,0,.68,.47,.83,kn),s.box(0,.77,-.16,.53,.29,.57,13213792),li(s,0,.79,.135,.46,Ii),s.box(-.25,.92,-.33,.1,.25,.1,fe),s.part("box",0,.315,.662,1.31,.34,.23,gs,-.14),s.box(0,.18,.799,1.36,.088,.17,Qe);for(let t=-2;t<3;t++)s.part("box",t*.23,.327,.782,.114,.26,.023,Ht,-.14,0,-.37)},inspector(s){for(const t of[-.176,.176])s.box(t,.17,0,.172,.29,.17,fe),s.box(t,.067,.117,.218,.12,.252,Qe);s.part("bevel",0,.62,0,.63,.67,.46,Ci),s.box(0,.69,.218,.48,.24,.04,11824263),s.part("ball",0,1.085,0,.456,.438,.425,fe),li(s,0,1.095,.196,.39,Ii),s.part("bevel",0,1.28,0,.57,.091,.51,Ci),s.box(.35,.786,.254,.119,.34,.14,Qe),s.part("box",.31,.84,.346,.27,.423,.074,me,-.14,0,-.2),s.box(.33,1.011,.412,.118,.068,.031,fe)},drone(s){s.part("ball",0,.35,0,.66,.35,.64,11894879),s.part("bevel",0,.493,0,.46,.17,.46,At);for(const t of[-1,1])s.box(t*.37,.373,0,.43,.079,.13,fe),s.part("tube",t*.56,.411,0,.46,.17,.46,11637102),s.part("tube",t*.56,.505,0,.35,.034,.35,fe);s.box(0,.106,0,.37,.213,.37,Ci),li(s,0,.347,.32,.32,Ii)},replicator(s){us(s,1.17,1.2,Ci),s.box(0,.795,0,1.19,1.01,1.05,Ci),s.box(0,1.295,0,1.24,.19,1.11,11568011),s.box(0,.81,.546,.79,.733,.11,fe),s.box(0,.78,.612,.604,.513,.032,15773548),s.box(0,.82,.64,.48,.393,.02,Yc),s.part("rock",0,.82,.666,.258,.253,.13,Ii,0,0,.35);for(const t of[-1,1])for(let e=-1;e<=1;e++)s.box(t*.607,.89,e*.229,.031,.45,.092,Ht)},permit(s){us(s,1.55,1.45,pi),s.box(0,.77,0,1.41,.89,1.36,pi),s.box(0,1.27,0,1.54,.28,1.43,me),s.box(-.35,1.66,-.36,.55,.81,.52,Eu),li(s,0,1.072,.707,1.075,Ht);for(let t=-2;t<=2;t++)s.box(t*.189,.66,.711,.089,.29,.041,9324346)},fund(s){us(s,1.72,1.59,kn),s.part("bevel",0,1.02,0,1.65,1.25,1.55,6249335,0,Math.PI/8),s.part("bevel",0,1.64,0,1.82,.12,1.65,11375493,0,Math.PI/8),s.part("tube",0,1.76,0,1.34,.18,1.25,Ht),s.part("tube",0,1.868,0,.93,.058,.89,13205826),s.part("rock",0,2,0,.63,.32,.6,Ii),s.part("bevel",0,1.05,.72,.88,.22,.88,fe,Ie)},market(s){us(s,2.04,1.79,10572099),s.box(0,.53,0,1.77,.44,1.63,en),s.box(0,1.27,-.08,1.66,1.3,1.37,12366498),s.box(0,1.96,-.09,1.77,.19,1.44,en),s.part("ridge",0,2.045,-.1,1.84,.31,1.56,10175289,0,Ie);for(const t of[-1,1])s.box(t*.64,1.3,.643,.19,1.24,.24,me),s.box(t*.86,.79,.31,.24,.38,1,kn);li(s,0,1.713,.633,.91,16745301),s.part("bevel",0,1.06,.613,.68,.46,.14,At),s.box(0,1.06,.696,.52,.32,.036,tn);for(const t of[-.15,0,.15])s.box(t,1.06,.722,.079,.22,.024,Oe)},developer(s){us(s,1.55,1.65,fe),s.box(0,.53,0,1.32,.34,1.51,At),s.part("bevel",-.19,.91,-.16,1.13,.57,.92,Ht),s.box(-.2,1.105,.31,.75,.21,.057,Yc),s.box(-.45,1.11,.345,.09,.092,.029,Oe),s.box(.52,.84,-.39,.43,.42,.78,kn),s.part("tube",0,1.22,0,.58,.17,.58,fe),s.part("bevel",0,1.34,0,.46,.25,.45,Ht);for(const t of[-.44,0,.44])s.part("box",t,.56,.767,.16,.17,.04,Ht,0,0,-.38)}};function q_(s){s.part("box",-.35,2.021,.24,.23,.22,1.32,kn,-.23),s.part("tube",-.35,1.817,.852,.137,.33,.137,fe),s.box(-.35,1.62,.852,.47,.17,.49,At),s.box(-.35,1.545,.852,.43,.057,.47,pi)}function Y_(s){s.part("tube",0,0,0,.68,.095,.68,kn,Ie),s.part("tube",0,0,.07,.22,.134,.22,Ii,Ie);for(let t=0;t<4;t++)s.part("box",0,0,.058,.65,.041,.063,me,0,0,t*Math.PI/4)}function j_(s){s.box(0,1.4,.8,.28,.72,.29,fe),s.box(0,1.06,.98,1.2,.35,.61,pi),s.box(0,.877,.98,1.26,.069,.62,7880252);for(let t=-2;t<=2;t++)s.part("box",t*.22,1.06,1.293,.113,.26,.021,Ht,0,0,-.38)}function $_(s){s.box(0,.098,.49,.23,.073,1.08,Ht),s.box(0,-.098,.49,.23,.073,1.08,Ht);for(let t=0;t<4;t++)s.part("box",0,0,t*.25+.095,.19,.055,.31,kn,.58*(t%2?-1:1));s.part("tube",0,0,.99,.25,.28,.25,fe,0,0,Ie)}function Z_(s){s.box(0,-.5,0,.029,1,.029,At)}function K_(s){s.part("bevel",0,-.052,0,.25,.12,.24,Ht);for(const t of[-.076,.076])s.part("box",t,-.16,.015,.056,.17,.095,fe,0,0,t*-4.8)}const J_={planter(s){s.box(0,.19,0,.82,.37,.77,12154710),s.box(0,.377,0,.91,.104,.85,14194018),s.box(0,.432,0,.73,.028,.65,7689795);for(const[t,e,n]of[[-.22,.15,.27],[.21,.09,.38],[.03,-.19,.45]])s.part("rock",t,.48+n*.37,e,.35,n,.34,7382123,.32,t*4),s.part("rock",t,.53+n*.66,e,.13,.14,.12,n>.4?Ht:pi)},barrier(s){s.box(0,.11,0,.94,.22,.85,gs),s.box(0,.4,0,.88,.48,.34,6712675),s.box(0,.64,0,.91,.075,.37,Qe);for(const t of[-1,1]){s.box(0,.46,t*.179,.81,.253,.042,fe);for(let e=-1;e<2;e++)s.part("box",e*.25,.457,t*.207,.116,.248,.028,Ht,0,0,-.37)}},sprinkler(s){s.part("bevel",0,.1,0,.76,.2,.76,fe),s.part("tube",0,.348,0,.22,.48,.22,tn),s.part("bevel",0,.575,0,.42,.16,.33,Oe),s.box(0,.553,0,.59,.08,.115,At),s.box(0,.59,0,.61,.061,.14,tn)},tap:s=>qc(s,{x:0,z:0})};function Q_(s){s.part("bevel",0,.765,-.035,.56,.48,.39,2189218),s.box(0,.631,.137,.5,.081,.092,8957618),s.box(0,.858,.147,.39,.07,.081,Ht),s.part("ball",0,1.085,.015,.42,.394,.37,10971987),s.part("bevel",0,1.23,.005,.492,.215,.44,15194249),s.part("bevel",0,1.147,.065,.548,.06,.508,Ht),s.part("box",0,1.074,.146,.262,.12,.064,At,-.12),s.box(-.289,.728,.073,.16,.343,.181,tn),s.box(.297,.795,.168,.17,.17,.33,tn),s.box(.223,.827,.387,.17,.16,.19,11235926),s.part("tube",.2,.856,.449,.095,.32,.095,At,Ie),s.part("tube",.2,.856,.55,.157,.11,.157,Qe,Ie),s.part("tube",.2,.856,.606,.128,.045,.128,Oe,Ie),s.box(0,.757,-.29,.42,.52,.23,At);for(const t of[-.107,.107])s.part("bevel",t,.791,-.375,.225,.51,.245,3705530);s.box(0,.938,-.505,.33,.085,.027,me),s.part("tube",0,.621,-.421,.37,.155,.37,At,Ie),s.part("tube",0,.621,-.515,.261,.048,.261,6008267,Ie)}function Tu(s){s.box(0,-.131,0,.183,.29,.211,3231079),s.box(0,-.34,.077,.212,.163,.32,2571074),s.box(0,-.397,.104,.228,.065,.315,Zt(At,.72))}const Au=[{coat:8214890,scarf:15776872,skin:10447697,hair:3156529},{coat:3767669,scarf:15783594,skin:14130293,hair:6179127},{coat:10904647,scarf:7911353,skin:8869448,hair:2959657}];function tM(s,t){const{coat:e,scarf:n,skin:i,hair:r}=Au[t%Au.length];for(const a of[-1,1]){const o=a*.12;s.box(o,.226,0,.16,.39,.16,fe),s.part("bevel",o,.061,.06,.173,.118,.25,At),s.part("box",a*.253,.62,.027,.126,.3,.16,e,-.12,0,a*.13),s.part("ball",a*.273,.46,.065,.12,.143,.13,i)}s.part("bevel",0,.618,0,.456,.467,.29,e),s.part("tube",0,.824,0,.289,.106,.267,n),s.box(.066,.729,.152,.103,.164,.041,n),s.part("ball",0,.988,.013,.326,.345,.294,i),s.part("ball",0,1.087,-.033,.333,.205,.27,r),s.box(-.066,.993,.146,.037,.029,.014,r),s.box(.066,.993,.146,.037,.029,.014,r)}function eM(s){s.box(0,.45,0,1.35,.21,2.55,fe),s.box(0,.81,.699,1.3,.65,1.23,tn),s.box(0,1.16,.55,1.21,.47,.85,3509680),s.part("box",0,1.197,.98,1.058,.323,.06,At,-.21),s.box(0,1.174,-.53,1.29,1.33,1.47,me),s.box(0,1.81,-.54,1.455,.124,1.51,14734520),s.box(.649,1.176,-.27,.029,1.12,.86,At),s.box(.683,1.192,-1.087,.086,1.23,.39,me),s.box(.728,.93,-1.08,.036,.28,.386,tn),s.box(-.706,1.174,-.53,.081,1.3,1.47,me),s.box(-.751,.93,-.525,.037,.28,1.481,tn),s.box(-.756,1.292,-.55,.031,.103,.756,Qe),s.box(0,1.884,-.045,.54,.061,.19,fe),s.part("bevel",0,1.946,-.045,.45,.104,.142,Ht),s.box(0,.927,-1.275,1.359,.25,.041,tn),s.box(0,1.342,-1.281,.034,.652,.047,Qe);for(const t of[-1,1])s.box(t*.66,1.179,.649,.031,.26,.42,At),s.box(t*.66,.842,.65,.03,.038,.155,Qe),s.box(t*.452,.727,1.321,.239,.13,.054,Ht),s.box(t*.53,.71,-1.287,.156,.11,.065,pi);s.box(0,.638,1.335,.451,.093,.045,fe)}function nM(s){s.box(.693,1.174,-.344,.089,1.211,1.104,me),s.box(.743,.93,-.344,.037,.28,1.104,tn),s.box(.744,1.291,-.35,.029,.103,.59,Qe),s.box(.763,1.291,-.105,.034,.103,.09,At)}function iM(s){s.part("tube",0,0,0,.53,.22,.53,At,0,0,Ie);for(const t of[-1,1]){s.part("tube",.119*t,0,0,.28,.043,.28,Qe,0,0,Ie);for(let e=0;e<3;e++)s.part("box",.143*t,0,0,.02,.23,.025,fe,e*Math.PI/3)}}const jc=Math.PI*2,Qs=4,Do=80,Uo=2,ko=.76,da=.5,Cu=3.72,Ru=2697003,Pu=[4539473,7826274,9536633,10851713],sM=new He({vertexColors:!0,side:mn});function rM(){const s=[],t=[],e=new wt;function n(c,l){s.push(c,0,l),t.push(e.r,e.g,e.b)}function i(c,l,h,u,d,f,m){e.setHex(m);const x=Math.hypot(h-c,u-l),g=(u-l)/x,p=(c-h)/x;n(c+d*g,l+d*p),n(c-d*g,l-d*p),n(h+f*g,u+f*p),n(h+f*g,u+f*p),n(c-d*g,l-d*p),n(h-f*g,u-f*p)}let r=41;const a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let c=0;c<10;c++){const l=jc*(c+.45*a())/10;let h=Math.cos(l)*.1,u=Math.sin(l)*.1;for(let d=0;d<4;d++){const f=l+(a()-.5)*.88,m=.34+a()*.36,x=h+Math.cos(f)*m,g=u+Math.sin(f)*m,p=.074*(1-d/5);if(i(h+.023,u+.032,x+.023,g+.032,p*1.25,d===3?0:p,11507590),i(h,u,x,g,p,d===3?0:p*.83,Ru),d===1||d===2){const M=f+(c%2?1:-1)*(.5+a()*.58);i(x,g,x+Math.cos(M)*(.35+a()*.38),g+Math.sin(M)*.57,p*.72,0,Ru)}h=x,u=g}}const o=new Pe;return o.setAttribute("position",new te(s,3)),o.setAttribute("color",new te(t,3)),o}function aM(s){s.part("bevel",0,.04,0,1.58,.43,2.32,2702140),s.part("bevel",0,.29,.14,1.23,.36,1.92,5727310),s.part("bevel",0,.44,.26,.94,.19,1.13,9016954),s.part("bevel",0,.36,.91,.81,.19,.64,2975088,-.18),s.box(0,.153,1.15,.54,.12,.125,12580335),s.box(0,-.16,-.12,1.06,.18,1.31,3746864),s.box(0,-.247,-.12,.62,.025,.94,16761947);for(const a of[-1,1]){const o=a*.27;s.box(o,.523,.04,.09,.028,.68,7701638),s.part("box",a*.44,.36,-.88,.12,.45,.36,9016954,-.46,0,a*.31),s.box(a*.55,.219,-1.059,.19,.13,.09,16740424);for(const c of[-.79,.78]){const l=a*1.33;s.part("box",a*.89,.16,c*.84,.9,.18,.32,5727310,0,c*a*.34),s.part("bevel",l,.16,c,1.03,.25,1.04,2702140),s.part("tube",l,.306,c,.913,.097,.913,7701638),s.part("tube",l,.364,c,.692,.034,.692,1780781);for(const h of[-.54,.54])s.part("box",l,.39,c,.67,.03,.115,5729129,0,h);s.part("tube",l,.435,c,.176,.067,.176,5727310),s.part("box",l+a*.38,.304,c,.14,.078,.32,16163651)}}}function ds(s,t,e){const n=new vn(s,t,e);return n.count=0,n.instanceMatrix.setUsage(ke),n.frustumCulled=!1,n}function oM(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class cM{group=new Ue;brush=new Qt;color=new wt;drone=(()=>{const t=De(aM);return ds(t.geometry,t.material,Uo)})();scar=ds(rM(),sM,Qs);ring=ds(Fs(.92,1,44),new He({transparent:!0,opacity:.8,depthWrite:!1}),Qs);hull=(()=>{const t=De(qd.courier);return ds(t.geometry,t.material,Uo*5)})();rocks=ds(new br(.63,0),new Sr({flatShading:!0}),Do);smoke=ds(new br(.62,0),new Sr({transparent:!0,opacity:.36,depthWrite:!1}),Qs*12);batches=[this.drone,this.scar,this.ring,this.hull,this.rocks,this.smoke];hits=Array.from({length:Qs},()=>({x:0,z:0,age:99,angle:0,detail:1}));chips=Array.from({length:Do},oM);serial=0;cursor=0;constructor(){this.batches.forEach((t,e)=>{t.name=["airdrop-carriers","cracks","shock-ring","falling-couriers","rubble","dust"][e]}),this.group.add(...this.batches),this.ring.renderOrder=3,this.smoke.renderOrder=4,this.group.visible=!1}clear(){for(const t of this.hits)t.age=99;for(const t of this.chips)t.age=99;this.group.visible=!1;for(const t of this.batches)t.count=0}put(t,e,n,i,r,a,o,c=0,l=0,h){this.brush.position.set(e,n,i),this.brush.rotation.set(l,c,l*.61),this.brush.scale.set(r,a,o),this.brush.updateMatrix();const u=t.count++;t.setMatrixAt(u,this.brush.matrix),h!==void 0&&t.setColorAt(u,this.color.setHex(h))}land(t,e,n){const i=this.hits[this.serial++%Qs];if(i.x=t.x,i.z=t.z,i.age=0,i.angle=this.serial*2.39,i.detail=n,e)return;let r=this.serial*149+733>>>0;const a=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296,o=Math.round(9+20*n);for(let c=0;c<o;c++){const l=this.chips[this.cursor++%Do],h=jc*(c+a())/o,u=1.3+a()*2.9,d=.14+a()*.68;l.x=t.x+Math.cos(h)*d,l.z=t.z+Math.sin(h)*d,l.y=.09,l.vx=Math.cos(h)*u,l.vz=Math.sin(h)*u,l.vy=2.2+a()*4.6,l.age=0,l.spin=3+a()*8,l.size=.09+a()*.18,l.tint=Pu[c%Pu.length]}}draw(t,e,n,i,r){if(!this.group.visible&&!t?.length&&!e.some(o=>o.kind==="airdrop"))return;for(const o of this.batches)o.count=0;const a=Math.min(n,.1);for(const o of this.hits)o.age+=n;for(const o of e)o.kind==="airdrop"&&this.land(o.at,i,r);if(t)for(let o=0;o<Math.min(t.length,Uo);o++){const c=t[o],l=1-xn.clamp(c.remaining/c.duration,0,1),h=c.id%2?1:-1,u=i?0:(l-da)*13.2,d=i?0:xn.smoothstep(l,.84,1),f=h*Math.PI*.43,m=Math.sin(f),x=Math.cos(f),g=Cu+d*1.35,p=i?0:Math.sin(l*Math.PI*2)*.075;if(this.put(this.drone,c.x+m*(u+d*2.6),g,c.z+x*(u+d*2.6),1,1,1,f,p),!i&&l>=da){const M=(l-da)/(1-da),y=1-(1-M)**2;for(let v=0;v<5;v++){const T=c.sites[v];if(!T)continue;const E=Math.atan2(c.x-T.x,c.z-T.z),A=(v-2)*.245,L=(Cu-.64)*(1-M*M);this.put(this.hull,xn.lerp(c.x+x*A,T.x,y),L+.027,xn.lerp(c.z-m*A,T.z,y),ko,ko,ko,E)}}}for(const o of this.hits){if(o.age>=8)continue;const c=Math.min(1,8-o.age);if(this.put(this.scar,o.x,.048,o.z,c,1,c,o.angle),!i){if(o.age<.35){const l=o.age/.35,h=.56+2.55*(1-(1-l)**2);this.put(this.ring,o.x,.078,o.z,h,1,h,0,0,12627342)}if(o.age<.68){const l=o.age/.68,h=4+Math.floor(o.detail*8);for(let u=0;u<h;u++){const d=o.angle+jc*u/h,f=.48+1.62*(1-(1-l)**2),m=(.24+Math.sin(l*Math.PI)*.44)*(1-l*l);this.put(this.smoke,o.x+Math.cos(d)*f,.13+l*.6,o.z+Math.sin(d)*f,m*1.7,m,m*1.33,d,l*.75,13285797)}}}}for(const o of this.chips){if(o.age>=2.15)continue;if(i){o.age=99;continue}o.age+=n,o.vy-=13.8*a,o.x+=o.vx*a,o.z+=o.vz*a,o.y+=o.vy*a;const c=o.size*.34+.035;o.y<=c&&(o.y=c,o.vy=o.vy<-.7?-o.vy*.44:0,o.vx*=.66,o.vz*=.66,o.spin*=.82);const l=o.size*Math.min(1,Math.max(0,(2.15-o.age)*3));this.put(this.rocks,o.x,o.y,o.z,l*1.7,l*.79,l*1.15,o.age*o.spin*.64,o.age*o.spin,o.tint)}this.group.visible=!1;for(const o of this.batches)o.count&&(this.group.visible=!0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0))}}const tr=4;class lM{group=new Ue;matrix=new Qt;box=new ni(1,1,1);warming=new wt(16756323);ready=new wt(16770728);rail=this.batch(this.box,6497829,Ia*tr);charge=this.batch(this.box,16756323,Ia*tr);trail=this.batch(this.box,16737595,La);core=this.batch(new Ar(1,8,6),16773036,La);constructor(){this.group.name="Machine pressure patterns",this.group.visible=!1}batch(t,e,n){const i=new vn(t,new He({color:e}),n);return i.instanceMatrix.setUsage(ke),i.count=0,i.frustumCulled=!1,this.group.add(i),i}draw(t,e,n){const i=t.find(o=>o.hp>0&&o.threat),r=i?.threat,a=e?.length??0;if(this.group.visible=!!r||a>0,this.rail.count=this.charge.count=0,this.core.count=this.trail.count=a,r){const o=n?.85:1-i.windup/r.duration;this.charge.material.color.copy(i.windup<=td?this.ready:this.warming);for(const{dx:c,dz:l,length:h}of r.rays){const u=h-.42;if(u<.16)continue;const d=Math.atan2(c,l);for(let f=0;f<tr;f++){const m=.42+u*(f+.44)/tr,x=r.from.x+c*m,g=r.from.z+l*m,p=u*.81/tr,M=.12+.09*o;this.place(this.rail,this.rail.count++,x,.081,g,M,p,d,.018),this.place(this.charge,this.charge.count++,x,.098,g,M*.52,p*.96,d,.016)}}this.rail.instanceMatrix.needsUpdate=this.charge.instanceMatrix.needsUpdate=!0}for(let o=0;o<a;o++){const{x:c,z:l,dx:h,dz:u}=e[o],d=Math.atan2(h,u);this.place(this.trail,o,c-h*.24,.23,l-u*.24,.16,n?.3:.53,d,.065),this.place(this.core,o,c,.27,l,.13,.2,d,.11)}a&&(this.core.instanceMatrix.needsUpdate=this.trail.instanceMatrix.needsUpdate=!0)}hide(){this.group.visible=!1}place(t,e,n,i,r,a,o,c,l){this.matrix.position.set(n,i,r),this.matrix.rotation.y=c,this.matrix.scale.set(a,l,o),this.matrix.updateMatrix(),t.setMatrixAt(e,this.matrix.matrix)}}const hM=[16770771,11527391,16762810,13289983,16772005,12179455,16777215,15188695],Rn=8,uM=Fs(0,.5,16),dM=Fs(.453,.5,32),fM=Fs(0,.5,4),Lu=new En(1,1),pM={clerk:1.28,courier:1.19,sludge:1.06,dozer:1.25,inspector:1.54,drone:1.93,replicator:1.6,permit:2.45,fund:2.42,market:2.66,developer:3.13};function rn(s,t){const{geometry:e,material:n}=De(s),i=new vn(e,n,t);return i.count=0,i.instanceMatrix.setUsage(ke),i.frustumCulled=!1,i}function Iu(s,t){const e=Object.keys(s),n={};for(const i of e)n[i]=rn(s[i],t);return n}class mM{group=new Ue;brush=new Qt;tint=new wt;back;bars;count=0;constructor(t){const e=new He({depthWrite:!1});this.back=new vn(Lu,e,Ye+Et*Ce),this.bars=new vn(Lu,e,this.back.instanceMatrix.count);for(const n of[this.back,this.bars])n.count=0,n.instanceMatrix.setUsage(ke),n.frustumCulled=!1,this.group.add(n);this.back.renderOrder=5,this.bars.renderOrder=6,this.brush.quaternion.copy(t)}put(t,e,n,i,r,a){const o=this.count++;this.brush.position.set(t,e,n),this.brush.scale.set(i,.109,1),this.brush.updateMatrix(),this.back.setMatrixAt(o,this.brush.matrix),this.back.setColorAt(o,this.tint.setHex(At));const c=(i-.064)*r;this.brush.position.set(t-(i-.064-c)/2,e+.011,n+.011),this.brush.scale.set(c,.061,1),this.brush.updateMatrix(),this.bars.setMatrixAt(o,this.brush.matrix),this.bars.setColorAt(o,this.tint.setHex(a))}show(){if(this.back.count=this.bars.count=this.count,this.count=0,!!this.back.count)for(const t of[this.back,this.bars])t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}function gM(s,t){const e=s.aim.x-s.x,n=s.aim.z-s.z,i=Math.hypot(e,n),r=i>.03?e/i:0,a=i>.03?n/i:-1;t.set(s.x+.61*r+.2*a,.86,s.z+.61*a-.2*r)}function xM(s){const t=new te([0,-.18,0,.21,.03,0,-.21,.03,0,-.15,.12,0,.15,.12,0,0,-.025,0],3),e=new Pe;e.setAttribute("position",t);const n=new He({color:12185087,side:mn,depthTest:!1,depthWrite:!1}),i=new we(e,n);return i.quaternion.copy(s),i.renderOrder=10,i}const vM={permit:16755817,fund:16768900,market:16745585,developer:16172889,drone:14455228};class _M{rings=new Qn(Ye*2,.88,5,dM);marks=new Qn(Ye*8,.86,5);ringCount=0;markCount=0;put(t,e){if(t.windup<=0)return;const n=ys[t.kind];if(!n||!t.impact){const{radius:c}=Me[t.kind];this.ring(t.impact??t,c+.76,t.kind==="courier"?16745817:Ht);return}const i=t.impact,{radius:r}=n,a=vM[t.kind]??Ht,o=e?.36:t.windup/n.windup;switch(this.ring(i,r,a),t.kind){case"permit":this.frame(i,r*(.53+.1*o),a);break;case"fund":this.ring(i,r*(.53+.28*o),a),this.ticks(i,r*.88,.43,a);break;case"market":this.ring(i,r*(.58+.31*o),a),this.ticks(i,r*.78,r*.44,a);break;case"developer":this.brackets(i,r*.83,a);break;case"drone":this.ring(i,r*(.29+.36*o),a),this.ticks(i,r*.85,.37,a);break}}ring(t,e,n){const i=e*2;this.rings.at(this.ringCount++,t.x,.059,t.z,i,i,n)}mark(t,e,n,i,r){this.marks.at(this.markCount++,t,.067,e,n,i,r)}frame(t,e,n){for(const i of[-e,e])this.mark(t.x+i,t.z,.12,e*2,n),this.mark(t.x,t.z+i,e*2,.12,n)}ticks(t,e,n,i){for(const r of[-e,e])this.mark(t.x+r,t.z,n,.108,i),this.mark(t.x,t.z+r,.108,n,i)}brackets(t,e,n){for(const i of[-1,1])for(const r of[-1,1])this.mark(t.x+i*e,t.z+r*(e-.23),.13,.57,n),this.mark(t.x+i*(e-.23),t.z+r*e,.57,.13,n)}show(){this.rings.show(this.ringCount),this.marks.show(this.markCount),this.ringCount=this.markCount=0}}class MM{permit=rn(q_,Ye);fund=rn(Y_,Ye);market=rn(j_,Ye);boom=rn($_,Ye);cable=rn(Z_,Ye);hook=rn(K_,Ye);meshes=[this.permit,this.fund,this.market,this.boom,this.cable,this.hook];joint=new Qt;put(t,e,n,i,r){const{kind:a,windup:o,impact:c}=t,l=ys[a]?.windup;if(!l||a==="drone")return;const h=o>0?1-o/l:0,u=Fn(0,.7,h),d=Fn(.82,1,h);switch(this.joint.rotation.set(0,n,0,"YXZ"),this.joint.scale.set(1,1,1),this.joint.position.set(t.x,e,t.z),a){case"permit":this.joint.position.y+=u*.22-d*.78,this.write(this.permit,r);break;case"market":this.joint.position.y+=t.open?.43:u*.26-d*.72,this.write(this.market,r);break;case"fund":{const f=.85+u*.16;this.joint.position.x+=Math.sin(n)*f,this.joint.position.y+=1.05,this.joint.position.z+=Math.cos(n)*f,this.joint.rotation.z=i?0:h*h*4.5,this.write(this.fund,r);break}case"developer":this.crane(t,e,n,c,u,r);break}}crane(t,e,n,i,r,a){const o=i?Math.max(.95,Math.hypot(i.x-t.x,i.z-t.z)):1.55,c=i?.52-r*.15:.63,l=.31+r*.79,h=e+1.4;this.joint.position.y=h,this.joint.rotation.x=-c,this.joint.scale.z=o/Math.cos(c),this.write(this.boom,a),this.joint.position.set(t.x+Math.sin(n)*o,h+Math.tan(c)*o,t.z+Math.cos(n)*o),this.joint.rotation.x=0,this.joint.scale.set(1,l,1),this.write(this.cable,a),this.joint.position.y-=l,this.joint.scale.y=1,this.write(this.hook,a)}write(t,e){const n=t.count++;this.joint.updateMatrix(),t.setMatrixAt(n,this.joint.matrix),t.setColorAt(n,e)}}const fa=192,zo=72;class yM{mesh;canvas=document.createElement("canvas");ctx;texture;positions=new cn(new Float32Array(Rn*12),3);cards=new Array(Rn);styles=new Array(Rn);corners;constructor(t){this.canvas.width=fa,this.canvas.height=zo*Rn,this.ctx=this.canvas.getContext("2d"),this.texture=new Va(this.canvas),this.texture.colorSpace=qe,this.texture.generateMipmaps=!1,this.texture.minFilter=gn,this.corners=[new D(-1.26,-.41,0),new D(1.26,-.41,0),new D(1.26,.41,0),new D(-1.26,.41,0)];for(const a of this.corners)a.applyQuaternion(t);const e=[],n=[];for(let a=0;a<Rn;a++){const o=a*4,c=1-a/Rn,l=1-(a+1)/Rn;e.push(0,l,1,l,1,c,0,c),n.push(o,o+1,o+2,o,o+2,o+3)}const i=new Pe;i.setAttribute("position",this.positions.setUsage(ke)),i.setAttribute("uv",new te(e,2)),i.setIndex(n);const r=new He({map:this.texture,transparent:!0,depthWrite:!1});this.mesh=new we(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8}show(t,e){if(this.mesh.visible=e&&t.length>0,!this.mesh.visible)return;let n=!1,i=!1;const r=Math.min(Rn,t.length);for(let a=0;a<r;a++){const o=t[a],c=this.cards[a];(c?.name!==o.name||this.styles[a]!==o.helped)&&(this.paint(o,a*zo),n=!0),c!==o&&(this.place(a,o),i=!0),this.cards[a]=o,this.styles[a]=o.helped}n&&(this.texture.needsUpdate=!0),i&&(this.positions.needsUpdate=!0),this.mesh.geometry.setDrawRange(0,r*6)}place(t,e){for(let n=0;n<this.corners.length;n++){const i=this.corners[n];this.positions.setXYZ(t*4+n,e.x+i.x,1.84+i.y,e.z+i.z)}}paint({name:t,helped:e},n){const i=this.ctx;i.clearRect(0,n,fa,zo),i.fillStyle="#294148",i.fillRect(6,n+2,fa-12,59),i.beginPath(),i.moveTo(84,n+59),i.lineTo(108,n+59),i.lineTo(96,n+71),i.fill(),i.fillStyle=e?"#a9dbb6":"#f6e1af",i.fillRect(8,n+4,fa-16,2),i.textAlign="center",i.textBaseline="middle",i.font="bold 31px sans-serif",i.fillText(t,96,n+24,166),i.font="bold 22px sans-serif",i.fillText(e?"HELPED":"NEEDS HELP",96,n+48)}}class bM{labels;models=[0,1,2].map(t=>rn(e=>tM(e,t),Rn));brush=new Qt;constructor(t){this.labels=new yM(t)}show(t,e,n){for(const l of this.models)l.count=0;const{phase:i,player:r,residents:a}=t,o=i!=="eviction"&&i!=="defeat"&&i!=="summary";this.labels.show(a,o);const c=o?Math.min(Rn,a.length):0;for(let l=0;l<c;l++){const h=a[l],u=r.x-h.x,d=r.z-h.z,m=u*u+d*d<12?Math.atan2(u,d):Math.atan2(-h.x,1-h.z),x=n?0:Math.sin(e*2.2+l*2.1)*.018;this.brush.position.set(h.x,0,h.z),this.brush.rotation.set(0,m,x),this.brush.updateMatrix();const g=this.models[l%this.models.length];g.setMatrixAt(g.count++,this.brush.matrix)}for(const l of this.models)l.count&&(l.instanceMatrix.needsUpdate=!0);return c}}function SM(s,t){const e=s.gates.reduce((n,i)=>i.x<n.x?i:n).z;for(const n of[0,-1,1,-2,2]){const i=e+n,r=zt(.5-Et/2,i);let a=r;for(;a<r+Et;){const{ground:o,solid:c}=s.tiles[a];if(c||t.has(a)||o!=="road"&&o!=="rail")break;a++}if(a===r+Et)return i}return e}function wM({player:s,map:t,deployables:e}){const n=new Map;for(const f of e)n.set(zt(f.x,f.z),f.kind);const i=SM(t,n),r=f=>{const m=n.get(f);return t.tiles[f].solid||m==="barrier"||m==="planter"},a=new Ss;for(let f=0;f<t.tiles.length;f++)t.tiles[f].z===i&&!r(f)&&a.seed(f,0);a.fill(r);const o=[s];let c=zt(s.x,s.z);for(;a.distance[c]>1;)c=a.next(c),o.push(t.tiles[c]);const l=a.distance[c]>=0?t.tiles[a.next(c)]:{x:s.x},h=o[o.length-1].z<=i?1:-1;o.push({x:l.x,z:i-.95*h}),o.push({x:l.x,z:i-.28*h});let u=0;for(let f=1;f<o.length;f++)u+=Math.hypot(o[f].x-o[f-1].x,o[f].z-o[f-1].z);const d={x:l.x+h*.34,z:i};return{points:o,length:u,stop:d,facing:h*Math.PI/2,direction:h}}const Du=Et/2+9.5;class EM{group=new Ue;passenger=new Qt;aboard=!1;travel=0;hatch=De(nM);wheels=rn(iM,4);axle=new Qt;route;duration=0;constructor(){this.group.add(De(eM),this.hatch,this.wheels),this.turnWheels(0)}update(t,e){const n=t.phase==="defeat";if(!n&&t.phase!=="eviction"){this.group.visible=!1,this.route=void 0,this.aboard=!1,this.travel=0;return}this.route||(this.route=wM(t),this.duration=t.timer);const i=this.route,r=n?1-t.timer/this.duration:t.stamp,a=Fn(n?.03:.33,n?.48:.64,r),o=Fn(n?.68:.79,.99,r),c=Fn(n?.42:.58,n?.51:.66,r),l=Fn(n?.61:.73,n?.68:.79,r),h=c*(1-l),u=i.direction,d=-u*Du,f=u*Du,m=xn.lerp(d,i.stop.x,a)+(f-i.stop.x)*o;this.group.position.set(m,0,i.stop.z),this.group.rotation.y=i.facing,this.group.visible=a>0&&o<1,this.hatch.position.set(h*.11,0,h*-.66),this.turnWheels(e?0:Math.abs(m-d)/.265);const x=Fn(n?.07:.35,n?.62:.74,r);this.travel=x*i.length,this.aboard=x>=1,this.followPath(i,this.travel),this.passenger.position.y=Fn(.91,1,x)*.24}turnWheels(t){if(this.wheels.count&&this.axle.rotation.x===t)return;this.axle.rotation.x=t;let e=0;for(const n of[-.56,.56])for(const i of[-.85,.85])this.axle.position.set(n,.272,i),this.axle.updateMatrix(),this.wheels.setMatrixAt(e++,this.axle.matrix);this.wheels.count=e,this.wheels.instanceMatrix.needsUpdate=!0}followPath(t,e){const{points:n}=t;for(let i=1;i<n.length;i++){const r=n[i-1],a=n[i],o=a.x-r.x,c=a.z-r.z,l=Math.hypot(o,c);if(e>l&&i<n.length-1){e-=l;continue}const h=l>0?Math.min(1,e/l):1;this.passenger.position.set(r.x+o*h,0,r.z+c*h),this.passenger.rotation.y=Math.atan2(o,c);break}}}class TM{group=new Ue;worker=new Ue;body=De(Q_);legs=[De(Tu),De(Tu)];badge;transport=new EM;perfume=De(t=>{t.part("bevel",0,.27,0,.39,.5,.28,vs),t.box(0,.29,.14,.25,.235,.027,me),t.box(0,.325,.16,.15,.038,.015,vs),t.box(0,.254,.16,.09,.021,.015,At),t.part("tube",0,.55,0,.155,.13,.155,Ht),t.box(0,.64,0,.16,.13,.155,At)});scrap=[rn(t=>{t.part("tube",0,0,0,.85,.53,.85,7501950),t.part("tube",0,.28,0,.43,.13,.43,15790315)},cr),rn(t=>{t.part("bevel",0,0,0,1.19,.13,.88,16777215),t.part("box",.02,.135,.32,.91,.19,.15,10661299,-.26,0,-.14),t.box(-.31,.098,-.14,.14,.09,.14,15194555),t.box(.29,.098,-.14,.14,.09,.14,15194555)},cr),rn(t=>{t.part("bevel",0,0,0,.78,.43,.82,6976128);for(const e of[-.25,0,.25])t.part("box",e,.21,.24,.16,.31,.46,15194555,.47,0,e*.9);t.box(0,.045,-.41,.64,.12,.12,4409685)},cr)];enemies=Iu(qd,Ye);mast=rn(t=>{t.box(0,.1,0,.046,.32,.046,At),t.part("bevel",0,.29,0,.18,.13,.18,Ht)},Ye);fins=rn(t=>{for(const e of[-1,1])t.part("box",e*.14,.055,0,.075,.25,.22,10674390,-.32,0,e*-.22)},Ye);defenses=Iu(J_,Et*Ce);instances=[...Object.values(this.enemies),...Object.values(this.defenses),this.mast,this.fins];tools=new MM;neighbors;brush=new Qt;shade=new wt;damp=new wt(Oe);bars;shadows=new Qn(Ye+Rn+2,.28,1,uM);danger=new _M;cursor=new Qn(15,.86,5);symbols=new Qn(4,.94,6,fM);buildMarks=new Qn(ad,.78,5,Fs(.36,.5,4));ghostMaterial=new He({transparent:!0,opacity:.43,depthWrite:!1});ghost;constructor(t){this.badge=xM(t),this.neighbors=new bM(t),this.bars=new mM(t),this.ghost=new we(this.defenses.planter.geometry,this.ghostMaterial),this.ghost.renderOrder=7,this.worker.add(this.body,...this.legs),this.legs[0].position.set(-.164,.445,0),this.legs[1].position.set(.164,.445,0),this.group.add(this.worker,this.badge,this.transport.group,this.perfume,this.ghost,this.bars.group),this.group.add(this.cursor.mesh,this.symbols.mesh,this.shadows.mesh,this.buildMarks.mesh),this.group.add(this.danger.rings.mesh,this.danger.marks.mesh),this.group.add(this.neighbors.labels.mesh,...this.neighbors.models),this.group.add(...this.instances,...this.tools.meshes,...this.scrap)}animateWorker(t,e,n){const{player:i,phase:r}=t,a=r==="eviction"||r==="defeat",o=this.transport;o.update(t,n);const c=i.aim.x-i.x,l=i.aim.z-i.z;let u=i.moving?Math.sin(e*21):0;a&&!n&&!o.aboard&&(u=Math.sin(o.travel*8.5));const d=n?0:Math.abs(u)*.065;a?(this.worker.position.copy(o.passenger.position),this.worker.position.y+=d,this.worker.rotation.y=o.passenger.rotation.y):(_s(this.worker,i,d),this.worker.rotation.y=Math.hypot(c,l)>.03?Math.atan2(c,l):Math.PI),this.worker.rotation.x=!n&&r==="defeat"?.12:0,this.worker.visible=r!=="summary"&&!o.aboard,this.badge.visible=!a&&this.worker.visible,_s(this.badge,i,1.64+d),this.badge.material.color.setHex(i.hurt>0?16165257:11529471),this.legs[0].rotation.x=u*.55,this.legs[1].rotation.x=-u*.55}shapeEnemy(t,e,n){const i=this.enemies[t.kind],r=i.count++,o=(n?0:e)*8+t.id*2.39,{mass:c}=Me[t.kind];let l=c>3?.017:.036;const h=t.kind==="sludge";t.kind==="drone"?l=t.windup>0?1:.96+Math.sin(o*.71)*.13:h?l=n?.018:.018+Math.sin(o*1.47)*.008:l*=1+Math.sin(o),this.brush.position.set(t.x,l,t.z);const u=t.impact?Math.atan2(t.impact.x-t.x,t.impact.z-t.z):t.facing,d=n||c>=7?0:Math.sin(o)*(h?.015:.038/c);this.brush.rotation.set(0,u,d);const f=t.livery,m=t.airdropped?.76:1,x=c>3?1:.91+(f>>3&7)*.025,g=c>3?1:.93+(f>>6&7)*.022;if(this.brush.scale.set(x*m,g*m,m),this.brush.updateMatrix(),i.setMatrixAt(r,this.brush.matrix),this.shade.setHex(hM[f&7]).lerp(this.damp,t.wet*.46),i.setColorAt(r,this.shade),this.tools.put(t,l,u,n,this.shade),t.kind==="clerk"||t.kind==="courier"||t.kind==="inspector"){const p=f>>9&3;if(p>1)return;const M=p===0?this.mast:this.fins,y=t.kind==="clerk"?.98:t.kind==="courier"?.62:1.32;this.brush.translateY(y*g*m),this.brush.translateZ(-.1*m),this.brush.updateMatrix(),M.setMatrixAt(M.count++,this.brush.matrix)}}drawFleet(t,e,n){for(const o of this.instances)o.count=0;for(const o of this.tools.meshes)o.count=0;let i=0;if(this.worker.visible){const{x:o,z:c}=this.worker.position;this.shadows.at(i++,o,.051,c+.1,.91,.64,At)}if(this.transport.group.visible){const{position:{x:o,z:c},rotation:{y:l}}=this.transport.group;this.shadows.at(i++,o,.031,c,1.55,2.64,At,l)}const r=this.neighbors.show(t,e,n);for(let o=0;o<r;o++){const c=t.residents[o];this.shadows.at(i++,c.x,.044,c.z+.07,.67,.46,At)}const a=t.phase==="combat";for(const o of t.enemies){this.shapeEnemy(o,e,n||!a);const{radius:c,mass:l}=Me[o.kind],h=o.airdropped?.76:1;if(this.shadows.at(i++,o.x+.08,.045,o.z+.12,c*2.37*h,c*1.8*h,At),a&&this.danger.put(o,n),o.hp===o.capacity&&l<7)continue;const u=pM[o.kind]*h;this.bars.put(o.x,u,o.z,c*2.4,o.hp/o.capacity,o.wet>.45?Oe:15767913)}this.danger.show(),this.shadows.show(i);for(const o of t.deployables){const c=this.defenses[o.kind];this.brush.position.set(o.x,0,o.z),this.brush.rotation.set(0,0,0),this.brush.scale.set(1,1,1),this.brush.updateMatrix(),c.setMatrixAt(c.count++,this.brush.matrix),o.hp<o.capacity&&this.bars.put(o.x,1,o.z,.83,o.hp/o.capacity,Ht)}this.bars.show(),this.uploadFleet(this.instances),this.uploadFleet(this.tools.meshes)}uploadFleet(t){for(const e of t)e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0))}feedback(t,e,n,i){const{build:r,player:a,phase:o,pickup:c}=t,l=i?.preview;let h=0;for(const m of i?.suggestions??[]){if(l?.at.x===m.x&&l.at.z===m.z)continue;const x=Ut?.32:.56;this.buildMarks.at(h++,m.x,.06,m.z,x,x,Ut?3567202:2592360,Math.PI/4)}this.buildMarks.show(h);let u=0,d=0;this.ghost.visible=!1;const f=o==="prep"||o==="combat";if(f&&c){const m=n?.21:.21+Math.sin(e*4)*.11;_s(this.perfume,c,m),this.perfume.rotation.y=n?.43:e*1.7,this.symbols.at(d++,c.x,.06,c.z,.86,.86,Ht)}if(this.perfume.visible=f&&!!c,l&&r){const{x:m,z:x}=l.at,g=l.valid?9757865:15560292;this.ghost.visible=l.valid||!Ut,this.ghost.geometry=this.defenses[r].geometry,this.ghostMaterial.color.setHex(g),this.ghostMaterial.depthTest=l.valid,_s(this.ghost,l.at,.031);for(const p of[-.47,.47])this.cursor.at(u++,m+p,.065,x,.045,.94,g),this.cursor.at(u++,m,.066,x+p,.94,.045,g);l.valid||(this.cursor.at(u++,m,.069,x,.049,.84,g,Math.PI/4),this.cursor.at(u++,m,.07,x,.049,.84,g,-Math.PI/4))}else if(f&&!r){const{x:m,z:x}=a.aim,g=Math.hypot(m-a.x,x-a.z);if(g>.8&&Math.abs(m)<Et/2&&Math.abs(x)<Ce/2){const p=a.spraying?Oe:tn;for(const M of[-.26,.26])this.cursor.at(u++,m+M,.082,x,.19,.035,p),this.cursor.at(u++,m,.082,x+M,.035,.19,p);this.symbols.at(d++,m,.084,x,.104,.104,me)}if(g>.14){const p=(m-a.x)/g,M=(x-a.z)/g,y=Math.min(g,.98);this.symbols.at(d++,a.x+y*p,.067,a.z+y*M,.27,.34,Oe,Math.atan2(p,M))}}this.cursor.show(u),this.symbols.show(d)}draw(t,e,n,i,r=!1){this.animateWorker(t,e,n),this.drawFleet(t,e,n);for(const a of this.scrap)a.count=0;for(const a of t.scrap?.parts??[]){if(n&&a.shape!==1)continue;const o=this.scrap[a.shape],c=o.count++,l=Math.min(1,(a.life-a.age)*2.8);this.brush.scale.setScalar(a.size*l),n?(this.brush.position.set(a.originX,.08,a.originZ),this.brush.rotation.set(0,a.originX*3,0)):(this.brush.position.set(a.x,a.y,a.z),this.brush.rotation.set(a.angle,a.angle*.6,a.angle*.33)),this.brush.updateMatrix(),o.setMatrixAt(c,this.brush.matrix),o.setColorAt(c,this.shade.setHex(a.color))}this.uploadFleet(this.scrap),this.neighbors.labels.mesh.visible=!r,this.feedback(t,e,n,i)}}const hi=112,Yd=Math.PI*2;function Uu(s,t){const e=[],n=[],i=[],r=new wt;for(const[o,[c,l,h]]of s.entries())for(let u=0;u<hi;u++){const d=u*Yd/hi,f=Math.max(0,bs(d)+c);if(e.push(f*Math.cos(d),l,f*Math.sin(d)),r.setHex(h).multiplyScalar(.94+.06*ne(u,o,24)),n.push(r.r,r.g,r.b),o===0)continue;const m=(o-1)*hi+u,x=(o-1)*hi+(u+1)%hi;i.push(m,x,m+hi,x,x+hi,m+hi)}const a=new Pe;return a.setAttribute("position",new te(e,3)),a.setAttribute("color",new te(n,3)),a.setIndex(i),a.computeVertexNormals(),new we(a,t)}const AM=new Sr({vertexColors:!0});class CM{group=new Ue;time={value:0};seaMaterial=new He({vertexColors:!0});beach;sea;constructor(t){const e=t==="canada";this.beach=Uu([[-xi-1,-.07,10263426],[-2.87,-.055,e?11912378:10857863],[-2.78,.006,e?9349800:11903360],[-2.68,.007,e?10663085:13021580],[-1.4,.007,e?11319987:13285266],[-1.28,.008,e?12437956:14864293],[-.48,.008,e?12831683:15192739],[.74,-.075,e?12503752:14469279],[1.32,-.36,e?10400172:12891530],[1.85,-.65,e?8494492:9608835]],AM),this.seaMaterial.onBeforeCompile=n=>{n.uniforms.uSurfClock=this.time,n.vertexShader=`varying vec2 vSea;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vSea = position.xz;`),n.fragmentShader=`varying vec2 vSea; uniform float uSurfClock;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
         float a = atan(vSea.y,vSea.x);
         float edge = length(vSea) - (${xi.toFixed(1)} + .43*sin(3.*a+.58) + .26*cos(5.*a-.8));
         float crest = sin(edge*5.2 + uSurfClock*1.35 + .35*sin(a*22.+uSurfClock*.5));
         float shoal = smoothstep(.3,1.3,edge)*(1.-smoothstep(2.,5.,edge));
         float breaks = smoothstep(-.45,.35,sin(a*16.+edge)+.68*sin(a*41.-uSurfClock*.35));
         float foam = smoothstep(.72,.97,crest)*shoal*(.2+.63*breaks);
         float rip = sin(vSea.x*2.7 + vSea.y*5.8 + uSurfClock*1.07 + sin(vSea.y*1.7 - vSea.x*.5));
         diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.72,.93,.9), foam);
         diffuseColor.rgb += .023*smoothstep(.78,.97,rip)*smoothstep(1.7,4.,edge) * (.5+.5*sin(vSea.x*.78-vSea.y*.81+uSurfClock*.29)); `)},this.sea=Uu([[.36,-.49,e?7904155:8436142],[2.4,-.49,e?6853531:6464927],[5,-.49,e?5537421:4357769],[12,-.49,e?4549501:3563380],[155,-.49,e?4549501:3563380]],this.seaMaterial),this.group.add(this.sea,this.beach)}update(t,e){this.time.value=e?0:t}dispose(){this.sea.geometry.dispose(),this.beach.geometry.dispose(),this.seaMaterial.dispose()}}function RM(s){for(const r of[.48,1.17,2.15,2.82,3.64,4.13,5.09,5.76]){const a=bs(r)-2.61,o=a*Math.cos(r),c=a*Math.sin(r),l=-r-Math.PI/2,h=Math.sin(r),u=-Math.cos(r);s.part("box",o,.27,c,1.14,.085,.29,9858384,0,l),s.part("box",o-Math.cos(r)*.12,.43,c-Math.sin(r)*.12,1.14,.16,.063,11501657,0,l);for(const d of[-.38,.38])s.part("box",o+d*h,.125,c+d*u,.065,.25,.24,At,0,l)}const t=-.81,e=bs(t)+2.85,n=Math.cos(t)*e,i=Math.sin(t)*e;s.part("rock",n,-.43,i,2.9,1.33,2.4,8225140,0,.3),s.part("bevel",n,.28,i,1.05,.64,1.05,9799799),s.part("bevel",n,.95,i,.83,.97,.83,me),s.part("bevel",n,1.59,i,.72,.38,.72,en),s.part("bevel",n,1.96,i,.66,.52,.66,me),s.part("tube",n,2.26,i,.86,.09,.86,At),s.part("tube",n,2.49,i,.5,.42,.5,16762983),s.part("bevel",n,2.76,i,.78,.17,.78,en),s.part("tube",n,2.95,i,.05,.32,.05,At);for(let r=0;r<34;r++){const a=Yd*(r+ne(r,5,12)*.46)/34,o=bs(a)+.48+ne(r,3,7)*1.95,c=.26+ne(r,5,22)*.71;s.part("rock",Math.cos(a)*o,-.36,Math.sin(a)*o,c*1.29,c*.66,c,Zt(9542026,.8+ne(r,3,12)*.36),0,a)}}const zn=8,Be=128;function Cr(s){const t=s%zn/zn,e=1-Math.floor(s/zn)/zn,n=4/(zn*Be);return[t+n,e-1/zn+n,t+1/zn-n,e-n]}const pa=Cr(0);function PM(s){let t=s>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function No(s){const t=Math.round(s);return"rgb("+t+","+t+","+t+")"}function LM(s,t,e){const n=s.createImageData(Be,Be);for(let i=0;i<n.data.length;i+=4){const r=i/4%Be,a=Math.max(0,1-Math.min(Math.abs(r-31),Math.abs(r-94))/18),o=229+(e()-.5)*28-11*a;n.data[i]=n.data[i+1]=n.data[i+2]=o,n.data[i+3]=255}if(s.putImageData(n,0,0),t%4===2){s.strokeStyle="#aaa7a1",s.lineWidth=1.7;let i=18+e()*36,r=18+e()*24;s.beginPath(),s.moveTo(i,r);for(let a=0;a<8;a++)i+=e()*12-2,r+=e()*9+1,s.lineTo(i,r);s.stroke()}if(t===17){s.save(),s.translate(62,64),s.fillStyle="#494e50",s.beginPath(),s.arc(0,0,23,0,Math.PI*2),s.fill(),s.strokeStyle="#f1ead5",s.lineWidth=2,s.beginPath(),s.arc(0,0,21,.15,3.9),s.stroke(),s.fillStyle="#919695",s.beginPath(),s.arc(0,0,17,0,Math.PI*2),s.fill(),s.rotate(-.45);for(let i=-10;i<=10;i+=5){const r=Math.sqrt(140-i*i);s.fillStyle="#41494b",s.fillRect(-r,i,r*2,2.4)}s.restore()}else if(t===18){s.fillStyle="#b7b9b6",s.fillRect(20,33,75,58),s.strokeStyle="#9b9e9a",s.lineWidth=2,s.strokeRect(20,33,75,58),s.strokeStyle="#c9c9c1",s.lineWidth=1.2;for(let i=0;i<13;i++){const r=24+e()*65,a=38+e()*45;s.beginPath(),s.moveTo(r,a),s.lineTo(r+2,a+1),s.stroke()}}}function IM(s,t,e){s.fillStyle="#9f9e9a",s.fillRect(0,0,Be,Be);const n=t?5:2,i=t?41:61,r=Be-8,a=r/n;for(let o=-1;o<=n;o++)for(let c=-1;c<=Math.ceil(r/i);c++){const l=4+c*i+(o&1)*i/2,h=4+o*a;s.fillStyle=No(241+e()*13),s.fillRect(l+.8,h+.7,i-1.5,a-1.6),s.fillStyle=No(215+e()*27),s.fillRect(l+1.8,h+2.1,i-3.2,a-3.7),s.fillStyle=No(164+e()*17),s.fillRect(l+2,h+a-2.6,i-2.9,1.4)}s.fillStyle="rgba(77,70,62,0.12)";for(let o=0;o<475;o++)s.fillRect(e()*Be,e()*Be,1+e()*1.2,1)}function DM(s,t,e){s.fillStyle=t?"#f5f7f5":"#f1f3eb",s.fillRect(0,0,Be,Be);for(let n=0;n<(t?26:84);n++){const i=e()*Be,r=e()*Be;s.lineWidth=t?1.8:1,s.strokeStyle=t?"rgba(147,171,185,0.27)":"rgba(80,113,77,0.28)",s.beginPath(),t?(s.moveTo(i,r),s.quadraticCurveTo(i+4,r-2,i+7+e()*7,r-1)):(s.moveTo(i-2,r-2),s.lineTo(i,r+1),s.lineTo(i+1.6,r-3)),s.stroke()}}class UM{material;constructor(){const t=document.createElement("canvas");t.width=t.height=Be*zn;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=n.height=Be;const i=n.getContext("2d");e.fillStyle="#fff",e.fillRect(0,0,t.width,t.height);for(let a=1;a<51;a++){const o=PM(a*8971);a<=18?LM(i,a,o):a<35?IM(i,a>=27,o):DM(i,a>=43,o),e.drawImage(n,a%zn*Be,Math.floor(a/zn)*Be)}const r=new Va(t);r.colorSpace=qe,r.anisotropy=2,this.material=new Sr({map:r,vertexColors:!0,flatShading:!0})}dispose(){this.material.map?.dispose(),this.material.dispose()}}function kM(s,t){const e=ne(s,t,132);return e<.022?17:e>.956?18:1+Math.floor(ne(s,t,120)*16)}const $c=10585708,zM=4737349,Fo=15717537;function NM(s,t,e,n){const{x:i,z:r}=t,a=(n==="europe"?27:19)+Math.floor(ne(i,r,11)*8);s.tile(i,.002,r,Zt(e,.98+ne(i,r,4)*.07),Cr(a))}function ku(s,t,e,n){const{x:i,z:r,ground:a}=t,o=Ut?Ko(t).alongX:Math.abs(r)<Jo[n].cross||a==="rail";if(s.tile(i,-.005,r,Zt(e,.97+ne(i,r,4)*.055),Cr(kM(i,r)),o),Ut){const{alongZ:d,alongX:f,streetX:m,streetZ:x}=Ko(t);if(d&&!f&&i===m+.5&&Math.floor(r)%2===0?s.box(m,.006,r,.067,.009,.68,Fo):f&&!d&&r===x-.5&&Math.floor(i)%2===0&&s.box(i,.006,x,.68,.009,.067,Fo),d&&Math.abs(r-x)===1.5)for(const g of[-.32,0,.32])s.box(i+g,.008,r,.13,.01,.54,14866107);return}const{avenue:c,cross:l}=Jo[n],h=Math.abs(i)<c,u=Math.abs(r)<l;if(a==="rail"){for(const d of[-.25,.25])s.box(i,.008,r+d,1,.011,.075,zM),s.box(i,.017,r+d,1,.009,.026,11773582);for(const d of[-.31,.29])s.box(i+d,.003,r,.072,.011,.78,6642512)}else if(h&&!u&&i===.5&&Math.floor(r)%2===0){const d=n==="canada"?15778636:15193509;s.box(0,.006,r,.067,.009,.68,d),n==="canada"&&s.box(.13,.006,r,.04,.009,.68,d)}else u&&!h&&r===-.5&&Math.floor(i)%2===0&&s.box(i,.005,0,.61,.009,.057,Fo);if(h&&Math.abs(r)===l+.5)for(const d of[-.32,0,.32])s.box(i+d,.008,r,.14,.01,.54,14866107);if(n==="canada"&&h&&!u&&Math.abs(i)===c-.5){const d=.14+ne(i,r,7)*.2;s.box(i+Math.sign(i)*.28,.003,r,d,.012,.98,10663100)}}function FM(s,t,e,n){const{x:i,z:r}=t,a=ne(i,r,13),o=n==="canada",c=(o?43:35)+Math.floor(a*8),l=Math.sin(i*.52+r*.28)*.04+Math.cos(r*.64-i*.18)*.025;if(s.tile(i,-.001,r,Zt(e,.98+l+a*.04),Cr(c)),t.solid){o&&VM(s,t);return}if(a<.12){const h=r<0&&Math.abs(i)>12?1.2+a:.33+a;Ds(s,i+.24,r-.18,h,o,a*30)}else if(a>.67)for(let h=0;h<3;h++){const u=i+ne(i,r,h+7)*.58-.29,d=r+ne(i,r,h+31)*.58-.29;s.part("rock",u,.054,d,.29,.15,.2,o?14739426:Zt(e,.61+h*.09),0,h)}}function OM(s,{x:t,z:e}){s.box(t,-.039,e,.996,.071,.996,Zt($c,.83+ne(t,e,77)*.21));for(const n of[-.24,.24])s.box(t+n,.008,e,.105,.011,.93,Zt($c,.74));ne(t,e,78)>.67&&s.part("rock",t-.24,.06,e+.26,.19,.16,.21,7761764)}function BM(s,t){const e=t==="canada";for(const n of[-14.04,-7.9,-3.2,3.9,8.6,14.06])Ds(s,n,-11.39,.87+ne(n,-11.39,3)*.53,e,n*2),Ba(s,n+.44,-11.36);for(const n of[-13.7,-5.3,5.75,12.35])Ds(s,n,11.2,.54+ne(n,11.2,3)*.28,e,n*3),Ba(s,n+.56,11.47);t==="europe"&&GM(s)}function HM(s){for(const{angle:t,c:e}of[{angle:2.72,c:12807240},{angle:-.35,c:14600350}]){const n=bs(t)+3.5,i=n*Math.cos(t),r=n*Math.sin(t),a=-.41;s.part("bevel",i,a-.11,r,.88,.27,2.21,e,Math.PI,.05),s.part("bevel",i,a+.029,r,.73,.073,1.97,15325366),s.box(i,a+.055,r+.19,.51,.05,.82,8413268),s.box(i,a+.395,r+.17,.044,.7,.047,me),s.part("ridge",i+.13,a+.167,r+.14,.43,.52,.028,15588290,0,0,-.19);for(let o=0;o<3;o++)s.box(i-.29+o*.29,-.47,r+1.25,.192,.02,.09+o*.06,8497316)}}function GM(s){for(const n of[-.25,.25])s.box(16.8,.04,-2.5+n,3.3,.06,.048,7171162);s.box(16.8,.45,-2.5,2.65,.34,.78,11893563),s.box(16.8,.74,-2.5,2.49,.43,.77,14663035),s.box(16.8,.97,-2.5,2.54,.12,.87,5660244);for(let n=-3;n<=3;n++)s.box(16.8+n*.33,.74,-2.5+.391,.23,.24,.034,4085076),s.box(16.8+n*.33,.57,-2.5+.404,.22,.031,.035,me);for(const n of[-.82,.82])s.part("tube",16.8+n,.23,-2.5+.22,.27,.61,.27,At,Math.PI/2);for(const n of[-.28,.29])s.part("box",16.8+n,1.16,-2.5,.42,.047,.035,At,0,0,n>0?-.67:.67);s.box(16.8,1.336,-2.5,.45,.046,.08,At)}function VM(s,{x:t,z:e}){for(let n=0;n<3;n++){const i=(n-1)*.31,r=(ne(t,e,40+n)-.5)*.41,a=.28+ne(t,e,n)*.29,o=Zt(15003373,.88+n*.055);s.part("rock",t+i,a*.37,e+r,.6,a,.73,o,0,n)}}function WM(s,t){const e=Math.abs(t.x)>Math.abs(t.z),n=Math.sign(e?t.x:t.z),i=t.x+(e?n*.37:0),r=t.z+(e?0:n*.37),a=e?3:2.67,o=e?-n*Math.PI/2:n>0?Math.PI:0,c=e?0:1,l=e?1:0;s.part("box",i,.065,r,a,.13,.32,At,0,o);for(let h=-3;h<=3;h++){const u=i+c*h*.35,d=r+l*h*.35;s.part("box",u,.136,d,.18,.018,.265,Ht,0,o+.26)}for(const h of[-a*.53,a*.53]){const u=i+c*h,d=r+l*h;s.part("bevel",u,.24,d,.48,.47,.54,At),s.box(u,.52,d,.24,.15,.27,12672838),s.box(u,.607,d,.27,.035,.31,Ht)}}function XM(s,{x:t,z:e}){s.part("bevel",t,.13,e,.86,.22,.66,At),s.box(t,.5,e,.72,.72,.51,vs),s.box(t,.82,e,.9,.41,.57,me),s.box(t,.802,e+.297,.72,.29,.04,At),s.box(t,.808,e+.324,.6,.21,.025,7685691),s.box(t-.183,.805,e+.343,.044,.123,.018,me),s.part("box",t-.111,.808,e+.343,.065,.031,.018,me,0,0,-.5),s.box(t+.053,.836,e+.343,.169,.021,.018,me),s.box(t+.02,.779,e+.343,.103,.021,.018,vs),s.box(t+.28,1.1,e-.1,.031,.22,.031,At),s.part("ball",t+.28,1.25,e-.1,.105,.105,.105,vs),s.box(t,.48,e+.273,.45,.12,.039,me),s.box(t+.063,.48,e+.3,.21,.024,.018,vs)}function qM(s,t){const{x:e,z:n,w:i,d:r}=t;for(let a=0;a<14;a++){const o=ne(e,n,100+a)-.5,c=ne(e,n,200+a)-.5,l=Math.max(.22,.72-Math.hypot(o,c)),h=a%3?9799798:8933705;s.part("rock",e+o*i,l/2,n+c*r,.62,l,.55,h,.35,a*.57)}for(const a of[-.41,.41])s.box(e+a*i,.33,n+r/2,.08,.68,.1,At);s.box(e,.53,n+r/2,i*.85,.23,.096,en);for(let a=-3;a<4;a++)s.part("box",e+a*.35,.53,n+r/2+.056,.15,.23,.024,Ht,0,0,-.32)}function YM(s,{x:t,z:e,w:n,d:i}){s.box(t,.041,e,n*.97,.096,i*.97,$c),s.box(t,.17,e,n*.55,.27,i*.53,9213073);for(const r of[-1,1]){const a=t+r*n*.34;s.box(a,.82,e-i*.32,.12,1.64,.12,en),s.box(a,.82,e+i*.32,.12,1.64,.12,en),s.box(a,1.47,e,.12,.12,i*.69,Ht),s.box(a,.55,e,.12,.12,i*.69,Ht),s.box(a,.18,e+i*.32,.29,.36,.28,At)}s.box(t,1.47,e-i*.32,n*.72,.12,.12,Ht),s.box(t,.55,e+i*.32,n*.73,.19,.12,en);for(let r=-3;r<=3;r++)s.part("box",t+r*n*.094,.55,e+i*.32+.065,.1,.17,.022,Ht,0,0,-.3)}function jM(s,t){const e=document.createElement("canvas");e.width=512,e.height=92;const n=e.getContext("2d");n.fillStyle="#263d40",n.fillRect(0,0,512,92),n.fillStyle="#f6eacf",n.fillRect(4,4,504,84),n.fillStyle="#e6ab44",n.fillRect(4,4,79,84),n.fillStyle="#263d40",n.font="bold 43px monospace",n.textBaseline="middle",n.textAlign="center",n.fillText(String(t+1).padStart(2,"0"),44,49),n.textAlign="left",n.font="bold 39px sans-serif",n.fillText(s,100,48,390);const i=new Va(e);i.colorSpace=qe;const r=new Nm(new Td({map:i,depthTest:!1,depthWrite:!1}));return r.renderOrder=8,r.scale.set(3.55,.638,1),r}const zu=new En(1,1),$M=new He({color:At,depthWrite:!1,depthTest:!1});class ZM{group=new Ue;original;closed;site;towers;marker;back;fill;constructor(t,e,n,i){this.original=De(a=>{e===2?X_(a,t,n):Xd(a,t,n,!0)}),this.closed=De(a=>qM(a,t)),this.site=De(a=>YM(a,t)),this.towers=De(a=>Xc(a,t,e,n==="canada")),this.marker=jM(t.name,e);const r=e===2?1.65:3.16;_s(this.marker,t,r),this.back=new we(zu,$M),this.fill=new we(zu,new He({color:Ht,depthTest:!1,depthWrite:!1}));for(const a of[this.back,this.fill])a.quaternion.copy(i),_s(a,t,r-.39),a.position.z+=.06;this.back.scale.set(3.55,.17,1),this.fill.scale.set(3.44,.093,1),this.back.renderOrder=8,this.fill.renderOrder=9,this.group.add(this.original,this.closed,this.site,this.towers,this.marker,this.back,this.fill)}update(t,e,n,i,r){const a=Fn(.31,.72,e),o=t.hp>0,c=a>0;this.original.visible=o&&!t.construction&&!c,this.closed.visible=!o&&!t.construction&&!c,this.site.visible=!!t.construction&&!c,this.towers.visible=c,this.towers.scale.y=n?1:.16+a*.84,this.marker.visible=!c&&!i,this.back.visible=this.fill.visible=!c&&!i&&r;const l=Math.max(0,t.hp/t.capacity);this.fill.scale.x=3.44*l,this.fill.position.x=t.x-1.72*(1-l),this.fill.material.color.setHex(l>.55?Ht:l>.25?14909763:en),this.marker.material.color.setHex(t.construction?15907953:o?16777215:13667191)}dispose(){this.original.geometry.dispose(),this.closed.geometry.dispose(),this.site.geometry.dispose(),this.towers.geometry.dispose(),this.marker.material.map?.dispose(),this.marker.material.dispose(),this.fill.material.dispose()}}const KM={road:(s,t,e)=>ku(s,t,Ni[e].road,e),rail:(s,t,e)=>ku(s,t,Ni[e].road,e),paving:(s,t,e)=>NM(s,t,Ni[e].stone,e),garden:(s,t,e)=>FM(s,t,Ni[e].green,e),construction:OM};function JM(s){for(const t of[-3.1,3.1]){s.box(t,.29,18.9,1.2,.12,.33,8739657),s.box(t,.48,18.9-.15,1.2,.21,.07,8739657);for(const n of[-.42,.42])s.box(t+n,.15,18.9,.07,.31,.26,At)}for(const[t,e]of[[-3.7,20.7],[3.7,21.3],[3.5,16.7]])Ds(s,t,e,.86,!1,t)}function QM(s,{x:t,z:e,w:n,d:i}){const r=e+i/2;s.box(t,.97,e,n,1.93,i,14272422),s.box(t,1.96,e,n+.24,.19,i+.24,6715e3),s.box(t,1.78,r+.02,n+.02,.1,.07,11373145);for(const a of[-2,0,2]){s.box(t+a,.72,r+.05,1.54,1.44,.07,4282209);for(let o=1;o<6;o++)s.box(t+a,o*.21,r+.095,1.5,.028,.025,6912894);s.box(t+a,1.53,r+.08,.29,.09,.055,Ht)}}function ty(s){return De(t=>{if(RM(t),s.district==="croatia"&&HM(t),Ut){JM(t);for(let e=-29;e<30;e+=4)Ba(t,e,22.7),Math.abs(e)>3&&Ds(t,e,-22.1,.69,!1,e)}else BM(t,s.district);for(const e of s.gates)WM(t,e);XM(t,s.helper)})}const er=Et*4;class ey{constructor(t){this.map=t,this.ground=t.tiles.map(n=>n.ground);const e=Math.ceil(t.tiles.length/er);this.chunks=Array.from({length:e},(n,i)=>this.paintChunk(i)),this.group.add(...this.chunks)}map;group=new Ue;ground;chunks;atlas=new UM;update(){const{tiles:t}=this.map;let e=0;for(let n=0;n<t.length;n++){const{ground:i}=t[n];i!==this.ground[n]&&(this.ground[n]=i,e|=1<<Math.floor(n/er),n+Et<t.length&&(e|=1<<Math.floor((n+Et)/er)))}for(let n=0;e&&n<this.chunks.length;n++){const i=1<<n;if(!(e&i))continue;e^=i;const r=this.chunks[n];r.geometry.dispose(),this.group.remove(r),this.chunks[n]=this.paintChunk(n),this.group.add(this.chunks[n])}}paintChunk(t){const{district:e,tiles:n}=this.map,i=t*er,r=Math.min(n.length,i+er),a=new Bd(this.atlas.material,[(pa[0]+pa[2])/2,(pa[1]+pa[3])/2]);for(let o=i;o<r;o++){const c=n[o];if(nl(c)){if(di(c)<0)continue;const h=e==="canada",u=ne(c.x,c.z,67),d=c.ground==="garden"?h?11716285:9873020:c.ground==="road"?h?10202023:12364424:h?12963780:14929056;a.tile(c.x,-.003,c.z,Zt(d,.97+u*.055),Cr((c.ground==="garden"?h?43:35:19)+Math.floor(u*8))),c.ground==="garden"&&u>.976?Ds(a,c.x,c.z,.41+ne(c.x,c.z,7)*.33,h,u*20):c.ground==="garden"&&u<.065&&a.part("rock",c.x,.07,c.z,.3,.2,.39,Zt(d,.8),0,u*32);continue}KM[c.ground](a,c,e),!(c.solid||c.ground!=="construction"||n[o-Et]?.ground==="construction")&&(o%2===0&&Ba(a,c.x,c.z-.41,!0),a.box(c.x+.25,.07,c.z-.41,.45,.13,.1,13603930))}return a.mesh()}dispose(){for(const t of this.chunks)t.geometry.dispose();this.atlas.dispose()}}class ny{edges;claimed;constructor(t){this.edges=new Qn(t*2+Et+Math.ceil(t/Et),.86,4),this.edges.mesh.name="claimed-ground-boundaries",this.claimed=new Uint8Array(t)}get mesh(){return this.edges.mesh}update(t){let e=!1;for(let r=0;r<t.length;r++){const a=t[r],o=Number(a.claimed&&!a.solid);e||=this.claimed[r]!==o,this.claimed[r]=o}if(!e)return;const n=11900916;let i=0;for(let r=0;r<t.length;r++){if(!this.claimed[r])continue;const{x:a,z:o}=t[r],c=r%Et;(!c||!this.claimed[r-1])&&this.edges.at(i++,a-.46,.036,o,.072,1,n),(c===Et-1||!this.claimed[r+1])&&this.edges.at(i++,a+.46,.036,o,.072,1,n),this.claimed[r-Et]||this.edges.at(i++,a,.036,o-.46,1,.072,n),this.claimed[r+Et]||this.edges.at(i++,a,.036,o+.46,1,.072,n)}this.edges.show(i)}dispose(){this.edges.dispose()}}let Oo;function iy(s){if(!Oo){const n=document.createElement("canvas");n.width=n.height=96;const i=n.getContext("2d");i.fillStyle=i.shadowColor="#fff",i.shadowBlur=20,i.fillRect(22,22,52,52),Oo=new Va(n)}const t=[...s.buildings,...s.objectives],e=new Qn(t.length,.32);e.mesh.material.map=Oo;for(let n=0;n<t.length;n++){const{x:i,z:r,w:a,d:o}=t[n];e.at(n,i+.62,.006,r-.47,a*1.96+.61,o*1.88+.52,At)}return e.show(t.length),e}const sy=new Tr(1),ry=new He({color:Oe});class ay{constructor(t,e){this.map=t,this.coast=new CM(t.district),this.scenery=ty(t),this.terrain=new ey(t);const n=t.district==="canada";this.blocks=De(r=>{t.buildings.forEach((a,o)=>{Ut&&a.style===3?QM(r,a):n&&a.style!==1?Xc(r,a,o,n):Xd(r,a,t.district)})}),this.newBlocks=De(r=>t.buildings.forEach((a,o)=>Xc(r,a,o,n))),this.properties=t.objectives.map((r,a)=>new ZM(r,a,t.district,e)),this.taps=t.taps.map(r=>[De(a=>qc(a,r)),De(a=>qc(a,r,n?"frozen":"closed"))]),this.claims=new ny(t.tiles.length),this.shades=iy(t),t.district==="croatia"&&(this.spray=new vn(sy,ry,6),this.spray.frustumCulled=!1,this.spray.instanceMatrix.setUsage(ke),this.group.add(this.spray)),this.supplies=new Qn(t.taps.length*3+2,1,1),this.group.add(this.scenery,this.coast.group,this.terrain.group,this.blocks,this.newBlocks,this.claims.mesh,this.supplies.mesh,this.shades.mesh);for(const r of this.properties)this.group.add(r.group);for(const r of this.taps)this.group.add(...r);const i=t.taps.length*3;this.supplies.at(i,t.helper.x,.013,t.helper.z,.92,.91,At),this.supplies.at(i+1,t.helper.x,.015,t.helper.z,.76,.75,Ht),this.updateTaps()}map;group=new Ue;scenery;coast;nextTerrainCheck=0;nextClaimCheck=0;terrain;blocks;newBlocks;properties;spray;pump=new Qt;shades;taps;supplies;claims;update(t,e,n,i=!1){const{stamp:r}=t,a=Fn(.42,.83,r);this.blocks.visible=a===0,this.newBlocks.visible=a>0,this.newBlocks.scale.y=n?1:.4+a*.6,this.coast.update(e,n),e>=this.nextTerrainCheck&&(this.terrain.update(),this.nextTerrainCheck=e+.2),e>=this.nextClaimCheck&&(this.claims.update(this.map.tiles),this.nextClaimCheck=e+1/15);for(let o=0;o<this.properties.length;o++)this.properties[o].update(this.map.objectives[o],r,n,i,!t.call||t.call.target===o);this.updateTaps(),this.updateFountain(e,r,n)}updateTaps(){let t=!1;for(let e=0;e<this.taps.length;e++){const[n,i]=this.taps[e],{x:r,z:a,active:o}=this.map.taps[e];if(n.visible===o&&i.visible!==o)continue;n.visible=o,i.visible=!o,t=!0;const c=e*3;this.supplies.at(c,r,.013,a,.96,.96,o?tn:At),this.supplies.at(c+1,r,.016,a,.79,.79,o?7515836:12101024),this.supplies.at(c+2,r,.018,a,.66,.66,o?11649978:12240840)}t&&this.supplies.show(this.taps.length*3+2)}updateFountain(t,e,n){if(!this.spray)return;const i=this.map.objectives[2];if(this.spray.visible=!n&&!i.construction&&i.hp>0&&e<=.31,!!this.spray.visible){for(let r=0;r<this.spray.count;r++){const a=(t*1.3+r/this.spray.count)%1,o=r*2.4,c=a*a*.88;this.pump.position.set(i.x+Math.cos(o)*c,.78+Math.sin(a*Math.PI)*.43-.45*a,i.z+Math.sin(o)*c),this.pump.scale.set(.039,.077-.045*a,.039),this.pump.updateMatrix(),this.spray.setMatrixAt(r,this.pump.matrix)}this.spray.instanceMatrix.needsUpdate=!0}}dispose(){this.coast.dispose(),this.scenery.geometry.dispose(),this.terrain.dispose(),this.blocks.geometry.dispose(),this.newBlocks.geometry.dispose();for(const t of this.properties)t.dispose();for(const t of this.taps)for(const e of t)e.geometry.dispose();this.claims.dispose(),this.supplies.dispose(),this.shades.dispose(),this.spray?.dispose()}}function oy(){const s=De(r=>{const o=(h,u,d,f=!1)=>{for(let m=0;m<3;m++){const x=Math.ceil(d/.54),g=d/x;for(let p=0;p<x;p++){const M=(p+.5)*g-d*.5,y=Zt(10128251,.75+ne(h+p,u,m+12)*.38+m*.08);r.box(h+(f?0:M),.14+m*.24,u+(f?M:0),f?.32:g-.025,.23,f?g-.025:.32,y)}}r.box(h,.76,u,f?.45:d,.11,f?d:.45,11905684)};o(-5.03,9.62,6.4,!0),o(4,9.62,6.4,!0),o(-.49,12.82,9),o(-2.87,Pi.z,4.25),o(2.84,Pi.z,2.28);const c=-2.95,l=8.25;r.box(c,.07,l,3.92,.14,2.94,7431515),r.box(c,1.22,l-1.35,3.95,2.45,.26,11575434);for(const h of[c-1.83,c+1.83]){r.box(h,1.24,l,.28,2.48,2.76,12101773);for(let u=0;u<10;u++)r.box(h+(h<c?-.145:.145),.36+u%5*.34,l-1.13+Math.floor(u/5)*1.7+u%2*.22,.025,.14,.31,Zt(10391422,.83+ne(u,h,20)*.31))}r.box(c,2.24,l+1.32,3.95,.39,.26,10392191),r.box(c,2.06,l+1.5,3.93,.15,.18,5982265);for(const h of[-1,1])for(let u=0;u<5;u++)for(let d=0;d<15;d++)r.part("box",c-2.02+d*.283,2.61+u*.1,l+h*(1.36-u*.29),.28,.11,.32,Zt(9850682,.68+ne(d,u,h+5)*.63),-h*.31);r.box(c,3.12,l,4.23,.13,.21,10904651),r.box(c,1.87,l+1.52,.53,.17,.53,4732461),r.box(c,1.755,l+1.54,.28,.085,.25,16763249);for(const[h,u]of[[-4.13,8.1],[-1.62,7.5],[-2.05,8],[-4.3,10.55]])r.box(h,.27,u,.53,.54,.54,8412476),r.box(h,.29,u+.278,.46,.085,.026,12163683);for(const h of[-.75,1.7])r.box(h,.86,Pi.z,.43,1.72,.48,10128251),r.box(h,1.73,Pi.z,.49,.13,.56,12166536);for(let h=0;h<67;h++){const u=-4.7+ne(h,6,11)*8.4,d=6.9+ne(h,4,17)*5.6;r.box(u,.018,d,.12+ne(h,0,7)*.31,.008,.028,Zt(10059362,.55+ne(h,u,2)*.65))}}),t=new jh(16751175,21,7.4,1.8);t.position.set(-2.95,1.8,10.1);const e=new jh(16756063,9,4.5,1.8);e.position.set(1.7,2,Pi.z+.28);const n=new Ue,i=[-1,1].map(r=>{const a=De(o=>{for(let c=0;c<8;c++){const l=r*(.08+c*.14);o.box(l,.65,0,.048,1.21,.052,Zt(5785152,.79+ne(c,r,1))),o.part("rock",l,1.29,0,.09,.11,.09,8809556)}for(const c of[.26,.94])o.box(r*.55,c,0,1.1,.046,.05,4996922)});return a.position.set(r<0?1.63:-.69,0,Pi.z),n.add(a),a});return n.add(s,t,e),n.visible=!1,{group:n,onceOpen(r){for(let a=0;a<i.length;a++)i[a].rotation.y=r*(a===0?-1.35:1.35)}}}const Zc=8,dr=5,cy=6,Nu=new En(1,1,30,7),ly={narrow:[.8,1,.24,.26],triple:[.88,.91,.35,.43],wide:[.76,.42,.16,.63],rotary:[1.01,.9,1.1,.53],hammer:[2.28,1,.36,1],burst:[2.35,1,.6,.88],thruster:[1.32,.68,.48,1]},hy=new ln({transparent:!0,depthWrite:!1,side:mn,forceSinglePass:!0,vertexShader:`
    attribute vec4 mouth, tip, stream, style;
    attribute vec2 sweep;
    varying vec3 vNormal, vWorld;
    varying vec2 vJet;
    varying vec3 vTint;
    void main(){
      float t=mix(stream.x,stream.y,uv.x), theta=uv.y*6.2831853;
      float flow=stream.z;
      vec3 delta=tip.xyz-mouth.xyz;
      vec3 axis=normalize(vec3(delta.x,2.*delta.y*t+.48*(1.-2.*t),delta.z));
      vec3 side=normalize(vec3(-axis.z,0.,axis.x));
      vec3 crown=normalize(cross(side,axis));
      float arch=t*(1.-t);
      float spiral=t*26.-flow*19.;
      vec3 center=mix(mouth.xyz,tip.xyz,t);
      center.y=mouth.y+delta.y*t*t+.48*arch;
      center.xz+=sweep*arch;
      center+=style.z*arch*(.23*sin(spiral)*side+.13*cos(spiral)*crown);
      vNormal=cos(theta)*side+sin(theta)*crown;
      float width=style.x*mouth.w*(.065+.068*t+.044*t*t);
      width*=1.+(.085+.045*style.z)*sin(spiral+theta*2.)+.07*sin(spiral*1.6-theta*3.);
      // A fan has a flatter ribbon, the hammer a thick knuckled pressure slug.
      vWorld=center+width*(cos(theta)*side/style.y+sin(theta)*crown*style.y);
      vJet=vec2(t,uv.y);
      vTint=vec3(flow,tip.w,style.w);
      gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
    }`,fragmentShader:`
    varying vec3 vNormal,vWorld,vTint;
    varying vec2 vJet;
    void main(){
      vec3 eye=normalize(cameraPosition-vWorld);
      vec3 n=normalize(vNormal);
      float rim=pow(1.-abs(dot(eye,n)),2.);
      float veins=sin(vJet.x*49.-vTint.x*32.+vJet.y*12.56637);
      float flash=pow(max(0.,dot(n,normalize(vec3(-.25,.84,.48)+eye))),12.);
      float foam=smoothstep(.72,1.,veins)*smoothstep(.15,.95,vJet.x)*vTint.z;
      vec3 color=mix(vec3(.015,.39,.62),vec3(.69,.98,1.),clamp(.19+rim*.59+flash*.73+foam*.51,0.,1.));
      gl_FragColor=vec4(color,vTint.y*(.69+.24*rim));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),nr=s=>new Bi(new Float32Array(Zc*s),s).setUsage(ke);class uy{geo=new Ud;mouths=nr(4);tips=nr(4);streams=nr(4);styles=nr(4);sweeps=nr(2);mesh=new we(this.geo,hy);lanes=Array.from({length:Zc},(t,e)=>({x:0,z:0,y:0,ex:0,ez:0,ey:0,lastX:0,lastZ:0,lagX:0,lagZ:0,front:0,tail:0,travel:0,flow:e*.67,width:1,alpha:1,mode:"narrow",seen:!1,alive:!1}));burstTime=0;constructor(){this.geo.setIndex(Nu.index);for(const t of["position","uv"])this.geo.setAttribute(t,Nu.getAttribute(t));this.geo.setAttribute("mouth",this.mouths),this.geo.setAttribute("tip",this.tips),this.geo.setAttribute("stream",this.streams),this.geo.setAttribute("style",this.styles),this.geo.setAttribute("sweep",this.sweeps),this.mesh.name="Traveling water",this.mesh.renderOrder=6,this.mesh.frustumCulled=!1,this.clear()}feed(t,e,n,i,r,a,o,c){const l=this.lanes[t],h=n.x-e.x,u=n.z-e.z,d=Math.hypot(h,u);if(d<.1){l.alive=!1;return}(!l.alive||l.mode!==i||l.tail>0)&&(l.front=l.tail=0,l.lastX=h,l.lastZ=u);const f=c?1:-Math.expm1(-o*12.5);l.lastX+=(h-l.lastX)*f,l.lastZ+=(u-l.lastZ)*f;const m=l.lastX-h,x=l.lastZ-u,g=Math.min(1,Math.min(d*.24,1.65)/(Math.hypot(m,x)||1));l.lagX=m*g,l.lagZ=x*g,l.x=e.x,l.y=e.y,l.z=e.z,l.ex=n.x,l.ey=.095,l.ez=n.z,l.mode=i,l.width=r,l.alpha=a,l.travel=Math.max(.052,Math.min(.18,d/(i==="hammer"?75:53))),l.seen=l.alive=!0,t===dr&&(this.burstTime=.18)}draw(t,e){let n=0;for(let i=0;i<Zc;i++){const r=this.lanes[i];if(!r.alive)continue;const a=r.seen||i===dr&&this.burstTime>0;if(r.seen=!1,r.front=i!==dr||e?1:Math.min(1,r.front+t/r.travel),a||(r.tail=e?1:Math.min(1,r.tail+t/r.travel)),r.tail>=r.front){r.alive=!1;continue}e||(r.flow=(r.flow+t)%1024),this.mouths.setXYZW(n,r.x,r.y,r.z,r.width),this.tips.setXYZW(n,r.ex,r.ey,r.ez,r.alpha*(1-.58*r.tail)),this.streams.setXYZW(n,r.tail,r.front,r.flow,0),this.styles.setXYZW(n,...ly[r.mode]),this.sweeps.setXY(n++,r.lagX,r.lagZ)}this.burstTime=Math.max(0,this.burstTime-t),this.geo.instanceCount=n,this.mesh.visible=n>0,n&&(this.mouths.needsUpdate=this.tips.needsUpdate=this.streams.needsUpdate=this.styles.needsUpdate=this.sweeps.needsUpdate=!0)}clear(){for(const t of this.lanes)t.alive=t.seen=!1;this.burstTime=this.geo.instanceCount=0,this.mesh.visible=!1}}function dy(s,t={x:0,z:0}){const e=-.56+.63*Math.sin(s*.113)+.24*Math.sin(s*.29),n=1.65+.71*Math.sin(s*.47)+.33*Math.sin(s*1.13);return t.x=Math.cos(e)*n,t.z=Math.sin(e)*n,t}const Bo=52;function fy(s,t,e){if(e)return 0;const n=Math.min(1,Math.max(0,(t-24)/72));return Math.round((6+46*Math.max(0,Math.min(1,s))**1.65)*(1-.55*n))}const Ho=new En(1,1),py=new ln({transparent:!0,depthWrite:!1,vertexShader:`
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
    }`});class my{geo=new Ud;centers=new Bi(new Float32Array(Bo*4),4).setUsage(ke);curls=new Bi(new Float32Array(Bo*4),4).setUsage(ke);mesh=new we(this.geo,py);puffs=Array.from({length:Bo},()=>({x:0,y:0,z:0,vx:0,vz:0,rise:0,age:0,life:0,size:0,density:0,seed:0}));limit=0;clock=0;serial=0;wind={x:0,z:0};constructor(){this.geo.setIndex(Ho.index),this.geo.setAttribute("position",Ho.getAttribute("position")),this.geo.setAttribute("uv",Ho.getAttribute("uv")),this.geo.setAttribute("centerSize",this.centers),this.geo.setAttribute("curl",this.curls),this.geo.instanceCount=0,this.mesh.name="Downwind spray",this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.mesh.visible=!1}configure(t,e,n,i){const r=fy(e,n,i);for(let a=r;a<this.limit;a++)this.puffs[a].life=0;return this.limit=r,this.clock+=t,dy(this.clock,this.wind),r}add(t,e,n,i,r,a){if(!this.limit)return;const o=this.puffs[this.serial++%this.limit],c=Math.random();o.x=t,o.y=e,o.z=n,o.vx=i,o.vz=r,o.rise=a?.47+c*.41:.15+c*.25,o.age=0,o.life=a?1.1+c*.68:.67+c*.4,o.size=a?1.09+c*.58:.56+c*.38,o.density=a?.39:.29,o.seed=Math.random()*6.2831853}draw(t){let e=0;const n=-Math.expm1(-3.1*t);for(let i=0;i<this.limit;i++){const r=this.puffs[i];if(!r.life||(r.age+=t)>=r.life)continue;const a=r.age/r.life;r.vx+=(this.wind.x-r.vx)*n,r.vz+=(this.wind.z-r.vz)*n,r.x+=r.vx*t,r.z+=r.vz*t,r.y+=r.rise*(1-.45*a)*t;const o=r.size*(.42+1.5*a),c=r.density*Math.min(1,a*13)*(1-a)**1.28;this.centers.setXYZW(e,r.x,r.y,r.z,o),this.curls.setXYZW(e++,c,r.seed,.28*Math.sin(r.seed)+a*.16,a)}this.geo.instanceCount=e,this.mesh.visible=e>0,e&&(this.centers.needsUpdate=this.curls.needsUpdate=!0)}clear(){for(const t of this.puffs)t.life=0;this.geo.instanceCount=this.clock=this.serial=this.limit=0,this.mesh.visible=!1}}const Zn=6,Ri=Et*Zn,ma=Ce*Zn,gy=1/12,xy=new En(1,1).rotateX(-Math.PI/2);class vy{coverage=new Uint8Array(Ri*ma);active=[];atlas=new xl(this.coverage,Ri,ma,Er);material=new ln({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},extent:{value:new Nt(Et,Ce)},time:{value:0}},vertexShader:`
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
      }`});mesh=new we(xy,this.material);clock=0;sinceUpload=0;dryRemainder=0;constructor(){this.atlas.magFilter=this.atlas.minFilter=gn,this.atlas.generateMipmaps=!1,this.atlas.unpackAlignment=1,this.atlas.needsUpdate=!0,this.mesh.renderOrder=3.5,this.mesh.visible=!1}wet(t,e,n,i){const r=(t+Et/2)*Zn-.5,a=(e+Ce/2)*Zn-.5,o=Math.max(1.2,n*Zn);for(let c=Math.max(0,Math.ceil(a-o));c<=Math.min(ma-1,Math.floor(a+o));c++)for(let l=Math.max(0,Math.ceil(r-o));l<=Math.min(Ri-1,Math.floor(r+o));l++){const h=((l-r)**2+(c-a)**2)/(o*o);if(h>=1)continue;const u=c*Ri+l,d=Math.round(i*(1-h)*(1-h)*255);d&&(this.coverage[u]||this.active.push(u),this.coverage[u]=Math.min(255,this.coverage[u]+d))}}draw(t,e){if(!this.active.length||(e||(this.clock+=t),this.material.uniforms.time.value=this.clock,this.sinceUpload+=t,this.mesh.visible&&this.sinceUpload<gy))return;const n=this.sinceUpload*13+this.dryRemainder,i=Math.floor(n);this.dryRemainder=n-i,this.sinceUpload=0;let r=Ri,a=-1,o=ma,c=-1,l=0;for(const h of this.active){if(this.coverage[h]=Math.max(0,this.coverage[h]-i),!this.coverage[h])continue;this.active[l++]=h;const u=h%Ri,d=Math.floor(h/Ri);r=Math.min(r,u),a=Math.max(a,u),o=Math.min(o,d),c=Math.max(c,d)}this.active.length=l,this.mesh.visible=l>0,l&&(this.mesh.position.set((r+a+1)/(2*Zn)-Et/2,.034,(o+c+1)/(2*Zn)-Ce/2),this.mesh.scale.set((a-r+3)/Zn,1,(c-o+3)/Zn),this.atlas.needsUpdate=!0)}clear(){this.coverage.fill(0),this.active.length=0,this.sinceUpload=this.dryRemainder=this.clock=0,this.mesh.visible=!1}}const Kc=144,jd=12,Jc=29,Fu=Kc+jd+Jc,Go=Math.PI*2,_y=new D(1,0,0),My=new En(1,1),yy=new ln({transparent:!0,depthWrite:!1,vertexShader:`
    attribute vec4 wreckFx;
    varying vec2 vLocal;
    varying vec4 vFx;
    void main() {
      vec4 center = modelViewMatrix * instanceMatrix[3];
      vec3 velocity = (modelViewMatrix * vec4(instanceMatrix[0].xyz, 0.)).xyz;
      vec2 right = wreckFx.x < .5 ? normalize(velocity.xy + vec2(.0001,0.)) : vec2(1.,0.);
      vec2 up = vec2(-right.y, right.x);
      center.xy += position.x * right * length(instanceMatrix[0].xyz)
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
      } else {
        float lobes = .055 * sin(p.x*11.+p.y*9.+vFx.w*6.28) + .043 * sin(p.y*18.-p.x*7.);
        float edge = r + lobes;
        alpha = 1. - smoothstep(.09,.98,edge);
        tint = mix(vec3(.20,.17,.16), vec3(.50,.40,.31),smoothstep(.06,.9,edge));
      }
      gl_FragColor = vec4(tint, alpha * vFx.y);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});function Vo(s){return{type:s,x:0,y:0,z:0,vx:0,vy:0,vz:0,age:1,life:0,size:0,seed:0}}class by{brush=new Qt;axis=new D;geometry=My.clone();params=new Bi(new Float32Array(Fu*4),4).setUsage(ke);mesh=new vn(this.geometry,yy,Fu);sparks=Array.from({length:Kc},()=>Vo(0));cores=Array.from({length:jd},()=>Vo(1));smoke=Array.from({length:Jc},()=>Vo(2));spark=0;core=0;puff=0;rng=45021;active=!1;wasReduced=!1;constructor(){this.geometry.setAttribute("wreckFx",this.params),this.mesh.name="robot-impact-effects",this.mesh.count=0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ke),this.mesh.renderOrder=5}roll(){return this.rng=Math.imul(this.rng,1664525)+1013904223>>>0,this.rng/4294967296}fill(t,e,n,i,r,a,o=0,c=0,l=0){t.x=e,t.y=n,t.z=i,t.age=0,t.life=r,t.size=a,t.vx=o,t.vy=c,t.vz=l,t.seed=this.roll()}burst(t,e,n){const{at:i,kind:r,from:a,strength:o}=t,c=r==="stamp",l=r==="ram",h=c?1.32:l?.88+(o??1)*.32:1,u=c?.19:l?.46:.55,d=a?Math.atan2(i.z-a.z,i.x-a.x):0;if(!n){this.fill(this.cores[this.core++%Math.round(6+6*e)],i.x,u,i.z,.14,.95*h);const m=Math.round((l||c?8:5)+(l||c?10:9)*e),x=this.roll()*Go;for(let g=0;g<m;g++){const p=l&&a?d+(this.roll()-.5)*1.95:x+Go*(g+this.roll()*.63)/m,M=h*(2.5+this.roll()*5.6),y=Math.cos(p)*M,v=Math.sin(p)*M;this.fill(this.sparks[this.spark++%Math.round(52+(Kc-52)*e)],i.x+.028*y,u+this.roll()*.17,i.z+.028*v,.17+this.roll()*.31,.076+this.roll()*.078,y,1.3+this.roll()*4.1,v)}}const f=n?1:Math.round(1.5+e*(c?3.2:1.6));for(let m=0;m<f;m++){const x=m*Go/f+this.roll()*.92,g=Math.cos(x)*h,p=Math.sin(x)*h;this.fill(this.smoke[this.puff++%Math.round(12+(Jc-12)*e)],i.x+g*.24,u*.76,i.z+p*.24,n?.31:.41+this.roll()*.23,.66*h,n?0:g*.92,n?0:.65+this.roll()*.34,n?0:p*.92)}this.active=!0}draw(t,e,n,i){if(n&&!this.wasReduced&&this.clear(),this.wasReduced=n,t.length){let a=0,o=0;for(const l of t){if(a>=3)break;l.kind!=="ram"&&!(l.kind==="stamp"&&l.strength!==void 0)||(this.burst(l,i,n),a++)}const c=Math.round(3+i*4);for(const l of t){if(o>=c)break;l.kind==="shutdown"&&(this.burst(l,i,n),o++)}}if(!this.active)return;this.mesh.count=0;const r=Math.min(e,.07);this.advance(this.smoke,e,r,n),n||(this.advance(this.cores,e,r,!1),this.advance(this.sparks,e,r,!1)),this.active=this.mesh.visible=this.mesh.count>0,this.active&&(this.mesh.instanceMatrix.needsUpdate=this.params.needsUpdate=!0)}advance(t,e,n,i){for(const r of t){if(r.age>=r.life||(r.age+=e)>=r.life)continue;const a=r.age/r.life;r.type===0&&(r.vy-=n*12.2),r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n,r.type===0&&r.y<.055&&(r.y=.055,r.vy=Math.abs(r.vy)*.38,r.vx*=.8,r.vz*=.8);let o=r.size,c=r.size,l=1;if(this.brush.rotation.set(0,0,0),r.type===0){this.axis.set(r.vx,r.vy,r.vz);const u=this.axis.length();this.brush.quaternion.setFromUnitVectors(_y,this.axis.normalize()),o*=1.8+u*.32,c*=1-.63*a,l=.95*(1-a*a)}else r.type===1?(o*=.89+.42*a,c=o,l=.76*(1-a)**1.28):(o*=i?1.1:.86+1.35*a,c=o*.8,l=(i?.22:.54)*(1-a)**1.25);this.brush.position.set(r.x,r.y,r.z),this.brush.scale.set(o,c,1),this.brush.updateMatrix();const h=this.mesh.count++;this.mesh.setMatrixAt(h,this.brush.matrix),this.params.setXYZW(h,r.type,l,a,r.seed)}}clear(){for(const t of this.sparks)t.life=0;for(const t of this.cores)t.life=0;for(const t of this.smoke)t.life=0;this.spark=this.core=this.puff=0,this.active=this.mesh.visible=!1,this.mesh.count=0}}const Sy=Math.PI*2,Kn=13170431,jn=[Oe,7855603,Kn],wy=[Ht,15981972,Kn],ga=[en,14190436,me],fr=[10312324,13339823,6370385],$d=ys.drone,Ou=$d.windup*.66,Zd=new Tr(.5,0),Ey=new D(0,1,0),Ty=Fs(.88,1,40),Wo=360,xa=19;class Ay{mesh=new vn(Zd,new He,Wo);brush=new Qt;velocity=new D;color=new wt;pool=Array.from({length:Wo},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,life:0,full:1,color:Kn}));cursor=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ke)}add(t,e,n,i,r,a,o,c,l){const h=this.pool[this.cursor++%Wo];h.x=t,h.y=e,h.z=n,h.vx=i,h.vy=r,h.vz=a,h.size=o,h.life=h.full=c,h.color=l}show(t){let e=0;for(const n of this.pool){if(n.life<=0)continue;if(n.life-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=9.5*t,n.life<=0||n.y<.015){n.life=0;continue}const i=this.velocity.set(n.vx,n.vy,n.vz).length(),r=n.size*(.45+.55*n.life/n.full);i>.01&&this.brush.quaternion.setFromUnitVectors(Ey,this.velocity.multiplyScalar(1/i)),this.brush.position.set(n.x,n.y,n.z),this.brush.scale.set(r,r*(1.13+Math.min(i,13)*.17),r),this.brush.updateMatrix(),this.mesh.setMatrixAt(e,this.brush.matrix),this.mesh.setColorAt(e++,this.color.setHex(n.color))}this.mesh.count=e,e&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}clear(){for(const t of this.pool)t.life=0;this.mesh.count=0,this.cursor=0}}class Cy{mesh=new vn(Zd,new He,144);brush=new Qt;tint=new wt;origins=new Map;frame=0;constructor(){this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(ke)}show(t,e){if(this.mesh.count=0,t.phase!=="combat"){this.origins.clear();return}const n=++this.frame;for(const i of t.enemies){if(i.kind!=="drone"||!i.impact||i.windup<=0||i.windup>Ou)continue;let r=this.origins.get(i);r||(r={x:i.x,z:i.z,frame:n},this.origins.set(i,r)),r.frame=n;const a=1-i.windup/Ou;this.put(r,i.impact,a,.32,fr[0]),!e&&(a>.09&&this.put(r,i.impact,a-.09,.17,fr[1]),a>.18&&this.put(r,i.impact,a-.18,.105,fr[2]))}for(const[i,r]of this.origins)r.frame!==n&&this.origins.delete(i);this.mesh.count&&(this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0))}put(t,e,n,i,r){if(this.brush.position.set(xn.lerp(t.x,e.x,n),1.1+1.38*n-2.37*n**2,xn.lerp(t.z,e.z,n)),this.brush.rotation.set(n*2.1,n*3.4,.3),this.brush.scale.set(i,i*.89,i*1.15),this.brush.updateMatrix(),this.mesh.count>=this.mesh.instanceMatrix.count)return;const a=this.mesh.count++;this.mesh.setMatrixAt(a,this.brush.matrix),this.mesh.setColorAt(a,this.tint.setHex(r))}clear(){this.mesh.count=0,this.origins.clear()}}class Ry{alpha=new Bi(new Float32Array(xa),1).setUsage(ke);brush=new Qt;tint=new wt;mesh=new vn(Ty.clone(),new ln({transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),xa);pool=Array.from({length:xa},()=>({x:0,z:0,lift:0,age:0,duration:0,end:0,strength:0,color:0}));cursor=0;constructor(){this.mesh.geometry.setAttribute("strength",this.alpha),this.mesh.setColorAt(0,this.tint),this.mesh.instanceMatrix.setUsage(ke),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.count=0}add(t,e,n,i,r=.8,a=.055){const o=this.pool[this.cursor++%xa];o.x=t.x,o.z=t.z,o.lift=a,o.age=0,o.duration=n,o.end=e,o.strength=r,o.color=i}show(t){let e=0;for(const n of this.pool){if(n.age>=n.duration)continue;n.age+=t;const i=n.age/n.duration;if(i>=1)continue;const r=n.end*(.11+i*.89);this.brush.scale.set(r,1,r),this.brush.position.set(n.x,n.lift,n.z),this.brush.updateMatrix(),this.mesh.setMatrixAt(e,this.brush.matrix),this.mesh.setColorAt(e,this.tint.setHex(n.color)),this.alpha.setX(e++,n.strength*(1-i)**2)}this.mesh.count=e,e&&(this.mesh.instanceMatrix.needsUpdate=this.alpha.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0)}clear(){for(const t of this.pool)t.duration=0;this.mesh.count=this.cursor=0}}class Py{group=new Ue;droplets=new Ay;ripples=new Ry;packets=new Cy;film=new vy;wreck=new by;detail=1;jets=new uy;mist=new my;muzzle=new D;mistDebt=0;laneCursor=0;origin=new D;sprayDebt=0;exhaustMouth=new D;exhaustTip={x:0,z:0};exhaustMistDebt=0;exhaustWakeDebt=0;exhaustSide=0;exhaustX=0;exhaustZ=-1;constructor(){this.group.add(this.jets.mesh,this.mist.mesh,this.droplets.mesh,this.ripples.mesh,this.film.mesh,this.wreck.mesh),this.group.add(this.packets.mesh)}scatter(t,e,n,i,r=.12){e=Math.max(1,Math.round(e*(.32+.68*this.detail)));for(let a=0;a<e;a++){const o=(a/e+(Math.random()-.5)*.13)*Sy,c=n*(.4+Math.random()*.6),l=Math.cos(o)*c,h=Math.sin(o)*c,u=.65+Math.random()*n*.62;this.droplets.add(t.x,r,t.z,l,u,h,.07+Math.random()*.074,.3+Math.random()*.35,i[a%i.length])}}stream(t,e,n,i){const{player:r}=t,a=r.streamLanes;if(!r.spraying||!a.length||t.phase!=="combat"&&t.phase!=="prep"){this.sprayDebt=this.mistDebt=0;return}const o=r.water>0?1:.44;for(let c=0;c<a.length&&c<dr;c++){const{from:l,at:h}=a[c],u=Math.hypot(h.x-l.x,h.z-l.z),d=Math.min(1,u*.73);this.muzzle.set(l.x+(this.origin.x-r.x)*d,this.origin.y,l.z+(this.origin.z-r.z)*d),this.jets.feed(c,this.muzzle,h,r.nozzle,o*(1+t.levels.width*.13),o*.96,e,n)}if(!n)for(this.sprayDebt+=e*(48+o*86)*(.2+.8*this.detail),this.mistDebt+=e*i*(.53+o*.34);this.sprayDebt>=1||this.mistDebt>=1;){const c=this.mistDebt>=1;c?this.mistDebt--:this.sprayDebt--;const{at:l,width:h,from:u}=a[this.laneCursor++%a.length],d=l.x-u.x,f=l.z-u.z,m=Math.hypot(d,f);if(m<.15)continue;const x=c&&Math.random()<.67,g=x?.98:c?.35+Math.random()*.61:.09+Math.random()*.87,p=(1-g)*Math.min(1,m*.73),M=(Math.random()-.5)*g*Math.min(h*.37,.34),y=u.x+d*g+(this.origin.x-r.x)*p+f/m*M,v=u.z+f*g+(this.origin.z-r.z)*p-d/m*M,T=this.origin.y+(.095-this.origin.y)*g*g+.48*g*(1-g);if(c){const E=x?-.48:1.8;this.mist.add(y,T+.08,v,E*d/m,E*f/m,x)}else{const E=1.65+Math.random()*1.45;this.droplets.add(y,T,v,d*E,-.27-g*1.91,f*E,(.049+Math.random()*.064)*o,Math.min(.25,.02+(1-g)/E),jn[Math.floor(Math.random()*3)])}}}showPulse(t,e,n){if(e!==void 0){this.ripples.add(t,e,.43,Oe,.78,.089),n||this.scatter(t,8,3.8,jn,.44);return}this.scatter(t,n?11:38,7.9,jn,.28),this.ripples.add(t,3.8,.38,Kn,.97,.089),this.ripples.add(t,3.68,.47,Oe,1,.105),n||this.ripples.add(t,2.85,.42,Oe,.77,.119)}showSignal(t,e){const{at:n,kind:i,strength:r}=t,a=e?.28:1;switch(i){case"glide":{if(t.from){const o=n.x-t.from.x,c=n.z-t.from.z,l=Math.hypot(o,c)||1;this.exhaustX=o/l,this.exhaustZ=c/l}this.exhaustWakeDebt=1,this.film.wet(n.x,n.z,1.03,.93),this.ripples.add(n,1.16,.28,Kn,.92);break}case"ram":{e||this.scatter(n,10,4.8,jn,.19),this.ripples.add(n,1.46,.31,Kn,.9),this.film.wet(n.x,n.z,.74,.6);break}case"spray":{const o=r??1,c=t.from??this.origin;this.film.wet(n.x,n.z,.96,.65*o);for(let l=1;l<=5;l++){const h=.42+l*.092;this.film.wet(xn.lerp(c.x,n.x,h),xn.lerp(c.z,n.z,h),.34+h*.18,h*h*.19*o)}e||this.scatter(n,(r??1)>.5?7:2,1.55,jn),this.ripples.add(n,.32+(r??1)*.27,.32,Kn,.55);break}case"burst":this.film.wet(n.x,n.z,1.65,.94),this.jets.feed(dr,this.origin,n,"burst",1,.94,0,e),e||this.mist.add(n.x,.32,n.z,0,0,!0),this.scatter(n,Math.ceil(33*a),4.25,jn,.25),this.ripples.add(n,1.93,.41,Oe),this.ripples.add(n,1.49,.3,Kn,1,.081);break;case"pulse":this.film.wet(n.x,n.z,r??3.8,.82),this.showPulse(n,r,e);break;case"splash":this.film.wet(n.x,n.z,Math.min(2.4,(r??3)*.65),.74),e||this.scatter(n,7,Math.min(7.5,(r??3)*2),jn,.56),this.ripples.add(n,(r??3)*.63,.34,Oe,.53);break;case"sludge":this.scatter(n,e?5:17,3.3,fr,.17),this.ripples.add(n,r??$d.radius,.49,fr[1],.92,.083);break;case"hit":this.scatter(n,Math.ceil(9*a),2.7,ga,.56),this.ripples.add(n,1.43,.39,en,.89,.087);break;case"claim":this.scatter(n,Math.ceil(17*a),3.64,ga,.46),this.ripples.add(n,r??2.24,.62,r===void 0?en:Ht);break;case"refill":this.film.wet(n.x,n.z,.76,.35),this.scatter(n,Math.ceil(9*a),1.2,jn,.74),this.ripples.add(n,1.1,.38,Oe,.8);break;case"build":this.scatter(n,Math.ceil(12*a),2.56,wy,.12),this.ripples.add(n,1.27,.47,me,.83);break;case"wave":this.ripples.add(n,2.23,.42,Ht,.68);break;case"upgrade":this.ripples.add(n,1.68,.48,Ht,.72);break;case"stamp":r!==void 0&&(this.ripples.add(n,r,.45,16749950,.95,.091),e||this.scatter(n,21,5.2,ga,.33));break;case"defeat":this.scatter(n,Math.ceil(23*a),3.9,ga,.44),this.ripples.add(n,2.1,.54,en,.91);break}}thrusterWake(t,e,n,i){const{player:r}=t;if(!r.thrusting){this.exhaustWakeDebt=this.exhaustMistDebt=0;return}const{x:a,z:o,glideVelocity:c}=r,l=Math.hypot(c.x,c.z);l>.16&&(this.exhaustX=c.x/l,this.exhaustZ=c.z/l);const h=this.exhaustX,u=this.exhaustZ,d=Math.min(1,l/13),f=1.16+1.24*d;for(let m=-1;m<=1;m+=2)this.exhaustMouth.set(a-h*.31+u*.26*m,.62,o-u*.31-h*.26*m),this.exhaustTip.x=a-h*f+u*.63*m,this.exhaustTip.z=o-u*f-h*.63*m,this.jets.feed(cy+ +(m===1),this.exhaustMouth,this.exhaustTip,"thruster",.74+d*.18,.9,e,n);for(this.exhaustWakeDebt=Math.min(3,this.exhaustWakeDebt+e*(n?12:22+24*this.detail));this.exhaustWakeDebt>=1;){this.exhaustWakeDebt--;const m=a-h*(f-.14),x=o-u*(f-.14);if(this.film.wet(m,x,.87,.7),!n)for(let g=-1;g<=1;g+=2){const p=g*(.95+1.6*Math.random()),M=3.5+2.7*Math.random();this.droplets.add(m+u*g*.54,.15,x-h*g*.54,-h*M+u*p,1.3+Math.random()*1.55,-u*M-h*p,.13,.29,g>0?Kn:jn[1])}}if(!n)for(this.exhaustMistDebt+=e*i*.31;this.exhaustMistDebt>=1;){this.exhaustMistDebt--;const m=this.exhaustSide++%2?1:-1;this.mist.add(a-h*f+u*.45*m,.16,o-u*f-h*.45*m,-h*2.35,-u*2.35,!0)}}draw(t,e,n,i=1){const r=this.mist.configure(e,i,t.enemies.length,n),a=Math.min(1,Math.max(0,(t.enemies.length-24)/80));this.detail=xn.clamp(i*(1-.46*a),0,1),gM(t.player,this.origin);for(const o of t.events)this.showSignal(o,n);this.wreck.draw(t.events,e,n,this.detail),this.thrusterWake(t,e,n,r),this.stream(t,e,n,r),this.jets.draw(e,n),this.mist.draw(e),this.packets.show(t,n),this.droplets.show(e),this.ripples.show(e),this.film.draw(e,n)}clear(){this.jets.clear(),this.mist.clear(),this.droplets.clear(),this.ripples.clear(),this.film.clear(),this.wreck.clear(),this.packets.clear(),this.exhaustX=0,this.exhaustZ=-1,this.exhaustSide=this.exhaustWakeDebt=this.exhaustMistDebt=this.sprayDebt=this.mistDebt=this.laneCursor=0}}const pn=8,We=Et*pn,Un=Ce*pn,ir=0,Xo=42,va=6,Bu=.6,Ly=1/12,Iy=1.68,Dy=.57,Uy=96,ky=new En(1,1).rotateX(-Math.PI/2),fs=s=>(s+Et/2)*pn-.5,ps=s=>(s+Ce/2)*pn-.5,qo=s=>(s+.5)/pn-Et/2,Yo=s=>(s+.5)/pn-Ce/2;function Hu(s,t,e,n){const i=new xl(s,t,e,Er);return i.minFilter=i.magFilter=n,i.generateMipmaps=!1,i.unpackAlignment=1,i.needsUpdate=!0,i}class zy{ink=new Uint8Array(We*Un);expiry=new Float32Array(We*Un);active=new Uint32Array(We*Un);coverage=new Uint8Array(We*Un);atlas=Hu(this.coverage,We,Un,gn);openTiles=new Uint8Array(Et*Ce);landMask=Hu(this.openTiles,Et,Ce,on);rinsePressure=new Uint8Array(We*Un);rinsed=[];barriers=new Set;spills=[];spillSlot=0;previous;previousScenery;previousRevision=-1;material=new ln({transparent:!0,depthWrite:!1,uniforms:{film:{value:this.atlas},openTiles:{value:this.landMask},extent:{value:new Nt(Et,Ce)},islandRadius:{value:xi}},vertexShader:`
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
      }`});mesh=new we(ky,this.material);count=0;clock=0;serial=0;untilUpload=0;constructor(){this.mesh.name="bot-rust-stains",this.mesh.visible=!1,this.mesh.renderOrder=2.75,this.mesh.frustumCulled=!1}updateGround(t){let e=0,n=!1;for(const r of t.deployables){if(r.kind!=="planter"&&r.kind!=="barrier")continue;const a=zt(r.x,r.z);e++,this.barriers.has(a)||(n=!0)}const i=t.scenery?.revision??-1;if(!(!n&&e===this.barriers.size&&t.map===this.previous&&t.scenery===this.previousScenery&&i===this.previousRevision)){this.barriers.clear();for(const r of t.deployables)(r.kind==="planter"||r.kind==="barrier")&&this.barriers.add(zt(r.x,r.z));this.previous=t.map,this.previousScenery=t.scenery,this.previousRevision=i;for(let r=0;r<this.openTiles.length;r++){const a=!t.map.tiles[r].solid&&!t.scenery?.blocked(r)&&!this.barriers.has(r);this.openTiles[r]=a?255:0}this.landMask.needsUpdate=!0}}open(t,e){return this.openTiles[zt(t,e)]===255}openSegment(t,e,n,i){if(!this.open(t,e)||!this.open(n,i))return!1;let r=Math.floor(t),a=Math.floor(e);const o=Math.floor(n),c=Math.floor(i),l=Math.sign(o-r),h=Math.sign(c-a),u=l?1/Math.abs(n-t):1/0,d=h?1/Math.abs(i-e):1/0;let f=l?((l>0?r+1:r)-t)/(n-t):1/0,m=h?((h>0?a+1:a)-e)/(i-e):1/0;for(;r!==o||a!==c;){if(Math.abs(f-m)<1e-8){if(!this.open(r+l,a)&&!this.open(r,a+h))return!1;r+=l,a+=h,f+=u,m+=d}else f<m?(r+=l,f=r===o?1/0:f+u):(a+=h,m=a===c?1/0:m+d);if(!this.open(r,a))return!1}return!0}deposit(t,e,n){this.expiry[t]||(this.active[this.count++]=t);const i=this.ink[t]*Math.min(1,Math.max(0,(this.expiry[t]-this.clock)/va));this.ink[t]=Math.min(255,Math.round(i)+e),this.expiry[t]=Math.max(this.expiry[t],n)}densityAt(t,e){const n=Math.round(ps(e))*We+Math.round(fs(t));return this.ink[n]*Math.min(1,Math.max(0,(this.expiry[n]-this.clock)/va))}join(t,e,n,i){const r=(t.x-e.x)/n,a=(t.z-e.z)/n,o=.56,c=Math.max(0,Math.ceil(fs(Math.min(t.x,e.x)-o))),l=Math.min(We-1,Math.floor(fs(Math.max(t.x,e.x)+o))),h=Math.max(0,Math.ceil(ps(Math.min(t.z,e.z)-o))),u=Math.min(Un-1,Math.floor(ps(Math.max(t.z,e.z)+o))),d=i%7;for(let f=h;f<=u;f++){const m=Yo(f),x=m-e.z;for(let g=c;g<=l;g++){const p=qo(g),M=p-e.x,y=(M*r+x*a)/n;if(y<=0||y>=1)continue;const v=Math.sin(y*Math.PI)*(.055+.037*Math.sin(y*11+d)),T=.28+.18*Math.sin(y*Math.PI)+.04*Math.sin(y*19+d),E=1-Math.abs(M*a-x*r-v)/T;if(E<.09)continue;const A=y<.5?e:t;if(!this.openSegment(A.x,A.z,p,m)||di({x:p,z:m})<=.035)continue;const L=Math.round(E*E*(3-2*E)*(128+16*Math.sin(y*27+d)));this.deposit(f*We+g,L,e.expires)}}}linkNearby(t,e,n){const i=[];for(const a of this.spills){if(a.expires-this.clock<=va)continue;const o=Math.hypot(t.x-a.x,t.z-a.z);if(o<Dy||o>Iy||this.densityAt(a.x,a.z)<66)continue;const c=(t.x+a.x)*.5,l=(t.z+a.z)*.5;this.densityAt(c,l)>89||di({x:c,z:l})<=.045||!this.openSegment(a.x,a.z,t.x,t.z)||i.push({at:a,distance:o})}i.sort((a,o)=>a.distance-o.distance);let r;for(const a of i){const o=(a.at.x-t.x)/a.distance,c=(a.at.z-t.z)/a.distance;if(!(r&&o*r.x+c*r.z>.6)){if(this.join(t,a.at,a.distance,e),r)break;r={x:o,z:c}}}this.spills[this.spillSlot]={x:t.x,z:t.z,expires:n},this.spillSlot=(this.spillSlot+1)%Uy}leave(t){if(!this.open(t.x,t.z)||di(t)<=.045)return;const e=this.serial++,n=e*2.399,i=Math.cos(n),r=Math.sin(n),a=.64+e%7*.046,o=(a+.125)*pn,c=fs(t.x),l=ps(t.z),h=this.clock+Xo,u=di(t)<a+.2;for(let d=Math.max(0,Math.ceil(l-o));d<=Math.min(Un-1,l+o);d++)for(let f=Math.max(0,Math.ceil(c-o));f<=Math.min(We-1,c+o);f++){const m=(f-c)/pn,x=(d-l)/pn,g=(m*i-x*r)/a,p=(m*r+x*i)/(a*.83),M=Math.hypot(g,p)+.078*Math.sin(g*8+p*5+e)+.074*Math.sin(p*12-g*5),y=Math.min(1,Math.max(0,(1-M)/.88)),v=Math.round(y*y*(3-2*y)*255);if(v<3)continue;const T=qo(f),E=Yo(d);!this.openSegment(t.x,t.z,T,E)||u&&di({x:T,z:E})<=.035||this.deposit(d*We+f,v,h)}this.linkNearby(t,e,h)}rinse(t,e){const{at:n,from:i,nozzle:r,strength:a}=t;if(!i)return;const o=n.x-i.x,c=n.z-i.z,l=Math.hypot(o,c);if(l<.06)return;const h=l-.025,u=o/l,d=c/l,f=(r==="wide"?.52:.38)+Math.min(.25,e*.045),m=f*f,x=Math.min(1,a??1),g=Math.max(0,Math.ceil(fs(Math.min(i.x,n.x)-f))),p=Math.min(We-1,Math.floor(fs(Math.max(i.x,n.x)+f))),M=Math.max(0,Math.ceil(ps(Math.min(i.z,n.z)-f))),y=Math.min(Un-1,Math.floor(ps(Math.max(i.z,n.z)+f)));for(let v=M;v<=y;v++){const T=Yo(v),E=T-i.z;for(let A=g;A<=p;A++){const L=v*We+A;if(!this.ink[L]||this.expiry[L]-this.clock>Xo-Bu)continue;const b=qo(A),R=(b-i.x)*u+E*d;if(R<=-.13||R>=l+.15)continue;const U=Math.max(0,Math.min(h,R)),V=i.x+U*u,H=i.z+U*d,O=(b-V)**2+(T-H)**2;if(O>=m||!this.openSegment(V,H,b,T))continue;const X=Math.round((1-O/m)*x*255);X&&(this.rinsePressure[L]||this.rinsed.push(L),this.rinsePressure[L]=Math.max(X,this.rinsePressure[L]))}}}publish(){let t=0,e=We,n=-1,i=Un,r=-1,a=!1;for(let o=0;o<this.count;o++){const c=this.active[o],l=Math.min(1,Math.max(0,(this.expiry[c]-this.clock)/va)),h=Math.round(this.ink[c]*l);if(a||=this.coverage[c]!==h,this.coverage[c]=h,!h){this.ink[c]=this.expiry[c]=ir;continue}this.active[t++]=c;const u=c%We,d=c/We|0;e=Math.min(e,u),n=Math.max(n,u),i=Math.min(i,d),r=Math.max(r,d)}this.count=t,this.mesh.visible=t>0,!(!t||!a)&&(this.mesh.position.set((e+n+1)/(2*pn)-Et/2,.024,(i+r+1)/(2*pn)-Ce/2),this.mesh.scale.set((n-e+3)/pn,1,(r-i+3)/pn),this.atlas.needsUpdate=!0)}draw(t,e){if(!(!this.count&&!t.events.some(n=>n.kind==="shutdown"))){this.clock+=e,this.untilUpload-=e,this.updateGround(t);for(const n of t.events)n.kind==="shutdown"&&this.leave(n.at),n.kind==="spray"&&this.rinse(n,t.levels.width);for(const n of this.rinsed)this.expiry[n]-this.clock<=Xo-Bu&&(this.ink[n]=Math.max(0,this.ink[n]-Math.ceil(44*Math.sqrt(this.rinsePressure[n]/255)))),this.rinsePressure[n]=ir;this.rinsed.length=0,!(this.mesh.visible&&this.untilUpload>0)&&(this.untilUpload=Ly,this.publish())}}clear(){this.ink.fill(ir),this.expiry.fill(ir),this.coverage.fill(ir),this.atlas.needsUpdate=!0,this.previous=void 0,this.previousScenery=void 0,this.spills.length=this.spillSlot=0,this.count=this.serial=this.clock=this.untilUpload=0,this.mesh.visible=!1}}class Ny{x=0;y=0;age=1;power=0;dx=0;dy=1;lock=0;chain=0;chainTime=0;distantLock=0;ramLock=0;reset(){this.x=this.y=this.power=this.chain=this.chainTime=this.distantLock=this.lock=0,this.ramLock=0,this.age=1}kick(t,e,n){if(t<this.power*Math.exp(-this.age*10)||this.lock>0&&t<=this.power)return;const i=Math.hypot(e,n);this.dx=i>.001?e/i:0,this.dy=i>.001?n/i:-1,this.power=t,this.age=0,this.lock=.085}step(t,e,n,i){if(i)return this.reset();this.age+=t,this.lock-=t,this.distantLock-=t,this.ramLock-=t,this.chainTime-=t,this.chainTime<=0&&(this.chain=0);for(const{kind:c,at:l,from:h,strength:u}of e){const d=l.x-(h?.x??n.x),f=l.z-(h?.z??n.z);switch(c){case"glide":this.kick(4.5,-d,f);break;case"ram":this.ramLock<=0&&(this.kick(6.7,-d,f),this.ramLock=.26);break;case"burst":this.kick(6.5,-d,f);break;case"pulse":u===void 0&&this.kick(9.5,0,-1);break;case"hit":(u===1||u===void 0)&&this.kick(8,d,-f);break;case"airdrop":this.kick(15/(1+Math.hypot(d,f)*.1),.14,-1);break;case"stamp":this.kick(u===void 0?11:6,0,-1);break;case"claim":u===void 0&&this.distantLock<=0&&(this.kick(5.5,-d,f),this.distantLock=.45);break;case"shutdown":if(this.distantLock>0)break;this.chain||(this.chainTime=.24),++this.chain>=3&&(this.kick(3.5,d,-f),this.distantLock=.52,this.chain=0);break}}if(!this.power||this.age>=.34){this.x=this.y=0;return}const r=this.power*Math.exp(-this.age*15)*(1-this.age/.34),a=r*Math.cos(this.age*41),o=r*Math.sin(this.age*65)*.23;this.x=this.dx*a-this.dy*o,this.y=this.dy*a+this.dx*o}}const Gu=new ni(1,1,1),Fy=new Is(.5,.5,1,10),Oy=new Ca({roughness:.79,metalness:.12}),Qc=13208407,Ms=4341310,tl=6522773,Kd=16163637,Ha=16770728,Vu={sawhorse:[Kd,Ha,Ms],drum:[tl,Ha,Ms],crate:[Qc,8541760,15185022]};function jo(s,t){const e=new vn(s,Oy,t);return e.count=0,e.frustumCulled=!1,e}const $o=80;function By(){return{x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,age:99,size:0,tint:0}}class Hy{group=new Ue;boxes=jo(Gu,420);drums=jo(Fy,100);chips=jo(Gu,$o);pieces=Array.from({length:$o},By);brush=new Qt;color=new wt;last;revision=-1;stages=[];cursor=0;constructor(){this.chips.instanceMatrix.setUsage(ke),this.group.add(this.boxes,this.drums,this.chips)}draw(t,e,n,i=1){if(this.group.visible=!!t,!t)return;const r=this.last!==t;if(r){this.last=t,this.stages.length=0;for(const a of this.pieces)a.age=99}if(r||this.revision!==t.revision){this.boxes.count=this.drums.count=0;for(const[a,o]of t.props.entries())this.model(o),!r&&o.stage>this.stages[a]&&!n&&this.scatter(o,i),this.stages[a]=o.stage;this.finish(this.boxes),this.finish(this.drums),this.revision=t.revision}if(n){for(const a of this.pieces)a.age=99;this.chips.count=0}else this.animate(Math.min(e,.1))}finish(t){t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}put(t,e){const n=t.count++;this.brush.updateMatrix(),t.setMatrixAt(n,this.brush.matrix),t.setColorAt(n,this.color.setHex(e))}model(t){const e=Math.cos(t.angle),n=Math.sin(t.angle),i=(a,o,c,l,h,u,d,f=0,m=!1)=>{this.brush.position.set(t.x+a*e+c*n,o,t.z-a*n+c*e),this.brush.rotation.set(0,t.angle,f,"YXZ"),this.brush.scale.set(l,h,u),this.put(m?this.drums:this.boxes,d)};if(t.stage===2){for(let a=0;a<3;a++)i(-.25+a*.23,.032,Math.sin(a*3.9)*.33,.13+a*.06,.046,.095,Vu[t.kind][a]);return}const r=t.stage===1;if(i(.04,.018,.06,.88,.023,.6,5590857),t.kind==="drum"){i(0,.41,0,.66,.77,r?.46:.66,tl,r?-.19:0,!0);for(const a of[.19,.6])i(0,a,0,.69,.064,r?.49:.69,Ms,r?-.19:0,!0);i(0,.43,0,.68,.14,r?.49:.68,Ha,r?-.19:0,!0),i(r?-.11:0,.8,0,.65,.035,.65,tl,r?.47:0,!0),i(.13,.84,.1,.1,.032,.1,Ms,0,!0)}else if(t.kind==="crate"){i(0,.34,0,.75,.55,.61,8541760);for(let a=0;a<4;a++)r&&a===1||(i(-.29+.19*a,.38,.31,.17,.59,.037,Qc),i(-.29+.19*a,.655,0,.17,.041,.64,14263156));i(0,.39,.348,.79,.099,.05,15185022,r?-.62:.48);for(const a of[-.28,.28])i(a,.08,0,.12,.14,.71,Ms)}else{for(const o of[-.34,.34])i(o,.08,0,.15,.12,.64,Ms),i(o,.36,0,.08,.56,.1,Qc,r?.18:0);const a=r?-.27:0;i(0,.55,0,.97,.28,.13,Kd,a);for(const o of[-.32,0,.32])for(const c of[-.068,.068])i(o,.55+o*a,c,.102,.26,.013,Ha,-.34+a)}}scatter(t,e){let n=t.cell*21+7*t.stage;const i=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),r=Math.ceil((t.stage===2?11:4)*(.35+.65*e));for(let a=0;a<r;a++){const o=this.pieces[this.cursor++%$o],c=i()*Math.PI*2,l=.4+1.75*i();o.x=t.x+.16*Math.cos(c),o.z=t.z+.16*Math.sin(c),o.y=.3+i()*.29,o.vx=Math.cos(c)*l,o.vz=Math.sin(c)*l,o.vy=1.25+i()*1.85,o.age=0,o.spin=i()*14-7,o.size=(t.stage===2?.13:.065)*(.6+i()),o.tint=Vu[t.kind][a%3]}}animate(t){this.chips.count=0;for(const e of this.pieces){if(e.age>=1.5)continue;if(e.age+=t,e.x+=e.vx*t,e.z+=e.vz*t,e.vy-=9.81*t,e.y+=e.vy*t,e.y<.052){e.y=.052,e.vy=e.vy<-.45?-e.vy*.25:0;const i=Math.exp(-11*t);e.vx*=i,e.vz*=i}const n=e.size*Math.max(0,Math.min(1,(1.5-e.age)*3));this.brush.position.set(e.x,e.y,e.z),this.brush.rotation.set(e.spin*e.age,e.spin*.4,e.spin*e.age*.7),this.brush.scale.set(n*1.6,n*.56,n),this.put(this.chips,e.tint)}this.chips.count&&this.finish(this.chips)}}const Gy={xp:new wt(5566666),magnet:new wt(11967231),cache:new wt(16763715)};class Vy{group=new Ue;chips=new vn(new Tr(.2),new Ca({roughness:.27,metalness:.28,emissive:1454378}),rd);rotor=new Ue;bell=new we(new Xa(.96,1,48),new He({color:4912598,transparent:!0,opacity:.75,depthWrite:!1,side:mn}));lines=new Float32Array(18);geometry=new Pe;line=new Vm(this.geometry,new Cd({color:9239039,transparent:!0,opacity:.9}));transform=new Qt;constructor(){this.chips.instanceMatrix.setUsage(ke),this.chips.frustumCulled=!1;const t=new we(new Ar(.16,8,6),new Ca({color:16495938,emissive:3678217}));t.scale.set(1.25,.78,1),this.rotor.add(t);const e=new we(new ni(.78,.035,.13),new Ca({color:4844239,emissive:1325106}));e.position.y=.12,this.rotor.add(e),this.bell.rotation.x=-Math.PI/2,this.geometry.setAttribute("position",new cn(this.lines,3).setUsage(ke)),this.line.frustumCulled=!1,this.group.add(this.chips,this.rotor,this.bell,this.line)}draw(t,e,n){if(this.group.visible=!!t,!t)return;const i=n?0:t.time,r=this.transform;this.chips.count=t.drops.length;for(let o=0;o<t.drops.length;o++){const c=t.drops[o],l=c.kind!=="xp",h=l?1.7:Math.min(1.28,.85+c.value*.045);r.position.set(c.x,.24+(l?.1:0)+Math.sin(i*3+c.id)*.035,c.z),r.rotation.set(0,c.id+i*1.35,l?.18:0),r.scale.set(h,h*(l?1.1:.88),h),r.updateMatrix(),this.chips.setMatrixAt(o,r.matrix),this.chips.setColorAt(o,Gy[c.kind])}this.chips.count&&(this.chips.instanceMatrix.needsUpdate=!0,this.chips.instanceColor&&(this.chips.instanceColor.needsUpdate=!0)),this.rotor.visible=!!t.rank.rotor,this.rotor.position.set(e.x+Math.cos(t.time*2.35)*.84,1.3+Math.sin(i*4)*.06,e.z+Math.sin(t.time*2.35)*.84),this.rotor.rotation.y=i*6,this.bell.visible=t.ringFlash>0,this.bell.visible&&(this.bell.position.set(t.ringOrigin.x,.13,t.ringOrigin.z),this.bell.scale.setScalar(t.ringRadius*(n?.87:1-t.ringFlash/.42)),this.bell.material.opacity=.3+t.ringFlash);const a=Math.min(3,t.beams.length);if(this.line.visible=a>0,a){for(let o=0;o<a;o++){const c=t.beams[o];this.lines.set([t.drone.x,1.3,t.drone.z,c.x,.55,c.z],o*6)}this.geometry.attributes.position.needsUpdate=!0,this.geometry.setDrawRange(0,a*2)}}}const Wu=25,Xu=24,Wy=11.9,Xy=17.5;class qy{constructor(t){this.canvas=t,this.renderer=new I_({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=qe,this.camera.position.set(0,Wu,Xu),this.camera.lookAt(0,0,0),this.streetAngle.copy(this.camera.quaternion),this.camera.updateMatrixWorld(),this.up.set(0,1,0).applyQuaternion(this.camera.quaternion),this.actors=new TM(this.camera.quaternion);const e=Ut?new Wh(12175587,6841194,1.72):new Wh(16773335,8885655,2.25),n=new $h(Ut?16170881:16770758,Ut?1.23:2.05),i=new $h(12445679,.72);n.position.set(-11,24,13),i.position.set(16,8,-14),this.scene.background=this.backdrop,this.scene.fog=this.aerialHaze,this.scene.add(e,n,i,this.actors.group,this.water.group,this.rust.mesh,this.airdrop.group,this.threats.group,this.debris.group,this.fieldKit.group),this.depotScenery&&this.scene.add(this.depotScenery.group),new ResizeObserver(()=>this.needsResize=!0).observe(t),this.resize()}canvas;renderer;scene=new km;camera=new Ml(-1,1,1,-1,.1,110);backdrop=new wt;aerialHaze=new gl(11254200,39,93);streetAngle=new ks;ray=new $m;screen=new Nt;plane=new ui(new D(0,1,0),0);hit=new D;projected=new D;up=new D;actors;water=new Py;rust=new zy;airdrop=new cM;threats=new lM;impact=new Ny;motionPreference=window.matchMedia("(prefers-reduced-motion: reduce)");debris=new Hy;fieldKit=new Vy;quality=new ff;needsResize=!0;dpr=0;depotScenery=Ut?oy():null;district=null;width=0;height=0;density=0;time=0;mode="district";focus={x:0,z:0};tracked=null;projection(){const t=this.width/this.height,e=this.mode==="district"?Math.max(xi+3,(xi*Math.abs(this.up.z)+2.2)*t):this.mode==="field"?Math.max(Xy,Wy*t):this.mode==="depot"?Math.max(6.7,4.7*t):Math.max(this.mode==="attract"?8.5:6.4,7.4*t),n=e/t;this.camera.left=-e,this.camera.right=e,this.camera.top=n,this.camera.bottom=-n,this.camera.updateProjectionMatrix()}resize(){const t=window.devicePixelRatio||1;if(!this.needsResize&&t===this.dpr)return;const e=this.canvas.clientWidth,n=this.canvas.clientHeight;if(e<=0||n<=0)return;this.needsResize=!1,this.dpr=t;const i=df(this.quality.tier,e,n,t);if(e===this.width&&n===this.height&&i===this.density)return;const r=e!==this.width||n!==this.height;this.width=e,this.height=n,this.density=i,this.renderer.setDrawingBufferSize(e,n,i),r&&this.projection()}setGraphics(t){this.quality.select(t),this.canvas.dataset.graphicsMode=t,this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0}sampleFrame(t){const e=this.quality.tier;this.quality.sample(t),e!==this.quality.tier&&(this.canvas.dataset.graphicsTier=this.quality.tier,this.needsResize=!0)}drawGateOpening(t){this.depotScenery?.onceOpen(t)}screenPoint(t,e=0){return this.projected.set(t.x,e,t.z).project(this.camera),{x:(this.projected.x+1)*this.width*.5,y:(1-this.projected.y)*this.height*.5}}aim(t,e){const n=this.canvas.getBoundingClientRect();if(!n.width||!n.height)return null;const i=(t-n.left)/n.width,r=(e-n.top)/n.height;return i<0||i>1||r<0||r>1||(this.resize(),this.screen.set(i*2-1,1-r*2),this.ray.setFromCamera(this.screen,this.camera),!this.ray.ray.intersectPlane(this.plane,this.hit))?null:{x:this.hit.x,z:this.hit.z}}draw(t,e,n,i="district",r){n||=this.motionPreference.matches,this.tracked!==t.player&&(this.impact.reset(),this.airdrop.clear());const a=this.mode!==i;this.mode=i,this.resize(),a&&(this.projection(),this.canvas.dataset.camera=i);const o=i==="follow",c=Math.max(0,Et/2-this.camera.right+3),l=Math.max(0,Ce/2-this.camera.top/Math.abs(this.up.z)+3.5),h=i==="depot",u=i==="field",d=(S,R,U)=>Math.sign(S)*Math.min(U,Math.max(0,Math.abs(S)-R));this.depotScenery&&(this.depotScenery.group.visible=h);const f=i==="attract",m=f&&this.width/this.height>=1.22,x=h?ch.x:m?t.player.x-this.camera.right*.37:o?Ut?xn.clamp(t.player.x,-c,c):t.player.x:u?d(t.player.x,this.camera.right*.66,c):0,g=h?ch.z:f?t.player.z+(m?-2.3:4):o?Ut?xn.clamp(t.player.z,-l,l):t.player.z:u?d(t.player.z,this.camera.top/Math.abs(this.up.z)*.64,l):0,p=a||this.tracked!==t.player||n?1:1-Math.exp(-18*e);this.focus.x+=(x-this.focus.x)*p,this.focus.z+=(g-this.focus.z)*p,this.tracked=t.player,this.district?.map!==t.map&&(this.district&&(this.scene.remove(this.district.group),this.district.dispose()),this.district=new ay(t.map,this.camera.quaternion),this.scene.add(this.district.group),this.backdrop.setHex(Ni[t.map.district].backdrop),this.aerialHaze.color.copy(this.backdrop),this.water.clear(),this.rust.clear()),this.time+=e,this.district.update(t,this.time,n,f||h),this.actors.draw(t,this.time,n,r,f||h);const M=Zu[this.quality.tier].effects;if(t.phase==="combat"&&!f&&!h?this.airdrop.draw(t.airdrops,t.events,e,n,M):this.airdrop.group.visible&&this.airdrop.clear(),t.phase==="combat"&&!f&&!h?this.threats.draw(t.enemies,t.threats,n):this.threats.hide(),!f&&!h&&this.rust.draw(t,e),this.water.draw(t,e,n,M),this.debris.draw(t.scenery,e,n,M),this.fieldKit.draw(f||h?void 0:t.survivors,t.player,n),h)this.camera.position.set(this.focus.x+8.6,22.5,this.focus.z+24),this.camera.lookAt(this.focus.x,0,this.focus.z);else if(f){const S=n?0:Math.sin(this.time*.28)*.55;this.camera.position.set(this.focus.x+12+S,18,this.focus.z+24),this.camera.lookAt(this.focus.x,0,this.focus.z)}else this.camera.quaternion.copy(this.streetAngle),this.camera.position.set(this.focus.x,Wu,Xu+this.focus.z);this.impact.step(e,t.events,t.player,n||f||h);const{x:y,y:v}=this.impact,T=this.camera.position,E=T.x,A=T.y,L=T.z,b=2*this.camera.top/Math.max(1,this.height);(y||v)&&(T.x+=y*b,T.y+=v*this.up.y*b,T.z+=v*this.up.z*b),this.camera.updateMatrixWorld(),this.renderer.render(this.scene,this.camera),(y||v)&&(T.set(E,A,L),this.camera.updateMatrixWorld())}}class Yy{meter=document.createElement("div");label=document.createElement("span");bar=document.createElement("progress");sheet=document.createElement("dialog");caption=document.createElement("p");options=document.createElement("div");reroll=document.createElement("button");cards=null;game=null;constructor(){this.meter.className="kit-meter",this.bar.setAttribute("aria-label","Salvage experience"),this.meter.append(this.label,this.bar),document.querySelector(Ut?".shift-clock":".field-condition")?.append(this.meter),this.meter.title="Walk over turquoise salvage to draft field gear. Violet reels and gold boss caches attract the whole street.",this.sheet.className="kit-draft",this.sheet.setAttribute("aria-labelledby","kit-heading");const t=document.createElement("header"),e=document.createElement("small"),n=document.createElement("h2");e.textContent="STREET WORKS  /  FIELD REQUISITION",n.id="kit-heading",n.textContent="Choose your field kit",t.append(e,n,this.caption),this.options.className="kit-options",this.reroll.type="button",this.reroll.className="kit-reroll",this.reroll.onclick=()=>{this.game?.survivors.reroll(),this.draw(this.game)},this.sheet.append(t,this.options,this.reroll),document.body.append(this.sheet),this.sheet.addEventListener("cancel",i=>i.preventDefault()),window.addEventListener("keydown",i=>{this.sheet.open&&(/^Digit[123]$/.test(i.code)||/^Numpad[123]$/.test(i.code)?(i.preventDefault(),i.stopImmediatePropagation(),i.repeat||this.choose(Number(i.code.slice(-1))-1)):i.key==="Escape"?(i.preventDefault(),i.stopImmediatePropagation()):i.key!=="Tab"&&i.key!==" "&&i.key!=="Enter"&&i.stopImmediatePropagation())},!0)}choose(t){const e=this.game,n=e?.survivors.choices[t];!e||!n||!e.chooseFieldCard(n)||(this.draw(e),this.sheet.open||document.getElementById("street")?.focus({preventScroll:!0}))}draw(t){this.game=t;const e=t?.survivors;if(this.meter.hidden=t?.phase!=="prep"&&t?.phase!=="combat",e&&!this.meter.hidden){const n=Math.min(e.xp,e.goal),i="KIT "+e.level+"  ·  "+n+"/"+e.goal+" XP";this.label.textContent!==i&&(this.label.textContent=i,this.bar.max=e.goal,this.bar.value=n)}if(!e||!e.choices.length||t?.phase!=="combat"){this.sheet.open&&this.sheet.close(),this.cards=null;return}this.cards!==e.choices&&(this.cards=e.choices,this.caption.textContent="Salvage level "+e.level+"  ·  Shift paused. Pick one to resume.",this.options.replaceChildren(),e.choices.forEach((n,i)=>{const r=document.createElement("button"),a=document.createElement("small"),o=document.createElement("strong"),c=document.createElement("span");r.type="button",r.dataset.fieldCard=n;const l=n in e.rank;a.textContent=i+1+"  /  "+(l?"RANK "+(e.rank[n]+1)+"/3":n==="wing"||n==="surge"?"EVOLUTION":"SUPPLY"),o.textContent=Jl[n][0],c.textContent=Jl[n][1],r.append(a,o,c),r.onclick=()=>this.choose(i),this.options.append(r)}),this.reroll.disabled=!e.rerolls,this.reroll.textContent=e.rerolls?"Redraw requisition · 1 this wave":"Redraw spent this wave",this.sheet.open||this.sheet.showModal(),this.options.querySelector("button")?.focus({preventScroll:!0}))}}function jy(){const s=matchMedia("(pointer: coarse)"),t=document.documentElement,e=()=>t.classList.toggle("touch-play",s.matches);return e(),s.addEventListener("change",e),document.addEventListener("pointerdown",n=>{n.pointerType==="touch"?t.classList.add("touch-play"):!s.matches&&n.pointerType==="mouse"&&t.classList.remove("touch-play")},{capture:!0}),()=>t.classList.contains("touch-play")}class qu{root=document.createElement("div");pad=document.createElement("div");vector={x:0,z:0};buttons=new Map;releases=[];constructor(t,e){this.root.className="touch-rig",this.root.hidden=!0,this.pad.className="touch-pad",this.pad.setAttribute("role","group"),this.pad.setAttribute("aria-label","Movement joystick");const n=document.createElement("span");n.setAttribute("aria-hidden","true");const i=document.createElement("small");i.textContent="Move",this.pad.append(n,i);const r=document.createElement("div");r.className="touch-actions";const a=({clientX:o,clientY:c})=>{const l=this.pad.getBoundingClientRect(),h=o-l.left-l.width/2,u=c-l.top-l.height/2,d=Math.hypot(h,u),f=l.width*.3,m=d<5?0:Math.min(1,(d-5)/(f-5));this.vector.x=d?h/d*m:0,this.vector.z=d?u/d*m:0,n.style.transform=`translate(${this.vector.x*f}px, ${this.vector.z*f}px)`};this.bind(this.pad,a,()=>{this.vector.x=this.vector.z=0,n.style.transform=""},a);for(const[o,c]of Object.entries(e)){const l=document.createElement("button");l.type="button",l.className="touch-action",l.dataset.action=o,l.textContent=c.label,this.buttons.set(o,l),this.bind(l,()=>{l.classList.add("is-held"),c.press()},()=>{l.classList.remove("is-held"),c.release?.()}),l.addEventListener("click",h=>{h.detail!==0||this.root.hidden||(c.press(),c.release?.())}),r.append(l)}this.root.append(this.pad,r),t.append(this.root)}bind(t,e,n,i){let r=null;const a=()=>{if(r===null)return;const o=r;r=null,t.hasPointerCapture(o)&&t.releasePointerCapture(o),n()};this.releases.push(a),t.addEventListener("pointerdown",o=>{r!==null||o.button!==0||this.root.hidden||(o.preventDefault(),r=o.pointerId,t.setPointerCapture(r),e(o))}),i&&t.addEventListener("pointermove",o=>{o.pointerId===r&&i(o)});for(const o of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(o,c=>{c.pointerId===r&&a()})}active(t){this.root.hidden!==!t&&(this.root.hidden=!t,t||this.reset())}reset(){this.releases.forEach(t=>t())}}const $y={volume:.6,sensitivity:1,reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,subtitles:!0,graphics:"auto"},Jd=Ut?"streetbusters.expanded.v1":"streetbusters.v1",Yu=5,Zy={Digit1:"planter",Digit2:"barrier",Digit3:"sprinkler",Digit4:"tap"},Ky={KeyW:!0,KeyA:!0,KeyS:!0,KeyD:!0,ArrowUp:!0,ArrowLeft:!0,ArrowDown:!0,ArrowRight:!0},Zo={prep:!0,combat:!0,upgrade:!0};function ms(s,t){try{const e=localStorage.getItem(`${Jd}.${s}`);return e===null?t:JSON.parse(e)}catch{return t}}function sr(s,t){try{localStorage.setItem(`${Jd}.${s}`,JSON.stringify(t))}catch{}}function Jy(s,t,e){const n=new r0,i=new Yy;Ut&&(document.documentElement.classList.add("expanded-district"),document.getElementById("prototype-dispatch").hidden=!1,document.getElementById("prototype-link").hidden=!0,document.getElementById("prototype-indicators").hidden=!1,document.querySelector("#start-run small").textContent="10 waves · one connected district",document.querySelector("#start-short small").textContent="Same district, shorter waves",document.querySelector("#skip-prep").textContent="Start wave",document.querySelector(".touch-guide").textContent="Use the left stick to move and hold the street to spray. To build, pick gear, tap a tile to preview it, then tap Place. Stop spraying near a blue tap to refill automatically.");const r=Ut?new $p(t):null,a=new Qo,o=Ut?new Yp:null;let c=o!==null,l=null;const h=320,u=document.querySelector("#depot"),d=document.querySelector("#depot-gate"),f=document.querySelector("#depot-tip"),m=document.querySelector("#depot-water"),x=o&&new $u(m),g={...$y,...ms("settings",{})};g.graphics=Ku(g.graphics),t.setGraphics(g.graphics);const p={normal:ms("best",0),short:ms("shortBest",0)};let M=ms("bonglandiaUnlocked",!1),y=ms("neighborDistinction",0),v=null,T=!1,E=!1,A=!1,L=!1,b=null,S=!1,R=null,U=0,V=performance.now();const H=new Set,O={x:0,z:0,aim:{x:.5,z:4.5},spray:!1,refill:!1,burst:!1,pulse:!1,glide:!1},X=jy(),tt=new jp(Ut);let B=null,nt=!1,ht=!1;const St=document.querySelector("#map-view"),It=()=>!!v?.survivors.choices.length,le=[document.querySelector("#hose-nozzle"),document.querySelector("#depot-nozzle")],ye=ms("nozzle","narrow");let Xt=Vi.find(k=>k===ye)??"narrow";for(const k of le){for(const Y of Vi){const Mt=new Option(ar[Y].label,Y);Mt.title=ar[Y].description,k.add(Mt)}k.value=Xt,k.title=ar[Xt].description,k.addEventListener("change",()=>{const Y=Vi.find(Mt=>Mt===k.value);Y&&Z(Y)})}function Z(k){Xt=k,sr("nozzle",Xt);for(const Y of le)Y.value=Xt,Y.title=ar[Xt].description;v&&(v.player.nozzle=k),o&&(o.game.player.nozzle=k)}function J(){if(!B)return;const{id:k}=B;B=null,s.hasPointerCapture(k)&&s.releasePointerCapture(k),O.spray=!1}function dt(k){nt=k,tt.reset(),J(),R=null,St.setAttribute("aria-pressed",String(k)),Ut&&(document.documentElement.classList.toggle("district-overview",k),k&&oe()),ie()}St.addEventListener("click",()=>dt(!nt));function Ft(){!v||T||E||It()||v.interact()&&(oe(),E=!0)}function yt(){return!T&&!E&&!It()&&l===null&&!(Ut&&nt)&&(c||v?.phase==="prep"||v?.phase==="combat")}const Yt={label:"Glide",press:()=>{yt()&&(n.unlock(),ht=!0)},release:()=>{ht=!1}},Ee=new qu(document.getElementById("hud"),{burst:{label:"Burst",press:()=>{v?.phase==="combat"&&(O.burst=!0)}},pulse:{label:"Pulse",press:()=>{v?.phase==="combat"&&(O.pulse=!0)}},glide:Yt,use:{label:"Use",press:()=>{n.unlock(),Ft()}}}),P=Ee.buttons.get("pulse"),xe=Ee.buttons.get("glide"),Ot=o&&new qu(u,{glide:Yt}),Rt=Ot?.buttons.get("glide");for(const k of[xe,Rt])k?.setAttribute("aria-label","Hold to glide");const gt=()=>c?o?.game??null:null;function ve(k,Y,Mt=!0){k.disabled===Mt&&(k.disabled=!Mt);const I=Y.thrusting?"thrust":Y.gliding?"coast":Y.water<=0?"dry":"ready";k.dataset.glide!==I&&(k.dataset.glide=I)}function ft(k,Y=!1){o&&(oe(),l=null,d.disabled=!1,t.drawGateOpening(0),Y&&o.reset(),c=k,u.hidden=!k,document.documentElement.classList.toggle("depot-open",k),k?(o.game.player.nozzle=Xt,Object.assign(O.aim,o.game.player.aim),ie()):Ot?.active(!1))}function Vt(){if(!(!c||l!==null)){if(g.reduced){C(!1);return}oe(),n.unlock(),l=performance.now(),d.disabled=!0}}d.addEventListener("click",Vt),document.getElementById("depot-menu").addEventListener("click",()=>{ft(!1),document.querySelector("#start-run")?.focus({preventScroll:!0})}),document.getElementById("return-depot").addEventListener("click",()=>ft(!0));function oe(k=!1){H.clear(),J(),k||(Ee.reset(),Ot?.reset()),O.spray=!1,O.burst=!1,O.pulse=!1,O.glide=!1,ht=!1,U=0;const Y=v??gt();Y&&(Y.player.spraying=!1,Y.player.thrusting=!1,Y.player.moving=!1)}function ie(){s.focus({preventScroll:!0})}function C(k){ft(!1),oe(),dt(!1),v=new Qo(k),v.player.nozzle=Xt,R=null,b=null,Object.assign(O.aim,v.player.aim),T=!1,E=!1,L=k,A=!1,navigator.userActivation?.hasBeenActive&&n.unlock(),ie()}function _(){!v||!Zo[v.phase]||It()||(oe(),T=!0)}function F(){T=!1,n.unlock(),ie()}function $(){T||E||(v?.skip(),ie())}function Q(k){T||!v?.buyUpgrade(k)||(oe(),tt.reset(),ie())}function q(k){!T&&!E&&(v?.select(k),S=!1,tt.reset()),ie()}function bt(){v&&!T&&!E&&!nt&&tt.confirm(v),ie()}function rt(){v?.build&&v.phase==="prep"&&q(v.build)}function xt(){E=!1,ie()}const vt=new Df({start:C,resume:F,pause:_,menu:()=>{oe(),v=null,dt(!1),E=!1,T=!1,o&&ft(!0,!0)},restart:()=>C(L),skip:$,select:q,confirmPlacement:bt,cancelPlacement:rt,upgrade:Q,settings:k=>{Object.assign(g,k),k.graphics&&t.setGraphics(k.graphics),sr("settings",g)},closeHelper:xt},g,Yu);vt.drawProgress(M,y);function it(k){A=!0;const Y=k.short?"short":"normal",Mt=k.score.total;Mt>p[Y]&&(p[Y]=Mt,sr(k.short?"shortBest":"best",Mt)),k.evicted&&!M&&(M=!0,sr("bonglandiaUnlocked",M)),k.evicted&&k.helped>=Yu&&k.helped>y&&(y=k.helped,sr("neighborDistinction",y)),vt.drawProgress(M,y)}function ct(k){k.pointerType!=="touch"&&(S=k.target===s,b===null?b={x:k.clientX,z:k.clientY}:(b.x=k.clientX,b.z=k.clientY),R=t.aim(b.x,b.z))}window.addEventListener("pointermove",ct),window.addEventListener("resize",()=>{b&&(R=t.aim(b.x,b.z))}),s.addEventListener("pointerdown",k=>{if(!(!v&&!c||l!==null||T||E||It()||Ut&&nt)){if(k.pointerType==="touch"){if(B||!c&&v?.phase!=="prep"&&v?.phase!=="combat")return;k.preventDefault(),n.unlock();const Y=!c&&v?.phase==="prep";B={id:k.pointerId,x:k.clientX,y:k.clientY,aimX:k.clientX,aimY:k.clientY,place:Y},R=t.aim(k.clientX,k.clientY),s.setPointerCapture(k.pointerId),O.spray=!Y;return}ct(k),ie(),n.unlock(),v?.phase==="prep"&&k.button===0&&R&&tt.attempt(v,R),!(!c&&v?.phase!=="combat")&&(k.button===0&&(O.spray=!0,s.setPointerCapture(k.pointerId)),k.button===2&&!c&&(O.burst=!0))}}),s.addEventListener("pointermove",k=>{B?.id===k.pointerId&&(B.aimX=k.clientX,B.aimY=k.clientY,R=t.aim(k.clientX,k.clientY))}),s.addEventListener("pointerup",k=>{if(B?.id===k.pointerId){if(B.place&&v?.phase==="prep"&&!T&&!E&&Math.hypot(B.x-k.clientX,B.y-k.clientY)<14){const Y=t.aim(k.clientX,k.clientY);Y&&tt.tap(v,Y)}J()}});for(const k of["pointercancel","lostpointercapture"])s.addEventListener(k,Y=>{B?.id===Y.pointerId?J():Y.pointerType!=="touch"&&(O.spray=!1)});window.addEventListener("pointerup",k=>{k.pointerType!=="touch"&&k.button===0&&(O.spray=!1)}),s.addEventListener("contextmenu",k=>k.preventDefault()),window.addEventListener("keydown",k=>{if(!v&&!c||It())return;if(k.code==="Escape"&&!k.repeat){if(k.preventDefault(),c){document.getElementById("depot-menu").click();return}nt?dt(!1):E?xt():T?F():_();return}if(T||E||Ut&&nt||k.altKey||k.ctrlKey||k.metaKey)return;if(v?.phase==="upgrade"&&/^(Digit|Numpad)[123]$/.test(k.code)){if(k.preventDefault(),!k.repeat){const I=v.choices[Number(k.code.at(-1))-1];I&&Q(I)}return}if(k.target instanceof HTMLElement&&k.target.closest("button, input, select, textarea, a[href]"))return;const{code:Y}=k;if(n.unlock(),(Ky[Y]||Y==="Space")&&(k.preventDefault(),H.add(Y)),k.repeat)return;if(Y==="ShiftLeft"||Y==="ShiftRight"){k.preventDefault(),yt()&&H.add(Y);return}if(Y==="KeyQ"){k.preventDefault(),Z(Vi[(Vi.indexOf(Xt)+1)%Vi.length]);return}if(c){Y==="Enter"&&(k.preventDefault(),Vt());return}if(!v)return;Y==="KeyE"&&Ft(),Y==="Space"&&v.phase==="combat"&&(O.pulse=!0);const Mt=Zy[Y];Mt&&q(Mt),Y==="Enter"&&v.phase==="prep"&&$()}),window.addEventListener("keyup",k=>H.delete(k.code)),document.addEventListener("visibilitychange",()=>{document.hidden&&(c?oe():E||_())}),window.addEventListener("blur",()=>oe());function Pt(k){const Y=(k-V)/1e3,Mt=Math.min(.1,Y);if(V=k,l!==null){const j=Math.max(0,Math.min(1,(k-l)/h));t.drawGateOpening(j*j*(3-2*j)),j>=1&&C(!1)}const I=X()&&!!v&&!T&&!E&&!It()&&!(Ut&&nt)&&(v.phase==="prep"||v.phase==="combat");if(Ee.active(I),Ot?.active(c&&l===null&&X()),I&&v){const j=v.phase==="combat";for(const se of["burst","pulse"]){const jt=Ee.buttons.get(se);jt.hidden!==!j&&(jt.hidden=!j)}const ut=Math.ceil(v.player.pulseCooldown),Ct=ut?`Pulse ${ut}s`:"Pulse";P.textContent!==Ct&&(P.textContent=Ct),ve(xe,v.player,v.phase==="prep"||j)}const K=gt();if((v||K)&&l===null&&!T&&!E&&!It()&&!(Ut&&nt)){const j=+!!(H.has("KeyD")||H.has("ArrowRight"))-+!!(H.has("KeyA")||H.has("ArrowLeft")),ut=+!!(H.has("KeyS")||H.has("ArrowDown"))-+!!(H.has("KeyW")||H.has("ArrowUp")),Ct=K?Ot.vector:Ee.vector,se=j||Ct.x,jt=ut||Ct.z;if(O.x=K?se*.94+jt*.34:se,O.z=K?jt*.94-se*.34:jt,O.glide=yt()&&(ht||H.has("ShiftLeft")||H.has("ShiftRight")),B?R=t.aim(B.aimX,B.aimY):b&&(R=t.aim(b.x,b.z)),R){const nn=v?.phase==="prep"?1:1-Math.exp(-Mt*38*g.sensitivity);O.aim.x+=(R.x-O.aim.x)*nn,O.aim.z+=(R.z-O.aim.z)*nn}for(U+=Mt;U>=zr;){const nn=v?.phase;if(K?o.step(zr,O):v?.step(zr,O),O.burst=!1,O.pulse=!1,U-=zr,It()){oe();break}nn!==v?.phase&&(oe(!0),tt.reset())}}v&&!A&&(v.evicted||v.phase==="defeat")&&it(v),v?.build&&v.phase==="prep"&&!T&&!E&&!It()&&!(Ut&&nt)&&!X()&&S&&b&&tt.hover(t.aim(b.x,b.z));const at=tt.draw(T||E||Ut&&nt?null:v,X());vt.draw(v,T,E,v?.short?p.short:p.normal,at),i.draw(v&&!T&&!E&&!(Ut&&nt)?v:null);const pt=Ut||X(),et=K?"depot":v?nt?"district":pt?"follow":"field":"attract";if(!document.hidden&&!T&&!E&&t.sampleFrame(Y),t.draw(v??K??a,Mt,g.reduced,et,at),K){const j=t.screenPoint(Pi,1.66);d.style.left=`${Math.round(Math.max(72,Math.min(s.clientWidth-72,j.x)))}px`,d.style.top=`${Math.round(Math.max(106,Math.min(s.clientHeight-98,j.y)))}px`;const ut=Math.hypot(K.player.x-tc.x,K.player.z-tc.z)<1.85;Rt&&ve(Rt,K.player);const Ct=ut?K.player.water>=K.player.tank?"Tank full":K.player.spraying?"Release spray to refill":K.player.gliding?"Coasting · refill at rest":O.glide?"Release glide to refill":"Auto-refilling":X()?"Hold the street to spray · Hold Glide for thrusters":"WASD to move · Hold click to spray · Hold Shift to glide";f.textContent!==Ct&&(f.textContent=Ct),m.value=K.player.water,x?.draw(K.player),n.render(K.events,K.player.spraying,K.player.water,g.volume,!1,0,l===null&&K.player.thrusting),K.events.length=0}r?.draw(v&&!T&&!E&&Zo[v.phase]?v:null,nt,k),v?(n.render(v.events,!T&&!E&&!It()&&v.player.spraying,v.player.water,g.volume,!T&&!E&&!It()&&!(Ut&&nt)&&!!Zo[v.phase],v.enemies.length,!T&&!E&&!It()&&!(Ut&&nt)&&v.player.thrusting),v.events.length=0):K||n.render(a.events,!1,a.player.water,g.volume,!1),requestAnimationFrame(Pt)}e?C(!0):o&&ft(!0),requestAnimationFrame(Pt)}const bl=document.querySelector("#street");if(!bl)throw new Error("Missing street canvas");bl.tabIndex=-1;Qy(bl);async function Qy(s){const t=new URLSearchParams(location.search);try{if(t.get("bonglandia")==="1"){const{startBonglandia:e}=await cf(async()=>{const{startBonglandia:n}=await import("./bonglandia-CC_tC54m.js");return{startBonglandia:n}},[]);e(s)}else Jy(s,new qy(s),t.get("short")==="1")}catch(e){const n=document.createElement("p");n.setAttribute("role","alert"),n.className="startup-error",n.textContent="Streetbusters could not open the street. Try a browser with WebGL 2 enabled, then reload.",document.body.append(n),console.error(e)}}export{ni as B,wt as C,$h as D,Ue as G,Wh as H,vn as I,Vm as L,He as M,Ml as O,Xa as R,qe as S,qu as T,I_ as W,Ld as a,Id as b,mn as c,we as d,km as e,Is as f,Va as g,Nm as h,Td as i,cn as j,Pe as k,Cd as l,ke as m,Qt as n,Ca as o,r0 as p,jy as t};
