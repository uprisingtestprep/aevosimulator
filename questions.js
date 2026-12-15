const QUESTIONS = [
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Tischlereibetrieb findet auf dem Arbeitsmarkt kaum Gesellen. Welches Argument spricht am stärksten für die Ausbildung eigener Nachwuchskräfte?",
    "options": {
      "A": "Auszubildende verursachen im Betrieb geringere Gesamtkosten als Gesellen und benötigen kaum Betreuung durch Ausbilder.",
      "B": "Der Betrieb spart Rekrutierungskosten, weil Auszubildende von der Kammer kostenfrei vermittelt werden.",
      "C": "Der Betrieb sichert seinen künftigen Fachkräftebedarf und kennt die Auszubildenden bereits aus dem Arbeitsalltag.",
      "D": "Die zuständige Kammer verpflichtet Betriebe ab zehn Beschäftigten zur Ausbildung eigener Nachwuchskräfte im Rahmen der Handwerksordnung."
    },
    "answer": "C",
    "explanation": "Eigene Ausbildung sichert den Fachkräftenachwuchs und erlaubt, Personen schon früh kennenzulernen. Ausbildung verursacht aber Kosten und Betreuungsaufwand, und eine Ausbildungspflicht für Betriebe gibt es nicht.",
    "id": 1
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Kostenart gehört bei einer Kosten-Nutzen-Betrachtung der betrieblichen Ausbildung zu den Personalkosten?",
    "options": {
      "A": "Die Anschaffung eines neuen Lagerregals für die Lagerhaltung des Betriebs.",
      "B": "Die monatliche Miete der Geschäftsräume, in denen auch Kunden bedient werden.",
      "C": "Die Ausbildungsvergütung einschließlich der Sozialversicherungsbeiträge des Ausbildenden.",
      "D": "Die Werbekosten für die Präsentation des Produktsortiments im Internetauftritt des Unternehmens."
    },
    "answer": "C",
    "explanation": "Zu den Personalkosten zählen Vergütung und Arbeitgeberanteile der Auszubildenden. Regal, Miete und Werbung sind allgemeine Betriebskosten, die nicht der Ausbildung zugeordnet werden.",
    "id": 2
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Betrieb rechnet: Gesamtkosten der Ausbildung 18.000 Euro pro Jahr, produktive Erträge der Auszubildenden 11.500 Euro pro Jahr. Wie hoch sind die jährlichen Nettokosten?",
    "options": {
      "A": "6.500 Euro",
      "B": "29.500 Euro",
      "C": "7.500 Euro",
      "D": "11.500 Euro"
    },
    "answer": "A",
    "explanation": "Nettokosten ergeben sich aus Bruttokosten minus Erträgen: 18.000 minus 11.500 sind 6.500 Euro. Die Summe oder der reine Ertragswert beantworten die Frage nicht.",
    "id": 3
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Was versteht man unter den Erträgen der Ausbildung in der Kosten-Nutzen-Rechnung?",
    "options": {
      "A": "Die Ausbildungsvergütung, die der Betrieb im Verlauf der Ausbildung an die Auszubildenden auszahlt.",
      "B": "Die Prüfungsgebühren, die der Betrieb für die Zwischen- und Abschlussprüfung seiner Auszubildenden an die Kammer abführt.",
      "C": "Die Zuschüsse, die die Berufsschule vom Land für den Unterricht der Auszubildenden erhält.",
      "D": "Den Wert der produktiven Arbeitsleistung, die Auszubildende schon während der Ausbildung erbringen."
    },
    "answer": "D",
    "explanation": "Erträge sind der Wert produktiver Leistungen im Betrieb. Die Vergütung und die Prüfungsgebühren sind Kosten, und Zahlungen an die Schule fließen nicht an den Betrieb.",
    "id": 4
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Warum spart ein Betrieb durch Ausbildung häufig Kosten bei der späteren Besetzung von Stellen?",
    "options": {
      "A": "Übernommene Absolventen kennen Betrieb und Abläufe und brauchen kaum Einarbeitung wie externe Bewerber.",
      "B": "Absolventen unterliegen nach der Prüfung einer Bindungsfrist und dürfen den Betrieb zwei Jahre lang nicht wechseln.",
      "C": "Übernommene Absolventen erhalten im ersten Jahr eine Vergütung unterhalb des Tarifs, was Personalkosten spart.",
      "D": "Die Agentur für Arbeit trägt die Gehaltskosten übernommener Absolventen in den ersten zwei Berufsjahren."
    },
    "answer": "A",
    "explanation": "Ehemalige Auszubildende sind eingearbeitet, Fehlbesetzungen werden seltener, und Such- sowie Einarbeitungskosten sinken. Ein Wechselverbot oder staatlich getragene Gehälter gibt es nicht.",
    "id": 5
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welcher Faktor verschärft den Bedarf an eigener Ausbildung in vielen Branchen langfristig am stärksten?",
    "options": {
      "A": "Eine gesetzliche Ausbildungsquote, nach der Betriebe einen festen Anteil ihrer Belegschaft ausbilden müssen.",
      "B": "Der demografische Wandel mit sinkenden Schulabgängerzahlen und vielen altersbedingt ausscheidenden Beschäftigten.",
      "C": "Die Einführung der Mindestausbildungsvergütung, die den Bedarf an Nachwuchs im Betrieb unmittelbar erhöht.",
      "D": "Die Verlängerung der Schulzeit bis zum Abitur, die den Bedarf an Nachwuchskräften in vielen Betrieben deutlich senkt."
    },
    "answer": "B",
    "explanation": "Weniger junge Menschen rücken nach, während geburtenstarke Jahrgänge in Rente gehen. Eine gesetzliche Ausbildungsquote gibt es nicht, und die anderen Faktoren erhöhen den Bedarf nicht.",
    "id": 6
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Betrieb analysiert seine Altersstruktur: 40 Prozent der Fachkräfte gehen in den nächsten acht Jahren in Rente. Welche Folgerung ist für die Personalplanung richtig?",
    "options": {
      "A": "Er kann die Ausbildung zurückstellen, weil der Bedarf durch die Altersstruktur eher sinkt.",
      "B": "Er sollte den Ersatzbedarf erst bei der Verrentung planen, weil sich Ausbildung kurzfristig beginnen lässt.",
      "C": "Er sollte den künftigen Ersatzbedarf einplanen und rechtzeitig Ausbildungsplätze schaffen.",
      "D": "Er sollte den künftigen Bedarf über Leiharbeit decken, weil Ausbildung zu schwer planbar ist."
    },
    "answer": "C",
    "explanation": "Die Altersstruktur zeigt einen steigenden Ersatzbedarf, den man mit Ausbildung abdecken kann. Eine Ausbildung dauert mehrere Jahre und muss früh beginnen, und Leiharbeit ersetzt Ausbildung nicht.",
    "id": 7
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Was bezeichnet der Begriff quantitativer Ausbildungsbedarf?",
    "options": {
      "A": "Die fachlichen und persönlichen Anforderungen, die der Betrieb an künftige Auszubildende bei der Auswahl stellt.",
      "B": "Den Anteil der Ausbildungsvergütung an den gesamten Lohnkosten des Betriebs.",
      "C": "Die Anzahl der Ausbildungsplätze, die der Betrieb in einem Zeitraum für seinen Nachwuchs braucht.",
      "D": "Die Zahl der Prüfungen, die die Kammer in einem Berufsfeld durchführt."
    },
    "answer": "C",
    "explanation": "Quantitativ meint die Zahl der benötigten Nachwuchskräfte. Die Anforderungen an Personen gehören zum qualitativen Bedarf.",
    "id": 8
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Was beschreibt der qualitative Ausbildungsbedarf eines Betriebs?",
    "options": {
      "A": "Wie viele Ausbildungsplätze im kommenden Jahr besetzt werden müssen.",
      "B": "Wie hoch die Ausbildungsvergütung im zweiten Ausbildungsjahr im Vergleich zum ersten Ausbildungsjahr ausfällt.",
      "C": "Welche Kenntnisse, Fertigkeiten und Fähigkeiten die künftigen Fachkräfte im Betrieb mitbringen sollen.",
      "D": "Wie viele Berufsschultage pro Woche im Ausbildungsvertrag vereinbart sind."
    },
    "answer": "C",
    "explanation": "Der qualitative Bedarf betrifft Inhalt und Niveau der gewünschten Qualifikation. Anzahl, Vergütung und Schultage sind andere Planungsgrößen.",
    "id": 9
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Aussage zur Mindestausbildungsvergütung nach dem Berufsbildungsgesetz trifft zu?",
    "options": {
      "A": "Sie gilt für Betriebe mit mehr als 50 Beschäftigten im Handwerk und in der Industrie.",
      "B": "Sie darf durch Vereinbarung im Ausbildungsvertrag zuungunsten des Auszubildenden unterschritten werden.",
      "C": "Sie bleibt in den einzelnen Ausbildungsjahren gleich hoch und wird im Lauf der Ausbildung nicht angepasst.",
      "D": "Sie gilt als Untergrenze und steigt mit jedem Ausbildungsjahr gegenüber dem ersten Jahr an."
    },
    "answer": "D",
    "explanation": "§ 17 BBiG sieht eine angemessene Vergütung vor, die mindestens die gesetzliche Untergrenze erreichen muss und mit den Ausbildungsjahren steigt. Abweichungen zuungunsten des Auszubildenden sind unwirksam.",
    "id": 10
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Tarifvertrag sieht für Auszubildende eine höhere Vergütung vor als die gesetzliche Mindestvergütung. Was gilt für einen tarifgebundenen Betrieb?",
    "options": {
      "A": "Der Betrieb muss mindestens die tarifliche Vergütung zahlen, wenn er und der Auszubildende tarifgebunden sind.",
      "B": "Es gilt die niedrigere gesetzliche Mindestvergütung, weil Gesetze den Tarifverträgen im Rang vorgehen.",
      "C": "Es gilt der Durchschnitt aus tariflicher und gesetzlicher Vergütung, weil beide Quellen gleichrangig sind.",
      "D": "Der Tarifvertrag wirkt für Gesellen und Fachkräfte des Betriebs, Auszubildende bleiben davon unberührt und ungebunden."
    },
    "answer": "A",
    "explanation": "Tarifverträge können Ausbildungsvergütungen verbindlich regeln und liegen oft über dem gesetzlichen Mindestwert. Die gesetzliche Vergütung ist nur die Untergrenze.",
    "id": 11
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Rechtsquelle regelt als Bundesgesetz die Grundlagen der betrieblichen Berufsausbildung in Deutschland?",
    "options": {
      "A": "Das Schulgesetz des jeweiligen Bundeslandes, das den Lehrplan der Betriebe festlegt.",
      "B": "Das Arbeitszeitgesetz, das die Inhalte und die Dauer der betrieblichen Berufsausbildung festlegt.",
      "C": "Das Jugendarbeitsschutzgesetz, das die Ausbildungsinhalte und die Prüfungen der Berufe regelt.",
      "D": "Das Berufsbildungsgesetz (BBiG), für Handwerksberufe ergänzt durch die Handwerksordnung (HwO)."
    },
    "answer": "D",
    "explanation": "BBiG und HwO ordnen die betriebliche Ausbildung bundesweit. Schulgesetze betreffen die Berufsschule, die anderen Gesetze regeln andere Bereiche.",
    "id": 12
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Der Betriebsrat eines Unternehmens und die Geschäftsleitung haben eine Betriebsvereinbarung zur Ausbildung geschlossen. Welche Bedeutung hat sie als Rahmenbedingung?",
    "options": {
      "A": "Sie gilt unmittelbar und zwingend für die Beschäftigten des Betriebs, auch für Auszubildende, soweit der Inhalt sie betrifft.",
      "B": "Sie wirkt erst, wenn die einzelnen Auszubildenden sie persönlich unterschrieben und gegengezeichnet haben.",
      "C": "Sie ersetzt die Ausbildungsordnung des Berufs und macht deren Inhalte im Betrieb des Unternehmens unwirksam.",
      "D": "Sie entfaltet für die Ausbildung eine Empfehlungswirkung ohne Bindung, verbindlich sind im Betrieb Tarifverträge und Gesetze des Bundes."
    },
    "answer": "A",
    "explanation": "Betriebsvereinbarungen wirken nach § 77 BetrVG unmittelbar und zwingend. Sie ersetzen aber keine Ausbildungsordnung.",
    "id": 13
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Maßnahme gehört zu den Werbeinstrumenten, mit denen ein Betrieb gezielt Auszubildende gewinnen kann?",
    "options": {
      "A": "Die Verlängerung der Probezeit, damit sich Bewerber länger im Betrieb bewähren.",
      "B": "Der Eintrag des Betriebs in das Verzeichnis der Berufsausbildungsverhältnisse.",
      "C": "Praktikumsangebote, Tage der offenen Tür und eine Präsenz in sozialen Medien.",
      "D": "Die Meldung offener Plätze an die Berufsschule, die Jugendliche dem Betrieb zuweist."
    },
    "answer": "C",
    "explanation": "Praktika, Einblicke und Auftritte in sozialen Medien erreichen Jugendliche direkt. Eine verlängerte Probezeit und Eintragungen in Verzeichnisse sind keine Werbung, und die Berufsschule weist keine Bewerber zu.",
    "id": 14
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Was bewirkt eine Einstiegsqualifizierung (EQ) vor Beginn einer Ausbildung?",
    "options": {
      "A": "Sie ersetzt die duale Ausbildung des Berufs und führt nach einem Jahr zum Gesellenbrief der zuständigen Kammer im Bezirk.",
      "B": "Jugendliche lernen den Betrieb und den Beruf in einem langen Praktikum kennen, bevor ein Ausbildungsvertrag folgt.",
      "C": "Sie ist ein Studium an einer Hochschule mit betrieblichen Anteilen und einem Bachelorabschluss.",
      "D": "Sie ist ein Fortbildungsabschluss zur Vorbereitung auf die Meisterprüfung im jeweiligen Handwerk."
    },
    "answer": "B",
    "explanation": "Die EQ ist ein betriebliches Langzeitpraktikum zur Berufsorientierung, das teils auf die Ausbildung angerechnet werden kann. Sie ersetzt die Ausbildung nicht.",
    "id": 15
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Betrieb möchte schwächere Bewerber ausbilden, fürchtet aber Lernschwierigkeiten. Welche Unterstützung kann er nutzen?",
    "options": {
      "A": "Ausbildungsbegleitende Hilfen oder Assistierte Ausbildung der Agentur für Arbeit.",
      "B": "Die Verkürzung der Ausbildungszeit um ein Jahr, damit der Betrieb weniger Betreuung leisten muss.",
      "C": "Die Freistellung der Auszubildenden von der Abschlussprüfung bei nachgewiesenen Lernschwierigkeiten.",
      "D": "Die Übernahme der Ausbildungsvergütung durch die zuständige Kammer für die Dauer der Ausbildung."
    },
    "answer": "A",
    "explanation": "Ausbildungsbegleitende Hilfen und die Assistierte Ausbildung stützen Jugendliche mit Förderbedarf. Eine Befreiung von Schule oder Prüfung gibt es dafür nicht.",
    "id": 16
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Folge hat eine hohe Zahl von Abbrechern in der Ausbildung für einen Betrieb in der Regel?",
    "options": {
      "A": "Er erhält die bereits gezahlte Ausbildungsvergütung über einen Ausgleichsfonds der Kammer anteilig erstattet, wenn der Abbruch gemeldet wird.",
      "B": "Er verliert investierte Ausbildungskosten und muss einen Platz neu besetzen, deshalb lohnt sich sorgfältige Auswahl.",
      "C": "Er muss die Ausbildungsvergütung für die verbleibenden Monate der Ausbildung an die Kammer nachzahlen.",
      "D": "Er ist verpflichtet, den Ausbildungsplatz im selben Jahr mit einem Bewerber der Agentur für Arbeit zu besetzen."
    },
    "answer": "B",
    "explanation": "Ein Abbruch bedeutet verlorene Investition und Neubesetzungsaufwand. Eine Erstattung, Nachzahlung oder Pflicht zur Neubesetzung gibt es nicht.",
    "id": 17
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Wer ist zuständige Stelle für die Überwachung der Ausbildung in einem Industrieunternehmen?",
    "options": {
      "A": "Die Handwerkskammer des Kammerbezirks vor Ort.",
      "B": "Das Landesschulamt des Bundeslandes.",
      "C": "Die Bundesagentur für Arbeit vor Ort.",
      "D": "Die Industrie- und Handelskammer (IHK)."
    },
    "answer": "D",
    "explanation": "Die IHK ist für Industrie und Handel zuständig, die Handwerkskammer für Handwerksberufe. Schulamt und Agentur haben andere Aufgaben.",
    "id": 18
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Betrieb bildet erstmals aus. Was erwartet die Kammer als zuständige Stelle von ihm?",
    "options": {
      "A": "Sie prüft Eignung, berät und überwacht die Ausbildung nach dem Berufsbildungsgesetz.",
      "B": "Sie übernimmt den Unterricht im Betrieb selbst und stellt dafür eigene Lehrkräfte.",
      "C": "Sie erstellt den betrieblichen Ausbildungsplan und legt die Inhalte für den Betrieb fest.",
      "D": "Sie entscheidet über die Höhe der Ausbildungsvergütung und setzt sie im Einzelfall fest."
    },
    "answer": "A",
    "explanation": "Die zuständige Stelle berät, überwacht und prüft. Sie unterrichtet nicht im Betrieb, erstellt keinen Ausbildungsplan und legt keine Vergütung fest.",
    "id": 19
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welcher Vorteil entsteht durch ein positives Ausbildungsimage des Betriebs (Employer Branding)?",
    "options": {
      "A": "Der Betrieb darf Ausbildungsplätze ohne Ausschreibung vergeben, weil sein Ruf genügt.",
      "B": "Der Betrieb kann die Vergütung unter den Tarif senken, weil Bewerber das gute Image honorieren.",
      "C": "Der Betrieb erhält höhere staatliche Zuschüsse, weil das Image als Förderkriterium gilt.",
      "D": "Der Betrieb gewinnt es leichter, geeignete Bewerber zu erhalten und Beschäftigte zu halten."
    },
    "answer": "D",
    "explanation": "Ein gutes Image erhöht die Attraktivität als Arbeitgeber. Pflichten wie Vergütung und Vertragseintragung bleiben unberührt.",
    "id": 20
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Aussage zur Verbundausbildung ist im Zusammenhang mit dem Ausbildungsbedarf richtig?",
    "options": {
      "A": "Sie ist Großkonzernen mit mehr als 500 Beschäftigten vorbehalten, kleinere Betriebe dürfen sich daran nicht beteiligen oder anschließen.",
      "B": "Sie ersetzt für die Auszubildenden den Besuch der Berufsschule, sobald mehrere Betriebe beteiligt sind.",
      "C": "Sie ist für Berufe vorgesehen, deren Ausbildung nicht durch eine Ausbildungsordnung geregelt wird.",
      "D": "Betriebe können sich zusammenschließen, wenn ein Betrieb allein nicht alle Inhalte der Ausbildungsordnung vermitteln kann."
    },
    "answer": "D",
    "explanation": "Im Verbund ergänzen sich Betriebe, damit alle Inhalte vermittelt werden. Die Größe spielt keine Rolle, und die Berufsschule bleibt Pflicht.",
    "id": 21
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Tatsache spricht dafür, dass sich Ausbildung auch bei zunächst negativer Nettokostenbilanz langfristig lohnen kann?",
    "options": {
      "A": "Die Auszubildenden sind vertraglich verpflichtet, nach der Prüfung zwei Jahre im Betrieb zu bleiben.",
      "B": "Der Betrieb spart spätere Kosten für Personalsuche, Einarbeitung und Fehlbesetzungen.",
      "C": "Die Nettokosten mindern steuerlich den Gewinn so stark, dass die Ausbildung sofort rentabel ist.",
      "D": "Die Ausbildungsvergütung wird nach dem ersten Jahr von der Kammer übernommen."
    },
    "answer": "B",
    "explanation": "Entscheidend ist die langfristige Betrachtung: Eigener Nachwuchs senkt Rekrutierungs- und Einarbeitungskosten. Eine Bleibepflicht nach der Prüfung wäre unzulässig.",
    "id": 22
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Eine Auszubildende bringt bereits im zweiten Lehrjahr Kundenaufträge selbstständig zum Abschluss. Wie wirkt sich das in der Kosten-Nutzen-Rechnung aus?",
    "options": {
      "A": "Die Aufträge erhöhen die Bruttokosten der Ausbildung, weil sie zusätzliches Material verbrauchen.",
      "B": "Der Wert der Leistungen wird nicht verrechnet, weil Auszubildende im Betrieb nicht produktiv arbeiten dürfen.",
      "C": "Die Aufträge gelten als Personalkosten und erhöhen damit die Nettokosten der Ausbildung.",
      "D": "Der Wert dieser Leistungen erhöht die Erträge und senkt damit die Nettokosten der Ausbildung."
    },
    "answer": "D",
    "explanation": "Produktive Arbeit im Rahmen der Ausbildung ist ein Ertrag. Auszubildende dürfen im Rahmen des Ausbildungszwecks produktiv mitarbeiten.",
    "id": 23
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Bedingung muss bei der Übertragung von Aufgaben an Auszubildende nach dem Berufsbildungsgesetz beachtet werden?",
    "options": {
      "A": "Die Aufgaben sollen aus Reinigungs- und Botendiensten bestehen, damit Fachkräfte entlastet werden.",
      "B": "Die Aufgaben müssen dem Ausbildungszweck dienen und den körperlichen Kräften der Auszubildenden angemessen sein.",
      "C": "Die Aufgaben müssen so gewählt sein, dass Auszubildende sie nach dem ersten Jahr ohne Aufsicht erledigen und selbst entscheiden.",
      "D": "Die Aufgaben müssen vom Berufsschulunterricht vorgegeben und von der Kammer genehmigt sein."
    },
    "answer": "B",
    "explanation": "§ 14 BBiG verlangt, dass nur Tätigkeiten übertragen werden, die dem Ausbildungszweck dienen. Ausbildungsfremde Dauertätigkeiten sind unzulässig.",
    "id": 24
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "In einem Kleinbetrieb fehlen Personalkapazitäten für die Ausbildung. Welche Lösung passt zur Idee, den Ausbildungsbedarf trotzdem zu decken?",
    "options": {
      "A": "Die Verkürzung der Ausbildung um ein Jahr, damit weniger Betreuung nötig ist.",
      "B": "Eine Kooperation mit einem Bildungsträger oder anderen Betrieben im Ausbildungsverbund.",
      "C": "Die Übertragung der Betreuung an die Berufsschule, die den betrieblichen Teil übernimmt.",
      "D": "Die Einstellung von Auszubildenden ohne Ausbilder, bis sich die Personallage im Betrieb entspannt."
    },
    "answer": "B",
    "explanation": "Der Verbund erlaubt, fehlende Inhalte oder Kapazitäten gemeinsam zu decken. Verkürzung, Verlagerung auf die Schule oder fehlende Ausbilder verstoßen gegen das BBiG.",
    "id": 25
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Rolle spielt der Rahmenlehrplan in diesem Zusammenhang?",
    "options": {
      "A": "Er legt für die Berufsschule fest, welche Inhalte im schulischen Teil der dualen Ausbildung unterrichtet werden.",
      "B": "Er bestimmt die Reihenfolge der Tätigkeiten im betrieblichen Ausbildungsplan des Betriebs.",
      "C": "Er legt die Mindestvergütung für alle Ausbildungsjahre in allen Bundesländern einheitlich und für alle Betriebe verbindlich fest.",
      "D": "Er regelt die Zulassung von Ausbildern und die Anforderungen an ihre pädagogische Eignung."
    },
    "answer": "A",
    "explanation": "Der Rahmenlehrplan wird von den Ländern für die Berufsschule erlassen und mit der Ausbildungsordnung abgestimmt. Der betriebliche Plan folgt dem Ausbildungsrahmenplan.",
    "id": 26
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Unternehmen vergleicht: Fachkraft extern gewinnen oder eigene ausbilden. Was gehört typischerweise zu den Kosten der externen Gewinnung?",
    "options": {
      "A": "Die Berufsschulkosten, die der Staat dem Betrieb für die Auszubildenden jährlich in Rechnung stellt.",
      "B": "Die Prüfungsgebühren für die Abschlussprüfung der Auszubildenden bei der Kammer.",
      "C": "Die Ausbildungsvergütung der Auszubildenden während des ersten Lehrjahrs im Betrieb.",
      "D": "Stellenanzeigen, Auswahlverfahren, eventuell Vermittlungsprovisionen und längere Einarbeitung."
    },
    "answer": "D",
    "explanation": "Externe Rekrutierung verursacht Such-, Auswahl- und Einarbeitungskosten. Die genannten anderen Posten gehören zur Eigenausbildung oder fallen nicht an.",
    "id": 27
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Der Gesamtbetriebsrat vermutet, dass in der Ausbildung vor allem Tätigkeiten ohne Lernwert anfallen. Welche Pflicht des Ausbildenden greift?",
    "options": {
      "A": "Er kann Ausbildungsinhalte kürzen, wenn das Tagesgeschäft es erfordert, und die Kammer nachträglich informieren.",
      "B": "Er muss die Inhalte in beliebiger Reihenfolge vermitteln, wenn sie bis zur Prüfung abgedeckt sind.",
      "C": "Er ist für die Vermittlung der Inhalte nicht zuständig, diese Aufgabe liegt bei der Berufsschule.",
      "D": "Er muss dafür sorgen, dass die Ausbildungsinhalte planmäßig und zeitlich gegliedert vermittelt werden."
    },
    "answer": "D",
    "explanation": "§ 14 Abs. 1 Nr. 1 BBiG verpflichtet zu planmäßiger, sachlich und zeitlich gegliederter Ausbildung. Der Betrieb kann die Pflicht nicht auf die Schule abwälzen.",
    "id": 28
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Förderung kann ein Betrieb in bestimmten Fällen für zusätzliche Ausbildungsplätze erhalten?",
    "options": {
      "A": "Eine Erstattung der Ausbildungsvergütung des ersten Lehrjahres durch die Kammer.",
      "B": "Ein Steuerfreibetrag auf den Gewinn des Betriebs für jeden zusätzlichen Auszubildenden.",
      "C": "Zuschüsse oder Prämien von Land oder Bund, etwa für die Ausbildung benachteiligter Jugendlicher.",
      "D": "Die Übernahme der Berufsschulkosten durch den Betrieb mit Erstattung durch die Agentur für Arbeit."
    },
    "answer": "C",
    "explanation": "Es gibt gezielte Förderprogramme für Ausbildungsplätze, besonders bei Förderbedarf. Erstattungen der Vergütung, Steuerfreibeträge oder eine Übernahme der Berufsschulkosten gehören nicht dazu.",
    "id": 29
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Was versteht man unter einer Ausbildungsquote?",
    "options": {
      "A": "Die Zahl der Berufsschultage pro Ausbildungsjahr.",
      "B": "Den Anteil bestandener Prüfungen an allen Prüfungsteilnehmern der Kammer.",
      "C": "Den Anteil der Auszubildenden an allen Beschäftigten eines Betriebs.",
      "D": "Die Höhe der Ausbildungsvergütung im Verhältnis zum Tarifgehalt."
    },
    "answer": "C",
    "explanation": "Die Ausbildungsquote vergleicht Auszubildende mit der Gesamtbelegschaft. Prüfungsergebnisse und Vergütung messen andere Größen.",
    "id": 30
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welches Merkmal gehört zu einem guten Ausbildungsmarketing für Jugendliche?",
    "options": {
      "A": "Sachliche Informationen in der Fachsprache der Ausbildungsordnung, ergänzt um Hinweise zu Prüfungsmodalitäten und Prüfungsfächern.",
      "B": "Die Beschränkung auf Anzeigen in der Tageszeitung, die vor allem von älteren Lesern gelesen wird.",
      "C": "Klare Informationen über Berufsbild, Verdienst, Entwicklungschancen und Ansprechpartner, in der Sprache der Zielgruppe.",
      "D": "Allgemeine Aussagen zum Betrieb ohne Angaben zu Vergütung und Ansprechpartnern, um niemanden abzuschrecken."
    },
    "answer": "C",
    "explanation": "Zielgruppengerechte, konkrete und transparente Information erreicht Jugendliche. Fachjargon und fehlende Angaben zur Vergütung wirken abschreckend.",
    "id": 31
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Behauptung über die Ausbildungsverpflichtung von Betrieben stimmt?",
    "options": {
      "A": "Betriebe mit mehr als fünf Beschäftigten müssen ausbilden, wenn die Kammer dies verlangt.",
      "B": "Betriebe sind verpflichtet, in festen Abständen mindestens zwei Auszubildende einzustellen und zu melden.",
      "C": "Die Kammer weist den Betrieben Auszubildende nach einem Verteilschlüssel verbindlich zu.",
      "D": "Ausbildung ist freiwillig, ein Betrieb entscheidet selbst, ob er ausbildet, sofern er geeignet ist."
    },
    "answer": "D",
    "explanation": "Es gibt keine allgemeine Ausbildungspflicht. Wer ausbilden will, muss aber als Ausbildungsstätte und mit geeignetem Personal geeignet sein.",
    "id": 32
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Handwerksbetrieb stellt fest, dass Bewerber oft schlechte Schulnoten haben, aber handwerklich begabt sind. Welche Überlegung ist für die Bedarfsplanung sinnvoll?",
    "options": {
      "A": "Die Zeugnisnote ist das maßgebliche Auswahlkriterium, andere Merkmale dürfen nicht berücksichtigt werden.",
      "B": "Neben Noten zählen auch Praktikum, Motivation und Eignung; Unterstützung kann Lücken schließen.",
      "C": "Bewerber mit schwächeren Noten dürfen nach dem Berufsbildungsgesetz nicht ausgebildet werden.",
      "D": "Handwerkliche Begabung ist für die Ausbildungsplanung des Betriebs rechtlich ohne Bedeutung."
    },
    "answer": "B",
    "explanation": "Die Auswahl darf Praxiserfahrung und Eignung einbeziehen. Eine reine Notenpflicht gibt es nicht, und Förderung kann Lücken schließen.",
    "id": 33
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Was ist Ziel der Berufsorientierung in Zusammenarbeit von Betrieb und Schule?",
    "options": {
      "A": "Jugendliche sollen durch Praktika verbindlich an den Betrieb gebunden werden, in dem sie hospitieren.",
      "B": "Betriebe sollen den Schulen die Auswahl der Berufe vorgeben, damit die Nachfrage der Region gedeckt wird.",
      "C": "Jugendliche sollen anhand von Schulnoten einem Beruf zugeteilt werden, den die Agentur für Arbeit festlegt.",
      "D": "Jugendliche lernen Berufe kennen und treffen eine fundierte Entscheidung für einen Ausbildungsberuf."
    },
    "answer": "D",
    "explanation": "Berufsorientierung soll Jugendlichen eine informierte Berufswahl ermöglichen. Eine verbindliche Zuteilung oder Bindung an einen Betrieb ist nicht gemeint.",
    "id": 34
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Wie wirkt sich ein langfristig geplanter Personalentwicklungsweg auf die Bindung von Auszubildenden aus?",
    "options": {
      "A": "Er verpflichtet den Auszubildenden vertraglich, nach der Prüfung mindestens fünf Jahre im Betrieb zu bleiben.",
      "B": "Er ersetzt die Berufsschule, weil der Betrieb die Fortbildungsinhalte selbst vermittelt.",
      "C": "Er erhöht die Ausbildungsvergütung im dritten Jahr verbindlich auf das Niveau von Fachkräften.",
      "D": "Er zeigt Perspektiven wie Fortbildung und Aufstieg und kann so die Bindung nach der Prüfung erhöhen."
    },
    "answer": "D",
    "explanation": "Entwicklungsperspektiven steigern die Attraktivität des Betriebs. Rechtliche Bindungen über Perspektiven hinaus sind nicht möglich.",
    "id": 35
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welcher Zusammenhang gilt zwischen Ausbildungsbedarf und Geschäftsentwicklung?",
    "options": {
      "A": "Er wird jährlich von der Kammer anhand der Betriebsgröße und der Branche verbindlich festgesetzt.",
      "B": "Er richtet sich nach der Zahl der Berufsschulen in der Nähe des Betriebs und nach deren Aufnahmekapazität im jeweiligen Schuljahr.",
      "C": "Er sinkt bei Wachstum und neuer Technik, weil Maschinen den Nachwuchsbedarf des Betriebs verringern.",
      "D": "Wächst der Betrieb oder werden neue Techniken eingeführt, kann sich der quantitative und qualitative Bedarf verändern."
    },
    "answer": "D",
    "explanation": "Wachstum, Digitalisierung und neue Produkte beeinflussen Zahl und Anforderungen der Nachwuchskräfte. Eine feste gesetzliche Größe gibt es nicht.",
    "id": 36
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "In welchem Fall rechnet sich eine Ausbildung typischerweise besonders gut?",
    "options": {
      "A": "Wenn Auszubildende nach der Prüfung den Betrieb verlassen und der Betrieb sofort neue einstellt.",
      "B": "Wenn Auszubildende überwiegend ausbildungsfremde Hilfsarbeiten ausführen und dadurch hohe Erträge erzielen.",
      "C": "Wenn Auszubildende früh produktiv eingesetzt werden und nach der Prüfung im Betrieb bleiben.",
      "D": "Wenn die Betreuungszeit des Ausbilders stark gekürzt wird, damit die Betreuungskosten sinken."
    },
    "answer": "C",
    "explanation": "Hohe Erträge und Übernahme verbessern die Bilanz. Fehlende Betreuung, ausbildungsfremde Arbeiten und der Weggang nach der Prüfung verschlechtern sie.",
    "id": 37
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Rolle hat die Handelskammer im Zusammenhang mit Ausbildungsberatern?",
    "options": {
      "A": "Sie vertreten Auszubildende vor dem Arbeitsgericht, wenn es Streit mit dem Betrieb gibt.",
      "B": "Ausbildungsberater der Kammer beraten Betriebe und überwachen die Durchführung der Ausbildung.",
      "C": "Sie führen die Ausbildung anstelle des Betriebs in einem eigenen Lehrbetrieb der Kammer durch.",
      "D": "Sie legen die Arbeitszeiten der einzelnen Auszubildenden im Betrieb fest und kontrollieren sie."
    },
    "answer": "B",
    "explanation": "Die Beratung und Überwachung gehört zu den Aufgaben der zuständigen Stelle (§ 76 BBiG). Eine Vertretung vor Gericht oder Arbeitszeitplanung gehört nicht dazu.",
    "id": 38
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche der folgenden Daten ist für eine betriebliche Bedarfsanalyse am aussagekräftigsten?",
    "options": {
      "A": "Der Umsatz der letzten Jahre und die Zahl der Neukunden, ohne Angaben zur Belegschaft.",
      "B": "Die Zahl der Berufsschulen im Landkreis und die Höhe der Ausbildungsvergütung bei den Wettbewerbern des Betriebs.",
      "C": "Alter, Qualifikation und geplanter Austritt der aktuellen Beschäftigten sowie die Auftragsentwicklung.",
      "D": "Die Zahl der bestandenen Abschlussprüfungen in der Region im vergangenen Prüfungsjahr."
    },
    "answer": "C",
    "explanation": "Personalstruktur und Geschäftsentwicklung zeigen, wie viele und welche Fachkräfte künftig fehlen. Umsatz, Schulstandorte und regionale Prüfungsergebnisse sagen nichts über den eigenen Personalbedarf aus.",
    "id": 39
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Ausbilder soll dem Geschäftsführer den Nutzen der Ausbildung erklären. Welches Argument ist sachlich tragfähig?",
    "options": {
      "A": "Auszubildende werden im eigenen Betrieb auf die benötigten Anforderungen hin qualifiziert.",
      "B": "Auszubildende dürfen länger arbeiten als Beschäftigte, ohne Zuschläge zu erhalten.",
      "C": "Auszubildende können in Zeiten hoher Auslastung anstelle von Fachkräften eingesetzt werden.",
      "D": "Auszubildende ersparen dem Betrieb die Kosten der Personalsuche, ohne selbst Kosten zu verursachen."
    },
    "answer": "A",
    "explanation": "Passgenaue Qualifizierung ist ein echter Nutzen. Mehrarbeit und ausbildungsfremder Einsatz sind unzulässig, und Betreuung verursacht stets Kosten.",
    "id": 40
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Was zählt zu den indirekten Ausbildungskosten?",
    "options": {
      "A": "Die Ausbildungsvergütung des Auszubildenden im ersten Jahr.",
      "B": "Die Prüfungsgebühren für die Zwischenprüfung, die der Betrieb an die Kammer entrichtet.",
      "C": "Die Zeit, die Ausbilder und Fachkräfte für Anleitung und Betreuung aufwenden.",
      "D": "Der Kaufpreis für die Berufskleidung und die Schutzausrüstung der Auszubildenden."
    },
    "answer": "C",
    "explanation": "Der Betreuungsaufwand ist ein indirekter Kostenfaktor. Vergütung, Gebühren und Kleidung sind unmittelbar zurechenbare Kosten.",
    "id": 41
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Wann ist die Ausbildung in Teilzeit nach dem Berufsbildungsgesetz möglich?",
    "options": {
      "A": "Wenn Auszubildender und Ausbildender dies im Ausbildungsvertrag vereinbaren, zum Beispiel wegen Kinderbetreuung.",
      "B": "Wenn die Berufsschule vorher ausdrücklich zugestimmt und die Teilzeit schriftlich bestätigt hat.",
      "C": "Wenn die Auszubildenden ein berechtigtes Interesse nachweisen, etwa Kinderbetreuung oder die Pflege von Angehörigen.",
      "D": "Wenn der Gesetzgeber für den Beruf eine eigene Teilzeitverordnung erlassen hat, die den Zugang regelt."
    },
    "answer": "A",
    "explanation": "§ 7a BBiG erlaubt Teilzeitberufsausbildung auf Vereinbarung im Vertrag; ein berechtigtes Interesse ist nicht mehr nötig. Die Berufsschule muss nicht zustimmen.",
    "id": 42
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Warum sollte ein Betrieb Rahmenbedingungen wie Tarifvertrag oder Betriebsvereinbarung vor der Planung prüfen?",
    "options": {
      "A": "Weil sie Vergütung, Arbeitszeit und weitere Rechte verbindlich festlegen können, die der Ausbildungsvertrag nicht unterschreiten darf.",
      "B": "Weil sie dem Betrieb erlauben, von geltenden Gesetzen zum Nachteil der Auszubildenden abzuweichen, wenn beide zustimmen.",
      "C": "Weil sie Rechte und Pflichten des Betriebsrats regeln, auf die sich Auszubildende selbst nicht berufen können.",
      "D": "Weil sie für ausgebildete Fachkräfte gelten, während für Auszubildende das Berufsbildungsgesetz maßgeblich ist und keine weiteren Regeln gelten."
    },
    "answer": "A",
    "explanation": "Tarifverträge und Betriebsvereinbarungen setzen Mindeststandards, die auch für Auszubildende relevant sind. Gesetze lassen sich dadurch nicht aushebeln.",
    "id": 43
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welcher Beweggrund spricht für die Ausbildung auch bei schwieriger Bewerberlage?",
    "options": {
      "A": "Der Betrieb erhält für jeden Auszubildenden einen Zuschuss der Kammer zur Vergütung.",
      "B": "Auszubildende sind von der Mitbestimmung durch den Betriebsrat ausgenommen.",
      "C": "Der Betrieb kann Nachwuchs an seine Kultur und Technik heranführen und früh binden.",
      "D": "Der Betrieb kann die Vergütung bei schwacher Auftragslage nach dem ersten Jahr senken."
    },
    "answer": "C",
    "explanation": "Eigene Ausbildung ermöglicht eine frühe Bindung und passgenaue Qualifizierung. Kammerzuschüsse, ein Ausschluss der Mitbestimmung oder einseitige Kürzungen der Vergütung gibt es nicht.",
    "id": 44
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Ausbildungsbetrieb prüft, ob eine Auszubildende mit ausländischem Schulabschluss geeignet ist. Welche Aussage trifft zu?",
    "options": {
      "A": "Ohne deutschen Schulabschluss ist eine Ausbildung nach dem Berufsbildungsgesetz in keinem anerkannten Ausbildungsberuf zulässig.",
      "B": "Für die Eignung zählt die Eignung für den Beruf; ein gleichwertiger Schulabschluss ist nicht zwingend vorgeschrieben.",
      "C": "Ihre Ausbildung ist erst zulässig, wenn die Kammer den ausländischen Abschluss förmlich anerkannt hat.",
      "D": "Sie muss vorher einen Sprachnachweis auf dem Niveau C1 bei der zuständigen Kammer erbracht haben."
    },
    "answer": "B",
    "explanation": "Das BBiG verlangt keinen bestimmten Schulabschluss; der Betrieb entscheidet nach Eignung. Gesetzliche Verbote nach Herkunft gibt es nicht.",
    "id": 45
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Frage steht bei einer Stärken-Schwächen-Analyse zum Ausbildungsangebot im Vordergrund?",
    "options": {
      "A": "Wie hoch die Ausbildungsvergütung im Vergleich zum gesetzlichen Mindestbetrag der Kammer ausfällt?",
      "B": "Wie viele Bewerbungen in der Region im Verhältnis zur Zahl der Ausbildungsplätze eingegangen sind?",
      "C": "Welche Vorteile und Defizite hat der Betrieb im Vergleich zu anderen Ausbildungsbetrieben?",
      "D": "Wie hoch die Gewinnausschüttung an die Gesellschafter im vergangenen Geschäftsjahr ausgefallen ist?"
    },
    "answer": "C",
    "explanation": "Eine Analyse vergleicht eigene Stärken und Schwächen mit Wettbewerbern, um das Angebot zu verbessern. Vergütungshöhe, Bewerberzahlen und Gewinnausschüttung zeigen keine Stärken und Schwächen des Ausbildungsangebots.",
    "id": 46
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welcher Gesichtspunkt betrifft die gesellschaftliche Verantwortung eines Ausbildungsbetriebs?",
    "options": {
      "A": "Er erfüllt damit eine gesetzliche Ausbildungspflicht, die jedem Betrieb ab einer bestimmten Größe auferlegt wird.",
      "B": "Er trägt zur Integration Jugendlicher in den Arbeitsmarkt und zur Sicherung der Fachkräfte der Region bei.",
      "C": "Er übernimmt dadurch einen Teil der Aufgaben von Berufsschule und Kammer in seiner Region.",
      "D": "Er verpflichtet sich dazu, alle Auszubildenden unbefristet zu übernehmen und Arbeitsplätze zu garantieren."
    },
    "answer": "B",
    "explanation": "Ausbildung leistet einen Beitrag zu Beschäftigung und Fachkräftesicherung. Eine Ausbildungspflicht oder eine Übernahmegarantie gibt es nicht.",
    "id": 47
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Wodurch unterscheidet sich eine duale Ausbildung von einer rein schulischen Ausbildung?",
    "options": {
      "A": "Sie findet an zwei Lernorten statt, im Betrieb und in der Berufsschule, mit Ausbildungsvertrag und Vergütung.",
      "B": "Sie findet an einer Hochschule statt und verbindet Vorlesungen mit einem Praxisanteil im Betrieb.",
      "C": "Sie wird in Vollzeitschulen durchgeführt, ohne Ausbildungsvertrag mit einem Betrieb und ohne Vergütung durch diesen.",
      "D": "Sie dauert in den anerkannten Berufen ein Jahr und endet mit einer Prüfung der Berufsschule."
    },
    "answer": "A",
    "explanation": "Dual heißt Betrieb plus Berufsschule mit Vertrag und Vergütung. Vollzeitschulen und Hochschulen sind andere Wege.",
    "id": 48
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Der Betrieb möchte wissen, wie viele Auszubildende er im Folgejahr braucht. Welche Rechnung ist für den quantitativen Ersatzbedarf sinnvoll?",
    "options": {
      "A": "Voraussichtliche Abgänge durch Rente und Fluktuation minus geplante Übernahmen aus der laufenden Ausbildung.",
      "B": "Die Zahl der Bewerbungen des letzten Jahres abzüglich der tatsächlich eingestellten Auszubildenden.",
      "C": "Die Zahl der Auszubildenden des Vorjahres plus die Zahl der geplanten Neueinstellungen von Fachkräften im Betrieb.",
      "D": "Die Gesamtzahl der Beschäftigten mal dem Anteil der Fachkräfte, die älter als 50 Jahre sind."
    },
    "answer": "A",
    "explanation": "Ersatzbedarf entsteht durch ausscheidende Mitarbeiter und wird mit künftigen Absolventen verrechnet. Bewerberzahlen, Vorjahresbestand und Altersanteile ohne Abzug der Übernahmen und der tatsächlichen Abgänge geben ihn nicht an.",
    "id": 49
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Pflicht hat der Ausbildende in Bezug auf Ausbildungsmittel?",
    "options": {
      "A": "Er muss kostenlos die Ausbildungsmittel zur Verfügung stellen, die für Ausbildung und Prüfung nötig sind.",
      "B": "Er darf Werkzeuge und Fachbücher gegen eine monatliche Leihgebühr zur Verfügung stellen.",
      "C": "Er muss Werkzeuge bereitstellen, wenn der Tarifvertrag dies ausdrücklich vorsieht, sonst nicht.",
      "D": "Er muss Ausbildungsmittel für das erste Lehrjahr stellen, danach tragen die Auszubildenden sie selbst und rechnen ab."
    },
    "answer": "A",
    "explanation": "§ 14 Abs. 1 Nr. 3 BBiG verlangt, kostenlos Ausbildungsmittel bereitzustellen. Gebühren sind unzulässig.",
    "id": 50
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Voraussetzung gilt bei der Einstellung Minderjähriger, damit sich die Ausbildung für den Betrieb rechtssicher gestaltet?",
    "options": {
      "A": "Die Unterschrift der Eltern entfällt, sobald der Jugendliche 16 Jahre alt geworden ist.",
      "B": "Der Ausbildungsvertrag muss von den gesetzlichen Vertretern mitunterschrieben werden.",
      "C": "Die Berufsschule muss dem Vertrag zustimmen, bevor er bei der Kammer eingetragen wird.",
      "D": "Der Vertrag kann mündlich geschlossen werden, eine schriftliche Aufzeichnung ist nicht nötig."
    },
    "answer": "B",
    "explanation": "Bei Minderjährigen unterschreiben die gesetzlichen Vertreter mit. Der Vertrag muss zudem schriftlich dokumentiert werden.",
    "id": 51
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Wie lässt sich der Nutzen der Ausbildung für die Region beschreiben?",
    "options": {
      "A": "Sie stabilisiert den lokalen Arbeitsmarkt, verhindert Abwanderung und sichert Fachkräfte vor Ort.",
      "B": "Sie verlagert die Fachkräfteausbildung in Großstädte, weil dort die meisten Berufsschulen angesiedelt sind.",
      "C": "Sie verringert den Fachkräftebedarf der Betriebe vor Ort, weil Absolventen in Großkonzerne wechseln.",
      "D": "Sie macht staatliche Förderprogramme für die Region überflüssig, weil Betriebe alle Kosten tragen."
    },
    "answer": "A",
    "explanation": "Ausbildung bindet junge Menschen an die Region und sichert Fachkräfte. Die anderen Aussagen sind sachlich falsch.",
    "id": 52
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Mit welchem Merkmal lässt sich eine Ausbildungsstätte als geeignet beschreiben?",
    "options": {
      "A": "Sie hat mindestens 20 Beschäftigte und besteht seit mindestens fünf Jahren unter derselben Leitung am Markt.",
      "B": "Sie verfügt über eine Lehrwerkstatt und einen eigenen Schulungsraum, die von der Berufsschule vorab abgenommen und genehmigt wurden.",
      "C": "Art und Einrichtung sind für die Ausbildung geeignet, und das Verhältnis von Auszubildenden zu Fachkräften ist angemessen.",
      "D": "Sie beschäftigt mehr Auszubildende als Fachkräfte, damit sich die Ausbildung für den Betrieb rechnet."
    },
    "answer": "C",
    "explanation": "§ 27 BBiG fordert geeignete Art und Einrichtung und ein angemessenes Verhältnis von Auszubildenden zu Fachkräften. Größe, Bestandsdauer oder Schulungsräume sind keine Kriterien.",
    "id": 53
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Betrieb möchte die Qualität seiner Ausbildung als Wettbewerbsvorteil nutzen. Was ist dazu geeignet?",
    "options": {
      "A": "Die Verkürzung der gesetzlich vorgesehenen Probezeit auf wenige Tage, damit Bewerber schneller zusagen.",
      "B": "Der Verzicht auf die Führung der Ausbildungsnachweise, damit die Auszubildenden mehr Zeit im Betrieb haben und produktiver arbeiten.",
      "C": "Die Befreiung der Auszubildenden vom Berufsschulunterricht, damit der Betrieb mehr Arbeitszeit gewinnt.",
      "D": "Regelmäßige Feedbackgespräche, gute Betreuung und überdurchschnittliche Prüfungsergebnisse zeigen und werben damit."
    },
    "answer": "D",
    "explanation": "Qualität zeigt sich in Betreuung, Feedback und Ergebnissen. Rechtswidrige Verkürzung oder Schulbefreiung wären Verstöße.",
    "id": 54
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Aussage über Auszubildende im Verhältnis zu Fachkräften im Betrieb ist richtig?",
    "options": {
      "A": "Auszubildende dürfen bei Personalengpässen als Ersatz für fehlende Fachkräfte eingesetzt werden.",
      "B": "Auszubildende sollen lernen und werden angeleitet, sie ersetzen keine vollwertigen Fachkräfte.",
      "C": "Auszubildende übernehmen nach dem ersten Jahr die Aufgaben von Fachkräften und entlasten so die Abteilung.",
      "D": "Auszubildende erhalten nach dem ersten Jahr dieselbe Vergütung wie eine Fachkraft in der Abteilung."
    },
    "answer": "B",
    "explanation": "Auszubildende haben einen Lernstatus. Als Ersatz für fehlende Fachkräfte dürfen sie nicht eingeplant werden.",
    "id": 55
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Betrieb schreibt Ausbildungsplätze aus. Welche Angabe ist in einer Stellenanzeige rechtlich unproblematisch?",
    "options": {
      "A": "Gesucht werden Bewerber unter 21 Jahren mit deutscher Staatsangehörigkeit für die Werkstatt.",
      "B": "Beschreibung des Berufs, Anforderungen, Beginn der Ausbildung und Ansprechpartner.",
      "C": "Die Bewerber sollen mindestens 25 Jahre alt sein und über Berufserfahrung verfügen.",
      "D": "Bewerber müssen seit fünf Jahren im Kammerbezirk wohnen und deutsche Muttersprachler sein."
    },
    "answer": "B",
    "explanation": "Sachliche Angaben zu Beruf und Anforderungen sind zulässig. Alter, Geschlecht, Herkunft, Behinderung oder Familienstand dürfen nicht Auswahlkriterium sein (AGG).",
    "id": 56
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Warum fördert der Staat die duale Ausbildung?",
    "options": {
      "A": "Weil sie Betrieben erlaubt, die Ausbildungsvergütung von der Steuer abzusetzen und Beiträge zur Sozialversicherung zu sparen.",
      "B": "Weil sie praxisnahe Qualifikation sichert, Jugendarbeitslosigkeit senkt und den Fachkräftenachwuchs stärkt.",
      "C": "Weil sie Jugendliche früher in den Arbeitsmarkt bringt und dadurch Kosten der Schulen verringert.",
      "D": "Weil sie die Zahl der Studierenden an Hochschulen senken soll und Studiengänge verkürzt."
    },
    "answer": "B",
    "explanation": "Duale Ausbildung gilt als Garant für qualifizierte Fachkräfte und niedrige Jugendarbeitslosigkeit. Steuerabzug oder Schulbefreiung sind keine Förderziele.",
    "id": 57
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Wer trägt grundsätzlich die Kosten der Berufsschule?",
    "options": {
      "A": "Der Auszubildende selbst durch ein Schulgeld, das er an die Berufsschule zahlt.",
      "B": "Der Ausbildungsbetrieb durch eine jährliche Pauschale an die Berufsschule.",
      "C": "Die Kammer aus den Beiträgen ihrer Mitgliedsbetriebe und den Prüfungsgebühren.",
      "D": "Das Land beziehungsweise der Schulträger, nicht der Ausbildungsbetrieb."
    },
    "answer": "D",
    "explanation": "Berufsschule ist öffentliches Schulwesen und wird von Land und Schulträger finanziert. Der Betrieb zahlt aber die Vergütung während der Schulzeit.",
    "id": 58
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Ausbildungsbetrieb erwägt, Auszubildende bei der Berufsschule zu melden. Wer ist dafür grundsätzlich verantwortlich?",
    "options": {
      "A": "Die Kammer meldet die Auszubildenden bei der Berufsschule an und überwacht den Schulbesuch.",
      "B": "Die Schulpflicht endet für Auszubildende mit dem 18. Geburtstag, danach ist der Besuch freiwillig.",
      "C": "Der Ausbildende muss den Auszubildenden zum Berufsschulunterricht anhalten und dafür freistellen.",
      "D": "Der Auszubildende muss sich selbst um die Freistellung kümmern und dafür Urlaub einreichen."
    },
    "answer": "C",
    "explanation": "§ 14 Abs. 1 Nr. 4 BBiG: Der Ausbildende hat Auszubildende zum Besuch der Berufsschule anzuhalten; die Freistellung regelt § 15 BBiG.",
    "id": 59
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welcher Faktor sollte bei der Ausbildungsplatzplanung berücksichtigt werden, um Überlastung der Ausbilder zu vermeiden?",
    "options": {
      "A": "Die Höhe des Jahresumsatzes und die Zahl der Neukunden im Vorjahr.",
      "B": "Die Zahl der Auszubildenden pro Ausbilder und die verfügbare Zeit für Anleitung.",
      "C": "Die Zahl der Berufsschulen im Landkreis und deren Entfernung zum Betrieb des Ausbildenden.",
      "D": "Die Zahl der Bewerbungen, die der Betrieb im Vorjahr erhalten hat."
    },
    "answer": "B",
    "explanation": "Betreuungsrelation und Zeitbudget bestimmen, wie viele Auszubildende sinnvoll betreut werden können.",
    "id": 60
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Was ist ein Ziel der Berufsausbildung nach dem Berufsbildungsgesetz?",
    "options": {
      "A": "Den Auszubildenden auf eine Tätigkeit im Ausbildungsbetrieb zu spezialisieren, damit er dort bleibt.",
      "B": "Die Auszubildenden möglichst früh als Fachkräfte einzusetzen, damit der Betrieb Personalkosten spart und Aufträge annimmt.",
      "C": "Die für die Ausübung einer qualifizierten Tätigkeit notwendigen Fertigkeiten, Kenntnisse und Fähigkeiten zu vermitteln.",
      "D": "Die allgemeine Schulbildung zu ersetzen und den Auszubildenden vom Berufsschulunterricht zu entlasten."
    },
    "answer": "C",
    "explanation": "§ 1 Abs. 3 BBiG: Die Berufsausbildung soll die berufliche Handlungsfähigkeit vermitteln, die für eine qualifizierte Tätigkeit nötig ist.",
    "id": 61
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Eine Bäckerei kann nicht alle Inhalte der Ausbildungsordnung vermitteln, etwa Konditorarbeiten. Welche Lösung ist zulässig?",
    "options": {
      "A": "Ergänzung durch überbetriebliche Ausbildung oder Verbundpartner.",
      "B": "Verzicht auf diese Inhalte, ohne dies mit der Kammer abzusprechen.",
      "C": "Verlagerung der Inhalte in den Berufsschulunterricht des Landes.",
      "D": "Anpassung der Ausbildungsordnung durch den Betrieb selbst."
    },
    "answer": "A",
    "explanation": "Fehlende Inhalte lassen sich über Verbund oder überbetriebliche Ausbildung abdecken. Der Betrieb darf die Ausbildungsordnung nicht selbst ändern.",
    "id": 62
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Aussage über Quereinsteiger und Umschüler ist im Kontext des Fachkräftebedarfs zutreffend?",
    "options": {
      "A": "Sie sind von der betrieblichen Ausbildung gesetzlich ausgeschlossen, weil sie bereits Vorkenntnisse haben.",
      "B": "Sie können eine zusätzliche Quelle für Fachkräfte sein, wenn Betriebe passende Qualifizierungsangebote machen.",
      "C": "Sie dürfen in Berufen ohne Ausbildungsordnung eingesetzt werden, in anerkannten Ausbildungsberufen jedoch nicht.",
      "D": "Sie ersetzen die duale Ausbildung des Betriebs, da sie ihre Qualifikation bereits mitbringen."
    },
    "answer": "B",
    "explanation": "Qualifizierte Quereinsteiger ergänzen das Angebot, besonders bei Fachkräftemangel. Ausgeschlossen sind sie nicht.",
    "id": 63
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Wie wirkt sich Digitalisierung typischerweise auf den qualitativen Ausbildungsbedarf aus?",
    "options": {
      "A": "Neue Kompetenzen wie Datenverständnis und digitale Arbeitsmittel gewinnen an Bedeutung.",
      "B": "Er sinkt, weil Maschinen und Software die meisten Qualifikationen der Fachkräfte übernehmen.",
      "C": "Er bleibt gleich, weil sich die Berufsbilder durch die Digitalisierung nicht verändern.",
      "D": "Er entfällt, weil Ausbildung im digitalen Betrieb durch Selbststudium ersetzt werden kann."
    },
    "answer": "A",
    "explanation": "Digitalisierung verändert Berufsbilder und fordert neue Qualifikationen. Ein Wegfall von Ausbildung ist nicht zu beobachten.",
    "id": 64
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welcher Punkt gehört zur Wirtschaftlichkeitsbetrachtung der Ausbildung über mehrere Jahre?",
    "options": {
      "A": "Die Kosten des ersten Ausbildungsjahres, ohne die Erträge und den Nutzen späterer Jahre.",
      "B": "Kosten und Erträge je Ausbildungsjahr und der Nutzen nach der Prüfung durch Übernahme.",
      "C": "Die Zahl der Bewerbungen je Ausbildungsplatz und die Ausbildungsquote der Konkurrenzbetriebe.",
      "D": "Die Prüfungsergebnisse der Auszubildenden und das Ansehen der Kammer in der Region."
    },
    "answer": "B",
    "explanation": "Ausbildung entfaltet ihre Wirkung über Jahre: Kosten und Erträge steigen und sinken im Verlauf, hinzu kommt der Nutzen nach Übernahme.",
    "id": 65
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Was fördert die Motivation von Betrieben, auszubilden, wenn sie schon mehrere Auszubildende abgelehnt haben?",
    "options": {
      "A": "Die Senkung der Ausbildungsvergütung unter den Tarif, damit der Betrieb das Ausbildungsrisiko besser trägt.",
      "B": "Der Verzicht auf Vorstellungsgespräche, damit mehr Bewerber in kurzer Zeit eingestellt werden können.",
      "C": "Der Abbau der Betreuung während der Ausbildung, damit die Ausbilder mehr Zeit für das Tagesgeschäft haben.",
      "D": "Klare Auswahlkriterien, bessere Vorbereitung und gegebenenfalls Unterstützung bei Lernschwierigkeiten."
    },
    "answer": "D",
    "explanation": "Gute Vorbereitung und Förderung erhöhen die Erfolgschancen. Eine Vergütung unter Tarif, der Verzicht auf Gespräche oder weniger Betreuung mindern die Qualität.",
    "id": 66
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Mit welcher Maßnahme kann der Betrieb den Fachkräftebedarf schon früh sichern?",
    "options": {
      "A": "Die Beschränkung der Stellenausschreibung auf Aushänge im Betrieb und Empfehlungen von Mitarbeitern.",
      "B": "Das Warten auf Bewerbungen der Agentur für Arbeit, die erst kurz vor Ausbildungsbeginn eintreffen.",
      "C": "Die Konzentration auf Bewerber mit Abitur, weil sie nach der Ausbildung länger im Betrieb bleiben.",
      "D": "Kooperation mit Schulen, Praktika und Ferienjobs, um Jugendliche früh zu erreichen."
    },
    "answer": "D",
    "explanation": "Frühe Kontakte über Schulen und Praktika binden Jugendliche. Passives Abwarten, enge Ausschreibungswege oder eine einseitige Auswahl erreichen zu wenige Jugendliche.",
    "id": 67
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welcher Aspekt zählt zu den Nutzen der Ausbildung für den Auszubildenden selbst?",
    "options": {
      "A": "Ein anerkannter Berufsabschluss, Vergütung und Einstieg in eine qualifizierte Beschäftigung.",
      "B": "Ein Anspruch auf Übernahme in ein unbefristetes Arbeitsverhältnis unmittelbar nach der Abschlussprüfung.",
      "C": "Ein Anspruch auf Vergütung in Höhe des Facharbeiterlohns schon ab dem ersten Ausbildungsjahr.",
      "D": "Die Befreiung von den Pflichten des Ausbildungsvertrags während der Zeit des Berufsschulunterrichts."
    },
    "answer": "A",
    "explanation": "Der Auszubildende erhält Qualifikation, Vergütung und Berufsperspektive. Einen Anspruch auf Übernahme, Facharbeiterlohn oder Befreiung von Vertragspflichten gibt es nicht.",
    "id": 68
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Ein Betrieb überlegt, Auszubildende nach der Prüfung nicht zu übernehmen. Welche Folge hat das für die Kosten-Nutzen-Bilanz?",
    "options": {
      "A": "Der Betrieb verliert den späteren Nutzen und kann nur noch die Erträge während der Ausbildung verbuchen.",
      "B": "Er kann die Ausbildungsvergütung der letzten Lehrjahre nachträglich als Ertrag verbuchen.",
      "C": "Er darf in den folgenden drei Jahren niemanden mehr ausbilden, wenn er die Übernahme verweigert und die Kammer es meldet.",
      "D": "Die Erträge der Ausbildung entfallen rückwirkend, weil sie erst bei Übernahme verbucht werden dürfen."
    },
    "answer": "A",
    "explanation": "Ohne Übernahme entfallen Einarbeitungs- und Rekrutierungsvorteile. Eine Rückerstattung, Sperren oder eine rückwirkende Streichung der Erträge gibt es nicht.",
    "id": 69
  },
  {
    "domain": "ha1_nutzen_bedarf",
    "question": "Welche Aufgabe gehört zur Kooperation mit der Agentur für Arbeit bei der Ausbildungsplatzsuche?",
    "options": {
      "A": "Die Prüfung der Eignung der Ausbildungsstätte und des Ausbilders im Auftrag der Kammer.",
      "B": "Die Meldung offener Ausbildungsstellen, damit Bewerber vermittelt werden können.",
      "C": "Die Ausstellung und Registrierung des Ausbildungsvertrags für den Betrieb.",
      "D": "Die Festlegung der Höhe der Ausbildungsvergütung für den Betrieb."
    },
    "answer": "B",
    "explanation": "Betriebe können freie Plätze der Agentur melden, die Bewerber vermittelt. Verträge, Eignungsprüfung und Vergütung sind andere Zuständigkeiten.",
    "id": 70
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein Dresdner Betrieb bildet eine Industriekauffrau aus. Wer regelt den betrieblichen Teil dieser Ausbildung rechtlich?",
    "options": {
      "A": "Das Land Sachsen durch sein Schulgesetz und den Lehrplan der Berufsschule",
      "B": "Die Berufsschule durch eigene Ausbildungspläne für die Lernorte der Region",
      "C": "Die Agentur für Arbeit durch ihre Förderrichtlinien für Ausbildungsbetriebe",
      "D": "Der Bund, vor allem durch das Berufsbildungsgesetz und die Ausbildungsordnung des Berufs"
    },
    "answer": "D",
    "explanation": "Der betriebliche Teil ist Bundesrecht: BBiG beziehungsweise HwO und die jeweilige Ausbildungsordnung. Die Berufsschule fällt in die Kulturhoheit der Länder. Die Agentur für Arbeit fördert und vermittelt, regelt aber keine Ausbildungsinhalte.",
    "id": 71
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welcher Plan gilt für den Unterricht in der Berufsschule und wird von den Ländern umgesetzt?",
    "options": {
      "A": "Der Ausbildungsrahmenplan, den das Bundesministerium als Anlage der Verordnung erlässt",
      "B": "Der betriebliche Ausbildungsplan, den der Ausbildende für jeden Azubi erstellt",
      "C": "Der Prüfungskatalog, den die zuständige Stelle für die Abschlussprüfung vorgibt",
      "D": "Der Rahmenlehrplan, den die Kultusministerkonferenz abstimmt und die Länder übernehmen"
    },
    "answer": "D",
    "explanation": "Der Rahmenlehrplan ist das Gegenstück der Schule zum Ausbildungsrahmenplan des Betriebs. Ausbildungsrahmenplan und betrieblicher Plan betreffen nur die betriebliche Seite, der Prüfungskatalog nur die Prüfung.",
    "id": 72
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Lena hat die Abschlussprüfung als Industriekauffrau bestanden und fragt, wer ihr Prüfungszeugnis ausstellt. Was stimmt?",
    "options": {
      "A": "Die Berufsschule, weil sie den schulischen Teil der Ausbildung unterrichtet hat",
      "B": "Der Ausbildende, weil er den Betrieb gegenüber der Prüfungsstelle vertritt",
      "C": "Die zuständige Stelle, in diesem Fall die IHK, stellt das Prüfungszeugnis aus",
      "D": "Das Bundesinstitut für Berufsbildung als bundesweit einheitliche Prüfungsstelle"
    },
    "answer": "C",
    "explanation": "Das Prüfungszeugnis über die bestandene Abschlussprüfung kommt von der Kammer. Das Zeugnis des Ausbildenden ist ein anderes Dokument, nämlich das Ausbildungszeugnis.",
    "id": 73
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche der folgenden Aufgaben gehört NICHT zur zuständigen Stelle nach dem Berufsbildungsgesetz?",
    "options": {
      "A": "Die Eignung von Ausbildungsstätten und Ausbildungspersonal überwachen",
      "B": "Den Berufsschulunterricht nach den Lernfeldern des Rahmenlehrplans erteilen",
      "C": "Das Verzeichnis der Berufsausbildungsverhältnisse führen und pflegen",
      "D": "Prüfungsausschüsse errichten und Abschlussprüfungen abnehmen lassen"
    },
    "answer": "B",
    "explanation": "Unterricht erteilen die Berufsschulen der Länder. Die Kammer überwacht, berät, führt das Verzeichnis und richtet die Prüfungsausschüsse ein.",
    "id": 74
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wer gehört dem Berufsbildungsausschuss einer Kammer an?",
    "options": {
      "A": "Vertreter der Ausbildungsbetriebe aus dem gesamten Kammerbezirk und der Kammerleitung",
      "B": "Beauftragte der Arbeitgeber und der Arbeitnehmer sowie Lehrkräfte berufsbildender Schulen",
      "C": "Beauftragte der Arbeitgeber und der Gewerkschaften ohne Vertreter berufsbildender Schulen",
      "D": "Vertreter der Eltern, der Schüler und der Berufsschulen mit gleichem Stimmrecht"
    },
    "answer": "B",
    "explanation": "Der Ausschuss ist paritätisch mit Arbeitgebern und Arbeitnehmern besetzt, dazu kommen Lehrkräfte berufsbildender Schulen mit beratender Stimme. Eltern und Schüler sind nicht vorgesehen.",
    "id": 75
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welcher Satz beschreibt das Prinzip des dualen Systems zutreffend?",
    "options": {
      "A": "Die Ausbildung findet an zwei Lernorten statt, die aufeinander abgestimmt zusammenwirken",
      "B": "Die Ausbildung läuft überwiegend in der Schule, ergänzt durch kurze Betriebspraktika",
      "C": "Die Ausbildung wechselt zwischen Betrieb und Hochschule mit einem Bachelorabschluss",
      "D": "Die Ausbildung findet im Betrieb statt, der Schulbesuch bleibt freiwillig"
    },
    "answer": "A",
    "explanation": "Dual bedeutet Betrieb und Berufsschule als zwei Lernorte mit Zusammenwirken (Lernortkooperation). Der Schulbesuch ist verpflichtend, und es gibt keinen Hochschulabschluss.",
    "id": 76
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Betrieb und Berufsschule stimmen Inhalte und Zeiten miteinander ab, so wie es § 2 BBiG verlangt. Wie heißt dieses Prinzip?",
    "options": {
      "A": "Lernfeldkonzept aus dem Rahmenlehrplan der Berufsschule für Handlungssituationen",
      "B": "Lernortkooperation zwischen Betrieb, Berufsschule und weiteren Bildungseinrichtungen",
      "C": "Stufenausbildung mit in sich geschlossenen Abschlüssen nach jeder Stufe",
      "D": "Kompetenzfeststellung durch die Kammer vor dem Beginn jeder Ausbildung"
    },
    "answer": "B",
    "explanation": "Das Zusammenwirken der Lernorte heißt Lernortkooperation. Lernfelder gliedern den schulischen Lehrplan, die Stufenausbildung betrifft den Aufbau des Berufs.",
    "id": 77
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Der 17-jährige Azubi Jonas hat donnerstags Berufsschule. Sein Chef sagt, er solle dafür Urlaub nehmen. Was gilt?",
    "options": {
      "A": "Der Azubi muss Urlaubstage einsetzen, weil die Schule privat gewählt ist",
      "B": "Die Berufsschule meldet ihn nach eigenem Ermessen beim Betrieb frei",
      "C": "Der Betriebsrat entscheidet über die Freistellung an den einzelnen Schultagen",
      "D": "Der Ausbildende muss ihn für den Berufsschulunterricht freistellen, § 15 BBiG"
    },
    "answer": "D",
    "explanation": "Nach § 15 BBiG muss der Ausbildende zum Berufsschulunterricht freistellen. Das ist eine Pflicht und hängt weder von Urlaub noch vom Betriebsrat ab.",
    "id": 78
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Samira hat die mittlere Reife, noch keine Ausbildung und möchte die Fachhochschulreife erwerben. Welche Schulform passt?",
    "options": {
      "A": "Das Berufsvorbereitungsjahr, das mit der Fachhochschulreife endet",
      "B": "Die Fachoberschule, die zur Fachhochschulreife führt",
      "C": "Die Berufsschule im dualen System, auch ohne Ausbildungsvertrag",
      "D": "Die Einstiegsqualifizierung mit einem Kammerzertifikat als Abschluss"
    },
    "answer": "B",
    "explanation": "Die Fachoberschule führt Absolventen mit mittlerem Abschluss zur Fachhochschulreife. Das Berufsvorbereitungsjahr bereitet nur auf Ausbildung vor, die Einstiegsqualifizierung ist ein Betriebspraktikum.",
    "id": 79
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Was unterscheidet eine vollzeitschulische Berufsausbildung von der dualen?",
    "options": {
      "A": "Sie wird von der Kammer geprüft und ist als betriebliche Ausbildung im Berufsbildungsgesetz geregelt",
      "B": "Sie wird mit einer Ausbildungsvergütung nach betrieblichen Tarifen bezahlt und beruht auf einem Vertrag mit dem Betrieb",
      "C": "Sie vermittelt Theorie an einer Hochschule und enthält Praxisanteile in den Semesterferien",
      "D": "Sie findet überwiegend in der Schule statt, ergänzt durch Praktika, ohne Ausbildungsvertrag mit einem Betrieb"
    },
    "answer": "D",
    "explanation": "Vollzeitschulische Ausbildungen laufen nach Landesrecht an Berufsfachschulen mit Praktika. Es gibt keinen Ausbildungsvertrag und keine Vergütung vom Betrieb.",
    "id": 80
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Kevin hat keinen Hauptschulabschluss und keinen Ausbildungsplatz. Was gehört zum Übergangssystem?",
    "options": {
      "A": "Die Meisterprüfung bei der Handwerkskammer",
      "B": "Das ausbildungsintegrierende duale Studium an der Hochschule",
      "C": "Die gestreckte Abschlussprüfung im ersten Prüfungsteil",
      "D": "Das Berufsvorbereitungsjahr an einer berufsbildenden Schule"
    },
    "answer": "D",
    "explanation": "Das Übergangssystem bündelt Angebote, die auf eine Ausbildung vorbereiten, etwa das Berufsvorbereitungsjahr. Meisterprüfung, duales Studium und Abschlussprüfung sind keine Übergangsmaßnahmen.",
    "id": 81
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein Betrieb bietet der Bewerberin Mara eine Einstiegsqualifizierung an. Welche Aussage trifft zu?",
    "options": {
      "A": "Sie dauert drei Jahre und endet mit einer Gesellenprüfung bei der zuständigen Kammer",
      "B": "Sie ist für Studienabbrecher vorgesehen und dauert zwei volle Jahre im Betrieb",
      "C": "Sie dauert in der Regel vier bis zwölf Monate und kann auf eine Ausbildung angerechnet werden",
      "D": "Sie ersetzt die Probezeit und begründet ein reguläres Berufsausbildungsverhältnis mit dem Betrieb"
    },
    "answer": "C",
    "explanation": "Die Einstiegsqualifizierung ist ein Langzeitpraktikum von vier bis zwölf Monaten und dient als Brücke in die Ausbildung. Ein Ausbildungsverhältnis begründet sie nicht.",
    "id": 82
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wozu dient die Berufsausbildungsvorbereitung nach dem BBiG?",
    "options": {
      "A": "Sie führt an eine Ausbildung heran, wenn der Entwicklungsstand dafür noch nicht ausreicht",
      "B": "Sie ersetzt die Abschlussprüfung für Quereinsteiger, die keinen Berufsabschluss vorweisen können",
      "C": "Sie bereitet Fachkräfte mit Berufserfahrung auf die Meisterprüfung im Handwerk vor",
      "D": "Sie qualifiziert Ausbilder für ihre Prüfung nach der Ausbilder-Eignungsverordnung (AEVO)"
    },
    "answer": "A",
    "explanation": "Die Berufsausbildungsvorbereitung richtet sich an Personen, die noch nicht ausbildungsreif sind. Meister- oder AEVO-Vorbereitung sind Fortbildung.",
    "id": 83
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Nils hat Abitur und will gleichzeitig Bachelor und Berufsabschluss erwerben, im Wechsel zwischen Betrieb und Hochschule. Welche Form passt?",
    "options": {
      "A": "Das ausbildungsintegrierende duale Studium mit beiden Abschlüssen",
      "B": "Das Berufsvorbereitungsjahr mit Hochschulpraktikum im zweiten Halbjahr",
      "C": "Die Einstiegsqualifizierung mit Gasthörerstatus an der Hochschule",
      "D": "Das berufliche Gymnasium mit Betriebspraktikum in den Schulferien"
    },
    "answer": "A",
    "explanation": "Beim ausbildungsintegrierenden dualen Studium werden ein anerkannter Ausbildungsberuf und ein Bachelor kombiniert. Die anderen Wege führen nicht zu beiden Abschlüssen.",
    "id": 84
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Auf welcher Stufe des Deutschen Qualifikationsrahmens (DQR) ist der Meisterabschluss eingeordnet?",
    "options": {
      "A": "Auf Stufe 4, wie die dreijährige Berufsausbildung",
      "B": "Auf Stufe 6, wie der Bachelorabschluss",
      "C": "Auf Stufe 7, wie der Masterabschluss einer Hochschule",
      "D": "Auf Stufe 3, wie die zweijährige Berufsausbildung"
    },
    "answer": "B",
    "explanation": "Der Meister steht auf DQR-Stufe 6 und damit auf einer Ebene mit dem Bachelor. Dreijährige Ausbildungen liegen auf Stufe 4, zweijährige auf Stufe 3, der Master auf Stufe 7.",
    "id": 85
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein Betrieb will die 16-jährige Anna in einem selbst erfundenen Beruf ohne Ausbildungsordnung ausbilden. Was gilt?",
    "options": {
      "A": "Das ist zulässig, wenn die Kammer die Ausbildung nach Prüfung des Einzelfalls formlos genehmigt",
      "B": "Das ist zulässig, wenn der Betriebsrat der gewählten Berufsbezeichnung zugestimmt hat",
      "C": "Das ist grundsätzlich unzulässig, Jugendliche dürfen nur in anerkannten Ausbildungsberufen ausgebildet werden",
      "D": "Das ist zulässig, wenn die Eltern ihre Einwilligung schriftlich gegeben und den Vertrag zusätzlich unterschrieben haben"
    },
    "answer": "C",
    "explanation": "§ 4 BBiG verbietet die Ausbildung Jugendlicher unter 18 Jahren in nicht anerkannten Berufen, abgesehen von gesetzlichen Ausnahmen. Weder Kammer noch Eltern noch Betriebsrat können das ersetzen.",
    "id": 86
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Dauer sieht § 5 BBiG für Ausbildungsordnungen vor?",
    "options": {
      "A": "Genau drei Jahre für alle anerkannten Ausbildungsberufe der Kammern.",
      "B": "Zwischen einem und vier Jahren, je nach Branche und Betriebsgröße",
      "C": "Sie soll nicht mehr als drei und nicht weniger als zwei Jahre betragen",
      "D": "Mindestens drei Jahre, nach oben ohne gesetzliche Grenze"
    },
    "answer": "C",
    "explanation": "Das Gesetz nennt zwei bis drei Jahre als Sollrahmen. Dreieinhalbjährige Berufe bestehen als Ausnahme durch die jeweilige Ausbildungsordnung.",
    "id": 87
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein Betrieb fragt, was eine gestreckte Abschlussprüfung ist. Welche Erklärung stimmt?",
    "options": {
      "A": "Die Prüfung wird auf zwei Jahre verteilt und kann in dieser Zeit mehrfach wiederholt werden",
      "B": "Die Zwischenprüfung entfällt, dafür dauert die Abschlussprüfung doppelt so lang wie üblich",
      "C": "Die Abschlussprüfung besteht aus zwei Teilen, deren Ergebnisse gemeinsam das Prüfungsergebnis bilden",
      "D": "Teil 1 nimmt die Berufsschule ab, er fließt aber in die Gesamtnote der Kammer nicht ein"
    },
    "answer": "C",
    "explanation": "Bei der gestreckten Abschlussprüfung ersetzt Teil 1 die Zwischenprüfung und zählt zum Gesamtergebnis. Beide Teile gehören zur Abschlussprüfung der Kammer.",
    "id": 88
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Die junge Mutter Elif möchte in Teilzeit ausgebildet werden. Wie weit darf die tägliche oder wöchentliche Ausbildungszeit nach § 7a BBiG gekürzt werden?",
    "options": {
      "A": "Höchstens um die Hälfte der regulären Ausbildungszeit",
      "B": "Höchstens um ein Viertel der regulären Ausbildungszeit",
      "C": "Höchstens um zwei Drittel der regulären Ausbildungszeit",
      "D": "Eine Kürzung ist gesetzlich nicht vorgesehen"
    },
    "answer": "A",
    "explanation": "§ 7a BBiG erlaubt die Kürzung der täglichen oder wöchentlichen Ausbildungszeit um höchstens die Hälfte. Die Gesamtdauer der Ausbildung verlängert sich dann entsprechend.",
    "id": 89
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wie kommt eine Teilzeitberufsausbildung nach § 7a BBiG zustande?",
    "options": {
      "A": "Der Auszubildende kann sie einseitig verlangen, auch ohne Zustimmung des Betriebs",
      "B": "Die Berufsschule ordnet sie bei Bedarf einseitig für den Betrieb an",
      "C": "Auszubildender und Ausbildender vereinbaren sie gemeinsam im Ausbildungsvertrag",
      "D": "Die Kammer kann sie durch einen eigenen Bescheid für den Betrieb festlegen"
    },
    "answer": "C",
    "explanation": "Die Teilzeitausbildung beruht auf einer gemeinsamen Vereinbarung beider Vertragspartner. Weder Schule noch Kammer können sie einseitig anordnen.",
    "id": 90
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Für welche Verträge gelten arbeitsrechtliche Vorschriften nach § 10 Abs. 2 BBiG ergänzend?",
    "options": {
      "A": "Für Ausbildungsverträge, wenn der Betriebsrat der Anwendung ausdrücklich zugestimmt hat",
      "B": "Für Ausbildungsverträge, soweit sich aus Wesen und Zweck der Ausbildung nichts anderes ergibt",
      "C": "Für Ausbildungsverträge, sofern die Berufsschule die Vorschriften als Lerninhalt nutzt",
      "D": "Für Ausbildungsverträge, wenn die Vertragsparteien dies zusätzlich vereinbart haben"
    },
    "answer": "B",
    "explanation": "Das Arbeitsrecht gilt ergänzend, wenn Wesen und Zweck der Berufsausbildung nicht entgegenstehen. Eine Zustimmung oder Zusatzvereinbarung ist nicht erforderlich.",
    "id": 91
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Die Kammer schickt einen Ausbildungsberater in den Betrieb. Welche Aufgabe hat er?",
    "options": {
      "A": "Er bewertet die Leistungen der Auszubildenden im Betrieb und meldet die Noten der Berufsschule.",
      "B": "Er verhandelt Tarifverträge über die Höhe der Ausbildungsvergütung",
      "C": "Er übernimmt die Funktion des Ausbilders in der Probezeit",
      "D": "Er berät und überwacht Betrieb und Auszubildende im Auftrag der zuständigen Stelle"
    },
    "answer": "D",
    "explanation": "Nach § 76 BBiG überwacht die zuständige Stelle die Ausbildung und bestellt dafür Berater. Zeugnisse, Tarife und Ausbildung selbst gehören nicht zu seinen Aufgaben.",
    "id": 92
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Der Ausbildungsvertrag ist unterschrieben. Was muss der Ausbildende danach bei der Kammer veranlassen?",
    "options": {
      "A": "Die Eintragung des Vertrags in das Verzeichnis der Berufsausbildungsverhältnisse beantragen",
      "B": "Den Vertrag vor Beginn der Ausbildung zur Genehmigung vorlegen, damit er wirksam wird",
      "C": "Den Auszubildenden sofort zur Abschlussprüfung anmelden, damit der Prüfungstermin feststeht",
      "D": "Eine Gebühr für die Zulassung des Auszubildenden zur Berufsschule an die Kammer bezahlen"
    },
    "answer": "A",
    "explanation": "Der Ausbildende beantragt die Eintragung in das Verzeichnis. Eine Genehmigung ist nicht nötig, der Vertrag gilt mit Unterschrift.",
    "id": 93
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Aussage zum Geltungsbereich des BBiG ist richtig?",
    "options": {
      "A": "Es gilt nicht für Betriebe mit weniger als zehn Beschäftigten im Kammerbezirk",
      "B": "Es gilt für Betriebe, die als Mitglied bei der IHK eingetragen sind",
      "C": "Es gilt nicht für die Ausbildung in rein hochschulischen Studiengängen",
      "D": "Es gilt nicht für Berufe mit einer Ausbildungsdauer von zwei Jahren"
    },
    "answer": "C",
    "explanation": "§ 3 BBiG nimmt unter anderem die Hochschulausbildung aus. Betriebsgröße, Kammerart und Ausbildungsdauer spielen für den Geltungsbereich keine Rolle.",
    "id": 94
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein Friseursalon bildet erstmals aus. Wer ist die zuständige Stelle?",
    "options": {
      "A": "Die Handwerkskammer, die auch die Gesellenprüfung durchführt",
      "B": "Die IHK, weil sie für alle Dienstleistungsbetriebe zuständig ist",
      "C": "Die Landesdirektion als staatliche Aufsichtsbehörde für Gewerbebetriebe",
      "D": "Die Agentur für Arbeit, die den örtlichen Ausbildungsmarkt steuert"
    },
    "answer": "A",
    "explanation": "Friseurbetriebe gehören zum Handwerk, deshalb ist die Handwerkskammer zuständige Stelle. Die IHK betreut Industrie, Handel und Dienstleistungen.",
    "id": 95
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Aufgabe hat das Bundesinstitut für Berufsbildung (BIBB)?",
    "options": {
      "A": "Es nimmt bundesweit die Abschlussprüfungen der anerkannten Ausbildungsberufe ab",
      "B": "Es erlässt die Rahmenlehrpläne für die berufsbildenden Schulen und beschließt sie für die Länder",
      "C": "Es forscht zur Berufsbildung und wirkt an der Vorbereitung von Ausbildungsordnungen mit",
      "D": "Es führt die Verzeichnisse der Berufsausbildungsverhältnisse der Kammern"
    },
    "answer": "C",
    "explanation": "Das BIBB ist Forschungs- und Beratungseinrichtung des Bundes und beteiligt sich an der Neuordnung von Berufen. Prüfungen, Verzeichnisse und Lehrpläne liegen woanders.",
    "id": 96
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Angabe gehört NICHT in eine Ausbildungsordnung nach § 5 BBiG?",
    "options": {
      "A": "Die Namen der Berufsschulen, die für den Beruf zuständig sind",
      "B": "Die Bezeichnung des anerkannten Ausbildungsberufs",
      "C": "Die Prüfungsanforderungen für die Abschlussprüfung",
      "D": "Der Ausbildungsrahmenplan mit sachlicher und zeitlicher Gliederung"
    },
    "answer": "A",
    "explanation": "Die Ausbildungsordnung nennt Berufsbezeichnung, Dauer, Berufsbild, Rahmenplan und Prüfungsanforderungen. Berufsschulstandorte sind Ländersache.",
    "id": 97
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Der Rahmenlehrplan eines Berufs ist nach Lernfeldern gegliedert. Was bedeutet das?",
    "options": {
      "A": "Lernfelder sind eigene Fächer, die mit einer Abschlussprüfung bei der Kammer enden",
      "B": "Die Betriebe wählen die Lernfelder frei aus und melden sie der Berufsschule vor Beginn des Schuljahres an",
      "C": "Lernfelder gelten für überbetriebliche Lehrgänge der Handwerkskammer, nicht für den Unterricht",
      "D": "Der Unterricht orientiert sich an beruflichen Handlungssituationen statt an klassischen Schulfächern"
    },
    "answer": "D",
    "explanation": "Lernfelder bündeln Inhalte um berufliche Aufgaben und Handlungen. Sie sind keine Prüfungsfächer und werden nicht vom Betrieb ausgewählt.",
    "id": 98
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein Industriemeister möchte ohne Abitur studieren. Welche Aussage trifft zu?",
    "options": {
      "A": "Er benötigt zusätzlich eine Eignungsprüfung der Kammer, deren Umfang je nach Betriebsgröße abweicht",
      "B": "Er darf fachgebundene Studiengänge der Hochschule wählen, die zu seinem Meisterbereich passen",
      "C": "Er braucht dafür zwei weitere Jahre Berufserfahrung, die er nach der Prüfung nachweisen muss",
      "D": "Nach einem Beschluss der Kultusministerkonferenz berechtigt der Meisterabschluss grundsätzlich zum Hochschulzugang"
    },
    "answer": "D",
    "explanation": "Aufstiegsfortbildungen wie der Meister eröffnen den Zugang zur Hochschule. Einzelheiten regeln die Länder, die Kernaussage der Durchlässigkeit bleibt.",
    "id": 99
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein gelernter Bäcker möchte Fachinformatiker werden. Welcher Bereich der Berufsbildung ist das?",
    "options": {
      "A": "Berufliche Umschulung, die zu einer anderen beruflichen Tätigkeit befähigt",
      "B": "Berufsausbildungsvorbereitung für Menschen ohne jede Vorbildung",
      "C": "Anpassungsfortbildung zur Erhaltung der bisherigen Fertigkeiten",
      "D": "Aufstiegsfortbildung im selben Berufsfeld mit höherem Abschluss"
    },
    "answer": "A",
    "explanation": "Umschulung befähigt für eine andere Tätigkeit. Fortbildung erhält, erweitert oder erhöht die vorhandene Qualifikation im gleichen Feld.",
    "id": 100
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Fortbildungsstufen nennt das BBiG seit der Novelle 2020 für die höhere Berufsbildung?",
    "options": {
      "A": "Geselle, Meister und Betriebswirt der Handwerkskammer",
      "B": "Geprüfter Berufsspezialist, Bachelor Professional und Master Professional",
      "C": "Fachkraft, Fachwirt und Diplomkaufmann der Kammer",
      "D": "Berufsspezialist, staatlich geprüfter Techniker und Fachhochschulreife"
    },
    "answer": "B",
    "explanation": "Seit 2020 gibt es drei Stufen mit einheitlichen Bezeichnungen. Der Meister und der Fachwirt tragen den Titel Bachelor Professional.",
    "id": 101
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wer nimmt im dualen System die Abschlussprüfung ab?",
    "options": {
      "A": "Die Lehrkräfte der Berufsschule im Rahmen des Abschlusszeugnisses",
      "B": "Ein Prüfungsausschuss, den die zuständige Stelle errichtet hat",
      "C": "Der Ausbilder des Ausbildungsbetriebs im Rahmen einer betrieblichen Prüfung",
      "D": "Ein Gremium des Bundesinstituts für Berufsbildung in Bonn"
    },
    "answer": "B",
    "explanation": "Prüfungsausschüsse der zuständigen Stelle prüfen. Schule, Ausbilder allein oder BIBB sind dafür nicht zuständig.",
    "id": 102
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Aus wem besteht ein Prüfungsausschuss nach dem BBiG mindestens?",
    "options": {
      "A": "Aus zwei Mitgliedern, nämlich einem Arbeitgebervertreter und einem Arbeitnehmervertreter",
      "B": "Aus fünf Mitgliedern, die als Ausbilder in Betrieben des Kammerbezirks tätig sind",
      "C": "Aus drei Mitgliedern: Arbeitgeberseite, Arbeitnehmerseite und mindestens eine Lehrkraft",
      "D": "Aus drei Mitgliedern, die dem Kollegium einer berufsbildenden Schule angehören"
    },
    "answer": "C",
    "explanation": "Nach § 40 BBiG hat der Ausschuss mindestens drei Mitglieder aus Arbeitgebern, Arbeitnehmern und einer berufsbildenden Schule. Beide Seiten sind gleich stark vertreten.",
    "id": 103
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Azubi Paul führt sein Berichtsheft nicht. Wer hat welche Pflicht?",
    "options": {
      "A": "Der Ausbilder führt es für den Auszubildenden, der es am Ende unterschreibt",
      "B": "Der Azubi muss es führen, der Ausbildende muss ihn dazu anhalten und es durchsehen",
      "C": "Die Berufsschule führt es im Unterricht, der Betrieb zeichnet es monatlich ab und gibt es zurück",
      "D": "Die Kammer führt es und gibt es erst nach Prüfung zur Abschlussprüfung frei"
    },
    "answer": "B",
    "explanation": "Der Ausbildungsnachweis ist Pflicht des Azubis. Der Ausbildende muss ihn zum Führen anhalten und regelmäßig durchsehen.",
    "id": 104
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Eine Auszubildende wohnt wegen des Betriebs nicht mehr bei ihren Eltern und kommt finanziell nicht zurecht. Was kommt in Betracht?",
    "options": {
      "A": "Berufsausbildungsbeihilfe der Agentur für Arbeit nach dem SGB III",
      "B": "Aufstiegs-BAföG, das für die Zeit der Fortbildungsprüfung gezahlt wird",
      "C": "Wohngeld, das der Ausbildende neben der Vergütung zahlen muss",
      "D": "Ein Zuschuss der Kammer aus den Einnahmen der Prüfungsgebühren"
    },
    "answer": "A",
    "explanation": "Die Berufsausbildungsbeihilfe unterstützt Azubis, die nicht bei den Eltern wohnen können. Aufstiegs-BAföG fördert Fortbildung, nicht Ausbildung.",
    "id": 105
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Stelle berät Jugendliche kostenlos zur Berufswahl und vermittelt Ausbildungsstellen?",
    "options": {
      "A": "Die Berufsberatung der Agentur für Arbeit",
      "B": "Die Gewerbeaufsicht des Landes",
      "C": "Das Bundesinstitut für Berufsbildung",
      "D": "Die Prüfungsausschüsse der Industrie- und Handelskammer"
    },
    "answer": "A",
    "explanation": "Berufsberatung und Vermittlung sind Aufgaben der Agentur für Arbeit. Gewerbeaufsicht, BIBB und Prüfungsausschüsse haben andere Aufgaben.",
    "id": 106
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welches Ziel nennt § 1 Abs. 3 BBiG für die Berufsausbildung?",
    "options": {
      "A": "Berufliche Handlungsfähigkeit in einem geordneten Ausbildungsgang zu vermitteln",
      "B": "Möglichst viele freie Arbeitsplätze im Betrieb kurzfristig zu besetzen",
      "C": "Die Prüfungsfächer der Kammer in der Ausbildung abzudecken und regelmäßig zu wiederholen",
      "D": "Eine akademische Vorbildung zu schaffen, die zum Hochschulstudium berechtigt"
    },
    "answer": "A",
    "explanation": "Die Ausbildung soll Fertigkeiten, Kenntnisse und Fähigkeiten für eine qualifizierte Tätigkeit vermitteln, also berufliche Handlungsfähigkeit. Besetzung von Stellen ist kein gesetzliches Ziel.",
    "id": 107
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Aussage über Bund und Länder im dualen System ist richtig?",
    "options": {
      "A": "Der Bund regelt die Berufsschule, die Länder regeln die betriebliche Ausbildung",
      "B": "Der Bund regelt beide Bereiche, die Länder setzen die Vorgaben des Bundes um",
      "C": "Der Bund regelt die betriebliche Ausbildung, die Länder regeln die Berufsschule",
      "D": "Die Länder regeln beide Bereiche, der Bund übernimmt einen Teil der Kosten"
    },
    "answer": "C",
    "explanation": "Die betriebliche Ausbildung ist Bundessache (BBiG, HwO), die Schule fällt unter die Kulturhoheit der Länder. Diese Aufteilung wird oft verwechselt.",
    "id": 108
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Eine Fachwirt-Kandidatin sucht finanzielle Unterstützung für ihre Lehrgangsgebühren. Was kommt in Betracht?",
    "options": {
      "A": "Berufsausbildungsbeihilfe, die jede Fortbildung abdeckt",
      "B": "Schüler-BAföG der Länder für Fortbildungslehrgänge",
      "C": "Aufstiegs-BAföG nach dem AFBG als Zuschuss und Darlehen",
      "D": "Einstiegsqualifizierung mit Zuschuss der Kammer"
    },
    "answer": "C",
    "explanation": "Das Aufstiegs-BAföG fördert Aufstiegsfortbildungen wie Meister und Fachwirt. BAB und Schüler-BAföG gelten für Ausbildung und Schule.",
    "id": 109
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Die Auszubildenden eines Dresdner Betriebs besuchen die Berufsschule in mehrwöchigen Abschnitten statt an einzelnen Wochentagen. Wie heißt diese Organisationsform?",
    "options": {
      "A": "Blockunterricht mit mehrwöchigen Schulphasen",
      "B": "Stufenunterricht mit abgestuften Schulphasen im Betrieb",
      "C": "Lernortverbund mit gemeinsamer Verwaltung beider Orte",
      "D": "Projektunterricht mit Unterrichtsausfall im Betrieb"
    },
    "answer": "A",
    "explanation": "Blockunterricht fasst den Schulstoff in zusammenhängende Wochen. Teilzeitunterricht an ein oder zwei Wochentagen ist die andere Grundform.",
    "id": 110
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein kleiner Malerbetrieb kann nicht alle Ausbildungsinhalte selbst vermitteln. Wie lässt sich die Lücke schließen?",
    "options": {
      "A": "Durch überbetriebliche Lehrgänge in einer Bildungsstätte der Kammer oder Innung",
      "B": "Durch Verkürzung der Ausbildung um die fehlenden Inhalte",
      "C": "Durch Weglassen der Inhalte, weil die Berufsschule sie ohnehin vermittelt",
      "D": "Durch zusätzlichen Berufsschulunterricht an zwei weiteren Wochentagen"
    },
    "answer": "A",
    "explanation": "Fehlende Inhalte werden durch überbetriebliche Ausbildung oder Verbund ergänzt. Sie dürfen weder weggelassen noch einfach der Schule zugeschoben werden.",
    "id": 111
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wer legt jährlich den Berufsbildungsbericht vor?",
    "options": {
      "A": "Die Kultusministerkonferenz der Länder",
      "B": "Der Deutsche Industrie- und Handelskammertag",
      "C": "Die Bundesregierung durch das zuständige Bundesministerium",
      "D": "Die Bundesagentur für Arbeit gemeinsam mit den Kammern"
    },
    "answer": "C",
    "explanation": "Der Berufsbildungsbericht ist eine Pflicht des Bundes nach dem BBiG. Kammern und Länder liefern Daten, geben ihn aber nicht heraus.",
    "id": 112
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wer erlässt Ausbildungsordnungen für anerkannte Ausbildungsberufe?",
    "options": {
      "A": "Die jeweilige Kammer durch eine Satzung, die ihre Vollversammlung beschlossen hat",
      "B": "Die Kultusministerkonferenz durch einen Beschluss der Länder im Einvernehmen mit dem Bund und den Kammern",
      "C": "Das Bundesinstitut für Berufsbildung durch einen Beschluss seines Hauptausschusses",
      "D": "Das zuständige Bundesministerium im Einvernehmen mit dem Bildungsministerium per Rechtsverordnung"
    },
    "answer": "D",
    "explanation": "Ausbildungsordnungen sind Rechtsverordnungen des Bundes. Das BIBB bereitet vor, die Kammern setzen um, die KMK ist für Rahmenlehrpläne zuständig.",
    "id": 113
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wie kann ein Ausbilder die Lernortkooperation mit der Berufsschule im Alltag fördern?",
    "options": {
      "A": "Er verlangt von der Schule, dass sie ihre Lehrinhalte an den Betrieb anpasst",
      "B": "Er wartet ab, bis die Schule von sich aus ein Problem im Lernstand meldet",
      "C": "Er gibt das Berichtsheft an den Betriebsrat weiter, damit dieser den Lernstand prüft",
      "D": "Er tauscht sich regelmäßig mit der Schule über Lernstand und Themen aus"
    },
    "answer": "D",
    "explanation": "Lernortkooperation lebt vom Austausch über Lernstand, Themen und Probleme. Reines Abwarten oder Forderungen an die Schule ersetzen das nicht.",
    "id": 114
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Eine Schülerin absolviert ein zweiwöchiges Schulpraktikum im Betrieb. Wie ist das einzuordnen?",
    "options": {
      "A": "Als Berufsausbildung mit Anspruch auf eine Ausbildungsvergütung nach dem Berufsbildungsgesetz",
      "B": "Als Probezeit, die bei einem späteren Ausbildungsvertrag auf die Dauer angerechnet wird",
      "C": "Als Berufsorientierung ohne Berufsausbildungsverhältnis und ohne Anspruch auf Ausbildungsvergütung",
      "D": "Als Einstiegsqualifizierung, über die die Kammer am Ende ein Zertifikat ausstellt und eintragen lässt"
    },
    "answer": "C",
    "explanation": "Ein Schulpraktikum dient der Orientierung. Es begründet kein Ausbildungsverhältnis und wird nicht auf Probezeit oder Ausbildung angerechnet.",
    "id": 115
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Mias Ausbilder will wissen, an wen er sich zur Anmeldung ihrer Abschlussprüfung wendet. Richtig ist:",
    "options": {
      "A": "An die Berufsschule, die die Prüfung organisiert",
      "B": "An die Agentur für Arbeit als Prüfungsbehörde",
      "C": "An das Bundesinstitut für Berufsbildung in Bonn",
      "D": "An die zuständige Stelle, bei der die Prüfung stattfindet"
    },
    "answer": "D",
    "explanation": "Die Anmeldung zur Abschlussprüfung läuft über die Kammer als zuständige Stelle. Die Berufsschule meldet nicht an, die Agentur und das BIBB prüfen nicht.",
    "id": 116
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein Betrieb zahlt keine Tarifvergütung und unterschreitet die gesetzliche Mindestausbildungsvergütung. Was gilt?",
    "options": {
      "A": "Sie darf bis zu einem Drittel darunter liegen, wenn der Auszubildende dem schriftlich zustimmt und unterschreibt",
      "B": "Die Berufsschule setzt die Untergrenze für den Betrieb in jedem Jahr neu fest",
      "C": "Die Untergrenze gilt im ersten Ausbildungsjahr, in den späteren Jahren entfällt sie",
      "D": "Die Vergütung muss mindestens die gesetzliche Mindestausbildungsvergütung nach § 17 BBiG erreichen"
    },
    "answer": "D",
    "explanation": "Seit 2020 gilt eine gesetzliche Mindestausbildungsvergütung, die mit dem Ausbildungsjahr steigt. Eine Unterschreitung ist auch mit Zustimmung unzulässig.",
    "id": 117
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Aufgabe übernimmt die Berufsschule im dualen System?",
    "options": {
      "A": "Sie überwacht vor Ort die Eignung der Ausbildenden und der Ausbildungsstätten",
      "B": "Sie trägt den Ausbildungsvertrag in das Verzeichnis der Berufsausbildungsverhältnisse bei der Kammer ein",
      "C": "Sie nimmt im Auftrag des Bundes die Abschlussprüfung der Auszubildenden ab",
      "D": "Sie vermittelt berufsbezogene und allgemeine Inhalte und ergänzt die betriebliche Ausbildung"
    },
    "answer": "D",
    "explanation": "Die Berufsschule unterrichtet theoretische und allgemeine Inhalte. Überwachung, Verzeichnis und Prüfung liegen bei der Kammer.",
    "id": 118
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Eine Kollegin sagt: 'Die IHK bringt den Azubis in der Berufsschule das Fachwissen bei.' Was ist daran falsch?",
    "options": {
      "A": "Nichts, denn die Kammern betreiben die Berufsschulen in ihrem Bezirk selbst",
      "B": "Die Berufsschule gehört zum Land und nicht zur Kammer, die Kammer überwacht und prüft",
      "C": "Die Kammer lehrt praktische Fertigkeiten in eigenen Werkstätten, aber kein Fachwissen",
      "D": "Es fehlt der Hinweis, dass die Agentur für Arbeit den Unterricht organisiert"
    },
    "answer": "B",
    "explanation": "Berufsschulen sind Einrichtungen der Länder. Die Kammer ist zuständige Stelle für Eignung, Verzeichnis und Prüfung und betreibt keine Berufsschulen.",
    "id": 119
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein Studienabbrecher möchte eine Ausbildung beginnen. Welche Aussage stimmt?",
    "options": {
      "A": "Er braucht dafür eine förmliche Zulassung der Hochschule, die er verlassen hat",
      "B": "Er kann einen Ausbildungsvertrag schließen, je nach Vorbildung ist eine Verkürzung möglich",
      "C": "Er darf in einem Beruf mit akademischem Bezug ausgebildet werden, in anderen Berufen nicht",
      "D": "Er kann eine Einstiegsqualifizierung beginnen, einen Ausbildungsvertrag darf er nicht schließen"
    },
    "answer": "B",
    "explanation": "Für die Ausbildung gibt es keine Hürde durch die Hochschule. Wer Vorbildung mitbringt, kann nach § 8 BBiG eine Verkürzung beantragen.",
    "id": 120
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wer überwacht die Einhaltung des Jugendarbeitsschutzgesetzes im Ausbildungsbetrieb?",
    "options": {
      "A": "Die zuständige Stelle nach dem BBiG in eigener Zuständigkeit und Verantwortung",
      "B": "Die Aufsichtsbehörden der Länder, zum Beispiel das Arbeitsschutzamt",
      "C": "Der Ausbildungsberater der Kammer durch Kontrollen vor Ort",
      "D": "Die Berufsschule im Rahmen der Schulpflicht der Jugendlichen"
    },
    "answer": "B",
    "explanation": "Das JArbSchG wird von den Aufsichtsbehörden der Länder überwacht. Die Kammer prüft die Eignung der Ausbildung, ersetzt diese Behörden aber nicht.",
    "id": 121
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Was bedeutet Durchlässigkeit im Berufsbildungssystem?",
    "options": {
      "A": "Eine Ausbildung kann mehrfach ohne neue Prüfung gewechselt werden",
      "B": "Abschlüsse eröffnen Zugang zu weiteren Bildungswegen bis hin zur Hochschule",
      "C": "Betriebe dürfen Auszubildende nach Bedarf zwischen verschiedenen Berufen versetzen",
      "D": "Die Kammern erkennen Abschlüsse untereinander ohne eine Prüfung gegenseitig an"
    },
    "answer": "B",
    "explanation": "Durchlässigkeit meint die Möglichkeit, über Fortbildung und Anrechnung weiterzukommen. Sie bedeutet keinen Wechsel ohne Prüfung.",
    "id": 122
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein Mitarbeiter hat in einem anderen Land eine Berufsausbildung abgeschlossen. Wo lässt er ihre Gleichwertigkeit feststellen?",
    "options": {
      "A": "Bei der Berufsschule am Wohnort, die nach einer Prüfung ein Gleichwertigkeitszeugnis ausstellt",
      "B": "Bei der zuständigen Stelle nach dem Berufsqualifikationsfeststellungsgesetz, bei IHK-Berufen über die IHK FOSA",
      "C": "Beim Betrieb, der nach dem Berufsbildungsgesetz die Gleichwertigkeit selbst feststellt und schriftlich bescheinigt",
      "D": "Bei der Agentur für Arbeit, die nach dem SGB III einen Bescheid ohne weitere Prüfung ausstellt"
    },
    "answer": "B",
    "explanation": "Gleichwertigkeitsfeststellungen laufen über die zuständigen Stellen nach dem Berufsqualifikationsfeststellungsgesetz. Schule, Betrieb oder Agentur sind dafür nicht zuständig.",
    "id": 123
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Rolle haben Arbeitgeberverbände und Gewerkschaften im dualen System?",
    "options": {
      "A": "Sie erlassen Ausbildungsordnungen in eigener Zuständigkeit als Satzung für ihre Mitglieder",
      "B": "Sie wirken in Berufsbildungs- und Prüfungsausschüssen mit und beteiligen sich an der Neuordnung von Berufen",
      "C": "Sie sind für den Berufsschulunterricht in den Ländern zuständig und stellen die Lehrkräfte",
      "D": "Sie führen die Verzeichnisse der Berufsausbildungsverhältnisse und überwachen die Eignung der Betriebe vor Ort"
    },
    "answer": "B",
    "explanation": "Die Sozialpartner wirken in Gremien mit und sind an der Entwicklung der Berufe beteiligt. Rechtsverordnung, Schule und Verzeichnis liegen bei anderen.",
    "id": 124
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Ein junger Mensch kann wegen Art und Schwere seiner Behinderung keine anerkannte Ausbildung absolvieren. Welche Möglichkeit sieht das BBiG vor?",
    "options": {
      "A": "Die zuständige Stelle kann eigene Ausbildungsregelungen erlassen, etwa für Fachpraktiker",
      "B": "Der Betrieb legt in Eigenregie einen eigenen Ausbildungsplan fest, die Kammer wird nicht beteiligt",
      "C": "Die Berufsschule vergibt nach einem Zusatzunterricht einen gleichwertigen Gesellenbrief",
      "D": "Es ist keine Ausbildung möglich, weil das BBiG Behinderungen als Hinderungsgrund nennt"
    },
    "answer": "A",
    "explanation": "Für Menschen mit Behinderung kann die Kammer besondere Ausbildungsregelungen schaffen. Der Weg bleibt unter ihrer Aufsicht.",
    "id": 125
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Schulpflicht schließt sich an die Vollzeitschulpflicht an?",
    "options": {
      "A": "Eine Schulpflicht besteht dann nicht mehr, sie endet mit dem ersten Abschluss",
      "B": "Eine Fortbildungspflicht bei der zuständigen Stelle der Kammer",
      "C": "Die Berufsschulpflicht als Teilzeitschulpflicht nach Landesrecht",
      "D": "Eine Praktikumspflicht im Ausbildungsbetrieb nach Landesrecht"
    },
    "answer": "C",
    "explanation": "Nach der Vollzeitschulpflicht folgt in den Ländern die Berufsschulpflicht, geregelt durch die Schulgesetze. Details unterscheiden sich je nach Land.",
    "id": 126
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wer trägt im dualen System die Kosten des Berufsschulunterrichts?",
    "options": {
      "A": "Der Ausbildende trägt die Schulgebühren seiner Auszubildenden an die Berufsschule",
      "B": "Die Kammer finanziert den Unterricht aus den Beiträgen ihrer Mitgliedsbetriebe",
      "C": "Das Land beziehungsweise der Schulträger, der Ausbildende zahlt keine Schulgebühren",
      "D": "Der Auszubildende muss den Unterricht aus seiner Ausbildungsvergütung selbst bezahlen"
    },
    "answer": "C",
    "explanation": "Die Berufsschule wird von Land und Schulträger finanziert und ist für Auszubildende kostenfrei. Der Betrieb zahlt Vergütung und Ausbildungsmittel, nicht den Unterricht.",
    "id": 127
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Welche Aufgabe hat der Berufsbildungsausschuss einer Kammer?",
    "options": {
      "A": "Er nimmt die Abschlussprüfungen der Auszubildenden ab, stellt die Prüfungszeugnisse aus und bestellt die Prüfer",
      "B": "Er überwacht im Einzelfall die Eignung der Ausbilder in den Betrieben und berät die Auszubildenden und ihre Eltern dazu",
      "C": "Er legt die Ausbildungsvergütung für die Betriebe des Kammerbezirks verbindlich fest und veröffentlicht sie jedes Jahr im Mitteilungsblatt der Kammer",
      "D": "Er wird in wichtigen Angelegenheiten der beruflichen Bildung gehört und beschließt Rechtsvorschriften zur Durchführung der Berufsbildung"
    },
    "answer": "D",
    "explanation": "Der Ausschuss ist das Beratungs- und Beschlussgremium der Kammer für berufliche Bildung. Prüfungen, Einzelüberwachung und Vergütungstarife gehören nicht zu seinen Aufgaben.",
    "id": 128
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Klara hat die Zwischenprüfung schlecht abgelegt. Welche Folge hat das für ihr Ausbildungsverhältnis?",
    "options": {
      "A": "Die Teilnahme ist Zulassungsvoraussetzung zur Abschlussprüfung, das Ergebnis beeinflusst das Bestehen aber nicht",
      "B": "Der Ausbildende darf das Ausbildungsverhältnis wegen des Ergebnisses sofort fristlos kündigen",
      "C": "Die Abschlussprüfung entfällt und die Zwischenprüfung zählt als Endnote der Ausbildung",
      "D": "Sie muss die Zwischenprüfung in einem zweiten Anlauf bestehen, sonst endet die Ausbildung zum Quartalsende des Jahres."
    },
    "answer": "A",
    "explanation": "Die Zwischenprüfung ermittelt den Ausbildungsstand. Zur Abschlussprüfung wird zugelassen, wer daran teilgenommen hat, unabhängig vom Ergebnis.",
    "id": 129
  },
  {
    "domain": "ha1_berufsbildungssystem",
    "question": "Wo kann ein Betrieb nachsehen, welche Ausbildungsberufe staatlich anerkannt sind?",
    "options": {
      "A": "Im Verzeichnis der Berufsausbildungsverhältnisse der zuständigen Kammer",
      "B": "In der Handwerksrolle der örtlichen Handwerkskammer und im jährlichen Berufsbildungsbericht",
      "C": "In einem Gesamtregister der Ausbildungsberufe im Bundesgesetzblatt Teil III",
      "D": "Im Verzeichnis der anerkannten Ausbildungsberufe des Bundesinstituts für Berufsbildung"
    },
    "answer": "D",
    "explanation": "Das BIBB führt das Verzeichnis der anerkannten Ausbildungsberufe. Das Verzeichnis der Kammer erfasst dagegen die einzelnen laufenden Ausbildungsverhältnisse.",
    "id": 130
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Die Elektro Hartmann GmbH möchte erstmals einen Elektroniker für Betriebstechnik ausbilden. Welche Voraussetzung muss die Ausbildungsstätte nach dem Berufsbildungsgesetz erfüllen?",
    "options": {
      "A": "Sie muss mindestens zehn Beschäftigte haben und seit drei Jahren am Markt bestehen.",
      "B": "Sie muss einen eigenen Schulungsraum besitzen, der größer ist als die Produktionshalle.",
      "C": "Sie muss von der Berufsschule vor der Einstellung ein schriftliches Eignungszertifikat für den gesamten Betrieb erhalten.",
      "D": "Sie muss nach Art und Einrichtung für die Ausbildung geeignet sein und genügend Fachkräfte beschäftigen."
    },
    "answer": "D",
    "explanation": "§ 27 BBiG verlangt eine nach Art und Einrichtung geeignete Ausbildungsstätte und ein angemessenes Verhältnis zwischen Auszubildenden und Fachkräften. Feste Mindestgrößen oder Betriebsjahre nennt das Gesetz nicht. Die Berufsschule stellt keine Eignung fest, das übernimmt die zuständige Stelle.",
    "id": 131
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Stelle überwacht die Eignung von Ausbildungsstätte und Ausbildern in einem Industriebetrieb und berät dazu Ausbildende und Auszubildende?",
    "options": {
      "A": "Die Berufsschule des Auszubildenden, über die jeweilige Klassenlehrkraft vor Ort.",
      "B": "Das örtliche Jugendamt durch regelmäßige unangemeldete Besuche in den Betrieben.",
      "C": "Die zuständige Stelle, hier die Industrie- und Handelskammer, durch ihre Ausbildungsberater.",
      "D": "Der Betriebsrat des Unternehmens, der die Ausbildung verantwortet und kontrolliert."
    },
    "answer": "C",
    "explanation": "Nach § 76 BBiG überwacht die zuständige Stelle die Durchführung der Berufsausbildung und bestellt dafür Ausbildungsberater. Schule und Jugendamt haben diese Aufgabe nicht, und der Betriebsrat wirkt nur mit, ohne die Aufsicht zu führen.",
    "id": 132
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Handwerker wurde rechtskräftig wegen einer Straftat gegen die sexuelle Selbstbestimmung verurteilt und möchte Lehrlinge ausbilden. Was gilt?",
    "options": {
      "A": "Er ist persönlich nicht geeignet, weil er Kinder und Jugendliche nicht beschäftigen darf.",
      "B": "Er ist geeignet, sofern er die Meisterprüfung und die Ausbilder-Eignungsprüfung nachweisen kann.",
      "C": "Er darf ausbilden, wenn die Eltern der Jugendlichen dem schriftlich ausdrücklich zustimmen.",
      "D": "Er darf ausbilden, wenn er während der Ausbildung einen zweiten Ausbilder daneben einsetzt."
    },
    "answer": "A",
    "explanation": "Nach § 29 BBiG ist persönlich nicht geeignet, wer Kinder und Jugendliche nicht beschäftigen darf (vgl. § 25 JArbSchG). Fachliche Abschlüsse, Elternzustimmung oder eine Doppelbesetzung beheben diesen Mangel nicht.",
    "id": 133
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Wer darf nach § 28 BBiG Auszubildende einstellen und wer darf ausbilden?",
    "options": {
      "A": "Einstellen und ausbilden darf, wer Inhaber oder Geschäftsführer des Betriebs im Handelsregister ist.",
      "B": "Einstellen darf, wer fachlich geeignet ist; die persönliche Eignung prüft die Kammer im Einzelfall.",
      "C": "Ausbilden darf jeder Beschäftigte, der älter als einundzwanzig Jahre ist und mehrere Jahre Berufserfahrung im Betrieb hat.",
      "D": "Einstellen darf, wer persönlich geeignet ist; ausbilden darf nur, wer persönlich und fachlich geeignet ist."
    },
    "answer": "D",
    "explanation": "§ 28 BBiG unterscheidet das Einstellen, das persönliche Eignung voraussetzt, vom Ausbilden, für das persönliche und fachliche Eignung nötig sind. Weder die Stellung als Inhaber noch ein bestimmtes Lebensalter ersetzt diese Eignung.",
    "id": 134
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Der Betrieb Wagner OHG hat keine fachlich geeignete Person unter den Gesellschaftern, beschäftigt aber eine qualifizierte Meisterin. Wie kann der Betrieb dennoch Auszubildende einstellen?",
    "options": {
      "A": "Das ist nicht möglich, denn Ausbildender und Ausbilder müssen dieselbe Person sein.",
      "B": "Sobald die Meisterin die Ausbildung nebenbei übernimmt, ohne dass sie förmlich benannt wird.",
      "C": "Wenn der Ausbildende persönlich geeignet ist und die Meisterin ausdrücklich zur Ausbilderin bestellt.",
      "D": "Wenn der Betrieb die gesamte Ausbildung an einen anderen Betrieb abgibt und überwacht."
    },
    "answer": "C",
    "explanation": "§ 28 Abs. 2 BBiG erlaubt das Einstellen, wenn der Ausbildende persönlich geeignet ist und einen fachlich geeigneten Ausbilder bestellt. Die Bestellung muss ausdrücklich erfolgen, und Ausbildender und Ausbilder dürfen verschiedene Personen sein.",
    "id": 135
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Wer ist Vertragspartner des Auszubildenden im Berufsausbildungsvertrag?",
    "options": {
      "A": "Der Ausbildende, also der Inhaber oder das Unternehmen als Arbeitgeber der Auszubildenden.",
      "B": "Der Ausbilder, der die Inhalte in der Abteilung unmittelbar und täglich vermittelt.",
      "C": "Die zuständige Stelle als Genehmigungsbehörde des gesamten Vertrags und aller Ausbildungsmittel.",
      "D": "Die Berufsschule als Trägerin des theoretischen Teils der Ausbildung und aller Prüfungen."
    },
    "answer": "A",
    "explanation": "Den Vertrag schließt der Ausbildende, meist der Betriebsinhaber oder die Firma. Der Ausbilder ist nur die Person, die Inhalte vermittelt, und Kammer sowie Berufsschule sind keine Vertragspartner.",
    "id": 136
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Frau Dr. Imhof führt eine Schreinerei und hat vor Jahren die Meisterprüfung im Tischlerhandwerk bestanden. Muss sie für die Ausbildung noch die Ausbilder-Eignungsprüfung ablegen?",
    "options": {
      "A": "Ja, sie muss zusätzlich die Prüfung bei der Industrie- und Handelskammer ablegen.",
      "B": "Nein, die pädagogische Eignung gilt durch die bestandene Meisterprüfung als nachgewiesen.",
      "C": "Wenn die Meisterprüfung weniger als fünf Jahre zurückliegt, andernfalls ist sie davon befreit.",
      "D": "Wenn sie mehr als zwei Auszubildende gleichzeitig im Betrieb ausbilden möchte."
    },
    "answer": "B",
    "explanation": "Im Handwerk ist die berufs- und arbeitspädagogische Prüfung Teil der Meisterprüfung, daher gilt die Eignung als nachgewiesen. Eine Frist von fünf Jahren oder eine Grenze nach der Zahl der Auszubildenden kennt das Recht nicht.",
    "id": 137
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Dachdeckerbetrieb möchte einen Lehrling einstellen. Welche Stelle ist für die Eintragung des Ausbildungsverhältnisses und die Überwachung zuständig?",
    "options": {
      "A": "Die Handwerkskammer, weil der Dachdecker ein Handwerksberuf ist.",
      "B": "Die Industrie- und Handelskammer, weil jeder gewerbliche Betrieb dort Mitglied ist.",
      "C": "Die Landwirtschaftskammer, weil Dachdecker auch im ländlichen Raum arbeiten.",
      "D": "Die Rechtsanwaltskammer, weil sie Ausbildungsverträge rechtlich prüft."
    },
    "answer": "A",
    "explanation": "Für Handwerksberufe ist die Handwerkskammer zuständige Stelle, für nichthandwerkliche Gewerbeberufe die Industrie- und Handelskammer. Die Landwirtschafts- und Rechtsanwaltskammer sind nur für ihre eigenen Berufsfelder zuständig.",
    "id": 138
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Wer erlässt die Ausbildungsordnung für einen anerkannten Ausbildungsberuf?",
    "options": {
      "A": "Die jeweilige Industrie- und Handelskammer für ihren Kammerbezirk ohne Mitwirkung des Bundes.",
      "B": "Die Kultusministerkonferenz der Länder gemeinsam mit den Berufsschulen des Landes.",
      "C": "Der einzelne Ausbildungsbetrieb gemeinsam mit dem Betriebsrat und der Kammer.",
      "D": "Ein Fachministerium des Bundes im Einvernehmen mit dem für Bildung zuständigen Ministerium."
    },
    "answer": "D",
    "explanation": "Ausbildungsordnungen sind Rechtsverordnungen des Bundes (§ 4 BBiG). Die Länder beschließen dagegen die Rahmenlehrpläne für die Berufsschule, und Kammern oder einzelne Betriebe können die Ordnung nicht erlassen.",
    "id": 139
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Dem Betrieb Kunze fehlt für den Beruf Industriemechaniker eine moderne CNC-Fräsmaschine. Wann gilt die Ausbildungsstätte trotzdem als geeignet?",
    "options": {
      "A": "Wenn der Betrieb diese Inhalte aus dem Ausbildungsplan streicht und die Prüfung entsprechend kürzt.",
      "B": "Wenn die fehlenden Inhalte durch Ausbildungsmaßnahmen außerhalb der Ausbildungsstätte ausgeglichen werden.",
      "C": "Die Ausbildungsordnung verlangt, dass die Inhalte im eigenen Haus vermittelt werden, deshalb bleibt der Betrieb ungeeignet.",
      "D": "Wenn die Berufsschule die praktischen Fräsarbeiten im zusätzlichen Unterricht übernimmt."
    },
    "answer": "B",
    "explanation": "§ 27 Abs. 2 BBiG lässt zu, dass fehlende Kenntnisse und Fertigkeiten durch Maßnahmen außerhalb der Ausbildungsstätte vermittelt werden, etwa in einem Verbund. Inhalte der Ausbildungsordnung zu streichen ist nicht erlaubt.",
    "id": 140
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Was versteht man unter Verbundausbildung nach § 10 Abs. 5 BBiG?",
    "options": {
      "A": "Mehrere Betriebe oder Personen wirken zusammen, und die Verantwortung für jeden Abschnitt muss gesichert sein.",
      "B": "Mehrere Auszubildende desselben Betriebs schließen gemeinsam einen einzigen Ausbildungsvertrag mit der zuständigen Kammer ab.",
      "C": "Ein Betrieb bildet gleichzeitig in zwei verschiedenen Ausbildungsberufen unter einem Vertrag aus.",
      "D": "Die Berufsschule übernimmt Teile der betrieblichen Ausbildung in eigenen Lehrwerkstätten."
    },
    "answer": "A",
    "explanation": "Die Verbundausbildung bündelt mehrere Ausbildungsstätten für einen Auszubildenden, sofern die Verantwortlichkeit für jeden Abschnitt und die Gesamtzeit klar geregelt ist. Mit Berufsschule oder Mehrfachverträgen hat das nichts zu tun.",
    "id": 141
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Im Verbund mit Leitbetrieb und Partnerbetrieben: Wer schließt in der Regel den Ausbildungsvertrag mit dem Auszubildenden und koordiniert die Abschnitte?",
    "options": {
      "A": "Jeder Partnerbetrieb schließt für den Abschnitt, den er vermittelt, einen eigenen Vertrag.",
      "B": "Die Kammer unterzeichnet den Vertrag, nachdem sie den Verbund genehmigt hat.",
      "C": "Der Leitbetrieb, der den Vertrag schließt und die Abschnitte bei den Partnern abstimmt.",
      "D": "Der Auszubildende wählt die Partnerbetriebe selbst und schließt mit jedem einen Vertrag."
    },
    "answer": "C",
    "explanation": "Beim Leitbetrieb-Partnerbetrieb-Modell ist der Leitbetrieb Ausbildender und Vertragspartner und plant die Abschnitte. Die Partner übernehmen nur Teile der Ausbildung. Eine Genehmigung des Verbunds durch die Kammer gibt es nicht.",
    "id": 142
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Betrieb A bleibt Ausbildender und lässt einzelne Ausbildungsabschnitte gegen Kostenerstattung in Betrieb B durchführen. Um welche Verbundform handelt es sich?",
    "options": {
      "A": "Um ein Konsortium, bei dem jeder Betrieb eigene Verträge mit einem Teil der Auszubildenden schließt.",
      "B": "Um eine Auftragsausbildung, bei der der Vertragsbetrieb Ausbildender bleibt.",
      "C": "Um einen Ausbildungsverein, der selbst Arbeitgeber der Auszubildenden ist.",
      "D": "Um eine Einstiegsqualifizierung, bei der Betrieb B den Vertrag übernimmt."
    },
    "answer": "B",
    "explanation": "Bei der Auftragsausbildung bleibt der Vertragsbetrieb Ausbildender und gibt Abschnitte gegen Kostenerstattung an einen anderen Betrieb. Beim Konsortium und beim Verein sind die Vertragsverhältnisse anders aufgebaut.",
    "id": 143
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Vier Kleinbetriebe teilen sich die Ausbildung: Jeder schließt Verträge mit einem Teil der Auszubildenden, und die Auszubildenden wechseln nach Plan zwischen den Betrieben. Welche Form liegt vor?",
    "options": {
      "A": "Eine Leitbetriebsausbildung, in der ein einzelner Betrieb die Verträge und Ausbildungsabschnitte selbst verantwortet.",
      "B": "Eine Auftragsausbildung, bei der ein einziger Auftragnehmer einzelne Abschnitte vermittelt.",
      "C": "Eine Vollzeitschule mit angeschlossenen Praxisphasen in den jeweiligen Betrieben der Region.",
      "D": "Ein Ausbildungskonsortium, in dem mehrere Betriebe gleichberechtigt zusammenarbeiten und Auszubildende tauschen."
    },
    "answer": "D",
    "explanation": "Im Konsortium sind mehrere Betriebe gleichberechtigt Ausbildende, jeweils für ihre Auszubildenden, und die Auszubildenden rotieren nach gemeinsamem Plan. Leitbetrieb und Auftragsausbildung haben einen alleinigen Vertragsbetrieb.",
    "id": 144
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Mehrere Handwerksbetriebe gründen einen Trägerverein, der die Auszubildenden einstellt, die Ausbildung organisiert und sie in die Mitgliedsbetriebe vermittelt. Welche Verbundform ist das?",
    "options": {
      "A": "Eine Auftragsausbildung ohne eigene Rechtsperson als Vertragspartner.",
      "B": "Eine Leitbetriebsausbildung mit einem Großunternehmen als Ausbildendem.",
      "C": "Ein Ausbildungsverein als Trägerorganisation der beteiligten Betriebe.",
      "D": "Eine überbetriebliche Lehrlingsunterweisung in den Werkstätten der Berufsschulen."
    },
    "answer": "C",
    "explanation": "Beim Ausbildungsverein tritt eine eigene Trägerorganisation als Ausbildender auf und setzt die Auszubildenden bei den Mitgliedsbetrieben ein. Die anderen Formen haben einen Betrieb oder mehrere Betriebe selbst als Vertragspartner.",
    "id": 145
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Was ist ein typischer Vorteil der Verbundausbildung für einen hochspezialisierten Kleinbetrieb?",
    "options": {
      "A": "Er kann ausbilden, obwohl er nicht alle Pflichtinhalte des Berufsbilds selbst vermitteln kann.",
      "B": "Er kann für die Auszubildenden auf einen betrieblichen Ausbildungsplan künftig verzichten.",
      "C": "Er ist von der Pflicht befreit, einen Ausbilder mit Eignungsnachweis zu stellen.",
      "D": "Er erhält vom Partnerbetrieb die gezahlte Ausbildungsvergütung in Höhe der Mindestvergütung erstattet."
    },
    "answer": "A",
    "explanation": "Der Verbund gleicht fehlende Ausbildungsinhalte aus und macht so Ausbildung in Spezialbetrieben möglich. Ausbildungsplan, Ausbilder und Vergütungspflicht entfallen dadurch nicht.",
    "id": 146
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Worauf muss ein Leitbetrieb im Ausbildungsverbund besonders achten?",
    "options": {
      "A": "Alle Partnerbetriebe müssen dieselbe Betriebsgröße und dieselbe Branche haben.",
      "B": "Der Ausbildungsplan darf wegen des Verbunds keine zeitliche Gliederung enthalten.",
      "C": "Die Verantwortlichkeit für jeden Abschnitt und die Abstimmung der Ausbildungspläne müssen klar geregelt sein.",
      "D": "Der Auszubildende muss mit jedem Partnerbetrieb einen eigenen Ausbildungsvertrag unterschreiben, bevor der Abschnitt beginnt."
    },
    "answer": "C",
    "explanation": "Das Gesetz verlangt, dass die Verantwortung für die einzelnen Abschnitte und für die Gesamtzeit sichergestellt ist. Der Plan bleibt sachlich und zeitlich gegliedert, und gleiche Betriebsgrößen oder Mehrfachverträge sind nicht nötig.",
    "id": 147
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Aussage zur Eignung der Ausbildungsstätte ist FALSCH?",
    "options": {
      "A": "Die Zahl der Auszubildenden muss in angemessenem Verhältnis zur Zahl der Fachkräfte stehen.",
      "B": "Das Gesetz legt ein verbindliches Verhältnis von genau einer Fachkraft zu zwei Auszubildenden fest.",
      "C": "Die Ausstattung muss es erlauben, die Inhalte der Ausbildungsordnung praktisch zu vermitteln.",
      "D": "Die Ausbildungsberater der Kammer können Betriebe zur Eignung ihrer Stätte beraten."
    },
    "answer": "B",
    "explanation": "Das Gesetz fordert nur ein angemessenes Verhältnis von Auszubildenden zu Fachkräften und nennt keine feste Zahl. Konkrete Richtwerte geben die Kammern, die dazu auch beraten.",
    "id": 148
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Ausbildender hat wiederholt gegen das Berufsbildungsgesetz verstoßen und Mängel trotz Fristsetzung nicht beseitigt. Was kann die Behörde unternehmen?",
    "options": {
      "A": "Sie kann nach Mitteilung der Mängel und fruchtlosem Fristablauf das Einstellen und Ausbilden untersagen.",
      "B": "Sie kann eine Geldbuße verhängen, durch die alle laufenden Ausbildungsverhältnisse sofort enden.",
      "C": "Die Berufsschule kann dem Betrieb die Ausbildungsberechtigung für das gesamte laufende Schuljahr entziehen.",
      "D": "Der Betriebsrat kann dem Ausbilder die Weisungsbefugnis gegenüber den Auszubildenden entziehen."
    },
    "answer": "A",
    "explanation": "Liegen die Eignungsvoraussetzungen nicht mehr vor, teilt die zuständige Stelle die Mängel mit, und die zuständige Behörde kann das Einstellen und Ausbilden untersagen. Eine Geldbuße beendet bestehende Verträge nicht automatisch.",
    "id": 149
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Für anerkannte Ausbildungsberufe gilt das Prinzip der ausschließlichen Ausbildung nach Ausbildungsordnung. Was bedeutet das für einen Betrieb?",
    "options": {
      "A": "Der Betrieb darf die Inhalte frei ergänzen und einzelne Inhalte weglassen, solange der Azubi zufrieden ist.",
      "B": "Der Betrieb darf in diesem Beruf Erwachsene über einundzwanzig Jahre ausbilden, Jugendliche dagegen nicht.",
      "C": "Für einen anerkannten Ausbildungsberuf darf nur nach der jeweiligen Ausbildungsordnung ausgebildet werden.",
      "D": "Die Ausbildungsordnung gilt für Betriebe, die Mitglied in der Kammer sind, für andere Betriebe nicht."
    },
    "answer": "C",
    "explanation": "§ 4 Abs. 3 BBiG schreibt vor, dass in einem anerkannten Ausbildungsberuf ausschließlich nach der Ausbildungsordnung ausgebildet wird. Betriebe können sie ergänzen, aber nicht unterschreiten.",
    "id": 150
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Darf ein Betrieb 16-jährige Schulabgänger in einem selbst erfundenen Beruf ausbilden, der nicht in der Liste der anerkannten Ausbildungsberufe steht?",
    "options": {
      "A": "Nein, unter Achtzehnjährige dürfen grundsätzlich nur in anerkannten Berufen ausgebildet werden.",
      "B": "Ja, wenn die Eltern und der Betriebsrat der Ausbildung schriftlich zustimmen.",
      "C": "Ja, wenn die Ausbildung länger als drei Jahre dauert und dem Azubi eine Vergütung gezahlt wird.",
      "D": "Ja, solange der Betrieb jährlich einen Bericht an die Berufsschule schickt."
    },
    "answer": "A",
    "explanation": "§ 4 Abs. 4 BBiG verbietet die Ausbildung Jugendlicher in nicht anerkannten Berufen, sofern die Ausbildung nicht auf weiterführende Bildungsgänge vorbereitet. Zustimmungen, Dauer und Berichte ändern daran nichts.",
    "id": 151
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Angabe gehört NICHT zu den Mindestinhalten einer Ausbildungsordnung?",
    "options": {
      "A": "Die Bezeichnung des anerkannten Ausbildungsberufs.",
      "B": "Das Ausbildungsberufsbild mit den zu vermittelnden Fertigkeiten und Kenntnissen.",
      "C": "Die Prüfungsanforderungen der Abschlussprüfung.",
      "D": "Die Höhe der monatlichen Ausbildungsvergütung für jedes Ausbildungsjahr."
    },
    "answer": "D",
    "explanation": "Eine Ausbildungsordnung nennt Berufsbezeichnung, Dauer, Berufsbild, Ausbildungsrahmenplan und Prüfungsanforderungen. Die Vergütung wird im Vertrag oder durch Tarifvertrag geregelt und steht nicht in der Ordnung.",
    "id": 152
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Was beschreibt das Ausbildungsberufsbild?",
    "options": {
      "A": "Es beschreibt den Lehrplan der Berufsschule mit den Stundentafeln und Lernfeldern für jedes einzelne Fach.",
      "B": "Es nennt die Fertigkeiten und Kenntnisse, die in der Ausbildung mindestens vermittelt werden müssen.",
      "C": "Es legt fest, welche Betriebe in einem Kammerbezirk ausbilden dürfen.",
      "D": "Es regelt die Höhe der Ausbildungsvergütung in den einzelnen Ausbildungsjahren."
    },
    "answer": "B",
    "explanation": "Das Berufsbild ist Teil der Ausbildungsordnung und legt den Mindestumfang der betrieblichen Ausbildung fest. Der Lehrplan der Schule steht im Rahmenlehrplan, die Vergütung im Vertrag.",
    "id": 153
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Was legt der Ausbildungsrahmenplan fest?",
    "options": {
      "A": "Die genauen Arbeitszeiten jedes einzelnen Auszubildenden im Betrieb und die Pausenregelung.",
      "B": "Die Noten, die für das Bestehen der Zwischenprüfung nötig sind, und die Prüfungsfristen.",
      "C": "Die Unterrichtsfächer und Stundenzahlen der Berufsschule im ersten bis dritten Jahr.",
      "D": "Die sachliche und zeitliche Gliederung der Ausbildung als bundesweiter Richtwert."
    },
    "answer": "D",
    "explanation": "Der Ausbildungsrahmenplan ist Teil der Ordnung und gliedert die Ausbildung sachlich und zeitlich. Aus ihm leitet der Betrieb seinen betrieblichen Ausbildungsplan ab, den er an seine Verhältnisse anpasst.",
    "id": 154
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Wer führt das Verzeichnis der anerkannten Ausbildungsberufe auf Bundesebene?",
    "options": {
      "A": "Die Kultusministerkonferenz der Länder.",
      "B": "Die Bundesagentur für Arbeit.",
      "C": "Der Deutsche Industrie- und Handelskammertag.",
      "D": "Das Bundesinstitut für Berufsbildung."
    },
    "answer": "D",
    "explanation": "Das Bundesinstitut für Berufsbildung führt das Verzeichnis der anerkannten Ausbildungsberufe. Kultusministerkonferenz, Bundesagentur und Kammerverband haben andere Aufgaben im System.",
    "id": 155
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Der Betrieb Sommer ist auf Karosseriearbeiten spezialisiert und überlegt, Kfz-Mechatroniker auszubilden. Was muss er vor der Entscheidung vor allem prüfen?",
    "options": {
      "A": "Ob der Betrieb im letzten Jahr einen höheren Umsatz erzielt hat als die übrige Branche.",
      "B": "Ob die Berufsschule im Ort genügend freie Plätze für die Bewerber des laufenden Jahres anbietet.",
      "C": "Ob die Bewerber mindestens einen mittleren Schulabschluss und gute Noten in Mathematik besitzen.",
      "D": "Ob alle Pflichtinhalte des Berufsbilds im Betrieb oder durch Verbund und Kooperation vermittelt werden können."
    },
    "answer": "D",
    "explanation": "Entscheidend ist, ob die Pflichtinhalte des Berufsbilds abgedeckt werden können, notfalls durch Verbund. Umsatz, Schulkapazität und ein bestimmter Abschluss sind keine Eignungsvoraussetzungen des Betriebs.",
    "id": 156
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Was sind Wahlqualifikationen in modernen Ausbildungsordnungen?",
    "options": {
      "A": "Zusätzliche Inhalte, aus denen der Betrieb passend zu seinem Profil eine bestimmte Zahl auswählt.",
      "B": "Freiwillige Kurse, die Auszubildende nach der Abschlussprüfung auf eigene Kosten belegen.",
      "C": "Einzelne Prüfungsfächer, die der Prüfling nach Belieben von der Prüfung ausnehmen kann.",
      "D": "Unterrichtsfächer der Berufsschule, die der Auszubildende selbst auswählt."
    },
    "answer": "A",
    "explanation": "Wahlqualifikationen erlauben dem Betrieb, die Ausbildung an sein Tätigkeitsfeld anzupassen, und gehören zum verbindlichen Inhalt der Ordnung. Sie sind weder Freizeitkurse noch Prüfungsbefreiungen.",
    "id": 157
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Eine Jugendliche ohne Ausbildungsplatz absolviert eine Einstiegsqualifizierung im Betrieb. Was trifft zu?",
    "options": {
      "A": "Es ist bereits ein vollwertiges Berufsausbildungsverhältnis mit Abschlussprüfung und Gesellenbrief.",
      "B": "Es ersetzt den Besuch der Berufsschule und endet mit dem Gesellenbrief der Kammer.",
      "C": "Es ist ein Langzeitpraktikum, das auf die Ausbildung vorbereitet und gefördert werden kann.",
      "D": "Es darf bei Betrieben stattfinden, die Mitglied im Ausbildungsverbund sind, sonst nicht."
    },
    "answer": "C",
    "explanation": "Die Einstiegsqualifizierung ist ein Langzeitpraktikum zur Berufsvorbereitung, das die Agentur für Arbeit unterstützt. Sie ist keine Berufsausbildung, kann aber auf die spätere Ausbildung angerechnet werden.",
    "id": 158
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Wie lange dauert eine Einstiegsqualifizierung nach dem Sozialgesetzbuch III?",
    "options": {
      "A": "Zwei bis drei Wochen.",
      "B": "Zwölf bis vierundzwanzig Monate.",
      "C": "Vier bis zwölf Monate.",
      "D": "Genau drei Jahre."
    },
    "answer": "C",
    "explanation": "Die Einstiegsqualifizierung dauert nach § 54a SGB III vier bis zwölf Monate. Eine Dauer von wenigen Wochen entspräche einem Kurzpraktikum, mehrere Jahre einer echten Berufsausbildung.",
    "id": 159
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Frau Albers ist Fachkraft in der Lagerabteilung. Sie vermittelt Auszubildenden Teile der Ausbildung unter der Verantwortung des Ausbilders. Welche Bezeichnung passt?",
    "options": {
      "A": "Ausbildende, weil sie die Auszubildenden im Alltag anleitet.",
      "B": "Ausbildungsberaterin der Kammer mit Kontrollbefugnis im Betrieb.",
      "C": "Ausbildungsbeauftragte, die den Ausbilder in der Fachabteilung unterstützt.",
      "D": "Jugend- und Auszubildendenvertreterin als gewählte Interessenvertretung."
    },
    "answer": "C",
    "explanation": "Ausbildungsbeauftragte vermitteln Teile der Ausbildung unter Verantwortung des Ausbilders. Ausbildender ist der Vertragspartner, Ausbildungsberater arbeiten bei der Kammer, und die Jugend- und Auszubildendenvertretung wird gewählt.",
    "id": 160
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Herr Dietz ist Inhaber einer Metzgerei, Frau Yilmaz unterweist die Auszubildende täglich. Wer ist Ausbildender und wer Ausbilderin?",
    "options": {
      "A": "Frau Yilmaz ist Ausbildende, weil sie die Inhalte täglich vermittelt.",
      "B": "Beide sind Ausbildende, weil beide mit der Ausbildung befasst sind.",
      "C": "Herr Dietz ist Ausbildender, Frau Yilmaz ist Ausbilderin.",
      "D": "Die Berufsschullehrerin ist die Ausbilderin, weil sie den Stoff prüft."
    },
    "answer": "C",
    "explanation": "Ausbildender ist, wer den Vertrag schließt, hier Herr Dietz. Ausbilder ist, wer die Inhalte vermittelt, hier Frau Yilmaz. Beide Rollen können, müssen aber nicht in einer Person zusammenfallen.",
    "id": 161
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Pflicht hat der Ausbildende nach § 14 BBiG hinsichtlich der Ausbildung selbst?",
    "options": {
      "A": "Er muss selbst ausbilden oder einen geeigneten Ausbilder ausdrücklich damit beauftragen.",
      "B": "Er darf die Ausbildung jedem Mitarbeiter der Abteilung ohne besondere Beauftragung überlassen.",
      "C": "Er muss die Ausbildungsinhalte persönlich und ohne Hilfe von Mitarbeitern vermitteln.",
      "D": "Er muss die Ausbildung an eine überbetriebliche Einrichtung übertragen."
    },
    "answer": "A",
    "explanation": "Der Ausbildende selbst oder ein ausdrücklich beauftragter Ausbilder muss ausbilden, so § 14 Abs. 1 Nr. 2 BBiG. Eine bloße Duldung durch beliebige Mitarbeiter genügt nicht.",
    "id": 162
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Auszubildender zum Bürokaufmann soll seit Wochen nur Kaffee kochen, Regale putzen und Pakete tragen. Wie ist das zu bewerten?",
    "options": {
      "A": "Es ist zulässig, weil jeder Auszubildende zunächst die Grundarbeiten im Betrieb lernen muss.",
      "B": "Es verstößt gegen das Gebot, dass nur Aufgaben übertragen werden dürfen, die dem Ausbildungszweck dienen.",
      "C": "Es ist zulässig, solange die Arbeiten höchstens vier Stunden pro Tag in Anspruch nehmen.",
      "D": "Es ist zulässig, wenn der Betriebsrat nicht widerspricht und der Azubi nichts sagt."
    },
    "answer": "B",
    "explanation": "§ 14 Abs. 3 BBiG erlaubt nur Aufgaben, die dem Ausbildungszweck dienen und den körperlichen Kräften angemessen sind. Dauerhafte ausbildungsfremde Tätigkeiten sind unzulässig, auch ohne Widerspruch.",
    "id": 163
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Eine Ausbildung dauert 36 Monate. Ein Teil soll im Ausland stattfinden. Wie lange darf der Auslandsaufenthalt nach dem Gesetz höchstens dauern?",
    "options": {
      "A": "Zwölf Monate, also ein Drittel der Ausbildungsdauer.",
      "B": "Neun Monate, also ein Viertel der Ausbildungsdauer.",
      "C": "Achtzehn Monate, also die Hälfte der Ausbildungsdauer.",
      "D": "Drei Monate, also ein Zwölftel der Ausbildungsdauer."
    },
    "answer": "B",
    "explanation": "Nach § 2 Abs. 3 BBiG dürfen Teile der Berufsausbildung bis zu einem Viertel der in der Ordnung festgelegten Dauer im Ausland stattfinden. Ein Viertel von 36 Monaten sind neun Monate.",
    "id": 164
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Wer ist nach dem Berufsbildungsgesetz fachlich geeignet, Auszubildende zu unterrichten?",
    "options": {
      "A": "Wer mindestens fünf Jahre im Betrieb beschäftigt ist und von der Geschäftsleitung benannt wurde.",
      "B": "Wer eine Hochschule besucht hat und ein Praktikum von sechs Wochen im Fach nachweisen kann.",
      "C": "Wer eine Meisterprüfung in einem beliebigen Handwerk bestanden hat, auch ohne Bezug zum Ausbildungsberuf des Betriebs.",
      "D": "Wer die beruflichen und die berufs- und arbeitspädagogischen Kenntnisse besitzt, die für die Vermittlung nötig sind."
    },
    "answer": "D",
    "explanation": "§ 30 BBiG verlangt zweierlei: berufliche Kompetenz im Beruf sowie berufs- und arbeitspädagogische Kenntnisse. Betriebszugehörigkeit, ein Praktikum oder eine fachfremde Meisterprüfung ersetzen das nicht.",
    "id": 165
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Kombination weist nach § 30 BBiG im Regelfall die beruflich-fachliche Eignung nach?",
    "options": {
      "A": "Eine bestandene Abschlussprüfung im passenden Fachgebiet plus angemessene Zeit praktischer Berufstätigkeit.",
      "B": "Eine abgeschlossene Berufsausbildung in einem verwandten Beruf, ohne Zeit praktischer Berufstätigkeit im Betrieb.",
      "C": "Die schriftliche Bestätigung des Betriebsinhabers plus ein Jahr Betriebszugehörigkeit.",
      "D": "Ein Realschulabschluss plus eine vierwöchige Einarbeitung im Ausbildungsbetrieb durch den Inhaber."
    },
    "answer": "A",
    "explanation": "Üblich ist die Abschlussprüfung in einer dem Beruf entsprechenden Fachrichtung, ergänzt durch eine angemessene Zeit praktischer Berufstätigkeit. Schulabschluss oder Einarbeitung allein reichen nicht.",
    "id": 166
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Kann ein Hochschulabschluss die fachliche Eignung für die Ausbildung nachweisen?",
    "options": {
      "A": "Nein, Hochschulabsolventen dürfen nach dem Berufsbildungsgesetz in keinem Beruf Auszubildende ausbilden.",
      "B": "Ja, wenn der Abschluss zur Fachrichtung des Berufs passt und praktische Tätigkeit hinzukommt.",
      "C": "Ja, ein Hochschulabschluss genügt, auch wenn Fach und Beruf nicht zusammenpassen.",
      "D": "Wenn der Absolvent promoviert hat und zusätzlich älter als dreißig Jahre ist."
    },
    "answer": "B",
    "explanation": "Ein Hochschulabschluss in einer passenden Fachrichtung kann die fachliche Eignung begründen, wenn die praktische Tätigkeit hinzukommt. Das Fach muss zum Ausbildungsberuf passen, Promotion oder Alter sind unerheblich.",
    "id": 167
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein neu eingestellter Ausbilder besitzt die fachliche Eignung, hat aber die Ausbilder-Eignungsprüfung nie abgelegt. Was ist grundsätzlich nötig?",
    "options": {
      "A": "Er muss lediglich eine Unterweisung durch den Ausbildenden nachweisen, die mindestens 40 Stunden im Betrieb umfasst.",
      "B": "Er muss ein Zeugnis der Berufsschule über seine pädagogische Eignung und Lehrerfahrung vorlegen.",
      "C": "Er muss einen Kurs der Industrie- und Handelskammer besuchen, der mit einer Teilnahmebescheinigung der Kammer endet.",
      "D": "Er muss die pädagogische Eignung nach der AEVO nachweisen, außer ein anderer Nachweis oder eine Befreiung greift."
    },
    "answer": "D",
    "explanation": "Zur fachlichen Eignung gehört die berufs- und arbeitspädagogische Eignung, die nach der Ausbilder-Eignungsverordnung nachgewiesen wird. Ausnahmen oder Befreiungen sind nur in begründeten Fällen möglich.",
    "id": 168
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Der bisherige Ausbilder der Abteilung Einkauf verlässt das Unternehmen. Was ist für die laufende Ausbildung zu tun?",
    "options": {
      "A": "Es muss ein persönlich und fachlich geeigneter Nachfolger ausdrücklich zum Ausbilder bestellt werden.",
      "B": "Die Ausbildung ruht, bis die Berufsschule einen neuen Ausbilder für den Betrieb benennt.",
      "C": "Der Auszubildende darf ohne Ausbilder weiterarbeiten, weil der Vertrag fortbesteht.",
      "D": "Das Ausbildungsverhältnis ruht, bis der Betrieb der zuständigen Kammer einen neuen geeigneten Ausbilder gemeldet hat."
    },
    "answer": "A",
    "explanation": "Der Ausbildende bleibt für die Ausbildung verantwortlich und muss einen geeigneten Ausbilder benennen. Der Vertrag besteht fort, und die Berufsschule hat dabei keine Rolle.",
    "id": 169
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Dürfen Ausbildungsberater der Kammer den Betrieb zur Überwachung der Ausbildung betreten?",
    "options": {
      "A": "Nein, ein Betreten ist erst nach schriftlicher Anmeldung mit einer Frist von mindestens vier Wochen erlaubt.",
      "B": "Ja, während der üblichen Betriebs- und Geschäftszeiten, und der Betrieb muss ihnen Auskunft geben.",
      "C": "Ja, aber nach vorheriger Zustimmung der Geschäftsleitung und im Beisein eines Vertreters der Berufsschule.",
      "D": "Nein, die Auskunft muss in der Geschäftsstelle der Kammer und nach vorheriger schriftlicher Ladung erfolgen."
    },
    "answer": "B",
    "explanation": "Nach § 76 BBiG können Beauftragte der zuständigen Stelle während der Betriebszeiten die Ausbildungsstätte betreten und Auskünfte verlangen. Eine lange Voranmeldung oder die Zustimmung der Geschäftsleitung ist dafür nicht nötig.",
    "id": 170
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Kammer ist für die Ausbildung zur Rechtsanwaltsfachangestellten zuständig?",
    "options": {
      "A": "Die Rechtsanwaltskammer.",
      "B": "Die Industrie- und Handelskammer des Kanzleisitzes.",
      "C": "Die Handwerkskammer des Kammerbezirks.",
      "D": "Die Landwirtschaftskammer des jeweiligen Bundeslands."
    },
    "answer": "A",
    "explanation": "Für Berufe der freien Berufe ist die jeweilige berufsständische Kammer zuständige Stelle, bei Rechtsanwaltsfachangestellten also die Rechtsanwaltskammer. Handwerk und Landwirtschaft haben eigene Kammern.",
    "id": 171
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Landwirt möchte eine Landwirtin ausbilden lassen. Welche Stelle ist zuständige Stelle?",
    "options": {
      "A": "Die Landwirtschaftskammer.",
      "B": "Die Industrie- und Handelskammer.",
      "C": "Die Handwerkskammer.",
      "D": "Das Jugendamt des Landkreises."
    },
    "answer": "A",
    "explanation": "Für die Berufsausbildung in der Landwirtschaft ist die Landwirtschaftskammer die zuständige Stelle. Die anderen Kammern sind für Handel, Industrie, Dienstleistung und Handwerk zuständig.",
    "id": 172
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Eine Handelskette bildet Kaufleute im Einzelhandel aus. Welche Stelle führt das Verzeichnis der Berufsausbildungsverhältnisse?",
    "options": {
      "A": "Die Agentur für Arbeit am Sitz des Unternehmens.",
      "B": "Die Berufsschule, die die Auszubildende unterrichtet.",
      "C": "Die Industrie- und Handelskammer als zuständige Stelle.",
      "D": "Die Handwerkskammer, weil dort auch Einzelhandelsbetriebe geführt werden."
    },
    "answer": "C",
    "explanation": "Die zuständige Stelle trägt Berufsausbildungsverhältnisse in das Verzeichnis ein. Für den Einzelhandel ist das die Industrie- und Handelskammer, nicht Arbeitsagentur oder Schule.",
    "id": 173
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Warum nutzen Betriebe überbetriebliche Ausbildung, etwa die überbetriebliche Lehrlingsunterweisung im Handwerk?",
    "options": {
      "A": "Um die Berufsschule ganz zu ersetzen und die Ausbildungszeit des Berufs zu verkürzen.",
      "B": "Um Inhalte zu vermitteln, die der Betrieb wegen seiner Spezialisierung nicht selbst abdecken kann.",
      "C": "Um die Ausbildungsvergütung während der Lehrgänge nicht weiterzahlen zu müssen und Kosten zu sparen.",
      "D": "Um Auszubildende bei guten Leistungen von der Abschlussprüfung der Kammer zu befreien."
    },
    "answer": "B",
    "explanation": "Überbetriebliche Lehrgänge ergänzen die betriebliche Ausbildung dort, wo der Betrieb nicht alle Inhalte vermitteln kann. Berufsschule, Vergütung und Prüfung bleiben davon unberührt.",
    "id": 174
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Auszubildender besucht einen vierwöchigen überbetrieblichen Lehrgang in einer Bildungsstätte. Wie ist die Ausbildungsvergütung in dieser Zeit zu behandeln?",
    "options": {
      "A": "Sie entfällt, weil der Auszubildende in dieser Zeit nicht im Betrieb arbeitet und keine Leistung erbringt.",
      "B": "Sie wird fortgezahlt, weil die Freistellung für Maßnahmen außerhalb zur Ausbildungszeit zählt.",
      "C": "Sie wird zur Hälfte weitergezahlt, die übrige Zeit wird vom Urlaub des Auszubildenden abgezogen.",
      "D": "Sie wird von der Kammer übernommen, der Betrieb muss in dieser Zeit nichts zahlen."
    },
    "answer": "B",
    "explanation": "Die Freistellung für Ausbildungsmaßnahmen außerhalb der Ausbildungsstätte (§ 15 BBiG) bedeutet Fortzahlung der Vergütung (§ 19 BBiG). Der Betrieb bleibt zahlungspflichtig, Urlaub wird nicht angerechnet.",
    "id": 175
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Der Ausbildungsplan eines Leitbetriebs sieht 36 Monate Ausbildung vor, davon acht Monate bei einem Partnerbetrieb. Wie viele Monate verbringt der Auszubildende im Leitbetrieb?",
    "options": {
      "A": "24 Monate.",
      "B": "28 Monate.",
      "C": "32 Monate.",
      "D": "30 Monate."
    },
    "answer": "B",
    "explanation": "36 Monate minus 8 Monate beim Partnerbetrieb ergibt 28 Monate im Leitbetrieb. Der Leitbetrieb bleibt Ausbildender und verantwortet auch die Zeit beim Partner.",
    "id": 176
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Aussage über die Verantwortlichkeit im Ausbildungsverbund trifft zu?",
    "options": {
      "A": "Die Verantwortung liegt beim Auszubildenden, der den Ablauf der Abschnitte selbst organisiert.",
      "B": "Die Verantwortung geht auf die Berufsschule über, sobald ein Verbund besteht.",
      "C": "Der Verbund hebt die Pflichten des Ausbildenden aus dem Ausbildungsvertrag auf.",
      "D": "Für die Ausbildungsabschnitte und die Gesamtzeit muss klar sein, wer verantwortlich ist."
    },
    "answer": "D",
    "explanation": "§ 10 Abs. 5 BBiG lässt den Verbund nur zu, wenn die Verantwortlichkeit für die einzelnen Abschnitte und die Gesamtzeit sichergestellt ist. Die Pflichten des Ausbildenden bleiben bestehen.",
    "id": 177
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Fachinformatiker-Ausbildungsbetrieb hat keine eigene Kundenbetreuung. Welche Lösung passt zum Verbundgedanken?",
    "options": {
      "A": "Der Auszubildende lernt die Kundenbetreuung aus Lehrbüchern und Videos im eigenen Betrieb selbstständig.",
      "B": "Er durchläuft diesen Abschnitt bei einem Kooperationsbetrieb, der die Inhalte abdecken kann.",
      "C": "Der Betrieb lässt den Abschnitt im Ausbildungsplan ersatzlos entfallen.",
      "D": "Der Auszubildende holt den Abschnitt erst nach der Abschlussprüfung im Betrieb nach."
    },
    "answer": "B",
    "explanation": "Fehlende Inhalte werden im Verbund durch einen Partner vermittelt, sodass das Berufsbild vollständig bleibt. Streichen oder Verschieben hinter die Prüfung widerspricht der Ausbildungsordnung.",
    "id": 178
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Was ist ein Merkmal der Auftragsausbildung gegenüber dem Ausbildungskonsortium?",
    "options": {
      "A": "Alle beteiligten Betriebe schließen mit allen Auszubildenden gleichberechtigte Verträge.",
      "B": "Die Kammer ist Vertragspartner und übernimmt die gesamte Ausbildungsvergütung und die Prüfungsgebühren.",
      "C": "Der Auftraggeber bleibt Ausbildender und der Auftragnehmer vermittelt nur einzelne Abschnitte.",
      "D": "Es gibt keinen Vertragsbetrieb, die Auszubildenden sind Mitglieder des Verbunds."
    },
    "answer": "C",
    "explanation": "Bei der Auftragsausbildung bleibt der Vertragsbetrieb allein Ausbildender und kauft Teile der Ausbildung ein. Im Konsortium dagegen haben mehrere Betriebe jeweils eigene Verträge.",
    "id": 179
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welcher Vorteil gilt im Ausbildungsverbund auch für die Auszubildenden?",
    "options": {
      "A": "Sie erhalten eine höhere Ausbildungsvergütung als in Einzelbetrieben, weil der Verbund sie finanziert.",
      "B": "Sie sind von der Berufsschulpflicht befreit, weil mehr Praxis stattfindet.",
      "C": "Sie lernen mehrere Betriebe und Arbeitsweisen kennen und erwerben ein breiteres Berufsprofil.",
      "D": "Sie dürfen die Abschlussprüfung mehrfach ohne Frist wiederholen, ohne Nachteile."
    },
    "answer": "C",
    "explanation": "Der Wechsel zwischen Betrieben verbreitert das Spektrum der Inhalte und Erfahrungen. Vergütung, Berufsschulpflicht und Prüfungswiederholung sind unabhängig vom Verbund geregelt.",
    "id": 180
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Betrieb möchte als Neugründer erstmals ausbilden. Wie läuft die Eignungsfeststellung üblicherweise ab?",
    "options": {
      "A": "Der Betrieb bildet zunächst ein Jahr lang aus und lässt sich danach von der Berufsschule bewerten und zulassen.",
      "B": "Das Finanzamt prüft die Ausbildungsstätte und erteilt die Ausbildungsberechtigung.",
      "C": "Die zuständige Stelle prüft Ausbildungsstätte und Ausbilder, bevor das Verhältnis eingetragen wird.",
      "D": "Die Eignung wird vom Betriebsrat festgestellt, die Kammer erhält darüber eine Mitteilung."
    },
    "answer": "C",
    "explanation": "Die Kammer als zuständige Stelle prüft die Eignung der Stätte und der Ausbilder und trägt Ausbildungsverträge in das Verzeichnis ein. Berufsschule, Finanzamt und Betriebsrat haben diese Aufgabe nicht.",
    "id": 181
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Aussage zur Eignung von Ausbildenden ist nach § 29 BBiG richtig?",
    "options": {
      "A": "Wer wiederholt oder schwer gegen das Berufsbildungsgesetz verstoßen hat, ist persönlich nicht geeignet.",
      "B": "Die persönliche Eignung hängt vom polizeilichen Führungszeugnis des Betriebs ab.",
      "C": "Straftaten gegen das Vermögen schließen die persönliche Eignung aus, andere Delikte nicht.",
      "D": "Persönliche Eignung wird bei Ausbildern geprüft, bei Ausbildenden entfällt die Prüfung."
    },
    "answer": "A",
    "explanation": "Persönlich ungeeignet ist insbesondere, wer Kinder und Jugendliche nicht beschäftigen darf oder wiederholt beziehungsweise schwer gegen das Gesetz verstoßen hat. Beides betrifft Ausbildende wie Ausbilder.",
    "id": 182
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Aussage zur Rolle der Ausbildungsbeauftragten ist richtig?",
    "options": {
      "A": "Sie ersetzen den Ausbilder und tragen die Gesamtverantwortung für die Ausbildung.",
      "B": "Sie sind von der Kammer bestellte Kontrolleure der Ausbildungsstätte im Kammerbezirk.",
      "C": "Sie werden von den Auszubildenden gewählt und vertreten deren Interessen im Betrieb.",
      "D": "Sie wirken unter Verantwortung des Ausbilders mit und müssen persönlich und fachlich geeignet sein."
    },
    "answer": "D",
    "explanation": "Ausbildungsbeauftragte unterstützen in der Fachabteilung und bleiben dem Ausbilder zugeordnet. Die Gesamtverantwortung trägt der Ausbilder beziehungsweise Ausbildende.",
    "id": 183
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Betrieb möchte Hauptschülerinnen und Hauptschüler ausbilden, hält aber nur wenige Inhalte des Berufsbilds für vermittelbar. Welche Lösung ist rechtlich sinnvoll?",
    "options": {
      "A": "Den Ausbildungsplan auf die Inhalte verkürzen, die der Betrieb vermitteln kann und will.",
      "B": "Die Hauptschüler mit niedrigerem Anspruch ausbilden und die Prüfung für sie deutlich erleichtern lassen.",
      "C": "Fehlende Inhalte durch Verbund, Lehrgänge oder Kooperationen abdecken, nicht durch Kürzung der Ordnung.",
      "D": "Die Ausbildung beginnen und im letzten Jahr prüfen, welche Lücken noch bestehen."
    },
    "answer": "C",
    "explanation": "Inhalte der Ausbildungsordnung sind verbindlich. Lücken werden durch Verbund, überbetriebliche Maßnahmen oder Kooperation geschlossen. Eine Kürzung oder Prüfungserleichterung für bestimmte Schulabschlüsse gibt es nicht.",
    "id": 184
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welches Dokument weist die erfolgreich abgeschlossene Ausbildereignungsprüfung nach der AEVO nach?",
    "options": {
      "A": "Eine Teilnahmebescheinigung der Berufsschule für einen Pädagogikkurs.",
      "B": "Das Zeugnis der zuständigen Stelle über die bestandene Ausbilder-Eignungsprüfung.",
      "C": "Ein Zertifikat des Betriebsrats über die Teilnahme an Ausbilderschulungen.",
      "D": "Eine Bestätigung des Arbeitsamts über die Arbeitserfahrung."
    },
    "answer": "B",
    "explanation": "Die Prüfung nach der AEVO wird bei der zuständigen Stelle abgelegt, und diese stellt das Zeugnis aus. Schul-, Betriebsrats- oder Arbeitsamtsbescheinigungen ersetzen es nicht.",
    "id": 185
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Aussage zu den Handlungsfeldern der AEVO ist richtig?",
    "options": {
      "A": "Die Eignung umfasst sechs Handlungsfelder, darunter auch Buchführung, Steuerrecht und Betriebswirtschaft.",
      "B": "Es gibt vier Handlungsfelder, von der Prüfung der Voraussetzungen bis zum Abschluss der Ausbildung.",
      "C": "Die Eignung umfasst die Planung der Ausbildung, jedoch nicht deren Durchführung.",
      "D": "Die Eignung umfasst Rechtsfragen des Berufsbildungsgesetzes, aber keine Fragen des Jugendarbeitsschutzes."
    },
    "answer": "B",
    "explanation": "§ 2 und § 3 AEVO nennen vier Handlungsfelder: Voraussetzungen prüfen und planen, vorbereiten und mitwirken, durchführen, abschließen. Buchführung und Steuerrecht gehören nicht dazu.",
    "id": 186
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Im Ausbildungsvertrag eines Mittelständlers wird als Ausbilder die Mitarbeiterin Frau Roth genannt, die kurz danach kündigt. Welche Folge hat das für das Ausbildungsverhältnis?",
    "options": {
      "A": "Das Ausbildungsverhältnis endet sofort, weil der im Vertrag benannte Ausbilder ausscheidet.",
      "B": "Der Auszubildende erhält das Recht auf sofortige Kündigung und einen Ausbildungsplatz beim Wettbewerber.",
      "C": "Der Vertrag muss neu geschlossen und neu eingetragen werden, die Probezeit beginnt von vorn.",
      "D": "Keine automatische Beendigung: Der Ausbildende bestellt einen neuen Ausbilder, der Vertrag läuft weiter."
    },
    "answer": "D",
    "explanation": "Das Ausbildungsverhältnis besteht mit dem Ausbildenden, nicht mit dem Ausbilder. Scheidet dieser aus, ist Ersatz zu bestellen, aber der Vertrag läuft weiter.",
    "id": 187
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Eigenschaft gehört zur persönlichen Eignung eines Ausbilders im weiteren Sinn, wie sie in Prüfungsaufgaben betont wird?",
    "options": {
      "A": "Vorbildverhalten, Zuverlässigkeit und der verantwortungsvolle Umgang mit Jugendlichen.",
      "B": "Ein überdurchschnittlicher Abschluss im Fach Mathematik und in den Naturwissenschaften der Schule.",
      "C": "Ein Alter von mindestens fünfzig Jahren und langjährige Führungserfahrung.",
      "D": "Die Mitgliedschaft in einer Gewerkschaft oder einem Berufsverband."
    },
    "answer": "A",
    "explanation": "Persönliche Eignung bedeutet auch Vorbildfunktion, Zuverlässigkeit und angemessener Umgang mit jungen Menschen. Alter, Mathematiknote oder Verbandsmitgliedschaft sind keine Kriterien.",
    "id": 188
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Stelle entscheidet über die Befreiung vom Nachweis der berufs- und arbeitspädagogischen Eignung?",
    "options": {
      "A": "Die Berufsschule am Wohnort des Ausbilders.",
      "B": "Das zuständige Arbeitsgericht im Eilverfahren.",
      "C": "Die zuständige Stelle, also die jeweilige Kammer.",
      "D": "Der Betriebsrat auf Antrag der Geschäftsleitung."
    },
    "answer": "C",
    "explanation": "Über Ausnahmen oder Befreiungen vom Nachweis entscheidet die zuständige Stelle. Schule, Arbeitsgericht und Betriebsrat sind dafür nicht berufen.",
    "id": 189
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Bäckermeister möchte neben seiner eigenen Ausbildungsberechtigung einen Auszubildenden einstellen, der unter 18 Jahre alt ist. Was muss er außerdem beachten?",
    "options": {
      "A": "Das Jugendarbeitsschutzgesetz gilt bei Auszubildenden erst, wenn sie unter 16 Jahre alt sind.",
      "B": "Die Regeln der Handwerksordnung, nicht aber die Vorschriften zu Arbeitszeit und Urlaubsansprüchen.",
      "C": "Die Pflicht, dass der Jugendliche bei Betriebsbeginn das Jugendamt informiert.",
      "D": "Die Bestimmungen des Jugendarbeitsschutzgesetzes, etwa zu Arbeitszeit, Pausen und Untersuchungen."
    },
    "answer": "D",
    "explanation": "Das Jugendarbeitsschutzgesetz gilt auch für Auszubildende unter 18 Jahren und regelt unter anderem Arbeitszeit, Pausen und ärztliche Untersuchungen. Eine Meldung an das Jugendamt ist nicht nötig.",
    "id": 190
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Aufgabe hat die Berufsschule im dualen System im Verhältnis zur Ausbildungsstätte?",
    "options": {
      "A": "Sie prüft vor Ort die Eignung der Ausbildungsstätte und der Ausbilder im Auftrag der Kammer.",
      "B": "Sie schließt die Ausbildungsverträge mit den Auszubildenden ab.",
      "C": "Sie vermittelt fachtheoretische und allgemeine Inhalte und ergänzt die Praxis im Betrieb.",
      "D": "Sie ersetzt die betriebliche Praxis, wenn der Betrieb nicht geeignet ist."
    },
    "answer": "C",
    "explanation": "Im dualen System teilen sich Betrieb und Berufsschule die Aufgaben: Praxis im Betrieb, Theorie in der Schule. Die Eignungsprüfung der Betriebe liegt bei der Kammer.",
    "id": 191
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Ausbildungsbetrieb fällt durch fehlende Arbeitsschutzmaßnahmen auf. Welche Konsequenz kann das für die Eignung der Ausbildungsstätte haben?",
    "options": {
      "A": "Keine, denn Arbeitsschutz hat mit der Eignung der Ausbildungsstätte nichts zu tun.",
      "B": "Die Ausbildungsverhältnisse enden mit der Feststellung der Mängel sofort und ohne Frist für den Betrieb.",
      "C": "Die Ausbildungsvergütung darf für die Dauer der Mängel um die Hälfte gekürzt werden.",
      "D": "Die zuständige Stelle kann Mängel rügen und Fristen zur Beseitigung setzen, bis hin zur Untersagung."
    },
    "answer": "D",
    "explanation": "Eine geeignete Ausbildungsstätte muss Arbeits- und Gesundheitsschutz einhalten. Bei Mängeln kann die Kammer beraten, Fristen setzen und im äußersten Fall untersagen lassen.",
    "id": 192
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Aussage über Ausbildungsberufe mit Schwerpunkten oder Fachrichtungen trifft zu?",
    "options": {
      "A": "Der Betrieb legt mit der Wahl der Fachrichtung fest, welche Inhalte vertieft vermittelt werden müssen.",
      "B": "Die Fachrichtung wird erst nach der Abschlussprüfung durch die Kammer zugewiesen.",
      "C": "Fachrichtungen bestimmt die Berufsschule, der Betrieb hat darauf keinen Einfluss.",
      "D": "Fachrichtungen verkürzen die Ausbildung um ein volles Ausbildungsjahr, wenn der Betrieb und die Kammer zustimmen."
    },
    "answer": "A",
    "explanation": "Die Wahl der Fachrichtung steuert den Ausbildungsplan, weil davon die Vertiefungsinhalte abhängen. Sie wird vor Beginn festgelegt, nicht nach der Prüfung.",
    "id": 193
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Betrieb nimmt einen Praktikanten und einen Einstiegsqualifizierten auf. Worin unterscheiden sich beide von Auszubildenden vor allem?",
    "options": {
      "A": "Beide stehen nicht in einem Berufsausbildungsverhältnis mit Abschlussprüfung nach dem BBiG.",
      "B": "Beide erhalten dieselbe Vergütung wie Auszubildende im dritten Ausbildungsjahr, ohne Vertrag.",
      "C": "Beide müssen die Zwischenprüfung ablegen, um im Betrieb weiterarbeiten zu können.",
      "D": "Beide sind von der Pflicht befreit, die Regeln des Jugendarbeitsschutzes einzuhalten."
    },
    "answer": "A",
    "explanation": "Praktikum und Einstiegsqualifizierung sind keine Berufsausbildung mit Prüfungsanspruch. Jugendarbeitsschutz gilt aber weiter, und eine feste Vergütung wie im dritten Ausbildungsjahr besteht nicht.",
    "id": 194
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Bewerber bringt ein Zeugnis über eine abgeschlossene Berufsfachschule mit. Was kann das für die Ausbildung bedeuten?",
    "options": {
      "A": "Die Ausbildungsordnung gilt für ihn nicht, er darf ohne betrieblichen Ausbildungsplan ausgebildet werden.",
      "B": "Er muss die Ausbildung im zweiten Lehrjahr beginnen und die Zwischenprüfung nicht ablegen.",
      "C": "Er wird dadurch als Ausbilder anerkannt und darf selbst Lehrlinge einstellen.",
      "D": "Die Ausbildungszeit kann auf Antrag verkürzt werden, wenn das Ziel erreichbar bleibt."
    },
    "answer": "D",
    "explanation": "Eine abgeschlossene Vorbildung kann die Ausbildungszeit verkürzen, wenn das Ziel erreichbar bleibt. Ausbildungsordnung, Zwischenprüfung und Ausbilderrolle bleiben unberührt.",
    "id": 195
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Eine Stadtverwaltung möchte Verwaltungsfachangestellte ausbilden. Welche Stelle ist dafür zuständige Stelle im Sinne des Berufsbildungsgesetzes?",
    "options": {
      "A": "Eine nach Landesrecht bestimmte Stelle des öffentlichen Dienstes, etwa eine Landesbehörde.",
      "B": "Die Handwerkskammer, weil Verwaltungen auch handwerkliche Aufgaben erledigen.",
      "C": "Die Berufsschule, die auch die Ausbildungsverträge der gesamten Verwaltung registriert und überwacht.",
      "D": "Die Landwirtschaftskammer als Kammer für ländliche Gemeinden."
    },
    "answer": "A",
    "explanation": "Im öffentlichen Dienst bestimmt das Landesrecht die zuständige Stelle, häufig eine übergeordnete Behörde. Handwerks- und Landwirtschaftskammer sind für ihre Berufsfelder zuständig, die Schule führt kein Verzeichnis.",
    "id": 196
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Partnerbetrieb im Verbund übernimmt einen sechsmonatigen Ausbildungsabschnitt. Welche Anforderung gilt für dessen Ausbildungsperson?",
    "options": {
      "A": "Sie braucht keine Eignung, weil der Leitbetrieb die Verantwortung trägt.",
      "B": "Sie muss persönlich und fachlich geeignet sein, so wie es für jede Ausbildung gilt.",
      "C": "Sie muss vom Leitbetrieb als Ausbilderin im Handelsregister eingetragen worden sein.",
      "D": "Sie muss von der Berufsschule des Auszubildenden vorab als Ausbilderin bestätigt worden sein."
    },
    "answer": "B",
    "explanation": "Auch im Partnerbetrieb müssen Ausbildungspersonen geeignet sein, denn dort werden Ausbildungsinhalte vermittelt. Der Leitbetrieb koordiniert, ersetzt diese Eignung aber nicht.",
    "id": 197
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Welche Aussage verwechselt Ausbildenden und Ausbilder und ist deshalb FALSCH?",
    "options": {
      "A": "Der Ausbildende ist der Arbeitgeber, mit dem der Auszubildende den Vertrag schließt.",
      "B": "Der Ausbilder ist Vertragspartner des Auszubildenden und schließt den Berufsausbildungsvertrag ab.",
      "C": "Der Ausbilder vermittelt die Inhalte und braucht dafür die erforderliche Eignung.",
      "D": "Ausbildender und Ausbilder können in kleinen Betrieben dieselbe Person sein."
    },
    "answer": "B",
    "explanation": "Vertragspartner ist der Ausbildende, nicht der Ausbilder. Der Ausbilder vermittelt Inhalte. In Kleinbetrieben fallen beide Rollen oft zusammen.",
    "id": 198
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Ein Betrieb möchte wissen, welche Ausbildungsberufe es überhaupt gibt und welche Inhalte sie verlangen. Welche Quelle ist dafür am besten geeignet?",
    "options": {
      "A": "Das Verzeichnis der Berufsausbildungsverhältnisse der zuständigen Kammer mit den laufenden Verträgen.",
      "B": "Der Lehrplan einer beliebigen Berufsschule im Ort, ohne Bezug zu Betrieben.",
      "C": "Der Berufsbildungsbericht der Bundesregierung mit den Ausbildungszahlen des letzten Jahres.",
      "D": "Das Verzeichnis anerkannter Ausbildungsberufe des Bundesinstituts samt Ausbildungsordnungen."
    },
    "answer": "D",
    "explanation": "Das Verzeichnis des Bundesinstituts für Berufsbildung listet alle anerkannten Berufe, und die Ordnungen nennen Inhalte und Dauer. Das Verzeichnis der Kammer, der Berufsbildungsbericht und ein beliebiger Lehrplan geben das nicht verbindlich her.",
    "id": 199
  },
  {
    "domain": "ha1_betriebseignung_verbund",
    "question": "Frau Ostermann leitet eine Fachabteilung und vermittelt Auszubildenden täglich Inhalte, ist aber nicht zur Ausbilderin bestellt worden. Was folgt daraus?",
    "options": {
      "A": "Nichts, denn jede Fachkraft mit Berufserfahrung gilt als ordnungsgemäß bestellte Ausbilderin.",
      "B": "Der Ausbildende sollte sie ausdrücklich als Ausbilderin benennen und ihre Eignung sicherstellen.",
      "C": "Die Auszubildenden dürfen weiter dort lernen, der Ausbildende muss die Kammer jedoch jährlich informieren.",
      "D": "Der Ausbildungsvertrag wird rückwirkend unwirksam und muss neu geschlossen werden."
    },
    "answer": "B",
    "explanation": "Wer ausbildet, soll ausdrücklich beauftragt sein, und seine Eignung muss stimmen. Eine bloße Duldung genügt nicht, der Vertrag wird dadurch aber nicht unwirksam.",
    "id": 200
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Die Bäckerei Krüger bildet erstmals eine Fachverkäuferin aus. Die Ausbilderin möchte wissen, wo verbindlich steht, welche Fertigkeiten, Kenntnisse und Fähigkeiten mindestens vermittelt werden müssen. Wo findet sie das?",
    "options": {
      "A": "Im Rahmenlehrplan der Kultusministerkonferenz, der die Inhalte für den Betrieb festlegt",
      "B": "Im Berufsbildungsgesetz, das alle Inhalte jedes Berufs einzeln aufzählt",
      "C": "In der Ausbildungsordnung des Berufs, einer Rechtsverordnung des Bundes",
      "D": "Im regionalen Tarifvertrag, der die Ausbildungsinhalte der Branche regelt"
    },
    "answer": "C",
    "explanation": "Die Ausbildungsordnung ist eine Rechtsverordnung des Bundes und legt die Mindestinhalte des Berufs fest. Der Rahmenlehrplan betrifft nur die Berufsschule, ein Tarifvertrag regelt vor allem Vergütung und Urlaub, und das Berufsbildungsgesetz nennt nur allgemeine Grundsätze.",
    "id": 201
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Auszubildender fragt, wer eigentlich den Rahmenlehrplan für den Berufsschulunterricht seines Berufs erarbeitet. Welche Antwort ist richtig?",
    "options": {
      "A": "Die Kultusministerkonferenz der Länder, weil die Berufsschule Ländersache ist",
      "B": "Die Bundesagentur für Arbeit gemeinsam mit den Gewerkschaften der jeweiligen Branche",
      "C": "Die zuständige Industrie- und Handelskammer, weil sie die Prüfungen abnimmt",
      "D": "Das Bundesinstitut für Berufsbildung, ohne Beteiligung der Länder"
    },
    "answer": "A",
    "explanation": "Schulische Bildung ist Sache der Länder, deshalb beschließt die Kultusministerkonferenz die Rahmenlehrpläne. Die Kammer ist für den betrieblichen Teil und die Prüfungen zuständig, das Bundesinstitut wirkt nur bei der Ausbildungsordnung mit.",
    "id": 202
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "In der Ausbildungsordnung für einen Beruf ist ein Ausbildungsrahmenplan als Anlage beigefügt. Wozu dient dieser Plan?",
    "options": {
      "A": "Er legt fest, an welchen Wochentagen die Berufsschule stattfinden muss und wie viele Stunden sie umfasst",
      "B": "Er gliedert die Mindestinhalte sachlich und zeitlich und dient als Grundlage des betrieblichen Plans",
      "C": "Er ersetzt den Ausbildungsvertrag, sobald der Betrieb ihn unterschrieben und der Kammer vorgelegt hat",
      "D": "Er enthält die Fragen der Abschlussprüfung, die der Prüfungsausschuss den Prüflingen später stellt"
    },
    "answer": "B",
    "explanation": "Der Ausbildungsrahmenplan überträgt die Ausbildungsordnung in eine Gliederung nach Inhalten und Zeitrichtwerten. Der Betrieb leitet daraus seinen eigenen Ausbildungsplan ab. Er ersetzt weder den Vertrag noch regelt er Schultage oder Prüfungsfragen.",
    "id": 203
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Die Metallbau Hoffmann GmbH hat keine CNC-Fräsmaschine, der Rahmenplan verlangt aber entsprechende Kenntnisse. Was ist die zulässige Lösung?",
    "options": {
      "A": "Der Auszubildende lernt den Inhalt im Selbststudium aus dem Lehrbuch der Berufsschule und dem Internet",
      "B": "Der Inhalt wird im Ausbildungsplan gestrichen, weil der Betrieb ihn nicht anbieten kann",
      "C": "Die Berufsschule übernimmt diesen Inhalt und ersetzt damit die betriebliche Vermittlung",
      "D": "Die Inhalte werden in einem Partnerbetrieb oder in einer überbetrieblichen Bildungsstätte ergänzt"
    },
    "answer": "D",
    "explanation": "Fehlende Inhalte dürfen nicht einfach entfallen, denn die Ausbildungsordnung ist verbindlich. Der Betrieb kann Verbundausbildung oder überbetriebliche Unterweisung nutzen. Die Berufsschule ergänzt, ersetzt aber die betriebliche Praxis nicht.",
    "id": 204
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Ausbilder will die zeitliche Reihenfolge der Inhalte im Ausbildungsplan ändern, weil die Auftragslage es verlangt. Wann ist das zulässig?",
    "options": {
      "A": "Wenn der Ausbilder es für sinnvoll hält, denn der Rahmenplan ist eine unverbindliche Empfehlung",
      "B": "Wenn die Kammer es vorab erlaubt, denn jede Abweichung von der zeitlichen Gliederung verstößt sonst gegen das Gesetz",
      "C": "Wenn betriebliche Besonderheiten es erfordern und das Ausbildungsziel nicht gefährdet wird",
      "D": "Wenn der Betriebsrat jeder einzelnen Änderung schriftlich zustimmt und die Kammer informiert wird"
    },
    "answer": "C",
    "explanation": "Der Rahmenplan lässt Abweichungen zu, wenn betriebliche Besonderheiten sie begründen, solange das Ausbildungsziel erreicht wird. Er ist also weder beliebig änderbar noch starr. Eine Zustimmung des Betriebsrats für jede Änderung ist dafür nicht vorgeschrieben.",
    "id": 205
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche Aussage über das Verhältnis von Ausbildungsordnung und betrieblichem Ausbildungsplan trifft zu?",
    "options": {
      "A": "Beide Dokumente sind identisch und werden von der Berufsschule gemeinsam erstellt",
      "B": "Die Ausbildungsordnung muss der Betrieb jährlich neu verfassen und der Kammer vorlegen",
      "C": "Der betriebliche Plan gilt bundesweit, die Ausbildungsordnung gilt für den jeweiligen Betrieb",
      "D": "Die Ausbildungsordnung gilt bundesweit, der betriebliche Plan setzt sie für den Betrieb um"
    },
    "answer": "D",
    "explanation": "Die Ausbildungsordnung ist ein bundesweit einheitlicher Rechtsrahmen. Der betriebliche Ausbildungsplan wird vom Ausbildungsbetrieb erstellt und passt die Inhalte an die eigenen Abteilungen und Abläufe an.",
    "id": 206
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Frau Demir plant für ihre neue Auszubildende, jeden Tag dort mitzuarbeiten, wo gerade Personal fehlt. Einen Plan nach Ausbildungsrahmenplan gibt es nicht. Wie ist das zu bewerten?",
    "options": {
      "A": "Das ist zulässig, weil das Lernen im Arbeitsprozess den Ausbildungsplan ersetzen kann",
      "B": "Das ist zulässig, solange die Auszubildende die volle Vergütung erhält und Überstunden ausgeglichen werden",
      "C": "Das ist zulässig, wenn die Berufsschule die Lücken in der Praxis ausgleicht",
      "D": "Das ist unzulässig, weil die Ausbildung planmäßig sachlich und zeitlich gegliedert sein muss"
    },
    "answer": "D",
    "explanation": "Das Berufsbildungsgesetz verlangt, dass die Ausbildung planmäßig sachlich und zeitlich gegliedert vermittelt wird. Bloße Mitarbeit nach Personalbedarf erfüllt das nicht. Die Vergütung oder die Berufsschule ändern daran nichts.",
    "id": 207
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche der folgenden Positionen gehört seit der Neuordnung zu den Standardberufsbildpositionen, die in allen modernisierten Ausbildungsordnungen vorkommen?",
    "options": {
      "A": "Vorbereitung auf die Meisterprüfung",
      "B": "Kostenrechnung im Detail",
      "C": "Digitalisierte Arbeitswelt",
      "D": "Fremdsprachige Verhandlungsführung"
    },
    "answer": "C",
    "explanation": "Zu den Standardberufsbildpositionen zählen unter anderem Organisation des Ausbildungsbetriebs, Sicherheit und Gesundheit bei der Arbeit, Umweltschutz und Nachhaltigkeit sowie die digitalisierte Arbeitswelt. Die anderen Inhalte sind keine Pflichtpositionen für alle Berufe.",
    "id": 208
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Berufsbild in der Ausbildungsordnung nennt \"Umweltschutz und Nachhaltigkeit\" als Position. Der Ausbilder meint, das gehöre nur in die Berufsschule. Was ist richtig?",
    "options": {
      "A": "Sie gehört zum Mindestinhalt und muss im Betrieb vermittelt werden",
      "B": "Die Position betrifft den Berufsschulunterricht und nicht den Betrieb",
      "C": "Die Position ist für Großbetriebe mit Umweltbeauftragten verbindlich",
      "D": "Der Betrieb darf die Position weglassen, wenn er keine Umweltauflagen hat"
    },
    "answer": "A",
    "explanation": "Die Standardberufsbildpositionen sind verbindlicher Teil der betrieblichen Ausbildung in allen Betrieben. Sie lassen sich im Alltag mit konkreten Aufgaben verknüpfen, etwa Abfalltrennung oder Energieverbrauch.",
    "id": 209
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Die Ausbildungsordnung eines Berufs sieht eine gestreckte Abschlussprüfung vor. Was bedeutet das für die Auszubildende Lena?",
    "options": {
      "A": "Sie legt die Abschlussprüfung doppelt ab und der bessere Versuch wird gewertet",
      "B": "Sie darf Teil 1 selbst terminieren, solange sie ihn im letzten Jahr ablegt",
      "C": "Sie schreibt eine Zwischenprüfung, deren Ergebnis für die Note der Abschlussprüfung keine Rolle spielt",
      "D": "Teil 1 findet vor Ausbildungsende statt und zählt zum Ergebnis der Abschlussprüfung"
    },
    "answer": "D",
    "explanation": "Bei der gestreckten Abschlussprüfung ersetzt Teil 1 die Zwischenprüfung und zählt zum Prüfungsergebnis. Die Ausbildungsordnung bestimmt Zeitpunkt und Gewichtung, die Auszubildende wählt den Termin nicht selbst.",
    "id": 210
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche Inhalte der Ausbildungsordnung bestimmen, was Prüflinge in Zwischen- und Abschlussprüfung nachweisen müssen?",
    "options": {
      "A": "Die Lernziele des betrieblichen Ausbildungsplans, den der Betrieb für die Prüfung aufstellt",
      "B": "Die Prüfungsordnung der Kammer, die die Prüfungsinhalte für den Beruf festlegt",
      "C": "Die Prüfungsanforderungen, die dort für den jeweiligen Beruf festgelegt sind",
      "D": "Der Lehrplan der Berufsschule, ergänzt durch betriebliche Beurteilungen und Zeugnisse"
    },
    "answer": "C",
    "explanation": "Die Ausbildungsordnung enthält die Prüfungsanforderungen und damit die Grundlage für die Prüfungsaufgaben. Die Prüfungsordnung der Kammer regelt das Verfahren, nicht die Inhalte.",
    "id": 211
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Die Handelskammer erlässt für Prüfungen eine Prüfungsordnung. Wer beschließt diese in der Kammer?",
    "options": {
      "A": "Die Vollversammlung der zuständigen Stelle",
      "B": "Der Berufsbildungsausschuss der zuständigen Stelle",
      "C": "Das Kultusministerium des jeweiligen Bundeslandes",
      "D": "Der Prüfungsausschuss selbst nach der ersten Prüfung"
    },
    "answer": "B",
    "explanation": "Die Prüfungsordnung der Kammer wird vom Berufsbildungsausschuss beschlossen, in dem Arbeitgeber, Arbeitnehmer und Lehrkräfte der Berufsschulen vertreten sind. Das Kultusministerium ist dafür nicht zuständig.",
    "id": 212
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Wer wirkt bei der Erarbeitung einer neuen Ausbildungsordnung maßgeblich mit?",
    "options": {
      "A": "Sachverständige der Sozialpartner, das Bundesinstitut für Berufsbildung und der Bund",
      "B": "Die zuständige Kammer, auf Wunsch ihrer Mitglieder und Berufsverbände",
      "C": "Ein einzelner Ausbildungsbetrieb, der den Beruf neu anbieten möchte, gemeinsam mit der Kammer",
      "D": "Die Berufsschullehrer des jeweiligen Landes und der zuständige Kultusminister"
    },
    "answer": "A",
    "explanation": "An der Entstehung der Ausbildungsordnung beteiligen sich Sozialpartner, das Bundesinstitut für Berufsbildung und der Bund. Die Länder arbeiten parallel am Rahmenlehrplan, damit beide Dokumente aufeinander abgestimmt sind.",
    "id": 213
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Betrieb bildet in dem anerkannten Beruf Kauffrau für Büromanagement aus. Er möchte zusätzlich Inhalte vermitteln, die in der Ausbildungsordnung nicht stehen. Ist das erlaubt?",
    "options": {
      "A": "Nein, es dürfen die in der Ausbildungsordnung genannten Inhalte nicht überschritten oder ergänzt werden",
      "B": "Ja, über die Mindestinhalte hinaus darf vermittelt werden, wenn Pflichtinhalte vollständig bleiben",
      "C": "Wenn die Berufsschule die zusätzlichen Inhalte zuvor geprüft und freigegeben hat",
      "D": "Mit vorheriger schriftlicher Genehmigung des Bundesministeriums und der zuständigen Kammer"
    },
    "answer": "B",
    "explanation": "Die Ausbildungsordnung legt Mindestanforderungen fest. Zusätzliche Inhalte sind möglich und oft sinnvoll, dürfen aber die Vermittlung der Pflichtinhalte nicht verdrängen. Eine Genehmigung ist dafür nicht erforderlich.",
    "id": 214
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Eine Großhandelsfirma bildet einen 17-Jährigen in einem Beruf aus, der nicht staatlich anerkannt ist. Was gilt?",
    "options": {
      "A": "Das ist erlaubt, sofern die Ausbildung weniger als zwei Jahre dauert",
      "B": "Das ist uneingeschränkt erlaubt, wenn die Eltern der Ausbildung ausdrücklich schriftlich zustimmen",
      "C": "Das ist erlaubt, wenn der Betrieb einen eigenen Ausbildungsplan erstellt",
      "D": "Jugendliche dürfen grundsätzlich nur in anerkannten Ausbildungsberufen ausgebildet werden"
    },
    "answer": "D",
    "explanation": "Das Berufsbildungsgesetz untersagt, Jugendliche in nicht anerkannten Berufen auszubilden. Ausnahmen gelten nur für Ausbildungen, die auf einen weiterführenden Bildungsgang vorbereiten. Zustimmung der Eltern oder ein eigener Plan heilen das nicht.",
    "id": 215
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Für einen anerkannten Ausbildungsberuf darf nur nach der Ausbildungsordnung ausgebildet werden. Welche Folgerung für den Ausbildungsplan ist richtig?",
    "options": {
      "A": "Der Plan muss den Ausbildungsrahmenplan wörtlich übernehmen und darf keine Abweichung enthalten",
      "B": "Der Plan darf Inhalte der Ordnung weglassen, wenn sie im Betrieb selten vorkommen",
      "C": "Der Plan muss alle Pflichtinhalte abdecken, darf sie aber betriebsspezifisch anordnen",
      "D": "Der Plan ist für die Eintragung bei der Kammer nötig und sonst bedeutungslos"
    },
    "answer": "C",
    "explanation": "Die Ausbildungsordnung bindet den Betrieb, der Plan darf aber die Reihenfolge und die Abteilungen an die betrieblichen Verhältnisse anpassen. Weglassen von Pflichtinhalten ist nicht zulässig.",
    "id": 216
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Bei der Eintragung eines neuen Ausbildungsvertrags in das Verzeichnis der Berufsausbildungsverhältnisse prüft die Kammer unter anderem:",
    "options": {
      "A": "ob die Berufsschule der Eintragung des Vertrags zugestimmt hat",
      "B": "ob der Betrieb in den letzten drei Geschäftsjahren Gewinn erzielt hat",
      "C": "ob der Betrieb Mitglied im zuständigen Arbeitgeberverband ist",
      "D": "ob der Vertrag den gesetzlichen Vorschriften und der Ausbildungsordnung entspricht"
    },
    "answer": "D",
    "explanation": "Die zuständige Stelle trägt den Vertrag ein, wenn er den Vorschriften des Berufsbildungsgesetzes und der Ausbildungsordnung entspricht. Wirtschaftliche Lage des Betriebs, Verbandsmitgliedschaft oder eine Zustimmung der Berufsschule sind keine Eintragungsvoraussetzungen.",
    "id": 217
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Der Ausbildungsvertrag muss die sachliche und zeitliche Gliederung der Ausbildung enthalten. Wie wird das in der Praxis meist gelöst?",
    "options": {
      "A": "Der betriebliche Ausbildungsplan wird als Anlage dem Vertrag beigefügt",
      "B": "Die Kammer erstellt die Gliederung für die Betriebe des Bezirks",
      "C": "Die Berufsschule übersendet ihren Stundenplan an die Kammer",
      "D": "Der Ausbilder trägt die Gliederung handschriftlich in das Berichtsheft ein"
    },
    "answer": "A",
    "explanation": "Die Angabe zu Art, sachlicher und zeitlicher Gliederung der Ausbildung gehört in die Niederschrift. Üblich ist, den betrieblichen Ausbildungsplan beizufügen, den der Betrieb selbst erstellt hat.",
    "id": 218
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Eine Elektronikfirma plant die Ausbildung so, dass der Auszubildende einen echten Kundenauftrag von der Anfrage bis zur Rechnung begleitet. Welcher Planungsansatz liegt vor?",
    "options": {
      "A": "Eine Fächerorientierung, bei der Themen getrennt nach Fachgebieten der Reihe nach abgearbeitet werden",
      "B": "Eine Lehrgangsplanung, die Inhalte getrennt vom Betriebsalltag in einer Werkstatt vermittelt",
      "C": "Eine Probezeitplanung, die die ersten Wochen der Ausbildung im Betrieb abdeckt",
      "D": "Eine geschäftsprozessorientierte Gestaltung, bei der ein Auftrag den Lernrahmen bildet"
    },
    "answer": "D",
    "explanation": "Bei der Geschäftsprozessorientierung lernt der Auszubildende entlang eines realen Ablaufs, hier Anfrage bis Rechnung. Dadurch wird berufliche Handlungskompetenz in echten Zusammenhängen erworben.",
    "id": 219
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Der Ausbildungsplan eines Betriebs enthält einen Versetzungsplan. Was steht darin im Kern?",
    "options": {
      "A": "Wann der Betriebsrat über die Übernahme der Auszubildenden entscheidet",
      "B": "In welchen Abteilungen der Auszubildende wann, wie lange und bei wem lernt",
      "C": "Welche Prüfungstermine die Kammer für die Auszubildenden des Betriebs festgelegt hat",
      "D": "Welche Inhalte die Berufsschule in welchem Schuljahr unterrichtet"
    },
    "answer": "B",
    "explanation": "Ein Versetzungsplan ordnet die Ausbildungsabschnitte den Abteilungen zu, nennt die Dauer und die verantwortlichen Ausbilder. Prüfungstermine und Schulinhalte sind nicht Bestandteil.",
    "id": 220
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Wie sollte ein Ausbilder die Berufsschulblöcke in seinem Ausbildungsplan berücksichtigen?",
    "options": {
      "A": "Er plant in den Blockzeiten Betriebseinsätze ein, die Schulzeit wird nicht angerechnet",
      "B": "Er stimmt den Plan mit dem Schulkalender ab, damit die Lernorte aufeinander aufbauen",
      "C": "Er verlangt von der Berufsschule, den Unterricht nach dem Betriebsplan zu richten",
      "D": "Er richtet den Plan nach den Betriebsabläufen aus, weil die Schule keine Rolle dafür spielt"
    },
    "answer": "B",
    "explanation": "Lernortkooperation heißt, betriebliche und schulische Inhalte abzustimmen. Berufsschulzeiten werden auf die Arbeitszeit angerechnet und sind kein Urlaub.",
    "id": 221
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche Hauptidee verfolgt das Berufsbildungsgesetz mit dem Begriff der beruflichen Handlungsfähigkeit?",
    "options": {
      "A": "Sie sollen Fertigkeiten und Kenntnisse selbstständig in wechselnden Situationen anwenden können",
      "B": "Sie sollen ihre Tätigkeiten im Berichtsheft lückenlos nachweisen und dadurch die Zulassung sichern",
      "C": "Sie sollen vor allem Theoriewissen auswendig wiedergeben und keine Praxis ausüben",
      "D": "Sie sollen Routinearbeiten schnell und fehlerfrei erledigen können, ohne dabei Rückfragen an Vorgesetzte zu stellen"
    },
    "answer": "A",
    "explanation": "Ziel der Berufsausbildung ist die Handlungsfähigkeit, also die Fähigkeit, Aufgaben im Beruf eigenständig und flexibel zu bewältigen. Auswendiglernen allein genügt dafür nicht.",
    "id": 222
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Ausbilder prüft seinen Plan: Das Lernziel \"Der Auszubildende erstellt eine Kundenrechnung mit Umsatzsteuer\" ist in Woche 4 vorgesehen, die dafür nötige Rechenregel wird aber erst in Woche 9 vermittelt. Was ist die richtige Schlussfolgerung?",
    "options": {
      "A": "Die Reihenfolge ist fehlerhaft, die Voraussetzung muss vor dem Ziel vermittelt werden",
      "B": "Die Reihenfolge ist richtig, weil die Berufsschule die Regel vorher behandelt",
      "C": "Die Reihenfolge ist richtig, weil Praxis vor der Theorie stehen sollte",
      "D": "Die Reihenfolge ist richtig, weil der Auszubildende die Regel dabei von selbst nebenbei lernt"
    },
    "answer": "A",
    "explanation": "Ein guter Ausbildungsplan baut logisch auf: Voraussetzungen kommen vor den Zielen, die sie benötigen. Verlässt man sich auf Zufall oder die Schule, fehlt die abgestimmte Planung.",
    "id": 223
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Ausbildungsplan ist entstanden. Was gehört zur laufenden Qualitätssicherung des Plans?",
    "options": {
      "A": "Der Plan wird jährlich zum Ausbildungsbeginn geprüft, unterjährige Änderungen sind unzulässig",
      "B": "Der Plan wird bei Abweichungen von der Kammer korrigiert, der Betrieb bleibt unbeteiligt",
      "C": "Soll-Ist-Abgleich und Anpassung, wenn sich Inhalte, Personal oder Auftragslage ändern",
      "D": "Der Plan wird nach jeder Prüfung neu geschrieben und der Kammer vorgelegt"
    },
    "answer": "C",
    "explanation": "Ein Plan ist ein lebendiges Steuerungsinstrument. Der Ausbilder vergleicht regelmäßig geplanten und tatsächlichen Stand und passt den Plan an, ohne die Pflichtinhalte aus dem Blick zu verlieren.",
    "id": 224
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Die Ausbildung von Tim beginnt am 1. September 2026 und dauert laut Ausbildungsordnung drei Jahre. Wann endet das Ausbildungsverhältnis, wenn Tim die Prüfung erst später besteht und keine Verlängerung gilt?",
    "options": {
      "A": "Am 30. Juni 2029, mit dem Ende des Schuljahres der Berufsschule",
      "B": "Am 31. August 2029, mit Ablauf der vereinbarten Ausbildungsdauer",
      "C": "Am 31. Dezember 2029, mit dem Ende des dritten Kalenderjahres",
      "D": "Am 1. September 2029, am ersten Tag nach Ablauf von drei vollen Jahren"
    },
    "answer": "B",
    "explanation": "Bei Beginn am 1. September endet eine dreijährige Ausbildung mit Ablauf des 31. August des dritten Jahres. Besteht der Auszubildende vorher die Prüfung, endet das Verhältnis früher. Das Schuljahr oder Kalenderjahr spielt keine Rolle.",
    "id": 225
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Betrieb plant für das Thema \"Kundenberatung\" 9 Monate der insgesamt 36 Monate Ausbildung ein. Welchen Anteil an der Gesamtdauer macht das aus?",
    "options": {
      "A": "25 Prozent",
      "B": "40 Prozent",
      "C": "20 Prozent",
      "D": "33 Prozent"
    },
    "answer": "A",
    "explanation": "Neun von 36 Monaten sind ein Viertel der Ausbildung, also 25 Prozent. Die Rechnung lautet 9 geteilt durch 36 gleich 0,25.",
    "id": 226
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Was ist der Unterschied zwischen Ausbildungsrahmenplan und Rahmenlehrplan?",
    "options": {
      "A": "Der Ausbildungsrahmenplan betrifft den Betrieb, der Rahmenlehrplan die Berufsschule",
      "B": "Beide betreffen den Betrieb und unterscheiden sich im Umfang der Inhalte",
      "C": "Der Ausbildungsrahmenplan betrifft die Berufsschule, der Rahmenlehrplan den Ausbildungsbetrieb",
      "D": "Beide betreffen die Berufsschule und unterscheiden sich je nach Bundesland"
    },
    "answer": "A",
    "explanation": "Der Ausbildungsrahmenplan ist Teil der bundesweiten Ausbildungsordnung für den Betrieb. Der Rahmenlehrplan wird von den Ländern für die Berufsschule beschlossen. Beide sind aufeinander abgestimmt.",
    "id": 227
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Der Rahmenlehrplan ist nach Lernfeldern gegliedert. Was kennzeichnet ein Lernfeld?",
    "options": {
      "A": "Es beschreibt ein Schulfach, das streng getrennt von allen anderen unterrichtet wird",
      "B": "Es beschreibt einen Prüfungsbereich der Abschlussprüfung samt Gewichtung für den Beruf",
      "C": "Es beschreibt einen Lehrgang der überbetrieblichen Bildungsstätte mit festem Stundenumfang",
      "D": "Es beschreibt berufliche Handlungssituationen und die dazu erforderlichen Kompetenzen"
    },
    "answer": "D",
    "explanation": "Lernfelder orientieren sich an realen beruflichen Aufgaben und verbinden Fachwissen mit Handlungskompetenz. Sie ersetzen die klassische Fächertrennung der Berufsschule.",
    "id": 228
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Wer ist laut Berufsbildungsgesetz für die Überwachung der Ausbildung im Betrieb zuständig?",
    "options": {
      "A": "Die zuständige Stelle, etwa die Kammer, mit ihren Ausbildungsberatern",
      "B": "Das Gewerbeaufsichtsamt, ohne dass die Kammer beteiligt wird",
      "C": "Die Berufsgenossenschaft, die die Ausbildungspläne der Betriebe prüft und freigibt",
      "D": "Die Berufsschule, die den Betrieb regelmäßig besucht und die Ausbildung kontrolliert"
    },
    "answer": "A",
    "explanation": "Die zuständige Stelle überwacht die Durchführung der Berufsausbildung und berät Ausbildende und Auszubildende. Dafür bestellt sie Ausbildungsberater.",
    "id": 229
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Betrieb erstellt den Ausbildungsplan und weist jedem Abschnitt einen Ausbilder zu. Was muss für diese Personen gelten?",
    "options": {
      "A": "Sie müssen eine Leitungsfunktion haben und fünf Jahre Berufserfahrung nachweisen",
      "B": "Sie müssen von der Berufsschule bestellt und überprüft worden sein",
      "C": "Sie müssen persönlich und fachlich zur Vermittlung der Ausbildung geeignet sein",
      "D": "Sie müssen für jeden Abschnitt eine Einzelzulassung der Kammer besitzen"
    },
    "answer": "C",
    "explanation": "Wer ausbildet, muss persönlich und fachlich geeignet sein. Eine Leitungsfunktion mit Mindestjahren an Berufserfahrung, eine Bestellung durch die Berufsschule oder eine Einzelzulassung der Kammer sind keine Voraussetzungen.",
    "id": 230
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche Aussage über Ausbildungsplan und Berichtsheft ist richtig?",
    "options": {
      "A": "Der Plan steuert die Vermittlung, das Berichtsheft dokumentiert den tatsächlichen Verlauf",
      "B": "Beide Dokumente werden von der Berufsschule geführt und dem Betrieb jährlich übermittelt",
      "C": "Der Ausbildungsplan wird vom Auszubildenden geführt und monatlich beim Ausbilder abgegeben",
      "D": "Das Berichtsheft ersetzt den Ausbildungsplan, wenn es regelmäßig geführt wird"
    },
    "answer": "A",
    "explanation": "Der Ausbildungsplan ist die Vorausplanung des Betriebs, der Ausbildungsnachweis dokumentiert, was tatsächlich geschah. Der Ausbilder sieht ihn regelmäßig durch.",
    "id": 231
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Auszubildender führt sein Berichtsheft nicht. Welche Konsequenz kann das später haben?",
    "options": {
      "A": "Er verliert den Anspruch auf den Berufsschulunterricht und auf die Vergütung",
      "B": "Ohne ordnungsgemäßen Ausbildungsnachweis kann die Zulassung zur Abschlussprüfung scheitern",
      "C": "Die Probezeit verlängert sich um die Dauer der fehlenden Einträge",
      "D": "Die Zwischenprüfung wird nachträglich für ungültig erklärt und muss vor der Kammer wiederholt werden"
    },
    "answer": "B",
    "explanation": "Zur Abschlussprüfung wird nur zugelassen, wer die vorgeschriebenen Ausbildungsnachweise geführt hat. Der Anspruch auf Berufsschule bleibt davon unberührt.",
    "id": 232
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Ausbilder will die Zwischenprüfung seiner Auszubildenden möglichst vermeiden, weil das Ergebnis keine Note für den Abschluss bringt. Was ist richtig?",
    "options": {
      "A": "Die Zwischenprüfung ersetzt die Abschlussprüfung, wenn sie mit guter Note bestanden wird",
      "B": "Die Zwischenprüfung muss der Betrieb abnehmen und anschließend dokumentieren",
      "C": "Die Teilnahme ist Zulassungsvoraussetzung zur Abschlussprüfung, auch ohne Einfluss auf die Note",
      "D": "Die Zwischenprüfung ist freiwillig und kann ohne Folgen für die spätere Zulassung zur Prüfung ausgelassen werden"
    },
    "answer": "C",
    "explanation": "Die Zwischenprüfung dient der Feststellung des Ausbildungsstands. Die Teilnahme ist für die Zulassung zur Abschlussprüfung erforderlich, ein Bestehen jedoch nicht.",
    "id": 233
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Zur Planung der Ausbildung gehört eine Bedarfsanalyse. Welche Frage gehört nicht in diese Planungsphase?",
    "options": {
      "A": "Welche Ausbilder stehen in welchen Zeiträumen zur Verfügung?",
      "B": "Wie hoch ist die Bewertung der Auszubildenden im Zeugnis nach Ausbildungsende?",
      "C": "Welche Lücken müssen durch Verbund oder überbetriebliche Kurse geschlossen werden?",
      "D": "Welche Abteilungen können welche Inhalte der Ausbildungsordnung vermitteln?"
    },
    "answer": "B",
    "explanation": "Die Bewertung im Abschlusszeugnis ist eine spätere Frage der Ausbildung. In der Planung geht es um Inhalte, Abteilungen, Personal und Zeit.",
    "id": 234
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Ausbildungsbetrieb ändert seine Produktpalette grundlegend. Welcher Schritt ist nötig, damit die Ausbildung weiter ordnungsgemäß verläuft?",
    "options": {
      "A": "Die Berufsschule bitten, die neuen Produkte ausführlich im Unterricht zu behandeln",
      "B": "Den Ausbildungsplan prüfen und so anpassen, dass alle Pflichtinhalte vermittelt werden",
      "C": "Die Kammer informieren, die dann die Ausbildungsordnung für diesen Betrieb anpasst",
      "D": "Den Ausbildungsvertrag der laufenden Auszubildenden mit der neuen Produktpalette neu fassen"
    },
    "answer": "B",
    "explanation": "Ändert sich der Betrieb, bleiben die Pflichtinhalte der Ausbildungsordnung gleich. Der Ausbildungsplan wird so angepasst, dass sie weiterhin vermittelt werden. Die Ausbildungsordnung gilt bundesweit und wird nicht für einen einzelnen Betrieb geändert.",
    "id": 235
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Für die Planung eines Ausbildungsabschnitts nutzt der Ausbilder die Begriffe Richt-, Grob- und Feinlernziel. Wie ordnet er sie von allgemein zu konkret?",
    "options": {
      "A": "Grobziel, Richtziel, Feinziel",
      "B": "Richtziel, Feinziel, Grobziel",
      "C": "Feinziel, Grobziel, Richtziel",
      "D": "Richtziel, Grobziel, Feinziel"
    },
    "answer": "D",
    "explanation": "Das Richtziel beschreibt die allgemeinste Absicht, das Grobziel konkretisiert sie für einen Themenbereich, und das Feinziel benennt beobachtbares, überprüfbares Verhalten. Die Reihenfolge von allgemein zu konkret ist daher Richtziel, Grobziel, Feinziel.",
    "id": 236
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Ausbilder erklärt: \"Mein Ausbildungsplan richtet sich nach dem Rahmenlehrplan.\" Welche Verwechslung liegt vor?",
    "options": {
      "A": "Der Rahmenlehrplan gilt für den Betrieb, der Ausbildungsrahmenplan für die Berufsschule",
      "B": "Der Rahmenlehrplan gilt für die Prüfungen der Handwerkskammer des Landes",
      "C": "Der Rahmenlehrplan gilt für die Berufsschule, der betriebliche Plan folgt dem Rahmenplan",
      "D": "Der Ausbildungsrahmenplan gilt für die überbetrieblichen Lehrgänge der Handwerkskammer des Landes"
    },
    "answer": "C",
    "explanation": "Der betriebliche Plan leitet sich aus dem Ausbildungsrahmenplan der Ausbildungsordnung ab. Der Rahmenlehrplan der Länder steuert den Unterricht der Berufsschule und ist nur abzustimmen.",
    "id": 237
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Eine Modernisierung ersetzt eine alte durch eine neue Ausbildungsordnung. Wo findet ein Betrieb Hinweise, ab wann sie gilt und wie mit laufenden Verträgen umzugehen ist?",
    "options": {
      "A": "In der Prüfungsordnung der Kammer, die jährlich neu erscheint",
      "B": "In einer Rundmail der Berufsschule an die Betriebe des Kammerbezirks",
      "C": "In der Verordnung selbst, die Inkrafttreten und Übergänge regelt",
      "D": "Im Ausbildungsvertrag, den die Kammer bei der Eintragung ergänzt"
    },
    "answer": "C",
    "explanation": "Die Ausbildungsordnung enthält Vorschriften zum Inkrafttreten und zu Übergängen für bereits laufende Ausbildungsverhältnisse. Der Ausbilder liest sie deshalb im Bundesgesetzblatt oder bei der Kammer nach.",
    "id": 238
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche Angabe gehört zwingend in eine Ausbildungsordnung?",
    "options": {
      "A": "Die Höhe der Ausbildungsvergütung für alle Betriebe des Berufs",
      "B": "Die Höhe der Prüfungsgebühren der Kammer für die Abschlussprüfung",
      "C": "Die Bezeichnung des Ausbildungsberufs und die Dauer der Ausbildung",
      "D": "Die Namen der Berufsschulen, die den Unterricht für den Beruf erteilen"
    },
    "answer": "C",
    "explanation": "Die Ausbildungsordnung nennt Berufsbezeichnung, Dauer, Berufsbild, Rahmenplan und Prüfungsanforderungen. Vergütung regeln Tarifverträge oder das Gesetz, die Eignung einzelner Personen prüft die Kammer.",
    "id": 239
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Eine neue Ausbilderin findet im Ausbildungsrahmenplan die Angabe \"6 bis 8 Wochen im zweiten Ausbildungsjahr\". Wie ist das zu verstehen?",
    "options": {
      "A": "Als gesetzliche Höchstdauer, die der Betrieb nicht überschreiten darf",
      "B": "Als Zeitraum, in dem die Zwischenprüfung im Betrieb stattfinden muss",
      "C": "Als Mindestdauer der Berufsschulzeit im zweiten Ausbildungsjahr",
      "D": "Als zeitlicher Richtwert, den der Betrieb aus betrieblichen Gründen anpassen kann"
    },
    "answer": "D",
    "explanation": "Zeitrichtwerte geben Orientierung für die Verteilung der Inhalte. Der Betrieb kann sie aus betrieblichen Gründen anpassen, solange das Ausbildungsziel erreicht wird.",
    "id": 240
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Der Ausbildungsplan der Gärtnerei Moll sieht vor, dass die Auszubildende im Winter vor allem Zierpflanzenverkauf, im Sommer vor allem Anbau lernt. Welcher Gesichtspunkt spricht für diese Planung?",
    "options": {
      "A": "Sie ist zulässig, wenn die Berufsschule im gleichen Rhythmus und mit gleichen Themen unterrichtet",
      "B": "Sie ist unzulässig, weil jede Abteilung über das ganze Jahr gleich lang besucht werden muss",
      "C": "Betriebliche Abläufe im Jahresverlauf werden genutzt, damit Inhalte praxisnah vermittelt werden",
      "D": "Sie verstößt gegen die Ausbildungsordnung, weil Inhalte nicht nach Jahreszeiten geordnet werden dürfen"
    },
    "answer": "C",
    "explanation": "Der betriebliche Plan darf Inhalte so anordnen, dass sie zu saisonalen Abläufen passen. Wichtig ist, dass alle Pflichtinhalte vermittelt werden und das Ziel nicht gefährdet wird.",
    "id": 241
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Der Betriebsrat verlangt, bei der Aufstellung des Ausbildungsplans beteiligt zu werden. Auf welcher Grundlage kann er mitwirken?",
    "options": {
      "A": "Die Ausbildungsordnung, die dem Betriebsrat ein Weisungsrecht gegenüber den Ausbildern gibt",
      "B": "Das Betriebsverfassungsgesetz räumt ihm Beteiligungsrechte bei der betrieblichen Berufsbildung ein",
      "C": "Das Berufsbildungsgesetz, das dem Betriebsrat die Genehmigung jedes Ausbildungsplans vorbehält",
      "D": "Das Berufsbildungsgesetz untersagt die Beteiligung des Betriebsrats an der Ausbildungsplanung"
    },
    "answer": "B",
    "explanation": "Das Betriebsverfassungsgesetz regelt Beratungs- und Mitbestimmungsrechte bei der betrieblichen Berufsbildung. Den Plan erstellt der Betrieb, der Betriebsrat wirkt mit.",
    "id": 242
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche Folge hat es, wenn ein Betrieb Pflichtinhalte der Ausbildungsordnung dauerhaft nicht vermittelt und dies vom Ausbildungsberater festgestellt wird?",
    "options": {
      "A": "Der Auszubildende muss den Betrieb wechseln und die Ausbildung neu beginnen",
      "B": "Die Kammer darf beraten, Maßnahmen gegen den Betrieb sind erst nach einer Klage möglich",
      "C": "Die Berufsschule meldet den Mangel an die Agentur für Arbeit, die den Vertrag auflöst",
      "D": "Die Kammer kann die Mängel beanstanden und notfalls die Eignung entziehen"
    },
    "answer": "D",
    "explanation": "Die zuständige Stelle überwacht die Eignung und die Durchführung der Ausbildung. Bei dauerhaften Mängeln kann sie beanstanden, zur Abhilfe auffordern und die Eignung entziehen.",
    "id": 243
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche Aussage zu Ausbildungsplan und Datenschutz stimmt für die Verwaltung der Ausbildungsunterlagen?",
    "options": {
      "A": "Personenbezogene Daten dürfen nur im erforderlichen Umfang und geschützt gespeichert werden",
      "B": "Der Datenschutz gilt, wenn die Daten in einer Cloud gespeichert werden, sonst nicht",
      "C": "Der Datenschutz gilt für digitale Akten, handschriftliche Berichtshefte sind nicht erfasst",
      "D": "Angaben zu Auszubildenden dürfen innerhalb des Betriebs weitergegeben werden, wenn es dem Betrieb nützt"
    },
    "answer": "A",
    "explanation": "Auch Ausbildungsunterlagen enthalten personenbezogene Daten und sind nach der Datenschutz-Grundverordnung zu schützen. Zugriff erhalten nur Personen, die ihn für die Ausbildung brauchen.",
    "id": 244
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Wie lässt sich ein Ausbildungsplan sinnvoll mit dem Ausbildungsnachweis verbinden?",
    "options": {
      "A": "Der Auszubildende überträgt den Plan als Berichtsheft, der Ausbilder unterschreibt es",
      "B": "Der Auszubildende ordnet seine Einträge den Planinhalten zu, sodass Abweichungen früh auffallen",
      "C": "Der Auszubildende führt das Heft ohne Bezug zu den geplanten Inhalten",
      "D": "Der Ausbilder trägt am Ende der Ausbildung alles gesammelt in das Heft nach"
    },
    "answer": "B",
    "explanation": "Wenn der Ausbildungsnachweis auf den Plan Bezug nimmt, lässt sich leicht prüfen, ob die geplanten Inhalte tatsächlich vermittelt wurden. Der Ausbilder greift bei Lücken rechtzeitig ein.",
    "id": 245
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche Information ist für den betrieblichen Ausbildungsplan wirklich nachrangig?",
    "options": {
      "A": "Die private Hobbyausstattung der Auszubildenden",
      "B": "Die verantwortlichen Ausbilder je Abteilung",
      "C": "Die Zuordnung der Lernorte zu den Ausbildungsinhalten",
      "D": "Der zeitliche Ablauf der Ausbildungsabschnitte im Betrieb"
    },
    "answer": "A",
    "explanation": "Ein Ausbildungsplan klärt Inhalte, Abteilungen, Zeitpunkte, Lernorte und Zuständigkeiten. Private Hobbys der Auszubildenden gehören nicht in die Planung.",
    "id": 246
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welches Ziel verfolgt die sachliche Gliederung der Ausbildung?",
    "options": {
      "A": "Sie bestimmt, welche Berufsschule ein Auszubildender besuchen muss und wann",
      "B": "Sie ordnet die zu vermittelnden Kenntnisse und Fertigkeiten nach Themen und Lernabschnitten",
      "C": "Sie bestimmt, welche Prüfungsbereiche die Kammer in der Abschlussprüfung abfragt",
      "D": "Sie regelt, wie viel Ausbildungsvergütung der Betrieb in den einzelnen Ausbildungsjahren zahlen muss"
    },
    "answer": "B",
    "explanation": "Die sachliche Gliederung beschreibt, was gelernt wird, die zeitliche, wann es gelernt wird. Prüfungsbereiche, Schulwahl und Vergütung gehören nicht in diese Gliederung.",
    "id": 247
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Ein Betrieb möchte einen Ausbildungsplan zwischen zwei Standorten teilen. Was ist dabei zu bedenken?",
    "options": {
      "A": "Der Plan der Zentrale gilt ohne Prüfung für alle Standorte, Abweichungen sind nicht vorgesehen",
      "B": "Er muss an jedem Standort umsetzbar sein, sonst sind Wechsel und Zuständigkeiten zu regeln",
      "C": "Ein gemeinsamer Plan ist unzulässig, weil jeder Standort einen eigenen Beruf ausbilden muss",
      "D": "Er gilt an beiden Standorten, solange derselbe Ausbilder für beide zuständig ist"
    },
    "answer": "B",
    "explanation": "Ausbildungspläne können mehrere Standorte umfassen, wenn alle Pflichtinhalte vermittelt werden. Wechsel, Fahrzeiten und Zuständigkeiten sind dabei zu klären.",
    "id": 248
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Die zuständige Stelle verlangt bei der Eintragung eine Ergänzung der Vertragsangaben. Welche Handlung ist richtig?",
    "options": {
      "A": "Der Auszubildende füllt die Angaben selbst aus und gibt sie bei der Kammer ab",
      "B": "Der Ausbildende wartet, bis die Kammer nach der Probezeit von selbst einträgt",
      "C": "Die Berufsschule ergänzt die Angaben anstelle des Betriebs und leitet sie an die Kammer weiter",
      "D": "Der Ausbildende ergänzt die fehlenden Angaben unverzüglich, damit die Eintragung erfolgen kann"
    },
    "answer": "D",
    "explanation": "Der Ausbildende ist für die Beantragung der Eintragung verantwortlich. Fehlen Angaben, ergänzt er sie zügig. Die Eintragung ist keine freiwillige Maßnahme.",
    "id": 249
  },
  {
    "domain": "ha2_ausbildungsplan",
    "question": "Welche Rolle spielt die Ausbildungsordnung für die Rechtssicherheit eines Ausbildungsbetriebs?",
    "options": {
      "A": "Sie gibt allen Betrieben denselben verbindlichen Maßstab für vergleichbare Abschlüsse",
      "B": "Sie dient als unverbindliche Orientierung für die Berufsschulen und die Betriebe",
      "C": "Sie erlaubt jedem Betrieb, eigene Mindeststandards für seinen Beruf selbst festzulegen",
      "D": "Sie gilt für Betriebe, die Mitglied der Kammer des Landes sind, für andere Betriebe nicht"
    },
    "answer": "A",
    "explanation": "Eine bundeseinheitliche Rechtsverordnung sichert vergleichbare Standards und Abschlüsse. Betriebe können Mindeststandards nicht selbst absenken, und die Verordnung gilt unabhängig vom Bundesland.",
    "id": 250
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Handwerksbetrieb hat sechs ständig beschäftigte, wahlberechtigte Mitarbeiter, von denen drei wählbar sind. Die Belegschaft möchte einen Betriebsrat gründen. Was gilt nach dem Betriebsverfassungsgesetz?",
    "options": {
      "A": "Die Wahl ist möglich, weil mindestens fünf ständige wahlberechtigte Arbeitnehmer beschäftigt werden und drei davon wählbar sind.",
      "B": "Die Wahl ist möglich, wenn der Inhaber der Gründung vorher schriftlich zugestimmt und sie genehmigt hat.",
      "C": "Die Wahl ist nicht möglich, weil ein Betriebsrat erst ab zwanzig Beschäftigten im Betrieb gebildet werden darf.",
      "D": "Die Wahl ist möglich, wenn mindestens die Hälfte der Beschäftigten Mitglied einer Gewerkschaft geworden ist, ohne Beteiligung Dritter."
    },
    "answer": "A",
    "explanation": "Maßgeblich ist § 1 BetrVG: Betriebsräte werden in Betrieben mit in der Regel mindestens fünf ständigen wahlberechtigten Arbeitnehmern gewählt, von denen drei wählbar sein müssen. Eine Zustimmung des Arbeitgebers oder eine Gewerkschaftsmitgliedschaft ist nicht erforderlich.",
    "id": 251
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Unter welcher Voraussetzung kann in einem Betrieb eine Jugend- und Auszubildendenvertretung (JAV) gewählt werden?",
    "options": {
      "A": "Der Betrieb hat mehr als zwanzig Beschäftigte und der Arbeitgeber hat die Einrichtung einer solchen Vertretung vorher schriftlich beschlossen.",
      "B": "Im Betrieb besteht ein Betriebsrat und es arbeiten mindestens fünf Arbeitnehmer unter 18 Jahren oder zu ihrer Berufsausbildung Beschäftigte.",
      "C": "Im Betrieb sind mindestens drei Auszubildende beschäftigt, unabhängig von ihrem Alter und davon, ob es einen Betriebsrat gibt.",
      "D": "Mindestens zehn Jugendliche unter 16 Jahren sind im Betrieb beschäftigt und die zuständige Kammer hat die Wahl angeordnet."
    },
    "answer": "B",
    "explanation": "Die JAV setzt nach dem Betriebsverfassungsgesetz einen Betriebsrat voraus. Zusätzlich müssen mindestens fünf Arbeitnehmer unter 18 Jahren oder zu ihrer Berufsausbildung Beschäftigte, unabhängig vom Alter, im Betrieb tätig sein.",
    "id": 252
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Lena (24) und Tom (26) sind Auszubildende in einem Betrieb mit Betriebsrat und JAV. Beide sind zur Berufsausbildung beschäftigt. Welche Aussage zur JAV-Wahl trifft zu?",
    "options": {
      "A": "Tom darf kandidieren, da Erfahrung zählt, und Lena darf dagegen wählen, aber nicht in die Vertretung gewählt werden.",
      "B": "Beide dürfen wählen, weil sie Auszubildende sind, aber als Mitglied kandidieren darf zusätzlich Lena als Jüngere.",
      "C": "Beide sind ausgeschlossen, weil an der Wahl der JAV Minderjährige unter 18 Jahren teilnehmen, unabhängig vom Vertrag, während volljährige Auszubildende ausscheiden.",
      "D": "Beide dürfen wählen und sich zur Wahl stellen, weil beide zur Berufsausbildung beschäftigt sind und für sie keine Altersgrenze gilt."
    },
    "answer": "D",
    "explanation": "Wahlberechtigt sind Arbeitnehmer unter 18 Jahren und alle zur Berufsausbildung Beschäftigten. Wählbar sind Arbeitnehmer unter 25 Jahren und ebenso alle zur Berufsausbildung Beschäftigten. Daher sind Lena und Tom wahlberechtigt und wählbar.",
    "id": 253
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Die Geschäftsführung plant, den betrieblichen Ausbildungsplan umzustellen. Der Betriebsrat meldet sich und beruft sich auf sein Mitbestimmungsrecht. Worauf bezieht sich dieses Recht nach § 98 BetrVG?",
    "options": {
      "A": "Auf die Höhe der Ausbildungsvergütung, die der Betriebsrat festsetzt und verbindlich vorgibt.",
      "B": "Auf die Festlegung der Inhalte des Rahmenlehrplans, den die Berufsschule im Unterricht umsetzen muss.",
      "C": "Auf die Durchführung von Maßnahmen der betrieblichen Berufsbildung und auf die Bestellung der Ausbilder.",
      "D": "Auf die Gestaltung der Prüfungsaufgaben, die der Prüfungsausschuss der Kammer in der Abschlussprüfung stellt."
    },
    "answer": "C",
    "explanation": "§ 98 BetrVG gibt dem Betriebsrat ein Mitbestimmungsrecht bei der Durchführung betrieblicher Bildungsmaßnahmen. Schulische Lehrpläne und Prüfungsaufgaben liegen nicht im Betrieb, und die Vergütung regeln Tarifvertrag oder Vertrag.",
    "id": 254
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Der Betriebsrat hält den vorgesehenen Ausbilder für persönlich ungeeignet, weil dieser mehrfach gegen das Jugendarbeitsschutzgesetz verstoßen hat. Welche Möglichkeit hat der Betriebsrat?",
    "options": {
      "A": "Er kann die Eignung des Ausbilders verbindlich feststellen, indem er ein Zertifikat der Kammer ersetzt.",
      "B": "Er kann dem Ausbilder selbst fristlos kündigen, weil er für die Personalfragen der Ausbildung zuständig ist.",
      "C": "Er kann der Bestellung widersprechen und die Abberufung verlangen, sofern der Ausbilder persönlich oder fachlich nicht geeignet ist.",
      "D": "Er kann einen Hinweis an die Berufsschule geben, weil die Auswahl der Ausbilder dort liegt und die Kammer nicht beteiligt werden muss."
    },
    "answer": "C",
    "explanation": "Nach § 98 Abs. 2 BetrVG kann der Betriebsrat der Bestellung eines Ausbilders widersprechen oder dessen Abberufung verlangen, wenn die persönliche oder fachliche Eignung fehlt. Kündigen oder Eignung bescheinigen darf er nicht.",
    "id": 255
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Betrieb mit 45 Beschäftigten und Betriebsrat möchte zum 1. August zwei neue Auszubildende einstellen. Was muss der Arbeitgeber nach § 99 BetrVG beachten?",
    "options": {
      "A": "Er darf frei entscheiden, weil das Zustimmungsrecht bei Einstellungen von Personen erst ab dem 25. Lebensjahr greift, bei Jüngeren nicht, auch wenn der Betriebsrat widerspricht.",
      "B": "Er muss den Betriebsrat vor der Einstellung unterrichten und dessen Zustimmung einholen, die nur aus gesetzlichen Gründen verweigert werden darf.",
      "C": "Er muss den Betriebsrat entscheiden lassen, welche Bewerber ausgewählt werden, weil dieser nach dem Gesetz die Auswahl trifft.",
      "D": "Er muss den Betriebsrat erst nach Vertragsabschluss informieren, weil Auszubildende keine Arbeitnehmer im Sinne des Gesetzes sind."
    },
    "answer": "B",
    "explanation": "In Unternehmen mit mehr als zwanzig wahlberechtigten Arbeitnehmern muss der Betriebsrat vor jeder Einstellung unterrichtet werden und zustimmen. Dies gilt auch für Auszubildende. Die Auswahl selbst bleibt Sache des Arbeitgebers.",
    "id": 256
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Die Stadtverwaltung bildet Verwaltungsfachangestellte aus. Welche Interessenvertretung ist dort anstelle des Betriebsrats im Regelfall zuständig?",
    "options": {
      "A": "Der Sprecherausschuss, der als Vertretung der Auszubildenden im öffentlichen Dienst gesetzlich vorgeschrieben ist, in jedem Einzelfall.",
      "B": "Der Wirtschaftsausschuss, der für die Ausbildungsfragen der Kommunalbeschäftigten zuständig ist und sie entscheidet.",
      "C": "Der Aufsichtsrat, der in allen Verwaltungen die Beschäftigten bei Fragen der Ausbildung vertritt und berät.",
      "D": "Der Personalrat nach dem Bundes- oder Landespersonalvertretungsgesetz, gegebenenfalls mit einer Jugend- und Auszubildendenvertretung."
    },
    "answer": "D",
    "explanation": "Für den öffentlichen Dienst gelten die Personalvertretungsgesetze von Bund und Ländern. Dort heißt die Vertretung Personalrat. Aufsichtsrat, Wirtschaftsausschuss und Sprecherausschuss haben andere Aufgaben.",
    "id": 257
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Eine Auszubildende in einem diakonischen Pflegeheim fragt, an wen sie sich bei Problemen als Interessenvertretung wenden kann. Welche Aussage stimmt?",
    "options": {
      "A": "Dort gilt das Personalvertretungsgesetz, weil kirchliche Träger dem öffentlichen Dienst gleichgestellt sind",
      "B": "Dort wählen die Beschäftigten einen Betriebsrat nach dem Betriebsverfassungsgesetz, genau wie in jedem Industriebetrieb.",
      "C": "Dort gibt es keine Vertretung, weil Auszubildende in sozialen Berufen vom Mitwirkungsrecht ausgeschlossen sind und sich an die Heimleitung wenden müssen.",
      "D": "In kirchlichen Einrichtungen gilt das Betriebsverfassungsgesetz nicht, dort besteht meist eine Mitarbeitervertretung nach kirchlichem Recht."
    },
    "answer": "D",
    "explanation": "Das Betriebsverfassungsgesetz findet auf Religionsgemeinschaften und ihre karitativen Einrichtungen keine Anwendung. Stattdessen bestehen Mitarbeitervertretungen nach dem jeweiligen Kirchenrecht.",
    "id": 258
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Im Betrieb von Frau Weiß gibt es Unsicherheit, ob der Ausbildungsplan zur Berufsschule passt. Wer kann als neutraler Berater der zuständigen Stelle den Betrieb fachlich unterstützen?",
    "options": {
      "A": "Die Berufsgenossenschaft, die die Ausbildung inhaltlich überwacht und den Ausbildungsplan verbindlich genehmigt",
      "B": "Der Berufsschullehrer, der den betrieblichen Ausbildungsplan verbindlich genehmigen muss, bevor die Ausbildung beginnt.",
      "C": "Die Agentur für Arbeit, die den betrieblichen Ausbildungsplan als zuständige Stelle prüft und freigibt.",
      "D": "Der Ausbildungsberater der zuständigen Kammer, der Ausbildende und Auszubildende berät und die Ausbildung überwacht."
    },
    "answer": "D",
    "explanation": "Die zuständige Stelle überwacht die Berufsausbildung und berät Ausbildende und Auszubildende durch Ausbildungsberater (§ 76 BBiG). Genehmigen muss weder die Schule noch die Agentur den Ausbildungsplan.",
    "id": 259
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein 17-jähriger Auszubildender hat am Mittwoch um 7:45 Uhr Unterrichtsbeginn in der Berufsschule. Der Ausbilder möchte ihn vorher von 6:00 bis 7:15 Uhr im Betrieb einsetzen. Ist das zulässig?",
    "options": {
      "A": "Ja, weil die Berufsschulzeit auf die Arbeitszeit angerechnet wird und die Zeit davor frei verfügbar ist.",
      "B": "Nein, vor einem Unterricht, der vor 9:00 Uhr beginnt, dürfen Jugendliche nicht beschäftigt werden.",
      "C": "Ja, solange die tägliche Höchstarbeitszeit von acht Stunden insgesamt nicht überschritten wird und er einverstanden ist.",
      "D": "Ja, wenn der Auszubildende anschließend eine Ruhepause von mindestens 30 Minuten vor dem Unterricht erhält."
    },
    "answer": "B",
    "explanation": "Nach § 9 JArbSchG darf der Arbeitgeber Jugendliche vor einem vor 9:00 Uhr beginnenden Berufsschulunterricht nicht beschäftigen. Pausen oder Einverständnis ändern daran nichts.",
    "id": 260
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Eine 16-jährige Auszubildende hat jeden Dienstag Berufsschule mit sechs Unterrichtsstunden zu je 45 Minuten. Ihre betriebliche Arbeitszeit beträgt 8 Stunden pro Tag. Wie viele Stunden werden für den Berufsschultag auf die Arbeitszeit angerechnet?",
    "options": {
      "A": "Vier Stunden und 30 Minuten, weil bei der Anrechnung die reine Unterrichtszeit ohne jede Pause zählt, und der Rest des Tages wird im Betrieb nachgearbeitet.",
      "B": "Sechs Stunden, weil jede Unterrichtsstunde bei der Anrechnung wie eine volle Zeitstunde gewertet wird.",
      "C": "Fünf Stunden, also die tatsächliche Unterrichtszeit einschließlich der Pausen im Berufsschulgebäude.",
      "D": "Acht Stunden, also die durchschnittliche tägliche Arbeitszeit, weil der Berufsschultag mehr als fünf Unterrichtsstunden hat."
    },
    "answer": "D",
    "explanation": "Bei Jugendlichen wird ein Berufsschultag mit mehr als fünf Unterrichtsstunden von mindestens 45 Minuten, einmal pro Woche, mit der durchschnittlichen täglichen Arbeitszeit angerechnet. Im Beispiel sind das acht Stunden.",
    "id": 261
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein 17-jähriger Auszubildender hat an einem Berufsschultag sechs Unterrichtsstunden zu je 45 Minuten und kommt um 13:00 Uhr in den Betrieb. Der Ausbilder will ihn noch bis 17:00 Uhr einsetzen. Wie ist das zu beurteilen?",
    "options": {
      "A": "Zulässig, weil das Beschäftigungsverbot erst bei Berufsschultagen mit mehr als acht Unterrichtsstunden greift und dieser Tag diese Grenze nicht erreicht",
      "B": "Zulässig, weil das Beschäftigungsverbot für Berufsschulwochen mit Blockunterricht gilt, nicht für einzelne Berufsschultage im Betrieb.",
      "C": "Unzulässig, denn nach einem Berufsschultag mit mehr als fünf Unterrichtsstunden darf der Jugendliche an diesem Tag nicht mehr im Betrieb beschäftigt werden.",
      "D": "Zulässig, wenn die Gesamtzeit von Unterricht und Betrieb acht Stunden an diesem Tag nicht überschreitet und er zustimmt."
    },
    "answer": "C",
    "explanation": "Nach § 9 JArbSchG ist die Beschäftigung eines Jugendlichen an einem Berufsschultag mit mehr als fünf Unterrichtsstunden von mindestens 45 Minuten einmal wöchentlich verboten. Ein Einverständnis ändert dies nicht.",
    "id": 262
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Der volljährige Auszubildende Ben (19) hat schwache Noten in der Berufsschule. Seine Mutter ruft im Betrieb an und fragt nach seinen Leistungen und Fehlzeiten. Wie verhält sich der Ausbilder rechtlich korrekt?",
    "options": {
      "A": "Er verweist auf die Berufsschule, die nach dem Gesetz befugt ist, Eltern volljähriger Schüler zu informieren.",
      "B": "Er gibt die Daten weiter, weil Eltern bis zum 21. Lebensjahr einen gesetzlichen Informationsanspruch gegenüber dem Betrieb haben.",
      "C": "Er schickt der Mutter jedes Zeugnis und jeden Ausbildungsnachweis zu, weil sie unterhaltspflichtig sein kann.",
      "D": "Er gibt ohne Einwilligung des volljährigen Auszubildenden keine Leistungsdaten weiter und bietet ein Gespräch zu dritt an."
    },
    "answer": "D",
    "explanation": "Leistungsdaten sind personenbezogene Daten. Bei einem volljährigen Auszubildenden ist eine Weitergabe an Dritte, auch an Eltern, nur mit seiner Einwilligung zulässig. Ein gemeinsames Gespräch mit seinem Einverständnis ist eine gute Lösung.",
    "id": 263
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Auszubildender im Elektrohandwerk hat große Lücken in Mathematik und Fachtheorie. Der Betrieb sucht eine Unterstützung außerhalb des Betriebs. Welche Möglichkeit ist hier vorgesehen?",
    "options": {
      "A": "Ausbildungsbegleitende Hilfen, die bei der Agentur für Arbeit beantragt werden können und Nachhilfe sowie sozialpädagogische Unterstützung bieten.",
      "B": "Eine Förderung durch die Berufsgenossenschaft, die bei Lernschwächen Nachhilfe bezahlt und sozialpädagogische Betreuung vermittelt und vergibt dafür Bildungsgutscheine",
      "C": "Ein Zusatzunterricht, den die Berufsschule nach dem Berufsbildungsgesetz auf Kosten des Betriebes erteilt und der Kammer meldet.",
      "D": "Eine Nachhilfe, die die Handwerkskammer bei Prüfungsrisiko kostenlos und verpflichtend für die Auszubildenden anbietet."
    },
    "answer": "A",
    "explanation": "Ausbildungsbegleitende Hilfen (abH) der Agentur für Arbeit unterstützen Auszubildende bei Lernschwierigkeiten durch Stützunterricht und Begleitung. Kammer, Schule und Berufsgenossenschaft sind dafür nicht zuständig.",
    "id": 264
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Bei einer Kontrolle in einem Betrieb soll geprüft werden, ob die Arbeitszeitregeln für Jugendliche eingehalten werden. Welche Stelle überwacht den Vollzug des Jugendarbeitsschutzgesetzes?",
    "options": {
      "A": "Die staatliche Arbeitsschutzbehörde des Landes, häufig Gewerbeaufsichtsamt oder Amt für Arbeitsschutz genannt.",
      "B": "Die Berufsgenossenschaft, die bei Verstößen gegen die Arbeitszeit unmittelbar Bußgelder verhängt.",
      "C": "Die Industrie- und Handelskammer, weil sie als zuständige Stelle auch alle Arbeitszeitvorschriften kontrolliert.",
      "D": "Die Agentur für Arbeit, die als Behörde die Arbeitszeiten Jugendlicher in den Betrieben überwacht."
    },
    "answer": "A",
    "explanation": "Die Aufsicht über das JArbSchG obliegt den Landesbehörden für Arbeitsschutz. Die Kammer überwacht die Eignung und den Ablauf der Ausbildung, nicht aber den Arbeitszeitvollzug.",
    "id": 265
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Auszubildender stürzt auf dem direkten Weg von der Berufsschule zum Betrieb mit dem Fahrrad und bricht sich den Arm. Was gilt?",
    "options": {
      "A": "Er muss die Behandlung selbst zahlen, weil Berufsschulwege dem privaten Lebensbereich zugerechnet werden und der Betrieb für den Schulweg keine Haftung trägt.",
      "B": "Er ist versichert, wenn der Unfall auf dem Weg zum Betrieb und nicht auf dem Weg zur Berufsschule geschah",
      "C": "Er steht als Wegeunfall unter dem Schutz der gesetzlichen Unfallversicherung, weil der Weg von und zur Berufsschule versichert ist.",
      "D": "Er ist nicht versichert, weil die gesetzliche Unfallversicherung Unfälle innerhalb des Betriebsgeländes abdeckt."
    },
    "answer": "C",
    "explanation": "Die gesetzliche Unfallversicherung nach dem SGB VII schützt Beschäftigte auch bei Wegeunfällen. Der Weg zur und von der Berufsschule ist als Teil der Ausbildung mitversichert.",
    "id": 266
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "In einer Bäckerei wird das Thema Kalkulation im Betrieb erst im dritten Ausbildungsjahr vermittelt. In der Berufsschule wird es bereits im ersten Jahr unterrichtet. Welche Maßnahme ist am sinnvollsten?",
    "options": {
      "A": "Der Betrieb stellt den Auszubildenden vom Unterricht frei und bringt ihm das Thema selbst im ersten Jahr bei.",
      "B": "Der Betrieb bittet die Berufsschule, den Stoff im Unterricht auszulassen, bis er im Betrieb behandelt wurde, damit der Betrieb nicht eingreifen muss",
      "C": "Der Betrieb stimmt den Ausbildungsplan im Rahmen der Lernortkooperation mit der Berufsschule ab und passt die Reihenfolge an.",
      "D": "Der Betrieb vermittelt das Thema zusätzlich im ersten Jahr, ohne den Plan mit der Schule abzustimmen"
    },
    "answer": "C",
    "explanation": "Lernortkooperation bedeutet, dass Betrieb und Berufsschule Inhalte und zeitliche Abfolge aufeinander abstimmen. Der Rahmenlehrplan ist Ländersache und lässt sich nicht einfach ändern, eine Vorverlegung ohne Abstimmung stört den Aufbau.",
    "id": 267
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Wer erlässt den Rahmenlehrplan für den Berufsschulunterricht in einem anerkannten Ausbildungsberuf?",
    "options": {
      "A": "Das zuständige Bundesministerium zusammen mit der Kammer, die ihn als Teil der Ausbildungsordnung veröffentlicht.",
      "B": "Die Bundesagentur für Arbeit, die ihn gemeinsam mit den Sozialpartnern für alle Berufe festlegt",
      "C": "Die Länder über die Kultusministerkonferenz, in Abstimmung mit der bundesweiten Ausbildungsordnung.",
      "D": "Die Industrie- und Handelskammer, die ihn in ihrer Vollversammlung für alle Berufsschulen des Bezirks festlegt."
    },
    "answer": "C",
    "explanation": "Für die Berufsschule sind die Länder zuständig. Der Rahmenlehrplan wird von der Kultusministerkonferenz beschlossen, während der Bund die Ausbildungsordnung für den Betrieb erlässt (duales System).",
    "id": 268
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Welche Aufgabe gehört zu den Aufgaben der zuständigen Stelle (zum Beispiel einer IHK) nach dem Berufsbildungsgesetz?",
    "options": {
      "A": "Sie legt den Rahmenlehrplan der Berufsschulen fest und stellt dort die Lehrkräfte an, wie es allgemein üblich ist.",
      "B": "Sie vermittelt den Betrieben die Auszubildenden und schließt die Ausbildungsverträge für sie ab",
      "C": "Sie führt das Verzeichnis der Berufsausbildungsverhältnisse, überwacht die Ausbildung und nimmt Prüfungen ab.",
      "D": "Sie setzt die Höhe der Ausbildungsvergütung für alle Betriebe des Bezirks einheitlich und verbindlich fest."
    },
    "answer": "C",
    "explanation": "Die zuständige Stelle trägt das Verzeichnis der Berufsausbildungsverhältnisse, überwacht Eignung und Durchführung und organisiert die Prüfungen. Lehrpläne und Vergütung gehören nicht zu ihren Aufgaben.",
    "id": 269
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Der Berufsbildungsausschuss einer Kammer besteht aus welchen Gruppen?",
    "options": {
      "A": "Aus je sechs Vertretern der Arbeitgeber und der Gewerkschaften sowie sechs Vertretern des Landes mit Stimmrecht",
      "B": "Aus je sechs Beauftragten der Arbeitgeber und der Arbeitnehmer sowie sechs Lehrkräften an berufsbildenden Schulen, die beratende Stimme haben.",
      "C": "Aus je drei Vertretern des Betriebsrats, der Geschäftsführung und der Kammer, alle mit gleichem Stimmrecht.",
      "D": "Aus je sechs Vertretern von Bund, Land und Kammer, die alle gleichberechtigt abstimmen und gemeinsam die Ausbildungsordnung erlassen"
    },
    "answer": "B",
    "explanation": "Nach § 77 BBiG gehören dem Berufsbildungsausschuss sechs Beauftragte der Arbeitgeber, sechs der Arbeitnehmer und sechs Lehrkräfte an. Die Lehrkräfte haben beratende Stimme. Er wird in wichtigen Fragen der Berufsbildung gehört.",
    "id": 270
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Der Betriebsrat verlangt von der Geschäftsleitung, den Berufsbildungsbedarf zu ermitteln und mit ihm zu beraten. Besteht ein solcher Anspruch?",
    "options": {
      "A": "Ja, nach § 96 BetrVG hat der Arbeitgeber auf Verlangen des Betriebsrats den Berufsbildungsbedarf zu ermitteln und Fragen der Berufsbildung mit ihm zu beraten.",
      "B": "Nein, der Arbeitgeber ermittelt den Bildungsbedarf auf Anordnung der Kammer, der Betriebsrat ist dabei weder zu beraten noch zu beteiligen",
      "C": "Nein, die Ermittlung des Bildungsbedarfs ist Aufgabe der Agentur für Arbeit, nicht des Arbeitgebers oder des Betriebsrats.",
      "D": "Ja, nach § 96 BetrVG darf der Betriebsrat den Bildungsbedarf anschließend selbst und verbindlich beschließen und die Kosten dem Arbeitgeber auferlegen und überwachen."
    },
    "answer": "A",
    "explanation": "§ 96 BetrVG verpflichtet den Arbeitgeber, auf Verlangen den Berufsbildungsbedarf zu ermitteln und mit dem Betriebsrat zu beraten. Es handelt sich um ein Beratungsrecht, nicht um ein Alleinentscheidungsrecht.",
    "id": 271
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Eine Fachkraft im Betrieb zeigt dem Auszubildenden täglich Arbeitsschritte am Arbeitsplatz, während der Ausbilder für die Gesamtplanung zuständig ist. Wie wird diese Fachkraft bezeichnet?",
    "options": {
      "A": "Ausbildungsbeauftragte, die Inhalte am Arbeitsplatz vermitteln, während die Verantwortung beim Ausbilder bleibt.",
      "B": "Ausbilder im Sinne des Gesetzes, der dieselbe Verantwortung für die Gesamtplanung trägt wie der Betrieb",
      "C": "Ausbildender, weil jeder, der Auszubildenden etwas zeigt, Vertragspartner des Ausbildungsvertrags wird.",
      "D": "Jugend- und Auszubildendenvertreter, weil sie die Auszubildenden am Arbeitsplatz betreut und vertritt"
    },
    "answer": "A",
    "explanation": "Ausbildungsbeauftragte oder Ausbildungsbeauftragter unterstützen den Ausbilder bei der Vermittlung am Arbeitsplatz. Der Ausbilder trägt die Gesamtverantwortung, Ausbildender ist der Vertragspartner.",
    "id": 272
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein tarifgebundener Betrieb möchte seinen Auszubildenden eine Vergütung unterhalb des Tarifvertrags zahlen, weil die Mindestausbildungsvergütung des Gesetzes niedriger liegt. Wie ist die Rechtslage?",
    "options": {
      "A": "Zulässig, wenn die Kammer die niedrigere Vergütung für angemessen hält und den Betrieb von der Tarifbindung dafür ausdrücklich freistellt.",
      "B": "Zulässig, weil das Gesetz Vorrang vor einem Tarifvertrag hat und niedrigere Beträge damit erlaubt sind, auch bei Tarifbindung und die Kammer dies bei der Eintragung nicht beanstandet.",
      "C": "Zulässig, wenn der Auszubildende im Vertrag freiwillig unterschreibt und der Betriebsrat der Absenkung nicht widerspricht.",
      "D": "Unzulässig, denn bei Tarifbindung ist mindestens die tarifliche Ausbildungsvergütung zu zahlen, die gesetzliche Mindestvergütung ist nur eine Untergrenze."
    },
    "answer": "D",
    "explanation": "Bei beidseitiger Tarifbindung gilt die tarifliche Vergütung als angemessen und darf nicht unterschritten werden. Die gesetzliche Mindestausbildungsvergütung nach § 17 BBiG ist lediglich eine Untergrenze.",
    "id": 273
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Eine 17-jährige Auszubildende zeigt plötzlich nachlassende Leistungen und fehlt häufiger. Wie sollte der Ausbilder zuerst vorgehen?",
    "options": {
      "A": "Er führt zunächst ein vertrauensvolles Gespräch mit der Auszubildenden und bezieht bei Bedarf mit ihrem Wissen die Eltern ein.",
      "B": "Er wartet bis zur Zwischenprüfung ab, weil sich Schwankungen in den Leistungen dann von selbst zeigen werden und der Betrieb sie dann ausgleichen kann.",
      "C": "Er informiert sofort die Eltern, ohne mit der Auszubildenden zu sprechen, weil sie noch minderjährig ist.",
      "D": "Er mahnt die Auszubildende schriftlich ab und leitet bei erneuten Fehlzeiten die Kündigung des Vertrags ein."
    },
    "answer": "A",
    "explanation": "Ein klärendes Gespräch mit der Auszubildenden ist der erste Schritt. Bei Minderjährigen sind die gesetzlichen Vertreter wichtige Partner, sollten aber offen und mit Wissen der Jugendlichen einbezogen werden.",
    "id": 274
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Auszubildender glaubt, im Betrieb unfair behandelt zu werden. Er möchte sich beschweren, ohne Nachteile zu riskieren. Was sieht das Betriebsverfassungsgesetz vor?",
    "options": {
      "A": "Er darf sich bei der Berufsschule beschweren, weil im Betrieb kein Beschwerderecht vorgesehen ist und die Kammer zuständig bleibt.",
      "B": "Er darf sich beschweren, wenn die Jugend- und Auszubildendenvertretung die Beschwerde vorher geprüft und schriftlich befürwortet hat und der Betriebsrat sie weitergeleitet hat",
      "C": "Er muss seine Beschwerde zuerst schriftlich bei der Kammer einreichen, bevor er sich im Betrieb oder bei der JAV äußern darf.",
      "D": "Er darf sich bei den zuständigen Stellen des Betriebs beschweren und dabei ein Betriebsratsmitglied zur Unterstützung hinzuziehen, ohne Benachteiligung."
    },
    "answer": "D",
    "explanation": "§ 84 BetrVG gibt jedem Arbeitnehmer das Recht, sich bei den zuständigen Stellen des Betriebs zu beschweren und ein Betriebsratsmitglied hinzuzuziehen. Daraus dürfen ihm keine Nachteile entstehen.",
    "id": 275
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Betrieb möchte einem Auszubildenden in der Probezeit kündigen und hat einen Betriebsrat. Der Betriebsrat wurde nicht angehört. Welche Folge hat das?",
    "options": {
      "A": "Die Kündigung ist unwirksam, wenn der Auszubildende bei Zugang der Kündigung unter 18 Jahre alt war.",
      "B": "Die Kündigung ist wirksam, weil die Anhörung des Betriebsrats in der Probezeit nach dem Gesetz nicht erforderlich ist.",
      "C": "Die Kündigung ist unwirksam, weil der Betriebsrat vor jeder Kündigung nach § 102 BetrVG angehört werden muss.",
      "D": "Die Kündigung ist wirksam, wenn die Kammer nachträglich zustimmt und den Vorgang in das Verzeichnis einträgt."
    },
    "answer": "C",
    "explanation": "Nach § 102 BetrVG ist der Betriebsrat vor jeder Kündigung anzuhören. Eine ohne Anhörung ausgesprochene Kündigung ist unwirksam, auch in der Probezeit.",
    "id": 276
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Wann ist das Weiterbeschäftigungsverlangen eines JAV-Mitglieds nach § 78a BetrVG rechtzeitig gestellt?",
    "options": {
      "A": "Wenn das ausgelernte JAV-Mitglied innerhalb der letzten drei Monate vor dem Ende der Ausbildung schriftlich die Weiterbeschäftigung verlangt.",
      "B": "Wenn es nach Bestehen der Abschlussprüfung innerhalb eines Jahres formlos um die Weiterbeschäftigung im Betrieb bittet",
      "C": "Wenn es innerhalb von sechs Monaten nach dem Ende der Ausbildung schriftlich die Weiterbeschäftigung im Betrieb verlangt",
      "D": "Wenn der Arbeitgeber im letzten Ausbildungsjahr die Weiterbeschäftigung ausdrücklich zugesagt und bestätigt hat"
    },
    "answer": "A",
    "explanation": "§ 78a BetrVG schützt Mitglieder der JAV: Verlangen sie innerhalb der letzten drei Monate vor Beendigung der Ausbildung schriftlich die Weiterbeschäftigung, gilt unter bestimmten Voraussetzungen ein unbefristetes Arbeitsverhältnis als begründet.",
    "id": 277
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Die JAV möchte bei einer Betriebsratssitzung teilnehmen. Welche Aussage nach dem Betriebsverfassungsgesetz ist richtig?",
    "options": {
      "A": "Die JAV kann zu allen Betriebsratssitzungen einen Vertreter entsenden, bei Themen, die besonders Jugendliche betreffen, nimmt die gesamte JAV teil.",
      "B": "Die JAV darf zuhören, wenn über Kündigungen von Auszubildenden verhandelt wird, und hat dabei Rederecht nach Absprache.",
      "C": "Die JAV darf teilnehmen, wenn der Arbeitgeber sie ausdrücklich einlädt und der Teilnahme schriftlich zustimmt, sonst nicht.",
      "D": "Die JAV darf teilnehmen, wenn der Betriebsrat sie einlädt, hat aber in diesen Sitzungen weder Rederecht noch Anspruch auf Unterlagen und kein Anspruch auf Beteiligung am Beschluss besteht"
    },
    "answer": "A",
    "explanation": "Nach § 67 BetrVG kann die JAV zu allen Sitzungen des Betriebsrats einen Vertreter entsenden. Bei Angelegenheiten, die besonders Jugendliche und Auszubildende betreffen, hat die gesamte JAV ein Teilnahmerecht.",
    "id": 278
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Wie lange dauert die regelmäßige Amtszeit einer Jugend- und Auszubildendenvertretung?",
    "options": {
      "A": "Zwei Jahre, die regelmäßigen Wahlen der JAV finden alle zwei Jahre statt.",
      "B": "Drei Jahre, entsprechend der üblichen Dauer eines Ausbildungsverhältnisses im Handwerk.",
      "C": "Ein Jahr, damit jeder Ausbildungsjahrgang einmal wählen und kandidieren kann.",
      "D": "Vier Jahre, parallel zur Amtszeit des Betriebsrats und mit derselben Wahl."
    },
    "answer": "A",
    "explanation": "Die JAV wird nach § 64 BetrVG alle zwei Jahre neu gewählt. Der Betriebsrat hat dagegen eine Amtszeit von vier Jahren.",
    "id": 279
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein 16-jähriger Auszubildender soll eine neue Maschine bedienen. Wie oft muss er nach dem Jugendarbeitsschutzgesetz über Unfall- und Gesundheitsgefahren unterwiesen werden?",
    "options": {
      "A": "Vor Beginn der Beschäftigung, bei wesentlichen Änderungen und danach mindestens einmal jährlich",
      "B": "Vor Beginn der Beschäftigung, bei wesentlichen Änderungen und danach mindestens halbjährlich.",
      "C": "Vor Beginn der Beschäftigung und danach mindestens alle zwei Jahre, bei Änderungen nicht erneut",
      "D": "Einmal zu Ausbildungsbeginn, weil die Unterweisung danach nicht wiederholt werden muss."
    },
    "answer": "B",
    "explanation": "§ 29 JArbSchG verlangt die Unterweisung Jugendlicher vor Beginn der Beschäftigung und bei wesentlichen Änderungen. Sie ist in angemessenen Zeitabständen, mindestens aber halbjährlich, zu wiederholen.",
    "id": 280
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Betrieb möchte einen Bewerber mit Lernbehinderung ausbilden und sucht eine fachliche Unterstützung. Welche Anlaufstellen sind dafür vorgesehen?",
    "options": {
      "A": "Die Berufsschule, die über die Aufnahme des Bewerbers in den Ausbildungsberuf entscheidet",
      "B": "Die Reha-Beratung der Agentur für Arbeit und die Inklusionsberatung der zuständigen Kammer.",
      "C": "Die Berufsgenossenschaft, die Förderung und Eignungsfeststellung für den Betrieb übernimmt",
      "D": "Das Jugendamt, das Ausbildungsplätze für Menschen mit Behinderung vergibt"
    },
    "answer": "B",
    "explanation": "Für die Ausbildung von Menschen mit Behinderung bieten die Reha-Beratung der Agentur für Arbeit und Inklusionsberater der Kammern Unterstützung. Sie beraten zu Förderung und Ausbildungsregelungen nach § 66 BBiG.",
    "id": 281
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Azubi und sein Betrieb streiten über die Anrechnung von Urlaubstagen. Bei der Kammer besteht ein Schlichtungsausschuss. Was gilt vor einer Klage beim Arbeitsgericht?",
    "options": {
      "A": "Das Jugendamt ist für die erste Klärung zuständig und stellt eine Bescheinigung aus",
      "B": "Die Agentur für Arbeit muss den Streit vorher schlichten, bevor Gerichte angerufen werden dürfen",
      "C": "Der Schlichtungsausschuss muss zuerst angerufen werden, sofern er bei der zuständigen Stelle eingerichtet ist.",
      "D": "Die Klage vor dem Arbeitsgericht muss sofort erhoben werden, weil Ausbildungsstreitigkeiten nicht schlichtbar sind."
    },
    "answer": "C",
    "explanation": "Nach § 111 Abs. 2 ArbGG muss bei Streitigkeiten aus einem bestehenden Ausbildungsverhältnis zunächst der Schlichtungsausschuss der Kammer angerufen werden, wenn ein solcher gebildet wurde. Erst danach ist die Klage zulässig.",
    "id": 282
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Auszubildender muss am Freitag zur schriftlichen Abschlussprüfung. Am Donnerstag soll er noch im Betrieb arbeiten. Was ist richtig?",
    "options": {
      "A": "Die Freistellung gilt für Auszubildende unter 18 Jahren nach dem Jugendarbeitsschutzgesetz, für Erwachsene nicht.",
      "B": "Der Auszubildende muss am Donnerstag Urlaub nehmen, wenn er sich auf die Prüfung vorbereiten möchte, denn Vorbereitungstage zählen nicht als Arbeitszeit.",
      "C": "Der Ausbilder muss ihn für die Prüfung und für den Arbeitstag unmittelbar vor der schriftlichen Abschlussprüfung freistellen.",
      "D": "Der Auszubildende muss am Donnerstag arbeiten, weil der Prüfungstag selbst freigestellt wird und mehr nicht."
    },
    "answer": "C",
    "explanation": "Nach § 15 BBiG sind Auszubildende für Prüfungen und für den Arbeitstag freizustellen, der der schriftlichen Abschlussprüfung unmittelbar vorangeht. Eine Anrechnung auf den Urlaub ist nicht zulässig.",
    "id": 283
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Im Rahmen eines ausbildungsintegrierenden dualen Studiums arbeitet der Betrieb mit einer Hochschule zusammen. Was ist hier besonders wichtig?",
    "options": {
      "A": "Die Berufsschule entfällt und die zuständige Kammer führt den Auszubildenden während des Studiums nicht mehr im Verzeichnis und die Hochschule übernimmt die Ausbildungsvergütung.",
      "B": "Die Hochschule setzt die Ausbildungsvergütung fest und muss den betrieblichen Ausbildungsplan zuvor schriftlich genehmigen.",
      "C": "Betrieb und Hochschule stimmen Praxis- und Theoriephasen sowie Inhalte ab, der Ausbildungsvertrag nach dem Berufsbildungsgesetz bleibt bestehen.",
      "D": "Der Betrieb gibt die Verantwortung für den Praxisteil an die Hochschule ab und schließt dafür keinen eigenen Vertrag mehr."
    },
    "answer": "C",
    "explanation": "Beim ausbildungsintegrierenden Studium bleibt der Berufsausbildungsvertrag bestehen. Betrieb, Hochschule und gegebenenfalls Berufsschule stimmen die Lernorte ab. Die Verantwortung für den betrieblichen Teil liegt weiterhin beim Ausbildenden.",
    "id": 284
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Welche Pflicht hat ein Ausbildender gegenüber dem Ausbildungsberater der Kammer, der den Betrieb besucht?",
    "options": {
      "A": "Er muss die erforderlichen Auskünfte erteilen und die Besichtigung der Ausbildungsstätte dulden.",
      "B": "Er darf Auskünfte verweigern, solange der Ausbildungsberater keinen Beschluss des Berufsbildungsausschusses vorlegt.",
      "C": "Er muss dem Berater die Ausbildungspläne zur Genehmigung vorlegen und die Auszubildenden vorstellen",
      "D": "Er muss dem Ausbildungsberater die Personalakten der Beschäftigten des Betriebes zeigen."
    },
    "answer": "A",
    "explanation": "Nach dem Berufsbildungsgesetz haben Ausbildende der zuständigen Stelle auf Verlangen Auskunft zu geben und das Betreten der Ausbildungsstätte während der Betriebszeiten zu gestatten, soweit es die Überwachung betrifft.",
    "id": 285
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Die Auszubildende Sara führt ihr Berichtsheft nicht. Der Ausbilder fragt, welche Pflichten er selbst hat. Was ist richtig?",
    "options": {
      "A": "Er muss das Berichtsheft selbst schreiben, weil Ausbilder nach dem Gesetz die Dokumentation übernehmen und die Auszubildenden dabei beraten und es jährlich der Kammer vorlegen.",
      "B": "Er darf das Berichtsheft zu Hause führen lassen, weil Arbeitszeit dafür nicht vorgesehen ist und der Betrieb es nicht überwacht.",
      "C": "Er muss prüfen, ob die Berufsschule den Nachweis abzeichnet, weil die Kontrolle des Berichtshefts nach dem Gesetz dort liegt",
      "D": "Er muss Auszubildende zum Führen der Ausbildungsnachweise anhalten und diese regelmäßig durchsehen, das Führen ist während der Ausbildungszeit zu ermöglichen."
    },
    "answer": "D",
    "explanation": "Nach § 13 und § 14 BBiG müssen Auszubildende Ausbildungsnachweise führen. Der Ausbildende hat sie dazu anzuhalten und regelmäßig durchzusehen, und das Führen ist während der Ausbildungszeit zu ermöglichen.",
    "id": 286
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Welche Aufgabe hat die Berufsschule im dualen System im Verhältnis zum Betrieb?",
    "options": {
      "A": "Sie legt die Ausbildungsinhalte des Betriebs verbindlich fest und kontrolliert deren Vermittlung im Betrieb",
      "B": "Sie vermittelt vor allem fachtheoretische Kenntnisse und allgemeine Bildung und ergänzt die praktische Ausbildung im Betrieb.",
      "C": "Sie führt die Abschlussprüfung selbst durch und der Betrieb hat darauf keinen Einfluss auf Termin und Inhalte.",
      "D": "Sie übernimmt die gesamte praktische Ausbildung und der Betrieb stellt dafür die Räume zur Verfügung."
    },
    "answer": "B",
    "explanation": "Im dualen System teilen sich Betrieb und Berufsschule die Ausbildung. Die Schule vermittelt Theorie und allgemeine Bildung, der Betrieb die praktischen Fertigkeiten. Prüfungen und Vergütung liegen nicht bei der Schule.",
    "id": 287
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Welche Funktion hat der Ausbildungsplan des Betriebes im Verhältnis zur Berufsschule?",
    "options": {
      "A": "Er ersetzt den Rahmenlehrplan der Schule und wird von der Schule als Lehrplan verwendet.",
      "B": "Er legt fest, wann welche Inhalte im Betrieb vermittelt werden, und dient als Grundlage zur Abstimmung mit dem Unterricht.",
      "C": "Er legt die Prüfungstermine der Auszubildenden fest und wird von der Berufsschule gegengezeichnet",
      "D": "Er wird von der Kammer für jeden Betrieb einzeln aufgestellt und vom Ausbilder gegengezeichnet"
    },
    "answer": "B",
    "explanation": "Der betriebliche Ausbildungsplan gliedert die Inhalte der Ausbildungsordnung sachlich und zeitlich für den Betrieb. Er hilft, Betrieb und Schule abzustimmen, ersetzt aber den Rahmenlehrplan der Länder nicht.",
    "id": 288
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Welche Stelle ist Vertragspartner des Auszubildenden im Berufsausbildungsvertrag?",
    "options": {
      "A": "Der Ausbildende, also der Betrieb oder die Person, die einstellt und den Vertrag abschließt.",
      "B": "Die Berufsschule, die den Vertrag gemeinsam mit dem Betrieb ausfertigt und für die Schulzeit trägt",
      "C": "Der Ausbilder, der die Inhalte am Arbeitsplatz vermittelt und den Vertrag im eigenen Namen unterzeichnet.",
      "D": "Die zuständige Kammer, die den Vertrag mit dem Auszubildenden schließt und überwacht."
    },
    "answer": "A",
    "explanation": "Vertragspartner ist der Ausbildende. Der Ausbilder ist die Person, die konkret ausbildet, und kann, muss aber nicht der Ausbildende sein. Kammer und Schule sind nicht Vertragspartner.",
    "id": 289
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "In einem Betrieb sind zwei Betriebsratsmitglieder zugleich Ausbilder. Der Betriebsrat entscheidet über die Auswahl neuer Auszubildender mit. Was gilt?",
    "options": {
      "A": "Der Betriebsrat ist bei der Einstellung von Auszubildenden nach dem Betriebsverfassungsgesetz nicht zu beteiligen und wird vom Arbeitgeber anschließend informiert.",
      "B": "Der Betriebsrat entscheidet über die Anzahl der Ausbildungsplätze im Betrieb und legt dafür die Auswahlkriterien fest.",
      "C": "Der Betriebsrat darf Bewerber vorschlagen, an diese Vorschläge ist der Arbeitgeber bei der Auswahl rechtlich gebunden",
      "D": "Der Betriebsrat hat nur ein Zustimmungsverweigerungsrecht bei Einstellungen aus gesetzlichen Gründen, die Auswahlentscheidung trifft der Arbeitgeber."
    },
    "answer": "D",
    "explanation": "Die Auswahl der Bewerber liegt beim Arbeitgeber. Der Betriebsrat hat nach § 99 BetrVG ein Zustimmungsverweigerungsrecht aus den im Gesetz genannten Gründen und Mitbestimmungsrechte bei Auswahlrichtlinien.",
    "id": 290
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Eine Betriebsvereinbarung zur betrieblichen Berufsbildung ist besonders wichtig, wenn der Betrieb folgendes möchte. Welche Aussage über Betriebsvereinbarungen stimmt?",
    "options": {
      "A": "Sie wird von der Kammer für die Betriebe des Bezirks erlassen und gilt für alle Beschäftigten unmittelbar",
      "B": "Sie wird zwischen Betrieb und Berufsschule geschlossen und regelt die Abstimmung der Lernorte verbindlich",
      "C": "Sie wird zwischen Arbeitgeber und Betriebsrat geschlossen und gilt unmittelbar und zwingend für die Beschäftigten des Betriebes.",
      "D": "Sie wird zwischen Gewerkschaft und Arbeitgeberverband geschlossen und hat dieselbe Wirkung wie ein Gesetz."
    },
    "answer": "C",
    "explanation": "Betriebsvereinbarungen schließen Arbeitgeber und Betriebsrat. Sie wirken nach § 77 BetrVG unmittelbar und zwingend. Tarifverträge schließen dagegen Gewerkschaften und Arbeitgeber oder deren Verbände.",
    "id": 291
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Der Betrieb stellt fest, dass für einen jugendlichen Auszubildenden keine Bescheinigung über die ärztliche Erstuntersuchung vorliegt. Was ist zu tun?",
    "options": {
      "A": "Der Jugendliche darf zunächst arbeiten, die Untersuchung kann innerhalb von sechs Monaten nachgeholt werden.",
      "B": "Der Jugendliche darf erst beschäftigt werden, wenn die Bescheinigung vorliegt, die nicht älter als 14 Monate sein darf.",
      "C": "Die Untersuchung ist bei Gefahrstoffen erforderlich, in anderen Betrieben genügt eine Erklärung der Eltern",
      "D": "Die Untersuchung ist Sache der Berufsschule, die die Bescheinigung vor Ausbildungsbeginn an den Betrieb sendet"
    },
    "answer": "B",
    "explanation": "Nach § 32 JArbSchG darf mit der Beschäftigung eines Jugendlichen nur begonnen werden, wenn eine ärztliche Bescheinigung über die Erstuntersuchung vorliegt, die nicht älter als vierzehn Monate ist.",
    "id": 292
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Eine Mutter möchte, dass ihr 17-jähriger Sohn die Ausbildung nicht antritt. Der Vertrag ist vom Sohn allein unterschrieben. Welche Aussage trifft zu?",
    "options": {
      "A": "Der Vertrag mit einem Minderjährigen braucht die Mitwirkung der gesetzlichen Vertreter, ohne deren Genehmigung ist er schwebend unwirksam.",
      "B": "Der Vertrag ist wirksam, weil Jugendliche ab 16 Jahren Ausbildungsverträge ohne Zustimmung der Eltern abschließen können",
      "C": "Der Vertrag ist wirksam, sobald die Kammer ihn in das Verzeichnis der Berufsausbildungsverhältnisse eingetragen hat.",
      "D": "Der Vertrag ist wirksam, wenn der Betrieb die Eltern innerhalb von vier Wochen nach Abschluss informiert"
    },
    "answer": "A",
    "explanation": "Minderjährige sind beschränkt geschäftsfähig. Der Ausbildungsvertrag bedarf der Zustimmung der gesetzlichen Vertreter, in der Regel der Eltern. Fehlt sie, ist er zunächst schwebend unwirksam.",
    "id": 293
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Ausbilder möchte die Zusammenarbeit mit der Berufsschule verbessern. Welche Maßnahme ist ein typisches Instrument der Lernortkooperation?",
    "options": {
      "A": "Ein betriebsinterner Unterricht, der Teile des Berufsschulunterrichts nach Absprache mit der Kammer ersetzt",
      "B": "Ein regelmäßiger Austausch mit den Lehrkräften, bei dem Lernstände, Themen und Ausbildungsnachweise abgestimmt werden.",
      "C": "Ein Austausch, bei dem der Betrieb der Schule die Inhalte des Unterrichts vorgibt und anpassen lässt",
      "D": "Eine Vereinbarung, nach der der Betrieb die Berufsschulnoten der Auszubildenden ohne Rücksprache auswertet"
    },
    "answer": "B",
    "explanation": "Lernortkooperation bedeutet gegenseitige Information und Abstimmung zwischen Betrieb und Schule, etwa über Gespräche mit Lehrkräften, gemeinsame Projekte und die Nutzung von Ausbildungsnachweisen.",
    "id": 294
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Auszubildender ist in einer familiären Krise und fehlt oft im Betrieb. Wer kann nach der Klärung im Gespräch zusätzlich unterstützen?",
    "options": {
      "A": "Die Industrie- und Handelskammer, die den Auszubildenden in ein anderes Ausbildungsverhältnis vermittelt.",
      "B": "Schulsozialarbeit der Berufsschule oder Beratungsstellen der Jugendhilfe, mit Einverständnis des Auszubildenden.",
      "C": "Die Gewerbeaufsicht, die bei privaten Krisen die Beratung der Auszubildenden übernimmt",
      "D": "Der Berufsbildungsausschuss, der bei persönlichen Krisen die Betreuung der Auszubildenden übernimmt"
    },
    "answer": "B",
    "explanation": "Bei persönlichen Problemen sind Schulsozialarbeit und Jugendhilfe geeignete Partner. Ihre Einbindung sollte transparent und mit Einverständnis des Auszubildenden erfolgen.",
    "id": 295
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Welcher Kooperationspartner vermittelt Ausbildungsstellen und berät Jugendliche bei der Berufswahl?",
    "options": {
      "A": "Das Jugendamt, das Ausbildungsstellen vermittelt und die Berufswahl der Jugendlichen begleitet",
      "B": "Die Berufsberatung der Agentur für Arbeit, die auch Ausbildungsstellen vermittelt.",
      "C": "Die Berufsgenossenschaft, die Bewerber berät und Ausbildungsstellen vermittelt",
      "D": "Die Berufsschule, die Ausbildungsstellen zuteilt und Jugendliche bei der Berufswahl berät"
    },
    "answer": "B",
    "explanation": "Die Agentur für Arbeit bietet Berufsberatung und Ausbildungsvermittlung an. Sie ist deshalb für Betriebe ein wichtiger Partner bei der Gewinnung von Auszubildenden.",
    "id": 296
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Betrieb bildet im Verbund mit einem Partnerbetrieb aus, weil er nicht alle Inhalte allein vermitteln kann. Welche Aussage zur Zusammenarbeit trifft zu?",
    "options": {
      "A": "Der Partnerbetrieb wird Vertragspartner des Auszubildenden und der erste Betrieb ist nicht mehr verantwortlich.",
      "B": "Die Partner stimmen die Inhalte im Ausbildungsplan ab, der Ausbildende des Vertrags bleibt für die Gesamtausbildung verantwortlich.",
      "C": "Der Verbund ersetzt die Ausbildungsordnung, weil der Partnerbetrieb Inhalte nach eigenem Plan vermittelt",
      "D": "Die überbetriebliche Bildungsstätte wird Ausbildender, der Ausgangsbetrieb zahlt aber weiterhin die Vergütung"
    },
    "answer": "B",
    "explanation": "Bei Verbundausbildung schließt weiterhin der Ausbildende den Vertrag und bleibt verantwortlich. Die Partner vermitteln einzelne Abschnitte nach abgestimmtem Plan. Die Berufsschule bleibt unberührt.",
    "id": 297
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Ausbilder möchte wissen, welche Rolle die Eltern bei einem minderjährigen Auszubildenden im Alltag haben. Welche Aussage ist richtig?",
    "options": {
      "A": "Die Eltern sind als gesetzliche Vertreter wichtige Ansprechpartner, zum Beispiel bei Vertragsfragen, Untersuchungen und Problemen des Jugendlichen.",
      "B": "Die Eltern haben bei einem minderjährigen Auszubildenden kein Informationsrecht gegenüber dem Betrieb, auch nicht bei Vertragsfragen",
      "C": "Die Eltern entscheiden über den betrieblichen Ausbildungsplan und die Prüfungsinhalte, sofern sie dies schriftlich verlangen.",
      "D": "Die Eltern werden Vertragspartner des Betriebs und haften dem Betrieb für Schäden, die in der Ausbildung entstehen."
    },
    "answer": "A",
    "explanation": "Bei Minderjährigen handeln die gesetzlichen Vertreter beim Vertragsschluss und sind bei vielen Fragen einzubeziehen. Sie bestimmen aber weder Ausbildungsplan noch Prüfungsinhalte.",
    "id": 298
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Die Handwerkskammer erfährt, dass ein Ausbilder die Prüfungsvorbereitung seines Lehrlings völlig vernachlässigt. Welche Maßnahme steht der Kammer zu?",
    "options": {
      "A": "Sie kann dem Lehrling die Prüfungsvorbereitung im eigenen Lehrgang kostenlos anbieten und den Betrieb zur Zahlung zwingen",
      "B": "Sie kann den Betrieb schriftlich ermahnen, eine Untersagung der Ausbildung ist nach dem Gesetz nicht vorgesehen",
      "C": "Sie kann dem Ausbilder eine Abmahnung erteilen und ihn aus dem Betrieb abziehen, weil sie rechtlich dessen Dienstherr ist",
      "D": "Sie kann beraten und überwachen und bei schweren Mängeln die Eignung der Ausbildungsstätte oder des Ausbilders überprüfen und untersagen."
    },
    "answer": "D",
    "explanation": "Die zuständige Stelle überwacht Eignung und Durchführung der Ausbildung und kann bei Mängeln auf Abhilfe drängen. Bei fehlender Eignung stellt sie diese fest und kann die Untersagung veranlassen (§§ 32, 33 BBiG).",
    "id": 299
  },
  {
    "domain": "ha2_mitbestimmung_kooperation",
    "question": "Ein Gewerkschaftsvertreter und ein Arbeitgeberverband verhandeln über die Ausbildungsvergütung einer Branche. Was ist das Ergebnis?",
    "options": {
      "A": "Eine Ausbildungsordnung, die der Bund für den Ausbildungsberuf erlässt und die die Vergütung enthält.",
      "B": "Eine Prüfungsordnung, die der Berufsbildungsausschuss beschließt und die Vergütung der Auszubildenden regelt",
      "C": "Eine Betriebsvereinbarung, die von Arbeitgeber und Betriebsrat im einzelnen Betrieb geschlossen wird.",
      "D": "Ein Tarifvertrag, der für tarifgebundene Betriebe und Beschäftigte unmittelbar gilt."
    },
    "answer": "D",
    "explanation": "Tarifverträge werden zwischen Gewerkschaften und Arbeitgebern oder ihren Verbänden geschlossen und regeln unter anderem Ausbildungsvergütungen. Betriebsvereinbarungen betreffen einzelne Betriebe.",
    "id": 300
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Betrieb schreibt aus: \"Wir suchen einen jungen, dynamischen Auszubildenden (m/w/d)\". Welche Bewertung trifft nach dem AGG zu?",
    "options": {
      "A": "Altersangaben sind in Anzeigen erlaubt, wenn der Betrieb mehr als zwanzig Beschäftigte hat.",
      "B": "Die Anzeige ist unbedenklich, weil durch den Zusatz m/w/d die Geschlechter angesprochen werden.",
      "C": "Anzeigen, die ein bestimmtes Geschlecht nennen, können gegen das Gesetz verstoßen, andere Anzeigen nicht.",
      "D": "Das Wort \"jung\" kann eine Benachteiligung wegen des Alters begründen und ist deshalb problematisch."
    },
    "answer": "D",
    "explanation": "Das AGG schützt auch vor Benachteiligung wegen des Alters, und eine Stellenanzeige muss neutral formuliert sein. Der Zusatz m/w/d bezieht sich nur auf das Geschlecht und heilt den Altersbezug nicht.",
    "id": 301
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Welche Eigenschaft gehört NICHT zu den Merkmalen, wegen derer das AGG Benachteiligungen verbietet?",
    "options": {
      "A": "Die Zugehörigkeit zu einer politischen Partei oder Wählergruppe",
      "B": "Die Religion oder Weltanschauung einer Bewerberin oder eines Bewerbers",
      "C": "Die sexuelle Identität einer Bewerberin oder eines Bewerbers",
      "D": "Die ethnische Herkunft einer Bewerberin oder eines Bewerbers"
    },
    "answer": "A",
    "explanation": "Das AGG nennt Rasse und ethnische Herkunft, Geschlecht, Religion oder Weltanschauung, Behinderung, Alter und sexuelle Identität. Die Parteizugehörigkeit steht nicht in dieser Liste, auch wenn andere Vorschriften sie teilweise schützen.",
    "id": 302
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Im Vorstellungsgespräch fragt der Ausbilder eine 17-jährige Bewerberin, ob sie in den nächsten Jahren schwanger werden möchte. Wie ist das zu beurteilen?",
    "options": {
      "A": "Die Frage ist zulässig, weil der Betrieb die Ausbildungsplanung vorausschauend gestalten muss.",
      "B": "Die Bewerberin muss wahrheitsgemäß antworten, sonst kann der Vertrag später angefochten werden.",
      "C": "Die Frage ist unzulässig, und die Bewerberin darf sie falsch beantworten, ohne Folgen befürchten zu müssen.",
      "D": "Die Frage ist zulässig, wenn die Bewerberin im Beruf mit Gefahrstoffen in Kontakt kommt."
    },
    "answer": "C",
    "explanation": "Fragen nach Schwangerschaft oder Kinderwunsch benachteiligen wegen des Geschlechts und sind unzulässig. Bei einer unzulässigen Frage darf die Bewerberin unwahr antworten, eine Anfechtung des Vertrags scheidet dann aus.",
    "id": 303
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Bewerber für eine Ausbildung zum Bankkaufmann wird nach Vorstrafen gefragt. Wann ist diese Frage grundsätzlich zulässig?",
    "options": {
      "A": "Wenn die Straftaten für die Tätigkeit bedeutsam sind, etwa Vermögensdelikte bei Umgang mit Kundengeld.",
      "B": "Bei jedem Bewerber, weil der Arbeitgeber ein umfassendes Recht auf Kenntnis früherer Verurteilungen hat.",
      "C": "Bei keinem Bewerber, weil das Strafregister Behörden und Gerichten zur Einsicht zugänglich ist.",
      "D": "Wenn der Betriebsrat der Frage im Einzelfall zuvor ausdrücklich schriftlich zugestimmt hat."
    },
    "answer": "A",
    "explanation": "Fragen nach Vorstrafen sind nur zulässig, soweit die Art der Tätigkeit sie erfordert. Bei Geldgeschäften sind Vermögensdelikte relevant, ein allgemeines Auskunftsrecht über alle Verurteilungen besteht dagegen nicht.",
    "id": 304
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein abgelehnter Bewerber meint, wegen seiner Herkunft benachteiligt worden zu sein. Innerhalb welcher Frist muss er Ansprüche nach dem AGG schriftlich geltend machen?",
    "options": {
      "A": "Innerhalb von zwei Wochen nach dem Vorstellungsgespräch",
      "B": "Innerhalb von sechs Monaten nach Beginn des Ausbildungsjahres",
      "C": "Innerhalb von zwei Monaten nach Zugang der Ablehnung",
      "D": "Innerhalb von einem Jahr nach Ablauf der Bewerbungsfrist"
    },
    "answer": "C",
    "explanation": "Nach dem AGG sind Ansprüche auf Entschädigung oder Schadensersatz innerhalb von zwei Monaten schriftlich geltend zu machen. Die Frist beginnt bei einer Bewerbung mit dem Zugang der Ablehnung.",
    "id": 305
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Betrieb lehnt eine Bewerberin ab und kann nicht beweisen, dass sachliche Gründe vorlagen. Welche Höchstgrenze gilt für die Entschädigung, wenn sie auch bei benachteiligungsfreier Auswahl nicht eingestellt worden wäre?",
    "options": {
      "A": "Höchstens der Betrag der Bewerbungskosten der abgelehnten Person",
      "B": "Höchstens ein Jahresgehalt der ausgeschriebenen Stelle insgesamt",
      "C": "Höchstens drei Monatsgehälter beziehungsweise Monatsvergütungen",
      "D": "Es gibt keine Höchstgrenze, die Höhe bestimmt das Gericht nach freiem Ermessen"
    },
    "answer": "C",
    "explanation": "Das AGG begrenzt die Entschädigung auf drei Monatsgehälter, wenn die Person auch ohne die Benachteiligung nicht eingestellt worden wäre. Ein Anspruch auf Einstellung selbst besteht nicht.",
    "id": 306
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Der Betrieb will alle Bewerber nach demselben Fragenkatalog befragen, um sie später vergleichen zu können. Wie heißt dieses Vorgehen?",
    "options": {
      "A": "Gruppendiskussion, in der alle Bewerber gleichzeitig am Tisch sitzen",
      "B": "Freies Gespräch ohne Leitfaden, in dem der Verlauf offen bleibt",
      "C": "Stressinterview, bei dem Bewerber gezielt unter Druck gesetzt werden",
      "D": "Strukturiertes Interview mit festgelegten, für alle gleichen Fragen"
    },
    "answer": "D",
    "explanation": "Beim strukturierten Interview sind Fragen, Reihenfolge und Bewertung vorab festgelegt. Das erhöht die Vergleichbarkeit und senkt das Risiko subjektiver Beurteilungsfehler.",
    "id": 307
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Bei der Auswahl fallen Bewerbungen ohne Foto und ohne Namen an, damit nur Noten und Praktika zählen. Welches Ziel verfolgt der Betrieb damit hauptsächlich?",
    "options": {
      "A": "Diskriminierung bei der Vorauswahl verringern und Chancengleichheit fördern",
      "B": "Die Datenmenge reduzieren, damit die Auswertung schneller und billiger abläuft",
      "C": "Die Bewerberzahl senken, indem unvollständige Unterlagen früh aussortiert werden",
      "D": "Nachweisen, dass der Betrieb die Vorgaben der Ausbildungsordnung bei der Auswahl erfüllt"
    },
    "answer": "A",
    "explanation": "Anonymisierte Bewerbungen blenden Merkmale wie Name, Alter, Herkunft und Foto aus. So entscheidet in der ersten Runde die Eignung und weniger der erste Eindruck.",
    "id": 308
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Ausbilder lädt einen Bewerber ein, weil er so gepflegt auftritt, und bewertet danach alle Antworten milder. Welchen Beurteilungsfehler zeigt das?",
    "options": {
      "A": "Mildefehler, bei dem die Bewerber insgesamt zu gut bewertet werden",
      "B": "Halo-Effekt, bei dem ein Merkmal die gesamte Bewertung überstrahlt",
      "C": "Tendenz zur Mitte, bei der die Bewerber durchschnittlich eingestuft werden",
      "D": "Hierarchieeffekt, bei dem der Rang der bewertenden Person entscheidet"
    },
    "answer": "B",
    "explanation": "Beim Halo-Effekt färbt ein auffälliges Merkmal, hier das gepflegte Auftreten, die Beurteilung anderer Eigenschaften. Mildefehler und Tendenz zur Mitte betreffen das Bewertungsniveau insgesamt.",
    "id": 309
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Betrieb mit Betriebsrat stellt einen Auszubildenden ein. Welche Pflicht besteht gegenüber dem Betriebsrat nach dem BetrVG?",
    "options": {
      "A": "Der Betriebsrat hat bei Auszubildenden kein Beteiligungsrecht, da sie keine Arbeitnehmer sind.",
      "B": "Der Betriebsrat darf nachträglich informiert werden, sobald der Vertrag unterschrieben ist.",
      "C": "Der Betriebsrat entscheidet, welche Bewerber zum Vorstellungsgespräch eingeladen werden.",
      "D": "Der Betriebsrat ist vor der Einstellung zu unterrichten und muss um Zustimmung gebeten werden."
    },
    "answer": "D",
    "explanation": "Die Einstellung ist eine personelle Maßnahme, bei der der Betriebsrat in größeren Betrieben zu beteiligen ist. Auszubildende zählen im Betriebsverfassungsrecht zu den Beschäftigten, die Auswahl selbst bleibt aber beim Arbeitgeber.",
    "id": 310
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Einstellungstest soll Rechenfähigkeit messen, prüft aber vor allem Lesegeschwindigkeit. Welches Gütekriterium ist verletzt?",
    "options": {
      "A": "Ökonomie, weil die Durchführung des Tests zu viel Zeit und Geld kostet",
      "B": "Validität, weil der Test nicht misst, was er messen soll",
      "C": "Objektivität, weil verschiedene Auswerter verschiedene Ergebnisse erzielen",
      "D": "Reliabilität, weil der Test bei Wiederholung stark schwankende Werte liefert"
    },
    "answer": "B",
    "explanation": "Validität bedeutet Gültigkeit: Der Test erfasst genau die Eigenschaft, für die er eingesetzt wird. Ein Rechentest, der Lesetempo misst, ist nicht gültig, auch wenn er zuverlässig messen mag.",
    "id": 311
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Eine schwerbehinderte Bewerberin bewirbt sich bei einer Stadtverwaltung um einen Ausbildungsplatz und ist fachlich nicht offensichtlich ungeeignet. Was gilt?",
    "options": {
      "A": "Die Einladung erfolgt auf ausdrücklichen Wunsch der Schwerbehindertenvertretung.",
      "B": "Eine Einladung ist nötig, wenn der Grad der Behinderung mindestens 80 beträgt",
      "C": "Öffentliche Arbeitgeber müssen sie grundsätzlich zu einem Vorstellungsgespräch einladen.",
      "D": "Die Verwaltung darf nach Aktenlage entscheiden und die Einladung unterlassen."
    },
    "answer": "C",
    "explanation": "Das SGB IX verpflichtet öffentliche Arbeitgeber, schwerbehinderte Bewerber einzuladen, es sei denn, die fachliche Eignung fehlt offensichtlich. Private Arbeitgeber trifft diese Einladungspflicht nicht in gleicher Weise.",
    "id": 312
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein 16-jähriger Jugendlicher soll am 1. September seine Ausbildung beginnen. Welche Bescheinigung muss dem Betrieb vor Beginn vorliegen?",
    "options": {
      "A": "Ein polizeiliches Führungszeugnis, das nicht älter als drei Monate sein darf",
      "B": "Eine ärztliche Bescheinigung über die Erstuntersuchung, die nicht länger als 14 Monate zurückliegt",
      "C": "Eine Unbedenklichkeitsbescheinigung der Berufsschule über die Eignung für den Beruf",
      "D": "Eine Bescheinigung der Schule über die erfolgreiche Teilnahme am Berufsorientierungstag im Vorjahr"
    },
    "answer": "B",
    "explanation": "Nach dem JArbSchG dürfen Jugendliche nur beschäftigt werden, wenn sie innerhalb der letzten vierzehn Monate ärztlich untersucht wurden. Der Betrieb muss die Bescheinigung vor Ausbildungsbeginn vorliegen haben.",
    "id": 313
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein 15-jähriger Bewerber hat die Vollzeitschulpflicht gerade erfüllt und will eine Ausbildung beginnen. Darf der Betrieb ihn ausbilden?",
    "options": {
      "A": "Ja, aber erst nach schriftlicher Genehmigung durch die zuständige Industrie- und Handelskammer im Bezirk.",
      "B": "Ja, aber erst nach Zustimmung des Jugendamts und der aufnehmenden Berufsschule",
      "C": "Nein, Auszubildende müssen bei Ausbildungsbeginn mindestens 16 Jahre alt sein",
      "D": "Ja, nach Erfüllung der Vollzeitschulpflicht ist die Beschäftigung Jugendlicher ab 15 Jahren zulässig."
    },
    "answer": "D",
    "explanation": "Das JArbSchG verbietet die Beschäftigung von Kindern, erlaubt aber Jugendlichen ab 15 Jahren die Ausbildung, wenn die Vollzeitschulpflicht erfüllt ist. Eine Genehmigung der Kammer ist dafür nicht erforderlich.",
    "id": 314
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Wie lange dürfen Unterlagen abgelehnter Bewerber üblicherweise aufbewahrt werden, bevor sie datenschutzrechtlich zu löschen oder zurückzugeben sind?",
    "options": {
      "A": "Etwa zwei Jahre, wegen möglicher Ansprüche aus dem Arbeitszeitgesetz, danach Löschung",
      "B": "Etwa sechs Monate, wegen möglicher Ansprüche nach dem AGG, danach Löschung",
      "C": "Genau fünf Jahre, weil das Handelsgesetzbuch diese Frist für Bewerbungen vorschreibt",
      "D": "Etwa drei Jahre, weil die regelmäßige Verjährungsfrist für Ansprüche so lange läuft"
    },
    "answer": "B",
    "explanation": "Wegen der kurzen AGG-Fristen und einer möglichen Klage wird eine Aufbewahrung von etwa sechs Monaten als vertretbar angesehen. Danach sind die Daten ohne Einwilligung der Person zu löschen.",
    "id": 315
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Welche Aussage zur Einstiegsqualifizierung (EQ) trifft zu?",
    "options": {
      "A": "Sie ist eine Probezeit von vier Monaten, die im Ausbildungsvertrag festgelegt wird und verlängert werden kann, wenn beide zustimmen.",
      "B": "Sie ist ein betriebliches Langzeitpraktikum von vier bis zwölf Monaten und kann auf die Ausbildung angerechnet werden.",
      "C": "Sie ist eine unbezahlte Hospitation von zwei Wochen, die nicht auf die Ausbildung angerechnet wird",
      "D": "Sie ersetzt die Berufsschule im ersten Jahr und endet mit einer Prüfung vor der Kammer des Landes"
    },
    "answer": "B",
    "explanation": "Die Einstiegsqualifizierung bereitet junge Menschen mit eingeschränkten Vermittlungsaussichten auf eine Ausbildung vor. Sie dauert vier bis zwölf Monate, und die Zeit kann auf die Ausbildung angerechnet werden.",
    "id": 316
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Unternehmen will Vielfalt im Team als Stärke nutzen. Was versteht man unter Diversity Management?",
    "options": {
      "A": "Das Verfahren, nach dem die Beschäftigten gleich bezahlt und in gleichen Schichten eingesetzt werden",
      "B": "Die Strategie, Beschäftigte nach Alter und Herkunft in getrennten Teams einzusetzen, um Reibung zu vermeiden",
      "C": "Die gesetzliche Pflicht, Quoten für jede Bevölkerungsgruppe im Ausbildungsplan zu erfüllen",
      "D": "Den bewussten, wertschätzenden Umgang mit Unterschieden wie Alter, Herkunft und Geschlecht als betriebliche Ressource"
    },
    "answer": "D",
    "explanation": "Diversity Management sieht Unterschiede zwischen Menschen nicht als Problem, sondern als Chance für Ideen und Kundennähe. Quoten oder Gleichmacherei sind damit nicht gemeint.",
    "id": 317
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Auszubildender mit einer anerkannten Lese-Rechtschreib-Störung schreibt die Abschlussprüfung. Welche Regelung gilt nach dem BBiG für Prüflinge mit Behinderung?",
    "options": {
      "A": "Er muss die Prüfung unter denselben Bedingungen wie die übrigen Prüflinge ohne jede Hilfe oder Zusatzzeit ablegen.",
      "B": "Er wird von der schriftlichen Prüfung befreit und stattdessen im Betrieb mündlich geprüft.",
      "C": "Die Prüfungsbedingungen werden angepasst, etwa durch mehr Zeit, die Anforderungen bleiben aber gleich.",
      "D": "Die Prüfungsanforderungen werden deutlich gesenkt, damit er die Note ausreichend erreichen kann."
    },
    "answer": "C",
    "explanation": "Der Nachteilsausgleich passt die äußeren Bedingungen an, zum Beispiel Zeit, Hilfsmittel oder Raum. Das Prüfungsziel und die inhaltlichen Anforderungen bleiben unverändert.",
    "id": 318
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Für junge Menschen, deren Art oder Schwere der Behinderung eine anerkannte Ausbildung nicht zulässt, gibt es eine besondere Form. Wie heißt sie?",
    "options": {
      "A": "Verbundausbildung mehrerer Betriebe, die die Kammer bei Behinderung verbindlich vorschreibt",
      "B": "Einstiegsqualifizierung mit anschließender Prüfung vor der Berufsschule",
      "C": "Ausbildung in einem Fachpraktikerberuf nach Regelungen der zuständigen Stelle",
      "D": "Berufsvorbereitende Bildungsmaßnahme der Agentur für Arbeit, die zum Berufsabschluss führt"
    },
    "answer": "C",
    "explanation": "Fachpraktikerausbildungen sind vom BBiG vorgesehen und werden von den Kammern geregelt. Sie sind inhaltlich reduziert und auf die Möglichkeiten der Auszubildenden zugeschnitten.",
    "id": 319
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Eine alleinerziehende Mutter möchte eine Ausbildung machen, kann aber nicht in Vollzeit arbeiten. Welche Möglichkeit bietet das BBiG?",
    "options": {
      "A": "Eine Verkürzung der Ausbildung um ein Jahr, ohne dass die Arbeitszeit verändert wird",
      "B": "Eine Umschulung, die für Erwachsene mit Betreuungspflichten das Berufsbildungsgesetz ersetzt",
      "C": "Eine Ausbildung in Teilzeit ist gesetzlich nicht vorgesehen, Betreuungspflichten begründen keine Ausnahme",
      "D": "Eine Teilzeitberufsausbildung mit verkürzter täglicher oder wöchentlicher Ausbildungszeit"
    },
    "answer": "D",
    "explanation": "Seit der Reform kann die Ausbildung in Teilzeit durchgeführt werden, wenn Ausbildende und Auszubildende das gemeinsam beantragen. Die Gesamtdauer verlängert sich dann entsprechend, das Ausbildungsziel bleibt gleich.",
    "id": 320
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Eine Bewerberin trägt zum Vorstellungsgespräch ein Kopftuch und wird mit dieser Begründung abgelehnt. Welche Bewertung trifft zu?",
    "options": {
      "A": "Die Ablehnung wegen der Religion ist eine unmittelbare Benachteiligung nach dem AGG.",
      "B": "Die Ablehnung ist eine mittelbare Benachteiligung, weil das Kopftuch kein geschütztes Merkmal ist",
      "C": "Die Ablehnung ist zulässig, wenn andere Bewerber mit gleichen Noten vorhanden sind",
      "D": "Die Ablehnung ist zulässig, weil jeder Betrieb sein Erscheinungsbild frei bestimmen darf."
    },
    "answer": "A",
    "explanation": "Wer Bewerber wegen ihrer Religion oder ihrer religiösen Kleidung ablehnt, benachteiligt sie unmittelbar. Betriebsgröße oder Gewerkschaftsmitgliedschaft spielen dafür keine Rolle.",
    "id": 321
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Welche Frage darf der Betrieb im Vorstellungsgespräch grundsätzlich stellen?",
    "options": {
      "A": "Planen Sie in den nächsten Jahren, eine Familie zu gründen?",
      "B": "Sind Sie Mitglied in einer Gewerkschaft oder in einer politischen Partei?",
      "C": "Besitzen Sie die Fahrerlaubnis Klasse B, die Sie für Kundenfahrten benötigen werden?",
      "D": "Gehören Sie einer Religionsgemeinschaft an und besuchen Sie regelmäßig Gottesdienste?"
    },
    "answer": "C",
    "explanation": "Fragen sind zulässig, wenn der Betrieb ein berechtigtes Interesse hat, das mit der Tätigkeit zusammenhängt. Der Führerschein ist hier für die Aufgabe nötig, die übrigen Fragen betreffen geschützte Privatsphäre.",
    "id": 322
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Für eine Ausbildung zum Bäcker fragt der Betrieb nach einer Mehlstauballergie. Wie ist die Frage zu beurteilen?",
    "options": {
      "A": "Sie ist unzulässig, weil der Hausarzt solche Angaben erfragen darf, nicht der Betrieb.",
      "B": "Sie ist erst zulässig, wenn der Betriebsarzt sie vorher schriftlich für den Betrieb freigegeben hat.",
      "C": "Sie ist zulässig, weil die Gesundheit hier für die konkrete Tätigkeit unmittelbar bedeutsam ist.",
      "D": "Sie ist unzulässig, weil Fragen zur Gesundheit im Bewerbungsverfahren verboten sind."
    },
    "answer": "C",
    "explanation": "Gesundheitsfragen sind zulässig, wenn die Krankheit die Eignung für die konkrete Tätigkeit beeinträchtigt. Eine Mehlstauballergie ist im Backhandwerk ein direktes Berufshindernis.",
    "id": 323
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "In einem Assessment-Center werden Bewerber in mehreren Übungen von verschiedenen Personen beobachtet. Was ist der Hauptvorteil?",
    "options": {
      "A": "Mehrere Beobachter und mehrere Übungen verringern den Einfluss einzelner Beurteilungsfehler.",
      "B": "Die Bewerber erhalten sofort nach den Übungen verbindliche Einstellungszusagen",
      "C": "Das Verfahren ist kurz, weil alle Bewerber ein einziges Einzelgespräch führen",
      "D": "Es macht Zeugnisse und Praktika der Bewerber bei der Auswahl überflüssig"
    },
    "answer": "A",
    "explanation": "Im Assessment-Center beurteilen mehrere geschulte Beobachter das Verhalten in verschiedenen Situationen. Dadurch gleichen sich individuelle Verzerrungen eher aus als im Einzelgespräch.",
    "id": 324
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Der Ausbilder stellt im Gespräch Fragen wie \"Wie sind Sie auf diesen Beruf gekommen?\". Welche Fragetechnik nutzt er?",
    "options": {
      "A": "Suggestivfragen, die dem Bewerber die erwünschte Antwort schon nahelegen",
      "B": "Offene W-Fragen, die dem Bewerber Raum für eigene Ausführungen geben",
      "C": "Alternativfragen, die genau zwei vorgegebene Antworten zur Auswahl stellen",
      "D": "Geschlossene Fragen, die sich mit Ja oder Nein beantworten lassen"
    },
    "answer": "B",
    "explanation": "Offene Fragen beginnen meist mit einem Fragewort und regen zu ausführlichen Antworten an. So lernt der Ausbilder Motive und Ausdrucksvermögen besser kennen als mit Ja-Nein-Fragen.",
    "id": 325
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Ausbilder bevorzugt einen Bewerber, weil beide dasselbe Hobby haben. Welcher Fehler liegt vor?",
    "options": {
      "A": "Kontrastfehler, bei dem ein Bewerber im Vergleich zum Vorgänger bewertet wird",
      "B": "Recency-Effekt, bei dem die zuletzt gehörte Antwort im Gedächtnis bleibt",
      "C": "Projektionsfehler, bei dem eigene Schwächen unbewusst auf den Bewerber übertragen werden",
      "D": "Ähnlichkeitseffekt, bei dem Personen mit gleichen Merkmalen besser bewertet werden"
    },
    "answer": "D",
    "explanation": "Beim Ähnlichkeitseffekt bewerten Beurteilende Menschen besser, die ihnen ähneln. Er ist kein Zeichen von Eignung und gehört zu den typischen Fehlerquellen in Auswahlgesprächen.",
    "id": 326
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Nach zehn Gesprächen am selben Tag erinnert sich der Ausbilder vor allem an den letzten Bewerber. Wie heißt dieser Effekt?",
    "options": {
      "A": "Halo-Effekt, bei dem ein einzelnes Merkmal die Bewertung überstrahlt",
      "B": "Recency-Effekt, bei dem das Zuletzt-Gehörte besonders stark nachwirkt",
      "C": "Primacy-Effekt, bei dem der allererste Eindruck alles andere dominiert",
      "D": "Pygmalion-Effekt, bei dem Erwartungen das Verhalten der Bewerber verändern"
    },
    "answer": "B",
    "explanation": "Der Recency-Effekt beschreibt, dass zuletzt aufgenommene Informationen besser erinnert werden. Protokolle und Bewertungsbögen direkt nach jedem Gespräch wirken ihm entgegen.",
    "id": 327
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Wer schließt den Ausbildungsvertrag mit der oder dem Auszubildenden und entscheidet damit über die Einstellung?",
    "options": {
      "A": "Der Ausbildende, also die natürliche oder juristische Person als Vertragspartner",
      "B": "Die zuständige Stelle, die den Vertrag im Auftrag des Betriebs abschließt",
      "C": "Der Ausbilder, der die Inhalte der Ausbildung im Arbeitsalltag vermittelt",
      "D": "Der Betriebsrat, der den Vertrag stellvertretend für den Betrieb unterzeichnet"
    },
    "answer": "A",
    "explanation": "Vertragspartner der Auszubildenden ist der Ausbildende, etwa das Unternehmen. Der Ausbilder vermittelt die Fertigkeiten, die Kammer führt nur das Verzeichnis und prüft die Eignung.",
    "id": 328
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Für Bewerber ohne ausreichende Sprachkenntnisse oder mit sozialen Benachteiligungen gibt es Unterstützung während der Ausbildung. Wie heißt eine solche Hilfe?",
    "options": {
      "A": "Ausbildungsbegleitende Hilfen, die Nachhilfe und sozialpädagogische Begleitung bieten",
      "B": "Ausbildungsverkürzung, die Lernschwächen durch eine kürzere Ausbildungszeit ausgleicht",
      "C": "Ausbildungsverbund, in dem mehrere Betriebe Auszubildende untereinander tauschen",
      "D": "Ausbildungsordnung, die den Inhalt des Berufs verbindlich festlegt"
    },
    "answer": "A",
    "explanation": "Ausbildungsbegleitende Hilfen werden von der Agentur für Arbeit gefördert und helfen bei Sprach- und Fachproblemen sowie bei persönlichen Schwierigkeiten. Sie sollen einen Abbruch der Ausbildung verhindern.",
    "id": 329
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Welche Unterstützung kann die Agentur für Arbeit leisten, damit leistungsschwächere Jugendliche ihre Ausbildung erfolgreich durchlaufen?",
    "options": {
      "A": "Berufsvorbereitende Bildungsmaßnahme, die zeitlich an die Stelle der Ausbildung im Betrieb tritt",
      "B": "Befreiung von der Berufsschule und von der Zwischenprüfung bei Lernschwierigkeiten",
      "C": "Assistierte Ausbildung mit individueller Begleitung von Auszubildenden und Betrieben",
      "D": "Verlängerung der Probezeit auf neun Monate auf Antrag der Agentur für Arbeit"
    },
    "answer": "C",
    "explanation": "Bei der Assistierten Ausbildung begleiten Fachkräfte Jugendliche und Betriebe, bieten Nachhilfe und lösen Konflikte. Sie unterstützt die Ausbildung, ändert aber keine Rechte oder Prüfungspflichten.",
    "id": 330
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Betrieb möchte mehr junge Frauen für technische Berufe gewinnen. Welche Maßnahme passt dazu?",
    "options": {
      "A": "Teilnahme am Girls' Day, um Berufe jenseits klassischer Rollenbilder erlebbar zu machen",
      "B": "Eine Stellenanzeige, die ausdrücklich Frauen anspricht und männliche Bewerbungen ausschließt",
      "C": "Ein Auswahltest mit Aufgaben, die für Bewerberinnen erleichtert und für Bewerber erschwert sind",
      "D": "Ein Zusatztest für männliche Bewerber, um das Verhältnis der Geschlechter auszugleichen"
    },
    "answer": "A",
    "explanation": "Berufsorientierungstage wie der Girls' Day zeigen Mädchen technische Berufe und bauen Vorurteile ab. Pauschale Ausschlüsse oder Ungleichbehandlung wären selbst Benachteiligungen nach dem AGG.",
    "id": 331
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Das AGG erlaubt in bestimmten Fällen Maßnahmen, die bestehende Nachteile ausgleichen. Wie nennt man das?",
    "options": {
      "A": "Beweislastumkehr, bei der der Bewerber seine Eignung selbst beweisen muss",
      "B": "Positive Maßnahmen, die unterschiedliche Behandlung zum Abbau von Nachteilen zulassen",
      "C": "Mittelbare Benachteiligung, bei der neutrale Regeln bestimmte Gruppen stärker treffen",
      "D": "Maßregelungsverbot, das Benachteiligungen wegen einer Beschwerde über Diskriminierung untersagt"
    },
    "answer": "B",
    "explanation": "Das AGG lässt unterschiedliche Behandlung zu, wenn sie vorhandene Nachteile wegen eines geschützten Merkmals verhindern oder ausgleichen soll. Beispiele sind gezielte Förderprogramme für unterrepräsentierte Gruppen.",
    "id": 332
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Welche Auswahl durch einen Betrieb ist nach dem AGG ausnahmsweise zulässig, weil eine wesentliche und entscheidende berufliche Anforderung vorliegt?",
    "options": {
      "A": "Eine Kanzlei lehnt Bewerber mit Behinderung ab, weil das Büro in einem Altbau liegt.",
      "B": "Ein Autohaus sucht für die Ausbildung Auszubildende ohne ausländische Wurzeln.",
      "C": "Eine Bäckerei nimmt Bewerber unter 18 auf, weil sie Jugendliche schätzt.",
      "D": "Eine Schauspielschule besetzt die Rolle einer jungen Frau mit einer Bewerberin."
    },
    "answer": "D",
    "explanation": "Eine unterschiedliche Behandlung ist zulässig, wenn das Merkmal für die Tätigkeit wesentlich und entscheidend ist und der Zweck rechtmäßig bleibt. Bei der Darstellung einer bestimmten Rolle trifft das zu, die übrigen Fälle sind pauschale Benachteiligungen.",
    "id": 333
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Vor dem Vorstellungsgespräch legt der Ausbilder fest, wie wichtig Noten, Praktika und Auftreten für ihn sind. Wozu dient das?",
    "options": {
      "A": "Der Betriebsrat erhält dadurch die Auswahlentscheidung und der Ausbilder verzichtet auf sein Votum",
      "B": "Die Bewerber werden nach dem Gespräch ohne weitere Beurteilung in eine feste Rangfolge eingeordnet",
      "C": "Die Bewerber erfahren so schon vorher, welche Antworten der Ausbilder erwartet.",
      "D": "Die Kriterien werden vorab gewichtet, damit die Bewertung nachvollziehbar und vergleichbar wird."
    },
    "answer": "D",
    "explanation": "Ein festgelegtes Bewertungsraster mit gewichteten Kriterien macht Entscheidungen transparent. Es hilft außerdem, im Streitfall sachliche Gründe zu belegen.",
    "id": 334
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Gilt das Benachteiligungsverbot des AGG auch für Auszubildende?",
    "options": {
      "A": "Ja, das AGG gilt für Beschäftigte, ausdrücklich auch für Auszubildende und für Bewerber.",
      "B": "Nein, das AGG gilt für Arbeitnehmer, Auszubildende sind vom Berufsbildungsgesetz abschließend erfasst",
      "C": "Nein, das Gesetz schützt Beschäftigte mit unbefristetem Arbeitsvertrag, Auszubildende nicht.",
      "D": "Ja, für Auszubildende, aber Bewerber sind erst ab dem Vertragsschluss geschützt"
    },
    "answer": "A",
    "explanation": "Das AGG nennt Beschäftigte, ausdrücklich einschließlich der zu ihrer Berufsbildung Beschäftigten, sowie Bewerber. Der Schutz besteht damit von der Bewerbung bis zum Ende des Ausbildungsverhältnisses.",
    "id": 335
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Eine Auszubildende fühlt sich von Kollegen wegen ihrer Herkunft ständig verspottet. Welches Recht hat sie nach dem AGG?",
    "options": {
      "A": "Sie kann den Vertrag kündigen und hat keinen weiteren Anspruch gegen den Betrieb.",
      "B": "Sie muss die Beschwerde zuerst bei der Kammer einreichen, bevor sie sich im Betrieb äußern darf",
      "C": "Sie darf Beschwerde einlegen, wenn die Spötter zuvor mehrfach schriftlich abgemahnt wurden",
      "D": "Sie kann sich bei der zuständigen betrieblichen Stelle beschweren, die den Fall prüfen muss."
    },
    "answer": "D",
    "explanation": "Beschäftigte haben ein Beschwerderecht und der Arbeitgeber muss die Beschwerde prüfen und das Ergebnis mitteilen. Er ist außerdem verpflichtet, Belästigungen zu unterbinden.",
    "id": 336
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Azubi wird im Team wiederholt mit abwertenden Witzen über seine Hautfarbe konfrontiert, der Ausbilder schaut weg. Wie ist die Lage rechtlich?",
    "options": {
      "A": "Das ist erst relevant, wenn die Äußerungen schriftlich oder in sozialen Medien erfolgen",
      "B": "Das ist eine Belästigung als Benachteiligung, und der Betrieb muss geeignete Maßnahmen ergreifen.",
      "C": "Das ist Sache der Kollegen untereinander, der Betrieb muss erst bei einer Strafanzeige einschreiten",
      "D": "Das ist zulässig, solange die Witze nicht an den Azubi persönlich gerichtet sind"
    },
    "answer": "B",
    "explanation": "Unerwünschte Verhaltensweisen, die Würde verletzen und ein Umfeld der Einschüchterung schaffen, sind eine Benachteiligung. Der Arbeitgeber muss einschreiten, auch wenn kein formaler Antrag vorliegt.",
    "id": 337
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Bewerber behauptet, wegen seines Alters abgelehnt worden zu sein, und nennt Indizien. Wie ist die Beweislast nach dem AGG verteilt?",
    "options": {
      "A": "Der Bewerber muss die Benachteiligung lückenlos beweisen, auch wenn Indizien vorliegen.",
      "B": "Genügen Indizien für eine Benachteiligung, muss der Arbeitgeber beweisen, dass sie nicht vorlag.",
      "C": "Die Beweislast trägt das Gericht, das von Amts wegen ermittelt und entscheidet.",
      "D": "Die Antidiskriminierungsstelle des Bundes muss den Nachweis erbringen, dass die Auswahl fair war"
    },
    "answer": "B",
    "explanation": "Das AGG erleichtert die Beweislast: Der Bewerber muss Indizien vortragen, dann muss der Arbeitgeber belegen, dass keine Benachteiligung vorlag. Deshalb ist eine saubere Dokumentation der Auswahlgründe wichtig.",
    "id": 338
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Welchen Schulabschluss verlangt das BBiG für den Beginn einer Ausbildung?",
    "options": {
      "A": "Mindestens den Hauptschulabschluss, Bewerber ohne Abschluss dürfen im Betrieb nicht ausgebildet werden",
      "B": "Keinen bestimmten, der Betrieb entscheidet nach Eignung, soweit die Ausbildungsordnung nichts anderes vorsieht.",
      "C": "Den Realschulabschluss, wenn der Beruf in der Ausbildungsordnung als Industrieberuf geführt wird",
      "D": "Die Fachhochschulreife für alle Ausbildungsberufe im kaufmännischen Bereich nach der Ausbildungsordnung"
    },
    "answer": "B",
    "explanation": "Das BBiG knüpft den Zugang nicht an einen bestimmten Schulabschluss. Betriebe wählen frei nach Eignung, solange sie nicht diskriminieren oder Vorgaben der Ausbildungsordnung missachten.",
    "id": 339
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Eine Bewerberin schickt ein Foto mit. Der Betrieb verlangt in der Anzeige, dass jede Bewerbung ein Foto enthält. Wie ist das einzuordnen?",
    "options": {
      "A": "Das Foto ist notwendig, weil die Identität der Bewerberin sonst nicht zuverlässig geprüft werden kann.",
      "B": "Ein Pflichtfoto ist problematisch, weil Aussehen, Alter oder Herkunft sichtbar werden und das Diskriminierungsrisiko steigt.",
      "C": "Das Foto ist unbedenklich, weil Bewerbungsfotos branchenüblich sind und der Betrieb sie für das Gespräch benötigt",
      "D": "Ein Foto darf bei Berufen mit Kundenkontakt verlangt werden, weil das Auftreten dort Teil der Eignung ist"
    },
    "answer": "B",
    "explanation": "Ein Foto darf freiwillig beigefügt werden, aber nicht verlangt werden. Es macht Merkmale sichtbar, die für die Eignung keine Rolle spielen, und erhöht das Diskriminierungsrisiko.",
    "id": 340
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Für die Verarbeitung von Bewerberdaten gilt das Datenschutzrecht. Was ist erlaubt?",
    "options": {
      "A": "Daten dürfen nur verarbeitet werden, soweit sie für die Entscheidung über die Einstellung erforderlich sind.",
      "B": "Öffentliche Angaben aus sozialen Netzwerken dürfen gesammelt werden, wenn der Bewerber nicht widersprochen hat",
      "C": "Eine Verarbeitung ist erst nach dem Vertragsabschluss und nicht vorher erlaubt.",
      "D": "Die Daten dürfen an andere Betriebe der Branche weitergegeben werden, wenn der Betrieb keine Stelle frei hat"
    },
    "answer": "A",
    "explanation": "Nach dem Bundesdatenschutzgesetz ist die Verarbeitung auf das für die Einstellungsentscheidung Erforderliche beschränkt. Eine allgemeine Datensammlung oder Weitergabe an Dritte ohne Einwilligung ist unzulässig.",
    "id": 341
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Eine Ausbilderin sagt: \"Mädchen sind in der Kfz-Mechatronik eher fehl am Platz\" und nimmt deshalb keine Bewerberin an. Was liegt vor?",
    "options": {
      "A": "Eine mittelbare Benachteiligung, die erst bei mehreren Ablehnungen vorliegt",
      "B": "Eine zulässige Auswahlentscheidung, weil die Berufswahl individuell ist",
      "C": "Eine mittelbare Benachteiligung, die vom Betriebsrat beurteilt wird",
      "D": "Eine unmittelbare Benachteiligung wegen des Geschlechts nach dem AGG"
    },
    "answer": "D",
    "explanation": "Wird eine Bewerberin allein wegen ihres Geschlechts abgelehnt, liegt eine unmittelbare Benachteiligung vor. Ein pauschales Rollenbild ist kein sachlicher Grund.",
    "id": 342
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Auszubildender mit Migrationshintergrund hat Schwierigkeiten mit Fachbegriffen im Unterricht. Welche Haltung ist für den Ausbilder angemessen?",
    "options": {
      "A": "Den Azubi zunächst auf einfache Hilfstätigkeiten beschränken, bis die Sprache besser sitzt",
      "B": "Dem Azubi Nachhilfe auf eigene Kosten empfehlen und Fortschritte erst zur Zwischenprüfung prüfen",
      "C": "Sprachförderung anbieten, Fachwörter erklären und Fortschritte regelmäßig besprechen",
      "D": "Den Azubi an die Berufsschule verweisen, weil die Sprachvermittlung dort und nicht im Betrieb liegt"
    },
    "answer": "C",
    "explanation": "Sprachliche Hürden lassen sich durch Fachwortlisten, Visualisierung und gezielte Förderung abbauen. Ein Rückzug auf Hilfstätigkeiten widerspricht dem Ausbildungsziel, und eine Kündigung wäre unverhältnismäßig.",
    "id": 343
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Betrieb möchte die Schwerbehindertenvertretung bei der Auswahl beteiligen. Was ist richtig?",
    "options": {
      "A": "Die Schwerbehindertenvertretung hat bei Bewerbungen ein Vetorecht und kann die Einstellung verhindern",
      "B": "Bei Bewerbungen schwerbehinderter Menschen ist die Schwerbehindertenvertretung zu beteiligen, sofern es sie im Betrieb gibt.",
      "C": "Sie ist zu beteiligen, wenn der Betrieb mehr als hundert Beschäftigte hat, sonst gibt es sie nicht",
      "D": "Sie wird erst nach der Einstellung unterrichtet und kann dann der Beschäftigung widersprechen"
    },
    "answer": "B",
    "explanation": "Der Arbeitgeber hat die Schwerbehindertenvertretung unverzüglich zu unterrichten und anzuhören, wenn sich schwerbehinderte Menschen bewerben. Eine Alleinentscheidung steht ihr nicht zu.",
    "id": 344
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Welche Folge hat eine nachweislich diskriminierende Absage im Auswahlverfahren für den Betrieb?",
    "options": {
      "A": "Der Betrieb muss den Bewerber einstellen, sobald ein Gericht die Diskriminierung festgestellt hat.",
      "B": "Die Kammer löscht den Ausbildungsvertrag des Betriebs aus dem Verzeichnis, wenn sie vom Vorfall erfährt",
      "C": "Der Bewerber kann Entschädigung verlangen, einen Anspruch auf den Ausbildungsplatz hat er aber nicht.",
      "D": "Ansprüche aus der Absage muss der Bewerber innerhalb von zwei Wochen vor der Kammer geltend machen"
    },
    "answer": "C",
    "explanation": "Das AGG gewährt einen Anspruch auf Entschädigung und gegebenenfalls Schadensersatz, aber ausdrücklich keinen Anspruch auf Einstellung. Behördliche Sanktionen wie das Löschen des Vertrags folgen nicht automatisch.",
    "id": 345
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Welche Aufgabe hat die zuständige Stelle bei der Einstellung von Auszubildenden?",
    "options": {
      "A": "Sie trägt den Ausbildungsvertrag in das Verzeichnis ein und prüft die Eignung der Ausbildungsstätte.",
      "B": "Sie genehmigt den betrieblichen Ausbildungsplan vor Ausbildungsbeginn und gibt ihn dem Betrieb frei",
      "C": "Sie beantragt für den Betrieb die Förderung der Ausbildungsvergütung bei der Agentur für Arbeit",
      "D": "Sie wählt die Bewerber für den Betrieb aus und schlägt ihm die geeigneten Namen vor."
    },
    "answer": "A",
    "explanation": "Die Kammer überwacht die Ausbildung, prüft die Eignung und führt das Verzeichnis der Berufsausbildungsverhältnisse. Die Auswahl und der Vertragsschluss bleiben Sache des Betriebs.",
    "id": 346
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Zwei Bewerber haben ähnliche Noten, aber einer spricht schüchtern. Der Ausbilder bewertet ihn deshalb in allen Kategorien schlechter. Welcher Fehler liegt hier am ehesten vor?",
    "options": {
      "A": "Halo-Effekt, weil ein Merkmal, hier Schüchternheit, die gesamte Bewertung prägt",
      "B": "Kontrastfehler, weil der Bewerber mit einem Vorgänger statt mit dem Maßstab verglichen wird",
      "C": "Mildefehler, weil beide Bewerber insgesamt etwas zu gut bewertet werden",
      "D": "Tendenz zur Mitte, weil die Merkmale im mittleren Bereich der Skala liegen"
    },
    "answer": "A",
    "explanation": "Wird ein einzelnes Merkmal auf andere Eigenschaften übertragen, handelt es sich um einen Halo-Effekt. Schüchternheit sagt wenig über handwerkliche oder fachliche Eignung aus.",
    "id": 347
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Ein Betrieb nutzt Bewerbungsbögen mit Pflichtangaben zu Staatsangehörigkeit und Religion. Wie ist das zu beurteilen?",
    "options": {
      "A": "Solche Pflichtangaben sind unzulässig, weil sie für die Eignung nicht erforderlich sind.",
      "B": "Sie sind zulässig, wenn die Bewerber volljährig sind und der Abfrage im Bewerbungsbogen zustimmen.",
      "C": "Sie sind erlaubt, wenn der Ausbilder sie im Vorstellungsgespräch persönlich abfragt.",
      "D": "Sie sind zulässig, wenn der Betrieb sie im Bogen deutlich als freiwillig kennzeichnet."
    },
    "answer": "A",
    "explanation": "Angaben zu Religion und Staatsangehörigkeit sind für die Auswahl meist nicht erforderlich und können Diskriminierung begünstigen. Allein die Kennzeichnung als freiwillig heilt die Pflichtabfrage nicht.",
    "id": 348
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Welches Ziel hat die Charta der Vielfalt, der sich viele Unternehmen anschließen?",
    "options": {
      "A": "Sprachtests als Zugangsvoraussetzung zur Ausbildung einführen, um Verständigung im Betrieb zu sichern",
      "B": "Verbindliche Quoten für ausländische Beschäftigte in allen Betrieben festlegen",
      "C": "Eine Pflicht zur Veröffentlichung der Auswahlkriterien aller Bewerbungen gegenüber der Kammer",
      "D": "Ein Arbeitsumfeld fördern, das frei von Vorurteilen ist und alle Beschäftigten wertschätzt"
    },
    "answer": "D",
    "explanation": "Die Charta der Vielfalt ist eine freiwillige Selbstverpflichtung von Arbeitgebern, Wertschätzung und Offenheit zu fördern. Sie enthält weder Quoten noch rechtlich bindende Zulassungsregeln.",
    "id": 349
  },
  {
    "domain": "ha2_auswahl_vielfalt",
    "question": "Eine Ausbilderin möchte ein transparentes Auswahlverfahren aufbauen. Was gehört dazu?",
    "options": {
      "A": "Eine Auswahl nach dem Notendurchschnitt im Abschlusszeugnis, ohne Gespräche zu führen",
      "B": "Eine Auswahl nach dem ersten Eindruck, der nach dem Gespräch kurz zusammengefasst wird",
      "C": "Festgelegte Kriterien, Dokumentation der Gespräche und eine begründbare Entscheidung",
      "D": "Eine Auswahl durch den Ausbilder, die erst bei einer Beschwerde nachträglich begründet wird"
    },
    "answer": "C",
    "explanation": "Ein nachvollziehbares Verfahren beruht auf vorab festgelegten Kriterien und sauberer Dokumentation. So lässt sich die Entscheidung bei Rückfragen oder AGG-Vorwürfen sachlich begründen.",
    "id": 350
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Die Spedition Brandt hat mit dem Auszubildenden Jan einen Ausbildungsvertrag geschlossen. Bis wann muss Jan die Niederschrift des Vertrags ausgehändigt bekommen?",
    "options": {
      "A": "Innerhalb von drei Monaten nach dem ersten Ausbildungstag im Betrieb",
      "B": "Unverzüglich nach Vertragsschluss, spätestens vor Beginn der Ausbildung",
      "C": "Innerhalb von vier Wochen nach Ablauf der Probezeit",
      "D": "Bei der Eintragung des Vertrags in das Verzeichnis durch die zuständige Kammer"
    },
    "answer": "B",
    "explanation": "Das Berufsbildungsgesetz verlangt, dass der Ausbildende die Niederschrift unverzüglich nach Vertragsschluss, jedenfalls vor Beginn der Ausbildung, in Textform abfasst und aushändigt. Spätere Zeitpunkte sind nicht zulässig.",
    "id": 351
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Die 16-jährige Mara unterschreibt ihren Ausbildungsvertrag bei einem Zahnarzt. Wer ist bei der Vertragsabfassung außerdem zu beteiligen, weil Mara minderjährig ist?",
    "options": {
      "A": "Der Ausbilder, den der Betrieb im Ausbildungsplan benennt",
      "B": "Das Jugendamt, das dem Vertrag eines Minderjährigen zustimmen muss",
      "C": "Die zuständige Kammer, die den Vertrag mit unterschreibt",
      "D": "Der Ausbildende und die gesetzlichen Vertreter, meist die Eltern"
    },
    "answer": "D",
    "explanation": "Bei Minderjährigen schließen die gesetzlichen Vertreter den Vertrag mit und erhalten die Vertragsabfassung ausgehändigt (§ 11 Abs. 2 BBiG). Schule oder Agentur für Arbeit sind am Vertragsschluss nicht beteiligt.",
    "id": 352
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein Friseurmeister vereinbart mit einem volljährigen Auszubildenden mündlich einen Ausbildungsvertrag und vergisst die schriftliche Niederschrift. Wie ist die Lage?",
    "options": {
      "A": "Der Vertrag besteht erst, wenn Zeugen die mündliche Absprache bestätigt haben",
      "B": "Der Vertrag besteht, aber die schriftliche Niederschrift wurde pflichtwidrig versäumt",
      "C": "Der Vertrag ist von Anfang an unwirksam, die Schriftform lässt sich nicht nachholen",
      "D": "Der Vertrag besteht erst, wenn die Kammer ihn nachträglich genehmigt hat"
    },
    "answer": "B",
    "explanation": "Ein Ausbildungsvertrag kommt auch formlos zustande. Die schriftliche Niederschrift ist eine gesetzliche Pflicht des Ausbildenden, ihr Fehlen macht den Vertrag nicht unwirksam, ist aber ein Verstoß.",
    "id": 353
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welche Angabe muss die Niederschrift des Ausbildungsvertrags nicht enthalten?",
    "options": {
      "A": "Die Namen der Berufsschullehrer der Auszubildenden",
      "B": "Beginn und Dauer der Berufsausbildung im Betrieb",
      "C": "Dauer der Probezeit sowie Zahlung und Höhe der Vergütung",
      "D": "Dauer der regelmäßigen täglichen Arbeitszeit der Auszubildenden"
    },
    "answer": "A",
    "explanation": "Zu den Mindestangaben zählen Ausbildungsziel und Gliederung, Beginn und Dauer, Ausbildungsstätte, Arbeitszeit, Probezeit, Vergütung, Urlaub und Kündigungsvoraussetzungen. Die Namen von Lehrkräften gehören nicht dazu.",
    "id": 354
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Im Ausbildungsvertrag der Schreinerei Voss steht: \"Bei vorzeitigem Verlassen der Ausbildung zahlt der Auszubildende eine Vertragsstrafe von 1.500 Euro.\" Wie ist diese Klausel zu bewerten?",
    "options": {
      "A": "Sie wird mit Ablauf der Probezeit wirksam und gilt ab dann in voller Höhe",
      "B": "Sie ist wirksam, wenn der Betrag angemessen gewählt und begründet wurde",
      "C": "Sie ist wirksam, wenn die Eltern des Auszubildenden ihr zugestimmt haben",
      "D": "Sie ist nichtig, weil Vertragsstrafen im Ausbildungsvertrag unzulässig sind"
    },
    "answer": "D",
    "explanation": "Vereinbarungen über Vertragsstrafen sind nach dem Berufsbildungsgesetz nichtig, ebenso Pauschalierungen von Schadensersatz und Ausschlüsse von Ansprüchen. Auf Betrag oder Zustimmung der Eltern kommt es nicht an.",
    "id": 355
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Eine Auszubildende soll im Vertrag zusichern, nach der Ausbildung fünf Jahre nicht bei einem Konkurrenten zu arbeiten. Was gilt?",
    "options": {
      "A": "Solche Beschränkungen sind nichtig, außer bei einer Abrede über Weiterarbeit am Ende",
      "B": "Sie sind wirksam, wenn der Ausbildende dafür eine Karenzentschädigung zahlt",
      "C": "Sie sind wirksam, sobald die Kammer sie in das Verzeichnis einträgt und bestätigt",
      "D": "Sie sind wirksam, wenn sie höchstens fünf Jahre dauern und schriftlich vereinbart werden"
    },
    "answer": "A",
    "explanation": "Vereinbarungen, die die Berufsausübung nach der Ausbildung beschränken, sind nichtig. Eine Ausnahme besteht nur für eine Abrede, die in den letzten sechs Monaten über ein Weiterarbeitsverhältnis getroffen wird.",
    "id": 356
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Wer stellt beim Abschluss eines Ausbildungsverhältnisses den Antrag auf Eintragung in das Verzeichnis der Berufsausbildungsverhältnisse?",
    "options": {
      "A": "Der Auszubildende selbst, spätestens zum Ende der Probezeit bei der Kammer",
      "B": "Der Ausbilder, der die Eintragung bei der Kammer für den Betrieb beantragt",
      "C": "Der Ausbildende, unverzüglich nach Vertragsschluss, bei der Kammer",
      "D": "Die Agentur für Arbeit nach der Meldung der Ausbildungsstelle durch den Betrieb"
    },
    "answer": "C",
    "explanation": "Der Ausbildende beantragt die Eintragung des Vertrags bei der zuständigen Stelle und fügt die Vertragsausfertigung bei. Die Eintragung ist Voraussetzung dafür, dass der Auszubildende später zur Prüfung zugelassen wird.",
    "id": 357
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Der Betrieb Kaltenbach zahlt im ersten Ausbildungsjahr 800 Euro, im zweiten und dritten Jahr ebenfalls 800 Euro. Was sagt das Berufsbildungsgesetz dazu?",
    "options": {
      "A": "Sie steigt, sobald der Auszubildende die Zwischenprüfung bestanden hat",
      "B": "Sie muss angemessen sein und mit fortschreitender Ausbildung jährlich ansteigen",
      "C": "Sie wird bei Vertragsbeginn festgelegt und bleibt bis zum Ende unverändert",
      "D": "Sie darf über die drei Jahre gleich bleiben, wenn der Betrieb klein ist"
    },
    "answer": "B",
    "explanation": "Die Vergütung muss nach dem Lebensalter angemessen sein und mit fortschreitender Berufsausbildung, mindestens jährlich, ansteigen. Eine gleichbleibende Vergütung für alle Jahre widerspricht dem.",
    "id": 358
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Eine Auszubildende ist volljährig und muss ausnahmsweise zwei Stunden länger arbeiten als vertraglich vereinbart. Wie ist die Mehrarbeit zu behandeln?",
    "options": {
      "A": "Sie ist mit der Ausbildungsvergütung abgegolten, wenn der Vertrag nichts anderes regelt",
      "B": "Sie ist in Geld auszugleichen, ein Freizeitausgleich ist dafür nicht vorgesehen",
      "C": "Sie ist besonders zu vergüten oder durch entsprechende Freizeit auszugleichen",
      "D": "Sie ist nicht zulässig, weil Auszubildende über die vertragliche Zeit hinaus nicht arbeiten dürfen"
    },
    "answer": "C",
    "explanation": "Ausbildungsbezogene Mehrarbeit muss besonders vergütet oder durch Freizeit ausgeglichen werden. Sie ist bei Volljährigen in den Grenzen des Arbeitszeitgesetzes möglich.",
    "id": 359
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein tarifungebundener Betrieb zahlt im ersten Ausbildungsjahr weniger als die gesetzliche Mindestausbildungsvergütung, weil er ein Familienbetrieb ist. Ist das zulässig?",
    "options": {
      "A": "Ja, solange die Kammer keine Beschwerde erhält und den Vertrag eingetragen hat",
      "B": "Ja, wenn der Auszubildende der niedrigeren Vergütung schriftlich zustimmt und es versteht",
      "C": "Nein, die Mindestausbildungsvergütung ist eine Untergrenze, auch für kleine Betriebe",
      "D": "Ja, Kleinbetriebe und Familienbetriebe sind von der Mindestausbildungsvergütung ausgenommen"
    },
    "answer": "C",
    "explanation": "Das Gesetz legt eine Mindestausbildungsvergütung fest, die nur durch Tarifvertrag unterschritten werden darf, wenn beide Seiten tarifgebunden sind. Betriebsgröße oder Zustimmung des Auszubildenden ändern daran nichts.",
    "id": 360
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Wer trägt die Kosten für Werkzeug und Arbeitsmaterial, das ein Auszubildender für die Ausbildung im Betrieb benötigt?",
    "options": {
      "A": "Der Auszubildende trägt die Kosten, wenn er das Werkzeug auch privat benutzt",
      "B": "Der Auszubildende kauft sie selbst und lässt sie sich später erstatten",
      "C": "Der Ausbildende stellt die Ausbildungsmittel kostenlos zur Verfügung",
      "D": "Der Betrieb und der Auszubildende teilen sich die Kosten je zur Hälfte"
    },
    "answer": "C",
    "explanation": "Zu den Pflichten des Ausbildenden gehört, alle Ausbildungsmittel kostenlos bereitzustellen, die für die Ausbildung und die Prüfungen im Betrieb erforderlich sind.",
    "id": 361
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welche Pflicht trifft den Auszubildenden nach dem Berufsbildungsgesetz?",
    "options": {
      "A": "Er muss die Kosten der Berufsschule und der Prüfungen aus eigener Tasche zahlen",
      "B": "Er muss die Weisungen des Ausbilders prüfen und bei Zweifeln schriftlich widersprechen",
      "C": "Er muss die Handlungsfähigkeit erwerben und den Ausbildungsnachweis führen",
      "D": "Er muss sich verpflichten, nach der Ausbildung im Betrieb zu bleiben und zu arbeiten"
    },
    "answer": "C",
    "explanation": "Der Auszubildende muss lernen, den Weisungen folgen, Berichtsheft führen, die Betriebsordnung beachten und Stillschweigen über Betriebsgeheimnisse wahren. Zur Übernahme bindet ihn das Gesetz nicht.",
    "id": 362
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein Betrieb lässt die Auszubildende Chiara wochenlang ausschließlich Kisten schleppen. Wie ist das zu beurteilen?",
    "options": {
      "A": "Das ist zulässig, wenn die Aufgaben nach Ablauf der Probezeit übertragen wurden",
      "B": "Das ist zulässig, weil körperliche Arbeit zu jeder Ausbildung gehört",
      "C": "Das ist unzulässig, weil die Tätigkeit nicht dem Ausbildungszweck dient",
      "D": "Das ist zulässig, wenn die Auszubildende ihre Vergütung in voller Höhe erhält"
    },
    "answer": "C",
    "explanation": "Dem Auszubildenden dürfen nur Aufgaben übertragen werden, die dem Ausbildungszweck dienen und seinen körperlichen Kräften angemessen sind. Reines Kistenschleppen erfüllt das nicht.",
    "id": 363
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Der Auszubildende Paul wird am 20. März 2026 sechzehn Jahre alt. Wie viele Werktage Mindesturlaub stehen ihm für das Jahr 2026 nach dem Jugendarbeitsschutzgesetz zu?",
    "options": {
      "A": "30 Werktage, denn zu Jahresbeginn war er erst 15 Jahre alt",
      "B": "24 Werktage, wie bei allen anderen Beschäftigten im Betrieb",
      "C": "25 Werktage, weil er noch nicht volljährig ist und zur Schule geht",
      "D": "27 Werktage, weil er im Laufe des Jahres 16 Jahre alt wird"
    },
    "answer": "A",
    "explanation": "Maßgeblich ist das Alter zu Beginn des Kalenderjahres. Paul ist am 1. Januar 2026 noch 15, also unter 16, und hat daher mindestens 30 Werktage Urlaub. Mit 16 Jahren am Jahresbeginn wären es 27, mit 17 Jahren 25 Werktage.",
    "id": 364
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Wer gilt im Sinne des Jugendarbeitsschutzgesetzes als Jugendlicher?",
    "options": {
      "A": "Wer 15, aber noch nicht 18 Jahre alt ist",
      "B": "Wer 16, aber noch nicht 21 Jahre alt ist",
      "C": "Wer 15, aber noch nicht 19 Jahre alt ist",
      "D": "Wer 14, aber noch nicht 16 Jahre alt ist"
    },
    "answer": "A",
    "explanation": "Das Gesetz unterscheidet Kinder unter 15 Jahren und Jugendliche ab 15 bis unter 18 Jahren. Für Jugendliche gelten besondere Grenzen bei Arbeitszeit, Pausen, Urlaub und Gefahren.",
    "id": 365
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Die 17-jährige Auszubildende Lisa arbeitet in einer Apotheke. Wie viele Stunden darf sie nach der Grundregel höchstens täglich und wöchentlich beschäftigt werden?",
    "options": {
      "A": "8 Stunden täglich und 40 Stunden wöchentlich",
      "B": "10 Stunden täglich und 40 Stunden wöchentlich",
      "C": "8 Stunden täglich und 48 Stunden wöchentlich",
      "D": "9 Stunden täglich und 45 Stunden wöchentlich"
    },
    "answer": "A",
    "explanation": "Jugendliche dürfen grundsätzlich nicht mehr als acht Stunden täglich und 40 Stunden wöchentlich arbeiten. Höhere Grenzen des Arbeitszeitgesetzes gelten für sie nicht.",
    "id": 366
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Wann darf die tägliche Arbeitszeit eines Jugendlichen auf 8,5 Stunden steigen?",
    "options": {
      "A": "Wenn der Jugendliche in der Woche zuvor weniger als 40 Stunden gearbeitet hat",
      "B": "Wenn die Aufsichtsbehörde dies für eine einzelne Woche genehmigt hat",
      "C": "Wenn an anderen Werktagen kürzer gearbeitet wird und so ausgeglichen wird",
      "D": "Wenn der Jugendliche schriftlich zustimmt und der Betriebsrat informiert ist"
    },
    "answer": "C",
    "explanation": "Verkürzt der Betrieb die Arbeitszeit an einzelnen Tagen, etwa vor einem Brückentag, darf er an den übrigen Tagen bis zu 8,5 Stunden einsetzen, solange die Wochengrenze von 40 Stunden bleibt.",
    "id": 367
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein 16-jähriger Auszubildender arbeitet täglich 7 Stunden ohne Unterbrechung. Wie lang muss die Ruhepause insgesamt mindestens sein?",
    "options": {
      "A": "30 Minuten",
      "B": "60 Minuten",
      "C": "15 Minuten",
      "D": "45 Minuten"
    },
    "answer": "B",
    "explanation": "Bei mehr als sechs Stunden Arbeit stehen Jugendlichen mindestens 60 Minuten Pause zu, bei mehr als 4,5 bis zu sechs Stunden 30 Minuten. Eine Pause muss mindestens 15 Minuten dauern.",
    "id": 368
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein 17-jähriger Auszubildender arbeitet fünf Stunden am Stück in einer Werkstatt. Welche Pause steht ihm nach dem Jugendarbeitsschutzgesetz zu?",
    "options": {
      "A": "Mindestens 30 Minuten, aufteilbar in Abschnitte von mindestens je 15 Minuten",
      "B": "Mindestens 45 Minuten, die als zusammenhängende Pause gewährt werden müssen",
      "C": "Mindestens 15 Minuten, wobei eine Aufteilung oder Verlängerung nicht möglich ist",
      "D": "Keine Pause, weil fünf Stunden unter der gesetzlichen Grenze von sechs Stunden liegen"
    },
    "answer": "A",
    "explanation": "Bei mehr als 4,5 bis zu 6 Stunden Arbeit gilt für Jugendliche eine Pause von insgesamt 30 Minuten. Sie darf in mehrere Abschnitte von je mindestens 15 Minuten geteilt werden.",
    "id": 369
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Wie lang muss die Ruhezeit zwischen zwei Arbeitstagen eines Jugendlichen mindestens sein?",
    "options": {
      "A": "Mindestens 14 Stunden mit Ausnahme der Gastronomie",
      "B": "Mindestens 10 Stunden mit einer erlaubten Unterbrechung",
      "C": "Mindestens 11 Stunden wie bei Erwachsenen",
      "D": "Mindestens 12 Stunden ununterbrochen"
    },
    "answer": "D",
    "explanation": "Nach Beendigung der täglichen Arbeitszeit müssen Jugendliche mindestens zwölf Stunden ununterbrochen frei haben. Die elf Stunden gelten für Erwachsene.",
    "id": 370
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Für Jugendliche gilt grundsätzlich die Fünf-Tage-Woche. Welche Aussage zur Samstags- und Sonntagsarbeit trifft zu?",
    "options": {
      "A": "Wenn der Jugendliche mindestens 16 Jahre alt ist und dies im Vertrag vereinbart wurde",
      "B": "In Betrieben mit Tarifvertrag, wenn dafür ein Überstundenzuschlag gezahlt wird",
      "C": "Nur in bestimmten Branchen wie Krankenhaus oder Gastronomie, mit Ausgleichstagen",
      "D": "In Betrieben, wenn der Jugendliche ausdrücklich einwilligt und dies schriftlich bestätigt"
    },
    "answer": "C",
    "explanation": "Das Gesetz sieht die Fünf-Tage-Woche vor. Ausnahmen gibt es etwa in Krankenanstalten, Gaststätten, Bäckereien und Landwirtschaft, dort mit Ausgleichsfreizeiten. Zustimmung oder Zuschläge ersetzen die Erlaubnis nicht.",
    "id": 371
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Bis wann darf ein 17-jähriger Auszubildender in einer Gaststätte nach dem Jugendarbeitsschutzgesetz höchstens beschäftigt werden?",
    "options": {
      "A": "Bis 22 Uhr, weil für über 16-Jährige dort eine Ausnahme gilt",
      "B": "Bis 23 Uhr, weil Gaststätten eine eigene Regelung der Arbeitszeit haben",
      "C": "Bis 20 Uhr, weil dort die allgemeine Nachtruhe für Jugendliche beginnt",
      "D": "Bis 24 Uhr, wenn der Betriebsrat es vorher genehmigt hat"
    },
    "answer": "A",
    "explanation": "Die Nachtruhe für Jugendliche beträgt 20 bis 6 Uhr. In Gaststätten und im Schaustellergewerbe dürfen über 16-Jährige bis 22 Uhr beschäftigt werden, in mehrschichtigen Betrieben bis 23 Uhr.",
    "id": 372
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein 16-jähriger Bäckerlehrling möchte morgens um 5 Uhr mit der Arbeit beginnen. Ist das erlaubt?",
    "options": {
      "A": "Nein, erst ab dem 18. Geburtstag ist das in Bäckereien erlaubt",
      "B": "Ja, in Bäckereien dürfen über 16-Jährige ab 5 Uhr arbeiten",
      "C": "Nein, die Nachtruhe gilt in allen Betrieben bis 6 Uhr für Jugendliche",
      "D": "Ja, wenn die Aufsichtsbehörde den frühen Beginn vorher genehmigt hat"
    },
    "answer": "B",
    "explanation": "Die Nachtruhe endet grundsätzlich um 6 Uhr. In Bäckereien und Konditoreien dürfen Jugendliche über 16 ab 5 Uhr beschäftigt werden. Die Zustimmung der Eltern hebt das Verbot sonst nicht auf.",
    "id": 373
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Die 17-jährige Auszubildende Nora arbeitet zum ersten Mal in einem Betrieb. Was muss vor Beginn der Beschäftigung vorliegen?",
    "options": {
      "A": "Eine schriftliche Erlaubnis des Jugendamts, nicht älter als sechs Monate",
      "B": "Eine Zustimmung der Kammer zur Beschäftigung, nicht älter als sechs Monate",
      "C": "Ein polizeiliches Führungszeugnis, das nicht älter als zwölf Monate ist",
      "D": "Die ärztliche Erstuntersuchungsbescheinigung, nicht älter als 14 Monate"
    },
    "answer": "D",
    "explanation": "Jugendliche dürfen erst beschäftigt werden, wenn sie innerhalb der letzten 14 Monate ärztlich untersucht wurden und der Ausbildende die Bescheinigung vorliegen hat.",
    "id": 374
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Der Auszubildende Tom hat seit zehn Monaten im Betrieb gearbeitet und die erste Untersuchung vor Beginn bestanden. Was folgt als Nächstes?",
    "options": {
      "A": "Eine Untersuchung durch den Betriebsarzt, sobald die Probezeit beendet ist",
      "B": "Eine weitere Untersuchung nach zwei Jahren Beschäftigung im Betrieb",
      "C": "Eine weitere Untersuchung erst zum Ende der Ausbildung vor der Abschlussprüfung",
      "D": "Die erste Nachuntersuchung, spätestens ein Jahr nach Aufnahme der Arbeit"
    },
    "answer": "D",
    "explanation": "Ein Jahr nach der Aufnahme der Beschäftigung ist eine Nachuntersuchung vorgesehen. Der Ausbildende soll den Jugendlichen rechtzeitig darauf hinweisen. Fehlt die Bescheinigung, darf er nicht weiter beschäftigt werden.",
    "id": 375
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Der Berufsschulunterricht der 17-jährigen Mia beginnt um 8 Uhr. Darf sie vorher im Betrieb arbeiten?",
    "options": {
      "A": "Ja, wenn die Arbeit spätestens um 6 Uhr endet und die Fahrtzeit angerechnet wird",
      "B": "Ja, wenn der Unterricht in der Berufsschule nicht länger als vier Stunden dauert",
      "C": "Nein, vor einem Unterricht, der vor 9 Uhr beginnt, ist Arbeit verboten",
      "D": "Ja, bis zu zwei Stunden vor dem Unterricht, wenn der Betrieb es wünscht"
    },
    "answer": "C",
    "explanation": "Vor einem vor 9 Uhr beginnenden Berufsschulunterricht gilt ein Beschäftigungsverbot für Jugendliche. Es dient dazu, dass sie ausgeruht in die Schule kommen.",
    "id": 376
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Der 16-jährige Auszubildende Eli hat am Dienstag Berufsschule mit 6 Unterrichtsstunden zu je 45 Minuten. Wie ist der Tag zu behandeln?",
    "options": {
      "A": "Er wird mit der tatsächlichen Unterrichtszeit von 4,5 Stunden angerechnet",
      "B": "Er ist freizustellen, der Schultag wird mit 8 Stunden angerechnet",
      "C": "Er wird mit 6 Stunden angerechnet, weil jede Unterrichtsstunde zählt",
      "D": "Er arbeitet nach der Schule bis zu zwei Stunden im Betrieb weiter"
    },
    "answer": "B",
    "explanation": "Ein Berufsschultag mit mehr als fünf Unterrichtsstunden ist einmal pro Woche freizustellen und wird mit acht Stunden auf die Arbeitszeit angerechnet. Eine Nachbeschäftigung am gleichen Tag ist unzulässig.",
    "id": 377
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Die Auszubildende Hanna (17) hat Blockunterricht an fünf Tagen mit insgesamt 28 Unterrichtsstunden. Wie viele Stunden werden auf ihre Arbeitszeit angerechnet?",
    "options": {
      "A": "40 Stunden, die Woche gilt als volle Arbeitswoche",
      "B": "24 Stunden, abzüglich der Pausen",
      "C": "28 Stunden, genau wie viele Stunden unterrichtet wurden",
      "D": "32 Stunden, der Berufsschultage mal acht"
    },
    "answer": "A",
    "explanation": "Bei Blockunterricht von mindestens 25 Unterrichtsstunden an mindestens fünf Tagen in der Woche ist der Jugendliche für die ganze Woche freizustellen, angerechnet werden 40 Stunden.",
    "id": 378
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Wann ist ein Auszubildender für Prüfungen freizustellen?",
    "options": {
      "A": "Für den Prüfungstag selbst, nicht aber für den Tag davor oder danach",
      "B": "Für die mündliche Prüfung, nicht für die schriftliche Prüfung im Betrieb",
      "C": "Für die Prüfung und den Arbeitstag vor der schriftlichen Abschlussprüfung",
      "D": "Für die ganze Woche vor der Prüfung, wenn der Auszubildende dies beantragt"
    },
    "answer": "C",
    "explanation": "Das Berufsbildungsgesetz und das Jugendarbeitsschutzgesetz sehen Freistellung für Prüfungen vor, ebenso für den Arbeitstag unmittelbar vor der schriftlichen Abschlussprüfung.",
    "id": 379
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein Betrieb verlangt von einem 17-jährigen Auszubildenden Akkordarbeit mit Stücklohn. Was gilt?",
    "options": {
      "A": "Das ist erlaubt, wenn der Lohn deutlich höher als im Tarifvertrag liegt",
      "B": "Das ist für Jugendliche in der Regel verboten, weil Akkord tempoabhängig ist",
      "C": "Das ist erlaubt, wenn die Eltern es zuvor schriftlich genehmigt haben",
      "D": "Das ist erlaubt ab dem Beginn des zweiten Ausbildungsjahres im Betrieb"
    },
    "answer": "B",
    "explanation": "Das Jugendarbeitsschutzgesetz verbietet Akkordarbeit und tempoabhängige Arbeiten für Jugendliche in der Regel. Ausnahmen gibt es nur unter Aufsicht und wenn das Ausbildungsziel es erfordert. Höhere Bezahlung oder Zustimmung der Eltern ändern daran nichts.",
    "id": 380
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welche Aussage über gefährliche Arbeiten von Jugendlichen trifft zu?",
    "options": {
      "A": "Sie sind verboten, und selbst zur Erreichung des Ausbildungsziels sind Ausnahmen nicht vorgesehen",
      "B": "Sie sind verboten, Ausnahmen gibt es ab 16 unter Aufsicht zur Erreichung des Ausbildungsziels",
      "C": "Sie sind erlaubt, wenn der Jugendliche geeignete Schutzkleidung trägt und eingewiesen wurde",
      "D": "Sie sind erlaubt, wenn der Betrieb für den Jugendlichen eine Unfallversicherung abgeschlossen hat"
    },
    "answer": "B",
    "explanation": "Gefährliche Arbeiten sind für Jugendliche grundsätzlich verboten. Zur Erreichung des Ausbildungsziels sind Ausnahmen für über 16-Jährige unter Aufsicht und mit Schutzmaßnahmen möglich.",
    "id": 381
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein Ausbilder gibt dem 17-jährigen Auszubildenden bei einem Fehler eine Ohrfeige. Welche Rechtsfolge ist am ehesten zutreffend?",
    "options": {
      "A": "Sie ist verboten, kann strafbar sein und die Eignung des Ausbilders gefährden",
      "B": "Sie ist zulässig, wenn der Fehler durch grobes Fehlverhalten verursacht wurde",
      "C": "Sie ist zulässig, wenn der Ausbildende sie vorher ausdrücklich erlaubt hat",
      "D": "Sie ist ein Verstoß gegen die Betriebsordnung und führt zu einer arbeitsrechtlichen Abmahnung"
    },
    "answer": "A",
    "explanation": "Das Jugendarbeitsschutzgesetz verbietet die körperliche Züchtigung ausdrücklich. Sie kann strafbar sein und die persönliche Eignung des Ausbilders infrage stellen.",
    "id": 382
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welche Pflicht hat ein Betrieb, der regelmäßig mindestens einen Jugendlichen beschäftigt, zum Jugendarbeitsschutzgesetz?",
    "options": {
      "A": "Er muss einen eigenen Jugendarbeitsschutzbeauftragten schriftlich ernennen",
      "B": "Er muss der Aufsichtsbehörde jährlich die Arbeitszeiten der Jugendlichen melden",
      "C": "Er muss die Jugendlichen vor Beschäftigungsbeginn bei der Berufsgenossenschaft melden",
      "D": "Er muss das Gesetz und die Anschrift der Aufsichtsbehörde im Betrieb aushängen"
    },
    "answer": "D",
    "explanation": "Betriebe mit regelmäßig mindestens einem Jugendlichen müssen das Gesetz und die Anschrift der zuständigen Aufsichtsbehörde aushängen oder auslegen.",
    "id": 383
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Die Auszubildende Sarah wird im 2. Ausbildungsjahr schwanger. Was gilt für ihre Kündigung durch den Betrieb nach der Probezeit?",
    "options": {
      "A": "Sie ist zulässig, wenn die Kammer der Kündigung vorher zugestimmt hat",
      "B": "Sie ist grundsätzlich unzulässig, sobald der Betrieb die Schwangerschaft kennt",
      "C": "Sie ist zulässig, wenn die Ausbildung im nächsten Jahr ohnehin endet",
      "D": "Sie ist zulässig, weil das Mutterschutzgesetz für Auszubildende nicht gilt"
    },
    "answer": "B",
    "explanation": "Das Mutterschutzgesetz gilt auch für Auszubildende und verbietet die Kündigung während Schwangerschaft und bis vier Monate nach der Entbindung, wenn der Arbeitgeber die Schwangerschaft kannte oder sie ihm innerhalb von zwei Wochen mitgeteilt wird.",
    "id": 384
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welche Folge hat es, wenn ein 17-jähriger Auszubildender zwei Stunden täglich über die gesetzliche Höchstgrenze hinaus eingesetzt wird?",
    "options": {
      "A": "Der Betrieb zahlt die Mehrstunden aus, ein Verstoß liegt dann nicht vor",
      "B": "Der Verstoß hat Folgen, sobald der Jugendliche ihm ausdrücklich widerspricht",
      "C": "Die Kammer entscheidet über ein Bußgeld und meldet den Verstoß dem Gericht",
      "D": "Der Betrieb verletzt das Gesetz und kann mit einem Bußgeld belegt werden"
    },
    "answer": "D",
    "explanation": "Verstöße gegen das Jugendarbeitsschutzgesetz sind Ordnungswidrigkeiten oder Straftaten. Die Aufsichtsbehörde kann Bußgelder verhängen. Ein Widerspruch des Jugendlichen ist dafür nicht Voraussetzung.",
    "id": 385
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Die Auszubildende Pia (17) möchte ihren Urlaub im Betriebsurlaub im Juli nehmen, die Berufsschule hat aber erst im August Ferien. Was sagt das Jugendarbeitsschutzgesetz?",
    "options": {
      "A": "Er soll in die Schulferien fallen, sonst steht für jeden Schultag ein Urlaubstag zu",
      "B": "Er soll in die Betriebsferien fallen, sonst entfällt der Anspruch auf zusätzliche Urlaubstage",
      "C": "Er liegt im Betriebsurlaub, weil der Betrieb den Zeitpunkt des Urlaubs bestimmt",
      "D": "Er verfällt, wenn er nicht in den Berufsschulferien genommen und beantragt wird"
    },
    "answer": "A",
    "explanation": "Der Urlaub Jugendlicher soll in den Berufsschulferien gegeben werden. Liegt er außerhalb, muss für jeden Berufsschultag in dieser Zeit ein zusätzlicher Urlaubstag gewährt werden.",
    "id": 386
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welcher Auslandsanteil ist nach dem Berufsbildungsgesetz höchstens zulässig, wenn Teile der Ausbildung im Ausland stattfinden?",
    "options": {
      "A": "Bis zu einem Viertel der in der Ausbildungsordnung festgelegten Dauer",
      "B": "Bis zu einem Fünftel der Berufsschulzeit, die im Ausbildungsjahr anfällt",
      "C": "Bis zur Hälfte der gesamten Ausbildungszeit des Berufs im Betrieb",
      "D": "Bis zu einem Drittel der Ausbildungsdauer mit Genehmigung der Kammer"
    },
    "answer": "A",
    "explanation": "Teile der Berufsausbildung dürfen im Ausland stattfinden, wenn das dem Ausbildungsziel dient. Die Dauer ist auf höchstens ein Viertel der in der Ausbildungsordnung festgelegten Dauer begrenzt.",
    "id": 387
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein Betrieb mit dreijähriger Ausbildung (36 Monate) will die Auszubildende für einen Auslandsaufenthalt freistellen. Wie lange darf dieser Aufenthalt höchstens dauern?",
    "options": {
      "A": "18 Monate",
      "B": "12 Monate",
      "C": "6 Monate",
      "D": "9 Monate"
    },
    "answer": "D",
    "explanation": "Ein Viertel von 36 Monaten sind 9 Monate. So lang darf der Auslandsanteil höchstens sein, wenn er dem Ausbildungsziel dient.",
    "id": 388
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welche Aussage zum Ausbildungsverhältnis während eines Auslandsaufenthalts trifft zu?",
    "options": {
      "A": "Der Vertrag ruht, und die Vergütung entfällt für den ganzen Auslandszeitraum",
      "B": "Der Ausbildungsvertrag besteht fort und die Vergütung wird weitergezahlt",
      "C": "Der Vertrag endet und wird zur Rückkehr in den Betrieb neu geschlossen",
      "D": "Der Betrieb darf die Vergütung während des Aufenthalts auf die Hälfte kürzen"
    },
    "answer": "B",
    "explanation": "Ein Auslandsaufenthalt ist Teil der Ausbildung. Das Ausbildungsverhältnis bleibt bestehen und der Ausbildende zahlt weiterhin die vereinbarte Vergütung.",
    "id": 389
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welche Aufgabe hat der Ausbildende bei einem Auslandsaufenthalt seiner Auszubildenden?",
    "options": {
      "A": "Er überträgt die Verantwortung für die Ausbildung während des Aufenthalts auf die Berufsschule",
      "B": "Er lässt den Aufenthalt vorher von der Kammer förmlich genehmigen und beurkunden",
      "C": "Er vereinbart mit dem Aufnahmebetrieb einen Plan, der die Ausbildungsziele sichert",
      "D": "Er meldet den Aufenthalt der Berufsschule, die den Aufnahmebetrieb im Ausland auswählt"
    },
    "answer": "C",
    "explanation": "Der Ausbildende bleibt verantwortlich und regelt Inhalte, Zuständigkeiten und Lernziel gemeinsam mit dem Aufnahmebetrieb. Er kann die Verantwortung weder dem Aufnahmebetrieb noch der Berufsschule überlassen.",
    "id": 390
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welches EU-Programm fördert unter anderem Auslandsaufenthalte von Auszubildenden finanziell?",
    "options": {
      "A": "Euro Plus",
      "B": "Erasmus+",
      "C": "Interreg",
      "D": "Horizont Europa"
    },
    "answer": "B",
    "explanation": "Erasmus+ unterstützt Lernmobilität in der Berufsbildung, auch Auslandsaufenthalte von Auszubildenden. Horizont Europa fördert Forschung, Interreg regionale Zusammenarbeit.",
    "id": 391
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welches Dokument hält Lernergebnisse eines Auslandsaufenthalts in der Berufsbildung europaweit verständlich fest?",
    "options": {
      "A": "Der Gesellenbrief der Handwerkskammer",
      "B": "Das Berufsschulzeugnis der Heimatschule",
      "C": "Der Europass Mobilität",
      "D": "Das Prüfungszeugnis der Industrie- und Handelskammer"
    },
    "answer": "C",
    "explanation": "Der Europass Mobilität dokumentiert Lernzeiten und Fähigkeiten im Ausland. Die anderen Dokumente beziehen sich auf Inland und Abschluss.",
    "id": 392
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein Auszubildender erkrankt vier Wochen lang an einer Grippe. Was gilt für seine Ausbildungsvergütung?",
    "options": {
      "A": "Sie wird bis zu zehn Wochen weitergezahlt, wenn er unverschuldet erkrankt",
      "B": "Sie wird bis zu sechs Wochen weitergezahlt, wenn er unverschuldet erkrankt",
      "C": "Sie entfällt ab dem ersten Krankheitstag, bis er wieder gesund ist",
      "D": "Sie wird nach zwei Wochen Krankheit auf die Hälfte der Vergütung gekürzt"
    },
    "answer": "B",
    "explanation": "Bei unverschuldeter Krankheit zahlt der Ausbildende die Vergütung bis zur Dauer von sechs Wochen weiter. Danach kann Krankengeld bezogen werden.",
    "id": 393
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein Auszubildender will wissen, ob für ihn das Arbeitsrecht gilt. Was trifft zu?",
    "options": {
      "A": "Das Arbeitsrecht gilt erst, wenn zusätzlich ein Tarifvertrag für den Beruf besteht",
      "B": "Das Arbeitsrecht ist auf Ausbildungsverhältnisse nicht anwendbar, auch nicht entsprechend",
      "C": "Das Arbeitsrecht gilt für Auszubildende erst nach dem Bestehen der Zwischenprüfung",
      "D": "Die Vorschriften des Arbeitsvertrags gelten entsprechend, soweit das Gesetz nichts anderes regelt"
    },
    "answer": "D",
    "explanation": "Der Ausbildungsvertrag ist kein Arbeitsvertrag, aber arbeitsrechtliche Regeln gelten entsprechend, soweit das Berufsbildungsgesetz nichts anderes sagt.",
    "id": 394
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Der minderjährige Auszubildende Leon unterschreibt den Ausbildungsvertrag, seine Eltern sind jedoch nicht einverstanden und haben nicht unterschrieben. Wie ist die Lage?",
    "options": {
      "A": "Er ist wirksam, sobald die Kammer ihn in das Verzeichnis eingetragen hat",
      "B": "Er ist wirksam, wenn der Betrieb Leons Unterschrift ausdrücklich anerkennt und ihn einstellt",
      "C": "Er ist wirksam, weil Jugendliche ab 16 Jahren Ausbildungsverträge selbst abschließen dürfen",
      "D": "Er ist ohne Zustimmung der gesetzlichen Vertreter nicht wirksam, bis sie genehmigen"
    },
    "answer": "D",
    "explanation": "Ein Minderjähriger braucht für den Ausbildungsvertrag die Einwilligung der gesetzlichen Vertreter. Fehlt sie, ist der Vertrag schwebend unwirksam, bis sie genehmigt wird.",
    "id": 395
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Welche Aussage über den Hinweis auf Tarifverträge in der Niederschrift ist richtig?",
    "options": {
      "A": "Ein allgemein gehaltener Hinweis auf anwendbare Tarifverträge und Betriebsvereinbarungen",
      "B": "Der Hinweis ist bei minderjährigen Auszubildenden erforderlich, bei Volljährigen freiwillig",
      "C": "Tarifverträge werden in der Niederschrift nicht erwähnt, weil sie für den Betrieb ohnehin gelten",
      "D": "Der Hinweis gibt die Paragrafen des Tarifvertrags im vollen Wortlaut wieder"
    },
    "answer": "A",
    "explanation": "Das Gesetz verlangt einen allgemeinen Hinweis auf Tarifverträge, Betriebs- und Dienstvereinbarungen, die auf das Ausbildungsverhältnis anzuwenden sind. Eine Wiedergabe jeder Vorschrift ist nicht nötig.",
    "id": 396
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Die Ausbildungsvergütung ist spätestens zu zahlen:",
    "options": {
      "A": "Am ersten Arbeitstag des Folgemonats nach Abzeichnen des Berichtshefts",
      "B": "Erst nach Vorlage des Berichtshefts am Quartalsende",
      "C": "Am 15. des Folgemonats, abzüglich der Berufsschultage",
      "D": "Am letzten Arbeitstag des Monats, für den sie zu leisten ist"
    },
    "answer": "D",
    "explanation": "Die Vergütung ist für den laufenden Monat spätestens am letzten Arbeitstag zu zahlen. Eine Kürzung für Berufsschultage ist unzulässig, denn diese sind bezahlte Ausbildungszeit.",
    "id": 397
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Der Betrieb Heller möchte den Vertrag eines Auszubildenden ändern, der Auszubildende stimmt zu. Was ist zu beachten?",
    "options": {
      "A": "Änderungen sind vor Beginn der Ausbildung und vor der Eintragung zulässig",
      "B": "Wesentliche Änderungen sind schriftlich festzuhalten und der Kammer zu melden",
      "C": "Änderungen sind formlos möglich und brauchen keine Meldung an die Kammer",
      "D": "Änderungen gelten erst nach Genehmigung durch die Berufsschule"
    },
    "answer": "B",
    "explanation": "Wesentliche Änderungen des Vertragsinhalts müssen in der Niederschrift ergänzt werden. Die zuständige Stelle trägt sie in das Verzeichnis ein.",
    "id": 398
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Ein Betrieb möchte einen minderjährigen Auszubildenden bei der Berufsschule abmelden, damit er mehr arbeiten kann. Wie ist das zu bewerten?",
    "options": {
      "A": "Das ist zulässig, wenn der Auszubildende dafür eine höhere Vergütung erhält",
      "B": "Das ist zulässig, sobald der Auszubildende das 17. Lebensjahr vollendet hat",
      "C": "Das ist zulässig, wenn der Betrieb den Unterrichtsstoff selbst im Betrieb vermittelt",
      "D": "Das ist unzulässig, weil der Ausbildende zur Freistellung verpflichtet ist"
    },
    "answer": "D",
    "explanation": "Der Ausbildende hat den Auszubildenden für den Berufsschulunterricht freizustellen, und der Besuch ist Pflicht. Eine Abmeldung ist nicht zulässig.",
    "id": 399
  },
  {
    "domain": "ha2_vertrag_recht",
    "question": "Die Auszubildende Jule besucht montags die Berufsschule. Wie ist ihre Vergütung für diese Zeit zu behandeln?",
    "options": {
      "A": "Sie wird in voller Höhe weitergezahlt, die Schulzeit zählt als Ausbildungszeit",
      "B": "Sie entfällt für den Schultag, wenn der Unterricht länger als fünf Stunden dauert",
      "C": "Sie wird gezahlt, wenn die Berufsschule die Teilnahme am Unterricht bescheinigt hat",
      "D": "Sie wird für die Schultage anteilig gekürzt, weil Jule nicht im Betrieb arbeitet"
    },
    "answer": "A",
    "explanation": "Die Zeit der Freistellung für die Berufsschule ist Ausbildungszeit und wird auf die Arbeitszeit angerechnet. Der Ausbildende zahlt die Vergütung darum ohne Kürzung weiter.",
    "id": 400
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Ausbilder sagt zu seiner Auszubildenden: \"Du bist immer so schlampig!\" Welche Überarbeitung entspricht den Feedbackregeln am besten?",
    "options": {
      "A": "\"Mir ist aufgefallen, dass heute drei Maße im Bauteilplan nicht stimmten. Wie können wir das künftig vermeiden?\"",
      "B": "\"Alle anderen Auszubildenden arbeiten sorgfältiger als du, nimm dir daran ein Beispiel für die Zukunft.\"",
      "C": "\"Wenn dir die Arbeit nicht liegt, sollte man sich ernsthaft über deinen Berufswunsch unterhalten.\"",
      "D": "\"Du musst dich einfach mehr anstrengen, sonst wirst du mit dieser Einstellung keine Prüfung bestehen.\""
    },
    "answer": "A",
    "explanation": "Gutes Feedback beschreibt konkrete, beobachtbare Sachverhalte, ist sachlich und lösungsorientiert. Verallgemeinerungen, Vergleiche mit anderen und Drohungen verletzen die Regeln.",
    "id": 401
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Aussage beschreibt eine Ich-Botschaft im Feedbackgespräch?",
    "options": {
      "A": "\"Man räumt seinen Platz nach der Arbeit auf, das gehört in diesem Betrieb zum guten Ton.\"",
      "B": "\"Du hast mal wieder alles liegen lassen und sorgst dafür, dass die Kollegen deine Arbeit übernehmen müssen.\"",
      "C": "\"Ich habe bemerkt, dass der Arbeitsplatz verschmutzt blieb, und mache mir Sorgen um die Sicherheit.\"",
      "D": "\"Der Chef sieht es nicht gern, wenn die Werkbank so aussieht, ich gebe es weiter.\""
    },
    "answer": "C",
    "explanation": "Eine Ich-Botschaft schildert die eigene Wahrnehmung und Wirkung, ohne zu beschuldigen. Verallgemeinerungen mit \"man\", Du-Vorwürfe und Verweise auf Dritte sind keine Ich-Botschaften.",
    "id": 402
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Wann sollte ein Ausbilder einem Auszubildenden Feedback zu einer misslungenen Unterweisung geben, damit es am wirksamsten ist?",
    "options": {
      "A": "Erst am Ende des Ausbildungsjahres, damit eine Gesamtbewertung möglich wird.",
      "B": "Im nächsten Quartalsgespräch, damit sich genug Beobachtungen sammeln und ein Gesamtbild entsteht.",
      "C": "Bei Fehlern direkt vor den anderen Auszubildenden, damit die Gruppe daraus lernt.",
      "D": "Möglichst zeitnah nach der Situation, solange die Erinnerung beider Seiten noch frisch ist."
    },
    "answer": "D",
    "explanation": "Feedback wirkt am besten zeitnah, weil Details noch präsent sind und das Gelernte sofort umgesetzt werden kann. Kritik vor der Gruppe verletzt dagegen das Persönlichkeitsrecht und blockiert das Lernen.",
    "id": 403
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Der Ausbilder will die Sandwich-Methode im Kritikgespräch anwenden. Welche Reihenfolge entspricht dieser Methode?",
    "options": {
      "A": "Zuerst etwas Positives, dann die Kritik, am Ende eine positive Perspektive oder Ermutigung.",
      "B": "Zuerst die Kritik, dann ein Rat des Ausbilders, am Ende eine schriftliche Ermahnung.",
      "C": "Zuerst ein Lob für andere Auszubildende, dann die Kritik, am Ende eine Zielvereinbarung für die Zukunft.",
      "D": "Zuerst ein Vergleich mit anderen, dann ein Lob, am Ende eine Zielvorgabe des Betriebs."
    },
    "answer": "A",
    "explanation": "Bei der Sandwich-Methode wird die Kritik zwischen zwei positive Rückmeldungen gelegt. Sie soll die Annahme der Kritik erleichtern, sollte aber ehrlich und nicht formelhaft eingesetzt werden.",
    "id": 404
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Eine Auszubildende verteidigt sich sofort, wenn sie Feedback bekommt. Was ist die richtige Haltung beim Annehmen von Feedback?",
    "options": {
      "A": "Sofort alle Kritikpunkte widerlegen, damit der Ausbilder ein vollständiges Bild bekommt.",
      "B": "Zuhören, nachfragen, wenn etwas unklar ist, und das Gehörte erst danach in Ruhe einordnen.",
      "C": "Jede Kritik widerspruchslos akzeptieren, selbst wenn sie sachlich nicht stimmt.",
      "D": "Das Gespräch abbrechen, wenn der Ton unfreundlich wirkt, und es später nicht mehr suchen."
    },
    "answer": "B",
    "explanation": "Wer Feedback annimmt, hört zu, fragt nach und prüft später, was sinnvoll ist. Rechtfertigung und Abbruch verhindern Lernen, bedingungsloses Akzeptieren nimmt die eigene Sicht nicht ernst.",
    "id": 405
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Ausbilder lobt seinen Auszubildenden nach einem gelungenen Arbeitsauftrag mit den Worten \"Gut gemacht!\". Wie wirkt Lob besonders nachhaltig?",
    "options": {
      "A": "Wenn es selten vorkommt und regelmäßig mit einer finanziellen Belohnung als Anerkennung verbunden wird.",
      "B": "Wenn es vor der Belegschaft ausgesprochen wird, auch wenn der Auszubildende dies nicht wünscht.",
      "C": "Wenn es allgemein gehalten bleibt, damit es für die gesamte Arbeit des Auszubildenden gilt und nicht zu eng wirkt.",
      "D": "Wenn es konkret benennt, was gelungen ist, zum Beispiel die saubere Schweißnaht und die genaue Einhaltung der Zeit."
    },
    "answer": "D",
    "explanation": "Konkretes Lob zeigt, was richtig war, und lässt sich wiederholen. Pauschales Lob ist beliebig, Geld und öffentliche Bloßstellung haben ihre eigenen Nachteile.",
    "id": 406
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Aussage zur intrinsischen Motivation trifft zu?",
    "options": {
      "A": "Sie entsteht aus dem Interesse an der Sache selbst, etwa Freude am Gelingen einer Aufgabe.",
      "B": "Sie entsteht, wenn Auszubildende in der Gruppe besser abschneiden als die anderen Teilnehmer.",
      "C": "Sie entsteht durch Druck von außen und verschwindet, sobald keine Kontrolle mehr stattfindet.",
      "D": "Sie entsteht durch Belohnungen und Strafen, die der Ausbilder für das Verhalten festlegt."
    },
    "answer": "A",
    "explanation": "Intrinsische Motivation kommt aus der Tätigkeit selbst, zum Beispiel Neugier oder Freude am Können. Extrinsisch wird dagegen durch äußere Anreize wie Lob, Geld oder Strafen angetrieben.",
    "id": 407
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Ausbilder fördert extrinsische Motivation. Welches Beispiel passt dazu?",
    "options": {
      "A": "Der Auszubildende erkundet ein neues Programm aus reiner Neugier ohne Auftrag.",
      "B": "Der Betrieb zahlt eine Prämie für einen sehr guten Abschluss der Zwischenprüfung.",
      "C": "Die Auszubildende übt abends freiwillig weiter, weil sie ihr Können verbessern möchte.",
      "D": "Der Auszubildende arbeitet an einer Aufgabe, weil er die Technik spannend findet."
    },
    "answer": "B",
    "explanation": "Extrinsisch sind Anreize von außen, zum Beispiel Prämien oder Lob. Neugier, Freude und eigener Anspruch sind Beispiele für intrinsische Motivation.",
    "id": 408
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Auszubildender hat keine festen Arbeitsplatzbedingungen und fürchtet um seinen Platz. Welche Stufe der Bedürfnispyramide nach Maslow ist hier zuerst betroffen?",
    "options": {
      "A": "Das Bedürfnis nach Wertschätzung, das in der Pyramide vor dem Bedürfnis nach Sicherheit steht.",
      "B": "Das Bedürfnis nach Selbstverwirklichung, das in der Pyramide die unterste Stufe bildet.",
      "C": "Das soziale Bedürfnis, das in der Pyramide an der obersten Stelle über den übrigen Stufen steht.",
      "D": "Das Sicherheitsbedürfnis, das nach den körperlichen Grundbedürfnissen die zweite Stufe bildet."
    },
    "answer": "D",
    "explanation": "Maslows Pyramide beginnt mit physiologischen Bedürfnissen, dann Sicherheit, soziale Bedürfnisse, Wertschätzung und Selbstverwirklichung. Unsichere Zukunft betrifft die Sicherheitsstufe.",
    "id": 409
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Nach der Selbstbestimmungstheorie von Deci und Ryan fördern drei Grundbedürfnisse die Motivation. Welche sind das?",
    "options": {
      "A": "Gehorsam, Ordnung und Kontrolle durch Vorgesetzte.",
      "B": "Gehalt, Urlaub und Aufstiegsmöglichkeiten im Betrieb.",
      "C": "Autonomie, Kompetenzerleben und soziale Eingebundenheit.",
      "D": "Sicherheit, Besitz und Ansehen in der Gesellschaft."
    },
    "answer": "C",
    "explanation": "Die Selbstbestimmungstheorie nennt Autonomie (eigene Entscheidungen), Kompetenz (Können erleben) und soziale Eingebundenheit als Grundlagen für intrinsische Motivation.",
    "id": 410
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Der Ausbilder traut einer Auszubildenden wenig zu und spricht entsprechend wenig mit ihr. Ihre Leistungen sinken. Welcher Effekt wird hier beschrieben?",
    "options": {
      "A": "Ein Halo-Effekt, bei dem ein einzelnes gutes Merkmal die übrigen Merkmale überstrahlt.",
      "B": "Ein Mildefehler, bei dem die Leistungen eines Auszubildenden insgesamt zu gut beurteilt werden.",
      "C": "Ein negativer Pygmalion-Effekt, bei dem niedrige Erwartungen die Leistung tatsächlich senken.",
      "D": "Ein Hawthorne-Effekt, bei dem Aufmerksamkeit durch Beobachtung die Leistung verbessert."
    },
    "answer": "C",
    "explanation": "Der Pygmalion-Effekt (Erwartungseffekt) beschreibt, dass Erwartungen Verhalten und Leistung beeinflussen. Hohe Erwartungen können fördern, niedrige können Leistungen mindern.",
    "id": 411
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Folge hat eine positive Fehlerkultur im Ausbildungsbetrieb?",
    "options": {
      "A": "Auszubildende verbergen Fehler, damit der Ausbilder keine negative Rückmeldung geben muss.",
      "B": "Auszubildende vermeiden Tätigkeiten, bei denen ein Fehler passieren könnte, und warten auf Anweisungen.",
      "C": "Auszubildende melden Fehler früh und lernen daraus, weil sie keine Beschämung fürchten müssen.",
      "D": "Auszubildende werden an fehlerfreien Arbeitsproben gemessen, und Fehler werden notiert."
    },
    "answer": "C",
    "explanation": "In einer guten Fehlerkultur werden Fehler als Lernchance verstanden und offen besprochen. Das erhöht Sicherheit und Qualität, während Angst zu Verbergen und Vermeidung führt.",
    "id": 412
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Betrieb möchte ein lernförderliches Ausbildungsklima schaffen. Welche Maßnahme trägt am ehesten dazu bei?",
    "options": {
      "A": "Feste Gesprächsregeln, die der Ausbilder vorgibt und die nicht verhandelt werden.",
      "B": "Regelmäßige Feedbackgespräche, wertschätzender Umgang und Raum für Fragen.",
      "C": "Vergleichstabellen der Leistungen, die im Pausenraum öffentlich aushängen.",
      "D": "Strikte Anweisungen ohne Rückfragen, damit keine Zeit mit Diskussionen verloren geht."
    },
    "answer": "B",
    "explanation": "Lernklima entsteht durch Wertschätzung, offene Kommunikation und Vertrauen. Zu strenge Kontrolle, öffentliche Vergleiche und dauernde Überforderung wirken demotivierend.",
    "id": 413
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Der Ausbilder vereinbart mit einem Auszubildenden das Ziel \"Bis Freitag drei Rechnungen fehlerfrei buchen\". Welches Kriterium der SMART-Formel trifft dieses Ziel besonders gut?",
    "options": {
      "A": "Es betont vor allem die Akzeptanz, weil der Auszubildende dem Ziel zugestimmt haben muss.",
      "B": "Es ist nicht realistisch, weil drei Rechnungen bis Freitag für Auszubildende zu viel sind.",
      "C": "Es ist nicht spezifisch, weil der Begriff fehlerfrei nicht eindeutig festgelegt ist.",
      "D": "Es ist spezifisch, messbar und terminiert, da Menge und Frist konkret genannt werden."
    },
    "answer": "D",
    "explanation": "SMART steht für spezifisch, messbar, attraktiv oder akzeptiert, realistisch und terminiert. Das Beispiel nennt Inhalt, Menge und Frist und erfüllt damit mehrere dieser Kriterien.",
    "id": 414
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Aussage zum Johari-Fenster stimmt?",
    "options": {
      "A": "Die öffentliche Person ist der Bereich, den ich selbst kenne und bewusst vor den anderen im Betrieb verberge.",
      "B": "Der blinde Fleck umfasst Verhaltensweisen, die andere an mir sehen, ich selbst aber nicht, Feedback verkleinert ihn.",
      "C": "Der blinde Fleck umfasst Dinge, die weder ich noch andere kennen, und lässt sich nicht verkleinern.",
      "D": "Der verborgene Bereich wird durch Feedback von anderen größer und ersetzt die eigene Selbstwahrnehmung."
    },
    "answer": "B",
    "explanation": "Das Johari-Fenster unterscheidet öffentliche Person, blinden Fleck, Fassade und Unbekanntes. Durch Feedback lernt man den blinden Fleck kennen, Offenheit vergrößert den öffentlichen Bereich.",
    "id": 415
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Nach Schulz von Thun hat jede Nachricht vier Seiten. Der Ausbilder sagt: \"Die Maschine läuft noch nicht.\" Welche Seite ist angesprochen, wenn der Auszubildende dies als Vorwurf hört?",
    "options": {
      "A": "Die Beziehungsseite, auf der Auszubildende heraushören, wie der Sender zu ihnen steht.",
      "B": "Die Sachseite, bei der es um die Information über den Zustand der Maschine geht.",
      "C": "Die Appellseite, auf der der Auszubildende aufgefordert wird, in den Pausen zu arbeiten.",
      "D": "Die Selbstoffenbarungsseite, bei der der Auszubildende etwas über seinen Wissensstand sagt."
    },
    "answer": "A",
    "explanation": "Die vier Seiten sind Sachinhalt, Selbstoffenbarung, Beziehung und Appell. Wenn der Empfänger einen Vorwurf hört, verarbeitet er die Nachricht auf der Beziehungsseite.",
    "id": 416
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Der Ausbilder sagt: \"Du hast schon wieder zu spät angefangen.\" Der Auszubildende erwidert: \"Du kontrollierst mich ja nur.\" Was beschreibt die Situation nach Watzlawick am besten?",
    "options": {
      "A": "Ein Fall von aktivem Zuhören, bei dem der Auszubildende die Aussage bewusst zur Klärung des Sachverhalts aufgreift.",
      "B": "Ein Konflikt auf der Beziehungsebene, da der Auszubildende die Aussage als Angriff deutet und nicht als Sachinformation.",
      "C": "Ein Sachkonflikt, weil beide über den Beginn der Arbeitszeit sprechen und der Tonfall keine Rolle spielt.",
      "D": "Ein Missverständnis, das sich durch eine schriftliche Dokumentation der Arbeitszeiten lösen lässt."
    },
    "answer": "B",
    "explanation": "Nach Watzlawick hat jede Kommunikation Inhalts- und Beziehungsaspekt, und der Beziehungsaspekt bestimmt, wie der Inhalt verstanden wird. Hier eskaliert der Streit über die Beziehung.",
    "id": 417
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche drei Grundhaltungen kennzeichnen nach Carl Rogers eine hilfreiche Gesprächsführung?",
    "options": {
      "A": "Strenge, Fachwissen und Durchsetzungsvermögen im Gespräch",
      "B": "Neutralität, sachliche Distanz und Zurückhaltung im Gespräch",
      "C": "Wertschätzung, einfühlendes Verstehen (Empathie) und Echtheit.",
      "D": "Kontrolle, regelmäßiges Lob und Belohnung für gutes Verhalten"
    },
    "answer": "C",
    "explanation": "Rogers beschreibt Wertschätzung, Empathie und Echtheit als Grundhaltungen. Sie schaffen Vertrauen, damit Gesprächspartner sich öffnen und ihre Probleme selbst lösen können.",
    "id": 418
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Reihenfolge entspricht der gewaltfreien Kommunikation nach Rosenberg?",
    "options": {
      "A": "Beobachtung, Bedürfnis, Gefühl, Bitte.",
      "B": "Bitte, Gefühl, Beobachtung, Urteil.",
      "C": "Beobachtung, Gefühl, Bedürfnis, Bitte.",
      "D": "Gefühl, Beobachtung, Bedürfnis, Forderung."
    },
    "answer": "C",
    "explanation": "Gewaltfreie Kommunikation formuliert zuerst die Beobachtung ohne Bewertung, dann das eigene Gefühl, das dahinter liegende Bedürfnis und zuletzt eine konkrete Bitte.",
    "id": 419
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Eine Auszubildende zieht sich nach einer Zurechtweisung zurück und antwortet nur noch einsilbig. Welche Reaktion des Ausbilders hilft am ehesten, das Lernklima zu verbessern?",
    "options": {
      "A": "Ein ruhiges Gespräch unter vier Augen, in dem er seine Beobachtung schildert und aktiv nachfragt.",
      "B": "Ein Schweigen, bis die Auszubildende von selbst zurückkommt und ihr Verhalten ändert.",
      "C": "Eine schriftliche Abmahnung als sofortige Konsequenz für das Verhalten, sobald der Ausbilder dies anordnet.",
      "D": "Eine weitere Zurechtweisung vor der ganzen Gruppe, damit sich die Auszubildende wieder öffnet."
    },
    "answer": "A",
    "explanation": "Zurückgezogenes Verhalten kann ein Signal sein. Ein vertrauliches Gespräch mit offenen Fragen stärkt die Beziehung. Öffentliche Kritik, Schweigen oder Abmahnung verschärfen die Lage.",
    "id": 420
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Was bedeutet aktives Zuhören im Feedbackgespräch?",
    "options": {
      "A": "Nicken und schweigen, bis das Gegenüber das Gespräch von selbst beendet und geht.",
      "B": "Das Gesagte mit eigenen Worten zusammenfassen und nachfragen, ob man es richtig verstanden hat.",
      "C": "Das Gespräch mit den eigenen Erfahrungen füllen, damit der Auszubildende daraus lernen kann.",
      "D": "Während des Gesprächs Notizen für die Beurteilung machen und selbst keine Fragen stellen."
    },
    "answer": "B",
    "explanation": "Aktives Zuhören heißt, Aufmerksamkeit zu zeigen, Gehörtes zu paraphrasieren und nachzufragen. Es klärt Missverständnisse und wirkt wertschätzend.",
    "id": 421
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Eine Auszubildende lernt besser, wenn sie selbst Entscheidungen über die Reihenfolge ihrer Aufgaben treffen darf. Welches Grundbedürfnis wird dadurch angesprochen?",
    "options": {
      "A": "Status, also die formale Position im Betrieb im Vergleich zu anderen.",
      "B": "Besitz, also die Verfügbarkeit über betriebliche Arbeitsmittel.",
      "C": "Sicherheit, also der Schutz vor jeder Veränderung im Betrieb.",
      "D": "Autonomie, also das Erleben, das eigene Handeln selbst bestimmen zu können."
    },
    "answer": "D",
    "explanation": "Autonomie bedeutet, das eigene Handeln mitgestalten zu können. Sie gehört zu den drei Grundbedürfnissen der Selbstbestimmungstheorie und stärkt intrinsische Motivation.",
    "id": 422
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Aussage über Anerkennung und Kritik im Ausbildungsalltag ist richtig?",
    "options": {
      "A": "Kritik sollte unterbleiben, weil sie die Motivation des Auszubildenden senkt und das Klima belastet.",
      "B": "Anerkennung und sachliche Kritik sollten im Verhältnis stehen, damit Auszubildende Orientierung und Wertschätzung erleben.",
      "C": "Kritik wirkt, wenn sie laut und vor Zeugen ausgesprochen wird, damit das Team den Fehler kennenlernt und daraus lernt.",
      "D": "Anerkennung ist überflüssig, weil gute Leistungen selbstverständlich sind und keine Rückmeldung brauchen."
    },
    "answer": "B",
    "explanation": "Wirksame Rückmeldung enthält sachliche Kritik und ehrliche Anerkennung. Ohne Anerkennung fehlt Orientierung, ohne Kritik bleibt Verbesserung aus.",
    "id": 423
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Der Ausbilder gibt einem Auszubildenden vor der gesamten Werkstattgruppe eine negative Rückmeldung. Wie ist das zu beurteilen?",
    "options": {
      "A": "Es entspricht den Regeln, weil die Gruppe aus den Fehlern lernen soll und Transparenz wichtig ist.",
      "B": "Es ist vorgeschrieben, sobald der Fehler Auswirkungen auf andere Auszubildende hatte.",
      "C": "Es verstößt gegen die Feedbackregeln, weil kritisches Feedback unter vier Augen gegeben werden sollte.",
      "D": "Es ist erlaubt, wenn der Ausbilder dabei Ich-Botschaften verwendet und höflich bleibt."
    },
    "answer": "C",
    "explanation": "Kritik an Einzelnen gehört in ein vertrauliches Gespräch. Öffentliche Bloßstellung verletzt die Würde, zerstört Vertrauen und blockiert das Lernen, auch bei höflicher Formulierung.",
    "id": 424
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Auszubildender sagt: \"Das schaffe ich eh nie.\" Welche Reaktion des Ausbilders stärkt seine Selbstwirksamkeit?",
    "options": {
      "A": "Er bestätigt die Einschätzung, weil Ehrlichkeit besser ist als unrealistische Hoffnung.",
      "B": "Er verweist auf die Probezeit und kündigt Konsequenzen für den Fall des Scheiterns an.",
      "C": "Er zerlegt die Aufgabe in machbare Teilschritte und weist auf frühere Erfolge des Auszubildenden hin.",
      "D": "Er übernimmt die Aufgabe selbst und lässt den Auszubildenden zusehen, damit er sich nicht länger damit belasten muss."
    },
    "answer": "C",
    "explanation": "Selbstwirksamkeit wächst durch bewältigte Teilaufgaben und die Erinnerung an eigene Erfolge. Abnehmen, Bestätigen oder Drohen verstärken das Gefühl, es nicht zu können.",
    "id": 425
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Aussage über Lerntransfer im Betrieb ist richtig?",
    "options": {
      "A": "Lerntransfer hängt von der Intelligenz der Auszubildenden ab und lässt sich kaum beeinflussen.",
      "B": "Lerntransfer gelingt durch häufiges Wiederholen derselben Aufgabe unter gleichen Bedingungen.",
      "C": "Lerntransfer entsteht von selbst, sobald ein Inhalt im Unterricht erwähnt und einmal abgefragt wurde.",
      "D": "Lerntransfer gelingt besser, wenn Gelerntes in realen Arbeitssituationen angewendet und reflektiert wird."
    },
    "answer": "D",
    "explanation": "Transfer bedeutet, Gelerntes in neuen Situationen anzuwenden. Er wird durch praxisnahe Aufgaben, Übung und gemeinsame Reflexion gefördert.",
    "id": 426
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welcher Effekt tritt auf, wenn ein Ausbilder wegen eines sehr guten Prüfungsergebnisses alle anderen Leistungen des Auszubildenden ebenfalls als hervorragend einschätzt?",
    "options": {
      "A": "Der Mildefehler, bei dem aus Rücksicht insgesamt zu gut bewertet wird.",
      "B": "Der Kontrastfehler, bei dem man Auszubildende mit dem Vorgänger vergleicht.",
      "C": "Der Halo-Effekt, bei dem ein einzelnes Merkmal das Gesamturteil überstrahlt.",
      "D": "Der Pygmalion-Effekt, bei dem ein Auszubildender der Erwartung zuwider handelt."
    },
    "answer": "C",
    "explanation": "Beim Halo-Effekt (Überstrahlungseffekt) beeinflusst ein hervorstechendes Merkmal die Beurteilung weiterer Merkmale. Er ist ein typischer Beurteilungsfehler.",
    "id": 427
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Ausbilder gestaltet die Ausbildung so, dass Auszubildende eigene Lösungswege ausprobieren dürfen. Welche Haltung kommt darin zum Ausdruck?",
    "options": {
      "A": "Die des Lernbegleiters, der Lernprozesse unterstützt und den Auszubildenden Eigenverantwortung zutraut.",
      "B": "Die des strengen Kontrolleurs, der Arbeitsschritte vorgibt und Aufgaben selbst abnimmt.",
      "C": "Die des Beobachters, der sich zurückhält und eingreift, wenn der Arbeitsschutz verletzt wird.",
      "D": "Die des Verwalters, der Fehlzeiten dokumentiert und an die zuständige Stelle weiterleitet."
    },
    "answer": "A",
    "explanation": "Moderne Ausbildung versteht den Ausbilder als Lernbegleiter, der Selbstständigkeit fördert, Rückmeldung gibt und bei Bedarf unterstützt. Das stärkt Motivation und Handlungskompetenz.",
    "id": 428
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Der Ausbilder vergleicht in der Besprechung öffentlich die Noten aller Auszubildenden. Welche Wirkung ist besonders wahrscheinlich?",
    "options": {
      "A": "Schwächere Auszubildende fühlen sich bloßgestellt, was ihre Motivation und das Lernklima beeinträchtigen kann.",
      "B": "Die Leistung steigt bei den meisten Beteiligten, weil Wettbewerb untereinander die Auszubildenden zusätzlich anspornt.",
      "C": "Die Vertraulichkeit wird gestärkt, weil die Beteiligten ihre eigene Position kennen und verstanden haben.",
      "D": "Die Auszubildenden sind gleichermaßen motiviert, weil Transparenz im Betrieb positiv wirkt."
    },
    "answer": "A",
    "explanation": "Öffentliche Vergleiche können Scham auslösen und das Lernklima belasten. Individuelle Rückmeldung am eigenen Fortschritt ist wirksamer als der Vergleich mit anderen.",
    "id": 429
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Aufgabe hat ein regelmäßiges Ausbildungsgespräch (Entwicklungsgespräch) im Betrieb?",
    "options": {
      "A": "Es dient der Kontrolle von Fehlzeiten und der Vorbereitung einer möglichen Abmahnung.",
      "B": "Es dient der Vorbereitung der Zeugnisnote und der Meldung des Leistungsstands an die Kammer.",
      "C": "Es ersetzt die Zwischenprüfung der Kammer und deren Bewertung der Leistung des Auszubildenden.",
      "D": "Es dient dazu, den Lernstand zu besprechen, Ziele zu vereinbaren und Unterstützung zu planen."
    },
    "answer": "D",
    "explanation": "Entwicklungsgespräche geben Orientierung, klären Erwartungen und planen Fördermaßnahmen. Sie ersetzen weder Prüfung noch Abmahnung.",
    "id": 430
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Auszubildender erhält täglich nur Korrekturen, nie Rückmeldung zu Gelungenem. Welche Wirkung ist zu erwarten?",
    "options": {
      "A": "Das Selbstvertrauen wächst, weil eine Korrektur als Zeichen besonderer Beachtung verstanden wird und Orientierung bietet.",
      "B": "Die Motivation steigt, weil Kritik am schnellsten zu einer Leistungssteigerung im Betrieb führt.",
      "C": "Die Motivation sinkt, weil Erfolge nicht sichtbar werden und die Rückmeldung als dauerhafte Abwertung erlebt wird.",
      "D": "Die Motivation bleibt gleich, weil Rückmeldungen für den Lernprozess eines Auszubildenden unwichtig sind."
    },
    "answer": "C",
    "explanation": "Ein Übermaß an Kritik ohne Anerkennung demotiviert. Ausgewogene Rückmeldung zeigt, was gelingt und was noch zu verbessern ist.",
    "id": 431
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Eine Auszubildende lernt zuhause nur mit Druck der Eltern. Der Ausbilder wünscht sich mehr eigene Motivation. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Die Zwischenprüfung als Pflicht darstellen und keine eigenen Ziele benennen.",
      "B": "Die Eltern regelmäßig informieren und Lernzeiten für zuhause verbindlich vorgeben.",
      "C": "Aufgaben mit Praxisbezug und erkennbarem Nutzen geben und Fortschritte sichtbar machen.",
      "D": "Strafen für schlechte Ergebnisse einführen, damit das Lernen für die Auszubildende wichtiger erscheint."
    },
    "answer": "C",
    "explanation": "Wer Sinn und Nutzen einer Aufgabe erkennt, entwickelt eher eigene Motivation. Strafen und fehlende Ziele fördern höchstens kurzfristige Anpassung.",
    "id": 432
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Wie viele Seiten hat nach dem Kommunikationsmodell von Schulz von Thun jede Nachricht?",
    "options": {
      "A": "Drei Seiten: Sachinhalt, Beziehung und Appell ohne Selbstoffenbarung.",
      "B": "Fünf Seiten: Sache, Person, Ort, Zeit und Ziel.",
      "C": "Drei Seiten: Absender, Empfänger und Medium.",
      "D": "Vier Seiten: Sachinhalt, Selbstoffenbarung, Beziehung und Appell."
    },
    "answer": "D",
    "explanation": "Das Kommunikationsquadrat beschreibt vier Seiten jeder Nachricht: Sachinhalt, Selbstoffenbarung, Beziehung und Appell. Missverständnisse entstehen oft durch unterschiedliche Gewichtung dieser Seiten.",
    "id": 433
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Ausbilder sagt: \"Das hast du gut gemacht, aber...\" und führt danach ausschließlich Kritik aus. Welches Problem entsteht dadurch häufig?",
    "options": {
      "A": "Das Lob wird als zu konkret empfunden und deshalb abgelehnt.",
      "B": "Das Lob wirkt unglaubwürdig, weil das \"Aber\" es sofort wieder entwertet.",
      "C": "Das Lob wirkt besonders stark, weil danach die Kritik leichter angenommen wird.",
      "D": "Das Lob führt dazu, dass Auszubildende die Kritik nicht mehr wahrnehmen."
    },
    "answer": "B",
    "explanation": "Wird Lob durch ein \"aber\" eingeleitet und dient nur als Einstieg für Kritik, verliert es seinen Wert. Beides sollte getrennt und ehrlich formuliert werden.",
    "id": 434
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "In einer Werkstatt gibt es Streit über das Aufräumen. Der Ausbilder will die Lernkultur stärken. Welche Maßnahme ist geeignet?",
    "options": {
      "A": "Eine feste Aufräumzeit vorgeben, die der Ausbilder festlegt und kontrolliert.",
      "B": "Gemeinsam Regeln für Ordnung vereinbaren und deren Einhaltung regelmäßig besprechen.",
      "C": "Ordnungsdienste zuteilen und Verstöße gezielt mit dem jeweiligen Auszubildenden besprechen.",
      "D": "Verantwortliche Auszubildende benennen, die ohne Absprache für Ordnung sorgen."
    },
    "answer": "B",
    "explanation": "Gemeinsam vereinbarte Regeln werden eher akzeptiert und eingehalten. Aushängen von Namenslisten oder Strafen schaden dem Klima.",
    "id": 435
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Auszubildender bringt häufig Verbesserungsvorschläge ein. Wie sollte der Ausbilder reagieren, um die Lernkultur zu fördern?",
    "options": {
      "A": "Die Vorschläge ernst nehmen, prüfen und Rückmeldung geben, auch wenn sie nicht umgesetzt werden.",
      "B": "Die Vorschläge annehmen, wenn die Geschäftsleitung sie vorher ausdrücklich bestätigt hat.",
      "C": "Die Vorschläge sammeln und zum Jahresende gebündelt beantworten, um den Betriebsablauf nicht zu stören.",
      "D": "Die Vorschläge ablehnen, weil Auszubildende nicht über betriebliche Abläufe entscheiden."
    },
    "answer": "A",
    "explanation": "Wertschätzung zeigt sich im ernsthaften Umgang mit Ideen. Eine begründete Rückmeldung fördert Beteiligung und Verantwortungsbewusstsein.",
    "id": 436
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Der Ausbilder bemerkt, dass ein Auszubildender fachlich gut ist, aber den Umgang im Team meidet. Welches Ziel passt zur Förderung seiner sozialen Kompetenz?",
    "options": {
      "A": "Der Auszubildende soll die Arbeitsabläufe auswendig lernen und sie mehrfach wiederholen.",
      "B": "Der Auszubildende soll ein Teamtraining auf eigene Kosten außerhalb der Arbeitszeit besuchen.",
      "C": "Der Auszubildende soll sich auf Fachaufgaben konzentrieren, bis er von selbst Kontakt zum Team sucht.",
      "D": "Der Auszubildende soll ab sofort an einer Gruppenaufgabe teilnehmen und eine Teamrolle übernehmen."
    },
    "answer": "D",
    "explanation": "Soziale Kompetenz wird in Gruppenaufgaben mit klarer Rolle trainiert. Reines Auswendiglernen oder Abmahnungen fördern sie nicht.",
    "id": 437
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Wie wirken sich klare Erwartungen und transparente Regeln im Betrieb auf die Lernkultur aus?",
    "options": {
      "A": "Sie sind unnötig, weil Auszubildende Regeln durch Beobachtung selbst erkennen.",
      "B": "Sie geben Orientierung und Sicherheit, sodass Auszubildende ihr Verhalten daran ausrichten können.",
      "C": "Sie wirken vor allem für Auszubildende im ersten Jahr und verlieren später ihre Bedeutung im Betrieb.",
      "D": "Sie schränken Lernen ein, weil Auszubildende dann keinen Spielraum mehr nutzen können."
    },
    "answer": "B",
    "explanation": "Transparente Erwartungen schaffen Verlässlichkeit. Das fördert Vertrauen, Sicherheit und Selbstständigkeit.",
    "id": 438
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Auszubildender erhält gleichzeitig zu viele neue Aufgaben und fühlt sich überfordert. Was ist die beste Reaktion?",
    "options": {
      "A": "Alle Aufgaben beibehalten und den Zeitplan enger fassen, damit er schneller lernt.",
      "B": "Aufgaben priorisieren, Schwierigkeit schrittweise steigern und Unterstützung anbieten.",
      "C": "Ihn für die nächsten Wochen von allen Aufgaben freistellen, bis er sich erholt hat.",
      "D": "Abwarten und ihn erst bei sichtbaren Fehlern ansprechen, statt vorab Hilfe anzubieten."
    },
    "answer": "B",
    "explanation": "Überforderung hemmt Lernen. Schrittweise Steigerung der Anforderungen und gezielte Hilfen fördern Kompetenzerleben und Motivation.",
    "id": 439
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welches Verhalten des Ausbilders fördert psychologische Sicherheit im Ausbildungsteam?",
    "options": {
      "A": "Fragen willkommen heißen und Fehler als Anlass zum gemeinsamen Lernen behandeln.",
      "B": "Fehler bei Auszubildenden ansprechen und bei Kollegen stillschweigend übergehen.",
      "C": "Fehler schriftlich festhalten und am Jahresende zur Bewertung verwenden.",
      "D": "Fragen in festen Sprechstunden zulassen und andere Rückfragen ablehnen."
    },
    "answer": "A",
    "explanation": "Psychologische Sicherheit bedeutet, ohne Angst vor Bloßstellung Fragen stellen und Fehler zugeben zu können. Das fördert offenes Lernen.",
    "id": 440
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Die Kollegen im Betrieb sprechen abfällig über Auszubildende. Wie wirkt sich dies auf die Lernkultur aus?",
    "options": {
      "A": "Es stärkt den Zusammenhalt unter den Auszubildenden, die sich dadurch gegenseitig solidarisieren.",
      "B": "Es betrifft die Betroffenen persönlich und hat kaum Auswirkungen auf das Lernklima insgesamt.",
      "C": "Es verbessert das Lernklima, weil klare Hierarchien Orientierung geben, solange kein Streit entsteht.",
      "D": "Es schadet dem Selbstwertgefühl, hemmt Fragen und kann Motivation und Zugehörigkeit mindern."
    },
    "answer": "D",
    "explanation": "Abwertendes Verhalten wirkt demotivierend und kann die Bereitschaft zum Fragen senken. Der Ausbilder sollte für ein respektvolles Klima sorgen.",
    "id": 441
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Ausbilder gibt eine Rückmeldung und sagt: \"Du bist faul.\" Was ist an dieser Formulierung problematisch?",
    "options": {
      "A": "Sie bewertet die Person statt ein konkretes Verhalten zu beschreiben und löst Abwehr aus.",
      "B": "Sie ist zu höflich formuliert und nimmt dem Auszubildenden die Dringlichkeit der Kritik.",
      "C": "Sie ist eine Anweisung, die bei Auszubildenden unter 18 Jahren gegen das Jugendschutzrecht verstößt.",
      "D": "Sie ist eine Ich-Botschaft und lässt dem Auszubildenden zu wenig Raum für eine eigene Sicht."
    },
    "answer": "A",
    "explanation": "Persönlichkeitsurteile wie \"faul\" greifen die Person an und sind nicht überprüfbar. Besser ist es, das beobachtete Verhalten und seine Wirkung zu beschreiben.",
    "id": 442
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Funktion hat ein Lerntagebuch oder eine Selbsteinschätzung der Auszubildenden für die Lernkultur?",
    "options": {
      "A": "Sie fördert Reflexion und Selbststeuerung und liefert Anlass für das Feedbackgespräch.",
      "B": "Sie dient der Kontrolle des Lernfortschritts durch die Kammer im Rahmen der Abschlussprüfung.",
      "C": "Sie ist für Auszubildende gedacht, die Lernschwierigkeiten haben und gesondert betreut werden.",
      "D": "Sie ersetzt die Rückmeldung durch den Ausbilder im Lernprozess der Auszubildenden."
    },
    "answer": "A",
    "explanation": "Selbstreflexion unterstützt Lernprozesse. Sie ergänzt das Feedback des Ausbilders und zeigt, wie Auszubildende ihren Lernstand sehen.",
    "id": 443
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Ausbilder möchte beim Ansprechen eines Konflikts nicht eskalieren. Welche Einstiegsformulierung ist am besten geeignet?",
    "options": {
      "A": "\"Mir ist aufgefallen, dass wir zuletzt öfter aneinander geraten. Wie siehst du das?\"",
      "B": "\"Mehrere Kollegen haben sich schon über dich beschwert, also ändere dein Verhalten.\"",
      "C": "Wir müssen reden, denn so wie bisher kann ich dein Verhalten im Team nicht länger akzeptieren.",
      "D": "\"Wenn das so weitergeht, hat ein Gespräch zwischen uns beiden keinen Sinn mehr.\""
    },
    "answer": "A",
    "explanation": "Ein offener Einstieg schildert die eigene Beobachtung und lädt zum Austausch ein. Schuldzuweisungen, Drohungen und Verweise auf unbenannte Dritte eskalieren.",
    "id": 444
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Was bedeutet es, wenn ein Ausbilder die Erwartungen an Auszubildende positiv formuliert und ihnen etwas zutraut?",
    "options": {
      "A": "Er verursacht einen Halo-Effekt, der Beurteilungsfehler bei der Bewertung des Auszubildenden ausschließt.",
      "B": "Er erzeugt einen Hawthorne-Effekt, der kurzfristig wirkt und nach einigen Wochen wieder endet.",
      "C": "Er verstößt gegen das Gebot der Neutralität und gefährdet die Gerechtigkeit bei Prüfungen.",
      "D": "Er nutzt den positiven Erwartungseffekt (Pygmalion-Effekt), der Leistung und Selbstvertrauen fördern kann."
    },
    "answer": "D",
    "explanation": "Positive Erwartungen vermitteln Zutrauen und können Leistungen verbessern. Der Pygmalion-Effekt ist durch Forschung zum Lehrerverhalten bekannt.",
    "id": 445
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Ein Auszubildender wird im Team immer wieder ausgegrenzt. Welche Haltung des Ausbilders ist geboten?",
    "options": {
      "A": "Er versetzt den Auszubildenden in eine andere Abteilung, ohne vorher mit ihm zu sprechen.",
      "B": "Er greift früh ein, spricht mit den Beteiligten und stärkt Regeln des respektvollen Umgangs.",
      "C": "Er verlangt, dass der Auszubildende die Probleme vor der Gruppe offen schildert.",
      "D": "Er wartet ab, weil Teamkonflikte von den Auszubildenden selbst gelöst werden müssen."
    },
    "answer": "B",
    "explanation": "Ausgrenzung beeinträchtigt Lernen und Wohlbefinden. Der Ausbilder trägt Verantwortung für ein respektvolles Klima und sollte frühzeitig vermitteln.",
    "id": 446
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Welche Bedeutung hat ein Willkommens- und Einführungskonzept für die Lernkultur in der Anfangsphase?",
    "options": {
      "A": "Es ersetzt die Unterweisung nach dem Arbeitsschutzgesetz und dem Jugendarbeitsschutzgesetz.",
      "B": "Es dient der Dokumentation der Anwesenheit am ersten Tag und der Weitergabe an die Kammer.",
      "C": "Es dient vor allem der Vorstellung des Betriebs und ersetzt die fachliche Anleitung am Arbeitsplatz.",
      "D": "Es vermittelt Orientierung, Zugehörigkeit und Sicherheit und erleichtert den Einstieg in Betrieb und Team."
    },
    "answer": "D",
    "explanation": "Ein gutes Einführungskonzept schafft Orientierung, stellt Ansprechpartner vor und stärkt Zugehörigkeit. Pflichtunterweisungen bleiben zusätzlich erforderlich.",
    "id": 447
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Was bedeutet das Prinzip der Wertschätzung in der Ausbildung?",
    "options": {
      "A": "Auszubildende werden geachtet, solange sie fehlerfrei arbeiten und keine Kritik auslösen.",
      "B": "Auszubildende werden als Person respektiert, auch wenn ihre Leistung kritisiert wird.",
      "C": "Auszubildende werden gleich behandelt, indem man Rückmeldungen zu Leistungen weglässt.",
      "D": "Auszubildende werden gefördert, wenn sie besonders gute Leistungen zeigen und Fehler vermeiden."
    },
    "answer": "B",
    "explanation": "Wertschätzung trennt Person und Leistung. Kritik am Verhalten ist möglich, ohne den Menschen abzuwerten. Das stärkt Vertrauen und Lernbereitschaft.",
    "id": 448
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Der Ausbilder will wissen, ob seine Auszubildenden sich im Betrieb wohlfühlen. Welche Methode eignet sich dafür gut?",
    "options": {
      "A": "Ein anonymes oder offenes Feedbackgespräch, in dem Auszubildende ihre Sicht auf Ausbildung und Klima äußern können.",
      "B": "Ein Vergleich der Prüfungsergebnisse mit anderen Betrieben, ohne dass die Auszubildenden befragt werden.",
      "C": "Eine Auswertung der Fehlzeiten im Ausbildungsjahr, ohne dass mit den Auszubildenden darüber gesprochen wird.",
      "D": "Eine Befragung der Kunden, die den Betrieb besuchen und die Arbeitsergebnisse der Auszubildenden beurteilen."
    },
    "answer": "A",
    "explanation": "Rückmeldungen von Auszubildenden geben Hinweise auf Klima und Ausbildungsqualität. Kennzahlen allein erfassen die Sicht der Beteiligten nicht.",
    "id": 449
  },
  {
    "domain": "ha3_lernkultur_feedback",
    "question": "Wie sollte ein Ausbilder mit eigenen Fehlern in der Ausbildung umgehen, um eine positive Lernkultur vorzuleben?",
    "options": {
      "A": "Er räumt Fehler ein, nennt aber keine Gründe.",
      "B": "Er bespricht eigene Fehler im Kollegenkreis, nicht vor Auszubildenden.",
      "C": "Er gesteht Fehler offen ein und zeigt, wie er sie korrigiert.",
      "D": "Er verweist bei Fehlern auf äußere Umstände."
    },
    "answer": "C",
    "explanation": "Offener Umgang mit eigenen Fehlern wirkt glaubwürdig und ermutigt Auszubildende, Fehler anzusprechen und daraus zu lernen.",
    "id": 450
  },
  {
    "domain": "ha3_probezeit",
    "question": "Welche Dauer muss die Probezeit in einem Berufsausbildungsverhältnis nach dem Berufsbildungsgesetz haben?",
    "options": {
      "A": "Mindestens drei Monate und höchstens zwölf Monate",
      "B": "Mindestens einen Monat und höchstens vier Monate",
      "C": "Mindestens zwei Monate und höchstens sechs Monate",
      "D": "Höchstens zwei Wochen, damit die Ausbildung zügig beginnt"
    },
    "answer": "B",
    "explanation": "Das Berufsbildungsgesetz legt die Probezeit auf mindestens einen und höchstens vier Monate fest. Längere Zeiträume wären unwirksam, weil sie das Kündigungsrecht der Auszubildenden unzulässig einschränken.",
    "id": 451
  },
  {
    "domain": "ha3_probezeit",
    "question": "Lara ist seit drei Wochen Auszubildende im Hotel Rosengarten und stellt fest, dass der Beruf nichts für sie ist. Wie kann sie das Ausbildungsverhältnis beenden?",
    "options": {
      "A": "Mündlich beim Ausbilder, mit schriftlicher Zustimmung der Eltern",
      "B": "Durch einen Aufhebungsvertrag, den der Betrieb unterschreiben muss",
      "C": "Schriftlich und jederzeit, ohne Frist und ohne Gründe",
      "D": "Mit vier Wochen Frist zum Monatsende des Ausbildungsjahres"
    },
    "answer": "C",
    "explanation": "In der Probezeit kann jede Seite ohne Frist und ohne Angabe von Gründen kündigen. Die Kündigung muss schriftlich erfolgen. Die Vier-Wochen-Frist gilt erst nach der Probezeit und nur bei Berufsaufgabe oder Berufswechsel.",
    "id": 452
  },
  {
    "domain": "ha3_probezeit",
    "question": "Der Ausbildende ist mit einem Auszubildenden in der Probezeit unzufrieden. Welche Aussage zur Kündigung durch den Betrieb trifft zu?",
    "options": {
      "A": "Er muss zuvor zwei Abmahnungen ausgesprochen und dokumentiert haben",
      "B": "Er muss eine Frist von vier Wochen zum Monatsende einhalten und begründen",
      "C": "Er muss die Kündigung mit einem wichtigen Grund schriftlich begründen",
      "D": "Er kann schriftlich, ohne Gründe und ohne Frist jederzeit kündigen"
    },
    "answer": "D",
    "explanation": "In der Probezeit ist die Kündigung für beide Seiten jederzeit ohne Frist und Begründung möglich, wenn sie schriftlich erfolgt. Abmahnungen sind dafür nicht erforderlich.",
    "id": 453
  },
  {
    "domain": "ha3_probezeit",
    "question": "Ein Ausbilder schickt dem Auszubildenden in der Probezeit eine Kündigung per WhatsApp. Wie ist das zu bewerten?",
    "options": {
      "A": "Sie ist wirksam, wenn der Auszubildende die Nachricht gelesen und bestätigt hat",
      "B": "Sie ist wirksam, wenn die Kammer eine Kopie der Nachricht erhält",
      "C": "Sie ist wirksam, weil in der Probezeit jede Form der Mitteilung genügt",
      "D": "Sie ist unwirksam, weil die Schriftform mit Unterschrift fehlt"
    },
    "answer": "D",
    "explanation": "Die Kündigung eines Ausbildungsverhältnisses muss schriftlich erfolgen, Textnachrichten oder einfache E-Mails genügen nicht. Das gilt auch in der Probezeit.",
    "id": 454
  },
  {
    "domain": "ha3_probezeit",
    "question": "Mia ist nach der Probezeit im Betrieb geblieben, möchte aber nun eine Ausbildung in einem anderen Beruf beginnen. Welche Kündigungsregel gilt?",
    "options": {
      "A": "Sie kündigt schriftlich mit vier Wochen Frist und gibt den Grund an",
      "B": "Sie kann auch jetzt noch ohne Frist und ohne Begründung kündigen",
      "C": "Sie kann kündigen, wenn der Betrieb der Kündigung schriftlich zustimmt",
      "D": "Sie kann erst kündigen, wenn die Abschlussprüfung bestanden ist"
    },
    "answer": "A",
    "explanation": "Nach der Probezeit können Auszubildende mit vier Wochen Frist kündigen, wenn sie die Ausbildung aufgeben oder sich für eine andere Tätigkeit ausbilden lassen wollen. Der Grund ist anzugeben.",
    "id": 455
  },
  {
    "domain": "ha3_probezeit",
    "question": "Der Betrieb Kunze möchte eine Auszubildende im zweiten Ausbildungsjahr kündigen, weil sie häufig unpünktlich ist. Welche Aussage ist richtig?",
    "options": {
      "A": "Der Betrieb kann kündigen, wenn die Berufsschule der Kündigung zustimmt",
      "B": "Der Betrieb kann zum Ende des jeweiligen Ausbildungsjahres kündigen",
      "C": "Der Betrieb kann mit vier Wochen Frist ohne Angabe von Grund kündigen",
      "D": "Nach der Probezeit ist nur ein wichtiger Grund tauglich, meist nach Abmahnung"
    },
    "answer": "D",
    "explanation": "Nach der Probezeit kann der Ausbildende nur aus wichtigem Grund ohne Frist kündigen. Bei Verhaltensverstößen ist in der Regel zunächst eine Abmahnung nötig. Eine ordentliche Kündigung mit Frist gibt es für den Betrieb nicht.",
    "id": 456
  },
  {
    "domain": "ha3_probezeit",
    "question": "Die Ausbildung von Ben beginnt am 1. September. Im Vertrag ist eine Probezeit von drei Monaten vereinbart. Wann endet sie?",
    "options": {
      "A": "Mit Ablauf des 30. September",
      "B": "Mit Ablauf des 31. Dezember",
      "C": "Mit Ablauf des 30. November",
      "D": "Mit Ablauf des 1. Dezember"
    },
    "answer": "C",
    "explanation": "Die Probezeit beginnt mit dem Ausbildungsbeginn und endet drei Monate später. Bei Beginn am 1. September läuft sie mit Ablauf des 30. November ab.",
    "id": 457
  },
  {
    "domain": "ha3_probezeit",
    "question": "Die Ausbildung von Sina beginnt am 15. August, vereinbart sind vier Monate Probezeit. Wann endet die Probezeit?",
    "options": {
      "A": "Mit Ablauf des 14. November",
      "B": "Mit Ablauf des 14. Dezember",
      "C": "Mit Ablauf des 15. Dezember",
      "D": "Mit Ablauf des 31. Dezember"
    },
    "answer": "B",
    "explanation": "Vier Monate ab dem 15. August enden mit Ablauf des 14. Dezember. Wer die Frist falsch rechnet, kündigt womöglich nach der Probezeit und verletzt damit die Kündigungsregeln.",
    "id": 458
  },
  {
    "domain": "ha3_probezeit",
    "question": "Der 17-jährige Auszubildende Jonas soll in der Probezeit gekündigt werden. An wen muss die Kündigung des Betriebs zugehen?",
    "options": {
      "A": "An Jonas selbst, weil er den Ausbildungsvertrag selbst unterschrieben hat",
      "B": "An die Kammer, die sie an den Jugendlichen weiterleitet",
      "C": "An die gesetzlichen Vertreter, meist die Eltern, damit sie wirksam wird",
      "D": "An die Berufsschule, die Jonas besucht, zur Weiterleitung an die Eltern"
    },
    "answer": "C",
    "explanation": "Gegenüber Minderjährigen werden Willenserklärungen erst wirksam, wenn sie den gesetzlichen Vertretern zugehen. Das gilt auch für die Kündigung in der Probezeit.",
    "id": 459
  },
  {
    "domain": "ha3_probezeit",
    "question": "Die Auszubildende Eva teilt in der sechsten Woche der Probezeit mit, dass sie schwanger ist. Zwei Tage später kündigt der Betrieb in der Probezeit. Was gilt?",
    "options": {
      "A": "Sie ist wirksam, weil in der Probezeit überhaupt kein besonderer Kündigungsschutz besteht",
      "B": "Sie ist grundsätzlich unzulässig, das Mutterschutzgesetz gilt auch in der Probezeit",
      "C": "Sie ist wirksam, wenn der Betrieb eine Frist von zwei Wochen einhält und begründet",
      "D": "Sie ist wirksam, wenn die Auszubildende zum Zeitpunkt minderjährig ist"
    },
    "answer": "B",
    "explanation": "Das Mutterschutzgesetz verbietet die Kündigung während der Schwangerschaft auch in der Probezeit, wenn dem Betrieb die Schwangerschaft bekannt ist oder rechtzeitig mitgeteilt wird. Nur in besonderen Fällen kann die Behörde zustimmen.",
    "id": 460
  },
  {
    "domain": "ha3_probezeit",
    "question": "In einem Betrieb mit Betriebsrat soll einem Auszubildenden in der Probezeit gekündigt werden. Was muss der Betrieb beachten?",
    "options": {
      "A": "Der Betriebsrat hat bei Kündigungen in der Probezeit nichts mitzubestimmen",
      "B": "Der Betriebsrat ist vorher anzuhören, sonst ist die Kündigung unwirksam",
      "C": "Der Betriebsrat darf die Kündigung selbst gegenüber dem Auszubildenden aussprechen",
      "D": "Der Betriebsrat muss erst nach der Kündigung über sie informiert werden"
    },
    "answer": "B",
    "explanation": "Der Betriebsrat ist vor jeder Kündigung nach dem Betriebsverfassungsgesetz anzuhören. Das gilt auch für Auszubildende in der Probezeit. Fehlt die Anhörung, ist die Kündigung unwirksam.",
    "id": 461
  },
  {
    "domain": "ha3_probezeit",
    "question": "Im Ausbildungsvertrag steht eine Probezeit von sechs Monaten. Was gilt dazu?",
    "options": {
      "A": "Sie ist unzulässig, höchstens vier Monate sind erlaubt",
      "B": "Sie ist zulässig, wenn der Betrieb weniger als 20 Mitarbeiter hat",
      "C": "Sie ist zulässig, wenn der Auszubildende ausdrücklich schriftlich zustimmt",
      "D": "Sie ist zulässig, wenn der Betriebsrat damit einverstanden ist"
    },
    "answer": "A",
    "explanation": "Mehr als vier Monate sind nach dem Berufsbildungsgesetz nicht erlaubt. Eine Abweichung zulasten der Auszubildenden ist unwirksam, auch bei Zustimmung oder in kleinen Betrieben.",
    "id": 462
  },
  {
    "domain": "ha3_probezeit",
    "question": "Ein Auszubildender ist in der Probezeit zwei Wochen krank. Der Betrieb kündigt ihm nach seiner Rückkehr ohne Angabe von Gründen. Wie ist das einzuordnen?",
    "options": {
      "A": "Sie ist wirksam, wenn der Hausarzt ausdrücklich zugestimmt hat",
      "B": "Sie ist unzulässig, solange der Auszubildende nicht wieder gesund ist",
      "C": "Sie ist ohne Begründung möglich, wenn sie schriftlich erfolgt",
      "D": "Sie ist zulässig, wenn der Betrieb die Krankheit als Grund benennt"
    },
    "answer": "C",
    "explanation": "In der Probezeit bedarf die Kündigung keiner Begründung. Verbote wie Mutterschutz bleiben unberührt. Dass der Auszubildende krank war, schränkt das Recht allein nicht ein.",
    "id": 463
  },
  {
    "domain": "ha3_probezeit",
    "question": "Welchen Zweck hat die Probezeit im Ausbildungsverhältnis?",
    "options": {
      "A": "Beide Seiten prüfen, ob Ausbildung und Betrieb zueinander passen",
      "B": "Der Auszubildende ist in dieser Zeit vom Berufsschulbesuch befreit",
      "C": "Der Betrieb erhält die Möglichkeit, die Vergütung vorübergehend zu kürzen",
      "D": "Die Kammer prüft in dieser Zeit die Fachkenntnisse der Auszubildenden"
    },
    "answer": "A",
    "explanation": "Die Probezeit gibt Ausbildendem und Auszubildendem Zeit, Eignung, Neigung und Passung zu erproben. Vergütung und Berufsschulbesuch bleiben unverändert.",
    "id": 464
  },
  {
    "domain": "ha3_probezeit",
    "question": "Welche Maßnahme unterstützt den Start der Auszubildenden in der Probezeit am meisten?",
    "options": {
      "A": "Eine reine Beobachtung ohne Gespräche, um die Leistung objektiv zu bewerten",
      "B": "Ein sofortiger Einsatz in allen Abteilungen ohne jede vorherige Einführung",
      "C": "Ein Einführungsplan mit festen Ansprechpersonen und Feedbackterminen",
      "D": "Ein Verzicht auf Rückmeldungen, damit sich die Auszubildenden selbst entwickeln"
    },
    "answer": "C",
    "explanation": "Ein klarer Einführungsplan, benannte Ansprechpartner und Gespräche schaffen Orientierung. Ohne Rückmeldungen bleiben Fehlentwicklungen unerkannt, und ein Einsatz ohne Einführung überfordert.",
    "id": 465
  },
  {
    "domain": "ha3_probezeit",
    "question": "Zum Ende des zweiten Probezeitmonats führt der Ausbilder ein Probezeitgespräch. Was gehört dazu?",
    "options": {
      "A": "Beobachtungen, Stärken und Entwicklungsfelder besprechen und Ziele festlegen",
      "B": "Die Zeugnisnote für das Abschlusszeugnis schon jetzt verbindlich festlegen",
      "C": "Die Probezeit verlängern, falls Leistungen noch nicht überzeugen, und die Kammer informieren.",
      "D": "Die Kündigung aussprechen, damit die Auszubildende schnell Klarheit über den Betrieb hat"
    },
    "answer": "A",
    "explanation": "Ein Probezeitgespräch dient der Rückmeldung und der Zielvereinbarung. Es ist kein Kündigungsgespräch und ersetzt keine Zeugnisnote.",
    "id": 466
  },
  {
    "domain": "ha3_probezeit",
    "question": "Paula wechselt nach einem Jahr zu einem anderen Ausbildungsbetrieb und schließt dort einen neuen Ausbildungsvertrag. Gilt für den neuen Vertrag eine Probezeit?",
    "options": {
      "A": "Ja, wenn der alte Betrieb dem Wechsel schriftlich zugestimmt hat",
      "B": "Ja, der neue Ausbildende beginnt mit einer eigenen Probezeit",
      "C": "Nein, die Probezeit gibt es im ersten Ausbildungsbetrieb einer Person",
      "D": "Nein, die frühere Probezeit wird auf den neuen Vertrag übertragen"
    },
    "answer": "B",
    "explanation": "Ein neues Ausbildungsverhältnis mit einem anderen Ausbildenden beginnt immer mit einer Probezeit von einem bis vier Monaten. Eine Anrechnung der früheren Probezeit sieht das Gesetz nicht vor.",
    "id": 467
  },
  {
    "domain": "ha3_probezeit",
    "question": "Ein Auszubildender im zweiten Jahr hat mehrfach Geld aus der Kasse entwendet. Was ist rechtlich möglich?",
    "options": {
      "A": "Ein Aufhebungsvertrag, den der Auszubildende auf Verlangen unterschreiben muss",
      "B": "Eine Versetzung in eine andere Abteilung statt einer Kündigung",
      "C": "Eine fristlose Kündigung aus wichtigem Grund, binnen zwei Wochen nach Kenntnis",
      "D": "Eine Kündigung mit vier Wochen Frist zum Monatsende des Ausbildungsjahres"
    },
    "answer": "C",
    "explanation": "Schwere Pflichtverletzungen wie Diebstahl können einen wichtigen Grund bilden. Die Kündigung muss innerhalb von zwei Wochen ab Kenntnis der maßgeblichen Tatsachen erklärt werden, sonst ist sie unwirksam.",
    "id": 468
  },
  {
    "domain": "ha3_probezeit",
    "question": "Der Betrieb erfährt am 3. März von einem Fehlverhalten, das einen wichtigen Grund darstellen würde. Bis wann muss die Kündigung spätestens erklärt werden?",
    "options": {
      "A": "Bis zum 24. März",
      "B": "Bis zum 17. März",
      "C": "Bis zum 10. März",
      "D": "Bis zum 3. April"
    },
    "answer": "B",
    "explanation": "Die Frist für die Kündigung aus wichtigem Grund beträgt zwei Wochen ab Kenntnis der maßgeblichen Tatsachen. Vom 3. März sind das 14 Tage, also der 17. März.",
    "id": 469
  },
  {
    "domain": "ha3_probezeit",
    "question": "Wie hoch ist die Ausbildungsvergütung während der Probezeit?",
    "options": {
      "A": "Die Hälfte der Vergütung, bis die Probezeit bestanden ist",
      "B": "Die Vergütung des Vorjahres, bis die Probezeit endet",
      "C": "Zwei Drittel der vereinbarten Vergütung bis zum Ende der Probezeit",
      "D": "Die volle vereinbarte Vergütung, eine Kürzung ist unzulässig"
    },
    "answer": "D",
    "explanation": "Die Probezeit ist Teil der Ausbildung, und die vertraglich vereinbarte Vergütung ist von Anfang an in voller Höhe zu zahlen.",
    "id": 470
  },
  {
    "domain": "ha3_probezeit",
    "question": "Muss ein Auszubildender in der Probezeit zur Berufsschule gehen?",
    "options": {
      "A": "Ja, Berufsschulpflicht und Freistellung gelten vom ersten Ausbildungstag an",
      "B": "Nein, erst nach bestandener Probezeit beginnt der Berufsschulbesuch verbindlich",
      "C": "Ja, wenn der Betrieb den Schulbesuch in der Probezeit für sinnvoll hält",
      "D": "Ja, wenn der Unterricht am Wochenende oder abends stattfindet"
    },
    "answer": "A",
    "explanation": "Der Besuch der Berufsschule ist Pflicht, und der Ausbildende hat freizustellen. Das gilt ab Beginn des Ausbildungsverhältnisses und nicht erst nach der Probezeit.",
    "id": 471
  },
  {
    "domain": "ha3_probezeit",
    "question": "Der Ausbildende gibt dem Auszubildenden am letzten Tag der Probezeit die schriftliche Kündigung. Der Auszubildende erhält sie dort. Ist das noch zulässig?",
    "options": {
      "A": "Ja, wenn die Kündigung am letzten Tag der Probezeit noch zugeht",
      "B": "Nein, die Kündigung muss mindestens eine Woche vor Ende der Probezeit zugehen",
      "C": "Ja, aber mit einer Frist von vier Wochen und mit Begründung",
      "D": "Nein, am letzten Tag gelten schon die Regeln nach der Probezeit"
    },
    "answer": "A",
    "explanation": "Entscheidend ist der Zugang der Kündigung innerhalb der Probezeit. Geht sie am letzten Tag zu, gilt noch das Kündigungsrecht der Probezeit ohne Frist und Begründung.",
    "id": 472
  },
  {
    "domain": "ha3_probezeit",
    "question": "Ausbildender und Auszubildende wollen das Ausbildungsverhältnis nach zehn Monaten einvernehmlich beenden. Wie ist das möglich?",
    "options": {
      "A": "Die Beendigung ist nach der Probezeit nicht mehr einvernehmlich möglich",
      "B": "Durch einen schriftlichen Aufhebungsvertrag, jederzeit möglich",
      "C": "Mit Zustimmung der Industrie- und Handelskammer des Bezirks",
      "D": "Durch eine Kündigung mit vier Wochen Frist zum Monatsende"
    },
    "answer": "B",
    "explanation": "Beide Seiten können das Ausbildungsverhältnis jederzeit einvernehmlich durch Aufhebungsvertrag beenden. Eine Frist oder Genehmigung ist nicht nötig, die Kammer ist aber zu informieren.",
    "id": 473
  },
  {
    "domain": "ha3_probezeit",
    "question": "Welche Angabe muss eine Kündigung nach der Probezeit enthalten?",
    "options": {
      "A": "Keine weiteren Angaben, wie in der Probezeit",
      "B": "Eine Begründung, die mündlich nachgereicht werden kann.",
      "C": "Die Zustimmung des Betriebsrats, schriftlich beigefügt.",
      "D": "Die Kündigungsgründe, in schriftlicher Form"
    },
    "answer": "D",
    "explanation": "Nach der Probezeit sind die Kündigungsgründe im Kündigungsschreiben anzugeben. In der Probezeit ist das nicht erforderlich.",
    "id": 474
  },
  {
    "domain": "ha3_probezeit",
    "question": "Der Auszubildende Max kündigt nach der Probezeit, weil er den Beruf aufgeben möchte. Welche Frist gilt?",
    "options": {
      "A": "Drei Monate",
      "B": "Eine Frist gibt es nicht",
      "C": "Zwei Wochen",
      "D": "Vier Wochen"
    },
    "answer": "D",
    "explanation": "Wer die Berufsausbildung aufgeben oder sich für eine andere Tätigkeit ausbilden lassen will, kündigt nach der Probezeit mit vier Wochen Frist.",
    "id": 475
  },
  {
    "domain": "ha3_probezeit",
    "question": "Bevor ein Auszubildender nach einem Streit über eine Kündigung klagen darf, ist häufig ein Schlichtungsversuch vorgesehen. Wer führt ihn durch?",
    "options": {
      "A": "Der Schlichtungsausschuss der zuständigen Stelle, soweit er gebildet wurde",
      "B": "Das Jugendamt am Wohnort des Auszubildenden, das Streitigkeiten vorab prüft",
      "C": "Die Berufsschule, die der Auszubildende besucht, durch den Klassenlehrer",
      "D": "Der Betriebsarzt des Ausbildungsbetriebs, der beide Seiten anhört"
    },
    "answer": "A",
    "explanation": "Bei Streitigkeiten aus dem Ausbildungsverhältnis ist vor der Klage vor dem Arbeitsgericht ein Verfahren vor dem Schlichtungsausschuss der Kammer durchzuführen, wenn ein solcher gebildet wurde.",
    "id": 476
  },
  {
    "domain": "ha3_probezeit",
    "question": "Das Ausbildungsverhältnis wird in der Probezeit beendet. Was muss der Ausbildende gegenüber der zuständigen Stelle tun?",
    "options": {
      "A": "Nichts, denn die Eintragung erlischt nach der Kündigung von selbst",
      "B": "Die Berufsschule beauftragen, die Beendigung für den Betrieb zu melden",
      "C": "Eine neue Niederschrift mit dem Kündigungsgrund bei der Kammer einreichen",
      "D": "Die Beendigung der Kammer mitteilen, damit sie ausgetragen wird"
    },
    "answer": "D",
    "explanation": "Änderungen und die Beendigung eines Ausbildungsverhältnisses sind der zuständigen Stelle mitzuteilen, damit das Verzeichnis richtig bleibt. Auch die Berufsschule wird üblicherweise informiert.",
    "id": 477
  },
  {
    "domain": "ha3_probezeit",
    "question": "Wann beginnt die Probezeit im Ausbildungsverhältnis?",
    "options": {
      "A": "Mit dem vereinbarten ersten Ausbildungstag, also dem Ausbildungsbeginn",
      "B": "Mit der Eintragung des Vertrags durch die Kammer im Verzeichnis",
      "C": "Nach einer unbezahlten Einführungswoche zum Kennenlernen des Betriebs",
      "D": "Erst nach dem ersten Berufsschulblock der Auszubildenden im Betrieb"
    },
    "answer": "A",
    "explanation": "Das Berufsausbildungsverhältnis beginnt mit der Probezeit. Sie läuft ab dem vereinbarten Beginn, unabhängig von Eintragung oder Berufsschulterminen.",
    "id": 478
  },
  {
    "domain": "ha3_probezeit",
    "question": "Muss der Ausbildende einen Auszubildenden vor einer Kündigung in der Probezeit abmahnen?",
    "options": {
      "A": "Ja, die Abmahnung muss vorher von der Kammer genehmigt werden",
      "B": "Nein, in der Probezeit ist eine Abmahnung nicht erforderlich",
      "C": "Ja, wenn der Auszubildende noch minderjährig ist und ein Elternteil zustimmt",
      "D": "Ja, es sind mindestens drei dokumentierte Abmahnungen nötig"
    },
    "answer": "B",
    "explanation": "In der Probezeit kann ohne Begründung gekündigt werden. Eine Abmahnung ist deshalb nicht nötig. Sie spielt erst bei Kündigungen aus wichtigem Grund nach der Probezeit eine Rolle.",
    "id": 479
  },
  {
    "domain": "ha3_probezeit",
    "question": "Eine Auszubildende ist am Ende des dritten Probezeitmonats mit ihrer Leistung zufrieden, der Ausbilder ebenfalls. Was geschieht mit Ablauf der Probezeit automatisch?",
    "options": {
      "A": "Beide müssen die Fortsetzung ausdrücklich und schriftlich bestätigen",
      "B": "Der Vertrag endet, wenn nicht rechtzeitig ein neuer geschlossen wird",
      "C": "Es läuft weiter, nun gelten die Kündigungsregeln nach der Probezeit",
      "D": "Die Kammer muss die Fortsetzung zuerst formell genehmigen"
    },
    "answer": "C",
    "explanation": "Mit Ablauf der Probezeit geht das Ausbildungsverhältnis ohne weiteres Zutun in den regulären Zeitraum über. Es ändern sich nur die Kündigungsmöglichkeiten.",
    "id": 480
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Ausbilder gibt einem Auszubildenden im zweiten Jahr den Auftrag, einen Kundenauftrag von der Annahme bis zur Rechnung eigenständig zu bearbeiten. Welches didaktische Prinzip steht im Vordergrund?",
    "options": {
      "A": "Lernen durch Auswendiglernen von Arbeitsanweisungen",
      "B": "Handlungsorientiertes Lernen mit einer vollständigen Handlung",
      "C": "Lernen durch Beobachtung von Kollegen ohne eigene Entscheidung",
      "D": "Lernen am Modell ohne eigene Tätigkeit des Auszubildenden"
    },
    "answer": "B",
    "explanation": "Bei der vollständigen Handlung durchläuft der Lernende Informieren, Planen, Entscheiden, Ausführen, Kontrollieren und Bewerten selbst. Das fördert die Handlungskompetenz, die das BBiG als Ausbildungsziel nennt.",
    "id": 481
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Welche Reihenfolge entspricht dem Modell der vollständigen Handlung?",
    "options": {
      "A": "Entscheiden, Informieren, Kontrollieren, Planen, Ausführen, Bewerten",
      "B": "Planen, Ausführen, Informieren, Bewerten, Entscheiden, Kontrollieren",
      "C": "Ausführen, Informieren, Bewerten, Planen, Entscheiden, Kontrollieren",
      "D": "Informieren, Planen, Entscheiden, Ausführen, Kontrollieren, Bewerten"
    },
    "answer": "D",
    "explanation": "Die vollständige Handlung folgt einem Kreislauf von der Informationsbeschaffung bis zur Bewertung des Ergebnisses. Wird die Reihenfolge vertauscht, entfällt die gedankliche Vorbereitung vor der Ausführung.",
    "id": 482
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "In einer Lern- und Arbeitsaufgabe soll der Azubi eine Heizungsanlage warten. Was unterscheidet sie von einer reinen Übungsaufgabe?",
    "options": {
      "A": "Sie hat keinen Bezug zum Ausbildungsplan, sondern richtet sich nach der Auftragslage.",
      "B": "Sie wird im Unterricht der Berufsschule bearbeitet und von der Lehrkraft nach Noten bewertet.",
      "C": "Sie findet im realen Arbeitsprozess statt und verbindet echte Arbeitsaufträge mit gezielten Lernzielen.",
      "D": "Sie dient der Beschäftigung des Azubis, wenn im Betrieb gerade wenig Arbeit anfällt und Zeit bleibt."
    },
    "answer": "C",
    "explanation": "Lern- und Arbeitsaufgaben nutzen echte Arbeitsprozesse als Lernanlass und sind mit Lernzielen aus dem Ausbildungsplan verbunden. Dadurch entsteht Lernen im Arbeitsprozess statt bloßer Beschäftigung.",
    "id": 483
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Eine Bäckerin lässt Auszubildende in einer abgetrennten Produktionsecke ein eigenes Sortiment herstellen und verkaufen. Wie heißt dieses Konzept?",
    "options": {
      "A": "Rotationsprinzip, bei dem Azubis alle sechs Monate den Betrieb wechseln",
      "B": "Einstiegsqualifizierung für Bewerber ohne Schulabschluss im Vorfeld der Ausbildung",
      "C": "Verbundausbildung mit festen Partnerbetrieben und gemeinsamer Verwaltung",
      "D": "Lerninsel beziehungsweise Juniorfirma als abgegrenzter Lernort im Betrieb"
    },
    "answer": "D",
    "explanation": "Lerninseln und Juniorfirmen schaffen geschützte Bereiche, in denen Azubis weitgehend selbstständig echte Aufträge bearbeiten. Der Ausbilder begleitet im Hintergrund und gibt Feedback.",
    "id": 484
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Bei der Leittextmethode erhalten Auszubildende Fragen, Arbeitspläne und Kontrollbögen schriftlich. Welches Hauptziel wird damit verfolgt?",
    "options": {
      "A": "Schnelles Abarbeiten der vorgegebenen Einzelschritte durch den Ausbilder",
      "B": "Ersatz der Gespräche zwischen Ausbilder und Auszubildenden",
      "C": "Selbstständiges Erarbeiten und Kontrollieren einer Arbeitsaufgabe",
      "D": "Vorbereitung auf mündliche Prüfungen durch das Lernen von Texten"
    },
    "answer": "C",
    "explanation": "Leittexte führen mit Leitfragen durch die Phasen der vollständigen Handlung. Der Lernende erarbeitet sich Informationen selbst und kontrolliert sein Ergebnis mithilfe der Bögen.",
    "id": 485
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Auszubildender soll einen Arbeitsauftrag zuerst schriftlich planen und dann ausführen. Welche Kompetenz wird dadurch besonders gefördert?",
    "options": {
      "A": "Sozialkompetenz, weil dabei mehrere Personen miteinander zusammenarbeiten müssen",
      "B": "Methodenkompetenz, weil er Vorgehensweisen plant und Arbeitsschritte systematisch gestaltet",
      "C": "Selbstkompetenz, weil er seine Arbeitszeit eigenständig einteilt und Pausen selbst bestimmt",
      "D": "Fachkompetenz im Sinne von Faktenwissen, das beim Planen des Auftrags abgefragt wird"
    },
    "answer": "B",
    "explanation": "Planen und systematisches Vorgehen gehören zur Methodenkompetenz. Fach-, Sozial- und Selbstkompetenz werden zwar mit angesprochen, der Schwerpunkt liegt aber auf Arbeitsmethoden.",
    "id": 486
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Der Ausbilder lässt zwei Auszubildende gemeinsam eine Reklamation klären. Welche Kompetenz steht hier im Zentrum?",
    "options": {
      "A": "Fachkompetenz, weil für eine Reklamation vor allem technisches Wissen zählt",
      "B": "Methodenkompetenz, weil Reklamationen nach einem festen Verfahren abgearbeitet werden",
      "C": "Selbstkompetenz, weil der Einzelne die Verantwortung für das Ergebnis trägt",
      "D": "Sozialkompetenz, weil Zusammenarbeit, Kommunikation und Konfliktfähigkeit gebraucht werden"
    },
    "answer": "D",
    "explanation": "Gemeinsame Aufgaben fördern Kommunikation, Absprache und Umgang mit Konflikten, also Sozialkompetenz. Auch Fach- und Methodenwissen werden gebraucht, doch die Kooperation bildet den Kern.",
    "id": 487
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Wie sollte der Schwierigkeitsgrad von Lern- und Arbeitsaufgaben im Ausbildungsverlauf gestaltet werden?",
    "options": {
      "A": "Gleichmäßig steigend, aber mit derselben Betreuung in jedem Ausbildungsjahr.",
      "B": "Schrittweise steigend, vom einfachen zum komplexen Auftrag, mit abnehmender Anleitung",
      "C": "Gleich bleibend, damit alle Auszubildenden dieselbe Chance auf Erfolg haben",
      "D": "Zu Beginn hoch, damit die Azubis früh an ihre Grenzen stoßen und lernen"
    },
    "answer": "B",
    "explanation": "Aufgaben sollten systematisch von leichten zu komplexen Anforderungen aufgebaut werden. Gleichzeitig wird die Unterstützung zurückgenommen, bis der Lernende selbstständig arbeitet.",
    "id": 488
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Auszubildender bekommt Aufgaben, die weit unter seinem Können liegen, und wirkt gelangweilt. Welches Problem liegt vor?",
    "options": {
      "A": "Fehlende Vorbildung, die durch Nachhilfe ausgeglichen werden sollte",
      "B": "Unterforderung, die zu Motivationsverlust führen kann",
      "C": "Überforderung, die durch mehr Kontrolle gelöst wird",
      "D": "Eine Phase der Eingewöhnung, die nach kurzer Zeit abklingt"
    },
    "answer": "B",
    "explanation": "Aufgaben, die deutlich unter dem Leistungsstand liegen, wirken demotivierend. Passende Herausforderungen im Bereich der nächsten Entwicklungsstufe halten die Lernbereitschaft aufrecht.",
    "id": 489
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Welche Aussage zum Berichtsheft (schriftlicher Ausbildungsnachweis) ist richtig?",
    "options": {
      "A": "Es ist freiwillig, und die Kammer verlangt es in keinem Beruf zur Prüfungszulassung.",
      "B": "Es muss von der Berufsschule regelmäßig geprüft und unterschrieben werden.",
      "C": "Es wird vom Ausbilder geführt und nach dem Ende der Ausbildung vernichtet.",
      "D": "Auszubildende führen es, und der Ausbildende sowie der Ausbilder sehen es regelmäßig durch."
    },
    "answer": "D",
    "explanation": "Nach dem BBiG müssen Auszubildende einen schriftlichen oder elektronischen Ausbildungsnachweis führen, und der Ausbildende hat ihn durchzusehen. Er ist Voraussetzung für die Zulassung zur Abschlussprüfung, wenn das Verfahren der Kammer es vorsieht.",
    "id": 490
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Der Ausbilder will den Lernerfolg nach einer Arbeitsaufgabe sichern. Welche Maßnahme passt dazu?",
    "options": {
      "A": "Eine schriftliche Wiederholungsaufgabe, die der Azubi selbstständig zu Hause bearbeitet",
      "B": "Eine Zwischenprüfung mit Note für den gesamten Arbeitsbereich des Azubis",
      "C": "Ein Vergleich der Ergebnisse mit denen älterer Auszubildender in der Gruppe",
      "D": "Ein Reflexionsgespräch, in dem der Azubi sein Vorgehen und das Ergebnis selbst bewertet"
    },
    "answer": "D",
    "explanation": "Eine gemeinsame Reflexion verknüpft das Erlebte mit dem Gelernten und zeigt Verbesserungsmöglichkeiten. Sie gehört zum Bewerten innerhalb der vollständigen Handlung.",
    "id": 491
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Azubi kann eine neue Aufgabe nach Erklärung durch den Ausbilder noch nicht ausführen, aber mit einzelnen Hilfen gelingt sie. Wie lässt sich das beschreiben?",
    "options": {
      "A": "Der Azubi braucht keine weitere Unterstützung, da er sich alles selbst erarbeiten soll.",
      "B": "Die Aufgabe ist für den Azubi zu schwer und sollte im nächsten Jahr erneut versucht werden.",
      "C": "Die Aufgabe ist zu leicht, weil mit Hilfen gelöst, und sollte durch eine schwerere ersetzt werden.",
      "D": "Die Aufgabe liegt in der Zone der nächsten Entwicklung, und gezielte Unterstützung ist passend."
    },
    "answer": "D",
    "explanation": "Nach Wygotski lernt man am besten, wenn Aufgaben knapp über dem aktuellen Können liegen und mit Hilfen bewältigt werden. Die Unterstützung wird mit wachsender Sicherheit zurückgenommen.",
    "id": 492
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Welche Formulierung eines Arbeitsauftrags ist für eine Lern- und Arbeitsaufgabe besonders geeignet?",
    "options": {
      "A": "Erstellen Sie ein Angebot für den Kunden Meier, berechnen Sie die Kosten und begründen Sie Ihre Wahl.",
      "B": "Erstellen Sie ein Angebot nach Vorlage und geben Sie es ohne Rückfragen an den Vorgesetzten ab.",
      "C": "Sortieren Sie das Lager nach eigenem Ermessen, und melden Sie sich, wenn Sie fertig sind.",
      "D": "Lesen Sie das Handbuch zur Angebotserstellung durch, ich frage anschließend Fachbegriffe ab."
    },
    "answer": "A",
    "explanation": "Ein guter Arbeitsauftrag nennt Ziel, Rahmenbedingungen und die erwartete Leistung, sodass der Lernende selbstständig planen und handeln kann. Allgemeine Aufforderungen oder reines Zuschauen führen nicht zur Handlungskompetenz.",
    "id": 493
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Eine Auszubildende zur Pflegefachfrau soll die Körperpflege bei einer Patientin planen, durchführen und auswerten. Wozu dient diese Aufgabe vor allem?",
    "options": {
      "A": "Theoretische Inhalte aus der Berufsschule im Betrieb wortgleich wiederholen und abfragen lassen",
      "B": "Die Abschlussprüfung ersetzen, da sie als praktische Prüfung gewertet wird",
      "C": "Fachliche Fertigkeiten im Arbeitsprozess mit Reflexion und Transfer auf ähnliche Situationen verbinden",
      "D": "Die Patientin entlasten, indem Pflegekräfte Aufgaben mit geringem Lernwert abgeben"
    },
    "answer": "C",
    "explanation": "Lern- und Arbeitsaufgaben verbinden Praxis, Reflexion und Übertragung auf neue Situationen. Sie ersetzen weder Berufsschule noch Prüfung und dürfen nicht nur der Kosteneinsparung dienen.",
    "id": 494
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Was bedeutet Transfer im Zusammenhang mit Lernaufgaben?",
    "options": {
      "A": "Das Gelernte auf neue, ähnliche Situationen im Beruf übertragen und anwenden",
      "B": "Die Übertragung des Berichtshefts an die zuständige Stelle zur Archivierung",
      "C": "Den Wechsel des Auszubildenden in einen anderen Betrieb während der Ausbildung",
      "D": "Die Weitergabe der Prüfungsergebnisse an die Eltern der Auszubildenden"
    },
    "answer": "A",
    "explanation": "Transfer meint die Anwendung erworbenen Wissens und Könnens in veränderten Situationen. Gute Aufgaben fordern deshalb ab und zu Variationen heraus, damit nicht nur Routinen eingeübt werden.",
    "id": 495
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Der Ausbilder möchte, dass die Arbeitsaufgabe tatsächlich zu den Inhalten des Ausbildungsplans passt. Was sollte er vor Vergabe prüfen?",
    "options": {
      "A": "Ob die Aufgabe dem Azubi gefällt und ob er sie gern und schnell übernehmen würde",
      "B": "Ob die Aufgabe für den Betrieb wirtschaftlich besonders gewinnbringend und eilig ist",
      "C": "Welche Lernziele und Kompetenzen aus dem betrieblichen Ausbildungsplan die Aufgabe abdeckt",
      "D": "Ob der Auszubildende die Aufgabe schon aus dem Berufsschulunterricht kennt"
    },
    "answer": "C",
    "explanation": "Aufgaben sollten gezielt aus dem Ausbildungsplan abgeleitet werden. So ist sichergestellt, dass alle Inhalte der Ausbildungsordnung vermittelt werden und nicht nur das, was gerade anfällt.",
    "id": 496
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Auszubildender bearbeitet häufig nur ausführende Tätigkeiten, die nicht im Ausbildungsplan stehen, wie Kaffeekochen und Botengänge. Was ist rechtlich dazu zu sagen?",
    "options": {
      "A": "Sie sind im Betrieb ohne Grenzen zulässig, wenn der Azubi damit einverstanden ist.",
      "B": "Sie sind zulässig, wenn der Ausbildungsbetrieb sie im Ausbildungsvertrag pauschal vorbehalten hat.",
      "C": "Ausbildungsfremde Tätigkeiten dürfen nur übertragen werden, wenn sie dem Ausbildungszweck dienen.",
      "D": "Sie sind verboten, auch wenn sie sehr selten vorkommen und wenig Zeit kosten."
    },
    "answer": "C",
    "explanation": "Das BBiG erlaubt nur Aufgaben, die dem Ausbildungszweck dienen und den körperlichen Kräften angemessen sind. Gelegentliche Hilfstätigkeiten sind unproblematisch, dauerhafte ausbildungsfremde Arbeit dagegen nicht.",
    "id": 497
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Welches Verfahren eignet sich, wenn Auszubildende ein komplexes Vorhaben über mehrere Wochen eigenverantwortlich planen, durchführen und präsentieren sollen?",
    "options": {
      "A": "Projektmethode mit Auftrag, Planung, Durchführung und Auswertung",
      "B": "Lehrgespräch mit fest vorgegebenen Fragen und Antworten",
      "C": "Vortrag des Ausbilders mit anschließender Mitschrift",
      "D": "Vier-Stufen-Methode für kurze motorische Abläufe"
    },
    "answer": "A",
    "explanation": "Projekte sind größere Vorhaben mit offenem Ergebnis, bei denen Auszubildende umfassend Verantwortung tragen. Für kurze Abläufe oder reine Wissensvermittlung sind andere Methoden besser geeignet.",
    "id": 498
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Azubi arbeitet erstmals an einer Maschine. Wann ist ein Lernauftrag mit hoher Selbstständigkeit eher ungeeignet?",
    "options": {
      "A": "Wenn die Aufgabe zu den Lernzielen des Ausbildungsplans passt",
      "B": "Wenn die Aufgabe Gefahren birgt und der Azubi die Sicherheitsregeln noch nicht kennt",
      "C": "Wenn der Azubi sich über die Aufgabe freut und motiviert ist",
      "D": "Wenn der Azubi schon bei zwei anderen Aufgaben erfolgreich war"
    },
    "answer": "B",
    "explanation": "Bei gefährlichen Arbeiten müssen Unterweisung und Aufsicht gewährleistet sein, bevor selbstständiges Arbeiten möglich ist. Sicherheit geht der Selbstständigkeit vor.",
    "id": 499
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Der Ausbilder zeigt eine Tätigkeit zuerst vor, lässt sie dann nachmachen und bespricht sie. Welche Methode ist das typischerweise?",
    "options": {
      "A": "Fallstudie mit offenem Entscheidungsproblem für die gesamte Gruppe",
      "B": "Vier-Stufen-Methode mit Vormachen, Erklären, Nachmachen und Üben",
      "C": "Leittextmethode mit schriftlichen Leitfragen für selbstständiges Lernen",
      "D": "Rollenspiel zur Übung des Kundengesprächs in einer Kleingruppe"
    },
    "answer": "B",
    "explanation": "Die Vier-Stufen-Methode bietet sich für motorische Fertigkeiten an. Der Ablauf besteht aus Vorbereiten, Vormachen und Erklären, Nachmachen lassen und Üben mit anschließender Kontrolle.",
    "id": 500
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Welche Stufe der Vier-Stufen-Methode folgt auf das Vormachen und Erklären?",
    "options": {
      "A": "Der Auszubildende macht die Tätigkeit nach und erklärt dabei seine Schritte.",
      "B": "Der Azubi übt die Tätigkeit selbstständig, der Ausbilder greift nicht mehr ein.",
      "C": "Der Ausbilder bewertet den Azubi und vergibt eine Abschlussnote.",
      "D": "Der Ausbilder bereitet den Arbeitsplatz und die Materialien neu vor."
    },
    "answer": "A",
    "explanation": "Nach dem Vormachen und Erklären lässt der Ausbilder die Tätigkeit nachmachen und das Vorgehen mit eigenen Worten begründen. Das Üben und Festigen folgt erst anschließend.",
    "id": 501
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Ausbilder wertet eine Arbeitsaufgabe aus und stellt fest, dass der Azubi das Ziel erreicht hat, aber unwirtschaftlich gearbeitet hat. Was ist der nächste sinnvolle Schritt?",
    "options": {
      "A": "Das Ergebnis würdigen, die Unwirtschaftlichkeit konkret ansprechen und eine Folgeaufgabe zur Verbesserung stellen",
      "B": "Das Ergebnis loben und die Unwirtschaftlichkeit in der nächsten Beurteilung schriftlich festhalten",
      "C": "Dem Azubi die Aufgabe entziehen, bis er die Wirtschaftlichkeit in der Theorie nachgewiesen hat",
      "D": "Das Ergebnis nicht weiter beachten, weil das Lernziel erreicht wurde und der Auftrag erfüllt ist"
    },
    "answer": "A",
    "explanation": "Gutes Feedback benennt Stärken und Schwächen sachlich und gibt Anregungen für die nächste Aufgabe. Öffentliche Bloßstellung oder Übernahme der Aufgabe wirken dagegen demotivierend.",
    "id": 502
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Wie sollte die Betreuung bei einer Lern- und Arbeitsaufgabe im Verlauf verändert werden?",
    "options": {
      "A": "Die Betreuung steigt mit der Zeit, weil die Aufgaben schwieriger werden.",
      "B": "Die Anleitung wird mit zunehmender Sicherheit des Azubis schrittweise zurückgenommen.",
      "C": "Die Betreuung bleibt gleich, damit der Azubi sich nicht überfordert fühlt.",
      "D": "Die Betreuung entfällt zu Beginn, damit der Azubi selbst lernt, wie es im Beruf läuft."
    },
    "answer": "B",
    "explanation": "Ziel ist wachsende Selbstständigkeit, deshalb wird Unterstützung nach und nach reduziert. Eine plötzliche Streichung oder konstante Dauerbetreuung verfehlen dieses Ziel.",
    "id": 503
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Der Ausbildungsplan sieht vor, dass der Azubi im ersten Jahr die Warenannahme kennenlernt. Wie lässt sich dieses Ziel als Lernauftrag operationalisieren?",
    "options": {
      "A": "Der Azubi liest das Kapitel über die Warenannahme im Fachbuch und fasst es zusammen.",
      "B": "Der Azubi beobachtet drei Wochen lang die Warenannahme, ohne Fragen stellen zu dürfen.",
      "C": "Der Azubi übernimmt die Annahme einer Lieferung selbstständig und erhält erst danach eine Rückmeldung",
      "D": "Der Azubi übernimmt unter Anleitung die Annahme einer Lieferung und prüft sie anhand des Lieferscheins."
    },
    "answer": "D",
    "explanation": "Ein Lernauftrag verbindet das Lernziel mit einer konkreten, überprüfbaren Handlung. Ohne Anleitung oder ohne eigene Tätigkeit bleibt das Ziel unerreicht oder die Aufgabe überfordert.",
    "id": 504
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "In welcher Phase der vollständigen Handlung vergleicht der Auszubildende sein Ergebnis mit dem Soll?",
    "options": {
      "A": "Entscheiden",
      "B": "Kontrollieren",
      "C": "Informieren",
      "D": "Planen"
    },
    "answer": "B",
    "explanation": "In der Phase Kontrollieren wird das Arbeitsergebnis mit Vorgaben und Zielen verglichen. Informieren, Planen und Entscheiden finden vor der Ausführung statt, das Bewerten bezieht auch das Vorgehen ein.",
    "id": 505
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Welche Funktion hat die Phase Bewerten in der vollständigen Handlung?",
    "options": {
      "A": "Das Ergebnis an einen Kunden weitergeben und dessen Zahlung im System verbuchen",
      "B": "Die eigene Vorgehensweise reflektieren und Verbesserungen für künftige Aufgaben ableiten",
      "C": "Die Aufgabe an einen anderen Azubi mit höherem Ausbildungsjahr übergeben",
      "D": "Die benötigte Zeit der Arbeit erfassen und an die Lohnbuchhaltung melden"
    },
    "answer": "B",
    "explanation": "Beim Bewerten betrachtet der Lernende Ergebnis und Weg und überlegt, was er künftig anders machen würde. Dadurch festigt sich das Gelernte und der Transfer wird vorbereitet.",
    "id": 506
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Eine Elektronikerin lässt Auszubildende Schaltungen an einem Übungsplatz aufbauen. Welchen Vorteil bietet ein solcher Lernort gegenüber dem Kundenauftrag?",
    "options": {
      "A": "Fehler bleiben folgenlos, und Abläufe können beliebig oft geübt werden.",
      "B": "Es entsteht ein realer Zeitdruck, der den Lernprozess an die Kundentermine anpasst.",
      "C": "Es entsteht echter Kundenkontakt mit Verantwortung für die Rechnung.",
      "D": "Die Auszubildenden lernen mit einem geringeren Anspruch, da keine Bewertung erfolgt."
    },
    "answer": "A",
    "explanation": "Lehrwerkstätten und Übungsplätze erlauben gefahrloses Üben, auch von Fehlern. Echte Aufträge bieten dagegen Realitätsnähe, deshalb ergänzen sich beide Lernorte.",
    "id": 507
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Ausbilder möchte nachvollziehen, welche Lern- und Arbeitsaufgaben ein Azubi schon bearbeitet hat. Welches Instrument eignet sich?",
    "options": {
      "A": "Die Gehaltsabrechnung des Azubis aus dem letzten Quartal",
      "B": "Ein Ausbildungsnachweis mit betrieblichem Ausbildungsplan, in dem erledigte Aufgaben abgehakt werden",
      "C": "Das Zeugnis der allgemeinbildenden Schule im Abschlussjahr",
      "D": "Ein Zeugnis aus dem früheren Betrieb des Azubis"
    },
    "answer": "B",
    "explanation": "Der betriebliche Ausbildungsplan und der Ausbildungsnachweis zeigen, welche Inhalte vermittelt wurden. So bleiben Lücken sichtbar und können rechtzeitig geschlossen werden.",
    "id": 508
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Eine Aufgabe führt bei Azubi A zu Erfolg, bei Azubi B zu Überforderung. Was sollte der Ausbilder tun?",
    "options": {
      "A": "Die Aufgabe für Azubi B in Teilschritte gliedern oder zusätzliche Hilfen anbieten",
      "B": "Beiden Azubis dieselbe Aufgabe geben und das Ergebnis von A als Maßstab für B nutzen",
      "C": "Die Aufgabe für Azubi B an Azubi A übertragen, damit sie fertig wird",
      "D": "Beiden Azubis dieselbe Aufgabe in derselben Form geben, ohne Anpassung"
    },
    "answer": "A",
    "explanation": "Individuelle Lernvoraussetzungen unterscheiden sich, und gute Ausbildung differenziert Aufgaben und Hilfen. Eine Kündigung oder Gleichmacherei wäre weder fair noch lernförderlich.",
    "id": 509
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Wozu dient die Lernortkooperation bei Lern- und Arbeitsaufgaben?",
    "options": {
      "A": "Betrieb und Berufsschule stimmen Inhalte aufeinander ab, damit Theorie und Praxis sich ergänzen.",
      "B": "Die Berufsschule legt fest, welche Aufgaben im Betrieb bearbeitet werden, und kontrolliert sie.",
      "C": "Betrieb und Berufsschule tauschen Auszubildende im Wechsel, damit Aufgaben gleichmäßig verteilt werden.",
      "D": "Der Betrieb darf im Berufsschulunterricht Aufgaben stellen und die Leistung bewerten."
    },
    "answer": "A",
    "explanation": "Lernortkooperation bedeutet, dass Betrieb, Berufsschule und gegebenenfalls überbetriebliche Stätten Inhalte und Zeitpunkte abstimmen. So lässt sich der Transfer zwischen den Lernorten verbessern.",
    "id": 510
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Ausbilder gibt dem Azubi die Aufgabe, einen Arbeitsplan selbst zu erstellen und vor der Ausführung gemeinsam durchzusprechen. Welche Phase der vollständigen Handlung wird damit vor allem gestärkt?",
    "options": {
      "A": "Planen und Entscheiden",
      "B": "Bewerten und Informieren",
      "C": "Informieren und Kontrollieren",
      "D": "Ausführen und Kontrollieren"
    },
    "answer": "A",
    "explanation": "Wer einen Arbeitsplan erstellt und begründet, entscheidet über Vorgehen, Reihenfolge und Mittel. Die Ausführung und die Kontrolle folgen später.",
    "id": 511
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Eine Auszubildende kann eine Fertigkeit gut, versteht aber nicht, warum sie so ausgeführt wird. Welche Kompetenz sollte der Ausbilder fördern?",
    "options": {
      "A": "Fachkompetenz im Sinne von Fachwissen, das Handeln begründet",
      "B": "Sozialkompetenz im Sinne von Teamfähigkeit und Umgangsformen",
      "C": "Selbstkompetenz im Sinne von Pünktlichkeit und Ordnungssinn",
      "D": "Körperliche Geschicklichkeit durch häufiges Wiederholen"
    },
    "answer": "A",
    "explanation": "Fachkompetenz umfasst Wissen und Können, mit dem Handlungen begründet werden. Wer nur nachahmt, ohne zu verstehen, kann nicht flexibel auf neue Situationen reagieren.",
    "id": 512
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Betrieb möchte, dass Azubis möglichst viele Abteilungen kennenlernen. Welche Organisationsform passt dazu?",
    "options": {
      "A": "Wechsel nach Bedarf der Abteilungsleiter, ohne Planung und Abstimmung",
      "B": "Abteilungsdurchlauf nach festem Plan, mit klaren Lernzielen je Abteilung",
      "C": "Wechsel nach Wunsch der Azubis, sobald ihnen eine Abteilung nicht mehr gefällt",
      "D": "Einsatz in zwei Hauptabteilungen, die bis zum Ende der Ausbildung nicht gewechselt werden"
    },
    "answer": "B",
    "explanation": "Ein Durchlauf durch Abteilungen sichert Breite, wenn er geplant ist und jede Station klare Ziele verfolgt. Fehlende Planung führt dazu, dass Inhalte der Ausbildungsordnung nicht vermittelt werden.",
    "id": 513
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Wozu dient ein Beobachtungsbogen bei einer Lern- und Arbeitsaufgabe?",
    "options": {
      "A": "Der Betrieb meldet damit Verstöße des Azubis gegen den Ausbildungsplan an die Agentur für Arbeit.",
      "B": "Der Azubi füllt ihn aus, um den Ausbilder zu beurteilen und die Kündigung vorzubereiten.",
      "C": "Der Ausbilder hält systematisch fest, wie der Azubi vorgeht, und nutzt das Material für das Feedback.",
      "D": "Die Kammer wertet ihn später bei der Zwischenprüfung als Teil der Prüfungsleistung aus."
    },
    "answer": "C",
    "explanation": "Strukturierte Beobachtung macht Verhalten und Leistung für das Feedbackgespräch konkret. Dadurch bleibt die Bewertung nachvollziehbar und weniger anfällig für Wahrnehmungsfehler.",
    "id": 514
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Eine Aufgabe soll den kognitiven Lernzielbereich auf der Ebene Anwenden ansprechen. Welcher Auftrag passt?",
    "options": {
      "A": "Nennen Sie die Formel für den Materialbedarf aus dem Gedächtnis.",
      "B": "Bewerten Sie, ob der Betrieb insgesamt zu viel Material verbraucht.",
      "C": "Erklären Sie mit eigenen Worten, was unter Materialbedarf verstanden wird.",
      "D": "Berechnen Sie mit der Formel den Materialbedarf für einen neuen Kundenauftrag."
    },
    "answer": "D",
    "explanation": "Anwenden bedeutet, Gelerntes in einer neuen konkreten Situation einzusetzen. Reines Wiedergeben liegt auf der Ebene Wissen, Erklären auf Verstehen und Bewerten auf einer höheren Stufe.",
    "id": 515
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Warum soll der Auszubildende bei einer Lern- und Arbeitsaufgabe möglichst viel selbst entscheiden dürfen?",
    "options": {
      "A": "Eigene Entscheidungen fördern Verantwortungsbewusstsein und nachhaltiges Lernen.",
      "B": "Weil der Ausbilder dadurch weniger Zeit für Betreuung und Anleitung einplanen muss",
      "C": "Weil Auszubildende dadurch früher als geplant zu Fachkräften werden",
      "D": "Weil das Berufsbildungsgesetz dies für jede Aufgabe ausdrücklich vorschreibt"
    },
    "answer": "A",
    "explanation": "Wer selbst plant und entscheidet, übernimmt Verantwortung für das Ergebnis und behält das Gelernte besser. Die rechtliche Verantwortung des Betriebs und der Ausbildungsplan bleiben unberührt.",
    "id": 516
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Auszubildender sagt: \"Ich weiß nicht, warum ich das alles tun soll.\" Welche Maßnahme steigert den Lernsinn einer Aufgabe?",
    "options": {
      "A": "Die Aufgabe in kleinere Schritte teilen, ohne den Zweck zu erklären",
      "B": "Auf die Prüfungsanforderungen der Kammer verweisen und die Aufgabe unverändert lassen",
      "C": "Dem Azubi eine leichtere Aufgabe geben, bis die Frage nicht mehr gestellt wird",
      "D": "Den Zusammenhang zwischen Aufgabe, Berufsalltag und Prüfung gemeinsam herstellen"
    },
    "answer": "D",
    "explanation": "Aufgaben wirken motivierend, wenn der Nutzen erkennbar ist. Eine Erklärung des Bezugs zum Beruf und zur Prüfung schafft Sinn, bloße Verweise auf Pflichten nicht.",
    "id": 517
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Der Ausbilder wählt für eine neue Aufgabe einen Auftrag aus, den Kunden tatsächlich bestellt haben. Was ist ein typischer Vorteil dieses Vorgehens?",
    "options": {
      "A": "Der Betrieb spart Betreuungszeit, weil der Kunde die Anleitung übernimmt",
      "B": "Hohe Motivation, weil das Ergebnis echten Nutzen hat und Verantwortung entsteht",
      "C": "Die Aufgabe verlangt weniger Fachwissen, weil der Kunde die Anforderungen vorgibt",
      "D": "Fehler sind ausgeschlossen, weil das Ergebnis vom Kunden kontrolliert wird"
    },
    "answer": "B",
    "explanation": "Echte Aufträge sind motivierend und bieten Realitätsbezug, bergen aber das Risiko von Fehlerfolgen. Deshalb ist Begleitung nötig, und Planung sowie Kontrolle bleiben wichtig.",
    "id": 518
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Was unterscheidet eine Lernaufgabe von einer Prüfungsaufgabe?",
    "options": {
      "A": "Die Lernaufgabe wird bewertet, die Prüfungsaufgabe dient vor allem dem Üben im Betrieb.",
      "B": "Die Lernaufgabe wird von der Kammer gestellt, die Prüfungsaufgabe vom Ausbildungsbetrieb.",
      "C": "Die Lernaufgabe prüft den Wissensstand zum Ausbildungsende, die Prüfungsaufgabe begleitet die Ausbildung.",
      "D": "Die Lernaufgabe unterstützt den Lernprozess, die Prüfungsaufgabe stellt den erreichten Stand fest."
    },
    "answer": "D",
    "explanation": "Lernaufgaben dienen der Förderung und dürfen Fehler zulassen, Prüfungsaufgaben messen Ergebnisse. Eine Vermischung führt zu Druck, der Lernen behindern kann.",
    "id": 519
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "In welchem Fall ist die Methode Lehrgespräch für eine Arbeitsaufgabe geeignet?",
    "options": {
      "A": "Wenn eine Tätigkeit vorgemacht und Schritt für Schritt nachgemacht werden soll",
      "B": "Wenn Fakten in kurzer Zeit an eine große Gruppe weitergegeben werden sollen",
      "C": "Wenn der Auszubildende ohne Vorwissen eine neue Fertigkeit selbstständig erlernen soll",
      "D": "Wenn Vorwissen vorhanden ist und Zusammenhänge im Gespräch gemeinsam erarbeitet werden sollen"
    },
    "answer": "D",
    "explanation": "Im Lehrgespräch führt der Ausbilder durch Fragen zu Einsichten, die auf Vorwissen aufbauen. Für motorische Fertigkeiten eignet sich eher die Vier-Stufen-Methode.",
    "id": 520
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Wie wirkt sich Unterforderung bei Lernaufgaben meist aus?",
    "options": {
      "A": "Sie steigert die Leistung, weil Erfolgserlebnisse sicher eintreten und Spaß machen.",
      "B": "Sie hat geringen Einfluss auf das Lernen, weil Aufgaben unterhalb des Leistungsstands leichter fallen.",
      "C": "Sie senkt Leistungsbereitschaft und Aufmerksamkeit und kann zu Fehlern durch Unkonzentriertheit führen.",
      "D": "Sie führt zu schnellerem Lernen, weil weniger neue Inhalte aufgenommen werden müssen."
    },
    "answer": "C",
    "explanation": "Zu leichte Aufgaben fordern nicht heraus und lassen Interesse sinken. Lernende wirken dann gelangweilt, und Nachlässigkeit nimmt zu.",
    "id": 521
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Ausbilder will die Zusammenarbeit mit der Berufsschule nutzen, um Lernaufgaben zu verbinden. Was kann er konkret tun?",
    "options": {
      "A": "Die Berufsschule um Zeugnisnoten bitten und diese als Grundlage für betriebliche Aufgaben nutzen",
      "B": "Betriebliche Aufgaben unabhängig vom Schulstoff planen, damit beide Lernorte klar getrennt bleiben und sich nicht überschneiden",
      "C": "Berufsschulthemen und Betriebsaufgaben zeitlich abstimmen und Aufgaben aus dem Unterricht im Betrieb vertiefen",
      "D": "Schulaufgaben im Betrieb von den Azubis selbstständig erledigen lassen, ohne Absprache mit der Lehrkraft"
    },
    "answer": "C",
    "explanation": "Eine Abstimmung zwischen Lernorten verknüpft Theorie und Praxis. Der Betrieb kann Aufgaben so legen, dass sie Unterrichtsinhalte anwenden und festigen.",
    "id": 522
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Der Ausbilder erkennt, dass ein Azubi bei einer Aufgabe Fehler macht, weil er die Reihenfolge der Schritte nicht beachtet. Welche Hilfe ist angemessen?",
    "options": {
      "A": "Den Azubi die Schritte auswendig lernen lassen und beim nächsten Mal erneut abfragen",
      "B": "Mehr Zeit für die Aufgabe einplanen und sonst nichts an der Anleitung ändern",
      "C": "Eine Checkliste oder einen Arbeitsablaufplan mit klaren Schritten bereitstellen",
      "D": "Die Aufgabe um weitere Schritte erweitern, damit die Reihenfolge besser verständlich wird"
    },
    "answer": "C",
    "explanation": "Checklisten und Ablaufpläne stützen den Lernenden, bis die Reihenfolge verinnerlicht ist. Auswendiges Aufsagen ohne Handlungsbezug oder Aufgabenabgabe lösen das Problem nicht.",
    "id": 523
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Betrieb will, dass Azubis gelegentlich selbst Aufgaben vorschlagen. Was fördert diese Beteiligung hauptsächlich?",
    "options": {
      "A": "Selbstverantwortung und Identifikation mit dem Lernprozess",
      "B": "Die Entlastung des Ausbilders von Planungsaufgaben im Betrieb",
      "C": "Eine schnellere Anpassung an die Anforderungen der Kammerprüfung",
      "D": "Eine Verlängerung der täglichen Arbeitszeit der Auszubildenden"
    },
    "answer": "A",
    "explanation": "Wer mitgestalten darf, fühlt sich verantwortlich und lernt aktiver. Der Betrieb prüft Vorschläge weiterhin auf Nutzen und Ausbildungsziel.",
    "id": 524
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Welche Aussage zu Arbeitsaufträgen im Handwerk trifft zu?",
    "options": {
      "A": "Sie ersetzen den Ausbildungsplan und richten sich nach der Auftragslage.",
      "B": "Sie müssen schriftlich erteilt werden und von der Kammer genehmigt sein.",
      "C": "Sie sollten Lernziele nennen, damit der Azubi weiß, was er dabei lernen soll.",
      "D": "Sie sind erst nach bestandener Zwischenprüfung für Auszubildende zulässig."
    },
    "answer": "C",
    "explanation": "Transparente Lernziele helfen dem Azubi, Aufgaben einzuordnen und das eigene Vorgehen zu steuern. Schriftlichkeit ist hilfreich, aber nicht zwingend.",
    "id": 525
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Eine Ausbilderin lässt Azubis nach einer Aufgabe in der Gruppe ihre Lösungen vergleichen. Welchen Nutzen hat das?",
    "options": {
      "A": "Die beste Lösung wird für die ganze Gruppe als verbindlich vorgeschrieben.",
      "B": "Die Gruppe ersetzt das Feedback des Ausbilders für die Auszubildenden.",
      "C": "Unterschiedliche Lösungswege werden sichtbar, und die Beteiligten lernen voneinander.",
      "D": "Es entsteht Konkurrenz unter den Beteiligten, die den Lernerfolg meistens senkt."
    },
    "answer": "C",
    "explanation": "Der Vergleich von Lösungen fördert Reflexion und gegenseitiges Lernen. Der Ausbilder ergänzt weiterhin Rückmeldungen und gibt Hinweise, wo mehrere Wege gleichwertig sind.",
    "id": 526
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Welche Bedeutung hat die Lernzielkontrolle am Ende einer Lernaufgabe?",
    "options": {
      "A": "Sie ist Aufgabe der Berufsschule und der Betrieb darf sie nicht durchführen.",
      "B": "Sie bestimmt die Zeugnisnote der Auszubildenden im Ausbildungsberuf endgültig.",
      "C": "Sie zeigt, ob das angestrebte Lernziel erreicht wurde und welche Folgeschritte nötig sind.",
      "D": "Sie dient dem Nachweis gegenüber der Kammer, dass die Aufgabe erledigt wurde."
    },
    "answer": "C",
    "explanation": "Eine Kontrolle am Ende liefert Informationen für Förderung und weitere Planung. Sie ist ein Teil der Ausbildung und nicht auf externe Vorgaben angewiesen.",
    "id": 527
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Ein Ausbilder will, dass der Azubi nach einer Aufgabe das Gelernte in eigenen Worten zusammenfasst. Welchen Zweck hat das?",
    "options": {
      "A": "Das Verständnis wird überprüft und das Wissen durch aktive Verarbeitung gefestigt.",
      "B": "Die Zusammenfassung ersetzt den schriftlichen Ausbildungsnachweis des Azubis.",
      "C": "Der Azubi soll damit Fachbegriffe für die Zwischenprüfung auswendig abrufen können.",
      "D": "Es entsteht Prüfungsdruck, der das Lernen des Azubis insgesamt beschleunigt."
    },
    "answer": "A",
    "explanation": "Wer Gelerntes selbst formuliert, ordnet es und erkennt Lücken. Der Ausbildungsnachweis hat eine eigene rechtliche Funktion und wird dadurch nicht ersetzt.",
    "id": 528
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Eine Azubi im dritten Jahr soll eine neue Mitarbeiterin einarbeiten. Welche Wirkung hat diese Aufgabe auf ihre eigene Kompetenz?",
    "options": {
      "A": "Sie entlastet sie von eigenen Aufgaben, weil sie zeitweise nicht mehr lernen muss.",
      "B": "Sie wirkt sich auf das Fachwissen aus, bringt für die Kommunikation aber keinen Gewinn.",
      "C": "Sie bringt wenig, weil Erklären für Auszubildende keine Verantwortung bedeutet.",
      "D": "Sie festigt Fachwissen und fördert Kommunikations- und Anleitungsfähigkeit."
    },
    "answer": "D",
    "explanation": "Lehren verlangt Ordnung und Verständnis des eigenen Wissens und trainiert Sozial- und Methodenkompetenz. Rechtlich bleibt der Ausbilder verantwortlich, der Azubi ist nur Helfer.",
    "id": 529
  },
  {
    "domain": "ha3_lernaufgaben",
    "question": "Welche Rolle sollte der Ausbilder bei einer offenen, projektartigen Lernaufgabe einnehmen?",
    "options": {
      "A": "Alleiniger Entscheider, der jeden Schritt vorgibt und korrigiert",
      "B": "Lernbegleiter, der berät, Fragen stellt und Rückmeldung gibt, ohne Lösungen vorzugeben",
      "C": "Kontrolleur, der den Zeitaufwand jedes Teilnehmers minutengenau erfasst",
      "D": "Unbeteiligter Beobachter, der erst nach der Abgabe wieder Kontakt aufnimmt"
    },
    "answer": "B",
    "explanation": "Bei offenen Aufgaben tritt der Ausbilder als Moderator und Berater auf. Zu viel Anleitung nimmt Selbstständigkeit, zu wenig Begleitung kann überfordern.",
    "id": 530
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder bringt einer Auszubildenden das Einrichten einer Drehmaschine mit der Vier-Stufen-Methode bei. Was folgt unmittelbar auf das Vormachen und Erklären?",
    "options": {
      "A": "Die Auszubildende erhält ein Übungsblatt und arbeitet ohne weitere Anleitung am Thema weiter.",
      "B": "Der Ausbilder prüft das Ergebnis und gibt die Abschlussnote der Unterweisung bekannt.",
      "C": "Der Ausbilder stellt das Lernziel vor und weckt das Interesse am Thema.",
      "D": "Die Auszubildende führt die Tätigkeit selbst aus und erklärt dabei jeden Schritt."
    },
    "answer": "D",
    "explanation": "Nach dem Vormachen kommt das Nachmachen und Erklärenlassen, weil der Ausbilder so Verständnis und Fehler sofort erkennt. Selbstständiges Üben folgt erst danach, und das Vorstellen des Lernziels gehört an den Anfang.",
    "id": 531
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "In welcher Stufe der Vier-Stufen-Methode wird das Vorwissen erfragt und die Lernmotivation geweckt?",
    "options": {
      "A": "In der zweiten Stufe, wenn der Ausbilder die Tätigkeit Schritt für Schritt zeigt.",
      "B": "In der dritten Stufe, wenn der Auszubildende die Tätigkeit erstmals selbst ausführt.",
      "C": "In der ersten Stufe, der Vorbereitung, noch bevor die Tätigkeit gezeigt wird.",
      "D": "In der vierten Stufe, wenn der Auszubildende die Tätigkeit selbstständig übt und festigt."
    },
    "answer": "C",
    "explanation": "Die Vorbereitung dient dazu, Lernziel, Vorwissen und Interesse zu klären. Beim Vormachen, Nachmachen und Üben steht jeweils schon die Tätigkeit selbst im Mittelpunkt.",
    "id": 532
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welches Merkmal kennzeichnet die Leittextmethode?",
    "options": {
      "A": "Auszubildende erarbeiten eine Aufgabe selbstständig anhand schriftlicher Leitfragen.",
      "B": "Der Ausbilder trägt den gesamten Lernstoff in einem durchgehenden Vortrag vor.",
      "C": "Die Auszubildenden übernehmen festgelegte Rollen und spielen eine Situation anschließend nach.",
      "D": "Eine Tätigkeit wird in vier festen Schritten vorgemacht und nachgemacht."
    },
    "answer": "A",
    "explanation": "Der Leittext führt mit Leitfragen durch die Phasen einer vollständigen Handlung und fördert selbstständiges Lernen. Vortrag, Rollenspiel und Vier-Stufen-Methode arbeiten nach anderen Prinzipien.",
    "id": 533
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Reihenfolge der Phasen entspricht der vollständigen Handlung bei einer Projektarbeit?",
    "options": {
      "A": "Planen, Ausführen, Informieren, Bewerten, Entscheiden, Kontrollieren",
      "B": "Entscheiden, Informieren, Ausführen, Planen, Bewerten, Kontrollieren",
      "C": "Informieren, Planen, Entscheiden, Ausführen, Kontrollieren, Bewerten",
      "D": "Ausführen, Kontrollieren, Informieren, Planen, Entscheiden, Bewerten"
    },
    "answer": "C",
    "explanation": "Eine vollständige Handlung beginnt mit der Informationsbeschaffung, dann folgen Planung und Entscheidung, danach Ausführung, Kontrolle und Bewertung. Jede andere Reihenfolge würde etwa ausführen, bevor geplant wurde.",
    "id": 534
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Im Einzelhandel lassen Ausbilder die Auszubildenden ein Reklamationsgespräch mit verteilten Rollen nachspielen. Welche Methode liegt vor?",
    "options": {
      "A": "Eine Fallstudie, bei der ein schriftlich vorliegender Fall analysiert wird.",
      "B": "Ein Lehrgespräch, in dem der Ausbilder durch Fragen das Gespräch steuert.",
      "C": "Ein Rollenspiel, bei dem Verhalten erprobt und gemeinsam ausgewertet wird.",
      "D": "Ein Leittext, der das Thema durch schriftliche Fragen erschließt."
    },
    "answer": "C",
    "explanation": "Beim Rollenspiel übernehmen Teilnehmer Rollen, erproben Verhalten und werten es aus. Fallstudie, Lehrgespräch und Leittext arbeiten nicht mit verteilten Rollen.",
    "id": 535
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Worin unterscheidet sich eine Fallstudie typischerweise von einem Planspiel?",
    "options": {
      "A": "Die Fallstudie übt Verhalten im Kundengespräch, das Planspiel das Ausfüllen von Formularen.",
      "B": "Die Fallstudie ist ein Test mit Antwortauswahl, das Planspiel ein freies Gespräch.",
      "C": "Die Fallstudie analysiert einen vorgegebenen Fall, das Planspiel simuliert Entscheidungen in Runden.",
      "D": "Die Fallstudie behandelt Probleme aus der Vergangenheit, das Planspiel Fragen der Zukunft."
    },
    "answer": "C",
    "explanation": "Bei der Fallstudie wird ein beschriebener Fall bearbeitet und beurteilt. Beim Planspiel treffen die Teilnehmer Entscheidungen, deren Folgen sich im Spielverlauf zeigen.",
    "id": 536
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder will im Lehrgespräch das Denken der Auszubildenden anregen. Welche Fragen eignen sich dafür besonders?",
    "options": {
      "A": "Geschlossene Fragen, die sich mit Ja oder Nein beantworten lassen.",
      "B": "Offene Fragen, die eine Antwort mit eigener Begründung verlangen.",
      "C": "Suggestivfragen, die die gewünschte Antwort bereits im Satz vorgeben.",
      "D": "Rhetorische Fragen, auf die keine Antwort erwartet wird."
    },
    "answer": "B",
    "explanation": "Offene Fragen verlangen eigene Überlegungen und sprachliche Formulierung. Geschlossene und suggestive Fragen lenken zu stark, rhetorische Fragen laden nicht zum Antworten ein.",
    "id": 537
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Beim Brainstorming sammelt eine Gruppe Ideen zur Gestaltung eines Azubi-Tages. Welche Regel gilt in der Sammelphase?",
    "options": {
      "A": "Ideen, die sofort umsetzbar sind, werden aufgeschrieben.",
      "B": "Alle Ideen werden zunächst ohne Bewertung und Kritik notiert.",
      "C": "Der Ausbilder streicht ungeeignete Vorschläge direkt von der Liste.",
      "D": "Eine Idee wird sofort ausführlich diskutiert, bevor die nächste kommt."
    },
    "answer": "B",
    "explanation": "In der Sammelphase zählt Menge und Freiheit der Ideen, die Bewertung folgt erst später. Frühe Kritik würde die Kreativität bremsen.",
    "id": 538
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Wofür eignet sich eine Mindmap im Ausbildungsalltag besonders?",
    "options": {
      "A": "Um Messwerte als Kurvendiagramm darzustellen und Trends zu berechnen.",
      "B": "Um Zusammenhänge als verzweigte Struktur mit Schlüsselwörtern darzustellen.",
      "C": "Um Arbeitsschritte in fester zeitlicher Reihenfolge mit Zuständigkeiten zu planen.",
      "D": "Um eine Tätigkeit in vier festen Stufen am Arbeitsplatz einzuüben."
    },
    "answer": "B",
    "explanation": "Eine Mindmap ordnet ein zentrales Thema in Ästen und Schlüsselwörtern und macht Zusammenhänge sichtbar. Für wörtliche Dokumentation oder Einübung ist sie nicht gedacht.",
    "id": 539
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Bei der Kartenabfrage nach der Metaplan-Technik schreiben Auszubildende ihre Antworten auf Karten. Welchen Vorteil bietet das Verfahren?",
    "options": {
      "A": "Der Ausbilder sieht sofort, wer mit der Antwort richtig liegt.",
      "B": "Die Gruppe kann Antworten ohne Moderation sammeln, und es entstehen keine Doppelungen.",
      "C": "Auch zurückhaltende Teilnehmer bringen sich ein, und die Karten lassen sich ordnen.",
      "D": "Jeder muss seine Antwort im Plenum begründen, bevor die Karte aufgehängt wird."
    },
    "answer": "C",
    "explanation": "Die schriftliche Abfrage beteiligt alle, und die Karten können anschließend gruppiert und diskutiert werden. Eine Bewertung geschieht dabei nicht automatisch.",
    "id": 540
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Voraussetzung sollte bei Gruppenarbeit erfüllt sein, damit sie Lernerfolg bringt?",
    "options": {
      "A": "Die Aufgabe bleibt bewusst offen, damit die Gruppe eigene Ziele festlegt.",
      "B": "Der Ausbilder bleibt anwesend und greift bei den Beiträgen laufend ein.",
      "C": "Die Gruppen werden nach Leistung zusammengestellt, damit sich alle gleich fordern.",
      "D": "Die Aufgabe ist klar, die Zeit begrenzt und das Ergebnis wird vorgestellt."
    },
    "answer": "D",
    "explanation": "Klare Aufgaben, ein Zeitrahmen und eine Ergebnispräsentation sind die Grundlage für zielgerichtete Gruppenarbeit. Vage Aufträge und ständiges Eingreifen behindern selbstständiges Arbeiten.",
    "id": 541
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder gibt einer Auszubildenden den schriftlichen Auftrag, ein Angebot für einen echten Kunden zu erstellen, und stellt dafür Unterlagen bereit. Welche Methode liegt vor?",
    "options": {
      "A": "Ein Rollenspiel, bei dem der Kunde von einem Kollegen oder einer Kollegin gespielt wird.",
      "B": "Ein Lernauftrag, der eine betriebliche Aufgabe als Lerngelegenheit nutzt.",
      "C": "Eine Brainstorming-Runde zur Sammlung von Ideen für das Angebot.",
      "D": "Eine Unterweisung, bei der der Ausbilder die Tätigkeit am Arbeitsplatz Schritt für Schritt vorführt."
    },
    "answer": "B",
    "explanation": "Beim Lernauftrag lernt die Auszubildende an einer realen Aufgabe aus dem Betrieb. Rollenspiel, Brainstorming und Vortrag arbeiten nicht mit einem echten Kundenauftrag.",
    "id": 542
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Eine Übungsfirma im kaufmännischen Bereich bildet Betriebsabläufe nach. Was ist ihr wichtigster Lernvorteil?",
    "options": {
      "A": "Sie bietet Kundenkontakt mit echter Haftung, sodass Fehler zu Kosten für den Betrieb führen.",
      "B": "Sie bringt dem Betrieb unmittelbaren Umsatz durch echte Verkäufe an Kunden.",
      "C": "Auszubildende erleben Geschäftsprozesse ohne Risiko für echte Kunden und Kosten.",
      "D": "Sie bereitet Auszubildende auf die schriftliche Prüfung vor, praktische Abläufe bleiben außen vor."
    },
    "answer": "C",
    "explanation": "Eine Übungsfirma simuliert Abläufe, sodass Fehler ohne wirtschaftliche Folgen bleiben. Sie ersetzt weder Prüfungen noch erzielt sie echte Umsätze.",
    "id": 543
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Auszubildende durchlaufen im Stationenlernen mehrere Arbeitsplätze mit je eigener Aufgabe. Was ist ein Vorteil?",
    "options": {
      "A": "Alle arbeiten gleichzeitig am gleichen Platz und tauschen erst am Ende die Ergebnisse.",
      "B": "Der Ausbilder gibt jeder Station im Plenum vor, welches Tempo einzuhalten ist.",
      "C": "Die Reihenfolge der Stationen darf von den Teilnehmern nicht verändert werden.",
      "D": "Sie arbeiten im eigenen Tempo und bearbeiten verschiedene Inhalte parallel."
    },
    "answer": "D",
    "explanation": "Beim Stationenlernen bearbeiten Lernende Stationen selbstständig und im eigenen Tempo. Die Vorbereitung durch den Ausbilder bleibt allerdings nötig.",
    "id": 544
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Auszubildender im dritten Lehrjahr erklärt einem Neuling die Handhabung des Messschiebers. Wovon profitiert er selbst besonders?",
    "options": {
      "A": "Er gewinnt Zeit für eigene Aufgaben, weil der Neuling vieles bereits kennt.",
      "B": "Er festigt sein Wissen, weil Erklären Verständnislücken sichtbar macht.",
      "C": "Er erwirbt dadurch die Ausbildereignung nach der Ausbilder-Eignungsverordnung.",
      "D": "Er wird in der Abschlussprüfung besser bewertet, weil er Erfahrung zeigt."
    },
    "answer": "B",
    "explanation": "Wer erklärt, muss den Stoff ordnen und merkt, was er selbst noch nicht sicher weiß. Das stärkt das Lernen und verleiht keine Ausbildereignung.",
    "id": 545
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welches Lernziel ist ein Feinziel?",
    "options": {
      "A": "Der Auszubildende entwickelt Verantwortungsbewusstsein im täglichen Umgang mit Messzeug.",
      "B": "Der Auszubildende beherrscht die Fertigungsmesstechnik im Beruf.",
      "C": "Der Auszubildende liest an einer Mikrometerschraube einen Messwert auf 0,01 mm ab.",
      "D": "Der Auszubildende kennt die Aufgaben der Qualitätssicherung im Betrieb."
    },
    "answer": "C",
    "explanation": "Ein Feinziel beschreibt ein konkretes, überprüfbares Verhalten wie das genaue Ablesen eines Messwerts. Die übrigen Formulierungen sind allgemeiner und entsprechen eher Richt- oder Grobzielen.",
    "id": 546
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welches Verhalten gehört zum kognitiven Lernzielbereich?",
    "options": {
      "A": "Die Auszubildende nennt die fünf Sicherheitsregeln für elektrische Anlagen.",
      "B": "Die Auszubildende schweißt eine Naht mit gleichmäßiger Handführung.",
      "C": "Die Auszubildende zeigt Hilfsbereitschaft gegenüber neuen Kollegen.",
      "D": "Die Auszubildende bleibt auch unter Zeitdruck freundlich zum Kunden im Verkauf."
    },
    "answer": "A",
    "explanation": "Kognitive Lernziele betreffen Wissen und Denken, etwa das Nennen von Regeln. Das Schweißen ist psychomotorisch, Hilfsbereitschaft und Freundlichkeit sind affektiv.",
    "id": 547
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welches Lernziel ordnet man dem psychomotorischen Bereich zu?",
    "options": {
      "A": "Der Auszubildende erläutert den Aufbau einer Bilanz.",
      "B": "Der Auszubildende vertritt im Team seine Meinung respektvoll.",
      "C": "Der Auszubildende begründet die Wahl eines Werkstoffs schriftlich in einem Bericht.",
      "D": "Der Auszubildende feilt ein Werkstück maßhaltig auf 0,1 mm Genauigkeit."
    },
    "answer": "D",
    "explanation": "Psychomotorische Lernziele betreffen motorische Fertigkeiten wie Feilen. Erläutern und Begründen sind kognitiv, respektvolles Auftreten ist affektiv.",
    "id": 548
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welches Lernziel gehört in den affektiven Bereich?",
    "options": {
      "A": "Die Auszubildende hält freiwillig Ordnung und achtet auf Sauberkeit.",
      "B": "Die Auszubildende berechnet den Materialbedarf für einen größeren Auftrag genau.",
      "C": "Die Auszubildende bedient die Kreissäge nach Unterweisung sicher.",
      "D": "Die Auszubildende benennt die Bauteile eines Getriebes korrekt."
    },
    "answer": "A",
    "explanation": "Affektive Lernziele betreffen Haltungen, Werte und Einstellungen wie Ordnungssinn. Berechnen und Benennen sind kognitiv, das sichere Bedienen einer Maschine ist psychomotorisch.",
    "id": 549
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Formulierung erfüllt die Anforderungen an ein überprüfbares Lernziel am besten?",
    "options": {
      "A": "Der Auszubildende soll das Ausfüllen von Frachtbriefen verstehen und schätzen.",
      "B": "Der Auszubildende macht sich mit den Frachtpapieren im Betrieb vertraut.",
      "C": "Der Auszubildende erhält einen Überblick über das Speditionswesen und die Abläufe.",
      "D": "Der Auszubildende füllt den Frachtbrief anhand einer Vorlage fehlerfrei in zehn Minuten aus."
    },
    "answer": "D",
    "explanation": "Ein gutes Lernziel nennt Verhalten, Bedingungen und Beurteilungsmaßstab. Verben wie verstehen, vertraut machen oder Überblick erhalten lassen sich nicht überprüfen.",
    "id": 550
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Eine Auszubildende kann Störungen an einer Anlage nicht nur beschreiben, sondern selbstständig eingrenzen und beheben. Welche Lernzielstufe ist erreicht?",
    "options": {
      "A": "Reproduzieren, weil sie Gelerntes unverändert wiedergibt.",
      "B": "Wahrnehmen, weil sie Signale an der Anlage bemerkt.",
      "C": "Kennen, weil sie die Anlagenteile benennen kann.",
      "D": "Anwenden bis Problemlösen, da sie Wissen auf Neues überträgt."
    },
    "answer": "D",
    "explanation": "Wer Störungen selbstständig eingrenzt und behebt, wendet Wissen in neuen Situationen an. Reines Kennen oder Wiedergeben bleibt auf niedrigeren Stufen.",
    "id": 551
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Methode eignet sich besonders, um eine neue manuelle Fertigkeit wie das Löten zu vermitteln?",
    "options": {
      "A": "Ein Merkblatt mit Lötverfahren, das die Auszubildenden vorab durcharbeiten.",
      "B": "Die Vier-Stufen-Methode mit Vormachen, Nachmachen und Üben.",
      "C": "Eine reine Gruppendiskussion über Lötverfahren.",
      "D": "Ein Fachbuchkapitel zum Selbststudium ohne praktische Übung."
    },
    "answer": "B",
    "explanation": "Manuelle Fertigkeiten werden durch Zeigen, Nachmachen und Üben erworben. Vortrag, Diskussion und Lesen allein vermitteln nur Wissen.",
    "id": 552
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder will zwölf Auszubildende über die neue Hausordnung informieren und anschließend darüber sprechen. Welches Medium passt dafür am besten?",
    "options": {
      "A": "Ein Beamer mit wenigen übersichtlichen Folien und Gespräch.",
      "B": "Ein Handout, das die Hausordnung zusammenfasst, ohne weitere Besprechung.",
      "C": "Eine Einzelunterweisung am Arbeitsplatz jedes Auszubildenden.",
      "D": "Eine Podiumsdiskussion mit der Geschäftsleitung ohne Vorbereitung."
    },
    "answer": "A",
    "explanation": "Für eine Gruppe von zwölf Personen eignet sich eine übersichtliche Präsentation, die Raum fürs Gespräch lässt. Ein bloßer Aushang oder ein überlanges Video erreicht die Zielgruppe weniger gut.",
    "id": 553
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welchen Vorteil hat ein Flipchart im Unterricht?",
    "options": {
      "A": "Es spielt Bewegtbilder in hoher Qualität im Raum ab.",
      "B": "Es lässt sich vorab beschriften und ersetzt damit das Gespräch mit der Gruppe.",
      "C": "Es speichert Texte und stellt sie in einer Lernplattform bereit.",
      "D": "Ergebnisse entstehen vor der Gruppe und bleiben sichtbar."
    },
    "answer": "D",
    "explanation": "Ein Flipchart hält entstehende Ergebnisse sichtbar fest und lässt sich später wieder aufrufen. Bewegtbilder und automatische Speicherung bietet es nicht.",
    "id": 554
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Wofür wird eine Pinnwand typischerweise eingesetzt?",
    "options": {
      "A": "Zum Sammeln, Ordnen und Gruppieren von Karten der Teilnehmer.",
      "B": "Zum Projizieren von Folien bei abgedunkeltem Raum für die Gruppe.",
      "C": "Zur Dokumentation der Ergebnisse als Ausdruck für die Kammer.",
      "D": "Zur Weitergabe von Dateien an die Teilnehmer nach der Unterweisung."
    },
    "answer": "A",
    "explanation": "Die Pinnwand dient dem Sammeln und Ordnen von Karten, etwa bei Metaplan-Verfahren. Mit Video, Auswertung oder Datenspeicherung hat sie nichts zu tun.",
    "id": 555
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welcher Grundsatz sollte für ein gut lesbares Tafelbild beachtet werden?",
    "options": {
      "A": "Wenige Stichworte in gut lesbarer Schrift, klar gegliedert.",
      "B": "Ganze Sätze als Fließtext, damit alle Details erkennbar sind.",
      "C": "Zahlreiche Farben und Symbole, die den Blick lenken sollen.",
      "D": "Das Bild wird vorab fertiggestellt und bleibt bis zum Ende abgedeckt."
    },
    "answer": "A",
    "explanation": "Ein Tafelbild wirkt durch Kürze, Struktur und Lesbarkeit. Überladene oder unsystematisch gestaltete Bilder lenken eher ab.",
    "id": 556
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Arbeitsblatt als Lückentext wird am Ende einer Unterweisung eingesetzt. Welchen Zweck erfüllt es vor allem?",
    "options": {
      "A": "Es ersetzt die praktische Übung, wenn dafür keine Zeit bleibt.",
      "B": "Es dient der Einführung neuer Inhalte ohne Erklärung.",
      "C": "Es festigt die Inhalte und zeigt, was verstanden wurde.",
      "D": "Es dient der Beurteilung der Handschrift und Rechtschreibung."
    },
    "answer": "C",
    "explanation": "Ein Lückentext sichert das Gelernte und gibt Rückmeldung über den Lernstand. Neue Inhalte werden dadurch nicht eingeführt, und eine Prüfung ersetzt er nicht.",
    "id": 557
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Erklärvideo zeigt die Einrichtung einer CNC-Fräsmaschine. Wann ist sein Einsatz besonders sinnvoll?",
    "options": {
      "A": "Als Ersatz für die Praxisphase an der Maschine, weil das Zuschauen genügt.",
      "B": "Zur Vorbereitung oder Wiederholung, da Abläufe im eigenen Tempo mehrfach ansehbar sind.",
      "C": "Wenn im Betrieb gerade kein Ausbilder anwesend ist und die Zeit fehlt.",
      "D": "Zur Bewertung des Auszubildenden, weil Abläufe gleichmäßig dargestellt werden."
    },
    "answer": "B",
    "explanation": "Videos eignen sich zum Vorbereiten und Wiederholen, ersetzen aber die praktische Übung nicht. Beurteilen sollen sie den Auszubildenden nicht.",
    "id": 558
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Was versteht man unter Blended Learning?",
    "options": {
      "A": "Die Verbindung von Präsenzlernen und digitalen Lernformen.",
      "B": "Das Lernen mit Lernenden unterschiedlicher Jahrgänge.",
      "C": "Das Lernen mit einer Mischung aus Theorie und Praxis im Betrieb.",
      "D": "Das Mischen von Lernmethoden innerhalb einer einzigen Unterrichtsstunde."
    },
    "answer": "A",
    "explanation": "Blended Learning kombiniert Präsenzphasen und digitale Elemente, etwa Lernplattform oder Lernvideos. Reine Online-Formate und die Ausbildung in zwei Betrieben sind etwas anderes.",
    "id": 559
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Eine Ausbildungsabteilung stellt Lernmaterial auf einer Lernplattform bereit. Welcher Vorteil ist realistisch?",
    "options": {
      "A": "Die Auszubildenden lernen dadurch schneller als in der Praxis.",
      "B": "Die Lernplattform ersetzt die Ausbildungsnachweise gegenüber der Kammer.",
      "C": "Die Betreuung durch den Ausbilder wird stark verringert.",
      "D": "Material ist zeit- und ortsunabhängig abrufbar und wiederholbar."
    },
    "answer": "D",
    "explanation": "Lernplattformen erlauben jederzeitigen Zugriff, ersetzen aber weder Betreuung noch Berufsschule. Datenschutz bleibt trotzdem zu beachten.",
    "id": 560
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Der Ausbilder hält ohne Unterbrechung 40 Minuten lang einen Vortrag. Welches Problem ist dabei am wahrscheinlichsten?",
    "options": {
      "A": "Die Aufmerksamkeit sinkt, und die Beteiligung bleibt gering.",
      "B": "Die Auszubildenden erwerben praktische Fertigkeiten durch Zuhören.",
      "C": "Die Zuhörer behalten den Stoff besser, weil keine Rückfragen stören.",
      "D": "Die Auszubildenden verlernen praktische Abläufe, die sie zuvor beherrschten."
    },
    "answer": "A",
    "explanation": "Lange Vorträge ohne Aktivierung lassen die Konzentration schnell sinken. Praktische Fertigkeiten entstehen so nicht.",
    "id": 561
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welcher Gedanke steckt hinter dem Prinzip der vollständigen Handlung?",
    "options": {
      "A": "Auszubildende führen die Aufgabe aus, Planung und Kontrolle übernimmt der Ausbilder.",
      "B": "Auszubildende planen die Aufgabe, der Ausbilder führt sie aus.",
      "C": "Auszubildende durchlaufen eine Aufgabe von der Planung bis zur Bewertung.",
      "D": "Auszubildende wiederholen eine Aufgabe, bis sie fehlerfrei gelingt."
    },
    "answer": "C",
    "explanation": "Eine vollständige Handlung umfasst Planen, Durchführen und Kontrollieren und fördert selbstständiges Handeln. Teilschritte ohne Planung und Kontrolle sind unvollständig.",
    "id": 562
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Aussage beschreibt handlungsorientiertes Lernen richtig?",
    "options": {
      "A": "Lernen erfolgt durch Zuhören im Vortrag und durch Mitschreiben.",
      "B": "Lernen erfolgt durch eigenes Tun an praxisnahen Aufgaben und Reflexion.",
      "C": "Lernen erfolgt durch Beobachten des Ausbilders ohne eigene Handlung.",
      "D": "Lernen erfolgt durch das Auswendiglernen von Gesetzestexten."
    },
    "answer": "B",
    "explanation": "Handlungsorientierung heißt, Wissen und Können an praxisnahen Aufgaben selbst anzuwenden und darüber nachzudenken. Reines Zuhören oder Auswendiglernen genügt dafür nicht.",
    "id": 563
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder baut eine Unterweisung vom Einfachen zum Schwierigen auf. Welchen Lehrgrundsatz wendet er an?",
    "options": {
      "A": "Den Grundsatz der Stufung nach steigender Schwierigkeit.",
      "B": "Den Grundsatz der Wiederholung vor der Erklärung.",
      "C": "Den Grundsatz der Lebensnähe vor dem Fachbezug.",
      "D": "Den Grundsatz der Selbsttätigkeit durch den Auszubildenden."
    },
    "answer": "A",
    "explanation": "Ein sinnvoller Aufbau geht vom Leichten zum Schweren und vom Bekannten zum Neuen. Zufällige Reihenfolge und Verzicht auf Wiederholung stützen den Lernerfolg nicht.",
    "id": 564
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Was bedeutet der Grundsatz, vom Bekannten zum Unbekannten zu lehren?",
    "options": {
      "A": "Neues wird an vorhandenes Wissen der Auszubildenden angeknüpft.",
      "B": "Der Ausbilder beginnt mit dem Schwierigsten, damit Bekanntes leichter fällt.",
      "C": "Das Wissen der Auszubildenden wird vorab in einem Test abgefragt.",
      "D": "Neues wird aus dem Fachbuch erklärt, bevor praktische Beispiele folgen."
    },
    "answer": "A",
    "explanation": "Das Anknüpfen an Vorwissen erleichtert das Verstehen neuer Inhalte. Es bedeutet nicht, Bekanntes auszulassen.",
    "id": 565
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Warum werden Lerninhalte besser behalten, wenn sie kurz nach dem ersten Lernen wiederholt werden?",
    "options": {
      "A": "Weil das Gedächtnis beim ersten Lernen Informationen endgültig speichert.",
      "B": "Weil Wiederholung die Lernzeit verlängert und dadurch das Interesse stärkt.",
      "C": "Weil Vergessen anfangs schnell verläuft und frühe Wiederholung es bremst.",
      "D": "Weil das Vergessen nach der ersten Wiederholung beendet ist."
    },
    "answer": "C",
    "explanation": "Nach dem ersten Lernen wird zunächst viel vergessen, frühe Wiederholungen sichern die Inhalte im Gedächtnis. Altersgrenzen gibt es dafür nicht.",
    "id": 566
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Warum sollten in einer Unterweisung mehrere Sinneskanäle angesprochen werden?",
    "options": {
      "A": "Weil sich damit auf Wiederholungen im Anschluss verzichten lässt.",
      "B": "Weil Lerntypen feststehen und jeder Kanal einem Typ zugeordnet wird.",
      "C": "Weil dann das Lernziel im Verlauf flexibel angepasst werden darf.",
      "D": "Weil Inhalte besser haften, wenn man sieht, hört und ausprobiert."
    },
    "answer": "D",
    "explanation": "Das Zusammenspiel mehrerer Sinne vertieft das Lernen. Lernziele bleiben trotzdem nötig, und Vorlieben unterscheiden sich von Person zu Person.",
    "id": 567
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Was gehört zum Abschluss einer geplanten Unterweisung?",
    "options": {
      "A": "Eine Benotung der Unterweisung für die Personalakte.",
      "B": "Eine Beurteilung der Persönlichkeit des Auszubildenden.",
      "C": "Eine Lernerfolgskontrolle zum Lernziel und eine Rückmeldung.",
      "D": "Eine Meldung der Ergebnisse an die Berufsschule."
    },
    "answer": "C",
    "explanation": "Zum Abschluss wird geprüft, ob das Lernziel erreicht wurde, und die Auszubildenden erhalten Rückmeldung. Persönlichkeitsurteile und die Weitergabe an alle Kollegen gehören nicht dazu.",
    "id": 568
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Rückmeldung unterstützt die Übungsphase am besten?",
    "options": {
      "A": "Eine Gesamtbewertung am Ende der gesamten Übungsphase.",
      "B": "Zurückhaltung, damit der Auszubildende Fehler selbst entdeckt.",
      "C": "Zeitnahe, konkrete Hinweise zu Gelungenem und zu Verbesserungen.",
      "D": "Ein Vergleich mit dem Durchschnitt der Gruppe in der Auswertung."
    },
    "answer": "C",
    "explanation": "Konkretes, zeitnahes Feedback zeigt Stärken und Verbesserungsmöglichkeiten. Pauschale Kritik, Schweigen oder öffentlicher Vergleich helfen dem Lernen nicht.",
    "id": 569
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein erfahrener Auszubildender betreut als Ausbildungspate neue Kollegen. Was ist ein typischer Nutzen?",
    "options": {
      "A": "Neue Auszubildende finden schneller Anschluss, und Fragen werden niedrigschwellig geklärt.",
      "B": "Der Ausbilder wird von der fachlichen Anleitung entlastet, weil der Pate die Unterweisung übernimmt.",
      "C": "Der Pate beurteilt die neuen Auszubildenden und gibt die Bewertung an die Kammer weiter.",
      "D": "Der Pate haftet gegenüber den neuen Auszubildenden für Fehler im Ausbildungsplan."
    },
    "answer": "A",
    "explanation": "Patenschaften erleichtern Einstieg und Austausch. Die Verantwortung von Ausbildendem und Ausbilder bleibt bestehen.",
    "id": 570
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder macht im Betrieb Fotos vom Arbeitsplatz einer Auszubildenden für sein Lernmaterial, auf denen sie erkennbar ist. Was ist zu beachten?",
    "options": {
      "A": "Meist ist ihre Einwilligung nötig, bei Minderjährigen auch die der Eltern.",
      "B": "Fotos sind im Betrieb ohne Zustimmung erlaubt, wenn sie dem Unterricht dienen.",
      "C": "Die Zustimmung des Betriebsrats reicht für die Veröffentlichung aus.",
      "D": "Die Zustimmung der Berufsschule genügt für die Verwendung im Seminar."
    },
    "answer": "A",
    "explanation": "Personenbezogene Fotos fallen unter den Datenschutz, daher ist meist eine Einwilligung nötig, bei Jugendlichen unter 18 auch von den Eltern. Betriebsrat oder Berufsschule können sie nicht ersetzen.",
    "id": 571
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Der Ausbilder kopiert für sein Seminar ganze Kapitel eines Fachbuchs und verteilt sie. Welches Problem kann entstehen?",
    "options": {
      "A": "Es entsteht kein rechtliches Risiko, wenn es sich um Lernmaterial handelt.",
      "B": "Es kann das Urheberrecht verletzen, wenn zulässige Grenzen überschritten werden.",
      "C": "Es verstößt gegen das Jugendarbeitsschutzgesetz bei Minderjährigen.",
      "D": "Es ist mit Genehmigung der Industrie- und Handelskammer erlaubt."
    },
    "answer": "B",
    "explanation": "Das Vervielfältigen größerer Werkteile kann das Urheberrecht verletzen, auch zu Lehrzwecken. Mit JArbSchG oder Kammergenehmigung hat das nichts zu tun.",
    "id": 572
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Nach welchem Kriterium sollten Medien für eine Unterweisung vor allem ausgewählt werden?",
    "options": {
      "A": "Nach den Kosten des Mediums und dem Aufwand für die Beschaffung.",
      "B": "Nach der Verfügbarkeit im Betrieb und der Vorbereitungszeit.",
      "C": "Nach Lernziel, Zielgruppe, Inhalt und Rahmenbedingungen.",
      "D": "Nach der Zahl der Teilnehmer und dem Alter des Mediums."
    },
    "answer": "C",
    "explanation": "Medien sollen das Lernziel und die Gruppe unterstützen und im Raum einsetzbar sein. Preis oder Vorliebe allein sind keine ausreichenden Kriterien.",
    "id": 573
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Worin besteht der Unterschied zwischen einem Lehrgespräch und einem Vortrag?",
    "options": {
      "A": "Im Lehrgespräch entwickeln beide Seiten den Inhalt durch Fragen und Antworten.",
      "B": "Im Lehrgespräch gibt der Ausbilder den Inhalt vor, im Vortrag entwickelt ihn die Gruppe.",
      "C": "Das Lehrgespräch dient der Bewertung, der Vortrag der Wissensvermittlung.",
      "D": "Das Lehrgespräch eignet sich für große Gruppen, der Vortrag für Einzelunterweisung."
    },
    "answer": "A",
    "explanation": "Das Lehrgespräch lebt vom Dialog, der Vortrag ist eine einseitige Darstellung. Die anderen Unterscheidungen treffen nicht zu.",
    "id": 574
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Frage ist eine Suggestivfrage?",
    "options": {
      "A": "Welche Vorteile und Nachteile sehen Sie bei dieser Lösung?",
      "B": "Sie sehen doch ein, dass diese Lösung die einzig richtige ist, oder?",
      "C": "Wie würden Sie an dieser Stelle weiter vorgehen und warum?",
      "D": "Was fällt Ihnen an dem Ergebnis auf der Zeichnung besonders auf und was nicht?"
    },
    "answer": "B",
    "explanation": "Eine Suggestivfrage legt die gewünschte Antwort nahe. Die übrigen Fragen sind offen und lassen eigene Antworten zu.",
    "id": 575
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Der Ausbilder fragt nach einer Erklärung: Was habe ich Ihnen gerade zum Anziehdrehmoment gesagt? Welche Funktion hat diese Frage?",
    "options": {
      "A": "Sie dient der Einleitung eines neuen Themas und weckt Interesse.",
      "B": "Sie dient als Kontrollfrage zur Überprüfung des Verständnisses.",
      "C": "Sie ist eine Impulsfrage, die zu neuen Ideen anregen soll.",
      "D": "Sie ist eine Suggestivfrage, die die gewünschte Antwort vorgibt."
    },
    "answer": "B",
    "explanation": "Mit einer Kontrollfrage prüft der Ausbilder, ob die Inhalte angekommen sind. Bloßstellen ist keine zulässige Absicht.",
    "id": 576
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder will bei Auszubildenden mehr Einfühlungsvermögen im Kundenkontakt fördern. Welche Methode passt am besten?",
    "options": {
      "A": "Ein reiner Frontalvortrag über verschiedene Kundentypen im Verkauf.",
      "B": "Ein Lückentext zu Fachbegriffen im Verkauf.",
      "C": "Eine Mindmap zu den Produkten des Betriebs.",
      "D": "Ein Rollenspiel mit anschließender Auswertung."
    },
    "answer": "D",
    "explanation": "Einstellungen und Verhalten lassen sich am besten im Rollenspiel erproben und reflektieren. Vortrag und Lückentext vermitteln vor allem Wissen.",
    "id": 577
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welches Merkmal gehört zu einem Lernvertrag im selbstgesteuerten Lernen?",
    "options": {
      "A": "Er enthält Prüfungsfragen, die der Auszubildende selbst beantworten muss.",
      "B": "Er legt die Vergütung und Urlaubstage für die Lernphase fest.",
      "C": "Er wird bei der zuständigen Stelle als Prüfungsunterlage zur Abschlussprüfung eingereicht.",
      "D": "Beide vereinbaren Ziele, Zeitrahmen und Unterstützung für eine Lernphase."
    },
    "answer": "D",
    "explanation": "Ein Lernvertrag hält gemeinsam vereinbarte Ziele und Absprachen fest. Er ersetzt weder den Ausbildungsvertrag noch ist er eine Prüfungsunterlage.",
    "id": 578
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Auszubildender führt ein Lerntagebuch über seine Fortschritte. Was ist der wichtigste pädagogische Nutzen?",
    "options": {
      "A": "Es dient dem Ausbilder zur Leistungsbewertung für das Zeugnis.",
      "B": "Er reflektiert sein eigenes Lernen und erkennt Stärken und Lücken.",
      "C": "Es dient der Kontrolle der Arbeitszeiten der Auszubildenden.",
      "D": "Es wird vom Betrieb für die Meldung an die Kammer ausgewertet."
    },
    "answer": "B",
    "explanation": "Ein Lerntagebuch fördert Selbstreflexion. Es ersetzt weder den Ausbildungsnachweis noch Feedbackgespräche.",
    "id": 579
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Industrieelektriker übt Fehlersuche an einem Simulator mit eingebauten Störungen. Welcher Vorteil überwiegt?",
    "options": {
      "A": "Er zeigt Abläufe, die später im Betrieb nicht vorkommen.",
      "B": "Er senkt die Materialkosten, bringt aber keinen Lerngewinn.",
      "C": "Er kann seltene oder gefährliche Situationen gefahrlos üben.",
      "D": "Er bewertet die Leistung der Auszubildenden für die Zwischenprüfung."
    },
    "answer": "C",
    "explanation": "Simulationen erlauben gefahrloses Üben, ersetzen aber die reale Praxis nicht. Einweisung bleibt weiterhin notwendig.",
    "id": 580
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Eine Betriebserkundung bei einem Zulieferer ist für Auszubildende vorgesehen. Was gehört zu einer guten Vorbereitung?",
    "options": {
      "A": "Eine Gruppeneinteilung nach Leistung und eine Anreise ohne weitere Vorbereitung.",
      "B": "Das Ausfüllen eines Fragebogens durch den Zulieferer vorab.",
      "C": "Eine Prüfung des Zulieferers auf Eignung als künftiger Ausbildungsbetrieb.",
      "D": "Klare Beobachtungsaufträge und eine Nachbesprechung der Ergebnisse."
    },
    "answer": "D",
    "explanation": "Beobachtungsaufträge und Auswertung machen eine Erkundung zur Lernsituation. Ohne Ziel und Absprache bleibt sie ein Ausflug.",
    "id": 581
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder führt im Labor ein Experiment vor, bei dem die Auszubildenden die Ursache einer Messabweichung finden sollen. Welche Methode wird genutzt?",
    "options": {
      "A": "Entdeckendes Lernen durch ein Experiment mit Auswertung.",
      "B": "Ein Lückentext zum Auswendiglernen der Fachbegriffe.",
      "C": "Fallstudie mit schriftlich vorgegebenem Ergebnis.",
      "D": "Ein Vortrag des Ausbilders mit anschließender Fragerunde."
    },
    "answer": "A",
    "explanation": "Beim Experiment erkunden Lernende Zusammenhänge selbst und werten die Beobachtungen aus. Lückentext und Vortrag leisten das nicht.",
    "id": 582
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Eine Auszubildende präsentiert ihrer Gruppe eine selbst erstellte Arbeitsanleitung. Welche Kompetenz wird vor allem gestärkt?",
    "options": {
      "A": "Fachkompetenz, weil vor allem Fachwissen abgefragt wird.",
      "B": "Sozial- und Methodenkompetenz durch Strukturieren und Präsentieren.",
      "C": "Selbstkompetenz im Sinne von Pünktlichkeit und Ordnungssinn.",
      "D": "Personalkompetenz im Sinne von Führungsaufgaben im Betrieb."
    },
    "answer": "B",
    "explanation": "Präsentieren stärkt Struktur, Ausdruck und Selbstvertrauen. Berechtigungen oder Vergütung ergeben sich daraus nicht.",
    "id": 583
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Warum ist eine Zielgruppenanalyse vor der Planung einer Unterweisung sinnvoll?",
    "options": {
      "A": "Weil sie die Zahl der Teilnehmer für die Kammer festlegt.",
      "B": "Weil Alter, Vorwissen und Voraussetzungen die Methodenwahl bestimmen.",
      "C": "Weil sie die Wahl der Methode für alle Gruppen gleich festlegt.",
      "D": "Weil sie der Auswahl der Bewerber für den Betrieb dient."
    },
    "answer": "B",
    "explanation": "Methoden und Medien müssen zu den Voraussetzungen der Gruppe passen. Die Analyse ersetzt keine Lernziele und ist keine Meldepflicht.",
    "id": 584
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Auszubildender mit Sehbeeinträchtigung soll an einer Unterweisung teilnehmen. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Größere Schrift bereitstellen und Inhalte mündlich erläutern.",
      "B": "Ihm die Unterweisung in Textform und ohne Erläuterung geben.",
      "C": "Die Lernziele für ihn senken, damit die Unterweisung schneller endet.",
      "D": "Kleingedruckte Arbeitsblätter ohne Erläuterung austeilen."
    },
    "answer": "A",
    "explanation": "Hilfen wie größere Schrift und mündliche Erklärung ermöglichen Teilhabe. Ausschluss oder Kürzen der Inhalte wäre unangemessen.",
    "id": 585
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Auszubildende üben in einem überbetrieblichen Lehrgang Fertigkeiten, die der Betrieb nicht abdecken kann. Was bezweckt das?",
    "options": {
      "A": "Es verkürzt die Ausbildung um ein Jahr bei guter Leistung.",
      "B": "Es ersetzt den Berufsschulunterricht in den betroffenen Fächern.",
      "C": "Es sichert, dass alle vorgesehenen Inhalte vermittelt werden.",
      "D": "Es erleichtert den Wechsel in einen anderen Betrieb."
    },
    "answer": "C",
    "explanation": "Überbetriebliche Unterweisung ergänzt die betriebliche Ausbildung dort, wo Inhalte fehlen. Sie verkürzt die Zeit nicht und ersetzt die Schule nicht.",
    "id": 586
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "In einem Quiz mit Punktesystem und Rangliste lernen Auszubildende Fachbegriffe. Welche Gefahr besteht bei Gamification?",
    "options": {
      "A": "Die Lernenden verlieren das Interesse an den Inhalten, weil Punkte im Mittelpunkt stehen.",
      "B": "Das Verfahren ersetzt die Beurteilung durch den Ausbilder.",
      "C": "Der Wettbewerb kann schwächere Lernende demotivieren, wenn er überwiegt.",
      "D": "Das Verfahren lässt sich nicht mit Feedback verbinden und bleibt wirkungslos."
    },
    "answer": "C",
    "explanation": "Spielerische Elemente motivieren, können aber bei zu starkem Wettbewerb entmutigen. Ein Verbot oder Altersgrenzen gibt es nicht.",
    "id": 587
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Lernzirkel besteht aus gleichwertigen Stationen, die in beliebiger Reihenfolge bearbeitet werden. Was unterscheidet ihn vom Lernen an Stationen mit festem Pfad?",
    "options": {
      "A": "Die Stationen müssen von den Auszubildenden gleichzeitig und gemeinsam bearbeitet werden.",
      "B": "Ein Lernzirkel verlangt, dass jede Station von einem Ausbilder betreut wird.",
      "C": "Die Reihenfolge der Stationen ist frei wählbar, weil sie nicht aufeinander aufbauen.",
      "D": "Er wird von den Auszubildenden gemeinsam im Plenum Station für Station durchlaufen."
    },
    "answer": "C",
    "explanation": "Beim Lernzirkel stehen die Stationen nebeneinander und bauen nicht aufeinander auf. Eine feste Reihenfolge ist dort nicht nötig.",
    "id": 588
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Formulierung beschreibt ein Grobziel?",
    "options": {
      "A": "Die Auszubildende notiert zwei Kundenangaben sorgfältig auf dem Auftragsformular.",
      "B": "Die Auszubildende nennt drei Pflichtangaben einer Rechnung.",
      "C": "Die Auszubildende rundet einen Betrag auf zwei Nachkommastellen.",
      "D": "Die Auszubildende beherrscht die Annahme und Bearbeitung von Kundenaufträgen."
    },
    "answer": "D",
    "explanation": "Grobziele beschreiben umfassende Kompetenzen eines Ausbildungsabschnitts. Die übrigen Beispiele sind konkrete, überprüfbare Feinziele.",
    "id": 589
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Das Richtziel Verantwortungsbewusstsein im Umgang mit Kundendaten soll erreicht werden. Was ist ein sinnvolles Feinziel dazu?",
    "options": {
      "A": "Die Auszubildende erwirbt ein Bewusstsein für den Datenschutz im Beruf.",
      "B": "Die Auszubildende wird zu einer verantwortungsvollen Persönlichkeit.",
      "C": "Die Auszubildende versteht Datenschutz als wichtiges Thema im Betrieb.",
      "D": "Die Auszubildende nennt drei Datenschutzregeln und wendet sie im Kundengespräch an."
    },
    "answer": "D",
    "explanation": "Ein Feinziel konkretisiert das Richtziel mit überprüfbarem Verhalten. Die übrigen Aussagen bleiben allgemein und lassen sich nicht messen.",
    "id": 590
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Bei der Vier-Stufen-Methode macht die Auszubildende im Nachmachen einen Fehler. Wie reagiert der Ausbilder richtig?",
    "options": {
      "A": "Er bricht ab und beginnt mit dem Vormachen neu.",
      "B": "Er lässt sie erklären, korrigiert ruhig und wiederholen.",
      "C": "Er greift sofort ein und führt die Tätigkeit selbst aus.",
      "D": "Er übergeht den Fehler, damit sie nicht entmutigt wird."
    },
    "answer": "B",
    "explanation": "Fehler im Nachmachen werden sofort besprochen und korrigiert, bis die Tätigkeit sicher gelingt. Übergehen oder Abbrechen hilft nicht weiter.",
    "id": 591
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Anforderung gilt für das Vormachen in der zweiten Stufe der Vier-Stufen-Methode?",
    "options": {
      "A": "Er betont Schlüsselstellen und begründet wichtige Schritte beim Zeigen.",
      "B": "Er führt die Tätigkeit schnell vor, um bei der Unterweisung Zeit zu sparen.",
      "C": "Er führt sie ohne Worte und ohne Erklärung an den Schlüsselstellen vor.",
      "D": "Er zeigt das Endergebnis und erklärt den Arbeitsablauf nicht."
    },
    "answer": "A",
    "explanation": "Beim Vormachen sind Schlüsselpunkte und Begründungen entscheidend, damit Auszubildende Ablauf und Sinn verstehen. Zu schnelles oder wortloses Zeigen schadet dem Lernen.",
    "id": 592
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Vor einer Unterweisung kontrolliert der Ausbilder, ob Werkzeug, Material und Raum bereit sind. Was bewirkt das?",
    "options": {
      "A": "Es macht die Planung der Lernziele und der Methoden für die Unterweisung überflüssig.",
      "B": "Die Unterweisung läuft ohne Unterbrechungen, und die Aufmerksamkeit bleibt beim Lernziel.",
      "C": "Es ersetzt die Unterweisung selbst, wenn die Auszubildenden alles sehen können.",
      "D": "Es entlastet den Betrieb von der Aufsichtspflicht gegenüber den Auszubildenden."
    },
    "answer": "B",
    "explanation": "Gute Vorbereitung vermeidet Störungen und hält die Aufmerksamkeit beim Lernziel. Lernziele und Aufsichtspflicht bleiben bestehen.",
    "id": 593
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Eine Gruppe wirkt lustlos, weil dieselbe Methode wiederholt eingesetzt wird. Welche Maßnahme ist am sinnvollsten?",
    "options": {
      "A": "Die Gruppe auffordern, mehr Eigeninitiative zu zeigen, und die Methode beibehalten.",
      "B": "Die Lernkontrollen verschärfen, um die Motivation zu erhöhen.",
      "C": "Methoden variieren und handlungsorientierte Aufgaben stärker einsetzen.",
      "D": "Die Dauer der Unterweisung verdoppeln, um den Stoff zu vertiefen."
    },
    "answer": "C",
    "explanation": "Methodenwechsel und mehr eigenes Tun erhöhen Motivation und Aufmerksamkeit. Tadel oder längere Dauer ändern die Ursache nicht.",
    "id": 594
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Auszubildende bearbeiten in Partnerarbeit zunächst allein eine Frage, tauschen sich dann zu zweit aus und berichten danach im Plenum. Worin liegt der Vorteil?",
    "options": {
      "A": "Die Auszubildenden arbeiten sofort in der Gruppe, ohne Einzelphase.",
      "B": "Jeder denkt zuerst selbst nach, und der Austausch verbessert die Ergebnisse.",
      "C": "Der Ausbilder gibt die Lösung nach der Einzelarbeit direkt vor.",
      "D": "Die Ergebnisse werden zuerst im Plenum gesammelt und danach in Paaren vertieft."
    },
    "answer": "B",
    "explanation": "Das gestufte Verfahren aktiviert alle und führt über den Austausch zu besseren Ergebnissen. Auswertung und Plenum bleiben Teil des Ablaufs.",
    "id": 595
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Wann ist eine Unterweisung im Sinne einer Arbeitsunterweisung am Arbeitsplatz besonders geeignet?",
    "options": {
      "A": "Wenn theoretische Hintergründe vermittelt werden sollen.",
      "B": "Wenn mehrere Auszubildende gleichzeitig dieselbe Theorie lernen sollen.",
      "C": "Wenn ein Vortrag vor einer großen Gruppe gehalten werden soll.",
      "D": "Wenn eine Arbeitsaufgabe mit realen Werkzeugen erlernt werden soll."
    },
    "answer": "D",
    "explanation": "Am Arbeitsplatz lernt man Tätigkeiten unter realen Bedingungen. Für reine Theorie oder große Gruppen eignen sich andere Formen.",
    "id": 596
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder moderiert eine Reflexionsrunde zum abgeschlossenen Projekt. Was gehört zu seiner Rolle als Moderator?",
    "options": {
      "A": "Er bewertet die einzelnen Beiträge sofort mit einer Note.",
      "B": "Er spricht überwiegend selbst und gibt die Meinung vor.",
      "C": "Er strukturiert das Gespräch, achtet auf die Zeit und beteiligt alle.",
      "D": "Er fasst die Ergebnisse zusammen und gibt die Bewertung des Projekts vor."
    },
    "answer": "C",
    "explanation": "Ein Moderator strukturiert und beteiligt alle, ohne selbst das Gespräch zu dominieren. Noten und Meinungsvorgaben passen nicht zur Rolle.",
    "id": 597
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Auszubildende erhalten den Auftrag, in einer Juniorfirma Produkte zu entwickeln und zu verkaufen. Welche Methode wird hier verbunden?",
    "options": {
      "A": "Fallstudie mit schriftlich vorgegebenem Fall ohne Handlung.",
      "B": "Ein Lehrgespräch mit vorgegebenen Fragen und Testfragen.",
      "C": "Projektmethode mit realitätsnaher Handlung und Verantwortung.",
      "D": "Ein Planspiel in der Berufsschule ohne betrieblichen Bezug."
    },
    "answer": "C",
    "explanation": "Eine Juniorfirma verbindet Projektarbeit mit unternehmerischem Handeln. Frontalunterricht und Lückentext enthalten keine solche Handlung.",
    "id": 598
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Was bedeutet es, wenn ein Ausbilder Lernziele den Auszubildenden zu Beginn nennt?",
    "options": {
      "A": "Die Auszubildenden wissen, worauf es ankommt, und richten ihr Lernen aus.",
      "B": "Die Auszubildenden planen die Unterweisung und der Ausbilder greift nicht ein.",
      "C": "Der Ausbilder legt damit fest, wie die Prüfung der Kammer bewertet wird.",
      "D": "Die Auszubildenden können die Methode der Unterweisung selbst festlegen."
    },
    "answer": "A",
    "explanation": "Bekannte Lernziele geben Orientierung und fördern gezieltes Lernen. Eine Planung bleibt trotzdem nötig.",
    "id": 599
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welches Medium eignet sich am besten, um den Aufbau eines Zahnradgetriebes räumlich zu zeigen?",
    "options": {
      "A": "Ein Funktionsmodell oder aufgeschnittenes Original zum Anfassen.",
      "B": "Eine Explosionszeichnung auf Papier ohne Beschriftung der Teile.",
      "C": "Ein mündlicher Vortrag des Ausbilders ohne Anschauungsmaterial.",
      "D": "Ein Tabellenblatt mit den Zahlenwerten der Zahnräder."
    },
    "answer": "A",
    "explanation": "Räumliche Zusammenhänge erschließen sich am besten an einem begreifbaren Modell. Kleine Bilder, Vortrag und Zahlen allein bleiben abstrakt.",
    "id": 600
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Auszubildende sollen eine Idee für die Verbesserung der Arbeitsabläufe in Kleingruppen entwickeln und der Geschäftsleitung vorstellen. Welche Fähigkeit wird besonders gefördert?",
    "options": {
      "A": "Die Fähigkeit, Anweisungen widerspruchslos auszuführen.",
      "B": "Teamfähigkeit, Problemlösung und Präsentationskompetenz.",
      "C": "Das sichere Wiedergeben von Normen und Vorschriften aus dem Gedächtnis.",
      "D": "Handwerkliche Geschicklichkeit bei sich wiederholenden Arbeitsschritten."
    },
    "answer": "B",
    "explanation": "Gemeinsames Entwickeln und Präsentieren stärkt Team-, Problemlöse- und Präsentationsfähigkeit. Gehorsam und Auswendiglernen stehen nicht im Vordergrund.",
    "id": 601
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Der Ausbilder erlaubt den Auszubildenden, Aufgaben mit Smartphones im Betrieb zu recherchieren. Was ist zu klären?",
    "options": {
      "A": "Datenschutz, Betriebsgeheimnisse und Regeln für private Geräte.",
      "B": "Die Kosten für den Mobilfunkvertrag und die Akkulaufzeit der Geräte.",
      "C": "Die Zustimmung der Berufsschule zur Nutzung im Betrieb.",
      "D": "Die Genehmigung der Kammer vor der Nutzung der Geräte."
    },
    "answer": "A",
    "explanation": "Private Geräte im Betrieb werfen Fragen zu Datenschutz und Geheimhaltung auf, die geregelt sein sollten. Berufsschule oder Kammer sind hier nicht zuständig.",
    "id": 602
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Bei welchem Lernziel ist ein Rollenspiel weniger geeignet?",
    "options": {
      "A": "Beim Üben eines Reklamationsgesprächs mit einem Kunden.",
      "B": "Beim Erproben von Verhalten in einem Konflikt unter Kollegen.",
      "C": "Beim Üben eines Beratungsgesprächs am Telefon mit einem zögernden Neukunden.",
      "D": "Beim Einprägen einer genauen Handgriff-Reihenfolge an einer Maschine."
    },
    "answer": "D",
    "explanation": "Ein Rollenspiel eignet sich für soziale Situationen, nicht für das Einprägen genauer Handgriffe. Dafür passt die Vier-Stufen-Methode.",
    "id": 603
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Eine Auszubildende hat bei der Vier-Stufen-Methode die Tätigkeit sicher nachgemacht. Was folgt in der vierten Stufe?",
    "options": {
      "A": "Der Ausbilder macht die Tätigkeit noch einmal vor und erklärt jeden Schritt.",
      "B": "Der Ausbilder bereitet den Arbeitsplatz vor und nennt das Lernziel.",
      "C": "Sie führt die Tätigkeit unter laufender Anleitung Schritt für Schritt aus.",
      "D": "Sie übt selbstständig, der Ausbilder kontrolliert und gibt Rückmeldung."
    },
    "answer": "D",
    "explanation": "In der letzten Stufe festigt die Auszubildende die Tätigkeit durch selbstständiges Üben, der Ausbilder gibt Rückmeldung. Vorbereiten, Vormachen und angeleitetes Nachmachen sind frühere Stufen.",
    "id": 604
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder lässt die Gruppe zu Beginn ein Beispiel aus dem Alltag nennen, bevor er das Thema Preiskalkulation erklärt. Welches Prinzip wendet er an?",
    "options": {
      "A": "Anknüpfen an die Erfahrungswelt der Auszubildenden.",
      "B": "Einsatz einer Lernzielkontrolle am Ende der Einheit.",
      "C": "Vorwegnahme der Lösung durch einen fertigen Merksatz an der Tafel.",
      "D": "Differenzierung der Aufgaben nach dem Leistungsstand der Gruppe."
    },
    "answer": "A",
    "explanation": "Ein Alltagsbeispiel aktiviert Vorwissen und Motivation. Beispiele sind dabei erwünscht.",
    "id": 605
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welche Aussage zur Methodenvielfalt in der Ausbildung ist richtig?",
    "options": {
      "A": "Eine einzige Methode ist für alle Inhalte und Lernenden im Betrieb die beste Wahl.",
      "B": "Verschiedene Methoden sprechen unterschiedliche Lernende an und halten die Aufmerksamkeit.",
      "C": "Methoden sollen sich vor allem nach den Vorlieben des Ausbilders richten.",
      "D": "Ein Methodenwechsel ist erst in höheren Ausbildungsjahren und bei großen Gruppen sinnvoll."
    },
    "answer": "B",
    "explanation": "Abwechslung erhöht die Aufmerksamkeit und erreicht unterschiedliche Lernweisen. Die Auswahl richtet sich dabei nach dem Lernziel.",
    "id": 606
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Ein Ausbilder prüft, ob eine geplante Unterweisung dem Lernziel, dem Zeitrahmen und der Gruppe gerecht wird. Welche Phase des Ausbildungsprozesses ist das?",
    "options": {
      "A": "Die Durchführungsphase, in der die Unterweisung gehalten wird.",
      "B": "Die Auswertungsphase, in der das Ergebnis beurteilt wird.",
      "C": "Die Analysephase, in der der Ausbildungsbedarf ermittelt wird.",
      "D": "Die Planungsphase, in der alles aufeinander abgestimmt wird."
    },
    "answer": "D",
    "explanation": "Methode, Medien und Zeit werden in der Planung auf Lernziel und Gruppe abgestimmt. Analyse, Durchführung und Auswertung sind andere Phasen.",
    "id": 607
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Warum sollten Lehrinhalte in sinnvolle Portionen gegliedert werden?",
    "options": {
      "A": "Weil das Langzeitgedächtnis wenige Inhalte pro Stunde speichern kann.",
      "B": "Weil das Gedächtnis Gruppen von sieben Einheiten speichert.",
      "C": "Weil Unterweisungen sonst die vorgeschriebene Dauer überschreiten.",
      "D": "Weil das Arbeitsgedächtnis nur begrenzt viel Neues aufnimmt."
    },
    "answer": "D",
    "explanation": "Das Arbeitsgedächtnis ist begrenzt, daher helfen überschaubare Lerneinheiten. Das Gesetz schreibt keine Portionierung vor.",
    "id": 608
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Beim Einsatz eines Planspiels zur Lagerlogistik treffen die Auszubildenden in jeder Runde Bestellentscheidungen. Welcher Teil ist für den Lernerfolg unverzichtbar?",
    "options": {
      "A": "Die Vergabe von Preisen an die schnellste und erfolgreichste Gruppe.",
      "B": "Die Festlegung einer möglichst hohen Zahl an Runden.",
      "C": "Die Vorgabe eines einzigen richtigen Lösungswegs durch den Ausbilder.",
      "D": "Die gemeinsame Auswertung der Entscheidungen und Folgen."
    },
    "answer": "D",
    "explanation": "Erst die Reflexion macht aus dem Spiel Lernen. Preise für Tempo oder eine hohe Rundenzahl tragen nichts dazu bei.",
    "id": 609
  },
  {
    "domain": "ha3_methoden_medien",
    "question": "Welches Merkmal beschreibt eine gute Arbeitsanweisung auf einem Arbeitsblatt?",
    "options": {
      "A": "Sie ist möglichst kurz gehalten und nennt das Thema der Aufgabe.",
      "B": "Sie ist verständlich, enthält eine klare Aufgabe und nennt das erwartete Ergebnis.",
      "C": "Sie enthält lange verschachtelte Sätze, damit sie besonders präzise und fachlich wirkt.",
      "D": "Sie enthält viele Fachwörter ohne eine Erklärung der Begriffe am Rand."
    },
    "answer": "B",
    "explanation": "Klarheit und ein erkennbares Ziel machen eine Anweisung wirksam. Raten und Schachtelsätze erschweren das Lernen.",
    "id": 610
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Azubi Tom fällt in der Berufsschule plötzlich stark ab. Was ist der sinnvollste erste Schritt des Ausbilders?",
    "options": {
      "A": "Ein Gespräch führen und die Ursachen gemeinsam klären, bevor Maßnahmen gewählt werden",
      "B": "Sofort Nachhilfe organisieren, damit die Noten möglichst schnell wieder steigen",
      "C": "Die Eltern informieren und Konsequenzen für die nächste Arbeit androhen",
      "D": "Das Ausbildungsverhältnis in der Probezeit zur Sicherheit vorsorglich kündigen"
    },
    "answer": "A",
    "explanation": "Zuerst werden Ursachen erkundet, weil Maßnahmen nur dann passen. Voreilige Nachhilfe, Drohungen oder Kündigung gehen am Problem vorbei.",
    "id": 611
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Mia schreibt Berichte mit vielen Buchstabenverdrehungen, obwohl sie fachlich gut ist. Was liegt nahe?",
    "options": {
      "A": "Eine mögliche Lese-Rechtschreib-Schwäche, die fachlich abgeklärt werden sollte",
      "B": "Mangelnde Motivation, die man durch strengere Kontrolle beheben kann",
      "C": "Eine Rechenschwäche, die sich vor allem in Textaufgaben zeigt",
      "D": "Eine Konzentrationsstörung, die der Betrieb diagnostizieren darf"
    },
    "answer": "A",
    "explanation": "Auffällige Rechtschreibfehler bei guter Fachkompetenz sprechen für eine Teilleistungsstörung. Diagnostiziert wird sie von Fachleuten, nicht vom Ausbilder.",
    "id": 612
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Jan kommt mit Bruchrechnung und Dreisatz im Lagerbetrieb nicht zurecht, versteht aber sonst alles. Welche Störung kann dahinterstehen?",
    "options": {
      "A": "Eine Lese-Rechtschreib-Störung, die auch das Zahlenverständnis im Alltag betrifft",
      "B": "Eine Prüfungsangst, die bei Klausuren und schriftlichen Tests im Betrieb auftritt",
      "C": "Eine Rechenschwäche (Dyskalkulie), die eine gezielte Förderung erfordert",
      "D": "Eine Unterforderung, die durch schwierigere Aufgaben verschwindet"
    },
    "answer": "C",
    "explanation": "Isolierte Probleme beim Rechnen bei sonst unauffälligen Leistungen deuten auf Dyskalkulie. Dagegen helfen kleine Schritte und gezieltes Üben.",
    "id": 613
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi mit Hörbehinderung steht vor der Abschlussprüfung. Was ist nach dem BBiG möglich?",
    "options": {
      "A": "Die fachlichen Anforderungen werden gesenkt, damit er die Prüfung trotz seiner Hörbehinderung bestehen kann",
      "B": "Er wird von der Abschlussprüfung befreit und erhält stattdessen ein Zeugnis ohne Note vom Betrieb",
      "C": "Die zuständige Stelle kann Prüfungsbedingungen anpassen, etwa mehr Zeit oder Hilfsmittel, ohne die Anforderungen zu senken",
      "D": "Die Berufsschule legt die Prüfungsbedingungen anstelle der Kammer eigenständig fest und teilt sie mit"
    },
    "answer": "C",
    "explanation": "Der Nachteilsausgleich verändert die Bedingungen, nicht das Niveau. Zuständig dafür ist die Kammer als prüfende Stelle.",
    "id": 614
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Welche Hilfe bietet die Agentur für Arbeit Azubis mit Lernschwierigkeiten an?",
    "options": {
      "A": "Ausbildungsbegleitende Hilfen, zum Beispiel Stützunterricht und sozialpädagogische Begleitung",
      "B": "Die Einstiegsqualifizierung als betriebliches Langzeitpraktikum für Jugendliche vor Beginn der Ausbildung",
      "C": "Das Aufstiegs-BAföG für den Besuch zusätzlicher Lehrgänge nach Abschluss der Ausbildung",
      "D": "Die Berufsausbildungsvorbereitung mit Qualifizierungsbausteinen für Jugendliche ohne Ausbildungsplatz"
    },
    "answer": "A",
    "explanation": "Ausbildungsbegleitende Hilfen (abH) unterstützen Azubis während der Ausbildung mit Stützunterricht und Begleitung. Die anderen Angebote greifen vor oder nach der Ausbildung.",
    "id": 615
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Betrieb möchte einen Azubi mit Startproblemen nicht aufgeben. Welche Unterstützung gibt es durch Bildungsträger?",
    "options": {
      "A": "Das Berufsvorbereitungsjahr für Jugendliche ohne Ausbildungsvertrag an der Berufsschule",
      "B": "Die Meistervorbereitung für fachlich starke und erfahrene Mitarbeiter im Betrieb",
      "C": "Die Verlängerung der Probezeit durch die Kammer auf Antrag des Ausbildenden",
      "D": "Die Assistierte Ausbildung als individuelle Unterstützung für Azubi und Betrieb"
    },
    "answer": "D",
    "explanation": "Die Assistierte Ausbildung begleitet Azubi und Betrieb während der Ausbildung. Berufsvorbereitungsjahr und Meisterkurs betreffen andere Zielgruppen.",
    "id": 616
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi vergisst Fachbegriffe schnell wieder. Was sagt die Vergessenskurve von Ebbinghaus dazu?",
    "options": {
      "A": "Vergessen verläuft gleichmäßig, spätere Wiederholungen sind so wirksam wie frühe",
      "B": "Neuer Stoff wird nach einem Tag besser erinnert als direkt nach dem Lernen, weil das Gedächtnis ihn verfestigt",
      "C": "Vergessen tritt ein, wenn der Stoff beim ersten Lernen nicht richtig verstanden wurde",
      "D": "Ein großer Teil wird kurz nach dem Lernen vergessen, frühe Wiederholungen wirken daher besonders gut"
    },
    "answer": "D",
    "explanation": "Die Kurve fällt anfangs steil ab. Deshalb sollte der Ausbilder Inhalte bald und mehrfach wiederholen lassen.",
    "id": 617
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi lernt am Abend vor der Prüfung acht Stunden am Stück. Was spricht die Lernforschung dagegen?",
    "options": {
      "A": "Verteiltes Lernen mit Pausen führt zu besserem Behalten als massiertes Lernen",
      "B": "Langes Lernen am Stück stärkt das Langzeitgedächtnis zuverlässiger",
      "C": "Pausen zwischen den Lerneinheiten verhindern das Einprägen von Fachwissen und Begriffen",
      "D": "Das Lernen kurz vor der Prüfung bleibt am besten im Gedächtnis"
    },
    "answer": "A",
    "explanation": "Lernen in Portionen mit Pausen und Wiederholung verankert Inhalte besser. Die Vorstellung vom Pauken in einer Nacht ist ein verbreiteter Irrtum.",
    "id": 618
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Eine Kollegin sagt: 'Anna ist ein rein visueller Lerntyp, auditiv bringt es bei ihr nichts.' Wie ist das einzuordnen?",
    "options": {
      "A": "Die Aussage stimmt, deshalb sollte der Unterricht für Anna visuell gestaltet sein",
      "B": "Lerntypen sind genetisch festgelegt und lassen sich durch Unterricht nicht verändern",
      "C": "Lernende haben einen einzigen Sinn, über den sie Wissen aufnehmen und behalten können",
      "D": "Feste Lerntypen sind wissenschaftlich kaum belegt, das Ansprechen mehrerer Sinne ist trotzdem hilfreich"
    },
    "answer": "D",
    "explanation": "Das Lerntypenmodell ist umstritten. Abwechslungsreiche Methoden sprechen verschiedene Kanäle an und helfen allen Lernenden.",
    "id": 619
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Eine Azubi schaut dem Ausbilder zu, wie er ein Gerät einstellt, und macht es danach nach. Welche Lerntheorie beschreibt das?",
    "options": {
      "A": "Das Lernen am Modell nach Bandura",
      "B": "Die klassische Konditionierung nach Pawlow",
      "C": "Das operante Konditionieren nach Skinner",
      "D": "Die Lernpyramide nach Bloom und Anderson"
    },
    "answer": "A",
    "explanation": "Bandura beschreibt Lernen durch Beobachten und Nachahmen. Der Ausbilder wirkt dabei als Vorbild.",
    "id": 620
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi wird für saubere Arbeit gelobt und arbeitet danach öfter so. Welcher Lernmechanismus liegt vor?",
    "options": {
      "A": "Klassische Konditionierung durch Reizkopplung",
      "B": "Operantes Konditionieren durch positive Verstärkung",
      "C": "Lernen durch Einsicht ohne äußere Rückmeldung des Ausbilders",
      "D": "Lernen am Modell ohne eigenes Handeln des Azubis"
    },
    "answer": "B",
    "explanation": "Verhalten, das belohnt wird, tritt häufiger auf. Das nennt man operantes Konditionieren.",
    "id": 621
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Nach vielen Misserfolgen sagt Selin: 'Ich schaffe das sowieso nicht' und versucht nichts mehr. Wie heißt dieses Muster?",
    "options": {
      "A": "Selbstwirksamkeit nach Bandura",
      "B": "Ein Lernplateau nach Ebbinghaus",
      "C": "Pygmalion-Effekt nach Rosenthal und Jacobson",
      "D": "Erlernte Hilflosigkeit nach Seligman"
    },
    "answer": "D",
    "explanation": "Erlernte Hilflosigkeit entsteht, wenn Misserfolge als unabwendbar erlebt werden. Gegenmittel sind erreichbare Teilziele und Erfolgserlebnisse.",
    "id": 622
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Ausbilder traut dem Azubi Ben viel zu und gibt ihm anspruchsvolle Aufgaben. Ben verbessert sich deutlich. Welcher Effekt wirkt hier?",
    "options": {
      "A": "Der Halo-Effekt, bei dem ein Merkmal alles überstrahlt",
      "B": "Der Pygmalion-Effekt, bei dem hohe Erwartungen die Leistung steigern",
      "C": "Der Hierarchieeffekt, bei dem die Rangfolge im Betrieb die Bewertung prägt",
      "D": "Der Milde-Effekt, bei dem alle zu gut beurteilt werden"
    },
    "answer": "B",
    "explanation": "Erwartungen steuern Verhalten und Leistung. Halo-, Hierarchie- und Mildeeffekt sind dagegen Beurteilungsfehler.",
    "id": 623
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi glaubt fest daran, durch eigenes Üben schwierige Aufgaben zu meistern. Welches Konzept beschreibt das?",
    "options": {
      "A": "Erlernte Hilflosigkeit nach Seligman",
      "B": "Selbstwirksamkeitserwartung nach Bandura",
      "C": "Leistungsmotiv nach McClelland als Mangelmotiv",
      "D": "Misserfolgsorientierung nach Atkinson"
    },
    "answer": "B",
    "explanation": "Selbstwirksamkeit ist das Vertrauen in die eigene Fähigkeit, Anforderungen zu bewältigen. Sie fördert Ausdauer und Lernerfolg.",
    "id": 624
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Lara lernt Fachwissen, weil ihr der Beruf Spaß macht. Welche Motivationsform liegt vor?",
    "options": {
      "A": "Extrinsische Motivation durch Belohnung von außen",
      "B": "Hygienefaktor nach Herzberg ohne Motivationswirkung",
      "C": "Defizitmotivation nach Maslow zur Absicherung der Existenz",
      "D": "Intrinsische Motivation aus Interesse an der Sache selbst"
    },
    "answer": "D",
    "explanation": "Intrinsisch motiviert ist, wer aus Freude und Interesse handelt. Extrinsisch wäre Lernen für Noten oder Geld.",
    "id": 625
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein leistungsstarker Azubi langweilt sich und macht Flüchtigkeitsfehler. Was ist die passende Reaktion?",
    "options": {
      "A": "Die Aufgaben vereinfachen, damit er sicherer wird",
      "B": "Die Kontrolle verschärfen, damit künftig weniger Fehler passieren",
      "C": "Ihn in der Probezeit zur Arbeitsvermeidung abmahnen",
      "D": "Anspruchsvollere Aufgaben und mehr Verantwortung übertragen"
    },
    "answer": "D",
    "explanation": "Unterforderung führt zu Langeweile und Fehlern. Mehr Herausforderung und Verantwortung wirken motivierend.",
    "id": 626
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Vor jeder Prüfung bekommt Nadine Schweißausbrüche und Blackouts. Was hilft laut Lernberatung?",
    "options": {
      "A": "Die Prüfung verschieben, bis die Angst von selbst wieder verschwunden ist",
      "B": "Möglichst spät mit dem Lernen beginnen, damit weniger Zeit für Sorgen bleibt",
      "C": "Prüfungssituationen üben, einen Lernplan nutzen und Entspannungstechniken lernen",
      "D": "Auf Beruhigungsmittel setzen, die der Betrieb vor der Prüfung besorgt"
    },
    "answer": "C",
    "explanation": "Hilfreich sind Simulationen, ein gestufter Lernplan und Entspannung. Vermeidung verstärkt Angst, und Medikamente gehören in ärztliche Hand.",
    "id": 627
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi übt seit Wochen die Handgriffe, kommt aber nicht voran. Wie ist diese Phase einzuordnen?",
    "options": {
      "A": "Als Beweis, dass der Azubi für den Beruf ungeeignet ist",
      "B": "Als Hinweis auf eine bestehende Lese-Rechtschreib-Schwäche",
      "C": "Als Ergebnis der Vergessenskurve, die sich nicht beeinflussen lässt",
      "D": "Als Lernplateau, das normal ist und kein Zeichen mangelnder Eignung"
    },
    "answer": "D",
    "explanation": "Im Lernverlauf gibt es Phasen ohne sichtbaren Fortschritt. Ermutigung und neue Übungsformen helfen weiter.",
    "id": 628
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi hat eine neue Software gelernt, tippt aber aus Gewohnheit noch die Befehle der alten. Welches Phänomen ist das?",
    "options": {
      "A": "Proaktive Hemmung, weil früher Gelerntes das neue Lernen stört",
      "B": "Retroaktive Hemmung, weil Neues das früher Gelernte verdrängt",
      "C": "Positiver Transfer, weil alte Muster den Neuerwerb erleichtern",
      "D": "Lernplateau, weil die Lernkurve vorübergehend stagniert"
    },
    "answer": "A",
    "explanation": "Beim Stören des Neuen durch das Alte spricht man von proaktiver Hemmung. Retroaktiv wirkt es in die Gegenrichtung.",
    "id": 629
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Eine Auszubildende nutzt Wissen aus dem Kassensystem beim Erlernen der Warenwirtschaft erfolgreich. Wie heißt dieser Effekt?",
    "options": {
      "A": "Negativer Transfer durch Störung bereits früher gelernter Lerninhalte",
      "B": "Retroaktive Hemmung durch Überlagerung älterer Inhalte",
      "C": "Positiver Transfer von gelernten Inhalten auf neue Aufgaben",
      "D": "Lernplateau durch Stagnation im weiteren Lernverlauf"
    },
    "answer": "C",
    "explanation": "Wenn früheres Wissen neues Lernen erleichtert, spricht man von positivem Transfer. Ausbilder fördern ihn durch Ähnlichkeit der Aufgaben.",
    "id": 630
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Ausbilder erklärt in 20 Minuten zwölf neue Fachbegriffe auf einmal. Warum ist das lernpsychologisch ungünstig?",
    "options": {
      "A": "Das Langzeitgedächtnis kann pro Tag fünf neue Begriffe speichern, mehr verfällt",
      "B": "Das Arbeitsgedächtnis fasst nur wenige Einheiten gleichzeitig, Stoff sollte in kleine Portionen gegliedert werden",
      "C": "Fachbegriffe sollten im Betrieb nicht mündlich vermittelt werden, sondern in schriftlicher Form",
      "D": "Begriffe mit Bildern können im Gedächtnis gespeichert werden, Begriffe ohne Bilder dagegen nicht"
    },
    "answer": "B",
    "explanation": "Die Kapazität des Arbeitsgedächtnisses ist begrenzt. Portionierung und Wiederholung entlasten es.",
    "id": 631
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Welche Technik nutzt eine Eselsbrücke wie das Aufzählen von Merkwörtern?",
    "options": {
      "A": "Eine Lernzielkontrolle, die das Wissen am Ende einer Unterweisung überprüft und bewertet",
      "B": "Eine Mnemotechnik, die Merkstoff mit bekannten Bildern oder Wörtern verknüpft",
      "C": "Eine Konditionierung, die ein Verhalten durch Belohnung verstärkt",
      "D": "Eine Metaplan-Technik zur Sammlung und Ordnung von Gruppenideen"
    },
    "answer": "B",
    "explanation": "Eselsbrücken und die Loci-Methode sind Mnemotechniken. Sie unterstützen das Einprägen durch Verknüpfung.",
    "id": 632
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Eine Azubi verbindet neue Fachbegriffe mit Beispielen aus ihrem Betriebsalltag. Welche Lernstrategie wendet sie an?",
    "options": {
      "A": "Elaboration, also das Verknüpfen von Neuem mit vorhandenem Wissen",
      "B": "Wiederholungsstrategie durch wiederholtes und systematisches Auswendiglernen",
      "C": "Organisationsstrategie durch das Anlegen einer Lernkartei",
      "D": "Kontrollstrategie durch das Überwachen des Lernfortschritts"
    },
    "answer": "A",
    "explanation": "Bei Elaboration wird Neues mit Vorwissen und Beispielen verbunden, was das Verstehen und Behalten verbessert.",
    "id": 633
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi wählt entweder sehr leichte oder unmöglich schwere Aufgaben, um nicht zu scheitern. Welche Haltung zeigt er?",
    "options": {
      "A": "Erfolgsorientierung, die mittlere Schwierigkeiten bevorzugt",
      "B": "Intrinsische Motivation, bei der alle Aufgaben als gleich wichtig bewertet werden",
      "C": "Hohe Selbstwirksamkeit, die auf einen sicheren Erfolg setzt",
      "D": "Misserfolgsorientierung, die vor allem Fehlschläge vermeiden will"
    },
    "answer": "D",
    "explanation": "Misserfolgsorientierte wählen extreme Schwierigkeiten, weil ein Scheitern dann weniger an ihnen liegt. Erfolgsorientierte bevorzugen mittlere Aufgaben.",
    "id": 634
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Welche Frage im Lernberatungsgespräch ist eine offene Frage?",
    "options": {
      "A": "Lernen Sie derzeit ausreichend für die Berufsschule?",
      "B": "Was genau fällt Ihnen beim Lernen derzeit am schwersten?",
      "C": "Haben Sie Ihre Hausaufgaben für die Berufsschule gemacht?",
      "D": "Möchten Sie das Lernen lieber morgens oder abends üben?"
    },
    "answer": "B",
    "explanation": "Offene Fragen beginnen mit einem W-Wort und lassen ausführliche Antworten zu. Die anderen Fragen lassen sich knapp beantworten oder engen ein.",
    "id": 635
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Welche Formulierung ist eine Ich-Botschaft?",
    "options": {
      "A": "Ich mache mir Sorgen, weil ich in deinen Berichten viele Fehler sehe",
      "B": "Du bist unkonzentriert und schluderst bei den Berichten",
      "C": "Man sollte Berichte nicht so ungenau schreiben, das lernt man früh im Beruf",
      "D": "Warum klappt das bei dir nicht, obwohl die anderen es können?"
    },
    "answer": "A",
    "explanation": "Eine Ich-Botschaft beschreibt Beobachtung und eigenes Empfinden, ohne den anderen anzugreifen. Die übrigen Sätze enthalten Vorwürfe oder Vergleiche.",
    "id": 636
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Der 16-jährige Azubi Emre hat anhaltende Lernprobleme. Wie lassen sich die Erziehungsberechtigten einbinden?",
    "options": {
      "A": "Sie müssen nicht einbezogen werden, da sie nach Vertragsabschluss keine Rolle mehr spielen",
      "B": "Ohne Emres Wissen, damit er im Gespräch mit dem Ausbilder offen bleibt",
      "C": "Über die Kammer, die das Gespräch mit den Eltern führen muss",
      "D": "Mit Wissen des Azubis in Gespräche einbeziehen, wenn es der Förderung dient"
    },
    "answer": "D",
    "explanation": "Bei Minderjährigen sind Eltern wichtige Partner. Offenheit gegenüber dem Azubi erhält das Vertrauen.",
    "id": 637
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Ausbilder will den Lernstand einer Auszubildenden mit der Berufsschule abgleichen. Was ist sinnvoll?",
    "options": {
      "A": "Die Schule schriftlich über die Fehler der Auszubildenden im Betrieb informieren",
      "B": "Mit der Klassenlehrkraft Kontakt aufnehmen und Beobachtungen austauschen",
      "C": "Berufsschulnoten als nicht relevant für die Betriebspraxis ansehen",
      "D": "Auf den Elternabend warten, weil dort der Austausch vorgesehen ist"
    },
    "answer": "B",
    "explanation": "Lernortkooperation bedeutet gegenseitigen Austausch über Stärken und Schwächen. So lassen sich Fördermaßnahmen abstimmen.",
    "id": 638
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ausbilderin und Azubi wollen vereinbaren, wie die Rechenschwäche verringert wird. Welches Ziel ist am besten formuliert?",
    "options": {
      "A": "Der Azubi soll im Rechnen im Laufe der Ausbildung insgesamt besser werden",
      "B": "Der Azubi bemüht sich ab sofort stärker um die Mathematik",
      "C": "Bis Ende März löst der Azubi fünf Dreisatzaufgaben pro Woche fehlerfrei",
      "D": "Der Azubi lernt mehr, sobald er im Alltag Zeit dafür findet"
    },
    "answer": "C",
    "explanation": "Ein gutes Ziel ist konkret, messbar und terminiert. Allgemeine Absichten lassen sich nicht überprüfen.",
    "id": 639
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Nach acht Wochen Förderung wurde der Förderplan umgesetzt. Was folgt als nächster Schritt?",
    "options": {
      "A": "Den Förderplan archivieren und den Fall abschließen",
      "B": "Den Erfolg überprüfen und die Maßnahmen bei Bedarf anpassen",
      "C": "Die Maßnahmen unverändert um acht weitere Wochen verlängern.",
      "D": "Die Kammer um eine Bescheinigung für den Azubi bitten"
    },
    "answer": "B",
    "explanation": "Förderung ist ein Kreislauf aus Beobachten, Planen, Umsetzen und Überprüfen. Ohne Auswertung bleibt offen, ob die Maßnahme wirkte.",
    "id": 640
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi ist im Unterricht unruhig und leicht ablenkbar. Die Mutter vermutet ADHS. Wie verhält sich der Ausbilder richtig?",
    "options": {
      "A": "Er stellt die Diagnose selbst und passt den Ausbildungsplan eigenmächtig an, ohne vorher die Eltern zu informieren",
      "B": "Er ignoriert die Hinweise, weil Ablenkbarkeit bei Jugendlichen normal ist und sich auswächst",
      "C": "Er schafft Struktur, beobachtet und rät bei Verdacht zur ärztlichen Abklärung, ohne selbst zu diagnostizieren",
      "D": "Er meldet den Verdacht an die Kammer, die dann ein Gutachten erstellt und den Plan anpasst"
    },
    "answer": "C",
    "explanation": "Eine Diagnose stellen nur Ärzte oder Psychologen. Der Ausbilder kann durch klare Strukturen und Pausen unterstützen und Hilfe empfehlen.",
    "id": 641
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Die Auszubildende Aylin spricht Deutsch als Zweitsprache und versteht Fachtexte schlecht. Was hilft?",
    "options": {
      "A": "Fachbegriffe im Betrieb vermeiden und Aufgaben ohne Text stellen, damit keine Sprachprobleme mehr auftreten und alle mitkommen",
      "B": "Einen Sprachkurs verlangen, bevor die Ausbildung fortgesetzt wird, und den Betrieb vorerst entlasten",
      "C": "Ein Fachglossar, einfache Sprache in Unterweisungen und gegebenenfalls ausbildungsbegleitende Hilfen mit Sprachförderung",
      "D": "Die Prüfungsanforderungen an ihre Sprachkenntnisse anpassen und die Fachtexte gesondert vereinfachen"
    },
    "answer": "C",
    "explanation": "Sprachförderung gehört zu den möglichen Hilfen. Fachwortschatz muss erlernt werden und lässt sich durch Glossare und klare Sprache unterstützen.",
    "id": 642
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Wie unterscheidet sich eine Lernstörung von einer allgemeinen Lernschwäche?",
    "options": {
      "A": "Lernstörungen betreffen die Fächer gleichmäßig und beruhen auf einer geringen Intelligenz der Betroffenen",
      "B": "Lernstörungen sind vorübergehende Motivationsprobleme ohne Ursache im Gehirn",
      "C": "Lernstörungen betreffen einzelne Bereiche wie Lesen oder Rechnen bei sonst normaler Intelligenz",
      "D": "Lernstörungen entstehen durch fehlerhaften Unterricht in der Berufsschule und im Betrieb"
    },
    "answer": "C",
    "explanation": "Teilleistungsstörungen sind umschrieben, etwa Legasthenie oder Dyskalkulie. Eine allgemeine Lernschwäche zeigt sich in vielen Bereichen.",
    "id": 643
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Eine Azubi ist von umfangreichen Aufgaben überfordert und gibt auf. Was ist passend?",
    "options": {
      "A": "Zusätzliche Aufgaben verteilen, damit sie sich daran gewöhnt",
      "B": "Die Aufgaben vorerst streichen, bis sie sich wieder von selbst meldet und bereit ist",
      "C": "Den Stoff in überschaubare Teilschritte gliedern und Erfolge sichtbar machen",
      "D": "Die Gruppe insgesamt langsamer unterrichten und Inhalte kürzen"
    },
    "answer": "C",
    "explanation": "Überforderung wird durch kleine, bewältigbare Schritte abgebaut. Mehr Last verstärkt sie.",
    "id": 644
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Jugendliche können sich nur begrenzt lange auf eine Unterweisung konzentrieren. Was ist die sinnvolle Konsequenz?",
    "options": {
      "A": "Phasen mit Methodenwechsel und kurzen Pausen einplanen",
      "B": "Die Unterweisung in einem Block von 90 Minuten durchführen.",
      "C": "Aufgaben stellen, die in fünf Minuten erledigt sind",
      "D": "Die Konzentration durch ausführliche Vorträge der Fachkräfte steigern."
    },
    "answer": "A",
    "explanation": "Aufmerksamkeit ist begrenzt. Abwechslung und Pausen helfen mehr als Zwang.",
    "id": 645
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi hat bei der Gerätewartung einen kostspieligen Fehler gemacht. Wie sollte der Ausbilder reagieren, um das Lernen zu fördern?",
    "options": {
      "A": "Den Fehler vor dem Team nennen, damit die Kollegen daraus lernen können und sich merken",
      "B": "Dem Azubi die Aufgabe entziehen und ihn künftig nicht mehr an Geräte lassen",
      "C": "Den Fehler nicht ansprechen und Ruhe bewahren, damit er sich nicht schämt",
      "D": "Den Fehler sachlich analysieren, als Lernchance nutzen und nächste Schritte vereinbaren"
    },
    "answer": "D",
    "explanation": "Eine fehlerfreundliche Lernkultur trennt Sache und Person. Bloßstellung oder Schweigen verhindern Lernen.",
    "id": 646
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Eine zuvor gute Auszubildende zieht sich zurück und ihre Leistungen brechen ein. Was ist am sinnvollsten?",
    "options": {
      "A": "Sie abmahnen, weil der Leistungsabfall ein Verstoß gegen den Ausbildungsvertrag ist",
      "B": "Ein vertrauensvolles Gespräch suchen und mögliche private oder soziale Ursachen im Blick haben",
      "C": "Abwarten und die Situation beobachten, bis es von selbst wieder besser wird",
      "D": "Die Eltern ohne vorherige Absprache mit der Auszubildenden über die Vermutungen des Betriebs informieren"
    },
    "answer": "B",
    "explanation": "Plötzliche Veränderungen haben oft Ursachen außerhalb des Betriebs, etwa Mobbing oder Krisen. Ein Gespräch klärt, ob Beratungsstellen helfen können.",
    "id": 647
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi führt ein Lerntagebuch über seine Fortschritte. Was fördert er damit?",
    "options": {
      "A": "Fremdgesteuertes Lernen durch genaue Vorgaben und Kontrolle des Ausbilders",
      "B": "Selbstgesteuertes Lernen durch Planung, Beobachtung und Auswertung des eigenen Vorgehens",
      "C": "Konditioniertes Verhalten durch Belohnungen, die am Ende jeder Woche vom Ausbilder vergeben werden",
      "D": "Auswendiglernen der Einträge, ohne den Inhalt der Arbeitsaufgaben zu verstehen"
    },
    "answer": "B",
    "explanation": "Reflexion über das eigene Lernen stärkt Selbststeuerung. Dazu gehören Zielsetzung, Kontrolle und Anpassung.",
    "id": 648
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi beherrscht den Handgriff nur in einer Übungssituation. Wie lässt sich der Transfer in die Praxis sichern?",
    "options": {
      "A": "Den Handgriff in unterschiedlichen echten Situationen üben lassen",
      "B": "Dieselbe Übung in gleicher Form unverändert mehrfach wiederholen lassen",
      "C": "Zuerst Theorietests bestehen lassen und die Praxis erst danach beginnen.",
      "D": "Mündlich erklären, wie der Handgriff funktioniert, ohne praktische Übung"
    },
    "answer": "A",
    "explanation": "Übung in wechselnden Situationen fördert Übertragbarkeit. Reine Wiederholung unter gleichen Bedingungen reicht dafür nicht.",
    "id": 649
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Dennis versteht den Dreisatz nicht, wenn er abstrakt erklärt wird. Welche Vorgehensweise ist angemessen?",
    "options": {
      "A": "Die Formel vortragen und danach abfragen, ob sie verstanden wurde",
      "B": "Die Aufgabe der Berufsschule überlassen und im Betrieb nicht aufgreifen",
      "C": "Eine Formelsammlung austeilen und die Anwendung selbst erarbeiten lassen",
      "D": "Am konkreten betrieblichen Beispiel in kleinen Schritten üben"
    },
    "answer": "D",
    "explanation": "Anknüpfen an die betriebliche Praxis macht Mathematik greifbar. Kleine Schritte sichern das Verstehen.",
    "id": 650
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein neuer Azubi hat deutliche Lücken im Grundwissen. Welche Maßnahme ist am sinnvollsten?",
    "options": {
      "A": "Alle Themen von Anfang an erneut unterrichten",
      "B": "Dem Azubi Lernmaterial geben und die Lücken selbst schließen lassen",
      "C": "Den Lernstand ermitteln und gezielt die Lücken schließen",
      "D": "Erst die Zwischenprüfung abwarten und dann die Lücken prüfen"
    },
    "answer": "C",
    "explanation": "Eine Eingangsdiagnose zeigt, was fehlt. Gezielte Förderung ist wirksamer als pauschale Wiederholung.",
    "id": 651
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Wie sollte ein Ausbilder mit sensiblen Informationen aus einem Beratungsgespräch umgehen?",
    "options": {
      "A": "Offen im Team besprechen, damit alle Kollegen Rücksicht auf den Azubi nehmen",
      "B": "Vertraulich behandeln und nur mit Einverständnis des Azubis weitergeben",
      "C": "Sofort in die Personalakte aufnehmen und der Kammer melden",
      "D": "Den Eltern mitteilen, auch gegen den ausdrücklichen Willen des Azubis"
    },
    "answer": "B",
    "explanation": "Vertrauen ist Voraussetzung für Beratung. Gesundheitliche und private Informationen unterliegen dem Datenschutz.",
    "id": 652
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi traut sich nicht nachzufragen, weil er Angst vor Fehlern hat. Welche Gegenmaßnahme ist am wirksamsten?",
    "options": {
      "A": "Die Zahl der Kontrollen am Arbeitsplatz deutlich erhöhen, damit künftig weniger Fehler passieren",
      "B": "Fehler vor der Gruppe öffentlich vergleichen, damit der Wettbewerb motiviert",
      "C": "Eine Fehlerkultur etablieren, in der Nachfragen erwünscht ist und Fehler besprochen werden",
      "D": "Nachfragen schriftlich zulassen und mündliche Fragen im Betrieb nicht beantworten"
    },
    "answer": "C",
    "explanation": "Angst vor Fehlern verhindert Lernen. Offenheit und Wertschätzung senken diese Hemmschwelle.",
    "id": 653
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi hat Probleme mit dem Lernen und denkt über den Abbruch nach. Wer kann unterstützen?",
    "options": {
      "A": "Der Betriebsrat, der die Entscheidung über den Abbruch der Ausbildung für den Azubi trifft und begleitet",
      "B": "Der Ausbildungsberater der Kammer, die Berufsschule und Hilfen wie abH oder Assistierte Ausbildung",
      "C": "Die Bundesagentur für Arbeit, und zwar ohne den Betrieb oder die Schule einzubeziehen",
      "D": "Der Prüfungsausschuss, der Zwischenzeugnisse ausstellt und Förderhilfen bewilligt"
    },
    "answer": "B",
    "explanation": "Viele Stellen helfen bei Ausbildungsproblemen: Kammer, Schule, Agentur und Bildungsträger. Der Ausbilder koordiniert das Vorgehen.",
    "id": 654
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Wie kann Peer-Learning in der Ausbildung eingesetzt werden?",
    "options": {
      "A": "Fortgeschrittene Azubis unterstützen Neue als Paten beim Lernen und Üben",
      "B": "Azubis bewerten sich gegenseitig für die Beurteilung des Betriebs",
      "C": "Azubis werden einander zur Konkurrenz um Prämien gegenübergestellt",
      "D": "Der Ausbilder überlässt den Lernprozess den Azubis und zieht sich zurück"
    },
    "answer": "A",
    "explanation": "Beim Patenmodell lernen Azubis voneinander. Das entlastet Ausbilder und stärkt Verantwortung, ersetzt die Anleitung aber nicht.",
    "id": 655
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Welche Maßnahme unterstützt Lernende bei Konzentrationsproblemen im Betrieb am ehesten?",
    "options": {
      "A": "Lange Aufgaben am Stück ohne Pause, damit die Konzentration dadurch trainiert wird",
      "B": "Wechselnde Ansprechpartner am Arbeitsplatz, damit es spannend bleibt",
      "C": "Klare Aufgabenstruktur, überschaubare Zeitabschnitte und ein ruhiger Arbeitsplatz",
      "D": "Laute und häufige Kontrolle durch den Ausbilder direkt am Arbeitsplatz"
    },
    "answer": "C",
    "explanation": "Struktur, kurze Abschnitte und ruhige Umgebung helfen. Reizüberflutung und Druck verschlechtern die Konzentration.",
    "id": 656
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Azubi gibt zu, dass er seit Wochen am Wochenende kaum lernt und Cannabis konsumiert. Welche Reaktion ist angemessen?",
    "options": {
      "A": "Ein sachliches Gespräch, Hilfsangebote nennen und Beratungsstellen empfehlen",
      "B": "Sofort fristlos kündigen und die Polizei einschalten, ohne ein Gespräch zu führen",
      "C": "Den Betriebsrat ohne Wissen des Azubis über den Konsum informieren",
      "D": "Den Konsum in der nächsten Teambesprechung vor allen offen ansprechen"
    },
    "answer": "A",
    "explanation": "Bei Suchtproblemen sind Gespräch, klare Regeln und Beratung angezeigt. Eine sofortige Kündigung oder Bloßstellung ist unverhältnismäßig.",
    "id": 657
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Ein Lernplan für die Abschlussprüfung wird angelegt. Welcher Aufbau ist lernpsychologisch günstig?",
    "options": {
      "A": "Die Themen in der letzten Woche vor der Prüfung komprimiert noch einmal wiederholen",
      "B": "Die Lieblingsthemen bevorzugt lernen, damit die Motivation hoch bleibt",
      "C": "Ohne festen Plan lernen und je nach Stimmung das Thema wechseln",
      "D": "Früh beginnen, Stoff in Portionen aufteilen und Wiederholungen fest einplanen"
    },
    "answer": "D",
    "explanation": "Verteilte Wiederholung und Portionierung verbessern das Behalten. Spätes, komprimiertes Lernen ist weniger wirksam.",
    "id": 658
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Eine Azubi bearbeitet eine Aufgabe, die genau an der Grenze ihres Könnens liegt, und geht ganz darin auf. Wie heißt dieser Zustand?",
    "options": {
      "A": "Lernplateau, bei dem die Leistung vorübergehend nicht weiter steigt",
      "B": "Flow, bei dem Anforderung und Können im Gleichgewicht stehen",
      "C": "Erlernte Hilflosigkeit, bei der Anstrengung unterbleibt",
      "D": "Proaktive Hemmung, bei der früher Gelerntes das neue Lernen stört"
    },
    "answer": "B",
    "explanation": "Flow entsteht, wenn Aufgaben fordern, aber nicht überfordern. Er ist ein Ziel bei der Gestaltung von Lernaufgaben.",
    "id": 659
  },
  {
    "domain": "ha3_lernschwierigkeiten",
    "question": "Welche Aussage zum Umgang mit Lernschwächen in der Ausbildung ist richtig?",
    "options": {
      "A": "Förderung sollte früh, individuell und mit dem Azubi vereinbart beginnen",
      "B": "Förderung beginnt erst nach nicht bestandener Zwischenprüfung",
      "C": "Förderung wird einheitlich für alle Azubis des Betriebs im Ausbildungsplan festgelegt",
      "D": "Förderung ist Aufgabe der Berufsschule, nicht des Betriebs"
    },
    "answer": "A",
    "explanation": "Frühe, individuelle und vereinbarte Förderung ist am wirksamsten. Warten verschlechtert die Lage und ersetzt keine Verantwortung des Betriebs.",
    "id": 660
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Auszubildender mit Abitur und sein Ausbildungsbetrieb möchten die Ausbildung verkürzen. Wer muss den Antrag auf Verkürzung nach § 8 BBiG stellen?",
    "options": {
      "A": "Der Ausbildende, weil er über die Verkürzung der Ausbildungszeit entscheiden kann.",
      "B": "Der Auszubildende, da der Betrieb der Verkürzung nicht widersprechen darf.",
      "C": "Beide gemeinsam, also Auszubildender und Ausbildender, bei der zuständigen Stelle.",
      "D": "Die Berufsschule im Namen der Lehrkräfte, sobald der Abiturabschluss nachgewiesen wurde."
    },
    "answer": "C",
    "explanation": "Nach § 8 Abs. 1 BBiG ist ein gemeinsamer Antrag von Auszubildendem und Ausbildendem erforderlich. Die zuständige Stelle kürzt, wenn zu erwarten ist, dass das Ausbildungsziel in der kürzeren Zeit erreicht wird.",
    "id": 661
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Der Ausbildungsvertrag beginnt am 1. September 2026 und sieht drei Jahre Ausbildung vor. Die zuständige Stelle verkürzt die Ausbildung um sechs Monate. Wann endet das Ausbildungsverhältnis regulär?",
    "options": {
      "A": "Am 31. August 2029.",
      "B": "Am 28. Februar 2028.",
      "C": "Am 28. Februar 2029.",
      "D": "Am 31. März 2029."
    },
    "answer": "C",
    "explanation": "Drei Jahre ab dem 1. September 2026 würden am 31. August 2029 enden. Sechs Monate weniger ergeben den 28. Februar 2029.",
    "id": 662
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Eine Auszubildende war monatelang schwer erkrankt und hat Ausbildungsinhalte versäumt. Der Betrieb meint, die Ausbildung ende trotzdem am vereinbarten Termin. Welche Möglichkeit hat sie?",
    "options": {
      "A": "Sie hat keine Möglichkeit, weil eine Verlängerung nach dem Gesetz für Abschlussprüfungen vorgesehen ist, nicht für Krankheitszeiten oder Fehlzeiten im Betrieb.",
      "B": "Sie kann in Ausnahmefällen beantragen, dass die zuständige Stelle die Ausbildung verlängert, wenn dies zum Erreichen des Ausbildungsziels erforderlich ist.",
      "C": "Sie kann die Ausbildung selbst um ein Jahr verlängern, indem sie dies dem Betrieb schriftlich mitteilt und die Kammer informiert.",
      "D": "Sie kann die Verlängerung durch ihre Eltern beantragen lassen, auch wenn sie volljährig ist, und zwar bei der Berufsschule."
    },
    "answer": "B",
    "explanation": "Nach § 8 Abs. 2 BBiG kann die zuständige Stelle in Ausnahmefällen auf Antrag der Auszubildenden verlängern, wenn dies für das Ausbildungsziel erforderlich ist. Der Ausbildende wird vorher gehört.",
    "id": 663
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Auszubildender besteht die Abschlussprüfung nicht. Seine Ausbildungszeit endet in zwei Wochen. Was gilt nach § 21 Abs. 3 BBiG?",
    "options": {
      "A": "Das Ausbildungsverhältnis endet zum vereinbarten Termin, eine Verlängerung ist nach dem Gesetz nicht möglich, auch nicht auf Wunsch.",
      "B": "Auf sein Verlangen verlängert sich das Ausbildungsverhältnis bis zur nächsten möglichen Wiederholungsprüfung, höchstens um ein Jahr.",
      "C": "Das Ausbildungsverhältnis verlängert sich von selbst um ein Jahr, ohne dass der Auszubildende dies verlangen muss.",
      "D": "Das Ausbildungsverhältnis verlängert sich um zwei Jahre, wenn der Betrieb der Verlängerung zugestimmt hat und die Kammer informiert wird."
    },
    "answer": "B",
    "explanation": "Besteht der Auszubildende die Abschlussprüfung nicht, verlängert sich das Verhältnis auf sein Verlangen bis zur nächsten möglichen Wiederholungsprüfung, höchstens um ein Jahr. Es ist also ein Verlangen nötig.",
    "id": 664
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Wie oft kann eine nicht bestandene Abschlussprüfung nach dem Berufsbildungsgesetz wiederholt werden?",
    "options": {
      "A": "Beliebig oft.",
      "B": "Einmal.",
      "C": "Dreimal.",
      "D": "Zweimal."
    },
    "answer": "D",
    "explanation": "Nach § 37 Abs. 1 BBiG kann die Abschlussprüfung zweimal wiederholt werden. Danach ist keine weitere Wiederholung vorgesehen.",
    "id": 665
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Auszubildender bringt hervorragende Leistungen und möchte die Abschlussprüfung früher ablegen als im Vertrag vorgesehen. Welche Regelung kommt in Betracht?",
    "options": {
      "A": "Eine Verlängerung der Ausbildung nach § 21 BBiG, bei der die Abschlussprüfung zeitlich vorgezogen wird, sobald der Betrieb zustimmt und die Kammer informiert wurde.",
      "B": "Eine vorzeitige Zulassung zur Abschlussprüfung nach § 45 Abs. 1 BBiG, wenn die Leistungen dies rechtfertigen und Ausbildender sowie Berufsschule angehört wurden.",
      "C": "Eine Befreiung von der Abschlussprüfung nach § 45 BBiG, wenn die Zwischenprüfung überdurchschnittlich ausgefallen ist und die Kammer zustimmt.",
      "D": "Eine Verkürzung nach § 21 BBiG, die der Auszubildende bei der Berufsschule beantragt und die dort nach Anhörung der Eltern bewilligt wird."
    },
    "answer": "B",
    "explanation": "Die vorzeitige Zulassung zur Abschlussprüfung ist möglich, wenn die Leistungen dies rechtfertigen. Ausbildender und Berufsschule werden gehört, die zuständige Stelle entscheidet.",
    "id": 666
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Eine Auszubildende besteht die Abschlussprüfung am 10. Juni. Ihr Ausbildungsvertrag läuft bis zum 31. August. Wann endet das Ausbildungsverhältnis?",
    "options": {
      "A": "Mit der Bekanntgabe des Ergebnisses durch den Prüfungsausschuss am 10. Juni.",
      "B": "Am 30. Juni, weil das Ausbildungsverhältnis zum Monatsende endet.",
      "C": "Nach Zusendung des Prüfungszeugnisses durch die Kammer, die einige Wochen später erfolgt.",
      "D": "Am 31. August, weil der Vertrag bis dahin befristet wurde und fortbesteht."
    },
    "answer": "A",
    "explanation": "Nach § 21 Abs. 2 BBiG endet das Ausbildungsverhältnis bei Bestehen der Abschlussprüfung vor Ablauf der Ausbildungszeit mit Bekanntgabe des Ergebnisses durch den Prüfungsausschuss.",
    "id": 667
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Was versteht man unter einer Zusatzqualifikation in der Berufsausbildung?",
    "options": {
      "A": "Einen Teil der Pflichtinhalte, der aus dem Ausbildungsrahmenplan gestrichen wird, wenn der Betrieb ihn nicht vermitteln kann und die Kammer zustimmt.",
      "B": "Zusätzliche Fertigkeiten, Kenntnisse und Fähigkeiten über die Ausbildungsordnung hinaus, die gesondert geprüft und bescheinigt werden können.",
      "C": "Eine zweite Abschlussprüfung in einem anderen Beruf, die der Auszubildende nach der ersten bei der Kammer ablegt.",
      "D": "Eine verkürzte Ausbildungszeit, die Auszubildende bei guter Leistung erhalten, sobald die Kammer dies bescheinigt hat."
    },
    "answer": "B",
    "explanation": "Zusatzqualifikationen gehen über den Mindestinhalt der Ausbildungsordnung hinaus, zum Beispiel Fremdsprachen oder Spezialkenntnisse. Sie können gesondert geprüft und bescheinigt werden.",
    "id": 668
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Betrieb bietet seinen Auszubildenden freiwillig einen zertifizierten Fremdsprachenkurs an. Wie ist das einzuordnen?",
    "options": {
      "A": "Als Zusatzqualifikation, die den Pflichtinhalt der Ausbildung ergänzt und die Chancen auf dem Arbeitsmarkt verbessert.",
      "B": "Als Verstoß gegen das Berufsbildungsgesetz, weil die Ausbildung gerade die Inhalte der Ausbildungsordnung enthalten muss.",
      "C": "Als Ersatz für Inhalte der Ausbildungsordnung, die dafür im Betrieb nicht mehr vermittelt werden müssen.",
      "D": "Als Pflichtbestandteil, der in der Abschlussprüfung geprüft werden muss und Zulassungsvoraussetzung ist."
    },
    "answer": "A",
    "explanation": "Ein Zusatzangebot ergänzt die Ausbildung und ersetzt keine Pflichtinhalte. Es ist zulässig und kann Auszubildende zusätzlich qualifizieren.",
    "id": 669
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Eine alleinerziehende Mutter möchte eine Ausbildung machen, kann aber nicht Vollzeit arbeiten. Welche Möglichkeit sieht das Berufsbildungsgesetz vor?",
    "options": {
      "A": "Eine Verlängerung der Probezeit auf sechs Monate und eine Befreiung von der Berufsschule, bis die Kinderbetreuung geregelt ist.",
      "B": "Eine Ausbildung ohne Berufsschule, bei der die Theorie im Selbststudium vermittelt und vom Betrieb jährlich geprüft wird.",
      "C": "Eine Verkürzung der Ausbildungsdauer bei gleichbleibender Wochenarbeitszeit, ohne Änderung im Ausbildungsplan, wie es die Branche seit Jahren handhabt.",
      "D": "Eine Teilzeitberufsausbildung, bei der die tägliche oder wöchentliche Ausbildungszeit gekürzt wird und sich die Gesamtdauer entsprechend verlängert."
    },
    "answer": "D",
    "explanation": "Das Berufsbildungsgesetz kennt die Teilzeitberufsausbildung. Auszubildende und Ausbildende vereinbaren sie gemeinsam, die Gesamtdauer verlängert sich entsprechend.",
    "id": 670
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Wie hoch darf die Kürzung der täglichen oder wöchentlichen Ausbildungszeit bei einer Teilzeitberufsausbildung höchstens sein?",
    "options": {
      "A": "Um höchstens eine Stunde pro Arbeitstag.",
      "B": "Bis zu 50 Prozent der üblichen Ausbildungszeit.",
      "C": "Bis zu 25 Prozent der üblichen Ausbildungszeit.",
      "D": "Bis zu 75 Prozent der üblichen täglichen Ausbildungszeit."
    },
    "answer": "B",
    "explanation": "Nach § 7a BBiG darf die Kürzung der täglichen oder wöchentlichen Ausbildungszeit nicht mehr als 50 Prozent betragen. Die Gesamtdauer verlängert sich dann entsprechend.",
    "id": 671
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Betrieb möchte einen Auszubildenden für drei Monate zu einem Partnerbetrieb nach Frankreich schicken. Wie ist die Rechtslage?",
    "options": {
      "A": "Teile der Ausbildung dürfen im Ausland stattfinden, wenn das Ausbildungsziel nicht gefährdet wird und der Anteil höchstens ein Viertel der Ausbildungsdauer beträgt.",
      "B": "Ein Auslandsaufenthalt ist bis zu einer Dauer von einem Jahr möglich, wenn der Auszubildende und die Eltern dem Aufenthalt schriftlich zugestimmt haben und der Betrieb einverstanden ist.",
      "C": "Ein Auslandsaufenthalt ist zulässig, wenn die Ausbildungsvergütung während der Zeit im Ausland entfällt und der Betrieb sowie die Kammer zustimmen.",
      "D": "Ein Auslandsaufenthalt ist nach dem Berufsbildungsgesetz verboten, weil die Ausbildung im Inland und im Ausbildungsbetrieb erfolgen muss."
    },
    "answer": "A",
    "explanation": "Nach § 2 Abs. 3 BBiG kann ein Teil der Berufsausbildung im Ausland stattfinden, wenn dies dem Ausbildungsziel dient. Die Dauer darf ein Viertel der in der Ausbildungsordnung festgelegten Ausbildungsdauer nicht überschreiten.",
    "id": 672
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Ausbildungsbetrieb will einen Auszubildenden mit Realschulabschluss gegen seinen Willen kürzen lassen, um Kosten zu sparen. Wie ist das zu beurteilen?",
    "options": {
      "A": "Zulässig, weil der Ausbildende die Ausbildungszeit verkürzen kann, wenn er dadurch Kosten sparen möchte und der Auszubildende ein Zeugnis erhält.",
      "B": "Zulässig, wenn der Auszubildende mindestens 18 Jahre alt ist und einen Teil seines Resturlaubs im Betrieb nicht mehr nehmen kann.",
      "C": "Unzulässig, denn die Verkürzung setzt einen gemeinsamen Antrag voraus und das Ausbildungsziel muss in der kürzeren Zeit erreichbar sein.",
      "D": "Zulässig, wenn der Betriebsrat der Verkürzung zustimmt und die Kammer darüber nachträglich informiert wird und nicht widerspricht."
    },
    "answer": "C",
    "explanation": "Eine Verkürzung ist an die Zustimmung beider Seiten und an die Erwartung gebunden, dass das Ausbildungsziel erreicht wird. Kostenüberlegungen allein genügen nicht.",
    "id": 673
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Die Ausbildungsordnung eines Berufs sieht eine Ausbildungsdauer vor. Welche Vorgabe gilt nach dem Berufsbildungsgesetz im Allgemeinen für die Dauer?",
    "options": {
      "A": "Die Ausbildungsdauer soll nicht weniger als zwei und nicht mehr als drei Jahre betragen.",
      "B": "Die Ausbildungsdauer beträgt für alle Berufe verbindlich genau drei Jahre.",
      "C": "Die Ausbildungsdauer soll mindestens vier Jahre betragen, damit alle Inhalte vermittelt werden.",
      "D": "Die Ausbildungsdauer ist gesetzlich nicht geregelt und wird vom Betrieb festgelegt."
    },
    "answer": "A",
    "explanation": "Nach § 5 Abs. 1 BBiG soll die Ausbildungsdauer nicht mehr als drei und nicht weniger als zwei Jahre betragen. Die Ausbildungsordnung regelt sie für jeden Beruf.",
    "id": 674
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Eine Auszubildende hat zuvor bereits eine einschlägige Berufsausbildung abgeschlossen. Welche Möglichkeit ergibt sich für die neue Ausbildung?",
    "options": {
      "A": "Die Auszubildende muss vor Beginn zusätzlich eine Aufnahmeprüfung bei der Berufsschule ablegen und bestehen.",
      "B": "Die Vorbildung kann bei gemeinsamem Antrag zu einer Verkürzung der Ausbildungszeit führen, wenn das Ausbildungsziel erreichbar bleibt.",
      "C": "Die Ausbildung verlängert sich um ein Jahr, weil Vorerfahrung für den Betrieb zusätzlichen Mehraufwand bei der Planung der Ausbildung bedeutet.",
      "D": "Die Ausbildung entfällt, weil die erste Ausbildung als gleichwertig gilt und die Zeit rückwirkend angerechnet wird."
    },
    "answer": "B",
    "explanation": "Vorbildung kann Anlass sein, die Ausbildungszeit zu kürzen oder anzurechnen. Voraussetzung sind ein gemeinsamer Antrag und die Erwartung, dass das Ziel in der kürzeren Zeit erreicht wird.",
    "id": 675
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Eine Auszubildende möchte wegen Prüfungsangst die Prüfung später ablegen und die Ausbildung verlängern. Der Ausbilder hält das für unnötig. Was gilt?",
    "options": {
      "A": "Die Verlängerung ist nur in Ausnahmefällen möglich, wenn sie zum Erreichen des Ausbildungsziels erforderlich ist, und wird von der zuständigen Stelle nach Anhörung entschieden.",
      "B": "Die Verlängerung bewilligt der Ausbilder selbst, weil er für die Ausbildung verantwortlich ist und das Ausbildungsziel am besten beurteilen kann.",
      "C": "Die Verlängerung ist unzulässig, weil eine Ausbildung nach dem Vertrag nicht über die vereinbarte Dauer hinaus verlängert werden darf, auch nicht bei Prüfungsangst oder anderen Gründen.",
      "D": "Die Verlängerung ist ein Rechtsanspruch des Auszubildenden, der dem Betrieb schriftlich mitgeteilt werden muss und nicht entschieden wird."
    },
    "answer": "A",
    "explanation": "Nach § 8 Abs. 2 BBiG ist die Verlängerung ein Ausnahmefall. Maßgeblich ist, ob sie für das Ausbildungsziel erforderlich ist. Entschieden wird durch die zuständige Stelle, die den Ausbildenden anhört.",
    "id": 676
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Wer entscheidet über die Verkürzung der Ausbildungsdauer auf gemeinsamen Antrag nach § 8 Abs. 1 BBiG?",
    "options": {
      "A": "Der Prüfungsausschuss, der die Kürzung durch Beschluss anordnet.",
      "B": "Der Ausbilder, der die Entscheidung trifft und sie dokumentiert.",
      "C": "Die zuständige Stelle, also zum Beispiel die Kammer, die den Antrag prüft.",
      "D": "Die Berufsschule, die nach dem Notendurchschnitt über die Verkürzung entscheidet."
    },
    "answer": "C",
    "explanation": "Über die Kürzung entscheidet nach Prüfung des Antrags die zuständige Stelle. Sie prüft, ob zu erwarten ist, dass das Ausbildungsziel in der gekürzten Zeit erreicht wird.",
    "id": 677
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Auszubildender erhält mit seiner Verkürzung auch eine frühere Zulassung zur Abschlussprüfung. Welche Aussage ist richtig?",
    "options": {
      "A": "Die Prüfungsanforderungen werden gesenkt, weil für den Auszubildenden in der verkürzten Zeit weniger Zeit zum Lernen zur Verfügung stand.",
      "B": "Die Prüfung entfällt, weil die Verkürzung der Ausbildung den Abschluss ersetzt und den Auszubildenden vorzeitig freistellt.",
      "C": "Die Prüfung muss um ein Jahr verschoben werden, um die verkürzte Ausbildungszeit wieder auszugleichen und anzupassen.",
      "D": "Die Prüfung wird entsprechend früher angesetzt, und der Auszubildende muss die Ausbildungsinhalte der verkürzten Zeit bewältigen."
    },
    "answer": "D",
    "explanation": "Verkürzung bedeutet frühere Prüfung bei unveränderten Prüfungsanforderungen. Der Ausbilder muss die Ausbildung deshalb sorgfältig planen und verdichten.",
    "id": 678
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Ausbildender erwägt, eine Zusatzqualifikation in den Ausbildungsplan aufzunehmen. Welche Voraussetzung ist dabei wichtig?",
    "options": {
      "A": "Sie muss einzelne Pflichtinhalte der Ausbildungsordnung ersetzen, damit Platz entsteht.",
      "B": "Sie wird außerhalb der Ausbildungszeit vermittelt und ohne Vergütung abgerechnet.",
      "C": "Sie muss vom Betriebsrat als Prüfungsfach der Abschlussprüfung festgelegt werden.",
      "D": "Sie darf die Vermittlung der Pflichtinhalte der Ausbildungsordnung nicht gefährden."
    },
    "answer": "D",
    "explanation": "Zusatzqualifikationen sind eine Ergänzung. Die Ausbildungsordnung bleibt Pflicht, und das Ausbildungsziel darf durch Zusatzangebote nicht gefährdet werden.",
    "id": 679
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Eine Auszubildende absolviert freiwillig ein Zusatzmodul in Projektmanagement. Wer kann diese Qualifikation bescheinigen?",
    "options": {
      "A": "Die Berufsschule bescheinigt Zusatzmodule im Rahmen ihres Lehrplans und stellt dafür ein eigenes Zeugnis aus, das in die Abschlussnote eingeht.",
      "B": "Die Bescheinigung ist rechtlich nicht vorgesehen, weil Zusatzqualifikationen im Berufsbildungsgesetz nicht geregelt sind und daher nicht zeugnisfähig sind.",
      "C": "Die Agentur für Arbeit bescheinigt die Weiterbildung und trägt sie in ein amtliches Verzeichnis der Ausbildungsbetriebe ein.",
      "D": "Die zuständige Stelle kann eine gesondert geprüfte Zusatzqualifikation bescheinigen, oder der Betrieb stellt ein Zeugnis aus."
    },
    "answer": "D",
    "explanation": "Zusatzqualifikationen können gesondert geprüft und von der zuständigen Stelle bescheinigt werden. Ergänzend kann der Betrieb ein Zeugnis oder eine Teilnahmebescheinigung ausstellen.",
    "id": 680
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Bei welcher Situation ist eine Verlängerung der Ausbildung nach § 8 Abs. 2 BBiG typischerweise denkbar?",
    "options": {
      "A": "Wenn der Auszubildende die Probezeit nicht bestanden hat und trotzdem im Betrieb weiter beschäftigt werden möchte.",
      "B": "Bei längerer Krankheit oder anderen gravierenden Ausfallzeiten, die das Erreichen des Ausbildungsziels gefährden.",
      "C": "Wenn der Auszubildende zusätzlich ein Studium beginnen möchte und dafür mehr Zeit braucht.",
      "D": "Wenn der Betrieb eine bessere Auftragslage hat und kurzfristig mehr Arbeitskräfte für die Produktion benötigt."
    },
    "answer": "B",
    "explanation": "Die Verlängerung nach § 8 Abs. 2 setzt voraus, dass sie für das Ausbildungsziel erforderlich ist. Beispiele sind lange Krankheit oder erhebliche Ausbildungsausfälle.",
    "id": 681
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Auszubildender verlangt nach nicht bestandener Prüfung die Verlängerung bis zur Wiederholungsprüfung. Der Betrieb sagt, es gebe keine Beschäftigungsmöglichkeit mehr. Wie ist das zu beurteilen?",
    "options": {
      "A": "Der Betrieb darf die Verlängerung ablehnen, wenn er keinen Beschäftigungsbedarf mehr hat, weil er als Arbeitgeber darüber frei entscheiden kann, auch ohne Zustimmung der Kammer.",
      "B": "Der Betrieb darf die Verlängerung ablehnen, wenn die Kammer vorher zugestimmt hat und die Wiederholungsprüfung später als drei Monate liegt.",
      "C": "Der Betrieb muss das Ausbildungsverhältnis auf Verlangen verlängern, die Verlängerung nach § 21 Abs. 3 BBiG besteht unabhängig vom Beschäftigungsbedarf.",
      "D": "Der Betrieb muss zunächst eine neue Probezeit vereinbaren, bevor er das Ausbildungsverhältnis für die Wiederholungsprüfung verlängern darf."
    },
    "answer": "C",
    "explanation": "Die Verlängerung nach § 21 Abs. 3 BBiG erfolgt auf Verlangen des Auszubildenden und ist gesetzlich vorgesehen. Der Betrieb kann sie nicht einseitig ablehnen.",
    "id": 682
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Eine Auszubildende möchte eine Zusatzqualifikation im Ausland absolvieren. Sie fragt, ob die Zeit auf die Ausbildung angerechnet wird. Welche Aussage ist richtig?",
    "options": {
      "A": "Auslandsabschnitte können Teil der Ausbildung sein, wenn sie dem Ausbildungsziel dienen und im Ausbildungsplan berücksichtigt werden.",
      "B": "Die Anrechnung entscheidet die Berufsschule, die auch das Zielland und die Dauer des Auslandsaufenthalts festlegt.",
      "C": "Die Zeit im Ausland wird doppelt angerechnet, damit Auszubildende Auslandserfahrung sammeln, sobald der Ausbilder dies anordnet, auch ohne Absprache mit der Berufsschule.",
      "D": "Die Zeit im Ausland wird nicht angerechnet, weil Ausbildung nach dem Berufsbildungsgesetz im Inland stattfinden muss."
    },
    "answer": "A",
    "explanation": "Auslandsaufenthalte können Teil der Berufsausbildung sein, wenn sie dem Ausbildungsziel dienen und angemessen geplant sind. Die Dauer ist begrenzt.",
    "id": 683
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Betrieb bietet für leistungsstarke Auszubildende eine Zusatzqualifikation an. Wie sollte der Ausbilder die Auswahl gestalten?",
    "options": {
      "A": "Er vergibt die Plätze an die Auszubildenden mit dem höchsten Lebensalter, weil diese am längsten im Betrieb sind.",
      "B": "Er gibt das Angebot nicht bekannt, damit keine Konkurrenz um die Plätze entsteht und der Betriebsfrieden gewahrt bleibt, ohne die Auszubildenden einzubeziehen.",
      "C": "Er wählt nach persönlicher Sympathie, weil die Auswahl im Ermessen des Ausbilders liegt und keiner Begründung bedarf.",
      "D": "Er legt transparente Kriterien fest und beteiligt die Auszubildenden an der Entscheidung, damit niemand benachteiligt wird."
    },
    "answer": "D",
    "explanation": "Transparente Kriterien sichern Gleichbehandlung und fördern Motivation. Auswahl nach Sympathie oder Alter ist sachfremd und kann diskriminierend wirken.",
    "id": 684
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Ausbildungsverhältnis wurde um sechs Monate verkürzt. Der Ausbilder fragt, ob die Probezeit dadurch länger oder kürzer wird. Was ist richtig?",
    "options": {
      "A": "Die Probezeit entfällt bei verkürzter Ausbildung, weil der Vertrag bereits auf die verkürzte Dauer angepasst und bei der Kammer eingetragen wurde.",
      "B": "Die Probezeit verlängert sich um die verkürzten sechs Monate, damit die Eignung länger geprüft werden kann, wenn der Auszubildende zustimmt.",
      "C": "Die Probezeit halbiert sich entsprechend der Verkürzung, weil die Ausbildung insgesamt kürzer ist und weniger Zeit zur Erprobung nötig ist.",
      "D": "Die Probezeit bleibt unverändert und liegt nach dem Gesetz zwischen einem und vier Monaten, sie hängt nicht von der Verkürzung ab."
    },
    "answer": "D",
    "explanation": "Nach § 20 BBiG beträgt die Probezeit mindestens einen und höchstens vier Monate. Sie wird im Vertrag vereinbart und ändert sich durch eine Verkürzung der Gesamtdauer nicht.",
    "id": 685
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Auszubildender möchte die Ausbildung um ein Jahr verkürzen, weil er schon im Betrieb gearbeitet hat. Welche Voraussetzung ist entscheidend?",
    "options": {
      "A": "Es muss zu erwarten sein, dass er das Ausbildungsziel in der kürzeren Zeit erreicht.",
      "B": "Er muss älter als 21 Jahre sein und mindestens ein Jahr im Betrieb gearbeitet haben.",
      "C": "Der Betriebsrat muss der Verkürzung schriftlich zugestimmt haben, bevor die Kammer sie einträgt.",
      "D": "Es muss ein Zeugnis der Berufsschule über das erste Ausbildungsjahr mit Note befriedigend vorliegen."
    },
    "answer": "A",
    "explanation": "Die Verkürzung nach § 8 Abs. 1 BBiG hängt davon ab, ob das Ausbildungsziel in der verkürzten Zeit erreichbar scheint. Das Alter oder die Zustimmung des Betriebsrats sind nicht entscheidend.",
    "id": 686
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Betrieb möchte das Ausbildungsende nach bestandener Prüfung hinausschieben, um die Auszubildende noch bis zum Vertragsende als Auszubildende zu beschäftigen. Wie ist das zu beurteilen?",
    "options": {
      "A": "Möglich, wenn die Kammer dem Hinausschieben einmalig zustimmt und die Verlängerung im Verzeichnis der Berufsausbildungsverhältnisse einträgt, wenn die Auszubildende zustimmt.",
      "B": "Nicht möglich, weil das Ausbildungsverhältnis mit Bekanntgabe des Prüfungsergebnisses endet und danach ein Arbeitsverhältnis zu vereinbaren wäre.",
      "C": "Möglich, weil der Vertrag bis zum vereinbarten Datum bindend ist und das Ausbildungsverhältnis deshalb bis dahin bestehen bleibt.",
      "D": "Möglich, wenn der Betriebsrat der Verlängerung als Ausbildungszeit zustimmt und die Auszubildende damit einverstanden ist."
    },
    "answer": "B",
    "explanation": "Nach § 21 Abs. 2 BBiG endet das Ausbildungsverhältnis mit Bekanntgabe des Prüfungsergebnisses. Wird danach weitergearbeitet, entsteht nach § 24 BBiG ein Arbeitsverhältnis auf unbestimmte Zeit.",
    "id": 687
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Eine Auszubildende wird nach Verkürzung früher zur Prüfung zugelassen. Der Ausbilder will die Zeit bis dahin sinnvoll nutzen. Welche Maßnahme ist sinnvoll?",
    "options": {
      "A": "Ein verdichteter Ausbildungsplan mit gezielter Prüfungsvorbereitung und regelmäßigen Lernstandsgesprächen.",
      "B": "Ein Verzicht auf Feedbackgespräche, weil die Verkürzung ihre Eignung bereits ausreichend belegt hat.",
      "C": "Eine Pause der Ausbildung bis kurz vor der Prüfung, damit sich die Auszubildende erholt.",
      "D": "Eine Beschäftigung mit einfachen Hilfsarbeiten ohne Bezug zur Ausbildungsordnung und zum Prüfungsstoff der Abschlussprüfung."
    },
    "answer": "A",
    "explanation": "Bei verkürzter Ausbildung müssen Inhalte konzentriert vermittelt werden. Ein angepasster Plan, Vorbereitung auf die Prüfung und Lernstandsgespräche sichern den Erfolg.",
    "id": 688
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Welche Aussage über Zusatzqualifikationen und die Abschlussprüfung ist richtig?",
    "options": {
      "A": "Zusatzqualifikationen sind Pflichtbestandteil der Abschlussprüfung und werden mit dem Gesamtergebnis verrechnet.",
      "B": "Zusatzqualifikationen werden vom Ausbilder bewertet und dürfen im Zeugnis erscheinen, wenn die Kammer zustimmt, wenn der Betrieb einverstanden ist.",
      "C": "Zusatzqualifikationen werden gesondert geprüft und bescheinigt und gehören nicht zum Pflichtinhalt der Abschlussprüfung.",
      "D": "Zusatzqualifikationen ersetzen die Zwischenprüfung und werden stattdessen im Abschlusszeugnis ausgewiesen."
    },
    "answer": "C",
    "explanation": "Zusatzqualifikationen sind zusätzliche Angebote. Sie werden nach den Regeln der Ausbildungsordnung gesondert geprüft und bescheinigt, ohne die Abschlussprüfung zu verändern.",
    "id": 689
  },
  {
    "domain": "ha3_zusatzqualifikation_verkuerzung",
    "question": "Ein Auszubildender hat die Abschlussprüfung bereits zweimal wiederholt und wieder nicht bestanden. Er möchte ein drittes Mal antreten. Was gilt nach dem Berufsbildungsgesetz?",
    "options": {
      "A": "Er darf einmal erneut antreten, wenn die Berufsschule dies ausdrücklich befürwortet.",
      "B": "Er darf erneut antreten, wenn er vorher eine Zusatzqualifikation erwirbt und von der Kammer bescheinigen lässt.",
      "C": "Eine weitere Wiederholung ist nicht vorgesehen, da die Abschlussprüfung nur zweimal wiederholt werden kann.",
      "D": "Er darf unbegrenzt antreten, solange sein Ausbildungsbetrieb die Anmeldung unterstützt und bezahlt."
    },
    "answer": "C",
    "explanation": "Nach § 37 Abs. 1 BBiG kann die Abschlussprüfung zweimal wiederholt werden. Nach der zweiten nicht bestandenen Wiederholung gibt es keine weitere Möglichkeit in diesem Verfahren.",
    "id": 690
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Zwei Auszubildende streiten seit Wochen, ohne dass der Ausbilder eingreift. Nach Glasl kommt es zu Drohungen und Gesichtsverlust. Welcher Phase ordnet man das zu?",
    "options": {
      "A": "Der Phase, in der eine Lösung nur noch mit Hilfe Dritter wie Moderation oder Prozessbegleitung möglich ist.",
      "B": "Der Phase, in der beide Seiten ihre Positionen noch offen austauschen und selbst eine Win-win-Lösung finden können.",
      "C": "Der Phase, in der es noch keine Eskalation gibt und lediglich Meinungsverschiedenheiten zwischen den Beteiligten bestehen.",
      "D": "Der Phase, in der der Konflikt beigelegt ist und lediglich noch Anerkennung der Beteiligten erforderlich bleibt."
    },
    "answer": "A",
    "explanation": "Nach Glasl erfordern die mittleren Stufen mit Drohstrategien und Gesichtsverlust meist externe Hilfe. In der ersten Phase gelingt Selbstlösung noch, am Ende steht die totale Zerstörung.",
    "id": 691
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Wie viele Eskalationsstufen unterscheidet das Modell von Friedrich Glasl?",
    "options": {
      "A": "Sieben Stufen, die in zwei Phasen gegliedert sind.",
      "B": "Neun Stufen, die in drei Phasen gegliedert sind.",
      "C": "Fünf Stufen, die in drei Phasen gegliedert sind.",
      "D": "Zwölf Stufen, die in vier Phasen gegliedert sind."
    },
    "answer": "B",
    "explanation": "Glasl beschreibt neun Stufen in drei Phasen: Win-win, Win-lose, Lose-lose. Die anderen Zahlen gehören nicht zum Modell.",
    "id": 692
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Ausbilder sagt: Der Ofen ist schon wieder nicht gereinigt. Der Auszubildende versteht: Du bist faul. Welches Kommunikationsmodell erklärt den Unterschied zwischen Gesagtem und Gehörtem?",
    "options": {
      "A": "Das Eisbergmodell der Kommunikation nach Freud mit sichtbarer Spitze und unsichtbarem Unterbau.",
      "B": "Das Vier-Seiten-Modell nach Schulz von Thun mit Sachinhalt, Selbstoffenbarung, Beziehung und Appell.",
      "C": "Die Vier-Stufen-Methode der Unterweisung mit Vorbereiten, Vormachen, Nachmachen und Üben.",
      "D": "Die Bedürfnispyramide nach Maslow mit Grundbedürfnissen, Sicherheit, sozialen Bedürfnissen und Selbstverwirklichung."
    },
    "answer": "B",
    "explanation": "Schulz von Thun zeigt, dass jede Nachricht vier Seiten hat und der Empfänger mit verschiedenen Ohren hört. Die anderen Modelle erklären das nicht.",
    "id": 693
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Formulierung entspricht einer Ich-Botschaft?",
    "options": {
      "A": "Du bist wirklich schlampig mit deinem Werkzeug, und das nervt das ganze Team.",
      "B": "Man räumt sein Werkzeug auf, das weiß doch jeder in der Werkstatt und im Betrieb.",
      "C": "Wegen dir müssen die anderen jedes Mal suchen, und das hält den ganzen Betrieb bei der Arbeit auf.",
      "D": "Ich ärgere mich, wenn Werkzeug nicht zurückgelegt wird, weil ich es dann suchen muss."
    },
    "answer": "D",
    "explanation": "Ich-Botschaften beschreiben Beobachtung, Gefühl und Wirkung ohne Vorwurf. Du-Botschaften und Verallgemeinerungen wirken anklagend.",
    "id": 694
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Was gehört zum aktiven Zuhören?",
    "options": {
      "A": "Die Äußerungen des Gegenübers bewerten und mit Ratschlägen ergänzen.",
      "B": "Das Gespräch auf Fakten beschränken und Gefühle des Gegenübers nicht ansprechen.",
      "C": "Das Gesagte mit eigenen Worten zusammenfassen und bei Unklarheiten nachfragen.",
      "D": "Zustimmend nicken und die Aussagen des Gegenübers nicht wiederholen."
    },
    "answer": "C",
    "explanation": "Aktives Zuhören heißt, Inhalte und Gefühle zu spiegeln und nachzufragen. Bewerten, Ratschläge geben oder stummes Nicken ersetzen das nicht.",
    "id": 695
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Auszubildender erscheint häufig verspätet und wirkt müde. Welche Reaktion ist als erste Maßnahme sinnvoll?",
    "options": {
      "A": "Ihm fristlos kündigen, weil Unpünktlichkeit ein wichtiger Grund im Sinne des Gesetzes ist.",
      "B": "Das Verhalten zunächst nicht ansprechen und abwarten, bis es sich von selbst bessert.",
      "C": "Das Verhalten vor der gesamten Gruppe ansprechen, damit alle die Regeln kennen.",
      "D": "Ein vertrauliches Gespräch führen, die Beobachtung schildern und nach Gründen fragen."
    },
    "answer": "D",
    "explanation": "Ein Gespräch klärt Ursachen und zeigt Wertschätzung. Eine fristlose Kündigung ohne Abmahnung ist unverhältnismäßig, Bloßstellen schadet.",
    "id": 696
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Wie beschreibt Tuckman die zweite Phase der Gruppenentwicklung?",
    "options": {
      "A": "Als Storming, in der Rollen und Positionen ausgehandelt werden und Konflikte entstehen.",
      "B": "Als Forming, in der die Mitglieder höflich und zurückhaltend sind und sich erst orientieren.",
      "C": "Als Performing, in der die Gruppe produktiv zusammenarbeitet und Aufgaben gemeinsam löst.",
      "D": "Als Adjourning, in der die Gruppe sich auflöst und die Zusammenarbeit beendet wird."
    },
    "answer": "A",
    "explanation": "Die Phasen lauten Forming, Storming, Norming, Performing. Storming ist die Konfliktphase.",
    "id": 697
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Strategie der Konfliktlösung führt am ehesten zu einem Ergebnis, mit dem beide Seiten zufrieden sind?",
    "options": {
      "A": "Die Durchsetzung der eigenen Position mit Hinweis auf die Hierarchie und die Weisungsbefugnis.",
      "B": "Das Vermeiden des Gesprächs, bis sich die Lage von selbst beruhigt und alle ihre Ruhe haben.",
      "C": "Die kooperative Strategie, bei der beide Interessen erfragt und gemeinsame Lösungen gesucht werden.",
      "D": "Die einseitige Anpassung der schwächeren Seite an die Wünsche der stärkeren Seite."
    },
    "answer": "C",
    "explanation": "Kooperation sucht Lösungen, die beide Interessen berücksichtigen. Durchsetzen oder Vermeiden lassen mindestens eine Seite unzufrieden zurück.",
    "id": 698
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Was kennzeichnet das Harvard-Konzept der Verhandlungsführung?",
    "options": {
      "A": "Die eigene Position bis zum Schluss unverändert verteidigen und Zugeständnisse erst bei Druck machen.",
      "B": "Menschen und Probleme getrennt behandeln und sich auf Interessen statt auf Positionen konzentrieren.",
      "C": "Die Gegenseite persönlich angreifen, um Druck zu erzeugen und die eigenen Forderungen durchzusetzen.",
      "D": "Den ersten Vorschlag der Gegenseite annehmen, um die Verhandlung schnell und ohne Streit zu beenden."
    },
    "answer": "B",
    "explanation": "Das Harvard-Konzept trennt Person und Sache, arbeitet mit Interessen und objektiven Kriterien.",
    "id": 699
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Auszubildender erzählt, dass er im Betrieb ständig gehänselt wird. Welcher Begriff passt, wenn dies systematisch über längere Zeit geschieht?",
    "options": {
      "A": "Teambildung, weil dies zur Gruppenfindung gehört.",
      "B": "Mobbing, also wiederholte und gezielte Schikane einer Person.",
      "C": "Konflikt, also eine einmalige Meinungsverschiedenheit zwischen zwei Personen.",
      "D": "Feedback, also eine gezielte Rückmeldung an einzelne Auszubildende."
    },
    "answer": "B",
    "explanation": "Mobbing ist ein systematisches, wiederholtes Schikanieren. Der Ausbilder muss einschreiten, weil er Fürsorgepflichten hat.",
    "id": 700
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Aufgabe hat der Ausbilder, wenn er Mobbing in der Ausbildungsgruppe bemerkt?",
    "options": {
      "A": "Er hält sich heraus, weil das Verhalten der Jugendlichen als Privatsache gilt.",
      "B": "Er versetzt die Betroffenen in andere Gruppen, damit der Konflikt aus seinem Blickfeld verschwindet.",
      "C": "Er muss eingreifen, mit Beteiligten sprechen und Maßnahmen zur Beendigung ergreifen.",
      "D": "Er wartet ab, bis sich die Eltern der Betroffenen beim Betrieb beschweren."
    },
    "answer": "C",
    "explanation": "Aus der Fürsorgepflicht folgt die Pflicht zu handeln. Wegsehen oder bloße Versetzung des Opfers sind keine Lösung.",
    "id": 701
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Die 17-jährige Auszubildende Mia wird in einer Chatgruppe des Betriebs mit peinlichen Fotos bloßgestellt. Um welche Form handelt es sich?",
    "options": {
      "A": "Um Mobbing, das im persönlichen Kontakt vor Ort stattfindet.",
      "B": "Um Cybermobbing, also Schikane über digitale Medien.",
      "C": "Um einen Beziehungskonflikt, der unter Jugendlichen üblich ist.",
      "D": "Um einen Zielkonflikt zwischen den Auszubildenden der Gruppe."
    },
    "answer": "B",
    "explanation": "Bloßstellung über Messenger oder soziale Medien heißt Cybermobbing. Es erfordert Eingreifen und gegebenenfalls Konsequenzen.",
    "id": 702
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Aussage zu sexueller Belästigung am Arbeitsplatz nach dem AGG ist richtig?",
    "options": {
      "A": "Sie liegt erst bei körperlichen Berührungen vor, verbale Äußerungen, Gesten oder Bilder fallen nicht unter das AGG.",
      "B": "Sie ist ein Verstoß gegen den Betriebsfrieden, der nach dem AGG nicht gesondert geregelt ist.",
      "C": "Sie ist eine Benachteiligung, und Betroffene dürfen sich beschweren; der Arbeitgeber muss Maßnahmen ergreifen.",
      "D": "Sie betrifft Auszubildende erst ab dem 18. Lebensjahr, weil Jugendliche durch das AGG nicht geschützt werden."
    },
    "answer": "C",
    "explanation": "Nach § 3 Abs. 4 AGG ist sexuelle Belästigung eine Benachteiligung. § 13 AGG gibt ein Beschwerderecht, § 12 AGG verpflichtet den Arbeitgeber zu Schutzmaßnahmen.",
    "id": 703
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "An wen kann sich ein Auszubildender mit Problemen im Betrieb wenden, wenn er sich nicht traut, mit dem Ausbilder zu sprechen?",
    "options": {
      "A": "An die Berufsschule, die für Konflikte im Betrieb zuständig ist.",
      "B": "An die Geschäftsleitung, weil keine andere Stelle zuständig ist.",
      "C": "An das Arbeitsgericht, das Beschwerden von Auszubildenden vor einer Klage klärt.",
      "D": "An die Jugend- und Auszubildendenvertretung oder den Betriebsrat."
    },
    "answer": "D",
    "explanation": "Die JAV und der Betriebsrat vertreten Auszubildende. Weitere Anlaufstellen sind die Kammer oder Beratungsstellen.",
    "id": 704
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Entwicklungsaufgabe steht bei Jugendlichen in der Pubertät besonders im Vordergrund?",
    "options": {
      "A": "Die Verstärkung der Bindung an die Eltern und die Übernahme ihrer Werte.",
      "B": "Die Anpassung an die Gleichaltrigengruppe unter Aufgabe eigener Interessen.",
      "C": "Die Ablösung von den Eltern und die Entwicklung einer eigenen Identität.",
      "D": "Die endgültige Festlegung auf einen Beruf ohne Alternativen."
    },
    "answer": "C",
    "explanation": "Identitätsfindung und Autonomie sind zentrale Aufgaben des Jugendalters. Ausbilder sollten das berücksichtigen.",
    "id": 705
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Nach Erikson steht im Jugendalter eine bestimmte Krise im Mittelpunkt. Welche ist es?",
    "options": {
      "A": "Identität gegen Identitätsdiffusion.",
      "B": "Urvertrauen gegen Misstrauen.",
      "C": "Integrität gegen Verzweiflung.",
      "D": "Generativität gegen Stillstand im Beruf."
    },
    "answer": "A",
    "explanation": "Erikson nennt für das Jugendalter die Krise Identität versus Rollenkonfusion. Die anderen Krisen gehören zu anderen Lebensphasen.",
    "id": 706
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Auszubildender konsumiert regelmäßig Alkohol am Arbeitsplatz. Was sollte der Ausbilder zuerst tun?",
    "options": {
      "A": "Sofort abmahnen und die Eltern informieren, ohne vorher ein klärendes Gespräch mit dem Auszubildenden zu führen.",
      "B": "Beobachten, ob weitere Auffälligkeiten auftreten, und erst bei einem Unfall oder Schaden eingreifen.",
      "C": "Ihn bis zur Klärung von der Arbeitsgruppe trennen und alle weiteren Gespräche der Kammer überlassen.",
      "D": "Das Gespräch suchen, Beobachtungen schildern, Hilfsangebote nennen und die vorgesetzte Stelle informieren."
    },
    "answer": "D",
    "explanation": "Ein klärendes Gespräch mit Hilfsangeboten und Einbezug der Verantwortlichen ist angemessen. Es gelten betriebliche Regelungen, und bei Minderjährigen sind die Eltern einzubinden.",
    "id": 707
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welches Verhalten ist ein Anzeichen für Gewaltbereitschaft unter Jugendlichen, auf das Ausbilder achten sollten?",
    "options": {
      "A": "Deutliche Müdigkeit und häufige Verspätung am Morgen.",
      "B": "Starkes Interesse an Computerspielen in der Freizeit.",
      "C": "Sehr gute Leistungen bei gleichzeitiger Zurückhaltung im Team.",
      "D": "Häufige Drohungen, Provokationen und das Abwerten anderer."
    },
    "answer": "D",
    "explanation": "Drohungen und Abwertung können ein Hinweis auf Gewaltbereitschaft sein. Müdigkeit, Spielinteresse oder Zurückhaltung sind für sich genommen keine Anzeichen.",
    "id": 708
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Wie sollte ein Ausbilder ein Kritikgespräch aufbauen?",
    "options": {
      "A": "Mit allgemeinen Vorwürfen beginnen, das Gespräch vor der Gruppe führen und schnell zu einer Entscheidung kommen.",
      "B": "Sachlich beginnen, konkrete Beobachtungen nennen, Gelegenheit zur Stellungnahme geben und gemeinsam Lösungen vereinbaren.",
      "C": "Ohne Vorbereitung zwischen Tür und Angel führen, die Kritik beiläufig im Vorbeigehen nennen und das Gespräch rasch beenden.",
      "D": "Die Kritik schriftlich übermitteln, auf ein Gespräch verzichten und eine Antwort des Auszubildenden nicht abwarten."
    },
    "answer": "B",
    "explanation": "Ein gutes Kritikgespräch ist sachlich, konkret, wertschätzend und lösungsorientiert. Vorwürfe vor Publikum sind unangemessen.",
    "id": 709
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Funktion hat Mediation in einem betrieblichen Konflikt?",
    "options": {
      "A": "Ein Richter entscheidet verbindlich über Schuld und Strafe der Beteiligten im Betrieb.",
      "B": "Der Vorgesetzte ordnet nach Anhörung beider Seiten eine verbindliche Lösung an.",
      "C": "Der Betriebsrat entscheidet verbindlich, wer im Konflikt im Recht ist.",
      "D": "Ein neutraler Dritter unterstützt die Parteien dabei, selbst eine Lösung zu finden."
    },
    "answer": "D",
    "explanation": "Mediation ist ein freiwilliges Verfahren mit neutralem Vermittler. Die Lösung erarbeiten die Beteiligten selbst.",
    "id": 710
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Was besagt das erste Axiom nach Watzlawick?",
    "options": {
      "A": "Jede Kommunikation hat zwei Ebenen.",
      "B": "Kommunikation findet über Sprache statt.",
      "C": "Man kann nicht nicht kommunizieren.",
      "D": "Kommunikation verläuft symmetrisch."
    },
    "answer": "C",
    "explanation": "Auch Schweigen oder Wegsehen sendet eine Botschaft. Die anderen Aussagen sind falsch.",
    "id": 711
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Ausbilder lobt vor der Gruppe, kritisiert aber unter vier Augen. Welche Regel guter Rückmeldung wird damit berücksichtigt?",
    "options": {
      "A": "Kritik gehört unter vier Augen, Lob darf öffentlich erfolgen.",
      "B": "Kritik und Lob erfolgen jeweils vor der gesamten Gruppe.",
      "C": "Lob erfolgt unter vier Augen, Kritik darf vor der Gruppe erfolgen.",
      "D": "Lob und Kritik erfolgen jeweils schriftlich im Ausbildungsnachweis."
    },
    "answer": "A",
    "explanation": "Kritik unter vier Augen wahrt die Würde, Lob wirkt vor der Gruppe motivierend.",
    "id": 712
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Folge kann ein ungelöster Konflikt in der Ausbildungsgruppe haben?",
    "options": {
      "A": "Sinkende Motivation, Leistungsabfall und im Extremfall Abbruch der Ausbildung.",
      "B": "Ein stärkerer Zusammenhalt, weil die Gruppe sich gegen den Konflikt verbündet.",
      "C": "Eine rechtliche Pflicht des Betriebs, die Gruppe aufzulösen und neu zu besetzen.",
      "D": "Eine Verlängerung der Probezeit für alle beteiligten Auszubildenden."
    },
    "answer": "A",
    "explanation": "Konflikte beeinträchtigen Lernklima und Leistung. Positive Folgen sind nicht zu erwarten.",
    "id": 713
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Konflikt entsteht, weil zwei Auszubildende dasselbe Werkzeug beanspruchen. Um welche Konfliktart handelt es sich?",
    "options": {
      "A": "Um einen Verteilungskonflikt um knappe Ressourcen.",
      "B": "Um einen Wertekonflikt über Weltanschauungen.",
      "C": "Um einen Beziehungskonflikt aus alter Feindschaft.",
      "D": "Um einen Zielkonflikt innerhalb einer Person."
    },
    "answer": "A",
    "explanation": "Der Streit betrifft Verteilung begrenzter Mittel. Wert- oder Beziehungskonflikte haben andere Ursachen.",
    "id": 714
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Möglichkeit haben Ausbilder, um Streit in der Gruppe vorzubeugen?",
    "options": {
      "A": "Strenge Kontrolle des Verhaltens durch den Ausbilder ohne Rückmeldung an die Gruppe.",
      "B": "Verzicht auf Gruppenarbeit, damit die Auszubildenden möglichst wenig aufeinandertreffen.",
      "C": "Klare Regeln, transparente Aufgabenverteilung und regelmäßige Gesprächsrunden.",
      "D": "Aufteilung der Aufgaben nach der persönlichen Sympathie des Ausbilders."
    },
    "answer": "C",
    "explanation": "Regeln und Transparenz verhindern Missverständnisse. Intransparente Behandlung fördert Konflikte.",
    "id": 715
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Wie sollte ein Ausbilder auf eine Beschwerde eines Auszubildenden über einen Kollegen reagieren?",
    "options": {
      "A": "Dem Kollegen sofort Gelegenheit zur Stellungnahme geben, ohne den Auszubildenden anzuhören.",
      "B": "Die Beschwerde an die Kammer weiterleiten, ohne selbst mit den Beteiligten zu sprechen.",
      "C": "Die Beschwerde mündlich entgegennehmen und auf jede Dokumentation verzichten.",
      "D": "Ernst nehmen, nachfragen, beide Seiten hören und das Ergebnis dokumentieren."
    },
    "answer": "D",
    "explanation": "Beschwerden sind ernst zu nehmen; beide Seiten müssen gehört werden. Einseitige Anhörung oder das Abtun der Beschwerde verfehlt die Fürsorgepflicht.",
    "id": 716
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Rolle übernimmt der Ausbilder als Vorbild im Konfliktverhalten?",
    "options": {
      "A": "Er zeigt durch eigenes respektvolles Verhalten, wie Konflikte sachlich gelöst werden.",
      "B": "Er zeigt, wie man durch Lautstärke und Nachdruck die eigene Position durchsetzt.",
      "C": "Er hält sich aus Gesprächen heraus, damit die Gruppe ihre Konflikte selbst austrägt, ohne einzugreifen.",
      "D": "Er stellt sich im Streit auf die Seite der stärkeren oder dienstälteren Person."
    },
    "answer": "A",
    "explanation": "Auszubildende lernen am Modell. Respekt und Sachlichkeit des Ausbilders prägen das Verhalten.",
    "id": 717
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Was bedeutet der Begriff Gruppenrolle in der Ausbildungsgruppe?",
    "options": {
      "A": "Die Stellung eines Mitglieds in der Hierarchie des Betriebs, festgelegt im Organigramm des Betriebs.",
      "B": "Die erwartete Verhaltensweise eines Mitglieds, etwa Wortführer, Außenseiter oder Vermittler.",
      "C": "Die Aufgabenverteilung im Ausbildungsplan zwischen den Auszubildenden des Betriebs.",
      "D": "Die Zugehörigkeit eines Mitglieds zu einem bestimmten Lehrjahr des Betriebs."
    },
    "answer": "B",
    "explanation": "Rollen entstehen durch Erwartungen und Verhalten innerhalb der Gruppe. Hierarchie, Aufgabenverteilung und Lehrjahr sind keine Gruppenrollen.",
    "id": 718
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Auszubildender fällt als Außenseiter auf und wird gemieden. Was ist ein sinnvolles Vorgehen?",
    "options": {
      "A": "Den Auszubildenden über längere Zeit getrennt von der Gruppe arbeiten lassen, damit er Ruhe hat.",
      "B": "Ihn ohne Gespräch in eine andere Abteilung versetzen, in der er nicht auffällt.",
      "C": "Die Gruppe bestrafen, ohne vorher die Hintergründe des Verhaltens zu klären.",
      "D": "Teamübungen, gemeinsame Aufgaben und Gespräche, um Integration zu fördern."
    },
    "answer": "D",
    "explanation": "Integration gelingt durch gemeinsame Aufgaben und Gespräche. Isolation verstärkt das Problem.",
    "id": 719
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Bedeutung hat das Elternhaus bei minderjährigen Auszubildenden mit Konflikten?",
    "options": {
      "A": "Eltern sind als gesetzliche Vertreter einzubeziehen, wenn schwerwiegende Probleme auftreten.",
      "B": "Eltern werden über Probleme nicht informiert, weil die Ausbildung eine rein betriebliche Angelegenheit ist.",
      "C": "Eltern entscheiden über die Inhalte der Ausbildung, sobald Konflikte im Betrieb auftreten.",
      "D": "Eltern sind für Fragen der Abschlussprüfung zuständig und werden dazu von der Kammer geladen."
    },
    "answer": "A",
    "explanation": "Bei Minderjährigen sind die gesetzlichen Vertreter zu beteiligen. Die Ausbildungsinhalte bestimmt jedoch die Ausbildungsordnung.",
    "id": 720
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Regel gilt für die Dokumentation von Konfliktgesprächen?",
    "options": {
      "A": "Wesentliche Inhalte und Vereinbarungen werden sachlich festgehalten.",
      "B": "Es werden Gesprächsnotizen angefertigt, die den Beteiligten nicht gezeigt werden.",
      "C": "Es wird festgehalten, was den Auszubildenden betrifft und belastet.",
      "D": "Notizen werden im Betrieb für alle Beteiligten frei zugänglich abgelegt."
    },
    "answer": "A",
    "explanation": "Sachliche Dokumentation hilft bei späterer Klärung. Daten sind jedoch vertraulich zu behandeln.",
    "id": 721
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Was beschreibt der Begriff Konfliktfähigkeit?",
    "options": {
      "A": "Die Fähigkeit, Konflikte zu erkennen, anzusprechen und konstruktiv zu bewältigen.",
      "B": "Die Fähigkeit, Konflikten aus dem Weg zu gehen und Streit frühzeitig zu vermeiden.",
      "C": "Die Fähigkeit, andere in Auseinandersetzungen zu überstimmen und sich durchzusetzen.",
      "D": "Die Fähigkeit, auf Kritik zu verzichten und Widerspruch gegenüber Vorgesetzten zu unterlassen."
    },
    "answer": "A",
    "explanation": "Konfliktfähigkeit heißt konstruktiver Umgang mit Konflikten statt Vermeidung oder Dominanz.",
    "id": 722
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Folge hat Dauerstress für Auszubildende am ehesten?",
    "options": {
      "A": "Bessere Lernleistung und höhere Motivation durch anhaltenden Druck.",
      "B": "Mehr Kreativität bei Problemlösungen durch den ständigen Zeitdruck.",
      "C": "Konzentrationsprobleme, Fehlzeiten und gesundheitliche Beschwerden.",
      "D": "Eine höhere Ausbildungsvergütung als Ausgleich für die Belastung."
    },
    "answer": "C",
    "explanation": "Anhaltender Stress mindert Leistung und Gesundheit. Ausbilder sollten Überforderung erkennen.",
    "id": 723
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Maßnahme unterstützt die soziale Entwicklung von Auszubildenden im Betrieb?",
    "options": {
      "A": "Übertragung von Verantwortung, Teamarbeit und regelmäßige Rückmeldung.",
      "B": "Isolierte Routineaufgaben ohne Austausch mit dem Team über längere Zeit.",
      "C": "Verbot privater Gespräche während der gesamten Arbeitszeit im Betrieb.",
      "D": "Ausschluss von Besprechungen, damit sich die Auszubildenden auf Aufgaben konzentrieren."
    },
    "answer": "A",
    "explanation": "Verantwortung, Teamarbeit und Feedback fördern soziale Kompetenz.",
    "id": 724
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Auszubildender sagt im Gespräch: Das ist mir alles zu viel. Worauf kommt es in der Antwort besonders an?",
    "options": {
      "A": "Die Aufgaben als normale Anforderung erklären und auf die Berufsschule verweisen.",
      "B": "Auf Verständnis zeigen, nachfragen und gemeinsam Entlastung planen.",
      "C": "Ihm weitere Aufgaben übertragen, um ihn abzuhärten und zu fordern.",
      "D": "Ihn auf die Probezeit hinweisen und eine schriftliche Stellungnahme verlangen."
    },
    "answer": "B",
    "explanation": "Wertschätzendes Nachfragen schafft Vertrauen. Abwerten verschärft die Überforderung.",
    "id": 725
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche der folgenden Strategien wird als Win-lose-Strategie bezeichnet?",
    "options": {
      "A": "Beide Seiten gewinnen durch einen Kompromiss.",
      "B": "Beide Seiten verlieren gleichermaßen.",
      "C": "Die Gewinne und Verluste beider Seiten gleichen sich aus.",
      "D": "Eine Seite setzt sich durch, die andere verliert."
    },
    "answer": "D",
    "explanation": "Win-lose bedeutet Sieg der einen, Niederlage der anderen Seite. Win-win und Lose-lose sind andere Ausgänge.",
    "id": 726
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Was gilt für Gewaltvorfälle im Betrieb zwischen Auszubildenden?",
    "options": {
      "A": "Sie sind Privatsache der Auszubildenden und bleiben für das Ausbildungsverhältnis ohne Folgen.",
      "B": "Sie sind ernst zu nehmen, zu dokumentieren und können arbeits- sowie strafrechtliche Folgen haben.",
      "C": "Sie führen zum Ausschluss von der Abschlussprüfung, sobald die Kammer davon erfährt und den Vorfall prüft.",
      "D": "Sie sind der Kammer zu melden, wenn diese ausdrücklich danach fragt, sonst entfällt eine Pflicht."
    },
    "answer": "B",
    "explanation": "Gewalt verletzt Pflichten aus dem Ausbildungsverhältnis und kann strafbar sein.",
    "id": 727
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Funktion hat die Jugend- und Auszubildendenvertretung (JAV) bei Konflikten?",
    "options": {
      "A": "Sie ist für die Durchführung der Abschlussprüfung im Auftrag der Kammer zuständig.",
      "B": "Sie vertritt die Interessen der Jugendlichen gegenüber Betriebsrat und Arbeitgeber.",
      "C": "Sie entscheidet über Kündigungen von Auszubildenden gemeinsam mit der Geschäftsleitung.",
      "D": "Sie erstellt den betrieblichen Ausbildungsplan für alle Auszubildenden des Betriebs."
    },
    "answer": "B",
    "explanation": "Die JAV nimmt die Belange Jugendlicher wahr (§ 60 ff. BetrVG). Sie entscheidet nicht allein über Kündigungen.",
    "id": 728
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Was bedeutet Empathie in der Kommunikation mit Auszubildenden?",
    "options": {
      "A": "Dem Gegenüber in Gesprächen zustimmen, um Konflikte und Spannungen zu vermeiden.",
      "B": "Die eigene Meinung zurückhalten und Gefühle im Gespräch möglichst nicht beachten.",
      "C": "Sich in die Lage des Gegenübers hineinversetzen und dessen Gefühle ernst nehmen.",
      "D": "Fehler des Gegenübers übersehen und auf Rückmeldungen im Gespräch verzichten."
    },
    "answer": "C",
    "explanation": "Empathie bedeutet Verständnis für die Gefühle des anderen, ohne zwingend zuzustimmen.",
    "id": 729
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Wie wird ein Konflikt genannt, der auf unterschiedlichen Zielvorstellungen beruht?",
    "options": {
      "A": "Verteilungskonflikt.",
      "B": "Zielkonflikt.",
      "C": "Rollenkonflikt.",
      "D": "Beziehungskonflikt."
    },
    "answer": "B",
    "explanation": "Zielkonflikte entstehen aus unvereinbaren Zielen; Verteilungs- und Rollenkonflikte haben andere Ursachen.",
    "id": 730
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Haltung unterstützt eine gute Lernatmosphäre bei Konflikten?",
    "options": {
      "A": "Strenge, Distanz und Kontrolle.",
      "B": "Wertschätzung, Offenheit und Fairness.",
      "C": "Wettbewerb, Druck und Vergleich.",
      "D": "Zurückhaltung, Schweigen und Abwarten."
    },
    "answer": "B",
    "explanation": "Eine wertschätzende Haltung stärkt Vertrauen. Strenge, Druck und Zurückhaltung schaden.",
    "id": 731
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Auszubildender hat Leistungsprobleme und zieht sich zurück. Welche Hilfe kann der Betrieb anbieten?",
    "options": {
      "A": "Abmahnung mit Hinweis auf die Ausbildungsordnung und Androhung der Kündigung.",
      "B": "Wechsel in eine andere Ausbildungsabteilung ohne vorheriges Gespräch.",
      "C": "Gespräch, Lernberatung und gegebenenfalls ausbildungsbegleitende Hilfen.",
      "D": "Kürzung der Ausbildungsvergütung bis zur Leistungsverbesserung."
    },
    "answer": "C",
    "explanation": "Unterstützung hilft Rückzug und Leistungsabfall zu überwinden. Abmahnung, Versetzung ohne Gespräch oder Kürzen der Vergütung helfen nicht.",
    "id": 732
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Was gehört zu einer sachlichen Konfliktklärung?",
    "options": {
      "A": "Trennung von Sach- und Beziehungsebene und Beschreibung statt Bewertung.",
      "B": "Verallgemeinerungen, die das Verhalten der Person auf den Punkt bringen.",
      "C": "Schuldzuweisungen als Einstieg, damit der Auslöser gleich benannt wird.",
      "D": "Gespräche in Anwesenheit Dritter, ohne dass die Beteiligten zugestimmt haben."
    },
    "answer": "A",
    "explanation": "Sachlichkeit heißt konkrete Beschreibung statt Vorwurf. Verallgemeinerungen eskalieren.",
    "id": 733
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Wie sollte ein Ausbilder mit Jugendlichen umgehen, die Autorität infrage stellen?",
    "options": {
      "A": "Mit Strafarbeiten reagieren und die Regeln bei jedem Verstoß verschärfen.",
      "B": "Die Regeln lockern und die Diskussion mit den Jugendlichen vermeiden.",
      "C": "Das Verhalten zunächst beobachten und bei groben Verstößen mit den Jugendlichen sprechen.",
      "D": "Klare Regeln benennen, Grenzen respektvoll durchsetzen und Gesprächsbereitschaft zeigen."
    },
    "answer": "D",
    "explanation": "Jugendliche testen Grenzen. Konsequente und respektvolle Haltung gibt Orientierung.",
    "id": 734
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Was bedeutet Rollenspiel als Methode bei Konfliktschulung?",
    "options": {
      "A": "Eine benotete Prüfung, in der Auszubildende ihre Konfliktfähigkeit vor der Kammer nachweisen.",
      "B": "Eine Pflichtveranstaltung für Ausbilder, in der Streitfälle aus dem Betrieb rechtlich beurteilt werden.",
      "C": "Konfliktsituationen werden gespielt, damit Verhaltensweisen erprobt und reflektiert werden können.",
      "D": "Eine gesetzliche Vorgabe zur Konfliktlösung, die das Berufsbildungsgesetz für Betriebe festlegt."
    },
    "answer": "C",
    "explanation": "Im Rollenspiel probiert man Verhalten gefahrlos aus. Es ist eine Lernmethode, keine Prüfung.",
    "id": 735
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Aufgabe hat der Betrieb nach § 12 AGG bei Benachteiligungen?",
    "options": {
      "A": "Er muss erst handeln, wenn die Betroffenen eine Beschwerde schriftlich einreichen.",
      "B": "Er wird erst tätig, wenn Betroffene Klage vor dem Arbeitsgericht erheben.",
      "C": "Er muss vorbeugen und bei Verstößen geeignete Maßnahmen ergreifen.",
      "D": "Er darf Betroffene bei Beschwerden versetzen oder entlassen."
    },
    "answer": "C",
    "explanation": "Der Arbeitgeber muss Benachteiligungen verhindern und bei Vorfällen handeln.",
    "id": 736
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welche Frage gehört zur Reflexion nach einem gelösten Konflikt?",
    "options": {
      "A": "Wer war schuld, und welche Strafe soll die verantwortliche Person erhalten?",
      "B": "Wann darf der Konflikt endlich als vergessen und erledigt gelten?",
      "C": "Wer hat in diesem Konflikt am meisten verloren und wer gewonnen?",
      "D": "Was haben wir gelernt und wie vermeiden wir ähnliche Konflikte künftig?"
    },
    "answer": "D",
    "explanation": "Reflexion zielt auf Lernen und Vorbeugung, nicht auf Bestrafung.",
    "id": 737
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Der Ausbilder bemerkt, dass sich die Stimmung in der Gruppe wegen einer ungerechten Aufgabenverteilung verschlechtert. Was ist angebracht?",
    "options": {
      "A": "Die Verteilung transparent machen und gemeinsam mit der Gruppe überarbeiten.",
      "B": "Die Kritik der Gruppe nicht beachten und die bisherige Verteilung beibehalten.",
      "C": "Die Gruppe zu einer Aussprache verpflichten und die Verteilung danach unverändert lassen.",
      "D": "Die Verteilung künftig durch das Los festlegen und nicht mehr besprechen."
    },
    "answer": "A",
    "explanation": "Transparenz und Beteiligung bauen Spannungen ab. Ignorieren verschärft sie.",
    "id": 738
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Welcher Grundsatz gilt bei der Behandlung personenbezogener Daten aus Konfliktgesprächen?",
    "options": {
      "A": "Sie dürfen den Beschäftigten des Betriebs zur Information mitgeteilt werden.",
      "B": "Sie sind vertraulich zu behandeln und nur an Berechtigte weiterzugeben.",
      "C": "Sie dürfen an die Berufsschule weitergegeben werden, ohne dass der Auszubildende zustimmt.",
      "D": "Sie gehören in die Personalakte der Kollegen, die am Gespräch beteiligt waren."
    },
    "answer": "B",
    "explanation": "Datenschutz verlangt vertrauliche Behandlung personenbezogener Daten.",
    "id": 739
  },
  {
    "domain": "ha3_konflikte_entwicklung",
    "question": "Ein Auszubildender will wegen eines Streits abbrechen. Was sollte der Ausbilder tun?",
    "options": {
      "A": "Den Aufhebungsvertrag sofort vorbereiten, damit der Abbruch ohne Streit abläuft.",
      "B": "Dem Azubi die Entscheidung überlassen und erst nach der Kündigung ein Gespräch führen.",
      "C": "Ihn auf die Folgen des Abbruchs hinweisen und eine Bedenkzeit ohne weiteres Gespräch einräumen.",
      "D": "Das Gespräch suchen, Ursachen klären, Alternativen aufzeigen und gegebenenfalls Hilfe holen."
    },
    "answer": "D",
    "explanation": "Ein Gespräch kann Abbrüche vermeiden. Auch Kammer oder Beratungsstellen können unterstützen.",
    "id": 740
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ausbilderin Frau Keller bewertet den Auszubildenden Tim in allen Kategorien gut, weil er im Fachgespräch brillierte. Seine Teamarbeit war aber nachweislich schwach. Welcher Beurteilungsfehler liegt vor?",
    "options": {
      "A": "Recency-Effekt: die zuletzt beobachtete Leistung bestimmt die Bewertung der Auszubildenden",
      "B": "Mildefehler: die Ausbilderin vergibt aus Wohlwollen zu gute Noten an die Auszubildenden",
      "C": "Halo-Effekt: ein hervorstechendes Merkmal überstrahlt die Bewertung aller anderen Merkmale",
      "D": "Kontrasteffekt: Tim wird mit einem zuvor beurteilten, deutlich schwächeren Azubi verglichen"
    },
    "answer": "C",
    "explanation": "Beim Halo-Effekt (Überstrahlungseffekt) färbt ein einzelnes starkes Merkmal die Gesamtbeurteilung. Hier wird die schwache Teamarbeit nicht mehr sichtbar. Mildefehler, Recency und Kontrast beschreiben andere Verzerrungen, die im Fall nicht vorkommen.",
    "id": 741
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Ausbilder vergibt bei der Beurteilung seiner zwölf Azubis fast ausschließlich die Noten 3 und 4, auch bei klar herausragenden und klar schwachen Leistungen. Wie heißt dieser Fehler?",
    "options": {
      "A": "Tendenz zur Mitte: extreme Bewertungen werden vermieden",
      "B": "Hierarchieeffekt: die Stellung im Betrieb bestimmt die Note",
      "C": "Sympathiefehler: beliebte Azubis erhalten bessere Noten",
      "D": "Strengefehler: die Azubis werden insgesamt zu schlecht bewertet"
    },
    "answer": "A",
    "explanation": "Die Tendenz zur Mitte führt dazu, dass nur mittlere Skalenwerte genutzt werden und Unterschiede verschwinden. Ein Strengefehler läge vor, wenn grundsätzlich zu niedrig bewertet würde, ein Sympathiefehler, wenn Zu- oder Abneigung die Note lenkt.",
    "id": 742
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Vor dem Beurteilungsgespräch im Dezember erinnert sich Ausbilder Dahl nur an die Fehler der letzten zwei Wochen und bewertet danach das ganze Ausbildungshalbjahr. Welcher Effekt wirkt hier?",
    "options": {
      "A": "Projektion: eigene Schwächen werden dem Azubi zugeschrieben",
      "B": "Halo-Effekt: ein Merkmal überstrahlt die anderen Merkmale",
      "C": "Primacy-Effekt: der erste Eindruck bestimmt das Urteil",
      "D": "Recency-Effekt: zuletzt Erlebtes wird überbewertet"
    },
    "answer": "D",
    "explanation": "Beim Recency-Effekt prägen die jüngsten Beobachtungen das Urteil über den gesamten Zeitraum. Der Primacy-Effekt würde den ersten Eindruck betreffen, der Halo-Effekt ein einzelnes Merkmal. Gegenmittel ist eine laufende, schriftliche Beobachtung.",
    "id": 743
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Nach einem sehr schwachen Auszubildenden erscheint dem Ausbilder die durchschnittliche Leistung von Lena als hervorragend, obwohl sie nur das Soll erfüllt. Welcher Fehler liegt vor?",
    "options": {
      "A": "Selbsterfüllende Prophezeiung: Lena erfüllt die Erwartung des Ausbilders",
      "B": "Strengefehler: er legt zu hohe Maßstäbe an alle Auszubildenden an",
      "C": "Kontrasteffekt: die Bewertung hängt von der vorher beurteilten Person ab",
      "D": "Tendenz zur Mitte: er meidet sehr gute und sehr schlechte Noten"
    },
    "answer": "C",
    "explanation": "Beim Kontrasteffekt wird eine Leistung im Vergleich zur unmittelbar zuvor beurteilten bewertet statt am Lernziel. Richtig wäre die sachliche Bezugsnorm, also der Vergleich mit den festgelegten Anforderungen.",
    "id": 744
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Eine Ausbilderin gibt dem Azubi Murat bessere Noten, weil beide im selben Fußballverein spielen und sich privat gut verstehen. Wie nennt man diese Verzerrung?",
    "options": {
      "A": "Kontrastfehler: ein Vergleich mit anderen Azubis verzerrt das Urteil",
      "B": "Hierarchiefehler: die Position des Azubis lenkt die Note",
      "C": "Sympathiefehler: Zuneigung beeinflusst die sachliche Beurteilung",
      "D": "Mildefehler: die Azubis werden insgesamt wohlwollend bewertet"
    },
    "answer": "C",
    "explanation": "Beim Sympathiefehler fließen persönliche Zuneigung oder Abneigung in die Note ein. Ein Mildefehler träfe alle Azubis gleichermaßen, hier wird aber eine einzelne Person bevorzugt.",
    "id": 745
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ausbilder Brandt erwartet von Azubis mit Hauptschulabschluss grundsätzlich wenig und bewertet sie deshalb im Mittel eine Note schlechter als andere. Was ist das?",
    "options": {
      "A": "Halo-Effekt: ein starkes Merkmal überstrahlt die Bewertung",
      "B": "Recency-Effekt: die letzte Leistung zählt am stärksten",
      "C": "Mildefehler: Schwächen werden systematisch übersehen",
      "D": "Vorurteilsfehler: die Gruppe ersetzt die Einzelleistung"
    },
    "answer": "D",
    "explanation": "Beim Vorurteils- oder Stereotypenfehler wird nicht die individuelle Leistung beurteilt, sondern ein Bild von einer ganzen Gruppe. Das verstößt auch gegen das Gebot der Gleichbehandlung.",
    "id": 746
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Ausbilder bewertet alle seine Azubis seit Jahren streng und sagt: Eine Eins gibt es bei mir nicht. Welcher Fehler liegt vor?",
    "options": {
      "A": "Tendenz zur Mitte: durchschnittliche Noten werden bevorzugt",
      "B": "Strengefehler: zu strenge Maßstäbe, durchweg schlechte Noten",
      "C": "Sympathiefehler: einzelne Azubis werden ohne sachlichen Grund bevorzugt",
      "D": "Mildefehler: Schwächen werden aus Wohlwollen ausgeblendet"
    },
    "answer": "B",
    "explanation": "Der Strengefehler ist das Gegenstück zum Mildefehler. Gemessen werden sollte an festgelegten Lernzielen, nicht an einem persönlichen Maßstab, der Bestleistungen grundsätzlich ausschließt.",
    "id": 747
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Eine Ausbilderin ist selbst sehr ordentlich und bewertet unordentliche Azubis auffallend schlecht, auch wenn deren Arbeitsergebnisse fachlich einwandfrei sind. Was beschreibt dies am besten?",
    "options": {
      "A": "Mildefehler: Fehler werden aus Wohlwollen zu wenig beachtet",
      "B": "Halo-Effekt: ein positives Merkmal färbt die Beurteilung ab",
      "C": "Kontrasteffekt: die Vorgänger bestimmen den Vergleichsmaßstab",
      "D": "Projektion: eigene Maßstäbe werden auf andere übertragen"
    },
    "answer": "D",
    "explanation": "Bei der Projektion wird das eigene Verhalten oder Empfinden zur Messlatte. Die fachliche Leistung bleibt dabei unberücksichtigt. Abhilfe schafft ein Beurteilungsbogen mit klar beschriebenen Kriterien.",
    "id": 748
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ausbilder Weiß hält Azubi Jonas für unmotiviert und deutet jede kurze Pause als Beleg dafür. Jonas zieht sich daraufhin zurück und arbeitet tatsächlich schlechter. Welcher Mechanismus wirkt hier?",
    "options": {
      "A": "Mildefehler: der Ausbilder bewertet zu wohlwollend",
      "B": "Selbsterfüllende Prophezeiung: Erwartung verändert das Verhalten",
      "C": "Tendenz zur Mitte: der Ausbilder vermeidet klare Urteile",
      "D": "Recency-Effekt: die letzte Leistung bestimmt das Urteil"
    },
    "answer": "B",
    "explanation": "Bei einer selbsterfüllenden Prophezeiung (Pygmalion-Effekt, hier negativ) beeinflusst die Erwartung das Verhalten und bestätigt sich dadurch selbst. Hilfreich sind Rückfragen und das Prüfen der eigenen Annahme.",
    "id": 749
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Maßnahme senkt das Risiko von Beurteilungsfehlern am wirksamsten?",
    "options": {
      "A": "Die Meinung der erfahrensten Fachkraft im Betrieb übernehmen und als Urteil in den Bogen eintragen",
      "B": "Beobachtungen schriftlich festhalten und mit festen Kriterien abgleichen.",
      "C": "Die Azubis nach dem Notenmittelwert des Vorjahres bewerten, weil sich dadurch Unterschiede zwischen den Beurteilern ausgleichen",
      "D": "Das Urteil am Tag des Gesprächs spontan aus dem Gedächtnis fällen, um möglichst unbefangen zu bleiben"
    },
    "answer": "B",
    "explanation": "Dokumentierte, kriterienbezogene Beobachtungen über längere Zeit verringern Gedächtnisfehler und Stimmungseinflüsse. Eine Beurteilung aus dem Gedächtnis oder nach einem festen Mittelwert verstärkt die typischen Verzerrungen.",
    "id": 750
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Was ist das wichtigste Ziel eines Beurteilungsgesprächs in der Ausbildung?",
    "options": {
      "A": "Die Ausbildungsdauer im Gespräch vertraglich verändern",
      "B": "Dem Azubi einmal klar die Fehler der ganzen Ausbildung aufzählen",
      "C": "Stärken und Entwicklungsfelder klären und gemeinsam Ziele vereinbaren",
      "D": "Die Note für das Zeugnis durch den Ausbilder verbindlich und endgültig festlegen"
    },
    "answer": "C",
    "explanation": "Das Beurteilungsgespräch dient der Förderung: Rückmeldung zum Leistungsstand und zu Verhalten, Reflexion mit dem Azubi und vereinbarte nächste Schritte. Es ist weder Abrechnung noch Vertragsverhandlung.",
    "id": 751
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ausbilder Sommer plant ein Beurteilungsgespräch. Welche Reihenfolge der Gesprächsphasen ist sinnvoll?",
    "options": {
      "A": "Selbsteinschätzung, Zielvereinbarung, Begrüßung, Rückmeldung des Ausbilders",
      "B": "Begrüßung, Selbsteinschätzung des Azubis, Rückmeldung des Ausbilders, Zielvereinbarung",
      "C": "Rückmeldung des Ausbilders, Begrüßung, Zielvereinbarung, Selbsteinschätzung",
      "D": "Zielvereinbarung, Rückmeldung des Ausbilders, Begrüßung, Selbsteinschätzung"
    },
    "answer": "B",
    "explanation": "Zuerst wird eine gute Gesprächsatmosphäre geschaffen, dann äußert sich der Azubi zur eigenen Einschätzung, danach folgt die Fremdsicht und zuletzt werden gemeinsame Ziele festgelegt. So lassen sich Abweichungen von Selbst- und Fremdbild konstruktiv besprechen.",
    "id": 752
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Bei der Kritik an einem Azubi achten Sie auf eine hilfreiche Formulierung. Welche Aussage entspricht den Regeln für wirksame Kritik?",
    "options": {
      "A": "Sie haben dreimal die Maschine nicht abgeschaltet; das gefährdet Kollegen",
      "B": "Sie sind einfach nachlässig und denken kaum an die anderen Kollegen",
      "C": "Das war schon wieder typisch für Sie und Ihre ganze Generation",
      "D": "Man müsste mal darüber reden, dass hier vieles schiefläuft, ohne dass jemand angesprochen wird"
    },
    "answer": "A",
    "explanation": "Wirksame Kritik beschreibt konkretes, beobachtbares Verhalten, nennt die Folge und bewertet nicht die Person. Verallgemeinerungen mit immer, nie oder typisch sowie Pauschalurteile verhärten die Fronten.",
    "id": 753
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Ausbilder möchte mit einem Multiple-Choice-Test Fachwissen prüfen. Welche Eigenschaft ist dafür typisch?",
    "options": {
      "A": "Die Aufgaben erfassen besonders gut die berufliche Handlungsfähigkeit im Betrieb.",
      "B": "Die Auswertung ist objektiv, erfasst aber praktisches Können nur eingeschränkt.",
      "C": "Die Antworten der Azubis zeigen ihr freies Formulieren und ihre Argumentationsfähigkeit.",
      "D": "Die Bewertung hängt stark vom Urteil des jeweiligen Prüfers im Einzelfall ab."
    },
    "answer": "B",
    "explanation": "Bei Multiple-Choice-Aufgaben steht der Lösungsschlüssel fest, daher ist die Auswertungsobjektivität hoch. Praktisches Können, Formulieren und Argumentieren lassen sich so jedoch kaum messen. Eine stark prüferabhängige Bewertung ist gerade kein Merkmal geschlossener Aufgaben.",
    "id": 754
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Azubi hat heute Morgen einen Fehler gemacht. Wann sollte das Feedback dazu idealerweise gegeben werden?",
    "options": {
      "A": "Zeitnah, am besten noch am selben Tag, und unter vier Augen",
      "B": "Vor versammelter Abteilung, damit andere daraus lernen",
      "C": "Erst nach dem Ausbildungsende im Abschlusszeugnis",
      "D": "Gesammelt im Halbjahresgespräch, damit das Bild insgesamt abgerundet ist"
    },
    "answer": "A",
    "explanation": "Feedback wirkt, wenn es zeitnah, konkret und in geschütztem Rahmen erfolgt. Je länger die Beobachtung zurückliegt, desto weniger kann der Azubi sie nachvollziehen; öffentliche Kritik beschämt.",
    "id": 755
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Eine Auszubildende erhält Feedback und beginnt sofort, sich zu rechtfertigen. Welche Regel gilt für den Feedbacknehmer?",
    "options": {
      "A": "Das Feedback annehmen und ohne Nachfragen sofort umsetzen",
      "B": "Erst Gegenkritik am Ausbilder üben und dann zuhören",
      "C": "Zuhören, nachfragen, nicht rechtfertigen und selbst entscheiden",
      "D": "Sofort alle Einwände vorbringen, damit der Ausbilder sein Urteil ändert"
    },
    "answer": "C",
    "explanation": "Feedbacknehmer hören zunächst aufmerksam zu, klären Verständnisfragen und entscheiden danach selbst. Rechtfertigung blockiert den Lerneffekt. Feedback ist ein Angebot, kein Urteil.",
    "id": 756
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Im Johari-Fenster beschreibt der Bereich, den andere an Ihnen sehen, Sie selbst aber nicht, den sogenannten:",
    "options": {
      "A": "Verborgenen Bereich",
      "B": "Öffentlichen Bereich",
      "C": "Unbekannten Bereich",
      "D": "Blinden Fleck"
    },
    "answer": "D",
    "explanation": "Der blinde Fleck umfasst Verhalten und Wirkung, die nur Dritte wahrnehmen. Er wird durch Feedback kleiner. Der öffentliche Bereich ist beiden bekannt, der verborgene nur dem Betroffenen, der unbekannte keinem von beiden.",
    "id": 757
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Im Gespräch zeigt sich, dass ein Azubi seine Teamfähigkeit mit gut, der Ausbilder sie aber mit ausreichend bewertet. Was ist der beste Umgang?",
    "options": {
      "A": "Die Selbsteinschätzung als Fehler des Azubis zurückweisen",
      "B": "Beide Sichtweisen mit Beispielen vergleichen und Gründe klären",
      "C": "Den Mittelwert beider Noten bilden und das Thema beenden",
      "D": "Die Note des Ausbilders gilt und wird dem Azubi nicht weiter begründet"
    },
    "answer": "B",
    "explanation": "Abweichungen zwischen Selbst- und Fremdbild sind ein Lernanlass. Mit Beispielen wird sichtbar, worauf sich die jeweilige Einschätzung stützt. Ein reiner Mittelwert oder eine Anweisung bringen keine Einsicht.",
    "id": 758
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Ausbilder vergleicht die heutige Leistung von Azubi Emre mit dessen Ergebnissen vom Vorjahr und stellt eine deutliche Verbesserung fest. Welche Bezugsnorm nutzt er?",
    "options": {
      "A": "Soziale Bezugsnorm: Vergleich mit den anderen Azubis der Gruppe, die zum gleichen Zeitpunkt ausgebildet werden",
      "B": "Statistische Bezugsnorm: Vergleich mit dem Bundesdurchschnitt aller Auszubildenden des Berufs im selben Jahr",
      "C": "Individuelle Bezugsnorm: Vergleich mit früherer eigener Leistung.",
      "D": "Sachliche Bezugsnorm: Vergleich mit festgelegten Lernzielen der Ausbildungsordnung und des Betriebs"
    },
    "answer": "C",
    "explanation": "Die individuelle Bezugsnorm misst den Fortschritt einer Person an ihrem eigenen Ausgangsstand. Sie ist motivierend, sagt aber nichts darüber, ob die Ausbildungsziele erreicht sind.",
    "id": 759
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Die Ausbilderin vergleicht die Lötarbeit von Nina mit den Ergebnissen der anderen vier Azubis im selben Lehrjahr. Welche Bezugsnorm liegt zugrunde?",
    "options": {
      "A": "Normative Bezugsnorm: Vergleich mit Prüfungsvorgaben",
      "B": "Individuelle Bezugsnorm: Vergleich mit früherem Stand",
      "C": "Soziale Bezugsnorm: Vergleich mit der Gruppe",
      "D": "Sachliche Bezugsnorm: Vergleich mit den Lernzielen"
    },
    "answer": "C",
    "explanation": "Die soziale Bezugsnorm ordnet eine Leistung innerhalb einer Vergleichsgruppe ein. Für die Frage, ob ein Lernziel erreicht wurde, ist die sachliche Bezugsnorm besser geeignet.",
    "id": 760
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ausbilder Klein prüft, ob Azubi Paul das Lernziel Ein Kundengespräch strukturiert führen erreicht hat, und misst dies an einer Checkliste mit festgelegten Kriterien. Welche Bezugsnorm liegt vor?",
    "options": {
      "A": "Individuelle Bezugsnorm: Vergleich mit dem früheren Stand",
      "B": "Sachliche Bezugsnorm: Vergleich mit definierten Lernzielen",
      "C": "Soziale Bezugsnorm: Vergleich mit den Mitazubis",
      "D": "Zeitliche Bezugsnorm: Vergleich mit der Dauer der Ausbildung"
    },
    "answer": "B",
    "explanation": "Bei der sachlichen Bezugsnorm entscheidet das erreichte Ziel, nicht der Vergleich mit Personen. Sie ist die Grundlage fairer Leistungsfeststellung in der Ausbildung.",
    "id": 761
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Zwei Ausbilder bewerten dieselbe Arbeitsprobe unabhängig voneinander und kommen zu stark unterschiedlichen Noten. Welches Gütekriterium ist verletzt?",
    "options": {
      "A": "Praktikabilität: die Prüfung ist für den Betrieb zu aufwendig und teuer",
      "B": "Objektivität: das Ergebnis hängt von der beurteilenden Person ab",
      "C": "Reliabilität: die Messung ist nicht wiederholbar genau",
      "D": "Validität: es wird nicht das gemessen, was gemessen werden soll"
    },
    "answer": "B",
    "explanation": "Objektivität bedeutet, dass das Ergebnis unabhängig von der prüfenden Person ist. Klare Kriterien, Bewertungsraster und Absprachen verbessern sie.",
    "id": 762
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Test misst die Rechtschreibung, soll aber das Kundenverständnis erfassen. Welches Gütekriterium ist besonders betroffen?",
    "options": {
      "A": "Reliabilität: der Test liefert bei Wiederholung andere Ergebnisse",
      "B": "Objektivität: das Ergebnis hängt von der Person des Prüfers ab",
      "C": "Ökonomie: der Test dauert zu lange und ist zu teuer",
      "D": "Validität: der Test misst nicht das, was er messen soll"
    },
    "answer": "D",
    "explanation": "Validität (Gültigkeit) fragt, ob ein Verfahren tatsächlich das erfasst, was beurteilt werden soll. Ein Test zu Rechtschreibung sagt wenig über Kundenverständnis aus.",
    "id": 763
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Dieselbe Prüfung ergibt bei derselben Person nach zwei Tagen ohne Lernen völlig andere Punktzahlen. Welches Gütekriterium ist vor allem verletzt?",
    "options": {
      "A": "Reliabilität: die Messung ist nicht zuverlässig.",
      "B": "Fairness: die Azubis erhalten unterschiedliche Aufgaben und damit ungleiche Chancen in der Prüfung",
      "C": "Validität: der Inhalt der Prüfung passt nicht zum Lernziel der Ausbildung und zum Berufsbild",
      "D": "Objektivität: die Auswertung hängt von der Person des Prüfers und seiner Tagesform ab"
    },
    "answer": "A",
    "explanation": "Reliabilität beschreibt die Genauigkeit und Wiederholbarkeit einer Messung. Stark schwankende Ergebnisse unter gleichen Bedingungen deuten auf eine unzuverlässige Messung hin.",
    "id": 764
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Wozu dient die Zwischenprüfung in der Berufsausbildung?",
    "options": {
      "A": "Sie ermittelt den Ausbildungsstand, damit Lücken früh erkannt werden",
      "B": "Sie entscheidet über die Fortsetzung des Ausbildungsvertrags nach dem Gesetz",
      "C": "Sie ersetzt bei guter Leistung den schriftlichen Teil der Abschlussprüfung",
      "D": "Sie bestimmt die endgültige Note im Abschlusszeugnis des Betriebs"
    },
    "answer": "A",
    "explanation": "Die Zwischenprüfung dient der Standortbestimmung und ist nach der Ausbildungsordnung durchzuführen. Sie ist kein Bestehen-oder-Nichtbestehen-Test für den Vertrag. Anders ist es bei der gestreckten Abschlussprüfung, deren Teil 1 in das Gesamtergebnis eingeht.",
    "id": 765
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Aussage zur gestreckten Abschlussprüfung trifft zu?",
    "options": {
      "A": "Teil 1 ist eine Übungsprüfung des Ausbildungsbetriebs und geht nicht in das Ergebnis der Abschlussprüfung ein",
      "B": "Teil 1 hat auf das Gesamtergebnis der Prüfung keinen Einfluss und wird lediglich im Zeugnis erwähnt",
      "C": "Teil 1 ersetzt die Zwischenprüfung und geht in das Gesamtergebnis ein.",
      "D": "Teil 1 wird erst nachgeholt, wenn die Abschlussprüfung im zweiten Teil nicht bestanden wurde"
    },
    "answer": "C",
    "explanation": "Bei der gestreckten Abschlussprüfung findet Teil 1 vor dem Ende der Ausbildung statt, ersetzt die Zwischenprüfung und fließt in das Gesamtergebnis ein. Das Nähere regelt die jeweilige Ausbildungsordnung.",
    "id": 766
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Azubi Sven soll seinen Ausbildungsnachweis (Berichtsheft) führen. Welche Pflicht hat der Ausbildende dazu?",
    "options": {
      "A": "Er lässt den Nachweis in der Freizeit des Azubis führen und prüft ihn nicht",
      "B": "Er sieht den Nachweis am Ende der Ausbildung einmal durch und zeichnet ihn ab",
      "C": "Er muss die Führung ermöglichen und die Nachweise regelmäßig durchsehen",
      "D": "Er schreibt den Nachweis selbst und legt ihn dem Azubi zur Unterschrift vor"
    },
    "answer": "C",
    "explanation": "Nach dem Berufsbildungsgesetz haben Ausbildende die Führung des schriftlichen oder elektronischen Ausbildungsnachweises zu ermöglichen und ihn regelmäßig durchzusehen. Eine Führung in der Freizeit ist nicht vorgesehen.",
    "id": 767
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Betrieb will einen einheitlichen Beurteilungsbogen für alle Mitarbeitenden und Azubis einführen. Welches Beteiligungsrecht hat der Betriebsrat?",
    "options": {
      "A": "Er wird im Nachhinein einmal im Jahr darüber informiert",
      "B": "Er darf die Noten einzelner Azubis nachträglich ändern",
      "C": "Er hat bei Beurteilungsgrundsätzen ein bloßes Anhörungsrecht",
      "D": "Allgemeine Beurteilungsgrundsätze bedürfen seiner Zustimmung"
    },
    "answer": "D",
    "explanation": "Nach dem Betriebsverfassungsgesetz (§ 94) bedürfen allgemeine Beurteilungsgrundsätze der Zustimmung des Betriebsrats. Die Einzelnote selbst legt weiterhin der Betrieb fest.",
    "id": 768
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Kompetenz ist Teil der Sozialkompetenz?",
    "options": {
      "A": "Neues Wissen mit Lernstrategien systematisch ordnen",
      "B": "Eine Maschine nach Anleitung selbstständig einrichten",
      "C": "Konflikte im Team respektvoll und lösungsorientiert klären",
      "D": "Eine umfangreiche Arbeitsplanung mit Software selbstständig erstellen"
    },
    "answer": "C",
    "explanation": "Zur Sozialkompetenz gehören Kommunikation, Kooperation und Konfliktlösung. Die Maschineneinrichtung gehört zur Fachkompetenz, die Planung mit Software und Lernstrategien zur Methodenkompetenz.",
    "id": 769
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Wofür ist ein Beobachtungsbogen mit festgelegten Merkmalen besonders hilfreich?",
    "options": {
      "A": "Er ersetzt die laufende Rückmeldung an die Azubis im Alltag",
      "B": "Er ersetzt das Beurteilungsgespräch mit dem Azubi im Betrieb",
      "C": "Er macht Beobachtungen vergleichbar und verringert Erinnerungslücken",
      "D": "Er wird für die Zwischenprüfung von der Kammer vorgeschrieben und geprüft"
    },
    "answer": "C",
    "explanation": "Ein Beobachtungsbogen strukturiert die Wahrnehmung nach Kriterien und hält sie zeitnah fest. Er ergänzt das Gespräch, ersetzt es aber nicht.",
    "id": 770
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Im Beurteilungsbogen steht das Kriterium zuverlässig. Zwei Ausbilder verstehen darunter unterschiedliche Dinge. Wie lässt sich das Problem lösen?",
    "options": {
      "A": "Die Bedeutung im Bogen offenlassen, damit den Beurteilern Spielraum bleibt",
      "B": "Die Beurteilung künftig einer einzelnen erfahrenen Person im Betrieb überlassen",
      "C": "Das Kriterium streichen und stattdessen eine einzige Gesamtnote vergeben",
      "D": "Das Kriterium als beobachtbares Verhalten beschreiben, etwa Termine einhalten"
    },
    "answer": "D",
    "explanation": "Kriterien müssen operationalisiert, also als konkretes Verhalten beschrieben werden. Dann wird die Beurteilung nachvollziehbar und objektiver.",
    "id": 771
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welches Verfahren eignet sich am besten, um das psychomotorische Lernziel Eine Schweißnaht sauber ausführen zu überprüfen?",
    "options": {
      "A": "Ein Fachgespräch über Sicherheitsvorschriften und Werkstoffe beim Schweißen im Betrieb",
      "B": "Eine Arbeitsprobe mit festgelegten Bewertungskriterien.",
      "C": "Eine freie schriftliche Beschreibung der Naht, ohne dass der Azubi sie praktisch ausführt",
      "D": "Ein reiner Multiple-Choice-Test zu Schweißverfahren und Werkstoffen am Computer"
    },
    "answer": "B",
    "explanation": "Psychomotorische Lernziele betreffen Handlungen. Sie werden am besten durch Ausführen und Beobachten anhand von Kriterien geprüft. Tests und Gespräche prüfen eher Wissen.",
    "id": 772
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Die Ausbilderin will wissen, ob Azubi Lara die Zusammenhänge hinter einem Arbeitsprozess verstanden hat und begründen kann. Welche Kontrollform passt am besten?",
    "options": {
      "A": "Eine Selbstbeurteilung des Azubis ohne Rückfrage",
      "B": "Ein Fachgespräch mit gezielten Warum-Fragen",
      "C": "Eine reine Anwesenheitskontrolle über das Berichtsheft",
      "D": "Eine Zeitmessung bei der Ausführung des Prozesses"
    },
    "answer": "B",
    "explanation": "Verständnis und Begründungsfähigkeit zeigen sich im Fachgespräch. Zeitmessung und Anwesenheit erfassen etwas anderes.",
    "id": 773
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Im Beurteilungsbogen gewichtet ein Betrieb Fachkompetenz mit 40 Prozent, Sozialkompetenz mit 30 Prozent und Selbstkompetenz mit 30 Prozent. Ein Azubi erhält die Noten 2, 3 und 4. Wie lautet die gewichtete Gesamtnote?",
    "options": {
      "A": "3,0",
      "B": "2,9",
      "C": "3,2",
      "D": "2,7"
    },
    "answer": "B",
    "explanation": "Gerechnet wird 0,4 mal 2 plus 0,3 mal 3 plus 0,3 mal 4, also 0,8 plus 0,9 plus 1,2, zusammen 2,9. Der einfache Durchschnitt wäre 3,0 und würde die Gewichtung ignorieren.",
    "id": 774
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi erreicht in einer Lernerfolgskontrolle 36 von 48 möglichen Punkten. Wie viel Prozent sind das?",
    "options": {
      "A": "70 Prozent",
      "B": "80 Prozent",
      "C": "75 Prozent",
      "D": "65 Prozent"
    },
    "answer": "C",
    "explanation": "36 geteilt durch 48 ergibt 0,75, also 75 Prozent. Dieser Wert lässt sich dann mit dem betriebsüblichen Notenschlüssel in eine Note übertragen.",
    "id": 775
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Nach dem üblichen 100-Punkte-Schlüssel der IHK entsprechen 92 bis 100 Punkten die Note sehr gut. Welche Note ergibt sich bei 75 Punkten?",
    "options": {
      "A": "Befriedigend",
      "B": "Mangelhaft",
      "C": "Gut",
      "D": "Ausreichend"
    },
    "answer": "A",
    "explanation": "Im üblichen IHK-Schlüssel gilt: 100 bis 92 sehr gut, 91 bis 81 gut, 80 bis 67 befriedigend, 66 bis 50 ausreichend, 49 bis 30 mangelhaft, 29 bis 0 ungenügend. 75 Punkte liegen im Bereich befriedigend.",
    "id": 776
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Nach dem üblichen IHK-Schlüssel erreicht eine Prüfungsteilnehmerin 49 Punkte. Welche Note und welches Ergebnis ergibt sich?",
    "options": {
      "A": "Ungenügend, ein Wiederholungstermin entfällt",
      "B": "Ausreichend, die Leistung gilt knapp als bestanden",
      "C": "Befriedigend, die Leistung gilt als bestanden",
      "D": "Mangelhaft, die Leistung gilt als nicht bestanden"
    },
    "answer": "D",
    "explanation": "Ausreichend beginnt bei 50 Punkten. Mit 49 Punkten liegt die Leistung im Bereich mangelhaft und gilt in der Regel nicht als bestanden.",
    "id": 777
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Betrieb beurteilt seine Azubis nur einmal am Ende der Ausbildung. Welcher Einwand ist berechtigt?",
    "options": {
      "A": "Frühere Rückmeldungen wirken auf Azubis demotivierend und stören den Betriebsablauf",
      "B": "Ein Gespräch am Ende der Ausbildung reicht für die Rückmeldung an den Azubi aus",
      "C": "Rückmeldungen sollen den Lernprozess begleiten, nicht erst am Ende erfolgen",
      "D": "Beurteilungen sind gesetzlich erst am Ende der Ausbildung vorgesehen und erlaubt"
    },
    "answer": "C",
    "explanation": "Eine regelmäßige, ausbildungsbegleitende Rückmeldung ermöglicht es, Schwächen früh zu beheben und Stärken zu fördern. Eine einzige Endbeurteilung bietet keine Chance zur Korrektur.",
    "id": 778
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Was unterscheidet formative von summativer Beurteilung?",
    "options": {
      "A": "Formativ begleitet und fördert den Lernprozess, summativ zieht Bilanz.",
      "B": "Formativ betrifft die Technik der Arbeit, summativ die Persönlichkeit der Auszubildenden im Betrieb",
      "C": "Formativ erfolgt in schriftlicher Form durch die Schule, summativ im mündlichen Gespräch im Betrieb",
      "D": "Formativ gilt für Prüfer der Kammer, summativ gilt für die Auszubildenden des Betriebs im Ausbildungsjahr"
    },
    "answer": "A",
    "explanation": "Die formative Beurteilung gibt laufend Rückmeldung zur Förderung. Die summative Beurteilung zieht eine abschließende Bilanz, etwa in einer Prüfung oder einem Zeugnis.",
    "id": 779
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welches Recht hat ein Auszubildender in Bezug auf seine Beurteilung in der Personalakte?",
    "options": {
      "A": "Er hat keinen Anspruch auf Einsicht in seine Akte",
      "B": "Er darf die Akte erst nach dem Ausbildungsende sehen",
      "C": "Er darf die Beurteilungen selbst ändern und löschen",
      "D": "Er kann Einsicht in seine Personalakte nehmen"
    },
    "answer": "D",
    "explanation": "Beschäftigte, auch Auszubildende, haben nach dem Betriebsverfassungsgesetz das Recht, in ihre Personalakte Einsicht zu nehmen. Ändern oder löschen dürfen sie Inhalte nicht selbst.",
    "id": 780
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Wie sollte der Rahmen für ein Beurteilungsgespräch gestaltet sein?",
    "options": {
      "A": "Ruhiger Raum, ausreichend Zeit, keine Störungen und ein Vieraugengespräch",
      "B": "Zwischen zwei Terminen, damit das Gespräch kurz und sachlich bleibt",
      "C": "Im Pausenraum, damit die Atmosphäre locker und ungezwungen ist",
      "D": "Im offenen Büro, damit Kollegen mithören und aus dem Gespräch lernen können"
    },
    "answer": "A",
    "explanation": "Ein geschützter Rahmen mit genügend Zeit ist Voraussetzung für ein offenes Gespräch. Zuhörer und Zeitdruck verhindern ehrliche Rückmeldung.",
    "id": 781
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Im Gespräch widerspricht der Azubi der Beurteilung und hält sie für ungerecht. Was ist die beste Reaktion?",
    "options": {
      "A": "Dem Azubi erklären, dass seine Sichtweise für die Beurteilung unerheblich ist und die Note bleibt",
      "B": "Die Note umgehend ändern, um den Konflikt zu vermeiden und die Stimmung im Team zu beruhigen",
      "C": "Gründe anhören und die Beurteilung mit konkreten Beispielen erklären.",
      "D": "Das Gespräch abbrechen und die Note dem Azubi schriftlich zustellen, damit keine Diskussion entsteht"
    },
    "answer": "C",
    "explanation": "Ein sachlicher Dialog mit belegten Beobachtungen schafft Transparenz. Ein Abbruch oder eine Änderung ohne Prüfung führt weder zu Einsicht noch zu Fairness.",
    "id": 782
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Zielformulierung ist nach dem SMART-Prinzip am besten?",
    "options": {
      "A": "Bis 30. Juni führst du ohne Hilfe drei Kundenberatungen nach Checkliste durch",
      "B": "Du sollst im Kundenkontakt besser werden und dich deutlich verbessern",
      "C": "Irgendwann in den nächsten Jahren wirst du im Kundenkontakt sicherer sein",
      "D": "Du gibst dir ab jetzt im Kundenkontakt viel mehr Mühe als bisher"
    },
    "answer": "A",
    "explanation": "SMART steht für spezifisch, messbar, attraktiv, realistisch und terminiert. Nur die erste Formulierung enthält Verhalten, Anzahl und Frist. Die übrigen sind vage und nicht überprüfbar.",
    "id": 783
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Was bedeutet aktives Zuhören im Beurteilungsgespräch?",
    "options": {
      "A": "Das Gegenüber unterbrechen und zur Lösung gleich eigene Ratschläge geben",
      "B": "Beim Zuhören auf positive Aussagen achten und Kritisches überhören",
      "C": "Mit eigenen Worten wiedergeben, was man verstanden hat, und nachfragen",
      "D": "Eigene Erfahrungen erzählen, um dem Azubi Mut zu machen"
    },
    "answer": "C",
    "explanation": "Aktives Zuhören umfasst Blickkontakt, Paraphrasieren und Nachfragen. So zeigt der Ausbilder Interesse und stellt sicher, dass er richtig verstanden hat.",
    "id": 784
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Fragetechnik eignet sich, um im Beurteilungsgespräch möglichst viel vom Azubi zu erfahren?",
    "options": {
      "A": "Suggestivfragen, die dem Azubi die gewünschte Antwort schon vorgeben",
      "B": "Alternativfragen, bei denen zwei Antworten zur Auswahl vorgegeben werden",
      "C": "Offene Fragen mit Fragewort, etwa: Wie sind Sie die Aufgabe angegangen?",
      "D": "Geschlossene Ja-Nein-Fragen, die schnell und eindeutig beantwortet werden"
    },
    "answer": "C",
    "explanation": "Offene Fragen laden zum Erzählen ein und liefern Informationen. Geschlossene oder suggestive Fragen steuern die Antwort und begrenzen den Erkenntnisgewinn.",
    "id": 785
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Eine Ausbilderin beginnt Kritik mit Lob, schiebt aber ein sogenanntes Aber nach, und der Azubi misstraut künftig jedem Lob. Was ist das Problem?",
    "options": {
      "A": "Lob ist im Gespräch mit Azubis nicht erlaubt und wirkt unprofessionell",
      "B": "Lob und Kritik werden vermischt, das Lob wirkt wie Verpackung",
      "C": "Das Gespräch sollte aus Kritik bestehen, damit der Azubi sie ernst nimmt",
      "D": "Kritik darf im Gespräch mit Jugendlichen nicht vorkommen"
    },
    "answer": "B",
    "explanation": "Das Sandwich-Muster aus Lob, Kritik und Lob kann dazu führen, dass Lob nur noch als Vorbote von Kritik gilt. Besser sind ehrliche, getrennte und konkrete Rückmeldungen.",
    "id": 786
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi hat eine schwierige Aufgabe gut gelöst. Welche Rückmeldung ist am hilfreichsten?",
    "options": {
      "A": "Die Fehlersuche haben Sie Schritt für Schritt gelöst, das spart Zeit.",
      "B": "Das war ja mal ganz in Ordnung für den Anfang, aber da geht noch deutlich mehr bei Ihnen, das wissen wir beide, wenn Sie sich bemühen",
      "C": "Gut gemacht, das war wie bei den letzten Aufgaben auch wieder ordentlich und zufriedenstellend",
      "D": "Na endlich, das wurde auch wirklich Zeit, die Aufgabe war doch eigentlich nicht besonders schwer"
    },
    "answer": "A",
    "explanation": "Wirksames Lob benennt konkret, was gut war, und warum. Pauschale oder zweideutige Bemerkungen geben keine Orientierung und motivieren kaum.",
    "id": 787
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Was bedeutet 360-Grad-Feedback in einem Ausbildungsbetrieb?",
    "options": {
      "A": "Der Betriebsrat des Betriebs beurteilt die Leistung des Azubis",
      "B": "Die Berufsschule gibt eine schriftliche Rückmeldung an den Betrieb",
      "C": "Mehrere Personen, etwa Ausbilder und Kollegen, geben Rückmeldung",
      "D": "Der Azubi beurteilt in einem Bogen seine eigene Leistung"
    },
    "answer": "C",
    "explanation": "Beim 360-Grad-Feedback werden Sichtweisen aus verschiedenen Rollen gesammelt. Das ergibt ein umfassenderes Bild als die Sicht einer Person.",
    "id": 788
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Azubi stellt eine Mappe mit seinen besten Arbeitsproben, Reflexionen und Bescheinigungen zusammen. Wie heißt dieses Instrument?",
    "options": {
      "A": "Ausbildungsrahmenplan",
      "B": "Prüfungsbescheid",
      "C": "Beurteilungsbogen",
      "D": "Portfolio"
    },
    "answer": "D",
    "explanation": "Ein Portfolio dokumentiert Lernfortschritte und Kompetenzen. Es eignet sich zur Selbstreflexion und als Grundlage für Beurteilungsgespräche.",
    "id": 789
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Vor Beginn eines neuen Ausbildungsabschnitts prüft die Ausbilderin mit einem kurzen Test, was der Azubi schon kann. Wozu dient das?",
    "options": {
      "A": "Der Lernstand wird erfasst, damit die Unterweisung gezielt daran anknüpft",
      "B": "Der Ausbilder ermittelt damit, welche Auszubildenden für die Übernahme infrage kommen",
      "C": "Der Test ersetzt die Zwischenprüfung nach Ausbildungsordnung",
      "D": "Die Ergebnisse werden unmittelbar in das Zeugnis übernommen"
    },
    "answer": "A",
    "explanation": "Eine Lernstandserhebung zeigt Vorkenntnisse und Lücken und ermöglicht eine individuelle Planung. Sie ist keine Prüfung und kein Zeugnisbestandteil.",
    "id": 790
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Bei einer Gruppenarbeit mit vier Azubis soll jeder fair beurteilt werden. Was ist sinnvoll?",
    "options": {
      "A": "Die Person mit dem lautesten Beitrag bewerten, weil sie die Gruppe geprägt hat",
      "B": "Individuelle Beiträge nach Kriterien erfassen und das Gruppenergebnis würdigen",
      "C": "Den Mitgliedern dieselbe Note geben, weil die Gruppe gemeinsam gearbeitet hat",
      "D": "Auf eine Beurteilung der Gruppenarbeit verzichten, weil sie sich nicht messen lässt"
    },
    "answer": "B",
    "explanation": "Gerecht wird eine Gruppenarbeit beurteilt, wenn individuelle Beiträge und das Ergebnis getrennt betrachtet werden. Eine einheitliche Note ignoriert unterschiedliche Leistungen.",
    "id": 791
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Ausbilder schildert im Beurteilungsgespräch: In der Besprechung haben Sie dreimal das Wort Quatsch benutzt. Welche Unterscheidung beachtet er hier richtig?",
    "options": {
      "A": "Er verzichtet auf konkrete Beispiele und spricht im Gespräch allgemein über das Verhalten des Azubis",
      "B": "Er trennt Beobachtung (was war zu hören) von Bewertung und Interpretation.",
      "C": "Er bewertet die Persönlichkeit des Azubis und leitet daraus sein Verhalten in der Besprechung ab",
      "D": "Er vermischt Beobachtung und Vermutung über die Absicht, damit sich das Verhalten besser einordnen lässt"
    },
    "answer": "B",
    "explanation": "Eine Beobachtung beschreibt Wahrnehmbares ohne Wertung. Erst danach folgt die Bewertung. Wer beides vermischt, löst schnell Abwehr aus.",
    "id": 792
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Im Beurteilungsgespräch beginnt der Azubi zu weinen. Wie reagiert der Ausbilder am besten?",
    "options": {
      "A": "Das Gespräch unverändert und zügig weiterführen, um es abzuschließen",
      "B": "Die Gruppe hinzuziehen, damit sie den Azubi unterstützt",
      "C": "Die Beurteilung zurücknehmen, um den Azubi zu schonen",
      "D": "Das Gespräch unterbrechen, Ruhe anbieten und später fortsetzen"
    },
    "answer": "D",
    "explanation": "Emotionen brauchen Raum. Eine Pause schützt den Azubi und das Gespräch. Eine Rücknahme der Beurteilung wäre sachlich nicht begründet.",
    "id": 793
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi weist im Gespräch auf eine Arbeitsüberlastung hin, die seine Leistung beeinflusst. Wie geht der Ausbilder mit der Aussage um?",
    "options": {
      "A": "Er kürzt als Reaktion auf die Aussage des Azubis die Ausbildungsvergütung",
      "B": "Er wertet die Aussage als Ausrede und beendet das Thema im Gespräch",
      "C": "Er nimmt die Hinweise ernst, prüft Aufgaben und Plan und vereinbart Entlastung",
      "D": "Er erklärt, dass Arbeitsüberlastung in der Ausbildung nicht vorkommen kann, weil sie selten auftritt"
    },
    "answer": "C",
    "explanation": "Hinweise des Azubis sind Teil des Gesprächs und können auf Organisationsprobleme hinweisen. Der Ausbilder prüft sie sachlich. Eine Kürzung der Vergütung wäre unzulässig.",
    "id": 794
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Eine Ausbilderin bewertet eine Arbeitsprobe 'ordentlich' und vergibt dafür 4 von 6 Punkten, ohne dass Kriterien vorab festgelegt waren. Was ist hier problematisch?",
    "options": {
      "A": "Eine Arbeitsprobe wird nach dem Gesetz mit Noten statt mit Punkten bewertet",
      "B": "Ohne vorab festgelegte Kriterien bleibt die Bewertung subjektiv",
      "C": "Die Punktzahl sollte nach dem Gruppendurchschnitt der Azubis festgelegt werden",
      "D": "Die Skala von eins bis sechs ist für Arbeitsproben nicht üblich"
    },
    "answer": "B",
    "explanation": "Faire Bewertung braucht transparente Kriterien, die dem Azubi vorher bekannt sind. Das verbessert die Nachvollziehbarkeit und senkt Konflikte.",
    "id": 795
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Ausbilder lobt Azubi Tom nach jeder Aufgabe überschwänglich, auch wenn die Ergebnisse durchschnittlich sind. Welche Folge ist wahrscheinlich?",
    "options": {
      "A": "Tom schätzt sich künftig zu streng und kritisch ein",
      "B": "Tom wird dadurch besser und deutlich motivierter",
      "C": "Das Lob verliert an Wert, und Tom erhält keine Orientierung",
      "D": "Das Lob ersetzt weitere Rückmeldungen zur Leistung und zum Verhalten"
    },
    "answer": "C",
    "explanation": "Überschwängliches Dauerlob nutzt sich ab und gibt keine Information. Wirksam ist ehrliches, konkretes und angemessenes Feedback.",
    "id": 796
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Ausbilder hat einen Mildefehler begangen. Welche Folge hat das typischerweise für die Ausbildung?",
    "options": {
      "A": "Die Azubis erhalten zu wenig Lob und verlieren dadurch an Motivation im Betrieb",
      "B": "Die Azubis erhalten durchweg schlechtere Noten als ihre Leistung rechtfertigt",
      "C": "Die Ausbildungsdauer verlängert sich um mehrere Monate ohne weiteren Antrag",
      "D": "Schwächen werden nicht erkannt und Fördermaßnahmen deshalb zu spät eingeleitet"
    },
    "answer": "D",
    "explanation": "Zu wohlwollende Beurteilung verdeckt Probleme. Förderbedarf wird spät oder gar nicht erkannt, was später in der Prüfung sichtbar werden kann.",
    "id": 797
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Die Betriebsleitung verlangt, dass Beurteilungen von Azubis nach der Rangfolge im Betrieb erfolgen. Warum ist das fachlich problematisch?",
    "options": {
      "A": "Eine Rangordnung ist aufwendig zu erstellen und wird deshalb selten genutzt",
      "B": "Eine Rangordnung sagt nichts darüber, ob Lernziele erreicht wurden",
      "C": "Rangfolgen verstoßen gegen den Datenschutz, weil Noten Dritten bekannt werden",
      "D": "Rangordnungen sind zu streng und führen zu einem Strengefehler bei der Notenvergabe"
    },
    "answer": "B",
    "explanation": "Eine Rangfolge arbeitet mit sozialer Bezugsnorm und sagt wenig über die Lernzielerreichung aus. Für eine Ausbildung ist die sachliche Bezugsnorm aussagekräftiger.",
    "id": 798
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Die Ausbilderin Frau Arnold hat Azubi Ben beim ersten Kundengespräch als unsicher erlebt und bewertet seine Auftritte seither immer als schwach, obwohl er sich verbessert hat. Welcher Effekt wirkt hier?",
    "options": {
      "A": "Kontrasteffekt: der Vergleich mit anderen verschiebt das Urteil",
      "B": "Halo-Effekt: ein positives Merkmal überstrahlt alle anderen",
      "C": "Primacy-Effekt: der erste Eindruck prägt das Urteil dauerhaft",
      "D": "Recency-Effekt: der letzte Eindruck bestimmt die Gesamtnote"
    },
    "answer": "C",
    "explanation": "Beim Primacy-Effekt bleibt der erste Eindruck bestimmend, auch wenn spätere Beobachtungen ihn widerlegen. Hilfreich sind kriterienbezogene Aufzeichnungen über den ganzen Zeitraum.",
    "id": 799
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Beurteilungsbogen enthält die Merkmale Arbeitsqualität, Arbeitsmenge, Verhalten im Team und Lernbereitschaft, jeweils mit einer Skala von 1 bis 5. Wie nennt man dieses Verfahren?",
    "options": {
      "A": "Gebundene Beurteilung mit Einschätzskala",
      "B": "Freie Beurteilung mit frei formuliertem Text",
      "C": "Portfolio-Methode mit Sammlung von Arbeitsproben",
      "D": "Rangordnungsverfahren mit Vergleich der Azubis"
    },
    "answer": "A",
    "explanation": "Bei der gebundenen Beurteilung werden vorgegebene Merkmale auf einer Skala eingeschätzt. Die freie Beurteilung beschreibt dagegen in eigenen Worten ohne feste Merkmalsliste.",
    "id": 800
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Aussage über die freie, schriftliche Beurteilung (Beurteilung in eigenen Worten) trifft zu?",
    "options": {
      "A": "Sie ist gesetzlich vorgeschrieben und daher in der Ausbildung zu nutzen",
      "B": "Sie ist objektiver als ein Beurteilungsbogen mit festgelegten Skalen",
      "C": "Sie beugt Beurteilungsfehlern durch ihren offenen Aufbau wirksam vor",
      "D": "Sie lässt individuelle Beschreibungen zu, ist aber schwer vergleichbar"
    },
    "answer": "D",
    "explanation": "Freie Texte erlauben differenzierte Aussagen, lassen sich aber schlecht vergleichen und sind anfälliger für subjektive Färbung. Skalenbögen sind besser vergleichbar.",
    "id": 801
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Kompetenz beschreibt am besten die Fähigkeit, die eigene Arbeit zu planen, Informationen zu beschaffen und Probleme systematisch zu lösen?",
    "options": {
      "A": "Fachkompetenz",
      "B": "Sozialkompetenz",
      "C": "Personalkompetenz (Selbstkompetenz)",
      "D": "Methodenkompetenz"
    },
    "answer": "D",
    "explanation": "Methodenkompetenz umfasst Arbeitstechniken, Planung, Informationsbeschaffung und Problemlösung. Fachkompetenz meint das berufliche Wissen und Können, Sozialkompetenz das Miteinander und Selbstkompetenz die Haltung zu sich und zur Arbeit.",
    "id": 802
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ausbilder Fuchs bemerkt, dass ein Azubi sehr pünktlich ist, Verantwortung übernimmt und sich selbst Ziele setzt. Welcher Kompetenzbereich wird hier vor allem beobachtet?",
    "options": {
      "A": "Selbstkompetenz mit Zuverlässigkeit und Selbstorganisation",
      "B": "Fachkompetenz mit Berufswissen und Fertigkeiten",
      "C": "Sozialkompetenz mit Teamfähigkeit und Kommunikation mit Kollegen",
      "D": "Methodenkompetenz mit Arbeitstechniken und Planung"
    },
    "answer": "A",
    "explanation": "Pünktlichkeit, Verantwortungsbewusstsein und Selbstorganisation gehören zur Selbstkompetenz. Die anderen Bereiche würden andere Beobachtungen erfordern.",
    "id": 803
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Aussage zur beruflichen Handlungskompetenz trifft zu?",
    "options": {
      "A": "Sie ist unabhängig von der Persönlichkeit des Azubis und wird im Betrieb vermittelt",
      "B": "Sie umfasst Fach-, Methoden-, Sozial- und Selbstkompetenz im Zusammenspiel",
      "C": "Sie wird in der Abschlussprüfung erworben und danach im Betrieb angewendet",
      "D": "Sie bezeichnet das Fachwissen aus der Berufsschule und dessen Anwendung"
    },
    "answer": "B",
    "explanation": "Berufliche Handlungskompetenz ist das Ziel der Ausbildung und entsteht aus dem Zusammenspiel aller Kompetenzbereiche in realen Arbeitssituationen.",
    "id": 804
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi soll nach einer Unterweisung selbst beurteilen, was gut lief und was er noch üben muss. Welcher Nutzen steht im Vordergrund?",
    "options": {
      "A": "Es dient in erster Linie als Nachweis für die Kammer über den Ausbildungsfortschritt",
      "B": "Selbstreflexion stärkt die Eigenverantwortung und deckt Lücken im Selbstbild auf",
      "C": "Es ersetzt die Notenvergabe durch den Prüfungsausschuss in der Abschlussprüfung",
      "D": "Die Fremdbeurteilung durch den Ausbilder wird danach nicht mehr benötigt"
    },
    "answer": "B",
    "explanation": "Die Selbstbeurteilung fördert Reflexion und Verantwortung. Sie ergänzt die Fremdbeurteilung und dient nicht als Ersatz.",
    "id": 805
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Aussage über Lerntagebücher als Beurteilungsinstrument ist zutreffend?",
    "options": {
      "A": "Sie machen Lernprozesse sichtbar, hängen aber von Ehrlichkeit ab",
      "B": "Sie dürfen vom Betriebsrat eingesehen werden, nicht vom Ausbilder",
      "C": "Sie ersetzen Arbeitsproben und Fachgespräche in der Beurteilung",
      "D": "Sie liefern messbare Werte für die Abschlussnote des Azubis"
    },
    "answer": "A",
    "explanation": "Ein Lerntagebuch dokumentiert Erfahrungen und Reflexionen. Es ergänzt andere Verfahren, ist aber subjektiv und kein Ersatz für Leistungsmessung.",
    "id": 806
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Nach einer Unterweisung im Vier-Stufen-Verfahren führt der Azubi die Tätigkeit selbstständig aus. Wie sollte der Ausbilder diese Phase gestalten?",
    "options": {
      "A": "Die Tätigkeit selbst weiterführen, damit sie fehlerfrei bleibt und kein Zeitverlust entsteht",
      "B": "Beobachten, bei Bedarf eingreifen und anschließend sachlich Rückmeldung geben",
      "C": "Zunächst das Ergebnis prüfen und die Rückmeldung erst am Ende der Woche geben",
      "D": "Rückmeldung bei Fehlern geben, gelungene Schritte aber unkommentiert lassen"
    },
    "answer": "B",
    "explanation": "In der Übungsphase kontrolliert der Ausbilder, korrigiert sofort bei Sicherheitsrisiken und gibt konstruktives Feedback. Ein Übernehmen oder verspätetes Feedback bringt keinen Lernzuwachs.",
    "id": 807
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi besteht die Zwischenprüfung nicht. Welche Folge hat das nach dem Berufsbildungsgesetz für den Ausbildungsvertrag?",
    "options": {
      "A": "Der Ausbildungsvertrag endet zum Monatsende, wenn die Prüfung nicht bestanden wird",
      "B": "Keine automatische Beendigung; die Teilnahme ist Voraussetzung, das Ergebnis nicht",
      "C": "Die Ausbildungszeit verlängert sich um ein Jahr bis zur Wiederholung",
      "D": "Die Zulassung zur Abschlussprüfung hängt vom Bestehen der Zwischenprüfung ab"
    },
    "answer": "B",
    "explanation": "Die Zwischenprüfung ist kein Bestehens-Kriterium für die Abschlussprüfung, ihre Teilnahme jedoch Zulassungsvoraussetzung. Sie dient der Standortbestimmung; Konsequenzen ziehen Ausbilder durch gezielte Förderung.",
    "id": 808
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Ausbildungsbetrieb bewertet das Verhalten eines Azubis als mangelhaft und möchte dies im Gespräch klären. Welche Reihenfolge ist fachlich sinnvoll?",
    "options": {
      "A": "Vereinbarung treffen, Beobachtung schildern, Wirkung benennen, Sichtweise erfragen",
      "B": "Strafmaßnahme nennen, Beobachtung schildern, Sichtweise erfragen, Gespräch beenden",
      "C": "Sichtweise erfragen, Strafmaßnahme nennen, Beobachtung schildern, Vereinbarung treffen",
      "D": "Beobachtung schildern, Wirkung benennen, Sichtweise des Azubis erfragen, Vereinbarung treffen"
    },
    "answer": "D",
    "explanation": "Ein konstruktives Kritikgespräch beginnt mit der Beobachtung, benennt die Auswirkung, gibt Raum für die Sicht des Azubis und endet mit einer verbindlichen Vereinbarung.",
    "id": 809
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi zeigt über Monate Leistungsabfall in Berufsschule und Betrieb. Welche Handlung des Ausbilders ist zuerst angebracht?",
    "options": {
      "A": "Den Azubi in eine andere Abteilung versetzen und die weitere Entwicklung dort zunächst abwarten",
      "B": "Eine Abmahnung aussprechen, um den Ernst der Lage deutlich zu machen und Besserung zu verlangen",
      "C": "Ein klärendes Gespräch führen, um Ursachen zu verstehen.",
      "D": "Zusätzliche Übungsaufgaben verteilen, damit sich die Leistung in der Berufsschule rasch wieder verbessert"
    },
    "answer": "C",
    "explanation": "Vor Maßnahmen sollte die Ursache geklärt werden. Ein Gespräch ermöglicht passgenaue Hilfe, etwa ausbildungsbegleitende Hilfen. Eine Abmahnung ohne Klärung ist verfrüht.",
    "id": 810
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "In der Beurteilung des Azubis Max steht: Max ist faul und desinteressiert. Wo liegt der Hauptfehler?",
    "options": {
      "A": "Es fehlt eine Aussage zu den Leistungen in der Berufsschule und im Betrieb",
      "B": "Es werden Eigenschaften zugeschrieben statt beobachtbares Verhalten beschrieben",
      "C": "Die Beurteilung hätte vom Ausbildungsbetrieb schriftlich angekündigt werden müssen",
      "D": "Es fehlt eine Gesamtnote, die das Verhalten zahlenmäßig zusammenfasst"
    },
    "answer": "B",
    "explanation": "Beurteilungen sollen auf beobachtbarem Verhalten beruhen. Zuschreibungen wie faul sind Deutungen und führen zu Abwehr. Besser wäre: Max kam in drei Wochen fünfmal zu spät.",
    "id": 811
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Ausbilder lobt Azubi Sara vor der ganzen Abteilung für ihre Leistung. Sara fühlt sich unwohl. Was zeigt dieses Beispiel?",
    "options": {
      "A": "Lob und Kritik an Typ und Situation anpassen, oft passt ein Vieraugengespräch",
      "B": "Lob wirkt am stärksten, wenn es mit einer Belohnung verbunden wird",
      "C": "Lob muss vor der ganzen Abteilung erfolgen, damit es bei allen Beteiligten wirkt",
      "D": "Lob wird besser schriftlich erteilt und in der Personalakte abgeheftet"
    },
    "answer": "A",
    "explanation": "Wirkung und Bedürfnisse unterscheiden sich. Manche Azubis empfinden öffentliches Lob als unangenehm. Ausbilder sollten Form und Rahmen anpassen.",
    "id": 812
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Ausbildende möchte die Beurteilungen aller Azubis in der Abteilung vergleichbar machen. Was ist der wichtigste Schritt?",
    "options": {
      "A": "Jeden Beurteiler seine eigenen Maßstäbe frei wählen und dokumentieren lassen",
      "B": "Jede Abteilung entwickelt eigene Beurteilungsbögen und wendet sie selbstständig an",
      "C": "Auf Skalen verzichten und die Leistungen im Gespräch mündlich bewerten",
      "D": "Einheitliche, vorher bekannte Kriterien festlegen und Beurteiler schulen"
    },
    "answer": "D",
    "explanation": "Vergleichbarkeit entsteht durch gemeinsame Kriterien, einheitliche Skalen und Beurteilerschulung. Freie Maßstäbe führen zu unterschiedlichen Ergebnissen.",
    "id": 813
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Die Berufsschule meldet, dass Azubi Kai in Mathematik mit 5 abgeschnitten hat. Wie geht der Ausbilder damit in der Leistungsbewertung um?",
    "options": {
      "A": "Er nutzt sie als Hinweis auf Förderbedarf, bewertet betriebliche Leistung getrennt",
      "B": "Er überträgt die Note unverändert in die betriebliche Beurteilung des Azubis",
      "C": "Er nimmt die Rückmeldung zur Kenntnis, zieht aber keine Folgerungen für die Förderung",
      "D": "Er berücksichtigt die Note mit doppeltem Gewicht in der betrieblichen Beurteilung"
    },
    "answer": "A",
    "explanation": "Schulische und betriebliche Leistung sind getrennt zu bewerten, die Information aus der Berufsschule hilft aber bei der Förderplanung. Die Lernortkooperation ist ausdrücklich erwünscht.",
    "id": 814
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Betrieb möchte eine Leistungsbeurteilung digital in einem Personalsystem führen. Was ist hierbei zu beachten?",
    "options": {
      "A": "Die Beurteilung auf dem gemeinsamen Laufwerk für alle Mitarbeiter ablegen",
      "B": "Eine Löschung der Daten ist nach dem Ende der Ausbildung nicht erlaubt",
      "C": "Die Daten dürfen an Dritte weitergegeben werden, wenn der Betrieb es wünscht",
      "D": "Datenschutz: Zugriff beschränken, Zweck und Speicherdauer festlegen"
    },
    "answer": "D",
    "explanation": "Beurteilungen sind personenbezogene Daten. Der Betrieb muss Zugriff, Zweck und Speicherfrist regeln. Eine Weitergabe an Dritte ist nur mit Rechtsgrundlage zulässig.",
    "id": 815
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Eine Ausbilderin erkennt, dass ihre Beurteilung durch die Stimmung des Tages geprägt war. Welche Konsequenz ist am sinnvollsten?",
    "options": {
      "A": "Die Beurteilung unverändert lassen, da nachträgliche Korrekturen unseriös wirken",
      "B": "Das Urteil erneut anhand der dokumentierten Beobachtungen prüfen und ggf. korrigieren",
      "C": "Die Beurteilung durch eine Durchschnittsnote aus früheren Beurteilungen ersetzen",
      "D": "Die Beurteilung zur Gegenprüfung an die Geschäftsleitung weitergeben und dort entscheiden lassen"
    },
    "answer": "B",
    "explanation": "Reflexion der eigenen Wahrnehmung gehört zu den Aufgaben des Beurteilers. Kann das Urteil anhand der Aufzeichnungen nicht gehalten werden, ist es zu korrigieren.",
    "id": 816
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Funktion hat eine Zielvereinbarung nach einem Beurteilungsgespräch?",
    "options": {
      "A": "Sie verbindet Rückmeldung mit überprüfbaren nächsten Schritten",
      "B": "Sie ist ein Arbeitsvertrag mit neuen Konditionen für den Azubi",
      "C": "Sie ersetzt die Beurteilung für das Abschlusszeugnis des Betriebs",
      "D": "Sie dient der Auswahl von Azubis für die Übernahme in den Betrieb"
    },
    "answer": "A",
    "explanation": "Zielvereinbarungen machen die Rückmeldung handlungsleitend. Sie sind weder Vertrag noch Zeugnis, sondern Entwicklungsinstrument.",
    "id": 817
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ausbilder Neumann vergibt für Pünktlichkeit eine 1 und für Fachwissen eine 5, nutzt aber als Gesamtnote einfach das arithmetische Mittel 3. Warum kann das unfair sein?",
    "options": {
      "A": "Die Note 3 ist rechnerisch falsch, der Mittelwert müsste 2,5 betragen",
      "B": "Kriterien werden nicht gewichtet, Note und Bedeutung passen nicht zusammen",
      "C": "Es hätte der Median statt des Mittelwerts verwendet werden müssen",
      "D": "Die Einzelnoten hätten vorher mit den Berufsschulnoten verrechnet werden müssen"
    },
    "answer": "B",
    "explanation": "Ein ungewichteter Durchschnitt behandelt alle Kriterien gleich, obwohl sie unterschiedlich bedeutsam sein können. Eine Gewichtung sollte vorab festgelegt werden.",
    "id": 818
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi hat in einem Test von 60 Punkten 51 erreicht. Wie viel Prozent sind das?",
    "options": {
      "A": "75 Prozent",
      "B": "80 Prozent",
      "C": "85 Prozent",
      "D": "90 Prozent"
    },
    "answer": "C",
    "explanation": "51 geteilt durch 60 ergibt 0,85, also 85 Prozent.",
    "id": 819
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Eine Abschlussprüfung hat 100 Punkte. Teil A hat 40 Prozent Gewicht, Teil B 60 Prozent. Ein Prüfling erreicht in A 70 Punkte, in B 90 Punkte. Wie viele Gesamtpunkte ergeben sich?",
    "options": {
      "A": "82 Punkte",
      "B": "78 Punkte",
      "C": "80 Punkte",
      "D": "85 Punkte"
    },
    "answer": "A",
    "explanation": "Gerechnet wird 0,4 mal 70 plus 0,6 mal 90, also 28 plus 54, zusammen 82 Punkte.",
    "id": 820
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Eine Gewichtung lautet 30 Prozent Arbeitsprobe, 70 Prozent Fachgespräch. Die Arbeitsprobe wird mit 60, das Fachgespräch mit 80 Punkten bewertet. Wie lauten die Gesamtpunkte?",
    "options": {
      "A": "78 Punkte",
      "B": "74 Punkte",
      "C": "76 Punkte",
      "D": "70 Punkte"
    },
    "answer": "B",
    "explanation": "0,3 mal 60 ergibt 18, 0,7 mal 80 ergibt 56, die Summe beträgt 74 Punkte.",
    "id": 821
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Nach dem IHK-Schlüssel gilt 66 bis 50 Punkte als ausreichend. Welche Gesamtpunktzahl ist das niedrigste, bei der noch bestanden ist?",
    "options": {
      "A": "50 Punkte",
      "B": "45 Punkte",
      "C": "60 Punkte",
      "D": "55 Punkte"
    },
    "answer": "A",
    "explanation": "Die untere Grenze der Note ausreichend liegt bei 50 Punkten. Darunter gilt die Leistung als nicht ausreichend.",
    "id": 822
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi bewertet sich in jeder Kategorie deutlich besser als der Ausbilder. Welche Deutung ist am wahrscheinlichsten?",
    "options": {
      "A": "Selbstbilder sind objektiver als Fremdbilder und daher maßgeblich",
      "B": "Der Azubi beabsichtigt damit, den Ausbilder bewusst zu täuschen",
      "C": "Der Ausbilder hat damit einen Mildefehler in der Beurteilung begangen",
      "D": "Das Selbstbild weicht vom Fremdbild ab, etwa durch andere Maßstäbe"
    },
    "answer": "D",
    "explanation": "Abweichungen entstehen oft, weil Azubis andere Maßstäbe oder Informationen haben. Das Gespräch klärt, worauf jede Seite sich stützt.",
    "id": 823
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Was gehört in eine rechtssichere und nachvollziehbare Dokumentation einer Beurteilung?",
    "options": {
      "A": "Die Gesamtnote und eine kurze Begründung ohne Angaben zu Kriterien",
      "B": "Persönliche Einschätzungen der Kollegen über den Azubi ohne Quellenangabe",
      "C": "Datum, Zeitraum, Kriterien, konkrete Beispiele und vereinbarte Ziele",
      "D": "Die Beurteilungsbögen anderer Azubis zum Vergleich der Leistungen"
    },
    "answer": "C",
    "explanation": "Eine nachvollziehbare Dokumentation hält Zeitraum, Kriterien, Beobachtungen und Vereinbarungen fest. Private Details und Vermutungen gehören nicht hinein.",
    "id": 824
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Aussage über die Anwesenheit eines Betriebsratsmitglieds oder einer Jugend- und Auszubildendenvertretung im Beurteilungsgespräch ist zutreffend?",
    "options": {
      "A": "Das Betriebsratsmitglied wird vom Ausbilder zu jedem Gespräch eingeladen",
      "B": "Die Anwesenheit Dritter im Beurteilungsgespräch ist datenschutzrechtlich verboten",
      "C": "Der Azubi kann ein Betriebsratsmitglied zur Unterstützung hinzuziehen",
      "D": "Der Betriebsrat stimmt dem Inhalt der Beurteilung vorab zu"
    },
    "answer": "C",
    "explanation": "Nach dem Betriebsverfassungsgesetz kann der Beschäftigte bei Gesprächen über seine Beurteilung ein Betriebsratsmitglied hinzuziehen (§ 82). Die Entscheidung über die Note liegt beim Betrieb.",
    "id": 825
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Frage passt am besten zu einer wirksamen Selbsteinschätzung des Azubis zu Beginn des Gesprächs?",
    "options": {
      "A": "Wie zufrieden sind Sie mit Ihrer Arbeit, und woran machen Sie das fest?",
      "B": "Sie haben doch bestimmt verstanden, worum es geht, oder gibt es Zweifel?",
      "C": "Sind Sie nicht auch der Meinung, dass die Arbeit gut gelaufen ist?",
      "D": "Warum haben Sie bei Ihrer Arbeit so viele Fehler gemacht und daraus wenig gelernt?"
    },
    "answer": "A",
    "explanation": "Offene Fragen mit Begründungsanteil fördern Reflexion. Suggestive und vorwurfsvolle Fragen engen ein oder lösen Abwehr aus.",
    "id": 826
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Der Ausbilder soll bei einem Azubi mit Lernschwäche eine faire Leistungsfeststellung durchführen. Was ist sinnvoll?",
    "options": {
      "A": "Die sachliche Bezugsnorm beibehalten, aber Hilfen und Fördermaßnahmen anbieten",
      "B": "Die Anforderungen der Ausbildungsordnung für diesen Azubi im Betrieb herabsetzen",
      "C": "Den Azubi von der Beurteilung ausnehmen und auf eine Bewertung verzichten",
      "D": "Die Beurteilung auf die Stärken beschränken und Schwächen nicht erwähnen"
    },
    "answer": "A",
    "explanation": "Die Anforderungen der Ausbildungsordnung bleiben maßgeblich. Förderung und Nachteilsausgleich können angeboten werden, eine pauschale Absenkung ist nicht zulässig.",
    "id": 827
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Ausbildender beurteilt die Qualität einer Arbeit stets mit Blick auf Fehlerfreiheit, Zeit und Materialeinsatz. Welche Art von Kriterien nutzt er?",
    "options": {
      "A": "Ergebnisbezogene, messbare Kriterien der Arbeitsqualität",
      "B": "Persönliche Vorlieben des Kunden für die Arbeit",
      "C": "Persönliche Eigenschaften und Auftreten des Azubis",
      "D": "Die Einschätzung der Berufsschule zur Arbeit im Betrieb"
    },
    "answer": "A",
    "explanation": "Fehlerfreiheit, Zeit und Materialeinsatz sind objektiv messbare Kriterien der Arbeitsqualität. Sie machen die Beurteilung nachvollziehbar.",
    "id": 828
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Aussage über das Feedback unter Azubis (Peer-Feedback) ist richtig?",
    "options": {
      "A": "Es tritt an die Stelle der Beurteilung durch den Ausbilder in der Ausbildung",
      "B": "Es ist unzulässig, weil Azubis die Leistung anderer Azubis nicht beurteilen dürfen",
      "C": "Es kann Lernen fördern, wenn Regeln für konkretes Feedback vorher vereinbart sind",
      "D": "Es darf bei Konflikten im Team als Instrument eingesetzt werden, sonst nicht"
    },
    "answer": "C",
    "explanation": "Peer-Feedback ergänzt die Rückmeldung des Ausbilders, wenn Regeln gelten. Es ersetzt die Beurteilung nicht.",
    "id": 829
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Beim Beurteilungsgespräch bestätigt sich der Eindruck des Ausbilders in fast allem. Welche Gefahr besteht dennoch?",
    "options": {
      "A": "Bestätigungsfehler: Informationen, die das Urteil stützen, werden bevorzugt wahrgenommen",
      "B": "Der Halo-Effekt kann bei übereinstimmenden Urteilen nicht mehr auftreten und entfällt als Risiko",
      "C": "Die Tendenz zur Mitte löst sich bei übereinstimmenden Urteilen von selbst auf und stört nicht",
      "D": "Ein Gespräch ist bei Übereinstimmung der Urteile überflüssig und kann entfallen"
    },
    "answer": "A",
    "explanation": "Beim Bestätigungsfehler (Confirmation Bias) werden widersprechende Hinweise übersehen. Ein offenes Gespräch mit Nachfragen und dokumentierte Beobachtungen wirken dem entgegen.",
    "id": 830
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welches Merkmal beschreibt eine konstruktive Rückmeldung am besten?",
    "options": {
      "A": "Sie ist konkret, auf Verhalten bezogen und enthält einen Verbesserungsvorschlag",
      "B": "Sie stellt die Leistung des Azubis in Vergleich zu den übrigen Azubis der Abteilung",
      "C": "Sie wird gesammelt am Ende der Ausbildung mit Beispielen aus dem ersten Jahr gegeben",
      "D": "Sie ist allgemein gehalten und bezieht sich auf den Charakter des Azubis"
    },
    "answer": "A",
    "explanation": "Konstruktives Feedback beschreibt Verhalten, begründet die Wirkung und zeigt Entwicklungsmöglichkeiten. Charakterurteile und Vergleiche wirken entmutigend.",
    "id": 831
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Bei der Auswertung eines Tests zeigt sich, dass fast alle Azubis dieselbe Aufgabe falsch lösen. Welche Schlussfolgerung ist am naheliegendsten?",
    "options": {
      "A": "Den Test für ungültig erklären und ihn im Betrieb nicht mehr einsetzen und auswerten",
      "B": "Die Berufsschule trägt für das schlechte Ergebnis die Verantwortung im Ausbildungsverhältnis",
      "C": "Die Azubis sind für den Beruf unterdurchschnittlich begabt und überfordert",
      "D": "Aufgabe oder Unterweisung prüfen, der Fehler liegt eventuell in der Vermittlung"
    },
    "answer": "D",
    "explanation": "Häufen sich dieselben Fehler, ist die Aufgabe unklar oder die Vermittlung unzureichend. Die Auswertung dient auch der Selbstkontrolle der Ausbilder.",
    "id": 832
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ausbilderin Bauer will ein Beurteilungsgespräch vorbereiten. Was gehört zur Vorbereitung?",
    "options": {
      "A": "Die Note vorbereiten und alles Weitere erst im Gespräch selbst offen klären",
      "B": "Die Note vorab schriftlich festlegen und dem Azubi zu Beginn mitteilen",
      "C": "Die schwachen Leistungen sammeln und die Stärken im Gespräch weglassen",
      "D": "Beobachtungen sichten, Gesprächsziele festlegen und Termin rechtzeitig ankündigen"
    },
    "answer": "D",
    "explanation": "Eine gute Vorbereitung umfasst Beobachtungen, Ziele, Raum und Ankündigung. Der Azubi soll sich ebenfalls vorbereiten können.",
    "id": 833
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Was beschreibt der Begriff Lernerfolgskontrolle am besten?",
    "options": {
      "A": "Prüfung, wie weit Lernziele erreicht wurden, als Grundlage für Förderung",
      "B": "Beurteilung des Verhaltens der Azubis durch die Jugendvertretung",
      "C": "Eine Eignungsprüfung für neue Azubis vor Beginn des Ausbildungsverhältnisses",
      "D": "Die Abnahme der Ausbildungsstätte durch die zuständige Kammer vor dem Start"
    },
    "answer": "A",
    "explanation": "Lernerfolgskontrollen zeigen, welche Ziele erreicht sind und wo Nachsteuerung nötig ist. Sie dienen der Förderung und der Qualitätssicherung.",
    "id": 834
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Zur Kontrolle von Lernzielen im affektiven Bereich (Einstellungen und Werte) eignet sich am besten:",
    "options": {
      "A": "Ein schriftlicher Multiple-Choice-Test zu Fachbegriffen",
      "B": "Eine Arbeitsprobe mit Zeitmessung und Fehlerzählung",
      "C": "Eine mündliche Abfrage von Definitionen und Fachwissen",
      "D": "Beobachtung im Arbeitsalltag mit Reflexionsgesprächen"
    },
    "answer": "D",
    "explanation": "Einstellungen und Werte zeigen sich im Verhalten. Beobachtung und Gespräch erfassen sie besser als Wissens- oder Geschwindigkeitstests.",
    "id": 835
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi fragt nach den Gründen für sein Prüfungsergebnis. Was gilt nach einer nicht bestandenen Abschlussprüfung?",
    "options": {
      "A": "Eine Begründung ist gegenüber der Berufsschule, aber nicht gegenüber dem Azubi nötig",
      "B": "Prüfungsergebnisse müssen nachvollziehbar erläutert werden, Einsicht in Unterlagen ist möglich",
      "C": "Eine Begründung erfolgt durch die Kammer per Aushang, Einsicht in Unterlagen ist nicht vorgesehen",
      "D": "Eine Begründung ist erst nach Ablauf eines Jahres nach der Prüfung zu geben"
    },
    "answer": "B",
    "explanation": "Prüflinge haben in der Regel einen Anspruch auf Einsicht in ihre Prüfungsunterlagen und auf nachvollziehbare Erläuterung. Die Prüfungsentscheidung selbst trifft der Prüfungsausschuss.",
    "id": 836
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Maßnahme ist bei Leistungsschwankungen eines Azubis, die sich über Wochen zeigen, ein erster fachlich geeigneter Schritt?",
    "options": {
      "A": "Die Aufgaben anpassen und abwarten, ob sich die Leistung bessert",
      "B": "Abmahnung aussprechen und bei Wiederholung den Vertrag auflösen",
      "C": "Den Azubi für einige Wochen von allen anspruchsvollen Aufgaben entbinden",
      "D": "Beobachtungen sammeln, Gespräch führen und Ursachen klären"
    },
    "answer": "D",
    "explanation": "Eine Ursachenklärung ist Voraussetzung für passgenaue Hilfe. Pauschale Sanktionen oder Bloßstellung sind weder pädagogisch noch rechtlich angemessen.",
    "id": 837
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Azubi erhält zwei Wochen vor der Prüfung eine schlechte Beurteilung ohne Förderangebot. Welche Kritik ist berechtigt?",
    "options": {
      "A": "Eine Beurteilung ist kurz vor Prüfungen nach Rücksprache mit der Kammer zulässig",
      "B": "Die Beurteilung hätte vom Betriebsrat gegengezeichnet werden müssen",
      "C": "Die Beurteilung hätte sich auf die Prüfungsnote beschränken müssen",
      "D": "Rückmeldung wurde zu spät gegeben, um noch fördernd zu wirken"
    },
    "answer": "D",
    "explanation": "Beurteilungen sollen so rechtzeitig erfolgen, dass Förderung möglich ist. Eine späte Rückmeldung verfehlt ihren Zweck.",
    "id": 838
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Welche Aussage zu Beurteilungsgesprächen mit Jugendlichen unter 18 Jahren ist am zutreffendsten?",
    "options": {
      "A": "Kritikpunkte werden bei Jugendlichen schriftlich mitgeteilt statt im Gespräch",
      "B": "Jugendliche werden in Anwesenheit der Eltern beurteilt, damit Rechtssicherheit besteht",
      "C": "Beurteilungen von Jugendlichen unterliegen der Genehmigung durch die Berufsschule",
      "D": "Das Gespräch sollte altersgerecht, wertschätzend und klar strukturiert geführt werden"
    },
    "answer": "D",
    "explanation": "Mit Jugendlichen gelten dieselben Grundsätze, jedoch altersgerechte Sprache und Rücksicht auf die Entwicklungsphase. Ein Anspruch auf Anwesenheit der Eltern besteht nicht grundsätzlich.",
    "id": 839
  },
  {
    "domain": "ha3_leistungsbewertung",
    "question": "Ein Beurteilungsbogen enthält die Zeile Führung. Für Azubis ohne Führungsaufgaben ist das Kriterium unpassend. Welches Prinzip wurde verletzt?",
    "options": {
      "A": "Kriterien sind für Führungskräfte vorgesehen, nicht für Auszubildende",
      "B": "Kriterien müssen sich auf geforderte, beobachtbare Anforderungen beziehen",
      "C": "Kriterien sind unabhängig von der Ausbildungsordnung vom Betrieb festzulegen",
      "D": "Kriterien sollen möglichst allgemein und weit gefasst sein, damit Spielraum bleibt"
    },
    "answer": "B",
    "explanation": "Nur Kriterien, die für die Position relevant und beobachtbar sind, sind valide. Unpassende Kriterien verfälschen die Beurteilung.",
    "id": 840
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Ausbilder erklärt das Eisbergmodell der Kultur. Was gehört danach zum unsichtbaren Teil unter der Wasseroberfläche?",
    "options": {
      "A": "Sprache, Musik und Architektur eines Landes oder einer Region, wenn die Beteiligten dem im Vorfeld zugestimmt haben",
      "B": "Werte, Einstellungen und Normen, die das sichtbare Verhalten prägen",
      "C": "Kleidung, Begrüßungsformen und typische Speisen einer Kultur",
      "D": "Feiertage, Bräuche und Feste im Lauf des Jahres in der Region"
    },
    "answer": "B",
    "explanation": "Beim Eisbergmodell sind Kleidung, Sprache und Bräuche sichtbar. Der größere, verborgene Teil besteht aus Werten, Normen und Grundannahmen, die Missverständnisse häufig erst erklären.",
    "id": 841
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Azubi aus einer Kultur mit hoher Machtdistanz widerspricht dem Ausbilder nie und fragt auch bei Unklarheiten nicht nach. Wie lässt sich das deuten?",
    "options": {
      "A": "Er ist desinteressiert und sollte durch strengere Vorgaben stärker gefordert werden.",
      "B": "Er hat keine eigene Meinung, weil seine Sprachkenntnisse nicht ausreichen, um zu widersprechen.",
      "C": "Er respektiert die Autorität des Ausbilders, und Nachfragen könnten für ihn respektlos wirken.",
      "D": "Er hat die Aufgabe verstanden und benötigt keine weitere Erklärung vom Ausbilder."
    },
    "answer": "C",
    "explanation": "Hofstede beschreibt Machtdistanz als Akzeptanz ungleich verteilter Macht. In Kulturen mit hoher Machtdistanz gelten Widerspruch und Nachfragen oft als unhöflich, der Ausbilder sollte aktiv zum Fragen einladen.",
    "id": 842
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Welche Kulturdimension nach Hofstede beschreibt, ob Menschen eher Eigenständigkeit oder Gruppenzugehörigkeit betonen?",
    "options": {
      "A": "Langzeitorientierung gegenüber Kurzzeitorientierung",
      "B": "Maskulinität gegenüber Femininität",
      "C": "Individualismus gegenüber Kollektivismus",
      "D": "Unsicherheitsvermeidung gegenüber Risikofreude"
    },
    "answer": "C",
    "explanation": "Individualismus und Kollektivismus beschreiben, ob persönliche Ziele oder die Interessen der Gruppe im Vordergrund stehen. Die anderen Dimensionen betreffen Zeithorizont, Rollenverteilung und Umgang mit Ungewissheit.",
    "id": 843
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Eine Auszubildende kommt regelmäßig zehn Minuten später, weil für sie Beziehungen wichtiger als der Zeitplan sind. Welche Unterscheidung nach Hall erklärt das?",
    "options": {
      "A": "Polychrones Zeitverständnis, bei dem mehrere Dinge gleichzeitig laufen und Termine flexibel sind",
      "B": "High-Context-Kommunikation, bei der vieles unausgesprochen bleibt und Beziehungen zählen",
      "C": "Monochrones Zeitverständnis, bei dem Aufgaben nacheinander erledigt und Termine eingehalten werden",
      "D": "Low-Context-Kommunikation, bei der alles ausdrücklich gesagt und schriftlich fixiert wird"
    },
    "answer": "A",
    "explanation": "Monochrone Kulturen arbeiten Aufgaben nacheinander ab und achten auf feste Zeiten. Polychrone Kulturen gestalten Zeit flexibler, deshalb sollten klare Absprachen zur Pünktlichkeit getroffen werden.",
    "id": 844
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Im Gespräch sagt ein Azubi aus einer High-Context-Kultur nie direkt Nein, sondern \"Ich werde sehen, was möglich ist\". Was ist hier ratsam?",
    "options": {
      "A": "Künftig schriftlich kommunizieren, damit Missverständnisse im Gespräch nicht mehr möglich sind",
      "B": "Seine Antwort als Zusage werten und die Aufgabe im Ablauf fest einplanen",
      "C": "Die Aussage wörtlich nehmen und keine weitere Rückfrage stellen, weil sie eindeutig ist",
      "D": "Zwischen den Zeilen lesen und durch gezielte, freundliche Nachfragen Klarheit herstellen"
    },
    "answer": "D",
    "explanation": "In High-Context-Kulturen wird Ablehnung oft indirekt ausgedrückt, um das Gesicht zu wahren. Nachfragen in einem offenen Ton helfen, Missverständnisse zu klären.",
    "id": 845
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Was ist ein Stereotyp?",
    "options": {
      "A": "Ein wissenschaftlich belegtes Urteil über das Verhalten der Mitglieder einer bestimmten Kultur",
      "B": "Eine gezielte Handlung, mit der Personen aus einer Gruppe im Betrieb ausgegrenzt werden",
      "C": "Ein gesetzlich geschütztes Merkmal, wegen dem Personen im Betrieb nicht benachteiligt werden dürfen",
      "D": "Ein vereinfachendes, verallgemeinerndes Bild von Gruppen, das einzelne Personen nicht angemessen beschreibt"
    },
    "answer": "D",
    "explanation": "Stereotype sind kognitive Vereinfachungen, die zu Vorurteilen führen können. Sie sind keine Fakten, und die Diskriminierung beginnt erst, wenn aus Vorurteilen Handlungen werden.",
    "id": 846
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Ausbilder sagt: \"Menschen aus Land X sind alle unpünktlich.\" Welcher Begriff passt?",
    "options": {
      "A": "Akkulturation, bei der sich Minderheiten an die Mehrheit anpassen",
      "B": "Vorurteil, das auf einem Stereotyp beruht und Einzelne pauschal bewertet",
      "C": "Ambiguitätstoleranz, bei der Mehrdeutigkeit ausgehalten wird",
      "D": "Empathie, bei der man sich in andere Personen hineinversetzt"
    },
    "answer": "B",
    "explanation": "Pauschale negative Urteile über eine Gruppe sind Vorurteile. Sie verhindern, dass der Ausbilder den einzelnen Azubi unvoreingenommen wahrnimmt.",
    "id": 847
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Eine neue Auszubildende aus dem Ausland fühlt sich im Betrieb fremd und zieht sich zurück. Wie nennt man diesen Zustand?",
    "options": {
      "A": "Kulturschock, ausgelöst durch die Konfrontation mit ungewohnten Regeln und Gewohnheiten",
      "B": "Assimilation, bei der die Herkunftskultur zugunsten der neuen Kultur aufgegeben wird",
      "C": "Burnout, der durch lange berufliche Überlastung im Betrieb entstanden ist",
      "D": "Mobbing, das wiederholt von den Kollegen ausgeht und gezielt gegen sie gerichtet ist"
    },
    "answer": "A",
    "explanation": "Ein Kulturschock ist eine Phase der Verunsicherung in fremder Umgebung. Ein Pate oder Mentor kann in dieser Zeit Orientierung und Sicherheit geben.",
    "id": 848
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Was versteht man unter Ethnozentrismus?",
    "options": {
      "A": "Die Anpassung an die Kultur der Mehrheit unter Aufgabe der eigenen Identität",
      "B": "Die Überzeugung, alle Kulturen seien gleichwertig und gleich zu behandeln",
      "C": "Das Interesse an fremden Kulturen und die Bereitschaft, sie zu erlernen",
      "D": "Die eigene Kultur als Maßstab nehmen und andere Kulturen danach bewerten"
    },
    "answer": "D",
    "explanation": "Beim Ethnozentrismus gilt die eigene Kultur als Norm, andere Verhaltensweisen erscheinen dann als falsch. Interkulturelle Kompetenz verlangt, diese Perspektive zu hinterfragen.",
    "id": 849
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Eine muslimische Auszubildende möchte während des Fastenmonats Ramadan die Arbeitszeiten anpassen. Wie sollte der Ausbilder reagieren?",
    "options": {
      "A": "Den Wunsch ablehnen, weil Religion im Betrieb keine Rolle spielt und Arbeitszeiten für alle gleich gelten",
      "B": "Verlangen, dass sie in dieser Zeit Urlaub nimmt, weil der Betrieb keine Sonderregelung zulassen muss",
      "C": "Die Arbeitszeiten ohne Rücksprache mit dem Ausbildungsplan oder der Berufsschule frei ändern",
      "D": "Das Gespräch suchen und prüfen, welche Lösungen im Rahmen von Ausbildungsplan und Arbeitszeitrecht möglich sind"
    },
    "answer": "D",
    "explanation": "Religiöse Praxis ist durch die Religionsfreiheit geschützt, aber betriebliche Belange bleiben zu beachten. Ein offenes Gespräch führt meist zu praktikablen Lösungen, etwa bei Pausenzeiten oder Aufgaben.",
    "id": 850
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Azubi darf aus religiösen Gründen Frauen nicht die Hand geben. Wie sollte der Ausbilder damit umgehen?",
    "options": {
      "A": "Eine Ausnahme gewähren, sobald er seine Religionszugehörigkeit schriftlich nachweist",
      "B": "Ihn bei Kundenkontakten nicht mehr einsetzen, um Missverständnisse zu vermeiden",
      "C": "Die Haltung respektvoll zur Kenntnis nehmen und andere Begrüßungsformen vereinbaren",
      "D": "Die Weigerung als Verstoß gegen die Betriebsordnung werten und dienstrechtlich ahnden"
    },
    "answer": "C",
    "explanation": "Respekt vor religiösen Überzeugungen bedeutet nicht, auf Umgangsformen zu verzichten. Gemeinsam vereinbarte Alternativen wie ein Nicken oder eine Hand auf dem Herzen wahren die Würde aller Beteiligten.",
    "id": 851
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Auszubildender versteht Arbeitsanweisungen oft nicht, weil sie in komplexen Sätzen erteilt werden. Welche Maßnahme ist am hilfreichsten?",
    "options": {
      "A": "Kurze, klare Sätze, Fachbegriffe erklären, Visualisierung und Rückfragen zur Verständniskontrolle",
      "B": "Anweisungen künftig an Kollegen weitergeben, die sie für den Azubi übersetzen und erklären",
      "C": "Die Anweisungen schriftlich in ausführlicher Fachsprache aushändigen, damit sie nachgelesen werden können",
      "D": "Aufgaben in kleinere Schritte teilen, aber auf Rückfragen verzichten, um den Ablauf nicht zu stören"
    },
    "answer": "A",
    "explanation": "Sprachbarrieren lassen sich durch einfache Sprache, Bilder, Beispiele und Verständniskontrollen verringern. Lange schriftliche Fachtexte oder fehlende Rückfragen verbessern das Verstehen nicht.",
    "id": 852
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Welche Fähigkeit beschreibt, Mehrdeutigkeit und Unsicherheit in Begegnungen mit fremden Verhaltensweisen auszuhalten?",
    "options": {
      "A": "Ethnozentrierung",
      "B": "Akkulturationsstress",
      "C": "Ambiguitätstoleranz",
      "D": "Stereotypisierung"
    },
    "answer": "C",
    "explanation": "Ambiguitätstoleranz ist die Bereitschaft, unklare Situationen auszuhalten, ohne sofort zu bewerten. Sie gehört zu den Kernkompetenzen interkultureller Zusammenarbeit.",
    "id": 853
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Ausbilder versucht, das Verhalten eines Azubis aus dessen kulturellem Hintergrund und eigener Sicht zu verstehen. Welche Fähigkeit nutzt er?",
    "options": {
      "A": "Perspektivwechsel und Empathie",
      "B": "Konfliktvermeidung und Abgrenzung",
      "C": "Standardisierung und Gleichbehandlung",
      "D": "Fachanleitung und Ergebniskontrolle"
    },
    "answer": "A",
    "explanation": "Perspektivwechsel bedeutet, Situationen aus der Sicht anderer zu betrachten. Das erleichtert Verständigung und verringert Konflikte.",
    "id": 854
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Azubi wächst in einer Kultur auf, in der Gruppenharmonie über individueller Leistung steht. Wie lässt sich dies im Team nutzen?",
    "options": {
      "A": "Individuelle Lob- und Tadelrunden vor den Kollegen, bei denen einzelne Leistungen verglichen werden",
      "B": "Einzelwettbewerbe mit einer öffentlichen Rangliste, die im Betrieb ausgehängt wird",
      "C": "Verzicht auf Teamaufgaben, weil sie in der Gruppe zu Konflikten führen können",
      "D": "Gruppenarbeit und gemeinsame Zielvereinbarungen, ohne einzelne Personen bloßzustellen"
    },
    "answer": "D",
    "explanation": "Kollektivistisch geprägte Azubis profitieren von Teamaufgaben und Wertschätzung der Gruppe. Öffentliche Kritik oder Vergleiche können als Gesichtsverlust empfunden werden.",
    "id": 855
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Welche Aussage über Akkulturation ist richtig?",
    "options": {
      "A": "Sie bezeichnet die Ablehnung fremder Kulturen durch die Mehrheitsgesellschaft in einem Land.",
      "B": "Sie beschreibt den Prozess, in dem Menschen Elemente einer anderen Kultur übernehmen, ohne die eigene aufzugeben.",
      "C": "Sie meint die rechtliche Gleichstellung der Kulturen durch gesetzliche Quoten in Betrieben.",
      "D": "Sie bedeutet, dass Zugewanderte ihre Herkunftskultur ablegen und die neue Kultur übernehmen müssen."
    },
    "answer": "B",
    "explanation": "Akkulturation ist ein wechselseitiger Anpassungsprozess bei Kulturkontakt. Die vollständige Aufgabe der Herkunftskultur nennt man dagegen Assimilation.",
    "id": 856
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Betrieb möchte neuen Auszubildenden mit Migrationshintergrund den Einstieg erleichtern. Welche Maßnahme ist besonders wirksam?",
    "options": {
      "A": "Eine Patin oder ein Pate im Team, die oder der Alltag, Regeln und Ansprechpersonen erklärt",
      "B": "Eine Einführung in Fachsprache, die schriftlich erfolgt und keine persönliche Begleitung vorsieht",
      "C": "Ein Einstieg in getrennten Gruppen, damit sich die neuen Azubis zunächst unter sich einleben",
      "D": "Ein Sprachkurs außerhalb der Arbeitszeit, der vom Betrieb weder gefördert noch begleitet wird"
    },
    "answer": "A",
    "explanation": "Paten und Mentoren geben Orientierung in der Anfangsphase und senken das Risiko von Abbrüchen. Eine individuelle Einführung wirkt besser als pauschale oder fehlende Einarbeitung.",
    "id": 857
  },
  {
    "domain": "ha3_interkulturell",
    "question": "In einem Team kommt es zu Missverständnissen, weil ein Kollege Blickkontakt als respektlos empfindet, ein anderer als ehrlich. Was sollte der Ausbilder tun?",
    "options": {
      "A": "Eine einheitliche Blickkontaktregel per Anordnung festlegen und deren Einhaltung kontrollieren",
      "B": "Das Thema im Team besprechen und unterschiedliche Bedeutungen von Verhalten sichtbar machen",
      "C": "Beide Mitarbeiter in verschiedene Abteilungen versetzen, damit der Konflikt nicht fortbesteht",
      "D": "Beide Mitarbeiter einzeln ermahnen und auf die Einhaltung der Betriebsregeln hinweisen"
    },
    "answer": "B",
    "explanation": "Nonverbale Signale haben je nach Kultur unterschiedliche Bedeutungen. Offene Gespräche schaffen Verständnis, Anordnungen oder Ignorieren verschärfen Missverständnisse.",
    "id": 858
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Welche Haltung kennzeichnet interkulturelle Kompetenz am besten?",
    "options": {
      "A": "Offenheit, Respekt und die Bereitschaft, eigene Annahmen zu hinterfragen",
      "B": "Die Überzeugung, die eigene Kultur sei die beste Orientierung im Betrieb",
      "C": "Die Vermeidung von Konflikten durch Zurückhaltung gegenüber fremden Gewohnheiten",
      "D": "Die Anpassung aller Beschäftigten an eine einheitliche Kultur"
    },
    "answer": "A",
    "explanation": "Interkulturelle Kompetenz verbindet Wissen, Haltung und Handeln. Wer eigene Annahmen reflektiert und andere respektiert, kann Konflikte konstruktiv klären.",
    "id": 859
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Azubi trägt aus kulturellen Gründen ein weites Kleidungsstück, das an Maschinen ein Unfallrisiko darstellt. Was ist angemessen?",
    "options": {
      "A": "Ihm eine Abmahnung erteilen, weil er sich der Kleiderordnung des Betriebs nicht anpasst",
      "B": "Gemeinsam eine sichere Lösung suchen, die Arbeitsschutz und kulturelle Gewohnheiten berücksichtigt",
      "C": "Den Arbeitsschutz hintanstellen, um die kulturellen Gewohnheiten des Azubis nicht zu verletzen",
      "D": "Dem Azubi ohne vorheriges Gespräch die Arbeit an Maschinen verbieten, bis er sich anpasst"
    },
    "answer": "B",
    "explanation": "Arbeitsschutz hat Vorrang, aber im Gespräch lassen sich oft Lösungen finden, etwa eng anliegende Alternativen. Pauschale Verbote oder Ignoranz werden dem Fall nicht gerecht.",
    "id": 860
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Welche Aussage zu Vorurteilen im Ausbildungsalltag ist richtig?",
    "options": {
      "A": "Sie wirken erst, wenn sie im Betrieb offen ausgesprochen werden, und lassen sich dann sanktionieren",
      "B": "Sie entstehen durch eigene schlechte Erfahrungen mit Personen der betroffenen Gruppe.",
      "C": "Sie können unbewusst wirken und die Beurteilung beeinflussen, deshalb ist Selbstreflexion wichtig.",
      "D": "Sie lassen sich durch Gesetze und Betriebsvereinbarungen verhindern, bevor sie wirken."
    },
    "answer": "C",
    "explanation": "Vorurteile wirken oft unbewusst und beeinflussen Wahrnehmung und Bewertung. Reflexion, Feedback und Wissen über andere Perspektiven verringern ihren Einfluss.",
    "id": 861
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein junger Mann aus einer Kultur mit hoher Unsicherheitsvermeidung bittet um sehr genaue Anweisungen und feste Abläufe. Wie reagiert der Ausbilder am besten?",
    "options": {
      "A": "Bewusst unklare Aufgaben stellen, damit er lernt, mit Unsicherheit umzugehen",
      "B": "Seine Bitte als Anzeichen mangelnder Eignung werten und im Zeugnis vermerken",
      "C": "Klare Strukturen, schriftliche Abläufe und feste Ansprechpartner anbieten",
      "D": "Abläufe offenlassen und auf in Deutschland erwartete Eigeninitiative verweisen"
    },
    "answer": "C",
    "explanation": "Kulturen mit hoher Unsicherheitsvermeidung bevorzugen klare Regeln. Strukturierte Vorgaben geben Sicherheit, die Selbstständigkeit kann dann schrittweise ausgebaut werden.",
    "id": 862
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Welche Folge kann es haben, wenn Eltern aus einem anderen Kulturkreis kaum in die Ausbildung einbezogen werden?",
    "options": {
      "A": "Missverständnisse über Rechte, Pflichten und Erwartungen können entstehen und die Ausbildung belasten.",
      "B": "Der Betrieb ist dann verpflichtet, die Ausbildungsvergütung unmittelbar an die Eltern auszuzahlen",
      "C": "Der Vertrag wird rechtlich unwirksam, wenn die Eltern beim Abschluss nicht anwesend waren.",
      "D": "Die Berufsschulpflicht entfällt für die Dauer der Ausbildung im Betrieb minderjähriger Auszubildender"
    },
    "answer": "A",
    "explanation": "Eltern sind wichtige Bezugspersonen, besonders bei Minderjährigen. Information über Ausbildungsablauf und Erwartungen kann Missverständnisse verhindern.",
    "id": 863
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Beim Vertragsabschluss fehlt Eltern eines minderjährigen Azubis das Verständnis für das duale System. Was sollte der Betrieb tun?",
    "options": {
      "A": "Den Vertrag mit dem Azubi abschließen und die Eltern nachträglich informieren",
      "B": "Die Eltern auf eine Informationsbroschüre der Berufsschule verweisen und nicht selbst erklären",
      "C": "Auf eine Erklärung verzichten, weil die Eltern den Vertrag ohnehin unterschreiben",
      "D": "Das duale System verständlich erklären, eventuell mit Dolmetscher oder Informationsmaterial"
    },
    "answer": "D",
    "explanation": "Bei Minderjährigen müssen die gesetzlichen Vertreter unterschreiben. Eine klare Erklärung, auch mit Sprachmittlung, schafft Vertrauen und senkt das Abbruchrisiko.",
    "id": 864
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Welche Beschreibung passt zur Low-Context-Kommunikation?",
    "options": {
      "A": "Nonverbale Signale und die Beziehung sind wichtiger als der gesprochene Inhalt der Botschaft.",
      "B": "Gespräche finden in schriftlicher Form und ohne Mimik, Gestik und Tonfall statt.",
      "C": "Botschaften werden ausdrücklich und direkt formuliert, der Inhalt steht im Vordergrund.",
      "D": "Vieles bleibt unausgesprochen und wird aus Situation und Beziehung erschlossen."
    },
    "answer": "C",
    "explanation": "Low-Context-Kulturen wie Deutschland formulieren Aussagen meist explizit. In High-Context-Kulturen sind Beziehung und Situation wichtiger für das Verständnis.",
    "id": 865
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Betrieb bildet erstmals Geflüchtete aus. Welche Haltung unterstützt eine gelingende Ausbildung am besten?",
    "options": {
      "A": "Sonderbehandlung ohne Anforderungen, damit sich niemand benachteiligt fühlt",
      "B": "Strikte Gleichbehandlung ohne jede Hilfe für alle, weil Unterstützung unfair wäre",
      "C": "Eine Einteilung der Auszubildenden nach Herkunft in getrennte Lerngruppen mit eigenen Ansprechpersonen",
      "D": "Erwartungen klären, Regeln erklären und Sprachförderung sowie Ansprechpersonen bereitstellen"
    },
    "answer": "D",
    "explanation": "Faire Chancen entstehen, wenn Anforderungen klar bleiben und Unterstützung zur Bewältigung angeboten wird. Sonderregeln ohne Anforderungen oder fehlende Hilfen wirken beide kontraproduktiv.",
    "id": 866
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Warum sollte der Ausbilder bei interkulturellen Konflikten zuerst nachfragen, bevor er urteilt?",
    "options": {
      "A": "Weil der Betriebsrat jedem Gespräch über Konflikte im Betrieb vorab zustimmen und beiwohnen muss",
      "B": "Weil dasselbe Verhalten je nach Kultur Unterschiedliches bedeuten kann und Missverständnisse häufig sind",
      "C": "Weil Nachfragen den Konflikt rasch beendet und eine Entscheidung des Ausbilders überflüssig macht",
      "D": "Weil Nachfragen rechtlich vorgeschrieben ist, bevor eine Maßnahme ergriffen werden darf"
    },
    "answer": "B",
    "explanation": "Verhalten wird durch kulturelle Prägung gedeutet. Wer erst nachfragt, vermeidet Fehlurteile und findet gemeinsam eine Lösung.",
    "id": 867
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Ein Auszubildender mit anderer Muttersprache soll seine Leistungen im Beurteilungsgespräch erklären. Was ist bei der Gesprächsführung wichtig?",
    "options": {
      "A": "Das Gespräch schriftlich führen und auf eine mündliche Rückmeldung zum Verständnis verzichten",
      "B": "Langsam und klar sprechen, Fachwörter erklären und sich Verständnis durch Rückfragen bestätigen lassen",
      "C": "Viele Fachbegriffe verwenden, damit der Azubi sie im Gespräch direkt lernt und anwendet",
      "D": "Das Gespräch kürzen und das Ergebnis mitteilen, ohne die Bewertung ausführlich zu erläutern"
    },
    "answer": "B",
    "explanation": "Sprachliche Barrieren werden durch einfache Sprache und Verständniskontrollen gesenkt. Viele Fachbegriffe oder gekürzte Gespräche erschweren das Verstehen zusätzlich.",
    "id": 868
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Welche Aussage über Mehrsprachigkeit im Betrieb ist richtig?",
    "options": {
      "A": "Sie hat im Beruf wenig Wert, weil im Betrieb Deutsch als Sprache zählt.",
      "B": "Sie ist eine Ressource, die etwa den Kundenkontakt bereichern kann.",
      "C": "Sie ist für Berufe mit Auslandseinsatz von Bedeutung und sonst irrelevant.",
      "D": "Sie führt zu Missverständnissen und sollte durch Sprachregeln begrenzt werden."
    },
    "answer": "B",
    "explanation": "Sprachkenntnisse können für Kunden, Kollegen und Partner nützlich sein. Betriebe können sie bewusst nutzen, ohne dass Deutsch als Arbeitssprache infrage gestellt wird.",
    "id": 869
  },
  {
    "domain": "ha3_interkulturell",
    "question": "Der Ausbilder möchte die interkulturelle Zusammenarbeit im Team verbessern. Welche Methode eignet sich?",
    "options": {
      "A": "Gemeinsame Reflexion kritischer Situationen mit Fallbeispielen und Rollenspielen",
      "B": "Schriftliche Verhaltensregeln, die alle Beschäftigten ohne Diskussion unterschreiben",
      "C": "Eine einmalige Informationsveranstaltung über Länder und Feiertage der Beschäftigten",
      "D": "Eine Pflichtschulung mit Frontalvortrag, bei der die Teilnehmenden nicht beteiligt werden"
    },
    "answer": "A",
    "explanation": "Fallbeispiele und Rollenspiele machen unterschiedliche Perspektiven erfahrbar. Reine Regeln oder einmalige Vorträge ermöglichen kaum Lernen und verändern Haltungen nicht.",
    "id": 870
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welchen Zweck hat die Zwischenprüfung nach dem Berufsbildungsgesetz?",
    "options": {
      "A": "Sie entscheidet endgültig darüber, ob der Auszubildende die Ausbildung fortsetzen darf.",
      "B": "Sie wird von der Berufsschule abgenommen und bildet die Note im Berufsschulzeugnis",
      "C": "Sie legt fest, ob die Ausbildungszeit auf Antrag verkürzt werden darf",
      "D": "Sie ermittelt den Ausbildungsstand, damit Mängel und Förderbedarf früh erkannt werden."
    },
    "answer": "D",
    "explanation": "Nach § 48 BBiG dient die Zwischenprüfung der Ermittlung des Ausbildungsstands. Ihr Ergebnis hilft bei der Förderung, sie ist weder Fortsetzungsbedingung noch Ersatz der Abschlussprüfung.",
    "id": 871
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Marie hat die Zwischenprüfung mit der Note mangelhaft abgelegt. Darf sie zur Abschlussprüfung zugelassen werden?",
    "options": {
      "A": "Nein, sie muss die Zwischenprüfung wiederholen und mindestens ausreichend abschneiden.",
      "B": "Nein, die Note der Zwischenprüfung fließt zur Hälfte in die Note der Abschlussprüfung ein.",
      "C": "Ja, wenn der Berufsschullehrer ihr schriftlich bescheinigt, dass sie die Lücken aufgeholt hat.",
      "D": "Ja, denn für die Zulassung ist die Teilnahme an der Zwischenprüfung entscheidend, nicht deren Ergebnis."
    },
    "answer": "D",
    "explanation": "Zulassungsvoraussetzung ist nach § 43 BBiG die Teilnahme an der vorgeschriebenen Zwischenprüfung, nicht ein bestimmtes Ergebnis. Eine Note in die Abschlussprüfung fließt nur bei einer gestreckten Prüfung ein.",
    "id": 872
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Der Auszubildende Jan hat ohne Entschuldigung nicht an der vorgeschriebenen Zwischenprüfung teilgenommen. Welche Folge ist möglich?",
    "options": {
      "A": "Die Zulassung zur Abschlussprüfung kann verweigert werden, wenn er die Nichtteilnahme zu vertreten hat.",
      "B": "Die Abschlussprüfung wird um ein Jahr verschoben und die Ausbildung entsprechend verlängert.",
      "C": "Die Ausbildungsvergütung wird bis zur Nachholung der Zwischenprüfung um die Hälfte gekürzt.",
      "D": "Der Ausbildungsvertrag endet mit dem Ablauf des Monats, in dem die Zwischenprüfung stattfand."
    },
    "answer": "A",
    "explanation": "Die Teilnahme an der Zwischenprüfung gehört zu den Zulassungsvoraussetzungen. Fehlt sie ohne triftigen Grund, kann die Zulassung verweigert werden.",
    "id": 873
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wer ist nach dem Berufsbildungsgesetz zum Führen des Ausbildungsnachweises (Berichtsheft) verpflichtet und wer kontrolliert ihn?",
    "options": {
      "A": "Die Berufsschule führt ihn, und der Ausbildende sieht ihn einmal vor der Prüfung ein.",
      "B": "Der Ausbilder führt ihn stellvertretend für den Auszubildenden und legt ihn der Kammer vor.",
      "C": "Der Auszubildende führt ihn, und der Ausbildende hält ihn dazu an und sieht ihn regelmäßig durch.",
      "D": "Die Kammer führt ihn für die Auszubildenden und stellt ihn den Betrieben monatlich zur Verfügung."
    },
    "answer": "C",
    "explanation": "§ 13 BBiG verpflichtet Auszubildende zum Führen des Nachweises, § 14 BBiG verpflichtet Ausbildende, sie dazu anzuhalten und ihn regelmäßig durchzusehen. Schule und Kammer führen ihn nicht.",
    "id": 874
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Darf der Ausbildungsnachweis digital geführt werden?",
    "options": {
      "A": "Nein, handschriftliche Berichtshefte werden von der Kammer anerkannt.",
      "B": "Ja, wenn der Auszubildende ihn zu Hause am privaten Computer schreibt.",
      "C": "Nein, elektronische Nachweise sind in Schulen erlaubt, im Betrieb jedoch nicht.",
      "D": "Ja, das Gesetz lässt schriftliche oder elektronische Ausbildungsnachweise zu."
    },
    "answer": "D",
    "explanation": "Nach § 13 BBiG dürfen Ausbildungsnachweise in schriftlicher oder elektronischer Form geführt werden. Wo und wie, regelt der Betrieb unter Berücksichtigung der Arbeitszeit.",
    "id": 875
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "In welcher Zeit soll der Ausbildungsnachweis geführt werden?",
    "options": {
      "A": "In der Freizeit des Auszubildenden, damit dem Betrieb keine Zeit verloren geht.",
      "B": "In den Ferien der Berufsschule, damit der Unterricht nicht leidet.",
      "C": "Während der Ausbildungszeit, also in der bezahlten Arbeitszeit.",
      "D": "Gesammelt am Wochenende kurz vor der Abschlussprüfung."
    },
    "answer": "C",
    "explanation": "Dem Auszubildenden ist Gelegenheit zu geben, den Nachweis während der Ausbildungszeit zu führen. Das stärkt die Reflexion und verhindert Nacharbeit in der Freizeit.",
    "id": 876
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Der Ausbildende prüft die Berichtshefte seiner Auszubildenden nie. Worin liegt der Fehler?",
    "options": {
      "A": "Er verletzt seine Pflicht zur regelmäßigen Durchsicht und riskiert Probleme bei der Zulassung.",
      "B": "Es liegt kein Fehler vor, weil die Durchsicht bei volljährigen Auszubildenden nicht verlangt wird.",
      "C": "Er verletzt Pflichten, die die Berufsschule betreffen, und nicht die des Betriebs.",
      "D": "Es liegt kein Fehler vor, weil die Kammer das Berichtsheft prüft und bewertet."
    },
    "answer": "A",
    "explanation": "Die regelmäßige Durchsicht ist Pflicht des Ausbildenden nach § 14 BBiG. Ohne sie fehlt dem Auszubildenden Rückmeldung, und bei der Zulassung kann der Nachweis beanstandet werden.",
    "id": 877
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Voraussetzung gehört zur Zulassung zur Abschlussprüfung?",
    "options": {
      "A": "Der Auszubildende muss eine Mindestnote von befriedigend in der Zwischenprüfung nachweisen.",
      "B": "Der Betrieb muss der Kammer drei Beurteilungen der Berufsschule vorlegen.",
      "C": "Der Ausbildungsvertrag muss mindestens zwei Jahre vor der Prüfung eingetragen worden sein.",
      "D": "Die Ausbildungszeit darf nicht später als zwei Monate nach dem Prüfungstermin enden."
    },
    "answer": "D",
    "explanation": "§ 43 BBiG verlangt unter anderem, dass die Ausbildungszeit nicht später als zwei Monate nach dem Prüfungstermin endet, dass an der Zwischenprüfung teilgenommen und der Nachweis geführt wurde und dass das Verhältnis eingetragen ist.",
    "id": 878
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Ein Auszubildender hat laut Vertrag bis zum 31. Oktober Ausbildungszeit. Die Abschlussprüfung findet am 20. Juni statt. Kann er regulär zugelassen werden?",
    "options": {
      "A": "Ja, denn die Zulassung hängt vom Bestehen der Zwischenprüfung und der Berufsschulnoten ab.",
      "B": "Nein, die Ausbildungszeit endet mehr als zwei Monate nach dem Termin, außer die vorzeitige Zulassung greift.",
      "C": "Ja, wenn der Auszubildende vorher die Zustimmung des Betriebsrats zur Teilnahme einholt.",
      "D": "Nein, weil die Probezeit erst nach dem Prüfungstermin abläuft und dann noch kein Prüfungsrecht besteht."
    },
    "answer": "B",
    "explanation": "Vom 20. Juni bis zum 31. Oktober sind es mehr als zwei Monate. Eine reguläre Zulassung entfällt, nur die vorzeitige Zulassung nach § 45 Abs. 1 BBiG kommt in Betracht.",
    "id": 879
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Voraussetzung gilt für die vorzeitige Zulassung zur Abschlussprüfung nach § 45 Abs. 1 BBiG?",
    "options": {
      "A": "Der Auszubildende ist älter als zwanzig Jahre und hat zusätzlich ein Jahr Berufserfahrung im Betrieb nachgewiesen, wenn der Betrieb zustimmt.",
      "B": "Die Leistungen des Auszubildenden rechtfertigen die vorzeitige Zulassung, nachdem Ausbildende und Berufsschule gehört wurden.",
      "C": "Der Betrieb bittet die Kammer darum, weil er den Azubi früher als Fachkraft einsetzen möchte und braucht.",
      "D": "Der Auszubildende hat die Zwischenprüfung mit sehr gut bestanden und wurde vom Ausbildenden vorgeschlagen."
    },
    "answer": "B",
    "explanation": "Die vorzeitige Zulassung setzt überdurchschnittliche Leistungen voraus, und Ausbildende sowie Berufsschule werden angehört. Betriebliche Wünsche oder ein bestimmtes Lebensalter reichen nicht.",
    "id": 880
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wer entscheidet über die Zulassung zur Abschlussprüfung und wer bei Zweifeln?",
    "options": {
      "A": "Die zuständige Stelle entscheidet, und hält sie die Voraussetzungen nicht für gegeben, der Prüfungsausschuss.",
      "B": "Die Berufsschule entscheidet, und bei Zweifeln entscheidet die Schulaufsichtsbehörde des jeweiligen Landes.",
      "C": "Der Ausbildende entscheidet, und bei Zweifeln entscheidet die Agentur für Arbeit am Wohnort des Prüflings.",
      "D": "Der Prüfungsausschuss entscheidet selbst, ohne dass die Kammer als zuständige Stelle beteiligt wird."
    },
    "answer": "A",
    "explanation": "Nach § 46 BBiG entscheidet zunächst die zuständige Stelle über die Zulassung und der Prüfungsausschuss, wenn sie die Zulassungsvoraussetzungen verneinen möchte. Berufsschule, Schulaufsicht oder Agentur für Arbeit sind nicht berufen.",
    "id": 881
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wer kann ohne Ausbildungsverhältnis zur Abschlussprüfung zugelassen werden (Externenprüfung)?",
    "options": {
      "A": "Wer mindestens das Eineinhalbfache der Ausbildungszeit in dem Beruf tätig war.",
      "B": "Wer mindestens das Doppelte der Ausbildungszeit im Beruf tätig war.",
      "C": "Wer die Hälfte der Ausbildungszeit im Beruf tätig war und einen Vorbereitungskurs besucht hat.",
      "D": "Wer älter als fünfundzwanzig Jahre ist und mindestens zwei Jahre berufstätig war."
    },
    "answer": "A",
    "explanation": "§ 45 Abs. 2 BBiG verlangt eine Tätigkeit im Beruf von mindestens dem Eineinhalbfachen der vorgeschriebenen Ausbildungszeit. Alter oder ein Kurs allein genügen nicht.",
    "id": 882
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Ein Beruf hat eine Ausbildungsdauer von drei Jahren. Wie lange muss ein Externer mindestens im Beruf tätig gewesen sein, um zur Abschlussprüfung zugelassen zu werden?",
    "options": {
      "A": "Dreieinhalb Jahre.",
      "B": "Sechs Jahre.",
      "C": "Vier Jahre.",
      "D": "Viereinhalb Jahre."
    },
    "answer": "D",
    "explanation": "Das Eineinhalbfache von drei Jahren sind viereinhalb Jahre. Das ist die gesetzliche Regelgrenze für die Zulassung ohne Ausbildungsvertrag.",
    "id": 883
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Aussage zur Zusammensetzung des Prüfungsausschusses ist richtig?",
    "options": {
      "A": "Er besteht aus fünf Arbeitgebervertretern und einem Vertreter der Berufsschule, ernannt von der Kammer.",
      "B": "Er besteht aus mindestens drei Mitgliedern: Arbeitgeber- und Arbeitnehmerbeauftragte in gleicher Zahl plus Lehrkraft.",
      "C": "Er besteht aus hauptamtlichen Beschäftigten der Kammer und wird von der Vollversammlung gewählt.",
      "D": "Er besteht aus einem Vertreter der Kammer, dem Ausbilder und einem Vertreter der Berufsschule."
    },
    "answer": "B",
    "explanation": "§ 40 BBiG schreibt Mindestgröße, gleiche Zahl von Arbeitgeber- und Arbeitnehmerbeauftragten und mindestens eine Lehrkraft vor. Eine reine Arbeitgeberbesetzung, Kammerbeschäftigte oder Ausbilder mit Schulvertreter genügen nicht.",
    "id": 884
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wie oft kann die Abschlussprüfung nach dem Berufsbildungsgesetz wiederholt werden?",
    "options": {
      "A": "Zweimal.",
      "B": "Einmal.",
      "C": "Dreimal.",
      "D": "Viermal."
    },
    "answer": "A",
    "explanation": "Nach § 37 BBiG kann die Abschlussprüfung zweimal wiederholt werden. Weitere Versuche sind nicht vorgesehen, und die Zustimmung des Betriebs wird nicht verlangt.",
    "id": 885
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Ein Auszubildender besteht die Abschlussprüfung nicht, sein Vertrag endet in drei Wochen. Was kann er verlangen?",
    "options": {
      "A": "Eine unbegrenzte Verlängerung, bis er die Abschlussprüfung endgültig bestanden hat.",
      "B": "Keine Verlängerung, denn das Ausbildungsverhältnis endet mit dem im Vertrag genannten Datum.",
      "C": "Eine Verlängerung um ein Jahr, unabhängig vom nächsten Prüfungstermin.",
      "D": "Eine Verlängerung bis zur nächsten Wiederholungsprüfung, höchstens um ein Jahr."
    },
    "answer": "D",
    "explanation": "§ 21 Abs. 3 BBiG gibt dem Auszubildenden auf Verlangen eine Verlängerung bis zur nächsten möglichen Wiederholungsprüfung, höchstens um ein Jahr. Eine unbegrenzte Verlängerung gibt es nicht.",
    "id": 886
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Die Ausbildung läuft laut Vertrag bis zum 31. August. Der Auszubildende erhält am 14. Juni das bestandene Prüfungsergebnis vom Prüfungsausschuss. Wann endet das Berufsausbildungsverhältnis?",
    "options": {
      "A": "Erst am 31. August, weil die vertraglich vereinbarte Dauer maßgeblich bleibt.",
      "B": "Am 30. Juni, weil Berufsausbildungsverhältnisse jeweils zum Monatsende enden.",
      "C": "Am 14. Juni, mit der Bekanntgabe des Ergebnisses durch den Prüfungsausschuss.",
      "D": "Am 31. Juli, weil das Berufsausbildungsverhältnis einen Monat nach dem Ergebnis endet."
    },
    "answer": "C",
    "explanation": "§ 21 Abs. 2 BBiG lässt das Verhältnis bei bestandener Prüfung vor Vertragsende mit der Bekanntgabe des Ergebnisses enden. Ein Monats- oder Jahresende ist nicht erforderlich.",
    "id": 887
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Regel zur Freistellung gilt für einen volljährigen Auszubildenden am Tag seiner Abschlussprüfung?",
    "options": {
      "A": "Der Auszubildende muss für die Prüfung unbezahlten Urlaub nehmen.",
      "B": "Der Auszubildende muss die Prüfungszeit nacharbeiten und die Stunden belegen.",
      "C": "Der Ausbildende muss ihn für die Teilnahme an der Prüfung freistellen.",
      "D": "Die Freistellung ist bei Prüfungen außerhalb des Betriebsgeländes nötig."
    },
    "answer": "C",
    "explanation": "§ 15 BBiG verpflichtet den Ausbildenden, Auszubildende für Prüfungen freizustellen. Urlaub oder Nacharbeit dürfen dafür nicht verlangt werden.",
    "id": 888
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Die 17-jährige Auszubildende Lea hat am Donnerstag ihre schriftliche Abschlussprüfung. Was gilt zusätzlich nach dem Jugendarbeitsschutzgesetz?",
    "options": {
      "A": "Sie ist am Tag nach der schriftlichen Abschlussprüfung freizustellen.",
      "B": "Sie darf am Vortag höchstens vier Stunden beschäftigt werden.",
      "C": "Sie ist am Prüfungstag selbst, aber nicht am Vortag freizustellen.",
      "D": "Sie ist am Arbeitstag vor der schriftlichen Abschlussprüfung freizustellen."
    },
    "answer": "D",
    "explanation": "§ 10 JArbSchG gibt Jugendlichen zusätzlich einen freien Arbeitstag vor der schriftlichen Abschlussprüfung. Eine Freistellung erst am Prüfungstag oder danach reicht nicht, und am Vortag darf nicht gearbeitet werden.",
    "id": 889
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Der Betrieb muss dem Auszubildenden kostenlos alle Ausbildungsmittel stellen. Was gilt dabei im Zusammenhang mit Prüfungen?",
    "options": {
      "A": "Auch die für Zwischen- und Abschlussprüfungen erforderlichen Mittel müssen kostenlos gestellt werden.",
      "B": "Prüfungsmittel muss der Auszubildende selbst anschaffen und aus eigener Tasche bezahlen.",
      "C": "Die Berufskleidung ist kostenlos, nicht aber Werkzeuge, Unterlagen und sonstige Mittel für die Prüfungen.",
      "D": "Die Kammer stellt die Prüfungsmittel bereit und berechnet sie später dem Betrieb weiter."
    },
    "answer": "A",
    "explanation": "§ 14 BBiG verpflichtet den Ausbildenden, kostenlos die Ausbildungsmittel zu stellen, die für die Ausbildung und für das Ablegen von Prüfungen erforderlich sind.",
    "id": 890
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Was kennzeichnet eine gestreckte Abschlussprüfung?",
    "options": {
      "A": "Sie wird zeitlich gestreckt als mündliche Prüfung nach dem ersten und zweiten Ausbildungsjahr abgelegt.",
      "B": "Sie findet in zwei zeitlich getrennten Teilen statt, und Teil 1 geht in das Gesamtergebnis ein.",
      "C": "Sie besteht aus einer freiwilligen Vorprüfung ohne Bedeutung für das Ergebnis.",
      "D": "Sie findet in zwei Teilen statt, wobei Teil 1 die Zwischenprüfung ersetzt, aber nicht gewertet wird."
    },
    "answer": "B",
    "explanation": "Bei der gestreckten Prüfung ersetzt Teil 1 die Zwischenprüfung und zählt zum Gesamtergebnis. Die Gewichtung regelt die jeweilige Ausbildungsordnung.",
    "id": 891
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Bei der gestreckten Abschlussprüfung hat Anna den ersten Teil mangelhaft bestanden. Was gilt?",
    "options": {
      "A": "Sie muss Teil 1 einzeln wiederholen und darf erst nach erfolgreicher Wiederholung an Teil 2 teilnehmen, damit der Fehler korrigiert wird.",
      "B": "Teil 1 wird nicht einzeln wiederholt, sondern geht in das Gesamtergebnis ein, das nach Teil 2 feststeht.",
      "C": "Teil 1 wird für das Gesamtergebnis gestrichen, und Teil 2 entscheidet über das Bestehen.",
      "D": "Teil 1 zählt für das Ergebnis, wenn der Betrieb dies schriftlich bei der Kammer beantragt."
    },
    "answer": "B",
    "explanation": "Bei der gestreckten Prüfung stehen beide Teile in einem Gesamtergebnis. Teil 1 wird nicht isoliert wiederholt, bestanden wird nach den Regeln der Ausbildungsordnung insgesamt.",
    "id": 892
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Ein Auszubildender mit Hörbehinderung beantragt Hilfen bei der Prüfung. Was sagt das Berufsbildungsgesetz dazu?",
    "options": {
      "A": "Art und Schwere der Behinderung sind bei der Durchführung zu berücksichtigen, die Anforderungen bleiben gleich.",
      "B": "Prüflinge mit Behinderung erhalten die Prüfung in verkürzter Form und ohne praktischen Teil.",
      "C": "Die Prüfung wird für Prüflinge mit Behinderung inhaltlich vereinfacht und mit niedrigeren Anforderungen bewertet.",
      "D": "Hilfen sind erst zulässig, wenn ein Schwerbehindertenausweis mit mindestens 50 Prozent vorliegt."
    },
    "answer": "A",
    "explanation": "§ 65 BBiG verlangt Nachteilsausgleich: Dauer, Hilfsmittel oder Form werden angepasst, die Prüfungsanforderungen bleiben inhaltlich dieselben.",
    "id": 893
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Der Ausbilder will Prüfungsangst bei seinen Auszubildenden senken. Welche Maßnahme ist am besten geeignet?",
    "options": {
      "A": "Den Auszubildenden mehrfach mitteilen, dass im Betrieb ein sehr gutes Ergebnis erwartet wird.",
      "B": "Die Prüfungsinhalte in einem langen Vortrag am Tag vor der Prüfung ohne Übungsanteil zusammenfassen.",
      "C": "Prüfungssituationen realitätsnah üben, Lernstrategien vermitteln und konstruktives Feedback geben.",
      "D": "Über die Prüfung im Betrieb nicht sprechen und das Thema bis zum Prüfungstag meiden."
    },
    "answer": "C",
    "explanation": "Realitätsnahe Übung, Lernstrategien und wertschätzendes Feedback senken Unsicherheit. Druck, Verschweigen oder späte Besprechung verstärken Angst eher.",
    "id": 894
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wie sollte ein Ausbilder die Prüfungsvorbereitung betrieblich planen?",
    "options": {
      "A": "Die Inhalte der drei Jahre am letzten Tag vor der Prüfung im Schnelldurchlauf wiederholen.",
      "B": "Die Themen üben, die in den Prüfungen der vergangenen Jahre am häufigsten vorkamen, ohne Abgleich.",
      "C": "Die Vorbereitung der Berufsschule überlassen und im Betrieb keine Übungen mehr durchführen.",
      "D": "Den Ausbildungsstand mit den Prüfungsanforderungen abgleichen und Lücken durch Übungen gezielt schließen."
    },
    "answer": "D",
    "explanation": "Die Vorbereitung beginnt mit einem Soll-Ist-Vergleich zwischen Ausbildungsstand und Prüfungsanforderungen, dann folgen gezielte Übungen. Spätes Pauken oder reine Schulverantwortung reichen nicht.",
    "id": 895
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wie lässt sich das Ergebnis der Zwischenprüfung sinnvoll für die Prüfungsvorbereitung nutzen?",
    "options": {
      "A": "Als Anlass, die Ausbildungsinhalte des ersten Jahres noch einmal von vorn zu vermitteln.",
      "B": "Als Nachweis für die Kammer, dass der Ausbildungsplan eingehalten wurde, ohne weitere Auswertung.",
      "C": "Als Grundlage für ein Gespräch über Stärken und Lücken und für einen gezielten Förderplan.",
      "D": "Als Grund, die Abschlussprüfung um ein Jahr zu verschieben und neu anzumelden."
    },
    "answer": "C",
    "explanation": "Die Zwischenprüfung zeigt Stärken und Lücken. Ein Förderplan nutzt das Ergebnis, während ein Neuanfang bei den Inhalten, bloßes Abheften oder das Verschieben der Prüfung dem Zweck widersprechen.",
    "id": 896
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Prüfungsart wird in manchen Ordnungen als betrieblicher Auftrag mit Dokumentation und anschließendem Fachgespräch geprüft?",
    "options": {
      "A": "Eine schriftliche Prüfung mit Aufgaben im Antwort-Wahl-Verfahren zu Fachwissen.",
      "B": "Eine praktische Prüfung, bei der der Prüfling einen realen Auftrag bearbeitet und begründet.",
      "C": "Eine mündliche Prüfung, bei der keine Unterlagen verwendet werden dürfen und frei gesprochen wird.",
      "D": "Eine mündliche Prüfung zur Berufsschule, bei der Fachgespräche ohne betrieblichen Bezug geführt werden."
    },
    "answer": "B",
    "explanation": "Beim betrieblichen Auftrag zeigt der Prüfling Handlungskompetenz an einem realen Auftrag, dokumentiert ihn und begründet ihn im Fachgespräch. Reine Multiple-Choice-Formate sind etwas anderes.",
    "id": 897
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Die Abschlussprüfung dient laut Berufsbildungsgesetz dem Nachweis, dass der Prüfling was erworben hat?",
    "options": {
      "A": "Die fachgebundene Hochschulreife.",
      "B": "Die Qualifikation zum Meister.",
      "C": "Die berufliche Handlungsfähigkeit.",
      "D": "Die Ausbildereignung nach der AEVO."
    },
    "answer": "C",
    "explanation": "§ 38 BBiG: Die Abschlussprüfung stellt fest, ob der Prüfling die berufliche Handlungsfähigkeit erworben hat. Die anderen Qualifikationen erfordern eigene Prüfungen.",
    "id": 898
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Im üblichen IHK-Punkteschlüssel entspricht ein Ergebnis von 85 Punkten welcher Note?",
    "options": {
      "A": "Gut (Note 2).",
      "B": "Sehr gut (Note 1).",
      "C": "Befriedigend (Note 3).",
      "D": "Ausreichend (Note 4)."
    },
    "answer": "A",
    "explanation": "Im üblichen Schlüssel gelten 100 bis 92 Punkte als sehr gut, 91 bis 81 als gut, 80 bis 67 als befriedigend und 66 bis 50 als ausreichend. 85 Punkte liegen im Bereich gut.",
    "id": 899
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wie viele Punkte braucht ein Prüfling im üblichen Notenschlüssel mindestens für das Prädikat ausreichend?",
    "options": {
      "A": "30 Punkte.",
      "B": "60 Punkte.",
      "C": "50 Punkte.",
      "D": "67 Punkte."
    },
    "answer": "C",
    "explanation": "Ausreichend beginnt bei 50 Punkten, darunter sind die Leistungen mangelhaft. 67 Punkte wären der Beginn von befriedigend.",
    "id": 900
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Bei der Abschlussprüfung versucht ein Prüfling, mit einem versteckten Spickzettel zu täuschen. Was kann geschehen?",
    "options": {
      "A": "Er erhält eine Ermahnung, die Prüfung wird jedoch ohne Abzug gewertet.",
      "B": "Nach der Prüfungsordnung droht die Bewertung mit null Punkten oder das Nichtbestehen.",
      "C": "Der Prüfling wird für die Dauer von sechs Monaten von allen Prüfungen der Kammer ausgeschlossen.",
      "D": "Der Prüfling muss die Prüfung nach Absprache mit dem Ausbildenden am gleichen Tag wiederholen."
    },
    "answer": "B",
    "explanation": "Täuschungen regelt die Prüfungsordnung der zuständigen Stelle (§ 47 BBiG). Sie kann zu einer Bewertung mit null Punkten oder zum Nichtbestehen führen.",
    "id": 901
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Ein Prüfling ist mit dem Prüfungsergebnis nicht einverstanden. Welcher Rechtsbehelf steht im Regelfall zur Verfügung?",
    "options": {
      "A": "Ein Widerspruch bei der zuständigen Stelle, meist innerhalb eines Monats nach Bekanntgabe.",
      "B": "Eine Beschwerde beim Betriebsrat des Ausbildungsbetriebs innerhalb von vier Wochen nach der Bekanntgabe.",
      "C": "Ein Einspruch bei der Berufsschule innerhalb von zwei Wochen, gerichtet an die Schulleitung.",
      "D": "Eine Klage beim Arbeitsgericht, ohne dass vorher ein Widerspruch eingelegt werden muss."
    },
    "answer": "A",
    "explanation": "Das Prüfungsergebnis ist ein Verwaltungsakt der zuständigen Stelle, gegen den Widerspruch möglich ist, meist binnen eines Monats. Betriebsrat und Schule sind nicht zuständig.",
    "id": 902
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wer meldet die Auszubildenden in der Regel zur Abschlussprüfung bei der zuständigen Stelle an?",
    "options": {
      "A": "Der Ausbildende gemeinsam mit dem Auszubildenden, der die Anmeldung unterschreibt.",
      "B": "Die Berufsschule meldet alle Schüler gesammelt bei der Kammer zur Prüfung an.",
      "C": "Die Auszubildenden melden sich selbst an, und der Betrieb erhält eine Kopie der Bestätigung.",
      "D": "Die Gewerkschaft meldet die Auszubildenden gesammelt bei der zuständigen Stelle an."
    },
    "answer": "A",
    "explanation": "Die Anmeldung erfolgt üblicherweise durch den Ausbildenden mit Unterschrift des Auszubildenden, zu den Fristen der zuständigen Stelle. Schule, Gewerkschaft oder die Auszubildenden selbst melden nicht an.",
    "id": 903
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Der Anmeldeschluss der Kammer für die Winterprüfung liegt im Spätsommer. Der Ausbilder meldet seine Auszubildende zwei Wochen zu spät an. Was ist wahrscheinlich?",
    "options": {
      "A": "Die Kammer nimmt die Anmeldung an, verlangt aber eine höhere Prüfungsgebühr für die verspätete Meldung.",
      "B": "Die Auszubildende wird zur nächsten Sommerprüfung zugelassen und muss nichts weiter tun.",
      "C": "Der Betrieb darf die Auszubildende nach Absprache mit der Berufsschule selbst prüfen.",
      "D": "Die Zulassung kann für diesen Termin verweigert werden, und die Prüfung verschiebt sich."
    },
    "answer": "D",
    "explanation": "Die Kammer setzt Anmeldefristen, bei Versäumnis kann die Zulassung für den Termin entfallen. Eine Prüfung im Betrieb oder eine selbsttätige Zulassung zum nächsten Termin gibt es nicht.",
    "id": 904
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Unterlagen gehören regelmäßig zur Anmeldung zur Abschlussprüfung?",
    "options": {
      "A": "Eine Bescheinigung der Berufsschule über bestandene Klassenarbeiten und ein Führungszeugnis.",
      "B": "Das Anmeldeformular mit Unterschriften, der Nachweis der Zwischenprüfung und der Ausbildungsnachweis.",
      "C": "Der Nachweis über abgeleistete Betriebspraktika und eine Bescheinigung des Betriebsarztes.",
      "D": "Eine Kopie des Arbeitsvertrags und die letzten drei Entgeltabrechnungen des Auszubildenden."
    },
    "answer": "B",
    "explanation": "Zur Anmeldung gehören die Angaben zur Person und zum Ausbildungsverhältnis, die Teilnahme an der Zwischenprüfung und der geführte Ausbildungsnachweis. Führungszeugnisse, Praktikumsnachweise, Arbeitsverträge oder Entgeltabrechnungen sind nicht nötig.",
    "id": 905
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Auszubildende Sinem will ihre vorzeitige Zulassung zur Abschlussprüfung beantragen. Wer muss zu dem Antrag gehört werden?",
    "options": {
      "A": "Die Kammer und die Agentur für Arbeit.",
      "B": "Der Betriebsrat und der Prüfungsausschuss.",
      "C": "Die Eltern und die Jugendvertretung.",
      "D": "Der Ausbildende und die Berufsschule."
    },
    "answer": "D",
    "explanation": "§ 45 Abs. 1 BBiG verlangt vor der vorzeitigen Zulassung die Anhörung der Ausbildenden und der Berufsschule. Andere Stellen haben hier keine Funktion.",
    "id": 906
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Eine Auszubildende ist am Prüfungstag krank. Was ist nach der üblichen Prüfungsordnung zu tun?",
    "options": {
      "A": "Sie wartet bis nach der Prüfung ab und teilt dem Betrieb die Erkrankung erst dann kurz mit.",
      "B": "Sie bittet den Betrieb, die Prüfung telefonisch abzusagen, und holt später ein Attest nach.",
      "C": "Sie meldet sich unverzüglich ab und legt ein ärztliches Attest vor, damit sie nachholen kann.",
      "D": "Sie meldet sich ab und erhält beim nächsten Termin eine neue Prüfung ohne Attest."
    },
    "answer": "C",
    "explanation": "Krankheit am Prüfungstag ist unverzüglich anzuzeigen und mit Attest zu belegen. Dann gilt die Prüfung als nicht angetreten und kann nachgeholt werden.",
    "id": 907
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "In welchen Prüfungsformen kann die Abschlussprüfung durchgeführt werden?",
    "options": {
      "A": "Als schriftliche Prüfung, die der Betrieb selbst stellt und bewertet.",
      "B": "Als schriftliche, mündliche und praktische Prüfung, je nach Ausbildungsordnung.",
      "C": "Als Online-Test, den der Prüfling frei von Zuhause aus bearbeiten kann.",
      "D": "Als Hausarbeit, die der Prüfling innerhalb von sechs Monaten zu Hause erstellt."
    },
    "answer": "B",
    "explanation": "Die Ausbildungsordnung legt fest, welche Prüfungsbereiche und Formen es gibt, also schriftlich, mündlich oder praktisch in verschiedener Kombination.",
    "id": 908
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Der Ausbilder möchte die Prüfungsvorbereitung besonders gut organisieren. Welcher Schritt hat Vorrang?",
    "options": {
      "A": "Die Prüfungsanforderungen der Ausbildungsordnung mit dem betrieblichen Ausbildungsplan abgleichen.",
      "B": "Den Auszubildenden den Urlaub für die Zeit vor der Prüfung zu verweigern, damit sie üben.",
      "C": "Die Prüfungsaufgaben der vergangenen Jahre auswendig lernen zu lassen, ohne den Stoff zu klären.",
      "D": "Die Berichtshefte der letzten zwei Jahre kurz vor der Anmeldung nachträglich schreiben zu lassen, damit die Unterlagen gepflegt sind."
    },
    "answer": "A",
    "explanation": "Der Abgleich zeigt, welche Inhalte noch nicht ausreichend vermittelt oder geübt wurden. Urlaubsverweigerung, Auswendiglernen und nachträgliches Berichtsheft helfen nicht.",
    "id": 909
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wie wirkt sich die bestandene Zwischenprüfung auf die Abschlussprüfung aus?",
    "options": {
      "A": "Sie zählt zu 50 Prozent in die Abschlussnote, unabhängig von der Ausbildungsordnung des Berufs.",
      "B": "Bei einer üblichen Zwischenprüfung gar nicht, denn deren Ergebnis fließt nicht in die Abschlussprüfung ein.",
      "C": "Sie ersetzt den praktischen Teil der Abschlussprüfung, sodass dieser nicht mehr geprüft wird.",
      "D": "Sie verkürzt die Abschlussprüfung um zwei volle Tage, wenn der Prüfling dort mindestens befriedigend war, wenn dieser Teil bestanden wurde."
    },
    "answer": "B",
    "explanation": "Die klassische Zwischenprüfung dient der Standortbestimmung und fließt nicht in das Ergebnis ein. Anders ist es nur bei der gestreckten Abschlussprüfung.",
    "id": 910
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wie lässt sich ein Auszubildender, der Probleme mit Lerntechniken hat, vor der Prüfung am besten unterstützen?",
    "options": {
      "A": "Durch den Hinweis, dass Lernprobleme erst nach der Abschlussprüfung gemeinsam mit der Berufsschule bearbeitet werden.",
      "B": "Durch Wegnahme der Arbeitsaufgaben für die restliche Ausbildungszeit, damit Zeit zum Lernen bleibt.",
      "C": "Durch zusätzliche Hausaufgaben ohne Anleitung, damit er sich eigene Lernstrategien erarbeitet.",
      "D": "Durch Lernberatung, strukturierte Lernpläne und Lernpartner und bei Bedarf ausbildungsbegleitende Hilfen."
    },
    "answer": "D",
    "explanation": "Der Ausbilder darf und soll Lernberatung und Hilfen vermitteln. Ausbildungsbegleitende Hilfen der Arbeitsagentur sind ein mögliches Instrument.",
    "id": 911
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Aufgabe hat die Berufsschule im Zusammenhang mit der Prüfungsvorbereitung?",
    "options": {
      "A": "Sie vermittelt prüfungsrelevante theoretische Inhalte und ergänzt die betriebliche Vorbereitung.",
      "B": "Sie meldet die Auszubildenden verbindlich bei der Kammer zur Abschlussprüfung an.",
      "C": "Sie legt die Bewertungsmaßstäbe der Kammer fest, nach denen der Prüfungsausschuss die Leistungen beurteilt.",
      "D": "Sie ist für die praktische Prüfungsvorbereitung der Auszubildenden zuständig, nicht der Betrieb."
    },
    "answer": "A",
    "explanation": "Die Berufsschule trägt die theoretische Seite bei. Anmeldung und Bewertung liegen bei Ausbildendem und zuständiger Stelle, und die praktische Vorbereitung bleibt im Betrieb.",
    "id": 912
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Freistellung muss ein Ausbildender für Prüfungsvorbereitungskurse außerhalb des Betriebs gewähren?",
    "options": {
      "A": "Er muss für Ausbildungsmaßnahmen außerhalb der Ausbildungsstätte freistellen, die der Vertrag vorsieht.",
      "B": "Er muss nicht freistellen, weil Kurse Privatsache der Auszubildenden sind und dem Betrieb nicht nützen.",
      "C": "Er muss freistellen, darf die Zeit aber auf den gesetzlichen Jahresurlaub des Auszubildenden anrechnen.",
      "D": "Er muss freistellen, wenn der Auszubildende die Kurse selbst bezahlt und sie vorher anzeigt."
    },
    "answer": "A",
    "explanation": "§ 15 BBiG betrifft Freistellung für Prüfungen und Ausbildungsmaßnahmen außerhalb der Ausbildungsstätte, die nach dem Vertrag vorgesehen sind. Die Vergütung läuft währenddessen weiter.",
    "id": 913
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Der Prüfungsausschuss tagt. Welche Aufgabe hat er bei der Abschlussprüfung?",
    "options": {
      "A": "Er stellt den Ausbildungsvertrag zwischen Betrieb und Auszubildendem aus und sendet ihn der Kammer.",
      "B": "Er nimmt die Prüfung ab, bewertet die Leistungen und stellt das Gesamtergebnis fest.",
      "C": "Er überwacht die Ausbildungsstätten der Region und mahnt Mängel bei den Ausbildenden ab.",
      "D": "Er plant die Lehrpläne der Berufsschule im Auftrag der Länder."
    },
    "answer": "B",
    "explanation": "Der Prüfungsausschuss führt die Abschlussprüfung durch und bewertet sie. Vertragsfragen, Überwachung und Lehrpläne sind Aufgaben anderer Stellen.",
    "id": 914
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Warum sollte ein Ausbilder mit den Auszubildenden vor der Prüfung eine Prüfungssimulation durchführen?",
    "options": {
      "A": "Weil die Kammer sie als Nachweis für die Anmeldung zur Abschlussprüfung verlangt.",
      "B": "Weil die Simulation bei guter Leistung anstelle der echten Prüfung gewertet werden kann.",
      "C": "Weil sie Ablauf, Zeitdruck und Aufgabenformate vertraut macht und Lücken sichtbar werden lässt.",
      "D": "Weil sie den Unterricht in der Berufsschule bei guter Vorbereitung ersetzt."
    },
    "answer": "C",
    "explanation": "Eine Simulation übt Ablauf und Zeitmanagement und deckt Wissenslücken auf. Sie ist nicht Pflicht und ersetzt weder Prüfung noch Schule.",
    "id": 915
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Ein Auszubildender fragt, wer die Prüfungsgebühr trägt, wenn er sich zur Abschlussprüfung anmeldet. Was gilt üblicherweise?",
    "options": {
      "A": "Der Auszubildende trägt die Kosten selbst und zahlt sie bei der Anmeldung an die Kammer.",
      "B": "Die Berufsschule trägt die Gebühren aus ihrem Budget für Prüfungen und Schulverwaltung.",
      "C": "Die Eltern tragen die Kosten der Prüfung, sofern der Auszubildende noch minderjährig ist.",
      "D": "Der Ausbildende trägt in der Regel die Kosten der Prüfung der von ihm angemeldeten Auszubildenden."
    },
    "answer": "D",
    "explanation": "Im Regelfall trägt der Ausbildende die Prüfungsgebühren, da er die Anmeldung vornimmt und die Ausbildungsmittel zu stellen hat. Schule oder Eltern sind dafür nicht zuständig.",
    "id": 916
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Aussage zur Bewertung nach dem IHK-Punkteschlüssel ist richtig?",
    "options": {
      "A": "Ab 75 Punkten gilt die Note sehr gut, ab 50 Punkten gut.",
      "B": "Ab 92 Punkten gibt es die Note sehr gut, unter 30 Punkten ungenügend.",
      "C": "Alle Ergebnisse über 20 Punkte gelten als bestanden, auch bei der Note mangelhaft.",
      "D": "Die Note ungenügend beginnt erst bei Ergebnissen unter 10 Punkten."
    },
    "answer": "B",
    "explanation": "Im üblichen Schlüssel sind 100 bis 92 Punkte sehr gut, 29 bis 0 Punkte ungenügend, bestanden ist ab 50 Punkten. Die anderen Grenzen stimmen nicht.",
    "id": 917
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Welche Reihenfolge der Schritte bei der Prüfungsorganisation im Betrieb ist am sinnvollsten?",
    "options": {
      "A": "Anmelden, Vorbereitung planen, Termine klären und erst danach Unterlagen sowie Freistellung sichern.",
      "B": "Vorbereitung planen, Unterlagen sichern, dann fristgerecht anmelden und Termine erst danach klären.",
      "C": "Termine klären, fristgerecht anmelden, Vorbereitung planen und Unterlagen sowie Freistellung sichern.",
      "D": "Die Anmeldung der Berufsschule überlassen und die Vorbereitung ohne feste Termine planen."
    },
    "answer": "C",
    "explanation": "Eine sinnvolle Organisation klärt zuerst Termine und Fristen, meldet an, plant die Vorbereitung und sichert Freistellung und Mittel. Eine nachträgliche Anmeldung ist nicht möglich.",
    "id": 918
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Wie hilft eine Lernzielkontrolle während der Ausbildung der späteren Prüfung?",
    "options": {
      "A": "Sie ersetzt die Berufsschulnoten und macht weitere Leistungsnachweise überflüssig.",
      "B": "Sie macht den Wissensstand regelmäßig sichtbar, sodass der Ausbilder rechtzeitig fördern kann.",
      "C": "Sie dient vor allem dem Vergleich der Azubis untereinander, nicht der individuellen Förderung.",
      "D": "Sie ist im Betrieb erst in den letzten drei Monaten vor der Prüfung sinnvoll."
    },
    "answer": "B",
    "explanation": "Regelmäßige Lernzielkontrollen liefern Rückmeldung und Förderanlass, lange vor der Prüfung. Sie ersetzen weder Berufsschulnoten noch andere Leistungsnachweise und sind betrieblich zulässig.",
    "id": 919
  },
  {
    "domain": "ha4_pruefung_anmeldung",
    "question": "Ein Betrieb übersieht, dass die Zwischenprüfung ansteht, und der Auszubildende nimmt nicht teil, ohne dass er dies zu vertreten hat. Was ist die Folge für die Zulassung?",
    "options": {
      "A": "Die Zulassung ist ausgeschlossen, auch wenn den Prüfling an der Nichtteilnahme kein Verschulden trifft.",
      "B": "Der Auszubildende wird als Externer behandelt und muss die doppelte Ausbildungszeit nachweisen.",
      "C": "Die Zulassung kann dennoch erfolgen, wenn der Auszubildende die Nichtteilnahme nicht zu vertreten hat.",
      "D": "Die Berufsschule trägt das Ergebnis der Zwischenprüfung nachträglich in die Akte ein."
    },
    "answer": "C",
    "explanation": "Hat der Auszubildende die Nichtteilnahme nicht zu vertreten, kann trotzdem zugelassen werden. Ein Verschulden des Betriebs soll ihm nicht schaden.",
    "id": 920
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Lena beendet im Sommer ihre Ausbildung zur Bürokauffrau. Wann hat sie nach dem Berufsbildungsgesetz Anspruch auf ein Zeugnis?",
    "options": {
      "A": "Bei der Beendigung des Ausbildungsverhältnisses, auch ohne ausdrücklichen Antrag.",
      "B": "Erst, wenn sie die Abschlussprüfung mindestens mit der Note gut bestanden hat.",
      "C": "Erst, wenn sie das Zeugnis ausdrücklich beantragt und dafür eine Gebühr bezahlt hat.",
      "D": "Nach Ablauf einer Wartefrist von sechs Monaten nach dem Ende der Ausbildung."
    },
    "answer": "A",
    "explanation": "Nach § 16 BBiG ist dem Auszubildenden bei Beendigung ein schriftliches Zeugnis auszustellen. Eine Mindestnote, ein Antrag mit Gebühr oder eine Wartefrist ist nicht vorgesehen.",
    "id": 921
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Was muss ein einfaches Zeugnis nach dem Berufsbildungsgesetz mindestens enthalten?",
    "options": {
      "A": "Eine Gesamtnote und eine Bewertung von Führung und Leistung, die der Auszubildende beantragt hat.",
      "B": "Eine Beurteilung von Führung und Leistung sowie Angaben zu Fehlzeiten und Abmahnungen.",
      "C": "Art, Dauer und Ziel der Ausbildung sowie erworbene Fertigkeiten, Kenntnisse und Fähigkeiten.",
      "D": "Eine Empfehlung für künftige Arbeitgeber und eine Einschätzung der Entwicklungsmöglichkeiten im Beruf."
    },
    "answer": "C",
    "explanation": "Das einfache Zeugnis beschreibt, was ausgebildet wurde und welche Fertigkeiten, Kenntnisse und Fähigkeiten erworben wurden. Führung und Leistung kommen nur ins qualifizierte Zeugnis.",
    "id": 922
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Wann erhält ein Auszubildender ein qualifiziertes Zeugnis?",
    "options": {
      "A": "Mit dem Ende der Ausbildung von Amts wegen, ohne dass der Auszubildende etwas beantragen muss.",
      "B": "Wenn der Ausbilder es nach eigenem Ermessen für angemessen hält und ausstellt.",
      "C": "Wenn er es verlangt, mit Beurteilung von Führung, Leistung und besonderen Fähigkeiten.",
      "D": "Wenn die Prüfung mindestens mit befriedigend bestanden wurde und der Betrieb zustimmt."
    },
    "answer": "C",
    "explanation": "Das qualifizierte Zeugnis wird auf Verlangen des Auszubildenden ausgestellt. Der Ausbilder kann es weder erzwingen noch verweigern.",
    "id": 923
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Der Betrieb möchte das Ausbildungszeugnis per E-Mail als PDF verschicken. Was ist rechtlich richtig?",
    "options": {
      "A": "Das ist zulässig, denn Zeugnisse gelten bei Zusendung als wirksam.",
      "B": "Das ist nur mit Einwilligung des Auszubildenden zulässig.",
      "C": "Das ist zulässig, wenn der Betriebsrat zustimmt.",
      "D": "Das ist zulässig, wenn die Kammer die Datei abstempelt."
    },
    "answer": "B",
    "explanation": "Das Zeugnis kann nur mit Einwilligung des Auszubildenden in elektronischer Form erteilt werden. Ohne Einwilligung bleibt es bei der schriftlichen Form.",
    "id": 924
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Der Ausbildende hat die Berufsausbildung nicht selbst durchgeführt, sondern ein Ausbilder. Wer soll das Zeugnis unterschreiben?",
    "options": {
      "A": "Der Ausbildende, und der Ausbilder soll mit unterschreiben.",
      "B": "Die Kammer unterschreibt und beglaubigt das Zeugnis nach der Prüfung.",
      "C": "Der Berufsschullehrer unterschreibt das Zeugnis im Auftrag des Betriebs.",
      "D": "Der Ausbilder unterschreibt, der Ausbildende bleibt unbeteiligt."
    },
    "answer": "A",
    "explanation": "Hat der Ausbildende nicht selbst ausgebildet, soll auch der Ausbilder das Zeugnis unterschreiben. Die Kammer, der Berufsschullehrer oder der Ausbilder ohne den Ausbildenden unterschreiben es nicht.",
    "id": 925
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder will in einem Zeugnis unauffällig durch versteckte Wendungen auf Schwächen hinweisen. Was gilt?",
    "options": {
      "A": "Das ist erlaubt, wenn der Auszubildende dem nicht widerspricht.",
      "B": "Das ist erlaubt, wenn lediglich Fachleute die Hinweise verstehen.",
      "C": "Das ist zulässig, wenn der Betrieb die Wendungen vorher der Kammer anzeigt.",
      "D": "Geheimzeichen und versteckte Botschaften im Zeugnis sind unzulässig."
    },
    "answer": "D",
    "explanation": "Ein Zeugnis muss klar und verständlich sein, versteckte Hinweise sind unzulässig. Der Verzicht des Auszubildenden ändert daran nichts.",
    "id": 926
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Welche zwei Grundsätze gelten für die Formulierung eines qualifizierten Zeugnisses?",
    "options": {
      "A": "Es muss kritisch und zugunsten des Betriebs formuliert sein.",
      "B": "Es muss die Bestnote enthalten, damit kein Streit entsteht.",
      "C": "Es muss wahr und zugleich wohlwollend formuliert sein.",
      "D": "Es muss knapp sein und darf keine Bewertung enthalten."
    },
    "answer": "C",
    "explanation": "Zeugnisse müssen wahrheitsgemäß, aber wohlwollend sein. Eine automatische Bestnote oder unnötige Härte entspricht beidem nicht.",
    "id": 927
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Welche Gesamtnote drückt die Formulierung stets zu unserer vollsten Zufriedenheit nach üblicher Zeugnissprache aus?",
    "options": {
      "A": "Sehr gut.",
      "B": "Gut.",
      "C": "Befriedigend.",
      "D": "Ausreichend."
    },
    "answer": "A",
    "explanation": "Die Formulierung stets zu unserer vollsten Zufriedenheit steht üblicherweise für sehr gut. Zu unserer vollen Zufriedenheit entspräche gut.",
    "id": 928
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Welche Gesamtnote entspricht der Wendung zu unserer vollen Zufriedenheit?",
    "options": {
      "A": "Sehr gut.",
      "B": "Befriedigend.",
      "C": "Ausreichend.",
      "D": "Gut."
    },
    "answer": "D",
    "explanation": "Zu unserer vollen Zufriedenheit bedeutet in der üblichen Zeugnissprache gut. Sehr gut wird durch stets zu unserer vollsten Zufriedenheit ausgedrückt.",
    "id": 929
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Was bedeutet in der üblichen Zeugnissprache die Wendung zu unserer Zufriedenheit?",
    "options": {
      "A": "Gut, also überdurchschnittlich.",
      "B": "Befriedigend, also durchschnittlich.",
      "C": "Ausreichend, also gerade noch bestanden.",
      "D": "Mangelhaft, also nicht mehr ausreichend."
    },
    "answer": "B",
    "explanation": "Zu unserer Zufriedenheit ohne Steigerungsformen gilt als befriedigend. Die Bestnote verlangt die Steigerung stets und vollsten.",
    "id": 930
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Im Zeugnis steht: Er hat sich stets bemüht, den Anforderungen gerecht zu werden. Was bedeutet das nach üblicher Zeugnissprache?",
    "options": {
      "A": "Die Leistung war sehr gut und lag deutlich über den Erwartungen.",
      "B": "Die Leistung war nicht ausreichend, nur der Wille wird bestätigt.",
      "C": "Die Leistung war gut und der Auszubildende war zuverlässig.",
      "D": "Die Leistung war durchschnittlich, aber konstant, und der Auszubildende war im Team beliebt."
    },
    "answer": "B",
    "explanation": "Die Wendung bemüht sein bestätigt nur den Willen, nicht das Ergebnis, und gilt als schlechte Bewertung. Sie ist keine Auszeichnung.",
    "id": 931
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Eine Auszubildende wechselt im zweiten Lehrjahr den Ausbilder, weil der bisherige Ausbilder den Betrieb verlässt. Was kann sie verlangen?",
    "options": {
      "A": "Ein Zwischenzeugnis, das der neue Ausbilder erst nach sechs Monaten ausstellen darf.",
      "B": "Keinen Anspruch auf ein Zwischenzeugnis, denn vorgesehen ist das Endzeugnis.",
      "C": "Eine Bescheinigung der Berufsschule über den bisherigen Ausbildungsverlauf im Betrieb.",
      "D": "Ein Zwischenzeugnis bei berechtigtem Interesse, etwa beim Vorgesetztenwechsel."
    },
    "answer": "D",
    "explanation": "Bei berechtigtem Interesse, etwa einem Ausbilderwechsel, kann ein Zwischenzeugnis verlangt werden. Eine Wartefrist oder eine Schulbescheinigung ersetzt es nicht.",
    "id": 932
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Auszubildender hält sein Zeugnis für sachlich falsch. Was kann er verlangen?",
    "options": {
      "A": "Keine Änderung, denn ein ausgestelltes Zeugnis ist nicht mehr änderbar.",
      "B": "Dass die Kammer das Zeugnis zurückzieht und neu bewertet.",
      "C": "Die Berichtigung der falschen Angaben und notfalls eine Klage.",
      "D": "Dass der Betrieb ein neues Zeugnis ohne Bewertung schreibt."
    },
    "answer": "C",
    "explanation": "Ein Zeugnis muss richtig sein, bei Fehlern besteht ein Berichtigungsanspruch. Die Kammer zieht es nicht zurück, und eine Streichung der Bewertung genügt nicht.",
    "id": 933
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Was unterscheidet das Prüfungszeugnis der Kammer vom Ausbildungszeugnis des Betriebs?",
    "options": {
      "A": "Beide stellt die Kammer aus, das Ausbildungszeugnis jedoch zusätzlich mit der Gesamtnote.",
      "B": "Das Prüfungszeugnis stellt der Betrieb aus, das Ausbildungszeugnis stellt die Kammer aus.",
      "C": "Das Prüfungszeugnis stellt die Berufsschule aus und bescheinigt den Ausbildungsverlauf im Betrieb.",
      "D": "Das Prüfungszeugnis bescheinigt das Prüfungsergebnis, das Ausbildungszeugnis den Ausbildungsverlauf."
    },
    "answer": "D",
    "explanation": "Die zuständige Stelle bestätigt mit dem Prüfungszeugnis das Prüfungsergebnis, der Betrieb mit dem Ausbildungszeugnis den Ausbildungsverlauf. Es sind zwei getrennte Dokumente.",
    "id": 934
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Welche Aufgabe hat der Ausbildungsnachweis (Berichtsheft) in der Ausbildung?",
    "options": {
      "A": "Er wird vom Betrieb als Nachweis der Zahlung der Ausbildungsvergütung geführt.",
      "B": "Er dient der Kammer als Grundlage für die Prüfungsnote im praktischen Teil.",
      "C": "Er dokumentiert den Ausbildungsverlauf und dient der Reflexion und Kontrolle.",
      "D": "Er wird von der Berufsschule geführt und dem Betrieb vorgelegt."
    },
    "answer": "C",
    "explanation": "Der Ausbildungsnachweis hält Inhalte und Zeiten der Ausbildung fest und wird vom Ausbilder durchgesehen. Ein Zeugnis ersetzt er nicht.",
    "id": 935
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Wie soll ein Ausbilder mit dem schriftlichen Ausbildungsnachweis umgehen?",
    "options": {
      "A": "Er soll ihn erst vor der Abschlussprüfung einmalig durchsehen und unterzeichnen.",
      "B": "Er darf ihn außerhalb der Ausbildungszeit ohne den Auszubildenden besprechen.",
      "C": "Er soll ihn regelmäßig durchsehen und mit dem Auszubildenden besprechen.",
      "D": "Er soll ihn der Berufsschule zur Bewertung weiterleiten und nicht selbst besprechen."
    },
    "answer": "C",
    "explanation": "Die regelmäßige Durchsicht gehört zu den Pflichten des Ausbilders und bietet Anlass für Feedback. Das Führen geschieht in der Ausbildungszeit.",
    "id": 936
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder bewertet alle Fähigkeiten einer Auszubildenden gut, weil sie in der Arbeitsvorbereitung besonders gut war. Welchen Beurteilungsfehler zeigt das?",
    "options": {
      "A": "Den Mildefehler, bei dem die Merkmale insgesamt zu schlecht bewertet werden.",
      "B": "Den Halo-Effekt, bei dem ein positives Merkmal alle anderen überstrahlt.",
      "C": "Den Kontrastfehler, bei dem das Vorjahr mit dem Folgejahr verglichen wird.",
      "D": "Den Primacy-Effekt, bei dem der letzte Eindruck das Urteil bestimmt."
    },
    "answer": "B",
    "explanation": "Beim Halo-Effekt strahlt ein hervorstechendes Merkmal auf die gesamte Beurteilung ab. Der Primacy-Effekt wiederum stellt den ersten Eindruck in den Vordergrund.",
    "id": 937
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder bewertet Auszubildende, die ihm im Rang näherstehen oder die ihm schmeicheln, systematisch besser. Wie heißt dieser Fehler?",
    "options": {
      "A": "Halo-Effekt, bei dem ein einzelnes Merkmal die anderen Merkmale überstrahlt.",
      "B": "Tendenz zur Mitte, bei der vor allem mittlere Noten vergeben werden.",
      "C": "Recency-Effekt, bei dem die Eindrücke der letzten Arbeitswoche zählen.",
      "D": "Hierarchie- und Sympathiefehler, bei dem Stellung und Beziehung verzerren."
    },
    "answer": "D",
    "explanation": "Sympathie und Stellung können die Beurteilung verzerren. Mit Halo, Mitte oder Recency wird die Verzerrung durch Zuneigung nicht beschrieben.",
    "id": 938
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder vergibt aus Angst vor Konflikten fast nur gute Noten, obwohl die Leistungen unterschiedlich sind. Welcher Fehler liegt vor?",
    "options": {
      "A": "Der Strengefehler, bei dem zu negativ beurteilt wird.",
      "B": "Der Kontrastfehler zwischen zwei Auszubildenden.",
      "C": "Der Primacy-Effekt durch den ersten Arbeitstag.",
      "D": "Der Mildefehler, bei dem zu positiv beurteilt wird."
    },
    "answer": "D",
    "explanation": "Der Mildefehler besteht darin, durchgehend zu wohlwollend zu urteilen. Der Strengefehler wäre das Gegenteil.",
    "id": 939
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder vermeidet Extremwerte und vergibt bei allen Auszubildenden Mittelwerte. Wie heißt dieser Beurteilungsfehler?",
    "options": {
      "A": "Halo-Effekt, bei dem ein einzelnes Merkmal alle anderen überstrahlt.",
      "B": "Tendenz zur Mitte, bei der Extremwerte gemieden und Mittelwerte vergeben werden.",
      "C": "Kontrastfehler, bei dem das Urteil durch den Vergleich mit anderen verzerrt wird.",
      "D": "Hierarchiefehler, bei dem die Stellung der beurteilten Person das Urteil prägt."
    },
    "answer": "B",
    "explanation": "Bei der Tendenz zur Mitte werden Extreme gescheut und Mittelwerte vergeben. Die anderen Fehler haben andere Ursachen.",
    "id": 940
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder beurteilt das ganze Ausbildungsjahr vor allem anhand der letzten zwei Wochen. Welcher Fehler liegt vor?",
    "options": {
      "A": "Der Recency-Effekt, bei dem das zuletzt Erlebte überbewertet wird.",
      "B": "Der Primacy-Effekt, bei dem der erste Eindruck stark überbewertet wird.",
      "C": "Der Milde-Effekt bei allen Merkmalen.",
      "D": "Der Stereotypfehler gegenüber einer Gruppe."
    },
    "answer": "A",
    "explanation": "Der Recency-Effekt gewichtet die jüngsten Eindrücke zu stark. Der Primacy-Effekt dagegen stellt den ersten Eindruck in den Vordergrund.",
    "id": 941
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder prägt sich einen schlechten ersten Eindruck vom Vorstellungsgespräch ein und beurteilt später alles danach. Wie heißt der Fehler?",
    "options": {
      "A": "Recency-Effekt, der letzte Eindruck färbt die Beurteilung.",
      "B": "Primacy-Effekt, der erste Eindruck prägt die Beurteilung.",
      "C": "Strengefehler bei allen Auszubildenden.",
      "D": "Tendenz zur Mitte bei Gruppen."
    },
    "answer": "B",
    "explanation": "Beim Primacy-Effekt wirkt der erste Eindruck nach. Der Recency-Effekt betont dagegen den letzten Eindruck.",
    "id": 942
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Der Ausbilder bewertet eine durchschnittliche Auszubildende gut, weil die Kollegin davor besonders schwach war. Welcher Fehler ist das?",
    "options": {
      "A": "Halo-Effekt, bei dem ein einzelnes Merkmal alles überstrahlt.",
      "B": "Kontrastfehler, bei dem der Vergleich mit anderen das Urteil verzerrt.",
      "C": "Mildefehler, bei dem die ganze Gruppe wohlwollend bewertet wird.",
      "D": "Hierarchiefehler, bei dem die Position die Bewertung lenkt."
    },
    "answer": "B",
    "explanation": "Beim Kontrastfehler beeinflusst die Leistung anderer das Urteil. Beurteilt werden soll immer nach festen Kriterien.",
    "id": 943
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder erwartet von einem Auszubildenden Höchstleistungen, behandelt ihn entsprechend, und der Auszubildende erbringt sie tatsächlich. Wie heißt dieser Effekt?",
    "options": {
      "A": "Halo-Effekt, bei dem ein Merkmal überstrahlt.",
      "B": "Mildefehler, weil zu wohlwollend bewertet wird.",
      "C": "Pygmalion-Effekt, eine sich selbst erfüllende Erwartung.",
      "D": "Tendenz zur Mitte, weil alle Auszubildenden gleich bewertet werden."
    },
    "answer": "C",
    "explanation": "Der Pygmalion-Effekt beschreibt, dass Erwartungen das Verhalten und die Leistung beeinflussen. Er hängt nicht von Noten ab.",
    "id": 944
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder urteilt über einen Auszubildenden nur wegen dessen Herkunft oder Gruppenzugehörigkeit. Welcher Fehler liegt vor?",
    "options": {
      "A": "Halo-Effekt, bei dem eine besondere Leistung alles überstrahlt.",
      "B": "Recency-Effekt, bei dem aktuelle Ereignisse überbewertet werden.",
      "C": "Mildefehler, bei dem aus Angst vor Konflikten gut bewertet wird.",
      "D": "Stereotypfehler, bei dem Gruppenbilder das Einzelurteil ersetzen."
    },
    "answer": "D",
    "explanation": "Beim Stereotypfehler ersetzt ein Gruppenbild die individuelle Beurteilung. Das widerspricht auch dem Gleichbehandlungsgrundsatz.",
    "id": 945
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Welche Beurteilung ist am objektivsten?",
    "options": {
      "A": "Die Beurteilung nach dem allgemeinen Gefühl am Ende des Ausbildungsjahres.",
      "B": "Die Beurteilung nach dem Vergleich mit dem besten Kollegen im selben Jahrgang.",
      "C": "Die Beurteilung nach der Rückmeldung eines einzelnen Kollegen.",
      "D": "Die Beurteilung nach festgelegten Kriterien und konkreten Beobachtungen."
    },
    "answer": "D",
    "explanation": "Festgelegte Kriterien und konkrete Beobachtungen machen die Beurteilung nachvollziehbar. Gefühl, Vergleich und die Meinung einzelner Kollegen verzerren sie.",
    "id": 946
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Wie bereitet ein Ausbilder ein Beurteilungsgespräch am besten vor?",
    "options": {
      "A": "Er sammelt Beobachtungen, legt Kriterien fest und plant einen ruhigen Rahmen.",
      "B": "Er führt das Gespräch spontan zwischen zwei Terminen und hält die Eindrücke danach fest.",
      "C": "Er legt die Note vorab fest und teilt dem Azubi im Gespräch das Ergebnis mit.",
      "D": "Er verfasst die Beurteilung erst nach dem Gespräch aus der Erinnerung."
    },
    "answer": "A",
    "explanation": "Gute Vorbereitung bedeutet konkrete Beobachtungen, klare Kriterien und passender Rahmen. Spontane Gespräche zwischen Tür und Angel sind ungeeignet.",
    "id": 947
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Welche Formulierung entspricht der Ich-Botschaft in einem Beurteilungsgespräch?",
    "options": {
      "A": "Sie sind eben unzuverlässig, das war bei Ihnen schon früher so und wird so bleiben.",
      "B": "Die ganze Abteilung sagt schon lange, dass Sie wieder zu spät kommen.",
      "C": "Mir ist aufgefallen, dass die Berichte später kamen, und das beunruhigt mich.",
      "D": "Man erwartet von Ihnen mehr Pünktlichkeit und Zuverlässigkeit im Team."
    },
    "answer": "C",
    "explanation": "Eine Ich-Botschaft beschreibt konkretes Verhalten und die eigene Wirkung, ohne zu verallgemeinern oder anzugreifen. Die anderen Sätze verallgemeinern oder verstecken den Absender.",
    "id": 948
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Wie trennt ein Ausbilder Beobachtung und Bewertung richtig?",
    "options": {
      "A": "Er verbindet Beobachtung und Bewertung gleich in einem einzigen Satz.",
      "B": "Er beschreibt zuerst, was er gesehen hat, und bewertet erst danach.",
      "C": "Er nennt Bewertungen und verzichtet dabei auf konkrete Beispiele.",
      "D": "Er verzichtet auf Beobachtung und nutzt allgemeine Eindrücke von der Person."
    },
    "answer": "B",
    "explanation": "Trennen heißt, zuerst Fakten zu schildern und dann zu bewerten. Mischformen und pauschale Urteile bleiben angreifbar.",
    "id": 949
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Welcher Vorteil entsteht, wenn ein Beurteilungsbogen mit einer klaren Skala und Kriterien genutzt wird?",
    "options": {
      "A": "Beurteilungen werden vergleichbar und nachvollziehbar.",
      "B": "Er macht das Gespräch mit dem Azubi überflüssig.",
      "C": "Er ersetzt die Abschlussprüfung bei der Kammer im Beruf.",
      "D": "Er verhindert Beurteilungsfehler, auch ohne Schulung der Beurteiler."
    },
    "answer": "A",
    "explanation": "Ein einheitlicher Bogen macht Beurteilungen vergleichbar, ersetzt aber weder Gespräch noch Prüfung und verhindert nicht jeden Fehler.",
    "id": 950
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Im Beurteilungsgespräch weichen das Selbstbild der Auszubildenden und das Fremdbild des Ausbilders stark voneinander ab. Was ist sinnvoll?",
    "options": {
      "A": "Die Unterschiede an Beispielen besprechen und gemeinsam Ziele vereinbaren.",
      "B": "Das Fremdbild des Ausbilders ohne weitere Diskussion durchsetzen und festhalten.",
      "C": "Das Selbstbild der Auszubildenden ohne Prüfung als gültig akzeptieren.",
      "D": "Das Gespräch abbrechen und die Beurteilung schriftlich zustellen."
    },
    "answer": "A",
    "explanation": "Abweichende Bilder werden gemeinsam mit Beispielen geklärt, um Ziele zu vereinbaren. Durchsetzen oder Abbrechen verbaut das Lernen.",
    "id": 951
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Welchen Zweck hat die Zwischenprüfung in der Berufsausbildung?",
    "options": {
      "A": "Sie bestimmt die Note der Abschlussprüfung im Zeugnis der Kammer.",
      "B": "Sie ersetzt die Abschlussprüfung bei guter Leistung des Auszubildenden.",
      "C": "Sie entscheidet über das Bestehen der Probezeit und die Eignung für den Beruf.",
      "D": "Sie stellt den Ausbildungsstand fest, damit nachgesteuert werden kann."
    },
    "answer": "D",
    "explanation": "Die Zwischenprüfung zeigt den Ausbildungsstand und gibt Hinweise für die weitere Ausbildung. Sie ersetzt die Abschlussprüfung nicht.",
    "id": 952
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Wann endet das Berufsausbildungsverhältnis, wenn der Auszubildende die Abschlussprüfung vor Ablauf der vereinbarten Ausbildungszeit besteht?",
    "options": {
      "A": "Erst am Ende des vereinbarten Ausbildungsjahres, in dem die Prüfung abgelegt wurde.",
      "B": "Sechs Monate nach der bestandenen Prüfung mit Zustimmung der Kammer.",
      "C": "Mit der Aushändigung des Berufsschulzeugnisses am Ende des Schuljahres.",
      "D": "Mit Bestehen der Abschlussprüfung, also mit Bekanntgabe des Ergebnisses."
    },
    "answer": "D",
    "explanation": "Das Ausbildungsverhältnis endet nach § 21 BBiG mit dem Bestehen der Abschlussprüfung. Berufsschulzeugnis oder Fristen sind hier nicht entscheidend.",
    "id": 953
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Auszubildender besteht die Abschlussprüfung nicht. Was kann er nach dem Berufsbildungsgesetz verlangen?",
    "options": {
      "A": "Verlängerung bis zur nächsten Wiederholungsprüfung, höchstens um ein Jahr.",
      "B": "Eine Übernahme in ein befristetes Arbeitsverhältnis mit Gesellenvergütung für ein Jahr.",
      "C": "Eine Verlängerung um zwei Jahre bis zur Wiederholung der gesamten Abschlussprüfung.",
      "D": "Eine Beendigung, denn das Ausbildungsverhältnis endet mit dem Prüfungstermin."
    },
    "answer": "A",
    "explanation": "Auf Verlangen des Auszubildenden verlängert sich das Ausbildungsverhältnis bis zur Wiederholungsprüfung, höchstens um ein Jahr. Das regelt § 21 Abs. 3 BBiG.",
    "id": 954
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Wie sollte ein Ausbilder die Zeugnisbewertung mit den Ausbildungszielen verknüpfen?",
    "options": {
      "A": "Er orientiert sich am Ausbildungsrahmenplan und beurteilt die erreichten Ziele.",
      "B": "Er bewertet nach dem persönlichen Gesamteindruck, den der Azubi im Betrieb hinterlassen hat.",
      "C": "Er bewertet das Ergebnis der Zwischenprüfung und verwendet es als Note.",
      "D": "Er bewertet die Anwesenheit und Pünktlichkeit des Azubis im Betrieb."
    },
    "answer": "A",
    "explanation": "Die Beurteilung stützt sich auf die Ziele der Ausbildung, wie sie im Ausbildungsrahmenplan stehen. Privatleben oder bloße Anwesenheit sind nicht maßgeblich.",
    "id": 955
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Zwischen Ausbildendem und Auszubildendem entsteht Streit über die Zeugnisformulierung. Was ist vor einer Klage oft vorgesehen?",
    "options": {
      "A": "Eine Entscheidung der Schulaufsicht über die Zeugnisformulierung.",
      "B": "Die Anrufung des Schlichtungsausschusses der zuständigen Stelle.",
      "C": "Eine Vermittlung durch die Agentur für Arbeit am Wohnort.",
      "D": "Ein Schiedsspruch durch das zuständige Gewerbeaufsichtsamt vor Ort."
    },
    "answer": "B",
    "explanation": "Bei Streit aus dem Ausbildungsverhältnis ist, wo ein Ausschuss besteht, zunächst die Schlichtung bei der zuständigen Stelle durchzuführen. Schulaufsicht, Agentur für Arbeit und Aufsichtsämter sind dafür nicht zuständig.",
    "id": 956
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Was gehört zu einem guten Feedback im Rahmen der Leistungsbeurteilung?",
    "options": {
      "A": "Es wird erst am Ende der Ausbildung im Abschlussgespräch zusammengefasst gegeben.",
      "B": "Es besteht aus allgemeinem Lob oder Tadel ohne Bezug zu Beispielen.",
      "C": "Es wird zeitnah gegeben, ist konkret und nennt Stärken und Verbesserungen.",
      "D": "Es wird öffentlich vor der gesamten Belegschaft des Betriebs gegeben."
    },
    "answer": "C",
    "explanation": "Wirksames Feedback ist zeitnah, konkret und ausgewogen. Ein einmaliges, öffentliches oder pauschales Urteil wirkt nicht.",
    "id": 957
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Warum sollte die Leistungsbeurteilung während der Ausbildung regelmäßig erfolgen?",
    "options": {
      "A": "Damit die Kammer die Ausbildungsvergütung gerechter festsetzen kann.",
      "B": "Damit Auszubildende ihren Lernstand kennen und früh nachbessern können.",
      "C": "Damit die Zwischenprüfung entfallen kann und weniger Zeit gebraucht wird.",
      "D": "Damit der Betrieb schwache Auszubildende rechtzeitig kündigen kann."
    },
    "answer": "B",
    "explanation": "Regelmäßige Beurteilung gibt Orientierung und ermöglicht frühe Hilfen. Vergütung, Zwischenprüfung oder Kündigungen stehen nicht im Mittelpunkt.",
    "id": 958
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Ein Ausbilder soll bei der Beurteilung zwischen Leistung und Verhalten unterscheiden. Was zählt zur Leistung?",
    "options": {
      "A": "Pünktlichkeit, Höflichkeit und Teamgeist.",
      "B": "Arbeitsqualität, Arbeitstempo und Fachkönnen.",
      "C": "Auftreten, Umgangsformen und Hilfsbereitschaft.",
      "D": "Motivation, Lernbereitschaft und Teamarbeit."
    },
    "answer": "B",
    "explanation": "Leistung bezieht sich auf Arbeitsergebnis und Fachkönnen. Pünktlichkeit und Höflichkeit zählen zum Verhalten, Privates gehört nicht in die Beurteilung.",
    "id": 959
  },
  {
    "domain": "ha4_zeugnis",
    "question": "Welche Aussage über das Zeugnis in der Ausbildung trifft zu?",
    "options": {
      "A": "Ein Zeugnis gibt es erst nach bestandener Abschlussprüfung des Azubis.",
      "B": "Ein Zeugnis stellt nach dem Gesetz die Kammer im Auftrag des Betriebs aus.",
      "C": "Der Anspruch besteht auch bei vorzeitiger Beendigung, etwa nach Kündigung.",
      "D": "Ein Zeugnis ist für den Betrieb eine freiwillige Leistung ohne Anspruch."
    },
    "answer": "C",
    "explanation": "Nach § 16 BBiG besteht der Anspruch bei Beendigung des Ausbildungsverhältnisses, gleich aus welchem Grund. Eine bestandene Prüfung ist keine Bedingung.",
    "id": 960
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Elif hat eine dreijährige Ausbildung zur Industriekauffrau abgeschlossen und möchte sich zur Fachwirtin weiterbilden. Auf welcher Stufe des Deutschen Qualifikationsrahmens (DQR) ist der Abschluss Geprüfter Fachwirt eingeordnet?",
    "options": {
      "A": "Niveau 6, gleichrangig mit einem Bachelorabschluss",
      "B": "Niveau 7, gleichrangig mit einem Masterabschluss",
      "C": "Niveau 5, gleichrangig mit dem Abitur oder Fachabitur",
      "D": "Niveau 4, gleichrangig mit der dualen Ausbildung"
    },
    "answer": "A",
    "explanation": "Geprüfte Fachwirte und Meister sind im DQR auf Niveau 6 eingeordnet, ebenso wie der Bachelor. Eine dreijährige duale Ausbildung liegt auf Niveau 4, ein Master auf Niveau 7. Die Einordnung sagt etwas über Kompetenzen, nicht über Gleichartigkeit der Abschlüsse.",
    "id": 961
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Auf welchem DQR-Niveau ist eine zweijährige duale Berufsausbildung eingeordnet?",
    "options": {
      "A": "Niveau 5",
      "B": "Niveau 2",
      "C": "Niveau 3",
      "D": "Niveau 4"
    },
    "answer": "C",
    "explanation": "Zweijährige Berufsausbildungen liegen auf DQR-Niveau 3, drei- und dreieinhalbjährige auf Niveau 4. Das Niveau beschreibt die Komplexität der Anforderungen.",
    "id": 962
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Bezeichnungen führen die drei Stufen der Höheren Berufsbildung seit der Novellierung des Berufsbildungsgesetzes?",
    "options": {
      "A": "Geselle, Meister und staatlich geprüfter Betriebswirt im Handwerk",
      "B": "Techniker, Betriebswirt und Diplom-Ingenieur der Industrie",
      "C": "Berufsspezialist, Bachelor Professional und Master Professional",
      "D": "Fachkraft, Spezialist und Betriebsberater im Beruf oder Handwerk"
    },
    "answer": "C",
    "explanation": "Seit 2020 gibt es im Berufsbildungsgesetz die Stufen Berufsspezialist (DQR 5), Bachelor Professional (DQR 6) und Master Professional (DQR 7). Sie machen die Gleichwertigkeit beruflicher und akademischer Bildung sichtbar.",
    "id": 963
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Auf welcher Stufe der Höheren Berufsbildung ist der Abschluss Bachelor Professional angesiedelt?",
    "options": {
      "A": "Stufe 4 der Höheren Berufsbildung (DQR 8)",
      "B": "Stufe 2 der Höheren Berufsbildung (DQR 6)",
      "C": "Stufe 3 der Höheren Berufsbildung (DQR 7)",
      "D": "Stufe 1 der Höheren Berufsbildung (DQR 5)"
    },
    "answer": "B",
    "explanation": "Berufsspezialist ist DQR 5, Bachelor Professional DQR 6 und Master Professional DQR 7. Die Bezeichnungen sind rechtlich geschützt und werden von der zuständigen Stelle verliehen.",
    "id": 964
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Ein Geselle möchte die Meisterprüfung ablegen. Welcher Teil der Meisterprüfung enthält die Inhalte der Ausbildereignungsverordnung (AEVO)?",
    "options": {
      "A": "Der Teil IV, die berufs- und arbeitspädagogische Prüfung",
      "B": "Der Teil II, die fachtheoretische Meisterprüfung",
      "C": "Der Teil I, die fachpraktische Meisterprüfung",
      "D": "Der Teil III, die betriebswirtschaftliche Prüfung"
    },
    "answer": "A",
    "explanation": "Der Prüfungsteil IV der Meisterprüfung umfasst Ausbildung der Lehrlinge und entspricht den AEVO-Inhalten. Er kann gesondert abgelegt werden und ersetzt bei Meistern den AEVO-Nachweis.",
    "id": 965
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Aussage zum Hochschulzugang beruflich Qualifizierter trifft zu?",
    "options": {
      "A": "Meister erhalten die fachgebundene Hochschulreife, Fachwirte keinen Hochschulzugang.",
      "B": "Absolventen mit Abitur erhalten Zugang, Meister und Fachwirte nicht.",
      "C": "Meister dürfen an Berufsakademien studieren, aber nicht an Universitäten.",
      "D": "Meister und Fachwirte erhalten die allgemeine Hochschulzugangsberechtigung"
    },
    "answer": "D",
    "explanation": "Nach einem Beschluss der Kultusministerkonferenz gilt der erfolgreiche Abschluss einer Aufstiegsfortbildung (z. B. Meister, Fachwirt) als allgemeine Hochschulzugangsberechtigung. Für andere Berufserfahrene gelten Regelungen der Länder.",
    "id": 966
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Ein Auszubildender möchte nach der Ausbildung studieren, besitzt aber kein Abitur. Welcher Weg ist in vielen Bundesländern möglich?",
    "options": {
      "A": "Zugang über eine zweite Berufsausbildung im selben Fachbereich mit anschließender mehrjähriger Wartezeit.",
      "B": "Ein Studium ist ohne Abitur ausgeschlossen, die Fachhochschulreife ist die Mindestvoraussetzung.",
      "C": "Berufsausbildung, Berufserfahrung und Eignungsprüfung oder Probestudium.",
      "D": "Zugang durch die schriftliche Zustimmung des bisherigen Ausbildungsbetriebs zum Studium."
    },
    "answer": "C",
    "explanation": "Die Länder eröffnen beruflich Qualifizierten verschiedene Zugangswege, meist mit Berufsausbildung, mehrjähriger Berufserfahrung und einer Zusatzprüfung. Details regeln die Hochschulgesetze der Länder.",
    "id": 967
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Eigenschaft kennzeichnet ein ausbildungsintegrierendes duales Studium?",
    "options": {
      "A": "Studium und Ausbildung laufen verzahnt, am Ende stehen zwei Abschlüsse",
      "B": "Es endet ohne Hochschulabschluss und führt zu einem Berufsabschluss.",
      "C": "Es besteht aus Vorlesungen an der Hochschule ohne Betriebsphasen.",
      "D": "Es wird im Ausland an einer Partnerhochschule des Betriebs durchgeführt."
    },
    "answer": "A",
    "explanation": "Beim ausbildungsintegrierenden dualen Studium werden Berufsausbildung und Studium verbunden. Das praxisintegrierende Studium enthält Praxisphasen, aber keine separate Berufsausbildung.",
    "id": 968
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Worin unterscheidet sich ein praxisintegrierendes von einem ausbildungsintegrierenden dualen Studium?",
    "options": {
      "A": "Praxisintegrierend: zusätzlich ein anerkannter Berufsabschluss nach dem BBiG, parallel zum Studium und mit Prüfung der Kammer",
      "B": "Praxisintegrierend: ein Studium mit Pflichtpraktikum im Ausland, das zusätzlich mit einem Zertifikat der Kammer endet",
      "C": "Praxisintegrierend: ein Abendstudium neben einer Vollzeitstelle, bei dem keine festen Praxisphasen im Studienplan vorgesehen sind",
      "D": "Praxisintegrierend: Praxisphasen im Betrieb, aber kein zusätzlicher Berufsabschluss."
    },
    "answer": "D",
    "explanation": "Beim praxisintegrierenden dualen Studium gibt es Praxisphasen im Unternehmen, aber nicht zwingend einen zusätzlichen Ausbildungsabschluss. Beim ausbildungsintegrierenden Studium wird ein Berufsabschluss miterworben.",
    "id": 969
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Eine Auszubildende wird nach bestandener Abschlussprüfung im Betrieb weiterbeschäftigt, ohne dass etwas vereinbart wurde. Welche Rechtsfolge ergibt sich aus dem Berufsbildungsgesetz?",
    "options": {
      "A": "Es gilt ein befristetes Arbeitsverhältnis über sechs Monate",
      "B": "Es gilt ein Arbeitsverhältnis auf unbestimmte Zeit als begründet",
      "C": "Es gilt ein weiteres Ausbildungsverhältnis über ein Jahr",
      "D": "Es entsteht kein Vertragsverhältnis, der Betrieb muss neu einstellen"
    },
    "answer": "B",
    "explanation": "Werden Auszubildende im Anschluss an das Berufsausbildungsverhältnis beschäftigt, ohne dass hierüber etwas vereinbart wurde, gilt ein Arbeitsverhältnis auf unbestimmte Zeit als begründet (§ 24 BBiG).",
    "id": 970
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Aussage zur Befristung eines Arbeitsvertrags nach der Ausbildung trifft zu?",
    "options": {
      "A": "Eine Befristung nach der Ausbildung ist nach dem Gesetz verboten und unwirksam.",
      "B": "Sachgrundlos bis zu zwei Jahre, wenn zuvor kein Arbeitsverhältnis bestand",
      "C": "Eine Befristung bedarf der Zustimmung der Kammer und ist sonst unwirksam.",
      "D": "Eine sachgrundlose Befristung ist bis zu drei Monate zulässig, danach nicht."
    },
    "answer": "B",
    "explanation": "Das Teilzeit- und Befristungsgesetz erlaubt eine sachgrundlose Befristung bis zu zwei Jahren, wenn zuvor kein Arbeitsverhältnis mit demselben Arbeitgeber bestand. Eine Berufsausbildung gilt dafür nicht als Arbeitsverhältnis. Die Befristung bedarf der Schriftform.",
    "id": 971
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Was bedeutet Fortbildung im Unterschied zur Umschulung?",
    "options": {
      "A": "Fortbildung ist für Arbeitslose bestimmt und führt zu einem Abschluss, Umschulung ist dagegen für Beschäftigte gedacht, die sich im Betrieb weiterbilden.",
      "B": "Fortbildung führt zu einem neuen Ausbildungsberuf mit Abschlussprüfung der Kammer, Umschulung dagegen zu Zusatzkursen ohne Abschluss.",
      "C": "Fortbildung bezeichnet die Erstausbildung im dualen System, Umschulung dagegen eine zweite Ausbildung nach einem Hochschulabschluss",
      "D": "Fortbildung erhält oder erweitert die berufliche Handlungsfähigkeit, Umschulung führt zu einem anderen Beruf."
    },
    "answer": "D",
    "explanation": "Nach dem Berufsbildungsgesetz dient die berufliche Fortbildung dem Erhalten, Anpassen oder Erweitern der Kompetenzen, die Umschulung der Befähigung zu einer anderen beruflichen Tätigkeit.",
    "id": 972
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Eine Tischlerin hat die Meisterprüfung bestanden. Welche Förderung kommt grundsätzlich für Lehrgangs- und Prüfungskosten infrage?",
    "options": {
      "A": "Kindergeld für Studierende und Auszubildende nach dem Einkommensteuergesetz",
      "B": "Schüler-BAföG nach dem Bundesausbildungsförderungsgesetz",
      "C": "Aufstiegs-BAföG nach dem Aufstiegsfortbildungsförderungsgesetz",
      "D": "Wohngeld für Auszubildende nach dem Wohngeldgesetz der Länder"
    },
    "answer": "C",
    "explanation": "Das Aufstiegs-BAföG fördert Maßnahmen der Höheren Berufsbildung mit Zuschuss und Darlehen. Schüler-BAföG und Kindergeld sind andere Leistungen.",
    "id": 973
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Ein Azubi kurz vor der Prüfung möchte wissen, wo er sich über Fortbildungsabschlüsse informieren kann. Welche Stelle ist dafür ein zentraler Anlaufpunkt?",
    "options": {
      "A": "Das Jobcenter mit Beratung zum Bürgergeld",
      "B": "Das Gesundheitsamt mit Beratung zur Hygiene",
      "C": "Das Finanzamt mit Beratung zur Einkommensteuer",
      "D": "Die zuständige Kammer mit Weiterbildungsberatung"
    },
    "answer": "D",
    "explanation": "Industrie- und Handelskammern und Handwerkskammern beraten zu Fortbildung und Karrierewegen und nehmen die Prüfungen der Höheren Berufsbildung ab.",
    "id": 974
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Aufgabe hat die Personalentwicklung im Ausbildungsbetrieb im Anschluss an die Ausbildung?",
    "options": {
      "A": "Sie legt die Gehälter der Geschäftsführung fest und verwaltet Verträge und Arbeitszeiten der leitenden Angestellten.",
      "B": "Sie überwacht die Einhaltung der Arbeitszeiten und den Arbeitsschutz im Ausbildungsbetrieb nach Ende der Ausbildung.",
      "C": "Sie plant Qualifizierung und Entwicklungswege passend zu Bedarf und Neigung.",
      "D": "Sie führt die Abschlussprüfung der Azubis im Auftrag der Kammer im Betrieb durch und wertet sie aus."
    },
    "answer": "C",
    "explanation": "Personalentwicklung verbindet betriebliche Anforderungen mit individuellen Zielen und plant Weiterbildung, Aufgabenwechsel und Aufstiegswege.",
    "id": 975
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Ein Betrieb möchte ausgelernte Fachkräfte binden. Welche Maßnahme passt am besten zu diesem Ziel?",
    "options": {
      "A": "Die Vergütung ohne nähere Begründung auf das tarifliche Minimum zu senken.",
      "B": "Die Teilnahme an Weiterbildungen zu untersagen, damit die Fachkräfte im Betrieb verfügbar bleiben.",
      "C": "Entwicklungsperspektiven, Weiterbildungsangebote und klare Karrierepfade aufzeigen",
      "D": "Beförderungen nach dem Dienstalter und unabhängig von Leistung und Eignung zu entscheiden."
    },
    "answer": "C",
    "explanation": "Fachkräfte bleiben, wenn Perspektiven, Entwicklung und Wertschätzung geboten werden. Verbote und Kürzungen wirken kontraproduktiv.",
    "id": 976
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Anna möchte nach der Ausbildung zur Medizinischen Fachangestellten in Teilzeit weiterlernen. Welche Möglichkeit gibt es?",
    "options": {
      "A": "Ein Vollzeitstudium ohne gleichzeitige Beschäftigung im Betrieb.",
      "B": "Berufsbegleitende Fortbildung oder Studium neben dem Beruf",
      "C": "Fortbildung in Teilzeit erst nach drei Jahren Berufserfahrung im Betrieb",
      "D": "Weiterbildung setzt die Kündigung des Ausbildungsbetriebs voraus"
    },
    "answer": "B",
    "explanation": "Viele Fortbildungen und Studiengänge sind berufsbegleitend organisiert, damit Berufstätige parallel qualifizieren können.",
    "id": 977
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Was ist ein Fachschulabschluss Staatlich geprüfter Techniker im Rahmen der Weiterbildung?",
    "options": {
      "A": "Ein Berufsabschluss auf DQR-Niveau 3 nach zwei Jahren Ausbildung",
      "B": "Ein Studiengang an Hochschulen mit Doktorgrad als Abschluss",
      "C": "Ein Zertifikatskurs des Betriebs ohne staatliche Anerkennung",
      "D": "Eine Weiterbildung auf Landesebene, die auf Niveau 6 eingeordnet ist"
    },
    "answer": "D",
    "explanation": "Der Staatlich geprüfte Techniker wird an Fachschulen erworben und im DQR auf Niveau 6 eingeordnet. Zuständig sind die Länder, nicht die Kammern.",
    "id": 978
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Funktion hat der Europass im Zusammenhang mit beruflichen Entwicklungswegen?",
    "options": {
      "A": "Er ist ein Förderprogramm, das Auslandsaufenthalte von Auszubildenden finanziert.",
      "B": "Er ist ein Berufsausweis, der Auszubildenden in Europa Zutritt zu Betrieben gewährt.",
      "C": "Er ersetzt den Ausbildungsvertrag in den Staaten der Europäischen Union und darüber hinaus.",
      "D": "Er dokumentiert Qualifikationen und Kompetenzen europaweit nachvollziehbar"
    },
    "answer": "D",
    "explanation": "Der Europass macht Qualifikationen und Erfahrungen in Europa transparent, etwa für Bewerbungen oder Auslandsaufenthalte. Er ist ein Dokumentationsinstrument.",
    "id": 979
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Ein Betrieb bietet übernommenen Fachkräften ein Mentoring-Programm an. Welchen Nutzen hat dies vor allem?",
    "options": {
      "A": "Erfahrene Beschäftigte unterstützen Entwicklung und Bindung der Nachwuchskräfte",
      "B": "Es dient der Eingruppierung der Fachkräfte nach dem Tarifvertrag und der Gehaltsfestsetzung.",
      "C": "Es ersetzt Weiterbildungen und macht Fortbildungsabschlüsse überflüssig.",
      "D": "Es ist eine Pflichtschulung zum Arbeitsschutz für alle neuen Beschäftigten im Betrieb."
    },
    "answer": "A",
    "explanation": "Mentoring fördert Wissenstransfer und Integration. Es ist ein freiwilliges Entwicklungsangebot ohne rechtliche Prüfungsfunktion.",
    "id": 980
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Was beschreibt der Begriff Weiterbildung am besten?",
    "options": {
      "A": "Lernen nach einer ersten Berufsphase, um Qualifikation zu erweitern",
      "B": "Die Erstausbildung im dualen System mit Betrieb und Berufsschule.",
      "C": "Der Wechsel in einen neuen Beruf nach einem Berufsabschluss.",
      "D": "Eine Pflichtveranstaltung im Betrieb ohne festgelegten Lerninhalt."
    },
    "answer": "A",
    "explanation": "Weiterbildung umfasst alle organisierten Lernprozesse nach einer ersten Bildungsphase, z. B. Fortbildung, Umschulung oder Studium im Beruf.",
    "id": 981
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Eine Auszubildende möchte ihre Ausbildung wegen Betreuung eines Kindes nicht in Vollzeit absolvieren. Welche Möglichkeit sieht das Berufsbildungsgesetz vor?",
    "options": {
      "A": "Teilzeit ist für Auszubildende mit Kind zulässig, wenn die Berufsschule vorab zustimmt und der Ausbildungsplan angepasst wird.",
      "B": "Eine Teilzeitberufsausbildung ist bei Vereinbarung beider Seiten möglich.",
      "C": "Eine Teilzeitberufsausbildung ist im Berufsbildungsgesetz nicht vorgesehen, sondern im Studium und in der Weiterbildung geregelt.",
      "D": "Teilzeit ist im Studium möglich, in der dualen Berufsausbildung dagegen nicht vorgesehen und nicht eintragbar, wenn die Kammer widerspricht."
    },
    "answer": "B",
    "explanation": "§ 7a BBiG erlaubt die Teilzeitberufsausbildung auf Vereinbarung beider Seiten; ein berechtigtes Interesse ist nicht mehr nötig. Die Gesamtdauer verlängert sich entsprechend.",
    "id": 982
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Aufgabe hat die zuständige Stelle bei der Höheren Berufsbildung?",
    "options": {
      "A": "Sie legt die Lehrpläne der Berufsschulen für die Fortbildung fest",
      "B": "Sie nimmt die Fortbildungsprüfung ab und stellt das Zeugnis aus",
      "C": "Sie vermittelt die Absolventen in freie Stellen der Region",
      "D": "Sie finanziert die Lehrgangskosten der Teilnehmenden"
    },
    "answer": "B",
    "explanation": "Die zuständigen Stellen (z. B. IHK, Handwerkskammern, Landwirtschaftskammern) richten Fortbildungsprüfungen ein und nehmen sie ab.",
    "id": 983
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Eine Kauffrau für Büromanagement mit Zusatzqualifikation möchte sich später als Ausbilderin engagieren. Welche Voraussetzung ist dafür notwendig?",
    "options": {
      "A": "Ein abgeschlossenes Studium der Rechtswissenschaft mit erfolgreichem zweiten Staatsexamen bei einem Gericht, nach der Ausbildung abzulegen.",
      "B": "Ein Alter von 18 Jahren, eine bestandene Führerscheinprüfung und fünf Jahre Berufserfahrung im Betrieb.",
      "C": "Persönliche und fachliche Eignung, einschließlich AEVO-Kenntnissen.",
      "D": "Besondere Voraussetzungen sind nicht vorgesehen, entscheidend ist das Alter von mindestens 25 Jahren."
    },
    "answer": "C",
    "explanation": "Wer ausbildet, muss persönlich und fachlich geeignet sein. Zur fachlichen Eignung gehören berufs- und arbeitspädagogische Kenntnisse, die in der Regel durch die AEVO-Prüfung nachgewiesen werden.",
    "id": 984
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Wirkung hat eine Weiterbildung auf das Ausbildungsverhältnis, wenn der Azubi parallel einen Sprachkurs besucht?",
    "options": {
      "A": "Der Ausbildende muss den Kurs bezahlen und dafür Arbeitszeit freistellen.",
      "B": "Die Ausbildungszeit wird um die Dauer des Sprachkurses verlängert und neu eingetragen.",
      "C": "Das Ausbildungsverhältnis ruht für die Dauer des Sprachkurses ohne Vergütung.",
      "D": "Das Ausbildungsverhältnis bleibt bestehen; die Freizeit-Teilnahme liegt beim Azubi"
    },
    "answer": "D",
    "explanation": "Ein freiwilliger Kurs in der Freizeit berührt das Ausbildungsverhältnis nicht. Kosten und Freistellung sind gesondert zu klären.",
    "id": 985
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Aussage zu Bildungsurlaub in Deutschland ist zutreffend?",
    "options": {
      "A": "Er ist im Arbeitszeitgesetz für alle Beschäftigten geregelt.",
      "B": "Er besteht für Beamte, für Beschäftigte jedoch nicht.",
      "C": "Er ist bundeseinheitlich im Grundgesetz festgelegt.",
      "D": "Er ist überwiegend in den Gesetzen der Länder geregelt"
    },
    "answer": "D",
    "explanation": "Bildungsurlaub ist Ländersache. Die meisten Bundesländer haben Gesetze, die Beschäftigten bezahlte Freistellung für anerkannte Weiterbildung zusprechen.",
    "id": 986
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Ein Betrieb bietet jedem Mitarbeitenden jährlich drei Tage bezahlte Fortbildung an. Welches Ziel verfolgt das vor allem?",
    "options": {
      "A": "Kompetenzen aktuell halten und die Bindung ans Unternehmen stärken",
      "B": "Die Fachkräfte auf eine spätere Kündigung vorzubereiten und Kosten zu sparen",
      "C": "Den Urlaubsanspruch der Beschäftigten teilweise zu ersetzen",
      "D": "Die Ausbildungszeit der Azubis im Betrieb zu verkürzen und zu vereinfachen"
    },
    "answer": "A",
    "explanation": "Regelmäßige Fortbildung hält Wissen aktuell und wirkt als Anreiz. Sie hat mit Prüfungsverkürzung oder Urlaubsanspruch nichts zu tun.",
    "id": 987
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Eine junge Fachkraft hat bei einem Meisterlehrgang eine Vorbereitungsgebühr von 3.200 Euro. Der Zuschuss nach dem Aufstiegs-BAföG decke 50 Prozent der Lehrgangsgebühren. Wie hoch ist der Zuschussanteil?",
    "options": {
      "A": "2.000 Euro",
      "B": "1.200 Euro",
      "C": "1.600 Euro",
      "D": "800 Euro"
    },
    "answer": "C",
    "explanation": "50 Prozent von 3.200 Euro sind 1.600 Euro. Der übrige Teil kann ggf. über Darlehen oder eigene Mittel finanziert werden.",
    "id": 988
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Eine Auszubildende übernimmt nach der Ausbildung den Meisterlehrgang. Der Lehrgang kostet insgesamt 4.800 Euro, ein Drittel übernimmt der Betrieb. Wie hoch ist der Eigenanteil?",
    "options": {
      "A": "3.600 Euro",
      "B": "3.200 Euro",
      "C": "2.400 Euro",
      "D": "1.600 Euro"
    },
    "answer": "B",
    "explanation": "Ein Drittel von 4.800 Euro sind 1.600 Euro. Der Eigenanteil beträgt 4.800 minus 1.600, also 3.200 Euro.",
    "id": 989
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Aussage über die Gleichwertigkeit von beruflicher und akademischer Bildung beschreibt der DQR?",
    "options": {
      "A": "Er ordnet Abschlüsse nach Kompetenzen auf acht Niveaus, ohne Gleichsetzung.",
      "B": "Er setzt Abschlüsse der beruflichen und akademischen Bildung gleich, unabhängig vom Niveau, und ordnet sie in zehn Stufen ein.",
      "C": "Er gilt für Hochschulabschlüsse und ordnet berufliche Abschlüsse darin nicht ein, sondern lässt sie unberücksichtigt.",
      "D": "Er gilt verbindlich für alle Unternehmen in der Europäischen Union und ordnet Abschlüsse in vier Stufen ein."
    },
    "answer": "A",
    "explanation": "Der Deutsche Qualifikationsrahmen hat acht Niveaus und ordnet Abschlüsse nach Kompetenzen ein. Gleichwertig heißt nicht gleichartig.",
    "id": 990
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welchem DQR-Niveau entspricht ein Masterabschluss?",
    "options": {
      "A": "Niveau 7",
      "B": "Niveau 8",
      "C": "Niveau 5",
      "D": "Niveau 6"
    },
    "answer": "A",
    "explanation": "Bachelor und Bachelor Professional liegen auf Niveau 6, Master und Master Professional auf Niveau 7. Niveau 8 ist der Promotion vorbehalten.",
    "id": 991
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Nach dem Berufsbildungsgesetz kann die Ausbildungszeit unter Umständen verkürzt werden. Welche Folge hat das für die Weiterentwicklungsplanung im Betrieb?",
    "options": {
      "A": "Die Verkürzung beendet den Anspruch auf eine Übernahme nach der Prüfung.",
      "B": "Der Azubi darf nach der Verkürzung nicht mehr an der Prüfung teilnehmen.",
      "C": "Die Vergütung wird für den verkürzten Zeitraum um die Hälfte gekürzt.",
      "D": "Der Betrieb kann Berufseinstieg und Anschlussfortbildung gezielt planen"
    },
    "answer": "D",
    "explanation": "Eine Verkürzung bringt den Berufseinstieg nach vorn. Betrieb und Fachkraft können Entwicklung und Fortbildung früher planen. Die Prüfungspflicht bleibt bestehen.",
    "id": 992
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Ein Azubi möchte nach der Ausbildung ins Ausland gehen. Welche Weiterbildungsmöglichkeit ist in der Ausbildungsphase im BBiG bereits vorgesehen?",
    "options": {
      "A": "Teile im Ausland sind zulässig, wenn der Azubi über 25 ist.",
      "B": "Ein Auslandsaufenthalt ist während der Ausbildung unzulässig.",
      "C": "Der Auslandsaufenthalt zählt nicht zur Ausbildungszeit.",
      "D": "Bis zu einem Viertel der Ausbildung darf im Ausland erfolgen"
    },
    "answer": "D",
    "explanation": "§ 2 Abs. 3 BBiG: Ein Teil der Berufsausbildung darf im Ausland durchgeführt werden, wenn dies dem Ausbildungsziel dient. Die Dauer soll ein Viertel der Ausbildungszeit nicht überschreiten.",
    "id": 993
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Aufgabe hat der Ausbilder gegenüber dem Azubi in Bezug auf dessen Zukunft nach der Ausbildung?",
    "options": {
      "A": "Er informiert über Übernahme und Weiterbildung und unterstützt bei der Planung",
      "B": "Er muss den Azubi nach der bestandenen Prüfung in ein unbefristetes Arbeitsverhältnis übernehmen.",
      "C": "Er überlässt dies der Berufsschule, weil Weiterbildung nicht Aufgabe des Betriebs ist.",
      "D": "Er vermittelt den Azubi nach der Prüfung an einen anderen Betrieb der Branche."
    },
    "answer": "A",
    "explanation": "Ausbilder begleiten die Entwicklung und informieren über Perspektiven. Eine Übernahmepflicht besteht nicht, sofern nichts vereinbart ist.",
    "id": 994
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Ein Azubi hat gute Leistungen und möchte schneller vorankommen. Welche Möglichkeit sieht das Berufsbildungsgesetz vor?",
    "options": {
      "A": "Vorzeitige Zulassung zur Abschlussprüfung bei guten Leistungen",
      "B": "Verkürzung der Ausbildung durch Verzicht auf die Berufsschule",
      "C": "Direkte Zulassung zur Meisterprüfung ohne Gesellenprüfung",
      "D": "Befreiung von der schriftlichen Abschlussprüfung bei guten Noten"
    },
    "answer": "A",
    "explanation": "Nach § 45 BBiG können Auszubildende auf Antrag vorzeitig zur Abschlussprüfung zugelassen werden, wenn Leistungen dies rechtfertigen und Ausbilder wie Berufsschule zustimmen.",
    "id": 995
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Was unterscheidet die Fortbildung zum Geprüften Berufsspezialisten von der zum Bachelor Professional?",
    "options": {
      "A": "Berufsspezialist liegt höher und ist breiter ausgerichtet",
      "B": "Berufsspezialist liegt niedriger und ist enger fachlich ausgerichtet",
      "C": "Berufsspezialist setzt ein abgeschlossenes Studium voraus",
      "D": "Es gibt keinen Unterschied, beide Titel stehen für dieselbe Fortbildungsstufe."
    },
    "answer": "B",
    "explanation": "Der Berufsspezialist (DQR 5) ist eine fachlich spezialisierte Fortbildung. Der Bachelor Professional (DQR 6) ist umfassender und vergleichbar mit dem Bachelor.",
    "id": 996
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Bei einem Gespräch über Aufstiegsmöglichkeiten fragt eine Azubine, welche Stelle für die Prüfung zum Industriemeister zuständig ist. Welche Antwort ist richtig?",
    "options": {
      "A": "Die Handwerkskammer des Bezirks, in dem der Betrieb seinen Sitz hat und ausbildet.",
      "B": "Die Berufsschule, die die Auszubildende während der Ausbildung zuletzt besucht hat.",
      "C": "Die Industrie- und Handelskammer.",
      "D": "Das Kultusministerium des Bundeslandes, in dem der Betrieb seinen Sitz hat."
    },
    "answer": "C",
    "explanation": "Industriemeisterprüfungen werden von der IHK abgenommen. Handwerksmeisterprüfungen nehmen die Handwerkskammern ab.",
    "id": 997
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welcher Weg führt im Handwerk üblicherweise zum Titel Meister und wer nimmt die Prüfung ab?",
    "options": {
      "A": "Besuch einer Fachschule mit Abschluss Staatlich geprüfter Techniker vor der Kammer.",
      "B": "Gesellenprüfung, Berufspraxis und Meisterprüfung vor der Handwerkskammer",
      "C": "Ernennung durch die Handwerksinnung nach mehrjähriger Berufserfahrung im Betrieb.",
      "D": "Gesellenprüfung und ein Lehrgang bei der Berufsschule ohne weitere Prüfung."
    },
    "answer": "B",
    "explanation": "Die Meisterprüfung im Handwerk wird nach der Handwerksordnung vor einem Meisterprüfungsausschuss der Handwerkskammer abgelegt.",
    "id": 998
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Aufgabe haben berufliche Entwicklungswege im Ausbildungskonzept eines Betriebs?",
    "options": {
      "A": "Sie ersetzen die Beurteilung und legen die Übernahme verbindlich fest",
      "B": "Sie zeigen, dass sich Leistung und Weiterlernen lohnen, und motivieren",
      "C": "Sie dienen der Außendarstellung des Betriebs gegenüber Kunden und Bewerbern.",
      "D": "Sie ersetzen die Ausbildungsordnung und legen die Inhalte der Prüfung fest."
    },
    "answer": "B",
    "explanation": "Sichtbare Perspektiven motivieren Azubis. Sie ersetzen weder Ausbildungsordnung noch Prüfung.",
    "id": 999
  },
  {
    "domain": "ha4_weiterbildung",
    "question": "Welche Maßnahme der Kammer unterstützt Betriebe und Azubis bei der Orientierung zu Karrierewegen nach der Ausbildung?",
    "options": {
      "A": "Festsetzung der Gehälter in allen Betrieben der Region",
      "B": "Ausstellung von Arbeitsverträgen für ausgelernte Fachkräfte",
      "C": "Beratung zu Fortbildungsabschlüssen und Prüfungsterminen",
      "D": "Bewertung der Berufsschulnoten der Auszubildenden vor Ort"
    },
    "answer": "C",
    "explanation": "Die Kammern beraten zu Fortbildungen, Prüfungen und Karrierewegen. Gehälter setzen die Tarifparteien oder Betriebe fest, nicht die Kammer.",
    "id": 1000
  }
];
