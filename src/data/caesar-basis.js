/**
 * Caesar-Grundwortschatz: die häufigen Wörter des Bellum Gallicum,
 * nach Themen in Pakete geordnet. Bedeutungen, Stammformen, Merkhilfen und
 * Reihenfolge sind eigenes Werk (siehe DATEN.md, Abschnitt 4).
 *
 * p = Wortart aller Wörter im Paket, die keine Substantive sind.
 * Eine Zeile pro Wort:  Latein | Formen | Deutsch | Merkhilfe (optional)
 * Die Karten-ID entsteht aus dem lateinischen Wort. Wer es ändert, setzt den
 * Lernstand dieses Wortes zurück. Jedes lateinische Wort darf nur einmal vorkommen.
 */
const CBASIS=[
{id:"heer",p:"Adjektive",t:"Heer und Truppen",s:"Wer bei Caesar kämpft",w:`
exercitus|ūs m|das Heer|exercēre = üben: das geübte Heer
legiō|ōnis f|die Legion|etwa 4000 bis 6000 Mann
cohors|cohortis f|die Kohorte|der zehnte Teil einer Legion
mīles|mīlitis m|der Soldat|Militär
mīlitāris|e|militärisch, Kriegs-|rēs mīlitāris: das Kriegswesen
pedes|peditis m|der Fußsoldat, der Infanterist|pēs, pedis: der Fuß
eques|equitis m|der Reiter; der Ritter|equus: das Pferd
equester|equestris, equestre|Reiter-, zur Reiterei gehörend|proelium equestre: das Reitergefecht
equitātus|ūs m|die Reiterei|nicht mit eques verwechseln
equus|ī m|das Pferd|
imperātor|ōris m|der Feldherr; der Kaiser|bei Caesar immer der Feldherr
lēgātus|ī m|der Legat, der Unterfeldherr; der Gesandte|der Zusammenhang entscheidet
centuriō|ōnis m|der Zenturio, der Hauptmann|centum: hundert
tribūnus|ī m|der Tribun|tribūnus mīlitum: der Militärtribun
dux|ducis m|der Anführer|dūcere: führen
cōpia|ae f|die Menge, der Vorrat; Pl. die Truppen|im Plural fast immer Truppen
auxilium|auxiliī n|die Hilfe; Pl. die Hilfstruppen|auxiliō venīre: zu Hilfe kommen
subsidium|subsidiī n|die Unterstützung, die Reserve|Subsidien
aciēs|aciēī f|die Schlachtreihe; das Heer in Kampfaufstellung|triplex aciēs: in drei Treffen
agmen|agminis n|der Heereszug, die Marschkolonne|agere: in Bewegung setzen
cornū|ūs n|der Heeresflügel; das Horn|ā dextrō cornū: auf dem rechten Flügel
ōrdō|ōrdinis m|die Reihe; der Rang, der Stand|Ordnung
manus|ūs f|die Hand; die Schar|manuell; manūs cōnserere: handgemein werden
hostis|is m|der Feind, der Landesfeind|meist im Plural: hostēs
socius|sociī m|der Verbündete, der Bundesgenosse|sozial, Sozius
`},
{id:"lager",p:"Adjektive",t:"Lager, Waffen, Nachschub",s:"Was ein Heer braucht",w:`
castra|ōrum n|das Lager|nur Plural; castra pōnere: ein Lager aufschlagen
hīberna|ōrum n|das Winterlager|nur Plural; hiems: der Winter
castellum|ī n|das Kastell, der befestigte Stützpunkt|
vāllum|ī n|der Wall, die Palisade|vāllō fossāque mūnīre
fossa|ae f|der Graben|
agger|aggeris m|der Damm, der Belagerungswall|
mūrus|ī m|die Mauer|
porta|ae f|das Tor|Pforte, Portal
turris|is f|der Turm|Akk. turrim, auch turrem
mūnītiō|ōnis f|die Befestigung, die Schanzarbeit|mūnīre: befestigen
opus|operis n|das Werk, die Arbeit; die Befestigungsanlage|nicht mit opus est verwechseln
praesidium|praesidiī n|der Schutz; die Besatzung, der Posten|praesidiō esse: zum Schutz dienen
custōdia|ae f|die Wache, die Bewachung|
vigilia|ae f|die Nachtwache|dē tertiā vigiliā: um die dritte Nachtwache
arma|ōrum n|die Waffen|nur Plural; in armīs esse: unter Waffen stehen
tēlum|ī n|das Geschoss, die Angriffswaffe|tēla conicere: Geschosse werfen
pīlum|ī n|der Wurfspieß|die typische Waffe der Legionäre
signum|ī n|das Zeichen; das Feldzeichen|Signal; signa īnferre: angreifen
impedīmenta|ōrum n|das Gepäck, der Tross|was den Marsch behindert
commeātus|ūs m|der Nachschub, die Zufuhr|commeāre: hin- und hergehen
frūmentum|ī n|das Getreide|
frūmentārius|a, um|zum Getreide gehörig, Getreide-|rēs frūmentāria: die Verpflegung
pābulum|ī n|das Futter|
inopia|ae f|der Mangel, die Not|das Gegenteil von cōpia
praeda|ae f|die Beute|
explōrātor|ōris m|der Kundschafter, der Späher|
`},
{id:"kampf",p:"Adjektive",t:"Krieg und Kampf",s:"Nomina rund um die Schlacht",w:`
bellum|ī n|der Krieg|bellum īnferre: angreifen, mit Krieg überziehen
proelium|proeliī n|das Gefecht, die Schlacht|proelium committere: ein Gefecht beginnen
pūgna|ae f|der Kampf|
impetus|ūs m|der Angriff, der Ansturm|impetum facere in: angreifen
oppūgnātiō|ōnis f|die Bestürmung, der Sturmangriff|
ēruptiō|ōnis f|der Ausfall, der Ausbruch|Eruption
victōria|ae f|der Sieg|
calamitās|ātis f|das Unglück; die Niederlage|Kalamität; beschönigt oft eine Niederlage
caedēs|is f|das Gemetzel, der Mord|
fuga|ae f|die Flucht|in fugam dare: in die Flucht schlagen
vulnus|vulneris n|die Wunde|
mors|mortis f|der Tod|
captīvus|ī m|der Kriegsgefangene|capere: fangen
obsidēs|um m|die Geiseln|Sg. obses; Sicherheit für ein Versprechen
dēditiō|ōnis f|die Kapitulation, die Unterwerfung|in dēditiōnem accipere
dēfectiō|ōnis f|der Abfall, der Aufstand|dēficere: abfallen
supplicium|suppliciī n|die Todesstrafe, die Bestrafung|
servitūs|servitūtis f|die Sklaverei|servus: der Sklave
clāmor|ōris m|das Geschrei|Reklame
tergum|ī n|der Rücken|terga vertere: fliehen
perīculum|ī n|die Gefahr|
timor|ōris m|die Angst, die Furcht|
virtūs|virtūtis f|die Tapferkeit, die Tüchtigkeit|vir: was einen Mann auszeichnet
`},
{id:"angriff",p:"Verben",t:"Angreifen und verteidigen",s:"Verben für das Schlachtfeld",w:`
pūgnāre|pūgnō, pūgnāvī, pūgnātum|kämpfen|
dīmicāre|dīmicō, dīmicāvī, dīmicātum|kämpfen, fechten|
oppūgnāre|oppūgnō, oppūgnāvī, oppūgnātum|angreifen, bestürmen|noch ohne Erfolg
expūgnāre|expūgnō, expūgnāvī, expūgnātum|erobern, erstürmen|mit Erfolg
adorīrī|adorior, adortus sum|angreifen, überfallen|Deponens
circumvenīre|circumveniō, circumvēnī, circumventum|umzingeln; umgehen|circum: ringsum
obsidēre|obsideō, obsēdī, obsessum|belagern|Obsession: von etwas besetzt sein
premere|premō, pressī, pressum|drücken; bedrängen|pressen
pellere|pellō, pepulī, pulsum|schlagen, vertreiben|Puls, Propeller
expellere|expellō, expulī, expulsum|vertreiben, verjagen|
interficere|interficiō, interfēcī, interfectum|töten|
occīdere|occīdō, occīdī, occīsum|töten, niederhauen|langes ī; caedere: fällen
vulnerāre|vulnerō, vulnerāvī, vulnerātum|verwunden|
capere|capiō, cēpī, captum|nehmen, fangen; erobern|captīvus: der Gefangene
occupāre|occupō, occupāvī, occupātum|besetzen, einnehmen|okkupieren
dīripere|dīripiō, dīripuī, dīreptum|plündern|
incendere|incendō, incendī, incēnsum|anzünden, in Brand stecken|
conicere|coniciō, coniēcī, coniectum|werfen, schleudern|in fugam conicere
dēicere|dēiciō, dēiēcī, dēiectum|hinabwerfen; vertreiben|
dēfendere|dēfendō, dēfendī, dēfēnsum|verteidigen; abwehren|defensiv
resistere|resistō, restitī|Widerstand leisten; stehen bleiben|mit Dativ; Résistance
sustinēre|sustineō, sustinuī, sustentum|standhalten, aushalten|impetum sustinēre
prohibēre|prohibeō, prohibuī, prohibitum|abhalten, fernhalten; hindern|mit Abl.: itinere prohibēre
interclūdere|interclūdō, interclūsī, interclūsum|abschneiden, absperren|mit Abl.: frūmentō interclūdere
vincere|vincō, vīcī, victum|siegen; besiegen|vēnī, vīdī, vīcī
superāre|superō, superāvī, superātum|übertreffen; besiegen|super: über
`},
{id:"fuehren",p:"Verben",t:"Das Heer führen",s:"Aufstellen, befestigen, organisieren",w:`
dūcere|dūcō, dūxī, ductum|führen; halten für|in mātrimōnium dūcere: heiraten
addūcere|addūcō, addūxī, adductum|heranführen; veranlassen|hīs rēbus adductī: dadurch veranlasst
dēdūcere|dēdūcō, dēdūxī, dēductum|wegführen, hinabführen|
ēdūcere|ēdūcō, ēdūxī, ēductum|herausführen|cōpiās ē castrīs ēdūcere
perdūcere|perdūcō, perdūxī, perductum|hinführen; (Graben, Mauer) ziehen|
prōdūcere|prōdūcō, prōdūxī, prōductum|vorführen, vorrücken lassen|produzieren
redūcere|redūcō, redūxī, reductum|zurückführen|reduzieren
trādūcere|trādūcō, trādūxī, trāductum|hinüberführen|trāns + dūcere
praeesse|praesum, praefuī|an der Spitze stehen, befehligen|mit Dativ
praeficere|praeficiō, praefēcī, praefectum|an die Spitze stellen|mit Dativ; Präfekt
administrāre|administrō, administrāvī, administrātum|ausführen, leiten|Administration
īnstruere|īnstruō, īnstrūxī, īnstrūctum|aufstellen, ordnen; ausrüsten|aciem īnstruere
collocāre|collocō, collocāvī, collocātum|aufstellen, unterbringen|locus: der Ort
dispōnere|dispōnō, disposuī, dispositum|verteilen, an verschiedenen Stellen aufstellen|disponieren
pōnere|pōnō, posuī, positum|setzen, stellen, legen|Position
cōnstituere|cōnstituō, cōnstituī, cōnstitūtum|aufstellen; beschließen, festsetzen|Konstitution
mūnīre|mūniō, mūnīvī, mūnītum|befestigen, schützen|
armāre|armō, armāvī, armātum|bewaffnen|
comparāre|comparō, comparāvī, comparātum|beschaffen, vorbereiten; vergleichen|
parāre|parō, parāvī, parātum|vorbereiten; beschaffen|parātus: bereit
attribuere|attribuō, attribuī, attribūtum|zuteilen, zuweisen|Attribut
praemittere|praemittō, praemīsī, praemissum|vorausschicken|
mittere|mittō, mīsī, missum|schicken; loslassen|Mission
dīmittere|dīmittō, dīmīsī, dīmissum|wegschicken, entlassen; aufgeben|
remittere|remittō, remīsī, remissum|zurückschicken; nachlassen|
arcessere|arcessō, arcessīvī, arcessītum|herbeiholen, kommen lassen|
ēvocāre|ēvocō, ēvocāvī, ēvocātum|herausrufen, aufbieten|
convocāre|convocō, convocāvī, convocātum|zusammenrufen|
explōrāre|explōrō, explōrāvī, explōrātum|erkunden|explōrātus: sicher, gewiss
exercēre|exerceō, exercuī, exercitum|üben, ausbilden|exerzieren
`},
{id:"marsch",p:"Verben",t:"Marsch und Bewegung",s:"Kommen, gehen, aufbrechen",w:`
īre|eō, iī, itum|gehen|
adīre|adeō, adiī, aditum|herangehen, aufsuchen; angreifen|mit Akkusativ
exīre|exeō, exiī, exitum|hinausgehen, ausziehen|Exitus
redīre|redeō, rediī, reditum|zurückgehen, zurückkehren|
trānsīre|trānseō, trānsiī, trānsitum|hinübergehen, überqueren|Transit
venīre|veniō, vēnī, ventum|kommen|
convenīre|conveniō, convēnī, conventum|zusammenkommen; sich einigen|Konvent
pervenīre|perveniō, pervēnī, perventum|ankommen, gelangen|mit ad oder in
accēdere|accēdō, accessī, accessum|herankommen, hinzukommen|accēdit quod: dazu kommt, dass
cēdere|cēdō, cessī, cessum|weichen, weggehen|
concēdere|concēdō, concessī, concessum|erlauben, zugestehen|Konzession
discēdere|discēdō, discessī, discessum|weggehen, sich entfernen|ab armīs discēdere
excēdere|excēdō, excessī, excessum|hinausgehen, verlassen|Exzess
prōcēdere|prōcēdō, prōcessī, prōcessum|vorrücken|Prozession
succēdere|succēdō, successī, successum|nachrücken; ablösen|Sukzession
ēgredī|ēgredior, ēgressus sum|hinausgehen; von Bord gehen|ex nāvī ēgredī
prōgredī|prōgredior, prōgressus sum|vorrücken, vorwärtsgehen|progressiv
proficīscī|proficīscor, profectus sum|aufbrechen, abmarschieren|Deponens
revertī|revertor, revertī, reversum|zurückkehren|Präsens wie ein Deponens, Perfekt aktiv
sequī|sequor, secūtus sum|folgen|mit Akkusativ; Sequenz
cōnsequī|cōnsequor, cōnsecūtus sum|einholen, erreichen; folgen|konsequent
īnsequī|īnsequor, īnsecūtus sum|verfolgen|
subsequī|subsequor, subsecūtus sum|unmittelbar nachfolgen|
appropinquāre|appropinquō, appropinquāvī, appropinquātum|sich nähern|mit Dativ
ascendere|ascendō, ascendī, ascēnsum|hinaufsteigen, besteigen|
concurrere|concurrō, concurrī, concursum|zusammenlaufen; zusammenstoßen|
occurrere|occurrō, occurrī, occursum|entgegeneilen, begegnen|mit Dativ
fugere|fugiō, fūgī, fugitum|fliehen|
movēre|moveō, mōvī, mōtum|bewegen|castra movēre: das Lager abbrechen
contendere|contendō, contendī, contentum|eilen; kämpfen; sich anstrengen|drei Bedeutungen, auf den Kontext achten
`},
{id:"halt",p:"Verben",t:"Halten, bleiben, anfangen",s:"Vom Haltmachen bis zum Vollenden",w:`
cōnsistere|cōnsistō, cōnstitī|sich aufstellen, haltmachen|
cōnsīdere|cōnsīdō, cōnsēdī, cōnsessum|sich niederlassen, sich lagern|
remanēre|remaneō, remānsī, remānsum|zurückbleiben|
morārī|moror, morātus sum|sich aufhalten; aufhalten, verzögern|Moratorium
hiemāre|hiemō, hiemāvī, hiemātum|überwintern|hiems: der Winter
incolere|incolō, incoluī|bewohnen; wohnen|
tenēre|teneō, tenuī, tentum|halten, festhalten|
continēre|contineō, continuī, contentum|zusammenhalten, festhalten|sē castrīs continēre: im Lager bleiben
retinēre|retineō, retinuī, retentum|zurückhalten, behalten|
obtinēre|obtineō, obtinuī, obtentum|innehaben, behaupten|nicht „erhalten“
pertinēre|pertineō, pertinuī|sich erstrecken; sich beziehen auf|mit ad
patēre|pateō, patuī|sich erstrecken; offen stehen|
dēficere|dēficiō, dēfēcī, dēfectum|abfallen, abtrünnig werden; ausgehen, fehlen|Defizit
dēsistere|dēsistō, dēstitī|aufhören, ablassen|mit Abl.: cōnātū dēsistere
intermittere|intermittō, intermīsī, intermissum|unterbrechen; (Zeit) verstreichen lassen|
coepī|coepisse, coeptum|ich habe angefangen|nur Perfektstamm
inīre|ineō, iniī, initum|hineingehen; beginnen|cōnsilium inīre: einen Plan fassen
īnstituere|īnstituō, īnstituī, īnstitūtum|einrichten; beginnen|Institut
perficere|perficiō, perfēcī, perfectum|vollenden, durchsetzen|Perfekt: vollendet
cōnficere|cōnficiō, cōnfēcī, cōnfectum|fertigstellen, beenden|cōnfectus: erschöpft
efficere|efficiō, effēcī, effectum|bewirken, zustande bringen|Effekt
cōnsūmere|cōnsūmō, cōnsūmpsī, cōnsūmptum|verbrauchen, aufzehren|Konsum
orīrī|orior, ortus sum|entstehen, sich erheben|Orient: wo die Sonne aufgeht
nāscī|nāscor, nātus sum|geboren werden, entstehen|nātus: geboren
`},
{id:"land",p:"Adjektive",t:"Land und Gelände",s:"Orte, Wege, Flüsse",w:`
terra|ae f|das Land, die Erde|
locus|ī m|der Ort, die Stelle|Pl. loca, ōrum n: die Gegend
regiō|ōnis f|die Gegend, das Gebiet|Region
prōvincia|ae f|die Provinz|bei Caesar meist Südgallien
fīnis|is m|die Grenze, das Ende; Pl. das Gebiet|in fīnēs Helvētiōrum
ager|agrī m|der Acker; das Gebiet|Agrar-
continēns|continentis f|das Festland|Kontinent
īnsula|ae f|die Insel|meist Britannien
mōns|montis m|der Berg, das Gebirge|
collis|is m|der Hügel|
iugum|ī n|der Bergrücken; das Joch|sub iugum mittere
silva|ae f|der Wald|
palūs|palūdis f|der Sumpf|
flūmen|flūminis n|der Fluss|fluere: fließen
rīpa|ae f|das Ufer|
vadum|ī n|die Furt, die seichte Stelle|vadō trānsīre
pōns|pontis m|die Brücke|Ponton
mare|maris n|das Meer|
portus|ūs m|der Hafen|
aestus|ūs m|die Flut; die Hitze|
nāvis|is f|das Schiff|nāvis longa: das Kriegsschiff
tempestās|ātis f|das Wetter; der Sturm|
iter|itineris n|der Weg, der Marsch|magnīs itineribus: in Eilmärschen
via|ae f|der Weg, die Straße|
aditus|ūs m|der Zugang|adīre
adventus|ūs m|die Ankunft|Advent
cursus|ūs m|der Lauf; der Kurs|
passus|ūs m|der Schritt, der Doppelschritt|mīlle passūs: eine Meile, etwa 1,5 km
spatium|spatiī n|der Raum, die Strecke; der Zeitraum|spazieren
altitūdō|altitūdinis f|die Höhe; die Tiefe|altus: hoch, tief
magnitūdō|magnitūdinis f|die Größe|
latus|lateris n|die Seite, die Flanke|kurzes a; bilateral
`},
{id:"siedlung",p:"Adjektive",t:"Siedlung, Besitz, Natur",s:"Alltag in Gallien",w:`
oppidum|ī n|die befestigte Stadt|
vīcus|ī m|das Dorf|
aedificium|aedificiī n|das Gebäude, das Gehöft|
domus|ūs f|das Haus|domī: zu Hause; domum: nach Hause
pecus|pecoris n|das Vieh|
pecūnia|ae f|das Geld|ursprünglich der Besitz an Vieh
praemium|praemiī n|die Belohnung|Prämie
īgnis|is m|das Feuer|
sōl|sōlis m|die Sonne|solar
lūx|lūcis f|das Licht|prīmā lūce: bei Tagesanbruch
nātūra|ae f|die Natur, die Beschaffenheit|nātūra locī: die Geländeform
corpus|corporis n|der Körper|
pēs|pedis m|der Fuß|auch Längenmaß, etwa 30 cm
vīta|ae f|das Leben|vital
genus|generis n|die Art; das Geschlecht, die Abstammung|
speciēs|speciēī f|der Anblick, der Anschein|
modus|ī m|die Art, die Weise; das Maß|quem ad modum: wie
nōmen|nōminis n|der Name|
numerus|ī m|die Zahl, die Anzahl|
multitūdō|multitūdinis f|die Menge, die große Zahl|
summa|ae f|die Gesamtheit, das Ganze|summa imperiī: der Oberbefehl
pars|partis f|der Teil; die Seite|ex omnibus partibus: von allen Seiten
rēs|reī f|die Sache, das Ding|passend zum Kontext übersetzen
`},
{id:"staat",p:"Adjektive",t:"Staat und Politik",s:"Macht, Ämter, Recht",w:`
cīvitās|ātis f|der Stamm, der Staat; die Bürgerschaft|bei Galliern meist: der Stamm
populus|ī m|das Volk|populus Rōmānus
nātiō|ōnis f|das Volk, der Volksstamm|
rēs pūblica|reī pūblicae f|der Staat|Republik
pūblicus|a, um|öffentlich, staatlich|
senātus|ūs m|der Senat|
magistrātus|ūs m|das Amt; der Beamte|
prīnceps|prīncipis m|der führende Mann, der Anführer|Prinz; auch: der Erste
prīncipātus|ūs m|die Führung, die Vorherrschaft|
rēx|rēgis m|der König|
rēgnum|ī n|die Königsherrschaft; das Königreich|Orgetorix strebt danach
imperium|imperiī n|der Befehl; die Herrschaft, das Reich|
potestās|ātis f|die Macht; die Möglichkeit|potestātem facere: Gelegenheit geben
auctōritās|ātis f|das Ansehen, der Einfluss|
dīgnitās|ātis f|die Würde, die Stellung|
grātia|ae f|die Beliebtheit, der Einfluss; der Dank|grātiās agere: danken
laus|laudis f|das Lob, der Ruhm|
lībertās|ātis f|die Freiheit|
lēx|lēgis f|das Gesetz|legal
iūs|iūris n|das Recht|Jura
iūs iūrandum|iūris iūrandī n|der Eid, der Schwur|
iniūria|ae f|das Unrecht, die Beleidigung|in + iūs
officium|officiī n|die Pflicht, der Dienst|
beneficium|beneficiī n|die Wohltat, die Gefälligkeit|bene + facere
amīcitia|ae f|die Freundschaft; das Bündnis|
fidēs|fideī f|die Treue, das Vertrauen; der Schutz|fidem dare: sein Wort geben
pāx|pācis f|der Frieden|
mōs|mōris m|die Sitte, der Brauch|Pl. mōrēs: der Charakter
cōnsuētūdō|cōnsuētūdinis f|die Gewohnheit, der Brauch|
`},
{id:"verhandeln",p:"Verben",t:"Verhandeln und beraten",s:"Gesandte, Streit, Beschlüsse",w:`
lēgātiō|ōnis f|die Gesandtschaft|
concilium|conciliī n|die Versammlung|Konzil; ein c
cōnsilium|cōnsiliī n|der Plan, der Rat; der Beschluss|mit s; cōnsilium capere
colloquium|colloquiī n|die Unterredung, das Gespräch|Kolloquium
condiciō|ōnis f|die Bedingung, der Vorschlag|Kondition
contrōversia|ae f|der Streit|Kontroverse
ōrātiō|ōnis f|die Rede|
sententia|ae f|die Meinung; der Antrag, das Urteil|Sentenz
litterae|ārum f|der Brief; die Schrift|im Singular: der Buchstabe
nūntius|nūntiī m|der Bote; die Nachricht|
vōx|vōcis f|die Stimme; das Wort, die Äußerung|
fāma|ae f|das Gerücht; der Ruf|famos
negōtium|negōtiī n|die Aufgabe, das Geschäft|neg + ōtium: keine Muße
causa|ae f|der Grund, die Ursache; der Prozess|causam dīcere: sich vor Gericht verantworten
coniūrāre|coniūrō, coniūrāvī, coniūrātum|sich verschwören|iūrāre: schwören
pollicērī|polliceor, pollicitus sum|versprechen|mit AcI
postulāre|postulō, postulāvī, postulātum|fordern|Postulat
petere|petō, petīvī, petītum|erstreben; bitten; angreifen, aufsuchen|Grundidee: auf etwas zugehen
quaerere|quaerō, quaesīvī, quaesītum|suchen; fragen|ex aliquō quaerere: jemanden fragen
impetrāre|impetrō, impetrāvī, impetrātum|durchsetzen, (durch Bitten) erreichen|
persuādēre|persuādeō, persuāsī, persuāsum|überreden (mit ut); überzeugen (mit AcI)|mit Dativ
cōnsulere|cōnsulō, cōnsuluī, cōnsultum|um Rat fragen (mit Akk.); sorgen für (mit Dat.)|
respondēre|respondeō, respondī, respōnsum|antworten|
agere|agō, ēgī, āctum|tun, handeln; verhandeln|cum Caesare agere: mit Caesar verhandeln
sollicitāre|sollicitō, sollicitāvī, sollicitātum|aufwiegeln, beunruhigen|
licet|licuit|es ist erlaubt|Lizenz
oportet|oportuit|es gehört sich, man muss|mit AcI
opus est|opus fuit|es ist nötig, man braucht|mit Ablativ
`},
{id:"menschen",p:"Adjektive",t:"Menschen und Gefühle",s:"Familie, Charakter, Innenleben",w:`
homō|hominis m|der Mensch|
pater|patris m|der Vater|
frāter|frātris m|der Bruder|Dumnorix ist der frāter des Diviciacus
fīlius|fīliī m|der Sohn|
līberī|ōrum m|die Kinder|nur Plural
adulēscēns|adulēscentis m|der junge Mann; jung|
amīcus|ī m|der Freund|
cliēns|clientis m|der Klient, der Abhängige|Orgetorix bietet viele clientēs auf
animus|ī m|der Geist, der Mut, die Gesinnung|in animō habēre: vorhaben
memoria|ae f|die Erinnerung, das Gedächtnis|memoriā tenēre: im Gedächtnis haben
voluntās|ātis f|der Wille, die Zustimmung|velle: wollen
studium|studiī n|der Eifer, das Interesse|
dīligentia|ae f|die Sorgfalt, die Umsicht|
spēs|speī f|die Hoffnung|in spem venīre: Hoffnung schöpfen
dolor|ōris m|der Schmerz|
labor|ōris m|die Anstrengung, die Arbeit|
opīniō|ōnis f|die Meinung, die Erwartung; der Ruf|
suspīciō|ōnis f|der Verdacht|
ratiō|ōnis f|die Überlegung, die Berechnung; die Art und Weise|rational
fortūna|ae f|das Schicksal, das Glück; Pl. das Vermögen|
cāsus|ūs m|der Fall, der Zufall|cāsū: zufällig
facultās|ātis f|die Möglichkeit, die Gelegenheit|
difficultās|ātis f|die Schwierigkeit|
incommodum|ī n|der Nachteil, der Schaden|beschönigend auch: die Niederlage
salūs|salūtis f|das Wohl, die Rettung|
ūsus|ūs m|der Nutzen; die Erfahrung|
vīs|Akk. vim, Abl. vī f|die Kraft, die Gewalt; Pl. die Streitkräfte|Pl. vīrēs
celeritās|ātis f|die Schnelligkeit|Caesars Markenzeichen
initium|initiī n|der Anfang|initium capere ā: beginnen bei
commūtātiō|ōnis f|die Veränderung, der Umschwung|
mōtus|ūs m|die Bewegung; der Aufstand|
cōnspectus|ūs m|der Anblick; das Blickfeld|in cōnspectū: vor den Augen
`},
{id:"denken",p:"Verben",t:"Denken und wahrnehmen",s:"Danach steht oft ein AcI",w:`
arbitrārī|arbitror, arbitrātus sum|glauben, meinen|Deponens; mit AcI
exīstimāre|exīstimō, exīstimāvī, exīstimātum|einschätzen, meinen|
putāre|putō, putāvī, putātum|glauben, meinen; halten für|
crēdere|crēdō, crēdidī, crēditum|glauben; anvertrauen|Kredit
iūdicāre|iūdicō, iūdicāvī, iūdicātum|urteilen; beurteilen|iūdex: der Richter
sentīre|sentiō, sēnsī, sēnsum|fühlen, merken; meinen|sensibel
intellegere|intellegō, intellēxī, intellēctum|einsehen, verstehen|Intellekt
cōgnōscere|cōgnōscō, cōgnōvī, cōgnitum|erkennen, erfahren; kennenlernen|Perfekt: ich kenne
reperīre|reperiō, repperī, repertum|finden, herausfinden|
scīre|sciō, scīvī, scītum|wissen|
animadvertere|animadvertō, animadvertī, animadversum|bemerken, wahrnehmen|animum advertere
vidēre|videō, vīdī, vīsum|sehen|
vidērī|videor, vīsus sum|scheinen|oft mit NcI
cōnspicere|cōnspiciō, cōnspexī, cōnspectum|erblicken|
perspicere|perspiciō, perspexī, perspectum|durchschauen, deutlich erkennen|Perspektive
audīre|audiō, audīvī, audītum|hören|
exspectāre|exspectō, exspectāvī, exspectātum|erwarten, abwarten|
cōnstat|cōnstitit|es steht fest, es ist bekannt|mit AcI
probāre|probō, probāvī, probātum|für gut befinden, billigen; beweisen|
statuere|statuō, statuī, statūtum|beschließen; aufstellen|Statut
dubitāre|dubitō, dubitāvī, dubitātum|zweifeln; zögern|nōn dubitāre quīn
spērāre|spērō, spērāvī, spērātum|hoffen, erwarten|mit AcI, oft Infinitiv Futur
dēspērāre|dēspērō, dēspērāvī, dēspērātum|die Hoffnung aufgeben, verzweifeln|
cōnfīdere|cōnfīdō, cōnfīsus sum|vertrauen; zuversichtlich sein|mit Dativ oder Ablativ
timēre|timeō, timuī|fürchten, Angst haben|timēre nē: fürchten, dass
verērī|vereor, veritus sum|fürchten, sich scheuen|veritus: aus Furcht
prōvidēre|prōvideō, prōvīdī, prōvīsum|vorhersehen; sorgen für|
neglegere|neglegō, neglēxī, neglēctum|nicht beachten, vernachlässigen|
velle|volō, voluī|wollen|
studēre|studeō, studuī|sich bemühen, streben nach|mit Dativ: novīs rēbus studēre
audēre|audeō, ausus sum|wagen|Semideponens
cōnārī|cōnor, cōnātus sum|versuchen|Deponens
`},
{id:"sagen",p:"Verben",t:"Sagen und befehlen",s:"Reden, melden, auffordern",w:`
dīcere|dīcō, dīxī, dictum|sagen, sprechen; nennen|
inquit|nur diese Form|sagt er, sagte er|in direkter Rede eingeschoben
appellāre|appellō, appellāvī, appellātum|nennen; ansprechen|Appell
docēre|doceō, docuī, doctum|lehren; darlegen, informieren|Dozent
dēmōnstrāre|dēmōnstrō, dēmōnstrāvī, dēmōnstrātum|zeigen, darlegen|
ostendere|ostendō, ostendī, ostentum|zeigen, erklären|ostentativ
prōpōnere|prōpōnō, prōposuī, prōpositum|vor Augen stellen, darlegen; in Aussicht stellen|
prōnūntiāre|prōnūntiō, prōnūntiāvī, prōnūntiātum|bekannt geben, verkünden|
nūntiāre|nūntiō, nūntiāvī, nūntiātum|melden|
dēferre|dēferō, dētulī, dēlātum|überbringen; melden; übertragen|
referre|referō, rettulī, relātum|zurückbringen; berichten|referieren
cōnfirmāre|cōnfirmō, cōnfirmāvī, cōnfirmātum|stärken, ermutigen; versichern|firmus: stark
imperāre|imperō, imperāvī, imperātum|befehlen; (Truppen, Geiseln) anfordern|mit Dativ
iubēre|iubeō, iussī, iussum|befehlen, lassen|mit AcI, nicht mit Dativ
mandāre|mandō, mandāvī, mandātum|übergeben, anvertrauen; auftragen|Mandat; sē fugae mandāre
hortārī|hortor, hortātus sum|auffordern, ermahnen|Deponens
cohortārī|cohortor, cohortātus sum|ermutigen, anfeuern|typisch vor der Schlacht
incitāre|incitō, incitāvī, incitātum|antreiben, erregen|
certiōrem facere|faciō, fēcī, factum|benachrichtigen|wörtlich: jemanden sicherer machen
cūrāre|cūrō, cūrāvī, cūrātum|sorgen für; (machen) lassen|pontem faciendum cūrat: er lässt eine Brücke bauen
permovēre|permoveō, permōvī, permōtum|bewegen, veranlassen; beunruhigen|permōtus: veranlasst durch
perturbāre|perturbō, perturbāvī, perturbātum|in Verwirrung bringen|
perterrēre|perterreō, perterruī, perterritum|heftig erschrecken, einschüchtern|Terror
impedīre|impediō, impedīvī, impedītum|hindern, behindern|pēs: die Füße verwickeln
`},
{id:"geben",p:"Verben",t:"Geben und nehmen",s:"Bringen, übergeben, verlieren",w:`
dare|dō, dedī, datum|geben|
dēdere|dēdō, dēdidī, dēditum|ausliefern|sē dēdere: sich ergeben
trādere|trādō, trādidī, trāditum|übergeben, überliefern|Tradition
tribuere|tribuō, tribuī, tribūtum|zuteilen, zuschreiben|Tribut
accipere|accipiō, accēpī, acceptum|annehmen, empfangen; erfahren|akzeptieren
excipere|excipiō, excēpī, exceptum|aufnehmen, auffangen; ablösen|
recipere|recipiō, recēpī, receptum|aufnehmen, zurückbekommen|sē recipere: sich zurückziehen
ferre|ferō, tulī, lātum|tragen, bringen; ertragen|
afferre|afferō, attulī, allātum|herbeibringen|ad + ferre
cōnferre|cōnferō, contulī, collātum|zusammentragen; vergleichen|sē cōnferre: sich begeben
īnferre|īnferō, intulī, illātum|hineintragen, zufügen|bellum īnferre: Krieg beginnen
perferre|perferō, pertulī, perlātum|überbringen; ertragen|
tollere|tollō, sustulī, sublātum|hochheben; beseitigen|clāmōrem tollere: ein Geschrei erheben
āmittere|āmittō, āmīsī, āmissum|verlieren|
relinquere|relinquō, relīquī, relictum|zurücklassen, verlassen|Relikt
nancīscī|nancīscor, na(n)ctus sum|(zufällig) bekommen, vorfinden|Deponens
potīrī|potior, potītus sum|sich bemächtigen, in seine Gewalt bringen|mit Abl. oder Gen.: imperiō potīrī
merēre|mereō, meruī, meritum|verdienen|
servāre|servō, servāvī, servātum|bewahren, retten|konservieren
comprehendere|comprehendō, comprehendī, comprehēnsum|ergreifen, festnehmen; begreifen|
abdere|abdō, abdidī, abditum|verbergen|sē in silvās abdere
occultāre|occultō, occultāvī, occultātum|verstecken|okkult
attingere|attingō, attigī, attāctum|berühren; grenzen an|tangere: berühren
augēre|augeō, auxī, auctum|vergrößern, vermehren|Auktion
minuere|minuō, minuī, minūtum|verringern|minus: weniger
complēre|compleō, complēvī, complētum|anfüllen|komplett
coniungere|coniungō, coniūnxī, coniūnctum|verbinden, vereinigen|Konjunktion
dīvidere|dīvidō, dīvīsī, dīvīsum|teilen, trennen|Gallia est omnis dīvīsa …
dēligere|dēligō, dēlēgī, dēlēctum|auswählen|
convertere|convertō, convertī, conversum|umwenden, umkehren|signa convertere: kehrtmachen
committere|committō, commīsī, commissum|zustande bringen; anvertrauen; zulassen|proelium committere: ein Gefecht beginnen
`},
{id:"sein",p:"Verben",t:"Sein, haben, können",s:"Die unverzichtbaren Verben",w:`
esse|sum, fuī|sein|
abesse|absum, āfuī|abwesend sein, entfernt sein|
adesse|adsum, affuī|da sein; helfen|
dēesse|dēsum, dēfuī|fehlen|mit Dativ
posse|possum, potuī|können|plūrimum posse: am meisten Einfluss haben
habēre|habeō, habuī, habitum|haben; halten für|
dēbēre|dēbeō, dēbuī, dēbitum|müssen; schulden|nōn dēbēre: nicht dürfen
facere|faciō, fēcī, factum|machen, tun|
fierī|fīō, factus sum|werden, geschehen; gemacht werden|Passiv zu facere
gerere|gerō, gessī, gestum|führen, ausführen|bellum gerere: Krieg führen
accidere|accidō, accidī|sich ereignen, zustoßen|accidit ut: es geschieht, dass
cōgere|cōgō, coēgī, coāctum|zusammenbringen; zwingen|
cōnsuēvī|cōnsuēscere, cōnsuētum|ich bin gewohnt, ich pflege|Perfekt mit Präsensbedeutung
patī|patior, passus sum|leiden, erdulden; zulassen|Passion, Patient
ūtī|ūtor, ūsus sum|gebrauchen, benutzen|mit Ablativ
valēre|valeō, valuī|stark sein, Einfluss haben|
praestāre|praestō, praestitī|übertreffen; leisten, zeigen|praestat: es ist besser
labōrāre|labōrō, labōrāvī, labōrātum|sich anstrengen; in Not sein|
`},
{id:"adj1",p:"Adjektive",t:"Adjektive: Eigenschaften",s:"Menschen und Lagen beschreiben",w:`
bonus|a, um|gut|melior, optimus
fortis|e|tapfer, stark|die Belger sind die fortissimī
fīrmus|a, um|stark, fest|
gravis|e|schwer; ernst, bedeutend|gravierend
levis|e|leicht; unbedeutend|
nōbilis|e|vornehm, berühmt|
potēns|potentis|mächtig|Potenz
cupidus|a, um|begierig|mit Genitiv: bellandī cupidus
parātus|a, um|bereit, entschlossen|ad omnia parātus
imperītus|a, um|unerfahren|mit Genitiv
barbarus|a, um|fremd, unzivilisiert|Subst.: der Nichtrömer
incolumis|e|unversehrt, wohlbehalten|
tūtus|a, um|sicher, geschützt|
expedītus|a, um|kampfbereit, ohne Gepäck; ungehindert|Gegenteil: impedītus
idōneus|a, um|geeignet, passend|ad + Akk. oder Dativ
opportūnus|a, um|günstig, gelegen|opportun
commodus|a, um|bequem, günstig|kommod
aequus|a, um|eben; gleich; gerecht, günstig|
inīquus|a, um|uneben; ungünstig; ungerecht|in + aequus
necessārius|a, um|notwendig; eng verbunden|Subst.: der Verwandte
similis|e|ähnlich|mit Genitiv oder Dativ
pār|paris|gleich, ebenbürtig|Paar
commūnis|e|gemeinsam|Kommune
perpetuus|a, um|ununterbrochen, dauerhaft|Perpetuum mobile
repentīnus|a, um|plötzlich, unerwartet|
praesēns|praesentis|anwesend, gegenwärtig|Präsens
certus|a, um|sicher, bestimmt|
mātūrus|a, um|reif; frühzeitig|Matura
`},
{id:"adj2",p:"Adjektive",t:"Adjektive: Größe und Lage",s:"Wie groß, wo, der wievielte",w:`
magnus|a, um|groß, bedeutend|maior, maximus
parvus|a, um|klein, gering|minor, minimus
altus|a, um|hoch; tief|
longus|a, um|lang|
lātus|a, um|breit, weit|langes ā; nicht latus: die Seite
angustus|a, um|eng, schmal|Angst
apertus|a, um|offen, ungedeckt|ab latere apertō: an der ungeschützten Flanke
medius|a, um|der mittlere, mitten in|in mediō colle: mitten auf dem Hügel
summus|a, um|der höchste, der oberste|in summō colle: oben auf dem Hügel
extrēmus|a, um|der äußerste, der letzte|
ultimus|a, um|der entfernteste, der letzte|
īnferior|īnferius, īnferiōris|der untere, unterlegen|
superior|superius, superiōris|der obere; der frühere; überlegen|superiōre annō: im Vorjahr
ulterior|ulterius, ulteriōris|jenseitig, weiter entfernt|Gallia ulterior
prior|prius, priōris|der frühere, der vordere|
posterus|a, um|der folgende|posterō diē: am nächsten Tag
proximus|a, um|der nächste; der letzte|mit Dativ: proximī Germānīs
fīnitimus|a, um|benachbart; Subst. der Nachbar|fīnis: die Grenze
propinquus|a, um|nahe; Subst. der Verwandte|
dexter|dextra, dextrum|rechts, der rechte|
novus|a, um|neu|rēs novae: der Umsturz
vetus|veteris|alt|Veteran
crēber|crēbra, crēbrum|zahlreich, häufig|
multī|ae, a|viele|plūrēs, plūrimī
paucī|ae, a|wenige|
complūrēs|complūra, complūrium|mehrere, ziemlich viele|
nōnnūllī|ae, a|einige|nōn + nūllus: nicht keine
reliquus|a, um|übrig|reliquī: die Übrigen
tōtus|a, um|ganz|Gen. tōtīus, Dat. tōtī
omnis|e|ganz, jeder; Pl. alle|
tantus|a, um|so groß|tantum: so viel, nur
sōlus|a, um|allein, einzig|nōn sōlum … sed etiam
`},
{id:"pron",p:"Pronomen",t:"Pronomen",s:"Wer, was, welcher",w:`
hic|haec, hoc|dieser (hier)|
ille|illa, illud|jener; der dort|
is|ea, id|dieser; er, sie, es|is, quī: derjenige, der
īdem|eadem, idem|derselbe|idem: dasselbe; identisch
ipse|ipsa, ipsum|selbst, persönlich; gerade|bei Caesar oft: Caesar selbst
suī|sibi, sē|seiner, sich|im AcI: er, sie
suus|a, um|sein, ihr (eigener)|suī: seine Leute
nōs|nostrī, nōbīs|wir, uns|
noster|nostra, nostrum|unser|nostrī: unsere Leute, die Römer
quī|quae, quod|der, welcher|am Satzanfang: und dieser
quis|quid|wer, was|nach sī, nisi, nē, num: jemand
quīcumque|quaecumque, quodcumque|wer auch immer, jeder der|
quisque|quaeque, quidque|jeder (einzelne)|
quisquam|quicquam|irgendjemand|in verneinten Sätzen
aliquis|aliquid|irgendjemand, irgendetwas|
aliquī|aliqua, aliquod|irgendein|steht beim Substantiv
ūllus|a, um|irgendein|in verneinten Sätzen
nūllus|a, um|kein|Gen. nūllīus
nēmō|nēminis|niemand|
nihil|undeklinierbar|nichts|nihil posse: nichts ausrichten können
alius|alia, aliud|ein anderer|aliī … aliī: die einen … die anderen
alter|altera, alterum|der andere; der zweite|alter … alter: der eine … der andere
uterque|utraque, utrumque|jeder von beiden, beide|
singulī|ae, a|einzelne, je einer|Singular
`},
{id:"zeit",p:"Zahlen und Zeit",t:"Zahlen und Zeit",s:"Daten, Mengen, Tageszeiten",w:`
ūnus|a, um|einer, ein einziger|Gen. ūnīus
duo|duae, duo|zwei|
trēs|tria|drei|in partēs trēs
quattuor||vier|
quīnque||fünf|
sex||sechs|
octō||acht|
decem||zehn|
duodecim||zwölf|
quīndecim||fünfzehn|
vīgintī||zwanzig|
trīgintā||dreißig|
quadrāgintā||vierzig|
centum||hundert|
mīlle|Pl. mīlia, mīlium n|tausend|mīlia passuum: Meilen
prīmus|a, um|der erste|prīmā lūce: bei Tagesanbruch
secundus|a, um|der zweite; günstig|secundō flūmine: flussabwärts
tertius|a, um|der dritte|
quārtus|a, um|der vierte|
septimus|a, um|der siebte|
decimus|a, um|der zehnte|decima legiō: Caesars Lieblingslegion
annus|ī m|das Jahr|
hiems|hiemis f|der Winter|
diēs|diēī m (f)|der Tag; der Termin|feminin, wenn ein Termin gemeint ist
trīduum|ī n|ein Zeitraum von drei Tagen|trēs + diēs
hōra|ae f|die Stunde|
nox|noctis f|die Nacht|
noctū||nachts, bei Nacht|
tempus|temporis n|die Zeit|Tempus
cottīdiē||täglich|
diū||lange|diūtius: länger
`},
{id:"praep",p:"Kleine Wörter",t:"Präpositionen",s:"Mit Akkusativ oder Ablativ",w:`
ā / ab|+ Abl.|von, von … her|beim Passiv: von jemandem
ad|+ Akk.|zu, an, bei; bis zu|
ante|+ Akk.|vor; Adv. vorher|paucīs ante diēbus
apud|+ Akk.|bei|apud Helvētiōs
contrā|+ Akk.|gegen; Adv. dagegen|Kontra
cum (Präposition)|+ Abl.|mit, zusammen mit|mēcum, sēcum
dē|+ Abl.|von … herab; über; wegen|quā dē causā: deswegen
ē / ex|+ Abl.|aus; seit; infolge von|ūnus ex: einer von
in|+ Akk. / + Abl.|in, nach, gegen (wohin?); in, auf (wo?)|der Kasus entscheidet
inter|+ Akk.|zwischen, unter; während|inter sē: untereinander
intrā|+ Akk.|innerhalb|
ob|+ Akk.|wegen|quam ob rem: deshalb
per|+ Akk.|durch, über … hin|per prōvinciam
post|+ Akk.|nach, hinter; Adv. danach|
praeter|+ Akk.|außer, an … vorbei|
prō|+ Abl.|für; anstelle von; im Verhältnis zu|prō multitūdine hominum
prope|+ Akk.|nahe bei; Adv. beinahe|propius: näher
propter|+ Akk.|wegen|
sine|+ Abl.|ohne|
sub|+ Akk. / + Abl.|unter; (zeitlich) gegen|sub occāsum sōlis: gegen Sonnenuntergang
trāns|+ Akk.|jenseits, über … hinüber|trāns Rhēnum
causā|+ Gen. (nachgestellt)|wegen, um … zu|mit Gerundium: bellandī causā
`},
{id:"konj",p:"Kleine Wörter",t:"Konjunktionen",s:"Sie bauen die langen Sätze",w:`
et||und, auch|et … et: sowohl … als auch
-que|angehängt|und|steht hinter dem zweiten Wort
atque / ac||und, und auch; als, wie (nach Ausdrücken des Vergleichs)|
aut||oder|aut … aut: entweder … oder
neque / nec||und nicht, aber nicht|neque … neque: weder … noch
sed||aber, sondern|
at||aber, dagegen|leitet oft einen Gegenschlag ein: At barbarī …
autem|nachgestellt|aber, jedoch|steht an zweiter Stelle
tamen||dennoch, trotzdem|
vērō|nachgestellt|aber; in der Tat|
nam||denn, nämlich|am Satzanfang
enim|nachgestellt|nämlich, denn|an zweiter Stelle
itaque||daher, deshalb|
cum (Konjunktion)|+ Ind. / + Konj.|als, wenn; weil, obwohl|mit Konjunktiv: als, nachdem, weil, obwohl
cum … tum||sowohl … als auch besonders|
ut|+ Konj. / + Ind.|dass, damit, sodass; (mit Ind.) wie, sobald|
nē|+ Konj.|dass nicht, damit nicht|nach Verben des Fürchtens: dass
nēve / neu|+ Konj.|und dass nicht, und damit nicht|
quīn|+ Konj.|dass, dass nicht|nach verneintem Zweifeln
quod||weil; dass|auch Relativpronomen: das, was
quod sī||wenn aber, wenn nun|
proptereā quod||deswegen weil|
quoniam||da ja, weil ja|
sī||wenn, falls; ob|
nisi||wenn nicht; außer|
etsī||auch wenn, obwohl|
sīve … sīve||sei es … sei es, entweder … oder|auch: seu … seu
dum|+ Ind. / + Konj.|während, solange; bis|
ubi||wo; sobald|ubi prīmum: sobald
priusquam||bevor|
`},
{id:"adv",p:"Kleine Wörter",t:"Adverbien",s:"Wann, wo, wie",w:`
iam||schon, bereits; jetzt|nōn iam: nicht mehr
tum||damals, dann|
interim||inzwischen|Interims-
posteā||später, danach|
prīmum||zuerst, zum ersten Mal|quam prīmum: möglichst bald
simul||zugleich, gleichzeitig|simultan
subitō||plötzlich|
saepe||oft|saepius: öfter
plērumque||meistens|
rūrsus||wieder, wiederum|
celeriter||schnell|
proximē||zuletzt, vor Kurzem|
ibi||dort|
inde||von dort; darauf|
hūc||hierher|
eō||dorthin; (beim Komparativ) desto|quō … eō: je … desto
quō||wohin; (mit Konj.) damit umso|
quā||wo, auf welchem Weg|
undique||von allen Seiten|
longē||weit; bei Weitem|longē nōbilissimus: bei Weitem der Vornehmste
lātē||weit und breit|
suprā||oben, weiter oben|suprā dēmōnstrāvimus
ūnā||zusammen, gemeinsam|ūnā cum
circiter||ungefähr|
ferē||fast, ungefähr; in der Regel|
paene||beinahe, fast|
omnīnō||überhaupt, insgesamt|
vix||kaum, mit Mühe|
facile||leicht, mühelos|
ācriter||heftig, hitzig|ācriter pūgnātum est: es wurde heftig gekämpft
mātūrē||früh, rechtzeitig; schnell|
satis||genug, ziemlich|
paulum||ein wenig|
minus||weniger|minimē: am wenigsten, keineswegs
magis||mehr|maximē: am meisten
amplius||mehr, weiter|
quam||als; wie; (mit Superlativ) möglichst|quam maximus: möglichst groß
quantum||wie viel, so weit|
tam||so|
ita||so, auf diese Weise|
sīc||so|
item||ebenso, gleichfalls|
modo||nur; eben erst|nōn modo … sed etiam
nōn||nicht|
quidem|nachgestellt|jedenfalls, zwar|
nē … quidem||nicht einmal|das betonte Wort steht dazwischen
etiam||auch, sogar; noch|
`}
];

/**
 * Notfallmodus: 120 Wörter aus dem Grundwortschatz, nach Wichtigkeit in drei
 * Stufen. Maßstab ist, wie oft ein Wort in den Caesar-Kapiteln der App steht,
 * ergänzt um typische Caesar-Wörter, die in den Auszügen seltener sind.
 * Die Wörter müssen genau so geschrieben sein wie oben.
 */
const CNOTFALL=[
{id:"not1",t:"Stufe 1",s:"Muss sitzen",
 basis:"et, atque / ac, neque / nec, sed, in, ad, ā / ab, ē / ex, cum (Präposition), cum (Konjunktion), ut, quod, sī, quī, is, hic, esse, posse, omnis, magnus",
 caesar:"bellum, hostis, exercitus, legiō, mīles, castra, proelium, cīvitās, fīnis, rēs, homō, causa, flūmen, locus, pars, īnferre, cōnstituere, proficīscī, cōpia, iter"},
{id:"not2",t:"Stufe 2",s:"Kommt ständig vor",
 basis:"aut, dē, nē, nōn, inter, per, autem, enim, nam, itaque, ille, ipse, īdem, suus, reliquus, habēre, facere, dīcere, velle, quam",
 caesar:"populus, imperium, rēgnum, prīnceps, virtūs, genus, numerus, multitūdō, ager, nāvis, eques, equitātus, lēgātus, impetus, gerere, cōnsistere, persuādēre, arbitrārī, iubēre, mittere"},
{id:"not3",t:"Stufe 3",s:"Wenn noch Zeit ist",
 basis:"prō, propter, apud, ob, trāns, tamen, etiam, nisi, ubi, undique, ferē, fierī, vidērī, alius, alter, tōtus, nūllus, quisque, summus, multī",
 caesar:"cōgere, contendere, obtinēre, continēre, pertinēre, prohibēre, cōnficere, praeesse, praestāre, potīrī, cōnārī, exīstimāre, cōgnōscere, occupāre, ūtī, studēre, auctōritās, iniūria, cōnsilium, obsidēs"}
];
