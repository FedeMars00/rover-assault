//@@DATA
//@@CODE
/* ================= MERCANTE ZARKO: dialoghi, anteprima, fedeltà, scorte ================= */
const ZBD={
 scudo:{name:'Scudo d’emergenza',desc:'Riparti con uno scudo che assorbe i colpi',price:110,col:0xffd76a},
 oro:{name:'Patto d’essenza',desc:'I nemici distrutti valgono ×1,5 essenze fino alla prossima sosta',price:150,col:0xcbb8ff},
 kit:{name:'Kit di salvataggio',desc:'Sotto il 20% di salute ti ripara del 40%, una volta',price:130,col:0x7dffb0},
 over:{name:'Overclock',desc:'Cadenza di fuoco +25% fino alla prossima sosta',price:170,col:0xff6ec7},
};
Object.assign(ICON,{
 scudo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="M12 8v8M8 12h8"/></svg>',
 oro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M12.500 9c2 2.700 3 4.200 3 5.700a3 3 0 0 1-6 0c0-1.500 1-3 3-5.700z"/></svg>',
 kit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="1"/><path d="M9 7V4h6v3M12 10v7M8.5 13.5h7"/></svg>',
 over:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 13 4-5"/><circle cx="12" cy="13" r="1.4" fill="currentColor"/></svg>',
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 7h7l-5.5 4.5 2 7.5L12 16.5 5.5 21l2-7.5L2 9h7z"/></svg>',
});
/* Battute di Zarko. Segnaposto: {boss} {zona} {pianeta} {arma} {armatura} {giro} {essenze} {manca} {nemici} {oggetto}.
   Ogni elenco e' una scelta casuale che evita le ultime frasi dette (zPick). */
const ZK={
 first:['Benvenuto a bordo dell’Astringuito! Sono Zarko. Vengo da lontano: un altro universo, per capirci. Tocca un oggetto e te lo metto sul bancone.',
  'Le scorte, come lo scudo, valgono fino alla prossima sosta. Gli oggetti ti restano fino alla fine della corsa.',
  'Più spendi, più sconto ti faccio. Lo so: sono troppo buono per questo mestiere.'],
 /* prima sosta su ogni pianeta: cosa aspettarsi dai nemici del posto */
 plFirst:['Robigo, la vecchia miniera Halvar. Le macchine lavorano ancora: solo che adesso lavorano contro di te.',
  'Manes! Qui tutto quello che ti colpisce ti gela qualcosa: i cingoli, l’arma, l’umore.',
  'Persona: ogni pianta vuole morderti o scioglierti. Occhio all’acido: ti corrode la corazza.',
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
 zone:{'Fonderia sepolta':'La fonderia sepolta cola ancora metallo. Per chi, non si sa. Io non chiedo.','Ponte dei relitti':'Sotto i relitti, occhio alla testa. Io ci ho perso un’insegna.','Lago sottile':'Ghiaccio sottile. Io peso poco. Tu, meno poco.','Grotta dell’aurora':'Un’aurora dentro una grotta. Non chiedermi come. L’ingresso è gratis, per ora.','Radici giganti':'Quelle radici c’erano prima della strada. E ci saranno dopo.','Palude luminosa':'Nella palude brilla tutto. Anche quello che ti vuole mangiare.','Orlo del cratere':'Siamo sull’orlo del cratere. Vista splendida, assicurazione pessima.','Foresta di cenere':'Era una foresta. Adesso è un ricordo con le radici.','Mare capovolto':'Il mare è di sopra. Se piove, è un problema.','Pioggia di stelle':'Esprimi un desiderio. Io chiedo sempre clienti.','Dune di ruggine':'Le dune di ruggine cantano col vento. Stonate, ma cantano.','Canyon rosso':'Nel canyon rosso l’eco ripete i prezzi. Due volte. Comodo, no?',
  'Cimitero di rottami':'Il cimitero di rottami: metà della mia merce viene da qui. L’altra metà ci finirà.','Tempesta di sabbia':'Con questa tempesta non vedi a due corsie. Tieni gli occhi sui cerchi rossi.',
  'Distese di brina':'Le distese di brina sembrano tranquille. Sembrano.','Bufera':'Bufera! Ho legato il bancone al ponte. E me al bancone.',
  'Ghiacciaio':'Il ghiacciaio scricchiola. Non è un buon segno, ma fa atmosfera.','Bosco di ghiaccioli':'Nel bosco di ghiaccioli ogni ramo è una lancia. Guida dritto.',
  'Sottobosco':'Nel sottobosco le spore si attaccano a tutto. Pure alle battute.','Giungla profonda':'Giungla profonda: liane, felci e cose che ti guardano dal buio. Se qualcosa brilla, non toccarlo.',
  'Palude acida':'Palude acida: qui si sciolgono pure le lamiere. Non fermarti nelle pozze!','Foresta fitta':'Foresta fitta: le cose ti arrivano addosso dai lati. Tieni le corsie libere.',
  'Campi di basalto':'Campi di basalto: i massi qui rotolano da soli. A volte verso di te.','Fiumi di lava':'Fiumi di lava, panorama splendido. Non sporgerti per la foto.',
  'Bocche vulcaniche':'Le bocche vulcaniche sputano lapilli. Dove vedi il cerchio rosso, non restare.','Colonnato nero':'Il colonnato nero: pietra antica, fuoco nuovo. Io vendo entrambi.',
  'Riva lilla':'Un oceano intero di essenza. Ho provato a metterlo in bottiglia: è tornato indietro da solo.','Campo delle fontane':'Vedi quelle colonne di luce? È l’oceano che si sfoga. Anche a me capita, ma con meno stile.',
  'Cielo spezzato':'Senti come crepita il cielo? Quei fili di fuoco cadono da giorni. Ho chiuso l’ombrellone, per sicurezza.','Arcipelago sospeso':'Arcipelago sospeso: isole che galleggiano nel nulla. Come i miei margini di guadagno.'},
 /* boss appena battuto */
 boss:[['Fameterna in pezzi! Quella punta di trivella la rivendo come cavatappi. Molto grande.','Hai battuto Fameterna? Ho sentito tremare le dune fin qui e ho rovesciato il cocktail.','Niente più verme sotto la sabbia. Le dune di Robigo ringraziano. Io pure: tonnellate di rottame di prima scelta.'],
  ['Candore è andato in frantumi davanti a te! Ho i brividi, e non per il freddo.','Hai abbattuto Candore? Raccogli pure le schegge: le uso come ghiaccio nei cocktail.','Candore si è chiuso per sempre. Manes stanotte dormirà più tranquillo. Io no: troppo entusiasmo.'],
  ['Dilago si è asciugato. Tu no: hai qualcosa di rosa sui cingoli.','Hai battuto Dilago? Dimmi solo che non ne hai portato un pezzo a bordo. Guarda bene.','Persona respira di nuovo. Io ho comunque disinfettato il bancone. Due volte.'],
  ['Deriva si è fermato. Direi ‘riposa in pace’, ma ci ha già provato una volta.','Hai battuto Deriva? Quelle ali... una volta erano pannelli solari, sai? Un drink? A me serve.','Il vento nero si è calmato. Favilla sembra quasi silenziosa. Quasi: sento ancora un battito. Sarà il mio.'],
  ['Numen è caduto. Di nuovo. Stavolta però credo che resti giù. Credo.','Quella ninna nanna... mia nonna la cantava uguale. E mia nonna era di un altro universo. Come fa a saperla?','Hai fatto smettere di cantare una stella. Non so se offrirti da bere o chiedere scusa a nome dell’universo.']],
 /* situazioni */
 dry:['Tutte le armi a secco! Così non vai da nessuna parte: scheda MUNIZIONI, subito.','Clic, clic, clic. Il suono più triste dell’universo. Ricarica, cingolato!'],
 dryCur:['La tua {arma} è scarica. O la ricarichi o la cambi, ma così non spara.','Hai la {arma} vuota. Bel ferro da guardare, poco utile da usare.'],
 lowAmmo:['La {arma} è quasi a secco. Un pieno adesso costa meno di un funerale dopo.','Munizioni della {arma} in riserva. Te lo dico da amico. Da amico che vende munizioni.'],
 lowhp:['Sei ridotto a un colabrodo. La riparazione della scocca ti salverebbe la pelle.','Scintille e fumo... Curati prima di ripartire, cingolato.',
  'Ti si vedono i cavi. Una riparazione e torni presentabile.','Con quella salute anche un moscerino ti spaventa. Ripara, dai.'],
 crit:['Sei quasi a pezzi! Prima la riparazione, poi gli acquisti. Fidati.','Quella spia rossa lampeggia per te. Riparazione della scocca, adesso.'],
 status:{gelo:'Hai ancora il ghiaccio nei cingoli: sterzerai tardi per un po’.',torpore:'Sei ancora intorpidito. Uscirai lento dalle curve, attento.',visco:'Hai la linfa sui cingoli. Che schifo. Si stacca da sola, tranquillo.',
  fuoco:'Stai ancora fumando! Spegniti prima di toccare la merce.',veleno:'Il veleno è ancora in circolo. Durerà poco, ma ti farà male.',spine:'Hai degli aculei piantati nella scocca. Te li togli tu o te li faccio pagare?',
  acido:'L’acido ti sta ancora mangiando la corazza. Per ora ogni colpo fa più male.',risucchio:'Il vuoto ti succhia ancora energia. Per ora sei più fragile.',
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
 pitch:{ventaglio:['Il Ventaglio copre tutte le corsie. Ideale contro gli sciami.','Cinque colpi a ventaglio: nessuno sciame scappa.'],
  perforante:['Il Perforante trapassa intere colonne di nemici.','Mettili in fila e il Perforante fa il resto. È il suo hobby.'],
  drone:['Un piccolo amico volante: un drone, due al Lv.10!','Decolla da solo appena parti, senza munizioni. Che compagnia!'],
  mortaio:['Granate ad arco, perfette contro chi si nasconde.','Il Mortaio colpisce dall’alto. I corazzati odiano le sorprese.'],
  ricerca:['I missili Ricerca trovano il bersaglio anche se ti distrai.','Spara e pensa ad altro: i Ricerca hanno più mira di te. Senza offesa.'],
  criogeno:['Il Criogeno congela tutto. Anche le mie battute.','Rallenta i nemici e li fa fragili. Freddo ma efficace, come me di mattina.'],
  fulmine:['Una scarica, tanti bersagli. Il Fulmine non fa preferenze.','Il Fulmine salta da un nemico all’altro. Gli sciami non hanno scampo.'],
  acido:['Getto continuo fino in fondo alla corsia: le macchie d’Acido lavorano anche quando smetti di sparare.','Spruzzi la corsia da cima a fondo e i nemici ci passano sopra sciogliendosi. Rilassante.'],
  boomerang:['Una testata, un’intera orda in meno. Questa sì che è efficienza.','Al livello dieci, cinque corsie ricevono una sorpresa luminosa.'],
  aculei:['Gli Aculei sparano così veloci che non vedrai il grilletto.','Raffica di aculei: perfetta per chi non ha pazienza. Tipo te.'],
  mine:['Semina le Mine e lascia che i nemici ci passino sopra.','Le Mine aspettano al posto tuo. Le più pazienti del negozio.'],
  fiamma:['Il Lanciafiamme da vicino non perdona. Da lontano... avvicinati.','Bruciature garantite. Su Manes poi è anche riscaldamento.'],
  meteora:['Chiama la Meteora e il cielo farà il lavoro sporco.','La Meteora cade dove serve. Il cielo è dalla tua parte, per una volta.'],
  doppietta:['La Doppietta respinge chiunque. Anche i creditori.','Da vicino la Doppietta è una porta che si chiude in faccia al nemico.'],
  gatling:['Tieni premuto: la Gatling si scalda e non si ferma più.','La Gatling parte piano e finisce in tempesta. Occhio alle munizioni.'],
  buconero:['Un Buco nero in tasca. Non chiedermi dove l’ho trovato.','Risucchia i nemici in un punto solo. Poi pensaci tu.'],
  prisma:['Il Prisma divide il raggio e moltiplica i danni.','Un raggio entra, tre ne escono. Matematica che mi piace.'],
  sonico:['L’Onda sonica spazza via nemici e proiettili. Rumorosa, eh?','Cancella anche i colpi nemici dalla corsia. La pace, a modo suo.'],
  cristallo:['Il Cristallo si frantuma all’impatto, in mille pezzi utili.','Ogni scheggia del Cristallo cerca un bersaglio. Bello e cattivo.'],
  armor:['Questa corazza ha visto tre supernove. Come nuova.','Corazza nuova: più difesa, più salute, e al Lv.3 un potere tutto suo.'],
  evo:['Ancora un ritocco e la tua corazza diventerà leggenda.','Ogni livello aggiunge difesa e salute. Al terzo si sveglia il potere.'],
  heal:['Bulloni nuovi e lamiere lisce: ti rimetto in sesto.','Metà della salute in un colpo solo. Più veloce di un pit stop.'],
  item:['Questo l’ho trovato in un relitto. Funziona. Credo.','Pezzo unico. Dicono che stia bene con altre stranezze.','Non chiedermi come funziona. Chiedimi quanto costa.'],
  scanner:['Scanner tattico: vedi quanta vita resta a ogni bestia. Niente sorprese, niente sprechi.','Con lo Scanner sai chi è quasi morto. Smetti di sprecare colpi.'],
  info:['So cosa c’è più avanti. E so quanto vale saperlo.','Ho un cugino che pattuglia quella strada. Parla molto.'],
  gadget:['La chiave apre i varchi verso le diramazioni, dove i nemici valgono il triplo.','Più essenze e più rischi oltre il varco. Una chiave, un pianeta.'],
  scudo:['Uno scudo di riserva. Per quando le cose si mettono male.','Riparti già protetto. I primi colpi rimbalzano, tu sorridi.'],
  oro:['Firma qui e ogni essenza varrà di più. Fidati di un rettile.','Patto d’essenza: ×1,5 fino alla prossima sosta. Il patto più onesto che firmerai oggi.'],
  kit:['Il Kit ti salva una volta. Una sola, non abusarne.','Sotto il 20% di salute ti rimette in piedi. Come un amico, ma automatico.'],
  over:['Overclock: i circuiti scottano, ma che cadenza!','Cadenza +25% fino alla prossima sosta. I tuoi grilletti mi ringrazieranno.']},
 pitchSale:['E oggi è in offerta, solo per te. Più o meno.','Questo è scontato del 30%. Mia madre piangerebbe.','In offerta! Prendilo prima che cambi idea.'],
 pitchHome:['Viene proprio da {pianeta}: qui funziona alla grande.','Merce del posto: su {pianeta} gioca in casa.'],
 /* acquisti */
 buy:{weapon:['Ottima scelta! Trattala bene e crescerà con te.','Montata e pronta a sparare. Niente rimborsi!','Ti sta bene. Usala tanto: più spara, più cresce.','Arma nuova, nemici nuovi da sorprendere.'],
  armor:['Ti sta a pennello! Quasi quanto a me.','Corazza indossata. Ora sei anche elegante.','Guardati: sembri un’altra lattina. Meglio, intendo.'],
  evo:['Evoluzione completata. Senti che profumo di metallo nuovo?','Un livello in più. La tua corazza cresce più in fretta dei miei nipoti.'],
  evo3:['Il potere si è svegliato! Leggi la scheda dell’armatura per sapere cosa fa.','Livello 3: adesso la tua corazza ha un carattere. E che carattere.'],
  scanner:['Ora li leggi come un libro aperto. Un libro che morde.'],
  item:['Non so bene cosa sia. Ma ti dona.','Tuo fino alla fine della corsa. Poi si vedrà.','Ottimo fiuto. L’ho trovato in un relitto che fischiettava.'],
  heal:['Ecco fatto: come appena uscito di fabbrica.','Ti ho rimesso in piedi. Sui cingoli, per essere precisi.','Lamiere lisce e bulloni stretti. Non rovinarle subito.'],
  info:['Non l’hai saputo da me.','Occhi aperti: due incontri, quattro archi. Scegli bene.'],
  gadget:['Con quella chiave nessun varco ti fermerà.','Chiave in tasca: quando vedi il varco verde, entraci.'],
  boost:['Scorta caricata. Si attiva appena riparti.','Pronta per la strada. Te ne accorgerai.']},
 big:['Che acquisto! Stasera il mio cocktail avrà l’ombrellino.','Grazie! Con questo ci pago la manutenzione dell’astronave. E una lente nuova per gli occhialoni.'],
 lastCoins:['Ti restano {essenze} essenze. Coraggioso. O incosciente.','Hai speso quasi tutto. Mi piaci, cingolato.'],
 poor:['Niente essenze, niente merce. Le regole sono regole.','Il tuo serbatoio è a secco di essenze, cingolato.','Ti mancano {manca} essenze. I nemici là fuori ne sono pieni.',
  'Mancano {manca} essenze. Non faccio credito: l’ultimo cliente a credito è nel cimitero di rottami.','Sono un mercante, non un ente benefico. Mancano {manca} essenze.'],
 best:{heal:['Fossi in te partirei dalla riparazione. Sei messo maluccio.','Prima i bulloni, poi le stranezze: ti consiglio la riparazione.'],
  weapon:['Ancora col blaster? Quell’arma sul bancone aspetta te.','Un consiglio da amico: prendi l’arma. I boss non ridono col blaster.'],
  combo:['C’è un pezzo che va d’accordo con quello che hai già. Guarda bene.','Vedi quello segnato combo? Con la tua roba fa faville.'],
  fam:['Ti manca un solo pezzo per trasformarti. E guarda caso ce l’ho.','Ancora uno di quella famiglia e il rover cambia faccia. Letteralmente.'],
  shield:['C’è un boss prima della prossima sosta. Io una scorta la prenderei.','Più avanti c’è un bestione. Parti preparato.']},
 reroll:['Vediamo cosa c’è in fondo alla stiva...','Merce nuova, appena scaricata!','Ho trovato altra roba sotto il bancone.','Rimescolo tutto. Anche le offerte.'],
 rerollMany:['Ancora? La stiva non è infinita. Le tue essenze nemmeno.','Stai cercando qualcosa di preciso, eh? Lo vedo dagli occhi. Dai fari.','A questo ritmo mi svuoti la nave. Continua pure.'],
 rep:['Caricatore allargato! Più colpi, meno pensieri.','Ci ho saldato un serbatoio in più. Non chiedermi dove.','Più capienza, stessa grinta. Il primo nemico che vedi lo ringrazierà. Si fa per dire.'],
 tab:{of:['Il pieno te lo faccio gratis a ogni sosta. Qui, se vuoi, allargo il caricatore.','Più capienza, meno pause: +25% di colpi a livello. Offerta della casa. Quasi.'],
  am:['Le tue armature. Tocca la i per leggere il potere di ognuna.','Cambia corazza quando vuoi: al Lv.3 ognuna ha un potere diverso.']},
 /* consigli quando il cliente non tocca niente per un po': prima quelli del pianeta, poi quelli generali */
 tip:[
  ['La Mantide prima ti punta col laser rosso: quando lo vedi sulla tua corsia, cambiala.','I colpi dello Scarabeo Frantoio ti spingono di lato: occhio a dove finisci.',
   'Dove cade la brace della Falena resta una pozza di lava. Spostati prima che ti arrivi addosso.','Le Mosche Limaglia arrivano a sciami: un’arma che copre più corsie fa miracoli.'],
  ['La lancia del Leone ti gela i cingoli: sterzi tardi, quindi anticipa le curve.','Il sigillo della Regina si spezza a metà strada in tre schegge. Non restare nel mezzo.',
   'La tenda d’aurora copre due corsie: la terza è sempre libera. Trovala in fretta.','L’arma gelata spara più lenta per un po’. Se puoi, schiva invece di sparare.'],
  ['Il seme del Mascherone arriva a balzi. Guarda il cerchio rosso, non il seme.','Gli aculei del Totem restano piantati e pungono per un po’. Meglio schivarli tutti.',
   'La pozza della Mongolfiera corrode la corazza: i colpi fanno più male. Non passarci sopra.','La linfa della Maschera carnivora ti incolla i cingoli: muoviti presto e di poco.'],
  ['Il masso del Carceriere rotola sulla corsia e ti butta fuori. Cambia corsia prima che arrivi.','Il lapillo del Sepolto cade dove eri: il cerchio rosso ti dice dove.',
   'La nube di cenere del Sacrestano ti toglie la vista. Esci dal cerchio, non aspettare.','La meteora del Colosso fa un’onda larga quasi tre corsie. Vai sul bordo opposto.'],
  ['La sfera del Carro ti attira verso di sé. Allontanati presto, che più è vicina più tira.','L’impulso dell’Astrolabio rimbalza sul bordo e torna sulla tua corsia. Non fidarti dell’angolo.',
   'La lacrima del Serafino ti risucchia energia e ti rende fragile. Girale intorno.','Occhiolino strizza, sparisce e riappare altrove: segui il cerchio rosso, lui non mente.']],
 tipGen:['I cerchi rossi a terra dicono dove arriva il colpo. Sono i tuoi migliori amici. Dopo di me.','Se vedi un arco sulla strada, passaci sotto: armerie, santuari, resti di chi è caduto. Se non ti va, scansalo.',
  'La tendina a lato mette in pausa: dentro ci sono le armi e gli oggetti che hai.','Le armi crescono sparando: più colpi a segno, più livelli.',
  'Al Lv.5 e al Lv.10 ogni arma si evolve. Vale la pena insistere.','Certi oggetti insieme fanno scintille. Se vedi scritto COMBO, pensaci.',
  'I nemici distrutti dagli oggetti fanno crescere la tua arma lo stesso.','Lo scudo d’emergenza si ricarica solo qui. Pensaci prima del boss.',
  'Ogni nemico che distruggi ti lascia la sua essenza. Se ti sbatte addosso, no.','I tratti duri rendono di più: +50% essenze. Se sei messo bene, conviene.',
  'Più spendi da me, più sconto ottieni. È la mia unica debolezza.','Se ti colpisce qualcosa di strano, guarda in basso a sinistra: c’è scritto cosa ti ha fatto.'],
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
 byeDry:['Riparti con un’arma scarica? Fidati: torna indietro e ricarica.'],
 byeBoost:['Scorte caricate: riparti avvantaggiato.','Con quello che hai preso, il prossimo tratto sarà una passeggiata. Quasi.'],
 poke:['Ehi, non toccare la merce! Ah, sei tu.','Uno sconto? No. Ma grazie per aver chiesto.','La coda? Ricresce, grazie.','Mi fai il solletico alle scaglie!',
  'Sì? Hai bisogno? Il bancone è da quella parte.','Sto lucidando il bicchiere. Il cliente può aspettare. Scherzo: il cliente ha sempre ragione. Quasi.'],
 pokeMore:['Tocca ancora e ti faccio pagare il contatto.','Ok, ho capito: sono affascinante. Adesso compra qualcosa.','Hai finito? Questi occhialoni valgono più di tutta la tua scocca.'],
 pokeMax:['Basta! Mi hai storto gli occhialoni. La prossima riparazione costa uguale. Ma sono offeso.'],
 pokeSulk:['Non ti parlo. Compra in silenzio.','Hmpf. Gli occhialoni sono ancora storti, sai?','Il geco è chiuso per offesa. Riapre quando compri qualcosa.','Ancora? Guarda che mordo. In senso commerciale.'],
 loyal:['','Cliente abituale! Da oggi ti faccio il 5% di sconto.','Cliente fidato! Il 10% di sconto, solo per te.','Cliente di famiglia! Il 15%... non dirlo agli altri clienti.'],
 tierHi:['','Il mio cliente abituale! Ti tengo da parte la merce migliore. La seconda migliore.','Il mio cliente fidato, che piacere. Ti ho lucidato il bancone.','Il mio cliente di famiglia! Ti stendo il tappeto rosso. Questa volta gratis.'],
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
 if(own.length&&own.every(k=>broken(k)))return[zPick(ZK.dry),'sad']
 if(hp<maxHP()*.18)return[zPick(ZK.crit),'sad']
 if(cur&&SV.sel!=='drone'&&broken(SV.sel))return[zPick(ZK.dryCur),'think']
 if(hp<maxHP()*.35)return[zPick(ZK.lowhp),'sad']
 const sk=Object.keys(ST).filter(k=>ZK.status[k]);if(sk.length&&Math.random()<.7)return[ZK.status[pick(sk)],'laugh']
 if(cur&&SV.sel!=='drone'&&cur.cond<25)return[zPick(ZK.lowAmmo),'think']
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
 const t=zTier();if(t>0)o.push([ZK.tierHi[t],'happy',.5]);
 let w=Math.random()*o.reduce((a,b)=>a+b[2],0);for(const x of o){w-=x[2];if(w<=0)return x}return o[0]}
/* battute quando il cliente non tocca niente: prima la coda (presentazioni), poi consigli del pianeta, consigli generali e chiacchiere; al massimo 3 per sosta */
function zIdle(dt){if(state!=='shop'||ZS.talk>0)return;ZS.idle+=dt;
 if(ZS.q.length&&ZS.idle>2.2){ZS.idle=0;zSay(ZS.q.shift(),'think');return}
 if(ZS.nIdle>=3||ZS.idle<(ZS.nIdle?13:8))return;ZS.idle=0;ZS.nIdle++;
 if(Math.random()<.22){const t=rgRumor();if(t){zSay(t,'think');return}}
 const r=Math.random(),P=SV.planet;zSay(r<.45?zPick(ZK.tip[P]):r<.75?zPick(ZK.tipGen):zPick(ZK.chat),r<.75?'think':'laugh')}
function zAct(){ZS.idle=0}
/* presentazione di un oggetto: frase dell'oggetto, piu' una coda se e' in offerta o viene da questo pianeta */
function zPitch(it){const key=it.k==='weapon'||it.k==='boost'?it.id:it.k,a=ZK.pitch[key];let t=a?zPick(a):it.desc;
 if(it.sale&&Math.random()<.6)t+=' '+zPick(ZK.pitchSale);
 return t}
const ZTIER=[[0,'Nuovo cliente',0],[300,'Abituale',.05],[900,'Fidato',.1],[2000,'Di famiglia',.15]];
const ZS={sel:-1,rr:0,mood:'',mt:0,talk:0,ped:null,pv:null,pvT:0,sold:0,idle:0,nIdle:0,q:[],poke:0,tabs:{},rg:0,rgT:0,rgN:0,sulk:0,crook:0,huf:0};
const ZB={pend:{},active:{}};
function zTier(){const s=SV.spent||0;let t=0;for(let i=0;i<ZTIER.length;i++)if(s>=ZTIER[i][0])t=i;return t}
function zDisc(){return ZTIER[zTier()][2]}
function zPrice(it){return Math.max(1,Math.ceil(it.base*(1-zDisc())))}
function zSpend(n){const t0=zTier();SV.spent=(SV.spent||0)+n;const t1=zTier();if(t1>t0){setTimeout(()=>{toast($t(`Fedeltà: cliente ${ZTIER[t1][1]}, sconto ${Math.round(ZTIER[t1][2]*100)}%`,`Loyalty: ${ZTIER[t1][1]} customer, ${Math.round(ZTIER[t1][2]*100)}% off`,`Fidelidad: cliente ${ZTIER[t1][1].toLowerCase()}, ${Math.round(ZTIER[t1][2]*100)}% de descuento`),'good');zSay(ZK.loyal[t1],'laugh');ZS.idle=0;SND.mk('tier');zConfetti()},500)}}
function zSay(t,mood,o){if(!t)return;t=zFmt(t,o);sayText(t);ZS.talk=t.length*.024+.1;if(mood){ZS.mood=mood;ZS.mt=mood==='laugh'?1.3:mood==='sad'?1.8:2.2}const lz=shopM.userData.r.lz.userData.r.st;if(mood==='happy'||mood==='laugh')lz.happy=.7}
function zItems(){/* merce della sosta: al massimo 6 pezzi, quanti ne entrano sul bancone (3x2). Le armi stanno nell'armeria; un'arma compare qui solo a chi ha
 ancora il solo blaster (approvato dall'utente il 24 dicembre 2026), a un prezzo quasi sempre alla portata e mai in offerta */
 const L=[],m=maxHP(),k=PL.coin*(1+.35*cycle);
 if(hp<m)L.push({k:'heal',name:$t('Riparazione scocca','Hull repair'),desc:$t('Ripristina metà della salute','Restores half your health'),base:Math.round(90*k),ic:'heal',col:0x7dffb0,tag:$t('Salute','Health'),tc:'t4'});
 if(!rgWeapon()){const id=rgArms()[0];if(id){const W=WEAPONS[id],l=wLv(id),p=rgPrice(id,l);L.push({k:'weapon',id,lvl:l,name:`${W.name} Lv.${l}`,desc:W.desc,base:Math.round(Math.min(p,Math.max(p*.4,SV.coins*.9))),ic:id,col:W.col,tag:$t('Arma','Weapon'),tc:''})}}
 for(const id of rgDraw(2)){const I=RGI[id];L.push({k:'item',id,name:rgT(I.n),desc:rgT(I.d),base:Math.round(I.p*1.25*k),ic:'rg_'+id,col:I.col,tag:$t('Oggetto','Item'),tc:''})}
 const bs=rgMix(Object.keys(ZBD).filter(id=>!ZB.pend[id])).slice(0,2).map(id=>({k:'boost',id,name:ZBD[id].name,desc:ZBD[id].desc,base:Math.round(ZBD[id].price*.7*k),ic:id,col:ZBD[id].col,tag:$t('Scorta','Supply'),tc:'t5'}));
 const ex=[];if(!hasKey())ex.push({k:'gadget',id:'chiave',name:keyName(),desc:$t('Apre i varchi sulla strada: oltre, i nemici valgono il triplo. Dura tutta la corsa.','Opens the gates on the road: beyond them, enemies are worth triple. Lasts the whole run.'),base:Math.round(110*PL.coin),ic:'key',col:0x37e0ff,tag:$t('Chiave','Key'),tc:'t2'});
 if(!SV.scan)ex.push({k:'scanner',id:'scanner',name:GADGETS.scanner.name,desc:$t('Mostra la vita sopra ogni nemico. Dura tutta la corsa.','Shows health above every enemy. Lasts the whole run.'),base:Math.round(80*PL.coin),ic:'scan',col:0x37e0ff,tag:$t('Accessorio','Gadget'),tc:'t2'});
 rgMix(ex);if(run.sg.slice(run.si+1).some(s=>s.k==='strada'))ex.splice(1,0,{k:'info',id:'info',name:$t('Soffiata di Zarko','Zarko’s Tip'),desc:$t('Nella prossima strada due incontri sicuri, ognuno con due archi a scelta.','On the next road: two sure encounters, each with a choice of two arches.'),base:Math.round(75*k),ic:'info',col:0xffe0a0,tag:$t('Informazione','Info'),tc:'t2'});
 const all=L.concat(bs.slice(0,1),ex,bs.slice(1)).slice(0,6),s=pick(all.filter(x=>x.k!=='weapon'));if(s){s.sale=true;s.base0=s.base;s.base=Math.round(s.base*.7)}
 return all}
function zDet(it){
 if(it.k==='item'){const I=RGI[it.id],at=I.a?`<p><em>${$t('ATTIVO','ACTIVE')}</em>${$t(`si ricarica con ${I.a} nemici`,`${I.a} kills recharge it`,`se recarga con ${I.a} enemigos`)}${run&&run.ac?'. '+$t('Sostituisce','Replaces')+' '+rgT(RGI[run.ac.id].n):''}</p>`:'',c=rgWith(it.id);return c.map(x=>`<p><em class="cb">COMBO</em>${$t('con','with')} ${rgT(RGI[x.a===it.id?x.b:x.a].n)}: ${rgT(x.d)}</p>`).join('')+`<p class="zfam">${rfCard(it.id)}</p>`+at}
 if(it.k==='weapon'){const c=wCur(),l=(SV.weapons[c]||{lvl:1}).lvl;return `<p><em>${$t('TRASFORMA','TRANSFORMS')}</em>${WEAPONS[c].name} Lv.${l} → ${it.name}</p>`}
 if(it.k==='heal')return `<p><em>${$t('SALUTE','HEALTH')}</em>${Math.round(hp)} → ${Math.round(Math.min(maxHP(),hp+maxHP()*.5))} ${$t('su','of')} ${maxHP()}</p>`;
 return ''}
function zItemsHTML(stagger){
 if(!shopItems.length)return `<p class="empty">${$t('Oggi il carico è vuoto.','The hold is empty today.')}</p>`;
 /* bancone 3x2; con un pezzo scelto le caselle si stringono in una fila e sotto si apre la sua scheda, l'unica da cui si compra */
 const on=ZS.sel>=0&&shopItems[ZS.sel];
 return `<div class="zgr${on?' row':''}">`+shopItems.map((it,i)=>{const pr=zPrice(it),mk=zMk(it);
  return `<button type="button" class="zcl${it.done?' done':''}${ZS.sel===i?' sel':''}${!it.done&&SV.coins<pr?' poor':''}" data-i="${i}" aria-pressed="${ZS.sel===i}" aria-label="${it.name}, ${it.done?$t('preso','bought'):pr+' '+$t('essenze','essence')}" style="--ic:${hex(it.col)};${stagger?`animation-delay:${.05+i*.04}s`:'animation:none'}">${it===ZS.best&&!it.done?`<i class="zk">${$t('CONSIGLIO','MY PICK')}</i>`:''}${mk&&!it.done&&it!==ZS.best?`<i class="zm${mk==='fam'?' f':''}">${mk==='fam'?'3/3':'COMBO'}</i>`:it.sale&&!it.done?'<i class="zm s">−30%</i>':''}<span class="ic">${zIc(it)}</span><b>${it.name}</b><em>${it.done?on?'✓':$t('✓ PRESO','✓ BOUGHT'):`<i class="cn"></i>${pr}`}</em></button>`}).join('')+'</div>'+(on?zCard(on):'')}
const zIc=it=>it.k==='item'?rgIcon(RGI[it.id].ic):ICON[it.ic];
/* segno sulla casella: completa una famiglia (trasformazione) oppure fa combo con cio' che hai */
function zMk(it){if(it.k!=='item'||!run)return '';const g=RGI[it.id].g;if(RGF[g]&&!(run.tf||[]).includes(g)&&RF.n[g]===2&&!(RGI[it.id].a&&run.ac&&RGI[run.ac.id]&&RGI[run.ac.id].g===g))return 'fam';return rgWith(it.id).length?'combo':''}
/* un solo consiglio per volta, tra le cose che puoi pagare; ZS.why = motivo (battuta ZK.best e riga nella scheda) */
function zBest(){const f=hp/maxHP(),ok=shopItems.filter(it=>!it.done&&SV.coins>=zPrice(it)),F=t=>ok.find(t),L=[['heal',f<.45&&F(x=>x.k==='heal')],['weapon',F(x=>x.k==='weapon')],['fam',F(x=>zMk(x)==='fam')],['combo',F(x=>zMk(x)==='combo')],['heal',f<.75&&F(x=>x.k==='heal')],['shield',zBossNext()&&F(x=>x.k==='boost'&&x.id!=='oro')]],r=L.find(q=>q[1]);ZS.best=r?r[1]:null;ZS.why=r?r[0]:''}
function zBossNext(){for(let i=run.si+1;i<run.sg.length;i++){const k=run.sg[i].k;if(k==='zarko')return false;if(ptBig(k))return true}return false}
const zWhy=()=>({heal:$t('Hai poca vita','Low on health'),weapon:$t('Hai solo il blaster','Blaster only'),fam:$t('Ti trasforma','Transforms you'),combo:$t('Fa combo','Makes a combo'),shield:$t('Boss in arrivo','Boss ahead')})[ZS.why]||'';
function zCard(it){const bs=it===ZS.best&&!it.done&&ZS.why!=='combo'&&ZS.why!=='fam';/* combo e famiglia hanno gia' la loro riga */
 return `<div class="zdt" style="--ic:${hex(it.col)}"><div class="zx"><b>${it.name}</b>${bs?`<p class="zy"><em>ZARKO</em>${zWhy()}</p>`:''}<p>${it.desc}</p>${zDet(it)}</div></div>`}
/* tasti in basso (3.12.0, richiesta utente: chi toccava un pezzo e poi RIPARTI credeva di averlo comprato). RIPARTI si vede solo al bancone: con un
   pezzo scelto il suo posto lo prende COMPRA, e INDIETRO lascia il pezzo. Dopo l'acquisto si torna da soli al bancone, col pezzo segnato PRESO */
function zFoot(){const it=ZS.sel>=0?shopItems[ZS.sel]:null,b=ui('zBuy');ui('rrB').hidden=ui('leaveB').hidden=!!it;ui('zBk').hidden=b.hidden=!it;if(!it)return;
 const pr=zPrice(it),full=it.sale?it.base0:it.base,miss=pr-SV.coins;b.disabled=!!it.done;b.classList.toggle('poor',!it.done&&miss>0);
 b.innerHTML=it.done?`<b>${$t('PRESO','BOUGHT')} ✓</b>`:miss>0?`<b>${$t('MANCANO','YOU NEED')}</b><span><i class="cn"></i>${NF(miss)}</span>`:`<b>${$t('COMPRA','BUY')}</b><span>${pr<full?`<small><s>${NF(full)}</s></small>`:''}<i class="cn"></i>${NF(pr)}</span>`}
function zBack(){ZS.sel=-1;SND.tab();zAct();zPreview(null);renderShop(false)}
/* il tuo stato: vita (con anteprima della riparazione), arma e oggetti; quelli che fanno combo col pezzo scelto si accendono e vengono per primi */
function zBarHTML(){const m=maxHP(),it=ZS.sel>=0?shopItems[ZS.sel]:null,up=it&&it.k==='heal'&&!it.done?Math.min(m,hp+m*.5):0,w=rgWeapon()||'blaster',W=WEAPONS[w],pt=it&&it.k==='item'&&!it.done?rgWith(it.id).map(c=>c.a===it.id?c.b:c.a):[];
 const ow=(run.ac&&RGI[run.ac.id]?[run.ac.id]:[]).concat(run.it||[]).filter(k=>RGI[k]).sort((a,b)=>pt.includes(b)-pt.includes(a)),MX=6,sh=ow.length>MX?ow.slice(0,MX-1):ow;
 return `<div class="zhp${hp<m*.45?' low':''}" role="img" aria-label="${$t('Salute','Health')} ${Math.round(hp)}/${m}"><i class="up" style="transform:scaleX(${(up/m).toFixed(3)})"></i><i style="transform:scaleX(${clamp(hp/m,0,1).toFixed(3)})"></i><b>${up?`${Math.round(hp)} → ${Math.round(up)}`:`${Math.round(hp)}/${m}`}</b></div><span class="zow">`+
 `<span class="w" style="--c:${hex(W.col)}" title="${W.name}">${ICON[w]}<small>Lv.${(SV.weapons[w]||{lvl:1}).lvl}</small></span>`+sh.map(k=>`<span class="${pt.includes(k)?'hl':''}" style="--c:${rgHex(RGI[k].col)}" title="${rgT(RGI[k].n)}">${rgIcon(RGI[k].ic)}</span>`).join('')+(ow.length>MX?`<span class="n">+${ow.length-MX+1}</span>`:'')+'</span>'}
/* sconto cliente: una stellina accanto alle essenze, il tocco spiega quanto manca */
function zStar(){const t=zTier(),el=ui('sLoy');el.className='zloy t'+t;el.innerHTML=ICON.star+(t?`<b>−${Math.round(ZTIER[t][2]*100)}%</b>`:'');const c=zRerollCost(),r=ui('rrB');r.classList.toggle('poor',SV.coins<c);ui('rrC').textContent=c;r.setAttribute('aria-label',$t(`Rifornisci: merce nuova per ${c} essenze`,`Restock: new goods for ${c} essence`,`Reponer: mercancía nueva por ${c} de esencia`))}
function zLoy(){const t=zTier(),nx=ZTIER[t+1];audio();SND.tab();toast((t?$t(`Cliente ${ZTIER[t][1].toLowerCase()}: sconto del ${Math.round(ZTIER[t][2]*100)}% per questa corsa. `,`${ZTIER[t][1]} customer: ${Math.round(ZTIER[t][2]*100)}% off for this run. `,`Cliente ${ZTIER[t][1].toLowerCase()}: ${Math.round(ZTIER[t][2]*100)}% de descuento en esta partida. `):'')+(nx?$t(`Spendi ancora ${NF(nx[0]-(SV.spent||0))} essenze per avere il ${Math.round(nx[2]*100)}% di sconto`,`Spend ${NF(nx[0]-(SV.spent||0))} more essence to get ${Math.round(nx[2]*100)}% off`,`Gasta ${NF(nx[0]-(SV.spent||0))} de esencia más para tener un ${Math.round(nx[2]*100)}% de descuento`):$t('Sconto massimo raggiunto','Top discount reached')),'good')}
function zRerollCost(){return Math.max(1,Math.ceil((40+35*ZS.rr)*PL.coin*(1-zDisc())))}
function zClick(e){const card=e.target.closest('.zcl');if(!card)return;audio();const i=+card.dataset.i,it=shopItems[i];if(!it)return;
 /* il tocco sulla casella mostra soltanto; ritoccarla torna al bancone */
 if(ZS.sel===i){zBack();return}ZS.sel=i;SND.tab();zPreview(it);zAct();zSay(it===ZS.best&&!it.done?zPick(ZK.best[ZS.why]):zPitch(it),'show');renderShop(false)}
function zBuyIt(){const i=ZS.sel,it=shopItems[i],b=ui('zBuy');if(state!=='shop'||!it||it.done)return;audio();const pr=zPrice(it);
 zAct();if(SV.coins<pr){retrig(b,'no');SND.deny();zSay(zPick(ZK.poor),'sad',{manca:pr-SV.coins});toast($t('Essenze insufficienti','Not enough essence'),'warn');return}
 spendC(pr);shownCoins=SV.coins;SND.buy();SND.mk('cash');
 if(it.k==='heal'){hp=Math.min(maxHP(),hp+maxHP()*.5);it.done=true}
 else if(it.k==='item'){rgGive(it.id);it.done=true}
 else if(it.k==='weapon')it.done=true
 else if(it.k==='gadget'){SV.keys[SV.planet]=1;it.done=true;toast($t(`${it.name}: ora puoi aprire i varchi di ${PL.name}`,`${it.name}: you can now open the gates on ${PL.name}`,`${it.name}: ahora puedes abrir los pasos de ${PL.name}`),'good')}
 else if(it.k==='scanner'){SV.scan=1;it.done=true;toast($t('Scanner tattico: ora vedi la vita dei nemici','Tactical scanner: you can now see enemy health'),'good')}
 else if(it.k==='info'){run.inf=1;it.done=true;toast($t('Soffiata: due incontri doppi nella prossima strada','Tip: two double encounters on the next road'),'good')}
 else if(it.k==='boost'){ZB.pend[it.id]=1;it.done=true;toast($t(`${it.name}: attiva appena riparti`,`${it.name}: active as soon as you leave`,`${it.name}: se activa en cuanto salgas`),'good')}
 zSpend(pr);zBest();ZS.sel=-1;zPreview(it,true);{/* reazione all'acquisto: potere sbloccato, colpo grosso, ultime essenze, altrimenti per tipo */
  const t=it.k==='evo'&&SV.armors[it.id]===3?zPick(ZK.buy.evo3):pr>2000*PL.coin&&Math.random()<.5?zPick(ZK.big):SV.coins<pr*.15&&SV.coins<150*PL.coin&&Math.random()<.6?zPick(ZK.lastCoins):zPick(ZK.buy[it.k]||ZK.buy.weapon);
  zSay(t,pr>2000?'laugh':'happy')}SND.mercHappy();
 save();barDirty=true;renderShop(false);const nb=ui('items').querySelector(`.zcl[data-i="${i}"]`);if(nb)retrig(nb,'ok');retrig(ui('sCw'),'pop');
 /* arma: il blaster si trasforma davanti al giocatore, poi si torna al bancone */if(it.k==='weapon')wTake(it.id,()=>{state='shop';show('shop');renderShop(false)})}
function zReroll(){audio();zAct();const c=zRerollCost(),btn=ui('rrB');if(SV.coins<c){retrig(btn,'no');SND.deny();zSay(zPick(ZK.poor),'sad',{manca:c-SV.coins});return}
 spendC(c);shownCoins=SV.coins;zSpend(c);ZS.rr++;const heal=shopItems.find(x=>x.k==='heal'&&!x.done);shopItems=zItems();if(!heal)shopItems=shopItems.filter(x=>x.k!=='heal');ZS.sel=-1;zBest();zPreview(null);
 zSay(zPick(ZS.rr>=3?ZK.rerollMany:ZK.reroll),ZS.rr>=3?'laugh':'think');SND.mk('reroll');renderShop(true);retrig(ui('sCw'),'pop')}
function zOpen(){ZB.active={};ZS.fk=0;ZS.tk='';ZS.bubB=0;zBst();ZS.sel=-1;ZS.rr=0;ZS.idle=0;ZS.nIdle=0;ZS.poke=0;ZS.tabs={};ZS.rg=0;ZS.sulk=0;ZS.crook=0;zInit();zPreview(null);const g=zGreet();ZS.q=Array.isArray(g[2])?g[2].slice():[];zBest();if(ZS.why)ZS.q.unshift(zPick(ZK.best[ZS.why]));
 setTimeout(()=>{if(state==='shop')zSay(g[0],g[1])},350)}
function zLeave(){ZB.active=ZB.pend;ZB.pend={};if(ZB.active.scudo){shield=Math.max(shield,Math.round(maxHP()*.45));SND.shieldUp();fx.ring(R.x,.05,0,0xffd76a,2.5,.6)}zBst();zPreview(null);
 /* congedo: avvisa se riparti malconcio o con l'arma in uso scarica, altrimenti saluta (o commenta le scorte prese) */
 const bl=hp<maxHP()*.35&&shopItems.some(x=>x.k==='heal'&&!x.done)?ZK.byeLow:SV.sel!=='drone'&&broken(SV.sel)?ZK.byeDry:Object.keys(ZB.active).some(k=>ZB.active[k])&&Math.random()<.6?ZK.byeBoost:ZK.bye;
 toast('Zarko: '+$t('«','“')+zFmt(zPick(bl))+$t('»','”'))}
function zBst(){const el=ui('bst');if(!el)return;const ks=Object.keys(ZB.active).filter(k=>ZB.active[k]);el.innerHTML=ks.map(k=>`<span class="bq" style="--bc:${hex(ZBD[k].col)}" title="${ZBD[k].name}">${ICON[k]}</span>`).join('');el.hidden=!ks.length}
/* --- bancone: vassoio di velluto con l'oggetto scelto (richiesta utente: si deve vedere bene sul bancone) ---
   Vassoio di noce con bordo d'ottone e velluto prugna sul piano del bancone, a destra di Zarko; l'oggetto ci cade sopra
   con un rimbalzo, gira piano, ha una luce del suo colore sotto e una cartellina col prezzo (#zTag) che lo segue sullo schermo.
   Con un oggetto scelto la camera si avvicina un poco al vassoio (ZS.fk, in camGoal). */
const ZDISP={x:.92,y:1.73,z:1.1,s:1.22,h:.6};
function zInit(){if(ZS.ped)return;const r=shopM.userData.r,p=new THREE.Group();p.position.set(ZDISP.x,ZDISP.y,ZDISP.z);r.body.add(p);
 const brass=ZM(0xffc83d,.32,.4);P('cyl',ZM(0x2e1810,.6),.8,.06,.8,0,.03,0,p);P('cyl',ZM(0x55301c,.45,.05),.74,.04,.74,0,.07,0,p);
 const ring=P('tor',brass,.78,.78,1.6,0,.09,0,p);ring.rotation.x=Math.PI/2;P('cyl',ZM(0x6a2238,.95),.66,.02,.66,0,.095,0,p);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;P('sph',brass,.05,.04,.05,Math.cos(a)*.39,.09,Math.sin(a)*.39,p)}
 ZS.rim=P('tor',new THREE.MeshBasicMaterial({color:new THREE.Color(0xff9a2a).multiplyScalar(HG),opacity:ZMK}),.7,.7,1,0,.108,0,p);ZS.rim.rotation.x=Math.PI/2;
 ZS.glow=P('cyl',ADDM(0xff9a2a),.62,.004,.62,0,.112,0,p);ZS.glow.material.opacity=.3;ZS.glow.visible=false;
 ZS.turn=new THREE.Group();ZS.turn.position.y=.1;p.add(ZS.turn);P('cyl',brass,.3,.03,.3,0,.012,0,ZS.turn);for(let i=0;i<4;i++)P('box',ZM(0x2e1810,.6),.02,.032,.1,Math.cos(i*1.57)*.1,.014,Math.sin(i*1.57)*.1,ZS.turn).rotation.y=-i*1.57;
 ZS.beam={visible:false,material:{color:{setHex(){}}}};
 ZS.pv=new THREE.Group();ZS.pv.position.y=ZDISP.h;p.add(ZS.pv);ZS.ped=p;castAll(p)}
function zModel(it){const g=new THREE.Group();if(it.k==='item'){RGD[it.id](g);g.scale.setScalar(.72);return g}
 if(it.k==='weapon'){const m=weaponModel(it.id,it.lvl),b=new THREE.Box3().setFromObject(m),s=b.getSize(new V3()),c=b.getCenter(new V3());m.position.sub(c);const w=new THREE.Group();w.add(m);w.scale.setScalar(.8/Math.max(s.x,s.y,s.z));g.add(w);return g}
 if(it.k==='heal'){P('box',MS(0x8b93a1),.1,.5,.1,0,0,0,g).rotation.z=.6;P('tor',MS(0x8b93a1),.26,.26,.6,.15,.2,0,g);P('box',GL(0x7dffb0),.3,.09,.09,-.1,-.05,.12,g);P('box',GL(0x7dffb0),.09,.3,.09,-.1,-.05,.12,g);return g}
 if(it.k==='scanner'){P('box',MS(0x2b2f36),.5,.3,.22,0,0,0,g);P('box',MS(0x8b93a1),.56,.06,.26,0,.17,0,g);P('cyl',MS(0x8b93a1),.2,.08,.2,0,0,.13,g).rotation.x=Math.PI/2;P('cyl',GL(0x37e0ff),.13,.1,.13,0,0,.15,g).rotation.x=Math.PI/2;P('box',GL(0xffd76a),.3,.04,.03,0,-.1,.12,g);P('box',MS(0x8b93a1),.04,.22,.04,.2,.28,0,g);return g}
 if(it.k==='info'){P('box',M(0xe8d8b0),.62,.04,.46,0,-.1,0,g).rotation.x=.5;P('box',GL(0xff6a3d),.3,.05,.04,.02,-.06,.02,g).rotation.set(.5,.6,0);for(const s of[-1,1])P('cyl',M(0xc07a3c),.09,.5,.09,s*.32,-.1,0,g).rotation.x=Math.PI/2+.5;return g}
 if(it.k==='gadget'){P('tor',GL(0x37e0ff),.36,.36,1.2,-.14,0,0,g).rotation.y=Math.PI/2;P('box',MS(0x8b93a1),.42,.07,.07,.1,0,0,g);P('box',MS(0x8b93a1),.07,.12,.07,.22,-.06,0,g);return g}
 const col=ZBD[it.id].col;P('cyl',MS(0xdfe6f2),.3,.46,.3,0,0,0,g);P('cyl',GL(col),.32,.12,.32,0,.02,0,g);P('cyl',MS(0x2b2f36),.2,.08,.2,0,.27,0,g);P('sph',GL(col),.12,.12,.12,0,.34,0,g);return g}
function zPreview(it,sold){if(!ZS.pv)return;while(ZS.pv.children.length)ZS.pv.remove(ZS.pv.children[0]);ZS.cur=it;ZS.land=0;if(!it){ZS.glow.visible=false;ZS.rim.material.color.setHex(0xff9a2a).multiplyScalar(HG);return}
 const m=zMark(castAll(zModel(it)));ZS.pv.add(m);ZS.pvT=sold?.7:0;ZS.sold=sold?1:0;ZS.glow.visible=true;ZS.glow.material.color.setHex(it.col);ZS.rim.material.color.setHex(it.col).multiplyScalar(HG);
 const p=new V3();ZS.pv.getWorldPosition(p);fx.flash(p.x,p.y,p.z,sold?0xffffff:it.col,sold?2.2:1.2,.25);fx.spark(p.x,p.y,p.z,sold?0xffe23a:it.col,sold?16:8,sold?5:3,{scroll:0});if(sold){fx.ring(p.x,p.y-.55,p.z,0xffe23a,1.4,.4);shopM.userData.r.regT=1.1}SND.mk(sold?'sold':'show')}
function zConfetti(){if(!ZS.ped)return;const p=new V3();ZS.ped.getWorldPosition(p);for(let i=0;i<40;i++)FXG.add({x:p.x-1+rnd(-1,1),y:p.y+1.5,z:p.z,vx:rnd(-3,3),vy:rnd(2,6),vz:rnd(-1,2),g:9,drag:1,life:rnd(.8,1.4),s0:.1,s1:.06,c:CC(pick([0xffe23a,0xff6ec7,0xff9a2a,0x9ad86a,0xfff0c8])),scroll:0})}
/* SFURIATA (richiesta utente): al 7o colpetto Zarko si arrabbia. Carica (gonfia la gola, cresta e collare dritti), 4 pugni sul bancone
 (occhialoni che saltano e restano storti, sbuffi di vapore dalla testa), soffio da geco verso la camera, poi si gira dall'altra parte
 a braccia conserte e resta offeso (ZS.sulk). Scrive per ultimo sulle pose (dopo rigLizard e gli umori). */
const ZRV=new THREE.Vector3(),ZRT=3.6;
function zRageGo(){ZS.rg=ZRT;ZS.rgT=0;ZS.rgN=0;ZS.crook=1;ZS.sulk=9;ZS.mt=0;ZS.mood='';SND.mk('rage');HAPT.play&&HAPT.play([12,40,12])}
function zSteam(r,n,k){r.head.getWorldPosition(ZRV);for(let i=0;i<n;i++){const sd=i%2?1:-1;FXG.add({x:ZRV.x+sd*rnd(.22,.34),y:ZRV.y+rnd(.1,.25),z:ZRV.z+rnd(-.05,.1),vx:sd*rnd(.5,1.2)*k,vy:rnd(.8,1.5)*k,vz:rnd(0,.3),life:rnd(.4,.6),s0:.05*k,s1:.15*k,str:.2,c:CC(0xa8a29a)})}}
function zAngry(r,dt,k){const D=(o,q,v,sp)=>o[q]=damp(o[q],v,sp||12,dt);
 r.brows.forEach((b,i)=>{const sd=i?1:-1;D(b.rotation,'z',-sd*.5*k);D(b.position,'y',.45-.035*k)});
 r.lids.forEach(l=>D(l.position,'y',.075-.04*k,14));r.eyes.forEach(e=>e.scale.y=1-.38*k);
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
   r.head.rotation.x=up?-.25:.2*s;r.head.rotation.z=Math.sin(T*31)*.05;r.jaw.position.y=.03-.06*Math.abs(Math.sin(T*12));
   r.torso.scale.set(1.07,1.05,1.09);r.frills.forEach((f,i)=>{f.scale.setScalar(1.9);f.rotation.y=(i?-1:1)*.55})}
  else if(t<2.6){const u=(t-1.85)/.75;if(ZS.rgN<5){ZS.rgN=5;SND.mk('hiss');zSteam(r,10,1.4)}
   D(lz.position,'z',.68,8);D(r.torso.rotation,'x',.32,8);D(r.head.rotation,'x',-.08,8);r.head.rotation.z=Math.sin(T*40)*.04;
   A.forEach((a,i)=>{D(a.rotation,'x',-1.15,10);D(a.rotation,'z',(i?1:-1)*1.05,10)});F.forEach(f=>D(f.rotation,'x',-.9,10));
   r.jaw.position.y=.03-.1*Math.min(1,u*5);r.tongue.scale.z=Math.max(.001,Math.abs(Math.sin(T*26))*1.1);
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
/* cartellina del prezzo che segue l'oggetto sul vassoio (scrive nel DOM solo se cambia) */
function zTagUpd(){const el=ui('zTag');if(!el)return;const it=ZS.cur,on=!!it&&ZS.fk>.45&&state==='shop'&&ZS.pvT>.35;
 if(el.hidden===on)el.hidden=!on;if(!on)return;
 const key=it.name+'|'+(it.done?1:0)+'|'+zPrice(it)+'|'+SV.lang;if(ZS.tk!==key){ZS.tk=key;const pr=zPrice(it),full=it.sale?it.base0:it.base;
  el.className='ztag'+(it.done?' zd':'')+(SV.coins<pr&&!it.done?' pr':'');el.style.setProperty('--ic',hex(it.col));
  el.innerHTML=`<i class="hole"></i><b>${it.name}</b><span>${it.done?$t('PRESO ✓','BOUGHT ✓'):`${pr<full?`<s>${full}</s>`:''}<i class="cn"></i>${pr}`}</span>`}
 const p=ZS.tv||(ZS.tv=new V3());ZS.pv.getWorldPosition(p);p.y+=.5;p.project(camera);
 const bb=ZS.bubB||(ZS.bubB=document.querySelector('#shop .bub').getBoundingClientRect().bottom-APP.y),x=Math.round(clamp((p.x+1)/2*APP.w,78,APP.w-78)),y=Math.round(Math.max((1-p.y)/2*APP.h,bb+64));if(ZS.tx!==x||ZS.ty!==y){ZS.tx=x;ZS.ty=y;el.style.transform=`translate(${x}px,${y}px)`}}
function zkRig(dt){const lz=shopM.userData.r.lz,r=lz.userData.r;zIdle(dt);
 if(ZS.pv&&ZS.pv.children[0]){ZS.pvT+=dt;const t=ZS.pvT,u=Math.min(1,t/.62),ob=u<.36?7.56*u*u:u<.73?7.56*(u-.545)**2+.75:u<.91?7.56*(u-.82)**2+.94:7.56*(u-.955)**2+.985;
  ZS.pv.position.y=ZDISP.h+1.5*(1-ob)+(u>=1?Math.sin(T*2.2)*.035:0);ZS.pv.scale.setScalar(ZDISP.s*Math.max(.001,Math.min(1,.55+t*3)));ZS.pv.rotation.y+=dt*(ZS.sold&&t<1.2?6:.9);ZS.turn.rotation.y=ZS.pv.rotation.y;
  if(!ZS.land&&t>.22){ZS.land=1;if(!ZS.sold){const p=ZS.tv||(ZS.tv=new V3());ZS.ped.getWorldPosition(p);fx.spark(p.x,p.y+.15,p.z,ZS.cur?ZS.cur.col:0xffc83d,7,2.2,{scroll:0});SND.mk('tap')}}
  if(ZS.sold&&t<.6)ZS.pv.scale.multiplyScalar(1+.25*Math.sin(t*30)*(1-t/.6));ZS.glow.material.opacity=.22+.1*Math.sin(T*3)}
 ZS.fk=damp(ZS.fk||0,ZS.cur&&!ZS.rg?1:0,3.2,dt);zTagUpd();
 if(ZS.talk>0){ZS.talk-=dt;r.jaw.position.y=.03-.05*Math.abs(Math.sin(T*22));}else{}
 if(ZS.mt>0){ZS.mt-=dt;const k=1-Math.exp(-12*dt),m=ZS.mood;
  if(m==='sad'){r.head.rotation.x=lerp(r.head.rotation.x,.38,k);r.head.rotation.y=Math.sin(T*5)*.3;r.arms.forEach((a,i)=>{a.rotation.z=lerp(a.rotation.z,(i?.05:-.05),k);a.rotation.x=lerp(a.rotation.x,.2,k)});r.eyes.forEach(e=>e.scale.y=.45);r.tail.forEach(t=>t.rotation.x=-.25)}
  else if(m==='think'){r.arms[1].rotation.x=lerp(r.arms[1].rotation.x,-1.9,k);r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,.7,k);r.head.rotation.z=lerp(r.head.rotation.z,.25,k);r.head.rotation.x=lerp(r.head.rotation.x,-.15,k)}
  else if(m==='show'){r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,1.2,k);r.arms[1].rotation.x=lerp(r.arms[1].rotation.x,-.55,k);r.head.rotation.y=lerp(r.head.rotation.y,.7,k);r.torso.rotation.y=lerp(r.torso.rotation.y,.25,k)}
  else if(m==='laugh'){r.torso.rotation.z=Math.sin(T*28)*.06;r.head.rotation.x=lerp(r.head.rotation.x,-.35,k);r.jaw.position.y=.03-.07*Math.abs(Math.sin(T*16));r.arms.forEach((a,i)=>a.rotation.z=lerp(a.rotation.z,(i?1:-1)*1.2,k))}
  else if(m==='wave'){r.arms[1].rotation.z=lerp(r.arms[1].rotation.z,2.3+Math.sin(T*13)*.35,k);r.arms[1].rotation.x=-.2}
  if(ZS.mt<=0)ZS.mood=''}
 else{r.torso.rotation.y=damp(r.torso.rotation.y,0,6,dt);r.torso.rotation.z=damp(r.torso.rotation.z,0,8,dt);r.eyes.forEach(e=>{if(e.scale.y<.5)e.scale.y=1})}
 zRage(dt,lz,r);
}
