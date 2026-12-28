/**
 * Archival Artifacts & Curated Timeline Stories
 * Combines all 67 archived primary parish & census scans with 66 family-book and
 * archival photographs, verified transcriptions, interactive zoom callouts, and 45
 * chronological timeline stories (1400-2020) grounded strictly in verified sources.
 */
window.ARCHIVE_DATA = (() => {
  // Curated archival metadata for marquee scans (keyed by scan path)
  const CURATED_SCANS = {
    'scans/halk_1660_p7.jpg': {
      title: 'Den ældste vielse i kirkebøgerne',
      dateDisplay: '19. feb. 1661',
      year: 1661,
      kind: 'parish',
      parish: 'Halk Sogn, Haderslev Amt',
      thumb: 'story/halk-1661.jpg',
      summary: 'Den tidligste dokumenterede vielse i slægtstræets kirkebøger: frimand Simon Knudsen fra Langmose og Ingeborg Hansdatter Boysen, trolovet 13. dec. 1660 og viet 19. feb. 1661 i Halk.',
      parsedText: {
        original: '1661 · Den 19. Febr. Simon Knudsen i Langmose og Ingeborg Hansdatter (trolovet 13. Dec. 1660).',
        translation: 'Viet 19. februar 1661 i Halk: Simon Knudsen i Langmose og Ingeborg Hansdatter efter trolovelse den 13. december 1660. To år senere stadfæstede Frederik 3. Simons frimandsprivilegier på Langmose.'
      }
    },
    'scans/halk_1660_p13.jpg': {
      title: 'Ingeborg Simonsdatters dåb',
      dateDisplay: '16. dec. 1680',
      year: 1680,
      kind: 'parish',
      parish: 'Halk Sogn, Haderslev Amt',
      summary: 'Dåb af Ingeborg Simonsdatter i Halk som datter af Simon Knudsen i Langmose - bindeleddet mellem Hørlyk/Fallesen-linjen og vielsen i Halk i 1661.'
    },
    'scans/sondernissum_1684_p13.jpg': {
      title: 'En falmet dåbsindførsel fra Pilgård',
      dateDisplay: '7. maj 1690',
      year: 1690,
      kind: 'parish',
      parish: 'Sønder Nissum Sogn, Ringkøbing Amt',
      summary: 'Dåb af en datter af Christen Christensen på Pilgård i Sønder Nissum. Barnets fornavn er falmet på bladet fra 1690; Marens forældre bekræftes uafhængigt ved hendes vielse i august 1714.'
    },
    'scans/halk_1660_p37.jpg': {
      title: 'Vielse af Lauritz Hansen og Ingeborg',
      dateDisplay: '2. aug. 1703',
      year: 1703,
      kind: 'parish',
      parish: 'Halk Sogn, Haderslev Amt',
      summary: 'Vielse i Halk kirkebog mellem gårdmand Lauritz Hansen i Nørballe og Ingeborg Simonsdatter i Langmose.'
    },
    'scans/sstarup_1700_p13.jpg': {
      title: 'Niels Sørensen og Dorets vielse',
      dateDisplay: '21. juni 1707',
      year: 1707,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Første af fem sammenhængende blade i Sønder Starup kirkebog, der dokumenterer Dorothea (Doret) Jørgensdatters identitet: trolovet 24. feb. og viet 21. juni 1707 til Niels Sørensen i Lunding.'
    },
    'scans/sstarup_1700_p14.jpg': {
      title: 'Smed Friedrich Schølers vielse',
      dateDisplay: '24. juli 1709',
      year: 1709,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Dokumenterer Boel Nielsdatters pigenavn og oprindelse i Lunding ved hendes vielse til smeden Friedrich (Johansen) Schøler i Vandling.'
    },
    'scans/sstarup_1709_p15.jpg': {
      title: 'I live som gudmor i Lunding',
      dateDisplay: '6. okt. 1709',
      year: 1709,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Viser, at en tidligere begravelse i april 1708 af en »Doret Nilses« gjaldt en navnesøster: atten måneder senere stod vores Doeret Nilses i Lunding i live som gudmor ved Jess Pedersens datter Maris dåb.',
      parsedText: {
        original: 'Den 19 post Trinitatis [6 Oct 1709] Filia Mari Jess Pedersens i Lunding … Doeret Nilses i Lunding Faderske.',
        translation: '19. søndag efter trinitatis (6. oktober 1709) blev Jess Pedersens datter Mari i Lunding døbt; Doeret Nilses i Lunding stod som gudmor (faderske).'
      },
      highlights: [
        { label: '6. okt. 1709 - Doeret Nilses i Lunding i live som gudmor', x: 4, y: 58, w: 46, h: 12 }
      ]
    },
    'scans/sstarup_1714F_p20.jpg': {
      title: 'Lucia Maria Schølers dåb',
      dateDisplay: '1714',
      year: 1714,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Dåbsindførsel for Lucia Maria (»Filia Lucia Maria, Friderich Schullers i Wandling«), senere gift med kirkeværge Søren Nielsen Ravn.'
    },
    'scans/sondernissum_1684_p49.jpg': {
      title: 'Houni Eriksen og Maren på Pilgård',
      dateDisplay: 'aug. og 18. nov. 1714',
      year: 1714,
      kind: 'parish',
      parish: 'Sønder Nissum Sogn, Ringkøbing Amt',
      summary: 'Rummer både vielsen i august 1714 mellem Houni Eriksen og Maren Christensdatter fra Pilgård samt deres søn Erik Hounisens dåb den 18. november 1714.'
    },
    'scans/sstarup_1700_p22.jpg': {
      title: 'Søren Nielsen Ravns dåb',
      dateDisplay: '23. juni 1715',
      year: 1715,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: '1. søndag efter trinitatis (23. juni) 1715: dåb i Lunding af den senere kirkeværge i Hammelev, Søren Nielsen Ravn.'
    },
    'scans/sstarup_1716D_p24.jpg': {
      title: 'Niels Sørensens begravelse og Nicolaj Schøler',
      dateDisplay: '19. feb. 1716 og 6. jan. 1717',
      year: 1716,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'To vigtige fund på samme opslag: Niels Sørensen i Lundings begravelse den 19. feb. 1716 (otte måneder efter sønnen Sørens dåb) og Nicolaj Schølers dåb den 6. jan. 1717, som bekræfter faderen Friedrich Johansen Schøler.'
    },
    'scans/sstarup_1717V_p25.jpg': {
      title: 'Enken Dorets andet ægteskab i Lunding',
      dateDisplay: '29. juni 1717',
      year: 1717,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Seksten måneder efter Niels Sørensens død giftede enken »Doret Nielses i Lunding« sig med Knud Pedersen i Lunding - og binder hendes liv sammen fra 1707 til 1758.'
    },
    'scans/halk_1660_p46.jpg': {
      title: 'Birthe Lauritzdatters dåb',
      dateDisplay: '23. okt. 1720',
      year: 1720,
      kind: 'parish',
      parish: 'Halk Sogn, Haderslev Amt',
      summary: 'Dåb i Halk af Birthe Lauritzdatter i Nørballe (født 18. okt. 1720), barnebarn af Simon Knudsen (Ytzen) på Langmose.'
    },
    'scans/osby_1690F_p99.jpg': {
      title: 'Lauritz Hansen Fallsens dåb',
      dateDisplay: '18. sep. 1720',
      year: 1720,
      kind: 'parish',
      parish: 'Øsby Sogn, Haderslev Amt',
      summary: 'Dåb i Råd, Øsby, af den senere sandemand Lauritz Hansen Fallsen.'
    },
    'scans/sbjert_1699V_p56.jpg': {
      title: 'Kongelig vielsesbevilling i Skartved',
      dateDisplay: '6. aug. 1744',
      year: 1744,
      kind: 'parish',
      parish: 'Sønder Bjert Sogn, Vejle Amt',
      summary: 'Vielse nr. 4 af Anders (Andreas) Jensen og Mette Jensdatter den 6. august 1744 i Sønder Bjert efter kongelig bevilling dateret 31. juli 1744.'
    },
    'scans/ulfborg_1708F_p27.jpg': {
      title: 'Tre generationer på én side i Ulfborg',
      dateDisplay: '4. juli 1750',
      year: 1750,
      kind: 'parish',
      parish: 'Ulfborg Sogn, Ringkøbing Amt',
      summary: 'Dåb af Mette Kirstine Andersdatter i Ulfkjær, Ulfborg, hvor hendes unavngivne mormor (»Mormoderen«) står ved døbefonten sammen med morfaderen Henrich Poulsen.'
    },
    'scans/sstarup_1758D_p72.jpg': {
      title: 'Enken Doret Knuds begravet 81 år gammel',
      dateDisplay: '18. apr. 1758',
      year: 1758,
      kind: 'parish',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      summary: 'Sidste led i bevisrækken over fem blade i Sønder Starup: enken »Doret Knuds i Lunding« begravet 18. april 1758, 81 år gammel (født ca. 1677).'
    },
    'scans/hejls_1739_p23.jpg': {
      title: 'To navne for den samme far i Hejls',
      dateDisplay: '4. mar. og 4. juni 1759',
      year: 1759,
      kind: 'parish',
      parish: 'Hejls Sogn, Vejle Amt',
      summary: 'Ved Catharinas dåb den 4. juni 1759 kaldes faderen ved patronym (»Claus Hansen og Mette Clauses«), mens den modstående begravelse den 4. marts 1759 af ældstesønnen Jochum kalder ham »Claus Hartvig«.'
    },
    'scans/osby_1764D_p9.jpg': {
      title: 'Halvfems år i Råd',
      dateDisplay: '19. okt. 1771',
      year: 1771,
      kind: 'parish',
      parish: 'Øsby Sogn, Haderslev Amt',
      summary: 'Udførlig dødsindførsel i Øsby for gårdmand og deputeret Hans Nissen Fallesen, 90 år og 1 måned gammel, med sønnerne Lauritz (på gården i Råd), Nis og Fall nævnt.'
    },
    'scans/dalby_1762F_p11.jpg': {
      title: 'Lauritz Jensens rettede dåb',
      dateDisplay: '17. juli 1773',
      year: 1773,
      kind: 'parish',
      parish: 'Dalby Sogn, Vejle Amt',
      summary: 'Døbt 22. juli 1773 i Tved, Dalby (nr. 5). Faderens navn har en overstreget »NB«-rettelse, som afklares af forældrenes vielse i Dalby den 30. okt. 1772.'
    },
    'scans/dalby_1762V_p93.jpg': {
      title: 'Lauritz Skiønnemand og Mette Hartwig',
      dateDisplay: '29. maj 1802',
      year: 1802,
      kind: 'parish',
      parish: 'Dalby Sogn, Vejle Amt',
      summary: 'Vielse nr. 2 i Dalby, der udtrykkeligt nævner bruden Mette Hansdatters forældre som sognefoged Hans Hansen og Catharina Clausdatter i Tved.'
    },
    'scans/osby_1764D_p48.jpg': {
      title: 'Sandemand Lauritz Fallsens dødsindførsel',
      dateDisplay: '9. mar. 1806',
      year: 1806,
      kind: 'parish',
      parish: 'Øsby Sogn, Haderslev Amt',
      summary: 'Død 85 år og 5 måneder gammel i Råd, Øsby; den udførlige dødsindførsel nævner datteren Kirsten og det unge barnebarn Lauritz Hørlyk i Hammelev.'
    },
    'scans/hammelev_1807V_nis.jpg': {
      title: 'Nis Nissen og Lucia Maria Ravns vielse',
      dateDisplay: '15. aug. 1807',
      year: 1807,
      kind: 'parish',
      parish: 'Hammelev Sogn, Haderslev Amt',
      summary: 'Vielsesregistret 1807 nr. 5 (blad 239), som nævner begge sæt forældre med fulde navne: afdøde gårdfolk Nis Jørgensen og Trine Kirstine Pedersdatter i Brorsbøl, Starup Sogn, samt sandemand Niels Ravn og afdøde Mette Marie Büchholt i Hammelev.',
      parsedText: {
        original: '5. | 15 Aug. | Ungkarl Nis Nissen, en Søn af afgangne Gaardfolk Nis Jørgensen og Trine Kirstine Pedersdatter af Brorsbøl, Starup Sogn, med Pigen Lucie Marie Ravn, en ægte Datter af Sandemanden Niels Ravn og afgangne Mette Marie Büchholt i Hammelef. De bleve før trolovede og paa vedkommende Steder proclamerede.',
        translation: 'Nr. 5, 15. august 1807: Ungkarl Nis Nissen, søn af afdøde gårdfolk Nis Jørgensen og Trine Kirstine Pedersdatter i Brorsbøl, Starup Sogn, viet til pigen Lucie Marie Ravn, ægte datter af sandemand Niels Ravn og afdøde Mette Marie Büchholt i Hammelev. Forinden trolovet (18. apr. 1807, nr. 4) og lyst i begge sogne.'
      },
      highlights: [
        { label: '15. aug. 1807 - Vielse nr. 5 med begge forældrepar nævnt', x: 54, y: 55, w: 35, h: 15 }
      ]
    },
    'scans/kolstrup_1808F_lars.jpg': {
      title: 'Den rigtige dåb i Ladby, Kølstrup',
      dateDisplay: '20. nov. 1808',
      year: 1808,
      kind: 'parish',
      parish: 'Kølstrup Sogn, Odense Amt',
      summary: 'Dåb af Lars Povlsen den 20. november 1808 som søn af Povel Hansen og Maria Larsdatter i Ladby - afklarer den fynske linje og afviser en tidligere forveksling med en navnebror fra 1807.'
    },
    'scans/dalby_1762F_p45.jpg': {
      title: 'Peder Lauritzen Skjønnemands dåb',
      dateDisplay: '15. nov. 1811',
      year: 1811,
      kind: 'parish',
      parish: 'Dalby Sogn, Vejle Amt',
      thumb: 'story/daab-peder-1811.jpg',
      summary: 'Fødsel nr. 9 i Dalby (døbt 16. nov. 1811) for Peder Lauritzen Skjønnemand i Tved - den tidligste kirkebogsindførsel, hvor det understregede slægtsnavn optræder direkte.'
    },
    'scans/hammelev_1816D_cathrine.jpg': {
      title: 'Cathrine Marie og Hørlyk-navnet',
      dateDisplay: '27. juli 1816',
      year: 1816,
      kind: 'parish',
      parish: 'Hammelev Sogn, Haderslev Amt',
      summary: 'Hammelev Døde 1816 nr. 7 (blad 309): dokumenterer Cathrine Maries fødsel i foråret 1737, oplyser moderen »Dorthe Sophie Christens Dr.«, nævner ægtemanden Niels Hansen (»Hans Thomsens og Ingeborg Hanses Søn af Ladegaard«) og opremser sønnen Christian Nielsens børn »alle kaldet Hørlyk«.',
      parsedText: {
        original: '7 | 27 Jul. | 31 Jul. | Cathrine Marie Nielses af Hammelef var født sammesteds i Foraaret 1737 af Ægteforældrene og Gaardfolkene, Sandemanden Christian Pedersen og Dorthe Sophie Christens Dr.; blev givt den 6te October 1758 med daværende Ungkarl Niels Hansen, Hans Thomsens og Ingeborg Hanses Søn af Ladegaard … 1, Christian Nielsen er givt paa Gaarden i Hammelef med Kiersten, Lauritz Jensen Pallesens Dr. af Raar, Vedsted Sogn, har Børnene: Dorthe Maria, Niels Christian og Lauritz Jensen, alle kaldet Hørlyk.',
        translation: 'Nr. 7, død 27. juli, begravet 31. juli 1816: Cathrine Marie Nielses i Hammelev, født samme sted i foråret 1737 af gårdfolkene sandemand Christian Pedersen og Dorthe Sophie Christensdatter; gift 6. oktober 1758 med Niels Hansen (søn af Hans Thomsen og Ingeborg Hanses i Ladegaard, død 12. maj 1805). Nævner sønnen Christian Nielsen på gården i Hammelev med hustruen Kiersten og børnene Dorthe Maria, Niels Christian og Lauritz Jensen - »alle kaldet Hørlyk«. Død 79 år og nogle måneder gammel.'
      },
      highlights: [
        { label: '27. juli 1816 - Cathrine Marie nr. 7 (forældre og Hørlyk-børnebørn)', x: 55, y: 69, w: 34, h: 27 }
      ]
    },
    'scans/hammelev_1816D_nis.jpg': {
      title: 'Nis Nissens dødsindførsel i Hammelev',
      dateDisplay: '21. dec. 1816',
      year: 1816,
      kind: 'parish',
      parish: 'Hammelev Sogn, Haderslev Amt',
      summary: 'Hammelev Døde 1816 nr. 11 (blad 310-311) samt fortsættelsen af Cathrine Maries indførsel nr. 7 øverst til venstre. Dokumenterer Nis Nissens nøjagtige fødselsdato (8. marts 1766 i Brorsbøl), forældre, vielse 15. aug. 1807 og tre børn.',
      parsedText: {
        original: '11. | 21 Dec. | 29 Dec. | Nis Nissen af Hammelef var født i Brorsbøl, Starup Sogn, den 8de Marts 1766 af Ægteforældrene og Gaardfolkene Nis Jørgensen og Trine Kirstine Peders Dr., tjente i Eftertiden nogle Aar iblant fremmede, givtede sig den 15de August 1807 med daværende Pige Lucia Maria Ravn, afgangne Gaardfolkes Niels Ravns og Mette Maria Büchholts ægte Datter i Hammelef, avlede ved hende Mette Kirstine, Nis og Trine Kirstine, alle kaldet Nissen, levede i Ægteskab 9 Aar og 4 Maaneder, samt døde noget over 50¾ Aar gammel.',
        translation: 'Nr. 11, død 21. december, begravet 29. december 1816: Nis Nissen i Hammelev, født i Brorsbøl, Sønder Starup Sogn, den 8. marts 1766 af gårdfolkene Nis Jørgensen og Trine Kirstine Pedersdatter. Gift 15. august 1807 med Lucia Maria Ravn, ægte datter af afdøde gårdfolk Niels Ravn og Mette Marie Büchholt i Hammelev; fik børnene Mette Kirstine, Nis og Trine Kirstine (alle Nissen). Levede i ægteskab i 9 år og 4 måneder og døde godt 50¾ år gammel.'
      },
      highlights: [
        { label: '21. dec. 1816 - Nis Nissen nr. 11 (født 8. marts 1766 og forældre)', x: 14, y: 76, w: 37, h: 20 },
        { label: 'Blad 311 øverst - Hustru Lucia Maria Ravn og 3 børn', x: 54, y: 6, w: 34, h: 11 },
        { label: 'Blad 310 øverst - Slutningen af Cathrine Marie nr. 7 (79 år)', x: 14, y: 6, w: 37, h: 21 }
      ]
    },
    'scans/taps_1829D_catharina.jpg': {
      title: 'Kathrine Hansens dødsindførsel i Taps',
      dateDisplay: '17. maj 1829',
      year: 1829,
      kind: 'parish',
      parish: 'Taps Sogn, Vejle Amt',
      summary: 'Taps Døde 1829 nr. 5 (blad 118): forbinder tre generationer i én indførsel - forældrene Claus Hartvig og Mette Hansdatter i Hejls, ægtemanden Hans Hansen (død 8. maj 1823) samt datteren Mette Hansdatter, gift med Lauritz Jensen Schønemann i Tved.',
      parsedText: {
        original: '5. | 17. Mai | 23. Mai | Kathrine Hansen i Løghuse, var fød i Heils Ao 1758, sidst i November af sal. Ægteforældre forhen værende Landbolsfolk Claus Hartvig og Hustrue Mette Hansdatter. Ao 1779 indlod hun sig i Ægteskab med daværende Ungkarl Hans Hansen af Vesterby, med hvem hun levede indtil Aaret 1823 den 8 Mai da han ved Døden afgik … Hun opnaaede en Alder af 70 Aar og 6 Maaneder … 1, Mette Hansdatter, gift med Lauritz Jensen Schønemann i Tved, og ved ham Moder til 4 Børn: a, Sophie b, Hans c, Jeppe d, Peder, alle med Stammnavnet Schønemann.',
        translation: 'Nr. 5, død 17. maj, begravet 23. maj 1829: Kathrine Hansen i Løghuse, født i Hejls sidst i november 1758 af afdøde landbolsfolk Claus Hartvig og hustru Mette Hansdatter. Gift i 1779 med Hans Hansen i Vesterby (død 8. maj 1823). Død 70 år og 6 måneder gammel; efterlod tre døtre, heriblandt Mette Hansdatter, gift med Lauritz Jensen Schønemann i Tved med fire børn (Sophie, Hans, Jeppe og Peder Schønemann).'
      },
      highlights: [
        { label: '17. maj 1829 - Kathrine Hansen nr. 5 (Hartvig → Schønemann)', x: 17, y: 31, w: 33, h: 55 }
      ]
    },
    'scans/vandborg_1856_christen.jpg': {
      title: 'Tvillinger på Guldberg',
      dateDisplay: '15. dec. 1856',
      year: 1856,
      kind: 'parish',
      parish: 'Vandborg Sogn, Ringkøbing Amt',
      thumb: 'story/tvillinger-1856.jpg',
      summary: 'Vandborg fødte nr. 7 og 8 med »Tvillinger« i marginen: tvillingebrødrene Christen og Niels født på Guldberg af Jens Pedersen Nerup og Ane Marie Simonsdatter, med en marginalnote om Niels’ død i november 1858.'
    },
    'scans/burkal_1863D_p15.jpg': {
      title: '»3. Lorenz Peter i Ulborg«',
      dateDisplay: '3. maj 1868',
      year: 1868,
      kind: 'parish',
      parish: 'Burkal Sogn, Tønder Amt',
      summary: 'Anna Catharina Klingenbergs dødsindførsel i Burkal 1868 nævner udtrykkeligt hendes overlevende søn »3. Lorenz Peter i Ulborg« og forbinder den vestjyske tømrer Lorentz Peter Pedersen direkte tilbage til Jyndevad ved grænsen.'
    },
    'scans/aastrup_1871V_p151.jpg': {
      title: 'Kusken og den svenske attest',
      dateDisplay: '24. okt. 1891',
      year: 1891,
      kind: 'parish',
      parish: 'Åstrup Sogn, Haderslev Amt',
      thumb: 'story/vielse-1891.jpg',
      summary: 'Vielse nr. 4 mellem den fynskfødte kusk Poul Larsen og svenskfødte Mathilde Gustavsdotter i Åstrup Kirke - med bemærkning om skudsmålsattesten fra Kräcklinge, Örebro län, samme dag som deres søn Carl Gustav blev døbt.'
    },
    'scans/kolstrup_1895D_lars.jpg': {
      title: 'Lars Povlsens død bekræfter 20. nov. 1808',
      dateDisplay: '21. apr. 1895',
      year: 1895,
      kind: 'parish',
      parish: 'Kølstrup Sogn, Odense Amt',
      summary: 'Dødsindførsel nr. 3 (blad 272) i Kølstrup for skrædder og husmand Lars Povlsen i Ladby, 86 år, hvor der udtrykkeligt står »f. i Kølstrup 20 Novbr. 1808« - hvilket endeligt fastslår Povel Hansen som far med kildegrad A.'
    },
    'scans/egtved_1901D_johanne.jpg': {
      title: 'Johanne fra Veerst og Stagelund',
      dateDisplay: '9. juni 1901',
      year: 1901,
      kind: 'parish',
      parish: 'Egtved Sogn, Vejle Amt',
      summary: 'Egtved 1901 Døde Kvindekøn (blad 176): død 9. juni 1901 i Brakker, Øster Starup, begravet 13. juni på Egtved Kirkegård, 72 år - samler Veerst, forældrene Jens Iversen og Malene Andersdatter samt ægtemanden Jens Pedersen Stagelund i én indførsel.',
      parsedText: {
        original: '0 | 9 Juni 1901, Brakker, Starup Sogn, Brusk Herred | Egtved Kirkegaard, 13 Juni 1901 | Johanne Jensen | Husejerske i Brakker. Født i Veerst, Datter af Gaardmand Jens Iversen og Hustru Malene Andersdatter. Enke efter Jens Pedersen Stagelund af Egtved Skov. | 72 Aar.',
        translation: 'Død 9. juni 1901 i Brakker, Øster Starup Sogn; begravet 13. juni 1901 på Egtved Kirkegård: Johanne Jensen, husejerske i Brakker, 72 år. Født i Veerst, datter af gårdmand Jens Iversen og hustru Malene Andersdatter; enke efter Jens Pedersen Stagelund i Egtved Skov.'
      },
      highlights: [
        { label: '9. juni 1901 - Johanne Jensen (Veerst, forældre og Stagelund)', x: 15, y: 47, w: 66, h: 12 }
      ]
    },
    'scans/ft1911_ose_guldberg.jpg': {
      title: 'Murerens husstand i Øse',
      dateDisplay: '1. feb. 1911',
      year: 1911,
      kind: 'census',
      parish: 'Øse Sogn, Ribe Amt',
      summary: 'Folketællingen 1911 dokumenterer murer Kristen Jensens fødselsdato (15. dec. 1856, Vandborg) sammen med hustruen Marie K. Jensen (22. nov. 1856, Sønder Nissum) og børnene Marie K. (Jensine Marie), Petrea (»Pathre«, Fanø), Jens og Valdemar (Esbjerg).'
    },
    'scans/sn_1917_aage.jpg': {
      title: 'Aages morfar står fadder',
      dateDisplay: '10. jan. 1917',
      year: 1917,
      kind: 'parish',
      parish: 'Kolding Skt. Nikolaj Sogn',
      summary: 'Kolding Skt. Nikolaj 1917 fødte nr. 6 (blad 100) for Aage Hørlyk i Ågade 2 - med morfaderen »Murer Kristian Jensen af Øse« rejst ind for at stå fadder.'
    },
    'scans/sn_1914F_p132.jpg': {
      title: 'Poul Andreas Larsens fødsel',
      dateDisplay: '14. okt. 1917',
      year: 1917,
      kind: 'parish',
      parish: 'Kolding Skt. Nikolaj Sogn',
      thumb: 'story/daab-poul-1917.jpg',
      summary: 'Kolding Skt. Nikolaj 1917 fødte nr. 151 på Dyrehavegårdsvej 33, med bedsteforældrene Poul og Mathilde Larsen fra Ødis og morbroderen Kristian Schønnemann fra Vonsild som faddere.'
    },
    'scans/sn_1914F_girls_p187.jpg': {
      title: 'Karen Marie Hørlyks fødsel',
      dateDisplay: '12. maj 1919',
      year: 1919,
      kind: 'parish',
      parish: 'Kolding Skt. Nikolaj Sogn',
      thumb: 'story/daab-karen-1919.jpg',
      summary: 'Kolding Skt. Nikolaj 1919 fødte nr. 61 i Ågade 3, med faderen Laurids Hørlyk (murer), moderen Jensine Marie Jensen og fadderen murer Kristian Jensen i Agtrup.'
    },
    'scans/ft1921_aagade3.jpg': {
      title: 'Ågade 3 i folketællingen 1921',
      dateDisplay: '1. feb. 1921',
      year: 1921,
      kind: 'census',
      parish: 'Kolding Købstad (Ågade 3)',
      thumb: 'story/aagade-1921.jpg',
      summary: 'To Hørlyk-husstande under samme tag: faster Augusta med butik i stueetagen og Lauritz, Marie, Erna, Aage og lille Karen oppe på 2. sal.'
    },
    'scans/sn_1923_laurits.jpg': {
      title: 'Laurits’ fødsel og vielsen i 1921',
      dateDisplay: '30. maj 1923',
      year: 1923,
      kind: 'parish',
      parish: 'Kolding Skt. Nikolaj Sogn',
      summary: 'Kolding Skt. Nikolaj 1923 fødte nr. 84 (blad 88) for Pouls halvbror Laurits, som også dokumenterer Carl Gustavs andet ægteskab med Anne Marie Junker Fredslund den 9. sep. 1921 i Søndervang Kirkesal.'
    },
    'scans/kk_1931_bent.jpg': {
      title: 'Bent Hørlyks fødsel i Ågade 3',
      dateDisplay: '27. aug. 1931',
      year: 1931,
      kind: 'parish',
      parish: 'Kolding Kristkirkes Sogn',
      summary: 'Kolding Kristkirkes 1931 fødte nr. 85 (blad 89) for Karens yngste bror Bent - den tiårige dreng, der senere fangede Poul og Karen i at kysse under trappen.'
    },
    'scans/ft1940_borgergade_p78.jpg': {
      title: 'Tre generationer i Borgergade 10',
      dateDisplay: '5. nov. 1940',
      year: 1940,
      kind: 'census',
      parish: 'Kolding Købstad (Borgergade 10)',
      summary: 'Folketællingen 1940 i Kolding med barber Poul Andreas Larsen (23), hans far Carl Gustav og den ældre farfar Poul Larsen (74) i samme ejendom i Borgergade.'
    },
    'scans/ft1940_aagade_p6.jpg': {
      title: 'Ekspeditricen i chokoladeforretningen i Ågade 3',
      dateDisplay: '5. nov. 1940',
      year: 1940,
      kind: 'census',
      parish: 'Kolding Købstad (Ågade 3)',
      summary: 'Folketællingen 1940 i Kolding, hvor 21-årige Karen Marie Hørlyk bor hjemme hos forældre og søskende og arbejder som ekspeditrice i en chokoladeforretning.'
    },
    'scans/kk_1940F_girls_p43.jpg': {
      title: 'Lis Hørlyk Petersens fødsel',
      dateDisplay: '21. apr. 1942',
      year: 1942,
      kind: 'parish',
      parish: 'Kolding Kristkirkes Sogn',
      summary: 'Fødselsindførsel for Lis (født 21. apr. 1942), den ældste af de to søstre ved slægtstræets udgangspunkt, født mens Poul og Karen boede på Kærmindevej i Kolding.'
    }
  };

  // Verified passage highlights & archival transcriptions for all remaining 61 primary scans
  const MAPPED_HIGHLIGHTS = {
    "scans/halk_1660_p7.jpg": {
        "highlights": [
            {
                "label": "19. feb. 1661 - Simon Knudsen og Ingeborg Hansdatter",
                "x": 76,
                "y": 71,
                "w": 20,
                "h": 8
            }
        ],
        "original": "d. 13. Decembr. Simon Knudsen i Langmos oc Ingeborg Hansdatter | Anno 1661. d. 19. Febr.",
        "translation": "Trolovet 13. december 1660: Simon Knudsen i Langmose og Ingeborg Hansdatter; viet 19. februar 1661 i Halk Sogn."
    },
    "scans/halk_1660_p13.jpg": {
        "highlights": [
            {
                "label": "16. dec. 1680 - Ingeborg Simonsdatters dåb",
                "x": 56,
                "y": 65,
                "w": 20,
                "h": 6
            }
        ],
        "original": "Die 16. Decembr. Simon Knudsens Ingeborg, Int. mat. Dom. 3 post Epiph.",
        "translation": "Den 16. december 1680 blev Simon Knudsens datter Ingeborg døbt i Halk; moderen blev introduceret 3. søndag efter helligtrekonger."
    },
    "scans/sondernissum_1684_p13.jpg": {
        "highlights": [
            {
                "label": "7. maj 1690 - Christen Pilgaards barn (falmet)",
                "x": 55,
                "y": 80,
                "w": 19,
                "h": 5
            }
        ],
        "original": "d. 7. Maji [døbt] Christen Piilgaards barn Ved Nafn, Mar[...]",
        "translation": "Den 7. maj 1690 blev Christen Pilgaards barn døbt i Sønder Nissum; det falmede fornavn begynder med »Mar…« (sandsynligvis Maren eller Margrete)."
    },
    "scans/halk_1660_p37.jpg": {
        "highlights": [
            {
                "label": "2. aug. 1703 - Lauritz Hansen og Ingeborgs vielse",
                "x": 75,
                "y": 41,
                "w": 21,
                "h": 6
            },
            {
                "label": "1703 - Trolovelse af Lauritz Hansen og Ingeborg",
                "x": 56,
                "y": 27,
                "w": 20,
                "h": 4
            }
        ],
        "original": "Trolovede: Lauritz Hansen i [Nørballe] … | Viede: Lauritz Hansen i [Nørballe], og Ingeborg Simons datter i Langmos, d. 2 Aug[usti].",
        "translation": "I 1703 i Halk Sogn blev Lauritz Hansen i Nørballe viet til Ingeborg Simonsdatter i Langmose den 2. august 1703 efter tidligere trolovelse i den modstående spalte."
    },
    "scans/sstarup_1700_p13.jpg": {
        "highlights": [
            {
                "label": "21. juni 1707 - Niels Sørensen og Dorets vielse",
                "x": 20,
                "y": 51,
                "w": 36,
                "h": 4
            },
            {
                "label": "24. feb. 1707 - Trolovelse af Niels og Doret",
                "x": 20,
                "y": 35,
                "w": 37,
                "h": 4
            }
        ],
        "original": "Desponsati: Den 24 Febr: Niels Sørensen Lunding og Doret Jørgensdatter ibdm | Copulati: Den 21 Juni Nils Sørensen aff Lunding og doret Jørgensdatter ibdm",
        "translation": "Trolovet 24. februar 1707 og viet 21. juni 1707 i Sønder Starup: Niels Sørensen i Lunding og Doret Jørgensdatter sammesteds."
    },
    "scans/sstarup_1700_p14.jpg": {
        "highlights": [
            {
                "label": "24. juli 1709 - Friedrich Schøler og Boels vielse",
                "x": 59,
                "y": 43,
                "w": 37,
                "h": 5
            },
            {
                "label": "7. feb. 1709 - Trolovelse af Friedrich og Boel",
                "x": 59,
                "y": 27,
                "w": 37,
                "h": 5
            }
        ],
        "original": "Desponsati (Anno 1709): Den 7 Febr. Friderich Schøler Smed aff Wandling og boel Nilsdatter [Lunding] | Copulati: Den 24 Julius Friderich Skøller Schmed i Wand: og boel Nilsdatter Lunding",
        "translation": "Trolovet 7. februar 1709 og viet 24. juli 1709 i Sønder Starup: smed Friedrich Schøler i Vandling og Boel Nielsdatter i Lunding."
    },
    "scans/sondernissum_1684_p49.jpg": {
        "highlights": [
            {
                "label": "18. nov. 1714 - Erik Hounisens dåb",
                "x": 56,
                "y": 72,
                "w": 19,
                "h": 5
            },
            {
                "label": "26. aug. 1714 - Houni Eriksen og Maren Pilgaards vielse",
                "x": 38,
                "y": 73,
                "w": 19,
                "h": 4
            }
        ],
        "original": "Nupt.: d. 26 [Aug.] copul. Houni Ericksen … og Maren Christensdatter Piilgd. | Fød: d. 18 Nov. døbt Houni [Eriksens] barn ved Nafn Erich",
        "translation": "Den 26. august 1714 blev Houni Eriksen og Maren Christensdatter Pilgaard viet i Sønder Nissum; den 18. november 1714 blev deres søn Erik døbt."
    },
    "scans/sstarup_1714F_p20.jpg": {
        "highlights": [
            {
                "label": "Feb. 1714 - Lucia Maria Schølers dåb",
                "x": 60,
                "y": 21,
                "w": 36,
                "h": 9
            }
        ],
        "original": "Den 27 [or 17] Dito Filia Lucia Maria, Friderich Schullers i Wand: Madame Probst holt det …",
        "translation": "I februar 1714 i Sønder Starup blev Lucia Maria, datter af Friedrich Schøler i Vandling, døbt; madame Probst holdt barnet over dåben."
    },
    "scans/sstarup_1700_p22.jpg": {
        "highlights": [
            {
                "label": "23. juni 1715 - Søren Nielsen Ravns dåb",
                "x": 21,
                "y": 33,
                "w": 36,
                "h": 9
            }
        ],
        "original": "Den d. 1 post Trinit: Søren, Niels Sørensens i Lunding. Bodel Madses i Lunding førde det, H. Johansen i Lunding holt det. Ellen Jesses i Lunding fadersk., Nis Jørgensen ibdm fader.",
        "translation": "1. søndag efter trinitatis (23. juni) 1715 i Sønder Starup blev Søren, søn af Niels Sørensen i Lunding, døbt."
    },
    "scans/sstarup_1716D_p24.jpg": {
        "highlights": [
            {
                "label": "19. feb. 1716 - Niels Sørensens begravelse",
                "x": 21,
                "y": 72,
                "w": 28,
                "h": 4
            },
            {
                "label": "6. jan. 1717 - Nicolaj Schølers dåb",
                "x": 59,
                "y": 55,
                "w": 37,
                "h": 12
            }
        ],
        "original": "Sepulti 1716: Den d. 19 Dito. Niels Sørensen af Lunding. | Baptizati 1717: Den d. 6 Januarij Filius Nicolaj, Friderich Schüllers i Wand: …",
        "translation": "Den 19. februar 1716 blev Niels Sørensen i Lunding begravet i Sønder Starup. Den 6. januar 1717 blev Nicolaj, søn af Friedrich Schøler i Vandling, døbt."
    },
    "scans/sstarup_1717V_p25.jpg": {
        "highlights": [
            {
                "label": "29. juni 1717 - Enken Doret Nielses’ nye ægteskab",
                "x": 59,
                "y": 66,
                "w": 36,
                "h": 5
            },
            {
                "label": "4. maj 1717 - Trolovelse med Knud Pedersen",
                "x": 59,
                "y": 53,
                "w": 37,
                "h": 5
            }
        ],
        "original": "Desponsati 1717: Den 4de Maij: Knud Pederßen i Lunding og Doret Nielßes ibid. | Copulati 1717: Den 29 Dito [Junij] Knud Pederßen i Lunding og Doret Nielßes ibid",
        "translation": "Trolovet 4. maj 1717 og viet 29. juni 1717 i Sønder Starup: Knud Pedersen og enken Doret Nielses i Lunding."
    },
    "scans/halk_1660_p46.jpg": {
        "highlights": [
            {
                "label": "Okt. 1720 - Berthe Lauritsdatters dåb",
                "x": 19,
                "y": 78,
                "w": 20,
                "h": 6
            }
        ],
        "original": "Berthe, Lauris Hans. fil: i Nørballe, Dorthe […], Jens Nissen […], Kirsten Jørgensdatter i […] d. 18 8ber",
        "translation": "Dåb i Halk af Berthe, datter af Lauritz Hansen i Nørballe (født 18. okt., døbt okt. 1720), med fadderne Dorthe, Jens Nissen og Kirsten Jørgensdatter."
    },
    "scans/osby_1690F_p99.jpg": {
        "highlights": [
            {
                "label": "18. sep. 1720 - Hans Falsens søn i Råd",
                "x": 39,
                "y": 82,
                "w": 19,
                "h": 13
            }
        ],
        "original": "d. 18 Septembr blef døbt Hans Falsens Søn i Rade […] bar det […] holt det […] var Faddere.",
        "translation": "Den 18. september 1720 i Øsby blev Hans Falsens søn i Råd døbt; barnets fornavn er falmet på bladet, men bekræftes som Lauritz i faderens dødsindførsel fra 1771."
    },
    "scans/ulfborg_1708F_p8.jpg": {
        "highlights": [
            {
                "label": "1722 - Afrivet hjørne ([…]ch i Ugelkiers datter)",
                "x": 77,
                "y": 61,
                "w": 19,
                "h": 5
            }
        ],
        "original": "[…]ch i Ugelkier Datter Døbt / […] bar hende Christen […] Kone",
        "translation": "Under 1722 viser et afrivet hjørne dåben af en datter af »[…]ch i Ugelkier« (Ulfkær), båret af Christens kone; dato og fornavn mangler der, hvor papiret er revet af."
    },
    "scans/sbjert_1699_p21.jpg": {
        "highlights": [
            {
                "label": "26. dec. 1744 - Jens Andreassens dåb",
                "x": 33,
                "y": 40,
                "w": 22,
                "h": 6
            }
        ],
        "original": "d: 26 Decb Anders Jenss: B: Jens af Skartved / Moderen er Mette Jensd: Fadderne er Jens […] og Hans […] af Skartved",
        "translation": "Den 26. december 1744 i Sønder Bjert fik Anders Jensen i Skartved og moderen Mette Jensdatter sønnen Jens døbt."
    },
    "scans/osby_1727V_p106.jpg": {
        "highlights": [
            {
                "label": "5. maj 1744 - Lauritz Fallsen og Birthes vielse",
                "x": 17,
                "y": 41,
                "w": 35,
                "h": 3
            }
        ],
        "original": "d: 5 Maij cop. Lauritz Hansen Falsen i Raad og Birthe Laurisdatter af Nørballe.",
        "translation": "Viet den 5. maj 1744 i Øsby: Lauritz Hansen Fallsen i Råd og Birthe Lauritzdatter i Nørballe (Halk)."
    },
    "scans/sbjert_1699V_p56.jpg": {
        "highlights": [
            {
                "label": "6. aug. 1744 - Anders og Mettes vielse (nr. 4)",
                "x": 57,
                "y": 29,
                "w": 25,
                "h": 5
            }
        ],
        "original": "4. d: 6 Aug: Anders Jenss: og Mette Jensd: af Skartved har Hr. Amtmands Paßen af Dato d: 31 Julij 1744 No 44",
        "translation": "Nr. 4, 6. august 1744: Anders Jensen og Mette Jensdatter i Skartved viet i Sønder Bjert efter amtmandens bevilling dateret 31. juli 1744 (nr. 44)."
    },
    "scans/ulfborg_1708F_p27.jpg": {
        "highlights": [
            {
                "label": "4. juli 1750 - Mette Kirstines dåb (Ulfkær)",
                "x": 18,
                "y": 20,
                "w": 38,
                "h": 10
            }
        ],
        "original": "d: 4 Julii hafde Anders Jensen Ugelkier 1 Datter til Daab, kaldet Mette Kirstine. baaren af Mormoderen. Fadder Henrich Uglkier, Mads Smed og Hustru …",
        "translation": "Den 4. juli 1750 i Ulfborg fik Anders Jensen i Ulfkær sin datter Mette Kirstine døbt, båret af sin unavngivne mormor (»Mormoderen«) med morfaderen Henrich Uglkier som fadder."
    },
    "scans/sstarup_1700_p64.jpg": {
        "highlights": [
            {
                "label": "9. okt. 1751 - Ældre bror Nis’ dåb (Brorsbøl)",
                "x": 58,
                "y": 25,
                "w": 20,
                "h": 15
            }
        ],
        "original": "d: 9 Octob: Filius Nis / Patr: Niß Jørgensen i Brorsb: / Matr: Trine Kierstine Nißes / Fad: 1. Peder Hansen i Brorsbøl, 2. Jens Nißen ibidem …",
        "translation": "Den 9. oktober 1751 i Sønder Starup blev en søn Nis døbt for Nis Jørgensen og Trine Kirstine i Brorsbøl - en ældre bror, der døde ung før vores Nis Nissens fødsel den 8. marts 1766."
    },
    "scans/torring_1665V_p42.jpg": {
        "highlights": [
            {
                "label": "1. apr. 1751 - Trolovelse af Christen og Kirsten",
                "x": 57,
                "y": 71,
                "w": 29,
                "h": 6
            },
            {
                "label": "27. mar. 1751 - Forlovererklæring i Tørring præstegård",
                "x": 57,
                "y": 27,
                "w": 31,
                "h": 20
            }
        ],
        "original": "Vi tvende underskrefne er Forløftings Mænd … imellem Christen Pedersen Nørgaard og Kirsten Nielsdatter afgangne Peder Weijes efterleverske … Tørring Præstegaard d: 27 Martii 1751 … | d: 1 April bleve Christen Pedersen Nørgaard og Kirsten Nielsdatter … trolovede",
        "translation": "Den 27. marts 1751 i Tørring præstegård stillede forloverne Jens Pedersen Nørgaard og Frans Jacobsen kaution for ægteskabet mellem Christen Pedersen Nørgaard og Kirsten Nielsdatter, enke efter Peder Weije; parret blev trolovet 1. april 1751."
    },
    "scans/torring_1665F_p65.jpg": {
        "highlights": [
            {
                "label": "19. mar. 1752 - Peder Wejes dåb",
                "x": 19,
                "y": 66,
                "w": 38,
                "h": 12
            }
        ],
        "original": "Per Weje | d. 19 Martii blev Christen Pedersen Kallesøes og Chirsten Nielsdatters Søn udi Tørring Kirke døbt og kaldet Peder Weje. Bærmoderen var min egen Hustrue Elisabeth Maria Elling …",
        "translation": "Den 19. marts 1752 i Tørring Kirke blev sønnen af Christen Pedersen Kallesøe og Kirsten Nielsdatter døbt Peder Weje (opkaldt efter moderens afdøde første mand), båret af præstekonen Elisabeth Maria Elling."
    },
    "scans/sbjert_1699_p31.jpg": {
        "highlights": [
            {
                "label": "19. okt. 1755 - Hans Hansens dåb (Skartved)",
                "x": 32,
                "y": 78,
                "w": 25,
                "h": 7
            }
        ],
        "original": "23. Dom. 21 p. Trin. Hans Pedersens Søn af Schartved, nom: Hans, Moderens Navn Anna Kristophers Datter, Faddere: Thomas Nissen og Hans … ibd.",
        "translation": "Nr. 23, 21. søndag efter trinitatis (19. oktober) 1755 i Sønder Bjert: Hans, søn af Hans Pedersen og Anna Kristophersdatter i Skartved."
    },
    "scans/fjaltring_1730F_p20.jpg": {
        "highlights": [
            {
                "label": "16. okt. 1757 - Anne Marie Herpings dåb",
                "x": 61,
                "y": 27,
                "w": 35,
                "h": 12
            }
        ],
        "original": "d. 16 Octbr blev Simon Herpings liden Daatter baaret til Daaben i Fialtring-Kirke af Peder Møltrups Hustrue Karen Jensdaatter i Herpinggaard, og blev kaldet Anne Marie. Faddere: Peder Møltrup, Simon Damsgaard, Jens Herping, Anne og Karen Herping.",
        "translation": "Den 16. oktober 1757 i Fjaltring Kirke blev Simon Herpings lille datter Anne Marie båret til dåben af Karen Jensdatter i Herpinggård, med slægtninge fra Herping og Damsgaard som faddere."
    },
    "scans/sstarup_1758D_p72.jpg": {
        "highlights": [
            {
                "label": "18. apr. 1758 - Enken Doret Knuds’ begravelse (81 år)",
                "x": 57,
                "y": 76,
                "w": 20,
                "h": 7
            }
        ],
        "original": "d. 18 April en Enke. 81 Aar / Doret Knuds i Lunding",
        "translation": "Begravet 18. april 1758 i Sønder Starup: enken Doret Knuds i Lunding, 81 år gammel (født ca. 1677)."
    },
    "scans/hejls_1739_p23.jpg": {
        "highlights": [
            {
                "label": "4. juni 1759 - Catharinas dåb (Claus Hansen og Mette)",
                "x": 27,
                "y": 20,
                "w": 29,
                "h": 4
            },
            {
                "label": "4. mar. 1759 - Jochums begravelse (Claus Hartvigs søn)",
                "x": 57,
                "y": 26,
                "w": 19,
                "h": 5
            }
        ],
        "original": "Baptizati (1759): 4 Jun. Catharina | Claus Hansen og Mette Clauses | Peder Bygger, Hans Hanses Hustrue og Per Hansen. || Defuncti (1759): 4 Mart. Claus Hartvigs ældste Søn, navne Jochum, ætis 2 Aar og 3 Uger.",
        "translation": "Venstre side: dåb den 4. juni 1759 af Catharina for »Claus Hansen og Mette Clauses«. Højre side: begravelse tre måneder tidligere den 4. marts 1759 af »Claus Hartvigs ældste søn Jochum«, 2 år og 3 uger gammel."
    },
    "scans/fjaltring_1730D_p41.jpg": {
        "highlights": [
            {
                "label": "12. juni 1761 - Maren Christensdatter Damsgaards begravelse",
                "x": 21,
                "y": 72,
                "w": 34,
                "h": 8
            }
        ],
        "original": "d. 12 Junii blev Maren Christensdaatter Damsgaard jordet i Fialtring-Kirkegaard, som døde d. 5 ditto 38 Aar 8 Maaneder 2 Uger og 4 Dage gammel.",
        "translation": "Begravet 12. juni 1761 på Fjaltring Kirkegård: Maren Christensdatter Damsgaard, der døde den 5. juni i en alder af 38 år, 8 måneder, 2 uger og 4 dage."
    },
    "scans/fjaltring_1730D_p43.jpg": {
        "highlights": [
            {
                "label": "30. juni 1767 - Simon Herpings begravelse (død 23. juni)",
                "x": 61,
                "y": 37,
                "w": 35,
                "h": 7
            },
            {
                "label": "17. juli 1767 - 2. hustru Anna Catharina Poulsdatters begravelse",
                "x": 61,
                "y": 49,
                "w": 35,
                "h": 8
            }
        ],
        "original": "d. 30de Junii blev Simon Herping jordet i Fialtring Kirkegaard som døde d. 23 ditto 45 Aar og 7 Maaneder gammel. || d. 17de Julii blev Sl. Simon Herpings Hustrue Anna Catharina Poulsdaatter jordet udi Fialt. Kirkegaard, som døde d. 11te ditto 44 Aar og 6 Maaneder gammel.",
        "translation": "Simon Herping døde 23. juni 1767 (begravet 30. juni), 45 år og 7 måneder gammel. Blot atten dage senere døde hans anden hustru, Anna Catharina Poulsdatter, den 11. juli (begravet 17. juli), 44 år og 6 måneder gammel."
    },
    "scans/osby_1764D_p9.jpg": {
        "highlights": [
            {
                "label": "19. okt. 1771 - Hans Nissen Fallesens begravelse (90 år)",
                "x": 58,
                "y": 24,
                "w": 36,
                "h": 8
            }
        ],
        "original": "26. | [October] 19. | 25. | Hans Nissen Fallesen en Aftægts Mand af Raad, efterlader sig … havde alder 90 Aar 1 Maaned, og nogle Uger.",
        "translation": "Nr. 26, død 19. oktober og begravet 25. oktober 1771 i Øsby: aftægtsmand Hans Nissen Fallesen i Råd, 90 år og 1 måned gammel, med sønnerne Lauritz (på gården), Nis og Fall nævnt."
    },
    "scans/dalby_1762V_p86.jpg": {
        "highlights": [
            {
                "label": "30. okt. 1772 - Jens Andresen og Sophias vielse",
                "x": 22,
                "y": 43,
                "w": 38,
                "h": 7
            }
        ],
        "original": "Oct. 30. | 2. | Jens Andresen tjenestekarl i Bierte Sogn, Andreas Jensen Huusmands ægte Søn, med Anna Sophia Lauritz … Datter i Tved. vidi P. Fedders.",
        "translation": "Nr. 2, 30. oktober 1772 i Dalby: tjenestekarl Jens Andresen i Sønder Bjert, ægte søn af husmand Andreas Jensen, viet til Sophia Lauritzdatter i Tved."
    },
    "scans/dalby_1762F_p11.jpg": {
        "highlights": [
            {
                "label": "17. juli 1773 - Lauritz Jensens dåb (NB-rettelse)",
                "x": 59,
                "y": 36,
                "w": 31,
                "h": 8
            }
        ],
        "original": "5. | [Julii.] 17. | 22. | Lauritz Jensen, [Andres struck out, NB. above] Jensen Gaardmand og Sophia Dorothea Lauritz Datters ægte Søn, Fadderne: Jesper Lauritsen, Tulle Erichsen og Catharina Peders.",
        "translation": "Nr. 5, født 17. juli og døbt 22. juli 1773 i Dalby: Lauritz Jensen, ægte søn af gårdmand Jens Andreassen (med en overstreget »NB«-rettelse) og Sophia Dorothea Lauritzdatter."
    },
    "scans/dalby_1762D_p124.jpg": {
        "highlights": [
            {
                "label": "15. jan. 1791 - Lauritz Jespersens død (72/73 år)",
                "x": 21,
                "y": 71,
                "w": 35,
                "h": 15
            }
        ],
        "original": "2 | Jan. 15 / 20. Lauritz Jespersen Enkemand har været 2de Gange Gift først med Karen Hans Datter … gift med Jens Andreassen Gaardmand i Tved. anden gang med Maren Hans Datter af Wonsild … han døde i sit 73 Aar.",
        "translation": "Enkemand Lauritz Jespersen døde 15. januar 1791 (begravet 20. jan.) i sit 73. år; indførslen nævner første hustru Karen Hansdatter og deres datter, gift med gårdmand Jens Andreassen i Tved."
    },
    "scans/dalby_1762D_p127.jpg": {
        "highlights": [
            {
                "label": "3. jan. 1795 - Sophia Dorotheas død (49 år 9 mdr.)",
                "x": 57,
                "y": 35,
                "w": 38,
                "h": 11
            }
        ],
        "original": "2 | Janr. 3 / 8. Sophia Jenses en Datter af Afdøde Gaardmand Lauritz Jespersen og Karen Hansdatter i Tved. var Gift med … Enkemanden Jens Andreassen og efterlader ham og 6 Børn navnli: Lauritz, Andreas, Maria Catharina, Mette, Karen og Marta. hun blev 49 Aar og 9 Maaneder Gamel.",
        "translation": "Sophia Dorothea, datter af afdøde gårdmand Lauritz Jespersen og Karen Hansdatter i Tved, døde 3. januar 1795, 49 år og 9 måneder gammel, og efterlod enkemanden Jens Andreassen og seks børn, heriblandt Lauritz."
    },
    "scans/osby_1764D_p36.jpg": {
        "highlights": [
            {
                "label": "2. apr. 1796 - Birthe Lauritzdatters dødsindførsel",
                "x": 22,
                "y": 34,
                "w": 35,
                "h": 21
            }
        ],
        "original": "13. | [Aprilis] 2. / 8. Berthe Lauritzes af Raad efterlader sig 3 Børn Hans, som er gift i Hajstrup med Karen Christens Datter af Aarøe … Lauritz paa Gaarden … Kirsten gift med Christian Nielsen, Hammelef … den afdødes Alder 76 Aar mindre 5 Maaneder og 16 Dage.",
        "translation": "Birthe Lauritzdatter i Råd døde 2. april 1796 (begravet 8. apr.), 75 år og 6 måneder gammel, og efterlod sønnerne Hans og Lauritz samt datteren Kirsten, gift med Christian Nielsen i Hammelev."
    },
    "scans/dalby_1762D_p128.jpg": {
        "highlights": [
            {
                "label": "7. maj 1797 - Jens Andreassens død (52 år 5 mdr.)",
                "x": 59,
                "y": 69,
                "w": 36,
                "h": 7
            }
        ],
        "original": "5 | [May] 7 / 12. Jens Andreassen Enkemand i Tved. efterlader 6 Børn, Lauritz, Maria Catharina, Mette Maria, Andreas, Karen og Marta. han blev 52 Aar 5 Maaneder og 18 Dage Gamel.",
        "translation": "Enkemand Jens Andreassen i Tved døde 7. maj 1797 (begravet 12. maj), 52 år, 5 måneder og 18 dage gammel, og efterlod sine seks børn med Lauritz som ældste."
    },
    "scans/dalby_1762V_p93.jpg": {
        "highlights": [
            {
                "label": "29. maj 1802 - Lauritz Jensen og Mette Hartwigs vielse",
                "x": 57,
                "y": 30,
                "w": 37,
                "h": 6
            }
        ],
        "original": "2. | Majus 29 | Lauritz Jensen Enkemand i Tved Dalbye Sogn med Pigen Mette, Hans Hansen Sognefoged og Cathrine Clausdatters Datter ibid.",
        "translation": "Nr. 2, 29. maj 1802 i Dalby: enkemand Lauritz Jensen i Tved viet til pigen Mette, datter af sognefoged Hans Hansen og Catharina Clausdatter i Tved."
    },
    "scans/osby_1764D_p48.jpg": {
        "highlights": [
            {
                "label": "9. mar. 1806 - Lauritz Hansen Fallsens dødsindførsel",
                "x": 58,
                "y": 14,
                "w": 38,
                "h": 25
            }
        ],
        "original": "7. | [Martius] 9. / 15. Lauritz Hansen Fallsen af Raad Sandemand efterlader 3 Børn … Kirsten gift med Christian Nielsen i Hammelef har 3 Børn Niels, Lauritz og Birthe Marie ugifte, den afdødes Alder 85 Aar og 5 Maaneder.",
        "translation": "Sandemand Lauritz Hansen Fallsen i Råd døde 9. marts 1806, 85 år og 5 måneder gammel; indførslen nævner datteren Kirsten i Hammelev og hendes tre ugifte børn, heriblandt barnebarnet Lauritz Hørlyk."
    },
    "scans/kolstrup_1808F_lars.jpg": {
        "highlights": [
            {
                "label": "20. nov. 1808 - Lars Povelsens dåb (Povel Hansen)",
                "x": 57,
                "y": 43,
                "w": 41,
                "h": 15
            }
        ],
        "original": "den 20de Novemb dom: 23 p Trin: Døbt Povel Hansens [above struck-out Larsens] og Maria Larsdatters Søn Lars af Kiølstrup. baaren af Frøkken Elseboe paa Ulricksholm.",
        "translation": "Den 20. november 1808 i Kølstrup blev Lars, søn af Povel Hansen (rettet over et overstreget »Larsens«) og Maria Larsdatter, døbt og båret af frøken Elseboe på Ulriksholm."
    },
    "scans/dalby_1762F_p45.jpg": {
        "highlights": [
            {
                "label": "15. nov. 1811 - Peder Lauritzen Skiønnemands dåb",
                "x": 20,
                "y": 24,
                "w": 37,
                "h": 10
            }
        ],
        "original": "9. | Nov: 15. / 16. | Peder Lauritzen Skiønnemand, Lauritz Jensen Gaardmand og Mette Hans Datters ægte Søn i Tved.",
        "translation": "Nr. 9, født 15. november og døbt 16. november 1811 i Dalby: Peder Lauritzen Skiønnemand, ægte søn af gårdmand Lauritz Jensen og Mette Hansdatter i Tved."
    },
    "scans/burkal_1826F_p2.jpg": {
        "highlights": [
            {
                "label": "7. maj 1826 - Lorenz Peter Petersens dåb (nr. 25)",
                "x": 59,
                "y": 78,
                "w": 36,
                "h": 12
            }
        ],
        "original": "25. | d. 7t May / eodem | Lorenz Peter Petersen, des Landinsten, Andreas Christian Petersen in Jündewadt, u. s. Fr. Anna Catharina … ehel. Sohn.",
        "translation": "Nr. 25, født og døbt 7. maj 1826 i Burkal: Lorenz Peter Petersen, ægte søn af indsidder Andreas Christian Petersen og hustru Anna Catharina i Jyndevad."
    },
    "scans/burkal_1826D_p102.jpg": {
        "highlights": [
            {
                "label": "14. apr. 1852 - Andreas Christian Petersens dødsindførsel",
                "x": 57,
                "y": 30,
                "w": 38,
                "h": 11
            }
        ],
        "original": "7. | April 14. / 18. | Indsidder Andreas Christian Petersen, i Jyndevad … gift med efterlevende Ane Cathrine … 5 levende Børn nemlg: 1. Hans Christian 35 Aar, … 3. Caroline 29, 4. Lorents Peter 26, 5. Andreas Peter 21 Aar. Alder 65 Aar 3 M. 14 Dage.",
        "translation": "Indsidder Andreas Christian Petersen i Jyndevad døde 14. april 1852, 65 år, 3 måneder og 14 dage gammel, og efterlod hustruen Ane Cathrine og fem børn, heriblandt 26-årige Lorents Peter."
    },
    "scans/ulfborg_1839V_p9.jpg": {
        "highlights": [
            {
                "label": "25. okt. 1853 - Lorentz Peter og Marianes vielse (nr. 7)",
                "x": 17,
                "y": 62,
                "w": 34,
                "h": 17
            }
        ],
        "original": "7. Ungkarl Lorentz Peter Pedersen af Burkal Sogn 27 Aar … | Pigen Mariane Christensdatter … 34 Aar … | 25 Octb | I Kirken efter foregaaende Tillysning",
        "translation": "Vielse nr. 7, 25. oktober 1853 i Ulfborg: ungkarl Lorentz Peter Pedersen fra Burkal Sogn, 27 år, viet til pigen Mariane Christensdatter, 34 år."
    },
    "scans/vandborg_1856_christen.jpg": {
        "highlights": [
            {
                "label": "15. dec. 1856 - Tvillingerne Christen og Niels (nr. 7-8)",
                "x": 18,
                "y": 36,
                "w": 78,
                "h": 21
            },
            {
                "label": "Marginalnote ved tvillingen Niels - »Død i Novb. 1858.«",
                "x": 83,
                "y": 51,
                "w": 12,
                "h": 4
            }
        ],
        "original": "Tvillinger | 7. Decembr 15de | Christen Jensen | Hjemmedøbt 15de Decbr, Daaben publiceret i Kirken d. 5te April Palmesøndag 1857 | Gmd Jens Pedersen Nerup og Hustru Ane Marie Simonsdatter i Guldberg | 8. Niels Jensen | Død i Novb. 1858.",
        "translation": "Tvillingeindførslerne nr. 7-8 (15. dec. 1856) på Guldberg i Vandborg: Christen og Niels, sønner af gårdmand Jens Pedersen Nerup og Ane Marie Simonsdatter. I anmærkningsrubrikken står, at tvillingen Niels døde i november 1858."
    },
    "scans/kolstrup_1864F_p6.jpg": {
        "highlights": [
            {
                "label": "4. jan. 1866 - Povl Larsens fødsel (nr. 1, Ladby)",
                "x": 20,
                "y": 40,
                "w": 70,
                "h": 8
            }
        ],
        "original": "1866. 1 | d. 4 Jan | Povl Larsen, Ladby | d. 19 Jan i Kirken | Ugift Pige Mette Katrine Larsen 26 Aar, og udlagt Barnefader Jens Nielsen … i Ladby",
        "translation": "Nr. 1 i 1866, født 4. januar og døbt 19. januar i Kølstrup: Povl Larsen i Ladby, søn af ugift pige Mette Katrine Larsen (26 år) og udlagt barnefader Jens Nielsen."
    },
    "scans/burkal_1863D_p15.jpg": {
        "highlights": [
            {
                "label": "3. maj 1868 - Anna Catharina Klingenbergs dødsindførsel (nr. 13)",
                "x": 16,
                "y": 57,
                "w": 38,
                "h": 10
            }
        ],
        "original": "13. | Mai 3. | 7. | Enken Anna Catharina Petersen, født Klingenberg i Jyndevad … efterlader 4 Børn: 1. Hans Christian i Jyndevad, 2. Cathrine Maria i Stade, 3. Lorenz Peter i Ulborg, 4. Andreas i Jyndevad. Alder 76 Aar.",
        "translation": "Dødsindførsel nr. 13, 3. maj 1868 i Burkal: enken Anna Catharina Petersen, født Klingenberg, 76 år, efterlod fire børn, heriblandt »3. Lorenz Peter i Ulborg« (Ulfborg)."
    },
    "scans/aastrup_1871V_p151.jpg": {
        "highlights": [
            {
                "label": "24. okt. 1891 - Paul og Mathildes vielse + svensk attest",
                "x": 57,
                "y": 51,
                "w": 39,
                "h": 41
            }
        ],
        "original": "4. | 24 Octbr 91. | Kudsk Paul Larsen i Ladegaard I … f. den 4 Januar 1866 … med: Mathilde Gustavsdatter i Ladegaard I … i Kräcklinge, f. d. 13 Juni 1863 … | Brudens Daabs- og Konfirmationsattest af Pastor K. T. Lindström i Kräcklinge, Örebro Län i Sverig af 23 Septbr 1891.",
        "translation": "Vielse nr. 4, 24. oktober 1891 i Åstrup: kusk Paul Larsen (født 4. jan. 1866 i Ladby) viet til Mathilde Gustavsdatter (født 13. juni 1863 i Kräcklinge), med dåbs- og konfirmationsattest udstedt af pastor K. T. Lindström i Örebro län, Sverige, den 23. september 1891."
    },
    "scans/kolstrup_1895D_lars.jpg": {
        "highlights": [
            {
                "label": "21. apr. 1895 - Lars Povlsens død (født 20. nov. 1808)",
                "x": 17,
                "y": 73,
                "w": 72,
                "h": 10
            }
        ],
        "original": "3 | 1895 d: 21 April i Ladby, Kølstrup S. Bjerge H. | Kølstrup Kirkegaard … 27 April. | Lars Povlsen | Aftægtshusmand i Ladby, f. i Kølstrup 20 Novbr. 1808. | 86 Aar",
        "translation": "Dødsindførsel nr. 3, 21. april 1895 i Ladby, Kølstrup: aftægtshusmand Lars Povlsen, 86 år, udtrykkeligt anført som »f. i Kølstrup 20 Novbr. 1808«."
    },
    "scans/fjaltring_1892D_p131.jpg": {
        "highlights": [
            {
                "label": "6. maj 1896 - Lorentz Peter Pedersens død (nr. 5)",
                "x": 16,
                "y": 63,
                "w": 81,
                "h": 14
            }
        ],
        "original": "5. | 6 Maj 1896, Fjaltring Sogn, Vandfuld Herred. | Fjaltring Kirkegaard … 11 Maj 1896. | Lorentz Peter Pedersen. | Tømrer, Enkemand efter Mariane Ulfkjær Christensen, Fjaltring. | 72 Aar.",
        "translation": "Dødsindførsel nr. 5, 6. maj 1896 i Fjaltring: tømrer Lorentz Peter Pedersen, enkemand efter Mariane Ulfkjær Christensen, opført som 72 år gammel."
    },
    "scans/ft1911_ose_guldberg.jpg": {
        "highlights": [
            {
                "label": "Husstand nr. 13 - Murer Kristen Jensen og familie i Øse",
                "x": 16,
                "y": 72,
                "w": 56,
                "h": 18
            }
        ],
        "original": "M 2b | 13 | Kristen Jensen | M | 15/12 1856 | g | Vandborg | Husmand og Murer || Marie K. Jensen | K | 22/11 1856 | Sønder Nissum || Pathre K. Jensen | 13/3 1892 | Fanø || Marie K. Jensen | 3/6 1890 | Dybe || Jens N. Jensen | 8/8 1896 | Esbjerg || Valdemar Jensen | 25/5 1898 | Esbjerg",
        "translation": "Folketællingen 1911 i Øse, husstand nr. 13: murer Kristen Jensen (født 15. dec. 1856 i Vandborg) og hustru Marie K. Jensen (22. nov. 1856) med børnene Petrea (»Pathre«, Fanø), Marie K. (Jensine Marie, Dybe), Jens Nejrup (Esbjerg) og Valdemar (Esbjerg)."
    },
    "scans/ft1916_oedis_paul.jpg": {
        "highlights": [
            {
                "label": "Husstand nr. 40 - Poul og Mathilde Larsen i Ødis",
                "x": 14,
                "y": 43,
                "w": 84,
                "h": 7
            }
        ],
        "original": "Matr 58 | 40 | Poul Larsen | M | 4/1 1866 | g | Husfader | Landbrug | 950 | 4000 || Mathilde Larsen | K | 13/6 1863 | g | Husmoder",
        "translation": "Folketællingen 1916 i Ødis, husstand nr. 40 (matr. 58): landmand Poul Larsen (født 4. jan. 1866, indkomst 950 kr., formue 4.000 kr.) og hustru Mathilde Larsen (født 13. juni 1863) med hjemmeboende datter."
    },
    "scans/sn_1917_aage.jpg": {
        "highlights": [
            {
                "label": "10. jan. 1917 - Aage Hørlyks fødsel (nr. 6, Ågade 2)",
                "x": 15,
                "y": 85,
                "w": 72,
                "h": 10
            }
        ],
        "original": "6. | 10 Januar. | Kolding. Aagade 2. | Aage Hørlyk. | Murer Laurits Hørlyk og Hustru Jensine Marie Jensen, 27 Aar. Viede i Øse Kirke 8 Maj 1914. | 1917 25 Februar | Forældrene. Murer Kristian Jensen af Øse.",
        "translation": "Fødselsindførsel nr. 6, 10. januar 1917 i Ågade 2, Kolding: Aage Hørlyk, søn af murer Laurits Hørlyk og Jensine Marie Jensen (27 år, viet i Øse 8. maj 1914), med morfaderen »Murer Kristian Jensen af Øse« som fadder."
    },
    "scans/sn_1914F_p132.jpg": {
        "highlights": [
            {
                "label": "14. okt. 1917 - Poul Andreas Larsens fødsel (nr. 151)",
                "x": 15,
                "y": 28,
                "w": 73,
                "h": 12
            }
        ],
        "original": "151. | 1917, 14 Oktbr. | Kolding Slotssognet, Dyrehavegaardsvej 33. | Poul Andreas Larsen. | Kusk Carl Gustav Larsen og Hustru Anna Johanne Schønnemann. 26 Aar. Viede i Bramdrup 2 Nvbr. 1916. | 1917. 11 Nvbr. | Moderen. Landmand Poul Larsen og Hustru af Ødis. Købmand Kristian Schønnemann af Vonsild.",
        "translation": "Fødsel nr. 151, 14. oktober 1917 på Dyrehavegårdsvej 33, Kolding: Poul Andreas Larsen, søn af kusk Carl Gustav Larsen og Anna Johanne Schønnemann (viet i Bramdrup 2. nov. 1916), med bedsteforældrene fra Ødis og købmand Kristian Schønnemann som faddere."
    },
    "scans/sn_1914F_girls_p187.jpg": {
        "highlights": [
            {
                "label": "12. maj 1919 - Karen Marie Hørlyks fødsel (nr. 61)",
                "x": 15,
                "y": 39,
                "w": 73,
                "h": 12
            }
        ],
        "original": "61. | 1919. 12 Maj. | Kolding. Aagade 3. | Karen Marie Hørlyk. | Murersvend Laurids Hørlyk og Hustru Jensine Marie Jensen. 29 Aar. Viede i Øse 8 Maj 1914. | 1919. 29 Juni. | Forældrene; Murer Kristian Jensen af Agtrup.",
        "translation": "Fødsel nr. 61, 12. maj 1919 i Ågade 3, Kolding: Karen Marie Hørlyk, datter af murersvend Laurids Hørlyk og Jensine Marie Jensen (29 år), døbt 29. juni med murer Kristian Jensen i Agtrup som fadder."
    },
    "scans/ft1921_langelinie_carl.jpg": {
        "highlights": [
            {
                "label": "Carl Gustav Larsen, sønnen Poul og Anne Marie Fredslund",
                "x": 16,
                "y": 43,
                "w": 82,
                "h": 8
            }
        ],
        "original": "1 | Carl Larsen | M | 14/9 1891 | E | Aastrup, Slesvig | Arbejdsmand - 2 | Poul Larsen | M | 14/10 1917 | Kolding | Søn - 3 | Anne Marie Fredslund | K | 16/10 1894 | Maltbæk | Husbestyrerinde",
        "translation": "Folketællingen 1921 i Kolding (Langelinie): enkemand Carl Larsen (født 14. sep. 1891 i Åstrup) med den 3-årige søn Poul Larsen og husbestyrerinde Anne Marie Fredslund, syv måneder før deres vielse i september 1921."
    },
    "scans/ft1921_oedis_paul.jpg": {
        "highlights": [
            {
                "label": "Familie nr. 15 - Poul, Mathilde og Anna Larsen i Ødis",
                "x": 16,
                "y": 62,
                "w": 83,
                "h": 8
            }
        ],
        "original": "58 | 15 | Poul Larsen | M | 4/1 1866 | G | 1912 | Husfader | Husmand - Mathilde Larsen | K | 13/6 1863 | G | Husmoder - Anna Larsen | K | U | Datter",
        "translation": "Folketællingen 1921 i Ødis (familie nr. 15): husmand Poul Larsen (født 4. jan. 1866), hustru Mathilde Larsen (født 13. juni 1863) og ugift datter Anna Larsen (født 19. sep. 1898)."
    },
    "scans/ft1921_aagade3.jpg": {
        "highlights": [
            {
                "label": "2. sal - Lauritz, Marie, Erna, Aage og Karen Hørlyk",
                "x": 15,
                "y": 40,
                "w": 83,
                "h": 11
            },
            {
                "label": "Stuen - Faster Augusta Hørlyk (detailhandlerske)",
                "x": 15,
                "y": 30,
                "w": 83,
                "h": 4
            }
        ],
        "original": "Stuen | Augusta Hørlyk | K | 16 Januar [1888/89] | U | Jernhyt | Detailhandlerske - 2 Sal | Lauritz Hørlyk | M | 13/2 1880 | Hammelev Sogn | 1906 | Murersv.; Marie Hørlyk | 3/6 1889 | Dybe; Erna (1914); Aage (1917); Karen Hørlyk | 12/5 1919 | Kolding",
        "translation": "Folketællingen 1921 for Ågade 3 i Kolding: faster Augusta Hørlyk driver butik i stueetagen, mens Lauritz, Marie, Erna, Aage og lille Karen bor oppe på 2. sal."
    },
    "scans/sn_1923_laurits.jpg": {
        "highlights": [
            {
                "label": "30. maj 1923 - Laurits Larsens fødsel (nr. 84, Langelinie 12)",
                "x": 15,
                "y": 28,
                "w": 73,
                "h": 12
            }
        ],
        "original": "84. | 1923. 30 Maj. | Kolding. Langelinie 12. | Laurits Larsen. | Arbejdsmand Carl Gustav Larsen og Hustru Anne Marie Junker Fredslund, 28 Aar. Viede i Søndervang Kirkesal 9 Sptbr. 1921.",
        "translation": "Fødsel nr. 84, 30. maj 1923 på Langelinie 12, Kolding: Laurits Larsen, med forældrene Carl Gustav Larsen og Anne Marie Junker Fredslund (28 år, hvilket bekræfter fødselsdatoen 15. maj 1895) samt deres vielse 9. september 1921 i Søndervang Kirkesal."
    },
    "scans/kk_1931_bent.jpg": {
        "highlights": [
            {
                "label": "27. aug. 1931 - Bent Hørlyks fødsel (nr. 85, Ågade 3)",
                "x": 18,
                "y": 61,
                "w": 68,
                "h": 12
            }
        ],
        "original": "85 | 1931, 27. August | Kolding Kristkirkes Sogn, Aagade 3 st. | Bent Hørlyk | Murer Laurids Hørlyk, f. 13/2 1880, og Hstr. Jensine Marie Jensen, f. 3/6 1889. Viet i Øse 8/5 1914. | Ugift Husassistent Erna Guldberg Hørlyk; Ugift Aage Hørlyk; Forældrene.",
        "translation": "Fødsel nr. 85, 27. august 1931 i Ågade 3 st., Kolding: Bent Hørlyk, døbt 1. november 1931 i Kristkirken med storesøster Erna Guldberg Hørlyk, storebror Aage og forældrene som faddere."
    },
    "scans/ft1940_borgergade_p80.jpg": {
        "highlights": [
            {
                "label": "Paul Larsen (74 år, aldersrentenyder, Borgergade 10)",
                "x": 14,
                "y": 43,
                "w": 86,
                "h": 6
            }
        ],
        "original": "Larsen | Paul | 4/1 66 | Ladby, Odense Amt | dansk | Aldersrente",
        "translation": "Folketællingen 1940 for Borgergade 10 i Kolding: 74-årige aldersrentenyder Paul Larsen (født 4. januar 1866 i Ladby på Fyn), bosat i samme ejendom som sønnen Carl Gustav og barnebarnet Poul."
    },
    "scans/ft1940_aagade_p6.jpg": {
        "highlights": [
            {
                "label": "Lauritz og Marie Hørlycks husstand (Karen, chokoladeforretning)",
                "x": 13,
                "y": 43,
                "w": 87,
                "h": 19
            }
        ],
        "original": "Hørlyck, Lauritz | 13/2 1880 | Hammelev | Murer og Detailist - Marie Jensine | 3/6 1889 | Dybe - Erna Guldberg (1914) - Karen Marie | 12/5 1919 | Kolding | Ekspeditrice - Elna (1923); Ejgil Kristian (1921); Bent (27/8 1931)",
        "translation": "Folketællingen 1940 for Ågade 3 i Kolding: Lauritz og Marie Hørlyck med fem hjemmeboende børn, hvor 21-årige Karen Marie står opført som ekspeditrice og broderen Ejgil som murerlærling."
    },
    "scans/ft1940_borgergade_p78.jpg": {
        "highlights": [
            {
                "label": "Carl Gustav Larsen og barber Poul Andreas (Borgergade 10)",
                "x": 14,
                "y": 43,
                "w": 86,
                "h": 17
            }
        ],
        "original": "Larsen, Carl Gustav | 14/9 91 | Aastrup | Arbejdsmand - Anne Marie | Maltbæk - Poul Andreas | 14/10 1917 | Kolding | Barber - Laurits (30/5 23, Bud); Helga (1926); Lydia (1929)",
        "translation": "Folketællingen 1940 for Borgergade 10 i Kolding: Carl Gustav og Anne Marie Larsen med børnene Poul Andreas (23 år, barber), Laurits, Helga og Lydia."
    },
    "scans/kk_1940F_girls_p43.jpg": {
        "highlights": [
            {
                "label": "21. apr. 1942 - Lis Hørlyk Larsens fødsel (nr. 49, Kærmindevej 21)",
                "x": 16,
                "y": 55,
                "w": 66,
                "h": 13
            }
        ],
        "original": "49 | 1942, 21. April | Kolding Kristkirkes Sogn, Kærmindevej 21 | Lis Hørlyk Larsen. | Barbermester Poul Andreas Larsen, f. 14/10 1917, og Hstr. Karen Marie Hørlyk, f. 12/5 1919. Viet i Kolding Immanuelskirke 14/12 1941.",
        "translation": "Fødsel nr. 49, 21. april 1942 på Kærmindevej 21 i Kolding: Lis Hørlyk Larsen, datter af barbermester Poul Andreas Larsen og Karen Marie Hørlyk (viet 14. december 1941 i Kolding Immanuelskirke), døbt 25. maj 1942."
    }
};

  // Archival photographs from the family book about Poul and Karen (story/*.jpg)
  const FAMILY_PHOTOS = [
    {
      id: 'photo_portrait',
      src: 'story/portrait.jpg',
      thumb: 'story/portrait.jpg',
      title: 'Atelierportræt fra Borgergade-siden',
      dateDisplay: 'ca. 1930’erne',
      year: 1934,
      kind: 'photo',
      kindLabel: 'Familiefoto',
      parish: 'Kolding (familiebogen)',
      branch: 'larsen',
      grade: 'C',
      peopleIds: ['carl_gustav_larsen', 'poul_larsen'],
      summary: 'Atelierportræt af et ægtepar og fem børn fra afsnittet om Borgergade i familiebogen. Det er stadig uafklaret i familien, hvem de syv personer er.'
    },
    {
      id: 'photo_gathering',
      src: 'story/gathering.jpg',
      thumb: 'story/gathering.jpg',
      title: 'Seks personer på familiebogens første side',
      dateDisplay: 'Udateret',
      year: null,
      kind: 'photo',
      kindLabel: 'Familiefoto',
      parish: 'Sted ukendt',
      branch: 'root',
      grade: 'D',
      identification: 'proposed',
      peopleIds: ['karen_horlyk', 'erna_horlyk', 'poul_larsen'],
      citation: 'Familiens bog om Poul og Karen · Første side, uden billedtekst',
      summary: 'Familien foreslår, at Karen Marie Hørlyk, hendes søster Erna Guldberg Hørlyk og Poul Andreas Larsen er blandt de seks. Bogen nævner ingen navne ved billedet. En anden mulighed er de seks Hørlyk-søskende. Hverken personerne, stedet eller anledningen er bekræftet.',
      parsedText: {
        original: 'Familiens bog om Poul og Karen, første side. Billedet står under indledningen uden billedtekst.',
        translation: 'Tre mænd og tre kvinder står tæt sammen. Til venstre ses en mørk butterfly og et mønstret gardin. Et lille portræt hænger mellem vinduerne. De detaljer kan hjælpe familien med at genkende stuen eller finde andre billeder fra samme dag.\n\nEn mulighed er et søskendebillede af Erna, Åge, Karen, Ejgil, Elna og Bent. Den yngste, Bent, blev født i 1931. I 1940 var han kun otte eller ni år. Hvis alle seks søskende er med som voksne, må billedet være taget senere. Antallet alene kan ikke afgøre, hvem der er med.'
      }
    },
    {
      id: 'photo_barber',
      src: 'story/barber.jpg',
      thumb: 'story/barber.jpg',
      title: 'Pouls barbersalon i Gesten',
      dateDisplay: 'ca. 1948-1955',
      year: 1950,
      kind: 'photo',
      kindLabel: 'Familiefoto',
      parish: 'Gesten, Ribe Amt',
      branch: 'root',
      grade: 'C',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Poul Andreas Larsen i hvid barberkittel inde i sin salon på Hovedgaden i Gesten med høj kakkelovn, forkromede barberstole, hårvandsflasker og et akvarium.'
    },
    {
      id: 'photo_sisters',
      src: 'story/sisters.jpg',
      thumb: 'story/sisters.jpg',
      title: 'Jytte og Lis - søstrene Larsen',
      dateDisplay: 'Udateret',
      year: null,
      kind: 'photo',
      kindLabel: 'Familiefoto',
      parish: 'Familiebogen',
      branch: 'root',
      grade: 'A',
      peopleIds: ['sisters_lis_jytte'],
      citation: 'Familiens bog om Poul og Karen · Identificeret af familien 27. december 2026',
      summary: 'Jytte og Lis, begge født Larsen, læner hovederne mod hinanden. Portrættet står i afsnittet om Gesten i familiebogen. Familien har bekræftet, at det er de to søstre.'
    },
    {
      id: 'photo_kiosk',
      src: 'story/kiosk.jpg',
      thumb: 'story/kiosk.jpg',
      title: 'Kiosken i Sct. Jørgens Gade',
      dateDisplay: '1955-1985',
      year: 1958,
      kind: 'photo',
      kindLabel: 'Familiefoto',
      parish: 'Sct. Jørgens Gade 33, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Poul og Karens kælderkiosk på hjørnet af Sct. Jørgens Gade 33 og Vesterbrogade - åbnet 6. december 1955 og drevet i knap tredive år med aviser, chokolade, tipskuponer og mønttelefonboks.'
    },
    {
      id: 'photo_sct_joergens_gade_1970s',
      src: 'story/sct-joergens-gade-1970s.jpg',
      thumb: 'story/sct-joergens-gade-1970s.jpg',
      title: 'Sct. Jørgens Gade i 1970’erne',
      dateDisplay: '1970’erne',
      year: 1973,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Sct. Jørgens Gade og Vesterbrogade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Gadebillede fra 1970’erne ned ad Sct. Jørgens Gade ved krydset med Vesterbrogade (ukendt fotograf, Kolding Stadsarkiv). Viser hjørneejendommen med Poul og Karens lodrette KIOSK-skilt til venstre, hjørnebageriet (Brød og Kager / Premier Is) over for krydset, en købmand skråt overfor samt Kolding By- og Amtssygehus i baggrunden.',
      parsedText: {
        original: 'Sct. Jørgens Gade i 1970’erne. På billedet ses bl.a. flere kiosker/købmænd. I baggrunden anes Kolding By- og Amtssygehus. Ukendt fotograf. (Kolding Stadsarkiv)',
        translation: 'Sct. Jørgens Gade i 1970’erne med flere kiosker og købmænd og Kolding By- og Amtssygehus i baggrunden (ukendt fotograf, Kolding Stadsarkiv).\n\nPå hjørnet til venstre genkendes hjørnekvadrene og det lodrette KIOSK-skilt ved Poul og Karens kælderkiosk i Sct. Jørgens Gade 33. På den anden side af Vesterbrogade ligger bageriet og isbutikken (Brød og Kager / Premier Is), og skråt overfor i forgrunden til højre ligger købmanden - helt som kvarteret er husket i familiebogen.'
      },
      highlights: [
        { label: 'Sct. Jørgens Gade 33 - KIOSK-skilt og hjørneejendom', x: 12, y: 26, w: 6, h: 31 },
        { label: 'Hjørnet ved Vesterbrogade - Brød og Kager (Adsbøls) og Premier Is', x: 47, y: 33, w: 23, h: 22 },
        { label: 'Skråt overfor - Købmandsforretning', x: 71, y: 25, w: 25, h: 35 },
        { label: 'I baggrunden - Kolding By- og Amtssygehus', x: 18.5, y: 36, w: 8.5, h: 15 }
      ],
      archiveUrl: 'https://koldingstadsarkiv.dk/',
      citation: '1970’erne · Kolding Stadsarkiv · Ukendt fotograf'
    },
    {
      id: 'photo_table',
      src: 'story/table.jpg',
      thumb: 'story/table.jpg',
      title: 'Kaffebord ved vinduet',
      dateDisplay: 'ca. 1960’erne',
      year: 1965,
      kind: 'photo',
      kindLabel: 'Familiefoto',
      parish: 'Kolding (familiebogen)',
      branch: 'root',
      grade: 'C',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Fem voksne samlet omkring et kaffebord med stearinlys foran et bredt vindue, bevaret i kiosk-kapitlet i familiebogen.'
    },
    {
      id: 'photo_woman',
      src: 'story/woman.jpg',
      thumb: 'story/woman.jpg',
      title: 'Karen Marie Hørlyk, mor til Jytte og Lis',
      dateDisplay: 'Udateret',
      year: null,
      kind: 'photo',
      kindLabel: 'Familiefoto',
      parish: 'Familiebogen',
      branch: 'root',
      grade: 'A',
      peopleIds: ['karen_horlyk'],
      citation: 'Familiens bog om Poul og Karen · Identificeret af familien 27. december 2026',
      summary: 'Karen Marie Hørlyk støtter kinden i hånden på udendørsportrættet fra familiebogens sidste kapitel. Familien har bekræftet, at det er Jytte og Lis’ mor.'
    },
    {
      id: 'photo_karen_lis_2012',
      src: 'story/karen-lis-2012.jpg',
      thumb: 'story/karen-lis-2012.jpg',
      title: 'Karen Marie Hørlyk med døtrene Jytte og Lis i 2012',
      dateDisplay: '2012',
      year: 2012,
      kind: 'photo',
      kindLabel: 'Familiefoto',
      parish: 'Familiefoto',
      branch: 'root',
      grade: 'A',
      peopleIds: ['karen_horlyk', 'sisters_lis_jytte'],
      citation: 'Familiefoto fra 2012',
      summary: 'Familiefoto fra 2012 med Karen Marie Hørlyk i midten (93 år) i samtale omkring bordet med døtrene Jytte i forgrunden og Lis til højre for Karen.'
    },

    // =========================================================================
    // ARCHIVAL PORTRAITS, KOLDING & GESTEN STREETS, ANCESTRAL FARMS & CHURCHES
    // =========================================================================
    {
      id: 'archive_halk_langmose',
      src: 'story/archive/halk-langmose.jpg',
      thumb: 'story/archive/halk-langmose.jpg',
      title: 'Frimandsgården Langmose i Halk',
      dateDisplay: 'Halkvej 140',
      year: 1663,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Langmose, Halk Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['simon_knudsen_ytzen', 'ingeborg_hansdatter_boysen', 'ingeborg_simonsdatter', 'knud_hansen_1580'],
      summary: 'Det hvide klassicistiske stuehus på Langmose (Halkvej 140) set for enden af den 280 meter lange allé med indskriften »LANGMOSE« over indgangen. Hjemsted for frimand Simon Knudsen (Ytzen), hvis gamle privilegier kong Frederik 3. stadfæstede i 1663.',
      parsedText: {
        original: 'Halk. Langmose (B17498, Museum Sønderjyllands Mediearkiv): Stilfuldt i klassicistisk stil ligger stuehuset på Langmose for enden af en 280 m lang allé.',
        translation: 'Gården Langmose på Halkvej 140 i Halk Sogn (Museum Sønderjylland, B17498). Erhvervet af Knud Hansen senest 1598 og arvet af sønnen Simon Knudsen (Ytzen), som giftede sig med Ingeborg Hansdatter i 1661 og fik sine frimandsprivilegier stadfæstet af Frederik 3. i 1663.'
      },
      highlights: [
        { label: 'Indskriften LANGMOSE over den klassicistiske indgang', x: 36, y: 29, w: 28, h: 25 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/5468328',
      citation: 'Halkvej 140 · Museum Sønderjyllands Mediearkiv (B17498)'
    },
    {
      id: 'archive_halk_kirke_interior',
      src: 'story/archive/halk-kirke-interior-1925.jpg',
      thumb: 'story/archive/halk-kirke-interior-1925.jpg',
      title: 'Halk Kirkes indre og alteret fra 1675',
      dateDisplay: '1925-1930',
      year: 1675,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Halk Kirke, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['simon_knudsen_ytzen', 'ingeborg_hansdatter_boysen', 'ingeborg_simonsdatter'],
      summary: 'Halk Kirkes indre set mod alteret, hvor Simon Knudsen og Ingeborg Hansdatter blev viet den 19. feb. 1661, og hvor Simons alterstager i messing fra 1675 med indskriften »Simon Ytzen Langmos 1675« stadig står.',
      parsedText: {
        original: 'Halk Kirke, interiør, 1925-1930 (B21029, Historie Haderslev). På alteret står messinglysestager skænket i 1675 med indskriften ”Simon Ytzen Langmos 1675”.',
        translation: 'Postkort gennem kirkeskibet i Halk Kirke mod renæssanceprædikestolen og alteret (Historie Haderslev, B21029, 1925-1930). I 1675 skænkede frimand Simon Knudsen (Ytzen) fra Langmose de indgraverede alterstager i messing, som stadig står på alteret.'
      },
      highlights: [
        { label: 'Alteret i Halk Kirke - hvor Simon Ytzens lysestager fra 1675 står', x: 43, y: 40, w: 17, h: 26 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/6975450',
      citation: '1925-1930 · Historie Haderslev (B21029)'
    },
    {
      id: 'archive_vandborg_guldbjerg',
      src: 'story/archive/vandborg-guldbjerg-1950.jpg',
      thumb: 'story/archive/vandborg-guldbjerg-1950.jpg',
      title: 'Gården Guldbjerg (Knakkervej 30), Vandborg',
      dateDisplay: '1946 (ejet 1847-1871)',
      year: 1856,
      kind: 'photo',
      kindLabel: 'Maleri',
      parish: 'Guldbjerg, Vandborg Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['jens_pedersen_nerup', 'ane_marie_simonsdatter', 'christen_guldberg_jensen', 'niels_guldberg_jensen'],
      summary: 'Oliemaleri af gården Guldbjerg (Knakkervej 30, matr. 26a) malet 18. juni 1946 af J. D. Flansmose. Lokalarkivets ejerliste (A943) viser, at Jens Pedersen Nerup ejede og drev gården fra 1847 til 1871 - her blev tvillingerne Christen Guldberg og Niels født den 15. dec. 1856.',
      parsedText: {
        original: 'Knakkervej 30, Guldbjerg i Vandborg Sogn - maleri af J. D. Flansmose, 18-6-1946 (B3563). Matrikel 26a-historik (A943): ”9. Jens Pedersen, 1847-71.” (Lokalhistorisk Arkiv for Klinkby og Omegn)',
        translation: 'Oliemaleri af gården Guldbjerg på Knakkervej 30 i Vandborg Sogn, signeret J. D. Flansmose, 18. juni 1946 (Klinkby Lokalarkiv B3563). Gårdens ejerliste for 1787-2009 (A943) anfører Jens Pedersen (Nerup) som ejer nr. 9 fra 1847 til 1871 - den periode, hvor tvillingerne Christen Guldberg Jensen og Niels blev født 15. december 1856.'
      },
      highlights: [
        { label: 'Stuehus og udhuse på Guldbjerg, Knakkervej 30 (ejet af Jens Pedersen 1847-1871)', x: 34, y: 40, w: 52, h: 21 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/2405205',
      citation: '1946 / 1950 · Lokalhistorisk Arkiv for Klinkby og Omegn (B3563 & A943)'
    },
    {
      id: 'archive_vandborg_kirke',
      src: 'story/archive/vandborg-kirke-1925.jpg',
      thumb: 'story/archive/vandborg-kirke-1925.jpg',
      title: 'Vandborg Kirke og fattighuset',
      dateDisplay: '1920-1930',
      year: 1857,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Vandborg Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['christen_guldberg_jensen', 'niels_guldberg_jensen', 'jens_pedersen_nerup', 'ane_marie_simonsdatter'],
      summary: 'Udsigt over Vandborg Kirke i 1920’erne (med det gamle fattighus »Asylet« til højre), hvor tvillingerne Christen og Niels fra Guldbjerg blev fremstillet i kirken palmesøndag den 5. april 1857.',
      parsedText: {
        original: 'Vandborg Kirke, 1920-1930. Til højre Vandborg Fattighus, også kaldet Asylet. (B15666, Lokalhistorisk Arkiv for Klinkby og Omegn)',
        translation: 'Vandborg Kirke i Vestjylland (1920-1930, Klinkby Lokalarkiv B15666), sognekirken hvor tvillingerne Christen Guldberg Jensen og Niels fik deres dåb publiceret palmesøndag 1857, og hvor Niels blev begravet i november 1858.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5719812',
      citation: '1920-1930 · Lokalhistorisk Arkiv for Klinkby og Omegn (B15666)'
    },
    {
      id: 'archive_kolstrup_kirke',
      src: 'story/archive/kolstrup-kirke-1930.jpg',
      thumb: 'story/archive/kolstrup-kirke-1930.jpg',
      title: 'Kølstrup Kirke på Fyn',
      dateDisplay: 'ca. 1930-1935',
      year: 1866,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Kølstrup Sogn, Odense Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['lars_povelsen_1807', 'kirstine_hansdatter_1808', 'mette_cathrine_larsen', 'paul_larsen_1866'],
      summary: 'To billeder af Kølstrup Kirke ved Kerteminde på Fyn (foto: Jens Larsen, ca. 1930-35) - sognekirken for fire generationer af Larsen-slægten i Ladby fra 1774 til Lars Povlsens begravelse i 1895.',
      parsedText: {
        original: '2 billeder af Kølstrup Kirke, ca. 1930-35. Fotograf: Jens Larsen. (B133, Kølstrup Sogns Lokalhistoriske Arkiv)',
        translation: 'To arkivfotos af Kølstrup Kirke på Fyn (ca. 1930-1935, Kølstrup Lokalarkiv B133), hvor skrædder Lars Povlsen i Ladby blev døbt i 1808, gift fire gange og begravet i 1895, og hvor barnebarnet Poul Larsen blev døbt i 1866.'
      },
      archiveUrl: 'https://arkiv.dk/vis/855869',
      citation: 'ca. 1930-1935 · Kølstrup Sogns Lokalhistoriske Arkiv (B133)'
    },
    {
      id: 'archive_kracklinge_kyrka',
      src: 'story/archive/kracklinge-kyrka-1937.jpg',
      thumb: 'story/archive/kracklinge-kyrka-1937.jpg',
      title: 'Klokkestablen ved Kräcklinge kyrka i Sverige',
      dateDisplay: '1937',
      year: 1890,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Kräcklinge, Örebro län, Sverige',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['mathilde_gustavsdatter', 'paul_larsen_1866', 'carl_gustav_larsen'],
      summary: 'Træklokkestablen fra 1640’erne ved den middelalderlige Kräcklinge kyrka i Närke i Sverige, fotograferet i 1937 af Bertil Waldén. Mathilde Gustavsdotters svenske hjemsogn - herfra udstedte præsten den attest, som nævnes ved vielsen i Åstrup den 24. okt. 1891.',
      parsedText: {
        original: 'Kräcklinge kyrka, klockstapeln, 1937. Fotograf: Bertil Waldén. Riksantikvarieämbetet / Kulturmiljöbild (16000200046698).',
        translation: 'Den fritstående klokkestabel i træ fra 1600-tallet ved Kräcklinge kyrka i Lekeberg, Närke, Sverige (Bertil Waldén, 1937, Riksantikvarieämbetet). Over 500 km nordøst for Kolding lå Mathilde Gustavsdotters hjemsogn, inden hun udvandrede til Sønderjylland.'
      },
      archiveUrl: 'https://commons.wikimedia.org/wiki/File:Kr%C3%A4cklinge_kyrka_-_KMB_-_16000200046698.jpg',
      citation: '1937 · Bertil Waldén · Riksantikvarieämbetet (KMB)'
    },
    {
      id: 'archive_aastrup_kirke',
      src: 'story/archive/aastrup-kirke-1905.jpg',
      thumb: 'story/archive/aastrup-kirke-1905.jpg',
      title: 'Åstrup Kirke ved Haderslev',
      dateDisplay: '1900-1910',
      year: 1891,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Åstrup Sogn, Haderslev Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['paul_larsen_1866', 'mathilde_gustavsdatter', 'carl_gustav_larsen'],
      summary: 'Postkort fra århundredeskiftet af Åstrup Kirke (Aastrup Allé 23), hvor den fynske kusk Poul Larsen blev viet til svenskfødte Mathilde Gustavsdotter og fik lille Carl Gustav døbt den 24. oktober 1891.',
      parsedText: {
        original: 'Tegning af Aastrup Kirke, Aastrup Allé 23, 1900-1910. Postkort. (B13261, Historie Haderslev)',
        translation: 'Postkorttegning af Åstrup Kirke ved Haderslev (1900-1910, Historie Haderslev B13261), hvor Poul Larsen og Mathilde Gustavsdotter blev viet den 24. oktober 1891 med attest fra Kräcklinge i Sverige.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5680095',
      citation: '1900-1910 · Historie Haderslev (B13261)'
    },
    {
      id: 'archive_jernhyt_1900',
      src: 'story/archive/jernhyt-1900.jpg',
      thumb: 'story/archive/jernhyt-1900.jpg',
      title: 'Landsbygaden og smedjen i Jernhyt',
      dateDisplay: '1900',
      year: 1900,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Jernhyt, Hammelev Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'augusta_horlyk', 'laurits_horlyk_1853', 'maren_iversen_1854'],
      summary: 'Den stråtækte købmandsforretning (K. Nissen, Jernhytvej 30), hestevognen og den gamle smedje i Jernhyt i år 1900 - Laurids Hørlyks fødeby (1880), fotograferet seks år før han flyttede nord over grænsen til Kolding.',
      parsedText: {
        original: 'K. Nissen, købmandsforretning, Jernhytvej 30, Jernhyt, år 1900. Bygningen overfor til højre er den gamle smedie. (B6354, Lokalhistorisk Arkiv for Vojens-området)',
        translation: 'Landsbybillede fra Jernhyt i Hammelev Sogn i år 1900 - dengang en del af preussisk Slesvig (Vojens Lokalarkiv B6354). Viser K. Nissens stråtækte købmandshandel, hestevogn og den gamle smedje i landsbyen, hvor Laurids (1880) og Augusta Hørlyk (1889) blev født.'
      },
      archiveUrl: 'https://arkiv.dk/vis/1150348',
      citation: '1900 · Lokalhistorisk Arkiv for Vojens-området (B6354)'
    },
    {
      id: 'archive_brakker_1925',
      src: 'story/archive/brakker-1925.jpg',
      thumb: 'story/archive/brakker-1925.jpg',
      title: 'Partier fra Brakker',
      dateDisplay: '1920-1930',
      year: 1901,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Brakker, Øster Starup / Egtved',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['johanne_jensdatter_1829', 'jens_pedersen_1826', 'maren_jensen_1864'],
      summary: 'Postkort med fire motiver fra Brakker i 1920’erne: brugsen, smedjen, Brakkergård og Brakker skole - landsbyen hvor enken og husejersken Johanne (»Hanne«) Jensdatter boede til sin død den 9. juni 1901.',
      parsedText: {
        original: 'Partier fra Brakker, 1920-1930: Brakker brugs (Brakkervej 30), Brakker smedie (Brakkervej 34), Brakkergård (Brakkervej 33) og Brakker skole. (B367, Øster Starup Lokalarkiv)',
        translation: 'Postkort med fire motiver fra Brakker i 1920’erne (Øster Starup Lokalarkiv B367): brugsen, smedjen, Brakkergård og skolen i landsbyen, hvor Johanne Jensdatter boede efter høker og husmand Jens Pedersen Stagelunds død.'
      },
      archiveUrl: 'https://arkiv.dk/vis/3408817',
      citation: '1920-1930 · Øster Starup Lokalarkiv (B367)'
    },
    {
      id: 'archive_kolding_aagade_1914',
      src: 'story/archive/kolding-aagade-1914.jpg',
      thumb: 'story/archive/kolding-aagade-1914.jpg',
      title: 'Nybygget Ågade med jernbanespor',
      dateDisplay: 'ca. 1914-1918',
      year: 1915,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Ågade, Kolding',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'augusta_horlyk', 'karen_horlyk', 'erna_horlyk', 'aage_horlyk'],
      summary: 'Ågade som nybygget af murermester Chr. Jensen (»for at holde arbejde til de bedste svende«), med Kolding Sydbaners skinner lige uden for dørene. Det hvide gavlhus yderst til venstre er Ågade 3 - hvor Laurids og Jensine Marie opfostrede seks børn.',
      parsedText: {
        original: 'Kolding. Ågade, ca. 1914-1918. Fotograf: Burcharth, Kolding. Alle ejendommene er bygget af murermester Chr. Jensen, Kolding. Bygget for egen regning, for at holde arbejde til de bedste svende. (B3855, Kolding Stadsarkiv)',
        translation: 'Ågade i Kolding ca. 1914-1918, fotograferet af Burcharth (Kolding Stadsarkiv B3855). Arkivnoten oplyser, at murermester Chr. Jensen opførte hele husrækken for egen regning for at holde arbejde til sine bedste svende - netop som murersvend Laurids Hørlyk flyttede sin unge familie ind i Ågade 3 (det hvide gavlhus til venstre) ud til Kolding Sydbaners spor.'
      },
      highlights: [
        { label: 'Ågade 3 - Det hvide gavlhus, hvor familien Hørlyk boede', x: 4, y: 40, w: 25, h: 31 },
        { label: 'Kolding Sydbaners jernbanespor langs Ågade', x: 1, y: 68, w: 97, h: 17 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/2443880',
      citation: 'ca. 1914-1918 · Burcharth · Kolding Stadsarkiv (B3855)'
    },
    {
      id: 'archive_kolding_dyrehavegaardsvej_1916',
      src: 'story/archive/kolding-dyrehavegaardsvej-1916.jpg',
      thumb: 'story/archive/kolding-dyrehavegaardsvej-1916.jpg',
      title: 'Dyrehavegårdsvej som grusvej',
      dateDisplay: '1916',
      year: 1916,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Dyrehavegårdsvej, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['poul_larsen', 'carl_gustav_larsen', 'anna_johanne_schjonnemann'],
      summary: 'Dyrehavegårdsvej i Kolding i 1916, mens vejen endnu var grusvej - fotograferet året før Poul Andreas Larsen blev født på Dyrehavegårdsvej 33 den 14. oktober 1917.',
      parsedText: {
        original: 'Kolding. Dyrehavegårdsvej mens den endnu var grusvej, set fra nord, 1916. Den lyse ejendom for enden af gaden ligger på hjørnet af Mazantigade og Fynsvej og husede både købmand (Flø Nielsen), slagter og frisør. (B3990, Kolding Stadsarkiv)',
        translation: 'Dyrehavegårdsvej set mod syd i 1916, mens vejen endnu var en trækranset grusvej (Kolding Stadsarkiv B3990). Året efter fik kusk Carl Gustav Larsen og Anna Johanne Schjønnemann sønnen Poul Andreas på Dyrehavegårdsvej 33.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2230608',
      citation: '1916 · Kolding Stadsarkiv (B3990)'
    },
    {
      id: 'archive_hammelev_kirke',
      src: 'story/archive/hammelev-kirke-1930.jpg',
      thumb: 'story/archive/hammelev-kirke-1930.jpg',
      title: 'Hammelev Bygade og Hammelev Kirke',
      dateDisplay: 'ca. 1930',
      year: 1929,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Hammelev Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'laurits_horlyk_1853', 'cathrine_marie_christensdatter', 'nis_nissen_brorsbol', 'lucia_maria_ravn'],
      summary: 'Postkort med to motiver af Hammelev Bygade og Hammelev Kirke ca. 1930 - sognekirken for slægterne Hørlyk, Ravn og Nissen gennem to århundreder.',
      parsedText: {
        original: 'Partier fra Hammelev. To motiver: Hammelev Bygade og Hammelev Kirke, postkort o. 1930. (B12087, Lokalhistorisk Arkiv for Vojens-området)',
        translation: 'Postkort med Hammelev Bygade og Hammelev Kirke omkring 1930 (Vojens Lokalarkiv B12087). Her nævnte Cathrine Maries dødsindførsel fra 1816 første gang hendes børnebørn »alle kaldet Hørlyk«, og her blev Nis Nissen og Lucia Maria Ravn viet i 1807.'
      },
      archiveUrl: 'https://arkiv.dk/vis/1149799',
      citation: 'ca. 1930 · Lokalhistorisk Arkiv for Vojens-området (B12087)'
    },
    {
      id: 'archive_kolding_munkegade_1930',
      src: 'story/archive/kolding-munkegade-1930.jpg',
      thumb: 'story/archive/kolding-munkegade-1930.jpg',
      title: 'Munkegade set mod Klostergade',
      dateDisplay: 'ca. 1930',
      year: 1930,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Munkegade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['karen_horlyk', 'poul_larsen'],
      summary: 'Udsigt over Munkegade mod Klostergade omkring 1930 - forretningsgaden i Kolding, hvor Karen stod bag disken i en lille chokoladeforretning og fangede den unge barber Pouls blik.',
      parsedText: {
        original: 'Kolding. Munkegade set mod Klostergade, omkring 1930. (B2983, Kolding Stadsarkiv)',
        translation: 'Udsigt langs Munkegade mod Klostergade i Kolding ca. 1930 (Kolding Stadsarkiv B2983). Karen Marie Hørlyk arbejdede i en chokoladeforretning i denne gade i 1940, mens Poul Larsen arbejdede som barber tæt ved.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2446645',
      citation: 'ca. 1930 · Kolding Stadsarkiv (B2983)'
    },
    {
      id: 'archive_kolding_borgergade_1940',
      src: 'story/archive/kolding-borgergade-1940.jpg',
      thumb: 'story/archive/kolding-borgergade-1940.jpg',
      title: 'Borgergade i Kolding',
      dateDisplay: '1935-1945',
      year: 1940,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Borgergade, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['poul_larsen', 'carl_gustav_larsen', 'paul_larsen_1866', 'laurits_larsen_1923'],
      summary: 'Huse langs Borgergade (1A-1D) fotograferet 1935-1945 - gaden hvor tre generationer af familien Larsen (farfar Poul 74, Carl Gustav, Poul 23 og halvbror Laurits ovenpå) boede i Borgergade 10.',
      parsedText: {
        original: 'Kolding. Borgergade 1A efterfulgt af 1B, 1C og 1D, 1935-1945. Den bagerste bygning er Døtreskolen. (B2511, Kolding Stadsarkiv)',
        translation: 'Borgergade i Kolding, 1935-1945 (Kolding Stadsarkiv B2511). Carl Gustav Larsen optræder i Kolding Vejviser på Borgergade 10 fra 1929 og frem - på 1. sal med sin undulat, mens sønnen Laurits og Ida boede ovenpå.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2446312',
      citation: '1935-1945 · Kolding Stadsarkiv (B2511)'
    },
    {
      id: 'archive_kolding_aagade_1940',
      src: 'story/archive/kolding-aagade-1940.jpg',
      thumb: 'story/archive/kolding-aagade-1940.jpg',
      title: 'Jernbanespor langs Ågade i 1940',
      dateDisplay: 'mar. 1940',
      year: 1940,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Ågade, Kolding',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'karen_horlyk', 'bent_horlyk'],
      summary: 'Kolding Sydbaners sporanlæg lige langs Ågade i marts 1940 - samme år som Karen (21) og lillebror Bent (8) står opført på Ågade 3 i folketællingen fra november 1940.',
      parsedText: {
        original: 'Kolding. Kolding Sydbaners sporanlæg langs Ågade, Marts 1940. Husene bagest ligger mellem Ågade og Kolding Å. (B6678, Kolding Stadsarkiv)',
        translation: 'Kolding Sydbaners sporanlæg langs Ågade i marts 1940 (Kolding Stadsarkiv B6678), set mod husrækken ned mod Kolding Å, hvor familien Hørlyk boede.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2447379',
      citation: 'mar. 1940 · Kolding Stadsarkiv (B6678)'
    },
    {
      id: 'archive_horlyck_1941_man',
      src: 'story/archive/horlyck-kolding-1941-man.jpg',
      thumb: 'story/archive/horlyck-kolding-1941-man.jpg',
      title: 'Muligt portræt: »Hørlyck« (Kolding, 1941)',
      dateDisplay: '1941',
      year: 1941,
      kind: 'photo',
      kindLabel: 'Portræt',
      parish: 'Kolding (Knudsen og Jochumsen)',
      branch: 'horlyk',
      grade: 'C',
      peopleIds: ['laurids_horlyk_1880'],
      summary: 'Ubekræftet kandidatportræt af murermester Laurids Hørlyk (61 år i 1941): atelierportrættet »Kolding. Hørlyck« (B9144) af Knudsen og Jochumsen, registreret i rækkefølge lige ved siden af datteren Erna Hørlyck (B9143) og »Fru Hørlyck« (B9145). Bemærk: Ruth Hørlyck fra Konsul Grausgade 39 blev også fotograferet i 1941 (B9146-B9147), så familien må bekræfte identiteten.',
      parsedText: {
        original: 'Kolding. Hørlyck, 1941. Fotograf: Knudsen og Jochumsen. Størrelse 5,8 × 4,9 cm. (B9144, Kolding Stadsarkiv)',
        translation: 'Atelierportræt mærket »Kolding. Hørlyck« (1941, Knudsen og Jochumsen, Kolding Stadsarkiv B9144). Mandens alder (ca. 60 år) og arkivnummeret lige ved siden af Erna Hørlyck (B9143) gør ham til en stærk kandidat for Laurids Hørlyk (f. 1880), men det afventer familiens bekræftelse over for Hørlyck-familien i Konsul Grausgade.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438495',
      citation: '1941 · Knudsen og Jochumsen · Kolding Stadsarkiv (B9144)'
    },
    {
      id: 'archive_horlyck_1941_fru',
      src: 'story/archive/horlyck-kolding-1941-fru.jpg',
      thumb: 'story/archive/horlyck-kolding-1941-fru.jpg',
      title: 'Muligt portræt: »Fru Hørlyck« (Kolding, 1941)',
      dateDisplay: '1941',
      year: 1941,
      kind: 'photo',
      kindLabel: 'Portræt',
      parish: 'Kolding (Knudsen og Jochumsen)',
      branch: 'jensen',
      grade: 'C',
      peopleIds: ['jensine_marie_jensen'],
      summary: 'Ubekræftet kandidatportræt af Jensine Marie Hørlyk, født Jensen (52 år i 1941): makkerportrættet »Kolding. Fru Hørlyck« (B9145) taget ved samme fotografering i 1941 som B9144 hos Knudsen og Jochumsen. Afventer familiens bekræftelse.',
      parsedText: {
        original: 'Kolding. Fru Hørlyck, 1941. Fotograf: Knudsen og Jochumsen. Størrelse 5,8 × 4,7 cm. (B9145, Kolding Stadsarkiv)',
        translation: 'Atelierportræt fra 1941 mærket »Kolding. Fru Hørlyck« (Knudsen og Jochumsen, Kolding Stadsarkiv B9145). Muligt portræt af Jensine Marie Jensen (f. 1889), afventer bekræftelse fra Jytte eller Lena.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438496',
      citation: '1941 · Knudsen og Jochumsen · Kolding Stadsarkiv (B9145)'
    },
    {
      id: 'archive_kolding_kaermindevej_1941',
      src: 'story/archive/kolding-kaermindevej-1941.jpg',
      thumb: 'story/archive/kolding-kaermindevej-1941.jpg',
      title: 'Kærmindevej 16 (»Fremtiden«)',
      dateDisplay: '17. dec. 1941',
      year: 1941,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Kærmindevej, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Kærmindevej i Kolding fotograferet i december 1941 - fire måneder før Lis blev født (21. apr. 1942), på den haveforeningsgade hvor barber Poul Larsen og Karen begyndte deres ægteskab (vejvisere 1943-1946).',
      parsedText: {
        original: 'Kolding. Huset ”Fremtiden”, Kærmindevej 16, 17.12.1941. (B2558, Kolding Stadsarkiv)',
        translation: 'Huset »Fremtiden« på Kærmindevej i Kolding, fotograferet 17. december 1941 (Kolding Stadsarkiv B2558). Kolding Vejviser bekræfter, at barber Poul Larsen boede på Kærmindevej fra 1943 til 1946 i Lis og Jyttes første leveår.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2446466',
      citation: '17. dec. 1941 · Kolding Stadsarkiv (B2558)'
    },
    {
      id: 'archive_elna_horlyk_1943',
      src: 'story/archive/erna-horlyk-1943.jpg',
      thumb: 'story/archive/erna-horlyk-1943.jpg',
      title: 'Frk. Hørlyck i Ågade (sandsynligvis Elna, 1943)',
      dateDisplay: '1943',
      year: 1943,
      kind: 'photo',
      kindLabel: 'Portræt',
      parish: 'Ågade 3, Kolding',
      branch: 'horlyk',
      grade: 'B',
      peopleIds: ['elna_horlyk', 'erna_horlyk'],
      summary: 'Atelierportræt »Frk. Hørlyck, husassistent, Ågade« (1943, Knudsen og Jochumsen, B9142). Arkivet gættede på Erna, men sammenligner man denne ca. 19-årige unge kvinde med Ernas navngivne portræt fra 1944 (B9143) og Kolding Vejviser 1943 - som opfører både Elna (19 år) og Erna (28 år) som »Husassistent, Ågade 3« - peger det stærkt på Karens lillesøster Elna Hørlyk.',
      parsedText: {
        original: 'Kolding. Portræt af husassistent frk. Hørlyck, Ågade, 1943. Fotograf: Knudsen og Jochumsen. Bemærkning i arkivet: ”Der er sandsynligvis tale om Erna Hørlyck.” Kolding Vejviser 1943 opfører dog både Elna Hørlyck (f. 1923, husassistent) og Erna G. Hørlyck (f. 1914, husassistent) på Ågade 3. (B9142, Kolding Stadsarkiv)',
        translation: 'Atelierportræt af en ugift husassistent »Frk. Hørlyck, Ågade« taget i 1943 af Knudsen og Jochumsen (Kolding Stadsarkiv B9142). Det er tydeligt en anden og yngre kvinde (ca. 19-20 år) end Erna Hørlyk på B9143 (1944); Kolding Vejviser 1943 bekræfter, at lillesøsteren Elna Hørlyk (f. 27. sep. 1923) ligeledes stod opført som »Husassistent, Ågade 3«.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438498',
      citation: '1943 · Knudsen og Jochumsen · Kolding Stadsarkiv (B9142)'
    },
    {
      id: 'archive_erna_horlyk_1944',
      src: 'story/archive/erna-horlyk-1944.jpg',
      thumb: 'story/archive/erna-horlyk-1944.jpg',
      title: 'Erna Guldberg Hørlyk i Ågade (1944)',
      dateDisplay: '1944',
      year: 1944,
      kind: 'photo',
      kindLabel: 'Portræt',
      parish: 'Ågade 3, Kolding',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['erna_horlyk', 'karen_horlyk', 'laurids_horlyk_1880', 'jensine_marie_jensen'],
      summary: 'Bekræftet atelierportræt af Karen Marie Hørlyks ældste søster, Erna Guldberg Hørlyk (født 2. nov. 1914, 29 år i 1944), opført i Kolding Vejviser 1941 og 1943 som »Erna G. Hørlyck, Husassistent, Ågade 3«. Fotograferet af Knudsen og Jochumsen.',
      parsedText: {
        original: 'Kolding. Portræt af husassistent frk. Erna Hørlyck, Ågade, 1944. Fotograf: Knudsen og Jochumsen. (B9143, Kolding Stadsarkiv)',
        translation: 'Navngivet atelierportræt fra 1944 af Karens ældste søster, Erna Guldberg Hørlyk (født 2. november 1914 i Kolding, fadder til lillebror Bent i 1931), fotograferet af Knudsen og Jochumsen (Kolding Stadsarkiv B9143).'
      },
      archiveUrl: 'https://arkiv.dk/vis/2445241',
      citation: '1944 · Knudsen og Jochumsen · Kolding Stadsarkiv (B9143)'
    },
    {
      id: 'archive_sorvad_1950',
      src: 'story/archive/sorvad-1950.jpg',
      thumb: 'story/archive/sorvad-1950.jpg',
      title: 'Sørvad set fra Borupsvej',
      dateDisplay: '1940-1960',
      year: 1947,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Sørvad, Vinding Sogn, Ringkøbing Amt',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Udsigt over Sørvad i Vestjylland (1940-1960) - landsbyen hvor Poul, Karen, Lis og Jytte boede en kort overgang efter Kærmindevej i Kolding og inden de slog sig ned i Gesten.',
      parsedText: {
        original: 'Sørvad set fra Borupsvej, 1940-1960. (B1987, Lokalhistorisk Arkiv Vinding Sogn)',
        translation: 'Udsigt over Sørvad fra Borupsvej omkring midten af 1900-tallet (Vinding Sogn Lokalarkiv B1987), Poul og Karens første stop efter at de forlod Kolding i slutningen af 1940’erne.'
      },
      archiveUrl: 'https://arkiv.dk/vis/6773028',
      citation: '1940-1960 · Lokalhistorisk Arkiv Vinding Sogn (B1987)'
    },
    {
      id: 'archive_gesten_soes_1952',
      src: 'story/archive/gesten-soes-1952.jpg',
      thumb: 'story/archive/gesten-soes-1952.jpg',
      title: 'Inde i købmand Otto Søes’ butik i Gesten',
      dateDisplay: '1952-1953',
      year: 1952,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Tværgade 19, Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Inde i Købmandsgården (Tværgade 19, Gesten) i 1952-1953 med købmand Otto Søes og personale bag disken. Poul, Karen, Lis og Jytte boede i lejligheden lige over butikken, hvor Karen hjalp til og fik sit livslange kælenavn »Lasse« af familien Søes.',
      parsedText: {
        original: 'Købmandsgården, Tværgade 19, Gesten: Købmand Otto Søes med personale, 1952-1953. (B127, Gesten Sognearkiv)',
        translation: 'Købmand Otto Søes (1910-2000) og personalet bag disken i Købmandsgården i Gesten, 1952-1953 (Gesten Sognearkiv B127). I familiebogen huskes det, hvordan Poul og Karen boede på 1. sal lige over Søes-familiens købmandsbutik og knyttede et livslangt venskab.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5815812',
      citation: '1952-1953 · Gesten Sognearkiv (B127)'
    },
    {
      id: 'archive_gesten_hovedgaden_1952',
      src: 'story/archive/gesten-hovedgaden-1952.jpg',
      thumb: 'story/archive/gesten-hovedgaden-1952.jpg',
      title: 'Hovedgaden i Gesten (postkort)',
      dateDisplay: '1950-1955',
      year: 1953,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Hovedgaden, Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Postkort fra Hovedgaden i Gesten i 1950-1955 - hovedgaden hvor Poul drev sin egen barbersalon, inden familien vendte tilbage til Kolding og åbnede kiosken i december 1955.',
      parsedText: {
        original: 'Hovedgaden i Gesten, postkort 1950-1955. (B1975, Gesten Sognearkiv)',
        translation: 'Postkort fra Hovedgaden i Gesten i begyndelsen af 1950’erne (Gesten Sognearkiv B1975), de år hvor Poul drev sin barbersalon på hovedgaden.'
      },
      archiveUrl: 'https://arkiv.dk/vis/7213101',
      citation: '1950-1955 · Gesten Sognearkiv (B1975)'
    },
    {
      id: 'archive_gesten_hovedgaden_frisor',
      src: 'story/archive/gesten-hovedgaden-frisor-1950s.jpg',
      thumb: 'story/archive/gesten-hovedgaden-frisor-1950s.jpg',
      title: 'Købmand og frisør på Hovedgaden i Gesten',
      dateDisplay: '1950-1960',
      year: 1954,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Hovedgaden, Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Hovedgaden ved hjørnet af Andstvej og Stilundvej i Gesten (1950-1960), som Gesten Sognearkiv beskriver som købmandsforretning og herre- og damefrisør på Hovedgaden.',
      parsedText: {
        original: 'Hovedgaden i krydset Andstvej, Stilundvej, 1950-1960: Lægeboligen på Stilundvej, Manufakturforretning på Andstvej, Købmandsforretning og Herre- og Damefrisør på Hovedgaden. (B25, Gesten Sognearkiv)',
        translation: 'Gadebillede fra Hovedgaden i Gesten (1950-1960, Gesten Sognearkiv B25), der viser købmandsskiltet og herre- og damefrisøren på hovedgaden.'
      },
      highlights: [
        { label: 'Købmandsskilt og frisørsalon på Hovedgaden', x: 52, y: 40, w: 30, h: 25 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/5423854',
      citation: '1950-1960 · Gesten Sognearkiv (B25)'
    },
    {
      id: 'archive_kolding_sygehus_1956',
      src: 'story/archive/kolding-sygehus-1956.jpg',
      thumb: 'story/archive/kolding-sygehus-1956.jpg',
      title: 'Kolding gamle Sygehus i Sct. Jørgens Gade',
      dateDisplay: '5. maj 1956',
      year: 1956,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Sct. Jørgens Gade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Pressefoto fra Kolding Folkeblad af Koldings gamle sygehus i Sct. Jørgens Gade, taget den 5. maj 1956 - fem måneder efter at Poul og Karen åbnede kælderkiosken længere nede ad gaden.',
      parsedText: {
        original: 'Kolding gamle Sygehus, Sct. Jørgensgade, 5. maj 1956. Fotograf: Kolding Folkeblad. (B34310, Kolding Stadsarkiv)',
        translation: 'Pressefoto fra Kolding Folkeblad (5. maj 1956, Kolding Stadsarkiv B34310) af Koldings gamle sygehus for enden af Sct. Jørgens Gade - en fast strøm af personale, patienter og pårørende kom forbi Poul og Karens hjørnekiosk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2202095',
      citation: '5. maj 1956 · Kolding Folkeblad · Kolding Stadsarkiv (B34310)'
    },
    {
      id: 'archive_kolding_aagade_3',
      src: 'story/archive/kolding-aagade-3.jpg',
      thumb: 'story/archive/kolding-aagade-3.jpg',
      title: 'Ågade 3 - Karens barndomshjem',
      dateDisplay: '1960-1965',
      year: 1962,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Ågade 3, Kolding',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['karen_horlyk', 'laurids_horlyk_1880', 'jensine_marie_jensen', 'augusta_horlyk', 'erna_horlyk', 'bent_horlyk', 'poul_larsen'],
      summary: 'Fotografi af Ågade 3 i Kolding (1960-1965) med Solgården i baggrunden. Her blev Karen født den 12. maj 1919, faster Augusta havde butik i stueetagen, seks Hørlyk-børn voksede op på 2. sal, og lillebror Bent fangede Poul og Karen i at kysse under trappen.',
      parsedText: {
        original: 'Kolding. Ågade 3. I baggrunden ses Solgården, 1960-1965. (B2496, Kolding Stadsarkiv)',
        translation: 'Ågade 3 i Kolding fotograferet i 1960-1965 (Kolding Stadsarkiv B2496) - familien Hørlyks hjem gennem mange år (til højre), hvor Karen Marie Hørlyk voksede op, og hvor historien om Poul og Karen under trappen fandt sted.'
      },
      highlights: [
        { label: 'Ågade 3 - Familien Hørlyks hjem (1919-1940’erne)', x: 64, y: 3, w: 35, h: 72 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/2449724',
      citation: '1960-1965 · Kolding Stadsarkiv (B2496)'
    },
    {
      id: 'archive_gesten_otto_soes_1965',
      src: 'story/archive/gesten-otto-soes-1965.jpg',
      thumb: 'story/archive/gesten-otto-soes-1965.jpg',
      title: 'Købmand Otto Søes i Gesten',
      dateDisplay: '1965',
      year: 1965,
      kind: 'photo',
      kindLabel: 'Portræt',
      parish: 'Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Portræt af købmand Otto Søes (1910-2000) i 1965 ved hans valg som formand for kolonialengrosfirmaet A/S T. C. Oehlenschlæger. Poul og Karen boede ovenpå over hans butik i Gesten og forblev nære venner med familien Søes hele livet.',
      parsedText: {
        original: 'Købmand Otto Søes, Gesten, 1965 - valgt til formand for kolonial engros firmaet A/S T. C. Oehlenschlæger, Grindsted. Otto Søes har i mange år drevet købmandsbutik i Gesten. (B64, Gesten Sognearkiv)',
        translation: 'Portræt af købmand Otto Søes i Gesten (1910-2000), fotograferet i 1965 (Gesten Sognearkiv B64). Over hans families købmandsbutik havde Poul og Karen lejlighed på 1. sal, og her fik Karen kælenavnet »Lasse«.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5641474',
      citation: '1965 · Gesten Sognearkiv (B64)'
    },
    {
      id: 'archive_kolding_vesterbrogade_1972',
      src: 'story/archive/kolding-vesterbrogade-1972.jpg',
      thumb: 'story/archive/kolding-vesterbrogade-1972.jpg',
      title: 'Krydset Vesterbrogade / Sct. Jørgens Gade',
      dateDisplay: 'juni 1972',
      year: 1972,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Vesterbrogade og Sct. Jørgens Gade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Parkeringspladsen og bagmurene lige ved krydset Vesterbrogade og Sct. Jørgens Gade i juni 1972, fotograferet af Arnold Hansen.',
      parsedText: {
        original: 'Vesterbrogade. Parkeringspladsen ved krydset mellem Vesterbrogade og Sct. Jørgensgade, set mod sydøst, juni 1972. Fotograf: Arnold Hansen, Kolding. (B3655, Kolding Stadsarkiv)',
        translation: 'Udsigt mod sydøst ved krydset Vesterbrogade og Sct. Jørgens Gade i juni 1972 (Arnold Hansen, Kolding Stadsarkiv B3655), lige ved siden af Poul og Karens kiosk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438718',
      citation: 'juni 1972 · Arnold Hansen · Kolding Stadsarkiv (B3655)'
    },
    {
      id: 'archive_kolding_sct_jorgens_baggaard',
      src: 'story/archive/kolding-sct-jorgens-baggaard-1972.jpg',
      thumb: 'story/archive/kolding-sct-jorgens-baggaard-1972.jpg',
      title: 'Baggårde i Sct. Jørgens Gade',
      dateDisplay: '1972',
      year: 1972,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Sct. Jørgens Gade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Bagfacader og gårdrum langs Sct. Jørgens Gade fotograferet i 1972 af Kolding Teknisk Forvaltning - et indblik i den lille solrige baggård bag nr. 33, hvor Poul, Karen og børnebørnene holdt pauser.',
      parsedText: {
        original: 'Kolding, Baggårde/facader i Sct. Jørgens Gade, 1972. Fotograf: Teknisk Forvaltning (boligkommissionens saneringsbilleder). (B3207, Kolding Stadsarkiv)',
        translation: 'Gårdrum og bagfacader langs Sct. Jørgens Gade i 1972 (Kolding Stadsarkiv B3207), som viser de tætte baggårde i karréen bag Poul og Karens kiosk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2206920',
      citation: '1972 · Teknisk Forvaltning · Kolding Stadsarkiv (B3207)'
    },
    {
      id: 'archive_kolding_fotex_1977',
      src: 'story/archive/kolding-fotex-1977.jpg',
      thumb: 'story/archive/kolding-fotex-1977.jpg',
      title: 'Føtex i Helligkorsgade ved juletid',
      dateDisplay: 'dec. 1977',
      year: 1977,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Helligkorsgade 6, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['karen_horlyk', 'poul_larsen'],
      summary: 'Handlende uden for Føtex i Helligkorsgade i julen 1977 - heriblandt en kvinde med den velkendte hvide Føtex-pose! Føtex åbnede i 1965 i S. W. Bruuns tidligere tobaksfabrik og lokkede med billigere kaffe, men Karen nægtede at gå forbi købmand Sørensen med en Føtex-pose.',
      parsedText: {
        original: 'Helligkorsgade, Kolding. ”Føtex” ved juletid, julen 1977. (B15592, Kolding Stadsarkiv). Åbnet i 1965 i S. W. Bruuns Tobaksfabrikkers tidligere bygninger.',
        translation: 'Julehandlende uden for Føtex i Helligkorsgade 6 i december 1977 (Kolding Stadsarkiv B15592). Føtex åbnede i 1965 i den tidligere Bruuns Tobaksfabrik og gav anledning til Karens berømte regel i familiebogen: man gik aldrig gennem Sct. Jørgens Gade med en Føtex-pose forbi købmand Sørensen.'
      },
      highlights: [
        { label: 'Føtex’ facade i Helligkorsgade (åbnet 1965)', x: 28, y: 12, w: 30, h: 24 },
        { label: 'Kunde på vej ud med den hvide Føtex-pose', x: 62, y: 47, w: 14, h: 36 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/2214872',
      citation: 'dec. 1977 · Kolding Stadsarkiv (B15592)'
    },
    {
      id: 'archive_kolding_fotex_kasse_1978',
      src: 'story/archive/kolding-fotex-kasse-1978.jpg',
      thumb: 'story/archive/kolding-fotex-kasse-1978.jpg',
      title: 'Kasselinjen inde i Føtex, Helligkorsgade',
      dateDisplay: '1978',
      year: 1978,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Helligkorsgade 6, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['karen_horlyk', 'poul_larsen'],
      summary: 'Selvbetjeningskasse inde i Føtex i Helligkorsgade i 1978 - et billede på supermarkedernes indtog, som udfordrede de lokale købmænd og kiosker i det centrale Kolding.',
      parsedText: {
        original: 'Føtex, Helligkorsgade, 1978. Billedet viser en af kasserne. (B31257, Kolding Stadsarkiv)',
        translation: 'Kasselinje inde i Føtex på Helligkorsgade i 1978 (Kolding Stadsarkiv B31257), som viser det nye selvbetjenings-supermarked, der forandrede indkøbslivet i Kolding efter 1965.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2218822',
      citation: '1978 · Kolding Stadsarkiv (B31257)'
    },

    // Wave 2 - Kolding life, milk wagon, barbershop, Gesten aerial & every ancestral parish
    {
      id: 'archive_sstarup_kirke',
      src: 'story/archive/sstarup-kirke-haderslev.jpg',
      thumb: 'story/archive/sstarup-kirke-haderslev.jpg',
      title: 'Sønder Starup Kirke ved Haderslev Fjord',
      dateDisplay: '1910-1915',
      year: 1709,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Sønder Starup Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['dorothea_jorgensdatter', 'niels_sorensen_lunding', 'lucia_maria_scholer', 'soren_nielsen_ravn', 'nis_nissen_brorsbol'],
      summary: 'Postkort poststemplet 1915 (»Westerriis mit Starup Kirche«) af Sønder Starups hvide middelalderkirke ved Haderslev Fjord - hvor fem arkiverede kirkebogsblade følger Dorothea Jørgensdatter (1707-1758), Lucia Maria Schølers dåb 1714, Søren Nielsen Ravns dåb 1715 og Nis Nissens rødder i Brorsbøl.',
      parsedText: {
        original: 'Starup Kirke ved Haderslev fjord, 1910-1915 (poststempel 1915): ”Westerriis mit Starup Kirche”. Forlag L. Johannsen, Haderslev. (B32887, Historie Haderslev)',
        translation: 'Postkort fra 1915 over Haderslev Fjord mod Sønder Starup Kirke (Historie Haderslev B32887) - sognekirken for forfædrene fra Lunding, Vandling og Brorsbøl.'
      },
      highlights: [
        { label: 'Sønder Starup Kirke ved bredden af Haderslev Fjord', x: 62, y: 12, w: 18, h: 19 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/4388493',
      citation: '1910-1915 · Historie Haderslev (B32887)'
    },
    {
      id: 'archive_osby_kirke',
      src: 'story/archive/osby-kirke-1912.jpg',
      thumb: 'story/archive/osby-kirke-1912.jpg',
      title: 'Øsby Kirke og præstegård',
      dateDisplay: '1910-1914',
      year: 1720,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Øsby Sogn, Haderslev Amt',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['hans_nissen_fallesen', 'lauritz_hansen_fallsen', 'birthe_lauritzdatter', 'kirsten_laudsdatter'],
      summary: 'Postkort fra 1914 af Øsby Kirke og præstegården (foto: Wilhelm Schützsack) - kirken for den 90-årige gårdmand Hans Nissen Fallesen (død 1771) og hans søn sandemand Lauritz Hansen Fallsen i Råd (1720-1806).',
      parsedText: {
        original: 'Øsby kirke (Øsby Kirkevej 11) og Øsby præstegård (Øsby Nedergade 20), postkort dateret 1914. Fotograf: Wilhelm Schützsack. (B9559, Historie Haderslev)',
        translation: 'Postkort fra 1914 af Øsby Kirke og præstegård (Wilhelm Schützsack, Historie Haderslev B9559), sognekirken for Fallesen-slægten i Råd.'
      },
      archiveUrl: 'https://arkiv.dk/vis/1026225',
      citation: '1910-1914 · Wilhelm Schützsack · Historie Haderslev (B9559)'
    },
    {
      id: 'archive_snissum_kirke',
      src: 'story/archive/snissum-kirke.jpg',
      thumb: 'story/archive/snissum-kirke.jpg',
      title: 'Sønder Nissum Kirke og den vestjyske kyst',
      dateDisplay: 'Sønder Nissum',
      year: 1714,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Sønder Nissum Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['maren_christensdatter_pilgaard', 'christen_christensen_pilgaard', 'marie_kirstine_pedersen'],
      summary: 'Postkort med Sønder Nissum Kirke ved klitterne i Husby, Fjand og Thorsminde - Vesterhavssognet for Pilgård (1690-1714) og Marie Kirstine Pedersens fødested Nørreklit i 1856.',
      parsedText: {
        original: 'Parti fra Husby, Sdr. Nissum kirke, Fjand og Thorsminde. (B2319, Ulfborg-Vemb Lokalhistoriske Arkiv)',
        translation: 'Kystpostkort med Sønder Nissum Kirke og de nærliggende klitbebyggelser ved Vesterhavet (Ulfborg-Vemb Lokalarkiv B2319).'
      },
      archiveUrl: 'https://arkiv.dk/vis/2625610',
      citation: 'Ulfborg-Vemb Lokalhistoriske Arkiv (B2319)'
    },
    {
      id: 'archive_ulfborg_kirke',
      src: 'story/archive/ulfborg-kirke-1905.jpg',
      thumb: 'story/archive/ulfborg-kirke-1905.jpg',
      title: 'Ulfborg Kirke i Vestjylland',
      dateDisplay: '1900-1910',
      year: 1750,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Ulfborg Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['mette_kirstine_andersdatter', 'henrich_poulsen_ulfkaer', 'lorentz_peter_pedersen', 'mariane_ulfkjaer'],
      summary: 'Ulfborg Kirke omkring 1900-1910 - sognet for Ulfkjær (dåben med tre generationer i 1750) og stedet, hvor tømrer Lorentz Peter Pedersen fra grænselandet slog sig ned (»3. Lorenz Peter i Ulborg«).',
      parsedText: {
        original: 'Ulfborg Kirke, 6990 Ulfborg, ca. 1900-1910. (B3094, Ulfborg-Vemb Lokalhistoriske Arkiv)',
        translation: 'Fotografi fra begyndelsen af 1900-tallet af Ulfborg Kirke (Ulfborg-Vemb Lokalarkiv B3094), sognekirken for Ulfkjær- og Pedersen-linjerne.'
      },
      archiveUrl: 'https://arkiv.dk/vis/4773122',
      citation: '1900-1910 · Ulfborg-Vemb Lokalhistoriske Arkiv (B3094)'
    },
    {
      id: 'archive_hejls_kirke',
      src: 'story/archive/hejls-kirke-1903.jpg',
      thumb: 'story/archive/hejls-kirke-1903.jpg',
      title: 'Hejls Kirke',
      dateDisplay: '1900-1906',
      year: 1759,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Hejls Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['catharina_hartvig_1759', 'claus_hartvig', 'mette_hansdatter_hejls'],
      summary: 'Hejls Kirke syd for Kolding - sognet hvor husmand Claus Hansen Hartvig begravede sin ældste søn Jochum og fik datteren Catharina døbt på modstående kirkebogsblade i 1759.',
      parsedText: {
        original: 'Hejls Kirke, Kolding Stadsarkiv (B42710).',
        translation: 'Arkivfoto af Hejls Kirke (Kolding Stadsarkiv B42710), fødesogn for Catharina Clausdatter Hartvig i 1759.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2214848',
      citation: 'Kolding Stadsarkiv (B42710)'
    },
    {
      id: 'archive_dalby_kirke',
      src: 'story/archive/dalby-kirke-1950.jpg',
      thumb: 'story/archive/dalby-kirke-1950.jpg',
      title: 'Dalby Kirke syd for Kolding',
      dateDisplay: 'ca. 1950',
      year: 1811,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Dalby Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['peder_lauritzen_skionnemand', 'lauritz_jensen_skionnemand', 'mette_hansdatter_hartwig'],
      summary: 'Dalby Kirke lige syd for Kolding - hvor Lauritz Jensen Skjønnemand giftede sig med Mette Hansdatter Hartwig i 1802 og fik sønnen Peder døbt i 1811 under det understregede slægtsnavn.',
      parsedText: {
        original: 'Dalby Kirke, ca. 1950. (B13226, Kolding Stadsarkiv)',
        translation: 'Dalby Kirke ved Tved syd for Kolding (ca. 1950, Kolding Stadsarkiv B13226), slægtssogn for Schjønnemann-linjen.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2438024',
      citation: 'ca. 1950 · Kolding Stadsarkiv (B13226)'
    },
    {
      id: 'archive_dalby_tvedgaard',
      src: 'story/archive/dalby-tvedgaard-1947.jpg',
      thumb: 'story/archive/dalby-tvedgaard-1947.jpg',
      title: 'Tvedgård i Tved, Dalby Sogn',
      dateDisplay: '1947',
      year: 1802,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Tved, Dalby Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['lauritz_jensen_skionnemand', 'mette_hansdatter_hartwig', 'peder_lauritzen_skionnemand'],
      summary: 'Fotografi fra 1947 fra Det Kgl. Bibliotek af Tvedgård i Tved, Dalby Sogn - landsbyen hvor sognefoged Hans Hansen og gårdmand Lauritz Jensen Skjønnemand boede.',
      parsedText: {
        original: 'Kolding, Tvedgaard, Tved, Dalby sogn matr. nr. 3a i Tved, 1947. Billedet er fra Det Kgl. Bibliotek. (B50555, Kolding Stadsarkiv)',
        translation: 'Tvedgård i landsbyen Tved, Dalby Sogn, 1947 (Kolding Stadsarkiv / Det Kgl. Bibliotek B50555) - hjemby for de tidlige Schjønnemann-gårdmænd.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2205169',
      citation: '1947 · Det Kgl. Bibliotek / Kolding Stadsarkiv (B50555)'
    },
    {
      id: 'archive_burkal_kirke',
      src: 'story/archive/burkal-kirke-1900.jpg',
      thumb: 'story/archive/burkal-kirke-1900.jpg',
      title: 'Burkal Kirke ved sydgrænsen',
      dateDisplay: 'ca. 1900',
      year: 1868,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Burkal Sogn, Tønder Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['anna_catharina_klingenberg', 'lorentz_peter_pedersen'],
      summary: 'To billeder af Burkal Kirke før krobranden i 1906 - grænsesognet med Jyndevad, hvor Anna Catharina Klingenbergs dødsindførsel fra 1868 nævnte den overlevende søn »3. Lorenz Peter i Ulborg«.',
      parsedText: {
        original: 'Burkal Kirke, Burkal Kirkevej 2, omkring 1900 (før kroen brændte i 1906): set sydfra og nordfra. (B8, Burkal Sogns Lokalarkiv)',
        translation: 'Billeder fra omkring 1900 af Burkal Kirke i Tønder Amt (Burkal Lokalarkiv B8), hjemsogn for Lorentz Peter Pedersen og hans mor Anna Catharina Klingenberg.'
      },
      archiveUrl: 'https://arkiv.dk/vis/6405940',
      citation: 'ca. 1900 · Burkal Sogns Lokalarkiv (B8)'
    },
    {
      id: 'archive_fjaltring_kirke',
      src: 'story/archive/fjaltring-kirke-1940.jpg',
      thumb: 'story/archive/fjaltring-kirke-1940.jpg',
      title: 'Fjaltring Kirke ved Vesterhavet',
      dateDisplay: '1930-1960',
      year: 1885,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Fjaltring Sogn, Ringkøbing Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['christen_guldberg_jensen', 'marie_kirstine_pedersen'],
      summary: 'Fjaltring Kirke nær klinterne ved Bovbjerg - hvor murer Christen Guldberg Jensen og Marie Kirstine Pedersen blev viet den 30. oktober 1885.',
      parsedText: {
        original: 'Fjaltring kirke, 1930-1960. (B377, Fjaltring-Trans Lokalarkiv)',
        translation: 'Kystkirken i Fjaltring i Vestjylland (Fjaltring-Trans Lokalarkiv B377), hvor Christen Guldberg Jensen blev viet til Marie Kirstine Pedersen i 1885.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2511053',
      citation: '1930-1960 · Fjaltring-Trans Lokalarkiv (B377)'
    },
    {
      id: 'archive_egtved_kirke',
      src: 'story/archive/egtved-kirke-1920.jpg',
      thumb: 'story/archive/egtved-kirke-1920.jpg',
      title: 'Egtved Kirke og den gamle præstegård',
      dateDisplay: 'ca. 1920',
      year: 1890,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Egtved Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['anna_johanne_schjonnemann', 'maren_jensen_1864', 'johanne_jensdatter_1829', 'jens_pedersen_1826'],
      summary: 'Egtved Kirke og den gamle præstegård (nedrevet 1929) omkring 1920 - hvor Maren Jensen (1864) og Anna Johanne Schjønnemann (1890) blev døbt, og hvor Johanne (»Hanne«) Jensdatter blev begravet den 13. juni 1901.',
      parsedText: {
        original: 'Egtved Kirke set fra syd og Egtved Præstegård set fra haven (nedrevet 1929), ca. 1920. (B142, Egtved Lokalhistoriske Arkiv)',
        translation: 'Egtved Kirke og den nu nedrevne præstegård fra 1800-tallet omkring 1920 (Egtved Lokalarkiv B142) - sognekirken for Schjønnemann- og Stagelund-forfædrene.'
      },
      archiveUrl: 'https://arkiv.dk/vis/4948411',
      citation: 'ca. 1920 · Egtved Lokalhistoriske Arkiv (B142)'
    },
    {
      id: 'archive_horlyk_domaenegaard_1899',
      src: 'story/archive/horlyk-domaenegaard-1899.jpg',
      thumb: 'story/archive/horlyk-domaenegaard-1899.jpg',
      title: 'Domænegården Hørlyk (postkort 1899)',
      dateDisplay: '18. mar. 1899',
      year: 1899,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Hørlyk / Skrydstrup ved Hammelev',
      branch: 'horlyk',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'laurits_horlyk_1853', 'cathrine_marie_christensdatter'],
      summary: 'Postkort med fire motiver fra den preussiske tid, poststemplet 18. marts 1899 med teksten »Königl. Domäne Horlyk b. Woyens« (foto: Andreas Andersen Juul) - den historiske gård ved Hammelev og Vojens, som gav Hørlyk-slægten sit navn.',
      parsedText: {
        original: 'Skrydstrup, Hørlyk: Postkort med motiver fra domænegården Hørlyk ved Skrydstrup (”Königl. Domäne Horlyk b. Woyens”). Poststemplet 18. marts 1899. Fotograf: Andreas Andersen Juul. (B78345, Museum Sønderjyllands Mediearkiv)',
        translation: 'Postkort med fire motiver fra den kongelige domænegård Hørlyk ved Vojens og Hammelev, poststemplet 18. marts 1899 (Andreas Andersen Juul, Museum Sønderjylland B78345), som viser det sted, Hørlyk-slægten har sit navn fra i den preussiske tid.'
      },
      highlights: [
        { label: 'Titelbånd fra 1899 - »Königl. Domäne Horlyk b. Woyens.«', x: 10, y: 47, w: 46, h: 7 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/5556432',
      citation: '18. mar. 1899 · Andreas Andersen Juul · Museum Sønderjylland (B78345)'
    },
    {
      id: 'archive_ladby_gade_1930',
      src: 'story/archive/ladby-gade-1930.jpg',
      thumb: 'story/archive/ladby-gade-1930.jpg',
      title: 'Landevejen gennem Ladby på Fyn',
      dateDisplay: 'ca. 1930',
      year: 1895,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Ladby, Kølstrup Sogn, Odense Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['lars_povelsen_1807', 'kirstine_hansdatter_1808', 'mette_cathrine_larsen', 'paul_larsen_1866'],
      summary: 'Landevejen gennem Ladby på Fyn (Kerteminde-Odense) ca. 1925-1935 - landsbyen hvor skrædder Lars Povlsen levede i 86 år (1808-1895), og hvor barnebarnet Poul Larsen blev født i 1866.',
      parsedText: {
        original: 'Gadeparti fra Ladby (Landevejen Kerteminde-Odense), ca. 1925-1935. (B266, Kølstrup Sogns Lokalhistoriske Arkiv)',
        translation: 'Gadeparti i Ladby, Kølstrup Sogn på Fyn, ca. 1930 (Kølstrup Lokalarkiv B266) - fædrenes hjemby for Larsen-linjen.'
      },
      archiveUrl: 'https://arkiv.dk/vis/856866',
      citation: 'ca. 1930 · Kølstrup Sogns Lokalhistoriske Arkiv (B266)'
    },
    {
      id: 'archive_ose_kirke_1900',
      src: 'story/archive/ose-kirke-1900.jpg',
      thumb: 'story/archive/ose-kirke-1900.jpg',
      title: 'Øse Kirke, den gamle skole og kroen',
      dateDisplay: '1890-1910',
      year: 1914,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Øse Sogn, Ribe Amt',
      branch: 'jensen',
      grade: 'A',
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'christen_guldberg_jensen', 'marie_kirstine_pedersen'],
      summary: 'Øse Kirke med den gamle sogneskole og Øse Kro til højre, fotograferet 1890-1910 - lige før murer Christen Guldberg Jensens familie slog sig ned i Øse (folketællingen 1911) og Jensine Marie blev viet til Laurids Hørlyk i denne kirke den 8. maj 1914.',
      parsedText: {
        original: 'Øse kirke og den gamle skole, 1890-1910. Degnen drev ved siden af lærergerningen landbrug. Til højre ses Øse kro med kørestald. (B3215, Øse Sognearkiv)',
        translation: 'Øse Kirke, skolen og kroen omkring 1900 (Øse Sognearkiv B3215) - hvor Laurids Hørlyk fra Kolding blev viet til Jensine Marie Jensen den 8. maj 1914.'
      },
      archiveUrl: 'https://arkiv.dk/vis/7143014',
      citation: '1890-1910 · Øse Sognearkiv (B3215)'
    },
    {
      id: 'archive_vonsild_sydbaner_1911',
      src: 'story/archive/vonsild-sydbaner-1911.jpg',
      thumb: 'story/archive/vonsild-sydbaner-1911.jpg',
      title: 'Åbningen af Kolding Sydbaner på Vonsild Station',
      dateDisplay: '1911-1912',
      year: 1912,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Vonsild Sogn, Vejle Amt',
      branch: 'schjonnemann',
      grade: 'A',
      peopleIds: ['anna_johanne_schjonnemann', 'poul_larsen', 'laurids_horlyk_1880'],
      summary: 'Kransesmykkede damplokomotiver KS 3 og KS 4 ved åbningen af Kolding Sydbaner på Vonsild Station i 1911-1912 - netop den jernbane, som løb lige forbi Ågade 3 i Kolding, og landsbyen hvor Pouls fadder i 1917, købmand Kristian Schønnemann, boede.',
      parsedText: {
        original: 'Vonsild St. Banens Aabning, 1911-1912: Damplokomotiverne KS 3 og KS 4 i forspand ved åbningen af Kolding Sydbaners linie mod Vamdrup. Fotograf: Købmand Rasmussen, Vonsild. (B83005, Kolding Stadsarkiv)',
        translation: 'To damplokomotiver i forspand ved åbningen af Kolding Sydbaner på Vonsild Station i 1911-1912 (Kolding Stadsarkiv B83005). Banen forbandt Vonsild (hvor morbroderen og fadderen Kristian Schønnemann boede) direkte med Ågade i Kolding.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2207691',
      citation: '1911-1912 · Købmand Rasmussen · Kolding Stadsarkiv (B83005)'
    },
    {
      id: 'archive_bramdrup_kirke_1914',
      src: 'story/archive/bramdrup-kirke-1914.jpg',
      thumb: 'story/archive/bramdrup-kirke-1914.jpg',
      title: 'Bramdrup Kirke (ude og inde)',
      dateDisplay: '1914',
      year: 1916,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Nørre Bramdrup Sogn, Vejle Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'anna_johanne_schjonnemann', 'poul_larsen'],
      summary: 'Postkort fra 1914 af Nørre Bramdrup Kirke både udefra og indefra (foto: Øyvind Hede) - blot to år før Carl Gustav Larsen og Anna Johanne Schjønnemann gik op ad kirkegulvet her den 2. november 1916.',
      parsedText: {
        original: 'Nørre Bramdrup sogn. Postkort af Bramdrup Kirke 1914 - kirken indefra og udefra med den gamle del af kirkegården. Fotograf: Øyvind Hede, Bramdrupdam. (B36180, Kolding Stadsarkiv)',
        translation: 'Postkort med to motiver af Bramdrup Kirke fra 1914 (Øyvind Hede, Kolding Stadsarkiv B36180), hvor kusk Carl Gustav Larsen og Anna Johanne Schjønnemann blev viet den 2. november 1916, mens de begge tjente på Hvidsminde.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2202922',
      citation: '1914 · Øyvind Hede · Kolding Stadsarkiv (B36180)'
    },
    {
      id: 'archive_bramdrup_hvidsminde',
      src: 'story/archive/bramdrup-hvidsminde.jpg',
      thumb: 'story/archive/bramdrup-hvidsminde.jpg',
      title: 'Herregården Hvidsminde i Bramdrup',
      dateDisplay: 'Bramdrupskovvej 20',
      year: 1916,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Nørre Bramdrup, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'anna_johanne_schjonnemann'],
      summary: 'Den klassicistiske hovedgård Hvidsminde (Bramdrupskovvej 20, opført 1804-05, tilskrevet arkitekt C. F. Hansen) - gården hvor både Carl Gustav Larsen og Anna Johanne Schjønnemann arbejdede, da de blev gift i Bramdrup den 2. november 1916.',
      parsedText: {
        original: 'Hviidsminde, Bramdrupskovvej 20, Kolding (1992, fotograf Åge Lund Jensen). Hvidsminde er opført i 1804-1805 og er formentlig tegnet af C. F. Hansen. (B51049, Kolding Stadsarkiv)',
        translation: 'Gården Hvidsminde på Bramdrupskovvej 20 i Nørre Bramdrup (Kolding Stadsarkiv B51049), hvor Carl Gustav Larsen og Anna Johanne Schjønnemann var ansat ved deres vielse i 1916.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2221910',
      citation: 'Bramdrupskovvej 20 · Åge Lund Jensen · Kolding Stadsarkiv (B51049)'
    },
    {
      id: 'archive_kolding_sct_nicolai_1915',
      src: 'story/archive/kolding-sct-nicolai-1915.jpg',
      thumb: 'story/archive/kolding-sct-nicolai-1915.jpg',
      title: 'Sct. Nicolai Kirke i Kolding',
      dateDisplay: '1915',
      year: 1917,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Kolding Skt. Nikolaj Sogn',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'erna_horlyk', 'aage_horlyk', 'laurits_larsen_1923'],
      summary: 'Sct. Nicolai Kirke i hjertet af Kolding i 1915 - kirken hvor Poul Andreas Larsen (1917), Karen Marie Hørlyk (1919), Erna (1914), Aage (1917) og Laurits (1923) alle blev døbt.',
      parsedText: {
        original: 'Kolding. Sct. Nicolai Kirke, 1915. (B17433, Kolding Stadsarkiv)',
        translation: 'Sct. Nicolai Kirke i Kolding fotograferet i 1915 (Kolding Stadsarkiv B17433) - dåbskirke for både Poul Larsen og Karen Hørlyk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2645899',
      citation: '1915 · Kolding Stadsarkiv (B17433)'
    },
    {
      id: 'archive_odis_kirke_1920',
      src: 'story/archive/odis-kirke-1920.jpg',
      thumb: 'story/archive/odis-kirke-1920.jpg',
      title: 'Ødis Kirke syd for Kolding',
      dateDisplay: 'ca. 1920',
      year: 1918,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Ødis Sogn, Vejle Amt',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['paul_larsen_1866', 'mathilde_gustavsdatter', 'carl_gustav_larsen'],
      summary: 'Ødis Kirke set sydfra omkring 1920 - sognet syd for Kolding, hvor farfar Poul Larsen og svenskfødte Mathilde drev landbrug, da de tog ind til Kolding for at stå faddere ved lille Pouls dåb i 1917.',
      parsedText: {
        original: 'Ødis Kirke set fra syd, ca. 1920. (B30688, Lokalhistorisk Arkiv i Vamdrup)',
        translation: 'Ødis Kirke omkring 1920 (Vamdrup Lokalarkiv B30688), hjemsogn for landmand Poul Larsen og Mathilde Gustavsdotter.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2479335',
      citation: 'ca. 1920 · Lokalhistorisk Arkiv i Vamdrup (B30688)'
    },
    {
      id: 'archive_kolding_akseltorv_1922',
      src: 'story/archive/kolding-akseltorv-1922.jpg',
      thumb: 'story/archive/kolding-akseltorv-1922.jpg',
      title: 'Akseltorv i Kolding',
      dateDisplay: 'ca. 1920-1925',
      year: 1922,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Akseltorv, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'laurids_horlyk_1880', 'poul_larsen', 'karen_horlyk'],
      summary: 'Livligt torveliv på Akseltorv i hjertet af Kolding omkring 1920-1925 - den voksende købstad, som samlede alle fire slægtsgrene fra Fyn, Sverige, Sønderjylland og Vesterhavet.',
      parsedText: {
        original: 'Kolding. Akseltorv, ca. 1920-1925. (B21284, Kolding Stadsarkiv)',
        translation: 'Akseltorv i det centrale Kolding omkring 1920 (Kolding Stadsarkiv B21284), mens Poul og Karen voksede op i byen.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2212030',
      citation: 'ca. 1920-1925 · Kolding Stadsarkiv (B21284)'
    },
    {
      id: 'archive_kolding_banegaard_1928',
      src: 'story/archive/kolding-banegaard-1928.jpg',
      thumb: 'story/archive/kolding-banegaard-1928.jpg',
      title: 'Kolding Banegård og Banegårdspladsen',
      dateDisplay: '1928',
      year: 1928,
      kind: 'photo',
      kindLabel: 'Postkort',
      parish: 'Banegårdspladsen, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'laurids_horlyk_1880', 'poul_larsen', 'karen_horlyk'],
      summary: 'Postkorttegning fra 1928 af Christian Tom Petersen med Kolding Banegård og Banegårdspladsen - indgangsporten for håndværkere, kuske og familier, der søgte til Kolding.',
      parsedText: {
        original: 'Kolding. Postkort med tegning af Kolding Banegård med Banegårdspladsen, datostemplet 1928. Tegning af Christian Tom Petersen. (B15210, Kolding Stadsarkiv)',
        translation: 'Tegnet postkort fra 1928 af Kolding Banegård ved Christian Tom Petersen (Kolding Stadsarkiv B15210).'
      },
      archiveUrl: 'https://arkiv.dk/vis/2208957',
      citation: '1928 · Christian Tom Petersen · Kolding Stadsarkiv (B15210)'
    },
    {
      id: 'archive_kolding_barbersalon_1935',
      src: 'story/archive/kolding-barbersalon-1935.jpg',
      thumb: 'story/archive/kolding-barbersalon-1935.jpg',
      title: 'En barbersalon i Kolding i 1930’erne',
      dateDisplay: 'ca. 1935',
      year: 1935,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Østergade 5, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Interiørbillede ca. 1935 fra Schønnebecks Eftf. Barber- og Frisørsalon i Østergade 5 i Kolding - lige rundt om hjørnet fra Munkegade, i den verden af spejle, barberstole og høje kakkelovne, hvor den unge barber Poul Larsen arbejdede, inden han åbnede sin egen salon i Gesten.',
      parsedText: {
        original: 'Kolding. Interiør fra Barber og frisør Salonen, Schønnebecks Eftf., Østergade 5, ca. 1935. (B978, Kolding Stadsarkiv)',
        translation: 'Interiør fra en barbersalon i Østergade 5 i Kolding i 1930’erne (Kolding Stadsarkiv B978), få skridt fra Munkegade hvor den unge barber Poul Larsen mødte Karen Marie Hørlyk.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2437318',
      citation: 'ca. 1935 · Kolding Stadsarkiv (B978)'
    },
    {
      id: 'archive_kolding_langelinie_1937',
      src: 'story/archive/kolding-langelinie-1937.jpg',
      thumb: 'story/archive/kolding-langelinie-1937.jpg',
      title: 'Husene på Langelinie i Kolding',
      dateDisplay: 'dec. 1937',
      year: 1937,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Langelinie og Borgergade, Kolding',
      branch: 'larsen',
      grade: 'A',
      peopleIds: ['carl_gustav_larsen', 'poul_larsen', 'anne_marie_fredslund', 'laurits_larsen_1923'],
      summary: 'Vinterbillede fra december 1937 af Langelinie og naboejendommene Borgergade 15-19 - netop det kvarter, hvor enkemanden Carl Gustav Larsen boede med 3-årige Poul i 1921, hvor halvbroderen Laurits blev født på Langelinie 12 i 1923, og få skridt fra Borgergade 10.',
      parsedText: {
        original: 'Kolding. Vesterhus, Borgergade 15-17-19, Katrinegade 2 - Husene på Langelinie, julen 1937. Fotograf: Knudsen & Jochumsen? (B15254, Kolding Stadsarkiv)',
        translation: 'Fotografi fra julen 1937 af husene på Langelinie og Borgergade i Kolding (Kolding Stadsarkiv B15254) - Carl Gustav Larsens kvarter fra 1921 og frem.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2214604',
      citation: 'dec. 1937 · Kolding Stadsarkiv (B15254)'
    },
    {
      id: 'archive_anna_horlyk_1943',
      src: 'story/archive/hammelev-anna-horlyk-1943.jpg',
      thumb: 'story/archive/hammelev-anna-horlyk-1943.jpg',
      title: 'Anna Hørlyk fra Hammelevs bryllup',
      dateDisplay: '3. okt. 1943',
      year: 1943,
      kind: 'photo',
      kindLabel: 'Portræt',
      parish: 'Hammelev, Haderslev Amt',
      branch: 'horlyk',
      grade: 'B',
      peopleIds: ['laurids_horlyk_1880', 'laurits_horlyk_1853'],
      summary: 'Bryllupsportræt af Anna Hørlyk fra Hammelev og Jens Christian Johansen Erbs den 3. oktober 1943 (Ellens Foto, Haderslev) - fra den gren af Hørlyk-slægten, som blev boende i hjemsognet Hammelev.',
      parsedText: {
        original: 'Brudeparret Anna Hørlyk, Hammelev og Jens Christian Johansen Erbs, 3. oktober 1943. Fotograf: Ellens Foto, Haderslev. (B20761, Lokalhistorisk Arkiv for Vojens-området)',
        translation: 'Bryllupsportræt fra 3. oktober 1943 af Anna Hørlyk i Hammelev (Vojens Lokalarkiv B20761), fra Hørlyk-slægtens gren i Hammelev.'
      },
      archiveUrl: 'https://arkiv.dk/vis/5750741',
      citation: '3. okt. 1943 · Ellens Foto · Vojens Lokalarkiv (B20761)'
    },
    {
      id: 'archive_kolding_horfabrik_1955',
      src: 'story/archive/kolding-horfabrik-schonemann-1955.jpg',
      thumb: 'story/archive/kolding-horfabrik-schonemann-1955.jpg',
      title: 'Medarbejdere på Kolding Hørfabrik (med Schønnemann)',
      dateDisplay: 'ca. 1955',
      year: 1955,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Mosevej, Kolding',
      branch: 'schjonnemann',
      grade: 'B',
      peopleIds: ['anna_johanne_schjonnemann', 'andreas_peter_schonemann'],
      summary: 'Gruppebillede af medarbejdere på Kolding Hørfabrik på Mosevej ca. 1955, hvor en »Schønnemann« (nr. 10 fra venstre) er nævnt blandt arbejderne - fra den karakteristiske Schjønnemann-slægt i Kolding og Dalby.',
      parsedText: {
        original: 'Kolding Hørfabrik, Mosevej, ca. 1955. Personer fra venstre: Hans Jørgen Bergh, Erling Christensen, Svend Staub, Leo Nielsen, Niels Dam, Nis, Ukendt, F. Damberg, Jacobsen, Schønnemann, Påske, Birthe, Johannes Jensen, Johannes Nissen, Arne Jensen, Ole Hansen. (B6479, Kolding Stadsarkiv)',
        translation: 'Medarbejderfoto fra Kolding Hørfabrik på Mosevej ca. 1955 (Kolding Stadsarkiv B6479), hvor en Schønnemann er opført blandt de ansatte.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2645777',
      citation: 'ca. 1955 · Kolding Stadsarkiv (B6479)'
    },
    {
      id: 'archive_gesten_soes_aerial_1960',
      src: 'story/archive/gesten-soes-butik-1960.jpg',
      thumb: 'story/archive/gesten-soes-butik-1960.jpg',
      title: 'Luftfoto af Otto Søes’ Købmandsgård i Gesten',
      dateDisplay: 'ca. 1959-1965',
      year: 1959,
      kind: 'photo',
      kindLabel: 'Luftfoto',
      parish: 'Tværgade 19, Gesten',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Skarpt luftfoto af købmand Otto Søes’ store rødstensbygning Købmandsgården lige ved Gesten Station. Viser vinduerne på 1. sal lige over købmandsbutikken i stuen, hvor Poul, Karen, Lis og Jytte boede i årene i Gesten.',
      parsedText: {
        original: 'Otto Søes’ købmandsbutik (Købmandsgården, Tværgade 19) ved Gesten Station, ca. 1959-1970. (F137, Gesten Sognearkiv)',
        translation: 'Luftfoto af Otto Søes’ Købmandsgård og Gesten Station lige overfor (Gesten Sognearkiv F137). Den store murstensbygning i midten rummede købmandsbutikken i stuen og Poul og Karens lejlighed ovenpå på 1. sal.'
      },
      highlights: [
        { label: 'Købmandsgården (Tværgade 19) - Otto Søes’ butik i stuen og Poul og Karens lejlighed på 1. sal', x: 28, y: 50, w: 26, h: 21 },
        { label: 'Gesten Station lige på den anden side af pladsen', x: 52, y: 65, w: 36, h: 30 }
      ],
      archiveUrl: 'https://arkiv.dk/vis/7352582',
      citation: 'ca. 1959-1970 · Gesten Sognearkiv (F137)'
    },
    {
      id: 'archive_kolding_helligkorsgade_1960',
      src: 'story/archive/kolding-helligkorsgade-1960.jpg',
      thumb: 'story/archive/kolding-helligkorsgade-1960.jpg',
      title: 'Helligkorsgade ved juletid (før Føtex)',
      dateDisplay: 'dec. 1960',
      year: 1960,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Helligkorsgade, Kolding',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      summary: 'Julefoto fra Kolding Folkeblad af Helligkorsgade i december 1960 - fem år før Føtex åbnede på gaden og forandrede vilkårene for de små købmænd og kiosker i midtbyen.',
      parsedText: {
        original: 'Helligkorsgade, Kolding. Juleudsmykning 1960. Til højre Østergades udmunding. Fotograf: Kolding Folkeblad. (B15339, Kolding Stadsarkiv)',
        translation: 'Julebelysning i Helligkorsgade i december 1960 (Kolding Folkeblad, Kolding Stadsarkiv B15339), hovedstrøget i Kolding lige før Føtex kom til i 1965.'
      },
      archiveUrl: 'https://arkiv.dk/vis/2214862',
      citation: 'dec. 1960 · Kolding Folkeblad · Kolding Stadsarkiv (B15339)'
    },
    {
      id: 'archive_kolding_maelkemand_1968',
      src: 'story/archive/kolding-maelkemand-1968.jpg',
      thumb: 'story/archive/kolding-maelkemand-1968.jpg',
      title: 'Mælkemand med hestevogn i Kolding',
      dateDisplay: '1968',
      year: 1968,
      kind: 'photo',
      kindLabel: 'Arkivfoto',
      parish: 'Kolding (Dreyersvej / Borthigsgade)',
      branch: 'root',
      grade: 'A',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      summary: 'Mælkemand i Kolding med hestevogn fuld af mælkekasser i 1968 - et levende billede til Lenas erindring i familiebogen om at løbe ud fra Poul og Karens kiosk for at give mælkehestene et stykke gammelt franskbrød.',
      parsedText: {
        original: 'Kolding. Mælkemand med hestevogn, 1968 (Dreyersvej / Borthigsgade). (B35711, Kolding Stadsarkiv)',
        translation: 'En mælkemand i Kolding ved sin hestevogn i 1968 (Kolding Stadsarkiv B35711) - præcis som de daglige morgenleveringer uden for Sct. Jørgens Gade 33, som barnebarnet Lena husker.'
      },
      highlights: [
        { label: 'Mælkevognens hest - som fik gammelt franskbrød på morgenruten', x: 18, y: 17, w: 37, h: 68 },
        { label: 'Mælkekasser og mælkemand på morgenrute i Kolding', x: 48, y: 11, w: 35, h: 60 }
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
    if (kind === 'census') return 'Folketælling';
    if (kind === 'photo') return 'Familiefoto';
    return 'Kirkebog';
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
      const parish = curated.parish || (placeObj ? `${placeObj.name}, ${placeObj.region}` : 'Danmark');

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

    artifacts.sort((a, b) => (a.year ?? Infinity) - (b.year ?? Infinity) || a.title.localeCompare(b.title, 'da-DK'));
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
      title: 'Et adelsbrev i Aarhus',
      body: 'I slægtsbogen Slægten Ytzen fra 1955 fortæller P. K. Hofmannsen, at [[hinrich_jutsen_1400|Hinrich Jütsen (Jude)]] fik et adelsbrev i Aarhus den 12. april 1400. Kilderne har et hul på omtrent 110 år frem til slægtsleddet i 1520’erne. Forbindelsen er derfor usikker og har kildegrad D.',
      peopleIds: ['hinrich_jutsen_1400', 'hans_jutzen_1530'],
      artifactFile: null
    },
    {
      id: 'story_1598',
      year: 1598,
      yearDisplay: '1598',
      branch: 'horlyk',
      grade: 'C',
      title: 'Langmose i Halk Sogn',
      body: '[[knud_hansen_1580|Knud Hansen]] erhvervede Langmose i Halk Sogn ved Lillebælt og giftede sig med [[maren_fallesdatter|Maren Fallesdatter]] fra Årø. Tre generationer af selvejere i familien kom til at bo på gården.',
      peopleIds: ['knud_hansen_1580', 'maren_fallesdatter', 'hans_knudsen_1550'],
      artifactFile: null
    },
    {
      id: 'story_1661',
      year: 1661,
      yearDisplay: '1661',
      branch: 'horlyk',
      grade: 'A',
      title: 'Den ældste vielse i kirkebøgerne',
      paragraphs: [
        'Følger man [[kirsten_laudsdatter|Kirstens]] mødre tilbage, når man til Halk syd for Haderslev og til en af de ældste bevarede sider i sognets kirkebog. Her står [[simon_knudsen_ytzen|Simon Knudsen]] fra Langmose og [[ingeborg_hansdatter_boysen|Ingeborg Hansdatter]]. De blev trolovet den 13. december 1660 og viet den 19. februar 1661.',
        'Det er den ældste vielse i træet, som vi har set i en kirkebog. Simon og Ingeborg levede syv slægtled før Karen.'
      ],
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
      title: 'Frederik 3. stadfæster Langmoses rettigheder',
      body: 'Den 21. november 1663 stadfæstede Frederik 3. [[simon_knudsen_ytzen|Simon Knudsens]] gamle privilegier som frimand på Langmose, Halkvej 140. Over døren til den hvide hovedbygning står der stadig »LANGMOSE«.',
      peopleIds: ['simon_knudsen_ytzen'],
      artifactFile: 'story/archive/halk-langmose.jpg'
    },
    {
      id: 'story_1675',
      year: 1675,
      yearDisplay: '1675',
      branch: 'horlyk',
      grade: 'A',
      title: 'Simon Ytzens lysestager i Halk Kirke',
      body: 'I 1675 skænkede frimand [[simon_knudsen_ytzen|Simon Knudsen (Ytzen)]] et par alterstager i messing til Halk Kirke. På stagerne står »Simon Ytzen Langmos 1675«. De står stadig på kirkens alter, syv generationer efter Simon og helt frem til i dag.',
      peopleIds: ['simon_knudsen_ytzen', 'ingeborg_hansdatter_boysen'],
      artifactFile: 'story/archive/halk-kirke-interior-1925.jpg'
    },
    {
      id: 'story_1690',
      year: 1690,
      yearDisplay: '1690',
      branch: 'jensen',
      grade: 'B',
      title: 'En falmet dåbsindførsel fra Pilgård',
      body: 'Den 7. maj 1690 fik [[christen_christensen_pilgaard|Christen Christensen]] fra Pilgård en datter døbt i Sønder Nissum ved de vestjyske klitter. Barnets navn er falmet på siden. Ved [[maren_christensdatter_pilgaard|Marens]] vielse i august 1714 står der, at hun var Christens datter.',
      peopleIds: ['maren_christensdatter_pilgaard', 'christen_christensen_pilgaard'],
      artifactFile: 'scans/sondernissum_1684_p13.jpg'
    },
    {
      id: 'story_1709_starup',
      year: 1707,
      yearDisplay: '1707-1758',
      branch: 'horlyk',
      grade: 'A',
      title: 'Sønder Starup Kirke ved Haderslev Fjord',
      body: 'Sønder Starup Kirke ligger helt ud til Haderslev Fjord. Fem opslag i kirkebogen fortæller om [[dorothea_jorgensdatter|Dorothea Jørgensdatters]] liv i Lunding fra 1707 til 1758, [[lucia_maria_scholer|Lucia Maria Schølers]] dåb i Vandling i 1714 og Nis Nissens forældre i Brorsbøl.',
      peopleIds: ['dorothea_jorgensdatter', 'niels_sorensen_lunding', 'lucia_maria_scholer'],
      artifactFile: 'story/archive/sstarup-kirke-haderslev.jpg'
    },
    {
      id: 'story_1709',
      year: 1709,
      yearDisplay: '1707-1709',
      branch: 'horlyk',
      grade: 'A',
      title: 'Doeret står fadder i Lunding',
      body: '[[dorothea_jorgensdatter|Dorothea (Doret) Jørgensdatter]] blev gift med [[niels_sorensen_lunding|Niels Sørensen]] i Sønder Starup den 21. juni 1707. En »Doret Nilses« blev begravet i april 1708. På blad 15 står vores Doeret Nilses dog som gudmor i Lunding den 6. oktober 1709.',
      peopleIds: ['dorothea_jorgensdatter', 'niels_sorensen_lunding'],
      artifactFile: 'scans/sstarup_1709_p15.jpg'
    },
    {
      id: 'story_1714',
      year: 1714,
      yearDisplay: '1714',
      branch: 'horlyk',
      grade: 'A',
      title: 'Smedens datter i Vandling',
      body: 'I 1714 fik smeden [[friedrich_scholer|Friedrich (Johansen) Schøler]] og [[boel_nielsdatter_lunding|Boel Nielsdatter]] datteren [[lucia_maria_scholer|Lucia Maria]] døbt i Sønder Starup. To år senere fik de døbt sønnen Nicolaj. Da Nicolaj døde i Øsby i 1771, skrev præsten faderens fulde navn med Johansen.',
      peopleIds: ['lucia_maria_scholer', 'friedrich_scholer', 'boel_nielsdatter_lunding'],
      artifactFile: 'scans/sstarup_1714F_p20.jpg'
    },
    {
      id: 'story_1717',
      year: 1717,
      yearDisplay: '1716-1717',
      branch: 'horlyk',
      grade: 'A',
      title: 'Enke og gift igen i Lunding',
      body: '[[niels_sorensen_lunding|Niels Sørensen]] døde i februar 1716, otte måneder efter sønnen [[soren_nielsen_ravn|Søren Nielsen Ravns]] dåb. Den 29. juni 1717 giftede enken [[dorothea_jorgensdatter|Doret Nielses]] sig med Knud Pedersen. Hun boede i Lunding, til hun blev begravet i april 1758, 81 år gammel.',
      peopleIds: ['dorothea_jorgensdatter', 'niels_sorensen_lunding', 'soren_nielsen_ravn'],
      artifactFile: 'scans/sstarup_1717V_p25.jpg'
    },
    {
      id: 'story_1744',
      year: 1744,
      yearDisplay: '1744',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'Kongelig vielsesbevilling i Skartved',
      body: 'Den 6. august 1744 blev husmand [[andreas_jensen_sbjert|Anders Jensen]] gift med [[mette_jensdatter_sbjert|Mette Jensdatter]] i Sønder Bjert. De havde fået kongelig bevilling den 31. juli. Fire måneder senere, anden juledag, fik de sønnen [[jens_andreassen_1744|Jens Andreassen]] døbt.',
      peopleIds: ['andreas_jensen_sbjert', 'mette_jensdatter_sbjert', 'jens_andreassen_1744'],
      artifactFile: 'scans/sbjert_1699V_p56.jpg'
    },
    {
      id: 'story_1750',
      year: 1750,
      yearDisplay: '1750',
      branch: 'jensen',
      grade: 'A',
      title: 'Tre generationer på samme side i Ulfborg',
      body: 'Da [[mette_kirstine_andersdatter|Mette Kirstine Andersdatter]] blev døbt i Ulfkjær den 4. juli 1750, nævnte præsten både hendes morfar [[henrich_poulsen_ulfkaer|Henrich Poulsen]] og »Mormoderen« i samme indførsel.',
      peopleIds: ['mette_kirstine_andersdatter', 'henrich_poulsen_ulfkaer', 'kirsten_henriksdatter'],
      artifactFile: 'scans/ulfborg_1708F_p27.jpg'
    },
    {
      id: 'story_1759',
      year: 1759,
      yearDisplay: '1759',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'To navne for samme far i Hejls',
      body: 'På samme opslag i kirkebogen for Hejls skrev præsten først »[[claus_hartvig|Claus Hartvig]]« ved den ældste søn Jochums begravelse i marts 1759. Tre måneder senere skrev han »Claus Hansen og [[mette_hansdatter_hejls|Mette Clauses]]« ved datteren [[catharina_hartvig_1759|Catharinas]] dåb.',
      peopleIds: ['catharina_hartvig_1759', 'claus_hartvig', 'mette_hansdatter_hejls'],
      artifactFile: 'scans/hejls_1739_p23.jpg'
    },
    {
      id: 'story_1771',
      year: 1771,
      yearDisplay: '1771',
      branch: 'horlyk',
      grade: 'A',
      title: 'Halvfems år i Råd',
      body: 'Gårdmand og deputeret [[hans_nissen_fallesen|Hans Nissen Fallesen]] døde i Råd i Øsby Sogn den 19. oktober 1771, 90 år og en måned gammel. Sønnen [[lauritz_hansen_fallsen|Lauritz]] overtog gården og blev sandemand.',
      peopleIds: ['hans_nissen_fallesen', 'lauritz_hansen_fallsen'],
      artifactFile: 'scans/osby_1764D_p9.jpg'
    },
    {
      id: 'story_1807',
      year: 1807,
      yearDisplay: '1807',
      branch: 'horlyk',
      grade: 'A',
      title: 'Fire forældre nævnt ved en vielse i Hammelev',
      body: 'Den 15. august 1807 blev [[nis_nissen_brorsbol|Nis Nissen]] fra Brorsbøl viet til [[lucia_maria_ravn|Lucia Maria Ravn]] i Hammelev. Præsten skrev begge forældrepars fulde navne. Dermed kan vi følge Nis tilbage til Starup og Lucia Maria til sandemand Niels Ravns familie.',
      peopleIds: ['nis_nissen_brorsbol', 'lucia_maria_ravn', 'nis_jorgensen_brorsbol', 'trine_kirstine_pedersdatter'],
      artifactFile: 'scans/hammelev_1807V_nis.jpg'
    },
    {
      id: 'story_1808',
      year: 1808,
      yearDisplay: '1808',
      branch: 'larsen',
      grade: 'A',
      title: 'Hvilken Lars blev døbt i Kølstrup?',
      body: 'Den 20. november 1808 fik [[povel_hansen_1774|Povel Hansen]] og [[maria_larsdatter_1786|Maria Larsdatter]] fra Ladby sønnen [[lars_povelsen_1807|Lars]] døbt i Kølstrup på Fyn. Ved hans død i 1895 gentog præsten den nøjagtige fødselsdato. Sådan kan vi skelne ham fra en navnebror født i 1807.',
      peopleIds: ['lars_povelsen_1807', 'povel_hansen_1774', 'maria_larsdatter_1786'],
      artifactFile: 'scans/kolstrup_1808F_lars.jpg'
    },
    {
      id: 'story_1811',
      year: 1811,
      yearDisplay: '1811',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'Et navn med mange stavemåder',
      paragraphs: [
        'Pouls mor bar et navn, som præsterne aldrig blev enige om. Schjønnemann, Schønemann, Schönnemann og Skjønnemand er alle den samme familie. Det tidligste sted, vi selv har læst navnet, er i kirkebogen fra Dalby lige syd for Kolding. Her blev [[peder_lauritzen_skionnemand|Peder Lauritsen Skjønnemand]] døbt den 16. november 1811, med efternavnet understreget.',
        'Peders forældre var gårdmand [[lauritz_jensen_skionnemand|Lauritz Jensen]] og [[mette_hansdatter_hartwig|Mette Hansdatter]] i Tved. Hendes far var sognefoged. Lauritz’ egne forældre blev gift i 1772, og hans morforældre allerede i 1745. Men Peder blev ikke gårdmand. Han flyttede til Jordrup og levede som daglejer, og det samme gjorde hans søn [[niels_christian_schonemann|Niels Christian]].'
      ],
      photos: [
        { src: 'story/archive/dalby-kirke-1950.jpg', caption: 'Dalby Kirke syd for Kolding, hvor Lauritz og Mette blev viet i 1802 og Peder døbt i 1811. Kolding Stadsarkiv (B13226).' }
      ],
      peopleIds: ['peder_lauritzen_skionnemand', 'lauritz_jensen_skionnemand', 'mette_hansdatter_hartwig', 'niels_christian_schonemann'],
      artifactFile: 'scans/dalby_1762F_p45.jpg',
      thumb: 'story/daab-peder-1811.jpg'
    },
    {
      id: 'story_1816',
      year: 1816,
      yearDisplay: '1816',
      branch: 'horlyk',
      grade: 'A',
      title: 'To dødsfald i Hammelev med fem måneders mellemrum',
      paragraphs: [
        'Hørlyk-slægten havde været bønder i Hammelev Sogn i flere generationer. De trykte lokalhistorier fører den tilbage til [[niels_hansen_hammelev|Niels Hansen]], født 1731, som var sandemand, altså en af de edsvorne mænd ved retten. Hans søn [[christen_nielsen_1759|Christian Nielsen]] druknede den 18. august 1819.',
        'Da Christians mor [[cathrine_marie_christensdatter|Cathrine Marie]] døde i juli 1816, nævnte præsten hendes mor [[dorthe_sophie_christensdatter|Dorthe Sophie Christensdatter]] og skrev, at sønnen Christians børn alle blev kaldt Hørlyk. Lige nedenunder nævnte han Christians bror [[hans_nielsen_hammelev|Hans Nielsen]]. Bøgerne følger familien endnu to led tilbage, til Thomas Nielsen Hørlyk og hans kone Sara i Styding. På modsatte side i kirkebogen står [[nis_nissen_brorsbol|Nis Nissens]] død i december - han blev 50 år og efterlod sig blandt andre lille Trine Kirstine.'
      ],
      photos: [
        { src: 'story/archive/hammelev-kirke-1930.jpg', caption: 'Hammelev Bygade og Hammelev Kirke omkring 1930 - slægterne Hørlyk og Ravns sogn gennem to hundrede år. Vojens Lokalarkiv (B12087).' }
      ],
      peopleIds: ['cathrine_marie_christensdatter', 'dorthe_sophie_christensdatter', 'nis_nissen_brorsbol', 'hans_nielsen_hammelev'],
      artifactFile: 'scans/hammelev_1816D_cathrine.jpg'
    },
    {
      id: 'story_1829',
      year: 1829,
      yearDisplay: '1829',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'Kathrine Hansens dødsindførsel i Taps',
      body: '[[catharina_hartvig_1759|Catharina Clausdatter Hartvig]] døde i Løghuse den 17. maj 1829. Præsten angav hendes alder til 70½ år. På en halv side nævnte han forældrene [[claus_hartvig|Claus Hartvig]] og Mette Hansdatter fra Hejls og datteren [[mette_hansdatter_hartwig|Mette]], der var gift med Lauritz Jensen Schønemann i Tved.',
      peopleIds: ['catharina_hartvig_1759', 'claus_hartvig', 'mette_hansdatter_hartwig'],
      artifactFile: 'scans/taps_1829D_catharina.jpg'
    },
    {
      id: 'story_1838',
      year: 1838,
      yearDisplay: '1838',
      branch: 'larsen',
      grade: 'A',
      title: 'Fire bryllupper på ni år',
      paragraphs: [
        '[[lars_povelsen_1807|Lars Poulsen]] var husmand og skrædder i Ladby på Fyn, og han havde haft sin del af livets omskiftelser. Han blev gift fire gange: i 1829, 1834, 1836 og 1838. Den sidste gang var det med sin husbestyrerinde, [[kirstine_hansdatter_1808|Kirstine Hansdatter]].',
        'Begge var 30 år, og fire måneder senere kom [[mette_cathrine_larsen|Mette Cathrine]]. Godt firs år efter gjorde Lars’ oldebarn Carl Gustav det samme og giftede sig med sin husbestyrerinde.'
      ],
      photos: [
        { src: 'story/archive/kolstrup-kirke-1930.jpg', caption: 'Kølstrup Kirke på Fyn omkring 1930-1935 - sognekirken for Lars Poulsen og Poul Larsen i Ladby. Kølstrup Lokalarkiv (B133).' }
      ],
      peopleIds: ['lars_povelsen_1807', 'kirstine_hansdatter_1808', 'mette_cathrine_larsen'],
      artifactFile: 'scans/kolstrup_1895D_lars.jpg'
    },
    {
      id: 'story_1847',
      year: 1847,
      yearDisplay: '1847-1871',
      branch: 'jensen',
      grade: 'A',
      title: 'Guldbjerg på Knakkervej 30',
      body: 'I Klinkby Lokalarkiv (A943) står tømrer og gårdmand [[jens_pedersen_nerup|Jens Pedersen Nerup]] som ejer af Guldbjerg i Vandborg i 24 år. Gården på Knakkervej 30, matrikel 26a, blev malet i 1946 af J. D. Flansmose. Her blev tvillingerne Christen og Niels født.',
      peopleIds: ['jens_pedersen_nerup', 'ane_marie_simonsdatter', 'christen_guldberg_jensen'],
      artifactFile: 'story/archive/vandborg-guldbjerg-1950.jpg'
    },
    {
      id: 'story_1856',
      year: 1856,
      yearDisplay: '1856',
      branch: 'jensen',
      grade: 'A',
      title: 'Tvillingerne på Guldberg',
      paragraphs: [
        'Den 15. december 1856 kom der tvillinger på gården Guldberg i Vandborg - i dag Knakkervej 30, matrikel 26a, som [[jens_pedersen_nerup|Jens Pedersen Nerup]] ejede fra 1847 til 1871. Drengene fik navnene Christen og Niels, og de blev hjemmedøbt samme dag. Først palmesøndag året efter blev de båret i kirke. Ude i margenen ved Niels har præsten siden skrevet: »Død i Nov 1858«.',
        '[[christen_guldberg_jensen|Christen]] voksede op, blev murer og tog senere gårdens navn til sig som Guldberg. I 1885 giftede han sig i Fjaltring med [[marie_kirstine_pedersen|Marie Kirstine Pedersen]], som var født i Sønder Nissum kun tre uger før ham.'
      ],
      peopleIds: ['christen_guldberg_jensen', 'niels_guldberg_jensen', 'jens_pedersen_nerup', 'marie_kirstine_pedersen'],
      artifactFile: 'scans/vandborg_1856_christen.jpg',
      thumb: 'story/tvillinger-1856.jpg'
    },
    {
      id: 'story_1866',
      year: 1866,
      yearDisplay: '1866',
      branch: 'larsen',
      grade: 'A',
      title: 'Poul Larsen fødes i Ladby',
      body: 'Pouls farfar hed også [[paul_larsen_1866|Poul Larsen]]. Han blev født den 4. januar 1866 i Ladby på Fyn. Hans mor, [[mette_cathrine_larsen|Mette Cathrine Larsen]], var 26 år og ugift. Som far opgav hun karlen [[jens_nielsen_1866|Jens Nielsen]], men hvor han var, vidste præsten ikke. Blandt fadderne stod husmand [[lars_povelsen_1807|Lars Povlsen]] fra Ladby - sandsynligvis Mette Cathrines egen far.',
      peopleIds: ['paul_larsen_1866', 'mette_cathrine_larsen', 'jens_nielsen_1866', 'lars_povelsen_1807'],
      artifactFile: 'scans/kolstrup_1864F_p6.jpg'
    },
    {
      id: 'story_1868',
      year: 1868,
      yearDisplay: '1868',
      branch: 'jensen',
      grade: 'A',
      title: '»3. Lorenz Peter i Ulborg«',
      body: 'Tømreren [[lorentz_peter_pedersen|Lorentz Peter Pedersen]] blev født i Jyndevad ved det, der i dag er den dansk-tyske grænse. Han drog 180 kilometer nordpå til Ulfborg og Sønder Nissum. Ved moderen [[anna_catharina_klingenberg|Anna Catharina Klingenbergs]] død i Burkal i 1868 skrev præsten, at Lorentz Peter boede i »Ulborg«.',
      peopleIds: ['anna_catharina_klingenberg', 'lorentz_peter_pedersen', 'mariane_ulfkjaer'],
      artifactFile: 'scans/burkal_1863D_p15.jpg'
    },
    {
      id: 'story_1891',
      year: 1891,
      yearDisplay: '1891',
      branch: 'larsen',
      grade: 'A',
      title: 'Kusken og attesten fra Sverige',
      paragraphs: [
        'Den unge [[paul_larsen_1866|Poul Larsen]] rejste fra Fyn til Sønderjylland og blev kusk ved Haderslev. Her mødte han [[mathilde_gustavsdatter|Mathilde Gustavsdotter]] fra Kräcklinge i Närke i Sverige - godt 500 kilometer fra Kolding i lige linje.',
        'Den 14. september 1891 fik de [[carl_gustav_larsen|Carl Gustav]]. To uger senere skrev præsten i Kräcklinge under på Mathildes papirer, og den 24. oktober blev hun og Poul viet i Åstrup Kirke. Samme dag blev deres søn døbt. Senere fik de et lille landbrug i Ødis syd for Kolding.'
      ],
      photos: [
        { src: 'story/archive/kracklinge-kyrka-1937.jpg', caption: 'Klokkestablen fra 1640’erne ved Kräcklinge kyrka i Närke - Mathilde Gustavsdotters hjemsogn i Sverige. Foto: Bertil Waldén, 1937.' },
        { src: 'story/archive/aastrup-kirke-1905.jpg', caption: 'Åstrup Kirke ved Haderslev omkring 1900-1910, hvor Poul og Mathilde blev viet og Carl Gustav døbt. Historie Haderslev (B13261).' },
        { src: 'story/archive/odis-kirke-1920.jpg', caption: 'Ødis Kirke omkring 1920 - sognet hvor farfar Poul Larsen og Mathilde havde deres lille landbrug. Vamdrup Lokalarkiv (B30688).' }
      ],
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
      title: '»Königl. Domäne Horlyk« ved Hammelev',
      body: 'På et postkort stemplet den 18. marts 1899, mens området var under preussisk styre, ses domænegården Hørlyk ved Hammelev og Vojens. Det er herfra, familien har sit navn.',
      peopleIds: ['laurids_horlyk_1880', 'laurits_horlyk_1853', 'cathrine_marie_christensdatter'],
      artifactFile: 'story/archive/horlyk-domaenegaard-1899.jpg'
    },
    {
      id: 'story_1900_jernhyt',
      year: 1900,
      yearDisplay: '1880-1906',
      branch: 'horlyk',
      grade: 'A',
      title: 'Jernhyt og Hammelev under Preussen',
      paragraphs: [
        'Da Karens far, [[laurids_horlyk_1880|Lauritz]], blev født i Jernhyt den 13. februar 1880, hørte Haderslev-egnen til Tyskland. Sådan havde det været siden krigen i 1864, og sådan blev det ved til 1920. Lauritz var søn af gårdmand [[laurits_horlyk_1853|Laurids Hørlyk]] og [[maren_iversen_1854|Maren Iversen]], og her voksede han op sammen med søsteren [[augusta_horlyk|Augusta]].',
        'I 1906 slog den unge murer Lauritz sig ned i Kolding, nord for grænsen. Hvorfor ved vi ikke.'
      ],
      photos: [
        { src: 'story/wave3/1897-4-detail.jpg', full: 'story/wave3/1897-4.jpg', caption: 'Dannevirke, 23. marts 1897, PDF-side 4. Lauritz Hørlyck i Jernhyt annoncerer auktion den 31. marts.' },
        { src: 'story/wave3/1902-3-detail.jpg', full: 'story/wave3/1902-3.jpg', caption: 'Kolding Folkeblad, 1. maj 1902, PDF-side 3. En Lauritz Hørlyck står først blandt murerlærlingene under Svendeprøver.' }
      ],
      peopleIds: ['laurids_horlyk_1880', 'augusta_horlyk', 'laurits_horlyk_1853', 'maren_iversen_1854'],
      artifactFile: 'story/archive/jernhyt-1900.jpg'
    },
    {
      id: 'story_1901',
      year: 1901,
      yearDisplay: '1890-1901',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'Egtved, Brakker og høkeren i familien',
      paragraphs: [
        '[[andreas_peter_schonemann|Andreas Peter Schjønnemann]] blev gift med [[maren_jensen_1864|Maren Jensen]] fra Vollund ved Egtved, og [[anna_johanne_schjonnemann|Anna Johanne]] kom til verden anden juledag 1890 på Bølling Mark. Marens far, [[jens_pedersen_1826|Jens Pedersen Stagelund]], var husmand, men i folketællingen 1860 står han også som høker - han solgte småvarer ved siden af landbruget. Da Anna Johannes søn Poul næsten hundrede år senere åbnede kiosk, var han ikke den første i slægten bag en disk.',
        'Hans enke, [[johanne_jensdatter_1829|Johanne (»Hanne«) Jensdatter]], som sandsynligvis var datter af smeden i Veerst, døde som husejerske i Brakker den 9. juni 1901, 72 år gammel, og blev begravet på Egtved Kirkegård.'
      ],
      photos: [
        { src: 'story/archive/egtved-kirke-1920.jpg', caption: 'Egtved Kirke og den gamle præstegård omkring 1920 - her blev Maren (1864) og Anna Johanne (1890) døbt, og her ligger »Hanne« begravet. Egtved Lokalarkiv (B142).' },
        { src: 'story/archive/brakker-1925.jpg', caption: 'Partier fra Brakker i 1920’erne - landsbyen hvor Johanne (»Hanne«) Jensdatter boede til sin død i 1901. Øster Starup Lokalarkiv (B367).' }
      ],
      peopleIds: ['johanne_jensdatter_1829', 'jens_pedersen_1826', 'maren_jensen_1864', 'anna_johanne_schjonnemann'],
      artifactFile: 'scans/egtved_1901D_johanne.jpg'
    },
    {
      id: 'story_1911',
      year: 1911,
      yearDisplay: '1911-1914',
      branch: 'jensen',
      grade: 'A',
      title: 'Murerfamilien fra Vesterhavet til Øse',
      paragraphs: [
        'Murerfamilien [[christen_guldberg_jensen|Christen Guldberg Jensen]] og [[marie_kirstine_pedersen|Marie Kirstine]] blev aldrig længe det samme sted. Man kan følge dem på børnenes fødesteder: Lemvig i 1886, Dybe i 1889, Fanø i 1892 og Esbjerg i 1895 og 1898. I 1901 boede de i Vinding ved Vejle, og ti år senere i Øse øst for Varde.',
        'Barnet fra Dybe var [[jensine_marie_jensen|Jensine Marie]], Karens mor. Den 8. maj 1914 blev hun gift i Øse Kirke med murersvenden [[laurids_horlyk_1880|Lauritz Hørlyk]] fra Kolding. Deres ældste datter fik navnet Erna Guldberg.'
      ],
      photos: [
        { src: 'story/archive/ose-kirke-1900.jpg', caption: 'Øse Kirke og den gamle skole omkring 1900 - her stod Lauritz Hørlyk og Jensine Marie brud den 8. maj 1914. Øse Sognearkiv (B3215).' }
      ],
      peopleIds: ['christen_guldberg_jensen', 'marie_kirstine_pedersen', 'jensine_marie_jensen', 'laurids_horlyk_1880'],
      artifactFile: 'scans/ft1911_ose_guldberg.jpg'
    },
    {
      id: 'story_1912_sydbaner',
      year: 1912,
      yearDisplay: '1911-1912',
      branch: 'schjonnemann',
      grade: 'A',
      title: 'Kolding Sydbaner åbner i Vonsild',
      body: 'Damplokomotiver pyntet med guirlander kørte ind på Vonsild Station ved indvielsen af Kolding Sydbaner. Nu kunne man tage toget fra onkel Kristian Schønnemanns landsby helt ind til Kolding forbi Ågade 3.',
      peopleIds: ['anna_johanne_schjonnemann', 'poul_larsen', 'laurids_horlyk_1880'],
      artifactFile: 'story/archive/vonsild-sydbaner-1911.jpg'
    },
    {
      id: 'story_1916_bramdrup',
      year: 1916,
      yearDisplay: '2. nov. 1916',
      branch: 'larsen',
      grade: 'A',
      title: 'Fra Hvidsminde til bryllup i Bramdrup Kirke',
      body: 'Kusken [[carl_gustav_larsen|Carl Gustav Larsen]] og [[anna_johanne_schjonnemann|Anna Johanne Schjønnemann]] arbejdede begge på herregården Hvidsminde i Nørre Bramdrup. De blev viet i Bramdrup Kirke den 2. november 1916 og flyttede siden ind til Kolding.',
      peopleIds: ['carl_gustav_larsen', 'anna_johanne_schjonnemann', 'poul_larsen'],
      artifactFile: 'story/archive/bramdrup-kirke-1914.jpg'
    },
    {
      id: 'story_1916_dyrehave',
      year: 1916,
      yearDisplay: '1916-1917',
      branch: 'larsen',
      grade: 'A',
      title: 'Dengang Dyrehavegårdsvej var en grusvej',
      body: 'I 1916 var Dyrehavegårdsvej i Kolding endnu en grusvej med træer langs vejen. I november samme år blev [[carl_gustav_larsen|Carl Gustav Larsen]] gift med [[anna_johanne_schjonnemann|Anna Johanne Schjønnemann]] i Bramdrup. I oktober året efter blev deres søn [[poul_larsen|Poul Andreas]] født i nr. 33.',
      peopleIds: ['poul_larsen', 'carl_gustav_larsen', 'anna_johanne_schjonnemann'],
      artifactFile: 'story/archive/kolding-dyrehavegaardsvej-1916.jpg'
    },
    {
      id: 'story_1917',
      year: 1917,
      yearDisplay: '1917-1919',
      branch: 'root',
      grade: 'A',
      title: 'Poul på Dyrehavegårdsvej og Karen i Ågade',
      paragraphs: [
        '[[poul_larsen|Poul]] blev født den 14. oktober 1917 på Dyrehavegårdsvej 33. Ved dåben den 11. november stod hans mor selv ved døbefonten, og med som faddere var farfar og farmor fra Ødis samt købmand Kristian Schønnemann fra Vonsild, som sandsynligvis var hans morbror.',
        'Nitten måneder senere, den 12. maj 1919, kom [[karen_horlyk|Karen Marie Hørlyk]] til verden i Ågade 3, døbt i Sct. Nicolai Kirke med murer Kristian Jensen fra Agtrup - sandsynligvis hendes morfar - som fadder. Hendes far [[laurids_horlyk_1880|Lauritz]] var murersvend, og det var ham, der gav hende det kælenavn, hun beholdt hele livet. Karen holdt af at læse Karen Blixens noveller, og Blixen var selv blevet kaldt »Tanne« som barn.'
      ],
      quote: {
        text: 'Jeg husker, at mor blev kaldt »Kanne« fra barnsben, af sin far, den gamle murermester i Ågade.',
        by: 'Jytte, datter'
      },
      photos: [
        { src: 'story/archive/kolding-sct-nicolai-1915.jpg', caption: 'Sct. Nicolai Kirke i Kolding, 1915 - her blev både Poul, Karen, Erna, Åge og Laurits døbt. Kolding Stadsarkiv (B17433).' },
        { src: 'story/daab-karen-1919.jpg', full: 'scans/sn_1914F_girls_p187.jpg', caption: 'Karen i kirkebogen for Skt. Nikolaj Sogn, 1919, nr. 61, med mureren fra Agtrup som fadder.' },
        { src: 'story/archive/kolding-map-1911-17.jpg', caption: 'Kort over Kolding i begyndelsen af 1900-tallet med Slotssøen, åen og havnen.' },
        { src: 'story/wave3/1917-4-detail.jpg', full: 'story/wave3/1917-4.jpg', caption: 'Kolding Socialdemokrat, 29. december 1917, PDF-side 4. Maren Hørlyks dødsannonce for sin mand Lauritz, 64 år - passer på Karens farfar.' }
      ],
      peopleIds: ['poul_larsen', 'karen_horlyk', 'carl_gustav_larsen', 'laurids_horlyk_1880'],
      artifactFile: 'scans/sn_1914F_p132.jpg',
      thumb: 'story/daab-poul-1917.jpg'
    },
    {
      id: 'story_1919_aagade',
      year: 1919,
      yearDisplay: '1914-1940',
      branch: 'horlyk',
      grade: 'A',
      title: 'Murerens gade langs banen',
      body: 'Ifølge Kolding Stadsarkiv byggede murermester Chr. Jensen husrækken i Ågade omkring 1914-1918 »for at holde arbejde til de bedste svende«. Langs gaden løb Kolding Sydbaners spor. I det hvide gavlhus i nr. 3 voksede murer [[laurids_horlyk_1880|Laurids Hørlyks]] og [[jensine_marie_jensen|Jensine Maries]] seks børn op.',
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'karen_horlyk', 'erna_horlyk'],
      artifactFile: 'story/archive/kolding-aagade-1914.jpg'
    },
    {
      id: 'story_1921',
      year: 1921,
      yearDisplay: '1921',
      branch: 'horlyk',
      grade: 'A',
      title: 'To husstande i Ågade 3 og fire slægter i Kolding',
      paragraphs: [
        'I 1921 fyldte familien godt i huset i Ågade 3. [[laurids_horlyk_1880|Lauritz]], [[jensine_marie_jensen|Marie]] og de tre ældste børn, [[erna_horlyk|Erna]], [[aage_horlyk|Åge]] og [[karen_horlyk|Karen]], boede på 2. sal. Nede i stuen boede Lauritz’ søster [[augusta_horlyk|Augusta]], som var handlende. Siden kom [[ejgil_horlyk|Eigil]], [[elna_horlyk|Elna]] og til sidst [[bent_horlyk|Bent]].',
        'Poul og Karen havde fire bedsteforældrepar, og ingen af dem hørte oprindelig til i Kolding. Byen voksede, og der var brug for folk, der kunne køre med heste, mure og bestille noget. En efter en kom de fra Sverige og Fyn, fra gårdene omkring Egtved, fra Sønderjylland og fra klitterne ved Vesterhavet.'
      ],
      photos: [
        { src: 'story/archive/kolding-akseltorv-1922.jpg', caption: 'Akseltorv i Kolding omkring 1920 - den voksende købstad, som trak alle fire slægter til sig. Kolding Stadsarkiv (B21284).' }
      ],
      peopleIds: ['laurids_horlyk_1880', 'jensine_marie_jensen', 'augusta_horlyk', 'karen_horlyk'],
      artifactFile: 'scans/ft1921_aagade3.jpg',
      thumb: 'story/aagade-1921.jpg'
    },
    {
      id: 'story_1923_langelinie',
      year: 1923,
      yearDisplay: '1921-1940',
      branch: 'larsen',
      grade: 'A',
      title: 'Fra Langelinie til Borgergade 10',
      paragraphs: [
        'Få år efter Pouls dåb var [[anna_johanne_schjonnemann|Anna Johanne]] væk. Da folketællingen blev skrevet i begyndelsen af 1921, var [[carl_gustav_larsen|Carl Gustav]] enkemand på Langelinie, og Poul var tre år. En husbestyrerinde på 25, [[anne_marie_fredslund|Anne Marie Fredslund]], passede hjemmet. Den 9. september samme år blev hun og Carl Gustav gift, og Poul fik med tiden tre mindre søskende: [[laurits_larsen_1923|Laurits]], Helga og Lydia.',
        'Familien flyttede til Borgergade 10, hvor Carl Gustav stod i vejviseren fra 1929. Poul blev barber. I november 1940 boede tre generationer i ejendommen: Poul på 23, hans far og hans farfar, den gamle [[paul_larsen_1866|Poul Larsen]] på 74. Familiens bog husker Carl Gustav på 1. sal i Borgergade med en lille undulat og »husbestyrerinden« Andrea, mens broderen Laurids boede ovenpå med sin kone Ida og deres to drenge.'
      ],
      photos: [
        { src: 'story/archive/kolding-borgergade-1940.jpg', caption: 'Borgergade i Kolding omkring 1935-1945, hvor tre generationer af familien Larsen boede i nr. 10. Kolding Stadsarkiv (B2511).' },
        { src: 'story/portrait.jpg', caption: 'Atelierfotoet fra Borgergade-siden i familiebogen. Vi ved endnu ikke, hvem familien på billedet er.' }
      ],
      peopleIds: ['carl_gustav_larsen', 'anne_marie_fredslund', 'poul_larsen', 'laurits_larsen_1923', 'paul_larsen_1866'],
      artifactFile: 'story/archive/kolding-langelinie-1937.jpg'
    },
    {
      id: 'story_1935_barber',
      year: 1935,
      yearDisplay: 'ca. 1935-1940',
      branch: 'larsen',
      grade: 'A',
      title: 'Den unge frisør Poul i Kolding',
      body: 'Mens [[karen_horlyk|Karen]] stod bag disken i en lille chokoladebutik i Munkegade, kom [[poul_larsen|Poul]] i lære som barber i Kolding. I byens herresaloner var der spejle med udskårne rammer af valnøddetræ, læderstole med vippefunktion og varme håndklæder.',
      peopleIds: ['poul_larsen', 'karen_horlyk'],
      artifactFile: 'story/archive/kolding-barbersalon-1935.jpg'
    },
    {
      id: 'story_1940',
      year: 1940,
      yearDisplay: 'ca. 1940',
      branch: 'root',
      grade: 'A',
      title: 'Kysset under trappen',
      paragraphs: [
        'I Munkegade i Kolding lå en lille chokoladeforretning, og bag disken stod [[karen_horlyk|Karen Marie Hørlyk]]. Ikke langt derfra klippede [[poul_larsen|Poul Andreas Larsen]] hår i en herresalon. Han blev forelsket i den unge pige med chokoladerne.',
        'Karen boede hos sine forældre i Ågade sammen med sine søskende. En aften kom hendes yngste lillebror, [[bent_horlyk|Bent]], forbi trappen i ejendommen. Under den stod Poul og Karen og kyssede. Bent kan højst have været ti år, og det er ham, der har fortalt historien videre.'
      ],
      quote: {
        text: 'Kyssene førte til ægteskab og to piger, Lis og Jytte.',
        by: 'Familiens bog'
      },
      photos: [
        { src: 'story/archive/kolding-munkegade-1930.jpg', caption: 'Munkegade i Kolding omkring 1930, set mod Klostergade. Kolding Stadsarkiv (B2983).' },
        { src: 'story/gathering.jpg', caption: 'Familiebogens første billede. Familien foreslår, at Karen Marie, hendes søster Erna og Poul er blandt de seks. Udateret og uden navne.' }
      ],
      peopleIds: ['poul_larsen', 'karen_horlyk', 'bent_horlyk'],
      artifactFile: 'story/archive/kolding-aagade-3.jpg'
    },
    {
      id: 'story_1941_kaermindevej',
      year: 1941,
      yearDisplay: '1941-1946',
      branch: 'root',
      grade: 'A',
      title: 'Bryllup i Immanuelskirken og Kærmindevej',
      body: '[[poul_larsen|Poul]] og [[karen_horlyk|Karen]] blev viet i Immanuelskirken i Kolding den 14. december 1941. Familien boede på Kærmindevej 21. [[sisters_lis_jytte|Lis]] blev født den 21. april 1942, og [[sisters_lis_jytte|Jytte]] kom til, mens de stadig boede i byen.',
      photos: [
        { src: 'story/wave3/1943-72-detail.jpg', full: 'story/wave3/1943-72.jpg', caption: 'Kolding Vejviser 1943, PDF-side 72. Farfar Poul i Borgergade 10 og barber Poul A. Larsen på Kærmindevej 21 står lige under hinanden.' }
      ],
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/archive/kolding-kaermindevej-1941.jpg'
    },
    {
      id: 'story_1943_erna',
      year: 1944,
      yearDisplay: '1943-1944',
      branch: 'horlyk',
      grade: 'A',
      title: 'Søstrene Hørlyk hos fotografen i Kolding',
      body: 'I Kolding Stadsarkiv er der bevaret atelierportrætter fra 1943-1944 taget hos Knudsen og Jochumsen: et navngivet portræt af Karens storesøster [[erna_horlyk|Erna Guldberg Hørlyk]] fra 1944 (B9143) og et ungdomsportræt fra 1943 (B9142), som efter vejviseren sandsynligvis viser søsteren [[elna_horlyk|Elna]]. To andre Hørlyck-portrætter fra 1941 kan være af forældrene og afventer familiens bekræftelse.',
      photos: [
        { src: 'story/wave3/1943-52-detail.jpg', full: 'story/wave3/1943-52.jpg', caption: 'Kolding Vejviser 1943, PDF-side 52. Karens søstre Elna og Erna står begge som husassistenter i Ågade 3.' }
      ],
      peopleIds: ['erna_horlyk', 'elna_horlyk', 'laurids_horlyk_1880', 'jensine_marie_jensen'],
      artifactFile: 'story/archive/erna-horlyk-1944.jpg'
    },
    {
      id: 'story_1948',
      year: 1948,
      yearDisplay: '1948-1955',
      branch: 'root',
      grade: 'C',
      title: 'Frisørsalonen i Gesten',
      body: 'Familien rykkede teltpælene op fra Kolding, først til Sørvad og siden til Gesten. Her fik [[poul_larsen|Poul]] sin egen frisørsalon i hovedgaden. På billedet i bogen ses en høj kakkelovn, forkromede stålrørsstole til kunderne, hårvandsflasker og et akvarium.',
      photos: [
        { src: 'story/archive/gesten-hovedgaden-frisor-1950s.jpg', caption: 'Hovedgaden i Gesten i 1950’erne med både købmandsforretning og herre- og damefrisør. Gesten Sognearkiv (B25).' },
        { src: 'story/sisters.jpg', caption: 'Søstrene Jytte og Lis, begge født Larsen. Portrættet står i afsnittet om Gesten i familiebogen.' }
      ],
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/barber.jpg'
    },
    {
      id: 'story_1952_soes',
      year: 1952,
      yearDisplay: '1952-1953',
      branch: 'root',
      grade: 'A',
      title: 'På første sal hos købmand Otto Søes',
      body: 'I Gesten boede familien i en lejlighed på 1. sal over familien Søes’ købmandsbutik i Tværgade 19, og [[karen_horlyk|Karen]] hjalp til hjemme hos familien. Det var Søes’erne, der fandt på at kalde hende »Lasse« efter efternavnet Larsen. Venskabet med dem og med »Ras« og hendes familie holdt hele livet, også efter at Poul og Karen var flyttet tilbage til storbyen Kolding.',
      photos: [
        { src: 'story/archive/gesten-soes-butik-1960.jpg', caption: 'Luftfoto af Otto Søes’ røde købmandsgård ved Gesten Station: butikken i stueetagen og Poul og Karens lejlighed lige ovenpå på 1. sal. Gesten Sognearkiv (F137).' }
      ],
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/archive/gesten-soes-1952.jpg'
    },
    {
      id: 'story_1955',
      year: 1955,
      yearDisplay: '1955-1985',
      branch: 'root',
      grade: 'A',
      title: 'Kiosken i Sct. Jørgens Gade',
      paragraphs: [
        'Ifølge én af familiens beretninger åbnede [[poul_larsen|Poul]] og [[karen_horlyk|Karen]] den 6. december 1955 deres kiosk i en kælder på hjørnet af Sct. Jørgens Gade 33 og Vesterbrogade. De solgte aviser, ugeblade, chokolade, tobak og lykønskningskort. Man kunne aflevere sin tipskupon, og man kunne ringe fra en indbygget telefonboks med drejeskive - på væggen udenfor boksen hang et tælleapparat, så samtalen kunne gøres op og betales.',
        'De første år boede alle fire i en lille lejlighed på 2. sal under kvisten. Senere flyttede Poul og Karen ned bag butikken: to bittesmå stuer, et køkken med gasblus og et toilet med »verdens mindste håndvask«. Bagved lå en lille gård med blomster og solskin, hvor de kunne holde pause, og børnebørnene kunne lege. Rundt om dem lå et helt kvarter af små butikker: købmand Sørensen skråt overfor, Adsbøls brødudsalg på hjørnet og fru Andersens blomster længere henne. I 1985, efter næsten tredive år, lukkede de butikken og gik på pension.'
      ],
      quote: {
        text: 'Var det en hanhund, hed den Skot og var det en hunhund, hed den Daisy.',
        by: 'Lena, barnebarn, om mormor og morfars skotskterriere'
      },
      photos: [
        { src: 'story/archive/kolding-map-1950.jpg', caption: 'Kort over Kolding Købstad, 1950 - få år før kiosken åbnede.' },
        { src: 'story/wave3/1958_59-167-detail.jpg', full: 'story/wave3/1958_59-167.jpg', caption: 'Kolding Vejviser 1958-59, PDF-side 167: kioskejer Poul A. Larsen i Sct. Jørgensgade 33.' },
        { src: 'story/wave3/1963_64-78-detail.jpg', full: 'story/wave3/1963_64-78.jpg', caption: 'Kolding Vejviser 1963-64, PDF-side 78: Sct. Jørgensgades Kiosk, telefon 4371.' },
        { src: 'story/wave3/1963_64-265-detail.jpg', full: 'story/wave3/1963_64-265.jpg', caption: 'Kolding Vejviser 1963-64, PDF-side 265: begge døtre står under nr. 33 - Jytte som medhjælper og Lis som tandtekniker.' },
        { src: 'story/table.jpg', caption: 'Kaffebord ved vinduet i familiebogen.' }
      ],
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/kiosk.jpg'
    },
    {
      id: 'story_1965_fotex',
      year: 1965,
      yearDisplay: '1965-1977',
      branch: 'root',
      grade: 'A',
      title: 'På hemmeligt kaffeindkøb i Føtex',
      body: 'I 1965 åbnede Føtex i Helligkorsgade i S. W. Bruuns gamle tobaksfabrikkers bygninger. [[karen_horlyk|Karen]] holdt længe fast i den friskmalede kaffe hos købmand Sørensen, men til sidst blev prisforskellen for stor. En bærepose fra Føtex ville hun dog aldrig vise sig med på gaden - købmanden måtte ikke se, at hun havde været ham utro med kaffen.',
      peopleIds: ['karen_horlyk', 'poul_larsen'],
      artifactFile: 'story/archive/kolding-fotex-1977.jpg'
    },
    {
      id: 'story_1968_milk',
      year: 1968,
      yearDisplay: '1955-1968',
      branch: 'root',
      grade: 'A',
      title: 'Franskbrød til mælkehesten',
      body: 'Mælken kom stadig med hestevogn gennem Koldings gader helt op i slutningen af 1960’erne. Når barnebarnet Lena havde sovet hos mormor og morfar bag kiosken i Sct. Jørgens Gade 33, var hun med ude om morgenen for at give mælkemandens hest et stykke gammelt franskbrød.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/archive/kolding-maelkemand-1968.jpg'
    },
    {
      id: 'story_1970s',
      year: 1973,
      yearDisplay: '1970’erne',
      branch: 'root',
      grade: 'A',
      title: 'Butikkerne på hjørnet af Sct. Jørgens Gade',
      body: 'På et fotografi fra 1970’erne i Kolding Stadsarkiv ser vi ned ad Sct. Jørgens Gade mod Kolding By- og Amtssygehus. Til venstre på hjørnet af Vesterbrogade hænger [[poul_larsen|Poul]] og [[karen_horlyk|Karens]] lodrette KIOSK-skilt. På den anden side af krydset lå bageren og isbutikken, og skråt overfor lå købmanden.',
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/sct-joergens-gade-1970s.jpg'
    },
    {
      id: 'story_2018',
      year: 2018,
      yearDisplay: '1988-2020',
      branch: 'root',
      grade: 'A',
      title: 'Næsten hundrede år',
      paragraphs: [
        '[[poul_larsen|Poul]] døde den 21. december 1988 efter perioder med sygdom. Han blev 71 år. [[karen_horlyk|Karen]] levede næsten tredive år mere. Hun overlevede de fleste af sine veninder, naboer og kunder og alle sine søskende undtagen [[bent_horlyk|Bent]], drengen fra trappen. Den 13. juli 2018 døde hun, 99 år gammel og mæt af dage. Familien havde hende mistænkt for selv at have valgt tidspunktet.',
        '[[sisters_lis_jytte|Lis]] blev tandtekniker, gift med Erik Petersen og mor til Lena; hun døde den 13. august 2020. [[sisters_lis_jytte|Jytte]] blev gift med Ole Mathiesen, og deres førstefødte er Jan. Sammen med Pia Hørlyk Brogaard satte Jytte, Ole, Lena og Jan sig ned og fortalte, hvad de huskede - det blev til bogen, som fortællingerne her bygger på.',
        'Fra Langmose til Sct. Jørgens Gade er der knap tre hundrede år. De fleste undervejs var bønder, daglejere, tjenestefolk og håndværkere, og de efterlod sig ikke meget mere end nogle linjer i en kirkebog. Poul og Karen efterlod sig også en kiosk, et par skotskterriere og en historie om et kys.'
      ],
      quote: {
        text: 'Hun ville så absolut ikke have hverken besøg eller håndtryk eller lykønskningskort af borgmesteren i Kolding.',
        by: 'Familiens bog'
      },
      photos: [
        { src: 'story/karen-lis-2012.jpg', caption: 'Karen Marie Hørlyk (93 år) i midten med døtrene Jytte i forgrunden og Lis til højre for Karen i 2012.' }
      ],
      peopleIds: ['poul_larsen', 'karen_horlyk', 'sisters_lis_jytte'],
      artifactFile: 'story/woman.jpg'
    }
  ];

  return {
    buildCatalog,
    TIMELINE_STORIES
  };
})();
