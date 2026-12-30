# Progetto iPhone e iPad

## Configurazione del progetto

- `ios-app/`: progetto Capacitor 9 (Swift Package Manager, senza CocoaPods). Il gioco resta uno solo, nella radice del repo: `ios-app/prepara.mjs` lo copia in `ios-app/www/` (non versionata), toglie le meta delle anteprime, si ferma se trova flag `DEV_*` accesi o risorse esterne e allinea `MARKETING_VERSION` a `VERSION`.
- Il valore presente in `ios-app/capacitor.config.json` e `PRODUCT_BUNDLE_IDENTIFIER` è `io.github.fedemars00.roverassault`. È un dato di progetto, da distinguere dalla scelta definitiva dell'identificativo.
- iPhone e iPad (`TARGETED_DEVICE_FAMILY = "1,2"`), iOS 16 o successivo, barra di stato e indicatore home nascosti (`SystemBars`). iPhone solo verticale. iPad in ogni orientamento e con finestra ridimensionabile, minimo 375 x 667 (`SceneDelegate.swift`): Apple ha ritirato `UIRequiresFullScreen` ([TN3192](https://developer.apple.com/documentation/technotes/tn3192-migrating-your-app-from-the-deprecated-uirequiresfullscreen-key)).
- `Info.plist`: `CFBundleLocalizations` en+it (senza, `navigator.language` nella WKWebView resta inglese), `ITSAppUsesNonExemptEncryption=false`. `PrivacyInfo.xcprivacy`: nessun dato raccolto, UserDefaults con motivo CA92.1 (plugin Preferences).
- Icona 1024 e avvio: `icon-512.png` ingrandita a pixel netti, sfondo nero.
- Non versionati e ricreati da `npm run sync`: `www/`, `ios/App/App/public`, `capacitor.config.json` interno, `CapApp-SPM/symlinks` (un collegamento rotto nel repo farebbe fallire GitHub Pages).

## Ponte nativo (game.js)

- `NAT` = `window.Capacitor.Plugins` solo dentro l'app, `null` nel browser. Niente bundler né `@capacitor/core` nella pagina: su iOS i plugin sono iniettati prima degli script.
- Vibrazione: plugin nostro `RoverHaptics` (`RoverHaptics.swift`, Core Haptics), registrato da `RoverViewController` in `CapacitorView.swift`. `HAPT` (game.js) decide priorità e opzione e manda un disegno intero, lista piatta di `[quando ms, durata ms, forza, nitidezza, coda]`: i tempi li tiene il telefono. Disegni su misura per colpo subito, vita bassa, scudo, parata, evoluzione, sconfitta e morte dei boss (nitidezza secondo la materia del pianeta, `HPM`); gli altri eventi passano da `hpTr`. iPad non ha il motore aptico: `info()` risponde `ok:false` e il pulsante si nasconde. Prova: `tools/rev/aptica.py`.
- Salvataggio: `NSV` tiene una copia in Preferences (UserDefaults, entra nel backup del telefono). Scritta insieme a quella IndexedDB e subito quando l'app va in secondo piano. Se all'avvio `localStorage` è vuoto si ripristina; finché non si è letta la copia non la si sovrascrive (`NSV.rd`).
- `svLoad(v)`: unico modo di mettere un salvataggio recuperato o importato prima di `location.reload()`. Spegne `save()`, che altrimenti alla chiusura della pagina riscriveva la partita vecchia (difetto di IMPORTA SALVATAGGIO fino alla 3.12.2).

## Contesto grafico perso

- Sezione `GLX` prima del CICLO: alla perdita pausa + salvataggio e niente disegno; al ritorno three.js ricarica da solo geometrie, texture e shader, il gioco rifà le mappe d'ambiente (`heroEnv`, `hgEnvMake`: sono disegnate una volta sola). Altre texture disegnate UNA volta su un render target vanno rifatte lì. Dopo 4 s senza ritorno compare `#glO` con RICARICA (la corsa riprende dall'inizio della tappa).
- Audio: a ogni tocco `SND.init()` riprende da qualunque stato diverso da `running`, compreso `interrupted` di iOS (telefonata, Siri). Provato simulando la sospensione, non ancora su iPhone. `suoni/` viene copiata nell'app da `prepara.mjs`.

## Prove

- `REPO=/home/claude/dev python3 tools/iosprep.py <cartella>`: font senza rete, grafica persa e ripresa in hangar e in corsa, avviso, informativa it/en, ponte nativo simulato, ripristino.

## Preparazione alla distribuzione

Solo su richiesta esplicita, seguire questa traccia di progetto e verificare i requisiti aggiornati di Apple al momento dell'invio.

1. Confermare i dati elencati in [questioni aperte](in-sospeso.md#verifiche-tecniche). Il gioco è gratuito, senza pubblicità, con link al portfolio.
2. Su Mac eseguire `cd ios-app && npm ci && npm run sync && npm run apri`. In Xcode verificare il team e la firma del target App.
3. Provare su iPhone il bivio, un combattimento affollato, l'arena di Numen, il muto, le interruzioni, il blocco schermo e la ripresa dopo la chiusura dell'app.
4. Controllare i testi di informativa e assistenza, i dati effettivamente raccolti e il questionario di età, incluso il casinò simulato. Verificare le localizzazioni native rispetto alle lingue del gioco.
5. Per un nuovo invio sincronizzare i file, incrementare `CURRENT_PROJECT_VERSION`, creare l'archivio e verificare la build su TestFlight prima della revisione.

## Informativa e assistenza

- `privacy.html` e `assistenza.html` (it + en) nella radice, per il sito; nel gioco Opzioni > INFO > INFORMATIVA PRIVACY (`#privB`, `#privT`). Se cambia ciò che il gioco salva o invia, aggiornare tutti e due i testi, la data e `PrivacyInfo.xcprivacy`.
