# Gentekniken – koncept och testplan

**Mål (en sak):** förstå genteknik. Eleven ska kunna vad några gentekniska metoder gör,
vilka möjligheter och risker de har och vilka etiska frågor de väcker.

**Målgrupp och årskurs:** biologi åk 7–9 (kategori 7–9). Katalogen hade ingen app om
genteknik; BI.7-9.1.2 fanns i 0 rader trots att genteknik, GMO och gentest är ett av de
mest förhörda momenten i åk 9.

**Kärnmekanik (touch först):** en scen ritas i kod (DNA-spiral, gensax, gröda, bakterie,
piller, dokument, samtal) och eleven trycker på ett av tre kort. Ett tryck per uppgift,
inget drag, ingen text att läsa för att komma igång – frågan skrivs och läses upp.

**5-minuterssession:** 15 uppgifter i tre nivåer, fem i varje. Stjärna per rätt svar
på första försöket. Fel kostar ingen stjärna; efter ett fel en uppmaning, efter två
pulserar rätt kort. Slutruta med "Nästa nivå" och "↻".

**Belöning barnet kan berätta om:** stjärnor per nivå och en slutruta – "jag klarade
alla nivåer med 15 stjärnor".

**Vad barnet lär:**
- Nivå 1 – vad metoden gör: DNA-prov jämför arvsanlag, gensax (CRISPR) klipper DNA på en
  bestämd plats, GMO har fått en gen från en annan art, klon har samma arvsmassa, och
  bakterier tillverkar insulin efter att ha fått genen.
- Nivå 2 – möjligheter och risker: behandla en sjukdom som beror på en gen, gyllene ris
  som bildar A-vitamin, Bt-majs som stöter bort skadeinsekter; risker: gener kan spridas
  med pollen till vilda växter, och ett gentest kan missförstås och skapa oro.
- Nivå 3 – etiska frågor: vad man gör med svaret från ett fostertest, vem som får se din
  arvsmassa, var gränsen ska gå för ändringar som ärvs vidare, varför GMO debatteras och
  varför ett gentest av ett barn är känsligt.

**Lgr22 (1 punkt):** BI.7-9.1.2 – "Några gentekniska metoder samt möjligheter, risker och
etiska frågor kopplade till genteknik." (ordagrant ur Skolverkets API).

**Varför det funkar på iPad:** allt ritas i kod (ingen CDN, inga bildfiler), ett tryck
per uppgift, stora kort (≥ 76 px), 0 px scroll i alla testade storlekar, ljudreglage,
`prefers-reduced-motion`, Kottens hörn (80×80 px uppe till vänster) hålls tomt.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar: ett tryck per uppgift, tryckytor ≥ 44 px.
2. Allt ryms: `scrollHeight − innerHeight == 0` och `scrollWidth − innerWidth == 0`
   i 1024×768, 768×1024, 390×844, 1440×900.
3. Svensk text i barnets nivå, "du" inte "ni"; allt som sägs står också skrivet.
4. Återkoppling + nytt försök: fel kostar ingen stjärna, två fel ger puls.
5. Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
6. Korrekt genteknik: varje uppgift kontrolleras av `node verify.cjs` mot en
   handskriven lista (metod, möjlighet/risk, etisk fråga) oberoende av appens logik.
7. Röst: varje replik har en färdig mp3 (sv-SE-Sofie), ingen talsyntes i koden.

## Källor
- Skolverket, Lgr22 (kunskapskrav BI.7-9.1.2, hämtat ur Skolverkets API).
- Nationellt resurscentrum för biologi och bioteknik (Bioresurs), "Genteknik".
- Gentekniknämnden (etiska frågor och regler för genteknik i Sverige).
- Läroböcker i biologi åk 7–9.

## Validering (annan agent)
Konceptet validerades mot (a) frivilligt spel i 5 minuter – ett tryck per uppgift, bild
som bär frågan, stjärnor; (b) verkligt kunskapskrav – BI.7-9.1.2 ordagrant, metod +
möjlighet/risk + etik; (c) teknisk risk – samma beprövade skal (scen i kod + tre kort +
mp3-röst) som 8 tidigare publicerade appar i serien.
