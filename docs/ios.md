# App per iPhone (App Store)

Dettaglio di `CLAUDE.md` (regole e indice stanno li'). Preparata con la 3.13.0 (25 dicembre 2026).

## Com'e' fatta
- `ios-app/`: progetto Capacitor 9 (Swift Package Manager, senza CocoaPods). Il gioco resta uno solo, nella radice del repo: `ios-app/prepara.mjs` lo copia in `ios-app/www/` (non versionata), toglie le meta delle anteprime, si ferma se trova flag `DEV_*` accesi o risorse esterne e allinea `MARKETING_VERSION` a `VERSION`.
- Identificativo `io.github.fedemars00.roverassault` (`capacitor.config.json` e `PRODUCT_BUNDLE_IDENTIFIER` nel progetto Xcode): si puo' cambiare solo PRIMA del primo invio ad Apple.
- Solo iPhone (`TARGETED_DEVICE_FAMILY = 1`), solo verticale, iOS 16 o successivo, barra di stato e indicatore home nascosti (`SystemBars`).
- `Info.plist`: `CFBundleLocalizations` en+it (senza, `navigator.language` nella WKWebView resta inglese), `ITSAppUsesNonExemptEncryption=false`. `PrivacyInfo.xcprivacy`: nessun dato raccolto, UserDefaults con motivo CA92.1 (plugin Preferences).
- Icona 1024 e avvio: `icon-512.png` ingrandita a pixel netti, sfondo nero.
- Non versionati e ricreati da `npm run sync`: `www/`, `ios/App/App/public`, `capacitor.config.json` interno, `CapApp-SPM/symlinks` (un collegamento rotto nel repo farebbe fallire GitHub Pages).

## Ponte nativo (game.js)
- `NAT` = `window.Capacitor.Plugins` solo dentro l'app, `null` nel browser. Niente bundler ne' `@capacitor/core` nella pagina: su iOS i plugin sono iniettati prima degli script.
- Vibrazione: `HNT` traduce i disegni di `HAPT` in colpi `Haptics.impact` (<12 ms LIGHT, <28 MEDIUM, oltre HEAVY; da 60 ms colpi forti ogni 40 ms, massimo 4). Non si usa `Haptics.vibrate`, che crea un motore aptico a ogni chiamata.
- Salvataggio: `NSV` tiene una copia in Preferences (UserDefaults, entra nel backup del telefono). Scritta insieme a quella IndexedDB e subito quando l'app va in secondo piano. Se all'avvio `localStorage` e' vuoto si ripristina; finche' non si e' letta la copia non la si sovrascrive (`NSV.rd`).
- `svLoad(v)`: unico modo di mettere un salvataggio recuperato o importato prima di `location.reload()`. Spegne `save()`, che altrimenti alla chiusura della pagina riscriveva la partita vecchia (difetto di IMPORTA SALVATAGGIO fino alla 3.12.2).

## Contesto grafico perso
- Sezione `GLX` prima del CICLO: alla perdita pausa + salvataggio e niente disegno; al ritorno three.js ricarica da solo geometrie, texture e shader, il gioco rifa' le mappe d'ambiente (`heroEnv`, `hgEnvMake`: sono disegnate una volta sola). Altre texture disegnate UNA volta su un render target vanno rifatte li'. Dopo 4 s senza ritorno compare `#glO` con RICARICA (la corsa riprende dall'inizio della tappa).
- `audio.js`: lo stato `interrupted` di iOS (telefonata, Siri) si riprende al tocco come `suspended`.

## Prove
- `REPO=/home/claude/dev python3 tools/iosprep.py <cartella>`: font senza rete, grafica persa e ripresa in hangar e in corsa, avviso, informativa it/en, ponte nativo simulato, ripristino.
- NON provato: compilazione in Xcode e iPhone reale (l'ambiente di sviluppo e' Linux).

## Dal repo all'App Store (serve un Mac con Xcode 26 o successivo e Node 24)
1. `cd ios-app && npm ci && npm run sync && npm run apri`
2. In Xcode: target App > Signing & Capabilities > scegliere il proprio Team (serve l'Apple Developer Program).
3. Provare su iPhone reale: fluidita' (nube, bivio, Pyros affollato), calore, telefonata durante la corsa, muto, blocco schermo, ritorno dopo mezz'ora in secondo piano, app chiusa e riaperta.
4. App Store Connect: nuova app con lo stesso identificativo; privacy `https://fedemars00.github.io/rover-assault/privacy.html`, assistenza `https://fedemars00.github.io/rover-assault/assistenza.html`; "Data Not Collected"; questionario sull'eta' (violenza di fantasia); stato di trader UE; screenshot di gioco vero.
5. Xcode: Product > Archive > Distribute App, poi TestFlight e infine revisione. A ogni invio aumentare Build (`CURRENT_PROJECT_VERSION`).
- Aggiornamenti: dopo ogni versione del gioco `npm run sync`, nuovo archivio e nuova revisione. Il codice non si scarica mai da internet (regola 2.5.2).

## Informativa e assistenza
- `privacy.html` e `assistenza.html` (it + en) nella radice, per il sito; nel gioco Opzioni > INFO > INFORMATIVA PRIVACY (`#privB`, `#privT`). Se cambia cio' che il gioco salva o invia, aggiornare tutti e due i testi, la data e `PrivacyInfo.xcprivacy`.

## Fascia d'eta' (26 dicembre 2026)
Dalla 6.0.0 c'e' il Casino' di Zarko: nel questionario di App Store Connect va dichiarato il gioco d'azzardo simulato, anche se non si usano soldi veri. La fascia d'eta' sale: controllare quella assegnata e i Paesi con regole proprie prima dell'invio. Se si vuole una fascia piu' bassa serve una versione senza casino' (`czDecide` che non lo sceglie mai).
