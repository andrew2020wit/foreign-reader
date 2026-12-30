import{i as ee,n as Ge,r as Wt,t as Ce}from"./chunk-CjNTHmVB.js";import{n as S,t as I}from"./chunk-D3gohsx-.js";import{At as Ne,E as We,Er as my,Ir as p,It as QI,Jr as rm,Jt as Sd,On as af,Or as na,Q as Dy,Sn as _d,Tn as _y,Un as fI,Ur as qe,Yt as Se,Zr as sy,Zt as Td,_r as ky,ai as uI,cn as Xr,en as UI,er as ge,gi as wI,gr as k,hi as vy,it as Ed,ji as yy,n as Pt,nr as hU,vt as J,yi as we}from"./main-UFNGIHGU.js";var W=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵdir=ge({type:t,selectors:[[`mat-toolbar-row`]],hostAttrs:[1,`mat-toolbar-row`],exportAs:[`matToolbarRow`]})}return t})();var U=(()=>{class t{_elementRef=p(J);_platform=p(Se);_document=p(k);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static ɵfac=function(o){return new(o||t)};static ɵcmp=(function(){let e=[`*`,[[`mat-toolbar-row`]]];return Xr({type:t,selectors:[[`mat-toolbar`]],contentQueries:function(r,a,J){if(r&1&&vy(J,W,5),r&2){let x;_y(x=Dy())&&(a._toolbarRows=x)}},hostAttrs:[1,`mat-toolbar`],hostVars:6,hostBindings:function(r,a){r&2&&(UI(a.color?`mat-`+a.color:``),Sd(`mat-toolbar-multiple-rows`,a._toolbarRows.length>0)(`mat-toolbar-single-row`,a._toolbarRows.length===0))},inputs:{color:`color`},exportAs:[`matToolbar`],ngContentSelectors:[`*`,`mat-toolbar-row`],decls:2,vars:0,template:function(r,a){r&1&&(my(e),yy(0),yy(1,1))},styles:[`.mat-toolbar {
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
`],encapsulation:2})})()}return t})();var q=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵmod=Ne({type:t});static ɵinj=we({imports:[af]})}return t})();var Y=[`*`];function Z(t,G){if(t&1&&(na(0,`a`,1)(1,`mat-icon`),QI(2,`home`),Ed()()),t&2){let e=wI();sy(`matTooltip`,e.messages().common.goHome),_d(`aria-label`,e.messages().common.goHome)}}function $(t,G){if(t&1&&(na(0,`span`,3),QI(1),Ed()),t&2){let e=wI();rm(),ky(e.details())}}var yt=(()=>{class t{constructor(){this.messages=We,this.title=hU.required(),this.details=hU(``),this.hideHomeLink=hU(!1,{transform:qe})}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-page-header`]],inputs:{title:[1,`title`],details:[1,`details`],hideHomeLink:[1,`hideHomeLink`]},ngContentSelectors:Y,decls:6,vars:3,consts:[[1,`toolbar`],[`mat-icon-button`,``,`routerLink`,`/`,1,`primary-button`,3,`matTooltip`],[1,`title`],[1,`details`]],template:function(o,n){o&1&&(my(),na(0,`mat-toolbar`,0),uI(1,Z,3,2,`a`,1),na(2,`h1`,2),QI(3),uI(4,$,2,1,`span`,3),Ed(),yy(5),Ed()),o&2&&(rm(),fI(n.hideHomeLink()?-1:1),rm(2),Td(` `,n.title(),` `),rm(),fI(n.details()?4:-1))},dependencies:[I,S,Ce,Wt,q,U,Ge,ee,Pt],styles:[`[_nghost-%COMP%]{display:block;--%NS%mat-toolbar-container-background-color: transparent}.toolbar[_ngcontent-%COMP%]{gap:var(--%NS%padding-small);padding:0}.title[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0;overflow:hidden;font:inherit;text-overflow:ellipsis}.details[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-medium);color:var(--%NS%mat-sys-on-surface-variant)}`]})}}return t})();export{yt as t};