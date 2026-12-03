# Syrabasen – pH, indikatorer och neutralisation (kemi åk 7–9)

**Mål (en sak):** eleven ska kunna läsa pH-skalan, känna igen en indikator och förklara vad som bildas vid neutralisation.
**Målgrupp:** åk 7–9, kemi. **Tid:** en runda på ca 5 minuter, 3 nivåer × 5 uppgifter.
**Kärnmekanik:** en fråga, tre stora kort, ett tryck. Scenen ritas i kod och byter per nivå: pH-skalan 0–14 med citron, vatten och tvål utsatta; tre bägare med lackmuspapper i ättika, vatten och tvålvatten; syra + bas som möts och bildar salt + vatten.
**Belöning:** stjärnor per nivå och en slutrad barnet kan berätta: "Jag kan pH-skalan och hur man gör salt och vatten."
**Vad barnet lär:** pH under 7 = surt, 7 = neutralt, över 7 = basiskt; lackmus rött i syra och blått i bas, fenolftalein rosa i bas; syra + bas → salt + vatten (HCl + NaOH → NaCl + H₂O); syra + karbonat → koldioxid som gör kalkvatten grumligt.
**Lgr22:** KE.7-9.1.2 – "Separations- och analysmetoder, till exempel filtrering, fällning, pH-mätning och identifikation av ämnen."
**Varför iPad:** allt ryms på en skärm (0 px scroll i fyra storlekar), korten är 300×76 px, ingen text att läsa för att börja, allt ljud är förinspelade mp3 (ingen talsyntes) och frågan står också skriven så appen fungerar med ljudet avstängt.

## Testplan (mätbara krav)
1. Spelbar med bara fingrar: hela rundan 15/15 med `Input.dispatchTouchEvent`.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768, 768×1024, 390×844, 1440×900.
3. Svenska i barnets nivå, å/ä/ö, "du"; frågan skriven och uppläst.
4. Återkoppling: rätt = stjärna + förklaring; fel 1 = ledtråd utan stjärnförlust; fel 2 = rätt kort pulserar + förklaring.
5. Ingen inloggning, reklam, länk ut, tredjeparts-CDN, inga barnuppgifter.
6. Fakta kontrollerade i `verify.cjs` mot handskrivet facit (pH-värden, saltnamn, kalkvattenprovet).
7. Kottens hörn 80×80 tomt i start, spel och slut.
