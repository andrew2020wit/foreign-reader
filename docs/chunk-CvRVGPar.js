import{n as oe,t as lo}from"./chunk-BljY_d1m.js";import{$r as we,A as AC,At as LS,Bn as dy,Br as tm,Bt as Od,Cn as Zh,Cr as p,E as $I,En as _e,Et as KI,Fr as se,Gn as ff,Gr as v,Gt as Q_,Hn as ee,Hr as uc,Ht as P$1,Ir as so,J as Cf,Jn as gm,Kn as fy,L as At$2,Ln as cr,Lr as sp,Lt as Ny,Mr as rn,Nn as bi,On as a_,Or as qi,Ot as Kr,Pn as by,Pr as sa,Pt as My,Q as Df,Rr as st,Si as i,St as Iy,Tn as _a,Un as es,Vn as eS,Vt as On,Wr as uo,Xn as hf,Y as Ci,Yr as vi,Z as Da,Zr as vy,_ as un,_i as zt,_n as Y_,_t as H_,bi as l,bt as IS,c as ut,ci as xd,cn as UI,en as SD,fn as Vd,fr as le,gi as yy,gr as m_,h as Vn,hi as ye$1,ii as x,in as Sy,ir,it as Ey,jr as r3,jt as Ld,k as $y,kt as LI,l as At$1,ln as VI,mr as lv,n as Pt,ni as wt,nn as Se,nr as ii,o as ke,p as Pn,pt as Ge,qn as gS,qr as ve,ri as wy,rt as En,s as kt,si as x_,sn as Ty,sr as k,st as FS,ti as wn,tn as Sc,tt as Ea,ur as lN,ut as G,vn as Yh,xi as e,xn as ZI,yi as k$1,yr as nr,zr as te}from"./main-MSMAT5UL.js";import"./chunk-RVK-41bc.js";import"./chunk-KSjxH2Cc.js";import{n as _,t as I}from"./chunk-BiSM-n-X.js";import{t as M}from"./chunk-BZeWOTyZ.js";import{t as xt}from"./chunk-BekvJ8Z4.js";import{t as W}from"./chunk-B9uIXtZ-.js";import{i as ee$1,n as Ge$1,r as Wt$1,t as Ce}from"./chunk-CLov7S0N.js";import{n as S,t as I$1}from"./chunk-DywZGyLz.js";import"./chunk-Ba-PI_Uz.js";var Dt=`7.20.0`;var Tt=`https://github.com/andrew2020wit/foreign-reader`;var ye=new v(`MAT_MENU_PANEL`);var V=(()=>{class i{_isAnchor;_elementRef=p(se);_document=p(k);_focusMonitor=p(m_);_parentMenu=p(ye,{optional:!0});_changeDetectorRef=p(lv);role=`menuitem`;disabled=!1;disabledInteractive=!1;disableRipple=!1;_hovered=new x;_focused=new x;_highlighted=!1;_triggersSubmenu=!1;constructor(){p(wn).load(At$1),this._parentMenu?.addItem?.(this),this._isAnchor=this._elementRef.nativeElement.tagName===`A`}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled&&!this.disabledInteractive?`-1`:`0`}_getAriaDisabled(){return this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabled(){return this.disabledInteractive||!this.disabled?null:!0}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_preventDisabledLink(e){this._isAnchor&&this.disabled&&e.preventDefault()}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll(`mat-icon, .material-icons, .material-symbols-outlined, .material-symbols-rounded, .material-symbols-sharp`);for(let n=0;n<t.length;n++)t[n].remove();return e.textContent?.trim()||``}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[[[`mat-icon`],[``,`matMenuItemIcon`,``]],`*`],t=[`mat-icon, [matMenuItemIcon]`,`*`];function n(o,a){o&1&&(sp(),sa(0,`svg`,2),vy(1,`polygon`,3),Od())}return Kr({type:i,selectors:[[``,`mat-menu-item`,``]],hostAttrs:[1,`mat-mdc-menu-item`,`mat-focus-indicator`],hostVars:12,hostBindings:function(a,r){a&1&&by(`click`,function(d){return r._checkDisabled(d)})(`auxclick`,function(d){return r._preventDisabledLink(d)})(`contextmenu`,function(d){return r._preventDisabledLink(d)})(`dragstart`,function(d){return r._preventDisabledLink(d)})(`mouseenter`,function(){return r._handleMouseEnter()}),a&2&&(xd(`role`,r.role)(`tabindex`,r._getTabIndex())(`aria-disabled`,r._getAriaDisabled())(`disabled`,r._getDisabled()),Vd(`mat-mdc-menu-item-highlighted`,r._highlighted)(`mat-mdc-menu-item-submenu-trigger`,r._triggersSubmenu)(`mat-mdc-menu-item-disabled`,r.disabled)(`mat-mdc-menu-item-disabled-interactive`,r.disabledInteractive))},inputs:{role:`role`,disabled:[2,`disabled`,`disabled`,ii],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ii],disableRipple:[2,`disableRipple`,`disableRipple`,ii]},exportAs:[`matMenuItem`],ngContentSelectors:t,decls:5,vars:3,consts:[[1,`mat-mdc-menu-item-text`],[`matRipple`,``,1,`mat-mdc-menu-ripple`,3,`matRippleDisabled`,`matRippleTrigger`],[`viewBox`,`0 0 5 10`,`focusable`,`false`,`aria-hidden`,`true`,1,`mat-mdc-menu-submenu-icon`],[`points`,`0,0 5,5 0,10`]],template:function(a,r){a&1&&(Iy(e),Sy(0),sa(1,`span`,0),Sy(2,1),Od(),vy(3,`div`,1),LI(4,n,2,0,`svg`,2)),a&2&&(gm(3),yy(`matRippleDisabled`,r.disableRipple||r.disabled)(`matRippleTrigger`,r._getHostElement()),gm(),VI(r._triggersSubmenu?4:-1))},dependencies:[un],encapsulation:2})})()}return i})();var Et=new v(`MatMenuContent`);var Ot=(()=>{class i{_template=p(zt);_appRef=p(st);_injector=p(G);_viewContainerRef=p(wt);_document=p(k);_changeDetectorRef=p(lv);_portal;_outlet;_attached=new x;attach(e={}){this._portal||(this._portal=new so(this._template,this._viewContainerRef)),this.detach(),this._outlet||(this._outlet=new Ci(this._document.createElement(`div`),this._appRef,this._injector));let t=this._template.elementRef.nativeElement;t.parentNode.insertBefore(this._outlet.outletElement,t),this._changeDetectorRef.markForCheck(),this._portal.attach(this._outlet,e),this._attached.next()}detach(){this._portal?.isAttached&&this._portal.detach()}ngOnDestroy(){this.detach(),this._outlet?.dispose()}static ɵfac=function(t){return new(t||i)};static ɵdir=we({type:i,selectors:[[`ng-template`,`matMenuContent`,``]],features:[Ea([{provide:Et,useExisting:i}])]})}return i})();var $t=new v(`mat-menu-default-options`,{providedIn:`root`,factory:()=>({overlapTrigger:!1,xPosition:`after`,yPosition:`below`,backdropClass:`cdk-overlay-transparent-backdrop`})});var be=`_mat-menu-enter`;var ne=`_mat-menu-exit`;var R=(()=>{class i{_elementRef=p(se);_changeDetectorRef=p(lv);_injector=p(G);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=r3();_allItems;_directDescendantItems=new nr;_classList={};_panelAnimationState=`void`;_animationDone=new x;_isAnimating=Ge(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;get panelClass(){return this._previousPanelClass}set panelClass(e){let t=this._previousPanelClass,n=k$1({},this._classList);t&&t.length&&t.split(` `).forEach(o=>{n[o]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(` `).forEach(o=>{n[o]=!0}),this._elementRef.nativeElement.className=``),this._classList=n}_previousPanelClass=``;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new ve;close=this.closed;panelId=p(vi).getId(`mat-menu-panel-`);constructor(){let e=p($t);this.overlayPanelClass=e.overlayPanelClass||``,this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Df(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd().skipPredicate(e=>e.disabled&&!e.disabledInteractive),this._keyManager.tabOut.subscribe(()=>this.closed.emit(`tab`)),this._directDescendantItems.changes.pipe(uo(this._directDescendantItems),qi(e=>SD(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState===`enter`&&t.activeItem?._hasFocus()){let n=e.toArray(),o=Math.max(0,Math.min(n.length-1,t.activeItemIndex||0));n[o]&&!n[o].disabled?t.setActiveItem(o):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(uo(this._directDescendantItems),qi(t=>SD(...t.map(n=>n._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,n=this._keyManager;switch(t){case 27:a_(e)||(e.preventDefault(),this.closed.emit(`keydown`));break;case 37:this.parentMenu&&this.direction===`ltr`&&this.closed.emit(`keydown`);break;case 39:this.parentMenu&&this.direction===`rtl`&&this.closed.emit(`keydown`);break;default:(t===38||t===40)&&n.setFocusOrigin(`keyboard`),n.onKeydown(e);return}}focusFirstItem(e=`program`){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=ir(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let n=this._keyManager;n.setFocusOrigin(e).setFirstItemActive(),!n.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=l(k$1({},this._classList),{"mat-menu-before":e===`before`,"mat-menu-after":e===`after`,"mat-menu-above":t===`above`,"mat-menu-below":t===`below`}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===ne;(t||e===be)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?`void`:`enter`),this._isAnimating.set(!1))}_onAnimationStart(e){(e===be||e===ne)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?`enter`:`void`,e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(ne),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?be:ne)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(uo(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest(`[role="menu"]`)),e}static ɵfac=function(t){return new(t||i)};static ɵcmp=(function(){let e=[`*`];function t(n,o){if(n&1){let a=ZI();_a(0,`div`,0),wy(`click`,function(){Yh(a);let c=KI();return Zh(c.closed.emit(`click`))})(`animationstart`,function(c){Yh(a);let d=KI();return Zh(d._onAnimationStart(c.animationName))})(`animationend`,function(c){Yh(a);let d=KI();return Zh(d._onAnimationDone(c.animationName))})(`animationcancel`,function(c){Yh(a);let d=KI();return Zh(d._onAnimationDone(c.animationName))}),_a(1,`div`,1),Sy(2),Da()()}if(n&2){let a=KI();gS(a._classList),Vd(`mat-menu-panel-animations-disabled`,a._animationsDisabled)(`mat-menu-panel-exit-animation`,a._panelAnimationState===`void`)(`mat-menu-panel-animating`,a._isAnimating()),Ey(`id`,a.panelId),xd(`aria-label`,a.ariaLabel||null)(`aria-labelledby`,a.ariaLabelledby||null)(`aria-describedby`,a.ariaDescribedby||null)}}return Kr({type:i,selectors:[[`mat-menu`]],contentQueries:function(o,a,r){if(o&1&&Ty(r,Et,5)(r,V,5)(r,V,4),o&2){let c;My(c=Ny())&&(a.lazyContent=c.first),My(c=Ny())&&(a._allItems=c),My(c=Ny())&&(a.items=c)}},viewQuery:function(o,a){if(o&1&&Ld(zt,5),o&2){let r;My(r=Ny())&&(a.templateRef=r.first)}},hostVars:3,hostBindings:function(o,a){o&2&&xd(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null)},inputs:{backdropClass:`backdropClass`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],xPosition:`xPosition`,yPosition:`yPosition`,overlapTrigger:[2,`overlapTrigger`,`overlapTrigger`,ii],hasBackdrop:[2,`hasBackdrop`,`hasBackdrop`,n=>n==null?null:ii(n)],panelClass:[0,`class`,`panelClass`],classList:`classList`},outputs:{closed:`closed`,close:`close`},exportAs:[`matMenu`],features:[Ea([{provide:ye,useExisting:i}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`tabindex`,`-1`,`role`,`menu`,1,`mat-mdc-menu-panel`,3,`click`,`animationstart`,`animationend`,`animationcancel`,`id`],[1,`mat-mdc-menu-content`]],template:function(o,a){o&1&&(Iy(),fy(0,t,3,12,`ng-template`))},styles:[`mat-menu {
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
`],encapsulation:2})})()}return i})();var Ut=new v(`mat-menu-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=p(G);return()=>H_(i)}});var P=/* @__PURE__ */ new WeakMap;var Wt=(()=>{class i{_canHaveBackdrop;_element=p(se);_viewContainerRef=p(wt);_menuItemInstance=p(V,{optional:!0,self:!0});_dir=p(bi,{optional:!0});_focusMonitor=p(m_);_ngZone=p(P$1);_injector=p(G);_scrollStrategy=p(Ut);_changeDetectorRef=p(lv);_animationsDisabled=r3();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=ee.EMPTY;_menuCloseSubscription=ee.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e?(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t===`click`||t===`tab`)&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})):this._destroyMenu(),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=p(ye,{optional:!0});this._parentMaterialMenu=t instanceof R?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&P.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value===`rtl`?`rtl`:`ltr`}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let n=P.get(t);P.set(t,this),n&&n!==this&&n._closeMenu();let o=this._createOverlay(t),a=o.getConfig(),r=a.positionStrategy;this._setPosition(t,r),this._canHaveBackdrop?a.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:a.hasBackdrop=t.hasBackdrop??!1,o.hasAttached()||(o.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||`program`),this._setIsMenuOpen(!0),t instanceof R&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(On(t.close)).subscribe(()=>{r.withLockedPosition(!1).reapplyLastPosition(),r.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,n=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),n instanceof R&&this._ownsMenu(n)?(this._pendingRemoval=n._animationDone.pipe(At$2(1)).subscribe(()=>{t.detach(),P.has(n)||n.lazyContent?.detach()}),n._setIsOpen(!1)):(t.detach(),n?.lazyContent?.detach()),n&&this._ownsMenu(n)&&P.delete(n),this.restoreFocus&&(e===`keydown`||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=Q_(this._injector,t),this._overlayRef.keydownEvents().subscribe(n=>{this._menu instanceof R&&this._menu._handleKeydown(n)})}return this._overlayRef}_getOverlayConfig(e){return new uc({positionStrategy:Y_(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(`.mat-menu-panel, .mat-mdc-menu-panel`),backdropClass:e.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||`ltr`,disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(n=>{this._ngZone.run(()=>{let o=n.connectionPair.overlayX===`start`?`after`:`before`,a=n.connectionPair.overlayY===`top`?`below`:`above`;e.setPositionClasses(o,a)})})}_setPosition(e,t){let[n,o]=e.xPosition===`before`?[`end`,`start`]:[`start`,`end`],[a,r]=e.yPosition===`above`?[`bottom`,`top`]:[`top`,`bottom`],[c,d]=[a,r],[ie,ae]=[n,o],E=0;if(this._triggersSubmenu()){if(ae=n=e.xPosition===`before`?`start`:`end`,o=ie=n===`end`?`start`:`end`,this._parentMaterialMenu){if(this._parentInnerPadding==null){let Me=this._parentMaterialMenu.items.first;this._parentInnerPadding=Me?Me._getHostElement().offsetTop:0}E=a===`bottom`?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(c=a===`top`?`bottom`:`top`,d=r===`top`?`bottom`:`top`);t.withPositions([{originX:n,originY:c,overlayX:ie,overlayY:a,offsetY:E},{originX:o,originY:c,overlayX:ae,overlayY:a,offsetY:E},{originX:n,originY:d,overlayX:ie,overlayY:r,offsetY:-E},{originX:o,originY:d,overlayX:ae,overlayY:r,offsetY:-E}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),n=this._parentMaterialMenu?this._parentMaterialMenu.closed:rn(),o=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Se(a=>this._menuOpen&&a!==this._menuItemInstance)):rn();return SD(e,n,o,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new so(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return P.get(e)===this}_triggerIsAriaDisabled(){return ii(this._element.nativeElement.getAttribute(`aria-disabled`))}static ɵfac=function(t){AC()};static ɵdir=we({type:i})}return i})();var At=(()=>{class i extends Wt{_cleanupTouchstart;_hoverSubscription=ee.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new ve;onMenuOpen=this.menuOpened;menuClosed=new ve;onMenuClose=this.menuClosed;constructor(){super(!0);let e=p(En);this._cleanupTouchstart=e.listen(this._element.nativeElement,`touchstart`,t=>{hf(t)||(this._openedBy=`touch`)},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){ff(e)||(this._openedBy=e.button===0?`mouse`:void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy=`keyboard`),this.triggersSubmenu()&&(t===39&&this.dir===`ltr`||t===37&&this.dir===`rtl`)&&(this._openedBy=`keyboard`,this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!==`void`&&(this._openedBy=`mouse`,this._openMenu(!1))}))}static ɵfac=function(t){return new(t||i)};static ɵdir=we({type:i,selectors:[[``,`mat-menu-trigger-for`,``],[``,`matMenuTriggerFor`,``]],hostAttrs:[1,`mat-mdc-menu-trigger`],hostVars:3,hostBindings:function(t,n){t&1&&by(`click`,function(a){return n._handleClick(a)})(`mousedown`,function(a){return n._handleMousedown(a)})(`keydown`,function(a){return n._handleKeydown(a)}),t&2&&xd(`aria-haspopup`,n.menu?`menu`:null)(`aria-expanded`,n.menuOpen)(`aria-controls`,n.menuOpen?n.menu?.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,`mat-menu-trigger-for`,`_deprecatedMatMenuTriggerFor`],menu:[0,`matMenuTriggerFor`,`menu`],menuData:[0,`matMenuTriggerData`,`menuData`],restoreFocus:[0,`matMenuTriggerRestoreFocus`,`restoreFocus`]},outputs:{menuOpened:`menuOpened`,onMenuOpen:`onMenuOpen`,menuClosed:`menuClosed`,onMenuClose:`onMenuClose`},exportAs:[`matMenuTrigger`],features:[cr]})}return i})();var Nt=(()=>{class i{static ɵfac=function(t){return new(t||i)};static ɵmod=ye$1({type:i});static ɵinj=le({imports:[lN,Cf,x_]})}return i})();var Lt=(()=>{class i{constructor(){this.bookImportService=p(lo),this.accept=oe.join(`,`)}async importBooks(e){let t=[...e.files??[]];e.value=``,await this.bookImportService.importFiles(t)}static{this.ɵfac=function(t){return new(t||i)}}static{this.ɵcmp=Kr({type:i,selectors:[[`app-import-book`]],decls:6,vars:1,consts:[[`fileInput`,``],[`mat-flat-button`,``,3,`click`],[`type`,`file`,`multiple`,``,1,`hidden-file-input`,3,`change`,`accept`]],template:function(t,n){if(t&1){let o=ZI();sa(0,`button`,1),by(`click`,function(){Yh(o);let r=eS(5);return Zh(r.click())}),sa(1,`mat-icon`),IS(2,`folder_open`),Od(),IS(3,` Import book
`),Od(),sa(4,`input`,2,0),by(`change`,function(){Yh(o);let r=eS(5);return Zh(n.importBooks(r))}),Od()}t&2&&(gm(4),yy(`accept`,n.accept))},dependencies:[I$1,Pn,Ce,Wt$1],encapsulation:2})}}return i})();var Kt=i=>[`/book`,i];var Gt=(i,_)=>({book:i,actionsButton:_});var qt=(i,_)=>[`/`,i,_];var Zt=(i,_)=>_.id;function Jt(i,_){if(i&1&&(sa(0,`li`,8)(1,`a`,9),IS(2),Od(),sa(3,`button`,10,1)(5,`mat-icon`),IS(6,`more_vert`),Od()()()),i&2){let e=_.$implicit,t=eS(4);KI(2);let n=eS(8);gm(),yy(`routerLink`,FS(5,Kt,e.id)),gm(),$y(e.title),gm(),yy(`matMenuTriggerFor`,n)(`matMenuTriggerData`,LS(7,Gt,e,t)),xd(`aria-label`,`Actions: `+e.title)}}function en(i,_){if(i&1&&(sa(0,`ul`,5),UI(1,Jt,7,10,`li`,8,Zt),Od()),i&2){let e=KI();gm(),$I(e.booksTitles)}}function tn(i,_){i&1&&(sa(0,`p`,6),IS(1,` There are no books yet. Import one or several files: text (.txt), EPUB, FB2, books in the JSON format (.book.json) or archives with them (.zip, .gz, .tar). `),Od())}function nn(i,_){if(i&1){let e=ZI();sa(0,`a`,11)(1,`mat-icon`),IS(2,`edit`),Od(),IS(3,` Edit `),Od(),sa(4,`button`,12),by(`click`,function(){let n=Yh(e).book,o=KI();return Zh(o.export(n.id))}),sa(5,`mat-icon`),IS(6,`download`),Od(),IS(7,` Export `),Od(),sa(8,`button`,13),by(`click`,function(){let n=Yh(e),o=n.book,a=n.actionsButton,r=KI();return Zh(r.delete(o,a))}),sa(9,`mat-icon`),IS(10,`delete`),Od(),IS(11,` Delete `),Od()}if(i&2){let e=_.book,t=KI();yy(`routerLink`,LS(1,qt,t.RoutesEnum.BookEditor,e.id))}}var Ht=(()=>{class i$1{constructor(){this.bookService=p(Vn),this.loader=p(kt),this.infoService=p(ut),this.cd=p(lv),this.exportImportService=p(M),this.confirmService=p(W),this.bookImportService=p(lo),this.destroyRef=p(_e),this.RoutesEnum=i,this.booksTitles=[],this.areTitlesLoaded=!1}ngOnInit(){this.loader.topOn(),this.cd.detectChanges(),this.setTitles(),this.bookImportService.booksAdded$.pipe(ke(this.destroyRef)).subscribe(()=>this.setTitles())}setTitles(){this.loader.topOn(),this.bookService.getAllTitles$().pipe(At$2(1)).subscribe({next:e=>{this.booksTitles=e,this.areTitlesLoaded=!0,this.booksTitles.sort((t,n)=>(n.lastOpenedTime||0)-(t.lastOpenedTime||0)),this.cd.detectChanges(),this.loader.topOff()},error:e=>{this.loader.topOff(),console.error(e),this.cd.detectChanges()}})}delete(e,t){this.confirmService.confirm$({title:`Delete the book?`,text:`\u201C${e.title}\u201D will be deleted from this browser. A copy will be exported to a file first.`,confirmLabel:`Delete`},t).pipe(Se(Boolean)).subscribe(()=>this.exportAndDelete(e,t))}exportAndDelete(e,t){this.loader.topOn(),this.exportImportService.export$(e.id).pipe(te(()=>!0),Sc(n=>(console.error(n),this.loader.topOff(),this.confirmDeletionWithoutCopy$(e,t))),Se(Boolean),qi(()=>this.bookService.delete$(e.id)),es(()=>this.loader.topOff())).subscribe({next:()=>{this.infoService.show(`Book is deleted`),this.setTitles()},error:n=>{this.infoService.error(`Book is not deleted`),console.error(n)}})}confirmDeletionWithoutCopy$(e,t){return this.confirmService.confirm$({title:`Delete without a copy?`,text:`\u201C${e.title}\u201D could not be exported, so it is not deleted. If you delete it now, it cannot be restored.`,confirmLabel:`Delete without a copy`},t)}export(e){this.exportImportService.export(e)}static{this.ɵfac=function(t){return new(t||i$1)}}static{this.ɵcmp=Kr({type:i$1,selectors:[[`app-books`]],decls:10,vars:1,consts:[[`bookMenu`,`matMenu`],[`actionsButton`,``],[1,`page-card`],[1,`header`],[1,`card-title`],[`aria-label`,`Books`,1,`books`],[1,`info-text`],[`matMenuContent`,``],[1,`book`],[`mat-button`,``,1,`book-link`,`primary-button`,3,`routerLink`],[`mat-icon-button`,``,3,`matMenuTriggerFor`,`matMenuTriggerData`],[`mat-menu-item`,``,3,`routerLink`],[`mat-menu-item`,``,3,`click`],[`mat-menu-item`,``,1,`delete-item`,3,`click`]],template:function(t,n){t&1&&(sa(0,`mat-card`,2)(1,`div`,3)(2,`h2`,4),IS(3,`Books`),Od(),vy(4,`app-import-book`),Od(),LI(5,en,3,0,`ul`,5)(6,tn,2,0,`p`,6),Od(),sa(7,`mat-menu`,null,0),dy(9,nn,12,4,`ng-template`,7),Od()),t&2&&(gm(5),VI(n.booksTitles.length?5:n.areTitlesLoaded?6:-1))},dependencies:[_,I,Pt,I$1,Pn,S,Ce,Wt$1,Nt,R,V,Ot,At,Lt],styles:[`[_nghost-%COMP%]{display:block}.header[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--%NS%padding-small);margin-bottom:var(--%NS%padding-main)}.header[_ngcontent-%COMP%]   .card-title[_ngcontent-%COMP%]{margin:0}.books[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:var(--%NS%padding-small);margin:0;padding:0;list-style:none}.book[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;gap:var(--%NS%padding-small)}.book[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:none}.book-link[_ngcontent-%COMP%]{--%NS%book-link-padding: 12px;min-width:0;height:auto;min-height:40px;margin-inline-start:calc(-1 * var(--%NS%book-link-padding));padding:var(--%NS%padding-small) var(--%NS%book-link-padding);text-align:start;white-space:normal;overflow-wrap:anywhere}.delete-item[_ngcontent-%COMP%]{--%NS%mat-menu-item-icon-color: var(--%NS%color-warn)}`],changeDetection:1})}}return i$1})();var fi=(()=>{class i$2{constructor(){this.appVersion=Dt,this.RoutesEnum=i,this.appTitle=e,this.homeSiteUrl=Tt}static{this.ɵfac=function(t){return new(t||i$2)}}static{this.ɵcmp=Kr({type:i$2,selectors:[[`app-home`]],decls:14,vars:5,consts:[[1,`app-page`],[`hideHomeLink`,``,3,`title`,`details`],[`mat-icon-button`,``,`aria-label`,`Dictionary`,`matTooltip`,`Dictionary`,1,`primary-button`,3,`routerLink`],[`mat-icon-button`,``,`target`,`_blank`,`aria-label`,`About`,`matTooltip`,`About`,1,`primary-button`,3,`href`],[`mat-icon-button`,``,`aria-label`,`Settings`,`matTooltip`,`Settings`,1,`primary-button`,3,`routerLink`],[1,`copyright`]],template:function(t,n){t&1&&(sa(0,`div`,0)(1,`app-page-header`,1)(2,`a`,2)(3,`mat-icon`),IS(4,`menu_book`),Od()(),sa(5,`a`,3)(6,`mat-icon`),IS(7,`info`),Od()(),sa(8,`a`,4)(9,`mat-icon`),IS(10,`settings`),Od()()(),vy(11,`app-books`),sa(12,`footer`,5),IS(13,`Copyright (c) 2023-2026 Andrii Faurash`),Od()()),t&2&&(gm(),yy(`title`,n.appTitle)(`details`,`v `+n.appVersion),gm(),yy(`routerLink`,`/`+n.RoutesEnum.DictionaryViewer),gm(3),yy(`href`,n.homeSiteUrl,tm),gm(3),yy(`routerLink`,`/`+n.RoutesEnum.Settings))},dependencies:[I$1,S,Pt,Ht,Ce,Wt$1,Ge$1,ee$1,xt],styles:[`.copyright[_ngcontent-%COMP%]{text-align:center;font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}`],changeDetection:1})}}return i$2})();export{fi as HomeComponent};