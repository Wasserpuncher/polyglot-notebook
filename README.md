# Polyglot Notebook

Ein revolutionäres, interaktives Notebook, das es Ihnen ermöglicht, Code in mehreren Programmiersprachen innerhalb einer einzigen Zelle nahtlos auszuführen und Daten zwischen ihnen auszutauschen.

![Screenshot der Anwendung](https://i.imgur.com/your-screenshot-url.png) 
*(Hinweis: Sie sollten einen Screenshot der laufenden Anwendung machen und diesen Link ersetzen)*

## ✨ Features

*   **Multi-Language-Zellen:** Kombinieren Sie Python und JavaScript in einer einzigen Code-Zelle.
*   **Nahtloser Datenaustausch:** Übergeben Sie Daten von Ihrem Python-Skript direkt an Ihr JavaScript – ideal für dynamische Visualisierungen.
*   **Einfache Architektur:** Ein leichtgewichtiges FastAPI-Backend und ein Frontend ohne externe Frameworks.
*   **Vorbereitet für GitHub:** Inklusive `.gitignore` und dieser `README`, um direkt loszulegen.

## 🚀 Erste Schritte

Folgen Sie dieser Anleitung, um das Polyglot Notebook auf Ihrem lokalen System einzurichten und auszuführen.

### Voraussetzungen

*   Python 3.7+
*   Ein Terminal oder eine Kommandozeile

### Installations- und Startanleitung

1.  **Repository klonen (oder herunterladen):**
    Wenn Sie dieses Projekt auf GitHub hochgeladen haben, klonen Sie es. Ansonsten verwenden Sie die heruntergeladenen Dateien.

2.  **Backend einrichten und starten:**
    Öffnen Sie ein Terminal und navigieren Sie in den `backend`-Ordner:
    ```bash
    cd pfad/zum/projekt/backend
    ```

    Erstellen Sie eine virtuelle Umgebung:
    ```bash
    python -m venv .venv
    ```

    Aktivieren Sie die virtuelle Umgebung:
    *   **Windows:** `.\.venv\Scripts\activate`
    *   **macOS / Linux:** `source .venv/bin/activate`

    Installieren Sie die Abhängigkeiten:
    ```bash
    pip install -r requirements.txt
    ```

    Starten Sie den Backend-Server:
    ```bash
    uvicorn main:app --host 127.0.0.1 --port 8000
    ```
    Der Server läuft nun und wartet auf Anfragen. Lassen Sie dieses Terminalfenster geöffnet.

3.  **Frontend öffnen:**
    Öffnen Sie ein **neues** Terminal oder Ihren Datei-Explorer. Navigieren Sie zum `frontend`-Ordner und öffnen Sie die `index.html`-Datei einfach in Ihrem bevorzugten Webbrowser (z.B. durch Doppelklick).

    > Die Anwendung ist nun einsatzbereit! Sie können den Beispielcode ausführen, ändern und mit der Magie zwischen Python und JavaScript experimentieren.

## 📝 Wie es funktioniert

Der Code, den Sie in das Textfeld eingeben, wird an das FastAPI-Backend gesendet.

1.  **Trennzeichen:** Der Code wird anhand der Marker `### PYTHON` und `### JAVASCRIPT` aufgeteilt.
2.  **Python-Ausführung:** Der Python-Teil wird sicher in einem eigenen Prozess auf dem Server ausgeführt.
3.  **Datenübergabe:** Die letzte Zeile der Standardausgabe (stdout) des Python-Skripts wird als JSON-Objekt interpretiert.
4.  **JavaScript-Ausführung:** Der JavaScript-Code und die aus Python extrahierten JSON-Daten werden an das Frontend zurückgesendet. Das Frontend führt dann den JavaScript-Code aus und stellt die Daten unter der Variable `input` zur Verfügung.

## 📦 Für GitHub vorbereiten

Dieses Projekt ist bereits für GitHub vorbereitet.

1.  **Git initialisieren (falls noch nicht geschehen):**
    ```bash
    git init
    git add .
    git commit -m "Initial commit: Polyglot Notebook Prototyp"
    ```

2.  **Remote-Repository hinzufügen und hochladen:**
    ```bash
    git remote add origin https://github.com/IHR-BENUTZERNAME/IHR-REPO-NAME.git
    git branch -M main
    git push -u origin main
    ```
    Ersetzen Sie `IHR-BENUTZERNAME` und `IHR-REPO-NAME` entsprechend.

Viel Erfolg!
