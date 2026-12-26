import{n as ge,t as ae}from"./chunk-CelA4Mea.js";import{_ as ut,a as Le,c as dn$1,d as hn$1,f as it,h as oa,i as La,l as fa,m as ln$1,n as Ft,p as la,r as Je,s as Xe,t as $e,u as gt$1}from"./chunk-Dvjp-coj.js";import{a as fn$1,c as un,i as U,n as Ie,o as gn$1,r as Mn$1,s as hn$2}from"./chunk-5kgI9WwH.js";import{n as h,r as o,t as E}from"./chunk-QVcULdyZ.js";import{n as _,t as I}from"./chunk-CP1KO2RJ.js";import{n as N,t as B}from"./chunk-DW6Bct40.js";import"./chunk-RVK-41bc.js";import{t as T}from"./chunk-B8XMTvvn.js";import{Br as re,Bt as Od,C as fe,Ci as yy,Cn as WS,Cr as ky,Ct as Jy,Dn as Xa,F as $S,Fr as pr,Gr as tS,Gt as Oy,H as BI,Ht as On$1,I as $U,In as aa,It as Nf,K as Bd,Mn as Zy,Mr as p,Mt as MD,Nn as _D,Nr as pS,Or as lv,P as $I,Pn as _e,Pt as My,Qt as R,R as AS,Rr as qe,Sn as W,T as tn,Tn as XI,Ur as sr,V as At,Vt as Of,Wn as ba,Wt as Ot,Xr as ue,Xt as Qr,Yn as dN,Yt as Qh,Z as Cy,Zn as dp,Zt as Qy,_r as jd,a as ko,an as Ry,bi as xy,bn as Vd,bt as Jh,ci as wC,cr as gv,d as D,dr as hs,ei as v,er as ee,et as Dm,f as S,fi as wn$1,g as $e$1,gn as UI,gr as jU,gt as IC,h as o$1,hr as jI,ii as vi,it as En,kr as mS,kt as Ld,ln as Se,lt as F_,m as k$1,mn as Ty,mr as ir,n as Pt$1,ni as ve,nn as RW,nr as fN,pi as wy,pr as io,pt as Ge,qt as Py,r as fr,ri as vf,s as bt,sn as SS,tt as E_,ui as wf,ur as ho,v as Pt,vi as xd,wi as zI,wn as X,wr as l3,wt as KI,yn as VU,yr as k,z as Af,zr as qi}from"./main-QRTYQ637.js";import{a as hn$3,c as le,d as ot,f as re$1,m as rt,o as it$1,r as ce,s as kn$1,t as $,u as nt}from"./chunk-CLVaSqGU.js";import{t as g}from"./chunk-CV9-Juhq.js";import{a as ae$1,c as kt$1,d as we,f as xt$1,i as _e$1,m as zt,n as Ji,o as en,p as ye,r as Se$1,s as ft,t as Et,u as ve$1}from"./chunk-0tGxvSqF.js";import{_ as qi$1,a as Nn,c as Ss,d as de,f as j,g as q,h as nn,i as Ki,l as Tr,m as li$1,n as Gr,p as jr,r as Is,s as Qn$1,t as A,u as Ur,y as zi}from"./chunk-Cw0kg6AR.js";import{t as yt$1}from"./chunk-nmyP6Yhk.js";import{i as ee$1,n as Ge$1,r as Wt$1,t as Ce}from"./chunk-CkFxwpwH.js";import{n as S$1,t as I$1}from"./chunk-2VhzLdkQ.js";var z;(function(n){n.Appearance=`appearance`,n.Styles=`styles`,n.Dictionary=`dictionary`,n.Sync=`sync`,n.Other=`other`})(z||(z={}));var on=new v(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var rn=new v(`MatButtonToggleGroup`);var On={provide:de,useExisting:hs(()=>Bt),multi:!0};var gt=class{source;value;constructor(g,e){this.source=g,this.value=e}};var Bt=(()=>{class n{_changeDetector=p(gv);_dir=p(io,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=p(vi).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(t=>t.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new X;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new X;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=p(on,{optional:!0});this.appearance=e&&e.appearance?e.appearance:`standard`,this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new h(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||Xa(e))return;let a=e.target.id,d=this._buttonToggles.toArray().findIndex(i=>i.buttonId===a),c=null;switch(e.keyCode){case 32:case 13:c=this._buttonToggles.get(d)||null;break;case 38:c=this._getNextButton(d,-1);break;case 37:c=this._getNextButton(d,this.dir===`ltr`?-1:1);break;case 40:c=this._getNextButton(d,1);break;case 39:c=this._getNextButton(d,this.dir===`ltr`?1:-1);break;default:return}c&&(e.preventDefault(),c._onButtonClick(),c.focus())}_emitChangeEvent(e){let t=new gt(e,this.value);this._rawValue=t.value,this._controlValueAccessorChangeFn(t.value),this.change.emit(t)}_syncButtonToggle(e,t,a=!1,d=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?t?this._selectionModel.select(e):this._selectionModel.deselect(e):d=!0,d?Promise.resolve().then(()=>this._updateModelValue(e,a)):this._updateModelValue(e,a)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(t=>e.value!=null&&t===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let t=this._buttonToggles.get(e);if(!t.disabled){t.tabIndex=0;break}}}_getNextButton(e,t){let a=this._buttonToggles;for(let d=1;d<=a.length;d++){let c=(e+t*d+a.length)%a.length,i=a.get(c);if(i&&!i.disabled)return i}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let t=this._buttonToggles.toArray();if(this.multiple&&e?(this._clearSelection(),e.forEach(a=>this._selectValue(a,t))):(this._clearSelection(),this._selectValue(e,t)),!this.multiple&&t.every(a=>a.tabIndex===-1)){for(let a of t)if(!a.disabled){a.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,t){for(let a of t)if(a.value===e){a.checked=!0,this._selectionModel.select(a),this.multiple||(a.tabIndex=0);break}}_updateModelValue(e,t){t&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static ɵfac=function(t){return new(t||n)};static ɵdir=_e({type:n,selectors:[[`mat-button-toggle-group`]],contentQueries:function(t,a,d){if(t&1&&Oy(d,yt,5),t&2){let c;ky(c=Py())&&(a._buttonToggles=c)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(t,a){t&1&&My(`keydown`,function(c){return a._keydown(c)}),t&2&&(xd(`role`,a.multiple?`group`:`radiogroup`)(`aria-disabled`,a.disabled),Vd(`mat-button-toggle-vertical`,a.vertical)(`mat-button-toggle-group-appearance-standard`,a.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,qe],value:`value`,multiple:[2,`multiple`,`multiple`,qe],disabled:[2,`disabled`,`disabled`,qe],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,qe],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,qe]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[ba([On,{provide:rn,useExisting:n}])]})}return n})();var yt=(()=>{class n{_changeDetectorRef=p(gv);_elementRef=p(ee);_focusMonitor=p(E_);_idGenerator=p(vi);_animationDisabled=l3();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new X;constructor(){p(wn$1).load(Pt);let e=p(rn,{optional:!0}),t=p(new lv(`tabindex`),{optional:!0})||``,a=p(on,{optional:!0});this._tabIndex=Ge(parseInt(t)||0),this.buttonToggleGroup=e,this._appearance=a&&a.appearance?a.appearance:`standard`,this._disabledInteractive=a?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let t=this.buttonToggleGroup._buttonToggles.find(a=>a.tabIndex===0);t&&(t.tabIndex=-1),this.tabIndex=0}this.change.emit(new gt(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`button`],t=[`*`];function a(d,c){if(d&1&&(aa(0,`div`,2),Cy(1,`mat-pseudo-checkbox`,6),Od()),d&2){let i=XI();Dm(),wy(`disabled`,i.disabled)}}return Qr({type:n,selectors:[[`mat-button-toggle`]],viewQuery:function(c,i){if(c&1&&Ld(e,5),c&2){let S;ky(S=Py())&&(i._buttonElement=S.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(c,i){c&1&&My(`focus`,function(){return i.focus()}),c&2&&(xd(`aria-label`,null)(`aria-labelledby`,null)(`id`,i.id)(`name`,null),Vd(`mat-button-toggle-standalone`,!i.buttonToggleGroup)(`mat-button-toggle-checked`,i.checked)(`mat-button-toggle-disabled`,i.disabled)(`mat-button-toggle-disabled-interactive`,i.disabledInteractive)(`mat-button-toggle-appearance-standard`,i.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,qe],appearance:`appearance`,checked:[2,`checked`,`checked`,qe],disabled:[2,`disabled`,`disabled`,qe],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:t,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(c,i){if(c&1&&(xy(),aa(0,`button`,1,0),My(`click`,function(){return i._onButtonClick()}),jI(2,a,2,1,`div`,2),aa(3,`span`,3),Ry(4),Od()(),Cy(5,`span`,4)(6,`span`,5)),c&2){let S=tS(1);wy(`id`,i.buttonId)(`disabled`,i.disabled&&!i.disabledInteractive||null),xd(`role`,i.isSingleSelector()?`radio`:`button`)(`tabindex`,i.disabled&&!i.disabledInteractive?-1:i.tabIndex)(`aria-pressed`,i.isSingleSelector()?null:i.checked)(`aria-checked`,i.isSingleSelector()?i.checked:null)(`name`,i._getButtonName())(`aria-label`,i.ariaLabel)(`aria-labelledby`,i.ariaLabelledby)(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null),Dm(2),BI(i.buttonToggleGroup&&(!i.buttonToggleGroup.multiple&&!i.buttonToggleGroup.hideSingleSelectionIndicator||i.buttonToggleGroup.multiple&&!i.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),Dm(4),wy(`matRippleTrigger`,S)(`matRippleDisabled`,i.disableRipple||i.disabled)}},dependencies:[fe,nt],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})})()}return n})();var ln=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ve({type:n});static ɵinj=ue({imports:[yt,wf]})}return n})();var St=class{source;value;constructor(g,e){this.source=g,this.value=e}};var Dn={provide:de,useExisting:hs(()=>Gt),multi:!0};var sn=new v(`MatRadioGroup`);var Fn=new v(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})});var Gt=(()=>{class n{_changeDetector=p(gv);_value=null;_name=p(vi).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new X;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(t=>{t.checked=this.value===t.value,t.checked&&(this._selected=t)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new St(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(t){return new(t||n)};static ɵdir=_e({type:n,selectors:[[`mat-radio-group`]],contentQueries:function(t,a,d){if(t&1&&Oy(d,kt,5),t&2){let c;ky(c=Py())&&(a._radios=c)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,qe],required:[2,`required`,`required`,qe],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[ba([Dn,{provide:sn,useExisting:n}])]})}return n})();var kt=(()=>{class n{_elementRef=p(ee);_changeDetector=p(gv);_focusMonitor=p(E_);_radioDispatcher=p(o);_defaultOptions=p(Fn,{optional:!0});_ngZone=p(k);_renderer=p(En);_uniqueId=p(vi).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new X;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=l3();_injector=p(W);constructor(){p(wn$1).load(Pt);let e=p(sn,{optional:!0}),t=p(new lv(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,t&&(this.tabIndex=$U(t,0))}focus(e,t){t?this._focusMonitor.focusVia(this._inputElement,t,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,t)=>{e!==this.id&&t===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new St(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let t=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),t&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,t;if(!e||!e.selected||this.disabled?t=this.tabIndex:t=e.selected===this?this.tabIndex:-1,t!==this._previousTabIndex){let a=this._inputElement?.nativeElement;a&&(a.setAttribute(`tabindex`,t+``),this._previousTabIndex=t,sr(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===a&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===a&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`input`],t=[`formField`];return Qr({type:n,selectors:[[`mat-radio-button`]],viewQuery:function(c,i){if(c&1&&Ld(e,5)(t,7,ee),c&2){let S;ky(S=Py())&&(i._inputElement=S.first),ky(S=Py())&&(i._rippleTrigger=S.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(c,i){c&1&&My(`focus`,function(){return i._inputElement.nativeElement.focus()}),c&2&&(xd(`id`,i.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),Vd(`mat-primary`,i.color===`primary`)(`mat-accent`,i.color===`accent`)(`mat-warn`,i.color===`warn`)(`mat-mdc-radio-checked`,i.checked)(`mat-mdc-radio-disabled`,i.disabled)(`mat-mdc-radio-disabled-interactive`,i.disabledInteractive)(`_mat-animation-noopable`,i._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,qe],tabIndex:[2,`tabIndex`,`tabIndex`,d=>d==null?0:$U(d)],checked:[2,`checked`,`checked`,qe],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,qe],required:[2,`required`,`required`,qe],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(c,i){c&1&&(xy(),aa(0,`label`,2,0)(2,`span`,3),Cy(3,`span`,4),aa(4,`input`,5,1),My(`change`,function(Pe){return i._onInputInteraction(Pe)}),Od(),aa(6,`span`,6),Cy(7,`span`,7)(8,`span`,8),Od(),aa(9,`span`,9),Cy(10,`span`,10),Od()(),aa(11,`span`,11),Ry(12),Od()()),c&2&&(wy(`labelPosition`,i.labelPosition)(`for`,i.inputId),Dm(2),Vd(`mdc-radio--disabled`,i.disabled),Dm(2),wy(`id`,i.inputId)(`checked`,i.checked)(`disabled`,i.disabled&&!i.disabledInteractive)(`required`,i.required),xd(`name`,i.name)(`value`,i.value)(`aria-label`,i.ariaLabel)(`aria-labelledby`,i.ariaLabelledby)(`aria-describedby`,i.ariaDescribedby)(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null),Dm(5),wy(`matRippleTrigger`,i._rippleTrigger.nativeElement)(`matRippleDisabled`,i._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[fe,g],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-pressed-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-checked-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--%NS%mat-radio-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-radio-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-radio-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-radio-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-radio-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-radio-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio--disabled + .mat-internal-form-field-label {
  color: var(--%NS%mat-radio-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-radio-touch-target-size, 48px);
  width: var(--%NS%mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return n})();var dn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ve({type:n});static ɵinj=ue({imports:[kt,wf]})}return n})();var Pn=new v(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=p(W);return()=>Af(n)}});var Ln=new v(`MAT_SELECT_CONFIG`);var Vn=new v(`MatSelectTrigger`);var qt=class{source;value;constructor(g,e){this.source=g,this.value=e}};var Ut=(()=>{class n{_viewportRuler=p(pr);_changeDetectorRef=p(gv);_elementRef=p(ee);_dir=p(io,{optional:!0});_idGenerator=p(vi);_renderer=p(En);_parentFormField=p(Se$1,{optional:!0});ngControl=p(A,{self:!0,optional:!0});_liveAnnouncer=p(RW);_defaultOptions=p(Ln,{optional:!0});_animationsDisabled=l3();_popoverLocation;_initialized=new R;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let a=this.panel.nativeElement,d=ot(e,this.options,this.optionGroups),c=t._getHostElement();e===0&&d===1?a.scrollTop=0:a.scrollTop=it$1(c.offsetTop,c.offsetHeight,a.scrollTop,a.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new qt(this,e)}_scrollStrategyFactory=p(Pn);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new R;_errorStateTracker;stateChanges=new R;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=Ge(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(q.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=_D(()=>{let e=this.options;return e?e.changes.pipe(ho(e),qi(()=>MD(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(qi(()=>this.optionSelectionChanges))});openedChange=new X;_openedStream=this.openedChange.pipe(Se(e=>e),re(()=>{}));_closedStream=this.openedChange.pipe(Se(e=>!e),re(()=>{}));selectionChange=new X;valueChange=new X;constructor(){let e=p(xt$1),t=p(Tr,{optional:!0}),a=p(jr,{optional:!0}),d=p(new lv(`tabindex`),{optional:!0}),c=p(Of,{optional:!0}),i=p(Qn$1,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new ae$1(e,i||this.ngControl,a,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=d==null?0:parseInt(d)||0,this._popoverLocation=c?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new h(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(On$1(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(On$1(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(ho(null),On$1(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let a=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?a.setAttribute(`aria-labelledby`,e):a.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Ot(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(a),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,d=>{d.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),a=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,a=t===40||t===38||t===37||t===39,d=t===13||t===32,c=this._keyManager;if(!c.isTyping()&&d&&!Xa(e)||(this.multiple||e.altKey)&&a)e.preventDefault(),this.open();else if(!this.multiple){let i=this.selected;c.onKeydown(e);let S=this.selected;S&&i!==S&&this._liveAnnouncer.announce(S.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,a=e.keyCode,d=a===40||a===38,c=t.isTyping();if(d&&e.altKey)e.preventDefault(),this.close();else if(!c&&(a===13||a===32)&&t.activeItem&&!Xa(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!c&&this._multiple&&a===65&&e.ctrlKey){e.preventDefault();let i=this.options.some(S=>!S.disabled&&!S.selected);this.options.forEach(S=>{S.disabled||(i?S.select():S.deselect())})}else{let i=t.activeItemIndex;t.onKeydown(e),this._multiple&&d&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==i&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!Xa(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(a=>{if(this._selectionModel.isSelected(a))return!1;try{return(a.value!=null||this.canSelectNullableOptions)&&this._compareWith(a.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof Nf?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new vf(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=MD(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(On$1(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),MD(...this.options.map(t=>t._stateChanges)).pipe(On$1(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let a=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(a!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),a!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,a)=>this.sortComparator?this.sortComparator(t,a,e):e.indexOf(t)-e.indexOf(a)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(a=>a.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=At(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],a=[[[`mat-select-trigger`]],`*`],d=[`mat-select-trigger`,`*`];function c(I,P){if(I&1&&(aa(0,`span`,4),SS(1),Od()),I&2){let p=XI();Dm(),Zy(p.placeholder)}}function i(I,P){I&1&&Ry(0)}function S(I,P){if(I&1&&(aa(0,`span`,11),SS(1),Od()),I&2){let p=XI(2);Dm(),Zy(p.triggerValue)}}function Pe(I,P){if(I&1&&(aa(0,`span`,5),jI(1,i,1,0)(2,S,2,1,`span`,11),Od()),I&2){let p=XI();Dm(),BI(p.customTrigger?1:2)}}function Nn(I,P){if(I&1){let p=KI();aa(0,`div`,12,1),My(`keydown`,function(H){Qh(p);let Tn=XI();return Jh(Tn._handleKeydown(H))}),Ry(2,1),Od()}if(I&2){let p=XI();mS(p.panelClass),Vd(`mat-select-panel-animations-enabled`,!p._animationsDisabled)(`mat-primary`,p._parentFormField?.color===`primary`)(`mat-accent`,p._parentFormField?.color===`accent`)(`mat-warn`,p._parentFormField?.color===`warn`)(`mat-undefined`,!p._parentFormField?.color),xd(`id`,p.id+`-panel`)(`aria-multiselectable`,p.multiple)(`aria-label`,p.ariaLabel||null)(`aria-labelledby`,p._getPanelAriaLabelledby())}}return Qr({type:n,selectors:[[`mat-select`]],contentQueries:function(P,p,N){if(P&1&&Oy(N,Vn,5)(N,$,5)(N,re$1,5),P&2){let H;ky(H=Py())&&(p.customTrigger=H.first),ky(H=Py())&&(p.options=H),ky(H=Py())&&(p.optionGroups=H)}},viewQuery:function(P,p){if(P&1&&Ld(e,5)(t,5)(dN,5),P&2){let N;ky(N=Py())&&(p.trigger=N.first),ky(N=Py())&&(p.panel=N.first),ky(N=Py())&&(p._overlayDir=N.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(P,p){P&1&&My(`keydown`,function(H){return p._handleKeydown(H)})(`focus`,function(){return p._onFocus()})(`blur`,function(){return p._onBlur()}),P&2&&(xd(`id`,p.id)(`tabindex`,p.disabled?-1:p.tabIndex)(`aria-controls`,p.panelOpen?p.id+`-panel`:null)(`aria-expanded`,p.panelOpen)(`aria-label`,p.ariaLabel||null)(`aria-required`,p.required.toString())(`aria-disabled`,p.disabled.toString())(`aria-invalid`,p.errorState)(`aria-activedescendant`,p._getAriaActiveDescendant()),Vd(`mat-mdc-select-disabled`,p.disabled)(`mat-mdc-select-invalid`,p.errorState)(`mat-mdc-select-required`,p.required)(`mat-mdc-select-empty`,p.empty)(`mat-mdc-select-multiple`,p.multiple)(`mat-select-open`,p.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,qe],disableRipple:[2,`disableRipple`,`disableRipple`,qe],tabIndex:[2,`tabIndex`,`tabIndex`,I=>I==null?0:$U(I)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,qe],placeholder:`placeholder`,required:[2,`required`,`required`,qe],multiple:[2,`multiple`,`multiple`,qe],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,qe],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,$U],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,qe]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[ba([{provide:ye,useExisting:n},{provide:le,useExisting:n}]),ir],ngContentSelectors:d,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(P,p){if(P&1&&(xy(a),aa(0,`div`,2,0),My(`click`,function(){return p.open()}),aa(3,`div`,3),jI(4,c,2,1,`span`,4)(5,Pe,3,1,`span`,5),Od(),aa(6,`div`,6)(7,`div`,7),dp(),aa(8,`svg`,8),Cy(9,`path`,9),Od()()()(),yy(10,Nn,3,16,`ng-template`,10),My(`detach`,function(){return p.close()})(`backdropClick`,function(){return p.close()})(`overlayKeydown`,function(H){return p._handleOverlayKeydown(H)})),P&2){let N=tS(1);Dm(3),xd(`id`,p._valueId),Dm(),BI(p.empty?4:5),Dm(6),wy(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,p._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,p._scrollStrategy)(`cdkConnectedOverlayOrigin`,p._preferredOverlayOrigin||N)(`cdkConnectedOverlayPositions`,p._positions)(`cdkConnectedOverlayWidth`,p._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,p._popoverLocation)}},dependencies:[Nf,dN],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return n})();var cn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ve({type:n});static ɵinj=ue({imports:[fN,ce,wf,F_,we,ce]})}return n})();var Gn=(n,g)=>g.code;function qn(n,g){if(n&1&&(aa(0,`mat-option`,6),SS(1),Od()),n&2){let e=g.$implicit;wy(`value`,e.code)(`lang`,e.code),Dm(),Zy(e.name)}}var mn=(()=>{class n{constructor(){this.messages=tn,this.interfaceLanguageService=p(k$1),this.noticeService=p(bt),this.languages=o$1,this.systemLanguageName=o$1.find(({code:e})=>e===this.interfaceLanguageService.systemLanguage)?.name??``}async choose(e){await this.interfaceLanguageService.choose(e)||this.noticeService.error(tn().languageSettings.cannotLoad)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-language-settings`]],decls:11,vars:3,consts:[[1,`page-card`],[`id`,`language-title`,1,`card-title`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`language`],[`matPrefix`,``],[`aria-labelledby`,`language-title`,3,`selectionChange`,`value`],[`value`,`default`],[3,`value`,`lang`]],template:function(t,a){t&1&&(aa(0,`mat-card`,0)(1,`h2`,1),SS(2),Od(),aa(3,`mat-form-field`,2)(4,`mat-icon`,3),SS(5,`language`),Od(),aa(6,`mat-select`,4),My(`selectionChange`,function(c){return a.choose(c.value)}),aa(7,`mat-option`,5),SS(8),Od(),$I(9,qn,2,3,`mat-option`,6,Gn),Od()()()),t&2&&(Dm(2),Zy(a.messages().languageSettings.title),Dm(4),wy(`value`,a.interfaceLanguageService.choice()),Dm(2),Zy(a.messages().languageSettings.default(a.systemLanguageName)),Dm(),zI(a.languages))},dependencies:[_,I,Ce,Wt$1,cn,ft,zt,Ut,$],styles:[`.language[_ngcontent-%COMP%]{width:min(320px,100%)}`]})}}return n})();var Un=(n,g)=>g.mode;var Wn=(n,g)=>g.id;function jn(n,g){if(n&1&&(aa(0,`mat-button-toggle`,3),SS(1),Od()),n&2){let e=g.$implicit,t=XI();wy(`value`,e),Dm(),Zy(t.messages().appearanceSettings.modes[e])}}function Hn(n,g){if(n&1&&(aa(0,`p`,4),SS(1),aa(2,`a`,5),SS(3),Od(),SS(4,`. `),Od()),n&2){let e=XI();Dm(),Bd(` `,e.messages().appearanceSettings.customColors,` `),Dm(),wy(`routerLink`,e.stylesPath),Dm(),Zy(e.messages().settings.tabs.styles)}}function Kn(n,g){if(n&1&&(aa(0,`span`,7),SS(1),Od()),n&2){let e=XI(2);Dm(),Zy(e.messages().appearanceSettings.inUse)}}function Qn(n,g){if(n&1&&(aa(0,`mat-radio-button`,9)(1,`span`,10)(2,`span`,11)(3,`span`),SS(4,`Text`),Od(),aa(5,`span`,12),SS(6,`Texte`),Od(),Cy(7,`span`,13)(8,`span`,14),Od(),SS(9),Od()()),n&2){let e=g.$implicit,t=XI(2);wy(`value`,e.id),Dm(2),xd(`data-theme`,e.id),Dm(7),Bd(` `,t.messages().appearanceSettings.themes[e.labelKey],` `)}}function $n(n,g){if(n&1){let e=KI();aa(0,`h3`,6),SS(1),jI(2,Kn,2,1,`span`,7),Od(),aa(3,`mat-radio-group`,8),My(`change`,function(a){let d=Qh(e).$implicit,c=XI();return Jh(c.themeService.setThemeId(d.mode,a.value))}),$I(4,Qn,10,3,`mat-radio-button`,9,Wn),Od()}if(n&2){let e=g.$implicit,t=XI();wy(`id`,e.mode+`-theme-title`),Dm(),Bd(` `,t.messages().appearanceSettings.themeGroups[e.mode],` `),Dm(),BI(t.themeService.activeMode()===e.mode?2:-1),Dm(),wy(`value`,t.themeService.themeIds()[e.mode]),xd(`aria-labelledby`,e.mode+`-theme-title`),Dm(),zI(e.themes)}}var pn=(()=>{class n{constructor(){this.messages=tn,this.themeService=p(D),this.customStylesService=p(fa),this.stylesPath=`../${z.Styles}`,this.modes=[`system`,`light`,`dark`],this.groups=[this.createGroup(`light`),this.createGroup(`dark`)]}createGroup(e){return{mode:e,themes:S.filter(t=>t.mode===e)}}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-appearance-settings`]],decls:10,vars:3,consts:[[1,`page-card`],[`id`,`mode-title`,1,`card-title`],[`aria-labelledby`,`mode-title`,`hideSingleSelectionIndicator`,``,1,`modes`,3,`change`,`value`],[3,`value`],[1,`info`,`info-text`],[3,`routerLink`],[1,`group-title`,3,`id`],[1,`active-mark`],[1,`themes`,3,`change`,`value`],[1,`theme`,3,`value`],[1,`theme-content`],[`aria-hidden`,`true`,1,`sample`],[1,`sample-translation`],[1,`sample-primary`],[1,`sample-accent`]],template:function(t,a){t&1&&(Cy(0,`app-language-settings`),aa(1,`mat-card`,0)(2,`h2`,1),SS(3),Od(),aa(4,`mat-button-toggle-group`,2),My(`change`,function(c){return a.themeService.setMode(c.value)}),$I(5,jn,2,2,`mat-button-toggle`,3,UI),Od(),jI(7,Hn,5,3,`p`,4),$I(8,$n,6,5,null,null,Un),Od()),t&2&&(Dm(3),Zy(a.messages().appearanceSettings.title),Dm(),wy(`value`,a.themeService.mode()),Dm(),zI(a.modes),Dm(2),BI(a.customStylesService.hasCustomColors()?7:-1),Dm(),zI(a.groups))},dependencies:[ln,Bt,yt,_,I,dn,Gt,kt,Pt$1,mn],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-main)}.modes[_ngcontent-%COMP%]{align-self:flex-start}.info[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-main)}.active-mark[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%mat-sys-on-surface-variant)}.themes[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:var(--%NS%padding-small)}.theme-content[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%padding-small);cursor:pointer}.sample[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%padding-small);padding:var(--%NS%padding-small);border:1px solid var(--%NS%mat-sys-outline);border-radius:4px;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);color:var(--%NS%font-color-main)}.sample-translation[_ngcontent-%COMP%]{color:var(--%NS%font-color-translation)}.sample-primary[_ngcontent-%COMP%], .sample-accent[_ngcontent-%COMP%]{width:14px;height:14px;border-radius:50%}.sample-primary[_ngcontent-%COMP%]{background:var(--%NS%color-primary)}.sample-accent[_ngcontent-%COMP%]{background:var(--%NS%color-accent)}`]})}}return n})();var gn=(()=>{class n{constructor(){this.messages=tn,this.formControl=new Nn(``),this.externalDictionaryService=p(kn$1);let e=this.externalDictionaryService.getLocalStorageStringValue()||`
[Et] https://www.etymonline.com/search?type=all&q=%%pattern%%
[Ld] https://www.ldoceonline.com/dictionary/%%pattern%%
[Cm] https://dictionary.cambridge.org/dictionary/english/%%pattern%%
[MW] https://www.merriam-webster.com/dictionary/%%pattern%%
[Ox] https://www.oxfordlearnersdictionaries.com/definition/english/%%pattern%%
[Co] https://www.collinsdictionary.com/dictionary/english/%%pattern%%
[W] https://en.wiktionary.org/wiki/%%pattern%%
[G] https://translate.google.com/details?sl=en&tl=ru&text=%%pattern%%&op=translate
`;this.formControl.setValue(e)}apply(){this.externalDictionaryService.setItemsFromString(this.formControl.value||``)}restore(){this.formControl.setValue(rt),this.externalDictionaryService.setItemsFromString(rt)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-external-dictionary-settings`]],decls:14,vars:6,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`links`],[`matInput`,``,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,`rows`,`10`,3,`formControl`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`],[`mat-button`,``,3,`click`]],template:function(t,a){t&1&&(aa(0,`mat-card`,0)(1,`h2`,1),SS(2),Od(),aa(3,`p`,2),SS(4),Od(),aa(5,`mat-form-field`,3)(6,`mat-label`),SS(7),Od(),aa(8,`textarea`,4),wC(),Od()(),aa(9,`div`,5)(10,`button`,6),My(`click`,function(){return a.apply()}),SS(11),Od(),aa(12,`button`,7),My(`click`,function(){return a.restore()}),SS(13),Od()()()),t&2&&(Dm(2),Zy(a.messages().dictionarySettings.onlineDictionaries),Dm(2),Zy(a.messages().dictionarySettings.linksInfo(`[label] url`,`%%pattern%%`)),Dm(3),Zy(a.messages().dictionarySettings.links),Dm(),wy(`formControl`,a.formControl),IC(),Dm(3),Zy(a.messages().common.apply),Dm(2),Zy(a.messages().dictionarySettings.restoreDefaults))},dependencies:[zi,nn,qi$1,Ur,$e$1,I,en,Ji,ft,_e$1],styles:[`.links[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}`],changeDetection:1})}}return n})();var hn=(()=>{class n{constructor(){this.messages=tn,this.exportImportService=p(T),this.fileImportService=p(N),this.morphologySettingsService=p(hn$3),this.isBuiltInMorphologyUsed=this.morphologySettingsService.isBuiltInMorphologyUsed,this.accept=B.join(`,`),this.update=jU()}useBuiltInMorphology(e){this.morphologySettingsService.useBuiltInMorphology(e)}readMorphologyReplaceRules(e){this.fileImportService.importChosenJson(e,this.exportImportService.morphologyReplaceRulesImport)}readMorphology(e){this.fileImportService.importChosenJson(e,this.exportImportService.morphologyImport)}readDictionary(e){this.fileImportService.importChosenJson(e,this.exportImportService.dictionaryImport)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-import-dictionary`]],outputs:{update:`update`},decls:40,vars:16,consts:[[`morphologyFileInput`,``],[`morphologyReplaceRulesFileInput`,``],[`dictionaryFileInput`,``],[1,`page-card`],[1,`card-title`],[1,`info-text`],[1,`button-row`,`card-actions`],[`mat-stroked-button`,``,3,`click`],[1,`morphology`],[`role`,`heading`,`aria-level`,`2`,1,`morphology-title`],[`href`,`assets/wordnet/license.txt`,`target`,`_blank`],[1,`built-in-checkbox`,3,`change`,`checked`],[1,`info-text`,`files-text`],[1,`button-row`],[`mat-stroked-button`,``,3,`click`,`disabled`],[`type`,`file`,1,`hidden-file-input`,3,`change`,`accept`]],template:function(t,a){if(t&1){let d=KI();aa(0,`mat-card`,3)(1,`h2`,4),SS(2),Od(),aa(3,`p`,5),SS(4),Od(),aa(5,`div`,6)(6,`button`,7),My(`click`,function(){Qh(d);let i=tS(39);return Jh(i.click())}),aa(7,`mat-icon`),SS(8,`upload_file`),Od(),SS(9),Od()()(),aa(10,`mat-expansion-panel`,8)(11,`mat-expansion-panel-header`)(12,`mat-panel-title`,9),SS(13),Od(),aa(14,`mat-panel-description`),SS(15),Od()(),aa(16,`p`,5),SS(17),aa(18,`a`,10),SS(19,`WordNet`),Od(),SS(20,`. `),Od(),aa(21,`mat-checkbox`,11),My(`change`,function(i){return a.useBuiltInMorphology(i.checked)}),SS(22),Od(),aa(23,`p`,12),SS(24),Od(),aa(25,`div`,13)(26,`button`,14),My(`click`,function(){Qh(d);let i=tS(35);return Jh(i.click())}),aa(27,`mat-icon`),SS(28,`upload_file`),Od(),SS(29),Od(),aa(30,`button`,14),My(`click`,function(){Qh(d);let i=tS(37);return Jh(i.click())}),aa(31,`mat-icon`),SS(32,`upload_file`),Od(),SS(33),Od()()(),aa(34,`input`,15,0),My(`change`,function(i){return a.readMorphology(i)}),Od(),aa(36,`input`,15,1),My(`change`,function(i){return a.readMorphologyReplaceRules(i)}),Od(),aa(38,`input`,15,2),My(`change`,function(i){return a.readDictionary(i)}),Od()}t&2&&(Dm(2),Zy(a.messages().dictionarySettings.title),Dm(2),Zy(a.messages().dictionarySettings.info),Dm(5),Bd(` `,a.messages().dictionarySettings.importDictionary,` `),Dm(4),Zy(a.messages().dictionarySettings.morphology),Dm(2),Bd(` `,a.isBuiltInMorphologyUsed()?a.messages().dictionarySettings.builtIn:a.messages().dictionarySettings.importedFiles,` `),Dm(2),Bd(` `,a.messages().dictionarySettings.morphologyInfo,` `),Dm(4),wy(`checked`,a.isBuiltInMorphologyUsed()),Dm(),Bd(` `,a.messages().dictionarySettings.useBuiltInMorphology,` `),Dm(2),Zy(a.messages().dictionarySettings.ownFilesInfo),Dm(2),wy(`disabled`,a.isBuiltInMorphologyUsed()),Dm(3),Bd(` `,a.messages().dictionarySettings.importMorphology,` `),Dm(),wy(`disabled`,a.isBuiltInMorphologyUsed()),Dm(3),Bd(` `,a.messages().dictionarySettings.importMorphologyRules,` `),Dm(),wy(`accept`,a.accept),Dm(2),wy(`accept`,a.accept),Dm(2),wy(`accept`,a.accept))},dependencies:[I$1,$e$1,_,I,ge,ae,fn$1,Ie,gn$1,un,hn$2,Ce,Wt$1],styles:[`[_nghost-%COMP%]{display:contents}.morphology[_ngcontent-%COMP%]{--%NS%mat-expansion-container-shape: var(--%NS%mat-sys-corner-medium);--%NS%mat-expansion-container-background-color: var(--%NS%mat-sys-surface-container-low);--%NS%mat-expansion-header-text-font: inherit;--%NS%mat-expansion-container-text-tracking: normal;margin:0}.morphology-title[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-large)}.built-in-checkbox[_ngcontent-%COMP%]{margin-inline-start:-11px}.files-text[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}.morphology[_ngcontent-%COMP%]     .mat-expansion-panel-header, .morphology[_ngcontent-%COMP%]     .mat-expansion-panel-body{padding-inline:var(--%NS%padding-main)}`]})}}return n})();var bn=(()=>{class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-dictionary-settings`]],decls:2,vars:0,template:function(t,a){t&1&&Cy(0,`app-import-dictionary`)(1,`app-external-dictionary-settings`)},dependencies:[gn,hn],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-main)}`]})}}return n})();var Yn=(n,g)=>g.kind;function Zn(n,g){if(n&1&&(aa(0,`mat-error`),SS(1),Od()),n&2){let e=g.$implicit;Dm(),Zy(e.message)}}var fn=(()=>{class n{constructor(){this.messages=tn,this.link=VU.required(),this.linkTexts=$S(()=>tn().otherSettings.editorLinks[this.link().id]),this.editorLinksService=p(Mn$1),this.noticeService=p(bt),this.linkModel=WS(()=>({url:this.editorLinksService.getUrl(this.link().id)})),this.linkForm=li$1(this.linkModel,e=>{Ss(e.url,({value:t})=>{let a=t().trim();return!a||E(a)?null:{kind:`url`,message:tn().otherSettings.wrongLink}})})}save(){let e=this.linkForm.url();e.markAsTouched(),e.valid()&&this.saveUrl(e.value().trim())}restoreDefault(){this.saveUrl(this.link().defaultUrl)}saveUrl(e){this.editorLinksService.setUrl(this.link(),e),this.linkModel.set({url:e}),this.noticeService.show(tn().common.linkIsSaved)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-link-settings`]],inputs:{link:[1,`link`]},decls:18,vars:7,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`link`],[`matInput`,``,`type`,`url`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`keydown.enter`,`formField`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`],[`mat-button`,``,3,`click`]],template:function(t,a){t&1&&(aa(0,`mat-card`,0)(1,`h2`,1),SS(2),Od(),aa(3,`p`,2),SS(4),Od(),aa(5,`mat-form-field`,3)(6,`mat-label`),SS(7),Od(),aa(8,`input`,4),wC(),My(`keydown.enter`,function(){return a.save()}),Od(),aa(9,`mat-hint`),SS(10),Od(),$I(11,Zn,2,1,`mat-error`,null,Yn),Od(),aa(13,`div`,5)(14,`button`,6),My(`click`,function(){return a.save()}),SS(15),Od(),aa(16,`button`,7),My(`click`,function(){return a.restoreDefault()}),SS(17),Od()()()),t&2&&(Dm(2),Zy(a.linkTexts().title),Dm(2),Zy(a.linkTexts().info),Dm(3),Zy(a.linkTexts().linkLabel),Dm(),wy(`formField`,a.linkForm.url),IC(),Dm(2),Zy(a.messages().otherSettings.leaveEmpty),Dm(),zI(a.linkForm.url().errors()),Dm(4),Zy(a.messages().common.save),Dm(2),Zy(a.messages().common.restoreDefault))},dependencies:[Is,I$1,$e$1,_,I,en,Ji,ft,_e$1,ve$1,Et],styles:[`.link[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}`]})}}return n})();var Jn=(n,g)=>g.kind;function ei(n,g){if(n&1&&(aa(0,`mat-error`),SS(1),Od()),n&2){let e=g.$implicit;Dm(),Zy(e.message)}}var _n=(()=>{class n{constructor(){this.messages=tn,this.onlineTranslationService=p(La),this.noticeService=p(bt),this.textPlaceholder=it,this.urlModel=Ge({url:this.onlineTranslationService.urlTemplate()}),this.urlForm=li$1(this.urlModel,e=>{Ss(e.url,({value:t})=>Le(t().trim())?null:{kind:`url`,message:tn().otherSettings.wrongOnlineTranslationLink(it)})})}save(){let e=this.urlForm.url();e.markAsTouched(),e.valid()&&this.saveUrl(e.value().trim())}restoreDefault(){this.saveUrl(Ft)}saveUrl(e){this.onlineTranslationService.setUrlTemplate(e),this.urlModel.set({url:e}),this.noticeService.show(tn().common.linkIsSaved)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-online-translation-settings`]],decls:20,vars:9,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[3,`change`,`checked`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`link`],[`matInput`,``,`type`,`url`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`keydown.enter`,`formField`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`],[`mat-button`,``,3,`click`]],template:function(t,a){t&1&&(aa(0,`mat-card`,0)(1,`h2`,1),SS(2),Od(),aa(3,`p`,2),SS(4),Od(),aa(5,`mat-checkbox`,3),My(`change`,function(c){return a.onlineTranslationService.setIsOn(c.checked)}),SS(6),Od(),aa(7,`mat-form-field`,4)(8,`mat-label`),SS(9),Od(),aa(10,`input`,5),wC(),My(`keydown.enter`,function(){return a.save()}),Od(),aa(11,`mat-hint`),SS(12),Od(),$I(13,ei,2,1,`mat-error`,null,Jn),Od(),aa(15,`div`,6)(16,`button`,7),My(`click`,function(){return a.save()}),SS(17),Od(),aa(18,`button`,8),My(`click`,function(){return a.restoreDefault()}),SS(19),Od()()()),t&2&&(Dm(2),Zy(a.messages().otherSettings.onlineTranslation),Dm(2),Zy(a.messages().otherSettings.onlineTranslationInfo),Dm(),wy(`checked`,a.onlineTranslationService.isOn()),Dm(),Bd(` `,a.messages().otherSettings.showOnlineTranslation,` `),Dm(3),Zy(a.messages().otherSettings.onlineTranslationLink),Dm(),wy(`formField`,a.urlForm.url),IC(),Dm(2),Zy(a.messages().otherSettings.onlineTranslationHint(a.textPlaceholder)),Dm(),zI(a.urlForm.url().errors()),Dm(4),Zy(a.messages().common.save),Dm(2),Zy(a.messages().common.restoreDefault))},dependencies:[Is,I$1,$e$1,_,I,ge,ae,en,Ji,ft,_e$1,ve$1,Et],styles:[`.link[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}`]})}}return n})();var ti=(n,g)=>g.id;function ai(n,g){if(n&1&&Cy(0,`app-link-settings`,0),n&2){let e=g.$implicit;wy(`link`,e)}}var vn=(()=>{class n{constructor(){this.links=U}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-other-settings`]],decls:3,vars:0,consts:[[3,`link`]],template:function(t,a){t&1&&(Cy(0,`app-online-translation-settings`),$I(1,ai,1,1,`app-link-settings`,0,ti)),t&2&&(Dm(),zI(a.links))},dependencies:[fn,_n],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-main)}`]})}}return n})();function ni(n,g){if(n&1&&(aa(0,`a`,5,1),SS(2),Od()),n&2){let e=g.$implicit,t=tS(1),a=XI();wy(`routerLink`,e)(`active`,t.isActive),Dm(2),Bd(` `,a.messages().settings.tabs[e],` `)}}var yn=(()=>{class n{constructor(){this.messages=tn,this.tabs=[z.Appearance,z.Styles,z.Dictionary,z.Sync,z.Other]}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-settings`]],decls:8,vars:2,consts:[[`tabPanel`,``],[`routerLinkActive`,`routerLinkActive`],[1,`app-page`],[3,`title`],[`mat-tab-nav-bar`,``,`mat-stretch-tabs`,`false`,`animationDuration`,`0ms`,1,`tabs`,3,`tabPanel`],[`mat-tab-link`,``,`routerLinkActive`,``,3,`routerLink`,`active`],[1,`tab-panel`]],template:function(t,a){if(t&1&&(aa(0,`div`,2),Cy(1,`app-page-header`,3),aa(2,`nav`,4),$I(3,ni,3,3,`a`,5,UI),Od(),aa(5,`mat-tab-nav-panel`,6,0),Cy(7,`router-outlet`),Od()()),t&2){let d=tS(6);Dm(),wy(`title`,a.messages().settings.title),Dm(),wy(`tabPanel`,d),Dm(),zI(a.tabs)}},dependencies:[dn$1,Xe,ln$1,Je,yt$1,Pt$1,ko,fr],styles:[`.tab-panel[_ngcontent-%COMP%]{display:block}.tabs[_ngcontent-%COMP%]{width:0;min-width:100%}`]})}}return n})();function xt({hintKey:n}){return n?tn().stylesSettings.hints[n]:``}function ii(n,g){if(n&1){let e=KI();aa(0,`button`,4),My(`click`,function(){Qh(e);let a=XI();return Jh(a.valueChange.emit(``))}),aa(1,`mat-icon`),SS(2,`close`),Od()()}if(n&2){let e=XI();wy(`matTooltip`,e.messages().stylesSettings.reset),xd(`aria-label`,e.messages().stylesSettings.reset+`: `+e.label())}}function oi(n,g){if(n&1){let e=KI();aa(0,`button`,4),My(`click`,function(){Qh(e);let a=XI();return Jh(a.valueChange.emit(`none`))}),aa(1,`mat-icon`),SS(2,`hide_image`),Od()()}if(n&2){let e=XI();wy(`matTooltip`,e.messages().stylesSettings.noImage),xd(`aria-label`,e.messages().stylesSettings.noImage+`: `+e.label())}}var Sn=(()=>{class n{constructor(){this.messages=tn,this.setting=VU.required(),this.defaultValue=VU(``),this.image=VU(),this.valueChange=jU(),this.fileChange=jU(),this.label=$S(()=>tn().stylesSettings.labels[this.setting().labelKey]),this.hasDefaultImage=$S(()=>![``,`none`].includes(this.defaultValue())),this.placeholder=$S(()=>this.hasDefaultImage()?tn().stylesSettings.themeImage:tn().stylesSettings.noImage),this.text=$S(()=>{let{value:e}=this.setting();switch(e){case ut:return this.image()===void 0?tn().stylesSettings.loading:this.image()?.fileName??``;case`none`:return tn().stylesSettings.noImage;default:return e}}),this.hint=$S(()=>this.image()===null?tn().stylesSettings.fileIsNotFound:xt(this.setting()))}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-image-field`]],inputs:{setting:[1,`setting`],defaultValue:[1,`defaultValue`],image:[1,`image`]},outputs:{valueChange:`valueChange`,fileChange:`fileChange`},decls:14,vars:7,consts:[[`fileInput`,``],[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,1,`field`],[`matInput`,``,`readonly`,``,1,`text`,3,`click`,`keydown.enter`,`placeholder`,`value`],[`matSuffix`,``,1,`buttons`],[`mat-icon-button`,``,3,`click`,`matTooltip`],[`mat-icon-button`,``,3,`matTooltip`],[`type`,`file`,`accept`,`image/*`,1,`hidden-file-input`,3,`change`]],template:function(t,a){if(t&1){let d=KI();aa(0,`mat-form-field`,1)(1,`mat-label`),SS(2),Od(),aa(3,`input`,2),My(`click`,function(){Qh(d);let i=tS(13);return Jh(i.click())})(`keydown.enter`,function(){Qh(d);let i=tS(13);return Jh(i.click())}),Od(),aa(4,`span`,3)(5,`button`,4),My(`click`,function(){Qh(d);let i=tS(13);return Jh(i.click())}),aa(6,`mat-icon`),SS(7,`upload_file`),Od()(),jI(8,ii,3,2,`button`,5)(9,oi,3,2,`button`,5),Od(),aa(10,`mat-hint`),SS(11),Od()(),aa(12,`input`,6,0),My(`change`,function(i){return a.fileChange.emit(i)}),Od()}t&2&&(Dm(2),Zy(a.label()),Dm(),wy(`placeholder`,a.placeholder())(`value`,a.text()),Dm(2),wy(`matTooltip`,a.messages().stylesSettings.chooseFile),xd(`aria-label`,a.messages().stylesSettings.chooseFile+`: `+a.label()),Dm(3),BI(a.setting().value?8:a.hasDefaultImage()?9:-1),Dm(3),Zy(a.hint()))},dependencies:[I$1,S$1,Ce,Wt$1,en,Ji,ft,_e$1,ve$1,kt$1,Ge$1,ee$1],styles:[`.field[_ngcontent-%COMP%]{width:100%;--%NS%mat-form-field-outlined-input-text-placeholder-color: color-mix(in srgb, var(--%NS%mat-sys-on-surface) 45%, transparent)}.text[_ngcontent-%COMP%]{cursor:pointer;text-overflow:ellipsis}.buttons[_ngcontent-%COMP%]{display:flex}mat-hint[_ngcontent-%COMP%]{font-size:12px}`]})}}return n})();function kn(n){let g=`#000000`,e=document.createElement(`canvas`).getContext(`2d`);if(!e)return g;e.fillStyle=g,e.fillStyle=n;let t=String(e.fillStyle);if(t.startsWith(`#`))return t;let a=/^rgba\((\d+), (\d+), (\d+),/.exec(t)?.slice(1);return a?`#`+a.map(d=>Number(d).toString(16).padStart(2,`0`)).join(``):g}function ri(n,g){if(n&1){let e=KI();aa(0,`span`,5)(1,`input`,6),My(`input`,function(a){Qh(e);let d=XI();return Jh(d.changeValue(a.target.value))}),Od()()}if(n&2){let e=XI();jd(`background`,e.currentColor()),Dm(),wy(`value`,e.pickerColor()),xd(`aria-label`,e.messages().stylesSettings.chooseColor+`: `+e.label())}}function li(n,g){if(n&1&&(aa(0,`span`,3),SS(1),Od()),n&2){let e=XI();Dm(),Zy(e.messages().stylesSettings.pixels)}}function si(n,g){if(n&1){let e=KI();aa(0,`button`,7),My(`click`,function(){Qh(e);let a=XI();return Jh(a.changeValue(``))}),aa(1,`mat-icon`),SS(2,`close`),Od()()}if(n&2){let e=XI();xd(`aria-label`,e.messages().stylesSettings.reset+`: `+e.label())}}function di(n,g){n&1&&(aa(0,`mat-hint`),SS(1),Od()),n&2&&(Dm(),Zy(g))}var wn=(()=>{class n{constructor(){this.messages=tn,this.setting=VU.required(),this.defaultValue=VU(``),this.valueChange=jU(),this.label=$S(()=>tn().stylesSettings.labels[this.setting().labelKey]),this.isInPixels=$S(()=>!!this.setting().pixelLimits),this.draft=WS(()=>this.convertToText(this.setting().value)),this.placeholder=$S(()=>this.convertToText(this.defaultValue())),this.draftCssValue=$S(()=>{let e=this.draft().trim(),{cssProperty:t,pixelLimits:a}=this.setting();return e?a?oa(e,a):CSS.supports(t,e)?e:null:``}),this.hint=$S(()=>{let{value:e}=this.setting();return e&&!this.convertToText(e)?tn().stylesSettings.currentValue(e):xt(this.setting())}),this.hasColorPicker=$S(()=>[`color`,`background`].includes(this.setting().cssProperty)),this.currentColor=$S(()=>this.draftCssValue()||this.setting().value||this.defaultValue()),this.pickerColor=$S(()=>this.hasColorPicker()?kn(this.currentColor()):``),this.errorText=$S(()=>{let{pixelLimits:e}=this.setting();return e?tn().stylesSettings.wrongNumber(e.min,e.max):tn().stylesSettings.wrongCssValue}),this.errorStateMatcher={isErrorState:()=>this.draftCssValue()===null}}changeValue(e){this.draft.set(e);let t=this.draftCssValue();t!==null&&t!==this.setting().value&&this.valueChange.emit(t)}convertToText(e){return this.isInPixels()?$e(e):e}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-style-field`]],inputs:{setting:[1,`setting`],defaultValue:[1,`defaultValue`]},outputs:{valueChange:`valueChange`},decls:10,vars:10,consts:[[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,1,`field`],[`matPrefix`,``,1,`swatch`,3,`background`],[`matInput`,``,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`ngModelChange`,`errorStateMatcher`,`placeholder`,`ngModel`],[`matTextSuffix`,``],[`matSuffix`,``,`mat-icon-button`,``],[`matPrefix`,``,1,`swatch`],[`type`,`color`,1,`color-picker`,3,`input`,`value`],[`matSuffix`,``,`mat-icon-button`,``,3,`click`]],template:function(t,a){if(t&1&&(aa(0,`mat-form-field`,0)(1,`mat-label`),SS(2),Od(),jI(3,ri,2,4,`span`,1),aa(4,`input`,2),wC(),My(`ngModelChange`,function(c){return a.changeValue(c)}),Od(),jI(5,li,2,1,`span`,3),jI(6,si,3,1,`button`,4),jI(7,di,2,1,`mat-hint`),aa(8,`mat-error`),SS(9),Od()()),t&2){let d;Dm(2),Zy(a.label()),Dm(),BI(a.hasColorPicker()?3:-1),Dm(),wy(`errorStateMatcher`,a.errorStateMatcher)(`placeholder`,a.placeholder())(`ngModel`,a.draft()),xd(`inputmode`,a.isInPixels()?`numeric`:null),IC(),Dm(),BI(a.isInPixels()?5:-1),Dm(),BI(a.draft()||a.setting().value?6:-1),Dm(),BI((d=a.hint())?7:-1,d),Dm(2),Zy(a.errorText())}},dependencies:[Ki,nn,qi$1,Gr,I$1,S$1,Ce,Wt$1,en,Ji,ft,_e$1,ve$1,Et,zt,kt$1],styles:[`.field[_ngcontent-%COMP%]{width:100%;--%NS%mat-form-field-outlined-input-text-placeholder-color: color-mix(in srgb, var(--%NS%mat-sys-on-surface) 45%, transparent)}.swatch[_ngcontent-%COMP%]{position:relative;display:block;width:28px;height:28px;margin:0 var(--%NS%padding-small) 0 12px;border:1px solid var(--%NS%mat-sys-outline);border-radius:50%}.swatch[_ngcontent-%COMP%]:focus-within{outline:2px solid var(--%NS%color-primary);outline-offset:2px}.color-picker[_ngcontent-%COMP%]{position:absolute;inset:0;width:100%;height:100%;padding:0;opacity:0;cursor:pointer}mat-hint[_ngcontent-%COMP%], mat-error[_ngcontent-%COMP%]{font-size:12px}`]})}}return n})();var xn=(()=>{class n{constructor(){this.styles=VU.required()}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-styles-preview`]],inputs:{styles:[1,`styles`]},decls:23,vars:2,consts:[[1,`preview`],[`aria-hidden`,`true`,1,`tools`],[1,`primary`],[1,`accent`],[1,`warn`],[1,`page`],[1,`header`],[1,`paragraph`,`current`],[1,`translation`],[1,`paragraph`,`marked`],[1,`dictionary`],[1,`term`]],template:function(t,a){t&1&&(aa(0,`div`,0)(1,`div`,1)(2,`mat-icon`,2),SS(3,`home`),Od(),aa(4,`mat-icon`,3),SS(5,`star`),Od(),aa(6,`mat-icon`,4),SS(7,`delete`),Od()(),aa(8,`div`,5)(9,`div`,6),SS(10,`Chapter 1`),Od(),aa(11,`p`,7)(12,`span`),SS(13,`The rain had stopped by morning.`),Od(),aa(14,`span`,8),SS(15,` La pluie avait cessé au matin.`),Od()(),aa(16,`p`,9),SS(17,`She opened the window and listened to the quiet street.`),Od()(),aa(18,`div`,10)(19,`div`,11),SS(20,`listen`),Od(),aa(21,`div`),SS(22,`to give attention to a sound`),Od()()()),t&2&&pS(a.styles())},dependencies:[Ce,Wt$1],styles:[`.preview[_ngcontent-%COMP%]{overflow:hidden;border-radius:4px;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);font-family:var(--%NS%font-family);color:var(--%NS%font-color-main);overflow-wrap:break-word}.tools[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:var(--%NS%padding-main);padding:var(--%NS%padding-small);box-shadow:0 1px var(--%NS%mat-sys-outline)}.primary[_ngcontent-%COMP%]{color:var(--%NS%color-primary)}.accent[_ngcontent-%COMP%]{color:var(--%NS%color-accent)}.warn[_ngcontent-%COMP%]{color:var(--%NS%color-warn)}.page[_ngcontent-%COMP%]{box-sizing:border-box;max-width:var(--%NS%max-book-width);margin:0 auto;padding:var(--%NS%padding-main);font-size:var(--%NS%font-size-original-text)}.header[_ngcontent-%COMP%]{padding:var(--%NS%padding-small);text-align:center;color:var(--%NS%font-color-accent);background:var(--%NS%background-color-accent)}.paragraph[_ngcontent-%COMP%]{margin:var(--%NS%padding-main) 0 0;padding:var(--%NS%padding-small)}.paragraph.current[_ngcontent-%COMP%]{outline:2px solid var(--%NS%color-accent)}.paragraph.marked[_ngcontent-%COMP%]{border-left:2px solid var(--%NS%color-primary)}.translation[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-translation-text);color:var(--%NS%font-color-translation)}.dictionary[_ngcontent-%COMP%]{padding:var(--%NS%padding-main);border-top:1px solid var(--%NS%mat-sys-outline-variant);font-size:var(--%NS%dictionary-main-font-size)}.term[_ngcontent-%COMP%]{font-size:var(--%NS%dictionary-header-font-size);font-weight:700}`]})}}return n})();var ci=(n,g)=>g.id;var mi=(n,g)=>g.cssVariable;function pi(n,g){if(n&1){let e=KI();aa(0,`app-image-field`,12),My(`valueChange`,function(a){Qh(e);let d=XI().$implicit,c=XI(2);return Jh(c.customStylesService.setStyle(d.cssVariable,a))})(`fileChange`,function(a){Qh(e);let d=XI(3);return Jh(d.importBackgroundImage(a))}),Od()}if(n&2){let e=XI().$implicit,t=XI(2);wy(`setting`,e)(`defaultValue`,t.defaultValues()[e.cssVariable])(`image`,t.customStylesService.backgroundImage())}}function ui(n,g){if(n&1){let e=KI();aa(0,`app-style-field`,13),My(`valueChange`,function(a){Qh(e);let d=XI().$implicit,c=XI(2);return Jh(c.customStylesService.setStyle(d.cssVariable,a))}),Od()}if(n&2){let e=XI().$implicit,t=XI(2);wy(`setting`,e)(`defaultValue`,t.defaultValues()[e.cssVariable])}}function gi(n,g){if(n&1&&jI(0,pi,1,3,`app-image-field`,10)(1,ui,1,2,`app-style-field`,11),n&2){let e=g.$implicit;BI(e.cssProperty===`background-image`?0:1)}}function hi(n,g){if(n&1&&(aa(0,`h3`,8),SS(1),Od(),aa(2,`div`,9),$I(3,gi,2,1,null,null,mi),Od()),n&2){let e=g.$implicit,t=XI();Dm(),Zy(t.messages().stylesSettings.groups[e.id]),Dm(2),zI(e.settings)}}var Cn=(()=>{class n{constructor(){this.messages=tn,this.customStylesService=p(fa),this.themeService=p(D),this.fileImportService=p(N),this.groups=$S(()=>la.map(e=>({id:e,settings:this.customStylesService.customStyles().filter(t=>t.group===e)}))),this.defaultValues=$S(()=>(this.themeService.activeThemeId(),Object.fromEntries(gt$1.map(({cssVariable:e})=>[e,this.getDefaultValue(e)])))),this.hasCustomStyles=$S(()=>this.customStylesService.customStyles().some(({value:e})=>e)),this.defaultStyles=getComputedStyle(document.body)}importBackgroundImage(e){this.fileImportService.importChosenImage(e,t=>this.customStylesService.setBackgroundImage$(t))}getDefaultValue(e){return this.defaultStyles.getPropertyValue(e).trim().replace(/\s+/g,` `)}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-styles-settings`]],decls:19,vars:8,consts:[[1,`layout`],[1,`page-card`,`preview`],[1,`card-title`],[3,`styles`],[1,`page-card`],[1,`top`],[`mat-button`,``,1,`warn-button`,3,`click`,`disabled`],[1,`info-text`],[1,`group-title`],[1,`fields`],[3,`setting`,`defaultValue`,`image`],[3,`setting`,`defaultValue`],[3,`valueChange`,`fileChange`,`setting`,`defaultValue`,`image`],[3,`valueChange`,`setting`,`defaultValue`]],template:function(t,a){t&1&&(aa(0,`div`,0)(1,`mat-card`,1)(2,`h2`,2),SS(3),Od(),Cy(4,`app-styles-preview`,3),Od(),aa(5,`mat-card`,4)(6,`div`,5)(7,`h2`,2),SS(8),Od(),aa(9,`button`,6),My(`click`,function(){return a.customStylesService.resetStyles()}),SS(10),Od()(),aa(11,`p`,7),SS(12),Od(),aa(13,`p`,7),SS(14),aa(15,`strong`),SS(16),Od()(),$I(17,hi,5,1,null,null,ci),Od()()),t&2&&(Dm(3),Zy(a.messages().stylesSettings.preview),Dm(),wy(`styles`,a.customStylesService.customStyleMap()),Dm(4),Zy(a.messages().stylesSettings.title),Dm(),wy(`disabled`,!a.hasCustomStyles()),Dm(),Bd(` `,a.messages().stylesSettings.resetStyles,` `),Dm(2),Zy(a.messages().stylesSettings.valuesInfo),Dm(2),Bd(` `,a.messages().stylesSettings.modesInfo,` `),Dm(2),Zy(a.messages().stylesSettings.changedMode[a.themeService.activeMode()]),Dm(),zI(a.groups()))},dependencies:[I$1,$e$1,_,I,Sn,wn,xn],styles:[`.layout[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--%NS%padding-main)}@media(min-width:1000px){.layout[_ngcontent-%COMP%]{grid-template-columns:minmax(0,3fr) minmax(0,2fr);align-items:start}}@media(min-width:1000px){.preview[_ngcontent-%COMP%]{order:1;position:sticky;top:var(--%NS%padding-main)}}.top[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:var(--%NS%padding-small)}.fields[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));gap:var(--%NS%padding-large) var(--%NS%padding-main)}`]})}}return n})();var bi=new v(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var Ct=class{source;checked;constructor(g,e){this.source=g,this.checked=e}};var Wt=(()=>{class n{_elementRef=p(ee);_focusMonitor=p(E_);_changeDetectorRef=p(gv);defaults=p(bi);_injector=p(W);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new Ct(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=l3();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new X;toggleChange=new X;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){p(wn$1).load(Pt);let e=p(new lv(`tabindex`),{optional:!0}),t=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=t.color||`accent`,this.id=this._uniqueId=p(vi).getId(`mat-mdc-slide-toggle-`),this.hideIcon=t.hideIcon??!1,this.disabledInteractive=t.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get(Qn$1,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new Ct(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`switch`],t=[`*`];function a(d,c){d&1&&(aa(0,`span`,11),dp(),aa(1,`svg`,13),Cy(2,`path`,14),Od(),aa(3,`svg`,15),Cy(4,`path`,16),Od()())}return Qr({type:n,selectors:[[`mat-slide-toggle`]],viewQuery:function(c,i){if(c&1&&Ld(e,5),c&2){let S;ky(S=Py())&&(i._switchElement=S.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(c,i){c&2&&(Ty(`id`,i.id),xd(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),mS(i.color?`mat-`+i.color:``),Vd(`mat-mdc-slide-toggle-focused`,i._focused)(`mat-mdc-slide-toggle-checked`,i.checked)(`mat-slide-toggle-full-width`,i.fullWidth)(`_mat-animation-noopable`,i._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,qe],color:`color`,disabled:[2,`disabled`,`disabled`,qe],fullWidth:[2,`fullWidth`,`fullWidth`,qe],disableRipple:[2,`disableRipple`,`disableRipple`,qe],tabIndex:[2,`tabIndex`,`tabIndex`,d=>d==null?0:$U(d)],checked:[2,`checked`,`checked`,qe],hideIcon:[2,`hideIcon`,`hideIcon`,qe],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[ba([{provide:de,useExisting:hs(()=>n),multi:!0},{provide:j,useExisting:n,multi:!0}]),ir],ngContentSelectors:t,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(c,i){if(c&1&&(xy(),aa(0,`div`,1)(1,`button`,2,0),My(`click`,function(){return i._handleClick()}),Cy(3,`div`,3)(4,`span`,4),aa(5,`span`,5)(6,`span`,6)(7,`span`,7),Cy(8,`span`,8),Od(),aa(9,`span`,9),Cy(10,`span`,10),Od(),jI(11,a,5,0,`span`,11),Od()()(),aa(12,`label`,12),My(`click`,function(Pe){return Pe.stopPropagation()}),Ry(13),Od()()),c&2){let S=tS(2);wy(`labelPosition`,i.labelPosition),Dm(),Vd(`mdc-switch--selected`,i.checked)(`mdc-switch--unselected`,!i.checked)(`mdc-switch--checked`,i.checked)(`mdc-switch--disabled`,i.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,i.disabledInteractive),wy(`tabIndex`,i.disabled&&!i.disabledInteractive?-1:i.tabIndex)(`disabled`,i.disabled&&!i.disabledInteractive),xd(`id`,i.buttonId)(`name`,i.name)(`aria-label`,i.ariaLabel)(`aria-labelledby`,i._getAriaLabelledBy())(`aria-describedby`,i.ariaDescribedby)(`aria-required`,i.required||null)(`aria-checked`,i.checked)(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null),Dm(9),wy(`matRippleTrigger`,S)(`matRippleDisabled`,i.disableRipple||i.disabled)(`matRippleCentered`,!0),Dm(),BI(i.hideIcon?-1:11),Dm(),wy(`for`,i.buttonId),xd(`id`,i._labelId)}},dependencies:[fe,g],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return n})();var Mn=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ve({type:n});static ɵinj=ue({imports:[Wt,wf]})}return n})();var In=(()=>{class n{constructor(){this.messages=tn,this.syncPositionService=p(hn$1),this.syncUrl=Ge(localStorage.getItem(this.syncPositionService.syncUrlLocalStorageKey)||`http://localhost:3003`),this.isSyncOn=Ge(!!localStorage.getItem(this.syncPositionService.syncIsOnStorageKey))}save(){localStorage.setItem(this.syncPositionService.syncUrlLocalStorageKey,this.syncUrl().trim()),localStorage.setItem(this.syncPositionService.syncIsOnStorageKey,this.isSyncOn()?`true`:``),window.location.reload()}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=Qr({type:n,selectors:[[`app-sync-settings`]],decls:16,vars:8,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[1,`toggle`,3,`ngModelChange`,`ngModel`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`matInput`,``,`type`,`url`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`ngModelChange`,`ngModel`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`]],template:function(t,a){t&1&&(aa(0,`mat-card`,0)(1,`h2`,1),SS(2),Od(),aa(3,`p`,2),SS(4),Od(),aa(5,`mat-slide-toggle`,3),wC(),Jy(`ngModelChange`,function(c){return AS(a.isSyncOn,c)||(a.isSyncOn=c),c}),SS(6),Od(),aa(7,`mat-form-field`,4)(8,`mat-label`),SS(9),Od(),aa(10,`input`,5),wC(),Jy(`ngModelChange`,function(c){return AS(a.syncUrl,c)||(a.syncUrl=c),c}),Od()(),aa(11,`div`,6)(12,`button`,7),My(`click`,function(){return a.save()}),SS(13),Od(),aa(14,`span`,2),SS(15),Od()()()),t&2&&(Dm(2),Zy(a.messages().syncSettings.title),Dm(2),Zy(a.messages().syncSettings.info),Dm(),Qy(`ngModel`,a.isSyncOn),IC(),Dm(),Zy(a.messages().syncSettings.syncPosition),Dm(3),Zy(a.messages().syncSettings.serverUrl),Dm(),Qy(`ngModel`,a.syncUrl),IC(),Dm(3),Zy(a.messages().common.apply),Dm(2),Zy(a.messages().syncSettings.pageWillBeReloaded))},dependencies:[Ki,nn,qi$1,Gr,I$1,$e$1,_,I,en,Ji,ft,_e$1,Mn,Wt],styles:[`.toggle[_ngcontent-%COMP%]{margin:var(--%NS%padding-small) 0 var(--%NS%padding-large)}`]})}}return n})();var js=[{path:``,component:yn,children:[{path:z.Appearance,component:pn},{path:z.Styles,component:Cn},{path:z.Dictionary,component:bn},{path:z.Sync,component:In},{path:z.Other,component:vn},{path:`**`,redirectTo:z.Appearance}]}];export{js as settingsRoutes};