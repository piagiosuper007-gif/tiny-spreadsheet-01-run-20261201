import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const[V,Q,U,D,F,H,C]=['#VALUE!','#N/A','#NUM!','#DIV/0!','#REF!','#NAME?','#CIRC!'].map(e=>({e}));
const EP=Date.UTC(1899,11,30);
let m,u;
function parse(s){let i=0;const t=[...s.matchAll(R)];
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q]=x[3].replaceAll('$','').split(':').map(at),r=q||p,[a,b]=p,[c,d]=r;return['g',[a<c?a:c,b<d?b:d,a>c?a:c,b>d?b:d],!q]}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}return['l',w==='TRUE'?true:w==='FALSE'?false:H]}
const e=cmp();i++;return e};
const un=()=>{let a=op('-')||op('+')?['n',t[i++][5],un()]:prim();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp()}
function wb(text){
const cells=new Map(),od=[];
for(const l of text.split('\n'))if(l){const[ref,s]=l.split('\t'),[c,r]=at(ref),x={c,r};if(s[0]==='='){x.a=parse(s.slice(1));od.push(ref)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(r*32+c,x)}
const fs=[...cells.values()].filter(x=>x.a),dep=new Map(),circ=new Set();
for(const f of fs){const g=[];const w=n=>{if(Array.isArray(n)){if(n[0]==='g')g.push(n);else n.forEach(w)}};w(f.a);const o=new Set();for(const[,q,s]of g){if(s){const x=cells.get(q[1]*32+q[0]);x&&x.a&&o.add(x)}else for(const x of fs)if(x.c>=q[0]&&x.c<=q[2]&&x.r>=q[1]&&x.r<=q[3])o.add(x)}dep.set(f,[...o])}
for(const f of fs){const n=new Set([f]),s=[...dep.get(f)];let w;while(w=s.pop())if(w===f){circ.add(f);break}else if(!n.has(w)){n.add(w);s.push(...dep.get(w))}}
const isE=v=>v?.e!==undefined,fin=x=>isFinite(x)?x:U;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v==='number'?v:typeof v==='string'?(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:V:v===null?0:isE(v)?v:+v;
const S=v=>typeof v==='number'?v===0?'0':''+ +v.toPrecision(15):typeof v==='string'?v:v===null?'':isE(v)?v:v?'TRUE':'FALSE';
const B=v=>typeof v==='string'?(u=v.toUpperCase())==='TRUE'?true:u==='FALSE'?false:V:typeof v==='number'?v!==0:v===null?false:isE(v)?v:v;
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const ord=(a,b)=>{const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;if(a===null)a=z(b);if(b===null)b=z(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n[1]:null;
const all=(q,w)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=(w?q[0]:q[2]);c++)o.push(get(c,r));return o};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0?o===0:t===1?o<=0:o>=0){if(t===0)return k;f=k}else if(t)break}return f};
const A=(a,i)=>{const v=N(ev(a[i]));return isE(v)?v:Math.trunc(v)};
const ck=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):V;
const ag=(a,f)=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of all(q)){if(isE(v))return v;if(typeof v==='number')o.push(v)}}else{const v=N(ev(n));if(isE(v))return v;o.push(v)}}return f(o)};
const side=(a,l)=>{const t=S(ev(a[0]));if(isE(t))return t;const n=a.length===2?A(a,1):1;return isE(n)?n:n<0?V:l?t.slice(0,n):n?t.slice(-n):''};
const part=(a,k)=>{let n=N(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const G={
SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of all(q))if(typeof v==='number')n++}else{const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean'||typeof v==='string'&&NR.test(v))n++}}return n},
IF:ck(a=>{const c=B(ev(a[0]));return isE(c)?c:c?ev(a[1]):a.length===3?ev(a[2]):false},2,3),
VLOOKUP:ck(a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return Q;const q=rc(a[1]);if(!q)return V;const c=A(a,2),p=a.length===4?B(ev(a[3])):true;if(isE(c)||isE(p))return isE(c)?c:p;if(c<1||c>q[2]-q[0]+1)return c<1?V:F;const k=look(v,all(q,1),p?1:0);return k<0?Q:get(q[0]+c-1,q[1]+k)},3,4),
INDEX:ck(a=>{const q=rc(a[0]);if(!q)return V;let r=A(a,1),c=a.length===3?A(a,2):1;if(isE(r)||isE(c))return isE(r)?r:c;if(a.length<3&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?V:F;return get(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:ck(a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return Q;const q=rc(a[1]);if(!q)return V;let t=a.length===3?A(a,2):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return Q;const k=look(v,all(q),t);return k<0?Q:k+1},2,3),
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?all(q):[ev(n)]){const t=S(v);if(isE(t))return t;s+=t}}return s},
LEFT:ck(a=>side(a,1),1,2),RIGHT:ck(a=>side(a,0),1,2),
LEN:ck(a=>{const t=S(ev(a[0]));return isE(t)?t:t.length},1,1),
DATE:ck(a=>{const p=a.map((_,i)=>A(a,i));for(const x of p)if(isE(x))return x;const[y,mo,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,mo-1,d)-EP)/864e5;return s<61||s>2958465?U:s},3,3),
YEAR:ck(a=>part(a,0),1,1),MONTH:ck(a=>part(a,1),1,1),DAY:ck(a=>part(a,2),1,1)};
function ev(n){const[k,o,a,b]=n;if(k==='l')return o;if(k==='g')return a?get(o[0],o[1]):V;if(k==='n'){const v=ev(a);const x=N(v);return o==='+'?v:isE(x)?x:-x||0}if(k==='p'){const x=N(ev(o));return isE(x)?x:x/100}if(k==='f'){const f=G[o];return f?f(a):H}return bin(o,ev(a),ev(b))}
const K={'=':o=>!o,'<>':o=>!!o,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};
function bin(o,a,b){if(o==='&'){const s=S(a),t=S(b);return isE(s)?s:isE(t)?t:s+t}if(K[o])return isE(a)?a:isE(b)?b:K[o](ord(a,b));const x=N(a),y=N(b),p=x**y,P={'+':x+y,'-':x-y,'*':x*y};return isE(x)?x:isE(y)?y:P[o]!==undefined?fin(P[o]):o==='/'?(y?fin(x/y):D):x===0?(y===0?U:y<0?D:0):p!=p?U:fin(p)}
const get=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(x.a){if(circ.has(x))return C;if(x.v===undefined)x.v=ev(x.a)??0}return x.v};
const fmt=v=>isE(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?v?'TRUE':'FALSE':''+(v||0);
return od.map(r=>r+'\t'+fmt(get(...at(r)))+'\n').join('')}
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
