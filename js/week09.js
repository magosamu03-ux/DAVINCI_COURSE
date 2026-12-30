// Week 9 (days 49-54): planning, breakdown, shot list, continuity, location sound, schedule, cataloging.
Object.assign(SR,{
vpp:['Video Production Handbook (LibreTexts), 4.1 Planning to Shoot','https://human.libretexts.org/Bookshelves/Theater_Film_and_Storytelling/Video_Production_Handbook/04%3A_Production_Preparation/4.01%3A_Planning_to_Shoot','Open textbook'],
bib:['Video Production Handbook (LibreTexts), 4.2 The Production Bible','https://human.libretexts.org/Bookshelves/Theater_Film_and_Storytelling/Video_Production_Handbook/04%3A_Production_Preparation/4.02%3A_The_Production_Bible','Open textbook'],
loc:['Video Production Handbook (LibreTexts), 10.5 Location Audio','https://human.libretexts.org/Bookshelves/Theater_Film_and_Storytelling/Video_Production_Handbook/10%3A_Sound/10.05%3A_Location_Audio','Open textbook'],
brk:['Videomaker, How to break down a script for production','https://www.videomaker.com/article/c10/19329-how-to-break-down-a-script-for-production?amp=1','Industry article'],
cnt:['Videomaker, Edit Suite: five types of continuity','https://www.videomaker.com/?p=14722','Industry article'],
lei:['University of Leicester, oral history guide: audio recording','https://www.le.ac.uk/ur/emoha/howtointerview/audio.html','University guide'],
unc:['University of North Carolina Libraries, recording an interview','https://guides.lib.unc.edu/media-design-center/recordinterview','University guide'],
abb:['Abbott, Understanding Sound, 6.6 Intensity and Distance (LibreTexts)','https://phys.libretexts.org/Bookshelves/Waves_and_Acoustics/Understanding_Sound_(Abbot)/06:_Loudness_perception/6.06:_Intensity_and_Distance','Open textbook'],
rm18b:['Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 18, Adding and Organizing Media with the Media Pool (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/DR18-RM03-IngestAndOrganizeMedia.pdf','Manufacturer, v18'],
rm19:['Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 19, Using Clip Metadata (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/DR18-RM03-IngestAndOrganizeMedia.pdf','Manufacturer, v18']
});

/* how the level of a voice changes with distance, free field */
XT.dist=el=>{
 el.innerHTML='<label>Distance from mouth to microphone (cm) <b data-v></b><input type="range" min="10" max="200" step="5" value="20"></label><div data-o aria-live="polite"></div><p class="mute">Free space arithmetic from the inverse square law, compared with 20 cm. Indoors, reflections from walls make the real loss smaller.</p>';
 const f=()=>{const d=+el.querySelector('input').value,db=20*Math.log10(20/d),x=20+(d-10)/190*290;el.querySelector('[data-v]').textContent=d;
  el.querySelector('[data-o]').innerHTML=svg(92,'A mouth on the left and a microphone at the chosen distance',ln('M20 40H320')+'<circle cx="20" cy="40" r="11" style="fill:var(--g1)"/><rect x="'+(x-5)+'" y="24" width="10" height="32" rx="5" style="fill:var(--g3)"/><text x="4" y="82">mouth</text><text x="'+x+'" y="14" text-anchor="middle">mic</text>')
   +'<p><span class="big">'+(db>0?'+':'')+db.toFixed(1)+' dB</span><br>Level of the voice compared with 20 cm. The noise of the room stays where it was.</p><p>'+(d<=15?'Very close: check for distortion and breath pops.':d<=40?'Close: the voice stands well above the room.':d<=80?'The room is becoming audible.':'Far: the voice is weak and the room is loud.')+'</p>'};
 el.oninput=f;f()};

/* arithmetic of a shooting day */
XT.sched=el=>{
 el.innerHTML=[['set','Camera setups',1,12,4],['shot','Shots in the list',4,40,16],['ms','Minutes to prepare one setup',5,40,15],['mt','Minutes per shot, with repeats',2,20,6]].map(([k,n,a,b,v])=>'<label>'+n+' <b data-v="'+k+'"></b><input type="range" data-s="'+k+'" min="'+a+'" max="'+b+'" value="'+v+'"></label>').join('')+'<div data-o aria-live="polite"></div><p class="mute">Simple arithmetic with a quarter added for surprises. Your own numbers will differ: write down the real ones.</p>';
 const g=k=>+el.querySelector('[data-s="'+k+'"]').value;
 const f=()=>{el.querySelectorAll('[data-v]').forEach(b=>b.textContent=g(b.dataset.v));const a=g('set')*g('ms'),b=g('shot')*g('mt'),all=Math.round((a+b)*1.25),h=Math.floor(all/60),m=all%60;
  el.querySelector('[data-o]').innerHTML=bar([['setups '+a,Math.max(a,1)],['shots '+b,Math.max(b,1)],['margin',Math.max(all-a-b,1),1]])+'<p><span class="big">'+h+' h '+m+' min</span><br>'+(all<=120?'Fits in one two hour session.':all<=240?'A half day. Plan a break.':'Too long for one session: cut shots or split the days.')+'</p>'};
 el.oninput=f;f()};

fullWeek(9,[
{now:`Month 2 ended with a one-minute video built from what you had. From this week you plan first and shoot after. The goal of the week is a two-minute story: on paper, then on the card, then in order inside Resolve.`,
topics:[
['Why plan at all',[['vpp',`“Preproduction progresses slower than real time.”`],['bib',`“A production bible details many aspects of the video project.”`]],`Shooting happens in real time: the light moves and your helper gets tired. Deciding on paper costs minutes and can be changed with a pencil. Deciding while the camera is set up costs the whole set up. A production bible is the folder where those decisions live; yours will be a few pages.`],
['The script breakdown',[['brk',`“The script breakdown, daunting as it may seem, is an integral part to keeping all of your ducks in a row.”`],['brk',`“The organization a script breakdown brings will assist in your scheduling and budgeting.”`]],`Read your story scene by scene and write what each scene needs: who is in it, which objects they touch, what they wear, where it happens, which sounds matter. It turns a story into a shopping list, and it shows which scenes share a place or an object.`],
['The shot list',[['vpp',`“A list of needed shots and ordered shot schedule creates production efficiency.”`]],`One row for each shot: scene, shot number, shot size (wide, medium, close), angle, what happens, what is heard. On set you never have to wonder what comes next, and you see at once what is still missing.`],
['Number it the way Resolve can read it',[['rm19',`“At the very least, it would be valuable for you to use the Metadata Editor that’s available in either the Media page or the Edit page to add information to each clip such as a Description, Shot and Scene designations, Take information, and possibly some useful keywords”`]],`Resolve has fields called Scene, Shot and Take. If your list already uses those three words, typing them in later is copying, and finding any shot takes seconds.`]],
docs:[['Name scene, shot and take of a clip','Metadata Editor, Shot & Scene group','rm19']],
steps:['Write the story in eight to twelve lines.','Divide it into scenes and number them.','For each scene list cast, props, wardrobe, location and sound.','Write the shot rows and number them inside each scene.'],
habits:['Keep the story to two people and one or two places.','Give every shot a number you can say aloud before recording it.'],
practice:`Write a two-minute story with a beginning, a change and an end. Make the breakdown table and a shot list of 12 to 20 shots. Send me both in chat.`,
done:`every shot belongs to a scene and you can say why the story needs it.`,
ask:['What goes into a breakdown?','Why number the shots?','What does the shot list save on set?'],
map:['Planning',[['Breakdown',['Cast','Props','Wardrobe','Location','Sound']],['Shot list',['Scene','Shot number','Size and angle','Action']],['Why',['Time','Nothing forgotten']]]],
dia:['From a story to a list',dchain('Story, scenes, breakdown, shot list, schedule',['A story in a few lines','Scenes','Breakdown of each scene','Shot list','Shooting plan'])],
tool:['Which column does it go in?',tool('t9-1','sort',{ask:'Break the scene down.',cats:['Cast','Prop','Wardrobe','Location','Sound'],items:[
['The reading glasses she picks up.',1,'An object handled in the scene.'],
['A neighbour who knocks at the door.',0,'A person who appears.'],
['The blue apron worn in scenes 1 and 3.',2,'Clothing that must be the same in both scenes.'],
['The kitchen with the window facing east.',3,'The place, with its light.'],
['The kettle that clicks off just before a line.',4,'A sound that the scene depends on.']]})],
cards:[['Breakdown','a list, scene by scene, of what each scene needs.'],['Shot list','one row for each shot to record.'],['Resolve fields for a shot number','Scene, Shot and Take.']]},

{now:`You know the 180 degree rule from week 4. Today you widen it: continuity is everything that must stay the same when a scene is recorded in pieces.`,
topics:[
['Five kinds of continuity',[['cnt',`“Information is only the first of five related types of continuity.”`]],`The article names five: information, action, look, movement and convention. Each one is a promise to the viewer that the pieces belong to one moment.`],
['Action and look',[['cnt',`“Like the physical features, the activities in a scene should match from shot to shot.”`],['cnt',`“Even when not moving, subjects should maintain a continuity of look.”`]],`If the cup is in her right hand and half full in the wide shot, it is in her right hand and half full in the close-up. Hair, collar, glasses and sleeves too. You record the close-up minutes later, and you will not remember: write it down or photograph it.`],
['Screen direction',[['cnt',`“Start John and Marsha moving and screen direction continuity gets trickier.”`],['cnt',`“But if you move the camera across the magic line, the subject will instantly switch direction on the screen,”`],['vpp',`“If this spatial relationship is broken, it may confuse an audience.”`]],`Draw a line along the direction of the action and keep the camera on one side of it. Then a person walking to the right keeps walking to the right in every shot.`],
['Why it matters',[['cnt',`“Because every mistake reminds your audience that what they’re seeing isn’t real.”`]],`A viewer may not say what was wrong. They stop believing the scene for a moment, and the story has to win them back.`]],
docs:[],
steps:['Before the first take, photograph the frame and the table.','Write which hand, which side, and where each object is.','Draw the line of action on a sheet, with the camera positions.','Check the photo before every new angle.'],
habits:['Do the action at the same word of the line in every angle.','When someone leaves the frame on one side, let them enter the next shot from the opposite side.'],
practice:`Film the same short action three times: pick up a cup, drink, put it down. Wide, medium, close. Cut the three together and write every mismatch you find.`,
done:`the three angles cut together with no visible jump in hand, cup or direction.`,
ask:['Which five kinds of continuity are named?','What happens when the camera crosses the line?','How do you remember a position between two setups?'],
map:['Continuity',[['Information',['What the viewer knows']],['Action',['Same gesture','Same hand']],['Look',['Clothes','Hair','Objects']],['Movement',['Screen direction','Line of action']],['Convention',['What audiences expect']]]],
dia:['Five promises',dchain('Information, action, look, movement, convention',['Information','Action','Look','Movement','Convention'])],
tool:['The line of action',tool('t9-2','line',{})],
cards:[['Action continuity','the activity matches from shot to shot.'],['Crossing the line','the screen direction flips.'],['Cheapest continuity tool','a photo taken before the take.']]},

{now:`A viewer forgives a soft picture sooner than a voice they cannot follow. That is my experience, not a quoted rule. Today you learn what decides the quality of a location recording, before any tool in Fairlight.`,
topics:[
['Go there first',[['loc',`“When recording audio in the field, it is best to visit the location before the day of the shoot.”`],['vpp',`“This is known as the site survey and it allows an accurate assessment of any issues which may come up.”`]],`Stand in the place at the same hour as the shoot, close your eyes for a minute and write every noise: fridge, road, clock, neighbours. Some you can switch off; others decide the hour you shoot.`],
['Distance is the strongest control',[['abb',`“Each time distance is doubled, intensity is cut by a factor of four.”`],['lei',`“Too close to the mouth and there may be distortion, too far away and the recording will be too quiet.”`]],`Moving the microphone from 20 cm to 40 cm takes about 6 dB from the voice, and the room noise does not move. Week 7 showed that noise reduction damages the voice: a close microphone avoids needing it. Indoors the walls reflect sound, so the real figure is smaller than the free space one.`],
['Room tone',[['loc',`“It is best practice to record room tone in every location.”`]],`Thirty seconds of the room with nobody speaking. You lay it under cuts so that the background does not drop to nothing, and noise reduction can learn from it.`],
['Listen before you trust it',[['lei',`“Once they have done this, stop the recording and listen back to it.”`],['unc',`“Do a test recording and listen to it before actually recording your interview.”`],['loc',`“When recording, everyone around the set should have their phones on airplane mode or turned off.”`]],`A meter moving does not mean the sound is good. Record ten seconds, play them back with headphones, then start. Phones near the recorder can add noise that no tool removes well.`]],
docs:[],
steps:['Visit the place and list the noises.','Place the phone recorder close to the mouth, just outside the frame.','Record ten seconds, play them back on headphones.','Clap once in frame at the start of each take.','Record thirty seconds of room tone.'],
habits:['Switch off what can be switched off, and write it down so you switch it back on.','One person keeps an ear on the headphones while you operate.'],
gaps:['How much your own low cost microphone picks up from the sides and back: not measured.'],
practice:`Record the same sentence with the microphone at 20, 40, 80 and 160 cm, without touching the level. Import the four files and compare the meters. Note the difference at each doubling.`,
done:`you can say how many dB you lose at each doubling in your room and where you will put the microphone.`,
ask:['Why does distance matter more than any plug-in?','What is room tone for?','Why record a test first?'],
map:['Location sound',[['Before',['Visit','List noises','Phones off']],['During',['Close microphone','Headphones','Clap']],['After',['Room tone','Listen back']]]],
dia:['What the microphone hears',drows('A close microphone hears mostly voice, a far one hears much room',[['Close',[['voice',8,'--g1'],['room',2,'--g4']]],['Far',[['voice',3,'--g1'],['room',7,'--g4']]]])],
tool:['Distance and level',tool('t9-3','dist',{})],
cards:[['Doubling the distance','about 6 dB less voice in free space.'],['Room tone','the sound of the place with nobody speaking.'],['Before recording for real','record a test and listen to it.']]},

{now:`You have a shot list in story order. Today you turn it into the order in which you will actually shoot.`,
topics:[
['Shoot out of story order',[['vpp',`“Features are not generally shot in story order because in many films, shooting in script order would be overly cumbersome.”`]],`If scenes 1 and 4 happen at the same table, you shoot both while the camera and light are there. The order on screen is made later, on the timeline.`],
['Group by setup',[['vpp',`“A list of needed shots and ordered shot schedule creates production efficiency.”`]],`A setup is one position of camera and light. Changing it costs much more time than recording another take. Put together all the shots that use the same setup.`],
['The call sheet',[['bib',`“Call Sheets are organized instructions sent to each crew and cast member about the nature of the next day's shoot.”`]],`For you and one other person it is a single page: time and place, what to wear, which shots in which order, what to bring. Sending it the day before avoids the message at the door: “which shirt?”.`]],
docs:[],
steps:['Mark each shot with its place and its setup.','Sort the list by place, then by setup.','Estimate the time with the tool below.','Write the call sheet.','Charge batteries, free the card only after its files are copied.'],
habits:['Within a setup, record the wide shot first: it fixes positions for the closer ones.','Write the real time each setup took: your next estimate will be better.'],
practice:`Make the shooting plan and the call sheet for your story. Send both with the estimate.`,
done:`the plan fits the time you have, with a margin.`,
ask:['Why not shoot in story order?','What is a setup?','What is on a call sheet?'],
map:['Shooting plan',[['Order',['By place','By setup']],['Call sheet',['Time','Place','Clothes','Shots']],['Margin',['Surprises','Retakes']]]],
dia:['Story order and shooting order',drows('Scenes are shot grouped by place, not in story order',[['Screen',[['kitchen 1',3,'--g1'],['door 2',3,'--g2'],['kitchen 3',3,'--g1']]],['Shoot',[['kitchen 1',3,'--g1'],['kitchen 3',3,'--g1'],['door 2',3,'--g2']]]])],
tool:['How long will it take?',tool('t9-4','sched',{})],
cards:[['Setup','one position of camera and light.'],['Shooting order','grouped by place and setup.'],['Call sheet','the instructions for the next shooting day.']]},

{now:`Cataloging is what you do between shooting and editing. You met metadata and Smart Bins in week 3; today you apply them to a shoot with scenes and takes.`,
topics:[
['Log it while you remember',[['rm19',`“once you’ve added clips to the Media Pool, it would behoove you to consider taking the time to review and add metadata to your clips.”`]],`On the day of the shoot you know which take was good and why. A week later you have to watch everything again. Ten minutes of notes now save an hour of searching later.`],
['Bins are folders that you fill',[['rm18b',`“You can easily organize clips into different bins in the Media Pool.”`],['rm18b',`“To add a bin to the Media Pool: Right-click in the Bin list and choose Add Bin.”`]],`One bin for each scene, one for sound, one for timelines. A clip sits in one bin, where you put it.`],
['Smart Bins search for you',[['rm18b',`“Smart Bins are always dynamically up to date and include whatever new media is added to the Media Pool.”`],['rm18b',`“the more time you take entering extra metadata in the Metadata Editor to prepare your project for editing and grading, the more powerful Smart Bins can be”`]],`A Smart Bin is a saved search, not a folder. “Scene 2” or “keyword good” fills itself, and one clip can appear in several Smart Bins at once.`],
['Many clips at once',[['rm19',`“Select multiple clips in the Media Pool by Shift-clicking, Command-clicking, or dragging a bounding box around them.”`],['rm19',`“When you’re done, click the Save button at the bottom of the Metadata Editor.”`]],`All the takes of one shot share scene and shot number: select them together and type it once. The manual names Mac keys; on Windows the Command key is normally Ctrl (my note, not from the manual).`]],
docs:[['Add a bin','Right-click in the Bin list, Add Bin','rm18b'],['Edit metadata of several clips','Select them, edit in the Metadata Editor, Save','rm19'],['Make a Smart Bin','Right-click the Smart Bin area, Create Smart Bin','rm18b']],
steps:['Copy the card to the project folder and to a second disk.','Import and make one bin per scene.','Fill Scene, Shot and Take.','Add the keyword “good” to the takes you like.','Make one Smart Bin per scene and one for “good”.'],
habits:['Rename nothing on the disk after importing.','Write one line in Description for takes with a problem.'],
practice:`Record ten short test clips pretending they are three scenes. Catalog them completely and make the Smart Bins.`,
done:`you can find any shot by its number in the list in a few seconds.`,
ask:['What is the difference between a bin and a Smart Bin?','Which three fields number a shot?','Why log on the same day?'],
map:['Catalog',[['Bins',['Per scene','Sound','Timelines']],['Metadata',['Scene','Shot','Take','Keywords']],['Smart Bins',['Saved search','Updates itself']]]],
dia:['One clip, several views',dchain('Card, two copies, import, metadata, Smart Bins',['Card','Copy twice','Import into bins','Scene, Shot, Take','Smart Bins'])],
tool:['Which field?',tool('t9-5','sort',{ask:'Where do you type it?',cats:['Scene','Shot','Take','Keyword'],items:[
['The argument in the kitchen, the second scene.',0,'The part of the story.'],
['The close-up of the hands, third row of that scene.',1,'The row of the shot list.'],
['The second time you recorded that close-up.',2,'The attempt.'],
['Night, interior.',3,'A description you may want to search for.']]})],
cards:[['Bin','a folder you fill by hand.'],['Smart Bin','a saved search on metadata.'],['After editing several clips','press Save in the Metadata Editor.']]},

{now:`Day 6 of week 9. You shoot your two-minute story following your own plan, and you bring it into Resolve cataloged. The edit starts next week.`,
topics:[
['Shoot what the list says',[['vpp',`“A list of needed shots and ordered shot schedule creates production efficiency.”`],['cnt',`“Information is only the first of five related types of continuity.”`]],`Tick each shot when you have a good take of it. If you invent a new shot on the day, add a row, so that the list still describes what is on the card.`],
['Catalog what you shot',[['rm19',`“Keep in mind that the more metadata you associate with each clip, the more methods you have at your disposal for creating custom Smart Bins”`]],`The deliverable of today is not a film. It is material that someone else could edit: numbered, labelled, with the sound and the room tone beside it.`],
['Before you free the card',[['bm',`“An archive is a self-contained project that includes all its media.”`]],`Copy the card to two places, check that the files open, and only then format it. From week 8 you know how to archive the project once it exists.`]],
docs:[['Archive with media','Project Manager, right-click the project, Archive','bm']],
steps:['Shoot following the plan, with room tone in each place.','Copy the card to two places.','Import, bins, metadata, Smart Bins.','Tick the shot list and write what is missing.'],
habits:['Watch a few seconds of each setup on the camera before moving it.'],
practice:`Deliver the breakdown, the shot list with its ticks, the call sheet, a screenshot of the Media Pool with bins and Smart Bins, and five lines on what changed from the plan. I will grade it as agreed: planning, coverage, continuity, sound and order.`,
done:`every row of the list has a clip or a reason why it does not.`,
ask:['Which shot did you miss and why?','Which noise did you not predict?','What would you plan differently?'],
map:['A cataloged story',[['Paper',['Breakdown','Shot list','Call sheet']],['Card',['Two copies','Room tone']],['Resolve',['Bins','Scene, Shot, Take','Smart Bins']]]],
dia:['The day',dchain('Prepare, shoot, copy, catalog, check',['Set up the first group','Record and tick','Copy the card twice','Catalog','Compare with the list'])],
tool:['Week 9 final check',tool('t9-6','check',{items:['Story written','Breakdown for every scene','Shot list numbered','Shooting plan and call sheet','Room tone recorded in every place','Every shot ticked or explained','Card copied to two places','Bins, metadata and Smart Bins done'],done:'Week 9 is ready to send for grading.'})],
cards:[['Deliverable of week 9','material that someone else could edit.'],['Format the card when…','two copies exist and open.'],['A shot invented on the day','gets its own row in the list.']]}
]);
