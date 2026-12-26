import{O as c,Ot as P,at as Ge,kr as p}from"./main-MBWFDHGU.js";var d=(()=>{class e{constructor(){this.builtInMorphologyStorageKey=`use-built-in-morphology`,this.localStorageService=p(c),this.builtInMorphologyIsUsed=Ge(this.localStorageService.getString(this.builtInMorphologyStorageKey)!==`false`),this.isBuiltInMorphologyUsed=this.builtInMorphologyIsUsed.asReadonly()}useBuiltInMorphology(o){this.localStorageService.setString(this.builtInMorphologyStorageKey,`${o}`),this.builtInMorphologyIsUsed.set(o)}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵprov=P({token:e,factory:e.ɵfac,providedIn:`root`})}}return e})();var i=`%%pattern%%`;var l=`
[Et] https://www.etymonline.com/search?type=all&q=${i}
[Ld] https://www.ldoceonline.com/dictionary/${i}
[Cm] https://dictionary.cambridge.org/dictionary/english/${i}
[MW] https://www.merriam-webster.com/dictionary/${i}
[Ox] https://www.oxfordlearnersdictionaries.com/definition/english/${i}
[Co] https://www.collinsdictionary.com/dictionary/english/${i}
[W] https://en.wiktionary.org/wiki/${i}
[G] https://translate.google.com/details?sl=en&tl=ru&text=${i}&op=translate
`;var M=(()=>{class e{constructor(){this.items=Ge([]),this.localStorageKey=`foreign-reader-external-dictionaries`;let o=this.getLocalStorageStringValue()||`
[Et] https://www.etymonline.com/search?type=all&q=%%pattern%%
[Ld] https://www.ldoceonline.com/dictionary/%%pattern%%
[Cm] https://dictionary.cambridge.org/dictionary/english/%%pattern%%
[MW] https://www.merriam-webster.com/dictionary/%%pattern%%
[Ox] https://www.oxfordlearnersdictionaries.com/definition/english/%%pattern%%
[Co] https://www.collinsdictionary.com/dictionary/english/%%pattern%%
[W] https://en.wiktionary.org/wiki/%%pattern%%
[G] https://translate.google.com/details?sl=en&tl=ru&text=%%pattern%%&op=translate
`;this.items.set(this.parse(o))}setItemsFromString(o){localStorage.setItem(this.localStorageKey,o),this.items.set(this.parse(o))}getLocalStorageStringValue(){return localStorage.getItem(this.localStorageKey)||``}parse(o){return o.split(`
`).map(t=>t.trim()).filter(Boolean).map(t=>t.split(` `).map(c=>c.trim())).map(t=>t.slice(0,2)).filter(t=>t.length===2).map(t=>({label:t[0],link:t[1]}))}static{this.ɵfac=function(t){return new(t||e)}}static{this.ɵprov=P({token:e,factory:e.ɵfac,providedIn:`root`})}}return e})();export{l as i,d as n,i as r,M as t};