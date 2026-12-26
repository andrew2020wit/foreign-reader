import{Cr as p,Ot as Kr,b as c,fn as Vd,jr as r3,ot as F,pt as Ge}from"./main-MSMAT5UL.js";var k=(()=>{class o{constructor(){this.builtInMorphologyStorageKey=`use-built-in-morphology`,this.localStorageService=p(c),this.builtInMorphologyIsUsed=Ge(this.localStorageService.getString(this.builtInMorphologyStorageKey)!==`false`),this.isBuiltInMorphologyUsed=this.builtInMorphologyIsUsed.asReadonly()}useBuiltInMorphology(t){this.localStorageService.setString(this.builtInMorphologyStorageKey,`${t}`),this.builtInMorphologyIsUsed.set(t)}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵprov=F({token:o,factory:o.ɵfac,providedIn:`root`})}}return o})();var v=(()=>{class o{_animationsDisabled=r3();state=`unchecked`;disabled=!1;appearance=`full`;static ɵfac=function(e){return new(e||o)};static ɵcmp=Kr({type:o,selectors:[[`mat-pseudo-checkbox`]],hostAttrs:[1,`mat-pseudo-checkbox`],hostVars:12,hostBindings:function(e,a){e&2&&Vd(`mat-pseudo-checkbox-indeterminate`,a.state===`indeterminate`)(`mat-pseudo-checkbox-checked`,a.state===`checked`)(`mat-pseudo-checkbox-disabled`,a.disabled)(`mat-pseudo-checkbox-minimal`,a.appearance===`minimal`)(`mat-pseudo-checkbox-full`,a.appearance===`full`)(`_mat-animation-noopable`,a._animationsDisabled)},inputs:{state:`state`,disabled:`disabled`,appearance:`appearance`},decls:0,vars:0,template:function(e,a){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return o})();var n=`%%pattern%%`;var u=`
[Et] https://www.etymonline.com/search?type=all&q=${n}
[Ld] https://www.ldoceonline.com/dictionary/${n}
[Cm] https://dictionary.cambridge.org/dictionary/english/${n}
[MW] https://www.merriam-webster.com/dictionary/${n}
[Ox] https://www.oxfordlearnersdictionaries.com/definition/english/${n}
[Co] https://www.collinsdictionary.com/dictionary/english/${n}
[W] https://en.wiktionary.org/wiki/${n}
[G] https://translate.google.com/details?sl=en&tl=ru&text=${n}&op=translate
`;var z=(()=>{class o{constructor(){this.items=Ge([]),this.localStorageKey=`foreign-reader-external-dictionaries`;let t=this.getLocalStorageStringValue()||`
[Et] https://www.etymonline.com/search?type=all&q=%%pattern%%
[Ld] https://www.ldoceonline.com/dictionary/%%pattern%%
[Cm] https://dictionary.cambridge.org/dictionary/english/%%pattern%%
[MW] https://www.merriam-webster.com/dictionary/%%pattern%%
[Ox] https://www.oxfordlearnersdictionaries.com/definition/english/%%pattern%%
[Co] https://www.collinsdictionary.com/dictionary/english/%%pattern%%
[W] https://en.wiktionary.org/wiki/%%pattern%%
[G] https://translate.google.com/details?sl=en&tl=ru&text=%%pattern%%&op=translate
`;this.items.set(this.parse(t))}setItemsFromString(t){localStorage.setItem(this.localStorageKey,t),this.items.set(this.parse(t))}getLocalStorageStringValue(){return localStorage.getItem(this.localStorageKey)||``}parse(t){return t.split(`
`).map(e=>e.trim()).filter(Boolean).map(e=>e.split(` `).map(a=>a.trim())).map(e=>e.slice(0,2)).filter(e=>e.length===2).map(e=>({label:e[0],link:e[1]}))}static{this.ɵfac=function(e){return new(e||o)}}static{this.ɵprov=F({token:o,factory:o.ɵfac,providedIn:`root`})}}return o})();export{z as a,v as i,n,u as r,k as t};