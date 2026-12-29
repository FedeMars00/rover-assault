/* Rover Assault · audio: SOLO INTERFACCIA, muta (7.12.0). Il motore sonoro va scritto da zero: leggere docs/audio.md.
   Il gioco chiama window.SND a ogni evento e SND.scene() a ogni fotogramma: qui le chiamate arrivano e non suonano.
   Per vedere quali eventi chiede il gioco: window.__sndLog=[] prima di giocare, poi leggere [nome, argomenti, millisecondi]. Controllo: node tools/eventi_audio.js */
(function(){
'use strict';
let ready=false;
const prefs={mv:1,sv:1},note=(k,a)=>{const L=window.__sndLog;if(L)L.push([k,Array.prototype.slice.call(a),Math.round(performance.now())])},
 ev=k=>function(){note(k,arguments)};
const S={
 get ready(){return ready},
 /* primo tocco: vero se l'audio puo' partire (viene richiamata a ogni tocco) */
 init(){ready=true;return true},
 /* volumi 0..1 di musica ed effetti; tutti e due a zero = audio sospeso */
 setPrefs(m,s){prefs.mv=+m;prefs.sv=+s},setEco(on){},suspend(){},
 /* ogni fotogramma */
 tick(dt){},scene(nome,info){},engine(velocita,su,acceso,laterale){},rocket(livello,aria){},thruster(livello){},charge(k){},spin(k){},flame(on){},forge(k){},
 evo:{}
};
/* eventi singoli */
for(const k of 'alarm ambience ar arena arenaClear armor ax blip boom bossPl bossPlate branch bx count crate danger deny die drone droneBack edie es eshot fall feed film filmStop firework gate heartbeat hit home hop hurt idle intro land lastStand lvup mercHappy mk over pause rage record rev rg rocketAt select servo shell shield shieldUp shipLand shipLift shopBell shot st tab thunder toast tread ui unlock walls wardUp warp wave whizz whoosh buy'.split(' '))S[k]=ev(k);
/* scena dell'evoluzione dell'arma */
for(const k of 'start scan lock clank charge beat boom part ghost pop glint milestone done'.split(' '))S.evo[k]=ev('evo.'+k);
window.SND=S;
})();
