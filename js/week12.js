// Week 12 (days 67-72): transitions, transform, compositing, speed, keyframes, effects on the Edit page.
{const M=(ch,file)=>['Blackmagic Design, DaVinci Resolve 18 Reference Manual, '+ch+' (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/'+file+'.pdf','Manufacturer, v18'];
Object.assign(SR,{
rm37:M('chapter 37, Using the Inspector in the Edit Page','DR18-RM05-Edit'),
rm46:M('chapter 46, Editing, Adding, and Copying Effects and Filters','DR18-RM06-EditingEffectsAndTransitions'),
rm47:M('chapter 47, Using Transitions','DR18-RM06-EditingEffectsAndTransitions'),
rm50:M('chapter 50, Compositing and Transforms in the Timeline','DR18-RM06-EditingEffectsAndTransitions'),
rm51:M('chapter 51, Speed Effects','DR18-RM06-EditingEffectsAndTransitions'),
rm53:M('chapter 53, Keyframing Effects in the Edit Page','DR18-RM06-EditingEffectsAndTransitions'),
rm164:M('chapter 164, Resolve FX Transform (Video Collage)','DR18-RM12-ResolveFXOverview')
});}

const rng=(k,label,min,max,v,step)=>'<label>'+label+'<input data-k="'+k+'" type="range" min="'+min+'" max="'+max+'" value="'+v+'"'+(step?' step="'+step+'"':'')+'></label>';
const val=(el,k)=>+el.querySelector('[data-k="'+k+'"]').value;

/* is there enough spare material for a transition? */
XT.handles=el=>{
 el.innerHTML=rng('d','Transition length (frames)',2,50,24,2)+rng('a','Spare frames of A after its Out',0,40,20)+rng('b','Spare frames of B before its In',0,40,6)
  +'<label>Alignment<select data-k="al"><option value="c">Center on Edit</option><option value="s">Start on Edit</option><option value="e">End on Edit</option></select></label><div data-o aria-live="polite"></div>';
 const f=()=>{const d=val(el,'d'),al=el.querySelector('select').value,na=al==='c'?d/2:al==='s'?d:0,nb=d-na,a=val(el,'a'),b=val(el,'b'),ok=a>=na&&b>=nb;
  el.querySelector('[data-o]').innerHTML='<div class="mute">A: needs '+na+', has '+a+'</div>'+bar([['A after the cut',Math.max(a,1),a<na]])+'<div class="mute">B: needs '+nb+', has '+b+'</div>'+bar([['B before the cut',Math.max(b,1),b<nb]])
   +'<p><span class="big">'+(ok?'It fits':'Not enough handles')+'</span><br>'+(d/25).toFixed(2)+' s at 25 fps. '+(ok?'':'Trim the clips, choose another alignment or shorten the transition.')+'</p>'};
 el.oninput=f;el.onchange=f;f()};

/* zoom and position, with the real pixels that remain */
XT.frame=el=>{
 el.innerHTML=rng('z','Zoom',0.5,3,1,0.05)+rng('x','Position X',-50,50,0)+rng('y','Position Y',-30,30,0)
  +'<label>Source<select data-k="src"><option value="3840">4K clip, 3840 wide</option><option value="1920">HD clip, 1920 wide</option></select></label><div data-o aria-live="polite"></div>';
 const f=()=>{const z=val(el,'z'),x=val(el,'x'),y=val(el,'y'),w=+el.querySelector('select').value,used=Math.round(w/Math.max(z,1));
  el.querySelector('[data-o]').innerHTML=svg(190,'The frame of a 1920 timeline and the zoomed clip behind it','<rect x="'+(170-150*z+x*3)+'" y="'+(95-84*z-y*3)+'" width="'+300*z+'" height="'+168*z+'" style="fill:var(--line);stroke:var(--g2);stroke-width:2"/><circle cx="'+(170+x*3)+'" cy="'+(95-y*3)+'" r="'+18*z+'" style="fill:var(--g1)"/><rect x="20" y="11" width="300" height="168" style="fill:none;stroke:var(--g4);stroke-width:3"/>')
   +'<p>On a 1920 wide timeline the screen shows <b>'+used+'</b> pixels of the source width. '+(used>=1920?'No enlargement of real pixels.':'<b>Fewer than 1920: the picture is being enlarged and softens.</b>')+(z<1?' The clip no longer covers the frame: black shows around it.':'')+'</p>'};
 el.oninput=f;el.onchange=f;f()};

/* composite modes computed on two gradients */
XT.blend=el=>{
 const M={Normal:(t,b)=>t,Add:(t,b)=>Math.min(1,t+b),Multiply:(t,b)=>t*b,Screen:(t,b)=>1-(1-t)*(1-b),Overlay:(t,b)=>b>.5?1-(1-t)*(1-b)*2:2*t*b,Darken:Math.min,Lighten:Math.max,Difference:(t,b)=>Math.abs(t-b)};
 const S={Normal:'The top clip hides the bottom one. Use Opacity to see through.',Add:'Black adds nothing, light parts burn out.',Multiply:'Black stays black, white leaves the other picture unchanged.',Screen:'The inverse of Multiply: black disappears, light stays.',Overlay:'Dark parts of the bottom are multiplied, light parts are screened.',Darken:'The darker value wins.',Lighten:'The lighter value wins.',Difference:'Equal pixels become black: a test for two versions of one picture.'};
 el.innerHTML='<label>Composite Mode<select data-k="m">'+Object.keys(M).map(k=>'<option>'+k+'</option>').join('')+'</select></label>'+rng('o','Opacity of the top clip (%)',0,100,100)+'<canvas width="300" height="150" style="max-width:100%;border-radius:8px" role="img" aria-label="Result of the two layers"></canvas><p class="mute">Bottom: a gradient from black (left) to white (right). Top: a gradient from black (up) to white (down).</p><div data-o aria-live="polite"></div>';
 const f=()=>{const m=el.querySelector('select').value,o=val(el,'o')/100,g=el.querySelector('canvas').getContext('2d'),img=g.createImageData(300,150);
  for(let y=0;y<150;y++)for(let x=0;x<300;x++){const b=x/299,t=y/149,v=Math.round(255*(b+(M[m](t,b)-b)*o)),i=(y*300+x)*4;img.data[i]=img.data[i+1]=img.data[i+2]=v;img.data[i+3]=255}
  g.putImageData(img,0,0);el.querySelector('[data-o]').innerHTML='<p><b>'+m+':</b> '+S[m]+'</p>'};
 el.oninput=f;el.onchange=f;f()};

/* which source frames a speed change shows */
XT.speed=el=>{
 el.innerHTML='<label>Frame rate of the clip<select data-k="f"><option value="25">25 fps</option><option value="50">50 fps</option></select></label>'+rng('s','Speed (%)',25,200,50,5)+'<div data-o aria-live="polite"></div>';
 const f=()=>{const fr=+el.querySelector('select').value,s=val(el,'s')/100,step=fr*s/25,seq=[...Array(12)].map((_,i)=>Math.floor(i*step+1e-9)+1),dup=seq.length-new Set(seq).size,skip=seq[11]-new Set(seq).size;
  el.querySelector('[data-o]').innerHTML='<p>Source frame shown on each of the first 12 timeline frames (Nearest):</p><p><b>'+seq.join(' · ')+'</b></p><p>'+(dup?'<b>Frames are repeated:</b> the movement steps.':skip>0?'Frames are skipped, none repeated.':'Every source frame once: the smoothest case.')+' A 4 s piece of source lasts '+(4/s).toFixed(1)+' s.</p>'};
 el.oninput=f;el.onchange=f;f()};

/* linear against eased keyframes */
XT.ease=el=>{
 const C={'Linear':t=>t,'Slow start':t=>t*t*(2-t),'Slow stop':t=>t+t*t-t*t*t,'Slow start and stop':t=>t*t*(3-2*t)};
 let k='Linear';
 el.innerHTML='<div class="row">'+Object.keys(C).map(n=>'<button data-c="'+n+'">'+n+'</button>').join('')+'</div>'+rng('t','Time between the two keyframes (%)',0,100,25)+'<div data-o aria-live="polite"></div>'
  +'<p class="mute">In Resolve you set Ease In, Ease Out or Ease In and Out on each keyframe. Which one you need depends on the keyframe you are on: check the result in the Curve Editor.</p>';
 const f=()=>{const t=val(el,'t')/100,v=C[k](t);let d='';for(let i=0;i<=50;i++){const x=i/50;d+=(i?'L':'M')+(20+x*300)+' '+(130-C[k](x)*110)}
  el.querySelectorAll('[data-c]').forEach(b=>{b.className=b.dataset.c===k?'pri':'';b.setAttribute('aria-pressed',b.dataset.c===k)});
  el.querySelector('[data-o]').innerHTML=svg(175,'Curve of the value over time',ln('M20 20V130H320')+'<path d="'+d+'" fill="none" style="stroke:var(--g1);stroke-width:3"/><circle cx="'+(20+t*300)+'" cy="'+(130-v*110)+'" r="6" style="fill:var(--g4)"/><circle cx="'+(20+v*300)+'" cy="155" r="10" style="fill:var(--g2)"/>'+ln('M20 155H320'))
   +'<p>At '+Math.round(t*100)+'% of the time the object is at '+Math.round(v*100)+'% of the way.</p>'};
 el.oninput=f;el.onclick=e=>{const b=e.target.closest('[data-c]');if(b){k=b.dataset.c;f()}};f()};

fullWeek(12,[
{now:`Week 11 was about where clips go. This week is about what the picture does: how one image gives way to the next, how it is framed, mixed, slowed and animated. You start with transitions.`,
topics:[
['A transition says something, a cut says nothing',[['rm47',`“Transitions are applied at edit points, and appear as editable objects in the Timeline.”`],['rm47',`“A dissolve in the visual language of film generally denotes a passage of time or place.”`]],`The straight cut is the normal way to change shot, and you have used it for ten weeks. A dissolve asks the viewer to notice the change. Use it when time or place change and the story needs you to say so. Between two shots of the same conversation it reads as a mistake.`],
['Handles: the hidden material a transition needs',[['rm47',`“If there is no overlap between the heads and tails of the two clips, you may not be able to add a transition where you want.”`],['rm47',`“You can automatically trim the incoming and outgoing sides of each selected edit point to create the overlap needed for adding the standard transition.”`]],`During a dissolve both shots are on screen. A needs picture after its Out, B needs picture before its In: these spare frames are the handles (code di sicurezza). For a centred transition of 1 s at 25 fps, each side needs about half: 12 or 13 frames (my arithmetic). This is why you start recording early and stop late.`],
['Add, align, change',[['rm47',`“press Command-T (Timeline > Add Transition) to add the standard transition.”`],['rm47',`“Your choices are “Start on Edit,” “Center on Edit,” and “End on Edit.””`],['rm47',`“Video: A simple linear dissolve; the outgoing clip fades out as the incoming clip fades in.”`]],`Ctrl T (Command T on Mac) adds the standard transition, one second unless you change it in the User Preferences. Double click it to open the Inspector: length, alignment, style, ease. Option (Alt) T adds only the video one, Shift T only the sound crossfade.`]],
docs:[['Add the standard transition','Select the edit point, Command (Ctrl) T','rm47'],['Video only, or audio only','Option (Alt) T, or Shift T','rm47'],['Change its length','Double click and use the Inspector, or drag its edge','rm47'],['Remove it','Select it, Delete','rm47']],
steps:['Pick a cut where both clips were trimmed well inside the recording.','Add a Cross Dissolve.','Try the three alignments.','Try one on a clip used from its very first frame and read the message.','Delete all but the ones you can justify.'],
habits:['Name the reason for each transition. No reason, straight cut.','One family of transitions in one film.'],
practice:`Put one dissolve where time passes in your story and one fade to black at the end. Play both with sound. Remove them and compare.`,
done:`you can explain what each transition tells the viewer, and you know why one can refuse to be added.`,
ask:['What are handles?','Why does a dissolve need them on both sides?','When is a dissolve the wrong choice?'],
map:['Transitions',[['Meaning',['Time passes','Place changes']],['Needs',['Handles of A','Handles of B']],['Control',['Length','Alignment','Style','Ease']]]],
dia:['Two shots at once',drows('During the dissolve the tail of A and the head of B overlap',[['A',[['used part of A',6,'--g1'],['handle',2,'--g4'],['',4,'gap']]],['B',[['',5,'gap'],['handle',1,'--g4'],['used part of B',6,'--g2']]]])],
tool:['Will the transition fit?',tool('t12-1','handles',{})],
cards:[['Handles','spare frames beyond the cut, needed by a transition.'],['Command (Ctrl) T','adds the standard transition.'],['Dissolve','usually a passage of time or place.']]},

{now:`Today you change the framing after the shoot: enlarge, move, rotate, crop. It is useful and it has a price in pixels, which you will learn to calculate.`,
topics:[
['The Transform controls',[['rm50',`“Zoom X and Y: Allows you to blow the image up or shrink it down. The X and Y parameters can be linked to lock the aspect ratio of the image”`],['rm50',`“Position X and Y: Moves the image within the frame, allowing pan and scan adjustments to be made.”`],['rm50',`“Anchor Point X and Y: Defines the coordinate on that clip about which all transforms are centered.”`]],`They are in the Video panel of the Inspector. Keep X and Y linked, or faces get wider or taller. The anchor point is the pin around which the picture grows and turns: move it to a face and the zoom goes towards the face.`],
['What zooming costs',[['rm50',`“the final resolution correctly uses the cleanest geometric transformation based on the maximum resolution available to each source clip.”`]],`Resolve starts from the original file, not from the reduced picture you see. A 4K clip is 3840 pixels wide and a Full HD timeline 1920: you can zoom up to 2 and still have one real pixel for each pixel of the screen. An HD clip on the same timeline has nothing to spare: every zoom above 1 invents pixels (arithmetic from the two sizes).`],
['Crop, Dynamic Zoom, and what is Studio',[['rm37',`“Cropping a clip creates transparency so that whatever is underneath shows through.”`],['rm50',`“In this mode, the green box shows the starting size and position of the animated transform, while the red box shows the ending size and position of the animated transform.”`],['rm37',`“Smart Reframe (Studio Version Only)”`]],`Crop cuts the edges away and lets the track below appear: tomorrow you use it. Dynamic Zoom makes a slow push or a pan with two boxes, green at the start and red at the end. <b>[STUDIO-ONLY]</b> Smart Reframe: in the free version you reframe by hand with Zoom and Position.`]],
docs:[['Zoom, move, rotate','Inspector, Video, Transform','rm37'],['Cut the edges','Inspector, Video, Cropping','rm37'],['Slow push or pan','Turn on Dynamic Zoom, drag the green and red boxes','rm50'],['Reset a group','Reset button at the right of its title','rm37']],
steps:['Zoom a 4K clip to 1.4 and move the face to a third of the frame.','Compare with an HD clip at the same zoom, full screen.','Turn on Dynamic Zoom and make a slow push.','Press Swap and watch the reverse.','Reset and keep only the version you prefer.'],
habits:['Reframe to repair a composition or to make a second shot size, not to hide that you were undecided.','Check focus at 100 per cent after a zoom.'],
practice:`From one 4K shot make a wide and a closer version and cut between them. Say if the cut works, and why (think of shot size and of the 30 degree rule).`,
done:`you know how far each of your clips can be enlarged without loss of real pixels.`,
ask:['Why can a 4K clip be zoomed to 2 on a Full HD timeline?','What does the anchor point do?','Which reframing tool needs Studio?'],
map:['Framing',[['Transform',['Zoom','Position','Rotation','Anchor']],['Edges',['Crop','Softness']],['Motion',['Dynamic Zoom: green to red']],['Limit',['Source pixels']]]],
dia:['Room to zoom',drows('A 4K frame holds twice the width of a full HD frame',[['4K clip',[['3840 pixels',8,'--g1']]],['Timeline',[['1920 pixels',4,'--g4'],['',4,'gap']]]])],
tool:['Zoom, position and real pixels',tool('t12-2','frame',{})],
cards:[['Zoom limit, 4K on HD','2, before pixels are enlarged.'],['Dynamic Zoom','green box is the start, red is the end.'],['Smart Reframe','Studio only.']]},

{now:`Until now the upper track simply hid the lower one. Today both can be seen: through transparency, through a composite mode, or side by side.`,
topics:[
['Opacity and composite modes',[['rm50',`“Composite modes are effects that use various mathematical operations to combine one superimposed clip with another”`],['rm50',`“black pixels have a value of 0, white pixels have a value of 1”`],['rm50',`“All composite modes interact with the Opacity slider”`]],`Put the second clip on V2. Opacity makes it see-through. A composite mode does a sum between the two pictures, pixel by pixel. With black 0 and white 1 you can predict it: multiply by 0 gives 0, by 1 gives the same value.`],
['Three families you will use',[['rm50',`“black areas of either image are preserved (0 * n = 0) while white areas of either image have no effect on the output image (1 * n = n).”`],['rm50',`“Screen is the inverse of Multiply, as it preserves the lightest parts of both images”`],['rm50',`“Overlay combines useful aspects of both the Screen and Multiply composite modes”`]],`<b>Darken</b> (Multiply): the white of the top layer disappears, good for dark writing on white paper. <b>Lighten</b> (Screen): the black disappears, good for light leaks, dust, smoke filmed on black. <b>Contrast</b> (Overlay): grain or texture over a picture. Your black cloth is useful with the second family.`],
['Split screen and picture in picture',[['rm164',`“Video Collage is designed to make it easier to create grid-based layouts of multiple video layers to create different kinds of split-screen effects”`],['rm37',`“Cropping a clip creates transparency so that whatever is underneath shows through.”`]],`By hand: two tracks, crop each to half and move it into place. With more pictures, the Video Collage effect builds the grid. The Studio list does not name Video Collage: that is an absence in a list, not a promise, so check that yours shows no Studio badge or watermark. A small picture inside a big one is just Zoom and Position on V2.`]],
docs:[['Mix two clips','Upper clip, Inspector, Composite Mode','rm50'],['Make it see-through','Inspector, Opacity','rm50'],['Two pictures side by side','Crop and Position on two tracks, or Effects, Video Collage','rm164']],
steps:['Put a clip on V1 and another on V2.','Lower the opacity to 50.','Try Multiply, Screen, Overlay, then set Normal.','Film a lamp or some steam in front of the black cloth and put it over a shot with Screen.','Build a two-part split screen by cropping.'],
habits:['A composite must serve the story or it distracts.','Name tracks: V2 overlay.'],
practice:`Make one split screen of two actions that happen at the same time in your story, or a phone call with both people. Then one light or steam overlay with Screen.`,
done:`you can choose a mode by asking which parts of the top picture should disappear.`,
ask:['Which mode makes black disappear?','Which makes white disappear?','Why does Difference help compare two versions?'],
map:['Mixing layers',[['Opacity',['See-through']],['Darken',['Multiply','White disappears']],['Lighten',['Screen','Add','Black disappears']],['Layout',['Crop','Position','Video Collage']]]],
dia:['Top and bottom',dchain('Two tracks give one picture',['V2: the top clip','Composite Mode and Opacity decide the sum','V1: the bottom clip','One picture in the viewer'])],
tool:['Composite modes on two gradients',tool('t12-3','blend',{})],
cards:[['Screen','black disappears, light stays.'],['Multiply','white disappears, dark stays.'],['Split screen by hand','crop and position on two tracks.']]},

{now:`Speed is a storytelling tool: a slow gesture, a quick passage of time, a frozen instant. On day 65 you reinterpreted a 50 fps clip. Today you use the speed controls, and you see which frames are really shown.`,
topics:[
['Constant speed and freeze',[['rm51',`“Changes the speed of the selected clip by whatever percentage, frame rate, or duration you like.”`],['rm51',`“position the playhead over the frame you want to be the freeze frame, and choose Clip > Freeze Frame, or press Shift-R.”`],['rm51',`“If you want the speed change you’re about to make to ripple the Timeline”`]],`Right click, Change Clip Speed. Decide whether the rest of the timeline should move (Ripple Sequence). A slower clip is longer: without ripple you see less of the action in the same slot.`],
['Variable speed: the retime controls',[['rm51',`“Select a clip, and choose Clip > Retime Controls (Command-R).”`],['rm51',`“audio that accompanies variable speed effects will be muted.”`],['rm51',`“five speed segments that start at 10% and increase progressively to 30%, 50%, 70%, and then 90%.”`]],`Ctrl R (Command R) shows a bar above the clip. Add speed points and give each segment its own speed: normal, slow on the action, normal again. A speed ramp makes the change gradual. Plan new sound, because the clip’s own audio goes silent.`],
['How missing frames are made',[['rm51',`“Nearest: The most processor efficient and least sophisticated method of processing; frames are either dropped for fast motion, or duplicated for slow motion.”`],['rm51',`“Frame Blend: Also processor efficient, but can produce smoother results”`],['rm51',`“two moving elements crossing in different directions or unpredictable camera movement can cause unwanted artifacts.”`]],`A 25 fps clip at half speed has only half the pictures needed. Retime Process, in the Inspector, decides what fills the gap: repeat (Nearest), mix neighbours (Frame Blend) or invent new frames (Optical Flow, the best when motion is simple, strange shapes when it is not). A 50 fps clip at half speed needs nothing invented. The Studio list marks Speed Warp, not Optical Flow.`]],
docs:[['Change speed','Right click, Change Clip Speed','rm51'],['Variable speed','Clip, Retime Controls, Command (Ctrl) R','rm51'],['Freeze a frame','Clip, Freeze Frame, Shift R','rm51'],['Choose the method','Inspector, Retime and Scaling, Retime Process','rm51']],
steps:['Set a 25 fps clip to 50 per cent and watch a moving hand.','Change the Retime Process and compare.','Do the same with a 50 fps clip.','Make a ramp on one gesture.','Freeze the last frame of a shot.'],
habits:['Decide slow motion before shooting and record 50 fps for it.','Slow one moment, not the whole scene.'],
practice:`Make one gesture of your story slow with a ramp in and out. Export it twice, with Nearest and with Optical Flow, and write which you keep and why.`,
done:`you can say, for a clip and a speed, whether frames are repeated, skipped or all used once.`,
ask:['Why is 50 fps at 50 per cent smoother than 25 fps at 50 per cent?','What happens to the sound in a variable speed effect?','When does Optical Flow fail?'],
map:['Speed',[['Constant',['Change Clip Speed','Freeze','Reverse']],['Variable',['Retime Controls','Ramp']],['Frames',['Nearest','Frame Blend','Optical Flow']]]],
dia:['Half speed',drows('At half speed each source frame of a 25 fps clip fills two timeline frames',[['25 fps',[['1',2,'--g1'],['2',2,'--g2'],['3',2,'--g3']]],['50 fps',[['1',1,'--g1'],['2',1,'--g2'],['3',1,'--g3'],['4',1,'--g1'],['5',1,'--g2'],['6',1,'--g3']]]])],
tool:['Which frames are shown?',tool('t12-4','speed',{})],
cards:[['Command (Ctrl) R','Retime Controls.'],['Nearest','repeats or drops frames.'],['Optical Flow','invents frames from the motion.']]},

{now:`Yesterday the speed changed along the clip. The same idea works for almost any setting: you fix a value at one moment and another value later, and Resolve fills the way between.`,
topics:[
['Two keyframes make a movement',[['rm53',`“Most parameters in the Inspector of the Edit page can be keyframed, in order to create animated effects”`],['rm53',`“It takes two keyframes at minimum to create an animated effect.”`],['rm53',`“Once you’ve added at least one keyframe to a parameter, all other adjustments you make to parameters in the Inspector”`]],`A keyframe (fotogramma chiave) is a value pinned to a frame. Click the diamond next to Zoom at the start, move the playhead, change the zoom: the second keyframe appears by itself. Orange diamond: you are on a keyframe.`],
['The shape of the movement',[['rm53',`“Eased keyframes create animated changes that begin slowly and accelerate to full speed, or slow down gradually to decelerate to a stop.”`],['rm53',`“right-click the orange keyframe button and choose Ease In, Ease Out, or Ease In and Out”`]],`Linear moves at one speed and stops dead, like a machine. A real camera or hand starts and stops softly: that is ease. Choose it on the keyframe itself.`],
['See and edit them on the timeline',[['rm53',`“that clip displays a pair of small buttons at the far right of its name bar in the Timeline, a Curve button and a Keyframe button.”`],['rm53',`“a motion path appears when you turn on the onscreen transform controls”`]],`The Keyframe button opens a track where you can slide keyframes to change the timing. The Curve button shows the value as a line: the steeper the line, the faster the change. A keyframed position draws its path on the viewer.`]],
docs:[['Set a keyframe','Diamond button next to the setting','rm53'],['Jump between keyframes','The two arrows by the diamond, or the bracket keys','rm53'],['Soften a movement','Right click the orange diamond, Ease In and Out','rm53'],['Open the curves','Clip, Show Curve Editor, Shift C','rm53']],
steps:['Animate Zoom from 1.00 to 1.15 over a whole shot.','Watch it linear, then eased.','Animate Position to follow a face.','Open the curve editor and move one keyframe.','Reset and redo with half the movement.'],
habits:['A movement that the viewer notices is usually too big or too fast.','Two keyframes first; add a third only if needed.'],
practice:`Give one still shot of your story a slow eased push towards the thing that matters. Then animate the opacity of a title or overlay in and out.`,
done:`the movement starts and stops softly and you can change its duration without redoing it.`,
ask:['Why are two keyframes needed?','What does ease change?','What does a steep curve mean?'],
map:['Keyframes',[['Set',['Inspector diamond','Second is automatic']],['Shape',['Linear','Ease In','Ease Out']],['Edit',['Keyframe track','Curve editor','Motion path']]]],
dia:['Two values in time',dchain('A value at the start, a value later, the frames between',['Keyframe 1: Zoom 1.00','Resolve computes every frame between','Keyframe 2: Zoom 1.15','Ease decides how it starts and stops'])],
tool:['Linear or eased?',tool('t12-5','ease',{})],
cards:[['Minimum keyframes','two.'],['Ease In and Out','soft start and soft stop.'],['Curve editor','Shift C.']]},

{now:`Day 6 of week 12. One last family: effects from the library, and the adjustment clip that applies them to many shots at once. Then you use each tool of the week once, for a reason.`,
topics:[
['Filters and their order',[['rm46',`“All effects that you can add to your edit, including filters, transitions, titles, and generators, are found in the Effects panel.”`],['rm46',`“To rearrange the order of multiple video filters applied to a clip: Click the move up or move down buttons in any filter’s title bar”`]],`Drag a filter on a clip, adjust it in the Effects tab of the Inspector, switch it off to compare. Two filters work in the order shown, so changing the order can change the picture.`],
['One change, many clips',[['rm46',`“any filters or other effects that are applied to the Adjustment clip are also applied to all clips underneath it.”`],['rm46',`“choose Edit > Paste Attributes (Option-V)”`],['rm46',`“creates an entirely new media file that replaces the original clip on the Timeline.”`]],`An adjustment clip on the top track changes everything below it, and you remove it in one move. Paste Attributes copies chosen settings from one clip to others. Render in Place turns a heavy clip into a new light file, and Decompose to Original brings the settings back.`],
['What the free version does not have',[['std',`~The list of differences marks many Resolve FX as Studio, among them Film Grain, Lens Blur, Lens Flare, Motion Blur, Noise Reduction, Sharpen, Soften and Sharpen, and Stylize.`]],`<b>[STUDIO-ONLY]</b> these effects. You can often find them in the library anyway: a watermark or a Studio badge tells you. Free alternatives come in the color weeks (blur and sharpen palettes, week 18).`]],
docs:[['Apply an effect','Drag it from the Effects Library onto the clip','rm46'],['One effect on many clips','Effects, Adjustment Clip, on the track above','rm46'],['Copy settings','Command (Ctrl) C, then Option (Alt) V','rm46'],['Bake a heavy clip','Right click, Render in Place','rm46']],
steps:['Add one filter and switch it off and on.','Put an adjustment clip over three shots and reframe them all a little.','Paste the Transform settings of one shot to another.','Render in Place one retimed clip, then decompose it.','Remove every effect that has no purpose.'],
habits:['Write on the timeline, with a marker, why an effect is there.','Effects after the cut is stable.'],
practice:`Assignment: a sequence of 30 to 45 seconds that uses once each: a transition, a reframing, a two-layer composite or split screen, a speed change, a keyframed movement and an adjustment clip. Deliver the export, a timeline screenshot and one line of reason per effect. I grade the reasons first.`,
done:`each of the six tools appears once and you can defend it.`,
ask:['Which effect would you remove first, and why?','When is an adjustment clip better than Paste Attributes?','Which effects of the list are Studio?'],
map:['Effects',[['Where',['Effects Library','Inspector']],['Many clips',['Adjustment clip','Paste Attributes']],['Performance',['Render in Place']],['Limit',['Studio Resolve FX']]]],
dia:['An adjustment clip',drows('One clip on the upper track changes the three below',[['V2',[['adjustment clip',9,'--g4']]],['V1',[['A',3,'--g1'],['B',3,'--g2'],['C',3,'--g3']]]])],
tool:['Week 12 final check',tool('t12-6','check',{items:['One transition with its reason','One reframing checked for pixels','One composite or split screen','One speed change with the method chosen','One eased keyframed movement','One adjustment clip','No Studio effect or watermark','Exported and watched once'],done:'Week 12 is ready to send for grading.'})],
cards:[['Adjustment clip','its effects apply to everything below.'],['Option (Alt) V','Paste Attributes.'],['Studio effects','for example Film Grain and Noise Reduction.']]}
]);
