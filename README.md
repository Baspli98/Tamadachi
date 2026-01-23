# Tamadachi
Mit **Tamadachi** kannst du dich und deine Liebsten Person verbinden, indem ihr euch um **gegenseitige Pixel-Avatare** kümmert. Jede Interaktion symbolisiert Aufmerksamkeit, Fürsorge, Beteiligung und Nähe im Alltag. <br>
<br>
Tamadachi besteht aus den beiden japanischen Wörtern: <br>
1. Tamagotchi (Tamago = Ei, Uotchi = Uhr) – das digitale Wesen, um das man sich kümmert
2. Tomodachi (Freund).

Somit entsteht die Idee seine Partner- oder Freundschaft als digitalen Begleiter immer dabei zu haben.

## Kernfunktionalitäten
|                                           |                                                                                                                                                                                                 |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verbindung mit einer nahestehenden Person | Über einen Einladungs-Code verbindet ihr euch miteinander. Die App ist für romantische wie auch platonische Beziehungen gedacht                                                                 |
| Pixel-Avatare                             | Erstelle deinen eigenen Pixel-Avatar, der bei deinem Gegenüber leben wird                                                                                                                       |
| Liebevolle Mikro-Interaktionen            | Versende kleine Aufmerksamkeiten anstatt lange Nachrichten zu tippen: <br>- Erinnerungen (z.B. genug trinken, pausen)<br>- Zuneigungen (Umarmungen, Küsse)<br>                                  |
| Sanfte Rückmeldungen                      | Erhalte Rückmeldungen von deinem Avatar                                                                                                                                                         |
| Nähe ohne Kommunikationsdruck             | Tamadachi ergänzt klassische Nachrichten, ersetzt sie aber nicht. Die App schafft eine spielerische Möglichkeit, Zuneigung zu zeigen, selbst wenn wenig Zeit oder Energie für Gespräche da ist. |

## Architektur der App - TODO


## Setup zum selbst hosten oder entwickeln
1. Klone das Github Projekt
   ```shell
   # Klone das Projekt mit https
   git clone https://github.com/Baspli98/Tamadachi.git
   ```
2. Node.js installieren <br>
   Installiere [Node.js](https://nodejs.org/en/download) über die Webseite.
   ```shell
   # Überprüfe ob Node.js installiert ist
   node -v 
   # Rückgabe sollte beispielsweise so aussehen: v22.16.0
   ```
3. Installiere die [Expo Go App](https://www.expo.dev/go) und befolge die nötigen Installationsschritte auf der Webseite für die gewünschte Plattform.
4. Installiere Expo und dependencies aus der [package-lock.json](./package-lock.json) mit npm 
   ```shell
   npm install expo
   ```
5. Starte die Anwendung und installiere die restlichen dependencies mit npx
   ```shell
   # Startet die Anwendung und installiert automatisch dependencies
   npx expo start
   ```
6. Scanne den QR Code der ausgegeben wird mit der [Expo Go App](https://www.expo.dev/go)
   
## Troubleshooting
Sollte etwas nicht funktioniert haben überprüfe ob auch wirklich alles installiert wurde.
```shell
# Kopiere und führe diese Zeile im Terminal aus. Es sollten vier verschiedene Versionsnummern ausgegeben werden.
git -v ; node -v ; npm -v ; npx expo -v
```
Überprüfe auch ob alle Befehle im Tamadachi Verzeichnis ausgeführt wurden.
```shell
# Wechsle das Verzeichnis mit cd (change directory)
cd ./Tamadachi/
# Oder auf windows
cd .\Tamadachi\
```

# Git und Branching-Strategie
In diesem Projekt arbeiten wir mit Feature-Branches.
Der "main"-Branch ist der Hauptzweig in diesem Projekt.

## Workflow
1. Lokale "main"-Branch aktualisieren mit:
    ```shell
    git pull origin main
    ```
2. Erstellen eines neuen Zweigs (Branch), um ein bestimmtes Feature zu implementieren
    ```shell
    git switch -c <branchname>
    ```
3. Mache Lokale Änderungen.
4. Füge die Änderungen zur Bühne hinzu:
    ```shell
    # FÜge alle Änderungen hinzu
    git add .
    # Füge nur spezifische Änderungen hinzu
    git add <path-to-file | pattern>
    ```
5. Führe Commit durch:
    ```shell
    git commit -m <"Eine Nachricht die, die Änderungen beschreibt">
    ```
6. Pushe den Commit in das Remote-Repository:
    ```shell
    # Niemals in main pushen
    git push origin <branchname>
    ```
7. Öffne einen Pull Request auf Github, um einen Merge in den "main"-Branch anzufragen.
8. Pull Request wird vom anderen Team Teilnehmer überprüft.
9. Sobald überprüft und für gut behandelt Merge diesen Branch mit dem "main"-Branch. 
10. Lösche den Feature-Branch und fange bei Schritt 1 erneut an.

## Nützliche Befehle
Folgende Befehle sind zum Arbeiten mit Git hilfreich:

```shell
# Gibt den Commit-Verlauf in kurzer ASCII-Form aus
git log --oneline --parents --graph
```
```shell
# Gibt den aktuellen Stand des Verzeichnis aus
git status 
```
```shell
# Gibt den aktuellen Zweig in dem man sich gerade befindet an
git branch
# Löscht bestimmten Branch (lokal)
git branch -d <branchname>
```

# Technologien - TODO
| Frontend     |
| ------------ |
| React Native |
| React Native |
| React Native |
| React Native |
| React Native |
| React Native |

| Backend      |
| ------------ |
| React Native |
| React Native |
| React Native |
| React Native |
| React Native |
| React Native |


# Mobile Computing
Dieses Projekt wurde im Rahmen des Moduls Mobile Computing im Studiengang Mensch-Technik-Interaktion der Hochschule Ruhr West entwickelt.