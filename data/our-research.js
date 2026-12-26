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
    note: `Transcription. Search for ${code}.`
  });
  const web = (label, url, note) => ({ label, url, note });

  // ---------------------------------------------------------------------------
  // Shared primary record & monograph links
  // ---------------------------------------------------------------------------
  const BOOK_HAMMELEV = (pages) => web('Gamle slægter i Hammelev', 'https://slaegtsbibliotek.dk/2025/944254.pdf', `Printed book, PDF pages ${pages}`);
  const BOOK_LADEGAARD = (pages) => web('Gamle slægter i Ladegaard', 'https://slaegtsbibliotek.dk/2023/929717.pdf', `Printed book, PDF pages ${pages}`);
  const CENSUS_1940_AAGADE = scan('1940 census, Ågade 3, Kolding', 245479, 46750478);
  const CENSUS_1940_BORGERGADE = scan('1940 census, Borgergade 10, Kolding', 245269, 46736852);
  const CENSUS_1911_OSE = scan('1911 census, Øse Sogn (Christen Guldberg & Marie)', 64726, 12551908);
  const CENSUS_1901_VINDING = census('1901 census, Vinding near Vejle', 'D9803, line 335');
  const BIRTH_AAGE_1917 = scan('Birth of Aage Hørlyk, Kolding Skt. Nikolaj 1917, no. 6 (folio 100)', 165667, 27829895);
  const BIRTH_LAURITS_1923 = scan('Birth of Laurits Larsen (naming 9 Sep 1921 wedding), Kolding Skt. Nikolaj 1923, no. 84', 165674, 27831761);
  const BIRTH_BENT_1931 = scan('Birth of Bent Hørlyk, Kolding Kristkirkes 1931, no. 85 (folio 89)', 165602, 27814353);
  const DEATH_LARS_1895 = scan('Death of Lars Povlsen (stating birth 20 Nov 1808), Kølstrup 1895, no. 3 (folio 272)', 179910, 30512156);
  const BIRTH_LAURIDS_1880 = scan('Birth of Laurids, Hammelev 1880, no. 4', 201603, 38207590);
  const BIRTH_JENSINE_1889 = scan('Birth of Jensine Marie, Dybe 1889, no. 8', 386201, 74132000);
  const WEDDING_OESE_1914 = scan('Wedding of Laurids and Jensine Marie, Øse 1914, no. 8', 173965, 29267156);
  const WEDDING_FJALTRING_1885 = scan('Wedding of Christen and Marie Kirstine, Fjaltring 1885, no. 3', 386298, 74133250);
  const WEDDING_VANDBORG_1846 = scan('Wedding of Jens and Ane Marie, Vandborg 1846, no. 2', 386104, 74130697);
  const WEDDING_ULFBORG_1853 = scan('Wedding of Lorentz and Mariane, Ulfborg 1853, no. 7', 387648, 74163780);
  const BIRTH_JENS_1806 = scan('Birth of Jens, Engbjerg 1806', 509072, 27113511);
  const BIRTH_MARIANE_1819 = scan('Birth of Mariane, Ulfborg 1819, no. 12', 387629, 74163484);
  const BIRTH_LORENTZ_1826 = scan('Baptism of Lorenz Peter, Burkal 1826, no. 25', 450451, 80727967);
  const CENSUS_1834_NEIRUP = census('1834 census, Nørre Neirup, Engbjerg', 'B1020, line 121');
  const CENSUS_1801_NEIRUP = census('1801 census, Neyrup, Engbjerg', 'A0255, line 78');
  const CENSUS_1834_MUUSHOLM = census('1834 census, Muusholm, Vandborg', 'C2995, line 297');
  const CENSUS_1787_KALLESOE = census('1787 census, Kallesøgaard, Tørring', 'B5642, line 16');
  const CENSUS_1834_ULFKJAER = census('1834 census, Ulfkjær, Ulfborg', 'C5753, line 441');
  const BIRTH_MARIE_1856 = scan('Birth of Marie Kirstine, Sønder Nissum 1856, no. 15', 387529, 74160895);
  const BIRTH_JENS_1826 = scan('Birth of Jens, Læborg 1826, no. 9', 401353, 74517654);
  const BIRTH_JOHANNE_1829 = scan('Birth of Johanne, Veerst 1829, no. 1', 401556, 74521452);
  const BIRTH_MAREN_1864 = scan('Birth of Maren, Egtved 1864, no. 24', 386711, 74142350);
  const DEATH_POVEL_HANSEN_1814 = scan('Death of Povel Hansen, Kølstrup 1814, no. 9', 449062, 80673663);
  const DEATH_HINDSE_1821 = scan('Death of Hindse Larsen, Kølstrup 1821, no. 9', 449062, 80673666);
  const BAPTISM_LUCIA_1714 = scan('Baptism of Lucia Maria Schøler, Sønder Starup 1714 (p.20)', 722232, 97350827);
  const GODMOTHER_DORET_1709 = scan('Doeret Nilses i Lunding alive as godmother (6 Oct 1709), Sdr. Starup (f. 22v / p.15)', 722232, 97350822);
  const DEATH_NIELS_SORENSEN_1716 = scan('Burial of Niels Sørensen & baptism of Nicolaj Schøler, Sdr. Starup 1716–17 (p.24)', 722232, 97350831);
  const WEDDING_DORET_KNUD_1717 = scan('Remarriage of widow Doret Nielses to Knud Pedersen, Sdr. Starup 1717 (p.25)', 722232, 97350832);
  const DEATH_DORET_1758 = scan('Burial of widow Doret Knuds (aged 81), Sdr. Starup 1758 (p.72)', 722232, 97350879);
  const BETROTHAL_NIS_1807 = scan('Betrothal of Nis Nissen & Lucia Maria Ravn (18 Apr 1807, #4), Hammelev (f. 5 / p.3)', 201602, 38207382);
  const WEDDING_NIS_1807 = scan('Wedding of Nis Nissen & Lucia Maria Ravn (15 Aug 1807, #5, naming parents), Hammelev (f. 239 / p.70)', 201602, 38207449);
  const DEATH_NIS_1816 = scan('Death of Nis Nissen (21 Dec 1816, #11, b. 8 Mar 1766, naming parents), Hammelev (f. 310–311 / p.157)', 201599, 38206341);
  const DEATH_CATHRINE_1816 = scan('Death of Cathrine Marie Nielses (27 Jul 1816, #7, naming Christian Pedersen & Dorthe Sophie Christensdatter), Hammelev (f. 309 / p.156)', 201599, 38206340);
  const DEATH_CATHARINA_1829 = scan('Death of Kathrine Hansen / Catharina Clausdatter Hartvig (17 May 1829, #5, naming Claus Hartvig & Mette Hansdatter), Taps (f. 118 / p.119)', 202660, 38419123);
  const DEATH_JOHANNE_1901 = scan('Death of Johanne Jensen (9 Jun 1901, naming Veerst, Jens Iversen, Malene Andersdatter & Jens Pedersen Stagelund), Egtved (f. 176 / p.177)', 161213, 27084547);
  const BIRTH_POUL_1917 = scan('Birth of Poul Andreas, Kolding Skt. Nikolaj 1917, no. 151', 165667, 27829922);
  const WEDDING_BRAMDRUP_1916 = scan('Wedding, Bramdrup 1916, no. 5', 160456, 26968188);
  const BIRTH_CARL_1891 = scan('Birth of Carl Gustav, Åstrup 1891, no. 13', 203021, 38502436);
  const WEDDING_AASTRUP_1891 = scan('Wedding of Poul and Mathilde, Åstrup 1891, no. 4', 203021, 38502538);
  const BIRTH_POUL_1866 = scan('Birth of Poul, Kølstrup 1866, no. 1', 449087, 80675007);
  const BIRTH_METTE_1839 = scan('Birth of Mette Cathrine, Kølstrup 1839, no. 1', 449084, 80674892);
  const WEDDING_LARS_1838 = scan('Wedding of Lars and Kirstine, Kølstrup 1838, no. 5', 449082, 80674840);
  const BAPTISM_LARS_1808 = scan('Baptism of Lars (20 Nov 1808), Kølstrup', 539219, 84788154);
  const BAPTISM_KIRSTINE_1808 = scan('Baptism of Kirstine (18 Apr 1808), Kølstrup', 539219, 84788153);
  const CONFIRMATION_KIRSTINE_1822 = scan('Confirmation of Kirstine, Kølstrup 1822, no. 5', 449066, 80673797);
  const BIRTH_ANNA_1890 = scan('Birth of Anna Johanne, Egtved 1890, no. 30', 384923, 74097928);
  const BIRTH_LAURITZ_1773 = scan('Birth of Lauritz, Dalby 1773, no. 5', 160808, 27025201);
  const WEDDING_DALBY_1802 = scan('Wedding of Lauritz and Mette, Dalby 1802, no. 2', 201221, 38112559);
  const BIRTH_PEDER_1811 = scan('Birth of Peder, Dalby 1811, no. 9', 201221, 38112431);
  const CENSUS_1901 = census('1901 census, Brakker, Øster Starup', 'D9853, line 1184');
  const CENSUS_1870_AAGAARD = census('1870 census, Ågård', 'E3583, line 122');
  const CENSUS_1787_LADBY = census('1787 census, Ladby', 'B2918, line 572');
  const CENSUS_1834_JORDRUP = census('1834 census, Jordrup', 'C3040, line 137');
  const JORDRUP_LATER = [
    census('1840 census, Jordrup', 'C5735, line 129'),
    census('1850 census, Jordrup', 'C5578, line 218'),
    census('1860 census, Jordrup', 'C5597, line 243')
  ];
  const LADBY_LATER = [
    census('1845 census, Ladby', 'B3773, line 434'),
    census('1850 census, Ladby', 'B1193, line 407'),
    census('1860 census, Ladby', 'B1195, line 548')
  ];
  const LEJRSKOV_WEDDINGS = web('Lejrskov and Jordrup weddings, 1726–1814', 'http://horsboel.dk/kirkebog/Lejrskov_og_Jordrup_vie_1726_1814.pdf', 'Transcription');
  const LEJRSKOV_CONFIRMATIONS = web('Lejrskov and Jordrup confirmations, 1741–1814', 'http://horsboel.dk/kirkebog/Lejrskov_og_Jordrup_kon_1741_1814.pdf', 'Transcription');
  const DALBY_FORUM = web('Skjønnemann of Dalby', 'https://forum.slaegt.dk/index.php/topic,11678.0.html', 'Family researchers quoting the registers');

  // ---------------------------------------------------------------------------
  // New places and people added from Claude's research (merged into consensus)
  // ---------------------------------------------------------------------------
  Object.assign(data.places, {
    styding: { name: 'Styding', region: 'Haderslev Amt', country: 'Denmark', lon: 9.344, lat: 55.213 },
    lemvig: { name: 'Lemvig', region: 'Ringkøbing Amt', country: 'Denmark', lon: 8.310, lat: 56.549 }
  });

  const FROM_BOOKS = 'From printed local history books quoting the Hammelev church registers (added by Claude; grade C pending direct folio inspection).';

  const PEOPLE = [
    // Hørlyk line, two earlier generations above Niels Hansen (Gen 8 & 9)
    { id: 'hans_thamesen', name: 'Hans Thamesen', shortName: 'Hans Thamesen', sex: 'M', gen: 8, ancestor: true, branch: 'horlyk', birthYear: 1693, birthDisplay: 'ca. 1693', deathYear: 1764, deathDisplay: '1764', placeId: 'hammelev', grade: 'C', role: 'Ladegaard, Hammelev', fatherId: 'thomas_nielsen_horlyk', motherId: 'sara_styding', notes: `Lived at Ladegaard. Father of Sandemand Niels Hansen. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF page 94', links: [BOOK_LADEGAARD('93–94')] },
    { id: 'ingeborg_jorgensdatter', name: 'Ingeborg Jørgensdatter', shortName: 'Ingeborg Jørgensd.', sex: 'F', gen: 8, ancestor: true, branch: 'horlyk', birthYear: 1700, birthYearEstimated: true, birthDisplay: '', placeId: 'hammelev', grade: 'C', role: 'Ladegaard, Hammelev', fatherId: null, motherId: null, notes: `Wife of Hans Thamesen. The printed book calls her Ingeborg on one page and Bodil on the preceding page. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF pages 93–94', links: [BOOK_LADEGAARD('93–94')] },
    { id: 'thomas_nielsen_horlyk', name: 'Thomas Nielsen Hørlyk', shortName: 'Thomas N. Hørlyk', sex: 'M', gen: 9, ancestor: true, branch: 'horlyk', birthYear: 1660, birthYearEstimated: true, birthDisplay: '', placeId: 'styding', grade: 'C', role: 'Styding, Hammelev', fatherId: null, motherId: null, notes: `Earliest documented holder of the Hørlyk name on this paternal line. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF page 94', links: [BOOK_LADEGAARD('93–94')] },
    { id: 'sara_styding', name: 'Sara', shortName: 'Sara', sex: 'F', gen: 9, ancestor: true, branch: 'horlyk', birthYear: 1665, birthYearEstimated: true, birthDisplay: '', placeId: 'styding', grade: 'C', role: 'Styding, Hammelev', fatherId: null, motherId: null, notes: `Wife of Thomas Nielsen Hørlyk. Her patronymic is not recorded in the printed book. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF page 94', links: [BOOK_LADEGAARD('93–94')] },

    // Additional collateral siblings documented by Claude
    { id: 'julius_horlyk_1892', name: 'Julius Hørlyk', shortName: 'Julius', sex: 'M', gen: 3, ancestor: false, branch: 'horlyk', birthYear: 1892, birthDisplay: '1892', placeId: 'hammelev', grade: 'C', role: 'Laurids Hørlyk’s brother', fatherId: 'laurits_horlyk_1853', motherId: 'maren_iversen_1854', notes: 'Named in Gamle slægter i Ladegaard among the children of Laurits Hørlyk and Maren Iversen; 1920s Kolding directories list a joiner Julius Hørlyck.', source: 'Gamle slægter i Ladegaard, PDF page 271', links: [BOOK_LADEGAARD('270–271')] },
    { id: 'christian_schjonnemann_1893', name: 'Christian Schjønnemann', shortName: 'Christian', sex: 'M', gen: 3, ancestor: false, branch: 'schjonnemann', birthYear: 1893, birthDisplay: '19 Jul 1893', placeId: 'ostarup', grade: 'B', role: 'Anna Johanne’s brother', fatherId: 'andreas_peter_schonemann', motherId: 'maren_jensen_1864', notes: 'At home with his parents and Anna Johanne in 1901. Likely the merchant Kristian Schönnemann of Vonsild who served as godfather to Poul Andreas Larsen in 1917.', source: 'Transcribed 1901 census', links: [CENSUS_1901, BIRTH_POUL_1917] },
    { id: 'mariane_jensen_1886', name: 'Mariane Jensen', shortName: 'Mariane', sex: 'F', gen: 3, ancestor: false, branch: 'jensen', birthYear: 1886, birthDisplay: '5 Jun 1886', placeId: 'lemvig', grade: 'B', role: 'Jensine Marie’s elder sister', fatherId: 'christen_guldberg_jensen', motherId: 'marie_kirstine_pedersen', notes: 'Born in Lemvig. At home with her parents in Vinding, near Vejle, in 1901.', source: 'Transcribed 1901 census', links: [CENSUS_1901_VINDING] },
    { id: 'peder_schjonnemann_1864', name: 'Peder Schjønnemann', shortName: 'Peder', sex: 'M', gen: 4, ancestor: false, branch: 'schjonnemann', birthYear: 1864, birthDisplay: 'ca. 1864', placeId: 'ostarup', grade: 'B', role: 'Andreas Peter’s brother', fatherId: 'niels_christian_schonemann', motherId: 'karen_marie_nielsen_1834', notes: 'Aged 6 and at home in Ågård in 1870.', source: 'Transcribed 1870 census', links: [CENSUS_1870_AAGAARD] },
    { id: 'bine_marie_schjonnemann_1869', name: 'Bine Marie Schjønnemann', shortName: 'Bine Marie', sex: 'F', gen: 4, ancestor: false, branch: 'schjonnemann', birthYear: 1869, birthDisplay: 'ca. 1869', placeId: 'ostarup', grade: 'B', role: 'Andreas Peter’s sister', fatherId: 'niels_christian_schonemann', motherId: 'karen_marie_nielsen_1834', notes: 'Aged 1 and at home in Ågård in 1870. Anna Johanne’s godmother in 1891 bore the same name.', source: 'Transcribed 1870 census; 1890 Egtved birth', links: [CENSUS_1870_AAGAARD, BIRTH_ANNA_1890] },
    { id: 'niels_hindsesen_1780', name: 'Niels (son of Hindse Larsen)', shortName: 'Niels', sex: 'M', gen: 7, ancestor: false, branch: 'larsen', birthYear: 1780, birthDisplay: 'ca. 1780', placeId: 'kolstrup', grade: 'B', role: 'Karen Hintzesdatter’s brother', fatherId: 'hindse_larsen', motherId: 'sidsel_hansdatter', notes: 'Aged 7 and at home in Ladby in 1787.', source: 'Transcribed 1787 census', links: [CENSUS_1787_LADBY] },
    { id: 'magrethe_hindsdatter_1784', name: 'Magrethe (daughter of Hindse Larsen)', shortName: 'Magrethe', sex: 'F', gen: 7, ancestor: false, branch: 'larsen', birthYear: 1784, birthDisplay: 'ca. 1784', placeId: 'kolstrup', grade: 'B', role: 'Karen Hintzesdatter’s sister', fatherId: 'hindse_larsen', motherId: 'sidsel_hansdatter', notes: 'Aged 3 and at home in Ladby in 1787.', source: 'Transcribed 1787 census', links: [CENSUS_1787_LADBY] }
  ];

  // ---------------------------------------------------------------------------
  // Consensus notes & direct archive links
  // ---------------------------------------------------------------------------
  const UPDATES = {
    sisters_lis_jytte: {
      findings: [
        { text: 'Lis is listed as Lis Hørlyck Larsen in the Kolding directories for 1959–60 and 1963–64, the later one as a dental technician.' },
        { text: 'Lis’s birth entry records her parents’ wedding on 14 Dec 1941 in Immanuelskirken, Kolding.' }
      ],
      links: [
        web('Death notice for Lis, 2020', 'https://afdoede.dk/minde/200413/lis-hoerlyk-petersen'),
        web('Kolding directory, 1959–60', 'https://slaegtsbibliotek.dk/2023/938232.pdf'),
        web('Kolding directory, 1963–64', 'https://slaegtsbibliotek.dk/2024/941522.pdf')
      ]
    },
    erik_petersen: {
      links: [web('Death notice for Erik, 2024', 'https://afdoede.dk/minde/328169/erik-petersen')]
    },
    poul_larsen: {
      findings: [
        { text: 'The 1943 directory lists him at Kærmindevej 21, Kolding.' },
        { text: 'The family book dates the kiosk’s opening to 6 Dec 1955 on one page and 1959 on another; the 1958 Kolding directory already lists it, confirming the 1955 opening.' }
      ],
      links: [BIRTH_POUL_1917, CENSUS_1940_BORGERGADE, web('Kolding directory, 1943', 'https://slaegtsbibliotek.dk/2023/938283.pdf')]
    },
    karen_horlyk: { links: [CENSUS_1940_AAGADE] },

    laurits_larsen_1923: { links: [BIRTH_LAURITS_1923, CENSUS_1940_BORGERGADE] },
    helga_larsen_1926: { links: [CENSUS_1940_BORGERGADE] },
    lydia_larsen_1929: { links: [CENSUS_1940_BORGERGADE] },
    erna_horlyk: { links: [CENSUS_1940_AAGADE] },
    aage_horlyk: {
      findings: [{ text: 'Verified on original birth register (Point 20): Kolding Skt. Nikolaj 1917, Fødte Mandkøn, entry #6, folio 100 — born 10 Jan 1917 (bapt. 25 Feb 1917); godfather was maternal grandfather “Murer Kristian Jensen af Øse”!' }],
      links: [BIRTH_AAGE_1917]
    },
    elna_horlyk: { links: [CENSUS_1940_AAGADE] },
    ejgil_horlyk: { links: [CENSUS_1940_AAGADE] },
    bent_horlyk: {
      findings: [{ text: 'Verified on original birth register (Point 17): Kolding Kristkirkes Sogn 1931, Fødte Mandkøn, entry #85, folio 89 — born 27 Aug 1931 at Aagade 3 st. (correcting earlier misread 8 Jul 1931).' }],
      links: [BIRTH_BENT_1931, CENSUS_1940_AAGADE]
    },

    carl_gustav_larsen: {
      findings: [
        { text: 'Verified on primary church register (Point 18): Son Laurits’s birth entry (Kolding Skt. Nikolaj 1923, no. 84, folio 88) explicitly records his second wedding as “Viede i Søndervang Kirkesal 9 Sptbr. 1921” to Anne Marie Junker Fredslund.' }
      ],
      links: [BIRTH_CARL_1891, WEDDING_BRAMDRUP_1916, BIRTH_LAURITS_1923, CENSUS_1940_BORGERGADE]
    },
    anne_marie_fredslund: {
      findings: [
        { text: 'Verified on primary church register (Points 18–19): Son Laurits’s birth entry (Kolding Skt. Nikolaj 1923, no. 84, folio 88) gives her full name “Anne Marie Junker Fredslund”, age 28 on 30 May 1923 (confirming 15 May 1895), and wedding 9 Sep 1921 in Søndervang Kirkesal.' }
      ],
      links: [BIRTH_LAURITS_1923, CENSUS_1940_BORGERGADE]
    },
    anna_johanne_schjonnemann: {
      findings: [
        { text: 'Baptised on 1 Feb 1891. She and Carl Gustav both worked at Hvidsminde when they married in Bramdrup on 2 Nov 1916.' },
        { text: 'In 1901 she lived in Brakker, Øster Starup, with her parents and her brother Christian.' }
      ],
      links: [BIRTH_ANNA_1890, WEDDING_BRAMDRUP_1916, BIRTH_POUL_1917, CENSUS_1901]
    },
    laurids_horlyk_1880: {
      findings: [
        { text: 'Baptised on 26 Mar 1880. His exact birth date (13 Feb 1880) matches the 1940 census, proving his link to the Jernhyt Hørlyk line.' },
        { text: 'His 8 May 1914 wedding entry in Øse (no. 8) names his parents Laurids Hørlyk & Maren Iversen of Jernhyt and lists him as a journeyman mason in Kolding.' }
      ],
      links: [BIRTH_LAURIDS_1880, WEDDING_OESE_1914, CENSUS_1940_AAGADE]
    },
    augusta_horlyk: {
      findings: [{ text: 'Consensus (Claude + Gemini): Re-reading the 1921 Ågade 3 census confirmed 16 Jan with a corrected year (1888/1889), matching 1889 in Gamle slægter i Ladegaard.' }],
      links: [BOOK_LADEGAARD('270–271')]
    },
    jensine_marie_jensen: {
      findings: [
        { text: 'Baptised at home on 23 Jun 1889 and in church on 18 Aug 1889. Her parents lived at Flansmosehus in Dybe.' },
        { text: 'Her 8 May 1914 wedding entry in Øse (no. 8) places her parents, mason Kristen Jensen Guldberg and Marie Pedersen, at Øse Mark.' },
        { text: 'In 1901 she was at home in Vinding, near Vejle. In 1911 she was in service at home in Øse, where the census gives her birthday, 3 June, with the year 1890 instead of 1889.' }
      ],
      links: [CENSUS_1901_VINDING, CENSUS_1911_OSE, BIRTH_JENSINE_1889, WEDDING_OESE_1914, CENSUS_1940_AAGADE]
    },

    // Larsen (Funen & Sweden)
    paul_larsen_1866: {
      findings: [
        { text: 'Born to unmarried mother Mette Cathrine Larsen; the register names farmhand Jens Nielsen as father.' },
        { text: 'Consensus (Claude): The 1921 Ødis census scan also records an unmarried daughter Anna Larsen (b. 19 Sep 1898, added to the tree).' }
      ],
      links: [BIRTH_POUL_1866, WEDDING_AASTRUP_1891, scan('1940 census, Borgergade 10, Kolding (Poul’s page)', 245269, 46736854)]
    },
    mathilde_gustavsdatter: { findings: [{ text: 'Her parents are named in Danish records only; Kräcklinge (Örebro län) Swedish registers await inspection.' }], links: [WEDDING_AASTRUP_1891, BIRTH_CARL_1891] },
    olof_gustaf_petersson: { links: [WEDDING_AASTRUP_1891, BIRTH_CARL_1891] },
    maja_kajsa_svensdotter: { links: [WEDDING_AASTRUP_1891, BIRTH_CARL_1891] },
    jens_nielsen_1866: { links: [BIRTH_POUL_1866, WEDDING_AASTRUP_1891] },
    mette_cathrine_larsen: { findings: [{ text: 'Baptised on 28 Mar 1839; at home with her parents in the 1845–1860 Ladby censuses.' }], links: [BIRTH_METTE_1839, BIRTH_POUL_1866, ...LADBY_LATER] },
    lars_povelsen_1807: {
      findings: [
        { text: 'Consensus win (Claude, upgraded to [A] by Gemini): Claude spotted that the 4 Jan 1807 Hunslev boy was a different Lars Povelsen. Checking post-1892 Kølstrup deaths uncovered our Lars’s exact 21 Apr 1895 death (Link-Lives 11-2903981, aged 86), stating exact birthdate 20 Nov 1808 — conclusively proving Povel Hansen & Maria Larsdatter!' },
        { text: 'Smallholder and tailor in Ladby; married four times (Oct 1829, Mar 1834, Dec 1836, and 13 Oct 1838 to Kirstine Hansdatter).' }
      ],
      links: [
        BAPTISM_LARS_1808,
        DEATH_LARS_1895,
        WEDDING_LARS_1838,
        scan('First wedding, Kølstrup 1829', 449070, 80673862),
        scan('Second wedding, Kølstrup, March 1834', 449070, 80673866),
        scan('Third wedding, Kølstrup, December 1836', 449070, 80673869),
        scan('Kølstrup burials from 1809', 539219, 84788194),
        DEATH_POVEL_HANSEN_1814,
        web('Kølstrup births, 1814–1823', 'https://www.virgo-fyn.dk/index.php/kirkeboger-odense-amt/bjerge-herred/336-kolstrup-1814-1823-fodte', 'Transcription'),
        ...LADBY_LATER
      ]
    },
    povel_hansen_1774: { links: [BAPTISM_LARS_1808, DEATH_POVEL_HANSEN_1814] },
    maria_larsdatter_1786: { links: [BAPTISM_LARS_1808] },
    kirstine_hansdatter_1808: {
      links: [BAPTISM_KIRSTINE_1808, CONFIRMATION_KIRSTINE_1822, WEDDING_LARS_1838, scan('Death, Kølstrup 1884', 449093, 80675206)]
    },
    hans_hansen_kolstrup: { links: [BAPTISM_KIRSTINE_1808, CONFIRMATION_KIRSTINE_1822] },
    karen_hintzesdatter: { links: [BAPTISM_KIRSTINE_1808, CONFIRMATION_KIRSTINE_1822, CENSUS_1787_LADBY] },
    hindse_larsen: {
      findings: [{ text: 'Consensus (Claude): Exact death 23 Nov 1821 aged 75, retired smallholder at Kildehuse (Kølstrup deaths 1821, no. 9).' }],
      links: [DEATH_HINDSE_1821, CENSUS_1787_LADBY]
    },
    sidsel_hansdatter: { links: [CENSUS_1787_LADBY] },

    // Schjønnemann (East Jutland)
    andreas_peter_schonemann: { findings: [{ text: 'Born in Ågård; lodger at Bølling Mark in 1890, in Brakker in 1901, smallholder in Vonsild in 1916.' }], links: [BIRTH_ANNA_1890, WEDDING_BRAMDRUP_1916, CENSUS_1870_AAGAARD, CENSUS_1901] },
    maren_jensen_1864: {
      findings: [{ text: 'Baptised 23 Oct 1864 (Egtved no. 24), daughter of smallholder Jens Pedersen and Hanne Jensen of Vollund; confirmed 1878 in Egtved (14-6364039).' }],
      links: [BIRTH_MAREN_1864, BIRTH_ANNA_1890, WEDDING_BRAMDRUP_1916, CENSUS_1901]
    },
    jens_pedersen_1826: {
      findings: [{ text: 'Joint proof (Claude + Gemini [A]): Claude’s 1826 Læborg birth #9 names Peder Christensen & Elisabeth Hansdatter of Stagelund; Gemini’s 9 Jun 1901 Egtved death scan of wife Johanne (f. 176 / opslag 177, 11-3317757) explicitly calls her spouse “Jens Pedersen Stagelund af Egtved Skov”, linking Stagelund directly to Vollund/Egtved alongside their 1852 wedding, 1860 Vollund census, and 1870 Thorsted census!' }],
      links: [BIRTH_JENS_1826, BIRTH_MAREN_1864, DEATH_JOHANNE_1901]
    },
    johanne_jensdatter_1829: {
      findings: [{ text: 'Joint proof (Claude + Gemini [A]): Claude verified her 1829 Veerst birth #1 (Jens Iversen & Malene Andersdatter) + 1860/1870 censuses; Gemini’s archived 9 Jun 1901 Egtved death scan (f. 176 / opslag 177, 11-3317754–757) explicitly reads “Født i Veerst, Datter af Gaardmand Jens Iversen og Hustru Malene Andersdatter. Enke efter Jens Pedersen Stagelund af Egtved Skov.” — sealing [A · Direct]!' }],
      links: [BIRTH_JOHANNE_1829, BIRTH_MAREN_1864, DEATH_JOHANNE_1901]
    },
    niels_christian_schonemann: { findings: [{ text: 'Day labourer in Ågård in 1870.' }], links: [CENSUS_1870_AAGAARD, ...JORDRUP_LATER] },
    karen_marie_nielsen_1834: { findings: [{ text: 'The 1870 census also lists a stepson, Niels Nielsen Venborg, aged 10.' }], links: [CENSUS_1870_AAGAARD] },
    peder_lauritzen_skionnemand: { findings: [{ text: 'Baptised 16 Nov 1811; in 1834 he and Barbara lived with her parents in Jordrup.' }], links: [BIRTH_PEDER_1811, CENSUS_1834_JORDRUP, ...JORDRUP_LATER] },
    barbara_andersdatter: { links: [CENSUS_1834_JORDRUP, ...JORDRUP_LATER] },
    anders_jocumsen: {
      findings: [
        { text: 'Confirmed 23 Apr 1797 as son of Jochum Andersen of Lejrskov; still alive in 1850.' },
        { text: 'Married Karen Pedersdatter on 18 Dec 1802 (both servants in Højrup); the 1834 census calls his wife Maren, suggesting either a transcription variance or a second marriage.' }
      ],
      links: [LEJRSKOV_CONFIRMATIONS, LEJRSKOV_WEDDINGS, CENSUS_1834_JORDRUP]
    },
    maren_pedersdatter_1770: { links: [CENSUS_1834_JORDRUP, LEJRSKOV_WEDDINGS] },
    juchum_andersen: { findings: [{ text: 'A widower Jochum Andersen of Uhre married Maren Madsdatter on 29 Jun 1790 — likely the same man.' }], links: [LEJRSKOV_WEDDINGS, LEJRSKOV_CONFIRMATIONS] },
    lauritz_jensen_skionnemand: { findings: [{ text: 'Baptised 22 Jul 1773 with Jesper Lauritzen as godfather. The father’s name has a struck-out correction mark (“NB”), settled by his parents’ 30 Oct 1772 Dalby wedding naming Jens Andresen of Skartved.' }], links: [BIRTH_LAURITZ_1773, WEDDING_DALBY_1802, BIRTH_PEDER_1811, DALBY_FORUM] },
    mette_hansdatter_hartwig: { findings: [{ text: 'Her 1802 wedding entry names her parents as parish bailiff Hans Hansen and Catharina Clausdatter of Tved.' }], links: [WEDDING_DALBY_1802, BIRTH_PEDER_1811] },
    hans_hansen_1755: { links: [WEDDING_DALBY_1802] },
    catharina_hartvig_1759: {
      findings: [{ text: 'Joint consensus (Claude + Gemini): Zoom inspection of hejls_1739_p23.jpg confirmed Claude was right that the 4 Jun 1759 baptism writes his patronymic “Claus Hansen og Mette Clauses” — while the facing 4 Mar 1759 burial (“Claus Hartvigs ældste Søn Jochum”) and Catharina’s archived 17 May 1829 Taps death scan (#5, f. 118 / opslag 119, 11-6558065–068) prove his full name Claus Hansen Hartvig, mother Mette Hansdatter, spouse Hans Hansen, and daughter Mette Hansdatter married to Lauritz Jensen Schønemann in Tved.' }],
      links: [WEDDING_DALBY_1802, DEATH_CATHARINA_1829]
    },
    claus_hartvig: { links: [DEATH_CATHARINA_1829] },
    mette_hansdatter_hejls: { links: [DEATH_CATHARINA_1829] },
    jens_andreassen_1744: { findings: [{ text: 'His 30 Oct 1772 Dalby wedding states he came from Skartved as son of smallholder Andreas Jensen, confirming his 26 Dec 1744 Sønder Bjert baptism.' }], links: [BIRTH_LAURITZ_1773, DALBY_FORUM] },
    andreas_jensen_sbjert: { findings: [{ text: 'Consensus (Claude): Wedding date corrected from 6 Jul to 6 Aug 1744 (royal permit dated 31 Jul 1744 on sbjert_1699V_p56.jpg).' }] },
    mette_jensdatter_sbjert: { findings: [{ text: 'Consensus (Claude): Wedding date corrected from 6 Jul to 6 Aug 1744 (permit dated 31 Jul 1744).' }] },
    sophia_dorothea_1745: { findings: [{ text: 'Family researchers date her birth to 25 Apr 1745.' }], links: [BIRTH_LAURITZ_1773, DALBY_FORUM] },
    lauritz_jespersen: { findings: [{ text: 'Family researchers date his wedding to Karen Hansdatter to 14 Jan 1745 in Vonsild.' }], links: [DALBY_FORUM] },
    karen_hansdatter_almind: { findings: [{ text: 'Family researchers date her wedding to Lauritz Jespersen to 14 Jan 1745 in Vonsild.' }], links: [DALBY_FORUM] },

    // Hørlyk (Sønderjylland & Slægten Ytzen)
    laurits_horlyk_1853: { findings: [{ text: 'Farmer at Hørlyksminde, Over Jernhyt. Kolding directories list Maren as his widow in 1922–24.' }], links: [BIRTH_LAURIDS_1880, BOOK_LADEGAARD('270–271')] },
    maren_iversen_1854: { findings: [{ text: 'Listed as a widow at Stejlbjergvej 11, Kolding, in the 1922–24 directories.' }], links: [BIRTH_LAURIDS_1880, BOOK_LADEGAARD('198, 270–271')] },
    laurids_hansen_horlyk: { findings: [{ text: 'Married Trine Kirstine Nissen on 21 Oct 1837.' }], links: [BOOK_HAMMELEV('194–195')] },
    trine_kirstine_nissen: { links: [BOOK_HAMMELEV('176–178, 194–195')] },
    lorents_iversen: { links: [BOOK_LADEGAARD('198, 270–271')] },
    maren_andreasdatter_falk: { links: [BOOK_LADEGAARD('198, 270–271')] },
    paul_iversen_1766: { links: [BOOK_LADEGAARD('198, 206')] },
    iver_iversen_1724: { links: [BOOK_LADEGAARD('206')] },
    anne_margrethe_paulsdatter: { links: [BOOK_LADEGAARD('206')] },
    maren_christensdatter_gram: { links: [BOOK_LADEGAARD('198')] },
    andreas_jordansen_falk: { links: [BOOK_LADEGAARD('198, 270–271')] },
    karen_pedersdatter_klausen: { links: [BOOK_LADEGAARD('198, 270–271')] },
    jordan_andersen_1751: { links: [BOOK_LADEGAARD('198, 270–271')] },
    maren_jeppesdatter_1744: { links: [BOOK_LADEGAARD('198, 270–271')] },
    christen_nielsen_1759: { findings: [{ text: 'Married Kirsten Laudsdatter Fallesen on 7 Aug 1792.' }], links: [BOOK_HAMMELEV('194–195')] },
    kirsten_laudsdatter: { findings: [{ text: 'Aged 81 when she died in 1844.' }], links: [BOOK_HAMMELEV('194–195')] },
    nis_nissen_brorsbol: {
      findings: [{ text: 'Consensus (Claude + Gemini): Archived Hammelev scans — 15 Aug 1807 wedding (#5, f. 239 / p.70; betrothed 18 Apr 1807 #4, f. 5 / p.3) & 21 Dec 1816 death (#11, f. 310–311 / p.157) — prove Claude’s exact dates (8 Mar 1766 – 21 Dec 1816) AND confirm Gemini’s parents (Nis Jørgensen & Trine Kirstine Pedersdatter of Brorsbøl).' }],
      links: [WEDDING_NIS_1807, BETROTHAL_NIS_1807, DEATH_NIS_1816, BOOK_HAMMELEV('176–178')]
    },
    lucia_maria_ravn: { links: [WEDDING_NIS_1807, DEATH_NIS_1816, BOOK_HAMMELEV('176–178')] },
    nis_jorgensen_brorsbol: { links: [WEDDING_NIS_1807, DEATH_NIS_1816] },
    trine_kirstine_pedersdatter: { links: [WEDDING_NIS_1807, DEATH_NIS_1816] },
    niels_sorensen_ravn: { links: [BOOK_HAMMELEV('176–178')] },
    soren_nielsen_ravn: {
      findings: [{ text: 'Consensus win (Gemini verified [A] across 5 folios): Claude flagged a 15 Apr 1708 burial of a “Doret Nilses i Lunding”, but checking Sønder Starup opslag 15–25 & 72 proved that was a namesake — our Doeret Nilses stood alive as godmother on 6 Oct 1709 (p.15), Niels Sørensen never remarried (bur. 19 Feb 1716, p.24), and widow Doret Nielses remarried Knud Pedersen on 29 Jun 1717 (p.25) and died as widow Doret Knuds aged 81 on 18 Apr 1758 (p.72)!' }],
      links: [BOOK_HAMMELEV('176–178'), GODMOTHER_DORET_1709, DEATH_NIELS_SORENSEN_1716, WEDDING_DORET_KNUD_1717, DEATH_DORET_1758]
    },
    niels_sorensen_lunding: {
      findings: [{ text: 'Daughter Anne buried 25 Mar 1708; stillborn child 25 Sep 1712; daughter Bert baptised 29 Sep 1713; son Søren baptised 23 Jun 1715; Niels Sørensen buried 19 Feb 1716 (bsid=722232, p.24).' }],
      links: [DEATH_NIELS_SORENSEN_1716]
    },
    dorothea_jorgensdatter: {
      findings: [{ text: '5-folio Sønder Starup proof: married Niels Sørensen 21 Jun 1707 (p.13), alive as godmother on 6 Oct 1709 (p.15), widowed 19 Feb 1716 (p.24), remarried Knud Pedersen 29 Jun 1717 (p.25), buried as widow “Doret Knuds i Lunding” aged 81 on 18 Apr 1758 (p.72).' }],
      links: [GODMOTHER_DORET_1709, WEDDING_DORET_KNUD_1717, DEATH_DORET_1758]
    },
    lucia_maria_scholer: {
      findings: [{ text: 'Bonus archive discovery (Gemini): Found her exact 1714 baptism in Sønder Starup (“Filia Lucia Maria, Friderich Schullers i Wandling”, bsid=722232, p.20).' }],
      links: [BAPTISM_LUCIA_1714]
    },
    friedrich_scholer: {
      findings: [{ text: 'Joint discovery (Claude + Gemini): Claude spotted smith Nicolay Friderichsen’s 29 Jan 1771 Øsby burial (aged 53y 8m, born in Vandling to “Friderich Johansen and Bold”), and Gemini found Nicolaj’s exact 6 Jan 1717 baptism as son of “Friderich Schiller i Wandling” (bsid=722232, p.24) — proving Friedrich Schøler’s patronymic was Johansen!' }],
      links: [BAPTISM_LUCIA_1714, DEATH_NIELS_SORENSEN_1716]
    },
    hans_nissen_fallesen: { findings: [{ text: 'His 19 Oct 1771 Øsby burial entry names three sons: Lauritz (on the farm in Råd), Nis, and Fall.' }] },
    lauritz_hansen_fallsen: { findings: [{ text: 'His 1720 baptism does not name his mother; his father’s 1771 burial explicitly confirms son Lauritz on the farm in Råd.' }] },
    niels_hansen_hammelev: {
      set: { fatherId: 'hans_thamesen', motherId: 'ingeborg_jorgensdatter', edgeGrade: 'C' },
      findings: [{ text: 'Married Cathrine Marie Christensdatter on 6 Oct 1758. Bonus from Cathrine Marie’s archived 27 Jul 1816 death scan (#7, f. 309–310): it directly calls him “Niels Hansen, Hans Thomsens og Ingeborg Hanses Søn af Ladegaard”, notes his death on 12 May 1805, and names son Christian Nielsen with grandchildren “alle kaldet Hørlyk”!' }],
      links: [DEATH_CATHRINE_1816, BOOK_HAMMELEV('194–195'), BOOK_LADEGAARD('93–94')]
    },
    cathrine_marie_christensdatter: {
      findings: [{ text: 'Consensus (Claude + Gemini): Archived Hammelev death scan 27 Jul 1816 (#7, f. 309–310 / p.156–157, 11-6589269–271, aged 79, born spring 1737) confirmed Claude’s 1737–1816 dates and directly reads “Sandemanden Christian Pedersen og Dorthe Sophie Christens Dr.” [A].' }],
      links: [DEATH_CATHRINE_1816, DEATH_NIS_1816, BOOK_HAMMELEV('194–195')]
    },
    christian_petersen_hammelev: { links: [DEATH_CATHRINE_1816, BOOK_HAMMELEV('194–195')] },
    dorthe_sophie_christensdatter: { links: [DEATH_CATHRINE_1816] },

    // Jensen (West Jutland & Burkal)
    marie_guldberg_1890: { findings: [{ differs: true, text: 'This is probably Jensine Marie herself, not a sister. In the 1911 scan the birth date reads 3 Jun 1890, not 17 Jun, and the birthplace is Dybe. Jensine Marie was born in Dybe on 3 Jun 1889, and the 1901 census lists only one daughter called Marie. Kept pending user approval to merge.' }], links: [CENSUS_1911_OSE, CENSUS_1901_VINDING] },
    kathrine_guldberg_1882: { findings: [{ text: 'Consensus (Claude): Re-reading the 1911 Øse scan confirmed “Pathre (Petrea) K. Jensen, 13 Mar 1892, Fanø” (matching 1901 Vinding census “Petrea, 1892, Fanø”), correcting earlier misread “Kathrine, 1882, Trans”.' }], links: [CENSUS_1911_OSE, CENSUS_1901_VINDING] },
    jens_nejrup_guldberg_1894: { findings: [{ text: 'Born 8 Aug in Esbjerg. The 4 Oct 1908 Øse confirmation (Link-Lives 14-4641088) gives 1894 (age 14), the 1901 Vinding census gives 1895, and the 1911 Øse scan reads 8/8 1896. His Esbjerg birth entry will settle the exact year.' }], links: [CENSUS_1911_OSE, CENSUS_1901_VINDING] },
    valdemar_guldberg_1897: { findings: [{ text: 'Consensus (Claude): Re-reading the 1911 Øse scan confirmed “25/5 1898, Esbjerg” (matching 1901 Vinding census “1898, Esbjerg”), correcting earlier misread 28 May 1897, Dybe.' }], links: [CENSUS_1911_OSE, CENSUS_1901_VINDING] },
    christen_guldberg_jensen: {
      findings: [
        { text: 'Joint proof (Claude + Gemini [A]): Claude found his 30 Oct 1885 Fjaltring wedding #3 (mason in Lemvig, aged 28) and 1914 Øse wedding; Gemini’s 1911 Øse census (23-2242644) explicitly gives his exact birth 15 Dec 1856 in Vandborg alongside son Jens Nejrup Guldberg Jensen (named after Jens Pedersen Nerup) — sealing [A · Direct]!' },
        { text: 'The 1901 census for Vinding, near Vejle, gives the same birth date and parish, and lists his daughter Marie with Jensine Marie’s exact birth date, 3 Jun 1889. That ties him to Karen’s mother directly.' }
      ],
      links: [
        CENSUS_1901_VINDING,
        CENSUS_1911_OSE,
        WEDDING_FJALTRING_1885,
        BIRTH_JENSINE_1889,
        WEDDING_OESE_1914,
        census('1870 census, Guldberg, Vandborg', 'D4236, line 414'),
        web('Farms in Vandborg, 1787–1834', 'http://vandborghistorie.dk/wp-content/uploads/2013/02/EjendomsOgFormueudviklingenVandborg1787_1834.pdf', 'Local study')
      ]
    },
    marie_kirstine_pedersen: {
      findings: [
        { text: 'Proven [A] by both audits: 30 Oct 1885 Fjaltring wedding #3 names father Lorents Peder Pedersen; 1856 Sønder Nissum birth #15 names both parents; 1911 Øse census confirms exact birth 22 Nov 1856.' }
      ],
      links: [BIRTH_MARIE_1856, WEDDING_FJALTRING_1885, BIRTH_JENSINE_1889, WEDDING_OESE_1914, CENSUS_1911_OSE]
    },
    lorentz_peter_pedersen: {
      findings: [{ text: 'Consensus note (Claude): His 6 May 1896 Fjaltring death gives his age as 72 (vs. 69y 11m from his 7 May 1826 Burkal birth) and omits birthplace/parents — the identity is proved via his 1853 Ulfborg marriage, Marie’s 1856 birth & 1885 Fjaltring wedding, and his mother’s 1868 Burkal obituary naming “3. Lorenz Peter i Ulborg”.' }],
      links: [BIRTH_LORENTZ_1826, WEDDING_ULFBORG_1853, census('1855 census, Nørre Klit, Sønder Nissum', 'B3785, line 145'), BIRTH_MARIE_1856, WEDDING_FJALTRING_1885]
    },
    simon_poulsen_herping: {
      findings: [{ text: 'Consensus (Claude): Remarried after Maren’s 1761 death; his second wife and widow Anna Catharina Poulsdatter was buried 17 Jul 1767 aged 44y 6m on the same Fjaltring register page.' }]
    },
    kirsten_henriksdatter: {
      findings: [{ text: 'Consensus (Claude): Lowered from [A] to [B] because the lower corner of the 1722 Ulfborg baptism scan is torn away, leaving only “...ch i Ugelkier Datter Døbt”.' }]
    },
    maren_christensdatter_pilgaard: {
      findings: [{ text: 'Consensus (Claude): Her 26 Aug 1714 Sønder Nissum marriage securely names her “Maren Christensdatter Piilgaard” [A]; the faded child’s name on the 7 May 1690 baptism may read “Margrete” (a sister).' }]
    },
    jens_pedersen_nerup: {
      set: { birthYear: 1806, birthDisplay: 'late 1806' },
      findings: [
        { text: 'His birth entry in Engbjerg is from 1806. The day is the 28th, but the month is smudged. It names his father, Peder Nerup, and his mother only as Anne.' },
        { text: 'The 1834 census lists him, 28, as the son of Peder Jensen and Ane Jensdatter. His brother Mads was a surety at his wedding on 13 April 1846.' }
      ],
      links: [
        BIRTH_JENS_1806,
        scan('Confirmation of Jens, Engbjerg 1821, no. 3', 386030, 74129302),
        CENSUS_1834_NEIRUP,
        WEDDING_VANDBORG_1846,
        census('1870 census, Guldberg, Vandborg', 'D4236, line 414')
      ]
    },
    ane_marie_simonsdatter: {
      findings: [{ text: 'Three censuses, from 1834 to 1845, list her as the daughter of Simon Pedersen and Ane Kirstine Hansdatter at Muusholm. Simon was a surety at her wedding on 13 April 1846.' }],
      links: [WEDDING_VANDBORG_1846, CENSUS_1834_MUUSHOLM, census('1870 census, Guldberg, Vandborg', 'D4236, line 414')]
    },
    mariane_ulfkjaer: {
      findings: [{ text: 'Her birth entry names her parents, Christen Ulfkjær and Kirstine Laursdatter, and the 1834 census lists her with them, aged 15.' }],
      links: [BIRTH_MARIANE_1819, CENSUS_1834_ULFKJAER, WEDDING_ULFBORG_1853]
    },
    peder_jensen_engbjerg: {
      findings: [{ text: 'In 1801 he was 32, unmarried, a farmer and mounted soldier at Neyrup. His maid was Anne Jensdatter, 31, probably his later wife.' }],
      links: [CENSUS_1801_NEIRUP, CENSUS_1834_NEIRUP, BIRTH_JENS_1806]
    },
    ane_jensdatter_vemb: {
      findings: [{ text: 'In 1801 an Anne Jensdatter, 31, was the maid at Peder Jensen’s farm. She is probably the same person as his later wife.' }],
      links: [CENSUS_1801_NEIRUP, CENSUS_1834_NEIRUP]
    },
    simon_pedersen_torring: {
      set: { edgeGrade: 'B' },
      findings: [{ text: 'His parents are probable, not proven. He is the only Simon Pedersen of the right age in the transcribed 1787 census for Tørring: aged 2, with Peder Veye and Anne Marie Simonsdatter at Kallesøgaard. We have found no later record that names his parents.', differs: true }],
      links: [CENSUS_1787_KALLESOE, CENSUS_1834_MUUSHOLM, WEDDING_VANDBORG_1846]
    },
    ane_kirstine_hansdatter: { links: [CENSUS_1834_MUUSHOLM] },
    andreas_christian_petersen: { links: [BIRTH_LORENTZ_1826] },
    anna_catharina_klingenberg: { links: [BIRTH_LORENTZ_1826] },
    christen_larsen_ulfkjaer: {
      findings: [{ text: 'In 1840 a Christen Larsen, 56, very likely the same man, was a widower and watchmaker in Lystlund, with his daughter Kirsten.' }],
      links: [CENSUS_1834_ULFKJAER, census('1840 census, Lystlund', 'C8264, line 665'), BIRTH_MARIANE_1819]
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
