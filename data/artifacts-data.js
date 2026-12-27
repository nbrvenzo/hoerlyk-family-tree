/**
 * Archival Artifacts & Curated Timeline Stories
 * Combines all 67 archived primary parish & census scans with 66 family-book and
 * archival photographs, verified transcriptions, interactive zoom callouts, and 45
 * chronological timeline stories (1400–2020) grounded strictly in verified sources.
 */
window.ARCHIVE_DATA = (() => {
  // Curated archival metadata for marquee scans (keyed by scan path)
  const CURATED_SCANS = {
    'scans/halk_1660_p7.jpg': {
      title: 'The oldest church-book wedding',
      dateDisplay: '19 Feb 1661',
      year: 1661,
      kind: 'parish',
      parish: 'Halk Sogn, Haderslev Amt',
      thumb: 'story/halk-1661.jpg',
      summary: 'The earliest primary church-register marriage verified in the family tree: frimand Simon Knudsen of Langmose and Ingeborg Hansdatter Boysen, betrothed 13 Dec 1660 and wed 19 Feb 1661 in Halk.',
      parsedText: {
        original: '1661 · Den 19. Febr. Simon Knudsen i Langmose og Ingeborg Hansdatter (trolovet 13. Dec. 1660).',
        translation: 'Married 19 February 1661 in Halk: Simon Knudsen of Langmose and Ingeborg Hansdatter, following their betrothal on 13 December 1660. Two years later, King Frederik III confirmed Simon’s freehold privileges at Langmose.'
      }
    },
    'scans/halk_1660_p13.jpg': {
      title: 'Ingeborg Simonsdatter’s baptism',
      dateDisplay: '16 Dec 1680',
      year: 1680,
      kind: 'parish',
      parish: 'Halk Sogn, Haderslev Amt',
      summary: 'Baptism of Ingeborg Simonsdatter in Halk as daughter of Simon Knudsen of Langmose — directly bridging the Hørlyk/Fallesen maternal line to the 1661 Halk marriage.'
    },
    'scans/sondernissum_1684_p13.jpg': {
      title: 'A faded baptism at Pilgård',
      dateDisplay: '7 May 1690',
      year: 1690,
      kind: 'parish',
      parish: 'Sønder Nissum Sogn, Ringkøbing Amt',
      summary: 'Baptism of a daughter of Christen Christensen of Pilgård in Sønder Nissum. The child’s given name is faded on the 1690 folio; Maren’s parentage is sealed independently by her Aug 1714 marriage.'
    },
    'scans/halk_1660_p37.jpg': {
      title: 'Marriage of Lauritz Hansen & Ingeborg',
      dateDisplay: '2 Aug 1703',
      year: 1703,
      kind: 'parish',
      parish: 'Halk Sogn, Haderslev Amt',
      summary: 'Halk church-book marriage linking farmer Lauritz Hansen of Nørballe to Ingeborg Simonsdatter of Langmose.'
    },
    'scans/sstarup_1700_p13.jpg': {
      title: 'Niels Sørensen & Doret’s wedding',
      dateDisplay: '21 Jun 1707',
      year: 1707,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'First of five consecutive Sønder Starup folios proving the identity of Dorothea (Doret) Jørgensdatter: betrothed 24 Feb and married 21 Jun 1707 to Niels Sørensen of Lunding.'
    },
    'scans/sstarup_1700_p14.jpg': {
      title: 'Blacksmith Friedrich Schøler’s wedding',
      dateDisplay: '24 Jul 1709',
      year: 1709,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Proves the maiden patronymic and Lunding village origin of Boel Nielsdatter in her marriage to Vandling blacksmith Friedrich (Johansen) Schøler.'
    },
    'scans/sstarup_1709_p15.jpg': {
      title: 'Alive as godmother in Lunding',
      dateDisplay: '6 Oct 1709',
      year: 1709,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Proves that an earlier April 1708 burial of a “Doret Nilses” was a namesake: eighteen months later, our Doeret Nilses of Lunding stood alive as godmother at Jess Pedersen’s daughter Mari’s baptism.',
      parsedText: {
        original: 'Den 19 post Trinitatis [6 Oct 1709] Filia Mari Jess Pedersens i Lunding … Doeret Nilses i Lunding Faderske.',
        translation: 'On the 19th Sunday after Trinity (6 October 1709), daughter Mari of Jess Pedersen in Lunding was baptized; Doeret Nilses in Lunding stood as godmother (Faderske).'
      },
      highlights: [
        { label: '6 Oct 1709 — Doeret Nilses i Lunding alive as godmother', x: 4, y: 58, w: 46, h: 12 }
      ]
    },
    'scans/sstarup_1714F_p20.jpg': {
      title: 'Lucia Maria Schøler’s baptism',
      dateDisplay: '1714',
      year: 1714,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Newly located primary baptism of Lucia Maria (“Filia Lucia Maria, Friderich Schullers i Wandling”), later wife of church warden Søren Nielsen Ravn.'
    },
    'scans/sondernissum_1684_p49.jpg': {
      title: 'Houni Eriksen & Maren of Pilgård',
      dateDisplay: 'Aug & 18 Nov 1714',
      year: 1714,
      kind: 'parish',
      parish: 'Sønder Nissum Sogn, Ringkøbing Amt',
      summary: 'Records both the August 1714 marriage of Houni Eriksen and Maren Christensdatter of Pilgård and their son Erik Hounisen’s baptism on 18 November 1714.'
    },
    'scans/sstarup_1700_p22.jpg': {
      title: 'Baptism of Søren Nielsen Ravn',
      dateDisplay: '23 Jun 1715',
      year: 1715,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Dom. 1 post Trinitatis (23 Jun) 1715 baptism in Lunding of future Hammelev church warden (Kirkeværge) Søren Nielsen Ravn.'
    },
    'scans/sstarup_1716D_p24.jpg': {
      title: 'Niels Sørensen’s burial & Nicolaj Schøler',
      dateDisplay: '19 Feb 1716 & 6 Jan 1717',
      year: 1716,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'A double primary breakthrough on one spread: Niels Sørensen of Lunding’s burial on 19 Feb 1716 (eight months after Søren’s baptism) and Nicolaj Schøler’s 6 Jan 1717 baptism confirming father Friedrich Johansen Schøler.'
    },
    'scans/sstarup_1717V_p25.jpg': {
      title: 'Widow Doret’s remarriage in Lunding',
      dateDisplay: '29 Jun 1717',
      year: 1717,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Sixteen months after Niels Sørensen’s death, widow “Doret Nielses i Lunding” married Knud Pedersen in Lunding — sealing her continuous life from 1707 through 1758.'
    },
    'scans/halk_1660_p46.jpg': {
      title: 'Birthe Lauritzdatter’s baptism',
      dateDisplay: '23 Oct 1720',
      year: 1720,
      kind: 'parish',
      parish: 'Halk Sogn, Haderslev Amt',
      summary: 'Halk baptism of Birthe Lauritzdatter of Nørballe (born 18 Oct 1720), granddaughter of Simon Knudsen (Ytzen) of Langmose.'
    },
    'scans/osby_1690F_p99.jpg': {
      title: 'Lauritz Hansen Fallsen’s baptism',
      dateDisplay: '18 Sep 1720',
      year: 1720,
      kind: 'parish',
      parish: 'Øsby Sogn, Haderslev Amt',
      summary: 'Baptism in Råd, Øsby of future sworn parish judge (Sandemand) Lauritz Hansen Fallsen.'
    },
    'scans/sbjert_1699V_p56.jpg': {
      title: 'A royal wedding permit in Skartved',
      dateDisplay: '6 Aug 1744',
      year: 1744,
      kind: 'parish',
      parish: 'Sønder Bjert Sogn, Vejle Amt',
      summary: 'Marriage #4 of Anders (Andreas) Jensen and Mette Jensdatter on 6 August 1744 in Sønder Bjert, under a royal dispensation permit dated 31 July 1744.'
    },
    'scans/ulfborg_1708F_p27.jpg': {
      title: 'Three generations on one Ulfborg page',
      dateDisplay: '4 Jul 1750',
      year: 1750,
      kind: 'parish',
      parish: 'Ulfborg Sogn, Ringkøbing Amt',
      summary: 'Baptism of Mette Kirstine Andersdatter in Ulfkjær, Ulfborg, noting her unnamed maternal grandmother (“Mormoderen”) at the font alongside grandfather Henrich Poulsen.'
    },
    'scans/sstarup_1758D_p72.jpg': {
      title: 'Widow Doret Knuds buried aged 81',
      dateDisplay: '18 Apr 1758',
      year: 1758,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Final link in the five-folio Sønder Starup proof: widow “Doret Knuds i Lunding” buried 18 April 1758 aged 81 (born ca. 1677).'
    },
    'scans/hejls_1739_p23.jpg': {
      title: 'Two names for one father in Hejls',
      dateDisplay: '4 Mar & 4 Jun 1759',
      year: 1759,
      kind: 'parish',
      parish: 'Hejls Sogn, Vejle Amt',
      summary: 'Catharina’s 4 Jun 1759 baptism writes her father by patronymic (“Claus Hansen og Mette Clauses”), while the facing 4 Mar 1759 burial names him “Claus Hartvig” on his eldest son Jochum’s death.'
    },
    'scans/osby_1764D_p9.jpg': {
      title: 'Ninety years in Råd',
      dateDisplay: '19 Oct 1771',
      year: 1771,
      kind: 'parish',
      parish: 'Øsby Sogn, Haderslev Amt',
      summary: 'Detailed Øsby obituary of farmer and deputeret Hans Nissen Fallesen, aged 90 years and 1 month, naming sons Lauritz (on the farm in Råd), Nis, and Fall.'
    },
    'scans/dalby_1762F_p11.jpg': {
      title: 'Lauritz Jensen’s corrected baptism',
      dateDisplay: '17 Jul 1773',
      year: 1773,
      kind: 'parish',
      parish: 'Dalby Sogn, Vejle Amt',
      summary: 'Baptized 22 Jul 1773 in Tved, Dalby (#5). The father’s name carries a struck-out “NB” correction settled by his parents’ 30 Oct 1772 Dalby wedding.'
    },
    'scans/dalby_1762V_p93.jpg': {
      title: 'Lauritz Skiønnemand & Mette Hartwig',
      dateDisplay: '29 May 1802',
      year: 1802,
      kind: 'parish',
      parish: 'Dalby Sogn, Vejle Amt',
      summary: 'Dalby marriage #2 explicitly naming bride Mette Hansdatter’s parents as parish bailiff Hans Hansen and Catharina Clausdatter of Tved.'
    },
    'scans/osby_1764D_p48.jpg': {
      title: 'Sandemand Lauritz Fallsen’s obituary',
      dateDisplay: '9 Mar 1806',
      year: 1806,
      kind: 'parish',
      parish: 'Øsby Sogn, Haderslev Amt',
      summary: 'Died aged 85 years and 5 months in Råd, Øsby; his full family obituary names daughter Kirsten and young grandson Lauritz Hørlyk in Hammelev.'
    },
    'scans/hammelev_1807V_nis.jpg': {
      title: 'Nis Nissen & Lucia Maria Ravn’s wedding',
      dateDisplay: '15 Aug 1807',
      year: 1807,
      kind: 'parish',
      parish: 'Hammelev Sogn, Haderslev Amt',
      summary: 'Copulations-Register 1807 entry #5 (folio 239) naming both sets of parents in full: deceased farm couple Nis Jørgensen & Trine Kirstine Pedersdatter of Brorsbøl, Starup Sogn, and Sandemand Niels Ravn & deceased Mette Marie Büchholt of Hammelev.',
      parsedText: {
        original: '5. | 15 Aug. | Ungkarl Nis Nissen, en Søn af afgangne Gaardfolk Nis Jørgensen og Trine Kirstine Pedersdatter af Brorsbøl, Starup Sogn, med Pigen Lucie Marie Ravn, en ægte Datter af Sandemanden Niels Ravn og afgangne Mette Marie Büchholt i Hammelef. De bleve før trolovede og paa vedkommende Steder proclamerede.',
        translation: 'Entry #5, 15 August 1807: Bachelor Nis Nissen, son of deceased farmers Nis Jørgensen and Trine Kirstine Pedersdatter of Brorsbøl, Starup parish, with maiden Lucie Marie Ravn, legitimate daughter of sworn parish judge Niels Ravn and the late Mette Marie Büchholt of Hammelev. Betrothed beforehand (18 Apr 1807, #4) and banns proclaimed in the respective parishes.'
      },
      highlights: [
        { label: '15 Aug 1807 — Wedding #5 naming both sets of parents', x: 54, y: 55, w: 35, h: 15 }
      ]
    },
    'scans/kolstrup_1808F_lars.jpg': {
      title: 'The true baptism in Ladby, Kølstrup',
      dateDisplay: '20 Nov 1808',
      year: 1808,
      kind: 'parish',
      parish: 'Kølstrup Sogn, Odense Amt',
      summary: 'Baptism of Lars Povlsen on 20 November 1808 as son of Povel Hansen and Maria Larsdatter of Ladby — settling the Funen line and overturning an earlier 1807 namesake confusion.'
    },
    'scans/dalby_1762F_p45.jpg': {
      title: 'Peder Lauritzen Skjønnemand’s baptism',
      dateDisplay: '15 Nov 1811',
      year: 1811,
      kind: 'parish',
      parish: 'Dalby Sogn, Vejle Amt',
      thumb: 'story/daab-peder-1811.jpg',
      summary: 'Dalby birth #9 (baptized 16 Nov 1811) of Peder Lauritzen Skjønnemand in Tved — the earliest register entry where the distinctive underlined family surname appears directly.'
    },
    'scans/hammelev_1816D_cathrine.jpg': {
      title: 'Cathrine Marie & the Hørlyk name',
      dateDisplay: '27 Jul 1816',
      year: 1816,
      kind: 'parish',
      parish: 'Hammelev Sogn, Haderslev Amt',
      summary: 'Hammelev Døde 1816 entry #7 (folio 309): proves Cathrine Marie’s birth in spring 1737, reveals her mother “Dorthe Sophie Christens Dr.”, names husband Niels Hansen (“Hans Thomsens og Ingeborg Hanses Søn af Ladegaard”), and lists son Christian Nielsen’s children “alle kaldet Hørlyk”.',
      parsedText: {
        original: '7 | 27 Jul. | 31 Jul. | Cathrine Marie Nielses af Hammelef var født sammesteds i Foraaret 1737 af Ægteforældrene og Gaardfolkene, Sandemanden Christian Pedersen og Dorthe Sophie Christens Dr.; blev givt den 6te October 1758 med daværende Ungkarl Niels Hansen, Hans Thomsens og Ingeborg Hanses Søn af Ladegaard … 1, Christian Nielsen er givt paa Gaarden i Hammelef med Kiersten, Lauritz Jensen Pallesens Dr. af Raar, Vedsted Sogn, har Børnene: Dorthe Maria, Niels Christian og Lauritz Jensen, alle kaldet Hørlyk.',
        translation: 'Entry #7, died 27 July, buried 31 July 1816: Cathrine Marie Nielses of Hammelev, born there in spring 1737 to married farmers Sandemand Christian Pedersen and Dorthe Sophie Christensdatter; married 6 October 1758 to Niels Hansen (son of Hans Thomsen & Ingeborg Hanses of Ladegaard, died 12 May 1805). Names son Christian Nielsen on the Hammelev farm with wife Kiersten and children Dorthe Maria, Niels Christian, and Lauritz Jensen — “all called Hørlyk”. Died aged 79 years and some months.'
      },
      highlights: [
        { label: '27 Jul 1816 — Cathrine Marie #7 (parents & Hørlyk grandchildren)', x: 55, y: 69, w: 34, h: 27 }
      ]
    },
    'scans/hammelev_1816D_nis.jpg': {
      title: 'Nis Nissen’s obituary in Hammelev',
      dateDisplay: '21 Dec 1816',
      year: 1816,
      kind: 'parish',
      parish: 'Hammelev Sogn, Haderslev Amt',
      summary: 'Hammelev Døde 1816 entry #11 (folios 310–311) plus the continuation of Cathrine Marie’s #7 obituary at top left. Proves Nis Nissen’s exact birth (8 Mar 1766, Brorsbøl), parents, 15 Aug 1807 wedding, and three children.',
      parsedText: {
        original: '11. | 21 Dec. | 29 Dec. | Nis Nissen af Hammelef var født i Brorsbøl, Starup Sogn, den 8de Marts 1766 af Ægteforældrene og Gaardfolkene Nis Jørgensen og Trine Kirstine Peders Dr., tjente i Eftertiden nogle Aar iblant fremmede, givtede sig den 15de August 1807 med daværende Pige Lucia Maria Ravn, afgangne Gaardfolkes Niels Ravns og Mette Maria Büchholts ægte Datter i Hammelef, avlede ved hende Mette Kirstine, Nis og Trine Kirstine, alle kaldet Nissen, levede i Ægteskab 9 Aar og 4 Maaneder, samt døde noget over 50¾ Aar gammel.',
        translation: 'Entry #11, died 21 December, buried 29 December 1816: Nis Nissen of Hammelev, born in Brorsbøl, Sønder Starup parish, on 8 March 1766 to farmers Nis Jørgensen and Trine Kirstine Pedersdatter. Married 15 August 1807 to Lucia Maria Ravn, legitimate daughter of the late farmers Niels Ravn and Mette Marie Büchholt of Hammelev; fathered Mette Kirstine, Nis, and Trine Kirstine (all Nissen). Lived in marriage 9 years and 4 months, dying just over 50¾ years old.'
      },
      highlights: [
        { label: '21 Dec 1816 — Nis Nissen #11 (birth 8 Mar 1766 & parents)', x: 14, y: 76, w: 37, h: 20 },
        { label: 'Folio 311 top — Wife Lucia Maria Ravn & 3 children', x: 54, y: 6, w: 34, h: 11 },
        { label: 'Folio 310 top — End of Cathrine Marie #7 (aged 79)', x: 14, y: 6, w: 37, h: 21 }
      ]
    },
    'scans/taps_1829D_catharina.jpg': {
      title: 'Kathrine Hansen’s obituary in Taps',
      dateDisplay: '17 May 1829',
      year: 1829,
      kind: 'parish',
      parish: 'Taps Sogn, Vejle Amt',
      summary: 'Taps Døde 1829 entry #5 (folio 118): explicitly bridges three generations — parents Claus Hartvig & Mette Hansdatter of Hejls, husband Hans Hansen (d. 8 May 1823), and daughter Mette Hansdatter married to Lauritz Jensen Schønemann in Tved.',
      parsedText: {
        original: '5. | 17. Mai | 23. Mai | Kathrine Hansen i Løghuse, var fød i Heils Ao 1758, sidst i November af sal. Ægteforældre forhen værende Landbolsfolk Claus Hartvig og Hustrue Mette Hansdatter. Ao 1779 indlod hun sig i Ægteskab med daværende Ungkarl Hans Hansen af Vesterby, med hvem hun levede indtil Aaret 1823 den 8 Mai da han ved Døden afgik … Hun opnaaede en Alder af 70 Aar og 6 Maaneder … 1, Mette Hansdatter, gift med Lauritz Jensen Schønemann i Tved, og ved ham Moder til 4 Børn: a, Sophie b, Hans c, Jeppe d, Peder, alle med Stammnavnet Schønemann.',
        translation: 'Entry #5, died 17 May, buried 23 May 1829: Kathrine Hansen of Løghuse, born in Hejls late November 1758 to the late smallholders Claus Hartvig and wife Mette Hansdatter. Married in 1779 to Hans Hansen of Vesterby (died 8 May 1823). Died aged 70 years and 6 months, leaving three surviving daughters including Mette Hansdatter, married to Lauritz Jensen Schønemann in Tved with four children (Sophie, Hans, Jeppe, and Peder Schønemann).'
      },
      highlights: [
        { label: '17 May 1829 — Kathrine Hansen #5 (Hartvig → Schønemann bridge)', x: 17, y: 31, w: 33, h: 55 }
      ]
    },
    'scans/vandborg_1856_christen.jpg': {
      title: 'Twins at Guldberg farm',
      dateDisplay: '15 Dec 1856',
      year: 1856,
      kind: 'parish',
      parish: 'Vandborg Sogn, Ringkøbing Amt',
      thumb: 'story/tvillinger-1856.jpg',
      summary: 'Vandborg birth entries #7 and #8 marked “Tvillinger” in the margin: twin brothers Christen and Niels born at Guldberg farm to Jens Pedersen Nerup and Ane Marie Simonsdatter, with a margin note recording Niels’s death in Nov 1858.'
    },
    'scans/burkal_1863D_p15.jpg': {
      title: '“3. Lorenz Peter i Ulborg”',
      dateDisplay: '3 May 1868',
      year: 1868,
      kind: 'parish',
      parish: 'Burkal Sogn, Tønder Amt',
      summary: 'Anna Catharina Klingenberg’s 1868 Burkal obituary explicitly names her surviving son “3. Lorenz Peter i Ulborg”, linking West Jutland carpenter Lorentz Peter Pedersen directly back to Jyndevad near the German border.'
    },
    'scans/aastrup_1871V_p151.jpg': {
      title: 'The coachman and the Swedish certificate',
      dateDisplay: '24 Oct 1891',
      year: 1891,
      kind: 'parish',
      parish: 'Åstrup Sogn, Haderslev Amt',
      thumb: 'story/vielse-1891.jpg',
      summary: 'Marriage #4 of Funen-born coachman Poul Larsen and Swedish-born Mathilde Gustavsdotter in Åstrup Kirke — noting the parish certificate sent from Kräcklinge, Örebro län, on the same day their son Carl Gustav was baptized.'
    },
    'scans/kolstrup_1895D_lars.jpg': {
      title: 'Lars Povlsen’s death proving 20 Nov 1808',
      dateDisplay: '21 Apr 1895',
      year: 1895,
      kind: 'parish',
      parish: 'Kølstrup Sogn, Odense Amt',
      summary: 'Post-1892 Kølstrup death entry #3 (folio 272) for Ladby tailor & smallholder Lars Povlsen, aged 86, explicitly stating “f. i Kølstrup 20 Novbr. 1808” — sealing the 1808 Povel Hansen parentage at Grade A.'
    },
    'scans/egtved_1901D_johanne.jpg': {
      title: 'Johanne of Veerst & Stagelund',
      dateDisplay: '9 Jun 1901',
      year: 1901,
      kind: 'parish',
      parish: 'Egtved Sogn, Vejle Amt',
      summary: 'Egtved 1901 Døde Kvindekøn (folio 176): died 9 June 1901 in Brakker, Øster Starup, buried 13 June at Egtved Kirkegaard aged 72 — tying Veerst, parents Jens Iversen & Malene Andersdatter, and husband Jens Pedersen Stagelund into one entry.',
      parsedText: {
        original: '0 | 9 Juni 1901, Brakker, Starup Sogn, Brusk Herred | Egtved Kirkegaard, 13 Juni 1901 | Johanne Jensen | Husejerske i Brakker. Født i Veerst, Datter af Gaardmand Jens Iversen og Hustru Malene Andersdatter. Enke efter Jens Pedersen Stagelund af Egtved Skov. | 72 Aar.',
        translation: 'Died 9 June 1901 in Brakker, Øster Starup parish; buried 13 June 1901 at Egtved churchyard: Johanne Jensen, homeowner in Brakker, aged 72. Born in Veerst, daughter of farmer Jens Iversen and wife Malene Andersdatter; widow of Jens Pedersen Stagelund of Egtved Skov.'
      },
      highlights: [
        { label: '9 Jun 1901 — Johanne Jensen (Veerst, parents & Stagelund)', x: 15, y: 47, w: 66, h: 12 }
      ]
    },
    'scans/ft1911_ose_guldberg.jpg': {
      title: 'The mason’s household in Øse',
      dateDisplay: '1 Feb 1911',
      year: 1911,
      kind: 'census',
      parish: 'Øse Sogn, Ribe Amt',
      summary: 'Primary 1911 census proving mason Kristen Jensen’s exact birth (15 Dec 1856, Vandborg) alongside wife Marie K. Jensen (22 Nov 1856, Sønder Nissum) and children Marie K. (Jensine Marie), Petrea (“Pathre”, Fanø), Jens, and Valdemar (Esbjerg).'
    },
    'scans/sn_1917_aage.jpg': {
      title: 'Aage’s grandfather stands godfather',
      dateDisplay: '10 Jan 1917',
      year: 1917,
      kind: 'parish',
      parish: 'Kolding Skt. Nikolaj Sogn',
      summary: 'Kolding Skt. Nikolaj 1917 birth #6 (folio 100) for Aage Hørlyk at Aagade 2 — with maternal grandfather “Murer Kristian Jensen af Øse” travelling in to stand godfather.'
    },
    'scans/sn_1914F_p132.jpg': {
      title: 'Poul Andreas Larsen’s birth',
      dateDisplay: '14 Oct 1917',
      year: 1917,
      kind: 'parish',
      parish: 'Kolding Skt. Nikolaj Sogn',
      thumb: 'story/daab-poul-1917.jpg',
      summary: 'Kolding Skt. Nikolaj 1917 birth #151 on Dyrehavegårdsvej 33, with grandparents Poul & Mathilde Larsen of Ødis and uncle Kristian Schønnemann of Vonsild as godparents.'
    },
    'scans/sn_1914F_girls_p187.jpg': {
      title: 'Karen Marie Hørlyk’s birth',
      dateDisplay: '12 May 1919',
      year: 1919,
      kind: 'parish',
      parish: 'Kolding Skt. Nikolaj Sogn',
      thumb: 'story/daab-karen-1919.jpg',
      summary: 'Kolding Skt. Nikolaj 1919 birth #61 at Ågade 3, naming father Laurids Hørlyk (mason), mother Jensine Marie Jensen, and godfather mason Kristian Jensen of Agtrup.'
    },
    'scans/ft1921_aagade3.jpg': {
      title: 'Ågade 3 in the 1921 census',
      dateDisplay: '1 Feb 1921',
      year: 1921,
      kind: 'census',
      parish: 'Kolding Købstad (Ågade 3)',
      thumb: 'story/aagade-1921.jpg',
      summary: 'Two Hørlyk households under one roof: Aunt Augusta running a shop on the ground floor, and Lauritz, Marie, Erna, Aage, and little Karen upstairs on the 2nd floor.'
    },
    'scans/sn_1923_laurits.jpg': {
      title: 'Laurits’s birth & the 1921 wedding',
      dateDisplay: '30 May 1923',
      year: 1923,
      kind: 'parish',
      parish: 'Kolding Skt. Nikolaj Sogn',
      summary: 'Kolding Skt. Nikolaj 1923 birth #84 (folio 88) for Poul’s half-brother Laurits, documenting Carl Gustav’s second marriage to Anne Marie Junker Fredslund on 9 Sep 1921 at Søndervang Kirkesal.'
    },
    'scans/kk_1931_bent.jpg': {
      title: 'Bent Hørlyk’s birth at Ågade 3',
      dateDisplay: '27 Aug 1931',
      year: 1931,
      kind: 'parish',
      parish: 'Kolding Kristkirkes Sogn',
      summary: 'Kolding Kristkirkes 1931 birth #85 (folio 89) for Karen’s youngest brother Bent — the ten-year-old boy who later caught Poul and Karen kissing under the stairs.'
    },
    'scans/ft1940_borgergade_p78.jpg': {
      title: 'Three generations at Borgergade 10',
      dateDisplay: '5 Nov 1940',
      year: 1940,
      kind: 'census',
      parish: 'Kolding Købstad (Borgergade 10)',
      summary: '1940 Kolding census capturing barber Poul Andreas Larsen (23), his father Carl Gustav, and elderly grandfather Poul Larsen (74) living in the same Borgergade building.'
    },
    'scans/ft1940_aagade_p6.jpg': {
      title: 'The chocolate-shop clerk at Ågade 3',
      dateDisplay: '5 Nov 1940',
      year: 1940,
      kind: 'census',
      parish: 'Kolding Købstad (Ågade 3)',
      summary: '1940 Kolding census recording 21-year-old Karen Marie Hørlyk living at home with her parents and siblings while working as a clerk in a chocolate shop.'
    },
    'scans/kk_1940F_girls_p43.jpg': {
      title: 'Lis Hørlyk Petersen’s birth',
      dateDisplay: '21 Apr 1942',
      year: 1942,
      kind: 'parish',
      parish: 'Kolding Kristkirkes Sogn',
      summary: 'Birth entry of Lis (b. 21 Apr 1942), elder of the two sisters at the root of this tree, born while Poul and Karen lived on Kærmindevej in Kolding.'
    }
  };

  // Verified passage highlights & archival transcriptions for all remaining 61 primary scans
  const MAPPED_HIGHLIGHTS = {
    "scans/halk_1660_p7.jpg": {
        "highlights": [
            {
                "label": "19 Feb 1661 — Simon Knudsen & Ingeborg Hansdatter",
                "x": 76,
                "y": 71,
                "w": 20,
                "h": 8
            }
        ],
        "original": "d. 13. Decembr. Simon Knudsen i Langmos oc Ingeborg Hansdatter | Anno 1661. d. 19. Febr.",
        "translation": "Betrothed 13 December 1660: Simon Knudsen of Langmose and Ingeborg Hansdatter; married 19 February 1661 in Halk parish."
    },
    "scans/halk_1660_p13.jpg": {
        "highlights": [
            {
                "label": "16 Dec 1680 — Ingeborg Simonsdatter baptism",
                "x": 56,
                "y": 65,
                "w": 20,
                "h": 6
            }
        ],
        "original": "Die 16. Decembr. Simon Knudsens Ingeborg, Int. mat. Dom. 3 post Epiph.",
        "translation": "On 16 December 1680, Simon Knudsen’s daughter Ingeborg was baptized in Halk; her mother was churched on the 3rd Sunday after Epiphany."
    },
    "scans/sondernissum_1684_p13.jpg": {
        "highlights": [
            {
                "label": "7 May 1690 — Christen Pilgaard’s child (faded)",
                "x": 55,
                "y": 80,
                "w": 19,
                "h": 5
            }
        ],
        "original": "d. 7. Maji [døbt] Christen Piilgaards barn Ved Nafn, Mar[...]",
        "translation": "On 7 May 1690, Christen Pilgaard’s child was baptized in Sønder Nissum; the faded given name begins with “Mar…” (likely Maren or Margrete)."
    },
    "scans/halk_1660_p37.jpg": {
        "highlights": [
            {
                "label": "2 Aug 1703 — Lauritz Hansen & Ingeborg marriage",
                "x": 75,
                "y": 41,
                "w": 21,
                "h": 6
            },
            {
                "label": "1703 — Betrothal of Lauritz Hansen & Ingeborg",
                "x": 56,
                "y": 27,
                "w": 20,
                "h": 4
            }
        ],
        "original": "Trolovede: Lauritz Hansen i [Nørballe] … | Viede: Lauritz Hansen i [Nørballe], og Ingeborg Simons datter i Langmos, d. 2 Aug[usti].",
        "translation": "In 1703 in Halk parish, Lauritz Hansen of Nørballe married Ingeborg Simonsdatter of Langmose on 2 August 1703 following their earlier betrothal on the facing column."
    },
    "scans/sstarup_1700_p13.jpg": {
        "highlights": [
            {
                "label": "21 Jun 1707 — Niels Sørensen & Doret marriage",
                "x": 20,
                "y": 51,
                "w": 36,
                "h": 4
            },
            {
                "label": "24 Feb 1707 — Betrothal of Niels & Doret",
                "x": 20,
                "y": 35,
                "w": 37,
                "h": 4
            }
        ],
        "original": "Desponsati: Den 24 Febr: Niels Sørensen Lunding og Doret Jørgensdatter ibdm | Copulati: Den 21 Juni Nils Sørensen aff Lunding og doret Jørgensdatter ibdm",
        "translation": "Betrothed 24 February 1707 and married 21 June 1707 in Sønder Starup: Niels Sørensen of Lunding and Doret Jørgensdatter of the same village."
    },
    "scans/sstarup_1700_p14.jpg": {
        "highlights": [
            {
                "label": "24 Jul 1709 — Friedrich Schøler & Boel marriage",
                "x": 59,
                "y": 43,
                "w": 37,
                "h": 5
            },
            {
                "label": "7 Feb 1709 — Betrothal of Friedrich & Boel",
                "x": 59,
                "y": 27,
                "w": 37,
                "h": 5
            }
        ],
        "original": "Desponsati (Anno 1709): Den 7 Febr. Friderich Schøler Smed aff Wandling og boel Nilsdatter [Lunding] | Copulati: Den 24 Julius Friderich Skøller Schmed i Wand: og boel Nilsdatter Lunding",
        "translation": "Betrothed 7 February 1709 and married 24 July 1709 in Sønder Starup: blacksmith Friedrich Schøler of Vandling and Boel Nielsdatter of Lunding."
    },
    "scans/sondernissum_1684_p49.jpg": {
        "highlights": [
            {
                "label": "18 Nov 1714 — Erik Hounisen baptism",
                "x": 56,
                "y": 72,
                "w": 19,
                "h": 5
            },
            {
                "label": "26 Aug 1714 — Houni Eriksen & Maren Pilgaard marriage",
                "x": 38,
                "y": 73,
                "w": 19,
                "h": 4
            }
        ],
        "original": "Nupt.: d. 26 [Aug.] copul. Houni Ericksen … og Maren Christensdatter Piilgd. | Fød: d. 18 Nov. døbt Houni [Eriksens] barn ved Nafn Erich",
        "translation": "On 26 August 1714, Houni Eriksen and Maren Christensdatter Pilgaard married in Sønder Nissum; on 18 November 1714, their son Erik was baptized."
    },
    "scans/sstarup_1714F_p20.jpg": {
        "highlights": [
            {
                "label": "Feb 1714 — Lucia Maria Schøler baptism",
                "x": 60,
                "y": 21,
                "w": 36,
                "h": 9
            }
        ],
        "original": "Den 27 [or 17] Dito Filia Lucia Maria, Friderich Schullers i Wand: Madame Probst holt det …",
        "translation": "In February 1714 in Sønder Starup, Lucia Maria, daughter of Friedrich Schøler in Vandling, was baptized, with Madame Probst holding her at the font."
    },
    "scans/sstarup_1700_p22.jpg": {
        "highlights": [
            {
                "label": "23 Jun 1715 — Søren Nielsen Ravn baptism",
                "x": 21,
                "y": 33,
                "w": 36,
                "h": 9
            }
        ],
        "original": "Den d. 1 post Trinit: Søren, Niels Sørensens i Lunding. Bodel Madses i Lunding førde det, H. Johansen i Lunding holt det. Ellen Jesses i Lunding fadersk., Nis Jørgensen ibdm fader.",
        "translation": "On the 1st Sunday after Trinity (23 June) 1715 in Sønder Starup, Søren, son of Niels Sørensen of Lunding, was baptized."
    },
    "scans/sstarup_1716D_p24.jpg": {
        "highlights": [
            {
                "label": "19 Feb 1716 — Niels Sørensen burial",
                "x": 21,
                "y": 72,
                "w": 28,
                "h": 4
            },
            {
                "label": "6 Jan 1717 — Nicolaj Schøler baptism",
                "x": 59,
                "y": 55,
                "w": 37,
                "h": 12
            }
        ],
        "original": "Sepulti 1716: Den d. 19 Dito. Niels Sørensen af Lunding. | Baptizati 1717: Den d. 6 Januarij Filius Nicolaj, Friderich Schüllers i Wand: …",
        "translation": "On 19 February 1716, Niels Sørensen of Lunding was buried in Sønder Starup. On 6 January 1717, Nicolaj, son of Friedrich Schøler of Vandling, was baptized."
    },
    "scans/sstarup_1717V_p25.jpg": {
        "highlights": [
            {
                "label": "29 Jun 1717 — Widow Doret Nielses remarriage",
                "x": 59,
                "y": 66,
                "w": 36,
                "h": 5
            },
            {
                "label": "4 May 1717 — Betrothal to Knud Pedersen",
                "x": 59,
                "y": 53,
                "w": 37,
                "h": 5
            }
        ],
        "original": "Desponsati 1717: Den 4de Maij: Knud Pederßen i Lunding og Doret Nielßes ibid. | Copulati 1717: Den 29 Dito [Junij] Knud Pederßen i Lunding og Doret Nielßes ibid",
        "translation": "Betrothed 4 May 1717 and married 29 June 1717 in Sønder Starup: Knud Pedersen and widow Doret Nielses of Lunding."
    },
    "scans/halk_1660_p46.jpg": {
        "highlights": [
            {
                "label": "Oct 1720 — Berthe Lauritsdatter baptism",
                "x": 19,
                "y": 78,
                "w": 20,
                "h": 6
            }
        ],
        "original": "Berthe, Lauris Hans. fil: i Nørballe, Dorthe […], Jens Nissen […], Kirsten Jørgensdatter i […] d. 18 8ber",
        "translation": "Baptism in Halk of Berthe, daughter of Lauritz Hansen in Nørballe (born 18 Oct, baptized Oct 1720), with godparents Dorthe, Jens Nissen, and Kirsten Jørgensdatter."
    },
    "scans/osby_1690F_p99.jpg": {
        "highlights": [
            {
                "label": "18 Sep 1720 — Hans Falsen’s son in Råd",
                "x": 39,
                "y": 82,
                "w": 19,
                "h": 13
            }
        ],
        "original": "d. 18 Septembr blef døbt Hans Falsens Søn i Rade […] bar det […] holt det […] var Faddere.",
        "translation": "On 18 September 1720 in Øsby, Hans Falsen’s son in Råd was baptized; the infant’s given name is faded on the folio, confirmed as Lauritz by his father’s 1771 obituary."
    },
    "scans/ulfborg_1708F_p8.jpg": {
        "highlights": [
            {
                "label": "1722 — Torn corner ([…]ch i Ugelkier daughter)",
                "x": 77,
                "y": 61,
                "w": 19,
                "h": 5
            }
        ],
        "original": "[…]ch i Ugelkier Datter Døbt / […] bar hende Christen […] Kone",
        "translation": "Under 1722, a torn corner records the baptism of a daughter of “[…]ch in Ugelkier” (Ulfkær), carried by Christen’s wife; the date and child’s given name are lost where the page tore."
    },
    "scans/sbjert_1699_p21.jpg": {
        "highlights": [
            {
                "label": "26 Dec 1744 — Jens Andreassen baptism",
                "x": 33,
                "y": 40,
                "w": 22,
                "h": 6
            }
        ],
        "original": "d: 26 Decb Anders Jenss: B: Jens af Skartved / Moderen er Mette Jensd: Fadderne er Jens […] og Hans […] af Skartved",
        "translation": "On 26 December 1744 in Sønder Bjert, Anders Jensen of Skartved and mother Mette Jensdatter had their son Jens baptized."
    },
    "scans/osby_1727V_p106.jpg": {
        "highlights": [
            {
                "label": "5 May 1744 — Lauritz Fallsen & Birthe marriage",
                "x": 17,
                "y": 41,
                "w": 35,
                "h": 3
            }
        ],
        "original": "d: 5 Maij cop. Lauritz Hansen Falsen i Raad og Birthe Laurisdatter af Nørballe.",
        "translation": "Married on 5 May 1744 in Øsby: Lauritz Hansen Fallsen of Råd and Birthe Lauritzdatter of Nørballe (Halk)."
    },
    "scans/sbjert_1699V_p56.jpg": {
        "highlights": [
            {
                "label": "6 Aug 1744 — Anders & Mette marriage (#4)",
                "x": 57,
                "y": 29,
                "w": 25,
                "h": 5
            }
        ],
        "original": "4. d: 6 Aug: Anders Jenss: og Mette Jensd: af Skartved har Hr. Amtmands Paßen af Dato d: 31 Julij 1744 No 44",
        "translation": "Entry #4, 6 August 1744: Anders Jensen and Mette Jensdatter of Skartved married in Sønder Bjert under the County Governor’s permit dated 31 July 1744 (No. 44)."
    },
    "scans/ulfborg_1708F_p27.jpg": {
        "highlights": [
            {
                "label": "4 Jul 1750 — Mette Kirstine baptism (Ulfkær)",
                "x": 18,
                "y": 20,
                "w": 38,
                "h": 10
            }
        ],
        "original": "d: 4 Julii hafde Anders Jensen Ugelkier 1 Datter til Daab, kaldet Mette Kirstine. baaren af Mormoderen. Fadder Henrich Uglkier, Mads Smed og Hustru …",
        "translation": "On 4 July 1750 in Ulfborg, Anders Jensen of Ulfkær had his daughter Mette Kirstine baptized, carried by her unnamed maternal grandmother (“Mormoderen”) with grandfather Henrich Uglkier as godfather."
    },
    "scans/sstarup_1700_p64.jpg": {
        "highlights": [
            {
                "label": "9 Oct 1751 — Elder brother Nis baptism (Brorsbøl)",
                "x": 58,
                "y": 25,
                "w": 20,
                "h": 15
            }
        ],
        "original": "d: 9 Octob: Filius Nis / Patr: Niß Jørgensen i Brorsb: / Matr: Trine Kierstine Nißes / Fad: 1. Peder Hansen i Brorsbøl, 2. Jens Nißen ibidem …",
        "translation": "On 9 October 1751 in Sønder Starup, a son Nis was baptized to Nis Jørgensen and Trine Kirstine of Brorsbøl — an elder brother who died young before our Nis Nissen’s birth on 8 March 1766."
    },
    "scans/torring_1665V_p42.jpg": {
        "highlights": [
            {
                "label": "1 Apr 1751 — Betrothal of Christen & Kirsten",
                "x": 57,
                "y": 71,
                "w": 29,
                "h": 6
            },
            {
                "label": "27 Mar 1751 — Bondsmen’s guarantee at Tørring rectory",
                "x": 57,
                "y": 27,
                "w": 31,
                "h": 20
            }
        ],
        "original": "Vi tvende underskrefne er Forløftings Mænd … imellem Christen Pedersen Nørgaard og Kirsten Nielsdatter afgangne Peder Weijes efterleverske … Tørring Præstegaard d: 27 Martii 1751 … | d: 1 April bleve Christen Pedersen Nørgaard og Kirsten Nielsdatter … trolovede",
        "translation": "On 27 March 1751 at Tørring rectory, bondsmen Jens Pedersen Nørgaard and Frans Jacobsen guaranteed the marriage of Christen Pedersen Nørgaard and Kirsten Nielsdatter, widow of Peder Weije; the couple was betrothed on 1 April 1751."
    },
    "scans/torring_1665F_p65.jpg": {
        "highlights": [
            {
                "label": "19 Mar 1752 — Peder Weje baptism",
                "x": 19,
                "y": 66,
                "w": 38,
                "h": 12
            }
        ],
        "original": "Per Weje | d. 19 Martii blev Christen Pedersen Kallesøes og Chirsten Nielsdatters Søn udi Tørring Kirke døbt og kaldet Peder Weje. Bærmoderen var min egen Hustrue Elisabeth Maria Elling …",
        "translation": "On 19 March 1752 in Tørring Church, the son of Christen Pedersen Kallesøe and Kirsten Nielsdatter was baptized Peder Weje (named after his mother’s late first husband), carried by the pastor’s wife Elisabeth Maria Elling."
    },
    "scans/sbjert_1699_p31.jpg": {
        "highlights": [
            {
                "label": "19 Oct 1755 — Hans Hansen baptism (Skartved)",
                "x": 32,
                "y": 78,
                "w": 25,
                "h": 7
            }
        ],
        "original": "23. Dom. 21 p. Trin. Hans Pedersens Søn af Schartved, nom: Hans, Moderens Navn Anna Kristophers Datter, Faddere: Thomas Nissen og Hans … ibd.",
        "translation": "Entry #23, 21st Sunday after Trinity (19 October) 1755 in Sønder Bjert: Hans, son of Hans Pedersen and Anna Kristophersdatter of Skartved."
    },
    "scans/fjaltring_1730F_p20.jpg": {
        "highlights": [
            {
                "label": "16 Oct 1757 — Anne Marie Herping baptism",
                "x": 61,
                "y": 27,
                "w": 35,
                "h": 12
            }
        ],
        "original": "d. 16 Octbr blev Simon Herpings liden Daatter baaret til Daaben i Fialtring-Kirke af Peder Møltrups Hustrue Karen Jensdaatter i Herpinggaard, og blev kaldet Anne Marie. Faddere: Peder Møltrup, Simon Damsgaard, Jens Herping, Anne og Karen Herping.",
        "translation": "On 16 October 1757 in Fjaltring Church, Simon Herping’s young daughter Anne Marie was carried to the font by Karen Jensdatter of Herpinggård, with Herping and Damsgaard relatives as godparents."
    },
    "scans/sstarup_1758D_p72.jpg": {
        "highlights": [
            {
                "label": "18 Apr 1758 — Widow Doret Knuds burial (age 81)",
                "x": 57,
                "y": 76,
                "w": 20,
                "h": 7
            }
        ],
        "original": "d. 18 April en Enke. 81 Aar / Doret Knuds i Lunding",
        "translation": "Buried 18 April 1758 in Sønder Starup: widow Doret Knuds of Lunding, aged 81 years (born ca. 1677)."
    },
    "scans/hejls_1739_p23.jpg": {
        "highlights": [
            {
                "label": "4 Jun 1759 — Catharina baptism (Claus Hansen & Mette)",
                "x": 27,
                "y": 20,
                "w": 29,
                "h": 4
            },
            {
                "label": "4 Mar 1759 — Jochum burial (Claus Hartvig’s son)",
                "x": 57,
                "y": 26,
                "w": 19,
                "h": 5
            }
        ],
        "original": "Baptizati (1759): 4 Jun. Catharina | Claus Hansen og Mette Clauses | Peder Bygger, Hans Hanses Hustrue og Per Hansen. || Defuncti (1759): 4 Mart. Claus Hartvigs ældste Søn, navne Jochum, ætis 2 Aar og 3 Uger.",
        "translation": "Left page: baptism on 4 June 1759 of Catharina to “Claus Hansen og Mette Clauses”. Right page: burial three months earlier on 4 March 1759 of “Claus Hartvig’s eldest son Jochum”, aged 2 years and 3 weeks."
    },
    "scans/fjaltring_1730D_p41.jpg": {
        "highlights": [
            {
                "label": "12 Jun 1761 — Maren Christensdatter Damsgaard burial",
                "x": 21,
                "y": 72,
                "w": 34,
                "h": 8
            }
        ],
        "original": "d. 12 Junii blev Maren Christensdaatter Damsgaard jordet i Fialtring-Kirkegaard, som døde d. 5 ditto 38 Aar 8 Maaneder 2 Uger og 4 Dage gammel.",
        "translation": "Buried 12 June 1761 in Fjaltring churchyard: Maren Christensdatter Damsgaard, who died on 5 June aged 38 years, 8 months, 2 weeks, and 4 days."
    },
    "scans/fjaltring_1730D_p43.jpg": {
        "highlights": [
            {
                "label": "30 Jun 1767 — Simon Herping burial (d. 23 Jun)",
                "x": 61,
                "y": 37,
                "w": 35,
                "h": 7
            },
            {
                "label": "17 Jul 1767 — 2nd wife Anna Catharina Poulsdatter burial",
                "x": 61,
                "y": 49,
                "w": 35,
                "h": 8
            }
        ],
        "original": "d. 30de Junii blev Simon Herping jordet i Fialtring Kirkegaard som døde d. 23 ditto 45 Aar og 7 Maaneder gammel. || d. 17de Julii blev Sl. Simon Herpings Hustrue Anna Catharina Poulsdaatter jordet udi Fialt. Kirkegaard, som døde d. 11te ditto 44 Aar og 6 Maaneder gammel.",
        "translation": "Simon Herping died 23 June 1767 (buried 30 June) aged 45 years and 7 months. Just eighteen days later his second wife, Anna Catharina Poulsdatter, died on 11 July (buried 17 July) aged 44 years and 6 months."
    },
    "scans/osby_1764D_p9.jpg": {
        "highlights": [
            {
                "label": "19 Oct 1771 — Hans Nissen Fallesen burial (age 90)",
                "x": 58,
                "y": 24,
                "w": 36,
                "h": 8
            }
        ],
        "original": "26. | [October] 19. | 25. | Hans Nissen Fallesen en Aftægts Mand af Raad, efterlader sig … havde alder 90 Aar 1 Maaned, og nogle Uger.",
        "translation": "Entry #26, died 19 October and buried 25 October 1771 in Øsby: retired farmer Hans Nissen Fallesen of Råd, aged 90 years and 1 month, naming sons Lauritz (on the farm), Nis, and Fall."
    },
    "scans/dalby_1762V_p86.jpg": {
        "highlights": [
            {
                "label": "30 Oct 1772 — Jens Andresen & Sophia marriage",
                "x": 22,
                "y": 43,
                "w": 38,
                "h": 7
            }
        ],
        "original": "Oct. 30. | 2. | Jens Andresen tjenestekarl i Bierte Sogn, Andreas Jensen Huusmands ægte Søn, med Anna Sophia Lauritz … Datter i Tved. vidi P. Fedders.",
        "translation": "Entry #2, 30 October 1772 in Dalby: farmhand Jens Andresen of Sønder Bjert, legitimate son of smallholder Andreas Jensen, married Sophia Lauritzdatter of Tved."
    },
    "scans/dalby_1762F_p11.jpg": {
        "highlights": [
            {
                "label": "17 Jul 1773 — Lauritz Jensen baptism (NB correction)",
                "x": 59,
                "y": 36,
                "w": 31,
                "h": 8
            }
        ],
        "original": "5. | [Julii.] 17. | 22. | Lauritz Jensen, [Andres struck out, NB. above] Jensen Gaardmand og Sophia Dorothea Lauritz Datters ægte Søn, Fadderne: Jesper Lauritsen, Tulle Erichsen og Catharina Peders.",
        "translation": "Entry #5, born 17 July and baptized 22 July 1773 in Dalby: Lauritz Jensen, legitimate son of farmer Jens Andreassen (carrying a struck-out “NB” slip) and Sophia Dorothea Lauritzdatter."
    },
    "scans/dalby_1762D_p124.jpg": {
        "highlights": [
            {
                "label": "15 Jan 1791 — Lauritz Jespersen death (age 72/73)",
                "x": 21,
                "y": 71,
                "w": 35,
                "h": 15
            }
        ],
        "original": "2 | Jan. 15 / 20. Lauritz Jespersen Enkemand har været 2de Gange Gift først med Karen Hans Datter … gift med Jens Andreassen Gaardmand i Tved. anden gang med Maren Hans Datter af Wonsild … han døde i sit 73 Aar.",
        "translation": "Widower Lauritz Jespersen died 15 January 1791 (buried 20 Jan) in his 73rd year, naming first wife Karen Hansdatter and their daughter married to farmer Jens Andreassen in Tved."
    },
    "scans/dalby_1762D_p127.jpg": {
        "highlights": [
            {
                "label": "3 Jan 1795 — Sophia Dorothea death (age 49y 9m)",
                "x": 57,
                "y": 35,
                "w": 38,
                "h": 11
            }
        ],
        "original": "2 | Janr. 3 / 8. Sophia Jenses en Datter af Afdøde Gaardmand Lauritz Jespersen og Karen Hansdatter i Tved. var Gift med … Enkemanden Jens Andreassen og efterlader ham og 6 Børn navnli: Lauritz, Andreas, Maria Catharina, Mette, Karen og Marta. hun blev 49 Aar og 9 Maaneder Gamel.",
        "translation": "Sophia Dorothea, daughter of the late farmer Lauritz Jespersen and Karen Hansdatter in Tved, died 3 January 1795 aged 49 years and 9 months, survived by widower Jens Andreassen and six children including Lauritz."
    },
    "scans/osby_1764D_p36.jpg": {
        "highlights": [
            {
                "label": "2 Apr 1796 — Birthe Lauritzdatter obituary",
                "x": 22,
                "y": 34,
                "w": 35,
                "h": 21
            }
        ],
        "original": "13. | [Aprilis] 2. / 8. Berthe Lauritzes af Raad efterlader sig 3 Børn Hans, som er gift i Hajstrup med Karen Christens Datter af Aarøe … Lauritz paa Gaarden … Kirsten gift med Christian Nielsen, Hammelef … den afdødes Alder 76 Aar mindre 5 Maaneder og 16 Dage.",
        "translation": "Birthe Lauritzdatter of Råd died 2 April 1796 (buried 8 Apr) aged 75 years and 6 months, leaving sons Hans and Lauritz and daughter Kirsten married to Christian Nielsen in Hammelev."
    },
    "scans/dalby_1762D_p128.jpg": {
        "highlights": [
            {
                "label": "7 May 1797 — Jens Andreassen death (age 52y 5m)",
                "x": 59,
                "y": 69,
                "w": 36,
                "h": 7
            }
        ],
        "original": "5 | [May] 7 / 12. Jens Andreassen Enkemand i Tved. efterlader 6 Børn, Lauritz, Maria Catharina, Mette Maria, Andreas, Karen og Marta. han blev 52 Aar 5 Maaneder og 18 Dage Gamel.",
        "translation": "Widower Jens Andreassen of Tved died 7 May 1797 (buried 12 May) aged 52 years, 5 months, and 18 days, survived by his six children led by Lauritz."
    },
    "scans/dalby_1762V_p93.jpg": {
        "highlights": [
            {
                "label": "29 May 1802 — Lauritz Jensen & Mette Hartwig marriage",
                "x": 57,
                "y": 30,
                "w": 37,
                "h": 6
            }
        ],
        "original": "2. | Majus 29 | Lauritz Jensen Enkemand i Tved Dalbye Sogn med Pigen Mette, Hans Hansen Sognefoged og Cathrine Clausdatters Datter ibid.",
        "translation": "Entry #2, 29 May 1802 in Dalby: widower Lauritz Jensen of Tved married Mette, daughter of parish bailiff (Sognefoged) Hans Hansen and Catharina Clausdatter of Tved."
    },
    "scans/osby_1764D_p48.jpg": {
        "highlights": [
            {
                "label": "9 Mar 1806 — Lauritz Hansen Fallsen obituary",
                "x": 58,
                "y": 14,
                "w": 38,
                "h": 25
            }
        ],
        "original": "7. | [Martius] 9. / 15. Lauritz Hansen Fallsen af Raad Sandemand efterlader 3 Børn … Kirsten gift med Christian Nielsen i Hammelef har 3 Børn Niels, Lauritz og Birthe Marie ugifte, den afdødes Alder 85 Aar og 5 Maaneder.",
        "translation": "Sandemand Lauritz Hansen Fallsen of Råd died 9 March 1806 aged 85 years and 5 months, naming daughter Kirsten in Hammelev and her three unmarried children including young grandson Lauritz Hørlyk."
    },
    "scans/kolstrup_1808F_lars.jpg": {
        "highlights": [
            {
                "label": "20 Nov 1808 — Lars Povelsen baptism (Povel Hansen)",
                "x": 57,
                "y": 43,
                "w": 41,
                "h": 15
            }
        ],
        "original": "den 20de Novemb dom: 23 p Trin: Døbt Povel Hansens [above struck-out Larsens] og Maria Larsdatters Søn Lars af Kiølstrup. baaren af Frøkken Elseboe paa Ulricksholm.",
        "translation": "On 20 November 1808 in Kølstrup, Lars, son of Povel Hansen (corrected above struck-out “Larsens”) and Maria Larsdatter, was baptized, carried at the font by Frøkken Elseboe of Ulriksholm manor."
    },
    "scans/dalby_1762F_p45.jpg": {
        "highlights": [
            {
                "label": "15 Nov 1811 — Peder Lauritzen Skiønnemand baptism",
                "x": 20,
                "y": 24,
                "w": 37,
                "h": 10
            }
        ],
        "original": "9. | Nov: 15. / 16. | Peder Lauritzen Skiønnemand, Lauritz Jensen Gaardmand og Mette Hans Datters ægte Søn i Tved.",
        "translation": "Entry #9, born 15 November and baptized 16 November 1811 in Dalby: Peder Lauritzen Skiønnemand, legitimate son of farmer Lauritz Jensen and Mette Hansdatter in Tved."
    },
    "scans/burkal_1826F_p2.jpg": {
        "highlights": [
            {
                "label": "7 May 1826 — Lorenz Peter Petersen baptism (#25)",
                "x": 59,
                "y": 78,
                "w": 36,
                "h": 12
            }
        ],
        "original": "25. | d. 7t May / eodem | Lorenz Peter Petersen, des Landinsten, Andreas Christian Petersen in Jündewadt, u. s. Fr. Anna Catharina … ehel. Sohn.",
        "translation": "Entry #25, born and baptized 7 May 1826 in Burkal: Lorenz Peter Petersen, legitimate son of rural cottager Andreas Christian Petersen and wife Anna Catharina in Jyndevad."
    },
    "scans/burkal_1826D_p102.jpg": {
        "highlights": [
            {
                "label": "14 Apr 1852 — Andreas Christian Petersen obituary",
                "x": 57,
                "y": 30,
                "w": 38,
                "h": 11
            }
        ],
        "original": "7. | April 14. / 18. | Indsidder Andreas Christian Petersen, i Jyndevad … gift med efterlevende Ane Cathrine … 5 levende Børn nemlg: 1. Hans Christian 35 Aar, … 3. Caroline 29, 4. Lorents Peter 26, 5. Andreas Peter 21 Aar. Alder 65 Aar 3 M. 14 Dage.",
        "translation": "Cottager Andreas Christian Petersen of Jyndevad died 14 April 1852 aged 65 years, 3 months, and 14 days, survived by wife Ane Cathrine and five children including 26-year-old Lorents Peter."
    },
    "scans/ulfborg_1839V_p9.jpg": {
        "highlights": [
            {
                "label": "25 Oct 1853 — Lorentz Peter & Mariane marriage (#7)",
                "x": 17,
                "y": 62,
                "w": 34,
                "h": 17
            }
        ],
        "original": "7. Ungkarl Lorentz Peter Pedersen af Burkal Sogn 27 Aar … | Pigen Mariane Christensdatter … 34 Aar … | 25 Octb | I Kirken efter foregaaende Tillysning",
        "translation": "Marriage entry #7, 25 October 1853 in Ulfborg: bachelor Lorentz Peter Pedersen of Burkal Parish, age 27, married Mariane Christensdatter, age 34."
    },
    "scans/vandborg_1856_christen.jpg": {
        "highlights": [
            {
                "label": "15 Dec 1856 — Twins Christen & Niels (#7–8)",
                "x": 18,
                "y": 36,
                "w": 78,
                "h": 21
            },
            {
                "label": "Margin note on twin Niels — “Død i Novb. 1858.”",
                "x": 83,
                "y": 51,
                "w": 12,
                "h": 4
            }
        ],
        "original": "Tvillinger | 7. Decembr 15de | Christen Jensen | Hjemmedøbt 15de Decbr, Daaben publiceret i Kirken d. 5te April Palmesøndag 1857 | Gmd Jens Pedersen Nerup og Hustru Ane Marie Simonsdatter i Guldberg | 8. Niels Jensen | Død i Novb. 1858.",
        "translation": "Twin entries #7–8 (15 Dec 1856) at Guldberg farm in Vandborg: Christen and Niels, sons of farmer Jens Pedersen Nerup and Ane Marie Simonsdatter. The remarks column adds that twin Niels died in November 1858."
    },
    "scans/kolstrup_1864F_p6.jpg": {
        "highlights": [
            {
                "label": "4 Jan 1866 — Povl Larsen birth (#1, Ladby)",
                "x": 20,
                "y": 40,
                "w": 70,
                "h": 8
            }
        ],
        "original": "1866. 1 | d. 4 Jan | Povl Larsen, Ladby | d. 19 Jan i Kirken | Ugift Pige Mette Katrine Larsen 26 Aar, og udlagt Barnefader Jens Nielsen … i Ladby",
        "translation": "Entry #1 of 1866, born 4 January and baptized 19 January in Kølstrup: Povl Larsen of Ladby, son of unmarried Mette Katrine Larsen (age 26) and alleged father Jens Nielsen."
    },
    "scans/burkal_1863D_p15.jpg": {
        "highlights": [
            {
                "label": "3 May 1868 — Anna Catharina Klingenberg obituary (#13)",
                "x": 16,
                "y": 57,
                "w": 38,
                "h": 10
            }
        ],
        "original": "13. | Mai 3. | 7. | Enken Anna Catharina Petersen, født Klingenberg i Jyndevad … efterlader 4 Børn: 1. Hans Christian i Jyndevad, 2. Cathrine Maria i Stade, 3. Lorenz Peter i Ulborg, 4. Andreas i Jyndevad. Alder 76 Aar.",
        "translation": "Death entry #13, 3 May 1868 in Burkal: widow Anna Catharina Petersen, née Klingenberg, aged 76, survived by four children including “3. Lorenz Peter i Ulborg” (Ulfborg)."
    },
    "scans/aastrup_1871V_p151.jpg": {
        "highlights": [
            {
                "label": "24 Oct 1891 — Paul & Mathilde wedding + Swedish certificate",
                "x": 57,
                "y": 51,
                "w": 39,
                "h": 41
            }
        ],
        "original": "4. | 24 Octbr 91. | Kudsk Paul Larsen i Ladegaard I … f. den 4 Januar 1866 … med: Mathilde Gustavsdatter i Ladegaard I … i Kräcklinge, f. d. 13 Juni 1863 … | Brudens Daabs- og Konfirmationsattest af Pastor K. T. Lindström i Kräcklinge, Örebro Län i Sverig af 23 Septbr 1891.",
        "translation": "Marriage #4, 24 October 1891 in Åstrup: coachman Paul Larsen (b. 4 Jan 1866, Ladby) married Mathilde Gustavsdatter (b. 13 Jun 1863, Kräcklinge), with her baptism and confirmation certificate signed by Pastor K. T. Lindström in Örebro län, Sweden, on 23 September 1891."
    },
    "scans/kolstrup_1895D_lars.jpg": {
        "highlights": [
            {
                "label": "21 Apr 1895 — Lars Povlsen death (b. 20 Nov 1808)",
                "x": 17,
                "y": 73,
                "w": 72,
                "h": 10
            }
        ],
        "original": "3 | 1895 d: 21 April i Ladby, Kølstrup S. Bjerge H. | Kølstrup Kirkegaard … 27 April. | Lars Povlsen | Aftægtshusmand i Ladby, f. i Kølstrup 20 Novbr. 1808. | 86 Aar",
        "translation": "Death entry #3, 21 April 1895 in Ladby, Kølstrup: retired smallholder Lars Povlsen, aged 86, explicitly stated as “born in Kølstrup 20 November 1808”."
    },
    "scans/fjaltring_1892D_p131.jpg": {
        "highlights": [
            {
                "label": "6 May 1896 — Lorentz Peter Pedersen death (#5)",
                "x": 16,
                "y": 63,
                "w": 81,
                "h": 14
            }
        ],
        "original": "5. | 6 Maj 1896, Fjaltring Sogn, Vandfuld Herred. | Fjaltring Kirkegaard … 11 Maj 1896. | Lorentz Peter Pedersen. | Tømrer, Enkemand efter Mariane Ulfkjær Christensen, Fjaltring. | 72 Aar.",
        "translation": "Death entry #5, 6 May 1896 in Fjaltring: carpenter Lorentz Peter Pedersen, widower of Mariane Ulfkjær Christensen, recorded at age 72."
    },
    "scans/ft1911_ose_guldberg.jpg": {
        "highlights": [
            {
                "label": "Household #13 — Mason Kristen Jensen & family in Øse",
                "x": 16,
                "y": 72,
                "w": 56,
                "h": 18
            }
        ],
        "original": "M 2b | 13 | Kristen Jensen | M | 15/12 1856 | g | Vandborg | Husmand og Murer || Marie K. Jensen | K | 22/11 1856 | Sønder Nissum || Pathre K. Jensen | 13/3 1892 | Fanø || Marie K. Jensen | 3/6 1890 | Dybe || Jens N. Jensen | 8/8 1896 | Esbjerg || Valdemar Jensen | 25/5 1898 | Esbjerg",
        "translation": "1911 Øse census household #13: mason Kristen Jensen (born 15 Dec 1856 in Vandborg) and wife Marie K. Jensen (22 Nov 1856) with children Petrea (“Pathre”, Fanø), Marie K. (Jensine Marie, Dybe), Jens Nejrup (Esbjerg), and Valdemar (Esbjerg)."
    },
    "scans/ft1916_oedis_paul.jpg": {
        "highlights": [
            {
                "label": "Household #40 — Poul & Mathilde Larsen in Ødis",
                "x": 14,
                "y": 43,
                "w": 84,
                "h": 7
            }
        ],
        "original": "Matr 58 | 40 | Poul Larsen | M | 4/1 1866 | g | Husfader | Landbrug | 950 | 4000 || Mathilde Larsen | K | 13/6 1863 | g | Husmoder",
        "translation": "1916 Ødis census household #40 (Matr. 58): farmer Poul Larsen (born 4 Jan 1866, income 950 kr, wealth 4,000 kr) and wife Mathilde Larsen (born 13 Jun 1863), with daughter at home."
    },
    "scans/sn_1917_aage.jpg": {
        "highlights": [
            {
                "label": "10 Jan 1917 — Aage Hørlyk birth (#6, Aagade 2)",
                "x": 15,
                "y": 85,
                "w": 72,
                "h": 10
            }
        ],
        "original": "6. | 10 Januar. | Kolding. Aagade 2. | Aage Hørlyk. | Murer Laurits Hørlyk og Hustru Jensine Marie Jensen, 27 Aar. Viede i Øse Kirke 8 Maj 1914. | 1917 25 Februar | Forældrene. Murer Kristian Jensen af Øse.",
        "translation": "Birth entry #6, 10 January 1917 at Aagade 2, Kolding: Aage Hørlyk, son of mason Laurits Hørlyk and Jensine Marie Jensen (age 27, wed in Øse 8 May 1914), with maternal grandfather “Murer Kristian Jensen af Øse” as godfather."
    },
    "scans/sn_1914F_p132.jpg": {
        "highlights": [
            {
                "label": "14 Oct 1917 — Poul Andreas Larsen birth (#151)",
                "x": 15,
                "y": 28,
                "w": 73,
                "h": 12
            }
        ],
        "original": "151. | 1917, 14 Oktbr. | Kolding Slotssognet, Dyrehavegaardsvej 33. | Poul Andreas Larsen. | Kusk Carl Gustav Larsen og Hustru Anna Johanne Schønnemann. 26 Aar. Viede i Bramdrup 2 Nvbr. 1916. | 1917. 11 Nvbr. | Moderen. Landmand Poul Larsen og Hustru af Ødis. Købmand Kristian Schønnemann af Vonsild.",
        "translation": "Birth #151, 14 October 1917 at Dyrehavegårdsvej 33, Kolding: Poul Andreas Larsen, son of coachman Carl Gustav Larsen and Anna Johanne Schønnemann (wed in Bramdrup 2 Nov 1916), with Ødis grandparents and merchant Kristian Schønnemann as godparents."
    },
    "scans/sn_1914F_girls_p187.jpg": {
        "highlights": [
            {
                "label": "12 May 1919 — Karen Marie Hørlyk birth (#61)",
                "x": 15,
                "y": 39,
                "w": 73,
                "h": 12
            }
        ],
        "original": "61. | 1919. 12 Maj. | Kolding. Aagade 3. | Karen Marie Hørlyk. | Murersvend Laurids Hørlyk og Hustru Jensine Marie Jensen. 29 Aar. Viede i Øse 8 Maj 1914. | 1919. 29 Juni. | Forældrene; Murer Kristian Jensen af Agtrup.",
        "translation": "Birth #61, 12 May 1919 at Aagade 3, Kolding: Karen Marie Hørlyk, daughter of journeyman mason Laurids Hørlyk and Jensine Marie Jensen (age 29), baptized 29 June with mason Kristian Jensen of Agtrup as godfather."
    },
    "scans/ft1921_langelinie_carl.jpg": {
        "highlights": [
            {
                "label": "Carl Gustav Larsen, son Poul & Anne Marie Fredslund",
                "x": 16,
                "y": 43,
                "w": 82,
                "h": 8
            }
        ],
        "original": "1 | Carl Larsen | M | 14/9 1891 | E | Aastrup, Slesvig | Arbejdsmand — 2 | Poul Larsen | M | 14/10 1917 | Kolding | Søn — 3 | Anne Marie Fredslund | K | 16/10 1894 | Maltbæk | Husbestyrerinde",
        "translation": "1921 Kolding census (Langelinie): widower Carl Larsen (b. 14 Sep 1891, Åstrup) with 3-year-old son Poul Larsen and housekeeper Anne Marie Fredslund, seven months before their September 1921 marriage."
    },
    "scans/ft1921_oedis_paul.jpg": {
        "highlights": [
            {
                "label": "Family #15 — Poul, Mathilde & Anna Larsen in Ødis",
                "x": 16,
                "y": 62,
                "w": 83,
                "h": 8
            }
        ],
        "original": "58 | 15 | Poul Larsen | M | 4/1 1866 | G | 1912 | Husfader | Husmand — Mathilde Larsen | K | 13/6 1863 | G | Husmoder — Anna Larsen | K | U | Datter",
        "translation": "1921 Ødis census (Family #15): smallholder Poul Larsen (b. 4 Jan 1866), wife Mathilde Larsen (b. 13 Jun 1863), and unmarried daughter Anna Larsen (b. 19 Sep 1898)."
    },
    "scans/ft1921_aagade3.jpg": {
        "highlights": [
            {
                "label": "2. Sal — Lauritz, Marie, Erna, Aage & Karen Hørlyk",
                "x": 15,
                "y": 40,
                "w": 83,
                "h": 11
            },
            {
                "label": "Stuen — Aunt Augusta Hørlyk (shopkeeper)",
                "x": 15,
                "y": 30,
                "w": 83,
                "h": 4
            }
        ],
        "original": "Stuen | Augusta Hørlyk | K | 16 Januar [1888/89] | U | Jernhyt | Detailhandlerske — 2 Sal | Lauritz Hørlyk | M | 13/2 1880 | Hammelev Sogn | 1906 | Murersv.; Marie Hørlyk | 3/6 1889 | Dybe; Erna (1914); Aage (1917); Karen Hørlyk | 12/5 1919 | Kolding",
        "translation": "1921 Kolding census for Ågade 3: Aunt Augusta Hørlyk runs a shop on the ground floor while Lauritz, Marie, Erna, Aage, and little Karen live upstairs on the second floor."
    },
    "scans/sn_1923_laurits.jpg": {
        "highlights": [
            {
                "label": "30 May 1923 — Laurits Larsen birth (#84, Langelinie 12)",
                "x": 15,
                "y": 28,
                "w": 73,
                "h": 12
            }
        ],
        "original": "84. | 1923. 30 Maj. | Kolding. Langelinie 12. | Laurits Larsen. | Arbejdsmand Carl Gustav Larsen og Hustru Anne Marie Junker Fredslund, 28 Aar. Viede i Søndervang Kirkesal 9 Sptbr. 1921.",
        "translation": "Birth #84, 30 May 1923 at Langelinie 12, Kolding: Laurits Larsen, naming parents Carl Gustav Larsen and Anne Marie Junker Fredslund (aged 28, confirming 15 May 1895) and their 9 September 1921 wedding at Søndervang Kirkesal."
    },
    "scans/kk_1931_bent.jpg": {
        "highlights": [
            {
                "label": "27 Aug 1931 — Bent Hørlyk birth (#85, Aagade 3)",
                "x": 18,
                "y": 61,
                "w": 68,
                "h": 12
            }
        ],
        "original": "85 | 1931, 27. August | Kolding Kristkirkes Sogn, Aagade 3 st. | Bent Hørlyk | Murer Laurids Hørlyk, f. 13/2 1880, og Hstr. Jensine Marie Jensen, f. 3/6 1889. Viet i Øse 8/5 1914. | Ugift Husassistent Erna Guldberg Hørlyk; Ugift Aage Hørlyk; Forældrene.",
        "translation": "Birth #85, 27 August 1931 at Aagade 3 st., Kolding: Bent Hørlyk, baptized 1 November 1931 in Kristkirken with eldest sister Erna Guldberg Hørlyk, brother Aage, and parents as godparents."
    },
    "scans/ft1940_borgergade_p80.jpg": {
        "highlights": [
            {
                "label": "Paul Larsen (74, old-age pensioner, Borgergade 10)",
                "x": 14,
                "y": 43,
                "w": 86,
                "h": 6
            }
        ],
        "original": "Larsen | Paul | 4/1 66 | Ladby, Odense Amt | dansk | Aldersrente",
        "translation": "1940 Kolding census for Borgergade 10: 74-year-old retired pensioner Paul Larsen (born 4 January 1866 in Ladby, Funen), living in the same building as his son Carl Gustav and grandson Poul."
    },
    "scans/ft1940_aagade_p6.jpg": {
        "highlights": [
            {
                "label": "Lauritz & Marie Hørlyck household (Karen, chocolate shop)",
                "x": 13,
                "y": 43,
                "w": 87,
                "h": 19
            }
        ],
        "original": "Hørlyck, Lauritz | 13/2 1880 | Hammelev | Murer og Detailist — Marie Jensine | 3/6 1889 | Dybe — Erna Guldberg (1914) — Karen Marie | 12/5 1919 | Kolding | Ekspeditrice — Elna (1923); Ejgil Kristian (1921); Bent (27/8 1931)",
        "translation": "1940 Kolding census for Ågade 3: Lauritz and Marie Hørlyck with five children at home, listing 21-year-old Karen Marie as a shop clerk (Ekspeditrice) and brother Ejgil as apprentice mason."
    },
    "scans/ft1940_borgergade_p78.jpg": {
        "highlights": [
            {
                "label": "Carl Gustav Larsen & barber Poul Andreas (Borgergade 10)",
                "x": 14,
                "y": 43,
                "w": 86,
                "h": 17
            }
        ],
        "original": "Larsen, Carl Gustav | 14/9 91 | Aastrup | Arbejdsmand — Anne Marie | Maltbæk — Poul Andreas | 14/10 1917 | Kolding | Barber — Laurits (30/5 23, Bud); Helga (1926); Lydia (1929)",
        "translation": "1940 Kolding census for Borgergade 10: Carl Gustav and Anne Marie Larsen with children Poul Andreas (aged 23, barber), Laurits, Helga, and Lydia."
    },
    "scans/kk_1940F_girls_p43.jpg": {
        "highlights": [
            {
                "label": "21 Apr 1942 — Lis Hørlyk Larsen birth (#49, Kærmindevej 21)",
                "x": 16,
                "y": 55,
                "w": 66,
                "h": 13
            }
        ],
        "original": "49 | 1942, 21. April | Kolding Kristkirkes Sogn, Kærmindevej 21 | Lis Hørlyk Larsen. | Barbermester Poul Andreas Larsen, f. 14/10 1917, og Hstr. Karen Marie Hørlyk, f. 12/5 1919. Viet i Kolding Immanuelskirke 14/12 1941.",
        "translation": "Birth #49, 21 April 1942 at Kærmindevej 21, Kolding: Lis Hørlyk Larsen, daughter of master barber Poul Andreas Larsen and Karen Marie Hørlyk (married 14 December 1941 at Kolding Immanuelskirke), baptized 25 May 1942."
    }
};

  // Archival photographs from the family book about Poul and Karen (story/*.jpg)
  const FAMILY_PHOTOS = [
    {
      id: 'photo_portrait',
      src: 'story/portrait.jpg',
      thumb: 'story/portrait.jpg',
      title: 'Atelier portrait from the Borgergade page',
      dateDisplay: 'ca. 1930s',
      year: 1934,
      kind: 'photo',
      kindLabel: 'Family photograph',
      parish: 'Kolding (Family book)',
      branch: 'larsen',
      grade: 'C',
      peopleIds: ['carl_gustav_larsen', 'poul_larsen'],
      summary: 'Studio portrait of a couple and five children placed on the Borgergade chapter page in the family book. The identities of the seven family members remain an open family question.'
    },
    {
      id: 'photo_gathering',
      src: 'story/gathering.jpg',
      thumb: 'story/gathering.jpg',
      title: 'Six relatives in the parlor',
      dateDisplay: 'ca. 1940s',
      year: 1941,
      kind: 'photo',
      kindLabel: 'Family photograph',
      parish: 'Kolding (Family book)',
      branch: 'root',
      grade: 'C',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Opening photograph on the first page of the family book about Poul and Karen — six well-dressed adults standing together indoors. Uncaptioned in the original album.'
    },
    {
      id: 'photo_barber',
      src: 'story/barber.jpg',
      thumb: 'story/barber.jpg',
      title: 'Poul’s barbershop in Gesten',
      dateDisplay: 'ca. 1948–1955',
      year: 1950,
      kind: 'photo',
      kindLabel: 'Family photograph',
      parish: 'Gesten, Ribe Amt',
      branch: 'root',
      grade: 'C',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Poul Andreas Larsen in his white barber’s coat inside his main-street salon in Gesten, complete with tall stove, chrome chairs, tonic bottles, and an aquarium.'
    },
    {
      id: 'photo_sisters',
      src: 'story/sisters.jpg',
      thumb: 'story/sisters.jpg',
      title: 'Two young women in close portrait',
      dateDisplay: 'ca. 1950s',
      year: 1954,
      kind: 'photo',
      kindLabel: 'Family photograph',
      parish: 'Gesten / Kolding (Family book)',
      branch: 'root',
      grade: 'C',
      peopleIds: ['sisters_lis_jytte', 'karen_horlyk'],
      summary: 'Studio portrait of two young women leaning their heads together, preserved without caption in the Gesten section of the family book.'
    },
    {
      id: 'photo_kiosk',
      src: 'story/kiosk.jpg',
      thumb: 'story/kiosk.jpg',
      title: 'The kiosk on Sct. Jørgens Gade',
      dateDisplay: '1955–1985',
      year: 1958,
      kind: 'photo',
      kindLabel: 'Family photograph',
      parish: 'Sct. Jørgens Gade 33, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Poul and Karen’s basement corner kiosk at Sct. Jørgens Gade 33 & Vesterbrogade — opened 6 December 1955 and run for nearly thirty years with newspapers, chocolate, lottery slips, and a rotary payphone booth.'
    },
    {
      id: 'photo_sct_joergens_gade_1970s',
      src: 'story/sct-joergens-gade-1970s.jpg',
      thumb: 'story/sct-joergens-gade-1970s.jpg',
      title: 'Sct. Jørgens Gade in the 1970s',
      dateDisplay: '1970s',
      year: 1973,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Sct. Jørgens Gade & Vesterbrogade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: '1970s street view down Sct. Jørgens Gade at the Vesterbrogade intersection (unknown photographer, Kolding Stadsarkiv). Shows the rusticated corner building with Poul and Karen’s vertical KIOSK sign on the left, the corner bakery & ice-cream shop (Brød og Kager / Premier Is) across the crossing, a grocer (Købmand) diagonally opposite, and Kolding By- og Amtssygehus in the background.',
      parsedText: {
        original: 'Sct. Jørgens Gade i 1970’erne. På billedet ses bl.a. flere kiosker/købmænd. I baggrunden anes Kolding By- og Amtssygehus. Ukendt fotograf. (Kolding Stadsarkiv)',
        translation: 'Sct. Jørgens Gade in the 1970s, showing several kiosks and grocers with Kolding By- og Amtssygehus visible in the background (unknown photographer, Kolding Stadsarkiv).\n\nOn the left corner, the alternating brick quoins and vertical KIOSK sign match Poul and Karen’s basement kiosk at Sct. Jørgens Gade 33. Across Vesterbrogade sits the corner bakery and ice-cream shop (Brød og Kager / Premier Is), and diagonally opposite in the right foreground stands the corner grocer (Købmand), matching the neighborhood recalled in the family book.'
      },
      highlights: [
        { label: 'Sct. Jørgens Gade 33 — KIOSK sign & rusticated corner', x: 12, y: 26, w: 6, h: 31 },
        { label: 'Vesterbrogade corner — Brød og Kager (Adsbøls) & Premier Is', x: 47, y: 33, w: 23, h: 22 },
        { label: 'Diagonally opposite — Købmand (grocer’s shop)', x: 71, y: 25, w: 25, h: 35 },
        { label: 'Background — Kolding By- og Amtssygehus', x: 18.5, y: 36, w: 8.5, h: 15 }
      ],
      archiveUrl: 'https://koldingstadsarkiv.dk/',
      citation: '1970s · Kolding Stadsarkiv · Unknown photographer'
    },
    {
      id: 'photo_table',
      src: 'story/table.jpg',
      thumb: 'story/table.jpg',
      title: 'Coffee table by the window',
      dateDisplay: 'ca. 1960s',
      year: 1965,
      kind: 'photo',
      kindLabel: 'Family photograph',
      parish: 'Kolding (Family book)',
      branch: 'root',
      grade: 'C',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Five adults gathered around a candlelit coffee table in front of a broad window, preserved in the kiosk chapter of the family book.'
    },
    {
      id: 'photo_woman',
      src: 'story/woman.jpg',
      thumb: 'story/woman.jpg',
      title: 'Outdoor portrait from the family book',
      dateDisplay: 'ca. 1970s',
      year: 1974,
      kind: 'photo',
      kindLabel: 'Family photograph',
      parish: 'Kolding (Family book)',
      branch: 'root',
      grade: 'C',
      peopleIds: ['karen_horlyk'],
      summary: 'Warm outdoor portrait of a woman resting her cheek on her hand from the final chapter of the family book.'
    },

    // =========================================================================
    // ARCHIVAL PORTRAITS, KOLDING & GESTEN STREETS, ANCESTRAL FARMS & CHURCHES
    // =========================================================================
    {
      id: 'archive_halk_langmose',
      src: 'story/archive/halk-langmose.jpg',
      thumb: 'story/archive/halk-langmose.jpg',
      title: 'Langmose freehold estate in Halk',
      dateDisplay: 'Halkvej 140',
      year: 1663,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Langmose, Halk Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['simon_knudsen_ytzen', 'ingeborg_hansdatter_boysen', 'ingeborg_simonsdatter', 'knud_hansen_1580'],
      summary: 'Classical white manor house of Langmose (Halkvej 140) seen down its 280-meter tree-lined avenue, with “LANGMOSE” inscribed above the entrance. Home of frimand Simon Knudsen (Ytzen), whose ancient freehold privileges King Frederik III confirmed in 1663.',
      parsedText: {
        original: 'Halk. Langmose (B17498, Museum Sønderjyllands Mediearkiv): Stilfuldt i klassicistisk stil ligger stuehuset på Langmose for enden af en 280 m lang allé.',
        translation: 'Langmose estate at Halkvej 140 in Halk Sogn (Museum Sønderjylland, B17498). Acquired by Knud Hansen by 1598 and inherited by his son Simon Knudsen (Ytzen), who wed Ingeborg Hansdatter in 1661 and received royal freehold confirmation from King Frederik III in 1663.'
      },
      highlights: [
        { label: 'LANGMOSE inscription above the classical entrance', x: 36, y: 29, w: 28, h: 25 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/5468328',
      citation: 'Halkvej 140 · Museum Sønderjyllands Mediearkiv (B17498)'
    },
    {
      id: 'archive_halk_kirke_interior',
      src: 'story/archive/halk-kirke-interior-1925.jpg',
      thumb: 'story/archive/halk-kirke-interior-1925.jpg',
      title: 'Halk Kirke interior & 1675 altar',
      dateDisplay: '1925–1930',
      year: 1675,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Halk Kirke, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['simon_knudsen_ytzen', 'ingeborg_hansdatter_boysen', 'ingeborg_simonsdatter'],
      summary: 'Interior of Halk Kirke looking toward the altar where Simon Knudsen & Ingeborg Hansdatter wed on 19 Feb 1661, and where Simon’s 1675 brass altar candlesticks engraved “Simon Ytzen Langmos 1675” still stand.',
      parsedText: {
        original: 'Halk Kirke, interiør, 1925–1930 (B21029, Historie Haderslev). På alteret står messinglysestager skænket i 1675 med indskriften ”Simon Ytzen Langmos 1675”.',
        translation: 'Postcard view down the nave of Halk Kirke toward the Renaissance pulpit and altar (Historie Haderslev, B21029, 1925–1930). In 1675 frimand Simon Knudsen (Ytzen) of Langmose donated the engraved brass altar candlesticks still standing on this altar.'
      },
      highlights: [
        { label: 'Halk Kirke altar — standing site of Simon Ytzen’s 1675 candlesticks', x: 43, y: 40, w: 17, h: 26 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/6975450',
      citation: '1925–1930 · Historie Haderslev (B21029)'
    },
    {
      id: 'archive_vandborg_guldbjerg',
      src: 'story/archive/vandborg-guldbjerg-1950.jpg',
      thumb: 'story/archive/vandborg-guldbjerg-1950.jpg',
      title: 'Guldbjerg Farm (Knakkervej 30), Vandborg',
      dateDisplay: '1946 (owned 1847–1871)',
      year: 1856,
      kind: 'photo',
      kindLabel: 'Archival painting',
      parish: 'Guldbjerg, Vandborg Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['jens_pedersen_nerup', 'ane_marie_simonsdatter', 'christen_guldberg_jensen', 'niels_guldberg_jensen'],
      summary: 'Oil painting of Guldbjerg Farm (Knakkervej 30, Matrikel 26a) painted 18 June 1946 by J. D. Flansmose. Local archive ownership records (A943) prove Jens Pedersen Nerup owned and farmed this property from 1847 to 1871 — where twins Christen Guldberg & Niels were born on 15 Dec 1856.',
      parsedText: {
        original: 'Knakkervej 30, Guldbjerg i Vandborg Sogn — maleri af J. D. Flansmose, 18-6-1946 (B3563). Matrikel 26a-historik (A943): ”9. Jens Pedersen, 1847–71.” (Lokalhistorisk Arkiv for Klinkby og Omegn)',
        translation: 'Oil painting of Guldbjerg Farm on Knakkervej 30 in Vandborg Sogn, signed J. D. Flansmose, 18 June 1946 (Klinkby Lokalarkiv B3563). The farm’s 1787–2009 ownership ledger (A943) lists Jens Pedersen (Nerup) as owner #9 from 1847 to 1871 — spanning the twin birth of Christen Guldberg Jensen and Niels on 15 December 1856.'
      },
      highlights: [
        { label: 'Guldbjerg farmhouse & barns on Knakkervej 30 (owned by Jens Pedersen 1847–1871)', x: 34, y: 40, w: 52, h: 21 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/2405205',
      citation: '1946 / 1950 · Lokalhistorisk Arkiv for Klinkby og Omegn (B3563 & A943)'
    },
    {
      id: 'archive_vandborg_kirke',
      src: 'story/archive/vandborg-kirke-1925.jpg',
      thumb: 'story/archive/vandborg-kirke-1925.jpg',
      title: 'Vandborg Kirke & poorhouse',
      dateDisplay: '1920–1930',
      year: 1857,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Vandborg Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['christen_guldberg_jensen', 'niels_guldberg_jensen', 'jens_pedersen_nerup', 'ane_marie_simonsdatter'],
      summary: 'Panoramic 1920s view of Vandborg Kirke (with the old parish poorhouse “Asylet” on the right), where twins Christen and Niels of Guldbjerg were brought to church on Palm Sunday, 5 April 1857.',
      parsedText: {
        original: 'Vandborg Kirke, 1920–1930. Til højre Vandborg Fattighus, også kaldet Asylet. (B15666, Lokalhistorisk Arkiv for Klinkby og Omegn)',
        translation: 'Vandborg Kirke in West Jutland (1920–1930, Klinkby Lokalarkiv B15666), the parish church where twins Christen Guldberg Jensen and Niels were presented on Palm Sunday 1857 and where Niels was buried in November 1858.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5719812',
      citation: '1920–1930 · Lokalhistorisk Arkiv for Klinkby og Omegn (B15666)'
    },
    {
      id: 'archive_kolstrup_kirke',
      src: 'story/archive/kolstrup-kirke-1930.jpg',
      thumb: 'story/archive/kolstrup-kirke-1930.jpg',
      title: 'Kølstrup Kirke on Funen',
      dateDisplay: 'ca. 1930–1935',
      year: 1866,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Kølstrup Sogn, Odense Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['lars_povelsen_1807', 'kirstine_hansdatter_1808', 'mette_cathrine_larsen', 'paul_larsen_1866'],
      summary: 'Two views of Kølstrup Kirke near Kerteminde on Funen (photo: Jens Larsen, ca. 1930–35) — the parish church for four generations of the Larsen line in Ladby from 1774 through Lars Povlsen’s burial in 1895.',
      parsedText: {
        original: '2 billeder af Kølstrup Kirke, ca. 1930–35. Fotograf: Jens Larsen. (B133, Kølstrup Sogns Lokalhistoriske Arkiv)',
        translation: 'Two archival views of Kølstrup Kirke on Funen (ca. 1930–1935, Kølstrup Lokalarkiv B133), where Ladby tailor Lars Povlsen was baptized in 1808, married four times, and buried in 1895, and where his grandson Poul Larsen was baptized in 1866.'
      },
      archiveUrl: 'https://arkiv.dk/vis/855869',
      citation: 'ca. 1930–1935 · Kølstrup Sogns Lokalhistoriske Arkiv (B133)'
    },
    {
      id: 'archive_kracklinge_kyrka',
      src: 'story/archive/kracklinge-kyrka-1937.jpg',
      thumb: 'story/archive/kracklinge-kyrka-1937.jpg',
      title: 'Kräcklinge kyrka bell tower, Sweden',
      dateDisplay: '1937',
      year: 1890,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Kräcklinge, Örebro län, Sweden',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['mathilde_gustavsdatter', 'paul_larsen_1866', 'carl_gustav_larsen'],
      summary: 'The 1640s wooden bell tower (klockstapeln) of medieval Kräcklinge kyrka in Närke, Sweden, photographed in 1937 by Bertil Waldén. Mathilde Gustavsdotter’s Swedish home parish — whose pastor issued the parish certificate noted on her 24 Oct 1891 wedding in Åstrup.',
      parsedText: {
        original: 'Kräcklinge kyrka, klockstapeln, 1937. Fotograf: Bertil Waldén. Riksantikvarieämbetet / Kulturmiljöbild (16000200046698).',
        translation: 'The detached 17th-century timber bell tower at Kräcklinge kyrka in Lekeberg, Närke, Sweden (Bertil Waldén, 1937, Swedish National Heritage Board). Over 500 km northeast of Kolding, this was the home parish of Mathilde Gustavsdotter before she emigrated to Southern Jutland.'
      },
      archiveUrl: 'https://commons.wikimedia.org/wiki/File:Kr%C3%A4cklinge_kyrka_-_KMB_-_16000200046698.jpg',
      citation: '1937 · Bertil Waldén · Riksantikvarieämbetet (KMB)'
    },
    {
      id: 'archive_aastrup_kirke',
      src: 'story/archive/aastrup-kirke-1905.jpg',
      thumb: 'story/archive/aastrup-kirke-1905.jpg',
      title: 'Åstrup Kirke near Haderslev',
      dateDisplay: '1900–1910',
      year: 1891,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Åstrup Sogn, Haderslev Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['paul_larsen_1866', 'mathilde_gustavsdatter', 'carl_gustav_larsen'],
      summary: 'Turn-of-the-century postcard of Åstrup Kirke (Aastrup Allé 23), where Funen coachman Poul Larsen married Swedish-born Mathilde Gustavsdotter and baptized infant Carl Gustav on 24 October 1891.',
      parsedText: {
        original: 'Tegning af Aastrup Kirke, Aastrup Allé 23, 1900–1910. Postkort. (B13261, Historie Haderslev)',
        translation: 'Postcard illustration of Åstrup Kirke near Haderslev (1900–1910, Historie Haderslev B13261), where Poul Larsen and Mathilde Gustavsdotter wed on 24 October 1891 with a parish certificate from Kräcklinge, Sweden.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5680095',
      citation: '1900–1910 · Historie Haderslev (B13261)'
    },
    {
      id: 'archive_jernhyt_1900',
      src: 'story/archive/jernhyt-1900.jpg',
      thumb: 'story/archive/jernhyt-1900.jpg',
      title: 'Jernhyt village street & smithy',
      dateDisplay: '1900',
      year: 1900,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Jernhyt, Hammelev Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'augusta_horlyk', 'laurits_horlyk_1853', 'maren_iversen_1854'],
      summary: 'The thatched grocer’s shop (K. Nissen, Jernhytvej 30), horse wagon, and old village smithy in Jernhyt in 1900 — Laurids Hørlyk’s birthplace (1880), photographed six years before he moved north across the border to Kolding.',
      parsedText: {
        original: 'K. Nissen, købmandsforretning, Jernhytvej 30, Jernhyt, år 1900. Bygningen overfor til højre er den gamle smedie. (B6354, Lokalhistorisk Arkiv for Vojens-området)',
        translation: 'Village scene in Jernhyt, Hammelev parish in 1900 — then part of Prussian Schleswig (Vojens Lokalarkiv B6354). Shows K. Nissen’s thatched country store, horse cart, and the old smithy in the village where Laurids (1880) and Augusta Hørlyk (1889) were born.'
      },
      archiveUrl: 'https://arkiv.dk/vis/1150348',
      citation: '1900 · Lokalhistorisk Arkiv for Vojens-området (B6354)'
    },
    {
      id: 'archive_brakker_1925',
      src: 'story/archive/brakker-1925.jpg',
      thumb: 'story/archive/brakker-1925.jpg',
      title: 'Views of Brakker village',
      dateDisplay: '1920–1930',
      year: 1901,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Brakker, Øster Starup / Egtved',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['johanne_jensdatter_1829', 'jens_pedersen_1826', 'maren_jensen_1864'],
      summary: 'Four-panel 1920s postcard of Brakker showing the cooperative store (Brugs), village smithy, Brakkergård, and Brakker school — the community where widowed homeowner Johanne (“Hanne”) Jensdatter lived until her death on 9 June 1901.',
      parsedText: {
        original: 'Partier fra Brakker, 1920–1930: Brakker brugs (Brakkervej 30), Brakker smedie (Brakkervej 34), Brakkergård (Brakkervej 33) og Brakker skole. (B367, Øster Starup Lokalarkiv)',
        translation: 'Multi-view postcard of Brakker in the 1920s (Øster Starup Lokalarkiv B367): the local co-op store, smithy, Brakkergård, and school in the village where Johanne Jensdatter lived after the death of shopkeeper-smallholder Jens Pedersen Stagelund.'
      },
      archiveUrl: 'https://arkiv.dk/vis/3408817',
      citation: '1920–1930 · Øster Starup Lokalarkiv (B367)'
    },
    {
      id: 'archive_kolding_aagade_1914',
      src: 'story/archive/kolding-aagade-1914.jpg',
      thumb: 'story/archive/kolding-aagade-1914.jpg',
      title: 'Ågade newly built with railway tracks',
      dateDisplay: 'ca. 1914–1918',
      year: 1915,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Ågade, Kolding',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'augusta_horlyk', 'karen_horlyk', 'erna_horlyk', 'aage_horlyk'],
      summary: 'Ågade freshly built by master mason Chr. Jensen (“to keep work for his best journeymen”), with Kolding Sydbaner railway tracks running right outside the front doors. The white gabled house at far left is Ågade 3 — where Laurids & Jensine Marie raised six children.',
      parsedText: {
        original: 'Kolding. Ågade, ca. 1914–1918. Fotograf: Burcharth, Kolding. Alle ejendommene er bygget af murermester Chr. Jensen, Kolding. Bygget for egen regning, for at holde arbejde til de bedste svende. (B3855, Kolding Stadsarkiv)',
        translation: 'Ågade in Kolding ca. 1914–1918, photographed by Burcharth (Kolding Stadsarkiv B3855). Archive notes reveal master mason Chr. Jensen built the entire row on his own account to keep work for his best bricklayers — right as journeyman mason Laurids Hørlyk moved his young family into Ågade 3 (the white gabled house on the left) facing the Kolding Sydbaner tracks.'
      },
      highlights: [
        { label: 'Ågade 3 — White gabled house where the Hørlyk family lived', x: 4, y: 40, w: 25, h: 31 },
        { label: 'Kolding Sydbaner railway tracks running along Ågade', x: 1, y: 68, w: 97, h: 17 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/2443880',
      citation: 'ca. 1914–1918 · Burcharth · Kolding Stadsarkiv (B3855)'
    },
    {
      id: 'archive_kolding_dyrehavegaardsvej_1916',
      src: 'story/archive/kolding-dyrehavegaardsvej-1916.jpg',
      thumb: 'story/archive/kolding-dyrehavegaardsvej-1916.jpg',
      title: 'Dyrehavegårdsvej as a gravel road',
      dateDisplay: '1916',
      year: 1916,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Dyrehavegårdsvej, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['poul_larsen', 'carl_gustav_larsen', 'anna_johanne_schjonnemann'],
      summary: 'Dyrehavegårdsvej in Kolding in 1916 while still an unpaved gravel road — photographed one year before Poul Andreas Larsen was born at Dyrehavegårdsvej 33 on 14 October 1917.',
      parsedText: {
        original: 'Kolding. Dyrehavegårdsvej mens den endnu var grusvej, set fra nord, 1916. Den lyse ejendom for enden af gaden ligger på hjørnet af Mazantigade og Fynsvej og husede både købmand (Flø Nielsen), slagter og frisør. (B3990, Kolding Stadsarkiv)',
        translation: 'Dyrehavegårdsvej looking south in 1916 while still a tree-lined gravel lane (Kolding Stadsarkiv B3990). One year later, coachman Carl Gustav Larsen and Anna Johanne Schjønnemann welcomed their son Poul Andreas at Dyrehavegårdsvej 33.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2230608',
      citation: '1916 · Kolding Stadsarkiv (B3990)'
    },
    {
      id: 'archive_hammelev_kirke',
      src: 'story/archive/hammelev-kirke-1930.jpg',
      thumb: 'story/archive/hammelev-kirke-1930.jpg',
      title: 'Hammelev Bygade & Hammelev Kirke',
      dateDisplay: 'ca. 1930',
      year: 1929,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Hammelev Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'laurits_horlyk_1853', 'cathrine_marie_christensdatter', 'nis_nissen_brorsbol', 'lucia_maria_ravn'],
      summary: 'Two-panel postcard of Hammelev Bygade and Hammelev Kirke ca. 1930 — the parish church of the Hørlyk, Ravn, and Nissen families across two centuries.',
      parsedText: {
        original: 'Partier fra Hammelev. To motiver: Hammelev Bygade og Hammelev Kirke, postkort o. 1930. (B12087, Lokalhistorisk Arkiv for Vojens-området)',
        translation: 'Postcard showing Hammelev main street and Hammelev Kirke around 1930 (Vojens Lokalarkiv B12087). Here Cathrine Marie’s 1816 obituary first recorded her grandchildren “all called Hørlyk”, and here Nis Nissen and Lucia Maria Ravn married in 1807.'
      },
      archiveUrl: 'https://arkiv.dk/vis/1149799',
      citation: 'ca. 1930 · Lokalhistorisk Arkiv for Vojens-området (B12087)'
    },
    {
      id: 'archive_kolding_munkegade_1930',
      src: 'story/archive/kolding-munkegade-1930.jpg',
      thumb: 'story/archive/kolding-munkegade-1930.jpg',
      title: 'Munkegade looking toward Klostergade',
      dateDisplay: 'ca. 1930',
      year: 1930,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Munkegade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['karen_horlyk', 'poul_larsen'],
      summary: 'Rooftop view down Munkegade toward Klostergade around 1930 — the Kolding shopping street where Karen worked behind the counter of a small chocolate shop and caught the eye of young barber Poul.',
      parsedText: {
        original: 'Kolding. Munkegade set mod Klostergade, omkring 1930. (B2983, Kolding Stadsarkiv)',
        translation: 'Elevated view along Munkegade toward Klostergade in Kolding, ca. 1930 (Kolding Stadsarkiv B2983). Karen Marie Hørlyk worked in a chocolate shop along this street in 1940 while Poul Larsen cut hair nearby.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2446645',
      citation: 'ca. 1930 · Kolding Stadsarkiv (B2983)'
    },
    {
      id: 'archive_kolding_borgergade_1940',
      src: 'story/archive/kolding-borgergade-1940.jpg',
      thumb: 'story/archive/kolding-borgergade-1940.jpg',
      title: 'Borgergade in Kolding',
      dateDisplay: '1935–1945',
      year: 1940,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Borgergade, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['poul_larsen', 'carl_gustav_larsen', 'paul_larsen_1866', 'laurits_larsen_1923'],
      summary: 'Gas-lit houses along Borgergade (1A–1D) photographed 1935–1945 — the street where three generations of the Larsen family (grandfather Poul 74, Carl Gustav, Poul 23, and half-brother Laurits upstairs) lived at Borgergade 10.',
      parsedText: {
        original: 'Kolding. Borgergade 1A efterfulgt af 1B, 1C og 1D, 1935–1945. Den bagerste bygning er Døtreskolen. (B2511, Kolding Stadsarkiv)',
        translation: 'Borgergade in Kolding, 1935–1945 (Kolding Stadsarkiv B2511). Carl Gustav Larsen appeared in the Kolding directory at Borgergade 10 from 1929 onward, living on the first floor with his budgerigar while son Laurits and Ida lived upstairs.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2446312',
      citation: '1935–1945 · Kolding Stadsarkiv (B2511)'
    },
    {
      id: 'archive_kolding_aagade_1940',
      src: 'story/archive/kolding-aagade-1940.jpg',
      thumb: 'story/archive/kolding-aagade-1940.jpg',
      title: 'Railway tracks along Ågade in 1940',
      dateDisplay: 'Mar 1940',
      year: 1940,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Ågade, Kolding',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'karen_horlyk', 'bent_horlyk'],
      summary: 'Kolding Sydbaner’s rail yard running straight along Ågade in March 1940 — the same year Karen (21) and young brother Bent (8) are listed at Ågade 3 in the November 1940 census.',
      parsedText: {
        original: 'Kolding. Kolding Sydbaners sporanlæg langs Ågade, Marts 1940. Husene bagest ligger mellem Ågade og Kolding Å. (B6678, Kolding Stadsarkiv)',
        translation: 'Kolding Sydbaner railway sidings along Ågade in March 1940 (Kolding Stadsarkiv B6678), looking toward the row of houses backing onto Kolding Å where the Hørlyk family lived.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2447379',
      citation: 'Mar 1940 · Kolding Stadsarkiv (B6678)'
    },
    {
      id: 'archive_horlyck_1941_man',
      src: 'story/archive/horlyck-kolding-1941-man.jpg',
      thumb: 'story/archive/horlyck-kolding-1941-man.jpg',
      title: 'Candidate portrait: “Hørlyck” (Kolding, 1941)',
      dateDisplay: '1941',
      year: 1941,
      kind: 'photo',
      kindLabel: 'Archival portrait',
      parish: 'Kolding (Knudsen og Jochumsen)',
      branch: 'horlyk',
      grade: 'C',
      peopleIds: ['laurids_horlyk_1880'],
      summary: 'Unconfirmed candidate portrait for master mason Laurids Hørlyk (age 61 in 1941): studio portrait “Kolding. Hørlyck” (B9144) by Knudsen og Jochumsen, cataloged consecutively beside confirmed daughter Erna Hørlyck (B9143) and “Fru Hørlyck” (B9145). Note: Ruth Hørlyck of Konsul Grausgade 39 also sat in 1941 (B9146–B9147), so family confirmation is needed.',
      parsedText: {
        original: 'Kolding. Hørlyck, 1941. Fotograf: Knudsen og Jochumsen. Størrelse 5,8 × 4,9 cm. (B9144, Kolding Stadsarkiv)',
        translation: 'Studio portrait labeled “Kolding. Hørlyck” (1941, Knudsen og Jochumsen, Kolding Stadsarkiv B9144). The sitter’s apparent age (~60) and archive sequence right beside Erna Hørlyck (B9143) make him a strong candidate for Laurids Hørlyk (b. 1880), pending family confirmation against the Konsul Grausgade Hørlyck household.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438495',
      citation: '1941 · Knudsen og Jochumsen · Kolding Stadsarkiv (B9144)'
    },
    {
      id: 'archive_horlyck_1941_fru',
      src: 'story/archive/horlyck-kolding-1941-fru.jpg',
      thumb: 'story/archive/horlyck-kolding-1941-fru.jpg',
      title: 'Candidate portrait: “Fru Hørlyck” (Kolding, 1941)',
      dateDisplay: '1941',
      year: 1941,
      kind: 'photo',
      kindLabel: 'Archival portrait',
      parish: 'Kolding (Knudsen og Jochumsen)',
      branch: 'jensen',
      grade: 'C',
      peopleIds: ['jensine_marie_jensen'],
      summary: 'Unconfirmed candidate portrait for Jensine Marie Hørlyk née Jensen (age 52 in 1941): companion portrait “Kolding. Fru Hørlyck” (B9145) taken at the same 1941 studio session as B9144 by Knudsen og Jochumsen. Awaits family confirmation.',
      parsedText: {
        original: 'Kolding. Fru Hørlyck, 1941. Fotograf: Knudsen og Jochumsen. Størrelse 5,8 × 4,7 cm. (B9145, Kolding Stadsarkiv)',
        translation: 'Companion 1941 studio portrait labeled “Kolding. Fru Hørlyck” (Knudsen og Jochumsen, Kolding Stadsarkiv B9145). Candidate portrait for Jensine Marie Jensen (b. 1889), awaiting confirmation by Jytte or Lena.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438496',
      citation: '1941 · Knudsen og Jochumsen · Kolding Stadsarkiv (B9145)'
    },
    {
      id: 'archive_kolding_kaermindevej_1941',
      src: 'story/archive/kolding-kaermindevej-1941.jpg',
      thumb: 'story/archive/kolding-kaermindevej-1941.jpg',
      title: 'Kærmindevej 16 (“Fremtiden”)',
      dateDisplay: '17 Dec 1941',
      year: 1941,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Kærmindevej, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Kærmindevej in Kolding photographed in December 1941 — four months before Lis was born (21 Apr 1942), along the garden-society street where barber Poul Larsen and Karen began married life (1943–1946 directories).',
      parsedText: {
        original: 'Kolding. Huset ”Fremtiden”, Kærmindevej 16, 17.12.1941. (B2558, Kolding Stadsarkiv)',
        translation: 'House “Fremtiden” on Kærmindevej in Kolding, photographed 17 December 1941 (Kolding Stadsarkiv B2558). Kolding directories confirm barber Poul Larsen lived on Kærmindevej from 1943 to 1946 during Lis and Jytte’s earliest years.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2446466',
      citation: '17 Dec 1941 · Kolding Stadsarkiv (B2558)'
    },
    {
      id: 'archive_elna_horlyk_1943',
      src: 'story/archive/erna-horlyk-1943.jpg',
      thumb: 'story/archive/erna-horlyk-1943.jpg',
      title: 'Frk. Hørlyck of Ågade (likely Elna, 1943)',
      dateDisplay: '1943',
      year: 1943,
      kind: 'photo',
      kindLabel: 'Archival portrait',
      parish: 'Ågade 3, Kolding',
      branch: 'horlyk',
      grade: 'B',
      peopleIds: ['elna_horlyk', 'erna_horlyk'],
      summary: 'Studio portrait “Frk. Hørlyck, husassistent, Ågade” (1943, Knudsen og Jochumsen, B9142). The archive guessed Erna, but comparing this ~19-year-old woman against Erna’s named 1944 portrait (B9143) and Kolding Vejviser 1943 — which lists both Elna (age 19) and Erna (age 28) as “Husassistent, Ågade 3” — points strongly to Karen’s younger sister Elna Hørlyk.',
      parsedText: {
        original: 'Kolding. Portræt af husassistent frk. Hørlyck, Ågade, 1943. Fotograf: Knudsen og Jochumsen. Bemærkning i arkivet: ”Der er sandsynligvis tale om Erna Hørlyck.” Kolding Vejviser 1943 opfører dog både Elna Hørlyck (f. 1923, husassistent) og Erna G. Hørlyck (f. 1914, husassistent) på Ågade 3. (B9142, Kolding Stadsarkiv)',
        translation: 'Studio portrait of an unmarried domestic worker “Frk. Hørlyck, Ågade” taken in 1943 by Knudsen og Jochumsen (Kolding Stadsarkiv B9142). Clearly a different, younger woman (~19–20) than Erna Hørlyk in B9143 (1944); Kolding Vejviser 1943 confirms younger sister Elna Hørlyk (b. 27 Sep 1923) was also listed as “Husassistent, Ågade 3”.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438498',
      citation: '1943 · Knudsen og Jochumsen · Kolding Stadsarkiv (B9142)'
    },
    {
      id: 'archive_erna_horlyk_1944',
      src: 'story/archive/erna-horlyk-1944.jpg',
      thumb: 'story/archive/erna-horlyk-1944.jpg',
      title: 'Erna Guldberg Hørlyk of Ågade (1944)',
      dateDisplay: '1944',
      year: 1944,
      kind: 'photo',
      kindLabel: 'Archival portrait',
      parish: 'Ågade 3, Kolding',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['erna_horlyk', 'karen_horlyk', 'laurids_horlyk_1880', 'jensine_marie_jensen'],
      summary: 'Confirmed studio portrait of Karen Marie Hørlyk’s eldest sister, Erna Guldberg Hørlyk (b. 2 Nov 1914, age 29 in 1944), listed in Kolding Vejviser 1941 & 1943 as “Erna G. Hørlyck, Husassistent, Ågade 3”. Photographed by Knudsen og Jochumsen.',
      parsedText: {
        original: 'Kolding. Portræt af husassistent frk. Erna Hørlyck, Ågade, 1944. Fotograf: Knudsen og Jochumsen. (B9143, Kolding Stadsarkiv)',
        translation: 'Named 1944 studio portrait of Karen’s eldest sister, Erna Guldberg Hørlyk (born 2 November 1914 in Kolding, godmother to youngest brother Bent in 1931), photographed by Knudsen og Jochumsen (Kolding Stadsarkiv B9143).'
      },
      archiveUrl: 'https://arkiv.dk/vis/2445241',
      citation: '1944 · Knudsen og Jochumsen · Kolding Stadsarkiv (B9143)'
    },
    {
      id: 'archive_sorvad_1950',
      src: 'story/archive/sorvad-1950.jpg',
      thumb: 'story/archive/sorvad-1950.jpg',
      title: 'Sørvad village from Borupsvej',
      dateDisplay: '1940–1960',
      year: 1947,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Sørvad, Vinding Sogn, Ringkøbing Amt',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'View across Sørvad in West Jutland (1940–1960) — the village where Poul, Karen, Lis, and Jytte lived briefly after leaving Kærmindevej in Kolding and before settling in Gesten.',
      parsedText: {
        original: 'Sørvad set fra Borupsvej, 1940–1960. (B1987, Lokalhistorisk Arkiv Vinding Sogn)',
        translation: 'Mid-century view across Sørvad from Borupsvej (Vinding Sogn Lokalarkiv B1987), Poul and Karen’s first stop after leaving Kolding in the late 1940s.'
      },
      archiveUrl: 'https://arkiv.dk/vis/6773028',
      citation: '1940–1960 · Lokalhistorisk Arkiv Vinding Sogn (B1987)'
    },
    {
      id: 'archive_gesten_soes_1952',
      src: 'story/archive/gesten-soes-1952.jpg',
      thumb: 'story/archive/gesten-soes-1952.jpg',
      title: 'Inside Købmand Otto Søes’s shop, Gesten',
      dateDisplay: '1952–1953',
      year: 1952,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Tværgade 19, Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Inside Købmandsgården (Tværgade 19, Gesten) in 1952–1953 showing grocer Otto Søes and staff behind the counter. Poul, Karen, Lis, and Jytte lived in the apartment directly above this shop, where Karen helped out and received her lifelong nickname “Lasse” from the Søes family.',
      parsedText: {
        original: 'Købmandsgården, Tværgade 19, Gesten: Købmand Otto Søes med personale, 1952–1953. (B127, Gesten Sognearkiv)',
        translation: 'Grocer Otto Søes (1910–2000) and his shop staff behind the counter of Købmandsgården in Gesten, 1952–1953 (Gesten Sognearkiv B127). The family book remembers Poul and Karen living in the 1st-floor apartment right above the Søes family’s grocery shop, forging a lifelong friendship.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5815812',
      citation: '1952–1953 · Gesten Sognearkiv (B127)'
    },
    {
      id: 'archive_gesten_hovedgaden_1952',
      src: 'story/archive/gesten-hovedgaden-1952.jpg',
      thumb: 'story/archive/gesten-hovedgaden-1952.jpg',
      title: 'Hovedgaden in Gesten (postcard)',
      dateDisplay: '1950–1955',
      year: 1953,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Hovedgaden, Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Postcard view along Hovedgaden in Gesten during 1950–1955 — the main street where Poul ran his own barbershop before moving back to Kolding to open the kiosk in December 1955.',
      parsedText: {
        original: 'Hovedgaden i Gesten, postkort 1950–1955. (B1975, Gesten Sognearkiv)',
        translation: 'Postcard of Hovedgaden in Gesten during the early 1950s (Gesten Sognearkiv B1975), the years when Poul operated his main-street barbershop.'
      },
      archiveUrl: 'https://arkiv.dk/vis/7213101',
      citation: '1950–1955 · Gesten Sognearkiv (B1975)'
    },
    {
      id: 'archive_gesten_hovedgaden_frisor',
      src: 'story/archive/gesten-hovedgaden-frisor-1950s.jpg',
      thumb: 'story/archive/gesten-hovedgaden-frisor-1950s.jpg',
      title: 'Hovedgaden grocer & barbershop, Gesten',
      dateDisplay: '1950–1960',
      year: 1954,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Hovedgaden, Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Hovedgaden at the Andstvej / Stilundvej corner in Gesten (1950–1960), explicitly cataloged by Gesten Sognearkiv as showing the grocer’s shop (Købmandsforretning) and the men’s and women’s barber/hairdresser (Herre- og Damefrisør) on Hovedgaden.',
      parsedText: {
        original: 'Hovedgaden i krydset Andstvej, Stilundvej, 1950–1960: Lægeboligen på Stilundvej, Manufakturforretning på Andstvej, Købmandsforretning og Herre- og Damefrisør på Hovedgaden. (B25, Gesten Sognearkiv)',
        translation: 'Street view of Hovedgaden in Gesten (1950–1960, Gesten Sognearkiv B25), showing the grocery shop sign and the main-street barber & hairdresser premises.'
      },
      highlights: [
        { label: 'Købmand sign & main-street barber/hairdresser along Hovedgaden', x: 52, y: 40, w: 30, h: 25 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/5423854',
      citation: '1950–1960 · Gesten Sognearkiv (B25)'
    },
    {
      id: 'archive_kolding_sygehus_1956',
      src: 'story/archive/kolding-sygehus-1956.jpg',
      thumb: 'story/archive/kolding-sygehus-1956.jpg',
      title: 'Kolding gamle Sygehus on Sct. Jørgens Gade',
      dateDisplay: '5 May 1956',
      year: 1956,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Sct. Jørgens Gade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Kolding Folkeblad press photo of Kolding’s old hospital on Sct. Jørgens Gade, taken on 5 May 1956 — five months after Poul and Karen opened their basement kiosk down the street.',
      parsedText: {
        original: 'Kolding gamle Sygehus, Sct. Jørgensgade, 5. maj 1956. Fotograf: Kolding Folkeblad. (B34310, Kolding Stadsarkiv)',
        translation: 'Press photograph by Kolding Folkeblad (5 May 1956, Kolding Stadsarkiv B34310) of Kolding’s old hospital at the end of Sct. Jørgens Gade — a steady source of staff, patients, and visitors passing Poul and Karen’s corner kiosk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2202095',
      citation: '5 May 1956 · Kolding Folkeblad · Kolding Stadsarkiv (B34310)'
    },
    {
      id: 'archive_kolding_aagade_3',
      src: 'story/archive/kolding-aagade-3.jpg',
      thumb: 'story/archive/kolding-aagade-3.jpg',
      title: 'Ågade 3 — Karen’s childhood home',
      dateDisplay: '1960–1965',
      year: 1962,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Ågade 3, Kolding',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['karen_horlyk', 'laurids_horlyk_1880', 'jensine_marie_jensen', 'augusta_horlyk', 'erna_horlyk', 'bent_horlyk', 'poul_larsen'],
      summary: 'Photograph of Ågade 3 in Kolding (1960–1965) with Solgården visible behind. Karen was born here on 12 May 1919, Aunt Augusta kept shop on the ground floor, six Hørlyk children grew up on the 2nd floor, and young brother Bent caught Poul and Karen kissing beneath its staircase.',
      parsedText: {
        original: 'Kolding. Ågade 3. I baggrunden ses Solgården, 1960–1965. (B2496, Kolding Stadsarkiv)',
        translation: 'Ågade 3 in Kolding photographed in 1960–1965 (Kolding Stadsarkiv B2496) — the Hørlyk family’s longtime home (on the right) where Karen Marie Hørlyk grew up and where Poul and Karen’s courtship story under the stairs took place.'
      },
      highlights: [
        { label: 'Ågade 3 — The Hørlyk family’s home (1919–1940s)', x: 64, y: 3, w: 35, h: 72 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/2449724',
      citation: '1960–1965 · Kolding Stadsarkiv (B2496)'
    },
    {
      id: 'archive_gesten_otto_soes_1965',
      src: 'story/archive/gesten-otto-soes-1965.jpg',
      thumb: 'story/archive/gesten-otto-soes-1965.jpg',
      title: 'Købmand Otto Søes of Gesten',
      dateDisplay: '1965',
      year: 1965,
      kind: 'photo',
      kindLabel: 'Archival portrait',
      parish: 'Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Portrait of grocer Otto Søes (1910–2000) in 1965 on his election as chairman of grocery wholesaler A/S T. C. Oehlenschlæger. Poul and Karen lived upstairs over his shop in Gesten and stayed lifelong friends with the Søes family.',
      parsedText: {
        original: 'Købmand Otto Søes, Gesten, 1965 — valgt til formand for kolonial engros firmaet A/S T. C. Oehlenschlæger, Grindsted. Otto Søes har i mange år drevet købmandsbutik i Gesten. (B64, Gesten Sognearkiv)',
        translation: 'Portrait of Gesten grocer Otto Søes (1910–2000), photographed in 1965 (Gesten Sognearkiv B64). His family’s grocery shop hosted Poul and Karen’s first-floor apartment and gave Karen her nickname “Lasse”.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5641474',
      citation: '1965 · Gesten Sognearkiv (B64)'
    },
    {
      id: 'archive_kolding_vesterbrogade_1972',
      src: 'story/archive/kolding-vesterbrogade-1972.jpg',
      thumb: 'story/archive/kolding-vesterbrogade-1972.jpg',
      title: 'Vesterbrogade / Sct. Jørgens Gade crossing',
      dateDisplay: 'Jun 1972',
      year: 1972,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Vesterbrogade & Sct. Jørgens Gade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'The parking lot and back walls right at the Vesterbrogade & Sct. Jørgens Gade intersection in June 1972, photographed by Arnold Hansen.',
      parsedText: {
        original: 'Vesterbrogade. Parkeringspladsen ved krydset mellem Vesterbrogade og Sct. Jørgensgade, set mod sydøst, juni 1972. Fotograf: Arnold Hansen, Kolding. (B3655, Kolding Stadsarkiv)',
        translation: 'View looking southeast at the Vesterbrogade and Sct. Jørgens Gade intersection in June 1972 (Arnold Hansen, Kolding Stadsarkiv B3655), right beside Poul and Karen’s kiosk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438718',
      citation: 'Jun 1972 · Arnold Hansen · Kolding Stadsarkiv (B3655)'
    },
    {
      id: 'archive_kolding_sct_jorgens_baggaard',
      src: 'story/archive/kolding-sct-jorgens-baggaard-1972.jpg',
      thumb: 'story/archive/kolding-sct-jorgens-baggaard-1972.jpg',
      title: 'Backyards in Sct. Jørgens Gade',
      dateDisplay: '1972',
      year: 1972,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Sct. Jørgens Gade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Rear facades and courtyards along Sct. Jørgens Gade photographed in 1972 by Kolding’s technical department — evoking the small sunny backyard behind nr. 33 where Poul, Karen, and the grandchildren took breaks.',
      parsedText: {
        original: 'Kolding, Baggårde/facader i Sct. Jørgens Gade, 1972. Fotograf: Teknisk Forvaltning (boligkommissionens saneringsbilleder). (B3207, Kolding Stadsarkiv)',
        translation: 'Courtyards and rear facades along Sct. Jørgens Gade in 1972 (Kolding Stadsarkiv B3207), capturing the tight urban yards typical of the block behind Poul and Karen’s kiosk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2206920',
      citation: '1972 · Teknisk Forvaltning · Kolding Stadsarkiv (B3207)'
    },
    {
      id: 'archive_kolding_fotex_1977',
      src: 'story/archive/kolding-fotex-1977.jpg',
      thumb: 'story/archive/kolding-fotex-1977.jpg',
      title: 'Føtex in Helligkorsgade at Christmas',
      dateDisplay: 'Dec 1977',
      year: 1977,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Helligkorsgade 6, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['karen_horlyk', 'poul_larsen'],
      summary: 'Shoppers outside Føtex in Helligkorsgade at Christmas 1977 — including a woman carrying the unmistakable white Føtex shopping bag! Opened in 1965 in S. W. Bruun’s former tobacco factory, Føtex eventually lured Karen with cheaper coffee, though she refused to walk past Købmand Sørensen carrying a Føtex bag.',
      parsedText: {
        original: 'Helligkorsgade, Kolding. ”Føtex” ved juletid, julen 1977. (B15592, Kolding Stadsarkiv). Åbnet i 1965 i S. W. Bruuns Tobaksfabrikkers tidligere bygninger.',
        translation: 'Christmas shoppers outside Føtex in Helligkorsgade 6 in December 1977 (Kolding Stadsarkiv B15592). Opened in 1965 in the former Bruun tobacco factory, Føtex sparked Karen’s famous family-book rule: never be seen in Sct. Jørgens Gade carrying a Føtex bag past grocer Sørensen.'
      },
      highlights: [
        { label: 'Føtex storefront in Helligkorsgade (opened 1965)', x: 28, y: 12, w: 30, h: 24 },
        { label: 'Shopper leaving with the white Føtex shopping bag', x: 62, y: 47, w: 14, h: 36 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/2214872',
      citation: 'Dec 1977 · Kolding Stadsarkiv (B15592)'
    },
    {
      id: 'archive_kolding_fotex_kasse_1978',
      src: 'story/archive/kolding-fotex-kasse-1978.jpg',
      thumb: 'story/archive/kolding-fotex-kasse-1978.jpg',
      title: 'Inside Føtex checkouts, Helligkorsgade',
      dateDisplay: '1978',
      year: 1978,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Helligkorsgade 6, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['karen_horlyk', 'poul_larsen'],
      summary: 'Self-service checkout lane inside Føtex in Helligkorsgade in 1978 — illustrating the modern supermarket revolution that challenged neighborhood grocers and kiosks across central Kolding.',
      parsedText: {
        original: 'Føtex, Helligkorsgade, 1978. Billedet viser en af kasserne. (B31257, Kolding Stadsarkiv)',
        translation: 'Checkout lane inside Føtex on Helligkorsgade in 1978 (Kolding Stadsarkiv B31257), showing the self-service supermarket format that transformed Kolding shopping after 1965.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2218822',
      citation: '1978 · Kolding Stadsarkiv (B31257)'
    },

    // Wave 2 — Kolding life, milk wagon, barbershop, Gesten aerial & every ancestral parish
    {
      id: 'archive_sstarup_kirke',
      src: 'story/archive/sstarup-kirke-haderslev.jpg',
      thumb: 'story/archive/sstarup-kirke-haderslev.jpg',
      title: 'Sønder Starup Kirke by Haderslev Fjord',
      dateDisplay: '1910–1915',
      year: 1709,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['dorothea_jorgensdatter', 'niels_sorensen_lunding', 'lucia_maria_scholer', 'soren_nielsen_ravn', 'nis_nissen_brorsbol'],
      summary: 'Postcard postmarked 1915 (“Westerriis mit Starup Kirche”) showing Sønder Starup’s white medieval church on Haderslev Fjord — where five archived folios trace Dorothea Jørgensdatter (1707–1758), Lucia Maria Schøler’s 1714 baptism, Søren Nielsen Ravn’s 1715 baptism, and Nis Nissen’s Brorsbøl roots.',
      parsedText: {
        original: 'Starup Kirke ved Haderslev fjord, 1910–1915 (poststempel 1915): ”Westerriis mit Starup Kirche”. Forlag L. Johannsen, Haderslev. (B32887, Historie Haderslev)',
        translation: '1915 fjord-side postcard looking across Haderslev Fjord to Sønder Starup Kirke (Historie Haderslev B32887) — the parish church anchoring the Lunding, Vandling, and Brorsbøl maternal ancestors.'
      },
      highlights: [
        { label: 'Sønder Starup Kirke standing on the shore of Haderslev Fjord', x: 62, y: 12, w: 18, h: 19 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/4388493',
      citation: '1910–1915 · Historie Haderslev (B32887)'
    },
    {
      id: 'archive_osby_kirke',
      src: 'story/archive/osby-kirke-1912.jpg',
      thumb: 'story/archive/osby-kirke-1912.jpg',
      title: 'Øsby Kirke & rectory',
      dateDisplay: '1910–1914',
      year: 1720,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Øsby Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['hans_nissen_fallesen', 'lauritz_hansen_fallsen', 'birthe_lauritzdatter', 'kirsten_laudsdatter'],
      summary: '1914 postcard of Øsby Kirke and the parish rectory (photo: Wilhelm Schützsack) — the church of 90-year-old farmer Hans Nissen Fallesen (d. 1771) and his son Sandemand Lauritz Hansen Fallsen of Råd (1720–1806).',
      parsedText: {
        original: 'Øsby kirke (Øsby Kirkevej 11) og Øsby præstegård (Øsby Nedergade 20), postkort dateret 1914. Fotograf: Wilhelm Schützsack. (B9559, Historie Haderslev)',
        translation: 'Pre-WWI postcard of Øsby Kirke and rectory (Wilhelm Schützsack, 1914, Historie Haderslev B9559), the parish church of the Fallesen family in Råd.'
      },
      archiveUrl: 'https://arkiv.dk/vis/1026225',
      citation: '1910–1914 · Wilhelm Schützsack · Historie Haderslev (B9559)'
    },
    {
      id: 'archive_snissum_kirke',
      src: 'story/archive/snissum-kirke.jpg',
      thumb: 'story/archive/snissum-kirke.jpg',
      title: 'Sønder Nissum Kirke & West Jutland coast',
      dateDisplay: 'Sønder Nissum',
      year: 1714,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Sønder Nissum Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['maren_christensdatter_pilgaard', 'christen_christensen_pilgaard', 'marie_kirstine_pedersen'],
      summary: 'Postcard featuring Sønder Nissum Kirke beside the coastal dunes of Husby, Fjand, and Thorsminde — the North Sea parish of Pilgård (1690–1714) and Marie Kirstine Pedersen’s 1856 birthplace Nørreklit.',
      parsedText: {
        original: 'Parti fra Husby, Sdr. Nissum kirke, Fjand og Thorsminde. (B2319, Ulfborg-Vemb Lokalhistoriske Arkiv)',
        translation: 'Coastal postcard showing Sønder Nissum Kirke and its neighboring North Sea dune settlements (Ulfborg-Vemb Lokalarkiv B2319).'
      },
      archiveUrl: 'https://arkiv.dk/vis/2625610',
      citation: 'Ulfborg-Vemb Lokalhistoriske Arkiv (B2319)'
    },
    {
      id: 'archive_ulfborg_kirke',
      src: 'story/archive/ulfborg-kirke-1905.jpg',
      thumb: 'story/archive/ulfborg-kirke-1905.jpg',
      title: 'Ulfborg Kirke in West Jutland',
      dateDisplay: '1900–1910',
      year: 1750,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Ulfborg Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['mette_kirstine_andersdatter', 'henrich_poulsen_ulfkaer', 'lorentz_peter_pedersen', 'mariane_ulfkjaer'],
      summary: 'Ulfborg Kirke around 1900–1910 — the parish of Ulfkjær (1750 three-generation baptism) and the northern home where borderland carpenter Lorentz Peter Pedersen settled (“3. Lorenz Peter i Ulborg”).',
      parsedText: {
        original: 'Ulfborg Kirke, 6990 Ulfborg, ca. 1900–1910. (B3094, Ulfborg-Vemb Lokalhistoriske Arkiv)',
        translation: 'Early 1900s photograph of Ulfborg Kirke (Ulfborg-Vemb Lokalarkiv B3094), parish church of the Ulfkjær and Pedersen lines.'
      },
      archiveUrl: 'https://arkiv.dk/vis/4773122',
      citation: '1900–1910 · Ulfborg-Vemb Lokalhistoriske Arkiv (B3094)'
    },
    {
      id: 'archive_hejls_kirke',
      src: 'story/archive/hejls-kirke-1903.jpg',
      thumb: 'story/archive/hejls-kirke-1903.jpg',
      title: 'Hejls Kirke',
      dateDisplay: '1900–1906',
      year: 1759,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Hejls Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['catharina_hartvig_1759', 'claus_hartvig', 'mette_hansdatter_hejls'],
      summary: 'Hejls Kirke south of Kolding — the parish where smallholder Claus Hansen Hartvig buried eldest son Jochum and baptized daughter Catharina on facing folios in 1759.',
      parsedText: {
        original: 'Hejls Kirke, Kolding Stadsarkiv (B42710).',
        translation: 'Archival view of Hejls Kirke (Kolding Stadsarkiv B42710), birthplace parish of Catharina Clausdatter Hartvig in 1759.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2214848',
      citation: 'Kolding Stadsarkiv (B42710)'
    },
    {
      id: 'archive_dalby_kirke',
      src: 'story/archive/dalby-kirke-1950.jpg',
      thumb: 'story/archive/dalby-kirke-1950.jpg',
      title: 'Dalby Kirke south of Kolding',
      dateDisplay: 'ca. 1950',
      year: 1811,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Dalby Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['peder_lauritzen_skionnemand', 'lauritz_jensen_skionnemand', 'mette_hansdatter_hartwig'],
      summary: 'Dalby Kirke just south of Kolding — where Lauritz Jensen Skjønnemand married Mette Hansdatter Hartwig in 1802 and baptized son Peder in 1811 under the underlined family surname.',
      parsedText: {
        original: 'Dalby Kirke, ca. 1950. (B13226, Kolding Stadsarkiv)',
        translation: 'Dalby Kirke near Tved south of Kolding (ca. 1950, Kolding Stadsarkiv B13226), ancestral parish of the Schjønnemann line.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438024',
      citation: 'ca. 1950 · Kolding Stadsarkiv (B13226)'
    },
    {
      id: 'archive_dalby_tvedgaard',
      src: 'story/archive/dalby-tvedgaard-1947.jpg',
      thumb: 'story/archive/dalby-tvedgaard-1947.jpg',
      title: 'Tvedgård in Tved, Dalby Sogn',
      dateDisplay: '1947',
      year: 1802,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Tved, Dalby Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['lauritz_jensen_skionnemand', 'mette_hansdatter_hartwig', 'peder_lauritzen_skionnemand'],
      summary: '1947 Royal Library photograph of Tvedgård in Tved, Dalby parish — the rural village where parish bailiff Hans Hansen and farmer Lauritz Jensen Skjønnemand lived.',
      parsedText: {
        original: 'Kolding, Tvedgaard, Tved, Dalby sogn matr. nr. 3a i Tved, 1947. Billedet er fra Det Kgl. Bibliotek. (B50555, Kolding Stadsarkiv)',
        translation: 'Tvedgård in the village of Tved, Dalby parish, 1947 (Kolding Stadsarkiv / Royal Library B50555) — home village of the early Schjønnemann farmers.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2205169',
      citation: '1947 · Det Kgl. Bibliotek / Kolding Stadsarkiv (B50555)'
    },
    {
      id: 'archive_burkal_kirke',
      src: 'story/archive/burkal-kirke-1900.jpg',
      thumb: 'story/archive/burkal-kirke-1900.jpg',
      title: 'Burkal Kirke near the southern border',
      dateDisplay: 'ca. 1900',
      year: 1868,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Burkal Sogn, Tønder Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['anna_catharina_klingenberg', 'lorentz_peter_pedersen'],
      summary: 'Two views of Burkal Kirke before the 1906 inn fire — the southern borderland parish of Jyndevad where Anna Catharina Klingenberg’s 1868 obituary named surviving son “3. Lorenz Peter i Ulborg”.',
      parsedText: {
        original: 'Burkal Kirke, Burkal Kirkevej 2, omkring 1900 (før kroen brændte i 1906): set sydfra og nordfra. (B8, Burkal Sogns Lokalarkiv)',
        translation: 'Turn-of-the-century views of Burkal Kirke in Tønder Amt (ca. 1900, Burkal Lokalarkiv B8), home parish of Lorentz Peter Pedersen and his mother Anna Catharina Klingenberg.'
      },
      archiveUrl: 'https://arkiv.dk/vis/6405940',
      citation: 'ca. 1900 · Burkal Sogns Lokalarkiv (B8)'
    },
    {
      id: 'archive_fjaltring_kirke',
      src: 'story/archive/fjaltring-kirke-1940.jpg',
      thumb: 'story/archive/fjaltring-kirke-1940.jpg',
      title: 'Fjaltring Kirke on the North Sea',
      dateDisplay: '1930–1960',
      year: 1885,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Fjaltring Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['christen_guldberg_jensen', 'marie_kirstine_pedersen'],
      summary: 'Fjaltring Kirke near the cliffs of Bovbjerg — where mason Christen Guldberg Jensen and Marie Kirstine Pedersen married on 30 October 1885.',
      parsedText: {
        original: 'Fjaltring kirke, 1930–1960. (B377, Fjaltring-Trans Lokalarkiv)',
        translation: 'Coastal parish church of Fjaltring in West Jutland (Fjaltring-Trans Lokalarkiv B377), where Christen Guldberg Jensen wed Marie Kirstine Pedersen in 1885.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2511053',
      citation: '1930–1960 · Fjaltring-Trans Lokalarkiv (B377)'
    },
    {
      id: 'archive_egtved_kirke',
      src: 'story/archive/egtved-kirke-1920.jpg',
      thumb: 'story/archive/egtved-kirke-1920.jpg',
      title: 'Egtved Kirke & old rectory',
      dateDisplay: 'ca. 1920',
      year: 1890,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Egtved Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['anna_johanne_schjonnemann', 'maren_jensen_1864', 'johanne_jensdatter_1829', 'jens_pedersen_1826'],
      summary: 'Egtved Kirke and the old rectory (demolished 1929) around 1920 — where Maren Jensen (1864) and Anna Johanne Schjønnemann (1890) were baptized, and where Johanne (“Hanne”) Jensdatter was buried on 13 June 1901.',
      parsedText: {
        original: 'Egtved Kirke set fra syd og Egtved Præstegård set fra haven (nedrevet 1929), ca. 1920. (B142, Egtved Lokalhistoriske Arkiv)',
        translation: 'Egtved Kirke and its demolished 19th-century rectory around 1920 (Egtved Lokalarkiv B142) — the parish church of the Schjønnemann and Stagelund ancestors.'
      },
      archiveUrl: 'https://arkiv.dk/vis/4948411',
      citation: 'ca. 1920 · Egtved Lokalhistoriske Arkiv (B142)'
    },
    {
      id: 'archive_horlyk_domaenegaard_1899',
      src: 'story/archive/horlyk-domaenegaard-1899.jpg',
      thumb: 'story/archive/horlyk-domaenegaard-1899.jpg',
      title: 'Domænegården Hørlyk (1899 postcard)',
      dateDisplay: '18 Mar 1899',
      year: 1899,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Hørlyk / Skrydstrup near Hammelev',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'laurits_horlyk_1853', 'cathrine_marie_christensdatter'],
      summary: 'Four-panel Prussian-era postcard postmarked 18 March 1899 titled “Königl. Domäne Horlyk b. Woyens” (photo: Andreas Andersen Juul) — the historic estate beside Hammelev and Vojens that gave the Hørlyk family its surname.',
      parsedText: {
        original: 'Skrydstrup, Hørlyk: Postkort med motiver fra domænegården Hørlyk ved Skrydstrup (”Königl. Domäne Horlyk b. Woyens”). Poststemplet 18. marts 1899. Fotograf: Andreas Andersen Juul. (B78345, Museum Sønderjyllands Mediearkiv)',
        translation: 'Four-panel postcard of the royal domain estate Hørlyk near Vojens and Hammelev, postmarked 18 March 1899 (Andreas Andersen Juul, Museum Sønderjylland B78345), documenting the namesake place of the Hørlyk lineage during Prussian rule.'
      },
      highlights: [
        { label: '1899 title banner — “Königl. Domäne Horlyk b. Woyens.”', x: 10, y: 47, w: 46, h: 7 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/5556432',
      citation: '18 Mar 1899 · Andreas Andersen Juul · Museum Sønderjylland (B78345)'
    },
    {
      id: 'archive_ladby_gade_1930',
      src: 'story/archive/ladby-gade-1930.jpg',
      thumb: 'story/archive/ladby-gade-1930.jpg',
      title: 'Village road through Ladby on Funen',
      dateDisplay: 'ca. 1930',
      year: 1895,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Ladby, Kølstrup Sogn, Odense Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['lars_povelsen_1807', 'kirstine_hansdatter_1808', 'mette_cathrine_larsen', 'paul_larsen_1866'],
      summary: 'The village road through Ladby on Funen (Kerteminde–Odense highway) ca. 1925–1935 — the Funen village where tailor Lars Povlsen lived for 86 years (1808–1895) and where grandson Poul Larsen was born in 1866.',
      parsedText: {
        original: 'Gadeparti fra Ladby (Landevejen Kerteminde–Odense), ca. 1925–1935. (B266, Kølstrup Sogns Lokalhistoriske Arkiv)',
        translation: 'Street scene in Ladby, Kølstrup parish on Funen, ca. 1930 (Kølstrup Lokalarkiv B266) — ancestral home of the Larsen paternal line.'
      },
      archiveUrl: 'https://arkiv.dk/vis/856866',
      citation: 'ca. 1930 · Kølstrup Sogns Lokalhistoriske Arkiv (B266)'
    },
    {
      id: 'archive_ose_kirke_1900',
      src: 'story/archive/ose-kirke-1900.jpg',
      thumb: 'story/archive/ose-kirke-1900.jpg',
      title: 'Øse Kirke, old school & inn',
      dateDisplay: '1890–1910',
      year: 1914,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Øse Sogn, Ribe Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'christen_guldberg_jensen', 'marie_kirstine_pedersen'],
      summary: 'Øse Kirke with the old parish school and Øse inn on the right, photographed 1890–1910 — right before mason Christen Guldberg Jensen’s family settled in Øse (1911 census) and Jensine Marie married Laurids Hørlyk in this church on 8 May 1914.',
      parsedText: {
        original: 'Øse kirke og den gamle skole, 1890–1910. Degnen drev ved siden af lærergerningen landbrug. Til højre ses Øse kro med kørestald. (B3215, Øse Sognearkiv)',
        translation: 'Øse Kirke, schoolhouse, and village inn around 1900 (Øse Sognearkiv B3215) — where Laurids Hørlyk of Kolding married Jensine Marie Jensen on 8 May 1914.'
      },
      archiveUrl: 'https://arkiv.dk/vis/7143014',
      citation: '1890–1910 · Øse Sognearkiv (B3215)'
    },
    {
      id: 'archive_vonsild_sydbaner_1911',
      src: 'story/archive/vonsild-sydbaner-1911.jpg',
      thumb: 'story/archive/vonsild-sydbaner-1911.jpg',
      title: 'Opening of Kolding Sydbaner at Vonsild Station',
      dateDisplay: '1911–1912',
      year: 1912,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Vonsild Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['anna_johanne_schjonnemann', 'poul_larsen', 'laurids_horlyk_1880'],
      summary: 'Garland-draped steam locomotives KS 3 and KS 4 opening the Kolding Sydbaner line at Vonsild Station in 1911–1912 — the very railway line that ran straight past Ågade 3 in Kolding, and the village of Poul’s 1917 godfather, grocer Kristian Schønnemann.',
      parsedText: {
        original: 'Vonsild St. Banens Aabning, 1911–1912: Damplokomotiverne KS 3 og KS 4 i forspand ved åbningen af Kolding Sydbaners linie mod Vamdrup. Fotograf: Købmand Rasmussen, Vonsild. (B83005, Kolding Stadsarkiv)',
        translation: 'Double-headed steam locomotives opening Kolding Sydbaner at Vonsild Station in 1911–1912 (Kolding Stadsarkiv B83005). This line linked Vonsild (home of godfather uncle Kristian Schønnemann) directly into Ågade in Kolding.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2207691',
      citation: '1911–1912 · Købmand Rasmussen · Kolding Stadsarkiv (B83005)'
    },
    {
      id: 'archive_bramdrup_kirke_1914',
      src: 'story/archive/bramdrup-kirke-1914.jpg',
      thumb: 'story/archive/bramdrup-kirke-1914.jpg',
      title: 'Bramdrup Kirke (exterior & interior)',
      dateDisplay: '1914',
      year: 1916,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Nørre Bramdrup Sogn, Vejle Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'anna_johanne_schjonnemann', 'poul_larsen'],
      summary: '1914 postcard of Nørre Bramdrup Kirke showing both exterior and interior (photo: Øyvind Hede) — just two years before Carl Gustav Larsen and Anna Johanne Schjønnemann walked down this aisle on 2 November 1916.',
      parsedText: {
        original: 'Nørre Bramdrup sogn. Postkort af Bramdrup Kirke 1914 — kirken indefra og udefra med den gamle del af kirkegården. Fotograf: Øyvind Hede, Bramdrupdam. (B36180, Kolding Stadsarkiv)',
        translation: 'Two-panel 1914 postcard of Bramdrup Kirke (Øyvind Hede, Kolding Stadsarkiv B36180), where coachman Carl Gustav Larsen and Anna Johanne Schjønnemann wed on 2 November 1916 while both worked at Hvidsminde.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2202922',
      citation: '1914 · Øyvind Hede · Kolding Stadsarkiv (B36180)'
    },
    {
      id: 'archive_bramdrup_hvidsminde',
      src: 'story/archive/bramdrup-hvidsminde.jpg',
      thumb: 'story/archive/bramdrup-hvidsminde.jpg',
      title: 'Hvidsminde manor in Bramdrup',
      dateDisplay: 'Bramdrupskovvej 20',
      year: 1916,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Nørre Bramdrup, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'anna_johanne_schjonnemann'],
      summary: 'The classical manor Hvidsminde (Bramdrupskovvej 20, built 1804–05, attributed to architect C. F. Hansen) — the estate where Carl Gustav Larsen and Anna Johanne Schjønnemann both worked when they married in Bramdrup on 2 November 1916.',
      parsedText: {
        original: 'Hviidsminde, Bramdrupskovvej 20, Kolding (1992, fotograf Åge Lund Jensen). Hvidsminde er opført i 1804–1805 og er formentlig tegnet af C. F. Hansen. (B51049, Kolding Stadsarkiv)',
        translation: 'Hvidsminde estate on Bramdrupskovvej 20 in Nørre Bramdrup (Kolding Stadsarkiv B51049), where Carl Gustav Larsen and Anna Johanne Schjønnemann were employed at the time of their 1916 marriage.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2221910',
      citation: 'Bramdrupskovvej 20 · Åge Lund Jensen · Kolding Stadsarkiv (B51049)'
    },
    {
      id: 'archive_kolding_sct_nicolai_1915',
      src: 'story/archive/kolding-sct-nicolai-1915.jpg',
      thumb: 'story/archive/kolding-sct-nicolai-1915.jpg',
      title: 'Kolding Sct. Nicolai Kirke',
      dateDisplay: '1915',
      year: 1917,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Kolding Skt. Nikolaj Sogn',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'erna_horlyk', 'aage_horlyk', 'laurits_larsen_1923'],
      summary: 'Sct. Nicolai Kirke in central Kolding in 1915 — the church where Poul Andreas Larsen (1917), Karen Marie Hørlyk (1919), Erna (1914), Aage (1917), and Laurits (1923) were all baptized.',
      parsedText: {
        original: 'Kolding. Sct. Nicolai Kirke, 1915. (B17433, Kolding Stadsarkiv)',
        translation: 'Sct. Nicolai Kirke in Kolding photographed in 1915 (Kolding Stadsarkiv B17433) — the baptismal church of both Poul Larsen and Karen Hørlyk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2645899',
      citation: '1915 · Kolding Stadsarkiv (B17433)'
    },
    {
      id: 'archive_odis_kirke_1920',
      src: 'story/archive/odis-kirke-1920.jpg',
      thumb: 'story/archive/odis-kirke-1920.jpg',
      title: 'Ødis Kirke south of Kolding',
      dateDisplay: 'ca. 1920',
      year: 1918,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Ødis Sogn, Vejle Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['paul_larsen_1866', 'mathilde_gustavsdatter', 'carl_gustav_larsen'],
      summary: 'Ødis Kirke seen from the south around 1920 — the parish south of Kolding where grandfather Poul Larsen and Swedish-born Mathilde farmed when they rode into Kolding to stand godparents at baby Poul’s 1917 baptism.',
      parsedText: {
        original: 'Ødis Kirke set fra syd, ca. 1920. (B30688, Lokalhistorisk Arkiv i Vamdrup)',
        translation: 'Ødis Kirke around 1920 (Vamdrup Lokalarkiv B30688), home parish of farmer Poul Larsen and Mathilde Gustavsdotter.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2479335',
      citation: 'ca. 1920 · Lokalhistorisk Arkiv i Vamdrup (B30688)'
    },
    {
      id: 'archive_kolding_akseltorv_1922',
      src: 'story/archive/kolding-akseltorv-1922.jpg',
      thumb: 'story/archive/kolding-akseltorv-1922.jpg',
      title: 'Kolding Akseltorv market square',
      dateDisplay: 'ca. 1920–1925',
      year: 1922,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Akseltorv, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'laurids_horlyk_1880', 'poul_larsen', 'karen_horlyk'],
      summary: 'Bustling Akseltorv in the heart of Kolding around 1920–1925 — the growing market town that drew all four ancestral lines together from Funen, Sweden, South Jutland, and the North Sea coast.',
      parsedText: {
        original: 'Kolding. Akseltorv, ca. 1920–1925. (B21284, Kolding Stadsarkiv)',
        translation: 'Akseltorv market square in central Kolding around 1920 (Kolding Stadsarkiv B21284), as Poul and Karen grew up in the town.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2212030',
      citation: 'ca. 1920–1925 · Kolding Stadsarkiv (B21284)'
    },
    {
      id: 'archive_kolding_banegaard_1928',
      src: 'story/archive/kolding-banegaard-1928.jpg',
      thumb: 'story/archive/kolding-banegaard-1928.jpg',
      title: 'Kolding Banegård & station square',
      dateDisplay: '1928',
      year: 1928,
      kind: 'photo',
      kindLabel: 'Archival postcard',
      parish: 'Banegårdspladsen, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'laurids_horlyk_1880', 'poul_larsen', 'karen_horlyk'],
      summary: '1928 postcard illustration by Christian Tom Petersen of Kolding’s main railway station and station square — gateway for craftsmen, coachmen, and families converging on Kolding.',
      parsedText: {
        original: 'Kolding. Postkort med tegning af Kolding Banegård med Banegårdspladsen, datostemplet 1928. Tegning af Christian Tom Petersen. (B15210, Kolding Stadsarkiv)',
        translation: 'Illustrated 1928 postcard of Kolding railway station by Christian Tom Petersen (Kolding Stadsarkiv B15210).'
      },
      archiveUrl: 'https://arkiv.dk/vis/2208957',
      citation: '1928 · Christian Tom Petersen · Kolding Stadsarkiv (B15210)'
    },
    {
      id: 'archive_kolding_barbersalon_1935',
      src: 'story/archive/kolding-barbersalon-1935.jpg',
      thumb: 'story/archive/kolding-barbersalon-1935.jpg',
      title: 'A 1930s Kolding barbershop interior',
      dateDisplay: 'ca. 1935',
      year: 1935,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Østergade 5, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Panoramic ca. 1935 interior of Schønnebecks Eftf. Barber & Frisørsalon at Østergade 5 in Kolding — right around the corner from Munkegade, showing the exact world of mirrors, reclining barber chairs, and tall stoves where young barber Poul Larsen worked before opening his own salon in Gesten.',
      parsedText: {
        original: 'Kolding. Interiør fra Barber og frisør Salonen, Schønnebecks Eftf., Østergade 5, ca. 1935. (B978, Kolding Stadsarkiv)',
        translation: '1930s Kolding barbershop interior at Østergade 5 (Kolding Stadsarkiv B978), just steps from Munkegade where young barber Poul Larsen met Karen Marie Hørlyk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2437318',
      citation: 'ca. 1935 · Kolding Stadsarkiv (B978)'
    },
    {
      id: 'archive_kolding_langelinie_1937',
      src: 'story/archive/kolding-langelinie-1937.jpg',
      thumb: 'story/archive/kolding-langelinie-1937.jpg',
      title: 'Houses on Langelinie, Kolding',
      dateDisplay: 'Dec 1937',
      year: 1937,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Langelinie & Borgergade, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'poul_larsen', 'anne_marie_fredslund', 'laurits_larsen_1923'],
      summary: 'Winter 1937 view of Langelinie and adjacent Borgergade 15–19 — the exact neighborhood where widowed Carl Gustav Larsen lived with 3-year-old Poul in 1921, where half-brother Laurits was born at Langelinie 12 in 1923, and just steps from Borgergade 10.',
      parsedText: {
        original: 'Kolding. Vesterhus, Borgergade 15–17–19, Katrinegade 2 — Husene på Langelinie, julen 1937. Fotograf: Knudsen & Jochumsen? (B15254, Kolding Stadsarkiv)',
        translation: 'Christmas 1937 photograph of the houses on Langelinie and Borgergade in Kolding (Kolding Stadsarkiv B15254) — Carl Gustav Larsen’s neighborhood from 1921 onward.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2214604',
      citation: 'Dec 1937 · Kolding Stadsarkiv (B15254)'
    },
    {
      id: 'archive_anna_horlyk_1943',
      src: 'story/archive/hammelev-anna-horlyk-1943.jpg',
      thumb: 'story/archive/hammelev-anna-horlyk-1943.jpg',
      title: 'Wedding of Anna Hørlyk of Hammelev',
      dateDisplay: '3 Oct 1943',
      year: 1943,
      kind: 'photo',
      kindLabel: 'Archival portrait',
      parish: 'Hammelev, Haderslev Amt',
      branch: 'horlyk',
      grade: 'B',
      peopleIds: ['laurids_horlyk_1880', 'laurits_horlyk_1853'],
      summary: 'Wedding portrait of Anna Hørlyk of Hammelev and Jens Christian Johansen Erbs on 3 October 1943 (Ellens Foto, Haderslev) — documenting the extended Hammelev Hørlyk branch that remained in the ancestral parish.',
      parsedText: {
        original: 'Brudeparret Anna Hørlyk, Hammelev og Jens Christian Johansen Erbs, 3. oktober 1943. Fotograf: Ellens Foto, Haderslev. (B20761, Lokalhistorisk Arkiv for Vojens-området)',
        translation: 'Wedding portrait from 3 October 1943 of Anna Hørlyk of Hammelev (Vojens Lokalarkiv B20761), from the Hammelev Hørlyk family branch.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5750741',
      citation: '3 Oct 1943 · Ellens Foto · Vojens Lokalarkiv (B20761)'
    },
    {
      id: 'archive_kolding_horfabrik_1955',
      src: 'story/archive/kolding-horfabrik-schonemann-1955.jpg',
      thumb: 'story/archive/kolding-horfabrik-schonemann-1955.jpg',
      title: 'Kolding Hørfabrik staff (with Schønnemann)',
      dateDisplay: 'ca. 1955',
      year: 1955,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Mosevej, Kolding',
      branch: 'schjonnemann',
      grade: 'B',
      peopleIds: ['anna_johanne_schjonnemann', 'andreas_peter_schonemann'],
      summary: 'Staff group portrait at Kolding Hørfabrik on Mosevej ca. 1955, naming a “Schønnemann” (10th from left) among Kolding’s industrial workers — from the distinctive Kolding/Dalby Schjønnemann family.',
      parsedText: {
        original: 'Kolding Hørfabrik, Mosevej, ca. 1955. Personer fra venstre: Hans Jørgen Bergh, Erling Christensen, Svend Staub, Leo Nielsen, Niels Dam, Nis, Ukendt, F. Damberg, Jacobsen, Schønnemann, Påske, Birthe, Johannes Jensen, Johannes Nissen, Arne Jensen, Ole Hansen. (B6479, Kolding Stadsarkiv)',
        translation: 'Staff photograph at Kolding Hørfabrik on Mosevej ca. 1955 (Kolding Stadsarkiv B6479), listing a Schønnemann among the workers.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2645777',
      citation: 'ca. 1955 · Kolding Stadsarkiv (B6479)'
    },
    {
      id: 'archive_gesten_soes_aerial_1960',
      src: 'story/archive/gesten-soes-butik-1960.jpg',
      thumb: 'story/archive/gesten-soes-butik-1960.jpg',
      title: 'Aerial view of Otto Søes’s Købmandsgård, Gesten',
      dateDisplay: 'ca. 1959–1965',
      year: 1959,
      kind: 'photo',
      kindLabel: 'Archival aerial photograph',
      parish: 'Tværgade 19, Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Crystal-clear aerial photograph of grocer Otto Søes’s large red-brick Købmandsgård right beside Gesten Station. Shows the exact 1st-floor apartment windows directly above the ground-floor grocery shop where Poul, Karen, Lis, and Jytte lived during their Gesten years.',
      parsedText: {
        original: 'Otto Søes’ købmandsbutik (Købmandsgården, Tværgade 19) ved Gesten Station, ca. 1959–1970. (F137, Gesten Sognearkiv)',
        translation: 'Aerial view of Otto Søes’s Købmandsgård and adjacent Gesten Station (Gesten Sognearkiv F137). The large brick building at center housed the grocery shop downstairs and Poul and Karen’s family apartment upstairs on the first floor.'
      },
      highlights: [
        { label: 'Købmandsgården (Tværgade 19) — Otto Søes’s shop downstairs & Poul and Karen’s 1st-floor apartment above', x: 28, y: 50, w: 26, h: 21 },
        { label: 'Gesten Station right across the square', x: 52, y: 65, w: 36, h: 30 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/7352582',
      citation: 'ca. 1959–1970 · Gesten Sognearkiv (F137)'
    },
    {
      id: 'archive_kolding_helligkorsgade_1960',
      src: 'story/archive/kolding-helligkorsgade-1960.jpg',
      thumb: 'story/archive/kolding-helligkorsgade-1960.jpg',
      title: 'Helligkorsgade at Christmas (before Føtex)',
      dateDisplay: 'Dec 1960',
      year: 1960,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Helligkorsgade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Kolding Folkeblad Christmas photograph of Helligkorsgade in December 1960 — five years before Føtex opened on this street and reshaped central Kolding’s small grocers and kiosks.',
      parsedText: {
        original: 'Helligkorsgade, Kolding. Juleudsmykning 1960. Til højre Østergades udmunding. Fotograf: Kolding Folkeblad. (B15339, Kolding Stadsarkiv)',
        translation: 'Christmas lights along Helligkorsgade in December 1960 (Kolding Folkeblad, Kolding Stadsarkiv B15339), showing Kolding’s main shopping street just before Føtex arrived in 1965.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2214862',
      citation: 'Dec 1960 · Kolding Folkeblad · Kolding Stadsarkiv (B15339)'
    },
    {
      id: 'archive_kolding_maelkemand_1968',
      src: 'story/archive/kolding-maelkemand-1968.jpg',
      thumb: 'story/archive/kolding-maelkemand-1968.jpg',
      title: 'Horse-drawn milk wagon in Kolding',
      dateDisplay: '1968',
      year: 1968,
      kind: 'photo',
      kindLabel: 'Archival photograph',
      parish: 'Kolding (Dreyersvej / Borthigsgade)',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Kolding milkman with his horse-drawn wagon stacked with milk bottle crates in 1968 — bringing to life Lena’s cherished family-book memory of running outside Poul and Karen’s kiosk to feed the milk-wagon horse a piece of old white bread.',
      parsedText: {
        original: 'Kolding. Mælkemand med hestevogn, 1968 (Dreyersvej / Borthigsgade). (B35711, Kolding Stadsarkiv)',
        translation: 'A Kolding milkman standing beside his horse-drawn delivery wagon in 1968 (Kolding Stadsarkiv B35711) — matching the daily morning milk deliveries outside Sct. Jørgens Gade 33 remembered by granddaughter Lena.'
      },
      highlights: [
        { label: 'The milk-wagon horse — fed old white bread on morning rounds', x: 18, y: 17, w: 37, h: 68 },
        { label: 'Milk crates & Kolding milkman on morning delivery', x: 48, y: 11, w: 35, h: 60 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/2228217',
      citation: '1968 · Kolding Stadsarkiv (B35711)'
    }
  ];

  // Extract a best year from a scan label/filename if not curated
  function inferYear(file, label, people) {
    const labelMatch = String(label || '').match(/\b(1[6-9]\d{2}|20\d{2})\b/);
    if (labelMatch) return Number(labelMatch[1]);
    const fileMatch = String(file || '').match(/(1[6-9]\d{2}|20\d{2})/);
    if (fileMatch) return Number(fileMatch[1]);
    const yrs = people.map(p => p.birthYear || p.deathYear).filter(Boolean);
    return yrs.length ? Math.min(...yrs) : 1800;
  }

  function inferKind(file, label) {
    if (/^scans\/ft\d{4}/i.test(file) || /census|folketælling/i.test(label)) return 'census';
    return 'parish';
  }

  function kindDisplay(kind) {
    if (kind === 'census') return 'Census';
    if (kind === 'photo') return 'Family photograph';
    return 'Parish register';
  }

  function buildCatalog(familyData) {
    const byId = new Map(familyData.people.map(p => [p.id, p]));
    const scanMap = new Map();

    for (const p of familyData.people) {
      for (const s of (p.scans || [])) {
        if (!scanMap.has(s.file)) {
          scanMap.set(s.file, { file: s.file, labels: [], people: [] });
        }
        const entry = scanMap.get(s.file);
        if (!entry.labels.includes(s.label)) entry.labels.push(s.label);
        if (!entry.people.some(x => x.id === p.id)) entry.people.push(p);
      }
    }

    const artifacts = [];
    for (const [file, info] of scanMap.entries()) {
      const curated = CURATED_SCANS[file] || {};
      const mappedEntry = MAPPED_HIGHLIGHTS[file] || {};
      const lead = info.people[0];
      const kind = curated.kind || inferKind(file, info.labels[0]);
      const year = curated.year || inferYear(file, info.labels[0], info.people);
      const placeObj = lead?.placeId ? familyData.places[lead.placeId] : null;
      const parish = curated.parish || (placeObj ? `${placeObj.name}, ${placeObj.region}` : 'Denmark');

      // Find best direct Arkivalieronline link from linked people matching this scan year/event
      let archiveUrl = curated.archiveUrl || null;
      if (!archiveUrl) {
        const yearStr = String(year);
        for (const p of info.people) {
          for (const l of (p.links || [])) {
            if (l.url && l.url.includes('arkivalieronline') && l.label.includes(yearStr)) {
              archiveUrl = l.url;
              break;
            }
          }
          if (archiveUrl) break;
        }
        if (!archiveUrl) {
          for (const p of info.people) {
            const firstAo = (p.links || []).find(l => l.url && l.url.includes('arkivalieronline'));
            if (firstAo) {
              archiveUrl = firstAo.url;
              break;
            }
          }
        }
      }

      // Build concise archival summary & notes from curated text or linked person records
      const summary = curated.summary || (lead?.notes || info.labels[0]);
      const parsedText = curated.parsedText || (mappedEntry.original ? { original: mappedEntry.original, translation: mappedEntry.translation } : null) || (() => {
        const notes = info.people
          .map(p => p.notes ? `${p.name}: ${p.notes}` : null)
          .filter(Boolean);
        const sources = [...new Set(info.people.map(p => p.source).filter(Boolean))];
        return notes.length ? {
          original: sources.join(' · '),
          translation: notes.join('\n\n')
        } : null;
      })();

      artifacts.push({
        id: file.replace(/^scans\/|\.jpg$/g, ''),
        src: file,
        thumb: curated.thumb || file,
        title: curated.title || info.labels[0],
        dateDisplay: curated.dateDisplay || String(year),
        year,
        kind,
        kindLabel: kindDisplay(kind),
        parish,
        branch: curated.branch || lead?.branch || 'root',
        grade: curated.grade || lead?.grade || 'A',
        peopleIds: info.people.map(p => p.id),
        summary,
        parsedText,
        highlights: (curated.highlights && curated.highlights.length) ? curated.highlights : (mappedEntry.highlights || []),
        archiveUrl,
        citation: `${curated.dateDisplay || year} · ${parish} · ${file.split('/').pop()}`
      });
    }

    for (const ph of FAMILY_PHOTOS) {
      artifacts.push({
        ...ph,
        parsedText: ph.parsedText || {
          original: 'Familiens bog om Poul og Karen',
          translation: ph.summary
        },
        highlights: ph.highlights || [],
        archiveUrl: ph.archiveUrl || null,
        citation: ph.citation || `${ph.dateDisplay} · ${ph.parish}`
      });
    }

    artifacts.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title));
    return artifacts;
  }

  // Curated editorial timeline stories (Tyler Beauchamp style: serif year, artifact, story, people)
  const TIMELINE_STORIES = [
    {
      id: 'story_1400',
      year: 1400,
      yearDisplay: '1400',
      branch: 'horlyk',
      grade: 'D',
      title: 'The noble patent in Aarhus',
      body: 'According to P. K. Hofmannsen’s 1955 monograph Slægten Ytzen, Hinrich Jütsen (Jude) received a patent of nobility in Aarhus on 12 April 1400. A documented 110-year archival gap separates him from the 1520s generation — kept transparently graded D.',
      peopleIds: ['hinrich_jutsen_1400', 'hans_jutzen_1530'],
      artifactFile: null
    },
    {
      id: 'story_1598',
      year: 1598,
      yearDisplay: '1598',
      branch: 'horlyk',
      grade: 'C',
      title: 'Langmose estate in Halk',
      body: 'Knud Hansen acquired the Langmose estate in Halk Sogn along the Little Belt, marrying Maren Fallesdatter from the island of Årø. Langmose became the family anchor for three generations of freeholders.',
      peopleIds: ['knud_hansen_1580', 'maren_fallesdatter', 'hans_knudsen_1550'],
      artifactFile: null
    },
    {
      id: 'story_1661',
      year: 1661,
      yearDisplay: '1661',
      branch: 'horlyk',
      grade: 'A',
      title: 'The oldest church-book wedding',
      body: 'On 19 February 1661 in Halk Kirke, frimand Simon Knudsen of Langmose married Ingeborg Hansdatter Boysen of Tange. It is the earliest direct church-register entry archived in the family tree — seven generations before Karen.',
      peopleIds: ['simon_knudsen_ytzen', 'ingeborg_hansdatter_boysen'],
      artifactFile: 'scans/halk_1660_p7.jpg',
      thumb: 'story/halk-1661.jpg'
    },
    {
      id: 'story_1663',
      year: 1663,
      yearDisplay: '1663',
      branch: 'horlyk',
      grade: 'A',
      title: 'King Frederik III confirms Langmose',
      body: 'On 21 November 1663, King Frederik III formally confirmed Simon Knudsen’s ancient freehold noble privileges at Langmose (Halkvej 140) — the estate whose white manor house still bears “LANGMOSE” over its doorway.',
      peopleIds: ['simon_knudsen_ytzen'],
      artifactFile: 'story/archive/halk-langmose.jpg'
    },
    {
      id: 'story_1675',
      year: 1675,
      yearDisplay: '1675',
      branch: 'horlyk',
      grade: 'A',
      title: 'Simon Ytzen’s candlesticks in Halk Kirke',
      body: 'In 1675, frimand Simon Knudsen (Ytzen) donated a pair of brass altar candlesticks to Halk Kirke engraved “Simon Ytzen Langmos 1675” — a physical relic from seven generations before Karen that still stands on the church altar.',
      peopleIds: ['simon_knudsen_ytzen', 'ingeborg_hansdatter_boysen'],
      artifactFile: 'story/archive/halk-kirke-interior-1925.jpg'
    },
    {
      id: 'story_1690',
      year: 1690,
      yearDisplay: '1690',
      branch: 'jensen',
      grade: 'B',
      title: 'A faded baptism at Pilgård',
      body: 'On the dunes of West Jutland in Sønder Nissum, Christen Christensen of Pilgård brought an infant daughter to the font on 7 May 1690. The child’s name has faded on the folio, but the August 1714 marriage proves daughter Maren’s lineage.',
      peopleIds: ['maren_christensdatter_pilgaard', 'christen_christensen_pilgaard'],
      artifactFile: 'scans/sondernissum_1684_p13.jpg'
    },
    {
      id: 'story_1709_starup',
      year: 1707,
      yearDisplay: '1707–1758',
      branch: 'horlyk',
      grade: 'A',
      title: 'Sønder Starup Kirke by Haderslev Fjord',
      body: 'Sitting directly on the shore of Haderslev Fjord, Sønder Starup Kirke anchors five archived folios proving Dorothea Jørgensdatter’s life in Lunding (1707–1758), Lucia Maria Schøler’s 1714 baptism in Vandling, and Nis Nissen’s Brorsbøl parents.',
      peopleIds: ['dorothea_jorgensdatter', 'niels_sorensen_lunding', 'lucia_maria_scholer'],
      artifactFile: 'story/archive/sstarup-kirke-haderslev.jpg'
    },
    {
      id: 'story_1709',
      year: 1709,
      yearDisplay: '1707–1709',
      branch: 'horlyk',
      grade: 'A',
      title: 'Alive as godmother in Lunding',
      body: 'Dorothea (Doret) Jørgensdatter married Niels Sørensen in Sønder Starup on 21 June 1707. Though a namesake “Doret Nilses” was buried in April 1708, folio 15 catches our Doeret Nilses standing alive as godmother in Lunding on 6 October 1709.',
      peopleIds: ['dorothea_jorgensdatter', 'niels_sorensen_lunding'],
      artifactFile: 'scans/sstarup_1709_p15.jpg'
    },
    {
      id: 'story_1714',
      year: 1714,
      yearDisplay: '1714',
      branch: 'horlyk',
      grade: 'A',
      title: 'The blacksmith’s daughter in Vandling',
      body: 'In 1714, blacksmith Friedrich (Johansen) Schøler and Boel Nielsdatter baptized daughter Lucia Maria in Sønder Starup. Two years later they baptized son Nicolaj, whose 1771 Øsby obituary revealed Friedrich’s patronymic Johansen.',
      peopleIds: ['lucia_maria_scholer', 'friedrich_scholer', 'boel_nielsdatter_lunding'],
      artifactFile: 'scans/sstarup_1714F_p20.jpg'
    },
    {
      id: 'story_1717',
      year: 1717,
      yearDisplay: '1716–1717',
      branch: 'horlyk',
      grade: 'A',
      title: 'Widowed and remarried in Lunding',
      body: 'Eight months after son Søren Nielsen Ravn’s baptism, Niels Sørensen died in February 1716. On 29 June 1717 widow Doret Nielses remarried Knud Pedersen, living in Lunding until her burial at age 81 in April 1758.',
      peopleIds: ['dorothea_jorgensdatter', 'niels_sorensen_lunding', 'soren_nielsen_ravn'],
      artifactFile: 'scans/sstarup_1717V_p25.jpg'
    },
    {
      id: 'story_1744',
      year: 1744,
      yearDisplay: '1744',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'A royal wedding permit in Skartved',
      body: 'On 6 August 1744 in Sønder Bjert — backed by a royal permit dated 31 July — smallholder Anders Jensen married Mette Jensdatter. Four months later, on Boxing Day, they baptized son Jens Andreassen.',
      peopleIds: ['andreas_jensen_sbjert', 'mette_jensdatter_sbjert', 'jens_andreassen_1744'],
      artifactFile: 'scans/sbjert_1699V_p56.jpg'
    },
    {
      id: 'story_1750',
      year: 1750,
      yearDisplay: '1750',
      branch: 'jensen',
      grade: 'A',
      title: 'Three generations on one Ulfborg page',
      body: 'When Mette Kirstine Andersdatter was baptized in Ulfkjær on 4 July 1750, the pastor recorded grandfather Henrich Poulsen and her grandmother (“Mormoderen”) together in a single entry.',
      peopleIds: ['mette_kirstine_andersdatter', 'henrich_poulsen_ulfkaer', 'kirsten_henriksdatter'],
      artifactFile: 'scans/ulfborg_1708F_p27.jpg'
    },
    {
      id: 'story_1759',
      year: 1759,
      yearDisplay: '1759',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'Two names for one father in Hejls',
      body: 'On one spread of the Hejls church book, the pastor wrote “Claus Hartvig” when burying eldest son Jochum in March 1759, then used his patronymic “Claus Hansen og Mette Clauses” when baptizing Catharina three months later.',
      peopleIds: ['catharina_hartvig_1759', 'claus_hartvig', 'mette_hansdatter_hejls'],
      artifactFile: 'scans/hejls_1739_p23.jpg'
    },
    {
      id: 'story_1771',
      year: 1771,
      yearDisplay: '1771',
      branch: 'horlyk',
      grade: 'A',
      title: 'Ninety years in Råd',
      body: 'Farmer and deputeret Hans Nissen Fallesen died in Råd, Øsby on 19 October 1771 aged 90 years and 1 month. His son Lauritz succeeded him on the farm and served as sworn parish judge (Sandemand).',
      peopleIds: ['hans_nissen_fallesen', 'lauritz_hansen_fallsen'],
      artifactFile: 'scans/osby_1764D_p9.jpg'
    },
    {
      id: 'story_1807',
      year: 1807,
      yearDisplay: '1807',
      branch: 'horlyk',
      grade: 'A',
      title: 'A wedding in Hammelev naming four parents',
      body: 'On 15 August 1807, Brorsbøl-born Nis Nissen married Lucia Maria Ravn in Hammelev. The pastor recorded both sets of parents in full — confirming Nis’s Starup roots and Sandemand Niels Ravn’s household.',
      peopleIds: ['nis_nissen_brorsbol', 'lucia_maria_ravn', 'nis_jorgensen_brorsbol', 'trine_kirstine_pedersdatter'],
      artifactFile: 'scans/hammelev_1807V_nis.jpg'
    },
    {
      id: 'story_1808',
      year: 1808,
      yearDisplay: '1808',
      branch: 'larsen',
      grade: 'A',
      title: 'The true baptism in Ladby, Kølstrup',
      body: 'On 20 November 1808 on Funen, Povel Hansen and Maria Larsdatter brought son Lars to the font in Kølstrup. Eighty-six years later, his 1895 death entry repeated the exact birthdate, overturning a confusing 1807 namesake.',
      peopleIds: ['lars_povelsen_1807', 'povel_hansen_1774', 'maria_larsdatter_1786'],
      artifactFile: 'scans/kolstrup_1808F_lars.jpg'
    },
    {
      id: 'story_1811',
      year: 1811,
      yearDisplay: '1811',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'A name with many spellings',
      body: 'Schjønnemann, Schønemann, Schönnemann, Skjønnemand — pastors never agreed on the spelling. On 16 November 1811 in Dalby, the surname stands underlined beneath Peder Lauritzen Skjønnemand’s baptism.',
      peopleIds: ['peder_lauritzen_skionnemand', 'lauritz_jensen_skionnemand', 'mette_hansdatter_hartwig'],
      artifactFile: 'scans/dalby_1762F_p45.jpg',
      thumb: 'story/daab-peder-1811.jpg'
    },
    {
      id: 'story_1816',
      year: 1816,
      yearDisplay: '1816',
      branch: 'horlyk',
      grade: 'A',
      title: 'Two Hammelev obituaries, five months apart',
      body: 'In July 1816, Cathrine Marie’s obituary named her mother Dorthe Sophie Christensdatter and noted her grandchildren “all called Hørlyk”. That December on the facing folio, Nis Nissen died at 50, leaving young Trine Kirstine.',
      peopleIds: ['cathrine_marie_christensdatter', 'dorthe_sophie_christensdatter', 'nis_nissen_brorsbol'],
      artifactFile: 'scans/hammelev_1816D_cathrine.jpg'
    },
    {
      id: 'story_1829',
      year: 1829,
      yearDisplay: '1829',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'Kathrine Hansen’s obituary in Taps',
      body: 'Dying at Løghuse aged 70½ on 17 May 1829, Catharina Clausdatter Hartvig left a half-page obituary naming her Hejls parents Claus Hartvig & Mette Hansdatter and daughter Mette married to Lauritz Jensen Schønemann in Tved.',
      peopleIds: ['catharina_hartvig_1759', 'claus_hartvig', 'mette_hansdatter_hartwig'],
      artifactFile: 'scans/taps_1829D_catharina.jpg'
    },
    {
      id: 'story_1838',
      year: 1838,
      yearDisplay: '1838',
      branch: 'larsen',
      grade: 'A',
      title: 'Four weddings in nine years',
      body: 'Ladby tailor and smallholder Lars Povlsen married four times between 1829 and 1838. His fourth wedding — to his 30-year-old housekeeper Kirstine Hansdatter — was echoed eighty-three years later by his great-grandson Carl Gustav.',
      peopleIds: ['lars_povelsen_1807', 'kirstine_hansdatter_1808', 'mette_cathrine_larsen'],
      artifactFile: 'scans/kolstrup_1895D_lars.jpg'
    },
    {
      id: 'story_1847',
      year: 1847,
      yearDisplay: '1847–1871',
      branch: 'jensen',
      grade: 'A',
      title: 'Guldbjerg Farm at Knakkervej 30',
      body: 'Local archive land-registry records (Klinkby A943) confirm carpenter-farmer Jens Pedersen Nerup owned Guldbjerg Farm (Knakkervej 30, Matrikel 26a) in Vandborg for twenty-four years — the West Jutland hill farm painted in 1946 and birthplace of twins Christen & Niels.',
      peopleIds: ['jens_pedersen_nerup', 'ane_marie_simonsdatter', 'christen_guldberg_jensen'],
      artifactFile: 'story/archive/vandborg-guldbjerg-1950.jpg'
    },
    {
      id: 'story_1856',
      year: 1856,
      yearDisplay: '1856',
      branch: 'jensen',
      grade: 'A',
      title: 'Twins at Guldberg farm',
      body: 'On 15 December 1856 at Guldberg in Vandborg, twins Christen and Niels were home-baptized the same day. Niels died before turning two, noted quietly in the margin; Christen grew up to become a mason and carry the Guldberg name.',
      peopleIds: ['christen_guldberg_jensen', 'niels_guldberg_jensen', 'jens_pedersen_nerup'],
      artifactFile: 'scans/vandborg_1856_christen.jpg',
      thumb: 'story/tvillinger-1856.jpg'
    },
    {
      id: 'story_1868',
      year: 1868,
      yearDisplay: '1868',
      branch: 'jensen',
      grade: 'A',
      title: '“3. Lorenz Peter i Ulborg”',
      body: 'Born in Jyndevad near the southern border, carpenter Lorentz Peter Pedersen moved 180 kilometers north to Ulfborg and Sønder Nissum. His mother Anna Catharina Klingenberg’s 1868 Burkal obituary bridges both ends of Jutland.',
      peopleIds: ['anna_catharina_klingenberg', 'lorentz_peter_pedersen', 'mariane_ulfkjaer'],
      artifactFile: 'scans/burkal_1863D_p15.jpg'
    },
    {
      id: 'story_1891',
      year: 1891,
      yearDisplay: '1891',
      branch: 'larsen',
      grade: 'A',
      title: 'The coachman and the Swedish certificate',
      body: 'Funen-born coachman Poul Larsen met Mathilde Gustavsdotter from Kräcklinge in Närke, Sweden, near Haderslev. On 24 October 1891 they married in Åstrup Kirke with her Swedish pastor’s certificate — and baptized baby Carl Gustav the very same day.',
      peopleIds: ['paul_larsen_1866', 'mathilde_gustavsdatter', 'carl_gustav_larsen'],
      artifactFile: 'scans/aastrup_1871V_p151.jpg',
      thumb: 'story/vielse-1891.jpg'
    },
    {
      id: 'story_1899_horlyk',
      year: 1899,
      yearDisplay: '1899',
      branch: 'horlyk',
      grade: 'A',
      title: '“Königl. Domäne Horlyk” near Hammelev',
      body: 'An 1899 postcard postmarked during Prussian rule captures the royal domain estate Hørlyk right beside Hammelev and Vojens — the historic place that gave the Hørlyk family its distinctive surname.',
      peopleIds: ['laurids_horlyk_1880', 'laurits_horlyk_1853', 'cathrine_marie_christensdatter'],
      artifactFile: 'story/archive/horlyk-domaenegaard-1899.jpg'
    },
    {
      id: 'story_1900_jernhyt',
      year: 1900,
      yearDisplay: '1880–1906',
      branch: 'horlyk',
      grade: 'A',
      title: 'Jernhyt & Hammelev under Prussia',
      body: 'Laurids Hørlyk (1880) and sister Augusta (1889) grew up in thatched-roof Jernhyt while Haderslev Amt belonged to Imperial Germany. In 1906, six years after this village photograph, young mason Laurids crossed north into Denmark and settled in Kolding.',
      peopleIds: ['laurids_horlyk_1880', 'augusta_horlyk', 'laurits_horlyk_1853'],
      artifactFile: 'story/archive/jernhyt-1900.jpg'
    },
    {
      id: 'story_1901',
      year: 1901,
      yearDisplay: '1901',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'Johanne of Veerst and Stagelund',
      body: 'When Johanne (“Hanne”) Jensdatter died in Brakker on 9 June 1901 aged 72, Pastor Kampmann in Egtved recorded her Veerst birth, parents Jens Iversen & Malene Andersdatter, and late husband Jens Pedersen Stagelund — a smallholder and shopkeeper long before Poul’s kiosk.',
      peopleIds: ['johanne_jensdatter_1829', 'jens_pedersen_1826'],
      artifactFile: 'scans/egtved_1901D_johanne.jpg'
    },
    {
      id: 'story_1911',
      year: 1911,
      yearDisplay: '1911',
      branch: 'jensen',
      grade: 'A',
      title: 'The mason’s household in Øse',
      body: 'Following work from Lemvig to Dybe, Fanø, Esbjerg, and Vinding, Christen Guldberg Jensen and Marie Kirstine settled in Øse. The 1911 census lists his exact 15 Dec 1856 Vandborg birth alongside Jensine Marie, Petrea, Jens, and Valdemar.',
      peopleIds: ['christen_guldberg_jensen', 'marie_kirstine_pedersen', 'jensine_marie_jensen'],
      artifactFile: 'scans/ft1911_ose_guldberg.jpg'
    },
    {
      id: 'story_1912_sydbaner',
      year: 1912,
      yearDisplay: '1911–1912',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'Kolding Sydbaner opens through Vonsild',
      body: 'Garland-draped steam locomotives inaugurated the Kolding Sydbaner railway at Vonsild Station — connecting uncle Kristian Schønnemann’s village directly to the tracks running right outside Ågade 3 in Kolding.',
      peopleIds: ['anna_johanne_schjonnemann', 'poul_larsen', 'laurids_horlyk_1880'],
      artifactFile: 'story/archive/vonsild-sydbaner-1911.jpg'
    },
    {
      id: 'story_1916_bramdrup',
      year: 1916,
      yearDisplay: '2 Nov 1916',
      branch: 'larsen',
      grade: 'A',
      title: 'Wedding at Bramdrup Kirke & Hvidsminde',
      body: 'Working together at the classical manor Hvidsminde in Nørre Bramdrup, coachman Carl Gustav Larsen and Anna Johanne Schjønnemann married at Bramdrup Kirke on 2 November 1916 before moving into Kolding.',
      peopleIds: ['carl_gustav_larsen', 'anna_johanne_schjonnemann', 'poul_larsen'],
      artifactFile: 'story/archive/bramdrup-kirke-1914.jpg'
    },
    {
      id: 'story_1916_dyrehave',
      year: 1916,
      yearDisplay: '1916–1917',
      branch: 'larsen',
      grade: 'A',
      title: 'Gravel-road Dyrehavegårdsvej',
      body: 'In 1916 Dyrehavegårdsvej in Kolding was still a tree-lined gravel road. That November, coachman Carl Gustav Larsen married Anna Johanne Schjønnemann in Bramdrup — and the following October their son Poul Andreas was born at Dyrehavegårdsvej 33.',
      peopleIds: ['poul_larsen', 'carl_gustav_larsen', 'anna_johanne_schjonnemann'],
      artifactFile: 'story/archive/kolding-dyrehavegaardsvej-1916.jpg'
    },
    {
      id: 'story_1917',
      year: 1917,
      yearDisplay: '1917–1919',
      branch: 'root',
      grade: 'A',
      title: 'Poul on Dyrehavegårdsvej, Karen in Ågade',
      body: 'All four grandparent lines converged on Kolding. Poul Andreas Larsen was born 14 October 1917 on Dyrehavegårdsvej 33; nineteen months later, Karen Marie Hørlyk (“Kanne”) arrived at Ågade 3, where her mason father gave her her lifelong nickname.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'carl_gustav_larsen', 'laurids_horlyk_1880'],
      artifactFile: 'scans/sn_1914F_p132.jpg',
      thumb: 'story/daab-poul-1917.jpg'
    },
    {
      id: 'story_1919_aagade',
      year: 1919,
      yearDisplay: '1914–1940',
      branch: 'horlyk',
      grade: 'A',
      title: 'The bricklayer’s street on Ågade',
      body: 'Kolding Stadsarkiv notes that master mason Chr. Jensen built the entire row on Ågade around 1914–1918 “to keep work for his best journeymen” — right beside Kolding Sydbaner’s railway tracks. At the white gabled house Ågade 3, mason Laurids Hørlyk and Jensine Marie raised six children.',
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'karen_horlyk', 'erna_horlyk'],
      artifactFile: 'story/archive/kolding-aagade-1914.jpg'
    },
    {
      id: 'story_1921',
      year: 1921,
      yearDisplay: '1921',
      branch: 'horlyk',
      grade: 'A',
      title: 'Two households at Ågade 3',
      body: 'In February 1921, Aunt Augusta ran a ground-floor shop at Ågade 3 while her brother Lauritz, Marie, Erna, Aage, and little Karen filled the second floor. Across town on Langelinie, widowed Carl Gustav married housekeeper Anne Marie that September.',
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'augusta_horlyk', 'karen_horlyk'],
      artifactFile: 'scans/ft1921_aagade3.jpg',
      thumb: 'story/aagade-1921.jpg'
    },
    {
      id: 'story_1923_langelinie',
      year: 1923,
      yearDisplay: '1921–1929',
      branch: 'larsen',
      grade: 'A',
      title: 'Langelinie & Borgergade in Kolding',
      body: 'After Anna Johanne’s early death, widowed Carl Gustav lived on Langelinie with three-year-old Poul, married housekeeper Anne Marie Fredslund in September 1921, welcomed son Laurits at Langelinie 12 in 1923, and moved just around the corner to Borgergade 10.',
      peopleIds: ['carl_gustav_larsen', 'anne_marie_fredslund', 'poul_larsen', 'laurits_larsen_1923'],
      artifactFile: 'story/archive/kolding-langelinie-1937.jpg'
    },
    {
      id: 'story_1935_barber',
      year: 1935,
      yearDisplay: 'ca. 1935–1940',
      branch: 'larsen',
      grade: 'A',
      title: 'Young barber Poul in central Kolding',
      body: 'While Karen stood behind the counter of a small chocolate shop on Munkegade, Poul trained and cut hair in Kolding’s traditional men’s barbershops — rooms of carved walnut mirrors, reclining leather chairs, and hot towels.',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      artifactFile: 'story/archive/kolding-barbersalon-1935.jpg'
    },
    {
      id: 'story_1940',
      year: 1940,
      yearDisplay: 'ca. 1940',
      branch: 'root',
      grade: 'A',
      title: 'The kiss under the stairs',
      body: 'Behind the counter of a small chocolate shop on Munkegade stood Karen; nearby, young barber Poul cut hair. One evening Karen’s youngest brother Bent — then under ten — walked past the Ågade 3 staircase and caught them kissing underneath.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'bent_horlyk'],
      artifactFile: 'story/gathering.jpg'
    },
    {
      id: 'story_1943_erna',
      year: 1944,
      yearDisplay: '1943–1944',
      branch: 'horlyk',
      grade: 'A',
      title: 'The Hørlyk sisters at Kolding’s studio',
      body: 'Kolding photographers Knudsen og Jochumsen preserved studio portraits of Karen’s eldest sister Erna Guldberg Hørlyk of Ågade (1944, B9143) and a younger Ågade sister (1943, B9142 — matching Elna Hørlyk in the 1943 directory), alongside two 1941 Hørlyck parent-age portraits awaiting family confirmation.',
      peopleIds: ['erna_horlyk', 'elna_horlyk', 'laurids_horlyk_1880', 'jensine_marie_jensen'],
      artifactFile: 'story/archive/erna-horlyk-1944.jpg'
    },
    {
      id: 'story_1948',
      year: 1948,
      yearDisplay: '1948–1955',
      branch: 'root',
      grade: 'C',
      title: 'The barbershop in Gesten',
      body: 'After starting married life on Kærmindevej in Kolding — where Lis and Jytte were born — Poul and Karen moved via Sørvad to Gesten. On the main street Poul opened his own barbershop with chrome chairs, a tall stove, and an aquarium.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/barber.jpg'
    },
    {
      id: 'story_1952_soes',
      year: 1952,
      yearDisplay: '1952–1953',
      branch: 'root',
      grade: 'A',
      title: 'Upstairs over Købmand Otto Søes',
      body: 'While Poul cut hair on Gesten’s Hovedgaden, the family lived on the 1st floor above grocer Otto Søes’s shop at Tværgade 19. Karen helped out in the household, where the Søes family nicknamed her “Lasse” — a friendship that lasted a lifetime.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/archive/gesten-soes-1952.jpg'
    },
    {
      id: 'story_1955',
      year: 1955,
      yearDisplay: '1955–1985',
      branch: 'root',
      grade: 'A',
      title: 'The kiosk on Sct. Jørgens Gade',
      body: 'On 6 December 1955, Poul and Karen opened their basement corner kiosk at Sct. Jørgens Gade 33 & Vesterbrogade — selling newspapers, magazines, chocolate, lottery slips, and rotary phone calls for nearly thirty years alongside their Scottish terriers Skot and Daisy.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/kiosk.jpg'
    },
    {
      id: 'story_1965_fotex',
      year: 1965,
      yearDisplay: '1965–1977',
      branch: 'root',
      grade: 'A',
      title: 'The secret Føtex coffee run',
      body: 'When Føtex opened in Helligkorsgade in 1965 inside Bruun’s former tobacco factory, Karen held out for Købmand Sørensen’s freshly ground coffee as long as she could — and even after prices won her over, she refused to walk past Sørensen carrying a white Føtex bag.',
      peopleIds: ['karen_horlyk', 'poul_larsen'],
      artifactFile: 'story/archive/kolding-fotex-1977.jpg'
    },
    {
      id: 'story_1968_milk',
      year: 1968,
      yearDisplay: '1955–1968',
      branch: 'root',
      grade: 'A',
      title: 'Bread for the milk-wagon horse',
      body: 'Milk still arrived by horse-drawn wagon along Kolding’s streets into the late 1960s. Whenever granddaughter Lena stayed overnight behind the kiosk at Sct. Jørgens Gade 33, she ran out in the morning to feed the milkman’s horse a piece of old white bread.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/archive/kolding-maelkemand-1968.jpg'
    },
    {
      id: 'story_1970s',
      year: 1973,
      yearDisplay: '1970s',
      branch: 'root',
      grade: 'A',
      title: 'The corner shops on Sct. Jørgens Gade',
      body: 'A 1970s Kolding Stadsarkiv street view looking down Sct. Jørgens Gade toward Kolding By- og Amtssygehus captures the neighborhood recalled in the family book: Poul and Karen’s vertical KIOSK sign on the left corner of Vesterbrogade, the bakery and ice-cream shop across the crossing, and the grocer diagonally opposite.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/sct-joergens-gade-1970s.jpg'
    },
    {
      id: 'story_2018',
      year: 2018,
      yearDisplay: '1988–2020',
      branch: 'root',
      grade: 'A',
      title: 'Nearly a hundred years',
      body: 'Poul died in December 1988 aged 71. Karen outlived him by nearly thirty years, passing on 13 July 2018 at 99 — the family joked she timed it to avoid a formal 100th-birthday handshake from the mayor of Kolding.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/table.jpg'
    }
  ];

  return {
    buildCatalog,
    TIMELINE_STORIES
  };
})();
