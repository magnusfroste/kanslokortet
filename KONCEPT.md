# Känslokortet – vad händer nu?

**Mål (en sak):** Träna perspektivtagande: att läsa av hur en annan person känner i en vardagssituation och välja ett handlande som hjälper.

**Målgrupp:** åk 1–3 (6–9 år). Social kompetens och värdegrund.

**Kärnmekanik (touch först):** En scen med två barn ritas i kod. Den ena är ledsen, arg, rädd eller utanför. Frågan skrivs och läses upp ("Almas glass har just tappats i marken. Vad gör du?"). Tre stora kort med bild och ett par ord; ett tryck väljer. Det vänliga valet ger stjärna och en rad om hur det känns för den andra. Ett val som skadar ger ingen stjärna, en rad om vad den andra känner och en ny chans. Efter två fel pulserar rätt kort.

**Session:** 3 nivåer × 5 situationer, ca 5 minuter. Stjärna bara vid rätt på första försöket, aldrig ett liv som tar slut.

**Belöning barnet kan berätta om:** "Jag klarade 13 av 15 stjärnor och hjälpte alla i korten."

**Vad barnet lär:** att namnge en annan persons känsla, att välja en handling som hjälper, att turas om, att säga ifrån utan att skada, att respektera ett nej, och att en vuxen är rätt hjälp vid mobbning och elaka meddelanden.

**Lgr22 (ordagrant):** SH.1-3.1.3 – "Samtal om och reflektion över moraliska frågor och livsfrågor med betydelse för eleven, till exempel kamratskap, könsroller och döden."
Kompletterande: SH.1-3.1.4 – "Samtal om och reflektion över normer och regler i elevens livsmiljöer, däribland i skolan och i digitala miljöer."

**Varför det funkar på iPad:** bara tryck, tre kort stora som handflatan, allt ryms på en skärm, varje replik finns både skriven och som mp3, Kotten hejar och dömer aldrig.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar: varje kort ≥ 88×88 px på iPad, ≥ 44 px på mobil; hela rundan 15/15 spelad med `Input.dispatchTouchEvent`.
2. Allt ryms: `scrollHeight-innerHeight == 0` och `scrollWidth-innerWidth == 0` i 1024×768, 768×1024, 390×844, 1440×900.
3. Svensk text i barnets nivå, korta meningar, "du" inte "ni".
4. Återkoppling + nytt försök: fel kostar ingen stjärna, ledtråd efter två fel.
5. Ingen inloggning, reklam, länk ut eller uppgift om barn; inga påhittade fakta (alla situationer är vardagshändelser, inga sifferpåståenden).
6. Ingen talsyntes i koden (`grep -c speechSynthesis` = 0), alla repliker har mp3.
7. Kottens hörn tomt i start, spel och slut.

## Validering (annan agent)
Se VALIDERING.md.
