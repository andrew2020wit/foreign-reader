import{a as hn$1,i as cn$1,l as m,n as bt,p as rn$1,r as ce,s as kn$1,t as $}from"./chunk-KMwnKtu4.js";import{d as we,f as xt,i as _e,n as Ji,o as en$1,s as ft}from"./chunk-DQZrekfW.js";import{_ as qi,a as Nn$1,d as de,h as nn$1,i as Ki,u as Ur,y as zi}from"./chunk-DHquzuiS.js";import{r as Wt$1,t as Ce}from"./chunk-LsKEKRJT.js";import{Ar as nr,At as Ly,B as An$1,Bt as Od,Cr as ky,Dt as Ky,Er as lr,Et as Kr,F as $S,Fn as _f,Gr as tS,Gt as Oy,H as BI,Hr as sm,Ht as On$1,I as $U,In as aa,K as Bd,Kt as P,Mn as Zy,Mr as p,Mt as MD,On as Y,P as $I,Pn as _e$1,Pt as My,Q as Da,Qn as eS,Qt as R,Rn as al,Rr as qe,Sn as W,T as tn$1,Tn as XI,W as BU,Wn as ba,Wt as Ot$1,Xr as ue,Xt as Qr,Y as CA,Yt as Qh,Z as Cy,Zn as dp,_ as Ct,_t as Ic,an as Ry,at as F,bi as xy,bn as Vd,bt as Jh,ci as wC,cr as gv,ct as FU,dr as hs,ei as v,er as ee,et as Dm,fi as wn$1,gn as UI,gr as jU,gt as IC,hr as jI,ii as vi$1,kr as mS,kt as Ld,mn as Ty,ni as ve,nt as Ea,pi as wy,pr as io,qt as Py,rt as Ei,sn as SS,tt as E_,ui as wf,ur as ho,v as Pt$1,vi as xd,wi as zI,wn as X,wr as l3,wt as KI,x as We,y as Q,yn as VU,yr as k,zr as qi$1}from"./main-ODSVZYAA.js";function Mt(t,e,i){let n=e;for(;n--;)if(i(t[n],n,t))return n;return-1}var li=[` `,`	`,`
`,`\r`,`\xA0`,` `,` `,`.`,`,`,`!`,`?`,`:`,`;`,`…`,`¡`,`¿`,`'`,`"`,"`",`‘`,`’`,`‚`,`‛`,`“`,`”`,`„`,`‟`,`«`,`»`,`‹`,`›`,`-`,`–`,`—`,`―`,`[`,`]`,`(`,`)`,`{`,`}`,`<`,`>`,`/`,`\\`,`™`,`®`,`©`];function Dt(){let t=window.getSelection();if(!t)return``;let e=t.toString().trim();if(e)return e;let i=t.focusOffset,n=t.focusNode?.nodeValue;if(!n)return``;let a=n.split(``),o=Mt(a,i,p=>li.includes(p));o=o===-1?0:o+1;let h=a.findIndex((p,c)=>li.includes(p)&&c>=i);return h===-1&&(h=n.length),n.slice(o,h).trim()}var rn=al;function dn(t){return!!t[rn]}var ln=Symbol(`__destroy`);var Ot=Symbol(`__decoratorApplied`);function Pt(t){return typeof t==`string`?Symbol(`__destroy__${t}`):ln}function pn(t){t.prototype[Ot]=!0}function Ft(t,e){t[e]||(t[e]=new R)}function Rt(t,e){t[e]&&(t[e].next(),t[e].complete(),t[e]=null)}function zt(t){t instanceof Y&&t.unsubscribe()}function sn(t){Array.isArray(t)&&t.forEach(zt)}function Lt(t,e){return function(){if(t&&t.call(this),Rt(this,Pt()),e.arrayName&&sn(this[e.arrayName]),e.checkProperties)for(let i in this)e.blackList?.includes(i)||zt(this[i])}}function hn(t,e){t.prototype.ngOnDestroy=Lt(t.prototype.ngOnDestroy,e)}function mn(t,e){let i=t.ɵpipe;i.onDestroy=Lt(i.onDestroy,e)}function Bt(t={}){return e=>{dn(e)?mn(e,t):hn(e,t),pn(e)}}var pi=!1;function _n(t,e,i){let n=t[e];if(pi&&typeof n!=`function`)throw new Error(`${t.constructor.name} is using untilDestroyed but doesn't implement ${e}`);Ft(t,i),t[e]=function(){n.apply(this,arguments),Rt(this,i),t[e]=n}}function Vt(t,e){return i=>{let n=Pt(e);typeof e==`string`?_n(t,e,n):Ft(t,n);let a=t[n];return i.pipe(On$1(a))}}function Ht(t){return t.replace(/[\\^$.*+?()[\]{}|/]/g,`\\$&`)}function Wt(t,e){let i=e.index>=0?e.index:t.length+e.index;if(t.slice(i,i+e.pattern.length)!==e.pattern)return null;let n=t.length-(t.slice(0,e.index).length+e.pattern.length),a=t.slice(0,e.index)+e.replace;return n>0&&(a=a+t.slice(-1*n)),a}var jt=[`b`,`d`,`g`,`k`,`l`,`m`,`n`,`p`,`r`,`s`,`t`,`v`,`z`];var Gt=[{ruleId:`Possessive`,index:-2,pattern:`'s`,replace:``},{ruleId:`PossessiveTypographic`,index:-2,pattern:`’s`,replace:``},{ruleId:`PluralNounIES`,index:-3,pattern:`ies`,replace:`y`},{ruleId:`PluralNounMEN`,index:-3,pattern:`men`,replace:`man`},{ruleId:`PluralNounSES`,index:-4,pattern:`sses`,replace:`ss`},{ruleId:`PluralNounXES`,index:-3,pattern:`xes`,replace:`x`},{ruleId:`PluralNounCHES`,index:-4,pattern:`ches`,replace:`ch`},{ruleId:`PluralNounSHES`,index:-4,pattern:`shes`,replace:`sh`},{ruleId:`PluralNounS`,index:-1,pattern:`s`,replace:``},{ruleId:`PluralNounES`,index:-2,pattern:`es`,replace:``},{ruleId:`PluralNounVES`,index:-3,pattern:`ves`,replace:`f`},{ruleId:`PluralNounVESWithE`,index:-3,pattern:`ves`,replace:`fe`},{ruleId:`AdverbILY`,index:-3,pattern:`ily`,replace:`y`},{ruleId:`AdverbICALLY`,index:-4,pattern:`ally`,replace:``},{ruleId:`AdverbBLY`,index:-3,pattern:`bly`,replace:`ble`},{ruleId:`Adverb`,index:-2,pattern:`ly`,replace:``},{ruleId:`VerbIed`,index:-3,pattern:`ied`,replace:`y`},{ruleId:`VerbEEd`,index:-2,pattern:`ed`,replace:`e`},{ruleId:`VerbEd`,index:-2,pattern:`ed`,replace:``},...jt.map(t=>({ruleId:`VerbDoubledConsonantEd`,index:-4,pattern:`${t}${t}ed`,replace:t})),{ruleId:`VerbEIng`,index:-3,pattern:`ing`,replace:`e`},{ruleId:`VerbIng`,index:-3,pattern:`ing`,replace:``},...jt.map(t=>({ruleId:`VerbDoubledConsonantIng`,index:-5,pattern:`${t}${t}ing`,replace:t})),{ruleId:`ComparativeY`,index:-3,pattern:`ier`,replace:`y`},{ruleId:`ComparativeE`,index:-2,pattern:`er`,replace:`e`},{ruleId:`Comparative`,index:-2,pattern:`er`,replace:``},{ruleId:`SuperlativeY`,index:-4,pattern:`iest`,replace:`y`},{ruleId:`SuperlativeE`,index:-3,pattern:`est`,replace:`e`},{ruleId:`Superlative`,index:-3,pattern:`est`,replace:``},{ruleId:`NessSuffixY`,index:-5,pattern:`iness`,replace:`y`},{ruleId:`NessSuffix`,index:-4,pattern:`ness`,replace:``},{ruleId:`MentSuffix`,index:-4,pattern:`ment`,replace:``}];function $t(t){let e=t.trim().split(`
`);return new Map(e.map(i=>{let[n,...a]=i.trim().split(`|`);return[n,a]}))}var qt=(()=>{class t{async load(){let{wordNetExceptions:i}=await import(`./chunk-DpXf-mDq.js`);return $t(i)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=F({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();var Qt=(()=>{class t{constructor(){this.bookService=p(We),this.irregularFormsService=p(qt),this.morphologySettingsService=p(hn$1),this.currentDictionaryState$=new An$1(null),this.minimalSearchPattern=2,this.maxNumberOfSearchResults=50,this.importedMorphology={},this.importedReplaceRules=[],this.builtInIrregularForms=/* @__PURE__ */ new Map,this.dictionaryIsEmpty=!0,this.searchTerm=``,this.terms=[],this.seeAlsoWords=[],this.bookService.dictionaryUpdated$.pipe(ho(void 0),qi$1(()=>Ic([this.bookService.getMorphology$(),this.bookService.getDictionaryTerms$(),this.bookService.getMorphologyReplaceRules$()]).pipe(Ot$1(1)))).subscribe(([i,n,a])=>{this.importedMorphology=i?.morphology||{},this.importedReplaceRules=a?.morphologyReplaceRules||[],n.length?(this.terms=n,this.dictionaryIsEmpty=!1):this.dictionaryIsEmpty=!0,this.setDictionaryState(null),this.searchTerm&&this.setTerm(this.searchTerm)}),this.loadBuiltInIrregularForms()}searchTerms(i){if(i.length<this.minimalSearchPattern)return null;let n=new RegExp(i.split(`*`).map(Ht).join(`.+`),`iu`);return this.terms.filter(a=>n.test(a)).slice(0,this.maxNumberOfSearchResults)}setTerm(i){this.searchTerm=i,this.setDictionaryState(null);let n=this.normalizeTerm(i),a=this.findBaseForms(n),o=this.checkTerm(n)||a[0];o&&(this.seeAlsoWords=a,this.setDictionaryState(o))}normalizeTerm(i){return i.trim().toLowerCase()}findBaseForms(i){let n=this.morphologySettingsService.isBuiltInMorphologyUsed(),a=n?this.builtInIrregularForms.get(i)||[]:[this.importedMorphology[i]?.o],h=(n?Gt:this.importedReplaceRules).map(c=>Wt(i,c));return[.../* @__PURE__ */ new Set([...a,...h])].filter(c=>!!c&&!!this.checkTerm(c))}async loadBuiltInIrregularForms(){try{this.builtInIrregularForms=await this.irregularFormsService.load()}catch(i){console.error(i);return}this.builtInIrregularForms.has(this.normalizeTerm(this.searchTerm))&&this.setTerm(this.searchTerm)}setDictionaryState(i){if(!i){this.setNullState();return}this.bookService.getDictionaryItem$(i).subscribe(n=>{this.currentDictionaryState$.next({currentDictionaryTerm:n,dictionaryIsEmpty:this.dictionaryIsEmpty,searchTerm:this.searchTerm,seeAlsoWords:this.seeAlsoWords})})}setNullState(){this.seeAlsoWords=[],this.currentDictionaryState$.next({currentDictionaryTerm:null,dictionaryIsEmpty:this.dictionaryIsEmpty,searchTerm:this.searchTerm,seeAlsoWords:this.seeAlsoWords})}checkTerm(i){return this.terms.includes(i)?i:``}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵprov=F({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();var mi=new v(`mat-chips-default-options`,{providedIn:`root`,factory:()=>({separatorKeyCodes:[13]})});var Ut=new v(`MatChipAvatar`);var Kt=new v(`MatChipLeadingIcon`);var Yt=new v(`MatChipTrailingIcon`);var Zt=new v(`MatChipEdit`);var Xt=new v(`MatChipRemove`);var ui=new v(`MatChip`);var tn=(()=>{class t{_elementRef=p(ee);_parentChip=p(ui);_isPrimary=!0;_isLeading=!1;get disabled(){return this._disabled||this._parentChip?.disabled||!1}set disabled(i){this._disabled=i}_disabled=!1;tabIndex=-1;_allowFocusWhenDisabled=!1;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?``:null}constructor(){p(wn$1).load(Pt$1),this._elementRef.nativeElement.nodeName===`BUTTON`&&this._elementRef.nativeElement.setAttribute(`type`,`button`)}focus(){this._elementRef.nativeElement.focus()}static ɵfac=function(n){return new(n||t)};static ɵdir=_e$1({type:t,selectors:[[``,`matChipContent`,``]],hostAttrs:[1,`mat-mdc-chip-action`,`mdc-evolution-chip__action`,`mdc-evolution-chip__action--presentational`],hostVars:8,hostBindings:function(n,a){n&2&&(xd(`disabled`,a._getDisabledAttribute())(`aria-disabled`,a.disabled),Vd(`mdc-evolution-chip__action--primary`,a._isPrimary)(`mdc-evolution-chip__action--secondary`,!a._isPrimary)(`mdc-evolution-chip__action--trailing`,!a._isPrimary&&!a._isLeading))},inputs:{disabled:[2,`disabled`,`disabled`,qe],tabIndex:[2,`tabIndex`,`tabIndex`,i=>i==null?-1:$U(i)],_allowFocusWhenDisabled:`_allowFocusWhenDisabled`}})}return t})();var nn=(()=>{class t extends tn{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(i){!this.disabled&&this._isPrimary&&(i.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}_handleKeydown(i){(i.keyCode===13||i.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(i.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}static ɵfac=(()=>{let i;return function(a){return(i||(i=Kr(t)))(a||t)}})();static ɵdir=_e$1({type:t,selectors:[[``,`matChipAction`,``]],hostVars:3,hostBindings:function(n,a){n&1&&My(`click`,function(h){return a._handleClick(h)})(`keydown`,function(h){return a._handleKeydown(h)}),n&2&&(xd(`tabindex`,a._getTabindex()),Vd(`mdc-evolution-chip__action--presentational`,!1))},features:[lr]})}return t})();var si=(()=>{class t{_changeDetectorRef=p(gv);_elementRef=p(ee);_tagName=p(FU);_ngZone=p(k);_focusMonitor=p(E_);_globalRippleOptions=p(Q,{optional:!0});_document=p(P);_onFocus=new R;_onBlur=new R;_isBasicChip=!1;role=null;_hasFocusInternal=!1;_pendingFocus=!1;_actionChanges;_animationsDisabled=l3();_allAvatars;_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=p(vi$1).getId(`mat-mdc-chip-`);ariaLabel=null;ariaDescription=null;_chipListDisabled=!1;_hadFocusOnRemove=!1;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(i){this._value=i}_value;color;removable=!0;highlighted=!1;disableRipple=!1;get disabled(){return this._disabled||this._chipListDisabled}set disabled(i){this._disabled=i}_disabled=!1;removed=new X;destroyed=new X;basicChipAttrName=`mat-basic-chip`;avatar;leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=p(Ct);_injector=p(W);constructor(){let i=p(wn$1);i.load(Pt$1),i.load(Ei),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:`mat-mdc-chip-ripple`,disabled:this._isRippleDisabled()})}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(`.mat-mdc-chip-action-label`),this._pendingFocus&&(this._pendingFocus=!1,this.focus())}ngAfterContentInit(){this._actionChanges=MD(this._allAvatars.changes,this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck())}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled())}ngOnDestroy(){this.destroyed.emit({chip:this}),this.destroyed.complete(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe()}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}))}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasLeadingGraphic(){return!!(this.leadingIcon||this.avatar)}_hasTrailingIcon(){return!!(this.trailingIcon||this.removeIcon)}_handleKeydown(i){(i.keyCode===8&&!i.repeat||i.keyCode===46)&&(i.preventDefault(),this.remove())}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=!0)}_getSourceAction(i){return this._getActions().find(n=>{let a=n._elementRef.nativeElement;return a===i||a.contains(i)})}_getActions(){let i=[];return this.editIcon&&i.push(this.editIcon),this.primaryAction&&i.push(this.primaryAction),this.removeIcon&&i.push(this.removeIcon),i}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(i){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(i=>{let n=i!==null;n!==this._hasFocusInternal&&(this._hasFocusInternal=n,n?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))))})}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){let i=[`*`,[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],n=[`*`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function a(h,p){h&1&&(aa(0,`span`,3),Ry(1,1),Od())}function o(h,p){h&1&&(aa(0,`span`,7),Ry(1,2),Od())}return Qr({type:t,selectors:[[`mat-basic-chip`],[``,`mat-basic-chip`,``],[`mat-chip`],[``,`mat-chip`,``]],contentQueries:function(p,c,b){if(p&1&&Oy(b,Ut,5)(b,Kt,5)(b,Zt,5)(b,Yt,5)(b,Xt,5)(b,Ut,5)(b,Kt,5)(b,Yt,5)(b,Zt,5)(b,Xt,5),p&2){let _;ky(_=Py())&&(c.avatar=_.first),ky(_=Py())&&(c.leadingIcon=_.first),ky(_=Py())&&(c.editIcon=_.first),ky(_=Py())&&(c.trailingIcon=_.first),ky(_=Py())&&(c.removeIcon=_.first),ky(_=Py())&&(c._allAvatars=_),ky(_=Py())&&(c._allLeadingIcons=_),ky(_=Py())&&(c._allTrailingIcons=_),ky(_=Py())&&(c._allEditIcons=_),ky(_=Py())&&(c._allRemoveIcons=_)}},viewQuery:function(p,c){if(p&1&&Ld(nn,5),p&2){let b;ky(b=Py())&&(c.primaryAction=b.first)}},hostAttrs:[1,`mat-mdc-chip`],hostVars:33,hostBindings:function(p,c){p&1&&My(`keydown`,function(_){return c._handleKeydown(_)}),p&2&&(Ty(`id`,c.id),xd(`role`,c.role)(`aria-label`,c.ariaLabel),mS(`mat-`+(c.color||`primary`)),Vd(`mdc-evolution-chip`,!c._isBasicChip)(`mdc-evolution-chip--disabled`,c.disabled)(`mdc-evolution-chip--with-trailing-action`,c._hasTrailingIcon())(`mdc-evolution-chip--with-primary-graphic`,c._hasLeadingGraphic())(`mdc-evolution-chip--with-primary-icon`,c.leadingIcon||c.avatar)(`mdc-evolution-chip--with-avatar`,c.avatar)(`mat-mdc-chip-with-avatar`,c.avatar)(`mat-mdc-chip-with-leading-icon`,c.leadingIcon)(`mat-mdc-chip-highlighted`,c.highlighted)(`mat-mdc-chip-disabled`,c.disabled)(`mat-mdc-basic-chip`,c._isBasicChip)(`mat-mdc-standard-chip`,!c._isBasicChip)(`mat-mdc-chip-with-trailing-icon`,c._hasTrailingIcon())(`_mat-animation-noopable`,c._animationsDisabled))},inputs:{role:`role`,id:`id`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaDescription:[0,`aria-description`,`ariaDescription`],value:`value`,color:`color`,removable:[2,`removable`,`removable`,qe],highlighted:[2,`highlighted`,`highlighted`,qe],disableRipple:[2,`disableRipple`,`disableRipple`,qe],disabled:[2,`disabled`,`disabled`,qe]},outputs:{removed:`removed`,destroyed:`destroyed`},exportAs:[`matChip`],features:[ba([{provide:ui,useExisting:t}])],ngContentSelectors:n,decls:9,vars:2,consts:[[1,`mat-mdc-chip-focus-overlay`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`],[`matChipContent`,``],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`]],template:function(p,c){p&1&&(xy(i),Cy(0,`span`,0),aa(1,`span`,1)(2,`span`,2),jI(3,a,2,0,`span`,3),aa(4,`span`,4),Ry(5),Cy(6,`span`,5),Od(),Cy(7,`span`,6),Od()(),jI(8,o,2,0,`span`,7)),p&2&&(Dm(3),BI(c._hasLeadingGraphic()?3:-1),Dm(5),BI(c._hasTrailingIcon()?8:-1))},dependencies:[tn],styles:[`.mdc-evolution-chip,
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
`],encapsulation:2})})()}return t})();var vi=(()=>{class t extends si{_defaultOptions=p(mi,{optional:!0});chipListSelectable=!0;_chipListMultiple=!1;_chipListHideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get selectable(){return this._selectable&&this.chipListSelectable}set selectable(i){this._selectable=i,this._changeDetectorRef.markForCheck()}_selectable=!0;get selected(){return this._selected}set selected(i){this._setSelectedState(i,!1,!0)}_selected=!1;get ariaSelected(){return this.selectable?this.selected.toString():null}basicChipAttrName=`mat-basic-chip-option`;selectionChange=new X;ngOnInit(){super.ngOnInit(),this.role=`presentation`}select(){this._setSelectedState(!0,!1,!0)}deselect(){this._setSelectedState(!1,!1,!0)}selectViaInteraction(){this._setSelectedState(!0,!0,!0)}toggleSelected(i=!1){return this._setSelectedState(!this.selected,i,!0),this.selected}_handlePrimaryActionInteraction(){this.disabled||(this.focus(),this.selectable&&this.toggleSelected(!0))}_hasLeadingGraphic(){return this.leadingIcon||this.avatar?!0:!this._chipListHideSingleSelectionIndicator||this._chipListMultiple}_setSelectedState(i,n,a){i!==this.selected&&(this._selected=i,a&&this.selectionChange.emit({source:this,isUserInput:n,selected:this.selected}),this._changeDetectorRef.markForCheck())}static ɵfac=(()=>{let i;return function(a){return(i||(i=Kr(t)))(a||t)}})();static ɵcmp=(function(){let i=[`*`,[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],n=[`*`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function a(h,p){h&1&&(aa(0,`span`,3),Ry(1,1),aa(2,`span`,8),dp(),aa(3,`svg`,9),Cy(4,`path`,10),Od()()())}function o(h,p){h&1&&(aa(0,`span`,7),Ry(1,2),Od())}return Qr({type:t,selectors:[[`mat-basic-chip-option`],[``,`mat-basic-chip-option`,``],[`mat-chip-option`],[``,`mat-chip-option`,``]],hostAttrs:[1,`mat-mdc-chip`,`mat-mdc-chip-option`],hostVars:39,hostBindings:function(p,c){p&2&&(Ty(`id`,c.id),xd(`tabindex`,null)(`aria-label`,null)(`aria-description`,null)(`role`,c.role),Vd(`mdc-evolution-chip`,!c._isBasicChip)(`mdc-evolution-chip--filter`,!c._isBasicChip)(`mdc-evolution-chip--selectable`,!c._isBasicChip)(`mat-mdc-chip-selected`,c.selected)(`mat-mdc-chip-multiple`,c._chipListMultiple)(`mat-mdc-chip-disabled`,c.disabled)(`mat-mdc-chip-with-avatar`,c.avatar)(`mat-mdc-chip-with-leading-icon`,c.leadingIcon)(`mdc-evolution-chip--disabled`,c.disabled)(`mdc-evolution-chip--selected`,c.selected)(`mdc-evolution-chip--selecting`,!c._animationsDisabled)(`mdc-evolution-chip--with-trailing-action`,c._hasTrailingIcon())(`mdc-evolution-chip--with-primary-icon`,c.leadingIcon||c.avatar)(`mdc-evolution-chip--with-primary-graphic`,c._hasLeadingGraphic())(`mdc-evolution-chip--with-avatar`,c.avatar)(`mat-mdc-chip-highlighted`,c.highlighted)(`mat-mdc-chip-with-trailing-icon`,c._hasTrailingIcon()))},inputs:{selectable:[2,`selectable`,`selectable`,qe],selected:[2,`selected`,`selected`,qe]},outputs:{selectionChange:`selectionChange`},features:[ba([{provide:si,useExisting:t},{provide:ui,useExisting:t}]),lr],ngContentSelectors:n,decls:9,vars:6,consts:[[1,`mat-mdc-chip-focus-overlay`],[`role`,`presentation`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`],[`matChipAction`,``,`role`,`option`,3,`_allowFocusWhenDisabled`],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[`role`,`presentation`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`],[1,`mdc-evolution-chip__checkmark`],[`viewBox`,`-2 -3 30 30`,`focusable`,`false`,`aria-hidden`,`true`,1,`mdc-evolution-chip__checkmark-svg`],[`fill`,`none`,`stroke`,`currentColor`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-evolution-chip__checkmark-path`]],template:function(p,c){p&1&&(xy(i),Cy(0,`span`,0),aa(1,`span`,1)(2,`button`,2),jI(3,a,5,0,`span`,3),aa(4,`span`,4),Ry(5),Cy(6,`span`,5)(7,`span`,6),Od()()(),jI(8,o,2,0,`span`,7)),p&2&&(Dm(2),wy(`_allowFocusWhenDisabled`,!0),xd(`aria-description`,c.ariaDescription)(`aria-label`,c.ariaLabel)(`aria-selected`,c.ariaSelected),Dm(),BI(c._hasLeadingGraphic()?3:-1),Dm(5),BI(c._hasTrailingIcon()?8:-1))},dependencies:[nn],styles:[`.mdc-evolution-chip,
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
`],encapsulation:2})})()}return t})();var yn=(()=>{class t{_elementRef=p(ee);_changeDetectorRef=p(gv);_dir=p(io,{optional:!0});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new R;_defaultRole=`presentation`;get chipFocusChanges(){return this._getChipStream(i=>i._onFocus)}get chipDestroyedChanges(){return this._getChipStream(i=>i.destroyed)}get chipRemovedChanges(){return this._getChipStream(i=>i.removed)}get disabled(){return this._disabled}set disabled(i){this._disabled=i,this._syncChipsState()}_disabled=!1;get empty(){return!this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(i){this._explicitRole=i}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new nr;ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip()}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete()}_hasFocusedChip(){return this._chips&&this._chips.some(i=>i._hasFocus())}_syncChipsState(){this._chips?.forEach(i=>{i._chipListDisabled=this._disabled,i._changeDetectorRef.markForCheck()})}focus(){}_handleKeydown(i){this._originatesFromChip(i)&&this._keyManager.onKeydown(i)}_isValidIndex(i){return i>=0&&i<this._chips.length}_allowFocusEscape(){let i=this._elementRef.nativeElement.tabIndex;i!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=i))}_getChipStream(i){return this._chips.changes.pipe(ho(null),qi$1(()=>MD(...this._chips.map(i))))}_originatesFromChip(i){let n=i.target;for(;n&&n!==this._elementRef.nativeElement;){if(n.classList.contains(`mat-mdc-chip`))return!0;n=n.parentElement}return!1}_setUpFocusManagement(){this._chips.changes.pipe(ho(this._chips)).subscribe(i=>{let n=[];i.forEach(a=>a._getActions().forEach(o=>n.push(o))),this._chipActions.reset(n),this._chipActions.notifyOnChanges()}),this._keyManager=new _f(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:`ltr`).withHomeAndEnd().skipPredicate(i=>this._skipPredicate(i)),this.chipFocusChanges.pipe(On$1(this._destroyed)).subscribe(({chip:i})=>{let n=i._getSourceAction(document.activeElement);n&&this._keyManager.updateActiveItem(n)}),this._dir?.change.pipe(On$1(this._destroyed)).subscribe(i=>this._keyManager.withHorizontalOrientation(i))}_skipPredicate(i){return i.disabled}_trackChipSetChanges(){this._chips.changes.pipe(ho(null),On$1(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus()})}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(On$1(this._destroyed)).subscribe(i=>{let a=this._chips.toArray().indexOf(i.chip),o=i.chip._hasFocus(),h=i.chip._hadFocusOnRemove&&this._keyManager.activeItem&&i.chip._getActions().includes(this._keyManager.activeItem),p=o||h;this._isValidIndex(a)&&p&&(this._lastDestroyedFocusedChipIndex=a)})}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let i=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),n=this._chips.toArray()[i];n.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():n.focus()}else this.focus();this._lastDestroyedFocusedChipIndex=null}}static ɵfac=function(n){return new(n||t)};static ɵcmp=(function(){return Qr({type:t,selectors:[[`mat-chip-set`]],contentQueries:function(a,o,h){if(a&1&&Oy(h,si,5),a&2){let p;ky(p=Py())&&(o._chips=p)}},hostAttrs:[1,`mat-mdc-chip-set`,`mdc-evolution-chip-set`],hostVars:1,hostBindings:function(a,o){a&1&&My(`keydown`,function(p){return o._handleKeydown(p)}),a&2&&xd(`role`,o.role)},inputs:{disabled:[2,`disabled`,`disabled`,qe],role:`role`,tabIndex:[2,`tabIndex`,`tabIndex`,n=>n==null?0:$U(n)]},ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(a,o){a&1&&(xy(),Da(0,`div`,0),Ry(1),Ea())},styles:[`.mat-mdc-chip-set {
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
`],encapsulation:2})})()}return t})();var hi=class{source;value;constructor(e,i){this.source=e,this.value=i}};var bn={provide:de,useExisting:hs(()=>gi),multi:!0};var gi=(()=>{class t extends yn{_onTouched=()=>{};_onChange=()=>{};_defaultRole=`listbox`;_defaultOptions=p(mi,{optional:!0});get multiple(){return this._multiple}set multiple(i){this._multiple=i,this._syncListboxProperties()}_multiple=!1;get selected(){let i=this._chips.toArray().filter(n=>n.selected);return this.multiple?i:i[0]}ariaOrientation=`horizontal`;get selectable(){return this._selectable}set selectable(i){this._selectable=i,this._syncListboxProperties()}_selectable=!0;compareWith=(i,n)=>i===n;required=!1;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(i){this._hideSingleSelectionIndicator=i,this._syncListboxProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get chipSelectionChanges(){return this._getChipStream(i=>i.selectionChange)}get chipBlurChanges(){return this._getChipStream(i=>i._onBlur)}get value(){return this._value}set value(i){this._chips&&this._chips.length&&this._setSelectionByValue(i,!1),this._value=i}_value;change=new X;_chips=void 0;ngAfterContentInit(){this._chips.changes.pipe(ho(null),On$1(this._destroyed)).subscribe(()=>{this.value!==void 0&&Promise.resolve().then(()=>{this._setSelectionByValue(this.value,!1)}),this._syncListboxProperties()}),this.chipBlurChanges.pipe(On$1(this._destroyed)).subscribe(()=>this._blur()),this.chipSelectionChanges.pipe(On$1(this._destroyed)).subscribe(i=>{this.multiple||this._chips.forEach(n=>{n!==i.source&&n._setSelectedState(!1,!1,!1)}),i.isUserInput&&this._propagateChanges()})}focus(){if(this.disabled)return;let i=this._getFirstSelectedChip();i&&!i.disabled?i.focus():this._chips.length>0?this._keyManager.setFirstItemActive():this._elementRef.nativeElement.focus()}writeValue(i){i!=null?this.value=i:this.value=void 0}registerOnChange(i){this._onChange=i}registerOnTouched(i){this._onTouched=i}setDisabledState(i){this.disabled=i}_setSelectionByValue(i,n=!0){this._clearSelection(),Array.isArray(i)?i.forEach(a=>this._selectValue(a,n)):this._selectValue(i,n)}_blur(){this.disabled||setTimeout(()=>{this.focused||this._markAsTouched()})}_keydown(i){i.keyCode===9&&super._allowFocusEscape()}_markAsTouched(){this._onTouched(),this._changeDetectorRef.markForCheck()}_propagateChanges(){let i=null;Array.isArray(this.selected)?i=this.selected.map(n=>n.value):i=this.selected?this.selected.value:void 0,this._value=i,this.change.emit(new hi(this,i)),this._onChange(i),this._changeDetectorRef.markForCheck()}_clearSelection(i){this._chips.forEach(n=>{n!==i&&n.deselect()})}_selectValue(i,n){let a=this._chips.find(o=>o.value!=null&&this.compareWith(o.value,i));return a&&(n?a.selectViaInteraction():a.select()),a}_syncListboxProperties(){this._chips&&Promise.resolve().then(()=>{this._chips.forEach(i=>{i._chipListMultiple=this.multiple,i.chipListSelectable=this._selectable,i._chipListHideSingleSelectionIndicator=this.hideSingleSelectionIndicator,i._changeDetectorRef.markForCheck()})})}_getFirstSelectedChip(){return Array.isArray(this.selected)?this.selected.length?this.selected[0]:void 0:this.selected}_skipPredicate(i){return!1}static ɵfac=(()=>{let i;return function(a){return(i||(i=Kr(t)))(a||t)}})();static ɵcmp=(function(){return Qr({type:t,selectors:[[`mat-chip-listbox`]],contentQueries:function(a,o,h){if(a&1&&Oy(h,vi,5),a&2){let p;ky(p=Py())&&(o._chips=p)}},hostAttrs:[1,`mdc-evolution-chip-set`,`mat-mdc-chip-listbox`],hostVars:10,hostBindings:function(a,o){a&1&&My(`focus`,function(){return o.focus()})(`blur`,function(){return o._blur()})(`keydown`,function(p){return o._keydown(p)}),a&2&&(Ty(`tabIndex`,o.disabled||o.empty?-1:o.tabIndex),xd(`role`,o.role)(`aria-required`,o.role?o.required:null)(`aria-disabled`,o.disabled.toString())(`aria-multiselectable`,o.multiple)(`aria-orientation`,o.ariaOrientation),Vd(`mat-mdc-chip-list-disabled`,o.disabled)(`mat-mdc-chip-list-required`,o.required))},inputs:{multiple:[2,`multiple`,`multiple`,qe],ariaOrientation:[0,`aria-orientation`,`ariaOrientation`],selectable:[2,`selectable`,`selectable`,qe],compareWith:`compareWith`,required:[2,`required`,`required`,qe],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,qe],value:`value`},outputs:{change:`change`},features:[ba([bn]),lr],ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(a,o){a&1&&(xy(),Da(0,`div`,0),Ry(1),Ea())},styles:[`.mat-mdc-chip-set {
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
`],encapsulation:2})})()}return t})();var en=(()=>{class t{static ɵfac=function(n){return new(n||t)};static ɵmod=ve({type:t});static ɵinj=ue({providers:[xt,{provide:mi,useValue:{separatorKeyCodes:[13]}}],imports:[wf]})}return t})();var an=(()=>{class t{constructor(){this.link=VU.required(),this.pattern=VU.required(),this.computedLink=$S(()=>{let i=this.link().link,n=encodeURIComponent(this.pattern());return i.replace(m,()=>n)})}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Qr({type:t,selectors:[[`app-external-dictionary-link`]],inputs:{link:[1,`link`],pattern:[1,`pattern`]},decls:2,vars:2,consts:[[`target`,`_blank`,1,`link`,3,`href`]],template:function(n,a){n&1&&(Da(0,`a`,0),SS(1),Ea()),n&2&&(Ty(`href`,a.computedLink(),sm),Dm(),Bd(` `,a.link().label,`
`))},encapsulation:2,changeDetection:1})}}return t})();var wn=(t,e)=>e.link;function Cn(t,e){if(t&1&&Cy(0,`app-external-dictionary-link`,0),t&2){let i=e.$implicit,n=XI(2);wy(`link`,i)(`pattern`,n.pattern())}}function Sn(t,e){if(t&1&&$I(0,Cn,1,2,`app-external-dictionary-link`,0,wn),t&2){let i=XI();zI(i.externalDictionaryService.items())}}var cn=(()=>{class t{constructor(){this.pattern=VU.required(),this.externalDictionaryService=p(kn$1)}static{this.ɵfac=function(n){return new(n||t)}}static{this.ɵcmp=Qr({type:t,selectors:[[`app-external-dictionary-links`]],inputs:{pattern:[1,`pattern`]},decls:1,vars:1,consts:[[3,`link`,`pattern`]],template:function(n,a){n&1&&jI(0,Sn,2,0),n&2&&BI(a.pattern()?0:-1)},dependencies:[an],styles:[`[_nghost-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%padding-mini) var(--%NS%padding-small);margin:var(--%NS%padding-small) 0}`],changeDetection:1})}}return t})();var kn=[`topMarker`];function Nn(t,e){if(t&1){let i=KI();aa(0,`mat-option`,13),My(`keyup.enter`,function(){let a=Qh(i).$implicit,o=XI(2);return Jh(o.selectTermOption(a))})(`click`,function(){let a=Qh(i).$implicit,o=XI(2);return Jh(o.selectTermOption(a))}),SS(1),Od()}if(t&2){let i=e.$implicit;wy(`value`,i),Dm(),Bd(` `,i,` `)}}function In(t,e){if(t&1){let i=KI();aa(0,`div`,4)(1,`mat-form-field`,10)(2,`mat-label`),SS(3),Od(),aa(4,`input`,11),wC(),My(`keyup.enter`,function(){Qh(i);let a=XI();return Jh(a.selectTermOption(a.searchControl.value))})(`keyup`,function(a){return a.stopPropagation()})(`keydown`,function(a){return a.stopPropagation()})(`paste`,function(){Qh(i);let a=XI();return Jh(a.paste())}),Od(),aa(5,`mat-autocomplete`,null,1),$I(7,Nn,2,2,`mat-option`,12,UI),Od()()()}if(t&2){let i=tS(6),n=XI();Dm(3),Zy(n.messages().dictionary.term),Dm(),wy(`formControl`,n.searchControl)(`matAutocomplete`,i),IC(),Dm(3),zI(n.termOptions)}}function Mn(t,e){if(t&1&&(aa(0,`p`,5),SS(1),Od()),t&2){let i=XI();Dm(),Zy(i.messages().dictionary.isEmpty)}}function Dn(t,e){if(t&1){let i=KI();aa(0,`mat-chip-option`,15),My(`selectionChange`,function(a){let o=Qh(i).$implicit,h=XI(2);return Jh(a.isUserInput&&h.selectPartOfSpeech(o))}),SS(1),Od()}if(t&2){let i=e.$implicit,n=XI(2);wy(`selected`,n.isPartOfSpeechSelected(i)),Dm(),Bd(` `,i,` `)}}function En(t,e){if(t&1&&(aa(0,`mat-chip-listbox`,6),$I(1,Dn,2,2,`mat-chip-option`,14,UI),Od()),t&2){let i=XI();xd(`aria-label`,i.messages().dictionary.partsOfSpeech),Dm(),zI(i.partsOfSpeech)}}function Tn(t,e){t&1&&SS(0,` => `)}function An(t,e){if(t&1&&(aa(0,`span`),SS(1),jI(2,Tn,1,0),Od()),t&2){let i=XI();Dm(),Bd(` `,i.searchTerm,` `),Dm(),BI(i.dictionaryTerm?.term?2:-1)}}function On(t,e){if(t&1&&(aa(0,`span`,17),SS(1),Od()),t&2){let i=XI(2).$implicit;Dm(),Bd(` `,i.transcription,` `)}}function Pn(t,e){if(t&1){let i=KI();aa(0,`button`,23),My(`click`,function(){Qh(i);let a=XI(2).$implicit,o=XI();return Jh(o.selectPartOfSpeech(a.partOfSpeech))}),SS(1),Od()}if(t&2){let i=XI(2).$implicit,n=XI();Vd(`selected`,n.isPartOfSpeechSelected(i.partOfSpeech)),xd(`aria-pressed`,n.isPartOfSpeechSelected(i.partOfSpeech)),Dm(),Bd(` `,i.partOfSpeech,` `)}}function Fn(t,e){if(t&1&&(aa(0,`span`,19),SS(1),Od()),t&2){let i=XI(2).$implicit;Dm(),Bd(` `,i.dictionaryName,` `)}}function Rn(t,e){if(t&1&&(aa(0,`div`,20),SS(1),Od()),t&2){let i=XI(2).$implicit,n=XI();Dm(),Ky(``,n.messages().dictionary.etymology,`: `,i.etymology)}}function zn(t,e){if(t&1&&(aa(0,`div`,24),SS(1),Od()),t&2){let i=XI().$implicit;Dm(),Bd(` `,i.lexicalUnit,` `)}}function Ln(t,e){if(t&1&&(aa(0,`button`,27)(1,`mat-icon`,33),SS(2),Od()()),t&2){let i=XI().$implicit,n=XI(3);xd(`aria-label`,n.messages().dictionary.examples)(`aria-expanded`,!!i.showDetails),Dm(2),Zy(i.showDetails?`expand_less`:`expand_more`)}}function Bn(t,e){t&1&&Cy(0,`span`,28)}function Vn(t,e){if(t&1){let i=KI();aa(0,`div`,30),SS(1),aa(2,`span`,26),My(`dblclick`,function(){Qh(i);let a=XI(4);return Jh(a.clickOnWord())}),SS(3),Od()()}if(t&2){let i=XI().$implicit,n=XI(3);Dm(),Bd(` `,n.messages().dictionary.synonym,`: `),Dm(2),Zy(i.synonym)}}function Hn(t,e){if(t&1){let i=KI();aa(0,`div`,31),SS(1),aa(2,`span`,26),My(`dblclick`,function(){Qh(i);let a=XI(4);return Jh(a.clickOnWord())}),SS(3),Od()()}if(t&2){let i=XI().$implicit,n=XI(3);Dm(),Bd(` `,n.messages().dictionary.antonym,`: `),Dm(2),Zy(i.antonym)}}function Wn(t,e){if(t&1){let i=KI();aa(0,`div`,35)(1,`div`,36),My(`dblclick`,function(){Qh(i);let a=XI(5);return Jh(a.clickOnWord())}),aa(2,`span`),SS(3),Od()(),aa(4,`div`,37),SS(5),Od()()}if(t&2){let i=e.$implicit;Dm(3),Bd(` `,i.original,` `),Dm(2),Zy(i.translation)}}function jn(t,e){if(t&1&&(aa(0,`div`,32)(1,`div`,34),$I(2,Wn,6,2,`div`,35,UI),Od()()),t&2){let i=XI().$implicit;Dm(2),zI(i.examples)}}function Gn(t,e){if(t&1){let i=KI();aa(0,`div`,22),jI(1,zn,2,1,`div`,24),aa(2,`div`,25),My(`click`,function(){let a=Qh(i).$implicit;return Jh(a.showDetails=!a.showDetails)}),aa(3,`span`,26),My(`dblclick`,function(){Qh(i);let a=XI(3);return Jh(a.clickOnWord())}),jI(4,Ln,3,3,`button`,27)(5,Bn,1,0,`span`,28),aa(6,`span`,29),SS(7),Od()()(),jI(8,Vn,4,2,`div`,30),jI(9,Hn,4,2,`div`,31),jI(10,jn,4,0,`div`,32),Od()}if(t&2){let i=e.$implicit;Dm(),BI(i.lexicalUnit?1:-1),Dm(),Vd(`has-examples`,i.examples?.length),Dm(2),BI(i.examples?.length?4:5),Dm(3),Bd(` `,i.definition,` `),Dm(),BI(i.synonym?8:-1),Dm(),BI(i.antonym?9:-1),Dm(),BI(i.showDetails?10:-1)}}function $n(t,e){if(t&1&&(aa(0,`div`,16),jI(1,On,2,1,`span`,17),jI(2,Pn,2,4,`button`,18),jI(3,Fn,2,1,`span`,19),Od(),jI(4,Rn,2,2,`div`,20),aa(5,`div`,21),$I(6,Gn,11,8,`div`,22,UI),Od()),t&2){let i=XI().$implicit;Dm(),BI(i.transcription?1:-1),Dm(),BI(i.partOfSpeech?2:-1),Dm(),BI(i.dictionaryName?3:-1),Dm(),BI(i.etymology?4:-1),Dm(2),zI(i.definitions)}}function qn(t,e){if(t&1&&(aa(0,`div`,8),jI(1,$n,8,4),Od()),t&2){let i=e.$implicit,n=XI();Dm(),BI(!n.selectedPartsOfSpeech.length||n.isPartOfSpeechSelected(i.partOfSpeech)?1:-1)}}function Qn(t,e){if(t&1){let i=KI();aa(0,`div`,40),My(`dblclick`,function(){Qh(i);let a=XI(2);return Jh(a.clickOnWord())}),SS(1),Od()}if(t&2){let i=e.$implicit;Dm(),Bd(` `,i,` `)}}function Un(t,e){if(t&1&&(aa(0,`div`,9)(1,`div`,38),SS(2),Od(),$I(3,Qn,2,1,`div`,39,UI),Od()),t&2){let i=XI();Dm(2),Bd(``,i.messages().dictionary.seeAlso,`:`),Dm(),zI(i.words)}}var on=class _i{constructor(){this.messages=tn$1,this.cdr=p(gv),this.dictionaryService=p(Qt),this.hideSearchBar=VU(!1),this.newTermIsSet=jU(),this.topMarker=BU.required(`topMarker`),this.searchTerm=``,this.dictionaryIsEmpty=!1,this.dictionaryTerm=null,this.partsOfSpeech=[],this.selectedPartsOfSpeech=[],this.words=[],this.termOptions=[],this.searchControl=new Nn$1(``)}set term(e){this.dictionaryService.setTerm(e),this.searchControl.setValue(e,{emitEvent:!1})}selectPartOfSpeech(e){let i=this.normalizePartOfSpeech(e);this.selectedPartsOfSpeech.includes(i)?this.selectedPartsOfSpeech=this.selectedPartsOfSpeech.filter(n=>n!==i):this.selectedPartsOfSpeech=[...this.selectedPartsOfSpeech,i]}isPartOfSpeechSelected(e){return this.selectedPartsOfSpeech.includes(this.normalizePartOfSpeech(e))}ngOnInit(){this.dictionaryService.currentDictionaryState$.pipe(Vt(this)).subscribe(e=>{this.searchTerm=e?.searchTerm||``,this.dictionaryTerm=e?.currentDictionaryTerm||null,this.dictionaryIsEmpty=!!e?.dictionaryIsEmpty,this.words=e?.seeAlsoWords||[],this.dictionaryTerm?.term&&(this.words=this.words.filter(i=>i!==this.dictionaryTerm?.term)),this.setTerm(this.dictionaryTerm)}),this.initSearchControl()}initSearchControl(){this.searchControl.valueChanges.subscribe(e=>{if(!e||e.length<this.dictionaryService.minimalSearchPattern){this.termOptions=[];return}this.termOptions=this.dictionaryService.searchTerms(e)||[],this.termOptions.length===1&&this.selectTermOption(this.termOptions[0])})}paste(){navigator.clipboard.readText().then(e=>this.selectTermOption(e?.trim()||``),e=>console.error(e))}selectTermOption(e){this.dictionaryService.setTerm(e||``),this.termOptions=[],this.newTermIsSet.emit(e||``)}clickOnWord(){let e=Dt();this.searchControl.setValue(e,{emitEvent:!1}),this.dictionaryService.setTerm(e),this.newTermIsSet.emit(e)}normalizePartOfSpeech(e){return e?.trim().toLowerCase()||``}setTerm(e){if(this.selectedPartsOfSpeech=[],this.dictionaryTerm=e,!e){this.partsOfSpeech=[],this.cdr.detectChanges();return}let i=e.articles.map(n=>this.normalizePartOfSpeech(n.partOfSpeech));this.partsOfSpeech=[...new Set(i)].filter(Boolean),this.topMarker()?.nativeElement?.scrollIntoView({block:`nearest`}),this.cdr.detectChanges()}static{this.ɵfac=function(i){return new(i||_i)}}static{this.ɵcmp=Qr({type:_i,selectors:[[`app-dictionary-widget`]],viewQuery:function(i,n){i&1&&Ly(n.topMarker,kn,5),i&2&&eS()},inputs:{term:`term`,hideSearchBar:[1,`hideSearchBar`]},outputs:{newTermIsSet:`newTermIsSet`},decls:13,vars:7,consts:[[`topMarker`,``],[`auto`,`matAutocomplete`],[1,`top-marker`],[3,`pattern`],[1,`search-bar`],[1,`info-text`],[`multiple`,``,1,`parts-of-speech`],[1,`header`],[`lang`,``,1,`article`],[1,`words`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`form-field`],[`type`,`text`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,`matInput`,``,3,`keyup.enter`,`keyup`,`keydown`,`paste`,`formControl`,`matAutocomplete`],[3,`value`],[3,`keyup.enter`,`click`,`value`],[3,`selected`],[3,`selectionChange`,`selected`],[1,`article-header`],[1,`transcription`],[`type`,`button`,1,`part-of-speech`,3,`selected`],[1,`dictionary`],[1,`etymology`],[1,`definitions`],[1,`definition`],[`type`,`button`,1,`part-of-speech`,3,`click`],[1,`lex-unit`],[1,`definition`,3,`click`],[3,`dblclick`],[`type`,`button`,1,`examples-button`],[1,`mark`],[1,`def-text`],[1,`synonym`],[1,`antonym`],[1,`details`],[`inline`,``],[1,`examples`],[1,`example`],[1,`original`,3,`dblclick`],[1,`translation`],[1,`title`],[1,`word`],[1,`word`,3,`dblclick`]],template:function(i,n){i&1&&(Cy(0,`div`,2,0)(2,`app-external-dictionary-links`,3),jI(3,In,9,3,`div`,4),jI(4,Mn,2,1,`p`,5),jI(5,En,3,1,`mat-chip-listbox`,6),aa(6,`div`,7),jI(7,An,3,2,`span`),aa(8,`span`),SS(9),Od()(),$I(10,qn,2,1,`div`,8,UI),jI(12,Un,5,1,`div`,9)),i&2&&(Dm(2),wy(`pattern`,n.searchTerm.trim().toLowerCase()),Dm(),BI(n.hideSearchBar()?-1:3),Dm(),BI(n.dictionaryIsEmpty?4:-1),Dm(),BI(n.partsOfSpeech.length>1?5:-1),Dm(2),BI(n.searchTerm.trim().toLowerCase()!==n.dictionaryTerm?.term?.trim()?.toLowerCase()?7:-1),Dm(2),Bd(` `,n.dictionaryTerm?.term,` `),Dm(),zI(n.dictionaryTerm?.articles),Dm(2),BI(n.words.length?12:-1))},dependencies:[en,gi,vi,Ce,Wt$1,Ki,nn$1,qi,cn$1,rn$1,$,bt,we,ft,_e,en$1,Ji,ce,zi,Ur,cn],styles:[`[_nghost-%COMP%]{display:block;padding:var(--%NS%padding-main);font-size:var(--%NS%dictionary-main-font-size)}.parts-of-speech[_ngcontent-%COMP%]{display:block;margin:var(--%NS%padding-small) 0;--%NS%mat-chip-elevated-container-color: var(--%NS%dictionary-label-background);--%NS%mat-chip-elevated-selected-container-color: var(--%NS%dictionary-label-background);--%NS%mat-chip-label-text-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-selected-label-text-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-with-icon-selected-icon-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-hover-state-layer-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-selected-hover-state-layer-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-outline-color: transparent;--%NS%mat-chip-flat-selected-outline-width: 1px;--%NS%mat-chip-label-text-size: 1em}.header[_ngcontent-%COMP%]{font-size:var(--%NS%dictionary-header-font-size);font-weight:700;display:flex;flex-wrap:wrap;align-items:center;gap:var(--%NS%padding-small)}.has-examples[_ngcontent-%COMP%]   .def-text[_ngcontent-%COMP%]{cursor:pointer}.article[_ngcontent-%COMP%]{margin:var(--%NS%padding-main) 0}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:var(--%NS%padding-small);margin:var(--%NS%padding-main) 0}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .transcription[_ngcontent-%COMP%], .article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .part-of-speech[_ngcontent-%COMP%], .article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{padding:var(--%NS%padding-mini) var(--%NS%padding-small);border-radius:4px}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .transcription[_ngcontent-%COMP%]{color:var(--%NS%dictionary-transcription-color);background-color:var(--%NS%dictionary-transcription-background)}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{color:var(--%NS%dictionary-name-color);background-color:var(--%NS%dictionary-name-background)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]{margin:var(--%NS%padding-small) 0}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .mark[_ngcontent-%COMP%], .article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .examples-button[_ngcontent-%COMP%]{display:inline-block;width:20px;height:20px;margin-right:var(--%NS%padding-mini);vertical-align:text-bottom}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .mark[_ngcontent-%COMP%]{background:linear-gradient(var(--%NS%dictionary-label-background) 0 0) center/8px 8px no-repeat}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .examples-button[_ngcontent-%COMP%]{padding:0;border:0;border-radius:4px;font-size:20px;line-height:1;color:var(--%NS%dictionary-label-color);background:var(--%NS%dictionary-label-background);cursor:pointer}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .lex-unit[_ngcontent-%COMP%]{font-weight:700;font-size:1.2em;background-color:var(--%NS%dictionary-label-background);color:var(--%NS%dictionary-label-color);padding:var(--%NS%padding-mini) var(--%NS%padding-small);border-radius:4px}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .synonym[_ngcontent-%COMP%]{color:var(--%NS%color-accent);padding-left:var(--%NS%padding-small)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .antonym[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error);padding-left:var(--%NS%padding-small)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]{padding-left:var(--%NS%padding-small)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]{padding-left:var(--%NS%padding-small);margin:var(--%NS%padding-mini) 0}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]   .example[_ngcontent-%COMP%]{margin:var(--%NS%padding-small) 0}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]   .original[_ngcontent-%COMP%]{display:flex;align-items:center}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]   .translation[_ngcontent-%COMP%]{opacity:.8;padding-left:var(--%NS%padding-large)}.part-of-speech[_ngcontent-%COMP%]{border:0;font:inherit;font-weight:700;background-color:var(--%NS%dictionary-label-background);color:var(--%NS%dictionary-label-color);cursor:pointer}.part-of-speech.selected[_ngcontent-%COMP%]{outline:1px solid var(--%NS%color-accent)}.part-of-speech[_ngcontent-%COMP%]:focus-visible, .examples-button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%color-primary);outline-offset:2px}.words[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%padding-small)}.search-bar[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:center;gap:var(--%NS%padding-main);width:100%}.form-field[_ngcontent-%COMP%]{width:800px;max-width:90vw}.etymology[_ngcontent-%COMP%]{color:var(--%NS%color-accent)}`]})}};on=CA([Bt()],on);export{on as n,Dt as t};