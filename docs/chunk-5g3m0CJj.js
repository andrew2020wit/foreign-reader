import{n as L,t as A}from"./chunk-C0oT8YVN.js";import{n as ge,t as ae}from"./chunk-B9QMdN_l.js";import"./chunk-RVK-41bc.js";import{_ as ut,a as Pe,c as dn$1,d as hn,f as it$1,h as oa$1,i as Pa$1,l as fa$1,m as ln$1,n as Ft,p as la$1,r as Je,s as Xe$1,t as $e,u as gt}from"./chunk-DWLgIBAg.js";import{$n as hs,$r as we,Ar as qy,Bt as Od,Cn as Zh,Cr as p,D as $S,E as $I,Et as KI,Fr as se,Gr as v,H as Bd,Ht as P,J as Cf,Jn as gm,Lr as sp,Lt as Ny,M as AS,N as AU,Nn as bi,Nr as rv,On as a_,Ot as Kr,Pn as by,Pr as sa$1,Pt as My,St as Iy,Ut as PU,Vn as eS,W as CC,Yn as hS,Yr as vi,Zr as vy,_ as un$1,a as ko,ar as jd,bt as IS,c as ut$1,ci as xd,cn as UI,fn as Vd,fr as le,gi as yy,gr as m_,hi as ye,in as Sy,ir,it as Ey,jn as bC,jr as r3,jt as Ld,k as $y,kr as qr,kt as LI,l as At,ln as VI,mn as WS,mr as lv,mt as Gy,n as Pt,nr as ii,oi as xU,p as Pn,pt as Ge,qn as gS,qr as ve,r as fr,rt as En,sn as Ty,ti as wn,tt as Ea,ut as G,v as M,vn as Yh,xn as ZI,y as w}from"./main-MSMAT5UL.js";import{a as z,i as v$1,r as u,t as k}from"./chunk-Df9EMeU_.js";import{t as g}from"./chunk-DRXS1hlF.js";import{a as fn,c as un$2,i as U,n as Ie,o as gn$1,r as Mn,s as hn$1}from"./chunk-DrMlfhK2.js";import{n as _,t as I}from"./chunk-BiSM-n-X.js";import{t as M$1}from"./chunk-BZeWOTyZ.js";import{t as xt}from"./chunk-BekvJ8Z4.js";import{n as h,r as o,t as E}from"./chunk-v2m5EQgW.js";import{a as en$1,f as zt,i as _e,l as ve$1,n as Ji,o as ft,s as kt,t as Et}from"./chunk-HDRQ7r8A.js";import{i as ee,n as Ge$1,r as Wt,t as Ce}from"./chunk-CLov7S0N.js";import{_ as qi,a as Nn,c as Ss,d as de,f as j,h as nn$1,i as Ki,m as li,n as Gr,r as Is,s as Qn,u as Ur,y as zi}from"./chunk-R3QJQ_9A.js";import{n as S,t as I$1}from"./chunk-DywZGyLz.js";var x;(function(a){a.Appearance=`appearance`,a.Styles=`styles`,a.Dictionary=`dictionary`,a.Sync=`sync`,a.Other=`other`})(x||(x={}));var oa=new v(`MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS`,{providedIn:`root`,factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})});var ra=new v(`MatButtonToggleGroup`);var Fa={provide:de,useExisting:hs(()=>nt),multi:!0};var Qe=class{source;value;constructor(u,e){this.source=u,this.value=e}};var nt=(()=>{class a{_changeDetector=p(lv);_dir=p(bi,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=p(vi).getId(`mat-button-toggle-group-`);vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(t=>t.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new ve;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}change=new ve;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=p(oa,{optional:!0});this.appearance=e&&e.appearance?e.appearance:`standard`,this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new h(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||a_(e))return;let n=e.target.id,c=this._buttonToggles.toArray().findIndex(i=>i.buttonId===n),s=null;switch(e.keyCode){case 32:case 13:s=this._buttonToggles.get(c)||null;break;case 38:s=this._getNextButton(c,-1);break;case 37:s=this._getNextButton(c,this.dir===`ltr`?-1:1);break;case 40:s=this._getNextButton(c,1);break;case 39:s=this._getNextButton(c,this.dir===`ltr`?1:-1);break;default:return}s&&(e.preventDefault(),s._onButtonClick(),s.focus())}_emitChangeEvent(e){let t=new Qe(e,this.value);this._rawValue=t.value,this._controlValueAccessorChangeFn(t.value),this.change.emit(t)}_syncButtonToggle(e,t,n=!1,c=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?t?this._selectionModel.select(e):this._selectionModel.deselect(e):c=!0,c?Promise.resolve().then(()=>this._updateModelValue(e,n)):this._updateModelValue(e,n)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>`u`?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(t=>e.value!=null&&t===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let t=this._buttonToggles.get(e);if(!t.disabled){t.tabIndex=0;break}}}_getNextButton(e,t){let n=this._buttonToggles;for(let c=1;c<=n.length;c++){let s=(e+t*c+n.length)%n.length,i=n.get(s);if(i&&!i.disabled)return i}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let t=this._buttonToggles.toArray();if(this.multiple&&e?(this._clearSelection(),e.forEach(n=>this._selectValue(n,t))):(this._clearSelection(),this._selectValue(e,t)),!this.multiple&&t.every(n=>n.tabIndex===-1)){for(let n of t)if(!n.disabled){n.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,t){for(let n of t)if(n.value===e){n.checked=!0,this._selectionModel.select(n),this.multiple||(n.tabIndex=0);break}}_updateModelValue(e,t){t&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static ɵfac=function(t){return new(t||a)};static ɵdir=we({type:a,selectors:[[`mat-button-toggle-group`]],contentQueries:function(t,n,c){if(t&1&&Ty(c,We,5),t&2){let s;My(s=Ny())&&(n._buttonToggles=s)}},hostAttrs:[1,`mat-button-toggle-group`],hostVars:6,hostBindings:function(t,n){t&1&&by(`keydown`,function(s){return n._keydown(s)}),t&2&&(xd(`role`,n.multiple?`group`:`radiogroup`)(`aria-disabled`,n.disabled),Vd(`mat-button-toggle-vertical`,n.vertical)(`mat-button-toggle-group-appearance-standard`,n.appearance===`standard`))},inputs:{appearance:`appearance`,name:`name`,vertical:[2,`vertical`,`vertical`,ii],value:`value`,multiple:[2,`multiple`,`multiple`,ii],disabled:[2,`disabled`,`disabled`,ii],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ii],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,ii],hideMultipleSelectionIndicator:[2,`hideMultipleSelectionIndicator`,`hideMultipleSelectionIndicator`,ii]},outputs:{valueChange:`valueChange`,change:`change`},exportAs:[`matButtonToggleGroup`],features:[Ea([Fa,{provide:ra,useExisting:a}])]})}return a})();var We=(()=>{class a{_changeDetectorRef=p(lv);_elementRef=p(se);_focusMonitor=p(m_);_idGenerator=p(vi);_animationDisabled=r3();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new ve;constructor(){p(wn).load(At);let e=p(ra,{optional:!0}),t=p(new rv(`tabindex`),{optional:!0})||``,n=p(oa,{optional:!0});this._tabIndex=Ge(parseInt(t)||0),this.buttonToggleGroup=e,this._appearance=n&&n.appearance?n.appearance:`standard`,this._disabledInteractive=n?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId(`mat-button-toggle-`),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add(`mat-button-toggle-animations-enabled`),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let t=this.buttonToggleGroup._buttonToggles.find(n=>n.tabIndex===0);t&&(t.tabIndex=-1),this.tabIndex=0}this.change.emit(new Qe(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`button`],t=[`*`];function n(c,s){if(c&1&&(sa$1(0,`div`,2),vy(1,`mat-pseudo-checkbox`,6),Od()),c&2){let i=KI();gm(),yy(`disabled`,i.disabled)}}return Kr({type:a,selectors:[[`mat-button-toggle`]],viewQuery:function(s,i){if(s&1&&Ld(e,5),s&2){let y;My(y=Ny())&&(i._buttonElement=y.first)}},hostAttrs:[`role`,`presentation`,1,`mat-button-toggle`],hostVars:14,hostBindings:function(s,i){s&1&&by(`focus`,function(){return i.focus()}),s&2&&(xd(`aria-label`,null)(`aria-labelledby`,null)(`id`,i.id)(`name`,null),Vd(`mat-button-toggle-standalone`,!i.buttonToggleGroup)(`mat-button-toggle-checked`,i.checked)(`mat-button-toggle-disabled`,i.disabled)(`mat-button-toggle-disabled-interactive`,i.disabledInteractive)(`mat-button-toggle-appearance-standard`,i.appearance===`standard`))},inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],id:`id`,name:`name`,value:`value`,tabIndex:`tabIndex`,disableRipple:[2,`disableRipple`,`disableRipple`,ii],appearance:`appearance`,checked:[2,`checked`,`checked`,ii],disabled:[2,`disabled`,`disabled`,ii],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ii]},outputs:{change:`change`},exportAs:[`matButtonToggle`],ngContentSelectors:t,decls:7,vars:13,consts:[[`button`,``],[`type`,`button`,1,`mat-button-toggle-button`,`mat-focus-indicator`,3,`click`,`id`,`disabled`],[1,`mat-button-toggle-checkbox-wrapper`],[1,`mat-button-toggle-label-content`],[1,`mat-button-toggle-focus-overlay`],[`matRipple`,``,1,`mat-button-toggle-ripple`,3,`matRippleTrigger`,`matRippleDisabled`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,3,`disabled`]],template:function(s,i){if(s&1&&(Iy(),sa$1(0,`button`,1,0),by(`click`,function(){return i._onButtonClick()}),LI(2,n,2,1,`div`,2),sa$1(3,`span`,3),Sy(4),Od()(),vy(5,`span`,4)(6,`span`,5)),s&2){let y=eS(1);yy(`id`,i.buttonId)(`disabled`,i.disabled&&!i.disabledInteractive||null),xd(`role`,i.isSingleSelector()?`radio`:`button`)(`tabindex`,i.disabled&&!i.disabledInteractive?-1:i.tabIndex)(`aria-pressed`,i.isSingleSelector()?null:i.checked)(`aria-checked`,i.isSingleSelector()?i.checked:null)(`name`,i._getButtonName())(`aria-label`,i.ariaLabel)(`aria-labelledby`,i.ariaLabelledby)(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null),gm(2),VI(i.buttonToggleGroup&&(!i.buttonToggleGroup.multiple&&!i.buttonToggleGroup.hideSingleSelectionIndicator||i.buttonToggleGroup.multiple&&!i.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),gm(4),yy(`matRippleTrigger`,y)(`matRippleDisabled`,i.disableRipple||i.disabled)}},dependencies:[un$1,v$1],styles:[`.mat-button-toggle-standalone,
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
`],encapsulation:2})})()}return a})();var la=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=ye({type:a});static ɵinj=le({imports:[We,Cf]})}return a})();var Xe=class{source;value;constructor(u,e){this.source=u,this.value=e}};var Pa={provide:de,useExisting:hs(()=>it),multi:!0};var da=new v(`MatRadioGroup`);var Aa=new v(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})});var it=(()=>{class a{_changeDetector=p(lv);_value=null;_name=p(vi).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new ve;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(t=>{t.checked=this.value===t.value,t.checked&&(this._selected=t)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new Xe(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(t){return new(t||a)};static ɵdir=we({type:a,selectors:[[`mat-radio-group`]],contentQueries:function(t,n,c){if(t&1&&Ty(c,Ze,5),t&2){let s;My(s=Ny())&&(n._radios=s)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,ii],required:[2,`required`,`required`,ii],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ii]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[Ea([Pa,{provide:da,useExisting:a}])]})}return a})();var Ze=(()=>{class a{_elementRef=p(se);_changeDetector=p(lv);_focusMonitor=p(m_);_radioDispatcher=p(o);_defaultOptions=p(Aa,{optional:!0});_ngZone=p(P);_renderer=p(En);_uniqueId=p(vi).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new ve;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=r3();_injector=p(G);constructor(){p(wn).load(At);let e=p(da,{optional:!0}),t=p(new rv(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,t&&(this.tabIndex=PU(t,0))}focus(e,t){t?this._focusMonitor.focusVia(this._inputElement,t,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,t)=>{e!==this.id&&t===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new Xe(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let t=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),t&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,t;if(!e||!e.selected||this.disabled?t=this.tabIndex:t=e.selected===this?this.tabIndex:-1,t!==this._previousTabIndex){let n=this._inputElement?.nativeElement;n&&(n.setAttribute(`tabindex`,t+``),this._previousTabIndex=t,ir(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===n&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===n&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`input`],t=[`formField`];return Kr({type:a,selectors:[[`mat-radio-button`]],viewQuery:function(s,i){if(s&1&&Ld(e,5)(t,7,se),s&2){let y;My(y=Ny())&&(i._inputElement=y.first),My(y=Ny())&&(i._rippleTrigger=y.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(s,i){s&1&&by(`focus`,function(){return i._inputElement.nativeElement.focus()}),s&2&&(xd(`id`,i.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),Vd(`mat-primary`,i.color===`primary`)(`mat-accent`,i.color===`accent`)(`mat-warn`,i.color===`warn`)(`mat-mdc-radio-checked`,i.checked)(`mat-mdc-radio-disabled`,i.disabled)(`mat-mdc-radio-disabled-interactive`,i.disabledInteractive)(`_mat-animation-noopable`,i._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,ii],tabIndex:[2,`tabIndex`,`tabIndex`,c=>c==null?0:PU(c)],checked:[2,`checked`,`checked`,ii],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,ii],required:[2,`required`,`required`,ii],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ii]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(s,i){s&1&&(Iy(),sa$1(0,`label`,2,0)(2,`span`,3),vy(3,`span`,4),sa$1(4,`input`,5,1),by(`change`,function(Ye){return i._onInputInteraction(Ye)}),Od(),sa$1(6,`span`,6),vy(7,`span`,7)(8,`span`,8),Od(),sa$1(9,`span`,9),vy(10,`span`,10),Od()(),sa$1(11,`span`,11),Sy(12),Od()()),s&2&&(yy(`labelPosition`,i.labelPosition)(`for`,i.inputId),gm(2),Vd(`mdc-radio--disabled`,i.disabled),gm(2),yy(`id`,i.inputId)(`checked`,i.checked)(`disabled`,i.disabled&&!i.disabledInteractive)(`required`,i.required),xd(`name`,i.name)(`value`,i.value)(`aria-label`,i.ariaLabel)(`aria-labelledby`,i.ariaLabelledby)(`aria-describedby`,i.ariaDescribedby)(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null),gm(5),yy(`matRippleTrigger`,i._rippleTrigger.nativeElement)(`matRippleDisabled`,i._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[un$1,g],styles:[`.mat-mdc-radio-button {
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
`],encapsulation:2})})()}return a})();var ca=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=ye({type:a});static ɵinj=le({imports:[Ze,Cf]})}return a})();var sa=(a,u)=>u.mode;var Ba=(a,u)=>u.id;function La(a,u){if(a&1&&(sa$1(0,`mat-button-toggle`,3),IS(1),Od()),a&2){let e=u.$implicit;yy(`value`,e.mode),gm(),$y(e.label)}}function Ga(a,u){if(a&1&&(sa$1(0,`p`,4),IS(1,` The book page also has your own colors, and they replace the colors of the theme. You can reset them in `),sa$1(2,`a`,5),IS(3,`Book styles`),Od(),IS(4,`. `),Od()),a&2){let e=KI();gm(2),yy(`routerLink`,e.stylesPath)}}function qa(a,u){a&1&&(sa$1(0,`span`,7),IS(1,`(in use)`),Od())}function Ua(a,u){if(a&1&&(sa$1(0,`mat-radio-button`,9)(1,`span`,10)(2,`span`,11)(3,`span`),IS(4,`Text`),Od(),sa$1(5,`span`,12),IS(6,`Texte`),Od(),vy(7,`span`,13)(8,`span`,14),Od(),IS(9),Od()()),a&2){let e=u.$implicit;yy(`value`,e.id),gm(2),xd(`data-theme`,e.id),gm(7),Bd(` `,e.label,` `)}}function ja(a,u){if(a&1){let e=ZI();sa$1(0,`h3`,6),IS(1),LI(2,qa,2,0,`span`,7),Od(),sa$1(3,`mat-radio-group`,8),by(`change`,function(n){let c=Yh(e).$implicit,s=KI();return Zh(s.themeService.setThemeId(c.mode,n.value))}),UI(4,Ua,10,3,`mat-radio-button`,9,Ba),Od()}if(a&2){let e=u.$implicit,t=KI();yy(`id`,e.mode+`-theme-title`),gm(),Bd(` `,e.title,` `),gm(),VI(t.themeService.activeMode()===e.mode?2:-1),gm(),yy(`value`,t.themeService.themeIds()[e.mode]),xd(`aria-labelledby`,e.mode+`-theme-title`),gm(),$I(e.themes)}}var ma=(()=>{class a{constructor(){this.themeService=p(w),this.customStylesService=p(fa$1),this.stylesPath=`../${x.Styles}`,this.modes=[{mode:`system`,label:`System`},{mode:`light`,label:`Light`},{mode:`dark`,label:`Dark`}],this.groups=[this.createGroup(`light`,`Light theme`),this.createGroup(`dark`,`Dark theme`)]}createGroup(e,t){return{mode:e,title:t,themes:M.filter(n=>n.mode===e)}}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-appearance-settings`]],decls:9,vars:2,consts:[[1,`page-card`],[`id`,`mode-title`,1,`card-title`],[`aria-labelledby`,`mode-title`,`hideSingleSelectionIndicator`,``,1,`modes`,3,`change`,`value`],[3,`value`],[1,`info`,`info-text`],[3,`routerLink`],[1,`group-title`,3,`id`],[1,`active-mark`],[1,`themes`,3,`change`,`value`],[1,`theme`,3,`value`],[1,`theme-content`],[`aria-hidden`,`true`,1,`sample`],[1,`sample-translation`],[1,`sample-primary`],[1,`sample-accent`]],template:function(t,n){t&1&&(sa$1(0,`mat-card`,0)(1,`h2`,1),IS(2,`Appearance`),Od(),sa$1(3,`mat-button-toggle-group`,2),by(`change`,function(s){return n.themeService.setMode(s.value)}),UI(4,La,2,2,`mat-button-toggle`,3,sa),Od(),LI(6,Ga,5,1,`p`,4),UI(7,ja,6,5,null,null,sa),Od()),t&2&&(gm(3),yy(`value`,n.themeService.mode()),gm(),$I(n.modes),gm(2),VI(n.customStylesService.hasCustomColors()?6:-1),gm(),$I(n.groups))},dependencies:[la,nt,We,_,I,ca,it,Ze,Pt],styles:[`.modes[_ngcontent-%COMP%]{align-self:flex-start}.info[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-main)}.active-mark[_ngcontent-%COMP%]{font-weight:400;color:var(--%NS%mat-sys-on-surface-variant)}.themes[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:var(--%NS%padding-small)}.theme-content[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%padding-small);cursor:pointer}.sample[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--%NS%padding-small);padding:var(--%NS%padding-small);border:1px solid var(--%NS%mat-sys-outline);border-radius:4px;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);color:var(--%NS%font-color-main)}.sample-translation[_ngcontent-%COMP%]{color:var(--%NS%font-color-translation)}.sample-primary[_ngcontent-%COMP%], .sample-accent[_ngcontent-%COMP%]{width:14px;height:14px;border-radius:50%}.sample-primary[_ngcontent-%COMP%]{background:var(--%NS%color-primary)}.sample-accent[_ngcontent-%COMP%]{background:var(--%NS%color-accent)}`]})}}return a})();var ga=(()=>{class a{constructor(){this.formControl=new Nn(``),this.externalDictionaryService=p(z);let e=this.externalDictionaryService.getLocalStorageStringValue()||`
[Et] https://www.etymonline.com/search?type=all&q=%%pattern%%
[Ld] https://www.ldoceonline.com/dictionary/%%pattern%%
[Cm] https://dictionary.cambridge.org/dictionary/english/%%pattern%%
[MW] https://www.merriam-webster.com/dictionary/%%pattern%%
[Ox] https://www.oxfordlearnersdictionaries.com/definition/english/%%pattern%%
[Co] https://www.collinsdictionary.com/dictionary/english/%%pattern%%
[W] https://en.wiktionary.org/wiki/%%pattern%%
[G] https://translate.google.com/details?sl=en&tl=ru&text=%%pattern%%&op=translate
`;this.formControl.setValue(e)}apply(){this.externalDictionaryService.setItemsFromString(this.formControl.value||``)}restore(){this.formControl.setValue(u),this.externalDictionaryService.setItemsFromString(u)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-external-dictionary-settings`]],decls:20,vars:1,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`links`],[`matInput`,``,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,`rows`,`10`,3,`formControl`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`],[`mat-button`,``,3,`click`]],template:function(t,n){t&1&&(sa$1(0,`mat-card`,0)(1,`h2`,1),IS(2,`Online dictionaries`),Od(),sa$1(3,`p`,2),IS(4,` One link per line: `),sa$1(5,`code`),IS(6,`[label] url`),Od(),IS(7,`, with `),sa$1(8,`code`),IS(9,`%%pattern%%`),Od(),IS(10,` in place of the word. `),Od(),sa$1(11,`mat-form-field`,3)(12,`mat-label`),IS(13,`Links`),Od(),sa$1(14,`textarea`,4),bC(),Od()(),sa$1(15,`div`,5)(16,`button`,6),by(`click`,function(){return n.apply()}),IS(17,`Apply`),Od(),sa$1(18,`button`,7),by(`click`,function(){return n.restore()}),IS(19,`Restore defaults`),Od()()()),t&2&&(gm(14),yy(`formControl`,n.formControl),CC())},dependencies:[zi,nn$1,qi,Ur,Pn,I,en$1,Ji,ft,_e],styles:[`.links[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}`],changeDetection:1})}}return a})();var pa=(()=>{class a{constructor(){this.exportImportService=p(M$1),this.fileImportService=p(L),this.morphologySettingsService=p(k),this.isBuiltInMorphologyUsed=this.morphologySettingsService.isBuiltInMorphologyUsed,this.accept=A.join(`,`),this.update=AU()}useBuiltInMorphology(e){this.morphologySettingsService.useBuiltInMorphology(e)}readMorphologyReplaceRules(e){this.fileImportService.importChosenJson(e,this.exportImportService.morphologyReplaceRulesImport)}readMorphology(e){this.fileImportService.importChosenJson(e,this.exportImportService.morphologyImport)}readDictionary(e){this.fileImportService.importChosenJson(e,this.exportImportService.dictionaryImport)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-import-dictionary`]],outputs:{update:`update`},decls:40,vars:7,consts:[[`morphologyFileInput`,``],[`morphologyReplaceRulesFileInput`,``],[`dictionaryFileInput`,``],[1,`page-card`],[1,`card-title`],[1,`info-text`],[1,`button-row`,`card-actions`],[`mat-stroked-button`,``,3,`click`],[1,`morphology`],[`role`,`heading`,`aria-level`,`2`,1,`morphology-title`],[`href`,`assets/wordnet/license.txt`,`target`,`_blank`],[1,`built-in-checkbox`,3,`change`,`checked`],[1,`info-text`,`files-text`],[1,`button-row`],[`mat-stroked-button`,``,3,`click`,`disabled`],[`type`,`file`,1,`hidden-file-input`,3,`change`,`accept`]],template:function(t,n){if(t&1){let c=ZI();sa$1(0,`mat-card`,3)(1,`h2`,4),IS(2,`Local dictionary`),Od(),sa$1(3,`p`,5),IS(4,` The file replaces the current dictionary. It can be in an archive (.zip, .gz, .tar): several dictionaries from one archive are joined. A large dictionary can take a few minutes. `),Od(),sa$1(5,`div`,6)(6,`button`,7),by(`click`,function(){Yh(c);let i=eS(39);return Zh(i.click())}),sa$1(7,`mat-icon`),IS(8,`upload_file`),Od(),IS(9,` Import dictionary `),Od()()(),sa$1(10,`mat-expansion-panel`,8)(11,`mat-expansion-panel-header`)(12,`mat-panel-title`,9),IS(13,`Morphology`),Od(),sa$1(14,`mat-panel-description`),IS(15),Od()(),sa$1(16,`p`,5),IS(17,` Finds the dictionary form of a word: went → go, wolves → wolf. The built-in one is for English and uses the data of `),sa$1(18,`a`,10),IS(19,`WordNet`),Od(),IS(20,`. `),Od(),sa$1(21,`mat-checkbox`,11),by(`change`,function(i){return n.useBuiltInMorphology(i.checked)}),IS(22,` Use built-in morphology `),Od(),sa$1(23,`p`,12),IS(24,` Your own files, for example for another language, are used only when the built-in morphology is off. Each file replaces the data imported before and can be in an archive. Reload the page after the import to apply the new data. `),Od(),sa$1(25,`div`,13)(26,`button`,14),by(`click`,function(){Yh(c);let i=eS(35);return Zh(i.click())}),sa$1(27,`mat-icon`),IS(28,`upload_file`),Od(),IS(29,` Import morphology `),Od(),sa$1(30,`button`,14),by(`click`,function(){Yh(c);let i=eS(37);return Zh(i.click())}),sa$1(31,`mat-icon`),IS(32,`upload_file`),Od(),IS(33,` Import morphology rules `),Od()()(),sa$1(34,`input`,15,0),by(`change`,function(i){return n.readMorphology(i)}),Od(),sa$1(36,`input`,15,1),by(`change`,function(i){return n.readMorphologyReplaceRules(i)}),Od(),sa$1(38,`input`,15,2),by(`change`,function(i){return n.readDictionary(i)}),Od()}t&2&&(gm(15),Bd(` `,n.isBuiltInMorphologyUsed()?`Built-in, English`:`Imported files`,` `),gm(6),yy(`checked`,n.isBuiltInMorphologyUsed()),gm(5),yy(`disabled`,n.isBuiltInMorphologyUsed()),gm(4),yy(`disabled`,n.isBuiltInMorphologyUsed()),gm(4),yy(`accept`,n.accept),gm(2),yy(`accept`,n.accept),gm(2),yy(`accept`,n.accept))},dependencies:[I$1,Pn,_,I,ge,ae,fn,Ie,gn$1,un$2,hn$1,Ce,Wt],styles:[`[_nghost-%COMP%]{display:contents}.morphology[_ngcontent-%COMP%]{--%NS%mat-expansion-container-shape: var(--%NS%mat-sys-corner-medium);--%NS%mat-expansion-container-background-color: var(--%NS%mat-sys-surface-container-low);--%NS%mat-expansion-header-text-font: inherit;--%NS%mat-expansion-container-text-tracking: normal;margin:0}.morphology-title[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-large)}.built-in-checkbox[_ngcontent-%COMP%]{margin-inline-start:-11px}.files-text[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}.morphology[_ngcontent-%COMP%]     .mat-expansion-panel-header, .morphology[_ngcontent-%COMP%]     .mat-expansion-panel-body{padding-inline:var(--%NS%padding-main)}`]})}}return a})();var ha=(()=>{class a{static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-dictionary-settings`]],decls:2,vars:0,template:function(t,n){t&1&&vy(0,`app-import-dictionary`)(1,`app-external-dictionary-settings`)},dependencies:[ga,pa],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-main)}`]})}}return a})();var Ha=(a,u)=>u.kind;function Qa(a,u){if(a&1&&(sa$1(0,`mat-error`),IS(1),Od()),a&2){let e=u.$implicit;gm(),$y(e.message)}}var ba=(()=>{class a{constructor(){this.link=xU.required(),this.editorLinksService=p(Mn),this.noticeService=p(ut$1),this.linkModel=WS(()=>({url:this.editorLinksService.getUrl(this.link().id)})),this.linkForm=li(this.linkModel,e=>{Ss(e.url,({value:t})=>{let n=t().trim();return!n||E(n)?null:{kind:`url`,message:`Enter a link that starts with https:// or http://`}})})}save(){let e=this.linkForm.url();e.markAsTouched(),e.valid()&&this.saveUrl(e.value().trim())}restoreDefault(){this.saveUrl(this.link().defaultUrl)}saveUrl(e){this.editorLinksService.setUrl(this.link(),e),this.linkModel.set({url:e}),this.noticeService.show(`The link is saved`)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-link-settings`]],inputs:{link:[1,`link`]},decls:18,vars:4,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`link`],[`matInput`,``,`type`,`url`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`keydown.enter`,`formField`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`],[`mat-button`,``,3,`click`]],template:function(t,n){t&1&&(sa$1(0,`mat-card`,0)(1,`h2`,1),IS(2),Od(),sa$1(3,`p`,2),IS(4),Od(),sa$1(5,`mat-form-field`,3)(6,`mat-label`),IS(7),Od(),sa$1(8,`input`,4),bC(),by(`keydown.enter`,function(){return n.save()}),Od(),sa$1(9,`mat-hint`),IS(10,`Leave empty to hide the icon`),Od(),UI(11,Qa,2,1,`mat-error`,null,Ha),Od(),sa$1(13,`div`,5)(14,`button`,6),by(`click`,function(){return n.save()}),IS(15,`Save`),Od(),sa$1(16,`button`,7),by(`click`,function(){return n.restoreDefault()}),IS(17,`Restore default`),Od()()()),t&2&&(gm(2),$y(n.link().title),gm(2),Bd(``,n.link().description,` The link is an icon at the top of the book editor.`),gm(3),Bd(``,n.link().title,` link`),gm(),yy(`formField`,n.linkForm.url),CC(),gm(3),$I(n.linkForm.url().errors()))},dependencies:[Is,I$1,Pn,_,I,en$1,Ji,ft,_e,ve$1,Et],styles:[`.link[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}`]})}}return a})();var Wa=(a,u)=>u.kind;function Xa(a,u){if(a&1&&(sa$1(0,`mat-error`),IS(1),Od()),a&2){let e=u.$implicit;gm(),$y(e.message)}}var _a=(()=>{class a{constructor(){this.onlineTranslationService=p(Pa$1),this.noticeService=p(ut$1),this.textPlaceholder=it$1,this.urlModel=Ge({url:this.onlineTranslationService.urlTemplate()}),this.urlForm=li(this.urlModel,e=>{Ss(e.url,({value:t})=>Pe(t().trim())?null:{kind:`url`,message:`Enter a link that starts with https:// or http:// and has ${it$1}`})})}save(){let e=this.urlForm.url();e.markAsTouched(),e.valid()&&this.saveUrl(e.value().trim())}restoreDefault(){this.saveUrl(Ft)}saveUrl(e){this.onlineTranslationService.setUrlTemplate(e),this.urlModel.set({url:e}),this.noticeService.show(`The link is saved`)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-online-translation-settings`]],decls:20,vars:3,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[3,`change`,`checked`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`link`],[`matInput`,``,`type`,`url`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`keydown.enter`,`formField`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`],[`mat-button`,``,3,`click`]],template:function(t,n){t&1&&(sa$1(0,`mat-card`,0)(1,`h2`,1),IS(2,`Online translation`),Od(),sa$1(3,`p`,2),IS(4,` A sentence without a translation gets an icon in its place. The icon opens the translation of the sentence in a new tab. `),Od(),sa$1(5,`mat-checkbox`,3),by(`change`,function(s){return n.onlineTranslationService.setIsOn(s.checked)}),IS(6,` Show the icon of the online translation `),Od(),sa$1(7,`mat-form-field`,4)(8,`mat-label`),IS(9,`Online translation link`),Od(),sa$1(10,`input`,5),bC(),by(`keydown.enter`,function(){return n.save()}),Od(),sa$1(11,`mat-hint`),IS(12),Od(),UI(13,Xa,2,1,`mat-error`,null,Wa),Od(),sa$1(15,`div`,6)(16,`button`,7),by(`click`,function(){return n.save()}),IS(17,`Save`),Od(),sa$1(18,`button`,8),by(`click`,function(){return n.restoreDefault()}),IS(19,`Restore default`),Od()()()),t&2&&(gm(5),yy(`checked`,n.onlineTranslationService.isOn()),gm(5),yy(`formField`,n.urlForm.url),CC(),gm(2),Bd(` `,n.textPlaceholder,` is the place of the sentence. In Google Translate "sl" is the language of the book, "tl" is your language `),gm(),$I(n.urlForm.url().errors()))},dependencies:[Is,I$1,Pn,_,I,ge,ae,en$1,Ji,ft,_e,ve$1,Et],styles:[`.link[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}`]})}}return a})();var Za=(a,u)=>u.id;function Ka(a,u){if(a&1&&vy(0,`app-link-settings`,0),a&2){let e=u.$implicit;yy(`link`,e)}}var fa=(()=>{class a{constructor(){this.links=U}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-other-settings`]],decls:3,vars:0,consts:[[3,`link`]],template:function(t,n){t&1&&(vy(0,`app-online-translation-settings`),UI(1,Ka,1,1,`app-link-settings`,0,Za)),t&2&&(gm(),$I(n.links))},dependencies:[ba,_a],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-main)}`]})}}return a})();var Ya=(a,u)=>u.path;function Ja(a,u){if(a&1&&(sa$1(0,`a`,5,1),IS(2),Od()),a&2){let e=u.$implicit,t=eS(1);yy(`routerLink`,e.path)(`active`,t.isActive),gm(2),Bd(` `,e.label,` `)}}var va=(()=>{class a{constructor(){this.tabs=[{path:x.Appearance,label:`Appearance`},{path:x.Styles,label:`Book styles`},{path:x.Dictionary,label:`Dictionary`},{path:x.Sync,label:`Sync`},{path:x.Other,label:`Other`}]}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-settings`]],decls:8,vars:1,consts:[[`tabPanel`,``],[`routerLinkActive`,`routerLinkActive`],[1,`app-page`],[`title`,`Settings`],[`mat-tab-nav-bar`,``,`mat-stretch-tabs`,`false`,`animationDuration`,`0ms`,1,`tabs`,3,`tabPanel`],[`mat-tab-link`,``,`routerLinkActive`,``,3,`routerLink`,`active`],[1,`tab-panel`]],template:function(t,n){if(t&1&&(sa$1(0,`div`,2),vy(1,`app-page-header`,3),sa$1(2,`nav`,4),UI(3,Ja,3,3,`a`,5,Ya),Od(),sa$1(5,`mat-tab-nav-panel`,6,0),vy(7,`router-outlet`),Od()()),t&2){let c=eS(6);gm(2),yy(`tabPanel`,c),gm(),$I(n.tabs)}},dependencies:[dn$1,Xe$1,ln$1,Je,xt,Pt,ko,fr],styles:[`.tab-panel[_ngcontent-%COMP%]{display:block}.tabs[_ngcontent-%COMP%]{width:0;min-width:100%}`]})}}return a})();function en(a,u){if(a&1){let e=ZI();sa$1(0,`button`,8),by(`click`,function(){Yh(e);let n=KI();return Zh(n.valueChange.emit(``))}),sa$1(1,`mat-icon`),IS(2,`close`),Od()()}if(a&2){let e=KI();xd(`aria-label`,`Reset: `+e.setting().label)}}function tn(a,u){if(a&1){let e=ZI();sa$1(0,`button`,9),by(`click`,function(){Yh(e);let n=KI();return Zh(n.valueChange.emit(`none`))}),sa$1(1,`mat-icon`),IS(2,`hide_image`),Od()()}if(a&2){let e=KI();xd(`aria-label`,`No image: `+e.setting().label)}}var ya=`No image`;var ka=(()=>{class a{constructor(){this.setting=xU.required(),this.defaultValue=xU(``),this.image=xU(),this.valueChange=AU(),this.fileChange=AU(),this.hasDefaultImage=$S(()=>![``,`none`].includes(this.defaultValue())),this.placeholder=$S(()=>this.hasDefaultImage()?`Image of the theme`:ya),this.text=$S(()=>{let{value:e}=this.setting();switch(e){case ut:return this.image()===void 0?`Loading…`:this.image()?.fileName??``;case`none`:return ya;default:return e}}),this.hint=$S(()=>this.image()===null?`The file is not found, choose it again`:this.setting().hint)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-image-field`]],inputs:{setting:[1,`setting`],defaultValue:[1,`defaultValue`],image:[1,`image`]},outputs:{valueChange:`valueChange`,fileChange:`fileChange`},decls:14,vars:6,consts:[[`fileInput`,``],[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,1,`field`],[`matInput`,``,`readonly`,``,1,`text`,3,`click`,`keydown.enter`,`placeholder`,`value`],[`matSuffix`,``,1,`buttons`],[`mat-icon-button`,``,`matTooltip`,`Choose a file`,3,`click`],[`mat-icon-button`,``,`matTooltip`,`Reset`],[`mat-icon-button`,``,`matTooltip`,`No image`],[`type`,`file`,`accept`,`image/*`,1,`hidden-file-input`,3,`change`],[`mat-icon-button`,``,`matTooltip`,`Reset`,3,`click`],[`mat-icon-button`,``,`matTooltip`,`No image`,3,`click`]],template:function(t,n){if(t&1){let c=ZI();sa$1(0,`mat-form-field`,1)(1,`mat-label`),IS(2),Od(),sa$1(3,`input`,2),by(`click`,function(){Yh(c);let i=eS(13);return Zh(i.click())})(`keydown.enter`,function(){Yh(c);let i=eS(13);return Zh(i.click())}),Od(),sa$1(4,`span`,3)(5,`button`,4),by(`click`,function(){Yh(c);let i=eS(13);return Zh(i.click())}),sa$1(6,`mat-icon`),IS(7,`upload_file`),Od()(),LI(8,en,3,1,`button`,5)(9,tn,3,1,`button`,6),Od(),sa$1(10,`mat-hint`),IS(11),Od()(),sa$1(12,`input`,7,0),by(`change`,function(i){return n.fileChange.emit(i)}),Od()}t&2&&(gm(2),$y(n.setting().label),gm(),yy(`placeholder`,n.placeholder())(`value`,n.text()),gm(2),xd(`aria-label`,`Choose a file: `+n.setting().label),gm(3),VI(n.setting().value?8:n.hasDefaultImage()?9:-1),gm(3),$y(n.hint()))},dependencies:[I$1,S,Ce,Wt,en$1,Ji,ft,_e,ve$1,kt,Ge$1,ee],styles:[`.field[_ngcontent-%COMP%]{width:100%;--%NS%mat-form-field-outlined-input-text-placeholder-color: color-mix(in srgb, var(--%NS%mat-sys-on-surface) 45%, transparent)}.text[_ngcontent-%COMP%]{cursor:pointer;text-overflow:ellipsis}.buttons[_ngcontent-%COMP%]{display:flex}mat-hint[_ngcontent-%COMP%]{font-size:12px}`]})}}return a})();function Sa(a){let u=`#000000`,e=document.createElement(`canvas`).getContext(`2d`);if(!e)return u;e.fillStyle=u,e.fillStyle=a;let t=String(e.fillStyle);if(t.startsWith(`#`))return t;let n=/^rgba\((\d+), (\d+), (\d+),/.exec(t)?.slice(1);return n?`#`+n.map(c=>Number(c).toString(16).padStart(2,`0`)).join(``):u}function an(a,u){if(a&1){let e=ZI();sa$1(0,`span`,5)(1,`input`,6),by(`input`,function(n){Yh(e);let c=KI();return Zh(c.changeValue(n.target.value))}),Od()()}if(a&2){let e=KI();jd(`background`,e.currentColor()),gm(),yy(`value`,e.pickerColor()),xd(`aria-label`,`Choose a color: `+e.setting().label)}}function nn(a,u){a&1&&(sa$1(0,`span`,3),IS(1,`px`),Od())}function on(a,u){if(a&1){let e=ZI();sa$1(0,`button`,7),by(`click`,function(){Yh(e);let n=KI();return Zh(n.changeValue(``))}),sa$1(1,`mat-icon`),IS(2,`close`),Od()()}if(a&2){let e=KI();xd(`aria-label`,`Reset: `+e.setting().label)}}function rn(a,u){a&1&&(sa$1(0,`mat-hint`),IS(1),Od()),a&2&&(gm(),$y(u))}var wa=(()=>{class a{constructor(){this.setting=xU.required(),this.defaultValue=xU(``),this.valueChange=AU(),this.isInPixels=$S(()=>!!this.setting().pixelLimits),this.draft=WS(()=>this.convertToText(this.setting().value)),this.placeholder=$S(()=>this.convertToText(this.defaultValue())),this.draftCssValue=$S(()=>{let e=this.draft().trim(),{cssProperty:t,pixelLimits:n}=this.setting();return e?n?oa$1(e,n):CSS.supports(t,e)?e:null:``}),this.hint=$S(()=>{let{value:e,hint:t}=this.setting();return e&&!this.convertToText(e)?`Current value: ${e}`:t}),this.hasColorPicker=$S(()=>[`color`,`background`].includes(this.setting().cssProperty)),this.currentColor=$S(()=>this.draftCssValue()||this.setting().value||this.defaultValue()),this.pickerColor=$S(()=>this.hasColorPicker()?Sa(this.currentColor()):``),this.errorText=$S(()=>{let{pixelLimits:e}=this.setting();return e?`enter a whole number from ${e.min} to ${e.max}`:`this is not a valid CSS value`}),this.errorStateMatcher={isErrorState:()=>this.draftCssValue()===null}}changeValue(e){this.draft.set(e);let t=this.draftCssValue();t!==null&&t!==this.setting().value&&this.valueChange.emit(t)}convertToText(e){return this.isInPixels()?$e(e):e}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-style-field`]],inputs:{setting:[1,`setting`],defaultValue:[1,`defaultValue`]},outputs:{valueChange:`valueChange`},decls:10,vars:10,consts:[[`appearance`,`outline`,`floatLabel`,`always`,`subscriptSizing`,`dynamic`,1,`field`],[`matPrefix`,``,1,`swatch`,3,`background`],[`matInput`,``,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`ngModelChange`,`errorStateMatcher`,`placeholder`,`ngModel`],[`matTextSuffix`,``],[`matSuffix`,``,`mat-icon-button`,``],[`matPrefix`,``,1,`swatch`],[`type`,`color`,1,`color-picker`,3,`input`,`value`],[`matSuffix`,``,`mat-icon-button`,``,3,`click`]],template:function(t,n){if(t&1&&(sa$1(0,`mat-form-field`,0)(1,`mat-label`),IS(2),Od(),LI(3,an,2,4,`span`,1),sa$1(4,`input`,2),bC(),by(`ngModelChange`,function(s){return n.changeValue(s)}),Od(),LI(5,nn,2,0,`span`,3),LI(6,on,3,1,`button`,4),LI(7,rn,2,1,`mat-hint`),sa$1(8,`mat-error`),IS(9),Od()()),t&2){let c;gm(2),$y(n.setting().label),gm(),VI(n.hasColorPicker()?3:-1),gm(),yy(`errorStateMatcher`,n.errorStateMatcher)(`placeholder`,n.placeholder())(`ngModel`,n.draft()),xd(`inputmode`,n.isInPixels()?`numeric`:null),CC(),gm(),VI(n.isInPixels()?5:-1),gm(),VI(n.draft()||n.setting().value?6:-1),gm(),VI((c=n.hint())?7:-1,c),gm(2),Bd(`Not saved: `,n.errorText())}},dependencies:[Ki,nn$1,qi,Gr,I$1,S,Ce,Wt,en$1,Ji,ft,_e,ve$1,Et,zt,kt],styles:[`.field[_ngcontent-%COMP%]{width:100%;--%NS%mat-form-field-outlined-input-text-placeholder-color: color-mix(in srgb, var(--%NS%mat-sys-on-surface) 45%, transparent)}.swatch[_ngcontent-%COMP%]{position:relative;display:block;width:28px;height:28px;margin:0 var(--%NS%padding-small) 0 12px;border:1px solid var(--%NS%mat-sys-outline);border-radius:50%}.swatch[_ngcontent-%COMP%]:focus-within{outline:2px solid var(--%NS%color-primary);outline-offset:2px}.color-picker[_ngcontent-%COMP%]{position:absolute;inset:0;width:100%;height:100%;padding:0;opacity:0;cursor:pointer}mat-hint[_ngcontent-%COMP%], mat-error[_ngcontent-%COMP%]{font-size:12px}`]})}}return a})();var xa=(()=>{class a{constructor(){this.styles=xU.required()}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-styles-preview`]],inputs:{styles:[1,`styles`]},decls:23,vars:2,consts:[[1,`preview`],[`aria-hidden`,`true`,1,`tools`],[1,`primary`],[1,`accent`],[1,`warn`],[1,`page`],[1,`header`],[1,`paragraph`,`current`],[1,`translation`],[1,`paragraph`,`marked`],[1,`dictionary`],[1,`term`]],template:function(t,n){t&1&&(sa$1(0,`div`,0)(1,`div`,1)(2,`mat-icon`,2),IS(3,`home`),Od(),sa$1(4,`mat-icon`,3),IS(5,`star`),Od(),sa$1(6,`mat-icon`,4),IS(7,`delete`),Od()(),sa$1(8,`div`,5)(9,`div`,6),IS(10,`Chapter 1`),Od(),sa$1(11,`p`,7)(12,`span`),IS(13,`The rain had stopped by morning.`),Od(),sa$1(14,`span`,8),IS(15,` La pluie avait cessé au matin.`),Od()(),sa$1(16,`p`,9),IS(17,`She opened the window and listened to the quiet street.`),Od()(),sa$1(18,`div`,10)(19,`div`,11),IS(20,`listen`),Od(),sa$1(21,`div`),IS(22,`to give attention to a sound`),Od()()()),t&2&&hS(n.styles())},dependencies:[Ce,Wt],styles:[`.preview[_ngcontent-%COMP%]{overflow:hidden;border-radius:4px;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);font-family:var(--%NS%font-family);color:var(--%NS%font-color-main);overflow-wrap:break-word}.tools[_ngcontent-%COMP%]{display:flex;justify-content:center;gap:var(--%NS%padding-main);padding:var(--%NS%padding-small);box-shadow:0 1px var(--%NS%mat-sys-outline)}.primary[_ngcontent-%COMP%]{color:var(--%NS%color-primary)}.accent[_ngcontent-%COMP%]{color:var(--%NS%color-accent)}.warn[_ngcontent-%COMP%]{color:var(--%NS%color-warn)}.page[_ngcontent-%COMP%]{box-sizing:border-box;max-width:var(--%NS%max-book-width);margin:0 auto;padding:var(--%NS%padding-main);font-size:var(--%NS%font-size-original-text)}.header[_ngcontent-%COMP%]{padding:var(--%NS%padding-small);text-align:center;color:var(--%NS%font-color-accent);background:var(--%NS%background-color-accent)}.paragraph[_ngcontent-%COMP%]{margin:var(--%NS%padding-main) 0 0;padding:var(--%NS%padding-small)}.paragraph.current[_ngcontent-%COMP%]{outline:2px solid var(--%NS%color-accent)}.paragraph.marked[_ngcontent-%COMP%]{border-left:2px solid var(--%NS%color-primary)}.translation[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-translation-text);color:var(--%NS%font-color-translation)}.dictionary[_ngcontent-%COMP%]{padding:var(--%NS%padding-main);border-top:1px solid var(--%NS%mat-sys-outline-variant);font-size:var(--%NS%dictionary-main-font-size)}.term[_ngcontent-%COMP%]{font-size:var(--%NS%dictionary-header-font-size);font-weight:700}`]})}}return a})();var ln=(a,u)=>u.title;var dn=(a,u)=>u.cssVariable;function cn(a,u){if(a&1){let e=ZI();sa$1(0,`app-image-field`,12),by(`valueChange`,function(n){Yh(e);let c=KI().$implicit,s=KI(2);return Zh(s.customStylesService.setStyle(c.cssVariable,n))})(`fileChange`,function(n){Yh(e);let c=KI(3);return Zh(c.importBackgroundImage(n))}),Od()}if(a&2){let e=KI().$implicit,t=KI(2);yy(`setting`,e)(`defaultValue`,t.defaultValues()[e.cssVariable])(`image`,t.customStylesService.backgroundImage())}}function sn(a,u){if(a&1){let e=ZI();sa$1(0,`app-style-field`,13),by(`valueChange`,function(n){Yh(e);let c=KI().$implicit,s=KI(2);return Zh(s.customStylesService.setStyle(c.cssVariable,n))}),Od()}if(a&2){let e=KI().$implicit,t=KI(2);yy(`setting`,e)(`defaultValue`,t.defaultValues()[e.cssVariable])}}function mn(a,u){if(a&1&&LI(0,cn,1,3,`app-image-field`,10)(1,sn,1,2,`app-style-field`,11),a&2){let e=u.$implicit;VI(e.cssProperty===`background-image`?0:1)}}function un(a,u){if(a&1&&(sa$1(0,`h3`,8),IS(1),Od(),sa$1(2,`div`,9),UI(3,mn,2,1,null,null,dn),Od()),a&2){let e=u.$implicit;gm(),$y(e.title),gm(2),$I(e.settings)}}var Ca=(()=>{class a{constructor(){this.customStylesService=p(fa$1),this.themeService=p(w),this.fileImportService=p(L),this.groups=$S(()=>la$1.map(e=>({title:e,settings:this.customStylesService.customStyles().filter(t=>t.group===e)}))),this.defaultValues=$S(()=>(this.themeService.activeThemeId(),Object.fromEntries(gt.map(({cssVariable:e})=>[e,this.getDefaultValue(e)])))),this.hasCustomStyles=$S(()=>this.customStylesService.customStyles().some(({value:e})=>e)),this.defaultStyles=getComputedStyle(document.body)}importBackgroundImage(e){this.fileImportService.importChosenImage(e,t=>this.customStylesService.setBackgroundImage$(t))}getDefaultValue(e){return this.defaultStyles.getPropertyValue(e).trim().replace(/\s+/g,` `)}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-styles-settings`]],decls:20,vars:3,consts:[[1,`layout`],[1,`page-card`,`preview`],[1,`card-title`],[3,`styles`],[1,`page-card`],[1,`top`],[`mat-button`,``,1,`warn-button`,3,`click`,`disabled`],[1,`info-text`],[1,`group-title`],[1,`fields`],[3,`setting`,`defaultValue`,`image`],[3,`setting`,`defaultValue`],[3,`valueChange`,`fileChange`,`setting`,`defaultValue`,`image`],[3,`valueChange`,`setting`,`defaultValue`]],template:function(t,n){t&1&&(sa$1(0,`div`,0)(1,`mat-card`,1)(2,`h2`,2),IS(3,`Preview`),Od(),vy(4,`app-styles-preview`,3),Od(),sa$1(5,`mat-card`,4)(6,`div`,5)(7,`h2`,2),IS(8,`Book page styles`),Od(),sa$1(9,`button`,6),by(`click`,function(){return n.customStylesService.resetStyles()}),IS(10,` Reset styles `),Od()(),sa$1(11,`p`,7),IS(12,` Sizes are in pixels, the page image is a file, the other fields take CSS values. Changes are saved as you type; an empty field means the default value. `),Od(),sa$1(13,`p`,7),IS(14,` Colors and backgrounds are kept separately for light and dark themes. Now you change the `),sa$1(15,`strong`),IS(16),Od(),IS(17,` ones. `),Od(),UI(18,un,5,1,null,null,ln),Od()()),t&2&&(gm(4),yy(`styles`,n.customStylesService.customStyleMap()),gm(5),yy(`disabled`,!n.hasCustomStyles()),gm(7),$y(n.themeService.activeMode()),gm(2),$I(n.groups()))},dependencies:[I$1,Pn,_,I,ka,wa,xa],styles:[`.layout[_ngcontent-%COMP%]{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--%NS%padding-main)}@media(min-width:1000px){.layout[_ngcontent-%COMP%]{grid-template-columns:minmax(0,3fr) minmax(0,2fr);align-items:start}}@media(min-width:1000px){.preview[_ngcontent-%COMP%]{order:1;position:sticky;top:var(--%NS%padding-main)}}.top[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:var(--%NS%padding-small)}.fields[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));gap:var(--%NS%padding-large) var(--%NS%padding-main)}`]})}}return a})();var gn=new v(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var Ke=class{source;checked;constructor(u,e){this.source=u,this.checked=e}};var rt=(()=>{class a{_elementRef=p(se);_focusMonitor=p(m_);_changeDetectorRef=p(lv);defaults=p(gn);_injector=p(G);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new Ke(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=r3();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new ve;toggleChange=new ve;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){p(wn).load(At);let e=p(new rv(`tabindex`),{optional:!0}),t=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=t.color||`accent`,this.id=this._uniqueId=p(vi).getId(`mat-mdc-slide-toggle-`),this.hideIcon=t.hideIcon??!1,this.disabledInteractive=t.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get(Qn,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new Ke(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(t){return new(t||a)};static ɵcmp=(function(){let e=[`switch`],t=[`*`];function n(c,s){c&1&&(sa$1(0,`span`,11),sp(),sa$1(1,`svg`,13),vy(2,`path`,14),Od(),sa$1(3,`svg`,15),vy(4,`path`,16),Od()())}return Kr({type:a,selectors:[[`mat-slide-toggle`]],viewQuery:function(s,i){if(s&1&&Ld(e,5),s&2){let y;My(y=Ny())&&(i._switchElement=y.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(s,i){s&2&&(Ey(`id`,i.id),xd(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),gS(i.color?`mat-`+i.color:``),Vd(`mat-mdc-slide-toggle-focused`,i._focused)(`mat-mdc-slide-toggle-checked`,i.checked)(`mat-slide-toggle-full-width`,i.fullWidth)(`_mat-animation-noopable`,i._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,ii],color:`color`,disabled:[2,`disabled`,`disabled`,ii],fullWidth:[2,`fullWidth`,`fullWidth`,ii],disableRipple:[2,`disableRipple`,`disableRipple`,ii],tabIndex:[2,`tabIndex`,`tabIndex`,c=>c==null?0:PU(c)],checked:[2,`checked`,`checked`,ii],hideIcon:[2,`hideIcon`,`hideIcon`,ii],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ii]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[Ea([{provide:de,useExisting:hs(()=>a),multi:!0},{provide:j,useExisting:a,multi:!0}]),qr],ngContentSelectors:t,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(s,i){if(s&1&&(Iy(),sa$1(0,`div`,1)(1,`button`,2,0),by(`click`,function(){return i._handleClick()}),vy(3,`div`,3)(4,`span`,4),sa$1(5,`span`,5)(6,`span`,6)(7,`span`,7),vy(8,`span`,8),Od(),sa$1(9,`span`,9),vy(10,`span`,10),Od(),LI(11,n,5,0,`span`,11),Od()()(),sa$1(12,`label`,12),by(`click`,function(Ye){return Ye.stopPropagation()}),Sy(13),Od()()),s&2){let y=eS(2);yy(`labelPosition`,i.labelPosition),gm(),Vd(`mdc-switch--selected`,i.checked)(`mdc-switch--unselected`,!i.checked)(`mdc-switch--checked`,i.checked)(`mdc-switch--disabled`,i.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,i.disabledInteractive),yy(`tabIndex`,i.disabled&&!i.disabledInteractive?-1:i.tabIndex)(`disabled`,i.disabled&&!i.disabledInteractive),xd(`id`,i.buttonId)(`name`,i.name)(`aria-label`,i.ariaLabel)(`aria-labelledby`,i._getAriaLabelledBy())(`aria-describedby`,i.ariaDescribedby)(`aria-required`,i.required||null)(`aria-checked`,i.checked)(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null),gm(9),yy(`matRippleTrigger`,y)(`matRippleDisabled`,i.disableRipple||i.disabled)(`matRippleCentered`,!0),gm(),VI(i.hideIcon?-1:11),gm(),yy(`for`,i.buttonId),xd(`id`,i._labelId)}},dependencies:[un$1,g],styles:[`.mdc-switch {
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
`],encapsulation:2})})()}return a})();var Na=(()=>{class a{static ɵfac=function(t){return new(t||a)};static ɵmod=ye({type:a});static ɵinj=le({imports:[rt,Cf]})}return a})();var Ma=(()=>{class a{constructor(){this.syncPositionService=p(hn),this.syncUrl=Ge(localStorage.getItem(this.syncPositionService.syncUrlLocalStorageKey)||`http://localhost:3003`),this.isSyncOn=Ge(!!localStorage.getItem(this.syncPositionService.syncIsOnStorageKey))}save(){localStorage.setItem(this.syncPositionService.syncUrlLocalStorageKey,this.syncUrl().trim()),localStorage.setItem(this.syncPositionService.syncIsOnStorageKey,this.isSyncOn()?`true`:``),window.location.reload()}static{this.ɵfac=function(t){return new(t||a)}}static{this.ɵcmp=Kr({type:a,selectors:[[`app-sync-settings`]],decls:16,vars:2,consts:[[1,`page-card`],[1,`card-title`],[1,`info-text`],[1,`toggle`,3,`ngModelChange`,`ngModel`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`],[`matInput`,``,`type`,`url`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,3,`ngModelChange`,`ngModel`],[1,`button-row`,`card-actions`],[`mat-flat-button`,``,3,`click`]],template:function(t,n){t&1&&(sa$1(0,`mat-card`,0)(1,`h2`,1),IS(2,`Position sync`),Od(),sa$1(3,`p`,2),IS(4,`Keeps the reading position the same on several devices. It needs your own sync server.`),Od(),sa$1(5,`mat-slide-toggle`,3),bC(),qy(`ngModelChange`,function(s){return AS(n.isSyncOn,s)||(n.isSyncOn=s),s}),IS(6,`Sync the reading position`),Od(),sa$1(7,`mat-form-field`,4)(8,`mat-label`),IS(9,`Server URL`),Od(),sa$1(10,`input`,5),bC(),qy(`ngModelChange`,function(s){return AS(n.syncUrl,s)||(n.syncUrl=s),s}),Od()(),sa$1(11,`div`,6)(12,`button`,7),by(`click`,function(){return n.save()}),IS(13,`Apply`),Od(),sa$1(14,`span`,2),IS(15,`The page will be reloaded`),Od()()()),t&2&&(gm(5),Gy(`ngModel`,n.isSyncOn),CC(),gm(5),Gy(`ngModel`,n.syncUrl),CC())},dependencies:[Ki,nn$1,qi,Gr,I$1,Pn,_,I,en$1,Ji,ft,_e,Na,rt],styles:[`.toggle[_ngcontent-%COMP%]{margin:var(--%NS%padding-small) 0 var(--%NS%padding-large)}`]})}}return a})();var Pr=[{path:``,component:va,children:[{path:x.Appearance,component:ma},{path:x.Styles,component:Ca},{path:x.Dictionary,component:ha},{path:x.Sync,component:Ma},{path:x.Other,component:fa},{path:`**`,redirectTo:x.Appearance}]}];export{Pr as settingsRoutes};