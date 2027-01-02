// Week 7 (days 37-42): frequencies, EQ, high-pass, noise reduction, loudness, voice clean-up.
{const M=(ch,file)=>['Blackmagic Design, DaVinci Resolve 18 Reference Manual, '+ch+' (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/'+file+'.pdf','Manufacturer, v18'];
Object.assign(SR,{rm37:M('chapter 37, Using the Inspector in the Edit Page','DR18-RM05-Edit')});}
Object.assign(SR,{
lib:['G. Dunbar, Understanding Sound From Ear to Engineer, Frequency spectrum (Pasadena City College)','https://human.libretexts.org/Workbench/From_Ear_to_Engineer/03%3A_Psychoacoustics/3.03%3A_Frequency_Spectrum','Open textbook'],
vmk:['Videomaker, The audio spectrum: understanding EQ and frequency','https://www.videomaker.com/how-to/audio-how-to/the-audio-spectrum-understanding-eq-and-frequency/','Industry article'],
fl17:['Blackmagic Design, DaVinci Resolve 17 Fairlight Audio Post','https://documents.blackmagicdesign.com/UserManuals/DaVinci-Resolve-17-Fairlight-Audio-Post.pdf','Manufacturer, v17'],
r128:['EBU Recommendation R 128, loudness normalisation (2014)','https://tech.ebu.ch/docs/r/r128-2014.pdf','Standard'],
e3341:['EBU Tech 3341, loudness metering, EBU Mode','https://tech.ebu.ch/docs/tech/tech3341.pdf','Standard']
});

/* frequency explorer with an optional test tone */
let toneCtx=null;
const BANDS=[[20,80,'Low bass','Rumble, traffic, handling noise.'],[80,320,'Upper bass and lower mids','The fundamental of most speaking voices, and also room boom.'],[320,2560,'Midrange','Most of what we recognise as speech.'],[2560,5120,'Upper mids','Edge and presence of consonants.'],[5120,20000,'Treble','Air, hiss and sibilance.']];
XT.freq=el=>{el.innerHTML='<label>Frequency<input type="range" min="0" max="1000" value="400"></label><div data-o aria-live="polite"></div><div class="row"><button data-play>Play a short tone</button></div><p class="mute">Turn the volume low first. Small phone speakers cannot reproduce the lowest tones.</p>';
 const hz=()=>Math.round(20*Math.pow(1000,el.querySelector('input').value/1000));
 const f=()=>{const h=hz(),b=BANDS.find(b=>h<b[1])||BANDS[4];el.querySelector('[data-o]').innerHTML='<p><span class="big">'+(h<1000?h+' Hz':(h/1000).toFixed(1)+' kHz')+'</span><br><b>'+b[2]+'</b> ('+b[0]+' to '+b[1]+' Hz): '+b[3]+'</p>'};
 el.oninput=f;el.onclick=e=>{if(!e.target.closest('[data-play]'))return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{toneCtx=toneCtx||new A();toneCtx.resume();const o=toneCtx.createOscillator(),g=toneCtx.createGain(),n=toneCtx.currentTime;o.frequency.value=hz();g.gain.setValueAtTime(0.0001,n);g.gain.exponentialRampToValueAtTime(0.08,n+0.05);g.gain.exponentialRampToValueAtTime(0.0001,n+0.8);o.connect(g);g.connect(toneCtx.destination);o.start(n);o.stop(n+0.85)}catch(err){}};f()};

/* response curves, frequency on a logarithmic axis from 20 Hz to 20 kHz */
const fx=h=>20+300*Math.log(h/20)/Math.log(1000);
const respSvg=(label,db,extra)=>{let d='';for(let i=0;i<=120;i++){const h=20*Math.pow(1000,i/120),y=Math.max(-24,Math.min(14,db(h)));d+=(i?'L':'M')+fx(h)+' '+(70-y*4)}
 return svg(190,label,(extra||'')+ln('M20 70H320')+[100,1000,10000].map(h=>ln('M'+fx(h)+' 12V168')+'<text x="'+fx(h)+'" y="184" text-anchor="middle">'+(h<1000?h+' Hz':h/1000+' kHz')+'</text>').join('')+'<path d="'+d+'" fill="none" style="stroke:var(--acc);stroke-width:3"/><text x="4" y="30">+10</text><text x="4" y="114">-10</text>')};
const slide=(el,list,draw,note)=>{el.innerHTML=list.map(([n,label,min,max,v,step])=>'<label>'+label+' <b data-v="'+n+'"></b><input type="range" data-s="'+n+'" min="'+min+'" max="'+max+'" value="'+v+'" step="'+step+'"></label>').join('')+'<div data-o aria-live="polite"></div><p class="mute">'+note+'</p>';
 const f=()=>{const v={};el.querySelectorAll('[data-s]').forEach(i=>{v[i.dataset.s]=+i.value;el.querySelector('[data-v="'+i.dataset.s+'"]').textContent=i.value});el.querySelector('[data-o]').innerHTML=draw(v)};el.oninput=f;f()};

XT.eq=el=>slide(el,[['pos','Band position',0,100,45,1],['gain','Gain (dB)',-12,12,4,1],['q','Narrowness (Q)',0.5,8,1,0.5]],v=>{
 const c=Math.round(20*Math.pow(1000,v.pos/100)),db=h=>v.gain/(1+Math.pow(v.q*(h/c-c/h),2));
 return respSvg('One bell shaped equaliser band',db)+'<p>Centre: <b>'+(c<1000?c+' Hz':(c/1000).toFixed(1)+' kHz')+'</b>. '+(v.gain===0?'Flat: nothing changes.':v.gain>0?'Boost: this region gets louder.':'Cut: this region gets quieter.')+(v.q>=4?' Narrow: only a thin slice is touched.':v.q<=1?' Wide: a large region moves together.':'')+'</p>'},
 'Simplified curve of a single bell band, not the exact response of the Resolve equaliser.');

XT.hpf=el=>slide(el,[['c','High-pass cutoff (Hz)',20,400,85,5]],v=>{
 const db=h=>-10*Math.log10(1+Math.pow(v.c/h,4));
 const state=h=>{const x=db(h);return x>-1?'kept':x>-6?'slightly reduced':'strongly reduced'};
 return respSvg('High-pass filter curve',db)+t(['Sound','Where','Result'],[['Rumble','40 Hz',state(40)],['Mains hum','50 Hz',state(50)],['Low voice fundamental','110 Hz',state(110)],['Voice clarity','300 Hz',state(300)]])+(v.c>170?'<p><b>Careful:</b> the voice is becoming thin.</p>':'')},
 'Simplified filter with a slope of 12 dB per octave.');

/* noise reduction: a threshold over a noisy signal */
XT.nr=el=>{const N=56;let s=5;const r=()=>(s=(s*48271)%2147483647)/2147483647;
 const sig=Array.from({length:N},(_,i)=>({v:(i>8&&i<22)||(i>30&&i<46)?0.25+r()*0.65:0,n:0.08+r()*0.1}));
 slide(el,[['th','Reduce everything below (%)',0,60,0,2]],v=>{
  const th=v.th/100;let h='<rect x="0" y="0" width="340" height="120" rx="6" style="fill:var(--card);stroke:var(--line)"/>',lost=0,left=0;
  sig.forEach((p,i)=>{const total=Math.max(p.v,p.n),x=8+i*5.8;let shown=total;if(total<th){shown=total*0.2;if(p.v)lost++}else if(!p.v)left++;h+='<rect x="'+x+'" y="'+(110-shown*100)+'" width="4" height="'+shown*100+'" style="fill:var('+(p.v?'--g1':'--g4')+')"/>'});
  h+=ln('M8 '+(110-th*100)+'H332');
  return svg(120,'Voice bars and noise bars with a threshold line',h)+'<p>'+(lost?'<b>Part of the voice is being removed too.</b>':left?'Noise is still audible between and under the words.':'The pauses are quiet and the voice is complete.')+'</p>'},
  'Green bars: voice. Red bars: noise alone. A real noise reduction works on each frequency separately, not on the whole signal.')};

/* integrated loudness of three parts */
XT.lufs=el=>slide(el,[['a','Quiet part (LUFS)',-40,-10,-30,1],['b','Normal speech (LUFS)',-40,-10,-22,1],['c','Loud moment (LUFS)',-40,-10,-14,1],['g','Gain on the whole file (dB)',-12,12,0,1]],v=>{
 const parts=[[v.a+v.g,10],[v.b+v.g,40],[v.c+v.g,10]],mean=a=>10*Math.log10(a.reduce((s,p)=>s+Math.pow(10,p[0]/10)*p[1],0)/a.reduce((s,p)=>s+p[1],0)),first=mean(parts),gated=parts.filter(p=>p[0]>first-10),I=mean(gated),d=-23-I;
 return t(['Part','Seconds','Loudness'],[['Quiet',10,parts[0][0]+' LUFS'],['Speech',40,parts[1][0]+' LUFS'],['Loud',10,parts[2][0]+' LUFS']])+'<p><span class="big">Integrated: '+I.toFixed(1)+' LUFS</span><br>'+(Math.abs(d)<=0.5?'On the EBU R 128 target of -23.':'Change the gain by '+(d>0?'+':'')+d.toFixed(1)+' dB to reach -23.')+(gated.length<3?'<br>A part was too quiet and the gate left it out of the measure.':'')+'</p>'},
 'Simplified: the real measure also filters the sound by frequency and measures in short blocks. The gate 10 units below the average follows the EBU description.');

fullWeek(7,[
{now:`For six weeks you set levels. This week you learn what is inside a sound, so that you can change one part of it and leave the rest.`,
topics:[
['Sound is made of frequencies',[['lib',`“the human ear is sensitive to sound frequencies ranging from 20 Hz to 20,000 Hz (20 kHz)”`],['fl17',`“Audio frequencies are measured in Hertz (Hz) or thousands of Hertz, or kiloHertz (kHz).”`]],`A frequency is how many times per second the air vibrates. Few vibrations sound low, many sound high. A voice is a mixture of many frequencies at once, which is why two people saying the same word sound different.`],
['Where a voice lives',[['fl17',`~Fundamentals: men about 80 to 160 Hz, women about 165 to 255 Hz.`],['fl17',`~Clarity depends on about 100 to 300 Hz, intelligibility on about 1 to 3 kHz.`]],`The fundamental is the basic pitch of the voice. The consonants, which let you tell “bat” from “pat”, sit much higher. So a voice can be loud and still be hard to understand.`],
['Level is another thing',[['dbfs',`“The level of 0 dBFS is assigned to the maximum possible digital level.”`],['bm',`“Normal spoken dialogue should average around -12 dB on the meter.”`]],`Frequency says which pitch, level says how strong. In digital audio 0 is the ceiling: anything that reaches it is cut flat and distorts. That is why meters count downwards, with minus signs.`]],
docs:[['Watch the level','Audio meters in the Mixer','bm']],
steps:['Open the Fairlight page.','Play a voice clip and watch the meters of the track and of the main output.','Listen with headphones and then with the phone speaker: note what disappears.'],
habits:['Always listen on headphones when you clean a voice.','Set a comfortable listening volume once and do not change it while judging.'],
practice:`Use the tool below to hear five frequencies. Then record yourself saying one sentence close to the microphone and one from two metres. Describe the difference in words: which is boomy, thin, clear?`,
done:`you can place a problem you hear (boom, hiss, rumble) in a frequency region.`,
ask:['What is the range of human hearing?','Which region helps you understand words?','What happens above 0 dBFS?'],
map:['Sound',[['Frequency',['Pitch','Hz','20 Hz to 20 kHz']],['Voice',['Fundamental low','Consonants high']],['Level',['dBFS','0 is the ceiling']]]],
dia:['The hearing range in five bands',dchain('Five frequency bands from low to high',['20 to 80 Hz: low bass','80 to 320 Hz: upper bass, lower mids','320 Hz to 2.5 kHz: midrange','2.5 to 5 kHz: upper mids','5 to 20 kHz: treble'])],
tool:['Frequency explorer',tool('t7-1','freq',{})],
cards:[['Hearing range?','20 Hz to 20 kHz.'],['Intelligibility region?','About 1 to 3 kHz.'],['Maximum digital level?','0 dBFS.']]},

{now:`Yesterday you learned the regions. Today you make one region louder or quieter with an equaliser.`,
topics:[
['What an equaliser is',[['bm',`“The Fairlight page mixer includes a six-band parametric equalizer on each track,”`],['rm37',`“Each clip also has a four-band EQ, complete with low-pass, high-pass, and parametric settings for fine tuning and problem-solving audio issues at the clip level.”`]],`An equaliser (EQ) is a set of volume controls, each for a region of frequencies. “Parametric” means that you choose for each band where it acts, how wide it is and how much it changes. The track equaliser changes everything on a track; each single clip also has its own, in the Inspector.`],
['Cut before you boost',[['fl17',`~The guide's rule of thumb is to “cut narrow and boost wide”, with changes of about 2 to 3 dB.`]],`To remove something ugly, use a thin band and take only that away. To add something pleasant, use a wide gentle band. Big boosts raise noise together with the voice and can reach the ceiling.`],
['The middle is delicate',[['vmk',`“Be careful when cutting or boosting in this range as it is quite easy to lose or muddy subtle characteristics.”`]],`The midrange carries most of the voice. A small change there is very audible. Move little, then switch the EQ off and on to compare at the same volume.`]],
docs:[['Equalise a whole track','The equalizer of the track in the Fairlight mixer','bm'],['Equalise one clip','Edit page Inspector, Audio tab, Clip Equalizer (four bands)','rm37']],
steps:['On the Fairlight page, double-click the EQ area at the top of the voice track strip.','Turn one band on. Boost it by a lot and sweep it until the problem sounds worst.','Turn that boost into a small cut at the same place.','Switch the EQ off and on.'],
habits:['Fix the worst problem first, then stop.','If you cannot hear a difference, leave the band off.'],
practice:`Take a voice clip. Find one boomy or harsh region by sweeping and reduce it by about 3 dB. Save a before and after export.`,
done:`you can describe what the cut removed.`,
ask:['What does parametric mean?','Narrow or wide for a cut?','Why compare with the EQ off?'],
map:['Equaliser',[['Band',['Where','How wide','How much']],['Method',['Cut narrow','Boost wide','Small steps']],['Check',['Off and on']]]],
dia:['Finding a problem',dchain('Boost, sweep, cut, compare',['1 Boost one band a lot','2 Sweep until it sounds worst','3 Change the boost into a small cut','4 Switch off and on to compare'])],
tool:['One band equaliser',tool('t7-2','eq',{})],
cards:[['EQ stands for…','equaliser, volume by frequency.'],['Bands on a Fairlight track?','Six.'],['Cut…','narrow.']]},

{now:`Some noise sits below the voice: traffic, table bumps, wind, a fridge. One filter removes much of it.`,
topics:[
['What a high-pass filter does',[['vmk',`“Hi-pass filters set a cutoff frequency; anything above is allowed to pass through, anything below is cut or reduced.”`]],`The name says what passes: the high ones. You choose the border. The reduction grows gradually below it, so it is a slope and not a wall.`],
['Why it helps a voice',[['vmk',`“A low cut filter does wonders to reduce rumble and wind noise.”`],['fl17',`~In its example the guide rolls off the bass below 85 Hz, because a voice is unlikely to have useful content under that point unless it is very deep.`]],`Below the voice there is mostly noise. Removing it also leaves more room under the ceiling, because low rumble uses level that you cannot really hear.`],
['Where it is in the equaliser',[['fl17',`~In the six-band equalizer, band 1 can act as a high-pass filter and band 6 as a low-pass filter.`]],`You do not need another plug-in. Turn on the first band of the track EQ and set its frequency.`],
['Hum is a different problem',[['fl17',`~A background hum is often caused by poor cable shielding or incorrect grounding. The De-Hummer plug-in treats it, and outside America the mains frequency to set is 50 Hz.`]],`Hum is a steady tone at the mains frequency and its multiples. A high-pass removes the lowest part of it, but the multiples sit inside the voice region, so a dedicated tool is used.`]],
docs:[['Remove lows below a border','Band 1 of the track equalizer as high-pass','fl17']],
steps:['Turn on band 1 of the voice track EQ and choose the high-pass shape.','Start low and raise the frequency while the person speaks.','Stop when the voice starts to sound thin, then go back a little.'],
habits:['Set it for each voice: a deep voice needs a lower border.','Do not put the same filter on the music.'],
practice:`Record one sentence while tapping the table. Filter it and find the highest border that does not thin your voice.`,
done:`the taps are clearly quieter and your voice sounds like you.`,
ask:['What passes through a high-pass?','Why not set it at 300 Hz?','What tool is for hum?'],
map:['High-pass',[['Does',['Keeps highs','Lowers lows']],['Removes',['Rumble','Wind','Bumps']],['Set',['Below the voice','By ear']],['Hum',['De-Hummer','50 Hz']]]],
dia:['Below and above the border',drows('Frequencies below the cutoff are reduced, above it they pass',[['Before',[['noise',3,'--g4'],['voice',7,'--g1']]],['After',[['',3,'gap'],['voice',7,'--g1']]]])],
tool:['High-pass lab',tool('t7-3','hpf',{})],
cards:[['High-pass keeps…','the frequencies above the cutoff.'],['Typical start for a voice?','About 85 Hz, then by ear.'],['Mains frequency in Italy?','50 Hz.']]},

{now:`A fan or air conditioner makes noise inside the same region as the voice. A filter cannot separate them. Noise reduction tries to.`,
topics:[
['It subtracts a portrait of the noise',[['fl17',`~The Noise Reduction plug-in is described as based on spectral subtraction.`],['bm',`“Noise Reduction is just one of the exciting Fairlight FX plug-ins that come with DaVinci Resolve.”`]],`The plug-in estimates how much noise there is at each frequency, and takes that amount away from the sound. It works well on steady noise and badly on noise that keeps changing, like voices in the next room.`],
['Teach it, or let it find the voice',[['fl17',`“Manual mode learns a “noise print” and extracts it from the overall signal.”`],['fl17',`“Auto Speech mode uses powerful algorithms and spectral analysis to detect and extract speech from the signal.”`]],`Manual: play a stretch where nobody speaks and press Learn. Auto Speech: the plug-in recognises speech by itself. Try both and keep the more natural one.`],
['Too much is worse than some noise',[['shs',`“The main job of location sound recordists is to isolate dialogue and shut out every other sound.”`]],`Strong reduction makes a voice watery or robotic, because parts of the voice are removed with the noise. Leave a little noise. The real solution is at the recording: switch the fan off or bring the microphone closer.`]],
docs:[['Add the plug-in to a track','Fairlight FX, Noise Reduction','bm']],
steps:['Record a few seconds of the noise alone before you speak.','Drag Noise Reduction from the Effects Library onto the voice track.','Manual mode: play only the noise, click Learn, then click it again to keep it.','Play the voice and lower the reduction until it sounds natural.'],
habits:['Always record the room alone for a few seconds.','Compare with the plug-in bypassed, at the same volume.'],
gaps:['Free version: the list of Studio features for version 18.5 marks picture noise reduction as Studio and does not list this audio plug-in. That is an absence in a list, not a promise: if yours is marked Studio, tell me.'],
practice:`Record 20 seconds next to a fan: five seconds of silence, then speak. Clean it in both modes and keep two exports.`,
done:`the fan is clearly quieter and the voice still sounds natural.`,
ask:['What is a noise print?','Which noise is easy to remove?','What does too much reduction sound like?'],
map:['Noise Reduction',[['Method',['Spectral subtraction']],['Modes',['Learn noise print','Auto Speech']],['Good for',['Steady noise']],['Risk',['Watery voice']]]],
dia:['Manual mode',dchain('Learn the noise, then subtract it',['Silence with fan only','Learn: noise print','Subtract it from the whole clip','Listen for damage to the voice'])],
tool:['Threshold and damage',tool('t7-4','nr',{})],
cards:[['Manual mode needs…','a stretch with noise only.'],['Best with what noise?','Steady noise.'],['Sign of too much?','A watery or robotic voice.']]},

{now:`Two files can peak at the same level and one sound much louder. Today you measure loudness as ears feel it.`,
topics:[
['Loudness is measured over time',[['e3341',`~Momentary loudness uses a 0.4 second window, short-term a 3 second window, and integrated covers the whole programme.`],['r128',`“The integrated loudness over the duration of a programme.”`]],`A peak meter shows the highest instant. Loudness describes how strong the sound feels on average. The unit is LUFS; a difference of 1 LU is 1 dB.`],
['A target that everybody shares',[['r128',`The programme loudness “shall be normalised to a Target Level of -23.0 LUFS.”`]],`R 128 is the European broadcast standard. It is why programmes on television do not jump in volume. Web platforms have their own behaviour: for them I have not read an official figure, so none is given here.`],
['A limit for peaks',[['r128',`“Maximum Permitted True Peak Level of a programme during production (linear audio) shall be -1 dBTP.”`]],`True peak (dBTP) estimates the highest point of the real wave, also between samples. Keeping it under -1 leaves a margin for conversion to compressed formats.`],
['Reading it in Resolve',[['fl17',`“Reset the Loudness meter and click the Start button.”`],['fl17',`“The levels are good, and the integrated loudness is within +/- 0.5 of the target -23 LUFS.”`]],`The integrated value is only meaningful after the whole video has played from the beginning.`]],
docs:[['Measure the whole video','Reset the Loudness meter, click Start, play from the start','fl17']],
steps:['Open the Fairlight page and find the Loudness meter next to the mixer.','Reset it, press Start and play the whole timeline.','Read Integrated and True Peak.','Change the level of the main output or of the tracks and measure again.'],
habits:['Balance the voices against each other first, measure loudness at the end.'],
gaps:['A loudness target published by a web platform: not read.'],
practice:`Measure your week 5 video. Write down integrated loudness and true peak. Bring it to -23 LUFS with peaks under -1 and export a second version.`,
done:`both numbers are within the limits and nothing distorts.`,
ask:['Which value covers the whole video?','What is the R 128 target?','What limit for true peak?'],
map:['Loudness',[['Windows',['Momentary 0.4 s','Short 3 s','Integrated']],['Target',['-23 LUFS']],['Peak',['-1 dBTP']]]],
dia:['Three time scales',drows('Momentary is a very short window, short term three seconds, integrated the whole video',[['M',[['0.4 s',2,'--g1'],['',8,'gap']]],['S',[['3 s',4,'--g2'],['',6,'gap']]],['I',[['whole video',10,'--g3']]]])],
tool:['Integrated loudness lab',tool('t7-5','lufs',{})],
cards:[['LUFS measures…','loudness.'],['R 128 target?','-23 LUFS.'],['True peak limit?','-1 dBTP.']]},

{now:`Day 6 of week 7. One recording made next to a fan, turned into a clear and even voice, with a before and after.`,
topics:[
['What you are doing has a name',[['bm',`“Audio postproduction refers to the process of making a soundtrack for moving images.”`],['bm',`“The final master needs to sound great and meet delivery standards for loudness.”`]],`Two goals: it sounds good to a person and it measures correctly. Meeting the number with a damaged voice is a failure, and so is a lovely voice at half the level.`],
['A sensible order',[['shs',`“The main job of location sound recordists is to isolate dialogue and shut out every other sound.”`]],`My order: high-pass first, so the next tools do not work on rumble. Then noise reduction, then small EQ moves, then levels, and loudness last because every earlier step changes it. The order is my recommendation, not a quoted rule.`],
['Honest comparison',[['fl17',`~The guide keeps its equalisation changes small, about 2 to 3 dB.`]],`A louder version always seems better. Compare before and after at the same perceived volume, or you will only be judging the volume.`]],
docs:[['Clean','High-pass on EQ band 1, then Noise Reduction','fl17'],['Verify','Loudness meter: integrated and true peak','fl17']],
steps:['Record 45 seconds with a fan on: five seconds of silence, then speak.','Duplicate the timeline and keep one untouched.','High-pass, Noise Reduction, small EQ, levels.','Measure loudness, export both versions.'],
habits:['Rest your ears for ten minutes before the final judgement.'],
practice:`Deliver two files, before and after, and five lines: which noise, which tools, which values, what you could not fix. Send screenshots of the EQ, the noise reduction and the loudness meter.`,
done:`the voice is clearer, the fan much quieter, -23 LUFS integrated, peaks under -1 dBTP.`,
ask:['Why is loudness measured last?','What did you give up to stay natural?','What would you change when recording?'],
map:['Voice clean-up',[['Order',['High-pass','Noise Reduction','EQ','Level','Loudness']],['Compare',['Same volume']],['Deliver',['Before','After','Screenshots']]]],
dia:['The chain',dchain('High-pass, noise reduction, EQ, level, loudness',['1 High-pass','2 Noise Reduction','3 Small EQ moves','4 Levels','5 Loudness and true peak'])],
tool:['Week 7 final check',tool('t7-6','check',{items:['Untouched copy of the timeline kept','High-pass set by ear','Noise reduction without a watery voice','EQ changes small','Integrated loudness near -23 LUFS','True peak under -1 dBTP','Before and after compared at the same volume'],done:'Ready to send for grading.'})],
cards:[['First step of the chain here?','High-pass.'],['Last step?','Loudness measurement.'],['Why compare at equal volume?','Louder seems better.']]}
]);
