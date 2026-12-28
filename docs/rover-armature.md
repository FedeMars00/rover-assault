# Rover e armature

Dettaglio di `CLAUDE.md` (regole e indice stanno li'). Le sezioni citate per nome possono stare in un altro file di `docs/`.

## Sospensioni, 7.1.0 (27 dicembre 2026, richiesta utente)
- `rigPods` in game.js: ogni cingolo sterza, si alza e si schiaccia per conto suo (`SU`, `p.yw`, `p.sp`), con stelo e molla ambra a istanze (`R.sus`). La scocca rolla verso l'esterno quando ci si sposta.
- **7.2.2 (richiesta ripetuta: si devono vedere di piu'):** cingoli davanti piu' larghi e avanti (`p.bx` .74 contro .61), cosi' da dietro se ne vedono quattro; ognuno prende buche per conto suo (`p.bt`); di lato la scocca parte prima e i cingoli la seguono, dietro in ritardo (`p.lx`/`p.lv`), poi dondolano; quello interno alla curva si stacca da terra. Solo grafica: lo scafo che prende i colpi (`RVX`) non cambia. Prova con la camera vera: `tools/rev/sterzo_gioco.py out.jpg rover pianeta`.

- **7.4.0 (richiesta utente: "troppo sballonzolante, lo voglio un po' ma non cosi' tanto"):** escursioni circa dimezzate (`p.lx` ±.1, `la` ±.22, rollio della scocca ±.15, buche piu' rare e basse) e molle quasi senza rimbalzo. Non rialzarle.

## I sei rover sono personaggi, 6.4.0 (27 dicembre 2026, richiesta utente: "come in Isaac"; PREVALE SU TUTTO CIO' CHE SEGUE)
- **Equilibrio dei rover (28 dicembre 2026).** I rover restano bilanciati nel complesso e offrono stili di gioco diversi. Quelli piu' difficili da usare possono dare un lieve vantaggio a chi ne padroneggia le meccaniche. Il vantaggio deve dipendere dall'abilita' del giocatore.
- Si scelgono nell'hangar o con le frecce della home (`rkHub`), si sbloccano con traguardi particolari, meta' bravura e meta' scoperta. MAI comprati, MAI potenziati (provato e scartato lo stesso giorno). Dati in `RV` (`src/src_base.js`).

| Rover | Vita | Stile e potere | Traguardo |
|---|---|---|---|
| Di serie | 100 | Nessun potere, parte con un oggetto a caso (non nella prima corsa) | subito |
| Rottamaia | 140 | Speronata (`rkRam`): va addosso, un terzo del danno, l'urto colpisce i vicini; spara il 15% piu' piano | boss di un pianeta con meno di 15 di vita |
| Boreale | 85 | Doppio tocco = scatto, .55 s intoccabile, ricarica 2,6 s (`rsDash`, `R.ward` = lente e HUD). La parata automatica non c'e' piu' | tre tappe di fila senza colpi |
| Simbionte | 80 | Ricresce, divora gli stati | tre oggetti Natura nella stessa corsa |
| Meridiana | 75 | +4% danno per cella fino a 10, un colpo le spegne in un'esplosione | patto oscuro e poi il boss di quel pianeta |
| Veglia | 70 | Sopravvive a un colpo mortale ogni due tappe | un pianeta intero senza colpi (idea dell'utente) |

- Contatori: `run.hq` colpi sul pianeta, `run.nh` tappe pulite di fila, `run.pt` patto firmato (`rkStage`, `rkDown`). Le vecchie imprese `SV.ft` sono tolte. Chi aveva gia' sbloccato un rover lo tiene.
- Completamento, voce `rv`: 5 rover da sbloccare + 6 corse intere da Robigo a Numen, una per rover (`SV.rw`) = 11.
- Hangar: una schermata sola (`rkCards`): linguette, stile, traguardo, potere, vita, difetto, oggetto. Toccare un rover sbloccato lo mette in uso, uno chiuso si puo' solo guardare (`rvVw`). La storia sta dietro STORIA.
- Bot su Robigo, 8 corse a testa: Simbionte 8, Rottamaia 7, Veglia 7, di serie 6, Meridiana 6, Boreale 5 (il bot non sa scattare).
- RIMANDATO dall'utente: cose leggermente diverse in partita secondo il rover. Prove: `tools/rev/personaggi.py out.jpg`.

## Rover 11 e le cinque armature, 6.2.0 (27 dicembre 2026, richiesta utente: "obsoleti, rifacciamoli da zero"; prevale su tutto cio' che segue)
- Modelli in Blender: `tools/blender/rover.py` (`python3 tools/blender/rover.py` -> `src/src_rover_m.js`, blocco `RM`). Montaggio e animazioni: `src/src_rover.js`, blocco `RB`. Colori per armatura in `RVP` (16 tinte), stessi pezzi di base per tutte.
- Base: scafo a cuneo, testa col visore e due occhi, quattro cingoli triangolari indipendenti (`R.pods`, `rigPods`), nastri in una sola `InstancedMesh` (`R.belt`), sul retro due barre ciano accese = il numero 11, sempre visibili in corsa.
- Occhi (`rigFace`): seguono la sterzata, battono, si stringono quando viene colpito. Nel FINALE il visore e' spento (`R.face.visible=false`): niente occhi azzurri li', scelta dell'utente.
- Ogni armatura e' com'era il boss di quel pianeta prima di cadere: Rottamaia (pala coi denti, bobina: la fame di Fameterna), Boreale (vetro e lente: la luce di Candore), Simbionte (massa verde che cola, sacche, fiore: Dilago), Meridiana (vele di celle solari e lampada: Deriva), Veglia (pietra chiara, oro, anelli d'occhi: Numen).
- `brace` si chiamava Fucina: fuoco e costole non c'entravano piu' con Deriva, che e' il buio. Nome Meridiana / Sundial / Reloj de sol e testi approvati dall'utente il 27 dicembre 2026. Poteri, vita, difetti e sblocchi INVARIATI.
- Costruita solo l'armatura indossata (`rvBuild`), prima erano tutte e cinque nella scena: da 1217 a 669 parti registrate. Prova col bot su Robigo: 12/16 contro 13/16 di prima, difficolta' invariata.
- `HERO.bodyK` per pianeta: abbassato perche' da dietro la scocca non sbianchi al sole; nell'hangar vale 1.
- Prove: `tools/rev/rover.py out.jpg [id] [angoli]` (hangar), `tools/rev/rovergioco.py out.jpg [id] [pianeti]` (in corsa).

## Resa del protagonista (rover + arma montata)
- `HERO`: mappa d'ambiente per pianeta/zona (`heroEnv`: PMREM di una cupola procedurale con cielo, orizzonte, suolo, riflesso del sole nella direzione reale del sole e striscia al neon delle corsie; lo shader della cupola deve finire con `linearToOutputTexel` perche' il bersaglio PMREM e' RGBE). Al primo avvio e' rimandata di 250 ms (`heroEnvSoon`) per non rallentare il caricamento.
- `heroMat(m,ruolo)`: finiture per ruolo (`HERO_ROLE`: vernice satinata, accenti lucidi, metallo scuro riflettente), envMap e luce di contorno fresnel (`heroRim`, uniform condivise `HERO.U`). `heroize(root)` la applica a un modello clonando i materiali condivisi della cache `MC`.
- Pianeti luminosi: riflessi (`HERO.k`) e contorno piu' tenui, carrozzeria scurita per pianeta (`HERO.bodyK`, scelto con screenshot per non finire sul rosa della palette di Ferrox).
- Batcher: i materiali `hero` hanno una classe propria (`|H`+intensita' base) e i secchi copiano envMap e contorno; `heroEnv` aggiorna anche i secchi.
- Costo: solo pixel del rover, nessuna luce o passaggio in piu'; draw call invariate (~86 in corsa).

## Armature: poteri (i modelli descritti qui sotto sono quelli vecchi, sostituiti nella 6.2.0)
- Una per pianeta, con storia (`lore`), motto (`tag`) e potere al livello 3 (`pas`, il nome e' la parte prima dei due punti):
  - `rottame` Scocca Rottamaia (Ferrox, 500): elettrocalamita, attira le monete (`R.mag`, ex magnete).
  - `brina` Rifrattore Boreale (Nivalis, 1400): lente di guardia, annulla un colpo ogni 7 s (vedi sotto).
  - `corteccia` Manto Simbionte (Viridia, 3000): fame di tossine, stati ridotti e divorati (vedi sotto).
  - `brace` Corazza della Fucina (Pyros, 6000): cuore di fucina, calore per uccisione e onda di fuoco quando vieni colpito (vedi sotto).
  - `velo` Veglia di Vespera (Umbra, 11000): non ancora, una volta per giro sopravvivi a un colpo mortale (vedi sotto).
- Salvataggi vecchi convertiti per fascia di prezzo: magnete->rottame, linfa->brina, egida->corteccia, specchio->brace, bastione->velo.
- `armorKit(id,{g,ch,hd},{B,A,G,D},live)`: pezzi per livello (`userData.alv` 0..3) e `anim(dt,lv)`. Sul rover tutti i kit sono costruiti all'avvio (`R.kits`) e `applyLook` mostra quello indossato fino al livello raggiunto; spallacci e antenna generici non si usano piu'. Il centro-fronte della scocca resta libero per l'arma. Il mercante mostra un rover in miniatura col kit del livello in vendita (`zModel`).
- Colori scelti perche' leggano nella palette del pianeta d'origine (verificato con screenshot in corsa). Diagnostica: `window.__nopal=1` (colori senza palette), `window.__cam=[px,py,pz,lx,ly,lz,fov]`, `window.__yaw`, `__cg.armor(id,lv)`, `__cg.zpv(id,k)`.

## Armature di Nivalis, Viridia, Pyros e Umbra (rifatte da zero)
- `brina` = **Rifrattore Boreale** (EN Boreal Refractor), mezzo di soccorso degli osservatori: imbottiture trapuntate sui parafanghi, ramponi, fari da bufera, cannocchiali con lente esagonale sui fianchi (Lv.1), coperta termica (Lv.1), astrolabio con due anelli che girano sulla testa (Lv.2), prisma d'aurora sopra il muso (Lv.3, `R.wardO`: cornice esagonale, 6 sfaccettature `tri3` che crescono con la carica, nucleo). Potere `Lente di guardia`: `R.ward` 0..1 si ricarica in `WARD_T`=7 s (`wardTick`, nel ciclo di gioco), a carica piena `hurt()` annulla del tutto il colpo (ritorna 0, quindi niente stati) e chiama `wardBreak()` (schegge, croce di luce, PARATO, `SND.ward`, `HAPT.shield`); `SND.wardUp` a ricarica completa. Non vale sul danno nel tempo (`hurtDot`). Sostituisce il vecchio `frostNova`.
- `corteccia` = **Manto Simbionte** (EN Symbiote Mantle): placche di corteccia, radici e muschio sui parafanghi, fiori tossici (Lv.0), foglie a scaglie e baccelli di spore sui fianchi (Lv.1), cappello di muschio e felci arrotolate (Lv.2), due piante carnivore a otre sul dorso con coperchio a cerniera e liquido luminoso (Lv.3, si spalancano con `R.symK`). Potere `Fame di tossine` in `stApply`: durata e danno nel tempo x0,4, corrosione munizioni x0,5; ogni stato NUOVO chiama `symFeed()` (cura 3% della salute massima, ricarica .8 s, particelle, `SND.feed`, contatore `R.symN`). Sostituisce il Carapace Iride (niente piu' `iriKill`/`iriHUD`).
- `brace` = **Corazza della Fucina** (EN Forgeheart Plate): lastre di basalto con giunture di lava e sfiati (Lv.0), tre costole d'osso per fianco a quattro segmenti che scavalcano il parafango e scendono a punta (helper locali `rod`/`tip` tra due punti) e ciminiere basse sugli angoli posteriori dei parafanghi (Lv.1; prima sporgevano sopra la testa come antenne), elmo di basalto con due guance a lastra e feritoie di brace, senza corna (4.8.0: tolte su richiesta dell'utente, la scocca non viene piu' da un drago; mai rimetterle) (Lv.2), cassa toracica sul dorso (Lv.3: spina di 5 vertebre con punte, 4 paia di costole ad arco `ribs` attorno al nucleo di lava che si aprono col calore e si spalancano nell'onda di fuoco; nucleo che cresce con `R.heat`, braci). Osso freddo 0xe4e2dc (quello caldo finiva sull'arancio della palette di Pyros). Potere `Cuore di fucina`: `forgeKill` in `killE` (+1, boss +3, solo uccisioni con arma, max `HEAT_MAX`=10), `hitE` moltiplica il danno delle armi per 1+3% a tacca; in `hurt` (colpo andato a segno) `forgeBurst()`: azzera il calore, danno ai nemici entro 5,5 (5% della vita a tacca, boss 0,6%) + bruciatura (`e.dot`), anelli, `SND.forge`. Sostituisce la riduzione delle esplosioni.
- `velo` = **Veglia di Vespera** (EN Vespera’s Vigil; rifatta da zero sul boss finale, id invariato): frammenti degli anelli della stella raccolti nel mare cremisi. Pietra pallida fredda `st` (0xd0ccc8: una pietra calda finiva sul giallo delle monete), occhi a mandorla di Vespera (`eye`: bordo rosso scuro, sclera, iride arancio, pupilla; sbattono a caso), fiamme opache con emissivo (niente `GL`: il bagliore copriva tutto), scocca scura 0x2a2226. Lv.0 cornici a mandorla (`ves`+`band`) distese sui parafanghi con un occhio rivolto al cielo e schegge sull'orlo; Lv.1 zampe a lancia ripiegate sui fianchi (`rod`, punta di fuoco agli angoli anteriori) e occhi sui fianchi; Lv.2 anello di pietra con 6 occhi che gira sopra la testa e occhio a rombo sulla fronte che si guarda attorno; Lv.3 sul dorso stella a quattro punte con 8 lame di fuoco dentro una mandorla verticale. Stato: pronto = occhi aperti e lame spiegate; usato (`!R.nyet`) = occhi chiusi, lame ripiegate, stella fioca; `R.inv` = occhi spalancati, anello veloce, braci menta. Potere `Non ancora`: `R.lastS` (pronto a ogni `startCycle` e `startRun`); in `hurt` un colpo mortale chiama `lastStand()`: 1 PV, `R.inv`=2,5 s (in `hurt` ritorna 0 subito), croce di luce, 60% della vita ai nemici entro 7 (boss 5%), `SND.lastStand`. Icona HUD `.sv` = stella a quattro punte.
- HUD: `#apHUD` nell'area degli stati, `apHUD()` da `hud()`: `.apw` 6 tacche della lente (`.rdy` piena), `.apc` foglia + stati divorati, `.apb` 10 tacche di calore, `.apv` stella a quattro punte (spenta quando usata). Azzerati in `startRun` (`R.ward=1`, `R.symN`, `R.symK`, `R.symCd`).
- Colori: Nivalis bianco smalto/blu notte con lenti ciano; Viridia corteccia/muschio con lime e rosa tossico (palette del pianeta).
- Test: `__cg.ap` (carica della lente, stati divorati, stati attivi, HUD), `__cg.hurtT(d)` per la lente, `__cg.stA(k,t)` per il simbionte (solo a partita avviata); ritratti con `tools/armshot.py out.png id lv pianeta`, prova numerica `tools/aptest.py` (lente e simbionte) e `tools/aptest3.py` (fucina e sudario; il tempo scorre solo a dito premuto, a dito alzato la partita e' in attesa).
