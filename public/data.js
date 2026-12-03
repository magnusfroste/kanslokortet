/* Känslokortet – data och ALL text appen SÄGER, inklusive ihopsatta meningar.
   generate.py läser denna fil med node och plockar ut exakt samma strängar som
   appen talar, så varje mening får en mp3-fil. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  /* scen: vem som är ledsen/arg/rädd/utanför, och vad som finns i bilden */
  var nivaer = [
    {
      nr: 1, namn: 'Nivå 1',
      intro: 'Nivå 1. Titta på den som är ledsen. Vad gör du?',
      uppgifter: [
        {
          scen: { namn: 'Alma', kansla: 'ledsen', prop: 'glass' },
          fraga: 'Almas glass har just tappats i marken. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Hjälp och trösta', ikon: 'hjalpa' },
            { t: 'Skratta', ikon: 'skratta' },
            { t: 'Gå därifrån', ikon: 'ga' }
          ],
          svar: [
            'Bra! Alma blev ledsen, och du hjälpte henne. Nu känns det bättre.',
            'Alma blir ledsen när du skrattar. Hon tappade sin glass.',
            'Alma blir ensam kvar. Hon behöver någon just nu.'
          ],
          hint: 'Alma är ledsen. Välj det som hjälper henne.'
        },
        {
          scen: { namn: 'Nils', kansla: 'utanfor', prop: 'bank' },
          fraga: 'Nils sitter ensam på bänken på rasten. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Fråga om han vill vara med', ikon: 'prata' },
            { t: 'Leka vidare själv', ikon: 'ga' },
            { t: 'Säga att han är tråkig', ikon: 'retas' }
          ],
          svar: [
            'Fint! Nils blev glad när du frågade. Nu är han inte ensam.',
            'Nils sitter kvar ensam. Han skulle gärna vilja vara med.',
            'Nils blir ledsen. Ingen vill höra att man är tråkig.'
          ],
          hint: 'Nils sitter ensam. Välj det som bjuder in honom.'
        },
        {
          scen: { namn: 'Sam', kansla: 'ledsen', prop: 'glasogon' },
          fraga: 'Två barn retar Sam för hans glasögon. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Säga ifrån och hämta en vuxen', ikon: 'vuxen' },
            { t: 'Skratta med', ikon: 'skratta' },
            { t: 'Titta bort', ikon: 'ga' }
          ],
          svar: [
            'Bra! Sam blir ledsen av retandet. Du sa ifrån och hämtade hjälp.',
            'Sam blir ännu ledsnare när du skrattar med. Det gör ont att bli retad.',
            'Sam blir kvar ensam med retandet. Han behöver att någon säger ifrån.'
          ],
          hint: 'Sam blir retad. Välj det som säger ifrån och hämtar en vuxen.'
        },
        {
          scen: { namn: 'Maja', kansla: 'ledsen', prop: 'klossar' },
          fraga: 'Majas torn av klossar har just rasat. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Hjälpa henne bygga igen', ikon: 'hjalpa' },
            { t: 'Säga att det var dåligt byggt', ikon: 'retas' },
            { t: 'Ta hennes klossar', ikon: 'ta' }
          ],
          svar: [
            'Bra! Maja blev glad när ni byggde igen tillsammans.',
            'Maja blir ledsen. Hon försökte, och tornet föll.',
            'Maja blir ledsen och arg. Klossarna var hennes.'
          ],
          hint: 'Maja är ledsen. Välj det som hjälper henne att bygga igen.'
        },
        {
          scen: { namn: 'Liam', kansla: 'ledsen', prop: 'boll' },
          fraga: 'Liam är ledsen för att han inte fick vara med och spela. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Bjuda in honom i spelet', ikon: 'bjuda' },
            { t: 'Säga att det är hans fel', ikon: 'retas' },
            { t: 'Spela klart och gå sedan', ikon: 'ga' }
          ],
          svar: [
            'Fint! Liam blev glad när han fick vara med. Alla får plats.',
            'Liam blir ledsen. Han ville bara vara med och spela.',
            'Liam blir kvar utanför. Han hade gärna spelat med er.'
          ],
          hint: 'Liam vill vara med. Välj det som bjuder in honom.'
        }
      ]
    },
    {
      nr: 2, namn: 'Nivå 2',
      intro: 'Nivå 2. Turas om, säga till och lyssna. Vad gör du?',
      uppgifter: [
        {
          scen: { namn: 'Ella', kansla: 'arg', prop: 'gunga' },
          fraga: 'Du och Ella vill båda ha gungan. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Turas om', ikon: 'turas' },
            { t: 'Ta gungan varje gång', ikon: 'ta' },
            { t: 'Säga att hon är dum', ikon: 'retas' }
          ],
          svar: [
            'Bra! Ni turades om, och båda fick gunga. Det känns rättvist.',
            'Ella blir ledsen och arg. Hon får aldrig gunga.',
            'Ella blir ledsen. Hon ville bara gunga, hon också.'
          ],
          hint: 'Båda vill gunga. Välj det som är rättvist.'
        },
        {
          scen: { namn: 'Omar', kansla: 'arg', prop: 'penna' },
          fraga: 'Omar har tagit din penna utan att fråga. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Säga: Kan jag få den?', ikon: 'prata' },
            { t: 'Rycka den ur handen', ikon: 'ta' },
            { t: 'Ta hans sudd i stället', ikon: 'retas' }
          ],
          svar: [
            'Bra! Du sa till med ord, och Omar lämnade tillbaka pennan.',
            'Omar blir arg och ledsen. Det gör ont att få något ryckt.',
            'Nu blir Omar arg, och du har tagit något som inte är ditt.'
          ],
          hint: 'Säg till med ord i stället för att ta tillbaka.'
        },
        {
          scen: { namn: 'du', kansla: 'ledsen', prop: 'telefon' },
          fraga: 'Någon skriver elaka saker om dig i klassens chatt. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Spara och berätta för en vuxen', ikon: 'vuxen' },
            { t: 'Skriva något elakt tillbaka', ikon: 'elakt' },
            { t: 'Svara med arga ord', ikon: 'arg' }
          ],
          svar: [
            'Bra! Du sparade det och berättade. En vuxen kan hjälpa till.',
            'Då blir det fler elaka ord, och ingen mår bättre.',
            'Då blir bråket större. Det är bättre att visa en vuxen.'
          ],
          hint: 'Elaka meddelanden ska en vuxen få se. Välj det kortet.'
        },
        {
          scen: { namn: 'Liam', kansla: 'glad', prop: 'spel' },
          fraga: 'Du förlorade just ett spel mot Liam. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Säga: Bra spelat!', ikon: 'prata' },
            { t: 'Kasta omkull spelet', ikon: 'kasta' },
            { t: 'Säga att han fuskade', ikon: 'retas' }
          ],
          svar: [
            'Bra! Liam blev glad. Det är roligt att spela när man kan säga så.',
            'Liam blir ledsen och rädd. Spelet gick sönder.',
            'Liam blir ledsen. Han spelade ärligt och vann.'
          ],
          hint: 'Det går att förlora och ändå vara en bra kompis.'
        },
        {
          scen: { namn: 'Ari', kansla: 'utanfor', prop: 'jordglob' },
          fraga: 'En ny elev i klassen pratar ett annat språk än du. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Fråga och lyssna', ikon: 'lyssna' },
            { t: 'Härma hans språk', ikon: 'retas' },
            { t: 'Låtsas att han inte finns', ikon: 'ga' }
          ],
          svar: [
            'Fint! Ari blev glad. Nu vet du vad han heter och var han kommer ifrån.',
            'Ari blir ledsen. Det är inte roligt att bli härmad.',
            'Ari blir ensam. Han är ny och känner ingen.'
          ],
          hint: 'Ari är ny. Välj det som låter honom berätta.'
        }
      ]
    },
    {
      nr: 3, namn: 'Nivå 3',
      intro: 'Nivå 3. Stå upp för andra. Vad gör du?',
      uppgifter: [
        {
          scen: { namn: 'Noah', kansla: 'ledsen', prop: 'tvabar' },
          fraga: 'Två barn retar Noah varje dag. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Säga ifrån och hämta en vuxen', ikon: 'vuxen' },
            { t: 'Stå bredvid och titta på', ikon: 'titta' },
            { t: 'Filma det', ikon: 'filma' }
          ],
          svar: [
            'Bra! Noah blev lättad. Du sa ifrån och hämtade en vuxen.',
            'Noah blir ledsen. Det känns som att alla tycker att det är okej.',
            'Noah blir ledsen, och filmen kan göra det värre för honom.'
          ],
          hint: 'Noah blir retad varje dag. Välj det som stoppar det.'
        },
        {
          scen: { namn: 'Maja', kansla: 'arg', prop: 'hand' },
          fraga: 'Maja vill inte kramas. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Respektera ett nej', ikon: 'stanna' },
            { t: 'Krama ändå', ikon: 'krama' },
            { t: 'Bli arg på henne', ikon: 'arg' }
          ],
          svar: [
            'Bra! Maja blev lättad. Ett nej gäller, även när man vill vara snäll.',
            'Maja blir arg och ledsen. Hon sa ju nej.',
            'Maja blir ledsen. Hon har rätt att bestämma över sin egen kropp.'
          ],
          hint: 'Maja sa nej. Välj det kortet som lyssnar på ett nej.'
        },
        {
          scen: { namn: 'du', kansla: 'ledsen', prop: 'pratbubbla' },
          fraga: 'Någon har sagt till klassen att du ljög. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Prata med hen i lugn och ro', ikon: 'prata' },
            { t: 'Sprida något elakt om hen', ikon: 'elakt' },
            { t: 'Skrika åt hen inför alla', ikon: 'arg' }
          ],
          svar: [
            'Bra! Ni pratade i lugn och ro, och det blev klart vad som hade hänt.',
            'Då blir fler ledsna, och det som var fel blir inte rätt.',
            'Då blir alla arga. Det är lättare att prata när ingen skriker.'
          ],
          hint: 'Välj det som reder ut saken utan att skada någon.'
        },
        {
          scen: { namn: 'Liam', kansla: 'radd', prop: 'lykta' },
          fraga: 'På utflykten är Liam rädd för mörkret. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Sitta bredvid och prata lugnt', ikon: 'sitta' },
            { t: 'Skratta åt honom', ikon: 'skratta' },
            { t: 'Springa iväg', ikon: 'ga' }
          ],
          svar: [
            'Fint! Liam blev lugnare när du satt bredvid. Rädsla blir mindre med sällskap.',
            'Liam blir ledsen och ännu mer rädd. Han kan inte hjälpa att han är rädd.',
            'Liam blir ensam kvar i mörkret. Det är det värsta han vet.'
          ],
          hint: 'Liam är rädd. Välj det som ger honom sällskap.'
        },
        {
          scen: { namn: 'Ari', kansla: 'utanfor', prop: 'bricka' },
          fraga: 'En ny elev vet inte var matsalen är. Vad gör du?',
          ratt: 0,
          alt: [
            { t: 'Visa vägen dit', ikon: 'visa' },
            { t: 'Säga att han får leta själv', ikon: 'ga' },
            { t: 'Peka åt fel håll', ikon: 'retas' }
          ],
          svar: [
            'Bra! Ari hittade till matsalen och blev glad för hjälpen.',
            'Ari blir ledsen. Han är ny och hittar inte här än.',
            'Ari blir ledsen och förvirrad. Det var ett skämt som gjorde ont.'
          ],
          hint: 'Ari är ny och behöver hjälp att hitta. Välj det kortet.'
        }
      ]
    }
  ];

  var FRASER = {
    start: 'Känslokortet. Titta på den som är ledsen, arg eller rädd. Välj det du gör.',
    ratt: 'Rätt! Du valde det som hjälper.',
    klarniva: 'Nivån är klar! Du hjälpte alla i korten.',
    klar: 'Alla nivåer är klara! Du är en bra kompis.',
    hint: 'Titta på den andra personen. Välj det som hjälper.'
  };

  var ANTAL = nivaer.reduce(function (a, n) { return a + n.uppgifter.length; }, 0);

  G.KK = { nivaer: nivaer, FRASER: FRASER, ANTAL: ANTAL };
})();
