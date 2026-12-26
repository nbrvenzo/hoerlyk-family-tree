# Suggested changes to the Hørlyk family tree

Gemini, this is feedback on the family tree you built for me (`data/family-data.js`). Another assistant, Claude, compared it with church registers, censuses and local history books. Please make the changes below.

## Rules

1. Use the person ids given in `code`. Keep the file format as it is.
2. Do part 1 as written. For part 2, lower the grade but do not delete anyone. For part 3, look for the record and tell me what you find.
3. Do not invent sources, dates or links. If you cannot open a record, say so and leave the value alone.
4. If you disagree, name the record that shows it: parish, year, entry number and page.
5. Leave Erik Petersen's parents and ancestors out. I do not want that side researched.
6. `data/our-research.js` loads after your file and adds people, dates and links. Do not edit it, and do not add its people to your file, because a repeated id stops the app from loading.
7. When you finish, list each id you changed, with the old and new value.

Grades: A = a record says it directly, B = probable, C = from a printed book or only possible, D = open. `edgeGrade` on a child sets the grade of the link to its parents.

## Part 1. Change these: a record shows it

**1. `erna_horlyk`: born 2 Nov 1914**, not about 1915. Your own scan of the 1921 census, Ågade 3, says so (`scans/ft1921_aagade3.jpg`).

**2. `elna_horlyk`: born 27 Sep 1923**, not about 1921. 1940 census, Ågade 3 (`scans/ft1940_aagade_p6.jpg`).

**3. `ejgil_horlyk`: born 20 Oct 1921**, not about 1924. Same page. He was older than Elna.

**4. `laurits_larsen_1923`, `helga_larsen_1926`, `lydia_larsen_1929`: born 30 May 1923, 3 Apr 1926 and 23 May 1929.** You have only the months. 1940 census, Borgergade 10 (`scans/ft1940_borgergade_p78.jpg`).

**5. `augusta_horlyk`: born 16 January, in about 1888 or 1889**, not about 1884. The year is corrected in the 1921 census and hard to read (`scans/ft1921_aagade3.jpg`). The book *Gamle slægter i Ladegaard* says 1889.

**6. `niels_guldberg_jensen`: add his death, November 1858.** The margin of his birth entry says "Død i Novb 1858" (`scans/vandborg_1856_christen.jpg`). The entry names the twins only as Christen Jensen and Niels Jensen. Guldberg is where their parents lived, so remove "Guldberg" from Niels's name.

**7. `claus_hartvig`: the 1759 baptism calls him Claus Hansen**, and the mother Mette Clauses (`scans/hejls_1739_p23.jpg`, 4 June). Your note says "Hartvig" is verified in that entry. It is not. Change the note, and keep "Hartvig" only if the 1829 Taps death entry really has it.

**8. `kirstine_hansdatter_1808`: baptised 18 Apr 1808, died 11 Feb 1884.** You have only the years.
- Baptism: https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=539219#539219,84788153
- Death: https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=449093#449093,80675206

**9. `hindse_larsen`: died 23 Nov 1821, aged 75.** You have only the year. Kølstrup deaths 1821, no. 9: https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=449062#449062,80673666

**10. `lauritz_jensen_skionnemand`: add a note about his father's name.** The 1773 baptism has "Andreas Jensen" with a letter struck out and "NB" above it (`scans/dalby_1762F_p11.jpg`). The son is called Jensen, so Jens is probably right, but the entry does not plainly say Jens Andreassen.

## Part 2. Lower the grade: likely wrong or not proven

**11. `lars_povelsen_1807`: probably the wrong Lars. Set `edgeGrade: 'D'`.**

Kølstrup parish had two boys called Lars Povelsen:
- Yours: baptised 4 Jan 1807, of Hunslev, son of Povel Larsen and Anne Sørensdatter.
- The other: baptised 20 Nov 1808 in Kølstrup, son of Povel Hansen and Maria Larsdatter. https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=539219#539219,84788154

The husband of Kirstine Hansdatter gives his age at his weddings as 21 in October 1829, about 25 in March 1834 and 30 in October 1838, born in Kølstrup. That fits the 1808 boy. The 1807 boy would have been 22, 27 and 31.
- 1829: https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=449070#449070,80673862
- 1834: https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=449070#449070,80673866
- 1838: https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=449082#449082,80674840

No burial of the 1808 boy as a child was found between late 1808 and November 1822. This is still not proof, because no record found so far names the adult Lars's parents. If you have one, name it. If not, my suggestion is to replace his parents with Povel Hansen (died 26 Mar 1814, aged 40) and Maria Larsdatter, grade B. These people would then leave the tree: `povel_larsen_1773`, `anne_sorensdatter_1777`, `lars_hansen_1743`, `anne_marie_larsdatter_1753` and `hans_madsen_1713`. Ask me before you do that.

**12. `lars_povelsen_1807`: check his death in 1885.** The Lars Poulsen who died on 23 Apr 1885 was a retired farmer in Kertinge, aged 75. Ours was a smallholder and tailor in Ladby. Remove the year unless you have another entry.

**13. `nis_nissen_brorsbol`: may be the wrong man. Set `edgeGrade: 'D'` on `trine_kirstine_nissen` for now.** Your Nis was baptised on 9 Oct 1751, so he would have been 62 when Trine Kirstine was born in January 1814. *Gamle slægter i Hammelev* gives her father as Nis Nissen, 8 Mar 1766 to 21 Dec 1816. Which record ties the 1751 boy to the 1807 wedding with Lucia Maria Ravn? If there is none, his parents and grandparents are wrong too: `nis_jorgensen_brorsbol`, `trine_kirstine_pedersdatter`, `peder_jensen_sstarup` and `maren_jorgensdatter_sstarup`. The mother, Lucia Maria Ravn, is not in doubt, so say that in the note.
- Book, PDF pages 176–178: https://slaegtsbibliotek.dk/2025/944254.pdf

**14. `christen_guldberg_jensen`: set `edgeGrade: 'C'`.** The boy born at Guldberg in Vandborg in 1856 has the right name and age. No record found so far says that he is the mason in Dybe who was Jensine Marie's father. A wedding, confirmation or census entry with his birthplace would settle it.

**15. Grade A without a visible record.** 102 of your 152 grade A ancestors have no scan, and many cite only "Hammelev parish registers". For each one, add the parish, year, event and entry or page number. If you cannot, lower the grade to B, or to C if it comes from a book.

**16. The title "1400–2026".** Your own notes say there is a gap of three to four generations between Hans Jützen (about 1530) and Hinrich Jütsen (1400), and grade that link D. Everything before Simon Knudsen's wedding in 1661 rests on printed or regional genealogies. Please say this next to the title, or start the title at 1661.

## Part 3. Our records disagree: please check yours

**17. `bent_horlyk`:** you have 8 Jul 1931, from his birth entry. The 1940 census says 27 Aug 1931. Please give the entry number.

**18. `carl_gustav_larsen` and `anne_marie_fredslund`, wedding:** you have 2 Sep 1921. We read the 1940 census as 9 Sep 1921, but the pencil is hard to read. Please give the entry number.

**19. `anne_marie_fredslund`, birth:** you have 15 Oct 1895. The 1940 census says 15 May 1895.

**20. `aage_horlyk`:** you have about 1917. The 1921 census gives 10 January, and the year looks like 1917 but has been corrected. His birth entry would settle it.

**21. `johanne_jensdatter_1829`:** Maren Jensen's birth entry calls the mother Hanne Jensen, of Vollund. That may be the same name as Johanne, but which record ties her to the girl born in Veerst in 1829? Egtved 1864, no. 24: https://arkivalieronline.rigsarkivet.dk/da/billedviser?bsid=386711#386711,74142350

## Already added, for your information

`data/our-research.js` already has the two generations above `niels_hansen_hammelev`: Hans Thamesen (about 1693–1764) and Ingeborg Jørgensdatter, then Thomas Nielsen Hørlyk and Sara of Styding. They come from *Gamle slægter i Ladegaard*, PDF pages 93–94 (https://slaegtsbibliotek.dk/2023/929717.pdf), and are graded C. If you can find them in the Hammelev registers, tell me where.

Your sources were right on several points we checked, including the wedding of Laurids Hørlyk and Jensine Marie Jensen in Øse on 8 May 1914.
