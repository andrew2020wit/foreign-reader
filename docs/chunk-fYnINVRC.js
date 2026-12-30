import{n as ge,t as ae}from"./chunk-DDNvC_uG.js";import{_ as zt,a as _n,c as da$1,d as it,f as mn,g as va$1,h as ta,i as We,m as sa,n as Na$1,o as _t,r as Pe,s as cn,t as Je,u as gt$1}from"./chunk-DR4HYb7h.js";import{a as ca$1,c as ta$1,i as aa,l as we,n as Lt,o as ea$1,s as na,t as Ft,u as yn}from"./chunk-DaJpfv1w.js";import{n as o,t as h}from"./chunk-BUurSTBi.js";import{n as _,t as I}from"./chunk-C_1B1fng.js";import{n as N,t as E}from"./chunk-Ceq00Stb.js";import"./chunk-CexNj4yF.js";import{n as oe}from"./chunk-ikiNb9a1.js";import{An as ay,Ar as ne,At as Ne,B as $g,Br as pi,C as Ue,Cr as ma,Ct as Kh,Di as ya$1,Dr as nS,E as We$1,Ei as yU,Er as my,Et as Ly,Fr as or,G as BI,Gn as fU,Ir as p,It as QI,J as Cd,Jn as fy,Jr as rm,Jt as Sd,Lr as pI,Ni as zi,O as ke,On as af,Or as na$1,Ot as MW,Q as Dy,Sn as _d,Sr as mI,Ti as yS,Tn as _y,Tt as Lh,Un as fI,Ur as qe,X as Dc,Xn as gS,Xt as TI,Yn as gI,Yr as ro,Zr as sy,Zt as Td,_ as Fn$1,_r as ky,a as ko,ai as uI,b as Je$1,bt as Jy,ci as uo,cn as Xr,cr as hy,dr as ir,dt as Ga$1,ei as t_,en as UI,er as ge$1,ft as Ge,gi as wI,gt as Id,hi as vy,hn as Yy,hr as jy,it as Ed,j as yn$1,ji as yy,jn as bI,l as D$1,li as uy,lt as F,m as o$1,n as Pt,nn as W,nr as hU,o as ee,p as k,pr as jh,r as fr,rn as X,st as En$1,ti as tn,tr as hI,tt as EI,u as S,vt as J,w as Ut,wn as _n$1,wt as Kw,xn as _a$1,xr as ls,yi as we$1,yn as _$1,zt as Qw}from"./main-UFNGIHGU.js";import{a as m,i as l,o as x,t as L}from"./chunk-CD15DlFe.js";import{t as g}from"./chunk-DyGQ__4L.js";import{C as ti$1,_ as ki,a as Oe,c as We$2,d as Xo,g as je,h as ii$1,i as Ko,n as Ci,p as Yo,w as wi}from"./chunk-BtNZsX2P.js";import{_ as qi,a as Nn,c as Ss,d as de,f as j,h as nn,i as Ki,m as li,n as Gr,r as Is,s as Qn$1,u as Ur,y as zi$1}from"./chunk-BFfnbHBG.js";import{t as yt}from"./chunk-D9QOIQmK.js";import{i as ee$1,n as Ge$1,r as Wt,t as Ce}from"./chunk-CjNTHmVB.js";import{n as S$1,t as I$1}from"./chunk-D3gohsx-.js";var D;(function(t){t.Appearance=`appearance`,t.Styles=`styles`,t.Dictionary=`dictionary`,t.Sync=`sync`,t.Other=`other`})(D||(D={}));var Tn=new _$1(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var En=new _$1(`MatButtonToggleGroup`);var la={provide:de,useExisting:ls(()=>mt),multi:!0};var et=class{source;value;constructor(d,e){this.source=d,this.value=e}};var mt=(()=>{class t{_changeDetector=p(Jy);_dir=p(ro,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=p(pi).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(n=>n.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new X;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new X;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=p(Tn,{optional:!0});this.appearance=e&&e.appearance?e.appearance:`standard`,this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new h(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||Ga$1(e))return;let a=e.target.id,c=this._buttonToggles.toArray().findIndex(l=>l.buttonId===a),m=null;switch(e.keyCode){case 32:case 13:m=this._buttonToggles.get(c)||null;break;case 38:m=this._getNextButton(c,-1);break;case 37:m=this._getNextButton(c,this.dir===`ltr`?-1:1);break;case 40:m=this._getNextButton(c,1);break;case 39:m=this._getNextButton(c,this.dir===`ltr`?1:-1);break;default:return}m&&(e.preventDefault(),m._onButtonClick(),m.focus())}_emitChangeEvent(e){let n=new et(e,this.value);this._rawValue=n.value,this._controlValueAccessorChangeFn(n.value),this.change.emit(n)}_syncButtonToggle(e,n,a=!1,c=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?n?this._selectionModel.select(e):this._selectionModel.deselect(e):c=!0,c?Promise.resolve().then(()=>this._updateModelValue(e,a)):this._updateModelValue(e,a)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(n=>e.value!=null&&n===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let n=this._buttonToggles.get(e);if(!n.disabled){n.tabIndex=0;break}}}_getNextButton(e,n){let a=this._buttonToggles;for(let c=1;c<=a.length;c++){let m=(e+n*c+a.length)%a.length,l=a.get(m);if(l&&!l.disabled)return l}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let n=this._buttonToggles.toArray();if(this.multiple&&e?(this._clearSelection(),e.forEach(a=>this._selectValue(a,n))):(this._clearSelection(),this._selectValue(e,n)),!this.multiple&&n.every(a=>a.tabIndex===-1)){for(let a of n)if(!a.disabled){a.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,n){for(let a of n)if(a.value===e){a.checked=!0,this._selectionModel.select(a),this.multiple||(a.tabIndex=0);break}}_updateModelValue(e,n){n&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static ɵfac=function(n){return new(n||t)};static ɵdir=ge$1({type:t,selectors:[[`mat-button-toggle-group`]],contentQueries:function(n,a,c){if(n&1&&vy(c,tt,5),n&2){let m;_y(m=Dy())&&(a._buttonToggles=m)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(n,a){n&1&&hy(`keydown`,function(m){return a._keydown(m)}),n&2&&(_d(`role`,a.multiple?`group`:`radiogroup`)(`aria-disabled`,a.disabled),Sd(`mat-button-toggle-vertical`,a.vertical)(`mat-button-toggle-group-appearance-standard`,a.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,qe],value:`value`,multiple:[2,`multiple`,`multiple`,qe],disabled:[2,`disabled`,`disabled`,qe],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,qe],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,qe]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[_a$1([la,{provide:En,useExisting:t}])]})}return t})();var tt=(()=>{class t{_changeDetectorRef=p(Jy);_elementRef=p(J);_focusMonitor=p(t_);_idGenerator=p(pi);_animationDisabled=MW();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new X;constructor(){p(En$1).load(Ut);let e=p(En,{optional:!0}),n=p(new Yy(`tabindex`),{optional:!0})||``,a=p(Tn,{optional:!0});this._tabIndex=Ge(parseInt(n)||0),this.buttonToggleGroup=e,this._appearance=a&&a.appearance?a.appearance:`standard`,this._disabledInteractive=a?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let n=this.buttonToggleGroup._buttonToggles.find(a=>a.tabIndex===0);n&&(n.tabIndex=-1),this.tabIndex=0}this.change.emit(new et(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[`button`],n=[`*`];function a(c,m){if(c&1&&(na$1(0,`div`,2),ay(1,`mat-pseudo-checkbox`,6),Ed()),c&2){let l=wI();rm(),sy(`disabled`,l.disabled)}}return Xr({type:t,selectors:[[`mat-button-toggle`]],viewQuery:function(m,l){if(m&1&&Cd(e,5),m&2){let I;_y(I=Dy())&&(l._buttonElement=I.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(m,l){m&1&&hy(`focus`,function(){return l.focus()}),m&2&&(_d(`aria-label`,null)(`aria-labelledby`,null)(`id`,l.id)(`name`,null),Sd(`mat-button-toggle-standalone`,!l.buttonToggleGroup)(`mat-button-toggle-checked`,l.checked)(`mat-button-toggle-disabled`,l.disabled)(`mat-button-toggle-disabled-interactive`,l.disabledInteractive)(`mat-button-toggle-appearance-standard`,l.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,qe],appearance:`appearance`,checked:[2,`checked`,`checked`,qe],disabled:[2,`disabled`,`disabled`,qe],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:n,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(m,l){if(m&1&&(my(),na$1(0,`button`,1,0),hy(`click`,function(){return l._onButtonClick()}),uI(2,a,2,1,`div`,2),na$1(3,`span`,3),yy(4),Ed()(),ay(5,`span`,4)(6,`span`,5)),m&2){let I=TI(1);sy(`id`,l.buttonId)(`disabled`,l.disabled&&!l.disabledInteractive||null),_d(`role`,l.isSingleSelector()?`radio`:`button`)(`tabindex`,l.disabled&&!l.disabledInteractive?-1:l.tabIndex)(`aria-pressed`,l.isSingleSelector()?null:l.checked)(`aria-checked`,l.isSingleSelector()?l.checked:null)(`name`,l._getButtonName())(`aria-label`,l.ariaLabel)(`aria-labelledby`,l.ariaLabelledby)(`aria-disabled`,l.disabled&&l.disabledInteractive?`true`:null),rm(2),fI(l.buttonToggleGroup&&(!l.buttonToggleGroup.multiple&&!l.buttonToggleGroup.hideSingleSelectionIndicator||l.buttonToggleGroup.multiple&&!l.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),rm(4),sy(`matRippleTrigger`,I)(`matRippleDisabled`,l.disableRipple||l.disabled)}},dependencies:[yn$1,ii$1],styles:[`.mat-button-toggle-standalone,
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
`],encapsulation:2})})()}return t})();var Dn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Ne({type:t});static ɵinj=we$1({imports:[tt,af]})}return t})();var nt=class{source;value;constructor(d,e){this.source=d,this.value=e}};var da={provide:de,useExisting:ls(()=>gt),multi:!0};var Fn=new _$1(`MatRadioGroup`);var ca=new _$1(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})});var gt=(()=>{class t{_changeDetector=p(Jy);_value=null;_name=p(pi).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new X;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(n=>{n.checked=this.value===n.value,n.checked&&(this._selected=n)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new nt(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(n){return new(n||t)};static ɵdir=ge$1({type:t,selectors:[[`mat-radio-group`]],contentQueries:function(n,a,c){if(n&1&&vy(c,at,5),n&2){let m;_y(m=Dy())&&(a._radios=m)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,qe],required:[2,`required`,`required`,qe],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[_a$1([da,{provide:Fn,useExisting:t}])]})}return t})();var at=(()=>{class t{_elementRef=p(J);_changeDetector=p(Jy);_focusMonitor=p(t_);_radioDispatcher=p(o);_defaultOptions=p(ca,{optional:!0});_ngZone=p(F);_renderer=p(_n$1);_uniqueId=p(pi).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new X;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=MW();_injector=p(W);constructor(){p(En$1).load(Ut);let e=p(Fn,{optional:!0}),n=p(new Yy(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,n&&(this.tabIndex=yU(n,0))}focus(e,n){n?this._focusMonitor.focusVia(this._inputElement,n,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,n)=>{e!==this.id&&n===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new nt(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let n=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),n&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,n;if(!e||!e.selected||this.disabled?n=this.tabIndex:n=e.selected===this?this.tabIndex:-1,n!==this._previousTabIndex){let a=this._inputElement?.nativeElement;a&&(a.setAttribute(`tabindex`,n+``),this._previousTabIndex=n,ir(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===a&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===a&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[`input`],n=[`formField`];return Xr({type:t,selectors:[[`mat-radio-button`]],viewQuery:function(m,l){if(m&1&&Cd(e,5)(n,7,J),m&2){let I;_y(I=Dy())&&(l._inputElement=I.first),_y(I=Dy())&&(l._rippleTrigger=I.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(m,l){m&1&&hy(`focus`,function(){return l._inputElement.nativeElement.focus()}),m&2&&(_d(`id`,l.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),Sd(`mat-primary`,l.color===`primary`)(`mat-accent`,l.color===`accent`)(`mat-warn`,l.color===`warn`)(`mat-mdc-radio-checked`,l.checked)(`mat-mdc-radio-disabled`,l.disabled)(`mat-mdc-radio-disabled-interactive`,l.disabledInteractive)(`_mat-animation-noopable`,l._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,qe],tabIndex:[2,`tabIndex`,`tabIndex`,c=>c==null?0:yU(c)],checked:[2,`checked`,`checked`,qe],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,qe],required:[2,`required`,`required`,qe],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(m,l){m&1&&(my(),na$1(0,`label`,2,0)(2,`span`,3),ay(3,`span`,4),na$1(4,`input`,5,1),hy(`change`,function(lt){return l._onInputInteraction(lt)}),Ed(),na$1(6,`span`,6),ay(7,`span`,7)(8,`span`,8),Ed(),na$1(9,`span`,9),ay(10,`span`,10),Ed()(),na$1(11,`span`,11),yy(12),Ed()()),m&2&&(sy(`labelPosition`,l.labelPosition)(`for`,l.inputId),rm(2),Sd(`mdc-radio--disabled`,l.disabled),rm(2),sy(`id`,l.inputId)(`checked`,l.checked)(`disabled`,l.disabled&&!l.disabledInteractive)(`required`,l.required),_d(`name`,l.name)(`value`,l.value)(`aria-label`,l.ariaLabel)(`aria-labelledby`,l.ariaLabelledby)(`aria-describedby`,l.ariaDescribedby)(`aria-disabled`,l.disabled&&l.disabledInteractive?`true`:null),rm(5),sy(`matRippleTrigger`,l._rippleTrigger.nativeElement)(`matRippleDisabled`,l._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[yn$1,g],styles:[`.mat-mdc-radio-button {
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
`],encapsulation:2})})()}return t})();var zn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Ne({type:t});static ɵinj=we$1({imports:[at,af]})}return t})();var ga=(t,d)=>d.code;function ua(t,d){if(t&1&&(na$1(0,`mat-option`,6),QI(1),Ed()),t&2){let e=d.$implicit;sy(`value`,e.code)(`lang`,e.code),rm(),ky(e.name)}}var Rn=(()=>{class t{constructor(){this.messages=We$1,this.interfaceLanguageService=p(k),this.noticeService=p(ee),this.languages=o$1,this.systemLanguageName=o$1.find(({code:e})=>e===this.interfaceLanguageService.systemLanguage)?.name??``}async choose(e){await this.interfaceLanguageService.choose(e)||this.noticeService.error(We$1().languageSettings.cannotLoad)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-language-settings`]],decls:11,vars:3,consts:[[1,`page-card`],[`id`,`language-title`,1,`card-title`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`language`],[`matPrefix`,``],[`aria-labelledby`,`language-title`,3,`selectionChange`,`value`],[`value`,`default`],[3,`value`,`lang`]],template:function(n,a){n&1&&(na$1(0,`mat-card`,0)(1,`h2`,1),QI(2),Ed(),na$1(3,`mat-form-field`,2)(4,`mat-icon`,3),QI(5,`language`),Ed(),na$1(6,`mat-select`,4),hy(`selectionChange`,function(m){return a.choose(m.value)}),na$1(7,`mat-option`,5),QI(8),Ed(),gI(9,ua,2,3,`mat-option`,6,ga),Ed()()()),n&2&&(rm(2),ky(a.messages().languageSettings.title),rm(4),sy(`value`,a.interfaceLanguageService.choice()),rm(2),ky(a.messages().languageSettings.default(a.systemLanguageName)),rm(),mI(a.languages))},dependencies:[_,I,Ce,Wt,yn,ti$1,ki,Ft,Oe],styles:[`.language[_ngcontent-%COMP%]{width:min(320px,100%)}`]})}}return t})();var pa=(t,d)=>d.mode;var ba=(t,d)=>d.id;function ha(t,d){if(t&1&&(na$1(0,`mat-button-toggle`,3),QI(1),Ed()),t&2){let e=d.$implicit,n=wI();sy(`value`,e),rm(),ky(n.messages().appearanceSettings.modes[e])}}function _a(t,d){if(t&1&&(na$1(0,`p`,4),QI(1),na$1(2,`a`,5),QI(3),Ed(),QI(4,`. `),Ed()),t&2){let e=wI();rm(),Td(` `,e.messages().appearanceSettings.customColors,` `),rm(),sy(`routerLink`,e.stylesPath),rm(),ky(e.messages().settings.tabs.styles)}}function fa(t,d){if(t&1&&(na$1(0,`span`,7),QI(1),Ed()),t&2){let e=wI(2);rm(),ky(e.messages().appearanceSettings.inUse)}}function va(t,d){if(t&1&&(na$1(0,`mat-radio-button`,9)(1,`span`,10)(2,`span`,11)(3,`span`),QI(4,`Text`),Ed(),na$1(5,`span`,12),QI(6,`Texte`),Ed(),ay(7,`span`,13)(8,`span`,14),Ed(),QI(9),Ed()()),t&2){let e=d.$implicit,n=wI(2);sy(`value`,e.id),rm(2),_d(`data-theme`,e.id),rm(7),Td(` `,n.messages().appearanceSettings.themes[e.labelKey],` `)}}function ya(t,d){if(t&1){let e=bI();na$1(0,`h3`,6),QI(1),uI(2,fa,2,1,`span`,7),Ed(),na$1(3,`mat-radio-group`,8),hy(`change`,function(a){let c=Lh(e).$implicit,m=wI();return jh(m.themeService.setThemeId(c.mode,a.value))}),gI(4,va,10,3,`mat-radio-button`,9,ba),Ed()}if(t&2){let e=d.$implicit,n=wI();sy(`id`,e.mode+`-theme-title`),rm(),Td(` `,n.messages().appearanceSettings.themeGroups[e.mode],` `),rm(),fI(n.themeService.activeMode()===e.mode?2:-1),rm(),sy(`value`,n.themeService.themeIds()[e.mode]),_d(`aria-labelledby`,e.mode+`-theme-title`),rm(),mI(e.themes)}}var On=(()=>{class t{constructor(){this.messages=We$1,this.themeService=p(D$1),this.customStylesService=p(va$1),this.stylesPath=`../${D.Styles}`,this.modes=[`system`,`light`,`dark`],this.groups=[this.createGroup(`light`),this.createGroup(`dark`)]}createGroup(e){return{mode:e,themes:S.filter(n=>n.mode===e)}}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-appearance-settings`]],decls:10,vars:3,consts:[[1,`page-card`],[`id`,`mode-title`,1,`card-title`],[`aria-labelledby`,`mode-title`,`hideSingleSelectionIndicator`,``,1,`modes`,3,`change`,`value`],[3,`value`],[1,`info`,`info-text`],[3,`routerLink`],[1,`group-title`,3,`id`],[1,`active-mark`],[1,`themes`,3,`change`,`value`],[1,`theme`,3,`value`],[1,`theme-content`],[`aria-hidden`,`true`,1,`sample`],[1,`sample-translation`],[1,`sample-primary`],[1,`sample-accent`]],template:function(n,a){n&1&&(ay(0,`app-language-settings`),na$1(1,`mat-card`,0)(2,`h2`,1),QI(3),Ed(),na$1(4,`mat-button-toggle-group`,2),hy(`change`,function(m){return a.themeService.setMode(m.value)}),gI(5,ha,2,2,`mat-button-toggle`,3,pI),Ed(),uI(7,_a,5,3,`p`,4),gI(8,ya,6,5,null,null,pa),Ed()),n&2&&(rm(3),ky(a.messages().appearanceSettings.title),rm(),sy(`value`,a.themeService.mode()),rm(),mI(a.modes),rm(2),fI(a.customStylesService.hasCustomColors()?7:-1),rm(),mI(a.groups))},dependencies:[Dn,mt,tt,_,I,zn,gt,at,Pt,Rn],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-main)}.modes[_ngcontent-%COMP%]{align-self:flex-start}.info[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-main)}.active-mark[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%mat-sys-on-surface-variant)}.themes[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:var(--%NS%padding-small)}.theme-content[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%padding-small);cursor:pointer}.sample[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%padding-small);padding:var(--%NS%padding-small);border:1px solid var(--%NS%mat-sys-outline);border-radius:4px;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);color:var(--%NS%font-color-main)}.sample-translation[_ngcontent-%COMP%]{color:var(--%NS%font-color-translation)}.sample-primary[_ngcontent-%COMP%], .sample-accent[_ngcontent-%COMP%]{width:14px;height:14px;border-radius:50%}.sample-primary[_ngcontent-%COMP%]{background:var(--%NS%color-primary)}.sample-accent[_ngcontent-%COMP%]{background:var(--%NS%color-accent)}`]})}}return t})();function Sa(t,d){if(t&1&&(na$1(0,`div`,8),QI(1),Ed()),t&2){let e=d.$implicit;rm(),ky(e)}}function ka(t,d){if(t&1&&(na$1(0,`mat-error`),QI(1),gI(2,Sa,2,1,`div`,8,hI),Ed()),t&2){let e=wI();rm(),Td(` `,e.messages().otherSettings.wrongLink,` ([label] url): `),rm(),mI(e.getWrongLines())}}var Ln=`wrongLines`;function wa(t){let{wrongLines:d}=l(t.value);return d.length?{[Ln]:d}:null}var An=(()=>{class t{constructor(){this.messages=We$1,this.externalDictionaryService=p(L),this.formControl=new Nn(this.externalDictionaryService.getText(),{nonNullable:!0,validators:wa})}getWrongLines(){return this.formControl.getError(Ln)??[]}apply(){this.formControl.markAsTouched(),this.externalDictionaryService.setItemsFromString(this.formControl.value)}restore(){this.formControl.setValue(m),this.externalDictionaryService.setItemsFromString(m)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-external-dictionary-settings`]],decls:15,vars:7,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`links`],[`matInput`,``,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,`rows`,`10`,3,`formControl`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`],[`mat-button`,``,3,`click`],[1,`wrong-line`]],template:function(n,a){n&1&&(na$1(0,`mat-card`,0)(1,`h2`,1),QI(2),Ed(),na$1(3,`p`,2),QI(4),Ed(),na$1(5,`mat-form-field`,3)(6,`mat-label`),QI(7),Ed(),na$1(8,`textarea`,4),Kw(),Ed(),uI(9,ka,4,1,`mat-error`),Ed(),na$1(10,`div`,5)(11,`button`,6),hy(`click`,function(){return a.apply()}),QI(12),Ed(),na$1(13,`button`,7),hy(`click`,function(){return a.restore()}),QI(14),Ed()()()),n&2&&(rm(2),ky(a.messages().dictionarySettings.onlineDictionaries),rm(2),ky(a.messages().dictionarySettings.linksInfo(`[label] url`,`%%pattern%%`)),rm(3),ky(a.messages().dictionarySettings.links),rm(),sy(`formControl`,a.formControl),Qw(),rm(),fI(a.formControl.invalid?9:-1),rm(3),ky(a.messages().common.apply),rm(2),ky(a.messages().dictionarySettings.restoreDefaults))},dependencies:[zi$1,nn,qi,Ur,Fn$1,I,Ko,Yo,ti$1,je,wi],styles:[`.links[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}.wrong-line[_ngcontent-%COMP%]{overflow-wrap:anywhere}`]})}}return t})();function Bn(t,d){let e=/^\d{4}-\d{2}-\d{2}(T|$)/.test(t)?new Date(t):null;return!e||isNaN(e.getTime())?t:new Intl.DateTimeFormat(d,{dateStyle:`long`,timeZone:`UTC`}).format(e)}function Vn(t){return t.split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)\]])/i).filter(Boolean).map(d=>({text:d,isUrl:Xo(d)}))}function xa(t,d){if(t&1&&(ma(0,`p`,0),QI(1),ya$1()),t&2){let e=wI(2);rm(),ky(e.messages().dictionarySettings.noDictionary)}}function Ca(t,d){if(t&1&&(ma(0,`p`,3),QI(1),ya$1()),t&2){let e=wI().$implicit;rm(),ky(e.name)}}function Ia(t,d){if(t&1&&(ma(0,`p`,4),QI(1),ya$1()),t&2){let e=wI(4);rm(),ky(e.messages().dictionarySettings.unnamedDictionary)}}function Na(t,d){if(t&1&&(ma(0,`p`,5),QI(1),ya$1()),t&2){let e=wI().$implicit,n=wI(3);rm(),ky(n.messages().dictionarySettings.updateDate(e.updateDate))}}function Ma(t,d){if(t&1&&(ma(0,`a`,8),QI(1),ya$1()),t&2){let e=wI().$implicit;fy(`href`,e.text,$g),rm(),ky(e.text)}}function Ta(t,d){if(t&1&&(uy(0),QI(1),EI()),t&2){let e=wI().$implicit;rm(),ky(e.text)}}function Ea(t,d){if(t&1&&uI(0,Ma,2,2,`a`,8)(1,Ta,2,1,`ng-container`),t&2){let e=d.$implicit;fI(e.isUrl?0:1)}}function Da(t,d){if(t&1&&(ma(0,`p`,6),QI(1),ma(2,`span`,7),gI(3,Ea,2,1,null,null,hI),ya$1()()),t&2){let e=wI().$implicit,n=wI(3);rm(),Td(` `,n.messages().dictionarySettings.license,` `),rm(2),mI(e.licenseParts)}}function Fa(t,d){if(t&1&&(ma(0,`div`,1),uI(1,Ca,2,1,`p`,3)(2,Ia,2,1,`p`,4),uI(3,Na,2,1,`p`,5),uI(4,Da,5,1,`p`,6),ya$1()),t&2){let e=d.$implicit;rm(),fI(e.name?1:2),rm(2),fI(e.updateDate?3:-1),rm(),fI(e.licenseParts.length?4:-1)}}function za(t,d){if(t&1&&(ma(0,`p`,0),QI(1),ya$1()),t&2){let e=wI(3);rm(),ky(e.messages().dictionarySettings.oldImport)}}function Ra(t,d){if(t&1&&(gI(0,Fa,5,3,`div`,1,hI),ma(2,`p`,2),QI(3),ya$1(),uI(4,za,2,1,`p`,0)),t&2){let e=wI(),n=wI();mI(e.dictionaries),rm(3),ky(n.messages().dictionarySettings.wordCount(e.wordCount)),rm(),fI(e.isInfoMissing?4:-1)}}function Oa(t,d){t&1&&uI(0,xa,2,1,`p`,0)(1,Ra,5,2),t&2&&fI(d.isInstalled?1:0)}var Gn=(()=>{class t{constructor(){this.messages=We$1,this.bookDBService=p(Ue),this.installedDictionary=ke(this.bookDBService.dictionaryUpdated$.pipe(uo(void 0),zi(()=>this.bookDBService.getDictionaryTermsRecord$().pipe(ne(e=>({termCount:e?.terms.length??0,dictionaries:e?.dictionaries})),Dc(e=>(console.error(e),tn(void 0))))))),this.dictionaryView=gS(()=>{let e=this.installedDictionary();if(!e)return null;let{termCount:n,dictionaries:a}=e,c=Je$1();return{isInstalled:n>0,wordCount:new Intl.NumberFormat(c).format(n),isInfoMissing:!a,dictionaries:(a??[]).map(({dictionaryName:m,dictionaryLicense:l,updateDate:I})=>({name:m,updateDate:I&&Bn(I,c),licenseParts:Vn(l??``)}))}})}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-dictionary-info`]],decls:1,vars:1,consts:[[1,`info-text`],[1,`dictionary`],[1,`info-text`,`word-count`],[`lang`,``,1,`name`],[1,`name`],[1,`info-text`,`update-date`],[1,`info-text`,`license`],[`lang`,``],[`target`,`_blank`,`rel`,`noopener`,3,`href`]],template:function(n,a){if(n&1&&uI(0,Oa,2,1),n&2){let c;fI((c=a.dictionaryView())?0:-1,c)}},styles:[`[_nghost-%COMP%]{display:block;margin-bottom:var(--%NS%padding-main)}.dictionary[_ngcontent-%COMP%]{margin-bottom:var(--%NS%padding-main);overflow-wrap:anywhere}.name[_ngcontent-%COMP%]{margin:0 0 var(--%NS%padding-small);font:var(--%NS%mat-sys-title-medium)}`]})}}return t})();var qn=(()=>{class t{constructor(){this.messages=We$1,this.exportImportService=p(oe),this.fileImportService=p(N),this.morphologySettingsService=p(x),this.isBuiltInMorphologyUsed=this.morphologySettingsService.isBuiltInMorphologyUsed,this.accept=E.join(`,`)}useBuiltInMorphology(e){this.morphologySettingsService.useBuiltInMorphology(e)}readMorphologyReplaceRules(e){this.fileImportService.importChosenJson(e,this.exportImportService.morphologyReplaceRulesImport)}readMorphology(e){this.fileImportService.importChosenJson(e,this.exportImportService.morphologyImport)}readDictionary(e){this.fileImportService.importChosenJson(e,this.exportImportService.dictionaryImport)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-import-dictionary`]],decls:41,vars:16,consts:[[`morphologyFileInput`,``],[`morphologyReplaceRulesFileInput`,``],[`dictionaryFileInput`,``],[1,`page-card`],[1,`card-title`],[1,`info-text`],[1,`button-row`,`card-actions`],[`mat-stroked-button`,``,3,`click`],[1,`morphology`],[`role`,`heading`,`aria-level`,`2`,1,`morphology-title`],[`href`,`assets/wordnet/license.txt`,`target`,`_blank`],[1,`built-in-checkbox`,3,`change`,`checked`],[1,`info-text`,`files-text`],[1,`button-row`],[`mat-stroked-button`,``,3,`click`,`disabled`],[`type`,`file`,1,`hidden-file-input`,3,`change`,`accept`]],template:function(n,a){if(n&1){let c=bI();na$1(0,`mat-card`,3)(1,`h2`,4),QI(2),Ed(),ay(3,`app-dictionary-info`),na$1(4,`p`,5),QI(5),Ed(),na$1(6,`div`,6)(7,`button`,7),hy(`click`,function(){Lh(c);let l=TI(40);return jh(l.click())}),na$1(8,`mat-icon`),QI(9,`upload_file`),Ed(),QI(10),Ed()()(),na$1(11,`mat-expansion-panel`,8)(12,`mat-expansion-panel-header`)(13,`mat-panel-title`,9),QI(14),Ed(),na$1(15,`mat-panel-description`),QI(16),Ed()(),na$1(17,`p`,5),QI(18),na$1(19,`a`,10),QI(20,`WordNet`),Ed(),QI(21,`. `),Ed(),na$1(22,`mat-checkbox`,11),hy(`change`,function(l){return a.useBuiltInMorphology(l.checked)}),QI(23),Ed(),na$1(24,`p`,12),QI(25),Ed(),na$1(26,`div`,13)(27,`button`,14),hy(`click`,function(){Lh(c);let l=TI(36);return jh(l.click())}),na$1(28,`mat-icon`),QI(29,`upload_file`),Ed(),QI(30),Ed(),na$1(31,`button`,14),hy(`click`,function(){Lh(c);let l=TI(38);return jh(l.click())}),na$1(32,`mat-icon`),QI(33,`upload_file`),Ed(),QI(34),Ed()()(),na$1(35,`input`,15,0),hy(`change`,function(l){return a.readMorphology(l)}),Ed(),na$1(37,`input`,15,1),hy(`change`,function(l){return a.readMorphologyReplaceRules(l)}),Ed(),na$1(39,`input`,15,2),hy(`change`,function(l){return a.readDictionary(l)}),Ed()}n&2&&(rm(2),ky(a.messages().dictionarySettings.title),rm(3),ky(a.messages().dictionarySettings.info),rm(5),Td(` `,a.messages().dictionarySettings.importDictionary,` `),rm(4),ky(a.messages().dictionarySettings.morphology),rm(2),Td(` `,a.isBuiltInMorphologyUsed()?a.messages().dictionarySettings.builtIn:a.messages().dictionarySettings.importedFiles,` `),rm(2),Td(` `,a.messages().dictionarySettings.morphologyInfo,` `),rm(4),sy(`checked`,a.isBuiltInMorphologyUsed()),rm(),Td(` `,a.messages().dictionarySettings.useBuiltInMorphology,` `),rm(2),ky(a.messages().dictionarySettings.ownFilesInfo),rm(2),sy(`disabled`,a.isBuiltInMorphologyUsed()),rm(3),Td(` `,a.messages().dictionarySettings.importMorphology,` `),rm(),sy(`disabled`,a.isBuiltInMorphologyUsed()),rm(3),Td(` `,a.messages().dictionarySettings.importMorphologyRules,` `),rm(),sy(`accept`,a.accept),rm(2),sy(`accept`,a.accept),rm(2),sy(`accept`,a.accept))},dependencies:[Gn,I$1,Fn$1,_,I,ge,ae,aa,Lt,ea$1,na,ta$1,Ce,Wt],styles:[`[_nghost-%COMP%]{display:contents}.morphology[_ngcontent-%COMP%]{--%NS%mat-expansion-container-shape: var(--%NS%mat-sys-corner-medium);--%NS%mat-expansion-container-background-color: var(--%NS%mat-sys-surface-container-low);--%NS%mat-expansion-header-text-font: inherit;--%NS%mat-expansion-container-text-tracking: normal;margin:0}.morphology-title[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-large)}.built-in-checkbox[_ngcontent-%COMP%]{margin-inline-start:-11px}.files-text[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}.morphology[_ngcontent-%COMP%]     .mat-expansion-panel-header, .morphology[_ngcontent-%COMP%]     .mat-expansion-panel-body{padding-inline:var(--%NS%padding-main)}`]})}}return t})();var Un=(()=>{class t{static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-dictionary-settings`]],decls:2,vars:0,template:function(n,a){n&1&&ay(0,`app-import-dictionary`)(1,`app-external-dictionary-settings`)},dependencies:[An,qn],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-main)}`]})}}return t})();var La=(t,d)=>d.kind;function Aa(t,d){if(t&1&&(na$1(0,`mat-error`),QI(1),Ed()),t&2){let e=d.$implicit;rm(),ky(e.message)}}var jn=(()=>{class t{constructor(){this.messages=We$1,this.link=hU.required(),this.linkTexts=gS(()=>We$1().otherSettings.editorLinks[this.link().id]),this.editorLinksService=p(ca$1),this.noticeService=p(ee),this.linkModel=yS(()=>({url:this.editorLinksService.getUrl(this.link().id)})),this.linkForm=li(this.linkModel,e=>{Ss(e.url,({value:n})=>{let a=n().trim();return!a||Xo(a)?null:{kind:`url`,message:We$1().otherSettings.wrongLink}})})}save(){let e=this.linkForm.url();e.markAsTouched(),e.valid()&&this.saveUrl(e.value().trim())}restoreDefault(){this.saveUrl(this.link().defaultUrl)}saveUrl(e){this.editorLinksService.setUrl(this.link(),e),this.linkModel.set({url:e}),this.noticeService.show(We$1().common.linkIsSaved)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-link-settings`]],inputs:{link:[1,`link`]},decls:18,vars:7,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`link`],[`matInput`,``,`type`,`url`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`keydown.enter`,`formField`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`],[`mat-button`,``,3,`click`]],template:function(n,a){n&1&&(na$1(0,`mat-card`,0)(1,`h2`,1),QI(2),Ed(),na$1(3,`p`,2),QI(4),Ed(),na$1(5,`mat-form-field`,3)(6,`mat-label`),QI(7),Ed(),na$1(8,`input`,4),Kw(),hy(`keydown.enter`,function(){return a.save()}),Ed(),na$1(9,`mat-hint`),QI(10),Ed(),gI(11,Aa,2,1,`mat-error`,null,La),Ed(),na$1(13,`div`,5)(14,`button`,6),hy(`click`,function(){return a.save()}),QI(15),Ed(),na$1(16,`button`,7),hy(`click`,function(){return a.restoreDefault()}),QI(17),Ed()()()),n&2&&(rm(2),ky(a.linkTexts().title),rm(2),ky(a.linkTexts().info),rm(3),ky(a.linkTexts().linkLabel),rm(),sy(`formField`,a.linkForm.url),Qw(),rm(2),ky(a.messages().otherSettings.leaveEmpty),rm(),mI(a.linkForm.url().errors()),rm(4),ky(a.messages().common.save),rm(2),ky(a.messages().common.restoreDefault))},dependencies:[Is,I$1,Fn$1,_,I,Ko,Yo,ti$1,je,We$2,wi],styles:[`.link[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}`]})}}return t})();var Ba=(t,d)=>d.kind;function Va(t,d){if(t&1&&(na$1(0,`mat-error`),QI(1),Ed()),t&2){let e=d.$implicit;rm(),ky(e.message)}}var $n=(()=>{class t{constructor(){this.messages=We$1,this.onlineTranslationService=p(Na$1),this.noticeService=p(ee),this.textPlaceholder=it,this.urlModel=Ge({url:this.onlineTranslationService.urlTemplate()}),this.urlForm=li(this.urlModel,e=>{Ss(e.url,({value:n})=>Pe(n().trim())?null:{kind:`url`,message:We$1().otherSettings.wrongOnlineTranslationLink(it)})})}save(){let e=this.urlForm.url();e.markAsTouched(),e.valid()&&this.saveUrl(e.value().trim())}restoreDefault(){this.saveUrl(zt)}saveUrl(e){this.onlineTranslationService.setUrlTemplate(e),this.urlModel.set({url:e}),this.noticeService.show(We$1().common.linkIsSaved)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-online-translation-settings`]],decls:20,vars:9,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[3,`change`,`checked`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`link`],[`matInput`,``,`type`,`url`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`keydown.enter`,`formField`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`],[`mat-button`,``,3,`click`]],template:function(n,a){n&1&&(na$1(0,`mat-card`,0)(1,`h2`,1),QI(2),Ed(),na$1(3,`p`,2),QI(4),Ed(),na$1(5,`mat-checkbox`,3),hy(`change`,function(m){return a.onlineTranslationService.setIsOn(m.checked)}),QI(6),Ed(),na$1(7,`mat-form-field`,4)(8,`mat-label`),QI(9),Ed(),na$1(10,`input`,5),Kw(),hy(`keydown.enter`,function(){return a.save()}),Ed(),na$1(11,`mat-hint`),QI(12),Ed(),gI(13,Va,2,1,`mat-error`,null,Ba),Ed(),na$1(15,`div`,6)(16,`button`,7),hy(`click`,function(){return a.save()}),QI(17),Ed(),na$1(18,`button`,8),hy(`click`,function(){return a.restoreDefault()}),QI(19),Ed()()()),n&2&&(rm(2),ky(a.messages().otherSettings.onlineTranslation),rm(2),ky(a.messages().otherSettings.onlineTranslationInfo),rm(),sy(`checked`,a.onlineTranslationService.isOn()),rm(),Td(` `,a.messages().otherSettings.showOnlineTranslation,` `),rm(3),ky(a.messages().otherSettings.onlineTranslationLink),rm(),sy(`formField`,a.urlForm.url),Qw(),rm(2),ky(a.messages().otherSettings.onlineTranslationHint(a.textPlaceholder)),rm(),mI(a.urlForm.url().errors()),rm(4),ky(a.messages().common.save),rm(2),ky(a.messages().common.restoreDefault))},dependencies:[Is,I$1,Fn$1,_,I,ge,ae,Ko,Yo,ti$1,je,We$2,wi],styles:[`.link[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}`]})}}return t})();var Ga=(t,d)=>d.id;function qa(t,d){if(t&1&&ay(0,`app-link-settings`,0),t&2){let e=d.$implicit;sy(`link`,e)}}var Hn=(()=>{class t{constructor(){this.links=we}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-other-settings`]],decls:3,vars:0,consts:[[3,`link`]],template:function(n,a){n&1&&(ay(0,`app-online-translation-settings`),gI(1,qa,1,1,`app-link-settings`,0,Ga)),n&2&&(rm(),mI(a.links))},dependencies:[jn,$n],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-main)}`]})}}return t})();function Ua(t,d){if(t&1&&(na$1(0,`a`,5,1),QI(2),Ed()),t&2){let e=d.$implicit,n=TI(1),a=wI();sy(`routerLink`,e)(`active`,n.isActive),rm(2),Td(` `,a.messages().settings.tabs[e],` `)}}var Qn=(()=>{class t{constructor(){this.messages=We$1,this.tabs=[D.Appearance,D.Styles,D.Dictionary,D.Sync,D.Other]}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-settings`]],decls:8,vars:2,consts:[[`tabPanel`,``],[`routerLinkActive`,`routerLinkActive`],[1,`app-page`],[3,`title`],[`mat-tab-nav-bar`,``,`mat-stretch-tabs`,`false`,`animationDuration`,`0ms`,1,`tabs`,3,`tabPanel`],[`mat-tab-link`,``,`routerLinkActive`,``,3,`routerLink`,`active`],[1,`tab-panel`]],template:function(n,a){if(n&1&&(na$1(0,`div`,2),ay(1,`app-page-header`,3),na$1(2,`nav`,4),gI(3,Ua,3,3,`a`,5,pI),Ed(),na$1(5,`mat-tab-nav-panel`,6,0),ay(7,`router-outlet`),Ed()()),n&2){let c=TI(6);rm(),sy(`title`,a.messages().settings.title),rm(),sy(`tabPanel`,c),rm(),mI(a.tabs)}},dependencies:[mn,Je,cn,ta,yt,Pt,ko,fr],styles:[`.tab-panel[_ngcontent-%COMP%]{display:block}.tabs[_ngcontent-%COMP%]{width:0;min-width:100%}`]})}}return t})();function ot({hintKey:t}){return t?We$1().stylesSettings.hints[t]:``}function ja(t,d){if(t&1){let e=bI();na$1(0,`button`,4),hy(`click`,function(){Lh(e);let a=wI();return jh(a.valueChange.emit(``))}),na$1(1,`mat-icon`),QI(2,`close`),Ed()()}if(t&2){let e=wI();sy(`matTooltip`,e.messages().stylesSettings.reset),_d(`aria-label`,e.messages().stylesSettings.reset+`: `+e.label())}}function $a(t,d){if(t&1){let e=bI();na$1(0,`button`,4),hy(`click`,function(){Lh(e);let a=wI();return jh(a.valueChange.emit(`none`))}),na$1(1,`mat-icon`),QI(2,`hide_image`),Ed()()}if(t&2){let e=wI();sy(`matTooltip`,e.messages().stylesSettings.noImage),_d(`aria-label`,e.messages().stylesSettings.noImage+`: `+e.label())}}var Wn=(()=>{class t{constructor(){this.messages=We$1,this.setting=hU.required(),this.defaultValue=hU(``),this.image=hU(),this.valueChange=fU(),this.fileChange=fU(),this.label=gS(()=>We$1().stylesSettings.labels[this.setting().labelKey]),this.hasDefaultImage=gS(()=>![``,`none`].includes(this.defaultValue())),this.placeholder=gS(()=>this.hasDefaultImage()?We$1().stylesSettings.themeImage:We$1().stylesSettings.noImage),this.text=gS(()=>{let{value:e}=this.setting();switch(e){case gt$1:return this.image()===void 0?We$1().stylesSettings.loading:this.image()?.fileName??``;case`none`:return We$1().stylesSettings.noImage;default:return e}}),this.hint=gS(()=>this.image()===null?We$1().stylesSettings.fileIsNotFound:ot(this.setting()))}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-image-field`]],inputs:{setting:[1,`setting`],defaultValue:[1,`defaultValue`],image:[1,`image`]},outputs:{valueChange:`valueChange`,fileChange:`fileChange`},decls:14,vars:7,consts:[[`fileInput`,``],[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,1,`field`],[`matInput`,``,`readonly`,``,1,`text`,3,`click`,`keydown.enter`,`placeholder`,`value`],[`matSuffix`,``,1,`buttons`],[`mat-icon-button`,``,3,`click`,`matTooltip`],[`mat-icon-button`,``,3,`matTooltip`],[`type`,`file`,`accept`,`image/*`,1,`hidden-file-input`,3,`change`]],template:function(n,a){if(n&1){let c=bI();na$1(0,`mat-form-field`,1)(1,`mat-label`),QI(2),Ed(),na$1(3,`input`,2),hy(`click`,function(){Lh(c);let l=TI(13);return jh(l.click())})(`keydown.enter`,function(){Lh(c);let l=TI(13);return jh(l.click())}),Ed(),na$1(4,`span`,3)(5,`button`,4),hy(`click`,function(){Lh(c);let l=TI(13);return jh(l.click())}),na$1(6,`mat-icon`),QI(7,`upload_file`),Ed()(),uI(8,ja,3,2,`button`,5)(9,$a,3,2,`button`,5),Ed(),na$1(10,`mat-hint`),QI(11),Ed()(),na$1(12,`input`,6,0),hy(`change`,function(l){return a.fileChange.emit(l)}),Ed()}n&2&&(rm(2),ky(a.label()),rm(),sy(`placeholder`,a.placeholder())(`value`,a.text()),rm(2),sy(`matTooltip`,a.messages().stylesSettings.chooseFile),_d(`aria-label`,a.messages().stylesSettings.chooseFile+`: `+a.label()),rm(3),fI(a.setting().value?8:a.hasDefaultImage()?9:-1),rm(3),ky(a.hint()))},dependencies:[I$1,S$1,Ce,Wt,Ko,Yo,ti$1,je,We$2,Ci,Ge$1,ee$1],styles:[`.field[_ngcontent-%COMP%]{width:100%;--%NS%mat-form-field-outlined-input-text-placeholder-color: color-mix(in srgb, var(--%NS%mat-sys-on-surface) 45%, transparent)}.text[_ngcontent-%COMP%]{cursor:pointer;text-overflow:ellipsis}.buttons[_ngcontent-%COMP%]{display:flex}mat-hint[_ngcontent-%COMP%]{font-size:12px}`]})}}return t})();function Xn(t){let d=`#000000`,e=document.createElement(`canvas`).getContext(`2d`);if(!e)return d;e.fillStyle=d,e.fillStyle=t;let n=String(e.fillStyle);if(n.startsWith(`#`))return n;let a=/^rgba\((\d+), (\d+), (\d+),/.exec(n)?.slice(1);return a?`#`+a.map(c=>Number(c).toString(16).padStart(2,`0`)).join(``):d}function Ha(t,d){if(t&1){let e=bI();na$1(0,`span`,5)(1,`input`,6),hy(`input`,function(a){Lh(e);let c=wI();return jh(c.changeValue(a.target.value))}),Ed()()}if(t&2){let e=wI();Id(`background`,e.currentColor()),rm(),sy(`value`,e.pickerColor()),_d(`aria-label`,e.messages().stylesSettings.chooseColor+`: `+e.label())}}function Qa(t,d){if(t&1&&(na$1(0,`span`,3),QI(1),Ed()),t&2){let e=wI();rm(),ky(e.messages().stylesSettings.pixels)}}function Wa(t,d){if(t&1){let e=bI();na$1(0,`button`,7),hy(`click`,function(){Lh(e);let a=wI();return jh(a.changeValue(``))}),na$1(1,`mat-icon`),QI(2,`close`),Ed()()}if(t&2){let e=wI();_d(`aria-label`,e.messages().stylesSettings.reset+`: `+e.label())}}function Xa(t,d){t&1&&(na$1(0,`mat-hint`),QI(1),Ed()),t&2&&(rm(),ky(d))}var Zn=(()=>{class t{constructor(){this.messages=We$1,this.setting=hU.required(),this.defaultValue=hU(``),this.valueChange=fU(),this.label=gS(()=>We$1().stylesSettings.labels[this.setting().labelKey]),this.isInPixels=gS(()=>!!this.setting().pixelLimits),this.draft=yS(()=>this.convertToText(this.setting().value)),this.placeholder=gS(()=>this.convertToText(this.defaultValue())),this.draftCssValue=gS(()=>{let e=this.draft().trim(),{cssProperty:n,pixelLimits:a}=this.setting();return e?a?sa(e,a):CSS.supports(n,e)?e:null:``}),this.hint=gS(()=>{let{value:e}=this.setting();return e&&!this.convertToText(e)?We$1().stylesSettings.currentValue(e):ot(this.setting())}),this.hasColorPicker=gS(()=>[`color`,`background`].includes(this.setting().cssProperty)),this.currentColor=gS(()=>this.draftCssValue()||this.setting().value||this.defaultValue()),this.pickerColor=gS(()=>this.hasColorPicker()?Xn(this.currentColor()):``),this.errorText=gS(()=>{let{pixelLimits:e}=this.setting();return e?We$1().stylesSettings.wrongNumber(e.min,e.max):We$1().stylesSettings.wrongCssValue}),this.errorStateMatcher={isErrorState:()=>this.draftCssValue()===null}}changeValue(e){this.draft.set(e);let n=this.draftCssValue();n!==null&&n!==this.setting().value&&this.valueChange.emit(n)}convertToText(e){return this.isInPixels()?We(e):e}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-style-field`]],inputs:{setting:[1,`setting`],defaultValue:[1,`defaultValue`]},outputs:{valueChange:`valueChange`},decls:10,vars:10,consts:[[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,1,`field`],[`matPrefix`,``,1,`swatch`,3,`background`],[`matInput`,``,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`ngModelChange`,`errorStateMatcher`,`placeholder`,`ngModel`],[`matTextSuffix`,``],[`matSuffix`,``,`mat-icon-button`,``],[`matPrefix`,``,1,`swatch`],[`type`,`color`,1,`color-picker`,3,`input`,`value`],[`matSuffix`,``,`mat-icon-button`,``,3,`click`]],template:function(n,a){if(n&1&&(na$1(0,`mat-form-field`,0)(1,`mat-label`),QI(2),Ed(),uI(3,Ha,2,4,`span`,1),na$1(4,`input`,2),Kw(),hy(`ngModelChange`,function(m){return a.changeValue(m)}),Ed(),uI(5,Qa,2,1,`span`,3),uI(6,Wa,3,1,`button`,4),uI(7,Xa,2,1,`mat-hint`),na$1(8,`mat-error`),QI(9),Ed()()),n&2){let c;rm(2),ky(a.label()),rm(),fI(a.hasColorPicker()?3:-1),rm(),sy(`errorStateMatcher`,a.errorStateMatcher)(`placeholder`,a.placeholder())(`ngModel`,a.draft()),_d(`inputmode`,a.isInPixels()?`numeric`:null),Qw(),rm(),fI(a.isInPixels()?5:-1),rm(),fI(a.draft()||a.setting().value?6:-1),rm(),fI((c=a.hint())?7:-1,c),rm(2),ky(a.errorText())}},dependencies:[Ki,nn,qi,Gr,I$1,S$1,Ce,Wt,Ko,Yo,ti$1,je,We$2,wi,ki,Ci],styles:[`.field[_ngcontent-%COMP%]{width:100%;--%NS%mat-form-field-outlined-input-text-placeholder-color: color-mix(in srgb, var(--%NS%mat-sys-on-surface) 45%, transparent)}.swatch[_ngcontent-%COMP%]{position:relative;display:block;width:28px;height:28px;margin:0 var(--%NS%padding-small) 0 12px;border:1px solid var(--%NS%mat-sys-outline);border-radius:50%}.swatch[_ngcontent-%COMP%]:focus-within{outline:2px solid var(--%NS%color-primary);outline-offset:2px}.color-picker[_ngcontent-%COMP%]{position:absolute;inset:0;width:100%;height:100%;padding:0;opacity:0;cursor:pointer}mat-hint[_ngcontent-%COMP%], mat-error[_ngcontent-%COMP%]{font-size:12px}`]})}}return t})();var Kn=(()=>{class t{constructor(){this.styles=hU.required()}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-styles-preview`]],inputs:{styles:[1,`styles`]},decls:23,vars:2,consts:[[1,`preview`],[`aria-hidden`,`true`,1,`tools`],[1,`primary`],[1,`accent`],[1,`warn`],[1,`page`],[1,`header`],[1,`paragraph`,`current`],[1,`translation`],[1,`paragraph`,`marked`],[1,`dictionary`],[1,`term`]],template:function(n,a){n&1&&(na$1(0,`div`,0)(1,`div`,1)(2,`mat-icon`,2),QI(3,`home`),Ed(),na$1(4,`mat-icon`,3),QI(5,`star`),Ed(),na$1(6,`mat-icon`,4),QI(7,`delete`),Ed()(),na$1(8,`div`,5)(9,`div`,6),QI(10,`Chapter 1`),Ed(),na$1(11,`p`,7)(12,`span`),QI(13,`The rain had stopped by morning.`),Ed(),na$1(14,`span`,8),QI(15,` La pluie avait cessé au matin.`),Ed()(),na$1(16,`p`,9),QI(17,`She opened the window and listened to the quiet street.`),Ed()(),na$1(18,`div`,10)(19,`div`,11),QI(20,`listen`),Ed(),na$1(21,`div`),QI(22,`to give attention to a sound`),Ed()()()),n&2&&BI(a.styles())},dependencies:[Ce,Wt],styles:[`.preview[_ngcontent-%COMP%]{overflow:hidden;border-radius:4px;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);font-family:var(--%NS%font-family);color:var(--%NS%font-color-main);overflow-wrap:break-word}.tools[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:var(--%NS%padding-main);padding:var(--%NS%padding-small);box-shadow:0 1px var(--%NS%mat-sys-outline)}.primary[_ngcontent-%COMP%]{color:var(--%NS%color-primary)}.accent[_ngcontent-%COMP%]{color:var(--%NS%color-accent)}.warn[_ngcontent-%COMP%]{color:var(--%NS%color-warn)}.page[_ngcontent-%COMP%]{box-sizing:border-box;max-width:var(--%NS%max-book-width);margin:0 auto;padding:var(--%NS%padding-main);font-size:var(--%NS%font-size-original-text)}.header[_ngcontent-%COMP%]{padding:var(--%NS%padding-small);text-align:center;color:var(--%NS%font-color-accent);background:var(--%NS%background-color-accent)}.paragraph[_ngcontent-%COMP%]{margin:var(--%NS%padding-main) 0 0;padding:var(--%NS%padding-small)}.paragraph.current[_ngcontent-%COMP%]{outline:2px solid var(--%NS%color-accent)}.paragraph.marked[_ngcontent-%COMP%]{border-left:2px solid var(--%NS%color-primary)}.translation[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-translation-text);color:var(--%NS%font-color-translation)}.dictionary[_ngcontent-%COMP%]{padding:var(--%NS%padding-main);border-top:1px solid var(--%NS%mat-sys-outline-variant);font-size:var(--%NS%dictionary-main-font-size)}.term[_ngcontent-%COMP%]{font-size:var(--%NS%dictionary-header-font-size);font-weight:700}`]})}}return t})();var Za=(t,d)=>d.id;var Ka=(t,d)=>d.cssVariable;function Ja(t,d){if(t&1){let e=bI();na$1(0,`app-image-field`,12),hy(`valueChange`,function(a){Lh(e);let c=wI().$implicit,m=wI(2);return jh(m.customStylesService.setStyle(c.cssVariable,a))})(`fileChange`,function(a){Lh(e);let c=wI(3);return jh(c.importBackgroundImage(a))}),Ed()}if(t&2){let e=wI().$implicit,n=wI(2);sy(`setting`,e)(`defaultValue`,n.defaultValues()[e.cssVariable])(`image`,n.customStylesService.backgroundImage())}}function Ya(t,d){if(t&1){let e=bI();na$1(0,`app-style-field`,13),hy(`valueChange`,function(a){Lh(e);let c=wI().$implicit,m=wI(2);return jh(m.customStylesService.setStyle(c.cssVariable,a))}),Ed()}if(t&2){let e=wI().$implicit,n=wI(2);sy(`setting`,e)(`defaultValue`,n.defaultValues()[e.cssVariable])}}function ei(t,d){if(t&1&&uI(0,Ja,1,3,`app-image-field`,10)(1,Ya,1,2,`app-style-field`,11),t&2){let e=d.$implicit;fI(e.cssProperty===`background-image`?0:1)}}function ti(t,d){if(t&1&&(na$1(0,`h3`,8),QI(1),Ed(),na$1(2,`div`,9),gI(3,ei,2,1,null,null,Ka),Ed()),t&2){let e=d.$implicit,n=wI();rm(),ky(n.messages().stylesSettings.groups[e.id]),rm(2),mI(e.settings)}}var Jn=(()=>{class t{constructor(){this.messages=We$1,this.customStylesService=p(va$1),this.themeService=p(D$1),this.fileImportService=p(N),this.groups=gS(()=>da$1.map(e=>({id:e,settings:this.customStylesService.customStyles().filter(n=>n.group===e)}))),this.defaultValues=gS(()=>(this.themeService.activeThemeId(),Object.fromEntries(_t.map(({cssVariable:e})=>[e,this.getDefaultValue(e)])))),this.hasCustomStyles=gS(()=>this.customStylesService.customStyles().some(({value:e})=>e)),this.defaultStyles=getComputedStyle(document.body)}importBackgroundImage(e){this.fileImportService.importChosenImage(e,n=>this.customStylesService.setBackgroundImage$(n))}getDefaultValue(e){return this.defaultStyles.getPropertyValue(e).trim().replace(/\s+/g,` `)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-styles-settings`]],decls:19,vars:8,consts:[[1,`layout`],[1,`page-card`,`preview`],[1,`card-title`],[3,`styles`],[1,`page-card`],[1,`top`],[`mat-button`,``,1,`warn-button`,3,`click`,`disabled`],[1,`info-text`],[1,`group-title`],[1,`fields`],[3,`setting`,`defaultValue`,`image`],[3,`setting`,`defaultValue`],[3,`valueChange`,`fileChange`,`setting`,`defaultValue`,`image`],[3,`valueChange`,`setting`,`defaultValue`]],template:function(n,a){n&1&&(na$1(0,`div`,0)(1,`mat-card`,1)(2,`h2`,2),QI(3),Ed(),ay(4,`app-styles-preview`,3),Ed(),na$1(5,`mat-card`,4)(6,`div`,5)(7,`h2`,2),QI(8),Ed(),na$1(9,`button`,6),hy(`click`,function(){return a.customStylesService.resetStyles()}),QI(10),Ed()(),na$1(11,`p`,7),QI(12),Ed(),na$1(13,`p`,7),QI(14),na$1(15,`strong`),QI(16),Ed()(),gI(17,ti,5,1,null,null,Za),Ed()()),n&2&&(rm(3),ky(a.messages().stylesSettings.preview),rm(),sy(`styles`,a.customStylesService.customStyleMap()),rm(4),ky(a.messages().stylesSettings.title),rm(),sy(`disabled`,!a.hasCustomStyles()),rm(),Td(` `,a.messages().stylesSettings.resetStyles,` `),rm(2),ky(a.messages().stylesSettings.valuesInfo),rm(2),Td(` `,a.messages().stylesSettings.modesInfo,` `),rm(2),ky(a.messages().stylesSettings.changedMode[a.themeService.activeMode()]),rm(),mI(a.groups()))},dependencies:[I$1,Fn$1,_,I,Wn,Zn,Kn],styles:[`.layout[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--%NS%padding-main)}@media(min-width:1000px){.layout[_ngcontent-%COMP%]{grid-template-columns:minmax(0,3fr) minmax(0,2fr);align-items:start}}@media(min-width:1000px){.preview[_ngcontent-%COMP%]{order:1;position:sticky;top:var(--%NS%padding-main)}}.top[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:var(--%NS%padding-small)}.fields[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));gap:var(--%NS%padding-large) var(--%NS%padding-main)}`]})}}return t})();var ni=new _$1(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var rt=class{source;checked;constructor(d,e){this.source=d,this.checked=e}};var ut=(()=>{class t{_elementRef=p(J);_focusMonitor=p(t_);_changeDetectorRef=p(Jy);defaults=p(ni);_injector=p(W);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new rt(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=MW();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new X;toggleChange=new X;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){p(En$1).load(Ut);let e=p(new Yy(`tabindex`),{optional:!0}),n=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=n.color||`accent`,this.id=this._uniqueId=p(pi).getId(`mat-mdc-slide-toggle-`),this.hideIcon=n.hideIcon??!1,this.disabledInteractive=n.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get(Qn$1,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new rt(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let e=[`switch`],n=[`*`];function a(c,m){c&1&&(na$1(0,`span`,11),Kh(),na$1(1,`svg`,13),ay(2,`path`,14),Ed(),na$1(3,`svg`,15),ay(4,`path`,16),Ed()())}return Xr({type:t,selectors:[[`mat-slide-toggle`]],viewQuery:function(m,l){if(m&1&&Cd(e,5),m&2){let I;_y(I=Dy())&&(l._switchElement=I.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(m,l){m&2&&(fy(`id`,l.id),_d(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),UI(l.color?`mat-`+l.color:``),Sd(`mat-mdc-slide-toggle-focused`,l._focused)(`mat-mdc-slide-toggle-checked`,l.checked)(`mat-slide-toggle-full-width`,l.fullWidth)(`_mat-animation-noopable`,l._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,qe],color:`color`,disabled:[2,`disabled`,`disabled`,qe],fullWidth:[2,`fullWidth`,`fullWidth`,qe],disableRipple:[2,`disableRipple`,`disableRipple`,qe],tabIndex:[2,`tabIndex`,`tabIndex`,c=>c==null?0:yU(c)],checked:[2,`checked`,`checked`,qe],hideIcon:[2,`hideIcon`,`hideIcon`,qe],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[_a$1([{provide:de,useExisting:ls(()=>t),multi:!0},{provide:j,useExisting:t,multi:!0}]),or],ngContentSelectors:n,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(m,l){if(m&1&&(my(),na$1(0,`div`,1)(1,`button`,2,0),hy(`click`,function(){return l._handleClick()}),ay(3,`div`,3)(4,`span`,4),na$1(5,`span`,5)(6,`span`,6)(7,`span`,7),ay(8,`span`,8),Ed(),na$1(9,`span`,9),ay(10,`span`,10),Ed(),uI(11,a,5,0,`span`,11),Ed()()(),na$1(12,`label`,12),hy(`click`,function(lt){return lt.stopPropagation()}),yy(13),Ed()()),m&2){let I=TI(2);sy(`labelPosition`,l.labelPosition),rm(),Sd(`mdc-switch--selected`,l.checked)(`mdc-switch--unselected`,!l.checked)(`mdc-switch--checked`,l.checked)(`mdc-switch--disabled`,l.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,l.disabledInteractive),sy(`tabIndex`,l.disabled&&!l.disabledInteractive?-1:l.tabIndex)(`disabled`,l.disabled&&!l.disabledInteractive),_d(`id`,l.buttonId)(`name`,l.name)(`aria-label`,l.ariaLabel)(`aria-labelledby`,l._getAriaLabelledBy())(`aria-describedby`,l.ariaDescribedby)(`aria-required`,l.required||null)(`aria-checked`,l.checked)(`aria-disabled`,l.disabled&&l.disabledInteractive?`true`:null),rm(9),sy(`matRippleTrigger`,I)(`matRippleDisabled`,l.disableRipple||l.disabled)(`matRippleCentered`,!0),rm(),fI(l.hideIcon?-1:11),rm(),sy(`for`,l.buttonId),_d(`id`,l._labelId)}},dependencies:[yn$1,g],styles:[`.mdc-switch {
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
`],encapsulation:2})})()}return t})();var Yn=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Ne({type:t});static ɵinj=we$1({imports:[ut,af]})}return t})();var ii=(t,d)=>d.kind;function oi(t,d){if(t&1&&(na$1(0,`mat-error`),QI(1),Ed()),t&2){let e=d.$implicit;rm(),ky(e.message)}}var ea=(()=>{class t{constructor(){this.messages=We$1,this.syncPositionService=p(_n),this.isSyncOn=Ge(!!localStorage.getItem(this.syncPositionService.syncIsOnStorageKey)),this.urlModel=Ge({url:localStorage.getItem(this.syncPositionService.syncUrlLocalStorageKey)||`http://localhost:3003`}),this.urlForm=li(this.urlModel,e=>{Ss(e.url,({value:n})=>!this.isSyncOn()||Xo(n().trim())?null:{kind:`url`,message:We$1().otherSettings.wrongLink})})}save(){let e=this.urlForm.url();e.markAsTouched(),e.valid()&&(localStorage.setItem(this.syncPositionService.syncUrlLocalStorageKey,e.value().trim()),localStorage.setItem(this.syncPositionService.syncIsOnStorageKey,this.isSyncOn()?`true`:``),window.location.reload())}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-sync-settings`]],decls:18,vars:8,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[1,`toggle`,3,`ngModelChange`,`ngModel`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`matInput`,``,`type`,`url`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`formField`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`]],template:function(n,a){n&1&&(na$1(0,`mat-card`,0)(1,`h2`,1),QI(2),Ed(),na$1(3,`p`,2),QI(4),Ed(),na$1(5,`mat-slide-toggle`,3),Kw(),jy(`ngModelChange`,function(m){return nS(a.isSyncOn,m)||(a.isSyncOn=m),m}),QI(6),Ed(),na$1(7,`mat-form-field`,4)(8,`mat-label`),QI(9),Ed(),na$1(10,`input`,5),Kw(),Ed(),gI(11,oi,2,1,`mat-error`,null,ii),Ed(),na$1(13,`div`,6)(14,`button`,7),hy(`click`,function(){return a.save()}),QI(15),Ed(),na$1(16,`span`,2),QI(17),Ed()()()),n&2&&(rm(2),ky(a.messages().syncSettings.title),rm(2),ky(a.messages().syncSettings.info),rm(),Ly(`ngModel`,a.isSyncOn),Qw(),rm(),ky(a.messages().syncSettings.syncPosition),rm(3),ky(a.messages().syncSettings.serverUrl),rm(),sy(`formField`,a.urlForm.url),Qw(),rm(),mI(a.urlForm.url().errors()),rm(4),ky(a.messages().common.apply),rm(2),ky(a.messages().syncSettings.pageWillBeReloaded))},dependencies:[Is,Ki,qi,Gr,I$1,Fn$1,_,I,Ko,Yo,ti$1,je,wi,Yn,ut],styles:[`.toggle[_ngcontent-%COMP%]{margin:var(--%NS%padding-small) 0 var(--%NS%padding-large)}`]})}}return t})();var fs=[{path:``,component:Qn,children:[{path:D.Appearance,component:On},{path:D.Styles,component:Jn},{path:D.Dictionary,component:Un},{path:D.Sync,component:ea},{path:D.Other,component:Hn},{path:`**`,redirectTo:D.Appearance}]}];export{fs as settingsRoutes};