// Week 5 (days 25-30): Cut page, B-roll, synced sound, titles, subtitles, self-interview.
{const M=(ch,file)=>['Blackmagic Design, DaVinci Resolve 18 Reference Manual, '+ch+' (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/'+file+'.pdf','Manufacturer, v18'];
Object.assign(SR,{rm52:M('chapter 52, Subtitles and Closed Captioning','DR18-RM06-EditingEffectsAndTransitions')});}
Object.assign(SR,{
rm4:['Blackmagic Design, DaVinci Resolve 18 Reference Manual, part 4, The Cut Page, chapters 26 to 32 (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/DR18-RM04-TheCutPage.pdf','Manufacturer, v18'],
syn:['Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Syncing audio to video by matching waveforms (mirrored copy)','https://www.steakunderwater.com/VFXPedia/__man/Resolve18-6/DaVinciResolve18_Manual_files/part558.htm','Manufacturer, v18.6'],
sub1:['Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Subtitles and closed captioning (mirrored copy)','https://www.steakunderwater.com/VFXPedia/__man/Resolve18-6/DaVinciResolve18_Manual_files/part1276.htm','Manufacturer, v18.6'],
sub3:['Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Editing subtitle clips (mirrored copy)','https://www.steakunderwater.com/VFXPedia/__man/Resolve18-6/DaVinciResolve18_Manual_files/part1278.htm','Manufacturer, v18.6'],
sub5:['Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Importing and styling subtitles (mirrored copy)','https://www.steakunderwater.com/VFXPedia/__man/Resolve18-6/DaVinciResolve18_Manual_files/part1280.htm','Manufacturer, v18.6'],
utx:['University of Texas at Austin wiki, DaVinci Resolve Studio only: auto caption and subtitle workflow','https://cloud.wikis.utexas.edu/wiki/spaces/comm/pages/33425449/DaVinci+Resolve+Studio+Only+-+Auto+Caption+and+Subtitle+Workflow','University page'],
bbc:['BBC, Online Subtitling Editorial Guidelines V1.1, 2009 (copy)','https://e.kul.pl/files/11043/public/bbc_subs.pdf','Broadcaster guideline, 2009'],
ucl:['University College London, subtitle handout v1.3','https://www.ucl.ac.uk/teaching-learning/sites/teaching_learning/files/subtitle_handout_v1.3.pdf','University handout'],
brl:['Lumen Learning, B-roll (text adapted from Wikipedia, CC BY-SA)','https://courses.lumenlearning.com/snhu-cfacontrolthemessage/chapter/b-roll/','Open course'],
usk:['University of Saskatchewan, Video Production Basics, Interviews','https://www.saskoer.ca/videoproduction/chapter/interviews/','University guide']
});

/* waveform sync: a simplified picture of what matching two recordings means */
const WAVE=(()=>{let s=11;const r=()=>(s=(s*48271)%2147483647)/2147483647;return Array.from({length:60},(_,i)=>i===6?1:(i>14&&i<28)||(i>34&&i<50)?0.2+r()*0.7:0.05+r()*0.08)})();
XT.sync=el=>{
 const at=i=>WAVE[i]===undefined?0.06:WAVE[i];
 const score=o=>{let ab=0,aa=0,bb=0;for(let i=0;i<60;i++){const a=WAVE[i],b=at(i+o);ab+=a*b;aa+=a*a;bb+=b*b}return ab/Math.sqrt(aa*bb)};
 el.innerHTML='<label>Slide the phone recording (steps)<input type="range" min="-12" max="12" value="7"></label><div data-o aria-live="polite"></div><div class="row"><button data-auto>Match by waveform</button></div>';
 const f=()=>{const off=+el.querySelector('input').value;let h='<text x="2" y="12">Camera sound</text><text x="2" y="82">Phone sound</text>';
  for(let i=0;i<60;i++){const x=4+i*5.55,a=WAVE[i]*24,b=at(i-off)*24;h+='<rect x="'+x+'" y="'+(42-a)+'" width="3.5" height="'+a*2+'" style="fill:var(--g1)"/><rect x="'+x+'" y="'+(112-b)+'" width="3.5" height="'+b*2+'" style="fill:var(--g2)"/>'}
  el.querySelector('[data-o]').innerHTML=svg(140,'Two waveforms, one above the other',h)+'<p><b>Similarity: '+Math.round(Math.pow(Math.max(0,score(-off)),3)*100)+'%</b><br>'+(off===0?'Aligned: the clap and the words fall on the same places.':off>0?'The phone sound is late by '+off+' steps: you would hear an echo.':'The phone sound is early by '+(-off)+' steps: you would hear an echo.')+'</p>'};
 el.oninput=f;
 el.onclick=e=>{if(!e.target.closest('[data-auto]'))return;let best=0;for(let o=-12;o<=12;o++)if(score(-o)>score(-best))best=o;el.querySelector('input').value=best;f()};f();
};

/* subtitle checker */
XT.subs=el=>{
 el.innerHTML='<label>Text of one subtitle<textarea rows="3">I started filming coffee\nbecause it was on my table.</textarea></label><label>Seconds on screen<input type="range" min="1" max="10" step="0.5" value="4.5"></label><div data-o aria-live="polite"></div>';
 const f=()=>{const txt=el.querySelector('textarea').value,sec=+el.querySelector('input').value,lines=txt.split('\n').map(x=>x.trim()).filter(Boolean),words=txt.split(/\s+/).filter(Boolean).length,longest=Math.max(0,...lines.map(x=>x.length)),wpm=Math.round(words/sec*60);
  const ok=(c,good,bad)=>'<li>'+(c?'✓ '+good:'✗ '+bad)+'</li>';
  el.querySelector('[data-o]').innerHTML='<p><b>'+words+' words, '+sec+' seconds, '+wpm+' words per minute</b></p><ul>'
   +ok(lines.length<=2,'Two lines or fewer.','Too many lines: split it into two subtitles.')
   +ok(longest<=34,'Longest line: '+longest+' characters.','Longest line: '+longest+' characters. The limit used here is 34.')
   +ok(wpm<=140,'Reading speed within 140 words per minute.','Too fast to read: keep it longer on screen or cut words.')+'</ul>'};
 el.oninput=f;f();
};

/* which edit button: before and after on two small timelines */
const EDIT_BEFORE=['Before',[['A',2,'--g1'],['B',2,'--g1'],['C',2,'--g1'],['',1,'gap']]];
const editDia=(label,rows)=>drows(label,[EDIT_BEFORE,...rows])+'<p class="mute">The playhead is inside clip B, close to its end.</p>';

fullWeek(5,[
{now:`You have edited on the Edit page for four weeks. Today you meet the Cut page, which was designed for speed. It is the same project seen through a second door.`,
topics:[
['A page made for speed',[['rm4',`“The Cut page is a focused environment for fast editing.”`],['bm',`“The cut page is perfect for projects with tight deadlines that you must turn around quickly.”`]],`The Edit page gives you every tool. The Cut page gives you fewer, placed so that the common moves (find a piece, mark it, add it) take fewer clicks. You choose the page by the job: fast assembly here, fine work wherever you feel at home.`],
['Two timelines at once',[['rm4',`“the Timeline is divided into an Upper Timeline at the top, and a larger and more detailed Timeline Editor”`]],`The upper strip always shows the whole video. The lower one shows the area around the playhead, enlarged. You never have to zoom in and out: you look up to know where you are, and down to work.`],
['Source Tape: all your footage as one strip',[['rm4',`Source Tape: “Using this option, every single clip in the currently open bin, and any subfolders in that bin” is shown together.`],['bm',`“The media pool immediately switches to a flattened view, to show you all the footage currently in your project.”`]],`Normally you open one clip, look, close it, open the next. With Source Tape every clip is glued end to end, and you move through all of them with one movement. This matters because choosing is the slow part of editing: seeing everything in a row lets you compare.`],
['Mark a piece and append it',[['bm',`“Rather than adding a clip in its entirety, you can add a specific part of a clip using In and Out points.”`],['rm4',`Append: “The position of the playhead is ignored; incoming clips are always placed after the last clip”`]],`In (I) is where the piece starts, Out (O) is where it ends. Append puts that piece at the end of the timeline. So the order in which you append is the order of the story, and you do not need to place the playhead anywhere.`]],
docs:[['Mark the start and end of a piece','I and O','bm'],['Add the piece at the end','Append edit','rm4'],['Overwrite from the Cut page','F10 (there is no button for it)','rm4'],['Add it at the nearest cut','Smart Insert','rm4'],['Stack it above, at the playhead','Place On Top','rm4']],
steps:['Open your coffee project. Click the Cut page icon at the bottom.','Above the Media Pool, choose Source Tape.','Drag through the tape. Press I at the start of a good piece and O at its end.','Click the Append button.'],
habits:['Watch all the footage once in Source Tape before adding anything.','My suggestion: build the rough order on the Cut page, then refine wherever you are comfortable.'],
gaps:['The manual says that some Cut page edit buttons have keyboard shortcuts. A full list of those keys was not found in the passages read.'],
practice:`Make a new timeline from the ten coffee clips of week 1, using only Source Tape, I, O and Append. Take at least eight pieces. Time yourself and compare with day 2.`,
done:`you have a rough cut and never double-clicked a clip to open it.`,
ask:['What does Source Tape show?','Where does Append put a piece?','What is each of the two timelines for?'],
map:['Cut page',[['Two timelines',['Whole video','Detail']],['Source Tape',['All clips in a row','Compare']],['Mark',['I and O']],['Edits',['Append','Smart Insert','Place On Top']]]],
dia:['From footage to timeline',dchain('Source Tape, mark, append',['Source Tape: every clip in a row','Press I and O around a piece','Append','The piece lands at the end'])],
tool:['Which edit button?',tool('t5-1','pick',{ask:'Pick an edit and see what it does to the timeline.',opts:[
['Append',editDia('Append adds the new piece after clip C',[['After',[['A',2,'--g1'],['B',2,'--g1'],['C',2,'--g1'],['NEW',1,'--g4']]]])+'<p>The new piece goes after the last clip, wherever the playhead is.</p>'],
['Smart Insert',editDia('Smart Insert puts the new piece between B and C',[['After',[['A',2,'--g1'],['B',2,'--g1'],['NEW',1,'--g4'],['C',2,'--g1']]]])+'<p>The manual: it “Automatically inserts an incoming clip at the closest edit point to the playhead”. C moves right and nothing is covered.</p>'],
['Ripple Overwrite',editDia('Ripple Overwrite replaces clip B, then C moves',[['After',[['A',2,'--g1'],['NEW',1,'--g4'],['C',2,'--g1'],['',2,'gap']]]])+'<p>The manual: “Ripple Overwrite substitutes a clip in the Timeline with an incoming clip.” If the new piece is shorter, what follows closes up.</p>'],
['Place On Top',editDia('Place On Top puts the new piece on a track above',[['Track 2',[['',3,'gap'],['NEW',1,'--g4'],['',3,'gap']]],['Track 1',[['A',2,'--g1'],['B',2,'--g1'],['C',2,'--g1'],['',1,'gap']]]])+'<p>The manual: it lets you edit the clip “as a superimposition above whatever other clips are in the Timeline”. Nothing moves; the clips below are covered.</p>'],
['Close Up','<p>The manual: it “Lets you edit a clip into the Timeline as a zoomed-in close up”. A quick way to get a tighter view from one recording. It is an enlargement, so part of the picture detail is lost.</p>'],
['Source Overwrite','<p>The manual: “This edit requires overlapping timecode in multiple clips to work properly”, and without it “this edit does nothing.” It is for several cameras; you will meet it in week 10.</p>']]})],
cards:[['What is Source Tape?','All the clips of the bin shown as one strip.'],['Where does Append put a clip?','After the last clip.'],['Smart Insert uses which point?','The edit point closest to the playhead.'],['What is Place On Top for?','Laying a clip over others, for example a cutaway.']]},

{now:`Yesterday you assembled fast. Today you learn what to put on top of a speaking person, and why.`,
topics:[
['What B-roll is',[['brl',`“The term “B-roll” is now limited to secondary footage that adds meaning to a sequence.”`],['bm',`“B-roll, which is secondary footage that illustrates what he or she is discussing.”`]],`The main footage (A-roll) is the person speaking. B-roll is everything you show while they speak: hands, objects, the place, the action they describe. The key words are “adds meaning”: a pretty shot with no link to the words is decoration.`],
['It hides the stumbles',[['brl',`Cutting away to B-roll “can also be used to hide verbal or physical tics”`],['pur',`~If the camera moves less than 30 degrees between two shots, the edit jumps abruptly.`]],`When you remove a stumble from an interview, the two halves show the same face from the same place, so the head jumps. Put a B-roll shot exactly over that cut: the voice keeps going, and the viewer never sees the jump.`],
['It goes on a track above',[['rm4',`“Tracks 2 and above are intended for “B-roll,” which is additional footage you stack on top of other clips”`],['bm',`“Another use for the Place on Top edit is to add cutaways to what Chris is saying.”`]],`Track 1 carries the person and their voice. A clip on track 2 covers the picture only for as long as it lasts, while the voice below continues. When it ends, the face comes back by itself.`],
['The pairing changes the meaning',[['sh',`~The Kuleshov effect: the same shot of an actor is read as a different emotion depending on the shots placed around it.`]],`The same sentence, “I was nervous”, feels different over tapping fingers than over a calm window. You are not only covering a cut: you are telling the viewer how to hear the words.`]],
docs:[['Add a cutaway over the voice','Place On Top','bm'],['Insert a shot between two sentences','Smart Insert','rm4']],
steps:['Put the speaking clip on the timeline first and cut out the stumbles.','In the Media Pool or Source Tape, mark a few seconds of a B-roll clip with I and O.','Put the playhead just before a jump, then use Place On Top.','Trim the upper clip so that it covers the cut; lower or remove its sound if it distracts.'],
habits:['Keep a B-roll shot on screen about 2 to 4 seconds, then judge by eye.','Shoot each object three ways: wide, medium, close.','Record each B-roll shot for 10 seconds, so there is room to trim.','Let the face be seen at the most personal sentences.'],
practice:`Record yourself talking for 30 seconds about something you made, stumbles included. Cut the stumbles. Then cover every jump with a B-roll shot that matches the words.`,
done:`played from start to end, you cannot point to the places where you cut the speech.`,
ask:['What makes a shot B-roll and not decoration?','Why does removing a stumble create a jump?','Which track does B-roll go on?'],
map:['B-roll',[['A-roll',['The speaker','The voice']],['B-roll',['Shows what is said','Covers jumps']],['Where',['Track 2 and above']],['Shoot',['Wide','Medium','Close']]]],
dia:['A cutaway over a cut',drows('The B-roll on track 2 covers the join between two parts of the interview on track 1',[['V2 B-roll',[['',3,'gap'],['hands',3,'--g4'],['',3,'gap']]],['V1 face',[['part 1',4.5,'--g1'],['part 2',4.5,'--g2']]],['Voice',[['one continuous sentence',9,'--g3']]]])],
tool:['Does the picture support the words?',tool('t5-2','sort',{ask:'The sentence is spoken; this picture is on screen.',cats:['Supports','Only decorates'],items:[
['“I grind the beans fresh.” Picture: hands turning the grinder.',0,'The words point at the grinder, and we see it.'],
['“I grind the beans fresh.” Picture: clouds outside the window.',1,'Pretty, but the sentence does not point at it.'],
['“Focus was the hardest part.” Picture: a finger moving the focus ring.',0,'We see the difficulty being named.'],
['“Focus was the hardest part.” Picture: a slow shot of your shoes.',1,'No link between the two.'],
['“The room is very small.” Picture: a wide shot of the whole room.',0,'The wide shot proves the sentence.']]})],
cards:[['B-roll is…','secondary footage that adds meaning.'],['A-roll is…','the main footage, here the speaker.'],['What can B-roll hide?','Jumps left by removing stumbles.']]},

{now:`A microphone far from your mouth records the room as much as your voice. Today you record the voice separately and join it to the picture.`,
topics:[
['Why record the sound apart',[['shs',`“The main job of location sound recordists is to isolate dialogue and shut out every other sound.”`]],`The camera sits a metre or two from you, so its microphone hears the room, the fridge and the echo. A phone placed near your mouth, out of the frame, hears mostly you. Two recordings of the same moment then have to be lined up.`],
['Timecode or waveform',[['bm',`~By default the clips are matched by timecode; you can instead base the match on audio waveform analysis.`],['syn',`“If you don't have matching timecode in the audio and video source clips you're syncing”, the manual turns to the waveforms.`]],`Timecode is a clock stamped on each file. It only helps if both devices share the same clock, and your phone and your camera do not. So you use the waveforms: the drawing of loud and quiet moments.`],
['Keep recording sound on the camera',[['syn',`“DaVinci Resolve can use waveform syncing to compare the audio waveforms of your audio and video source files”`]],`A comparison needs two sides. The camera sound may be poor, but it is the reference that says where the phone sound belongs. If you switch the camera microphone off, there is nothing to compare with.`],
['Replace or add',[['syn',`~“Based on Waveform” replaces the clip's camera audio with the synced audio. “Based on Waveform and Append Tracks” keeps the camera audio and adds the new sound on a separate track.`]],`Choose “and Append Tracks” while you learn: you keep both, you can listen to the difference, and you mute the camera track when you are sure.`]],
docs:[['Sync video clips with a separate recording','Select them, right-click, Auto Sync Audio, Based on Waveform and Append Tracks','syn'],['Sync several cameras on the Cut page','Select the clips, click Sync Clips','bm']],
steps:['Start the camera, then the phone recorder. Clap once in view of the camera.','Copy the phone file to your project folder and import it.','In the Media Pool select the video clip and the sound file together.','Right-click, Auto Sync Audio, Based on Waveform and Append Tracks.','Play: the clap and the sound of the clap must happen together.'],
habits:['A clap gives a sharp peak that is easy to see and to check.','Leave the phone in the same place during the whole take.','Put the phone in flight mode so that nothing interrupts the recording.'],
gaps:['Whether your phone records a file format that Resolve Free reads: test one short recording first.'],
practice:`Record 20 seconds with camera and phone together, with a clap. Sync them. Then listen to the camera track alone and the phone track alone.`,
done:`lips and words match, and you can say which track you kept and why.`,
ask:['Why is waveform the right choice for you?','Why keep the camera microphone on?','What does “Append Tracks” keep?'],
map:['Separate sound',[['Record',['Phone near mouth','Camera sound on','Clap']],['Match',['Waveform','Not timecode']],['Keep',['Append Tracks']],['Check',['Lips and words']]]],
dia:['The path of the sound',dchain('Two recordings become one synced clip',['Camera: picture and weak sound','Phone: close, clear sound','Auto Sync Audio by waveform','Picture with the clear sound'])],
tool:['Line up the two waveforms',tool('t5-3','sync',{})],
cards:[['Timecode is…','a clock stamped on the file.'],['Waveform sync compares…','the loud and quiet moments of two recordings.'],['Why clap?','It makes a sharp point to check.']]},

{now:`Your video has pictures and a clean voice. Today you add words on screen: who is speaking and what this is about.`,
topics:[
['Where the titles are',[['bm',`“The titles browser contains a number of basic titles and more advanced Fusion title templates”`],['bm',`“The Titles category includes six basic title templates at the top of the Effects Library”`]],`A title is a clip that Resolve draws for you. The basic ones are enough here. Fusion titles are animated templates; in this course Fusion is only used for repair work, so keep to the basic ones.`],
['A title is a clip on the timeline',[['rm4',`“You can add a title to the Timeline by opening the Titles Browser and dragging and dropping titles into the Timeline”`]],`Because it is a clip, everything you know applies: you move it, trim its length, and put it on a track above the picture so that the picture shows behind it. Day 75 gives the safe margins for text and how to show them in the viewer.`],
['Readable before beautiful',[['ucl',`Written about subtitles: “Must be on screen long enough to read.”`]],`A title nobody can finish reading is worse than none. The same test applies to any text on screen: read it aloud twice, slowly, and keep it at least that long. Put it where the picture behind is calm and dark enough.`]],
docs:[['Add a title','Open the Titles browser and drag a title to the timeline','rm4']],
steps:['Open the Titles browser and drag “Text” onto the track above your first shot.','Select the title; in the Inspector type the words, choose font, size and position.','Drag its edge to set how long it stays.'],
habits:['One font for the whole video.','Keep text well inside the edges of the frame.','Name in the lower part of the frame, away from the face.'],
practice:`Add an opening title of at most five words and a name line when you first appear. Show the video to someone once and ask them to repeat both.`,
done:`they can repeat both texts after one viewing.`,
ask:['Why is a title treated like a clip?','How do you test the duration?','Why keep text away from the edges?'],
map:['Titles',[['Find',['Titles browser','Basic titles']],['Place',['Drag to a track above']],['Read',['Long enough','Calm background']],['Style',['One font']]]],
dia:['A title over a shot',svg(170,'A frame with a name line in the lower third','<rect x="20" y="10" width="300" height="150" rx="6" style="fill:var(--card);stroke:var(--mute)"/><circle cx="220" cy="66" r="28" style="fill:var(--line)"/><rect x="190" y="96" width="60" height="64" style="fill:var(--line)"/><text x="40" y="128" style="font-weight:700">Your name</text><text x="40" y="146">what you do</text>')],
tool:['Which title can be read?',tool('t5-4','pick',{ask:'Four placements of the same name line. My judgement as craft habit, not a sourced rule.',opts:(()=>{const fr=(x,y,size,anchor)=>svg(170,'A frame with the text placed differently','<rect x="20" y="10" width="300" height="150" rx="6" style="fill:var(--card);stroke:var(--mute)"/><circle cx="220" cy="66" r="28" style="fill:var(--line)"/><rect x="190" y="96" width="60" height="64" style="fill:var(--line)"/><text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" style="font-size:'+size+'px;font-weight:700">Your name</text>');return[
['Lower left',fr(40,136,16,'start')+'<p>Calm area, away from the face and the edges. Easy to read.</p>'],
['Over the face',fr(220,70,16,'middle')+'<p>It fights with the face: the viewer must choose what to look at.</p>'],
['On the edge',fr(320,158,16,'end')+'<p>Screens and players can cut or cover the edges.</p>'],
['Tiny',fr(40,136,7,'start')+'<p>On a phone screen this cannot be read at all.</p>']]})()})],
cards:[['Where are titles found?','The Titles browser, or the Effects Library.'],['Is a title a clip?','Yes: move and trim it like one.'],['First quality of a title?','It can be read in time.']]},

{now:`Many people watch without sound, and some cannot hear it. Today you write subtitles by hand, the only way in the free version.`,
topics:[
['A track for subtitles',[['sub1',`“DaVinci Resolve supports subtitles and closed captioning in sophisticated ways”`],['utx',`~Creating captions automatically from the audio needs DaVinci Resolve Studio.`]],`Subtitles live on their own kind of track, separate from the video tracks, so you can change their look all together or export them. Automatic captions are <b>[STUDIO-ONLY]</b>. Free workaround: type them by hand, or import a .srt text file. You add the empty track yourself; final delivery of subtitles comes back on day 146.`],
['How fast people read',[['bbc',`The rate “should not normally exceed 140 words per minute” for programmes prepared in advance.`]],`This is a little over two words each second. You may speak faster than that. Then the subtitle must stay a bit longer, or carry fewer words with the same meaning.`],
['Short lines, two at most',[['ucl',`“Avoid 3 lines or more text at a time. Maximum subtitle length of 2 lines is recommended.”`],['bbc',`A line holds “roughly 32 or 34 characters per line.” The same guide allows up to three lines.`]],`The eye has to read and still watch the picture. <b>[CONFLICT]</b>: the BBC guide (2009, old) allows three lines, the UCL handout two. In this course: two lines, at most 34 characters each.`],
['Timing and line breaks',[['bbc',`“subtitle appearance should coincide with speech onset.”`],['bbc',`“The ideal line-break will be at a piece of punctuation like a full stop, comma or dash.”`]],`Show the words when the voice starts them. Break where a person would take a breath, so that each line makes sense by itself.`]],
docs:[['Add a subtitle track by hand','Right click a track header, Add Subtitle Track','rm52'],['Use a ready subtitle file','Import the .srt into the Media Pool, then add it to the timeline','sub5'],['Change the look of all subtitles','Select the subtitle track header, Inspector, Track panel','sub5'],['Change one subtitle','Move and resize it like other clips','sub3']],
steps:['On the Edit page, right-click a track header and add a subtitle track.','Right-click the subtitle track and add a subtitle; type the words in the Inspector.','Drag its start and end to fit the voice.','Play, listen and read at the same time.'],
habits:['Write what was said; remove only the stumbles.','Check once with the sound off.'],
practice:`Subtitle 30 seconds of your speech. Check each subtitle with the tool below. Then watch without sound.`,
done:`no subtitle breaks a limit and the video is understandable without sound.`,
ask:['What is Studio-only here?','How many lines and characters?','What do you do if you speak too fast?'],
map:['Subtitles',[['Make',['By hand','.srt file']],['Limits',['2 lines','34 characters','140 words a minute']],['Time',['Start with the voice']],['Check',['Sound off']]]],
dia:['From voice to subtitle',dchain('Listen, type, break, time, check',['Listen to one sentence','Type it','Break at a natural pause','Set start and end','Read it with the sound off'])],
tool:['Subtitle checker',tool('t5-5','subs',{})],
cards:[['Maximum lines here?','Two.'],['Characters per line?','About 32 to 34.'],['Reading speed limit?','140 words per minute.'],['Auto captions in Free?','No: Studio only.']]},

{now:`Day 6 of week 5. You interview yourself, cover the speech with B-roll and deliver about one minute.`,
topics:[
['Decide where you look',[['usk',`“Remind your interview subject where their eye line will be (to you or to camera).”`]],`Looking into the lens speaks to the viewer directly. Looking just beside it, as if someone asked you a question, feels like a conversation being observed. Both work; choose before you record and keep it.`],
['Leave room to look into',[['usk',`Speaking from one side of the frame, following the rule of thirds, gives “a complementary amount of speaking room”.`]],`If you look to the right of the camera, sit on the left third of the frame, so the empty space is where you are looking.`],
['Plan the B-roll before recording',[['usk',`Interview clips “can be edited together with B-roll and other footage in your final production.”`]],`Write your answers as short notes, and next to each the picture that will cover it. Then you shoot exactly what you need, instead of hunting for it in the edit.`],
['Protect the sound',[['shs',`“Room tone recordings can be used to fill in those gaps and match the sound floor of the recorded dialogue.”`],['bm',`“Normal spoken dialogue should average around -12 dB on the meter.”`]],`Record 30 seconds of silence in the same room. After cutting stumbles, that silence fills the holes. Then check that your voice sits around -12 dB.`]],
docs:[['Sync the voice','Auto Sync Audio, Based on Waveform and Append Tracks','syn'],['Add B-roll','Place On Top','bm'],['Read the level','Meters in the Mixer','bm']],
steps:['Set the camera on a tripod, 25p, 1/50, fixed white balance.','Phone near your mouth, out of frame; record; clap; answer.','Shoot at least six B-roll shots.','Import, sync, cut stumbles, add B-roll, title and subtitles, set the level, export.'],
habits:['Answer each question twice and keep the better take.','Start each answer by repeating the subject, so it makes sense without the question.','Use face or eye detection autofocus and check focus on a short test first.'],
practice:`Questions: why did you start learning this? What was hardest? What will you make next? Keep about one minute of answers, at least four B-roll shots, one title and subtitles. Send me the video and five lines on your choices.`,
done:`voice synced and clear, every jump covered, texts readable, about one minute.`,
ask:['Where did you look and why?','Which B-roll shot adds the most meaning?','What did you have to cut?'],
map:['Self-interview',[['Before',['Notes','B-roll plan','Eye line']],['Shoot',['Camera','Phone','Room tone']],['Edit',['Sync','Cut','B-roll']],['Finish',['Title','Subtitles','Level']]]],
dia:['Order of work',dchain('Shoot, sync, cut, cover, text, deliver',['1 Record answers and B-roll','2 Sync the voice','3 Cut the speech','4 Cover with B-roll','5 Title, subtitles, level','6 Export and watch'])],
tool:['Week 5 final check',tool('t5-6','check',{items:['Voice recorded close to the mouth and synced','Stumbles removed','Every jump covered or chosen on purpose','At least four B-roll shots that match the words','A title that can be read','Subtitles within two lines and in time with the voice','Dialogue around -12 dB','Exported and watched from start to end'],done:'Ready to send for grading.'})],
cards:[['Eye line choices?','Into the lens or just beside it.'],['Why room tone?','To fill the holes left by cuts.'],['Voice level?','Around -12 dB on the meter.']]}
]);
