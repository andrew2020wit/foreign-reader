import{d as Xo}from"./chunk-CxEcd3Qs.js";import{Ir as p,N as c,Pt as P,ft as Ge}from"./main-FROYB7AO.js";var x=(()=>{class t{constructor(){this.builtInMorphologyStorageKey=`use-built-in-morphology`,this.localStorageService=p(c),this.builtInMorphologyIsUsed=Ge(this.localStorageService.getString(this.builtInMorphologyStorageKey)!==`false`),this.isBuiltInMorphologyUsed=this.builtInMorphologyIsUsed.asReadonly()}useBuiltInMorphology(o){this.localStorageService.setString(this.builtInMorphologyStorageKey,`${o}`),this.builtInMorphologyIsUsed.set(o)}static{this.ɵfac=function(i){return new(i||t)}}static{this.ɵprov=P({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();function b(t){return encodeURIComponent(t.replace(new RegExp(`\\p{Surrogate}`,`gu`),`�`))}var e=`%%pattern%%`;var m=`
[Et] https://www.etymonline.com/search?type=all&q=${e}
[Ld] https://www.ldoceonline.com/dictionary/${e}
[Cm] https://dictionary.cambridge.org/dictionary/english/${e}
[MW] https://www.merriam-webster.com/dictionary/${e}
[Ox] https://www.oxfordlearnersdictionaries.com/definition/english/${e}
[Co] https://www.collinsdictionary.com/dictionary/english/${e}
[W] https://en.wiktionary.org/wiki/${e}
[G] https://translate.google.com/details?sl=en&tl=ru&text=${e}&op=translate
`;var f=/^(.+?)\s+(https?:\/\/\S+)/i;function l(t){let h=t.split(`
`).map(r=>r.trim()).filter(Boolean),o=[],i=[];for(let r of h){let[,d,a]=f.exec(r)??[];a&&Xo(a.replaceAll(`%%pattern%%`,`word`))?o.push({label:d,link:a}):i.push(r)}return{items:o,wrongLines:i}}var L=(()=>{class t{constructor(){this.items=Ge([]),this.localStorageKey=`foreign-reader-external-dictionaries`,this.items.set(l(this.getText()).items)}setItemsFromString(o){localStorage.setItem(this.localStorageKey,o),this.items.set(l(o).items)}getText(){return localStorage.getItem(this.localStorageKey)??`
[Et] https://www.etymonline.com/search?type=all&q=%%pattern%%
[Ld] https://www.ldoceonline.com/dictionary/%%pattern%%
[Cm] https://dictionary.cambridge.org/dictionary/english/%%pattern%%
[MW] https://www.merriam-webster.com/dictionary/%%pattern%%
[Ox] https://www.oxfordlearnersdictionaries.com/definition/english/%%pattern%%
[Co] https://www.collinsdictionary.com/dictionary/english/%%pattern%%
[W] https://en.wiktionary.org/wiki/%%pattern%%
[G] https://translate.google.com/details?sl=en&tl=ru&text=%%pattern%%&op=translate
`}static{this.ɵfac=function(i){return new(i||t)}}static{this.ɵprov=P({token:t,factory:t.ɵfac,providedIn:`root`})}}return t})();export{m as a,l as i,b as n,x as o,e as r,L as t};