import{n as rr,t as gn}from"./chunk-Du7Cv59k.js";import"./chunk-RK9l_542.js";import{n as _,t as I}from"./chunk-DInFnVAo.js";import{t as $}from"./chunk-CqEDdlPa.js";import"./chunk-CexNj4yF.js";import{n as oe}from"./chunk-CAb85_vg.js";import"./chunk-DEwqY1NP.js";import{A as xe$1,An as ay,Ar as ne,At as Ne,B as $g,Bn as cr,Br as pi,Bt as R,C as Ue,Cn as _i,Cr as ma,Ct as Kh,Di as ya,E as We,Er as my,Fi as m,Hr as q,Ir as p,It as QI,J as Cd,Jn as fy,Jr as rm,Jt as Sd,Ln as cS,Mr as ny,Ni as zi,Nr as oC,Oi as ye,On as af,Or as na,Ot as MW,Pi as l,Pn as bt,Q as Dy,Qn as g_,Si as xn,Sn as _d,Sr as mI,St as Kd,Tn as _y,Tt as Lh,Un as fI,Ur as qe,V as $i,Vr as py,W as At$1,X as Dc,Xr as sD,Xt as TI,Yn as gI,Yr as ro,Zr as sy,Zt as Td,_ as Fn,_r as ky,ai as uI,an as Xd,at as Ee,bi as wt,bt as Jy,c as i,ci as uo,cn as Xr,cr as hy,dr as ir,dt as Ga,ei as t_,en as UI,er as ge,f as e,ft as Ge,gi as wI,gr as k,hi as vy,it as Ed,j as yn,ji as yy,jn as bI,kn as at,lt as F,n as Pt$1,ni as tr,nn as W,o as ee,ot as Ei,pi as vf,pr as jh,qr as rf,ri as ty,rn as X,s as re$1,sr as hr,st as En,ti as tn$1,vr as lS,vt as J,w as Ut,wn as _n,wr as mf,xn as _a,yi as we,yn as _$1,z as $M,zr as pf}from"./main-FROYB7AO.js";import{t as yt}from"./chunk-BalzhxpL.js";import{i as ee$1,n as Ge$1,r as Wt$1,t as Ce$1}from"./chunk-m9D7xk50.js";import{n as S,t as I$1}from"./chunk-BIXJGf2J.js";var Rt=`7.30.1`;var Pt=`https://github.com/andrew2020wit/foreign-reader`;var Ce=new _$1(`MAT_MENU_PANEL`);var U=(()=>{class i{_isAnchor;_elementRef=p(J);_document=p(k);_focusMonitor=p(t_);_parentMenu=p(Ce,{optional:!0});_changeDetectorRef=p(Jy);role=`menuitem`;disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new R;_focused=new R;_highlighted=!1;_triggersSubmenu=!1;constructor(){p(En).load(Ut),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName===`A`}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?`-1`:`0`}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_preventDisabledLink(e){this._isAnchor&&this.disabled&&e.preventDefault()}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll(`mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp`);for(let n=0;n<t.length;n++)t[n].remove();return e.textContent?.trim()||``}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[[[`mat-icon`],[``,`matMenuItemIcon`,``]],`*`],t=[`mat-icon, [matMenuItemIcon]`,`*`];function n(o,a){o&1&&(Kh(),na(0,`svg`,2),ay(1,`polygon`,3),Ed())}return Xr({type:i,selectors:[[``,`mat-menu-item`,``]],hostAttrs:[1,`mat-mdc-menu-item`,`mat-focus-indicator`],hostVars:12,hostBindings:function(a,r){a&1&&hy(`click`,function(p){return r._checkDisabled(p)})(`auxclick`,function(p){return r._preventDisabledLink(p)})(`contextmenu`,function(p){return r._preventDisabledLink(p)})(`dragstart`,function(p){return r._preventDisabledLink(p)})(`mouseenter`,function(){return r._handleMouseEnter()}),a&2&&(_d(`role`,r.role)(`tabindex`,r._getTabIndex())(`aria-disabled`,r._getAriaDisabled())(`disabled`,r._getDisabled()),Sd(`mat-mdc-menu-item-highlighted`,r._highlighted)(`mat-mdc-menu-item-submenu-trigger`,r._triggersSubmenu)(`mat-mdc-menu-item-disabled`,r.disabled)(`mat-mdc-menu-item-disabled-interactive`,r.disabledInteractive))},inputs:{role:`role`,disabled:[2,`disabled`,`disabled`,qe],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,qe],disableRipple:[2,`disableRipple`,`disableRipple`,qe]},exportAs:[`matMenuItem`],ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-mdc-menu-item-text`],[`matRipple`,``,1,`mat-mdc-menu-ripple`,3,`matRippleDisabled`,`matRippleTrigger`],[`viewBox`,`0 0 5 10`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-menu-submenu-icon`],[`points`,`0,0 5,5 0,10`]],template:function(a,r){a&1&&(my(e),yy(0),na(1,`span`,0),yy(2,1),Ed(),ay(3,`div`,1),uI(4,n,2,0,`svg`,2)),a&2&&(rm(3),sy(`matRippleDisabled`,r.disableRipple||r.disabled)(`matRippleTrigger`,r._getHostElement()),rm(),fI(r._triggersSubmenu?4:-1))},dependencies:[yn],encapsulation:2})})()}return i})();var Nt=new _$1(`MatMenuContent`);var At=(()=>{class i{_template=p(bt);_appRef=p(wt);_injector=p(W);_viewContainerRef=p(at);_document=p(k);_changeDetectorRef=p(Jy);_portal;_outlet;_attached=new R;attach(e={}){this._portal||(this._portal=new hr(this._template,this._viewContainerRef)),this.detach(),this._outlet||(this._outlet=new _i(this._document.createElement(`div`),this._appRef,this._injector));let t=this._template.elementRef.nativeElement;t.parentNode.insertBefore(this._outlet.outletElement,t),this._changeDetectorRef.markForCheck(),this._portal.attach(this._outlet,e),this._attached.next()}detach(){this._portal?.isAttached&&this._portal.detach()}ngOnDestroy(){this.detach(),this._outlet?.dispose()}static ɵfac=function(t){return new(t||i)};static ɵdir=ge({type:i,selectors:[[`ng-template`,`matMenuContent`,``]],features:[_a([{provide:Nt,useExisting:i}])]})}return i})();var Wt=new _$1(`mat-menu-default-options`,{providedIn:`root`,factory:()=>({overlapTrigger:!1,xPosition:`after`,yPosition:`below`,backdropClass:`cdk-overlay-transparent-backdrop`})});var xe=`_mat-menu-enter`;var re=`_mat-menu-exit`;var O=(()=>{class i{_elementRef=p(J);_changeDetectorRef=p(Jy);_injector=p(W);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=MW();_allItems;_directDescendantItems=new tr;_classList={};_panelAnimationState=`void`;_animationDone=new R;_isAnimating=Ge(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let t=this._previousPanelClass,n=l({},this._classList);t&&t.length&&t.split(` `).forEach(o=>{n[o]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(` `).forEach(o=>{n[o]=!0}),this._elementRef.nativeElement.className=``),this._classList=n}_previousPanelClass=``;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new X;close=this.closed;panelId=p(pi).getId(`mat-menu-panel-`);constructor(){let e=p(Wt);this.overlayPanelClass=e.overlayPanelClass||``,this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new rf(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit(`tab`)),this._directDescendantItems.changes.pipe(uo(this._directDescendantItems),zi(e=>sD(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState===`enter`&&t.activeItem?._hasFocus()){let n=e.toArray(),o=Math.max(0,Math.min(n.length-1,t.activeItemIndex||0));n[o]&&!n[o].disabled?t.setActiveItem(o):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(uo(this._directDescendantItems),zi(t=>sD(...t.map(n=>n._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,n=this._keyManager;switch(t){case 27:Ga(e)||(e.preventDefault(),this.closed.emit(`keydown`));break;case 37:this.parentMenu&&this.direction===`ltr`&&this.closed.emit(`keydown`);break;case 39:this.parentMenu&&this.direction===`rtl`&&this.closed.emit(`keydown`);break;default:(t===38||t===40)&&n.setFocusOrigin(`keyboard`),n.onKeydown(e);return}}focusFirstItem(e=`program`){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=ir(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let n=this._keyManager;n.setFocusOrigin(e).setFirstItemActive(),!n.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=m(l({},this._classList),{"mat-menu-before":e===`before`,"mat-menu-after":e===`after`,"mat-menu-above":t===`above`,"mat-menu-below":t===`below`}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===re;(t||e===xe)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?`void`:`enter`),this._isAnimating.set(!1))}_onAnimationStart(e){(e===xe||e===re)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?`enter`:`void`,e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(re),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?xe:re)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(uo(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest(`[role="menu"]`)),e}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`*`];function t(n,o){if(n&1){let a=bI();ma(0,`div`,0),py(`click`,function(){Lh(a);let u=wI();return jh(u.closed.emit(`click`))})(`animationstart`,function(u){Lh(a);let p=wI();return jh(p._onAnimationStart(u.animationName))})(`animationend`,function(u){Lh(a);let p=wI();return jh(p._onAnimationDone(u.animationName))})(`animationcancel`,function(u){Lh(a);let p=wI();return jh(p._onAnimationDone(u.animationName))}),ma(1,`div`,1),yy(2),ya()()}if(n&2){let a=wI();UI(a._classList),Sd(`mat-menu-panel-animations-disabled`,a._animationsDisabled)(`mat-menu-panel-exit-animation`,a._panelAnimationState===`void`)(`mat-menu-panel-animating`,a._isAnimating()),fy(`id`,a.panelId),_d(`aria-label`,a.ariaLabel||null)(`aria-labelledby`,a.ariaLabelledby||null)(`aria-describedby`,a.ariaDescribedby||null)}}return Xr({type:i,selectors:[[`mat-menu`]],contentQueries:function(o,a,r){if(o&1&&vy(r,Nt,5)(r,U,5)(r,U,4),o&2){let u;_y(u=Dy())&&(a.lazyContent=u.first),_y(u=Dy())&&(a._allItems=u),_y(u=Dy())&&(a.items=u)}},viewQuery:function(o,a){if(o&1&&Cd(bt,5),o&2){let r;_y(r=Dy())&&(a.templateRef=r.first)}},hostVars:3,hostBindings:function(o,a){o&2&&_d(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null)},inputs:{backdropClass:`backdropClass`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],xPosition:`xPosition`,yPosition:`yPosition`,overlapTrigger:[2,`overlapTrigger`,`overlapTrigger`,qe],hasBackdrop:[2,`hasBackdrop`,`hasBackdrop`,n=>n==null?null:qe(n)],panelClass:[0,`class`,`panelClass`],classList:`classList`},outputs:{closed:`closed`,close:`close`},exportAs:[`matMenu`],features:[_a([{provide:Ce,useExisting:i}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`tabindex`,`-1`,`role`,`menu`,1,`mat-mdc-menu-panel`,3,`click`,`animationstart`,`animationend`,`animationcancel`,`id`],[1,`mat-mdc-menu-content`]],template:function(o,a){o&1&&(my(),ny(0,t,3,12,`ng-template`))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--%NS%mat-menu-item-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-menu-item-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-menu-item-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-menu-item-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-menu-item-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--%NS%mat-menu-container-shape, var(--%NS%mat-sys-corner-extra-small));
  background-color: var(--%NS%mat-menu-container-color, var(--%NS%mat-sys-surface-container));
  box-shadow: var(--%NS%mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--%NS%mat-menu-divider-color, var(--%NS%mat-sys-surface-variant));
  margin-bottom: var(--%NS%mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--%NS%mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--%NS%mat-menu-item-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--%NS%mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding-left: var(--%NS%mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--%NS%mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--%NS%mat-menu-item-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--%NS%mat-menu-item-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled], .mat-mdc-menu-item.mat-mdc-menu-item-disabled {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after, .mat-mdc-menu-item.mat-mdc-menu-item-disabled::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--%NS%mat-menu-item-spacing, 12px);
  height: var(--%NS%mat-menu-item-icon-size, 24px);
  width: var(--%NS%mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--%NS%mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--%NS%mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--%NS%mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--%NS%mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--%NS%mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--%NS%mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2})})()}return i})();var Qt=new _$1(`mat-menu-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=p(W);return()=>pf(i)}});var E=/* @__PURE__ */ new WeakMap;var Kt=(()=>{class i{_canHaveBackdrop;_element=p(J);_viewContainerRef=p(at);_menuItemInstance=p(U,{optional:!0,self:!0});_dir=p(ro,{optional:!0});_focusMonitor=p(t_);_ngZone=p(F);_injector=p(W);_scrollStrategy=p(Qt);_changeDetectorRef=p(Jy);_animationsDisabled=MW();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=q.EMPTY;_menuCloseSubscription=q.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t===`click`||t===`tab`)&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=p(Ce,{optional:!0});this._parentMaterialMenu=t instanceof O?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&E.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let n=E.get(t);E.set(t,this),n&&n!==this&&n._closeMenu();let o=this._createOverlay(t),a=o.getConfig(),r=a.positionStrategy;this._setPosition(t,r),this._canHaveBackdrop?a.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:a.hasBackdrop=t.hasBackdrop??!1,o.hasAttached()||(o.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||`program`),this._setIsMenuOpen(!0),t instanceof O&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(xn(t.close)).subscribe(()=>{r.withLockedPosition(!1).reapplyLastPosition(),r.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,n=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),n instanceof O&&this._ownsMenu(n)?(this._pendingRemoval=n._animationDone.pipe(At$1(1)).subscribe(()=>{t.detach(),E.has(n)||n.lazyContent?.detach()}),n._setIsOpen(!1)):(t.detach(),n?.lazyContent?.detach()),n&&this._ownsMenu(n)&&E.delete(n),this.restoreFocus&&(e===`keydown`||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=vf(this._injector,t),this._overlayRef.keydownEvents().subscribe(n=>{this._menu instanceof O&&this._menu._handleKeydown(n)})}return this._overlayRef}_getOverlayConfig(e){return new Ei({positionStrategy:mf(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(`.mat-menu-panel, .mat-mdc-menu-panel`),backdropClass:e.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||`ltr`,disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(n=>{this._ngZone.run(()=>{let o=n.connectionPair.overlayX===`start`?`after`:`before`,a=n.connectionPair.overlayY===`top`?`below`:`above`;e.setPositionClasses(o,a)})})}_setPosition(e,t){let[n,o]=e.xPosition===`before`?[`end`,`start`]:[`start`,`end`],[a,r]=e.yPosition===`above`?[`bottom`,`top`]:[`top`,`bottom`],[u,p]=[a,r],[se,me]=[n,o],N=0;if(this._triggersSubmenu()){if(me=n=e.xPosition===`before`?`start`:`end`,o=se=n===`end`?`start`:`end`,this._parentMaterialMenu){if(this._parentInnerPadding==null){let Se=this._parentMaterialMenu.items.first;this._parentInnerPadding=Se?Se._getHostElement().offsetTop:0}N=a===`bottom`?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(u=a===`top`?`bottom`:`top`,p=r===`top`?`bottom`:`top`);t.withPositions([{originX:n,originY:u,overlayX:se,overlayY:a,offsetY:N},{originX:o,originY:u,overlayX:me,overlayY:a,offsetY:N},{originX:n,originY:p,overlayX:se,overlayY:r,offsetY:-N},{originX:o,originY:p,overlayX:me,overlayY:r,offsetY:-N}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),n=this._parentMaterialMenu?this._parentMaterialMenu.closed:tn$1(),o=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Ee(a=>this._menuOpen&&a!==this._menuItemInstance)):tn$1();return sD(e,n,o,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new hr(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return E.get(e)===this}_triggerIsAriaDisabled(){return qe(this._element.nativeElement.getAttribute(`aria-disabled`))}static ɵfac=function(t){oC()};static ɵdir=ge({type:i})}return i})();var Bt=(()=>{class i extends Kt{_cleanupTouchstart;_hoverSubscription=q.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new X;onMenuOpen=this.menuOpened;menuClosed=new X;onMenuClose=this.menuClosed;constructor(){super(!0);let e=p(_n);this._cleanupTouchstart=e.listen(this._element.nativeElement,`touchstart`,t=>{Xd(t)||(this._openedBy=`touch`)},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){Kd(e)||(this._openedBy=e.button===0?`mouse`:void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy=`keyboard`),this.triggersSubmenu()&&(t===39&&this.dir===`ltr`||t===37&&this.dir===`rtl`)&&(this._openedBy=`keyboard`,this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!==`void`&&(this._openedBy=`mouse`,this._openMenu(!1))}))}static ɵfac=function(t){return new(t||i)};static ɵdir=ge({type:i,selectors:[[``,`mat-menu-trigger-for`,``],[``,`matMenuTriggerFor`,``]],hostAttrs:[1,`mat-mdc-menu-trigger`],hostVars:3,hostBindings:function(t,n){t&1&&hy(`click`,function(a){return n._handleClick(a)})(`mousedown`,function(a){return n._handleMousedown(a)})(`keydown`,function(a){return n._handleKeydown(a)}),t&2&&_d(`aria-haspopup`,n.menu?`menu`:null)(`aria-expanded`,n.menuOpen)(`aria-controls`,n.menuOpen?n.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,`mat-menu-trigger-for`,`_deprecatedMatMenuTriggerFor`],menu:[0,`matMenuTriggerFor`,`menu`],menuData:[0,`matMenuTriggerData`,`menuData`],restoreFocus:[0,`matMenuTriggerRestoreFocus`,`restoreFocus`]},outputs:{menuOpened:`menuOpened`,onMenuOpen:`onMenuOpen`,menuClosed:`menuClosed`,onMenuClose:`onMenuClose`},exportAs:[`matMenuTrigger`],features:[cr]})}return i})();var Ft=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=Ne({type:i});static ɵinj=we({imports:[$M,af,g_]})}return i})();var Vt=(()=>{class i{constructor(){this.messages=We,this.bookImportService=p(rr),this.accept=gn.join(`,`)}async importBooks(e){let t=[...e.files??[]];e.value=``,await this.bookImportService.importFiles(t)}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=Xr({type:i,selectors:[[`app-import-book`]],decls:6,vars:2,consts:[[`fileInput`,``],[`mat-flat-button`,``,3,`click`],[`type`,`file`,`multiple`,``,1,`hidden-file-input`,3,`change`,`accept`]],template:function(t,n){if(t&1){let o=bI();na(0,`button`,1),hy(`click`,function(){Lh(o);let r=TI(5);return jh(r.click())}),na(1,`mat-icon`),QI(2,`folder_open`),Ed(),QI(3),Ed(),na(4,`input`,2,0),hy(`change`,function(){Lh(o);let r=TI(5);return jh(n.importBooks(r))}),Ed()}t&2&&(rm(3),Td(` `,n.messages().home.importBook,`
`),rm(),sy(`accept`,n.accept))},dependencies:[I$1,Fn,Ce$1,Wt$1],encapsulation:2})}}return i})();var qt=i=>[`/book`,i];var Zt=(i,f)=>({book:i,actionsButton:f});var Jt=(i,f)=>[`/`,i,f];var en=(i,f)=>f.id;function tn(i,f){if(i&1&&(na(0,`p`,5),QI(1),Ed()),i&2){let e=wI();rm(),ky(e.messages().home.booksCannotBeRead)}}function nn(i,f){if(i&1&&(na(0,`li`,9)(1,`a`,10),QI(2),Ed(),na(3,`button`,11,1)(5,`mat-icon`),QI(6,`more_vert`),Ed()()()),i&2){let e=f.$implicit,t=TI(4),n=wI(2),o=TI(9);rm(),sy(`routerLink`,cS(5,qt,e.id)),rm(),ky(e.title),rm(),sy(`matMenuTriggerFor`,o)(`matMenuTriggerData`,lS(7,Zt,e,t)),_d(`aria-label`,n.messages().home.bookActions(e.title))}}function an(i,f){if(i&1&&(na(0,`ul`,6),gI(1,nn,7,10,`li`,9,en),Ed()),i&2){let e=wI();_d(`aria-label`,e.messages().home.books),rm(),mI(e.booksTitles())}}function on(i,f){if(i&1&&(na(0,`p`,7),QI(1),Ed()),i&2){let e=wI();rm(),ky(e.messages().home.noBooks)}}function rn(i,f){if(i&1){let e=bI();na(0,`a`,12)(1,`mat-icon`),QI(2,`edit`),Ed(),QI(3),Ed(),na(4,`button`,13),hy(`click`,function(){let n=Lh(e).book,o=wI();return jh(o.export(n.id))}),na(5,`mat-icon`),QI(6,`download`),Ed(),QI(7),Ed(),na(8,`button`,14),hy(`click`,function(){let n=Lh(e),o=n.book,a=n.actionsButton,r=wI();return jh(r.delete(o,a))}),na(9,`mat-icon`),QI(10,`delete`),Ed(),QI(11),Ed()}if(i&2){let e=f.book,t=wI();sy(`routerLink`,lS(4,Jt,t.RoutesEnum.BookEditor,e.id)),rm(3),Td(` `,t.messages().home.editBook,` `),rm(4),Td(` `,t.messages().home.exportBook,` `),rm(4),Td(` `,t.messages().common.delete,` `)}}var zt=(()=>{class i$1{constructor(){this.messages=We,this.bookService=p(Ue),this.loader=p(re$1),this.infoService=p(ee),this.exportImportService=p(oe),this.confirmService=p($),this.bookImportService=p(rr),this.destroyRef=p(ye),this.RoutesEnum=i,this.booksTitles=Ge([]),this.areTitlesLoaded=Ge(!1),this.hasReadingError=Ge(!1)}ngOnInit(){this.setTitles(),this.bookImportService.booksAdded$.pipe(xe$1(this.destroyRef)).subscribe(()=>this.setTitles())}setTitles(){this.loader.topOn(),this.bookService.getAllTitles$().pipe(At$1(1)).subscribe({next:e=>{this.booksTitles.set(e.sort((t,n)=>(n.lastOpenedTime||0)-(t.lastOpenedTime||0))),this.areTitlesLoaded.set(!0),this.hasReadingError.set(!1),this.loader.topOff()},error:e=>{this.hasReadingError.set(!0),this.loader.topOff(),console.error(e)}})}delete(e,t){this.confirmService.confirm$({title:We().home.deleteBookTitle,text:We().home.deleteBookText(e.title),confirmLabel:We().common.delete},t).pipe(Ee(Boolean)).subscribe(()=>this.exportAndDelete(e,t))}exportAndDelete(e,t){this.loader.topOn(),this.exportImportService.export$(e.id).pipe(ne(()=>!0),Dc(n=>(console.error(n),this.loader.topOff(),this.confirmDeletionWithoutCopy$(e,t))),Ee(Boolean),zi(()=>this.bookService.delete$(e.id)),$i(()=>this.loader.topOff())).subscribe({next:()=>{this.infoService.show(We().home.bookIsDeleted),this.setTitles()},error:n=>{this.infoService.error(We().home.bookIsNotDeleted),console.error(n)}})}confirmDeletionWithoutCopy$(e,t){return this.confirmService.confirm$({title:We().home.deleteWithoutCopyTitle,text:We().home.deleteWithoutCopyText(e.title),confirmLabel:We().home.deleteWithoutCopy},t)}export(e){this.exportImportService.export(e)}static{this.ɵfac=function(t){return new(t||i$1)}}static{this.ɵcmp=Xr({type:i$1,selectors:[[`app-books`]],decls:11,vars:3,consts:[[`bookMenu`,`matMenu`],[`actionsButton`,``],[1,`page-card`],[1,`header`],[1,`card-title`],[`role`,`alert`,1,`info-text`],[1,`books`],[1,`info-text`],[`matMenuContent`,``],[1,`book`],[`mat-button`,``,1,`book-link`,`primary-button`,3,`routerLink`],[`mat-icon-button`,``,3,`matMenuTriggerFor`,`matMenuTriggerData`],[`mat-menu-item`,``,3,`routerLink`],[`mat-menu-item`,``,3,`click`],[`mat-menu-item`,``,1,`delete-item`,3,`click`]],template:function(t,n){t&1&&(na(0,`mat-card`,2)(1,`div`,3)(2,`h2`,4),QI(3),Ed(),ay(4,`app-import-book`),Ed(),uI(5,tn,2,1,`p`,5),uI(6,an,3,1,`ul`,6)(7,on,2,1,`p`,7),Ed(),na(8,`mat-menu`,null,0),ty(10,rn,12,7,`ng-template`,8),Ed()),t&2&&(rm(3),ky(n.messages().home.books),rm(2),fI(n.hasReadingError()?5:-1),rm(),fI(n.booksTitles().length?6:n.areTitlesLoaded()?7:-1))},dependencies:[_,I,Pt$1,I$1,Fn,S,Ce$1,Wt$1,Ft,O,U,At,Bt,Vt],styles:[`[_nghost-%COMP%]{display:block}.header[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--%NS%padding-small);margin-bottom:var(--%NS%padding-main)}.header[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%]{margin:0}.books[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-small);margin:0;padding:0;list-style:none}.book[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:var(--%NS%padding-small)}.book[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:none}@media(width>600px){.book[_ngcontent-%COMP%] + .book[_ngcontent-%COMP%]{padding-top:var(--%NS%padding-small);border-top:1px solid var(--%NS%mat-sys-outline-variant)}}.book-link[_ngcontent-%COMP%]{--%NS%book-link-padding: 12px;min-width:0;height:auto;min-height:40px;margin-inline-start:calc(-1 * var(--%NS%book-link-padding));padding:var(--%NS%padding-small) var(--%NS%book-link-padding);text-align:start;white-space:normal;overflow-wrap:anywhere}.delete-item[_ngcontent-%COMP%]{--%NS%mat-menu-item-icon-color: var(--%NS%color-warn)}`]})}}return i$1})();var ki=(()=>{class i$2{constructor(){this.messages=We,this.appVersion=Rt,this.RoutesEnum=i,this.appTitle=e,this.homeSiteUrl=Pt}static{this.ɵfac=function(t){return new(t||i$2)}}static{this.ɵcmp=Xr({type:i$2,selectors:[[`app-home`]],decls:14,vars:11,consts:[[1,`app-page`],[`hideHomeLink`,``,3,`title`,`details`],[`mat-icon-button`,``,1,`primary-button`,3,`routerLink`,`matTooltip`],[`mat-icon-button`,``,`target`,`_blank`,1,`primary-button`,3,`href`,`matTooltip`],[1,`copyright`]],template:function(t,n){t&1&&(na(0,`div`,0)(1,`app-page-header`,1)(2,`a`,2)(3,`mat-icon`),QI(4,`menu_book`),Ed()(),na(5,`a`,3)(6,`mat-icon`),QI(7,`info`),Ed()(),na(8,`a`,2)(9,`mat-icon`),QI(10,`settings`),Ed()()(),ay(11,`app-books`),na(12,`footer`,4),QI(13,`Copyright (c) 2023-2026 Andrii Faurash`),Ed()()),t&2&&(rm(),sy(`title`,n.appTitle)(`details`,`v `+n.appVersion),rm(),sy(`routerLink`,`/`+n.RoutesEnum.DictionaryViewer)(`matTooltip`,n.messages().home.dictionary),_d(`aria-label`,n.messages().home.dictionary),rm(3),sy(`href`,n.homeSiteUrl,$g)(`matTooltip`,n.messages().home.about),_d(`aria-label`,n.messages().home.about),rm(3),sy(`routerLink`,`/`+n.RoutesEnum.Settings)(`matTooltip`,n.messages().home.settings),_d(`aria-label`,n.messages().home.settings))},dependencies:[I$1,S,Pt$1,zt,Ce$1,Wt$1,Ge$1,ee$1,yt],styles:[`.copyright[_ngcontent-%COMP%]{text-align:center;font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}`]})}}return i$2})();export{ki as HomeComponent};