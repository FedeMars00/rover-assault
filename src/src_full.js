//@@DATA
/* CORSA UNICA (7.0.0, richiesta utente: come The Binding of Isaac). Si parte da un pianeta sbloccato e, battuto il boss, si vola al pianeta dopo SENZA tornare
   all'hangar: restano arma, oggetti, essenze e vita massima. L'hangar serve solo per la pausa (corsa sospesa). I nuclei arrivano a corsa finita.
   run.p0 = pianeta di partenza, run.leg = pianeti gia' finiti in questa corsa. Chi arriva da lontano trova nemici molto piu' forti: FRH vita, FRD danno per run.leg,
   misurati col bot (tools/rev/lunga.py) */
const FRH=[1,1.25,2.1,3.2,4.4],FRD=[1,1.15,1.75,2.3,2.7],FRP=[[1,.97],[1.32,1.14],[1.46,1.18],[1.62,1.25],[1.58,1.03]];/* base di vita e danno per pianeta */
//@@CODE
/* ================= CORSA UNICA ================= */
const frLeg=()=>run&&run.leg||0;
/* difficolta' di chi arriva da un altro pianeta: gia' dalla prima tappa come alla fine di un pianeta giocato da solo, poi sale con i pianeti alle spalle */
function frDiff(m){const l=Math.min(4,frLeg()),P=SV.planet,k=cycle/4;D.hp=FRP[P][0]*RGHC[4]*(.72+.28*k)*FRH[l]*m.hp;/* il danno degli oggetti segue la vita dei nemici (rgU), qui solo in parte: altrimenti gli oggetti annullano la difficolta' */D.u=D.hp/Math.pow(FRH[l],.55);D.dmg=FRP[P][1]*RGDC[4]*(.84+.16*k)*FRD[l]*m.dmg}
const frNext=()=>{const n=SV.planet+1;return n<PLANETS.length&&n<SV.planets?n:-1};
/* cio' che NON passa al pianeta dopo: tutto quello che descrive la strada appena fatta */
const FROFF=['sg','sN','pl','si','sx','nk','st1','ht','hq','hs','nh','pt','cs','sa','rl','lastEv','cd','bnT','bn','clean','asc','boss','cz','ofr','of','md','zs'];
/* boss battuto: la corsa continua. Il punto di ripresa e' gia' sul pianeta nuovo: si puo' chiudere il gioco durante il volo */
function frGo(nx){const pl=SV.planet;SV.bp=SV.bp||{};SV.bp[pl]=100;SV.best[pl]=Math.max(SV.best[pl]||0,cycle+1);if(SV.fl)delete SV.fl[pl];delete SV.kw;delete SV.nl;
 for(const k of FROFF)delete run[k];run.it=run.it||[];run.leg=frLeg()+1;hp=maxHP();SV.keys={};
 const c0=cycle;SV.planet=nx;cycle=0;ptNew();runCk(0);SV.planet=pl;cycle=c0;
 state='over';touching=false;ui('stCard').hidden=true;show(null);ui('hud').hidden=true;depWarm();setTimeout(()=>{if(state==='over'){SND.unlock();depGo(nx)}},60)}
/* pianeti attraversati, per la schermata di fine corsa */
function frRow(r,pl,c,win){const a=r.p0==null?pl:r.p0;if(a===pl&&!win)return '';return `<div class="ogP">${PLANETS.slice(a,pl+1).map((p,i)=>`<span class="${a+i<pl||win?'f':''}" style="--c:${hex(p.orb)}"><i></i>${p.name}</span>`).join('')}</div>`}
/* ---------- a corsa finita si torna all'hangar, che propone subito cosa aprire coi nuclei (richiesta utente) ---------- */
const FRB={on:0};
function frHome(){if(state!=='menu')return;const nr=FRB.nr||[];if(!rkCan()&&!nr.length){FRB.on=0;return}FRB.on=1;frDraw(1)}
function frDraw(go){const L=rkLocked().filter(k=>RKU[k]<=SV.nu),nr=FRB.nr||[];/* al massimo tre: la piu' cara alla portata, poi quelle in mezzo */const P=L.length<=3?L.slice().reverse():[L[L.length-1],L[L.length>>1],L[0]];
 const pane=ui('arD').querySelector('.pn');pane.style.setProperty('--c','#ff8ac8');arDid='buy';
 ui('arT').innerHTML=`<div class="arH"><span class="bxTag">${$t('RIENTRO ALL’HANGAR','BACK AT THE HANGAR','DE VUELTA EN EL HANGAR')}</span><h3>${P.length?$t(`Hai ${NF(SV.nu)} nuclei`,`You have ${NF(SV.nu)} cores`,`Tienes ${NF(SV.nu)} núcleos`):$t('Rover nuovo','New rover','Rover nuevo')}</h3></div>`+
  nr.map(id=>`<div class="wr px" style="--ic:${hex(ARMORS[id].glow)}"><span class="ic">${rkSw(id)}</span><div><b>${ARMORS[id].name}</b><small>${rgT(RV[id].st)}</small></div><button class="ubt rvU${SV.worn===id?' ok':''}" data-r="${id}">${SV.worn===id?'✓':$t('USA','USE')}</button></div>`).join('')+
  (P.length?`<p class="mhint">${$t('Quello che apri può capitarti in ogni corsa.','Whatever you unlock can show up in any run.','Lo que desbloquees puede salirte en cualquier partida.')}</p>`+P.map(k=>{const o=rkInfo(k);return `<div class="wr px" style="--ic:${hex(o.col)}"><span class="ic">${o.ic}</span><div><b>${o.n}</b><small>${o.d}</small></div><button class="ubt" data-u="${k}" aria-label="${$t('Sblocca','Unlock')} ${o.n}, ${RKU[k]} ${$t('nuclei','cores')}"><i class="nu"></i>${RKU[k]}</button></div>`}).join(''):'')+
  `<button class="btn go" id="frP">${$t('GIOCA','PLAY')} ▶</button>`;
 ui('arD').hidden=false;if(go){retrig(pane,'in');pane.scrollTop=0;SND.home('dossier')}}
ui('arT').addEventListener('click',e=>{if(!FRB.on)return;const b=e.target.closest('.ubt');if(b){audio();if(b.dataset.r){rkWear(b.dataset.r);renderMenu();frDraw();return}if(rkBuy(b.dataset.u,b))frDraw();return}
 if(e.target.closest('#frP')){arClose();hubPlay()}});
