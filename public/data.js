/* Syrabasen – data och ALL text appen säger, inklusive ihopsatta meningar.
   generate.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 KE.7-9.1.2. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'pH-skalan',
      scen: 'phskala',
      intro: 'Nivå 1. pH-skalan. Vad är surt, vad är neutralt och vad är basiskt?',
      fel1: 'Inte riktigt. Titta på skalan: mitten är neutral, vänster om mitten är surt och höger om mitten är basiskt.',
      uppgifter: [
        { q: 'Vad betyder pH 3?', svar: ['Neutralt', 'Surt', 'Basiskt'], ratt: 1,
          bra: 'Rätt! pH under 7 är surt. Ju lägre tal, desto surare är ämnet.',
          fel2: 'pH 3 är surt. Allt under 7 på skalan är surt, och 7 är neutralt.' },
        { q: 'Vilket pH har rent vatten?', svar: ['7', '0', '14'], ratt: 0,
          bra: 'Rätt! Rent vatten har pH 7 och är neutralt – varken surt eller basiskt.',
          fel2: 'Rent vatten har pH 7. Det är mitten av skalan och kallas neutralt.' },
        { q: 'Vad kallas ett ämne som har pH över 7?', svar: ['Surt', 'Neutralt', 'Basiskt'], ratt: 2,
          bra: 'Rätt! pH över 7 är basiskt. Tvål och ammoniak är basiska.',
          fel2: 'Över 7 är ämnet basiskt. Under 7 är det surt.' },
        { q: 'Vad händer med pH när man späder en syra med mycket vatten?', svar: ['Det sjunker mot 0', 'Det stiger mot 7', 'Det stannar på 3'], ratt: 1,
          bra: 'Rätt! När syran späds ut blir den svagare och pH stiger mot 7, men det blir aldrig mer än 7 av att bara späda.',
          fel2: 'Späder man en syra blir den svagare, så pH stiger mot 7. Det sjunker inte.' },
        { q: 'Vilket av dessa är surast?', svar: ['Citron, pH 2', 'Mjölk, pH 6,5', 'Tvål, pH 9'], ratt: 0,
          bra: 'Rätt! Citron har pH 2 och är surast. Mjölk är nästan neutral och tvål är basisk.',
          fel2: 'Citronen är surast, pH 2. Lägst pH betyder surast.' }
      ]
    },
    {
      namn: 'Indikatorer',
      scen: 'indikator',
      intro: 'Nivå 2. Indikatorer. Hur kan man se om ett ämne är surt eller basiskt?',
      fel1: 'Inte riktigt. En indikator är ett ämne som byter färg när pH ändras – tänk på lackmuspapper.',
      uppgifter: [
        { q: 'Vad gör en indikator?', svar: ['Byter färg beroende på pH', 'Tar bort all syra', 'Gör vattnet rent'], ratt: 0,
          bra: 'Rätt! En indikator byter färg när pH ändras. Färgen berättar om ämnet är surt eller basiskt.',
          fel2: 'En indikator byter färg beroende på pH. Den tar inte bort något ur vätskan.' },
        { q: 'Vad händer med blått lackmuspapper i ättika?', svar: ['Det blir blått', 'Det blir rött', 'Det blir vitt'], ratt: 1,
          bra: 'Rätt! Ättika är sur, och då blir blått lackmuspapper rött.',
          fel2: 'I ättika, som är sur, blir blått lackmuspapper rött.' },
        { q: 'Vad händer med rött lackmuspapper i tvålvatten?', svar: ['Det blir blått', 'Det blir rött', 'Det bleknar'], ratt: 0,
          bra: 'Rätt! Tvålvatten är basiskt, och då blir rött lackmuspapper blått.',
          fel2: 'Tvålvatten är basiskt, så rött lackmuspapper blir blått.' },
        { q: 'Vilken färg får fenolftalein i en basisk lösning?', svar: ['Rosa', 'Färglös', 'Grön'], ratt: 0,
          bra: 'Rätt! Fenolftalein är färglöst i surt och neutralt vatten men rosa i en bas.',
          fel2: 'Fenolftalein blir rosa i en bas. I syra är det färglöst.' },
        { q: 'Varför mäter man pH i ett akvarium?', svar: ['För att vattnet ska bli varmare', 'För att fiskarna bara mår bra inom ett visst pH', 'För att algerna ska försvinna'], ratt: 1,
          bra: 'Rätt! Fiskarna mår bara bra inom ett visst pH. Blir vattnet för surt eller för basiskt blir de sjuka.',
          fel2: 'Man mäter pH för att fiskarna bara mår bra inom ett visst pH. Värmen mäts med termometer.' }
      ]
    },
    {
      namn: 'Neutralisation',
      scen: 'neutralisation',
      intro: 'Nivå 3. Neutralisation. Vad händer när en syra möter en bas?',
      fel1: 'Inte riktigt. När en syra och en bas blandas tar de ut varandra och det bildas två nya ämnen.',
      uppgifter: [
        { q: 'Vad bildas när en syra reagerar med en bas?', svar: ['Salt och vatten', 'Bara syre', 'Koldioxid och socker'], ratt: 0,
          bra: 'Rätt! Syran och basen tar ut varandra och det bildas salt och vatten. Det kallas neutralisation.',
          fel2: 'Det bildas salt och vatten. Syran och basen tar ut varandra.' },
        { q: 'Vad heter saltet som bildas när saltsyra reagerar med natriumhydroxid?', svar: ['Natriumsulfat', 'Natriumklorid', 'Kalciumklorid'], ratt: 1,
          bra: 'Rätt! Saltsyra och natriumhydroxid ger natriumklorid och vatten. Natriumklorid är samma salt som i maten.',
          fel2: 'Det blir natriumklorid: natrium från basen och klorid från saltsyran.' },
        { q: 'Vad bildas när en syra reagerar med ett metallkarbonat, till exempel bakpulver?', svar: ['Koldioxid', 'Syre', 'Klor'], ratt: 0,
          bra: 'Rätt! Syra och karbonat bildar koldioxid, som bubblar ut. Därför fräser bakpulver i en sur deg.',
          fel2: 'Det bildas koldioxid. Gasen bubblar ut och gör att det fräser.' },
        { q: 'Hur kan man visa att en gas är koldioxid?', svar: ['Den gör kalkvatten grumligt', 'Den brinner med låga', 'Den blir blå i lackmus'], ratt: 0,
          bra: 'Rätt! Koldioxid gör kalkvatten grumligt. Det är det säkra provet i laboratoriet.',
          fel2: 'Koldioxid gör kalkvatten grumligt. Den brinner inte och ändrar inte lackmus.' },
        { q: 'Varför kan ett syraneutraliserande medel hjälpa mot halsbränna?', svar: ['Det ökar magsyran', 'Det neutraliserar en del av magsyran', 'Det bildar socker i magen'], ratt: 1,
          bra: 'Rätt! Medlet är basiskt och neutraliserar en del av den sura magsaften, så det svider mindre.',
          fel2: 'Medlet är basiskt och neutraliserar en del av magsyran. Det ökar den inte.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Syrabasen. Läs frågan och tryck på svaret som stämmer. Du får en ledtråd om du väljer fel.',
    klarniva: 'Snyggt! Nu går vi vidare till nästa nivå.',
    klar: 'Alla nivåer är klara! Nu kan du pH-skalan, indikatorerna och neutralisation.'
  };

  G.LF = { nivaer: nivaer, FRASER: FRASER, ANTAL: 15 };
})();
