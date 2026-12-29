# Nextcloud · Betrieb und Wiederherstellung

[English](README.en.md) · [Laboransichten](../../site/media/screenshots/cloud-lab.html)

Kann ein Team nach einer Rücksicherung wieder auf die richtigen Inhalte zugreifen? Das Projekt trennt die technische Integrität von der fachlichen Abnahme. Eine Datei mit der erwarteten Prüfsumme kann immer noch der falschen Gruppe zugänglich sein. Deshalb gehören ein positiver Test und ein abgewiesener Zugriff zur Abnahme.

## Architekturentwurf

![Clients und interne Dienste](../../site/media/projekte/cloud.svg)

~~~mermaid
flowchart LR
  C[Desktop oder Mobilgerät] -->|Privater Zugang und HTTPS| A[Nextcloud]
  A --> D[Dateivolume]
  A --> P[PostgreSQL]
  A --> R[Redis für Sperren]
  J[Zeitsteuerung] --> A
  M[Aggregierte Messwerte] --> G[Grafana]
~~~

Die Zeichnung ist ein Zielbild. Ein minimales internes Docker-Netz enthält Anwendung, PostgreSQL und Redis. Clients sollen ausschließlich den autorisierten Webzugang nutzen. Der Datenbankdienst ist kein Endpunkt für Anwender. Bei MariaDB ändern sich Treiber und Sicherungswerkzeuge. Beides sind Alternativen.

~~~mermaid
flowchart LR
  Q[Dateien und Konfiguration] --> S[Konsistenter Sicherungspunkt]
  B[Datenbankexport] --> S
  S --> K[Getrennte Sicherung]
  K --> T[Neues Testziel]
  T --> F[Prüfsummen]
  F --> N[Anmeldung und Rechteprobe]
~~~

## Reproduzierbare lokale Ansicht

1. Lade das Portfolio herunter und entpacke es in ein neues Verzeichnis.
2. Öffne site/media/screenshots/cloud-lab.html im Browser. Die Seite läuft ohne Anmeldung und ohne externe Ressourcen.
3. Vergleiche die Abbildung der drei Objekte und die fehlerhafte Kontrollkopie. Der zweite Bereich zeigt eine künstliche Messreihe. Erst zwei aufeinanderfolgende Werte unter 15 Prozent lösen die modellierte Warnung aus.
4. Zum Prüfen des vollständigen Portfolios aus einem frischen Verzeichnis mit Python 3 den Befehl `python3 .github/scripts/build.py` ausführen. Anschließend `_site/index.html` lokal öffnen. Keine Docker-Installation nötig.

## Installation als getrennte Laborübung

Für den späteren Lauf eine frische, abgeschottete VM mit Debian und Docker Compose verwenden. Kein bestehender Docker-Kontext, keine Hostdaten, keine bestehenden Volumes, kein Routerzugriff. Die Schritte beschreiben eine zukünftige Installation und sind keine Aussage zum Betriebszustand.

1. Anhand der [offiziellen Image-Dokumentation](https://github.com/nextcloud/docker) kompatible, feste Imageversionen für die Apache-Variante, PostgreSQL und Redis auswählen. Herkunft und Aktualisierungsstand prüfen.
2. Ein separates Compose-Projekt mit einem internen Netz anlegen. App-Zustand, Daten und SQL-Daten getrennten neuen Volumes zuweisen. Ein eigenes Laborgeheimnis aus einer geschützten Datei einbinden. Keine Schlüssel in YAML oder Git.
3. Mit `docker compose config --quiet` und `docker compose config --services` prüfen. Erst nach Freigabe auf der isolierten VM starten. Keine Weboberfläche ins LAN stellen. Für die spätere Einrichtung einen Browser im Labornetz vorsehen.
4. Die Anwendung mit einem fiktiven Administratorkonto einrichten, PostgreSQL als Datenbank wählen und ein Testkonto anlegen. Die Dienstnamen müssen den Einträgen des Compose-Netzes entsprechen.
5. Status und Apps mit `docker compose exec -T -u www-data app php occ status` und `docker compose exec -T -u www-data app php occ app:list` prüfen. Nur die vorgesehene Testinstanz darf gewählt sein.

## Prüfumfang und Grenzen

**Lokal geprüft.** Ein eigenständiges SQLite-Modell vergleicht drei synthetische Objekte mit den zugehörigen Prüfsummen. Eine abweichende Kopie wird erkannt. Die Compose-Vorlage wurde auf Konfigurationsebene geprüft.

**Noch zu erproben.** Start der Container, Nextcloud-Anmeldung, Freigaben, WebDAV, Kalender und Kontakte, Fotoindex, mobile Synchronisation, Ablauf von Zertifikaten und Benachrichtigung über Grafana. Für eine echte Rückprobe auch Apps, Konfiguration, Schlüssel und Datenbank nach [Herstelleranleitung](https://docs.nextcloud.com/server/latest/admin_manual/maintenance/backup.html) berücksichtigen.

Die Laborbilder sind eigens erstellte Simulationen. Keine Produktionskonfiguration, keine Nutzerdaten und keine privaten Bildschirmaufnahmen. Der Browserlauf erstellt die Bilder unter den Namen mit den Endungen restore.png und monitor.png als zeitlich begrenztes Testartefakt.
