/**
 * Familiens historie på dansk: teksten til fanen "Historie".
 *
 * Skrevet ud fra familiens bog om Poul og Karen og fra research/family-facts.md.
 * Det, der kun er sandsynligt, står som sandsynligt i teksten, og hvert kapitel
 * slutter med, hvor sikkert det er, og hvor det står.
 *
 * Markering i teksten: [[person-id|navn]] åbner personens profil i træet.
 * Eriks forældre og bedsteforældre er med vilje ikke med.
 */
window.FAMILY_STORY = (() => {
  const ao = (label, bsid, image) => ({
    label,
    url: `https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=${bsid}#${bsid},${image}`
  });
  const web = (label, url) => ({ label, url });
  const text = (label) => ({ label });

  const BOOK = text('Familiens bog om Poul og Karen, skabt af samtaler mellem Jytte og Ole Mathiesen, Lena Hørlyk Petersen, Jan Mathiesen og Pia Hørlyk Brogaard');
  const DDD = (label) => web(`${label} (afskrift i Dansk Demografisk Database)`, 'https://ddd.dda.dk/soeg_person.asp');

  return {
    title: 'Familien bag kiosken',
    lead: 'Historien om Poul og Karen, om de fire slægter, der mødtes i Kolding, og om kiosken på hjørnet af Sct. Jørgens Gade og Vesterbrogade.',
    hero: {
      src: 'story/kiosk.jpg',
      width: 1100,
      height: 1010,
      alt: 'Kælderkiosk på et gadehjørne med reklamer for ugeblade, et højt KIOSK-skilt og en person på trappen i døren',
      caption: 'Kiosken på hjørnet af Sct. Jørgens Gade og Vesterbrogade. Foto fra familiens bog.'
    },
    chapters: [
      {
        id: 'trappen',
        title: 'Kysset under trappen',
        when: 'Kolding, omkring 1940',
        branch: 'root',
        blocks: [
          { p: 'I Munkegade i Kolding lå en lille chokoladeforretning, og bag disken stod [[karen_horlyk|Karen Marie Hørlyk]]. Ikke langt derfra klippede [[poul_larsen|Poul Andreas Larsen]] hår i en herresalon. Han blev forelsket i den unge pige med chokoladerne.' },
          { fig: 'story/archive/kolding-munkegade-1930.jpg', width: 1280, height: 1264, alt: 'Udsigt over Munkegade i Kolding set mod Klostergade omkring 1930', caption: 'Munkegade i Kolding omkring 1930, set mod Klostergade. Kolding Stadsarkiv (B2983).' },
          { p: 'Karen boede hos sine forældre i Ågade sammen med sine søskende. En aften kom hendes yngste lillebror, [[bent_horlyk|Bent]], forbi trappen i ejendommen. Under den stod Poul og Karen og kyssede. Bent kan højst have været ti år, og det er ham, der har fortalt historien videre.' },
          { fig: 'story/archive/kolding-aagade-3.jpg', width: 1280, height: 921, alt: 'Ejendommen Ågade 3 i Kolding fotograferet 1960–1965 med Solgården i baggrunden', caption: 'Ågade 3 i Kolding — huset hvor Karen voksede op, og hvor Bent så dem under trappen. Kolding Stadsarkiv (B2496, 1960–1965).' },
          { quote: 'Kyssene førte til ægteskab og to piger, Lis og Jytte.', by: 'Familiens bog' },
          { p: 'De to under trappen var begge født i Kolding, men deres familier var kommet dertil fra hver sin kant: fra Sverige og Fyn, fra gårdene omkring Egtved, fra det Sønderjylland, der dengang var tysk, og fra klitterne ved Vesterhavet. For at forstå, hvordan de endte under den samme trappe, må vi et stykke tilbage.' },
          { fig: 'story/gathering.jpg', width: 1100, height: 680, alt: 'Tre mænd og tre kvinder står tæt mellem to vinduer med et lille portræt på væggen', caption: 'Familiebogens første billede. Familien foreslår, at Karen Marie, hendes søster Erna og Poul er blandt de seks. Billedet er udateret og uden navne.' }
        ],
        certainty: 'Mødet i Munkegade og kysset er Bents erindring, som den er gengivet i familiens bog. Hvornår det skete, står der ikke. Bent er født i august 1931, og Lis kom til verden i april 1942, så det må være før det.',
        sources: [
          BOOK,
          ao('Folketælling 1940, Ågade 3: Karen og hendes søskende', 245479, 46750478),
          web('Kolding Stadsarkiv — Munkegade ca. 1930 (B2983)', 'https://arkiv.dk/vis/2446645'),
          web('Kolding Stadsarkiv — Ågade 3, 1960–1965 (B2496)', 'https://arkiv.dk/vis/2449724')
        ]
      },
      {
        id: 'poul',
        title: 'Drengen fra Dyrehavegårdsvej',
        when: 'Kolding, 1917–1940',
        branch: 'larsen',
        blocks: [
          { p: 'Poul blev født den 14. oktober 1917 på Dyrehavegårdsvej 33. Hans far, [[carl_gustav_larsen|Carl Gustav Larsen]], var kusk. Hans mor hed [[anna_johanne_schjonnemann|Anna Johanne Schjønnemann]]. De havde lært livet på landet at kende: Da de blev gift i Bramdrup året før, arbejdede de begge på gården Hvidsminde.' },
          { fig: 'story/archive/bramdrup-kirke-1914.jpg', width: 806, height: 1280, portrait: true, alt: 'Postkort fra 1914 med Nørre Bramdrup Kirke udefra og indefra', caption: 'Bramdrup Kirke i 1914 — kirken hvor Carl Gustav Larsen og Anna Johanne Schjønnemann blev viet den 2. november 1916. Foto: Øyvind Hede, Kolding Stadsarkiv (B36180).' },
          { fig: 'story/archive/kolding-dyrehavegaardsvej-1916.jpg', width: 1280, height: 887, alt: 'Dyrehavegårdsvej i Kolding som grusvej i 1916 med træer og fortove', caption: 'Dyrehavegårdsvej i 1916, mens den endnu var grusvej — året før Poul blev født i nr. 33. Kolding Stadsarkiv (B3990).' },
          { p: 'Ved dåben den 11. november stod Pouls mor selv ved døbefonten. Med som faddere var landmand Poul Larsen og hustru fra Ødis, drengens farfar og farmor, og købmand Kristian Schønnemann fra Vonsild, som sandsynligvis var hans morbror.' },
          { fig: 'story/archive/kolding-sct-nicolai-1915.jpg', width: 1280, height: 933, alt: 'Sct. Nicolai Kirke i Kolding fotograferet i 1915', caption: 'Sct. Nicolai Kirke i Kolding, 1915 — her blev både Poul, Karen, Erna, Åge og Laurits døbt. Kolding Stadsarkiv (B17433).' },
          { fig: 'story/daab-poul-1917.jpg', full: 'scans/sn_1914F_p132.jpg', wide: true, width: 1723, height: 216, alt: 'Håndskrevet linje i kirkebogen om Poul Andreas Larsens fødsel og dåb', caption: 'Poul i kirkebogen for Skt. Nikolaj Sogn, 1917, nr. 151. Yderst til højre står fadderne.' },
          { fig: 'story/archive/kolding-map-1911-17.jpg', width: 1280, height: 972, wide: true, alt: 'Kort over Kolding med Slotssøen, åen og havnen', caption: 'Kolding i begyndelsen af 1900-tallet. Syd for Slotssøen ligger den gamle bykerne mellem slottet og åen. Arkiv.dk.' },
          { p: 'Få år efter var Anna Johanne væk. Da folketællingen blev skrevet i begyndelsen af 1921, var Carl Gustav enkemand, og Poul var tre år. En husbestyrerinde på 25, [[anne_marie_fredslund|Anne Marie Fredslund]], passede hjemmet. Den 9. september samme år blev hun og Carl Gustav gift. Poul fik med tiden tre mindre søskende: Laurits, Helga og Lydia.' },
          { fig: 'story/archive/kolding-langelinie-1937.jpg', width: 960, height: 1280, portrait: true, alt: 'Husene på Langelinie ved Borgergade i Kolding fotograferet i december 1937', caption: 'Langelinie ved Borgergade i 1937 — gaden hvor Carl Gustav boede med lille Poul i 1921, og hvor Laurits blev født i nr. 12 i 1923. Kolding Stadsarkiv (B15254).' },
          { p: 'Familien flyttede til Borgergade 10, hvor Carl Gustav stod i vejviseren fra 1929. Poul blev barber. I november 1940 boede tre generationer i ejendommen: Poul på 23, hans far og hans farfar, den gamle Poul Larsen på 74.' },
          { fig: 'story/archive/kolding-borgergade-1940.jpg', width: 1280, height: 899, alt: 'Borgergade i Kolding med gadelygte og lave byhuse 1935–1945', caption: 'Borgergade i Kolding omkring 1935–1945, hvor tre generationer af familien Larsen boede i nr. 10. Kolding Stadsarkiv (B2511).' },
          { p: 'Familiens bog husker Carl Gustav på 1. sal i Borgergade med en lille undulat og ”husbestyrerinden” Andrea. Ovenpå boede Pouls bror Laurids med sin kone, Ida, og deres to drenge.' },
          { fig: 'story/portrait.jpg', width: 1200, height: 930, alt: 'Gammelt atelierfoto af en kvinde og en mand med fem børn', caption: 'Atelierfotoet står på bogens side om Borgergade. Vi ved ikke, hvem familien på billedet er.' }
        ],
        certainty: 'Fødsel, dåb, vielser og folketællinger er læst i originalerne. Anna Johannes død er ikke fundet i kirkebogen endnu. Vi ved kun, at hun levede ved dåben i november 1917 og var død før folketællingen i 1921. Om bogens Andrea er en senere husbestyrerinde eller et kælenavn for Anne Marie, er uvist.',
        sources: [
          BOOK,
          ao('Pouls fødsel og dåb, Kolding Skt. Nikolaj 1917, nr. 151', 165667, 27829922),
          ao('Forældrenes vielse, Bramdrup 1916', 160456, 26968188),
          ao('Folketælling 1940, Borgergade 10', 245269, 46736852),
          text('Folketælling 1921, Langelinie, Kolding (scanning i Pouls og Carl Gustavs profil)'),
          web('Kolding Stadsarkiv — Dyrehavegårdsvej 1916 (B3990)', 'https://arkiv.dk/vis/2230608'),
          web('Kolding Vejviser 1929 (hele bindet) — Borgergade 10', 'https://slaegtsbibliotek.dk/2023/938263.pdf'),
          web('Kolding Stadsarkiv — Borgergade 1935–1945 (B2511)', 'https://arkiv.dk/vis/2446312')
        ]
      },
      {
        id: 'karen',
        title: 'Murermesterens datter i Ågade',
        when: 'Kolding, 1914–1940',
        branch: 'horlyk',
        blocks: [
          { p: 'Karen kom til verden den 12. maj 1919 i Ågade 3. Hendes far, [[laurids_horlyk_1880|Lauritz Hørlyk]], var murer fra Jernhyt ved Haderslev. Hendes mor, [[jensine_marie_jensen|Jensine Marie Jensen]], blev kaldt Marie og kom helt ude fra Dybe ved Lemvig. Også Marie var datter af en murer.' },
          { fig: 'story/archive/kolding-aagade-1914.jpg', width: 1280, height: 940, wide: true, alt: 'Ågade i Kolding omkring 1914–1918 med hvidt hjørnehus til venstre og Kolding Sydbaners skinner langs gaden', caption: 'Ågade nyopført omkring 1914–1918 af murermester Chr. Jensen ”for at holde arbejde til de bedste svende”. Det hvide gavlehus til venstre er Ågade 3, og i forgrunden løber Kolding Sydbaners skinner. Foto: Burcharth, Kolding Stadsarkiv (B3855).' },
          { p: 'I 1921 fyldte familien godt i huset. Lauritz, Marie og de tre ældste børn, [[erna_horlyk|Erna]], [[aage_horlyk|Åge]] og Karen, boede på 2. sal. Nede i stuen boede Lauritz’ søster [[augusta_horlyk|Augusta]], som var handlende. Siden kom [[ejgil_horlyk|Eigil]], [[elna_horlyk|Elna]] og til sidst Bent.' },
          { fig: 'story/aagade-1921.jpg', full: 'scans/ft1921_aagade3.jpg', width: 1330, height: 383, alt: 'Håndskrevet folketællingsskema med familien Hørlyck i Ågade 3', caption: 'Ågade 3 i folketællingen 1921. Augusta står øverst, i stuen. Nederst Lauritz, Marie, Erna, Aage og Karen på 2. sal.' },
          { fig: 'story/wave3/1943-52-detail.jpg', full: 'story/wave3/1943-52.jpg', width: 720, height: 330, alt: 'Elna og Erna G Hørlyck står begge som husassistenter i Aagade 3', caption: 'Kolding Vejviser 1943, PDF-side 52. Karens søstre Elna og Erna står på hver sin linje under Hørlyck. Stregen foran Ernas navn gentager efternavnet.' },
          { p: 'Lauritz var murersvend, da Karen blev født. Det var ham, der gav hende det kælenavn, hun beholdt:' },
          { quote: 'Jeg husker, at mor blev kaldt ”Kanne” fra barnsben, af sin far, den gamle murermester i Ågade.', by: 'Jytte, datter' },
          { p: 'Karen holdt af at læse Karen Blixens noveller, og Blixen var selv blevet kaldt ”Tanne” som barn. I 1940 var Karen 21 og stod stadig opført hos sine forældre i Ågade. I skemaet er hun ekspeditrice i en chokoladeforretning. I Kolding Stadsarkiv er der også bevaret atelierportrætter fra 1943–1944 af hendes ældre søster [[erna_horlyk|Erna]] — og et ungdomsportræt fra 1943, der efter vejviseren sandsynligvis viser søsteren [[elna_horlyk|Elna]].' },
          { fig: 'story/archive/erna-horlyk-1944.jpg', width: 878, height: 1280, portrait: true, alt: 'Sort-hvidt atelierportræt fra 1944 af Karens storesøster Erna Guldberg Hørlyk i stribet trøje', caption: 'Karens storesøster, husassistent frk. Erna Guldberg Hørlyk, Ågade — fotograferet i 1944 hos Knudsen og Jochumsen. Kolding Stadsarkiv (B9143).' }
        ],
        certainty: 'Karens forældre og søskende er sikre. De står i kirkebogen, i folketællingerne 1921 og 1940 og i Kolding Vejviser 1941 og 1943. Ernas portræt fra 1944 er navngivet i arkivet; i samme serie fra 1941 findes også to unavngivne Hørlyck-portrætter (B9144–B9145), som ligger i Artifacts til familiens genkendelse.',
        sources: [
          BOOK,
          text('Karens fødsel og dåb, Kolding Skt. Nikolaj 1919, nr. 61 (scanning i Karens profil)'),
          text('Folketælling 1921, Ågade 3 (scanning i Lauritz’ profil)'),
          ao('Folketælling 1940, Ågade 3', 245479, 46750478),
          ao('Forældrenes vielse, Øse 1914, nr. 8', 173965, 29267156),
          web('Kolding Vejviser 1943, PDF-side 52 — Aagade 3', 'https://slaegtsbibliotek.dk/2023/938283.pdf#page=52'),
          web('Kolding Stadsarkiv — Frk. Erna Hørlyck, Ågade, 1944 (B9143)', 'https://arkiv.dk/vis/2445241'),
          web('Kolding Stadsarkiv — Ågade ca. 1914–1918 (B3855)', 'https://arkiv.dk/vis/2443880')
        ]
      },
      {
        id: 'fire-egne',
        title: 'Fire egne, én by',
        when: 'Hvor de kom fra',
        branch: 'root',
        blocks: [
          { p: 'Poul og Karen havde fire bedsteforældrepar, og ingen af dem hørte oprindelig til i Kolding. Byen voksede, og der var brug for folk, der kunne køre med heste, mure og bestille noget. En efter en kom de.' },
          { fig: 'story/archive/kolding-akseltorv-1922.jpg', width: 1280, height: 885, alt: 'Akseltorv i Kolding omkring 1920–1925 med handlende og byhuse', caption: 'Akseltorv i Kolding omkring 1920 — den voksende købstad, som trak alle fire slægter til sig. Kolding Stadsarkiv (B21284).' },
          { map: true, caption: 'Farverne er de samme som i træet: Larsen er blå, Schjønnemann grøn, Hørlyk blommefarvet og Jensen gul.' },
          { p: 'Længst væk fra kom Pouls farmor, der var født i Närke i Sverige, godt 500 kilometer fra Kolding i lige linje. Tættest på boede hans mors familie, som i generationer havde holdt sig inden for en dagsrejse af byen. De næste fire kapitler følger slægterne én ad gangen.' }
        ],
        certainty: 'Stederne er fødesteder fra kirkebøger og folketællinger. At byens vækst trak dem til, er en forklaring, der ligger lige for. Ingen af kilderne siger, hvorfor de flyttede.',
        sources: [text('Kirkebøger og folketællinger, nævnt under de enkelte kapitler')]
      },
      {
        id: 'larsen',
        title: 'Kusken og den svenske pige',
        when: 'Ladby og Närke, 1808–1940',
        branch: 'larsen',
        blocks: [
          { p: 'Pouls farfar hed også Poul Larsen. [[paul_larsen_1866|Han]] blev født den 4. januar 1866 i Ladby på Fyn. Hans mor, [[mette_cathrine_larsen|Mette Cathrine Larsen]], var 26 år og ugift. Som far opgav hun karlen [[jens_nielsen_1866|Jens Nielsen]], men hvor han var, vidste præsten ikke. Blandt fadderne stod en husmand, Lars Povlsen fra Ladby. Det var sandsynligvis Mette Cathrines egen far.' },
          { p: '[[lars_povelsen_1807|Lars Poulsen]] var husmand og skrædder, og han havde haft sin del af livets omskiftelser. Han blev gift fire gange: i 1829, 1834, 1836 og 1838. Den sidste gang var det med sin husbestyrerinde, [[kirstine_hansdatter_1808|Kirstine Hansdatter]]. Begge var 30 år, og fire måneder senere kom Mette Cathrine. Godt firs år efter gjorde Lars’ oldebarn Carl Gustav det samme og giftede sig med sin husbestyrerinde.' },
          { fig: 'story/archive/kolstrup-kirke-1930.jpg', width: 802, height: 1280, portrait: true, alt: 'To ældre fotografier af Kølstrup Kirke omkring 1930–1935', caption: 'Kølstrup Kirke på Fyn omkring 1930–1935 — sognekirken for Lars Poulsen og Poul Larsen i Ladby. Foto: Jens Larsen, Kølstrup Sogns Lokalhistoriske Arkiv (B133).' },
          { p: 'Den unge Poul Larsen rejste til Sønderjylland og blev kusk ved Haderslev. Her mødte han [[mathilde_gustavsdatter|Mathilde Gustavsdotter]] fra Kräcklinge i Närke. Den 14. september 1891 fik de Carl Gustav. To uger senere skrev præsten i Kräcklinge under på Mathildes papirer, og den 24. oktober blev hun og Poul viet i Åstrup Kirke. Samme dag blev deres søn døbt.' },
          { fig: 'story/archive/kracklinge-kyrka-1937.jpg', width: 561, height: 600, small: true, alt: 'Den fritstående klokkestabel i træ ved Kräcklinge kyrka i Närke i Sverige, 1937', caption: 'Klokkestablen fra 1640’erne ved Kräcklinge kyrka i Närke — Mathilde Gustavsdotters hjemmesogn i Sverige. Foto: Bertil Waldén, 1937 (Riksantikvarieämbetet / KMB).' },
          { fig: 'story/vielse-1891.jpg', full: 'scans/aastrup_1871V_p151.jpg', width: 925, height: 570, alt: 'Håndskrevet vielsesindførsel fra 1891', caption: 'Vielsen i Åstrup den 24. oktober 1891. Til højre er præstens attest fra Kräklinge i Sverige noteret.' },
          { fig: 'story/archive/aastrup-kirke-1905.jpg', width: 1179, height: 732, alt: 'Ældre postkorttegning af Åstrup Kirke ved Haderslev omkring 1900–1910', caption: 'Åstrup Kirke ved Haderslev omkring 1900–1910, hvor Poul og Mathilde blev viet og Carl Gustav døbt. Historie Haderslev (B13261).' },
          { p: 'Senere fik de et lille landbrug i Ødis syd for Kolding. Da barnebarnet Poul blev døbt i 1917, tog de turen ind til byen og stod fadder. Som gammel boede Poul i Kolding, i samme ejendom som sin søn.' },
          { fig: 'story/archive/odis-kirke-1920.jpg', width: 1280, height: 930, alt: 'Ødis Kirke set fra syd omkring 1920', caption: 'Ødis Kirke omkring 1920 — sognet hvor farfar Poul Larsen og Mathilde havde deres lille landbrug. Lokalhistorisk Arkiv i Vamdrup (B30688).' }
        ],
        certainty: 'Linjen fra Poul til Mette Cathrine, Lars og Kirstine er læst i kirkebøgerne. Jens Nielsen er far, fordi Mette Cathrine opgav ham, og det kan ikke efterprøves. Mathildes forældre er kun kendt fra de danske bøger; de svenske er ikke undersøgt. Hvornår den gamle Poul døde, ved vi ikke. Han levede i november 1940.',
        sources: [
          ao('Poul Larsens fødsel, Kølstrup 1866, nr. 1', 449087, 80675007),
          ao('Mette Cathrines fødsel, Kølstrup 1839, nr. 1', 449084, 80674892),
          ao('Lars og Kirstines vielse, Kølstrup 1838, nr. 5', 449082, 80674840),
          ao('Poul og Mathildes vielse, Åstrup 1891, nr. 4', 203021, 38502538),
          ao('Carl Gustavs dåb, Åstrup 1891, nr. 13', 203021, 38502436),
          ao('Poul Larsen i folketællingen 1940, Borgergade 10', 245269, 46736854)
        ]
      },
      {
        id: 'schjonnemann',
        title: 'Et navn med mange stavemåder',
        when: 'Dalby, Jordrup og Egtved, 1745–1917',
        branch: 'schjonnemann',
        blocks: [
          { p: 'Pouls mor bar et navn, som præsterne aldrig blev enige om. Schjønnemann, Schønemann, Schönnemann og Skjønnemand er alle den samme familie. Det tidligste sted, vi selv har læst navnet, er i kirkebogen fra Dalby lige syd for Kolding. Her blev [[peder_lauritzen_skionnemand|Peder Lauritsen Skjønnemand]] døbt den 16. november 1811.' },
          { fig: 'story/daab-peder-1811.jpg', full: 'scans/dalby_1762F_p45.jpg', width: 890, height: 150, alt: 'Falmet håndskrift i kirkebogen fra 1811', caption: 'Peder i Dalby Kirkebog, født den 15. og døbt den 16. november 1811. Efternavnet er understreget.' },
          { p: 'Peders forældre var gårdmand [[lauritz_jensen_skionnemand|Lauritz Jensen]] og [[mette_hansdatter_hartwig|Mette Hansdatter]] i Tved. Hendes far var sognefoged. Lauritz’ egne forældre blev gift i 1772, og hans morforældre allerede i 1745. Men Peder blev ikke gårdmand. Han flyttede til Jordrup og levede som daglejer, og det samme gjorde hans søn [[niels_christian_schonemann|Niels Christian]].' },
          { fig: 'story/archive/dalby-kirke-1950.jpg', width: 1280, height: 937, alt: 'Dalby Kirke syd for Kolding omkring 1950', caption: 'Dalby Kirke syd for Kolding — hvor Lauritz og Mette blev viet i 1802, og Peder blev døbt i 1811. Kolding Stadsarkiv (B13226).' },
          { p: 'Niels Christians søn, [[andreas_peter_schonemann|Andreas Peter]], blev gift med [[maren_jensen_1864|Maren Jensen]] fra Vollund ved Egtved. Anna Johanne kom til verden anden juledag 1890, mens forældrene boede til leje på Bølling Mark.' },
          { fig: 'story/archive/egtved-kirke-1920.jpg', width: 820, height: 1280, portrait: true, alt: 'Egtved Kirke og den gamle præstegård omkring 1920', caption: 'Egtved Kirke og den gamle præstegård omkring 1920 — her blev Maren (1864) og Anna Johanne (1890) døbt, og her ligger ”Hanne” begravet. Egtved Lokalhistoriske Arkiv (B142).' },
          { p: 'Marens far, [[jens_pedersen_1826|Jens Pedersen]], var husmand, men i folketællingen 1860 står han også som høker. Han solgte altså småvarer ved siden af landbruget. Hans kone, [[johanne_jensdatter_1829|Hanne]], var sandsynligvis datter af smeden i Veerst. Da Anna Johannes søn Poul næsten hundrede år senere åbnede kiosk, var han ikke den første i slægten bag en disk.' },
          { fig: 'story/archive/brakker-1925.jpg', width: 1280, height: 862, alt: 'Fire postkortmotiver fra Brakker i 1920’erne: brugs, smedie, Brakkergård og skole', caption: 'Partier fra Brakker i 1920’erne — landsbyen hvor Johanne (”Hanne”) Jensdatter boede som husejerske til sin død i 1901. Øster Starup Lokalarkiv (B367).' }
        ],
        certainty: 'Anna Johanne, hendes forældre og Marens forældre er sikre. Leddene fra Andreas Peter og tilbage til Peder i Dalby er sandsynlige: Det sjældne navn, alderen og sognene passer, men deres dåb er ikke læst. Vielsen i 1745 kender vi kun fra andre slægtsforskere.',
        sources: [
          ao('Anna Johannes fødsel, Egtved 1890, nr. 30', 384923, 74097928),
          ao('Marens fødsel, Egtved 1864, nr. 24', 386711, 74142350),
          ao('Peder Lauritsen Skjønnemands dåb, Dalby 1811, nr. 9', 201221, 38112431),
          ao('Lauritz og Mettes vielse, Dalby 1802, nr. 2', 201221, 38112559),
          DDD('Folketællinger 1834–1901 for Jordrup, Ågård, Vollund og Brakker'),
          web('Slægtsforskere om Skjønnemann i Dalby', 'https://forum.slaegt.dk/index.php/topic,11678.0.html')
        ]
      },
      {
        id: 'horlyk',
        title: 'Hørlyk og den ældste bog',
        when: 'Hammelev, Øsby og Halk, 1660–1914',
        branch: 'horlyk',
        blocks: [
          { p: 'Da Karens far, Lauritz, blev født i Jernhyt den 13. februar 1880, hørte Haderslev-egnen til Tyskland. Sådan havde det været siden krigen i 1864, og sådan blev det ved til 1920. Lauritz var søn af gårdmand [[laurits_horlyk_1853|Laurids Hørlyk]] og [[maren_iversen_1854|Maren Iversen]]. I 1906 slog han sig ned i Kolding, nord for grænsen. Hvorfor ved vi ikke.' },
          { fig: 'story/archive/jernhyt-1900.jpg', width: 1280, height: 726, alt: 'Stråtækt købmandsforretning, hestevogn og smedie i Jernhyt omkring år 1900', caption: 'Jernhyt i år 1900 — landsbyen hvor Lauritz Hørlyk blev født i 1880. Lokalhistorisk Arkiv for Vojens-området (B6354).' },
          { fig: 'story/wave3/1897-4-detail.jpg', full: 'story/wave3/1897-4.jpg', width: 620, height: 340, alt: 'Auktion over indbo, dyr og hø hos Lauritz Hørlyck i Jernhyt', caption: 'Dannevirke, 23. marts 1897, PDF-side 4. Lauritz Hørlyck i Jernhyt annoncerer en auktion den 31. marts. Navn og sted peger på Karens farfar, men annoncen oplyser ingen alder.' },
          { p: 'Hans slægt havde været bønder i Hammelev Sogn i flere generationer. De trykte lokalhistorier fører den tilbage til [[niels_hansen_hammelev|Niels Hansen]], født 1731, som var sandemand, altså en af de edsvorne mænd ved retten. Hans søn [[christen_nielsen_1759|Christian Nielsen]] druknede den 18. august 1819. Da Christians mor døde tre år tidligere, skrev præsten, at Christians børn alle blev kaldt Hørlyk. Lige nedenunder nævnte han Christians bror [[hans_nielsen_hammelev|Hans Nielsen]]. Bøgerne følger familien endnu to led tilbage, til Thomas Nielsen Hørlyk og hans kone, Sara, i Styding.' },
          { fig: 'story/wave3/1917-4-detail.jpg', full: 'story/wave3/1917-4.jpg', width: 570, height: 490, alt: 'Maren Hørlyk meddeler, at hendes mand Lauritz er død, 64 år gammel', caption: 'Kolding Socialdemokrat, 29. december 1917, PDF-side 4. Både alderen og hustruens navn passer på Karens farfar. Dødsannoncen oplyser hverken adresse eller dødsdato.' },
          { fig: 'story/archive/hammelev-kirke-1930.jpg', width: 857, height: 1280, portrait: true, alt: 'Postkort med to motiver fra Hammelev Bygade og Hammelev Kirke omkring 1930', caption: 'Hammelev Bygade og Hammelev Kirke omkring 1930 — slægterne Hørlyk og Ravns sogn gennem tohundrede år. Lokalhistorisk Arkiv for Vojens-området (B12087).' },
          { fig: 'story/archive/horlyk-domaenegaard-1899.jpg', width: 1280, height: 832, alt: 'Postkort med fire motiver fra domænegården Hørlyk ved Vojens, poststemplet 18. marts 1899', caption: '”Königl. Domäne Horlyk b. Woyens” — postkort fra 1899 med domænegården Hørlyk nær Hammelev. Foto: Andreas Andersen Juul, Museum Sønderjylland (B78345).' },
          { p: 'Christians kone, [[kirsten_laudsdatter|Kirsten]], kom fra Råd i Øsby Sogn. Følger man hendes mødre tilbage, når man til Halk syd for Haderslev og til en af de ældste bevarede sider i sognets kirkebog. Her står [[simon_knudsen_ytzen|Simon Knudsen]] fra Langmose og [[ingeborg_hansdatter_boysen|Ingeborg Hansdatter]]. De blev trolovet den 13. december 1660 og viet den 19. februar 1661.' },
          { fig: 'story/archive/sstarup-kirke-haderslev.jpg', width: 1180, height: 758, alt: 'Postkort fra 1915 over Haderslev Fjord med Sønder Starup Kirke på bredden', caption: 'Sønder Starup Kirke ved Haderslev Fjord, 1915 — sognekirken for forfædrene i Lunding, Vandling og Brorsbøl tilbage til 1707. Historie Haderslev (B32887).' },
          { fig: 'story/halk-1661.jpg', full: 'scans/halk_1660_p7.jpg', small: true, width: 485, height: 250, alt: 'Brunlig kirkebogsside med håndskrift fra 1661', caption: 'Simon Knudsen i Langmose og Ingeborg Hansdatter i Halk Kirkebog.' },
          { fig: 'story/archive/halk-langmose.jpg', width: 969, height: 909, alt: 'Den hvide hovedbygning på Langmose med navnet LANGMOSE over indgangsdøren set mellem allépiller', caption: 'Frigården Langmose (Halkvej 140) i Halk Sogn, hvor Simon Knudsen Ytzen fik sine friheder konfirmeret af Kong Frederik III. Museum Sønderjylland (B17498).' },
          { p: 'Det er den ældste vielse i træet, som vi har set i en kirkebog. Simon og Ingeborg levede syv slægtled før Karen — og i 1675 skænkede Simon et sæt messinglysestager til Halk Kirke med indskriften ”Simon Ytzen Langmos 1675”, som stadig står på alteret.' },
          { fig: 'story/archive/halk-kirke-interior-1925.jpg', width: 1181, height: 834, alt: 'Halk Kirkes kirkerum med prædikestol og alterbord i baggrunden, 1925–1930', caption: 'Halk Kirke set mod alteret omkring 1925–1930, hvor Simon Ytzens lysestager fra 1675 står. Historie Haderslev (B21029).' }
        ],
        certainty: 'Lauritz’ fødsel og forældre er sikre. Leddene mellem hans far og Thomas i Styding bygger mest på to trykte lokalhistorier, der citerer kirkebøgerne. Linjen til Simon og Ingeborg støttes af scannede kirkebøger. Træet går endnu længere tilbage, til år 1400, men det bygger på en slægtsbog med et hul på over hundrede år og er ikke bevist. Derfor stopper fortællingen her.',
        sources: [
          ao('Cathrine Marie Nielses’ død, Hammelev 1816, nr. 7', 201599, 38206340),
          ao('Lauritz’ fødsel, Hammelev 1880, nr. 4', 201603, 38207590),
          text('Folketælling 1921, Ågade 3: tilflyttet Kolding 1906'),
          web('Gamle slægter i Hammelev (PDF side 176–178 og 194–195)', 'https://slaegtsbibliotek.dk/2025/944254.pdf'),
          web('Gamle slægter i Ladegaard (PDF side 94, 198 og 270–271)', 'https://slaegtsbibliotek.dk/2023/929717.pdf'),
          text('Kirkebøger fra Øsby og Halk (scanninger i profilerne)')
        ]
      },
      {
        id: 'jensen',
        title: 'Mureren fra Vesterhavet',
        when: 'Vandborg, Dybe og Øse, 1856–1914',
        branch: 'jensen',
        blocks: [
          { p: 'Den 15. december 1856 kom der tvillinger på gården Guldberg i Vandborg — i dag Knakkervej 30, matrikel 26a, som [[jens_pedersen_nerup|Jens Pedersen Nerup]] ejede fra 1847 til 1871. Drengene fik navnene Christen og Niels, og de blev hjemmedøbt samme dag. Først palmesøndag året efter blev de båret i kirke. Ude i margenen ved Niels har præsten siden skrevet: ”Død i Nov 1858”.' },
          { fig: 'story/tvillinger-1856.jpg', full: 'scans/vandborg_1856_christen.jpg', wide: true, width: 1890, height: 360, alt: 'Kirkebogsside med to indførsler, mærket Tvillinger i margenen', caption: 'Tvillingerne i Vandborg Kirkebog 1856, nr. 7 og 8. Til venstre står ”Tvillinger”, nederst til højre noten om Niels’ død.' },
          { fig: 'story/archive/vandborg-guldbjerg-1950.jpg', width: 1280, height: 888, alt: 'Oliemaleri af gården Guldbjerg på Knakkervej 30 i Vandborg med høstakke i forgrunden', caption: 'Gården Guldbjerg (Knakkervej 30, Vandborg), malet af J. D. Flansmose i 1946 — Jens Pedersen Nerups gård 1847–1871 og tvillingernes fødested. Lokalhistorisk Arkiv for Klinkby og Omegn (B3563).' },
          { p: '[[christen_guldberg_jensen|Christen]] voksede op, blev murer og tog senere gårdens navn til sig som Guldberg. I 1885 giftede han sig i Fjaltring med [[marie_kirstine_pedersen|Marie Kirstine Pedersen]]. Hun var født i Sønder Nissum kun tre uger før ham. Hendes far, tømreren [[lorentz_peter_pedersen|Lorentz Peter Pedersen]], var selv kommet langvejs fra, helt nede fra Burkal ved den nuværende grænse.' },
          { p: 'Murerfamilien blev aldrig længe det samme sted. Man kan følge den på børnenes fødesteder: Lemvig i 1886, Dybe i 1889, Fanø i 1892 og Esbjerg i 1895 og 1898. I 1901 boede de i Vinding ved Vejle, og ti år senere i Øse øst for Varde.' },
          { p: 'Barnet fra Dybe var Jensine Marie, Karens mor. Den 8. maj 1914 blev hun gift i Øse med murersvenden Lauritz Hørlyk fra Kolding. Deres ældste datter fik navnet Erna Guldberg. Og da Karen blev døbt i 1919, stod en murer Kristian Jensen fra Agtrup fadder. Det var sandsynligvis hendes morfar.' },
          { fig: 'story/wave3/1902-3-detail.jpg', full: 'story/wave3/1902-3.jpg', width: 720, height: 330, alt: 'Lauritz Hørlyck blandt murerlærlingene under overskriften Svendeprøver', caption: 'Kolding Folkeblad, 1. maj 1902, PDF-side 3. En Lauritz Hørlyck står først blandt murerlærlingene. Navnet og faget passer på Karens far. Avisen oplyser ingen fødselsdato, så vi kan ikke være sikre.' },
          { fig: 'story/archive/ose-kirke-1900.jpg', width: 1280, height: 903, alt: 'Øse Kirke, den gamle skole og Øse Kro omkring 1890–1910', caption: 'Øse Kirke og den gamle skole omkring 1900 — her stod Lauritz Hørlyk og Jensine Marie brud den 8. maj 1914. Øse Sognearkiv (B3215).' },
          { fig: 'story/daab-karen-1919.jpg', full: 'scans/sn_1914F_girls_p187.jpg', wide: true, width: 1730, height: 208, alt: 'Håndskrevet linje i kirkebogen om Karen Marie Hørlyks fødsel og dåb', caption: 'Karen i kirkebogen for Skt. Nikolaj Sogn, 1919, nr. 61, med mureren fra Agtrup som fadder.' }
        ],
        certainty: 'Christen er sikker, fordi folketællingen 1901 giver mureren samme fødselsdag og fødesogn som drengen på Guldberg. Børnenes fødesteder kommer fra den samme folketælling. Hvornår Christen og Marie Kirstine døde, er ikke fundet endnu.',
        sources: [
          text('Christen og Niels, Vandborg 1856, nr. 7 og 8 (scanning i Christens profil)'),
          ao('Marie Kirstines fødsel, Sønder Nissum 1856, nr. 15', 387529, 74160895),
          ao('Vielsen i Fjaltring 1885, nr. 3', 386298, 74133250),
          ao('Jensine Maries fødsel, Dybe 1889, nr. 8', 386201, 74132000),
          DDD('Folketælling 1901, Vinding ved Vejle'),
          ao('Folketælling 1911, Øse', 64726, 12551908),
          ao('Lauritz og Maries vielse, Øse 1914, nr. 8', 173965, 29267156),
          web('Lokalhistorisk Arkiv for Klinkby — Guldbjerg, Knakkervej 30, Matr. 26a 1787–2009 (A943)', 'https://arkiv.dk/vis/2405436')
        ]
      },
      {
        id: 'gesten',
        title: 'Salonen i Gesten',
        when: 'Kolding, Sørvad og Gesten, 1941–1955',
        branch: 'root',
        blocks: [
          { p: 'Tilbage til de to under trappen. Poul og Karen blev viet i Immanuelskirken i Kolding den 14. december 1941. Det står i kirkebogen ved Lis’ fødsel. Familien boede på Kærmindevej. Lis blev født den 21. april 1942, og Jytte kom til, mens de stadig boede i byen.' },
          { fig: 'story/wave3/1943-72-detail.jpg', full: 'story/wave3/1943-72.jpg', width: 710, height: 230, alt: 'Poul, Rentier, Borgergade 10 og Poul A, Barber, Kærmindevej 21', caption: 'Kolding Vejviser 1943, PDF-side 72. Farfar og barnebarn står lige under hinanden. Den ældre Poul bor stadig i Borgergade 10. Barber Poul A Larsen er flyttet til Kærmindevej 21.' },
          { fig: 'story/archive/kolding-kaermindevej-1941.jpg', width: 1280, height: 854, alt: 'Huset Fremtiden på Kærmindevej 16 i Kolding fotograferet december 1941', caption: 'Huset Fremtiden på Kærmindevej 16, december 1941. Poul stod i vejviseren under nr. 21 i 1943. Kolding Stadsarkiv (B2558).' },
          { p: 'Så rykkede familien teltpælene op, først til Sørvad og siden til Gesten. Her fik Poul sin egen frisørsalon i hovedgaden. På billedet i bogen ses en høj ovn, stålrørsstole til kunderne og et akvarium.' },
          { fig: 'story/barber.jpg', width: 1200, height: 930, alt: 'Mand i hvid kittel bag en frisørstol i en salon med kakkelovn, flasker og akvarium', caption: 'Billedet fra bogens side om salonen i Gesten.' },
          { fig: 'story/archive/gesten-hovedgaden-frisor-1950s.jpg', width: 1280, height: 836, alt: 'Hovedgaden i Gesten i 1950’erne med købmandsforretning og herre- og damefrisør', caption: 'Hovedgaden i Gesten i 1950’erne med både købmandsforretning og herre- og damefrisør. Gesten Sognearkiv (B25).' },
          { p: 'De boede i en lejlighed på 1. sal over familien Søes’ købmandsbutik, og Karen hjalp til hjemme hos familien. Det var Søes’erne, der fandt på at kalde hende ”Lasse” efter efternavnet Larsen. Venskabet med dem og med ”Ras” og hendes familie holdt hele livet, også efter at Poul og Karen var flyttet til storbyen Kolding.' },
          { fig: 'story/archive/gesten-soes-1952.jpg', width: 1280, height: 810, wide: true, alt: 'Købmand Otto Søes og personale i hvide kitler bag disken i Købmandsgården i Gesten 1952–1953', caption: 'Inde i købmand Otto Søes’ butik (Købmandsgården, Tværgade 19 i Gesten) i 1952–1953 — netop mens Poul, Karen, Lis og Jytte boede ovenpå. Gesten Sognearkiv (B127).' },
          { fig: 'story/archive/gesten-soes-butik-1960.jpg', width: 1280, height: 1229, alt: 'Luftfoto af Købmandsgården i Gesten ved Gesten Station med butik i stuen og lejlighed på 1. sal', caption: 'Luftfoto af Otto Søes’ røde købmandsgård ved Gesten Station: butikken lå i stueetagen og Poul og Karens lejlighed lige ovenpå på 1. sal. Gesten Sognearkiv (F137).' },
          { fig: 'story/sisters.jpg', width: 1000, height: 1200, portrait: true, alt: 'Jytte og Lis med hovederne tæt sammen på et atelierportræt', caption: 'Søstrene Jytte og Lis, begge født Larsen. Familien har genkendt dem på det udaterede portræt fra afsnittet om Gesten.' }
        ],
        certainty: 'Det meste er familiens egne erindringer fra bogen. Vejviserne bekræfter, at barber Poul Larsen boede på Kærmindevej fra 1943 til 1946. Gesten Sognearkiv bekræfter købmand Otto Søes (1910–2000) og hans butik i 1952–1953.',
        sources: [
          BOOK,
          text('Kolding Kristkirkes Sogn, fødte piger 1942, nr. 49. Lis’ fødselsindførsel nævner forældrenes vielse.'),
          text('Familien har identificeret Jytte og Lis på portrættet fra bogen.'),
          web('Kolding Vejviser 1943, PDF-side 72 — Kærmindevej og Borgergade', 'https://slaegtsbibliotek.dk/2023/938283.pdf#page=72'),
          web('Mindeside for Lis Hørlyk Petersen', 'https://afdoede.dk/minde/200413/lis-hoerlyk-petersen'),
          web('Gesten Sognearkiv — Købmand Otto Søes med personale 1952–1953 (B127)', 'https://arkiv.dk/vis/5815812'),
          web('Gesten Sognearkiv — Hovedgaden i Gesten 1950’erne (B25)', 'https://arkiv.dk/vis/5423854')
        ]
      },
      {
        id: 'kiosken',
        title: 'Kiosken på hjørnet',
        when: 'Sct. Jørgens Gade 33, 1955–1985',
        branch: 'root',
        blocks: [
          { p: 'Ifølge én af familiens beretninger åbnede Poul og Karen den 6. december 1955 deres kiosk i en kælder på hjørnet af Sct. Jørgens Gade og Vesterbrogade. De solgte aviser, ugeblade, chokolade, tobak og lykønskningskort. Man kunne aflevere sin tipskupon, og man kunne ringe fra en indbygget telefonboks med drejeskive. På væggen udenfor boksen hang et tælleapparat, så samtalen kunne gøres op og betales.' },
          { fig: 'story/archive/kolding-map-1950.jpg', width: 947, height: 1280, portrait: true, alt: 'Bykort med gule gader, røde hovedveje og gaderegister nederst', caption: 'Kort over Kolding Købstad, 1950. Få år før kiosken åbnede, strakte byen sig langt syd for åen. Mod øst lå havnen med jernbanespor langs kajen. Arkiv.dk.' },
          { p: 'De første år boede alle fire i en lille lejlighed på 2. sal under kvisten. Senere flyttede Poul og Karen ned bag butikken: to bittesmå stuer, et køkken med gasblus og et toilet med ”verdens mindste håndvask”. Bagved lå en lille gård med blomster og solskin, hvor de kunne holde pause, og børnebørnene kunne lege.' },
          { fig: 'story/wave3/1958_59-167-detail.jpg', full: 'story/wave3/1958_59-167.jpg', width: 700, height: 320, alt: 'Kioskejer Poul A Larsen under nr. 33', caption: 'Kolding Vejviser 1958–59, PDF-side 167. Nederst i venstre spalte står Poul som kioskejer i Sct. Jørgensgade 33.' },
          { p: 'Rundt om dem lå et helt kvarter af små butikker. Købmand Sørensen boede diagonalt overfor, Adsbøls havde brødudsalg på det ene hjørne, og længere henne solgte fru Andersen blomster. Mælken kom med hestevogn, og når Lena havde sovet hos mormor og morfar, var hun med ude at give hesten et stykke gammelt franskbrød.' },
          { fig: 'story/sct-joergens-gade-1970s.jpg', width: 1600, height: 1215, wide: true, alt: 'Sort-hvidt gadefoto fra Sct. Jørgens Gade i 1970’erne ved krydset Vesterbrogade: til venstre ses KIOSK-skiltet på hjørnehuset, overfor ligger et brød- og isudsalg, i forgrunden til højre skiltet KØBMAND og i baggrunden Kolding By- og Amtssygehus', caption: 'Sct. Jørgens Gade i 1970’erne. På billedet ses bl.a. flere kiosker/købmænd og i baggrunden Kolding By- og Amtssygehus. Ukendt fotograf, Kolding Stadsarkiv.' },
          { fig: 'story/archive/kolding-maelkemand-1968.jpg', width: 1280, height: 826, alt: 'Mælkemand med hestevogn fuld af mælkekasser på en gade i Kolding i 1968', caption: 'Mælkemanden med hestevogn i Kolding i 1968 — præcis sådan kom mælken om morgenen, når Lena var med ude at give hesten et stykke gammelt franskbrød. Kolding Stadsarkiv (B35711).' },
          { fig: 'story/wave3/1963_64-78-detail.jpg', full: 'story/wave3/1963_64-78.jpg', width: 730, height: 250, alt: 'Sct. Jørgensgades Kiosk, Sct. Jørgensgade 33, telefon 4371', caption: 'Kolding Vejviser 1963–64, PDF-side 78. Ville man ringe til Sct. Jørgensgades Kiosk, skulle man dreje 4371.' },
          { quote: 'Var det en hanhund, hed den Skot og var det en hunhund, hed den Daisy.', by: 'Lena, barnebarn, om mormor og morfars skotskterriere' },
          { p: 'I 1965 åbnede Føtex i Helligkorsgade i S. W. Bruuns gamle tobaksfabrikkers bygninger. Karen holdt længe fast i den friskmalede kaffe hos købmand Sørensen, men til sidst blev prisforskellen for stor. En bærepose fra Føtex ville hun dog aldrig vise sig med på gaden. Købmanden måtte ikke se, at hun havde været ham utro med kaffen.' },
          { fig: 'story/archive/kolding-fotex-1977.jpg', width: 1280, height: 845, alt: 'Føtex i Helligkorsgade i Kolding ved juletid 1977 med kunder og hvide Føtex-bæreposer på fortovet', caption: 'Føtex i Helligkorsgade ved juletid 1977 — med netop den hvide bærepose, som Karen nødig ville gå forbi købmand Sørensen med. Kolding Stadsarkiv (B15592).' },
          { fig: 'story/table.jpg', width: 1200, height: 730, alt: 'Fem voksne ved et kaffebord med tændte lys foran et stort vindue', caption: 'Kaffebord i familiens bog. Heller ikke her står der navne.' },
          { p: 'I 1985, efter næsten tredive år, lukkede de butikken og gik på pension.' }
        ],
        certainty: 'Historierne er familiens egne. Bogen er ikke enig med sig selv om åbningen: Et sted står der 6. december 1955, et andet sted 1959, og et tredje omkring 1956–1957. En adresse i vejviseren for 1958–59 kan ikke i sig selv fastslå åbningsdagen.',
        sources: [
          BOOK,
          web('Kolding Vejviser 1958–59, PDF-side 167 — kioskejer Poul A Larsen', 'https://slaegtsbibliotek.dk/2023/938231.pdf#page=167'),
          web('Kolding Vejviser 1963–64, PDF-side 78 — Sct. Jørgensgades Kiosk', 'https://slaegtsbibliotek.dk/2024/941522.pdf#page=78'),
          web('Kolding Stadsarkiv — Sct. Jørgens Gade i 1970’erne (ukendt fotograf)', 'https://koldingstadsarkiv.dk/'),
          web('Kolding Stadsarkiv — Føtex i Helligkorsgade 1977 (B15592)', 'https://arkiv.dk/vis/2214872')
        ]
      },
      {
        id: 'kanne',
        title: 'Næsten hundrede år',
        when: 'Kolding, 1985–2018',
        branch: 'root',
        blocks: [
          { p: 'Poul døde den 21. december 1988 efter perioder med sygdom. Han blev 71 år.' },
          { p: 'Karen levede næsten tredive år mere. Hun overlevede de fleste af sine veninder, naboer og kunder og alle sine søskende undtagen Bent, drengen fra trappen. Den 13. juli 2018 døde hun, 99 år gammel og mæt af dage. Familien havde hende mistænkt for selv at have valgt tidspunktet:' },
          { quote: 'Hun ville så absolut ikke have hverken besøg eller håndtryk eller lykønskningskort af borgmesteren i Kolding.', by: 'Familiens bog' },
          { p: 'Lis blev tandtekniker. Hun blev gift med Erik Petersen, og de fik Lena. Lis døde den 13. august 2020. Jytte blev gift med Ole Mathiesen, og deres førstefødte er Jan. Sammen med Pia Hørlyk Brogaard satte Jytte, Ole, Lena og Jan sig ned og fortalte, hvad de huskede. Det blev til bogen, som denne historie bygger på.' },
          { fig: 'story/wave3/1963_64-265-detail.jpg', full: 'story/wave3/1963_64-265.jpg', width: 700, height: 300, alt: 'Jytte Hørlyck Larsen, kioskejer Poul A Larsen og tandtekniker Lis H Larsen', caption: 'Kolding Vejviser 1963–64, PDF-side 265. Under nr. 33 står begge døtre sammen med Poul. Jytte står som medhjælper og Lis som tandtekniker.' },
          { fig: 'story/woman.jpg', width: 1200, height: 900, alt: 'Karen Marie Hørlyk sidder udendørs med hånden mod kinden', caption: 'Karen Marie Hørlyk, mor til Jytte og Lis. Familien har genkendt hende på portrættet fra familiebogens sidste kapitel.' },
          { p: 'Fra Langmose til Sct. Jørgens Gade er der knap tre hundrede år. De fleste undervejs var bønder, daglejere, tjenestefolk og håndværkere, og de efterlod sig ikke meget mere end nogle linjer i en kirkebog. Poul og Karen efterlod sig også en kiosk, et par skotskterriere og en historie om et kys.' }
        ],
        certainty: 'Datoerne står i familiens bog og på mindesiden for Lis. Bogen skriver, at Poul blev 72, men hans fødsels- og dødsdag giver 71.',
        sources: [
          BOOK,
          text('Familien har identificeret Karen Marie på udendørsportrættet.'),
          web('Mindeside for Lis Hørlyk Petersen', 'https://afdoede.dk/minde/200413/lis-hoerlyk-petersen'),
          web('Kolding Vejviser 1963–64, PDF-side 265 — Lis som tandtekniker', 'https://slaegtsbibliotek.dk/2024/941522.pdf#page=265')
        ]
      }
    ],
    questions: {
      title: 'Kan du hjælpe?',
      intro: 'Noget ved kun familien. Det her mangler vi stadig:',
      items: [
        'Er de to portrætter fra 1941 i Kolding Stadsarkiv (B9144 og B9145, Knudsen og Jochumsen) af Lauritz og Jensine Marie Hørlyk — og er portrættet fra 1943 (B9142) af Elna?',
        'Hvem er familien på det gamle atelierfoto fra Borgergade-siden?',
        'Hvem står på gruppebilledet på bogens første side, fra venstre mod højre? Er Poul med, eller er det Karen og hendes fem søskende? Kan nogen genkende stuen?',
        'Hvornår døde Pouls mor, Anna Johanne, og hvad fik Poul fortalt om hende?',
        'Var ”husbestyrerinden” Andrea en anden end Anne Marie?',
        'Hvornår boede familien i Sørvad og Gesten?'
      ]
    }
  };
})();
