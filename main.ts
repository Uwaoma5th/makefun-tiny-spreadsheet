import{mkdirSync as j,readdirSync as h,readFileSync as g,writeFileSync as f}from'node:fs';
const EC={V:'#VALUE!',D:'#DIV/0!',N:'#NUM!',R:'#REF!',A:'#N/A',C:'#CIRC!',M:'#NAME?'};
const AC={IF:'23',DATE:'33',YEAR:'11',MONTH:'11',DAY:'11',LEN:'11',LEFT:'12',RIGHT:'12',VLOOKUP:'34',INDEX:'23',MATCH:'23',CONCAT:'1',COUNT:'1',SUM:'1',AVERAGE:'1',MIN:'1',MAX:'1'};
const E=e=>{throw{e:EC[e]}};
const I=v=>v&&typeof v=='object';
function N(v){if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;if(v===null)return 0;let s=v.trim();if(!/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?%?$/.test(s))E('V');return Number(s.replace('%',''))/(s.endsWith('%')?100:1)}
function T(v){return typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+Number(v.toPrecision(15))}
function B(v){if(typeof v!='string')return!!v;let s=v.trim();return/^true$/i.test(s)?true:/^false$/i.test(s)?false:E('V')}
function K(s){let t=[];for(let m of s.matchAll(/"((?:[^"]|"")*)"|(\d+\.?\d*)|(\$?[A-Za-z]\$?\d+)|([A-Za-z]\w*)|(<=|>=|<>|[<>=&+*/^%(),:-])/g)){if(m[1]!=null)t.push(['s',m[1].replace(/""/g,'"')]);else if(m[2]!=null)t.push(['n',+m[2]]);else if(m[3]!=null){let w=m[3].replace(/\$/g,'').toUpperCase();t.push(['r',+w.slice(1)-1,w.charCodeAt(0)-65])}else if(m[4]!=null)t.push(['w',m[4]]);else t.push(['o',m[5]])}return t}
function P(s){let T=K(s),p=0;const k=()=>T[p],x=()=>T[p++];
function pr(){let t=x();if(!t)return['N'];if(t[0]=='n'||t[0]=='s')return t;if(t[0]=='r'){if(k()&&k()[0]=='o'&&k()[1]==':'){x();let q=x();return['R',t[1],t[2],q[1],q[2]]}return t}if(t[0]=='o'&&t[1]=='('){let e=lv(0);x();return e}if(t[0]=='w'){let w=t[1].toUpperCase();if(k()&&k()[0]=='o'&&k()[1]=='('){x();let a=[];while(!(k()&&k()[0]=='o'&&k()[1]==')')){a.push(lv(0));if(k()&&k()[1]==',')x();else break}x();return['f',w,a]}if(w=='TRUE'||w=='FALSE')return['b',w=='TRUE']}return['N']}
function un(){let t=k();if(t&&t[0]=='o'&&'+-'.includes(t[1])){x();return['u',t[1],un()]}let e=pr();while(k()&&k()[0]=='o'&&k()[1]=='%'){x();e=['%',e]}return e}
function pw(){let e=un();while(k()&&k()[0]=='o'&&k()[1]=='^'){x();e=['^',e,un()]}return e}
function lv(i){let e=i<4?lv(i+1):pw();if(i<4)while(k()&&k()[0]=='o'&&[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/']][i].includes(k()[1])){let o=x()[1];e=i?[o,e,lv(i+1)]:['c',o,e,lv(i+1)]}return e}
return lv(0)}
const{MAKEFUN_INPUT_DIR:IN='/input',MAKEFUN_OUTPUT_DIR:OUT='/output'}=process.env;
const E0=Date.UTC(1899,11,31);
function C(n){let a=[];if(n[0]=='r')a.push([n[1],n[2]]);else for(let r=n[1];r<=n[3];r++)for(let c=n[2];c<=n[4];c++)a.push([r,c]);return a}
function V(a,b){let f=x=>x===null?null:{number:0,string:'',boolean:false}[typeof x];if(a===null)a=f(b);if(b===null)b=f(a);if(a===null)return 0;let R=x=>({number:0,string:1,boolean:2})[typeof x],o=R(a),p=R(b);if(o!=p)return o<p?-1:1;if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function L(v,c,t){let b=-1;for(let i=0;i<c.length;i++){let x=c[i];if(x===null||I(x)||typeof x!=typeof v)continue;let d=V(x,v);if(t==0){if(d==0)return i}else{if(d*t>0)break;b=i}}return b}
function Q(v){return Math.trunc(N(v))}
function S(y,m,d){let q=new Date(Date.UTC(y,m-1,1));q.setUTCDate(d);let s=(q-E0)/864e5;return s>=60?s+1:s}
function D(s){return new Date(E0+(s-1)*864e5).toISOString().slice(0,10).split('-').map(Number)}
let W,F,A,M,J;
function Y(r,c){let k=r*26+c;if(k in M)return M[k];let t=W[k],v;if(!t)v=null;else if(t[0]=='='){if(J.has(k))return M[k]={e:EC.C};J.add(k);try{v=u(A[k])}catch(e){v=e}J.delete(k)}else v=t[0]=="'"?t.slice(1):t=='TRUE'?true:t=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;return M[k]=v}
function Z(r,c){let v=Y(r,c);if(I(v))throw v;return v}
function u(n){switch(n[0]){
case'n':case's':case'b':return n[1];
case'N':E('M');
case'r':return Z(n[1],n[2]);
case'R':E('V');
case'u':return n[1]=='+'?u(n[2]):-N(u(n[2]));
case'%':return N(u(n[1]))/100;
case'+':case'-':case'*':case'/':case'^':{let a=N(u(n[1])),b=N(u(n[2]));let r=n[0]=='+'?a+b:n[0]=='-'?a-b:n[0]=='*'?a*b:n[0]=='/'?(b==0?E('D'):a/b):a==0&&b==0?E('N'):a==0&&b<0?E('D'):a**b;return isFinite(r)?r:E('N')}
case'&':return T(u(n[1]))+T(u(n[2]));
case'c':{let x=V(u(n[2]),u(n[3]));return{'=':x==0,'<>':x!=0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[n[1]]}
case'f':return ca(n[1],n[2])}
E('V')}
function ca(f,a){
let g=AC[f];if(!g)E('M');if(a.length<g[0]||g[1]&&a.length>g[1])E('V');
if(f=='IF'){let c=B(u(a[0]));return c?u(a[1]):a.length==3?u(a[2]):false}
if(f=='DATE'){let y=Q(u(a[0])),m=Q(u(a[1])),d=Q(u(a[2]));if(y<1900||y>9999)E('N');let s=S(y,m,d);return s<61||s>2958465?E('N'):s}
if(f=='YEAR'||f=='MONTH'||f=='DAY'){let x=Q(u(a[0]));if(x<61||x>2958465)E('N');let[Y,Mo,Da]=D(x);return f=='YEAR'?Y:f=='MONTH'?Mo:Da}
if(f=='LEN'){return T(u(a[0])).length}
if(f=='LEFT'||f=='RIGHT'){let t=T(u(a[0])),n=a.length==2?Q(u(a[1])):1;if(n<0)E('V');return f=='LEFT'?t.slice(0,n):t.slice(-n)}
if(f=='VLOOKUP'){let v=u(a[0]);if(v===null)E('A');if(a[1][0]!='r'&&a[1][0]!='R')E('V');let cs=C(a[1]),c0=cs[0][1],w=cs.at(-1)[1]-c0+1,col=Q(u(a[2]));let ap=true;if(a.length==4)ap=B(u(a[3]));if(col<1)E('V');if(col>w)E('R');let rows=[...new Set(cs.map(x=>x[0]))],i=L(v,rows.map(r=>Y(r,c0)),ap?1:0);if(i<0)E('A');return Z(rows[i],c0+col-1)}
if(f=='INDEX'){if(a[0][0]!='r'&&a[0][0]!='R')E('V');let cs=C(a[0]),r0=cs[0][0],c0=cs[0][1],H=cs.at(-1)[0]-r0+1,W=cs.at(-1)[1]-c0+1,row=Q(u(a[1])),col=a.length==3?Q(u(a[2])):1;if(a.length==2&&H==1&&W>1){col=row;row=1}if(row<1||col<1)E('V');if(row>H||col>W)E('R');return Z(r0+row-1,c0+col-1)}
if(f=='MATCH'){let v=u(a[0]);if(v===null)E('A');if(a[1][0]!='r'&&a[1][0]!='R')E('V');let cs=C(a[1]);if(cs.at(-1)[0]>cs[0][0]&&cs.at(-1)[1]>cs[0][1])E('A');let t=a.length==3?Math.sign(Q(u(a[2]))):1,i=L(v,cs.map(([r,c])=>Y(r,c)),t);if(i<0)E('A');return i+1}
if(f=='CONCAT'){let o='';for(let x of a){let vs=x[0]=='r'||x[0]=='R'?C(x).map(([r,c])=>Y(r,c)):[u(x)];for(let v of vs){if(I(v))throw v;o+=T(v)}}return o}
if(f=='COUNT'){let n=0;for(let x of a){if(x[0]=='r'||x[0]=='R'){for(let v of C(x).map(([r,c])=>Y(r,c)))if(!I(v)&&typeof v=='number')n++}else{let v;try{v=u(x)}catch(e){continue}if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){try{N(v);n++}catch(e){}}}}return n}
let s=0,n=[];for(let x of a){let isR=x[0]=='r'||x[0]=='R',vs=isR?C(x).map(([r,c])=>Y(r,c)):[u(x)];for(let v of vs){if(I(v))throw v;if(isR){if(typeof v=='number')n.push(v)}else n.push(N(v))}}
for(let y of n)s+=y;return f=='SUM'?(isFinite(s)?s:E('N')):f=='AVERAGE'?(n.length?s/n.length:E('D')):f=='MIN'?(n.length?Math.min(...n):0):n.length?Math.max(...n):0}
for(let id of h(IN)){
W={};F={};A={};M={};J=new Set();
for(let ln of g(IN+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let[i,c]=ln.split('\t');W[(+i.slice(1)-1)*26+i.charCodeAt(0)-65]=c}
for(let k in W)if(W[k][0]=='='){F[k]=1;A[k]=P(W[k].slice(1))}
let o='';for(let k in F){let fr=(k/26)|0,fc=k%26,v=Y(fr,fc);o+=String.fromCharCode(65+fc)+(fr+1)+'\t'+(I(v)?v.e:v==null?0:typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':v+'')+'\n'}
j(OUT+'/'+id,{recursive:true});f(OUT+'/'+id+'/values.txt',o)}
