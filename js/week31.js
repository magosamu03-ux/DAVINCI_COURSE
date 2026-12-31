// Week 31 (days 181-186), the sample week. Kept in its own scope.
const WEEK31=(()=>{
/*DATA*/
Object.assign(SR,{
sn:[`R. Sharman, Moving Pictures, chapter on narrative`,`https://pressbooks.ccconline.org/moving-pictures/?p=43`,`University textbook`],
bor:[`David Bordwell (film scholar), Hitchcock, Lessing, and the bomb under the table`,`https://www.davidbordwell.net/blog/2013/11/29/hitchcock-lessing-and-the-bomb-under-the-table/`,`Film scholar`],
stg:[`Frame.io workflow guide, editing stages`,`https://workflow.frame.io/guide/editing-stages`,`Industry guide`]});

const DAY={
1:{
now:`You have shot your short film and catalogued the footage. Now you have many clips and no film. This week you turn footage into a story. Today's question: what does the viewer need in order to follow someone?`,
topics:[
['The engine of a story',[['sn',`“A protagonist pursuing a goal confronted by obstacles.”`],['sn',`“The antagonist's role is to stop the hero from reaching their goal.”`]],`If you cannot name who wants what and what is in the way, no edit will fix the film. These three words are your test for every shot: does it show the person, the goal or the obstacle?`],
['Three acts',[['sn',`Act one “introduces the protagonist, sets up their world, and clarifies the goal they'll be pursuing for the rest of the story.”`],['sn',`~In act two the protagonist confronts obstacles one after another, and the stakes typically “get higher every time.”`],['sn',`Act three is “all about our protagonist rallying to overcome that last obstacle.”`]],`The structure answers three viewer questions in order: who is this and what do they want, what stands in the way, do they get there. Even a two-minute film can be read this way.`],
['What happens and what it is about',[['sn',`“it's important to distinguish between a plot – what happens in a film – and a theme”`]],`Plot is the chain of events, theme is the idea under them. "A man looks for his keys" is plot. "He is not ready to leave" could be the theme. When two shots are equally good, the theme helps you choose.`],
['Leaving things out',[['sh',`“ellipsis, an edit that slices out time or events we don't need to see to follow the story.”`]],`You do not show every step to the door. If the viewer can fill the gap, the cut is free. This is often where a slow film gets shorter without losing anything.`]],
docs:[['Keep a previous version','Duplicate your timeline before big changes','bm'],['First pass','The first timeline is called the rough cut','bm']],
steps:['Watch all your selects once without cutting.','Create a timeline named short_v01_story.','Add the shots in story order and drop a marker (M) where each act begins.'],
habits:['Write the story in three sentences before touching the timeline, one per act.','Write each shot on a paper card and try orders on a table first.'],
gaps:['The distinction between "story" and "plot" used in film studies, and cause and effect in narrative (usually taught from Bordwell and Thompson, Film Art): I did not read a passage, so I do not teach it here.'],
practice:`Write the three sentences of your short (one per act). Then build <b>short_v01_story</b> with only the shots that serve one of them.`,
done:`you can point at any shot and say which act it serves and why.`,
ask:['Who is your protagonist, what do they want and what stops them?','What is your plot and what is your theme?','Name one moment you can skip with an ellipsis, and why the viewer will still follow.']},
2:{
now:`You have an order of events. Today you decide how fast they arrive. The same shots in the same order can feel calm or urgent.`,
topics:[
['Pace serves the story',[['bm',`“The real artistry of editing is achieved in the pacing of the clips you assembled in the timeline.”`],['sh',`“I mean the pace of the finished film, how the edits speed up or slow down to serve the story”`]],`There is no best speed. Ask what the character feels at that point of the story, and whether the viewer should have time to think.`],
['Rhythm is perceived',[['yale',`Rhythm: “The perceived rate and regularity of sounds, series of shots, and movements within the shots.”`]],`Cuts are only one ingredient. A long shot with fast movement and loud sound can feel quicker than three short still ones. So judge rhythm by playing the film with sound, not by looking at clip lengths.`],
['Time to read',[['sh',`“there's a scientific term for how long it takes us to register visual information: the content curve.”`]],`A new or complex picture needs more time than a simple or familiar one. If you cut before it is read you create confusion, which can be useful only when you want it.`],
['Montage as feeling',[['sh',`~Eisenstein's Odessa Steps sequence is described as “A collage of moving images designed to create an emotional effect rather than a logical narrative sequence.”`]],`Soviet montage used the collision of images to produce a reaction. It is one school. Continuity editing, which you practised in week 4, aims at the opposite: a smooth story where the cut goes unnoticed.`]],
docs:[['Trim edit mode','T: trims ripple the timeline','bm'],['Keep the slower version','Duplicate the timeline before speeding up','bm']],
steps:['Duplicate short_v01_story as short_v02_pace.','Mark the most tense moment of the film with a marker.','Shorten the shots as you approach it and leave longer ones after it.'],
habits:['Watch once without looking at the timeline and note where your attention drops.','Change pace for a reason you can say in one sentence.'],
gaps:['Eisenstein\'s five methods of montage (metric, rhythmic, tonal, overtonal, intellectual): I found only a student summary, so they are not part of the lesson until I read a textbook or Eisenstein\'s own essay.','Murch\'s theory linking cuts to blinking: not read.'],
practice:`Make two pacing versions of one minute: one even, one that accelerates towards your tense moment. Watch both a day apart.`,
done:`you can say which version you keep and what it does to the viewer.`,
ask:['Why can two shots of equal length feel different in speed?','What does Soviet montage aim for, compared with continuity editing?','Where in your film should the viewer have time to think?']},
3:{
now:`Creative editing means trying things that may fail. Today you learn to try without losing what already works.`,
topics:[
['Versions protect your freedom',[['bm',`“it's a good idea to duplicate your timeline so you can return to a previous version if necessary.”`]],`If the old version is safe, you can make a radical cut. Without it you protect every shot, and the edit stays timid.`],
['Stages of an edit',[['stg',`“The assembly edit is usually very close to the script and includes every line and piece of action that was shot.”`],['bm',`“The first pass at developing a timeline is called the rough cut.”`],['stg',`~The fine cut is a later version, shown to producers and others involved in the production.`]],`The stages are a way to work from large to small. First everything, then structure, then detail. Polishing a cut in a scene that may be removed wastes time. The two sources divide the early stages slightly differently, which is normal: the names are habits of the trade.`],
['Markers as notes',[['bm',`“You can use markers to annotate clips in the source, identify a specific time in the timeline, or label a range of time.”`]],`A note placed on the exact frame replaces "somewhere near the middle". Write what is wrong, then fix it later in one pass.`],
['Your files stay whole',[['bm',`“DaVinci Resolve is completely non-destructive; it simply links to the unaltered files”`]],`Ten timeline versions do not make ten copies of the video. They are ten different lists of instructions that point to the same files.`]],
docs:[['New version','Duplicate the timeline','bm'],['Note on a frame','Marker','bm'],['Backup of the decisions','Export Project (.drp), no media','bm']],
steps:['In the Media Pool right-click the timeline, Duplicate Timeline, and rename it with number and intention: short_v03_no_opening.','Press M to add a marker; press M again on it to write a note.','Keep old versions in a bin called OLD.'],
habits:['One version, one idea.','Write in a text file what each version tried and what you decided.'],
gaps:['Timeline versions are explained on day 74 and the Take Selector on day 57: here you only use them.'],
practice:`Create three versions of your short: one without the first shot, one that starts from the middle of act two, one 20% shorter.`,
done:`all three play from start to end and your notes say what each one teaches you.`,
ask:['Why does keeping versions make you braver?','What is the difference between a rough cut and a fine cut?','Why do ten versions not take ten times the disk space of your videos?']},
4:{
now:`Today is the heart of the week. You cut the same scene twice and the viewer lives two different films, because you change what they know and when.`,
topics:[
['Meaning comes from the pair',[['sh',`“He had a hunch that the power of cinema was not found in any one shot, but in the juxtaposition of shots.”`],['sh',`~In Kuleshov's experiment the same actor's face seemed hungry, sad or longing depending on the image placed before it.`]],`An actor's neutral look is raw material. What it "means" is decided by the neighbour you give it. So when a performance feels wrong, try changing the shot next to it before reshooting.`],
['Surprise or suspense',[['bor',`Hitchcock, on a bomb the audience does not know about: “we have given the public fifteen seconds of surprise at the moment of the explosion.”`],['bor',`When the audience knows: “we have provided them with fifteen minutes of suspense.”`]],`The event is identical. The only change is when the viewer learns about it. In editing terms: show the threat early and the ordinary conversation becomes tense; hide it and you get one sharp shock.`],
['Who knows what',[['bor',`“You can confine the narration to what only a character knows”`],['bor',`“By widening the audience's knowledge somewhat, you can build suspense;” while “by confining it, you can make the audience share the character's surprise.”`]],`Decide for each scene: does the viewer know less than the character, the same, or more? Every cut to a detail the character has not seen widens the viewer's knowledge.`],
['Two lines at once',[['sh',`~Cross-cutting, also called parallel editing, is “cutting back and forth between two or more narratives.”`]],`Alternating a person who waits with a person who is on the way lets the viewer compare them. It is a direct way of giving the audience more knowledge than either character has.`]],
docs:[['Add a shot inside the scene','Insert (F9) makes room for it','bm'],['Replace a shot keeping the timing','Overwrite (F10)','bm']],
steps:['Duplicate the scene twice: scene_suspense and scene_surprise.','In scene_suspense place the revealing detail near the start. In scene_surprise move it to the end.'],
habits:['Show both versions to someone who does not know the story and ask what they expected.'],
gaps:['How often each approach should be used: this is a choice of the author, and I found no rule.'],
practice:`Take one scene of your short with a piece of information the viewer can learn early or late. Cut both versions and export both.`,
done:`another person describes a different experience for the two versions.`,
ask:['What is the only difference between suspense and surprise in Hitchcock\'s example?','Which version suits your scene, and what should the viewer know?','How would you use the Kuleshov effect to change the reading of one close-up?']},
5:{
now:`The structure holds. Now you work on the joins: what happens in the few frames around each cut.`,
topics:[
['What a cut should serve',[['mur',`~Murch's weights: emotion 51%, story 23%, rhythm 10%, eye-trace 7%, two-dimensional plane 5%, three-dimensional space 4%. When something must be sacrificed, give up from the bottom.`]],`In the fine cut you will find takes where one has perfect continuity and the other a true expression. In Murch's theory you take the expression.`],
['Invisible editing',[['sh',`“The last thing most editors want to do is draw attention to the editing itself.”`]],`This is the goal of continuity editing. When you do want the cut to be felt, as in montage, do it on purpose.`],
['Split edits',[['bm',`“Often called J-cuts and L-cuts (for the shape of the edited tracks), these edits are most commonly used in dialogue scenes”`],['osu',`~In a J-cut the next sound starts before the picture changes. In an L-cut the previous sound continues over the new picture.`]],`Sound leads or follows the picture, so the two do not change at the same instant. The join feels less like a step. You also get to show the listener's face while the other person is still speaking.`],
['Slip: same place, different moment',[['bm',`Slip is “Slipping a clip so that you shift the range without changing the clip's duration or position in the timeline”`]],`Imagine a window of fixed size moving along the original recording. The timeline does not change, only which seconds you see through the window. It is how you pick a better gesture without breaking your rhythm.`]],
docs:[['Trim edit mode','T','bm'],['Edit sound and picture separately','Linked Selection off','bm']],
steps:['In Trim edit mode, drag inside the picture part of a clip to slip it.','Turn Linked Selection off (chain icon in the timeline toolbar), then move only the audio edge to make a J-cut or L-cut.'],
habits:['One pass for each problem: first performance, then continuity, then sound.','Stop when the changes make the film different but not better.'],
gaps:['The slide trim: the excerpt I read did not explain it.'],
practice:`Do a fine cut of one scene with at least one J-cut, one L-cut and one slip. Note what each one improved.`,
done:`you can watch the scene without noticing a join that you did not intend.`,
ask:['When would you accept a continuity error?','What changes and what stays when you slip a clip?','Why does a J-cut make a join softer?']},
6:{
now:`Sooner or later you stop editing. Today you decide that the picture is finished, so that color and sound can be built on something that will not move.`,
topics:[
['What picture lock means',[['stg',`~The picture is “locked”, which “means that no more editorial changes can be made.”`]],`It is a decision, not a button in Resolve. From this moment the length and order are fixed.`],
['Why it matters',[['stg',`~Color, sound and finishing start from the locked picture; changes after that can “cause all sorts of issues (and extra costs).”`]],`Imagine you have placed a sound on a cup hitting the table and then remove two seconds before it. Everything after may need checking again. Alone, you pay that cost in your own evenings.`],
['Judge as a viewer',[['mur',`~In Murch's order, emotion and story weigh far more than geometry.`],['sh',`“The last thing most editors want to do is draw attention to the editing itself.”`]],`Before locking, watch without stopping and ask only: did I feel it, did I understand it, did any cut pull me out?`],
['Secure the locked version',[['bm',`“Exporting creates only a DRP (DaVinci Resolve Project) format file, which contains only the project metadata.”`],['bm',`Archiving creates “a folder with the DRA extension that includes a DRP file for the project,”`]],`Keep the locked timeline as its own version and save both decisions and media. If color goes wrong later, you return to a known point.`]],
docs:[['Mark the final version','Duplicate the timeline and name it LOCK','bm'],['Project file','Export Project','bm'],['Project with media','Project archive (.dra)','bm']],
steps:['Duplicate the best timeline and name it short_LOCK_v01.','Export Project into the 03_export folder.'],
habits:['Sleep on it before locking.','After the lock, write changes you still want in a list instead of making them.'],
gaps:['Specific checklists used by professional facilities before handing off a locked picture: not read.'],
practice:`<b>Assignment.</b> Deliver <b>short_LOCK_v01</b> as an MP4 and send screenshots of the timeline and your version notes in chat.`,
done:`you have one locked timeline, one exported file and one project backup.`,
ask:['Why is picture lock a decision and not a command?','What happens to the sound work if you cut after the lock?','What does a .drp not contain?']}};

const MAPS={
1:['Story',[['Engine',['Protagonist','Goal','Obstacles']],['Three acts',['1 Set up and goal','2 Rising stakes','3 Last obstacle']],['Levels',['Plot: what happens','Theme: what it is about']],['Cut away',['Ellipsis']]]],
2:['Pace',[['Purpose',['Serves the story']],['Perception',['Sounds','Shots','Movement']],['Time',['Content curve']],['Schools',['Soviet montage: emotion','Continuity: invisible']]]],
3:['Versions',[['Protect',['Duplicate the timeline']],['Stages',['Assembly','Rough cut','Fine cut']],['Notes',['Markers']],['Files',['Never altered']]]],
4:['Knowledge',[['Kuleshov',['Meaning from the pair']],['Hitchcock',['Unknown: surprise','Known: suspense']],['Narration',['Confined','Widened']],['Tool',['Cross-cutting']]]],
5:['Fine cut',[['Priority',['Emotion','Story','Rhythm']],['Style',['Invisible editing']],['Sound',['J-cut: sound first','L-cut: sound stays']],['Trim',['Slip: same place and length']]]],
6:['Picture lock',[['Meaning',['No more editorial changes']],['Why',['Color and sound build on it']],['Check',['Felt','Understood','No distraction']],['Keep',['.drp: decisions','.dra: with media']]]]};

const cbx=(x,y,w,s,c)=>bx(x,y,w,s,c);
const DIA={
1:['Three acts',svg(90,'Act one set up, act two rising obstacles, act three last obstacle',cbx(2,10,84,'Act 1','--g1')+cbx(90,10,164,'Act 2','--g3')+cbx(258,10,80,'Act 3','--g4')+'<text x="4" y="62">who, wants what</text><text x="112" y="62">obstacles, higher stakes</text><text x="338" y="80" text-anchor="end">last obstacle</text>')],
2:['Even and accelerating rhythm',svg(112,'Even shot lengths compared with shots that get shorter','<text x="4" y="14">Even</text>'+[0,1,2,3].map(i=>cbx(4+i*84,20,80,'','--g1')).join('')+'<text x="4" y="66">Accelerating</text>'+[[4,130],[138,90],[232,62],[298,40]].map(a=>cbx(a[0],72,a[1]-4,'','--g4')).join(''))],
3:['Versions branch from a safe copy',svg(130,'Version 1 is duplicated into versions 2 and 3',cbx(4,45,90,'v01 story','--g1')+ln('M94 60H130V20H160M130 60V100H160')+cbx(160,5,170,'v02 pace','--g2')+cbx(160,85,170,'v03 no opening','--g3'))],
4:['Who knows what',svg(116,'Surprise: audience learns at the end. Suspense: audience learns early','<text x="4" y="14">Surprise</text>'+cbx(4,20,270,'ordinary talk','--mute')+cbx(278,20,58,'BOMB','--g4')+'<text x="4" y="70">Suspense</text>'+cbx(4,76,58,'BOMB','--g4')+cbx(66,76,270,'the same talk, now tense','--g3'))],
5:['J-cut and L-cut',svg(150,'In a J cut the audio of B starts early. In an L cut the audio of A continues','<text x="4" y="14">J-cut</text>'+cbx(50,2,140,'picture A')+cbx(192,2,140,'picture B','--g2')+cbx(50,34,100,'sound A')+cbx(152,34,180,'sound B','--g2')+'<text x="4" y="94">L-cut</text>'+cbx(50,80,140,'picture A')+cbx(192,80,140,'picture B','--g2')+cbx(50,114,180,'sound A')+cbx(232,114,100,'sound B','--g2'))],
6:['Road to the lock',svg(188,'Assembly, rough cut, fine cut, picture lock, then color and sound',['Assembly','Rough cut','Fine cut','PICTURE LOCK','Color and sound'].map((s,i)=>cbx(90,5+i*36,160,s,['--g1','--g2','--g3','--g4','--mute'][i])+(i?ln('M170 '+(i*36-1)+'v6'):'')).join(''))]};

const CARDS_31={
1:[['The engine of a story, in three parts?','Protagonist, goal, obstacles.'],['What does act one do?','Introduces the protagonist, their world and their goal.'],['Plot or theme: what happens?','Plot.']],
2:[['What is rhythm (Yale)?','The perceived rate and regularity of sounds, shots and movements.'],['What is the content curve?','The time needed to register visual information.'],['What does pace serve?','The story.']],
3:[['Why duplicate a timeline?','To be able to return to a previous version.'],['First pass of a timeline?','Rough cut.'],['Do versions copy your videos?','No, they link to the same files.']],
4:[['Kuleshov: where is the meaning?','In the juxtaposition of shots.'],['Audience knows about the bomb?','Suspense.'],['Cross-cutting?','Cutting back and forth between two or more narratives.']],
5:[['Murch: first criterion?','Emotion.'],['J-cut?','The next sound starts before the picture.'],['What does slip keep?','Duration and position in the timeline.']],
6:[['Picture lock means?','No more editorial changes.'],['What builds on the lock?','Color, sound and finishing.'],['A .drp contains?','Only project metadata.']]};

/* interactive tools, one per day */
const out='<div data-o aria-live="polite"></div>';
const sl=(id,label,a,b,v)=>'<label>'+label+'<input data-s="'+id+'" type="range" min="'+a+'" max="'+b+'" value="'+v+'"></label>';
const fld=(id,label,ph)=>'<label>'+label+'<input data-f="'+id+'" type="text" placeholder="'+ph+'"></label>';
const card=(k,h)=>'<div class="card" data-w31="'+k+'">'+h+'</div>';
const TOOLS={
1:['Story builder',card('story',fld('who','Protagonist','a student')+fld('goal','Goal','to catch the last train')+fld('obs','Obstacle','a lost ticket')+fld('end','How it ends','she walks home, relieved')+out)],
2:['Rhythm player',card('beat','<div class="row"><button data-a="even">Even</button><button data-a="acc">Accelerating</button><button data-a="slow">Slowing down</button></div><div data-screen class="screen">press a pattern</div>'+out)],
3:['Version tree',card('ver','<div class="row"><button data-a="dup">Duplicate latest</button><button data-a="cut">Cut a shot in latest</button><button data-a="reset">Reset</button></div>'+out)],
4:['Surprise or suspense',card('bomb',sl('r','Second of a 60 s scene when the audience learns of the danger',0,60,60)+out)],
5:['Slip simulator',card('slip',sl('s','Slip: first second used (source clip is 10 s, timeline slot is 3 s)',0,7,2)+out)],
6:['Lock checklist',card('lock',['I watched it once without stopping','I understood every moment','No cut pulled me out by mistake','The locked version is duplicated and named','The project is exported'].map((x,i)=>'<label class="chk"><input type="checkbox" data-c> '+x+'</label>').join('')+out)]};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let timer;
function initTool(t){
 const o=t.querySelector('[data-o]'),k=t.dataset.w31,v=n=>+t.querySelector('[data-s="'+n+'"]').value;
 const tl=a=>'<div class="tl">'+a.map(c=>'<span class="'+(c[2]?'g':'')+'" style="flex:'+c[1]+'">'+c[0]+'</span>').join('')+'</div>';
 if(k==='story'){const f=()=>{const g=n=>{const i=t.querySelector('[data-f="'+n+'"]');return esc(i.value.trim()||i.placeholder)};o.innerHTML='<p><b>Act 1:</b> '+g('who')+' wants '+g('goal')+'.<br><b>Act 2:</b> but '+g('obs')+' stands in the way, and the stakes rise.<br><b>Act 3:</b> at the last obstacle, '+g('end')+'.</p><p class="mute">Now ask: which of your shots shows each line?</p>'};t.oninput=f;f()}
 if(k==='beat'){const P={even:[8,8,8,8,8,8],acc:[18,12,8,5,3,2],slow:[2,3,5,8,12,18]},scr=t.querySelector('[data-screen]'),col=['--g1','--g2','--g3','--g4'];
  t.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;clearTimeout(timer);const p=P[b.dataset.a];let i=0;o.innerHTML=tl(p.map((d,j)=>[j+1,d]))+'<p>Shot lengths in tenths of a second: '+p.join(', ')+'. Total '+(p.reduce((a,c)=>a+c,0)/10).toFixed(1)+' s.</p>';
   const next=()=>{if(i>=p.length){scr.textContent='end';scr.style.background='';return}scr.textContent='Shot '+(i+1);scr.style.background='var('+col[i%4]+')';timer=setTimeout(next,p[i++]*100)};next()};
  o.innerHTML='<p class="mute">Play all three. The total time is similar, the feeling is not: describe it in your own words.</p>'}
 if(k==='ver'){const base=()=>[{n:1,s:['A','B','C','D','E']}];let V=base();const f=a=>{if(a==='reset')V=base();if(a==='dup'&&V.length<6)V.push({n:V.length+1,s:V[V.length-1].s.slice()});if(a==='cut'){const l=V[V.length-1];if(l.s.length>1)l.s.splice(Math.floor(l.s.length/2),1)}
   o.innerHTML=V.map(x=>'<div class="mute">v0'+x.n+'</div>'+tl(x.s.map(c=>[c,1]))).join('')+(V.length===1&&V[0].s.length<5?'<p><b>No safe copy:</b> the original order is gone. Press Reset and duplicate first.</p>':'')};t.onclick=e=>{const b=e.target.closest('[data-a]');if(b)f(b.dataset.a)};f()}
 if(k==='bomb'){const f=()=>{const r=v('r'),left=60-r;o.innerHTML=tl(r===0?[['audience knows',60]]:left===0?[['audience does not know',57],['!',3,1]]:[['does not know',Math.max(r,6)],['knows',Math.max(left,6)]])+'<p>'+(left===0?'<b>Surprise:</b> the viewer learns at the moment it happens.':'<b>Suspense:</b> '+left+' seconds in which the viewer waits for something the characters do not expect.')+'</p>'};t.oninput=f;f()}
 if(k==='slip'){const f=()=>{const s=v('s');o.innerHTML='<div class="mute">Source clip (10 s)</div>'+tl([[s?s+' s':'',s||0.01,1],['used 3 s',3],[7-s?(7-s)+' s':'',7-s||0.01,1]])+'<div class="mute">Timeline (does not change)</div>'+tl([['before',4,1],['your clip, 3 s',3],['after',4,1]])+'<p>You see seconds <b>'+s+' to '+(s+3)+'</b> of the recording.</p>'};t.oninput=f;f()}
 if(k==='lock'){const all=[...t.querySelectorAll('[data-c]')];const f=()=>{const n=all.filter(x=>x.checked).length;o.innerHTML='<p><b>'+n+' of '+all.length+'</b> · '+(n===all.length?'Ready to lock.':'Not ready yet.')+'</p>'};t.onchange=f;f()}
}

const link=k=>'<a href="'+SR[k][1]+'" target="_blank" rel="noopener">'+SR[k][0]+'</a>';
const passage=([k,s])=>'<div class="src"><div class="q">'+(s[0]==='~'?'<em>Summary:</em> '+s.slice(1):s)+'</div><div class="who"><span class="tag">'+SR[k][2]+'</span>'+link(k)+'</div></div>';
const KEYNOTE='<div class="note"><b>How to read a lesson.</b> Each idea starts with the <b>source</b>: a quoted passage, or a line marked Summary. <b>In plain words</b> is my explanation of it, so it is not part of the source. A dashed <b>Not verified</b> box holds practice for which I found no source. The books read are for Resolve 17 and 18, so your version may differ in places.</div>';
const lessonHtml=d=>{const x=DAY[d],used=[...new Set(x.topics.flatMap(t=>t[1].map(p=>p[0])).concat(x.docs.map(r=>r[2])))];
 return '<p class="mute">About 2 hours: theory, tools, practice, self-check</p>'+KEYNOTE+'<h3>Where you are</h3><p>'+x.now+'</p><h3>1. Theory, and why</h3>'+x.topics.map(t_=>'<div class="topic"><h4>'+t_[0]+'</h4>'+t_[1].map(passage).join('')+'<p><b>In plain words:</b> '+t_[2]+'</p>'+(t_[3]||'')+'</div>').join('')
 +'<h3>2. Documented commands</h3>'+t(['To do this','Command or effect','Source'],x.docs.map(r=>[r[0],r[1],SR[r[2]][2]]))
 +'<div class="unv"><b>Not verified: step by step</b><p>These steps were not checked against a manual. If a button is not where described, send me a screenshot.</p>'+ol(x.steps)+'</div>'
 +'<div class="unv"><b>Not verified: craft habits</b>'+ul(x.habits)+'</div>'
 +'<div class="unv"><b>Looked for, not verified</b>'+ul(x.gaps)+'</div>'+'<h3>3. Practice</h3><p>'+x.practice+'</p><p><b>Done when:</b> '+x.done+'</p><h3>Explain it in your own words</h3><p>Answer without looking back, then send your answers in chat.</p>'+ul(x.ask)
 +'<h3>Sources for this day</h3>'+ul(used.map(link))};



for(let d=1;d<=6;d++){CARDS['31-'+d]=CARDS_31[d];}
return {lesson:d=>lessonHtml(d)+'<h3>Mind map</h3>'+mind(MAPS[d])+'<h3>Diagram: '+DIA[d][0]+'</h3>'+DIA[d][1]+'<h3>Tool: '+TOOLS[d][0]+'</h3>'+TOOLS[d][1]+'<h3>Flashcards</h3><button class="fc" data-cards="31-'+d+'"></button>',init:root=>root.querySelectorAll('[data-w31]').forEach(initTool)};
})();
for(let d=1;d<=6;d++)L['31-'+d]=WEEK31.lesson(d);
