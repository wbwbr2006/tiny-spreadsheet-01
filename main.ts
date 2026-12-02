import*as f from'node:fs'
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',$=Math
const E=c=>({e:c}),e=v=>v?.e,G=v=>isFinite(v)?v:E('#NUM!')
const R=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function T(s){let o=[],a=0;R.lastIndex=0;while(a<s.length){R.lastIndex=a;let m=R.exec(s);if(!m)break;o.push(m[1]?'n'+m[1]:m[2]?'s'+m[2].slice(1,-1):m[3]?'r'+m[3].replaceAll('$',''):m[4]?'w'+m[4].toUpperCase():'o'+m[5]);a=R.lastIndex}return o}
const F2=s=>[s.charCodeAt(0)-64,+s.slice(1)]
function W(t){
let M=new Map(),F=[]
function C(s){return s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+\.?\d*$/.test(s)?+s:s}
for(let l of t.split('\n')){if(!l)continue;let b=l.indexOf('\t'),[c,n]=F2(l.slice(0,b)),o=l.slice(b+1),f=o[0]=='=',x={c,r:n,d:l.slice(0,b),f,s:f?o.slice(1):0,v:f?undefined:C(o),g:[]};M.set(n*32+c,x);if(f){for(let z of T(o.slice(1)))if(z[0]=='r'){let y=z.slice(1).split(':'),a=F2(y[0]),p=F2(y[1]||y[0]);for(let r=$.min(a[1],p[1]);r<=$.max(a[1],p[1]);r++)for(let u=$.min(a[0],p[0]);u<=$.max(a[0],p[0]);u++)x.g.push(r*32+u)}F.push(x)}}
let Z=new Set()
for(let u of F){let v=new Set(),s=[u];while(s.length){let w=s.pop();for(let k of w.g){let x=M.get(k);if(x?.f){if(x==u){Z.add(u);break}if(!v.has(x)){v.add(x);s.push(x)}}}}}
const V=(c,r)=>{let x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Z.has(x))return E('#CIRC!');if(x.v===undefined)x.v=R2(P(x.s))??0;return x.v}
const R2=v=>Array.isArray(v)?v[0]=='r'?V(v[1],v[2]):E('#VALUE!'):v
const Q=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const n=v=>{v=R2(v);if(typeof v=='number')return v;if(e(v))return v;if(v==null)return 0;if(typeof v=='boolean')return+v;let m=Q.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:E('#VALUE!')}
const s=v=>''+ +v.toPrecision(15)
const y=v=>{v=R2(v);if(typeof v=='string')return v;if(v==null)return'';if(e(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return s(v)}
const b=v=>{v=R2(v);if(typeof v=='boolean')return v;if(e(v))return v;if(v==null)return!1;if(typeof v=='number')return v!==0;let u=v.toUpperCase();return u=='TRUE'?!0:u=='FALSE'?!1:E('#VALUE!')}
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2
const N2=(v,o)=>v==null?typeof o=='number'?0:typeof o=='string'?'':!1:v
const O2=(a,b)=>{a=N2(a,b);b=N2(b,a);let c=k(a),d=k(b);if(c!=d)return c-d;if(c==1){let x=a.toLowerCase(),z=b.toLowerCase();return(x>z)-(x<z)}return(a>b)-(a<b)}
const y2=(a,b)=>a!=null&&b!=null&&!e(a)&&!e(b)&&k(a)==k(b)
const q=a=>Array.isArray(a)?a[0]=='g'?a:['g',a[1],a[2],a[1],a[2]]:null
const A2=z=>{let o=[];for(let r=z[2];r<=z[4];r++)for(let c=z[1];c<=z[3];c++)o.push(V(c,r));return o}
const U2=a=>{let o=[];for(let z of a){let g=q(z);for(let v of g?A2(g):[n(z)]){if(e(v))return v;if(typeof v=='number')o.push(v)}}return o}
const K=(v,l,t)=>{let f=-1,i=0;for(let x of l){if(!y2(x,v)){i++;continue}let o=O2(x,v);if(t==0){if(o==0)return i}else if(t==1?o<=0:o>=0)f=i;else break;i++}return f}
const h=v=>e(v)?v:$.trunc(v),A3=z=>h(n(z)),Z2=x=>x.reduce((a,b)=>a+b,0)
const J=(a,o)=>{let x=U2(a);if(e(x))return x;return o==0?G(Z2(x)):o==1?x.length?G(Z2(x)/x.length):E('#DIV/0!'):o==2?x.length?$.min(...x):0:x.length?$.max(...x):0}
function S2(a,l){let x=y(a[0]);if(e(x))return x;let m=a.length==2?A3(a[1]):1;if(e(m))return m;if(m<0)return E('#VALUE!');return x.slice(l?0:m?-m:1/0,l?m:undefined)}
function G3(a,k){let x=n(a[0]);if(e(x))return x;x=$.floor(x);if(x<61||x>2958465)return E('#NUM!');let d=new Date((x-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const H={
SUM:a=>J(a,0),AVERAGE:a=>J(a,1),MIN:a=>J(a,2),MAX:a=>J(a,3),
COUNT:a=>{let m=0;for(let z of a){let g=q(z);if(g){for(let v of A2(g))if(typeof v=='number')m++;continue}if(typeof z=='number')m++;else if(typeof z=='boolean'||typeof z=='string'&&!e(n(z)))m++}return m},
IF:a=>{let c=b(a[0]);if(e(c))return c;return c?R2(a[1]):a.length==3?R2(a[2]):!1},
VLOOKUP:a=>{let v=R2(a[0]);if(e(v))return v;if(v==null)return E('#N/A');let z=q(a[1]);if(!z)return E('#VALUE!');let c=A3(a[2]);if(e(c))return c;let p=a.length==4?b(a[3]):!0;if(e(p))return p;if(c<1)return E('#VALUE!');if(c>z[3]-z[1]+1)return E('#REF!');let k=K(v,A2(['g',z[1],z[2],z[1],z[4]]),p?1:0);return k<0?E('#N/A'):V(z[1]+c-1,z[2]+k)},
INDEX:a=>{let z=q(a[0]);if(!z)return E('#VALUE!');let r=A3(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=A3(a[2]);if(e(c))return c}if(r<1||c<1)return E('#VALUE!');if(r>z[4]-z[2]+1||c>z[3]-z[1]+1)return E('#REF!');return V(z[1]+c-1,z[2]+r-1)},
MATCH:a=>{let v=R2(a[0]);if(e(v))return v;if(v==null)return E('#N/A');let z=q(a[1]);if(!z)return E('#VALUE!');let t=1;if(a.length==3){t=A3(a[2]);if(e(t))return t;t=$.sign(t)}let k=K(v,A2(z),t);return k<0?E('#N/A'):k+1},
CONCAT:a=>{let s='';for(let z of a){let g=q(z);for(let v of g?A2(g):[z]){let x=y(v);if(e(x))return x;s+=x}}return s},
LEFT:a=>S2(a,1),RIGHT:a=>S2(a,0),
LEN:a=>{let x=y(a[0]);return e(x)?x:x.length},
DATE:a=>{let p=[];for(let z of a){let x=A3(z);if(e(x))return x;p.push(x)}let[m2,m,d]=p;if(m2<1900||m2>9999)return E('#NUM!');let s=Date.UTC(m2,m-1,1)/864e5+d-1+25569;return s<61||s>2958465?E('#NUM!'):s},
YEAR:a=>G3(a,0),MONTH:a=>G3(a,1),DAY:a=>G3(a,2)}
function B2(o,a,b){a=R2(a);b=R2(b);if(o=='&'){let s=y(a),u=y(b);return e(s)?s:e(u)?u:s+u}if(o[1]||o>'/'&&o<'^'){if(e(a))return a;if(e(b))return b;let c=O2(a,b);return eval('c'+(o=='='?'==':o=='<>'?'!=':o)+'0')}let x=n(a);if(e(x))return x;let z=n(b);if(e(z))return z;if(o=='/')return!z?E('#DIV/0!'):G(x/z);if(o=='^'){let p=$.pow(x,z);return!x&&!z?E('#NUM!'):!x&&z<0?E('#DIV/0!'):G(p)}return G(eval('x'+o+'z'))}
function P(s){let t=T(s),i=0
const o=v=>t[i]?.[0]=='o'&&t[i].slice(1)==v,x=()=>i++
const B=(n,ps)=>()=>{let a=n();while(t[i]?.[0]=='o'&&ps.includes(t[i].slice(1))){let p=t[i++].slice(1);a=B2(p,a,n())}return a}
const A=()=>{let k=t[i++];if(k[0]=='n')return+k.slice(1);if(k[0]=='s')return k.slice(1);if(k[0]=='r'){let y=k.slice(1).split(':'),a=F2(y[0]);if(y[1]===undefined)return['r',a[0],a[1]];let b=F2(y[1]);return['g',$.min(a[0],b[0]),$.min(a[1],b[1]),$.max(a[0],b[0]),$.max(a[1],b[1])]}if(k[0]=='w'){if(o('(')){i++;let g=[];while(!o(')')){g.push(C());if(o(','))i++;else break}x(')');let w=H[k.slice(1)];return w===undefined?E('#NAME?'):w(g)}let v=k.slice(1);return v=='TRUE'?!0:v=='FALSE'?!1:E('#NAME?')}if(k[1]=='('){let z=C();x(')');return z}}
const U=()=>{let v;if(o('-')||o('+')){let p=t[i++].slice(1);v=U();if(p=='+')v=R2(v);else{let x=n(v);v=e(x)?x:!x?0:-x}}else v=A();while(o('%')){i++;let x=n(v);v=e(x)?x:x/100}return v}
const w=B(U,['^']),u=B(w,['*','/']),S=B(u,['+','-']),_=B(S,['&']),C=B(_,['=','<>','<','>','<=','>='])
return C()}
const Y2=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0)
return F.map(x=>x.d+'\t'+Y2(V(x.c,x.r))+'\n').join('')}
for(let d of f.readdirSync(I)){f.mkdirSync(O+'/'+d,{recursive:!0});f.writeFileSync(O+'/'+d+'/values.txt',W(f.readFileSync(I+'/'+d+'/workbook.txt','utf8')))}
