// eventi sonori chiesti dal gioco: controlla che audio.js li abbia tutti e li elenca con i valori fissi usati. node tools/eventi_audio.js [-v]
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'..'),V=process.argv.includes('-v');
const g=fs.readFileSync(R+'/game.js','utf8'),w={};w.window=w;w.performance={now:()=>0};vm.runInNewContext(fs.readFileSync(R+'/audio.js','utf8'),w);
const M={},bad=[];
for(const m of g.matchAll(/\bSND\.([A-Za-z_$][\w$]*)(?:\.([A-Za-z_$][\w$]*))?(\([^;]{0,90})?/g)){const k=m[1]==='evo'&&m[2]?'evo.'+m[2]:m[1];(M[k]=M[k]||{n:0,v:{}}).n++;for(const q of (m[3]||'').split(/[,)]/)[0].matchAll(/'([\w]+)'/g))M[k].v[q[1]]=1}
for(const k in M){const f=k.startsWith('evo.')?w.SND.evo[k.slice(4)]:w.SND[k];if(f===undefined)bad.push(k)}
if(V)for(const k of Object.keys(M).sort())console.log(k+' ×'+M[k].n+(Object.keys(M[k].v).length?': '+Object.keys(M[k].v).join(' '):''));
console.log(bad.length?'MANCANO in audio.js: '+bad.join(' '):'eventi audio completi: '+Object.keys(M).length);process.exit(bad.length?1:0);
