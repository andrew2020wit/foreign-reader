import{a as _n,f as mn,g as va,l as dn,n as Na,p as qe$1}from"./chunk-DC_yPP7k.js";import{t as o}from"./chunk-BbdKuZlT.js";import"./chunk-C3mTd-tH.js";import{t as $}from"./chunk-C2lXl4Uq.js";import{f as tt}from"./chunk-BrTam-uf.js";import{$ as E8,An as ay,Ar as ne$1,At as Ne$1,B as $g,Bn as cr,Bt as R,D as We$1,Dr as nS,E as V,Er as my,Et as Ly,Fi as m$1,Fn as by,Ft as Py,G as BI,Gr as rS,Gt as SI,Hr as q,Ir as p,It as QI,J as Cd,Jn as fy,Jr as rm,Jt as Sd,N as c,Ni as zi,Nn as bd,Nt as Ob,O as it,Oi as ye$1,On as af,Or as na,Ot as MW,Pi as l,Pr as oS,Pt as P,Q as Dy,Rr as pU,Si as xn,Sn as _d,Sr as mI,T as Ut,Ti as yS,Tn as _y,Tt as Lh,Un as fI,Vn as ct$1,Vt as Rb,W as At,X as Dc,Xn as gS,Xr as sD,Yn as gI,Yt as Se$1,Zr as sy,Zt as Td,_ as Fn,_r as ky,ai as uI,at as Ee$1,cn as Xr,cr as hy,d as m,dr as ir,er as ge$1,fi as vW,fn as Yr,ft as Ge$1,gi as wI,gt as Id,h as $$1,hi as vy,hr as jy,i as ie$1,ii as uD,it as Ed,j as xe,ji as yy,jn as bI,l as D,lr as iD,lt as F,mr as jo,n as Pt,nn as W,nr as hU,o as ee$1,pr as jh,q as By,qn as ft,s as re$1,st as En,t as K$1,ti as tn,tr as hI,vn as Zd,vt as J,w as Ue$1,wt as Kw,xn as _a,yi as we$1,yn as _,zt as Qw}from"./main-WZN4TECO.js";import{i as oi,n as Va,r as jn,t as Gt}from"./chunk-D9RB7oaJ.js";import"./chunk-D4dHm3b4.js";import"./chunk-DeWs-uJ3.js";import{C as ti,g as je$1,i as Ko,n as Ci,p as Yo}from"./chunk-F8lRawUP.js";import{_ as qi$1,h as nn,i as Ki$1,n as Gr}from"./chunk-Idqv3LII.js";import{i as ee$2,n as Ge$2,r as Wt,t as Ce$1}from"./chunk-BiYZQOBH.js";import{n as S,t as I}from"./chunk-Dfr1U3wP.js";var k;(function(e){e[e.GoHome=0]=`GoHome`,e[e.GoToNextItem=1]=`GoToNextItem`,e[e.MarkIt=2]=`MarkIt`,e[e.ShowMenu=3]=`ShowMenu`,e[e.Sync=4]=`Sync`})(k||(k={}));var Ki=[{command:k.GoHome,keys:[`Home`]},{command:k.ShowMenu,keys:[`0`,`Escape`]},{command:k.GoToNextItem,keys:[`n`]},{command:k.MarkIt,keys:[`1`]},{command:k.Sync,keys:[`5`]}];var me=new RegExp(`^(?!\\p{Script=Latin})[\\p{Lu}\\p{Ll}\\p{Lo}]$`,`u`);var re=/^Key([A-Z])$/;function Qi(e){if(e.ctrlKey||e.altKey||e.metaKey)return null;let s=ce(e).toLowerCase();return Ki.find(({keys:i})=>i.some(n=>n.toLowerCase()===s))?.command??null}function ce({key:e,code:s}){let t=re.exec(s)?.[1].toLowerCase();return t&&me.test(e)?t:e}var qi=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=Ne$1({type:e});static ɵinj=we$1({imports:[af]})}return e})();var he=new _(`ListOption`);var pe=(()=>{class e{_elementRef=p(J);static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,selectors:[[``,`matListItemTitle`,``]],hostAttrs:[1,`mat-mdc-list-item-title`,`mdc-list-item__primary-text`]})}return e})();var ge=(()=>{class e{_elementRef=p(J);static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,selectors:[[``,`matListItemLine`,``]],hostAttrs:[1,`mat-mdc-list-item-line`,`mdc-list-item__secondary-text`]})}return e})();var _e=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,selectors:[[``,`matListItemMeta`,``]],hostAttrs:[1,`mat-mdc-list-item-meta`,`mdc-list-item__end`]})}return e})();var Gi=(()=>{class e{_listOption=p(he,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()===`after`}static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,hostVars:4,hostBindings:function(i,n){i&2&&Sd(`mdc-list-item__start`,n._isAlignedAtStart())(`mdc-list-item__end`,!n._isAlignedAtStart())}})}return e})();var be=(()=>{class e extends Gi{static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵdir=ge$1({type:e,selectors:[[``,`matListItemAvatar`,``]],hostAttrs:[1,`mat-mdc-list-item-avatar`],features:[cr]})}return e})();var kt=(()=>{class e extends Gi{static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵdir=ge$1({type:e,selectors:[[``,`matListItemIcon`,``]],hostAttrs:[1,`mat-mdc-list-item-icon`],features:[cr]})}return e})();var ue=new _(`MAT_LIST_CONFIG`);var wt=(()=>{class e{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=vW(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(vW(t))}_disabled=Ge$1(!1);_defaultOptions=p(ue,{optional:!0});static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,hostVars:1,hostBindings:function(i,n){i&2&&_d(`aria-disabled`,n.disabled)},inputs:{disableRipple:`disableRipple`,disabled:`disabled`}})}return e})();var ve=(()=>{class e{_elementRef=p(J);_ngZone=p(F);_listBase=p(wt,{optional:!0});_platform=p(Se$1);_hostElement;_isButtonElement;_noopAnimations=MW();_avatars;_icons;set lines(t){this._explicitLines=Zd(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=vW(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(vW(t))}_disabled=Ge$1(!1);_subscriptions=new q;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){p(En).load(Ut);let t=p(it,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()===`button`,this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute(`type`)&&this._hostElement.setAttribute(`type`,`button`)}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add(`mat-mdc-list-item-interactive`),this._rippleRenderer=new $$1(this,this._ngZone,this._hostElement,this._platform,p(W)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(sD(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),n=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle(`mat-mdc-list-item-single-line`,i<=1),this._hostElement.classList.toggle(`mdc-list-item--with-one-line`,i<=1),this._hostElement.classList.toggle(`mdc-list-item--with-two-lines`,i===2),this._hostElement.classList.toggle(`mdc-list-item--with-three-lines`,i===3),this._hasUnscopedTextContent){let a=this._titles.length===0&&i===1;n.classList.toggle(`mdc-list-item__primary-text`,a),n.classList.toggle(`mdc-list-item__secondary-text`,!a)}else n.classList.remove(`mdc-list-item__primary-text`),n.classList.remove(`mdc-list-item__secondary-text`)}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static ɵfac=function(i){return new(i||e)};static ɵdir=ge$1({type:e,contentQueries:function(i,n,a){if(i&1&&vy(a,be,4)(a,kt,4),i&2){let d;_y(d=Dy())&&(n._avatars=d),_y(d=Dy())&&(n._icons=d)}},hostVars:4,hostBindings:function(i,n){i&2&&(_d(`aria-disabled`,n.disabled)(`disabled`,n._isButtonElement&&n.disabled||null),Sd(`mdc-list-item--disabled`,n.disabled))},inputs:{lines:`lines`,disableRipple:`disableRipple`,disabled:`disabled`}})}return e})();var Xi=(()=>{class e extends ve{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=vW(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName===`A`&&this._activated?`page`:null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵcmp=(function(){let t=[`unscopedContent`],i=[`text`],n=[[[``,`matListItemAvatar`,``],[``,`matListItemIcon`,``]],[[``,`matListItemTitle`,``]],[[``,`matListItemLine`,``]],`*`,[[``,`matListItemMeta`,``]],[[`mat-divider`]]];return Xr({type:e,selectors:[[`mat-list-item`],[`a`,`mat-list-item`,``],[`button`,`mat-list-item`,``]],contentQueries:function(b,g,N){if(b&1&&vy(N,ge,5)(N,pe,5)(N,_e,5),b&2){let D;_y(D=Dy())&&(g._lines=D),_y(D=Dy())&&(g._titles=D),_y(D=Dy())&&(g._meta=D)}},viewQuery:function(b,g){if(b&1&&Cd(t,5)(i,5),b&2){let N;_y(N=Dy())&&(g._unscopedContent=N.first),_y(N=Dy())&&(g._itemText=N.first)}},hostAttrs:[1,`mat-mdc-list-item`,`mdc-list-item`],hostVars:13,hostBindings:function(b,g){b&2&&(_d(`aria-current`,g._getAriaCurrent()),Sd(`mdc-list-item--activated`,g.activated)(`mdc-list-item--with-leading-avatar`,g._avatars.length!==0)(`mdc-list-item--with-leading-icon`,g._icons.length!==0)(`mdc-list-item--with-trailing-meta`,g._meta.length!==0)(`mat-mdc-list-item-both-leading-and-trailing`,g._hasBothLeadingAndTrailing())(`_mat-animation-noopable`,g._noopAnimations))},inputs:{activated:`activated`},exportAs:[`matListItem`],features:[cr],ngContentSelectors:[`[matListItemAvatar],[matListItemIcon]`,`[matListItemTitle]`,`[matListItemLine]`,`*`,`[matListItemMeta]`,`mat-divider`],decls:10,vars:0,consts:[[`unscopedContent`,``],[1,`mdc-list-item__content`],[1,`mat-mdc-list-item-unscoped-content`,3,`cdkObserveContent`],[1,`mat-focus-indicator`]],template:function(b,g){b&1&&(my(n),yy(0),na(1,`span`,1),yy(2,1),yy(3,2),na(4,`span`,2,0),hy(`cdkObserveContent`,function(){return g._updateItemLines(!0)}),yy(6,3),Ed()(),yy(7,4),yy(8,5),ay(9,`div`,3))},dependencies:[E8],encapsulation:2})})()}return e})();var Yi=(()=>{class e extends wt{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵcmp=(function(){return Xr({type:e,selectors:[[`mat-nav-list`]],hostAttrs:[`role`,`navigation`,1,`mat-mdc-nav-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matNavList`],features:[_a([{provide:wt,useExisting:e}]),cr],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,a){n&1&&(my(),yy(0))},styles:[`.mdc-list {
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
`],encapsulation:2})})()}return e})();var Zi=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=Ne$1({type:e});static ɵinj=we$1({imports:[af,qi]})}return e})();var Ji=(()=>{class e{constructor(){this.messages=We$1,this.text=hU.required(),this.onlineTranslationService=p(Na),this.url=gS(()=>this.onlineTranslationService.computeUrl(this.text()))}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Xr({type:e,selectors:[[`app-online-translation-link`]],inputs:{text:[1,`text`]},decls:3,vars:3,consts:[[`target`,`_blank`,`rel`,`noopener noreferrer`,3,`title`,`href`],[`inline`,``]],template:function(i,n){i&1&&(na(0,`a`,0)(1,`mat-icon`,1),QI(2,`translate`),Ed()()),i&2&&(sy(`title`,n.messages().book.translateOnline)(`href`,n.url(),$g),_d(`aria-label`,n.messages().book.translateOnline))},dependencies:[Ce$1,Wt],styles:[`a[_ngcontent-%COMP%]{padding:4px 10px;color:inherit;text-decoration:none;-webkit-user-select:none;user-select:none}mat-icon[_ngcontent-%COMP%]{vertical-align:text-bottom}`]})}}return e})();function K(e,s){let t=0,i=e;for(;t<i;){let n=Math.floor((t+i)/2);s(n)?i=n:t=n+1}return t}var we=2e3;function te(e){return document.fonts?ft(document.fonts.load(`16px ${e}`,`aя`)).pipe(uD({first:we,with:()=>tn(void 0)}),Dc(()=>tn(void 0)),ne$1(()=>{})):tn(void 0)}function ke(e,s){if(e&1&&bd(0,`img`,0),e&2){let t=s.$implicit;fy(`src`,t.content)(`alt`,t.name),_d(`title`,t.name||null)(`width`,t.width)(`height`,t.height)}}var ie=(()=>{class e{constructor(){this.images=hU.required()}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Xr({type:e,selectors:[[`app-book-images`]],inputs:{images:[1,`images`]},decls:2,vars:0,consts:[[3,`src`,`alt`]],template:function(i,n){i&1&&gI(0,ke,1,5,`img`,0,hI),i&2&&mI(n.images())},styles:[`[_nghost-%COMP%]{display:block;margin:4px;padding:var(--%NS%padding-small)}img[_ngcontent-%COMP%]{display:block;max-width:100%;height:auto;background:var(--%NS%image-background-color)}img[_ngcontent-%COMP%] + img[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-main)}`]})}}return e})();var ye=`(empty paragraph)`;function ee(e,s,t){let i=[],n=[];return e.forEach(a=>i.push({id:a.id,type:`header`,title:a.text})),s.forEach(a=>{let d=t[a];if(!d)return;let b=d.text.find(g=>g.trim())??ye;i.push({id:a,type:`mark`,title:b})}),i.sort((a,d)=>a.id>d.id||a.id===d.id&&a.type===`header`?1:-1),i.forEach((a,d)=>{let b=i[d+1];(a.type!==`header`||b?.type!==`header`)&&(d!==i.length-1||a.type!==`header`)&&n.push(a)}),n}function ct(e){return[...new Set(e)].sort((s,t)=>s-t)}var ne=`persistent-storage-request-time`;var Se=6048e5;var ae=(()=>{class e{constructor(){this.localStorageService=p(c)}async request(){try{if(!navigator.storage?.persist||this.isRequestedRecently()||await navigator.storage.persisted())return;this.localStorageService.setString(ne,String(Date.now())),await navigator.storage.persist()}catch(t){console.error(`Persistent storage is not available:`,t)}}isRequestedRecently(){let t=Number(this.localStorageService.getString(ne));return Date.now()-t<Se}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵprov=P({token:e,factory:e.ɵfac,providedIn:`root`})}}return e})();var dt=40;var Ce=2e3;var se=(()=>{class e{constructor(){this.bookId=gS(()=>this.book()?.id||null),this.title=gS(()=>this.book()?.title||``),this.language=gS(()=>this.book()?.language||``),this.translationLanguage=gS(()=>this.book()?.translationLanguage||``),this.translation=gS(()=>this.book()?.translation||{}),this.headers=gS(()=>this.book()?.headers||[]),this.markedItems=yS(()=>this.book()?.markedItems||[]),this.allContentLength=gS(()=>this.allBookContent().length),this.headersMap=gS(()=>{let t=/* @__PURE__ */ new Map;return this.headers().forEach(i=>t.set(i.id,i)),t}),this.imagesMap=gS(()=>{let t=/* @__PURE__ */ new Map;return this.book()?.images.forEach(({id:i,images:n})=>t.set(i,[...t.get(i)??[],...n])),t}),this.markedItemsSet=gS(()=>{let t=/* @__PURE__ */ new Set;return this.markedItems().forEach(i=>t.add(i)),t}),this.marksForMenu=gS(()=>ee(this.headers(),this.markedItems(),this.allBookContent())),this.nextHeader=gS(()=>this.headers().find(t=>t.id>this.currentParagraphId())?.id||0),this.book=Ge$1(null),this.allBookContent=gS(()=>this.book()?.content||[]),this.openingErrorInner=Ge$1(``),this.openingError=this.openingErrorInner.asReadonly(),this.currentBookContentInner=Ge$1([]),this.currentBookContent=this.currentBookContentInner.asReadonly(),this.isEndRendered=gS(()=>(this.currentBookContent().at(-1)?.id??-1)===this.allContentLength()-1),this.currentParagraphIdInner=Ge$1(0),this.currentParagraphId=this.currentParagraphIdInner.asReadonly(),this.rebuildParagraphIdInner=Ge$1(0,{equal:()=>!1}),this.rebuildParagraphId=this.rebuildParagraphIdInner.asReadonly(),this.placeToOpenInner=Ge$1(null),this.placeToOpen=this.placeToOpenInner.asReadonly(),this.savedPosition=null,this.positionRetryTimestamp=null,this.lastMarksUpdateId=0,this.bookDBService=p(Ue$1),this.titleService=p(m),this.noticeService=p(ee$1),this.loader=p(re$1),this.syncPositionServiceUrlService=p(_n),this.persistentStorageService=p(ae),this.lengthOfNewContentChunk=20,this.bookClosed$=new R,jo(()=>{let t=this.currentParagraphId(),i=this.allBookContent().length;if(!t||!i){this.loader.setProgressValue(0);return}this.loader.setProgressValue(Math.round(t*100/i))})}setBook(t){this.closeBook(),iD({title:this.bookDBService.getTitle$(t).pipe(At(1)),content:this.bookDBService.getContent$(t).pipe(At(1)),translation:this.bookDBService.getTranslation$(t).pipe(At(1)),headers:this.bookDBService.getHeaders$(t).pipe(At(1)),markedItems:this.bookDBService.getMarkedItems$(t).pipe(At(1)),images:this.bookDBService.getImages$(t).pipe(At(1))}).pipe(At(1),xn(this.bookClosed$)).subscribe({next:({title:i,content:n,translation:a,headers:d,markedItems:b,images:g})=>{if(!i||!n){this.resetBook(),this.openingErrorInner.set(We$1().common.bookIsNotInLibrary);return}this.book.set({id:t,title:i.title,language:i.language,translationLanguage:i.translationLanguage,content:n.content,translation:a?.translation||{},headers:[...d?.headers||[]].sort((D,le)=>D.id-le.id),markedItems:ct(b?.markedItems||[]),images:g?.images||[]});let N=this.computeSavedParagraphId(i.currentContentItemId);this.openPlace(N,this.computeSavedPlace(i.readingPlace,N)),this.titleService.set(this.title()+` (`+this.allBookContent().length+`)`),this.persistentStorageService.request()},error:()=>{console.error(`setBook error`),this.resetBook(),this.openingErrorInner.set(We$1().common.bookCannotBeOpened)}})}destroy(){this.resetBook()}setCurrentParagraphIdWithoutRebuild(t){this.currentParagraphIdInner.set(t),this.saveCurrentPosition()}setReadingPlace(t){this.readingPlace=t}computeSavedParagraphId(t){let i=this.allContentLength()-1;return Number.isInteger(t)?Math.max(Math.min(t,i),0):0}computeSavedPlace(t,i){return!!t&&Math.abs(t.paragraphId-i)<dt?t:null}removeAllMarksExceptLastTwo(){this.markedItems().length&&this.updateMarkedItems(t=>t.slice(-2))}removeAllMarks(){this.updateMarkedItems(()=>[])}updateMarkedItems(t){let i=this.bookId();if(!i)return;let n=++this.lastMarksUpdateId;this.markedItems.update(t),this.loader.topOn(),this.bookDBService.updateMarkedItems$(i,a=>t(ct(a))).pipe(At(1)).subscribe({next:a=>{this.loader.topOff(),a&&n===this.lastMarksUpdateId&&this.bookId()===i&&this.markedItems.set(a)},error:a=>{this.loader.topOff(),console.error(a),this.noticeService.error(We$1().book.bookmarksAreNotSaved)}})}findAndGo(t){let i=this.normalizeForSearch(t).trim();if(!i)return!1;let n=this.allBookContent().findIndex(({id:a,text:d})=>a>this.currentParagraphId()&&this.normalizeForSearch(d.join(` `)).includes(i));return n===-1?!1:(this.setCurrentParagraphIdAndRebuildCurrentContent(n),!0)}normalizeForSearch(t){return jn(V(t)).toLowerCase()}setCurrentParagraphIdAndRebuildCurrentContent(t){this.openPlace(t,null)}openPlace(t,i){if(t<0||t>this.allBookContent().length-1)return;this.currentParagraphIdInner.set(t),this.placeToOpenInner.set(i),this.readingPlace=i??void 0,this.rebuildParagraphIdInner.set(t),this.saveCurrentPosition();let n=t>dt?t-dt:0;this.currentBookContentInner.set(this.allBookContent().slice(n,t+dt))}resetBook(){this.closeBook(),this.titleService.reset()}closeBook(){this.bookClosed$.next(),this.book.set(null),this.openingErrorInner.set(``),this.currentParagraphIdInner.set(0),this.placeToOpenInner.set(null),this.readingPlace=void 0,this.savedPosition=null,this.positionRetryTimestamp=null,this.rebuildParagraphIdInner.set(0),this.currentBookContentInner.set([])}markCurrentItem(){this.setItemMarked(this.currentParagraphId()),this.syncBookPosition()}setItemMarked(t){let i=this.markedItemsSet().has(t);this.updateMarkedItems(n=>i?n.filter(a=>a!==t):ct([...n,t]))}addItemAtStart(){let t=this.currentBookContent(),i=t[0]?.id;if(!i)return;let n=i>this.lengthOfNewContentChunk?i-this.lengthOfNewContentChunk:0;this.currentBookContentInner.set([...this.allBookContent().slice(n,i),...t])}addItemToEnd(){if(this.isEndRendered())return;let t=this.currentBookContent(),i=(t.at(-1)?.id??-1)+1;this.currentBookContentInner.set([...t,...this.allBookContent().slice(i,i+this.lengthOfNewContentChunk)])}saveCurrentPosition(){let t=this.bookId();if(!t||!this.allContentLength()||this.isPositionSaved())return;let i={currentContentItemId:this.currentParagraphId(),readingPlace:this.readingPlace};this.savedPosition=i,this.positionRetryTimestamp=null,this.bookDBService.updatePosition$(t,m$1(l({},i),{lastOpenedTime:Date.now()})).pipe(At(1)).subscribe({next:()=>{},error:n=>{console.error(`Error saving current position:`,n),this.savedPosition===i&&(this.positionRetryTimestamp=Date.now()+Ce)}})}isPositionSaved(){if(this.positionRetryTimestamp!==null&&Date.now()>=this.positionRetryTimestamp)return!1;let t=this.savedPosition?.readingPlace;return this.savedPosition?.currentContentItemId===this.currentParagraphId()&&t?.paragraphId===this.readingPlace?.paragraphId&&t?.elementIndex===this.readingPlace?.elementIndex&&t?.hiddenPart===this.readingPlace?.hiddenPart}syncBookPosition(){let t=this.bookId();if(!t||!this.syncPositionServiceUrlService.isOn())return;let i=this.currentParagraphId();this.syncPositionServiceUrlService.getBookPosition(t,i).pipe(At(1),xn(this.bookClosed$)).subscribe({next:n=>{let a=this.parseReceivedPosition(n);if(a===null){console.error(`Invalid position received:`,n),this.noticeService.error(We$1().book.syncFailed);return}this.noticeService.show(We$1().book.syncedPosition(a)),!(a<=Math.max(i,this.currentParagraphId()))&&this.setCurrentParagraphIdAndRebuildCurrentContent(a)},error:n=>{this.noticeService.error(We$1().book.syncFailed),console.error(`Error getting book position:`,n)}})}parseReceivedPosition(t){let i=String(t?.blockId),n=/^\d+$/.test(i)?Number(i):null;return n!==null&&n<this.allContentLength()?n:null}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵprov=P({token:e,factory:e.ɵfac,providedIn:`root`})}}return e})();var Ne=150;var yt=1;var ht=`img, .item-header, .original, .empty-paragraph`;var pt=class{constructor(s,t,i){this.scrollContainer=s,this.paragraphsContainer=t,this.hasNewWidth=i,this.anchor=null,this.readingPlace=null,this.lastScrollTimestamp=0,this.resizeObserver=new ResizeObserver(()=>this.restorePosition()),this.handleScroll=()=>this.rememberScrolledPosition(),this.isScrollAnchoringOn=getComputedStyle(s).getPropertyValue(`overflow-anchor`)===`auto`,this.rememberPosition(),this.resizeObserver.observe(t),s.addEventListener(`scroll`,this.handleScroll,{passive:!0})}destroy(){this.resizeObserver.disconnect(),this.scrollContainer.removeEventListener(`scroll`,this.handleScroll)}canAddTextAbove(){return this.isScrollAnchoringOn||!this.isScrolling()}isScrolling(){return Date.now()-this.lastScrollTimestamp<=Ne}getReadingPlace(){return this.readingPlace}scrollToReadingPlace({paragraphId:s,elementIndex:t,hiddenPart:i}){let a=this.paragraphsContainer.querySelector(`.item-block[id="${s}"]`)?.parentElement?.querySelectorAll(ht)[t];if(!a)return!1;let d=s===0&&t===0&&i===0,b=a.closest(`.item-block, app-book-images`),g=i===0&&b?.querySelector(ht)===a?b:a;return this.scrollContainer.scrollTop=d?0:Math.round(this.getOffset(g)+i*g.getBoundingClientRect().height),this.rememberPosition(),!0}rememberPosition(){let s=this.findElementAtTop();this.anchor=s&&{element:s,offset:this.getOffset(s),scrollTop:this.scrollContainer.scrollTop},this.readingPlace=this.isAtStartOfBook()?{paragraphId:0,elementIndex:0,hiddenPart:0}:this.computeReadingPlace(s)}isWaitingForRestoring(){return this.hasNewWidth()||Math.abs(this.getShift())<yt?!1:(this.resizeObserver.unobserve(this.paragraphsContainer),this.resizeObserver.observe(this.paragraphsContainer),!0)}rememberScrolledPosition(){this.scrollContainer.scrollTop!==this.anchor?.scrollTop&&(this.lastScrollTimestamp=Date.now(),!this.hasNewWidth()&&!this.isWaitingForRestoring()&&this.rememberPosition())}restorePosition(){if(this.hasNewWidth())return;let s=this.getShift();if(this.anchor&&Math.abs(s)>=yt){let t=this.scrollContainer.scrollTop-this.anchor.scrollTop;Math.abs(t-s)<Math.abs(t)||(this.scrollContainer.scrollTop+=s)}this.rememberPosition()}getShift(){return this.anchor?.element.isConnected?this.getOffset(this.anchor.element)-this.anchor.offset:0}getOffset(s){return s.getBoundingClientRect().top-this.scrollContainer.getBoundingClientRect().top+this.scrollContainer.scrollTop}computeReadingPlace(s){let t=s?.closest(`.item-block, app-book-images`)?.parentElement,i=t?.querySelector(`.item-block`);if(!s||!t||!i)return null;let{top:n,height:a}=s.getBoundingClientRect(),d=this.scrollContainer.getBoundingClientRect().top-n;return{paragraphId:+i.id,elementIndex:[...t.querySelectorAll(ht)].indexOf(s),hiddenPart:a?Math.min(Math.max(d/a,0),1):0}}isAtStartOfBook(){return this.scrollContainer.scrollTop<=0&&this.paragraphsContainer.children[0]?.querySelector(`.item-block`)?.id===`0`}findElementAtTop(){if(this.isAtStartOfBook())return null;let s=this.scrollContainer.getBoundingClientRect().top+yt,t=n=>n[K(n.length,a=>n[a].getBoundingClientRect().bottom>s)],i=t(this.paragraphsContainer.children);return i?t(i.querySelectorAll(ht))??i:null}};var Me=[`goToInput`];var Ie=[`scrollContainer`];var Pe=[`paragraphsContainer`];var oe=(e,s)=>s.id;var Oe=(e,s)=>s+e;var Te=(e,s)=>s.type+s.id;function Le(e,s){if(e&1){let t=bI();na(0,`button`,7),hy(`click`,function(){Lh(t);let n=wI(2);return jh(n.runCommand(n.CommandsEnum.Sync))}),na(1,`mat-icon`),QI(2,`sync`),Ed()()}if(e&2){let t=wI(2);sy(`matTooltip`,t.messages().book.syncHint),_d(`aria-label`,t.messages().book.sync)}}function ze(e,s){e&1&&ay(0,`app-book-images`,22),e&2&&sy(`images`,s)}function Ae(e,s){if(e&1&&(na(0,`div`,24),QI(1),Ed()),e&2){let t=wI().$implicit,i=wI(2);rm(),Td(` `,i.headersMap2().get(t.id)?.text,` `)}}function De(e,s){e&1&&(na(0,`span`,27),QI(1,` ' `),Ed())}function Be(e,s){if(e&1&&QI(0),e&2){wI(2);let t=oS(0),i=wI(3);Td(` `,i.translation()[t],` `)}}function Ee(e,s){if(e&1&&ay(0,`app-online-translation-link`,30),e&2){let t=wI(2).$implicit;sy(`text`,t)}}function Re(e,s){if(e&1&&(na(0,`span`,29),uI(1,Be,1,1)(2,Ee,1,1,`app-online-translation-link`,30),Ed()),e&2){let t=wI().$implicit,i=oS(0),n=wI(3),a=!!n.translation()[i]?.trim();_d(`lang`,a?n.bookViewService.translationLanguage():``),rm(),fI(a?1:n.onlineTranslationService.isOn()&&t.trim()?2:-1)}}function Fe(e,s){if(e&1){let t=bI();By(0),na(1,`span`,28),hy(`click`,function(){Lh(t);let n=oS(0),a=wI(3);return jh(a.clickOnOriginalText(n))})(`dblclick`,function(){Lh(t);let n=wI(3);return jh(n.originalDbClick())}),QI(2),Ed(),uI(3,Re,3,2,`span`,29)}if(e&2){let t=s.$implicit,i=s.$index,n=wI().$implicit,a=wI(2),d=rS(a.computeTranslationId(n.id,i));rm(2),Td(` `,t,` `),rm(),fI(a.showTranslation()||a.translationIsOn()[d]?3:-1)}}function Ve(e,s){e&1&&ay(0,`app-book-images`,22),e&2&&sy(`images`,s)}function je(e,s){if(e&1){let t=bI();na(0,`div`,16),uI(1,ze,1,1,`app-book-images`,22),na(2,`div`,23),hy(`focus`,function(n){Lh(t);let a=wI(2);return jh(a.itemOnFocus(n))}),uI(3,Ae,2,1,`div`,24),na(4,`div`,25)(5,`div`,26),uI(6,De,2,0,`span`,27),gI(7,Fe,4,3,null,null,Oe),Ed()()(),uI(9,Ve,1,1,`app-book-images`,22),Ed()}if(e&2){let t,i,n=s.$implicit,a=wI(2);rm(),fI((t=a.imagesMap().get(n.id))?1:-1,t),rm(),Sd(`is-marked`,a.markedItemsSet().has(n.id))(`is-current`,n.id===a.currentParagraphId()),_d(`id`,n.id),rm(),fI(a.headersMap2().has(n.id)?3:-1),rm(3),fI(n.text.length?-1:6),rm(),mI(n.text),rm(2),fI((i=n.id===a.bookViewService.allContentLength()-1&&a.imagesAtEnd())?9:-1,i)}}function He(e,s){if(e&1){let t=bI();na(0,`button`,44),hy(`click`,function(){Lh(t);let n=wI(4);return jh(n.removeAllMarksExceptLastTwo())}),QI(1),Ed()}if(e&2){let t=wI(4);rm(),Td(` `,t.messages().book.removeAllExceptLastTwo,` `)}}function We(e,s){if(e&1){let t=bI();na(0,`div`,39)(1,`button`,44),hy(`click`,function(){Lh(t);let n=wI(3);return jh(n.removeAllMarks())}),QI(2),Ed(),uI(3,He,2,1,`button`,45),Ed()}if(e&2){let t=wI(3);rm(2),Td(` `,t.messages().book.removeAll,` `),rm(),fI(t.currentMarkedItems().length>2?3:-1)}}function $e(e,s){if(e&1){let t=bI();na(0,`button`,46),hy(`click`,function(){let n=Lh(t).$implicit,a=wI(3);return jh(a.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(n.id))}),na(1,`span`,47),QI(2),Ed(),QI(3),Ed()}if(e&2){let t=s.$implicit,i=wI(3);Sd(`header-item`,t.type===`header`),rm(2),ky(t.id),rm(),Td(` `,t.title.slice(0,i.lengthOfItemTitle),` `)}}function Ue(e,s){if(e&1){let t=bI();na(0,`button`,46),hy(`click`,function(){let n=Lh(t).$implicit,a=wI(3);return jh(a.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(n.id))}),na(1,`span`,47),QI(2),Ed(),QI(3),Ed()}if(e&2){let t=s.$implicit;rm(2),ky(t.id),rm(),Td(` `,t.text,` `)}}function Ke(e,s){if(e&1){let t=bI();na(0,`div`,20)(1,`div`,31)(2,`div`,32)(3,`a`,6)(4,`mat-icon`),QI(5,`home`),Ed()(),na(6,`button`,7),hy(`click`,function(){Lh(t);let n=wI(2);return jh(n.themeService.toggleMode())}),na(7,`mat-icon`),QI(8),Ed()(),na(9,`mat-form-field`,33)(10,`mat-label`),QI(11),Ed(),na(12,`input`,34,2),Kw(),jy(`ngModelChange`,function(n){Lh(t);let a=wI(2);return nS(a.idOrPattern,n)||(a.idOrPattern=n),jh(n)}),hy(`keyup.enter`,function(){Lh(t);let n=wI(2);return jh(n.goToFromInput())})(`keydown.escape`,function(n){Lh(t);let a=wI(2);return n.stopPropagation(),jh(a.closeMenu())})(`keyup`,function(n){return n.stopPropagation()})(`keydown`,function(n){return n.stopPropagation()}),Ed(),na(14,`button`,35),hy(`click`,function(){Lh(t);let n=wI(2);return jh(n.goToFromInput())}),na(15,`mat-icon`),QI(16,`arrow_forward`),Ed()()(),na(17,`button`,36),hy(`click`,function(){Lh(t);let n=wI(2);return jh(n.closeMenu())}),na(18,`mat-icon`),QI(19,`close`),Ed()()(),na(20,`mat-tab-group`,37)(21,`mat-tab`,38),uI(22,We,4,2,`div`,39),na(23,`mat-nav-list`,40),gI(24,$e,4,4,`button`,41,Te),Ed()(),na(26,`mat-tab`,38)(27,`mat-nav-list`,42),gI(28,Ue,4,2,`button`,43,oe),Ed()()()()()}if(e&2){let t=wI(2);rm(3),sy(`matTooltip`,t.messages().common.goHome),_d(`aria-label`,t.messages().common.goHome),rm(3),sy(`matTooltip`,t.toggleThemeLabel()),_d(`aria-label`,t.toggleThemeLabel()),rm(2),ky(t.themeService.activeMode()===`dark`?`light_mode`:`dark_mode`),rm(3),ky(t.messages().book.numberOrText),rm(),Ly(`ngModel`,t.idOrPattern),Qw(),rm(2),sy(`disabled`,!t.idOrPattern()),_d(`aria-label`,t.messages().book.go),rm(3),sy(`matTooltip`,t.messages().common.close),_d(`aria-label`,t.messages().common.close),rm(4),sy(`label`,t.messages().book.bookmarks+` (`+t.currentMarkedItems().length+`)`),rm(),fI(t.currentMarkedItems().length?22:-1),rm(),_d(`aria-label`,t.messages().book.bookmarks),rm(),mI(t.marksForMenu()),rm(2),sy(`label`,t.messages().book.headers+` (`+t.currentHeaders().length+`)`),rm(),_d(`aria-label`,t.messages().book.headers),rm(),mI(t.currentHeaders())}}function Qe(e,s){if(e&1){let t=bI();na(0,`div`,21)(1,`div`,48)(2,`button`,49),hy(`click`,function(){Lh(t);let n=wI(2);return jh(n.closePopUpDictionary())}),QI(3),Ed()(),ay(4,`app-dictionary-widget`,19),na(5,`div`,50)(6,`button`,49),hy(`click`,function(){Lh(t);let n=wI(2);return jh(n.closePopUpDictionary())}),QI(7),Ed()()()}if(e&2){let t=wI(2);rm(3),Td(` `,t.messages().common.close,` `),rm(),sy(`term`,t.currentTerm())(`hideSearchBar`,!0),rm(3),Td(` `,t.messages().common.close,` `)}}function qe(e,s){if(e&1){let t=bI();na(0,`div`,5)(1,`a`,6)(2,`mat-icon`),QI(3,`home`),Ed()(),na(4,`button`,7),hy(`click`,function(){Lh(t);let n=wI();return jh(n.runCommand(n.CommandsEnum.MarkIt))}),na(5,`mat-icon`),QI(6,`star`),Ed()(),na(7,`button`,7),hy(`click`,function(){Lh(t);let n=wI();return jh(n.showTranslation.set(!n.showTranslation()))}),na(8,`mat-icon`),QI(9,`g_translate`),Ed()(),uI(10,Le,3,2,`button`,8),na(11,`button`,7),hy(`click`,function(){Lh(t);let n=wI();return jh(n.runCommand(n.CommandsEnum.ShowMenu))}),na(12,`mat-icon`),QI(13,`menu`),Ed()(),na(14,`div`,9)(15,`span`),QI(16),Ed(),na(17,`span`,10),QI(18),Ed()()(),na(19,`div`,11),ay(20,`div`,12),na(21,`div`,13,0)(23,`div`,14)(24,`h1`),QI(25),Ed()(),na(26,`div`,15,1),gI(28,je,10,9,`div`,16,oe),Ed(),na(30,`div`,17),QI(31),Ed()(),na(32,`div`,18),ay(33,`app-dictionary-widget`,19),Ed()(),uI(34,Ke,30,16,`div`,20),uI(35,Qe,8,4,`div`,21)}if(e&2){let t=wI();Id(`height`,t.toolsBlockHeightPx,`px`),rm(),sy(`matTooltip`,t.messages().book.goHomeHint),_d(`aria-label`,t.messages().common.goHome),rm(3),Sd(`accent-button`,t.markedItemsSet().has(t.currentParagraphId())),sy(`matTooltip`,t.messages().book.bookmarkHint),_d(`aria-label`,t.messages().book.bookmark)(`aria-pressed`,t.markedItemsSet().has(t.currentParagraphId())),rm(3),Sd(`accent-button`,t.showTranslation()),sy(`matTooltip`,t.messages().book.translation),_d(`aria-label`,t.messages().book.translation)(`aria-pressed`,t.showTranslation()),rm(3),fI(t.syncPositionServiceUrlService.isOn()?10:-1),rm(),sy(`matTooltip`,t.messages().book.menuHint),_d(`aria-label`,t.messages().book.menu),rm(5),Td(` `,t.currentParagraphId(),` `),rm(2),Py(` / `,t.nextHeader(),` / `,t.bookViewService.allContentLength()-1,` `),rm(7),ky(t.bookViewService.title()),rm(),_d(`lang`,t.bookViewService.language()),rm(2),mI(t.bookContent()),rm(3),ky(t.bookViewService.isEndRendered()?t.messages().book.theEnd:``),rm(),Id(`top`,t.toolsBlockHeightPx,`px`),rm(),sy(`term`,t.currentTerm())(`hideSearchBar`,!0),rm(),fI(t.showMenu()?34:-1),rm(),fI(t.showPopUpDictionary()?35:-1)}}function Ge(e,s){if(e&1&&(na(0,`div`,4)(1,`p`),QI(2),Ed(),na(3,`a`,51),QI(4),Ed()()),e&2){let t=wI();rm(2),ky(t.bookViewService.openingError()),rm(2),ky(t.messages().common.goHome)}}var ss=(()=>{class e{constructor(){this.messages=We$1,this.bookId=gS(()=>this.bookViewService.bookId()),this.translation=gS(()=>this.bookViewService.translation()),this.currentHeaders=gS(()=>this.bookViewService.headers()),this.currentMarkedItems=gS(()=>this.bookViewService.markedItems()),this.bookContent=gS(()=>this.bookViewService.currentBookContent()),this.headersMap2=gS(()=>this.bookViewService.headersMap()),this.imagesMap=gS(()=>this.bookViewService.imagesMap()),this.imagesAtEnd=gS(()=>this.imagesMap().get(this.bookViewService.allContentLength())),this.markedItemsSet=gS(()=>this.bookViewService.markedItemsSet()),this.marksForMenu=gS(()=>this.bookViewService.marksForMenu()),this.currentParagraphId=gS(()=>this.bookViewService.currentParagraphId()),this.nextHeader=gS(()=>this.bookViewService.nextHeader()),this.translationIsOn=Ge$1({}),this.showMenu=Ge$1(!1),this.idOrPattern=Ge$1(``),this.showTranslation=Ge$1(!1),this.currentTerm=Ge$1(``),this.showPopUpDictionary=Ge$1(!1),this.computeTranslationId=o,this.CommandsEnum=k,this.toolsBlockHeightPx=50,this.lengthOfItemTitle=300,this.bookViewService=p(se),this.customStylesService=p(va),this.themeService=p(D),this.onlineTranslationService=p(Na),this.syncPositionServiceUrlService=p(_n),this.toggleThemeLabel=gS(()=>this.themeService.activeMode()===`dark`?We$1().book.lightTheme:We$1().book.darkTheme),this.noticeService=p(ee$1),this.confirmService=p($),this.matDialog=p(tt),this.dictionaryService=p(oi),this.intersectionCheckerId=0,this.currentWidths=``,this.router=p(ie$1),this.activatedRoute=p(K$1),this.goToInputElementRef=pU(`goToInput`),this.scrollContainer=pU(`scrollContainer`),this.paragraphsContainer=pU(`paragraphsContainer`),this.dictionaryMobileMediaWidthPx=1e3,this.destroyRef=p(ye$1),this.rebuildTimestamp=0,this.injector=p(W),this.textPositionKeeper=null,jo(()=>{let t=this.bookViewService.rebuildParagraphId(),i=ct$1(this.bookViewService.placeToOpen);this.rebuildTimestamp=Date.now(),ir(()=>this.scrollAfterRebuild(t,i),{injector:this.injector})}),jo(t=>{let i=this.scrollContainer()?.nativeElement,n=this.paragraphsContainer()?.nativeElement;if(!i||!n)return;let a=new pt(i,n,()=>this.hasNewWidths());this.textPositionKeeper=a,t(()=>{a.destroy(),this.textPositionKeeper=null})})}ngOnInit(){this.activatedRoute.paramMap.pipe(zi(i=>te(this.getFontFamily()).pipe(ne$1(()=>i))),xe(this.destroyRef)).subscribe({next:i=>{let n=i.get(`id`);n&&this.bookViewService.setBook(n)}})}ngAfterViewInit(){this.currentWidths=this.getWidths(),this.subscribeToKeyBord(),this.intersectionCheckerId=window.setInterval(()=>{if(!(!this.rebuildTimestamp||Date.now()-this.rebuildTimestamp<500)&&!this.textPositionKeeper?.isWaitingForRestoring()){if(this.hasNewWidths()){this.restorePlaceAfterResizing();return}this.checkToAddBookContent(),this.updateReadingPlace(),this.setCurrentItemIdAfterScrolling(),this.textPositionKeeper?.isScrolling()||this.bookViewService.saveCurrentPosition()}},100)}ngOnDestroy(){this.updateReadingPlace(),this.bookViewService.saveCurrentPosition(),this.bookViewService.destroy(),document.onkeydown=null,clearInterval(this.intersectionCheckerId)}restorePlaceAfterResizing(){if(!this.hasNewWidths())return;let t=this.textPositionKeeper?.getReadingPlace();(!t||!this.textPositionKeeper?.scrollToReadingPlace(t))&&this.scrollToParagraph(this.currentParagraphId()),this.currentWidths=this.getWidths()}savePositionWhenPageIsHidden(){document.visibilityState===`hidden`&&(this.updateReadingPlace(),this.bookViewService.saveCurrentPosition())}updateReadingPlace(){let t=this.textPositionKeeper?.getReadingPlace();t&&this.bookViewService.setReadingPlace(t)}getFontFamily(){return this.customStylesService.customStyleMap()[`--font-family`]||getComputedStyle(document.body).getPropertyValue(`--font-family`)}clickOnOriginalText(t){this.setTranslationIsOn(t,!0),this.clickOnOriginalWord()}setTranslationIsOn(t,i){this.translationIsOn.update(n=>(n[t]=i,l({},n)))}itemOnFocus(t){let n=+t.target?.id;Number.isNaN(n)||this.bookViewService.setCurrentParagraphIdWithoutRebuild(n)}clickOnOriginalWord(){this.wordToDictionary(Gt())}goToFromInput(){let t=String(this.idOrPattern());if(!t.trim())return;let i=+t;if(!Number.isInteger(i)){this.bookViewService.findAndGo(t)||this.noticeService.error(We$1().book.textIsNotFound);return}let n=this.bookViewService.allContentLength()-1;if(i<0||i>n){this.noticeService.error(We$1().book.enterNumber(n));return}this.idOrPattern.set(``),this.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(i)}scrollAfterRebuild(t,i){if(!i||!this.textPositionKeeper?.scrollToReadingPlace(i)){this.scrollTo(t);return}document.getElementById(String(t))?.focus({preventScroll:!0}),this.currentWidths=this.getWidths()}scrollTo(t,i=!1){document.getElementById(String(t))?.focus({preventScroll:!0}),this.scrollToParagraph(t,i),this.currentWidths=this.getWidths(),this.showMenu.set(!1)}scrollToParagraph(t,i=!1){let n=document.getElementById(String(t));((i||t===0)&&this.imagesMap().has(t)?n?.parentElement:n)?.scrollIntoView({behavior:`instant`,block:`start`}),this.textPositionKeeper?.rememberPosition()}closeMenu(){this.showMenu.set(!1),this.returnFocusToText()}closePopUpDictionary(){this.showPopUpDictionary.set(!1),this.returnFocusToText()}returnFocusToText(){document.getElementById(String(this.currentParagraphId()))?.focus({preventScroll:!0})}removeAllMarks(){this.confirmRemoving(We$1().book.removeAllText,()=>this.bookViewService.removeAllMarks())}removeAllMarksExceptLastTwo(){this.confirmRemoving(We$1().book.removeAllExceptLastTwoText,()=>this.bookViewService.removeAllMarksExceptLastTwo())}confirmRemoving(t,i){this.confirmService.confirm$({title:We$1().book.removeBookmarksTitle,text:t,confirmLabel:We$1().book.remove}).pipe(Ee$1(Boolean),xe(this.destroyRef)).subscribe(i)}runCommand(t){if(t!==null&&!(!this.bookId()&&t!==k.GoHome)){if(this.showPopUpDictionary()&&t!==k.GoHome){t===k.ShowMenu&&this.closePopUpDictionary();return}switch(t){case k.Sync:this.bookViewService.syncBookPosition();break;case k.GoHome:this.router.navigate([`/`]).then();break;case k.MarkIt:this.bookViewService.markCurrentItem();break;case k.GoToNextItem:this.goToNextItem();break;case k.ShowMenu:this.onShowMenu()}}}originalDbClick(){this.dictionaryMobileMediaWidthPx>window.innerWidth&&this.showPopUpDictionary.set(!0)}subscribeToKeyBord(){document.onkeydown=t=>{if(this.matDialog.openDialogs.length||t.defaultPrevented)return;let i=Qi(t);this.runCommand(i)}}checkToAddBookContent(){let t=this.textPositionKeeper?.isScrollAnchoringOn?2e3:2e4,i=2e3,n=document.getElementById(`start-block`),a=document.getElementById(`end-block`),d=n?.getBoundingClientRect().bottom||0,b=a?.getBoundingClientRect().top||0,g=window.innerHeight;d+t>0&&this.textPositionKeeper?.canAddTextAbove()&&this.bookViewService.addItemAtStart(),b-g-i<0&&this.bookViewService.addItemToEnd()}setCurrentItemIdAfterScrolling(){if(this.showMenu())return;let t=this.findVisibleParagraphElement();t&&(this.bookViewService.setCurrentParagraphIdWithoutRebuild(+t.id),t.focus({preventScroll:!0}))}findVisibleParagraphElement(){let t=document.getElementById(String(this.currentParagraphId()))?.parentElement,i=this.paragraphsContainer()?.nativeElement.children;if(!t||!i)return null;let n;if(this.isBelowScreen(t))n=K(i.length,d=>this.isBelowScreen(i[d]))-1;else if(this.isAboveScreen(t))n=K(i.length,d=>i[d].getBoundingClientRect().bottom>50);else return null;let a=i[Math.min(Math.max(n,0),i.length-1)];return a===t?null:a.querySelector(`.item-block`)}isAboveScreen(t){return t.getBoundingClientRect().bottom<40}isBelowScreen(t){return t.getBoundingClientRect().top>window.innerHeight}onShowMenu(){if(this.showMenu()){this.closeMenu();return}this.showMenu.set(!0),setTimeout(()=>{this.goToInputElementRef()?.nativeElement.focus()},100)}goToNextItem(){this.scrollTo(this.currentParagraphId()+1,!0)}wordToDictionary(t){t===this.currentTerm()&&this.dictionaryService.setTerm(t),this.currentTerm.set(t)}getWidths(){let t=this.paragraphsContainer()?.nativeElement.clientWidth??0;return`${window.innerWidth}/${t}`}hasNewWidths(){return this.getWidths()!==this.currentWidths}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Xr({type:e,selectors:[[`app-book`]],viewQuery:function(i,n){i&1&&by(n.goToInputElementRef,Me,5)(n.scrollContainer,Ie,5)(n.paragraphsContainer,Pe,5),i&2&&SI(3)},hostBindings:function(i,n){i&1&&hy(`resize`,function(){return n.restorePlaceAfterResizing()},Rb)(`visibilitychange`,function(){return n.savePositionWhenPageIsHidden()},Ob)},decls:3,vars:3,consts:[[`scrollContainer`,``],[`paragraphsContainer`,``],[`goToInput`,``],[1,`component-content`],[`role`,`alert`,1,`opening-error`],[1,`tools-block`],[`mat-icon-button`,``,`routerLink`,`/`,1,`primary-button`,3,`matTooltip`],[`mat-icon-button`,``,1,`primary-button`,3,`click`,`matTooltip`],[`mat-icon-button`,``,1,`primary-button`,3,`matTooltip`],[1,`status`],[1,`hide-for-small-screen`],[1,`book-wrapper`],[1,`left-placeholder`],[`id`,`book`,1,`book`],[`id`,`start-block`],[1,`items`],[1,`paragraph-with-images`],[`id`,`end-block`],[1,`dictionary`],[3,`term`,`hideSearchBar`],[1,`popup-menu`],[1,`popup-menu`,`dictionary`],[3,`images`],[`tabindex`,`0`,1,`item-block`,3,`focus`],[1,`item-header`],[1,`item-content`],[1,`text`],[1,`empty-paragraph`],[1,`original`,3,`click`,`dblclick`],[1,`translation`],[3,`text`],[1,`menu-content`],[1,`menu-header`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`go-to-input`],[`matInput`,``,`autocomplete`,`off`,3,`ngModelChange`,`keyup.enter`,`keydown.escape`,`keyup`,`keydown`,`ngModel`],[`matSuffix`,``,`mat-icon-button`,``,1,`primary-button`,3,`click`,`disabled`],[`mat-icon-button`,``,1,`primary-button`,`close-menu-button`,3,`click`,`matTooltip`],[`mat-stretch-tabs`,`false`,`animationDuration`,`0ms`],[3,`label`],[1,`button-row`,`menu-actions`],[1,`bookmarks`,`wrapping-list`],[`mat-list-item`,``,3,`header-item`],[1,`headers`,`wrapping-list`],[`mat-list-item`,``],[`mat-button`,``,1,`warn-button`,3,`click`],[`mat-button`,``,1,`warn-button`],[`mat-list-item`,``,3,`click`],[`matListItemIcon`,``,1,`id-label`],[1,`top`],[`mat-stroked-button`,``,1,`close-button`,3,`click`],[1,`bottom`],[`mat-stroked-button`,``,`routerLink`,`/`]],template:function(i,n){i&1&&(na(0,`div`,3),uI(1,qe,36,29)(2,Ge,5,2,`div`,4),Ed()),i&2&&(BI(n.customStylesService.customStyleMap()),rm(),fI(n.bookId()?1:n.bookViewService.openingError()?2:-1))},dependencies:[mn,qe$1,dn,I,Fn,S,Ge$2,ee$2,Ce$1,Wt,Ko,Yo,ti,je$1,Ci,Zi,Yi,Xi,kt,Ki$1,nn,qi$1,Gr,Pt,ie,Va,Ji],styles:[`[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;padding:0;width:100vw;max-width:100vw;position:fixed;top:4px;left:0;height:calc(100vh - 4px);height:calc(100dvh - 4px);max-height:calc(100vh - 4px);max-height:calc(100dvh - 4px);box-sizing:border-box;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);background-repeat:repeat;font-family:var(--%NS%font-family);color:var(--%NS%font-color-main)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .tools-block[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;box-shadow:0 1px var(--%NS%mat-sys-outline)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]{flex:1;max-width:var(--%NS%max-book-width);min-width:min(var(--%NS%max-book-width),95vw);overflow:auto;padding:var(--%NS%padding-main)}@media(max-width:600px){[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]{padding:var(--%NS%padding-small)}}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%]{overflow-anchor:none}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%], [_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #end-block[_ngcontent-%COMP%]{display:flex;align-items:center}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], [_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #end-block[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{display:flex;justify-content:center;width:100%}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]{display:block;padding:0;margin:4px}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block.is-marked[_ngcontent-%COMP%]{border-left:2px solid var(--%NS%color-primary)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block.is-current[_ngcontent-%COMP%]{outline:solid var(--%NS%color-accent) 2px;outline-offset:2px}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-header[_ngcontent-%COMP%]{padding:var(--%NS%padding-small);font-size:var(--%NS%font-size-original-text);text-align:center;color:var(--%NS%font-color-accent);background:var(--%NS%background-color-accent)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]{flex:1;display:block;padding:var(--%NS%padding-small)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]   .original[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-original-text)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]   .translation[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-translation-text);color:var(--%NS%font-color-translation)}[_nghost-%COMP%]   .popup-menu[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:10;box-sizing:border-box;padding:var(--%NS%padding-main);overflow:auto;background:var(--%NS%mat-sys-background)}[_nghost-%COMP%]   .menu-content[_ngcontent-%COMP%]{max-width:800px;margin:0 auto}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]{display:flex;align-items:center;margin-bottom:var(--%NS%padding-small)}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], [_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:none}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   .go-to-input[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0 var(--%NS%padding-small)}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   .close-menu-button[_ngcontent-%COMP%]{margin-left:auto}[_nghost-%COMP%]   .menu-actions[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}[_nghost-%COMP%]   .bookmarks[_ngcontent-%COMP%]{--%NS%list-item-lines: 2}[_nghost-%COMP%]   .header-item[_ngcontent-%COMP%]{--%NS%mat-list-list-item-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-hover-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-focus-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-label-text-weight: 500}[_nghost-%COMP%]   .menu-content[_ngcontent-%COMP%]   .id-label[_ngcontent-%COMP%]{width:auto;min-width:40px;height:auto;text-align:end;font:var(--%NS%mat-sys-label-large);color:var(--%NS%color-accent)}[_nghost-%COMP%]   .original[_ngcontent-%COMP%], [_nghost-%COMP%]   .translation[_ngcontent-%COMP%]{white-space:pre-line;overflow-wrap:break-word}[_nghost-%COMP%]   #end-block[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-original-text);font-weight:700;width:100%;justify-content:center;padding:var(--%NS%padding-main) 0}.book-wrapper[_ngcontent-%COMP%]{display:flex;overflow:auto;justify-content:center}.book-wrapper[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{overflow:auto;width:auto;max-width:500px}@media(max-width:1000px){.book-wrapper[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{display:none}}.popup-menu.dictionary[_ngcontent-%COMP%]   .close-button[_ngcontent-%COMP%]{width:100%;margin:24px 0}.popup-menu.dictionary[_ngcontent-%COMP%]   .top[_ngcontent-%COMP%], .popup-menu.dictionary[_ngcontent-%COMP%]   .bottom[_ngcontent-%COMP%]{width:100%}.opening-error[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;padding:var(--%NS%padding-main);font-size:var(--%NS%font-size-original-text);text-align:center}.empty-paragraph[_ngcontent-%COMP%]{opacity:.25}.left-placeholder[_ngcontent-%COMP%]{height:200px}.left-placeholder[_ngcontent-%COMP%], .dictionary[_ngcontent-%COMP%]{flex:1}@media(max-width:1600px){.left-placeholder[_ngcontent-%COMP%]{display:none}}`]})}}return e})();export{ss as BookComponent};