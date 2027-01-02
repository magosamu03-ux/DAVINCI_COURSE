# Storico del corso

Cosa è stato fatto, le decisioni prese e cosa resta. Si aggiorna a ogni blocco di lavoro.

## Fatto

| Data | Lavoro |
|---|---|
| 24/12 | Repository, web app del mese 1 |
| 25/12 | Lezioni complete settimane 1–4, citazioni ricontrollate sulle fonti, app installabile e offline |
| 25/12 | PDF del mese 1 (4 quaderni, scheda di riferimento, starter kit della settimana 1): salvati sul telefono, non nel repository |
| 26/12 | Interfaccia in italiano con termini tecnici inglesi: mese 1 |
| 29/12 | Mese 2 (settimane 5–8) in inglese |
| 30/12 | Mese 2 in italiano; settimane 9 e 10 in inglese |
| 31/12 | Programma fisso di 32 settimane (192 giorni) costruito sui libri ufficiali Blackmagic e su tutti i capitoli del Reference Manual 18; controllo di copertura automatico: nessuna voce mancante |
| 31/12 | Campione spostato dalla settimana 20 alla 31; dispensa, indice dei concetti e storico |
| 31/12 | Settimane 11, 12 e 13 in inglese: il mese 3 (giorni 49–78) è completo |
| 01/01 | Mese 3 in italiano. Corretti i riepiloghi settimanali dalla 11 alla 32, che mostravano quello della settimana precedente. Pagina claude.ai aggiornata |
| 02/01 | Controllo di coerenza dei mesi 1 e 2: le frasi “non ancora insegnato” ora rimandano al giorno giusto o sono state verificate sul manuale (J e L ripetuti, Linked Selection, linea della pelle, EQ di clip, preset e bitrate di esportazione, traccia sottotitoli). Cinque citazioni accorciate ora finiscono con “…”. Corretta l’etichetta del capitolo della Cut page. Settimana 31 riscritta come applicazione. Copertura del programma: 512 voci, nessuna mancante |

## Decisioni

- Solo DaVinci Resolve **gratuito**; riprese con Sony a6100 (8 bit, Rec.709, niente Log), Creative Style Standard con valori abbassati.
- Telefono come seconda camera o registratore, telo nero (niente green screen), microfono economico, a volte una seconda persona.
- Lezioni in inglese con parole chiave italiane; poi versione italiana con termini tecnici inglesi.
- Si scrive un mese alla volta: prima inglese (due settimane per volta, salvate), poi italiano.
- PDF di un mese: solo quando li chiedi.
- Fusion solo come strumento di utilità: niente particelle né 3D.
- Fuori programma con il motivo scritto: hardware che non hai, cloud e collaborazione, stereo 3D, Dolby Atmos, programmazione. Elenco in `PROGRAMMA.md`.

## Il passaggio da 26 a 32 settimane

Il vecchio piano lasciava fuori parti dell’app: tutti i tipi di montaggio sulla timeline, i generi di montaggio, gestione dei media e consegna, una parte di Fairlight e di Fusion, le chiavi (keying). Le settimane 1–10 non cambiano. Dalla 11 in poi vale `PROGRAMMA.md`.

## Da fare

1. Controllo di tutto il corso e dei PDF (richiesto il 31/12): **fatto il 02/01**. PDF del mese 1 rigenerati (cambiati: settimane 2, 3, 4 e scheda di riferimento).
2. PDF dei mesi 2 e 3: solo quando li chiedi.
3. Mesi 4–8: quando li chiedi.

## Da verificare nel controllo finale

| Dove | Cosa |
|---|---|
| Cut page | Il manuale dice che alcuni pulsanti hanno scorciatoie ma nei passi letti ne nomina solo una (F10, Overwrite). L’elenco completo resta non verificato. |
| Editor’s Guide | L’indice non è scaricabile: per il montaggio valgono i suoi argomenti dichiarati e i capitoli R33–R54. Riprovato il 02/01: il sito dei documenti non risponde; gli argomenti E1–E8 corrispondono alla descrizione ufficiale del libro. |

## Come si ricostruisce il materiale di lavoro

- `python3 fonti/programma.py` controlla la copertura e riscrive `PROGRAMMA.md` e i titoli in `js/plan.js`.
- `python3 fonti/dispensa.py` riscrive `DISPENSA.md` e l’indice in `CONTENT-MAP.md`.
- `python3 fonti/estratti.py CARTELLA_TESTI` prepara, solo in locale, i capitoli del manuale divisi per giorno (istruzioni nel file).
