# Registro dei contenuti

Serve a non ripetere spiegazioni e a non contraddirsi. Si controlla **prima** di scrivere una settimana e si aggiorna **dopo**.
G = numero del giorno. Settimana S, giorno d: G = (S − 1) × 6 + d.

## Regole

1. Un concetto si spiega per intero una sola volta. Le volte successive si richiama ("visto il giorno N") e si scrive solo ciò che è nuovo.
2. Fanno eccezione i ripassi previsti dal piano (settimana 2, verifiche del giorno 6, settimana 26), che chiedono di rifare senza rispiegare.
3. La settimana 20 (G115–120) è stata scritta per prima come campione: quando ci si arriva va riscritta come applicazione di ciò che sarà stato spiegato prima.
4. Funzioni a pagamento: segnare [STUDIO-ONLY] e specificare se si parla di immagine o di audio.

## Valori da usare sempre uguali

| Valore | Cosa vale | Spiegato |
|---|---|---|
| 25 fps, 1/50 | impostazione di ripresa del corso | G1 |
| circa −12 dB | dialogo sul meter durante il montaggio | G5, G24 |
| −23 LUFS, −1 dBTP | norma EBU R 128 (televisione europea), esercizio di misura; non è il livello richiesto da YouTube | G5, G41 |
| circa 8 Mb/s | 1080p SDR a 24–30 fps per il caricamento | G6, G46 |
| 30 gradi | spostamento minimo della camera tra due inquadrature | G3, G22 |
| 85 Hz | punto di partenza del filtro passa alto sulla voce | G39 |

## Dove è spiegato ogni concetto

| Concetto | Prima volta | Ritorni, e cosa aggiungono |
|---|---|---|
| Progetto e file originali | G1 | G7 (cosa legge Resolve dal clip), G14 (dove vive il progetto) |
| Frame rate | G1 | G14 (preset) |
| Creative Style, WB, otturatore | G1 | — |
| Montaggio di base (In/Out, inserimento, ripple delete) | G2 | G8 (ripasso J K L) |
| Ritmo, durata delle inquadrature, regola dei sei di Murch | G3 | G117 |
| Taglio sul movimento | G3 | G9 (ripasso), G22 (pratica) |
| Regola dei 30 gradi | G3 | G22, G26 (richiamo per il B-roll), S10 g5 (solo richiamo, con due camere) |
| Regola dei 180 gradi e linea d'azione | G23 | S9 g2 (continuità completa) |
| Ripple e Roll | G3 (introduzione) | G20 (spiegazione completa) |
| Slip e Slide | G21 | — |
| Tagli J e L | G5 (cenno) | G19 (spiegazione completa) |
| Nodi, waveform, clipping, bilanciare prima dello stile | G4 | G10 (ripasso con le close-up), S6 (scope e strumenti nel dettaglio) |
| Contrasto e pivot, Offset | G4 | G33–34 (nel dettaglio) |
| Parade, vectorscope, Lift/Gamma/Gain, Log Wheels, matching | G31–36 | S13 (matching con gray card, Linear, Shot Match) |
| Livelli, dB, LUFS | G5 | G37, G41 (misura completa) |
| EQ, passa alto, riduzione del rumore audio, catena voce | G38–42 | S16 (dinamiche e spazio), S24 (mix completo) |
| Room tone | G12 | G30, S9 g3 (registrazione in location) |
| Distanza del microfono | S9 g3 | S16 (voce a distanza variabile) |
| Contenitore, codec, bitrate | G6 | G45–47 (nel dettaglio) |
| .drp, .dra, librerie, backup | G6, G11 | G13 (librerie), G18, G44 (come verificare il backup), S19 (3-2-1) |
| Preset di progetto e di render | G14 | G46 |
| Metadata, keyword, Smart Bin, Power Bin, marker | G15–17 | S9 g5 (applicazione a scene, shot e take) |
| Cut page, Source Tape, B-roll, titoli, sottotitoli | G25–29 | S17 (sottotitoli finali: esportazione) |
| Sincronizzazione con forma d'onda e timecode | G27 | S10 g1 (multicam) |
| Proxy e render cache | G43 | — |
| Shot list, breakdown, call sheet, continuità | S9 | S18 (piano del corto: si applica, non si rispiega) |
| Versioni della timeline, picture lock | S11 (da scrivere) | S20 (si applica al corto) |

## Mese 3: cosa si aggiunge ogni giorno

| Settimana | g1 | g2 | g3 | g4 | g5 | g6 |
|---|---|---|---|---|---|---|
| 10 (G55–60) | creare un multicam clip | cambiare angolo | Dynamic Trim con J K L (Ripple, Roll, Slip, Slide già noti) | Take Selector | due camere: aspetto e frame rate (30 gradi e sync solo richiamati) | primo montaggio |
| 11 (G61–66) | velocità e retime | keyframe | compound e nested timeline | adjustment clip | versioni della timeline (prima spiegazione) | picture lock (prima spiegazione) |
| 12 (G67–72) | gamut e gamma | Color Space Transform | gestione colore, ACES | nodi seriali e gruppi (il nodo è già noto) | costruzione del node tree | Gallery |
| 13 (G73–78) | WB in Linear | gray card (parade già nota) | HDR palette | Stills e Wipe | Shot Match e Lightbox | coerenza tra clip |

## Settimane successive: attenzione a

| Settimana | Non rispiegare | Nuovo |
|---|---|---|
| 14 | nodi, scope | qualifier, window, tracker, parallel e layer |
| 15 | contrasto, Log Wheels | curve, saturazione, teoria del colore, look |
| 16 | EQ, livelli, LUFS | compressore, gate, limiter, riverbero, bus |
| 17 | codec, bitrate, preset | sottotitoli in esportazione, data level, controllo qualità |
| 18 | shot list, breakdown, call sheet | pre-produzione del corto, green screen |
| 19 | backup, metadata | prove di esposizione, 3-2-1 |
| 20 | ritmo, versioni, picture lock | montaggio narrativo del corto |
| 21 | tracker (S14) | stabilizzazione, Fusion Paint, clonazione |
| 22 | qualifier (S14) | keyer, alpha |
| 23 | bilanciamento e look | LUT, Resolve FX gratuiti, RAW fotografico |
| 24 | catena voce, dinamiche | ADR, effetti, sidechain, automazione |
| 25 | export, LUFS | versioni verticali, XML, EDL |
| 26 | tutto | solo verifica e archivio |
