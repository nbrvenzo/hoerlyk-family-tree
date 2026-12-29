/**
 * Consensus Research Overlay (Claude + Gemini Peer-Review Audit)
 *
 * Adds printed-book Hørlyk generations (grade C), additional siblings,
 * clickable primary archive links (Arkivalieronline, DDD, local histories),
 * and transparent consensus audit notes showing how every Gemini vs. Claude
 * discrepancy was settled against primary Danish church registers and censuses.
 *
 * Full audit & voting record: CONSENSUS_AUDIT.md
 */
(() => {
  const data = window.FAMILY_DATA;

  const scan = (label, bsid, image) => ({
    label,
    url: `https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=${bsid}#${bsid},${image}`
  });
  const census = (label, code) => ({
    label,
    url: 'https://ddd.dda.dk/soeg_person.asp',
    note: `Afskrift. Søg efter ${code}.`
  });
  const web = (label, url, note) => ({ label, url, note });

  // ---------------------------------------------------------------------------
  // Shared primary record & monograph links
  // ---------------------------------------------------------------------------
  const BOOK_HAMMELEV = (pages) => web('Gamle slægter i Hammelev', 'https://slaegtsbibliotek.dk/2025/944254.pdf', `Trykt bog, PDF-sider ${pages}`);
  const BOOK_LADEGAARD = (pages) => web('Gamle slægter i Ladegaard', 'https://slaegtsbibliotek.dk/2023/929717.pdf', `Trykt bog, PDF-sider ${pages}`);
  const CENSUS_1940_AAGADE = scan('Folketællingen 1940, Ågade 3, Kolding', 245479, 46750478);
  const CENSUS_1940_BORGERGADE = scan('Folketællingen 1940, Borgergade 10, Kolding', 245269, 46736852);
  const CENSUS_1911_OSE = scan('Folketællingen 1911, Øse Sogn (Christen Guldberg og Marie)', 64726, 12551908);
  const CENSUS_1901_VINDING = census('Folketællingen 1901, Vinding ved Vejle', 'D9803, linje 335');
  const BIRTH_AAGE_1917 = scan('Fødsel for Aage Hørlyk, Kolding Skt. Nikolaj 1917, nr. 6 (blad 100)', 165667, 27829895);
  const BIRTH_LAURITS_1923 = scan('Laurits Larsens fødsel, Kolding Skt. Nikolaj 1923, nr. 84. Forældrenes vielse 9. september 1921 er nævnt.', 165674, 27831761);
  const BIRTH_BENT_1931 = scan('Fødsel for Bent Hørlyk, Kolding Kristkirkes 1931, nr. 85 (blad 89)', 165602, 27814353);
  const DEATH_LARS_1895 = scan('Dødsfald for Lars Povlsen (anfører fødsel 20. nov. 1808), Kølstrup 1895, nr. 3 (blad 272)', 179910, 30512156);
  const BIRTH_LAURIDS_1880 = scan('Fødsel for Laurids, Hammelev 1880, nr. 4', 201603, 38207590);
  const BIRTH_JENSINE_1889 = scan('Fødsel for Jensine Marie, Dybe 1889, nr. 8', 386201, 74132000);
  const WEDDING_OESE_1914 = scan('Vielse af Laurids og Jensine Marie, Øse 1914, nr. 8', 173965, 29267156);
  const WEDDING_FJALTRING_1885 = scan('Vielse af Christen og Marie Kirstine, Fjaltring 1885, nr. 3', 386298, 74133250);
  const WEDDING_VANDBORG_1846 = scan('Vielse af Jens og Ane Marie, Vandborg 1846, nr. 2', 386104, 74130697);
  const WEDDING_ULFBORG_1853 = scan('Vielse af Lorentz og Mariane, Ulfborg 1853, nr. 7', 387648, 74163780);
  const BIRTH_JENS_1806 = scan('Fødsel for Jens, Engbjerg 1806', 509072, 27113511);
  const BIRTH_MARIANE_1819 = scan('Fødsel for Mariane, Ulfborg 1819, nr. 12', 387629, 74163484);
  const BIRTH_LORENTZ_1826 = scan('Dåb af Lorenz Peter, Burkal 1826, nr. 25', 450451, 80727967);
  const WEDDING_ENGBJERG_1802 = scan('Peder og Annes vielse, Engbjerg 1802', 509072, 27113516);
  const CENSUS_1787_MELLEMBYE = census('Folketællingen 1787, Mellembye, Vemb', 'C1689, linje 96');
  const CENSUS_1834_NEIRUP = census('Folketællingen 1834, Nørre Neirup, Engbjerg', 'B1020, linje 121');
  const CENSUS_1801_NEIRUP = census('Folketællingen 1801, Neyrup, Engbjerg', 'A0255, linje 78');
  const CENSUS_1834_MUUSHOLM = census('Folketællingen 1834, Muusholm, Vandborg', 'C2995, linje 297');
  const CENSUS_1787_KALLESOE = census('Folketællingen 1787, Kallesøgaard, Tørring', 'B5642, linje 16');
  const CENSUS_1834_ULFKJAER = census('Folketællingen 1834, Ulfkjær, Ulfborg', 'C5753, linje 441');
  const BIRTH_MARIE_1856 = scan('Fødsel for Marie Kirstine, Sønder Nissum 1856, nr. 15', 387529, 74160895);
  const BIRTH_JENS_1826 = scan('Fødsel for Jens, Læborg 1826, nr. 9', 401353, 74517654);
  const BIRTH_JOHANNE_1829 = scan('Fødsel for Johanne, Veerst 1829, nr. 1', 401556, 74521452);
  const BIRTH_MAREN_1864 = scan('Fødsel for Maren, Egtved 1864, nr. 24', 386711, 74142350);
  const DEATH_POVEL_HANSEN_1814 = scan('Dødsfald for Povel Hansen, Kølstrup 1814, nr. 9', 449062, 80673663);
  const DEATH_HINDSE_1821 = scan('Dødsfald for Hindse Larsen, Kølstrup 1821, nr. 9', 449062, 80673666);
  const BAPTISM_LUCIA_1714 = scan('Dåb af Lucia Maria Schøler, Sønder Starup 1714 (s. 20)', 722232, 97350827);
  const GODMOTHER_DORET_1709 = scan('Doeret Nilses i Lunding nævnt som gudmor 6. oktober 1709, Sdr. Starup (blad 22v, s. 15)', 722232, 97350822);
  const DEATH_NIELS_SORENSEN_1716 = scan('Niels Sørensens begravelse og Nicolaj Schølers dåb, Sdr. Starup 1716-17 (s. 24)', 722232, 97350831);
  const WEDDING_DORET_KNUD_1717 = scan('Enken Doret Nielses gifter sig igen med Knud Pedersen, Sdr. Starup 1717 (s. 25)', 722232, 97350832);
  const DEATH_DORET_1758 = scan('Begravelse af enken Doret Knuds, 81 år, Sdr. Starup 1758 (s. 72)', 722232, 97350879);
  const BETROTHAL_NIS_1807 = scan('Nis Nissen og Lucia Maria Ravns trolovelse 18. april 1807, nr. 4, Hammelev (blad 5, s. 3)', 201602, 38207382);
  const WEDDING_NIS_1807 = scan('Nis Nissen og Lucia Maria Ravns vielse 15. august 1807, nr. 5, med forældrenes navne, Hammelev (blad 239, s. 70)', 201602, 38207449);
  const DEATH_NIS_1816 = scan('Nis Nissens død 21. december 1816, nr. 11. Født 8. marts 1766. Forældrene er nævnt. Hammelev (blad 310-311, s. 157)', 201599, 38206341);
  const DEATH_CATHRINE_1816 = scan('Cathrine Marie Nielses’ død 27. juli 1816, nr. 7. Christian Pedersen og Dorthe Sophie Christensdatter er nævnt. Hammelev (blad 309, s. 156)', 201599, 38206340);
  const DEATH_CATHARINA_1829 = scan('Kathrine Hansen, også kaldt Catharina Clausdatter Hartvig, død 17. maj 1829, nr. 5. Claus Hartvig og Mette Hansdatter er nævnt. Taps (blad 118, s. 119)', 202660, 38419123);
  const DEATH_JOHANNE_1901 = scan('Johanne Jensens død 9. juni 1901. Veerst, Jens Iversen, Malene Andersdatter og Jens Pedersen Stagelund er nævnt. Egtved (blad 176, s. 177)', 161213, 27084547);
  const BIRTH_POUL_1917 = scan('Fødsel for Poul Andreas, Kolding Skt. Nikolaj 1917, nr. 151', 165667, 27829922);
  const WEDDING_BRAMDRUP_1916 = scan('Vielse, Bramdrup 1916, nr. 5', 160456, 26968188);
  const BIRTH_CARL_1891 = scan('Fødsel for Carl Gustav, Åstrup 1891, nr. 13', 203021, 38502436);
  const WEDDING_AASTRUP_1891 = scan('Vielse af Poul og Mathilde, Åstrup 1891, nr. 4', 203021, 38502538);
  const BIRTH_POUL_1866 = scan('Fødsel for Poul, Kølstrup 1866, nr. 1', 449087, 80675007);
  const BIRTH_METTE_1839 = scan('Fødsel for Mette Cathrine, Kølstrup 1839, nr. 1', 449084, 80674892);
  const WEDDING_LARS_1838 = scan('Vielse af Lars og Kirstine, Kølstrup 1838, nr. 5', 449082, 80674840);
  const BAPTISM_LARS_1808 = scan('Dåb af Lars (20. nov. 1808), Kølstrup', 539219, 84788154);
  const BAPTISM_KIRSTINE_1808 = scan('Dåb af Kirstine (18. apr. 1808), Kølstrup', 539219, 84788153);
  const CONFIRMATION_KIRSTINE_1822 = scan('Konfirmation af Kirstine, Kølstrup 1822, nr. 5', 449066, 80673797);
  const BIRTH_ANNA_1890 = scan('Fødsel for Anna Johanne, Egtved 1890, nr. 30', 384923, 74097928);
  const BIRTH_LAURITZ_1773 = scan('Fødsel for Lauritz, Dalby 1773, nr. 5', 160808, 27025201);
  const WEDDING_DALBY_1802 = scan('Vielse af Lauritz og Mette, Dalby 1802, nr. 2', 201221, 38112559);
  const BIRTH_PEDER_1811 = scan('Fødsel for Peder, Dalby 1811, nr. 9', 201221, 38112431);
  const CENSUS_1901 = census('Folketællingen 1901, Brakker, Øster Starup', 'D9853, linje 1184');
  const CENSUS_1870_AAGAARD = census('Folketællingen 1870, Ågård', 'E3583, linje 122');
  const CENSUS_1787_LADBY = census('Folketællingen 1787, Ladby', 'B2918, linje 572');
  const CENSUS_1834_JORDRUP = census('Folketællingen 1834, Jordrup', 'C3040, linje 137');
  const JORDRUP_LATER = [
    census('Folketællingen 1840, Jordrup', 'C5735, linje 129'),
    census('Folketællingen 1850, Jordrup', 'C5578, linje 218'),
    census('Folketællingen 1860, Jordrup', 'C5597, linje 243')
  ];
  const LADBY_LATER = [
    census('Folketællingen 1845, Ladby', 'B3773, linje 434'),
    census('Folketællingen 1850, Ladby', 'B1193, linje 407'),
    census('Folketællingen 1860, Ladby', 'B1195, linje 548')
  ];
  const LEJRSKOV_WEDDINGS = web('Vielser i Lejrskov og Jordrup 1726-1814', 'http://horsboel.dk/kirkebog/Lejrskov_og_Jordrup_vie_1726_1814.pdf', 'Afskrift');
  const LEJRSKOV_CONFIRMATIONS = web('Konfirmationer i Lejrskov og Jordrup 1741-1814', 'http://horsboel.dk/kirkebog/Lejrskov_og_Jordrup_kon_1741_1814.pdf', 'Afskrift');
  const DALBY_FORUM = web('Skjønnemann fra Dalby', 'https://forum.slaegt.dk/index.php/topic,11678.0.html', 'Slægtsforskere citerer kirkebøgerne');

  // ---------------------------------------------------------------------------
  // New places and people added from Claude's research (merged into consensus)
  // ---------------------------------------------------------------------------
  Object.assign(data.places, {
    styding: { name: 'Styding', region: 'Haderslev Amt', country: 'Danmark', lon: 9.344, lat: 55.213 },
    lemvig: { name: 'Lemvig', region: 'Ringkøbing Amt', country: 'Danmark', lon: 8.310, lat: 56.549 }
  });

  const FROM_BOOKS = 'Oplysningerne stammer fra lokalhistoriske bøger med uddrag af Hammelevs kirkebøger. Kildegrad C, indtil vi har kontrolleret originalerne.';

  const PEOPLE = [
    {
      id: 'hans_nielsen_hammelev', name: 'Hans Nielsen', shortName: 'Hans Nielsen',
      sex: 'M', gen: 6, ancestor: false, branch: 'horlyk', placeId: 'hammelev',
      grade: 'A', role: 'Christian Nielsens bror på gård nr. 6 i Hammelev',
      fatherId: 'niels_hansen_hammelev', motherId: 'cathrine_marie_christensdatter',
      notes: 'Da Cathrine Marie døde i 1816, nævnte præsten først sønnen Christian og hans børn, der blev kaldt Hørlyk. Derefter nævnte han sønnen Hans Nielsen. Han står også som en af Niels Hansens sønner i den trykte afskrift af faderens dødsindførsel fra 1805. Vi kender ikke hans fødselsår.',
      source: 'Hammelev 1816, døde nr. 7, blad 309-310 · Gamle slægter i Hammelev, PDF-side 194-195',
      scans: [{ file: 'scans/hammelev_1816D_cathrine.jpg', label: 'Hammelev 1816, nr. 7. Hans Nielsen nævnes nederst til højre som søn nr. 2.' }],
      links: [DEATH_CATHRINE_1816, BOOK_HAMMELEV('194-195')]
    },
    // Hørlyk line, two earlier generations above Niels Hansen (Gen 8 & 9)
    { id: 'hans_thamesen', name: 'Hans Thamesen', shortName: 'Hans Thamesen', sex: 'M', gen: 8, ancestor: true, branch: 'horlyk', birthYear: 1693, birthDisplay: 'ca. 1693', deathYear: 1764, deathDisplay: '1764', placeId: 'hammelev', grade: 'C', role: 'Ladegaard, Hammelev', fatherId: 'thomas_nielsen_horlyk', motherId: 'sara_styding', notes: `Boede i Ladegaard og var far til sandemand Niels Hansen. Navnet skrives også Hans Thomasen og Hans Thomsen. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF-side 94', links: [BOOK_LADEGAARD('93-94')] },
    { id: 'ingeborg_jorgensdatter', name: 'Ingeborg Jørgensdatter', shortName: 'Ingeborg Jørgensd.', sex: 'F', gen: 8, ancestor: true, branch: 'horlyk', birthYear: 1700, birthYearEstimated: true, birthDisplay: '', placeId: 'hammelev', grade: 'C', role: 'Ladegaard, Hammelev', fatherId: null, motherId: null, notes: `Gift med Hans Thamesen. Bogen kalder hende Ingeborg på PDF-side 94 og Bodil på den foregående side. I svigerdatterens dødsindførsel i 1816 står der Ingeborg Hanses. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF-side 93-94', links: [BOOK_LADEGAARD('93-94')] },
    { id: 'thomas_nielsen_horlyk', name: 'Thomas Nielsen Hørlyk', shortName: 'Thomas N. Hørlyk', sex: 'M', gen: 9, ancestor: true, branch: 'horlyk', birthYear: 1660, birthYearEstimated: true, birthDisplay: '', placeId: 'styding', grade: 'C', role: 'Styding, Hammelev', fatherId: null, motherId: null, notes: `Den tidligste kendte bærer af navnet Hørlyk i denne gren af slægten. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF-side 94', links: [BOOK_LADEGAARD('93-94')] },
    { id: 'sara_styding', name: 'Sara', shortName: 'Sara', sex: 'F', gen: 9, ancestor: true, branch: 'horlyk', birthYear: 1665, birthYearEstimated: true, birthDisplay: '', placeId: 'styding', grade: 'C', role: 'Styding, Hammelev', fatherId: null, motherId: null, notes: `Gift med Thomas Nielsen Hørlyk. Bogen gengiver hendes navn som Sara Thomases i omtalen af sønnens død. Vi kender ikke hendes fødenavn. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF-side 94', links: [BOOK_LADEGAARD('93-94')] },

    // Additional collateral siblings documented by Claude
    { id: 'julius_horlyk_1892', name: 'Julius Hørlyk', shortName: 'Julius', sex: 'M', gen: 3, ancestor: false, branch: 'horlyk', birthYear: 1892, birthDisplay: '1892', placeId: 'hammelev', grade: 'C', role: 'Laurids Hørlyks bror', fatherId: 'laurits_horlyk_1853', motherId: 'maren_iversen_1854', notes: 'I Gamle slægter i Ladegaard nævnes han blandt Laurits Hørlyk og Maren Iversens børn. Kolding Vejviser nævner i 1920’erne en snedker ved navn Julius Hørlyck.', source: 'Gamle slægter i Ladegaard, PDF-side 271', links: [BOOK_LADEGAARD('270-271')] },
    { id: 'christian_schjonnemann_1893', name: 'Christian Schjønnemann', shortName: 'Christian', sex: 'M', gen: 3, ancestor: false, branch: 'schjonnemann', birthYear: 1893, birthDisplay: '19. juli 1893', placeId: 'ostarup', grade: 'B', role: 'Anna Johannes bror', fatherId: 'andreas_peter_schonemann', motherId: 'maren_jensen_1864', notes: 'Boede i 1901 hos forældrene sammen med Anna Johanne. Han er sandsynligvis den købmand Kristian Schönnemann fra Vonsild, der var fadder til Poul Andreas Larsen i 1917.', source: 'Afskrift af folketællingen 1901', links: [CENSUS_1901, BIRTH_POUL_1917] },
    { id: 'mariane_jensen_1886', name: 'Mariane Jensen', shortName: 'Mariane', sex: 'F', gen: 3, ancestor: false, branch: 'jensen', birthYear: 1886, birthDisplay: '5. juni 1886', placeId: 'lemvig', grade: 'B', role: 'Jensine Maries storesøster', fatherId: 'christen_guldberg_jensen', motherId: 'marie_kirstine_pedersen', notes: 'Født i Lemvig. I 1901 boede hun hos forældrene i Vinding ved Vejle.', source: 'Afskrift af folketællingen 1901', links: [CENSUS_1901_VINDING] },
    { id: 'peder_schjonnemann_1864', name: 'Peder Schjønnemann', shortName: 'Peder', sex: 'M', gen: 4, ancestor: false, branch: 'schjonnemann', birthYear: 1864, birthDisplay: 'ca. 1864', placeId: 'ostarup', grade: 'B', role: 'Andreas Peters bror', fatherId: 'niels_christian_schonemann', motherId: 'karen_marie_nielsen_1834', notes: 'Var seks år og boede hjemme i Ågård i 1870.', source: 'Afskrift af folketællingen 1870', links: [CENSUS_1870_AAGAARD] },
    { id: 'bine_marie_schjonnemann_1869', name: 'Bine Marie Schjønnemann', shortName: 'Bine Marie', sex: 'F', gen: 4, ancestor: false, branch: 'schjonnemann', birthYear: 1869, birthDisplay: 'ca. 1869', placeId: 'ostarup', grade: 'B', role: 'Andreas Peters søster', fatherId: 'niels_christian_schonemann', motherId: 'karen_marie_nielsen_1834', notes: 'Var et år og boede hjemme i Ågård i 1870. Anna Johannes gudmor i 1891 bar samme navn.', source: 'Afskrift af folketællingen 1870 · 1890 Egtved fødsel', links: [CENSUS_1870_AAGAARD, BIRTH_ANNA_1890] },
    { id: 'niels_hindsesen_1780', name: 'Niels (søn af Hindse Larsen)', shortName: 'Niels', sex: 'M', gen: 7, ancestor: false, branch: 'larsen', birthYear: 1780, birthDisplay: 'ca. 1780', placeId: 'kolstrup', grade: 'B', role: 'Karen Hintzesdatters bror', fatherId: 'hindse_larsen', motherId: 'sidsel_hansdatter', notes: 'Var syv år og boede hjemme i Ladby i 1787.', source: 'Afskrift af folketællingen 1787', links: [CENSUS_1787_LADBY] },
    { id: 'magrethe_hindsdatter_1784', name: 'Magrethe (datter af Hindse Larsen)', shortName: 'Magrethe', sex: 'F', gen: 7, ancestor: false, branch: 'larsen', birthYear: 1784, birthDisplay: 'ca. 1784', placeId: 'kolstrup', grade: 'B', role: 'Karen Hintzesdatters søster', fatherId: 'hindse_larsen', motherId: 'sidsel_hansdatter', notes: 'Var tre år og boede hjemme i Ladby i 1787.', source: 'Afskrift af folketællingen 1787', links: [CENSUS_1787_LADBY] }
  ];

  // ---------------------------------------------------------------------------
  // Consensus notes & direct archive links
  // ---------------------------------------------------------------------------
  const UPDATES = {
    sisters_lis_jytte: {
      findings: [
        { text: 'Familien har identificeret Jytte og Lis på portrættet i kapitlet om Gesten. Billedet er udateret.' },
        { text: 'Lis står i Kolding Vejviser 1959-60 og 1963-64. I gadefortegnelsen for 1963-64 står der »Tandtekniker Lis H Larsen« under Sct. Jørgensgade 33.' },
        { text: 'Ved Lis’ fødsel står der, at hendes forældre blev viet 14. december 1941 i Immanuelskirken i Kolding.' }
      ],
      links: [
        web('Dødsannonce for Lis, 2020', 'https://afdoede.dk/minde/200413/lis-hoerlyk-petersen'),
        web('Kolding Vejviser, 1959-60', 'https://slaegtsbibliotek.dk/2023/938232.pdf'),
        web('Kolding Vejviser, 1963-64', 'https://slaegtsbibliotek.dk/2024/941522.pdf')
      ]
    },
    erik_petersen: {
      links: [web('Dødsannonce for Erik, 2024', 'https://afdoede.dk/minde/328169/erik-petersen')]
    },
    poul_larsen: {
      findings: [
        { text: 'Kolding Vejviser 1943 nævner barber Poul A. Larsen på Kærmindevej 21.' },
        { text: 'Familiebogen angiver både 6. december 1955 og 1959 som åbningsdato for kiosken. Kolding Vejviser 1958-59 nævner Poul som kioskejer i nr. 33. Den præcise åbningsdato er stadig usikker.' }
      ],
      links: [BIRTH_POUL_1917, CENSUS_1940_BORGERGADE, web('Kolding Vejviser, 1943', 'https://slaegtsbibliotek.dk/2023/938283.pdf')]
    },
    karen_horlyk: {
      findings: [{ text: 'Familien har identificeret Karen Marie på udendørsportrættet i familiebogens sidste kapitel. Hun er mor til Jytte og Lis.' }],
      links: [CENSUS_1940_AAGADE]
    },

    laurits_larsen_1923: { links: [BIRTH_LAURITS_1923, CENSUS_1940_BORGERGADE] },
    helga_larsen_1926: { links: [CENSUS_1940_BORGERGADE] },
    lydia_larsen_1929: { links: [CENSUS_1940_BORGERGADE] },
    erna_horlyk: { links: [CENSUS_1940_AAGADE] },
    aage_horlyk: {
      findings: [{ text: 'Kolding Skt. Nikolaj 1917, fødte drenge nr. 6, blad 100, angiver fødslen 10. januar og dåben 25. februar. Morfaderen »Murer Kristian Jensen af Øse« var fadder.' }],
      links: [BIRTH_AAGE_1917]
    },
    elna_horlyk: { links: [CENSUS_1940_AAGADE] },
    ejgil_horlyk: { links: [CENSUS_1940_AAGADE] },
    bent_horlyk: {
      findings: [{ text: 'Kolding Kristkirkes Sogn 1931, fødte drenge nr. 85, blad 89, angiver 27. august 1931 i Aagade 3, stuen. Datoen var tidligere læst som 8. juli.' }],
      links: [BIRTH_BENT_1931, CENSUS_1940_AAGADE]
    },

    carl_gustav_larsen: {
      findings: [
        { text: 'Ved sønnen Laurits’ fødsel står der om hans andet ægteskab med Anne Marie Junker Fredslund »Viede i Søndervang Kirkesal 9 Sptbr. 1921« (Kolding Skt. Nikolaj 1923, nr. 84, blad 88).' }
      ],
      links: [BIRTH_CARL_1891, WEDDING_BRAMDRUP_1916, BIRTH_LAURITS_1923, CENSUS_1940_BORGERGADE]
    },
    anne_marie_fredslund: {
      findings: [
        { text: 'Ved sønnen Laurits’ fødsel 30. maj 1923 står hendes fulde navn, Anne Marie Junker Fredslund, og vielsen 9. september 1921 i Søndervang Kirkesal (Kolding Skt. Nikolaj, nr. 84, blad 88). Alderen på 28 år passer med fødselsdatoen 15. maj 1895.' }
      ],
      links: [BIRTH_LAURITS_1923, CENSUS_1940_BORGERGADE]
    },
    anna_johanne_schjonnemann: {
      findings: [
        { text: 'Døbt 1. februar 1891. Både hun og Carl Gustav arbejdede på Hvidsminde, da de blev viet i Bramdrup 2. november 1916.' },
        { text: 'I 1901 boede hun i Brakker, Øster Starup, med forældrene og broderen Christian.' }
      ],
      links: [BIRTH_ANNA_1890, WEDDING_BRAMDRUP_1916, BIRTH_POUL_1917, CENSUS_1901]
    },
    laurids_horlyk_1880: {
      findings: [
        { text: 'Døbt 26. marts 1880. Fødselsdatoen 13. februar 1880 stemmer med folketællingen 1940 og knytter ham til Hørlyk-slægten i Jernhyt.' },
        { text: 'Ved vielsen 8. maj 1914 i Øse (nr. 8) nævnes forældrene Laurids Hørlyk og Maren Iversen fra Jernhyt. Han var da murersvend i Kolding.' }
      ],
      links: [BIRTH_LAURIDS_1880, WEDDING_OESE_1914, CENSUS_1940_AAGADE]
    },
    augusta_horlyk: {
      findings: [{ text: 'I folketællingen 1921 for Ågade 3 står 16. januar, men årstallet er rettet og kan læses som 1888 eller 1889. Gamle slægter i Ladegaard angiver 1889.' }],
      links: [BOOK_LADEGAARD('270-271')]
    },
    jensine_marie_jensen: {
      findings: [
        { text: 'Hjemmedøbt 23. juni 1889 og fremstillet i kirken 18. august samme år. Forældrene boede i Flansmosehus i Dybe.' },
        { text: 'Ved vielsen i Øse 8. maj 1914 (nr. 8) står forældrene, murer Kristen Jensen Guldberg og Marie Pedersen, som bosat på Øse Mark.' },
        { text: 'I 1901 boede hun hjemme i Vinding ved Vejle. I 1911 var hun i tjeneste hos forældrene i Øse. Folketællingen angiver 3. juni som fødselsdag, men årstallet står som 1890 i stedet for 1889.' }
      ],
      links: [CENSUS_1901_VINDING, CENSUS_1911_OSE, BIRTH_JENSINE_1889, WEDDING_OESE_1914, CENSUS_1940_AAGADE]
    },

    // Larsen (Funen & Sweden)
    paul_larsen_1866: {
      findings: [
        { text: 'Moderen Mette Cathrine Larsen var ugift. Kirkebogen nævner tjenestekarlen Jens Nielsen som far.' },
        { text: 'Folketællingen 1921 i Ødis nævner også den ugifte datter Anna Larsen, født 19. september. Året læses som 1898.' }
      ],
      links: [BIRTH_POUL_1866, WEDDING_AASTRUP_1891, scan('Folketællingen 1940, Borgergade 10, Kolding (Pouls side)', 245269, 46736854)]
    },
    mathilde_gustavsdatter: { findings: [{ text: 'Vi kender kun forældrenes navne fra danske kilder. Kirkebøgerne fra Kräcklinge i Örebro län i Sverige mangler endnu at blive undersøgt.' }], links: [WEDDING_AASTRUP_1891, BIRTH_CARL_1891] },
    olof_gustaf_petersson: { links: [WEDDING_AASTRUP_1891, BIRTH_CARL_1891] },
    maja_kajsa_svensdotter: { links: [WEDDING_AASTRUP_1891, BIRTH_CARL_1891] },
    jens_nielsen_1866: { links: [BIRTH_POUL_1866, WEDDING_AASTRUP_1891] },
    mette_cathrine_larsen: { findings: [{ text: 'Døbt 28. marts 1839. Hun boede hos forældrene i Ladby ved folketællingerne 1845-60.' }], links: [BIRTH_METTE_1839, BIRTH_POUL_1866, ...LADBY_LATER] },
    lars_povelsen_1807: {
      findings: [
        { text: 'Drengen fra Hunslev, født 4. januar 1807, var en anden Lars Povelsen. Lars fra Ladby døde 21. april 1895, 86 år gammel. Kirkebogen for Kølstrup (Link-Lives 11-2903981) angiver 20. november 1808 som fødselsdato. Det er den Lars, der havde Povel Hansen og Maria Larsdatter som forældre.' },
        { text: 'Husmand og skrædder i Ladby. Han blev gift i oktober 1829, marts 1834, december 1836 og 13. oktober 1838, sidste gang med Kirstine Hansdatter.' }
      ],
      links: [
        BAPTISM_LARS_1808,
        DEATH_LARS_1895,
        WEDDING_LARS_1838,
        scan('Første vielse, Kølstrup 1829', 449070, 80673862),
        scan('Anden vielse, Kølstrup, marts 1834', 449070, 80673866),
        scan('Tredje vielse, Kølstrup, december 1836', 449070, 80673869),
        scan('Kølstrup begravelser fra 1809', 539219, 84788194),
        DEATH_POVEL_HANSEN_1814,
        web('Kølstrup fødsler, 1814-1823', 'https://www.virgo-fyn.dk/index.php/kirkeboger-odense-amt/bjerge-herred/336-kolstrup-1814-1823-fodte', 'Afskrift'),
        ...LADBY_LATER
      ]
    },
    povel_hansen_1774: { links: [BAPTISM_LARS_1808, DEATH_POVEL_HANSEN_1814] },
    maria_larsdatter_1786: { links: [BAPTISM_LARS_1808] },
    kirstine_hansdatter_1808: {
      links: [BAPTISM_KIRSTINE_1808, CONFIRMATION_KIRSTINE_1822, WEDDING_LARS_1838, scan('Dødsfald, Kølstrup 1884', 449093, 80675206)]
    },
    hans_hansen_kolstrup: { links: [BAPTISM_KIRSTINE_1808, CONFIRMATION_KIRSTINE_1822] },
    karen_hintzesdatter: { links: [BAPTISM_KIRSTINE_1808, CONFIRMATION_KIRSTINE_1822, CENSUS_1787_LADBY] },
    hindse_larsen: {
      findings: [{ text: 'Døde 23. november 1821, 75 år gammel, som aftægtshusmand i Kildehuse (Kølstrup 1821, døde nr. 9).' }],
      links: [DEATH_HINDSE_1821, CENSUS_1787_LADBY]
    },
    sidsel_hansdatter: { links: [CENSUS_1787_LADBY] },

    // Schjønnemann (East Jutland)
    andreas_peter_schonemann: { findings: [{ text: 'Født i Ågård. Han var logerende på Bølling Mark i 1890, boede i Brakker i 1901 og var husmand i Vonsild i 1916.' }], links: [BIRTH_ANNA_1890, WEDDING_BRAMDRUP_1916, CENSUS_1870_AAGAARD, CENSUS_1901] },
    maren_jensen_1864: {
      findings: [{ text: 'Døbt 23. oktober 1864 i Egtved (nr. 24) som datter af husmand Jens Pedersen og Hanne Jensen i Vollund. Konfirmeret i Egtved i 1878 (14-6364039).' }],
      links: [BIRTH_MAREN_1864, BIRTH_ANNA_1890, WEDDING_BRAMDRUP_1916, CENSUS_1901]
    },
    jens_pedersen_1826: {
      findings: [{ text: 'Ved fødslen i Læborg i 1826 (nr. 9) nævnes Peder Christensen og Elisabeth Hansdatter i Stagelund. Da hustruen Johanne døde 9. juni 1901, stod han som »Jens Pedersen Stagelund af Egtved Skov« (Egtved, blad 176, opslag 177, 11-3317757). Sammen med vielsen i 1852 og folketællingerne i Vollund 1860 og Thorsted 1870 knytter det Stagelund til familien i Egtved.' }],
      links: [BIRTH_JENS_1826, BIRTH_MAREN_1864, DEATH_JOHANNE_1901]
    },
    johanne_jensdatter_1829: {
      findings: [{ text: 'Fødslen i Veerst i 1829 (nr. 1), folketællingerne 1860 og 1870 og dødsindførslen i Egtved 9. juni 1901 stemmer overens. I den sidste står »Født i Veerst, Datter af Gaardmand Jens Iversen og Hustru Malene Andersdatter. Enke efter Jens Pedersen Stagelund af Egtved Skov.« (blad 176, opslag 177, 11-3317754-757).' }],
      links: [BIRTH_JOHANNE_1829, BIRTH_MAREN_1864, DEATH_JOHANNE_1901]
    },
    niels_christian_schonemann: { findings: [{ text: 'Daglejer i Ågård i 1870.' }], links: [CENSUS_1870_AAGAARD, ...JORDRUP_LATER] },
    karen_marie_nielsen_1834: { findings: [{ text: 'I folketællingen 1870 står også en stedsøn, Niels Nielsen Venborg, på ti år.' }], links: [CENSUS_1870_AAGAARD] },
    peder_lauritzen_skionnemand: { findings: [{ text: 'Døbt 16. november 1811. I 1834 boede han og Barbara hos hendes forældre i Jordrup.' }], links: [BIRTH_PEDER_1811, CENSUS_1834_JORDRUP, ...JORDRUP_LATER] },
    barbara_andersdatter: { links: [CENSUS_1834_JORDRUP, ...JORDRUP_LATER] },
    anders_jocumsen: {
      findings: [
        { text: 'Konfirmeret 23. april 1797 som søn af Jochum Andersen fra Lejrskov. Han levede stadig i 1850.' },
        { text: 'Gift med Karen Pedersdatter 18. december 1802. Begge tjente i Højrup. I folketællingen 1834 kaldes hustruen Maren. Det kan skyldes en fejl i afskriften eller et nyt ægteskab.' }
      ],
      links: [LEJRSKOV_CONFIRMATIONS, LEJRSKOV_WEDDINGS, CENSUS_1834_JORDRUP]
    },
    maren_pedersdatter_1770: { links: [CENSUS_1834_JORDRUP, LEJRSKOV_WEDDINGS] },
    juchum_andersen: { findings: [{ text: 'Enkemanden Jochum Andersen fra Uhre giftede sig med Maren Madsdatter 29. juni 1790. Det er sandsynligvis samme mand.' }], links: [LEJRSKOV_WEDDINGS, LEJRSKOV_CONFIRMATIONS] },
    lauritz_jensen_skionnemand: { findings: [{ text: 'Døbt 22. juli 1773 med Jesper Lauritzen som fadder. Faderens navn er rettet med en overstregning og »NB«. Ved forældrenes vielse i Dalby 30. oktober 1772 står Jens Andresen fra Skartved.' }], links: [BIRTH_LAURITZ_1773, WEDDING_DALBY_1802, BIRTH_PEDER_1811, DALBY_FORUM] },
    mette_hansdatter_hartwig: { findings: [{ text: 'Ved vielsen i 1802 nævnes forældrene, sognefoged Hans Hansen og Catharina Clausdatter fra Tved.' }], links: [WEDDING_DALBY_1802, BIRTH_PEDER_1811] },
    hans_hansen_1755: { links: [WEDDING_DALBY_1802] },
    catharina_hartvig_1759: {
      findings: [{ text: 'Ved dåben 4. juni 1759 i Hejls står »Claus Hansen og Mette Clauses« (hejls_1739_p23.jpg). På den modstående side nævnes »Claus Hartvigs ældste Søn Jochum« ved begravelsen 4. marts 1759. Catharinas dødsindførsel 17. maj 1829 i Taps (nr. 5, blad 118, opslag 119, 11-6558065-068) knytter faderen Claus Hansen Hartvig til moderen Mette Hansdatter, ægtemanden Hans Hansen og datteren Mette Hansdatter, gift med Lauritz Jensen Schønemann i Tved.' }],
      links: [WEDDING_DALBY_1802, DEATH_CATHARINA_1829]
    },
    claus_hartvig: { links: [DEATH_CATHARINA_1829] },
    mette_hansdatter_hejls: { links: [DEATH_CATHARINA_1829] },
    jens_andreassen_1744: { findings: [{ text: 'Ved vielsen 30. oktober 1772 i Dalby står han som søn af husmand Andreas Jensen i Skartved. Det stemmer med dåben i Sønder Bjert 26. december 1744.' }], links: [BIRTH_LAURITZ_1773, DALBY_FORUM] },
    andreas_jensen_sbjert: { findings: [{ text: 'Vielsen fandt sted 6. august 1744. Datoen blev tidligere læst som 6. juli, men den kongelige bevilling er dateret 31. juli (sbjert_1699V_p56.jpg).' }] },
    mette_jensdatter_sbjert: { findings: [{ text: 'Vielsen fandt sted 6. august 1744 efter bevilling af 31. juli. Datoen var tidligere læst som 6. juli.' }] },
    sophia_dorothea_1745: { findings: [{ text: 'Andre slægtsforskere angiver 25. april 1745 som hendes fødselsdato.' }], links: [BIRTH_LAURITZ_1773, DALBY_FORUM] },
    lauritz_jespersen: { findings: [{ text: 'Ifølge andre slægtsforskere blev han gift med Karen Hansdatter 14. januar 1745 i Vonsild.' }], links: [DALBY_FORUM] },
    karen_hansdatter_almind: { findings: [{ text: 'Ifølge andre slægtsforskere blev hun gift med Lauritz Jespersen 14. januar 1745 i Vonsild.' }], links: [DALBY_FORUM] },

    // Hørlyk (Sønderjylland & Slægten Ytzen)
    laurits_horlyk_1853: { findings: [{ text: 'Gårdmand på Hørlyksminde i Over Jernhyt. I Kolding Vejviser 1922-24 står Maren som hans enke. Dødsannoncen for Lauritz Hørlyk i Kolding Socialdemokrat 29. december 1917 nævner en hustru ved navn Maren og en alder på 64 år. Begge dele passer, men annoncen angiver ingen adresse.' }], links: [BIRTH_LAURIDS_1880, BOOK_LADEGAARD('270-271')] },
    maren_iversen_1854: { findings: [{ text: 'I vejviserne 1922-24 står hun som enke på Stejlbjergvej 11 i Kolding.' }], links: [BIRTH_LAURIDS_1880, BOOK_LADEGAARD('198, 270-271')] },
    laurids_hansen_horlyk: { findings: [{ text: 'Gift med Trine Kirstine Nissen 21. oktober 1837.' }], links: [BOOK_HAMMELEV('194-195')] },
    trine_kirstine_nissen: { links: [BOOK_HAMMELEV('176-178, 194-195')] },
    lorents_iversen: { links: [BOOK_LADEGAARD('198, 270-271')] },
    maren_andreasdatter_falk: { links: [BOOK_LADEGAARD('198, 270-271')] },
    paul_iversen_1766: { links: [BOOK_LADEGAARD('198, 206')] },
    iver_iversen_1724: { links: [BOOK_LADEGAARD('206')] },
    anne_margrethe_paulsdatter: { links: [BOOK_LADEGAARD('206')] },
    maren_christensdatter_gram: { links: [BOOK_LADEGAARD('198')] },
    andreas_jordansen_falk: { links: [BOOK_LADEGAARD('198, 270-271')] },
    karen_pedersdatter_klausen: { links: [BOOK_LADEGAARD('198, 270-271')] },
    jordan_andersen_1751: { links: [BOOK_LADEGAARD('198, 270-271')] },
    maren_jeppesdatter_1744: { links: [BOOK_LADEGAARD('198, 270-271')] },
    christen_nielsen_1759: { findings: [{ text: 'Gift med Kirsten Laudsdatter Fallesen 7. august 1792.' }], links: [BOOK_HAMMELEV('194-195')] },
    kirsten_laudsdatter: { findings: [{ text: 'Hun blev 81 år og døde i 1844.' }], links: [BOOK_HAMMELEV('194-195')] },
    nis_nissen_brorsbol: {
      findings: [{ text: 'Kirkebogen i Hammelev bekræfter datoerne 8. marts 1766 og 21. december 1816 og nævner forældrene Nis Jørgensen og Trine Kirstine Pedersdatter fra Brorsbøl. Se trolovelsen 18. april 1807 (nr. 4, blad 5, opslag 3), vielsen 15. august 1807 (nr. 5, blad 239, opslag 70) og dødsfaldet (nr. 11, blad 310-311, opslag 157).' }],
      links: [WEDDING_NIS_1807, BETROTHAL_NIS_1807, DEATH_NIS_1816, BOOK_HAMMELEV('176-178')]
    },
    lucia_maria_ravn: { links: [WEDDING_NIS_1807, DEATH_NIS_1816, BOOK_HAMMELEV('176-178')] },
    nis_jorgensen_brorsbol: { links: [WEDDING_NIS_1807, DEATH_NIS_1816] },
    trine_kirstine_pedersdatter: { links: [WEDDING_NIS_1807, DEATH_NIS_1816] },
    niels_sorensen_ravn: { links: [BOOK_HAMMELEV('176-178')] },
    soren_nielsen_ravn: {
      findings: [{ text: 'Den Doret Nilses, der blev begravet 15. april 1708, var en navnesøster. I Sønder Starup står Doeret Nilses gudmor 6. oktober 1709 (opslag 15). Niels Sørensen giftede sig ikke igen og blev begravet 19. februar 1716 (opslag 24). Enken Doret Nielses blev gift med Knud Pedersen 29. juni 1717 (opslag 25) og begravet som Doret Knuds 18. april 1758, 81 år gammel (opslag 72).' }],
      links: [BOOK_HAMMELEV('176-178'), GODMOTHER_DORET_1709, DEATH_NIELS_SORENSEN_1716, WEDDING_DORET_KNUD_1717, DEATH_DORET_1758]
    },
    niels_sorensen_lunding: {
      findings: [{ text: 'Datteren Anne blev begravet 25. marts 1708. Et barn var dødfødt 25. september 1712. Datteren Bert blev døbt 29. september 1713 og sønnen Søren 23. juni 1715. Niels Sørensen blev begravet 19. februar 1716 (bsid=722232, opslag 24).' }],
      links: [DEATH_NIELS_SORENSEN_1716]
    },
    dorothea_jorgensdatter: {
      findings: [{ text: 'Fem opslag i Sønder Starup følger hende fra vielsen med Niels Sørensen 21. juni 1707 (13) til begravelsen 18. april 1758 som den 81-årige enke »Doret Knuds i Lunding« (72). Hun stod gudmor 6. oktober 1709 (15). Niels blev begravet 19. februar 1716 (24), og hun giftede sig med Knud Pedersen 29. juni 1717 (25).' }],
      links: [GODMOTHER_DORET_1709, WEDDING_DORET_KNUD_1717, DEATH_DORET_1758]
    },
    lucia_maria_scholer: {
      findings: [{ text: 'Ved dåben i 1714 i Sønder Starup står »Filia Lucia Maria, Friderich Schullers i Wandling« (bsid=722232, opslag 20).' }],
      links: [BAPTISM_LUCIA_1714]
    },
    friedrich_scholer: {
      findings: [{ text: 'Ved smeden Nicolay Friderichsens begravelse 29. januar 1771 i Øsby angives alderen til 53 år og otte måneder, fødestedet til Vandling og forældrene til Friderich Johansen og Bold. Ved dåben 6. januar 1717 kaldes faderen »Friderich Schiller i Wandling« (bsid=722232, opslag 24). Sammen peger kilderne på Johansen som Friedrich Schølers patronym.' }],
      links: [BAPTISM_LUCIA_1714, DEATH_NIELS_SORENSEN_1716]
    },
    hans_nissen_fallesen: { findings: [{ text: 'Ved begravelsen i Øsby 19. oktober 1771 nævnes tre sønner, Lauritz på gården i Råd samt Nis og Fall.' }] },
    lauritz_hansen_fallsen: { findings: [{ text: 'Ved dåben i 1720 nævnes moderen ikke. Ved faderens begravelse i 1771 nævnes sønnen Lauritz på gården i Råd.' }] },
    niels_hansen_hammelev: {
      set: { fatherId: 'hans_thamesen', motherId: 'ingeborg_jorgensdatter', edgeGrade: 'C' },
      findings: [{ text: 'Gift med Cathrine Marie Christensdatter 6. oktober 1758. Ved hendes død 27. juli 1816 (nr. 7, blad 309-310) står der »Niels Hansen, Hans Thomsens og Ingeborg Hanses Søn af Ladegaard«. Her nævnes sønnerne Christian og Hans Nielsen. Ordene »alle kaldet Hørlyk« gælder Christians børn.' }],
      links: [DEATH_CATHRINE_1816, BOOK_HAMMELEV('194-195'), BOOK_LADEGAARD('93-94')]
    },
    cathrine_marie_christensdatter: {
      findings: [{ text: 'Ved hendes død i Hammelev 27. juli 1816 står der, at hun blev født i foråret 1737 og blev 79 år. Forældrene var »Sandemanden Christian Pedersen og Dorthe Sophie Christens Dr.« (nr. 7, blad 309-310, opslag 156-157, 11-6589269-271).' }],
      links: [DEATH_CATHRINE_1816, DEATH_NIS_1816, BOOK_HAMMELEV('194-195')]
    },
    christian_petersen_hammelev: { links: [DEATH_CATHRINE_1816, BOOK_HAMMELEV('194-195')] },
    dorthe_sophie_christensdatter: { links: [DEATH_CATHRINE_1816] },

    // Jensen (West Jutland & Burkal)
    kathrine_guldberg_1882: { findings: [{ text: 'I Øse i 1911 læses navnet som »Pathre« (Petrea) K. Jensen, født 13. marts 1892 på Fanø. Det passer med »Petrea, 1892, Fanø« i Vinding i 1901. Den tidligere læsning »Kathrine, 1882, Trans« er derfor opgivet.' }], links: [CENSUS_1911_OSE, CENSUS_1901_VINDING] },
    jens_nejrup_guldberg_1894: { findings: [{ text: 'Født 8. august i Esbjerg. Konfirmationen i Øse 4. oktober 1908 (Link-Lives 14-4641088) angiver 1894 og en alder på 14 år. Folketællingen i Vinding i 1901 angiver 1895, mens der i Øse i 1911 står 8. august 1896. Vi mangler at kontrollere Esbjergs fødselsregister.' }], links: [CENSUS_1911_OSE, CENSUS_1901_VINDING] },
    valdemar_guldberg_1897: { findings: [{ text: 'I Øse i 1911 står der »25/5 1898, Esbjerg«. Det passer med »1898, Esbjerg« i Vinding i 1901. Datoen og stedet blev tidligere læst som 28. maj 1897 i Dybe.' }], links: [CENSUS_1911_OSE, CENSUS_1901_VINDING] },
    christen_guldberg_jensen: {
      findings: [
        { text: 'Ved vielsen i Fjaltring 30. oktober 1885 (nr. 3) var han murer i Lemvig og 28 år. Han nævnes igen ved vielsen i Øse i 1914. I folketællingen 1911 i Øse (23-2242644) står hans fødselsdato, 15. december 1856, og fødestedet Vandborg. Sønnen Jens Nejrup Guldberg Jensen er opkaldt efter Jens Pedersen Nerup.' },
        { text: 'Folketællingen 1901 i Vinding ved Vejle angiver samme fødselsdato og sogn. Datteren Marie står med Jensine Maries fødselsdato, 3. juni 1889. Det knytter ham til Karens mor.' }
      ],
      links: [
        CENSUS_1901_VINDING,
        CENSUS_1911_OSE,
        WEDDING_FJALTRING_1885,
        BIRTH_JENSINE_1889,
        WEDDING_OESE_1914,
        census('Folketællingen 1870, Guldberg, Vandborg', 'D4236, linje 414'),
        web('Gårde i Vandborg, 1787-1834', 'http://vandborghistorie.dk/wp-content/uploads/2013/02/EjendomsOgFormueudviklingenVandborg1787_1834.pdf', 'Lokalhistorisk undersøgelse')
      ]
    },
    marie_kirstine_pedersen: {
      findings: [
        { text: 'Ved vielsen 30. oktober 1885 i Fjaltring (nr. 3) nævnes faderen Lorents Peder Pedersen. Fødslen i Sønder Nissum i 1856 (nr. 15) nævner begge forældre. Folketællingen i Øse i 1911 bekræfter fødselsdatoen 22. november 1856.' }
      ],
      links: [BIRTH_MARIE_1856, WEDDING_FJALTRING_1885, BIRTH_JENSINE_1889, WEDDING_OESE_1914, CENSUS_1911_OSE]
    },
    lorentz_peter_pedersen: {
      findings: [{ text: 'Ved dødsfaldet 6. maj 1896 i Fjaltring angives alderen til 72 år. Fødslen 7. maj 1826 i Burkal giver 69 år og 11 måneder. Fødested og forældre mangler ved dødsfaldet. Identiteten støttes af vielsen i Ulfborg i 1853, Maries fødsel i 1856 og vielse i Fjaltring i 1885 samt moderens dødsindførsel i Burkal i 1868, hvor der står »3. Lorenz Peter i Ulborg«.' }],
      links: [BIRTH_LORENTZ_1826, WEDDING_ULFBORG_1853, census('Folketællingen 1855, Nørre Klit, Sønder Nissum', 'B3785, linje 145'), BIRTH_MARIE_1856, WEDDING_FJALTRING_1885]
    },
    simon_poulsen_herping: {
      findings: [{ text: 'Han giftede sig igen efter Marens død i 1761. Hans anden hustru og enke, Anna Catharina Poulsdatter, blev begravet 17. juli 1767, 44 år og seks måneder gammel. Hun står på samme side i Fjaltrings kirkebog som Simon.' }]
    },
    kirsten_henriksdatter: {
      findings: [{ text: 'Kildegraden er ændret fra A til B. Det nederste hjørne af siden med dåben i Ulfborg i 1722 er revet af. Der kan kun læses »…ch i Ugelkier Datter Døbt«.' }]
    },
    maren_christensdatter_pilgaard: {
      findings: [{ text: 'Ved vielsen 26. august 1714 i Sønder Nissum står der tydeligt »Maren Christensdatter Piilgaard«. Ved dåben 7. maj 1690 er navnet falmet og kan være »Margrete«, muligvis en søster.' }]
    },
    jens_pedersen_nerup: {
      set: { birthYear: 1806, birthDisplay: 'sidst i 1806' },
      findings: [
        { text: 'Fødslen står i Engbjergs kirkebog i 1806. Dagen er den 28., men måneden er udtværet. Faderen står som Peder Nerup, moderen kun som Anne.' },
        { text: 'I folketællingen 1834 er han 28 år og søn af Peder Jensen og Ane Jensdatter. Broderen Mads var forlover ved hans vielse 13. april 1846.' }
      ],
      links: [
        BIRTH_JENS_1806,
        scan('Konfirmation af Jens, Engbjerg 1821, nr. 3', 386030, 74129302),
        CENSUS_1834_NEIRUP,
        WEDDING_VANDBORG_1846,
        census('Folketællingen 1870, Guldberg, Vandborg', 'D4236, linje 414')
      ]
    },
    ane_marie_simonsdatter: {
      findings: [{ text: 'Tre folketællinger mellem 1834 og 1845 nævner hende som datter af Simon Pedersen og Ane Kirstine Hansdatter på Muusholm. Simon var forlover ved hendes vielse 13. april 1846.' }],
      links: [WEDDING_VANDBORG_1846, CENSUS_1834_MUUSHOLM, census('Folketællingen 1870, Guldberg, Vandborg', 'D4236, linje 414')]
    },
    mariane_ulfkjaer: {
      findings: [{ text: 'Ved hendes fødsel nævnes forældrene Christen Ulfkjær og Kirstine Laursdatter. I folketællingen 1834 bor hun hos dem og er 15 år.' }],
      links: [BIRTH_MARIANE_1819, CENSUS_1834_ULFKJAER, WEDDING_ULFBORG_1853]
    },
    peder_jensen_engbjerg: {
      set: { edgeGrade: 'C' },
      findings: [
        { text: 'Peder Jensen Nejerup og tjenestepigen Anne fra Vemb blev viet i Engbjerg 7. oktober 1802. Præsten lod feltet med hendes fars navn stå tomt. Det er den eneste vielse af en Peder fra Nejrup i sognet fra 1799 til 1810.' },
        { text: 'I 1801 var han 32 år, ugift, gårdmand og landrytter i Neyrup. Tjenestepigen Anne Jensdatter på 31 år var sandsynligvis hans senere hustru.' },
        { text: 'Hans forældre er ikke fastslået. To drenge i folketællingen 1787 i Engbjerg kan være ham. Den ene er Peder på 18 år, søn af Jens Pedersen og Maren Christensdatter, som vises her i træet. Den anden er Peder på 20 år, søn af Kiersten Pedersdatter og stedsøn af Søren Gregersen. Han boede i Nejrup i 1801, ved siden af vores Peder.', differs: true }
      ],
      links: [
        WEDDING_ENGBJERG_1802,
        CENSUS_1801_NEIRUP,
        CENSUS_1834_NEIRUP,
        BIRTH_JENS_1806,
        census('Folketællingen 1787, Engbjerg, Peder på 18 år', 'A0251, linje 99'),
        census('Folketællingen 1787, Engbjerg, Peder på 20 år', 'A0251, linje 82')
      ]
    },
    ane_jensdatter_vemb: {
      set: { edgeGrade: 'B' },
      findings: [
        { text: 'Ved vielsen i Engbjerg 7. oktober 1802 står der, at hun kom fra Vemb, men ikke hvad hendes far hed.' },
        { text: 'Forældrene er sandsynlige, men ikke bevist. I 1787 boede der kun én ugift Anne Jensdatter i Vemb: 16 år gammel, datter af Jens Nielsen og Johanne Christensdatter i Mellembye. Vi har ikke fundet en senere kilde, der nævner hendes forældre.' },
        { text: 'I 1801 var en 31-årig Anne Jensdatter tjenestepige på Peder Jensens gård. Hun er sandsynligvis den kvinde, han senere giftede sig med.' }
      ],
      links: [WEDDING_ENGBJERG_1802, CENSUS_1787_MELLEMBYE, CENSUS_1801_NEIRUP, CENSUS_1834_NEIRUP]
    },
    jens_nielsen_vemb: { links: [CENSUS_1787_MELLEMBYE] },
    johanne_christensdatter_vemb: { links: [CENSUS_1787_MELLEMBYE] },
    simon_pedersen_torring: {
      set: { edgeGrade: 'B' },
      findings: [{ text: 'Forældrene er ikke endeligt fastslået. Den eneste Simon Pedersen i den rette alder i afskriften af folketællingen 1787 i Tørring er to år og bor hos Peder Veye og Anne Marie Simonsdatter på Kallesøgaard. Vi har endnu ikke fundet en senere kilde, der nævner hans forældre.', differs: true }],
      links: [CENSUS_1787_KALLESOE, CENSUS_1834_MUUSHOLM, WEDDING_VANDBORG_1846]
    },
    ane_kirstine_hansdatter: { links: [CENSUS_1834_MUUSHOLM] },
    andreas_christian_petersen: { links: [BIRTH_LORENTZ_1826] },
    anna_catharina_klingenberg: { links: [BIRTH_LORENTZ_1826] },
    christen_larsen_ulfkjaer: {
      findings: [{ text: 'I 1840 boede den 56-årige enkemand og urmager Christen Larsen i Lystlund med sin datter Kirsten. Det er meget sandsynligt, at det er samme mand.' }],
      links: [CENSUS_1834_ULFKJAER, census('Folketællingen 1840, Lystlund', 'C8264, linje 665'), BIRTH_MARIANE_1819]
    },
    kirstine_lauridsdatter: { links: [CENSUS_1834_ULFKJAER, BIRTH_MARIANE_1819] }
  };

  // ---------------------------------------------------------------------------
  // Apply overlay
  // ---------------------------------------------------------------------------
  const byId = new Map(data.people.map(p => [p.id, p]));
  for (const person of PEOPLE) {
    if (byId.has(person.id)) throw new Error(`our-research.js: ${person.id} already exists`);
    person.fromOurResearch = true;
    data.people.push(person);
    byId.set(person.id, person);
  }
  for (const [id, { set, findings, links }] of Object.entries(UPDATES)) {
    const person = byId.get(id);
    if (!person) throw new Error(`our-research.js: no person with id ${id}`);
    if (set) Object.assign(person, set);
    if (findings) person.findings = findings;
    if (links) person.links = links;
  }
})();
