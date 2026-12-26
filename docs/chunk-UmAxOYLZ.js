import{a as z,i as v,n,t as k}from"./chunk-Df9EMeU_.js";import{a as en$1,d as xt,i as _e,n as Ji,o as ft,r as Se$1,u as we$1}from"./chunk-HDRQ7r8A.js";import{r as Wt$1,t as Ce$1}from"./chunk-CLov7S0N.js";import{_ as qi,a as Nn$1,d as de,h as nn$1,i as Ki,u as Ur,y as zi}from"./chunk-R3QJQ_9A.js";import{$ as EA,$n as hs,$r as we$2,$t as S,Br as tm,Bt as Od,Cn as Zh,Cr as p,Ct as JI,D as $S,Dn as _f,E as $I,Et as KI,F as An$1,Fr as se,Gr as v$1,Gt as Q_,H as Bd,Hn as ee,Hr as uc,Ht as P,Ir as so,J as Cf,Jn as gm,Jr as vf,K as Cc,Kn as fy,L as At,Ln as cr,Lr as sp,Lt as Ny,Mr as rn$1,N as AU,Nn as bi,Nt as MU,On as a_,Or as qi$1,Ot as Kr,Pn as by,Pr as sa,Pt as My,Q as Df,Qn as hr,St as Iy,Tn as _a,Tr as pe,Ut as PU,Vn as eS,Vr as ts,Vt as On$1,W as CC,Wr as uo,Wt as Ps,Xr as vn,Xt as RU,Yr as vi,Z as Da,Zr as vy,Zt as RW,_ as un$1,_i as zt$1,_n as Y_,_t as H_,bt as IS,ci as xd,cn as UI,d as K,en as SD,f as Mt,fn as Vd,fr as le,gi as yy,gr as m_,gt as HI,h as Vn$1,hi as ye$1,ht as HD,ii as x,in as Sy,ir,it as Ey,jn as bC,jr as r3,jt as Ld,k as $y,kr as qr,kt as LI,l as At$1,ln as VI,mr as lv,ni as wt,nn as Se$2,nr as ii,nt as Ei,oi as xU,ot as F,pi as yD,pr as lr,pt as Ge$1,q as Ce$2,qn as gS,qr as ve,qt as Qt,rr as il,rt as En$1,si as x_,sn as Ty,sr as k$1,ti as wn$1,tt as Ea,ui as xy,ur as lN,ut as G,vn as Yh,xn as ZI,yn as Yr,yr as nr,z as Az,zr as te}from"./main-MSMAT5UL.js";function he(i,a,t){let e=a;for(;e--;)if(t(i[e],e,i))return e;return-1}var Ft=[` `,`	`,`
`,`\r`,`\xA0`,` `,` `,`.`,`,`,`!`,`?`,`:`,`;`,`…`,`¡`,`¿`,`'`,`"`,"`",`‘`,`’`,`‚`,`‛`,`“`,`”`,`„`,`‟`,`«`,`»`,`‹`,`›`,`-`,`–`,`—`,`―`,`[`,`]`,`(`,`)`,`{`,`}`,`<`,`>`,`/`,`\\`,`™`,`®`,`©`];function ue(){let i=window.getSelection();if(!i)return``;let a=i.toString().trim();if(a)return a;let t=i.focusOffset,e=i.focusNode?.nodeValue;if(!e)return``;let n=e.split(``),c=he(n,t,l=>Ft.includes(l));c=c===-1?0:c+1;let r=n.findIndex((l,o)=>Ft.includes(l)&&o>=t);return r===-1&&(r=e.length),e.slice(c,r).trim()}var tn=il;function en(i){return!!i[tn]}var nn=Symbol(`__destroy`);var fe=Symbol(`__decoratorApplied`);function ye(i){return typeof i==`string`?Symbol(`__destroy__${i}`):nn}function an(i){i.prototype[fe]=!0}function be(i,a){i[a]||(i[a]=new x)}function xe(i,a){i[a]&&(i[a].next(),i[a].complete(),i[a]=null)}function we(i){i instanceof ee&&i.unsubscribe()}function on(i){Array.isArray(i)&&i.forEach(we)}function Ce(i,a){return function(){if(i&&i.call(this),xe(this,ye()),a.arrayName&&on(this[a.arrayName]),a.checkProperties)for(let t in this)a.blackList?.includes(t)||we(this[t])}}function cn(i,a){i.prototype.ngOnDestroy=Ce(i.prototype.ngOnDestroy,a)}function rn(i,a){let t=i.ɵpipe;t.onDestroy=Ce(t.onDestroy,a)}function Se(i={}){return a=>{en(a)?rn(a,i):cn(a,i),an(a)}}var Rt=!1;function pn(i,a,t){let e=i[a];if(Rt&&typeof e!=`function`)throw new Error(`${i.constructor.name} is using untilDestroyed but doesn't implement ${a}`);be(i,t),i[a]=function(){e.apply(this,arguments),xe(this,t),i[a]=e}}function ke(i,a){return t=>{let e=ye(a);typeof a==`string`?pn(i,a,e):be(i,e);let n=i[e];return t.pipe(On$1(n))}}function Ie(i){return i.replace(/[\\^$.*+?()[\]{}|/]/g,`\\$&`)}function Ne(i,a){let t=a.index>=0?a.index:i.length+a.index;if(i.slice(t,t+a.pattern.length)!==a.pattern)return null;let e=i.length-(i.slice(0,a.index).length+a.pattern.length),n=i.slice(0,a.index)+a.replace;return e>0&&(n=n+i.slice(-1*e)),n}var Me=[`b`,`d`,`g`,`k`,`l`,`m`,`n`,`p`,`r`,`s`,`t`,`v`,`z`];var Oe=[{ruleId:`Possessive`,index:-2,pattern:`'s`,replace:``},{ruleId:`PossessiveTypographic`,index:-2,pattern:`’s`,replace:``},{ruleId:`PluralNounIES`,index:-3,pattern:`ies`,replace:`y`},{ruleId:`PluralNounMEN`,index:-3,pattern:`men`,replace:`man`},{ruleId:`PluralNounSES`,index:-4,pattern:`sses`,replace:`ss`},{ruleId:`PluralNounXES`,index:-3,pattern:`xes`,replace:`x`},{ruleId:`PluralNounCHES`,index:-4,pattern:`ches`,replace:`ch`},{ruleId:`PluralNounSHES`,index:-4,pattern:`shes`,replace:`sh`},{ruleId:`PluralNounS`,index:-1,pattern:`s`,replace:``},{ruleId:`PluralNounES`,index:-2,pattern:`es`,replace:``},{ruleId:`PluralNounVES`,index:-3,pattern:`ves`,replace:`f`},{ruleId:`PluralNounVESWithE`,index:-3,pattern:`ves`,replace:`fe`},{ruleId:`AdverbILY`,index:-3,pattern:`ily`,replace:`y`},{ruleId:`AdverbICALLY`,index:-4,pattern:`ally`,replace:``},{ruleId:`AdverbBLY`,index:-3,pattern:`bly`,replace:`ble`},{ruleId:`Adverb`,index:-2,pattern:`ly`,replace:``},{ruleId:`VerbIed`,index:-3,pattern:`ied`,replace:`y`},{ruleId:`VerbEEd`,index:-2,pattern:`ed`,replace:`e`},{ruleId:`VerbEd`,index:-2,pattern:`ed`,replace:``},...Me.map(i=>({ruleId:`VerbDoubledConsonantEd`,index:-4,pattern:`${i}${i}ed`,replace:i})),{ruleId:`VerbEIng`,index:-3,pattern:`ing`,replace:`e`},{ruleId:`VerbIng`,index:-3,pattern:`ing`,replace:``},...Me.map(i=>({ruleId:`VerbDoubledConsonantIng`,index:-5,pattern:`${i}${i}ing`,replace:i})),{ruleId:`ComparativeY`,index:-3,pattern:`ier`,replace:`y`},{ruleId:`ComparativeE`,index:-2,pattern:`er`,replace:`e`},{ruleId:`Comparative`,index:-2,pattern:`er`,replace:``},{ruleId:`SuperlativeY`,index:-4,pattern:`iest`,replace:`y`},{ruleId:`SuperlativeE`,index:-3,pattern:`est`,replace:`e`},{ruleId:`Superlative`,index:-3,pattern:`est`,replace:``},{ruleId:`NessSuffixY`,index:-5,pattern:`iness`,replace:`y`},{ruleId:`NessSuffix`,index:-4,pattern:`ness`,replace:``},{ruleId:`MentSuffix`,index:-4,pattern:`ment`,replace:``}];function De(i){let a=i.trim().split(`
`);return new Map(a.map(t=>{let[e,...n]=t.trim().split(`|`);return[e,n]}))}var Ae=(()=>{class i{async load(){let{wordNetExceptions:t}=await import(`./chunk-DpXf-mDq.js`);return De(t)}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵprov=F({token:i,factory:i.ɵfac,providedIn:`root`})}}return i})();var Ee=(()=>{class i{constructor(){this.bookService=p(Vn$1),this.irregularFormsService=p(Ae),this.morphologySettingsService=p(k),this.currentDictionaryState$=new An$1(null),this.minimalSearchPattern=2,this.maxNumberOfSearchResults=50,this.importedMorphology={},this.importedReplaceRules=[],this.builtInIrregularForms=/* @__PURE__ */ new Map,this.dictionaryIsEmpty=!0,this.searchTerm=``,this.terms=[],this.seeAlsoWords=[],this.bookService.dictionaryUpdated$.pipe(uo(void 0),qi$1(()=>Cc([this.bookService.getMorphology$(),this.bookService.getDictionaryTerms$(),this.bookService.getMorphologyReplaceRules$()]).pipe(At(1)))).subscribe(([t,e,n])=>{this.importedMorphology=t?.morphology||{},this.importedReplaceRules=n?.morphologyReplaceRules||[],e.length?(this.terms=e,this.dictionaryIsEmpty=!1):this.dictionaryIsEmpty=!0,this.setDictionaryState(null),this.searchTerm&&this.setTerm(this.searchTerm)}),this.loadBuiltInIrregularForms()}searchTerms(t){if(t.length<this.minimalSearchPattern)return null;let e=new RegExp(t.split(`*`).map(Ie).join(`.+`),`iu`);return this.terms.filter(n=>e.test(n)).slice(0,this.maxNumberOfSearchResults)}setTerm(t){this.searchTerm=t,this.setDictionaryState(null);let e=this.normalizeTerm(t),n=this.findBaseForms(e),c=this.checkTerm(e)||n[0];c&&(this.seeAlsoWords=n,this.setDictionaryState(c))}normalizeTerm(t){return t.trim().toLowerCase()}findBaseForms(t){let e=this.morphologySettingsService.isBuiltInMorphologyUsed(),n=e?this.builtInIrregularForms.get(t)||[]:[this.importedMorphology[t]?.o],r=(e?Oe:this.importedReplaceRules).map(o=>Ne(t,o));return[.../* @__PURE__ */ new Set([...n,...r])].filter(o=>!!o&&!!this.checkTerm(o))}async loadBuiltInIrregularForms(){try{this.builtInIrregularForms=await this.irregularFormsService.load()}catch(t){console.error(t);return}this.builtInIrregularForms.has(this.normalizeTerm(this.searchTerm))&&this.setTerm(this.searchTerm)}setDictionaryState(t){if(!t){this.setNullState();return}this.bookService.getDictionaryItem$(t).subscribe(e=>{this.currentDictionaryState$.next({currentDictionaryTerm:e,dictionaryIsEmpty:this.dictionaryIsEmpty,searchTerm:this.searchTerm,seeAlsoWords:this.seeAlsoWords})})}setNullState(){this.seeAlsoWords=[],this.currentDictionaryState$.next({currentDictionaryTerm:null,dictionaryIsEmpty:this.dictionaryIsEmpty,searchTerm:this.searchTerm,seeAlsoWords:this.seeAlsoWords})}checkTerm(t){return this.terms.includes(t)?t:``}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵprov=F({token:i,factory:i.ɵfac,providedIn:`root`})}}return i})();var Bt=new v$1(`mat-chips-default-options`,{providedIn:`root`,factory:()=>({separatorKeyCodes:[13]})});var Te=new v$1(`MatChipAvatar`);var Pe=new v$1(`MatChipLeadingIcon`);var Fe=new v$1(`MatChipTrailingIcon`);var Re=new v$1(`MatChipEdit`);var Le=new v$1(`MatChipRemove`);var Ht=new v$1(`MatChip`);var Be=(()=>{class i{_elementRef=p(se);_parentChip=p(Ht);_isPrimary=!0;_isLeading=!1;get disabled(){return this._disabled||this._parentChip?.disabled||!1}set disabled(t){this._disabled=t}_disabled=!1;tabIndex=-1;_allowFocusWhenDisabled=!1;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?``:null}constructor(){p(wn$1).load(At$1),this._elementRef.nativeElement.nodeName===`BUTTON`&&this._elementRef.nativeElement.setAttribute(`type`,`button`)}focus(){this._elementRef.nativeElement.focus()}static ɵfac=function(e){return new(e||i)};static ɵdir=we$2({type:i,selectors:[[``,`matChipContent`,``]],hostAttrs:[1,`mat-mdc-chip-action`,`mdc-evolution-chip__action`,`mdc-evolution-chip__action--presentational`],hostVars:8,hostBindings:function(e,n){e&2&&(xd(`disabled`,n._getDisabledAttribute())(`aria-disabled`,n.disabled),Vd(`mdc-evolution-chip__action--primary`,n._isPrimary)(`mdc-evolution-chip__action--secondary`,!n._isPrimary)(`mdc-evolution-chip__action--trailing`,!n._isPrimary&&!n._isLeading))},inputs:{disabled:[2,`disabled`,`disabled`,ii],tabIndex:[2,`tabIndex`,`tabIndex`,t=>t==null?-1:PU(t)],_allowFocusWhenDisabled:`_allowFocusWhenDisabled`}})}return i})();var He=(()=>{class i extends Be{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(t){!this.disabled&&this._isPrimary&&(t.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(t.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(i)))(n||i)}})();static ɵdir=we$2({type:i,selectors:[[``,`matChipAction`,``]],hostVars:3,hostBindings:function(e,n){e&1&&by(`click`,function(r){return n._handleClick(r)})(`keydown`,function(r){return n._handleKeydown(r)}),e&2&&(xd(`tabindex`,n._getTabindex()),Vd(`mdc-evolution-chip__action--presentational`,!1))},features:[cr]})}return i})();var Lt=(()=>{class i{_changeDetectorRef=p(lv);_elementRef=p(se);_tagName=p(MU);_ngZone=p(P);_focusMonitor=p(m_);_globalRippleOptions=p(K,{optional:!0});_document=p(k$1);_onFocus=new x;_onBlur=new x;_isBasicChip=!1;role=null;_hasFocusInternal=!1;_pendingFocus=!1;_actionChanges;_animationsDisabled=r3();_allAvatars;_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=p(vi).getId(`mat-mdc-chip-`);ariaLabel=null;ariaDescription=null;_chipListDisabled=!1;_hadFocusOnRemove=!1;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(t){this._value=t}_value;color;removable=!0;highlighted=!1;disableRipple=!1;get disabled(){return this._disabled||this._chipListDisabled}set disabled(t){this._disabled=t}_disabled=!1;removed=new ve;destroyed=new ve;basicChipAttrName=`mat-basic-chip`;avatar;leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=p(Mt);_injector=p(G);constructor(){let t=p(wn$1);t.load(At$1),t.load(Ei),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:`mat-mdc-chip-ripple`,disabled:this._isRippleDisabled()})}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(`.mat-mdc-chip-action-label`),this._pendingFocus&&(this._pendingFocus=!1,this.focus())}ngAfterContentInit(){this._actionChanges=SD(this._allAvatars.changes,this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck())}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled())}ngOnDestroy(){this.destroyed.emit({chip:this}),this.destroyed.complete(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe()}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}))}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasLeadingGraphic(){return!!(this.leadingIcon||this.avatar)}_hasTrailingIcon(){return!!(this.trailingIcon||this.removeIcon)}_handleKeydown(t){(t.keyCode===8&&!t.repeat||t.keyCode===46)&&(t.preventDefault(),this.remove())}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=!0)}_getSourceAction(t){return this._getActions().find(e=>{let n=e._elementRef.nativeElement;return n===t||n.contains(t)})}_getActions(){let t=[];return this.editIcon&&t.push(this.editIcon),this.primaryAction&&t.push(this.primaryAction),this.removeIcon&&t.push(this.removeIcon),t}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(t){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(t=>{let e=t!==null;e!==this._hasFocusInternal&&(this._hasFocusInternal=e,e?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))))})}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`*`,[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],e=[`*`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function n(r,l){r&1&&(sa(0,`span`,3),Sy(1,1),Od())}function c(r,l){r&1&&(sa(0,`span`,7),Sy(1,2),Od())}return Kr({type:i,selectors:[[`mat-basic-chip`],[``,`mat-basic-chip`,``],[`mat-chip`],[``,`mat-chip`,``]],contentQueries:function(l,o,v){if(l&1&&Ty(v,Te,5)(v,Pe,5)(v,Re,5)(v,Fe,5)(v,Le,5)(v,Te,5)(v,Pe,5)(v,Fe,5)(v,Re,5)(v,Le,5),l&2){let p;My(p=Ny())&&(o.avatar=p.first),My(p=Ny())&&(o.leadingIcon=p.first),My(p=Ny())&&(o.editIcon=p.first),My(p=Ny())&&(o.trailingIcon=p.first),My(p=Ny())&&(o.removeIcon=p.first),My(p=Ny())&&(o._allAvatars=p),My(p=Ny())&&(o._allLeadingIcons=p),My(p=Ny())&&(o._allTrailingIcons=p),My(p=Ny())&&(o._allEditIcons=p),My(p=Ny())&&(o._allRemoveIcons=p)}},viewQuery:function(l,o){if(l&1&&Ld(He,5),l&2){let v;My(v=Ny())&&(o.primaryAction=v.first)}},hostAttrs:[1,`mat-mdc-chip`],hostVars:33,hostBindings:function(l,o){l&1&&by(`keydown`,function(p){return o._handleKeydown(p)}),l&2&&(Ey(`id`,o.id),xd(`role`,o.role)(`aria-label`,o.ariaLabel),gS(`mat-`+(o.color||`primary`)),Vd(`mdc-evolution-chip`,!o._isBasicChip)(`mdc-evolution-chip--disabled`,o.disabled)(`mdc-evolution-chip--with-trailing-action`,o._hasTrailingIcon())(`mdc-evolution-chip--with-primary-graphic`,o._hasLeadingGraphic())(`mdc-evolution-chip--with-primary-icon`,o.leadingIcon||o.avatar)(`mdc-evolution-chip--with-avatar`,o.avatar)(`mat-mdc-chip-with-avatar`,o.avatar)(`mat-mdc-chip-with-leading-icon`,o.leadingIcon)(`mat-mdc-chip-highlighted`,o.highlighted)(`mat-mdc-chip-disabled`,o.disabled)(`mat-mdc-basic-chip`,o._isBasicChip)(`mat-mdc-standard-chip`,!o._isBasicChip)(`mat-mdc-chip-with-trailing-icon`,o._hasTrailingIcon())(`_mat-animation-noopable`,o._animationsDisabled))},inputs:{role:`role`,id:`id`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaDescription:[0,`aria-description`,`ariaDescription`],value:`value`,color:`color`,removable:[2,`removable`,`removable`,ii],highlighted:[2,`highlighted`,`highlighted`,ii],disableRipple:[2,`disableRipple`,`disableRipple`,ii],disabled:[2,`disabled`,`disabled`,ii]},outputs:{removed:`removed`,destroyed:`destroyed`},exportAs:[`matChip`],features:[Ea([{provide:Ht,useExisting:i}])],ngContentSelectors:e,decls:9,vars:2,consts:[[1,`mat-mdc-chip-focus-overlay`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`],[`matChipContent`,``],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`]],template:function(l,o){l&1&&(Iy(t),vy(0,`span`,0),sa(1,`span`,1)(2,`span`,2),LI(3,n,2,0,`span`,3),sa(4,`span`,4),Sy(5),vy(6,`span`,5),Od(),vy(7,`span`,6),Od()(),LI(8,c,2,0,`span`,7)),l&2&&(gm(3),VI(o._hasLeadingGraphic()?3:-1),gm(5),VI(o._hasTrailingIcon()?8:-1))},dependencies:[Be],styles:[`.mdc-evolution-chip,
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
`],encapsulation:2})})()}return i})();var jt=(()=>{class i extends Lt{_defaultOptions=p(Bt,{optional:!0});chipListSelectable=!0;_chipListMultiple=!1;_chipListHideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get selectable(){return this._selectable&&this.chipListSelectable}set selectable(t){this._selectable=t,this._changeDetectorRef.markForCheck()}_selectable=!0;get selected(){return this._selected}set selected(t){this._setSelectedState(t,!1,!0)}_selected=!1;get ariaSelected(){return this.selectable?this.selected.toString():null}basicChipAttrName=`mat-basic-chip-option`;selectionChange=new ve;ngOnInit(){super.ngOnInit(),this.role=`presentation`}select(){this._setSelectedState(!0,!1,!0)}deselect(){this._setSelectedState(!1,!1,!0)}selectViaInteraction(){this._setSelectedState(!0,!0,!0)}toggleSelected(t=!1){return this._setSelectedState(!this.selected,t,!0),this.selected}_handlePrimaryActionInteraction(){this.disabled||(this.focus(),this.selectable&&this.toggleSelected(!0))}_hasLeadingGraphic(){return this.leadingIcon||this.avatar?!0:!this._chipListHideSingleSelectionIndicator||this._chipListMultiple}_setSelectedState(t,e,n){t!==this.selected&&(this._selected=t,n&&this.selectionChange.emit({source:this,isUserInput:e,selected:this.selected}),this._changeDetectorRef.markForCheck())}static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(i)))(n||i)}})();static ɵcmp=(function(){let t=[`*`,[[`mat-chip-avatar`],[``,`matChipAvatar`,``],[`mat-chip-leading-icon`],[``,`matChipLeadingIcon`,``]],[[`mat-chip-trailing-icon`],[``,`matChipRemove`,``],[``,`matChipTrailingIcon`,``]]],e=[`*`,`mat-chip-avatar, [matChipAvatar], mat-chip-leading-icon, [matChipLeadingIcon]`,`mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]`];function n(r,l){r&1&&(sa(0,`span`,3),Sy(1,1),sa(2,`span`,8),sp(),sa(3,`svg`,9),vy(4,`path`,10),Od()()())}function c(r,l){r&1&&(sa(0,`span`,7),Sy(1,2),Od())}return Kr({type:i,selectors:[[`mat-basic-chip-option`],[``,`mat-basic-chip-option`,``],[`mat-chip-option`],[``,`mat-chip-option`,``]],hostAttrs:[1,`mat-mdc-chip`,`mat-mdc-chip-option`],hostVars:39,hostBindings:function(l,o){l&2&&(Ey(`id`,o.id),xd(`tabindex`,null)(`aria-label`,null)(`aria-description`,null)(`role`,o.role),Vd(`mdc-evolution-chip`,!o._isBasicChip)(`mdc-evolution-chip--filter`,!o._isBasicChip)(`mdc-evolution-chip--selectable`,!o._isBasicChip)(`mat-mdc-chip-selected`,o.selected)(`mat-mdc-chip-multiple`,o._chipListMultiple)(`mat-mdc-chip-disabled`,o.disabled)(`mat-mdc-chip-with-avatar`,o.avatar)(`mat-mdc-chip-with-leading-icon`,o.leadingIcon)(`mdc-evolution-chip--disabled`,o.disabled)(`mdc-evolution-chip--selected`,o.selected)(`mdc-evolution-chip--selecting`,!o._animationsDisabled)(`mdc-evolution-chip--with-trailing-action`,o._hasTrailingIcon())(`mdc-evolution-chip--with-primary-icon`,o.leadingIcon||o.avatar)(`mdc-evolution-chip--with-primary-graphic`,o._hasLeadingGraphic())(`mdc-evolution-chip--with-avatar`,o.avatar)(`mat-mdc-chip-highlighted`,o.highlighted)(`mat-mdc-chip-with-trailing-icon`,o._hasTrailingIcon()))},inputs:{selectable:[2,`selectable`,`selectable`,ii],selected:[2,`selected`,`selected`,ii]},outputs:{selectionChange:`selectionChange`},features:[Ea([{provide:Lt,useExisting:i},{provide:Ht,useExisting:i}]),cr],ngContentSelectors:e,decls:9,vars:6,consts:[[1,`mat-mdc-chip-focus-overlay`],[`role`,`presentation`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--primary`],[`matChipAction`,``,`role`,`option`,3,`_allowFocusWhenDisabled`],[1,`mdc-evolution-chip__graphic`,`mat-mdc-chip-graphic`],[1,`mdc-evolution-chip__text-label`,`mat-mdc-chip-action-label`],[1,`mat-mdc-chip-primary-focus-indicator`,`mat-focus-indicator`],[1,`mat-mdc-chip-touch-target`],[`role`,`presentation`,1,`mdc-evolution-chip__cell`,`mdc-evolution-chip__cell--trailing`],[1,`mdc-evolution-chip__checkmark`],[`viewBox`,`-2 -3 30 30`,`focusable`,`false`,`aria-hidden`,`true`,1,`mdc-evolution-chip__checkmark-svg`],[`fill`,`none`,`stroke`,`currentColor`,`d`,`M1.73,12.91 8.1,19.28 22.79,4.59`,1,`mdc-evolution-chip__checkmark-path`]],template:function(l,o){l&1&&(Iy(t),vy(0,`span`,0),sa(1,`span`,1)(2,`button`,2),LI(3,n,5,0,`span`,3),sa(4,`span`,4),Sy(5),vy(6,`span`,5)(7,`span`,6),Od()()(),LI(8,c,2,0,`span`,7)),l&2&&(gm(2),yy(`_allowFocusWhenDisabled`,!0),xd(`aria-description`,o.ariaDescription)(`aria-label`,o.ariaLabel)(`aria-selected`,o.ariaSelected),gm(),VI(o._hasLeadingGraphic()?3:-1),gm(5),VI(o._hasTrailingIcon()?8:-1))},dependencies:[He],styles:[`.mdc-evolution-chip,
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
`],encapsulation:2})})()}return i})();var hn=(()=>{class i{_elementRef=p(se);_changeDetectorRef=p(lv);_dir=p(bi,{optional:!0});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new x;_defaultRole=`presentation`;get chipFocusChanges(){return this._getChipStream(t=>t._onFocus)}get chipDestroyedChanges(){return this._getChipStream(t=>t.destroyed)}get chipRemovedChanges(){return this._getChipStream(t=>t.removed)}get disabled(){return this._disabled}set disabled(t){this._disabled=t,this._syncChipsState()}_disabled=!1;get empty(){return!this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(t){this._explicitRole=t}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new nr;ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip()}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete()}_hasFocusedChip(){return this._chips&&this._chips.some(t=>t._hasFocus())}_syncChipsState(){this._chips?.forEach(t=>{t._chipListDisabled=this._disabled,t._changeDetectorRef.markForCheck()})}focus(){}_handleKeydown(t){this._originatesFromChip(t)&&this._keyManager.onKeydown(t)}_isValidIndex(t){return t>=0&&t<this._chips.length}_allowFocusEscape(){let t=this._elementRef.nativeElement.tabIndex;t!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=t))}_getChipStream(t){return this._chips.changes.pipe(uo(null),qi$1(()=>SD(...this._chips.map(t))))}_originatesFromChip(t){let e=t.target;for(;e&&e!==this._elementRef.nativeElement;){if(e.classList.contains(`mat-mdc-chip`))return!0;e=e.parentElement}return!1}_setUpFocusManagement(){this._chips.changes.pipe(uo(this._chips)).subscribe(t=>{let e=[];t.forEach(n=>n._getActions().forEach(c=>e.push(c))),this._chipActions.reset(e),this._chipActions.notifyOnChanges()}),this._keyManager=new Df(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:`ltr`).withHomeAndEnd().skipPredicate(t=>this._skipPredicate(t)),this.chipFocusChanges.pipe(On$1(this._destroyed)).subscribe(({chip:t})=>{let e=t._getSourceAction(document.activeElement);e&&this._keyManager.updateActiveItem(e)}),this._dir?.change.pipe(On$1(this._destroyed)).subscribe(t=>this._keyManager.withHorizontalOrientation(t))}_skipPredicate(t){return t.disabled}_trackChipSetChanges(){this._chips.changes.pipe(uo(null),On$1(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus()})}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(On$1(this._destroyed)).subscribe(t=>{let n=this._chips.toArray().indexOf(t.chip),c=t.chip._hasFocus(),r=t.chip._hadFocusOnRemove&&this._keyManager.activeItem&&t.chip._getActions().includes(this._keyManager.activeItem),l=c||r;this._isValidIndex(n)&&l&&(this._lastDestroyedFocusedChipIndex=n)})}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let t=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),e=this._chips.toArray()[t];e.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():e.focus()}else this.focus();this._lastDestroyedFocusedChipIndex=null}}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){return Kr({type:i,selectors:[[`mat-chip-set`]],contentQueries:function(n,c,r){if(n&1&&Ty(r,Lt,5),n&2){let l;My(l=Ny())&&(c._chips=l)}},hostAttrs:[1,`mat-mdc-chip-set`,`mdc-evolution-chip-set`],hostVars:1,hostBindings:function(n,c){n&1&&by(`keydown`,function(l){return c._handleKeydown(l)}),n&2&&xd(`role`,c.role)},inputs:{disabled:[2,`disabled`,`disabled`,ii],role:`role`,tabIndex:[2,`tabIndex`,`tabIndex`,e=>e==null?0:PU(e)]},ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(n,c){n&1&&(Iy(),_a(0,`div`,0),Sy(1),Da())},styles:[`.mat-mdc-chip-set {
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
`],encapsulation:2})})()}return i})();var zt=class{source;value;constructor(a,t){this.source=a,this.value=t}};var un={provide:de,useExisting:hs(()=>Wt),multi:!0};var Wt=(()=>{class i extends hn{_onTouched=()=>{};_onChange=()=>{};_defaultRole=`listbox`;_defaultOptions=p(Bt,{optional:!0});get multiple(){return this._multiple}set multiple(t){this._multiple=t,this._syncListboxProperties()}_multiple=!1;get selected(){let t=this._chips.toArray().filter(e=>e.selected);return this.multiple?t:t[0]}ariaOrientation=`horizontal`;get selectable(){return this._selectable}set selectable(t){this._selectable=t,this._syncListboxProperties()}_selectable=!0;compareWith=(t,e)=>t===e;required=!1;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._syncListboxProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get chipSelectionChanges(){return this._getChipStream(t=>t.selectionChange)}get chipBlurChanges(){return this._getChipStream(t=>t._onBlur)}get value(){return this._value}set value(t){this._chips&&this._chips.length&&this._setSelectionByValue(t,!1),this._value=t}_value;change=new ve;_chips=void 0;ngAfterContentInit(){this._chips.changes.pipe(uo(null),On$1(this._destroyed)).subscribe(()=>{this.value!==void 0&&Promise.resolve().then(()=>{this._setSelectionByValue(this.value,!1)}),this._syncListboxProperties()}),this.chipBlurChanges.pipe(On$1(this._destroyed)).subscribe(()=>this._blur()),this.chipSelectionChanges.pipe(On$1(this._destroyed)).subscribe(t=>{this.multiple||this._chips.forEach(e=>{e!==t.source&&e._setSelectedState(!1,!1,!1)}),t.isUserInput&&this._propagateChanges()})}focus(){if(this.disabled)return;let t=this._getFirstSelectedChip();t&&!t.disabled?t.focus():this._chips.length>0?this._keyManager.setFirstItemActive():this._elementRef.nativeElement.focus()}writeValue(t){t!=null?this.value=t:this.value=void 0}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this.disabled=t}_setSelectionByValue(t,e=!0){this._clearSelection(),Array.isArray(t)?t.forEach(n=>this._selectValue(n,e)):this._selectValue(t,e)}_blur(){this.disabled||setTimeout(()=>{this.focused||this._markAsTouched()})}_keydown(t){t.keyCode===9&&super._allowFocusEscape()}_markAsTouched(){this._onTouched(),this._changeDetectorRef.markForCheck()}_propagateChanges(){let t=null;Array.isArray(this.selected)?t=this.selected.map(e=>e.value):t=this.selected?this.selected.value:void 0,this._value=t,this.change.emit(new zt(this,t)),this._onChange(t),this._changeDetectorRef.markForCheck()}_clearSelection(t){this._chips.forEach(e=>{e!==t&&e.deselect()})}_selectValue(t,e){let n=this._chips.find(c=>c.value!=null&&this.compareWith(c.value,t));return n&&(e?n.selectViaInteraction():n.select()),n}_syncListboxProperties(){this._chips&&Promise.resolve().then(()=>{this._chips.forEach(t=>{t._chipListMultiple=this.multiple,t.chipListSelectable=this._selectable,t._chipListHideSingleSelectionIndicator=this.hideSingleSelectionIndicator,t._changeDetectorRef.markForCheck()})})}_getFirstSelectedChip(){return Array.isArray(this.selected)?this.selected.length?this.selected[0]:void 0:this.selected}_skipPredicate(t){return!1}static ɵfac=(()=>{let t;return function(n){return(t||(t=Yr(i)))(n||i)}})();static ɵcmp=(function(){return Kr({type:i,selectors:[[`mat-chip-listbox`]],contentQueries:function(n,c,r){if(n&1&&Ty(r,jt,5),n&2){let l;My(l=Ny())&&(c._chips=l)}},hostAttrs:[1,`mdc-evolution-chip-set`,`mat-mdc-chip-listbox`],hostVars:10,hostBindings:function(n,c){n&1&&by(`focus`,function(){return c.focus()})(`blur`,function(){return c._blur()})(`keydown`,function(l){return c._keydown(l)}),n&2&&(Ey(`tabIndex`,c.disabled||c.empty?-1:c.tabIndex),xd(`role`,c.role)(`aria-required`,c.role?c.required:null)(`aria-disabled`,c.disabled.toString())(`aria-multiselectable`,c.multiple)(`aria-orientation`,c.ariaOrientation),Vd(`mat-mdc-chip-list-disabled`,c.disabled)(`mat-mdc-chip-list-required`,c.required))},inputs:{multiple:[2,`multiple`,`multiple`,ii],ariaOrientation:[0,`aria-orientation`,`ariaOrientation`],selectable:[2,`selectable`,`selectable`,ii],compareWith:`compareWith`,required:[2,`required`,`required`,ii],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,ii],value:`value`},outputs:{change:`change`},features:[Ea([un]),cr],ngContentSelectors:[`*`],decls:2,vars:0,consts:[[`role`,`presentation`,1,`mdc-evolution-chip-set__chips`]],template:function(n,c){n&1&&(Iy(),_a(0,`div`,0),Sy(1),Da())},styles:[`.mat-mdc-chip-set {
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
`],encapsulation:2})})()}return i})();var je=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=ye$1({type:i});static ɵinj=le({providers:[xt,{provide:Bt,useValue:{separatorKeyCodes:[13]}}],imports:[Cf]})}return i})();var Gt=new v$1(`MAT_OPTION_PARENT_COMPONENT`);var qt=new v$1(`MatOptgroup`);var vt=class{source;isUserInput;constructor(a,t=!1){this.source=a,this.isUserInput=t}};var rt=(()=>{class i{_element=p(se);_changeDetectorRef=p(lv);_parent=p(Gt,{optional:!0});group=p(qt,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=p(vi).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(t){this._disabled.set(t)}_disabled=Ge$1(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new ve;_text;_stateChanges=new x;constructor(){let t=p(wn$1);t.load(At$1),t.load(Ei),this._signalDisableRipple=!!this._parent&&vn(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(t=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}deselect(t=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),t&&this._emitSelectionChangeEvent())}focus(t,e){let n=this._getHostElement();typeof n.focus==`function`&&n.focus(e)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(t){(t.keyCode===13||t.keyCode===32)&&!a_(t)&&(this._selectViaInteraction(),t.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let t=this.viewValue;t!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=t)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(t=!1){this.onSelectionChange.emit(new vt(this,t))}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`text`],e=[[[`mat-icon`]],`*`],n=[`mat-icon`,`*`];function c(o,v){if(o&1&&vy(0,`mat-pseudo-checkbox`,1),o&2){let p=KI();yy(`disabled`,p.disabled)(`state`,p.selected?`checked`:`unchecked`)}}function r(o,v){if(o&1&&vy(0,`mat-pseudo-checkbox`,3),o&2){let p=KI();yy(`disabled`,p.disabled)}}function l(o,v){if(o&1&&(sa(0,`span`,4),IS(1),Od()),o&2){let p=KI();gm(),Bd(`(`,p.group.label,`)`)}}return Kr({type:i,selectors:[[`mat-option`]],viewQuery:function(v,p){if(v&1&&Ld(t,7),v&2){let gt;My(gt=Ny())&&(p._text=gt.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(v,p){v&1&&by(`click`,function(){return p._selectViaInteraction()})(`keydown`,function(Je){return p._handleKeydown(Je)}),v&2&&(Ey(`id`,p.id),xd(`aria-selected`,p.selected)(`aria-disabled`,p.disabled.toString()),Vd(`mdc-list-item--selected`,p.selected)(`mat-mdc-option-multiple`,p.multiple)(`mat-mdc-option-active`,p.active)(`mdc-list-item--disabled`,p.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,ii]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:n,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(v,p){v&1&&(Iy(e),LI(0,c,1,2,`mat-pseudo-checkbox`,1),Sy(1),sa(2,`span`,2,0),Sy(4,1),Od(),LI(5,r,1,1,`mat-pseudo-checkbox`,3),LI(6,l,2,1,`span`,4),vy(7,`div`,5)),v&2&&(VI(p.multiple?0:-1),gm(5),VI(!p.multiple&&p.selected&&!p.hideSingleSelectionIndicator?5:-1),gm(),VI(p.group&&p.group._inert?6:-1),gm(),yy(`matRippleTrigger`,p._getHostElement())(`matRippleDisabled`,p.disabled||p.disableRipple))},dependencies:[v,un$1],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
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
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return i})();function We(i,a,t){if(t.length){let e=a.toArray(),n=t.toArray(),c=0;for(let r=0;r<i+1;r++)e[r].group&&e[r].group===n[c]&&c++;return c}return 0}function Ge(i,a,t,e){return i<t?i:i+a>t+e?Math.max(0,i-e+a):t}var lt=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=ye$1({type:i});static ɵinj=le({imports:[rt,Cf]})}return i})();var $t=class{source;option;constructor(a,t){this.source=a,this.option=t}};var Ke=new v$1(`mat-autocomplete-default-options`,{providedIn:`root`,factory:()=>({autoActiveFirstOption:!1,autoSelectActiveOption:!1,hideSingleSelectionIndicator:!1,requireSelection:!1,hasBackdrop:!1})});var Qe=(()=>{class i{_changeDetectorRef=p(lv);_elementRef=p(se);_defaults=p(Ke);_animationsDisabled=r3();_activeOptionChanges=ee.EMPTY;_keyManager;showPanel=!1;get isOpen(){return this._isOpen&&this.showPanel}_isOpen=!1;_latestOpeningTrigger;_setColor(t){this._color=t,this._changeDetectorRef.markForCheck()}_color;template;panel;options;optionGroups;ariaLabel;ariaLabelledby;displayWith=null;autoActiveFirstOption;autoSelectActiveOption;requireSelection;panelWidth;disableRipple=!1;optionSelected=new ve;opened=new ve;closed=new ve;optionActivated=new ve;set classList(t){this._classList=t,this._elementRef.nativeElement.className=``}_classList;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(t){this._hideSingleSelectionIndicator=t,this._syncParentProperties()}_hideSingleSelectionIndicator;_syncParentProperties(){if(this.options)for(let t of this.options)t._changeDetectorRef.markForCheck()}id=p(vi).getId(`mat-autocomplete-`);inertGroups;constructor(){let t=p(Ce$2);this.inertGroups=t?.SAFARI||!1,this.autoActiveFirstOption=!!this._defaults.autoActiveFirstOption,this.autoSelectActiveOption=!!this._defaults.autoSelectActiveOption,this.requireSelection=!!this._defaults.requireSelection,this._hideSingleSelectionIndicator=this._defaults.hideSingleSelectionIndicator??!1}ngAfterContentInit(){this._keyManager=new _f(this.options).withWrap().skipPredicate(this._skipPredicate),this._activeOptionChanges=this._keyManager.change.subscribe(t=>{this.isOpen&&this.optionActivated.emit({source:this,option:this.options.toArray()[t]||null})}),this._setVisibility()}ngOnDestroy(){this._keyManager?.destroy(),this._activeOptionChanges.unsubscribe()}_setScrollTop(t){this.panel&&(this.panel.nativeElement.scrollTop=t)}_getScrollTop(){return this.panel?this.panel.nativeElement.scrollTop:0}_setVisibility(){this.showPanel=!!this.options?.length,this._changeDetectorRef.markForCheck()}_emitSelectEvent(t){let e=new $t(this,t);this.optionSelected.emit(e)}_getPanelAriaLabelledby(t){if(this.ariaLabel)return null;let e=t?t+` `:``;return this.ariaLabelledby?e+this.ariaLabelledby:t}_skipPredicate(){return!1}static ɵfac=function(e){return new(e||i)};static ɵcmp=(function(){let t=[`panel`],e=[`*`];function n(c,r){if(c&1&&(_a(0,`div`,1,0),Sy(2),Da()),c&2){let l=r.id,o=KI();gS(o._classList),Vd(`mat-mdc-autocomplete-visible`,o.showPanel)(`mat-mdc-autocomplete-hidden`,!o.showPanel)(`mat-autocomplete-panel-animations-enabled`,!o._animationsDisabled)(`mat-primary`,o._color===`primary`)(`mat-accent`,o._color===`accent`)(`mat-warn`,o._color===`warn`),Ey(`id`,o.id),xd(`aria-label`,o.ariaLabel||null)(`aria-labelledby`,o._getPanelAriaLabelledby(l))}}return Kr({type:i,selectors:[[`mat-autocomplete`]],contentQueries:function(r,l,o){if(r&1&&Ty(o,rt,5)(o,qt,5),r&2){let v;My(v=Ny())&&(l.options=v),My(v=Ny())&&(l.optionGroups=v)}},viewQuery:function(r,l){if(r&1&&Ld(zt$1,7)(t,5),r&2){let o;My(o=Ny())&&(l.template=o.first),My(o=Ny())&&(l.panel=o.first)}},hostAttrs:[1,`mat-mdc-autocomplete`],inputs:{ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],displayWith:`displayWith`,autoActiveFirstOption:[2,`autoActiveFirstOption`,`autoActiveFirstOption`,ii],autoSelectActiveOption:[2,`autoSelectActiveOption`,`autoSelectActiveOption`,ii],requireSelection:[2,`requireSelection`,`requireSelection`,ii],panelWidth:`panelWidth`,disableRipple:[2,`disableRipple`,`disableRipple`,ii],classList:[0,`class`,`classList`],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,ii]},outputs:{optionSelected:`optionSelected`,opened:`opened`,closed:`closed`,optionActivated:`optionActivated`},exportAs:[`matAutocomplete`],features:[Ea([{provide:Gt,useExisting:i}])],ngContentSelectors:e,decls:1,vars:0,consts:[[`panel`,``],[`role`,`listbox`,1,`mat-mdc-autocomplete-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`id`]],template:function(r,l){r&1&&(Iy(),fy(0,n,3,17,`ng-template`))},styles:[`div.mat-mdc-autocomplete-panel {
  width: 100%;
  max-height: 256px;
  visibility: hidden;
  transform-origin: center top;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  position: relative;
  border-radius: var(--%NS%mat-autocomplete-container-shape, var(--%NS%mat-sys-corner-extra-small));
  box-shadow: var(--%NS%mat-autocomplete-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  background-color: var(--%NS%mat-autocomplete-background-color, var(--%NS%mat-sys-surface-container));
}
@media (forced-colors: active) {
  div.mat-mdc-autocomplete-panel {
    outline: solid 1px;
  }
}
.cdk-overlay-pane:not(.mat-mdc-autocomplete-panel-above) div.mat-mdc-autocomplete-panel {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
.mat-mdc-autocomplete-panel-above div.mat-mdc-autocomplete-panel {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  transform-origin: center bottom;
}
div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-visible {
  visibility: visible;
}

div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-hidden,
.cdk-overlay-pane:has(> .mat-mdc-autocomplete-hidden) {
  visibility: hidden;
  pointer-events: none;
}

@keyframes _mat-autocomplete-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.mat-autocomplete-panel-animations-enabled {
  animation: _mat-autocomplete-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}

mat-autocomplete {
  display: none;
}
`],encapsulation:2})})()}return i})();var _n={provide:de,useExisting:hs(()=>Kt),multi:!0};var fn=new v$1(`mat-autocomplete-scroll-strategy`,{providedIn:`root`,factory:()=>{let i=p(G);return()=>H_(i)}});var Kt=(()=>{class i{_environmentInjector=p(pe);_element=p(se);_injector=p(G);_viewContainerRef=p(wt);_zone=p(P);_changeDetectorRef=p(lv);_dir=p(bi,{optional:!0});_formField=p(Se$1,{optional:!0,host:!0});_viewportRuler=p(hr);_scrollStrategy=p(fn);_renderer=p(En$1);_animationsDisabled=r3();_defaults=p(Ke,{optional:!0});_overlayRef=null;_portal;_componentDestroyed=!1;_initialized=new x;_keydownSubscription;_outsideClickSubscription;_cleanupWindowBlur;_previousValue=null;_valueOnAttach=null;_valueOnLastKeydown=null;_positionStrategy;_manuallyFloatingLabel=!1;_closingActionsSubscription;_viewportSubscription=ee.EMPTY;_breakpointObserver=p(vf);_handsetLandscapeSubscription=ee.EMPTY;_canOpenOnNextFocus=!0;_valueBeforeAutoSelection;_pendingAutoselectedOption=null;_closeKeyEventStream=new x;_overlayPanelClass=lr(this._defaults?.overlayPanelClass||[]);_windowBlurHandler=()=>{this._canOpenOnNextFocus=this.panelOpen||!this._hasFocus()};_onChange=()=>{};_onTouched=()=>{};autocomplete;position=`auto`;connectedTo;autocompleteAttribute=`off`;autocompleteDisabled=!1;_aboveClass=`mat-mdc-autocomplete-panel-above`;ngAfterViewInit(){this._initialized.next(),this._initialized.complete(),this._cleanupWindowBlur=this._renderer.listen(`window`,`blur`,this._windowBlurHandler)}ngOnChanges(t){t.position&&this._positionStrategy&&(this._setStrategyPositions(this._positionStrategy),this.panelOpen&&this._overlayRef.updatePosition())}ngOnDestroy(){this._cleanupWindowBlur?.(),this._handsetLandscapeSubscription.unsubscribe(),this._viewportSubscription.unsubscribe(),this._componentDestroyed=!0,this._destroyPanel(),this._closeKeyEventStream.complete()}get panelOpen(){return this._overlayAttached&&this.autocomplete.showPanel}_overlayAttached=!1;openPanel(){this._openPanelInternal()}closePanel(){this._resetLabel(),this._overlayAttached&&(this.panelOpen&&this._zone.run(()=>{this.autocomplete.closed.emit()}),this.autocomplete._latestOpeningTrigger===this&&(this.autocomplete._isOpen=!1,this.autocomplete._latestOpeningTrigger=null),this._overlayAttached=!1,this._pendingAutoselectedOption=null,this._overlayRef&&this._overlayRef.hasAttached()&&(this._overlayRef.detach(),this._closingActionsSubscription.unsubscribe()),this._updatePanelState(),this._componentDestroyed||this._changeDetectorRef.detectChanges())}updatePosition(){this._overlayAttached&&this._overlayRef.updatePosition()}get panelClosingActions(){return SD(this.optionSelections,this.autocomplete._keyManager.tabOut.pipe(Se$2(()=>this._overlayAttached)),this._closeKeyEventStream,this._getOutsideClickStream(),this._overlayRef?this._overlayRef.detachments().pipe(Se$2(()=>this._overlayAttached)):rn$1()).pipe(te(t=>t instanceof vt?t:null))}optionSelections=yD(()=>{let t=this.autocomplete?this.autocomplete.options:null;return t?t.changes.pipe(uo(t),qi$1(()=>SD(...t.map(e=>e.onSelectionChange)))):this._initialized.pipe(qi$1(()=>this.optionSelections))});get activeOption(){return this.autocomplete&&this.autocomplete._keyManager?this.autocomplete._keyManager.activeItem:null}_getOutsideClickStream(){return new S(t=>{let e=c=>{let r=Qt(c),l=this._formField?this._formField.getConnectedOverlayOrigin().nativeElement:null,o=this.connectedTo?this.connectedTo.elementRef.nativeElement:null;this._overlayAttached&&r!==this._element.nativeElement&&!this._hasFocus()&&(!l||!l.contains(r))&&(!o||!o.contains(r))&&this._overlayRef&&!this._overlayRef.overlayElement.contains(r)&&t.next(c)},n=[this._renderer.listen(`document`,`click`,e),this._renderer.listen(`document`,`auxclick`,e),this._renderer.listen(`document`,`touchend`,e)];return()=>{n.forEach(c=>c())}})}writeValue(t){Promise.resolve(null).then(()=>this._assignOptionValue(t))}registerOnChange(t){this._onChange=t}registerOnTouched(t){this._onTouched=t}setDisabledState(t){this._element.nativeElement.disabled=t}_handleKeydown(t){let e=t,n=e.keyCode,c=a_(e);if(n===27&&!c&&e.preventDefault(),this._valueOnLastKeydown=this._element.nativeElement.value,this.activeOption&&n===13&&this.panelOpen&&!c)this.activeOption._selectViaInteraction(),this._resetActiveItem(),e.preventDefault();else if(this.autocomplete){let r=this.autocomplete._keyManager.activeItem,l=n===38||n===40;n===9||l&&!c&&this.panelOpen?this.autocomplete._keyManager.onKeydown(e):l&&this._canOpen()&&this._openPanelInternal(this._valueOnLastKeydown),(l||this.autocomplete._keyManager.activeItem!==r)&&(this._scrollToOption(this.autocomplete._keyManager.activeItemIndex||0),this.autocomplete.autoSelectActiveOption&&this.activeOption&&(this._pendingAutoselectedOption||(this._valueBeforeAutoSelection=this._valueOnLastKeydown),this._pendingAutoselectedOption=this.activeOption,this._assignOptionValue(this.activeOption.value)))}}_handleInput(t){let e=t.target,n=e.value;if(e.type===`number`&&(n=n==``?null:parseFloat(n)),this._previousValue!==n){if(this._previousValue=n,this._pendingAutoselectedOption=null,(!this.autocomplete||!this.autocomplete.requireSelection)&&this._onChange(n),!n)this._clearPreviousSelectedOption(null,!1);else if(this.panelOpen&&!this.autocomplete.requireSelection){let c=this.autocomplete.options?.find(r=>r.selected);if(c){let r=this._getDisplayValue(c.value);n!==r&&c.deselect(!1)}}if(this._canOpen()&&this._hasFocus()){let c=this._valueOnLastKeydown??this._element.nativeElement.value;this._valueOnLastKeydown=null,this._openPanelInternal(c)}}}_handleFocus(){this._canOpenOnNextFocus?this._canOpen()&&(this._previousValue=this._element.nativeElement.value,this._attachOverlay(this._previousValue),this._floatLabel(!0)):this._canOpenOnNextFocus=!0}_handleClick(){this._canOpen()&&!this.panelOpen&&this._openPanelInternal()}_hasFocus(){return Az()===this._element.nativeElement}_floatLabel(t=!1){this._formField&&this._formField.floatLabel===`auto`&&(t?this._formField._animateAndLockLabel():this._formField.floatLabel=`always`,this._manuallyFloatingLabel=!0)}_resetLabel(){this._manuallyFloatingLabel&&(this._formField&&(this._formField.floatLabel=`auto`),this._manuallyFloatingLabel=!1)}_subscribeToClosingActions(){let t=new S(n=>{ir(()=>{n.next()},{injector:this._environmentInjector})}),e=this.autocomplete.options?.changes.pipe(ts(()=>this._positionStrategy.reapplyLastPosition()),HD(0))??rn$1();return SD(t,e).pipe(qi$1(()=>this._zone.run(()=>{let n=this.panelOpen;return this._resetActiveItem(),this._updatePanelState(),this._changeDetectorRef.detectChanges(),this.panelOpen&&this._overlayRef.updatePosition(),n!==this.panelOpen&&(this.panelOpen?this._emitOpened():this.autocomplete.closed.emit()),this.panelClosingActions})),At(1)).subscribe(n=>this._setValueAndClose(n))}_emitOpened(){this.autocomplete.opened.emit()}_destroyPanel(){this._overlayRef&&(this.closePanel(),this._overlayRef.dispose(),this._overlayRef=null)}_getDisplayValue(t){let e=this.autocomplete;return e&&e.displayWith?e.displayWith(t):t}_assignOptionValue(t){let e=this._getDisplayValue(t);t??this._clearPreviousSelectedOption(null,!1),this._updateNativeInputValue(e??``)}_updateNativeInputValue(t){let e=this._formField?._control;e?Ps(e.value)?e.value.set(t):e.value=t:this._element.nativeElement.value=t,this._previousValue=t}_setValueAndClose(t){let e=this.autocomplete,n=t?t.source:this._pendingAutoselectedOption;n?(this._clearPreviousSelectedOption(n),this._assignOptionValue(n.value),this._onChange(n.value),e._emitSelectEvent(n),this._element.nativeElement.focus()):e.requireSelection&&this._element.nativeElement.value!==this._valueOnAttach&&(this._clearPreviousSelectedOption(null),this._assignOptionValue(null),this._onChange(null)),this.closePanel()}_clearPreviousSelectedOption(t,e){this.autocomplete?.options?.forEach(n=>{n!==t&&n.selected&&n.deselect(e)})}_openPanelInternal(t=this._element.nativeElement.value){this._attachOverlay(t),this._floatLabel()}_attachOverlay(t){if(!this.autocomplete)return;let e=this._overlayRef;e?(this._positionStrategy.setOrigin(this._getConnectedElement()),e.updateSize({width:this._getPanelWidth()})):(this._portal=new so(this.autocomplete.template,this._viewContainerRef,{id:this._formField?.getLabelId()}),e=Q_(this._injector,this._getOverlayConfig()),this._overlayRef=e,this._viewportSubscription=this._viewportRuler.change().subscribe(()=>{this.panelOpen&&e&&e.updateSize({width:this._getPanelWidth()})}),this._handsetLandscapeSubscription=this._breakpointObserver.observe(RW.HandsetLandscape).subscribe(c=>{c.matches?this._positionStrategy.withFlexibleDimensions(!0).withGrowAfterOpen(!0).withViewportMargin(8):this._positionStrategy.withFlexibleDimensions(!1).withGrowAfterOpen(!1).withViewportMargin(0)})),e&&!e.hasAttached()&&(e.attach(this._portal),this._valueOnAttach=t,this._valueOnLastKeydown=null,this._closingActionsSubscription=this._subscribeToClosingActions());let n=this.panelOpen;this.autocomplete._isOpen=this._overlayAttached=!0,this.autocomplete._latestOpeningTrigger=this,this.autocomplete._setColor(this._formField?.color),this._updatePanelState(),this.panelOpen&&n!==this.panelOpen&&this._emitOpened()}_handlePanelKeydown=t=>{(t.keyCode===27&&!a_(t)||t.keyCode===38&&a_(t,`altKey`))&&(this._pendingAutoselectedOption&&(this._updateNativeInputValue(this._valueBeforeAutoSelection??``),this._pendingAutoselectedOption=null),this._closeKeyEventStream.next(),this._resetActiveItem(),t.stopPropagation(),t.preventDefault())};_updatePanelState(){if(this.autocomplete._setVisibility(),this.panelOpen){let t=this._overlayRef;this._keydownSubscription||(this._keydownSubscription=t.keydownEvents().subscribe(this._handlePanelKeydown)),this._outsideClickSubscription||(this._outsideClickSubscription=t.outsidePointerEvents().subscribe())}else this._keydownSubscription?.unsubscribe(),this._outsideClickSubscription?.unsubscribe(),this._keydownSubscription=this._outsideClickSubscription=void 0}_getOverlayConfig(){return new uc({positionStrategy:this._getOverlayPosition(),scrollStrategy:this._scrollStrategy(),width:this._getPanelWidth(),direction:this._dir??void 0,hasBackdrop:this._defaults?.hasBackdrop,backdropClass:this._defaults?.backdropClass||`cdk-overlay-transparent-backdrop`,panelClass:this._overlayPanelClass,disableAnimations:this._animationsDisabled})}_getOverlayPosition(){let t=Y_(this._injector,this._getConnectedElement()).withFlexibleDimensions(!1).withPush(!1).withPopoverLocation(`inline`);return this._setStrategyPositions(t),this._positionStrategy=t,t}_setStrategyPositions(t){let e=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`}],n=this._aboveClass,c=[{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:n},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:n}],r;this.position===`above`?r=c:this.position===`below`?r=e:r=[...e,...c],t.withPositions(r)}_getConnectedElement(){return this.connectedTo?this.connectedTo.elementRef:this._formField?this._formField.getConnectedOverlayOrigin():this._element}_getPanelWidth(){return this.autocomplete.panelWidth||this._getHostWidth()}_getHostWidth(){return this._getConnectedElement().nativeElement.getBoundingClientRect().width}_resetActiveItem(){let t=this.autocomplete;if(t.autoActiveFirstOption){let e=-1;for(let n=0;n<t.options.length;n++)if(!t.options.get(n).disabled){e=n;break}t._keyManager.setActiveItem(e)}else t._keyManager.setActiveItem(-1)}_canOpen(){let t=this._element.nativeElement;return!t.readOnly&&!t.disabled&&!this.autocompleteDisabled}_scrollToOption(t){let e=this.autocomplete,n=We(t,e.options,e.optionGroups);if(t===0&&n===1)e._setScrollTop(0);else if(e.panel){let c=e.options.toArray()[t];if(c){let r=c._getHostElement(),l=Ge(r.offsetTop,r.offsetHeight,e._getScrollTop(),e.panel.nativeElement.offsetHeight);e._setScrollTop(l)}}}static ɵfac=function(e){return new(e||i)};static ɵdir=we$2({type:i,selectors:[[`input`,`matAutocomplete`,``],[`textarea`,`matAutocomplete`,``]],hostAttrs:[1,`mat-mdc-autocomplete-trigger`],hostVars:7,hostBindings:function(e,n){e&1&&by(`focusin`,function(){return n._handleFocus()})(`blur`,function(){return n._onTouched()})(`input`,function(r){return n._handleInput(r)})(`keydown`,function(r){return n._handleKeydown(r)})(`click`,function(){return n._handleClick()}),e&2&&xd(`autocomplete`,n.autocompleteAttribute)(`role`,n.autocompleteDisabled?null:`combobox`)(`aria-autocomplete`,n.autocompleteDisabled?null:`list`)(`aria-activedescendant`,n.panelOpen&&n.activeOption?n.activeOption.id:null)(`aria-expanded`,n.autocompleteDisabled?null:n.panelOpen.toString())(`aria-controls`,n.autocompleteDisabled||!n.panelOpen?null:n.autocomplete?.id)(`aria-haspopup`,n.autocompleteDisabled?null:`listbox`)},inputs:{autocomplete:[0,`matAutocomplete`,`autocomplete`],position:[0,`matAutocompletePosition`,`position`],connectedTo:[0,`matAutocompleteConnectedTo`,`connectedTo`],autocompleteAttribute:[0,`autocomplete`,`autocompleteAttribute`],autocompleteDisabled:[2,`matAutocompleteDisabled`,`autocompleteDisabled`,ii]},exportAs:[`matAutocompleteTrigger`],features:[Ea([_n]),qr]})}return i})();var Ue=(()=>{class i{static ɵfac=function(e){return new(e||i)};static ɵmod=ye$1({type:i});static ɵinj=le({imports:[lN,lt,x_,lt,Cf]})}return i})();var Ye=(()=>{class i{constructor(){this.link=xU.required(),this.pattern=xU.required(),this.computedLink=$S(()=>{let t=this.link().link,e=encodeURIComponent(this.pattern());return t.replace(n,()=>e)})}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=Kr({type:i,selectors:[[`app-external-dictionary-link`]],inputs:{link:[1,`link`],pattern:[1,`pattern`]},decls:2,vars:2,consts:[[`target`,`_blank`,1,`link`,3,`href`]],template:function(e,n){e&1&&(_a(0,`a`,0),IS(1),Da()),e&2&&(Ey(`href`,n.computedLink(),tm),gm(),Bd(` `,n.link().label,`
`))},encapsulation:2,changeDetection:1})}}return i})();var bn=(i,a)=>a.link;function xn(i,a){if(i&1&&vy(0,`app-external-dictionary-link`,0),i&2){let t=a.$implicit,e=KI(2);yy(`link`,t)(`pattern`,e.pattern())}}function wn(i,a){if(i&1&&UI(0,xn,1,2,`app-external-dictionary-link`,0,bn),i&2){let t=KI();$I(t.externalDictionaryService.items())}}var Ze=(()=>{class i{constructor(){this.pattern=xU.required(),this.externalDictionaryService=p(z)}static{this.ɵfac=function(e){return new(e||i)}}static{this.ɵcmp=Kr({type:i,selectors:[[`app-external-dictionary-links`]],inputs:{pattern:[1,`pattern`]},decls:1,vars:1,consts:[[3,`link`,`pattern`]],template:function(e,n){e&1&&LI(0,wn,2,0),e&2&&VI(n.pattern()?0:-1)},dependencies:[Ye],styles:[`[_nghost-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%padding-mini) var(--%NS%padding-small);margin:var(--%NS%padding-small) 0}`],changeDetection:1})}}return i})();var Cn=[`topMarker`];function Sn(i,a){if(i&1){let t=ZI();sa(0,`mat-option`,13),by(`keyup.enter`,function(){let n=Yh(t).$implicit,c=KI(2);return Zh(c.selectTermOption(n))})(`click`,function(){let n=Yh(t).$implicit,c=KI(2);return Zh(c.selectTermOption(n))}),IS(1),Od()}if(i&2){let t=a.$implicit;yy(`value`,t),gm(),Bd(` `,t,` `)}}function kn(i,a){if(i&1){let t=ZI();sa(0,`div`,4)(1,`mat-form-field`,10)(2,`mat-label`),IS(3,`Term`),Od(),sa(4,`input`,11),bC(),by(`keyup.enter`,function(){Yh(t);let n=KI();return Zh(n.selectTermOption(n.searchControl.value))})(`keyup`,function(n){return n.stopPropagation()})(`keydown`,function(n){return n.stopPropagation()})(`paste`,function(){Yh(t);let n=KI();return Zh(n.paste())}),Od(),sa(5,`mat-autocomplete`,null,1),UI(7,Sn,2,2,`mat-option`,12,HI),Od()()()}if(i&2){let t=eS(6),e=KI();gm(4),yy(`formControl`,e.searchControl)(`matAutocomplete`,t),CC(),gm(3),$I(e.termOptions)}}function In(i,a){i&1&&(sa(0,`p`,5),IS(1,`The local dictionary is empty. You can import it in the settings.`),Od())}function Nn(i,a){if(i&1){let t=ZI();sa(0,`mat-chip-option`,15),by(`selectionChange`,function(n){let c=Yh(t).$implicit,r=KI(2);return Zh(n.isUserInput&&r.selectPartOfSpeech(c))}),IS(1),Od()}if(i&2){let t=a.$implicit,e=KI(2);yy(`selected`,e.isPartOfSpeechSelected(t)),gm(),Bd(` `,t,` `)}}function Mn(i,a){if(i&1&&(sa(0,`mat-chip-listbox`,6),UI(1,Nn,2,2,`mat-chip-option`,14,HI),Od()),i&2){let t=KI();gm(),$I(t.partsOfSpeech)}}function On(i,a){i&1&&IS(0,` => `)}function Dn(i,a){if(i&1&&(sa(0,`span`),IS(1),LI(2,On,1,0),Od()),i&2){let t=KI();gm(),Bd(` `,t.searchTerm,` `),gm(),VI(t.dictionaryTerm?.term?2:-1)}}function An(i,a){if(i&1&&(sa(0,`span`,17),IS(1),Od()),i&2){let t=KI(2).$implicit;gm(),Bd(` `,t.transcription,` `)}}function En(i,a){if(i&1){let t=ZI();sa(0,`button`,23),by(`click`,function(){Yh(t);let n=KI(2).$implicit,c=KI();return Zh(c.selectPartOfSpeech(n.partOfSpeech))}),IS(1),Od()}if(i&2){let t=KI(2).$implicit,e=KI();Vd(`selected`,e.isPartOfSpeechSelected(t.partOfSpeech)),xd(`aria-pressed`,e.isPartOfSpeechSelected(t.partOfSpeech)),gm(),Bd(` `,t.partOfSpeech,` `)}}function Tn(i,a){if(i&1&&(sa(0,`span`,19),IS(1),Od()),i&2){let t=KI(2).$implicit;gm(),Bd(` `,t.dictionaryName,` `)}}function Pn(i,a){if(i&1&&(sa(0,`div`,20),IS(1),Od()),i&2){let t=KI(2).$implicit;gm(),Bd(`Etymology: `,t.etymology)}}function Fn(i,a){if(i&1&&(sa(0,`div`,24),IS(1),Od()),i&2){let t=KI().$implicit;gm(),Bd(` `,t.lexicalUnit,` `)}}function Rn(i,a){if(i&1&&(sa(0,`button`,27)(1,`mat-icon`,33),IS(2),Od()()),i&2){let t=KI().$implicit;xd(`aria-expanded`,!!t.showDetails),gm(2),$y(t.showDetails?`expand_less`:`expand_more`)}}function Ln(i,a){i&1&&vy(0,`span`,28)}function zn(i,a){if(i&1){let t=ZI();sa(0,`div`,30),IS(1,` Synonym: `),sa(2,`span`,26),by(`dblclick`,function(){Yh(t);let n=KI(4);return Zh(n.clickOnWord())}),IS(3),Od()()}if(i&2){let t=KI().$implicit;gm(3),$y(t.synonym)}}function Vn(i,a){if(i&1){let t=ZI();sa(0,`div`,31),IS(1,` Antonym: `),sa(2,`span`,26),by(`dblclick`,function(){Yh(t);let n=KI(4);return Zh(n.clickOnWord())}),IS(3),Od()()}if(i&2){let t=KI().$implicit;gm(3),$y(t.antonym)}}function Bn(i,a){if(i&1){let t=ZI();sa(0,`div`,35)(1,`div`,36),by(`dblclick`,function(){Yh(t);let n=KI(5);return Zh(n.clickOnWord())}),sa(2,`span`),IS(3),Od()(),sa(4,`div`,37),IS(5),Od()()}if(i&2){let t=a.$implicit;gm(3),Bd(` `,t.original,` `),gm(2),$y(t.translation)}}function Hn(i,a){if(i&1&&(sa(0,`div`,32)(1,`div`,34),UI(2,Bn,6,2,`div`,35,HI),Od()()),i&2){let t=KI().$implicit;gm(2),$I(t.examples)}}function jn(i,a){if(i&1){let t=ZI();sa(0,`div`,22),LI(1,Fn,2,1,`div`,24),sa(2,`div`,25),by(`click`,function(){let n=Yh(t).$implicit;return Zh(n.showDetails=!n.showDetails)}),sa(3,`span`,26),by(`dblclick`,function(){Yh(t);let n=KI(3);return Zh(n.clickOnWord())}),LI(4,Rn,3,2,`button`,27)(5,Ln,1,0,`span`,28),sa(6,`span`,29),IS(7),Od()()(),LI(8,zn,4,1,`div`,30),LI(9,Vn,4,1,`div`,31),LI(10,Hn,4,0,`div`,32),Od()}if(i&2){let t=a.$implicit;gm(),VI(t.lexicalUnit?1:-1),gm(),Vd(`has-examples`,t.examples?.length),gm(2),VI(t.examples?.length?4:5),gm(3),Bd(` `,t.definition,` `),gm(),VI(t.synonym?8:-1),gm(),VI(t.antonym?9:-1),gm(),VI(t.showDetails?10:-1)}}function Wn(i,a){if(i&1&&(sa(0,`div`,16),LI(1,An,2,1,`span`,17),LI(2,En,2,4,`button`,18),LI(3,Tn,2,1,`span`,19),Od(),LI(4,Pn,2,1,`div`,20),sa(5,`div`,21),UI(6,jn,11,8,`div`,22,HI),Od()),i&2){let t=KI().$implicit;gm(),VI(t.transcription?1:-1),gm(),VI(t.partOfSpeech?2:-1),gm(),VI(t.dictionaryName?3:-1),gm(),VI(t.etymology?4:-1),gm(2),$I(t.definitions)}}function Gn(i,a){if(i&1&&(sa(0,`div`,8),LI(1,Wn,8,4),Od()),i&2){let t=a.$implicit,e=KI();gm(),VI(!e.selectedPartsOfSpeech.length||e.isPartOfSpeechSelected(t.partOfSpeech)?1:-1)}}function qn(i,a){if(i&1){let t=ZI();sa(0,`div`,40),by(`dblclick`,function(){Yh(t);let n=KI(2);return Zh(n.clickOnWord())}),IS(1),Od()}if(i&2){let t=a.$implicit;gm(),Bd(` `,t,` `)}}function $n(i,a){if(i&1&&(sa(0,`div`,9)(1,`div`,38),IS(2,`See also:`),Od(),UI(3,qn,2,1,`div`,39,HI),Od()),i&2){let t=KI();gm(3),$I(t.words)}}var Xe=class Qt{constructor(){this.cdr=p(lv),this.dictionaryService=p(Ee),this.hideSearchBar=xU(!1),this.newTermIsSet=AU(),this.topMarker=RU.required(`topMarker`),this.searchTerm=``,this.dictionaryIsEmpty=!1,this.dictionaryTerm=null,this.partsOfSpeech=[],this.selectedPartsOfSpeech=[],this.words=[],this.termOptions=[],this.searchControl=new Nn$1(``)}set term(a){this.dictionaryService.setTerm(a),this.searchControl.setValue(a,{emitEvent:!1})}selectPartOfSpeech(a){let t=this.normalizePartOfSpeech(a);this.selectedPartsOfSpeech.includes(t)?this.selectedPartsOfSpeech=this.selectedPartsOfSpeech.filter(e=>e!==t):this.selectedPartsOfSpeech=[...this.selectedPartsOfSpeech,t]}isPartOfSpeechSelected(a){return this.selectedPartsOfSpeech.includes(this.normalizePartOfSpeech(a))}ngOnInit(){this.dictionaryService.currentDictionaryState$.pipe(ke(this)).subscribe(a=>{this.searchTerm=a?.searchTerm||``,this.dictionaryTerm=a?.currentDictionaryTerm||null,this.dictionaryIsEmpty=!!a?.dictionaryIsEmpty,this.words=a?.seeAlsoWords||[],this.dictionaryTerm?.term&&(this.words=this.words.filter(t=>t!==this.dictionaryTerm?.term)),this.setTerm(this.dictionaryTerm)}),this.initSearchControl()}initSearchControl(){this.searchControl.valueChanges.subscribe(a=>{if(!a||a.length<this.dictionaryService.minimalSearchPattern){this.termOptions=[];return}this.termOptions=this.dictionaryService.searchTerms(a)||[],this.termOptions.length===1&&this.selectTermOption(this.termOptions[0])})}paste(){navigator.clipboard.readText().then(a=>this.selectTermOption(a?.trim()||``),a=>console.error(a))}selectTermOption(a){this.dictionaryService.setTerm(a||``),this.termOptions=[],this.newTermIsSet.emit(a||``)}clickOnWord(){let a=ue();this.searchControl.setValue(a,{emitEvent:!1}),this.dictionaryService.setTerm(a),this.newTermIsSet.emit(a)}normalizePartOfSpeech(a){return a?.trim().toLowerCase()||``}setTerm(a){if(this.selectedPartsOfSpeech=[],this.dictionaryTerm=a,!a){this.partsOfSpeech=[],this.cdr.detectChanges();return}let t=a.articles.map(e=>this.normalizePartOfSpeech(e.partOfSpeech));this.partsOfSpeech=[...new Set(t)].filter(Boolean),this.topMarker()?.nativeElement?.scrollIntoView({block:`nearest`}),this.cdr.detectChanges()}static{this.ɵfac=function(t){return new(t||Qt)}}static{this.ɵcmp=Kr({type:Qt,selectors:[[`app-dictionary-widget`]],viewQuery:function(t,e){t&1&&xy(e.topMarker,Cn,5),t&2&&JI()},inputs:{term:`term`,hideSearchBar:[1,`hideSearchBar`]},outputs:{newTermIsSet:`newTermIsSet`},decls:13,vars:7,consts:[[`topMarker`,``],[`auto`,`matAutocomplete`],[1,`top-marker`],[3,`pattern`],[1,`search-bar`],[1,`info-text`],[`multiple`,``,`aria-label`,`Parts of speech`,1,`parts-of-speech`],[1,`header`],[1,`article`],[1,`words`],[`appearance`,`outline`,`subscriptSizing`,`dynamic`,1,`form-field`],[`type`,`text`,`autocapitalize`,`off`,`autocomplete`,`off`,`spellcheck`,`false`,`matInput`,``,3,`keyup.enter`,`keyup`,`keydown`,`paste`,`formControl`,`matAutocomplete`],[3,`value`],[3,`keyup.enter`,`click`,`value`],[3,`selected`],[3,`selectionChange`,`selected`],[1,`article-header`],[1,`transcription`],[`type`,`button`,1,`part-of-speech`,3,`selected`],[1,`dictionary`],[1,`etymology`],[1,`definitions`],[1,`definition`],[`type`,`button`,1,`part-of-speech`,3,`click`],[1,`lex-unit`],[1,`definition`,3,`click`],[3,`dblclick`],[`type`,`button`,`aria-label`,`Examples`,1,`examples-button`],[1,`mark`],[1,`def-text`],[1,`synonym`],[1,`antonym`],[1,`details`],[`inline`,``],[1,`examples`],[1,`example`],[1,`original`,3,`dblclick`],[1,`translation`],[1,`title`],[1,`word`],[1,`word`,3,`dblclick`]],template:function(t,e){t&1&&(vy(0,`div`,2,0)(2,`app-external-dictionary-links`,3),LI(3,kn,9,2,`div`,4),LI(4,In,2,0,`p`,5),LI(5,Mn,3,0,`mat-chip-listbox`,6),sa(6,`div`,7),LI(7,Dn,3,2,`span`),sa(8,`span`),IS(9),Od()(),UI(10,Gn,2,1,`div`,8,HI),LI(12,$n,5,0,`div`,9)),t&2&&(gm(2),yy(`pattern`,e.searchTerm.trim().toLowerCase()),gm(),VI(e.hideSearchBar()?-1:3),gm(),VI(e.dictionaryIsEmpty?4:-1),gm(),VI(e.partsOfSpeech.length>1?5:-1),gm(2),VI(e.searchTerm.trim().toLowerCase()!==e.dictionaryTerm?.term?.trim()?.toLowerCase()?7:-1),gm(2),Bd(` `,e.dictionaryTerm?.term,` `),gm(),$I(e.dictionaryTerm?.articles),gm(2),VI(e.words.length?12:-1))},dependencies:[je,Wt,jt,Ce$1,Wt$1,Ki,nn$1,qi,Ue,Qe,rt,Kt,we$1,ft,_e,en$1,Ji,lt,zi,Ur,Ze],styles:[`[_nghost-%COMP%]{display:block;padding:var(--%NS%padding-main);font-size:var(--%NS%dictionary-main-font-size)}.parts-of-speech[_ngcontent-%COMP%]{display:block;margin:var(--%NS%padding-small) 0;--%NS%mat-chip-elevated-container-color: var(--%NS%dictionary-label-background);--%NS%mat-chip-elevated-selected-container-color: var(--%NS%dictionary-label-background);--%NS%mat-chip-label-text-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-selected-label-text-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-with-icon-selected-icon-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-hover-state-layer-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-selected-hover-state-layer-color: var(--%NS%dictionary-label-color);--%NS%mat-chip-outline-color: transparent;--%NS%mat-chip-flat-selected-outline-width: 1px;--%NS%mat-chip-label-text-size: 1em}.header[_ngcontent-%COMP%]{font-size:var(--%NS%dictionary-header-font-size);font-weight:700;display:flex;flex-wrap:wrap;align-items:center;gap:var(--%NS%padding-small)}.has-examples[_ngcontent-%COMP%]   .def-text[_ngcontent-%COMP%]{cursor:pointer}.article[_ngcontent-%COMP%]{margin:var(--%NS%padding-main) 0}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:var(--%NS%padding-small);margin:var(--%NS%padding-main) 0}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .transcription[_ngcontent-%COMP%], .article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .part-of-speech[_ngcontent-%COMP%], .article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{padding:var(--%NS%padding-mini) var(--%NS%padding-small);border-radius:4px}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .transcription[_ngcontent-%COMP%]{color:var(--%NS%dictionary-transcription-color);background-color:var(--%NS%dictionary-transcription-background)}.article[_ngcontent-%COMP%]   .article-header[_ngcontent-%COMP%]   .dictionary[_ngcontent-%COMP%]{color:var(--%NS%dictionary-name-color);background-color:var(--%NS%dictionary-name-background)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]{margin:var(--%NS%padding-small) 0}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .mark[_ngcontent-%COMP%], .article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .examples-button[_ngcontent-%COMP%]{display:inline-block;width:20px;height:20px;margin-right:var(--%NS%padding-mini);vertical-align:text-bottom}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .mark[_ngcontent-%COMP%]{background:linear-gradient(var(--%NS%dictionary-label-background) 0 0) center/8px 8px no-repeat}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .examples-button[_ngcontent-%COMP%]{padding:0;border:0;border-radius:4px;font-size:20px;line-height:1;color:var(--%NS%dictionary-label-color);background:var(--%NS%dictionary-label-background);cursor:pointer}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .lex-unit[_ngcontent-%COMP%]{font-weight:700;font-size:1.2em;background-color:var(--%NS%dictionary-label-background);color:var(--%NS%dictionary-label-color);padding:var(--%NS%padding-mini) var(--%NS%padding-small);border-radius:4px}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .synonym[_ngcontent-%COMP%]{color:var(--%NS%color-accent);padding-left:var(--%NS%padding-small)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .antonym[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error);padding-left:var(--%NS%padding-small)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]{padding-left:var(--%NS%padding-small)}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]{padding-left:var(--%NS%padding-small);margin:var(--%NS%padding-mini) 0}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]   .example[_ngcontent-%COMP%]{margin:var(--%NS%padding-small) 0}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]   .original[_ngcontent-%COMP%]{display:flex;align-items:center}.article[_ngcontent-%COMP%]   .definition[_ngcontent-%COMP%]   .details[_ngcontent-%COMP%]   .examples[_ngcontent-%COMP%]   .translation[_ngcontent-%COMP%]{opacity:.8;padding-left:var(--%NS%padding-large)}.part-of-speech[_ngcontent-%COMP%]{border:0;font:inherit;font-weight:700;background-color:var(--%NS%dictionary-label-background);color:var(--%NS%dictionary-label-color);cursor:pointer}.part-of-speech.selected[_ngcontent-%COMP%]{outline:1px solid var(--%NS%color-accent)}.part-of-speech[_ngcontent-%COMP%]:focus-visible, .examples-button[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%color-primary);outline-offset:2px}.words[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:var(--%NS%padding-small)}.search-bar[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:center;gap:var(--%NS%padding-main);width:100%}.form-field[_ngcontent-%COMP%]{width:800px;max-width:90vw}.etymology[_ngcontent-%COMP%]{color:var(--%NS%color-accent)}`]})}};Xe=EA([Se()],Xe);export{ue as n,Xe as t};