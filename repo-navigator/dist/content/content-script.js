var Kt=["auth_required","forbidden","not_found_or_no_access","rate_limited","conflict","validation","server","network","malformed_response"];function me(e){if(typeof e!="object"||e===null)return!1;let t=e;return typeof t.code=="string"&&Kt.includes(t.code)&&typeof t.message=="string"}async function w(e,t){let r=t?.timeoutMs??15e3;for(let n=0;n<2;n++)try{let o=await Wt(chrome.runtime.sendMessage(e),r);return me(o?.error),o}catch(o){let i=o instanceof Error?o.message:String(o),s=i.includes("message port closed")||i.includes("Extension context invalidated")||i.includes("receiving end does not exist");if(n===0&&s){await new Promise(a=>setTimeout(a,250));continue}return{ok:!1,error:{code:"network",message:`worker unavailable: ${i}`}}}return{ok:!1,error:{code:"network",message:"worker unavailable"}}}function Wt(e,t){return new Promise((r,n)=>{let o=setTimeout(()=>n(new Error("message timeout")),t);e.then(i=>{clearTimeout(o),r(i)},i=>{clearTimeout(o),n(i)})})}var $t=['[data-fixture="repo-name"]','strong[itemprop="name"] a',"#repo-name-pjax strong a",'[data-testid="repo-name"]'],jt=['[data-fixture="ref-hint"]','[data-hotkey="w"] span','summary[role="button"][aria-haspopup="true"] span'];function Me(e){for(let t of e){let n=document.querySelector(t)?.textContent?.trim();if(n)return n}return null}function ee(){return Me($t)??"unknown"}function De(){return Me(jt)}function ge(e,t){return`https://${e.host}/${e.owner}/${e.repo}/pull/${t}/files`}async function ze(e,t,r){let n=ge(e,t);try{if(typeof crypto>"u"||!crypto.subtle)return n;let o=new TextEncoder().encode(r),i=await crypto.subtle.digest("SHA-256",o),s=new Uint8Array(i),a="";for(let c of s)a+=String.fromCharCode(c);let l=btoa(a).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");return`${n}#diff-${l}`}catch{return n}}function te(e,t,r){return r.length>0?`${e}:${t}/${r}`:`${e}:${t}`}function He(e){if(e.hostname!=="github.com")return null;let t=e.pathname.split("/").filter(l=>l.length>0);if(t.length<2)return null;let[r,n,o,...i]=t;if(!r||!n)return null;let s={host:"github.com",owner:r,repo:n},a=`${r}/${n}`;if(o===void 0)return{routeKey:te("repo-root",a,""),kind:"repo-root",identity:s,refText:null,filePath:null,pullNumber:null};switch(o){case"tree":case"blob":{let l=i.filter(m=>m.length>0);if(l.length===0)return null;let c=o==="tree"?"tree":"blob",u=l.map(m=>Oe(m)).join("/");return{routeKey:te(c,a,l.join("/")),kind:c,identity:s,refText:u,filePath:null,pullNumber:null}}case"commit":{let l=i[0];return l?{routeKey:te("commit",a,l),kind:"commit",identity:s,refText:Oe(l),filePath:null,pullNumber:null}:null}case"pull":{let l=Number(i[0]);return!Number.isInteger(l)||l<=0?null:{routeKey:te("pull-request",a,i.join("/")),kind:"pull-request",identity:s,refText:null,filePath:null,pullNumber:l}}default:return null}}function Oe(e){try{return decodeURIComponent(e)}catch{return e}}var re=class{features=[];register(t){this.features.push(t)}mountAll(t,r){for(let n of this.features)if(n.isApplicable(t))try{n.mount({route:t,signal:r})}catch{r.dispatchEvent(new Event("abort"));return}}},Vt=100,oe=class{registry;deps;currentRoute=null;currentController=null;observer=null;debounceTimer=null;started=!1;disposed=!1;onRouteChangeListeners=new Set;navigationSignals=[];constructor(t,r={}){this.registry=t,this.deps=r}start(){this.started||this.disposed||(this.started=!0,this.checkRoute(),this.installSignals())}dispose(){this.disposed=!0,this.unmountCurrent();for(let t of this.navigationSignals)t();this.navigationSignals.length=0,this.observer?.disconnect(),this.observer=null,this.debounceTimer!==null&&(clearTimeout(this.debounceTimer),this.debounceTimer=null),this.onRouteChangeListeners.clear()}onRouteChange(t){return this.onRouteChangeListeners.add(t),()=>this.onRouteChangeListeners.delete(t)}get currentRouteKey(){return this.currentRoute?.routeKey??null}installSignals(){window.addEventListener("popstate",this.scheduleCheck),window.addEventListener("hashchange",this.scheduleCheck),this.navigationSignals.push(()=>window.removeEventListener("popstate",this.scheduleCheck)),this.navigationSignals.push(()=>window.removeEventListener("hashchange",this.scheduleCheck));let t=window.navigation;if(t?.addEventListener){let n=()=>this.scheduleCheck();t.addEventListener("currententrychange",n),this.navigationSignals.push(()=>t.removeEventListener("currententrychange",n))}this.observer=new MutationObserver(this.scheduleCheck);let r=this.deps.observe??(n=>this.observer?.observe(n,{childList:!0,subtree:!0}));document.body&&r(document.body)}scheduleCheck=()=>{this.disposed||this.debounceTimer!==null||(this.debounceTimer=window.setTimeout(()=>{this.debounceTimer=null,this.checkRoute()},Vt))};checkRoute(){if(this.disposed)return;let t;try{t=new URL(this.deps.href?this.deps.href():window.location.href)}catch{return}let r=He(t);r&&this.currentRoute?.routeKey!==r.routeKey&&this.mount(r)}mount(t){this.unmountCurrent(),this.currentRoute=t,this.currentController=new AbortController,this.registry.mountAll(t,this.currentController.signal);for(let r of this.onRouteChangeListeners)r(t)}unmountCurrent(){this.currentController?.abort(),this.currentController=null,this.currentRoute=null}};function Bt(){return typeof chrome>"u"||!chrome.storage?.local?null:{get:e=>chrome.storage.local.get(e),set:e=>chrome.storage.local.set(e)}}var R=Bt();var $=2,z=180,j=640,Yt=16*1024*1024,Xt=512*1024*1024,v={schemaVersion:$,sidebarEnabled:!0,sidebarWidth:320,sidebarOpen:!0,autoRevealCurrentFile:!0,iconTheme:"default",compactRows:!1,showDotFiles:!0,prChangedFilesTree:!0,recentFilesEnabled:!0,hideGeneratedPaths:!1,keyboardShortcuts:{toggleSidebar:"Ctrl+Shift+E",openSearch:"Ctrl+Shift+P",revealCurrentFile:"Ctrl+Shift+R"},cacheSizeBytes:128*1024*1024,debugDiagnostics:!1};function Ge(e){return typeof e=="object"&&e!==null}function C(e,t){return typeof e=="boolean"?e:t}function Ue(e,t,r,n){return typeof e!="number"||!Number.isFinite(e)?n:Math.min(r,Math.max(t,e))}function be(e,t){return typeof e=="string"&&e.length>0&&e.length<=64?e:t}function ne(e){if(!Ge(e)||(typeof e.schemaVersion=="number"?e.schemaVersion:0)>$)return structuredClone(v);let r=Ge(e.keyboardShortcuts)?e.keyboardShortcuts:{},n=e.iconTheme==="default"?"default":v.iconTheme;return{schemaVersion:$,sidebarEnabled:C(e.sidebarEnabled,v.sidebarEnabled),sidebarWidth:Ue(e.sidebarWidth,z,j,v.sidebarWidth),sidebarOpen:C(e.sidebarOpen,v.sidebarOpen),autoRevealCurrentFile:C(e.autoRevealCurrentFile,v.autoRevealCurrentFile),iconTheme:n,compactRows:C(e.compactRows,v.compactRows),showDotFiles:C(e.showDotFiles,v.showDotFiles),prChangedFilesTree:C(e.prChangedFilesTree,v.prChangedFilesTree),recentFilesEnabled:C(e.recentFilesEnabled,v.recentFilesEnabled),hideGeneratedPaths:C(e.hideGeneratedPaths,v.hideGeneratedPaths),keyboardShortcuts:{toggleSidebar:be(r.toggleSidebar,v.keyboardShortcuts.toggleSidebar),openSearch:be(r.openSearch,v.keyboardShortcuts.openSearch),revealCurrentFile:be(r.revealCurrentFile,v.keyboardShortcuts.revealCurrentFile)},cacheSizeBytes:Ue(e.cacheSizeBytes,Yt,Xt,v.cacheSizeBytes),debugDiagnostics:C(e.debugDiagnostics,v.debugDiagnostics)}}var V="settings";function A(){return R?R.get(V).then(e=>ne(e?.[V])):Promise.resolve(structuredClone(v))}function ye(e){return A().then(t=>{let r=ne({...t,...e,schemaVersion:$});return R?R.set({[V]:r}).then(()=>r):r})}function ie(e){let t=chrome.storage?.onChanged;if(!t)return()=>{};let r=(n,o)=>{o!=="local"||!n[V]||e(ne(n[V].newValue))};return t.addListener(r),()=>t.removeListener(r)}function d(e,t={},r=[]){let n=document.createElement(e);for(let[o,i]of Object.entries(t))if(!(i==null||i===!1)){if(typeof i=="function"){let s=o.startsWith("on")?o.slice(2).toLowerCase():null;if(s){n.addEventListener(s,i);continue}}n.setAttribute(o,i===!0?"":String(i))}for(let o of r)o!=null&&n.append(typeof o=="string"?document.createTextNode(o):o);return n}var qe=`
:host {
  all: initial;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 999;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 1.45;
}
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  box-sizing: border-box;
  background: var(--bgColor-default, #ffffff);
  color: var(--fgColor-default, #1f2328);
  border-left: 1px solid var(--borderColor-default, #d0d7de);
}
:host(:not([data-open="true"])) .sidebar { display: none; }
.header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--borderColor-default, #d0d7de);
  background: var(--bgColor-muted, #f6f8fa);
}
.header .titles {
  flex: 1 1 auto;
  min-width: 0;
}
.header .repo {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.header .ref {
  font-size: 12px;
  color: var(--fgColor-muted, #59636e);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.indicators {
  display: flex;
  gap: 6px;
  align-items: center;
  flex-shrink: 0;
}
.indicator {
  display: none;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 999px;
  border: 1px solid var(--borderColor-default, #d0d7de);
  color: var(--fgColor-muted, #59636e);
}
.indicator.visible { display: inline-block; }
.collapse {
  flex-shrink: 0;
  border: 1px solid var(--borderColor-default, #d0d7de);
  background: var(--bgColor-default, #ffffff);
  color: var(--fgColor-default, #1f2328);
  border-radius: 6px;
  width: 26px;
  height: 26px;
  cursor: pointer;
}
.collapse:hover { background: var(--bgColor-muted, #f6f8fa); }
.status {
  padding: 12px;
  margin: 0;
}
.status[hidden] { display: none; }
.status.error { color: var(--fgColor-danger, #cf222e); }
.retry {
  margin-top: 8px;
  border: 1px solid var(--borderColor-default, #d0d7de);
  background: var(--bgColor-muted, #f6f8fa);
  color: var(--fgColor-default, #1f2328);
  border-radius: 6px;
  padding: 4px 10px;
  cursor: pointer;
}
.announcer {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.content {
  flex: 1 1 auto;
  overflow: hidden;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.content > .tree {
  flex: 1 1 auto;
  min-height: 0;
}
.toolbar {
  display: flex;
  gap: 6px;
  padding: 6px 8px;
  border-bottom: 1px solid var(--borderColor-default, #d0d7de);
}
.toolbar button {
  border: 1px solid var(--borderColor-default, #d0d7de);
  background: var(--bgColor-default, #ffffff);
  color: var(--fgColor-default, #1f2328);
  border-radius: 6px;
  padding: 2px 8px;
  cursor: pointer;
  font-size: 12px;
}
.toolbar button:hover { background: var(--bgColor-muted, #f6f8fa); }
.toolbar button:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: 1px;
}
.tree {
  position: relative;
  overflow: auto;
  height: 100%;
  padding: 4px 0;
  outline: none;
}
.tree-spacer {
  position: relative;
}
.tree-row {
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 8px;
  box-sizing: border-box;
  color: var(--fgColor-default, #1f2328);
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}
.tree-row:hover { background: var(--bgColor-muted, #f6f8fa); }
.tree-row:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: -2px;
}
.tree-row[aria-selected="true"] {
  background: var(--bgColor-accent-emphasis, #0969da);
  color: var(--fgColor-onEmphasis, #ffffff);
  font-weight: 600;
}
.row-toggle {
  flex: 0 0 12px;
  font-size: 10px;
  color: var(--fgColor-muted, #59636e);
}
.row-icon {
  flex: 0 0 14px;
  display: inline-flex;
}
.row-icon svg {
  display: block;
}
.row-name {
  overflow: hidden;
  text-overflow: ellipsis;
}
.search-input {
  width: 100%;
  box-sizing: border-box;
  margin: 4px 0;
  padding: 4px 8px;
  border: 1px solid var(--borderColor-default, #d1d9e0);
  border-radius: 6px;
  background: var(--bgColor-default, #ffffff);
  color: var(--fgColor-default, #1f2328);
  font: inherit;
}
.search-input:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: -1px;
}
.search-results {
  display: flex;
  flex-direction: column;
}
.search-row {
  display: block;
  padding: 3px 8px;
  border-radius: 6px;
  color: var(--fgColor-default, #1f2328);
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.search-row:hover { background: var(--bgColor-muted, #f6f8fa); }
.search-row.selected,
.search-row[aria-selected="true"] {
  background: var(--bgColor-accent-emphasis, #0969da);
  color: var(--fgColor-onEmphasis, #ffffff);
}
.search-row mark {
  background: transparent;
  color: inherit;
  font-weight: 700;
  text-decoration: underline;
}
.search-empty,
.search-coverage {
  padding: 4px 8px;
  font-size: 12px;
  color: var(--fgColor-muted, #59636e);
}
.hidden-notice {
  padding: 4px 8px;
  font-size: 12px;
  color: var(--fgColor-muted, #59636e);
  font-style: italic;
}
.hidden-notice:empty {
  display: none;
}
.search-palette {
  position: absolute;
  top: 40px;
  left: 12px;
  right: 12px;
  z-index: 20;
  box-sizing: border-box;
  max-height: 70%;
  overflow: auto;
  padding: 8px;
  border: 1px solid var(--borderColor-default, #d1d9e0);
  border-radius: 8px;
  background: var(--bgColor-default, #ffffff);
  box-shadow: 0 8px 24px rgba(31, 35, 40, 0.2);
}
.search-palette-input {
  width: 100%;
  box-sizing: border-box;
  padding: 5px 8px;
  border: 1px solid var(--borderColor-default, #d1d9e0);
  border-radius: 6px;
  background: var(--bgColor-inset, #f6f8fa);
  color: var(--fgColor-default, #1f2328);
  font: inherit;
}
.search-palette-list { margin-top: 4px; }
.row-folder-state {
  font-size: 11px;
  color: var(--fgColor-muted, #59636e);
}
.resize-handle {
  position: absolute;
  top: 0;
  left: -4px;
  width: 8px;
  height: 100%;
  cursor: ew-resize;
  touch-action: none;
}
.resize-handle:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: -2px;
}
@media (prefers-reduced-motion: reduce) {
  .sidebar, .collapse, .retry { transition: none; }
}
.pr-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 0;
}
.pr-totals {
  font-weight: 600;
  color: var(--fgColor-default, #1f2328);
}
.pr-list { display: flex; flex-direction: column; }
.pr-row {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  color: var(--fgColor-default, #1f2328);
  text-decoration: none;
  white-space: nowrap;
}
a.pr-row:hover { background: var(--bgColor-muted, #f6f8fa); }
.pr-row .pr-name { overflow: hidden; text-overflow: ellipsis; }
.pr-status {
  flex: 0 0 auto;
  padding: 0 6px;
  border-radius: 10px;
  border: 1px solid var(--borderColor-default, #d1d9e0);
  font-size: 11px;
  color: var(--fgColor-default, #1f2328);
}
.pr-status[data-status="added"] { border-color: #3f9268; color: #1a6b42; }
.pr-status[data-status="removed"] { border-color: #c14e4e; color: #a13030; }
.pr-status[data-status="modified"] { border-color: #b58a3c; color: #8a5f13; }
.pr-status[data-status="renamed"] { border-color: #4c7fd0; color: #2a5ca3; }
.pr-additions { color: #1a6b42; }
.pr-deletions { color: #a13030; }
.pr-previous {
  font-size: 11px;
  color: var(--fgColor-muted, #59636e);
}
.pr-notice {
  padding: 6px 8px;
  font-size: 12px;
  color: var(--fgColor-muted, #59636e);
}
.file-links {
  display: inline-flex;
  gap: 6px;
  align-items: center;
}
.file-links a {
  color: var(--fgColor-accent, #0969da);
  text-decoration: none;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 6px;
  border: 1px solid var(--borderColor-default, #d0d7de);
}
.file-links a:hover { background: var(--bgColor-muted, #f6f8fa); }
.file-links a:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: 1px;
}
.recent-files {
  padding: 6px 8px;
  border-bottom: 1px solid var(--borderColor-default, #d0d7de);
}
.recent-heading {
  font-size: 11px;
  font-weight: 600;
  color: var(--fgColor-muted, #59636e);
  margin-bottom: 2px;
}
.recent-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.recent-list a {
  display: block;
  color: var(--fgColor-accent, #0969da);
  text-decoration: none;
  font-size: 12px;
  padding: 1px 0;
  overflow-wrap: anywhere;
}
.recent-list a:hover { text-decoration: underline; }
.recent-list a:focus-visible {
  outline: 2px solid var(--focus-outlineColor, #0969da);
  outline-offset: 1px;
}`;var ve="repo-navigator-sidebar-host";function Ke(e){return Number.isFinite(e)?Math.min(j,Math.max(z,Math.round(e))):z}function We(e){let t=Ke(e.initialWidth),r=e.initialOpen,n=!1,o=d("div",{class:"announcer","aria-live":"polite"}),i=d("span",{class:"repo"}),s=d("span",{class:"ref"}),a=d("span",{class:"indicator","data-indicator":"lazy"},["lazy"]),l=d("span",{class:"indicator","data-indicator":"rate"}),c=d("span",{class:"indicator","data-indicator":"auth"}),u=d("div",{class:"status",role:"status","aria-live":"polite"}),m=d("div",{class:"content"}),b=null,_=d("button",{type:"button",class:"collapse","aria-label":"Collapse sidebar","aria-expanded":r?"true":"false",onclick:()=>Fe()},["\u2039"]),he=d("div",{class:"header","data-testid":"sidebar-header"},[d("div",{class:"titles"},[i,s]),d("div",{class:"indicators"},[a,l,c]),_]),x=d("div",{class:"resize-handle",role:"separator","aria-orientation":"vertical","aria-label":"Resize sidebar",tabindex:"0"}),I=d("div",{class:"sidebar","data-testid":"sidebar-panel"},[he,u,m]),k=d("div",{id:ve,"data-repo-navigator-ui":"sidebar"}),L=k.attachShadow({mode:"open"}),K=document.createElement("style");K.textContent=qe,L.append(K,I,x,o);function Z(){k.dataset.open=r?"true":"false",_.setAttribute("aria-expanded",r?"true":"false"),_.setAttribute("aria-label",r?"Collapse sidebar":"Expand sidebar"),_.textContent=r?"\u2039":"\u203A",D()}let F=null;function D(){let f=document.body;f&&(F===null&&(F=f.style.marginRight??""),f.style.marginRight=r?`${t}px`:F)}function h(){k.style.width=`${t}px`,x.setAttribute("aria-valuenow",String(t)),x.setAttribute("aria-valuemin",String(z)),x.setAttribute("aria-valuemax",String(j)),r&&D()}function W(f,E){t=Ke(f),h(),E?.persist!==!1&&e.onWidthChange(t)}function Ie(f){r=f,Z(),e.onToggle(r)}function Fe(){return Ie(!r),r}function Ot(f,E){i.textContent=f,s.textContent=E?`ref: ${E}`:""}function Ht(f){a.classList.toggle("visible",f.lazy===!0),f.rateLimitText!==void 0&&(l.textContent=f.rateLimitText??"",l.classList.toggle("visible",!!f.rateLimitText)),f.authText!==void 0&&(c.textContent=f.authText??"",c.classList.toggle("visible",!!f.authText))}function Gt(f,E,J){if(b&&(b.remove(),b=null),f==="ready"){u.hidden=!0,u.textContent="";return}u.hidden=!1,u.className=`status ${f==="error"?"error":""}`.trim(),u.textContent=E??"",f==="error"&&J&&(b=d("button",{type:"button",class:"retry",onclick:()=>J()},["Retry"]),u.append(b))}function Ut(f){o.textContent="",o.textContent=f}function _e(f){if(n||f.button!==0)return;f.preventDefault();let E=f.clientX,J=t,Pe=qt=>{W(J+(E-qt.clientX),{persist:!1})},Ne=()=>{window.removeEventListener("pointermove",Pe),window.removeEventListener("pointerup",Ne),e.onWidthChange(t)};window.addEventListener("pointermove",Pe),window.addEventListener("pointerup",Ne)}function Le(f){if(n)return;let E=null;f.key==="ArrowLeft"?E=t-16:f.key==="ArrowRight"?E=t+16:f.key==="Home"?E=z:f.key==="End"&&(E=j),E!==null&&(f.preventDefault(),W(E))}return x.addEventListener("pointerdown",_e),x.addEventListener("keydown",Le),k.dataset.open=r?"true":"false",h(),Z(),{host:k,contentRoot:m,isOpen:()=>r,setOpen:Ie,toggle:Fe,setWidth:W,setHeader:Ot,setIndicators:Ht,setState:Gt,announce:Ut,dispose(){n=!0,x.removeEventListener("pointerdown",_e),x.removeEventListener("keydown",Le),document.body&&F!==null&&(document.body.style.marginRight=F,F=null),k.remove()}}}var Qt={ctrl:"ctrl",control:"ctrl",shift:"shift",alt:"alt",option:"alt",meta:"meta",cmd:"meta",command:"meta"};function Zt(e){let t=e.split("+").map(n=>n.trim().toLowerCase()).filter(n=>n.length>0);if(t.length===0)return null;let r={key:"",ctrl:!1,shift:!1,alt:!1,meta:!1};for(let n of t){let o=Qt[n];if(o)r[o]=!0;else if(r.key==="")r.key=n;else return null}return r.key.length>0?r:null}function Jt(e,t){return e.key.toLowerCase()===t.key&&e.ctrlKey===t.ctrl&&e.shiftKey===t.shift&&e.altKey===t.alt&&e.metaKey===t.meta}function er(e){if(!(e instanceof HTMLElement))return!1;if(e.isContentEditable)return!0;let t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"}function O(e,t){let r=Zt(e);if(!r)return()=>{};let n=o=>{er(o.target)||!Jt(o,r)||(o.preventDefault(),t())};return window.addEventListener("keydown",n),()=>window.removeEventListener("keydown",n)}var y=null,se=null,$e=null,je=[];function H(){return y?Promise.resolve(y):new Promise(e=>{je.push(e)})}function tr(){if(y)return y;y=We({initialWidth:320,initialOpen:!0,onWidthChange:e=>{ye({sidebarWidth:e})},onToggle:e=>{ye({sidebarOpen:e})}}),document.body?.append(y.host);for(let e of je.splice(0))e(y);return y}function rr(e){return e.includes("Extension context invalidated")||e.includes("receiving end does not exist")||e.includes("message port closed")}async function or(e,t){let r=ee();t.setHeader(r==="unknown"?e.route.identity.repo:r,null);let[n,o]=await Promise.all([w({type:"RESOLVE_REF",host:e.route.identity.host,owner:e.route.identity.owner,repo:e.route.identity.repo,refText:e.route.refText}),w({type:"GET_STATUS"})]);if(!e.signal.aborted)if(n.ok&&n.value&&t.setHeader(r==="unknown"?e.route.identity.repo:r,n.value.name),o.ok){let i=o.value,s=i.rateLimit;t.setIndicators({authText:i.tokenConfigured?"token":"public",rateLimitText:s&&s.limit!==null&&s.remaining!==null?`API ${s.remaining}/${s.limit}`:null})}else rr(o.error.message)&&nr()}function nr(){document.querySelectorAll(`[id="${ve}"]`).forEach(e=>e.remove()),y=null}async function ir(e){let t=await A();if(e.signal.aborted)return;if(!t.sidebarEnabled){y&&(y.dispose(),y=null);return}let r=tr();r.setWidth(t.sidebarWidth,{persist:!1}),r.setOpen(t.sidebarOpen),r.setState("loading","Loading repository information\u2026"),se||(se=O(t.keyboardShortcuts.toggleSidebar,()=>{y?.toggle(),y?.announce(y.isOpen()?"Sidebar opened":"Sidebar closed")})),$e||($e=ie(n=>{y&&(y.setWidth(n.sidebarWidth,{persist:!1}),y.setOpen(n.sidebarOpen),n.sidebarEnabled||(y.dispose(),y=null,se?.(),se=null))})),await or(e,r),!e.signal.aborted&&(r.setState("empty","Repository tree is not loaded yet."),r.announce("Sidebar ready"))}function S(){return y}var Ve={id:"sidebar-shell",isApplicable(e){return e.kind==="repo-root"||e.kind==="tree"||e.kind==="blob"||e.kind==="pull-request"},mount(e){ir(e),e.signal.addEventListener("abort",()=>{y&&!document.body?.contains(y.host)&&(y=null)})}};var sr=new Set(["node_modules","vendor","dist","build"]),ar=new Set(["package-lock.json","npm-shrinkwrap.json","yarn.lock","pnpm-lock.yaml","composer.lock","Gemfile.lock","poetry.lock","Cargo.lock"]),lr=[".min.js",".min.css"];function G(e){let t=e.split("/");for(let n of t)if(sr.has(n))return!0;let r=t[t.length-1]??"";return ar.has(r)?!0:lr.some(n=>r.endsWith(n))}function Be(e){let t=0,r=n=>{let o=n.kind==="directory"?n.children:[];for(let i of o){if(G(i.path)){t+=1;continue}i.kind==="directory"&&r(i)}};return r(e),t}function Ye(e){let t={kind:"directory",name:"",path:"",children:[],lazy:!1},r=new Map([["",t]]),n=o=>{let i=r.get(o);if(i)return i;let s=o.lastIndexOf("/"),a=s===-1?"":o.slice(0,s),l=s===-1?o:o.slice(s+1),c=n(a),u={kind:"directory",name:l,path:o,children:[],lazy:!1};return c.children.push(u),r.set(o,u),u};for(let o of e){let i=o.path.lastIndexOf("/"),s=i===-1?"":o.path.slice(0,i),a=i===-1?o.path:o.path.slice(i+1),l=n(s);if(o.type==="directory"){let u=n(o.path);o.sha&&(u.treeSha=o.sha);continue}let c;o.type==="submodule"?c={kind:"submodule",name:a,path:o.path,url:o.url??null}:o.type==="symlink"?c={kind:"symlink",name:a,path:o.path,target:null}:c={kind:"file",name:a,path:o.path,size:o.size??null},l.children.push(c)}return Ee(t),t}function Ee(e){e.children.sort((t,r)=>{if(t.kind!==r.kind){if(t.kind==="directory")return-1;if(r.kind==="directory")return 1}return t.name.localeCompare(r.name,void 0,{sensitivity:"base"})});for(let t of e.children)t.kind==="directory"&&Ee(t)}function dr(e,t){return t||!e.name.startsWith(".")}function Xe(e,t){let r=[],n=(o,i,s)=>{let a=o.children.filter(l=>dr(l,t.showDotFiles)&&!(t.hideGenerated&&G(l.path)));for(let l=0;l<a.length;l++){let c=a[l],u=c.kind==="directory"&&t.expanded.has(c.path);r.push({node:c,depth:i,level:s,setSize:a.length,posInSet:l+1,hasChildren:c.kind==="directory",expanded:u}),u&&n(c,i+1,s+1)}};return n(e,0,1),r}function ae(e,t){if(t==="")return e;let r=e,n=t.split("/");for(let o=0;o<n.length;o++){let i=r.children.find(s=>s.name===n[o]);if(!i)return null;if(o===n.length-1)return i;if(i.kind!=="directory")return null;r=i}return r}function Qe(e,t,r,n){let o=ae(e,t);if(!o||o.kind!=="directory")return!1;let i=s=>{let a=cr(o,s);if(a)return a;let l=s.lastIndexOf("/"),c=l===-1?t:s.slice(0,l),u=l===-1?s:s.slice(l+1),m=i(c),b={kind:"directory",name:u,path:s,children:[],lazy:!1};return m.children.push(b),b};for(let s of r){let a=t===""?s.path:`${t}/${s.path}`,l=s.path.lastIndexOf("/"),c=l===-1?s.path:s.path.slice(l+1);if(s.type==="directory"){let u=i(a);s.sha&&(u.treeSha=s.sha),u.lazy=n;continue}s.type==="submodule"?o.children.push({kind:"submodule",name:c,path:a,url:s.url??null}):s.type==="symlink"?o.children.push({kind:"symlink",name:c,path:a,target:null}):o.children.push({kind:"file",name:c,path:a,size:s.size??null})}return o.lazy=!1,Ee(o),!0}function cr(e,t){if(t===e.path)return e;let r=e,n=t===""?[]:t.replace(`${e.path}/`,"").split("/");for(let o of n){let i=r.children.find(s=>s.name===o&&s.kind==="directory");if(!i||i.kind!=="directory")return null;r=i}return r}function Ze(e,t){let r=n=>{for(let o of n.children)if(o.kind==="directory"){if(!t.has(o.path)){o.lazy=!0;continue}r(o)}};r(e)}function P(e){return e.split("/").filter(t=>t.length>0).map(t=>encodeURIComponent(t)).join("/")}function ur(e,t,r){return`https://github.com/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/tree/${P(t)}/${P(r)}`}function N(e,t,r){return`https://github.com/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/blob/${P(t)}/${P(r)}`}function xe(e,t,r){return r===""?`https://github.com/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/tree/${P(t)}`:ur(e,t,r)}function Se(e,t,r,n){return`https://github.com/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/${n}/${P(t)}/${P(r)}`}function Je(e,t,r){return Se(e,t,r,"raw")}function et(e,t,r){return Se(e,t,r,"blame")}function tt(e,t,r){return Se(e,t,r,"commits")}function rt(e,t){try{let r=new URL(e);if(r.protocol==="https:"&&r.hostname==="github.com")return r.href}catch{}return t}function ot(e,t){return e===t?null:e.startsWith(`${t}/`)?e.slice(t.length+1):null}var pr={".github":"folder-github",src:"folder-src",source:"folder-src",lib:"folder-src",test:"folder-test",tests:"folder-test",spec:"folder-test",specs:"folder-test",__tests__:"folder-test",e2e:"folder-test",docs:"folder-docs",doc:"folder-docs",documentation:"folder-docs"},fr={dockerfile:"dockerfile",makefile:"makefile",license:"license",licence:"license","license.md":"license","license.txt":"license",readme:"readme","readme.md":"readme","readme.txt":"readme",contributing:"readme","contributing.md":"readme",changelog:"markdown","changelog.md":"markdown",codeowners:"config",".gitignore":"git",".gitattributes":"git",".gitmodules":"git",".gitkeep":"git",".editorconfig":"config",".npmrc":"config",".nvmrc":"config",".eslintrc":"config",".prettierrc":"config",".babelrc":"config","go.mod":"go","go.sum":"lock","cargo.lock":"lock","package-lock.json":"lock","yarn.lock":"lock","pnpm-lock.yaml":"lock","gemfile.lock":"lock","poetry.lock":"lock","composer.lock":"lock"},hr={js:"js",mjs:"js",cjs:"js",jsx:"js",ts:"ts",tsx:"ts",mts:"ts",cts:"ts",json:"json",jsonc:"json",json5:"json",yml:"yaml",yaml:"yaml",toml:"toml",xml:"xml",csv:"csv",tsv:"csv",html:"html",htm:"html",css:"css",scss:"css",sass:"css",less:"css",md:"markdown",markdown:"markdown",mdx:"markdown",txt:"text",rtf:"text",log:"text",png:"image",jpg:"image",jpeg:"image",gif:"image",webp:"image",bmp:"image",ico:"image",tiff:"image",svg:"svg",zip:"archive",tar:"archive",gz:"archive",tgz:"archive",bz2:"archive",xz:"archive","7z":"archive",rar:"archive",py:"python",pyi:"python",rb:"ruby",go:"go",rs:"rust",java:"java",c:"c",h:"c",cpp:"c",cc:"c",cxx:"c",hpp:"c",hh:"c",cs:"csharp",php:"php",sh:"shell",bash:"shell",zsh:"shell",fish:"shell",sql:"sql",graphql:"graphql",gql:"graphql",vue:"vue",svelte:"svelte",pdf:"pdf"},nt=new Set(["test","tests","spec","specs","__tests__","e2e","cypress"]),mr=/\.(test|spec)\.[^.]+$/;function it(e){let r=e.name.trim().toLowerCase(),n=e.path.toLowerCase();if(e.isDirectory)return pr[r]??"folder";let o=fr[r];if(o)return o;let i=n.split("/");if(i[0]===".github")return"ci";if(i.slice(0,-1).some(a=>nt.has(a))||mr.test(r)||e.parentFolder&&nt.has(e.parentFolder.toLowerCase()))return"test";let s=r.lastIndexOf(".");if(s>0){let a=r.slice(s+1),l=hr[a];if(l)return l}return"file"}var g="M5 1.5h4.5L13 5v8.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1z",B="M1.5 3a1 1 0 0 1 1-1H6l1.5 1.5h5.5a1 1 0 0 1 1 1V12.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z",gr="M1.5 3a1 1 0 0 1 1-1H6l1.5 1.5h5.5a1 1 0 0 1 1 1V7h-7a1.2 1.2 0 0 0-1.1.74L3.2 13.4a1 1 0 0 1-.95.68H2.5a1 1 0 0 1-1-1z",br="M3.6 12.9l1.9-4.4a.6.6 0 0 1 .55-.36h7.8a.55.55 0 0 1 .5.78l-1.75 4a1 1 0 0 1-.92.58H3.9a.35.35 0 0 1-.3-.6z",Re="M6 8h5v1.2H6zM6 10.4h4v1.2H6zM6 5.6h3v1.2H6z",yr=["M5.5 11.5l2-2.6 1.5 1.9 1.3-1.4 1.7 2.1z","M10 6.9a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"],vr="M6 7.2h4.4v1.2H6zM6 9.6h4.4v1.2H6zM6 12h2.6v1.2H6z",we={folder:{color:"#7b8794",fills:[B]},"folder-open":{color:"#7b8794",fills:[gr,br]},"folder-github":{color:"#8250df",fills:[B],dots:[[7.75,9,1.9]]},"folder-src":{color:"#3f9268",fills:[B]},"folder-test":{color:"#cd7434",fills:[B]},"folder-docs":{color:"#4c7fd0",fills:[B]},file:{color:"#7b8794",fills:[g]},js:{color:"#b5912f",fills:[g],strokes:["M6.2 8.2h1.4v3.1a1.1 1.1 0 0 1-1.1 1.1"],strokeWidth:1.1},ts:{color:"#3178c6",fills:[g],strokes:["M5.8 8.2h2.4M7 8.2v4M9.4 8.8c.9-.9 2.4-.5 2.4.6 0 1.3-2.3 1-2.3 2.3 0 1.1 1.6 1.5 2.5.6"],strokeWidth:1.1},json:{color:"#a2703a",fills:[g],dots:[[6.4,7,.9],[10,9.8,.9]]},yaml:{color:"#8a63c9",fills:[g],strokes:["M6 7l1.6 4L9.4 7M10.6 7v4"],strokeWidth:1.1},toml:{color:"#a2703a",fills:[g],strokes:["M5.8 7h4.8M8.2 7v5.2"],strokeWidth:1.1},xml:{color:"#6f9e4a",fills:[g],strokes:["M7 7L5 9.5 7 12M9.4 7l2 2.5-2 2.5"],strokeWidth:1.1},csv:{color:"#5f9e6e",fills:[g,"M5.8 7.6h1.4v1.2H5.8zM7.6 7.6h1.4v1.2H7.6zM9.4 7.6h1.4v1.2H9.4zM5.8 9.6h1.4v1.2H5.8zM7.6 9.6h1.4v1.2H7.6zM9.4 9.6h1.4v1.2H9.4z"]},html:{color:"#c1663a",fills:[g],strokes:["M7 7L5 9.5 7 12M9.4 7l2 2.5-2 2.5"],strokeWidth:1.1},css:{color:"#3d7fc4",fills:[g],strokes:["M10.4 7.2H7.6l-.2 1.6h2.4l-.3 2-1.5.4-1.4-.5"],strokeWidth:1.1},markdown:{color:"#5a7ea6",fills:[g],strokes:["M5.8 11V7.2l2 2.4 2-2.4V11"],strokeWidth:1.2},text:{color:"#7b8794",fills:[g,Re]},image:{color:"#458f9e",fills:[g,...yr]},svg:{color:"#a35fb0",fills:[g],strokes:["M6.2 7.4a1.1 1.1 0 1 0-.1 2.2c1.6.1 1.5 2.6-.1 2.5"],strokeWidth:1.1},archive:{color:"#a0813f",fills:[g,vr]},lock:{color:"#b58a3c",fills:["M3.5 7.2h9a1.5 1.5 0 0 1 1.5 1.5v4.8a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5V8.7a1.5 1.5 0 0 1 1.5-1.5z"],strokes:["M5.2 7V5.3a2.8 2.8 0 0 1 5.6 0V7"]},license:{color:"#4c8f6b",fills:[g,Re],dots:[[8.6,9.8,1.4]]},readme:{color:"#4c7fd0",fills:[g,Re]},git:{color:"#c14e4e",dots:[[4.3,3.8,1.8],[11.7,3.8,1.8],[4.3,12.2,1.8]],strokes:["M4.3 5.6v4.8M11.7 5.6v1.4c0 1.4-1.1 2.4-2.5 2.4H6.4"]},config:{color:"#7b8794",fills:[g],dots:[[8.2,9,1.5]]},dockerfile:{color:"#2f96c9",fills:["M2.5 8.4h2.2v2H2.5zM5.1 8.4h2.2v2H5.1zM7.7 8.4h2.2v2H7.7zM5.1 6h2.2v2H5.1zM7.7 6h2.2v2H7.7zM2 11h12.6c-.7 2.3-2.9 4-6.3 4-3.1 0-5.5-1.6-6.3-4z"]},makefile:{color:"#7a9e4a",fills:["M9.5 2.5l4 4-1.8 1.8-4-4zM6.6 5.4l4 4-6 6-4-4z"],strokes:["M8.6 7.4l-2 2"]},ci:{color:"#8250df",dots:[[8,8.6,2.2]],strokes:["M2.8 8a5.2 5.2 0 1 1 1.7 3.9M8 2.8V5"],strokeWidth:1.3},test:{color:"#cd7434",fills:["M6 2h4v1.2h-.7v2.4l2.6 5.6A1.8 1.8 0 0 1 10.3 14H5.7a1.8 1.8 0 0 1-1.6-2.8L6.7 5.6V3.2H6z"]},python:{color:"#3d77a8",fills:[g],strokes:["M7 7.4h2.4M6.6 10.6h3"],strokeWidth:1.2},ruby:{color:"#b34a5a",fills:[g,"M6 11l2-4.4L10 11z"]},go:{color:"#4595c8",fills:[g],strokes:["M6 8.4h2.6M10 8.4h.01"],strokeWidth:1.3},rust:{color:"#a8622f",fills:[g],dots:[[8.2,9,1.7]]},java:{color:"#b07d3f",fills:[g],strokes:["M6.4 7.2c1.2.8 2.8.8 4 0M6.4 9.2c1.2.8 2.8.8 4 0M6.4 11.2c1.2.8 2.8.8 4 0"],strokeWidth:1.1},c:{color:"#5a6fb5",fills:[g],strokes:["M10.2 7.6a2 2 0 1 0 0 2.8"],strokeWidth:1.2},csharp:{color:"#7a5fb0",fills:[g],strokes:["M6.6 8a1.7 1.7 0 1 0 0 2M9.6 7v4M11.4 7v4M9 8.6h2.9"],strokeWidth:1.1},php:{color:"#6b7cb5",fills:[g],strokes:["M6 11V7.2l1.8 2 1.8-2V11"],strokeWidth:1.2},shell:{color:"#4f946e",fills:[g],strokes:["M5.8 6.4l2.4 2.4-2.4 2.4M9.4 11.4h2.6"],strokeWidth:1.2},sql:{color:"#a8744a",fills:["M8 2.5c2.9 0 5 .9 5 2.1v6.8c0 1.2-2.1 2.1-5 2.1s-5-.9-5-2.1V4.6c0-1.2 2.1-2.1 5-2.1z","M3 4.6c0 1.2 2.1 2.1 5 2.1s5-.9 5-2.1"]},graphql:{color:"#c04a8a",dots:[[8,3.2,1.4],[4,10.4,1.4],[12,10.4,1.4]],strokes:["M8 4.6L5.2 9.4M8 4.6l2.8 4.8M5.4 10.4h5.2"],strokeWidth:1.1},vue:{color:"#3f9268",fills:[g,"M6 11l2.2-4.6L10.4 11H8.9l-.7-1.6-.7 1.6z"]},svelte:{color:"#bf5b52",fills:[g],strokes:["M10 6.6c-.9-1-2.4-.7-3.2.3-.5.7-.3 1.5.4 1.9l1.6.9c.7.4.9 1.2.4 1.9-.8 1-2.3 1.3-3.2.3"],strokeWidth:1.2},pdf:{color:"#bf4a4a",fills:[g,"M6 11.6c1.4-1.8 2-2.7 2.2-3.6.2-.9-.8-1-1-.2-.3 1 .6 2.9 2.6 3.8"]}};var le="http://www.w3.org/2000/svg",Er=1.3;function st(e,t=!1){let n=we[t&&e==="folder"?"folder-open":e]??we.file,o=document.createElementNS(le,"svg");o.setAttribute("viewBox","0 0 16 16"),o.setAttribute("width","14"),o.setAttribute("height","14"),o.setAttribute("aria-hidden","true"),o.setAttribute("focusable","false");for(let s of n.fills??[]){let a=document.createElementNS(le,"path");a.setAttribute("d",s),a.setAttribute("fill",n.color),o.append(a)}let i=n.strokeWidth??Er;for(let s of n.strokes??[]){let a=document.createElementNS(le,"path");a.setAttribute("d",s),a.setAttribute("fill","none"),a.setAttribute("stroke",n.color),a.setAttribute("stroke-width",String(i)),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),o.append(a)}for(let[s,a,l]of n.dots??[]){let c=document.createElementNS(le,"circle");c.setAttribute("cx",String(s)),c.setAttribute("cy",String(a)),c.setAttribute("r",String(l)),c.setAttribute("fill",n.color),o.append(c)}return o}var at=28,lt=22,dt=8,de=class{treeElement;spacer;callbacks;rows=[];rowHeight;rowPool=new Map;focusedIndex=-1;highlightedPath=null;folderStates=new Map;typeAheadBuffer="";typeAheadTimer=null;disposed=!1;constructor(t,r,n){this.callbacks=n,this.rowHeight=r.compactRows?lt:at,this.treeElement=d("div",{class:"tree",role:"tree","aria-label":"Repository files"}),this.spacer=d("div",{class:"tree-spacer"}),this.treeElement.append(this.spacer),t.append(this.treeElement),this.treeElement.addEventListener("scroll",()=>{this.renderWindow(),this.callbacks.onScroll(this.treeElement.scrollTop)}),this.treeElement.addEventListener("keydown",o=>this.onKeyDown(o)),this.treeElement.addEventListener("focusin",o=>{let i=o.target.dataset?.path;if(!i)return;let s=this.rows.findIndex(a=>a.node.path===i);s>=0&&(this.focusedIndex=s)})}setCompactRows(t){this.rowHeight=t?lt:at,this.setRows(this.rows,this.urlFor)}setRows(t,r){this.urlFor=r;let n=this.focusedIndex>=0?this.rows[this.focusedIndex]?.node.path??null:null;this.rows=t,this.focusedIndex=n?t.findIndex(o=>o.node.path===n):-1,this.spacer.style.height=`${t.length*this.rowHeight}px`,this.renderWindow()}urlFor=()=>"#";setFolderState(t,r){r===null?this.folderStates.delete(t):this.folderStates.set(t,r);let n=this.rows.findIndex(o=>o.node.path===t);n>=0&&this.updateRow(n)}getHighlightedPath(){return this.highlightedPath}getScrollTop(){return this.treeElement.scrollTop}setScrollTop(t){this.treeElement.scrollTop=t,this.renderWindow()}highlight(t){this.highlightedPath=t;for(let[r,n]of this.rowPool){let o=this.rows[r];o&&n.setAttribute("aria-selected",o.node.path===t?"true":"false")}}scrollToRow(t){let r=this.rows.findIndex(n=>n.node.path===t);r!==-1&&(this.ensureVisible(r),this.focusIndex(r))}reveal(t){this.scrollToRow(t),this.rowPool.get(this.rows.findIndex(n=>n.node.path===t))?.scrollIntoView({block:"nearest"})}focusTree(){this.focusIndex(this.focusedIndex>=0?this.focusedIndex:0)}ensureVisible(t){let r=t*this.rowHeight,n=r+this.rowHeight;r<this.treeElement.scrollTop?this.treeElement.scrollTop=r:n>this.treeElement.scrollTop+this.treeElement.clientHeight&&(this.treeElement.scrollTop=n-this.treeElement.clientHeight)}focusIndex(t){if(t<0||t>=this.rows.length)return;this.ensureVisible(t),this.renderWindow();let r=this.rowPool.get(t);r&&(this.setTabindex(t),r.focus()),this.focusedIndex=t}setTabindex(t){for(let[r,n]of this.rowPool)n.tabIndex=r===t?0:-1}iconTemplates=new Map;getIcon(t,r){let n=r&&t==="folder"?"folder-open":t,o=this.iconTemplates.get(n);return o||(o=st(n),this.iconTemplates.set(n,o)),o.cloneNode(!0)}renderWindow(){if(this.disposed)return;let t=this.treeElement.clientHeight||600,r=this.treeElement.scrollTop,n=Math.max(0,Math.floor(r/this.rowHeight)-dt),o=Math.min(this.rows.length,Math.ceil((r+t)/this.rowHeight)+dt);for(let[i,s]of this.rowPool)(i<n||i>=o)&&(s.remove(),this.rowPool.delete(i));for(let i=n;i<o;i++){if(this.rowPool.has(i)){this.updateRow(i);continue}let s=this.createRow(i);this.rowPool.set(i,s),this.spacer.append(s)}this.focusedIndex>=0&&this.focusedIndex>=n&&this.focusedIndex<o&&this.setTabindex(this.focusedIndex)}updateRow(t){let r=this.rowPool.get(t),n=this.rows[t];!r||!n||(r.style.top=`${t*this.rowHeight}px`,this.decorateRow(r,n))}createRow(t){let r=this.rows[t];if(!r)return document.createElement("a");let n=d("a",{style:`top:${t*this.rowHeight}px`,class:"tree-row",role:"treeitem",href:this.urlFor(r),"data-path":r.node.path}),o=d("span",{class:"row-toggle","aria-hidden":"true"}),i=d("span",{class:"row-icon","data-icon":""}),s=d("span",{class:"row-name"}),a=d("span",{class:"row-folder-state"});return n.append(d("span",{class:"row-indent",style:`width:${r.depth*14}px`}),o,i,s,a),n.addEventListener("click",l=>{if(r.node.kind!=="directory"){this.callbacks.onSelectionChange(r);return}l.preventDefault(),this.callbacks.onToggle(r)}),this.decorateRow(n,r),n}decorateRow(t,r){t.setAttribute("href",this.urlFor(r)),t.setAttribute("aria-level",String(r.level)),t.setAttribute("aria-setsize",String(r.setSize)),t.setAttribute("aria-posinset",String(r.posInSet)),r.hasChildren?t.setAttribute("aria-expanded",r.expanded?"true":"false"):t.removeAttribute("aria-expanded"),t.setAttribute("aria-selected",r.node.path===this.highlightedPath?"true":"false");let n=t.querySelector(".row-toggle");n.textContent=r.expanded?"\u25BE":r.hasChildren?"\u25B8":"";let o=t.querySelector(".row-icon"),i=it({name:r.node.name,path:r.node.path,isDirectory:r.node.kind==="directory"}),s=r.node.kind==="directory"&&r.expanded;o.replaceChildren(this.getIcon(i,s)),o.dataset.icon=i,o.dataset.kind=r.node.kind,o.dataset.expanded=r.expanded?"true":"false";let a=t.querySelector(".row-name");a.textContent=r.node.name;let l=t.querySelector(".row-folder-state"),c=this.folderStates.get(r.node.path);l.textContent=c==="loading"?"loading\u2026":c==="error"?"failed, retry with Enter":"",t.dataset.path=r.node.path,t.dataset.kind=r.node.kind,r.node.kind==="submodule"&&(a.textContent+=" (submodule)"),t.tabIndex=-1}onKeyDown(t){if(this.rows.length===0)return;let r=this.focusedIndex>=0?this.focusedIndex:0;switch(t.key){case"ArrowDown":t.preventDefault(),this.focusIndex(Math.min(this.rows.length-1,r+1));return;case"ArrowUp":t.preventDefault(),this.focusIndex(Math.max(0,r-1));return;case"ArrowRight":{t.preventDefault();let n=this.rows[r];n?.hasChildren&&!n.expanded?this.callbacks.onToggle(n):n?.hasChildren&&this.focusIndex(r+1);return}case"ArrowLeft":{t.preventDefault();let n=this.rows[r];if(n?.hasChildren&&n.expanded){this.callbacks.onToggle(n);return}let o=n?.node.path.includes("/")?n.node.path.slice(0,n.node.path.lastIndexOf("/")):"",i=this.rows.findIndex(s=>s.node.path===o);i>=0&&this.focusIndex(i);return}case"Home":t.preventDefault(),this.focusIndex(0);return;case"End":t.preventDefault(),this.focusIndex(this.rows.length-1);return;default:this.handleTypeAhead(t)}}handleTypeAhead(t){if(t.key.length!==1||t.ctrlKey||t.metaKey||t.altKey)return;this.typeAheadBuffer+=t.key.toLowerCase(),this.typeAheadTimer!==null&&clearTimeout(this.typeAheadTimer),this.typeAheadTimer=window.setTimeout(()=>{this.typeAheadBuffer=""},500);let r=this.rows.findIndex(n=>n.node.name.toLowerCase().startsWith(this.typeAheadBuffer));r>=0&&(t.preventDefault(),this.focusIndex(r))}dispose(){this.disposed=!0,this.typeAheadTimer!==null&&clearTimeout(this.typeAheadTimer),this.treeElement.remove(),this.rowPool.clear()}};var Y="treeUiState",ct=20;async function ut(e){return R?(await R.get(Y))?.[Y]?.[e]??null:null}async function ce(e,t){if(!R)return;let o={...(await R.get(Y))?.[Y]??{},[e]:{...t,updatedAt:Date.now()}},i=Object.keys(o);i.length>ct&&i.sort((s,a)=>(o[s]?.updatedAt??0)-(o[a]?.updatedAt??0)).slice(0,i.length-ct).forEach(s=>delete o[s]),await R.set({[Y]:o})}function mt(e,t){if(t===0)return!0;let r=e[t-1];return r==="/"||r==="."||r==="-"||r==="_"||r===" "}function pt(e,t){let r=e.length,n=0,o=-2,i=-1,s=-1;for(let a=0;a<e.length;a++){let l=t.indexOf(e.charAt(a),n);if(l===-1)return null;mt(t,l)&&(r+=10),l===0&&(r+=6),l===o+1&&(r+=12),o=l,i===-1&&(i=l),s=l,n=l+1}return r-=2*Math.max(0,s-i-e.length),r}function ft(e,t){let r=[],n=0;for(let o of e){let i=t.indexOf(o,n);if(i===-1)return null;let s=r[r.length-1];s&&s[1]===i?s[1]=i+1:r.push([i,i+1]),n=i+1}return r}function ht(e,t,r){let n=r;for(let[s,a]of e)mt(t,s)&&(n+=10),s===0&&(n+=6),a-s>1&&(n+=12*(a-s-1));let o=e[0]?.[0]??0,i=e[e.length-1]?.[1]??0;return n-=2*Math.max(0,i-o-r),n}function gt(e,t){let r=e.trim().toLowerCase();if(r.length===0)return null;let n=pt(r,t.lowerName);if(n!==null)return{score:100+n,field:"name"};let o=pt(r,t.lowerPath);return o!==null?{score:40+o,field:"path"}:null}function bt(e,t){let r=e.trim().toLowerCase();if(r.length===0)return null;let n=ft(r,t.lowerName);if(n)return{score:100+ht(n,t.lowerName,r.length),ranges:n,field:"name"};let o=ft(r,t.lowerPath);return o?{score:40+ht(o,t.lowerPath,r.length),ranges:o,field:"path"}:null}var xr=50,X=class{entries=new Map;exclude;constructor(t=()=>!1){this.exclude=t}rebuildFrom(t){this.entries.clear();let r=n=>{if(!(n.path.length>0&&this.exclude(n.path))&&(n.path.length>0&&this.insert(n.path),n.kind==="directory"))for(let o of n.children)r(o)};r(t)}insert(t){if(this.exclude(t)||this.entries.has(t))return;let r=t.slice(t.lastIndexOf("/")+1);this.entries.set(t,{path:t,name:r,lowerName:r.toLowerCase(),lowerPath:t.toLowerCase()})}get size(){return this.entries.size}search(t,r=xr){let n=t.trim().toLowerCase();if(n.length===0)return[];let o=[],i=Number.NEGATIVE_INFINITY;for(let a of this.entries.values()){let l=gt(n,a);if(l){if(o.length<r){o.push({score:l.score,candidate:a}),o.length===r&&(i=Math.min(...o.map(c=>c.score)));continue}if(l.score>i){let c=null,u=-1;for(let m=0;m<o.length;m++){let b=o[m];b&&(c===null||b.score<c.score)&&(c=b,u=m)}c&&u>=0&&(o[u]={score:l.score,candidate:a},i=Math.min(...o.map(m=>m.score)))}}}let s=[];for(let{candidate:a}of o){let l=bt(n,a);l&&s.push({path:a.path,name:a.name,score:l.score,ranges:l.ranges,text:l.field==="name"?a.name:a.path})}return s.sort((a,l)=>l.score-a.score||a.path.length-l.path.length||(a.path<l.path?-1:1)),s.slice(0,r)}};var U=class{constructor(t,r,n,o="search-results"){this.callbacks=n;this.listElement=d("div",{class:"search-results",role:"listbox","aria-label":r,"data-testid":o}),t.append(this.listElement)}listElement;results=[];selected=-1;get current(){return this.results[this.selected]??null}setResults(t){this.results=t,this.selected=t.length>0?0:-1,this.listElement.textContent="",t.forEach((r,n)=>{let o=d("a",{class:"search-row",role:"option",href:"#","data-path":r.path});o.append(...Sr(r.text,r.ranges)),o.setAttribute("aria-selected",n===this.selected?"true":"false"),o.addEventListener("click",i=>{i.preventDefault(),this.select(n),this.callbacks.onActivate(r)}),this.listElement.append(o)}),this.listElement.append(t.length===0?d("div",{class:"search-empty",role:"status"},["No matches in loaded folders"]):d("span"))}clear(){this.results=[],this.selected=-1,this.listElement.textContent=""}move(t){if(this.results.length===0)return;let r=Math.min(this.results.length-1,Math.max(0,this.selected+t));this.select(r)}activateCurrent(){let t=this.current;t&&this.callbacks.onActivate(t)}select(t){this.selected=t;for(let[r,n]of this.listElement.querySelectorAll(".search-row").entries())n.setAttribute("aria-selected",r===t?"true":"false"),n.classList.toggle("selected",r===t);this.listElement.querySelector(".search-row.selected")?.scrollIntoView({block:"nearest"})}};function Sr(e,t){let r=[],n=0;for(let[o,i]of t){o>n&&r.push(document.createTextNode(e.slice(n,o)));let s=document.createElement("mark");s.textContent=e.slice(o,i),r.push(s),n=i}return n<e.length&&r.push(document.createTextNode(e.slice(n))),r}var ue=class{constructor(t,r){this.callbacks=r;this.overlay=d("div",{class:"search-palette",role:"dialog","aria-label":"Search files","data-testid":"search-palette"}),this.input=d("input",{type:"text",class:"search-palette-input",placeholder:"Search loaded files\u2026","aria-label":"Search files","data-testid":"palette-input"}),this.coverage=d("div",{class:"search-coverage",role:"status"});let n=d("div",{class:"search-palette-list"});this.overlay.append(this.input,this.coverage,n),this.overlay.style.display="none",t.append(this.overlay),this.list=new U(n,"Palette results",{onActivate:o=>{this.close(),this.callbacks.onActivate(o)}},"palette-results"),this.input.addEventListener("input",()=>this.runQuery()),this.input.addEventListener("keydown",o=>{o.key==="ArrowDown"?(o.preventDefault(),this.list.move(1)):o.key==="ArrowUp"?(o.preventDefault(),this.list.move(-1)):o.key==="Enter"?(o.preventDefault(),this.list.activateCurrent()):o.key==="Escape"&&(o.preventDefault(),this.close())})}overlay;input;coverage;list;previousFocus=null;open_=!1;get isOpen(){return this.open_}open(t){if(this.open_)return;this.open_=!0;let r=this.overlay.getRootNode();this.previousFocus=r instanceof ShadowRoot?r.activeElement:document.activeElement,this.coverage.textContent=t,this.overlay.style.display="",this.input.value="",this.list.clear(),this.input.focus()}close(){if(!this.open_)return;this.open_=!1,this.overlay.style.display="none",this.list.clear();let t=this.previousFocus;this.previousFocus=null,t instanceof HTMLElement&&t.focus()}runQuery(){this.list.setResults(this.callbacks.onQuery(this.input.value))}};var p=null,yt=null,pe=null,q=null,fe=new Set;function ke(e){for(let t of fe)t(e);fe.clear()}function T(e){return q?Promise.resolve(q):new Promise(t=>{let r=()=>{fe.delete(n),t(null)},n=o=>{e.removeEventListener("abort",r),t(o)};e.addEventListener("abort",r,{once:!0}),fe.add(n)})}function Et(e,t){if(t.push(e.path),e.kind==="directory")for(let r of e.children)Et(r,t)}function xt(e){let t=0,r=n=>{if(n.kind==="directory"){t+=1;for(let o of n.children)r(o)}};return r(e),t}function St(e,t){let r=e.ref.name;return t.kind==="directory"?xe(e.identity,r,t.path):t.kind==="submodule"?rt(t.url??"",xe(e.identity,r,t.path)):N(e.identity,r,t.path)}function M(e){if(e.renderer.setRows(Xe(e.root,{showDotFiles:!0,expanded:e.expanded,hideGenerated:e.hideGenerated}),t=>St(e,t.node)),e.hiddenNotice){let t=e.hideGenerated?Be(e.root):0;e.hiddenNotice.textContent=t>0?`${t} generated paths hidden`:""}}async function Rr(e,t){let r=t.node;if(r.kind!=="directory")return;e.renderer.setFolderState(r.path,"loading");let n=await w({type:"GET_DIRECTORY_TREE",host:e.identity.host,owner:e.identity.owner,repo:e.identity.repo,ref:e.ref,treeSha:r.treeSha??""});if(e.signal.aborted)return;if(!n.ok){e.renderer.setFolderState(r.path,"error"),S()?.announce("Folder failed to load");return}Qe(e.root,r.path,n.value.entries,n.value.mode==="lazy"),e.expanded.add(r.path),e.renderer.setFolderState(r.path,null);let o=ae(e.root,r.path);if(o&&o.kind==="directory"&&e.searchIndex){let i=[];Et(o,i);for(let s of i)e.searchIndex.insert(s);e.folderCount=xt(e.root)}M(e)}function Te(e){ce(e.uiStateKey,{expanded:[...e.expanded],scrollTop:e.renderer.getScrollTop()})}function wr(e,t){if(t.node.kind==="directory"){if(t.expanded){e.expanded.delete(t.node.path),M(e),Te(e);return}if(t.node.lazy){e.expanded.add(t.node.path),M(e),Te(e),Rr(e,t);return}e.expanded.add(t.node.path),M(e),Te(e)}}function vt(e,t){let r=ae(e.root,t.path),n=r?St(e,r):N(e.identity,e.ref.name,t.path);window.location.href=n}function Tr(e,t,r){let n=t.split("/");for(let o=1;o<n.length;o++)e.expanded.add(n.slice(0,o).join("/"));M(e),e.renderer.reveal(t),r&&S()?.announce("Current file revealed")}async function kr(e){let t=await H();if(e.signal.aborted)return;let r=await A();if(e.signal.aborted)return;t.setState("loading","Loading repository tree\u2026");let n=await w({type:"GET_REPOSITORY_TREE",host:e.route.identity.host,owner:e.route.identity.owner,repo:e.route.identity.repo,refText:e.route.refText});if(e.signal.aborted)return;if(!n.ok){ke(null),t.setState("error",`Couldn't load the tree (${n.error.message}).`,()=>{t.setState("loading","Loading repository tree\u2026")});return}let o=n.value,i=Ye(o.entries),s=o.mode==="lazy";s&&Ze(i,new Set),t.contentRoot.textContent="";let a=d("div",{class:"tree-container"}),l=d("div",{class:"toolbar"});t.contentRoot.append(l,a);let c=`${e.route.identity.host}/${e.route.identity.owner}/${e.route.identity.repo}@${o.ref.name}`,u=await ut(c);if(e.signal.aborted)return;let m=new de(a,{compactRows:r.compactRows},{onToggle:h=>{p&&wr(p,h)},onSelectionChange:()=>{},onScroll:h=>{p&&ce(p.uiStateKey,{expanded:[...p.expanded],scrollTop:h})}});p={identity:e.route.identity,ref:o.ref,refText:e.route.refText,root:i,lazyMode:s,expanded:new Set(u?.expanded??[]),renderer:m,uiStateKey:c,signal:e.signal,searchIndex:null,folderCount:0,hideGenerated:r.hideGeneratedPaths,hiddenNotice:null};let b=d("div",{class:"hidden-notice",role:"status","data-testid":"generated-hidden-notice"}),_=new X(r.hideGeneratedPaths?G:void 0);_.rebuildFrom(i);let he=xt(i);p.searchIndex=_,p.folderCount=he;let x=d("input",{type:"search",class:"search-input",placeholder:"Search loaded files\u2026","aria-label":"Search loaded files","data-testid":"tree-search"}),I=d("div",{class:"search-area"});I.style.display="none";let k=d("div",{class:"search-coverage",role:"status"}),L=new U(I,"Search results",{onActivate:h=>{p&&vt(p,h)}});I.append(k),t.contentRoot.append(b,x,I),p.hiddenNotice=b;let K=()=>{I.style.display="none",a.style.display="",L.clear()},Z=()=>{if(!p)return;let h=x.value;if(h.trim().length===0){K();return}a.style.display="none",I.style.display="",k.textContent=o.mode==="lazy"?`Searching ${p.folderCount} loaded folders, not the whole repository.`:"",L.setResults(p.searchIndex?.search(h)??[])};x.addEventListener("input",Z),x.addEventListener("keydown",h=>{h.key==="ArrowDown"?(h.preventDefault(),L.move(1)):h.key==="ArrowUp"?(h.preventDefault(),L.move(-1)):h.key==="Enter"?(h.preventDefault(),L.activateCurrent()):h.key==="Escape"&&(h.preventDefault(),x.value="",K(),p?.renderer.focusTree())});let F=new ue(t.contentRoot,{onActivate:h=>{p&&vt(p,h)},onQuery:h=>p?.searchIndex?.search(h)??[]});pe?.(),pe=O(r.keyboardShortcuts.openSearch,()=>{p&&F.open(o.mode==="lazy"?`Searching ${p.folderCount} loaded folders, not the whole repository.`:"Searching loaded files.")}),M(p),u?.scrollTop&&m.setScrollTop(u.scrollTop),t.setIndicators({lazy:s}),s?t.setState("partial","Large repository: folders load on expand; search covers loaded folders only."):t.setState("ready"),t.announce(s?"Tree loaded in lazy mode":"Tree loaded");let D=e.route.kind==="blob"&&e.route.refText?ot(e.route.refText,o.ref.name):null;D&&m.highlight(D),q={identity:e.route.identity,ref:o.ref,filePath:D,toolbar:l,reveal:(h,W)=>{p&&Tr(p,h,W)},highlightedPath:()=>m.getHighlightedPath()},ke(q),yt||(yt=ie(h=>{p?.renderer.setCompactRows(h.compactRows),p&&p.hideGenerated!==h.hideGeneratedPaths&&(p.hideGenerated=h.hideGeneratedPaths,p.searchIndex=new X(h.hideGeneratedPaths?G:void 0),p.searchIndex.rebuildFrom(p.root),M(p))}))}var Rt={id:"tree-view",isApplicable(e){return e.kind==="repo-root"||e.kind==="tree"||e.kind==="blob"},mount(e){kr(e),e.signal.addEventListener("abort",()=>{pe?.(),pe=null,q&&(q=null,ke(null)),p&&p.signal===e.signal&&(ce(p.uiStateKey,{expanded:[...p.expanded],scrollTop:p.renderer.getScrollTop()}),p.renderer.dispose(),p=null)})}};function wt(e){return e.slice(e.lastIndexOf("/")+1)}function Cr(e,t){return e.kind!==t.kind?e.kind==="directory"?-1:1:e.name<t.name?-1:e.name>t.name?1:0}function Tt(e){let t={kind:"directory",path:"",name:"",children:[],additions:0,deletions:0,fileCount:0},r=o=>{if(o==="")return t;let i=t.children.find(c=>c.kind==="directory"&&c.path===o);if(i&&i.kind==="directory")return i;let s=o.lastIndexOf("/"),a=r(s===-1?"":o.slice(0,s)),l={kind:"directory",path:o,name:wt(o),children:[],additions:0,deletions:0,fileCount:0};return a.children.push(l),l};for(let o of e){let i=o.path.lastIndexOf("/");r(i===-1?"":o.path.slice(0,i)).children.push({kind:"file",path:o.path,name:wt(o.path),status:o.status,additions:o.additions,deletions:o.deletions,previousPath:o.previousPath??null})}let n=o=>{for(let i of o.children)i.kind==="directory"?(n(i),o.additions+=i.additions,o.deletions+=i.deletions,o.fileCount+=i.fileCount):(o.additions+=i.additions,o.deletions+=i.deletions,o.fileCount+=1);o.children.sort(Cr)};return n(t),{root:t,totals:{files:t.fileCount,additions:t.additions,deletions:t.deletions}}}var Ar=3e3;function kt(e,t){return[d("span",{class:"pr-additions"},[`+${e}`]),d("span",{class:"pr-deletions"},[`\u2212${t}`])]}function Ct(e,t,r,n,o,i){if(e.kind==="directory"){let c=d("div",{class:"pr-children",role:"group"});for(let b of e.children)Ct(b,t+1,r,n,o,c);let u=d("div",{class:"pr-row pr-dir",role:"treeitem","aria-expanded":"true","aria-level":String(t+1),"data-path":e.path,tabindex:"0"},[d("span",{class:"row-toggle","aria-hidden":"true"},["\u25BE"]),d("span",{class:"pr-name"},[e.name]),d("span",{class:"pr-count"},[`${e.fileCount} files`]),...kt(e.additions,e.deletions)]),m=()=>{let b=u.getAttribute("aria-expanded")==="true";u.setAttribute("aria-expanded",b?"false":"true"),c.style.display=b?"none":""};u.addEventListener("click",m),u.addEventListener("keydown",b=>{(b.key==="Enter"||b.key===" ")&&(b.preventDefault(),m())}),i.append(u,c);return}let s=d("a",{class:"pr-row pr-file",role:"treeitem","aria-level":String(t+1),"data-path":e.path,"data-status":e.status,href:o});ze(r,n,e.path).then(c=>{s.setAttribute("href",c)}).catch(()=>{});let a=d("span",{class:"pr-name"},[e.name]),l=d("span",{class:"pr-status","data-status":e.status},[e.status]);s.append(l,a),e.previousPath&&s.append(d("span",{class:"pr-previous"},[`from ${e.previousPath}`])),s.append(...kt(e.additions,e.deletions)),i.append(s)}async function Ir(e){let t=await H();if(e.signal.aborted)return;let r=e.route;if(r.kind!=="pull-request")return;let n=r.pullNumber;if(n===null)return;let o=r.identity,i=async()=>{t.setState("loading","Loading changed files\u2026");let s=await w({type:"GET_PULL_REQUEST_FILES",host:o.host,owner:o.owner,repo:o.repo,pullNumber:n});if(e.signal.aborted)return;if(!s.ok){t.setState("error",`Couldn't load changed files (${s.error.message}).`,()=>{i()});return}let a=s.value.files,l=Tt(a),c=ge(o,n);t.contentRoot.textContent="";let u=d("div",{class:"pr-header"});u.append(d("span",{class:"pr-totals",role:"status"},[`${l.totals.files} files, +${l.totals.additions} \u2212${l.totals.deletions}`]),d("button",{type:"button","data-testid":"pr-refresh",onclick:()=>void i()},["Refresh"]));let m=d("div",{class:"pr-list",role:"tree","aria-label":"Changed files"});t.contentRoot.append(u,m),s.value.truncated&&t.contentRoot.append(d("div",{class:"pr-notice",role:"status"},[`Showing the first ${Ar} changed files; this pull request has more.`]));for(let b of l.root.children)Ct(b,1,o,n,c,m);t.setIndicators({lazy:!1}),t.setState("ready"),t.announce(`${l.totals.files} changed files loaded${s.value.truncated?" (partial)":""}`)};await i()}var At={id:"pr-files",isApplicable(e){return e.kind==="pull-request"},mount(e){Ir(e),e.signal.addEventListener("abort",()=>{if(S()){let t=S()?.contentRoot;t&&(t.textContent="")}})}};async function Fr(e){let t=await T(e.signal);if(!t)return;let r=await H();if(!r||e.signal.aborted)return;let n=await A();if(e.signal.aborted)return;t.toolbar.append(d("button",{type:"button","data-testid":"reveal-current-file",onclick:()=>{let i=t.highlightedPath();i&&t.reveal(i,!0)}},["Reveal current file"])),n.autoRevealCurrentFile&&t.filePath&&t.reveal(t.filePath,!1);let o=O(n.keyboardShortcuts.revealCurrentFile,()=>{let i=t.highlightedPath();i?t.reveal(i,!0):r.announce("No file is selected in the tree")});e.signal.addEventListener("abort",o,{once:!0})}var It={id:"reveal-current-file",isApplicable(e){return e.kind==="blob"},mount(e){Fr(e)}};async function _r(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}async function Lr(e){let t=await T(e.signal);if(!t||!t.filePath)return;let r=t.filePath,n=d("button",{type:"button","data-testid":"copy-path",onclick:()=>{(async()=>{let o=await _r(r);S()?.announce(o?`Copied path ${r}`:"Couldn't copy the path")})()}},["Copy path"]);t.toolbar.append(n),e.signal.aborted&&n.remove()}var Ft={id:"copy-path",isApplicable(e){return e.kind==="blob"},mount(e){Lr(e)}};async function Pr(e){let t=await T(e.signal);if(!t||!t.filePath)return;let r=t.ref.commitSha;if(!r)return;let n=N(t.identity,r,t.filePath),o=d("button",{type:"button","data-testid":"copy-permalink",onclick:()=>{(async()=>{try{await navigator.clipboard.writeText(n),S()?.announce("Copied commit-pinned permalink")}catch{S()?.announce("Couldn't copy the permalink")}})()}},["Copy permalink"]);t.toolbar.append(o),e.signal.aborted&&o.remove()}var _t={id:"copy-permalink",isApplicable(e){return e.kind==="blob"},mount(e){Pr(e)}};async function Nr(e){let t=await T(e.signal);if(!t||!t.filePath)return;let{identity:r,filePath:n}=t,o=t.ref.name,i=(a,l)=>d("a",{href:l,target:"_blank",rel:"noreferrer noopener","data-testid":`open-${a}`},[a.charAt(0).toUpperCase()+a.slice(1)]),s=d("span",{class:"file-links"});s.append(i("raw",Je(r,o,n)),i("blame",et(r,o,n)),i("history",tt(r,o,n))),t.toolbar.append(s),e.signal.aborted&&s.remove()}var Lt={id:"raw-blame-history",isApplicable(e){return e.kind==="blob"},mount(e){Nr(e)}};var Q="recentFiles";function Pt(e,t,r){return`${e}/${t}/${r}`}function Ce(e){return Array.isArray(e)&&e.every(t=>typeof t=="object"&&t!==null&&typeof t.path=="string"&&typeof t.at=="number")}async function Nt(e,t){let o=(await e.get(Q))?.[Q]?.[t];return Ce(o)?o:[]}async function Mt(e,t,r,n=Date.now()){let o=(await e.get(Q))?.[Q],i=o&&typeof o=="object"?{...o}:{},s=Ce(i[t])?i[t]:[],a=[{path:r,at:n},...s.filter(c=>c.path!==r)].slice(0,10);i[t]=a;let l=Object.keys(i);if(l.length>20){let c=l.map(u=>{let m=Ce(i[u])?i[u]:[];return{key:u,newest:m[0]?.at??0}}).sort((u,m)=>m.newest-u.newest);for(let u of c.slice(20))delete i[u.key]}return await e.set({[Q]:i}),a}function Dt(){return typeof chrome>"u"||!chrome.storage?.local?null:{get:e=>chrome.storage.local.get(e),set:e=>chrome.storage.local.set(e)}}var Mr=10;function Dr(e,t,r,n){if(e.replaceChildren(),t.length===0)return;let o=d("div",{class:"recent-heading"},["Recent files"]),i=d("ul",{class:"recent-list","data-testid":"recent-files"});i.setAttribute("aria-label","Recently viewed files");for(let s of t.slice(0,Mr)){let a=d("li",{}),l=d("a",{href:N(n,r,s.path),"data-path":s.path},[s.path]);a.append(l),i.append(a)}e.append(o,i)}async function zr(e){let t=await A();if(e.signal.aborted||!t.recentFilesEnabled)return;let r=Dt();if(!r)return;let{identity:n}=e.route,o=Pt(n.host,n.owner,n.repo),i=await T(e.signal);if(!i)return;i.filePath&&await Mt(r,o,i.filePath);let s=await Nt(r,o);if(e.signal.aborted)return;let a=d("div",{class:"recent-files"});Dr(a,s,i.ref.name,n),S()?.contentRoot.append(a),e.signal.aborted&&a.remove()}var zt={id:"recent-files",isApplicable(e){return e.kind==="repo-root"||e.kind==="tree"||e.kind==="blob"},mount(e){zr(e)}};async function Or(){let e=new re;e.register(Ve),e.register(Rt),e.register(It),e.register(Ft),e.register(_t),e.register(Lt),e.register(zt),e.register(At),e.register(Hr);let t=new oe(e),r=0;t.onRouteChange(n=>{r+=1,document.documentElement.dataset.repoNavigatorRoute=n.routeKey,document.documentElement.dataset.repoNavigatorMounts=String(r)}),t.start(),window.addEventListener("pagehide",()=>t.dispose(),{once:!0})}var Hr={id:"fixture-tree-status",isApplicable(e){return e.kind==="repo-root"||e.kind==="tree"||e.kind==="blob"},mount(e){Gr(e)}};async function Gr(e){let[t,r]=ee().split("/");if(!t||!r||t==="unknown")return;let n=De(),o=await w({type:"GET_REPOSITORY_TREE",host:"github.com",owner:t,repo:r,refText:n&&n!=="unknown"?n:null});if(!e.signal.aborted){if(!o.ok&&Ur(o.error.message)){qr();return}document.documentElement.dataset.repoNavigatorTree=o.ok?`ok:${o.value.entries.length}`:`error-${o.error.code}`}}function Ur(e){return e.includes("Extension context invalidated")||e.includes("receiving end does not exist")||e.includes("message port closed")}function qr(){let e=document.documentElement;delete e.dataset.repoNavigatorRoute,delete e.dataset.repoNavigatorTree,document.querySelectorAll('[data-repo-navigator-ui="sidebar"]').forEach(t=>t.remove())}var Ae=document.documentElement;Ae instanceof HTMLElement&&!Ae.dataset.repoNavigatorContentScript&&(Ae.dataset.repoNavigatorContentScript="loaded",Or());
