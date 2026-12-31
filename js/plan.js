const GIRI=[[1,2,'Round 1 · 30-second video','--g1'],[3,8,'Round 2 · One-minute video','--g2'],[9,25,'Round 3 · Two-minute story','--g3'],[26,32,'Round 4 · Compositing and complete short film','--g4']];
const W=[
'Project, frame rate, import and bins|Edit page: your first cut|Trimming and pacing|Color: node, waveform, exposure, white balance|Audio: meters, volume, fades, music|Deliver the 30-second video',
'Review: project and media organization|J-K-L and fast editing|Second edit from your own checklist|Review: color correction|Backups and Export Project|30-second video on your own, plus .drp file',
'Project Manager and Project Libraries|Project presets|Metadata and keywords|Smart Bins and Power Bins|Cataloging 30 clips|A reusable template project',
'J-cuts and L-cuts|Ripple and Roll|Slip and Slide|Cutting on action|A two-person dialogue|A one-minute scene',
'Cut page and Source Tape|B-roll|Syncing separate audio|Titles|Manual subtitles|Self-interview with B-roll',
'Waveform and histogram|Parade and vectorscope|Primaries: Lift, Gamma, Gain, Offset|Contrast and Pivot|Log Wheels|Match 5 clips',
'Frequencies and levels|Equalizer|High-pass filter and rumble|Noise Reduction|Loudness in LUFS|Voice: before and after',
'Proxies and cache|Project Archive|Codecs and containers|Export presets|Comparing two exports|Complete one-minute video',
'Shot list and script breakdown|Continuity on set|Recording good audio|Shooting plan|Cataloging the footage|Breakdown and catalog of your story',
'Multicam clips|Switching angles in the timeline|Dynamic Trim|Take selection|Two cameras together|First assembly',
'Insert, overwrite, append and place on top|Replace, fit to fill, three and four point editing|Track controls: targeting, locks, linked selection, snapping|Markers, match frame and the Edit Index|Relinking, clip attributes and scene detection|Re-edit one scene using every edit type',
'Transitions|Transform, crop and reframing|Opacity, composite modes and split screen|Retime and speed|Keyframes on the Edit page|Filters, effects and adjustment clips',
'Compound clips and nested timelines|Timeline versions|Titles, generators and stills|The Cut page in depth and Quick Export|Interface, preferences and keyboard shortcuts|Picture lock of the story',
'Interviews: selects and paper edit|Documentary: building with B-roll|Dramatic scene: coverage and reactions|Music video: beat markers and sync|Audio while editing: crossfades, levels, voiceover|A short piece in the genre you choose',
'Gamut and gamma|Color Space Transform|DaVinci YRGB Color Managed|ACES|Data levels, color tags and data burn-in|One clip, three pipelines',
'Automatic color, RGB mixer and channels|Curves for primary correction|Node types, labels and order of operations|Serial, parallel and layer nodes|Keys, outside nodes and external mattes|Node tree from scratch',
'Qualifier|Power Windows and light shaping|Window tracking|Combining qualifiers and windows|Skin tones and skies|Separate skin and background',
'Custom and hue curves|Color Warper and saturation|Sharpen, blur and Resolve FX|Color theory and the HDR palette|LUTs|Two looks, with a reasoned choice',
'White balance in Linear with a gray card|Shot Match, Lightbox, flags and filters|Stills, wipe and Gallery|Versions, copy and append grades, ColorTrace|Import and export grades|Consistent correction across all clips',
'Groups and the timeline level|Keyframes on the Color page|Sizing and stabilization|Noise reduction, render cache and performance|Camera Raw and the Photo page|Final grade of the story',
'Fairlight interface, tracks and formats|Importing, sound library and trimming|Clip and track levels|Audio layers, crossfades and multichannel clips|Dialogue editing: checkerboard and normalization|The dialogue of your story',
'Plosives, clicks and room tone|Repair with Fairlight FX|Compressor|Gate, expander, limiter and de-esser|EQ carving and track presets|Clean and even dialogue',
'Recording voiceover|ADR|Effects and ambiences, synced to picture|Foley and creating sound effects|Reverb, delay, chorus and time stretch|Complete sound design',
'Monitoring levels, meters and signal flow|Balance, track linking, groups and panning|Buses and sends|Automation and ducking|Loudness, bounce and stems|Final mix of the story',
'Deliver page and render settings|Final subtitles|Individual clips and delivering the mix|Quality control, client review and cinema formats|Media management: consolidate, copy, archive|Complete two-minute story',
'The Fusion page and node flow|Merging, effects and image channels|Masks and rotoscoping|Keyframes, splines and motion paths|Color in Fusion and returning to the timeline|A first composite of your own',
'Titles with Text+|Tracking in Fusion|Planar tracking: signs and screens|Paint and cloning, static camera|Cloning with a moving camera|Stabilization and clean shots',
'Luma key with a black backdrop|Delta Keyer and the clean plate|3D Keyer and Qualifier for keying|Alpha, mattes and the Color page|Background, sky and color match|Subject on a new background',
'Script and story of the short|Shot list, breakdown and schedule|Lighting the scene and the black backdrop|Exposure and sound tests|Rehearsal with camera and phone|Locked pre-production',
'Shooting: picture|Shooting: sound and pickups|3-2-1 backup|Ingest, sync and metadata|Selects|Footage cataloged',
'Narrative editing|Pacing|Versions of the short|Two versions of a scene|Fine cut|Picture lock of the short',
'Conform an XML timeline with an offline reference|Grade of the short|Sound and final loudness|Delivery: 16:9, vertical, XML, EDL, stems|Archive and restore|Final delivery and open exam'
].map(s=>s.split('|'));
// weeks 2-26: goal | tools | practice
const P=[null,
['Repeat the whole chain without step-by-step help','Project Manager, Edit, Color, Fairlight meters, Deliver, Export Project','A second 30-second video on a different subject'],
['Find any file and start any project the same way','Project Libraries, presets, Clip Metadata, keywords, Smart Bins, Power Bins','Catalog 30 clips and save a template project'],
['Make cuts that serve the story and the sound','Trim Edit Mode, Ripple, Roll, Slip, Slide, linked selection','Film and edit a two-person conversation'],
['Work fast and cover cuts with B-roll','Cut page, Source Tape, Auto Sync Audio, Text titles, subtitle track','Interview yourself and add B-roll'],
['Judge an image with scopes, not only with your eyes','Waveform, Parade, Vectorscope, Histogram, Primaries, Log Wheels','Shoot 5 clips in different light and match them'],
['Make a voice clear and consistent','Clip EQ, high-pass filter, Fairlight FX Noise Reduction, Loudness meter','Record next to a fan and clean the voice'],
['Manage heavy footage and archive safely','Proxy Media, render cache, Project Archive (.dra), Deliver presets','Export at two bitrates and compare at 100%'],
['Plan before you shoot','Shot list, breakdown sheet, metadata, bins','Plan and shoot a two-minute story'],
['Edit a scene covered by two cameras','Multicam clips, multiview, Dynamic Trim','Film the same action with camera and phone'],
['Control time and organize complex timelines','Retime Controls, keyframes, Compound Clips, Nested Timelines, Adjustment Clip','Make two rhythm versions, then lock the picture'],
['Put a clip on a timeline in every way Resolve offers','Edit types, three and four point editing, track controls, markers, relinking','Re-edit one scene using every edit type'],
['Change how a picture looks and moves on the Edit page','Transitions, Inspector, compositing, speed, keyframes, effects','A sequence that uses each effect once, for a reason'],
['Organize and finish the cut','Compound clips, timeline versions, titles, Cut page, preferences, keyboard','Picture lock of the two-minute story'],
['Cut different kinds of film','Paper edit, coverage, beat markers, crossfades','One short piece in a genre of your choice'],
['Control how color is read, transformed and written','Color Space Transform, color management, ACES, data levels','The same clip through three pipelines'],
['Correct an image and order the corrections','Automatic tools, curves, serial, parallel and layer nodes, keys','Your node tree, built from scratch'],
['Correct one part of the picture','Qualifier, Power Windows, tracker','Separate skin and background'],
['Shape a look and explain it','Hue curves, Color Warper, Resolve FX, HDR palette, LUTs','Two looks with a reasoned choice'],
['Make different shots look like one scene and manage grades','Gray card, Shot Match, Gallery, versions, ColorTrace','A consistent scene across all clips'],
['Finish the color','Groups, color keyframes, sizing, stabilization, noise, cache, raw','Final grade of the story'],
['Edit sound on the Fairlight page','Tracks, sound library, layers, checkerboard editing','Edit the dialogue of your story'],
['Repair the voice and control its dynamics','Edit selection tool, Fairlight FX, compressor, gate, limiter, de-esser','A clean and even dialogue'],
['Build the sound world of a scene','Recording, ADR, effects, Foley, time based effects','Complete sound design'],
['Mix the soundtrack','Meters, panning, buses, automation, stems','Final mix of the story'],
['Deliver correctly and keep the project safe','Deliver page, render queue, subtitles, media management','Complete two-minute story, delivered'],
['Understand compositing with nodes','Fusion page, Merge, masks, keyframes, splines','A first composite of your own'],
['Titles, tracking, paint and cloning','Text+, Tracker, Planar Tracker, Paint, stabilizer','Clean shots and a double of yourself'],
['Place a subject in a new background','Luma key, Delta Keyer, 3D Keyer, mattes','Scenes shot on the black backdrop'],
['Plan the short film completely','Script, shot list, breakdown, schedule, tests','Locked pre-production'],
['Shoot the short and secure the material','Camera, phone as recorder, backup, ingest','Footage shot, backed up and cataloged'],
['Edit the short film','Narrative editing, pacing, versions, picture lock','Picture lock of the short'],
['Finish, deliver and archive','Conform, grade, mix, delivery, archive','Final short, archived project and open exam']
];
const t=(h,r)=>'<div class="tbl"><table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+r.map(a=>'<tr>'+a.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>';
const ol=a=>'<ol><li>'+a.join('</li><li>')+'</li></ol>';
const ul=a=>'<ul><li>'+a.join('</li><li>')+'</li></ul>';
const flow=a=>'<div class="flow">'+a.map(x=>'<span>'+x+'</span>').join('→')+'</div>';
const lesson=(problem,theory,tools,errors,ex,done,recap)=>'<p class="mute">About 2 hours: 40 min theory · 20 min tools · 50 min practice · 10 min recap</p><h3>1. The problem</h3><p>'+problem+'</p><h3>2. The theory</h3>'+theory+'<h3>3. The tools, step by step</h3>'+tools+'<h3>4. Common mistakes</h3>'+ul(errors)+'<h3>5. Practice</h3>'+ex+'<p><b>Done when:</b> '+done+'</p><h3>6. Recap</h3><div class="note">'+recap+'</div>';

const L={};

// Week 1, rebuilt from sources read on 22-23 Dec 2026.
// A source line starting with "~" is a summary of the page; otherwise it is a quoted passage.
