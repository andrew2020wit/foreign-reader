import{i as ee,n as Ge,r as Wt,t as Ce}from"./chunk-CLov7S0N.js";import{n as S,t as I}from"./chunk-DywZGyLz.js";import{$r as we,Bt as Od,Cr as p,Et as KI,Fr as se,H as Bd,J as Cf,Jn as gm,Lt as Ny,Ot as Kr,Pr as sa,Pt as My,St as Iy,bt as IS,fn as Vd,fr as le,hi as ye,in as Sy,k as $y,kt as LI,ln as VI,n as Pt,nr as ii,oi as xU,q as Ce$1,qn as gS,sn as Ty,sr as k}from"./main-MSMAT5UL.js";var G=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵdir=we({type:t,selectors:[[`mat-toolbar-row`]],hostAttrs:[1,`mat-toolbar-row`],exportAs:[`matToolbarRow`]})}return t})();var F=(()=>{class t{_elementRef=p(se);_platform=p(Ce$1);_document=p(k);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static ɵfac=function(o){return new(o||t)};static ɵcmp=(function(){let e=[`*`,[[`mat-toolbar-row`]]];return Kr({type:t,selectors:[[`mat-toolbar`]],contentQueries:function(r,a,U){if(r&1&&Ty(U,G,5),r&2){let g;My(g=Ny())&&(a._toolbarRows=g)}},hostAttrs:[1,`mat-toolbar`],hostVars:6,hostBindings:function(r,a){r&2&&(gS(a.color?`mat-`+a.color:``),Vd(`mat-toolbar-multiple-rows`,a._toolbarRows.length>0)(`mat-toolbar-single-row`,a._toolbarRows.length===0))},inputs:{color:`color`},exportAs:[`matToolbar`],ngContentSelectors:[`*`,`mat-toolbar-row`],decls:2,vars:0,template:function(r,a){r&1&&(Iy(e),Sy(0),Sy(1,1))},styles:[`.mat-toolbar {
  background: var(--%NS%mat-toolbar-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--%NS%mat-toolbar-title-text-font, var(--%NS%mat-sys-title-large-font));
  font-size: var(--%NS%mat-toolbar-title-text-size, var(--%NS%mat-sys-title-large-size));
  line-height: var(--%NS%mat-toolbar-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-weight: var(--%NS%mat-toolbar-title-text-weight, var(--%NS%mat-sys-title-large-weight));
  letter-spacing: var(--%NS%mat-toolbar-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
  --%NS%mat-button-outlined-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2})})()}return t})();var Q=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵmod=ye({type:t});static ɵinj=le({imports:[Cf]})}return t})();var K=[`*`];function W(t,V){t&1&&(sa(0,`a`,1)(1,`mat-icon`),IS(2,`home`),Od()())}function X(t,V){if(t&1&&(sa(0,`span`,3),IS(1),Od()),t&2){let e=KI();gm(),$y(e.details())}}var xt=(()=>{class t{constructor(){this.title=xU.required(),this.details=xU(``),this.hideHomeLink=xU(!1,{transform:ii})}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=Kr({type:t,selectors:[[`app-page-header`]],inputs:{title:[1,`title`],details:[1,`details`],hideHomeLink:[1,`hideHomeLink`]},ngContentSelectors:K,decls:6,vars:3,consts:[[1,`toolbar`],[`mat-icon-button`,``,`routerLink`,`/`,`aria-label`,`Go home`,`matTooltip`,`Go home`,1,`primary-button`],[1,`title`],[1,`details`]],template:function(o,n){o&1&&(Iy(),sa(0,`mat-toolbar`,0),LI(1,W,3,0,`a`,1),sa(2,`h1`,2),IS(3),LI(4,X,2,1,`span`,3),Od(),Sy(5),Od()),o&2&&(gm(),VI(n.hideHomeLink()?-1:1),gm(2),Bd(` `,n.title(),` `),gm(),VI(n.details()?4:-1))},dependencies:[I,S,Ce,Wt,Q,F,Ge,ee,Pt],styles:[`[_nghost-%COMP%]{display:block;--%NS%mat-toolbar-container-background-color: transparent}.toolbar[_ngcontent-%COMP%]{gap:var(--%NS%padding-small);padding:0}.title[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0;overflow:hidden;font:inherit;text-overflow:ellipsis}.details[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-medium);color:var(--%NS%mat-sys-on-surface-variant)}`]})}}return t})();export{xt as t};