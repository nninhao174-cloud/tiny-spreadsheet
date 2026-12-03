import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,D,R,M,G,U,K]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const er=v=>v?.e,fin=x=>{if(!isFinite(x))throw U;return x};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>{if(er(v))throw v;if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);if(!m)throw V;return m[2]=='%'?+m[1]/100:+m[1]};
const tt=(v,p)=>{if(er(v))throw v;return typeof v=='string'?v:v===null?'':v===true?'TRUE':v===false?'FALSE':''+(p?+v.toPrecision(15):v)};
const tb=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;v=v.toUpperCase();if(v=='TRUE')return true;if(v=='FALSE')return false;throw V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{a??=[0,'',false][rk(b)];b??=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
let T=[],i=0;
const isOp=v=>T[i]?.[5]==v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(T[i]?.[5]))a=[5,T[i++][5],a,n()];return a};
const prim=()=>{
 const t=T[i++];
 if(t[1]!=undefined)return[0,+t[1]];
 if(t[2]!=undefined)return[0,t[2].slice(1,-1).replaceAll('""','"')];
 if(t[3]!=undefined){const q=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),a=q[0],b=q[1]||a;return[1,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),q[1]&&1]}
 if(t[4]!=undefined){
  const w=t[4].toUpperCase();
  if(isOp('(')){i++;const a=[];while(!isOp(')'))a.push(cmp()),isOp(',')&&i++;i++;return[4,w,a]}
  return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[2];
 }
 const x=cmp();i++;return x;
};
const pc=()=>{let a=isOp('-')||isOp('+')?[3,T[i++][5],pc()]:prim();for(;isOp('%');i++)a=[3,'%',a];return a};
let cmp=pc;for(const o of['^','*/','+-','&','<=<>=>='])cmp=bin(cmp,o);
const parse=s=>{T=[...s.matchAll(TOK)];i=0;return cmp()};
const fv=v=>er(v)?v.e:typeof v=='string'?JSON.stringify(v):tt(v);
const wb=text=>{
 const at={},A=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const t=line.indexOf('\t'),s=line.slice(0,t),c=s.charCodeAt(0)-64,r=+s.slice(1),v=line.slice(t+1),f=v[0]=='=';
  const x={c,r,a:f?parse(v.slice(1)):null,v:f?void 0:v[0]=="'"?v.slice(1):{TRUE:true,FALSE:false}[v]??(/^-?\d+(\.\d+)?$/.test(v)?+v:v),ref:s};
  A.push(x);at[r*32+c]=x;
 }
 const F=A.filter(x=>x.a);
 for(const x of F){
  x.d=new Set();
  const w=n=>{
   if(n[0]==1){for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])x.d.add(g)}
   else if(n[0]==4)for(const a of n[2])w(a);
   else n[2]&&w(n[2]),n[3]&&w(n[3]);
  };
  w(x.a);
 }
 const ci=new Set(),rch=(x,t,s)=>{for(const d of x.d){if(d===t)return 1;if(!s.has(d)&&s.add(d)&&rch(d,t,s))return 1}return 0};
 for(const x of F)if(rch(x,x,new Set()))ci.add(x);
 const cv=(c,r)=>{
  const x=at[r*32+c];
  if(!x)return null;
  if(!x.a)return x.v;
  if(ci.has(x))return K;
  try{x.v??=ev(x.a)??0}catch(y){x.v=y}
  return x.v;
 };
 const rc=n=>n[0]==1?n:null;
 const cf=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(cv(c,r));return o};
 const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of cf(q)){if(er(v))throw v;if(typeof v=='number')o.push(v)}}else o.push(tn(ev(n)))}return o};
 const lk=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x==null||er(x)||rk(x)-rk(v))continue;const o=ord(x,v);if(o===0&&t===0)return k;if(t&&o*t>0)break;if(t)f=k}return f};
 const wh=v=>Math.trunc(v);
 const cn=(a,l,h)=>a.length>=l&&a.length<=h;
 const sd=(a,l)=>{if(!cn(a,1,2))throw V;const t=tt(ev(a[0]),1);const n=a[1]?wh(tn(ev(a[1]))):1;if(n<0)throw V;return l?t.slice(0,n):n?t.slice(-n):''};
 const pt=(a,k)=>{if(!cn(a,1,1))throw V;const n=wh(tn(ev(a[0])));if(n<61||n>2958465)throw U;const t=new Date(-2209161600000+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
 const bn=(o,a,b)=>{
  if(o=='&')return tt(a,1)+tt(b,1);
  if('+-*/^'.includes(o)){
   const x=tn(a),y=tn(b);
   if(o=='+')return fin(x+y);
   if(o=='-')return fin(x-y);
   if(o=='*')return fin(x*y);
   if(o=='/'){if(y===0)throw D;return fin(x/y)}
   if(x===0){if(y===0)throw U;if(y<0)throw D;return 0}
   const p=x**y;
   if(p!=p)throw U;
   return fin(p);
  }
  if(er(b))throw b;
  const c=ord(a,b);
  return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o];
 };
 const ev=n=>{
  switch(n[0]){
   case 0:return n[1];
   case 1:if(n[5])throw V;{const v=cv(n[1],n[2]);if(er(v))throw v;return v}
   case 2:throw M;
   case 3:{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return n[1]=='%'?x/100:-x||0}
   case 4:{const f=FN[n[1]];if(!f)throw M;const v=f(n[2]);if(er(v))throw v;return v}
   case 5:{let b;try{b=ev(n[3])}catch(y){b=y}return bn(n[1],ev(n[2]),b)}
  }
 };
 const S=(a,f)=>f(nm(a));
 const FN={
  SUM:a=>S(a,x=>fin(x.reduce((p,v)=>p+v,0))),
  AVERAGE:a=>S(a,x=>fin(x.reduce((p,v)=>p+v,0)/(x.length||(()=>{throw D})()))),
  MIN:a=>S(a,x=>x.length?Math.min(...x):0),
  MAX:a=>S(a,x=>x.length?Math.max(...x):0),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cf(q))typeof v=='number'&&n++;continue}let v;try{v=ev(x)}catch{}if(v!=null&&(typeof v!='string'||NT.test(v)))n++}return n},
  IF:a=>{if(!cn(a,2,3))throw V;return tb(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):false},
  VLOOKUP:a=>{if(!cn(a,3,4))throw V;const v=ev(a[0]);if(v==null)throw G;const q=rc(a[1]);if(!q)throw V;const c=wh(tn(ev(a[2])));const p=!a[3]||tb(ev(a[3]));if(c<1||c>q[3]-q[1]+1)throw c<1?V:R;const k=lk(v,cf([1,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)throw G;return cv(q[1]+c-1,q[2]+k)},
  INDEX:a=>{if(!cn(a,2,3))throw V;const q=rc(a[0]);if(!q)throw V;let r=wh(tn(ev(a[1]))),c=1;if(a[2])c=wh(tn(ev(a[2])));else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)throw V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw R;return cv(q[1]+c-1,q[2]+r-1)},
  MATCH:a=>{if(!cn(a,2,3))throw V;const v=ev(a[0]);if(v==null)throw G;const q=rc(a[1]);if(!q)throw V;let t=a[2]?Math.sign(wh(tn(ev(a[2])))):1;if(q[2]-q[4]&&q[1]-q[3])throw G;const k=lk(v,cf(q),t);if(k<0)throw G;return k+1},
  CONCAT:a=>a.reduce((s,x)=>{const q=rc(x);for(const v of q?cf(q):[ev(x)])s+=tt(v,1);return s},''),
  LEFT:a=>sd(a,1),
  RIGHT:a=>sd(a,0),
  LEN:a=>{if(!cn(a,1,1))throw V;return tt(ev(a[0]),1).length},
  DATE:a=>{if(!cn(a,3,3))throw V;const[y,m,d]=a.map(x=>wh(tn(ev(x))));if(y<1900||y>9999)throw U;const s=(Date.UTC(y,m-1,d)+2209161600000)/864e5;if(s<61||s>2958465)throw U;return s},
  YEAR:a=>pt(a,0),
  MONTH:a=>pt(a,1),
  DAY:a=>pt(a,2),
 };
 return F.map(x=>x.ref+'\t'+fv(cv(x.c,x.r))+'\n').join('');
};
for(const id of f.readdirSync(I))f.mkdirSync(O+'/'+id,{recursive:true}),f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
