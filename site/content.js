// Deutsch zuerst, Englisch an zweiter Stelle
const intro = [
"Ich bin Ingenieur für Technische Informatik mit Schwerpunkt Embedded Systems. Ich entwickle Übungen zur IT-Administration und mache technische Zusammenhänge im Unterricht und mit digitalen Lernwerkzeugen sichtbar.",
"I’m a computer engineer specialising in embedded systems. I design IT administration exercises and teach engineering concepts in the classroom and through digital learning tools."
]
const photo = ""
const cv = ""
const categories = ["Engineering","IT","Education"]
const projects = [
{title:["Systemüberwachung","System monitoring"],category:"Engineering",tags:"PRTG API · Java · JSON",image:"",screens:[],
text:["Im Praktikum bei der GFaI verarbeitete ich Messdaten aus der PRTG-API mit Java und JSON. Für die automatische Datenauslesung entwickelte ich außerdem Prototypen in Visual Basic.","During my internship at GFaI, I processed PRTG API monitoring data using Java and JSON. I also built Visual Basic prototypes to automate data retrieval."]},
{title:["IT Administration Lab","IT Administration Lab"],category:"IT",tags:"Python · IPv6 · VLSM",image:"",screens:[],
text:["Wie lässt sich eine Störung im Supportgespräch eingrenzen? Mein Offline-Labor simuliert Normalbetrieb und Störfälle mit erfundenen Messwerten. Weitere Übungen behandeln die Wiederherstellung von Daten und die Planung von Teilnetzen.","How can a support technician narrow down a fault? My offline lab simulates normal operation and incidents with synthetic data. Additional exercises cover data recovery and subnet planning."]},
{title:["MatheLab","MatheLab"],category:"Education",tags:"PWA · 7–10",image:"",screens:[],
text:["In MatheLab üben Schülerinnen und Schüler der Klassen 7 bis 10 Potenzen und Wurzeln. Sie können Antworten prüfen, Rechenwege Schritt für Schritt nachvollziehen und Funktionen zeichnen. Lehrkräfte können Arbeitsblätter erstellen.","MatheLab helps students in grades 7–10 practise powers and roots. They can check answers, follow worked solutions and plot functions. Teachers can generate worksheets."]},
{title:["Netzplanung mit TikZ","Network planning with TikZ"],category:"Education",tags:"LaTeX · TikZ · PGFPlots",image:"",screens:[],
text:["Ein mit KI-Unterstützung erstelltes Arbeitsblatt visualisiert drei Teilnetze. Zwei Datenreihen zeigen, wie viele Hostadressen benötigt werden und wie viele tatsächlich zur Verfügung stehen. Ein Python-Skript prüft die Rechnung unabhängig.","An AI-assisted worksheet visualises three subnets. Two data series compare required and available host addresses. A separate Python script checks the calculations."]},
{title:["Homelab","Home lab"],category:"IT",tags:"Docker · Compose",image:"",screens:[],
text:["Für eine Übung zu Service Level Agreements habe ich eine statische Lernaufgabe in einem lokalen Container isoliert. So lässt sich die Bereitstellung testen, ohne auf persönliche Profile oder produktive Speicher zuzugreifen.","I isolated a static exercise on service level agreements in a local container. This allows deployment testing without accessing personal profiles or production storage."]},
{title:["Speicherprüfung","Storage checks"],category:"IT",tags:"Bash · rsync · SHA-256",image:"",screens:[],
text:["Reicht der Speicher für eine Rücksicherung? Eine mit KI-Unterstützung entwickelte Laborversion prüft den Messwert vor dem Kopieren, warnt bei Platzmangel und kontrolliert die Kopie per Prüfsumme. Sechs Testfälle decken Grenzwerte ab.","Is there enough space for a restore? An AI-assisted lab script validates free space before copying, warns if capacity is low and verifies the copy by checksum. Six tests cover boundary conditions."]}
]
const career = [
{date:["08/2025 – 08/2026","Aug 2025 – Aug 2026"],title:["Lehrkraft für Elektrotechnik und Informatik · OSZ Cottbus","Electrical engineering and computer science teacher · OSZ Cottbus"],text:["Ich plante und unterrichtete Einheiten zu elektrischen Größen, Schaltungen und technischen Systemen.","I designed and taught lessons on electrical quantities, circuits and technical systems."]},
{date:["2017 – 2026","2017 – 2026"],title:["Mitarbeiter im Briefzentrum · Deutsche Post","Mail centre employee · Deutsche Post"],text:["",""]},
{date:["10/2015 – 05/2024","Oct 2015 – May 2024"],title:["B.Eng. Technische Informatik · Berliner Hochschule für Technik","B.Eng. Computer Engineering · Berliner Hochschule für Technik"],text:["Schwerpunkt Embedded Systems und Echtzeitsysteme.","Specialisation in embedded and real-time systems."]},
{date:["02/2022 – 06/2022","Feb 2022 – Jun 2022"],title:["Praktikum Technische Informatik · GFaI","Computer engineering internship · GFaI"],text:["Ich verarbeitete Überwachungsdaten, bewertete WLAN-Komponenten und präsentierte die technischen Ergebnisse.","I processed monitoring data, evaluated wireless network components and presented my findings."]},
{date:["05/2013 – 06/2015","May 2013 – Jun 2015"],title:["Fachhochschulreife Wirtschaft · Kläre-Bloch-Schule","University of applied sciences entrance qualification · Kläre-Bloch-Schule"],text:["","Business studies."]}
]
