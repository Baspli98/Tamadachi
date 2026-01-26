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

## Architektur der App
app<br>
|   &emsp;+not-found.tsx &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; matches route any 404 route <br>
|   &emsp;index.tsx &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;matches route '/'<br>
|   &emsp;_layout.tsx &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; Root layout<br>
|<br>
+---(init)<br>
|&emsp;&emsp;&emsp;login.tsx &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;matches route '/login'<br>
|&emsp;&emsp;&emsp;welcome.tsx &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; matches route '/welcome'<br>
|&emsp;&emsp;&emsp;_layout.tsx&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; init layout<br>
|<br>
+---(settings)<br>
|&emsp;&emsp;&emsp;background.tsx &emsp;&emsp;&emsp;&emsp;&emsp;&emsp; matches route '/background'<br>
|&emsp;&emsp;&emsp;impressum.tsx&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;matches route '/impressum'<br>
|&emsp;&emsp;&emsp;profile.tsx&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;matches route '/profile'<br>
|&emsp;&emsp;&emsp;sensor.tsx&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;matches route '/sensor'<br>
|&emsp;&emsp;&emsp;_layout.tsx&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;settings layout<br>
|<br>
+---(tabs)<br>
|&emsp;&emsp;&emsp;generalSettings.tsx&emsp;&emsp;&emsp;&emsp;&emsp;matches route '/generalSettings'<br>
|&emsp;&emsp;&emsp;home.tsx&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; matches route '/home'<br>
|&emsp;&emsp;&emsp;_layout.tsx&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;Tab layout<br>
|<br>
\---[userName]<br>
 &emsp;&emsp;&emsp;avatar.tsx&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;matches route '/[any-username]/avatar'<br>
 &emsp;&emsp;&emsp;codeGenerator.tsx&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;matches route '/[any-username]/codeGenerator'<br>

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
5. Firebase Einrichten (Optional, da FirebaseConfig.ts im git ist):
   1. [Firebase](https://firebase.google.com/) aufrufen und registrieren mit Google Account über Schaltfläche "Go to console".
   2. "Create a new Firebase project" anklicken und die folgenden Empfehlungen ablehnen.
   3. Add app anklicken und web als Plattform wählen.
   4. Web App einen namen geben und firebase Hosting deaktiviert lassen.
   5. Kopiere den Code für die FirebaseConfig.ts, die noch im Projekt-Verzeichnis auf oberster Ebene angelegt werden muss (über app).
   6. Zurück zur Console und wähle unter Build Authentication -> Get started, e-mail/password -> enable und dann speichern.
   7. Zurück zur Build Sektion Firestore Database -> Create database -> standard -> Server auswählen (unser befindet sich in eur3) -> Start in production mode und klicke Create.
   8. Unter Rules -> folgenden Code kopieren und einfügen:
        ```shell
        rules_version = '2';
        service cloud.firestore {
            match /databases/{database}/documents {

                match /users/{userId} {
                    allow read, write: if request.auth.uid == userId;
                    }

                match /usernames/{username} {
                    allow create: if request.auth != null;
                    allow read: if true;
                    allow update, delete: if false; // niemand darf es ändern
                    }

                match /codes/{code} {
                    allow create: if request.auth != null;
                    allow read: if true;
                    allow update, delete: if false;
                }
            }
        }
        ```
6. Starte die Anwendung und installiere die restlichen dependencies mit npx
   ```shell
   # Startet die Anwendung und installiert automatisch dependencies
   npx expo start
   ```
7. Scanne den QR Code der ausgegeben wird mit der [Expo Go App](https://www.expo.dev/go)
   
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

# Technologien
| Frontend     |
| ------------ |
| Expo         |
| React Native |
| CSS          |

| Backend             |
| ------------------- |
| Typescript JSX      |
| Firebase            |
| Firestore           |
| Fire Authentication |



# Mobile Computing
Dieses Projekt wurde im Rahmen des Moduls Mobile Computing im Studiengang Mensch-Technik-Interaktion der Hochschule Ruhr West entwickelt.