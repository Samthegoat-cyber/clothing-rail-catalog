# STOUT — Collection 001

Een eerste webshopprototype voor de navy longsleeve. De 3D-viewer gebruikt het door jou aangeleverde Higgsfield-bestand.

## Bestanden in het ZIP-pakket

- `index.html` — de complete STOUT-productpagina
- `assets/stout-navy-longsleeve.fbx` — het originele 3D-modelbestand dat je hebt geüpload

## 3D-model

Het bestand had de extensie `.glb`, maar de bestandsheader identificeert het als een binair FBX-bestand (Kaydara FBX Binary, versie 7400). Daarom gebruikt de site Three.js met `FBXLoader`, niet `<model-viewer>` (die een GLB/glTF-bestand verwacht). De pagina probeert eerst de door Higgsfield gehoste kopie te laden. In het ZIP-pakket is ook het originele model onder `assets/stout-navy-longsleeve.fbx` opgenomen als lokale fallback.

De Three.js-modules worden vanaf jsDelivr geladen; een internetverbinding is daarom nodig. De lokale assetfallback werkt wanneer de uitgepakte map via een webserver of hosting wordt geopend. De viewer ondersteunt automatisch draaien, slepen om te roteren en scrollen om in/uit te zoomen.

## Prototype-opmerkingen

- De prijs van €59,95 en de voorraadstanden zijn voorbeeldgegevens.
- Maatselectie en winkelmand werken als browserdemo. Betalingen, orderopslag, verzending en live voorraad zijn nog niet gekoppeld.
- Het GitHub-branch bevat de code en gebruikt de gehoste modelkopie; het losse 3D-bestand is opgenomen in het ZIP-downloadpakket.