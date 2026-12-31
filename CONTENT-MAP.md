# Registro dei contenuti

Serve a non ripetere spiegazioni e a non contraddirsi. Si controlla **prima** di scrivere una settimana e si aggiorna **dopo** (`python3 fonti/dispensa.py`).

Gli altri documenti: `PROGRAMMA.md` (schema fisso, cosa si studia e in che ordine), `DISPENSA.md` (tutto ciò che è già scritto), `STORICO.md` (cosa è stato fatto e cosa resta).

G = numero del giorno. Settimana S, giorno d: G = (S − 1) × 6 + d.

## Regole

1. L’ordine e gli argomenti sono quelli di `PROGRAMMA.md`. Si cambiano solo in `fonti/programma.py`, che ricontrolla la copertura.
2. Un concetto si spiega per intero una sola volta. Le volte successive si richiama ("visto il giorno N") e si scrive solo ciò che è nuovo.
3. Fanno eccezione i ripassi previsti dal programma (settimana 2, verifiche del giorno 6, settimane 29–32), che chiedono di rifare senza rispiegare.
4. La settimana 31 (G181–186) è stata scritta per prima come campione: quando ci si arriva va riscritta come applicazione di ciò che sarà stato spiegato prima.
5. Funzioni a pagamento: segnare [STUDIO-ONLY] e specificare se si parla di immagine o di audio.
6. Citazioni brevi e riassunti propri: nessun libro o manuale copiato nel repository.

## Valori da usare sempre uguali

| Valore | Cosa vale | Spiegato |
|---|---|---|
| 25 fps, 1/50 | impostazione di ripresa del corso | G1 |
| circa −12 dB | dialogo sul meter durante il montaggio | G5, G24 |
| −23 LUFS, −1 dBTP | norma EBU R 128 (televisione europea), esercizio di misura; non è il livello richiesto da YouTube | G5, G41 |
| circa 8 Mb/s | 1080p SDR a 24–30 fps per il caricamento | G6, G46 |
| 30 gradi | spostamento minimo della camera tra due inquadrature | G3, G22 |
| 85 Hz | punto di partenza del filtro passa alto sulla voce | G39 |

## Indice di ciò che è già spiegato

Generato dalle lezioni.

<!-- indice:inizio -->
| G | Titolo | Concetti spiegati | Comandi introdotti |
|---|---|---|---|
| 1 | Project, frame rate, import and bins | A project links to your files; Frame rate is fixed early; What happens to a clip with a different frame rate; Shutter speed and motion blur; Lamps can flicker; White balance; Creative Style; Recording format and card | Start a project → In the Project Manager click New Project, type a name, click Create; Organise the Media Pool → Bins work like folders for clips. Every project starts with a Master bin; Timeline frame rate → Set 25 before you import |
| 2 | Edit page: your first cut | Order creates meaning; Editing never cuts your file; In and Out points; Three ways to add a clip; Closing gaps | Mark In / Out → I / O; Insert → F9; Overwrite → F10; Ripple Delete → Shift+Backspace (Windows), Shift+Delete (Mac); Blade mode → Splits clips into sections; Snapping on or off → N |
| 3 | Trimming and pacing | Rhythm and pace; How long should a shot stay?; Cutting on action; Continuity and the 30 degree rule; Judging a cut: Murch's Rule of Six; Ripple and roll trims | Trim edit mode → T: trims ripple instead of leaving gaps; Playback keys (listed for the cut page) → J backward, K stop, L forward |
| 4 | Color: node, waveform, exposure, white balance | What a node is; Balance before style; Measure with scopes; Clipping; Offset; Contrast and pivot; Temperature and tint; Matching shots | Read brightness → Waveform scope; Read color balance → Parade scope; Move the whole picture → Offset |
| 5 | Audio: meters, volume, fades, music | Sound changes what we see; Ways of listening; Diegetic and non-diegetic; Mixing and Foley; The meters and 0 dB; Target levels; Broadcast loudness is a different thing; Fades; Sound and picture can cut at different moments | See levels → Meters in the Mixer, 0 to -50 dB; Fade → Drag the handle at a top corner of the clip; Normalize Audio Levels → Non-destructive: the file on disk is unchanged |
| 6 | Deliver the 30-second video | The Deliver page and the render queue; Container and codecs; Bitrate; Project file, archive and media | Add the render job → Add to Render Queue; Start → Start Render button at the bottom of the queue (version 17 book); Save the project as a file → Export Project, gives a .drp without media |
| 7 | Review: project and media organization | A project points at your files; The first window; What Resolve already knows about a clip; Close-up filters (diopters); Why macro focus is so thin | Start a project → In the Project Manager click New Project, type a name, click Create; Organise the Media Pool → Bins work like folders for clips. Every project starts with a Master bin; Set the frame rate → Before importing: you cannot change it afterwards |
| 8 | J-K-L and fast editing | Three keys drive playback; Mark while you watch; Then send it to the timeline; Snapping and ripple delete | Play, stop, reverse → L forward, K stop, J backward; Mark In / Out → I / O; Insert → F9; Overwrite → F10; Ripple Delete → Shift+Backspace (Windows), Shift+Delete (Mac); Snapping on or off → N |
| 9 | Second edit from your own checklist | Sound adds value to the picture; Foley: recording the missing sounds; Cut-in: going closer; Cut on the movement | Set the level of a fade → Drag the handle at a top corner of the clip; Read the level → Meters in the Mixer, 0 to -50 dB; Level guide → Sound effects between -10 and -30 dB |
| 10 | Review: color correction | Balance before style; Read the scopes, not only your eyes; Three tools and what each moves; Clipping and the 8-bit limit; Picture noise reduction is not in the free version; Match the close-ups | Read brightness → Waveform scope; Read color balance → Parade scope; Move the whole picture → Offset |
| 11 | Backups and Export Project | Where your projects really are; The library holds the work, not the video; Export Project: a .drp file; Archive: everything together; Backing up the whole library | Save one project as a file → Export Project: .drp, no media; Project with its media → Archive from the Project Manager: .dra folder; Open an archive → Restore it inside Resolve; Save a whole library → Select the library, open its details, Back Up; Bring a library back → Restore button at the top of the Project Libraries sidebar |
| 12 | 30-second video on your own, plus .drp file | What is being tested; Every room has a sound; Silence is a choice; Deliver it | Add the render job → Add to Render Queue; Start → Start Render button at the bottom of the queue; Save the project as a file → Export Project, gives a .drp without media |
| 13 | Project Manager and Project Libraries | The Project Library; Video stays outside; More than one library; Handle it only from inside Resolve | New local library → Project Libraries sidebar, Local, Add Project Library, Create, name and location, Create; Back up a library → Select it, open its details, Back Up; Restore a library → Restore button at the top of the sidebar |
| 14 | Project presets | A preset is a saved set of settings; Why it matters most for frame rate; A default for new projects; Render presets are a different thing | Open Project Settings → File, Project Settings, or Shift+9; Save a project preset → Three dots menu, Save Current Settings as Preset; Save a render preset → Deliver page, top of Render Settings, Options, Save As New Preset |
| 15 | Metadata and keywords | Metadata: information about a clip; Keywords; Many clips at once; A small, fixed vocabulary | Add information to a clip → Metadata Editor, keywords field; Camera information → File Inspector; Edit several clips → Select them together, then type once |
| 16 | Smart Bins and Power Bins | Smart Bins search for you; Keywords make them automatically; Power Bins cross projects | Group clips by a rule → Smart Bin based on metadata; Show Power Bins (18 and later) → Three dots menu at the top of the Media Pool; Show Power Bins (17 and earlier) → View, Show Power Bins |
| 17 | Cataloging 30 clips | The aim is to find, not to decorate; Markers inside a clip; Batch first, detail after; Product tests | Mark a moment → Markers on a clip or on the timeline; Tag groups → Select several clips and add metadata once |
| 18 | A reusable template project | A template is an empty project, ready; A spot is very short; Where, then what; Keep the whole job | Save the template → Export Project, .drp; Export the spot → Your render preset, then Add to Render Queue; Archive → Project Manager, Archive |
| 19 | J-cuts and L-cuts | Two kinds of split edit; Why it feels natural; Picture and sound are linked until you say so; The listener carries meaning | Selection of picture and sound → Linked selection takes both; Trim mode → T: trims ripple instead of leaving gaps |
| 20 | Ripple and Roll | Trim Edit mode; Ripple: one side, the length changes; Roll: the cut point moves, the length stays; How to choose | Enter Trim mode → T; Ripple with the mouse → Drag one side of an edit point; Roll with the mouse → Drag the edit point between two clips |
| 21 | Slip and Slide | Slip: same place, different content; Slide: same content, different place; Both need spare material | Slip with the mouse → In Trim mode, drag the upper middle of the clip; Slide with the mouse → In Trim mode, drag the name bar at the bottom of the clip |
| 22 | Cutting on action | Cut inside the movement; Change the angle enough; The aim of continuity; When rules collide | Cut a clip at the playhead → Blade mode splits clips into sections; Fine adjust → Trim mode, T |
| 23 | A two-person dialogue | Show the space, then the faces; The 180 degree rule; Record the voice first | Mark In / Out → I / O; Append in order → Append at End adds after the last clip |
| 24 | A one-minute scene | Finish the cut before the look; Balance, match, then style; One sound world; Export and keep | Read the level → Meters in the Mixer; Even out volume → Normalize Audio Levels, non-destructive; Fade → Drag the handle at a top corner of the clip; Archive → Project Manager, Archive |
| 25 | Cut page and Source Tape | A page made for speed; Two timelines at once; Source Tape: all your footage as one strip; Mark a piece and append it | Mark the start and end of a piece → I and O; Add the piece at the end → Append edit; Add it at the nearest cut → Smart Insert; Stack it above, at the playhead → Place On Top |
| 26 | B-roll | What B-roll is; It hides the stumbles; It goes on a track above; The pairing changes the meaning | Add a cutaway over the voice → Place On Top; Insert a shot between two sentences → Smart Insert |
| 27 | Syncing separate audio | Why record the sound apart; Timecode or waveform; Keep recording sound on the camera; Replace or add | Sync video clips with a separate recording → Select them, right-click, Auto Sync Audio, Based on Waveform and Append Tracks; Sync several cameras on the Cut page → Select the clips, click Sync Clips |
| 28 | Titles | Where the titles are; A title is a clip on the timeline; Readable before beautiful | Add a title → Open the Titles browser and drag a title to the timeline |
| 29 | Manual subtitles | A track for subtitles; How fast people read; Short lines, two at most; Timing and line breaks | Use a ready subtitle file → Import the .srt into the Media Pool, then add it to the timeline; Change the look of all subtitles → Select the subtitle track header, Inspector, Track panel; Change one subtitle → Move and resize it like other clips |
| 30 | Self-interview with B-roll | Decide where you look; Leave room to look into; Plan the B-roll before recording; Protect the sound | Sync the voice → Auto Sync Audio, Based on Waveform and Append Tracks; Add B-roll → Place On Top; Read the level → Meters in the Mixer |
| 31 | Waveform and histogram | Measure, do not only look; The waveform: brightness from left to right; The histogram: how many pixels at each tone; Where the limits are | Open the graphs → Scopes: Waveform, Parade, Vectorscope, Histogram |
| 32 | Parade and vectorscope | The parade: three waveforms side by side; Black and white points; The vectorscope: hue and saturation; A guide for faces | See the channels separately → Parade scope; See hue and saturation → Vectorscope |
| 33 | Primaries: Lift, Gamma, Gain, Offset | Lift: the black point; Gamma and Gain; Offset: everything together; Brightness below, color inside | Move the darkest values → Lift master wheel; Move the midtones → Gamma master wheel; Move the brightest values → Gain master wheel; Move the whole image → Offset |
| 34 | Contrast and Pivot | Contrast is a distance; The pivot is the point that stays; Choose it by the picture; One control or two | Stretch or narrow the tones → Contrast, in the Primaries palette; Choose the still point → Pivot |
| 35 | Log Wheels | A second set of wheels; Where a range ends; Balance first, then this | Change where shadows end → Low Range; Change where highlights start → High Range |
| 36 | Match 5 clips | What matching is; Start from one hero shot; Compare with the scopes; An automatic start | Automatic first balance → Auto Color, or the A button in the Primaries palette; Compare the channels → Parade scope |
| 37 | Frequencies and levels | Sound is made of frequencies; Where a voice lives; Level is another thing | Watch the level → Audio meters in the Mixer |
| 38 | Equalizer | What an equaliser is; Cut before you boost; The middle is delicate | Equalise a whole track → The equalizer of the track in the Fairlight mixer |
| 39 | High-pass filter and rumble | What a high-pass filter does; Why it helps a voice; Where it is in the equaliser; Hum is a different problem | Remove lows below a border → Band 1 of the track equalizer as high-pass |
| 40 | Noise Reduction | It subtracts a portrait of the noise; Teach it, or let it find the voice; Too much is worse than some noise | Add the plug-in to a track → Fairlight FX, Noise Reduction |
| 41 | Loudness in LUFS | Loudness is measured over time; A target that everybody shares; A limit for peaks; Reading it in Resolve | Measure the whole video → Reset the Loudness meter, click Start, play from the start |
| 42 | Voice: before and after | What you are doing has a name; A sensible order; Honest comparison | Clean → High-pass on EQ band 1, then Noise Reduction; Verify → Loudness meter: integrated and true peak |
| 43 | Proxies and cache | Proxies: light copies for editing; Render cache: compute once; Smart or User; Where they are written | Make proxies → Select the clips, right-click, Generate Proxy Media; Cache effects automatically → Playback > Render Cache > Smart; Cache chosen clips → Playback > Render Cache > User |
| 44 | Project Archive | The project file alone; The archive carries the media; Check the space first; A backup you have not restored is a hope | Export the project only → Project Manager, right-click, Export Project; Archive with media → Project Manager, right-click the project, Archive; Bring an archive back → Project Manager, right-click, Restore |
| 45 | Codecs and containers | The container is the box; The codec is how the content is packed; Most video codecs lose information; Which box to use | Choose box and codec → Deliver page, Render Settings: Format and Codec |
| 46 | Export presets | What a preset is; What a platform asks for; Master and copy | Start from a ready preset → Deliver page, choose a preset at the top of Render Settings; Keep your own → Creating a Custom Preset (Beginner's Guide, lesson 14) |
| 47 | Comparing two exports | Size against quality; Some pictures are harder; Where to look | Set the video bitrate → Deliver page, video settings, quality or bitrate limit |
| 48 | Complete one-minute video | Everything in one place; Order of finishing; Watch it as a stranger | Export → Deliver page with your preset; Archive → Project Manager, right-click, Archive |
| 49 | Shot list and script breakdown | Why plan at all; The script breakdown; The shot list; Number it the way Resolve can read it | Name scene, shot and take of a clip → Metadata Editor, Shot & Scene group |
| 50 | Continuity on set | Five kinds of continuity; Action and look; Screen direction; Why it matters |  |
| 51 | Recording good audio | Go there first; Distance is the strongest control; Room tone; Listen before you trust it |  |
| 52 | Shooting plan | Shoot out of story order; Group by setup; The call sheet |  |
| 53 | Cataloging the footage | Log it while you remember; Bins are folders that you fill; Smart Bins search for you; Many clips at once | Add a bin → Right-click in the Bin list, Add Bin; Edit metadata of several clips → Select them, edit in the Metadata Editor, Save; Make a Smart Bin → Right-click the Smart Bin area, Create Smart Bin |
| 54 | Breakdown and catalog of your story | Shoot what the list says; Catalog what you shot; Before you free the card | Archive with media → Project Manager, right-click the project, Archive |
| 55 | Multicam clips | What multicam means; Three ways to line up the angles; Check it before you cut | Make a multicam clip → Select the clips, right-click, Create Multicam Clip Using Selected Clips; See and adjust the angles → Right-click the multicam clip, Open in Timeline |
| 56 | Switching angles in the timeline | The Multicam viewer; Cut, or only switch; Afterwards it is an ordinary edit | Switch while playing → Source Viewer in Multicam mode, click an angle or press 1 to 9; Change angle of one segment → Right-click the clip, Switch Multicam Clip Angle; Turn it into a single clip → Right-click, Flatten Multicam Clip |
| 57 | Dynamic Trim | Trim while you feel the rhythm; The mode and its keys; What it does depends on what you select | Turn Dynamic Trim on or off → W, or Trim menu, Dynamic Trim Mode; Trim one frame → Hold K, tap J or L; Swap slip and slide → S; Quick trim without the mode → Command-J or Command-L |
| 58 | Take selection | What a Take Selector is; Create, fill and choose; Decide and clean up | Open a Take Selector → Right-click the clip in the Timeline, Take Selector; Add a take → Drag it from the Media Pool into the Take Selector; Keep only the chosen take → Right-click the clip, Finalize Take |
| 59 | Two cameras together | Place them so that the cut works; Give both the same clock; The two pictures will not look alike |  |
| 60 | First assembly | What a first assembly is; Let the catalog do the searching |  |
| 181 | Narrative editing | The engine of a story; Three acts; What happens and what it is about; Leaving things out | Keep a previous version → Duplicate your timeline before big changes; First pass → The first timeline is called the rough cut |
| 182 | Pacing | Pace serves the story; Rhythm is perceived; Time to read; Montage as feeling | Trim edit mode → T: trims ripple the timeline; Keep the slower version → Duplicate the timeline before speeding up |
| 183 | Versions of the short | Versions protect your freedom; Stages of an edit; Markers as notes; Your files stay whole | New version → Duplicate the timeline; Note on a frame → Marker; Backup of the decisions → Export Project (.drp), no media |
| 184 | Two versions of a scene | Meaning comes from the pair; Surprise or suspense; Who knows what; Two lines at once | Add a shot inside the scene → Insert (F9) makes room for it; Replace a shot keeping the timing → Overwrite (F10) |
| 185 | Fine cut | What a cut should serve; Invisible editing; Split edits; Slip: same place, different moment | Trim edit mode → T; Edit sound and picture separately → Linked Selection off |
| 186 | Picture lock of the short | What picture lock means; Why it matters; Judge as a viewer; Secure the locked version | Mark the final version → Duplicate the timeline and name it LOCK; Project file → Export Project; Project with media → Project archive (.dra) |
<!-- indice:fine -->
