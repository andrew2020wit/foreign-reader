import{c as dn,d as hn,g as sn,i as La,l as fa,o as Ue}from"./chunk-Dvjp-coj.js";import{t as o}from"./chunk-BbdKuZlT.js";import"./chunk-QVcULdyZ.js";import{t as $}from"./chunk-BCPtouGm.js";import{f as tt}from"./chunk-CAAp4R8L.js";import{$ as De,$t as RD,At as Ly,Br as re$1,Bt as Od,Cn as WS,Cr as ky,Ct as Jy,Di as k$1,Dt as Ky,Er as lr,Et as Kr,F as $S,Gt as Oy,H as BI,Hr as sm,Ht as On,In as aa,Jn as d3,K as Bd,Mn as Zy,Mr as p,Mt as MD,Nr as pS,On as Y,P as $I,Pn as _e$1,Pt as My,Qn as eS,Qt as R$1,R as AS,Sn as W,T as tn,Tn as XI,Ur as sr,Vr as rn,W as BU,Wn as ba,Wr as sw,Wt as Ot,X as Ce$1,Xr as ue$1,Xt as Qr,Yt as Qh,Z as Cy,Zr as uf,Zt as Qy,_r as jd,an as Ry,at as F,b as R,bi as xy,bn as Vd,bt as Jh,c as vt$1,ci as wC,d as D,dn as TD,ei as v,er as ee$1,et as Dm,fi as wn,fn as Tc,fr as ht,g as $e,gt as IC,hi as xS,hn as U8,hr as jI,i as ie$1,kt as Ld,ln as Se$1,mn as Ty,mt as HI,n as Pt$1,ni as ve$1,o as _e$2,p as f,pi as wy,pt as Ge,qr as tv,qt as Py,s as bt$1,sn as SS,t as K,tn as RS,ui as wf,v as Pt,vi as xd,wi as zI,wr as l3,wt as KI,x as We,xn as Vo,xr as kd,y as Q,yn as VU,yr as k,zr as qi$1}from"./main-QRTYQ637.js";import{n as on,t as Dt}from"./chunk-Td5WjuB7.js";import"./chunk-CLVaSqGU.js";import"./chunk-CV9-Juhq.js";import{c as kt,i as _e$3,n as Ji$1,o as en,s as ft}from"./chunk-0tGxvSqF.js";import{_ as qi$2,h as nn,i as Ki$1,n as Gr}from"./chunk-Cw0kg6AR.js";import{i as ee$2,n as Ge$1,r as Wt,t as Ce$2}from"./chunk-CkFxwpwH.js";import{n as S,t as I}from"./chunk-2VhzLdkQ.js";var y;(function(e){e[e.GoHome=0]=`GoHome`,e[e.GoToNextItem=1]=`GoToNextItem`,e[e.MarkIt=2]=`MarkIt`,e[e.ShowMenu=3]=`ShowMenu`,e[e.Sync=4]=`Sync`})(y||(y={}));var Ai=[{command:y.GoHome,keys:[`Home`]},{command:y.ShowMenu,keys:[`0`,`Escape`]},{command:y.GoToNextItem,keys:[`n`]},{command:y.MarkIt,keys:[`1`]},{command:y.Sync,keys:[`5`]}];var Ui=new RegExp(`^(?!\\p{Script=Latin})[\\p{Ll}\\p{Lo}]$`,`u`);var Ki=/^Key([A-Z])$/;function Bi(e){if(e.ctrlKey||e.altKey||e.metaKey)return null;let o=qi(e);return Ai.find(({keys:i})=>i.includes(o))?.command??null}function qi({key:e,code:o}){let t=Ki.exec(o)?.[1].toLowerCase();return t&&Ui.test(e)?t:e}var Di=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=ve$1({type:e});static ɵinj=ue$1({imports:[wf]})}return e})();var Yi=new v(`ListOption`);var Zi=(()=>{class e{_elementRef=p(ee$1);static ɵfac=function(i){return new(i||e)};static ɵdir=_e$1({type:e,selectors:[[``,`matListItemTitle`,``]],hostAttrs:[1,`mat-mdc-list-item-title`,`mdc-list-item__primary-text`]})}return e})();var Ji=(()=>{class e{_elementRef=p(ee$1);static ɵfac=function(i){return new(i||e)};static ɵdir=_e$1({type:e,selectors:[[``,`matListItemLine`,``]],hostAttrs:[1,`mat-mdc-list-item-line`,`mdc-list-item__secondary-text`]})}return e})();var te=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵdir=_e$1({type:e,selectors:[[``,`matListItemMeta`,``]],hostAttrs:[1,`mat-mdc-list-item-meta`,`mdc-list-item__end`]})}return e})();var Ei=(()=>{class e{_listOption=p(Yi,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()===`after`}static ɵfac=function(i){return new(i||e)};static ɵdir=_e$1({type:e,hostVars:4,hostBindings:function(i,n){i&2&&Vd(`mdc-list-item__start`,n._isAlignedAtStart())(`mdc-list-item__end`,!n._isAlignedAtStart())}})}return e})();var ie=(()=>{class e extends Ei{static ɵfac=(()=>{let t;return function(n){return(t||(t=Kr(e)))(n||e)}})();static ɵdir=_e$1({type:e,selectors:[[``,`matListItemAvatar`,``]],hostAttrs:[1,`mat-mdc-list-item-avatar`],features:[lr]})}return e})();var bt=(()=>{class e extends Ei{static ɵfac=(()=>{let t;return function(n){return(t||(t=Kr(e)))(n||e)}})();static ɵdir=_e$1({type:e,selectors:[[``,`matListItemIcon`,``]],hostAttrs:[1,`mat-mdc-list-item-icon`],features:[lr]})}return e})();var ee=new v(`MAT_LIST_CONFIG`);var _t=(()=>{class e{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=d3(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(d3(t))}_disabled=Ge(!1);_defaultOptions=p(ee,{optional:!0});static ɵfac=function(i){return new(i||e)};static ɵdir=_e$1({type:e,hostVars:1,hostBindings:function(i,n){i&2&&xd(`aria-disabled`,n.disabled)},inputs:{disableRipple:`disableRipple`,disabled:`disabled`}})}return e})();var ne=(()=>{class e{_elementRef=p(ee$1);_ngZone=p(k);_listBase=p(_t,{optional:!0});_platform=p(Ce$1);_hostElement;_isButtonElement;_noopAnimations=l3();_avatars;_icons;set lines(t){this._explicitLines=uf(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=d3(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(d3(t))}_disabled=Ge(!1);_subscriptions=new Y;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){p(wn).load(Pt);let t=p(Q,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()===`button`,this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute(`type`)&&this._hostElement.setAttribute(`type`,`button`)}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add(`mat-mdc-list-item-interactive`),this._rippleRenderer=new R(this,this._ngZone,this._hostElement,this._platform,p(W)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(MD(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),n=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle(`mat-mdc-list-item-single-line`,i<=1),this._hostElement.classList.toggle(`mdc-list-item--with-one-line`,i<=1),this._hostElement.classList.toggle(`mdc-list-item--with-two-lines`,i===2),this._hostElement.classList.toggle(`mdc-list-item--with-three-lines`,i===3),this._hasUnscopedTextContent){let a=this._titles.length===0&&i===1;n.classList.toggle(`mdc-list-item__primary-text`,a),n.classList.toggle(`mdc-list-item__secondary-text`,!a)}else n.classList.remove(`mdc-list-item__primary-text`),n.classList.remove(`mdc-list-item__secondary-text`)}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static ɵfac=function(i){return new(i||e)};static ɵdir=_e$1({type:e,contentQueries:function(i,n,a){if(i&1&&Oy(a,ie,4)(a,bt,4),i&2){let p;ky(p=Py())&&(n._avatars=p),ky(p=Py())&&(n._icons=p)}},hostVars:4,hostBindings:function(i,n){i&2&&(xd(`aria-disabled`,n.disabled)(`disabled`,n._isButtonElement&&n.disabled||null),Vd(`mdc-list-item--disabled`,n.disabled))},inputs:{lines:`lines`,disableRipple:`disableRipple`,disabled:`disabled`}})}return e})();var Fi=(()=>{class e extends ne{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=d3(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName===`A`&&this._activated?`page`:null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static ɵfac=(()=>{let t;return function(n){return(t||(t=Kr(e)))(n||e)}})();static ɵcmp=(function(){let t=[`unscopedContent`],i=[`text`],n=[[[``,`matListItemAvatar`,``],[``,`matListItemIcon`,``]],[[``,`matListItemTitle`,``]],[[``,`matListItemLine`,``]],`*`,[[``,`matListItemMeta`,``]],[[`mat-divider`]]];return Qr({type:e,selectors:[[`mat-list-item`],[`a`,`mat-list-item`,``],[`button`,`mat-list-item`,``]],contentQueries:function(f,_,N){if(f&1&&Oy(N,Ji,5)(N,Zi,5)(N,te,5),f&2){let R;ky(R=Py())&&(_._lines=R),ky(R=Py())&&(_._titles=R),ky(R=Py())&&(_._meta=R)}},viewQuery:function(f,_){if(f&1&&Ld(t,5)(i,5),f&2){let N;ky(N=Py())&&(_._unscopedContent=N.first),ky(N=Py())&&(_._itemText=N.first)}},hostAttrs:[1,`mat-mdc-list-item`,`mdc-list-item`],hostVars:13,hostBindings:function(f,_){f&2&&(xd(`aria-current`,_._getAriaCurrent()),Vd(`mdc-list-item--activated`,_.activated)(`mdc-list-item--with-leading-avatar`,_._avatars.length!==0)(`mdc-list-item--with-leading-icon`,_._icons.length!==0)(`mdc-list-item--with-trailing-meta`,_._meta.length!==0)(`mat-mdc-list-item-both-leading-and-trailing`,_._hasBothLeadingAndTrailing())(`_mat-animation-noopable`,_._noopAnimations))},inputs:{activated:`activated`},exportAs:[`matListItem`],features:[lr],ngContentSelectors:[`[matListItemAvatar],[matListItemIcon]`,`[matListItemTitle]`,`[matListItemLine]`,`*`,`[matListItemMeta]`,`mat-divider`],decls:10,vars:0,consts:[[`unscopedContent`,``],[1,`mdc-list-item__content`],[1,`mat-mdc-list-item-unscoped-content`,3,`cdkObserveContent`],[1,`mat-focus-indicator`]],template:function(f,_){f&1&&(xy(n),Ry(0),aa(1,`span`,1),Ry(2,1),Ry(3,2),aa(4,`span`,2,0),My(`cdkObserveContent`,function(){return _._updateItemLines(!0)}),Ry(6,3),Od()(),Ry(7,4),Ry(8,5),Cy(9,`div`,3))},dependencies:[U8],encapsulation:2})})()}return e})();var Vi=(()=>{class e extends _t{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(n){return(t||(t=Kr(e)))(n||e)}})();static ɵcmp=(function(){return Qr({type:e,selectors:[[`mat-nav-list`]],hostAttrs:[`role`,`navigation`,1,`mat-mdc-nav-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matNavList`],features:[ba([{provide:_t,useExisting:e}]),lr],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,a){n&1&&(xy(),Ry(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
  margin-right: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return e})();var Ri=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=ve$1({type:e});static ɵinj=ue$1({imports:[wf,Di]})}return e})();var ji=(()=>{class e{constructor(){this.messages=tn,this.text=VU.required(),this.onlineTranslationService=p(La),this.url=$S(()=>this.onlineTranslationService.computeUrl(this.text()))}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Qr({type:e,selectors:[[`app-online-translation-link`]],inputs:{text:[1,`text`]},decls:3,vars:3,consts:[[`target`,`_blank`,`rel`,`noopener noreferrer`,3,`title`,`href`],[`inline`,``]],template:function(i,n){i&1&&(aa(0,`a`,0)(1,`mat-icon`,1),SS(2,`translate`),Od()()),i&2&&(wy(`title`,n.messages().book.translateOnline)(`href`,n.url(),sm),xd(`aria-label`,n.messages().book.translateOnline))},dependencies:[Ce$2,Wt],styles:[`a[_ngcontent-%COMP%]{padding:4px 10px;color:inherit;text-decoration:none;-webkit-user-select:none;user-select:none}mat-icon[_ngcontent-%COMP%]{vertical-align:text-bottom}`]})}}return e})();function vt(e,o){let t=0,i=e;for(;t<i;){let n=Math.floor((t+i)/2);o(n)?i=n:t=n+1}return t}var le=2e3;function Hi(e){return document.fonts?ht(document.fonts.load(`16px ${e}`,`aя`)).pipe(RD({first:le,with:()=>rn(void 0)}),Tc(()=>rn(void 0)),re$1(()=>{})):rn(void 0)}function se(e,o){if(e&1&&kd(0,`img`,0),e&2){let t=o.$implicit;Ty(`src`,t.content)(`alt`,t.name),xd(`title`,t.name||null)(`width`,t.width)(`height`,t.height)}}var Wi=(()=>{class e{constructor(){this.images=VU.required()}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Qr({type:e,selectors:[[`app-book-images`]],inputs:{images:[1,`images`]},decls:2,vars:0,consts:[[3,`src`,`alt`]],template:function(i,n){i&1&&$I(0,se,1,5,`img`,0,HI),i&2&&zI(n.images())},styles:[`[_nghost-%COMP%]{display:block;margin:4px;padding:var(--%NS%padding-small)}img[_ngcontent-%COMP%]{display:block;max-width:100%;height:auto;background:var(--%NS%image-background-color)}img[_ngcontent-%COMP%] + img[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-main)}`]})}}return e})();var oe=`(empty paragraph)`;function $i(e,o,t){let i=[],n=[];return e.forEach(a=>i.push({id:a.id,type:`header`,title:a.text})),o.forEach(a=>{let p=t[a];if(!p)return;let f=p.text.find(_=>_.trim())??oe;i.push({id:a,type:`mark`,title:f})}),i.sort((a,p)=>a.id>p.id||a.id===p.id&&a.type===`header`?1:-1),i.forEach((a,p)=>{let f=i[p+1];(a.type!==`header`||f?.type!==`header`)&&(p!==i.length-1||a.type!==`header`)&&n.push(a)}),n}var Qi=(()=>{class e{constructor(){this.bookId=$S(()=>this.book()?.id||null),this.title=$S(()=>this.book()?.title||``),this.translation=$S(()=>this.book()?.translation||{}),this.headers=$S(()=>this.book()?.headers||[]),this.markedItems=WS(()=>this.book()?.markedItems||[]),this.allContentLength=$S(()=>this.allBookContent().length),this.headersMap=$S(()=>{let t=/* @__PURE__ */ new Map;return this.headers().forEach(i=>t.set(i.id,i)),t}),this.imagesMap=$S(()=>{let t=/* @__PURE__ */ new Map;return this.book()?.images.forEach(({id:i,images:n})=>t.set(i,[...t.get(i)??[],...n])),t}),this.markedItemsSet=$S(()=>{let t=/* @__PURE__ */ new Set;return this.markedItems().forEach(i=>t.add(i)),t}),this.marksForMenu=$S(()=>$i(this.headers(),this.markedItems(),this.allBookContent())),this.nextHeader=$S(()=>this.headers().find(t=>t.id>this.currentParagraphId())?.id||0),this.book=Ge(null),this.allBookContent=$S(()=>this.book()?.content||[]),this.openingErrorInner=Ge(``),this.openingError=this.openingErrorInner.asReadonly(),this.currentBookContentInner=Ge([]),this.currentBookContent=this.currentBookContentInner.asReadonly(),this.currentParagraphIdInner=Ge(0),this.currentParagraphId=this.currentParagraphIdInner.asReadonly(),this.rebuildParagraphIdInner=Ge(0,{equal:()=>!1}),this.rebuildParagraphId=this.rebuildParagraphIdInner.asReadonly(),this.bookDBService=p(We),this.titleService=p(f),this.noticeService=p(bt$1),this.loader=p(vt$1),this.syncPositionServiceUrlService=p(hn),this.lengthOfNewContentChunk=20,this.bookClosed$=new R$1,Vo(()=>{let t=this.currentParagraphId(),i=this.allBookContent().length;if(!t||!i){this.loader.setProgressValue(0);return}this.loader.setProgressValue(Math.round(t*100/i))})}setBook(t){this.closeBook(),TD({title:this.bookDBService.getTitle$(t).pipe(Ot(1)),content:this.bookDBService.getContent$(t).pipe(Ot(1)),translation:this.bookDBService.getTranslation$(t).pipe(Ot(1)),headers:this.bookDBService.getHeaders$(t).pipe(Ot(1)),markedItems:this.bookDBService.getMarkedItems$(t).pipe(Ot(1)),images:this.bookDBService.getImages$(t).pipe(Ot(1))}).pipe(Ot(1),On(this.bookClosed$)).subscribe({next:({title:i,content:n,translation:a,headers:p,markedItems:f,images:_})=>{if(!i||!n){this.resetBook(),this.openingErrorInner.set(tn().common.bookIsNotInLibrary);return}this.book.set({id:t,title:i.title,content:n.content,translation:a?.translation||{},headers:p?.headers||[],markedItems:f?.markedItems||[],images:_?.images||[]});let N=Math.max(i.currentContentItemId,0);this.setCurrentParagraphIdAndRebuildCurrentContent(N),this.titleService.set(this.title()+` (`+this.allBookContent().length+`)`)},error:()=>{console.error(`setBook error`),this.resetBook(),this.openingErrorInner.set(tn().common.bookCannotBeOpened)}})}destroy(){this.resetBook()}setCurrentParagraphIdWithoutRebuild(t){this.currentParagraphIdInner.set(t),this.saveCurrentPosition()}removeAllMarksExceptLastTwo(){this.markedItems().length&&(this.markedItems.update(t=>t.slice(-2)),this.saveMarkedItems())}removeAllMarks(){this.markedItems.set([]),this.saveMarkedItems()}saveMarkedItems(){let t=this.bookId();t&&(this.loader.topOn(),this.bookDBService.saveMarkedItems$(t,this.markedItems()).pipe(Ot(1)).subscribe({next:()=>{this.loader.topOff()},error:i=>{this.loader.topOff(),console.error(i),this.noticeService.error(tn().book.bookmarksAreNotSaved)}}))}findAndGo(t){let i=this.allBookContent().findIndex(n=>n.id>this.currentParagraphId()&&n.text.join(``).toLowerCase().includes(t.toLowerCase()));i>-1&&this.setCurrentParagraphIdAndRebuildCurrentContent(i)}rebuildCurrentContent(){this.setCurrentParagraphIdAndRebuildCurrentContent(this.currentParagraphId())}setCurrentParagraphIdAndRebuildCurrentContent(t){if(t<0||t>this.allBookContent().length-1)return;this.currentParagraphIdInner.set(t),this.rebuildParagraphIdInner.set(t),this.saveCurrentPosition();let i=40,n=t>i?t-i:0;this.currentBookContentInner.set(this.allBookContent().slice(n,t+i))}resetBook(){this.closeBook(),this.titleService.reset()}closeBook(){this.bookClosed$.next(),this.book.set(null),this.openingErrorInner.set(``),this.currentParagraphIdInner.set(0),this.rebuildParagraphIdInner.set(0),this.currentBookContentInner.set([])}markCurrentItem(){this.setItemMarked(this.currentParagraphId()),this.syncBookPosition()}setItemMarked(t){if(this.markedItemsSet().has(t))this.markedItems.update(i=>i.filter(n=>n!==t));else{let i=this.markedItems();i.push(t),i.sort((n,a)=>n-a),this.markedItems.set([...i])}this.saveMarkedItems()}addItemAtStart(){let t=this.currentBookContent();if(t.length>=this.allBookContent().length||!t.length)return;let i=t[0].id,n=i>this.lengthOfNewContentChunk?i-this.lengthOfNewContentChunk:0;this.currentBookContentInner.set([...this.allBookContent().slice(n,i),...t])}addItemToEnd(){let t=this.currentBookContent();if(t.length>=this.allBookContent().length||!t.length)return;let i=t.at(-1)?.id;i&&this.currentBookContentInner.set([...t,...this.allBookContent().slice(i+1,i+this.lengthOfNewContentChunk)])}saveCurrentPosition(){let t=this.bookId();if(!t)return;let i={id:t,title:this.title(),currentContentItemId:this.currentParagraphId(),lastOpenedTime:Date.now()};this.bookDBService.updateTitle$(i).pipe(Ot(1)).subscribe({next:()=>{},error:n=>{console.error(`Error saving current position:`,n)}})}syncBookPosition(){let t=this.bookId();!t||!this.syncPositionServiceUrlService.isOn()||this.syncPositionServiceUrlService.getBookPosition(t,this.currentParagraphId()).pipe(Ot(1),On(this.bookClosed$)).subscribe({next:i=>{let n=+i.blockId;if(isNaN(+n)){console.error(`Invalid position received:`,n);return}this.noticeService.show(tn().book.syncedPosition(n)),!(n<=this.currentParagraphId())&&this.setCurrentParagraphIdAndRebuildCurrentContent(n)},error:i=>{this.noticeService.error(tn().book.syncFailed),console.error(`Error getting book position:`,i)}})}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵprov=F({token:e,factory:e.ɵfac,providedIn:`root`})}}return e})();var re=[`goToInput`];var ce=[`scrollContainer`];var de=[`paragraphsContainer`];var Gi=(e,o)=>o.id;var he=(e,o)=>o+e;var pe=(e,o)=>o.type+o.id;function ge(e,o){if(e&1){let t=KI();aa(0,`button`,7),My(`click`,function(){Qh(t);let n=XI(2);return Jh(n.runCommand(n.CommandsEnum.Sync))}),aa(1,`mat-icon`),SS(2,`sync`),Od()()}if(e&2){let t=XI(2);wy(`matTooltip`,t.messages().book.syncHint),xd(`aria-label`,t.messages().book.sync)}}function _e(e,o){e&1&&Cy(0,`app-book-images`,22),e&2&&wy(`images`,o)}function be(e,o){if(e&1&&(aa(0,`div`,24),SS(1),Od()),e&2){let t=XI().$implicit,i=XI(2);Dm(),Bd(` `,i.headersMap2().get(t.id)?.text,` `)}}function ve(e,o){e&1&&(aa(0,`span`,27),SS(1,` ' `),Od())}function ue(e,o){if(e&1&&SS(0),e&2){XI(2);let t=RS(0),i=XI(3);Bd(` `,i.translation()[t],` `)}}function xe(e,o){if(e&1&&Cy(0,`app-online-translation-link`,30),e&2){let t=XI(2).$implicit;wy(`text`,t)}}function fe(e,o){if(e&1&&(aa(0,`span`,29),jI(1,ue,1,1)(2,xe,1,1,`app-online-translation-link`,30),Od()),e&2){let t=XI().$implicit,i=RS(0),n=XI(3);Dm(),BI(n.translation()[i]?.trim()?1:n.onlineTranslationService.isOn()&&t.trim()?2:-1)}}function we(e,o){if(e&1){let t=KI();tv(0),aa(1,`span`,28),My(`click`,function(){Qh(t);let n=RS(0),a=XI(3);return Jh(a.clickOnOriginalText(n))})(`dblclick`,function(){Qh(t);let n=XI(3);return Jh(n.originalDbClick())}),SS(2),Od(),jI(3,fe,3,1,`span`,29)}if(e&2){let t=o.$implicit,i=o.$index,n=XI().$implicit,a=XI(2),p=xS(a.computeTranslationId(n.id,i));Dm(2),Bd(` `,t,` `),Dm(),BI(a.showTranslation()||a.translationIsOn()[p]?3:-1)}}function ke(e,o){e&1&&Cy(0,`app-book-images`,22),e&2&&wy(`images`,o)}function ye(e,o){if(e&1){let t=KI();aa(0,`div`,16),jI(1,_e,1,1,`app-book-images`,22),aa(2,`div`,23),My(`focus`,function(n){Qh(t);let a=XI(2);return Jh(a.itemOnFocus(n))}),jI(3,be,2,1,`div`,24),aa(4,`div`,25)(5,`div`,26),jI(6,ve,2,0,`span`,27),$I(7,we,4,3,null,null,he),Od()()(),jI(9,ke,1,1,`app-book-images`,22),Od()}if(e&2){let t,i,n=o.$implicit,a=XI(2);Dm(),BI((t=a.imagesMap().get(n.id))?1:-1,t),Dm(),Vd(`is-marked`,a.markedItemsSet().has(n.id))(`is-current`,n.id===a.currentParagraphId()),xd(`id`,n.id),Dm(),BI(a.headersMap2().has(n.id)?3:-1),Dm(3),BI(n.text.length?-1:6),Dm(),zI(n.text),Dm(2),BI((i=n.id===a.bookViewService.allContentLength()-1&&a.imagesAtEnd())?9:-1,i)}}function Se(e,o){if(e&1){let t=KI();aa(0,`button`,44),My(`click`,function(){Qh(t);let n=XI(4);return Jh(n.removeAllMarksExceptLastTwo())}),SS(1),Od()}if(e&2){let t=XI(4);Dm(),Bd(` `,t.messages().book.removeAllExceptLastTwo,` `)}}function Ce(e,o){if(e&1){let t=KI();aa(0,`div`,39)(1,`button`,44),My(`click`,function(){Qh(t);let n=XI(3);return Jh(n.removeAllMarks())}),SS(2),Od(),jI(3,Se,2,1,`button`,45),Od()}if(e&2){let t=XI(3);Dm(2),Bd(` `,t.messages().book.removeAll,` `),Dm(),BI(t.currentMarkedItems().length>2?3:-1)}}function Ne(e,o){if(e&1){let t=KI();aa(0,`button`,46),My(`click`,function(){let n=Qh(t).$implicit,a=XI(3);return Jh(a.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(n.id))}),aa(1,`span`,47),SS(2),Od(),SS(3),Od()}if(e&2){let t=o.$implicit,i=XI(3);Vd(`header-item`,t.type===`header`),Dm(2),Zy(t.id),Dm(),Bd(` `,t.title.slice(0,i.lengthOfItemTitle),` `)}}function Me(e,o){if(e&1){let t=KI();aa(0,`button`,46),My(`click`,function(){let n=Qh(t).$implicit,a=XI(3);return Jh(a.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(n.id))}),aa(1,`span`,47),SS(2),Od(),SS(3),Od()}if(e&2){let t=o.$implicit;Dm(2),Zy(t.id),Dm(),Bd(` `,t.text,` `)}}function Ie(e,o){if(e&1){let t=KI();aa(0,`div`,20)(1,`div`,31)(2,`div`,32)(3,`a`,6)(4,`mat-icon`),SS(5,`home`),Od()(),aa(6,`button`,7),My(`click`,function(){Qh(t);let n=XI(2);return Jh(n.themeService.toggleMode())}),aa(7,`mat-icon`),SS(8),Od()(),aa(9,`mat-form-field`,33)(10,`mat-label`),SS(11),Od(),aa(12,`input`,34,2),wC(),Jy(`ngModelChange`,function(n){Qh(t);let a=XI(2);return AS(a.idOrPattern,n)||(a.idOrPattern=n),Jh(n)}),My(`keyup.enter`,function(){Qh(t);let n=XI(2);return Jh(n.goToFromInput())})(`keydown.escape`,function(n){Qh(t);let a=XI(2);return n.stopPropagation(),Jh(a.closeMenu())})(`keyup`,function(n){return n.stopPropagation()})(`keydown`,function(n){return n.stopPropagation()}),Od(),aa(14,`button`,35),My(`click`,function(){Qh(t);let n=XI(2);return Jh(n.goToFromInput())}),aa(15,`mat-icon`),SS(16,`arrow_forward`),Od()()(),aa(17,`button`,36),My(`click`,function(){Qh(t);let n=XI(2);return Jh(n.closeMenu())}),aa(18,`mat-icon`),SS(19,`close`),Od()()(),aa(20,`mat-tab-group`,37)(21,`mat-tab`,38),jI(22,Ce,4,2,`div`,39),aa(23,`mat-nav-list`,40),$I(24,Ne,4,4,`button`,41,pe),Od()(),aa(26,`mat-tab`,38)(27,`mat-nav-list`,42),$I(28,Me,4,2,`button`,43,Gi),Od()()()()()}if(e&2){let t=XI(2);Dm(3),wy(`matTooltip`,t.messages().common.goHome),xd(`aria-label`,t.messages().common.goHome),Dm(3),wy(`matTooltip`,t.toggleThemeLabel()),xd(`aria-label`,t.toggleThemeLabel()),Dm(2),Zy(t.themeService.activeMode()===`dark`?`light_mode`:`dark_mode`),Dm(3),Zy(t.messages().book.numberOrText),Dm(),Qy(`ngModel`,t.idOrPattern),IC(),Dm(2),wy(`disabled`,!t.idOrPattern()),xd(`aria-label`,t.messages().book.go),Dm(3),wy(`matTooltip`,t.messages().common.close),xd(`aria-label`,t.messages().common.close),Dm(4),wy(`label`,t.messages().book.bookmarks+` (`+t.currentMarkedItems().length+`)`),Dm(),BI(t.currentMarkedItems().length?22:-1),Dm(),xd(`aria-label`,t.messages().book.bookmarks),Dm(),zI(t.marksForMenu()),Dm(2),wy(`label`,t.messages().book.headers+` (`+t.currentHeaders().length+`)`),Dm(),xd(`aria-label`,t.messages().book.headers),Dm(),zI(t.currentHeaders())}}function Oe(e,o){if(e&1){let t=KI();aa(0,`div`,21)(1,`div`,48)(2,`button`,49),My(`click`,function(){Qh(t);let n=XI(2);return Jh(n.showPopUpDictionary.set(!1))}),SS(3),Od()(),Cy(4,`app-dictionary-widget`,19),aa(5,`div`,50)(6,`button`,49),My(`click`,function(){Qh(t);let n=XI(2);return Jh(n.showPopUpDictionary.set(!1))}),SS(7),Od()()()}if(e&2){let t=XI(2);Dm(3),Bd(` `,t.messages().common.close,` `),Dm(),wy(`term`,t.currentTerm())(`hideSearchBar`,!0),Dm(3),Bd(` `,t.messages().common.close,` `)}}function Le(e,o){if(e&1){let t=KI();aa(0,`div`,5)(1,`a`,6)(2,`mat-icon`),SS(3,`home`),Od()(),aa(4,`button`,7),My(`click`,function(){Qh(t);let n=XI();return Jh(n.runCommand(n.CommandsEnum.MarkIt))}),aa(5,`mat-icon`),SS(6,`star`),Od()(),aa(7,`button`,7),My(`click`,function(){Qh(t);let n=XI();return Jh(n.showTranslation.set(!n.showTranslation()))}),aa(8,`mat-icon`),SS(9,`g_translate`),Od()(),jI(10,ge,3,2,`button`,8),aa(11,`button`,7),My(`click`,function(){Qh(t);let n=XI();return Jh(n.runCommand(n.CommandsEnum.ShowMenu))}),aa(12,`mat-icon`),SS(13,`menu`),Od()(),aa(14,`div`,9)(15,`span`),SS(16),Od(),aa(17,`span`,10),SS(18),Od()()(),aa(19,`div`,11),Cy(20,`div`,12),aa(21,`div`,13,0)(23,`div`,14)(24,`h1`),SS(25),Od()(),aa(26,`div`,15,1),$I(28,ye,10,9,`div`,16,Gi),Od(),aa(30,`div`,17),SS(31),Od()(),aa(32,`div`,18),Cy(33,`app-dictionary-widget`,19),Od()(),jI(34,Ie,30,16,`div`,20),jI(35,Oe,8,4,`div`,21)}if(e&2){let t=XI();jd(`height`,t.toolsBlockHeightPx,`px`),Dm(),wy(`matTooltip`,t.messages().book.goHomeHint),xd(`aria-label`,t.messages().common.goHome),Dm(3),Vd(`accent-button`,t.markedItemsSet().has(t.currentParagraphId())),wy(`matTooltip`,t.messages().book.bookmarkHint),xd(`aria-label`,t.messages().book.bookmark)(`aria-pressed`,t.markedItemsSet().has(t.currentParagraphId())),Dm(3),Vd(`accent-button`,t.showTranslation()),wy(`matTooltip`,t.messages().book.translation),xd(`aria-label`,t.messages().book.translation)(`aria-pressed`,t.showTranslation()),Dm(3),BI(t.syncPositionServiceUrlService.isOn()?10:-1),Dm(),wy(`matTooltip`,t.messages().book.menuHint),xd(`aria-label`,t.messages().book.menu),Dm(5),Bd(` `,t.currentParagraphId(),` `),Dm(2),Ky(` / `,t.nextHeader(),` / `,t.bookViewService.allContentLength()-1,` `),Dm(7),Zy(t.bookViewService.title()),Dm(3),zI(t.bookContent()),Dm(3),Zy(t.messages().book.theEnd),Dm(),jd(`top`,t.toolsBlockHeightPx,`px`),Dm(),wy(`term`,t.currentTerm())(`hideSearchBar`,!0),Dm(),BI(t.showMenu()?34:-1),Dm(),BI(t.showPopUpDictionary()?35:-1)}}function ze(e,o){if(e&1&&(aa(0,`div`,4)(1,`p`),SS(2),Od(),aa(3,`a`,51),SS(4),Od()()),e&2){let t=XI();Dm(2),Zy(t.bookViewService.openingError()),Dm(2),Zy(t.messages().common.goHome)}}var Ia=(()=>{class e{constructor(){this.messages=tn,this.bookId=$S(()=>this.bookViewService.bookId()),this.translation=$S(()=>this.bookViewService.translation()),this.currentHeaders=$S(()=>this.bookViewService.headers()),this.currentMarkedItems=$S(()=>this.bookViewService.markedItems()),this.bookContent=$S(()=>this.bookViewService.currentBookContent()),this.headersMap2=$S(()=>this.bookViewService.headersMap()),this.imagesMap=$S(()=>this.bookViewService.imagesMap()),this.imagesAtEnd=$S(()=>this.imagesMap().get(this.bookViewService.allContentLength())),this.markedItemsSet=$S(()=>this.bookViewService.markedItemsSet()),this.marksForMenu=$S(()=>this.bookViewService.marksForMenu()),this.currentParagraphId=$S(()=>this.bookViewService.currentParagraphId()),this.nextHeader=$S(()=>this.bookViewService.nextHeader()),this.translationIsOn=Ge({}),this.showMenu=Ge(!1),this.idOrPattern=Ge(``),this.showTranslation=Ge(!1),this.currentTerm=Ge(``),this.showPopUpDictionary=Ge(!1),this.computeTranslationId=o,this.CommandsEnum=y,this.toolsBlockHeightPx=50,this.lengthOfItemTitle=300,this.bookViewService=p(Qi),this.customStylesService=p(fa),this.themeService=p(D),this.onlineTranslationService=p(La),this.syncPositionServiceUrlService=p(hn),this.toggleThemeLabel=$S(()=>this.themeService.activeMode()===`dark`?tn().book.lightTheme:tn().book.darkTheme),this.noticeService=p(bt$1),this.confirmService=p($),this.matDialog=p(tt),this.loaderService=p(vt$1),this.delayToPreventScrollAutoFocusing=0,this.intersectionCheckerId=0,this.currentWidths=``,this.router=p(ie$1),this.activatedRoute=p(K),this.goToInputElementRef=BU(`goToInput`),this.scrollContainer=BU(`scrollContainer`),this.paragraphsContainer=BU(`paragraphsContainer`),this.goToNextItemTimeTimeoutMs=500,this.dictionaryMobileMediaWidthPx=1e3,this.destroyRef=p(De),this.urlBookId=``,this.rebuildTimestamp=0,this.injector=p(W),Vo(()=>{let t=this.bookViewService.rebuildParagraphId();this.rebuildTimestamp=Date.now(),sr(()=>this.scrollTo(t),{injector:this.injector})})}ngOnInit(){this.activatedRoute.paramMap.pipe(qi$1(i=>Hi(this.getFontFamily()).pipe(re$1(()=>i))),_e$2(this.destroyRef)).subscribe({next:i=>{let n=i.get(`id`);!n||n===this.urlBookId||this.bookViewService.setBook(n)}})}ngAfterViewInit(){this.currentWidths=this.getWidths(),this.subscribeToKeyBord(),this.intersectionCheckerId=window.setInterval(()=>{!this.rebuildTimestamp||Date.now()-this.rebuildTimestamp<500||(this.checkToAddBookContent(),this.setCurrentItemIdAfterScrolling())},100)}ngOnDestroy(){this.bookViewService.destroy(),document.onkeydown=null,clearInterval(this.intersectionCheckerId)}restoreCurrentPositionAfterWindowResizing(){let t=this.getWidths();t!==this.currentWidths&&(this.currentWidths=t,this.scrollTo(this.currentParagraphId()))}getFontFamily(){return this.customStylesService.customStyleMap()[`--font-family`]||getComputedStyle(document.body).getPropertyValue(`--font-family`)}clickOnOriginalText(t){this.setTranslationIsOn(t,!0),this.clickOnOriginalWord()}setTranslationIsOn(t,i){this.translationIsOn.update(n=>(n[t]=i,k$1({},n)))}itemOnFocus(t){let n=+t.target?.id;Number.isNaN(n)||this.bookViewService.setCurrentParagraphIdWithoutRebuild(n)}clickOnOriginalWord(){this.wordToDictionary(Dt())}goToFromInput(){let t=String(this.idOrPattern());if(!t.trim())return;let i=+t;if(!Number.isInteger(i)){this.bookViewService.findAndGo(t);return}let n=this.bookViewService.allContentLength()-1;if(i<0||i>n){this.noticeService.error(tn().book.enterNumber(n));return}this.idOrPattern.set(``),this.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(i)}scrollTo(t,i=!1){let n=document.getElementById(String(t)),a=(i||t===0)&&this.imagesMap().has(t);n?.focus({preventScroll:!0}),(a?n?.parentElement:n)?.scrollIntoView({behavior:`instant`,block:`start`}),this.currentWidths=this.getWidths(),this.showMenu.set(!1)}closeMenu(){this.showMenu.set(!1),document.getElementById(String(this.currentParagraphId()))?.focus({preventScroll:!0})}removeAllMarks(){this.confirmRemoving(tn().book.removeAllText,()=>this.bookViewService.removeAllMarks())}removeAllMarksExceptLastTwo(){this.confirmRemoving(tn().book.removeAllExceptLastTwoText,()=>this.bookViewService.removeAllMarksExceptLastTwo())}confirmRemoving(t,i){this.confirmService.confirm$({title:tn().book.removeBookmarksTitle,text:t,confirmLabel:tn().book.remove}).pipe(Se$1(Boolean),_e$2(this.destroyRef)).subscribe(i)}runCommand(t){if(t!==null&&!(!this.bookId()&&t!==y.GoHome))switch(t){case y.Sync:this.bookViewService.syncBookPosition();break;case y.GoHome:this.router.navigate([`/`]).then();break;case y.MarkIt:this.bookViewService.markCurrentItem();break;case y.GoToNextItem:this.goToNextItem();break;case y.ShowMenu:this.onShowMenu()}}originalDbClick(){this.dictionaryMobileMediaWidthPx>window.innerWidth&&this.showPopUpDictionary.set(!0)}subscribeToKeyBord(){document.onkeydown=t=>{if(this.matDialog.openDialogs.length||t.defaultPrevented)return;let i=Bi(t);this.runCommand(i)}}checkToAddBookContent(){let i=document.getElementById(`start-block`),n=document.getElementById(`end-block`),a=i?.getBoundingClientRect().bottom||0,p=n?.getBoundingClientRect().top||0,f=window.innerHeight;a+2e3>0&&(this.leaveScrollStart(),this.bookViewService.addItemAtStart()),p-f-2e3<0&&this.bookViewService.addItemToEnd()}leaveScrollStart(){let t=this.scrollContainer()?.nativeElement,i=this.bookContent()[0]?.id;t?.scrollTop===0&&i&&(t.scrollTop=1)}setCurrentItemIdAfterScrolling(){if(this.showMenu()||Date.now()-this.delayToPreventScrollAutoFocusing<this.goToNextItemTimeTimeoutMs)return;if(this.getWidths()!==this.currentWidths){this.restoreCurrentPositionAfterWindowResizing();return}let t=this.findVisibleParagraphElement();t&&(this.bookViewService.setCurrentParagraphIdWithoutRebuild(+t.id),t.focus({preventScroll:!0}))}findVisibleParagraphElement(){let t=document.getElementById(String(this.currentParagraphId()))?.parentElement,i=this.paragraphsContainer()?.nativeElement.children;if(!t||!i)return null;let n;if(this.isBelowScreen(t))n=vt(i.length,p=>this.isBelowScreen(i[p]))-1;else if(this.isAboveScreen(t))n=vt(i.length,p=>i[p].getBoundingClientRect().bottom>50);else return null;let a=i[Math.min(Math.max(n,0),i.length-1)];return a===t?null:a.querySelector(`.item-block`)}isAboveScreen(t){return t.getBoundingClientRect().bottom<40}isBelowScreen(t){return t.getBoundingClientRect().top>window.innerHeight}onShowMenu(){if(this.showMenu()){this.closeMenu();return}this.showMenu.set(!0),setTimeout(()=>{this.goToInputElementRef()?.nativeElement.focus()},100)}goToNextItem(){this.scrollTo(this.currentParagraphId()+1,!0)}wordToDictionary(t){this.currentTerm.set(t)}getWidths(){let t=this.paragraphsContainer()?.nativeElement.clientWidth??0;return`${window.innerWidth}/${t}`}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Qr({type:e,selectors:[[`app-book`]],viewQuery:function(i,n){i&1&&Ly(n.goToInputElementRef,re,5)(n.scrollContainer,ce,5)(n.paragraphsContainer,de,5),i&2&&eS(3)},hostBindings:function(i,n){i&1&&My(`resize`,function(){return n.restoreCurrentPositionAfterWindowResizing()},sw)},decls:3,vars:3,consts:[[`scrollContainer`,``],[`paragraphsContainer`,``],[`goToInput`,``],[1,`component-content`],[`role`,`alert`,1,`opening-error`],[1,`tools-block`],[`mat-icon-button`,``,`routerLink`,`/`,1,`primary-button`,3,`matTooltip`],[`mat-icon-button`,``,1,`primary-button`,3,`click`,`matTooltip`],[`mat-icon-button`,``,1,`primary-button`,3,`matTooltip`],[1,`status`],[1,`hide-for-small-screen`],[1,`book-wrapper`],[1,`left-placeholder`],[`id`,`book`,1,`book`],[`id`,`start-block`],[`lang`,``,1,`items`],[1,`paragraph-with-images`],[`id`,`end-block`],[1,`dictionary`],[3,`term`,`hideSearchBar`],[1,`popup-menu`],[1,`popup-menu`,`dictionary`],[3,`images`],[`tabindex`,`0`,1,`item-block`,3,`focus`],[1,`item-header`],[1,`item-content`],[1,`text`],[1,`empty-paragraph`],[1,`original`,3,`click`,`dblclick`],[1,`translation`],[3,`text`],[1,`menu-content`],[1,`menu-header`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`go-to-input`],[`matInput`,``,`autocomplete`,`off`,3,`ngModelChange`,`keyup.enter`,`keydown.escape`,`keyup`,`keydown`,`ngModel`],[`matSuffix`,``,`mat-icon-button`,``,1,`primary-button`,3,`click`,`disabled`],[`mat-icon-button`,``,1,`primary-button`,`close-menu-button`,3,`click`,`matTooltip`],[`mat-stretch-tabs`,`false`,`animationDuration`,`0ms`],[3,`label`],[1,`button-row`,`menu-actions`],[1,`bookmarks`,`wrapping-list`],[`mat-list-item`,``,3,`header-item`],[1,`headers`,`wrapping-list`],[`mat-list-item`,``],[`mat-button`,``,1,`warn-button`,3,`click`],[`mat-button`,``,1,`warn-button`],[`mat-list-item`,``,3,`click`],[`matListItemIcon`,``,1,`id-label`],[1,`top`],[`mat-stroked-button`,``,1,`close-button`,3,`click`],[1,`bottom`],[`mat-stroked-button`,``,`routerLink`,`/`]],template:function(i,n){i&1&&(aa(0,`div`,3),jI(1,Le,36,28)(2,ze,5,2,`div`,4),Od()),i&2&&(pS(n.customStylesService.customStyleMap()),Dm(),BI(n.bookId()?1:n.bookViewService.openingError()?2:-1))},dependencies:[dn,Ue,sn,I,$e,S,Ge$1,ee$2,Ce$2,Wt,en,Ji$1,ft,_e$3,kt,Ri,Vi,Fi,bt,Ki$1,nn,qi$2,Gr,Pt$1,Wi,on,ji],styles:[`[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;padding:0;width:100vw;max-width:100vw;position:fixed;top:4px;left:0;height:calc(100vh - 4px);max-height:calc(100vh - 4px);box-sizing:border-box;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);background-repeat:repeat;font-family:var(--%NS%font-family);color:var(--%NS%font-color-main)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .tools-block[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;box-shadow:0 1px var(--%NS%mat-sys-outline)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]{flex:1;max-width:var(--%NS%max-book-width);min-width:min(var(--%NS%max-book-width),95vw);overflow:auto;padding:var(--%NS%padding-main)}@media(max-width:600px){[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]{padding:var(--%NS%padding-small)}}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%]{overflow-anchor:none}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%], [_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #end-block[_ngcontent-%COMP%]{display:flex;align-items:center}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], [_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #end-block[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{display:flex;justify-content:center;width:100%}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]{display:block;padding:0;margin:4px}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block.is-marked[_ngcontent-%COMP%]{border-left:2px solid var(--%NS%color-primary)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block.is-current[_ngcontent-%COMP%]{outline:solid var(--%NS%color-accent) 2px;outline-offset:2px}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-header[_ngcontent-%COMP%]{padding:var(--%NS%padding-small);font-size:var(--%NS%font-size-original-text);text-align:center;color:var(--%NS%font-color-accent);background:var(--%NS%background-color-accent)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]{flex:1;display:block;padding:var(--%NS%padding-small)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]   .original[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-original-text)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]   .translation[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-translation-text);color:var(--%NS%font-color-translation)}[_nghost-%COMP%]   .popup-menu[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:10;box-sizing:border-box;padding:var(--%NS%padding-main);overflow:auto;background:var(--%NS%mat-sys-background)}[_nghost-%COMP%]   .menu-content[_ngcontent-%COMP%]{max-width:800px;margin:0 auto}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]{display:flex;align-items:center;margin-bottom:var(--%NS%padding-small)}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], [_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:none}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   .go-to-input[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0 var(--%NS%padding-small)}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   .close-menu-button[_ngcontent-%COMP%]{margin-left:auto}[_nghost-%COMP%]   .menu-actions[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}[_nghost-%COMP%]   .bookmarks[_ngcontent-%COMP%]{--%NS%list-item-lines: 2}[_nghost-%COMP%]   .header-item[_ngcontent-%COMP%]{--%NS%mat-list-list-item-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-hover-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-focus-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-label-text-weight: 500}[_nghost-%COMP%]   .menu-content[_ngcontent-%COMP%]   .id-label[_ngcontent-%COMP%]{width:auto;min-width:40px;height:auto;text-align:end;font:var(--%NS%mat-sys-label-large);color:var(--%NS%color-accent)}[_nghost-%COMP%]   .original[_ngcontent-%COMP%], [_nghost-%COMP%]   .translation[_ngcontent-%COMP%]{white-space:pre-line;overflow-wrap:break-word}[_nghost-%COMP%]   #end-block[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-original-text);font-weight:700;width:100%;justify-content:center;padding:var(--%NS%padding-main) 0}.book-wrapper[_ngcontent-%COMP%]{display:flex;overflow:auto;justify-content:center}.book-wrapper[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{overflow:auto;width:auto;max-width:500px}@media(max-width:1000px){.book-wrapper[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{display:none}}.popup-menu.dictionary[_ngcontent-%COMP%]   .close-button[_ngcontent-%COMP%]{width:100%;margin:24px 0}.popup-menu.dictionary[_ngcontent-%COMP%]   .top[_ngcontent-%COMP%], .popup-menu.dictionary[_ngcontent-%COMP%]   .bottom[_ngcontent-%COMP%]{width:100%}.opening-error[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;padding:var(--%NS%padding-main);font-size:var(--%NS%font-size-original-text);text-align:center}.empty-paragraph[_ngcontent-%COMP%]{opacity:.25}.left-placeholder[_ngcontent-%COMP%]{height:200px}.left-placeholder[_ngcontent-%COMP%], .dictionary[_ngcontent-%COMP%]{flex:1}@media(max-width:1600px){.left-placeholder[_ngcontent-%COMP%]{display:none}}`]})}}return e})();export{Ia as BookComponent};