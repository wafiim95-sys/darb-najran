(function(){
  function mem(){var d={};return{getItem:function(k){return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null},setItem:function(k,v){d[k]=String(v)},removeItem:function(k){delete d[k]},clear:function(){d={}},key:function(i){return Object.keys(d)[i]||null},get length(){return Object.keys(d).length}}}
  ["localStorage","sessionStorage"].forEach(function(n){
    var ok=true;try{var s=window[n];s.setItem("__t","1");s.removeItem("__t")}catch(e){ok=false}
    if(!ok){try{Object.defineProperty(window,n,{value:mem(),configurable:true})}catch(e){}}
  });
  if(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
  function at(i){i=Math.trunc(i)||0;if(i<0)i+=this.length;return this[i]}
  [Array.prototype,String.prototype].forEach(function(P){if(!P.at)Object.defineProperty(P,"at",{value:at,configurable:true,writable:true})});
  if(!Array.prototype.flat)Object.defineProperty(Array.prototype,"flat",{value:function(d){d=d===undefined?1:d;return d<1?this.slice():this.reduce(function(a,x){return a.concat(Array.isArray(x)?x.flat(d-1):x)},[])},configurable:true,writable:true});
  if(!Array.prototype.findLast)Object.defineProperty(Array.prototype,"findLast",{value:function(f){for(var i=this.length-1;i>=0;i--)if(f(this[i],i,this))return this[i]},configurable:true,writable:true});
  if(!String.prototype.replaceAll)Object.defineProperty(String.prototype,"replaceAll",{value:function(a,b){return a instanceof RegExp?this.replace(a,b):this.split(a).join(b)},configurable:true,writable:true});
  if(!window.structuredClone)window.structuredClone=function(x){return JSON.parse(JSON.stringify(x))};
  if(window.crypto&&!crypto.randomUUID)crypto.randomUUID=function(){return"10000000-1000-4000-8000-100000000000".replace(/[018]/g,function(c){return(c^crypto.getRandomValues(new Uint8Array(1))[0]&15>>c/4).toString(16)})};
})();
