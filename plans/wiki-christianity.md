# Wiki plan: christianity

Scope: Hub collection for Christianity from 100 to 1700 CE, in breadth. A landing page and one page for each of the eleven schools the graph holds (the early church, Eastern Orthodoxy, Oriental Orthodoxy and its Coptic, Armenian and Syrian churches, the Church of the East, Roman Catholicism, Lutheranism, the Reformed tradition and Anglicanism), flat in one folder with no spoke. People are record-only: [[paul]], [[origen]], [[martin-luther]] and [[john-calvin]] are linked with `[[id]]`, and [[augustine]] keeps his home article in `platonism/Augustine.md`.

Folder: `apps/site/src/pages/wiki/christianity/`. The `christianity` entity (`data/entities/tradition/christianity.yaml`) has no home article, so the landing page names it in `entity:`, as `islam/index.md` does. The wiki home's "Collections" list and the sidebar are built from the folders (`apps/site/wikiSidebar.ts`), so `wiki/index.md` needs no edit.

Sources: the 19 catalogued keys below. Every locator is `preamble`, the only locator these EoR texts resolve to; the quoted name after it is the heading the passage sits under, for the drafter's search, not a finer locator. `sep-augustine` uses its section numbers (`§1`).

| Page                      | Path                                      | Entity or topic    | Group            | Order |
| ------------------------- | ----------------------------------------- | ------------------ | ---------------- | ----- |
| Christianity              | christianity/index.md                     | christianity       | Overview         | 0     |
| The Early Church          | christianity/Early-Church.md              | early-church       | The Early Church | 10    |
| Eastern Orthodoxy         | christianity/Eastern-Orthodoxy.md         | eastern-orthodoxy  | Eastern Churches | 20    |
| Oriental Orthodoxy        | christianity/Oriental-Orthodoxy.md        | oriental-orthodoxy | Eastern Churches | 30    |
| Coptic Orthodox Church    | christianity/Coptic-Orthodox-Church.md    | coptic-orthodoxy   | Eastern Churches | 40    |
| Armenian Apostolic Church | christianity/Armenian-Apostolic-Church.md | armenian-apostolic | Eastern Churches | 50    |
| Syrian Orthodox Church    | christianity/Syrian-Orthodox-Church.md    | syrian-orthodoxy   | Eastern Churches | 60    |
| Church of the East        | christianity/Church-of-the-East.md        | church-of-the-east | Eastern Churches | 70    |
| Roman Catholicism         | christianity/Roman-Catholicism.md         | roman-catholicism  | Western Churches | 80    |
| Lutheranism               | christianity/Lutheranism.md               | lutheranism        | Western Churches | 90    |
| Reformed Christianity     | christianity/Reformed.md                  | reformed           | Western Churches | 100   |
| Anglicanism               | christianity/Anglicanism.md               | anglicanism        | Western Churches | 110   |

## Christianity (index.md)

- Title: Christianity
- Description: A guide to the Christianity collection, from the early church through the divisions of 431, 451 and 1054 to the Reformation churches.
- Claims: early-church.branch-of.christianity, early-church.closed, eastern-orthodoxy.branch-of.christianity, oriental-orthodoxy.branch-of.christianity, oriental-orthodoxy.splits-from.early-church, church-of-the-east.branch-of.christianity, roman-catholicism.branch-of.christianity, lutheranism.branch-of.christianity, lutheranism.splits-from.roman-catholicism, reformed.branch-of.christianity, reformed.splits-from.roman-catholicism, anglicanism.branch-of.christianity, anglicanism.splits-from.roman-catholicism
- Sources: eor-christianity-overview (preamble: "Early Christianity", "Official establishment of Christianity", "The Christian East", "Reformation Christianity"), eor-eastern-christianity (preamble: "Parallel Historical Developments: East and West", "Division after the Council of Ephesus, 431", "Division After the Council of Chalcedon, 451", "Division Between the Orthodox Church and the Roman Catholic Churches"), eor-christianity-middle-east (preamble: "A Plural Presence")
- Links: every page in the collection, [[christianity]]'s schools by `[[id]]`, [[paul]], [[augustine]]
- Notes: A short map of the collection in three parts, like `islam/index.md`. (1) The early church and its end at Chalcedon in 451 (`early-church.closed`, B). (2) The three divisions in eor-eastern-christianity's own order: after Ephesus 431 (the Church of the East), after Chalcedon 451 (Oriental Orthodoxy), and between Orthodox and Roman Catholic (1054, with the Latin capture of Constantinople in 1204 as the eor-christianity-eastern-europe "Schism and Imperial Contention" account gives it). One or two sentences each, linking the school pages. (3) The Reformation splits from Rome (Lutheran, Reformed, Anglican), linking the three pages. No claims on the `christianity` entity exist; do not date the tradition's start. Stop at 1700.

## The Early Church (Early-Church.md)

- Title: The Early Church
- Description: The undivided church from Paul's missions to the Council of Chalcedon in 451, with its centres at Jerusalem, Rome, Alexandria and Constantinople.
- Claims: early-church.branch-of.christianity, early-church.closed, early-church.active-at.jerusalem, early-church.active-at.rome, early-church.active-at.alexandria, early-church.active-at.carthage, early-church.active-at.hippo, early-church.active-at.milan, early-church.active-at.constantinople, early-church.active-at.ephesus, early-church.active-at.thessalonica, early-church.active-at.corinth
- Sources: eor-paul-apostle (preamble: "From Pharisee to Christian missionary", "The ministry in Asia", "From Corinth to Rome as diplomat and prisoner"), eor-christianity-overview (preamble: "Early Christianity", "Official establishment of Christianity"), eor-christianity-eastern-europe (preamble: "Early Christianity", "Legitimization and the Barbarian Inroads"), eor-christianity-western-europe (preamble: "Beginnings of Christianity in Europe"), eor-papacy (preamble: "First three centuries", "Fourth and fifth centuries"), eor-origen (preamble: "Life"), eor-coptic-church (preamble: "The Catechetical School of Alexandria", "Ecumenical Councils"), eor-augustine-hippo (preamble: "Augustine the Christian", "Final Years"), sep-augustine (§1), eor-eastern-christianity (preamble: "Parallel Historical Developments: East and West")
- Links: [[paul]], [[origen]], [[augustine]], [[jerusalem]], [[rome]], [[alexandria]], [[carthage]], [[hippo]], [[milan]], [[constantinople]], [[ephesus]], [[thessalonica]], [[corinth]], [[caesarea]]
- Notes: The longest page. Order by time: Paul's churches (Thessalonica 49/50, Corinth from 50, Ephesus 52/54), then the second- and third-century centres (Alexandria and Origen, Carthage to 258, Rome), then Constantinople from 330 and Augustine at Milan (387) and Hippo (391/430). Jerusalem's stay ends in the 300s (`00XX/03XX`) and Carthage's in 258 (`02XX/0258`): give those ends as the claims give them, and do not extend either to 451. Only hippo and milan are A; word the B stays as the sources state them. Origen at Caesarea (Maritima) may be told from eor-origen as the source tells it; `early-church.active-at.caesarea` is held, so it is not stated as a stay.

## Eastern Orthodoxy (Eastern-Orthodoxy.md)

- Title: Eastern Orthodoxy
- Description: The Chalcedonian churches of the East, from the old patriarchates and Constantinople to Kiev, Moscow and Mount Athos.
- Claims: eastern-orthodoxy.branch-of.christianity, eastern-orthodoxy.active-at.alexandria, eastern-orthodoxy.active-at.antioch, eastern-orthodoxy.active-at.jerusalem, eastern-orthodoxy.active-at.kiev, eastern-orthodoxy.active-at.novgorod, eastern-orthodoxy.active-at.mount-athos, eastern-orthodoxy.active-at.constantinople, eastern-orthodoxy.active-at.constantinople-ottoman, eastern-orthodoxy.active-at.moscow, eastern-orthodoxy.active-at.moscow-patriarchate
- Sources: eor-eastern-christianity (preamble: "Division After the Council of Chalcedon, 451", "Division Between the Orthodox Church and the Roman Catholic Churches"), eor-christianity-eastern-europe (preamble: "Missions in Conflict", "Schism and Imperial Contention"), eor-christianity-middle-east (preamble: "The Orthodox (Chalcedonian) family"), eor-christianity-overview (preamble: "The Christian culture of Byzantium", "The Christian East")
- Links: [[early-church]], [[roman-catholicism]], [[constantinople]], [[alexandria]], [[antioch]], [[jerusalem]], [[kiev]], [[novgorod]], [[moscow]], [[mount-athos]]
- Notes: The graph has no Orthodox stay at Constantinople between 451 and 1453 (`eastern-orthodoxy.active-at.constantinople-byzantine` is held). The page may tell the Byzantine church from the sources, but must not state a dated stay there before 1453. The 1054 break and the 1204 Latin capture belong here as narrative; the capture is `roman-catholicism.active-at.constantinople-latin`, so link [[roman-catholicism]] for it. Kiev from 988, Moscow 1448 and the patriarchate from 1589.

## Oriental Orthodoxy (Oriental-Orthodoxy.md)

- Title: Oriental Orthodoxy
- Description: The family of churches that rejected the Council of Chalcedon in 451, with its early centres at Alexandria and Antioch.
- Claims: oriental-orthodoxy.branch-of.christianity, oriental-orthodoxy.splits-from.early-church, oriental-orthodoxy.active-at.alexandria-anti-chalcedonian, oriental-orthodoxy.active-at.alexandria, oriental-orthodoxy.active-at.antioch-severus, oriental-orthodoxy.active-at.antioch, oriental-orthodoxy.active-at.etchmiadzin
- Sources: eor-monophysitism (preamble), eor-eastern-christianity (preamble: "Division After the Council of Chalcedon, 451"), eor-christianity-middle-east (preamble: "The Oriental Orthodox family"), eor-coptic-church (preamble: "From Chalcedon to the Arab Conquest")
- Links: [[early-church]], [[coptic-orthodoxy]], [[armenian-apostolic]], [[syrian-orthodoxy]], [[alexandria]], [[antioch]], [[etchmiadzin]]
- Notes: The family page. Tell the Chalcedon dispute once here; the three church pages link back rather than retell it. eor-monophysitism uses "Monophysite"; eor-christianity-middle-east uses "Oriental Orthodox". Say whose term is whose, and that the churches themselves reject "Monophysite" only if a source says so. Severus at Antioch 512 to 518 (A).

## Coptic Orthodox Church (Coptic-Orthodox-Church.md)

- Title: Coptic Orthodox Church
- Description: The church of Egypt, from the catechetical school of Alexandria through the break at Chalcedon and life under Arab rule.
- Claims: coptic-orthodoxy.branch-of.oriental-orthodoxy, coptic-orthodoxy.active-at.alexandria, coptic-orthodoxy.active-at.egypt
- Sources: eor-coptic-church (preamble: "Monasticism", "Missionary Endeavor", "From Chalcedon to the Arab Conquest", "Life in a \"New World Order\""), eor-monophysitism (preamble), eor-christianity-middle-east (preamble: "The Oriental Orthodox family")
- Links: [[oriental-orthodoxy]], [[early-church]], [[alexandria]], [[egypt]]
- Notes: The school of Alexandria before 451 belongs to [[early-church]]; mention it in a sentence and link. `coptic-orthodoxy.active-at.cairo` is held: the move of the patriarchate to Cairo may be told as the source tells it, without a date stated as fact. Short page.

## Armenian Apostolic Church (Armenian-Apostolic-Church.md)

- Title: Armenian Apostolic Church
- Description: The church of Armenia from Gregory the Illuminator's consecration in 314, with its seats at Etchmiadzin and Sis.
- Claims: armenian-apostolic.branch-of.oriental-orthodoxy, armenian-apostolic.opened, armenian-apostolic.active-at.cappadocia, armenian-apostolic.active-at.etchmiadzin, armenian-apostolic.active-at.sis, armenian-apostolic.active-at.etchmiadzin-restored, oriental-orthodoxy.active-at.etchmiadzin
- Sources: eor-armenian-church (preamble: "Historical Development of the Church in Armenia"), eor-eastern-christianity (preamble: "Division After the Council of Chalcedon, 451"), eor-christianity-middle-east (preamble: "The Oriental Orthodox family")
- Links: [[oriental-orthodoxy]], [[cappadocia]], [[etchmiadzin]], [[sis]]
- Notes: Gregory's consecration in 314 was at Caesarea in Cappadocia; link [[cappadocia]], never [[caesarea]] (Caesarea Maritima). Etchmiadzin from about 314 to 484, the catholicosate at Sis to 1441, and Etchmiadzin again from 1441. `armenian-apostolic.opened` is B.

## Syrian Orthodox Church (Syrian-Orthodox-Church.md)

- Title: Syrian Orthodox Church
- Description: The non-Chalcedonian church of Syria, organized by Jacob Baradaeus from 542 and called Jacobite after him.
- Claims: syrian-orthodoxy.branch-of.oriental-orthodoxy, syrian-orthodoxy.opened, syrian-orthodoxy.active-at.antioch
- Sources: eor-monophysitism (preamble), eor-eastern-christianity (preamble: "Division After the Council of Chalcedon, 451"), eor-christianity-middle-east (preamble: "The Oriental Orthodox family")
- Links: [[oriental-orthodoxy]], [[antioch]], [[edessa]]
- Notes: `syrian-orthodoxy.opened` (542) is C: the same article dates the schism to the ordinations of 529/530, and eor-christianity-middle-east puts the family's separation in the fifth century. Give all three and say the date depends on what counts as the start. Use the name "Syrian Orthodox", as the sources do. `syrian-orthodoxy.active-at.edessa` is held. Short page.

## Church of the East (Church-of-the-East.md)

- Title: Church of the East
- Description: The church of the Persian empire, organized at Seleucia-Ctesiphon in 410 and seated at Baghdad from 762 to 1258.
- Claims: church-of-the-east.branch-of.christianity, church-of-the-east.active-at.seleucia-ctesiphon, church-of-the-east.active-at.seleucia-ctesiphon-catholicate, church-of-the-east.active-at.edessa, church-of-the-east.active-at.baghdad, church-of-the-east.active-at.malabar
- Sources: eor-nestorian-church (preamble), eor-eastern-christianity (preamble: "Division after the Council of Ephesus, 431"), eor-christianity-middle-east (preamble: "A Plural Presence")
- Links: [[seleucia-ctesiphon]], [[edessa]], [[baghdad]], [[malabar]], [[early-church]]
- Notes: The source is titled "Nestorian Church"; use "Church of the East" and say once that the EoR calls it Nestorian. Edessa 489 is the closing of the school, not a founding; check the passage before wording it. Malabar has an open start and ends in 1599 (`/1599`); give only the end. Missions to China and Central Asia are not in the graph; the page may tell them from eor-nestorian-church but states no dated stay there.

## Roman Catholicism (Roman-Catholicism.md)

- Title: Roman Catholicism
- Description: The Latin church under the bishop of Rome, from the late antique papacy through Avignon and the Great Schism to the Catholic Reformation.
- Claims: roman-catholicism.branch-of.christianity, roman-catholicism.active-at.rome, roman-catholicism.active-at.rome-late-antique-medieval, roman-catholicism.active-at.constantinople-latin, roman-catholicism.active-at.canterbury, roman-catholicism.active-at.avignon, roman-catholicism.active-at.avignon-schism, roman-catholicism.active-at.rome-continuing
- Sources: eor-papacy (preamble: "Fourth and fifth centuries", "The struggle for independence", "The reform movement", "The height of papal authority", "Decline of the papacy", "The Reformation and Counter-Reformation"), eor-christianity-western-europe (preamble: "Medieval Europe", "Europe in the Reformation"), eor-christianity-overview (preamble: "Christianity in the Middle Ages", "Reformation Christianity"), eor-christianity-eastern-europe (preamble: "Schism and Imperial Contention"), eor-reformation (preamble: "The Catholic Reaction")
- Links: [[early-church]], [[eastern-orthodoxy]], [[lutheranism]], [[reformed]], [[anglicanism]], [[rome]], [[avignon]], [[constantinople]], [[canterbury]]
- Notes: Rome from 366 (Damasus) to 1308, Avignon 1308 to 1377, the rival line at Avignon 1378 to 1417, Rome from 1377. Constantinople 1204 to 1261 is the Latin patriarchate after the Fourth Crusade. Canterbury 1170 is Becket's murder; check what the passage supports before wording it as a stay. Malabar (held) is not stated. End with the Catholic Reformation; stop before 1700.

## Lutheranism (Lutheranism.md)

- Title: Lutheranism
- Description: The church that grew from Martin Luther's protest of 1517 at Wittenberg.
- Claims: lutheranism.branch-of.christianity, lutheranism.splits-from.roman-catholicism, lutheranism.opened, lutheranism.active-at.wittenberg
- Sources: eor-lutheranism (preamble: "History", "Teaching and Worship"), eor-luther-martin (preamble), eor-reformation (preamble: "Controversy over Indulgences", "Beginning of the Reformation")
- Links: [[martin-luther]], [[roman-catholicism]], [[reformed]], [[wittenberg]]
- Notes: `lutheranism.opened` is 31 October 1517 (B); `lutheranism.active-at.wittenberg` is March 1522, Luther's return from the Wartburg. `lutheranism.active-at.wittenberg-reformation` (1522/1536) is held, so no stay runs past 1522 in the graph; the page may tell the later spread as the sources tell it. Luther's own dates are on [[martin-luther]]; cite them only if the page uses them.

## Reformed Christianity (Reformed.md)

- Title: Reformed Christianity
- Description: The Protestant tradition shaped by Zwingli at Zurich and Calvin at Geneva.
- Claims: reformed.branch-of.christianity, reformed.splits-from.roman-catholicism, reformed.active-at.geneva, reformed.active-at.geneva-calvin
- Sources: eor-reformation (preamble: "Huldrych Zwingli", "John Calvin", "European Dimension of the Reformation"), eor-calvin-john (preamble), eor-christianity-western-europe (preamble: "Europe in the Reformation"), eor-papacy (preamble: "The Reformation and Counter-Reformation")
- Links: [[john-calvin]], [[martin-luther]], [[roman-catholicism]], [[lutheranism]], [[geneva]], [[strasbourg]]
- Notes: Geneva 1536 and Calvin's Geneva 1541 to 1564 (both A). Zurich has no place in the graph (removed as unused); Zwingli may be told from eor-reformation without a dated stay. Calvin at Strasbourg 1538 to 1541 is a `john-calvin` claim; link the record rather than restating it as the school's stay.

## Anglicanism (Anglicanism.md)

- Title: Anglicanism
- Description: The Church of England from Henry VIII's break with Rome to the Elizabethan settlement of 1559.
- Claims: anglicanism.branch-of.christianity, anglicanism.splits-from.roman-catholicism, anglicanism.active-at.canterbury, anglicanism.opened, anglicanism.active-at.canterbury-elizabethan
- Sources: eor-anglicanism (preamble: "Early History", "Theology and Church Government"), eor-reformation (preamble: "The Reformation in England", "The Elizabethan settlement", "Puritanism"), eor-christianity-western-europe (preamble: "Europe in the Reformation")
- Links: [[roman-catholicism]], [[reformed]], [[canterbury]]
- Notes: `anglicanism.active-at.canterbury` (1533/1556, Cranmer) is C: say it is uncertain and why, from the audit's reading. `anglicanism.opened` is 1559 (B), the Elizabethan settlement, not 1534; say the sources date the church's settled form to 1559 and tell the 1534 break as the narrative.

## Gaps

- Claims the graph lacks: (1) any claim on `christianity` itself (`opened` is not allowed on a tradition in `data/vocab/predicates.yaml`); (2) an Orthodox stay at Constantinople from 451 to 1453 (`eastern-orthodoxy.active-at.constantinople-byzantine` held); (3) Lutheran and Reformed stays after 1564 (`lutheranism.active-at.wittenberg-reformation` held; Geneva ends at Calvin's death), so at 1600 only Rome and Canterbury show for the West; (4) Church of the East stays in China and Central Asia (no catalogued source dates Zhouzhi or Merv); (5) the other ten held claims of library#29: early-church at Antioch, Caesarea and Edessa, coptic-orthodoxy at Cairo, syrian-orthodoxy at Edessa, church-of-the-east at Mosul, Alqosh, Urmia and the Edessa school, roman-catholicism at Malabar.
- Entities missing from the graph: zurich (place; removed as unused, needed for a Zwingli stay), zwingli and other reformers (persons). None blocks a page.
- Pages out of scope: person pages for Paul, Origen, Luther and Calvin (operator chose schools only, 2026-12-01); their records stand in.
- Sources missing from the library: no source on Christianity in Asia beyond eor-nestorian-church; no catalogued source on the Catholic missions of the 1500s and 1600s.
