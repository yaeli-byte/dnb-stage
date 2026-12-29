
(function(){var T={credit:[206,.15],'data-ai':[213,.42]}[document.documentElement.getAttribute('data-family')];if(!T)return;
function hsl(r,g,b){r/=255;g/=255;b/=255;var x=Math.max(r,g,b),n=Math.min(r,g,b),l=(x+n)/2,h=0,s=0,d=x-n;if(d){s=l>.5?d/(2-x-n):d/(x+n);h=x===r?(g-b)/d+(g<b?6:0):x===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function rgb(h,s,l){var a=s*Math.min(l,1-l);function f(n){var k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))}return[f(0),f(8),f(4)]}
function map(v){return v.replace(/rgba?\(([^)]+)\)/g,function(c,i){var a=i.split(/[ ,\/]+/).filter(Boolean).map(Number),q=hsl(a[0],a[1],a[2]);if(!(q[0]>170&&q[0]<215&&q[1]>.25&&q[2]>.8))return c;q=rgb(T[0],Math.min(q[1],T[1]),q[2]);return a.length>3?'rgba('+q+','+a[3]+')':'rgb('+q+')'})}
var K=['background-color','background-image','box-shadow','fill','stroke'];
function run(){document.querySelectorAll('.fh__visual,.fa1-vis').forEach(function(V){if(V.hasAttribute('data-fhc')||!V.firstElementChild||!V.getClientRects().length)return;V.setAttribute('data-fhc','');
[V].concat([].slice.call(V.querySelectorAll('*'))).forEach(function(e){var cs=getComputedStyle(e);K.forEach(function(k){var v=cs.getPropertyValue(k);if(!v||v==='none')return;var w=map(v);if(w!==v)e.style.setProperty(k,w,'important')})})})}
function go(){run();[60,400,1200].forEach(function(t){setTimeout(run,t)})}
document.readyState==='loading'?addEventListener('DOMContentLoaded',go):go();addEventListener('load',go)})();
