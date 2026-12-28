// uso: node pota.js repo file.js [--apply] : codice mai usato e senza effetti; corregge src/ quando la riga viene da li'
// eslint si installa da solo con tools/undef.sh in /home/claude/lint (o LINT)
const L=(process.env.LINT||'/home/claude/lint')+'/node_modules/',fs=require('fs'),path=require('path'),espree=require(L+'espree'),es=require(L+'eslint-scope');
const [,,repo,file,ap]=process.argv,KEEP=new Set((process.env.KEEP||'').split(',').filter(Boolean));
let code=fs.readFileSync(path.join(repo,file),'utf8');const ast=espree.parse(code,{ecmaVersion:2022,range:true,loc:true});
(function up(n,p){if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(x=>up(x,p));return}if(n.type){n.parent=p;for(const k in n)if(k!=='parent'&&k!=='range'&&k!=='loc')up(n[k],n)}})(ast,null);
const sm=es.analyze(ast,{ecmaVersion:2022,sourceType:'script',nodejsScope:false,optimistic:true});
const PURE=new Set(['fhTools','Math','clamp','lerp','sat','hex','sin','cos','abs','max','min','floor','round','hypot','atan2','pow','sqrt','acos']);
function pure(n){if(!n)return true;switch(n.type){case'Literal':case'Identifier':case'ArrowFunctionExpression':case'FunctionExpression':case'ThisExpression':case'TemplateElement':return true;
 case'TemplateLiteral':return n.expressions.every(pure);case'MemberExpression':return pure(n.object)&&(!n.computed||pure(n.property));case'UnaryExpression':return n.operator!=='delete'&&pure(n.argument);
 case'BinaryExpression':case'LogicalExpression':return pure(n.left)&&pure(n.right);case'ConditionalExpression':return pure(n.test)&&pure(n.consequent)&&pure(n.alternate);
 case'ArrayExpression':return n.elements.every(e=>!e||e.type!=='SpreadElement'&&pure(e));case'ObjectExpression':return n.properties.every(p=>p.type==='Property'&&pure(p.value)&&(!p.computed||pure(p.key)));
 case'NewExpression':return /^(Map|Set|WeakMap|Float32Array)$/.test(n.callee.name||'')&&n.arguments.every(pure)||n.callee.type==='MemberExpression'&&n.callee.object.name==='THREE'&&/^(Vector[234]|Color|Matrix4|Quaternion|Object3D|Euler|Box3|Group)$/.test(n.callee.property.name)&&n.arguments.every(pure);
 case'CallExpression':{const c=n.callee,nm=c.type==='Identifier'?c.name:c.type==='MemberExpression'&&c.object.name==='Math'?c.property.name:'';return nm!=='random'&&PURE.has(nm)&&n.arguments.every(pure)}}return false}
const cand=[];for(const s of sm.scopes)for(const v of s.variables){if(!v.defs.length||KEEP.has(v.name)||v.name==='arguments')continue;const d=v.defs[0];if(v.defs.length>1||d.type==='Parameter'||d.type==='CatchClause')continue;
 const used=v.references.some(r=>r.isRead()&&!(function(){/* dentro se stessa */let n=r.identifier;while(n){if(n===d.node&&d.type==='FunctionName')return true;n=n.parent}return false})()),wr=v.references.filter(r=>r.isWrite()&&!r.init);if(used||wr.length)continue;
 if(s.type==='global'&&s.block.type==='Program'&&d.type!=='FunctionName'&&!d.node)continue;cand.push([v,d])}
const E=[],SK=[];const rm=(a,b,t)=>E.push([a,b,t||'']);const declGone=new Map();
for(const [v,d] of cand){const n=d.node,why=[];
 if(d.type==='FunctionName'&&n.type==='FunctionDeclaration'){rm(n.range[0],n.range[1]);console.log('FN  ',v.name,'@'+n.loc.start.line,n.range[1]-n.range[0]);continue}
 if(d.type!=='Variable'||n.type!=='VariableDeclarator'){SK.push(v.name+'@'+(n.loc?n.loc.start.line:'?')+' '+d.type);continue}
 const D=n.parent;if(/^For/.test(D.parent.type)&&D.parent.body!==D){SK.push(v.name+'@'+n.loc.start.line+' for');continue}
 if(n.id.type==='Identifier'){if(!pure(n.init)){SK.push(v.name+'@'+n.loc.start.line+' init: '+code.slice(...n.init.range).slice(0,70));continue}(declGone.get(D)||declGone.set(D,new Set()).get(D)).add(n);console.log('VAR ',v.name,'@'+n.loc.start.line,n.range[1]-n.range[0]);continue}
 if(n.id.type==='ObjectPattern'){const p=n.id.properties.find(p=>p.value===d.name);if(!p||n.id.properties.some(q=>q.type!=='Property')){SK.push(v.name+' pattern');continue}(n.gone||(n.gone=new Set())).add(p);console.log('PROP',v.name,'@'+n.loc.start.line);continue}
 SK.push(v.name+'@'+n.loc.start.line+' '+n.id.type)}
const seen=new Set();(function walk(n){if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(walk);return}if(!n.type||seen.has(n))return;seen.add(n);
 if(n.type==='VariableDeclarator'&&n.gone){const L=n.id.properties.filter(p=>!n.gone.has(p));if(L.length)rm(n.id.range[0],n.id.range[1],'{'+L.map(p=>code.slice(...p.range)).join(',')+'}');else if(pure(n.init)){const D=n.parent;(declGone.get(D)||declGone.set(D,new Set()).get(D)).add(n)}else SK.push('pattern vuoto @'+n.loc.start.line)}
 for(const k in n)if(k!=='parent'&&k!=='range'&&k!=='loc')walk(n[k])})(ast);
for(const [D,G] of declGone){const L=D.declarations,K=L.filter(x=>!G.has(x));if(!K.length){let b=D.range[1];rm(D.range[0],b);if(code[b-1]!==';'&&!/[\n}]/.test(code[b]||'\n'))SK.push('?;@'+D.loc.start.line);continue}
 for(let i=0;i<L.length;i++)if(G.has(L[i])){if(i<L.length-1)rm(L[i].range[0],L[i+1].range[0]);else{let j=i;while(j>0&&G.has(L[j-1]))j--;const kk=L.slice(0,i).filter(x=>!G.has(x)).pop();E.splice(0,E.length,...E.filter(e=>!(e[0]>=kk.range[1]&&e[1]<=L[i].range[1])));rm(kk.range[1],L[i].range[1])}}}
E.sort((a,b)=>a[0]-b[0]);const T=[];for(const e of E){const l=T[T.length-1];if(l&&e[0]<l[1]){if(e[1]>l[1])throw Error('sovrapposti '+code.slice(...e).slice(0,80));continue}T.push(e)}
console.log('SALTATI',SK.join('\n  '));console.log('tagli',T.length,'byte',T.reduce((s,e)=>s+e[1]-e[0]-e[2].length,0));
if(ap){/* raggruppa per righe */const ls=[0];for(let i=0;i<code.length;i++)if(code[i]==='\n')ls.push(i+1);const ln=o=>{let a=0,b=ls.length-1;while(a<b){const m=a+b+1>>1;ls[m]<=o?a=m:b=m-1}return a};const G=[];for(const e of T){const a=ln(e[0]),b=ln(Math.max(e[0],e[1]-1));const l=G[G.length-1];if(l&&a<=l.b){l.b=Math.max(l.b,b);l.e.push(e)}else G.push({a,b,e:[e]})}
 const F={};for(const f of fs.readdirSync(path.join(repo,'src')))if(f.endsWith('.js'))F['src/'+f]=fs.readFileSync(path.join(repo,'src',f),'utf8');F[file]=code;const ch=new Set();let ko=0;
 for(const g of G){const s=ls[g.a],t=g.b+1<ls.length?ls[g.b+1]:code.length,old=code.slice(s,t);let nw='',p=s;for(const e of g.e){nw+=code.slice(p,e[0])+e[2];p=e[1]}nw+=code.slice(p,t);nw=nw.split('\n').filter((l,i,a)=>l.trim()&&l.trim()!==';'||i===a.length-1).join('\n');
  const H=Object.keys(F).filter(k=>k!==file&&F[k].includes(old));if(H.length>1){console.log('AMBIGUO',H,old.slice(0,60));ko++;continue}const h=H[0]||file;if(F[h].split(old).length!==2){console.log('NON UNICO',h,old.slice(0,80));ko++;continue}F[h]=F[h].replace(old,()=>nw);ch.add(h)}
 for(const h of ch)fs.writeFileSync(path.join(repo,h),F[h]);console.log('scritti',[...ch].join(' '),'non applicati',ko)}
