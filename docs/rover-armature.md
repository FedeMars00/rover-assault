# Rover, poteri e modelli

## Sei personaggi

- **Equilibrio dei rover (28 dicembre 2026).** I rover restano bilanciati nel complesso e offrono stili di gioco diversi. Quelli più difficili da usare possono dare un lieve vantaggio a chi ne padroneggia le meccaniche. Il vantaggio deve dipendere dall'abilità del giocatore.
- Si scelgono nell'hangar o con le frecce della home (`rkHub`), si sbloccano con traguardi particolari, metà bravura e metà scoperta. MAI comprati, MAI potenziati (provato e scartato lo stesso giorno). Dati in `RV` (`src/src_base.js`).

| Rover | Vita | Stile e potere | Traguardo |
|---|---|---|---|
| Di serie | 100 | Nessun potere, parte con un oggetto a caso (non nella prima corsa) | subito |
| Rottamaia | 140 | Speronata (`rkRam`): va addosso, un terzo del danno, l'urto colpisce i vicini; spara il 15% più piano | boss di un pianeta con meno di 15 di vita |
| Boreale | 85 | Doppio tocco = scatto, .55 s intoccabile, ricarica 2,6 s (`rsDash`, `R.ward` = lente e HUD). La parata automatica non c'è più | tre tappe di fila senza colpi |
| Simbionte | 80 | Ricresce, divora gli stati | tre oggetti Natura nella stessa corsa |
| Meridiana | 75 | +4% danno per cella fino a 10, un colpo le spegne in un'esplosione | patto oscuro e poi il boss di quel pianeta |
| Veglia | 70 | Sopravvive a un colpo mortale ogni due tappe | un pianeta intero senza colpi (idea dell'utente) |

- Contatori: `run.hq` colpi sul pianeta, `run.nh` tappe pulite di fila, `run.pt` patto firmato (`rkStage`, `rkDown`). Le vecchie imprese `SV.ft` sono tolte. Chi aveva già sbloccato un rover lo tiene.
- Completamento, voce `rv`: 5 rover da sbloccare + 6 corse intere da Robigo a Numen, una per rover (`SV.rw`) = 11.
- Hangar: una schermata sola (`rkCards`): linguette, stile, traguardo, potere, vita, difetto, oggetto. Toccare un rover sbloccato lo mette in uso, uno chiuso si può solo guardare (`rvVw`). La storia sta dietro STORIA.

## Modelli e visore

Gli occhi sono visibili in corsa e nell'hangar. Si spengono soltanto nel finale. Mantenere Meridiana senza corna.

- Modelli in Blender: `tools/blender/rover.py` (`python3 tools/blender/rover.py` -> `src/src_rover_m.js`, blocco `RM`). Montaggio e animazioni: `src/src_rover.js`, blocco `RB`. Colori per armatura in `RVP` (16 tinte), stessi pezzi di base per tutte.
- Base: scafo a cuneo, testa col visore e due occhi, quattro cingoli triangolari indipendenti (`R.pods`, `rigPods`), nastri in una sola `InstancedMesh` (`R.belt`), sul retro due barre ciano accese = il numero 11, sempre visibili in corsa.
- Ogni armatura è com'era il boss di quel pianeta prima di cadere: Rottamaia (pala coi denti, bobina: la fame di Fameterna), Boreale (vetro e lente: la luce di Candore), Simbionte (massa verde che cola, sacche, fiore: Dilago), Meridiana (vele di celle solari e lampada: Deriva), Veglia (pietra chiara, oro, anelli d'occhi: Numen).
- `brace` si chiamava Fucina: fuoco e costole non c'entravano più con Deriva, che è il buio. Nome Meridiana / Sundial / Reloj de sol e testi approvati dall'utente il 27 dicembre 2026. Poteri, vita, difetti e sblocchi INVARIATI.
- Costruita solo l'armatura indossata (`rvBuild`), prima erano tutte e cinque nella scena: da 1217 a 669 parti registrate. Prova col bot su Robigo: 12/16 contro 13/16 di prima, difficoltà invariata.
- `HERO.bodyK` per pianeta: abbassato perché da dietro la scocca non sbianchi al sole; nell'hangar vale 1.
- Prove: `tools/rev/rover.py out.jpg [id] [angoli]` (hangar), `tools/rev/rovergioco.py out.jpg [id] [pianeti]` (in corsa).

## Sospensioni

- `rigPods` in game.js: ogni cingolo sterza, si alza e si schiaccia per conto suo (`SU`, `p.yw`, `p.sp`), con stelo e molla ambra a istanze (`R.sus`). La scocca rolla verso l'esterno quando ci si sposta.
- **7.2.2 (richiesta ripetuta: si devono vedere di più):** cingoli davanti più larghi e avanti (`p.bx` .74 contro .61), così da dietro se ne vedono quattro; ognuno prende buche per conto suo (`p.bt`); di lato la scocca parte prima e i cingoli la seguono, dietro in ritardo (`p.lx`/`p.lv`), poi dondolano; quello interno alla curva si stacca da terra. Solo grafica: lo scafo che prende i colpi (`RVX`) non cambia. Prova con la camera vera: `tools/rev/sterzo_gioco.py out.jpg rover pianeta`.
- **7.4.0 (richiesta utente: "troppo sballonzolante, lo voglio un po' ma non così tanto"):** escursioni circa dimezzate (`p.lx` ±.1, `la` ±.22, rollio della scocca ±.15, buche più rare e basse) e molle quasi senza rimbalzo. Non rialzarle.

## Materiali e resa

- `HERO`: mappa d'ambiente per pianeta/zona (`heroEnv`: PMREM di una cupola procedurale con cielo, orizzonte, suolo, riflesso del sole nella direzione reale del sole e striscia al neon delle corsie; lo shader della cupola deve finire con `linearToOutputTexel` perché il bersaglio PMREM è RGBE). Al primo avvio è rimandata di 250 ms (`heroEnvSoon`) per non rallentare il caricamento.
- `heroMat(m,ruolo)`: finiture per ruolo (`HERO_ROLE`: vernice satinata, accenti lucidi, metallo scuro riflettente), envMap e luce di contorno fresnel (`heroRim`, uniform condivise `HERO.U`). `heroize(root)` la applica a un modello clonando i materiali condivisi della cache `MC`.
- Pianeti luminosi: riflessi (`HERO.k`) e contorno più tenui, carrozzeria scurita per pianeta (`HERO.bodyK`, scelto con screenshot per non finire sul rosa della palette di Robigo).
- Batcher: i materiali `hero` hanno una classe propria (`|H`+intensità base) e i secchi copiano envMap e contorno; `heroEnv` aggiorna anche i secchi.
- Costo: solo pixel del rover, nessuna luce o passaggio in più; draw call invariate (~86 in corsa).
