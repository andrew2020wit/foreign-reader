import{n as b,o as x,r as e,t as L}from"./chunk-D9PoyUiV.js";import{C as ti,T as zi,a as Oe,g as je,i as Ko,m as ao,p as Yo,r as Ke,u as Xe,v as lo,y as mi}from"./chunk-CxEcd3Qs.js";import{_ as qi,a as Nn$1,d as de,h as nn$1,i as Ki,u as Ur,y as zi$1}from"./chunk-Co2f1_Ze.js";import{r as Wt$1,t as Ce}from"./chunk-m9D7xk50.js";import{A as xe,Ai as yi$1,An as ay,At as Ne,B as $g,Bn as cr,Br as pi,Bt as R,C as Ue,Cr as ma,Ct as Kh,D as it,Di as ya,E as We,Ei as yU,Er as my,Fn as by,Ft as Py,Gn as fU,Gt as SI,Hr as q,Ir as p,It as QI,J as Cd,Jn as fy,Jr as rm,Jt as Sd,Lr as pI,Ni as zi$2,Oi as ye,On as af,Or as na,Ot as MW,Pt as P,Q as Dy,Qt as Tn$1,Rr as pU,S as Rt$1,Si as xn$1,Sn as _d,Sr as mI,T as V,Tn as _y,Tt as Lh,Un as fI,Ur as qe,Vr as py,W as At,X as Dc,Xn as gS,Xr as sD,Xt as TI,Yn as gI,Yr as ro,Zr as sy,Zt as Td,_r as ky,ai as uI,bt as Jy,ci as uo,cn as Xr,cr as hy,ei as t_,en as UI,er as ge,fn as Yr,g as Bt$1,gi as wI,gr as k,hi as vy,it as Ed,ji as yy,jn as bI,kt as Mn$1,lt as F,ni as tr,nn as W,nr as hU,oi as uU,pr as jh,qr as rf,rn as X,rt as Ec,st as En$1,tr as hI,vt as J,w as Ut$1,wt as Kw,xn as _a,xr as ls,y as Ht$1,yi as we,yn as _,zt as Qw}from"./main-FROYB7AO.js";function Ot(t){return t.replace(/[\\^$.*+?()[\]{}|/]/g,`\\$&`)}var Ft=[`'`,`’`,`ʼ`];var Pt=`[${Ft.join(``)}]`;var ui=new RegExp(Pt,`g`);function vi(t){let o=Ft.map(i=>t.replace(ui,i));return[.../* @__PURE__ */ new Set([t,...o])]}function jn(t){return t.replace(ui,`'`)}function Rt(t){return t.replace(ui,Pt)}function zt(t,o){let i=o.index>=0?o.index:t.length+o.index;if(t.slice(i,i+o.pattern.length)!==o.pattern)return null;let n=t.length-(t.slice(0,o.index).length+o.pattern.length),e=t.slice(0,o.index)+o.replace;return n>0&&(e=e+t.slice(-1*n)),e}var Lt=[`b`,`d`,`g`,`k`,`l`,`m`,`n`,`p`,`r`,`s`,`t`,`v`,`z`];var Bt=[{ruleId:`Possessive`,index:-2,pattern:`'s`,replace:``},{ruleId:`PossessiveTypographic`,index:-2,pattern:`’s`,replace:``},{ruleId:`PluralNounIES`,index:-3,pattern:`ies`,replace:`y`},{ruleId:`PluralNounMEN`,index:-3,pattern:`men`,replace:`man`},{ruleId:`PluralNounSES`,index:-4,pattern:`sses`,replace:`ss`},{ruleId:`PluralNounXES`,index:-3,pattern:`xes`,replace:`x`},{ruleId:`PluralNounCHES`,index:-4,pattern:`ches`,replace:`ch`},{ruleId:`PluralNounSHES`,index:-4,pattern:`shes`,replace:`sh`},{ruleId:`PluralNounS`,index:-1,pattern:`s`,replace:``},{ruleId:`PluralNounES`,index:-2,pattern:`es`,replace:``},{ruleId:`PluralNounVES`,index:-3,pattern:`ves`,replace:`f`},{ruleId:`PluralNounVESWithE`,index:-3,pattern:`ves`,replace:`fe`},{ruleId:`AdverbILY`,index:-3,pattern:`ily`,replace:`y`},{ruleId:`AdverbICALLY`,index:-4,pattern:`ally`,replace:``},{ruleId:`AdverbBLY`,index:-3,pattern:`bly`,replace:`ble`},{ruleId:`Adverb`,index:-2,pattern:`ly`,replace:``},{ruleId:`VerbIed`,index:-3,pattern:`ied`,replace:`y`},{ruleId:`VerbEEd`,index:-2,pattern:`ed`,replace:`e`},{ruleId:`VerbEd`,index:-2,pattern:`ed`,replace:``},...Lt.map(t=>({ruleId:`VerbDoubledConsonantEd`,index:-4,pattern:`${t}${t}ed`,replace:t})),{ruleId:`VerbEIng`,index:-3,pattern:`ing`,replace:`e`},{ruleId:`VerbIng`,index:-3,pattern:`ing`,replace:``},...Lt.map(t=>({ruleId:`VerbDoubledConsonantIng`,index:-5,pattern:`${t}${t}ing`,replace:t})),{ruleId:`ComparativeY`,index:-3,pattern:`ier`,replace:`y`},{ruleId:`ComparativeE`,index:-2,pattern:`er`,replace:`e`},{ruleId:`Comparative`,index:-2,pattern:`er`,replace:``},{ruleId:`SuperlativeY`,index:-4,pattern:`iest`,replace:`y`},{ruleId:`SuperlativeE`,index:-3,pattern:`est`,replace:`e`},{ruleId:`Superlative`,index:-3,pattern:`est`,replace:``},{ruleId:`NessSuffixY`,index:-5,pattern:`iness`,replace:`y`},{ruleId:`NessSuffix`,index:-4,pattern:`ness`,replace:``},{ruleId:`MentSuffix`,index:-4,pattern:`ment`,replace:``}];function Vt(t){let o=t.trim().split(`
`);return new Map(o.map(i=>{let[n,...e]=i.trim().split(`|`);return[n,e]}))}var Wt=(()=>{class t{async load(){let{wordNetExceptions:i}=await import(`./chunk-DpXf-mDq.js`);return Vt(i)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=P({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();var oi=(()=>{class t{constructor(){this.bookService=p(Ue),this.irregularFormsService=p(Wt),this.morphologySettingsService=p(x),this.currentDictionaryState$=new Mn$1(null),this.minimalSearchPattern=2,this.maxNumberOfSearchResults=50,this.importedMorphology={},this.importedReplaceRules=[],this.builtInIrregularForms=/* @__PURE__ */ new Map,this.dictionaryIsEmpty=!1,this.searchTerm=``,this.terms=[],this.termSet=/* @__PURE__ */ new Set,this.seeAlsoWords=[],this.dictionaryItemSubscription=q.EMPTY,this.bookService.dictionaryUpdated$.pipe(uo(void 0),zi$2(()=>Ec([this.bookService.getMorphology$(),this.bookService.getDictionaryTerms$(),this.bookService.getMorphologyReplaceRules$()]).pipe(At(1),Dc(i=>(console.error(i),Tn$1))))).subscribe(([i,n,e])=>{this.importedMorphology=i?.morphology||{},this.importedReplaceRules=e?.morphologyReplaceRules||[],n.length?(this.terms=n,this.termSet=new Set(n),this.dictionaryIsEmpty=!1):this.dictionaryIsEmpty=!0,this.setDictionaryState(null),this.searchTerm&&this.setTerm(this.searchTerm)}),this.loadBuiltInIrregularForms()}searchTerms(i){let n=V(i);if(n.length<this.minimalSearchPattern)return null;let e=Rt(n.split(`*`).map(Ot).join(`.+`)),c=new RegExp(e,`iu`),s=new RegExp(`^${e}`,`iu`),p=new RegExp(`^${e}$`,`iu`),a=[],f=[],m=[];for(let B of this.terms)c.test(B)&&(p.test(B)?a.push(B):s.test(B)?f.push(B):m.push(B));return[...a,...f,...m].slice(0,this.maxNumberOfSearchResults)}setTerm(i){this.searchTerm=V(i),this.setDictionaryState(null);let n=this.normalizeTerm(this.searchTerm),e=this.findBaseForms(n),c=this.findExactTerm(i)||e[0];c&&(this.seeAlsoWords=e,this.setDictionaryState(c))}hasTerm(i){return!!this.findExactTerm(i)}normalizeTerm(i){return V(i).trim().toLowerCase()}findExactTerm(i){return this.checkTerm(this.normalizeTerm(i))||this.checkTerm(Bt$1(i).trim().toLowerCase())}findBaseForms(i){let n=this.morphologySettingsService.isBuiltInMorphologyUsed(),e=vi(i),c=e.flatMap(m=>n?this.builtInIrregularForms.get(m)||[]:[this.importedMorphology[m]?.o]),s=n?Bt:this.importedReplaceRules,p=e.flatMap(m=>s.map(B=>zt(m,B))),f=[.../* @__PURE__ */ new Set([...c,...p])].map(m=>m?this.checkTerm(m):``);return[...new Set(f)].filter(Boolean)}async loadBuiltInIrregularForms(){try{this.builtInIrregularForms=await this.irregularFormsService.load()}catch(i){console.error(i);return}this.builtInIrregularForms.has(this.normalizeTerm(this.searchTerm))&&this.setTerm(this.searchTerm)}setDictionaryState(i){if(this.dictionaryItemSubscription.unsubscribe(),!i){this.setNullState();return}this.dictionaryItemSubscription=this.bookService.getDictionaryItem$(i).subscribe({next:n=>{this.currentDictionaryState$.next({currentDictionaryTerm:n,dictionaryIsEmpty:this.dictionaryIsEmpty,searchTerm:this.searchTerm,seeAlsoWords:this.seeAlsoWords})},error:n=>console.error(n)})}setNullState(){this.seeAlsoWords=[],this.currentDictionaryState$.next({currentDictionaryTerm:null,dictionaryIsEmpty:this.dictionaryIsEmpty,searchTerm:this.searchTerm,seeAlsoWords:this.seeAlsoWords})}checkTerm(i){return[...new Set(vi(i).flatMap(e=>[e,e.normalize(`NFD`)]))].find(e=>this.termSet.has(e))??``}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=P({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();function Ht(t,o,i){let n=o;for(;n--;)if(i(t[n],n,t))return n;return-1}var gi=[` `,`	`,`
`,`\r`,`\xA0`,` `,` `,` `,` `,` `,` `,`​`,`.`,`,`,`!`,`?`,`:`,`;`,`…`,`¡`,`¿`,`'`,`"`,"`",`‘`,`’`,`‚`,`‛`,`“`,`”`,`„`,`‟`,`«`,`»`,`‹`,`›`,`-`,`‐`,`‑`,`–`,`—`,`―`,`[`,`]`,`(`,`)`,`{`,`}`,`<`,`>`,`/`,`\\`,`™`,`®`,`©`];var cn=/^[\s_]+|[\s_]+$/g;function Gt(){let t=window.getSelection();if(!t)return``;let o=t.toString().trim();if(o)return jt(o);let i=t.focusOffset,n=t.focusNode?.nodeValue;if(!n)return``;let e=n.split(``),c=Ht(e,i,p=>gi.includes(p));c=c===-1?0:c+1;let s=e.findIndex((p,a)=>gi.includes(p)&&a>=i);return s===-1&&(s=n.length),jt(n.slice(c,s))}function jt(t){return Rt$1(t).replace(cn,``)}var yi=new _(`mat-chips-default-options`,{providedIn:`root`,factory:()=>({separatorKeyCodes:[13]})});var $t=new _(`MatChipAvatar`);var qt=new _(`MatChipLeadingIcon`);var Qt=new _(`MatChipTrailingIcon`);var Kt=new _(`MatChipEdit`);var Ut=new _(`MatChipRemove`);var bi=new _(`MatChip`);var Zt=(()=>{class t{_elementRef=p(J);_parentChip=p(bi);_isPrimary=!0;_isLeading=!1;get disabled(){return this._disabled||this._parentChip?.disabled||!1}set disabled(i){this._disabled=i}_disabled=!1;tabIndex=-1;_allowFocusWhenDisabled=!1;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?``:null}constructor(){p(En$1).load(Ut$1),this._elementRef.nativeElement.nodeName===`BUTTON`&&this._elementRef.nativeElement.setAttribute(`type`,`button`)}focus(){this._elementRef.nativeElement.focus()}static ɵfac=function(n){return new(n||t)};static ɵdir=ge({type:t,selectors:[[``,`matChipContent`,``]],hostAttrs:[1,`mat-mdc-chip-action`,`mdc-evolution-chip__action`,`mdc-evolution-chip__action--presentational`],hostVars:8,hostBindings:function(n,e){n&2&&(_d(`disabled`,e._getDisabledAttribute())(`aria-disabled`,e.disabled),Sd(`mdc-evolution-chip__action--primary`,e._isPrimary)(`mdc-evolution-chip__action--secondary`,!e._isPrimary)(`mdc-evolution-chip__action--trailing`,!e._isPrimary&&!e._isLeading))},inputs:{disabled:[2,`disabled`,`disabled`,qe],tabIndex:[2,`tabIndex`,`tabIndex`,i=>i==null?-1:yU(i)],_allowFocusWhenDisabled:`_allowFocusWhenDisabled`}})}return t})();var Xt=(()=>{class t extends Zt{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(i){!this.disabled&&this._isPrimary&&(i.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}_handleKeydown(i){(i.keyCode===13||i.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(i.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}static ɵfac=(()=>{let i;return function(e){return(i||(i=Yr(t)))(e||t)}})();static ɵdir=ge({type:t,selectors:[[``,`matChipAction`,``]],hostVars:3,hostBindings:function(n,e){n&1&&hy(`click`,function(s){return e._handleClick(s)})(`keydown`,function(s){return e._handleKeydown(s)}),n&2&&(_d(`tabindex`,e._getTabindex()),Sd(`mdc-evolution-chip__action--presentational`,!1))},features:[cr]})}return t})();var _i=(()=>{class t{_changeDetectorRef=p(Jy);_elementRef=p(J);_tagName=p(uU);_ngZone=p(F);_focusMonitor=p(t_);_globalRippleOptions=p(it,{optional:!0});_document=p(k);_onFocus=new R;_onBlur=new R;_isBasicChip=!1;role=null;_hasFocusInternal=!1;_pendingFocus=!1;_actionChanges;_animationsDisabled=MW();_allAvatars;_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=p(pi).getId(`mat-mdc-chip-`);ariaLabel=null;ariaDescription=null;_chipListDisabled=!1;_hadFocusOnRemove=!1;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(i){this._value=i}_value;color;removable=!0;highlighted=!1;disableRipple=!1;get disabled(){return this._disabled||this._chipListDisabled}set disabled(i){this._disabled=i}_disabled=!1;removed=new X;destroyed=new X;basicChipAttrName=`mat-basic-chip`;avatar;leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=p(Ht$1);_injector=p(W);constructor(){let i=p(En$1);i.load(Ut$1),i.load(yi$1),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:`mat-mdc-chip-ripple`,disabled:this._isRippleDisabled()})}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(`.mat-mdc-chip-action-label`),this._pendingFocus&&(this._pendingFocus=!1,this.focus())}ngAfterContentInit(){this._actionChanges=sD(this._allAvatars.changes,this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck())}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled())}ngOnDestroy(){this.destroyed.emit({chip:this}),this.destroyed.complete(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe()}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}))}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasLeadingGraphic(){return!!(this.leadingIcon||this.avatar)}_hasTrailingIcon(){return!!(this.trailingIcon||this.removeIcon)}_handleKeydown(i){(i.keyCode===8&&!i.repeat||i.keyCode===46)&&(i.preventDefault(),this.remove())}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=!0)}_getSourceAction(i){return this._getActions().find(n=>{let e=n._elementRef.nativeElement;return e===i||e.contains(i)})}_getActions(){let i=[];return this.editIcon&&i.push(this.editIcon),this.primaryAction&&i.push(this.primaryAction),this.removeIcon&&i.push(this.removeIcon),i}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(i){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(i=>{let n=i!==null;n!==this._hasFocusInternal&&(this._hasFocusInternal=n,n?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))))})}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let i=[`*`,[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],n=[`*`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function e(s,p){s&1&&(na(0,`span`,3),yy(1,1),Ed())}function c(s,p){s&1&&(na(0,`span`,7),yy(1,2),Ed())}return Xr({type:t,selectors:[[`mat-basic-chip`],[``,`mat-basic-chip`,``],[`mat-chip`],[``,`mat-chip`,``]],contentQueries:function(p,a,f){if(p&1&&vy(f,$t,5)(f,qt,5)(f,Kt,5)(f,Qt,5)(f,Ut,5)(f,$t,5)(f,qt,5)(f,Qt,5)(f,Kt,5)(f,Ut,5),p&2){let m;_y(m=Dy())&&(a.avatar=m.first),_y(m=Dy())&&(a.leadingIcon=m.first),_y(m=Dy())&&(a.editIcon=m.first),_y(m=Dy())&&(a.trailingIcon=m.first),_y(m=Dy())&&(a.removeIcon=m.first),_y(m=Dy())&&(a._allAvatars=m),_y(m=Dy())&&(a._allLeadingIcons=m),_y(m=Dy())&&(a._allTrailingIcons=m),_y(m=Dy())&&(a._allEditIcons=m),_y(m=Dy())&&(a._allRemoveIcons=m)}},viewQuery:function(p,a){if(p&1&&Cd(Xt,5),p&2){let f;_y(f=Dy())&&(a.primaryAction=f.first)}},hostAttrs:[1,`mat-mdc-chip`],hostVars:33,hostBindings:function(p,a){p&1&&hy(`keydown`,function(m){return a._handleKeydown(m)}),p&2&&(fy(`id`,a.id),_d(`role`,a.role)(`aria-label`,a.ariaLabel),UI(`mat-`+(a.color||`primary`)),Sd(`mdc-evolution-chip`,!a._isBasicChip)(`mdc-evolution-chip--disabled`,a.disabled)(`mdc-evolution-chip--with-trailing-action`,a._hasTrailingIcon())(`mdc-evolution-chip--with-primary-graphic`,a._hasLeadingGraphic())(`mdc-evolution-chip--with-primary-icon`,a.leadingIcon||a.avatar)(`mdc-evolution-chip--with-avatar`,a.avatar)(`mat-mdc-chip-with-avatar`,a.avatar)(`mat-mdc-chip-with-leading-icon`,a.leadingIcon)(`mat-mdc-chip-highlighted`,a.highlighted)(`mat-mdc-chip-disabled`,a.disabled)(`mat-mdc-basic-chip`,a._isBasicChip)(`mat-mdc-standard-chip`,!a._isBasicChip)(`mat-mdc-chip-with-trailing-icon`,a._hasTrailingIcon())(`_mat-animation-noopable`,a._animationsDisabled))},inputs:{role:`role`,id:`id`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaDescription:[0,`aria-description`,`ariaDescription`],value:`value`,color:`color`,removable:[2,`removable`,`removable`,qe],highlighted:[2,`highlighted`,`highlighted`,qe],disableRipple:[2,`disableRipple`,`disableRipple`,qe],disabled:[2,`disabled`,`disabled`,qe]},outputs:{removed:`removed`,destroyed:`destroyed`},exportAs:[`matChip`],features:[_a([{provide:bi,useExisting:t}])],ngContentSelectors:n,decls:9,vars:2,consts:[[1,`mat-mdc-chip-focus-overlay`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`],[`matChipContent`,``],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`]],template:function(p,a){p&1&&(my(i),ay(0,`span`,0),na(1,`span`,1)(2,`span`,2),uI(3,e,2,0,`span`,3),na(4,`span`,4),yy(5),ay(6,`span`,5),Ed(),ay(7,`span`,6),Ed()(),uI(8,c,2,0,`span`,7)),p&2&&(rm(3),fI(a._hasLeadingGraphic()?3:-1),rm(5),fI(a._hasTrailingIcon()?8:-1))},dependencies:[Zt],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mat-mdc-chip-touch-target {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 48px;
  transform: translateY(-50%);
  display: var(--%NS%mat-chip-touch-target-display, block);
  pointer-events: auto;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-outline-width, 1px);
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-evolution-chip__action--%NS%primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--%NS%mat-chip-focus-outline-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, [dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--%NS%mat-chip-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-chip-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-chip-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-chip-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-chip-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  height: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--%NS%selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--%NS%mat-chip-trailing-action-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--%NS%mat-chip-trailing-action-focus-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  height: var(--%NS%mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  width: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  height: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  font-size: var(--%NS%mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --%NS%mat-chip-with-icon-icon-color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-elevated-container-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
  --%NS%mat-chip-label-text-color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-outline-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-hover-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-hover-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--%NS%mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-leading-icon {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--%NS%mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-trailing-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--%NS%mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--%NS%mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-trailing-action-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-selected-trailing-action-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-leading-icon,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--%NS%mat-chip-with-icon-icon-color, currentColor);
}
.mat-mdc-standard-chip .mat-mdc-chip-avatar {
  border-radius: var(--%NS%mat-chip-with-avatar-avatar-shape-radius, 24px);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--%NS%mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2})})()}return t})();var xi=(()=>{class t extends _i{_defaultOptions=p(yi,{optional:!0});chipListSelectable=!0;_chipListMultiple=!1;_chipListHideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get selectable(){return this._selectable&&this.chipListSelectable}set selectable(i){this._selectable=i,this._changeDetectorRef.markForCheck()}_selectable=!0;get selected(){return this._selected}set selected(i){this._setSelectedState(i,!1,!0)}_selected=!1;get ariaSelected(){return this.selectable?this.selected.toString():null}basicChipAttrName=`mat-basic-chip-option`;selectionChange=new X;ngOnInit(){super.ngOnInit(),this.role=`presentation`}select(){this._setSelectedState(!0,!1,!0)}deselect(){this._setSelectedState(!1,!1,!0)}selectViaInteraction(){this._setSelectedState(!0,!0,!0)}toggleSelected(i=!1){return this._setSelectedState(!this.selected,i,!0),this.selected}_handlePrimaryActionInteraction(){this.disabled||(this.focus(),this.selectable&&this.toggleSelected(!0))}_hasLeadingGraphic(){return this.leadingIcon||this.avatar?!0:!this._chipListHideSingleSelectionIndicator||this._chipListMultiple}_setSelectedState(i,n,e){i!==this.selected&&(this._selected=i,e&&this.selectionChange.emit({source:this,isUserInput:n,selected:this.selected}),this._changeDetectorRef.markForCheck())}static ɵfac=(()=>{let i;return function(e){return(i||(i=Yr(t)))(e||t)}})();static ɵcmp=(function(){let i=[`*`,[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],n=[`*`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function e(s,p){s&1&&(na(0,`span`,3),yy(1,1),na(2,`span`,8),Kh(),na(3,`svg`,9),ay(4,`path`,10),Ed()()())}function c(s,p){s&1&&(na(0,`span`,7),yy(1,2),Ed())}return Xr({type:t,selectors:[[`mat-basic-chip-option`],[``,`mat-basic-chip-option`,``],[`mat-chip-option`],[``,`mat-chip-option`,``]],hostAttrs:[1,`mat-mdc-chip`,`mat-mdc-chip-option`],hostVars:39,hostBindings:function(p,a){p&2&&(fy(`id`,a.id),_d(`tabindex`,null)(`aria-label`,null)(`aria-description`,null)(`role`,a.role),Sd(`mdc-evolution-chip`,!a._isBasicChip)(`mdc-evolution-chip--filter`,!a._isBasicChip)(`mdc-evolution-chip--selectable`,!a._isBasicChip)(`mat-mdc-chip-selected`,a.selected)(`mat-mdc-chip-multiple`,a._chipListMultiple)(`mat-mdc-chip-disabled`,a.disabled)(`mat-mdc-chip-with-avatar`,a.avatar)(`mat-mdc-chip-with-leading-icon`,a.leadingIcon)(`mdc-evolution-chip--disabled`,a.disabled)(`mdc-evolution-chip--selected`,a.selected)(`mdc-evolution-chip--selecting`,!a._animationsDisabled)(`mdc-evolution-chip--with-trailing-action`,a._hasTrailingIcon())(`mdc-evolution-chip--with-primary-icon`,a.leadingIcon||a.avatar)(`mdc-evolution-chip--with-primary-graphic`,a._hasLeadingGraphic())(`mdc-evolution-chip--with-avatar`,a.avatar)(`mat-mdc-chip-highlighted`,a.highlighted)(`mat-mdc-chip-with-trailing-icon`,a._hasTrailingIcon()))},inputs:{selectable:[2,`selectable`,`selectable`,qe],selected:[2,`selected`,`selected`,qe]},outputs:{selectionChange:`selectionChange`},features:[_a([{provide:_i,useExisting:t},{provide:bi,useExisting:t}]),cr],ngContentSelectors:n,decls:9,vars:6,consts:[[1,`mat-mdc-chip-focus-overlay`],[`role`,`presentation`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`],[`matChipAction`,``,`role`,`option`,3,`_allowFocusWhenDisabled`],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[`role`,`presentation`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`],[1,`mdc-evolution-chip__checkmark`],[`viewBox`,`-2 -3 30 30`,`focusable`,`false`,`aria-hidden`,`true`,1,`mdc-evolution-chip__checkmark-svg`],[`fill`,`none`,`stroke`,`currentColor`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-evolution-chip__checkmark-path`]],template:function(p,a){p&1&&(my(i),ay(0,`span`,0),na(1,`span`,1)(2,`button`,2),uI(3,e,5,0,`span`,3),na(4,`span`,4),yy(5),ay(6,`span`,5)(7,`span`,6),Ed()()(),uI(8,c,2,0,`span`,7)),p&2&&(rm(2),sy(`_allowFocusWhenDisabled`,!0),_d(`aria-description`,a.ariaDescription)(`aria-label`,a.ariaLabel)(`aria-selected`,a.ariaSelected),rm(),fI(a._hasLeadingGraphic()?3:-1),rm(5),fI(a._hasTrailingIcon()?8:-1))},dependencies:[Xt],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mat-mdc-chip-touch-target {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 48px;
  transform: translateY(-50%);
  display: var(--%NS%mat-chip-touch-target-display, block);
  pointer-events: auto;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-outline-width, 1px);
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-evolution-chip__action--%NS%primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--%NS%mat-chip-focus-outline-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--%NS%primary::before {
  border-color: var(--%NS%mat-chip-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--%NS%primary::before {
  border-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary, [dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--%NS%mat-chip-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-chip-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-chip-label-text-size, var(--%NS%mat-sys-label-large-size));
  font-weight: var(--%NS%mat-chip-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-chip-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--%NS%mat-chip-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  height: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--%NS%mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--%NS%selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--%NS%mat-chip-trailing-action-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--%NS%mat-chip-trailing-action-focus-opacity, 1) * var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--%NS%mat-chip-container-shape-radius, 8px);
  height: var(--%NS%mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--%NS%selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--%NS%mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  width: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  height: var(--%NS%mat-chip-with-icon-icon-size, 18px);
  font-size: var(--%NS%mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--%NS%mat-chip-with-icon-disabled-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --%NS%mat-chip-with-icon-icon-color: var(--%NS%mat-chip-with-icon-selected-icon-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-elevated-container-color: var(--%NS%mat-chip-elevated-selected-container-color, var(--%NS%mat-sys-secondary-container));
  --%NS%mat-chip-label-text-color: var(--%NS%mat-chip-selected-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  --%NS%mat-chip-outline-width: var(--%NS%mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-hover-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-hover-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-focus-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
  opacity: var(--%NS%mat-chip-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--%NS%mat-chip-selected-focus-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
  opacity: var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--%NS%mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--%NS%disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-leading-icon {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--%NS%mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--%NS%mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--%NS%mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-trailing-icon-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--%NS%mat-chip-selected-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--%NS%mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--%NS%mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-trailing-action-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--%NS%mat-chip-selected-trailing-action-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--%NS%mat-chip-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity)) + var(--%NS%mat-chip-trailing-action-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-leading-icon,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--%NS%mat-chip-with-icon-icon-color, currentColor);
}
.mat-mdc-standard-chip .mat-mdc-chip-avatar {
  border-radius: var(--%NS%mat-chip-with-avatar-avatar-shape-radius, 24px);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--%NS%mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2})})()}return t})();var on=(()=>{class t{_elementRef=p(J);_changeDetectorRef=p(Jy);_dir=p(ro,{optional:!0});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new R;_defaultRole=`presentation`;get chipFocusChanges(){return this._getChipStream(i=>i._onFocus)}get chipDestroyedChanges(){return this._getChipStream(i=>i.destroyed)}get chipRemovedChanges(){return this._getChipStream(i=>i.removed)}get disabled(){return this._disabled}set disabled(i){this._disabled=i,this._syncChipsState()}_disabled=!1;get empty(){return!this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(i){this._explicitRole=i}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new tr;ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip()}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete()}_hasFocusedChip(){return this._chips&&this._chips.some(i=>i._hasFocus())}_syncChipsState(){this._chips?.forEach(i=>{i._chipListDisabled=this._disabled,i._changeDetectorRef.markForCheck()})}focus(){}_handleKeydown(i){this._originatesFromChip(i)&&this._keyManager.onKeydown(i)}_isValidIndex(i){return i>=0&&i<this._chips.length}_allowFocusEscape(){let i=this._elementRef.nativeElement.tabIndex;i!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=i))}_getChipStream(i){return this._chips.changes.pipe(uo(null),zi$2(()=>sD(...this._chips.map(i))))}_originatesFromChip(i){let n=i.target;for(;n&&n!==this._elementRef.nativeElement;){if(n.classList.contains(`mat-mdc-chip`))return!0;n=n.parentElement}return!1}_setUpFocusManagement(){this._chips.changes.pipe(uo(this._chips)).subscribe(i=>{let n=[];i.forEach(e=>e._getActions().forEach(c=>n.push(c))),this._chipActions.reset(n),this._chipActions.notifyOnChanges()}),this._keyManager=new rf(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:`ltr`).withHomeAndEnd().skipPredicate(i=>this._skipPredicate(i)),this.chipFocusChanges.pipe(xn$1(this._destroyed)).subscribe(({chip:i})=>{let n=i._getSourceAction(document.activeElement);n&&this._keyManager.updateActiveItem(n)}),this._dir?.change.pipe(xn$1(this._destroyed)).subscribe(i=>this._keyManager.withHorizontalOrientation(i))}_skipPredicate(i){return i.disabled}_trackChipSetChanges(){this._chips.changes.pipe(uo(null),xn$1(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus()})}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(xn$1(this._destroyed)).subscribe(i=>{let e=this._chips.toArray().indexOf(i.chip),c=i.chip._hasFocus(),s=i.chip._hadFocusOnRemove&&this._keyManager.activeItem&&i.chip._getActions().includes(this._keyManager.activeItem),p=c||s;this._isValidIndex(e)&&p&&(this._lastDestroyedFocusedChipIndex=e)})}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let i=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),n=this._chips.toArray()[i];n.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():n.focus()}else this.focus();this._lastDestroyedFocusedChipIndex=null}}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){return Xr({type:t,selectors:[[`mat-chip-set`]],contentQueries:function(e,c,s){if(e&1&&vy(s,_i,5),e&2){let p;_y(p=Dy())&&(c._chips=p)}},hostAttrs:[1,`mat-mdc-chip-set`,`mdc-evolution-chip-set`],hostVars:1,hostBindings:function(e,c){e&1&&hy(`keydown`,function(p){return c._handleKeydown(p)}),e&2&&_d(`role`,c.role)},inputs:{disabled:[2,`disabled`,`disabled`,qe],role:`role`,tabIndex:[2,`tabIndex`,`tabIndex`,n=>n==null?0:yU(n)]},ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(e,c){e&1&&(my(),ma(0,`div`,0),yy(1),ya())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 8px 0 8px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2})})()}return t})();var fi=class{source;value;constructor(o,i){this.source=o,this.value=i}};var rn={provide:de,useExisting:ls(()=>wi),multi:!0};var wi=(()=>{class t extends on{_onTouched=()=>{};_onChange=()=>{};_defaultRole=`listbox`;_defaultOptions=p(yi,{optional:!0});get multiple(){return this._multiple}set multiple(i){this._multiple=i,this._syncListboxProperties()}_multiple=!1;get selected(){let i=this._chips.toArray().filter(n=>n.selected);return this.multiple?i:i[0]}ariaOrientation=`horizontal`;get selectable(){return this._selectable}set selectable(i){this._selectable=i,this._syncListboxProperties()}_selectable=!0;compareWith=(i,n)=>i===n;required=!1;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(i){this._hideSingleSelectionIndicator=i,this._syncListboxProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get chipSelectionChanges(){return this._getChipStream(i=>i.selectionChange)}get chipBlurChanges(){return this._getChipStream(i=>i._onBlur)}get value(){return this._value}set value(i){this._chips&&this._chips.length&&this._setSelectionByValue(i,!1),this._value=i}_value;change=new X;_chips=void 0;ngAfterContentInit(){this._chips.changes.pipe(uo(null),xn$1(this._destroyed)).subscribe(()=>{this.value!==void 0&&Promise.resolve().then(()=>{this._setSelectionByValue(this.value,!1)}),this._syncListboxProperties()}),this.chipBlurChanges.pipe(xn$1(this._destroyed)).subscribe(()=>this._blur()),this.chipSelectionChanges.pipe(xn$1(this._destroyed)).subscribe(i=>{this.multiple||this._chips.forEach(n=>{n!==i.source&&n._setSelectedState(!1,!1,!1)}),i.isUserInput&&this._propagateChanges()})}focus(){if(this.disabled)return;let i=this._getFirstSelectedChip();i&&!i.disabled?i.focus():this._chips.length>0?this._keyManager.setFirstItemActive():this._elementRef.nativeElement.focus()}writeValue(i){i!=null?this.value=i:this.value=void 0}registerOnChange(i){this._onChange=i}registerOnTouched(i){this._onTouched=i}setDisabledState(i){this.disabled=i}_setSelectionByValue(i,n=!0){this._clearSelection(),Array.isArray(i)?i.forEach(e=>this._selectValue(e,n)):this._selectValue(i,n)}_blur(){this.disabled||setTimeout(()=>{this.focused||this._markAsTouched()})}_keydown(i){i.keyCode===9&&super._allowFocusEscape()}_markAsTouched(){this._onTouched(),this._changeDetectorRef.markForCheck()}_propagateChanges(){let i=null;Array.isArray(this.selected)?i=this.selected.map(n=>n.value):i=this.selected?this.selected.value:void 0,this._value=i,this.change.emit(new fi(this,i)),this._onChange(i),this._changeDetectorRef.markForCheck()}_clearSelection(i){this._chips.forEach(n=>{n!==i&&n.deselect()})}_selectValue(i,n){let e=this._chips.find(c=>c.value!=null&&this.compareWith(c.value,i));return e&&(n?e.selectViaInteraction():e.select()),e}_syncListboxProperties(){this._chips&&Promise.resolve().then(()=>{this._chips.forEach(i=>{i._chipListMultiple=this.multiple,i.chipListSelectable=this._selectable,i._chipListHideSingleSelectionIndicator=this.hideSingleSelectionIndicator,i._changeDetectorRef.markForCheck()})})}_getFirstSelectedChip(){return Array.isArray(this.selected)?this.selected.length?this.selected[0]:void 0:this.selected}_skipPredicate(i){return!1}static ɵfac=(()=>{let i;return function(e){return(i||(i=Yr(t)))(e||t)}})();static ɵcmp=(function(){return Xr({type:t,selectors:[[`mat-chip-listbox`]],contentQueries:function(e,c,s){if(e&1&&vy(s,xi,5),e&2){let p;_y(p=Dy())&&(c._chips=p)}},hostAttrs:[1,`mdc-evolution-chip-set`,`mat-mdc-chip-listbox`],hostVars:10,hostBindings:function(e,c){e&1&&hy(`focus`,function(){return c.focus()})(`blur`,function(){return c._blur()})(`keydown`,function(p){return c._keydown(p)}),e&2&&(fy(`tabIndex`,c.disabled||c.empty?-1:c.tabIndex),_d(`role`,c.role)(`aria-required`,c.role?c.required:null)(`aria-disabled`,c.disabled.toString())(`aria-multiselectable`,c.multiple)(`aria-orientation`,c.ariaOrientation),Sd(`mat-mdc-chip-list-disabled`,c.disabled)(`mat-mdc-chip-list-required`,c.required))},inputs:{multiple:[2,`multiple`,`multiple`,qe],ariaOrientation:[0,`aria-orientation`,`ariaOrientation`],selectable:[2,`selectable`,`selectable`,qe],compareWith:`compareWith`,required:[2,`required`,`required`,qe],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,qe],value:`value`},outputs:{change:`change`},features:[_a([rn]),cr],ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(e,c){e&1&&(my(),ma(0,`div`,0),yy(1),ya())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 8px 0 8px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2})})()}return t})();var Jt=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=Ne({type:t});static ɵinj=we({providers:[mi,{provide:yi,useValue:{separatorKeyCodes:[13]}}],imports:[af]})}return t})();var tn=(()=>{class t{constructor(){this.link=hU.required(),this.pattern=hU.required(),this.computedLink=gS(()=>{let i=this.link().link,n=b(this.pattern());return i.replaceAll(e,()=>n)})}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-external-dictionary-link`]],inputs:{link:[1,`link`],pattern:[1,`pattern`]},decls:2,vars:2,consts:[[`target`,`_blank`,1,`link`,3,`href`]],template:function(n,e){n&1&&(ma(0,`a`,0),QI(1),ya()),n&2&&(fy(`href`,e.computedLink(),$g),rm(),Td(` `,e.link().label,`
`))},encapsulation:2})}}return t})();var ln=(t,o)=>o.link;function pn(t,o){if(t&1&&ay(0,`app-external-dictionary-link`,0),t&2){let i=o.$implicit,n=wI(2);sy(`link`,i)(`pattern`,n.pattern())}}function sn(t,o){if(t&1&&gI(0,pn,1,2,`app-external-dictionary-link`,0,ln),t&2){let i=wI();mI(i.externalDictionaryService.items())}}var nn=(()=>{class t{constructor(){this.pattern=hU.required(),this.externalDictionaryService=p(L)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-external-dictionary-links`]],inputs:{pattern:[1,`pattern`]},decls:1,vars:1,consts:[[3,`link`,`pattern`]],template:function(n,e){n&1&&uI(0,sn,2,0),n&2&&fI(e.pattern()?0:-1)},dependencies:[tn],styles:[`[_nghost-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%padding-mini) var(--%NS%padding-small);margin:var(--%NS%padding-small) 0}`]})}}return t})();function en(t){return t.split(`|`).map(o=>o.trim()).filter(Boolean)}function hn(t,o){t&1&&(ma(0,`span`,0),QI(1,` | `),ya())}function mn(t,o){if(t&1){let i=bI();ma(0,`button`,3),py(`click`,function(e){Lh(i);let c=wI().$implicit,s=wI();return jh(s.openTerm(e,c.text))}),QI(1),ya()}if(t&2){let i=wI().$implicit;rm(),ky(i.text)}}function un(t,o){if(t&1){let i=bI();ma(0,`span`,4),py(`dblclick`,function(){Lh(i);let e=wI(2);return jh(e.wordSelect.emit())}),QI(1),ya()}if(t&2){let i=wI().$implicit;rm(),ky(i.text)}}function vn(t,o){if(t&1&&(uI(0,hn,2,0,`span`,0),uI(1,mn,2,1,`button`,1)(2,un,2,1,`span`,2)),t&2){let i=o.$implicit,n=o.$index;fI(n!==0?0:-1),rm(),fI(i.isTerm?1:2)}}var an=(()=>{class t{constructor(){this.dictionaryService=p(oi),this.text=hU.required(),this.termOpen=fU(),this.wordSelect=fU(),this.words=gS(()=>en(this.text()).map(i=>({text:i,isTerm:this.dictionaryService.hasTerm(i)})))}openTerm(i,n){i.detail>1||this.termOpen.emit(n)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-related-words`]],inputs:{text:[1,`text`]},outputs:{termOpen:`termOpen`,wordSelect:`wordSelect`},decls:2,vars:0,consts:[[1,`separator`],[`type`,`button`,1,`word-button`],[1,`word`],[`type`,`button`,1,`word-button`,3,`click`],[1,`word`,3,`dblclick`]],template:function(n,e){n&1&&gI(0,vn,3,2,null,null,hI),n&2&&mI(e.words())},styles:[`.separator[_ngcontent-%COMP%]{white-space:pre}.word-button[_ngcontent-%COMP%]{padding:var(--%NS%padding-mini) 0;border:0;border-radius:4px;font:inherit;text-align:start;text-decoration:underline;text-underline-offset:3px;color:inherit;background:none;cursor:pointer}.word-button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%color-primary);outline-offset:2px}`]})}}return t})();var gn=[`topMarker`];function _n(t,o){if(t&1){let i=bI();na(0,`mat-option`,13),hy(`keyup.enter`,function(){let e=Lh(i).$implicit,c=wI(2);return jh(c.selectTermOption(e))})(`click`,function(){let e=Lh(i).$implicit,c=wI(2);return jh(c.selectTermOption(e))}),QI(1),Ed()}if(t&2){let i=o.$implicit;sy(`value`,i),rm(),Td(` `,i,` `)}}function fn(t,o){if(t&1){let i=bI();na(0,`div`,4)(1,`mat-form-field`,10)(2,`mat-label`),QI(3),Ed(),na(4,`input`,11),Kw(),hy(`keyup.enter`,function(){Lh(i);let e=wI();return jh(e.selectTermOption(e.searchControl.value))})(`keyup`,function(e){return e.stopPropagation()})(`keydown`,function(e){return e.stopPropagation()})(`paste`,function(e){Lh(i);let c=wI();return jh(c.paste(e))}),Ed(),na(5,`mat-autocomplete`,null,1),gI(7,_n,2,2,`mat-option`,12,pI),Ed()()()}if(t&2){let i=TI(6),n=wI();rm(3),ky(n.messages().dictionary.term),rm(),sy(`formControl`,n.searchControl)(`matAutocomplete`,i),Qw(),rm(3),mI(n.termOptions)}}function yn(t,o){if(t&1&&(na(0,`p`,5),QI(1),Ed()),t&2){let i=wI();rm(),ky(i.messages().dictionary.isEmpty)}}function bn(t,o){if(t&1){let i=bI();na(0,`mat-chip-option`,15),hy(`selectionChange`,function(e){let c=Lh(i).$implicit,s=wI(2);return jh(e.isUserInput&&s.selectPartOfSpeech(c))}),QI(1),Ed()}if(t&2){let i=o.$implicit,n=wI(2);sy(`selected`,n.isPartOfSpeechSelected(i)),rm(),Td(` `,i,` `)}}function xn(t,o){if(t&1&&(na(0,`mat-chip-listbox`,6),gI(1,bn,2,2,`mat-chip-option`,14,pI),Ed()),t&2){let i=wI();_d(`aria-label`,i.messages().dictionary.partsOfSpeech),rm(),mI(i.partsOfSpeech)}}function wn(t,o){t&1&&QI(0,` => `)}function Cn(t,o){if(t&1&&(na(0,`span`),QI(1),uI(2,wn,1,0),Ed()),t&2){let i=wI();rm(),Td(` `,i.searchTerm,` `),rm(),fI(i.dictionaryTerm?.term?2:-1)}}function Sn(t,o){if(t&1&&(na(0,`span`,17),QI(1),Ed()),t&2){let i=wI(2).$implicit,n=wI();rm(),ky(i.originalTerm??n.dictionaryTerm?.term)}}function kn(t,o){if(t&1&&(na(0,`span`,18),QI(1),Ed()),t&2){let i=wI(2).$implicit;rm(),Td(` `,i.transcription,` `)}}function Nn(t,o){if(t&1){let i=bI();na(0,`button`,24),hy(`click`,function(){Lh(i);let e=wI(2).$implicit,c=wI();return jh(c.selectPartOfSpeech(e.partOfSpeech))}),QI(1),Ed()}if(t&2){let i=wI(2).$implicit,n=wI();Sd(`selected`,n.isPartOfSpeechSelected(i.partOfSpeech)),_d(`aria-pressed`,n.isPartOfSpeechSelected(i.partOfSpeech)),rm(),Td(` `,i.partOfSpeech,` `)}}function In(t,o){if(t&1&&(na(0,`span`,20),QI(1),Ed()),t&2){let i=wI(2).$implicit;rm(),Td(` `,i.dictionaryName,` `)}}function Mn(t,o){if(t&1&&(na(0,`div`,21),QI(1),Ed()),t&2){let i=wI(2).$implicit,n=wI();rm(),Py(``,n.messages().dictionary.etymology,`: `,i.etymology)}}function Dn(t,o){if(t&1&&(na(0,`div`,25),QI(1),Ed()),t&2){let i=wI().$implicit;rm(),Td(` `,i.lexicalUnit,` `)}}function En(t,o){if(t&1&&(na(0,`button`,28)(1,`mat-icon`,34),QI(2),Ed()()),t&2){let i=wI().$implicit,n=wI(3);_d(`aria-label`,n.messages().dictionary.examples)(`aria-expanded`,!!i.showDetails),rm(2),ky(i.showDetails?`expand_less`:`expand_more`)}}function Tn(t,o){t&1&&ay(0,`span`,29)}function An(t,o){if(t&1){let i=bI();na(0,`div`,31),QI(1),na(2,`app-related-words`,35),hy(`termOpen`,function(e){Lh(i);let c=wI(4);return jh(c.openRelatedTerm(e))})(`wordSelect`,function(){Lh(i);let e=wI(4);return jh(e.clickOnWord())}),Ed()()}if(t&2){let i=wI().$implicit,n=wI(3);rm(),Td(` `,n.messages().dictionary.synonym,`: `),rm(),sy(`text`,i.synonym)}}function On(t,o){if(t&1){let i=bI();na(0,`div`,32),QI(1),na(2,`app-related-words`,35),hy(`termOpen`,function(e){Lh(i);let c=wI(4);return jh(c.openRelatedTerm(e))})(`wordSelect`,function(){Lh(i);let e=wI(4);return jh(e.clickOnWord())}),Ed()()}if(t&2){let i=wI().$implicit,n=wI(3);rm(),Td(` `,n.messages().dictionary.antonym,`: `),rm(),sy(`text`,i.antonym)}}function Fn(t,o){if(t&1){let i=bI();na(0,`div`,37)(1,`div`,38),hy(`dblclick`,function(){Lh(i);let e=wI(5);return jh(e.clickOnWord())}),na(2,`span`),QI(3),Ed()(),na(4,`div`,39),QI(5),Ed()()}if(t&2){let i=o.$implicit;rm(3),Td(` `,i.original,` `),rm(2),ky(i.translation)}}function Pn(t,o){if(t&1&&(na(0,`div`,33)(1,`div`,36),gI(2,Fn,6,2,`div`,37,pI),Ed()()),t&2){let i=wI().$implicit;rm(2),mI(i.examples)}}function Rn(t,o){if(t&1){let i=bI();na(0,`div`,23),uI(1,Dn,2,1,`div`,25),na(2,`div`,26),hy(`click`,function(){let e=Lh(i).$implicit;return jh(e.showDetails=!e.showDetails)}),na(3,`span`,27),hy(`dblclick`,function(){Lh(i);let e=wI(3);return jh(e.clickOnWord())}),uI(4,En,3,3,`button`,28)(5,Tn,1,0,`span`,29),na(6,`span`,30),QI(7),Ed()()(),uI(8,An,3,2,`div`,31),uI(9,On,3,2,`div`,32),uI(10,Pn,4,0,`div`,33),Ed()}if(t&2){let i=o.$implicit;rm(),fI(i.lexicalUnit?1:-1),rm(),Sd(`has-examples`,i.examples?.length),rm(2),fI(i.examples?.length?4:5),rm(3),Td(` `,i.definition,` `),rm(),fI(i.synonym?8:-1),rm(),fI(i.antonym?9:-1),rm(),fI(i.showDetails?10:-1)}}function zn(t,o){if(t&1&&(na(0,`div`,16),uI(1,Sn,2,1,`span`,17),uI(2,kn,2,1,`span`,18),uI(3,Nn,2,4,`button`,19),uI(4,In,2,1,`span`,20),Ed(),uI(5,Mn,2,2,`div`,21),na(6,`div`,22),gI(7,Rn,11,8,`div`,23,pI),Ed()),t&2){let i=wI().$implicit,n=wI();rm(),fI(n.hasDifferentSpellings?1:-1),rm(),fI(i.transcription?2:-1),rm(),fI(i.partOfSpeech?3:-1),rm(),fI(i.dictionaryName?4:-1),rm(),fI(i.etymology?5:-1),rm(2),mI(i.definitions)}}function Ln(t,o){if(t&1&&(na(0,`div`,8),uI(1,zn,9,5),Ed()),t&2){let i=o.$implicit,n=wI();rm(),fI(!n.selectedPartsOfSpeech.length||n.isPartOfSpeechSelected(i.partOfSpeech)?1:-1)}}function Bn(t,o){if(t&1){let i=bI();na(0,`div`,42),hy(`dblclick`,function(){Lh(i);let e=wI(2);return jh(e.clickOnWord())}),QI(1),Ed()}if(t&2){let i=o.$implicit;rm(),Td(` `,i,` `)}}function Vn(t,o){if(t&1&&(na(0,`div`,9)(1,`div`,40),QI(2),Ed(),gI(3,Bn,2,1,`div`,41,pI),Ed()),t&2){let i=wI();rm(2),Td(``,i.messages().dictionary.seeAlso,`:`),rm(),mI(i.words)}}var Wn=500;var Va=(()=>{class t{constructor(){this.messages=We,this.cdr=p(Jy),this.dictionaryService=p(oi),this.destroyRef=p(ye),this.hideSearchBar=hU(!1),this.newTermIsSet=fU(),this.topMarker=pU.required(`topMarker`),this.searchTerm=``,this.dictionaryIsEmpty=!1,this.dictionaryTerm=null,this.termSpelling=``,this.hasDifferentSpellings=!1,this.partsOfSpeech=[],this.selectedPartsOfSpeech=[],this.words=[],this.termOptions=[],this.searchControl=new Nn$1(``),this.relatedTermOpenTime=-1/0}set term(i){this.dictionaryService.setTerm(i),this.searchControl.setValue(i,{emitEvent:!1}),this.termOptions=[]}selectPartOfSpeech(i){let n=this.normalizePartOfSpeech(i);this.selectedPartsOfSpeech.includes(n)?this.selectedPartsOfSpeech=this.selectedPartsOfSpeech.filter(e=>e!==n):this.selectedPartsOfSpeech=[...this.selectedPartsOfSpeech,n]}isPartOfSpeechSelected(i){return this.selectedPartsOfSpeech.includes(this.normalizePartOfSpeech(i))}ngOnInit(){this.dictionaryService.currentDictionaryState$.pipe(xe(this.destroyRef)).subscribe(i=>{this.searchTerm=i?.searchTerm||``,this.dictionaryTerm=i?.currentDictionaryTerm||null,this.dictionaryIsEmpty=!!i?.dictionaryIsEmpty,this.words=i?.seeAlsoWords||[],this.dictionaryTerm?.term&&(this.words=this.words.filter(n=>n!==this.dictionaryTerm?.term)),this.setTerm(this.dictionaryTerm)}),this.initSearchControl()}initSearchControl(){this.searchControl.valueChanges.subscribe(i=>{if(!i||i.length<this.dictionaryService.minimalSearchPattern){this.termOptions=[];return}this.termOptions=this.dictionaryService.searchTerms(i)||[],this.termOptions.length===1&&this.selectTermOption(this.termOptions[0])})}paste(i){let n=i.clipboardData?.getData(`text/plain`).replace(/\s+/g,` `).trim();n&&(i.preventDefault(),this.searchControl.setValue(n,{emitEvent:!1}),this.selectTermOption(n))}selectTermOption(i){this.dictionaryService.setTerm(i||``),this.termOptions=[],this.newTermIsSet.emit(i||``)}clickOnWord(){performance.now()-this.relatedTermOpenTime<Wn||this.openTerm(Gt())}openRelatedTerm(i){this.relatedTermOpenTime=performance.now(),this.openTerm(i)}openTerm(i){this.searchControl.setValue(i,{emitEvent:!1}),this.dictionaryService.setTerm(i),this.newTermIsSet.emit(i)}normalizePartOfSpeech(i){return i?.trim().toLowerCase()||``}setSpelling(i){let n=[...new Set(i?.articles.map(e=>e.originalTerm??i.term))];this.hasDifferentSpellings=n.length>1,this.termSpelling=(n.length===1?n[0]:i?.term)??``}setTerm(i){if(this.selectedPartsOfSpeech=[],this.dictionaryTerm=i,this.setSpelling(i),!i){this.partsOfSpeech=[],this.cdr.detectChanges();return}let n=i.articles.map(e=>this.normalizePartOfSpeech(e.partOfSpeech));this.partsOfSpeech=[...new Set(n)].filter(Boolean),this.topMarker()?.nativeElement?.scrollIntoView({block:`nearest`}),this.cdr.detectChanges()}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Xr({type:t,selectors:[[`app-dictionary-widget`]],viewQuery:function(n,e){n&1&&by(e.topMarker,gn,5),n&2&&SI()},inputs:{term:`term`,hideSearchBar:[1,`hideSearchBar`]},outputs:{newTermIsSet:`newTermIsSet`},decls:13,vars:7,consts:[[`topMarker`,``],[`auto`,`matAutocomplete`],[1,`top-marker`],[3,`pattern`],[1,`search-bar`],[1,`info-text`],[`multiple`,``,1,`parts-of-speech`],[1,`header`],[`lang`,``,1,`article`],[1,`words`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`form-field`],[`type`,`text`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,`matInput`,``,3,`keyup.enter`,`keyup`,`keydown`,`paste`,`formControl`,`matAutocomplete`],[3,`value`],[3,`keyup.enter`,`click`,`value`],[3,`selected`],[3,`selectionChange`,`selected`],[1,`article-header`],[1,`original-term`],[1,`transcription`],[`type`,`button`,1,`part-of-speech`,3,`selected`],[1,`dictionary`],[1,`etymology`],[1,`definitions`],[1,`definition`],[`type`,`button`,1,`part-of-speech`,3,`click`],[1,`lex-unit`],[1,`definition`,3,`click`],[3,`dblclick`],[`type`,`button`,1,`examples-button`],[1,`mark`],[1,`def-text`],[1,`synonym`],[1,`antonym`],[1,`details`],[`inline`,``],[3,`termOpen`,`wordSelect`,`text`],[1,`examples`],[1,`example`],[1,`original`,3,`dblclick`],[1,`translation`],[1,`title`],[1,`word`],[1,`word`,3,`dblclick`]],template:function(n,e){n&1&&(ay(0,`div`,2,0)(2,`app-external-dictionary-links`,3),uI(3,fn,9,3,`div`,4),uI(4,yn,2,1,`p`,5),uI(5,xn,3,1,`mat-chip-listbox`,6),na(6,`div`,7),uI(7,Cn,3,2,`span`),na(8,`span`),QI(9),Ed()(),gI(10,Ln,2,1,`div`,8,pI),uI(12,Vn,5,1,`div`,9)),n&2&&(rm(2),sy(`pattern`,e.searchTerm.trim().toLowerCase()),rm(),fI(e.hideSearchBar()?-1:3),rm(),fI(e.dictionaryIsEmpty?4:-1),rm(),fI(e.partsOfSpeech.length>1?5:-1),rm(2),fI(e.searchTerm.trim().toLowerCase()!==e.dictionaryTerm?.term?.trim()?.toLowerCase()?7:-1),rm(2),Td(` `,e.termSpelling,` `),rm(),mI(e.dictionaryTerm?.articles),rm(2),fI(e.words.length?12:-1))},dependencies:[Jt,wi,xi,Ce,Wt$1,Ki,nn$1,qi,lo,ao,Oe,zi,Xe,ti,je,Ko,Yo,Ke,zi$1,Ur,nn,an],styles:[`[_nghost-%COMP%]{display:block;padding:var(--%NS%padding-main);font-size:var(--%NS%dictionary-main-font-size)}.parts-of-speech[_ngcontent-%COMP%]{display:block;margin:var(--%NS%padding-small) 0;--%NS%mat-chip-elevated-container-color: var(--%NS%dictionary-label-background);--%NS%mat-chip-elevated-selected-container-color: var(--%NS%dictionary-label-background);--%NS%mat-chip-label-text-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-selected-label-text-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-with-icon-selected-icon-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-hover-state-layer-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-selected-hover-state-layer-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-outline-color: transparent;--%NS%mat-chip-flat-selected-outline-width: 1px;--%NS%mat-chip-label-text-size: 1em}.header[_ngcontent-%COMP%]{font-size:var(--%NS%dictionary-header-font-size);font-weight:700;display:flex;flex-wrap:wrap;align-items:center;gap:var(--%NS%padding-small)}.has-examples[_ngcontent-%COMP%]   .def-text[_ngcontent-%COMP%]{cursor:pointer}.article[_ngcontent-%COMP%]{margin:var(--%NS%padding-main) 0}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:var(--%NS%padding-small);margin:var(--%NS%padding-main) 0}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .original-term[_ngcontent-%COMP%]{font-weight:700}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .transcription[_ngcontent-%COMP%], .article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .part-of-speech[_ngcontent-%COMP%], .article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{padding:var(--%NS%padding-mini) var(--%NS%padding-small);border-radius:4px}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .transcription[_ngcontent-%COMP%]{color:var(--%NS%dictionary-transcription-color);background-color:var(--%NS%dictionary-transcription-background)}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{color:var(--%NS%dictionary-name-color);background-color:var(--%NS%dictionary-name-background)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]{margin:var(--%NS%padding-small) 0}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .mark[_ngcontent-%COMP%], .article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .examples-button[_ngcontent-%COMP%]{display:inline-block;width:20px;height:20px;margin-right:var(--%NS%padding-mini);vertical-align:text-bottom}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .mark[_ngcontent-%COMP%]{background:linear-gradient(var(--%NS%dictionary-label-background) 0 0) center/8px 8px no-repeat}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .examples-button[_ngcontent-%COMP%]{padding:0;border:0;border-radius:4px;font-size:20px;line-height:1;color:var(--%NS%dictionary-label-color);background:var(--%NS%dictionary-label-background);cursor:pointer}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .lex-unit[_ngcontent-%COMP%]{font-weight:700;font-size:1.2em;background-color:var(--%NS%dictionary-label-background);color:var(--%NS%dictionary-label-color);padding:var(--%NS%padding-mini) var(--%NS%padding-small);border-radius:4px}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .synonym[_ngcontent-%COMP%]{color:var(--%NS%color-accent);padding-left:var(--%NS%padding-small)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .antonym[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error);padding-left:var(--%NS%padding-small)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]{padding-left:var(--%NS%padding-small)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]{padding-left:var(--%NS%padding-small);margin:var(--%NS%padding-mini) 0}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]   .example[_ngcontent-%COMP%]{margin:var(--%NS%padding-small) 0}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]   .original[_ngcontent-%COMP%]{display:flex;align-items:center}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]   .translation[_ngcontent-%COMP%]{opacity:.8;padding-left:var(--%NS%padding-large)}.part-of-speech[_ngcontent-%COMP%]{border:0;font:inherit;font-weight:700;background-color:var(--%NS%dictionary-label-background);color:var(--%NS%dictionary-label-color);cursor:pointer}.part-of-speech.selected[_ngcontent-%COMP%]{outline:1px solid var(--%NS%color-accent)}.part-of-speech[_ngcontent-%COMP%]:focus-visible, .examples-button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%color-primary);outline-offset:2px}.words[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%padding-small)}.search-bar[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:center;gap:var(--%NS%padding-main);width:100%}.form-field[_ngcontent-%COMP%]{width:800px;max-width:90vw}.etymology[_ngcontent-%COMP%]{color:var(--%NS%color-accent)}`]})}}return t})();export{oi as i,Va as n,jn as r,Gt as t};