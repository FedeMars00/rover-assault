# Offerte e trattative precedenti

**Archivio.** Questi appunti possono contenere indicazioni superate. Consulta la scheda corrente [«Zarko e il casinò»](../mercante.md) o torna allo [storico](README.md).

## Il bancone e' il negozio, 5.7.0

[Fonte alla riga 22](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mercante.md#L22)

> - **Merce, cambiata nella 7.0.0** (un solo pezzo forte, vedi `docs/roguelite.md`). Prima (`zItems`): riparazione se manca vita, arma solo a chi ha il blaster, 1-2 oggetti (il primo sempre "buffo", famiglia `b`: li porta lui da un altro universo), poi UNO tra chiave (se ci sono ancora strade), scudo (se arriva un boss), pacco chiuso (62% oggetto, 25% il doppio delle essenze, 13% niente).

## Mercante

[Fonte alla riga 32](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mercante.md#L32)

> - Patch su `gl.blendFunc/blendFuncSeparate` (subito dopo il renderer): le fusioni cambiano solo il colore, mai l'alfa, cosi' i marcatori (monete 0.5, chiosco 0.75) restano esatti anche sotto i bagliori additivi. Non usare opacita' 0.5 o 0.75 su altri materiali opachi.
> - `buildShop`: piattino in smalto crema con bordi di rame e luci da luna park (`r.bulbs`), gondole in smalto e ottone con fiamme ambra (`r.nf`, luci `r.nav` ambra/bianca), ponte in teak, retrobottega con pannelli retroilluminati e bottiglie di 6 forme (generatore fisso `zRnd`), barattoli di lucciole (`r.jars`), neon a parete (bicchiere e pianeta), bancone di bambu' con piano di noce e corrimano d'ottone, registratore di cassa d'epoca (`r.reg`, `r.drawer`, `r.crank`, `r.regFlag`: scattano a ogni vendita con `r.regT=1.1`, da `zPreview(it,true)`), cocktail, noce di cocco, barattolo delle mance, bicchieri appesi, torce tiki (`r.tor`), lucine a goccia (`r.strl`), tetto di paglia (`r.awn`), insegna "DA ZARKO" (`r.signMat`) con lampadine (`r.sb`), palma in terracotta (`r.palm`, `r.leaves`).
> - Tocco su Zarko nella scena (`zarkoHit`, raggio contro il suo ingombro) = stesso effetto del tocco sul fumetto (battute `poke`, poi `pokeMore`, `pokeMax`).

## Dialoghi di Zarko

[Fonte alla riga 41](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/mercante.md#L41)

> - `ZK`: ~300 battute. Saluto `zGreet()` per priorita': prima sosta in assoluto (`first`, poi 2 battute in coda), prima sosta su un pianeta (`plFirst` + un consiglio, `SV.zpl`), boss appena battuto (`boss[pianeta]`), salute critica/bassa (`crit`/`lowhp`), stati ancora attivi dei colpi nemici (`status[k]`); altrimenti scelta pesata tra saluto del pianeta (`hello`), battuta della zona del giro (`zone[WV.n]`), giro avanzato (`vet`), ricco/al verde (`rich`/`broke`), senza armatura (`noArmor`), armatura del pianeta (`homeArmor`), arma al Lv.10 (`maxW`), solo blaster (`onlyBlaster`), chiave mancante (`noKey`).
> - `zPick` evita le ultime 40 frasi (`ZH`); `zFmt` riempie `{arma} {armatura} {pianeta} {giro} {monete} {manca} {boss} {zona}`; `zSay(t,umore,{manca})`.
