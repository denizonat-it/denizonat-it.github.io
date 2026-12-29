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
text:["Reicht der Speicher für eine Rücksicherung? Eine mit KI-Unterstützung entwickelte Laborversion prüft den Messwert vor dem Kopieren, warnt bei Platzmangel und kontrolliert die Kopie per Prüfsumme. Sechs Testfälle decken Grenzwerte ab.","Is there enough space for a restore? An AI-assisted lab script validates free space before copying, warns if capacity is low and verifies the copy by checksum. Six tests cover boundary conditions."]},
{
 title:["Media Server Automation & IT Infrastructure","Media Server Automation & IT Infrastructure"],
 category:"IT",tags:"Debian · Python · Docker",image:"",screens:[],diagram:true,
 text:[
 "Wie lässt sich eine Mediathek erweitern, ohne Originale zu verändern? Auf Debian habe ich mit Python und Bash einen Import entwickelt, der zunächst die geplanten Kopien anzeigt. Erst nach Freigabe legt er neue Dateien an.",
 "How can a media library grow without changing the originals? I built a Python and Bash import process on Debian. It previews planned copies and only creates files after explicit approval."
 ],
 sections:[
  [["Architektur","Architecture"],[
   "FFprobe liest die Spuren, FFmpeg prüft Bild und Ton. SHA-256 erkennt identische Dateien. Der Import ordnet Kopien nach Typ und Staffel. Weitere Schritte erzeugen lokale Metadaten und Vorschaubilder und melden fehlende Untertitelsprachen.",
   "FFprobe inspects streams and FFmpeg decodes video and audio. SHA-256 identifies duplicates. The importer organises copies by type and season. Further steps generate local metadata and thumbnails and report missing subtitle languages."
  ]],
  [["Backup und Recovery","Backup and recovery"],[
   "Im Labor importierte ich zwei künstliche Testclips. Der zweite Durchlauf erzeugte keine weiteren Kopien. Nach der Wiederherstellung in einen leeren Ordner stimmten alle sechs Dateien mit der Sicherungsquelle überein.",
   "I imported two synthetic clips in the lab. A second run created no additional copies. After restoring to an empty folder, all six files matched the backup source."
  ]],
  [["Administration und IT-Sicherheit","Administration and security"],[
   "Für die Linux- und Netzwerkadministration habe ich Prüfungen für NAS-Mounts, SMB/CIFS und freien Speicher umgesetzt. Docker Compose beschreibt das Containerlabor. Healthchecks und lokale Statusberichte unterstützen Monitoring und Fehlerdiagnose. Schreibschutz und getrennte Verzeichnisse begrenzen die Auswirkungen von Fehlern.",
   "For Linux and network administration, I implemented checks for NAS mounts, SMB/CIFS and free space. Docker Compose defines the container lab. Health checks and local status reports support monitoring and troubleshooting. Read-only access and separate directories limit the impact of errors."
  ]],
  [["In Entwicklung","In development"],[
   "Die Anbindung an ein laufendes NAS und Jellyfin, Containerüberwachung sowie lokale Spracherkennung und Übersetzung für Deutsch, Englisch und Türkisch müssen noch im realen Betrieb geprüft werden. Für CI/CD ist ein GitHub-Actions-Workflow vorbereitet. 16 Tests bestanden lokal. Die Ausführung in GitHub Actions steht aus.",
   "Live NAS and Jellyfin integration, container monitoring and local speech recognition and translation for German, English and Turkish still require real-world validation. I prepared a GitHub Actions workflow for CI/CD. All 16 tests passed locally. The cloud run is pending."
  ]]
 ]
},
{
 title:["Nextcloud · Betrieb und Wiederherstellung","Nextcloud · Operations and recovery"],
 category:"IT",tags:"Nextcloud · Docker · WebDAV",image:"cloud.svg",screens:[],cloud:true,
 text:[
 "Wie lässt sich nach einer Störung belegen, dass Dateien und Datenbank zusammenpassen? Für diese Frage habe ich ein isoliertes Lernlabor entworfen. Es verwendet ausschließlich künstliche Daten.",
 "How can an operator verify that files and database records still match after an incident? I designed an isolated training lab that uses synthetic data only."
 ],
 sections:[
 [["Architekturentwurf","Architecture design"],[
 "Clients erreichen die Anwendung im Zielbild über HTTPS. Ein internes Compose-Netz trennt PostgreSQL und Redis vom Clientzugriff. Eigene Volumes halten Anwendungszustand, Daten und Datenbank getrennt. Die Compose-Konfiguration ist syntaktisch geprüft.",
 "The design uses HTTPS for clients. An internal Compose network separates PostgreSQL and Redis from client traffic. Dedicated volumes hold application state, files and database records. The Compose configuration passed validation."
 ]],
 [["Im Modell getestet","Tested in the model"],[
 "Eine Offline-Übung mit SQLite vergleicht drei Testobjekte anhand ihrer Prüfsummen. Nach der Rücksicherung stimmten alle drei überein. Das Modell erkannte eine absichtlich veränderte Kopie.",
 "An offline SQLite exercise compares three test objects using checksums. All three matched after restoration. The model also detected a deliberately altered copy."
 ]],
 [["In Entwicklung","In development"],[
 "Die vollständige Wiederherstellung einer Nextcloud-Instanz, geräteübergreifende Synchronisation, DAV und Grafana-Alarme müssen im separaten Testbetrieb noch verifiziert werden.",
 "Full Nextcloud recovery, cross-device synchronisation, DAV and Grafana alerts still require verification in a dedicated test deployment."
 ]]
 ]
}
]
const career = [
{date:["08/2025 – 08/2026","Aug 2025 – Aug 2026"],title:["Lehrkraft für Elektrotechnik und Informatik · OSZ Cottbus","Electrical engineering and computer science teacher · OSZ Cottbus"],text:["Ich plante und unterrichtete Einheiten zu elektrischen Größen, Schaltungen und technischen Systemen.","I designed and taught lessons on electrical quantities, circuits and technical systems."]},
{date:["2017 – 2026","2017 – 2026"],title:["Mitarbeiter im Briefzentrum · Deutsche Post","Mail centre employee · Deutsche Post"],text:["",""]},
{date:["10/2015 – 05/2024","Oct 2015 – May 2024"],title:["B.Eng. Technische Informatik · Berliner Hochschule für Technik","B.Eng. Computer Engineering · Berliner Hochschule für Technik"],text:["Schwerpunkt Embedded Systems und Echtzeitsysteme.","Specialisation in embedded and real-time systems."]},
{date:["02/2022 – 06/2022","Feb 2022 – Jun 2022"],title:["Praktikum Technische Informatik · GFaI","Computer engineering internship · GFaI"],text:["Ich verarbeitete Überwachungsdaten, bewertete WLAN-Komponenten und präsentierte die technischen Ergebnisse.","I processed monitoring data, evaluated wireless network components and presented my findings."]},
{date:["05/2013 – 06/2015","May 2013 – Jun 2015"],title:["Fachhochschulreife Wirtschaft · Kläre-Bloch-Schule","University of applied sciences entrance qualification · Kläre-Bloch-Schule"],text:["","Business studies."]}
]
