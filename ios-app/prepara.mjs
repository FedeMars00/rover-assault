/* Copia il gioco dalla radice del repo in www/ (cartella non versionata) e allinea la versione dell'app a VERSION di game.js.
   Si lancia da solo con `npm run sync`. */
import fs from 'node:fs';
import path from 'node:path';
const D=import.meta.dirname,R=path.join(D,'..'),W=path.join(D,'www');
const game=fs.readFileSync(path.join(R,'game.js'),'utf8');
const flag=[...game.matchAll(/^const (DEV_\w+)=([^;]+);/gm)].filter(m=>!['false','0'].includes(m[2].trim()));
if(flag.length){console.error('Flag di sviluppo accesi: '+flag.map(m=>m[1]).join(', '));process.exit(1)}
const ver=game.match(/^const VERSION='(\d+\.\d+\.\d+)/m)[1];
fs.rmSync(W,{recursive:true,force:true});fs.mkdirSync(W);
for(const f of['game.js','es.js','audio.js','fonts.css','fonts-OFL.txt','three.min.js','manifest.json','icon-192.png','icon-512.png','icone.png','apple-touch-icon.png'])fs.copyFileSync(path.join(R,f),path.join(W,f));
fs.cpSync(path.join(R,'suoni'),path.join(W,'suoni'),{recursive:true});
/* le meta per le anteprime dei link servono solo al sito */
let h=fs.readFileSync(path.join(R,'index.html'),'utf8').replace(/^<meta (?:property="og:|name="(?:twitter:|claude:)).*\n/gm,'');
const ext=(h.match(/(?:src|href)="https?:[^"]*"/g)||[]).filter(x=>x!=='href="https://portfoliofedericomarsili.com"');/* unico link ammesso: il portfolio, si apre nel browser */if(ext.length){console.error('Risorse esterne in index.html: '+ext.join(' '));process.exit(1)}
fs.writeFileSync(path.join(W,'index.html'),h);
const P=path.join(D,'ios/App/App.xcodeproj/project.pbxproj');
if(fs.existsSync(P))fs.writeFileSync(P,fs.readFileSync(P,'utf8').replace(/MARKETING_VERSION = [^;]+;/g,`MARKETING_VERSION = ${ver};`));
console.log('www pronta, versione '+ver);
