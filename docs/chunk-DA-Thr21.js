import{i as ee,n as Ge,r as Wt,t as Ce}from"./chunk-LsKEKRJT.js";import{n as S,t as I}from"./chunk-BRskrleb.js";import{Bt as Od,Cr as ky,Gt as Oy,H as BI,In as aa,K as Bd,Kt as P,Mn as Zy,Mr as p,Pn as _e,Rr as qe,T as tn,Tn as XI,X as Ce$1,Xr as ue,Xt as Qr,an as Ry,bi as xy,bn as Vd,er as ee$1,et as Dm,hr as jI,kr as mS,n as Pt,ni as ve,pi as wy,qt as Py,sn as SS,ui as wf,vi as xd,yn as VU}from"./main-ODSVZYAA.js";var W=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵdir=_e({type:t,selectors:[[`mat-toolbar-row`]],hostAttrs:[1,`mat-toolbar-row`],exportAs:[`matToolbarRow`]})}return t})();var U=(()=>{class t{_elementRef=p(ee$1);_platform=p(Ce$1);_document=p(P);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static ɵfac=function(o){return new(o||t)};static ɵcmp=(function(){let e=[`*`,[[`mat-toolbar-row`]]];return Qr({type:t,selectors:[[`mat-toolbar`]],contentQueries:function(r,a,J){if(r&1&&Oy(J,W,5),r&2){let x;ky(x=Py())&&(a._toolbarRows=x)}},hostAttrs:[1,`mat-toolbar`],hostVars:6,hostBindings:function(r,a){r&2&&(mS(a.color?`mat-`+a.color:``),Vd(`mat-toolbar-multiple-rows`,a._toolbarRows.length>0)(`mat-toolbar-single-row`,a._toolbarRows.length===0))},inputs:{color:`color`},exportAs:[`matToolbar`],ngContentSelectors:[`*`,`mat-toolbar-row`],decls:2,vars:0,template:function(r,a){r&1&&(xy(e),Ry(0),Ry(1,1))},styles:[`.mat-toolbar {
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
`],encapsulation:2})})()}return t})();var q=(()=>{class t{static ɵfac=function(o){return new(o||t)};static ɵmod=ve({type:t});static ɵinj=ue({imports:[wf]})}return t})();var Y=[`*`];function Z(t,G){if(t&1&&(aa(0,`a`,1)(1,`mat-icon`),SS(2,`home`),Od()()),t&2){let e=XI();wy(`matTooltip`,e.messages().common.goHome),xd(`aria-label`,e.messages().common.goHome)}}function $(t,G){if(t&1&&(aa(0,`span`,3),SS(1),Od()),t&2){let e=XI();Dm(),Zy(e.details())}}var yt=(()=>{class t{constructor(){this.messages=tn,this.title=VU.required(),this.details=VU(``),this.hideHomeLink=VU(!1,{transform:qe})}static{this.ɵfac=function(o){return new(o||t)}}static{this.ɵcmp=Qr({type:t,selectors:[[`app-page-header`]],inputs:{title:[1,`title`],details:[1,`details`],hideHomeLink:[1,`hideHomeLink`]},ngContentSelectors:Y,decls:6,vars:3,consts:[[1,`toolbar`],[`mat-icon-button`,``,`routerLink`,`/`,1,`primary-button`,3,`matTooltip`],[1,`title`],[1,`details`]],template:function(o,n){o&1&&(xy(),aa(0,`mat-toolbar`,0),jI(1,Z,3,2,`a`,1),aa(2,`h1`,2),SS(3),jI(4,$,2,1,`span`,3),Od(),Ry(5),Od()),o&2&&(Dm(),BI(n.hideHomeLink()?-1:1),Dm(2),Bd(` `,n.title(),` `),Dm(),BI(n.details()?4:-1))},dependencies:[I,S,Ce,Wt,q,U,Ge,ee,Pt],styles:[`[_nghost-%COMP%]{display:block;--%NS%mat-toolbar-container-background-color: transparent}.toolbar[_ngcontent-%COMP%]{gap:var(--%NS%padding-small);padding:0}.title[_ngcontent-%COMP%]{flex:1;min-width:0;margin:0;overflow:hidden;font:inherit;text-overflow:ellipsis}.details[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-medium);color:var(--%NS%mat-sys-on-surface-variant)}`]})}}return t})();export{yt as t};