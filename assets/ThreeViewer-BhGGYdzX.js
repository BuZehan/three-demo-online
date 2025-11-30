import{d as B,C as m,j as I,P as W,e as j,f as N,A as Y,n as X,O as G,o as q,p as Z,q as K,T as $,l as f,r as J,s as Q,t as ee,D as te,u as ie,m as O,v as P,S as U,w as z,x as w,y as se,B as ne,M as H,V as re}from"./OrbitControls-BBqFK21F.js";import{a as le,L as oe,b as ae,c as he,d as F,l as de,e as ce}from"./index-DACjZyDc.js";import{_ as ue,r as pe,g as me,i as ge,c as fe,o as ve}from"./index-DZ8JdxR7.js";class g{constructor(e,t,i,n,s="div"){this.parent=e,this.object=t,this.property=i,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(s),this.domElement.classList.add("lil-controller"),this.domElement.classList.add(n),this.$name=document.createElement("div"),this.$name.classList.add("lil-name"),g.nextNameID=g.nextNameID||0,this.$name.id=`lil-gui-name-${++g.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("lil-widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",l=>l.stopPropagation()),this.domElement.addEventListener("keyup",l=>l.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(i)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("lil-disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class we extends g{constructor(e,t,i){super(e,t,i,"lil-boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function L(r){let e,t;return(e=r.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=r.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=r.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}const be={isPrimitive:!0,match:r=>typeof r=="string",fromHexString:L,toHexString:L},_={isPrimitive:!0,match:r=>typeof r=="number",fromHexString:r=>parseInt(r.substring(1),16),toHexString:r=>"#"+r.toString(16).padStart(6,0)},xe={isPrimitive:!1,match:r=>Array.isArray(r)||ArrayBuffer.isView(r),fromHexString(r,e,t=1){const i=_.fromHexString(r);e[0]=(i>>16&255)/255*t,e[1]=(i>>8&255)/255*t,e[2]=(i&255)/255*t},toHexString([r,e,t],i=1){i=255/i;const n=r*i<<16^e*i<<8^t*i<<0;return _.toHexString(n)}},_e={isPrimitive:!1,match:r=>Object(r)===r,fromHexString(r,e,t=1){const i=_.fromHexString(r);e.r=(i>>16&255)/255*t,e.g=(i>>8&255)/255*t,e.b=(i&255)/255*t},toHexString({r,g:e,b:t},i=1){i=255/i;const n=r*i<<16^e*i<<8^t*i<<0;return _.toHexString(n)}},ye=[be,_,xe,_e];function Ce(r){return ye.find(e=>e.match(r))}class $e extends g{constructor(e,t,i,n){super(e,t,i,"lil-color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=Ce(this.initialValue),this._rgbScale=n,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const s=L(this.$text.value);s&&this._setValueFromHexString(s)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class S extends g{constructor(e,t,i){super(e,t,i,"lil-function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",n=>{n.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class Ee extends g{constructor(e,t,i,n,s,l){super(e,t,i,"lil-number"),this._initInput(),this.min(n),this.max(s);const a=l!==void 0;this.step(a?l:this._getImplicitStep(),a),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=()=>{let o=parseFloat(this.$input.value);isNaN(o)||(this._stepExplicit&&(o=this._snap(o)),this.setValue(this._clamp(o)))},i=o=>{const u=parseFloat(this.$input.value);isNaN(u)||(this._snapClampSetValue(u+o),this.$input.value=this.getValue())},n=o=>{o.key==="Enter"&&this.$input.blur(),o.code==="ArrowUp"&&(o.preventDefault(),i(this._step*this._arrowKeyMultiplier(o))),o.code==="ArrowDown"&&(o.preventDefault(),i(this._step*this._arrowKeyMultiplier(o)*-1))},s=o=>{this._inputFocused&&(o.preventDefault(),i(this._step*this._normalizeMouseWheel(o)))};let l=!1,a,c,d,v,p;const b=5,E=o=>{a=o.clientX,c=d=o.clientY,l=!0,v=this.getValue(),p=0,window.addEventListener("mousemove",y),window.addEventListener("mouseup",x)},y=o=>{if(l){const u=o.clientX-a,C=o.clientY-c;Math.abs(C)>b?(o.preventDefault(),this.$input.blur(),l=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(u)>b&&x()}if(!l){const u=o.clientY-d;p-=u*this._step*this._arrowKeyMultiplier(o),v+p>this._max?p=this._max-v:v+p<this._min&&(p=this._min-v),this._snapClampSetValue(v+p)}d=o.clientY},x=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",y),window.removeEventListener("mouseup",x)},M=()=>{this._inputFocused=!0},h=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",n),this.$input.addEventListener("wheel",s,{passive:!1}),this.$input.addEventListener("mousedown",E),this.$input.addEventListener("focus",M),this.$input.addEventListener("blur",h)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("lil-slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("lil-fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("lil-has-slider");const e=(h,o,u,C,R)=>(h-o)/(u-o)*(R-C)+C,t=h=>{const o=this.$slider.getBoundingClientRect();let u=e(h,o.left,o.right,this._min,this._max);this._snapClampSetValue(u)},i=h=>{this._setDraggingStyle(!0),t(h.clientX),window.addEventListener("mousemove",n),window.addEventListener("mouseup",s)},n=h=>{t(h.clientX)},s=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",n),window.removeEventListener("mouseup",s)};let l=!1,a,c;const d=h=>{h.preventDefault(),this._setDraggingStyle(!0),t(h.touches[0].clientX),l=!1},v=h=>{h.touches.length>1||(this._hasScrollBar?(a=h.touches[0].clientX,c=h.touches[0].clientY,l=!0):d(h),window.addEventListener("touchmove",p,{passive:!1}),window.addEventListener("touchend",b))},p=h=>{if(l){const o=h.touches[0].clientX-a,u=h.touches[0].clientY-c;Math.abs(o)>Math.abs(u)?d(h):(window.removeEventListener("touchmove",p),window.removeEventListener("touchend",b))}else h.preventDefault(),t(h.touches[0].clientX)},b=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",p),window.removeEventListener("touchend",b)},E=this._callOnFinishChange.bind(this),y=400;let x;const M=h=>{if(Math.abs(h.deltaX)<Math.abs(h.deltaY)&&this._hasScrollBar)return;h.preventDefault();const u=this._normalizeMouseWheel(h)*this._step;this._snapClampSetValue(this.getValue()+u),this.$input.value=this.getValue(),clearTimeout(x),x=setTimeout(E,y)};this.$slider.addEventListener("mousedown",i),this.$slider.addEventListener("touchstart",v,{passive:!1}),this.$slider.addEventListener("wheel",M,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("lil-active",e),document.body.classList.toggle("lil-dragging",e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:i}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,i=-e.wheelDelta/120,i*=this._stepExplicit?1:10),t+-i}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class Me extends g{constructor(e,t,i,n){super(e,t,i,"lil-option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("lil-focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("lil-focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(n)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{const i=document.createElement("option");i.textContent=t,this.$select.appendChild(i)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}}class Se extends g{constructor(e,t,i){super(e,t,i,"lil-string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",n=>{n.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var Ae=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function Le(r){const e=document.createElement("style");e.innerHTML=r;const t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}let D=!1;class k{constructor({parent:e,autoPlace:t=e===void 0,container:i,width:n,title:s="Controls",closeFolders:l=!1,injectStyles:a=!0,touchStyles:c=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("lil-title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("lil-children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("lil-root"),c&&this.domElement.classList.add("lil-allow-touch-styles"),!D&&a&&(Le(Ae),D=!0),i?i.appendChild(this.domElement):t&&(this.domElement.classList.add("lil-auto-place","autoPlace"),document.body.appendChild(this.domElement)),n&&this.domElement.style.setProperty("--width",n+"px"),this._closeFolders=l}add(e,t,i,n,s){if(Object(i)===i)return new Me(this,e,t,i);const l=e[t];switch(typeof l){case"number":return new Ee(this,e,t,i,n,s);case"boolean":return new we(this,e,t);case"string":return new Se(this,e,t);case"function":return new S(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,l)}addColor(e,t,i=1){return new $e(this,e,t,i)}addFolder(e){const t=new k({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(i=>{i instanceof S||i._name in e.controllers&&i.load(e.controllers[i._name])}),t&&e.folders&&this.folders.forEach(i=>{i._title in e.folders&&i.load(e.folders[i._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(i=>{if(!(i instanceof S)){if(i._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${i._name}"`);t.controllers[i._name]=i.save()}}),e&&this.folders.forEach(i=>{if(i._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${i._title}"`);t.folders[i._title]=i.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("lil-closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("lil-transition");const i=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("lil-transition"),this.$children.removeEventListener("transitionend",i))};this.$children.addEventListener("transitionend",i);const n=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("lil-closed",!e),requestAnimationFrame(()=>{this.$children.style.height=n+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(i=>i.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}class ke{constructor(){this.scene=new B,this.scene.background=new m(0)}_initLights(){const e=new I(16777215,1);this.scene.add(e)}add(e){this.scene.add(e)}remove(e){this.scene.remove(e)}}class Fe{constructor(e){const t=e.clientWidth/e.clientHeight;this.camera=new W(60,t,.1,5e3),this.camera.position.set(10,20,10),this.camera.lookAt(0,0,0)}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}}class De{constructor(e){this.renderer=new j({powerPreference:"high-performance",logarithmicDepthBuffer:!0,alpha:!0}),this.renderer.setSize(e.clientWidth,e.clientHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.outputEncoding=void 0,this.renderer.outputColorSpace=N,this.renderer.toneMapping=Y,this.renderer.shadowMap.type=X,this.renderer.physicallyCorrectLights=!0,this.renderer.toneMappingExposure=1,e.appendChild(this.renderer.domElement)}render(e,t){this.renderer.render(e,t)}resize(e,t){this.renderer.setSize(e,t)}}class Te{constructor(e,t,i){this.controls=new G(e,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.05,this.controls.minDistance=0,this.controls.maxDistance=3,this.controls.autoRotate=!1,this.controls.autoRotateSpeed=.1,this.gui=i,this.gui.add(this.controls,"autoRotate").name("自动旋转")}update(){this.controls.update()}}class Ve{constructor(e){this.listener=new q,e.add(this.listener),this.sounds={},this.activeSounds=new Map,this.audioBasePath="/audio/"}play(e,t=e,i={}){if(!e){console.warn("MusicPlayer: 未提供音乐名称");return}const n=this.audioBasePath+e;if(this.activeSounds.has(t)&&this.stop(t),this.sounds[e]){const a=this.sounds[e].clone();this._setupSound(a,i),a.play(),this.activeSounds.set(t,a),console.log(`🎵 轨道 [${t}] 正在播放: ${e}`);return}const s=new Z(this.listener);new K().load(n,a=>{s.setBuffer(a),this.sounds[e]=s;const c=s.clone();this._setupSound(c,i),c.play(),this.activeSounds.set(t,c),console.log(`🎵 轨道 [${t}] 加载并播放: ${e}`)},void 0,a=>{console.error(`❌ 加载音乐失败: ${n}`,a)})}_setupSound(e,t){e.setLoop(t.loop!==void 0?t.loop:!1),e.setVolume(t.volume!==void 0?t.volume:.5),t.offset!==void 0&&e.setPlaybackRate(t.offset)}pause(e){if(e){const t=this.activeSounds.get(e);t&&t.isPlaying&&(t.pause(),console.log(`⏸️ 轨道 [${e}] 已暂停`))}else for(let[t,i]of this.activeSounds)i.isPlaying&&(i.pause(),console.log(`⏸️ 轨道 [${t}] 已暂停`))}resume(e){if(e){const t=this.activeSounds.get(e);t&&!t.isPlaying&&(t.play(),console.log(`▶️ 轨道 [${e}] 已恢复`))}else for(let[t,i]of this.activeSounds)i.isPlaying||(i.play(),console.log(`▶️ 轨道 [${t}] 已恢复`))}stop(e){if(e){const t=this.activeSounds.get(e);t&&(t.stop(),this.activeSounds.delete(e),console.log(`⏹️ 轨道 [${e}] 已停止`))}else{for(let[t,i]of this.activeSounds)i.stop(),console.log(`⏹️ 轨道 [${t}] 已停止`);this.activeSounds.clear()}}setVolume(e,t){const i=this.activeSounds.get(e);i&&(i.setVolume(Math.max(0,Math.min(1,t))),console.log(`🔊 轨道 [${e}] 音量设置为: ${t}`))}getActiveTracks(){const e=[];for(let[t,i]of this.activeSounds)for(let[n,s]of Object.entries(this.sounds))if(i.buffer===s.buffer){e.push({key:t,name:n});break}return e}isPlaying(e){const t=this.activeSounds.get(e);return t&&t.isPlaying}getActiveTrackCount(){return this.activeSounds.size}}class Oe{constructor(){this.textureLoader=new $}applyTextures(e,t){if(!e||!t){console.warn("TextureApplier: 缺少 mesh 或 texturePaths 参数");return}const{color:i,ao:n,normal:s,roughness:l}=t,a=new f({metalness:0,roughness:.5});this.textureLoader.load(i,d=>{d.flipY=!0,a.map=d,a.needsUpdate=!0,c()},void 0,d=>{console.error(`❌ 加载基础颜色贴图失败: ${i}`,d)}),this.textureLoader.load(n,d=>{d.flipY=!0,a.aoMap=d,a.needsUpdate=!0,c()},void 0,d=>{console.error(`❌ 加载环境光遮蔽贴图失败: ${n}`,d)}),this.textureLoader.load(s,d=>{d.flipY=!0,a.normalMap=d,a.needsUpdate=!0,a.normalScale.set(1.5,1.5),c()},void 0,d=>{console.error(`❌ 加载法线贴图失败: ${s}`,d)}),l&&this.textureLoader.load(l,d=>{a.roughnessMap=d,a.needsUpdate=!0,c()},void 0,d=>{console.error(`❌ 加载粗糙度贴图失败: ${l}`,d)});function c(){e.material=a}}}class Pe{constructor(e){this.scene=e,this.clouds=[],this.textureLoader=new $,this.cloudTexture=null,this.options={scaleMin:5,scaleMax:8,alphaMin:.6,alphaMax:.9,windStrength:.02,useWindAnimation:!0}}async init(){try{this.cloudTexture=await this.textureLoader.loadAsync("/textures/clouds/cloud10.webp"),this.cloudTexture.flipY=!1;const e=new J({map:this.cloudTexture,transparent:!0,depthWrite:!1,blending:Q}),t=[];this.scene.traverse(i=>{i.name.startsWith("cloud")&&i.name!=="clouds"&&t.push(i)}),console.log(`✅ 找到 ${t.length} 个云朵位置`);for(let i=0;i<t.length;i++){const n=t[i],s=new ee(e),l=this.options.scaleMin+Math.random()*(this.options.scaleMax-this.options.scaleMin);s.scale.set(l*.2,l*.3,.2),s.material.opacity=.8,s.position.copy(n.position),s.rotation.z=Math.random()*Math.PI*2,this.clouds.push(s),this.scene.add(s)}console.log(`✅ 成功生成 ${this.clouds.length} 朵云`),this.options.useWindAnimation&&this._setupWindAnimation()}catch(e){console.error("❌ 云朵生成失败:",e)}}_setupWindAnimation(){this.update=e=>{const t=Date.now()*.001;this.clouds.forEach((i,n)=>{const s=Math.sin(t+n*.1)*this.options.windStrength,l=Math.cos(t+n*.2)*this.options.windStrength;i.position.x+=s,i.position.z+=l,i.rotation.z+=.005*Math.sin(t+n*.3)})}}update(e){this._updateFunc&&this._updateFunc(e)}}class Ue{constructor(e,t){this.scene=e,this.light=new te(16703401,1.3),this.light.position.set(-28,23,3),this.light.castShadow=!0,this.light.shadow.mapSize.width=1024,this.light.shadow.mapSize.height=1024,this.light.shadow.camera.near=1,this.light.shadow.camera.far=120,this.light.shadow.camera.left=-50,this.light.shadow.camera.right=50,this.light.shadow.camera.top=50,this.light.shadow.camera.bottom=-50,e.add(this.light),this.helper=new ie(this.light,3),this.helper.visible=!1,e.add(this.helper),t&&this.initGUI(t)}initGUI(e){const t=e.addFolder("Directional Light");t.add(this.light,"visible").name("enabled"),t.add(this.light,"intensity").min(0).max(5).step(.01).name("intensity"),t.addColor({color:this.light.color.getHex()},"color").name("color").onChange(n=>this.light.color.set(n));const i=t.addFolder("Position");i.add(this.light.position,"x",-50,50,.1).onChange(()=>{this.helper.update()}),i.add(this.light.position,"y",-50,50,.1).onChange(()=>{this.helper.update()}),i.add(this.light.position,"z",-50,50,.1).onChange(()=>{this.helper.update()}),t.add(this.light.shadow,"bias").min(-.01).max(.01).step(1e-4).name("shadow bias"),t.add(this.helper,"visible").name("show helper").onChange(()=>{this.helper.update()}),t.close()}update(){}}class T{constructor(e){this.scene=e,this.mesh=null,this.material=null,this.clock=new O,this.params={colorDeep:new m("#4bb4ff"),colorLight:new m("#c8e8ff"),colorFoam:new m("#ffffff"),speed:.3,scale:5,distortion:.2,foamThreshold:.6}}async init(e,t){this.mesh=e;const i=new $,n=await new Promise(s=>{i.load(t,l=>{l.wrapS=l.wrapT=P,s(l)})});this.material=this._createCustomShader(n),this.mesh.material=this.material}_createCustomShader(e){return new U({uniforms:{uTime:{value:0},uNoiseTexture:{value:e},uColorDeep:{value:this.params.colorDeep},uColorLight:{value:this.params.colorLight},uColorFoam:{value:this.params.colorFoam},uSpeed:{value:this.params.speed},uRepeat:{value:new se(this.params.scale,1)},uThreshold:{value:this.params.foamThreshold}},vertexShader:`
            #include <common>
            ${w.logdepthbuf_pars_vertex}
                uniform float uTime;
                uniform sampler2D uNoiseTexture;
                
                varying vec3 vPos;
                varying vec2 vUv;

                void main() {
                    vUv = uv;
                    vec4 noiseColor = texture2D(uNoiseTexture, uv);
                    vec3 pos = position;
                    pos.x += sin(pos.y * 150.0 + uTime * 2.5) * 0.0009;
                    float wave = cos(pos.x * 20.0 + uTime * .5) * 0.01 * noiseColor.r;

                    // 定义渐变区间
                    float start = 0.1;   // 缩小范围的开始
                    float end   = 0.2;   // 恢复到正常幅度的位置

                    // 计算 0~1 的平滑过渡
                    float t = smoothstep(start, end, uv.y);

                    // scale 从 0.5 → 1.0 平滑变化
                    float scale = mix(0.5, 1.0, t);

                    // 最终应用
                    pos.z += wave * scale;
                    vPos = pos;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                    ${w.logdepthbuf_vertex} // 添加深度缓冲
                }
            `,fragmentShader:`
                 #include <common>
                 ${w.logdepthbuf_pars_fragment} 
                uniform float uTime;
                uniform sampler2D uNoiseTexture;
                uniform vec3 uColorDeep;
                uniform vec3 uColorLight;
                uniform vec3 uColorFoam;
                uniform float uSpeed;
                uniform vec2 uRepeat;
                uniform float uThreshold;
                
                varying vec2 vUv;
                varying vec3 vPos;

                void main() {
                ${w.logdepthbuf_fragment} // 添加深度缓冲
                    // 1. 基础 UV 流动
                    // 假设水流方向是 V 轴 (uv.y)。如果不动，试试改成 uv.x
                    vec2 flowUv = vUv * uRepeat; 
                    flowUv.y -= uTime * uSpeed; // 让纹理向下流动

                    // 2. 采样噪声纹理
                    // 为了制造图中的竖线感，我们在 UV 采样时可以把 X 拉伸
                    // 这里采样两次叠加可以增加细节，这里为了还原风格简化为一次
                    vec4 noiseColor = texture2D(uNoiseTexture, flowUv);
                    
                    // 3. 颜色混合 (Gradient)
                    // 基于原始 UV 的 y 值做深浅渐变
                    vec3 waterColor = mix(uColorLight, uColorDeep, vUv.y + noiseColor.b * 0.01);

                    // 4. 制造高光/浪花 (Toon Effect)
                    // 核心技巧：使用 step 函数将噪声二值化，形成硬边缘
                    // 这是一个 sharp cut，如果噪声值大于阈值，就显示浪花色
                    float foamMask = step(uThreshold, noiseColor.b);
                    
                    // 也可以加入第二层更细的线条，模拟图中的深色竖线
                    // 这里的 0.3 是随意的偏移
                    float lineMask = step(0.8, texture2D(uNoiseTexture, vec2(flowUv.x * 0.5, flowUv.y * 1.5)).r);

                    // 5. 最终合成
                    vec3 finalColor = mix(waterColor, uColorFoam, foamMask);
                    
                    // 如果需要加上图中的深色竖线描边感：
                    // finalColor = mix(finalColor, uColorDeep * 0.5, lineMask * 0.2);

                    gl_FragColor = vec4(finalColor, .9);
                    
                    // 如果模型需要透明，开启 transparent: true 并设置 opacity
                }
            `,side:z,transparent:!0})}update(){this.material&&(this.material.uniforms.uTime.value=this.clock.getElapsedTime())}updateParams(e,t){this.material&&this.material.uniforms[e]&&(this.material.uniforms[e].value=t)}}class V{constructor(e){this.scene=e,this.mesh=null,this.material=null,this.clock=new O,this.params={colorDeep:new m("#c5dbff"),colorLight:new m("#a9dbff"),colorFoam:new m("#c3ebff"),speed:.1,scale:.01,distortion:.001,foamThreshold:.8}}async init(e,t){this.mesh=e;const i=new $,n=await new Promise(s=>{i.load(t,l=>{l.wrapS=l.wrapT=P,s(l)})});this.material=this._createCustomShader(n),this.mesh.material=this.material}_createCustomShader(e){return new U({uniforms:{uTime:{value:0},uNoiseTexture:{value:e},uColorDeep:{value:new m("#ffffff")},uColorLight:{value:new m("#4bb4ff")},uSpeed:{value:.8},uWaveScale:{value:140},uWaveStrength:{value:.8},uNoiseStrength:{value:1}},vertexShader:`
            #include <common>
            ${w.logdepthbuf_pars_vertex}
            // 定义变量传给片元着色器
            varying vec2 vUv;
            varying float vElevation; // 波浪高度

            uniform float uTime;
            uniform float uSpeed;
            uniform float uWaveScale;
            uniform float uWaveStrength;
            uniform float uNoiseStrength;
            uniform sampler2D uNoiseTexture;


            void main() {
                vUv = uv;
                vec4 modelPosition = modelMatrix * vec4(position,1.0);

                // --- 2. 采样噪声 ---
                vec4 noiseColor = texture2D(uNoiseTexture, uv);

                // --- 3. 计算波浪高度 ---
                
                // A. 基础的大起伏 (正弦波)：模拟水体本身的涌动
                // 使用 position.x 和 z 来计算相位，让波浪有空间感
                float bigWave = sin(modelPosition.x * uWaveScale + uTime * uSpeed) * 
                                cos(modelPosition.z * uWaveScale - uTime * uSpeed) * uWaveStrength;

                // B. 细节起伏 (噪声)：模拟水面细微的纹理
                float detailWave = noiseColor.r * uNoiseStrength;

                // C. 叠加高度
                float totalElevation = bigWave + detailWave;

                // 应用高度到 Y 轴
                modelPosition.y -= totalElevation * 0.001;

                // 将高度传给 Fragment Shader 做颜色计算
                vElevation = totalElevation;

                // 标准位置计算
                gl_Position = projectionMatrix * viewMatrix * modelPosition;

                // 深度缓冲计算
                ${w.logdepthbuf_vertex} // 添加深度缓冲
            }
        `,fragmentShader:`
                #include <common>
                ${w.logdepthbuf_pars_fragment} 

                varying vec2 vUv;
                varying float vElevation;

                uniform vec3 uColorDeep;
                uniform vec3 uColorLight;
                uniform sampler2D uNoiseTexture;
                uniform float uTime;

                void main() {
                    ${w.logdepthbuf_fragment}

                    // 采样噪声
                    vec4 noiseColor = texture2D(uNoiseTexture, vUv);

                    // noiseColor.r 是 0~1 的值，直接用于混色
                    float t = noiseColor.r;

                    // 根据 noiseColor.r 混合颜色
                    vec3 finalColor = mix(uColorDeep, uColorLight, t);

                    gl_FragColor = vec4(finalColor, .9);
                }
            `,side:z,transparent:!0})}update(){this.material&&(this.material.uniforms.uTime.value=this.clock.getElapsedTime())}updateParams(e,t){this.material&&this.material.uniforms[e]&&(this.material.uniforms[e].value=t)}}H.prototype.raycast=ce;const A=new k;class ze{constructor(e){this.container=e,this.initSceneFn(),this.loadModelFn(),this.loadEnvFn(),this.initMusicFn(),this._startRenderLoop(),window.addEventListener("resize",this._onResize)}initSceneFn(){this.audioStarted=!1,this.sceneManager=new ke,this.cameraManager=new Fe(this.container),this.rendererManager=new De(this.container),this.controlsManager=new Te(this.cameraManager.camera,this.rendererManager.renderer.domElement,A),this.scene=this.sceneManager.scene,this.camera=this.cameraManager.camera,this.camera.position.set(2,2,2),this.renderer=this.rendererManager.renderer,this.controls=this.controlsManager.controls,this.dirLightManager=new Ue(this.scene,A)}async initGrass(){await le(this.scene)}initTextureFn(){this.textureManager=new Oe;const e=this.scene.getObjectByName("tree-trunk-014"),t={color:"/textures/bark/sycomore/color.jpg",ao:"/textures/bark/sycomore/arm.jpg",normal:"/textures/bark/sycomore/normal.jpg"};this.textureManager.applyTextures(e,t);const i=this.scene.getObjectByName("main-island"),n={color:"/textures/cliffs/8/color.webp",ao:"/textures/cliffs/8/ao.webp",normal:"/textures/cliffs/8/normal.webp",roughness:"/textures/cliffs/8/roughness.webp"};this.textureManager.applyTextures(i,n)}initMusicFn(){this.musicPlayer=new Ve(this.camera),document.addEventListener("click",()=>{this.audioStarted||(this.audioStarted=!0,this.musicPlayer.play("goodnight.mp3","bgm",{loop:!0,volume:.5}),this.musicPlayer.play("night.mp3","env",{loop:!0,volume:.2}))},{once:!0})}loadModelFn(){const e=[],t=[];this.loaderManager=new oe(this.sceneManager.scene),this.loaderManager.loadGLB("/models/islands/islands-2.glb").then(async i=>{i.traverse(s=>{s.isMesh&&((s.name==="butterfly-zone-top"||s.name==="butterfly-zone-main"||s.name==="simplified-scene-occluder"||s.name==="godrays-occluder001")&&(s.visible=!1),s.name==="basalt-concrete-main"&&(s.material=new f({color:9211020,metalness:.5,roughness:.5,flatShading:!0})),(s.name.includes("waterfall")||s.name.includes("water"))&&(s.material=new f({color:43775,transparent:!0,opacity:.5,metalness:.5,roughness:.5,flatShading:!0})),s.name==="main-foam"&&(s.material=new f({color:16777215,transparent:!0,opacity:1,metalness:0,roughness:1})),s.parent.name==="social-media-icons"&&(s.material=new f({color:3355443,metalness:.5,roughness:.5})),s.parent.name==="floating-rocks"&&(s.material=new f({color:9211020,metalness:.5,roughness:.5})),s.parent.name==="campfire"&&(s.material=new f({color:6111287,metalness:.5,roughness:.5})),s.name==="main-island-grass-surface"&&(s.material=new f({color:43520,metalness:0,roughness:1})),s.name==="main-waterfall"&&(this.waterfall=new T(this.scene),this.waterfall.init(s,"/textures/grass/displacement_map2.webp")),s.name==="south-waterfall"&&(this.waterfallsouth=new T(this.scene),this.waterfallsouth.init(s,"/textures/grass/displacement_map2.webp")),s.name==="main-water"&&(this.mainwater=new V(this.scene),this.mainwater.init(s,"/textures/water/Water_1_M_Normal.jpg",this.camera)),s.name==="top-water"&&(this.topwater=new V(this.scene),this.topwater.init(s,"/textures/water/Water_1_M_Normal.jpg",this.camera)),s.castShadow=!0,s.receiveShadow=!0),!s.isMesh&&s.parent&&s.parent.name=="tree-main"&&e.push(s),!s.isMesh&&s.parent&&s.parent.name.includes("tree-0")&&s.parent.parent.name.includes("trees")&&t.push(s)}),this.sceneManager.scene.add(i),this.initTextureFn(),this.initGrass(),ae(this.scene),this.cloudManager=new Pe(this.scene),he(this.scene);const n=new re(0,1,0);F(e,new m(16750848),3,n),F(t,new m(2271778),1,n),await this.cloudManager.init()})}async loadEnvFn(){await de(this.renderer,"/environments/sky_clouds_09_2k.webp",{scene:this.scene,intensity:.35,setBackground:!0,setEnvironment:!0,gui:A})}_initDemoObjects(){const e=new ne,t=new f({color:43775}),i=new H(e,t);i.castShadow=!0,this.sceneManager.add(i)}_startRenderLoop=()=>{requestAnimationFrame(this._startRenderLoop),this.controlsManager.update(),this.waterfall&&this.waterfall.update(),this.waterfallsouth&&this.waterfallsouth.update(),this.mainwater&&this.mainwater.update(this.camera),this.topwater&&this.topwater.update(this.camera),this.rendererManager.render(this.sceneManager.scene,this.cameraManager.camera)};_onResize=()=>{const{clientWidth:e,clientHeight:t}=this.container;this.cameraManager.resize(e,t),this.rendererManager.resize(e,t)};dispose(){window.removeEventListener("resize",this._onResize)}}const He={__name:"ThreeViewer",setup(r){const e=pe(null);let t=null;return me(()=>{t=new ze(e.value)}),ge(()=>{t?.dispose()}),(i,n)=>(ve(),fe("div",{ref_key:"container",ref:e,class:"three-container"},null,512))}},We=ue(He,[["__scopeId","data-v-013ee000"]]);export{We as default};
