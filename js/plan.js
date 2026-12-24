const GIRI=[[1,2,'Round 1 · 30-second video','--g1'],[3,8,'Round 2 · One-minute video','--g2'],[9,17,'Round 3 · Two-minute story','--g3'],[18,26,'Round 4 · Complete short film','--g4']];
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
'Retime and speed|Keyframes|Compound and Nested Timelines|Adjustment Clips|Timeline versions|Picture lock',
'Gamut and gamma|Color Space Transform|Color Management|Nodes and groups|Node tree from scratch|Save your node tree in the Gallery',
'White balance in Linear|Parade and gray card|HDR palette|Stills and Wipe|Shot Match and Lightbox|Consistent correction across all clips',
'Qualifier|Power Windows|Window tracking|Parallel nodes|Layer nodes|Separate skin and background',
'Custom and Hue curves|Lum vs Sat and Sat vs Sat|Color Warper|Saturation|Color theory|Two looks, with a reasoned choice',
'Compressor|Gate and Expander|Limiter and De-Esser|Reverb and Delay|Buses and mixing|Dialogue mix',
'Final subtitles|Data levels and color tags|Render Queue|Quality control|16:9 export|Complete two-minute story',
'Pre-production|Production schedule|Lighting a green screen|Testing the backdrop|Script and shot list|Locked script and shot list',
'Exposure tests|Shooting|3-2-1 backup|Selects|Cataloging the short|Footage shot and cataloged',
'Narrative editing|Pacing|Timeline versions|Two versions of a scene|Fine cut|Picture lock of the short',
'Stabilizer|Planar Tracker|Paint in Fusion|Cloning, static camera|Cloning, moving camera|Clean shots',
'Delta Keyer|3D Keyer|Qualifier for green screen|Alpha Output|Subject on a new background|Green screen scenes',
'LUTs|Free Resolve FX|Blur and Sharpen|Camera Raw|Photo page: develop 5 RAW files|Final color of the short',
'ADR|Sound effects|Ambiences|Sidechain and ducking|Automation|Complete sound design',
'Final loudness|Vertical export|XML and EDL|Separate audio export|Three test versions|Test delivery',
'Archiving the project|Restoring the archive|Editing review|Color review|Audio and inventory review|Final short and archived project'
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
['Understand color management and build your own node tree','Project Settings > Color Management, Color Space Transform, groups, Gallery','Rebuild the tree from memory and save a still'],
['Match every shot in a scene','Linear gamma node, Parade, HDR wheels, Stills, Wipe, Shot Match, Lightbox','Shoot a gray card under two lights'],
['Correct only part of the image','Qualifier, Matte Finesse, Power Windows, Tracker, Parallel and Layer Mixer','Change the color of a shirt without touching skin'],
['Design a look on purpose','Curves, Color Warper, Sat, Color Boost','Two opposite looks on the same scene'],
['Balance a mix with dynamics and space','Dynamics, De-Esser, Reverb, Delay, buses','Make a voice recorded at changing distance sound steady'],
['Deliver a file that looks and sounds as intended','Subtitle export, Data Levels, color tags, Render Queue','Export, upload privately and compare'],
['Prepare a short film and its green screen','Script, shot list, schedule, lighting','Light a low-cost green cloth evenly'],
['Shoot and secure all the material','Zebra, manual exposure, 3-2-1 backup, bins and metadata','Shoot the short over several sessions'],
['Turn footage into a story','Edit page, timeline versions, markers','Two versions of one key scene'],
['Fix shaky or dirty shots with free tools','Stabilizer, Planar Tracker, Fusion Paint','Remove a piece of tape from a wall'],
['Key and composite a subject','Delta Keyer, 3D Keyer, Qualifier, Alpha Output','Place yourself on a background you filmed'],
['Finish color and learn the remaining image tools','LUTs, free Resolve FX, Blur, Sharpen, Camera Raw, Photo page','Develop 5 RAW photos and finish the color'],
['Build the whole soundtrack','ADR, sound library, sidechain, automation','Record 10 sound effects with household objects'],
['Produce every delivery version','Loudness meter, vertical timeline, XML, EDL, audio-only export','Deliver three versions of the short'],
['Archive everything and check what you know','Project Archive, restore, tool inventory','Restore the archive on a clean project library']
];
const t=(h,r)=>'<div class="tbl"><table><tr>'+h.map(x=>'<th>'+x+'</th>').join('')+'</tr>'+r.map(a=>'<tr>'+a.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</table></div>';
const ol=a=>'<ol><li>'+a.join('</li><li>')+'</li></ol>';
const ul=a=>'<ul><li>'+a.join('</li><li>')+'</li></ul>';
const flow=a=>'<div class="flow">'+a.map(x=>'<span>'+x+'</span>').join('→')+'</div>';
const lesson=(problem,theory,tools,errors,ex,done,recap)=>'<p class="mute">About 2 hours: 40 min theory · 20 min tools · 50 min practice · 10 min recap</p><h3>1. The problem</h3><p>'+problem+'</p><h3>2. The theory</h3>'+theory+'<h3>3. The tools, step by step</h3>'+tools+'<h3>4. Common mistakes</h3>'+ul(errors)+'<h3>5. Practice</h3>'+ex+'<p><b>Done when:</b> '+done+'</p><h3>6. Recap</h3><div class="note">'+recap+'</div>';

const L={};

// Week 1, rebuilt from sources read on 22-23 Dec 2026.
// A source line starting with "~" is a summary of the page; otherwise it is a quoted passage.
