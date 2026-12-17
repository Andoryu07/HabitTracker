(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=e=>String(e).padStart(2,`0`);function t(t=new Date){return`${t.getFullYear()}-${e(t.getMonth()+1)}-${e(t.getDate())}`}function n(){return t(new Date)}function r(e){return typeof e==`string`&&/^\d{4}-\d{2}-\d{2}$/.test(e)&&!Number.isNaN(i(e).getTime())}function i(e){let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r)}function a(e,n){let r=i(e);return r.setDate(r.getDate()+n),t(r)}function o(e){return i(e).getDay()}function s(e,t=1){return a(e,-((o(e)-t+7)%7))}function c(e){return e.slice(0,8)+`01`}function l(e,n){let r=i(c(e));return r.setMonth(r.getMonth()+n),t(r)}function u(e){let t=i(c(e));return new Date(t.getFullYear(),t.getMonth()+1,0).getDate()}function d(e,n,r){if(e>n)return;let a=i(e),o=e;for(;o<=n;)r(o,a.getDay()),a.setDate(a.getDate()+1),o=t(a)}function f(e=1){return Array.from({length:7},(t,n)=>(e+n)%7)}var p={};function m(e,t=`short`){let n=t+e;return p[n]||(p[n]=new Date(2023,0,1+e).toLocaleDateString(void 0,{weekday:t})),p[n]}function h(e,t={weekday:`short`,day:`numeric`,month:`short`}){return i(e).toLocaleDateString(void 0,t)}function g(e){return i(e).toLocaleDateString(void 0,{month:`long`,year:`numeric`})}var _=`goodhq:v1`,v=[0,1,2,3,4,5,6],y={theme:`auto`,weekStart:1};function b(){return{version:1,settings:{...y},habits:[]}}function ee(e){if(!Array.isArray(e))return[...v];let t=[...new Set(e.map(Number).filter(e=>Number.isInteger(e)&&e>=0&&e<=6))].sort();return t.length?t:[...v]}function te(e){let t={};if(e&&typeof e==`object`)for(let[n,i]of Object.entries(e))r(n)&&(i===1||i===2)&&(t[n]=i);return t}function ne(e){let t=n();return{id:String(e.id||ae()),template:String(e.template||`custom`),name:String(e.name||`Unnamed habit`).slice(0,60),icon:String(e.icon||`custom`),color:String(e.color||`#C6F432`),days:ee(e.days),start:r(e.start)?e.start:t,reminder:/^\d{2}:\d{2}$/.test(e.reminder||``)?e.reminder:``,note:String(e.note||``).slice(0,300),archived:!!e.archived,createdAt:Number(e.createdAt)||Date.now(),log:te(e.log)}}function re(e){if(!e||typeof e!=`object`)return b();let t={...y,...e.settings||{}};return t.weekStart=t.weekStart===0?0:1,[`auto`,`light`,`dark`].includes(t.theme)||(t.theme=`auto`),{version:1,settings:t,habits:Array.isArray(e.habits)?e.habits.map(ne):[]}}var x=function(){try{let e=localStorage.getItem(_);return e?re(JSON.parse(e)):b()}catch{return b()}}(),ie=new Set;function S(){try{localStorage.setItem(_,JSON.stringify(x))}catch(e){console.error(`Could not save data`,e)}ie.forEach(e=>e(x))}function ae(){return typeof crypto<`u`&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,10)}function C(){return x}function w(e){return x.habits.find(t=>t.id===e)}function T(){return x.habits.filter(e=>!e.archived)}function E(e,t){x={...x,habits:x.habits.map(n=>n.id===e?ne({...n,...t,id:e}):n)},S()}function oe(e,t,r){let i=w(e);if(!i||t>n()||t<i.start)return;let a={...i.log};r===1||r===2?a[t]=r:delete a[t],E(e,{log:a})}function se(e,t){let n=w(e);if(!n)return!1;let r=n.log[t]===1;return oe(e,t,+!r),!r}function ce(e,t){let n=[...x.habits],r=n.findIndex(t=>t.id===e);if(r<0)return;let i=r+t;for(;i>=0&&i<n.length&&n[i].archived!==n[r].archived;)i+=t;i<0||i>=n.length||([n[r],n[i]]=[n[i],n[r]],x={...x,habits:n},S())}function le(){return JSON.stringify({app:`good-hq`,exportedAt:new Date().toISOString(),...x},null,2)}function ue(e){let t=JSON.parse(e);if(!t||!Array.isArray(t.habits))throw Error(`This does not look like a Good HQ backup.`);return x=re(t),S(),x.habits.length}var de=[],D=()=>{};function et(){return location.hash.replace(/^#/,``)||`/`}function tt(e=et()){for(let[t,n,r]of de){let i=e.match(t);if(i)return{view:n,params:i.slice(1),opts:r||{}}}return null}function nt(){return history.state&&history.state.idx||0}function O(e,{replace:t=!1}={}){if(e===et()&&!t)return;let n={idx:t?nt():nt()+1};t?history.replaceState(n,``,`#`+e):history.pushState(n,``,`#`+e),D()}function rt(e=`/`){nt()>0?history.back():O(e,{replace:!0})}var it={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`};function k(e){return String(e??``).replace(/[&<>"']/g,e=>it[e])}function A(e){document.querySelectorAll(`.toast`).forEach(e=>e.remove());let t=document.createElement(`div`);t.className=`toast`,t.setAttribute(`role`,`status`),t.textContent=e,document.body.appendChild(t),setTimeout(()=>t.remove(),2700)}var j=null;function at(){return j?(j(null),!0):!1}function ot({title:e,text:t=``,body:n=``,actions:r=[],accent:i}){return at(),new Promise(a=>{let o=document.createElement(`div`);o.className=`overlay`,o.innerHTML=`
      <div class="sheet box" tabindex="-1" role="dialog" aria-modal="true" aria-label="${k(e)}"
        ${i?`style="--accent:${k(i)}"`:``}>
        <h2>${k(e)}</h2>
        ${t?`<p>${k(t)}</p>`:``}
        ${n}
        <div class="actions">
          ${r.map((e,t)=>`<button class="btn ${e.cls||``}" data-i="${t}" type="button">${k(e.label)}</button>`).join(``)}
        </div>
      </div>`;let s=o.querySelector(`.sheet`),c=e=>{j=null,document.removeEventListener(`keydown`,l),o.remove(),a(e)},l=e=>{e.key===`Escape`&&c(null)};o.addEventListener(`click`,e=>{if(e.target===o)return c(null);let t=e.target.closest(`[data-i]`);t&&c({value:r[Number(t.dataset.i)].value,sheet:s})}),document.addEventListener(`keydown`,l),j=c,document.body.appendChild(o),s.focus({preventScroll:!0})})}async function M(e,t,{yes:n=`Yes`,no:r=`Cancel`,danger:i=!1}={}){let a=await ot({title:e,text:t,actions:[{label:r,value:!1,cls:`ghost`},{label:n,value:!0,cls:i?`danger`:`primary`}]});return!!(a&&a.value)}var st={gym:`<path d="M6.5 6v12M17.5 6v12M3.5 9v6M20.5 9v6M6.5 12h11"/>`,read:`<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>`,water:`<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/><path d="M9 15a3 3 0 0 0 3 3"/>`,meditate:`<circle cx="12" cy="4.8" r="2"/><path d="M12 8.5v5"/><path d="M6 11.5l6 2 6-2"/><path d="M4 18.5c2.2-2 5-3 8-3s5.8 1 8 3"/><path d="M8 20.5h8"/>`,run:`<circle cx="14.5" cy="4.5" r="1.8"/><path d="M8 9l4-2 3 3.5 3.5 1"/><path d="M12 7l-2 6 4 3v5"/><path d="M10 13l-3 4H3.5"/>`,journal:`<path d="M5 3.5h10.5l3 3v14H5z"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>`,sleep:`<path d="M3 19V6.5"/><path d="M3 14h18v5"/><path d="M21 14v-2.5a3 3 0 0 0-3-3h-7V14"/><circle cx="7" cy="11" r="1.8"/>`,food:`<path d="M12 7.5c-1.5-1-5-1.5-6.5 1.5S5 17 7.5 19.5s3.5 1 4.5.3c1 .7 2.5 2 4.5-.3S20 12 18.5 9 13.5 6.5 12 7.5z"/><path d="M12 7.5c0-2 1-3.5 3-4.5"/>`,pill:`<path d="M10.5 3.5a4.95 4.95 0 0 1 7 7l-7 7a4.95 4.95 0 0 1-7-7z"/><path d="M7 7l7 7"/>`,tooth:`<path d="M7.5 3.5c-2.5 0-4 2-4 4.5 0 3 1.5 4 2 7s1 5.5 2.5 5.5 1.5-4.5 4-4.5 2.5 4.5 4 4.5 2-2.5 2.5-5.5 2-4 2-7c0-2.5-1.5-4.5-4-4.5-2 0-3 1-4.5 1s-2.5-1-4.5-1z"/>`,clean:`<path d="M11 3l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z"/><path d="M19 15v5M16.5 17.5h5"/>`,study:`<path d="M2 9l10-4.5L22 9l-10 4.5z"/><path d="M6.5 11v5c3 2.5 8 2.5 11 0v-5"/><path d="M21 9.5v5"/>`,language:`<path d="M3.5 4.5h12v9H8l-4.5 3.5z"/><path d="M18.5 9h2v9.5l-3-2.5H11v-2.5"/>`,music:`<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>`,sunrise:`<path d="M3 18.5h18"/><path d="M7 18.5a5 5 0 0 1 10 0"/><path d="M12 4v4M5 9.5l2 2M19 9.5l-2 2M3 14.5h1.5M19.5 14.5H21"/>`,phoneoff:`<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18.5h2"/><path d="M3 3l18 18"/>`,plant:`<path d="M12 21v-9"/><path d="M12 12c0-4-3-6.5-7.5-6.5 0 4.5 3 6.5 7.5 6.5z"/><path d="M12 14.5c0-3.5 2.5-6 6.5-6 0 4-2.5 6-6.5 6z"/><path d="M7.5 21h9"/>`,bike:`<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 9h6.5l3 7.5M9 9l3.5 7.5H5.5M14 5.5h2.5l-1 3.5"/>`,heart:`<path d="M12 20.5 4 12.7a4.8 4.8 0 0 1 8-5.3 4.8 4.8 0 0 1 8 5.3z"/>`,star:`<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>`,money:`<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v.01M18 14.5v.01"/>`,custom:`<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`,flame:`<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-2.5 4-2.5 6C10 9.5 9.5 8 9.5 6 7 8.5 5 11.5 5 15a7 7 0 0 0 7 7z"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,back:`<path d="M15 5l-7 7 7 7"/>`,next:`<path d="M9 5l7 7-7 7"/>`,up:`<path d="M6 15l6-6 6 6"/>`,down:`<path d="M6 9l6 6 6-6"/>`,today:`<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8.5 15l2.5 2.5 4.5-4.5"/>`,chart:`<path d="M3.5 20.5h17"/><path d="M6 17v-5M10.5 17V7M15 17v-7.5M19.5 17V4.5"/>`,gear:`<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>`,edit:`<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>`,trash:`<path d="M4 7h16"/><path d="M9.5 7V4h5v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>`,check:`<path d="M4.5 12.5l5 5 10-11"/>`,skip:`<path d="M5 5l7 7-7 7"/><path d="M13 5l7 7-7 7"/>`,clock:`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,bell:`<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21h4"/>`,archive:`<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v11h14V9"/><path d="M10 13h4"/>`,unarchive:`<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v11h14V9"/><path d="M12 18v-6M9.5 14.5 12 12l2.5 2.5"/>`,trophy:`<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/><path d="M12 14v4M8 21h8M9.5 18h5"/>`,target:`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>`,moon:`<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/>`,calendar:`<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>`,sort:`<path d="M7 4v16M3.5 7.5 7 4l3.5 3.5M17 20V4M13.5 16.5 17 20l3.5-3.5"/>`,skull:`<path d="M12 3a8 8 0 0 0-5 14.2V21h10v-3.8A8 8 0 0 0 12 3z"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><path d="M10.5 21v-2.5M13.5 21v-2.5"/>`,download:`<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M4.5 20h15"/>`,upload:`<path d="M12 16V5M7 9.5l5-5 5 5"/><path d="M4.5 20h15"/>`,copy:`<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>`};function N(e,{size:t=24,stroke:n=2,cls:r=``}={}){return`<svg class="ic ${r}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${st[e]||st.custom}</svg>`}var ct=[`custom`,`gym`,`run`,`bike`,`read`,`study`,`water`,`food`,`meditate`,`sleep`,`sunrise`,`journal`,`pill`,`tooth`,`clean`,`plant`,`language`,`music`,`phoneoff`,`money`,`heart`,`star`,`flame`,`target`];function lt(e,t){return e.days.includes(t)}function P(e,t,n){if(t>n)return`future`;if(t<e.start)return`before`;if(!lt(e,o(t)))return`off`;let r=e.log[t];return r===1?`done`:r===2?`skip`:t===n?`pending`:`missed`}function ut(e,t,n,r){if(!lt(e,n))return`off`;let i=e.log[t];return i===1?`done`:i===2?`skip`:t===r?`pending`:`missed`}function F(e,t,n,r){let i=t<e.start?e.start:t,a=n>r?r:n,o=0,s=0,c=0;d(i,a,(t,n)=>{let i=ut(e,t,n,r);i===`done`?o++:i===`missed`?s++:i===`skip`&&c++});let l=o+s;return{done:o,missed:s,skipped:c,due:l,rate:l?o/l:null}}function I(e,t){let n=0,r=t;for(;r>=e.start;){let i=P(e,r,t);if(i===`done`)n++;else if(i===`missed`)break;r=a(r,-1)}return n}function dt(e,t){let n=0,r=0;return d(e.start,t,(i,a)=>{let o=ut(e,i,a,t);o===`done`?++r>n&&(n=r):o===`missed`&&(r=0)}),n}function en(e,t){let n={};for(let t of e.days)n[t]={done:0,due:0};return d(e.start,t,(r,i)=>{let a=ut(e,r,i,t);a===`done`?(n[i].done++,n[i].due++):a===`missed`&&n[i].due++}),n}function L(e,t,n){let r=0,i=0;for(let a of e){let e=P(a,t,n);e===`done`?(r++,i++):(e===`missed`||e===`pending`)&&r++}return{due:r,done:i,rate:r?i/r:null}}function tn(e,t,n,r){let i=0,a=0,o=0,s=0;for(let c of e){let e=F(c,t,n,r);i+=e.done,a+=e.due,o+=e.missed,s+=e.skipped}return{done:i,due:a,missed:o,skipped:s,rate:a?i/a:null}}function nn(e,t){return e.reduce((e,t)=>t.start<e?t.start:e,t)}function rn(e,t,n=nn(e,t),r=t){if(!e.length)return 0;let i=0;return d(n,r>t?t:r,n=>{let r=L(e,n,t);r.due>0&&r.done===r.due&&i++}),i}function an(e,t,n,r=12){let i=[],o=s(t,n);for(let n=0;n<r;n++){let n=tn(e,o,a(o,6),t);i.unshift({start:o,...n}),o=a(o,-7)}return i}function R(e){return e==null?`–`:`${Math.round(e*100)}%`}var z=null,on=null,B=null;function sn(e,t,n){let r=s(z,n),c=[];for(let n=0;n<7;n++){let s=a(r,n),l=s>t,u=l?{rate:null}:L(e,s,t),d=u.rate===1;c.push(`
      <button class="wd ${s===z?`on`:``} ${s===t?`today`:``}" data-day="${s}" ${l?`disabled`:``}
        aria-label="${k(h(s,{weekday:`long`,day:`numeric`,month:`long`}))}">
        <small>${k(m(o(s),`narrow`))}</small>
        <b class="mono">${i(s).getDate()}</b>
        <span class="ring ${d?`full`:``}" style="--p:${u.rate??0}">${d?N(`check`,{size:12,stroke:3.5}):``}</span>
      </button>`)}let l=a(r,7)<=t;return`
    <button class="wk-nav" data-week="-1" aria-label="Previous week">${N(`back`,{size:20})}</button>
    <div class="wk-days">${c.join(``)}</div>
    <button class="wk-nav" data-week="1" aria-label="Next week" ${l?``:`disabled`}>${N(`next`,{size:20})}</button>`}function cn(e,t,n){let r=s(z,n),i=``;for(let n=0;n<7;n++){let o=a(r,n),s=P(e,o,t);i+=`<i class="dot ${s} ${o===z?`sel`:``}"></i>`}return`<span class="dots" aria-hidden="true">${i}</span>`}function ln(e,t,n,r){let i=P(e,z,n),o=I(e,n),s=F(e,a(n,-29),n,n).rate,c=i===`off`,l=i===`done`?`on`:i===`skip`?`skip`:``,u=i===`skip`?N(`skip`,{size:26,stroke:2.6}):N(`check`,{size:30,stroke:3.2});return`
    <div class="drill box accent-shadow ${c?`off hatch`:``} ${i} ${B===e.id?`pop`:``}" style="--accent:${k(e.color)};--i:${t}" data-id="${k(e.id)}">
      <a class="drill-main" href="#/habit/${k(e.id)}">
        <span class="badge">${N(e.icon,{size:28})}</span>
        <span class="drill-text">
          <h3>${k(e.name)}</h3>
          <span class="drill-meta">
            <span class="meta">${N(`flame`,{size:14})}<b class="mono">${o}</b></span>
            <span class="meta">${N(`target`,{size:14})}<b class="mono">${R(s)}</b></span>
            ${cn(e,n,r)}
          </span>
        </span>
      </a>
      ${c?`<span class="off-tag stamp">Day off</span>`:`<button class="tick ${l}" data-tick aria-pressed="${i===`done`}" aria-label="${i===`done`?`Untick`:`Tick`} ${k(e.name)}">${u}</button>`}
    </div>`}function V(e){let{settings:t}=C(),r=T(),i=n();(!z||on!==i||z>i)&&(on=z=i);let o=z===i,s=t.weekStart,c=[],l=[];for(let e of r){let t=P(e,z,i);t===`off`?l.push(e):t!==`before`&&c.push(e)}let u=L(r,z,i),d=u.due>0&&u.done===u.due,f=r.reduce((e,t)=>Math.max(e,I(t,i)),0);e.innerHTML=`
    <header class="hq-head">
      <div class="hq-logo" aria-label="Good HQ">
        <span class="good">GOOD</span><span class="hq">HQ</span>
      </div>
      <p class="label">Daily drill · ${k(h(i))}</p>
    </header>

    ${r.length?`
      <nav class="week box" aria-label="Pick a day">${sn(r,i,s)}</nav>

      <section class="score box" aria-label="Progress">
        <div class="score-main">
          <span class="label">${o?`Ticked today`:`Ticked · ${k(h(z))}`}</span>
          <b class="mono">${u.done}<u>/${u.due}</u></b>
          ${d?`<span class="stamp score-stamp">All clear</span>`:``}
        </div>
        <div class="score-side">
          <div><span class="label">Day</span><b class="mono">${R(u.rate)}</b></div>
          <div><span class="label">Top streak</span><b class="mono">${f}</b></div>
        </div>
        <div class="score-bar"><div class="bar ${u.rate===1?`full`:``}"><i style="--p:${u.rate??0}"></i></div></div>
      </section>

      ${o?``:`<button class="btn ghost wide back-today" data-today>${N(`today`,{size:20})} Back to today</button>`}

      <div class="section-head"><span class="label">Due · ${String(c.length).padStart(2,`0`)}</span></div>
      ${c.length?`<div class="drills">${c.map((e,t)=>ln(e,t,i,s)).join(``)}</div>`:`<p class="rest-note">Nothing scheduled for this day. Rest up.</p>`}

      ${l.length?`
        <div class="section-head"><span class="label">Day off · not counted · ${String(l.length).padStart(2,`0`)}</span></div>
        <div class="drills">${l.map((e,t)=>ln(e,t,i,s)).join(``)}</div>`:``}
      <p class="hint label">Tap to tick · hold to skip a day without breaking the streak</p>`:`
      <section class="empty box hatch">
        <span class="stamp">Board empty</span>
        <h2>No habits on the board yet.</h2>
        <p>Add something you want to do regularly, pick the days it counts on, and tick it off each day.</p>
        <a class="btn primary" href="#/new">${N(`plus`)} Add a habit</a>
      </section>`}`,B=null,e.querySelectorAll(`[data-day]`).forEach(t=>{t.onclick=()=>{z=t.dataset.day,V(e)}}),e.querySelectorAll(`[data-week]`).forEach(t=>{t.onclick=()=>{let n=a(z,Number(t.dataset.week)*7);n>i&&(n=i),z=n,V(e)}});let p=e.querySelector(`[data-today]`);p&&(p.onclick=()=>{z=i,V(e)}),e.querySelectorAll(`[data-tick]`).forEach(e=>{let t=e.closest(`[data-id]`).dataset.id,n=null,r=!1,a=()=>clearTimeout(n);e.addEventListener(`pointerdown`,()=>{r=!1,n=setTimeout(()=>{r=!0;let e=T().find(e=>e.id===t),n=e&&e.log[z]===2;B=t,oe(t,z,n?0:2),navigator.vibrate&&navigator.vibrate(20),A(n?`Skip removed`:`Skipped · this day is not counted`)},550)}),e.addEventListener(`pointerup`,a),e.addEventListener(`pointerleave`,a),e.addEventListener(`pointercancel`,a),e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`click`,()=>{if(r)return;B=t;let e=se(t,z);e&&navigator.vibrate&&navigator.vibrate(12);let n=L(T(),z,i);e&&n.due>0&&n.done===n.due&&A(`All clear! Every habit ticked.`)})})}var H={lime:`#C6F432`,tomato:`#FF6A45`,cobalt:`#7B93FF`,sun:`#FFCB2E`,bubble:`#FF8FD6`,mint:`#43E2AE`,violet:`#B79BFF`,sky:`#6FD0FF`,orange:`#FFA03A`,latte:`#E2B07E`},un=Object.values(H),U=[0,1,2,3,4,5,6],dn=[1,2,3,4,5],W=[{id:`gym`,name:`Go to the gym`,icon:`gym`,color:H.tomato,days:[1,3,5]},{id:`read`,name:`Read 20 pages`,icon:`read`,color:H.cobalt,days:U},{id:`water`,name:`Drink 2 L of water`,icon:`water`,color:H.sky,days:U},{id:`run`,name:`Go for a run`,icon:`run`,color:H.orange,days:[2,4,6]},{id:`meditate`,name:`Meditate`,icon:`meditate`,color:H.violet,days:U},{id:`journal`,name:`Write a journal`,icon:`journal`,color:H.sun,days:U},{id:`sleep`,name:`In bed by 23:00`,icon:`sleep`,color:H.cobalt,days:U},{id:`wake`,name:`Wake up early`,icon:`sunrise`,color:H.sun,days:dn},{id:`food`,name:`Eat fruit & veg`,icon:`food`,color:H.mint,days:U},{id:`vitamins`,name:`Take vitamins`,icon:`pill`,color:H.bubble,days:U},{id:`study`,name:`Study`,icon:`study`,color:H.lime,days:dn},{id:`language`,name:`Practise a language`,icon:`language`,color:H.bubble,days:U},{id:`music`,name:`Practise an instrument`,icon:`music`,color:H.orange,days:U},{id:`floss`,name:`Floss`,icon:`tooth`,color:H.sky,days:U},{id:`tidy`,name:`Tidy up 10 min`,icon:`clean`,color:H.latte,days:U},{id:`phone`,name:`No phone in bed`,icon:`phoneoff`,color:H.tomato,days:U},{id:`plants`,name:`Water the plants`,icon:`plant`,color:H.mint,days:[3,0]},{id:`custom`,name:`Blank habit`,icon:`custom`,color:H.lime,days:U}];function G(e,t=1,n=`short`){if(e.length===7)return`Every day`;let r=[...e].sort().join();return r===`1,2,3,4,5`?`Weekdays`:r===`0,6`?`Weekends`:f(t).filter(t=>e.includes(t)).map(e=>m(e,n)).join(` · `)}var K;{let e=K||(K={});e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var er=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},tr=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,nr=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?tr(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||(n.convertFileSrc=e=>e),n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new er(`"${e}" plugin is not implemented on ${c}`,K.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new er(`"${e}.${t}()" is not implemented on ${c}`,K.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=er,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},q=(e=>e.Capacitor=nr(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),J=q.registerPlugin,rr=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||(n=[]),n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new q.Exception(e,K.Unimplemented)}unavailable(e=`not available`){return new q.Exception(e,K.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},ir=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),ar=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),or=class extends rr{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=ar(n).trim(),r=ar(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=ir(e.key),n=ir(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};J(`CapacitorCookies`,{web:()=>new or});var sr=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),cr=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},lr=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,ur=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=cr(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},dr=class extends rr{async request(e){let t=ur(e,e.webFetchExtra),n=lr(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await sr(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};J(`CapacitorHttp`,{web:()=>new dr});var ei;{let e=ei||(ei={});e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var ti;{let e=ti||(ti={});e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var ni=class extends rr{async setStyle(){this.unavailable(`not available for web`)}async getStyle(){throw this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}},ri=J(`SystemBars`,{web:()=>new ni}),ii=`modulepreload`,ai=function(e,t){return new URL(e,t).href},oi={},si={},ci=function(e){return e.pathname.endsWith(`.css`)},li=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Y=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=ai(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ci(i);return li(oi,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?si[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:ii,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete si[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(si[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},X=q.isNativePlatform();async function ui(e,t){let[{Filesystem:n,Directory:r,Encoding:i},{Share:a}]=await Promise.all([Y(()=>import(`./esm-ODI2Tapa.js`),[],import.meta.url),Y(()=>import(`./esm-DZtKhuS3.js`),[],import.meta.url)]),{uri:o}=await n.writeFile({path:e,data:t,directory:r.Cache,encoding:i.UTF8});await a.share({title:`Good HQ backup`,files:[o],dialogTitle:`Save your Good HQ backup`})}var di=21,ea=null;async function ta(){return ea||(ea=(await Y(async()=>{let{LocalNotifications:e}=await import(`./esm-DAwkbJGf.js`);return{LocalNotifications:e}},[],import.meta.url)).LocalNotifications),ea}async function na(){if(!X)return!1;try{let e=await ta(),{display:t}=await e.checkPermissions();return t!==`granted`&&({display:t}=await e.requestPermissions()),t===`granted`}catch{return!1}}var ra=null,ia=Promise.resolve();function aa(){X&&(clearTimeout(ra),ra=setTimeout(()=>{ia=ia.then(oa).catch(e=>console.warn(`Reminders failed`,e))},600))}async function oa(){let e=await ta(),t=await e.getPending();t.notifications.length&&await e.cancel({notifications:t.notifications.map(e=>({id:e.id}))});let r=T().filter(e=>e.reminder);if(!r.length)return;let{display:s}=await e.checkPermissions();if(s!==`granted`)return;let c=Date.now(),l=n(),u=[],d=1;for(let e=0;e<di;e++){let t=a(l,e),n=o(t);for(let e of r){if(t<e.start||!e.days.includes(n)||e.log[t])continue;let[r,a]=e.reminder.split(`:`).map(Number),o=i(t);o.setHours(r,a,0,0),o.getTime()<=c||u.push({id:d++,title:e.name,body:`Time to tick it off. Keep the streak alive!`,schedule:{at:o,allowWhileIdle:!0},extra:{habit:e.id}})}}u.length&&await e.schedule({notifications:u.slice(0,400)})}var sa=(e,t)=>`
  <div class="topbar">
    <button class="icon-btn" data-back aria-label="Back">${N(`back`)}</button>
    <div class="title"><span class="label">${k(t)}</span><b>${k(e)}</b></div>
    <span class="spacer"></span>
  </div>`;function ca(e,t){let{weekStart:n}=C().settings;e.innerHTML=`
    ${sa(`New habit`,`Step 1 of 2`)}
    <p class="intro">What do you want to do more often? Pick one to start from, or a blank one.</p>
    <div class="cat-grid">
      ${W.map((e,t)=>`
        <button class="cat box accent-shadow" data-tpl="${e.id}" style="--accent:${e.color};--i:${t}">
          <span class="badge">${N(e.icon,{size:28})}</span>
          <span class="cat-name">${k(e.name)}</span>
          <span class="cat-days label">${k(e.id===`custom`?`Your rules`:G(e.days,n))}</span>
        </button>`).join(``)}
    </div>`,e.querySelector(`[data-back]`).onclick=()=>rt(`/`),e.querySelectorAll(`[data-tpl]`).forEach(e=>{e.onclick=()=>t(e.dataset.tpl)})}function la(e,{habit:t,templateId:i,onChangeTemplate:o}){let{weekStart:c}=C().settings,l=!!t,u=function(e){return W.find(t=>t.id===e)||W[W.length-1]}(t?t.template:i),d=n(),p=t?{...t,days:[...t.days]}:{template:u.id,name:u.id===`custom`?``:u.name,icon:u.icon,color:u.color,days:[...u.days],start:d,reminder:``,note:``},h=X;e.innerHTML=`
    ${sa(l?`Edit habit`:`New habit`,l?`Habit file`:`Step 2 of 2`)}
    <form class="habit-form" novalidate style="--accent:${k(p.color)}">
      <div class="preview box accent-shadow hatch">
        <span class="badge" data-preview-icon>${N(p.icon,{size:34})}</span>
        <div class="preview-text">
          <span class="label" data-preview-days>${k(G(p.days,c))}</span>
          <b data-preview-name>${k(p.name||`Name it`)}</b>
        </div>
        ${l?``:`<button type="button" class="swap" data-swap aria-label="Pick another template">${N(`sort`,{size:20})}</button>`}
      </div>

      <label class="field">
        <span class="label">What's the habit?</span>
        <input class="input" name="name" maxlength="60" autocomplete="off" placeholder="e.g. Go to the gym" value="${k(p.name)}" />
      </label>

      <div class="q-head"><span class="q-num mono">Q1</span><span>Which days does it count on?</span></div>
      <div class="daypick" role="group" aria-label="Days of the week">
        ${f(c).map(e=>`<button type="button" data-wd="${e}" class="${p.days.includes(e)?`on`:``}" aria-pressed="${p.days.includes(e)}">
                ${k(m(e,`short`).slice(0,3))}<small>${p.days.includes(e)?`ON`:`OFF`}</small>
              </button>`).join(``)}
      </div>
      <div class="quick" style="margin-top:12px">
        <button type="button" data-days="0,1,2,3,4,5,6">Every day</button>
        <button type="button" data-days="1,2,3,4,5">Weekdays</button>
        <button type="button" data-days="0,6">Weekends</button>
        <button type="button" data-days="1,3,5">Mon · Wed · Fri</button>
        <button type="button" data-days="2,4">Tue · Thu</button>
      </div>

      <div class="sched-note box" data-sched-note></div>

      <div class="q-head"><span class="q-num mono">Q2</span><span>When do you start counting?</span></div>
      <input class="input mono" name="start" type="date" value="${k(p.start)}" max="${d}" />
      <div class="quick" style="margin-top:12px">
        <button type="button" data-start="${d}">Today</button>
        <button type="button" data-start="${a(d,-1)}">Yesterday</button>
        <button type="button" data-start="${s(d,c)}">Start of this week</button>
      </div>
      ${l?`<p class="field-note">Days before the start date are never counted.</p>`:``}

      <div class="q-head"><span class="q-num mono">Q3</span><span>Want a reminder?</span></div>
      ${h?`<div class="reminder-row">
              <input class="input" name="reminder" type="time" value="${k(p.reminder)}" />
              <button type="button" class="btn ghost small" data-no-reminder>No reminder</button>
            </div>
            <p class="field-note">Sent only on the days the habit counts on, and not once it's ticked.</p>`:`<p class="field-note">${N(`bell`,{size:16})} Reminders work in the Android app. The web version can't send them.</p>
             <input type="hidden" name="reminder" value="${k(p.reminder)}" />`}

      <label class="field" style="margin-top:26px">
        <span class="label">Why does it matter? (optional)</span>
        <textarea class="input" name="note" maxlength="300" placeholder="Write it to your future self...">${k(p.note)}</textarea>
      </label>

      <div class="field">
        <span class="label">Icon</span>
        <div class="icon-pick">
          ${ct.map(e=>`<button type="button" data-icon="${e}" class="${e===p.icon?`on`:``}" aria-label="${e}">${N(e,{size:24})}</button>`).join(``)}
        </div>
      </div>

      <div class="field">
        <span class="label">Colour</span>
        <div class="swatches">
          ${un.map(e=>`<button type="button" data-color="${e}" class="${e.toLowerCase()===p.color.toLowerCase()?`on`:``}" style="background:${e}" aria-label="Colour ${e}"></button>`).join(``)}
        </div>
      </div>

      <button class="btn primary wide big-submit" type="submit">${N(`check`,{size:22})}${l?`Save changes`:`Add habit`}</button>
    </form>`;let g=e.querySelector(`form`),_=g.elements,y=()=>{let t=p.days;e.querySelector(`[data-preview-name]`).textContent=_.name.value.trim()||`Name it`,e.querySelector(`[data-preview-days]`).textContent=G(t,c),e.querySelectorAll(`[data-wd]`).forEach(e=>{let n=t.includes(Number(e.dataset.wd));e.classList.toggle(`on`,n),e.setAttribute(`aria-pressed`,n),e.querySelector(`small`).textContent=n?`ON`:`OFF`});let n=f(c).filter(e=>!t.includes(e));e.querySelector(`[data-sched-note]`).innerHTML=n.length===0?`<span class="label">Schedule</span><p>Counts <b>every day</b>. Tick it daily to keep the streak.</p>`:`<span class="label">Schedule</span><p>Counts on <b>${k(G(t,c,`long`))}</b> (${t.length}× a week).
           ${k(n.map(e=>m(e)).join(`, `))} ${n.length===1?`is an off day: it isn't tracked and never breaks`:`are off days: they aren't tracked and never break`} a streak.</p>`};g.addEventListener(`input`,y),y(),e.querySelector(`[data-back]`).onclick=()=>rt(l?`/habit/${t.id}`:`/`);let b=e.querySelector(`[data-swap]`);b&&(b.onclick=o),e.querySelectorAll(`[data-wd]`).forEach(e=>{e.onclick=()=>{let t=Number(e.dataset.wd);if(p.days.includes(t)){if(p.days.length===1){A(`A habit needs at least one day`);return}p.days=p.days.filter(e=>e!==t)}else p.days=[...p.days,t].sort();y()}}),e.querySelectorAll(`[data-days]`).forEach(e=>{e.onclick=()=>{p.days=e.dataset.days.split(`,`).map(Number).sort(),y()}}),e.querySelectorAll(`[data-start]`).forEach(e=>{e.onclick=()=>{_.start.value=e.dataset.start}});let ee=e.querySelector(`[data-no-reminder]`);ee&&(ee.onclick=()=>_.reminder.value=``),e.querySelectorAll(`[data-icon]`).forEach(t=>{t.onclick=()=>{p.icon=t.dataset.icon,e.querySelectorAll(`[data-icon]`).forEach(e=>e.classList.toggle(`on`,e===t)),e.querySelector(`[data-preview-icon]`).innerHTML=N(p.icon,{size:34})}}),e.querySelectorAll(`[data-color]`).forEach(t=>{t.onclick=()=>{p.color=t.dataset.color,e.querySelectorAll(`[data-color]`).forEach(e=>e.classList.toggle(`on`,e===t)),g.style.setProperty(`--accent`,p.color)}}),g.addEventListener(`submit`,async e=>{e.preventDefault();let n=_.name.value.trim();if(!n){_.name.focus(),A(`Give it a name first`);return}let i=r(_.start.value)?_.start.value:d;i>d&&(i=d);let a={name:n,days:p.days.length?p.days:v,start:i,reminder:_.reminder.value||``,note:_.note.value.trim(),icon:p.icon,color:p.color};a.reminder&&h&&!await na()&&(A(`Notifications are blocked, so the reminder is off`),a.reminder=``),l?(E(t.id,a),A(`Habit updated`),rt(`/habit/${t.id}`)):(function(e){let t=ne({...e,id:ae(),createdAt:Date.now(),log:{}});return x={...x,habits:[...x.habits,t]},S(),t}({...a,template:u.id}),A(`Added. Tick it off when it is done.`),O(`/`,{replace:!0}))})}var ua={};function da(e,t,n,r){let i=c(t),s=(o(i)-r+7)%7,d=u(i),p=[];for(let e=0;e<s;e++)p.push(`<span class="cal-pad"></span>`);for(let t=0;t<d;t++){let r=a(i,t),o=P(e,r,n),s=`${h(r,{weekday:`long`,day:`numeric`,month:`long`})}: ${o}`;p.push(`<button class="cal-day ${o} ${r===n?`is-today`:``}" data-k="${r}" aria-label="${k(s)}">
        <span>${t+1}</span>${o===`skip`?`<i>${N(`skip`,{size:10,stroke:3})}</i>`:``}
      </button>`)}let _=f(r).map(t=>`<span class="cal-head ${e.days.includes(t)?``:`off`}">${k(m(t,`narrow`))}</span>`).join(``),v=l(i,1)<=n;return`
    <div class="cal-top">
      <button class="icon-btn" data-month="-1" aria-label="Previous month" ${i>c(e.start)?``:`disabled`}>${N(`back`,{size:20})}</button>
      <b>${k(g(i))}</b>
      <button class="icon-btn" data-month="1" aria-label="Next month" ${v?``:`disabled`}>${N(`next`,{size:20})}</button>
    </div>
    <div class="cal-grid">${_}${p.join(``)}</div>
    <div class="cal-legend label">
      <span><i class="lg done"></i>Done</span>
      <span><i class="lg missed"></i>Missed</span>
      <span><i class="lg skip"></i>Skipped</span>
      <span><i class="lg off"></i>Off day</span>
    </div>`}function eo(e,t){let r=w(t);if(!r){O(`/`,{replace:!0});return}let{weekStart:i}=C().settings,s=n(),u=function(e,t){let n=F(e,e.start,t,t),r=F(e,a(t,-29),t,t);return{streak:I(e,t),best:dt(e,t),total:n.done,all:n,last30:r}}(r,s),d=P(r,s,s),p=ua[t]||c(s),g=en(r,s),_=an([r],s,i,12),v={done:`Ticked today`,pending:`Due today`,skip:`Skipped today`,off:`Day off today`}[d]||``;e.innerHTML=`
    <div class="topbar">
      <button class="icon-btn" data-back aria-label="Back">${N(`back`)}</button>
      <div class="title"><span class="label">Habit file</span><b>Stats</b></div>
      <a class="icon-btn" href="#/habit/${k(r.id)}/edit" aria-label="Edit">${N(`edit`)}</a>
    </div>

    <section class="dossier box accent-shadow hatch" style="--accent:${k(r.color)}">
      <span class="badge big">${N(r.icon,{size:44})}</span>
      <div class="dossier-text">
        <span class="label">${k(G(r.days,i))}${r.reminder?` · Reminder ${k(r.reminder)}`:``}</span>
        <h1>${k(r.name)}</h1>
      </div>
      ${v?`<span class="stamp dossier-stamp">${v}</span>`:``}
    </section>

    ${r.note?`<div class="note" style="--accent:${k(r.color)}"><span class="label">Why it matters</span><blockquote>${k(r.note)}</blockquote></div>`:``}

    <section class="odo" style="--accent:${k(r.color)}" aria-label="Numbers">
      <div class="odo-cell box"><b class="mono">${u.streak}</b><span class="label">Streak</span></div>
      <div class="odo-cell box"><b class="mono">${u.best}</b><span class="label">Best</span></div>
      <div class="odo-cell box"><b class="mono">${R(u.all.rate)}</b><span class="label">Success</span></div>
      <div class="odo-cell box"><b class="mono">${u.total}</b><span class="label">Ticks</span></div>
    </section>

    <section class="rate box" style="--accent:${k(r.color)}">
      <div class="rate-row"><span class="label">Last 30 days</span><b class="mono">${R(u.last30.rate)}</b></div>
      <div class="bar ${u.last30.rate===1?`full`:``}"><i style="--p:${u.last30.rate??0}"></i></div>
      <p class="rate-note">${u.last30.done} of ${u.last30.due} scheduled day${u.last30.due===1?``:`s`} ticked${u.last30.skipped?` · ${u.last30.skipped} skipped`:``}.
        Since ${k(h(r.start,{day:`numeric`,month:`short`,year:`numeric`}))}: ${u.all.done} of ${u.all.due}.</p>
    </section>

    <div class="section-head"><span class="label">Calendar · tap a day to change it</span></div>
    <section class="cal box" style="--accent:${k(r.color)}" data-cal>${da(r,p,s,i)}</section>

    <div class="section-head"><span class="label">By weekday</span></div>
    <section class="wk-rates box" style="--accent:${k(r.color)}">
      ${f(i).filter(e=>r.days.includes(e)).map(e=>{let t=g[e],n=t.due?t.done/t.due:null;return`
          <div class="wk-row">
            <span class="wk-name">${k(m(e))}</span>
            <div class="bar ${n===1?`full`:``}"><i style="--p:${n??0}"></i></div>
            <b class="mono">${R(n)}</b>
          </div>`}).join(``)}
    </section>

    <div class="section-head"><span class="label">Last 12 weeks</span></div>
    <section class="cols box" style="--accent:${k(r.color)}">
      ${_.map(e=>`
        <div class="col ${e.rate==null?`empty`:``}" title="${k(h(e.start,{day:`numeric`,month:`short`}))}: ${R(e.rate)}">
          <i style="--p:${e.rate??0}"></i>
        </div>`).join(``)}
      <div class="cols-axis label"><span>${k(h(_[0].start,{day:`numeric`,month:`short`}))}</span><span>This week</span></div>
    </section>

    <div class="detail-actions">
      <a class="btn wide" href="#/habit/${k(r.id)}/edit">${N(`edit`,{size:20})} Edit habit</a>
      <button class="btn wide" data-archive>${N(r.archived?`unarchive`:`archive`,{size:20})} ${r.archived?`Bring back`:`Archive`}</button>
      <button class="btn ghost wide" data-delete>${N(`trash`,{size:20})} Delete</button>
    </div>`,e.querySelector(`[data-back]`).onclick=()=>rt(`/`),e.querySelector(`[data-cal]`).addEventListener(`click`,r=>{let i=r.target.closest(`[data-month]`);if(i){ua[t]=l(p,Number(i.dataset.month)),eo(e,t),e.querySelector(`[data-cal]`).scrollIntoView({block:`nearest`});return}let a=r.target.closest(`[data-k]`);if(!a)return;let s=a.dataset.k,c=P(w(t),s,n());if(c===`future`)return;if(c===`off`)return A(`${m(o(s),`long`)} is a day off for this habit`);if(c===`before`)return A(`Before the start date. Change it in Edit.`);let u=c===`done`?2:c===`skip`?0:1;oe(t,s,u),A(u===1?`Ticked`:u===2?`Skipped · not counted`:`Cleared`)}),e.querySelector(`[data-archive]`).onclick=async()=>{r.archived?(E(t,{archived:!1}),A(`Back on the board`)):await M(`Archive habit?`,`It leaves the Today screen and stops counting, but keeps its history. You can bring it back from Setup.`,{yes:`Archive`})&&(E(t,{archived:!0}),A(`Archived`),O(`/`,{replace:!0}))},e.querySelector(`[data-delete]`).onclick=async()=>{await M(`Delete habit?`,`"${r.name}" and all of its history will be deleted. This cannot be undone.`,{yes:`Delete`,danger:!0})&&(function(e){x={...x,habits:x.habits.filter(t=>t.id!==e)},S()}(t),A(`Habit deleted`),O(`/`,{replace:!0}))}}var to=[[`week`,`Week`],[`month`,`Month`],[`year`,`Year`],[`all`,`All time`]],Z=`week`,Q=0,no=``;function ro(e,t,n){if(Z===`week`){let n=a(s(e,t),7*Q);return{from:n,to:a(n,6)}}if(Z===`month`){let t=l(c(e),Q);return{from:t,to:a(t,u(t)-1)}}if(Z===`year`){let t=Number(e.slice(0,4))+Q;return{from:`${t}-01-01`,to:`${t}-12-31`}}return{from:n,to:e}}var $=e=>h(e,{day:`numeric`,month:`short`});function io({from:e,to:t}){return Z===`week`?`${$(e)} – ${$(t)}`:Z===`month`?g(e):Z===`year`?e.slice(0,4):`All time`}function ao(e,t){return`
    <span class="mx-name">
      <span class="mx-badge">${N(e.icon,{size:14,stroke:2.4})}</span>
      <b>${k(e.name)}</b>
      <span class="mx-rate mono">${R(t)}</span>
    </span>`}function oo(e,t,n,r=``){return t>n?`<i class="mx-c future ${r}"></i>`:e.due?`<i class="mx-c heat ${e.done===0?`zero`:``} ${r}" style="--p:${e.rate}" title="${k($(t))}: ${e.done}/${e.due}"></i>`:`<i class="mx-c none ${r}" title="${k($(t))}: nothing due"></i>`}function so(e,t,n,r){let a=[];d(t,n,(e,t)=>a.push({k:e,wd:t}));let o=a.length>7,s=a.length,c=a.map(({k:e,wd:t})=>{let n=i(e).getDate(),a=e===r?`today`:``;return o?`<span class="mx-h ${a}">${n===1||n%7==1||e===r?n:``}</span>`:`<span class="mx-h ${a}"><small>${k(m(t,`narrow`))}</small>${n}</span>`}).join(``),l=e.map(e=>{let i=F(e,t,n,r),o=a.map(({k:t})=>`<i class="mx-c ${P(e,t,r)}" title="${k($(t))}"></i>`).join(``);return`
      <a class="mx-row" href="#/habit/${k(e.id)}" style="--accent:${k(e.color)}">
        ${ao(e,i.rate)}
        <span class="mx-cells">${o}</span>
      </a>`}).join(``),u=a.map(({k:t})=>oo(L(e,t,r),t,r)).join(``);return`
    <section class="mx box ${o?`dense`:``}" style="--n:${s}">
      <div class="mx-cells mx-head">${c}</div>
      ${l}
      <div class="mx-row mx-total">
        <span class="mx-name"><b>All habits · daily</b></span>
        <span class="mx-cells">${u}</span>
      </div>
      ${lo()}
    </section>`}function co(e,t,n,r,s){let c=Array.from({length:12},(e,n)=>{let r=l(t,n);return{from:r,to:a(r,u(r)-1)}}),f=c.map(e=>`<span class="mx-h">${k(i(e.from).toLocaleDateString(void 0,{month:`narrow`}))}</span>`).join(``),p=(e,t)=>t.from>r?`<i class="mx-c future"></i>`:e.due?`<i class="mx-c heat own ${e.done===0?`zero`:``}" style="--p:${e.rate}" title="${k(g(t.from))}: ${R(e.rate)}"><em>${Math.round(e.rate*100)}</em></i>`:`<i class="mx-c none"></i>`,m=e.map(e=>{let i=F(e,t,n,r),a=c.map(t=>p(F(e,t.from,t.to,r),t)).join(``);return`
      <a class="mx-row" href="#/habit/${k(e.id)}" style="--accent:${k(e.color)}">
        ${ao(e,i.rate)}
        <span class="mx-cells">${a}</span>
      </a>`}).join(``),h=(o(t)-s+7)%7,_=[];for(let e=0;e<h;e++)_.push(`<i class="hm-pad"></i>`);return d(t,n,t=>_.push(oo(L(e,t,r),t,r))),`
    <section class="mx box months" style="--n:12">
      <div class="mx-cells mx-head">${f}</div>
      ${m}
      <div class="mx-row mx-total">
        <span class="mx-name"><b>All habits · every day of ${k(t.slice(0,4))}</b></span>
        <span class="hm">${_.join(``)}</span>
      </div>
      ${lo(!0)}
    </section>`}function lo(e=!1){return`
    <div class="cal-legend label">
      ${e?``:`<span><i class="lg done"></i>Done</span><span><i class="lg missed"></i>Missed</span><span><i class="lg skip"></i>Skipped</span><span><i class="lg off"></i>Off</span>`}
      <span><i class="lg heat-lo"></i>Few</span><span><i class="lg heat-hi"></i>All ticked</span>
    </div>`}function uo(e){let{weekStart:t}=C().settings,r=T(),i=n();if(!r.length){e.innerHTML=`
      <header class="page-head"><span class="label">The numbers</span><h1>Stats</h1></header>
      <section class="empty box hatch">
        <span class="stamp">No data</span>
        <h2>Nothing to count yet.</h2>
        <p>Add a habit and tick it off for a few days. Your success rates show up here.</p>
        <a class="btn primary" href="#/new">${N(`plus`)} Add a habit</a>
      </section>`;return}let a=nn(r,i),o=ro(i,t,a),s=Z!==`all`&&o.from>a,c=Z!==`all`&&Q<0,l=o.to>i?i:o.to,u=tn(r,o.from,o.to,i),d=r.map(e=>({h:e,t:F(e,o.from,o.to,i),streak:I(e,i)})).sort((e,t)=>(t.t.rate??-1)-(e.t.rate??-1)),f=rn(r,i,o.from<a?a:o.from,o.to),p=d.reduce((e,t)=>Math.max(e,t.streak),0),m=o.from>i,h=``;if(Z===`week`||Z===`month`)h=so(r,o.from,o.to,i);else if(Z===`year`)h=co(r,o.from,o.to,i,t);else{let e=an(r,i,t,12);h=`
      <section class="cols box">
        ${e.map(e=>`
          <div class="col ${e.rate==null?`empty`:``}" title="${k($(e.start))}: ${R(e.rate)}">
            <i style="--p:${e.rate??0}"></i>
          </div>`).join(``)}
        <div class="cols-axis label"><span>${k($(e[0].start))}</span><span>This week</span></div>
      </section>`}e.innerHTML=`
    <header class="page-head">
      <span class="label">The numbers</span>
      <h1>Stats</h1>
    </header>

    <div class="seg range-seg" role="tablist">
      ${to.map(([e,t])=>`<button type="button" data-range="${e}" class="${Z===e?`on`:``}">${t}</button>`).join(``)}
    </div>

    ${Z===`all`?``:`
    <nav class="period-nav box" aria-label="Change ${Z}">
      <button class="icon-btn" data-step="-1" aria-label="Previous ${Z}" ${s?``:`disabled`}>${N(`back`,{size:20})}</button>
      <div class="period-title">
        <span class="label">${k(Q===0?`This ${Z}`:Q===-1?`Last ${Z}`:`${-Q} ${Z}s ago`)}</span>
        <b>${k(io(o))}</b>
      </div>
      <button class="icon-btn" data-step="1" aria-label="Next ${Z}" ${c?``:`disabled`}>${N(`next`,{size:20})}</button>
    </nav>
    <p class="swipe-hint label">Swipe left or right to change the ${Z}</p>`}

    <div class="period ${no}" data-period>
      <section class="big-rate box">
        <span class="label">Success rate · ${k($(o.from<a?a:o.from))} – ${l===i?`today`:k($(l))}</span>
        <b class="mono">${R(u.rate)}</b>
        <div class="bar ${u.rate===1?`full`:``}"><i style="--p:${u.rate??0}"></i></div>
        <p>${m||o.to<a?`No habits were being tracked yet in this period.`:`${u.done} of ${u.due} scheduled ticks done. Off days and skipped days are not counted.`}</p>
      </section>

      <section class="tiles">
        <div class="tile box"><span class="tile-ic">${N(`check`,{size:20})}</span><b class="mono">${u.done}</b><span class="label">Ticks</span></div>
        <div class="tile box"><span class="tile-ic">${N(`star`,{size:20})}</span><b class="mono">${f}</b><span class="label">Perfect days</span></div>
        <div class="tile box"><span class="tile-ic">${N(`target`,{size:20})}</span><b class="mono">${u.missed}</b><span class="label">Missed</span></div>
        <div class="tile box"><span class="tile-ic">${N(`flame`,{size:20})}</span><b class="mono">${p}</b><span class="label">Top streak now</span></div>
      </section>

      <div class="section-head"><span class="label">${Z===`all`?`Last 12 weeks · all habits`:Z===`year`?`Month by month`:`Day by day`}</span></div>
      ${h}

      <div class="section-head"><span class="label">Leaderboard · ${k(Z===`all`?`All time`:io(o))}</span></div>
      <section class="board">
        ${d.map(({h:e,t:n,streak:r},i)=>`
          <a class="board-row box accent-shadow" href="#/habit/${k(e.id)}" style="--accent:${k(e.color)}">
            <span class="board-rank mono">${String(i+1).padStart(2,`0`)}</span>
            <span class="badge">${N(e.icon,{size:22})}</span>
            <span class="board-main">
              <b>${k(e.name)}</b>
              <span class="label">${k(G(e.days,t))} · ${N(`flame`,{size:11})} ${r}</span>
              <span class="bar ${n.rate===1?`full`:``}"><i style="--p:${n.rate??0}"></i></span>
            </span>
            <span class="board-pct mono">${R(n.rate)}</span>
          </a>`).join(``)}
      </section>
    </div>`,no=``;let g=t=>{Z!==`all`&&(t<0&&!s||t>0&&!c||(Q+=t,no=t<0?`from-left`:`from-right`,uo(e)))};if(e.querySelectorAll(`[data-range]`).forEach(t=>{t.onclick=()=>{Z!==t.dataset.range&&(Z=t.dataset.range,Q=0,uo(e))}}),e.querySelectorAll(`[data-step]`).forEach(e=>{e.onclick=()=>g(Number(e.dataset.step))}),e.stepPeriod=g,!e.dataset.swipe){e.dataset.swipe=`1`;let t=null,n=0,r=null,i=()=>e.querySelector(`[data-period]`);e.addEventListener(`touchstart`,e=>{e.touches.length!==1||e.target.closest(`.seg`)||(t=e.touches[0].clientX,n=e.touches[0].clientY,r=null)},{passive:!0}),e.addEventListener(`touchmove`,e=>{if(t==null)return;let a=e.touches[0].clientX-t,o=e.touches[0].clientY-n;r==null&&Math.abs(a)+Math.abs(o)>10&&(r=Math.abs(a)>Math.abs(o));let s=i();r&&s&&(s.style.transform=`translateX(${a*.35}px)`)},{passive:!0});let a=n=>{if(t==null)return;let a=n.changedTouches&&n.changedTouches[0],o=a?a.clientX-t:0,s=i();s&&(s.style.transform=``),r&&Math.abs(o)>60&&e.stepPeriod(o>0?-1:1),t=null};e.addEventListener(`touchend`,a,{passive:!0}),e.addEventListener(`touchcancel`,a,{passive:!0})}}function es(){let e=new Date,t=e=>String(e).padStart(2,`0`);return`good-hq-backup-${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}.json`}async function ts(){if(X)return await ui(es(),le()),`Backup ready`;let e=new Blob([le()],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);return n.href=t,n.download=es(),document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3),`Backup file saved`}async function ns(){let e=le();try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}return`Backup copied to clipboard`}async function rs(e){if(await M(`Restore backup?`,`Everything currently on this device will be replaced by the backup.`,{yes:`Restore`,danger:!0}))try{let t=ue(e);A(`Restored ${t} habit${t===1?``:`s`}`)}catch(e){A(e.message.includes(`Good HQ`)?e.message:`That backup could not be read`)}}var is=document.getElementById(`app`);is.innerHTML=`<main class="shell"></main><nav class="dock" aria-label="Main"></nav>`;var as=is.querySelector(`.shell`),os=is.querySelector(`.dock`);(function(e,t){de=e,D=t})([[/^\/$/,V,{dock:`home`}],[/^\/stats$/,uo,{dock:`stats`}],[/^\/new$/,function(e){let t=n=>{n?la(e,{templateId:n,onChangeTemplate:()=>t(null)}):ca(e,e=>{t(e),window.scrollTo(0,0)})};t(null)},{form:!0}],[/^\/habit\/([\w-]+)$/,eo],[/^\/habit\/([\w-]+)\/edit$/,function(e,t){let n=w(t);n?la(e,{habit:n}):O(`/`,{replace:!0})},{form:!0}],[/^\/settings$/,function(e){let{settings:t,habits:n}=C(),r=n.filter(e=>!e.archived),i=n.filter(e=>e.archived),a=(e,t,n)=>`
    <div class="seg" data-seg="${e}">
      ${n.map(([e,n])=>`<button type="button" data-v="${e}" class="${String(t)===String(e)?`on`:``}">${n}</button>`).join(``)}
    </div>`,o=(e,t,n)=>`
    <div class="order-row ${e.archived?`archived`:``}" style="--accent:${k(e.color)}">
      <span class="badge">${N(e.icon,{size:18})}</span>
      <b>${k(e.name)}</b>
      ${e.archived?`<button type="button" data-unarchive="${k(e.id)}" aria-label="Bring back ${k(e.name)}">${N(`unarchive`,{size:18})}</button>
             <a class="order-open" href="#/habit/${k(e.id)}" aria-label="Open ${k(e.name)}">${N(`next`,{size:18})}</a>`:`<button type="button" data-move="-1" data-id="${k(e.id)}" aria-label="Move up" ${t===0?`disabled`:``}>${N(`up`,{size:18})}</button>
             <button type="button" data-move="1" data-id="${k(e.id)}" aria-label="Move down" ${t===n.length-1?`disabled`:``}>${N(`down`,{size:18})}</button>`}
    </div>`;e.innerHTML=`
    <header class="page-head">
      <span class="label">Back office</span>
      <h1>Setup</h1>
    </header>

    <section class="panel box">
      <h2>${N(`moon`,{size:22})} Lights</h2>
      <p>Day shift, night shift, or follow the phone.</p>
      ${a(`theme`,t.theme,[[`auto`,`Auto`],[`light`,`Day`],[`dark`,`Night`]])}
    </section>

    <section class="panel box">
      <h2>${N(`calendar`,{size:22})} Week starts on</h2>
      <p>Used by the week strip, the calendars and weekly stats.</p>
      ${a(`weekStart`,t.weekStart,[[1,`Monday`],[0,`Sunday`]])}
    </section>

    ${r.length>1?`
    <section class="panel box">
      <h2>${N(`sort`,{size:22})} Order</h2>
      <p>The order habits appear in on the Today screen.</p>
      <div class="order-list">${r.map((e,t)=>o(e,t,r)).join(``)}</div>
    </section>`:``}

    ${i.length?`
    <section class="panel box">
      <h2>${N(`archive`,{size:22})} Archive</h2>
      <p>Paused habits. They keep their history but are not counted. Bring one back any time.</p>
      <div class="order-list">${i.map((e,t)=>o(e,t,i)).join(``)}</div>
    </section>`:``}

    <section class="panel box">
      <h2>${N(`download`,{size:22})} Your data</h2>
      <p>Your ${n.length} habit${n.length===1?``:`s`} and every tick live only on this device and work with no connection. Nothing is uploaded. Make a backup to move to another phone, or between the app and the web version.</p>
      <div class="panel-actions">
        <button class="btn" data-save>${N(`download`,{size:20})} ${X?`Share backup file`:`Save backup file`}</button>
        <button class="btn" data-copy>${N(`copy`,{size:20})} Copy backup code</button>
        <label class="btn">${N(`upload`,{size:20})} Restore from file
          <input type="file" accept="application/json,.json,text/plain" class="visually-hidden" data-file />
        </label>
        <button class="btn" data-paste>${N(`edit`,{size:20})} Paste backup code</button>
      </div>
    </section>

    <section class="panel box danger-zone">
      <h2>${N(`skull`,{size:22})} Clear the board</h2>
      <p>Delete every habit, tick and setting from this device.</p>
      <button class="btn danger wide" data-wipe>${N(`trash`,{size:20})} Wipe everything</button>
    </section>

    <footer class="about">
      <div class="about-logo"><span>GOOD</span><span>HQ</span></div>
      <p class="label">Version 1.0.0 · Works offline · No account · No tracking</p>
    </footer>`,e.querySelectorAll(`[data-seg]`).forEach(e=>{e.querySelectorAll(`button`).forEach(t=>{t.onclick=()=>{let n=e.dataset.seg===`weekStart`?Number(t.dataset.v):t.dataset.v;{let t={[e.dataset.seg]:n};x=re({...x,settings:{...x.settings,...t}}),S()}}})}),e.querySelectorAll(`[data-move]`).forEach(e=>{e.onclick=()=>ce(e.dataset.id,Number(e.dataset.move))}),e.querySelectorAll(`[data-unarchive]`).forEach(e=>{e.onclick=()=>{E(e.dataset.unarchive,{archived:!1}),A(`Back on the board`)}}),e.querySelector(`[data-save]`).onclick=async()=>{try{A(await ts())}catch{A(`Could not save the file. Try "Copy backup code".`)}},e.querySelector(`[data-copy]`).onclick=async()=>A(await ns()),e.querySelector(`[data-file]`).onchange=async e=>{let t=e.target.files&&e.target.files[0];e.target.value=``,t&&rs(await function(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(String(r.result)),r.onerror=()=>n(r.error),r.readAsText(e)})}(t))},e.querySelector(`[data-paste]`).onclick=async()=>{let e=await ot({title:`Paste backup`,text:`Paste the backup code you copied earlier.`,body:`<textarea class="input mono backup-paste" name="code" placeholder="{ ... }"></textarea>`,actions:[{label:`Cancel`,value:!1,cls:`ghost`},{label:`Restore`,value:!0,cls:`primary`}]});if(!e||!e.value)return;let t=e.sheet.querySelector(`[name=code]`).value.trim();t&&rs(t)},e.querySelector(`[data-wipe]`).onclick=async()=>{await M(`Wipe everything?`,`All habits, ticks and settings will be deleted from this device. This cannot be undone.`,{yes:`Wipe`,danger:!0})&&(x=b(),S(),A(`Board cleared`))}},{dock:`settings`}]],cs);var ss=null;function cs(){at();let e=et(),t=tt(e)||tt(`/`),n=e===ss,r=window.scrollY;as.innerHTML=`<div class="view"></div>`;let i=as.firstElementChild;n&&(i.style.animation=`none`),t.view(i,...t.params),ls(t.opts.dock),n?window.scrollTo(0,r):window.scrollTo(0,0),ss=e}function ls(e){if(!e){os.hidden=!0;return}os.hidden=!1;let t=(t,n,r,i)=>`<a href="${n}" class="${e===t?`on`:``}" aria-label="${i}">${N(r,{size:22})}<span>${i}</span></a>`;os.innerHTML=`
    ${t(`home`,`#/`,`today`,`Today`)}
    ${t(`stats`,`#/stats`,`chart`,`Stats`)}
    <a href="#/new" class="add" aria-label="Add a habit">${N(`plus`,{size:30,stroke:3})}</a>
    ${t(`settings`,`#/settings`,`gear`,`Setup`)}`}var us=window.matchMedia(`(prefers-color-scheme: dark)`);function ds(){let e=C().settings.theme,t=e===`dark`||e===`auto`&&us.matches;document.documentElement.dataset.theme=t?`dark`:`light`,document.querySelector(`meta[name="theme-color"]`).content=t?`#13120f`:`#f3eee3`,function(e){X&&ri.setStyle({style:e?ei.Dark:ei.Light}).catch(()=>{})}(t)}us.addEventListener(`change`,ds),ds(),function(e){return ie.add(e),()=>ie.delete(e)}(()=>{ds(),aa(),tt()?.opts.form||cs()});var ec=n();function tc(){n()!==ec&&(ec=n(),aa(),tt()?.opts.form||cs())}setInterval(tc,3e4),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&tc()}),window.addEventListener(`popstate`,D),document.addEventListener(`click`,e=>{let t=e.target.closest(`a[href^="#/"]`);!t||e.defaultPrevented||e.metaKey||e.ctrlKey||(e.preventDefault(),O(t.getAttribute(`href`).slice(1)))}),history.state||history.replaceState({idx:0},``,location.href),D(),async function(){if(!X&&`serviceWorker`in navigator)try{let{registerSW:e}=await Y(async()=>{let{registerSW:e}=await import(`./virtual_pwa-register-CIWq2vD3.js`);return{registerSW:e}},[],import.meta.url);e({immediate:!0})}catch(e){console.warn(`Offline mode unavailable`,e)}}(),async function(e){if(!X)return;let{App:t}=await Y(async()=>{let{App:e}=await import(`./esm-CqWzDG8O.js`);return{App:e}},[],import.meta.url);t.addListener(`backButton`,({canGoBack:n})=>{e()||(n&&history.state&&history.state.idx>0?history.back():et()===`/`?t.minimizeApp():O(`/`,{replace:!0}))})}(at),async function(){if(X)try{(await ta()).addListener(`localNotificationActionPerformed`,()=>O(`/`,{replace:!0}))}catch(e){console.warn(`Reminder taps unavailable`,e)}}(),aa();export{J as i,rr as n,ur as r,Y as t};