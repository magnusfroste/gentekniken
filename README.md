# Gentekniken

Gentekniken is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://gentekniken.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/gentekniken

> Genteknik i biologi åk 7–9. Vad några gentekniska metoder gör, vilka möjligheter och risker de har och vilka etiska frågor de väcker.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Genteknik i biologi åk 7–9. Vad några gentekniska metoder gör, vilka möjligheter och risker de har och vilka etiska frågor de väcker.

![Gentekniken](public/kort.png)

**Spela:** https://gentekniken.skolappar.org · **På Skolappar:** [skolappar.org/app/gentekniken](https://www.skolappar.org/app/gentekniken) · öppen källkod (MIT)

## Om appen

Gentekniken tränar genteknik. En bild ritas upp och eleven trycker på det av tre kort
som stämmer. Frågan står skriven och läses också upp.

Tre nivåer, fem uppgifter i varje:
• Nivå 1 – Vad gör metoden? Ett DNA-prov jämför arvsanlag, en gensax (till exempel
CRISPR) klipper DNA på en bestämd plats, en GMO har fått en gen från en annan art, en
klon har samma arvsmassa, och bakterier kan tillverka insulin efter att ha fått genen.
• Nivå 2 – Möjligheter och risker. Behandla en sjukdom som beror på en gen, gyllene ris
som bildar A-vitamin och Bt-majs som stöter bort skadeinsekter – men också att gener kan
spridas med pollen till vilda växter och att ett gentest kan missförstås och skapa oro.
• Nivå 3 – Etiska frågor. Vad man gör med svaret från ett fostertest, vem som får se din
arvsmassa, var gränsen ska gå för ändringar som ärvs vidare, varför GMO debatteras och
varför ett gentest av ett barn är känsligt.

Ett rätt svar ger en stjärna om det kom på första försöket; ett fel kostar ingen stjärna.
Efter ett fel kommer en uppmaning att titta igen, efter två försök pulserar rätt kort.
All text finns också skriven, så appen fungerar med ljudet avstängt.

Appen lär: vad några gentekniska metoder gör, vilka möjligheter och risker de har och
vilka etiska frågor de väcker.

## Läroplanen

Gentekniken följer Lgr22 och tränar det här centrala innehållet:

- **Biologi, åk 7–9 – Natur och miljö:** Några gentekniska metoder samt möjligheter, risker och etiska frågor kopplade till genteknik. (BI.7-9.1.2)

## Om Skolappar

Gentekniken är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Gentekniken körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
