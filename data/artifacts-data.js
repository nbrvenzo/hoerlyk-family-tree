/**
 * Archival Artifacts & Curated Timeline Stories
 * Combines all 67 archived primary parish & census scans with the 7 family-book
 * photographs, verified transcriptions, interactive zoom callouts, and 29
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
      const parsedText = curated.parsedText || (() => {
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
        highlights: curated.highlights || [],
        archiveUrl,
        citation: `${curated.dateDisplay || year} · ${parish} · ${file.split('/').pop()}`
      });
    }

    for (const ph of FAMILY_PHOTOS) {
      artifacts.push({
        ...ph,
        parsedText: {
          original: 'Familiens bog om Poul og Karen',
          translation: ph.summary
        },
        highlights: [],
        archiveUrl: null,
        citation: `${ph.dateDisplay} · ${ph.parish}`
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
      yearDisplay: '1663–1675',
      branch: 'horlyk',
      grade: 'A',
      title: 'King Frederik III confirms Langmose',
      body: 'On 21 November 1663, King Frederik III formally confirmed Simon Knudsen’s ancient freehold noble privileges at Langmose. Twelve years later, Simon inscribed “Simon Ytzen Langmose 1675” onto the standing altar of Halk Kirke.',
      peopleIds: ['simon_knudsen_ytzen'],
      artifactFile: 'scans/halk_1660_p13.jpg'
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
