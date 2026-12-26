/* Elenca i testi inglesi del gioco che non hanno ancora la versione spagnola in src/es.json.
   Uso: node tools/lang/mancano.js   (serve acorn: `npm i` in /home/claude/tools). Zarko si controlla con __cg.langCheck(); i $t con testo variabile vogliono il terzo argomento. */
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..');let acorn;for(const p of['acorn','/home/claude/tools/node_modules/acorn','/home/claude/work/lint/node_modules/acorn'])try{acorn=require(p);break}catch(e){}
if(!acorn){console.log('acorn non installato: npm i in /home/claude/tools');process.exit(0)}
const s=fs.readFileSync(R+'/game.js','utf8'),D=JSON.parse(fs.readFileSync(R+'/src/es.json','utf8')),M=new Map(),L=n=>n&&n.type==='Literal'&&typeof n.value==='string'?n.value:null;
const miss=(v,l)=>{if(v&&v.trim()&&!(v in D)&&/[A-Za-z]{2}/.test(v))M.set(v,l)};
const line=n=>n.loc.start.line,src=n=>s.slice(n.start,n.end);
const kids=(n,f)=>{for(const k in n){if(k==='loc')continue;const v=n[k];Array.isArray(v)?v.forEach(x=>x&&x.type&&f(x)):v&&typeof v.type==='string'&&f(v)}};
function lg(n){if(n.type==='ObjectExpression')return n.properties.forEach(p=>lg(p.value));const v=L(n);if(v!=null)miss(v,line(n));else kids(n,lg)}
(function w(n){if(!n)return;
 if(n.type==='VariableDeclarator'&&n.id.name==='LGEN')return lg(n.init);
 if(n.type==='AssignmentExpression'&&src(n.left)==='LGEN.ZK'||n.type==='VariableDeclarator'&&n.id.name==='ZK')return;
 if(n.type==='VariableDeclarator'&&/_EN$/.test(n.id.name||'')&&n.init)lg(n.init);
 if(n.type==='CallExpression'&&(n.callee.name==='$t'||n.callee.name==='$t0')&&n.arguments.length===2){const e=n.arguments[1];if(e.type==='TemplateLiteral'&&e.expressions.length)M.set('MANCA IL TERZO ARGOMENTO: '+src(e).slice(0,90),line(n));else(function q(x){miss(L(x),line(n));kids(x,q)})(e)}
 /* coppie [it,en] (o quattro campi) dei dati roguelite: nome, descrizione, frase, titolo... */
 if(n.type==='Property'&&['n','d','q','df','t','tn','td','h'].includes(n.key.name)&&n.value.type==='ArrayExpression'&&n.value.elements.length===2)miss(L(n.value.elements[1]),line(n));
 if(n.type==='ArrayExpression'&&n.elements.length===4&&n.elements.every(e=>L(e)!=null)&&/ /.test(L(n.elements[3]))&&L(n.elements[3]).length>30&&L(n.elements[1]).length<30){miss(L(n.elements[1]),line(n));miss(L(n.elements[3]),line(n))}
 kids(n,w)})(acorn.parse(s,{ecmaVersion:2022,locations:true}));
const h=fs.readFileSync(R+'/index.html','utf8'),de=x=>x.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,'\u00a0').replace(/&amp;/g,'&');
for(const m of h.matchAll(/data-en(?:h|-aria)?="([^"]*)"/g))miss(de(m[1]),'index.html');
for(const[k,l]of M)console.log(l+' | '+k);console.log(M.size?M.size+' testi senza spagnolo':'spagnolo completo');
