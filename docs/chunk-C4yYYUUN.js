import{c as dn,d as hn,g as sn,i as La,l as fa,o as Ue}from"./chunk-BHd_lq8t.js";import{t as o}from"./chunk-BbdKuZlT.js";import"./chunk-D-Pu2rJs.js";import{t as $}from"./chunk-DrujI2l_.js";import{f as tt}from"./chunk-kD4F8hOo.js";import{$ as Ee$1,An as by,Ar as pI,At as Py,B as By,Ci as ye$1,Cn as af,D as jt,Dn as bc,Ei as yy,En as bI,Er as nn,Et as Ne$1,F as $i$1,Ft as Rb,Hn as ft,Ht as Se$1,In as dI,Ir as q,J as E8,Jn as ge$1,Jr as sy,Jt as VI,Kr as sD,Mr as pU,Nt as R,Oi as k,On as bd,Ot as P$1,P as $g,Pn as cr,Q as Ed,R as At,S as Pe$1,Sr as na,St as Ly,T as fe$1,Tn as ay,Un as fy,Ut as Td,V as Cd,Vr as rS,Vt as Sd,Wn as gI,Wr as rm,X as EI,Xn as hU,Yt as W,Zr as tS,Zt as XI,_i as xn,ar as ir,at as Ge,b as In,br as my,ci as vW,cr as jo,di as vy,dr as ky,dt as II,f,fn as Zd,fr as lI,g as Ee,gn as _d,gr as mS,hn as _a,ht as J,i as ie$1,jr as pS,kr as p,lr as jy,mi as we$1,mn as _,n as Pt,nn as Xr,nr as hy,o as nn$1,pn as Zw,pt as Id,q as Dy,rn as Xw,rr as iD,rt as F,s as on,sn as Yr,sr as jh,t as K,ti as uD,tt as En,u as D,w as at,wr as ne$1,wt as MW,x as P,xr as nS,xt as Lh,yn as _y,zn as fI}from"./main-MBWFDHGU.js";import{n as kt,t as ba}from"./chunk-C5RYE1D4.js";import"./chunk-D8SrKuma.js";import"./chunk-CTn4XPOA.js";import{S as ti,f as Yo,h as je,i as Ko,n as Ci}from"./chunk-Gi_nDBcQ.js";import{_ as qi$1,h as nn$2,i as Ki$1,n as Gr}from"./chunk-C2OOEtUt.js";import{i as ee$1,n as Ge$1,r as Wt,t as Ce$1}from"./chunk-CEFPFhCB.js";import{n as S,t as I}from"./chunk-CJ30ZUUf.js";var y;(function(e){e[e.GoHome=0]=`GoHome`,e[e.GoToNextItem=1]=`GoToNextItem`,e[e.MarkIt=2]=`MarkIt`,e[e.ShowMenu=3]=`ShowMenu`,e[e.Sync=4]=`Sync`})(y||(y={}));var Bi=[{command:y.GoHome,keys:[`Home`]},{command:y.ShowMenu,keys:[`0`,`Escape`]},{command:y.GoToNextItem,keys:[`n`]},{command:y.MarkIt,keys:[`1`]},{command:y.Sync,keys:[`5`]}];var qi=new RegExp(`^(?!\\p{Script=Latin})[\\p{Lu}\\p{Ll}\\p{Lo}]$`,`u`);var Xi=/^Key([A-Z])$/;function Ei(e){if(e.ctrlKey||e.altKey||e.metaKey)return null;let m=Yi(e).toLowerCase();return Bi.find(({keys:i})=>i.some(n=>n.toLowerCase()===m))?.command??null}function Yi({key:e,code:m}){let t=Xi.exec(m)?.[1].toLowerCase();return t&&qi.test(e)?t:e}var Fi=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=Ne$1({type:e});static ɵinj=we$1({imports:[af]})}return e})();var Ji=new _(`ListOption`);var te=(()=>{class e{_elementRef=p(J);static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,selectors:[[``,`matListItemTitle`,``]],hostAttrs:[1,`mat-mdc-list-item-title`,`mdc-list-item__primary-text`]})}return e})();var ie=(()=>{class e{_elementRef=p(J);static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,selectors:[[``,`matListItemLine`,``]],hostAttrs:[1,`mat-mdc-list-item-line`,`mdc-list-item__secondary-text`]})}return e})();var ee=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,selectors:[[``,`matListItemMeta`,``]],hostAttrs:[1,`mat-mdc-list-item-meta`,`mdc-list-item__end`]})}return e})();var Vi=(()=>{class e{_listOption=p(Ji,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()===`after`}static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,hostVars:4,hostBindings:function(i,n){i&2&&Sd(`mdc-list-item__start`,n._isAlignedAtStart())(`mdc-list-item__end`,!n._isAlignedAtStart())}})}return e})();var ne=(()=>{class e extends Vi{static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵdir=ge$1({type:e,selectors:[[``,`matListItemAvatar`,``]],hostAttrs:[1,`mat-mdc-list-item-avatar`],features:[cr]})}return e})();var ut=(()=>{class e extends Vi{static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵdir=ge$1({type:e,selectors:[[``,`matListItemIcon`,``]],hostAttrs:[1,`mat-mdc-list-item-icon`],features:[cr]})}return e})();var ae=new _(`MAT_LIST_CONFIG`);var bt=(()=>{class e{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=vW(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(vW(t))}_disabled=Ge(!1);_defaultOptions=p(ae,{optional:!0});static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,hostVars:1,hostBindings:function(i,n){i&2&&_d(`aria-disabled`,n.disabled)},inputs:{disableRipple:`disableRipple`,disabled:`disabled`}})}return e})();var me=(()=>{class e{_elementRef=p(J);_ngZone=p(F);_listBase=p(bt,{optional:!0});_platform=p(Se$1);_hostElement;_isButtonElement;_noopAnimations=MW();_avatars;_icons;set lines(t){this._explicitLines=Zd(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=vW(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(vW(t))}_disabled=Ge(!1);_subscriptions=new q;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){p(En).load(jt);let t=p(at,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()===`button`,this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute(`type`)&&this._hostElement.setAttribute(`type`,`button`)}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add(`mat-mdc-list-item-interactive`),this._rippleRenderer=new P(this,this._ngZone,this._hostElement,this._platform,p(W)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(sD(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),n=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle(`mat-mdc-list-item-single-line`,i<=1),this._hostElement.classList.toggle(`mdc-list-item--with-one-line`,i<=1),this._hostElement.classList.toggle(`mdc-list-item--with-two-lines`,i===2),this._hostElement.classList.toggle(`mdc-list-item--with-three-lines`,i===3),this._hasUnscopedTextContent){let a=this._titles.length===0&&i===1;n.classList.toggle(`mdc-list-item__primary-text`,a),n.classList.toggle(`mdc-list-item__secondary-text`,!a)}else n.classList.remove(`mdc-list-item__primary-text`),n.classList.remove(`mdc-list-item__secondary-text`)}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,contentQueries:function(i,n,a){if(i&1&&vy(a,ne,4)(a,ut,4),i&2){let g;_y(g=Dy())&&(n._avatars=g),_y(g=Dy())&&(n._icons=g)}},hostVars:4,hostBindings:function(i,n){i&2&&(_d(`aria-disabled`,n.disabled)(`disabled`,n._isButtonElement&&n.disabled||null),Sd(`mdc-list-item--disabled`,n.disabled))},inputs:{lines:`lines`,disableRipple:`disableRipple`,disabled:`disabled`}})}return e})();var Ri=(()=>{class e extends me{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=vW(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName===`A`&&this._activated?`page`:null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵcmp=(function(){let t=[`unscopedContent`],i=[`text`],n=[[[``,`matListItemAvatar`,``],[``,`matListItemIcon`,``]],[[``,`matListItemTitle`,``]],[[``,`matListItemLine`,``]],`*`,[[``,`matListItemMeta`,``]],[[`mat-divider`]]];return Xr({type:e,selectors:[[`mat-list-item`],[`a`,`mat-list-item`,``],[`button`,`mat-list-item`,``]],contentQueries:function(f,_,N){if(f&1&&vy(N,ie,5)(N,te,5)(N,ee,5),f&2){let R;_y(R=Dy())&&(_._lines=R),_y(R=Dy())&&(_._titles=R),_y(R=Dy())&&(_._meta=R)}},viewQuery:function(f,_){if(f&1&&Cd(t,5)(i,5),f&2){let N;_y(N=Dy())&&(_._unscopedContent=N.first),_y(N=Dy())&&(_._itemText=N.first)}},hostAttrs:[1,`mat-mdc-list-item`,`mdc-list-item`],hostVars:13,hostBindings:function(f,_){f&2&&(_d(`aria-current`,_._getAriaCurrent()),Sd(`mdc-list-item--activated`,_.activated)(`mdc-list-item--with-leading-avatar`,_._avatars.length!==0)(`mdc-list-item--with-leading-icon`,_._icons.length!==0)(`mdc-list-item--with-trailing-meta`,_._meta.length!==0)(`mat-mdc-list-item-both-leading-and-trailing`,_._hasBothLeadingAndTrailing())(`_mat-animation-noopable`,_._noopAnimations))},inputs:{activated:`activated`},exportAs:[`matListItem`],features:[cr],ngContentSelectors:[`[matListItemAvatar],[matListItemIcon]`,`[matListItemTitle]`,`[matListItemLine]`,`*`,`[matListItemMeta]`,`mat-divider`],decls:10,vars:0,consts:[[`unscopedContent`,``],[1,`mdc-list-item__content`],[1,`mat-mdc-list-item-unscoped-content`,3,`cdkObserveContent`],[1,`mat-focus-indicator`]],template:function(f,_){f&1&&(my(n),yy(0),na(1,`span`,1),yy(2,1),yy(3,2),na(4,`span`,2,0),hy(`cdkObserveContent`,function(){return _._updateItemLines(!0)}),yy(6,3),Ed()(),yy(7,4),yy(8,5),ay(9,`div`,3))},dependencies:[E8],encapsulation:2})})()}return e})();var ji=(()=>{class e extends bt{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵcmp=(function(){return Xr({type:e,selectors:[[`mat-nav-list`]],hostAttrs:[`role`,`navigation`,1,`mat-mdc-nav-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matNavList`],features:[_a([{provide:bt,useExisting:e}]),cr],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,a){n&1&&(my(),yy(0))},styles:[`.mdc-list {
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
`],encapsulation:2})})()}return e})();var Hi=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=Ne$1({type:e});static ɵinj=we$1({imports:[af,Fi]})}return e})();var Wi=(()=>{class e{constructor(){this.messages=Pe$1,this.text=hU.required(),this.onlineTranslationService=p(La),this.url=pS(()=>this.onlineTranslationService.computeUrl(this.text()))}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Xr({type:e,selectors:[[`app-online-translation-link`]],inputs:{text:[1,`text`]},decls:3,vars:3,consts:[[`target`,`_blank`,`rel`,`noopener noreferrer`,3,`title`,`href`],[`inline`,``]],template:function(i,n){i&1&&(na(0,`a`,0)(1,`mat-icon`,1),XI(2,`translate`),Ed()()),i&2&&(sy(`title`,n.messages().book.translateOnline)(`href`,n.url(),$g),_d(`aria-label`,n.messages().book.translateOnline))},dependencies:[Ce$1,Wt],styles:[`a[_ngcontent-%COMP%]{padding:4px 10px;color:inherit;text-decoration:none;-webkit-user-select:none;user-select:none}mat-icon[_ngcontent-%COMP%]{vertical-align:text-bottom}`]})}}return e})();function G(e,m){let t=0,i=e;for(;t<i;){let n=Math.floor((t+i)/2);m(n)?i=n:t=n+1}return t}var oe=2e3;function $i(e){return document.fonts?ft(document.fonts.load(`16px ${e}`,`aя`)).pipe(uD({first:oe,with:()=>nn(void 0)}),bc(()=>nn(void 0)),ne$1(()=>{})):nn(void 0)}function re(e,m){if(e&1&&bd(0,`img`,0),e&2){let t=m.$implicit;fy(`src`,t.content)(`alt`,t.name),_d(`title`,t.name||null)(`width`,t.width)(`height`,t.height)}}var Qi=(()=>{class e{constructor(){this.images=hU.required()}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Xr({type:e,selectors:[[`app-book-images`]],inputs:{images:[1,`images`]},decls:2,vars:0,consts:[[3,`src`,`alt`]],template:function(i,n){i&1&&pI(0,re,1,5,`img`,0,fI),i&2&&gI(n.images())},styles:[`[_nghost-%COMP%]{display:block;margin:4px;padding:var(--%NS%padding-small)}img[_ngcontent-%COMP%]{display:block;max-width:100%;height:auto;background:var(--%NS%image-background-color)}img[_ngcontent-%COMP%] + img[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-main)}`]})}}return e})();var ce=`(empty paragraph)`;function Gi(e,m,t){let i=[],n=[];return e.forEach(a=>i.push({id:a.id,type:`header`,title:a.text})),m.forEach(a=>{let g=t[a];if(!g)return;let f=g.text.find(_=>_.trim())??ce;i.push({id:a,type:`mark`,title:f})}),i.sort((a,g)=>a.id>g.id||a.id===g.id&&a.type===`header`?1:-1),i.forEach((a,g)=>{let f=i[g+1];(a.type!==`header`||f?.type!==`header`)&&(g!==i.length-1||a.type!==`header`)&&n.push(a)}),n}var Ui=(()=>{class e{constructor(){this.bookId=pS(()=>this.book()?.id||null),this.title=pS(()=>this.book()?.title||``),this.language=pS(()=>this.book()?.language||``),this.translationLanguage=pS(()=>this.book()?.translationLanguage||``),this.translation=pS(()=>this.book()?.translation||{}),this.headers=pS(()=>this.book()?.headers||[]),this.markedItems=mS(()=>this.book()?.markedItems||[]),this.allContentLength=pS(()=>this.allBookContent().length),this.headersMap=pS(()=>{let t=/* @__PURE__ */ new Map;return this.headers().forEach(i=>t.set(i.id,i)),t}),this.imagesMap=pS(()=>{let t=/* @__PURE__ */ new Map;return this.book()?.images.forEach(({id:i,images:n})=>t.set(i,[...t.get(i)??[],...n])),t}),this.markedItemsSet=pS(()=>{let t=/* @__PURE__ */ new Set;return this.markedItems().forEach(i=>t.add(i)),t}),this.marksForMenu=pS(()=>Gi(this.headers(),this.markedItems(),this.allBookContent())),this.nextHeader=pS(()=>this.headers().find(t=>t.id>this.currentParagraphId())?.id||0),this.book=Ge(null),this.allBookContent=pS(()=>this.book()?.content||[]),this.openingErrorInner=Ge(``),this.openingError=this.openingErrorInner.asReadonly(),this.currentBookContentInner=Ge([]),this.currentBookContent=this.currentBookContentInner.asReadonly(),this.currentParagraphIdInner=Ge(0),this.currentParagraphId=this.currentParagraphIdInner.asReadonly(),this.rebuildParagraphIdInner=Ge(0,{equal:()=>!1}),this.rebuildParagraphId=this.rebuildParagraphIdInner.asReadonly(),this.bookDBService=p(Ee),this.titleService=p(f),this.noticeService=p(nn$1),this.loader=p(on),this.syncPositionServiceUrlService=p(hn),this.lengthOfNewContentChunk=20,this.bookClosed$=new R,jo(()=>{let t=this.currentParagraphId(),i=this.allBookContent().length;if(!t||!i){this.loader.setProgressValue(0);return}this.loader.setProgressValue(Math.round(t*100/i))})}setBook(t){this.closeBook(),iD({title:this.bookDBService.getTitle$(t).pipe(At(1)),content:this.bookDBService.getContent$(t).pipe(At(1)),translation:this.bookDBService.getTranslation$(t).pipe(At(1)),headers:this.bookDBService.getHeaders$(t).pipe(At(1)),markedItems:this.bookDBService.getMarkedItems$(t).pipe(At(1)),images:this.bookDBService.getImages$(t).pipe(At(1))}).pipe(At(1),xn(this.bookClosed$)).subscribe({next:({title:i,content:n,translation:a,headers:g,markedItems:f,images:_})=>{if(!i||!n){this.resetBook(),this.openingErrorInner.set(Pe$1().common.bookIsNotInLibrary);return}this.book.set({id:t,title:i.title,language:i.language,translationLanguage:i.translationLanguage,content:n.content,translation:a?.translation||{},headers:g?.headers||[],markedItems:f?.markedItems||[],images:_?.images||[]});let N=Math.max(i.currentContentItemId,0);this.setCurrentParagraphIdAndRebuildCurrentContent(N),this.titleService.set(this.title()+` (`+this.allBookContent().length+`)`)},error:()=>{console.error(`setBook error`),this.resetBook(),this.openingErrorInner.set(Pe$1().common.bookCannotBeOpened)}})}destroy(){this.resetBook()}setCurrentParagraphIdWithoutRebuild(t){this.currentParagraphIdInner.set(t),this.saveCurrentPosition()}removeAllMarksExceptLastTwo(){this.markedItems().length&&(this.markedItems.update(t=>t.slice(-2)),this.saveMarkedItems())}removeAllMarks(){this.markedItems.set([]),this.saveMarkedItems()}saveMarkedItems(){let t=this.bookId();t&&(this.loader.topOn(),this.bookDBService.saveMarkedItems$(t,this.markedItems()).pipe(At(1)).subscribe({next:()=>{this.loader.topOff()},error:i=>{this.loader.topOff(),console.error(i),this.noticeService.error(Pe$1().book.bookmarksAreNotSaved)}}))}findAndGo(t){let i=this.allBookContent().findIndex(n=>n.id>this.currentParagraphId()&&n.text.join(``).toLowerCase().includes(t.toLowerCase()));i>-1&&this.setCurrentParagraphIdAndRebuildCurrentContent(i)}setCurrentParagraphIdAndRebuildCurrentContent(t){if(t<0||t>this.allBookContent().length-1)return;this.currentParagraphIdInner.set(t),this.rebuildParagraphIdInner.set(t),this.saveCurrentPosition();let i=40,n=t>i?t-i:0;this.currentBookContentInner.set(this.allBookContent().slice(n,t+i))}resetBook(){this.closeBook(),this.titleService.reset()}closeBook(){this.bookClosed$.next(),this.book.set(null),this.openingErrorInner.set(``),this.currentParagraphIdInner.set(0),this.rebuildParagraphIdInner.set(0),this.currentBookContentInner.set([])}markCurrentItem(){this.setItemMarked(this.currentParagraphId()),this.syncBookPosition()}setItemMarked(t){if(this.markedItemsSet().has(t))this.markedItems.update(i=>i.filter(n=>n!==t));else{let i=this.markedItems();i.push(t),i.sort((n,a)=>n-a),this.markedItems.set([...i])}this.saveMarkedItems()}addItemAtStart(){let t=this.currentBookContent();if(t.length>=this.allBookContent().length||!t.length)return;let i=t[0].id,n=i>this.lengthOfNewContentChunk?i-this.lengthOfNewContentChunk:0;this.currentBookContentInner.set([...this.allBookContent().slice(n,i),...t])}addItemToEnd(){let t=this.currentBookContent();if(t.length>=this.allBookContent().length||!t.length)return;let i=t.at(-1)?.id;i&&this.currentBookContentInner.set([...t,...this.allBookContent().slice(i+1,i+this.lengthOfNewContentChunk)])}saveCurrentPosition(){let t=this.bookId();if(!t)return;let i={id:t,title:this.title(),currentContentItemId:this.currentParagraphId(),lastOpenedTime:Date.now()};this.bookDBService.updateTitle$(i).pipe(At(1)).subscribe({next:()=>{},error:n=>{console.error(`Error saving current position:`,n)}})}syncBookPosition(){let t=this.bookId();!t||!this.syncPositionServiceUrlService.isOn()||this.syncPositionServiceUrlService.getBookPosition(t,this.currentParagraphId()).pipe(At(1),xn(this.bookClosed$)).subscribe({next:i=>{let n=+i.blockId;if(isNaN(+n)){console.error(`Invalid position received:`,n);return}this.noticeService.show(Pe$1().book.syncedPosition(n)),!(n<=this.currentParagraphId())&&this.setCurrentParagraphIdAndRebuildCurrentContent(n)},error:i=>{this.noticeService.error(Pe$1().book.syncFailed),console.error(`Error getting book position:`,i)}})}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵprov=P$1({token:e,factory:e.ɵfac,providedIn:`root`})}}return e})();var de=150;var vt=1;var ot=class{constructor(m,t,i){this.scrollContainer=m,this.paragraphsContainer=t,this.hasNewWidth=i,this.anchor=null,this.lastScrollTimestamp=0,this.resizeObserver=new ResizeObserver(()=>this.restorePosition()),this.handleScroll=()=>this.rememberScrolledPosition(),this.isScrollAnchoringOn=getComputedStyle(m).getPropertyValue(`overflow-anchor`)===`auto`,this.rememberPosition(),this.resizeObserver.observe(t),m.addEventListener(`scroll`,this.handleScroll,{passive:!0})}destroy(){this.resizeObserver.disconnect(),this.scrollContainer.removeEventListener(`scroll`,this.handleScroll)}canAddTextAbove(){return this.isScrollAnchoringOn||Date.now()-this.lastScrollTimestamp>de}rememberPosition(){let m=this.findElementAtTop();this.anchor=m&&{element:m,offset:this.getOffset(m),scrollTop:this.scrollContainer.scrollTop}}isWaitingForRestoring(){return this.hasNewWidth()||Math.abs(this.getShift())<vt?!1:(this.resizeObserver.unobserve(this.paragraphsContainer),this.resizeObserver.observe(this.paragraphsContainer),!0)}rememberScrolledPosition(){this.scrollContainer.scrollTop!==this.anchor?.scrollTop&&(this.lastScrollTimestamp=Date.now(),this.isWaitingForRestoring()||this.rememberPosition())}restorePosition(){if(this.hasNewWidth())return;let m=this.getShift();if(this.anchor&&Math.abs(m)>=vt){let t=this.scrollContainer.scrollTop-this.anchor.scrollTop;Math.abs(t-m)<Math.abs(t)||(this.scrollContainer.scrollTop+=m)}this.rememberPosition()}getShift(){return this.anchor?.element.isConnected?this.getOffset(this.anchor.element)-this.anchor.offset:0}getOffset(m){return m.getBoundingClientRect().top-this.scrollContainer.getBoundingClientRect().top+this.scrollContainer.scrollTop}findElementAtTop(){let m=this.paragraphsContainer.children;if(this.scrollContainer.scrollTop<=0&&m[0]?.querySelector(`.item-block`)?.id===`0`)return null;let t=this.scrollContainer.getBoundingClientRect().top+vt,i=a=>a[G(a.length,g=>a[g].getBoundingClientRect().bottom>t)],n=i(m);return n?i(n.querySelectorAll(`img, .item-header, .original, .empty-paragraph`))??n:null}};var he=[`goToInput`];var ge=[`scrollContainer`];var pe=[`paragraphsContainer`];var Ki=(e,m)=>m.id;var _e=(e,m)=>m+e;var be=(e,m)=>m.type+m.id;function ue(e,m){if(e&1){let t=EI();na(0,`button`,7),hy(`click`,function(){Lh(t);let n=bI(2);return jh(n.runCommand(n.CommandsEnum.Sync))}),na(1,`mat-icon`),XI(2,`sync`),Ed()()}if(e&2){let t=bI(2);sy(`matTooltip`,t.messages().book.syncHint),_d(`aria-label`,t.messages().book.sync)}}function ve(e,m){e&1&&ay(0,`app-book-images`,22),e&2&&sy(`images`,m)}function xe(e,m){if(e&1&&(na(0,`div`,24),XI(1),Ed()),e&2){let t=bI().$implicit,i=bI(2);rm(),Td(` `,i.headersMap2().get(t.id)?.text,` `)}}function fe(e,m){e&1&&(na(0,`span`,27),XI(1,` ' `),Ed())}function we(e,m){if(e&1&&XI(0),e&2){bI(2);let t=rS(0),i=bI(3);Td(` `,i.translation()[t],` `)}}function ke(e,m){if(e&1&&ay(0,`app-online-translation-link`,30),e&2){let t=bI(2).$implicit;sy(`text`,t)}}function ye(e,m){if(e&1&&(na(0,`span`,29),lI(1,we,1,1)(2,ke,1,1,`app-online-translation-link`,30),Ed()),e&2){let t=bI().$implicit,i=rS(0),n=bI(3),a=!!n.translation()[i]?.trim();_d(`lang`,a?n.bookViewService.translationLanguage():``),rm(),dI(a?1:n.onlineTranslationService.isOn()&&t.trim()?2:-1)}}function Se(e,m){if(e&1){let t=EI();By(0),na(1,`span`,28),hy(`click`,function(){Lh(t);let n=rS(0),a=bI(3);return jh(a.clickOnOriginalText(n))})(`dblclick`,function(){Lh(t);let n=bI(3);return jh(n.originalDbClick())}),XI(2),Ed(),lI(3,ye,3,2,`span`,29)}if(e&2){let t=m.$implicit,i=m.$index,n=bI().$implicit,a=bI(2),g=nS(a.computeTranslationId(n.id,i));rm(2),Td(` `,t,` `),rm(),dI(a.showTranslation()||a.translationIsOn()[g]?3:-1)}}function Ce(e,m){e&1&&ay(0,`app-book-images`,22),e&2&&sy(`images`,m)}function Ne(e,m){if(e&1){let t=EI();na(0,`div`,16),lI(1,ve,1,1,`app-book-images`,22),na(2,`div`,23),hy(`focus`,function(n){Lh(t);let a=bI(2);return jh(a.itemOnFocus(n))}),lI(3,xe,2,1,`div`,24),na(4,`div`,25)(5,`div`,26),lI(6,fe,2,0,`span`,27),pI(7,Se,4,3,null,null,_e),Ed()()(),lI(9,Ce,1,1,`app-book-images`,22),Ed()}if(e&2){let t,i,n=m.$implicit,a=bI(2);rm(),dI((t=a.imagesMap().get(n.id))?1:-1,t),rm(),Sd(`is-marked`,a.markedItemsSet().has(n.id))(`is-current`,n.id===a.currentParagraphId()),_d(`id`,n.id),rm(),dI(a.headersMap2().has(n.id)?3:-1),rm(3),dI(n.text.length?-1:6),rm(),gI(n.text),rm(2),dI((i=n.id===a.bookViewService.allContentLength()-1&&a.imagesAtEnd())?9:-1,i)}}function Me(e,m){if(e&1){let t=EI();na(0,`button`,44),hy(`click`,function(){Lh(t);let n=bI(4);return jh(n.removeAllMarksExceptLastTwo())}),XI(1),Ed()}if(e&2){let t=bI(4);rm(),Td(` `,t.messages().book.removeAllExceptLastTwo,` `)}}function Ie(e,m){if(e&1){let t=EI();na(0,`div`,39)(1,`button`,44),hy(`click`,function(){Lh(t);let n=bI(3);return jh(n.removeAllMarks())}),XI(2),Ed(),lI(3,Me,2,1,`button`,45),Ed()}if(e&2){let t=bI(3);rm(2),Td(` `,t.messages().book.removeAll,` `),rm(),dI(t.currentMarkedItems().length>2?3:-1)}}function Oe(e,m){if(e&1){let t=EI();na(0,`button`,46),hy(`click`,function(){let n=Lh(t).$implicit,a=bI(3);return jh(a.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(n.id))}),na(1,`span`,47),XI(2),Ed(),XI(3),Ed()}if(e&2){let t=m.$implicit,i=bI(3);Sd(`header-item`,t.type===`header`),rm(2),ky(t.id),rm(),Td(` `,t.title.slice(0,i.lengthOfItemTitle),` `)}}function Le(e,m){if(e&1){let t=EI();na(0,`button`,46),hy(`click`,function(){let n=Lh(t).$implicit,a=bI(3);return jh(a.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(n.id))}),na(1,`span`,47),XI(2),Ed(),XI(3),Ed()}if(e&2){let t=m.$implicit;rm(2),ky(t.id),rm(),Td(` `,t.text,` `)}}function Te(e,m){if(e&1){let t=EI();na(0,`div`,20)(1,`div`,31)(2,`div`,32)(3,`a`,6)(4,`mat-icon`),XI(5,`home`),Ed()(),na(6,`button`,7),hy(`click`,function(){Lh(t);let n=bI(2);return jh(n.themeService.toggleMode())}),na(7,`mat-icon`),XI(8),Ed()(),na(9,`mat-form-field`,33)(10,`mat-label`),XI(11),Ed(),na(12,`input`,34,2),Zw(),jy(`ngModelChange`,function(n){Lh(t);let a=bI(2);return tS(a.idOrPattern,n)||(a.idOrPattern=n),jh(n)}),hy(`keyup.enter`,function(){Lh(t);let n=bI(2);return jh(n.goToFromInput())})(`keydown.escape`,function(n){Lh(t);let a=bI(2);return n.stopPropagation(),jh(a.closeMenu())})(`keyup`,function(n){return n.stopPropagation()})(`keydown`,function(n){return n.stopPropagation()}),Ed(),na(14,`button`,35),hy(`click`,function(){Lh(t);let n=bI(2);return jh(n.goToFromInput())}),na(15,`mat-icon`),XI(16,`arrow_forward`),Ed()()(),na(17,`button`,36),hy(`click`,function(){Lh(t);let n=bI(2);return jh(n.closeMenu())}),na(18,`mat-icon`),XI(19,`close`),Ed()()(),na(20,`mat-tab-group`,37)(21,`mat-tab`,38),lI(22,Ie,4,2,`div`,39),na(23,`mat-nav-list`,40),pI(24,Oe,4,4,`button`,41,be),Ed()(),na(26,`mat-tab`,38)(27,`mat-nav-list`,42),pI(28,Le,4,2,`button`,43,Ki),Ed()()()()()}if(e&2){let t=bI(2);rm(3),sy(`matTooltip`,t.messages().common.goHome),_d(`aria-label`,t.messages().common.goHome),rm(3),sy(`matTooltip`,t.toggleThemeLabel()),_d(`aria-label`,t.toggleThemeLabel()),rm(2),ky(t.themeService.activeMode()===`dark`?`light_mode`:`dark_mode`),rm(3),ky(t.messages().book.numberOrText),rm(),Ly(`ngModel`,t.idOrPattern),Xw(),rm(2),sy(`disabled`,!t.idOrPattern()),_d(`aria-label`,t.messages().book.go),rm(3),sy(`matTooltip`,t.messages().common.close),_d(`aria-label`,t.messages().common.close),rm(4),sy(`label`,t.messages().book.bookmarks+` (`+t.currentMarkedItems().length+`)`),rm(),dI(t.currentMarkedItems().length?22:-1),rm(),_d(`aria-label`,t.messages().book.bookmarks),rm(),gI(t.marksForMenu()),rm(2),sy(`label`,t.messages().book.headers+` (`+t.currentHeaders().length+`)`),rm(),_d(`aria-label`,t.messages().book.headers),rm(),gI(t.currentHeaders())}}function ze(e,m){if(e&1){let t=EI();na(0,`div`,21)(1,`div`,48)(2,`button`,49),hy(`click`,function(){Lh(t);let n=bI(2);return jh(n.showPopUpDictionary.set(!1))}),XI(3),Ed()(),ay(4,`app-dictionary-widget`,19),na(5,`div`,50)(6,`button`,49),hy(`click`,function(){Lh(t);let n=bI(2);return jh(n.showPopUpDictionary.set(!1))}),XI(7),Ed()()()}if(e&2){let t=bI(2);rm(3),Td(` `,t.messages().common.close,` `),rm(),sy(`term`,t.currentTerm())(`hideSearchBar`,!0),rm(3),Td(` `,t.messages().common.close,` `)}}function Pe(e,m){if(e&1){let t=EI();na(0,`div`,5)(1,`a`,6)(2,`mat-icon`),XI(3,`home`),Ed()(),na(4,`button`,7),hy(`click`,function(){Lh(t);let n=bI();return jh(n.runCommand(n.CommandsEnum.MarkIt))}),na(5,`mat-icon`),XI(6,`star`),Ed()(),na(7,`button`,7),hy(`click`,function(){Lh(t);let n=bI();return jh(n.showTranslation.set(!n.showTranslation()))}),na(8,`mat-icon`),XI(9,`g_translate`),Ed()(),lI(10,ue,3,2,`button`,8),na(11,`button`,7),hy(`click`,function(){Lh(t);let n=bI();return jh(n.runCommand(n.CommandsEnum.ShowMenu))}),na(12,`mat-icon`),XI(13,`menu`),Ed()(),na(14,`div`,9)(15,`span`),XI(16),Ed(),na(17,`span`,10),XI(18),Ed()()(),na(19,`div`,11),ay(20,`div`,12),na(21,`div`,13,0)(23,`div`,14)(24,`h1`),XI(25),Ed()(),na(26,`div`,15,1),pI(28,Ne,10,9,`div`,16,Ki),Ed(),na(30,`div`,17),XI(31),Ed()(),na(32,`div`,18),ay(33,`app-dictionary-widget`,19),Ed()(),lI(34,Te,30,16,`div`,20),lI(35,ze,8,4,`div`,21)}if(e&2){let t=bI();Id(`height`,t.toolsBlockHeightPx,`px`),rm(),sy(`matTooltip`,t.messages().book.goHomeHint),_d(`aria-label`,t.messages().common.goHome),rm(3),Sd(`accent-button`,t.markedItemsSet().has(t.currentParagraphId())),sy(`matTooltip`,t.messages().book.bookmarkHint),_d(`aria-label`,t.messages().book.bookmark)(`aria-pressed`,t.markedItemsSet().has(t.currentParagraphId())),rm(3),Sd(`accent-button`,t.showTranslation()),sy(`matTooltip`,t.messages().book.translation),_d(`aria-label`,t.messages().book.translation)(`aria-pressed`,t.showTranslation()),rm(3),dI(t.syncPositionServiceUrlService.isOn()?10:-1),rm(),sy(`matTooltip`,t.messages().book.menuHint),_d(`aria-label`,t.messages().book.menu),rm(5),Td(` `,t.currentParagraphId(),` `),rm(2),Py(` / `,t.nextHeader(),` / `,t.bookViewService.allContentLength()-1,` `),rm(7),ky(t.bookViewService.title()),rm(),_d(`lang`,t.bookViewService.language()),rm(2),gI(t.bookContent()),rm(3),ky(t.messages().book.theEnd),rm(),Id(`top`,t.toolsBlockHeightPx,`px`),rm(),sy(`term`,t.currentTerm())(`hideSearchBar`,!0),rm(),dI(t.showMenu()?34:-1),rm(),dI(t.showPopUpDictionary()?35:-1)}}function Ae(e,m){if(e&1&&(na(0,`div`,4)(1,`p`),XI(2),Ed(),na(3,`a`,51),XI(4),Ed()()),e&2){let t=bI();rm(2),ky(t.bookViewService.openingError()),rm(2),ky(t.messages().common.goHome)}}var Pa=(()=>{class e{constructor(){this.messages=Pe$1,this.bookId=pS(()=>this.bookViewService.bookId()),this.translation=pS(()=>this.bookViewService.translation()),this.currentHeaders=pS(()=>this.bookViewService.headers()),this.currentMarkedItems=pS(()=>this.bookViewService.markedItems()),this.bookContent=pS(()=>this.bookViewService.currentBookContent()),this.headersMap2=pS(()=>this.bookViewService.headersMap()),this.imagesMap=pS(()=>this.bookViewService.imagesMap()),this.imagesAtEnd=pS(()=>this.imagesMap().get(this.bookViewService.allContentLength())),this.markedItemsSet=pS(()=>this.bookViewService.markedItemsSet()),this.marksForMenu=pS(()=>this.bookViewService.marksForMenu()),this.currentParagraphId=pS(()=>this.bookViewService.currentParagraphId()),this.nextHeader=pS(()=>this.bookViewService.nextHeader()),this.translationIsOn=Ge({}),this.showMenu=Ge(!1),this.idOrPattern=Ge(``),this.showTranslation=Ge(!1),this.currentTerm=Ge(``),this.showPopUpDictionary=Ge(!1),this.computeTranslationId=o,this.CommandsEnum=y,this.toolsBlockHeightPx=50,this.lengthOfItemTitle=300,this.bookViewService=p(Ui),this.customStylesService=p(fa),this.themeService=p(D),this.onlineTranslationService=p(La),this.syncPositionServiceUrlService=p(hn),this.toggleThemeLabel=pS(()=>this.themeService.activeMode()===`dark`?Pe$1().book.lightTheme:Pe$1().book.darkTheme),this.noticeService=p(nn$1),this.confirmService=p($),this.matDialog=p(tt),this.delayToPreventScrollAutoFocusing=0,this.intersectionCheckerId=0,this.currentWidths=``,this.router=p(ie$1),this.activatedRoute=p(K),this.goToInputElementRef=pU(`goToInput`),this.scrollContainer=pU(`scrollContainer`),this.paragraphsContainer=pU(`paragraphsContainer`),this.goToNextItemTimeTimeoutMs=500,this.dictionaryMobileMediaWidthPx=1e3,this.destroyRef=p(ye$1),this.rebuildTimestamp=0,this.injector=p(W),this.textPositionKeeper=null,jo(()=>{let t=this.bookViewService.rebuildParagraphId();this.rebuildTimestamp=Date.now(),ir(()=>this.scrollTo(t),{injector:this.injector})}),jo(t=>{let i=this.scrollContainer()?.nativeElement,n=this.paragraphsContainer()?.nativeElement;if(!i||!n)return;let a=new ot(i,n,()=>this.hasNewWidths());this.textPositionKeeper=a,t(()=>{a.destroy(),this.textPositionKeeper=null})})}ngOnInit(){this.activatedRoute.paramMap.pipe($i$1(i=>$i(this.getFontFamily()).pipe(ne$1(()=>i))),fe$1(this.destroyRef)).subscribe({next:i=>{let n=i.get(`id`);n&&this.bookViewService.setBook(n)}})}ngAfterViewInit(){this.currentWidths=this.getWidths(),this.subscribeToKeyBord(),this.intersectionCheckerId=window.setInterval(()=>{!this.rebuildTimestamp||Date.now()-this.rebuildTimestamp<500||this.textPositionKeeper?.isWaitingForRestoring()||(this.checkToAddBookContent(),this.setCurrentItemIdAfterScrolling())},100)}ngOnDestroy(){this.bookViewService.destroy(),document.onkeydown=null,clearInterval(this.intersectionCheckerId)}restoreCurrentPositionAfterWindowResizing(){this.hasNewWidths()&&this.scrollTo(this.currentParagraphId())}getFontFamily(){return this.customStylesService.customStyleMap()[`--font-family`]||getComputedStyle(document.body).getPropertyValue(`--font-family`)}clickOnOriginalText(t){this.setTranslationIsOn(t,!0),this.clickOnOriginalWord()}setTranslationIsOn(t,i){this.translationIsOn.update(n=>(n[t]=i,k({},n)))}itemOnFocus(t){let n=+t.target?.id;Number.isNaN(n)||this.bookViewService.setCurrentParagraphIdWithoutRebuild(n)}clickOnOriginalWord(){this.wordToDictionary(kt())}goToFromInput(){let t=String(this.idOrPattern());if(!t.trim())return;let i=+t;if(!Number.isInteger(i)){this.bookViewService.findAndGo(t);return}let n=this.bookViewService.allContentLength()-1;if(i<0||i>n){this.noticeService.error(Pe$1().book.enterNumber(n));return}this.idOrPattern.set(``),this.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(i)}scrollTo(t,i=!1){let n=document.getElementById(String(t)),a=(i||t===0)&&this.imagesMap().has(t);n?.focus({preventScroll:!0}),(a?n?.parentElement:n)?.scrollIntoView({behavior:`instant`,block:`start`}),this.currentWidths=this.getWidths(),this.textPositionKeeper?.rememberPosition(),this.showMenu.set(!1)}closeMenu(){this.showMenu.set(!1),document.getElementById(String(this.currentParagraphId()))?.focus({preventScroll:!0})}removeAllMarks(){this.confirmRemoving(Pe$1().book.removeAllText,()=>this.bookViewService.removeAllMarks())}removeAllMarksExceptLastTwo(){this.confirmRemoving(Pe$1().book.removeAllExceptLastTwoText,()=>this.bookViewService.removeAllMarksExceptLastTwo())}confirmRemoving(t,i){this.confirmService.confirm$({title:Pe$1().book.removeBookmarksTitle,text:t,confirmLabel:Pe$1().book.remove}).pipe(Ee$1(Boolean),fe$1(this.destroyRef)).subscribe(i)}runCommand(t){if(t!==null&&!(!this.bookId()&&t!==y.GoHome))switch(t){case y.Sync:this.bookViewService.syncBookPosition();break;case y.GoHome:this.router.navigate([`/`]).then();break;case y.MarkIt:this.bookViewService.markCurrentItem();break;case y.GoToNextItem:this.goToNextItem();break;case y.ShowMenu:this.onShowMenu()}}originalDbClick(){this.dictionaryMobileMediaWidthPx>window.innerWidth&&this.showPopUpDictionary.set(!0)}subscribeToKeyBord(){document.onkeydown=t=>{if(this.matDialog.openDialogs.length||t.defaultPrevented)return;let i=Ei(t);this.runCommand(i)}}checkToAddBookContent(){let i=document.getElementById(`start-block`),n=document.getElementById(`end-block`),a=i?.getBoundingClientRect().bottom||0,g=n?.getBoundingClientRect().top||0,f=window.innerHeight;a+2e3>0&&this.textPositionKeeper?.canAddTextAbove()&&this.bookViewService.addItemAtStart(),g-f-2e3<0&&this.bookViewService.addItemToEnd()}setCurrentItemIdAfterScrolling(){if(this.showMenu()||Date.now()-this.delayToPreventScrollAutoFocusing<this.goToNextItemTimeTimeoutMs)return;if(this.hasNewWidths()){this.restoreCurrentPositionAfterWindowResizing();return}let t=this.findVisibleParagraphElement();t&&(this.bookViewService.setCurrentParagraphIdWithoutRebuild(+t.id),t.focus({preventScroll:!0}))}findVisibleParagraphElement(){let t=document.getElementById(String(this.currentParagraphId()))?.parentElement,i=this.paragraphsContainer()?.nativeElement.children;if(!t||!i)return null;let n;if(this.isBelowScreen(t))n=G(i.length,g=>this.isBelowScreen(i[g]))-1;else if(this.isAboveScreen(t))n=G(i.length,g=>i[g].getBoundingClientRect().bottom>50);else return null;let a=i[Math.min(Math.max(n,0),i.length-1)];return a===t?null:a.querySelector(`.item-block`)}isAboveScreen(t){return t.getBoundingClientRect().bottom<40}isBelowScreen(t){return t.getBoundingClientRect().top>window.innerHeight}onShowMenu(){if(this.showMenu()){this.closeMenu();return}this.showMenu.set(!0),setTimeout(()=>{this.goToInputElementRef()?.nativeElement.focus()},100)}goToNextItem(){this.scrollTo(this.currentParagraphId()+1,!0)}wordToDictionary(t){this.currentTerm.set(t)}getWidths(){let t=this.paragraphsContainer()?.nativeElement.clientWidth??0;return`${window.innerWidth}/${t}`}hasNewWidths(){return this.getWidths()!==this.currentWidths}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Xr({type:e,selectors:[[`app-book`]],viewQuery:function(i,n){i&1&&by(n.goToInputElementRef,he,5)(n.scrollContainer,ge,5)(n.paragraphsContainer,pe,5),i&2&&II(3)},hostBindings:function(i,n){i&1&&hy(`resize`,function(){return n.restoreCurrentPositionAfterWindowResizing()},Rb)},decls:3,vars:3,consts:[[`scrollContainer`,``],[`paragraphsContainer`,``],[`goToInput`,``],[1,`component-content`],[`role`,`alert`,1,`opening-error`],[1,`tools-block`],[`mat-icon-button`,``,`routerLink`,`/`,1,`primary-button`,3,`matTooltip`],[`mat-icon-button`,``,1,`primary-button`,3,`click`,`matTooltip`],[`mat-icon-button`,``,1,`primary-button`,3,`matTooltip`],[1,`status`],[1,`hide-for-small-screen`],[1,`book-wrapper`],[1,`left-placeholder`],[`id`,`book`,1,`book`],[`id`,`start-block`],[1,`items`],[1,`paragraph-with-images`],[`id`,`end-block`],[1,`dictionary`],[3,`term`,`hideSearchBar`],[1,`popup-menu`],[1,`popup-menu`,`dictionary`],[3,`images`],[`tabindex`,`0`,1,`item-block`,3,`focus`],[1,`item-header`],[1,`item-content`],[1,`text`],[1,`empty-paragraph`],[1,`original`,3,`click`,`dblclick`],[1,`translation`],[3,`text`],[1,`menu-content`],[1,`menu-header`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`go-to-input`],[`matInput`,``,`autocomplete`,`off`,3,`ngModelChange`,`keyup.enter`,`keydown.escape`,`keyup`,`keydown`,`ngModel`],[`matSuffix`,``,`mat-icon-button`,``,1,`primary-button`,3,`click`,`disabled`],[`mat-icon-button`,``,1,`primary-button`,`close-menu-button`,3,`click`,`matTooltip`],[`mat-stretch-tabs`,`false`,`animationDuration`,`0ms`],[3,`label`],[1,`button-row`,`menu-actions`],[1,`bookmarks`,`wrapping-list`],[`mat-list-item`,``,3,`header-item`],[1,`headers`,`wrapping-list`],[`mat-list-item`,``],[`mat-button`,``,1,`warn-button`,3,`click`],[`mat-button`,``,1,`warn-button`],[`mat-list-item`,``,3,`click`],[`matListItemIcon`,``,1,`id-label`],[1,`top`],[`mat-stroked-button`,``,1,`close-button`,3,`click`],[1,`bottom`],[`mat-stroked-button`,``,`routerLink`,`/`]],template:function(i,n){i&1&&(na(0,`div`,3),lI(1,Pe,36,29)(2,Ae,5,2,`div`,4),Ed()),i&2&&(VI(n.customStylesService.customStyleMap()),rm(),dI(n.bookId()?1:n.bookViewService.openingError()?2:-1))},dependencies:[dn,Ue,sn,I,In,S,Ge$1,ee$1,Ce$1,Wt,Ko,Yo,ti,je,Ci,Hi,ji,Ri,ut,Ki$1,nn$2,qi$1,Gr,Pt,Qi,ba,Wi],styles:[`[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;padding:0;width:100vw;max-width:100vw;position:fixed;top:4px;left:0;height:calc(100vh - 4px);max-height:calc(100vh - 4px);box-sizing:border-box;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);background-repeat:repeat;font-family:var(--%NS%font-family);color:var(--%NS%font-color-main)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .tools-block[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;box-shadow:0 1px var(--%NS%mat-sys-outline)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]{flex:1;max-width:var(--%NS%max-book-width);min-width:min(var(--%NS%max-book-width),95vw);overflow:auto;padding:var(--%NS%padding-main)}@media(max-width:600px){[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]{padding:var(--%NS%padding-small)}}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%]{overflow-anchor:none}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%], [_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #end-block[_ngcontent-%COMP%]{display:flex;align-items:center}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], [_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #end-block[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{display:flex;justify-content:center;width:100%}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]{display:block;padding:0;margin:4px}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block.is-marked[_ngcontent-%COMP%]{border-left:2px solid var(--%NS%color-primary)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block.is-current[_ngcontent-%COMP%]{outline:solid var(--%NS%color-accent) 2px;outline-offset:2px}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-header[_ngcontent-%COMP%]{padding:var(--%NS%padding-small);font-size:var(--%NS%font-size-original-text);text-align:center;color:var(--%NS%font-color-accent);background:var(--%NS%background-color-accent)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]{flex:1;display:block;padding:var(--%NS%padding-small)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]   .original[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-original-text)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]   .translation[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-translation-text);color:var(--%NS%font-color-translation)}[_nghost-%COMP%]   .popup-menu[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:10;box-sizing:border-box;padding:var(--%NS%padding-main);overflow:auto;background:var(--%NS%mat-sys-background)}[_nghost-%COMP%]   .menu-content[_ngcontent-%COMP%]{max-width:800px;margin:0 auto}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]{display:flex;align-items:center;margin-bottom:var(--%NS%padding-small)}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], [_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:none}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   .go-to-input[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0 var(--%NS%padding-small)}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   .close-menu-button[_ngcontent-%COMP%]{margin-left:auto}[_nghost-%COMP%]   .menu-actions[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}[_nghost-%COMP%]   .bookmarks[_ngcontent-%COMP%]{--%NS%list-item-lines: 2}[_nghost-%COMP%]   .header-item[_ngcontent-%COMP%]{--%NS%mat-list-list-item-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-hover-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-focus-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-label-text-weight: 500}[_nghost-%COMP%]   .menu-content[_ngcontent-%COMP%]   .id-label[_ngcontent-%COMP%]{width:auto;min-width:40px;height:auto;text-align:end;font:var(--%NS%mat-sys-label-large);color:var(--%NS%color-accent)}[_nghost-%COMP%]   .original[_ngcontent-%COMP%], [_nghost-%COMP%]   .translation[_ngcontent-%COMP%]{white-space:pre-line;overflow-wrap:break-word}[_nghost-%COMP%]   #end-block[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-original-text);font-weight:700;width:100%;justify-content:center;padding:var(--%NS%padding-main) 0}.book-wrapper[_ngcontent-%COMP%]{display:flex;overflow:auto;justify-content:center}.book-wrapper[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{overflow:auto;width:auto;max-width:500px}@media(max-width:1000px){.book-wrapper[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{display:none}}.popup-menu.dictionary[_ngcontent-%COMP%]   .close-button[_ngcontent-%COMP%]{width:100%;margin:24px 0}.popup-menu.dictionary[_ngcontent-%COMP%]   .top[_ngcontent-%COMP%], .popup-menu.dictionary[_ngcontent-%COMP%]   .bottom[_ngcontent-%COMP%]{width:100%}.opening-error[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;padding:var(--%NS%padding-main);font-size:var(--%NS%font-size-original-text);text-align:center}.empty-paragraph[_ngcontent-%COMP%]{opacity:.25}.left-placeholder[_ngcontent-%COMP%]{height:200px}.left-placeholder[_ngcontent-%COMP%], .dictionary[_ngcontent-%COMP%]{flex:1}@media(max-width:1600px){.left-placeholder[_ngcontent-%COMP%]{display:none}}`]})}}return e})();export{Pa as BookComponent};