/**
 * Additions from our own research, kept apart from the original dataset.
 *
 * family-data.js holds the original tree and is not edited. This file runs right after it and
 * adds people, exact dates, notes ("findings") and links to the records. Remove its <script> tag
 * in index.html to see the original tree on its own.
 *
 * PEOPLE    new people, same schema as family-data.js, plus:
 *             birthYearEstimated  birthYear only places the person on the timeline
 * UPDATES   per person id:
 *             set       replaces an empty or approximate value ("ca. 1915" -> "2 Nov 1914")
 *             findings  [{ text, differs? }]  differs: our record disagrees with the original value,
 *                       which is left as it was
 *             links     [{ label, url, note? }]
 *
 * Details, grades and open questions: research/family-facts.md
 */
(() => {
  const data = window.FAMILY_DATA;

  // Rigsarkivet's viewer opens on the exact page with this address.
  const scan = (label, bsid, image) => ({
    label,
    url: `https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=${bsid}#${bsid},${image}`
  });
  // Transcribed censuses have no page of their own; the code finds the entry in the search form.
  const census = (label, code) => ({
    label,
    url: 'https://ddd.dda.dk/soeg_person.asp',
    note: `Transcription. Search for ${code}.`
  });
  const web = (label, url, note) => ({ label, url, note });

  // ---------------------------------------------------------------------------
  // Records used for more than one person
  // ---------------------------------------------------------------------------
  const BOOK_HAMMELEV = (pages) => web('Gamle slægter i Hammelev', 'https://slaegtsbibliotek.dk/2025/944254.pdf', `Printed book, PDF pages ${pages}`);
  const BOOK_LADEGAARD = (pages) => web('Gamle slægter i Ladegaard', 'https://slaegtsbibliotek.dk/2023/929717.pdf', `Printed book, PDF pages ${pages}`);
  const CENSUS_1940_AAGADE = scan('1940 census, Ågade 3, Kolding', 245479, 46750478);
  const CENSUS_1940_BORGERGADE = scan('1940 census, Borgergade 10, Kolding', 245269, 46736852);
  const BIRTH_LAURIDS_1880 = scan('Birth of Laurids, Hammelev 1880, no. 4', 201603, 38207590);
  const BIRTH_JENSINE_1889 = scan('Birth of Jensine Marie, Dybe 1889, no. 8', 386201, 74132000);
  const WEDDING_OESE_1914 = scan('Wedding of Laurids and Jensine Marie, Øse 1914, no. 8', 173965, 29267156);
  const WEDDING_FJALTRING_1885 = scan('Wedding of Christen and Marie Kirstine, Fjaltring 1885, no. 3', 386298, 74133250);
  const BIRTH_MARIE_1856 = scan('Birth of Marie Kirstine, Sønder Nissum 1856, no. 15', 387529, 74160895);
  const BIRTH_JENS_1826 = scan('Birth of Jens, Læborg 1826, no. 9', 401353, 74517654);
  const BIRTH_JOHANNE_1829 = scan('Birth of Johanne, Veerst 1829, no. 1', 401556, 74521452);
  const BIRTH_MAREN_1864 = scan('Birth of Maren, Egtved 1864, no. 24', 386711, 74142350);
  const BIRTH_POUL_1917 = scan('Birth of Poul Andreas, Kolding Skt. Nikolaj 1917, no. 151', 165667, 27829922);
  const WEDDING_BRAMDRUP_1916 = scan('Wedding, Bramdrup 1916, no. 5', 160456, 26968188);
  const BIRTH_CARL_1891 = scan('Birth of Carl Gustav, Åstrup 1891, no. 13', 203021, 38502436);
  const WEDDING_AASTRUP_1891 = scan('Wedding of Poul and Mathilde, Åstrup 1891, no. 4', 203021, 38502538);
  const BIRTH_POUL_1866 = scan('Birth of Poul, Kølstrup 1866, no. 1', 449087, 80675007);
  const BIRTH_METTE_1839 = scan('Birth of Mette Cathrine, Kølstrup 1839, no. 1', 449084, 80674892);
  const WEDDING_LARS_1838 = scan('Wedding of Lars and Kirstine, Kølstrup 1838, no. 5', 449082, 80674840);
  const BAPTISM_KIRSTINE_1808 = scan('Baptism of Kirstine, Kølstrup 1808', 539219, 84788153);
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
  // New places and people
  // ---------------------------------------------------------------------------
  Object.assign(data.places, {
    styding: { name: 'Styding', region: 'Haderslev Amt', country: 'Denmark', lon: 9.344, lat: 55.213 }
  });

  const FROM_BOOKS = 'This generation comes from printed local history books that quote the Hammelev church registers. We have not read the register entries ourselves.';

  const PEOPLE = [
    // Hørlyk line, two generations above Niels Hansen
    { id: 'hans_thamesen', name: 'Hans Thamesen', shortName: 'Hans Thamesen', sex: 'M', gen: 8, ancestor: true, branch: 'horlyk', birthYear: 1693, birthDisplay: 'ca. 1693', deathYear: 1764, deathDisplay: '1764', placeId: 'hammelev', grade: 'C', role: 'Ladegaard, Hammelev', fatherId: 'thomas_nielsen_horlyk', motherId: 'sara_styding', notes: `Lived at Ladegaard. Father of the juror Niels Hansen. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF page 94', links: [BOOK_LADEGAARD('93–94')] },
    { id: 'ingeborg_jorgensdatter', name: 'Ingeborg Jørgensdatter', shortName: 'Ingeborg Jørgensd.', sex: 'F', gen: 8, ancestor: true, branch: 'horlyk', birthYear: 1700, birthYearEstimated: true, birthDisplay: '', placeId: 'hammelev', grade: 'C', role: 'Ladegaard, Hammelev', fatherId: null, motherId: null, notes: `Wife of Hans Thamesen. The book calls her Ingeborg on one page and Bodil on the page before. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF pages 93–94', links: [BOOK_LADEGAARD('93–94')] },
    { id: 'thomas_nielsen_horlyk', name: 'Thomas Nielsen Hørlyk', shortName: 'Thomas N. Hørlyk', sex: 'M', gen: 9, ancestor: true, branch: 'horlyk', birthYear: 1660, birthYearEstimated: true, birthDisplay: '', placeId: 'styding', grade: 'C', role: 'Styding', fatherId: null, motherId: null, notes: `The earliest known person on this line, and already called Hørlyk. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF page 94', links: [BOOK_LADEGAARD('93–94')] },
    { id: 'sara_styding', name: 'Sara', shortName: 'Sara', sex: 'F', gen: 9, ancestor: true, branch: 'horlyk', birthYear: 1665, birthYearEstimated: true, birthDisplay: '', placeId: 'styding', grade: 'C', role: 'Styding', fatherId: null, motherId: null, notes: `Wife of Thomas Nielsen Hørlyk. Her family name is not given. ${FROM_BOOKS}`, source: 'Gamle slægter i Ladegaard, PDF page 94', links: [BOOK_LADEGAARD('93–94')] },

    // Brothers and sisters the original tree does not have
    { id: 'julius_horlyk_1892', name: 'Julius Hørlyk', shortName: 'Julius', sex: 'M', gen: 3, ancestor: false, branch: 'horlyk', birthYear: 1892, birthDisplay: '1892', placeId: 'hammelev', grade: 'C', role: 'Laurids Hørlyk’s brother', fatherId: 'laurits_horlyk_1853', motherId: 'maren_iversen_1854', notes: 'Named in the book among the children of Laurits Hørlyk and Maren Iversen. Kolding directories from the 1920s list a joiner called Julius Hørlyck, who may be the same man.', source: 'Gamle slægter i Ladegaard, PDF page 271', links: [BOOK_LADEGAARD('270–271')] },
    { id: 'christian_schjonnemann_1893', name: 'Christian Schjønnemann', shortName: 'Christian', sex: 'M', gen: 3, ancestor: false, branch: 'schjonnemann', birthYear: 1893, birthDisplay: '19 Jul 1893', placeId: 'ostarup', grade: 'B', role: 'Anna Johanne’s brother', fatherId: 'andreas_peter_schonemann', motherId: 'maren_jensen_1864', notes: 'At home with his parents and Anna Johanne in 1901. The merchant Kristian Schönnemann of Vonsild, godfather to Poul Andreas Larsen in 1917, may be the same man.', source: 'Transcribed 1901 census', links: [CENSUS_1901, BIRTH_POUL_1917] },
    { id: 'peder_schjonnemann_1864', name: 'Peder Schjønnemann', shortName: 'Peder', sex: 'M', gen: 4, ancestor: false, branch: 'schjonnemann', birthYear: 1864, birthDisplay: 'ca. 1864', placeId: 'ostarup', grade: 'B', role: 'Andreas Peter’s brother', fatherId: 'niels_christian_schonemann', motherId: 'karen_marie_nielsen_1834', notes: 'Aged 6 and at home in Ågård in 1870.', source: 'Transcribed 1870 census', links: [CENSUS_1870_AAGAARD] },
    { id: 'bine_marie_schjonnemann_1869', name: 'Bine Marie Schjønnemann', shortName: 'Bine Marie', sex: 'F', gen: 4, ancestor: false, branch: 'schjonnemann', birthYear: 1869, birthDisplay: 'ca. 1869', placeId: 'ostarup', grade: 'B', role: 'Andreas Peter’s sister', fatherId: 'niels_christian_schonemann', motherId: 'karen_marie_nielsen_1834', notes: 'Aged 1 and at home in Ågård in 1870. Anna Johanne’s godmother in 1891 has the same name.', source: 'Transcribed 1870 census; 1890 Egtved birth of Anna Johanne', links: [CENSUS_1870_AAGAARD, BIRTH_ANNA_1890] },
    { id: 'niels_hindsesen_1780', name: 'Niels (son of Hindse Larsen)', shortName: 'Niels', sex: 'M', gen: 7, ancestor: false, branch: 'larsen', birthYear: 1780, birthDisplay: 'ca. 1780', placeId: 'kolstrup', grade: 'B', role: 'Karen Hintzesdatter’s brother', fatherId: 'hindse_larsen', motherId: 'sidsel_hansdatter', notes: 'Aged 7 and at home in Ladby in 1787.', source: 'Transcribed 1787 census', links: [CENSUS_1787_LADBY] },
    { id: 'magrethe_hindsdatter_1784', name: 'Magrethe (daughter of Hindse Larsen)', shortName: 'Magrethe', sex: 'F', gen: 7, ancestor: false, branch: 'larsen', birthYear: 1784, birthDisplay: 'ca. 1784', placeId: 'kolstrup', grade: 'B', role: 'Karen Hintzesdatter’s sister', fatherId: 'hindse_larsen', motherId: 'sidsel_hansdatter', notes: 'Aged 3 and at home in Ladby in 1787.', source: 'Transcribed 1787 census', links: [CENSUS_1787_LADBY] }
  ];

  // ---------------------------------------------------------------------------
  // What our research adds to people already in the tree
  // ---------------------------------------------------------------------------
  const UPDATES = {
    sisters_lis_jytte: {
      findings: [
        { text: 'Lis is listed as Lis Hørlyck Larsen in the Kolding directories for 1959–60 and 1963–64, the later one as a dental technician.' },
        { text: 'Lis’s birth entry gives her parents’ wedding as 14 Dec 1941 in Immanuelskirken, Kolding.' }
      ],
      links: [
        web('Death notice for Lis, 2020', 'https://afdoede.dk/minde/200413/lis-hoerlyk-petersen'),
        web('Kolding directory, 1959–60', 'https://slaegtsbibliotek.dk/2023/938232.pdf'),
        web('Kolding directory, 1963–64', 'https://slaegtsbibliotek.dk/2024/941522.pdf')
      ]
    },
    poul_larsen: {
      findings: [
        { text: 'The 1943 directory lists him at Kærmindevej 21, Kolding.' },
        { text: 'The family book dates the kiosk’s opening to 6 Dec 1955 on one page and to 1959 on another. A directory already lists it in 1958, so 1959 is too late.' }
      ],
      links: [BIRTH_POUL_1917, CENSUS_1940_BORGERGADE, web('Kolding directory, 1943', 'https://slaegtsbibliotek.dk/2023/938283.pdf')]
    },
    karen_horlyk: { links: [CENSUS_1940_AAGADE] },

    laurits_larsen_1923: { set: { birthDisplay: '30 May 1923' }, links: [CENSUS_1940_BORGERGADE] },
    helga_larsen_1926: { set: { birthDisplay: '3 Apr 1926' }, links: [CENSUS_1940_BORGERGADE] },
    lydia_larsen_1929: { set: { birthDisplay: '23 May 1929' }, links: [CENSUS_1940_BORGERGADE] },
    erna_horlyk: { set: { birthYear: 1914, birthDisplay: '2 Nov 1914' }, findings: [{ text: 'The 1940 census gives her exact birth date. The tree had about 1915.' }], links: [CENSUS_1940_AAGADE] },
    aage_horlyk: { findings: [{ text: 'The 1921 census gives 10 January. The year looks like 1917 but has been corrected.' }] },
    elna_horlyk: { set: { birthYear: 1923, birthDisplay: '27 Sep 1923' }, findings: [{ text: 'The 1940 census gives her exact birth date. The tree had about 1921, so she was younger than Ejgil.' }], links: [CENSUS_1940_AAGADE] },
    ejgil_horlyk: { set: { birthYear: 1921, birthDisplay: '20 Oct 1921' }, findings: [{ text: 'The 1940 census gives his exact birth date. The tree had about 1924, so he was older than Elna.' }], links: [CENSUS_1940_AAGADE] },
    bent_horlyk: { findings: [{ differs: true, text: 'The 1940 census says 27 Aug 1931. The tree’s date, 8 Jul 1931, cites his birth entry, which we have not read.' }], links: [CENSUS_1940_AAGADE] },

    carl_gustav_larsen: {
      findings: [
        { text: 'Baptised on 24 Oct 1891, the day his parents married. He was a coachman in 1917 and later a labourer.' },
        { differs: true, text: 'The 1940 census says he married Anne Marie on 9 Sep 1921. The tree says 2 Sep.' }
      ],
      links: [BIRTH_CARL_1891, WEDDING_BRAMDRUP_1916, CENSUS_1940_BORGERGADE]
    },
    anne_marie_fredslund: { findings: [{ differs: true, text: 'The 1940 census says she was born on 15 May 1895 and married on 9 Sep 1921. The tree says 15 Oct 1895 and 2 Sep 1921.' }], links: [CENSUS_1940_BORGERGADE] },
    anna_johanne_schjonnemann: {
      findings: [
        { text: 'Baptised on 1 Feb 1891. She and Carl Gustav both worked at Hvidsminde when they married.' },
        { text: 'In 1901 she lived in Brakker, Øster Starup, with her parents and her brother Christian.' }
      ],
      links: [BIRTH_ANNA_1890, WEDDING_BRAMDRUP_1916, BIRTH_POUL_1917, CENSUS_1901]
    },
    laurids_horlyk_1880: { findings: [{ text: 'Baptised on 26 Mar 1880. The birth date in that entry matches the 1940 census exactly, which proves the link to the Hørlyk family of Jernhyt.' }, { text: 'We have read his wedding entry in Øse. It names his parents as Laurids Hørlyk and Maren Iversen of Jernhyt. He was then a journeyman mason in Kolding.' }], links: [BIRTH_LAURIDS_1880, WEDDING_OESE_1914, CENSUS_1940_AAGADE] },
    augusta_horlyk: { findings: [{ differs: true, text: 'The 1921 census gives 16 January and a corrected year that looks like 1888, and the book on Ladegaard says 1889. The tree says about 1884.' }], links: [BOOK_LADEGAARD('270–271')] },
    jensine_marie_jensen: { findings: [{ text: 'Baptised at home on 23 Jun 1889 and in church on 18 Aug 1889. Her parents lived at Flansmosehus in Dybe.' }, { text: 'We have read her wedding entry in Øse. It names the same parents, who had moved to Øse Mark by 1914.' }], links: [BIRTH_JENSINE_1889, WEDDING_OESE_1914, CENSUS_1940_AAGADE] },

    // Larsen
    paul_larsen_1866: { findings: [{ text: 'His mother was unmarried. The register names the farmhand Jens Nielsen as the father.' }, { text: 'The 1921 census for Ødis also lists a daughter, Anna Larsen, born on 19 Sep 1898. The year is hard to read.' }], links: [BIRTH_POUL_1866, WEDDING_AASTRUP_1891, scan('1940 census, Borgergade 10, Kolding (Poul’s page)', 245269, 46736854)] },
    mathilde_gustavsdatter: { findings: [{ text: 'Her parents are named in Danish records only. The Swedish registers have not been checked.' }], links: [WEDDING_AASTRUP_1891, BIRTH_CARL_1891] },
    olof_gustaf_petersson: { links: [WEDDING_AASTRUP_1891, BIRTH_CARL_1891] },
    maja_kajsa_svensdotter: { links: [WEDDING_AASTRUP_1891, BIRTH_CARL_1891] },
    jens_nielsen_1866: { findings: [{ text: 'A farmhand whose whereabouts were unknown when Poul was born. He and Mette Cathrine were not married.' }], links: [BIRTH_POUL_1866, WEDDING_AASTRUP_1891] },
    mette_cathrine_larsen: { findings: [{ text: 'Baptised on 28 Mar 1839. She is at home with her parents in the later Ladby censuses.' }], links: [BIRTH_METTE_1839, BIRTH_POUL_1866, ...LADBY_LATER] },
    lars_povelsen_1807: {
      findings: [
        { differs: true, text: 'Kølstrup had two boys with this name. We think the right one was baptised on 20 Nov 1808, son of Povel Hansen and Maria Larsdatter. His wedding entries make him 21 in 1829, about 25 in March 1834 and 30 in 1838, born in Kølstrup. The boy in this tree was born in January 1807 in Hunslev, a year too early. We found no burial of the 1808 boy as a child between late 1808 and November 1822. This is still not proven, because no later record names his parents.' },
        { differs: true, text: 'The Lars Poulsen who died on 23 Apr 1885 was a retired farmer in Kertinge, aged 75, and looks like someone else.' },
        { text: 'He was a smallholder and tailor in Ladby. Kirstine was his fourth wife. He had married before in 1829, March 1834 and December 1836.' },
        { text: 'If the 1808 boy is right, he had a sister Mette Cathrine, baptised in 1809, and a brother Rasmus, baptised in 1814. Their father, Povel Hansen, died on Kølstrup Mark on 26 Mar 1814, aged 40.' }
      ],
      links: [
        WEDDING_LARS_1838,
        scan('First wedding, Kølstrup 1829', 449070, 80673862),
        scan('Second wedding, Kølstrup, March 1834', 449070, 80673866),
        scan('Third wedding, Kølstrup, December 1836', 449070, 80673869),
        scan('Baptism of the 1808 Lars, Kølstrup', 539219, 84788154),
        scan('Confirmation of the 1807 Lars, Kølstrup 1821', 449060, 80673650),
        scan('Kølstrup burials from 1809', 539219, 84788194),
        scan('Death of Povel Hansen, Kølstrup 1814, no. 9', 449062, 80673663),
        web('Kølstrup births, 1814–1823', 'https://www.virgo-fyn.dk/index.php/kirkeboger-odense-amt/bjerge-herred/336-kolstrup-1814-1823-fodte', 'Transcription'),
        ...LADBY_LATER
      ]
    },
    povel_larsen_1773: { findings: [{ differs: true, text: 'He may belong to another family. We think Lars Poulsen’s father was Povel Hansen. See Lars for the reasons.' }], links: [scan('Confirmation of his son Lars, Kølstrup 1821', 449060, 80673650)] },
    anne_sorensdatter_1777: { findings: [{ differs: true, text: 'She may belong to another family. We think Lars Poulsen’s mother was Maria Larsdatter. See Lars for the reasons.' }], links: [scan('Confirmation of her son Lars, Kølstrup 1821', 449060, 80673650)] },
    kirstine_hansdatter_1808: {
      set: { birthDisplay: 'bapt. 18 Apr 1808', deathDisplay: '11 Feb 1884' },
      findings: [{ text: 'Born in Kertinge. Her baptism and her confirmation give the same date and parents. She was Lars’s housekeeper before they married, and she died in Ladby aged 75.' }],
      links: [BAPTISM_KIRSTINE_1808, CONFIRMATION_KIRSTINE_1822, WEDDING_LARS_1838, scan('Death, Kølstrup 1884', 449093, 80675206)]
    },
    hans_hansen_kolstrup: { findings: [{ text: 'Smallholder in Kertinge when Kirstine was baptised in 1808.' }], links: [BAPTISM_KIRSTINE_1808, CONFIRMATION_KIRSTINE_1822] },
    karen_hintzesdatter: { findings: [{ text: 'Aged 10 in Ladby in 1787, with her parents, her brother Niels and her sister Magrethe.' }], links: [BAPTISM_KIRSTINE_1808, CONFIRMATION_KIRSTINE_1822, CENSUS_1787_LADBY] },
    hindse_larsen: { set: { deathDisplay: '23 Nov 1821' }, findings: [{ text: 'Died aged 75, a retired smallholder at Kildehuse.' }], links: [scan('Death, Kølstrup 1821, no. 9', 449062, 80673666), CENSUS_1787_LADBY] },
    sidsel_hansdatter: { links: [CENSUS_1787_LADBY] },

    // Schjønnemann
    andreas_peter_schonemann: { findings: [{ text: 'Born in Ågård. A lodger at Bølling Mark in 1890, in Brakker in 1901, and a smallholder in Vonsild in 1916.' }], links: [BIRTH_ANNA_1890, WEDDING_BRAMDRUP_1916, CENSUS_1870_AAGAARD, CENSUS_1901] },
    maren_jensen_1864: { findings: [{ text: 'Baptised on 23 Oct 1864. Her birth entry names her parents as the smallholder Jens Pedersen and Hanne Jensen of Vollund, Egtved.' }], links: [BIRTH_MAREN_1864, BIRTH_ANNA_1890, WEDDING_BRAMDRUP_1916, CENSUS_1901] },
    jens_pedersen_1826: { findings: [{ text: 'Smallholder at Vollund, Egtved, when Maren was born in 1864.' }, { text: 'The Læborg birth entry names his parents as the farmer Peder Christensen and Elisabeth Hansdatter of Stagelund. His birthplace and age in the 1860 and 1870 censuses fit, but no later record names his parents. We grade the link as likely (B).' }], links: [BIRTH_JENS_1826, BIRTH_MAREN_1864] },
    johanne_jensdatter_1829: { findings: [{ text: 'Maren’s birth entry calls her Hanne Jensen. The 1860 census calls her Johanne Jensen, born in Veerst.' }, { text: 'The Veerst birth entry names her parents as the smith Jens Iversen and Malene Andersdatter. No later record names them, so we grade the link as likely (B).' }], links: [BIRTH_JOHANNE_1829, BIRTH_MAREN_1864] },
    niels_christian_schonemann: { findings: [{ text: 'A day labourer in Ågård in 1870.' }], links: [CENSUS_1870_AAGAARD, ...JORDRUP_LATER] },
    karen_marie_nielsen_1834: { findings: [{ text: 'The 1870 census also lists a stepson, Niels Nielsen Venborg, aged 10.' }], links: [CENSUS_1870_AAGAARD] },
    peder_lauritzen_skionnemand: { findings: [{ text: 'Baptised the day after he was born. In 1834 he and Barbara lived with her parents in Jordrup.' }], links: [BIRTH_PEDER_1811, CENSUS_1834_JORDRUP, ...JORDRUP_LATER] },
    barbara_andersdatter: { links: [CENSUS_1834_JORDRUP, ...JORDRUP_LATER] },
    anders_jocumsen: {
      findings: [
        { text: 'Confirmed on 23 Apr 1797 as the son of Jochum Andersen of Lejrskov. He was still alive in 1850.' },
        { text: 'He married Karen Pedersdatter on 18 Dec 1802, when both were servants in Højrup. The 1834 census calls his wife Maren, so one source has the name wrong or Maren was a later wife.' }
      ],
      links: [LEJRSKOV_CONFIRMATIONS, LEJRSKOV_WEDDINGS, CENSUS_1834_JORDRUP]
    },
    maren_pedersdatter_1770: { links: [CENSUS_1834_JORDRUP, LEJRSKOV_WEDDINGS] },
    juchum_andersen: { findings: [{ text: 'A widower called Jochum Andersen, of Uhre, married Maren Madsdatter on 29 Jun 1790. He is probably the same man.' }], links: [LEJRSKOV_WEDDINGS, LEJRSKOV_CONFIRMATIONS] },
    lauritz_jensen_skionnemand: { findings: [{ text: 'Baptised on 22 Jul 1773 with Jesper Lauritzen as godfather. The father’s name in the entry looks like “Anders Jensen” with a correction mark, but other researchers read it as Jens Andersen. The 1772 wedding settles it: Jens Andresen of Skartved married Anna Sophia, daughter of Lauritz Jespersen in Tved, nine months earlier.' }], links: [BIRTH_LAURITZ_1773, WEDDING_DALBY_1802, BIRTH_PEDER_1811, DALBY_FORUM] },
    mette_hansdatter_hartwig: { findings: [{ text: 'Her wedding entry names her parents as the parish bailiff Hans Hansen and Catharina Clausdatter of Tved.' }], links: [WEDDING_DALBY_1802, BIRTH_PEDER_1811] },
    hans_hansen_1755: { findings: [{ text: 'Parish bailiff in Tved, Dalby, when his daughter Mette married in 1802.' }], links: [WEDDING_DALBY_1802] },
    catharina_hartvig_1759: { findings: [{ differs: true, text: 'We read her father’s name in the 1759 baptism as Claus Hansen, not Claus Hartvig.' }], links: [WEDDING_DALBY_1802] },
    jens_andreassen_1744: { findings: [{ text: 'His wedding entry in Dalby, 30 Oct 1772, says he came from Skartved and was the son of the smallholder Andreas Jensen. That supports the link to the boy baptised in Sønder Bjert in 1744.' }], links: [BIRTH_LAURITZ_1773, DALBY_FORUM] },
    sophia_dorothea_1745: { findings: [{ text: 'Family researchers give her birth date as 25 Apr 1745.' }], links: [BIRTH_LAURITZ_1773, DALBY_FORUM] },
    lauritz_jespersen: { findings: [{ text: 'Family researchers date his wedding to Karen Hansdatter to 14 Jan 1745, in Vonsild.' }], links: [DALBY_FORUM] },
    karen_hansdatter_almind: { findings: [{ text: 'Family researchers date her wedding to Lauritz Jespersen to 14 Jan 1745, in Vonsild.' }], links: [DALBY_FORUM] },

    // Hørlyk
    laurits_horlyk_1853: { findings: [{ text: 'Farmer at Hørlyksminde, Over Jernhyt. Kolding directories list his widow Maren in 1922–24, so he had died by then.' }], links: [BIRTH_LAURIDS_1880, BOOK_LADEGAARD('270–271')] },
    maren_iversen_1854: { findings: [{ text: 'A widow at Stejlbjergvej 11, Kolding, in the 1922–24 directories.' }], links: [BIRTH_LAURIDS_1880, BOOK_LADEGAARD('198, 270–271')] },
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
    nis_nissen_brorsbol: { findings: [{ differs: true, text: 'The book on Hammelev says Nis Nissen lived from 8 Mar 1766 to 21 Dec 1816. The man in this tree was baptised in 1751 and would have been 62 when Trine Kirstine was born, so he may be someone else. That would also change his parents.' }], links: [BOOK_HAMMELEV('176–178')] },
    lucia_maria_ravn: { links: [BOOK_HAMMELEV('176–178')] },
    niels_sorensen_ravn: { links: [BOOK_HAMMELEV('176–178')] },
    soren_nielsen_ravn: { findings: [{ differs: true, text: 'His 1715 baptism names only his father, Niels Sørensen in Lunding. Doret, Niels’s wife in Lunding, appears to have been buried on 15 Apr 1708, so his mother was probably a later wife whose name we do not know.' }], links: [BOOK_HAMMELEV('176–178')] },
    niels_hansen_hammelev: {
      set: { fatherId: 'hans_thamesen', motherId: 'ingeborg_jorgensdatter', birthYear: 1731, birthDisplay: '1731', deathYear: 1805, deathDisplay: '13 May 1805' },
      findings: [{ text: 'Married Cathrine Marie Christiansdatter on 6 Oct 1758. His dates and his parents come from printed books, not from the registers themselves.' }],
      links: [BOOK_HAMMELEV('194–195'), BOOK_LADEGAARD('93–94')]
    },
    cathrine_marie_christensdatter: {
      set: { birthYear: 1737, birthDisplay: 'ca. 1737', deathYear: 1816, deathDisplay: '1816' },
      findings: [{ text: 'Died aged 79, according to the printed book.' }],
      links: [BOOK_HAMMELEV('194–195')]
    },

    // Read in the scans in this repo, 26 Dec 2026
    dorothea_jorgensdatter: { findings: [{ differs: true, text: 'The 1708 burials in Sønder Starup list Niels Sørensen’s daughter Anne on 25 Mar and “Doret Nilses i Lunding” on 15 Apr. This is most likely her, ten months after the wedding. If so, she cannot be the mother of Søren, baptised in 1715, and the death year 1758 belongs to someone else.' }] },
    niels_sorensen_lunding: { findings: [{ text: 'A daughter, Anne, was baptised in March 1708 and buried on 25 Mar 1708.' }, { differs: true, text: 'His wife Doret appears to have been buried on 15 Apr 1708, so he probably married again before Søren was born in 1715.' }] },
    friedrich_scholer: { findings: [{ text: 'Possible son: the smith Nicolay Friderichsen of Flovt, who died on 29 Jan 1771 aged 53 years and 8 months. He was born in Vandling to Friderich Johansen and Bold. If this is the same couple, Friedrich’s father was called Johan.' }] },
    hans_nissen_fallesen: { findings: [{ text: 'His 1771 burial entry names three sons: Lauritz, who lived on the farm in Råd, Nis and Fall.' }] },
    lauritz_hansen_fallsen: { findings: [{ text: 'His 1720 baptism does not name his mother. His father’s 1771 burial entry confirms a son Lauritz on the farm in Råd.' }] },
    andreas_jensen_sbjert: { findings: [{ differs: true, text: 'We read the wedding date as 6 Aug 1744, not 6 Jul. The permit in the same entry is dated 31 Jul 1744.' }] },
    mette_jensdatter_sbjert: { findings: [{ differs: true, text: 'We read the wedding date as 6 Aug 1744, not 6 Jul. The permit in the same entry is dated 31 Jul 1744.' }] },

    // Jensen
    maren_christensdatter_pilgaard: { findings: [{ text: 'Her wedding to Houni Eriksen in 1714 is in the scan and names her as Maren Christensdatter Pilgaard.' }, { differs: true, text: 'The child of Christen Pilgaard baptised on 7 May 1690 does not look like a Maren. The faded name looks more like Margrete, so this may be a sister.' }] },
    christen_christensen_pilgaard: { findings: [{ differs: true, text: 'The 1690 baptism calls him only Christen Pilgaard, and the child’s name looks more like Margrete than Maren.' }] },
    kirsten_henriksdatter: { findings: [{ differs: true, text: 'The page with her 1722 baptism is torn. It shows a daughter of someone at Ugelkær, but the father’s first name is almost gone and the child’s name is missing. Her name is not proven by this page.' }] },
    mette_poulsdatter_ulfkaer: { findings: [{ text: 'The 1750 baptism says that the mother’s mother carried the child, but does not give her name.' }] },
    christen_pedersen_norgaard: { findings: [{ text: 'The 1751 betrothal calls Kirsten Nielsdatter the widow of Peder Weye, which explains their son’s name. Jens Pedersen Nørgaard signed as bondsman. The entry does not say that he was a brother. The 1752 baptism calls Christen “Kallesøe”.' }] },
    simon_poulsen_herping: { findings: [{ text: 'He married again after Maren died in 1761. His widow, Anna Catharina Poulsdatter, was buried on 17 Jul 1767, aged 44 years and 6 months, less than three weeks after him.' }, { text: 'None of the entries we read names his parents or says that he and Maren were cousins.' }] },
    anne_marie_herping: { findings: [{ text: 'Her 1757 baptism names her father but not her mother. Maren fits, because she was Simon’s wife until 1761 and a Damsgaard was godparent.' }] },
    lorentz_peter_pedersen: { findings: [{ differs: true, text: 'His 1896 death entry says he was 72. A man born on 7 May 1826 would have been 69. The entry does not name his birthplace or parents.' }], links: [BIRTH_MARIE_1856, WEDDING_FJALTRING_1885] },
    christen_guldberg_jensen: {
      findings: [{ text: 'His daughter’s 1914 wedding entry calls him the mason Kristen Jensen Guldberg of Øse Mark.' }, { differs: true, text: 'No record we have read names the mason’s parents. The boy born at Guldberg in December 1856 has the right name, and the mason was 28 at his wedding in October 1885, which fits. We grade his parents as likely (B), not proven.' }, { text: 'He married Marie Kirstine Pedersen in Fjaltring on 30 Oct 1885. He was then a mason in Lemvig.' }],
      links: [
        WEDDING_FJALTRING_1885,
        BIRTH_JENSINE_1889,
        WEDDING_OESE_1914,
        census('1870 census, Guldberg, Vandborg', 'D4236, line 414'),
        web('Farms in Vandborg, 1787–1834', 'http://vandborghistorie.dk/wp-content/uploads/2013/02/EjendomsOgFormueudviklingenVandborg1787_1834.pdf', 'Local study')
      ]
    },
    marie_kirstine_pedersen: { findings: [{ text: 'Her parents are proven. Her wedding entry from 1885 names her father, Lorents Peder Pedersen, and her birth entry names him and Marianne Christensen.' }, { text: 'Aged 32 and living at Flansmosehus, Dybe, when Jensine Marie was born in 1889, and at Øse Mark in 1914.' }], links: [BIRTH_MARIE_1856, WEDDING_FJALTRING_1885, BIRTH_JENSINE_1889, WEDDING_OESE_1914] },
    jens_pedersen_nerup: { links: [census('1870 census, Guldberg, Vandborg', 'D4236, line 414')] },
    ane_marie_simonsdatter: { links: [census('1870 census, Guldberg, Vandborg', 'D4236, line 414')] },
    niels_guldberg_jensen: { set: { deathYear: 1858, deathDisplay: 'Nov 1858' } }
  };

  // ---------------------------------------------------------------------------
  // Apply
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
    Object.assign(person, set);
    if (findings) person.findings = findings;
    if (links) person.links = links;
  }
})();
