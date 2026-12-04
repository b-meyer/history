# Wiki plan: buddhism

Scope: Hub collection for Buddhism from the Buddha to about 1600, in breadth. A landing page and one page for each of the fifteen schools the map shows: the early saṃgha and the early schools (Mahāsāṃghika, Sthaviravāda, Sarvāstivāda, Theravāda), Mahāyāna with its East Asian schools (Tiantai, Huayan, Chan/Zen, Pure Land, Jōdo Shinshū, Nichiren Buddhism), and Vajrayāna with Tibetan Buddhism and Shingon. Flat in one folder with no spoke. People are record-only: [[the-buddha]], [[ashoka]], [[nagarjuna]], [[padmasambhava]], [[bodhidharma]], [[zhiyi]], [[fazang]], [[kukai]], [[saicho]], [[nichiren]] and [[shinran]] are linked with `[[id]]`.

Folder: `apps/site/src/pages/wiki/buddhism/`. The `buddhism` entity (`data/entities/tradition/buddhism.yaml`) has no home article, so the landing page names it in `entity:`, as `islam/index.md` and `christianity/index.md` do. The wiki home's list and the sidebar are built from the folders (`apps/site/wikiSidebar.ts`), so `wiki/index.md` needs no edit.

Sources: the 14 catalogued keys below. Every EoR locator is `preamble`, the only locator these texts resolve to; the quoted name after it is the heading the passage sits under (as `vp run search` prints it), for the drafter's search, not a finer locator. `iep-buddha` uses its section numbers (`§1`).

Dates, for every page:

- **An open end** (`0805/..`) means the stay runs on. Say "from 805" and do not give an end.
- **An unknown end** (`0529/`, `-02XX/`) means the source gives a start and nothing after. Say "from 529" or "by 529" as the passage words it. Never imply it lasted to the present or ended at any date.
- **`02XX`, `06XX`** are a century. Word them as "in the third century" or "by the seventh century", whichever the passage supports.
- **C grades and `tradition` basis** are attributed in the sentence ("tradition places…", "according to later accounts…"). B claims are worded as the source states them. Only A claims may be stated flat with no hedge.
- Stop at about 1600. Open-ended stays don't license a modern history.

| Page               | Path                              | Entity or topic       | Group         | Order |
| ------------------ | --------------------------------- | --------------------- | ------------- | ----- |
| Buddhism           | buddhism/index.md                 | buddhism              | Overview      | 0     |
| The Early Saṃgha   | buddhism/Early-Buddhist-Sangha.md | early-buddhist-sangha | Early Schools | 10    |
| Mahāsāṃghika       | buddhism/Mahasamghika.md          | mahasamghika          | Early Schools | 20    |
| Sthaviravāda       | buddhism/Sthaviravada.md          | sthaviravada          | Early Schools | 30    |
| Sarvāstivāda       | buddhism/Sarvastivada.md          | sarvastivada          | Early Schools | 40    |
| Theravāda          | buddhism/Theravada.md             | theravada             | Early Schools | 50    |
| Mahāyāna           | buddhism/Mahayana.md              | mahayana              | Mahāyāna      | 60    |
| Tiantai and Tendai | buddhism/Tiantai.md               | tiantai               | Mahāyāna      | 70    |
| Huayan and Kegon   | buddhism/Huayan.md                | huayan                | Mahāyāna      | 80    |
| Chan and Zen       | buddhism/Chan-Zen.md              | chan-zen              | Mahāyāna      | 90    |
| Pure Land          | buddhism/Pure-Land.md             | pure-land             | Mahāyāna      | 100   |
| Jōdo Shinshū       | buddhism/Jodo-Shinshu.md          | jodo-shinshu          | Mahāyāna      | 110   |
| Nichiren Buddhism  | buddhism/Nichiren-Buddhism.md     | nichiren-buddhism     | Mahāyāna      | 120   |
| Vajrayāna          | buddhism/Vajrayana.md             | vajrayana             | Vajrayāna     | 130   |
| Tibetan Buddhism   | buddhism/Tibetan-Buddhism.md      | tibetan-buddhism      | Vajrayāna     | 140   |
| Shingon            | buddhism/Shingon.md               | shingon               | Vajrayāna     | 150   |

## Buddhism (index.md)

- Title: Buddhism
- Description: A guide to the Buddhism collection, from the Buddha and the early schools of India to the Mahāyāna and Vajrayāna schools of East Asia and Tibet.
- Claims: the-buddha.founder-of.buddhism, the-buddha.died, the-buddha.died.c486-bce, the-buddha.died.c400-bce, ashoka.influenced-by.buddhism, early-buddhist-sangha.branch-of.buddhism, mahasamghika.branch-of.buddhism, sthaviravada.branch-of.buddhism, sarvastivada.branch-of.buddhism, theravada.branch-of.buddhism, mahayana.branch-of.buddhism, vajrayana.branch-of.mahayana, second-buddhist-council.occurred
- Sources: eor-buddhism-overview (preamble: "Buddhism as Sectarian Religion", "Buddhism as Civilizational Religion", "History and legend of the Aśokan impact", "Buddhism as Pan-Asian Civilization", "Buddhism as Cultural Religion"), eor-buddhism-india (preamble: "Origins / Buddha", "The councils and the beginning of scriptural tradition", "The Sects and the Appearance of MahĀyĀna / The origins of Mahāyāna", "Tantric Innovations"), iep-buddha (§1: "a. Dates")
- Links: every page in the collection, [[the-buddha]], [[ashoka]], [[nagarjuna]]
- Notes: A short map of the collection in three parts, like `christianity/index.md`. (1) The Buddha and the early community: the death dates disagree (c. 483 BCE B from eor-buddhism-india, c. 486 BCE C from eor-buddhism-overview, c. 400 BCE B from iep-buddha §1); give the range and say the dating is disputed, citing each. Do not date his birth. Aśoka's patronage in a sentence. (2) The early schools after the split at the Second Council (Vaiśālī, 4th century BCE, B), linking the five early pages. (3) Mahāyāna and its East Asian schools, then Vajrayāna with Tibet and Shingon, one or two sentences each, linking the pages. eor-buddhism-overview's frame of "sectarian", "civilizational" and "cultural" religion is a usable spine if cited. No claim dates the tradition's start; do not.

## The Early Saṃgha (Early-Buddhist-Sangha.md)

- Title: The Early Saṃgha
- Description: The community of monks and nuns from the Buddha's death to the first split, with the councils of Rājagṛha and Vaiśālī.
- Claims: early-buddhist-sangha.branch-of.buddhism, early-buddhist-sangha.active-at.rajgir, early-buddhist-sangha.active-at.vaishali, early-buddhist-sangha.active-at.patna, first-buddhist-council.occurred, second-buddhist-council.occurred, third-buddhist-council.occurred, ashoka.took-part-in.third-buddhist-council
- Sources: eor-buddhism-india (preamble: "Origins / Saṃgha", "The Cenobium", "The councils and the beginning of scriptural tradition"), eor-councils-buddhist (preamble: "Council Literature", "Major Indian Councils / The first council: Rājagṛha", "The Second Council: Vaiśālī", "Pāṭaliputra I: the noncanonical council", "Pāṭaliputra II: the third canonical council"), eor-buddhism-overview (preamble: "Buddhism as Sectarian Religion")
- Links: [[the-buddha]], [[ashoka]], [[mahasamghika]], [[sthaviravada]], [[first-buddhist-council]], [[second-buddhist-council]], [[third-buddhist-council]], [[rajgir]], [[vaishali]], [[patna]]
- Notes: The first council at Rājagṛha is C/tradition (`-0482~`) and the saṃgha's Rājgir stay is the same: attribute both to tradition. Vaiśālī is B (4th century BCE). The third council at Pāṭaliputra is C and Aśoka's part in it is B/tradition; eor-councils-buddhist separates a noncanonical Pāṭaliputra I from the Theravāda's third council, so say which one the claim is and keep the scholarly doubt in. The split into the two trunk schools is told once here and once on each trunk page; here it is the end of the undivided saṃgha.

## Mahāsāṃghika (Mahasamghika.md)

- Title: Mahāsāṃghika
- Description: One of the two trunk schools of the first split in the Buddhist community, with its early centres at Vaiśālī and Pāṭaliputra.
- Claims: mahasamghika.branch-of.buddhism, mahasamghika.opened, mahasamghika.active-at.vaishali, mahasamghika.active-at.patna, mahasamghika.active-at.srikshetra
- Sources: eor-buddhism-schools-early-doctrinal (preamble: "Origin and Relationship of the Sects and Schools", "Geographical Distribution", "Major Doctrinal Differences"), eor-buddhism-india (preamble: "The Age of Foreign Invasions / The early sects"), eor-councils-buddhist (preamble: "Major Indian Councils / Pāṭaliputra I: the noncanonical council"), eor-buddhism-southeast-asia (preamble: "Early Development"), eor-buddhism-overview (preamble)
- Links: [[early-buddhist-sangha]], [[sthaviravada]], [[mahayana]], [[second-buddhist-council]], [[vaishali]], [[patna]], [[srikshetra]]
- Notes: `mahasamghika.opened` is c. 350 BCE (B). The Vaiśālī and Pāṭaliputra stays and Śrīkṣetra in the 600s are all C: attribute each. The cause of the schism is disputed (Mahādeva's theses against disciplinary laxity, with Nattier and Prebish's reading in eor-councils-buddhist); present the dispute, not a verdict. Short page.

## Sthaviravāda (Sthaviravada.md)

- Title: Sthaviravāda
- Description: The school of the elders, the other trunk of the first Buddhist split and the parent of most later early schools.
- Claims: sthaviravada.branch-of.buddhism, sthaviravada.opened, sthaviravada.active-at.vaishali, sthaviravada.active-at.patna
- Sources: eor-buddhism-schools-early-doctrinal (preamble: "Origin and Relationship of the Sects and Schools", "Major Doctrinal Differences"), eor-buddhism-india (preamble: "The Age of Foreign Invasions / The early sects"), eor-buddhism-overview (preamble), eor-councils-buddhist (preamble: "Major Indian Councils / Pāṭaliputra I: the noncanonical council")
- Links: [[early-buddhist-sangha]], [[mahasamghika]], [[sarvastivada]], [[theravada]], [[vaishali]], [[patna]]
- Notes: `sthaviravada.opened` c. 350 BCE (B); the Vaiśālī and Pāṭaliputra stays are C. Held: `sthaviravada.active-at.patna.third-council` and `sthaviravada.active-at.anuradhapura`; do not state a Sthaviravāda stay at the third council or in Sri Lanka. eor-buddhism-india says Theravāda calls itself a Sinhala derivative of the Sthavira school: link [[theravada]] for that and keep it a sentence. Short page.

## Sarvāstivāda (Sarvastivada.md)

- Title: Sarvāstivāda
- Description: The early school that taught that past and future dharmas exist, strong in Gandhāra and Kashmir and along the Silk Road.
- Claims: sarvastivada.branch-of.buddhism, sarvastivada.active-at.gandhara, sarvastivada.active-at.kashmir-northwest, sarvastivada.active-at.kashmir, sarvastivada.active-at.kucha, sarvastivada.active-at.kocho, sarvastivada.active-at.champa, sarvastivada.active-at.srikshetra
- Sources: eor-buddhism-schools-early-doctrinal (preamble: "Major Doctrinal Differences", "Geographical Distribution", "Notable Personalities", "Expansion of the Schools Outside of India"), eor-councils-buddhist (preamble: "Major Indian Councils / The council of Kaniṣka"), eor-buddhism-india (preamble: "The Age of Foreign Invasions / Developments in the scriptural tradition"), eor-buddhism-central-asia (preamble: "Forms of Buddhism", "The Kushans"), eor-buddhism-southeast-asia (preamble: "Early Development")
- Links: [[sthaviravada]], [[mahayana]], [[gandhara]], [[kashmir]], [[kucha]], [[kocho]], [[champa]], [[srikshetra]]
- Notes: Gandhāra is `-02XX/` (unknown end): "from the third century BCE", no end. The northwest/Kashmir stay runs c. 250 BCE to the 600s (B). The Kashmir council of Kaniṣka (`sarvastivada.active-at.kashmir`, c. 100 CE) is C/tradition: attribute it. Kocho is C. Champa and Śrīkṣetra are B/primary (inscriptions): say the evidence is an inscription, as the source does. Kucha in the 600s (B) rests on the Central Asian article.

## Theravāda (Theravada.md)

- Title: Theravāda
- Description: The school of the elders as it lives on in Sri Lanka and Southeast Asia, from Anurādhapura to Pagan, Sukhothai and Chiang Mai.
- Claims: theravada.branch-of.buddhism, theravada.active-at.anuradhapura, theravada.active-at.anuradhapura-buddhaghosa, theravada.active-at.kanchipuram, theravada.active-at.srikshetra, theravada.active-at.thaton, theravada.active-at.pagan, theravada.active-at.angkor, theravada.active-at.sukhothai, theravada.active-at.chiang-mai, theravada.active-at.luang-prabang
- Sources: eor-buddhism-schools-early-doctrinal (preamble: "Notable Personalities", "Expansion of the Schools Outside of India"), eor-councils-buddhist (preamble: "Other Ancient Councils / The fourth Theravādin council"), eor-buddhism-southeast-asia (preamble: "Early Development", "Classical Period / Dominance of Sinhala Theravāda Buddhism", "Burma", "Thailand", "Cambodia and Laos"), eor-buddhism-india (preamble), eor-buddhism-overview (preamble: "Buddhism as Civilizational Religion / Buddhism as Pan-Asian Civilization")
- Links: [[sthaviravada]], [[ashoka]], [[anuradhapura]], [[kanchipuram]], [[srikshetra]], [[thaton]], [[pagan]], [[angkor]], [[sukhothai]], [[chiang-mai]], [[luang-prabang]]
- Notes: Order by place and time: Sri Lanka (Anurādhapura c. 250 to 25 BCE, B; Buddhaghosa 409 to 431, B/tradition, so attribute; Buddhaghosa has no entity, name him without a link), Kāñcī 400 to 450, then Burma (Śrīkṣetra 400s to 500s, A; Thaton by the 11th century; Pagan 1173 to 1210, A, Chapaṭa's reordination), Angkor 1270 to 1299 (B/primary, an inscription), Sukhothai 1298 to 1374 (B/tradition, attribute), Chiang Mai 1369 to 1526 (A), Luang Prabang from the 14th century (open end). Held: `theravada.active-at.pagan-aniruddha`. Aniruddha's turn to Theravāda may be told as the source tells it, but no dated stay at Pagan before 1173 is stated. Polonnaruwa and Pegu are not places in the graph; name them without links if the passage needs them.

## Mahāyāna (Mahayana.md)

- Title: Mahāyāna
- Description: The Great Vehicle, from its origins in India to Central Asia, China, Korea, Japan and Southeast Asia.
- Claims: mahayana.branch-of.buddhism, nagarjuna.member-of.mahayana, mahayana.active-at.khotan, mahayana.active-at.luoyang, mahayana.active-at.chang-an, mahayana.active-at.nalanda, mahayana.active-at.koguryo, mahayana.active-at.paekche, mahayana.active-at.silla, mahayana.active-at.koryo, mahayana.active-at.vietnam, mahayana.active-at.srivijaya, mahayana.active-at.nara, mahayana.active-at.mount-hiei, mahayana.active-at.kocho, mahayana.active-at.angkor
- Sources: eor-buddhism-india (preamble: "The Sects and the Appearance of MahĀyĀna / The Great Vehicle", "The origins of Mahāyāna", "The Development of MahĀyĀna / Emptiness", "The High Tradition and the Universities"), eor-buddhism-central-asia (preamble: "Beginnings", "Forms of Buddhism"), eor-buddhism-china (preamble: "Origins", "Northern and Southern Buddhism"), eor-buddhism-korea (preamble: "Three Kingdoms Buddhism (c. late fourth century–668 ce)", "KoryŎ Buddhism (937–1392)"), eor-buddhism-japan (preamble: "Early Historical Contexts", "Buddhism in the Nara and Early Heian Periods"), eor-vietnamese-religion (preamble), eor-buddhism-southeast-asia (preamble: "Early Development", "Classical Period"), eor-buddhism-overview (preamble: "Buddhism as Civilizational Religion / Buddhism as Pan-Asian Civilization")
- Links: [[nagarjuna]], [[mahasamghika]], [[tiantai]], [[huayan]], [[chan-zen]], [[pure-land]], [[vajrayana]], and the places named in the claims
- Notes: The longest page. India first (origins, Nāgārjuna, Nālandā 414 to 799), then the eastward spread in time order: Khotan and Luoyang in the third century, Chang'an in the 400s (Kumārajīva has no entity; name him without a link), the Korean kingdoms (Koguryŏ 372 to 668; Paekche from 384 and Silla from 529, both unknown ends, so no end; Koryŏ 10th century to 1392), Vietnam from the 6th century (open end), Śrīvijaya in the 600s, Nara 710 to 784, Hiei 805 to 822 (Saichō's founding, linked to [[tiantai]]), the Uighur Kocho 850 to 1250, and Angkor under Jayavarman VII 1181 to 1218 (A). Koguryŏ, Paekche, Silla, Koryŏ, Vietnam and Śrīvijaya are region places for kingdoms: write "in Paekche", not a city. The schools have their own pages; name each in a sentence and link it rather than retelling it.

## Tiantai and Tendai (Tiantai.md)

- Title: Tiantai and Tendai
- Description: The Lotus Sūtra school systematized by Zhiyi on Mount Tiantai and carried to Japan by Saichō, who founded its centre on Mount Hiei.
- Claims: tiantai.branch-of.mahayana, zhiyi.founder-of.tiantai, zhiyi.active-at.mount-tiantai, tiantai.active-at.mount-tiantai, saicho.member-of.tiantai, saicho.active-at.mount-hiei, tiantai.active-at.mount-hiei, tiantai.active-at.koryo, nichiren-buddhism.branch-of.tiantai
- Sources: eor-buddhism-schools-chinese (preamble: "Systematic Schools", "Later Developments"), eor-buddhism-china (preamble: "Continuing Trends"), eor-buddhism-japan (preamble: "Buddhism in the Nara and Early Heian Periods / Tendai lineages", "Buddhism in the Mid-Heian and Kamakura (1192–1333) Periods / Tendai lineages and shifts in Heian Buddhism", "Buddhism in the Muromachi and Tokugawa Periods / Changes in the Kenmitsu lineages"), eor-buddhism-korea (preamble: "KoryŎ Buddhism (937–1392)")
- Links: [[zhiyi]], [[saicho]], [[mahayana]], [[nichiren-buddhism]], [[pure-land]], [[chan-zen]], [[mount-tiantai]], [[mount-hiei]], [[koryo]]
- Notes: Zhiyi is founder (A) and active on Mount Tiantai to 597 (B); the school on Mount Tiantai runs from the 6th to the 13th century. Saichō is a member, not the founder, since the entity covers Chinese Tiantai as a whole: call him the founder of Japanese Tendai only if the passage does. Hiei from 805 with an open end. Koryŏ from the 10th century to 1424. Nichiren Buddhism's descent from Tendai is C: attribute it and link [[nichiren-buddhism]]. Hiei as the training ground of later Kamakura founders may be told from eor-buddhism-japan.

## Huayan and Kegon (Huayan.md)

- Title: Huayan and Kegon
- Description: The Avataṃsaka school systematized by Fazang in Tang China, with branches in Silla and at Nara.
- Claims: huayan.branch-of.mahayana, fazang.founder-of.huayan, huayan.active-at.silla, huayan.active-at.nara
- Sources: eor-buddhism-schools-chinese (preamble: "Systematic Schools"), eor-buddhism-korea (preamble: "Unified Silla Buddhism (668–935)"), eor-buddhism-japan (preamble: "Buddhism in the Nara and Early Heian Periods / The impact of the ruling family", "Nara Buddhism and the advent of new Buddhist lineages"), eor-buddhism-overview (preamble: "Buddhism as Civilizational Religion / Buddhism as Pan-Asian Civilization")
- Links: [[fazang]], [[mahayana]], [[tiantai]], [[silla]], [[nara]]
- Notes: Fazang as founder is B: word it as the sources do (eor-buddhism-schools-chinese may name earlier patriarchs; if so, say Fazang is the systematizer and give the lineage as the source gives it). Silla from 668 (unknown end, no end; Ŭisang has no entity, name him without a link). Nara from the 750s to the 14th century (Tōdaiji, if the passage names it). No stay in China is in the graph: tell the Chinese school from the sources but state no dated Chinese stay. Short page.

## Chan and Zen (Chan-Zen.md)

- Title: Chan and Zen
- Description: The meditation school that traced itself to Bodhidharma, from Tang and Song China to Silla and Koryŏ, Vietnam, and Kamakura and Kyōto.
- Claims: chan-zen.branch-of.mahayana, bodhidharma.founder-of.chan-zen, chan-zen.active-at.samye, chan-zen.active-at.silla, chan-zen.active-at.fujian, chan-zen.active-at.koryo, chan-zen.active-at.vietnam, chan-zen.active-at.kamakura, chan-zen.active-at.kyoto
- Sources: eor-buddhism-schools-chinese (preamble: "Modal Traditions", "Later Developments"), eor-buddhism-korea (preamble: "Unified Silla Buddhism (668–935)", "KoryŎ Buddhism (937–1392)"), eor-buddhism-tibet (preamble: "Tibetan Buddhist Beginnings"), eor-vietnamese-religion (preamble), eor-buddhism-southeast-asia (preamble: "Classical Period / Summary"), eor-buddhism-japan (preamble: "Buddhism in the Mid-Heian and Kamakura (1192–1333) Periods / Kamakura Buddhisms", "Buddhism in the Muromachi and Tokugawa Periods / Zen and the culture of learning"), eor-buddhism-overview (preamble)
- Links: [[bodhidharma]], [[mahayana]], [[tiantai]], [[tibetan-buddhism]], [[samye]], [[silla]], [[fujian]], [[koryo]], [[vietnam]], [[kamakura]], [[kyoto]]
- Notes: Bodhidharma as founder is C/tradition: say the school traces itself to him. The only Chinese stay is Fujian from about 907 (open end); no catalogued text ties Chan to a named Chinese city, so tell the Tang lineages from the sources without placing them. Samye 780s to 790s is the Chan side of the Samye debate (link [[tibetan-buddhism]]). Silla 8th to 10th century, Koryŏ from the 11th (open; Chinul has no entity). Vietnam from 580 is C/tradition with an unknown end: attribute it (Vinītaruci, if the passage names him) and give no end. Kamakura from 1282 (A, Engakuji if named) and Kyōto from about 1375 (the Gozan, if the passage supports it). Rinzai and Sōtō are not schools in the graph; name them without links.

## Pure Land (Pure-Land.md)

- Title: Pure Land
- Description: The devotion to Amitābha and rebirth in his Pure Land, from Tanluan's Xuanzhong temple and Mount Wutai to Kyōto.
- Claims: pure-land.branch-of.mahayana, pure-land.active-at.xuanzhongsi, pure-land.active-at.mount-wutai, pure-land.active-at.kyoto, jodo-shinshu.branch-of.pure-land
- Sources: eor-buddhism-schools-chinese (preamble: "Modal Traditions"), eor-buddhism-india (preamble: "The Sects and the Appearance of MahĀyĀna / Merit, bodhisattvas, and the Pure Land"), eor-buddhism-japan (preamble: "Buddhism in the Mid-Heian and Kamakura (1192–1333) Periods / The advent of Pure Land Buddhist discourses and practices", "Kamakura Buddhisms"), eor-buddhism-overview (preamble: "Buddhism as Cultural Religion / The preeminence of practice")
- Links: [[mahayana]], [[jodo-shinshu]], [[tiantai]], [[xuanzhongsi]], [[mount-wutai]], [[kyoto]], [[shinran]]
- Notes: eor-buddhism-schools-chinese treats Pure Land as a "modal tradition", a practice across schools rather than a sect: lead with that if the passage supports it. Xuanzhongsi 500 to 699 (A), Mount Wutai 8th to 9th century, Kyōto from 1496 (A, open end; that is Honganji's founding, shared with [[jodo-shinshu]], so link rather than retell). Mount Lu was dropped from the graph because the source says it was not the start of a Pure Land school: do not present Huiyuan at Mount Lu as the founding. Hōnen and his Jōdo-shū have no entity; name them without links and keep Jōdo Shinshū on its own page.

## Jōdo Shinshū (Jodo-Shinshu.md)

- Title: Jōdo Shinshū
- Description: The True Pure Land school of Shinran, from his years in the Kantō to the Honganji temple in Kyōto.
- Claims: jodo-shinshu.branch-of.pure-land, shinran.founder-of.jodo-shinshu, shinran.born, shinran.died, jodo-shinshu.active-at.kanto, jodo-shinshu.active-at.kyoto
- Sources: eor-buddhism-japan (preamble: "Buddhism in the Mid-Heian and Kamakura (1192–1333) Periods / Kamakura Buddhisms", "Buddhism in the Muromachi and Tokugawa Periods / Developments in other newer lineages"), eor-buddhism-overview (preamble: "Buddhism as Cultural Religion / The preeminence of practice")
- Links: [[shinran]], [[pure-land]], [[nichiren-buddhism]], [[kanto]], [[kyoto]]
- Notes: Shinran 1173 to 1262 (A). The Kantō stay is `12XX/`: "in the thirteenth century", no end. Kyōto from 1496 (B, open end; Rennyo has no entity). Kantō is a region place. Short page.

## Nichiren Buddhism (Nichiren-Buddhism.md)

- Title: Nichiren Buddhism
- Description: The Lotus Sūtra movement founded by Nichiren in Kamakura Japan, with its temples in the Kantō and in Kyōto.
- Claims: nichiren-buddhism.branch-of.tiantai, nichiren.founder-of.nichiren-buddhism, nichiren-buddhism.active-at.kanto, nichiren-buddhism.active-at.kyoto
- Sources: eor-buddhism-japan (preamble: "Buddhism in the Mid-Heian and Kamakura (1192–1333) Periods / Kamakura Buddhisms", "Buddhism in the Muromachi and Tokugawa Periods / Developments in other newer lineages"), eor-buddhism-overview (preamble: "Buddhism as Cultural Religion / The preeminence of practice")
- Links: [[nichiren]], [[tiantai]], [[jodo-shinshu]], [[kanto]], [[kyoto]]
- Notes: The descent from Tendai is C: attribute it ("eor-buddhism-japan places Nichiren within…" or as the passage words it). Kantō in the 14th century (B); Kyōto 1530 to 1539 (A; the Lotus leagues and their destruction in 1536, if the passage names them). Nichiren's own dates are not claims; do not give them. Short page.

## Vajrayāna (Vajrayana.md)

- Title: Vajrayāna
- Description: Tantric Buddhism, from the monastic universities of Pāla India to Tang Chang'an and Pagan.
- Claims: vajrayana.branch-of.mahayana, vajrayana.active-at.odantapuri, vajrayana.active-at.nalanda, vajrayana.active-at.vikramasila, vajrayana.active-at.chang-an, vajrayana.active-at.pagan, tibetan-buddhism.branch-of.vajrayana, shingon.branch-of.vajrayana
- Sources: eor-buddhism-india (preamble: "Tantric Innovations / Varieties of Tantra", "Tantric Innovations / Tantra and the high tradition", "The High Tradition and the Universities"), eor-buddhism-tibet (preamble: "Tibetan Buddhist Beginnings"), eor-buddhism-schools-chinese (preamble), eor-buddhism-southeast-asia (preamble: "Early Development"), eor-buddhism-overview (preamble)
- Links: [[mahayana]], [[tibetan-buddhism]], [[shingon]], [[odantapuri]], [[nalanda]], [[vikramasila]], [[chang-an]], [[pagan]]
- Notes: The Indian universities first: Odantapurī from about 760 to the 11th century, Nālandā about 675 to 1197, Vikramaśīla about 800 to 1203 (the end dates are the Turkish raids; say so only as the source does). Chang'an 716 to the 800s is the esoteric masters of the Tang (Śubhakarasiṃha, Vajrabodhi, Amoghavajra have no entity; name them without links); Kūkai's training there belongs on [[shingon]]. Pagan 10th to 11th century. Tell the Tibetan and Japanese branches in a sentence each and link. eor-tantrism-hindu is about Hindu tantra: do not use it here.

## Tibetan Buddhism (Tibetan-Buddhism.md)

- Title: Tibetan Buddhism
- Description: Buddhism in Tibet from the founding of Samye to the Sakya hierarchs at the Mongol court and the Gelug monasteries of Lhasa.
- Claims: tibetan-buddhism.branch-of.vajrayana, padmasambhava.active-at.samye, tibetan-buddhism.active-at.samye, tibetan-buddhism.active-at.dunhuang, chan-zen.active-at.samye, tibetan-buddhism.active-at.sakya, tibetan-buddhism.active-at.khanbaliq, tibetan-buddhism.active-at.lhasa
- Sources: eor-buddhism-tibet (preamble: "Tibetan Buddhist Beginnings", "Decline and Renaissance", "Later Developments", "Monastic Institutions and Education"), eor-buddhism-mongolia (preamble), eor-buddhism-china (preamble: "Dynasties of Non-Han Rule"), eor-buddhism-central-asia (preamble), eor-councils-buddhist (preamble: "Other Ancient Councils / The Lhasa council in Tibet"), eor-buddhism-overview (preamble: "Buddhism as Cultural Religion / The period of transition")
- Links: [[vajrayana]], [[padmasambhava]], [[chan-zen]], [[samye]], [[dunhuang]], [[sakya]], [[khanbaliq]], [[lhasa]]
- Notes: Branch of Vajrayāna is B. Samye from about 779 (A, open end); Padmasambhava there is C/tradition, so attribute it. Dunhuang 780s to 800s (Tibetan rule). The Samye debate links [[chan-zen]]. Sakya from 1073 (open end), Khanbaliq 1260 to 1368 (the Yuan court; ʼPhags-pa has no entity), Lhasa from 1419 (A, open end; Tsongkhapa and the Gelug have no entity, name them without links). The four orders are not schools in the graph. Mongolia after 1368 (Altan Khan, Höhhot) has no place or stay: it may be told from eor-buddhism-mongolia but states no dated stay. Stop at about 1600.

## Shingon (Shingon.md)

- Title: Shingon
- Description: The esoteric school Kūkai brought from Chang'an to Japan, with its centres on Mount Kōya, in Kyōto and at Nara.
- Claims: shingon.branch-of.vajrayana, kukai.founder-of.shingon, kukai.active-at.chang-an, shingon.active-at.kyoto, shingon.active-at.mount-koya, shingon.active-at.nara
- Sources: eor-buddhism-japan (preamble: "Buddhism in the Nara and Early Heian Periods / Shingon lineages", "Buddhism in the Mid-Heian and Kamakura (1192–1333) Periods / Ritual knowledge, transmission, and the increasing prominence of esoteric Buddhist lineages", "Buddhism in the Muromachi and Tokugawa Periods / Changes in the Kenmitsu lineages"), eor-buddhism-schools-chinese (preamble), eor-buddhism-overview (preamble)
- Links: [[kukai]], [[vajrayana]], [[tiantai]], [[chang-an]], [[kyoto]], [[mount-koya]], [[nara]]
- Notes: Kūkai is founder (A) and studied at Chang'an 804 to 806 (B). Kyōto 822 to the 13th century rests on Daigoji, since eor-buddhism-japan never places Tōji in Kyōto: do not cite Tōji for the Kyōto stay. Mount Kōya and Nara run from the 9th to the 15th century. Short page.

## Gaps

- Entities missing from the graph:
  - Persons the pages name without a link: Buddhaghosa (`theravada.active-at.anuradhapura-buddhaghosa` carries his stay on the school), Kumārajīva, Ŭisang, Chinul, Huineng, Tanluan, Hōnen, Rennyo, ʼPhags-pa, Tsongkhapa, Atiśa, Amoghavajra, Eisai and Dōgen.
  - Schools: Jōdo-shū (Hōnen; Jōdo Shinshū's parent in Japan), the Tibetan orders (Nyingma, Kagyu, Sakya, Gelug), Rinzai and Sōtō, and the doctrinal schools Madhyamaka and Yogācāra.
  - Places drafters wanted in Stage C that history lacks: Polonnaruwa, Pegu, Bamiyan, Amarāvatī, Höhhot, Ganden and Sera, Sichuan, Hokuriku.
- Sources missing from the library: no dedicated EoR articles on Chan/Zen, Pure Land, Tiantai, Huayan, Nichiren, Shingon or the Tibetan orders. Every school page rests on the regional and overview articles. The operator could look for EoR or SEP entries on these schools and catalogue them for depth.
- Claims the graph lacks:
  - `chan-zen active-at <a Chinese city>`: no catalogued text ties Chan to a named city (eor-buddhism-schools-chinese, "Modal Traditions").
  - `huayan active-at chang-an` (Fazang's Tang capital): eor-buddhism-schools-chinese, "Systematic Schools", if the passage names it.
  - `tibetan-buddhism active-at` a Mongolian place after 1578: eor-buddhism-mongolia (preamble), once Höhhot is a place.
  - `theravada active-at pagan` from Aniruddha (1044): held; it needs a passage dating his conversion, not his accession (eor-buddhism-southeast-asia, "Burma").
  - `sthaviravada active-at anuradhapura` and `sthaviravada active-at patna` at the third council: held in the library audit.
