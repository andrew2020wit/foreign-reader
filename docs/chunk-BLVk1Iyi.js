import{n as ue$1,t as Xe}from"./chunk-UmAxOYLZ.js";import{c as dn,d as hn,g as sn,i as Pa,l as fa,o as Ue}from"./chunk-DWLgIBAg.js";import{$r as we$1,Ar as qy,Br as tm,Bt as Od,Cn as Zh,Cr as p,Ct as JI,D as $S,E as $I,En as _e$1,Et as KI,Fr as se$1,Gr as v,H as Bd,Hn as ee$1,Ht as P,J as Cf,Jn as gm,L as At$1,Ln as cr,Lt as Ny,M as AS,Mr as rn,Or as qi$1,Ot as Kr,Pn as by,Pr as sa,Pt as My,Rn as df,Sr as ow,St as Iy,Vt as On,W as CC,Xt as RU,Yn as hS,Yt as RS,Zr as vy,ai as xS,ar as jd,at as Ez,bt as IS,c as ut,ci as xd,cn as UI,cr as k8,d as K,en as SD,er as i3,fn as Vd,fr as le$1,gi as yy,h as Vn,hi as ye$1,i as ie,ii as x,in as Sy,ir,j as AD,jn as bC,jr as r3,jt as Ld,k as $y,kt as LI,l as At,ln as VI,m as T,mn as WS,mt as Gy,n as Pt,nn as Se$1,o as ke$1,oi as xU,or as jo,ot as F,p as Pn,pt as Ge,q as Ce,s as kt,sn as Ty,t as K$1,ti as wn,tn as Sc,tt as Ea,ui as xy,ut as G,vi as zy,vn as Yh,wn as Zy,xn as ZI,y as w,yi as k,yn as Yr,yt as ID,zn as dt,zr as te}from"./main-MSMAT5UL.js";import"./chunk-Df9EMeU_.js";import"./chunk-DRXS1hlF.js";import{t as o}from"./chunk-BbdKuZlT.js";import{t as W}from"./chunk-B9uIXtZ-.js";import"./chunk-v2m5EQgW.js";import{a as en,i as _e$2,n as Ji$1,o as ft,s as kt$1}from"./chunk-HDRQ7r8A.js";import{i as ee$2,n as Ge$1,r as Wt,t as Ce$1}from"./chunk-CLov7S0N.js";import{_ as qi$2,h as nn,i as Ki$1,n as Gr}from"./chunk-R3QJQ_9A.js";import{n as S,t as I}from"./chunk-DywZGyLz.js";import{f as tt}from"./chunk-Ba-PI_Uz.js";var f;(function(e){e[e.GoHome=0]=`GoHome`,e[e.GoToNextItem=1]=`GoToNextItem`,e[e.MarkIt=2]=`MarkIt`,e[e.ShowMenu=3]=`ShowMenu`,e[e.Sync=4]=`Sync`})(f||(f={}));var zi=[{command:f.GoHome,keys:[`Home`]},{command:f.ShowMenu,keys:[`0`,`Escape`]},{command:f.GoToNextItem,keys:[`n`]},{command:f.MarkIt,keys:[`1`]},{command:f.Sync,keys:[`5`]}];var Wi=new RegExp(`^(?!\\p{Script=Latin})[\\p{Ll}\\p{Lo}]$`,`u`);var Gi=/^Key([A-Z])$/;function Li(e){if(e.ctrlKey||e.altKey||e.metaKey)return null;let c=$i(e);return zi.find(({keys:i})=>i.includes(c))?.command??null}function $i({key:e,code:c}){let t=Gi.exec(c)?.[1].toLowerCase();return t&&Wi.test(e)?t:e}var Ti=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=ye$1({type:e});static ɵinj=le$1({imports:[Cf]})}return e})();var Ui=new v(`ListOption`);var Ki=(()=>{class e{_elementRef=p(se$1);static ɵfac=function(i){return new(i||e)};static ɵdir=we$1({type:e,selectors:[[``,`matListItemTitle`,``]],hostAttrs:[1,`mat-mdc-list-item-title`,`mdc-list-item__primary-text`]})}return e})();var qi=(()=>{class e{_elementRef=p(se$1);static ɵfac=function(i){return new(i||e)};static ɵdir=we$1({type:e,selectors:[[``,`matListItemLine`,``]],hostAttrs:[1,`mat-mdc-list-item-line`,`mdc-list-item__secondary-text`]})}return e})();var Xi=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵdir=we$1({type:e,selectors:[[``,`matListItemMeta`,``]],hostAttrs:[1,`mat-mdc-list-item-meta`,`mdc-list-item__end`]})}return e})();var Pi=(()=>{class e{_listOption=p(Ui,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()===`after`}static ɵfac=function(i){return new(i||e)};static ɵdir=we$1({type:e,hostVars:4,hostBindings:function(i,n){i&2&&Vd(`mdc-list-item__start`,n._isAlignedAtStart())(`mdc-list-item__end`,!n._isAlignedAtStart())}})}return e})();var Yi=(()=>{class e extends Pi{static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵdir=we$1({type:e,selectors:[[``,`matListItemAvatar`,``]],hostAttrs:[1,`mat-mdc-list-item-avatar`],features:[cr]})}return e})();var _t=(()=>{class e extends Pi{static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵdir=we$1({type:e,selectors:[[``,`matListItemIcon`,``]],hostAttrs:[1,`mat-mdc-list-item-icon`],features:[cr]})}return e})();var Zi=new v(`MAT_LIST_CONFIG`);var gt=(()=>{class e{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=i3(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(i3(t))}_disabled=Ge(!1);_defaultOptions=p(Zi,{optional:!0});static ɵfac=function(i){return new(i||e)};static ɵdir=we$1({type:e,hostVars:1,hostBindings:function(i,n){i&2&&xd(`aria-disabled`,n.disabled)},inputs:{disableRipple:`disableRipple`,disabled:`disabled`}})}return e})();var Ji=(()=>{class e{_elementRef=p(se$1);_ngZone=p(P);_listBase=p(gt,{optional:!0});_platform=p(Ce);_hostElement;_isButtonElement;_noopAnimations=r3();_avatars;_icons;set lines(t){this._explicitLines=df(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=i3(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(i3(t))}_disabled=Ge(!1);_subscriptions=new ee$1;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){p(wn).load(At);let t=p(K,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()===`button`,this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute(`type`)&&this._hostElement.setAttribute(`type`,`button`)}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add(`mat-mdc-list-item-interactive`),this._rippleRenderer=new T(this,this._ngZone,this._hostElement,this._platform,p(G)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(SD(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),n=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle(`mat-mdc-list-item-single-line`,i<=1),this._hostElement.classList.toggle(`mdc-list-item--with-one-line`,i<=1),this._hostElement.classList.toggle(`mdc-list-item--with-two-lines`,i===2),this._hostElement.classList.toggle(`mdc-list-item--with-three-lines`,i===3),this._hasUnscopedTextContent){let m=this._titles.length===0&&i===1;n.classList.toggle(`mdc-list-item__primary-text`,m),n.classList.toggle(`mdc-list-item__secondary-text`,!m)}else n.classList.remove(`mdc-list-item__primary-text`),n.classList.remove(`mdc-list-item__secondary-text`)}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static ɵfac=function(i){return new(i||e)};static ɵdir=we$1({type:e,contentQueries:function(i,n,m){if(i&1&&Ty(m,Yi,4)(m,_t,4),i&2){let h;My(h=Ny())&&(n._avatars=h),My(h=Ny())&&(n._icons=h)}},hostVars:4,hostBindings:function(i,n){i&2&&(xd(`aria-disabled`,n.disabled)(`disabled`,n._isButtonElement&&n.disabled||null),Vd(`mdc-list-item--disabled`,n.disabled))},inputs:{lines:`lines`,disableRipple:`disableRipple`,disabled:`disabled`}})}return e})();var Ai=(()=>{class e extends Ji{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=i3(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName===`A`&&this._activated?`page`:null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵcmp=(function(){let t=[`unscopedContent`],i=[`text`],n=[[[``,`matListItemAvatar`,``],[``,`matListItemIcon`,``]],[[``,`matListItemTitle`,``]],[[``,`matListItemLine`,``]],`*`,[[``,`matListItemMeta`,``]],[[`mat-divider`]]];return Kr({type:e,selectors:[[`mat-list-item`],[`a`,`mat-list-item`,``],[`button`,`mat-list-item`,``]],contentQueries:function(v,g,I){if(v&1&&Ty(I,qi,5)(I,Ki,5)(I,Xi,5),v&2){let D;My(D=Ny())&&(g._lines=D),My(D=Ny())&&(g._titles=D),My(D=Ny())&&(g._meta=D)}},viewQuery:function(v,g){if(v&1&&Ld(t,5)(i,5),v&2){let I;My(I=Ny())&&(g._unscopedContent=I.first),My(I=Ny())&&(g._itemText=I.first)}},hostAttrs:[1,`mat-mdc-list-item`,`mdc-list-item`],hostVars:13,hostBindings:function(v,g){v&2&&(xd(`aria-current`,g._getAriaCurrent()),Vd(`mdc-list-item--activated`,g.activated)(`mdc-list-item--with-leading-avatar`,g._avatars.length!==0)(`mdc-list-item--with-leading-icon`,g._icons.length!==0)(`mdc-list-item--with-trailing-meta`,g._meta.length!==0)(`mat-mdc-list-item-both-leading-and-trailing`,g._hasBothLeadingAndTrailing())(`_mat-animation-noopable`,g._noopAnimations))},inputs:{activated:`activated`},exportAs:[`matListItem`],features:[cr],ngContentSelectors:[`[matListItemAvatar],[matListItemIcon]`,`[matListItemTitle]`,`[matListItemLine]`,`*`,`[matListItemMeta]`,`mat-divider`],decls:10,vars:0,consts:[[`unscopedContent`,``],[1,`mdc-list-item__content`],[1,`mat-mdc-list-item-unscoped-content`,3,`cdkObserveContent`],[1,`mat-focus-indicator`]],template:function(v,g){v&1&&(Iy(n),Sy(0),sa(1,`span`,1),Sy(2,1),Sy(3,2),sa(4,`span`,2,0),by(`cdkObserveContent`,function(){return g._updateItemLines(!0)}),Sy(6,3),Od()(),Sy(7,4),Sy(8,5),vy(9,`div`,3))},dependencies:[k8],encapsulation:2})})()}return e})();var Bi=(()=>{class e extends gt{_isNonInteractive=!1;static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(e)))(n||e)}})();static ɵcmp=(function(){return Kr({type:e,selectors:[[`mat-nav-list`]],hostAttrs:[`role`,`navigation`,1,`mat-mdc-nav-list`,`mat-mdc-list-base`,`mdc-list`],exportAs:[`matNavList`],features:[Ea([{provide:gt,useExisting:e}]),cr],ngContentSelectors:[`*`],decls:1,vars:0,template:function(n,m){n&1&&(Iy(),Sy(0))},styles:[`.mdc-list {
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
`],encapsulation:2})})()}return e})();var Di=(()=>{class e{static ɵfac=function(i){return new(i||e)};static ɵmod=ye$1({type:e});static ɵinj=le$1({imports:[Cf,Ti]})}return e})();var Ei=(()=>{class e{constructor(){this.text=xU.required(),this.onlineTranslationService=p(Pa),this.url=$S(()=>this.onlineTranslationService.computeUrl(this.text()))}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Kr({type:e,selectors:[[`app-online-translation-link`]],inputs:{text:[1,`text`]},decls:3,vars:1,consts:[[`target`,`_blank`,`rel`,`noopener noreferrer`,`aria-label`,`Translate online`,`title`,`Translate online`,3,`href`],[`inline`,``]],template:function(i,n){i&1&&(sa(0,`a`,0)(1,`mat-icon`,1),IS(2,`translate`),Od()()),i&2&&yy(`href`,n.url(),tm)},dependencies:[Ce$1,Wt],styles:[`a[_ngcontent-%COMP%]{padding:4px 10px;color:inherit;text-decoration:none;-webkit-user-select:none;user-select:none}mat-icon[_ngcontent-%COMP%]{vertical-align:text-bottom}`]})}}return e})();function bt(e,c){let t=0,i=e;for(;t<i;){let n=Math.floor((t+i)/2);c(n)?i=n:t=n+1}return t}var ee=2e3;function Fi(e){return document.fonts?dt(document.fonts.load(`16px ${e}`,`aя`)).pipe(AD({first:ee,with:()=>rn(void 0)}),Sc(()=>rn(void 0)),te(()=>{})):rn(void 0)}var ne=`(empty paragraph)`;function Ri(e,c,t){let i=[],n=[];return e.forEach(m=>i.push({id:m.id,type:`header`,title:m.text})),c.forEach(m=>{let h=t[m];if(!h)return;let v=h.text.find(g=>g.trim())??ne;i.push({id:m,type:`mark`,title:v})}),i.sort((m,h)=>m.id>h.id||m.id===h.id&&m.type===`header`?1:-1),i.forEach((m,h)=>{let v=i[h+1];(m.type!==`header`||v?.type!==`header`)&&(h!==i.length-1||m.type!==`header`)&&n.push(m)}),n}var Vi=(()=>{class e{constructor(){this.title=p(Ez)}set(t){this.title.setTitle(t)}reset(){this.title.setTitle(`FR:reset`)}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵprov=F({token:e,factory:e.ɵfac,providedIn:`root`})}}return e})();var ji=(()=>{class e{constructor(){this.bookId=$S(()=>this.book()?.id||null),this.title=$S(()=>this.book()?.title||``),this.translation=$S(()=>this.book()?.translation||{}),this.headers=$S(()=>this.book()?.headers||[]),this.markedItems=WS(()=>this.book()?.markedItems||[]),this.allContentLength=$S(()=>this.allBookContent().length),this.headersMap=$S(()=>{let t=/* @__PURE__ */ new Map;return this.headers().forEach(i=>t.set(i.id,i)),t}),this.markedItemsSet=$S(()=>{let t=/* @__PURE__ */ new Set;return this.markedItems().forEach(i=>t.add(i)),t}),this.marksForMenu=$S(()=>Ri(this.headers(),this.markedItems(),this.allBookContent())),this.nextHeader=$S(()=>this.headers().find(t=>t.id>this.currentParagraphId())?.id||0),this.book=Ge(null),this.allBookContent=$S(()=>this.book()?.content||[]),this.openingErrorInner=Ge(``),this.openingError=this.openingErrorInner.asReadonly(),this.currentBookContentInner=Ge([]),this.currentBookContent=this.currentBookContentInner.asReadonly(),this.currentParagraphIdInner=Ge(0),this.currentParagraphId=this.currentParagraphIdInner.asReadonly(),this.rebuildParagraphIdInner=Ge(0,{equal:()=>!1}),this.rebuildParagraphId=this.rebuildParagraphIdInner.asReadonly(),this.bookDBService=p(Vn),this.titleService=p(Vi),this.noticeService=p(ut),this.loader=p(kt),this.syncPositionServiceUrlService=p(hn),this.lengthOfNewContentChunk=20,this.bookClosed$=new x,jo(()=>{let t=this.currentParagraphId(),i=this.allBookContent().length;if(!t||!i){this.loader.setProgressValue(0);return}this.loader.setProgressValue(Math.round(t*100/i))})}setBook(t){this.closeBook(),ID({title:this.bookDBService.getTitle$(t).pipe(At$1(1)),content:this.bookDBService.getContent$(t).pipe(At$1(1)),translation:this.bookDBService.getTranslation$(t).pipe(At$1(1)),headers:this.bookDBService.getHeaders$(t).pipe(At$1(1)),markedItems:this.bookDBService.getMarkedItems$(t).pipe(At$1(1))}).pipe(At$1(1),On(this.bookClosed$)).subscribe({next:({title:i,content:n,translation:m,headers:h,markedItems:v})=>{if(!i||!n){this.resetBook(),this.openingErrorInner.set(`This book is not in the library of this browser`);return}this.book.set({id:t,title:i.title,content:n.content,translation:m?.translation||{},headers:h?.headers||[],markedItems:v?.markedItems||[]});let g=Math.max(i.currentContentItemId,0);this.setCurrentParagraphIdAndRebuildCurrentContent(g),this.titleService.set(this.title()+` (`+this.allBookContent().length+`)`)},error:()=>{console.error(`setBook error`),this.resetBook(),this.openingErrorInner.set(`The book could not be opened`)}})}destroy(){this.resetBook()}setCurrentParagraphIdWithoutRebuild(t){this.currentParagraphIdInner.set(t),this.saveCurrentPosition()}removeAllMarksExceptLastTwo(){this.markedItems().length&&(this.markedItems.update(t=>t.slice(-2)),this.saveMarkedItems())}removeAllMarks(){this.markedItems.set([]),this.saveMarkedItems()}saveMarkedItems(){let t=this.bookId();t&&(this.loader.topOn(),this.bookDBService.saveMarkedItems$(t,this.markedItems()).pipe(At$1(1)).subscribe({next:()=>{this.loader.topOff()},error:i=>{this.loader.topOff(),console.error(i),this.noticeService.error(`saveMarkedItems`)}}))}findAndGo(t){let i=this.allBookContent().findIndex(n=>n.id>this.currentParagraphId()&&n.text.join(``).toLowerCase().includes(t.toLowerCase()));i>-1&&this.setCurrentParagraphIdAndRebuildCurrentContent(i)}rebuildCurrentContent(){this.setCurrentParagraphIdAndRebuildCurrentContent(this.currentParagraphId())}setCurrentParagraphIdAndRebuildCurrentContent(t){if(t<0||t>this.allBookContent().length-1)return;this.currentParagraphIdInner.set(t),this.rebuildParagraphIdInner.set(t),this.saveCurrentPosition();let i=40,n=t>i?t-i:0;this.currentBookContentInner.set(this.allBookContent().slice(n,t+i))}resetBook(){this.closeBook(),this.titleService.reset()}closeBook(){this.bookClosed$.next(),this.book.set(null),this.openingErrorInner.set(``),this.currentParagraphIdInner.set(0),this.rebuildParagraphIdInner.set(0),this.currentBookContentInner.set([])}markCurrentItem(){this.setItemMarked(this.currentParagraphId()),this.syncBookPosition()}setItemMarked(t){if(this.markedItemsSet().has(t))this.markedItems.update(i=>i.filter(n=>n!==t));else{let i=this.markedItems();i.push(t),i.sort((n,m)=>n-m),this.markedItems.set([...i])}this.saveMarkedItems()}addItemAtStart(){let t=this.currentBookContent();if(t.length>=this.allBookContent().length||!t.length)return;let i=t[0].id,n=i>this.lengthOfNewContentChunk?i-this.lengthOfNewContentChunk:0;this.currentBookContentInner.set([...this.allBookContent().slice(n,i),...t])}addItemToEnd(){let t=this.currentBookContent();if(t.length>=this.allBookContent().length||!t.length)return;let i=t.at(-1)?.id;i&&this.currentBookContentInner.set([...t,...this.allBookContent().slice(i+1,i+this.lengthOfNewContentChunk)])}saveCurrentPosition(){let t=this.bookId();if(!t)return;let i={id:t,title:this.title(),currentContentItemId:this.currentParagraphId(),lastOpenedTime:Date.now()};this.bookDBService.updateTitle$(i).pipe(At$1(1)).subscribe({next:()=>{},error:n=>{console.error(`Error saving current position:`,n)}})}syncBookPosition(){let t=this.bookId();!t||!this.syncPositionServiceUrlService.isOn()||this.syncPositionServiceUrlService.getBookPosition(t,this.currentParagraphId()).pipe(At$1(1),On(this.bookClosed$)).subscribe({next:i=>{let n=+i.blockId;if(isNaN(+n)){console.error(`Invalid position received:`,n);return}this.noticeService.show(`position: `+n),!(n<=this.currentParagraphId())&&this.setCurrentParagraphIdAndRebuildCurrentContent(n)},error:i=>{this.noticeService.error(`get position is error`),console.error(`Error getting book position:`,i)}})}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵprov=F({token:e,factory:e.ɵfac,providedIn:`root`})}}return e})();var ae=[`goToInput`];var me=[`scrollContainer`];var le=[`paragraphsContainer`];var Hi=(e,c)=>c.id;var se=(e,c)=>c+e;var oe=(e,c)=>c.type+c.id;function re(e,c){if(e&1){let t=ZI();sa(0,`button`,24),by(`click`,function(){Yh(t);let n=KI(2);return Zh(n.runCommand(n.CommandsEnum.Sync))}),sa(1,`mat-icon`),IS(2,`sync`),Od()()}}function ce(e,c){if(e&1&&(sa(0,`div`,26),IS(1),Od()),e&2){let t=KI().$implicit,i=KI(2);gm(),Bd(` `,i.headersMap2().get(t.id)?.text,` `)}}function de(e,c){e&1&&(sa(0,`span`,29),IS(1,` ' `),Od())}function he(e,c){if(e&1&&IS(0),e&2){KI(2);let t=RS(0),i=KI(3);Bd(` `,i.translation()[t],` `)}}function pe(e,c){if(e&1&&vy(0,`app-online-translation-link`,32),e&2){let t=KI(2).$implicit;yy(`text`,t)}}function ge(e,c){if(e&1&&(sa(0,`span`,31),LI(1,he,1,1)(2,pe,1,1,`app-online-translation-link`,32),Od()),e&2){let t=KI().$implicit,i=RS(0),n=KI(3);gm(),VI(n.translation()[i]?.trim()?1:n.onlineTranslationService.isOn()&&t.trim()?2:-1)}}function _e(e,c){if(e&1){let t=ZI();Zy(0),sa(1,`span`,30),by(`click`,function(){Yh(t);let n=RS(0),m=KI(3);return Zh(m.clickOnOriginalText(n))})(`dblclick`,function(){Yh(t);let n=KI(3);return Zh(n.originalDbClick())}),IS(2),Od(),LI(3,ge,3,1,`span`,31)}if(e&2){let t=c.$implicit,i=c.$index,n=KI().$implicit,m=KI(2),h=xS(m.computeTranslationId(n.id,i));gm(2),Bd(` `,t,` `),gm(),VI(m.showTranslation()||m.translationIsOn()[h]?3:-1)}}function be(e,c){if(e&1){let t=ZI();sa(0,`div`,25),by(`focus`,function(n){Yh(t);let m=KI(2);return Zh(m.itemOnFocus(n))}),LI(1,ce,2,1,`div`,26),sa(2,`div`,27)(3,`div`,28),LI(4,de,2,0,`span`,29),UI(5,_e,4,3,null,null,se),Od()()()}if(e&2){let t=c.$implicit,i=KI(2);Vd(`is-marked`,i.markedItemsSet().has(t.id))(`is-current`,t.id===i.currentParagraphId()),xd(`id`,t.id),gm(),VI(i.headersMap2().has(t.id)?1:-1),gm(3),VI(t.text.length?-1:4),gm(),$I(t.text)}}function ue(e,c){if(e&1){let t=ZI();sa(0,`button`,48),by(`click`,function(){Yh(t);let n=KI(4);return Zh(n.removeAllMarksExceptLastTwo())}),IS(1,` Remove all except the last two `),Od()}}function ve(e,c){if(e&1){let t=ZI();sa(0,`div`,43)(1,`button`,48),by(`click`,function(){Yh(t);let n=KI(3);return Zh(n.removeAllMarks())}),IS(2,`Remove all`),Od(),LI(3,ue,2,0,`button`,49),Od()}if(e&2){let t=KI(3);gm(3),VI(t.currentMarkedItems().length>2?3:-1)}}function xe(e,c){if(e&1){let t=ZI();sa(0,`button`,50),by(`click`,function(){let n=Yh(t).$implicit,m=KI(3);return Zh(m.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(n.id))}),sa(1,`span`,51),IS(2),Od(),IS(3),Od()}if(e&2){let t=c.$implicit,i=KI(3);Vd(`header-item`,t.type===`header`),gm(2),$y(t.id),gm(),Bd(` `,t.title.slice(0,i.lengthOfItemTitle),` `)}}function fe(e,c){if(e&1){let t=ZI();sa(0,`button`,50),by(`click`,function(){let n=Yh(t).$implicit,m=KI(3);return Zh(m.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(n.id))}),sa(1,`span`,51),IS(2),Od(),IS(3),Od()}if(e&2){let t=c.$implicit;gm(2),$y(t.id),gm(),Bd(` `,t.text,` `)}}function we(e,c){if(e&1){let t=ZI();sa(0,`div`,22)(1,`div`,33)(2,`div`,34)(3,`a`,35)(4,`mat-icon`),IS(5,`home`),Od()(),sa(6,`button`,36),by(`click`,function(){Yh(t);let n=KI(2);return Zh(n.themeService.toggleMode())}),sa(7,`mat-icon`),IS(8),Od()(),sa(9,`mat-form-field`,37)(10,`mat-label`),IS(11,`Number or text`),Od(),sa(12,`input`,38,2),bC(),qy(`ngModelChange`,function(n){Yh(t);let m=KI(2);return AS(m.idOrPattern,n)||(m.idOrPattern=n),Zh(n)}),by(`keyup.enter`,function(){Yh(t);let n=KI(2);return Zh(n.goToFromInput())})(`keydown.escape`,function(n){Yh(t);let m=KI(2);return n.stopPropagation(),Zh(m.closeMenu())})(`keyup`,function(n){return n.stopPropagation()})(`keydown`,function(n){return n.stopPropagation()}),Od(),sa(14,`button`,39),by(`click`,function(){Yh(t);let n=KI(2);return Zh(n.goToFromInput())}),sa(15,`mat-icon`),IS(16,`arrow_forward`),Od()()(),sa(17,`button`,40),by(`click`,function(){Yh(t);let n=KI(2);return Zh(n.closeMenu())}),sa(18,`mat-icon`),IS(19,`close`),Od()()(),sa(20,`mat-tab-group`,41)(21,`mat-tab`,42),LI(22,ve,4,1,`div`,43),sa(23,`mat-nav-list`,44),UI(24,xe,4,4,`button`,45,oe),Od()(),sa(26,`mat-tab`,42)(27,`mat-nav-list`,46),UI(28,fe,4,2,`button`,47,Hi),Od()()()()()}if(e&2){let t=KI(2);gm(6),yy(`matTooltip`,t.themeService.activeMode()===`dark`?`Light theme`:`Dark theme`),xd(`aria-label`,t.themeService.activeMode()===`dark`?`Light theme`:`Dark theme`),gm(2),$y(t.themeService.activeMode()===`dark`?`light_mode`:`dark_mode`),gm(4),Gy(`ngModel`,t.idOrPattern),CC(),gm(2),yy(`disabled`,!t.idOrPattern()),gm(7),yy(`label`,`Bookmarks (`+t.currentMarkedItems().length+`)`),gm(),VI(t.currentMarkedItems().length?22:-1),gm(2),$I(t.marksForMenu()),gm(2),yy(`label`,`Headers (`+t.currentHeaders().length+`)`),gm(2),$I(t.currentHeaders())}}function ke(e,c){if(e&1){let t=ZI();sa(0,`div`,23)(1,`div`,52)(2,`button`,53),by(`click`,function(){Yh(t);let n=KI(2);return Zh(n.showPopUpDictionary.set(!1))}),IS(3,`Close`),Od()(),vy(4,`app-dictionary-widget`,21),sa(5,`div`,54)(6,`button`,53),by(`click`,function(){Yh(t);let n=KI(2);return Zh(n.showPopUpDictionary.set(!1))}),IS(7,`Close`),Od()()()}if(e&2){let t=KI(2);gm(4),yy(`term`,t.currentTerm())(`hideSearchBar`,!0)}}function ye(e,c){if(e&1){let t=ZI();sa(0,`div`,5)(1,`a`,6)(2,`mat-icon`),IS(3,`home`),Od()(),sa(4,`button`,7),by(`click`,function(){Yh(t);let n=KI();return Zh(n.runCommand(n.CommandsEnum.MarkIt))}),sa(5,`mat-icon`),IS(6,`star`),Od()(),sa(7,`button`,8),by(`click`,function(){Yh(t);let n=KI();return Zh(n.showTranslation.set(!n.showTranslation()))}),sa(8,`mat-icon`),IS(9,`g_translate`),Od()(),LI(10,re,3,0,`button`,9),sa(11,`button`,10),by(`click`,function(){Yh(t);let n=KI();return Zh(n.runCommand(n.CommandsEnum.ShowMenu))}),sa(12,`mat-icon`),IS(13,`menu`),Od()(),sa(14,`div`,11)(15,`span`),IS(16),Od(),sa(17,`span`,12),IS(18),Od()()(),sa(19,`div`,13),vy(20,`div`,14),sa(21,`div`,15,0)(23,`div`,16)(24,`h1`),IS(25),Od()(),sa(26,`div`,17,1),UI(28,be,7,7,`div`,18,Hi),Od(),sa(30,`div`,19),IS(31,`The End`),Od()(),sa(32,`div`,20),vy(33,`app-dictionary-widget`,21),Od()(),LI(34,we,30,8,`div`,22),LI(35,ke,8,2,`div`,23)}if(e&2){let t=KI();jd(`height`,t.toolsBlockHeightPx,`px`),gm(4),Vd(`accent-button`,t.markedItemsSet().has(t.currentParagraphId())),xd(`aria-pressed`,t.markedItemsSet().has(t.currentParagraphId())),gm(3),Vd(`accent-button`,t.showTranslation()),xd(`aria-pressed`,t.showTranslation()),gm(3),VI(t.syncPositionServiceUrlService.isOn()?10:-1),gm(6),Bd(` `,t.currentParagraphId(),` `),gm(2),zy(` / `,t.nextHeader(),` / `,t.bookViewService.allContentLength()-1,` `),gm(7),$y(t.bookViewService.title()),gm(3),$I(t.bookContent()),gm(4),jd(`top`,t.toolsBlockHeightPx,`px`),gm(),yy(`term`,t.currentTerm())(`hideSearchBar`,!0),gm(),VI(t.showMenu()?34:-1),gm(),VI(t.showPopUpDictionary()?35:-1)}}function Se(e,c){if(e&1&&(sa(0,`div`,4)(1,`p`),IS(2),Od(),sa(3,`a`,55),IS(4,`Go home`),Od()()),e&2){let t=KI();gm(2),$y(t.bookViewService.openingError())}}var ua=(()=>{class e{constructor(){this.bookId=$S(()=>this.bookViewService.bookId()),this.translation=$S(()=>this.bookViewService.translation()),this.currentHeaders=$S(()=>this.bookViewService.headers()),this.currentMarkedItems=$S(()=>this.bookViewService.markedItems()),this.bookContent=$S(()=>this.bookViewService.currentBookContent()),this.headersMap2=$S(()=>this.bookViewService.headersMap()),this.markedItemsSet=$S(()=>this.bookViewService.markedItemsSet()),this.marksForMenu=$S(()=>this.bookViewService.marksForMenu()),this.currentParagraphId=$S(()=>this.bookViewService.currentParagraphId()),this.nextHeader=$S(()=>this.bookViewService.nextHeader()),this.translationIsOn=Ge({}),this.showMenu=Ge(!1),this.idOrPattern=Ge(``),this.showTranslation=Ge(!1),this.currentTerm=Ge(``),this.showPopUpDictionary=Ge(!1),this.computeTranslationId=o,this.CommandsEnum=f,this.toolsBlockHeightPx=50,this.lengthOfItemTitle=300,this.bookViewService=p(ji),this.customStylesService=p(fa),this.themeService=p(w),this.onlineTranslationService=p(Pa),this.syncPositionServiceUrlService=p(hn),this.noticeService=p(ut),this.confirmService=p(W),this.matDialog=p(tt),this.loaderService=p(kt),this.delayToPreventScrollAutoFocusing=0,this.intersectionCheckerId=0,this.currentWidths=``,this.router=p(ie),this.activatedRoute=p(K$1),this.goToInputElementRef=RU(`goToInput`),this.scrollContainer=RU(`scrollContainer`),this.paragraphsContainer=RU(`paragraphsContainer`),this.goToNextItemTimeTimeoutMs=500,this.dictionaryMobileMediaWidthPx=1e3,this.destroyRef=p(_e$1),this.urlBookId=``,this.rebuildTimestamp=0,this.injector=p(G),jo(()=>{let t=this.bookViewService.rebuildParagraphId();this.rebuildTimestamp=Date.now(),ir(()=>this.scrollTo(t),{injector:this.injector})})}ngOnInit(){this.activatedRoute.paramMap.pipe(qi$1(i=>Fi(this.getFontFamily()).pipe(te(()=>i))),ke$1(this.destroyRef)).subscribe({next:i=>{let n=i.get(`id`);!n||n===this.urlBookId||this.bookViewService.setBook(n)}})}ngAfterViewInit(){this.currentWidths=this.getWidths(),this.subscribeToKeyBord(),this.intersectionCheckerId=window.setInterval(()=>{!this.rebuildTimestamp||Date.now()-this.rebuildTimestamp<500||(this.checkToAddBookContent(),this.setCurrentItemIdAfterScrolling())},100)}ngOnDestroy(){this.bookViewService.destroy(),document.onkeydown=null,clearInterval(this.intersectionCheckerId)}restoreCurrentPositionAfterWindowResizing(){let t=this.getWidths();t!==this.currentWidths&&(this.currentWidths=t,this.scrollTo(this.currentParagraphId()))}getFontFamily(){return this.customStylesService.customStyleMap()[`--font-family`]||getComputedStyle(document.body).getPropertyValue(`--font-family`)}clickOnOriginalText(t){this.setTranslationIsOn(t,!0),this.clickOnOriginalWord()}setTranslationIsOn(t,i){this.translationIsOn.update(n=>(n[t]=i,k({},n)))}itemOnFocus(t){let n=+t.target?.id;Number.isNaN(n)||this.bookViewService.setCurrentParagraphIdWithoutRebuild(n)}clickOnOriginalWord(){this.wordToDictionary(ue$1())}goToFromInput(){let t=String(this.idOrPattern());if(!t.trim())return;let i=+t;if(!Number.isInteger(i)){this.bookViewService.findAndGo(t);return}let n=this.bookViewService.allContentLength()-1;if(i<0||i>n){this.noticeService.error(`Enter a number from 0 to ${n}`);return}this.idOrPattern.set(``),this.bookViewService.setCurrentParagraphIdAndRebuildCurrentContent(i)}scrollTo(t){let i=document.getElementById(String(t));i?.focus({preventScroll:!0}),i?.scrollIntoView({behavior:`instant`,block:`start`}),this.currentWidths=this.getWidths(),this.showMenu.set(!1)}closeMenu(){this.showMenu.set(!1),document.getElementById(String(this.currentParagraphId()))?.focus({preventScroll:!0})}removeAllMarks(){this.confirmRemoving(`All bookmarks of this book will be removed.`,()=>this.bookViewService.removeAllMarks())}removeAllMarksExceptLastTwo(){this.confirmRemoving(`All bookmarks of this book except the last two will be removed.`,()=>this.bookViewService.removeAllMarksExceptLastTwo())}confirmRemoving(t,i){this.confirmService.confirm$({title:`Remove the bookmarks?`,text:t,confirmLabel:`Remove`}).pipe(Se$1(Boolean),ke$1(this.destroyRef)).subscribe(i)}runCommand(t){if(t!==null&&!(!this.bookId()&&t!==f.GoHome))switch(t){case f.Sync:this.bookViewService.syncBookPosition();break;case f.GoHome:this.router.navigate([`/`]).then();break;case f.MarkIt:this.bookViewService.markCurrentItem();break;case f.GoToNextItem:this.goToNextItem();break;case f.ShowMenu:this.onShowMenu()}}originalDbClick(){this.dictionaryMobileMediaWidthPx>window.innerWidth&&this.showPopUpDictionary.set(!0)}subscribeToKeyBord(){document.onkeydown=t=>{if(this.matDialog.openDialogs.length||t.defaultPrevented)return;let i=Li(t);this.runCommand(i)}}checkToAddBookContent(){let i=document.getElementById(`start-block`),n=document.getElementById(`end-block`),m=i?.getBoundingClientRect().bottom||0,h=n?.getBoundingClientRect().top||0,v=window.innerHeight;m+2e3>0&&(this.leaveScrollStart(),this.bookViewService.addItemAtStart()),h-v-2e3<0&&this.bookViewService.addItemToEnd()}leaveScrollStart(){let t=this.scrollContainer()?.nativeElement,i=this.bookContent()[0]?.id;t?.scrollTop===0&&i&&(t.scrollTop=1)}setCurrentItemIdAfterScrolling(){if(this.showMenu()||Date.now()-this.delayToPreventScrollAutoFocusing<this.goToNextItemTimeTimeoutMs)return;if(this.getWidths()!==this.currentWidths){this.restoreCurrentPositionAfterWindowResizing();return}let t=this.findVisibleParagraphElement();t&&(this.bookViewService.setCurrentParagraphIdWithoutRebuild(+t.id),t.focus({preventScroll:!0}))}findVisibleParagraphElement(){let t=document.getElementById(String(this.currentParagraphId())),i=this.paragraphsContainer()?.nativeElement.children;if(!t||!i)return null;let n;if(this.isBelowScreen(t))n=bt(i.length,h=>this.isBelowScreen(i[h]))-1;else if(this.isAboveScreen(t))n=bt(i.length,h=>i[h].getBoundingClientRect().bottom>50);else return null;let m=i[Math.min(Math.max(n,0),i.length-1)];return m===t?null:m}isAboveScreen(t){return t.getBoundingClientRect().bottom<40}isBelowScreen(t){return t.getBoundingClientRect().top>window.innerHeight}onShowMenu(){if(this.showMenu()){this.closeMenu();return}this.showMenu.set(!0),setTimeout(()=>{this.goToInputElementRef()?.nativeElement.focus()},100)}goToNextItem(){this.scrollTo(this.currentParagraphId()+1)}wordToDictionary(t){this.currentTerm.set(t)}getWidths(){let t=this.paragraphsContainer()?.nativeElement.clientWidth??0;return`${window.innerWidth}/${t}`}static{this.ɵfac=function(i){return new(i||e)}}static{this.ɵcmp=Kr({type:e,selectors:[[`app-book`]],viewQuery:function(i,n){i&1&&xy(n.goToInputElementRef,ae,5)(n.scrollContainer,me,5)(n.paragraphsContainer,le,5),i&2&&JI(3)},hostBindings:function(i,n){i&1&&by(`resize`,function(){return n.restoreCurrentPositionAfterWindowResizing()},ow)},decls:3,vars:3,consts:[[`scrollContainer`,``],[`paragraphsContainer`,``],[`goToInput`,``],[1,`component-content`],[`role`,`alert`,1,`opening-error`],[1,`tools-block`],[`mat-icon-button`,``,`routerLink`,`/`,`aria-label`,`Go home`,`matTooltip`,`Go home (Home)`,1,`primary-button`],[`mat-icon-button`,``,`aria-label`,`Bookmark`,`matTooltip`,`Bookmark (1)`,1,`primary-button`,3,`click`],[`mat-icon-button`,``,`aria-label`,`Translation`,`matTooltip`,`Translation`,1,`primary-button`,3,`click`],[`mat-icon-button`,``,`aria-label`,`Sync`,`matTooltip`,`Sync (5)`,1,`primary-button`],[`mat-icon-button`,``,`aria-label`,`Menu`,`matTooltip`,`Menu (0 | Esc)`,1,`primary-button`,3,`click`],[1,`status`],[1,`hide-for-small-screen`],[1,`book-wrapper`],[1,`left-placeholder`],[`id`,`book`,1,`book`],[`id`,`start-block`],[1,`items`],[`tabindex`,`0`,1,`item-block`,3,`is-marked`,`is-current`],[`id`,`end-block`],[1,`dictionary`],[3,`term`,`hideSearchBar`],[1,`popup-menu`],[1,`popup-menu`,`dictionary`],[`mat-icon-button`,``,`aria-label`,`Sync`,`matTooltip`,`Sync (5)`,1,`primary-button`,3,`click`],[`tabindex`,`0`,1,`item-block`,3,`focus`],[1,`item-header`],[1,`item-content`],[1,`text`],[1,`empty-paragraph`],[1,`original`,3,`click`,`dblclick`],[1,`translation`],[3,`text`],[1,`menu-content`],[1,`menu-header`],[`mat-icon-button`,``,`routerLink`,`/`,`aria-label`,`Go home`,`matTooltip`,`Go home`,1,`primary-button`],[`mat-icon-button`,``,1,`primary-button`,3,`click`,`matTooltip`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`go-to-input`],[`matInput`,``,`autocomplete`,`off`,3,`ngModelChange`,`keyup.enter`,`keydown.escape`,`keyup`,`keydown`,`ngModel`],[`matSuffix`,``,`mat-icon-button`,``,`aria-label`,`Go`,1,`primary-button`,3,`click`,`disabled`],[`mat-icon-button`,``,`aria-label`,`Close`,`matTooltip`,`Close`,1,`primary-button`,`close-menu-button`,3,`click`],[`mat-stretch-tabs`,`false`,`animationDuration`,`0ms`],[3,`label`],[1,`button-row`,`menu-actions`],[`aria-label`,`Bookmarks`,1,`bookmarks`,`wrapping-list`],[`mat-list-item`,``,3,`header-item`],[`aria-label`,`Headers`,1,`headers`,`wrapping-list`],[`mat-list-item`,``],[`mat-button`,``,1,`warn-button`,3,`click`],[`mat-button`,``,1,`warn-button`],[`mat-list-item`,``,3,`click`],[`matListItemIcon`,``,1,`id-label`],[1,`top`],[`mat-stroked-button`,``,1,`close-button`,3,`click`],[1,`bottom`],[`mat-stroked-button`,``,`routerLink`,`/`]],template:function(i,n){i&1&&(sa(0,`div`,3),LI(1,ye,36,19)(2,Se,5,1,`div`,4),Od()),i&2&&(hS(n.customStylesService.customStyleMap()),gm(),VI(n.bookId()?1:n.bookViewService.openingError()?2:-1))},dependencies:[dn,Ue,sn,I,Pn,S,Ge$1,ee$2,Ce$1,Wt,en,Ji$1,ft,_e$2,kt$1,Di,Bi,Ai,_t,Ki$1,nn,qi$2,Gr,Pt,Xe,Ei],styles:[`[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]{display:flex;flex-direction:column;padding:0;width:100vw;max-width:100vw;position:fixed;top:4px;left:0;height:calc(100vh - 4px);max-height:calc(100vh - 4px);box-sizing:border-box;background:var(--%NS%background-color-main);background-image:var(--%NS%book-background-image);background-repeat:repeat;font-family:var(--%NS%font-family);color:var(--%NS%font-color-main)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .tools-block[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:center;box-shadow:0 1px var(--%NS%mat-sys-outline)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]{flex:1;max-width:var(--%NS%max-book-width);min-width:min(var(--%NS%max-book-width),95vw);overflow:auto;padding:var(--%NS%padding-main)}@media(max-width:600px){[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]{padding:var(--%NS%padding-small)}}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%]{overflow-anchor:none}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%], [_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #end-block[_ngcontent-%COMP%]{display:flex;align-items:center}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #start-block[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], [_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   #end-block[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{display:flex;justify-content:center;width:100%}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]{display:block;padding:0;margin:4px}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block.is-marked[_ngcontent-%COMP%]{border-left:2px solid var(--%NS%color-primary)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block.is-current[_ngcontent-%COMP%]{outline:solid var(--%NS%color-accent) 2px;outline-offset:2px}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-header[_ngcontent-%COMP%]{padding:var(--%NS%padding-small);font-size:var(--%NS%font-size-original-text);text-align:center;color:var(--%NS%font-color-accent);background:var(--%NS%background-color-accent)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]{flex:1;display:block;padding:var(--%NS%padding-small)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]   .original[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-original-text)}[_nghost-%COMP%]   .component-content[_ngcontent-%COMP%]   .book[_ngcontent-%COMP%]   .items[_ngcontent-%COMP%]   .item-block[_ngcontent-%COMP%]   .item-content[_ngcontent-%COMP%]   .text[_ngcontent-%COMP%]   .translation[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-translation-text);color:var(--%NS%font-color-translation)}[_nghost-%COMP%]   .popup-menu[_ngcontent-%COMP%]{position:fixed;inset:0;z-index:10;box-sizing:border-box;padding:var(--%NS%padding-main);overflow:auto;background:var(--%NS%mat-sys-background)}[_nghost-%COMP%]   .menu-content[_ngcontent-%COMP%]{max-width:800px;margin:0 auto}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]{display:flex;align-items:center;margin-bottom:var(--%NS%padding-small)}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   a[_ngcontent-%COMP%], [_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:none}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   .go-to-input[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0 var(--%NS%padding-small)}[_nghost-%COMP%]   .menu-header[_ngcontent-%COMP%]   .close-menu-button[_ngcontent-%COMP%]{margin-left:auto}[_nghost-%COMP%]   .menu-actions[_ngcontent-%COMP%]{margin-top:var(--%NS%padding-small)}[_nghost-%COMP%]   .bookmarks[_ngcontent-%COMP%]{--%NS%list-item-lines: 2}[_nghost-%COMP%]   .header-item[_ngcontent-%COMP%]{--%NS%mat-list-list-item-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-hover-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-focus-label-text-color: var(--%NS%color-accent);--%NS%mat-list-list-item-label-text-weight: 500}[_nghost-%COMP%]   .menu-content[_ngcontent-%COMP%]   .id-label[_ngcontent-%COMP%]{width:auto;min-width:40px;height:auto;text-align:end;font:var(--%NS%mat-sys-label-large);color:var(--%NS%color-accent)}[_nghost-%COMP%]   .original[_ngcontent-%COMP%], [_nghost-%COMP%]   .translation[_ngcontent-%COMP%]{white-space:pre-line;overflow-wrap:break-word}[_nghost-%COMP%]   #end-block[_ngcontent-%COMP%]{font-size:var(--%NS%font-size-original-text);font-weight:700;width:100%;justify-content:center;padding:var(--%NS%padding-main) 0}.book-wrapper[_ngcontent-%COMP%]{display:flex;overflow:auto;justify-content:center}.book-wrapper[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{overflow:auto;width:auto;max-width:500px}@media(max-width:1000px){.book-wrapper[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{display:none}}.popup-menu.dictionary[_ngcontent-%COMP%]   .close-button[_ngcontent-%COMP%]{width:100%;margin:24px 0}.popup-menu.dictionary[_ngcontent-%COMP%]   .top[_ngcontent-%COMP%], .popup-menu.dictionary[_ngcontent-%COMP%]   .bottom[_ngcontent-%COMP%]{width:100%}.opening-error[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;padding:var(--%NS%padding-main);font-size:var(--%NS%font-size-original-text);text-align:center}.empty-paragraph[_ngcontent-%COMP%]{opacity:.25}.left-placeholder[_ngcontent-%COMP%]{height:200px}.left-placeholder[_ngcontent-%COMP%], .dictionary[_ngcontent-%COMP%]{flex:1}@media(max-width:1600px){.left-placeholder[_ngcontent-%COMP%]{display:none}}`]})}}return e})();export{ua as BookComponent};