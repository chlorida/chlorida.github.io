(()=>{var Li=i=>document.getElementById(i),zu={ru:["\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443","\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443","\u041C\u0443\u0437\u044B\u043A\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430. \u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437"],en:["Play music","Mute music","Music unavailable. Try again"]},Vu='<svg class="tuner" aria-hidden="true" viewBox="0 0 56 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path fill="#f3ab53" fill-opacity=".41" stroke="none" d="M5 33C1 15 13 7 28 12c10 2 15 12 9 23l-13 3-5 5-7-7Z"/><path d="M7 32C2 28 3 21 7 19c-1-6 4-9 9-9 3-5 10-5 13-1 6-1 10 3 10 8 4 3 4 8 1 11-2 6-9 8-14 10l-2 5-9-1-2-5Z"/><path d="M18 37Q8 25 7 19m13 16Q12 18 16 10m7 23Q20 16 29 9m-3 25q3-13 13-17M13 37q7 1 13 1"/><path d="M13 15q-4 3-3 6m14-11q-3 .3-4 3" stroke="#ffcd84" stroke-width="2"/><g class="tuneWave" stroke="#ffaa51"><path d="M44 11q5 4 3 11"/><path d="M47 4q10 8 6 19"/></g><path class="tuneMute" d="M5 42 46 5" stroke-width="3.5"/></svg>';function Kl(){let i=Array.from(document.querySelectorAll(".musicKey")),e=Li("shortFilm"),t=Li("reel"),n=new Audio;n.loop=!0,n.preload="none",n.volume=0;let s="ru",r=!1,o=!1,a,c,l,h,d=()=>r&&!document.hidden,p=()=>Li("album").hidden?Li("sea").dataset.turn:Li("album").dataset.page;function f(){for(let w of i){let A=zu[s][o?2:r?1:0];w.setAttribute("aria-label",A),w.title=A,w.setAttribute("aria-pressed",String(r)),w.dataset.guide=r?"mute":"music"}}function m(){if(a)return;let w=window.AudioContext||window.webkitAudioContext;w&&(a=new w,l=a.createBiquadFilter(),l.type="lowpass",l.Q.value=.15,h=a.createGain(),c=a.createMediaElementSource(n),c.connect(l),l.connect(h),h.connect(a.destination),h.gain.value=0,n.volume=1)}function v(){let w=p(),A=a?.currentTime||0,R={front:8500,between:6600,back:12900,plexus:13900,"criminal-love":5600,contact:10400}[w]||10500;l&&l.frequency.setTargetAtTime(R,A,.31)}function g(){o=!0,r=!1,e.muted=!0,n.pause(),f()}function u(){let w=d()&&!t.open;if(e.muted=!(d()&&t.open),e.volume=.82,v(),!w||!n.src){h&&(h.gain.cancelScheduledValues(a.currentTime),h.gain.setTargetAtTime(0,a.currentTime,.018)),n.pause();return}let A=.82;h?(h.gain.cancelScheduledValues(a.currentTime),h.gain.setTargetAtTime(A,a.currentTime,.18)):n.volume=A,n.play().catch(R=>{R.name!=="AbortError"&&d()&&!t.open&&g()})}async function _(){if(r){if(!n.src&&!t.open){let w=globalThis.PRINTS?.["undertow.mp3"];n.src=w||"undertow.mp3"}u()}}function x(){if(o&&n.removeAttribute("src"),r=!r,o=!1,r){try{m(),a?.resume().catch(()=>{})}catch{}_()}else u();f()}for(let w of i)w.innerHTML=Vu,w.onclick=x;n.onerror=()=>{t.open||g()};let y=(w,A,R)=>new MutationObserver(R).observe(w,{attributes:!0,attributeFilter:A});return y(t,["open"],()=>{r?_():u()}),y(Li("album"),["data-page","hidden"],v),y(Li("sea"),["data-turn"],v),document.addEventListener("visibilitychange",u),window.addEventListener("pagehide",()=>{n.pause(),e.muted=!0}),window.addEventListener("pageshow",()=>{r&&_()}),w=>{s=w,f()}}var jl={fps:30,marks:{combat:0,cloth:56,trace:105,peroxide:159,clear:208,mop:241,push:343,looks:416,mask:512,drive:590,bay:650,menu:755,end:1013},exposure:{frames:199,tear:132,clear:177}};var{marks:jt,exposure:wr,fps:ns}=jl,Tr=new Map;function zs(i){if(!Tr.has(i)){let e=i+".mp4",t=globalThis.PRINTS?.[e],n=fetch(t||e,t?{}:{headers:{Range:"bytes=0-1"}}).then(async s=>{if(!s.ok)throw Error("Missing silent take");return s.status===206?(await s.arrayBuffer(),e):URL.createObjectURL(await s.blob())});Tr.set(i,n),n.catch(()=>Tr.delete(i))}return Tr.get(i)}function wo(i,e){let t=document.createElement("span");t.className="assay",t.hidden=!0,t.ariaHidden="true",i.append(t);let n="";return s=>{let r=s*ns,o=document.documentElement.lang==="ru",a=r<jt.trace||r>=jt.mop?"":r<jt.peroxide?"found":r<jt.clear?"proof":"clear",c=String(o)+a;if(n===c||(n=c,t.hidden=!a,!a))return;let l={found:o?"\u041E\u0441\u0442\u0430\u043B\u0441\u044F \u0441\u043B\u0435\u0434":"Trace detected",proof:o?"\u041F\u0435\u0440\u0435\u043A\u0438\u0441\u044C":"Peroxide",clear:o?"\u0421\u043B\u0435\u0434\u043E\u0432 \u043D\u0435\u0442":"No traces left"}[a];t.dataset.tone=a,t.innerHTML=e(a)+l}}var Ql={duet:["combat","cloth"],trace:["cloth","mop"],mop:["mop","push"],push:["push","looks"],looks:["looks","drive"],coast:["drive","menu"],cellar:["menu","end"]},Gu={ru:["\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442","\u041F\u0430\u0443\u0437\u0430","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C","\u0415\u0449\u0451 \u0440\u0430\u0437","\u0421\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0437\u0430\u0442\u0432\u043E\u0440","\u041A\u0430\u0434\u0440 \u0438\u0437 \u0438\u0433\u0440\u044B","\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430"],en:["Play scene","Pause","Resume","Replay","Take a photo","In-game still","Loading"]};function ec(i,e){let t=i.querySelector("#screenPlay"),n=i.querySelector("#insert"),s=matchMedia("(prefers-reduced-motion: reduce)"),r=document.querySelector("#camera"),o=wo(i.querySelector("#evidence"),e),a=()=>r.closest("#album").dataset.paused==="true",c=i.querySelector(".overprint"),l=c.querySelector("canvas"),h;function d(){let[B,O]=r.querySelectorAll("video"),k=Number(document.querySelector("#panorama").value)/100;c.style.setProperty("--divide",k*100+"%"),h??(h=l.getContext("2d")),h&&(h.clearRect(0,0,l.width,l.height),!(B.readyState<2||O.readyState<2)&&(h.drawImage(B,0,0,l.width,l.height),h.save(),h.beginPath(),h.rect(l.width*k,0,l.width,l.height),h.clip(),h.drawImage(O,0,0,l.width,l.height),h.restore()))}let p=new Map,f="ru",m="",v=0,g=0,u="still",_=0,x=!1,y=0,w=()=>{let O=u==="still"&&m==="exposure"?4:{still:0,run:1,paused:2,end:3,unavailable:5,loading:6}[u],k=["play","pause","play","replay","lens","soundless","clock"][O],q=Gu[f][O];t.dataset.guide=["play","pause","play","play","shutter","","pause"][O],t.setAttribute("aria-label",q),t.setAttribute("aria-pressed",String(u==="run")),t.disabled=u==="unavailable",t.dataset.icon!==k&&(t.dataset.icon=k,t.innerHTML='<span class="reelBadge">'+e(k)+"<span></span></span>"),t.querySelector("span span").textContent=q,i.dataset.projector=u};function A(B="paused"){_++,cancelAnimationFrame(y),n.pause(),B==="paused"&&i.removeAttribute("data-tear"),B==="end"&&o(0),u=B,w()}function R(){m&&u==="paused"&&p.has(m)&&!n.hidden&&!n.seeking&&p.set(m,n.currentTime),_++,cancelAnimationFrame(y),n.pause(),n.hidden=!0,t.hidden=!0,m="",o(0),i.removeAttribute("data-tear"),i.removeAttribute("data-projector")}function D(B){if(m!=="exposure"||s.matches||a())return;let O=B*ns-wr.tear;if(O>=0&&O<wr.clear-wr.tear){x=!0;let k=O<8?"latch":O<20?"drift":O<34?"slip":"thin";i.dataset.tear!==k&&(i.dataset.tear=k)}else i.dataset.tear&&i.removeAttribute("data-tear")}function S(){if(!x||(x=!1,s.matches||r.closest("#album").classList.contains("frozen")))return;let B=r.querySelector(".afterImage");B.getAnimations().forEach(O=>O.cancel()),B.animate([{clipPath:"inset(34% 0 52%)",opacity:1},{clipPath:"inset(34% 0 52%)",opacity:.98,offset:.36},{clipPath:"inset(61% 0 30%)",opacity:.92,offset:.39},{clipPath:"inset(61% 0 30%)",opacity:.9,offset:.72},{clipPath:"inset(61% 0 39%)",opacity:0}],{duration:1420,easing:"linear"})}function b(){if(u!=="run")return;let B=n.currentTime;if(D(B),m==="trace"&&o(B),B>=g-.034||n.ended){if(n.currentTime=v,n.paused){let O=_;n.play().catch(()=>{_===O&&A()})}D(v),m==="trace"&&o(v)}y=requestAnimationFrame(b)}async function E(){if(!i.open||!m||u==="unavailable"||u==="loading"||u==="run")return;let B=u==="paused"&&!n.hidden,O=++_;u="loading",w();try{let k=await zs(m==="exposure"?"exposure":"crossing");if(O!==_||((n.getAttribute("src")!==k||n.readyState<1)&&(n.muted=!0,n.src=k,await new Promise((q,V)=>{n.onloadedmetadata=q,n.onerror=V,n.load()})),O!==_)||(B||(n.currentTime=p.get(m)??v,n.seeking&&await new Promise((q,V)=>{n.onseeked=q,n.onerror=V})),O!==_))return;if(n.onerror=()=>{O===_&&(A("unavailable"),n.hidden=!0)},p.has(m)||document.hidden){n.hidden=!1,u="paused",w(),m==="trace"&&o(n.currentTime);return}if(await n.play(),O!==_)return;n.hidden=!1,u="run",w(),b()}catch{if(O!==_)return;if(n.readyState>=1&&n.error===null){u="paused",n.hidden=!1,w();return}u="unavailable",n.hidden=!0,w()}}function U(){!m||u==="unavailable"||(u==="run"||u==="loading"?(p.set(m,u==="run"?n.currentTime:v),A()):(p.delete(m),E()))}return t.onclick=U,document.addEventListener("visibilitychange",()=>{!m||!i.open||(document.hidden?(u==="run"||u==="loading")&&A():p.has(m)||E())}),{page(B,O){if(f=O,B===m){m==="trace"&&(u==="run"||u==="paused")&&o(n.currentTime),w();return}R(),!(!Ql[B]&&B!=="exposure")&&(m=B,B==="exposure"&&d(),[v,g]=m==="exposure"?[0,wr.frames/ns]:Ql[m].map(k=>jt[k]/ns),u="still",t.hidden=!1,w(),E())},toggle:U,hide:R,returnPrint:S}}var Wu={proof:'<path class="enamel" d="M10 15q8-2 18 2l2 15-19 2Z"/><path d="M13 5 25 4l1 5-12 1ZM15 10l-1 4q-5 2-5 6l1 11q0 4 5 4l13-1q4-1 3-6l-1-9q0-4-6-6l-1-4M14 24l12-1m-6-5v11m-3-24 1 4m4-4v4"/>',found:'<path d="M3 19Q20-1 36 19 20 40 3 19Z"/><path class="enamel" d="M20 6c-3 8-8 12-6 17s13 6 13-1q0-4-7-16Z"/><path d="M20 10q-5 6-5 11c0 7 11 6 10-1l-5-10ZM8 30 5 34M30 30l4 4"/>',clear:'<path class="enamel" d="m6 22 5-4 6 6 14-17 4 6L17 33Z"/><path d="m5 21 12 11 18-22M9 5v8m-4-4h8m15 17 1 8m-4-4h8"/>',mop:'<path class="enamel" d="M3 27 19 20l15 5-15 9L3 31Z"/><path d="m18 24 11-21 4 2-11 20M15 22 3 27l16 5 15-7-10-3M4 28l-1 4 16 4 15-7v-4M7 15l4 2m-5 5 5-2m24-6-4 3"/><path class="flag" d="M11 4 9 9l-5 1 4 2 2 5 2-5 5-1-4-2Z"/>',shove:'<path class="enamel" d="M8 16q3-5 7-1l6 8 8-2 2 4-11 4-8-7-6 10-3-3Z"/><path d="M8 13q-4-6 3-8 7 0 4 6-2 4-7 2ZM3 31l5-14 5-2 8 8 8-2 1 4-10 4-8-7-5 11M20 5l3 8m7-8-4 9m9-3-5 6m5 7-3 8m-5 0-5 3"/>',hood:'<path class="enamel" d="M8 31Q6 16 10 9q6-10 16-4 7 4 5 14l-2 10 5 4-25 2Z"/><path d="M6 33q4-6 2-14Q7 3 20 3q13 1 11 17l-2 8 5 4q-12 5-28 1Zm8-18q7-3 16-2l-1 6-13 1q-3-1-2-5Zm-2 11-1 5m6-4-1 5m7-4-1 3M14 9q2-3 6-3"/>',drawer:'<path class="enamel" d="M5 8 30 5l4 27-27 3Z"/><path d="M5 7 30 4l4 27-27 3ZM6 20l26-3M12 11l1 4 10-1v-4Zm2 13v4l11-1-1-4Z"/><path class="flag" d="m27 19 5 2 1 7-5 1Z"/>',ledge:'<path class="enamel" d="m3 24 20-2-2 12H3Z"/><path d="M3 24q9-2 20-2l-1 5-18 2m4 0v5m11-6-1 6M6 17c10 0 17-11 25-2m-5-1 5 1-1-6"/><path class="flag" d="m31 21 3 2-1 11-2 2-1-8Z"/>',clock:'<path d="M8 15a14 14 0 1 0 9-6M15 4l9-1m-4 0v5m9 2 3-3M4 13h8m-11 6h7"/><path class="enamel" d="M20 22 21 9Q32 10 33 19Z"/><path d="m20 13-1 10 9-5M20 32v-2m10-7h-2"/><circle cx="19" cy="23" r="2" class="flag"/>',feather:'<path d="M4 34c8-11 15-17 23-22M10 26Q8 9 35 4q-1 8-7 14l-7 1 4 2Q19 27 10 26Z"/><path class="enamel" d="m13 25 21-20-10 12-6 2 5 2Z"/><path d="M16 33q11 0 15-7"/>',omen:'<path d="M4 20Q11 9 19 10q8-1 16 10c-9 12-21 12-31 0ZM6 10l4 4M19 4v5m14 1-4 4M5 32l5-3m20 0 4 4"/><path class="enamel" d="M20 12q-10 6-4 14 11 4 11-7Z"/><path d="m22 13-6 7h6l-5 7"/>',clash:'<path class="enamel" d="m11 23 5 5Q31 18 34 4L19 17Z"/><path d="M4 32l8-10 6 6-10 7ZM14 21 34 4q-1 12-16 23M9 19l11 12M4 9l8 3m-2-9 4 5M30 29l5 4m-3-10h4"/>',blood:'<path class="enamel" d="M18 5C16 12 6 19 8 26s12 11 18 4Q31 23 18 5Z"/><path d="M18 4C16 12 5 19 8 27c4 11 24 7 19-5q-5-11-9-18ZM13 23q-1 4 3 5M29 12l3-6q6 9-2 9"/><circle cx="5" cy="14" r="2" class="flag"/>',wipe:'<path class="enamel" d="m4 25 9-12 17 2 6 14-13 4-19-3Z"/><path d="m4 24 9-11 16 2 6 13-15 2ZM4 24l-1 6 17 4 15-3v-3M9 21l10 2 5-5m-8 9 4 3M5 12q-1-5 4-7m8 3c6-3 13-1 16 1"/><path class="flag" d="m30 7 2-6 2 5 4 2-5 1-2 5-1-4-4-2Z"/>',drive:'<path class="enamel" d="M4 22l6-11 20-1 5 12v8L5 31Z"/><path d="M5 21 10 10Q19 8 29 10l5 10 1 10-31 1ZM3 20l33-1M8 30v4h4l1-4m14 0 1 4h4v-4M8 24l5 1m13 0 5-1m-15 2h7M3 15l4 2m26 0 3-2"/>',compare:'<path d="M2 19h35M11 10l-9 9 9 9m17-18 9 9-9 9M19 3v9m0 14v10"/>',cases:'<path class="enamel" d="M5 10 29 6 33 27 9 31Z"/><path d="M4 10 28 5 31 16M8 16 32 12 35 31 11 35Z"/><path d="m13 29 5-9 5 4 3-4 5 6M9 10l8-1"/><circle cx="27" cy="17" r="1.7" fill="currentColor"/>',mail:'<path class="enamel" d="m4 10 29-3 2 21-29 3Z"/><path d="M3 10 32 6Q34 7 34 9L36 27Q36 29 34 29L7 32Q5 32 5 30Z"/><path d="m4 11 16 10L33 8M6 30l10-12M34 28 24 18"/><path d="M9 13 21 12" opacity=".6"/>',globe:'<g class="axis"><path class="enamel" d="M29 6C20-1 8 7 6 17c-1 7 3 14 9 15 11 4 19-4 19-14Q31 3 16 5Z"/><circle cx="20" cy="19" r="14"/><path d="M7 16Q17 12 33 17M7 22Q20 29 33 22M20 5C11 9 11 29 20 33 29 28 28 9 20 5Z"/></g><path class="filament" d="M3 21C0 30 12 28 23 23S42 9 34 9"/><path class="flag" d="m28 10 7-2-2 7Z"/>',book:'<path class="enamel" d="m3 10 15 3L35 8l-1 21-15 4L4 29Z"/><path d="M19 11Q12 6 4 7L3 28Q11 28 19 33 27 28 36 28L35 7Q28 6 19 11ZM19 11V33M9 14l5 2M8 20l5 2M25 14l5-2M25 20l4-2"/><path class="flag" d="m26 6 4-1v9l-2-1-2 2Z"/>',leap:'<path class="enamel" d="M2 32H15L12 27H4ZM26 30l11-3v6H25Z"/><path d="M4 28h9l-1 5H3M25 30l12-2M8 22Q12 8 21 8M27 10Q33 14 33 22l-5-3m5 3 3-6"/><path class="flag" d="m19 5 4-3 3 7-3 6-5-5Z"/>',film:'<path class="enamel" d="M8 9Q18 4 31 9l2 20-25 3Z"/><path d="M4 7 34 5 36 30 6 33ZM11 7l2 25M27 6l2 24M5 13l6-1M6 20l5-1M6 26h6M28 12l5-1M29 18h5M29 24l5-1"/><path class="flag" d="m17 13 9 6-9 6Z"/>',replay:'<path class="enamel" d="M23 7a13 13 0 1 1-13 9l5 2a8 8 0 1 0 8-7Z"/><path d="M10 15a13 13 0 1 0 10-9L9 10m0 0 3-7M9 10l8 3"/><path class="flag" d="m17 14 9 6-9 6Z"/>',help:'<path class="enamel" d="M5 9Q16 0 29 6T34 26L18 29 9 35l1-8Q1 24 5 9"/><path d="M10 27C-2 22 2 4 17 4S37 10 36 19 26 29 19 29L9 35ZM15 14c1-8 13-6 10 0-1 3-5 2-5 6"/><circle cx="20" cy="24" r="1.7" fill="currentColor"/>',plane:'<path class="enamel" d="M35 5 29 33 16 24l-5 5-1-9-8-3Z"/><path d="M35 5 29 33 16 24l-5 5-1-9-8-3Z"/><path d="M11 20 29 10 16 24l-4 5"/><path class="flag" d="m33 7-3 13-5-5Z"/>',pdf:'<path class="enamel" d="M6 5 23 3l8 7 2 21-25 3Z"/><path d="M6 5 23 3l8 7 2 21-25 3ZM23 3l1 9 7-1M12 28l15-2M18 11l1 11-5-4m5 4 5-5"/>',ahead:'<path class="enamel" d="m12 4 20 15-17 17-2-7 11-10-12-9Z"/><path d="M4 20 31 19M17 7l15 12-13 13"/>',back:'<path class="enamel" d="m26 4-20 15 17 17 2-7-11-10 12-9Z"/><path d="M35 20 8 19M22 7 7 19l13 13"/>',close:'<path class="enamel" d="m4 10 6-6 10 12 10-10 5 5-11 10 9 10-5 4-10-10-9 8-5-4 11-10Z"/><path d="M7 7q8 11 24 24M31 7Q21 17 7 31"/>',lens:'<path d="M4 12h8l2-5h10l3 5h8l1 18-31 1Z"/><circle cx="20" cy="21" r="7" class="enamel" stroke="currentColor"/><path d="M16 21q0-4 4-4M29 15h2"/>',pause:'<path d="M8 7h8v24H8ZM23 7h8v24h-8Z" fill="currentColor"/>',play:'<path d="M10 6Q23 11 33 19Q24 27 10 33Z" fill="currentColor"/>',soundless:'<path d="M5 14h6l9-8V32l-9-8H5ZM25 14l10 10M35 14 25 24"/>',sheets:'<path class="enamel" d="m11 10 18-3 5 5-1 21-22 2Z"/><path d="M8 28 4 5l20-2 2 4M12 11l17-2 6 6-2 18-21 2Z"/><path d="m28 10-1 7 7-1m-16 7 9-1m-9 6 6-1"/>',check:'<path class="enamel" d="M4 20 9 15l7 6L31 5l5 4-20 24Z"/><path d="m5 19 11 11Q28 13 35 8"/>',compass:'<path class="enamel" d="m19 4 12 8 3 12-7 9-14 1-9-9 1-12Z"/><circle cx="19" cy="19" r="15"/><path d="M12 26 17 15 28 10 22 22Z"/><path class="flag" d="m28 10-6 12-5-7Z"/>'},Qt=i=>'<svg aria-hidden="true" focusable="false" class="stamp '+i+'" viewBox="0 0 39 39" fill="none" stroke="currentColor" stroke-width="2.55" stroke-linecap="round" stroke-linejoin="round">'+Wu[i]+"</svg>";function mn(i,e){let t=i.querySelector(":scope > .inkLabel")||i;t.textContent!==e&&(t.textContent=e)}function tc(){let i={"#dock [data-page=work]":"cases","#dock [data-page=contact]":"mail","#locale,.fieldLang":"globe","#return,#homeSign,.footnote [data-page=work]":"back","[data-guide=skip]":"ahead",".night .pageMark a":"back",".notebook":"book","[data-guide=enter]":"leap","[data-i=talk]":"mail","#shutter":"lens",".watch":"play","[data-guide=mail]":"mail","[data-guide=telegram]":"plane","#resume,#quickCV":"pdf","#example":"replay","#open":"help","#fieldPrev":"back","#fieldNext":"ahead","#fieldExit":"close","#close":"close","#fieldLink":"leap","#shortCV":"pdf","#shortExit":"back",".shortLinks [data-page=plexus]":"feather",".shortLinks [data-page=criminal-love]":"blood","#copyMail":"sheets"},e=document.createElement("span");e.className="wallKnob",e.ariaHidden="true",e.innerHTML=Qt("compare"),document.getElementById("evidence").append(e);for(let[t,n]of Object.entries(i))for(let s of document.querySelectorAll(t)){if(s.classList.contains("illustrated"))continue;let r=document.createElement("span");r.className="inkLabel",r.textContent=n==="close"?"":s.textContent.replace(/[↑↓]/g,"").trim(),s.classList.add("illustrated"),s.replaceChildren(r),s.insertAdjacentHTML("afterbegin",Qt(n)),s.matches(".watch")&&s.insertAdjacentHTML("afterbegin",Qt("pause")+Qt("replay"))}}var is={fps:30,frames:900,bpm:144,edits:[[0,31,"edge",10,40],[31,50,"edge+face",41,44],[50,75,"edge+face",45,52],[75,100,"face",53,73],[100,138,"edge",74,111],[138,153,"exposure",111,131],[153,200,"exposure",132,178],[200,250,"cloth",1068,1116],[250,289,"trace",1117,1143],[289,344,"peroxide",1144,1192],[344,363,"clean",1193,1203],[363,425,"mop",2221,2291],[425,500,"shove",851,923],[500,509,"look",213,228],[509,519,"look",229,244],[519,525,"look",245,260],[525,534,"look",261,276],[534,544,"look",277,292],[544,550,"look",293,308],[550,625,"mask",326,403],[625,650,"car",1733,1789],[650,750,"bay",1791,1895],[750,825,"menu",654,802],[825,900,"sign",298,446]],beats:[[0,"ledge","\u041B\u0443\u043C\u0438 \u0443\u0436\u0435 \u0437\u0430 \u043A\u0440\u0430\u0435\u043C. \u041D\u0430\u0436\u0430\u0442\u0438\u0435 \u043D\u0430 \u043F\u0440\u044B\u0436\u043E\u043A \u0437\u0430\u043F\u043E\u0437\u0434\u0430\u043B\u043E \u043D\u0430 67 \u043C\u0441.","Lumi is off the ledge. The jump input is 67 ms late."],[75,"feather","\u042F \u0434\u0430\u043B\u0430 \u0438\u0433\u0440\u043E\u043A\u0443 115 \u043C\u0441 \u043D\u0430 \u043F\u0440\u044B\u0436\u043E\u043A. \u0412\u0437\u043C\u0430\u0445 \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u0432 \u0437\u0430\u043F\u0430\u0441\u0435.","I gave players 115 ms to jump and keep their midair flap."],[200,"wipe","\u0422\u0440\u044F\u043F\u043A\u0430 \u0443\u0431\u0438\u0440\u0430\u0435\u0442 \u043A\u0440\u043E\u0432\u044C. \u0421\u0438\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u0432\u044B\u0434\u0430\u0451\u0442 \u0441\u043B\u0435\u0434.","The cloth wipes up the blood. Blue reveals what\u2019s left."],[289,"blood","\u041F\u0435\u0440\u0435\u043A\u0438\u0441\u044C \u0443\u0431\u0438\u0440\u0430\u0435\u0442 \u043E\u0441\u0442\u0430\u0442\u043A\u0438 \u043A\u0440\u043E\u0432\u0438. \u0421\u0438\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u0438\u0441\u0447\u0435\u0437\u0430\u0435\u0442.","Peroxide removes the last trace. The blue outline disappears."],[363,"mop","\u0428\u0432\u0430\u0431\u0440\u0430 \u043E\u0442\u0442\u0438\u0440\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0435 \u043C\u0435\u0441\u0442\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043A\u0430\u0441\u0430\u0435\u0442\u0441\u044F.","The mop cleans only where its pad touches the ground."],[425,"shove","\u041F\u043E\u0441\u043B\u0435 \u0442\u043E\u043B\u0447\u043A\u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0430\u044F \u043F\u044B\u0442\u0430\u0435\u0442\u0441\u044F \u0443\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0440\u0430\u0432\u043D\u043E\u0432\u0435\u0441\u0438\u0435.","A shove knocks a pedestrian off balance. She tries to recover."],[500,"hood","\u0428\u0435\u0441\u0442\u044C \u043E\u0431\u0440\u0430\u0437\u043E\u0432. \u0411\u0430\u043B\u0430\u043A\u043B\u0430\u0432\u0430 \u0434\u0432\u0438\u0436\u0435\u0442\u0441\u044F \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0440\u0443\u043A\u0430\u043C\u0438 \u042E\u043C\u0438.","Six outfits. The mask follows Yumi\u2019s hands as she pulls it on."],[625,"drive","\u0417\u0430 \u0440\u0443\u043B\u0451\u043C \u043F\u043E \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439 \u041D\u0430\u0433\u0438\u0443\u0440\u044B. \u0414\u0432\u0430 \u0440\u0430\u043A\u0443\u0440\u0441\u0430 \u043A\u0430\u043C\u0435\u0440\u044B.","Driving along the Nagiura waterfront from two camera angles."],[750,"drawer","\u0412 \u043C\u0435\u043D\u044E \u043A\u0430\u043C\u0435\u0440\u0430 \u043B\u0435\u0442\u0438\u0442 \u043A \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u043C\u0443 \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0443 \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0435.","The menu takes the camera to the selected object in the room."]]};var kt=i=>document.getElementById(i),nc={ru:{title:"\u0414\u0432\u0435 \u0438\u0433\u0440\u044B \u0437\u0430 30 \u0441\u0435\u043A\u0443\u043D\u0434",name:"\u0425\u043B\u043E\u0440\u0438\u0434\u0430",close:"\u041D\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0443",cta:"\u0414\u0432\u0435 \u0438\u0433\u0440\u044B \u0437\u0430 30 \u0441\u0435\u043A\u0443\u043D\u0434",tech:"Godot \xB7 GDScript / Unreal \xB7 C++",slow:"Godot \xB7 \u0437\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u043E",lang:"English",play:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C",pause:"\u041F\u0430\u0443\u0437\u0430",seek:"\u041F\u0435\u0440\u0435\u043C\u043E\u0442\u0430\u0442\u044C \u0440\u043E\u043B\u0438\u043A",lost:"\u0412\u0438\u0434\u0435\u043E \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u043B\u043E\u0441\u044C. \u041E\u0442\u043A\u0440\u043E\u0439 \u0440\u0430\u0437\u0431\u043E\u0440 \u043B\u044E\u0431\u043E\u0439 \u0438\u0433\u0440\u044B \u043D\u0438\u0436\u0435.",copy:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043F\u043E\u0447\u0442\u0443",ok:"\u0410\u0434\u0440\u0435\u0441 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D",again:"\u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0435\u0449\u0451 \u0440\u0430\u0437",manual:"\u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0430\u0434\u0440\u0435\u0441"},en:{title:"Two games in 30 seconds",name:"Chlorida",close:"Back to cover",cta:"30-second gameplay reel",tech:"Godot \xB7 GDScript / Unreal \xB7 C++",slow:"Godot \xB7 slow motion",lang:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",play:"Play",pause:"Pause",seek:"Seek through the reel",lost:"Video unavailable. Explore either game below.",copy:"Copy email",ok:"Email copied",again:"Try again",manual:"Copy email address"}};function ic(i,e){let t=kt("reel"),n=kt("shortFilm"),s=kt("shortTime"),r=kt("shortSurface"),o=kt("shortPlay"),a=kt("shortLine"),c=kt("shortExit"),l=kt("shortLang"),h=kt("copyMail"),d=kt("copied"),p=matchMedia("(prefers-reduced-motion: reduce)"),f="ru",m=nc[f],v=-1,g=0,u=!1,_=!1,x=!1,y=!1,w=0,A=C=>"0:"+String(Math.floor(C/is.fps)).padStart(2,"0"),R=Qt("play")+Qt("pause");o.innerHTML=R,kt("shortHold").innerHTML=Qt("play");function D(){let C=u||_||x;t.dataset.held=String(C);for(let I of[r,o])I.dataset.guide=C?"play":"pause",I.setAttribute("aria-label",x?m.again:C?m.play:m.pause);e()}function S(C=!1){let I=Math.max(0,Math.min(899,Math.floor(n.currentTime*is.fps+.001))),G=0;for(;is.beats[G+1]?.[0]<=I;)G++;if(+s.value!==I||C){let W=A(I);s.value=I,s.parentNode.style.setProperty("--pos",I/899*100+"%"),(C||kt("shortClock").textContent.slice(0,4)!==W)&&(kt("shortClock").textContent=W+" / 0:30",s.setAttribute("aria-valuetext",W+" / 0:30"))}let Y=I>=144&&I<200,se=Y?"fault":G;if(!C&&v===se)return;v=se;let oe=is.beats[G],ae=G<2;t.dataset.light=ae?"noon":G===8?"lamp":"bay",t.dataset.beat=G,kt("shortArt").innerHTML=Qt(oe[1]),kt("shortGame").textContent=ae?"The Plexus":"Criminal Love",kt("shortTech").textContent=Y?"Godot":ae?m.slow:"Unreal Engine",mn(a,x?m.lost:Y?f==="ru"?"\u0420\u0430\u0437\u0440\u044B\u0432 \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u2014 \u0447\u0430\u0441\u0442\u044C \u0438\u0433\u0440\u044B.":"The image breaks apart inside the game.":oe[f==="ru"?2:3]),t.open&&!p.matches&&!C&&!n.seeking&&(a.animate([{opacity:.3,transform:"translateY(.22em)"},{opacity:1,transform:"none"}],{duration:225,easing:"ease-out"}),kt("shortArt").animate([{transform:"rotate(-16deg) scale(.8)"},{transform:"rotate(4deg) scale(1.05)",offset:.7},{transform:"none"}],{duration:320}))}function b(){g=0,!(!t.open||n.paused||document.hidden)&&(S(),g=requestAnimationFrame(b))}function E(){!t.open||u||document.hidden||x||!n.src||n.play().catch(C=>{t.open&&!u&&C.name!=="AbortError"&&(_=!0,D())})}let U=0;function B(){let C=++U,I=performance.now(),G=I,Y=0;function se(){if(C!==U||!t.open||document.hidden||x||u)return;let oe=performance.now();Y=oe-G<44?Y+1:0,G=oe,Y>=3||oe-I>=750?E():requestAnimationFrame(se)}requestAnimationFrame(se)}function O(){U++,t.dataset.loaded="false",x=!0,y=!1,s.disabled=!0,S(!0),D()}async function k(){if(!y){y=!0,x=!1,s.disabled=!1,t.dataset.loaded="false";try{let C=await zs("reel");n.preload="auto",n.src=C,y=!1;let I=U;setTimeout(()=>{I===U&&n.readyState<2&&n.paused&&E()},1400)}catch{O()}}}n.onloadeddata=()=>{t.dataset.loaded="true",n.paused&&!u&&!_&&B()},n.onplaying=()=>{t.dataset.loaded="true",_=!1,D(),g||b()},n.onpause=()=>{cancelAnimationFrame(g),g=0,S()},n.onloadedmetadata=n.onseeked=()=>S(!0),n.onerror=O,s.oninput=()=>{n.readyState&&(n.currentTime=+s.value/is.fps,S(!0))};function q(){U++,x?(u=!1,_=!1,k()):u||_?(_=u=!1,E()):(u=!0,n.pause()),D()}o.onclick=r.onclick=q,t.onkeydown=C=>{C.code==="Space"&&!C.target.closest("button,a")&&(C.preventDefault(),C.repeat||q()),["ArrowRight","ArrowLeft"].includes(C.key)&&C.target!==s&&n.readyState&&(C.preventDefault(),n.currentTime=Math.max(0,Math.min(29.966,n.currentTime+(C.key==="ArrowRight"?1:-1))))},t.oncancel=C=>{C.preventDefault(),i("sea")},c.onclick=C=>{C.preventDefault(),i("sea")},l.onclick=()=>kt("locale").click(),document.addEventListener("visibilitychange",()=>{t.open&&(document.hidden?n.pause():_||E())});function V(){clearTimeout(w),d.replaceChildren(),h.setAttribute("aria-label",m.copy),h.innerHTML=Qt("sheets")}h.onclick=async()=>{let C="chloridalore@gmail.com";V();try{await navigator.clipboard.writeText(C),h.innerHTML=Qt("check"),d.textContent=m.ok,w=setTimeout(V,2500)}catch{let I=document.createElement("input");I.value=C,I.readOnly=!0,I.setAttribute("aria-label",m.manual),d.append(I),I.focus(),I.select(),I.onblur=V}};function F(C){f=C,m=nc[f],V(),kt("rushes").querySelector("strong").textContent=m.cta,kt("rushes").querySelector("small").textContent=m.tech,kt("shortTitle").textContent=m.name,t.setAttribute("aria-label",m.name+" \xB7 "+m.title),mn(c,m.close),mn(l,f==="ru"?"EN":"RU"),l.lang=f==="ru"?"en":"ru",l.setAttribute("aria-label",m.lang),s.setAttribute("aria-label",m.seek),t.open&&(document.title=m.name+" \xB7 "+m.title,S(!0),D())}return{get open(){return t.open},translate:F,show(){t.open||(t.showModal(),t.scrollTop=0,n.muted=!0,document.title=m.name+" \xB7 "+m.title,S(!0),D(),r.focus({preventScroll:!0}),!n.src||x?k():E())},hide(){U++,n.pause(),t.close()}}}function sc(i,e){let t=document.getElementById("takeIt"),n=t.querySelector(".developing"),s=document.getElementById("album"),r=document.getElementById("camera"),o=document.getElementById("sea"),a=[],c=null,l=0,h=()=>{for(let f of a)f.cancel();a=[],s.classList.remove("surfacing"),c=null,d(0)};function d(f){let m=Math.min(1,f/96);e()||(t.style.setProperty("--tug",-26*m+"px"),t.style.setProperty("--lean",6*m+"deg"))}function p(){if(!s.hidden||o.inert||document.querySelector("dialog[open]"))return;let f=n.getBoundingClientRect();if(i(!!f.width),!f.width||e()||s.dataset.paused==="true")return;for(let I of r.getAnimations())I.cancel();let m=r.getBoundingClientRect(),v=getComputedStyle(r).transform,g=f.left+f.width*.5,u=f.top+f.height*.5,_=g-(m.left+m.width*.5),x=u-(m.top+m.height*.5),y=f.width/m.width,w=(I,G,Y,se)=>"translate3d("+_*I+"px,"+(x*I-G)+"px,0) rotate("+Y+"deg) rotateY("+se+"deg) scale("+(y+(1-y)*(1-I))+")",A=s.querySelector(".noon"),R=s.querySelector(".tideEdge")||document.createElement("div");R.className="tideEdge",R.ariaHidden="true",R.parentElement||A.after(R),s.classList.add("surfacing");for(let I of A.getAnimations())I.cancel();let D=[],S=[],b=g/innerWidth,E=Math.sin;for(let I=0;I<=32;I++){let G=I/32,Y=[],se=[];for(let oe=0;oe<=32;oe++){let ae=oe/32,W=E(Math.PI*G),Z=103-109*G+W*(24*(ae-b)**2-14+3.8*E(6.7*ae+4*G)+1.2*E(11*ae-2.9*G)),ie=.23+W*(.92+.51*E(8*ae-2*G));Y.push((100*ae).toFixed(2)+"% "+Z.toFixed(2)+"%"),se.unshift((100*ae).toFixed(2)+"% "+(Z+ie).toFixed(2)+"%")}D.push({clipPath:"polygon("+Y.concat(["100% 100%","0% 100%"]).join(",")+")"}),S.push({clipPath:"polygon("+Y.concat(se).join(",")+")",backgroundPosition:G*100+"% 10%"})}let U={duration:940,easing:"cubic-bezier(.36,.03,.13,1)"},B=r.animate([{transform:w(1,0,-7,-4)},{transform:w(.49,Math.min(innerHeight*.069,65),-3,-13),offset:.5},{transform:v}],U),O={duration:834,delay:64,easing:"cubic-bezier(.44,.07,.17,1)",fill:"backwards"},k=A.animate(D,O),q=R.animate(S,O),V=document.getElementById("dock").animate([{opacity:0},{opacity:0,offset:.71},{opacity:1}],{duration:918}),F=document.getElementById("test").animate([{opacity:1},{opacity:0}],{duration:264,fill:"forwards"}),C=[...s.querySelectorAll("#plexus .pageMark,#plexus .copy,#plexus .caption,#plexus .credit,#plexus h2")].map(I=>I.animate([{opacity:0},{opacity:0,offset:.55},{opacity:1}],{duration:899}));a=[B,k,q,V,F,...C],B.onfinish=()=>{a[0]===B&&(s.classList.remove("surfacing"),F.cancel(),a=[])}}return t.addEventListener("pointerdown",f=>{!f.isPrimary||f.button!==0||f.ctrlKey||f.altKey||f.metaKey||f.shiftKey||(c={x:f.clientX,y:f.clientY,id:f.pointerId},t.setPointerCapture(f.pointerId))}),t.addEventListener("pointermove",f=>{if(c?.id===f.pointerId){let m=c.y-f.clientY;c.away=m<-20,d(Math.max(0,m))}e()||f.pointerType!=="mouse"||l||(l=requestAnimationFrame(()=>{l=0;let m=t.getBoundingClientRect();if(!m.width||!t.matches(":hover"))return;let v=(f.clientX-m.x)/m.width-.5,g=(f.clientY-m.y)/m.height-.5;n.style.setProperty("--turn",v*18+"deg"),n.style.setProperty("--dip",-g*22+"deg")}))}),t.addEventListener("pointerleave",()=>{n.style.removeProperty("--turn"),n.style.removeProperty("--dip")}),t.addEventListener("pointercancel",()=>{c=null,d(0)}),t.addEventListener("pointerup",()=>d(0)),t.addEventListener("click",f=>{if(f.ctrlKey||f.altKey||f.metaKey||f.shiftKey)return;f.preventDefault();let m=f.detail&&c?.away;c=null,m||p()}),{open:p,pull:d,cancel:h,translate(f,m){t.querySelector("strong").textContent=f,t.querySelector("small").textContent=m}}}var qu=`<defs>
<linearGradient id="gil" x1="0" x2=".28" y1="0" y2="1"><stop stop-color="#fffad7"/><stop offset=".18" stop-color="#ffbf52"/><stop offset=".49" stop-color="#cf5422"/><stop offset=".65" stop-color="#ffb448"/><stop offset=".85" stop-color="#ffde80"/><stop offset="1" stop-color="#ad3622"/></linearGradient>
<linearGradient id="bone" x1=".2" y1="0" x2=".83" y2="1"><stop stop-color="white"/><stop offset=".37" stop-color="#fff1d2"/><stop offset=".6" stop-color="#ffd59f"/><stop offset=".87" stop-color="#e69160"/><stop offset="1" stop-color="#fff1c7"/></linearGradient>
<linearGradient id="blueg" x2=".5" y2="1"><stop stop-color="#7af6e0"/><stop offset=".3" stop-color="#2ab7b1"/><stop offset=".7" stop-color="#13506b"/><stop offset=".91" stop-color="#0e293e"/><stop offset="1" stop-color="#358aa0"/></linearGradient>
<radialGradient id="dewdrop" r=".61" cx=".62" cy=".38"><stop stop-color="#faedaa"/><stop offset=".2" stop-color="#75f9e9"/><stop offset=".41" stop-color="#00b4ca"/><stop offset=".77" stop-color="#00689e"/><stop offset=".95" stop-color="#133455"/><stop offset="1" stop-color="#ff7e34"/></radialGradient>
<radialGradient id="optic" cx=".37" cy=".41"><stop stop-color="#243069"/><stop offset=".55" stop-color="#051e34"/><stop offset=".8" stop-color="#047584"/><stop offset="1" stop-color="#002431"/></radialGradient>
</defs>`,To=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><path class="twinkle" fill="#ffffec" d="M0-10C.7-2 2-1 8 0C2 .7.5 2 0 10C-1 2-2 1-8 0Q-1-1 0-10"/></g>`,Yu=`<path d="M0 0C2 15 1 36 16 46C34 59 56 41 46 22C39 9 16 7 0 0Z" fill="url(#dewdrop)" stroke="#fffcda" stroke-width="2.5"/>
<path d="M1 2Q5 11 6 25T18 44Q14 39 15 34Q7 24 11 17Z" fill="#80ffef" opacity=".8"/>
<path d="M3 3Q13 11 24 13T39 22Q29 19 24 18T3 3" fill="#fffdf3"/>
<path d="M23 45Q39 50 45 34C41 38 38 39 34 39Z" fill="#ffca70"/>
<g class="tideClock"><path d="M28 15V18M39 21L37 23M42 31H39M17 25L19 26M22 39L20 41" fill="none" stroke="#fff9cd" stroke-width="2.4" stroke-linecap="round"/>
<path d="M28 20L30 30L23 34L27 29Z" fill="#fff5c3" stroke="#fff7d6" stroke-width="1.2"/><circle cx="28" cy="30" r="2" fill="#fa7024"/></g>
<g class="thread"><path d="M6 38C-6 55 18 58 38 47S68 13 44 17" fill="none" stroke="#844021" stroke-width="3.3"/><path d="M6 38C-6 55 18 58 38 47S68 13 44 17" stroke="url(#gil)" stroke-width="2.8" fill="none"/><path d="M10 52Q25 57 43 43" fill="none" stroke="#fff6bb" stroke-width="2"/>
<circle cx="50" cy="35" r="4.3" fill="url(#gil)" stroke="#fffada" stroke-width="1.7"/></g>`+To(14,15,.88),Zu=`<path class="strap" d="M50 21Q69 23 62 41C57 54 61 63 49 59S35 52 46 40" fill="none" stroke="#ff803c" stroke-width="3.6"/>
<path d="M0 0L23 9L11 21Z" stroke="#fffddd" stroke-width="2.3" stroke-linejoin="round" fill="url(#gil)"/>
<g transform="rotate(10 30 33)" stroke-linejoin="round">
<rect x="11" y="12" width="12" height="6" rx="2.1" fill="#ec482a" stroke="#fffbe4" stroke-width="2"/>
<path d="M7 23Q7 17 13 17H23L26 11H39L42 16H51Q57 16 57 22V47Q57 53 51 53H14Q7 53 7 46Z" fill="url(#bone)" stroke="#fff7d7" stroke-width="2.2"/>
<path d="M7 28H57V46Q57 50 52 50H12Q7 50 7 46Z" fill="url(#blueg)"/>
<path d="M10 26H55M9 49Q32 51 55 48" stroke="#b36132" fill="none" stroke-width="1.5"/>
<path d="M27 14H38L40 21H25Z" fill="#132f4d"/><path d="M29 15H36L37 17H29Z" fill="#8df7ee"/>
<rect x="46" y="19" width="8" height="5" rx="1" fill="#197786"/><circle cx="15" cy="35" r="3" fill="#ff7b32" stroke="#fffce1" stroke-width="1.6"/>
<circle cx="34" cy="37" r="16.8" fill="#172f45" stroke="#fff6c4" stroke-width="2.5"/>
<circle cx="34" cy="37" r="14" fill="url(#optic)" stroke="url(#gil)" stroke-width="2.8"/>
<g class="iris">${Array.from({length:6},(i,e)=>`<path transform="rotate(${e*60} 34 37)" d="M24 33Q26 26 34 26L40 35L33 31Z" fill="#53d8cd" opacity=".6"/>`).join("")}</g>
<circle cx="30" cy="32" r="3" fill="#fffdec"/><circle cx="39" cy="42" r="1.75" fill="#3fdacf"/>
</g>`+To(50,20,1.05),Ju=`<g class="farPinion"><path d="M24 22C32 8 44 7 51 7Q58 6 66 2Q61 10 54 13L58 13Q49 21 41 22L42 24L28 29Z" fill="url(#bone)" stroke="#fff9de" stroke-width="2"/><path d="M48 10Q57 8 65 3Q61 10 44 16Q49 11 48 10" fill="#15384a"/><path d="M30 19L44 11L35 19L49 14L37 22" fill="#54879b"/></g>
<path class="plume" d="M38 26Q47 31 63 27Q58 33 49 36Q53 44 54 52Q47 48 38 38L32 36Z" fill="#fff5d5" stroke="#fffde7" stroke-width="2.3"/>
<path d="M0 0L18 9Q23 7 30 14C36 19 32 26 46 34Q31 39 19 28Q12 23 10 13Z" fill="url(#bone)" stroke="#fffce8" stroke-linejoin="round" stroke-width="2.8"/>
<path d="M0 0L18 10L11 14Z" fill="#ff6126"/><path d="M11 13Q20 4 29 15L30 20Q27 16 23 18Q17 19 11 13" fill="#122d43"/><circle cx="18" cy="13" r="1.75" fill="white"/>
<g class="pinion"><path d="M31 19C14 17 4 24 6 40Q8 53 3 62Q12 55 16 46L15 51Q24 43 24 36Q31 35 35 29Z" fill="url(#bone)" stroke="#fffce7" stroke-width="2.3"/>
<path d="M6 35Q10 47 4 61Q14 51 16 37L10 47L12 37Z" fill="#12364a"/><path d="M10 35Q13 22 29 22L16 30L29 26L17 36L24 32L18 41L18 33L14 38Z" fill="#89cfd0"/></g>`,$u=`<path d="M0 0L27 10L15 22Z" fill="url(#gil)" stroke="#fffde6" stroke-width="2.4" stroke-linejoin="round"/>
<g transform="rotate(-13 32 36)">
<path d="M7 24L25 10Q33 4 40 11L58 24V53H7Z" fill="#cf4a31" stroke="#fff2c6" stroke-width="2.8"/>
<g class="note"><path d="M14 15H51V44H14Z" fill="url(#bone)" stroke="#fffcee" stroke-width="2"/>
<path d="M19 21H34M19 25H30M19 29H38" stroke="#24727e" stroke-width="1.9" stroke-linecap="round"/>
<path d="M40 19H48V27H40Z" fill="#ff6036"/><path d="M39 25Q44 21 49 25" stroke="#fff1ba" fill="none" stroke-width="1.5"/></g>
<path d="M7 24L33 40L58 24V50Q58 54 53 54H12Q7 54 7 50Z" fill="url(#blueg)" stroke="#fffbdd" stroke-width="2.3"/>
<path d="M8 52L29 37Q33 34 38 37L57 52Z" fill="url(#bone)" stroke="#fff8d9" stroke-width="2"/>
<path d="M10 28L28 39M38 39L56 28M11 50H55" fill="none" stroke="#ed4c2b" stroke-dasharray="4.7 5.1" stroke-width="2.7"/>
<g class="seal"><path d="M25 38L27 33L33 31L39 33L41 40L37 45L30 46L25 42Z" fill="#ed4329" stroke="#ffb643" stroke-width="1.8"/>
<path d="M29 37Q33 37 36 35L32 42Z" fill="#fff2b0"/></g></g>`+To(52,18,.73);function rc(i){return'<svg class="inks" width="0" height="0" aria-hidden="true">'+qu+"</svg>"+Object.entries({fish:i,pearl:Yu,camera:Zu,tern:Ju,post:$u}).map(([e,t])=>'<i data-form="'+e+'">'+(e==="fish"?t:'<svg width="48" height="48" viewBox="-4 -4 73 73" aria-hidden="true">'+t+"</svg>")+"</i>").join("")}var Ku='<div class="needle"><u class="rudder"></u><u class="wing"></u><u></u><u class="wing"></u></div>',ju={ru:{music:"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443",mute:"\u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0443",reel:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C 30 \u0441\u0435\u043A\u0443\u043D\u0434",footage:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C",shutter:"\u0421\u043F\u0443\u0441\u0442\u0438\u0442\u044C \u0437\u0430\u0442\u0432\u043E\u0440",chapter:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u044D\u043F\u0438\u0437\u043E\u0434",prior:"\u041D\u0430\u0437\u0430\u0434",forward:"\u0414\u0430\u043B\u044C\u0448\u0435",wipe:"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441\u043B\u0435\u0434\u044B",language:"\u041D\u0430 \u0430\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u0438\u0439",project:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0440\u0430\u0437\u0431\u043E\u0440",splash:"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0432\u043E\u0434\u044B",cover:"\u041F\u043E\u0442\u044F\u043D\u0438 \u0432\u043B\u0435\u0432\u043E",drag:"\u0412\u0435\u0434\u0438 \u0432\u043B\u0435\u0432\u043E",reverse:"\u0422\u044F\u043D\u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u043E",hold:"\u0412\u044B\u0431\u0435\u0440\u0438 \u043C\u043E\u043C\u0435\u043D\u0442",bead:"\u0421\u0434\u0432\u0438\u043D\u044C \u043A\u0430\u043F\u043B\u044E",swim:"\u041D\u0430\u0447\u0430\u0442\u044C \u0440\u0430\u0437\u0431\u0435\u0433",live:"\u041D\u0430\u0436\u043C\u0438 \u0434\u043B\u044F \u043F\u0440\u044B\u0436\u043A\u0430",now:"\u041F\u0440\u044B\u0433\u0430\u0439!",expired:"\u0423\u0436\u0435 \u043F\u043E\u0437\u0434\u043D\u043E",playing:"\u0421\u043C\u043E\u0442\u0440\u0438 \u043D\u0430 \u043A\u0440\u0430\u0439",late:"\u0415\u0449\u0451 \u043F\u043E\u043F\u044B\u0442\u043A\u0430",angle:"\u0421\u043C\u0435\u043D\u0438 \u0440\u0430\u043A\u0443\u0440\u0441",route:"\u041F\u0435\u0440\u0435\u043C\u043E\u0442\u0430\u0439 \u0437\u0430\u043F\u0438\u0441\u044C",scrub:"\u041B\u0438\u0441\u0442\u0430\u0439 \u043A\u0430\u0434\u0440\u044B",time:"\u0422\u043E\u0447\u043D\u0430\u044F \u0448\u043A\u0430\u043B\u0430",details:"\u041E \u043F\u0440\u044B\u0436\u043A\u0435",works:"\u0414\u0432\u0435 \u0438\u0433\u0440\u044B",about:"\u041F\u043E\u0447\u0442\u0430 \u0438 Telegram",resume:"\u0421\u043A\u0430\u0447\u0430\u0442\u044C PDF",return:"\u041F\u043E\u0434 \u0432\u043E\u0434\u0443",enter:"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0440\u044B\u0436\u043E\u043A",play:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C",pause:"\u041F\u0430\u0443\u0437\u0430",copy:"\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0430\u0434\u0440\u0435\u0441",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",skip:"\u041A \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0439 \u0438\u0433\u0440\u0435",mail:"\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u043F\u0438\u0441\u044C\u043C\u043E",telegram:"\u041E\u0442\u043A\u0440\u044B\u0442\u044C Telegram",home:"\u041A \u0441\u0446\u0435\u043D\u0435",back:"\u041A \u043F\u0440\u043E\u0435\u043A\u0442\u0430\u043C"},en:{music:"Play music",mute:"Mute music",reel:"Play 30-second reel",footage:"See the footage",shutter:"Release the shutter",chapter:"Open scene",prior:"Previous",forward:"Next",wipe:"Compare traces",language:"Switch to Russian",project:"Open the case study",splash:"Touch the water",cover:"Drag left",drag:"Keep pulling",reverse:"Drag back",hold:"Pick a moment",bead:"Drag the bead",swim:"Start a run",live:"Click to jump",now:"Jump!",expired:"Too late",playing:"Watch the edge",late:"Try again",angle:"Change the view",route:"Scrub through the reel",scrub:"Scrub through",time:"Fine timing",details:"About the jump",works:"Two games",about:"Email & Telegram",resume:"Download PDF",return:"Dive back in",enter:"Try the jump",play:"Play",pause:"Pause",copy:"Copy address",close:"Close",skip:"Next project",mail:"Send an email",telegram:"Open Telegram",home:"Back to the scene",back:"Back to work"}};function ac(i){let e=document.createElement("div");e.id="pilot",e.ariaHidden="true",e.innerHTML=rc(Ku)+"<b></b><span></span>",document.body.append(e);let t=e.lastElementChild,n=document.documentElement,s=matchMedia("(prefers-reduced-motion: reduce)"),r=matchMedia("(forced-colors: active)"),o=0,a=0,c=0,l=0,h=-1,d="",p=0,f=!1,m=null,v=0,g,u;function _(){f=!1,n.classList.remove("fish-on"),e.removeAttribute("data-point"),clearTimeout(g),clearTimeout(u),d="",e.classList.remove("pressed","swift"),e.style.removeProperty("--tilt");for(let k of w)k.getAnimations().forEach(q=>q.cancel())}let x=Array.from(e.querySelectorAll("i")),y=k=>k==="music"||k==="mute"?"pearl":k==="reel"||m.closest("#reel")?"camera":m.closest("#field")?document.getElementById("field").dataset.story==="crime"?"tern":"camera":m.closest("#notes")?"pearl":["home","return","cover","reverse","drag","splash"].includes(k)?"fish":["about","mail","telegram","resume"].includes(k)?"post":["works","back","angle","footage"].includes(k)?"camera":["route","skip","scrub"].includes(k)?"tern":k==="enter"?"pearl":m.closest("#contact")?"post":m.closest("#criminal-love")?"tern":m.closest("#plexus")?"camera":m.closest("#locale")?{plexus:"camera","criminal-love":"tern",contact:"post"}[document.body.dataset.paper&&document.getElementById("album").dataset.page]||"fish":k&&k!=="cover"||document.getElementById("sea").dataset.mode==="result"?"pearl":"fish",w=Array.from({length:8},()=>{let k=document.createElement("i");return k.className="wakeLight",document.body.append(k),k}),A=0,R=0,D=null;function S(k,q){if(q<.18||k-A<53||e.dataset.form!=="fish"||e.dataset.cue==="cover"&&document.body.dataset.ready==="sea")return;A=k;let V=w[R++%w.length];V.getAnimations().forEach(I=>I.cancel());let F=o+28,C=a+24;V.animate([{transform:"translate("+F+"px,"+C+"px) scale(.43)",opacity:0},{opacity:.83,offset:.21},{transform:"translate("+(F+6*Math.sin(R*7))+"px,"+(C-18-R%4*5)+"px) scale("+(R%3*.22+.64)+")",opacity:0}],{duration:420+R%4*69,easing:"ease-out"})}let b=()=>{let k=o+p+55>innerWidth,q=o>innerWidth-44,V=a>innerHeight-44,F=(q?"west":"")+(V?"north":"");e.dataset.fold!==F&&(e.dataset.fold=F);let C=Math.max(9-o,Math.min(innerWidth-p-o-12,k?-p-(q?49:18):49)),I=e.dataset.cue==="cover"&&o>innerWidth*.425&&o<innerWidth*.806&&a>innerHeight*.19&&a<innerHeight*.665,G=a+65>innerHeight||I?-43:22;t.style.transform="translate3d("+(I?-p-20:C)+"px,"+G+"px,0)",e.style.transform="translate3d("+o+"px,"+a+"px,0)"};function E(){if(!f||!m)return;let k=i(m,o,a);if(k===null)return;e.dataset.point!=="on"&&(e.dataset.point="on");let q=n.lang==="en",V=k==="chapter"?m.closest(".chapters button").dataset.name:ju[q?"en":"ru"][k]||"",F=y(k);if(e.dataset.form!==F){for(let I of x){let G=I.dataset.form===F;I.classList.toggle("chosen",G),G&&!s.matches&&!document.querySelector("#album.frozen:not([hidden])")&&(I.getAnimations().forEach(Y=>Y.cancel()),I.animate([{transform:"rotate(-19deg) scale(.46)"},{transform:"rotate(5deg) scale(1.09)",offset:.62},{transform:"rotate(0) scale(1)"}],{duration:345,easing:"cubic-bezier(.15,.55,.3,1)"}))}e.dataset.form=F}let C=k+"|"+V+"|"+F;if(k!=="cover"&&d===C&&e.classList.contains("quiet")&&Math.hypot(o-c,a-l)>16&&v===h&&(e.classList.remove("quiet"),clearTimeout(u),u=setTimeout(()=>e.classList.add("quiet"),2200)),d!==C){d=C,t.textContent=V,e.dataset.cue=k,p=t.offsetWidth,b(),!s.matches&&V&&(t.getAnimations().forEach(G=>G.cancel()),t.animate([{opacity:.06,translate:"-4px -3px"},{opacity:1,translate:"0 0"}],{duration:182,easing:"ease-out"})),e.classList.remove("quiet"),clearTimeout(u);let I=m.closest(".window,#evidence");["live","now","drag","reverse","hold","bead"].includes(k)||(u=setTimeout(()=>e.classList.add("quiet"),I?1250:k==="cover"?1850:2650))}n.classList.contains("fish-on")||n.classList.add("fish-on")}function U(){let q=document.querySelector("dialog[open]")||document.body;e.parentNode!==q&&q.append(e),f&&(m=document.elementFromPoint(o,a)||q,E(),b())}for(let k of document.querySelectorAll(".musicKey"))new MutationObserver(U).observe(k,{attributes:!0,attributeFilter:["data-guide"]});let B=new MutationObserver(U);for(let k of document.querySelectorAll("dialog"))B.observe(k,{attributes:!0,attributeFilter:["open","data-story","data-photo"]});function O(k){if(!f&&k.type==="pointerover")return;if(k.pointerType!=="mouse"||!matchMedia("(pointer: fine)").matches||r.matches)return _();let q=performance.now(),V=Math.max(10,q-v),F=f;if(c=o,l=a,o=k.clientX,a=k.clientY,v=q,h=q,f=!0,m=k.target,E(),h=-1,!!f&&(b(),!s.matches&&!document.querySelector("#album.frozen:not([hidden])"))){let C=F?Math.hypot(o-c,a-l)/V:0,I=F?Math.max(-16,Math.min(16,(l-a+o-c)*11/V)):0;if(k.type==="pointerdown"){e.classList.add("pressed");let G=e.querySelector("b");D?.cancel(),D=G.animate([{transform:"scale(.16)",opacity:.95},{transform:"scale(1.1)",opacity:0}],{duration:380,easing:"ease-out"})}else k.buttons||e.classList.remove("pressed");k.type==="pointermove"&&F&&S(q,C),C>.41&&e.classList.add("swift"),e.style.setProperty("--tilt",I+"deg"),clearTimeout(g),g=setTimeout(()=>{e.style.setProperty("--tilt","0deg"),e.classList.remove("swift")},145)}}for(let k of["pointermove","pointerover","pointerdown","pointerup"])window.addEventListener(k,O,{passive:!0});window.addEventListener("pointerout",k=>{k.relatedTarget||!f||(k.clientX<=0||k.clientX>=innerWidth-1||k.clientY<=0||k.clientY>=innerHeight-1?_():queueMicrotask(U))}),window.addEventListener("blur",k=>{k.target===window&&_()}),window.addEventListener("keydown",k=>{k.key==="Tab"&&_()},!0);for(let k of["pointercancel","pagehide"])window.addEventListener(k,_);for(let k of["scroll","resize"])window.addEventListener(k,()=>{f&&U()},!0);return r.addEventListener("change",_),s.addEventListener("change",_),new MutationObserver(U).observe(document.getElementById("album"),{attributes:!0,attributeFilter:["data-guide","data-page","hidden"],subtree:!0}),new MutationObserver(U).observe(document.getElementById("screenPlay"),{attributes:!0,attributeFilter:["data-guide"]}),document.addEventListener("visibilitychange",()=>{document.hidden&&_()}),{update:E,stop:_,retarget:U}}var Eo={ru:{job:"\u0413\u0435\u0439\u043C\u0434\u0438\u0437\u0430\u0439\u043D\u0435\u0440 \u0438 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u043E\u0432",inside:"\u0420\u0430\u0437\u0431\u043E\u0440 \u0438\u0433\u0440\u044B",splash:"\u041F\u043E\u0437\u0432\u0430\u0442\u044C \u043B\u0435\u0442\u0443\u0447\u0443\u044E \u0440\u044B\u0431\u0443",work:"\u0420\u0430\u0431\u043E\u0442\u044B",contact:"\u0421\u0432\u044F\u0437\u044C",pauseHint:"P \u2014 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0438\u043B\u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u0444\u043E\u043D\u0430.",jumpTitle:"\u041F\u0440\u044B\u0436\u043E\u043A \u0441 \u043E\u043F\u043E\u0437\u0434\u0430\u043D\u0438\u0435\u043C",jumpText:"\u042F \u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0430 115\xA0\u043C\u0441 \u043D\u0430 \u043F\u0440\u044B\u0436\u043E\u043A \u043F\u043E\u0441\u043B\u0435 \u0441\u0445\u043E\u0434\u0430 \u0441 \u043A\u0440\u0430\u044F. \u0412 \u0442\u0435\u0441\u0442\u043E\u0432\u043E\u043C \u0437\u0430\u0431\u0435\u0433\u0435 \u0437\u0430\u0434\u0435\u0440\u0436\u043A\u0430 \u0441\u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0430 67\xA0\u043C\u0441. \u041B\u0443\u043C\u0438 \u043E\u0442\u0442\u043E\u043B\u043A\u043D\u0443\u043B\u0430\u0441\u044C \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u0430 \u0432\u0437\u043C\u0430\u0445, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0442\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044E \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435.",tryIt:"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u043F\u0440\u044B\u0436\u043A\u0438",compare:"\u041F\u043E\u0442\u044F\u043D\u0438 \u0437\u0430 \u043A\u0440\u0430\u0439",photo:"\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u0441\u043D\u0438\u043C\u043E\u043A",role:"\u041C\u043E\u044F \u0440\u0430\u0431\u043E\u0442\u0430",done:"\u0413\u0435\u0439\u043C\u043F\u043B\u0435\u0439, \u043C\u043E\u0434\u0435\u043B\u0438, \u043C\u0443\u0437\u044B\u043A\u0430 \u0438 \u0433\u043E\u043B\u043E\u0441 \u041B\u0443\u043C\u0438. \u0414\u0440\u0443\u0433\u0438\u0435 \u0433\u043E\u043B\u043E\u0441\u0430 \u2014 \u0418\u0418.",capture:"\u0418\u0437 \u0438\u0433\u0440\u044B \xB7 \u0434\u0432\u0435 \u043A\u0430\u043C\u0435\u0440\u044B \xB7 \xBD \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u0438",streetTitle:"\u041F\u043E\u0441\u043B\u0435 \u0443\u0431\u0438\u0439\u0441\u0442\u0432\u0430",streetText:"\u042F \u0441\u0434\u0435\u043B\u0430\u043B\u0430 \u0442\u0430\u043A, \u0447\u0442\u043E \u043A\u0430\u0436\u0434\u043E\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043C\u0435\u043D\u044F\u0435\u0442 \u043F\u044F\u0442\u043D\u043E. \u041F\u0440\u043E\u043F\u0438\u0442\u0430\u043D\u043D\u0430\u044F \u043A\u0440\u043E\u0432\u044C\u044E \u0442\u043A\u0430\u043D\u044C \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0434\u044B. \u0421\u0438\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442, \u0433\u0434\u0435 \u0435\u0449\u0451 \u043D\u0443\u0436\u043D\u0430 \u043F\u0435\u0440\u0435\u043A\u0438\u0441\u044C.",talk:"\u041F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u0442\u044C \u0440\u0430\u0431\u043E\u0442\u0443",focus:"\u041C\u043E\u044F \u0440\u0430\u0431\u043E\u0442\u0430",routeText:"\u0421\u043F\u0440\u043E\u0435\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043B\u0430 \u0438 \u0440\u0435\u0430\u043B\u0438\u0437\u043E\u0432\u0430\u043B\u0430 \u0431\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439, \u0441\u0438\u043C\u0443\u043B\u044F\u0446\u0438\u044E \u043A\u0440\u043E\u0432\u0438, \u0443\u0431\u043E\u0440\u043A\u0443 \u0438 \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0435.",streetCaption:"\u041F\u0440\u043E\u0442\u043E\u0442\u0438\u043F \xB7 \u0437\u0430\u043F\u0438\u0441\u044C \u0438\u0437 \u0438\u0433\u0440\u044B",bio:"\u0421 2023 \u0433\u043E\u0434\u0430 \u0434\u0435\u043B\u0430\u044E \u0438\u0433\u0440\u044B \u043D\u0430 Unreal Engine. \u0420\u0430\u0431\u043E\u0442\u0430\u044E \u0441 C++ \u0438 Blueprints, \u0430 \u0441 2026 \u0433\u043E\u0434\u0430 \u0435\u0449\u0451 \u0438 \u0441 Godot \u0438 Unity. \u041A\u0430\u043A\u0443\u044E \u043C\u0435\u0445\u0430\u043D\u0438\u043A\u0443 \u0432\u044B \u0445\u043E\u0442\u0438\u0442\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u0432 \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u0435?",shortCV:"\u0420\u0435\u0437\u044E\u043C\u0435",resume:"\u0420\u0435\u0437\u044E\u043C\u0435 \xB7 PDF",back:"\u041A \u0440\u0430\u0431\u043E\u0442\u0430\u043C",watch:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C",pause:"\u041F\u0430\u0443\u0437\u0430",resumeFilm:"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C",again:"\u0415\u0449\u0451 \u0440\u0430\u0437",missing:"\u041A\u0430\u0434\u0440 \u0438\u0437 \u0438\u0433\u0440\u044B",name:"\u0425\u043B\u043E\u0440\u0438\u0434\u0430",compareLabel:"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0434\u0432\u0435 \u043A\u0430\u043C\u0435\u0440\u044B",routeLabel:"\u041F\u0435\u0440\u0435\u043C\u043E\u0442\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B",stops:["\u0411\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439","\u0423\u0431\u043E\u0440\u043A\u0430 \u0442\u043A\u0430\u043D\u044C\u044E","\u0421\u0438\u043D\u0438\u0439 \u0441\u043B\u0435\u0434","\u041F\u0435\u0440\u0435\u043A\u0438\u0441\u044C","\u0421\u043B\u0435\u0434\u043E\u0432 \u043D\u0435\u0442","\u0428\u0432\u0430\u0431\u0440\u0430","\u0422\u043E\u043B\u0447\u043E\u043A NPC","\u0428\u0435\u0441\u0442\u044C \u043E\u0431\u0440\u0430\u0437\u043E\u0432","\u0411\u0430\u043B\u0430\u043A\u043B\u0430\u0432\u0430","\u0412\u043E\u0436\u0434\u0435\u043D\u0438\u0435","\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F","\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E"],title:"\u0420\u0430\u0431\u043E\u0442\u044B \u0438 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u044B",nav:"\u041F\u043E\u0440\u0442\u0444\u043E\u043B\u0438\u043E",front:"\u0421\u0431\u043E\u043A\u0443",rear:"\u0421\u043F\u0435\u0440\u0435\u0434\u0438"},en:{job:"Gameplay Designer & Game Prototyper",inside:"Inside the game",splash:"Call the flying fish",work:"Work",contact:"Contact",pauseHint:"Press P to pause or resume background motion.",jumpTitle:"A late jump",jumpText:"In this test, the jump input came 67\xA0ms after Lumi left the ledge. I added a 115\xA0ms grace period so a late press still leaves the player a midair flap to adjust the landing.",tryIt:"Compare jumps",compare:"Drag to switch views",photo:"Take a photo",role:"My role",done:"Gameplay, models, music and Lumi\u2019s voice. Other voices are AI-generated.",capture:"In-game \xB7 two cameras \xB7 half speed",streetTitle:"After the murder",streetText:"I made each pass of the cloth change the stain. A soaked cloth leaves streaks. A blue outline shows where the player still needs peroxide.",talk:"Get in touch",focus:"My role",routeText:"I designed and implemented melee combat, blood simulation, cleanup and driving.",streetCaption:"Prototype \xB7 in-game footage",bio:"I\u2019ve built gameplay in Unreal Engine since 2023, using C++ and Blueprints. I added Godot and Unity in 2026. What would your team like to prototype?",shortCV:"R\xE9sum\xE9",resume:"R\xE9sum\xE9 \xB7 PDF",back:"Back to work",watch:"Watch",pause:"Pause",resumeFilm:"Resume",again:"Replay",missing:"In-game still",name:"Chlorida",compareLabel:"Compare two camera angles",routeLabel:"Scrub through the game reel",stops:["Close combat","Cloth","Blue trace","Peroxide","No traces left","Mop","NPC shove","Six outfits","Balaclava","Driving","Waterfront","Main menu"],title:"Work and contact",nav:"Portfolio",front:"Side view",rear:"Front view"}};var Ut=i=>document.getElementById(i),oc={plexus:{ru:[["\u041D\u0430 \u043A\u0440\u0430\u044E","\u0423\u0436\u0435 \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435","\u041B\u0443\u043C\u0438 \u0432\u044B\u0431\u0435\u0433\u0430\u0435\u0442 \u043D\u0430 \u043A\u0440\u0430\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438 \u0422\u043E\u0431\u0438\u0443\u043E. \u0412 \u044D\u0442\u043E\u0442 \u043C\u043E\u043C\u0435\u043D\u0442 \u0438\u0433\u0440\u0430 \u043F\u0435\u0440\u0435\u0441\u0442\u0430\u0451\u0442 \u0432\u0438\u0434\u0435\u0442\u044C \u043E\u043F\u043E\u0440\u0443. \u0415\u0441\u043B\u0438 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u044C \u043D\u0430\u0436\u0430\u0442\u0438\u044F \u0441\u0442\u0440\u043E\u0433\u043E \u0434\u043E \u043A\u0440\u0430\u044F, \u0438\u0433\u0440\u043E\u043A\u0443 \u043F\u043E\u043A\u0430\u0436\u0435\u0442\u0441\u044F, \u0447\u0442\u043E \u043F\u0440\u044B\u0436\u043E\u043A \u043F\u0440\u043E\u0441\u0442\u043E \u043D\u0435 \u0441\u0440\u0430\u0431\u043E\u0442\u0430\u043B.","leaving","\u0428\u0430\u0433 41 \xB7 \u043E\u043F\u043E\u0440\u0430 \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430"],["\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435","\u041D\u0430 67 \u043C\u0441 \u043F\u043E\u0437\u0436\u0435","\u0412 \u0442\u0435\u0441\u0442\u043E\u0432\u043E\u043C \u0437\u0430\u0431\u0435\u0433\u0435 \u044F \u0437\u0430\u0434\u0430\u043B\u0430 \u043F\u0440\u044B\u0436\u043E\u043A \u0447\u0435\u0440\u0435\u0437 \u0447\u0435\u0442\u044B\u0440\u0435 \u0448\u0430\u0433\u0430 \u0444\u0438\u0437\u0438\u043A\u0438 \u043F\u043E\u0441\u043B\u0435 \u043A\u0440\u0430\u044F. \u042D\u0442\u043E 67 \u043C\u0441. \u041B\u0443\u043C\u0438 \u0443\u043B\u043E\u0436\u0438\u043B\u0430\u0441\u044C \u0432 \u0434\u043E\u043F\u0443\u0441\u043A 115 \u043C\u0441 \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u043B\u0430 \u0432\u0437\u043C\u0430\u0445. \u0412 \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u043E\u043C \u043F\u0440\u0438\u043C\u0435\u0440\u0435 \u0437\u0430\u0434\u0435\u0440\u0436\u043A\u0430 \u0447\u0443\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0435, 80 \u043C\u0441.","press","\u0428\u0430\u0433 45 \xB7 \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u043F\u0440\u0438\u043D\u044F\u0442\u043E"],["\u0412 \u043F\u043E\u043B\u0451\u0442\u0435","\u0415\u0449\u0451 \u043E\u0434\u043D\u043E \u0440\u0435\u0448\u0435\u043D\u0438\u0435","\u041D\u0430\u0436\u0430\u0442\u0438\u0435 \u0437\u0430\u0434\u0430\u0451\u0442 \u0432\u044B\u0441\u043E\u0442\u0443 \u043F\u0440\u044B\u0436\u043A\u0430. \u041D\u0430 \u0441\u043F\u0443\u0441\u043A\u0435 \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u044C \u0443\u0448\u0438 \u0438 \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u0442\u044C, \u0430 \u043F\u043E\u0432\u0442\u043E\u0440\u043D\u043E\u0435 \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u0434\u0430\u0441\u0442 \u0432\u0437\u043C\u0430\u0445. \u042F \u043E\u0441\u0442\u0430\u0432\u0438\u043B\u0430 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0432 \u0432\u043E\u0437\u0434\u0443\u0445\u0435, \u0447\u0442\u043E\u0431\u044B \u0438\u0433\u0440\u043E\u043A \u043C\u043E\u0433 \u043F\u043E\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0442\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044E.","rise","\u0428\u0430\u0433 53 \xB7 \u043D\u0430\u0431\u043E\u0440 \u0432\u044B\u0441\u043E\u0442\u044B"],["\u0421\u043A\u0440\u044B\u0442\u044B\u0439 \u0445\u043E\u0440\u0440\u043E\u0440","\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0441\u043D\u0438\u043C\u043E\u043A","\u041D\u0430 \u043A\u0443\u0440\u043E\u0440\u0442\u0435 \u0435\u0441\u0442\u044C \u0444\u043E\u0442\u043E\u0430\u043F\u043F\u0430\u0440\u0430\u0442. \u041E\u0431\u044B\u0447\u043D\u043E \u043E\u043D \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u0442\u0440\u044E\u043A\u0438 \u041B\u0443\u043C\u0438 \u0432 \u0430\u043B\u044C\u0431\u043E\u043C. \u0410 \u0437\u0434\u0435\u0441\u044C \u0444\u043E\u0442\u043E\u0433\u0440\u0430\u0444\u0438\u044F \u043B\u0435\u0436\u0438\u0442 \u043F\u0440\u044F\u043C\u043E \u043F\u043E\u0434 \u043D\u043E\u0433\u0430\u043C\u0438. \u0421\u043C\u043E\u0442\u0440\u0438, \u0447\u0442\u043E \u0441 \u043D\u0435\u0439 \u0441\u043B\u0443\u0447\u0438\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0440\u044B\u0436\u043A\u0430.","exposure","The Plexus \xB7 \u0437\u0430\u043F\u0438\u0441\u044C \u0438\u0437 \u0438\u0433\u0440\u044B"]],en:[["At the edge","Already airborne","Lumi runs off the upper gallery at Tobiuo. Here the game loses contact with the floor. If a button press had to land before this frame, the player might think the game had ignored it.","leaving","Step 41 \xB7 ground contact lost"],["Controls","67 ms later","For this test I triggered a jump four physics steps (67 ms) after Lumi left the ledge. The 115 ms grace period let Lumi take off and keep the midair flap for later. The interactive example uses a separate input at +80 ms.","press","Step 45 \xB7 jump accepted"],["In the air","One more decision","How long you press sets the jump height. Hold on the way down to glide with Lumi\u2019s ears, or press again to flap. I kept air control so players can adjust their landing.","rise","Step 53 \xB7 climbing"],["Hidden horror","One last exposure","The resort has a camera. Usually, photos of Lumi\u2019s tricks go into an album. This time the picture is waiting for Lumi at the start. Keep an eye on it through the jump.","exposure","The Plexus \xB7 in-game footage"]]},crime:{ru:[["\u0411\u043B\u0438\u0436\u043D\u0438\u0439 \u0431\u043E\u0439","\u0414\u0432\u0435 \u0440\u043E\u043B\u0438 \u0432 \u043E\u0434\u043D\u043E\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438","\u041F\u0435\u0440\u0435\u0434 \u0443\u0434\u0430\u0440\u043E\u043C \u0438\u0433\u0440\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435, \u0443\u0433\u043E\u043B \u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E. \u0415\u0441\u043B\u0438 \u043E\u0431\u0435\u0438\u043C \u0433\u0435\u0440\u043E\u0438\u043D\u044F\u043C \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u043C\u0435\u0441\u0442\u0430, \u044F \u0441\u0432\u043E\u0436\u0443 \u0438\u0445 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0432 \u043F\u0430\u0440\u043D\u0443\u044E \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E. \u0412 \u0442\u0435\u0441\u043D\u043E\u0442\u0435 \u042E\u043C\u0438 \u043D\u0430\u043D\u043E\u0441\u0438\u0442 \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u0443\u0434\u0430\u0440.","duet","\u0410\u0442\u0430\u043A\u0430 \xB7 \u043F\u0430\u0440\u043D\u0430\u044F \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044F"],["\u0421\u043B\u0435\u0434\u044B \u043A\u0440\u043E\u0432\u0438","\u0421 \u0432\u0438\u0434\u0443 \u0447\u0438\u0441\u0442\u043E","\u0422\u0440\u044F\u043F\u043A\u0430 \u0443\u0431\u0438\u0440\u0430\u0435\u0442 \u0432\u0438\u0434\u0438\u043C\u0443\u044E \u043A\u0440\u043E\u0432\u044C. \u0412 \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u043E\u0438\u0441\u043A\u0430 \u0441\u0438\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u0432\u044B\u0434\u0430\u0451\u0442 \u0441\u043B\u0435\u0434, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043E\u0441\u0442\u0430\u043B\u0441\u044F \u043D\u0430 \u043F\u043B\u0438\u0442\u043A\u0435. \u0427\u0442\u043E\u0431\u044B \u0443\u0431\u0440\u0430\u0442\u044C \u0435\u0433\u043E \u0434\u043E \u043A\u043E\u043D\u0446\u0430, \u042E\u043C\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u0442\u043E\u043C\u0443 \u0436\u0435 \u043C\u0435\u0441\u0442\u0443 \u0435\u0449\u0451 \u0440\u0430\u0437, \u0443\u0436\u0435 \u0441 \u043F\u0435\u0440\u0435\u043A\u0438\u0441\u044C\u044E.","trace","\u0422\u043A\u0430\u043D\u044C \u2192 \u0441\u0438\u043D\u0438\u0439 \u0441\u043B\u0435\u0434 \u2192 \u043F\u0435\u0440\u0435\u043A\u0438\u0441\u044C"],["\u041F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438","\u041A\u0443\u0434\u0430 \u043F\u043E\u0448\u043B\u0430 \u0440\u0443\u043A\u0430","\u042F \u0445\u0440\u0430\u043D\u044E \u0441\u043E\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0443\u0447\u0430\u0441\u0442\u043A\u0430 \u043F\u044F\u0442\u043D\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E. \u041A\u0440\u0430\u0439 \u0442\u043A\u0430\u043D\u0438 \u043E\u0442\u0441\u0442\u0430\u0451\u0442 \u043E\u0442 \u043B\u0430\u0434\u043E\u043D\u0438, \u0430 \u043F\u0440\u043E\u043F\u0438\u0442\u0430\u043D\u043D\u0430\u044F \u0442\u0440\u044F\u043F\u043A\u0430 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u0440\u0430\u0437\u0432\u043E\u0434\u044B. \u041F\u043E\u0442\u044F\u043D\u0438 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0438 \u0441\u0440\u0430\u0432\u043D\u0438 \u043E\u0434\u043D\u0443 \u0438 \u0442\u0443 \u0436\u0435 \u0441\u0442\u0435\u043D\u0443 \u0434\u043E \u0438 \u043F\u043E\u0441\u043B\u0435 \u0443\u0431\u043E\u0440\u043A\u0438.","wall-wet","\u0421\u0442\u0435\u043D\u0430 \xB7 \u0434\u043E \u0438 \u043F\u043E\u0441\u043B\u0435"],["\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B","\u0412\u043C\u0435\u0441\u0442\u043E \u0442\u0440\u044F\u043F\u043A\u0438","\u042E\u043C\u0438 \u0431\u0435\u0440\u0451\u0442 \u0448\u0432\u0430\u0431\u0440\u0443 \u0441 \u0442\u0435\u043B\u0435\u0436\u043A\u0438. \u042F \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043B\u0430 \u0443\u0431\u043E\u0440\u043A\u0443 \u043A \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044E \u043D\u0430\u0441\u0430\u0434\u043A\u0438 \u043F\u043E \u043F\u043E\u043B\u0443. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438, \u043A\u0430\u043A \u043F\u044F\u0442\u043D\u043E \u0440\u0430\u0437\u043C\u0430\u0437\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0432\u0437\u043C\u0430\u0445\u0430 \u0438 \u0431\u043B\u0435\u0434\u043D\u0435\u0435\u0442, \u043A\u043E\u0433\u0434\u0430 \u043D\u0430\u0441\u0430\u0434\u043A\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043F\u043E \u043D\u0435\u043C\u0443 \u0441\u043D\u043E\u0432\u0430.","mop","\u0423\u0431\u043E\u0440\u043A\u0430 \xB7 \u0448\u0432\u0430\u0431\u0440\u0430 \u0438 \u0442\u0435\u043B\u0435\u0436\u043A\u0430"],["\u0420\u0435\u0430\u043A\u0446\u0438\u0438 NPC","\u0422\u043E\u043B\u0447\u043E\u043A \u043D\u0430 \u0431\u0435\u0433\u0443","\u042F \u0440\u0430\u0437\u0431\u0438\u043B\u0430 \u0440\u0435\u0430\u043A\u0446\u0438\u044E \u043F\u0440\u043E\u0445\u043E\u0436\u0435\u0439 \u043D\u0430 \u0442\u043E\u043B\u0447\u043E\u043A \u043D\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0439. \u041F\u043E\u0441\u043B\u0435 \u0443\u0434\u0430\u0440\u0430 \u043F\u043B\u0435\u0447\u043E\u043C \u043E\u043D\u0430 \u043F\u0435\u0440\u0435\u0441\u0442\u0443\u043F\u0430\u0435\u0442, \u043F\u044B\u0442\u0430\u044F\u0441\u044C \u0443\u0434\u0435\u0440\u0436\u0430\u0442\u044C\u0441\u044F \u043D\u0430 \u043D\u043E\u0433\u0430\u0445. \u042E\u043C\u0438 \u0443\u0436\u0435 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u043B\u0430\u0441\u044C, \u0430 \u043F\u0440\u043E\u0445\u043E\u0436\u0430\u044F \u0432\u0441\u0451 \u0435\u0449\u0451 \u0442\u0435\u0440\u044F\u0435\u0442 \u0440\u0430\u0432\u043D\u043E\u0432\u0435\u0441\u0438\u0435.","push","\u0421\u0442\u043E\u043B\u043A\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \xB7 \u043F\u043E\u0442\u0435\u0440\u044F \u0440\u0430\u0432\u043D\u043E\u0432\u0435\u0441\u0438\u044F"],["\u0413\u0430\u0440\u0434\u0435\u0440\u043E\u0431","\u0421\u043C\u0435\u043D\u0430 \u0441\u0438\u043B\u0443\u044D\u0442\u0430","\u042F \u0441\u043E\u0431\u0440\u0430\u043B\u0430 \u0448\u0435\u0441\u0442\u044C \u043E\u0431\u0440\u0430\u0437\u043E\u0432 \u042E\u043C\u0438. \u0414\u043B\u044F \u0431\u0430\u043B\u0430\u043A\u043B\u0430\u0432\u044B \u0441\u0434\u0435\u043B\u0430\u043B\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435. \u0418\u0433\u0440\u043E\u043A \u0432\u0438\u0434\u0438\u0442, \u043A\u0430\u043A \u042E\u043C\u0438 \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442 \u0442\u043A\u0430\u043D\u044C, \u043D\u0430\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u0435\u0451 \u043D\u0430 \u043B\u0438\u0446\u043E \u0438 \u043F\u043E\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043C\u0430\u0441\u043A\u0443 \u043E\u0431\u0435\u0438\u043C\u0438 \u0440\u0443\u043A\u0430\u043C\u0438.","looks","\u0428\u0435\u0441\u0442\u044C \u043E\u0431\u0440\u0430\u0437\u043E\u0432 \xB7 \u0431\u0430\u043B\u0430\u043A\u043B\u0430\u0432\u0430"],["\u0412\u043E\u0436\u0434\u0435\u043D\u0438\u0435","\u0412\u0434\u043E\u043B\u044C \u043C\u043E\u0440\u044F","\u042F \u0441\u0434\u0435\u043B\u0430\u043B\u0430 \u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u0438 \u043F\u043E\u043A\u0430\u0437\u0430\u043B\u0430 \u043E\u0434\u0438\u043D \u043F\u0440\u043E\u0435\u0437\u0434 \u043F\u043E \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439 \u0441 \u0434\u0432\u0443\u0445 \u0441\u0442\u043E\u0440\u043E\u043D \u043C\u0430\u0448\u0438\u043D\u044B. \u0421 \u043E\u0434\u043D\u043E\u0433\u043E \u0440\u0430\u043A\u0443\u0440\u0441\u0430 \u0445\u043E\u0440\u043E\u0448\u043E \u0432\u0438\u0434\u043D\u043E, \u043A\u0430\u043A \u043C\u0430\u0448\u0438\u043D\u0430 \u0434\u0435\u0440\u0436\u0438\u0442\u0441\u044F \u0432 \u043F\u043E\u043B\u043E\u0441\u0435. \u0421 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430\u043B\u0438\u0432 \u041D\u0430\u0433\u0438\u0443\u0440\u044B.","coast","\u041D\u0430\u0433\u0438\u0443\u0440\u0430 \xB7 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F"],["\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E","\u041A\u043E\u043C\u043D\u0430\u0442\u0430 \u042E\u043C\u0438","\u042F \u043F\u0440\u0435\u0432\u0440\u0430\u0442\u0438\u043B\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u0443 \u042E\u043C\u0438 \u0432 \u0433\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E. \u041D\u043E\u0432\u0430\u044F \u0438\u0433\u0440\u0430 \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0438\u0441\u044C\u043C\u0443 \u043D\u0430 \u0441\u0442\u043E\u043B\u0435, \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u2014 \u043A \u044F\u0449\u0438\u043A\u0443 \u043A\u0430\u0440\u0442\u043E\u0442\u0435\u043A\u0438. \u041F\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044E \u043A\u0430\u043C\u0435\u0440\u044B \u0432\u0438\u0434\u043D\u043E, \u043A\u0430\u043A\u043E\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0441\u0435\u0439\u0447\u0430\u0441 \u0432\u044B\u0431\u0440\u0430\u043D.","cellar","\u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E \xB7 \u043D\u043E\u0432\u0430\u044F \u0438\u0433\u0440\u0430"]],en:[["Close combat","Two parts, one motion","The game checks distance, angle and clearance before a strike. If there\u2019s room, I align Yumi and her victim for a paired animation. In a tight space, Yumi uses a short strike instead.","duet","Attack \xB7 paired animation"],["Blood traces","It looks clean","The cloth removes the visible blood. In search mode, a blue outline gives away the trace left on the tile. Yumi has to wipe that spot again with peroxide to clear it completely.","trace","Cloth \u2192 blue trace \u2192 peroxide"],["Surfaces","Follow the hand","I track each part of the stain separately. The edge of the cloth trails the palm, and saturated fabric leaves streaks. Drag the divider to compare the same wall before and after the wipe.","wall-wet","Wall \xB7 before and after"],["Tools","A longer reach","Yumi can pick up a mop from the cart. I track where the mop head touches the floor. Her hands move the handle, but the stain changes only where the pad travels across the tiles.","mop","Cleanup \xB7 mop and cart"],["NPC reactions","A passing shove","I broke the reaction into a sequence. The pedestrian staggers, takes a few steps to steady herself and falls. Yumi has already stopped moving, so you can read the momentum of the shove.","push","Collision \xB7 loss of balance"],["Wardrobe","A change of silhouette","I built six outfits for Yumi. Putting on a balaclava gets its own animation. Her hands lift the fabric, pull it over her head and settle it into place.","looks","Six outfits \xB7 balaclava"],["Driving","Along the bay","I built the driving mechanics. Here the same drive is shown from two angles. One makes it easy to see the car\u2019s position in the lane. The other opens up the view across Nagiura Bay.","coast","Nagiura \xB7 waterfront"],["Main menu","Yumi\u2019s room","I turned Yumi\u2019s room into the main menu. New Game leads to a letter on the desk. Load opens a filing cabinet. The camera moves to the selected object so you can see which option is active.","cellar","Main menu \xB7 new game"]]}},Qu={ru:{back:"\u041D\u0430\u0437\u0430\u0434",next:"\u0414\u0430\u043B\u044C\u0448\u0435",end:"\u041A \u043F\u0440\u043E\u0435\u043A\u0442\u0443",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0440\u0430\u0437\u0431\u043E\u0440",jump:"\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u0440\u044B\u0436\u043E\u043A",wipe:"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u043F\u044F\u0442\u043D\u043E \u0434\u043E \u0438 \u043F\u043E\u0441\u043B\u0435",language:"English",pages:"\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430"},en:{back:"Back",next:"Next",end:"Back to project",close:"Close project details",jump:"Try the jump",wipe:"Compare the stain before and after",language:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",pages:"Page"}};function lc(i,e,t){let n=Ut("field"),s=Ut("evidence"),r=Ut("fieldNext"),o=Ut("fieldPrev"),a=Ut("wallSplit"),c=matchMedia("(prefers-reduced-motion: reduce)"),l=n.querySelector(".chapters"),h=ec(n,Qt),d={plexus:["ledge","clock","feather","omen"],crime:["clash","blood","wipe","mop","shove","hood","drive","drawer"]},p=Array.from({length:d.crime.length},(A,R)=>{let D=document.createElement("button");return D.type="button",D.className="illustrated",D.onclick=()=>_(R),l.append(D),D}),f=0,m="plexus",v="ru",g,u=()=>{s.style.setProperty("--clean",a.value+"%"),a.setAttribute("aria-valuetext",a.value+"%")};a.oninput=u;function _(A,R=!0){let D=oc[m][v],S=Qu[v],b=A>=f?1:-1;f=Math.max(0,Math.min(D.length-1,A));let[E,U,B,O,k]=D[f];l.setAttribute("aria-label",m==="plexus"?"The Plexus":"Criminal Love"),p.forEach((F,C)=>{if(F.hidden=C>=D.length,F.hidden){F.removeAttribute("aria-current");return}let I=d[m][C];F.dataset.symbol!==I&&(F.dataset.symbol=I,F.innerHTML=Qt(I)),F.dataset.name=D[C][0],F.setAttribute("aria-label",C+1+" \xB7 "+D[C][0]),F.setAttribute("aria-current",f===C?"step":"false")}),n.dataset.story=m,n.dataset.photo=O,h.page(O,v),Ut("fieldIndex").textContent=(m==="plexus"?"The Plexus":"Criminal Love")+"  \xB7  0"+(f+1)+" / 0"+D.length,Ut("fieldIndex").setAttribute("aria-label",S.pages+" "+(f+1)+" / "+D.length),Ut("fieldKicker").textContent=E,Ut("fieldTitle").textContent=U,Ut("fieldText").textContent=B,Ut("fieldCap").textContent=k,Ut("fieldExit").setAttribute("aria-label",S.close),a.setAttribute("aria-label",S.wipe),a.hidden=O!=="wall-wet",Ut("fieldLink").hidden=m!=="plexus"||f===3,mn(Ut("fieldLink"),S.jump),o.disabled=f===0,r.classList.toggle("last",f===D.length-1),mn(o,S.back),mn(r,f===D.length-1?S.end:S.next);let q=n.querySelector(".fieldLang");if(mn(q,v==="ru"?"EN":"RU"),q.lang=v==="ru"?"en":"ru",q.setAttribute("aria-label",S.language),R&&O==="wall-wet"&&(a.value=48,u()),R&&!c.matches)for(let F of[s,Ut("explanation")])F.getAnimations().forEach(C=>C.cancel()),F.animate([{opacity:.28,transform:"translateX("+b*(F===s?23:14)+"px)"},{opacity:1,transform:"translateX(0)"}],{duration:388,easing:"cubic-bezier(.15,.83,.3,1)"});R&&(n.querySelector(".spread").scrollTop=0);let V=p[f];l.scrollWidth>l.clientWidth&&(l.scrollLeft=V.offsetLeft-(l.clientWidth-V.offsetWidth)/2)}let x=()=>{h.hide(),n.close()};n.addEventListener("click",A=>{if(A.target!==n)return;let R=n.getBoundingClientRect();(A.clientX<R.left||A.clientX>R.right||A.clientY<R.top||A.clientY>R.bottom)&&x()}),o.onclick=()=>_(f-1),r.onclick=()=>f===oc[m][v].length-1?x():_(f+1),Ut("fieldExit").onclick=x,Ut("fieldLink").onclick=A=>{A.preventDefault(),x(),i("jump")},n.querySelector(".fieldLang").onclick=()=>Ut("locale").click(),n.onclose=()=>{n.open||(h.hide(),t(),h.returnPrint(),!Ut("album").hidden&&g?.isConnected&&g.focus({preventScroll:!0}))},n.addEventListener("keydown",A=>{A.target!==a&&(A.key==="ArrowRight"||A.key==="ArrowLeft")&&(A.preventDefault(),_(f+(A.key==="ArrowRight"?1:-1)),l.contains(A.target)&&p[f].focus({preventScroll:!0}))});let y,w=!1;s.addEventListener("pointerdown",A=>{w=!1,A.pointerType==="touch"&&a.hidden&&(y={x:A.clientX,y:A.clientY})}),s.addEventListener("pointerup",A=>{if(!y)return;let R=A.clientX-y.x,D=A.clientY-y.y;y=null,Math.abs(R)>46&&Math.abs(R)>Math.abs(D)*1.4&&(w=!0,_(f+(R<0?1:-1)))}),s.addEventListener("pointercancel",()=>{y=null}),s.addEventListener("click",A=>{w&&A.detail&&(A.stopImmediatePropagation(),w=!1)},!0),Ut("shutter").onclick=()=>{g=Ut("shutter"),m="plexus",f=3,e(),n.showModal(),_(3),Ut("screenPlay").focus({preventScroll:!0})};for(let A of document.querySelectorAll(".notebook"))A.onclick=()=>{g=A,m=A.dataset.part,f=0,e(),n.showModal(),_(0),Ut("fieldExit").focus({preventScroll:!0})};return{get open(){return n.open},close:x,translate(A){v=A,n.open&&_(f,!1)}}}var{PI:Vs,sin:Dn,cos:di,min:cc,max:hc,exp:Wg,abs:Xg}=Math,ed=2*Vs,Ao=i=>{let e=Dn(i*79.754)*48381.23;return e-Math.floor(e)},Co=i=>hc(0,cc(1,i));function td(i,e,t){i.scale(e,e*t),i.beginPath(),i.moveTo(-.63,0),i.bezierCurveTo(-.38,-.27,.13,-.56,.54,-.22),i.lineTo(.41,-.04),i.lineTo(.66,.09),i.bezierCurveTo(.12,.43,-.29,.34,-.63,0),i.fill(),i.fillStyle="#ffdfd2",i.beginPath(),i.moveTo(-.58,.01),i.quadraticCurveTo(.24,-.14,.42,-.036),i.quadraticCurveTo(.03,-.05,-.58,.01),i.fill()}function uc(){let i=new WeakMap,e=0;function t(){i=new WeakMap}function n(r,o,a){let c=r.target.closest("article");if(!c)return;let l=i.get(c);l||(l={nodes:[],x:0,y:0,t:-5,click:-8},i.set(c,l));let d=c.querySelector(".noon,.avenue,.eventide").getBoundingClientRect(),p=r.clientX-d.left,f=r.clientY-d.top,m=p-l.x,v=f-l.y,g=o-l.t;if(a&&(l.click=o,l.pressX=p,l.pressY=f),a||g<.4&&m*m+v*v>250&&o-(l.spark||0)>.032){l.spark=o;let u=a?1:.4;for(let _=0;_<(a?21:2);_++){let x=++e,y=Ao(x)*ed,w=u*(44+Ao(x*2.7)*151),A=(a?0:Math.min(83,Math.max(-83,m))*1.6)+di(y)*w,R=(a?0:Math.min(83,Math.max(-83,v))*.97)+Dn(y)*w*.9-52;l.nodes.push({x:p,y:f,vx:A,vy:R,t:o,k:x,boost:u})}l.nodes.length>80&&l.nodes.splice(0,l.nodes.length-80)}l.x=p,l.y=f,l.t=o}function s(r,o,a,c,l,h){let d=i.get(o);if(!d)return;let p=l-d.t,f=l-d.click;if(p>2.8&&f>2.8){d.nodes=[];return}r.save();let m=cc(a,c)*.26,v=r.createRadialGradient(d.x,d.y,0,d.x,d.y,m),g=1-Co((p-.26)/1.8);if(v.addColorStop(0,h===0?"#fffbd1c4":h===1?"#f8885e62":"#ffd48942"),v.addColorStop(1,"#ffb56600"),r.globalAlpha=g*.83,r.globalCompositeOperation=h===0?"source-over":"screen",r.fillStyle=v,r.fillRect(d.x-m,d.y-m,2*m,2*m),h===0&&f<1.6){r.lineWidth=2.3;for(let u=0;u<3;u++){let _=Co(f*.78-u*.127);_<=0||_>=1||(r.globalAlpha=.72*(1-_),r.strokeStyle=u===1?"#ed8e39":"#fffef1",r.beginPath(),r.ellipse(d.pressX,d.pressY,(1-(1-_)**3)*m*1.1,(1-(1-_)**3)*m*.76,-.22,.06+_,6.18+_),r.stroke())}}r.globalCompositeOperation="source-over";for(let u of d.nodes){let _=l-u.t,x=_/(.66+u.boost*.72);if(x<0||x>1)continue;let y=(1-(1-x)**3)*.74,w=u.x+u.vx*y+12*Dn(6*x+u.k)*x,A=u.y+u.vy*y+(h===1?138:-73)*x*x;r.save(),r.translate(w,A);let R=(.32+.92*Ao(u.k*17))*u.boost;if(r.rotate(u.k*8+x*5.6),r.globalAlpha=Co(x*14)*(1-x*x),h===1){let D=Dn(12*x+u.k);r.fillStyle=D>0?"#ffc9a9":"#e54849",td(r,18*R,D)}else{r.fillStyle=h===0?"#ef8427":"#fff0c1",r.strokeStyle=h===0?"#fff9bc":"#ffb75a",r.lineWidth=1.2;let D=9*R*(.79+.2*di(x*21+u.k));r.beginPath(),r.moveTo(-D,0);for(let S=0;S<4;S++){let b=Vs+S*Vs*.5;r.quadraticCurveTo(di(b+.79)*D*.15,Dn(b+.79)*D*.15,di(b+Vs*.5)*D,Dn(b+Vs*.5)*D)}r.fill(),r.stroke()}r.restore()}r.restore()}return{record:n,paint:s,clear:t}}function dc(i,e,t,n,s,r,o,a){i.save(),i.translate(e,t),i.rotate(r),i.scale(n,n);let c=.29+a*(.94*Dn(s)+.077*Dn(s*2)),l=.026+a*(1.09*Dn(s-.48)-.16*(1+di(s))),h=a*hc(0,di(s))**2;for(let d of[-1,1]){let p=r*d*.56,f=d>0?1.06:.84,m=d*.292*f*di(c+p),v=-.028-.265*Dn(c+p),g=m+d*.36*f*di(l+p)*(.98-.13*h)+.035,u=v-.317*Dn(l+p)+.015,_=Math.hypot(m,v),x=d*v/_,y=-d*m/_,w=g-m,A=u-v,R=Math.hypot(w,A),D=d*A/R,S=-d*w/R,b=-.025+x*.036,E=y*.036,U=m+(x+D)*.027,B=v+(y+S)*.027,O=m*.57+x*.061,k=v*.57+y*.061;i.fillStyle=d>0?"#112836":"#203444",i.beginPath(),i.moveTo(b,E),i.quadraticCurveTo(O,k,U,B),i.bezierCurveTo(m+w*.33+D*.064,v+A*.33+S*.064,g-w*.09+D*.014,u-A*.09+S*.014,g,u),i.quadraticCurveTo(m+w*.51-D*.043,v+A*.51-S*.043,m+w*.21-D*.044,v+A*.21-S*.044),i.lineTo(m+w*.24-D*.031,v+A*.24-S*.031),i.quadraticCurveTo(m+w*.09-D*.061,v+A*.09-S*.061,m-x*.042,v-y*.042),i.quadraticCurveTo(m*.49-x*.084,v*.49-y*.084,.047-x*.035,.02-y*.035),i.closePath(),i.fill(),o&&(i.fillStyle=d>0?"#ffcd91":"#d18b6e",i.beginPath(),i.moveTo(b,E),i.quadraticCurveTo(O,k,U,B),i.quadraticCurveTo(O-x*.022,k-y*.022,b,E),i.fill())}i.fillStyle="#112633",i.beginPath(),i.moveTo(-.225,.009),i.lineTo(-.158,-.017),i.bezierCurveTo(-.13,-.076,-.049,-.048,.114,-.013),i.lineTo(.262,-.042),i.lineTo(.18,.012),i.lineTo(.256,.073),i.lineTo(.061,.046),i.quadraticCurveTo(-.055,.066,-.147,.016),i.fill(),i.restore()}var Lc=0,ll=1,Dc=2;var cl=1,Uc=2,Zn=3,On=0,Zt=1,Lt=2,ai=0,Oi=1,cr=2,hl=3,ul=4,Nc=5,Mi=100,Fc=101,kc=102,Oc=103,Bc=104,zc=200,Vc=201,Hc=202,Gc=203,Jr=204,$r=205,Wc=206,Xc=207,qc=208,Yc=209,Zc=210,Jc=211,$c=212,Kc=213,jc=214,_a=0,Ma=1,ba=2,Bi=3,Sa=4,wa=5,Ta=6,Ea=7,dl=0,Qc=1,eh=2,oi=0,th=1,nh=2,ih=3,sh=4,rh=5,ah=6,oh=7;var fl=300,Xi=301,qi=302,Aa=303,Ca=304,hr=306,Kr=1e3,_i=1001,jr=1002,Tn=1003,lh=1004;var ur=1005;var Bn=1006,Ra=1007;var Ei=1008,dr=1008,Rn=1009,pl=1010,ml=1011,Ts=1012,Pa=1013,Ai=1014,Jn=1015,Es=1016,Ia=1017,La=1018,As=1020,gl=35902,vl=35899,xl=1021,yl=1022,Pn=1023,xs=1026,Cs=1027,_l=1028,Da=1029,Ml=1030,Ua=1031;var Na=1033,fr=33776,pr=33777,mr=33778,gr=33779,Fa=35840,ka=35841,Oa=35842,Ba=35843,za=36196,Va=37492,Ha=37496,Ga=37808,Wa=37809,Xa=37810,qa=37811,Ya=37812,Za=37813,Ja=37814,$a=37815,Ka=37816,ja=37817,Qa=37818,eo=37819,to=37820,no=37821,io=36492,so=36494,ro=36495,ao=36283,oo=36284,lo=36285,co=36286;var Ys=2300,Qr=2301,Yr=2302,tl=2400,nl=2401,il=2402;var ch=3200,hh=3201;var uh=0,dh=1,li="",xn="srgb",zi="srgb-linear",Zs="linear",Mt="srgb";var ki=7680;var sl=519,fh=512,ph=513,mh=514,bl=515,gh=516,vh=517,xh=518,yh=519,rl=35044,Yi=35048;var Sl="300 es",kn=2e3,Js=2001;var si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ro=Math.PI/180,ea=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function nd(i,e){return(i%e+e)%e}function Po(i,e,t){return(1-t)*i+t*e}function Hs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ct=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(d!==v||c!==p||l!==f||h!==m){let g=1-a,u=c*p+l*f+h*m+d*v,_=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let w=Math.sqrt(x),A=Math.atan2(w,u*_);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}let y=a*_;if(c=c*g+p*y,l=l*g+f*y,h=h*g+m*y,d=d*g+v*y,g===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=w,l*=w,h*=w,d*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],p=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+c*f-l*p,e[t+1]=c*m+h*p+l*d-a*f,e[t+2]=l*m+h*f+a*p-c*d,e[t+3]=h*m-a*d-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),p=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=p*h*d+l*f*m,this._y=l*f*d-p*h*m,this._z=l*h*m+p*f*d,this._w=l*h*d-p*f*m;break;case"YXZ":this._x=p*h*d+l*f*m,this._y=l*f*d-p*h*m,this._z=l*h*m-p*f*d,this._w=l*h*d+p*f*m;break;case"ZXY":this._x=p*h*d-l*f*m,this._y=l*f*d+p*h*m,this._z=l*h*m+p*f*d,this._w=l*h*d-p*f*m;break;case"ZYX":this._x=p*h*d-l*f*m,this._y=l*f*d+p*h*m,this._z=l*h*m-p*f*d,this._w=l*h*d+p*f*m;break;case"YZX":this._x=p*h*d+l*f*m,this._y=l*f*d+p*h*m,this._z=l*h*m-p*f*d,this._w=l*h*d-p*f*m;break;case"XZY":this._x=p*h*d-l*f*m,this._y=l*f*d-p*h*m,this._z=l*h*m+p*f*d,this._w=l*h*d+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ne=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Io.copy(this).projectOnVector(e),this.sub(Io)}reflect(e){return this.sub(Io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Io=new ne,fc=new En,nt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],f=n[5],m=n[8],v=s[0],g=s[3],u=s[6],_=s[1],x=s[4],y=s[7],w=s[2],A=s[5],R=s[8];return r[0]=o*v+a*_+c*w,r[3]=o*g+a*x+c*A,r[6]=o*u+a*y+c*R,r[1]=l*v+h*_+d*w,r[4]=l*g+h*x+d*A,r[7]=l*u+h*y+d*R,r[2]=p*v+f*_+m*w,r[5]=p*g+f*x+m*A,r[8]=p*u+f*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,p=a*c-h*r,f=l*r-o*c,m=t*d+n*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(s*l-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=p*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Lo.makeScale(e,t)),this}rotate(e){return this.premultiply(Lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lo=new nt;function wl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _h(){let i=ys("canvas");return i.style.display="block",i}var pc={};function _s(i){i in pc||(pc[i]=!0,console.warn(i))}function Mh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mc=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function id(){let i={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zi]:{primaries:e,whitePoint:n,transfer:Zs,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var mt=id();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ss===void 0&&(ss=ys("canvas")),ss.width=e.width,ss.height=e.height;let s=ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sd=0,Ms=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Do(s[o].image)):r.push(Do(s[o]))}else r=Do(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Do(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rd=0,Uo=new ne,sn=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_i,s=_i,r=Bn,o=Ei,a=Pn,c=Rn,l=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=vr(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kr:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kr:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=fl;sn.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],p=c[1],f=c[5],m=c[9],v=c[2],g=c[6],u=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(f+1)/2,w=(u+1)/2,A=(h+p)/4,R=(d+v)/4,D=(m+g)/4;return x>y&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=A/n,r=R/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=D/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=D/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-v)/_,this.z=(p-h)/_,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new sn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$s=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ia=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(e.matrixWorld),this.union(Er)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),Ar.subVectors(this.max,Gs),rs.subVectors(e.a,Gs),as.subVectors(e.b,Gs),os.subVectors(e.c,Gs),fi.subVectors(as,rs),pi.subVectors(os,as),Di.subVectors(rs,os);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Di.z,Di.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Di.z,0,-Di.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Di.y,Di.x,0];return!No(t,rs,as,os,Ar)||(t=[1,0,0,0,1,0,0,0,1],!No(t,rs,as,os,Ar))?!1:(Cr.crossVectors(fi,pi),t=[Cr.x,Cr.y,Cr.z],No(t,rs,as,os,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Un=new ne,Er=new bi,rs=new ne,as=new ne,os=new ne,fi=new ne,pi=new ne,Di=new ne,Gs=new ne,Ar=new ne,Cr=new ne,Ui=new ne;function No(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ad=new bi,Ws=new ne,Fo=new ne,Vi=class{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ad.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Fo)),this.expandByPoint(Ws.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jn=new ne,ko=new ne,Rr=new ne,mi=new ne,Oo=new ne,Pr=new ne,Bo=new ne,Ks=class{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ko.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Rr),a=mi.dot(this.direction),c=-mi.dot(Rr),l=mi.lengthSq(),h=Math.abs(1-o*o),d,p,f,m;if(h>0)if(d=o*c-a,p=o*a-c,m=r*h,d>=0)if(p>=-m)if(p<=m){let v=1/h;d*=v,p*=v,f=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;else p<=-m?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l):p<=m?(d=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+l);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ko).addScaledVector(Rr,p),f}intersectSphere(e,t){jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,s=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,s=(e.min.x-p.x)*l),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){Oo.subVectors(t,e),Pr.subVectors(n,e),Bo.crossVectors(Oo,Pr);let o=this.direction.dot(Bo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,e);let c=a*this.direction.dot(Pr.crossVectors(mi,Pr));if(c<0)return null;let l=a*this.direction.dot(Oo.cross(mi));if(l<0||c+l>o)return null;let h=-a*mi.dot(Bo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nt=class i{constructor(e,t,n,s,r,o,a,c,l,h,d,p,f,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,d,p,f,m,v,g)}set(e,t,n,s,r,o,a,c,l,h,d,p,f,m,v,g){let u=this.elements;return u[0]=e,u[4]=t,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=p,u[3]=f,u[7]=m,u[11]=v,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*h,f=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=p-v*l,t[9]=-a*c,t[2]=v-p*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,f=c*d,m=l*h,v=l*d;t[0]=p+v*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=v+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,f=c*d,m=l*h,v=l*d;t[0]=p-v*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,f=o*d,m=a*h,v=a*d;t[0]=c*h,t[4]=m*l-f,t[8]=p*l+v,t[1]=c*d,t[5]=v*l+p,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-p*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+m,t[10]=p-v*d}else if(e.order==="XZY"){let p=o*c,f=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=p*d+v,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=v*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(od,e,ld)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),gi.crossVectors(n,gn),gi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),gi.crossVectors(n,gn)),gi.normalize(),Ir.crossVectors(gn,gi),s[0]=gi.x,s[4]=Ir.x,s[8]=gn.x,s[1]=gi.y,s[5]=Ir.y,s[9]=gn.y,s[2]=gi.z,s[6]=Ir.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],f=n[13],m=n[2],v=n[6],g=n[10],u=n[14],_=n[3],x=n[7],y=n[11],w=n[15],A=s[0],R=s[4],D=s[8],S=s[12],b=s[1],E=s[5],U=s[9],B=s[13],O=s[2],k=s[6],q=s[10],V=s[14],F=s[3],C=s[7],I=s[11],G=s[15];return r[0]=o*A+a*b+c*O+l*F,r[4]=o*R+a*E+c*k+l*C,r[8]=o*D+a*U+c*q+l*I,r[12]=o*S+a*B+c*V+l*G,r[1]=h*A+d*b+p*O+f*F,r[5]=h*R+d*E+p*k+f*C,r[9]=h*D+d*U+p*q+f*I,r[13]=h*S+d*B+p*V+f*G,r[2]=m*A+v*b+g*O+u*F,r[6]=m*R+v*E+g*k+u*C,r[10]=m*D+v*U+g*q+u*I,r[14]=m*S+v*B+g*V+u*G,r[3]=_*A+x*b+y*O+w*F,r[7]=_*R+x*E+y*k+w*C,r[11]=_*D+x*U+y*q+w*I,r[15]=_*S+x*B+y*V+w*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],p=e[10],f=e[14],m=e[3],v=e[7],g=e[11],u=e[15];return m*(+r*c*d-s*l*d-r*a*p+n*l*p+s*a*f-n*c*f)+v*(+t*c*f-t*l*p+r*o*p-s*o*f+s*l*h-r*c*h)+g*(+t*l*d-t*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+u*(-s*a*h-t*c*d+t*a*p+s*o*d-n*o*p+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],p=e[10],f=e[11],m=e[12],v=e[13],g=e[14],u=e[15],_=d*g*l-v*p*l+v*c*f-a*g*f-d*c*u+a*p*u,x=m*p*l-h*g*l-m*c*f+o*g*f+h*c*u-o*p*u,y=h*v*l-m*d*l+m*a*f-o*v*f-h*a*u+o*d*u,w=m*d*c-h*v*c-m*a*p+o*v*p+h*a*g-o*d*g,A=t*_+n*x+s*y+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=_*R,e[1]=(v*p*r-d*g*r-v*s*f+n*g*f+d*s*u-n*p*u)*R,e[2]=(a*g*r-v*c*r+v*s*l-n*g*l-a*s*u+n*c*u)*R,e[3]=(d*c*r-a*p*r-d*s*l+n*p*l+a*s*f-n*c*f)*R,e[4]=x*R,e[5]=(h*g*r-m*p*r+m*s*f-t*g*f-h*s*u+t*p*u)*R,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*u-t*c*u)*R,e[7]=(o*p*r-h*c*r+h*s*l-t*p*l-o*s*f+t*c*f)*R,e[8]=y*R,e[9]=(m*d*r-h*v*r-m*n*f+t*v*f+h*n*u-t*d*u)*R,e[10]=(o*v*r-m*a*r+m*n*l-t*v*l-o*n*u+t*a*u)*R,e[11]=(h*a*r-o*d*r-h*n*l+t*d*l+o*n*f-t*a*f)*R,e[12]=w*R,e[13]=(h*v*s-m*d*s+m*n*p-t*v*p-h*n*g+t*d*g)*R,e[14]=(m*a*s-o*v*s-m*n*c+t*v*c+o*n*g-t*a*g)*R,e[15]=(o*d*s-h*a*s+h*n*c-t*d*c-o*n*p+t*a*p)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,p=r*l,f=r*h,m=r*d,v=o*h,g=o*d,u=a*d,_=c*l,x=c*h,y=c*d,w=n.x,A=n.y,R=n.z;return s[0]=(1-(v+u))*w,s[1]=(f+y)*w,s[2]=(m-x)*w,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(p+u))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(m+x)*R,s[9]=(g-_)*R,s[10]=(1-(p+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),a=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);let l=1/r,h=1/o,d=1/a;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,t.setFromRotationMatrix(Nn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=kn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),p=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===kn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Js)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),p=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===kn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Js)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new ne,Nn=new Nt,od=new ne(0,0,0),ld=new ne(1,1,1),gi=new ne,Ir=new ne,gn=new ne,vc=new Nt,xc=new En,An=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xc.setFromEuler(this),this.setFromQuaternion(xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cd=0,yc=new ne,cs=new En,Qn=new Nt,Lr=new ne,Xs=new ne,hd=new ne,ud=new En,_c=new ne(1,0,0),Mc=new ne(0,1,0),bc=new ne(0,0,1),Sc={type:"added"},dd={type:"removed"},hs={type:"childadded",child:null},zo={type:"childremoved",child:null},yn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ne,t=new An,n=new En,s=new ne(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new nt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(bc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(bc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Xs,Lr,this.up):Qn.lookAt(Lr,Xs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Qn),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sc),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dd),zo.child=e,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sc),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),p=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new ne(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new ne,ei=new ne,Vo=new ne,ti=new ne,us=new ne,ds=new ne,wc=new ne,Ho=new ne,Go=new ne,Wo=new ne,Xo=new ht,qo=new ht,Yo=new ht,yi=class i{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ei.subVectors(n,t),Vo.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(ei),c=Fn.dot(Vo),l=ei.dot(ei),h=ei.dot(Vo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(l*c-a*h)*p,m=(o*h-a*c)*p;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(o,ti.y),c.addScaledVector(a,ti.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(e,t),qo.fromBufferAttribute(e,n),Yo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Xo,r.x),o.addScaledVector(qo,r.y),o.addScaledVector(Yo,r.z),o}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ei.subVectors(e,t),Fn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Fn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),ds.subVectors(r,n),Ho.subVectors(e,n);let c=us.dot(Ho),l=ds.dot(Ho);if(c<=0&&l<=0)return t.copy(n);Go.subVectors(e,s);let h=us.dot(Go),d=ds.dot(Go);if(h>=0&&d<=h)return t.copy(s);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(us,o);Wo.subVectors(e,r);let f=us.dot(Wo),m=ds.dot(Wo);if(m>=0&&f<=m)return t.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(ds,a);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return wc.subVectors(r,s),a=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(wc,a);let u=1/(g+v+p);return o=v*u,a=p*u,t.copy(n).addScaledVector(us,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function Zo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var gt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=nd(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Zo(o,r,e+1/3),this.g=Zo(o,r,e),this.b=Zo(o,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let n=bh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return mt.workingToColorSpace(tn.copy(this),e),Math.round(at(tn.r*255,0,255))*65536+Math.round(at(tn.g*255,0,255))*256+Math.round(at(tn.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=xn){mt.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(Dr);let n=Po(vi.h,Dr.h,t),s=Po(vi.s,Dr.s,t),r=Po(vi.l,Dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new gt;gt.NAMES=bh;var fd=0,Si=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=Oi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=$r,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qs=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new ne,Ur=new ct,pd=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=dn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dn(t,this.array),n=dn(n,this.array),s=dn(s,this.array),r=dn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rl&&(e.usage=this.usage),e}};var er=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var tr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pt=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},md=0,wn=new Nt,Jo=new yn,fs=new ne,vn=new bi,qs=new bi,Wt=new ne,It=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wl(e)?tr:er)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Jo.lookAt(e),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(vn.min,qs.min),vn.expandByPoint(Wt),Wt.addVectors(vn.max,qs.max),vn.expandByPoint(Wt)):(vn.expandByPoint(qs.min),vn.expandByPoint(qs.max))}vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(fs.fromBufferAttribute(e,l),Wt.add(fs)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new ne,c[D]=new ne;let l=new ne,h=new ne,d=new ne,p=new ct,f=new ct,m=new ct,v=new ne,g=new ne;function u(D,S,b){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),p.fromBufferAttribute(r,D),f.fromBufferAttribute(r,S),m.fromBufferAttribute(r,b),h.sub(l),d.sub(l),f.sub(p),m.sub(p);let E=1/(f.x*m.y-m.x*f.y);isFinite(E)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(E),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(E),a[D].add(v),a[S].add(v),a[b].add(v),c[D].add(g),c[S].add(g),c[b].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let D=0,S=_.length;D<S;++D){let b=_[D],E=b.start,U=b.count;for(let B=E,O=E+U;B<O;B+=3)u(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new ne,y=new ne,w=new ne,A=new ne;function R(D){w.fromBufferAttribute(s,D),A.copy(w);let S=a[D];x.copy(S),x.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(A,S);let E=y.dot(c[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,E)}for(let D=0,S=_.length;D<S;++D){let b=_[D],E=b.start,U=b.count;for(let B=E,O=E+U;B<O;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new ne,r=new ne,o=new ne,a=new ne,c=new ne,l=new ne,h=new ne,d=new ne;if(e)for(let p=0,f=e.count;p<f;p+=3){let m=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,p=new l.constructor(c.length*h),f=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let u=0;u<h;u++)p[m++]=l[f++]}return new Ct(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let p=l[h],f=e(p,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tc=new Nt,Ni=new Ks,Nr=new Vi,Ec=new ne,Fr=new ne,kr=new ne,Or=new ne,$o=new ne,Br=new ne,Ac=new ne,zr=new ne,rt=class extends yn{constructor(e=new It,t=new Qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Br.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&($o.fromBufferAttribute(d,e),o?Br.addScaledVector($o,h):Br.addScaledVector($o.sub(t),h))}t.add(Br)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Nr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Nr,Ec)===null||Ni.origin.distanceToSquared(Ec)>(e.far-e.near)**2))&&(Tc.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Tc),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=p.length;m<v;m++){let g=p[m],u=o[g.materialIndex],_=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=x;y<w;y+=3){let A=a.getX(y),R=a.getX(y+1),D=a.getX(y+2);s=Vr(this,u,e,n,l,h,d,A,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,u=v;g<u;g+=3){let _=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);s=Vr(this,o,e,n,l,h,d,_,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=p.length;m<v;m++){let g=p[m],u=o[g.materialIndex],_=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,w=x;y<w;y+=3){let A=y,R=y+1,D=y+2;s=Vr(this,u,e,n,l,h,d,A,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,u=v;g<u;g+=3){let _=g,x=g+1,y=g+2;s=Vr(this,o,e,n,l,h,d,_,x,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function gd(i,e,t,n,s,r,o,a){let c;if(e.side===Zt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===On,a),c===null)return null;zr.copy(a),zr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(zr);return l<t.near||l>t.far?null:{distance:l,point:zr.clone(),object:i}}function Vr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Fr),i.getVertexPosition(c,kr),i.getVertexPosition(l,Or);let h=gd(i,e,t,n,Fr,kr,Or,Ac);if(h){let d=new ne;yi.getBarycoord(Ac,Fr,kr,Or,d),s&&(h.uv=yi.getInterpolatedAttribute(s,a,c,l,d,new ct)),r&&(h.uv1=yi.getInterpolatedAttribute(r,a,c,l,d,new ct)),o&&(h.normal=yi.getInterpolatedAttribute(o,a,c,l,d,new ne),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new ne,materialIndex:0};yi.getNormal(Fr,kr,Or,p.normal),h.face=p,h.barycoord=d}return h}var bs=class i extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],p=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(h,3)),this.setAttribute("uv",new Pt(d,2));function m(v,g,u,_,x,y,w,A,R,D,S){let b=y/R,E=w/D,U=y/2,B=w/2,O=A/2,k=R+1,q=D+1,V=0,F=0,C=new ne;for(let I=0;I<q;I++){let G=I*E-B;for(let Y=0;Y<k;Y++){let se=Y*b-U;C[v]=se*_,C[g]=G*x,C[u]=O,l.push(C.x,C.y,C.z),C[v]=0,C[g]=0,C[u]=A>0?1:-1,h.push(C.x,C.y,C.z),d.push(Y/R),d.push(1-I/D),V+=1}}for(let I=0;I<D;I++)for(let G=0;G<R;G++){let Y=p+G+k*I,se=p+G+k*(I+1),oe=p+(G+1)+k*(I+1),ae=p+(G+1)+k*I;c.push(Y,se,ae),c.push(se,oe,ae),F+=6}a.addGroup(f,F,S),f+=F,p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let s in n)e[s]=n[s]}return e}function vd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Sh={clone:Zi,merge:on},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ot=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ri=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new ne,Cc=new ct,Rc=new ct,nn=class extends ri{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ea*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Cc,Rc),t.subVectors(Rc,Cc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=-90,ms=1,sa=class extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new nn(ps,ms,e,t);r.layers=this.layers,this.add(r);let o=new nn(ps,ms,e,t);o.layers=this.layers,this.add(o);let a=new nn(ps,ms,e,t);a.layers=this.layers,this.add(a);let c=new nn(ps,ms,e,t);c.layers=this.layers,this.add(c);let l=new nn(ps,ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,p,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nr=class extends sn{constructor(e=[],t=Xi,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new ot({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:ai});r.uniforms.tEquirect.value=t;let o=new rt(s,r),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Bn),new sa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ni=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_d={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),u=this._getHandJoint(l,v);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&p>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var an=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var zn=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ko=new ne,Md=new ne,bd=new nt,qn=class{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ko.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bd.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Vi,Sd=new ct(.5,.5),Hr=new ne,ir=class{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],p=r[6],f=r[7],m=r[8],v=r[9],g=r[10],u=r[11],_=r[12],x=r[13],y=r[14],w=r[15];if(s[0].setComponents(l-o,f-h,u-m,w-_).normalize(),s[1].setComponents(l+o,f+h,u+m,w+_).normalize(),s[2].setComponents(l+a,f+d,u+v,w+x).normalize(),s[3].setComponents(l-a,f-d,u-v,w-x).normalize(),n)s[4].setComponents(c,p,g,y).normalize(),s[5].setComponents(l-c,f-p,u-g,w-y).normalize();else if(s[4].setComponents(l-c,f-p,u-g,w-y).normalize(),t===kn)s[5].setComponents(l+c,f+p,u+g,w+y).normalize();else if(t===Js)s[5].setComponents(c,p,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=Sd.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hr.x=s.normal.x>0?e.max.x:e.min.x,Hr.y=s.normal.y>0?e.max.y:e.min.y,Hr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var aa=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pc=new Nt,al=new Ks,Gr=new Vi,Wr=new ne,sr=class extends yn{constructor(e=new It,t=new aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;Pc.copy(s).invert(),al.copy(e.ray).applyMatrix4(Pc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=p,v=f;m<v;m++){let g=l.getX(m);Wr.fromBufferAttribute(d,g),Ic(Wr,g,c,s,e,t,this)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=p,v=f;m<v;m++)Wr.fromBufferAttribute(d,m),Ic(Wr,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ic(i,e,t,n,s,r,o){let a=al.distanceSqToPoint(i);if(a<t){let c=new ne;al.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Hi=class extends sn{constructor(e,t,n=Ai,s,r,o,a=Tn,c=Tn,l,h=xs,d=1){if(h!==xs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:d};super(p,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var oa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ct:new ne);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new ne,s=[],r=[],o=[],a=new ne,c=new Nt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new ne)}r[0]=new ne,o[0]=new ne;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function El(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let p=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xr=new ne,jo=new El,Qo=new El,el=new El,ar=class extends oa{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new ne){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Xr.subVectors(s[0],s[1]).add(s[0]),l=Xr);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),jo.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,m,v,g),Qo.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,m,v,g),el.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Qo.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),el.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(jo.calc(c),Qo.calc(c),el.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var zt=class i extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=e/a,p=t/c,f=[],m=[],v=[],g=[];for(let u=0;u<h;u++){let _=u*p-o;for(let x=0;x<l;x++){let y=x*d-r;m.push(y,-_,0),v.push(0,0,1),g.push(x/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let _=0;_<a;_++){let x=_+l*u,y=_+l*(u+1),w=_+1+l*(u+1),A=_+1+l*u;f.push(x,y,A),f.push(y,w,A)}this.setIndex(f),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var or=class i extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new ne,p=new ne,f=[],m=[],v=[],g=[];for(let u=0;u<=n;u++){let _=[],x=u/n,y=0;u===0&&o===0?y=.5/t:u===n&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let A=w/t;d.x=-e*Math.cos(s+A*r)*Math.sin(o+x*a),d.y=e*Math.cos(o+x*a),d.z=e*Math.sin(s+A*r)*Math.sin(o+x*a),m.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),g.push(A+y,1-x),_.push(l++)}h.push(_)}for(let u=0;u<n;u++)for(let _=0;_<t;_++){let x=h[u][_+1],y=h[u][_],w=h[u+1][_],A=h[u+1][_+1];(u!==0||o>0)&&f.push(x,y,A),(u!==n-1||c<Math.PI)&&f.push(y,w,A)}this.setIndex(f),this.setAttribute("position",new Pt(m,3)),this.setAttribute("normal",new Pt(v,3)),this.setAttribute("uv",new Pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var la=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ch,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ca=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function qr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ha=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tl,endingEnd:tl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nl:r=e,a=2*t-n;break;case il:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nl:o=e,c=2*n-t;break;case il:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,g=v*m,u=-p*g+2*p*v-p*m,_=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*m+1,x=(-1-f)*g+(1.5+f)*v+.5*m,y=f*g-f*v;for(let w=0;w!==a;++w)r[w]=u*o[h+w]+_*o[l+w]+x*o[c+w]+y*o[d+w];return r}},ua=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),d=1-h;for(let p=0;p!==a;++p)r[p]=o[l+p]*d+o[c+p]*h;return r}},da=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qr(t,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:qr(e.times,Array),values:qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ha(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case Yr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return Yr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&wd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yr,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,p=d-n,f=d+n;for(let m=0;m!==n;++m){let v=t[d+m];if(v!==t[p+m]||v!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Qr;var wi=class extends _n{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ys;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};fa.prototype.ValueTypeName="color";var pa=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};pa.prototype.ValueTypeName="number";var ma=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)En.slerpFlat(r,0,o,l-a,o,l,c);return r}},lr=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ma(this.times,this.values,this.getValueSize(),e)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends _n{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Ys;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends _n{constructor(e,t,n,s){super(e,t,n,s)}};ga.prototype.ValueTypeName="vector";var Zr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},va=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},wh=new va,ws=class{constructor(e){this.manager=e!==void 0?e:wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var gs=new WeakMap,xa=class extends ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Zr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=gs.get(o);d===void 0&&(d=[],gs.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=ys("img");function c(){h(),t&&t(this);let d=gs.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onLoad&&f.onLoad(this)}gs.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Zr.remove(`image:${e}`);let p=gs.get(this)||[];for(let f=0;f<p.length;f++){let m=p[f];m.onError&&m.onError(d)}gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Zr.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Wi=class extends ws{constructor(e){super(e)}load(e,t,n,s){let r=new sn,o=new xa(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Cn=class extends ri{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yn=class extends It{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ya=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Al="\\[\\]\\.:\\/",Td=new RegExp("["+Al+"]","g"),Cl="[^"+Al+"]",Ed="[^"+Al.replace("\\.","")+"]",Ad=/((?:WC+[\/:])*)/.source.replace("WC",Cl),Cd=/(WCOD+)?/.source.replace("WCOD",Ed),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),Pd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),Id=new RegExp("^"+Ad+Cd+Rd+Pd+"$"),Ld=["material","materials","bones","map"],ol=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Td,"")}static parseTrackName(e){let t=Id.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ld.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=ol;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yg=new Float32Array(1);function Rl(i,e,t,n){let s=Dd(n);switch(t){case xl:return i*e;case _l:return i*e/s.components*s.byteLength;case Da:return i*e/s.components*s.byteLength;case Ml:return i*e*2/s.components*s.byteLength;case Ua:return i*e*2/s.components*s.byteLength;case yl:return i*e*3/s.components*s.byteLength;case Pn:return i*e*4/s.components*s.byteLength;case Na:return i*e*4/s.components*s.byteLength;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:case Ba:return Math.max(i,16)*Math.max(e,8)/4;case Fa:case Oa:return Math.max(i,8)*Math.max(e,8)/2;case za:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Za:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ja:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case to:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case no:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case io:case so:case ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ao:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lo:case co:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dd(i){switch(i){case Rn:case pl:return{byteLength:1,components:1};case Ts:case ml:case Es:return{byteLength:2,components:1};case Ia:case La:return{byteLength:2,components:4};case Ai:case Pa:case Jn:return{byteLength:4,components:1};case gl:case vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zh(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nd(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<d.length;f++){let m=d[p],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,d[p]=v)}d.length=p+1;for(let f=0,m=d.length;f<m;f++){let v=d[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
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
#endif`,Gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,af=`#define PI 3.141592653589793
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lf=`vec3 transformedNormal = objectNormal;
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
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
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
}`,Tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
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
#endif`,Nf=`struct PhysicalMaterial {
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
}`,Ff=`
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qf=`#if defined( USE_POINTS_UV )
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
#endif`,Yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kp=`uniform sampler2D t2D;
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
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Gp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,$p=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,em=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,am=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,cm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Fd,alphahash_pars_fragment:kd,alphamap_fragment:Od,alphamap_pars_fragment:Bd,alphatest_fragment:zd,alphatest_pars_fragment:Vd,aomap_fragment:Hd,aomap_pars_fragment:Gd,batching_pars_vertex:Wd,batching_vertex:Xd,begin_vertex:qd,beginnormal_vertex:Yd,bsdfs:Zd,iridescence_fragment:Jd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:ef,color_fragment:tf,color_pars_fragment:nf,color_pars_vertex:sf,color_vertex:rf,common:af,cube_uv_reflection_fragment:of,defaultnormal_vertex:lf,displacementmap_pars_vertex:cf,displacementmap_vertex:hf,emissivemap_fragment:uf,emissivemap_pars_fragment:df,colorspace_fragment:ff,colorspace_pars_fragment:pf,envmap_fragment:mf,envmap_common_pars_fragment:gf,envmap_pars_fragment:vf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Rf,envmap_vertex:yf,fog_vertex:_f,fog_pars_vertex:Mf,fog_fragment:bf,fog_pars_fragment:Sf,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Tf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:Af,lights_pars_begin:Cf,lights_toon_fragment:Pf,lights_toon_pars_fragment:If,lights_phong_fragment:Lf,lights_phong_pars_fragment:Df,lights_physical_fragment:Uf,lights_physical_pars_fragment:Nf,lights_fragment_begin:Ff,lights_fragment_maps:kf,lights_fragment_end:Of,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:Vf,logdepthbuf_vertex:Hf,map_fragment:Gf,map_pars_fragment:Wf,map_particle_fragment:Xf,map_particle_pars_fragment:qf,metalnessmap_fragment:Yf,metalnessmap_pars_fragment:Zf,morphinstance_vertex:Jf,morphcolor_vertex:$f,morphnormal_vertex:Kf,morphtarget_pars_vertex:jf,morphtarget_vertex:Qf,normal_fragment_begin:ep,normal_fragment_maps:tp,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:op,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:dp,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:vp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:yp,shadowmap_vertex:_p,shadowmask_pars_fragment:Mp,skinbase_vertex:bp,skinning_pars_vertex:Sp,skinning_vertex:wp,skinnormal_vertex:Tp,specularmap_fragment:Ep,specularmap_pars_fragment:Ap,tonemapping_fragment:Cp,tonemapping_pars_fragment:Rp,transmission_fragment:Pp,transmission_pars_fragment:Ip,uv_pars_fragment:Lp,uv_pars_vertex:Dp,uv_vertex:Up,worldpos_vertex:Np,background_vert:Fp,background_frag:kp,backgroundCube_vert:Op,backgroundCube_frag:Bp,cube_vert:zp,cube_frag:Vp,depth_vert:Hp,depth_frag:Gp,distanceRGBA_vert:Wp,distanceRGBA_frag:Xp,equirect_vert:qp,equirect_frag:Yp,linedashed_vert:Zp,linedashed_frag:Jp,meshbasic_vert:$p,meshbasic_frag:Kp,meshlambert_vert:jp,meshlambert_frag:Qp,meshmatcap_vert:em,meshmatcap_frag:tm,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:am,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:hm,points_frag:um,shadow_vert:dm,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},Oe={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},$n={basic:{uniforms:on([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:on([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new gt(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:on([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:on([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:on([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new gt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:on([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:on([Oe.points,Oe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:on([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:on([Oe.common,Oe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:on([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:on([Oe.sprite,Oe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:on([Oe.common,Oe.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:on([Oe.lights,Oe.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};$n.physical={uniforms:on([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var ho={r:0,b:0,g:0},Ji=new An,gm=new Nt;function vm(i,e,t,n,s,r,o){let a=new gt(0),c=r===!0?0:1,l,h,d=null,p=0,f=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1,w=m(x);w===null?u(a,c):w&&w.isColor&&(u(w,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,y){let w=m(y);w&&(w.isCubeTexture||w.mapping===hr)?(h===void 0&&(h=new rt(new bs(1,1,1),new ot({name:"BackgroundCubeMaterial",uniforms:Zi($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(y.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(Ji)),h.material.toneMapped=mt.getTransfer(w.colorSpace)!==Mt,(d!==w||p!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,p=w.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new rt(new zt(2,2),new ot({name:"BackgroundMaterial",uniforms:Zi($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mt.getTransfer(w.colorSpace)!==Mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||p!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=w,p=w.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,y){x.getRGB(ho,Tl(i)),n.buffers.color.setClear(ho.r,ho.g,ho.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,u(a,c)},render:v,addToRenderList:g,dispose:_}}function xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(b,E,U,B,O){let k=!1,q=d(B,U,E);r!==q&&(r=q,l(r.object)),k=f(b,B,U,O),k&&m(b,B,U,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(b,E,U,B),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,E,U){let B=U.wireframe===!0,O=n[b.id];O===void 0&&(O={},n[b.id]=O);let k=O[E.id];k===void 0&&(k={},O[E.id]=k);let q=k[B];return q===void 0&&(q=p(c()),k[B]=q),q}function p(b){let E=[],U=[],B=[];for(let O=0;O<t;O++)E[O]=0,U[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:U,attributeDivisors:B,object:b,attributes:{},index:null}}function f(b,E,U,B){let O=r.attributes,k=E.attributes,q=0,V=U.getAttributes();for(let F in V)if(V[F].location>=0){let I=O[F],G=k[F];if(G===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),I===void 0||I.attribute!==G||G&&I.data!==G.data)return!0;q++}return r.attributesNum!==q||r.index!==B}function m(b,E,U,B){let O={},k=E.attributes,q=0,V=U.getAttributes();for(let F in V)if(V[F].location>=0){let I=k[F];I===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(I=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(I=b.instanceColor));let G={};G.attribute=I,I&&I.data&&(G.data=I.data),O[F]=G,q++}r.attributes=O,r.attributesNum=q,r.index=B}function v(){let b=r.newAttributes;for(let E=0,U=b.length;E<U;E++)b[E]=0}function g(b){u(b,0)}function u(b,E){let U=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;U[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),O[b]!==E&&(i.vertexAttribDivisor(b,E),O[b]=E)}function _(){let b=r.newAttributes,E=r.enabledAttributes;for(let U=0,B=E.length;U<B;U++)E[U]!==b[U]&&(i.disableVertexAttribArray(U),E[U]=0)}function x(b,E,U,B,O,k,q){q===!0?i.vertexAttribIPointer(b,E,U,O,k):i.vertexAttribPointer(b,E,U,B,O,k)}function y(b,E,U,B){v();let O=B.attributes,k=U.getAttributes(),q=E.defaultAttributeValues;for(let V in k){let F=k[V];if(F.location>=0){let C=O[V];if(C===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(C=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(C=b.instanceColor)),C!==void 0){let I=C.normalized,G=C.itemSize,Y=e.get(C);if(Y===void 0)continue;let se=Y.buffer,oe=Y.type,ae=Y.bytesPerElement,W=oe===i.INT||oe===i.UNSIGNED_INT||C.gpuType===Pa;if(C.isInterleavedBufferAttribute){let Z=C.data,ie=Z.stride,ue=C.offset;if(Z.isInstancedInterleavedBuffer){for(let xe=0;xe<F.locationSize;xe++)u(F.location+xe,Z.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xe=0;xe<F.locationSize;xe++)g(F.location+xe);i.bindBuffer(i.ARRAY_BUFFER,se);for(let xe=0;xe<F.locationSize;xe++)x(F.location+xe,G/F.locationSize,oe,I,ie*ae,(ue+G/F.locationSize*xe)*ae,W)}else{if(C.isInstancedBufferAttribute){for(let Z=0;Z<F.locationSize;Z++)u(F.location+Z,C.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let Z=0;Z<F.locationSize;Z++)g(F.location+Z);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Z=0;Z<F.locationSize;Z++)x(F.location+Z,G/F.locationSize,oe,I,G*ae,G/F.locationSize*Z*ae,W)}}else if(q!==void 0){let I=q[V];if(I!==void 0)switch(I.length){case 2:i.vertexAttrib2fv(F.location,I);break;case 3:i.vertexAttrib3fv(F.location,I);break;case 4:i.vertexAttrib4fv(F.location,I);break;default:i.vertexAttrib1fv(F.location,I)}}}}_()}function w(){D();for(let b in n){let E=n[b];for(let U in E){let B=E[U];for(let O in B)h(B[O].object),delete B[O];delete E[U]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let E=n[b.id];for(let U in E){let B=E[U];for(let O in B)h(B[O].object),delete B[O];delete E[U]}delete n[b.id]}function R(b){for(let E in n){let U=n[E];if(U[b.id]===void 0)continue;let B=U[b.id];for(let O in B)h(B[O].object),delete B[O];delete U[b.id]}}function D(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function ym(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function c(l,h,d,p){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],p[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*p[v];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _m(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let D=R===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Jn&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:w,maxSamples:A}}function Mm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new qn,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=h(d,p,0)},this.setState=function(d,p,f){let m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,u=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,x=_*4,y=u.clippingState||null;c.value=y,y=h(m,p,x,f);for(let w=0;w!==x;++w)y[w]=t[w];u.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,p,f,m){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let u=f+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<u)&&(g=new Float32Array(u));for(let x=0,y=f;x!==v;++x,y+=4)o.copy(d[x]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function bm(i){let e=new WeakMap;function t(o,a){return a===Aa?o.mapping=Xi:a===Ca&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Aa||a===Ca)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ra(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ps=4,Th=[.125,.215,.35,.446,.526,.582],ji=20,Pl=new Cn,Eh=new gt,Il=null,Ll=0,Dl=0,Ul=!1,Ki=(1+Math.sqrt(5))/2,Rs=1/Ki,Ah=[new ne(-Ki,Rs,0),new ne(Ki,Rs,0),new ne(-Rs,0,Ki),new ne(Rs,0,Ki),new ne(0,Ki,-Rs),new ne(0,Ki,Rs),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)],Sm=new ne,po=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Sm}=r;Il=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Il,Ll,Dl),this._renderer.xr.enabled=Ul,e.scissorTest=!1,uo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Il=this._renderer.getRenderTarget(),Ll=this._renderer.getActiveCubeFace(),Dl=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bn,minFilter:Bn,generateMipmaps:!1,type:Es,format:Pn,colorSpace:zi,depthBuffer:!1},s=Ch(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wm(r)),this._blurMaterial=Tm(r,e,t)}return s}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Pl)}_sceneToCubeUV(e,t,n,s,r){let c=new nn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,p=d.autoClear,f=d.toneMapping;d.getClearColor(Eh),d.toneMapping=oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let v=new Qs({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new rt(new bs,v),u=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,u=!0):(v.color.copy(Eh),u=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[x],r.y,r.z)):y===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[x]));let w=this._cubeSize;uo(s,y*w,x>2?w:0,w,w),d.setRenderTarget(s),u&&d.render(g,c),d.render(e,c)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=p,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xi||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;uo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Pl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ah[(s-r-1)%Ah.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new rt(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ji-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):ji;g>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ji}`);let u=[],_=0;for(let R=0;R<ji;++R){let D=R/v,S=Math.exp(-D*D/2);u.push(S),R===0?_+=S:R<g&&(_+=2*S)}for(let R=0;R<u.length;R++)u[R]=u[R]/_;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:x}=this;p.dTheta.value=m,p.mipInt.value=x-n;let y=this._sizeLods[s],w=3*y*(s>x-Ps?s-x+Ps:0),A=4*(this._cubeSize-y);uo(t,w,A,3*y,2*y),c.setRenderTarget(t),c.render(d,Pl)}};function wm(i){let e=[],t=[],n=[],s=i,r=i-Ps+1+Th.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ps?c=Th[o-i+Ps-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,p=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,v=3,g=2,u=1,_=new Float32Array(v*m*f),x=new Float32Array(g*m*f),y=new Float32Array(u*m*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,D=A>2?0:-1,S=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];_.set(S,v*m*A),x.set(p,g*m*A);let b=[A,A,A,A,A,A];y.set(b,u*m*A)}let w=new It;w.setAttribute("position",new Ct(_,v)),w.setAttribute("uv",new Ct(x,g)),w.setAttribute("faceIndex",new Ct(y,u)),e.push(w),s>Ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ch(i,e,t){let n=new rn(i,e,t);return n.texture.mapping=hr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Tm(i,e,t){let n=new Float32Array(ji),s=new ne(0,1,0);return new ot({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Rh(){return new ot({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Ph(){return new ot({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function Em(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Aa||c===Ca,h=c===Xi||c===qi;if(l||h){let d=e.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new po(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new po(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Am(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cm(i,e,t,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(d){let p=d.attributes;for(let f in p)e.update(p[f],i.ARRAY_BUFFER)}function l(d){let p=[],f=d.index,m=d.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let x=0,y=_.length;x<y;x+=3){let w=_[x+0],A=_[x+1],R=_[x+2];p.push(w,A,A,R,R,w)}}else if(m!==void 0){let _=m.array;v=m.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let w=x+0,A=x+1,R=x+2;p.push(w,A,A,R,R,w)}}else return;let g=new(wl(p)?tr:er)(p,1);g.version=v;let u=r.get(d);u&&e.remove(u),r.set(d,g)}function h(d){let p=r.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Rm(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*o),t.update(f,n,1)}function l(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*o,m),t.update(f,n,m))}function h(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let g=0;for(let u=0;u<m;u++)g+=f[u];t.update(g,n,1)}function d(p,f,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)l(p[u]/o,f[u],v[u]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,v,0,m);let u=0;for(let _=0;_<m;_++)u+=f[_]*v[_];t.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Pm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,e,t){let n=new WeakMap,s=new ht;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;f===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*w*4*d),R=new $s(A,y,w,d);R.type=Jn,R.needsUpdate=!0;let D=x*4;for(let b=0;b<d;b++){let E=g[b],U=u[b],B=_[b],O=y*w*4*b;for(let k=0;k<E.count;k++){let q=k*D;f===!0&&(s.fromBufferAttribute(E,k),A[O+q+0]=s.x,A[O+q+1]=s.y,A[O+q+2]=s.z,A[O+q+3]=0),m===!0&&(s.fromBufferAttribute(U,k),A[O+q+4]=s.x,A[O+q+5]=s.y,A[O+q+6]=s.z,A[O+q+7]=0),v===!0&&(s.fromBufferAttribute(B,k),A[O+q+8]=s.x,A[O+q+9]=s.y,A[O+q+10]=s.z,A[O+q+11]=B.itemSize===4?s.w:1)}}p={count:d,texture:R,size:new ct(y,w)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Lm(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Jh=new sn,Ih=new Hi(1,1),$h=new $s,Kh=new ia,jh=new nr,Lh=[],Dh=[],Uh=new Float32Array(16),Nh=new Float32Array(9),Fh=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function mo(i,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Dm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),Ht(t,n)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Nh.set(n),i.uniformMatrix3fv(this.addr,!1,Nh),Ht(t,n)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Vt(t,n))return;Uh.set(n),i.uniformMatrix4fv(this.addr,!1,Uh),Ht(t,n)}}function zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ih.compareFunction=bl,r=Ih):r=Jh,t.setTexture2D(e||r,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kh,s)}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jh,s)}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$h,s)}function jm(i){switch(i){case 5126:return Dm;case 35664:return Um;case 35665:return Nm;case 35666:return Fm;case 35674:return km;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return Vm;case 35668:case 35672:return Hm;case 35669:case 35673:return Gm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return $m;case 36289:case 36303:case 36311:case 36292:return Km}}function Qm(i,e){i.uniform1fv(this.addr,e)}function e0(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function t0(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function n0(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function i0(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function s0(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function r0(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function a0(i,e){i.uniform1iv(this.addr,e)}function o0(i,e){i.uniform2iv(this.addr,e)}function l0(i,e){i.uniform3iv(this.addr,e)}function c0(i,e){i.uniform4iv(this.addr,e)}function h0(i,e){i.uniform1uiv(this.addr,e)}function u0(i,e){i.uniform2uiv(this.addr,e)}function d0(i,e){i.uniform3uiv(this.addr,e)}function f0(i,e){i.uniform4uiv(this.addr,e)}function p0(i,e,t){let n=this.cache,s=e.length,r=mo(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Jh,r[o])}function m0(i,e,t){let n=this.cache,s=e.length,r=mo(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Kh,r[o])}function g0(i,e,t){let n=this.cache,s=e.length,r=mo(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||jh,r[o])}function v0(i,e,t){let n=this.cache,s=e.length,r=mo(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||$h,r[o])}function x0(i){switch(i){case 5126:return Qm;case 35664:return e0;case 35665:return t0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return h0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}}var Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jm(t.type)}},kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x0(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Nl=/(\w+)(\])?(\[|\.)?/g;function kh(i,e){i.seq.push(e),i.map[e.id]=e}function y0(i,e,t){let n=i.name,s=n.length;for(Nl.lastIndex=0;;){let r=Nl.exec(n),o=Nl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){kh(t,l===void 0?new Fl(a,i,e):new kl(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ol(a),kh(t,d)),t=d}}}var Is=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);y0(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Oh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _0=37297,M0=0;function b0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bh=new nt;function S0(i){mt._getMatrix(Bh,mt.workingColorSpace,i);let e=`mat3( ${Bh.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Zs:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+b0(i.getShaderSource(e),a)}else return r}function w0(i,e){let t=S0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function T0(i,e){let t;switch(e){case th:t="Linear";break;case nh:t="Reinhard";break;case ih:t="Cineon";break;case sh:t="ACESFilmic";break;case ah:t="AgX";break;case oh:t="Neutral";break;case rh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fo=new ne;function E0(){mt.getLuminanceCoefficients(fo);let i=fo.x.toFixed(4),e=fo.y.toFixed(4),t=fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function C0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xr(i){return i!==""}function Vh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(P0,L0)}var I0=new Map;function L0(i,e){let t=it[e];if(t===void 0){let n=I0.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bl(t)}var D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(D0,U0)}function U0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function N0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function F0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:e="ENVMAP_TYPE_CUBE";break;case hr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function O0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dl:e="ENVMAP_BLENDING_MULTIPLY";break;case Qc:e="ENVMAP_BLENDING_MIX";break;case eh:e="ENVMAP_BLENDING_ADD";break}return e}function B0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z0(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=N0(t),l=F0(t),h=k0(t),d=O0(t),p=B0(t),f=A0(t),m=C0(r),v=s.createProgram(),g,u,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xr).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(xr).join(`
`),u.length>0&&(u+=`
`)):(g=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),u=[Wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?it.tonemapping_pars_fragment:"",t.toneMapping!==oi?T0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,w0("linearToOutputTexel",t.outputColorSpace),E0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xr).join(`
`)),o=Bl(o),o=Vh(o,t),o=Hh(o,t),a=Bl(a),a=Vh(a,t),a=Hh(a,t),o=Gh(o),a=Gh(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=_+g+o,y=_+u+a,w=Oh(s,s.VERTEX_SHADER,x),A=Oh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,w),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(E){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",B=s.getShaderInfoLog(w)||"",O=s.getShaderInfoLog(A)||"",k=U.trim(),q=B.trim(),V=O.trim(),F=!0,C=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,A);else{let I=zh(s,w,"vertex"),G=zh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+I+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(q===""||V==="")&&(C=!1);C&&(E.diagnostics={runnable:F,programLog:k,vertexShader:{log:q,prefix:g},fragmentShader:{log:V,prefix:u}})}s.deleteShader(w),s.deleteShader(A),D=new Is(s,v),S=R0(s,v)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,_0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}var V0=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vl(e),t.set(e,n)),n}},Vl=class{constructor(e){this.id=V0++,this.code=e,this.usedTimes=0}};function H0(i,e,t,n,s,r,o){let a=new js,c=new zl,l=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,E,U,B){let O=U.fog,k=B.geometry,q=S.isMeshStandardMaterial?U.environment:null,V=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),F=V&&V.mapping===hr?V.image.height:null,C=m[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let I=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,G=I!==void 0?I.length:0,Y=0;k.morphAttributes.position!==void 0&&(Y=1),k.morphAttributes.normal!==void 0&&(Y=2),k.morphAttributes.color!==void 0&&(Y=3);let se,oe,ae,W;if(C){let Ke=$n[C];se=Ke.vertexShader,oe=Ke.fragmentShader}else se=S.vertexShader,oe=S.fragmentShader,c.update(S),ae=c.getVertexShaderID(S),W=c.getFragmentShaderID(S);let Z=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),ue=B.isInstancedMesh===!0,xe=B.isBatchedMesh===!0,He=!!S.map,Ae=!!S.matcap,P=!!V,Te=!!S.aoMap,ce=!!S.lightMap,Ce=!!S.bumpMap,fe=!!S.normalMap,Ye=!!S.displacementMap,Ue=!!S.emissiveMap,Ie=!!S.metalnessMap,Le=!!S.roughnessMap,Ve=S.anisotropy>0,L=S.clearcoat>0,M=S.dispersion>0,J=S.iridescence>0,H=S.sheen>0,K=S.transmission>0,ee=Ve&&!!S.anisotropyMap,_e=L&&!!S.clearcoatMap,le=L&&!!S.clearcoatNormalMap,Ee=L&&!!S.clearcoatRoughnessMap,pe=J&&!!S.iridescenceMap,de=J&&!!S.iridescenceThicknessMap,me=H&&!!S.sheenColorMap,Ge=H&&!!S.sheenRoughnessMap,Re=!!S.specularMap,be=!!S.specularColorMap,ke=!!S.specularIntensityMap,z=K&&!!S.transmissionMap,ve=K&&!!S.thicknessMap,ye=!!S.gradientMap,we=!!S.alphaMap,ge=S.alphaTest>0,re=!!S.alphaHash,De=!!S.extensions,We=oi;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(We=i.toneMapping);let je={shaderID:C,shaderType:S.type,shaderName:S.name,vertexShader:se,fragmentShader:oe,defines:S.defines,customVertexShaderID:ae,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:xe,batchingColor:xe&&B._colorsTexture!==null,instancing:ue,instancingColor:ue&&B.instanceColor!==null,instancingMorph:ue&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:zi,alphaToCoverage:!!S.alphaToCoverage,map:He,matcap:Ae,envMap:P,envMapMode:P&&V.mapping,envMapCubeUVHeight:F,aoMap:Te,lightMap:ce,bumpMap:Ce,normalMap:fe,displacementMap:p&&Ye,emissiveMap:Ue,normalMapObjectSpace:fe&&S.normalMapType===dh,normalMapTangentSpace:fe&&S.normalMapType===uh,metalnessMap:Ie,roughnessMap:Le,anisotropy:Ve,anisotropyMap:ee,clearcoat:L,clearcoatMap:_e,clearcoatNormalMap:le,clearcoatRoughnessMap:Ee,dispersion:M,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:de,sheen:H,sheenColorMap:me,sheenRoughnessMap:Ge,specularMap:Re,specularColorMap:be,specularIntensityMap:ke,transmission:K,transmissionMap:z,thicknessMap:ve,gradientMap:ye,opaque:S.transparent===!1&&S.blending===Oi&&S.alphaToCoverage===!1,alphaMap:we,alphaTest:ge,alphaHash:re,combine:S.combine,mapUv:He&&v(S.map.channel),aoMapUv:Te&&v(S.aoMap.channel),lightMapUv:ce&&v(S.lightMap.channel),bumpMapUv:Ce&&v(S.bumpMap.channel),normalMapUv:fe&&v(S.normalMap.channel),displacementMapUv:Ye&&v(S.displacementMap.channel),emissiveMapUv:Ue&&v(S.emissiveMap.channel),metalnessMapUv:Ie&&v(S.metalnessMap.channel),roughnessMapUv:Le&&v(S.roughnessMap.channel),anisotropyMapUv:ee&&v(S.anisotropyMap.channel),clearcoatMapUv:_e&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&v(S.sheenRoughnessMap.channel),specularMapUv:Re&&v(S.specularMap.channel),specularColorMapUv:be&&v(S.specularColorMap.channel),specularIntensityMapUv:ke&&v(S.specularIntensityMap.channel),transmissionMapUv:z&&v(S.transmissionMap.channel),thicknessMapUv:ve&&v(S.thicknessMap.channel),alphaMapUv:we&&v(S.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(fe||Ve),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(He||we),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:B.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:Y,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:He&&S.map.isVideoTexture===!0&&mt.getTransfer(S.map.colorSpace)===Mt,decodeVideoTextureEmissive:Ue&&S.emissiveMap.isVideoTexture===!0&&mt.getTransfer(S.emissiveMap.colorSpace)===Mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Lt,flipSided:S.side===Zt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function u(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)b.push(E),b.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(_(b,S),x(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function _(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function x(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let b=m[S.type],E;if(b){let U=$n[b];E=Sh.clone(U.uniforms)}else E=S.uniforms;return E}function w(S,b){let E;for(let U=0,B=h.length;U<B;U++){let O=h[U];if(O.cacheKey===b){E=O,++E.usedTimes;break}}return E===void 0&&(E=new z0(i,b,S,r),h.push(E)),E}function A(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function R(S){c.remove(S)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:y,acquireProgram:w,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:D}}function G0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function W0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Xh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,p,f,m,v,g){let u=i[e];return u===void 0?(u={id:d.id,object:d,geometry:p,material:f,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},i[e]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=f,u.groupOrder=m,u.renderOrder=d.renderOrder,u.z=v,u.group=g),e++,u}function a(d,p,f,m,v,g){let u=o(d,p,f,m,v,g);f.transmission>0?n.push(u):f.transparent===!0?s.push(u):t.push(u)}function c(d,p,f,m,v,g){let u=o(d,p,f,m,v,g);f.transmission>0?n.unshift(u):f.transparent===!0?s.unshift(u):t.unshift(u)}function l(d,p){t.length>1&&t.sort(d||W0),n.length>1&&n.sort(p||Xh),s.length>1&&s.sort(p||Xh)}function h(){for(let d=e,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function X0(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qh,i.set(n,[o])):s>=r.length?(o=new qh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function q0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new gt};break;case"SpotLight":t={position:new ne,direction:new ne,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return i[e.id]=t,t}}}function Y0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z0=0;function J0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $0(i){let e=new q0,t=Y0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new ne);let s=new ne,r=new Nt,o=new Nt;function a(l){let h=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,v=0,g=0,u=0,_=0,x=0,y=0,w=0,A=0,R=0;l.sort(J0);for(let S=0,b=l.length;S<b;S++){let E=l[S],U=E.color,B=E.intensity,O=E.distance,k=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=U.r*B,d+=U.g*B,p+=U.b*B;else if(E.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(E.sh.coefficients[q],B);R++}else if(E.isDirectionalLight){let q=e.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,F=t.get(E);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=E.shadow.matrix,_++}n.directional[f]=q,f++}else if(E.isSpotLight){let q=e.get(E);q.position.setFromMatrixPosition(E.matrixWorld),q.color.copy(U).multiplyScalar(B),q.distance=O,q.coneCos=Math.cos(E.angle),q.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),q.decay=E.decay,n.spot[v]=q;let V=E.shadow;if(E.map&&(n.spotLightMap[w]=E.map,w++,V.updateMatrices(E),E.castShadow&&A++),n.spotLightMatrix[v]=V.matrix,E.castShadow){let F=t.get(E);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=k,y++}v++}else if(E.isRectAreaLight){let q=e.get(E);q.color.copy(U).multiplyScalar(B),q.halfWidth.set(E.width*.5,0,0),q.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=q,g++}else if(E.isPointLight){let q=e.get(E);if(q.color.copy(E.color).multiplyScalar(E.intensity),q.distance=E.distance,q.decay=E.decay,E.castShadow){let V=E.shadow,F=t.get(E);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,n.pointShadow[m]=F,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=E.shadow.matrix,x++}n.point[m]=q,m++}else if(E.isHemisphereLight){let q=e.get(E);q.skyColor.copy(E.color).multiplyScalar(B),q.groundColor.copy(E.groundColor).multiplyScalar(B),n.hemi[u]=q,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==u||D.numDirectionalShadows!==_||D.numPointShadows!==x||D.numSpotShadows!==y||D.numSpotMaps!==w||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=u,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.directionalLength=f,D.pointLength=m,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=u,D.numDirectionalShadows=_,D.numPointShadows=x,D.numSpotShadows=y,D.numSpotMaps=w,D.numLightProbes=R,n.version=Z0++)}function c(l,h){let d=0,p=0,f=0,m=0,v=0,g=h.matrixWorldInverse;for(let u=0,_=l.length;u<_;u++){let x=l[u];if(x.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Yh(i){let e=new $0(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function K0(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yh(i),e.set(s,[a])):r>=o.length?(a=new Yh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`;function eg(i,e,t){let n=new ir,s=new ct,r=new ct,o=new ht,a=new la({depthPacking:hh}),c=new ca,l={},h=t.maxTextureSize,d={[On]:Zt,[Zt]:On,[Lt]:Lt},p=new ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:j0,fragmentShader:Q0}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new It;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new rt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let u=this.type;this.render=function(A,R,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ai),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let B=u!==Zn&&this.type===Zn,O=u===Zn&&this.type!==Zn;for(let k=0,q=A.length;k<q;k++){let V=A[k],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let C=F.getFrameExtents();if(s.multiply(C),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,F.mapSize.y=r.y)),F.map===null||B===!0||O===!0){let G=this.type!==Zn?{minFilter:Tn,magFilter:Tn}:{};F.map!==null&&F.map.dispose(),F.map=new rn(s.x,s.y,G),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let I=F.getViewportCount();for(let G=0;G<I;G++){let Y=F.getViewport(G);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(o),F.updateMatrices(V,G),n=F.getFrustum(),y(R,D,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===Zn&&_(F,D),F.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,E)};function _(A,R){let D=e.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new rn(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,D,p,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,D,f,v,null)}function x(A,R,D,S){let b=null,E=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(E!==void 0)b=E;else if(b=D.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let U=b.uuid,B=R.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let k=O[B];k===void 0&&(k=b.clone(),O[B]=k,R.addEventListener("dispose",w)),b=k}if(b.visible=R.visible,b.wireframe=R.wireframe,S===Zn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let U=i.properties.get(b);U.light=D}return b}function y(A,R,D,S,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let B=e.update(A),O=A.material;if(Array.isArray(O)){let k=B.groups;for(let q=0,V=k.length;q<V;q++){let F=k[q],C=O[F.materialIndex];if(C&&C.visible){let I=x(A,C,S,b);A.onBeforeShadow(i,A,R,D,B,I,F),i.renderBufferDirect(D,null,B,I,A,F),A.onAfterShadow(i,A,R,D,B,I,F)}}}else if(O.visible){let k=x(A,O,S,b);A.onBeforeShadow(i,A,R,D,B,k,null),i.renderBufferDirect(D,null,B,k,A,null),A.onAfterShadow(i,A,R,D,B,k,null)}}let U=A.children;for(let B=0,O=U.length;B<O;B++)y(U[B],R,D,S,b)}function w(A){A.target.removeEventListener("dispose",w);for(let D in l){let S=l[D],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var tg={[_a]:Ma,[ba]:Ta,[Sa]:Ea,[Bi]:wa,[Ma]:_a,[Ta]:ba,[Ea]:Sa,[wa]:Bi};function ng(i,e){function t(){let z=!1,ve=new ht,ye=null,we=new ht(0,0,0,0);return{setMask:function(ge){ye!==ge&&!z&&(i.colorMask(ge,ge,ge,ge),ye=ge)},setLocked:function(ge){z=ge},setClear:function(ge,re,De,We,je){je===!0&&(ge*=We,re*=We,De*=We),ve.set(ge,re,De,We),we.equals(ve)===!1&&(i.clearColor(ge,re,De,We),we.copy(ve))},reset:function(){z=!1,ye=null,we.set(-1,0,0,0)}}}function n(){let z=!1,ve=!1,ye=null,we=null,ge=null;return{setReversed:function(re){if(ve!==re){let De=e.get("EXT_clip_control");re?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ve=re;let We=ge;ge=null,this.setClear(We)}},getReversed:function(){return ve},setTest:function(re){re?Z(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(re){ye!==re&&!z&&(i.depthMask(re),ye=re)},setFunc:function(re){if(ve&&(re=tg[re]),we!==re){switch(re){case _a:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=re}},setLocked:function(re){z=re},setClear:function(re){ge!==re&&(ve&&(re=1-re),i.clearDepth(re),ge=re)},reset:function(){z=!1,ye=null,we=null,ge=null,ve=!1}}}function s(){let z=!1,ve=null,ye=null,we=null,ge=null,re=null,De=null,We=null,je=null;return{setTest:function(Ke){z||(Ke?Z(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Ke){ve!==Ke&&!z&&(i.stencilMask(Ke),ve=Ke)},setFunc:function(Ke,dt,$e){(ye!==Ke||we!==dt||ge!==$e)&&(i.stencilFunc(Ke,dt,$e),ye=Ke,we=dt,ge=$e)},setOp:function(Ke,dt,$e){(re!==Ke||De!==dt||We!==$e)&&(i.stencilOp(Ke,dt,$e),re=Ke,De=dt,We=$e)},setLocked:function(Ke){z=Ke},setClear:function(Ke){je!==Ke&&(i.clearStencil(Ke),je=Ke)},reset:function(){z=!1,ve=null,ye=null,we=null,ge=null,re=null,De=null,We=null,je=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},d={},p=new WeakMap,f=[],m=null,v=!1,g=null,u=null,_=null,x=null,y=null,w=null,A=null,R=new gt(0,0,0),D=0,S=!1,b=null,E=null,U=null,B=null,O=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,V=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),q=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),q=V>=2);let C=null,I={},G=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),se=new ht().fromArray(G),oe=new ht().fromArray(Y);function ae(z,ve,ye,we){let ge=new Uint8Array(4),re=i.createTexture();i.bindTexture(z,re),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ye;De++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ve+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return re}let W={};W[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Bi),Ce(!1),fe(ll),Z(i.CULL_FACE),Te(ai);function Z(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ie(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ue(z,ve){return d[z]!==ve?(i.bindFramebuffer(z,ve),d[z]=ve,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ve),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function xe(z,ve){let ye=f,we=!1;if(z){ye=p.get(ve),ye===void 0&&(ye=[],p.set(ve,ye));let ge=z.textures;if(ye.length!==ge.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let re=0,De=ge.length;re<De;re++)ye[re]=i.COLOR_ATTACHMENT0+re;ye.length=ge.length,we=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,we=!0);we&&i.drawBuffers(ye)}function He(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let Ae={[Mi]:i.FUNC_ADD,[Fc]:i.FUNC_SUBTRACT,[kc]:i.FUNC_REVERSE_SUBTRACT};Ae[Oc]=i.MIN,Ae[Bc]=i.MAX;let P={[zc]:i.ZERO,[Vc]:i.ONE,[Hc]:i.SRC_COLOR,[Jr]:i.SRC_ALPHA,[Zc]:i.SRC_ALPHA_SATURATE,[qc]:i.DST_COLOR,[Wc]:i.DST_ALPHA,[Gc]:i.ONE_MINUS_SRC_COLOR,[$r]:i.ONE_MINUS_SRC_ALPHA,[Yc]:i.ONE_MINUS_DST_COLOR,[Xc]:i.ONE_MINUS_DST_ALPHA,[Jc]:i.CONSTANT_COLOR,[$c]:i.ONE_MINUS_CONSTANT_COLOR,[Kc]:i.CONSTANT_ALPHA,[jc]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(z,ve,ye,we,ge,re,De,We,je,Ke){if(z===ai){v===!0&&(ie(i.BLEND),v=!1);return}if(v===!1&&(Z(i.BLEND),v=!0),z!==Nc){if(z!==g||Ke!==S){if((u!==Mi||y!==Mi)&&(i.blendEquation(i.FUNC_ADD),u=Mi,y=Mi),Ke)switch(z){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,x=null,w=null,A=null,R.set(0,0,0),D=0,g=z,S=Ke}return}ge=ge||ve,re=re||ye,De=De||we,(ve!==u||ge!==y)&&(i.blendEquationSeparate(Ae[ve],Ae[ge]),u=ve,y=ge),(ye!==_||we!==x||re!==w||De!==A)&&(i.blendFuncSeparate(P[ye],P[we],P[re],P[De]),_=ye,x=we,w=re,A=De),(We.equals(R)===!1||je!==D)&&(i.blendColor(We.r,We.g,We.b,je),R.copy(We),D=je),g=z,S=!1}function ce(z,ve){z.side===Lt?ie(i.CULL_FACE):Z(i.CULL_FACE);let ye=z.side===Zt;ve&&(ye=!ye),Ce(ye),z.blending===Oi&&z.transparent===!1?Te(ai):Te(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let we=z.stencilWrite;a.setTest(we),we&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ue(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function fe(z){z!==Lc?(Z(i.CULL_FACE),z!==E&&(z===ll?i.cullFace(i.BACK):z===Dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),E=z}function Ye(z){z!==U&&(q&&i.lineWidth(z),U=z)}function Ue(z,ve,ye){z?(Z(i.POLYGON_OFFSET_FILL),(B!==ve||O!==ye)&&(i.polygonOffset(ve,ye),B=ve,O=ye)):ie(i.POLYGON_OFFSET_FILL)}function Ie(z){z?Z(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function Le(z){z===void 0&&(z=i.TEXTURE0+k-1),C!==z&&(i.activeTexture(z),C=z)}function Ve(z,ve,ye){ye===void 0&&(C===null?ye=i.TEXTURE0+k-1:ye=C);let we=I[ye];we===void 0&&(we={type:void 0,texture:void 0},I[ye]=we),(we.type!==z||we.texture!==ve)&&(C!==ye&&(i.activeTexture(ye),C=ye),i.bindTexture(z,ve||W[z]),we.type=z,we.texture=ve)}function L(){let z=I[C];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function H(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(z){se.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),se.copy(z))}function Ge(z){oe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function Re(z,ve){let ye=l.get(ve);ye===void 0&&(ye=new WeakMap,l.set(ve,ye));let we=ye.get(z);we===void 0&&(we=i.getUniformBlockIndex(ve,z.name),ye.set(z,we))}function be(z,ve){let we=l.get(ve).get(z);c.get(ve)!==we&&(i.uniformBlockBinding(ve,we,z.__bindingPointIndex),c.set(ve,we))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},C=null,I={},d={},p=new WeakMap,f=[],m=null,v=!1,g=null,u=null,_=null,x=null,y=null,w=null,A=null,R=new gt(0,0,0),D=0,S=!1,b=null,E=null,U=null,B=null,O=null,se.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ie,bindFramebuffer:ue,drawBuffers:xe,useProgram:He,setBlending:Te,setMaterial:ce,setFlipSided:Ce,setCullFace:fe,setLineWidth:Ye,setPolygonOffset:Ue,setScissorTest:Ie,activeTexture:Le,bindTexture:Ve,unbindTexture:L,compressedTexImage2D:M,compressedTexImage3D:J,texImage2D:pe,texImage3D:de,updateUBOMapping:Re,uniformBlockBinding:be,texStorage2D:le,texStorage3D:Ee,texSubImage2D:H,texSubImage3D:K,compressedTexSubImage2D:ee,compressedTexSubImage3D:_e,scissor:me,viewport:Ge,reset:ke}}function ig(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,M){return f?new OffscreenCanvas(L,M):ys("canvas")}function v(L,M,J){let H=1,K=Ve(L);if((K.width>J||K.height>J)&&(H=J/Math.max(K.width,K.height)),H<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ee=Math.floor(H*K.width),_e=Math.floor(H*K.height);d===void 0&&(d=m(ee,_e));let le=M?m(ee,_e):d;return le.width=ee,le.height=_e,le.getContext("2d").drawImage(L,0,0,ee,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ee+"x"+_e+")."),le}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),L;return L}function g(L){return L.generateMipmaps}function u(L){i.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(L,M,J,H,K=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ee=M;if(M===i.RED&&(J===i.FLOAT&&(ee=i.R32F),J===i.HALF_FLOAT&&(ee=i.R16F),J===i.UNSIGNED_BYTE&&(ee=i.R8)),M===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.R8UI),J===i.UNSIGNED_SHORT&&(ee=i.R16UI),J===i.UNSIGNED_INT&&(ee=i.R32UI),J===i.BYTE&&(ee=i.R8I),J===i.SHORT&&(ee=i.R16I),J===i.INT&&(ee=i.R32I)),M===i.RG&&(J===i.FLOAT&&(ee=i.RG32F),J===i.HALF_FLOAT&&(ee=i.RG16F),J===i.UNSIGNED_BYTE&&(ee=i.RG8)),M===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.RG8UI),J===i.UNSIGNED_SHORT&&(ee=i.RG16UI),J===i.UNSIGNED_INT&&(ee=i.RG32UI),J===i.BYTE&&(ee=i.RG8I),J===i.SHORT&&(ee=i.RG16I),J===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),J===i.UNSIGNED_INT&&(ee=i.RGB32UI),J===i.BYTE&&(ee=i.RGB8I),J===i.SHORT&&(ee=i.RGB16I),J===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),J===i.UNSIGNED_INT&&(ee=i.RGBA32UI),J===i.BYTE&&(ee=i.RGBA8I),J===i.SHORT&&(ee=i.RGBA16I),J===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),M===i.RGBA){let _e=K?Zs:mt.getTransfer(H);J===i.FLOAT&&(ee=i.RGBA32F),J===i.HALF_FLOAT&&(ee=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ee=_e===Mt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(L,M){let J;return L?M===null||M===Ai||M===As?J=i.DEPTH24_STENCIL8:M===Jn?J=i.DEPTH32F_STENCIL8:M===Ts&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===As?J=i.DEPTH_COMPONENT24:M===Jn?J=i.DEPTH_COMPONENT32F:M===Ts&&(J=i.DEPTH_COMPONENT16),J}function w(L,M){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tn&&L.minFilter!==Bn?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function A(L){let M=L.target;M.removeEventListener("dispose",A),D(M),M.isVideoTexture&&h.delete(M)}function R(L){let M=L.target;M.removeEventListener("dispose",R),b(M)}function D(L){let M=n.get(L);if(M.__webglInit===void 0)return;let J=L.source,H=p.get(J);if(H){let K=H[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(L),Object.keys(H).length===0&&p.delete(J)}n.remove(L)}function S(L){let M=n.get(L);i.deleteTexture(M.__webglTexture);let J=L.source,H=p.get(J);delete H[M.__cacheKey],o.memory.textures--}function b(L){let M=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(M.__webglFramebuffer[H]))for(let K=0;K<M.__webglFramebuffer[H].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[H][K]);else i.deleteFramebuffer(M.__webglFramebuffer[H]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[H])}else{if(Array.isArray(M.__webglFramebuffer))for(let H=0;H<M.__webglFramebuffer.length;H++)i.deleteFramebuffer(M.__webglFramebuffer[H]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let H=0;H<M.__webglColorRenderbuffer.length;H++)M.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[H]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let J=L.textures;for(let H=0,K=J.length;H<K;H++){let ee=n.get(J[H]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(J[H])}n.remove(L)}let E=0;function U(){E=0}function B(){let L=E;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),E+=1,L}function O(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function k(L,M){let J=n.get(L);if(L.isVideoTexture&&Ie(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let H=L.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(J,L,M);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+M)}function q(L,M){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){W(J,L,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+M)}function V(L,M){let J=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){W(J,L,M);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+M)}function F(L,M){let J=n.get(L);if(L.version>0&&J.__version!==L.version){Z(J,L,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+M)}let C={[Kr]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[jr]:i.MIRRORED_REPEAT},I={[Tn]:i.NEAREST,[lh]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[Bn]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},G={[fh]:i.NEVER,[yh]:i.ALWAYS,[ph]:i.LESS,[bl]:i.LEQUAL,[mh]:i.EQUAL,[xh]:i.GEQUAL,[gh]:i.GREATER,[vh]:i.NOTEQUAL};function Y(L,M){if(M.type===Jn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Bn||M.magFilter===Ra||M.magFilter===ur||M.magFilter===Ei||M.minFilter===Bn||M.minFilter===Ra||M.minFilter===ur||M.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,C[M.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,C[M.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,C[M.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,I[M.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,I[M.minFilter]),M.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,G[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Tn||M.minFilter!==ur&&M.minFilter!==Ei||M.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function se(L,M){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",A));let H=M.source,K=p.get(H);K===void 0&&(K={},p.set(H,K));let ee=O(M);if(ee!==L.__cacheKey){K[ee]===void 0&&(K[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),K[ee].usedTimes++;let _e=K[L.__cacheKey];_e!==void 0&&(K[L.__cacheKey].usedTimes--,_e.usedTimes===0&&S(M)),L.__cacheKey=ee,L.__webglTexture=K[ee].texture}return J}function oe(L,M,J){return Math.floor(Math.floor(L/J)/M)}function ae(L,M,J,H){let ee=L.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,J,H,M.data);else{ee.sort((de,me)=>de.start-me.start);let _e=0;for(let de=1;de<ee.length;de++){let me=ee[_e],Ge=ee[de],Re=me.start+me.count,be=oe(Ge.start,M.width,4),ke=oe(me.start,M.width,4);Ge.start<=Re+1&&be===ke&&oe(Ge.start+Ge.count-1,M.width,4)===be?me.count=Math.max(me.count,Ge.start+Ge.count-me.start):(++_e,ee[_e]=Ge)}ee.length=_e+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let de=0,me=ee.length;de<me;de++){let Ge=ee[de],Re=Math.floor(Ge.start/4),be=Math.ceil(Ge.count/4),ke=Re%M.width,z=Math.floor(Re/M.width),ve=be,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,ke,z,ve,ye,J,H,M.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function W(L,M,J){let H=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(H=i.TEXTURE_3D);let K=se(L,M),ee=M.source;t.bindTexture(H,L.__webglTexture,i.TEXTURE0+J);let _e=n.get(ee);if(ee.version!==_e.__version||K===!0){t.activeTexture(i.TEXTURE0+J);let le=mt.getPrimaries(mt.workingColorSpace),Ee=M.colorSpace===li?null:mt.getPrimaries(M.colorSpace),pe=M.colorSpace===li||le===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let de=v(M.image,!1,s.maxTextureSize);de=Le(M,de);let me=r.convert(M.format,M.colorSpace),Ge=r.convert(M.type),Re=x(M.internalFormat,me,Ge,M.colorSpace,M.isVideoTexture);Y(H,M);let be,ke=M.mipmaps,z=M.isVideoTexture!==!0,ve=_e.__version===void 0||K===!0,ye=ee.dataReady,we=w(M,de);if(M.isDepthTexture)Re=y(M.format===Cs,M.type),ve&&(z?t.texStorage2D(i.TEXTURE_2D,1,Re,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Re,de.width,de.height,0,me,Ge,null));else if(M.isDataTexture)if(ke.length>0){z&&ve&&t.texStorage2D(i.TEXTURE_2D,we,Re,ke[0].width,ke[0].height);for(let ge=0,re=ke.length;ge<re;ge++)be=ke[ge],z?ye&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,be.width,be.height,me,Ge,be.data):t.texImage2D(i.TEXTURE_2D,ge,Re,be.width,be.height,0,me,Ge,be.data);M.generateMipmaps=!1}else z?(ve&&t.texStorage2D(i.TEXTURE_2D,we,Re,de.width,de.height),ye&&ae(M,de,me,Ge)):t.texImage2D(i.TEXTURE_2D,0,Re,de.width,de.height,0,me,Ge,de.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){z&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Re,ke[0].width,ke[0].height,de.depth);for(let ge=0,re=ke.length;ge<re;ge++)if(be=ke[ge],M.format!==Pn)if(me!==null)if(z){if(ye)if(M.layerUpdates.size>0){let De=Rl(be.width,be.height,M.format,M.type);for(let We of M.layerUpdates){let je=be.data.subarray(We*De/be.data.BYTES_PER_ELEMENT,(We+1)*De/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,We,be.width,be.height,1,me,je)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,be.width,be.height,de.depth,me,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Re,be.width,be.height,de.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,be.width,be.height,de.depth,me,Ge,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Re,be.width,be.height,de.depth,0,me,Ge,be.data)}else{z&&ve&&t.texStorage2D(i.TEXTURE_2D,we,Re,ke[0].width,ke[0].height);for(let ge=0,re=ke.length;ge<re;ge++)be=ke[ge],M.format!==Pn?me!==null?z?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,be.width,be.height,me,be.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Re,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ye&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,be.width,be.height,me,Ge,be.data):t.texImage2D(i.TEXTURE_2D,ge,Re,be.width,be.height,0,me,Ge,be.data)}else if(M.isDataArrayTexture)if(z){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,Re,de.width,de.height,de.depth),ye)if(M.layerUpdates.size>0){let ge=Rl(de.width,de.height,M.format,M.type);for(let re of M.layerUpdates){let De=de.data.subarray(re*ge/de.data.BYTES_PER_ELEMENT,(re+1)*ge/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,me,Ge,De)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,me,Ge,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,de.width,de.height,de.depth,0,me,Ge,de.data);else if(M.isData3DTexture)z?(ve&&t.texStorage3D(i.TEXTURE_3D,we,Re,de.width,de.height,de.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,me,Ge,de.data)):t.texImage3D(i.TEXTURE_3D,0,Re,de.width,de.height,de.depth,0,me,Ge,de.data);else if(M.isFramebufferTexture){if(ve)if(z)t.texStorage2D(i.TEXTURE_2D,we,Re,de.width,de.height);else{let ge=de.width,re=de.height;for(let De=0;De<we;De++)t.texImage2D(i.TEXTURE_2D,De,Re,ge,re,0,me,Ge,null),ge>>=1,re>>=1}}else if(ke.length>0){if(z&&ve){let ge=Ve(ke[0]);t.texStorage2D(i.TEXTURE_2D,we,Re,ge.width,ge.height)}for(let ge=0,re=ke.length;ge<re;ge++)be=ke[ge],z?ye&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,me,Ge,be):t.texImage2D(i.TEXTURE_2D,ge,Re,me,Ge,be);M.generateMipmaps=!1}else if(z){if(ve){let ge=Ve(de);t.texStorage2D(i.TEXTURE_2D,we,Re,ge.width,ge.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ge,de)}else t.texImage2D(i.TEXTURE_2D,0,Re,me,Ge,de);g(M)&&u(H),_e.__version=ee.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Z(L,M,J){if(M.image.length!==6)return;let H=se(L,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+J);let ee=n.get(K);if(K.version!==ee.__version||H===!0){t.activeTexture(i.TEXTURE0+J);let _e=mt.getPrimaries(mt.workingColorSpace),le=M.colorSpace===li?null:mt.getPrimaries(M.colorSpace),Ee=M.colorSpace===li||_e===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let pe=M.isCompressedTexture||M.image[0].isCompressedTexture,de=M.image[0]&&M.image[0].isDataTexture,me=[];for(let re=0;re<6;re++)!pe&&!de?me[re]=v(M.image[re],!0,s.maxCubemapSize):me[re]=de?M.image[re].image:M.image[re],me[re]=Le(M,me[re]);let Ge=me[0],Re=r.convert(M.format,M.colorSpace),be=r.convert(M.type),ke=x(M.internalFormat,Re,be,M.colorSpace),z=M.isVideoTexture!==!0,ve=ee.__version===void 0||H===!0,ye=K.dataReady,we=w(M,Ge);Y(i.TEXTURE_CUBE_MAP,M);let ge;if(pe){z&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ke,Ge.width,Ge.height);for(let re=0;re<6;re++){ge=me[re].mipmaps;for(let De=0;De<ge.length;De++){let We=ge[De];M.format!==Pn?Re!==null?z?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,We.width,We.height,Re,We.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,ke,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,We.width,We.height,Re,be,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,ke,We.width,We.height,0,Re,be,We.data)}}}else{if(ge=M.mipmaps,z&&ve){ge.length>0&&we++;let re=Ve(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,ke,re.width,re.height)}for(let re=0;re<6;re++)if(de){z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,me[re].width,me[re].height,Re,be,me[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ke,me[re].width,me[re].height,0,Re,be,me[re].data);for(let De=0;De<ge.length;De++){let je=ge[De].image[re].image;z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,je.width,je.height,Re,be,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,ke,je.width,je.height,0,Re,be,je.data)}}else{z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Re,be,me[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ke,Re,be,me[re]);for(let De=0;De<ge.length;De++){let We=ge[De];z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,Re,be,We.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,ke,Re,be,We.image[re])}}}g(M)&&u(i.TEXTURE_CUBE_MAP),ee.__version=K.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function ie(L,M,J,H,K,ee){let _e=r.convert(J.format,J.colorSpace),le=r.convert(J.type),Ee=x(J.internalFormat,_e,le,J.colorSpace),pe=n.get(M),de=n.get(J);if(de.__renderTarget=M,!pe.__hasExternalTextures){let me=Math.max(1,M.width>>ee),Ge=Math.max(1,M.height>>ee);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ee,Ee,me,Ge,M.depth,0,_e,le,null):t.texImage2D(K,ee,Ee,me,Ge,0,_e,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,K,de.__webglTexture,0,Ye(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,K,de.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(L,M,J){if(i.bindRenderbuffer(i.RENDERBUFFER,L),M.depthBuffer){let H=M.depthTexture,K=H&&H.isDepthTexture?H.type:null,ee=y(M.stencilBuffer,K),_e=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=Ye(M);Ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,ee,M.width,M.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ee,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,L)}else{let H=M.textures;for(let K=0;K<H.length;K++){let ee=H[K],_e=r.convert(ee.format,ee.colorSpace),le=r.convert(ee.type),Ee=x(ee.internalFormat,_e,le,ee.colorSpace),pe=Ye(M);J&&Ue(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Ee,M.width,M.height):Ue(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Ee,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(L,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(M.depthTexture);H.__renderTarget=M,(!H.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),k(M.depthTexture,0);let K=H.__webglTexture,ee=Ye(M);if(M.depthTexture.format===xs)Ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===Cs)Ue(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function He(L){let M=n.get(L),J=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let H=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),H){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,H.removeEventListener("dispose",K)};H.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=H}if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let H=L.texture.mipmaps;H&&H.length>0?xe(M.__webglFramebuffer[0],L):xe(M.__webglFramebuffer,L)}else if(J){M.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[H]),M.__webglDepthbuffer[H]===void 0)M.__webglDepthbuffer[H]=i.createRenderbuffer(),ue(M.__webglDepthbuffer[H],L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ee)}}else{let H=L.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ue(M.__webglDepthbuffer,L,!1);else{let K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(L,M,J){let H=n.get(L);M!==void 0&&ie(H.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&He(L)}function P(L){let M=L.texture,J=n.get(L),H=n.get(M);L.addEventListener("dispose",R);let K=L.textures,ee=L.isWebGLCubeRenderTarget===!0,_e=K.length>1;if(_e||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=M.version,o.memory.textures++),ee){J.__webglFramebuffer=[];for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0){J.__webglFramebuffer[le]=[];for(let Ee=0;Ee<M.mipmaps.length;Ee++)J.__webglFramebuffer[le][Ee]=i.createFramebuffer()}else J.__webglFramebuffer[le]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){J.__webglFramebuffer=[];for(let le=0;le<M.mipmaps.length;le++)J.__webglFramebuffer[le]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(_e)for(let le=0,Ee=K.length;le<Ee;le++){let pe=n.get(K[le]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Ue(L)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let le=0;le<K.length;le++){let Ee=K[le];J.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[le]);let pe=r.convert(Ee.format,Ee.colorSpace),de=r.convert(Ee.type),me=x(Ee.internalFormat,pe,de,Ee.colorSpace,L.isXRRenderTarget===!0),Ge=Ye(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,me,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,J.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),Y(i.TEXTURE_CUBE_MAP,M);for(let le=0;le<6;le++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)ie(J.__webglFramebuffer[le][Ee],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ee);else ie(J.__webglFramebuffer[le],L,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);g(M)&&u(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let le=0,Ee=K.length;le<Ee;le++){let pe=K[le],de=n.get(pe),me=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(me=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,de.__webglTexture),Y(me,pe),ie(J.__webglFramebuffer,L,pe,i.COLOR_ATTACHMENT0+le,me,0),g(pe)&&u(me)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,H.__webglTexture),Y(le,M),M.mipmaps&&M.mipmaps.length>0)for(let Ee=0;Ee<M.mipmaps.length;Ee++)ie(J.__webglFramebuffer[Ee],L,M,i.COLOR_ATTACHMENT0,le,Ee);else ie(J.__webglFramebuffer,L,M,i.COLOR_ATTACHMENT0,le,0);g(M)&&u(le),t.unbindTexture()}L.depthBuffer&&He(L)}function Te(L){let M=L.textures;for(let J=0,H=M.length;J<H;J++){let K=M[J];if(g(K)){let ee=_(L),_e=n.get(K).__webglTexture;t.bindTexture(ee,_e),u(ee),t.unbindTexture()}}}let ce=[],Ce=[];function fe(L){if(L.samples>0){if(Ue(L)===!1){let M=L.textures,J=L.width,H=L.height,K=i.COLOR_BUFFER_BIT,ee=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(L),le=M.length>1;if(le)for(let pe=0;pe<M.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let Ee=L.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let pe=0;pe<M.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let de=n.get(M[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,J,H,0,0,J,H,K,i.NEAREST),c===!0&&(ce.length=0,Ce.length=0,ce.push(i.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ce.push(ee),Ce.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<M.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[pe]);let de=n.get(M[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let M=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ye(L){return Math.min(s.maxSamples,L.samples)}function Ue(L){let M=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ie(L){let M=o.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function Le(L,M){let J=L.colorSpace,H=L.format,K=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==zi&&J!==li&&(mt.getTransfer(J)===Mt?(H!==Pn||K!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),M}function Ve(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=q,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=Ae,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ue}function sg(i,e){function t(n,s=li){let r,o=mt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Ia)return i.UNSIGNED_SHORT_4_4_4_4;if(n===La)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pl)return i.BYTE;if(n===ml)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===Pa)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===xl)return i.ALPHA;if(n===yl)return i.RGB;if(n===Pn)return i.RGBA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===_l)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===Ml)return i.RG;if(n===Ua)return i.RG_INTEGER;if(n===Na)return i.RGBA_INTEGER;if(n===fr||n===pr||n===mr||n===gr)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fa||n===ka||n===Oa||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===Va||n===Ha)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===za||n===Va)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===eo||n===to||n===no)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ga)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ya)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Za)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$a)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Qa)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eo)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===to)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===no)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===io||n===so||n===ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===io)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ao)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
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

}`,Hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ot({vertexShader:rg,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,p=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new Hl,u={},_=t.getContextAttributes(),x=null,y=null,w=[],A=[],R=new ct,D=null,S=new nn;S.viewport=new ht;let b=new nn;b.viewport=new ht;let E=[S,b],U=new ya,B=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=w[W];return Z===void 0&&(Z=new Ss,w[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=w[W];return Z===void 0&&(Z=new Ss,w[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=w[W];return Z===void 0&&(Z=new Ss,w[W]=Z),Z.getHandSpace()};function k(W){let Z=A.indexOf(W.inputSource);if(Z===-1)return;let ie=w[Z];ie!==void 0&&(ie.update(W.inputSource,W.frame,l||o),ie.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",V);for(let W=0;W<w.length;W++){let Z=A[W];Z!==null&&(A[W]=null,w[W].disconnect(Z))}B=null,O=null,g.reset();for(let W in u)delete u[W];e.setRenderTarget(x),f=null,p=null,d=null,s=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",q),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ue=null,xe=null;_.depth&&(xe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?Cs:xs,ue=_.stencil?As:Ai);let He={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(He),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new rn(p.textureWidth,p.textureHeight,{format:Pn,type:Rn,depthTexture:new Hi(p.textureWidth,p.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(W){for(let Z=0;Z<W.removed.length;Z++){let ie=W.removed[Z],ue=A.indexOf(ie);ue>=0&&(A[ue]=null,w[ue].disconnect(ie))}for(let Z=0;Z<W.added.length;Z++){let ie=W.added[Z],ue=A.indexOf(ie);if(ue===-1){for(let He=0;He<w.length;He++)if(He>=A.length){A.push(ie),ue=He;break}else if(A[He]===null){A[He]=ie,ue=He;break}if(ue===-1)break}let xe=w[ue];xe&&xe.connect(ie)}}let F=new ne,C=new ne;function I(W,Z,ie){F.setFromMatrixPosition(Z.matrixWorld),C.setFromMatrixPosition(ie.matrixWorld);let ue=F.distanceTo(C),xe=Z.projectionMatrix.elements,He=ie.projectionMatrix.elements,Ae=xe[14]/(xe[10]-1),P=xe[14]/(xe[10]+1),Te=(xe[9]+1)/xe[5],ce=(xe[9]-1)/xe[5],Ce=(xe[8]-1)/xe[0],fe=(He[8]+1)/He[0],Ye=Ae*Ce,Ue=Ae*fe,Ie=ue/(-Ce+fe),Le=Ie*-Ce;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Le),W.translateZ(Ie),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),xe[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ve=Ae+Ie,L=P+Ie,M=Ye-Le,J=Ue+(ue-Le),H=Te*P/L*Ve,K=ce*P/L*Ve;W.projectionMatrix.makePerspective(M,J,H,K,Ve,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function G(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,ie=W.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ie=g.depthFar)),U.near=b.near=S.near=Z,U.far=b.far=S.far=ie,(B!==U.near||O!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,O=U.far),U.layers.mask=W.layers.mask|6,S.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;let ue=W.parent,xe=U.cameras;G(U,ue);for(let He=0;He<xe.length;He++)G(xe[He],ue);xe.length===2?I(U,S,b):U.projectionMatrix.copy(S.projectionMatrix),Y(W,U,ue)};function Y(W,Z,ie){ie===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(ie.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ea*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(W){c=W,p!==null&&(p.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(W){return u[W]};let se=null;function oe(W,Z){if(h=Z.getViewerPose(l||o),m=Z,h!==null){let ie=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ue=!1;ie.length!==U.cameras.length&&(U.cameras.length=0,ue=!0);for(let P=0;P<ie.length;P++){let Te=ie[P],ce=null;if(f!==null)ce=f.getViewport(Te);else{let fe=d.getViewSubImage(p,Te);ce=fe.viewport,P===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let Ce=E[P];Ce===void 0&&(Ce=new nn,Ce.layers.enable(P),Ce.viewport=new ht,E[P]=Ce),Ce.matrix.fromArray(Te.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Te.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(ce.x,ce.y,ce.width,ce.height),P===0&&(U.matrix.copy(Ce.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ue===!0&&U.cameras.push(Ce)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let P=d.getDepthInformation(ie[0]);P&&P.isValid&&P.texture&&g.init(P,s.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let P=0;P<ie.length;P++){let Te=ie[P].camera;if(Te){let ce=u[Te];ce||(ce=new rr,u[Te]=ce);let Ce=d.getCameraImage(Te);ce.sourceTexture=Ce}}}}for(let ie=0;ie<w.length;ie++){let ue=A[ie],xe=w[ie];ue!==null&&xe!==void 0&&xe.update(ue,Z,l||o)}se&&se(W,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let ae=new Zh;ae.setAnimationLoop(oe),this.setAnimationLoop=function(W){se=W},this.dispose=function(){}}},$i=new An,og=new Nt;function lg(i,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Tl(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,_,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),d(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),p(g,u),u.isMeshPhysicalMaterial&&f(g,u,y)):u.isMeshMatcapMaterial?(r(g,u),m(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),v(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,_,x):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Zt&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Zt&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let _=e.get(u),x=_.envMap,y=_.envMapRotation;x&&(g.envMap.value=x,$i.copy(y),$i.x*=-1,$i.y*=-1,$i.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),g.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler($i)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,_,x){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*_,g.scale.value=x*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function f(g,u,_){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Zt&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,u){u.matcap&&(g.matcap.value=u.matcap)}function v(g,u){let _=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let y=x.program;n.uniformBlockBinding(_,y)}function l(_,x){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let w=x.program;n.updateUBOMapping(_,w);let A=e.render.frame;r[_.id]!==A&&(p(_),r[_.id]=A)}function h(_){let x=d();_.__bindingPointIndex=x;let y=i.createBuffer(),w=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let x=s[_.id],y=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let A=0,R=y.length;A<R;A++){let D=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,b=D.length;S<b;S++){let E=D[S];if(f(E,A,S,w)===!0){let U=E.__offset,B=Array.isArray(E.value)?E.value:[E.value],O=0;for(let k=0;k<B.length;k++){let q=B[k],V=v(q);typeof q=="number"||typeof q=="boolean"?(E.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,U+O,E.__data)):q.isMatrix3?(E.__data[0]=q.elements[0],E.__data[1]=q.elements[1],E.__data[2]=q.elements[2],E.__data[3]=0,E.__data[4]=q.elements[3],E.__data[5]=q.elements[4],E.__data[6]=q.elements[5],E.__data[7]=0,E.__data[8]=q.elements[6],E.__data[9]=q.elements[7],E.__data[10]=q.elements[8],E.__data[11]=0):(q.toArray(E.__data,O),O+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,x,y,w){let A=_.value,R=x+"_"+y;if(w[R]===void 0)return typeof A=="number"||typeof A=="boolean"?w[R]=A:w[R]=A.clone(),!0;{let D=w[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return w[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function m(_){let x=_.uniforms,y=0,w=16;for(let R=0,D=x.length;R<D;R++){let S=Array.isArray(x[R])?x[R]:[x[R]];for(let b=0,E=S.length;b<E;b++){let U=S[b],B=Array.isArray(U.value)?U.value:[U.value];for(let O=0,k=B.length;O<k;O++){let q=B[O],V=v(q),F=y%w,C=F%V.boundary,I=F+C;y+=C,I!==0&&w-I<V.storage&&(y+=w-I),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=V.storage}}}let A=y%w;return A>0&&(y+=w-A),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){let x=_.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function u(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Ls=class{constructor(e={}){let{canvas:t=_h(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,u=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=xn;let A=0,R=0,D=null,S=-1,b=null,E=new ht,U=new ht,B=null,O=new gt(0),k=0,q=t.width,V=t.height,F=1,C=null,I=null,G=new ht(0,0,q,V),Y=new ht(0,0,q,V),se=!1,oe=new ir,ae=!1,W=!1,Z=new Nt,ie=new ne,ue=new ht,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ae(){return D===null?F:1}let P=n;function Te(T,X){return t.getContext(T,X)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){let X="webgl2";if(P=Te(X,T),P===null)throw Te(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ce,Ce,fe,Ye,Ue,Ie,Le,Ve,L,M,J,H,K,ee,_e,le,Ee,pe,de,me,Ge,Re,be,ke;function z(){ce=new Am(P),ce.init(),Re=new sg(P,ce),Ce=new _m(P,ce,e,Re),fe=new ng(P,ce),Ce.reversedDepthBuffer&&p&&fe.buffers.depth.setReversed(!0),Ye=new Pm(P),Ue=new G0,Ie=new ig(P,ce,fe,Ue,Ce,Re,Ye),Le=new bm(y),Ve=new Em(y),L=new Nd(P),be=new xm(P,L),M=new Cm(P,L,Ye,be),J=new Lm(P,M,L,Ye),de=new Im(P,Ce,Ie),le=new Mm(Ue),H=new H0(y,Le,Ve,ce,Ce,be,le),K=new lg(y,Ue),ee=new X0,_e=new K0(ce),pe=new vm(y,Le,Ve,fe,J,f,c),Ee=new eg(y,J,Ce),ke=new cg(P,Ye,Ce,fe),me=new ym(P,ce,Ye),Ge=new Rm(P,ce,Ye),Ye.programs=H.programs,y.capabilities=Ce,y.extensions=ce,y.properties=Ue,y.renderLists=ee,y.shadowMap=Ee,y.state=fe,y.info=Ye}z();let ve=new Gl(y,P);this.xr=ve,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ce.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ce.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(q,V,!1))},this.getSize=function(T){return T.set(q,V)},this.setSize=function(T,X,j=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,V=X,t.width=Math.floor(T*F),t.height=Math.floor(X*F),j===!0&&(t.style.width=T+"px",t.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(q*F,V*F).floor()},this.setDrawingBufferSize=function(T,X,j){q=T,V=X,F=j,t.width=Math.floor(T*j),t.height=Math.floor(X*j),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(G)},this.setViewport=function(T,X,j,Q){T.isVector4?G.set(T.x,T.y,T.z,T.w):G.set(T,X,j,Q),fe.viewport(E.copy(G).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(Y)},this.setScissor=function(T,X,j,Q){T.isVector4?Y.set(T.x,T.y,T.z,T.w):Y.set(T,X,j,Q),fe.scissor(U.copy(Y).multiplyScalar(F).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(T){fe.setScissorTest(se=T)},this.setOpaqueSort=function(T){C=T},this.setTransparentSort=function(T){I=T},this.getClearColor=function(T){return T.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(T=!0,X=!0,j=!0){let Q=0;if(T){let $=!1;if(D!==null){let Se=D.texture.format;$=Se===Na||Se===Ua||Se===Da}if($){let Se=D.texture.type,Ne=Se===Rn||Se===Ai||Se===Ts||Se===As||Se===Ia||Se===La,Xe=pe.getClearColor(),Be=pe.getClearAlpha(),Ze=Xe.r,Me=Xe.g,ze=Xe.b;Ne?(m[0]=Ze,m[1]=Me,m[2]=ze,m[3]=Be,P.clearBufferuiv(P.COLOR,0,m)):(v[0]=Ze,v[1]=Me,v[2]=ze,v[3]=Be,P.clearBufferiv(P.COLOR,0,v))}else Q|=P.COLOR_BUFFER_BIT}X&&(Q|=P.DEPTH_BUFFER_BIT),j&&(Q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),pe.dispose(),ee.dispose(),_e.dispose(),Ue.dispose(),Le.dispose(),Ve.dispose(),J.dispose(),be.dispose(),ke.dispose(),H.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",$e),ve.removeEventListener("sessionend",Dt),ft.stop()};function ye(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=Ye.autoReset,X=Ee.enabled,j=Ee.autoUpdate,Q=Ee.needsUpdate,$=Ee.type;z(),Ye.autoReset=T,Ee.enabled=X,Ee.autoUpdate=j,Ee.needsUpdate=Q,Ee.type=$}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function re(T){let X=T.target;X.removeEventListener("dispose",re),De(X)}function De(T){We(T),Ue.remove(T)}function We(T){let X=Ue.get(T).programs;X!==void 0&&(X.forEach(function(j){H.releaseProgram(j)}),T.isShaderMaterial&&H.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,j,Q,$,Se){X===null&&(X=xe);let Ne=$.isMesh&&$.matrixWorld.determinant()<0,Xe=Xn(T,X,j,Q,$);fe.setMaterial(Q,Ne);let Be=j.index,Ze=1;if(Q.wireframe===!0){if(Be=M.getWireframeAttribute(j),Be===void 0)return;Ze=2}let Me=j.drawRange,ze=j.attributes.position,tt=Me.start*Ze,lt=(Me.start+Me.count)*Ze;Se!==null&&(tt=Math.max(tt,Se.start*Ze),lt=Math.min(lt,(Se.start+Se.count)*Ze)),Be!==null?(tt=Math.max(tt,0),lt=Math.min(lt,Be.count)):ze!=null&&(tt=Math.max(tt,0),lt=Math.min(lt,ze.count));let wt=lt-tt;if(wt<0||wt===1/0)return;be.setup($,Q,Xe,j,Be);let bt,_t=me;if(Be!==null&&(bt=L.get(Be),_t=Ge,_t.setIndex(bt)),$.isMesh)Q.wireframe===!0?(fe.setLineWidth(Q.wireframeLinewidth*Ae()),_t.setMode(P.LINES)):_t.setMode(P.TRIANGLES);else if($.isLine){let Je=Q.linewidth;Je===void 0&&(Je=1),fe.setLineWidth(Je*Ae()),$.isLineSegments?_t.setMode(P.LINES):$.isLineLoop?_t.setMode(P.LINE_LOOP):_t.setMode(P.LINE_STRIP)}else $.isPoints?_t.setMode(P.POINTS):$.isSprite&&_t.setMode(P.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))_t.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Je=$._multiDrawStarts,Et=$._multiDrawCounts,pt=$._multiDrawCount,qt=Be?L.get(Be).bytesPerElement:1,ui=Ue.get(Q).currentProgram.getUniforms();for(let cn=0;cn<pt;cn++)ui.setValue(P,"_gl_DrawID",cn),_t.render(Je[cn]/qt,Et[cn])}else if($.isInstancedMesh)_t.renderInstances(tt,wt,$.count);else if(j.isInstancedBufferGeometry){let Je=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Et=Math.min(j.instanceCount,Je);_t.renderInstances(tt,wt,Et)}else _t.render(tt,wt)};function je(T,X,j){T.transparent===!0&&T.side===Lt&&T.forceSinglePass===!1?(T.side=Zt,T.needsUpdate=!0,Gt(T,X,j),T.side=On,T.needsUpdate=!0,Gt(T,X,j),T.side=Lt):Gt(T,X,j)}this.compile=function(T,X,j=null){j===null&&(j=T),u=_e.get(j),u.init(X),x.push(u),j.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),T!==j&&T.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(u.pushLight($),$.castShadow&&u.pushShadow($))}),u.setupLights();let Q=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Se=$.material;if(Se)if(Array.isArray(Se))for(let Ne=0;Ne<Se.length;Ne++){let Xe=Se[Ne];je(Xe,j,$),Q.add(Xe)}else je(Se,j,$),Q.add(Se)}),u=x.pop(),Q},this.compileAsync=function(T,X,j=null){let Q=this.compile(T,X,j);return new Promise($=>{function Se(){if(Q.forEach(function(Ne){Ue.get(Ne).currentProgram.isReady()&&Q.delete(Ne)}),Q.size===0){$(T);return}setTimeout(Se,10)}ce.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Ke=null;function dt(T){Ke&&Ke(T)}function $e(){ft.stop()}function Dt(){ft.start()}let ft=new Zh;ft.setAnimationLoop(dt),typeof self<"u"&&ft.setContext(self),this.setAnimationLoop=function(T){Ke=T,ve.setAnimationLoop(T),T===null?ft.stop():ft.start()},ve.addEventListener("sessionstart",$e),ve.addEventListener("sessionend",Dt),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(X),X=ve.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,X,D),u=_e.get(T,x.length),u.init(X),x.push(u),Z.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),oe.setFromProjectionMatrix(Z,kn,X.reversedDepth),W=this.localClippingEnabled,ae=le.init(this.clippingPlanes,W),g=ee.get(T,_.length),g.init(),_.push(g),ve.enabled===!0&&ve.isPresenting===!0){let Se=y.xr.getDepthSensingMesh();Se!==null&&xt(Se,X,-1/0,y.sortObjects)}xt(T,X,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(C,I),He=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,He&&pe.addToRenderList(g,T),this.info.render.frame++,ae===!0&&le.beginShadows();let j=u.state.shadowsArray;Ee.render(j,T,X),ae===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,$=g.transmissive;if(u.setupLights(),X.isArrayCamera){let Se=X.cameras;if($.length>0)for(let Ne=0,Xe=Se.length;Ne<Xe;Ne++){let Be=Se[Ne];yt(Q,$,T,Be)}He&&pe.render(T);for(let Ne=0,Xe=Se.length;Ne<Xe;Ne++){let Be=Se[Ne];Ft(g,T,Be,Be.viewport)}}else $.length>0&&yt(Q,$,T,X),He&&pe.render(T),Ft(g,T,X);D!==null&&R===0&&(Ie.updateMultisampleRenderTarget(D),Ie.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(y,T,X),be.resetDefaultState(),S=-1,b=null,x.pop(),x.length>0?(u=x[x.length-1],ae===!0&&le.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function xt(T,X,j,Q){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||oe.intersectsSprite(T)){Q&&ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Z);let Ne=J.update(T),Xe=T.material;Xe.visible&&g.push(T,Ne,Xe,j,ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||oe.intersectsObject(T))){let Ne=J.update(T),Xe=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ue.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ue.copy(Ne.boundingSphere.center)),ue.applyMatrix4(T.matrixWorld).applyMatrix4(Z)),Array.isArray(Xe)){let Be=Ne.groups;for(let Ze=0,Me=Be.length;Ze<Me;Ze++){let ze=Be[Ze],tt=Xe[ze.materialIndex];tt&&tt.visible&&g.push(T,Ne,tt,j,ue.z,ze)}}else Xe.visible&&g.push(T,Ne,Xe,j,ue.z,null)}}let Se=T.children;for(let Ne=0,Xe=Se.length;Ne<Xe;Ne++)xt(Se[Ne],X,j,Q)}function Ft(T,X,j,Q){let $=T.opaque,Se=T.transmissive,Ne=T.transparent;u.setupLightsView(j),ae===!0&&le.setGlobalState(y.clippingPlanes,j),Q&&fe.viewport(E.copy(Q)),$.length>0&&St($,X,j),Se.length>0&&St(Se,X,j),Ne.length>0&&St(Ne,X,j),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function yt(T,X,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Q.id]===void 0&&(u.state.transmissionRenderTarget[Q.id]=new rn(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Es:Rn,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let Se=u.state.transmissionRenderTarget[Q.id],Ne=Q.viewport||E;Se.setSize(Ne.z*y.transmissionResolutionScale,Ne.w*y.transmissionResolutionScale);let Xe=y.getRenderTarget(),Be=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(Se),y.getClearColor(O),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),He&&pe.render(j);let Me=y.toneMapping;y.toneMapping=oi;let ze=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),u.setupLightsView(Q),ae===!0&&le.setGlobalState(y.clippingPlanes,Q),St(T,j,Q),Ie.updateMultisampleRenderTarget(Se),Ie.updateRenderTargetMipmap(Se),ce.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let lt=0,wt=X.length;lt<wt;lt++){let bt=X[lt],_t=bt.object,Je=bt.geometry,Et=bt.material,pt=bt.group;if(Et.side===Lt&&_t.layers.test(Q.layers)){let qt=Et.side;Et.side=Zt,Et.needsUpdate=!0,Rt(_t,j,Q,Je,Et,pt),Et.side=qt,Et.needsUpdate=!0,tt=!0}}tt===!0&&(Ie.updateMultisampleRenderTarget(Se),Ie.updateRenderTargetMipmap(Se))}y.setRenderTarget(Xe,Be,Ze),y.setClearColor(O,k),ze!==void 0&&(Q.viewport=ze),y.toneMapping=Me}function St(T,X,j){let Q=X.isScene===!0?X.overrideMaterial:null;for(let $=0,Se=T.length;$<Se;$++){let Ne=T[$],Xe=Ne.object,Be=Ne.geometry,Ze=Ne.group,Me=Ne.material;Me.allowOverride===!0&&Q!==null&&(Me=Q),Xe.layers.test(j.layers)&&Rt(Xe,X,j,Be,Me,Ze)}}function Rt(T,X,j,Q,$,Se){T.onBeforeRender(y,X,j,Q,$,Se),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(y,X,j,Q,T,Se),$.transparent===!0&&$.side===Lt&&$.forceSinglePass===!1?($.side=Zt,$.needsUpdate=!0,y.renderBufferDirect(j,X,Q,$,T,Se),$.side=On,$.needsUpdate=!0,y.renderBufferDirect(j,X,Q,$,T,Se),$.side=Lt):y.renderBufferDirect(j,X,Q,$,T,Se),T.onAfterRender(y,X,j,Q,$,Se)}function Gt(T,X,j){X.isScene!==!0&&(X=xe);let Q=Ue.get(T),$=u.state.lights,Se=u.state.shadowsArray,Ne=$.state.version,Xe=H.getParameters(T,$.state,Se,X,j),Be=H.getProgramCacheKey(Xe),Ze=Q.programs;Q.environment=T.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(T.isMeshStandardMaterial?Ve:Le).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,Ze===void 0&&(T.addEventListener("dispose",re),Ze=new Map,Q.programs=Ze);let Me=Ze.get(Be);if(Me!==void 0){if(Q.currentProgram===Me&&Q.lightsStateVersion===Ne)return ln(T,Xe),Me}else Xe.uniforms=H.getUniforms(T),T.onBeforeCompile(Xe,y),Me=H.acquireProgram(Xe,Be),Ze.set(Be,Me),Q.uniforms=Xe.uniforms;let ze=Q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=le.uniform),ln(T,Xe),Q.needsLights=Sn(T),Q.lightsStateVersion=Ne,Q.needsLights&&(ze.ambientLightColor.value=$.state.ambient,ze.lightProbe.value=$.state.probe,ze.directionalLights.value=$.state.directional,ze.directionalLightShadows.value=$.state.directionalShadow,ze.spotLights.value=$.state.spot,ze.spotLightShadows.value=$.state.spotShadow,ze.rectAreaLights.value=$.state.rectArea,ze.ltc_1.value=$.state.rectAreaLTC1,ze.ltc_2.value=$.state.rectAreaLTC2,ze.pointLights.value=$.state.point,ze.pointLightShadows.value=$.state.pointShadow,ze.hemisphereLights.value=$.state.hemi,ze.directionalShadowMap.value=$.state.directionalShadowMap,ze.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ze.spotShadowMap.value=$.state.spotShadowMap,ze.spotLightMatrix.value=$.state.spotLightMatrix,ze.spotLightMap.value=$.state.spotLightMap,ze.pointShadowMap.value=$.state.pointShadowMap,ze.pointShadowMatrix.value=$.state.pointShadowMatrix),Q.currentProgram=Me,Q.uniformsList=null,Me}function bn(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=Is.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function ln(T,X){let j=Ue.get(T);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Xn(T,X,j,Q,$){X.isScene!==!0&&(X=xe),Ie.resetTextureUnits();let Se=X.fog,Ne=Q.isMeshStandardMaterial?X.environment:null,Xe=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:zi,Be=(Q.isMeshStandardMaterial?Ve:Le).get(Q.envMap||Ne),Ze=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Me=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ze=!!j.morphAttributes.position,tt=!!j.morphAttributes.normal,lt=!!j.morphAttributes.color,wt=oi;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(wt=y.toneMapping);let bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_t=bt!==void 0?bt.length:0,Je=Ue.get(Q),Et=u.state.lights;if(ae===!0&&(W===!0||T!==b)){let Yt=T===b&&Q.id===S;le.setState(Q,T,Yt)}let pt=!1;Q.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Et.state.version||Je.outputColorSpace!==Xe||$.isBatchedMesh&&Je.batching===!1||!$.isBatchedMesh&&Je.batching===!0||$.isBatchedMesh&&Je.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Je.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Je.instancing===!1||!$.isInstancedMesh&&Je.instancing===!0||$.isSkinnedMesh&&Je.skinning===!1||!$.isSkinnedMesh&&Je.skinning===!0||$.isInstancedMesh&&Je.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Je.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Je.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Je.instancingMorph===!1&&$.morphTexture!==null||Je.envMap!==Be||Q.fog===!0&&Je.fog!==Se||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==le.numPlanes||Je.numIntersection!==le.numIntersection)||Je.vertexAlphas!==Ze||Je.vertexTangents!==Me||Je.morphTargets!==ze||Je.morphNormals!==tt||Je.morphColors!==lt||Je.toneMapping!==wt||Je.morphTargetsCount!==_t)&&(pt=!0):(pt=!0,Je.__version=Q.version);let qt=Je.currentProgram;pt===!0&&(qt=Gt(Q,X,$));let ui=!1,cn=!1,Ii=!1,Tt=qt.getUniforms(),hn=Je.uniforms;if(fe.useProgram(qt.program)&&(ui=!0,cn=!0,Ii=!0),Q.id!==S&&(S=Q.id,cn=!0),ui||b!==T){fe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Tt.setValue(P,"projectionMatrix",T.projectionMatrix),Tt.setValue(P,"viewMatrix",T.matrixWorldInverse);let Kt=Tt.map.cameraPosition;Kt!==void 0&&Kt.setValue(P,ie.setFromMatrixPosition(T.matrixWorld)),Ce.logarithmicDepthBuffer&&Tt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Tt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,cn=!0,Ii=!0)}if($.isSkinnedMesh){Tt.setOptional(P,$,"bindMatrix"),Tt.setOptional(P,$,"bindMatrixInverse");let Yt=$.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Tt.setValue(P,"boneTexture",Yt.boneTexture,Ie))}$.isBatchedMesh&&(Tt.setOptional(P,$,"batchingTexture"),Tt.setValue(P,"batchingTexture",$._matricesTexture,Ie),Tt.setOptional(P,$,"batchingIdTexture"),Tt.setValue(P,"batchingIdTexture",$._indirectTexture,Ie),Tt.setOptional(P,$,"batchingColorTexture"),$._colorsTexture!==null&&Tt.setValue(P,"batchingColorTexture",$._colorsTexture,Ie));let un=j.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&de.update($,j,qt),(cn||Je.receiveShadow!==$.receiveShadow)&&(Je.receiveShadow=$.receiveShadow,Tt.setValue(P,"receiveShadow",$.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(hn.envMap.value=Be,hn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&X.environment!==null&&(hn.envMapIntensity.value=X.environmentIntensity),cn&&(Tt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Je.needsLights&&pn(hn,Ii),Se&&Q.fog===!0&&K.refreshFogUniforms(hn,Se),K.refreshMaterialUniforms(hn,Q,F,V,u.state.transmissionRenderTarget[T.id]),Is.upload(P,bn(Je),hn,Ie)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Is.upload(P,bn(Je),hn,Ie),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Tt.setValue(P,"center",$.center),Tt.setValue(P,"modelViewMatrix",$.modelViewMatrix),Tt.setValue(P,"normalMatrix",$.normalMatrix),Tt.setValue(P,"modelMatrix",$.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Yt=Q.uniformsGroups;for(let Kt=0,Ns=Yt.length;Kt<Ns;Kt++){let Ln=Yt[Kt];ke.update(Ln,qt),ke.bind(Ln,qt)}}return qt}function pn(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Sn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,X,j){let Q=Ue.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=X,Ue.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,X){let j=Ue.get(T);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0};let N=P.createFramebuffer();this.setRenderTarget=function(T,X=0,j=0){D=T,A=X,R=j;let Q=!0,$=null,Se=!1,Ne=!1;if(T){let Be=Ue.get(T);if(Be.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(P.FRAMEBUFFER,null),Q=!1;else if(Be.__webglFramebuffer===void 0)Ie.setupRenderTarget(T);else if(Be.__hasExternalTextures)Ie.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ze=T.depthTexture;if(Be.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(T.width!==ze.image.width||T.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(T)}}let Ze=T.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ne=!0);let Me=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Me[X])?$=Me[X][j]:$=Me[X],Se=!0):T.samples>0&&Ie.useMultisampledRTT(T)===!1?$=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(Me)?$=Me[j]:$=Me,E.copy(T.viewport),U.copy(T.scissor),B=T.scissorTest}else E.copy(G).multiplyScalar(F).floor(),U.copy(Y).multiplyScalar(F).floor(),B=se;if(j!==0&&($=N),fe.bindFramebuffer(P.FRAMEBUFFER,$)&&Q&&fe.drawBuffers(T,$),fe.viewport(E),fe.scissor(U),fe.setScissorTest(B),Se){let Be=Ue.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+X,Be.__webglTexture,j)}else if(Ne){let Be=X;for(let Ze=0;Ze<T.textures.length;Ze++){let Me=Ue.get(T.textures[Ze]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ze,Me.__webglTexture,j,Be)}}else if(T!==null&&j!==0){let Be=Ue.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Be.__webglTexture,j)}S=-1},this.readRenderTargetPixels=function(T,X,j,Q,$,Se,Ne,Xe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be){fe.bindFramebuffer(P.FRAMEBUFFER,Be);try{let Ze=T.textures[Xe],Me=Ze.format,ze=Ze.type;if(!Ce.textureFormatReadable(Me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-Q&&j>=0&&j<=T.height-$&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xe),P.readPixels(X,j,Q,$,Re.convert(Me),Re.convert(ze),Se))}finally{let Ze=D!==null?Ue.get(D).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(T,X,j,Q,$,Se,Ne,Xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Be=Be[Ne]),Be)if(X>=0&&X<=T.width-Q&&j>=0&&j<=T.height-$){fe.bindFramebuffer(P.FRAMEBUFFER,Be);let Ze=T.textures[Xe],Me=Ze.format,ze=Ze.type;if(!Ce.textureFormatReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.bufferData(P.PIXEL_PACK_BUFFER,Se.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xe),P.readPixels(X,j,Q,$,Re.convert(Me),Re.convert(ze),0);let lt=D!==null?Ue.get(D).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,lt);let wt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Mh(P,wt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,tt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Se),P.deleteBuffer(tt),P.deleteSync(wt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,X=null,j=0){let Q=Math.pow(2,-j),$=Math.floor(T.image.width*Q),Se=Math.floor(T.image.height*Q),Ne=X!==null?X.x:0,Xe=X!==null?X.y:0;Ie.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,j,0,0,Ne,Xe,$,Se),fe.unbindTexture()};let he=P.createFramebuffer(),et=P.createFramebuffer();this.copyTextureToTexture=function(T,X,j=null,Q=null,$=0,Se=null){Se===null&&($!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=$,$=0):Se=0);let Ne,Xe,Be,Ze,Me,ze,tt,lt,wt,bt=T.isCompressedTexture?T.mipmaps[Se]:T.image;if(j!==null)Ne=j.max.x-j.min.x,Xe=j.max.y-j.min.y,Be=j.isBox3?j.max.z-j.min.z:1,Ze=j.min.x,Me=j.min.y,ze=j.isBox3?j.min.z:0;else{let un=Math.pow(2,-$);Ne=Math.floor(bt.width*un),Xe=Math.floor(bt.height*un),T.isDataArrayTexture?Be=bt.depth:T.isData3DTexture?Be=Math.floor(bt.depth*un):Be=1,Ze=0,Me=0,ze=0}Q!==null?(tt=Q.x,lt=Q.y,wt=Q.z):(tt=0,lt=0,wt=0);let _t=Re.convert(X.format),Je=Re.convert(X.type),Et;X.isData3DTexture?(Ie.setTexture3D(X,0),Et=P.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ie.setTexture2DArray(X,0),Et=P.TEXTURE_2D_ARRAY):(Ie.setTexture2D(X,0),Et=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,X.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,X.unpackAlignment);let pt=P.getParameter(P.UNPACK_ROW_LENGTH),qt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ui=P.getParameter(P.UNPACK_SKIP_PIXELS),cn=P.getParameter(P.UNPACK_SKIP_ROWS),Ii=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,bt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,bt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ze),P.pixelStorei(P.UNPACK_SKIP_ROWS,Me),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ze);let Tt=T.isDataArrayTexture||T.isData3DTexture,hn=X.isDataArrayTexture||X.isData3DTexture;if(T.isDepthTexture){let un=Ue.get(T),Yt=Ue.get(X),Kt=Ue.get(un.__renderTarget),Ns=Ue.get(Yt.__renderTarget);fe.bindFramebuffer(P.READ_FRAMEBUFFER,Kt.__webglFramebuffer),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let Ln=0;Ln<Be;Ln++)Tt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,$,ze+Ln),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ue.get(X).__webglTexture,Se,wt+Ln)),P.blitFramebuffer(Ze,Me,Ne,Xe,tt,lt,Ne,Xe,P.DEPTH_BUFFER_BIT,P.NEAREST);fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||Ue.has(T)){let un=Ue.get(T),Yt=Ue.get(X);fe.bindFramebuffer(P.READ_FRAMEBUFFER,he),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,et);for(let Kt=0;Kt<Be;Kt++)Tt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,un.__webglTexture,$,ze+Kt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,un.__webglTexture,$),hn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yt.__webglTexture,Se,wt+Kt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,Se),$!==0?P.blitFramebuffer(Ze,Me,Ne,Xe,tt,lt,Ne,Xe,P.COLOR_BUFFER_BIT,P.NEAREST):hn?P.copyTexSubImage3D(Et,Se,tt,lt,wt+Kt,Ze,Me,Ne,Xe):P.copyTexSubImage2D(Et,Se,tt,lt,Ze,Me,Ne,Xe);fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else hn?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Et,Se,tt,lt,wt,Ne,Xe,Be,_t,Je,bt.data):X.isCompressedArrayTexture?P.compressedTexSubImage3D(Et,Se,tt,lt,wt,Ne,Xe,Be,_t,bt.data):P.texSubImage3D(Et,Se,tt,lt,wt,Ne,Xe,Be,_t,Je,bt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Se,tt,lt,Ne,Xe,_t,Je,bt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Se,tt,lt,bt.width,bt.height,_t,bt.data):P.texSubImage2D(P.TEXTURE_2D,Se,tt,lt,Ne,Xe,_t,Je,bt);P.pixelStorei(P.UNPACK_ROW_LENGTH,pt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ui),P.pixelStorei(P.UNPACK_SKIP_ROWS,cn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ii),Se===0&&X.generateMipmaps&&P.generateMipmap(Et),fe.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&Ie.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ie.setTextureCube(T,0):T.isData3DTexture?Ie.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ie.setTexture2DArray(T,0):Ie.setTexture2D(T,0),fe.unbindTexture()},this.resetState=function(){A=0,R=0,D=null,fe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var{sin:te,cos:Qe,PI:Fe,exp:vt,sqrt:vy}=Math,Xt=Fe*2,st=(...i)=>new ne(...i),qe=(i,e,t)=>i+(e-i)*t,ut=i=>Math.max(0,Math.min(1,i)),Pe=i=>(i=ut(i),i*i*(3-2*i)),Ci=i=>()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,ci=`
uniform float clock;
uniform float deep;
uniform vec3 sun;
float sat(float v){return clamp(v,0.,1.);}
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
vec3 mist(vec3 rd){
 float l=max(dot(rd,normalize(sun-cameraPosition)),0.);
 float h=rd.y+.35-deep*.07;
 vec3 v=mix(vec3(.006,.032,.066),vec3(.012,.153,.213),smoothstep(-.4,.52,h));
 v+=vec3(.024,.225,.257)*pow(sat(h+.17),2.);
 v+=vec3(.066,.295,.387)*pow(l,12.)+vec3(.79,.74,.71)*pow(l,91.);
 return v;
}
vec3 fogColor(vec3 rgb,vec3 p,float d){
 vec3 rd=normalize(p-cameraPosition);
 vec3 a=exp(-max(0.,d-4.)*vec3(.162,.091,.073));
 return mix(mist(rd),rgb,a);
}
`;function Qh(i,e){let t=new or(76,60,32),n=new ot({uniforms:e,side:Zt,depthWrite:!1,vertexShader:`
 varying vec3 P;
 void main(){P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:ci+`
 varying vec3 P;
 float ridges(vec2 uv){
  mat2 m=mat2(1.63,1.15,-1.15,1.63);
  float q=0.,w=.52;vec2 t=vec2(clock*.145,.03*clock);
  for(int j=0;j<6;j++){
   q+=w*noise(uv+t);w*=.53;uv=m*uv;t=-t*.73;
  }
  return q;
 }
 void main(){
  vec3 rd=normalize(P-cameraPosition),l=normalize(sun-cameraPosition);
  float a=sat(dot(rd,l)),k=rd.y+.36;
  vec3 base=mist(rd);
  vec2 u=(rd.xy-l.xy)*vec2(1.,.86);
  float aa=atan(u.x,-u.y);
  float r=length(u),x=aa*14.+clock*.073;
  float shaft=.56*noise(vec2(x,clock*.13))+.33*noise(vec2(x*3.1,-clock*.14))+.11*noise(vec2(x*11.,.1*clock));
  float turb=ridges((rd.xz+rd.y*.92)*5.+vec2(.014*clock,.0));
  base*=.69+.38*turb+.53*(shaft-.34)*smoothstep(.0,.56,k);
  base+=vec3(.086,.251,.273)*pow(shaft,3.)*2.7*exp(-r*1.1)*smoothstep(.015,.22,r);
  base+=vec3(.16,.29,.198)*pow(a,56.)*turb;
  base+=vec3(.029,.161,.169)*pow(a,19.)*smoothstep(.024,.23,r);
  base+=vec3(.035,.124,.139)*pow(shaft,2.6)*(1.-smoothstep(.38,1.3,r))*turb*1.6;
  base*=1.-.7*smoothstep(.15,.85,deep);
  gl_FragColor=vec4(base,1.);
 }`}),s=new rt(t,n);s.renderOrder=-10,i.add(s);let r=new rt(new zt(110,110,1,1),new ot({uniforms:e,side:Lt,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}",fragmentShader:ci+`
 varying vec3 P;
 float wave(vec2 p){
  mat2 rot=mat2(1.42,1.46,-1.46,1.42);
  vec2 w=vec2(.16*clock,.063*clock);
  float b=.47*noise(p+w);p=rot*p;
  b+=.26*noise(p-w);p=rot*p;
  b+=.145*noise(p+w);p=rot*p;
  b+=.072*noise(p-w);p=rot*p;
  b+=.038*noise(p+w);p=rot*p;
  b+=.019*noise(p-w);return b;
 }
 void main(){
  vec3 d=P-cameraPosition,rd=normalize(d),ld=normalize(sun-cameraPosition);
  float view=length(d);vec2 p=P.xz*vec2(.55,.45);
  float a=wave(p);
  vec2 g=vec2(wave(p+vec2(.031,0.)),wave(p+vec2(0.,.031)))-a;
  vec3 n=normalize(vec3(g.x*9.,-1.,g.y*9.));
  float v=dot(-n,rd),light=sat(dot(rd,ld));
  float edge=smoothstep(.54,.72,v+.095*a);
  vec3 foam=mix(vec3(.029,.247,.302),vec3(.121,.67,.67),.4+.49*n.x);
  float caustic=pow(1.-abs(a-.56),26.);
  vec3 ton=mix(foam*.59,vec3(.6,.95,.885)+.18*caustic,edge);
  ton+=pow(light,55.)*vec3(1.,.86,.55)*(.67+edge*.62);
  ton+=.47*pow(sat(dot(normalize(rd-n*.35),ld)),70.)*a;
  ton*=.67+pow(light,8.)*.68;
  float lip=(1.-smoothstep(.0,.082,abs(v+.095*a-.59)));
  ton+=mix(vec3(.06,.18,.23),vec3(.84,.9,.66),light*light)*lip*.41;
  ton+=vec3(.31,.58,.54)*pow(sat(1.-abs(g.x-1.6*g.y-.036)*8.),11.)*pow(light,17.);
  float alpha=smoothstep(.081,.28,rd.y)*(1.-smoothstep(6.,31.,view))*(1.-deep*.99);
  gl_FragColor=vec4(mix(mist(rd),ton,.96),alpha);
 }`}));r.position.set(0,2.38,-4),r.rotation.x=-Fe/2,r.renderOrder=-7,i.add(r)}function eu(i,e){let t=Ci(115),n=new It,s=[],r=[];for(let c=0;c<5800;c++){let l=t(),h=t();s.push((t()-.5)*35,(t()-.5)*22,6.1-t()*29),r.push(t(),t(),l*l*l,h<.107?1:0)}n.setAttribute("position",new Pt(s,3)),n.setAttribute("prop",new Pt(r,4));let o=new ot({uniforms:e,transparent:!0,depthWrite:!1,blending:cr,vertexShader:`
 uniform float clock,px;
 uniform vec4 current,stream;
 attribute vec4 prop;
 varying vec4 p;
 void main(){
  vec3 q=position;
  q.y=mod(q.y+11.+clock*(.027+prop.w*.28+prop.x*.048),22.)-11.;
  q.x+=.22*sin(clock*.33+prop.y*653.);
  vec4 v=modelViewMatrix*vec4(q,1.);
  vec4 projected=projectionMatrix*v;
  vec2 spot=projected.xy*vec2(stream.z,1.)*.5/max(.01,projected.w);
  vec2 delta=spot-current.xy;
  float proximity=stream.x*exp(-dot(delta,delta)*34.)*(.46+prop.x*.54);
  v.xy+=proximity*(.19*current.zw+.68*delta+vec2(-delta.y,delta.x)*.69);
  gl_Position=projectionMatrix*v;
  float z=-v.z;
  float k=abs(1.-7./max(1.,z));
  gl_PointSize=clamp((1.15+prop.z*2.04+prop.w*(3.3+prop.z*12.))*px*8./max(z,.5)+k*1.9,1.,67.);
  p=vec4(prop.w,prop.x,(.3+.7*prop.y+.55*proximity)*(.74+.26*sin(clock+prop.x*933.))*smoothstep(.3,1.1,z)*exp(-z*.054),k);
 }`,fragmentShader:`varying vec4 p;
 void main(){
  vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;
  float f=.77*(1.-smoothstep(.08,.99,r));
  if(p.x>.5){
   float edge=pow(r,6.)*(1.-smoothstep(.83,1.,r));
   f=edge+.8*exp(-length(q-vec2(-.26,-.59))*5.);
   f+=.58*exp(-length(q-vec2(.18,.79))*7.);
  }
  gl_FragColor=vec4(.71,.96,1.,f*p.z*1.22/(1.+p.w*.32));
 }`}),a=new sr(n,o);a.renderOrder=3,i.add(a)}function go(i){let e=i%10.8,t=(f,m)=>vt(-(((e-f)/m)**2)),n=(f,m,v,g)=>Pe((e-f)/(m-f))*(1-Pe((e-v)/(g-v))),s=n(1,2.41,2.69,3.54),r=n(1.74,2.49,2.71,3.21),o=t(2.98,.16),a=n(2.7,3.36,3.52,4.6),c=t(3.43,.18)+.78*t(3.795,.155)+.36*t(4.09,.135),l=n(5.15,6.12,6.73,7.86),h=te(Fe*ut((e-2.75)/1.23)),d=n(7.43,8.35,9.12,10.37),p=t(2.54,.18);return{t:e,approach:s,kiss:r,recoil:o,rise:a,giggle:c,invite:l,bank:h,greet:d,tickle:p}}function tu(){let i=[],e=[],t=[];function n(a,c,l,h,d=1){let p=i.length/3;for(let f=0;f<=c;f++)for(let m=0;m<=l;m++){let v=f/c,g=m/l,u=p+f*(l+1)+m;i.push(...h(v,g)),t.push(v,g,a,d),f*m&&e.push(u-l-2,u-1,u-l-1,u-l-1,u-1,u)}}let s=a=>.014+.162*Math.pow(Math.max(0,te(Fe*a**.69)),.66)*(1-.66*a)-.015*vt(-((a-.92)**2)*750),r=a=>.006+.024*te(a*Fe*1.14)-.028*a;n(0,86,48,(a,c)=>{let l=c*Xt,h=s(a);return[.46-.852*a,r(a)+Qe(l)*h*(.94+.08*Qe(l)),te(l)*h*(.86-.28*a)]});for(let a of[-1,1]){let c=function(l,h,d,p,f,m,v){n(l,28,18,(g,u)=>[h+f*Qe(g*Xt)*te(u*Fe),d+m*te(g*Xt)*te(u*Fe),a*(p+v*Qe(u*Fe))],a)};n(1,88,31,(l,h)=>{let d=.12+.83*l,p=.644*Math.pow(.86+.14*Qe((l-.18)*Fe*1.4),1.6),f=1-.28*l+.17*vt(-(l**2)*105)+.056*te(Fe*l)-.015*te(Fe*13*l)**2,m=p*h*f,v=.223-.119*l-m*(.68+1.01*d)+.083*te(h*Fe),g=.018-.054*l+(.4-.51*l)*m+.073*te(h*Fe)*te(l*Fe)+.013*te(Fe*24*l)*h,u=.078+m*(.93-.54*l)+.033*te(l*Fe);return[v,g,u*a]},a),n(2,56,22,(l,h)=>{let d=h*(.315-.102*l+.038*te(l*Fe));return[-.022-.09*l-(.95+.32*l)*d,-.061-.035*l-(.19+.45*l)*d+.014*te(l*Fe*14)*h,a*(.04+(.84-.73*l)*d)]},a),n(3,52,32,(l,h)=>{let d=(a<0?.41:.34)*h,p=1-.53*l+.11*te(l*Fe)+.028*Qe(8*l),f=1-.86*l-.158*te(l*Fe)+.03*Qe(7*l);return[-.355-d*p,-.021+a*(.016*(1-l)+.239*h*f+.044*h*h*(1-l))*(a<0?1.21:1),.013*te(l*Fe*14)*h-.036*te(h*Fe)]},a),c(5,.332,.044,.084,.052,.054,.035),c(6,.332,.045,.095,.044,.046,.032),c(7,.339,.046,.107,.033,.036,.03),c(8,.348,.061,.133,.008,.009,.006),c(8,.32,.041,.134,.0035,.0035,.002),n(9,22,4,(l,h)=>[.463-.079*l,.001+l*.002+.014*l**2+.005*h,a*(.003+.079*l**.53)])}n(4,38,16,(a,c)=>[-.076-.22*a-.091*c,.067-.062*a+c*(.143-.064*a)*te(Fe*(.02+.93*a))**.61,.009*te(18*a)*c]);let o=new It;return o.setAttribute("position",new Pt(i,3)),o.setAttribute("mark",new Pt(t,4)),o.setIndex(e),o.computeVertexNormals(),o}var nu=`
attribute vec4 mark;
uniform float clock,beat,fling;
varying vec4 uvp;
varying vec3 P,N,B;
void main(){
 vec3 p=position,n=normal;
 uvp=mark;B=position;
 float u=mark.x,v=mark.y,s=mark.w;
 float tail=clamp(.37-position.x,0.,1.4);
 float k=clock*7.7+beat*2.7;
 float sideways=.114*sin(k-5.73*tail)+.04*sin(clock*11.3-7.*tail)+fling*.18;
 if(mark.z==1.||mark.z==2.){
  float angle=s*(.38*sin(clock*3.6+beat-1.42*v)+.14*sin(k-3.*v)+.36*fling);
  float c=cos(angle),a=sin(angle);
  mat2 r=mat2(c,a,-a,c);
  p.yz=r*(p.yz-vec2(.01,s*.077))+vec2(.01,s*.077);
  n.yz=r*n.yz;
  p.y+=.034*v*v*sin(k-v*4.+u*2.);
  p.x-=v*.048*sin(k*.5)*u;
  tail*=.28;
 }
 p.z+=sideways*tail*tail;
 p.x+=.04*tail*tail*(1.-cos(5.*sideways));
 p.y+=.04*sin(3.53*clock-4.*tail)*tail;
 vec4 q=modelMatrix*vec4(p,1.);
 N=normalize(mat3(modelMatrix)*n);P=q.xyz;
 gl_Position=projectionMatrix*viewMatrix*q;
}`,iu=`
varying vec4 uvp;
varying vec3 P,N,B;
uniform float clock,beat,fling;
uniform vec3 sun;
float sat(float v){return clamp(v,0.,1.);}
float ridge(float x,float w){return exp(-abs(x)*w);}
void main(){
 vec3 n=normalize(N),e=normalize(cameraPosition-P),l=normalize(sun-P);
 if(dot(n,e)<0.)n=-n;
 float u=uvp.x,v=uvp.y,id=uvp.z;
 vec3 r=reflect(-e,n);
 float h=pow(sat(dot(normalize(l+e),n)),32.);
 float rim=pow(1.-sat(dot(e,n)),3.);
 float day=sat(dot(n,normalize(vec3(.23,.94,.13)))*.51+.54);
 float ca=sin(P.x*5.2+P.y*8.+sin(4.1*P.x-clock*.38)+.6*clock)+.67*sin(P.z*6.2-P.y*3.1-clock*.6);
 vec3 gold=vec3(1.,.51,.065),red=vec3(.87,.094,.035),ivory=vec3(1.,.932,.692);
 vec3 blue=vec3(.027,.163,.244);
 vec3 c;
 if(id<.5){
  float vertical=cos(6.283185*v);
  float band=vertical+.17*sin(5.2*u)-.08*sin(u*11.);
  c=mix(ivory,gold,smoothstep(-.76,.12,band));
  c=mix(c,red,smoothstep(.22,.91,band));
  c=mix(c,vec3(.47,.039,.037),smoothstep(.88,1.,band));
  float row=floor(29.*v);
  vec2 tile=fract(vec2(u*25.+mod(row,2.)*.5,29.*v))-.5;
  float scales=smoothstep(.18,.32,u)*(1.-smoothstep(.65,.9,u));
  float gleam=pow(sat((.5+.5*cos(u*151.+tile.y*tile.y*6.94))*sat(.72+.72*r.y)),4.);
  c+=vec3(.91,.67,.29)*scales*(.49*gleam-.15*ridge(tile.x+.28-tile.y*tile.y*.86,19.));
  float flash=exp(-abs(band-.054)*22.);
  c+=vec3(.62,.44,.28)*flash;
  c*=1.-.49*ridge(u-.245+.053*vertical*vertical-.034*vertical,126.);
  c+=ivory*.48*ridge(u-.228+.053*vertical*vertical-.034*vertical,153.);
  c=mix(c,blue,.58*smoothstep(.74,.97,u));
  c*=.81+.29*day;
 }else if(id<4.5){
  float rays=id==1.?13.:7.;
  float ray=pow(abs(cos(3.14159265*u*rays+.17*sin(v*4.))),14.);
  float edge=smoothstep(.89,.994,v);
  float tide=v+.086*cos(u*5.)+.035*sin(8.*u);
  c=mix(vec3(.926,.149,.055),gold,smoothstep(.04,.72,v));
  c=mix(c,ivory,.74*smoothstep(.56,.78,tide));
  c=mix(c,blue,.89*smoothstep(.704,.853,tide));
  c=mix(c,vec3(.145,.804,.84),.81*ridge(tide-.873,36.));
  c=mix(c,gold,.78*edge);
  c+=vec3(.54,.42,.29)*ray*(.33+.34*v);
  if(id==3.)c=mix(c,gold,.5*(1.-v));
  c+=ivory*(.6*exp(-u*46.)+.37*edge);
  c*=.72+.35*day+.24*abs(dot(e,l));
  if(id==1.){
   vec2 p=(vec2(u,v)-vec2(.323,.61))*vec2(.82,1.);
   float d=length(p);
   c=mix(c,ivory,1.-smoothstep(.094,.108,d));
   c=mix(c,blue,1.-smoothstep(.073,.086,d));
   c=mix(c,vec3(.02,.83,.97),1.-smoothstep(.046,.06,d));
   c=mix(c,vec3(.024,.18,.26),1.-smoothstep(.022,.035,length(p-vec2(.01))));
  }
 }else if(id==5.)c=vec3(.2,.045,.022);
 else if(id==6.)c=mix(gold,ivory,.86*day);
 else if(id==7.)c=vec3(.016,.039,.065)+vec3(.03,.25,.3)*smoothstep(.61,.92,r.y);
 else if(id==8.)c=vec3(1.46,1.4,1.12);
 else c=vec3(.26,.021,.008);
 c+=vec3(1.,.88,.59)*h*.66+vec3(.75,.92,1.)*pow(sat(.69*r.y+.31),9.)*.33;
 c+=vec3(.55,.72,.74)*(.26*rim+.25*ridge(ca-.94,9.));
 c+=vec3(1.,.58,.1)*.09*(fling+.36);
 c=mix(c,vec3(.063,.48,.56),.093+.084*smoothstep(7.,10.,distance(P,cameraPosition)));
 gl_FragColor=vec4(c,1.);
}`,su=[[0,.362,.428,.047,.137,.095,-.17,.54],[.76,.431,.461,.063,.131,-.073,-.23,.56],[1.32,.468,.509,.071,.129,-.14,-.24,.39],[1.6,.477,.527,.109,.127,-.23,-.33,.42],[1.89,.483,.606,.206,.134,-.77,-.79,.65],[2.25,.553,.721,.308,.162,-.55,-.38,.66],[2.95,.889,.873,.42,.184,-.11,.16,.37],[3.42,1.32,.685,.34,.154,.53,.2,.91],[3.62,-.28,.235,-.32,.103,.38,-.22,.6],[4.21,.094,.324,-.1,.105,-.2,-.26,.69],[4.78,.273,.412,.018,.137,-.18,.05,.79],[5.14,.362,.428,.047,.137,.095,-.17,.54]],ru=[[0,.194,.535,.047,.261,.175,-.25,.72],[.76,.215,.528,.063,.237,.125,-.35,.78],[1.32,.221,.507,.075,.223,.15,-.25,.56],[1.6,.223,.5,.118,.226,.13,-.21,.66],[1.89,.287,.533,.206,.255,-.27,-.81,.85],[2.25,.47,.597,.256,.266,-.42,-.36,.42],[2.95,.917,.634,.325,.28,.14,.12,.71],[3.42,1.52,.451,.19,.272,.47,.26,.89],[3.62,-.52,.378,-.32,.176,-.26,-.21,.65],[4.21,-.066,.458,-.1,.194,-.36,-.09,.49],[4.78,.133,.523,.018,.248,-.15,-.17,.77],[5.14,.194,.535,.047,.261,.175,-.25,.72]];function au(i,e){let t=i.findIndex(c=>c[0]>e);if(t<1)return i[0].slice(1);let n=i[t-1],s=i[t],r=i[t-2]||n,o=i[t+1]||s,a=(e-n[0])/(s[0]-n[0]);return n.slice(1).map((c,l)=>{let h=l+1,d=t===9?0:(s[h]-r[h])/(s[0]-r[0]),p=t===7?0:(o[h]-n[h])/(o[0]-n[0]);return qe(c,s[h],Pe(a))+(s[0]-n[0])*a*(1-a)*((1-a)*d-a*p)})}var ou=(i,e)=>e>3.42&&e<3.62?null:au(i?ru:su,e);function lu(i,e){let t=new ot({uniforms:{...e,beat:{value:0},fling:{value:0}},vertexShader:nu,fragmentShader:iu,side:Lt}),n=new rt(tu(),t);i.add(n);let s=0,r=0,o=0,a=0,c=0,l=0;return({time:h,second:d,t:p,camera:f,width:m,height:v,dist:g,mobile:u,mx:_,my:x,stir:y,water:w,plate:A,head:R,palm:D,q:S,pass:b,rest:E})=>{let U=p>.012&&d>3.1&&d<3.96?qe(d,3.54,Pe((p-.012)/.354)*Pe((d-3.1)/.32)*(1-Pe((d-3.62)/.34))):d,[B,O,k,q,V,F,C]=au(u?ru:su,U),I=vt(-(((d-2.03)/.49)**2)),G=Pe(p/.48),Y=U>3.42&&U<3.62,se=w.px-(B-.5)*w.aspect,oe=w.py-(.5-O),ae=vt(-9.8*(se*se+oe*oe))*y*(1-G),W=Math.max(1,Math.ceil(w.dt*110)),Z=w.dt/W;for(let Ke=0;Ke<W;Ke++){s+=(ae-s)*(1-vt(-Z*7.7));let dt=w.motion,$e=s*(.36-.61*dt),Dt=$e*se+.027*s*w.vx,ft=$e*oe+.044*s*w.vy;a+=Z*((Dt-r)*47-10.6*a),r+=Z*a,c+=Z*((ft-o)*51-10.3*c),o+=Z*c,l+=(dt*s-l)*(1-vt(-Z*8.15))}let ie=s*(1-G),ue=Pe((S+.02)/.33),xe=Pe((p-.012)/.515),He=m/v,Ae=go(E),{kiss:P,approach:Te,rise:ce,bank:Ce,invite:fe,greet:Ye,tickle:Ue}=Ae,Ie=E*1.52+.32,Le=Pe((S-.401)/.246),Ve=.5+.5*Qe(Ie+.17),L=te(Fe*ut((S+.11)/.66)),M=.5+.5*te(h*2.7+.3),J=(u?.113:.145)+.012*te(h*1.7),K=(u?-.097:.088)+(u?.043:.064)*Qe(Ie)+.013*te(Ie*2.1)+(b?(.042*Te+(u?.031:-.074)*Ce-.045*Ye)/He:0),ee=b?.105+.129*Ve+.021*te(Ie*2.13)+.017*M+.073*ce-.041*fe-.029*Ye:-.157+.052*te(Ie),_e=u&&ee>.17?.17+.049*Math.tanh((ee-.17)/.049):ee,le=qe(J+.135*ue+.016*M,K,Le),Ee=qe(.115+.234*L+.022*te(2.94*h),_e,Le),pe=qe(B-.5+r/w.aspect,le,xe)-.096*te(xe*Fe),de=qe(.5-O+o,Ee,xe)+.243*te(xe*Fe),me=g*(1-qe(k,.085+te(Fe*xe)*.187+(b?.054*P+.091*Ce:0),xe)),Ge=qe(q*m,(u?.079:.122)*v,xe)*me/g;n.scale.setScalar(Ge),n.quaternion.copy(f.quaternion);let Re=.27+.16*te(h*3.1)+.46*Qe(Fe*ue),be=b?Le*xe:0,ke=be*P,z=be*fe,ve=qe(qe(Re,-.55*te(Ie)+.17*M,Le)+be*(.91*Ce-.22*ce),-.24+.125*Ue,ke);n.rotateZ(qe(V+.34*Math.tanh(c*4.8)+.31*ie*oe,ve,xe)+te(Fe*xe)*1.21),n.rotateY(qe(F+.24*Math.tanh(5.2*a),-.37+.24*te(Ie)+.22*M,xe)),n.rotateX(qe(C-.37*Math.tanh(4.3*c),.54+.31*te(h*3.2),xe)+.21*te(h*2.8)+2*Fe*Pe((Ae.t-2.85)/1.01)*be);let ye=f.quaternion.clone().invert().multiply(n.quaternion),we=st(.458,.004,.002).applyQuaternion(ye).multiplyScalar(Ge),ge=(Ke,dt,$e,Dt)=>{let ft=we[dt];return((Ke[dt]*.5+$e)*(me-we.z)-ft*g/Dt)/me},re=qe(pe,D.x*.5-(u?.078:.041),z*.86),De=qe(de,D.y*.5+(u?.045:.067),z*.84),We=qe(re,ge(R,"x",-.002/He,m),ke),je=qe(De,ge(R,"y",.001,v),ke);return n.position.set(We*m*me/g,je*v*me/g,g-me).applyQuaternion(f.quaternion).add(f.userData.pivot),n.visible=(!Y||xe>.48)&&!A,t.uniforms.beat.value=I*(1-xe)+xe*.83,t.uniforms.fling.value=I*(1-xe)+ie*.34+l*.55+xe*.67,e.visitor.value.copy(n.position),e.glint.value=n.visible?.86+.14*te(h*2.1):0,{x:We,y:je,visible:n.visible,lead:r/w.aspect,riseBy:o}}}function cu(i){let e=new an,t=new Cn(-1,1,1,-1,.1,10);t.position.z=3;let n=new rn(384,384,{samples:2}),s=new ot({vertexShader:nu,fragmentShader:iu,side:Lt,uniforms:{clock:i,sun:{value:st(-2.2,3.8,1.3)},beat:{value:1.55},fling:{value:.44}}}),r=new rt(tu(),s);return e.add(r),{texture:n.texture,render(o,a,c){r.quaternion.identity(),r.rotateZ(c*Math.atan(1.7*(1-2*a))),r.rotateY((c<0?Fe:0)-.44*c*Qe(a*Fe)),r.rotateX(.42+.33*te(Fe*a)+.15*Qe(a*Fe*3)),r.scale.setScalar(1.09+.18*te(Fe*a)),s.uniforms.fling.value=.52+.45*te(a*Fe),o.setRenderTarget(n),o.setClearColor(0,0),o.render(e,t),o.setClearColor(0,1)}}}async function Xl(i,e=!1){if(typeof document<"u")return new Wi().loadAsync(i);let t=await(await fetch(i)).blob(),n=await createImageBitmap(t,{imageOrientation:e?"flipY":"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=new sn(n);return s.needsUpdate=!0,s}async function vo(i,e,t=!1){let[n,s]=await Promise.all([fetch(e("harbour.gz")).then(_=>new Response(_.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Xl(e("meridian.webp"))]);s.flipY=!1;let[r,o]=new Uint32Array(n,0,2),a=new Uint8Array(n,8,r*12),c=new Int16Array(n,8,r*6),l=new Float32Array(3*r),h=new Uint8Array(4*r),d=new Uint8Array(r*2);for(let _=0;_<r;_++){for(let x=0;x<3;x++)l[3*_+x]=c[6*_+x]/192;for(let x=0;x<4;x++)h[4*_+x]=a[12*_+6+x];d[2*_]=a[12*_+10],d[2*_+1]=a[12*_+11]}let p=new It;p.setAttribute("position",new Ct(l,3)),p.setAttribute("tint",new Ct(h,4)),p.setAttribute("uv",new Ct(d,2,!0)),p.setIndex(new Ct(new Uint16Array(n,8+r*12,o),1));let f=new an,m=new ri,v=new rn(1,1,{minFilter:dr,generateMipmaps:!0}),g=new ot({defines:t?{EVENING:1}:{},side:Lt,uniforms:{...i,portrait:i.phone||{value:0},atlas:{value:s},pan:{value:0}},vertexShader:`
  uniform float clock,turn,wide,pan;
  #ifdef EVENING
  uniform float portrait;
  #endif
  attribute vec4 tint;
  varying vec2 coord;
  varying vec3 pigment,local;
  flat varying int surface;
  void main(){
   vec3 p=position;
   local=p;coord=uv;
   pigment=tint.rgb/255.;
   int k=int(tint.a+.1);
   surface=k;
   float phone=1.-smoothstep(.59,1.12,wide);
   float swing=1.-smoothstep(.31,.98,turn);
   float yaw=.27+.39*swing+.041*pan;
   #ifdef EVENING
    yaw=.195+.137*pan+.048*sin(clock*.172);
   #endif
   float lean=cos(yaw),bank=sin(yaw);
   if(k==5){
    float breeze=1.44*clock+p.x*.47+p.z*.36;
    p.y+=uv.x*uv.x*(.092*sin(breeze)+.082*sin(1.61*breeze+uv.y*2.7));
    p.x+=.103*uv.x*sin(.74*breeze);
   }
   vec2 road=mat2(lean,-bank,bank,lean)*p.xz;
   float size=min(.0091,wide*.01035)*(.98+.14*swing);
   float x0=wide*(-.367+.026*phone+.083*swing-.012*pan);
   float dist=1.-road.y*size*.73;
   float x=x0+(road.x+2.6)*size/dist;
   float y=-.006+(p.y-2.7)*size/dist+2.7*size;
   if(k==7){
    float roll=.068*sin(clock*1.77)+.013;
    x=wide*(.378-.032*phone+.058*sin(clock*.077)+.144*swing-.004*pan)+(p.x-.36*p.z-p.y*roll)*size*.88;
    y=-.0025+(p.y+.26*sin(clock*1.71)+p.x*roll)*size*.88;
    dist=1.06-p.z*.003;
   }
   if(k==8){
    x=wide*(.482+.088*swing-.008*pan)+road.x*size*.93;
    y=-.006+(p.y-1.6)*size*.93/dist+1.6*size*.93;
    dist+=.13;
   }
   #ifdef EVENING
    float narrow=portrait;
    size=min(.0235,wide*mix(.0135,.022,narrow));
    dist=1.-road.y*size*.48;
    x=wide*(mix(.269,.055,narrow)-.009*pan)+(road.x+.1)*size/dist;
    y=(p.y-3.5)*size/dist+3.5*size;
    if(k==7){
     float roll=.068*sin(clock*1.77)+.013;
     x=wide*(mix(-.043,-.402,narrow)+.021*sin(clock*.146)-.007*pan)+(p.x-.36*p.z-p.y*roll)*size*.62;
     y=(p.y+.15*sin(clock*1.71)+p.x*roll)*size*.62;
     dist=1.12;
    }else if(k==8){
     x=wide*(-.202+.003*pan)+road.x*size*.61;
     y=p.y*size*.63;
     dist=1.14;
    }
    gl_Position=vec4((2.*x/wide)*dist,((y+.024)*3.65-1.)*dist,(dist-1.)*1.65*dist,dist);
   #else
    gl_Position=vec4((2.*x/wide)*dist,((y+.03)*8.-1.)*dist,(dist-1.)*2.*dist,dist);
   #endif
  }`,fragmentShader:`
  uniform sampler2D atlas;
  uniform float clock;
  varying vec2 coord;
  varying vec3 pigment,local;
  flat varying int surface;
  void main(){
   vec3 c=pigment;
   if(surface==1){
    float room=floor(local.x*.72)+floor(local.y*.23)*12.;
    float bright=fract(sin(room*78.23)*4374.58);
    float slat=.64+.36*smoothstep(-.8,.12,cos(local.x*14.5+.2));
    c=mix(vec3(.104,.178,.27),vec3(1.41,.664,.212)*slat,smoothstep(.22,.81,bright));
   }else if(surface==2){
    vec3 face=texture2D(atlas,coord*vec2(.3333,1.)).rgb;
    c=face*vec3(1.4,1.05,.82);
   }else if(surface==3){
    vec4 print=texture2D(atlas,vec2(.3334+coord.x*.6666,coord.y));
    if(print.a<.42)discard;
    c=print.rgb*vec3(1.5,1.06,.82);
   }else if(surface==4)c=vec3(2.,1.37,.64);
   else if(surface==5){
    float vein=sin(coord.x*125.+coord.y*4.);
    c*=.93+.13*vein;
   }
   float glow=pow(max(0.,.85+local.x*.015),4.);
   c+=vec3(.143,.064,.033)*glow;
   float air=.105+.058*(1.-smoothstep(-17.,2.,local.z));
   vec3 dusk=vec3(.764,.429,.378);
   c=mix(c,dusk,air);
   c=mix(vec3(.164,.201,.266),c,smoothstep(-.7,2.2,local.y));
   #ifdef EVENING
    float rim=smoothstep(.33,1.25,c.r+c.g*.49);
    c=mix(c*vec3(.48,.69,.79)+vec3(.008,.04,.055),c*vec3(1.09,.935,.75),rim);
    c+=vec3(.19,.086,.036)*pow(max(0.,(.5-local.x*.022)),3.);
    if(surface==1)c*=.91+.09*sin(clock*.62+floor(local.x*.72));
    if(surface==10){
     vec2 cell=fract(local.xy*vec2(.65,.37));
     float light=smoothstep(.03,.12,cell.x)*(1.-smoothstep(.87,.966,cell.x));
     light*=smoothstep(.11,.23,cell.y)*(1.-smoothstep(.76,.97,cell.y));
     light*=.6+.4*sin(local.x*16.1)*sin(local.x*3.1);
     c=mix(vec3(.091,.141,.184),vec3(.95,.49,.205),light);
    }
   #endif
   gl_FragColor=vec4(c,1.);
  }`}),u=new rt(p,g);if(u.frustumCulled=!1,f.add(u),t){let _=new zt(19,4.4);_.translate(-2.2,2,-6.8);let x=new Ct(new Float32Array(16),4);for(let w=0;w<4;w++)x.setXYZW(w,20,47,63,10);_.setAttribute("tint",x);let y=new rt(_,g);y.frustumCulled=!1,f.add(y)}return{texture:v.texture,render(_,x,y,w){y<.12||(t?v.setSize(Math.min(2880,Math.round(x.x*1.5)),Math.min(1480,Math.round(x.y*.87))):v.setSize(Math.min(2400,Math.round(x.x*1.22)),Math.min(596,Math.round(x.y*.32))),g.uniforms.pan.value=w,_.setRenderTarget(v),_.setClearColor(0,0),_.render(f,m),_.setClearColor(0,1))}}}var hu=i=>globalThis.PRINTS?.[i]||i;async function uu(i){let e={wide:{value:1},clock:{value:0},turn:{value:1},shift:{value:0},size:{value:new ct},touch:{value:new ne(-3,-3,-5)},phone:{value:0}},[t,n]=await Promise.all([vo(e,hu,!0),new Wi().loadAsync(hu("sunrise.webp"))]),s=new Ls({canvas:i,alpha:!1,antialias:!1,powerPreference:"low-power"}),r=cu(e.clock);e.dorsal={value:r.texture},e.glide={value:new ht},e.to={value:new ne(-3,-3,-5)};let o=new an,a=new ri,c=new ot({uniforms:{...e,port:{value:t.texture},sky:{value:n}},vertexShader:`
  varying vec2 uv0;
  void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}
 `,fragmentShader:`
  varying vec2 uv0;
  uniform sampler2D port,sky,dorsal;
  uniform vec4 glide;
  uniform vec3 to;
  uniform vec3 touch;
  uniform vec2 size;
  uniform float clock,wide,shift,phone;
  float hash(vec2 p){
   vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);
  }
  float noise(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  vec3 air(vec2 p,vec2 sun){
   vec2 uv=vec2(.418+(p.x-sun.x)*.465+.009*sin(clock*.075),.049+p.y*1.41);
   vec3 cloud=texture2D(sky,clamp(uv,vec2(.006),vec2(.997))).rgb;
   float gap=length(p-sun);
   float blush=exp(-3.92*gap);
   vec3 base=mix(cloud*vec3(1.038,.774,.689),vec3(.033,.198,.285),smoothstep(.078,.638,p.y)*.93);
   base+=vec3(.61,.185,.063)*blush;
   base+=vec3(.66,.32,.13)*exp(-10.*gap);
   float radius=.106+.009*phone;
   float disk=1.-smoothstep(radius-.0016,radius+.0016,gap);
   vec3 pearl=mix(vec3(1.,.51,.197),vec3(1.,.973,.74),smoothstep(-.095,.055,p.y-sun.y));
   base=mix(base,pearl,disk*.96);
   float haze=smoothstep(.22,.75,noise(vec2(p.x*5.-clock*.043,p.y*119.)))*.21;
   base=mix(base,vec3(1.,.684,.412),haze*(1.-smoothstep(.03,.143,p.y)));
   return base;
  }
  void main(){
   vec2 uv=uv0;
   float shore=mix(.322,.29,phone);
   vec2 p=vec2((uv.x-.5)*wide,uv.y-shore);
   vec2 sun=vec2(mix(.137,-.155,phone)*wide-.012*shift,.218+.004*sin(clock*.21));
   vec3 color;
   float z=-p.y;
   float x=uv.x;
   float waterNoise=0.;
   if(p.y>0.){
    color=air(p,sun);
    vec4 portLight=textureLod(port,vec2(x,(p.y+.024)*1.825),.21);
    color=color*(1.-portLight.a)+portLight.rgb;
    color+=vec3(.31,.125,.043)*exp(-length(p-sun)*9.);
    color+=vec3(.88,.37,.09)*exp(-length((p-sun)*vec2(3.1,65.))*4.)*.135;
   }else{
    float s=sqrt(max(z,.0001));
    float t=clock;
    float wave=noise(vec2(p.x*18.+.4*sin(19.*s)-t*.75,s*94.+t*.98));
    float broken=noise(vec2(p.x*51.+t*1.17,s*194.+t*1.55+wave*1.41))-.5;
    float field=noise(vec2(p.x*6.+wave*1.2-t*.36,s*43.+t*.77))-.5;
    float swell=.52*(wave-.5)+.46*broken+.45*field;
    float age=clock-touch.z;
    vec2 d=(uv-touch.xy)*vec2(wide,2.4);
    float r=length(d);
    float ring=exp(-40.*abs(r-age*.28))*sin(215.*(r-age*.28))*(1.-smoothstep(0.,2.4,age));
    if(clock>to.z){
     float land=clock-to.z;
     float dist=length((uv-to.xy)*vec2(wide,2.4));
     ring+=exp(-36.*abs(dist-land*.26))*sin(216.*(dist-land*.26))*(1.-smoothstep(0.,2.29,land));
    }
    swell+=ring*.54;waterNoise=swell;
    float yy=z*(.72+wave)+swell*(.084+z*.73);
    float dx=(broken*.88+field*.74)*(.025+z*.207);
    vec2 echo=vec2(p.x+dx,max(0.,yy));
    vec3 outsky=air(echo,sun);
    vec4 quay=textureLod(port,vec2(x+dx/wide,(max(.001,yy)+.024)*1.825),.6+z*6.);
    vec3 reflection=outsky*(1.-quay.a)+quay.rgb;
    vec3 deep=mix(vec3(.034,.252,.289),vec3(.005,.103,.179),smoothstep(.045,.375,z));
    color=mix(deep,reflection*vec3(1.,.85,.74),clamp(.65-.97*s+swell*.83,.14,.8));
    float spec=exp(-abs(p.x-sun.x+dx)*9.2);
    float rag=smoothstep(.23,.41,swell+.08*wave+.115*spec);
    color+=vec3(1.,.582,.21)*spec*(.22+1.15*rag+broken*.14);
    color+=vec3(.41,.8,.82)*(.055*wave+rag*(.16+.19*field));
    color+=vec3(.76,.71,.46)*max(0.,ring)*.27;
   }
   if(glide.w>0.){
    vec2 b=uv;
    float below=touch.y-uv.y;
    if(below>0.)b=vec2(uv.x+.026*waterNoise,touch.y+below*1.46+waterNoise*.13);
    vec2 q=(b-glide.xy)*vec2(wide,1.)/glide.z+.5;
    if(min(q.x,q.y)>.0&&max(q.x,q.y)<1.){
     vec4 creature=texture2D(dorsal,q);
     float mask=smoothstep(-.005,.014,abs(below));
     float strength=below>0.?(.36+waterNoise*.45)*(1.-smoothstep(.018,.19,below)):1.;
     color=mix(color,creature.rgb*vec3(1.09,.92,.78),mask*strength*creature.a);
    }
   }
   float shade=1.-smoothstep(.253,.685,x);
   float density=mix(shade*.94+.12*(1.-uv.y),smoothstep(.54,.91,uv.y),phone);
   color=mix(color,vec3(.015,.102,.164)+vec3(.014,.064,.073)*uv.y,min(1.,density));
   color*=1.-.39*dot(uv-.5,uv-.5);
   color+=(hash(gl_FragCoord.xy)-.5)*.032;
   gl_FragColor=vec4(color,1.);
  }`});o.add(new rt(new zt(2,2),c));let l=0,h=0;function d(p,f){let m=e.phone.value,v=p>(m?.51:.741)?-1:1,g=m?Math.min(.92,Math.max(p,.08)):Math.min(.978,Math.max(p,.494));e.touch.value.set(g,Math.min(m?.235:.266,Math.max(1-f,.045)),l),e.to.value.set(g+v*(m?.39:.237),e.touch.value.y,l+1.31),h=l+16.8}return{draw(p,f,m,v,g){let u=Math.min(1.65,devicePixelRatio,Math.sqrt(219e4/(m*v))),_=Math.round(m*u),x=Math.round(v*u);(i.width!==_||i.height!==x)&&s.setSize(_,x,!1),e.wide.value=_/x,e.clock.value=l=p,e.shift.value=f,e.phone.value=g?1:0,e.size.value.set(_,x),h||(h=l+6.85),l>=h&&d(g?.22:.57,.856);let y=e.touch.value,w=e.to.value,A=(p-y.z-.075)/1.235;if(A>-.12&&A<1.12){let R=Math.sin(Math.PI*A),D=(g?.24:.207)*(.76+.24*R);e.glide.value.set(y.x+(w.x-y.x)*A,y.y+A*(1-A)*(g?.74:.81),D,1),r.render(s,A,Math.sign(w.x-y.x))}else e.glide.value.w=0;t.render(s,e.size.value,1,f),s.setRenderTarget(null),s.render(o,a)},ripple(p,f){l-e.touch.value.z>1.49&&d(p,f)},get splash(){return[e.touch.value,e.to.value]}}}var hi=i=>document.getElementById(i),{PI:yo,sin:Jt,cos:Qi,min:Vn,max:_o,exp:ql,abs:hg}=Math,du=2*yo,yr=i=>Vn(1,_o(0,i)),fn=i=>{let e=Jt(i*27.181+4.41)*47218.549;return e-Math.floor(e)};function Yl(i,e=0){let t=[];for(let n=0;n<27;n++){let s=n/26,r=103-109*i+Jt(yo*i)*(10*Qi(s*yo+i*3)+8*Jt(s*5-i*4)+e*(1+.25*Jt(s*7+i*6)));t.push((100*s).toFixed(2)+"% "+r.toFixed(2)+"%")}return t}var fu="cubic-bezier(.17,.8,.2,1)";function ug(i){let e=document.createElement("div");e.className="pageSilk",e.ariaHidden="true",document.body.append(e);let t=[],n=[];for(let o=0;o<=25;o++){let a=o/25,c=Yl(a);t.push({clipPath:"polygon("+c.concat(["100% 100%","0% 100%"]).join(",")+")"}),n.push({clipPath:"polygon("+Yl(a,-4.4).concat(Yl(a,1.3).reverse()).join(",")+")",backgroundPosition:a*100+"% 52%"})}let s,r;return(o,a)=>{if(s?.cancel(),r?.cancel(),!a)return;let c={duration:o?770:590,easing:"cubic-bezier(.61,.025,.16,1)",direction:o?"normal":"reverse"};o?s=i.animate(t,c):s=hi("sea").animate([{opacity:.43},{opacity:1}],{duration:420,easing:fu}),r=e.animate(n,c)}}function xo(i,e,t,n=1.6){let s=Vn(n,devicePixelRatio,Math.sqrt(235e4/(e*t))),r=Math.round(e*s),o=Math.round(t*s);(i.width!==r||i.height!==o)&&(i.width=r,i.height=o);let a=i.getContext("2d");return a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,e,t),a}function dg(i,e,t,n,s){i.lineCap="round";let r=Vn(e,t),o=r/810;i.save(),i.translate(e*.8+s*12,-t*.068),i.rotate(-.27),i.scale(o,o*.65);for(let a=0;a<36;a++){let c=fn(a)*1270-650,l=fn(a+44)*600,h=fn(8*a+22)*121+34;i.globalAlpha=.12+.19*(1+Jt(n*.7+a)),i.strokeStyle="#ffffe4",i.lineWidth=1.7+4*(1+Qi(n*.65+a)),i.beginPath(),i.moveTo(c,l+Jt(n*.49+a)*30),i.bezierCurveTo(c+h*.45,l+35*Jt(n*.71+a),c+h*.62,l-48*Qi(a+n*.42),c+h,l+22*Qi(n*.81+a)),i.stroke()}i.restore()}function fg(i,e,t,n,s,r){let o=Vn(1.7,_o(.8,e/1240)),a=e>800?42:25;for(let c=0;c<a;c++){let l=fn(c+5),h=n*(.031+.054*l),d=(fn(c+30)+h)%1,p=e*((fn(3*c+4)+h*.41+.033*Jt(n*.58+4*c)+.01*s*l+r*l*.24)%1.11-.055),f=t*(d*1.14-.075)+Jt(c*18+n*1.05)*12,m=(3+l*l*13)*o,v=Jt(7*c+n*(1.16+1.92*l));i.save(),i.translate(p,f),i.rotate(c*18+n*.89+.7*Jt(n*1.37+c)),i.scale(m,m*v),i.globalAlpha=(.28+.57*l)*Vn(1,d*15,(1-d)*13),i.fillStyle=v>0?"#ffc9ac":"#f68173",i.beginPath(),i.moveTo(-.57,.01),i.bezierCurveTo(-.39,-.33,.16,-.51,.49,-.19),i.lineTo(.38,-.035),i.lineTo(.58,.018),i.bezierCurveTo(.39,.39,-.24,.39,-.57,.01),i.fill(),i.fillStyle="#ffede0",i.beginPath(),i.moveTo(-.51,.01),i.quadraticCurveTo(.22,-.13,.37,-.035),i.quadraticCurveTo(.03,-.05,-.51,.01),i.fill(),i.restore()}}function pg(i,e,t,n,s,r){let o=e<701;for(let a=0;a<11;a++){let c=(.116+a%6*.036+(a>=6?.5:0)+n*.032)%1,l=a===2||a===8,h=e*(1.19-1.48*c+.019*s);if(h<-.1*e||h>1.1*e)continue;let d=t*((o?.345:.199)+fn(a)*.146+.046*Qi(n*.76+3.1*a)+.024*Jt(n*1.19+a)+.052*Jt(c*du)),p=(l?.057:.012+fn(45+a)*.022)*Vn(e,1.82*t),f=n-r.at-.042*a,m=f>0&&f<3?Jt(yo*(f/3)**.61)**2:0,v=yr(1-Math.hypot((r.x-h)*.87,r.y-d)/Vn(315,t*.47)),g=yr(.93*m+v*v),u=n*(l?12.4:14.1+fn(8+a)*3.1)+a*13+.36*Jt(n*1.25+a),_=yr((Jt(n*1.6+a*7.7)+.4)*1.84),x=.045+.91*_o(g,_*_*(3-2*_)),y=.18*Jt(n*.71+a)+.24*g*Qi(a*4.2);i.globalAlpha=o?1:yr((h/e-.32)*3.2),dc(i,h-g*p*.8,d-.118*t*g+Qi(u-.43)*x*p*.035,p,u,y,l,x),i.globalAlpha=1}}function mg(i,e,t,n,s){for(let r=0;r<2;r++){let o=s[r],a=n-o.z;if(a<0||a>.76)continue;let c=Math.sign(s[1].x-s[0].x);for(let l=0;l<34;l++){let h=(.24+fn(l*4.8)*.69)*(r?.85:1),d=a-.086*fn(l+9),p=d*h-d*d*1.52;if(d<0||p<0)continue;let f=c*((r?.38:-.03)-fn(l)*.56),m=o.x*e+d*f*t,v=(1-o.y-p)*t;i.save(),i.translate(m,v),i.rotate(Math.atan2(f,h-3.04*d)),i.globalAlpha=yr(p*54)*(.58+fn(l+70)*.4);let g=(.57+fn(l+711)*1.28)*Vn(1.34,t/656);i.fillStyle=l%3?"#fff5ce":"#ffb666",i.beginPath(),i.ellipse(0,0,g,g*(1+hg(h-3.04*d)*2.2),0,0,du),i.fill(),i.restore()}}}function pu(i,e){let t=uc(),n={at:-9,x:-999,y:-999},s=ug(i),r=i.querySelector(".shallows"),o=matchMedia("(prefers-reduced-motion: reduce)"),a=e.map((C,I)=>({s:C,i:I,shown:!1,seen:!1,canvas:C.querySelector(I===2?"#flock":"canvas"),layer:C.querySelector(".noon,.avenue,.eventide"),anims:[]}));for(let C of a)C.i!==2&&(C.sky=C.s.querySelector(".fronds,.avenueSky"),C.glare=document.createElement("canvas"),C.glare.className="sunPrint",C.layer.append(C.glare),C.card=C.s.querySelector("figure"));let c=!1,l=.049,h=0,d=!1,p=null,f=!1,m=[],v=!0,g=0,u=3.31,_=0,x=0,y=0,w=0,A=0,R=!1;function D(){!g&&d&&!document.hidden&&(g=requestAnimationFrame(U))}function S(){if(f||navigator.connection?.saveData){f||(hi("contact").dataset.dusk="print");return}f=!0,uu(hi("quay")).then(C=>{p=C,v=!0,D()}).catch(()=>{hi("contact").dataset.dusk="print"})}function b(C,I){if(C.seen=!0,o.matches||R)return;let G=I?238:0,Y=(oe,ae,W,Z=0)=>{if(!oe)return;let ie=oe.animate(ae,{duration:W,delay:Z+G,fill:"backwards",easing:fu});C.anims.push(ie)},se=oe=>C.s.querySelector(oe);if(Y(se("h2"),[{clipPath:"inset(-20% 103% -20% -12%)",translate:"-.15em 6%"},{clipPath:"inset(-20% -14% -20% -12%)",translate:"0 0"}],1050,50),C.i!==2){let oe=se("figure"),ae=getComputedStyle(oe).transform;Y(oe,[{transform:"perspective(1300px) translate3d("+(C.i?"-8%":"7%")+",9%,-180px) rotateY("+(C.i?-22:24)+"deg) rotate("+(C.i?-6:11)+"deg)",opacity:.1},{transform:ae,opacity:1}],1080,35),Y(se(".pageMark"),[{scale:".93 1",opacity:.1},{scale:"1",opacity:1}],670)}for(let[oe,ae]of[...C.s.querySelectorAll(".copy,.credit,.caption,.profession,.profile p,.contactLine a,.footnote")].entries())Y(ae,[{opacity:.04,translate:"0 23px"},{opacity:1,translate:"0 0"}],655,95+oe*67);Y(C.layer,[{opacity:.45},{opacity:1}],1210)}function E(){if(d){m=[];for(let C of a){let I=C.s.getBoundingClientRect(),G=Vn(innerHeight,I.bottom)-_o(0,I.top),Y=G>1;if(C.s.classList.toggle("inView",Y),Y){let se=C.layer.getBoundingClientRect();C.w=se.width,C.h=se.height,C.shown=se.bottom>1&&se.top<innerHeight-1,C.shown&&m.push(C),C.i===2&&se.top<innerHeight+170&&S(),!C.seen&&G>Vn(innerHeight*.135,120)&&b(C,!_)}else if(C.seen){for(let se of C.anims)se.cancel();C.anims=[],C.seen=!1}}v=!0,D()}}function U(C){if(g=0,!d||document.hidden||c)return;let I=o.matches||R,G=_?Vn(.06,(C-_)/1e3):1/60;if(!I&&!v&&G<.016){D();return}_=C,I||(u+=G),w+=((I?0:x)-w)*(1-ql(-4.3*G)),A+=((I?0:y)-A)*(1-ql(-4.3*G));for(let Y of m){let{w:se,h:oe,s:ae,canvas:W,i:Z}=Y;if(!(!se||!oe))if(Z===2){if(p){p.draw(u,w,se,oe,innerWidth<=700),ae.dataset.dusk!=="live"&&(ae.dataset.dusk="live");let ie=xo(W,se,oe);I||(h+=G),pg(ie,se,oe,h,w,n),I||t.paint(ie,ae,se,oe,u,Z),I||mg(ie,se,oe,u,p.splash),r.disabled!==I&&(r.disabled=I)}}else{let ie=Y.card,ue=u-(Y.hit??-9),xe=ue<1.46?Math.sin(7.7*ue)*Math.exp(-2.87*ue):0,He=(-w*.013+(Y.direction||0)*xe*.016)*se,Ae=(-A*.014-.019*xe)*oe,P=He.toFixed(1)+"px "+Ae.toFixed(1)+"px";if(Y.shift!==P&&(Y.shift=P,Y.sky.style.translate=P),Y.spark||Y.hot>u){Y.spark=!I&&Y.hot>u;let Te=xo(Y.glare,se,oe,1.1);Y.spark&&t.paint(Te,ae,se,oe,u,Z)}ie.querySelector("input:active")||(ie.style.setProperty("--tiltX",(2.4*w).toFixed(2)+"deg"),ie.style.setProperty("--tiltY",(-1.96*A).toFixed(2)+"deg")),Z===0?dg(xo(W,se,oe,.7),se,oe,u,w):(I||(l+=(Number(hi("stride").value)*.001-l)*(1-ql(-3.85*G))),fg(xo(W,se,oe),se,oe,u,w,l))}}v=!1,!I&&m.length&&D()}function B(C){C.pointerType==="touch"||!d||o.matches||R||c||(O(C,!1),x=C.clientX*2/innerWidth-1,y=C.clientY*2/innerHeight-1)}function O(C,I){if(!d||o.matches||R||c||!C.isPrimary||C.target.closest("a,button:not(.shallows),input,figure"))return;let G=C.target.closest("article"),Y=a.find(se=>se.s===G);if(Y){if(Y.hot=u+2.35,I&&(Y.hit=u,Y.direction=C.clientX<innerWidth*.5?1:-1),Y.i===2){let se=Y.layer.getBoundingClientRect();if(n.x=C.clientX-se.left,n.y=C.clientY-se.top,I&&(n.at=h),n.y>se.height*.67)return}t.record(C,u,I)}}function k(C){if(!p||!d||o.matches||R||C.target.closest("a"))return;if(C.detail===0){p.ripple(innerWidth<=700?.22:.57,.856);return}let I=hi("quay").getBoundingClientRect(),G=(C.clientX-I.left)/I.width,Y=(C.clientY-I.top)/I.height;Y>.67&&Y<1&&G>0&&G<1&&p.ripple(G,Y)}function q(){x=y=w=A=0,n.x=n.y=-999,n.at=-9,h=0,t.clear();for(let C of a){C.hit=-9,C.hot=-9;for(let I of C.anims)I.cancel();C.anims=[],C.seen=!1,C.s.classList.remove("inView")}_=0,m=[]}function V(C,I){C!==d&&(d=C,s(C,I&&!o.matches&&!R),C||q())}function F(){R=!R,i.dataset.paused=String(R),i.classList.toggle("frozen",R);for(let C of a)for(let I of C.anims)I.finish();E()}return i.addEventListener("pointermove",B,{passive:!0}),i.addEventListener("pointerdown",C=>{C.button===0&&O(C,!0)},{passive:!0}),r.addEventListener("click",k),i.addEventListener("pointerleave",()=>{x=y=0,n.x=n.y=-999}),hi("quay").addEventListener("webglcontextlost",()=>{p=null,r.disabled=!0,hi("contact").dataset.dusk="print"}),document.addEventListener("visibilitychange",()=>{_=0,document.hidden||E()}),o.addEventListener("change",()=>{s(d,!1),q(),E()}),new ResizeObserver(E).observe(hi("contact")),document.fonts.ready.then(E),{measure:E,show:V,pause:F,suspend(C){c=C,i.classList.toggle("frozen",R||c),c||(_=0,E())}}}var $t=i=>document.getElementById(i),gg=["work","plexus","criminal-love","contact"],Us=i=>gg.includes(i),mu=i=>globalThis.PRINTS?.[i]||i;function gu(i){let e=$t("album"),t=$t("dock"),n=$t("panorama"),s=$t("stride"),r=[...e.querySelectorAll("video")];for(let E of r)E.style.opacity="0",E.addEventListener("loadeddata",()=>{E.style.opacity="1"});let o="",a=Eo.ru,c=[],l=!1,h=mn,d=wo($t("street").querySelector(".window"),Qt),p=Object.values(jt).slice(1),f=$t("street").querySelector(".filmline");for(let E of[jt.cloth,jt.mop,jt.push,jt.looks,jt.drive,jt.menu]){let U=document.createElement("b");U.style.left=E*100/jt.end+"%",f.append(U)}let m=()=>{let E=+n.value;$t("camera").style.setProperty("--divide",E+"%"),n.setAttribute("aria-valuetext",a.front+" "+E+"%, "+a.rear+" "+(100-E)+"%")};n.oninput=m;function v(E){let U=p.findIndex(k=>E*jt.end<k+.001),B=a.stops[s.disabled?0:U<0?p.length-1:U];d(s.disabled?0:E*jt.end/ns),$t("street").style.setProperty("--travel",E*100+"%");let O=$t("landmark");O.textContent!==B&&o&&!e.classList.contains("frozen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(O.getAnimations().forEach(k=>k.cancel()),O.animate([{transform:"translate(0,.35em)",opacity:.28,color:"#ffb95d"},{transform:"translate(0,0)",opacity:1}],{duration:415,easing:"cubic-bezier(.15,.83,.3,1)"})),h(O,B),s.setAttribute("aria-valuetext",B+" "+Math.round(E*100)+"%")}function g(E,U){let B=$t(E),O=U[0],k=U[1],q=!1,V=!1,F=!1,C=!1,I=0,G=null;for(let Ae of U)Ae.muted=!0,Ae.loop=!0;let Y=()=>{if(h(B,C?a.missing:q?a.pause:V?a.resumeFilm:a.watch),B.dataset.ended="false",B.dataset.guide=C?"":q?"pause":"play",!k){let Ae=$t("filmSurface");Ae.dataset.guide=B.dataset.guide,Ae.hidden=C}B.setAttribute("aria-pressed",String(q)),B.setAttribute("aria-disabled",String(C)),C&&(B.removeAttribute("href"),B.closest("figure").dataset.still="true",k||(s.disabled=!0,d(0),s.dataset.guide="",h($t("landmark"),a.stops[0])))},se;function oe(){return se||(se=Promise.all(U.map(async Ae=>{let P=await zs(Ae.dataset.film);Ae.muted=!0,Ae.src=P,await new Promise((Te,ce)=>{Ae.addEventListener("loadedmetadata",Te,{once:!0}),Ae.addEventListener("error",ce,{once:!0}),Ae.load()})})).catch(()=>{C=!0,ae();for(let Ae of U)Ae.hidden=!0;Y()})),se}function ae(){q=!1,I++;for(let Ae of U)Ae.pause();Y()}function W(Ae){!q||Ae!==I||(k&&!k.seeking&&Math.abs(O.currentTime-k.currentTime)>.064&&(k.currentTime=O.currentTime),!k&&O.duration&&!s.matches(":active")&&!O.seeking&&(s.value=Math.round(1e3*O.currentTime/O.duration),v(s.value/1e3)),requestAnimationFrame(()=>W(Ae)))}async function Z(){if(C||q||F)return;let Ae=++I;if(q=!0,V=!0,Y(),await oe(),!(I!==Ae||C)){G!==null&&(O.currentTime=G*Math.max(0,O.duration-.035),G=null);try{await Promise.all(U.map(P=>P.play())),I===Ae&&W(Ae)}catch{I===Ae&&(F=!0,ae())}}}function ie(){F=q,F?ae():Z()}function ue(Ae){Ae?Z():q&&ae()}for(let Ae of U)Ae.addEventListener("error",()=>{C=!0,ae();for(let P of U)P.hidden=!0;Y()});async function xe(Ae){V=!0,G=Ae,v(Ae),Y(),await oe(),G===Ae&&!C&&Number.isFinite(O.duration)&&(O.currentTime=Ae*Math.max(0,O.duration-.035),G=null)}return B.href=mu(O.dataset.film+".mp4"),B.onclick=Ae=>{Ae.preventDefault(),ie()},B.onkeydown=Ae=>{Ae.code==="Space"&&(Ae.preventDefault(),ie())},{play:ie,seek:xe,label:Y,anchor:B,visible:ue}}c=[g("firstPlay",r.slice(0,2)),g("secondPlay",r.slice(2))],$t("filmSurface").onclick=()=>c[1].play(),s.oninput=()=>c[1].seek(+s.value/1e3);let u;n.addEventListener("pointerdown",E=>{E.isPrimary&&E.button===0&&(u={x:E.clientX,y:E.clientY,value:n.value,id:E.pointerId})},!0),n.addEventListener("pointerup",E=>{if(!u||E.pointerId!==u.id)return;let U=u;u=null,Math.hypot(E.clientX-U.x,E.clientY-U.y)<6&&(n.value=U.value,m(),c[0].play())}),n.addEventListener("pointercancel",()=>{u=null});for(let[E,U]of[n,s].entries())U.addEventListener("keydown",B=>{(B.code==="Space"||B.code==="Enter")&&(B.preventDefault(),c[E].play())});let _=[...e.querySelectorAll("article")],x=pu(e,_);function y(){for(let E of c){let U=E.anchor.closest("figure").querySelector(".window").getBoundingClientRect(),B=U.height>0&&U.bottom>0&&U.top<innerHeight;E.visible(!!o&&B&&!document.hidden&&!l)}}let w=lc(i,()=>{l=!0,y(),x.suspend(!0)},()=>{l=!1,x.suspend(!1),y()});function A(){if(!o)return;let E=e.dataset.page||"plexus",U=$t(E),B=U.getBoundingClientRect().top,O=Math.abs(B)<3,k=U.offsetHeight>innerHeight?Math.max(0,-B)/(U.offsetHeight-innerHeight):0;return()=>{if(!o)return;let q=U.offsetTop+(O?0:Math.min(1,k)*Math.max(0,U.offsetHeight-innerHeight));e.scrollTo({top:q,behavior:"instant"}),D()}}document.fonts.ready.then(()=>{o&&!e.dataset.userScroll&&b(o,!1,!1)});for(let E of["pointerdown","wheel","touchstart"])e.addEventListener(E,()=>{e.dataset.userScroll="1"},{passive:!0});let R=0;e.addEventListener("wheel",E=>{if(!o||E.ctrlKey||E.altKey||E.metaKey||!E.deltaY||Math.abs(E.deltaY)<9||innerWidth<941||innerHeight<600||!_.every(k=>k.offsetHeight<=innerHeight+1))return;let B=_.findIndex(k=>k.id===e.dataset.page)+Math.sign(E.deltaY);E.preventDefault();let O=performance.now();O-R<560&&R||_[B]&&(R=O,i(_[B].id))},{passive:!1});for(let E of[n,s])E.addEventListener("pointerdown",()=>{E.closest("figure").getAnimations().forEach(U=>U.finish())});function D(){if(!o)return;x.measure();let E=_.filter(U=>U.getBoundingClientRect().top<innerHeight*.095).at(-1)||_[0];e.dataset.page=E.id,document.body.dataset.paper=E.id==="plexus"?"cream":"night",y()}e.addEventListener("scroll",D,{passive:!0}),document.addEventListener("visibilitychange",y);for(let E of document.querySelectorAll("a[data-page]"))E.addEventListener("click",U=>{U.ctrlKey||U.metaKey||U.altKey||U.shiftKey||(U.preventDefault(),i(E.dataset.page))});function S(E){let U=A();a=Eo[E],w.translate(E);for(let O of document.querySelectorAll("[data-i]"))h(O,a[O.dataset.i]);for(let O of c)O.label();for(let O of["signature","homeSign"])h($t(O),a.name);let B="Chlorida-"+E.toUpperCase()+".pdf";for(let O of document.querySelectorAll("a[data-guide=resume]"))O.href=mu(B),O.download=B,O.setAttribute("aria-label",a.resume);$t("shutter").setAttribute("aria-label",a.photo),n.setAttribute("aria-label",a.compareLabel),s.setAttribute("aria-label",a.routeLabel),t.setAttribute("aria-label",a.nav),e.setAttribute("aria-label",a.title),m(),v(s.value/1e3),o&&(document.title=a.name+" \xB7 "+a.title,U?.())}function b(E,U=!0,B=!0){let O=!!o;if(w.open&&w.close(),o=Us(E)?E:"",!o){e.hidden=!0,y(),document.body.removeAttribute("data-paper"),x.show(!1,U);return}O||(delete e.dataset.userScroll,R=!U&&B?performance.now():0),e.hidden=!1;let k=E==="work"?_[0]:$t(E),q=k.offsetTop,V=matchMedia("(prefers-reduced-motion: reduce)").matches;document.title=a.name+" \xB7 "+a.title,x.show(!0,U),B&&k.querySelector("h2").focus({preventScroll:!0}),e.scrollTo({top:q,behavior:O&&U&&!V?"smooth":"instant"}),D()}return{show:b,translate:S,get page(){return o},get active(){return!!o},refresh:D,pause:x.pause,field:w}}function vu(){let i=!0,e=0,t=0,n=0,s=0,r=0,o=0,a=40,c=1,l=-1,h=Array.from({length:18},()=>({x:0,y:0,t:-8,dx:0,dy:0,size:0})),d=-1,p=0,f=-1,m={px:e,py:t,vx:n,vy:s,motion:r,force:o,past:h,dt:0,aspect:c,clickAge:40,cx:0,cy:0};return(v,g,u,_,x,y,w,A=0)=>{let R=l<0?0:Math.min(.09,Math.max(0,v-l));l=v;let D=u*w*.5,S=_*.5,b=1-Pe(g/.45);if(A!==f&&(f=A,i=!0,r=o=0),(i&&x>0||Math.abs(w-c)>.15)&&(e=D,t=S,n=s=0,i=x<=0,a=40,h.forEach(E=>E.t=-8)),c=w,R>0){let E=e,U=t,B=1-vt(-19*R);e+=(D-e)*B,t+=(S-t)*B;let O=(e-E)/R,k=(t-U)/R,q=1/Math.sqrt(1+(O*O+k*k)*.22);n+=(O*q-n)*(1-vt(-14*R)),s+=(k*q-s)*(1-vt(-14*R));let V=Math.sqrt(n*n+s*s),F=Math.tanh(1.48*V);if(r+=(F-r)*(1-vt(-R*(F>r?11:4.7))),o+=(x*(.37+.63*r)-o)*(1-vt(-R*8.6)),x>.07&&V>.14&&v-d>.064&&g<.12){let C=h[p++%h.length];d=v,C.x=e,C.y=t,C.dx=n,C.dy=s,C.t=v,C.size=r*x}}return y?(a=v-y[2],m.cx=(y[0]-.5)*w,m.cy=y[1]-.5):a=40,Object.assign(m,{px:e,py:t,vx:n*b,vy:s*b,force:o*b,motion:r*b,dt:R,aspect:c,clickAge:a}),m}}function xu(i,e,t,n,s){let r=i.length/4,o=()=>new Float32Array(r),a=o(),c=o(),l=o(),h=o(),d=o(),p=o(),f=o(),m=o(),v=o(),g=o(),u=o(),_=o(),x=o(),y=o(),w=new Int32Array(r),A=new Int32Array(4096),R=new Int32Array(r),D=(V,F,C)=>(V*73856093^F*19349663^C*83492791)&4095,S=o(),b=o(),E=o(),U=o(),B=o(),O=o(),k=o(),q={moving:0,maximum:0,velocity:0};return(V,F,C,I,G)=>{let Y=V.matrixWorldInverse.elements,se=V.projectionMatrix.elements[5]*.5,oe=I.actor.value,ae=I.visitor.value,W=I.glint.value,Z=I.deep.value,ie=1-Pe(C/.52),{dt:ue,aspect:xe,px:He,py:Ae,vx:P,vy:Te,force:ce,motion:Ce,clickAge:fe,cx:Ye,cy:Ue}=G,Ie=(ce>.001||fe<1.32)&&C<.54;A.fill(-1);for(let H=0,K=0;H<r;H++,K+=4){let ee=i[K],_e=e[K+2],le=e[K+3],Ee=t[K+3],pe=i[K+1]+F*le*(.021+Ee*.012)+.19*C*le,de=pe-Math.floor(pe),me=de*2-1,Ge=_e+F*(.36+Ee*.17),Re=me*(ee===5?20:11.4),be=i[K+2],ke=e[K]+te(4.7*de+e[K+1])*1.4,z=.27*Qe(4.7*de+e[K+1]),ve=t[K+1]*.54+.24*te(Ge);ee===0?(ke+=.44-.65*Qe(4*me-.1)+.57*me,z+=.25*te(4*me-.1)+.08,be+=2*te(4.8*de+.04)):ee===2?(Re=me*9,ke=-2.52+e[K]*.65+1.75*me+1.36*te(me*2.9-.04)-.36*te(3.92*de-.8),z=.21+.49*Qe(me*2.9),be+=.95*Qe(me*3.1)):ee===4?(Re=me*7,be+=.18*te(Ge),ke=-1.57+1.34*me-.59*Qe(2.8*me)-e[K],z=.23+.38*te(2.8*me),ve+=.56):ee===3&&(ke+=.27-2.42*Qe(me*3.4+.22),z+=.71*te(me*3.4+.22)),ke+=.22*te(Ge)+t[K]*.19,Re+=.136*te(Ge+_e);let ye=Re-oe.x,we=ke-oe.y,ge=ye*ye+we*we,re=Math.sqrt(ge),De=(1-Pe(re/2.7))*(1-Pe((Math.abs(be-oe.z)-1.7)/4)),We=(1.76+Z)*De/Math.sqrt(.39+ge);Re+=ye*We,ke+=we*We,z+=.18*Qe(Ge)+we*De*.45/Math.sqrt(.39+ge),ye=Re-ae.x,we=ke-ae.y;let je=ye*ye+we*we,Ke=W*vt(-je*.38-.032*(be-ae.z)**2),dt=Ke*1.07/Math.sqrt(.68+je);if(Re+=ye*dt,ke+=we*dt,ve+=.86*Ke+.18*t[K+1],B[H]=.31*te(Ge+.7)+t[K]*.68+.58*Ke+.099*Qe(F*2+_e)+.49*De,O[H]=z,k[H]=ve,ke+=Z*(1.12+t[K+1]*2.4)-C*3,be-=C*8.27,Re-=C*4,ke+=Z*1.4*Math.sign(ke+1.3),ke-=Pe((C-.2)/.53)*(9.24+Math.max(0,ke)),n[K]=Re,n[K+1]=ke,n[K+2]=be,w[H]=-1,!Ie&&u[H]<.002)continue;let $e=Re+a[H],Dt=ke+c[H],ft=be+l[H],xt=-(Y[2]*$e+Y[6]*Dt+Y[10]*ft+Y[14]);if(xt<.56)continue;let Ft=se/xt;if(_[H]=(Y[0]*$e+Y[4]*Dt+Y[8]*ft+Y[12])*Ft,x[H]=(Y[1]*$e+Y[5]*Dt+Y[9]*ft+Y[13])*Ft,Math.abs(_[H])>xe*.5+.37||Math.abs(x[H])>.88)continue;y[H]=xt;let yt=D(Math.floor(_[H]*7),Math.floor(x[H]*7),ee);w[H]=yt,R[H]=A[yt],A[yt]=H}for(let H=0,K=0;H<r;H++,K+=4){if(S[H]=b[H]=E[H]=U[H]=0,w[H]<0)continue;let ee=i[K],_e=e[K+3],le=t[K+3],Ee=_[H],pe=x[H],de=y[H],me=.133+.054*le+.021*Math.min(1,9/de),Ge=Ee-He,Re=pe-Ae,be=Math.min(1.1,Math.pow(9/de,.68)),ke=(Ge*Ge+Re*Re)/(me*me),z=ke<7?vt(-ke*1.36)*ce*be:0,ve=0,ye=Ee-Ye,we=pe-Ue;if(fe>=0&&fe<1.25){let yt=Math.sqrt(ye*ye+we*we)-.31*Math.sqrt(fe);ve=vt(-yt*yt*147)*(1-Pe(fe/1.2))*be}if(z+ve<5e-4&&u[H]<.002&&ke>7)continue;let ge=t[K+1]<0?-1:1,re=Math.tanh((Re-.016*Te)/me*3+ge*.39),De=(z*1.6+ve)*(.86+.28*le),We=0,je=0,Ke=0,dt=0,$e=0,Dt=Math.floor(Ee*7),ft=Math.floor(pe*7);for(let yt=Dt-1;yt<=Dt+1;yt++)for(let St=ft-1;St<=ft+1;St++)for(let Rt=A[D(yt,St,ee)];Rt!==-1;Rt=R[Rt]){if(Rt===H||i[Rt*4]!==ee)continue;let Gt=_[Rt]-Ee,bn=x[Rt]-pe,ln=y[Rt]-de,Xn=1-(Gt*Gt+bn*bn)*53-ln*ln*.112;if(Xn<=0)continue;let pn=Xn*Xn*(Gt*_e>0?1:.52);We+=pn*h[Rt],je+=pn*d[Rt],Ke+=pn*p[Rt],dt+=pn*u[Rt],$e+=pn}let xt=1/(.92+$e),Ft=ie*(.76+.33*le);S[H]=Ft*(z*(1.85*_e+4.8*Ge/me+1.35*P)+ve*ye*22+We*xt*2.3),b[H]=Ft*(z*(11.7*re+1.56*Te)+ve*we*41+je*xt*3.1),E[H]=Ft*(De*(2.6*ge-2.28)+Ke*xt*2),U[H]=ut(De*.85+dt*xt*.61)}let Le=Math.max(1,Math.ceil(ue*100)),Ve=ue/Le,L=0,M=0,J=0;for(let H=0,K=0;H<r;H++,K+=4){let ee=t[K+3],_e=e[K+3],le=.89+ee*.22;for(let Ee=0;Ee<Le;Ee++){let pe=Ve*le;h[H]+=(S[H]-h[H]*5.85-a[H]*9.3)*pe,d[H]+=(b[H]-d[H]*5.45-c[H]*9.6)*pe,p[H]+=(E[H]-p[H]*5.1-l[H]*8.15)*pe,a[H]+=h[H]*pe,c[H]+=d[H]*pe,l[H]+=p[H]*pe,u[H]+=(U[H]-u[H])*Ve*(U[H]>u[H]?9.2:3.85);let de=_e*d[H];f[H]+=(.82*Math.tanh(de*.97)-f[H])*Ve*8.6,v[H]+=(.63*Math.tanh(p[H]*_e)-v[H])*Ve*7.1,m[H]+=(.69*Math.tanh(de*1.52)-m[H])*Ve*6.35,g[H]+=Ve*6.6*u[H],g[H]>6.28318530718&&(g[H]-=6.28318530718)}n[K]+=a[H]*ie,n[K+1]+=c[H]*ie,n[K+2]+=l[H]*ie,n[K+3]=u[H]*ie,s[K]=O[H]+f[H]*ie,s[K+1]=B[H]+v[H]*ie,s[K+2]=k[H]+m[H]*ie,s[K+3]=g[H]}return q}}var vg=ci+`
varying vec3 P,N;
varying vec2 W;
uniform vec3 dye;
uniform float edge;
uniform float flourish;
uniform float phase;
uniform vec4 contact;
uniform float wide;
void main(){
 vec3 n=normalize(N),e=normalize(cameraPosition-P);
 if(dot(n,e)<0.)n=-n;
 float u=W.x,v=W.y;
 float strip=abs(v-.5)*2.;
 float rib=sin(u*1580.+sin(157.*v));
 float weft=cos(v*184.);
 vec3 l=normalize(vec3(.44,.82,.39));
 vec3 r=reflect(-e,n);
 float h=pow(max(0.,dot(n,normalize(l+e))),6.);
 float f=1.-abs(dot(e,n));
 float gloss=pow(sat(dot(normalize(vec3(-.72,.23,-.35)),r)),7.);
 float top=sat(dot(n,l)*.5+.55);
 float selvedge=smoothstep(.86,.90,strip)*(1.-smoothstep(.939,.959,strip));
 vec3 color=mix(dye*.46,dye*1.14,top);
 color+=vec3(.11,.055,.025)*h+gloss*vec3(.24,.17,.22);
 color=mix(color,vec3(1.,.76,.44),.41*selvedge);
 color*=.967+.037*weft+.034*rib;
 if(edge<.1){
   float hem=smoothstep(.55,.63,strip)*(1.-smoothstep(.72,.76,strip));
   color+=vec3(.48,.51,.29)*hem*(.63+.36*cos(758.*u));
   color+=vec3(.36,.52,.33)*smoothstep(.965,.99,cos(239.*u))*smoothstep(.16,.33,strip)*.29;
   float throwLight=exp(-pow(abs(u-phase)*6.,2.));
   float stitch=fract(u*71.);
   float notch=abs(abs(v-.5)*5.7-abs(stitch-.5)*1.7);
   float thread=(1.-smoothstep(.085,.132,notch))*(1.-smoothstep(.24,.33,strip));
   color+=vec3(.69,.418,.13)*thread*flourish*.72;
   color+=vec3(.29,.133,.037)*throwLight*flourish;
   float tip=1.-smoothstep(.0,.032,u);
   color=mix(color,vec3(1.,.69,.2)*(.75+.17*cos(644.*u)),.37*tip);
 }
 color+=vec3(1.,.42,.21)*pow(f,4.)*.36;
 color+=vec3(.98,.47,.13)*exp(-abs(u-phase)*46.)*.66;
 if(edge>.1){
   float rope=sin(v*18.84956+u*444.);
   color*=.9+.11*rope;
   color+=vec3(.21,.16,.09)*pow(.5+.5*rope,7.);
 }
 if(edge<.1&&contact.w>.001){
   float worldX=(gl_FragCoord.x/contact.w-.5)*wide;
   float gap=(worldX-contact.x*wide);
   float dark=exp(-gap*gap*177.)*.57+exp(-gap*gap*767.)*.172;
   color*=1.-dark*contact.y;
   float wet=exp(-abs(worldX-contact.z*wide)*23.);
   color+=vec3(.39,.21,.08)*wet*contact.y;
 }
 gl_FragColor=vec4(color,1.);
}`;function Ri(i,e,t,n,s=180,r=7){let o=new It,a=new Float32Array((s+1)*(r+1)*3),c=[],l=[];for(let w=0;w<=s;w++)for(let A=0;A<=r;A++){let R=w*(r+1)+A;c.push(w/s,A/r),w*A&&l.push(R-r-2,R-1,R-r-1,R-r-1,R-1,R)}o.setAttribute("position",new Ct(a,3).setUsage(Yi)),o.setAttribute("uv",new Pt(c,2)),o.setIndex(l);let h=new ot({uniforms:{...e,edge:{value:t},dye:{value:st(...n)},phase:{value:-1},flourish:{value:0}},side:Lt,vertexShader:"varying vec3 P,N;varying vec2 W;void main(){P=position;W=uv;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:vg}),d=new rt(o,h);d.frustumCulled=!1,i.add(d);let p=st(),f=st(),m=st(),v=st(),g=st(),u=st(),_=st(),x=s===192&&t===0?new Float32Array(4*(s+1)):null,y=x&&new Float32Array(x.length);return function(A,R,D,S,b,E,U,B=-1,O=0,k=0,q=null){if(d.visible=b>.002,!d.visible)return;h.uniforms.phase.value=B,h.uniforms.flourish.value=O,p.set(1,0,0).applyQuaternion(R.quaternion),f.set(0,1,0).applyQuaternion(R.quaternion),m.set(0,0,1).applyQuaternion(R.quaternion);let F=new ar(A.map(([I,G,Y])=>st(I*D,G*S,Y*S))).getPoints(s);if(x&&q){let{dt:I,px:G,py:Y,vx:se,vy:oe,force:ae,clickAge:W,cx:Z,cy:ie}=q,ue=Math.max(1,Math.ceil(I*120)),xe=I/ue,He=1-Pe(e.turn.value/.31),Ae=R.position.distanceTo(R.userData.pivot);for(let P=1;P<=s;P++){let Te=F[P],ce=Ae/(Ae-Te.z)/S,Ce=Te.x*ce,fe=Te.y*ce,Ye=Ce-G,Ue=fe-Y,Ie=He*ae*vt(-43*(Ye*Ye+Ue*Ue)),Le=0;W>=0&&W<1.15&&(Le=He*vt(-((Math.hypot(Ce-Z,fe-ie)-.31*Math.sqrt(W))**2)*140)*(1-Pe(W/1.15)));let Ve=4*P;x[Ve+2]=(Ie*(.81*se+2.25*Ye)+Le*(Ce-Z)*1.6)*Pe(P/17),x[Ve+3]=(Ie*(1.55*oe+4.76*Ue+.21)+Le*(fe-ie)*2.8)*Pe(P/17)}for(let P=0;P<ue;P++){for(let Te=1;Te<=s;Te++){let ce=4*Te,Ce=Math.min(ce+4,4*s);for(let fe=0;fe<2;fe++){let Ye=ce+fe,Ue=x[Ye],Ie=x[Ye-4]+x[Ce+fe]-2*Ue;y[Ye]+=(x[Ye+2]+Ie*2780-16*Ue-4.91*y[Ye])*xe}}for(let Te=4;Te<=4*s;Te+=4)x[Te]+=xe*y[Te],x[Te+1]+=xe*y[Te+1]}for(let P=1;P<=s;P++){let Te=F[P],ce=P*4;Te.x+=S*x[ce]*He,Te.y+=S*x[ce+1]*He,Te.z+=S*He*(.41*x[ce]-.22*x[ce+1])}}if(O>.01&&t===0&&s===192){let I=e.turn.value,G=1-Pe((I-.12)/.67),Y=Pe((I-.382)/.082)*(1-Pe((I-.67)/.124));if(Y>0){let se=R.position.distanceTo(R.userData.pivot),oe=0,ae=0,W=0;for(let Z=55;Z<186;Z++){let ie=F[Z],ue=se/(se-ie.z),xe=ie.x*ue/D,He=ie.y*ue/S,Ae=xe*D/S,P=-.092+.013*te(Ae*7+E*.97)+.006*te(Ae*18-E*1.2)+.763*G+G*(.061*te(Ae*16+3*I)+.094*Ae),Te=vt(-(((P-He)/.028)**2)-((xe+.296)/.158)**2);ae+=xe*Te,W+=P*Te,oe+=Te}oe>1e-4&&e.splash.value.set(ae/oe,W/oe,Y*Pe(oe/3.2))}}let C=0;for(let I=0;I<=s;I++){let G=I/s,Y=F[I],se=g.subVectors(F[Math.min(s,I+1)],F[Math.max(0,I-1)]).normalize();v.set(-se.y,se.x,0).normalize(),_.crossVectors(se,v).normalize();let oe=(.73*te(G*15.3+E*.87)+.59*te(G*9.2-E*.31)+.87*G+.43)*(1-.59*e.deep.value);x&&(oe+=y[4*I+1]*1.8*(1-Pe(e.turn.value/.31)));let ae=S*U*b*(t?1:1-.41*G+.12*te(12*G))*(1-.18*Pe((G-.84)/.16));if(O>0){let W=vt(-((G-k)**2)/.043);oe=qe(oe,.54*te(13.7*(G-k)+.37)+.23*te(G*27-E*.6)+.21,O),ae*=1+O*(.21+W*1.78)}for(let W=0;W<=r;W++){let Z=W/r,ie=t?Z*Xt:oe+(Z-.5)*.24,ue=t?ae:ae*(Z-.5)*2;u.copy(Y).addScaledVector(v,ue*Qe(ie)).addScaledVector(_,ue*te(ie)),u.applyQuaternion(R.quaternion).add(R.userData.pivot),a[C++]=u.x,a[C++]=u.y,a[C++]=u.z}}o.attributes.position.needsUpdate=!0,o.computeVertexNormals()}}function yu(i,e){let t=Ri(i,e,0,[.96,.196,.059],192,10),n=Ri(i,e,0,[1.09,.254,.056],130,11),s=[Ri(i,e,1,[1,.616,.203],85,6),Ri(i,e,1,[1,.745,.314],85,6)],r=Array.from({length:6},(l,h)=>Ri(i,e,1,h%3?[1.1,.328,.074]:[1.13,.718,.32],50,5)),o=Array.from({length:5},(l,h)=>Ri(i,e,1,h%2?[1.21,.56,.091]:[1.19,.811,.277],22,5)),a=Ri(i,e,1,[1.12,.37,.075],90,10),c=Ri(i,e,1,[.45,.828,.88],90,10);return({time:l,t:h,water:d,camera:p,width:f,height:m,x:v,y:g,mob:u,fit:_,phase:x,main:y,ghost:w,info:A,score:R,rest:D})=>{let S=(Le,Ve=.04)=>te(l*.84+Le)*Ve,b=[v,g,-.021],E=u?[b,[v+.208,g-.08,.003],[.514,.088,-.07],[.28,.197,-.156],[-.264,.19+S(0),-.35],[-.44,.286+S(1),-.23],[-.157,.327+S(2),.074],[.24,.263+S(3),.149],[.62,.374+S(4),.21],[.87,.797+S(4),.04],[-.15,1.32,-.16],[-1.95,1.76,-.23]]:[b,[v+.18,g-.105+S(0,.025),-.051],[.496,.077+S(.4),-.14],[.369,.219+S(.9),-.26],[.108,.23+S(1.7),-.29],[-.109,.249+S(2,.023),-.074],[-.278,.198+S(2.4,.032),.081],[-.315,.266+S(2.8,.031),.19],[-.262,.273+S(3.2),.23],[-.326,.148+S(3.7,.029),.26],[-.45,.129+S(4),.206],[-.69,.348+S(4.4),.177]],U=Pe((h-.56)/.42),{start:B,base:O,q:k,pos:q,apex:V}=A;e.contact.value.set(q[0],h>.8?1-Pe((Math.abs(q[1]-O)-.031)/.069):0,B,e.viewWidth.value);let C=(R<115?Pe((k-.565)/.034):0)*(-.015*Math.sin(Math.PI*Pe((k-.596)/.093))+.004*Math.sin(D*12.7)*Math.exp(-D*3.39)),I=Pe((h-.458)/.471),G=O+.026,Y=V[0]-(u?.116:.089),se=V[0],oe=Le=>G+C*Math.exp(-(((Le-se)/.126)**2))+.101*(Le-se)**2+.011*Math.sin((Le-se)*9.4+l)*Math.min(.6,Math.abs(Le-se)*2.5),ae=(1-I)*.51,W=Array.from({length:18},(Le,Ve)=>{let L=Y+Ve/17*.72,M=te(Fe*I)*vt(-((Ve/17-.055)**2)*9.1)*(u?.46:1);return[L+ae,oe(L)-ae*.25+M*(.094*te(I*7+Ve*.65)-.064),-.008-.09*(L-se)**2+M*.26]});n(W,p,f,m,I,l,.0131,I<1?1-I:-1,te(Fe*I)*.51,.18);for(let Le=0;Le<2;Le++)s[Le](W.map(([Ve,L,M],J)=>[Ve,L+.0072*(Le?1:-1)*(.36+.61*Math.cos(J*.46)),M+.008]),p,f,m,I,l,.00124);for(let Le=0;Le<r.length;Le++){let Ve=Array.from({length:9},(L,M)=>{let J=M/8;return[Y+ae-J*(.019+.013*Math.sin(Le*12+.18*l)),W[0][1]+(Le-3)*.002+J*(.005*Math.sin(l*3.7+Le+J*6.2)-.024*J-.006*Math.cos(Le)),W[0][2]+.002*(Le-3)]});r[Le](Ve,p,f,m,I,l,86e-5)}let Z=.75-.43*Pe((h-.26)/.53),ie=Pe((h-.128)/.332)*(1-Pe((h-.526)/.324)),ue=u?.68:1,xe=u?.58:1,He=[b,[v+.148,g-.072,-.104],[.514,.089,-.067],[.518,-.105*ue,.112],[.312,-.242*ue,.264],[.017,-.231*ue,.421],[-.194,-.068*ue,.56*xe],[-.26,.092*ue,.725*xe],[-.181,.175*ue,.669*xe],[-.105,.056*ue,.526*xe],[-.318,-.019*ue,.322*xe],[-.709,.172*ue,.085]],Ae=[b,[v+.099,g-.057,-.12],[v+.117,g-.135,-.041],[v+.061,g-.195,.013],[v-.022,g-.213,.16],[v-.155,-.118*ue,.31*xe],[-.286,.015*ue,.37*xe],[-.368,.031*ue,.26*xe],[-.457,-.071*ue,.16*xe],[-.562,-.114*ue,.031],[-.724,.015,-.03],[-.97,.1,-.068]],P=E.map((Le,Ve)=>{let L=Ve/(E.length-1),M=1-Pe((h-.764-L*.089)/.16),J=.045*te(10.3*L-11.2*h-1.6)*M;return[B-.76*L,O-.027*te(L*9-l*.4)*L+.085*L*L+J,-.035*L+.048*M*te(L*13+.2)]});if(E=E.map((Le,Ve)=>{let L=Ve/11,M=Pe((h-.113-.063*(1-L))/.307),J=Pe((h-.408-(1-L)*.067)/.23),H=Pe((h-.602-.097*(1-L))/.218),K=.032*te(Fe*H)*te(9.4*L-.3),ee=Le.map((_e,le)=>qe(qe(qe(_e,He[Ve][le],M),Ae[Ve][le],J),P[Ve][le],H));if(ee[1]+=K*ue,Ve>6){let _e=te(Fe*J)**2;ee[0]-=_e*[.064,.132,.209,.172,.07][Ve-7],ee[1]+=_e*[.017,.047,.052,.025,0][Ve-7]*ue}return ee}),h>.12&&h<.96){let Le=Pe((h-.469)/.172)*(1-Pe((h-.85)/.11));for(let Ve=0;Ve<2;Ve++)E=E.map((L,M)=>{if(!M||M===E.length-1)return L;let J=.159*Le;return L.map((H,K)=>H+J*(E[M-1][K]+E[M+1][K]-2*H))})}e.splash.value.set(0,0,0),t(E,p,f,m,1,l,qe(.0124,.0126,U),h>.105&&h<.98?1.19-1.33*h:-1,ie*(u?.73:1),Z,d);let{caught:Te,broken:ce,span:Ce}=A.support,fe=Te?A.mark:q,Ye=Pe(Ce*5.5),Ue=ce?vt(-Math.max(0,k-.115)*20):0,Ie=ce?y:w;for(let Le=0;Le<o.length;Le++){let Ve=Le*2.39,L=(Le-2)*.0043,M=Array.from({length:10},(J,H)=>{let K=H/9,ee=K*K*(.009+.004*Le),_e=.013*te(Ve+K*3.1+l*2.2)*K,le=B+K*(.011+.012*(1+te(Ve+l*.7+K*.94))+.022*Ue),Ee=O+L+_e-ee-.026*Ue*K,pe=qe(O,fe[1],K)+L*(1-K)+te(Fe*K)*(.007*te(Ve+l*2.4+K*5.4)-.002);return[qe(le,qe(B,fe[0],K),Ye),qe(Ee,pe,Ye),.0029+.0013*Le]});o[Le](M,p,f,m,Pe((h-.84)/.14),l,(u?84e-5:.00103)*(1+.23*Ye),Ce>0?Ce:-1)}a(y||[],p,f,m,y&&!ce?1:0,l,.0025,x),c(Ie||[],p,f,m,Ie?1:0,l,ce?.00268:.0021,x)}}var es=115,Hn=(i,e)=>i<=0||e&&i<es;function xg(i,e){let t=e*1e3,n=i>0&&i<es&&t>=i,s=Math.min(t,i);return{caught:n,span:s>0&&s<es?s/es:0,broken:i>=es&&t>=es}}var yg=i=>i?.005:-.007;function Pi(i,e,t){let n=t?-.176:-.181,s=t?.265:.592,r=t?.183:.28,o=.151,a=t?.235:.244,c=.001*i,l=.694,h=.596,d=yg(t),p=Math.min(l,-.219+Math.max(0,e)*(l+.219)),f=(_,x)=>{let y=Hn(i,x),w=_<0?n+_*s:n+(r-n)*ut(_/l);if(y&&_>.34){let D=ut((_-.34)/(h-.34)),S=(r-n)/l,b=n+.34*S;w=qe(b,r-.036,Pe(D))+S*(h-.34)*D*(1-D)**2}else if(_>.525){let D=ut((_-.525)/.169);w-=.036*D*D}let A=d,R=D=>a*ut(D/.613)**1.79;if(y&&_>c){let D=ut((_-c)/(h-c));A+=o*4*D*(1-D)-R(c)*(1-D)+.026*D,_>h&&(A-=.015*te(Fe*ut((_-h)/.093)))}else A-=R(_);return[w,A]},m=f(p,!0),v=f(p,!1);function g(_){let x=Math.min(0,c),y=e<0?c:p;if(Hn(i,_)&&(y=Math.min(y,h)),e<0||y<=x+1e-5)return null;let w=[];for(let A=0;A<=49;A++){let[R,D]=f(qe(x,y,A/49),_);w.push([R,D,-.008])}return w}let u=i>0&&i<es&&p>c;return{start:n,base:d,end:r,speed:s,support:xg(i,p),pos:m,other:v,main:g(!0),ghost:u?g(!1):null,split:u,apex:f(l,!0),miss:f(l,!1),mark:f(c,!0),q:p}}function _u(){let i=[],e=[],t=[];function n(a,c,l,h){let d=i.length/3;for(let p=0;p<=c;p++)for(let f=0;f<=a;f++){let m=f/a,v=p/c;i.push(...h(m,v)),e.push(m,v,l);let g=d+p*(a+1)+f;f*p&&t.push(g-a-2,g-a-1,g-1,g-1,g-a-1,g)}}let s=a=>(.011+.156*Math.pow(Math.max(0,te(a*Fe)),.68))*(1.07-.7*a),r=(a,c)=>[.473-.837*a,.018*te(Fe*a)+s(a)*Qe(c),s(a)*.72*te(c)];n(23,16,0,(a,c)=>r(a,c*Xt));for(let a of[-1,1]){let c=function(l,h,d,p,f,m,v){n(9,6,l,(g,u)=>[h+f*Qe(g*Xt)*te(u*Fe),d+m*te(g*Xt)*te(u*Fe),a*(p+v*Qe(u*Fe))])};n(8,3,1,(l,h)=>[-.342-(.19+.075*(1-a)*.5)*l*(1.02-h*.9),a*(.011+.171*l-.028*h*l**2)*(a<0?1.31:1),.012*te(l*Fe)*h]),n(16,7,2,(l,h)=>{let d=.27-.184*l,p=te(l*Fe*.85+.18)**.77,f=.482*p*(1.08-.42*l),m=h*f;return[d-(.215+.24*p)*h+.073*te(h*Fe)-l*.115*h,.016+.16*m+.116*m*m+.032*te(l*Fe)*te(h*Fe)+.013*te(l*Fe*12)*h,a*(.064+m)]}),n(6,4,3,(l,h)=>[-.088-.08*l-.208*h,-.043-.036*h,a*(.041+.124*h*te(l*Fe*.92))]),c(4,.333,.047,.069,.037,.039,.014),c(5,.338,.046,.078,.026,.026,.016),c(6,.346,.057,.091,.007,.008,.004)}n(9,3,3,(a,c)=>[-.12-.158*a-.09*c,s(.69+.19*a)+c*.072*te(a*Fe)**.65,0]);let o=new It;return o.setAttribute("position",new Pt(i,3)),o.setAttribute("skin",new Pt(e,3)),o.setIndex(t),o.computeVertexNormals(),o}function Mu(i,e){let t=_u(),n=Ci(228),s=[],r=[],o=[];function a(v,g,u,_,x,y,w,A){for(let R=0;R<g;R++){let D=n(),S=n(),b=()=>n()+n()+n()-1.5;s.push(v,(R+n())/g,u+b()*y*1.6,_*(.58+.9*D**2)),r.push(x+b()*y,w+b()*.097,n()*Xt,A),o.push(b(),b(),n(),S)}}a(0,146,-4.21,.69,.1,1.17,-.1,1),a(1,236,-7.2,.46,1.52,1.63,.23,-1),a(2,36,1.49,1.12,-.7,.93,0,1),a(3,104,-4.8,.5,-1.8,.94,.7,-1),a(4,8,3.27,1.25,0,.62,1,1),a(5,375,-15,.61,1.31,5.2,.7,1);let c=new Yn;c.index=t.index;for(let[v,g]of Object.entries(t.attributes))c.setAttribute(v,g);for(let[v,g]of Object.entries({profile:s,flow:r,bank:o}))c.setAttribute(v,new zn(new Float32Array(g),4));c.instanceCount=r.length/4;let l=new Float32Array(r.length),h=new Float32Array(r.length);for(let[v,g]of Object.entries({shoal:l,helm:h}))c.setAttribute(v,new zn(g,4).setUsage(Yi));let d=xu(s,r,o,l,h),p=ci+`
 attribute vec3 skin;
 attribute vec4 profile,flow,bank,shoal,helm;
 varying vec3 P,N,S;
 varying vec4 pigment;
 uniform vec3 touch,actor,visitor;
 uniform float glint;
 uniform float wide,stir,turn;
 mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){
  vec3 p=position,n=normal,at=shoal.xyz;
  float slope=helm.x,heading=helm.y,roll=helm.z,dash=shoal.w;
  float a=flow.z+clock*(.36+bank.w*.17);
  float f=.5-position.x;
  float osc=clock*5.3+flow.z+helm.w;
  float pulse=sin(f*5.2+osc)*(.142+.079*dash);
  p.z+=pulse*f*f;
  p.x+=.048*f*f*(1.-cos(4.4*pulse));
  if(skin.z==2.){
   p.y+=skin.y*(.078*sin(a*3.9)+dash*(.069*sin(osc-1.6*skin.y)-.049));
   p.x-=dash*.083*skin.y;
   p.z*=1.-dash*.16*skin.y;
  }
  n.xz=rot(.29*f*sin(osc+f*5.2))*n.xz;
  mat2 r1=rot(roll),r2=rot(heading+(flow.w<0.?3.14159265:0.)),r3=rot(slope);
  p.yz=r1*p.yz;p.xz=r2*p.xz;p.xy=r3*p.xy;
  n.yz=r1*n.yz;n.xz=r2*n.xz;n.xy=r3*n.xy;
  float size=profile.w*(.88+.12*sin(flow.z));
  S=skin;P=p*size+at;N=n;
  pigment=vec4(bank.z,bank.w,position.y,position.z);
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,f=ci+`
 varying vec3 P,N,S;
 varying vec4 pigment;
 void main(){
  vec3 n=normalize(N),e=normalize(cameraPosition-P);
  if(dot(n,e)<0.)n=-n;
  vec3 l=normalize(vec3(.4,.96,-.28));
  float u=S.x,v=S.y,part=S.z;
  float h=cos(v*6.283185);
  vec3 ref=reflect(-e,n);
  float k=sat(ref.y*.62+.61);
  float shimmer=.5+.5*sin(P.x*5.+sin(P.z*3.+clock*.44)*2.8+P.y*4.+clock*.41);
  float ao=.21+.78*smoothstep(-.86,.75,dot(l,n));
  float side=pow(1.-sat(dot(e,n)),3.);
  vec3 silver=mix(vec3(.13,.41,.53),vec3(.88,.9,.79),k);
  vec3 tint=mix(vec3(.2,.72,.76),vec3(.98,.68,.39),pigment.r);
  vec3 reflection=vec3(1.,.98,.83)*pow(sat(dot(normalize(vec3(.28,.92,-.19)),ref)),19.);
  reflection+=vec3(.38,.85,.96)*pow(k,9.)*(.46+.47*shimmer);
  float stripe=smoothstep(.15,.55,h);
  vec3 col=mix(silver,vec3(.022,.15,.28),stripe);
  float sc=cos(u*214.+sin(v*140.)*1.8);
  col*=.94+.07*sc;
  col+=tint*.51*exp(-abs(h-.087)*13.);
  col*=1.-.49*exp(-abs(u-.224+.04*h*h)*115.);
  col*=1.-.28*exp(-abs(u-.24+.04*h*h)*143.);
  col=mix(col,vec3(.89,.82,.59),smoothstep(.77,1.,-h)*.59);
  col=col*(.4+.57*ao)+reflection*(.31+.51*shimmer)+side*vec3(.38,.62,.65);
  if(part>.5){
   float filament=pow(abs(cos(3.14159*(part==2.?11.*u:6.*v))),16.);
   vec3 shell=mix(vec3(.019,.213,.31),tint,smoothstep(.03,1.,v));
   if(part==1.)shell=mix(vec3(.03,.46,.54),tint,u*.86);
   col=shell*(.69+.41*ao)+tint*.42*filament+.52*reflection;
   if(part==2.)col+=.5*pow(v,15.)+.27*pow(1.-u,13.);
   if(part==4.)col=vec3(.97,.71,.29)*(.35+ao);
   if(part==5.)col=vec3(.012,.036,.048)+reflection*.16;
   if(part==6.)col=vec3(.97,.99,.85);
  }
  float d=length(cameraPosition-P);
  float light=.62+.37*smoothstep(-2.,2.,P.y)+shimmer*.26;
  col*=light;
  col*=1.-.38*deep;
  col+=vec3(.85,.84,.68)*pow(sat(dot(normalize(vec3(.24,.56,.14)),ref)),42.)*(.44+.56*shimmer);
  col+=vec3(.05,.12,.17)*exp(-9.*abs(h-.087));
  gl_FragColor=vec4(fogColor(col,P,d),1.);
 }`,m=new rt(c,new ot({uniforms:e,side:Lt,vertexShader:p,fragmentShader:f}));return m.frustumCulled=!1,i.add(m),(v,g,u,_)=>{let x=d(v,g,u,e,_);c.attributes.shoal.needsUpdate=c.attributes.helm.needsUpdate=!0}}function bu(i,e){let t=_u(),n=new Yn;n.index=t.index;for(let[d,p]of Object.entries(t.attributes))n.setAttribute(d,p);let s=Ci(99283),r=[],o=[];for(let d=0;d<36;d++){let p=d<9?0:d<22?1:2;r.push(.052*p+.0079*d+s()*.16,.67+s()*.38,.44+s()*.61,s()),o.push(s(),s(),s(),p)}n.instanceCount=r.length/4;for(let[d,p]of Object.entries({timing:r,wing:o}))n.setAttribute(d,new zn(new Float32Array(p),4));let a={wave:{value:0},span:{value:0},range:{value:0},shotHeight:{value:0},...e},c=`
 attribute vec3 skin;
 attribute vec4 timing,wing;
 uniform float wave,span,range,shotHeight,wide,clock;
 varying vec3 direction,fig;
 varying vec4 detail;
 mat2 rot(float q){float c=cos(q),s=sin(q);return mat2(c,s,-s,c);}
 void main(){
  float a=(wave-timing.x)/timing.y;
  if(a<0.||a>1.){gl_Position=vec4(3.,3.,1.,1.);return;}
  float close=wing.z,large=pow(close,3.);
  float peak=(.101+.106*timing.z+.051*large-.024*wing.w);
  float from=-.436+.138*wing.x+.035*wing.w;
  float dx=(.324+.228*wing.y+.045*wing.w)*span;
  float x=from+dx*a;
  float y=-.114+peak*(4.*a*(1.-a));
  float d=range*(1.12+.47*(1.-close)+.18*wing.x-.159*a);
  float len=(.013+.022*large+.022*timing.w*large)*mix(.65,1.,smoothstep(.42,1.3,wide));
  float theta=atan(4.*peak*(1.-2.*a),dx*wide);
  float flap=sin(21.*a+wing.x*9.);
  float sweep=sin(3.14159265*a);
  vec3 p=position,n=normal;
  if(skin.z==2.){
   mat2 v=rot(sign(p.z)*(.27+.6*flap-.73*(1.-sweep)));
   p.yz=v*p.yz;n.yz=v*n.yz;
   p.x-=.21*(1.-sweep)*skin.y;
  }
  p.z+=.126*sin(32.*a-4.1*(.42-p.x)+wing.z*9.)*pow(max(.0,.37-p.x),2.);
  mat2 r=rot(-.81+1.79*timing.w+.39*flap),h=rot(-.39+.31*wing.y),tilt=rot(theta);
  p.yz=r*p.yz;p.xz=h*p.xz;p.xy=tilt*p.xy;
  n.yz=r*n.yz;n.xz=h*n.xz;n.xy=tilt*n.xy;
  direction=n;fig=skin;
  vec3 eye=vec3(x*wide*shotHeight*d/range,y*shotHeight*d/range,-d)+p*len*shotHeight*d/range;
  gl_Position=projectionMatrix*vec4(eye,1.);
  detail=vec4(x,y+p.y*len,close,wing.x);
 }`,l=`
 uniform float clock,wide;
 varying vec3 direction,fig;
 varying vec4 detail;
 void main(){
  vec3 n=normalize(direction);
  if(!gl_FrontFacing)n=-n;
  float x=detail.x*wide;
  float lip=-.094+.013*sin(7.*x+.97*clock)+.006*sin(18.*x-1.2*clock);
  if(detail.y<lip)discard;
  float sun=exp(-abs(x+.054)*4.);
  vec3 key=normalize(vec3(-.2,.71,-.81));
  float spec=pow(abs(dot(n,normalize(vec3(-.39,.86,.27)))),9.);
  float edge=pow(1.-abs(n.z),2.6);
  float hair=pow(.5+.5*cos(fig.x*64.),8.);
  float back=.5+.5*dot(n,key);
  vec3 blue=vec3(.06,.172,.241),cream=vec3(1.,.79,.511);
  vec3 color=mix(blue,vec3(.427,.476,.485),.44*back+.24*(1.-detail.z));
  color+=vec3(.24,.119,.052)*sun;
  if(fig.z>0.5&&fig.z<3.5)color=mix(color,cream,.19+.25*hair+.21*sun);
  if(fig.z==5.)color=vec3(.064,.106,.12);
  color+=cream*(spec*.86+edge*.467+.17*back*sun);
  color=mix(color,vec3(.987,.786,.567),.35*(1.-detail.z));
  gl_FragColor=vec4(color,1.);
 }`,h=new rt(n,new ot({uniforms:a,side:Lt,vertexShader:c,fragmentShader:l}));return h.frustumCulled=!1,i.add(h),({t:d,q:p,rest:f,height:m,dist:v,mobile:g,plate:u})=>{let _=(p-.27)*2.822+f;h.visible=d>.993&&!u&&_>.001&&_<1.72,a.range.value=v,a.shotHeight.value=m,a.wave.value=_,a.span.value=g?.902:1.04}}function Su(i,e,t,n){let s=new ot({uniforms:{...e,sky:{value:t},harbour:{value:n||null},built:{value:n?1:0}},depthWrite:!1,transparent:!0,vertexShader:"varying vec2 tile;void main(){tile=uv;gl_Position=vec4(position.xy,.999965,1.);}",fragmentShader:ci+`
 uniform sampler2D sky,harbour;
 uniform float built;
 uniform vec3 splash;
 uniform float wide,turn;
 varying vec2 tile;
 const float pi=3.14159265359;
 float swell(vec2 p){
  mat2 r=mat2(1.47,-1.23,1.23,1.47);
  vec2 a=vec2(.24,.17)*clock;
  float n=.46*noise(p+a);
  p=r*p;n+=.236*noise(p-a);
  p=r*p;n+=.129*noise(p+a*1.6);
  p=r*p;n+=.072*noise(p-a*.65);
  p=r*p;n+=.038*noise(p+a);
  return n;
 }
 float island(float u,float cut){
  float k=abs(u);
  float mask=smoothstep(.22,.74,k);
  float tx=u*4.8+cut;
  float v=.58*noise(vec2(tx,4.))+ .23*noise(vec2(3.1*tx,6.))+.125*noise(vec2(8.7*tx,1.))+.073*noise(vec2(19.2*tx,9.))+.046*noise(vec2(62.*tx,1.));
  return .149*mask*pow(v,1.5);
 }
 vec3 backdrop(vec2 p){
  float ey=max(.0,p.y);
  vec2 coord=vec2(.484+p.x*.39+sin(.059*clock)*.004,.008+ey*1.39);
  vec3 air=texture2D(sky,coord).rgb;
  vec2 sun=vec2(-.054,.103);
  float d=distance(p,sun);
  air=mix(air*.934,vec3(.039,.219,.394),.41*smoothstep(.19,.62,ey));
  air+=vec3(.264,.179,.069)*exp(-d*6.8);
  air+=vec3(.36,.32,.115)*exp(-d*20.);
  air=mix(air,vec3(1.38,1.29,.993),1.-smoothstep(.043,.046,d));
  float far=island(p.x+.10,21.);
  float near=island(p.x-.015,6.)*.77;
  air=mix(air,vec3(.454,.33,.396)+vec3(.35,.25,.19)*exp(-d*2.),.74*(1.-smoothstep(far-.001,far+.001,p.y)));
  air=mix(air,vec3(.089,.207,.28)+vec3(.355,.18,.082)*exp(-d*2.7),.91*(1.-smoothstep(near-.0008,near+.0008,p.y)));
  return air;
 }
 void main(){
  float outOfWater=smoothstep(.12,.79,turn);
  if(outOfWater<.0005)discard;
  vec2 p=vec2((tile.x-.5)*wide,tile.y-.5);
  float move=1.-outOfWater;
  float lip=-.094+.013*sin(p.x*7.+clock*.97)+.006*sin(p.x*18.-clock*1.2);
  lip+=.004*noise(vec2(p.x*25.+clock,clock*.35));
  lip+=.763*move+move*(.061*sin(p.x*16.+3.*turn)+.094*p.x);
  float radius=abs(p.x-splash.x*wide);
  float lift=splash.z*exp(-radius*19.);
  lip+=lift*(.017+.007*sin(173.*radius-18.*turn));
  float water=p.y-lip;
  float h=-.002+.55*move;
  float y=p.y-h;
  float warp=(.008+.06*move)*exp(-abs(water)*26.);
  vec2 q=vec2(p.x+.052*move+warp*cos(7.*p.x),y+.21*warp);
  vec3 c=backdrop(q);
  c=mix(c,vec3(1.,.809,.541),.81*exp(-abs(q.y)*670.)*exp(-abs(q.x+.052)*6.8));
  if(built>.5&&y>-.019&&y<.219){
   vec4 pier=textureLod(harbour,vec2(.5+q.x/wide,(q.y+.03)*4.),.48+.38*move);
   float line=smoothstep(-.012,-.003,y);
   c=c*(1.-pier.a*line)+pier.rgb*line;
  }
  if(y<.001){
   float dy=max(.0004,-y);
   float v=1./(.004+dy);
   vec2 field=vec2(p.x*.62,.37)*v;
   field.y+=clock*.416;
   float a=swell(field);
   float blur=.0008+.084*dy;
   vec2 g=vec2(swell(field+vec2(.037,0.)),swell(field+vec2(0.,.037)))-a;
   float damp=smoothstep(0.,.106,dy);
   float deflect=.13*g.y+.038*(a-.5);
   vec2 rep=vec2(p.x+g.x*.74,dy*1.9+deflect*3.);
   vec3 refl=texture2D(sky,vec2(.484+rep.x*.39,max(.01,rep.y*1.39))).rgb;
   vec3 deepSea=mix(vec3(.021,.356,.414),vec3(.045,.556,.545),sat(.41+9.*g.x-3.*g.y));
   float fres=sat(.89-.64*damp+.18*(.37-a)-g.y*3.4);
   vec3 sea=mix(deepSea,refl,fres);
   float sun=exp(-abs(p.x+.055+g.x*.83)*14.4);
   float glitter=smoothstep(.015,.057,g.y+.24*g.x);
   sea+=vec3(1.,.72,.35)*sun*(.16+.86*glitter);
   sea+=vec3(.827,.704,.412)*pow(sat(1.-abs(g.y-.044)*16.),5.)*(.25+.75*sun);
   sea*=.74+.34*sat(.28+1.24*a);
   sea=mix(vec3(.922,.676,.46),sea,smoothstep(.0001,.004,dy));
   if(built>.5){
    float displacement=min(1.,35.*dy);
    float dx=g.x*(.13+.51*displacement);
    float ry=dy*1.43-.015+displacement*(deflect*1.65+.005*sin(500.*dy+clock*2.));
    vec4 port=textureLod(harbour,vec2(.5+(q.x+dx)/wide,clamp((ry+.03)*4.,.004,.995)),.47+2.7*displacement);
    float a=(1.-smoothstep(.012,.103,dy))*(.89-.41*displacement);
    sea=sea*(1.-port.a*a)+port.rgb*vec3(.938,.903,.983)*a;
    sea+=vec3(1.,.51,.18)*smoothstep(.5,.8,port.r)*a*glitter;
   }
   c=mix(c,sea,1.-smoothstep(-.0014,.0008,y));
  }
  float lens=exp(-abs(water)*76.);
  if(water<.0){
   float rough=sin(p.x*15.+sin(24.*p.y+clock)+clock);
   float beam=pow(sat(.48+.19*rough+.35*sin(p.x*21.-p.y*9.+clock*.48)),3.);
   c=mix(vec3(.016,.148,.22),vec3(.01,.487,.518),exp(water*9.));
   c+=vec3(.19,.38,.31)*(beam+.24)*exp(water*10.);
   c+=vec3(.414,.345,.148)*exp(-abs(p.x+.055)*6.)*exp(water*8.);
  }
  float edge=smoothstep(-.021,-.002,water)*(1.-smoothstep(.002,.011,water));
  c=mix(c,vec3(.031,.265,.318),edge*.64);
  c+=vec3(.76,.98,.897)*exp(-abs(water-.005)*633.)*(.7+.3*sin(47.*p.x+clock));
  c+=vec3(.17,.61,.695)*exp(-abs(water+.008+.003*sin(24.*p.x))*377.);
  c+=vec3(.87,.75,.49)*move*lens*.57;
  c+=vec3(.75,.85,.66)*lift*exp(-abs(water)*81.);
  float alpha=mix(.63,.98,smoothstep(-.185,-.003,water))*smoothstep(-.08,.015,water+.094*outOfWater);
  alpha=max(alpha,.55*exp(min(0.,water*3.))*outOfWater);
  gl_FragColor=vec4(c,alpha);
 }`}),r=new rt(new zt(2,2),s);return r.frustumCulled=!1,r.renderOrder=-5,i.add(r),r}var wu=[[0,0,0],[0,.38,0],[0,.51,0],[0,.795,0],[.24,1.32,-.035],[.7202,1.57877,-.20035],[-.24,1.32,-.035],[-.7202,1.57877,-.20035],[.23,.675,0],[.405,.547,-0],[.54,.438,.055],[.66657,.39213,.094],[.70785,.35986,.109],[.61198,.34831,.094],[.65001,.29933,.109],[.55739,.3045,.094],[.57667,.25971,.109],[.61824,.43797,.103],[.67099,.46491,.154],[-.23,.675,0],[-.405,.547,-0],[-.54,.438,.055],[-.66657,.39213,.094],[-.70785,.35986,.109],[-.61198,.34831,.094],[-.65001,.29933,.109],[-.55739,.3045,.094],[-.57667,.25971,.109],[-.61824,.43797,.103],[-.67099,.46491,.154],[0,.405,-.155],[.51,.3,-.53],[.145,.405,-0],[.194,.268,.042],[.223,.148,-.002],[.25612,.042,.18219],[.15075,.071,.2353],[.26203,.071,.21567],[.37331,.071,.19605],[-.145,.405,-0],[-.194,.268,.042],[-.223,.148,-.002],[-.25612,.042,.18219],[-.15075,.071,.2353],[-.26203,.071,.21567],[-.37331,.071,.19605],[.48431,1.45166,-.11912],[.94767,1.70135,-.27867],[-.48431,1.45166,-.11912],[-.94767,1.70135,-.27867],[.19,.28,-.43],[.748,.35,-.502],[.871,.573,-.44],[0,.34,0]];var Gn=wu.map(i=>st(...i)),Eu=()=>new Nt,Wn=(i=0,e=0,t=0)=>new En().setFromEuler(new An(i,e,t,"YXZ")),_r=(i,e,t)=>vt(-(((i-e)/t)**2)),Mn=(i,e,t)=>Pe((i-e)/t),Mo=(i,e)=>(i%e+e)%e,_g=st(1,1,1),Tu=(i,e)=>new En().setFromUnitVectors(i.normalize(),e.normalize()),Mr=(i,e,t,n)=>i.compose(t,n,_g).multiply(Eu().makeTranslation(-e.x,-e.y,-e.z));function ts(i,e,t=.18){let n=(i-e)/t;return Pe(n/.34)*(1-Pe((n-.49)/.51))}function Mg(i,e,t){let n=.101,s=Math.min(.058,.335/t),r=i>0?0:-n,o=Mo(e-r,2*n);o>2*n-s&&(o-=2*n);let a=ut(o/(2*n-s)),c=s*t*.5,l=o<0?-t*(o+s*.5):qe(-c,c,Pe(a))-.075*te(a*Xt),h=o<0?0:.146*te(a*Fe)**1.37;return[l,h,o<0?.12*Pe((o+s*.22)/(s*.22)):.12*Qe(a*Fe)+.57*te(a*Xt)]}function Au(){let i=Gn.map(Eu),e=new ht,t=new ht,n=new ht,s=st(),r=st(),o=st(),a=st();function c(d,p,f){let m=Gn[d],v=i[d];Mr(v,m,m,f),p>=0&&v.premultiply(i[p])}function l(d,p,f,m){let v=Gn[d].clone().applyMatrix4(i[1]),g=d===32?1:-1,u=Gn[d+1].clone().sub(Gn[d]),_=Gn[d+2].clone().sub(Gn[d+1]),x=u.length(),y=_.length(),w=p.clone().sub(v),A=w.length();w.normalize();let R=Math.min(A,x+y-5e-5),D=(x*x-y*y+R*R)/(2*R),S=Math.sqrt(Math.max(0,x*x-D*D)),b=st(.25*g,0,1);b.addScaledVector(w,-w.dot(b)).normalize();let E=v.clone().addScaledVector(w,D).addScaledVector(b,S);Mr(i[d],Gn[d],v,Tu(u,E.clone().sub(v))),Mr(i[d+1],Gn[d+1],E,Tu(_,p.clone().sub(E))),Mr(i[d+2],Gn[d+2],p,Wn(f,m,0));for(let U=d+3;U<d+7;U++)i[U].copy(i[d+2])}function h({time:d,turn:p,score:f,q:m,swimTime:v,speed:g,good:u,rest:_=0,live:x=!1,mx:y,my:w,stir:A,echo:R=!1,waterFlow:D}){let S=p,b=d,E=v,U=Xt*E/5.14,B=(Me,ze)=>_r(Mo(E-Me+2.57,5.14),2.57,ze),O=B(1.48,.46),k=B(1.97,.35),q=B(2.4,.63),V=B(3.96,.79),F=te(U*2-.6),C=Qe(U*2-.6),I=te(2.46*b+.3),G=Mn(S,.27,.68),Y=1-G,se=te(Fe*S),ae=(1-Mn(m,-.219,.053))*G*(.5+.5*te(3.89*b-.64)),W=f*.001,Z=u&&!x?Mn(m,W,.068):0,ie=Mn(m,.157,.29),ue=Mn(m,.362,.224),xe=Mn(m,.433,.187),He=_*1.52+.32,Ae=.5+.5*Qe(He+.17),P=go(_),{approach:Te,kiss:ce,rise:Ce,invite:fe,greet:Ye,tickle:Ue,giggle:Ie}=P,Le=ts(P.t,8.6,.39),Ve=Ue,L=P.t,M=_r(L,1.14,.42)+.74*_r(L,5.25,.56),J=.67*Ce+.79*fe,H=Ie+.45*fe,K=P.recoil,ee=Z*(1-Mn(m,.42,.18)),_e=(1-Z)*Mn(m,0,.395),le=u?Mn(m,.56,.052):0,Ee=u?_r(m+_*.4,.618,.05)*Z:0,pe=u?le:0,de=1-Mn(m,Math.min(0,W),.09),me=_e*Pe((m-.23)/.33),Ge=Xt*(Math.min(m,0)/.202+.25),Re=te(Ge),be=Qe(2*Ge+.73),ke=.42*Te+.27*fe-.16*Ye,z=te(b*2.88+.34*te(b*.71)),ve=te(b*1.74+.45*Qe(b*.56)+.6*R),ye=A*(1-S),we=D.force*Y*vt(-5*((D.px-.19*D.aspect)**2+(D.py-.06)**2)),ge=D.vx*we,re=D.vy*we,De=ye*vt(-2.8*((y-.24)**2+(w-.13)**2)),We=.095*te(U*2-.3)-.124*O+.067*q,je=.085*Te+.05*fe-.047*K,Ke=.026*de*(1-be)+.079*Ee+.031*ae+.015*pe*(1-z),dt=pe*A*(1-ce)*(.57+.43*Pe(_/.56)),$e=dt*vt(-2.2*((y-.48)**2+(w-.34)**2)),Dt=me*(.78+.23*te(b*1.76)+.23*te(.94*_)),ft=st(.026*te(U*2)*Y+pe*(.029*I-.039*M-je*.46),.38+Y*.02*I-G*(.024+Ke)+pe*(.026*J-.035*M+.011*I-.033*K-.014*Ie),.008*z),xt=qe(-.632+.132*F+.25*q+.06*y*A,1.18-.64*xe*Z-Dt-.24*ee*ie,S)+se*.09,Ft=qe(.65+.111*C+.225*k,.118+.205*de+.072*ae+.043*ee+.226*Ee+.16*_e+.23*ue*(1-le)+pe*(.046*Ve-.156*K+.176*M-.108*J+.074*Te+.075*Ie),G),yt=Y*(.14*F-.09*q)+G*(-.21*de*Re+.055*z+.08*ee),St=Y*(.302+We+.067*F)+.038*ge+se*.25+G*(.025*be*de+.085*_e*te(b*4.07)-.052*pe*I+pe*(.133*M-.061*J+.107*Te-.169*K)),Rt=Wn(0,xt,0);Mr(i[0],Gn[1],ft,Rt),c(1,0,Wn(Ft*.32,-yt*.48,St*.37)),c(2,1,Wn(Ft*.68,yt*1.39,St*.63)),i[53].copy(i[1]);let Gt=Qe(b*1.17+.77),bn=.066*I+.09*O-.24*k+.145*q-.067*C-.073,ln=.14*te(b*.97)+.12*te(.53+b*1.43),Xn=qe(-Ft*.81+.02+.135*q-.077*O-.075*V-.105*w*ye,-.247*de-.166*ee+.164*Ee+.068*ve-.139*_e-.088*pe*z-.11*dt*w+.093*pe*(1-2*Ae)+pe*(-.098*H+.11*Ue-.15*Ce+.063*Ie-.084*K),G),pn=qe(.165-.19*O+.238*q+.215*te(U-.5)+.22*y*ye,-.24+.08*de*Re-.176*ee-.23*_e+xe*Z*(-.606+.148*Gt-.158*Ae-ke+.122*Ye)+.083*ve+.268*dt*(y-.12)-.39*me,G);c(3,2,Wn(Xn-.21*se,pn+.17*se-yt*.5,bn*Y+.049*De-.036*ge+.111*se+G*(.088*ve+.144*ee-.17*Ee+pe*(.13*Ve-.11*K-.077*Gt+.129*Te+.108*Ye-.181*K))));let Sn=Z*(1-le),N=te(Fe*ut((m-W)/(.596-W)));for(let Me of[-1,1]){let ze=Me>0,tt=ze?[4,46,5,47]:[6,48,7,49];for(let Ot=0;Ot<4;Ot++){let Bs=.215*Ot,$l=te(2*U+1.6-Bs*2.41+Me*.48),So=te(2.16*b-Bs*1.94+.34*Me),ku=u?_r(m+_*.39,.612+Ot*.021,.043):0,Ou=u?Math.sin(_*9.7-1.11*Ot)*Math.exp(-_*3.1)*le*Pe(_/.126):0,Sr=(Ot===0?-.231:-.091)+.096*$l+.087*So+.08*Me*C*Y;Sr+=(.034*ge+.033*re*Me)*(.41+.19*Ot),Sr+=.079*se-.145*ku+.177*Ou+.066*ee-.103*_e+.091*pe-.078*Me*Y+.18*K*pe*(Me>0?1:-.41),Ot===0&&(Sr+=Y*(.141*k-.149*O)+.091*Me*I+.081*pe-.108*Te*pe+.075*pe*Ie);let Bu=(Ot===0?.131:.052)+.114*So+.074*se+(Ot===0?.39:.085)*(G*de+Sn)+.17*pe*So;c(tt[Ot],Ot?tt[Ot-1]:3,Wn(-.054+.11*$l+.069*Me*ve,Me*Bu,Me*Sr))}let lt=ze?8:19,wt=ze?-.23*O:O+.33*k,bt=.499+.105*re*Me+.085*De+.37*te(U*2+.57+Me*.71)-.22*Me+.51*wt,_t=-.07+.165*De*(ze?.36:1)+.058*ge+.73*Qe(U*2-.42+Me*.75)-.45*Me+.84*wt,Je=de*(-.75*Me*Re+.025)+Me*.29*ae+Sn*(.51+.91*Me*Qe(ie*2.25)+.29*ue)+.92*Ee+.28*pe*(.63+I)-.21*pe*Me+pe*(.25*M-.35*J)+.51*_e*te(4*b+Me)+pe*(ze?.14*K:-.56*fe-.35*Te+.2*Ye),Et=de*(-.22+.22*Me*Re)+Sn*(.42+.669*N+.46*Me*Qe(4.3*ie))+.18*Ee+pe*(-.37+.22*ve+.87*(ze?0:1)*(.53+.37*Ae+.22*Ve+.72*J+.29*M+.19*H))+pe*(ze?.42*K:.26*fe+.24*Te+.34*Ye+.13*Ye*te(b*12.3))+_e*(.38+.53*te(b*4.04+Me))+(ze?.4:1)*$e*.58;c(lt,2,Wn(.066*I,-Me*qe(_t,Je,G),Me*(qe(bt,Et,G)+se*.42))),c(lt+1,lt,Wn(.02,-Me*(.22+.35*wt*Y+.36*de*G+.27*pe+.11*z),Me*(.12*I+.13*Sn))),c(lt+2,lt+1,Wn(.22*Qe(b*2.15+.61*Me),Me*.15*te(2*U+Me),Me*(.075+.213*C+.145*_e+pe*(ze?0:.45*fe+.479*(Ye+.81*$e)*te(b*12.3-.51)))));for(let Ot=3;Ot<=10;Ot++){let Bs=.17+.13*te(U*2-Ot*.11)+.24*O*Y+.22*de*G+pe*(.39*ce+.13*Ie-.145*fe);c(lt+Ot,lt+2,Wn(0,-Me*.25*Bs,-Me*(Ot>=9?-.54:1)*Bs*(1+Ot%2*.49)))}let pt=ze?32:39,qt=te(U*3+.6+Me*Fe/2),[ui,cn,Ii]=Mg(Me,Math.min(m,0),g),Tt=ze?1:-1,hn=Mn(m,.305,.235),un=Tt*(.208+.038*N-.114*hn)-.049*N+.042*ue,Yt=.015+.121*(ze?ie:1-hn)+.033*N,Kt=-.18+.107*te(4.4*b+Me*1.6),Ns=.148+.052*I*Me,Ln=Mn(m,0,.1),bo=Mn(m,ze?.472:.498,ze?.113:.125)*Z,Fs=qe(ui,Kt,ut(.89*Ln+.11*_e)),ks=qe(cn,Ns,ut(.89*Ln+.11*_e)),Os=qe(Ii,.82+.28*z,ut(.89*Ln+.11*_e));Fs=qe(Fs,un,Z),ks=qe(ks,Yt,Z),Os=qe(Os,.268-.44*Tt+.09*z+.076*N,Z),Fs=qe(Fs,.071*Me,bo),ks=qe(ks,0,bo),Os=qe(Os,0,bo);let Fu=st(Me*(.19+.025*pe),.148+ks+.012*pe,Fs),Jl=st(.192*Me+.022*I,.224+.109*(.5+.5*qt)+.073*k+.083*Me,-.203+.112*qt-.054*k-.084*Me).lerp(Fu,G);Jl.applyQuaternion(Rt),l(pt,Jl,qe(.778-.46*qt+.251*Me,Os,G),xt+Me*.074)}let he=[30,50,31,51,52];for(let Me=0;Me<he.length;Me++){let ze=Me*.49,tt=te(2.63*b-ze)+.56*te(1.23*b-.68*ze);c(he[Me],Me?he[Me-1]:1,Wn(.11*tt-.062*G,.175*tt+(Me===0?.122:.049)+G*(Me===0?.77:.086),.13*te(2.72*b-ze)+.09*ee-.074*Ee))}let et=ts(E,1.71,.205),T=ts(E,4.38,.16),X=ts(Mo(b+.31,3.98),2.38,.17)+ts(Mo(b+1.87,8.7),2.21,.19),j=ut(qe(Math.max(et,T),Math.max(X*(1-Ye),.97*Ee,pe*(ts(P.t,2.51,.48)+.71*ts(P.t,3.45,.31))),G)),Q=.5+.5*te(b*3.06-.18+te(.83*b)),$=B(1.06,.27)+.48*B(2.7,.31),Se=B(1.98,.24)+.77*B(2.35,.2),Ne=.26+.22*Q+.43*O+.41*q+.138*C,Xe=qe(1.22*$+.31*V,.35*ee+.8*_e*(1-.59*me)+.29*pe*ut(-z),G),Be=qe(.18+.19*Q+.46*$+.56*Se+.12*O-.23*V,.16+.22*Q+.34*Sn+.31*_e+.27*pe*ut(z)+.14*ve,G),Ze=qe(Ne+.23*Se-.45*$,.46+.2*z+.4*pe-.48*_e-.36*Ee,G);return Be+=Y*(.14*O-.26*B(.71,.22)-.23*B(3.59,.48)-.24*B(4.82,.22)),Be+=pe*(.26*Ae+.23*K-.44*Ve-.2*(1-Ae)+.39*H-.28*M-.44*ce+.31*K+.32*Ie+.24*fe-.21*Ye),Ze+=pe*(.4*K-.47*Ve)+Y*(.15*O-.29*V),Xe+=pe*(.62*ce+.34*J+.53*K),Be+=me*(.24*te(4.4*b+.64)-.13)+.29*Sn*N,Ze+=pe*(.34*Ye-.47*ce+.15*Ie),Ze-=Y*(.38*$+.21*V),Be+=$e*.28,Ze+=$e*.44+.21*De,Be+=.136*we,e.set(ut(Be),ut(Ze),ut(Xe),.144*I+.069*C),t.set(j,.52*Xe+.18*Ne+.12*I,.38*I+.41*O,.56*q+.39*pe+pe*Le*2.1),n.set(qe(-.47-.38*O+.82*q+.25*C+.55*y*ye,.59-.91*pe+.4*Gt,G),qe(.21-.93*q+.18*I+.6*w*ye,.26*ve+.42*Sn+.15*_e,G),b,p),s.set(.15,.691,-.177).applyMatrix4(i[2]),r.set(0,1.008,.628).applyMatrix4(i[3]),o.set(-.674,.37,.09).applyMatrix4(i[21]),a.set(.002,.9-.041*e.x,.544-.017*e.x).applyMatrix4(i[3]),{neck:s,nose:r,hand:o,mouth:a,hit:le,recoil:Ee,water:Y}}return{mats:i,face:e,mood:t,eye:n,act:h}}async function Cu(){let i=globalThis.PRINTS?.["feint.gz"],e=await fetch(i||"feint.gz"),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=0;function s(I,G){let Y=new I(t,n,G);return n+=G*I.BYTES_PER_ELEMENT,Y}let r=(I,G)=>Float32Array.from(I,Y=>Y/G),[o,a]=s(Uint32Array,2),c=s(Uint16Array,a),l=r(s(Int16Array,o*3),8192),h=r(s(Int16Array,o*2),16384),d=r(s(Int8Array,o*3),127),p=s(Uint8Array,o*4),f=s(Uint8Array,o*4),m=s(Uint8Array,o*3),v=r(s(Int16Array,11340*6),16384),g=new It,u=(I,G,Y,se,oe=!1)=>I.setAttribute(G,new Ct(Y,se,oe));g.setIndex(new Ct(c,1)),u(g,"position",l,3),u(g,"uv",h,2),u(g,"normal",d,3),u(g,"bindIndex",p,4),u(g,"bindWeight",f,4,!0),u(g,"cloth",m,3);let _=new It,x=[],y=[],w=[],A=[];for(let I=0;I<108;I++)for(let G=0;G<105;G++){let Y=I*105+G;x.push(v[6*Y],v[6*Y+1],v[6*Y+2]),y.push(v[6*Y+3],v[6*Y+4],v[6*Y+5]),w.push(.166+G*.668/104,.097+I*.651/107),G*I&&A.push(Y-106,Y-105,Y-1,Y-105,Y,Y-1)}_.setIndex(A),u(_,"position",new Float32Array(x),3),u(_,"normal",new Float32Array(y),3),u(_,"uv",new Float32Array(w),2);let R=Ci(115698),D=[],S=[],b=0;for(let I=0;I<a;I+=3){let G=c[I],Y=c[I+1],se=c[I+2],oe=m[G*3];if(![1,2,4,5,8,9].includes(oe))continue;let ae=st().fromArray(l,3*G),W=st().fromArray(l,3*Y),Z=st().fromArray(l,3*se),ie=W.sub(ae).cross(Z.sub(ae)).length()*(oe===4?1:oe===8?.28:.49);ie>1e-7&&(b+=ie,D.push(b),S.push(I))}let E=innerWidth<630?56e3:105e3,U=new Yn;u(U,"position",new Float32Array([-1,0,0,1,0,0,0,1,0]),3);let B=new Float32Array(E*3),O=new Float32Array(E*3),k=new Uint8Array(E*4),q=new Uint8Array(E*4),V=new Float32Array(E*4),F=0;for(let I=0;I<E;I++){let G=R()*b,Y=0,se=D.length-1;for(;Y<se;){let ce=Y+se>>1;D[ce]<G?Y=ce+1:se=ce}let oe=S[Y],ae=c[oe],W=c[oe+1],Z=c[oe+2],ie=m[3*ae],ue=Math.sqrt(R()),xe=R(),He=1-ue,Ae=ue*(1-xe),P=ue*xe,Te=He>Ae&&He>P?ae:Ae>P?W:Z;if(m[3*Te+1]){let ce=Math.abs(h[2*Te]-.5),Ce=h[2*Te+1];if(ce<.33&&Ce>.083&&Ce<.757&&(Math.abs(ce-.18)<.118&&Ce>.267||Ce<.3&&ce<.19))continue}for(let ce=0;ce<3;ce++)B[F*3+ce]=He*l[ae*3+ce]+Ae*l[W*3+ce]+P*l[Z*3+ce],O[F*3+ce]=He*d[ae*3+ce]+Ae*d[W*3+ce]+P*d[Z*3+ce];for(let ce=0;ce<4;ce++)k[F*4+ce]=p[4*Te+ce],q[F*4+ce]=f[4*Te+ce];V[F*4]=ie,V[F*4+1]=m[3*Te+2]/255,V[F*4+2]=R(),V[F*4+3]=R(),F++}function C(I,G,Y,se=!1){U.setAttribute(I,new zn(G,Y,se))}return C("root",B,3),C("axis",O,3),C("bindIndex",k,4),C("bindWeight",q,4,!0),C("marks",V,4),U.instanceCount=F,{body:g,patch:_,H:U}}var Ru=String.raw`
uniform mat4 joints[54];
uniform vec4 expression,feeling,look;
uniform float clock,turn,echo,fade;
varying vec3 rest,N,W,E;
varying vec2 U;
varying vec3 paint;
float sat(float v){return clamp(v,0.,1.);}
float sq(float a){return a*a;}
float bell(vec2 p){return exp(-dot(p,p));}
vec2 faceMetrics(vec2 uv){
 float eyes=length((vec2(abs(uv.x-.5),uv.y)-vec2(.182,.445))/vec2(.099,.146));
 float x=uv.x-.5;
 float jaw=bell(vec2(x/.155,(uv.y-.148)/.088));
 return vec2(eyes,jaw);
}
vec3 shift(vec3 p,vec3 n,vec2 v){
 vec2 a=faceMetrics(v);
 float tension=.011*expression.y*bell(vec2((abs(v.x-.5)-.15)/.093,(v.y-.28)/.061));
 float jaw=a.y*expression.x;
 p.y-=.038*jaw;p.z+=.013*jaw;
 return p+n*(tension+.008*feeling.w*a.y);
}
`,bg=Ru+String.raw`
#ifndef FEATURES
attribute vec4 bindIndex,bindWeight;
mat4 skin(){
 vec4 w=bindWeight/max(.0001,dot(bindWeight,vec4(1.)));
 return joints[int(bindIndex.x)]*w.x+joints[int(bindIndex.y)]*w.y+joints[int(bindIndex.z)]*w.z+joints[int(bindIndex.w)]*w.w;
}
#endif
#ifdef PILE
attribute vec3 root,axis;
attribute vec4 marks;
#else
attribute vec3 cloth;
#endif
void main(){
 vec3 p=position,n=normal;
 U=uv;
 #ifdef FEATURES
  mat4 d=joints[3];
  vec2 a=faceMetrics(uv);
  p=shift(p,n,uv);
  float curved=pow(sat(1.-a.x*a.x),1.25);
  p+=n*(.010+.038*curved*(1.-max(feeling.x,step(.5,uv.x)*smoothstep(.59,2.4,feeling.w)))+.005*a.y);
  paint=vec3(4.,1.,1.);
 #else
  mat4 d=skin();
  #ifdef PILE
   p=root;n=normalize(axis);
   float seed=marks.z,sway=marks.w;
   vec3 tangent=normalize(cross(n,vec3(.132,.735,.46)));
   vec3 bitan=cross(n,tangent);
   float a=seed*6.283185;
   vec3 drift=cos(a)*tangent+sin(a)*bitan;
   vec3 down=vec3(.13,-.78,-.46);
   down-=n*dot(down,n);
   float len=(.007+.012*sway+.009*pow(seed,7.))*(marks.x==4.?1.:.64);
   vec3 dir=normalize(n+drift*.54+down*.62+.153*sin(p*43.+2.6*cos(p.zxy*17.)+clock*.44));
   p+=dir*len*position.y-n*.0018+tangent*position.x*(.0012+.0014*sway);
   n=normalize(n+.17*drift+.08*dir);
   paint=vec3(marks.x,position.y,marks.y);
   U=marks.zw;
  #else
   paint=vec3(cloth.xy,cloth.z/255.);
   if(cloth.y>.5)p=shift(p,n,uv);
  #endif
 #endif
 rest=p;
 vec4 q=d*vec4(p,1.);
 W=(modelMatrix*q).xyz;
 N=normalize(normalMatrix*(mat3(d)*n));
 vec4 eyePos=modelViewMatrix*q;
 E=-eyePos.xyz;
 gl_Position=projectionMatrix*eyePos;
 if(echo>.5){
   float v=gl_Position.y/gl_Position.w;
   gl_Position.x+=gl_Position.w* (.0032*sin(54.*v+2.5*clock)+.0015*sin(v*155.-clock*4.2));
 }
}
`,Sg=Ru+String.raw`
uniform vec3 visitor;
uniform float glint;
float hash(vec3 p){
 p=fract(p*vec3(.1031,.103,.0973));
 p+=dot(p,p.yxz+33.33);
 return fract((p.x+p.y)*p.z);
}
float grain(vec3 p){
 vec3 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float aa(float v){float d=max(.003,fwidth(v)*.75);return 1.-smoothstep(-d,d,v);}
vec3 dye(float id){
 if(id<.5)return vec3(.098,.088,.16);
 if(id<1.5)return vec3(.022,.52,.86);
 if(id<2.5)return vec3(.026,.31,.67);
 if(id<3.5)return vec3(.55,.844,.987);
 if(id<4.5)return vec3(1.,.959,.913);
 if(id<5.5)return vec3(1.,.609,.502);
 if(id<6.5)return vec3(.58,.14,.026);
 if(id<7.5)return vec3(1.,.71,.16);
 if(id<8.5)return vec3(1.,.292,.051);
 return vec3(1.,.97,.855);
}
vec3 lightWool(vec3 base,vec3 n,vec3 e,float ao,float id){
 vec3 key=normalize(mix(vec3(-.57,.76,.53),vec3(-.62,.65,.27),turn));
 vec3 back=normalize(mix(vec3(.48,.79,-.67),vec3(-.39,.45,-.83),turn));
 float dc=dot(n,key),rim=pow(1.-sat(dot(n,e)),2.3);
 vec3 light=mix(vec3(.31,.464,.62),vec3(.61,.764,.89),sat(n.y*.49+.5));
 light=mix(light,vec3(.40,.36,.45)+vec3(.31,.24,.21)*(.5+.5*n.y),turn*.87);
 light+=vec3(.56,.409,.279)*smoothstep(-.55,1.,dc);
 float under=sat(-n.y*.91);
 light+=under*mix(vec3(.06,.018,.07),vec3(.19,.109,.066),turn);
 float z=dot(back,n);
 vec3 rimLight=mix(vec3(.43,.91,1.),vec3(1.34,.619,.197),turn);
 float edge=pow(sat(z),3.)*.86+rim*(.31+.86*sat(z));
 float ca=.48*sin(dot(W,vec3(5.1,-3.8,4.1))+clock*.75)+.32*sin(dot(W,vec3(-4.7,7.1,3.8))-.76*clock+sin(5.*W.y))+.45*sin(W.z*5.+W.y*8.-clock*.47);
 float gleam=exp(-abs(ca-.42)*12.)*.6+exp(-abs(ca-.466)*3.)*.38;
 vec3 c=base*light*(.34+.67*pow(ao,.92));
 c+=rimLight*edge*(.47+.46*ao)*(.38+.61*base);
 c+=vec3(.096,.169,.187)*gleam*(1.-.84*turn)*(.19+.85*sat(n.y+.34))*(.36+.6*base);
 c+=glint*vec3(.34,.119,.022)*exp(-length(W-visitor)*1.46)*(.22+base);
 vec3 refl=reflect(-e,n);
 float shine=pow(sat(dot(normalize(key+e),n)),27.);
 if(id==7.||id==0.)c+=vec3(1.,.88,.75)*(.6*shine+.38*pow(sat(refl.y),9.));
 if(id==8.)c+=vec3(.21,.152,.093)*shine;
 c*=vec3(.895,.91,.934);
 c+=vec3(.016,.052,.082)*(1.-turn);
 c=mix(c,vec3(.714)+.283*(1.-exp(-max(vec3(0.),c-.714)*3.11)),smoothstep(.714,.85,c));
 return c;
}
void main(){
 vec3 n=normalize(N),e=normalize(E);
 float id=floor(paint.x+.5),ao=paint.z;
 vec3 base=dye(id);
 float alpha=1.;
 #ifdef FEATURES
   float blink=max(feeling.x,step(.5,U.x)*smoothstep(.59,2.4,feeling.w));
   float x=U.x-.5,y=U.y;
   float side=sign(x);
   vec2 standard=vec2(abs(x)-.182,y-.445)/vec2(.098,.145);
   standard.x-=standard.y*.083;
   float r=length(standard);
   vec2 gaze=vec2(.27*side*look.x-.091,.135*look.y);
   vec2 iris=(standard-gaze)/vec2(.743,.816);
   float rad=length(iris);
   float eyelash=.135-.39*sq(standard.x);
   // The lids meet along one arc, narrowing to the two canthi throughout the blink.
   float openEye=1.-blink;
   float oval=sqrt(max(0.,1.-sq(standard.x)));
   float upLid=oval*(1.+.043*feeling.y)*openEye;
   float lowLid=oval*(1.-.061*min(1.,feeling.w))*openEye;
   float lid=upLid+eyelash*blink;
   float bottom=-lowLid+eyelash*blink;
   float upper=standard.y-lid,lower=bottom-standard.y;
   float aperture=max(upper,lower);
   float border=mix(r-1.,max(aperture,abs(standard.x)-1.),smoothstep(.0,.32,blink));
   float a=aa(border)*(1.-smoothstep(.80,.98,blink));
   vec3 c=vec3(.953,.971,.947);
   c*=.81+.19*smoothstep(-.08,.67,lid-standard.y);
   vec3 ink=vec3(.073,.057,.118);
   float irisMask=aa(rad-1.);
   vec3 pupil=mix(vec3(.013,.029,.084),vec3(.039,.226,.331),sat(-iris.y+.15)*.71);
   float threads=.82+.17*sin(atan(iris.x,iris.y)*47.+12.*rad);
   float ring=smoothstep(.57,.84,rad)*(1.-smoothstep(.85,1.,rad))*smoothstep(-.04,.83,-iris.y);
   pupil+=vec3(.032,.64,.904)*ring*threads;
   pupil+=vec3(.105,.18,.29)*exp(-sq((iris.y-.48)*4.))*sat(.72+.6*iris.x);
   c=mix(c,pupil,irisMask);
   vec2 shine=iris*vec2(side,1.)-vec2(-.28+.07*look.x,.435+.046*look.y);
   c=mix(c,vec3(1.,1.,.973),aa(length(shine*vec2(.85,1.08))-.212)*irisMask);
   c+=vec3(.34,.74,1.)*aa(length(shine-vec2(.486,-.74))-.098)*irisMask;
   c=mix(c,ink,aa(-border-.093-.044*sat(standard.y))*.98);
   float arcLine=aa(abs(standard.y-eyelash)-.083*sat(2.2-1.6*abs(standard.x)))*aa(abs(standard.x)-.954)*smoothstep(.49,.85,blink);
   float browX=(abs(x)-.182)/.084;
   float browY=.659+.023*feeling.y+.012*feeling.z*side-.032*browX*browX-.015*browX+.01*feeling.w;
   float brow=aa(abs(y-browY)-.0132*sqrt(sat(1.-browX*browX)))*aa(abs(browX)-1.);
   c=mix(c,ink,max(brow,arcLine));a=max(a,max(brow,arcLine));
   float width=.099+.062*expression.y-.057*expression.z;
   float m=(x-.008*expression.w)/width;
   float corner=.011+.022*expression.y-.017*expression.z;
   float opening=.001+.107*expression.x;
   float h=pow(max(0.,1.-m*m),.69-.22*expression.z);
   float top=.211+corner*m*m+.013*m*expression.w+.011*expression.z+.009*expression.z*h;
   float lip=top-opening*h;
   float mline=max(max(y-top,lip-y),abs(x-.008*expression.w)-width);
   float widthLine=.0055+.003*expression.y;
   float coverage=aa(mline-widthLine);
   float body=aa(mline+.0036);
   vec3 wine=mix(vec3(.135,.034,.098),vec3(.53,.087,.103),sat((top-y)/opening));
   float tongue=aa(length(vec2((m-.18)*1.42,(y-lip+.006)/(.011+.022*expression.x)))-1.);
   wine=mix(wine,vec3(1.,.392,.368),tongue*.9);
   wine+=vec3(.156,.065,.039)*exp(-sq((y-lip-.009)*128.));
   vec3 mouth=mix(ink,wine,body);
   c=mix(c,mouth,coverage);a=max(a,coverage);
   if(a<.018)discard;
   c*=vec3(.964,1.,1.)*(.92+.094*sat(n.y+.45));
   c+=vec3(.025,.056,.078)*pow(1.-sat(dot(e,n)),3.);
   alpha=a;
 #else
   #ifdef PILE
    vec3 c=lightWool(base,n,e,ao,id);
    c*=.911+.111*U.x+.033*paint.y;
   #else
    float stitch=grain(rest*245.+.5*sin(rest.yzx*69.));
    float clothNoise=grain(rest*46.);
    float k=.936+.114*stitch+.041*clothNoise;
    if(id==8.||id==6.||id==9.){
     float thread=.5+.5*sin(rest.y*931.+sin(rest.x*715.)*1.6);
     k*=.946+.086*thread;
    }
    if(paint.y>.5){
     vec2 a=faceMetrics(U);
     k*=1.-.18*exp(-abs(a.x-1.)*3.)*(1.-feeling.x);
     float rosiness=bell(vec2((abs(U.x-.5)-.265)/.082,(U.y-.297)/.054));
     base=mix(base,vec3(1.,.631,.598),rosiness*(.33+.36*feeling.w));
    }
    vec3 c=lightWool(base*k,n,e,ao,id);
   #endif
 #endif
 if(echo>.5){c=mix(c*vec3(.28,.64,.82),vec3(.082,.569,.68),.37);alpha*=.64*fade;}
 gl_FragColor=vec4(c,alpha);
}
`;function Zl(i,e,t,n=!1){let s=Au(),r=new ni,o=[],a={...e,joints:{value:s.mats},expression:{value:s.face},feeling:{value:s.mood},look:{value:s.eye},echo:{value:+n},fade:{value:1}},c=(l,h,d,p)=>{let f=new ot({uniforms:a,defines:h,vertexShader:bg,fragmentShader:Sg,side:d?Lt:On,transparent:!!h.FEATURES||n,depthWrite:!0}),m=new rt(l,f);m.renderOrder=p,m.frustumCulled=!1,r.add(m),o.push(m)};return c(t.body,{},!1,1),n||c(t.H,{PILE:1},!0,2),c(t.patch,{FEATURES:1},!0,3),i.add(r),{rig:s,object:r,parts:o,fade:a.fade}}function Pu(i){let e=new an,t=new Cn(-1,1,1,-1,.1,3);t.position.z=1;let n=new ht,s=new ht,r=new ht,o=new ot({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{shot:{value:i.texture},lens:{value:n},framing:{value:s},detail:{value:r}},vertexShader:`
   uniform vec4 lens;
   varying vec2 q;
   void main(){
    q=position.xy*1.12;
    vec2 p=lens.xy+q*lens.zw;
    gl_Position=vec4((p-.5)*2.,0.,1.);
   }`,fragmentShader:`
   uniform sampler2D shot;
   uniform vec4 lens,framing,detail;
   varying vec2 q;
   float gauss(float x,float width){return exp(-x*x/(width*width));}
   void main(){
    vec2 p=q;
    p.x*=1.+p.y*.049;
    p.y+=.018*p.x*p.x;
    float r=length(p);
    float aa=max(.002,fwidth(r));
    if(r>1.078)discard;
    if(r>1.){
     gl_FragColor=vec4(.098,.166,.216,.44*(1.-smoothstep(.998,1.072,r)));return;
    }
    float d=sqrt(max(0.,1.-r*r));
    float edge=pow(r,7.);
    vec2 tangent=p*(.933+.084*r*r+.286*edge);
    vec2 uv=framing.xy+tangent*framing.zw;
    vec3 clear=textureLod(shot,uv,.17+1.9*edge).rgb;
    clear=pow(clear,vec3(1.09,1.074,1.063));
    vec3 reflection=textureLod(shot,vec2(.51,.45)-p*vec2(.433,.49)*(.86+d*.58),2.6).rgb;
    vec3 rimLight=mix(vec3(.996,.77,.344),vec3(.247,.93,1.),detail.z);
    vec3 color=mix(clear*vec3(.96,.982,1.),reflection*.95,edge*.92);
    color=mix(color,vec3(.034,.252,.367),.41*pow(r,4.));
    float white=gauss(r-.948,.017)*(.48+.42*p.y);
    float rim=gauss(r-.989,.013);
    color+=rimLight*(.32*rim+.19*gauss(r-.866,.052)*(.36-p.y*.69));
    color+=vec3(.88,.985,1.)*white;
    vec3 normal=vec3(p,d);
    float gloss=dot(normal,normalize(vec3(-.44,.714,.607)));
    float gleam=dot(normal,normalize(vec3(-.67,.525,.55)));
    float caustic=dot(normal,normalize(vec3(.48,-.666,.59)));
    color+=vec3(.98,.995,1.)*pow(max(0.,gloss),109.)*.88;
    color+=vec3(.94,.99,1.)*pow(max(0.,gleam),440.)*.88;
    color+=rimLight*pow(max(0.,caustic),41.)*.49;
    gl_FragColor=vec4(color,1.-smoothstep(1.-aa,1.+aa,r));
   }`}),a=new rt(new zt(2,2),o);return a.frustumCulled=!1,e.add(a),(c,{info:l,asp:h,phone:d})=>{let[p,f]=l.mark,m=Math.min(.154,Math.max(.085,70/Math.max(1,c.domElement.clientHeight))),v=d?Math.min(.086,.157*h,(.269-f-m)*.5):.108,g=d?.292+.33*(p+.138):.454+.39*(p+.13);n.set(g,.5+f+m+v,v/h,v);let u=(p-l.start)*h,_=Math.max(d?.034:.044,Math.min(d?.065:.074,Math.abs(u)*.595+.009));s.set(.5+l.start+Math.max(-.057,Math.min(.057,u*.5))/h,.5+(f+l.base)*.5-.003,_/h,_),r.set(0,0,l.support.broken?1:0,0),c.autoClear=!1,c.render(e,t),c.autoClear=!0}}function Iu(i){let e=new an,t=new Cn(-1,1,1,-1,.1,9);t.position.z=1;let n=new Yn,s=new zt(2,2);n.index=s.index,n.setAttribute("position",s.getAttribute("position"));let r=new Float32Array(624),o=new Float32Array(624),a=(f,m)=>n.setAttribute(f,new zn(m,4).setUsage(Yi));a("bubble",r),a("spec",o);let c={value:1},l=new ot({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{film:{value:i.texture},ratio:c},vertexShader:`
  attribute vec4 bubble,spec;
  uniform float ratio;
  varying vec2 uv0,point;
  varying vec4 s;
  varying float radius,alpha;
  void main(){
   point=position.xy;
   s=spec;alpha=bubble.w;radius=bubble.z;
   vec2 shape=point*vec2(1.+s.x,1.-s.x);
   shape.y+=shape.x*s.y;
   uv0=bubble.xy+shape*radius*vec2(1./ratio,1.);
   gl_Position=vec4((uv0-.5)*2.,0.,1.);
  }`,fragmentShader:`
  uniform sampler2D film;
  uniform float ratio;
  varying vec2 uv0,point;
  varying vec4 s;
  varying float radius,alpha;
  void main(){
   vec2 q=point;
   float r=length(q);
   if(r>1.)discard;
   float da=max(.012,fwidth(r)),soft=da+s.w*.16;
   float rim=smoothstep(.4,.96,r);
   float n=sqrt(max(0.,1.-r*r));
   vec2 dir=vec2(1./ratio,1.)*q;
   vec3 through=textureLod(film,uv0+dir*radius*(.37+1.6*pow(r,4.)),.75+s.w*3.).rgb;
   vec3 mirror=textureLod(film,vec2(.5,.53)-q*vec2(.43,.45)*max(.48,n*1.36),2.6+s.w*2.).rgb;
   float crown=pow(max(0.,dot(vec3(q,n),normalize(vec3(.32,.68,.58)))),35.);
   float inner=pow(max(0.,dot(vec3(q,n),normalize(vec3(-.25,-.76,.46)))),54.);
   float ring=exp(-abs(r-.84)/(soft+.048));
   float glint=exp(-length((q-vec2(.016,.719))*vec2(6.7,14.)));
   vec3 dye=mix(vec3(.39,.89,.98),vec3(1.,.73,.26),s.z);
   vec3 color=mix(through*vec3(.69,.87,.91),mirror*.84+.035,rim);
   color+=dye*(.13*rim+.58*ring*(.46+.47*q.y)+crown*.84+inner*.47)+vec3(.76,.92,1.)*glint;
   float opacity=(1.-smoothstep(.97-soft,1.,r))*alpha*(.53+.47*rim);
   gl_FragColor=vec4(color,opacity);
  }`}),h=new rt(n,l);h.frustumCulled=!1,e.add(h);let d=Ci(8031),p=Array.from({length:72},()=>Array.from({length:7},d));return function(m,{water:v,splash:g,time:u,second:_,turn:x,asp:y,phone:w,plate:A,lips:R,fish:D,q:S,rest:b,pass:E,info:U,trail:B,mark:O,progress:k}){if(A)return;c.value=y;let q=0;function V(F,C,I,G,Y,se=0,oe=0){if(q>=156||G<.012||F<-.12||F>1.12||C<-.12||C>1.12)return;let ae=q*4;r[ae]=F,r[ae+1]=C,r[ae+2]=I,r[ae+3]=G,o[ae]=.057+.058*te(u*4+Y),o[ae+1]=.093*Qe(u*3+Y),o[ae+2]=se,o[ae+3]=oe,q++}for(let[F,[C,I,G,Y,se,oe,ae]]of p.entries()){if(F>=32)break;let W=F<6,ie=(I+u*(W?.059:.026)*(1+G)+.43*x)%1,ue=(W?.014+.023*G:.003+.008*G**3)*(w?.62:1),xe=(C>.5?.886:.09)+(C-.5)*.24+.089*te(ie*4+Y*23)-x*(.18+oe*.42),He=1-Pe(x/.79)*Pe((ie-.32)/.077);V(xe,ie*1.3-.14,ue,(W?.54:.64)*He*(.71+.28*te(u+se*5)),I*55,0,W?.8:0)}if(x<.44)for(let[F,C]of v.past.entries()){let I=u-C.t;if(I<0||I>1.08||C.size<.09)continue;let[G,Y,se,oe,ae]=p[F+7],W=Pe(I/.103)*(1-Pe((I-.11)/.93))*C.size*(1-Pe(x/.41)),Z=.094*(1-vt(-I*3.1));V(.5+(C.x+Z*C.dx+.014*te(7*I+Y*17)+I*.03*(oe-.5))/y,.5+C.y+Z*C.dy+I*(.07+.092*se),(.0018+.0054*G*G)*(.67+.39*W),W*.66,Y*12,.18,.12)}if(x<.85)for(let F=0;F<35;F++){let[C,I,G,Y,se,oe,ae]=p[F+32],W=(_-5.14*C+5.14)%5.14;if(W>1.35)continue;let Z=B(C*5.14);if(!Z)continue;let[ie,ue,xe,He]=Z,Ae=(1-Pe(W/1.29))*Pe(W/.085),P=W*(.042+.18*Y),Te=ie-He*.42+te(W*4+I*42)*(.011+W*.014),ce=1-ue+P+.024*(ae-.5);V(Te+.17*x+D.lead*Ae,ce-.19*x+D.riseBy*Ae,(.0022+.0084*G**3)*(w?.69:1),Ae*.88*(1-Pe(x/.71)),se*26,.4*Ae)}if(x>.08&&x<.96){let F=Pe((x-.08)/.88);for(let C=0;C<13;C++){let[I,G,Y,se,oe]=p[C],ae=(F-.27*I)/.77;ae<0||ae>1||V(.28+.4*I-.28*ae,.01+.98*ae+.16*G,.002+.015*Y**3,te(Fe*ae)*.85,43*G,.55)}}if(O&&k>0&&E){let F=ut(k/.53);for(let C=0;C<5;C++){let[I,G,Y,se,oe]=p[C+17],ae=(F-I*.44)*1.78;ae<0||ae>1||V(O[0]+.5+(I-.5)*.09*ae/y,O[1]+.5+(.082+.067*Y)*ae,.0035+.0024*se,te(Fe*ae)*.87,43*G,.96)}}if(x<.48||!E&&x>.92){let F=x<.48?_:b%5.14;for(let C=0;C<8;C++){let[I,G,Y,se,oe]=p[26+C],ae=F-(x<.48?1.077:1.55)-I*.261;if(ae<0||ae>1.17)continue;let W=.5+R.x*.5-(x<.48?1:-1)*(.034+ae*(.145+.11*se)+.028*te(6.7*ae+G*5))/y,Z=.5+R.y*.5+ae*(.11+oe*.174),ie=(.0036+.009*Y**3)*(w?.6:1);V(W,Z,ie,Pe(ae/.127)*(1-Pe((ae-.58)/.57))*.885,31*Y,.15)}}if(x>.371&&x<.956){let F=Pe((x-.371)/.585);for(let C=0;C<31;C++){let[I,G,Y,se,oe]=p[35+C],ae=(F-.21*I)/.77;ae<=0||ae>=1||V(.5+(I-.5)*1.22+.026*te(6*ae+Y*11),.46+.47*G-.37*ae*ae,.0025+.015*se**4,.88*te(Fe*ae),17*G,.28,.03+.36*oe)}}if(g.z>.003)for(let F=0;F<21;F++){let[C,I,G,Y,se]=p[26+F],oe=(x*6.37+C+1)%1,ae=4*oe*(1-oe),W=(I-.5)*(.022+.19*oe)/y,Z=(.021+.075*G)*ae+.016,ie=(.0016+.0047*Y**3)*(w?.81:1);V(.5+g.x+W,.5+g.y+Z,ie,g.z*te(Fe*oe)**.51,se*42,.59,.16*I)}if(x>.962){let F=(I,G,Y,se,oe,ae)=>{for(let W=0;W<oe;W++){let[Z,ie,ue,xe,He,Ae]=p[W+22],P=(I-Z*.056)/(.28+.09*xe);if(P<0||P>1)continue;let Te=(ie-.5)*.371*P/y,ce=(.19+.108*ue)*se*4*P*(.87-P);V(G+.5+Te,Y+.5+ce,.0016+.0047*He**4,te(Fe*P)**.43*.91,28*ue,ae,.17*Ae)}};if(E){F(S-.592+b*.371,U.apex[0],U.apex[1],.46,21,.64);let I=b%10.8-2.78;I>=0&&I<.6&&F(I*.76,R.x*.5-.028/y,R.y*.5+.009,.27,9,.24)}let C=(S-.27)*2.822+b;if(C>0&&C<1.95)for(let I=0;I<30;I++){let[G,Y,se,oe,ae,W]=p[I+36],Z=I%3===0,ie=(C-(Z?.81+.51*Y:.039+.41*Y))/(.19+.23*se);if(ie<=0||ie>=1)continue;let ue=(Z?.018+.22*G:-.433+.226*G)+.048*ie;V(ue+.5,.406+.063*4*ie*(1-ie)*oe,.0013+.0029*W,te(Fe*ie)*.8,46*se,.63,.24)}(!E||U.split)&&F(S-.363+b*.371,U.start+(U.end-U.start)*.53,-.091,.39,19,.085)}n.instanceCount=q,n.attributes.bubble.needsUpdate=n.attributes.spec.needsUpdate=!0,m.autoClear=!1,m.render(e,t),m.autoClear=!0}}var Lu=i=>globalThis.PRINTS?.[i]||i;async function br(i){let e=Promise.all([Cu(),Xl(Lu("sunrise.webp"),!0)]),t=()=>new Promise(V=>setTimeout(V,0));await t();let n=new Ls({canvas:i,antialias:!1,powerPreference:"high-performance"}),s=new an,r=new nn(36,1,.05,110),o={current:{value:new ht},stream:{value:new ht},splash:{value:st()},contact:{value:new ht},viewWidth:{value:1},clock:{value:0},wide:{value:1},sun:{value:st(5.3,4,-3.3)},deep:{value:0},turn:{value:0},touch:{value:st(0,0,0)},stir:{value:0},actor:{value:st(0,0,0)},visitor:{value:st()},glint:{value:0},px:{value:1}},[[a,c],l]=await Promise.all([e,vo(o,Lu).catch(()=>null)]),h=new rn(1,1,{depthTexture:new Hi(1,1),type:Rn,generateMipmaps:!0,minFilter:dr}),d=Iu(h),p=Pu(h),f=new an,m=new Cn(-1,1,1,-1,.1,9);m.position.z=1;let v=new ot({uniforms:{...o,pointer:{value:new ct},tap:{value:st(0,0,9)},shot:{value:h.texture},depth:{value:h.depthTexture},size:{value:new ct},focal:{value:7.8}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform sampler2D shot,depth;
 uniform vec2 size,pointer;
 uniform vec4 current,stream;
 uniform vec3 tap;
 uniform float stir;
 uniform vec3 splash;
 uniform float focal,deep,clock,turn,wide;
 varying vec2 st;
 float z(vec2 uv){return .05*110./(110.-texture2D(depth,uv).r*109.95);}
 float hash(vec2 v){return fract(52.982*fract(dot(v,vec2(.06711056,.00583715))));}
 void main(){
  vec2 p=st-.5;
  float d=z(st);
  float coc=min(4.25,max(0.,abs(1.-focal/d)*3.15-.64));
  if(d>56.)coc=0.37;
  float r=length(p);
  vec2 warp=p*dot(p,p)*.003;
  vec2 uv=st;
  vec2 aspect=vec2(wide,1.);
  vec2 ray=(st-pointer)*aspect;
  float sparkle=stir*exp(-dot(ray,ray)*41.);
  vec2 trail=ray+current.zw*.049;
  float whirl=exp(-dot(trail,trail)*53.)*stream.x;
  vec2 eddy=vec2(-trail.y,trail.x)*sin(67.*length(trail)-clock*4.8);
  uv+=whirl*(eddy*.047-current.zw*.0016)/aspect;
  sparkle*=.74+.11*stream.y;
  float ring=0.;
  if(tap.z<1.26){
   vec2 offset=(st-tap.xy)*aspect;
   float gap=length(offset)-.31*sqrt(max(.00001,tap.z));
   ring=exp(-abs(gap)*44.)*(1.-smoothstep(.0,1.26,tap.z));
   uv+=offset*(.044*ring*sin(gap*162.))/aspect;
  }
  float water=0.,edge=0.,crossing=0.,lens=0.;
  if(turn>.12){
   float move=1.-smoothstep(.12,.79,turn);
   float wx=p.x*wide;
   float lip=-.092+.013*sin(wx*7.+clock*.97)+.006*sin(wx*18.-clock*1.2);
   lip+=.763*move+move*(.061*sin(wx*16.+3.*turn)+.094*wx);
   float radius=abs((p.x-splash.x)*wide);
   float lift=splash.z*exp(-radius*19.);
   lip+=lift*(.017+.007*sin(173.*radius-18.*turn));
   float phase=wx*19.+sin(wx*52.-clock*3.2)+clock*1.72;
   float gap=p.y-lip-.0014*sin(phase);
   float band=1.-smoothstep(.002,.047,abs(gap));
   crossing=smoothstep(.15,.43,turn)*(1.-smoothstep(.58,.85,turn));
   water=(1.-smoothstep(-.012,.003,gap))*smoothstep(.31,.65,turn);
   float glass=exp(-abs(gap)*84.);
   float ripple=sin(224.*p.y+sin(47.*wx-clock)*1.8+clock*3.1);
   edge=pow(glass,.64)*(.63+.27*sin(23.*wx-clock));
   uv.x+=(.0017*water*ripple+band*(.0017+.0078*crossing)*sin(phase)) /wide;
   uv.y+=band*(.003+.013*crossing)*sin(59.*gap+.62*sin(phase))-.011*water*crossing;
   lens=.41*exp(-abs(gap-.003)*660.)+.32*exp(-abs(gap+.011+.003*sin(phase))*470.);
   coc+=band*(.59+.87*crossing);
  }
  vec3 c=textureLod(shot,uv,coc).rgb;
  if(turn>.41&&p.y<0.&&p.y>-.136){
   float wet=smoothstep(.48,.92,turn);
   float h=-p.y;
   float wobble=sin(st.x*59.7+sin(st.y*318.1+clock*2.76)*3.+clock);
   float line=.094-.013*sin(p.x*wide*7.+clock*.97)-.006*sin(p.x*wide*18.-clock*1.2);
   float mirage=sin(p.x*135.+clock*1.78+sin(p.y*658.*1.87-clock*3.4)*2.1);
   vec2 reflected=vec2(st.x+.0028*wobble+.0027*mirage,.5+h*1.67+.013*wobble+.013*mirage);
   vec3 tint=textureLod(shot,reflected,1.5+abs(mirage)*1.32).rgb;
   float a=wet*smoothstep(.012,.036,h)*(1.-smoothstep(line-.012,line,h))*(.2+.102*wobble);
   c=mix(c,tint*vec3(.994,.827,.673),a);
  }
  vec3 halo=textureLod(shot,st,4.7).rgb;
  vec3 outer=textureLod(shot,st,6.6).rgb;
  c+=max(vec3(0.),halo-.55)*.17+max(outer-.39,vec3(0.))*.14;
  c.r=mix(c.r,textureLod(shot,uv+warp,coc).r,.67);
  c.b=mix(c.b,textureLod(shot,uv-warp,coc).b,.77);
  float nearBody=1.-smoothstep(14.,21.,d);
  c=mix(c,c*vec3(.69,.935,.988)+vec3(.013,.072,.089),water*nearBody*.76);
  c=mix(c,vec3(.014,.276,.324),edge*(.17+.54*crossing));
  c+=vec3(.714,.973,.876)*lens*(.33+.67*crossing);
  c+=vec3(.113,.091,.053)*sparkle+vec3(.25,.36,.33)*ring;
  c*=1.-.78*dot(p,p);
  c=pow(max(c,vec3(0.)),vec3(1.06,1.08,1.04));
  c+=vec3(.006,.009,.022);
  c+=(hash(gl_FragCoord.xy+floor(clock*25.))-.5)*.021;
  gl_FragColor=vec4(c,1.);
 }`});f.add(new rt(new zt(2,2),v));let g=yu(s,o),u=lu(s,o),_=bu(s,o),x=Mu(s,o),y=vu();Qh(s,o),eu(s,o),Su(s,o,c,l?.texture);let w=Zl(s,o,a),A=Zl(s,o,a,!0),R=A.object,D=new ct,S,b,E,U;function B(){S=i.clientWidth||S||1,b=i.clientHeight||b||1,E=r.aspect=S/b,U=E<.95;let V=Math.min(1.8,Math.max(1.07,devicePixelRatio),Math.sqrt(224e4/(S*b)));D.x===Math.floor(S*V)&&D.y===Math.floor(b*V)||(n.setDrawingBufferSize(S,b,V),n.getDrawingBufferSize(D),h.setSize(D.x,D.y),v.uniforms.size.value.copy(D),o.viewWidth.value=D.x,o.px.value=D.y/880,o.wide.value=E)}if(await t(),B(),typeof document<"u"&&n.extensions.has("KHR_parallel_shader_compile")){let V=n.getRenderTarget();n.setRenderTarget(h);let F=n.compileAsync(s,r);n.setRenderTarget(V),await Promise.all([F,n.compileAsync(f,m)])}await t();let O=-1,k=(V,F,C)=>st(V,F,.5).unproject(r).sub(r.position).normalize().multiplyScalar(C).add(r.position);function q({time:V,turn:F=0,mx:C=0,my:I=0,rawX:G=C,rawY:Y=I,dive:se=0,stir:oe=0,knock:ae=null,action:W=-1,score:Z=0,plate:ie=!1,rest:ue=0,live:xe=!1,winding:He=!1,inspect:Ae=!1}){O<0&&(O=V);let P=qe(Pe(F),F,.43),Te=V,ce=((Te-O)%5.14+5.14)%5.14,Ce=te(F*Fe);o.clock.value=Te,o.turn.value=P,o.deep.value=Pe((P-.52)/.48),o.stir.value=oe;let fe=y(Te,P,G,Y,oe,ae,E,se),{px:Ye,py:Ue,vx:Ie,vy:Le,force:Ve,motion:L}=fe;o.current.value.set(Ye,Ue,Ie,Le),o.stream.value.set(Ve,L,E,oe),v.uniforms.pointer.value.set(.5+Ye/E,.5+Ue),ae?v.uniforms.tap.value.set(ae[0],ae[1],Te-ae[2]):v.uniforms.tap.value.z=9,r.fov=qe(U?43:36,U?51:38,P),o.sun.value.set((U?1.26:4.7)+.21*C*(1-P),3.55+.12*I*(1-P),-3.3);let M=7.65-2.67*Ce+1.6*P,J=(.041+.042*(1-P))*C+.835*P,H=st(.35*P,-.86*P+(.064+.049*(1-P))*I+.08*te(.49*Te),-1.6*P);r.position.copy(H).add(st(te(J)*M,.21-.66*Ce+.087*Qe(.67*Te),Qe(J)*M)),r.lookAt(H),r.rotateZ((-.038+.034*C+.014*te(Te*.46))*(1-P)-.182*Ce),r.updateProjectionMatrix(),r.updateMatrixWorld(),r.userData.pivot=H;let K=M*2*Math.tan(r.fov*Fe/360),ee=E*K,_e=Pi(Z,W,U),{pos:le,main:Ee,ghost:pe,split:de,q:me}=_e,Ge=qe(U?Math.min(.267,E*.37):Math.min(.338,E*.251),U?Math.min(.146,E*.212):Math.min(.16,E*.128),P)+Ce*(U?-.036*E:Math.min(.079,E*.049)),Re=ce*Xt/5.14,be=Math.exp(-(((ce-1.97)/.37)**2)),ke=(U?.018:.169)+.026*te(Re*2+.38)+C*.026-.028*be,z=(U?.069:-.006)+.023*te(Re*2-.57)+.03*be+I*.016,ve=_e.speed*E/Ge,ye=Pe((P-.33)/.67),we=($e,Dt,ft)=>{let xt=Hn(Z,!ft),Ft=$e.rig.act({time:Te,turn:P,score:Z,q:me,swimTime:ce,speed:ve,good:xt,rest:ue,live:xe,mx:C,my:I,stir:oe,echo:ft,waterFlow:fe}),yt=xt?0:Pe((me-.316)/.27),St=yt*Pe(ue/.98)*(.5-.5*Qe(ue*1.11)),Rt=qe(ke,Dt[0],ye)+(U?.064-.024*P:.074*P+.002)*Ce+yt*.019*te(Te*1.46)-St*(ft?.028:.081),Gt=Ge*(ft?.753:1),bn=yt*(.014*te(Te*2.7)+.008*Qe(Te*3.71))-.021*St,ln=qe(z,Dt[1]+Gt*.89,ye)+.012*Ce+bn-(ft?.076:0);return $e.object.quaternion.copy(r.quaternion),$e.object.scale.setScalar(K*Gt),$e.object.position.set(Rt*ee,(ln-Gt*.873)*K,ft?-.19:0).applyQuaternion(r.quaternion).add(H),$e.object.updateMatrixWorld(),Ft},ge=we(w,le,!1);_({t:P,q:me,rest:ue,height:K,dist:M,mobile:U,plate:ie||He}),R.visible=!ie&&P>.997&&de&&me>.192,A.fade.value=Pe((me-.192)/.157),R.visible&&we(A,_e.other,!0);let re=$e=>w.object.localToWorld(ge[$e].clone()).project(r),De=re("neck"),We=re("nose"),je=re("mouth"),Ke=re("hand");o.actor.value.copy(w.object.localToWorld(st(0,1.03,0))),o.touch.value.copy(k(C,I,M));let dt=u({time:Te,second:ce,t:P,camera:r,width:ee,height:K,dist:M,mobile:U,mx:C,my:I,stir:oe,water:fe,plate:ie,head:We,palm:Ke,q:me,pass:Hn(Z,!0),rest:ue});if(x(r,Te,P,fe),dt.visible){let $e=dt.x-.5*We.x,Dt=dt.y-.5*We.y,ft=w.rig.eye,xt=(1-P)*Ye*2/E+P*C,Ft=(1-P)*Ue*2+P*I,yt=oe*(P*Pe(ue/.72)+(1-P)*.82)*Math.exp(-.91*((xt-We.x)**2+(Ft-We.y)**2));ft.x=qe(qe(ft.x,Math.tanh(8*$e),.76),Math.tanh(3.1*(xt-We.x)),yt),ft.y=qe(qe(ft.y,Math.tanh(8*Dt),.67),Math.tanh(3.1*(Ft-We.y)),yt)}return w.object.visible=!ie,g({time:Te,t:P,water:fe,camera:r,width:ee,height:K,x:De.x*.5,y:De.y*.5,mob:U,fit:Ge*3.48/E,phase:W,info:_e,score:Z,rest:ue,main:!ie&&P>.999?Ee:null,ghost:!ie&&P>.999?pe:null}),v.uniforms.focal.value=M-.33*Ge*K,l?.render(n,D,P,C),n.setRenderTarget(h),n.render(s,r),n.setRenderTarget(null),n.render(f,m),d(n,{water:fe,splash:o.splash.value,time:Te,second:ce,turn:P,asp:E,phone:U,plate:ie||He,lips:je,fish:dt,q:me,rest:ue,pass:Hn(Z,!0),info:_e,trail:$e=>ou(U,$e),mark:P>.999&&W>0&&me>Z/1e3?_e.mark:null,progress:(me-Z*.001)*1.8}),Ae&&p(n,{info:_e,asp:E,phone:U}),_e}return i.dataset.stroke="ready",{draw:q,fit:B}}function Du(){let i,e,t=n=>{globalThis.innerWidth=e.clientWidth=n.w,globalThis.innerHeight=e.clientHeight=n.h,globalThis.devicePixelRatio=n.dpr};self.onmessage=async({data:n})=>{try{if(n.surface){e=n.surface,e.dataset={},t(n),n.prints&&(globalThis.PRINTS=n.prints),e.addEventListener("webglcontextlost",()=>self.postMessage({failure:"context"})),i=await br(e),i.draw(n.first);let s=e.getContext("webgl2"),r=s.getExtension("WEBGL_debug_renderer_info");s.flush(),self.postMessage({ready:!0,renderer:r&&s.getParameter(r.UNMASKED_RENDERER_WEBGL)})}else n.frame&&((n.w!==e.clientWidth||n.h!==e.clientHeight||n.dpr!==devicePixelRatio)&&(t(n),i.fit()),i.draw(n.frame),self.postMessage({drawn:n.serial}))}catch(s){self.postMessage({failure:s.message})}},self.postMessage({hello:!0})}function Uu(i,e,t,n){if(!i.transferControlToOffscreen||typeof Worker>"u"||!globalThis.createImageBitmap)return br(i);let s=n.src,r=!s;if(r){let o=n.textContent,a="/*TIDE_THREAD*/",c=o.indexOf(a);if(c<0)return br(i);s=URL.createObjectURL(new Blob([o.slice(c+a.length)],{type:"text/javascript"}))}return new Promise((o,a)=>{let c,l=!1,h=!1,d=!1,p=null,f=0,m=!1,v=()=>({w:i.clientWidth,h:i.clientHeight,dpr:devicePixelRatio});function g(){m||(m=!0,c?.terminate(),r&&URL.revokeObjectURL(s),h?t():l?a(Error("Graphics unavailable")):br(i).then(o,a))}try{c=new Worker(s,{name:"Tobiuo"})}catch{return g()}let u=_=>{if(!m){if(d){p=_;return}d=!0,c.postMessage({...v(),frame:_,serial:++f})}};c.onerror=_=>{_.preventDefault(),g()},c.onmessage=({data:_})=>{if(_.failure){g();return}if(_.hello){r&&URL.revokeObjectURL(s);let x=r?Object.fromEntries(["feint.gz","harbour.gz","sunrise.webp","meridian.webp"].map(y=>[y,globalThis.PRINTS[y]])):null;try{let y=i.transferControlToOffscreen();l=!0;let w=()=>{if(!m)try{c.postMessage({...v(),first:e,surface:y,prints:x},[y])}catch{g()}};if(performance.getEntriesByName("first-contentful-paint").length||!globalThis.PerformanceObserver)w();else{let A=!1,R=()=>{A||(A=!0,D.disconnect(),w())},D=new PerformanceObserver(S=>{S.getEntriesByName("first-contentful-paint").length&&R()});setTimeout(R,420),D.observe({type:"paint",buffered:!0})}}catch{g()}}else if(_.ready)h=!0,i.dataset.stroke="ready",i.dataset.thread="worker",i.dataset.gpu=_.renderer||"WebGL2",o({draw:u,fit:()=>{},dispose:g});else if(_.drawn&&(d=!1,p)){let x=p;p=null,u(x)}}})}function Nu(i){let e=document.createElement("canvas");e.id="trace",e.setAttribute("aria-hidden","true"),document.getElementById("backup").after(e);let t=e.getContext("2d"),n=new Image;n.onload=i,n.src=globalThis.PRINTS?.["l48.webp"]||"l48.webp";let s,r,o;function a(){s=innerWidth,r=innerHeight,o=s/r<.95;let l=Math.min(2,devicePixelRatio);e.width=s*l,e.height=r*l,t.setTransform(l,0,0,l,0,0)}a();function c({turn:l,score:h,action:d}){if(t.clearRect(0,0,s,r),l<.5)return;let p=Pi(h,d,o),f=u=>s*(.5+u),m=u=>r*(.5-u),v=(u,_,x)=>{if(u){t.beginPath();for(let[y,w]of u)t.lineTo(f(y),m(w));t.strokeStyle=_,t.lineWidth=Math.max(2,x*r),t.stroke()}};if(v(p.main,p.support.broken?"#8de6ed":"#fa9648",.005),p.support.caught)for(let u=-1;u<2;u++){let[_,x]=p.mark;v([[p.start,p.base+u*.006],[(_+p.start)*.5,(x+p.base)*.5+u*.005],[_,x]],"#ffd087",.002)}v(p.ghost,"#8de6ed",.004);function g([u,_],x){let y=(o?Math.min(.415,.31*r/s):Math.min(.314,.321*r/s))*(x?.748:1),w=s*y,A=w*384/448;t.save(),t.translate(f(u),m(_-(x?.061:0))-A*.469),x&&(t.globalAlpha=.48*Pe(((p.pos[1]-p.other[1])/(A/r)-.44)/.41),t.filter="brightness(.87) grayscale(100%) sepia(100%) hue-rotate(135deg) saturate(280%)");let R=p.q<.06?2:x||!Hn(h,!0)?1:0;n.naturalWidth?t.drawImage(n,448*R,0,448,384,-w/2,-A/2,w,A):(t.fillStyle=x?"#93ebff":"#ffb881",t.beginPath(),t.arc(0,A*.353,Math.max(5,r*.012),0,Math.PI*2),t.fill()),t.restore()}g(p.pos,!1),p.split&&g(p.other,!0)}return{draw:c,fit:a}}typeof document>"u"?Du():wg(document.currentScript);function wg(i){let e=N=>document.getElementById(N),t=e("sea"),n=e("water"),s=()=>innerWidth/innerHeight<.95,r=matchMedia("(prefers-reduced-motion: reduce)"),o={ru:{name:"\u0425\u043B\u043E\u0440\u0438\u0434\u0430",other:"EN",lang:"English",unit:"\u043C\u0441",hint:"\u041F\u043E\u0442\u044F\u043D\u0438 \u043B\u0435\u043D\u0442\u0443 \u0432\u043B\u0435\u0432\u043E",hints:"\u041F\u043E\u0442\u044F\u043D\u0438 \u0432\u0432\u0435\u0440\u0445",return:"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043D\u0430\u0447\u0430\u043B\u0443",close:"\u0417\u0430\u043A\u0440\u044B\u0442\u044C",see:"\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0432 \u0438\u0433\u0440\u0435",angles:"\u0421 \u0434\u0432\u0443\u0445 \u0440\u0430\u043A\u0443\u0440\u0441\u043E\u0432",front:"\u041B\u0443\u043C\u0438 \u0442\u044F\u043D\u0435\u0442\u0441\u044F \u0437\u0430 \u0437\u043E\u043B\u043E\u0442\u043E\u0439 \u043B\u0435\u0442\u0443\u0447\u0435\u0439 \u0440\u044B\u0431\u043E\u0439. \u0417\u0430 \u043F\u043B\u0435\u0447\u043E\u043C \u0432\u044C\u0451\u0442\u0441\u044F \u043E\u0440\u0430\u043D\u0436\u0435\u0432\u0430\u044F \u043B\u0435\u043D\u0442\u0430.",back:"\u041E\u0431\u043E\u0440\u0432\u0430\u043D\u043D\u0430\u044F \u043B\u0435\u043D\u0442\u0430 \u043E\u0431\u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u043A\u0440\u0430\u0439. \u0414\u0432\u0435 \u043D\u0438\u0442\u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0438\u0441\u0445\u043E\u0434\u044B \u043E\u0434\u043D\u043E\u0433\u043E \u043F\u0440\u044B\u0436\u043A\u0430.",instructions:"\u041F\u0440\u043E\u043A\u0440\u0443\u0442\u0438 \u0432\u043D\u0438\u0437 \u0438\u043B\u0438 \u043F\u043E\u0442\u044F\u043D\u0438 \u043B\u0435\u043D\u0442\u0443 \u0432\u043B\u0435\u0432\u043E \u043B\u0438\u0431\u043E \u0432\u0432\u0435\u0440\u0445. \u0421\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u043F\u0440\u0430\u0432\u043E \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0440\u044B\u0436\u043A\u0443, \u0432\u043B\u0435\u0432\u043E \u0438\u043B\u0438 Esc \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442. \u041F\u0440\u043E\u0431\u0435\u043B \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0435\u0442 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043D\u0430 \u043E\u0431\u043B\u043E\u0436\u043A\u0435. \u041F\u043E\u0441\u043B\u0435 \u043F\u0440\u044B\u0436\u043A\u0430 \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u0438 \u0432\u043D\u0438\u0437 \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 Page Down, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C \u0438\u0437 \u0438\u0433\u0440\u044B. \u0412 \u043E\u043F\u044B\u0442\u0435 \u0441\u0434\u0432\u0438\u043D\u044C \u043F\u043E\u043B\u0437\u0443\u043D\u043E\u043A \u0438\u043B\u0438 \u043D\u0430\u0436\u043C\u0438 \u043D\u0430 \u0432\u043E\u0434\u0443 \u0434\u043B\u044F \u0441\u0432\u043E\u0435\u0433\u043E \u043F\u0440\u044B\u0436\u043A\u0430. \u041F\u0440\u043E\u0431\u0435\u043B \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442 \u0440\u0430\u0437\u0431\u0435\u0433 \u0438 \u0444\u0438\u043A\u0441\u0438\u0440\u0443\u0435\u0442 \u043C\u043E\u043C\u0435\u043D\u0442. \u0427\u0442\u043E\u0431\u044B \u0432\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u043F\u0440\u0438\u043C\u0435\u0440\u0443, \u043D\u0430\u0436\u043C\u0438 R.",edge:"0 \xB7 \u043A\u0440\u0430\u0439",title:"115 \u043C\u0441",after:"\u043D\u0430 \u043F\u0440\u044B\u0436\u043E\u043A",topic:"\u0417\u0430\u0447\u0435\u043C 115\xA0\u043C\u0441?",range:"\u041C\u043E\u043C\u0435\u043D\u0442 \u043D\u0430\u0436\u0430\u0442\u0438\u044F \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u043A\u0440\u0430\u044F",sample:"\u041F\u0440\u0438\u043C\u0435\u0440",playAgain:"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",sampleGo:"\u041F\u0440\u0438\u043C\u0435\u0440",reason:"\u041A\u0430\u043A \u044D\u0442\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442?",guide:"\u0421\u0434\u0432\u0438\u043D\u044C \u043A\u0430\u043F\u043B\u044E",start:"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0432\u043E\u0434\u044B",press:"\u0415\u0449\u0451 \u0440\u0430\u0437 \u2014 \u043F\u0440\u044B\u0436\u043E\u043A",space:"\u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u043F\u0440\u044B\u0436\u043E\u043A",jump:"\u041F\u0440\u044B\u0436\u043E\u043A",miss:"\u041C\u0438\u043C\u043E",yes:"\u0421 \u0434\u043E\u043F\u0443\u0441\u043A\u043E\u043C",no:"\u0411\u0435\u0437 \u0434\u043E\u043F\u0443\u0441\u043A\u0430",same:"\u041E\u0431\u0430 \u043F\u0440\u044B\u0436\u043A\u0430 \u0443\u0434\u0430\u043B\u0438\u0441\u044C",late:"\u041F\u043E\u0437\u0434\u043D\u043E \u0434\u043B\u044F \u043F\u0440\u044B\u0436\u043A\u0430",saved:"\u0414\u043E\u043F\u0443\u0441\u043A \u0441\u043F\u0430\u0441 \u043F\u0440\u044B\u0436\u043E\u043A",again:"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0432\u043E\u0434\u044B \u0434\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u0430",key:"\u0422\u0432\u043E\u0439 \u043F\u0440\u044B\u0436\u043E\u043A",early:"\u0421\u043B\u0438\u0448\u043A\u043E\u043C \u0440\u0430\u043D\u043E",empty:"\u041D\u0430\u0436\u0430\u0442\u0438\u044F \u043D\u0435 \u0431\u044B\u043B\u043E",still:"\u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0432\u043E\u0434\u044B \u0434\u043B\u044F \u0440\u0430\u0437\u0431\u0435\u0433\u0430",note1:"\u041B\u0443\u043C\u0438 \u0443\u0436\u0435 \u0437\u0430 \u043A\u0440\u0430\u0435\u043C \u043B\u0435\u043D\u0442\u044B. \u0417\u043E\u043B\u043E\u0442\u044B\u0435 \u043D\u0438\u0442\u0438 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u043A\u0430\u043A \u0434\u043E\u043B\u0433\u043E \u0438\u0433\u0440\u0430 \u0435\u0449\u0451 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u0435\u0439 \u043F\u0440\u044B\u0433\u043D\u0443\u0442\u044C. \u042D\u0442\u043E \u0438 \u0435\u0441\u0442\u044C \u0434\u043E\u043F\u0443\u0441\u043A.",note2:"\u0412 \u043F\u0440\u0438\u043C\u0435\u0440\u0435 \u043D\u0430\u0436\u0430\u0442\u0438\u0435 \u043E\u043F\u043E\u0437\u0434\u0430\u043B\u043E \u043D\u0430 80\xA0\u043C\u0441. \u0421 \u0434\u043E\u043F\u0443\u0441\u043A\u043E\u043C \u041B\u0443\u043C\u0438 \u0434\u043E\u043B\u0435\u0442\u0430\u0435\u0442 \u0434\u043E \u043B\u0435\u043D\u0442\u044B, \u0431\u0435\u0437 \u043D\u0435\u0433\u043E \u043F\u0430\u0434\u0430\u0435\u0442 \u0432 \u0432\u043E\u0434\u0443.",note3:"\u041A\u0430\u043F\u043B\u044F \u043C\u0435\u043D\u044F\u0435\u0442 \u043C\u043E\u043C\u0435\u043D\u0442 \u043F\u0440\u044B\u0436\u043A\u0430. \u041A\u043E\u0441\u043D\u0438\u0441\u044C \u0432\u043E\u0434\u044B \u0434\u043B\u044F \u0440\u0430\u0437\u0431\u0435\u0433\u0430 \u0438 \u0435\u0449\u0451 \u0440\u0430\u0437 \u0434\u043B\u044F \u043F\u0440\u044B\u0436\u043A\u0430. \u041C\u043E\u0436\u043D\u043E \u043D\u0430\u0436\u0430\u0442\u044C \u043F\u0440\u043E\u0431\u0435\u043B \u0434\u0432\u0430\u0436\u0434\u044B.",note4:"\u041D\u043E\u043B\u044C \u2014 \u043A\u0440\u0430\u0439 \u043B\u0435\u043D\u0442\u044B. \u041F\u0440\u0438 +115\xA0\u043C\u0441 \u0443\u0436\u0435 \u043F\u043E\u0437\u0434\u043D\u043E. \u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u043E\u0434\u043D\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u043E The Plexus. \u0412 \u0438\u0433\u0440\u0435 \u0435\u0441\u0442\u044C \u0435\u0449\u0451 \u0432\u0437\u043C\u0430\u0445 \u0438 \u043F\u0440\u044B\u0436\u043E\u043A \u043E\u0442 \u0441\u0442\u0435\u043D\u044B."},en:{name:"Chlorida",other:"RU",lang:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",unit:"ms",hint:"Drag the ribbon left",hints:"Swipe up",return:"Back to the surface",close:"Close",see:"See it in-game",angles:"Two camera angles",front:"Lumi reaches for a gold flying fish. An orange ribbon trails from her jacket.",back:"The cut end of the ribbon marks the edge. Two threads show two outcomes of one jump.",instructions:"Scroll down or drag the ribbon left or up. Right arrow opens the jump. Left arrow or Escape goes back. Space pauses the cover. After the jump, scroll down or press Page Down for in-game footage. In the experiment drag the slider, or tap the water to start a run and tap again to jump. Space also starts a run and records the press. R restores the example.",edge:"0 \xB7 edge",title:"115 ms",after:"to jump",topic:"Why 115\xA0ms?",range:"Jump timing relative to the edge",sample:"Example",playAgain:"Replay",sampleGo:"Example",reason:"How does it work?",guide:"Drag the bead",start:"Tap the water to start",press:"Tap again to jump",space:"Space to jump",jump:"Jump",miss:"Miss",yes:"With grace",no:"Without grace",same:"Both jumps count",late:"Both too late",saved:"Grace saved the jump",again:"Tap the water to replay",key:"Your jump",early:"Too early. Try near the edge",empty:"No input recorded",still:"Tap the water to start",note1:"Lumi has run past the edge. The gold threads show how long she can still jump. That extra time is the grace period.",note2:"In the example, the press comes 80\xA0ms late. With grace she lands on the ribbon. Without it she falls into the water.",note3:"Drag the bead to change the timing. Tap the water once to run and again to jump. Space works the same way.",note4:"Zero marks the edge. At +115\xA0ms it\u2019s too late. This shows one rule from The Plexus. The game also has flaps and wall jumps."}},a=location.hostname==="chlorida.github.io"&&!/^ru(-|$)/i.test(navigator.language);function c(){let N=new URL(location.href).searchParams.get("lang");return N==="ru"||N==="en"?N:a?"en":"ru"}let l=c(),h=o[l],d=null,p=!1,f=!1,m=!1,v=null,g=2.17,u=0,_=0,x=location.hash==="#jump"?1:0,y=x,w=null,A=[0,0,-12],R=0,D=0,S=0,b=0,E=0,U=0,B=-30,O=0,k=performance.now(),q=0,V="idle",F=80,C=!1,I=-1,G=0,Y="",se=!1,oe=!1,ae=!1,W=null,Z=null,ie=0,ue=null,xe=2580,He=.72;function Ae(){V!=="idle"&&(ce()||(Z={phase:I,ms:Ye(),source:V,rest:V==="result"?Math.max(0,g-ie):0}),De())}function P(N){if(ce()||x!==1||Z||I<.16)return;let he=V==="live"?181:Number(Ie.value);ue={at:N,phase:I,ms:he,rest:V==="result"?Math.max(0,g-ie):0}}function Te(N){let he=x,et=I,T=Ye();Z&&(he=ut(x/He),et=Z.phase*Pe((x-He)/(1-He)),T=Z.ms);let X=V==="result"?Math.max(0,g-ie):Z?.rest||0,j=!1;if(ue){let Q=ut((N-ue.at)/489);Q>=1||ce()||Z?ue=null:(j=!0,et=qe(ue.phase,I,Pe(Q)),T=ue.ms,X=ue.rest)}d.draw({time:g,turn:he,mx:S,my:b,rawX:R,rawY:D,dive:pe,stir:ce()?0:O,knock:ce()?null:A,score:T,action:et,rest:X,live:V==="live"&&!j,winding:j,inspect:!!W&&V==="result"&&x===1})}let ce=()=>r.matches||p,Ce=()=>performance.now(),fe=mn;tc();let Ye=()=>V==="live"?181:V==="idle"?0:F,Ue=N=>(N<0?"\u2212":N>0?"+":"")+Math.abs(N)+" "+h.unit,Ie=e("instant"),Le=e("notes"),Ve=t.querySelector("header"),L=Ve.querySelector("p"),M=0,J=0;function H(){if(x>.22)return;let N=ce()?0:O*(1-Pe(x/.22)),he=Math.round(N*S*50)*.1,et=Math.round(N*b*35)*.1;(he!==M||et!==J)&&(Ve.style.translate=he+"px "+-et+"px",L.style.translate=-he*.48+"px "+et*.48+"px",M=he,J=et);let T=N>.24&&S<.07&&S>-.99&&b<-.02&&b>-.66;T!==Ve.classList.contains("lit")&&Ve.classList.toggle("lit",T)}let K=0,ee=x,_e=!1,le=gu(z),Ee=sc(N=>z("work",!0,!N),()=>r.matches),pe=0,de=!1;function me(){de&&(de=!1,B=-30)}window.addEventListener("blur",me),document.documentElement.addEventListener("pointerleave",me),document.addEventListener("pointercancel",me);let Ge=Kl(),Re=ic(z,()=>be.retarget()),be=ac((N,he,et)=>{if(!N?.closest)return"";if(N.closest("#reel"))return N.closest("[data-guide]")?.dataset.guide||"";if(N.closest(".fieldLang"))return"language";if(N.closest("#close,#fieldExit"))return"close";if(N.closest("#wallSplit"))return"wipe";if(N.closest("#fieldLink"))return"enter";if(N.closest("#screenPlay"))return e("screenPlay").dataset.guide;if(N.closest(".chapters button"))return"chapter";if(N.closest("#fieldPrev"))return"prior";if(N.closest("#fieldNext"))return e("fieldNext").classList.contains("last")?"close":"forward";if(N.closest("dialog")||Le.open||le.field.open)return"";let T=N.closest("[data-guide]");if(T)return T.dataset.guide;if(N.closest("#locale"))return"language";if(le.active||!f)return"";if(N.closest("#time,#instant"))return V==="live"?"":"time";if(N.closest("#return"))return"return";if(N.closest("#example"))return"play";if(N.closest("#open"))return"details";if(!N.closest("#sea"))return"";if(W)return"hold";if(v?.drag)return v.from>.52?"reverse":"drag";if(w)return"";if(x===0)return"cover";if(x<1)return"drag";if(yt({clientX:he,clientY:et,pointerType:"mouse"}))return"bead";if(V==="live"){let X=-219+(Ce()-G)/8;return X>=-36&&X<115?"now":X>=115?"expired":"live"}return V==="play"?I<.59?"playing":"":Y==="empty"||Y==="early"?"late":"swim"}),ke=()=>location.hash.slice(1);function z(N,he=!0,et=!0,T=!0){let X=Us(N)?N:"";Ee.cancel(),Le.open&&Le.close();let j=Re.open;if(N==="reel"){if(j)return;me(),St(!0),V==="live"&&De(),le.active&&le.show("",!1,!1),t.inert=!0,Re.show(),he&&ve(),be.retarget();return}if(j&&(Re.hide(),u=Ce()),le.active&&!X){let Q=Ce()-K;w&&(w.at+=Q),ue&&(ue.at+=Q),G+=Q,u=Ce()}if(X&&!le.active&&(me(),K=Ce(),ee=x,St(!0),V==="live"&&De(),v&&(v=null,w=null)),t.inert=!!X,le.show(X,et,T),!X){let Q=N==="jump"?1:0;f?x!==Q||w||y!==Q?$e(Q,!1):he&&Q===1&&V==="idle"&&We():(x=y=Q,ge(),Sn()),T&&(j&&!Q?e("rushes"):t).focus({preventScroll:!0}),document.title=h.name+" \xB7 "+(Q?"The Plexus":l==="ru"?"\u0413\u0435\u0439\u043C\u0434\u0438\u0437\u0430\u0439\u043D\u0435\u0440 \u0438 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u043E\u0432":"Gameplay Designer & Game Prototyper"),re()}he&&ve(),be.retarget()}function ve(N=!1){let he=new URL(location.href);location.protocol!=="file:"&&(l==="en"||a?he.searchParams.set("lang",l):he.searchParams.delete("lang")),he.hash=Re.open?"reel":le.page||(y===1?"jump":""),location.href!==he.href&&history[N?"replaceState":"pushState"](null,"",he)}function ye(){h=o[l],document.documentElement.lang=l,document.title=h.name+" \xB7 "+(y===1?"The Plexus":l==="ru"?"\u0413\u0435\u0439\u043C\u0434\u0438\u0437\u0430\u0439\u043D\u0435\u0440 \u0438 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u043E\u0432":"Gameplay Designer & Game Prototyper"),le.translate(l),Re.translate(l),Ge(l),fe(e("jobFirst"),l==="ru"?"\u0413\u0435\u0439\u043C\u0434\u0438\u0437\u0430\u0439\u043D\u0435\u0440":"Gameplay Designer"),fe(e("jobLast"),l==="ru"?"\u0438 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0447\u0438\u043A \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u043E\u0432":"& Game Prototyper"),e("locale").href=(l==="ru"?"?lang=en":"?lang=ru")+location.hash,e("locale").title=h.lang,fe(document.querySelector("h1"),h.name),fe(e("return"),h.name),e("return").setAttribute("aria-label",h.return),fe(e("locale"),h.other),e("locale").lang=l==="ru"?"en":"ru",e("locale").setAttribute("aria-label",h.lang);let N=e("notesLang");fe(N,h.other),N.lang=e("locale").lang,N.setAttribute("aria-label",h.lang),fe(e("instruction"),h.instructions),fe(e("mark").querySelector("em"),h.title),fe(e("mark").querySelector("small"),h.after),fe(e("topic"),h.topic),Ee.translate(h.see,h.angles),e("close").setAttribute("aria-label",h.close),[...Le.querySelectorAll("p")].forEach((he,et)=>fe(he,h["note"+(et+1)])),fe(e("example"),h.sampleGo),fe(e("open"),h.reason),Ie.setAttribute("aria-label",h.range),fe(e("legend").children[1],h.edge),we(),ge()}function we(){let N=Hn(F,!0),he=Hn(F,!1),et=Y?h[Y]:V==="live"?ae?h.space:h.press:V==="play"?C?h.key:h.sample:V==="result"?N!==he?h.saved:N?h.same:h.late:h.start;p&&V==="idle"&&!Y&&(et=h.still),V==="result"&&F>0&&F<115&&(et=C?h.key:se||p?h.saved:h.guide),fe(e("example"),V==="result"&&(C||F===80)?h.playAgain:h.sampleGo),fe(e("result"),et),e("time").title=h.range;for(let[X,j,Q]of[["one",h.yes,N],["two",h.no,he]]){let $=e(X);fe($.firstElementChild,j),fe($.lastElementChild,Q?h.jump:h.miss)}let T=V==="live"||V==="idle";e("catchPoint").dataset.ms=Ue(F),t.dataset.dual=String(N!==he),t.dataset.thread=T?"waiting":N?he?"edge":"caught":"broken",fe(e("time"),T?"\u2014":Ue(F)),Ie.value=T?0:F,Ie.setAttribute("aria-valuetext",Ue(T?0:F)),Ie.disabled=V==="live",t.dataset.mode=V,t.dataset.landing=V==="result"?N?"land":"water":"pending",t.dataset.input=T?"none":C?"own":se?"slider":"sample",x===1&&fe(e("report"),(V==="result"&&N!==he?h.saved:et)+(T?"":" "+Ue(F)))}function ge(){let N=x===1&&!w&&!v,he=document.querySelector("header"),et=1-Pe(x/.21);he.style.opacity=et,he.style.transform="translate3d("+-x*33+"%,0,0)",he.inert=x!==0||!!w||!!v,he.setAttribute("aria-hidden",String(he.inert)),e("test").hidden=x<.69,e("test").inert=!N||!f,e("test").style.opacity=Z?0:Pe((x-.74)/.26),t.dataset.turn=N?"back":x===0&&!w?"front":"between",n.setAttribute("aria-label",N?h.back:h.front),fe(e("hint").lastElementChild,s()?h.hints:h.hint)}function re(){!oe&&!document.hidden&&!le.active&&!Re.open&&(oe=!0,requestAnimationFrame(ft))}function De(N=""){ue=null,V="idle",Y=N,I=-1,we(),re()}function We(N=0,he=Ce()){N===0&&P(he),Y="",V=ce()?"result":"play",G=he-N*xe,I=ce()?1:N,ce()&&(ie=g),we(),re()}function je(N=Ce()){if(V==="live"){let he=Math.round(-219+(N-G)/8);if(he<-60||he>180)return De(he<-60?"early":"empty");C=!0,se=!1,F=he,We(Math.max(I,(he+219)/913),N);return}P(N),Y="",V="live",G=N,I=0,we(),re()}function Ke(){C=!1,se=!1,F=80,We()}function dt(){w=null,x=y,v=null;let N=Z;Z=null,x===1?N?.source==="result"?(ie=g-N.rest,V="result",I=1,Y="",we()):N?.source==="play"?We(N.phase):N?.source==="live"?De():We():(k=Ce(),De()),ge(),re()}function $e(N,he=!0){if(St(!0),v=null,y=N,he&&ve(),N===0&&Ae(),document.title=h.name+" \xB7 "+(N===1?"The Plexus":"Gameplay Designer & Game Prototyper"),ce()||Math.abs(x-N)<.002){dt();return}w={at:Ce(),from:x,duration:Math.max(300,Math.abs(x-N)*1990)},ge(),re()}function Dt(){let N=Pi(Ye(),I,s()),he=(j,[Q,$],Se=0)=>{j.style.left=50+Q*100+"%",j.style.top=50-$*100+Se+"%"},et=V==="result"?1:V==="play"?Pe((N.q-(s()?.482:.39))/(s()?.114:.148)):0,T=e("mark");T.style.opacity=et,T.style.transform=et===1||ce()?"none":"translate3d("+(et-1)*23+"px,0,0)",he(e("edgeMark"),[N.start,N.base]),he(e("catchPoint"),N.mark),e("catchPoint").hidden=V==="idle"||V==="live"||V==="play"&&N.q<F/1e3;let X=V==="result"&&N.split;e("paths").hidden=!X}function ft(N){if(oe=!1,document.hidden||!f||le.active||Re.open)return;let he=Math.max(0,Math.min(.07,(N-(u||N))*.001));u=N;let et=V==="play"||V==="live",T=!ce()&&(!m||x>0)&&!Le.open;if(T){g+=he;let j=Math.max(1,Math.ceil(he*120)),Q=he/j,$=Math.exp(-1.27*Math.max(0,g-B-1.1));for(let Ne=0;Ne<j;Ne++)E+=(69*(R*$-S)-16.3*E)*Q,U+=(69*(D*$-b)-16.3*U)*Q,S+=E*Q,b+=U*Q;let Se=Math.exp(-1.48*Math.max(0,g-B-.16));O+=(Se-O)*(1-Math.exp(-he*(Se>O?12:5.5)))}if(w){let j=ut((N-w.at)/w.duration);x=qe(w.from,y,Pe(j)),j===1?dt():ge()}if(V==="play")I=Math.max(I,ut((N-G)/xe)),I===1&&(ie=g,V="result",we());else if(V==="live"){let j=-219+(N-G)/8;j>180.49?De("empty"):(I=ut((j+219)/913),Ie.value=Math.max(-60,Math.round(j)),fe(e("time"),Ue(Math.round(j))))}V==="result"&&F===80&&!C&&!se&&!ce()&&g-ie>5.48&&fe(e("result"),h.start),x>.68&&Dt(),be.update();let X=x===0&&!v&&!w;e("hint").style.opacity=X?ce()?.88:.87*Pe((N-k-2150)/860):0,d&&(!T||N-_>=14.9||v||!_)&&(Te(N),_=N),H(),(w||T||et||V==="play"||V==="live")&&re()}function xt(N,he){e(N).onclick=et=>{et.preventDefault(),he()}}e("rushes").onclick=N=>{N.ctrlKey||N.altKey||N.metaKey||N.shiftKey||(N.preventDefault(),z("reel"))},xt("locale",()=>{l=l==="en"?"ru":"en";let N=document.activeElement;if(ye(),ve(!0),be.update(),re(),!r.matches){let et=(Re.open?e("reel"):Le.open?Le:le.field.open?e("field"):le.active?e(e("album").dataset.page):t).querySelectorAll("h1,header p,#rushes,.logline,.shortLinks,#mark,#paths,#score,.copy h3,.copy p,.choices,.profession,.profile h2,.profile p,.contactLine,.footnote,.credit,.caption,figcaption,#explanation,.fieldStep,#topic,#notes p");for(let[T,X]of[...et].entries())X.getClientRects().length&&(X.getAnimations().filter(j=>j.id==="retype").forEach(j=>j.cancel()),X.animate([{opacity:.56,translate:"0 .23em",filter:"blur(.5px)"},{opacity:1,translate:"0 0",filter:"blur(0px)"}],{id:"retype",duration:298,delay:Math.min(T*17,82),fill:"backwards",easing:"cubic-bezier(.15,.83,.3,1)"}));for(let T of document.querySelectorAll("#locale .axis,.fieldLang .axis"))T.animate([{transform:"rotate(-150deg) scale(.6)"},{transform:"rotate(0) scale(1)"}],{duration:540,easing:"cubic-bezier(.16,.76,.29,1.33)"})}N?.matches(".fieldLang")&&N.focus({preventScroll:!0})}),xt("return",()=>{$e(0),t.focus({preventScroll:!0})}),xt("example",()=>{C&&V==="result"?We():Ke()}),xt("open",()=>{St(!0),(V==="live"||V==="play")&&De(),Le.showModal()}),xt("notesLang",()=>e("locale").click()),xt("close",()=>Le.close()),Le.onclose=()=>re(),Le.onclick=N=>{if(N.target===Le){let he=Le.getBoundingClientRect();(N.clientX<he.left||N.clientX>he.right||N.clientY<he.top||N.clientY>he.bottom)&&Le.close()}};function Ft(N){ue=null,V!=="result"&&(ie=g),F=N,C=!1,se=!0,Y="",V="result",I=1,we(),re()}Ie.oninput=()=>Ft(Number(Ie.value)),e("time").addEventListener("pointerdown",N=>{N.preventDefault(),N.stopPropagation(),Ie.disabled||(Ie.focus({preventScroll:!0}),t.dataset.scale="open")}),Ie.addEventListener("focus",()=>{t.dataset.scale="open"}),Ie.addEventListener("blur",()=>{delete t.dataset.scale});function yt(N){if(x!==1||V!=="result"||w||v)return!1;let[he,et]=Pi(F,1,s()).mark;return Math.hypot((.5+he)*innerWidth-N.clientX,(.5-et)*innerHeight-N.clientY)<(N.pointerType==="touch"?34:26)}function St(N=!1){if(!W)return;let he=W;W=null,delete t.dataset.bead,re(),n.hasPointerCapture(he.id)&&n.releasePointerCapture(he.id),N?(F=he.score,C=he.chosen,se=he.specified,we(),re()):he.changed||We()}function Rt(N){!N.isPrimary||ce()||m&&x===0||((!de||N.pointerType==="touch"&&N.type==="pointerdown")&&(pe++,de=!0),R=N.clientX/innerWidth*2-1,D=1-N.clientY/innerHeight*2,!m&&!ce()&&(B=g))}n.onpointerdown=N=>{if(!(le.active||N.button!==0||!N.isPrimary||v||W)){if(!f){let he=N.clientX,et=N.clientY,T=X=>{if(n.removeEventListener("pointerup",T),n.removeEventListener("pointercancel",T),X.type!=="pointerup"||le.active)return;let j=he-X.clientX,Q=et-X.clientY;y===0&&(Math.max(j,Q)>54||Math.hypot(j,Q)<12)?z("jump"):y===1&&Math.min(j,Q)<-54&&z("sea")};n.setPointerCapture(N.pointerId),n.addEventListener("pointerup",T),n.addEventListener("pointercancel",T);return}if(document.activeElement===Ie&&t.focus({preventScroll:!0}),Rt(N),!ce()&&!m&&(A=[N.clientX/innerWidth,1-N.clientY/innerHeight,g]),ae=!1,V==="live"){je(N.timeStamp);return}if(yt(N)){W={id:N.pointerId,x:N.clientX,score:F,chosen:C,specified:se,changed:!1},t.dataset.bead="held",n.setPointerCapture(N.pointerId),re();return}v={id:N.pointerId,x:N.clientX,y:N.clientY,from:x,prior:y,drag:!1,at:Ce()},w=null,n.setPointerCapture(N.pointerId)}},n.onpointermove=N=>{if(Rt(N),W&&N.pointerId===W.id){let j=N.clientX-W.x;if(!W.changed&&Math.abs(j)<2.5)return;W.changed=!0;let{start:Q,speed:$,end:Se}=Pi(0,1,s()),Ne=Se-Q,Xe=(W.score<0?W.score*$/1e3:W.score*Ne/694)+j/innerWidth,Be=Math.round(Xe<0?Xe*1e3/$:Xe*694/Ne);Ft(Math.max(-60,Math.min(180,Be)));return}if(v||(n.style.cursor=yt(N)?"ew-resize":"grab"),!v||v.id!==N.pointerId)return;let he=v,et=(he.x-N.clientX)/Math.min(innerWidth*.68,850),T=(he.y-N.clientY)/Math.min(innerHeight*.58,635),X=Math.abs(et)>Math.abs(T)?et:T;if(!(Math.abs(X)<.019&&!he.drag)){if(!he.drag&&he.from===1&&X>0&&V!=="live"&&(he.print=!0),he.print){he.drag=!0,he.pull=Math.max(0,Math.max(he.x-N.clientX,he.y-N.clientY)),Ee.pull(he.pull);return}he.drag=!0,Ae(),x=ce()?ut(he.from+X)>.5?1:0:ut(he.from+X),ge(),re()}};function Gt(N){if(W&&W.id===N.pointerId){St(N.type!=="pointerup");return}if(!v||v.id!==N.pointerId)return;let he=v;if(v=null,he.print){Ee.pull(0),N.type==="pointerup"&&he.pull>Math.min(68,innerHeight*.09)&&Ee.open();return}if(N.type==="pointercancel")return $e(he.prior,!1);if(!he.drag){he.from===1?(t.focus({preventScroll:!0}),ge(),je(N.timeStamp)):$e(1);return}if(x<.04||x>.96||ce()||Ce()-he.at<460){$e(x>.5||he.from===0&&x>.21?1:0);return}y=x,ge(),re()}for(let N of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(N,Gt);let bn=-500,ln=0;t.addEventListener("wheel",N=>{if(le.active||Le.open||N.ctrlKey||N.metaKey||!N.deltaY)return;if(!f){N.preventDefault(),N.deltaY>0&&y!==1?z("jump"):N.deltaY<0&&y!==0&&z("sea");return}N.preventDefault();let he=N.deltaY>0?1:0,et=Ce()-bn;if(bn=Ce(),(et>145||!he)&&(ln=0),he===1&&x===1&&!v&&!w&&V!=="live"){ln>=0&&(ln+=N.deltaY*(N.deltaMode===1?17:N.deltaMode===2?innerHeight:1),ln>=9&&(ln=-1,Ee.open()));return}he&&(ln=-1),!(y===he&&(w||x===he))&&$e(he)},{passive:!1}),window.addEventListener("keydown",N=>{if(Re.open||le.field.open||N.target.closest?.(".musicKey")&&["Space","Enter"].includes(N.code))return;if(le.active){if(N.key==="PageUp"&&!N.repeat&&ee===1&&e("album").scrollTop<2&&!N.target.closest("input")){N.preventDefault(),z("jump");return}N.code==="KeyP"&&!N.repeat&&!N.ctrlKey&&!N.metaKey&&!N.altKey&&(N.preventDefault(),le.pause()),N.key==="Escape"&&(N.preventDefault(),z(ee>.5?"jump":"sea"));return}if(Le.open||N.altKey||N.metaKey||N.ctrlKey)return;if(!f){if(N.target.closest("a,button,input"))return;["PageDown","ArrowRight","ArrowDown","Enter"].includes(N.key)?(N.preventDefault(),z("jump")):["Escape","ArrowLeft","ArrowUp","PageUp"].includes(N.key)&&(N.preventDefault(),z("sea"));return}let he=N.key;if(x===1&&!w&&!v&&V!=="live"&&N.target!==Ie&&["ArrowDown","PageDown"].includes(he)){N.preventDefault(),N.repeat||Ee.open();return}if(ae=!0,he==="Escape"){if(document.activeElement===Ie&&t.dataset.scale&&V==="result"){N.preventDefault(),t.focus({preventScroll:!0});return}if(W){St(!0),N.preventDefault();return}V==="live"||V==="play"?De():$e(0),t.focus({preventScroll:!0}),N.preventDefault();return}if(!W){if(N.code==="Space"&&V==="live"){N.preventDefault(),N.repeat||je(N.timeStamp);return}if(N.target===Ie&&N.code==="Space"){N.preventDefault(),N.repeat||je(N.timeStamp);return}if(N.code==="KeyR"&&x===1&&!v&&!w&&!N.repeat){Ke();return}if(!(N.target===Ie||N.target.closest("a")&&he==="Enter")){if(N.target.closest("#takeIt")&&N.code==="Space"){N.preventDefault(),N.repeat||Ee.open();return}if(N.repeat&&(N.code==="Space"||he==="Enter")){N.preventDefault();return}he==="ArrowRight"||he==="ArrowDown"||he==="PageDown"||he==="Enter"?(N.preventDefault(),x===1&&!w?he==="Enter"?je(N.timeStamp):Ie.focus():$e(1)):he==="ArrowLeft"||he==="ArrowUp"||he==="PageUp"?(N.preventDefault(),$e(0)):N.code==="Space"&&(N.preventDefault(),x===1&&!w?je(N.timeStamp):(m=!m,t.dataset.paused=String(m),re()))}}});function Xn(){Le.open&&Le.close(),location.protocol!=="file:"&&(l=c()),ye();let N=ke();if(N==="reel"||Re.open){z(N,!1,!1);return}Us(N)&&le.page===N||!le.active&&!Us(N)&&y===(N==="jump"?1:0)&&x===y&&!w||z(N,!1,!1)}window.onpopstate=Xn,window.onhashchange=Xn,window.onresize=()=>{d?.fit(),ge(),le.active&&le.refresh(),re()},r.onchange=()=>{r.matches&&(w&&dt(),V==="play"&&(V="result",ie=g,I=1,we())),re()},document.addEventListener("visibilitychange",()=>{if(le.active||Re.open){oe=!1;return}if(document.hidden)me(),St(!0),V==="live"&&De(),q=Ce(),oe=!1;else{let N=q?Ce()-q:0;w&&(w.at+=N),ue&&(ue.at+=N),G+=N,q=0,u=Ce(),re()}});function pn(){p||(p=!0,d=Nu(re),t.classList.add("lite"),document.body.dataset.ready="still",w&&dt(),we(),re())}async function Sn(){if(!(_e||f)){_e=!0,x||(e("test").hidden=!1,e("test").style.opacity=".008",e("test").inert=!0);try{d=await Promise.race([Uu(n,{time:g,turn:x,score:F,action:I},pn,i),new Promise((N,he)=>setTimeout(()=>he(Error("WebGL timeout")),15e3))]),n.addEventListener("webglcontextlost",N=>{N.preventDefault(),pn()}),d.draw({time:g,turn:x,score:F,action:I}),document.body.dataset.ready="sea"}catch{pn()}f=!0,k=Ce(),x===1&&We(),ge(),re()}}document.body.classList.add("interactive"),document.addEventListener("dragstart",N=>{N.target.closest("#album,#dock,#sea,#field,#reel")&&N.preventDefault()}),ye(),ke()==="reel"||Us(ke())?z(ke(),!1,!1,!1):Sn()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
