//@@DATA
//@@CODE
/* ================= MERCANTE ZARKO: dialoghi, anteprima, fedeltà, scorte ================= */
const ZBD={
 scudo:{name:'Scudo d’emergenza',desc:'Riparti con uno scudo che assorbe i colpi',price:110,col:0xffd76a},
};
Object.assign(ICON,{
 scudo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="M12 8v8M8 12h8"/></svg>',
 box:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h16v12H4zM12 8v12M4 13h16M12 8c-5 0-5-5-2-5 2 0 2 3 2 5zm0 0c5 0 5-5 2-5-2 0-2 3-2 5z"/></svg>',
});
/* Battute di Zarko. Segnaposto: {boss} {zona} {pianeta} {arma} {armatura} {giro} {essenze} {manca} {nemici} {oggetto}.
   Ogni elenco e' una scelta casuale che evita le ultime frasi dette (zPick). */
const ZK={
 first:['Benvenuto a bordo dell’Astringuito! Sono Zarko, vengo da un altro universo. Tocca quello che ti incuriosisce.','Un consiglio: qui i prezzi si trattano. Ma guardami bene in faccia mentre lo fai.'],
 hgHint:['Ti sembra caro? Tocca me, non il cartellino: si tratta.'],
 hgOk:['Va bene, va bene. Un pochino meno.','Scendo. Ma solo perché mi stai simpatico.','E sia. Non raccontarlo in giro.','Mi stai derubando con garbo. Accetto.','Un’altra limatina? D’accordo.'],
 hgWarn:['Mh. Comincia a prudermi la cresta.','Attento. Le mie squame hanno una memoria lunga.','Ancora un po’ e ci rimetto le bottiglie.'],
 hgLast:['Lo vedi questo fumo? Non è il cocktail.','Ultimo avviso, cingolato. Ultimissimo.','Sto contando fino a tre. Sono a due e mezzo.'],
 hgBust:['BASTA! Tutto a prezzo pieno! Anche l’aria!','Fuori gli sconti! Tutti! ADESSO!'],
 hgLuck:['E prendilo! Il doppio dello sconto, purché tu la smetta!','Hai vinto. Non dirlo a mia nonna. Ora silenzio.'],
 hgNo:['Con te non tratto più. Fino alla prossima sosta.','No. E la coda fa no anche lei.'],
 hgMax:['Meno di così te lo dovrei regalare. E io non regalo.','Questo è il fondo. Sotto c’è solo il bancone.'],
 boxIt:['Ah, ecco dov’era finito!','Guarda guarda. Non sapevo nemmeno di averlo.'],
 boxEs:['Quelle... erano le mie. Pazienza. Un affare è un affare.','Essenze? Chi impacca le essenze? Ah. Io.'],
 boxNo:['Vuoto! Però che bella scatola.','Aria di un altro universo. Rarissima.'],

 
 /* prima sosta su ogni pianeta: cosa aspettarsi dai nemici del posto */
 plFirst:['Robigo, la vecchia miniera Halvar. Le macchine lavorano ancora: solo che adesso lavorano contro di te.',
  'Manes! Qui tutto quello che ti colpisce ti gela qualcosa: i cingoli, l’arma, l’umore.',
  'Persona: ogni pianta vuole morderti o scioglierti. Occhio alle pozze verdi: bruciano.',
  'Favilla scotta. Guarda i cerchi rossi a terra: lì cadrà qualcosa di incandescente, e presto.',
  'Augura. Qui il vuoto ti ruba la vista e l’energia. Io resto dietro al bancone, grazie.'],
 hello:[
  ['Robigo! Ruggine ovunque, ma i miei prezzi brillano.','Polvere rossa negli ingranaggi? Ho proprio quello che ti serve.','Le armi non le vendo più: per quelle cerca l’armeria.',
   'Le macchine di Halvar non vanno mai in pensione. Tu però puoi andare in vantaggio.','La sabbia di Robigo entra dappertutto. Nei miei prezzi no: quelli sono sigillati.',
   'Ho un debole per Robigo: qui la ruggine fa tendenza.','Un rover tutto intero su Robigo? Raro come un mio sconto.','Le trivelle qui sotto non dormono mai. Neanche io, se c’è da vendere.'],
  ['Brrr! Su Manes la merce si conserva benissimo. Anche i clienti.','Scaglie congelate, prezzi caldi. Dai un’occhiata!','Il ghiaccio rallenta tutto, tranne i miei affari.',
   'Tieni il motore acceso: qui il freddo morde più delle bestie.','Il ghiaccio fa scivolare tutto. Soprattutto le tue essenze verso di me.',
   'Ho lasciato le bibite fuori dal frigo. Su Manes bastano trenta secondi.','Hai la brina sui fari. Ti dona, ma ci vedi meglio senza.','Sono un rettile: sotto zero divento lento. Per i resti, intendo.'],
  ['Attento alle spore, cingolato. Qui si respirano solo affari.','Persona: qui tutto morde, tranne i miei sconti.','Le piante carnivore odiano i mercanti. Io odio i saldi.',
   'Non accarezzare niente: qui tutto ha i denti. Anche i fiori. Soprattutto i fiori.','Stamattina ho dovuto potare il bancone tre volte.',
   'L’aria di Persona fa bene ai polmoni. Ai cingoli un po’ meno.','Se senti un fruscio, non è il vento. Comunque: cosa ti serve?','Ho spruzzato il diserbante sul ponte. Le piante si sono offese a morte.'],
  ['Fa caldo, eh? Il bancone è ignifugo. I tuoi cingoli non lo so.','Su Favilla si fonde tutto, tranne la mia reputazione.','Lava fuori, affari dentro. Entra, entra!',
   'Ho cotto un uovo sul bancone. Vuoi assaggiare? Costa poco.','Qui la lava scorre come le essenze nel mio alambicco: calda, lenta e tutta mia.',
   'Il mio cocktail bolle da solo. Vantaggi del posto.','Su Favilla ogni goccia di sudore costa cara. I miei prezzi un po’ meno.','Gli occhialoni si appannano col caldo. Guido a memoria. Più o meno.'],
  ['Nel vuoto nessuno ti sente contrattare. Meglio così.','Augura mi fa venire i brividi alla coda. Compra in fretta!','Qui persino le ombre hanno debiti con me.',
   'Parla piano: su Augura anche il silenzio ascolta.','Ho acceso tutte le lucine. Il buio di Augura le odia, io le adoro.',
   'Qualcosa mi ha fatto l’occhiolino dal vuoto. Spero fosse un cliente.','Su Augura i conti tornano sempre. Anche quando non dovrebbero.','Le ombre qui hanno fame. Io ho merce. Coincidenze.']],
 /* una battuta per zona: Zarko si accorge di dove siete */
 zone:{'Gola sepolta':'La gola sepolta: i massi lassù sono incastrati da secoli. Oggi, probabilmente, reggono.','Ossa del gigante':'Le ossa del gigante. Non so com’è morto, e non mi piace che nessuno lo sappia.','Lago sottile':'Ghiaccio sottile. Io peso poco. Tu, meno poco.','Grotta dell’aurora':'Un’aurora dentro una grotta. Non chiedermi come. L’ingresso è gratis, per ora.','Radici giganti':'Quelle radici c’erano prima della strada. E ci saranno dopo.','Palude luminosa':'Nella palude brilla tutto. Anche quello che ti vuole mangiare.','Orlo del cratere':'Siamo sull’orlo del cratere. Vista splendida, assicurazione pessima.','Foresta di cenere':'Era una foresta. Adesso è un ricordo con le radici.','Acqua alta':'Vedi quell’onda laggiù? È grande come un palazzo. Per fortuna guarda sempre da un’altra parte.','Pioggia di stelle':'Esprimi un desiderio. Io chiedo sempre clienti.','Dune rosse':'Le dune rosse cantano col vento. Stonate, ma cantano.','Canyon rosso':'Nel canyon rosso l’eco ripete i prezzi. Due volte. Comodo, no?',
  'Valle delle lame':'La valle delle lame: rocce così affilate che ci taglio i prezzi. Per finta.','Tempesta di sabbia':'Con questa tempesta non vedi a due corsie. Tieni gli occhi sui cerchi rossi.',
  'Distese di brina':'Le distese di brina sembrano tranquille. Sembrano.','Bufera':'Bufera! Ho legato il bancone al ponte. E me al bancone.',
  'Ghiacciaio':'Il ghiacciaio scricchiola. Non è un buon segno, ma fa atmosfera.','Bosco di ghiaccioli':'Nel bosco di ghiaccioli ogni ramo è una lancia. Guida dritto.',
  'Sottobosco':'Nel sottobosco le spore si attaccano a tutto. Pure alle battute.','Giungla profonda':'Giungla profonda: liane, felci e cose che ti guardano dal buio. Se qualcosa brilla, non toccarlo.',
  'Palude acida':'Palude acida: qui si sciolgono pure le lamiere. Non fermarti nelle pozze!','Foresta fitta':'Foresta fitta: le cose ti arrivano addosso dai lati. Tieni le corsie libere.',
  'Campi di basalto':'Campi di basalto: i massi qui rotolano da soli. A volte verso di te.','Fiumi di lava':'Fiumi di lava, panorama splendido. Non sporgerti per la foto.',
  'Bocche vulcaniche':'Le bocche vulcaniche sputano lapilli. Dove vedi il cerchio rosso, non restare.','Colonnato nero':'Il colonnato nero: pietra antica, fuoco nuovo. Io vendo entrambi.',
  'Bonaccia':'Un oceano intero di essenza, e neanche un’onda. Non mi fido.','Onda lunga':'Senti come ti culla? Al terzo cliente ho dovuto chiudere per nausea.',
  'Creste bianche':'Quando le onde fanno la schiuma, io lego tutto. Anche i clienti.','Mare aperto':'Mare aperto: niente a destra, niente a sinistra. Affitto basso, però.'},
 /* boss appena battuto */
 boss:[['Fameterna in pezzi! Quella punta di trivella la rivendo come cavatappi. Molto grande.','Hai battuto Fameterna? Ho sentito tremare le dune fin qui e ho rovesciato il cocktail.','Niente più verme sotto la sabbia. Le dune di Robigo ringraziano. Io pure: tonnellate di rottame di prima scelta.'],
  ['Candore è andato in frantumi davanti a te! Ho i brividi, e non per il freddo.','Hai abbattuto Candore? Raccogli pure le schegge: le uso come ghiaccio nei cocktail.','Candore si è chiuso per sempre. Manes stanotte dormirà più tranquillo. Io no: troppo entusiasmo.'],
  ['Dilago si è asciugato. Tu no: hai qualcosa di rosa sui cingoli.','Hai battuto Dilago? Dimmi solo che non ne hai portato un pezzo a bordo. Guarda bene.','Persona respira di nuovo. Io ho comunque disinfettato il bancone. Due volte.'],
  ['Deriva si è fermato. Direi ‘riposa in pace’, ma ci ha già provato una volta.','Hai battuto Deriva? Quelle ali... una volta erano pannelli solari, sai? Un drink? A me serve.','Il vento nero si è calmato. Favilla sembra quasi silenziosa. Quasi: sento ancora un battito. Sarà il mio.'],
  ['Numen è caduto. Di nuovo. Stavolta però credo che resti giù. Credo.','Quella ninna nanna... mia nonna la cantava uguale. E mia nonna era di un altro universo. Come fa a saperla?','Hai fatto smettere di cantare una stella. Non so se offrirti da bere o chiedere scusa a nome dell’universo.']],
 /* situazioni */
 
 
 
 lowhp:['Sei ridotto a un colabrodo. La riparazione della scocca ti salverebbe la pelle.','Scintille e fumo... Curati prima di ripartire, cingolato.',
  'Ti si vedono i cavi. Una riparazione e torni presentabile.','Con quella salute anche un moscerino ti spaventa. Ripara, dai.'],
 crit:['Sei quasi a pezzi! Prima la riparazione, poi gli acquisti. Fidati.','Quella spia rossa lampeggia per te. Riparazione della scocca, adesso.'],
 status:{gelo:'Hai ancora il ghiaccio nei cingoli: sterzerai tardi per un po’.',torpore:'Sei ancora intorpidito. Uscirai lento dalle curve, attento.',visco:'Hai la linfa sui cingoli. Che schifo. Si stacca da sola, tranquillo.',
  fuoco:'Stai ancora fumando! Spegniti prima di toccare la merce.',veleno:'Il veleno è ancora in circolo. Durerà poco, ma ti farà male.',spine:'Hai degli aculei piantati nella scocca. Te li togli tu o te li faccio pagare?',
  
  emp:'L’EMP ti ha inceppato l’arma. Passa presto, ma intanto spari piano.',gelarma:'Hai l’arma gelata. Spara lenta finché non si scongela.',
  buio:'Hai ancora il buio negli occhi? Strizza i fari, passa.',cenere:'Sei coperto di cenere. Ti presto uno straccio? No, si vende anche quello.',abbaglio:'Sei ancora abbagliato. Guardami bene: sono io, Zarko. Il bello.'},
 rich:['Quante essenze! Ti brillano perfino i cingoli.','Con tutta quella luce addosso potresti comprarti mezzo negozio. Comincia dalla metà migliore.','{essenze} essenze? Ti stendo il tappeto rosso. Si paga a parte.'],
 broke:['Sei spento, cingolato: neanche un’essenza. Guardare è gratis, almeno per oggi.','Con {essenze} essenze non ti vendo nemmeno il bicchiere vuoto. Ma puoi guardare.'],
 vet:['{giro} della strada e sei ancora tutto intero. Comincio a credere in te.','Al {giro} i clienti di solito sono rottami. Tu no. Interessante.','{giro}! Sei diventato un cliente abituale. I nemici pure, a quanto pare.'],
 noArmor:['Ancora col rover di serie? Nell’hangar ne hai altri, falli uscire!','Quel rover è affidabile. Come una lattina con i cingoli.'],
 homeArmor:['{armatura}! Quel rover è nato su questo pianeta. Hai gusto.','Con {armatura} qui sei di casa. Io invece sono di passaggio.'],
 maxW:['La tua {arma} è al massimo. Più di così serve solo una buona mira.','{arma} al Lv.10: un’opera d’arte. Peccato non avertela venduta io.'],
 onlyBlaster:['Ancora col blaster? Ti voglio bene, ma passa dall’armeria.','Il blaster è un classico. Anche le fionde lo erano.'],
 imp:['Senti quel ronzio? In fondo alla strada {boss} si mette l’aureola. Rossa. Non è mai un buon segno.','Il finale è vicino: il boss torna più cattivo, più grosso e con un anello che pulsa sulla testa. Preparati bene.'],
 impRoute:['Batti {boss} e ti si apre la rotta per il prossimo pianeta. Ma prima riparati: i rottami non comprano niente.'],
 last:['In fondo a questa strada c’è {boss}. Uno solo, una volta sola. Spendi qui, che dopo non serve più.','Hai già battuto il guardiano e la bestia. Manca {boss}. Lui però non si è mai alzato presto per nessuno.'],
 impWin:['L’hai fatto. L’aureola si è spenta e il cielo è tornato del suo colore. Quasi.','Boss asceso a terra! Ho sentito l’onda d’urto fin qui: mi sono caduti tre bicchieri.'],
 fin:['L’hai spento. O acceso: dipende da che parte guardi. I pianeti hanno già ricominciato a brillare. Piano.','Potevi andartene, sai? Avevo anche un passaggio da venderti. Buono. Non l’hai nemmeno guardato.'],
 impNew:['Nuova rotta aperta! Ti seguo col chiosco, come sempre: dove vai tu, si vende.'],
 noKey:['Hai visto i varchi verdi? Con la chiave di {pianeta} li apri e trovi le diramazioni piene di nemici preziosi.'],
 /* oggetti: piu' frasi per oggetto */
 pitch:{box:['Non lo so nemmeno io cosa c’è dentro. È questo il bello.','Se lo scuoti fa rumore. Quasi sempre.'],
  ventaglio:['Il Ventaglio copre tutte le corsie. Ideale contro gli sciami.','Cinque colpi a ventaglio: nessuno sciame scappa.'],
  perforante:['Il Perforante trapassa intere colonne di nemici.','Mettili in fila e il Perforante fa il resto. È il suo hobby.'],
  ricerca:['Passagli davanti e basta: la Ricerca prende nota e manda il conto a tutti.','La Ricerca aggancia chi incroci. Tu guidi, lei porta rancore.'],
  fulmine:['Una scarica, tanti bersagli. Il Fulmine non fa preferenze.','Il Fulmine salta da un nemico all’altro. Gli sciami non hanno scampo.'],
  aculei:['Gli Aculei sparano così veloci che non vedrai il grilletto.','Raffica di aculei: perfetta per chi non ha pazienza. Tipo te.'],
  fiamma:['Accendine uno, gli altri si accendono da soli. Il Lanciafiamme adora la folla.','Bruciature garantite. Su Manes poi è anche riscaldamento.'],
  gatling:['Tieni premuto: la Gatling si scalda e non si ferma più.','La Gatling parte piano e finisce in tempesta. Occhio alle munizioni.'],
  sonico:['L’Onda sonica spazza via nemici e proiettili. Rumorosa, eh?','Più ti sparano addosso, più suona forte. Maleducazione restituita.'],
  
  
  heal:['Bulloni nuovi e lamiere lisce: ti rimetto in sesto.','Metà della salute in un colpo solo. Più veloce di un pit stop.'],
  item:['Questo l’ho trovato in un relitto. Funziona. Credo.','Pezzo unico. Dicono che stia bene con altre stranezze.','Non chiedermi come funziona. Chiedimi quanto costa.'],
  
  
  gadget:['La chiave apre i varchi verso le diramazioni, dove i nemici valgono il triplo.','Più essenze e più rischi oltre il varco. Una chiave, un pianeta.'],
  scudo:['Uno scudo di riserva. Per quando le cose si mettono male.','Riparti già protetto. I primi colpi rimbalzano, tu sorridi.'],
  
  
  },
 
 
 /* acquisti */
 buy:{weapon:['Ottima scelta! Trattala bene e crescerà con te.','Montata e pronta a sparare. Niente rimborsi!','Ti sta bene. Usala tanto: più spara, più cresce.','Arma nuova, nemici nuovi da sorprendere.'],
  
  
  
  
  item:['Non so bene cosa sia. Ma ti dona.','Tuo fino alla fine della corsa. Poi si vedrà.','Ottimo fiuto. L’ho trovato in un relitto che fischiettava.'],
  heal:['Ecco fatto: come appena uscito di fabbrica.','Ti ho rimesso in piedi. Sui cingoli, per essere precisi.','Lamiere lisce e bulloni stretti. Non rovinarle subito.'],
  
  gadget:['Con quella chiave nessun varco ti fermerà.','Chiave in tasca: quando vedi il varco verde, entraci.'],
  boost:['Scorta caricata. Si attiva appena riparti.','Pronta per la strada. Te ne accorgerai.']},
 
 lastCoins:['Ti restano {essenze} essenze. Coraggioso. O incosciente.','Hai speso quasi tutto. Mi piaci, cingolato.'],
 poor:['Niente essenze, niente merce. Le regole sono regole.','Il tuo serbatoio è a secco di essenze, cingolato.','Ti mancano {manca} essenze. I nemici là fuori ne sono pieni.',
  'Mancano {manca} essenze. Non faccio credito: l’ultimo cliente a credito è nel cimitero di rottami.','Sono un mercante, non un ente benefico. Mancano {manca} essenze.'],
 best:{heal:['Fossi in te partirei dalla riparazione. Sei messo maluccio.','Prima i bulloni, poi le stranezze: ti consiglio la riparazione.'],
  weapon:['Ancora col blaster? Quell’arma sul bancone aspetta te.','Un consiglio da amico: prendi l’arma. I boss non ridono col blaster.'],
  combo:['C’è un pezzo che va d’accordo con quello che hai già. Guarda bene.','Vedi quello segnato combo? Con la tua roba fa faville.'],
  fam:['Ti manca un solo pezzo per trasformarti. E guarda caso ce l’ho.','Ancora uno di quella famiglia e il rover cambia faccia. Letteralmente.'],
  shield:['C’è un boss prima della prossima sosta. Io una scorta la prenderei.','Più avanti c’è un bestione. Parti preparato.']},
 reroll:['Vediamo cosa c’è in fondo alla stiva...','Merce nuova, appena scaricata!','Ho trovato altra roba sotto il bancone.','Via tutto, sotto con altro. Il bancone è mio.'],
 rerollMany:['Ancora? La stiva non è infinita. Le tue essenze nemmeno.','Stai cercando qualcosa di preciso, eh? Lo vedo dagli occhi. Dai fari.','A questo ritmo mi svuoti la nave. Continua pure.'],
 
 
 /* consigli quando il cliente non tocca niente per un po': prima quelli del pianeta, poi quelli generali */
 tip:[
  ['La Mantide prima ti punta col laser rosso: quando lo vedi sulla tua corsia, cambiala.','I colpi dello Scarabeo Frantoio ti spingono di lato: occhio a dove finisci.',
   'Dove cade la brace della Falena resta una pozza di lava. Spostati prima che ti arrivi addosso.','Le Mosche Limaglia arrivano a sciami: un’arma che copre più corsie fa miracoli.'],
  ['La lancia del Leone ti gela i cingoli: sterzi tardi, quindi anticipa le curve.','Il sigillo della Regina si spezza a metà strada in tre schegge. Non restare nel mezzo.',
   'La tenda d’aurora copre due corsie: la terza è sempre libera. Trovala in fretta.','L’arma gelata spara più lenta per un po’. Se puoi, schiva invece di sparare.'],
  ['Il seme del Mascherone arriva a balzi. Guarda il cerchio rosso, non il seme.','Gli aculei del Totem restano piantati e pungono per un po’. Meglio schivarli tutti.',
   'La pozza della Mongolfiera brucia e continua a bruciare. Non passarci sopra.','La linfa della Maschera carnivora ti incolla i cingoli: muoviti presto e di poco.'],
  ['Il masso del Carceriere rotola sulla corsia e ti butta fuori. Cambia corsia prima che arrivi.','Il lapillo del Sepolto cade dove eri: il cerchio rosso ti dice dove.',
   'La nube di cenere del Sacrestano ti toglie la vista. Esci dal cerchio, non aspettare.','La meteora del Colosso fa un’onda larga quasi tre corsie. Vai sul bordo opposto.'],
  ['La sfera del Carro ti attira verso di sé. Allontanati presto, che più è vicina più tira.','L’impulso dell’Astrolabio rimbalza sul bordo e torna sulla tua corsia. Non fidarti dell’angolo.',
   'La lacrima del Serafino ti risucchia energia e ti rende fragile. Girale intorno.','Occhiolino strizza, sparisce e riappare altrove: segui il cerchio rosso, lui non mente.']],
 tipGen:['I cerchi rossi a terra dicono dove arriva il colpo. Sono i tuoi migliori amici. Dopo di me.','Se vedi un arco sulla strada, passaci sotto: armerie, santuari, resti di chi è caduto. Se non ti va, scansalo.',
  'La tendina a lato mette in pausa: dentro ci sono le armi e gli oggetti che hai.','Le armi crescono sparando: più colpi a segno, più livelli.',
  'Al Lv.5 e al Lv.10 ogni arma si evolve. Vale la pena insistere.','Certi oggetti insieme fanno scintille. Se vedi scritto COMBO, pensaci.',
  'I nemici distrutti dagli oggetti fanno crescere la tua arma lo stesso.','Lo scudo d’emergenza si ricarica solo qui. Pensaci prima del boss.',
  'Ogni nemico che distruggi ti lascia la sua essenza. Se ti sbatte addosso, no.','I tratti duri rendono di più: +50% essenze. Se sei messo bene, conviene.',
  'Se un prezzo non ti va giù, tocca me e tratta. Se fumo, fermati. Forse.','Se ti colpisce qualcosa di strano, guarda in basso a sinistra: c’è scritto cosa ti ha fatto.'],
 chat:['Mio nipote voleva fare il mercante. Ora fa il pilota. Gli ho venduto io la nave, ovviamente.','Gli occhialoni? Li porto da quando ho parcheggiato in un anello di asteroidi. Lui era più duro.',
  'Sai perché ho la camicia a fiori? Perché le macchie di olio non si vedono.','Una volta ho venduto un buco nero a un buco nero. Non ha più pagato.',
  'Il segreto del mio successo? Sorridere, annuire e mai fare credito.','Questa palma viene da un pianeta che non esiste più. Le piante sopravvivono a tutto. Anche ai clienti.',
  'Ho un concorrente su Augura. Vende le stesse cose al doppio. Lui però è un’ombra: non lo vede nessuno.','Lucido questo bicchiere da tre anni. Un giorno ci verserò qualcosa.',
  'Il mio motto: chi spende sorride, chi risparmia… risparmia. Anche quello va bene.','Lo sai che le mie scaglie cambiano colore quando faccio un affare? Guarda bene. Visto? No? Compra qualcosa.',
  'Questa nave ha quattro motori, un alambicco e un mercante. In ordine di importanza: l’alambicco.','Non dormo mai. Dormire costa ore, e le ore costano essenze.','Non sono di queste parti. E per ‘parti’ intendo universo.',
  'La mia nave, l’Astringuito, sente dove qualcuno ha bisogno di comprare. Poi ci va. Io mi limito a salire.',
  'Stelle che guardano, rover che si spengono... Brutta storia. Non è la mia: io vendo.',
  'Paperelle, ombrellini, cactus: se ti chiedi cosa c’entrano con questa galassia, niente. Li porto io.',
  'Prima di te ne ho serviti dieci. Bravi clienti. Compravano sempre troppo, o sempre la stessa cosa.',
  'Come fai a capirmi? Mi capiscono dappertutto. Quando si vende, le parole si trovano.',
  'Cosa ci faccio con le essenze? Di là valgono moltissimo. Di là dove? Eh.',
  'Ognuno ha il suo istinto. Tu vai avanti, lui guarda, io faccio lo scontrino.'],
 bye:['Buona caccia, cingolato!','Torna vivo: i clienti morti non pagano.','Ci vediamo alla prossima sosta!','Vai e fai rumore. Io conto le essenze.','Accendi i motori. E ricordati di me a ogni nemico che cade.'],
 byeLow:['Riparti così malconcio? Coraggioso. Io avrei comprato la riparazione.','Vai pure, ma la salute è bassa. Non dire che non te l’avevo detto.'],
 
 byeBoost:['Scorte caricate: riparti avvantaggiato.','Con quello che hai preso, il prossimo tratto sarà una passeggiata. Quasi.'],
 poke:['Ehi, non toccare la merce! Ah, sei tu.','Uno sconto? No. Ma grazie per aver chiesto.','La coda? Ricresce, grazie.','Mi fai il solletico alle scaglie!',
  'Sì? Hai bisogno? Il bancone è da quella parte.','Sto lucidando il bicchiere. Il cliente può aspettare. Scherzo: il cliente ha sempre ragione. Quasi.'],
 pokeMore:['Tocca ancora e ti faccio pagare il contatto.','Ok, ho capito: sono affascinante. Adesso compra qualcosa.','Hai finito? Questi occhialoni valgono più di tutta la tua scocca.'],
 pokeMax:['Basta! Mi hai storto gli occhialoni. La prossima riparazione costa uguale. Ma sono offeso.'],
 pokeSulk:['Non ti parlo. Compra in silenzio.','Hmpf. Gli occhialoni sono ancora storti, sai?','Il geco è chiuso per offesa. Riapre quando compri qualcosa.','Ancora? Guarda che mordo. In senso commerciale.'],
 
 
};
/* scelta senza ripetere le ultime 40 frasi, segnaposti e coda di battute */
const ZH=[];
function zPick(a){if(!a||!a.length)return '';const ok=a.filter(t=>!ZH.includes(t)),t=pick(ok.length?ok:a);ZH.push(t);if(ZH.length>40)ZH.shift();return t}
function zFmt(t,o){o=o||{};const w=WEAPONS[SV.sel]||WEAPONS.blaster,A=ARMORS[SV.worn];
 return t.replace(/\{(\w+)\}/g,(m,k)=>k==='boss'?BOSS[SV.planet].name:k==='zona'?wvName():k==='pianeta'?PL.name:k==='arma'?w.name:k==='armatura'?(A?A.name:$t('corazza','plating')):k==='giro'?ptPct(run)+'%':k==='essenze'?NF(Math.floor(SV.coins)):k==='manca'?NF(Math.ceil(o.manca||0)):m)}
/* saluto: cio' che e' appena successo conta piu' del pianeta (boss, armi a secco, salute, stati), poi una scelta pesata */
function zGreet(){const P=SV.planet,cur=SV.weapons[SV.sel],own=WORDER.filter(k=>k!=='drone'&&SV.weapons[k]);SV.zpl=SV.zpl||{};
 if(!SV.met){SV.met=1;SV.zpl[P]=1;return[ZK.first[0],'wave',[ZK.first[1]]]}
 if(!SV.zpl[P]){SV.zpl[P]=1;return[ZK.plFirst[P],'wave',[zPick(ZK.tip[P])]]}
 if(arena&&arena.bd===2&&impCyc())return[zPick(ZS.fin?ZK.fin:ZS.newP===P?ZK.impNew:ZK.impWin),'laugh']
 if(arena&&arena.bd===2&&Math.random()<.85)return[zPick(ZK.boss[P]),'laugh']
 if(ptLeft()===1&&Math.random()<.8)return[zPick(run.asc?ZK.imp:P===SV.planets-1&&SV.planets<PLANETS.length&&Math.random()<.5?ZK.impRoute:ZK.last),'think']
 if(hp<maxHP()*.18)return[zPick(ZK.crit),'sad']
 if(hp<maxHP()*.35)return[zPick(ZK.lowhp),'sad']
 const sk=Object.keys(ST).filter(k=>ZK.status[k]);if(sk.length&&Math.random()<.7)return[ZK.status[pick(sk)],'laugh']
 const o=[[zPick(ZK.hello[P]),'wave',3]];
 {const zl=ZK.zone[wvKey()];if(zl&&!ZH.includes(zl))o.push([zl,'wave',2.2])}
 if(cycle>=2)o.push([zPick(ZK.vet),'happy',1.4]);
 if(SV.coins>8000*PL.coin)o.push([zPick(ZK.rich),'laugh',1.2]);
 if(shopItems.length&&SV.coins<Math.min(...shopItems.map(zPrice)))o.push([zPick(ZK.broke),'sad',2]);
 if(SV.worn==='telaio'&&Object.keys(SV.armors).length>1)o.push([zPick(ZK.noArmor),'think',2.2]);
 const A=ARMORS[SV.worn];if(A&&A.pl===P)o.push([zPick(ZK.homeArmor),'happy',.8]);
 if(cur&&cur.lvl>=10&&SV.sel!=='drone')o.push([zPick(ZK.maxW),'happy',.8]);
 if(SV.sel==='blaster'&&own.length<=1&&cycle>=1)o.push([zPick(ZK.onlyBlaster),'laugh',1.2]);
 if(!hasKey()&&shopItems.some(x=>x.k==='gadget'))o.push([ZK.noKey[0],'show',.7]);
 let w=Math.random()*o.reduce((a,b)=>a+b[2],0);for(const x of o){w-=x[2];if(w<=0)return x}return o[0]}
/* battute quando il cliente non tocca niente: prima la coda (presentazioni), poi consigli del pianeta, consigli generali e chiacchiere; al massimo 3 per sosta */
function zIdle(dt){if(state!=='shop'||ZS.talk>0)return;ZS.idle+=dt;
 if(ZS.q.length&&ZS.idle>2.2){ZS.idle=0;zSay(ZS.q.shift(),'think');return}
 if(ZS.nIdle>=3||ZS.idle<(ZS.nIdle?13:8))return;ZS.idle=0;ZS.nIdle++;if(CZ.on){czIdle();return}
 if(Math.random()<.22){const t=rgRumor();if(t){zSay(t,'think');return}}
 const r=Math.random(),P=SV.planet;zSay(r<.45?zPick(ZK.tip[P]):r<.75?zPick(ZK.tipGen):zPick(ZK.chat),r<.75?'think':'laugh')}
function zAct(){ZS.idle=0}
/* ================= IL BANCONE E' IL NEGOZIO (5.7.0, richiesta utente: "ripensa a Zarko per bene"; le soluzioni sono idee di Claude) =================
   Al massimo quattro pezzi VERI sul piano, niente elenco: si tocca l'oggetto, si legge una frase, si compra. Prezzo caro? Si tratta con Zarko:
   ogni tentativo toglie il 10%, la sua faccia dice quanta pazienza gli resta (calmo, seccato, fuma). Quando fuma e' un azzardo: un terzo
   delle volte cede di botto, altrimenti si arrabbia e tutti gli sconti saltano. Tolti sconto cliente, offerte a caso, scanner, soffiata e tre scorte. */
function zPitch(it){const a=ZK.pitch[it.k==='weapon'||it.k==='boost'?it.id:it.k];return a?zPick(a):it.desc}
const ZS={sel:-1,rr:0,mood:'',mt:0,talk:0,idle:0,nIdle:0,q:[],poke:0,rg:0,rgT:0,rgN:0,sulk:0,crook:0,huf:0,hg:0,lim:3,off:0,nv:0,sl:null,fk:0,px:0,tg:0,st:0,best:null,why:'',heal:1};
const ZB={pend:{},active:{}},ZHM=4;
function zPrice(it){return Math.max(1,Math.ceil(it.base*(1-.1*(it.hg||0))))}
function zSay(t,mood,o){if(!t)return;t=zFmt(t,o);sayText(t);ZS.talk=t.length*.024+.1;if(mood){ZS.mood=mood;ZS.mt=mood==='laugh'?1.3:mood==='sad'?1.8:2.2}const lz=shopM.userData.r.lz.userData.r.st;if(mood==='happy'||mood==='laugh')lz.happy=.7}
/* merce: riparazione se serve, arma solo a chi ha il blaster, uno o due oggetti (il primo sempre "buffo": li porta lui, docs/storia.md), e un pezzo che cambia
   secondo la strada: chiave se ci sono ancora varchi, scudo se arriva un boss, altrimenti il pacco chiuso */
function zItems(){const L=[],m=maxHP(),k=PL.coin*(1+.35*cycle),I=(id)=>{const q=RGI[id];return{k:'item',id,name:rgT(q.n),desc:rgT(q.d),base:Math.round(q.p*1.25*k),ic:'rg_'+id,col:q.col}};
 if(hp<m&&ZS.heal)L.push({k:'heal',name:$t('Riparazione scocca','Hull repair'),desc:$t('Ripristina metà della salute','Restores half your health'),base:Math.round(90*k),ic:'heal',col:0x7dffb0});
 const arm=!rgWeapon()&&rgArms()[0];if(arm){const W=WEAPONS[arm],l=wLv(arm),p=rgPrice(arm,l);L.push({k:'weapon',id:arm,lvl:l,name:`${W.name} Lv.${l}`,desc:W.desc,base:Math.round(Math.min(p,Math.max(p*.4,SV.coins*.9))),ic:arm,col:W.col})}
 /* 7.0.0 (richiesta utente): UN solo pezzo forte per sosta (l'arma se si ha solo il blaster, altrimenti un oggetto, spesso uno dei suoi "buffi"); il resto sono cose secondarie */
 if(!arm){const f=(Math.random()<.55?rgDrawF(1,[],'b')[0]:null)||rgDraw(1)[0];if(f)L.push(Object.assign(I(f),{top:1}))}else L[L.length-1].top=1;
 const S=[];if(!hasKey()&&run.sg.slice(run.si+1).some(s=>s.k==='strada'))S.push({k:'gadget',id:'chiave',name:keyName(),desc:$t('Apre i varchi sulla strada: oltre, i nemici valgono il triplo. Dura tutto il pianeta.','Opens the gates on the road: beyond them, enemies are worth triple. Lasts the whole planet.'),base:Math.round(110*PL.coin),ic:'key',col:0x37e0ff});
 for(const id of['scudo','over'])if(!ZB.pend[id]&&(id==='over'||zBossNext()))S.push({k:'boost',id,name:ZBD[id].name,desc:ZBD[id].desc,base:Math.round((id==='over'?105:77)*k),ic:id,col:ZBD[id].col});
 S.push({k:'box',id:'box',name:$t('Pacco chiuso','Sealed parcel','Paquete cerrado'),desc:$t('Quasi sempre c’è un oggetto. A volte essenze. A volte niente.','Almost always an item. Sometimes essence. Sometimes nothing.','Casi siempre hay un objeto. A veces esencia. A veces nada.'),base:Math.round(115*k),ic:'box',col:0xe8b060});
 rgMix(S);while(L.length<4&&S.length)L.push(S.pop());
 return L}
function zDet(it){if(it.done)return '';
 if(it.k==='item'){const I=RGI[it.id],at=I.a?`<p><em>${$t('ATTIVO','ACTIVE')}</em>${$t(`si ricarica con ${I.a} nemici`,`${I.a} kills recharge it`,`se recarga con ${I.a} enemigos`)}${run&&run.ac?'. '+$t('Sostituisce','Replaces')+' '+rgT(RGI[run.ac.id].n):''}</p>`:'',c=rgWith(it.id);return c.slice(0,1).map(x=>`<p><em class="cb">COMBO</em>${$t('con','with')} ${rgT(RGI[x.a===it.id?x.b:x.a].n)}: ${rgT(x.d)}</p>`).join('')+`<p class="zfam">${rfCard(it.id)}</p>`+at}
 if(it.k==='weapon'){const c=wCur(),l=(SV.weapons[c]||{lvl:1}).lvl;return `<p><em>${$t('TRASFORMA','TRANSFORMS')}</em>${WEAPONS[c].name} Lv.${l} → ${it.name}</p>`}
 if(it.k==='heal')return `<p><em>${$t('SALUTE','HEALTH')}</em>${Math.round(hp)} → ${Math.round(Math.min(maxHP(),hp+maxHP()*.5))} ${$t('su','of')} ${maxHP()}</p>`;
 return ''}
/* un cartellino per pezzo, appeso sotto l'oggetto (posizione: zPos); il bottone copre anche l'oggetto sopra */
function zItemsHTML(stagger){return shopItems.map((it,i)=>{const pr=zPrice(it),mk=zMk(it),tg=it.done?'':it.top&&it!==ZS.best&&!mk?`<i class="zm t">${$t('PEZZO FORTE','THE GOOD ONE','LO BUENO')}</i>`:it===ZS.best?`<i class="zk">${$t('CONSIGLIO','MY PICK')}</i>`:mk?`<i class="zm${mk==='fam'?' f':''}">${mk==='fam'?'3/3':'COMBO'}</i>`:'';
  return `<button type="button" class="zcl${it.done?' done':''}${ZS.sel===i?' sel':ZS.sel>=0?' off':''}${!it.done&&SV.coins<pr?' poor':''}" data-i="${i}" aria-pressed="${ZS.sel===i}" aria-label="${it.name}, ${it.done?$t('preso','bought'):pr+' '+$t('essenze','essence')}" style="--ic:${hex(it.col)};${stagger?`animation-delay:${.35+i*.12}s`:'animation:none'}"><span class="tg">${tg}<b${it.name.length>19?' class="lg"':''}>${it.name}</b><em>${it.done?$t('✓ PRESO','✓ BOUGHT'):`${it.hg?`<s>${NF(it.base)}</s>`:''}<i class="cn"></i>${NF(pr)}`}</em></span></button>`}).join('')}
/* segno: completa una famiglia (trasformazione) oppure fa combo con cio' che hai */
function zMk(it){if(it.k!=='item'||!run)return '';const g=RGI[it.id].g;if(RGF[g]&&!(run.tf||[]).includes(g)&&RF.n[g]===2&&!(RGI[it.id].a&&run.ac&&RGI[run.ac.id]&&RGI[run.ac.id].g===g))return 'fam';return rgWith(it.id).length?'combo':''}
/* un solo consiglio per volta, tra le cose che puoi pagare; ZS.why = motivo (battuta ZK.best e riga nella scheda) */
function zBest(){const f=hp/maxHP(),ok=shopItems.filter(it=>!it.done&&SV.coins>=zPrice(it)),F=t=>ok.find(t),L=[['heal',f<.45&&F(x=>x.k==='heal')],['weapon',F(x=>x.k==='weapon')],['fam',F(x=>zMk(x)==='fam')],['combo',F(x=>zMk(x)==='combo')],['heal',f<.75&&F(x=>x.k==='heal')],['shield',F(x=>x.k==='boost')]],r=L.find(q=>q[1]);ZS.best=r?r[1]:null;ZS.why=r?r[0]:''}
function zBossNext(){for(let i=run.si+1;i<run.sg.length;i++){const k=run.sg[i].k;if(k==='zarko')return false;if(ptBig(k))return true}return false}
const zWhy=()=>({heal:$t('Hai poca vita','Low on health'),weapon:$t('Hai solo il blaster','Blaster only'),fam:$t('Ti trasforma','Transforms you'),combo:$t('Fa combo','Makes a combo'),shield:$t('Boss in arrivo','Boss ahead')})[ZS.why]||'';
const ZFNG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 12.5V4.6a1.6 1.6 0 0 1 3.2 0V10h.4V8.700a1.6 1.6 0 0 1 3.2 0V10h.4V9.300a1.6 1.6 0 0 1 3.2 0v5.900c0 3.400-2.300 5.800-5.600 5.800h-1.400c-2 0-3.200-.8-4.300-2.300l-2.900-4a1.600 1.600 0 0 1 2.500-2z"/></svg>';
function zCard(){const it=ZS.sel>=0?shopItems[ZS.sel]:null;if(!it){const left=shopItems.some(x=>!x.done);return `<p class="zhint">${left?ZFNG:''}<span>${left?$t('Tocca quello che vuoi guardare','Tap whatever you want to look at','Toca lo que quieras mirar'):$t('Hai preso tutto. Bancone pulito.','You took everything. Clean counter.','Te lo has llevado todo. Mostrador limpio.')}</span></p>${ZS.best?`<p class="zrec"><em>ZARKO</em><span><b>${ZS.best.name}</b> ${zWhy()}</span></p>`:''}`}
 return `<div class="zdt" style="--ic:${hex(it.col)}"><div class="zx"><b>${it.name}</b><p>${it.desc}</p>${zDet(it)}</div></div>`}
/* tasti in basso: al bancone RIPARTI (grande) e merce nuova (piccolo); con un pezzo scelto INDIETRO, TRATTA e COMPRA (grande). RIPARTI mai accanto a un pezzo scelto */
function zFoot(){const it=ZS.sel>=0?shopItems[ZS.sel]:null,b=ui('zBuy'),h=ui('zHg');ui('rrB').hidden=ui('leaveB').hidden=!!it;ui('zBk').hidden=b.hidden=!it;h.hidden=!it||!!it.done;
 const c=zRerollCost(),r=ui('rrB');r.classList.toggle('poor',SV.coins<c);ui('rrC').textContent=c;r.setAttribute('aria-label',$t(`Rifornisci: merce nuova per ${c} essenze`,`Restock: new goods for ${c} essence`,`Reponer: mercancía nueva por ${c} de esencia`));if(!it)return;
 const pr=zPrice(it),miss=pr-SV.coins,mx=(it.hg||0)>=ZHM;h.disabled=!!ZS.off||mx;h.className='btn n'+(ZS.off||mx?0:ZS.nv);
 h.innerHTML=ZS.off?`<b>${$t('OFFESO','OFFENDED','OFENDIDO')}</b>`:mx?`<b>${$t('PREZZO MINIMO','LOWEST PRICE','PRECIO MÍNIMO')}</b>`:`<b>${$t('TRATTA','HAGGLE','REGATEA')}</b><span>−10%</span>`;
 b.disabled=!!it.done;b.classList.toggle('poor',!it.done&&miss>0);
 b.innerHTML=it.done?`<b>${$t('PRESO','BOUGHT')} ✓</b>`:miss>0?`<b>${$t('MANCANO','YOU NEED')}</b><span><i class="cn"></i>${NF(miss)}</span>`:`<b>${$t('COMPRA','BUY')}</b><span><i class="cn"></i>${NF(pr)}</span>`}
function zBack(){ZS.sel=-1;SND.tab();zAct();renderShop(false)}
/* il tuo stato: vita (con anteprima della riparazione), arma e oggetti; quelli che fanno combo col pezzo scelto si accendono e vengono per primi */
function zBarHTML(){const m=maxHP(),it=ZS.sel>=0?shopItems[ZS.sel]:null,up=it&&it.k==='heal'&&!it.done?Math.min(m,hp+m*.5):0,w=rgWeapon()||'blaster',W=WEAPONS[w],pt=it&&it.k==='item'&&!it.done?rgWith(it.id).map(c=>c.a===it.id?c.b:c.a):[];
 const ow=(run.ac&&RGI[run.ac.id]?[run.ac.id]:[]).concat(run.it||[]).filter(k=>RGI[k]).sort((a,b)=>pt.includes(b)-pt.includes(a)),MX=6,sh=ow.length>MX?ow.slice(0,MX-1):ow;
 return `<div class="zhp${hp<m*.45?' low':''}" role="img" aria-label="${$t('Salute','Health')} ${Math.round(hp)}/${m}"><i class="up" style="transform:scaleX(${(up/m).toFixed(3)})"></i><i style="transform:scaleX(${clamp(hp/m,0,1).toFixed(3)})"></i><b>${up?`${Math.round(hp)} → ${Math.round(up)}`:`${Math.round(hp)}/${m}`}</b></div><span class="zow">`+
 `<span class="w" style="--c:${hex(W.col)}" title="${W.name}">${icW(w)}<small>Lv.${(SV.weapons[w]||{lvl:1}).lvl}</small></span>`+sh.map(k=>`<span class="${pt.includes(k)?'hl':''}" style="--c:${rgHex(RGI[k].col)}" title="${rgT(RGI[k].n)}">${rgIcon(RGI[k].ic)}</span>`).join('')+(ow.length>MX?`<span class="n">+${ow.length-MX+1}</span>`:'')+'</span>'}
function zRerollCost(){return Math.max(1,Math.ceil((40+35*ZS.rr)*PL.coin))}
function zClick(e){const card=e.target.closest('.zcl');if(!card||ZS.rg>0)return;audio();const i=+card.dataset.i,it=shopItems[i];if(!it)return;
 /* il tocco mostra soltanto; ritoccare lo stesso pezzo lo rimette giu' */
 if(ZS.sel===i){zBack();return}if(it.done&&it.k!=='box')return;ZS.sel=i;SND.tab();SND.mk('show');zAct();
 if(!it.done)zSay(!SV.hgT&&!ZS.off?(SV.hgT=1,zPick(ZK.hgHint)):it===ZS.best?zPick(ZK.best[ZS.why]):zPitch(it),'show');renderShop(false)}
/* TRATTATIVA. ZS.lim = quante volte cede in questa sosta (2-5, segreto), ZS.nv = quanto e' nervoso (0 calmo, 1 seccato, 2 fuma): si legge dal corpo e dal tasto */
function zHaggle(){const it=ZS.sel>=0?shopItems[ZS.sel]:null;if(state!=='shop'||ZS.rg>0||!it||it.done)return;audio();zAct();const b=ui('zHg');
 if(ZS.off){retrig(b,'no');SND.mk('huff');zSay(zPick(ZK.hgNo));return}if((it.hg||0)>=ZHM){retrig(b,'no');SND.deny();zSay(zPick(ZK.hgMax),'sad');return}
 if(ZS.hg>=ZS.lim){ZS.off=1;ZS.nv=0;
  if(Math.random()<.35){it.hg=Math.min(ZHM+1,(it.hg||0)+2);zSay(zPick(ZK.hgLuck),'sad');SND.mk('cash');retrig(ui('sCw'),'pop')}
  else{for(const x of shopItems)x.hg=0;zRageGo();zSay(zPick(ZK.hgBust))}
  zBest();renderShop(false);return}
 ZS.hg++;it.hg=(it.hg||0)+1;const l=ZS.lim-ZS.hg;ZS.nv=l<=0?2:l===1?1:0;shopM.userData.r.lz.userData.r.st.poke=.45;
 zSay(zPick(l<=0?ZK.hgLast:l===1?ZK.hgWarn:ZK.hgOk),l<=0?'':l===1?'think':'laugh');if(l<=0){ZS.mt=0;SND.mk('huff')}else SND.mk('tap');zBest();renderShop(false);retrig(ui('zBuy'),'pop')}
function zBuyIt(){const i=ZS.sel,it=shopItems[i],b=ui('zBuy');if(state!=='shop'||!it||it.done||ZS.rg>0)return;audio();const pr=zPrice(it);
 zAct();if(SV.coins<pr){retrig(b,'no');SND.deny();zSay(zPick(ZK.poor),'sad',{manca:pr-SV.coins});return}
 spendC(pr);SND.buy();SND.mk('cash');it.done=true;let say=zPick(ZK.buy[it.k]||ZK.buy.item),keep=false;
 if(it.k==='heal'){hp=Math.min(maxHP(),hp+maxHP()*.5);ZS.heal=0}
 else if(it.k==='item'){SV.zb[it.id]=1;rgGive(it.id,1)}
 else if(it.k==='gadget')SV.keys[SV.planet]=1;
 else if(it.k==='boost')ZB.pend[it.id]=1;
 else if(it.k==='box'){keep=true;const r=Math.random(),id=r<.62&&rgDraw(1,shopItems.map(x=>x.id))[0];
  if(id){const q=RGI[id];SV.zb[id]=1;rgGive(id,1);it.name=rgT(q.n);it.desc=rgT(q.d);it.col=q.col;it.got={k:'item',id};say=zPick(ZK.boxIt)}
  else if(r<.87){const n=Math.round(it.base*2);SV.coins+=n;it.name=$t(`${NF(n)} essenze`,`${NF(n)} essence`,`${NF(n)} de esencia`);it.desc=$t('Erano di qualcuno. Adesso sono tue.','They were someone’s. Now they’re yours.','Eran de alguien. Ahora son tuyas.');it.got={k:'ess'};say=zPick(ZK.boxEs)}
  else{it.name=$t('Niente','Nothing','Nada');it.desc=$t('Solo carta da pacchi. Di ottima qualità.','Just wrapping paper. Top quality, though.','Solo papel de embalar. De gran calidad.');it.got={k:'no'};say=zPick(ZK.boxNo)}}
 shownCoins=SV.coins;if(SV.coins<pr*.15&&Math.random()<.4&&!keep)say=zPick(ZK.lastCoins);zSay(say,it.got&&it.got.k==='no'?'laugh':'happy');SND.mercHappy();
 zSold(i,it,keep);zBest();if(!keep)ZS.sel=-1;save();barDirty=true;renderShop(false);const nb=ui('items').querySelector(`.zcl[data-i="${i}"]`);if(nb)retrig(nb,'ok');retrig(ui('sCw'),'pop');
 /* arma: il blaster si trasforma davanti al giocatore, poi si torna al bancone */if(it.k==='weapon')wTake(it.id,()=>{state='shop';show('shop');renderShop(false)});
 /* il punto di ripresa segue ogni acquisto: chi chiude il gioco al bancone tiene cio' che ha pagato */runCk(cycle,1)}
function zReroll(){audio();zAct();if(ZS.rg>0)return;const c=zRerollCost(),btn=ui('rrB');if(SV.coins<c){retrig(btn,'no');SND.deny();zSay(zPick(ZK.poor),'sad',{manca:c-SV.coins});return}
 spendC(c);shownCoins=SV.coins;ZS.rr++;shopItems=zItems();ZS.sel=-1;zBest();zFill(.25);
 zSay(zPick(ZS.rr>=3?ZK.rerollMany:ZK.reroll),ZS.rr>=3?'laugh':'think');SND.mk('reroll');renderShop(true);retrig(ui('sCw'),'pop');runCk(cycle,1)}
function zOpen(){ZB.active={};shopM.userData.r.sgn.visible=false;/* i cartellini stanno al posto dell'insegna */zBst();Object.assign(ZS,{fk:0,px:0,sel:-1,rr:0,idle:0,nIdle:0,poke:0,rg:0,sulk:0,crook:0,hg:0,off:0,nv:0,heal:1,lim:2+Math.floor(Math.random()*4),tg:0});zInit();shopItems=zItems();zFill(.5);const g=zGreet();ZS.q=Array.isArray(g[2])?g[2].slice():[];zBest();if(ZS.why)ZS.q.push(zPick(ZK.best[ZS.why]));
 setTimeout(()=>{if(state==='shop')zSay(g[0],g[1])},350)}
function zLeave(say){shopM.userData.r.sgn.visible=true;ZB.active=ZB.pend;ZB.pend={};if(ZB.active.scudo){shield=Math.max(shield,Math.round(maxHP()*.45));SND.shieldUp();fx.ring(R.x,.05,0,0xffd76a,2.5,.6)}zBst();
 /* congedo: avvisa se riparti malconcio, altrimenti saluta (o commenta lo scudo preso) */
 const bl=hp<maxHP()*.35&&shopItems.some(x=>x.k==='heal'&&!x.done)?ZK.byeLow:ZB.active.scudo&&Math.random()<.6?ZK.byeBoost:ZK.bye;
 toast('Zarko: '+$t('«','“')+(say||zFmt(zPick(bl)))+$t('»','”'))}
function zBst(){const el=ui('bst');if(!el)return;const ks=Object.keys(ZB.active).filter(k=>ZB.active[k]&&ZBD[k]);el.innerHTML=ks.map(k=>`<span class="bq" style="--bc:${hex(ZBD[k].col)}" title="${ZBD[k].name}">${icW(k)}</span>`).join('');el.hidden=!ks.length}
/* --- i quattro vassoi sul bancone: noce, ottone, velluto e un anello di luce del colore del pezzo --- */
const ZDISP={y:1.73,z:1.12,h:.34,s:.6};
function zInit(){if(ZS.sl)return;const r=shopM.userData.r,brass=ZM(0xffc83d,.32,.4);ZS.sl=[];
 for(let i=0;i<4;i++){const p=new THREE.Group();p.position.set(0,ZDISP.y,ZDISP.z);r.body.add(p);P('cyl',ZM(0x2e1810,.6),.6,.05,.6,0,.025,0,p);P('cyl',ZM(0x6a2238,.95),.5,.02,.5,0,.055,0,p);const ring=P('tor',brass,.58,.58,1.3,0,.055,0,p);ring.rotation.x=Math.PI/2;castAll(p);
  const rim=P('tor',new THREE.MeshBasicMaterial({color:0xff9a2a,opacity:ZMK}),.5,.5,.8,0,.068,0,p);rim.rotation.x=Math.PI/2;const gl=P('cyl',ADDM(0xff9a2a),.46,.004,.46,0,.07,0,p);gl.material=gl.material.clone();gl.material.opacity=.25;
  const pv=new THREE.Group();p.add(pv);ZS.sl.push({p,rim,gl,pv,t:-9,k:0,out:0,land:1,it:null,tx:-1,ty:-1})}}
function zModel(it){const g=new THREE.Group();if(it.k==='item'){RGD[it.id](g);return g}
 if(it.k==='weapon'){g.add(weaponModel(it.id,it.lvl));return g}
 if(it.k==='box'){const c=ZM(0xc08a40,.9),d=ZM(0x8a4f28,.9),s=ZM(0xff6a3d,.7);P('box',c,.62,.46,.5,0,0,0,g);P('box',d,.64,.03,.52,0,.1,0,g);P('box',s,.09,.48,.52,0,0,0,g);P('box',s,.64,.48,.09,0,0,0,g);for(const q of[-1,1]){const b=P('tor',s,.2,.13,.5,q*.09,.28,0,g);b.rotation.z=q*.5}P('box',ZM(0xfff6e6,.8),.16,.14,.01,.18,-.06,.256,g).rotation.z=.12;P('box',ZM(0x140a07,.8),.03,.07,.012,.18,-.045,.258,g);P('box',ZM(0x140a07,.8),.03,.02,.012,.18,-.105,.258,g);return g}
 if(it.k==='ess'){for(let i=0;i<7;i++)P('oct',ZG(i%2?0x6a7aff:0xfff6e6),.16,.26,.16,Math.cos(i*.9)*.2*(i>0),(i%3)*.1,Math.sin(i*.9)*.2*(i>0),g);return g}
 if(it.k==='no'){for(let i=0;i<5;i++)P('dode',ZM(i%2?0xc08a40:0x8a4f28,.9),.22,.16,.2,Math.cos(i*1.26)*.2,0,Math.sin(i*1.26)*.16,g).rotation.set(i,i*2,0);return g}
 if(it.k==='heal'){/* cassetta degli attrezzi: croce verde, maniglia, chiave inglese che spunta */const b=ZM(0xfff6e6,.7),d=ZM(0x2a8a9a,.6),m=ZM(0xe8b060,.35,.4),v=ZM(0x3aa05c,.6);P('box',b,.7,.34,.38,0,-.06,0,g);P('box',d,.74,.1,.42,0,.13,0,g);P('box',d,.74,.05,.42,0,-.23,0,g);P('box',v,.09,.24,.02,0,-.06,.2,g);P('box',v,.24,.09,.021,0,-.06,.2,g);for(const s of[-1,1]){P('box',m,.05,.14,.06,s*.15,.23,0,g);P('box',m,.06,.09,.02,s*.25,.12,.215,g)}P('box',m,.35,.05,.07,0,.31,0,g);const w=new THREE.Group();w.position.set(.27,.28,-.06);w.rotation.z=-.5;g.add(w);P('box',ZM(0x7fd0c8,.35,.4),.06,.3,.04,0,0,0,w);P('tor',ZM(0x7fd0c8,.35,.4),.15,.15,.6,0,.2,0,w);return g}
 if(it.k==='gadget'){P('tor',GL(0x37e0ff),.36,.36,1.2,-.14,0,0,g);P('box',MS(0x8b93a1),.42,.07,.07,.1,0,0,g);P('box',MS(0x8b93a1),.07,.12,.07,.22,-.06,0,g);return g}
 const col=ZBD[it.id].col;P('cyl',MS(0xdfe6f2),.3,.46,.3,0,0,0,g);P('cyl',GL(col),.32,.12,.32,0,.02,0,g);P('cyl',MS(0x2b2f36),.2,.08,.2,0,.27,0,g);P('sph',GL(col),.12,.12,.12,0,.34,0,g);return g}
const ZBX=new THREE.Box3(),ZBV=new THREE.Vector3(),ZBC=new THREE.Vector3();
/* tutti i pezzi hanno lo stesso ingombro: quello che cambia e' la forma, non la grandezza */
function zSet(s,it){while(s.pv.children.length)s.pv.remove(s.pv.children[0]);const m=zMark(castAll(zModel(it)));m.updateMatrixWorld(true);ZBX.setFromObject(m);ZBX.getSize(ZBV);ZBX.getCenter(ZBC);m.position.sub(ZBC);const w=new THREE.Group();w.add(m);w.scale.setScalar(ZDISP.s/Math.max(ZBV.x,ZBV.y*1.05,ZBV.z,.01));s.pv.add(w);s.pv.rotation.set(0,rnd(-.4,.4),0);
 s.rim.material.color.setHex(it.col).multiplyScalar(HG);s.gl.material.color.setHex(it.col)}
function zFill(d){const n=shopItems.length;ZS.sl.forEach((s,i)=>{const it=shopItems[i];s.p.visible=!!it;s.it=it;if(!it)return;s.p.position.x=(i-(n-1)/2)*(n>3?.83:.98);s.t=-d-i*.13;s.land=0;s.k=0;s.out=0;s.tx=-1;zSet(s,it)})}
/* venduto: il pezzo salta verso il rover; le essenze vanno a Zarko, che le prende al volo con la lingua. Il pacco invece si apre sul posto */
function zSold(i,it,keep){const s=ZS.sl[i];if(!s)return;const p=ZBV;s.pv.getWorldPosition(p);fx.flash(p.x,p.y,p.z,0xffffff,1.6,.2);fx.spark(p.x,p.y,p.z,0xffe23a,14,4,{scroll:0});ZS.tg=.55;ZS.tgx=s.p.position.x;
 const q=ZBC;shopM.userData.r.lz.userData.r.head.getWorldPosition(q);q.y+=.05;q.z+=.55;for(let k=0;k<(SV.fx?14:7);k++){const L=.32+k*.018,x=p.x+rnd(-.2,.2),y=p.y+rnd(-.1,.3);FXG.add({x,y,z:p.z,vx:(q.x-x)/L,vy:(q.y-y)/L+2.2*L,vz:(q.z-p.z)/L,g:4.4,life:L,s0:.07,s1:.04,c:CC(k%2?0x8a7cff:0xe8dcff),scroll:0})}
 if(keep){zSet(s,Object.assign({col:it.col},it.got));s.t=.3;s.land=1}else s.out=.001;shopM.userData.r.regT=1.1;SND.mk('sold')}
const zTmp=new THREE.Vector3();
/* cartellini: seguono i vassoi sullo schermo, si scrive nel DOM solo se cambia il pixel */
function zPos(){const L=ui('items').children;for(let i=0;i<L.length;i++){const s=ZS.sl[i];if(!s||!s.it)continue;s.p.getWorldPosition(zTmp);zTmp.z+=.34;zTmp.y+=.0;zTmp.project(camera);const x=Math.round((zTmp.x+1)/2*APP.w),y=Math.round((1-zTmp.y)/2*APP.h);if(x!==s.tx||y!==s.ty||s.el!==L[i]){s.tx=x;s.ty=y;s.el=L[i];L[i].style.transform=`translate(${x}px,${y}px)`}}}
function zSlots(dt){if(!ZS.sl)return;/* primo atterraggio: i vassoi nascono all'apertura (zInit). Senza questo controllo il fotogramma si interrompeva e l'immagine restava ferma */const u0=ZS.sel;let px=0;ZS.sl.forEach((s,i)=>{if(!s.it||!s.p.visible)return;s.t+=dt;const on=u0===i;if(on)px=s.p.position.x;s.k=damp(s.k,on?1:0,9,dt);const k=s.k,t=s.t;s.gl.material.opacity=(.16+.05*Math.sin(T*3+i))*(1+k*1.6);s.rim.scale.setScalar(.5);
  if(s.out){s.out+=dt;const u=Math.min(1,s.out/.5);s.pv.visible=u<1;s.pv.position.set(0,ZDISP.h+Math.sin(u*Math.PI*.8)*.9-u*1.1,u*u*4.2);s.pv.rotation.y+=dt*9;s.pv.scale.setScalar(1.3-u*.5);s.rim.visible=s.gl.visible=u<.2;return}
  s.rim.visible=s.gl.visible=true;s.pv.visible=t>0;if(t<=0)return;const u=Math.min(1,t/.5),ob=u<.36?7.56*u*u:u<.73?7.56*(u-.545)**2+.75:u<.91?7.56*(u-.82)**2+.94:7.56*(u-.955)**2+.985;
  if(!s.land&&u>.34){s.land=1;s.p.getWorldPosition(zTmp);fx.spark(zTmp.x,zTmp.y+.1,zTmp.z,s.it.col,5,1.8,{scroll:0});SND.mk('tap')}
  s.pv.position.set(0,ZDISP.h+1.7*(1-ob)+k*(.1+Math.sin(T*2.4)*.02),k*.1);s.pv.scale.setScalar((1+.16*k)*(1-.1*ZS.fk*(1-k)));if(k>.02)s.pv.rotation.y+=dt*1.5*k;else s.pv.rotation.y=damp(s.pv.rotation.y,Math.sin(T*.8+i*1.7)*.35,3,dt)});
 ZS.fk=damp(ZS.fk||0,u0>=0&&!ZS.rg?1:0,5,dt);ZS.px=damp(ZS.px||0,px,6,dt)}
/* SFURIATA (richiesta utente): al 7o colpetto Zarko si arrabbia. Carica (gonfia la gola, cresta e collare dritti), 4 pugni sul bancone
 (occhialoni che saltano e restano storti, sbuffi di vapore dalla testa), soffio da geco verso la camera, poi si gira dall'altra parte
 a braccia conserte e resta offeso (ZS.sulk). Scrive per ultimo sulle pose (dopo rigLizard e gli umori). */
const ZRV=new THREE.Vector3(),ZRT=3.6;
function zRageGo(){ZS.rg=ZRT;ZS.rgT=0;ZS.rgN=0;ZS.crook=1;ZS.sulk=9;ZS.mt=0;ZS.mood='';SND.mk('rage');HAPT.play&&HAPT.play([12,40,12])}
function zSteam(r,n,k){r.head.getWorldPosition(ZRV);for(let i=0;i<n;i++){const sd=i%2?1:-1;FXG.add({x:ZRV.x+sd*rnd(.22,.34),y:ZRV.y+rnd(.1,.25),z:ZRV.z+rnd(-.05,.1),vx:sd*rnd(.5,1.2)*k,vy:rnd(.8,1.5)*k,vz:rnd(0,.3),life:rnd(.4,.6),s0:.05*k,s1:.15*k,str:.2,c:CC(0xa8a29a)})}}
function zAngry(r,dt,k){const D=(o,q,v,sp)=>o[q]=damp(o[q],v,sp||12,dt);
 r.brows.forEach((b,i)=>{const sd=i?1:-1;D(b.rotation,'z',-sd*.5*k);D(b.position,'y',.46-.05*k)});
 r.lids.forEach(l=>D(l.rotation,'x',.25*k,14));r.eyes.forEach(e=>e.scale.y=1-.38*k);
 r.crest.forEach((c,i)=>c.rotation.x=-.5-.55*k+Math.sin(T*9-i)*.05*k)}
function zRage(dt,lz,r){
 const D=(o,q,v,sp)=>o[q]=damp(o[q],v,sp||10,dt),A=r.arms,F=r.fore;
 if(ZS.rg>0){ZS.rg-=dt;ZS.rgT+=dt;const t=ZS.rgT;zAngry(r,dt,1);ZS.mt=0;
  r.tail.forEach((q,i)=>{q.rotation.y=Math.sin(T*17-i*.8)*.85;q.rotation.x=-.1});
  if(t<.45){const u=t/.45;r.torso.scale.set(1+.07*u,1+.05*u,1+.09*u);D(r.head.rotation,'x',-.32);D(r.head.rotation,'y',0);D(lz.rotation,'y',0);
   A.forEach((a,i)=>{D(a.rotation,'x',-2.5,9);D(a.rotation,'z',(i?1:-1)*.3,9)});F.forEach(f=>D(f.rotation,'x',-.5,9));
   r.frills.forEach((f,i)=>{f.scale.setScalar(.85+1.05*u);f.rotation.y=(i?-1:1)*.55*u})}
  else if(t<1.85){const q=(t-.45)/.35,n=Math.floor(q),ph=q-n,up=ph<.45;
   if(n>ZS.rgN-1&&!up&&n<4&&ZS.rgN<=n){ZS.rgN=n+1;SND.mk('slam');shake(.18);zSteam(r,6,1);if(n===0)ZS.gp=.5;HAPT.play&&HAPT.play([18])}
   const s=up?0:Math.exp(-(ph-.45)*14);lz.position.y=1.75+(up?.06*Math.sin(ph/.45*Math.PI):-.07*s);
   A.forEach((a,i)=>{D(a.rotation,'x',up?-2.35:-.5,up?9:30);D(a.rotation,'z',(i?1:-1)*(up?.3:.18),14)});F.forEach(f=>D(f.rotation,'x',up?-.6:-.15,up?9:30));
   r.head.rotation.x=up?-.25:.2*s;r.head.rotation.z=Math.sin(T*31)*.05;r.jaw.rotation.x=.3*Math.abs(Math.sin(T*12));
   r.torso.scale.set(1.07,1.05,1.09);r.frills.forEach((f,i)=>{f.scale.setScalar(1.9);f.rotation.y=(i?-1:1)*.55})}
  else if(t<2.6){const u=(t-1.85)/.75;if(ZS.rgN<5){ZS.rgN=5;SND.mk('hiss');zSteam(r,10,1.4)}
   D(lz.position,'z',.68,8);D(r.torso.rotation,'x',.32,8);D(r.head.rotation,'x',-.08,8);r.head.rotation.z=Math.sin(T*40)*.04;
   A.forEach((a,i)=>{D(a.rotation,'x',-1.15,10);D(a.rotation,'z',(i?1:-1)*1.05,10)});F.forEach(f=>D(f.rotation,'x',-.9,10));
   r.jaw.rotation.x=.5*Math.min(1,u*5);r.tongue.scale.z=Math.max(.001,Math.abs(Math.sin(T*26))*1.1);
   r.torso.scale.set(1.07,1.05,1.09);r.frills.forEach((f,i)=>{f.scale.setScalar(2.1+.1*Math.sin(T*30));f.rotation.y=(i?-1:1)*.65})}
  else{if(ZS.rgN<6){ZS.rgN=6;SND.mk('huff')}D(r.torso.scale,'x',1);D(r.torso.scale,'y',1);D(r.torso.scale,'z',1);D(lz.position,'z',.45,6);D(r.torso.rotation,'x',0,6)}
  if(ZS.rg<=0){ZS.rg=0}}
 if(!ZS.rg&&ZS.sulk>0){const cut=ZS.mt>0&&ZS.mood&&ZS.mood!=='sad';ZS.sulk-=dt;if(cut)ZS.sulk=0;
  const k=Math.min(1,ZS.sulk/.6);zAngry(r,dt,.75*k);
  /* offeso: si gira, braccia conserte, mento in su, ogni tanto uno sbuffo */
  D(lz.rotation,'y',.72*k,4);D(r.head.rotation,'y',.38*k,5);D(r.head.rotation,'x',-.28*k,5);
  if(k>.05){A.forEach((a,i)=>{D(a.rotation,'x',-1.05,7);D(a.rotation,'z',(i?-1:1)*.62,7)});F.forEach(f=>D(f.rotation,'x',-1.75,7));
   r.tail.forEach((q,i)=>q.rotation.y=Math.sin(T*6-i*.7)*.35);ZS.huf-=dt;if(ZS.huf<=0){ZS.huf=rnd(1.6,2.8);zSteam(r,2,.7);SND.mk('huff')}}}
 else if(!ZS.rg)D(lz.rotation,'y',0,5);
 /* occhialoni: saltano al primo pugno e ricadono storti */
 if(ZS.crook){ZS.gp=Math.max(0,(ZS.gp||0)-dt);const j=ZS.gp>0?Math.sin((1-ZS.gp/.5)*Math.PI):0;r.gog.rotation.x+=-.35*j;r.gog.rotation.z=damp(r.gog.rotation.z,ZS.gp>0?.45*j:.17,10,dt)}
}
function zkRig(dt){const lz=shopM.userData.r.lz,r=lz.userData.r;zIdle(dt);
 zSlots(dt);zPos();
 /* guarda il pezzo scelto (testa, pupille); quando tratti il corpo dice quanta pazienza resta */
 {const st=r.st,on=ZS.sel>=0;st.lx=damp(st.lx||0,on?ZS.px*.035:0,8,dt);if(on&&!ZS.rg&&ZS.mt<=0)r.head.rotation.y=damp(r.head.rotation.y,ZS.px*.42,7,dt),r.head.rotation.x=damp(r.head.rotation.x,.2,7,dt)}
 if(ZS.talk>0){ZS.talk-=dt;r.jaw.rotation.x=.24*Math.abs(Math.sin(T*22))*(.6+.4*Math.sin(T*7))}
 if(ZS.mt>0){ZS.mt-=dt;const k=1-Math.exp(-12*dt),m=ZS.mood;
  if(m==='sad'){r.head.rotation.x=lerp(r.head.rotation.x,.38,k);r.head.rotation.y=Math.sin(T*5)*.3;r.arms.forEach((a,i)=>{a.rotation.z=lerp(a.rotation.z,(i?.05:-.05),k);a.rotation.x=lerp(a.rotation.x,.2,k)});r.eyes.forEach(e=>e.scale.y=.45);r.tail.forEach(t=>t.rotation.x=-.25)}
  else if(m==='think'){r.arms[1].rotation.x=lerp(r.arms[1].rotation.x,-1.9,k);r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,.7,k);r.head.rotation.z=lerp(r.head.rotation.z,.25,k);r.head.rotation.x=lerp(r.head.rotation.x,-.15,k)}
  else if(m==='show'){/* indica proprio quel pezzo, col braccio dalla sua parte */const q=ZS.px>=0?1:0,sd=q?1:-1,w=Math.min(1,Math.abs(ZS.px)/1.2);r.arms[q].rotation.z=lerp(r.arms[q].rotation.z,sd*(.15+.75*w),k);r.arms[q].rotation.x=lerp(r.arms[q].rotation.x,-.95+.25*w,k);r.fore[q].rotation.x=lerp(r.fore[q].rotation.x,-.45,k);r.head.rotation.y=lerp(r.head.rotation.y,ZS.px*.45,k);r.torso.rotation.y=lerp(r.torso.rotation.y,ZS.px*.16,k)}
  else if(m==='laugh'){r.torso.rotation.z=Math.sin(T*28)*.06;r.head.rotation.x=lerp(r.head.rotation.x,-.35,k);r.jaw.rotation.x=.34*Math.abs(Math.sin(T*16));r.arms.forEach((a,i)=>a.rotation.z=lerp(a.rotation.z,(i?1:-1)*1.2,k))}
  else if(m==='wave'){r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,2.3+Math.sin(T*13)*.35,k);r.arms[1].rotation.x=-.2}
  if(ZS.mt<=0)ZS.mood=''}
 else{r.torso.rotation.y=damp(r.torso.rotation.y,0,6,dt);r.torso.rotation.z=damp(r.torso.rotation.z,0,8,dt);r.eyes.forEach(e=>{if(e.scale.y<.5)e.scale.y=1})}
 if(ZS.nv&&!ZS.rg&&!ZS.sulk&&!ZS.off){const n=ZS.nv;zAngry(r,dt,n>1?1:.45);r.frills.forEach((f,i)=>{f.scale.setScalar(damp(f.scale.x,n>1?1.6+.07*Math.sin(T*24):1.2,9,dt))});r.tail.forEach((q,i)=>q.rotation.y=Math.sin(T*(n>1?15:8)-i*.8)*(n>1?.7:.45));
  if(n>1){r.torso.scale.x=1.05+.02*Math.sin(T*11);r.head.rotation.z=Math.sin(T*36)*.022;ZS.st-=dt;if(ZS.st<=0){ZS.st=.42;zSteam(r,4,1)}}}
 if(ZS.tg>0){ZS.tg-=dt;const u=1-Math.max(0,ZS.tg)/.55,v=E.bell(Math.min(1,u));r.tongue.scale.set(1.5,1.5,.001+3.2*v);r.tongue.rotation.y=Math.sin(u*9)*.12*v;r.jaw.rotation.x=.42*v;if(ZS.tg<=0){r.tongue.scale.set(1,1,.001);r.tongue.rotation.y=0}}
 zRage(dt,lz,r);if(CZ.on)czTick(dt,lz,r);
}
