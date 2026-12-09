Je hebt 1 nieuw bericht

Spring naar content
Mail van Stichting Fioretti Teylingen gebruiken met schermlezers
1 van 13
(geen onderwerp)
Inbox

Lucas Slingerland
12:55 (19 minuten geleden)
aan mij

<div align="center">

# 🎡 Unfilterd

### Spin the wheel. Face the challenge. Have fun.

Het interactieve Doen, Durven of de Waarheid-spel
voor een gezellige avond met vrienden.

![Web Game](https://img.shields.io/badge/Web_Game-8B5CF6?style=for-the-badge&logo=gamejolt&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=github&logoColor=white)
![Multiplayer](https://img.shields.io/badge/Multiplayer-EC4899?style=for-the-badge)
![SE 2](https://img.shields.io/badge/Informatica-SE_2-6366F1?style=for-the-badge)

### [🎮 Speel Unfilterd](https://juliettes4.github.io/JSI412/)

[Over het project](#over-het-project) •
[Functionaliteiten](#functionaliteiten) •
[Gebruiksaanwijzing](#gebruiksaanwijzing) •
[Technische werking](#technische-werking) •
[Projectdocumentatie](#projectdocumentatie)

</div>

---

<a name="over-het-project"></a>

## 📖 Over het project

Unfilterd is een interactief online gezelschapsspel
gebaseerd op Doen, Durven of de Waarheid.

Het spel is bedoeld voor vriendengroepen die tijdens
het afspreken op een leuke en interactieve manier
tijd met elkaar willen doorbrengen.

Met behulp van een digitaal draairad wordt bepaald
welke speler aan de beurt is. De speler kiest
vervolgens zelf een categorie of laat het rad bepalen
welke uitdaging aan bod komt.

Het project is ontwikkeld voor het vak Informatica
(SE 2).

### Klantwens

De klant wil een leuke en gebruiksvriendelijke website
waarmee een groep vrienden Doen, Durven of de Waarheid
kan spelen tijdens het afspreken.

De spelers hoeven niet voortdurend zelf te bedenken
wie aan de beurt is of welke opdracht ze moeten
uitvoeren. Het digitale spel ondersteunt deze keuzes.

---

<a name="functionaliteiten"></a>

## ✨ Functionaliteiten

| Functie | Beschrijving |
| --- | --- |
| 👥 Spelers toevoegen | Voer de namen van alle deelnemers in. |
| 🎡 Spelersrad | Bepaal welke speler aan de beurt is. |
| 🎯 Doen | Voer een opdracht uit. |
| 🔥 Durven | Ga een uitdaging aan. |
| 💬 Waarheid | Beantwoord een vraag. |
| 🎲 Willekeurige keuze | Laat het rad een categorie bepalen. |
| 🕹️ Eigen keuze | Kies zelf een categorie. |
| 🔄 Volgende ronde | Draai opnieuw aan het rad en speel verder. |

---

<a name="gebruiksaanwijzing"></a>

## 🚀 Gebruiksaanwijzing

### Een spel starten

1. Open de website via de demolink.
2. Vul de namen van alle spelers in.
3. Draai aan het spelersrad.
4. Bekijk welke speler aan de beurt is.

### Een opdracht uitvoeren

1. De geselecteerde speler kiest zelf een categorie
   of laat het rad een categorie bepalen.
2. De speler krijgt een vraag of opdracht.
3. Beantwoord de vraag of voer de opdracht uit.
4. Draai opnieuw aan het spelersrad.
5. Herhaal deze stappen om verder te spelen.

Jullie bepalen zelf hoelang jullie doorspelen.
Iedere speler mag een opdracht weigeren wanneer
diegene zich daar niet prettig bij voelt.

---

<a name="technische-werking"></a>

## ⚙️ Technische werking

Unfilterd verwerkt de invoer van spelers en bepaalt
welke speler en categorie aan bod komen.

### Spelverloop

```mermaid
flowchart TD
    A[Spelers invoeren] --> B[Draai aan het spelersrad]
    B --> C[Speler geselecteerd]
    C --> D{Zelf kiezen of rad draaien?}
    D -->|Zelf kiezen| E[Categorie kiezen]
    D -->|Rad draaien| F[Categorie laten bepalen]
    E --> G[Vraag of opdracht]
    F --> G
    G --> H[Vraag beantwoorden of opdracht uitvoeren]
    H --> B
```

### Invoer, verwerking en uitvoer

| Onderdeel | Beschrijving |
| --- | --- |
| Invoer | Namen van spelers en hun keuzes tijdens het spel. |
| Gegevens | Deelnemende spelers, categorieën en opdrachten. |
| Verwerking | Een speler selecteren en een categorie bepalen. |
| Beslisregel | De speler kiest zelf of laat het rad bepalen. |
| Uitvoer | De geselecteerde speler en bijbehorende vraag of opdracht. |
| Toestand | De huidige speler en categorie kunnen iedere ronde veranderen. |

### Hosting en broncode

| Onderdeel | Functie |
| --- | --- |
| GitHub | Beheren van broncode en projectdocumentatie. |
| GitHub Pages | Publiceren van de website. |
| Webbrowser | Openen en spelen van het spel. |

---

<a name="testen-en-verbeteren"></a>

## 🧪 Testen en verbeteren

Tijdens de ontwikkeling onderzoeken we of het spel
naar verwachting werkt en gemakkelijk te gebruiken is.

### Testscenario's

| Test | Verwachte uitkomst |
| --- | --- |
| Spelersnamen invoeren | De spelers worden toegevoegd. |
| Aan het spelersrad draaien | Een deelnemende speler wordt geselecteerd. |
| Zelf een categorie kiezen | De gekozen categorie wordt gebruikt. |
| Categorie door het rad laten bepalen | Een categorie wordt geselecteerd. |
| Opdracht weergeven | Er verschijnt een passende vraag of opdracht. |
| Nieuwe ronde starten | Het spel kan worden voortgezet. |
| Lege spelersnaam invoeren | Ongeldige invoer wordt correct afgehandeld. |

De daadwerkelijke testresultaten, verbeteringen
en hertests worden vastgelegd in de hoofdissues E en I.

- [Eerste tests](https://github.com/Juliettes4/JSI412/issues/14)
- [Verbetering en hertests](https://github.com/Juliettes4/JSI412/issues/15)

---

<a name="klantwaarde"></a>

## 💎 Klantwaarde

Unfilterd biedt vriendengroepen een toegankelijke
manier om samen een gezelschapsspel te spelen.

### Voordelen voor de klant

- Minder tijd kwijt aan het bedenken van opdrachten.
- Een interactieve manier om spelers te selecteren.
- Afwisseling tussen Doen, Durven en de Waarheid.
- Mogelijkheid om zelf te kiezen of het rad te gebruiken.
- Het spel is rechtstreeks via een website bereikbaar.

### Mogelijk verdienmodel

Een mogelijk verdienmodel is een gratis basisversie
met betaalde uitbreidingen.

| Onderdeel | Mogelijk aanbod |
| --- | --- |
| Basisversie | Het standaardspel. |
| Premium opdrachten | Extra vragen en uitdagingen. |
| Thema's | Speciale opdrachten voor verschillende gelegenheden. |
| Personalisatie | Extra mogelijkheden om het spel aan te passen. |

De aanname is dat regelmatige spelers mogelijk bereid
zijn te betalen voor meer afwisseling en extra
opdrachten.

Dit is een voorstel voor een toekomstig verdienmodel
en geen beschrijving van bestaande betaalfuncties.

---

<a name="projectdocumentatie"></a>

## 📋 Projectdocumentatie

De ontwikkeling, ontwerpkeuzes, tests en samenwerking
zijn vastgelegd in de vier hoofdissues van SE 2.

| Fase | Documentatie |
| --- | --- |
| D | [Klantvraag en ontwerp](https://github.com/Juliettes4/JSI412/issues/12) |
| E | [Bouw en eerste tests](https://github.com/Juliettes4/JSI412/issues/14) |
| I | [Verbetering en hertests](https://github.com/Juliettes4/JSI412/issues/15) |
| M | [Uitleg en samenwerking](https://github.com/Juliettes4/JSI412/issues/16) |

---

## 👥 Samenwerking

Binnen het project werken we met vier rollen:

| Rol | Verantwoordelijkheid |
| --- | --- |
| Manager | Planning, taakverdeling en voortgang. |
| Product | Ontwerpen, bouwen en verbeteren van het spel. |
| Kwaliteit | Testen en controleren van de functionaliteiten. |
| Marketing | Onderzoeken van de klantwens en klantwaarde. |

De individuele bijdragen zijn terug te vinden
in de bijbehorende GitHub-issues.

---

## 🔗 Code en demo

- [GitHub-repository](https://github.com/Juliettes4/JSI412)
- [Speel Unfilterd](https://juliettes4.github.io/JSI412/)

---

<div align="center">

# 🎡 Unfilterd

**One spin. One challenge. Endless fun.**

[🎮 Start het spel](https://juliettes4.github.io/JSI412/)

Ontwikkeld voor Informatica | SE 2

</div>

