# Misure e interventi precedenti

**Archivio.** Questi appunti possono contenere indicazioni superate. Consulta la scheda corrente [«Prestazioni, batteria e rendering»](../prestazioni.md) o torna allo [storico](README.md).

## Prestazioni e batteria

[Fonte alla riga 10](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/prestazioni.md#L10)

> - Cingoli: tacchetti in `InstancedMesh` (`makeTread`). Monete: segnaposto `Object3D` + `COINI` (2 mesh istanziate). Lampi/anelli senza genitore: `IFX` istanziati (additivi, opacita' nel colore).

## Batcher

[Fonte alla riga 21](https://github.com/FedeMars00/rover-assault/blob/320af479dffc95aad4368515f6e64f1051c198d9/docs/prestazioni.md#L21)

> - Anteprime pianeti: OffscreenCanvas + `transferToImageBitmap` verso contesti `bitmaprenderer` (niente copie GPU->CPU), con ripiego su canvas 2D.
> - Caricamento: preload di three.js/game.js/audio.js, preconnect, font Google non bloccanti.
