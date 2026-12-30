// Week 10 (days 55-60): multicam, angle switching, Dynamic Trim, Take Selector, two cameras, first assembly.
{const M=(ch,file)=>['Blackmagic Design, DaVinci Resolve 18 Reference Manual, '+ch+' (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/'+file+'.pdf','Manufacturer, v18'];
Object.assign(SR,{
rm41:M('chapter 41, Multicam Editing','DR18-RM05-Edit'),
rm42:M('chapter 42, Take Selectors, Compound Clips, and Nested Timelines','DR18-RM05-Edit'),
rm43:M('chapter 43, Trimming','DR18-RM05-Edit'),
std:['Blackmagic Design, DaVinci Resolve 18.5, Studio and iPad Features (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/DR18-StudioAndiPadFeatures.pdf','Manufacturer, v18.5']
});}

/* live cut and switch on a pretend timeline */
XT.multi=el=>{
 let seg;const N={1:'Wide',2:'Close'},reset=()=>seg=[[1,2]];reset();
 const draw=msg=>{const tot=seg.reduce((a,s)=>a+s[1],0),cur=seg[seg.length-1][0];
  el.innerHTML='<p class="mute">Press an angle to cut to it, then let the scene play. Total: '+tot+' s. Cuts: '+(seg.length-1)+'.</p>'+bar(seg.map(s=>[N[s[0]]+" "+s[1]+" s",s[1],s[0]===2]))
  +'<div class="row">'+[1,2].map(a=>'<button data-a="'+a+'" class="'+(a===cur?'pri':'')+'">'+a+' · '+N[a]+'</button>').join('')+'</div><div class="row"><button data-a="play">Play 1 second</button><button data-a="swap">Switch this segment, no new cut</button><button data-a="reset">Start again</button></div><p aria-live="polite">'+(msg||'')+'</p>'};
 el.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,last=seg[seg.length-1];
  if(a==='reset'){reset();return draw()}
  if(a==='play'){if(seg.reduce((x,s)=>x+s[1],0)>=20)return draw('End of the clip.');last[1]++;return draw()}
  if(a==='swap'){last[0]=3-last[0];const p=seg[seg.length-2];if(p&&p[0]===last[0]){p[1]+=last[1];seg.pop()}return draw('The segment since the last cut now shows the other angle.')}
  if(+a===last[0])return draw('That angle is already on screen.');
  if(seg.reduce((x,s)=>x+s[1],0)>=20)return draw('End of the clip.');
  seg.push([+a,1]);draw('A cut was added at the playhead.')};
 draw()};

fullWeek(10,[
{now:`In week 9 you planned and shot your story. Some of it you can shoot with two cameras at once: the a6100 and your phone. Today you learn how Resolve turns those separate files into one clip.`,
topics:[
['What multicam means',[['rm41',`“If you’re working on a program where a performance, interview, or event was recorded using multiple simultaneous cameras, DaVinci Resolve has multi-camera editing tools; multicam editing for short.”`],['rm41',`“First, you have to create multicam clips from the individual camera angles (called “ISOs,” or isolated cameras).”`],['rm41',`“Second, you need to put the multicam clips you’ve created into a timeline.”`],['std',`~The list of differences with the Studio edition shows “Creating multicam clips: Yes” for the desktop version without Studio.`]],`Two cameras record the same minute from two places. A multicam clip stacks them so that they play together, and you choose which one is seen at each moment. The files stay separate on disk; only the way you edit them changes.`],
['Three ways to line up the angles',[['rm41',`“If each camera had a microphone with which to simultaneously record the location audio, you can choose Sound to use the shape of each audio waveform to align all of the angles.”`],['rm41',`“If matching timecode was jam synced to each camera recording an angle, you can choose Timecode for a fast sync that’s as accurate as the timecode is.”`],['rm41',`“If you’re manually syncing all of the angles, you can use In or Out points that you set within each clip.”`]],`You met waveform matching on day 27 for one camera and one recorder. Here the same idea lines up pictures. Sound is the one for you: both devices hear the same clap. Timecode needs cameras that were set to the same clock. In and Out points are the manual way: mark the clap in each clip.`],
['Check it before you cut',[['rm41',`“right-clicking it in the Media Pool and choosing “Open in Timeline.””`]],`Opened this way, the angles appear one above the other. Zoom on the clap: the peaks should sit on the same frame. A sync error found now takes seconds to fix; found after thirty cuts it shows in every one.`]],
docs:[['Make a multicam clip','Select the clips, right-click, Create Multicam Clip Using Selected Clips','rm41'],['See and adjust the angles','Right-click the multicam clip, Open in Timeline','rm41']],
steps:['Record the same action with both devices, both microphones on.','Clap once where both can see and hear it.','Import both files into the bin of that scene.','Select them, create the multicam clip, choose Sound as Angle Sync.','Open it in a timeline and check the clap.'],
habits:['Start both devices before the clap and stop neither between takes of one shot.','Name the multicam clip with scene and shot number.'],
practice:`Make one multicam clip from two recordings of 20 seconds. Then make a second one setting an In point on the clap in each clip, and compare.`,
done:`the clap is on the same frame in both angles.`,
ask:['What are the three steps of multicam editing?','Which three sync methods did you meet?','Why check before cutting?'],
map:['Multicam clip',[['Made from',['Angles','Separate files']],['Sync',['Sound','Timecode','In or Out']],['Check',['Open in Timeline','The clap']]]],
dia:['Two files, one clip',drows('Two recordings are aligned on the clap and stacked',[['Camera',[['',1,'gap'],['clap',1,'--g4'],['action',6,'--g1']]],['Phone',[['wait',1,'--g2'],['clap',1,'--g4'],['action',6,'--g3']]]])],
tool:['Which sync method?',tool('t10-1','sort',{ask:'Choose the method for each situation.',cats:['Sound','Timecode','In or Out'],items:[
['Camera and phone, both with their microphone on.',0,'The waveforms can be compared.'],
['One device recorded silent, but both saw the clap.',2,'There is no sound to compare: mark the frame where the hands meet.'],
['Two cameras set to the same clock before recording.',1,'The numbers already agree.'],
['Both recorded the same music playing in the room.',0,'Any shared sound gives a shape to match.']]})],
cards:[['Multicam clip','several angles of one moment, edited as one clip.'],['Sound sync','aligns angles by the shape of the waveforms.'],['Before cutting','open the clip and check the clap.']]},

{now:`Yesterday you built the multicam clip. Today you switch between its angles while it plays, the way a live director does.`,
topics:[
['The Multicam viewer',[['rm41',`“Choose Multicam from the Source Viewer mode drop-down.”`],['rm41',`“Click any angle in the Multicam Viewer to insert a cut in the Timeline and switch to that angle.”`],['rm41',`“As you play, the entire mix in the Timeline will play along with what you’re switching, so you can work in context.”`]],`Put the multicam clip on a timeline, switch the Source Viewer to Multicam, press play and click the angle you want to see. Each click writes a cut. You are editing in real time, listening to the scene.`],
['Cut, or only switch',[['rm41',`“Option-click any angle to switch the angle used by the current clip without adding a cut.”`],['rm41',`“Pressing the 1 through 9 number keys performs a cut-and-switch operation”`]],`A click adds a cut; an Option-click changes your mind about the segment you are in. The number keys do the same from the keyboard, so the eyes can stay on the faces. The manual names Mac keys: on Windows Option is normally Alt (my note).`],
['Afterwards it is an ordinary edit',[['rm41',`“When it comes to editing and trimming, there’s no functional difference between multicam clips and any other kind of clip.”`],['rm41',`“Right-click any clip and choose a new angle from the “Switch Multicam Clip Angle” submenu.”`],['rm41',`“Right-click any clip and choose Flatten Multicam Clip from the contextual menu.”`]],`The first pass in real time is a draft. Then you move each cut with the tools of week 4: most of them land a few frames late, because you clicked after seeing the reason. Flatten only when you are sure you no longer need the other angle.`]],
docs:[['Switch while playing','Source Viewer in Multicam mode, click an angle or press 1 to 9','rm41'],['Change angle of one segment','Right-click the clip, Switch Multicam Clip Angle','rm41'],['Turn it into a single clip','Right-click, Flatten Multicam Clip','rm41']],
steps:['Edit the multicam clip into a new timeline.','Choose Multicam in the Source Viewer.','Play once only watching, without clicking.','Play again and switch.','Go back to Source mode and fine trim the cuts.'],
habits:['Switch for a reason you can name: a new speaker, a gesture, a reaction.','If you have no reason, stay on the angle.'],
practice:`Cut one 40 second two-camera scene twice: once switching at every sentence, once only when something changes. Watch both and write which you would keep and why.`,
done:`every cut has a reason and none of them jumps.`,
ask:['What is the difference between click and Option-click?','Why watch once without clicking?','Why trim after the live pass?'],
map:['Switching',[['Live',['Click: cut','Option-click: no cut','Keys 1 to 9']],['After',['Trim','Change angle','Flatten']],['Reason',['Speaker','Gesture','Reaction']]]],
dia:['Three passes',dchain('Watch, switch, trim',['Watch without clicking','Switch while playing','Move each cut to the right frame','Watch again'])],
tool:['Cut and switch simulator',tool('t10-2','multi',{})],
cards:[['Click on an angle','adds a cut and switches.'],['Option-click','switches without adding a cut.'],['After the live pass','trim like any other clips.']]},

{now:`You know Ripple and Roll (day 20), Slip and Slide (day 21) and J K L (day 8). Dynamic Trim joins them: you trim while the picture plays.`,
topics:[
['Trim while you feel the rhythm',[['rm43',`“One of DaVinci Resolve’s most interactive trimming features is the ability to dynamically resize, ripple, roll, slip, slide, or move selected edit points and clips using the JKL transport control keyboard shortcuts.”`],['rm43',`“Trimming while viewing the selected clip or edit point playing back has the advantage of letting you get emotionally involved in what you’re watching”`]],`With the mouse you move an edit on a still frame and then play to judge it. Here you hear and see the scene while the edit moves, and you stop where it feels right.`],
['The mode and its keys',[['rm43',`“If you want to do more detailed work, you can press the W key to enable Dynamic mode (or choose Trim > Dynamic Trim Mode)”`],['rm43',`“J+K or K+L to trim in slow motion, with slow motion audio playback”`],['rm43',`“Pressing K while tapping J or L to trim a frame at a time”`]],`W turns the mode on, and the playhead turns yellow. Now J and L do not play: they trim the selected edit. K held with J or L gives slow motion; K held and a tap moves one frame. Press W again to leave.`],
['What it does depends on what you select',[['rm43',`“using the S key to toggle between slipping and sliding”`],['rm43',`“pressing Command-J or Command-L to trim back or trim forward”`]],`Selection or Trim mode and the thing you selected decide the operation, exactly as with the mouse: one side of an edit ripples, the middle rolls, a whole clip slips or slides and S changes between the two. Command with J or L is the quick version, without entering the mode, at normal speed or faster. On Windows Command is normally Ctrl (my note).`]],
docs:[['Turn Dynamic Trim on or off','W, or Trim menu, Dynamic Trim Mode','rm43'],['Trim one frame','Hold K, tap J or L','rm43'],['Swap slip and slide','S','rm43'],['Quick trim without the mode','Command-J or Command-L','rm43']],
steps:['Put the playhead near a cut and press T for Trim mode.','Click one side of the edit, or the middle.','Press W.','Trim with J and L, finer with K held.','Press W to leave, then play around the cut with the / key.'],
habits:['Trim the multicam cuts of yesterday this way: it is where late clicks are fixed.','Stop, leave the mode, watch from a few seconds before.'],
practice:`Take five cuts of your scene. Correct two with the mouse and three with Dynamic Trim. Write which felt more precise.`,
done:`you can move a cut by exactly one frame in both directions without touching the mouse.`,
ask:['What does W do?','How do you trim one frame?','What decides whether you ripple or roll?'],
map:['Dynamic Trim',[['Mode',['W','Yellow playhead']],['Speed',['J L','K held: slow','K and tap: frame']],['Operation',['Ripple','Roll','S: slip or slide']]]],
dia:['The keys',drows('J trims backward, K stops, L trims forward',[['Keys',[['J back',3,'--g1'],['K stop',2,'--g4'],['L forward',3,'--g3']]]])],
tool:['Which key?',tool('t10-3','sort',{ask:'Pick the key for the job.',cats:['W','K and tap L','S','Command-L'],items:[
['Enter the mode where J and L trim instead of playing.',0,'Dynamic Trim Mode.'],
['Push the cut exactly one frame later.',1,'K held, one tap.'],
['You are slipping a clip and want to slide it instead.',2,'S toggles between the two.'],
['A fast trim forward without entering any mode.',3,'Quick trim, at normal speed or faster.']]})],
cards:[['W','turns Dynamic Trim on and off.'],['K held and tap J or L','one frame.'],['S in Dynamic Trim','swaps slip and slide.']]},

{now:`Week 9 asked you to record more than one take and to mark the good ones. Today you keep the alternatives inside the timeline until you can decide in context.`,
topics:[
['What a Take Selector is',[['rm42',`“Take Selectors in DaVinci Resolve provide a way for you to manage multiple takes or versions of a particular clip in the Timeline.”`],['rm42',`“They’re ideal for storing multiple useful takes for scenes where you or the client can’t quite decide which one is the best”`]],`One place on the timeline holds several takes; one of them plays. It is different from a multicam clip: angles are the same moment seen from several places, takes are several attempts of the same action.`],
['Create, fill and choose',[['rm42',`“Right-click any clip that’s not a title or generator, and choose Take Selector from the contextual menu.”`],['rm42',`“Drag any clip from the Media Pool into the Take Selector, and it appears “stacked” on top of the original clip in the Timeline.”`],['rm42',`“With this turned on, selecting a take that’s longer or shorter than the current take will ripple the Timeline.”`]],`Click a take to choose it, then close with the X. The Ripple Take button matters when the takes have different lengths: with it off, a longer take covers what comes next and a shorter one leaves a gap.`],
['Decide and clean up',[['rm42',`“right-click that clip in the Timeline and choose Finalize Take from the contextual menu.”`],['rm42',`“for Take Selectors, the composite or grade is applied to the Take Selector itself”`]],`Judge the takes inside the edit, not one after another on their own. Once you have chosen, Finalize Take leaves an ordinary clip. Note the difference with multicam: there each angle can have its own grade, here the takes share one.`]],
docs:[['Open a Take Selector','Right-click the clip in the Timeline, Take Selector','rm42'],['Add a take','Drag it from the Media Pool into the Take Selector','rm42'],['Keep only the chosen take','Right-click the clip, Finalize Take','rm42']],
steps:['Edit the take you think is best.','Open the Take Selector on it and add the other takes.','Turn on Ripple Take.','Try each one, playing from two shots before.','Finalize when sure.'],
habits:['Listen with eyes closed once: a take that sounds true often is the right one.','Choose for the scene, not for the take you found hardest to record.'],
practice:`Record three takes of one line, each with a different intention. Put them in a Take Selector inside a scene and choose. Write two lines on why.`,
done:`you chose by watching the takes in context and finalized the clip.`,
ask:['Takes or angles: what is the difference?','What does Ripple Take change?','Why judge a take inside the edit?'],
map:['Take Selector',[['Holds',['Several takes','One plays']],['Actions',['Add','Choose','Ripple Take','Finalize']],['Not',['Multicam angles']]]],
dia:['One slot, several takes',dchain('Edit a take, add others, choose, finalize',['Best guess on the timeline','Open the Take Selector','Add and compare','Finalize Take'])],
tool:['Which take would you keep?',tool('t10-4','pick',{ask:'The line: “I kept your letter.” The scene is quiet and she has waited a year to say it. My judgement, not a rule.',opts:[
['Take 1: loud and fast','<p>It reads as an accusation. It could work in an argument, but not after a quiet build up.</p>'],
['Take 2: a pause before “letter”','<p>The pause shows that the word costs her something. I would keep this one, then check the length against the next shot.</p>'],
['Take 3: smiling all the way','<p>The smile contradicts the waiting. Useful only if the next scene reveals that she is hiding something.</p>']]})],
cards:[['Take','another attempt of the same action.'],['Ripple Take','the timeline follows the length of the chosen take.'],['Finalize Take','leaves only the chosen clip.']]},

{now:`Multicam in Resolve is only half of the work. The other half is shooting so that the two pictures can be cut together. You already know the 30 degree rule (day 22) and the line of action (day 23); today you apply them to two devices.`,
topics:[
['Place them so that the cut works',[['pur',`~If the camera moves less than 30 degrees between two shots, the edit jumps abruptly. Move it more than 30 degrees, staying on one side of the action.`],['cnt',`“But if you move the camera across the magic line, the subject will instantly switch direction on the screen,”`]],`Two cameras side by side give two nearly equal pictures. Put the second clearly to one side, on the same side of the line, and give it a different shot size: one wide, one close. Then every switch brings something new.`],
['Give both the same clock',[['fio',`“they will play back at the project frame rate by skipping or duplicating frames by default.”`]],`Set the phone to 25 frames per second like the camera and the timeline. Phone recordings can have a frame rate that changes during the clip (my observation from common phones, not a quoted source): check the clip information after importing, and test the sync at the end of a long take, not only at the clap.`],
['The two pictures will not look alike',[['rm41',`“each angle within a multicam clip has its own grade”`]],`Two sensors, two lenses and two ideas of colour. Reduce the difference on set: same white balance setting in kelvin, exposure locked on both, no automatic filters on the phone. What remains you correct angle by angle, with the matching of day 36.`]],
docs:[],
steps:['Camera on the tripod for the wide shot, phone for the close one.','Lock frame rate, white balance, exposure and focus on both.','Check that neither sees the other.','Clap, record the whole scene without stopping.','Clap again at the end of a long take.'],
habits:['Put the better camera on the shot that stays longer on screen.','The second person checks the phone while you check the camera.'],
gaps:['Whether your phone can lock frame rate, white balance and exposure: check in its camera app. Some need a different app.'],
practice:`Film a one minute scene with both devices, positioned as above. Make the multicam clip and check the sync at the start and at the end.`,
done:`the two angles are clearly different, on the same side of the line, and still in sync after one minute.`,
ask:['Why one wide and one close?','Why 25 on the phone too?','Why clap a second time?'],
map:['Two cameras',[['Position',['Over 30 degrees','Same side','Different size']],['Settings',['25 fps','Same kelvin','Locked exposure']],['Sync',['Clap at start','Check at end']]]],
dia:['Top view',svg(150,'A subject, the line of action, and two cameras on the same side at different angles',ln('M20 45H320')+bx(140,20,60,'Subject','--g1')+bx(40,105,90,'Camera, wide','--g3')+bx(210,105,90,'Phone, close','--g2')+ln('M85 105L160 50')+ln('M255 105L185 50')+'<text x="22" y="38">line</text>')],
tool:['Before you press record',tool('t10-5','check',{items:['Both at 25 frames per second','Same white balance in kelvin','Exposure and focus locked on both','More than 30 degrees apart, same side of the line','One wide, one close','Phones in airplane mode, both microphones on','Clap at the start and at the end'],done:'Record.'})],
cards:[['Second camera','a clearly different angle and size.'],['Frame rate of both','the one of the timeline.'],['Check of sync','at the start and at the end.']]},

{now:`Day 6 of week 10. Your story is cataloged, you can use two angles and hold alternative takes. Now you put the whole story on a timeline for the first time.`,
topics:[
['What a first assembly is',[['yale',`Continuity editing: “A system of cutting to maintain continuous and clear narrative action.”`],['vpp',`“Features are not generally shot in story order because in many films, shooting in script order would be overly cumbersome.”`]],`All the scenes, in story order, with the best take of each shot. It is long and rough, and that is correct: its job is to show whether the story can be understood. Rhythm, sound and colour come later.`],
['Let the catalog do the searching',[['rm18b',`“Smart Bins are always dynamically up to date and include whatever new media is added to the Media Pool.”`]],`Open the Smart Bin of scene 1, follow the shot list row by row, then scene 2. Where you doubt between two takes, use a Take Selector and go on: do not stop the assembly to decide.`]],
docs:[],
steps:['New timeline, 25 fps, named assembly_v1.','Scene by scene, shot by shot, in the order of the list.','Multicam scene: one live pass, no fine trimming.','Doubtful takes in a Take Selector.','Watch from start to end without stopping and take notes.'],
habits:['No music and no colour yet: they hide the problems of the story.','Write every problem with its timecode, or add a marker (day 17).'],
practice:`Deliver an export of the assembly, a screenshot of the timeline and five notes: what is unclear, what is too long, what is missing. I will grade it as agreed: order, coverage, continuity and the honesty of your notes.`,
done:`someone who has not read your script can tell you the story after watching.`,
ask:['What is an assembly for?','What did you leave undecided?','Which shot do you need to record again?'],
map:['First assembly',[['Order',['Scenes','Shot list']],['Tools',['Smart Bins','Multicam','Take Selector']],['Not yet',['Fine trim','Music','Colour']]]],
dia:['From catalog to timeline',dchain('Smart Bin, shot list, timeline, notes',['Smart Bin of the scene','Shot list order','Timeline assembly_v1','Watch and note'])],
tool:['Week 10 final check',tool('t10-6','check',{items:['One multicam clip synced and checked','A live switching pass done','Cuts fine trimmed, some with Dynamic Trim','One Take Selector used and finalized','Every scene on the timeline in order','Watched once without stopping','Five notes written'],done:'Week 10 is ready to send for grading.'})],
cards:[['Assembly','all the scenes in order, rough and long.'],['Its job','to show whether the story is understandable.'],['Doubt between takes','Take Selector, and go on.']]}
]);
