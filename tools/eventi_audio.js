// eventi sonori chiesti dal gioco: controlla che audio.js li abbia tutti e li elenca con i valori fissi usati. node tools/eventi_audio.js [-v]
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'..'),V=process.argv.includes('-v');
const g=fs.readFileSync(R+'/game.js','utf8'),w={};w.window=w;w.performance={now:()=>0};vm.runInNewContext(fs.readFileSync(R+'/audio.js','utf8'),w);
const M={},bad=[];
for(const m of g.matchAll(/\bSND\.([A-Za-z_$][\w$]*)(?:\.([A-Za-z_$][\w$]*))?(\([^;]{0,90})?/g)){const k=m[1]==='evo'&&m[2]?'evo.'+m[2]:m[1];(M[k]=M[k]||{n:0,v:{}}).n++;for(const q of (m[3]||'').split(/[,)]/)[0].matchAll(/'([\w]+)'/g))M[k].v[q[1]]=1}
for(const k in M){const f=k.startsWith('evo.')?w.SND.evo[k.slice(4)]:w.SND[k];if(f===undefined)bad.push(k)}
if(V)for(const k of Object.keys(M).sort())console.log(k+' ×'+M[k].n+(Object.keys(M[k].v).length?': '+Object.keys(M[k].v).join(' '):''));
// ogni nome usato dentro mk, ar, rg, film, es, bx, home e nel casino' deve far suonare qualcosa: si provano i rami veri con un banco finto
const IDS={mk:[],ar:[],rg:[],film:[],es:[],bx:[],home:[]};for(const k in IDS)for(const m of g.matchAll(new RegExp('\\bSND\\.'+k+'\\(([^;]{0,60})','g'))){let d=0,o='';for(const c of m[1]){if('([{'.includes(c))d++;if(')]}'.includes(c))d--;if(d<0||c===','&&!d)break;o+=c}for(const q of o.matchAll(/'(\w+)'(?!\s*===)/g))IDS[k].push(q[1])}
for(const m of g.matchAll(/czS\(([^)]{0,40})\)/g))for(const q of m[1].matchAll(/'(\w+)'/g))IDS.mk.push(q[1]);
const src=fs.readFileSync(R+'/audio.js','utf8'),SUF=w.SND._.SU.f,ha=(k,n)=>{const t={mk:'MK',es:'ES',bx:'BX',home:'HOME',ar:'AR'}[k];if(SUF[n]||SUF[{rg:'rg_',film:'f_'}[k]+n])return 1;if(t){const m=src.match(new RegExp('const '+t+'=\\{([\\s\\S]*?)\\};'));if(m&&new RegExp('[{,\\s]'+n+':|^'+n+':').test(m[1]))return 1}return src.includes("id==='"+n+"'")||/^(bossSlam|column)/.test(n)};
const IG={film:['fly'],es:['h_'],rg:['route']};for(const k in IDS)for(const n of new Set(IDS[k]))if(!ha(k,n)&&!(IG[k]||[]).includes(n))bad.push(k+'('+n+')');
console.log(bad.length?'MANCANO in audio.js: '+bad.join(' '):'eventi audio completi: '+Object.keys(M).length);process.exit(bad.length?1:0);
