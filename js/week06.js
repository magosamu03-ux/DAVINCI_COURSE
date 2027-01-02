// Week 6 (days 31-36): scopes, primaries, contrast and pivot, log wheels, matching.
{const M=(ch,file)=>['Blackmagic Design, DaVinci Resolve 18 Reference Manual, '+ch+' (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/'+file+'.pdf','Manufacturer, v18'];
Object.assign(SR,{rm125:M('chapter 125, Viewers, Monitoring, and Video Scopes','DR18-RM10-Color')});}
Object.assign(SR,{
rm10:['Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter 10, Color (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/DR18-RM10-Color.pdf','Manufacturer, v18'],
vph:['Video Production Handbook (City College of San Francisco), 16.5, Video scopes for post-production','https://human.libretexts.org/Bookshelves/Theater_Film_and_Storytelling/Video_Production_Handbook/16%3A_The_Finishing_Process/16.05%3A_Video_scopes_for_post-production','Open textbook']
});

/* small drawings */
const clip01=v=>v<0?0:v>1?1:v;
// a scope trace: levels(t) gives the bottom and top of the trace (0 to 1) at horizontal position t
const miniScope=levels=>{let h='<rect x="0" y="0" width="340" height="96" rx="6" style="fill:#111"/>';
 for(let i=0;i<64;i++){const[a,b]=levels(i/63);for(let k=0;k<5;k++){const v=a+(b-a)*((k*0.23+i*0.137)%1);h+='<circle cx="'+(8+i*5.1)+'" cy="'+(90-clip01(v)*84)+'" r="1.6" style="fill:#e8e8e8"/>'}}
 return svg(96,'A waveform trace',h)};
const curveSvg=(label,f,mark)=>{let d='',g='';for(let i=0;i<=50;i++){const x=i/50,y=clip01(f(x));d+=(i?'L':'M')+(20+x*300)+' '+(180-y*170)}
 for(let i=0;i<20;i++){const v=Math.round(clip01(f((i+0.5)/20))*255),w=Math.round((i+0.5)/20*255);g+='<rect x="'+(20+i*15)+'" y="188" width="15" height="14" style="fill:rgb('+w+','+w+','+w+')"/><rect x="'+(20+i*15)+'" y="202" width="15" height="14" style="fill:rgb('+v+','+v+','+v+')"/>'}
 return svg(220,label,'<rect x="20" y="10" width="300" height="170" style="fill:var(--card);stroke:var(--mute)"/>'+ln('M20 180L320 10')+(mark===undefined?'':ln('M'+(20+mark*300)+' 10V180'))+'<path d="'+d+'" fill="none" style="stroke:var(--acc);stroke-width:3"/>'+g)};
const sliders=list=>list.map(([n,label,min,max,v,step])=>'<label>'+label+' <b data-v="'+n+'"></b><input type="range" data-s="'+n+'" min="'+min+'" max="'+max+'" value="'+v+'" step="'+step+'"></label>').join('');
const live=(el,list,draw,note)=>{el.innerHTML=sliders(list)+'<div data-o aria-live="polite"></div><p class="mute">'+note+'</p><div class="row"><button data-reset>Reset</button></div>';
 const f=()=>{const v={};el.querySelectorAll('[data-s]').forEach(i=>{v[i.dataset.s]=+i.value;el.querySelector('[data-v="'+i.dataset.s+'"]').textContent=i.value});el.querySelector('[data-o]').innerHTML=draw(v)};
 el.oninput=f;el.onclick=e=>{if(!e.target.closest('[data-reset]'))return;el.querySelectorAll('[data-s]').forEach(i=>i.value=i.defaultValue);f()};f()};

/* lift, gamma, gain, offset */
XT.prim=el=>live(el,[['lift','Lift',-0.3,0.3,0,0.01],['gamma','Gamma',0.5,2,1,0.05],['gain','Gain',0.5,1.6,1,0.01],['off','Offset',-0.3,0.3,0,0.01]],v=>{
 const f=x=>{let y=x*v.gain+v.lift*(1-x);y=Math.pow(clip01(y),1/v.gamma);return y+v.off};
 const low=clip01(f(0)),mid=clip01(f(0.5)),high=clip01(f(1));
 return curveSvg('Input to output curve with gradient before and after',f)+'<p>Black goes to <b>'+Math.round(low*100)+'%</b>, middle gray to <b>'+Math.round(mid*100)+'%</b>, white to <b>'+Math.round(high*100)+'%</b>.'+(f(0.98)>1?' <b>Highlights are clipping.</b>':'')+(f(0.02)<0?' <b>Shadows are crushed.</b>':'')+'</p>'},
 'Simplified picture of the idea, not the mathematics Resolve uses. Upper gray strip: before. Lower strip: after.');

/* contrast and pivot */
XT.con=el=>live(el,[['c','Contrast',0.5,2,1.3,0.05],['p','Pivot',0.1,0.9,0.45,0.01]],v=>curveSvg('Contrast curve around the pivot',x=>(x-v.p)*v.c+v.p,v.p)+'<p>The value at the pivot (<b>'+Math.round(v.p*100)+'%</b>) does not move. '+(v.c===1?'At contrast 1 the pivot changes nothing.':v.c>1?'Darker values go down, brighter values go up.':'Dark and bright values move towards the pivot.')+'</p>',
 'Simplified: a straight stretch around one point. The vertical line marks the pivot.');

/* which tones each log wheel touches */
XT.log=el=>live(el,[['lo','Low Range',0.15,0.45,0.33,0.01],['hi','High Range',0.55,0.85,0.66,0.01]],v=>{
 const s=(a,b,x)=>{const t=clip01((x-a)/(b-a));return t*t*(3-2*t)};
 const W=[['Shadows','--g1',x=>1-s(v.lo-0.08,v.lo+0.08,x)],['Midtones','--g2',x=>s(v.lo-0.08,v.lo+0.08,x)*(1-s(v.hi-0.08,v.hi+0.08,x))],['Highlights','--g3',x=>s(v.hi-0.08,v.hi+0.08,x)]];
 let h=ln('M20 150H320')+'<text x="20" y="168">black</text><text x="320" y="168" text-anchor="end">white</text>';
 W.forEach(([n,c,f],j)=>{let d='';for(let i=0;i<=60;i++){const x=i/60;d+=(i?'L':'M')+(20+x*300)+' '+(150-f(x)*120)}h+='<path d="'+d+'" fill="none" style="stroke:var('+c+');stroke-width:3"/><text x="'+(60+j*110)+'" y="18" text-anchor="middle" style="fill:var('+c+')">'+n+'</text>'});
 return svg(176,'How strongly each log wheel affects dark to bright tones',h)+'<p>Shadows and Midtones meet at <b>'+Math.round(v.lo*100)+'%</b>, Midtones and Highlights at <b>'+Math.round(v.hi*100)+'%</b>.</p>'},
 'Illustration of the idea of separate tonal ranges. The real shape of the ranges in Resolve may differ.');

/* vectorscope */
const PATCH=[['skin',0.72,0.52,0.42],['red',0.75,0.2,0.2],['green',0.25,0.6,0.25],['blue',0.2,0.35,0.75],['white paper',0.8,0.8,0.8]];
const ycc=(r,g,b)=>{const y=0.2126*r+0.7152*g+0.0722*b;return[(b-y)/1.8556,(r-y)/1.5748]};
XT.vscope=el=>live(el,[['t','White balance: cool to warm',-1,1,0,0.05],['s','Saturation',0,2,1,0.05]],v=>{
 let h='<rect x="0" y="0" width="340" height="300" rx="8" style="fill:#111"/><circle cx="170" cy="150" r="135" fill="none" style="stroke:#777"/><path d="M35 150H305M170 15V285" style="stroke:#444"/><path d="M170 150L102.5 33" style="stroke:#e8c39a;stroke-width:2"/><text x="96" y="28" style="fill:#e8c39a">skin line</text>',list='';
 PATCH.forEach(([n,r,g,b])=>{let c=[clip01(r*(1+v.t*0.2)),g,clip01(b*(1-v.t*0.2))];const y=0.2126*c[0]+0.7152*c[1]+0.0722*c[2];c=c.map(k=>clip01(y+(k-y)*v.s));const[cb,cr]=ycc(...c),x=170+cb*270,yy=150-cr*270,rgb='rgb('+c.map(k=>Math.round(k*255)).join(',')+')';
  h+='<circle cx="'+x+'" cy="'+yy+'" r="7" style="fill:'+rgb+';stroke:#fff"/><text x="'+(x+10)+'" y="'+(yy+4)+'" style="fill:#fff;font-size:11px">'+n+'</text>';if(n==='white paper'){const d=Math.hypot(cb,cr)*270;list=d<3?'The white paper sits in the centre: no color cast.':'The white paper has left the centre: the picture has a '+(v.t>0?'warm':'cool')+' cast.'}});
 return svg(300,'Vectorscope with five color patches',h)+'<p>'+list+(v.s===0?' At saturation 0 every patch falls into the centre.':'')+'</p>'},
 'Positions computed from the Rec.709 colour-difference formulas for five flat patches. A real picture makes a cloud, not dots.');

/* match a clip to the hero shot */
XT.match=el=>{const HERO=[0.62,0.5,0.4],CLIPS=[[0.45,0.33,0.24],[0.66,0.6,0.62],[0.8,0.68,0.52],[0.42,0.42,0.46]];let i=0;
 const parade=(c,title,x0)=>['#e05a4a','#4aa85a','#4a7ae0'].map((col,j)=>{const v=clip01(c[j]);return '<rect x="'+(x0+j*30)+'" y="'+(130-v*110)+'" width="22" height="'+v*110+'" style="fill:'+col+'"/>'}).join('')+'<text x="'+(x0+41)+'" y="146" text-anchor="middle">'+title+'</text>';
 const draw=()=>{const v={};el.querySelectorAll('[data-s]').forEach(n=>{v[n.dataset.s]=+n.value;el.querySelector('[data-v="'+n.dataset.s+'"]').textContent=n.value});
  const c=CLIPS[i].map((k,j)=>clip01((k+v.off)*v.gain*(j===0?1+v.temp:j===2?1-v.temp:1))),d=Math.max(...c.map((k,j)=>Math.abs(k-HERO[j])));
  const sw=(a,x,n)=>'<rect x="'+x+'" y="0" width="150" height="30" rx="6" style="fill:rgb('+a.map(k=>Math.round(k*255)).join(',')+')"/><text x="'+(x+75)+'" y="20" text-anchor="middle" style="fill:#fff">'+n+'</text>';
  el.querySelector('[data-o]').innerHTML=svg(184,'Hero shot and your clip as colour swatches and RGB bars',sw(HERO,14,'Hero')+sw(c,176,'Clip '+(i+1))+'<g transform="translate(0,34)">'+parade(HERO,'Hero',46)+parade(c,'Clip',206)+'</g>')+'<p><b>Largest difference: '+Math.round(d*100)+'%</b><br>'+(d<0.035?'Matched. In a real shot you would now check faces by eye.':'Not yet. Compare the three bars one by one.')+'</p>'};
 el.innerHTML='<div class="row">'+CLIPS.map((c,j)=>'<button data-c="'+j+'">Clip '+(j+1)+'</button>').join('')+'</div>'+sliders([['off','Offset',-0.3,0.3,0,0.01],['gain','Gain',0.6,1.6,1,0.01],['temp','Cool to warm',-0.4,0.4,0,0.01]])+'<div data-o aria-live="polite"></div><p class="mute">Simplified: each clip is one flat patch.</p>';
 el.oninput=draw;el.onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;i=+b.dataset.c;el.querySelectorAll('[data-s]').forEach(n=>n.value=n.defaultValue);draw()};draw();
};

fullWeek(6,[
{now:`You already balanced shots by eye and with a first look at the waveform. This week the scopes become your measuring tools.`,
topics:[
['Measure, do not only look',[['rm10',`“DaVinci Resolve has a set of five real-time video scopes that you can use to monitor the internal data levels”`],['bm',`“the scopes display the standard Waveform, Parade, Vectorscope, and Histogram graphs”`]],`Your eye adapts to what it sees, and every screen shows color a little differently. A scope draws the numbers inside the file, so it reads the same on any screen and at any hour.`],
['The waveform: brightness from left to right',[['vph',`“The waveform video shows you the luminance (brightness) values of an image on the vertical axis”`],['cg20',`~On the waveform black sits at the bottom and white at the top. Where the three color channels overlap, the trace looks white, a sign of neutral values.`]],`Think of each column of the graph as the same column of your picture. A bright window on the right of the frame shows as a high trace on the right of the graph. Height is brightness.`],
['The histogram: how many pixels at each tone',[['rm10',`“Displays a statistical analysis of how many pixels of each color channel lie at each percentage of tonality”`],['rm10',`~The width of the graphs shows the contrast of the image.`]],`Here left to right is no longer a place in the picture: it runs from black to white. A tall hill on the left means many dark pixels. It tells you how much, not where.`],
['Where the limits are',[['rm10',`~Dragging the Gain master wheel to the right lightens the brightest values until they clip.`]],`Touching the top or the bottom means the values have run out: two different brightnesses become the same number. <b>Rec.709 8-bit ceiling</b>: if the camera already recorded a flat white, no control brings the detail back.`]],
docs:[['Open the graphs','Scopes: Waveform, Parade, Vectorscope, Histogram','bm']],
steps:['Open the Color page.','Click the Scopes button in the bar under the viewer.','Choose Waveform, then Histogram, from the menu of the scope window.','Move through your clips and watch the graphs change.'],
habits:['Guess where the trace will be before you look. It trains your eye.','Look at the picture first, then at the graph, then at the picture again.'],
practice:`Take a bright clip, a dark clip and a normal one. For each, say where the trace will be before opening the scope, then check with the waveform and the histogram.`,
done:`you can point at a part of the waveform and say which part of the picture it is.`,
ask:['What does height mean on the waveform?','What does left to right mean on the histogram?','Why can clipped detail not return?'],
map:['Scopes',[['Waveform',['Place left to right','Brightness up']],['Histogram',['Black to white','How many pixels']],['Limits',['Top clips','Bottom crushes']]]],
dia:['One picture, two graphs',drows('Waveform keeps the position, histogram counts the pixels',[['Picture',[['dark wall',5,'--g1'],['window',5,'--g3']]],['Waveform',[['low trace',5,'--g1'],['high trace',5,'--g3']]],['Histogram',[['many dark',5,'--g1'],['mids',2,'--g4'],['many bright',3,'--g3']]]])],
tool:['Read the trace',tool('t6-1','sort',{ask:'Name the problem in this waveform.',cats:['Too dark','Clipped','Low contrast','Uses the range'],items:[
[miniScope(t=>[0.02,0.3]),0,'The whole trace stays near the bottom.'],
[miniScope(t=>t>0.55?[1.05,1.2]:[0.1,0.6]),1,'On the right it forms a flat line at the very top: detail has run out.'],
[miniScope(t=>[0.38,0.62]),2,'Everything is squeezed into the middle: no deep black, no white.'],
[miniScope(t=>[0.05+t*0.1,0.55+t*0.38]),3,'It reaches low and high without forming a flat line at either end.']]})],
cards:[['Vertical axis of the waveform?','Brightness.'],['Histogram counts…','pixels at each tone.'],['A flat line at the top means…','clipped highlights.']]},

{now:`The waveform told you about brightness. Today two graphs tell you about color.`,
topics:[
['The parade: three waveforms side by side',[['rm10',`“The Parade scope shows separate waveforms side by side that analyze the strength of individual video signal components.”`],['bm',`“The Parade scope graphs each color channel individually.”`]],`Red, green and blue each get their own waveform of the same picture. Where something is white or gray in reality, the three should reach about the same height.`],
['Black and white points',[['rm10',`~Comparing the bottoms and the tops of the three graphs shows how the black and white points of the channels differ.`]],`If the red top stands higher than the blue top on a white sheet of paper, the picture is warm. If the blue bottom floats above the others, the shadows are bluish. Balancing means bringing tops with tops and bottoms with bottoms.`],
['The vectorscope: hue and saturation',[['rm10',`“Measures the overall range of hue and saturation within an image.”`],['rm10',`~The distance from the centre is saturation and the angle is hue. A graph pushed to one side shows a color cast.`]],`It is a color wheel seen as a map. Gray, black and white sit in the middle. The stronger a color, the farther out. It ignores brightness: that is the waveform's job.`],
['A guide for faces',[['vph',`On the vectorscope, the skin tone line is “the prominent bold line at "11 O'Clock" on the graph.”`],['rm125',`“Show Skin Tone Indicator checkbox shows a line at the traditional Inphase angle that is useful as a general guidepost for average skin tone hue.”`]],`When a face fills part of the frame, its cloud of points should lie along this line. Use it as a guide, then trust your eyes on the face: people are not identical.`]],
docs:[['See the channels separately','Parade scope','bm'],['See hue and saturation','Vectorscope','rm10'],['Show the skin line','Vectorscope settings, Show Skin Tone Indicator','rm125']],
steps:['In the scope window choose Parade and read a white object.','Choose Vectorscope.','In the scope settings, turn on the skin tone indicator.'],
habits:['Film a white sheet for one second at the start of each light setup.','Judge the parade on things you know are neutral, not on the whole picture.'],
practice:`Film a white sheet and your hand under a warm lamp and then by the window, with the same white balance. Compare parade and vectorscope.`,
done:`you can say from the graphs alone which of the two clips is warmer.`,
ask:['What should match for a gray object?','What is in the centre of the vectorscope?','What is the 11 o’clock line for?'],
map:['Color graphs',[['Parade',['R, G, B apart','Tops','Bottoms']],['Vectorscope',['Angle is hue','Distance is saturation']],['Skin',['11 o’clock']]]],
dia:['A warm cast on the parade',svg(150,'Red channel high, blue channel low on a white object',ln('M20 130H320')+'<rect x="50" y="20" width="60" height="110" style="fill:#e05a4a"/><rect x="140" y="35" width="60" height="95" style="fill:#4aa85a"/><rect x="230" y="55" width="60" height="75" style="fill:#4a7ae0"/><text x="80" y="146" text-anchor="middle">Red</text><text x="170" y="146" text-anchor="middle">Green</text><text x="260" y="146" text-anchor="middle">Blue</text>')],
tool:['Vectorscope lab',tool('t6-2','vscope',{})],
cards:[['Parade shows…','one waveform per color channel.'],['Distance from the centre means…','saturation.'],['Where is the skin line?','At about 11 o’clock.']]},

{now:`Now you act on what you measure. Four controls do most of the work of a balance.`,
topics:[
['Lift: the black point',[['rm10',`“Lets you adjust the perceived shadow density of the image by altering the black point of the image.”`],['cg20',`~Lift works on the shadows, Gamma on the midtones, Gain on the highlights and Offset on the whole image.`]],`Lift moves the darkest values most and hardly touches white. On the waveform the bottom of the trace moves while the top almost stays.`],
['Gamma and Gain',[['rm10',`Gamma: “Lets you adjust the overall perceived lightness of the image.”`],['rm10',`Gain: “Lets you adjust the lightness of the highlights by altering the white point of the image.”`]],`Gain is the mirror of Lift: it moves the top, hardly the bottom. Gamma moves the middle, where faces usually are, and leaves both ends almost still.`],
['Offset: everything together',[['rm10',`“Acts as a global adjustment to image lightness, an operation sometimes referred to as setup…”`]],`Offset slides the whole trace up or down without changing its shape. It is the first tool when the whole picture is simply too dark or too bright.`],
['Brightness below, color inside',[['rm10',`“The Master Wheels located below the Color Balance controls let you precisely modify image contrast…”`]],`Each wheel has two parts. The circle, with its dot, pushes color. The roller under it changes brightness only. Black with Lift, white with Gain, then the middle with Gamma.`]],
docs:[['Move the darkest values','Lift master wheel','rm10'],['Move the midtones','Gamma master wheel','rm10'],['Move the brightest values','Gain master wheel','rm10'],['Move the whole image','Offset','rm10']],
steps:['Add a node for the balance and keep the waveform open.','Lower Lift until the bottom of the trace sits a little above the bottom line.','Raise Gain until the top sits a little under the top line.','Adjust Gamma until faces look right.','Check the parade and correct color with the wheel circles.'],
habits:['Small moves, then compare with the node switched off.','Return to Lift after Gain: the two influence each other a little.'],
practice:`Balance one flat or dark clip with only these four controls. Note which you touched first and why. Switch the node off and on.`,
done:`blacks are deep but not glued to the bottom line, whites bright but not flat.`,
ask:['Which control moves the whole trace?','Which one for faces?','What is under each color wheel?'],
map:['Primaries',[['Lift',['Black point']],['Gamma',['Midtones']],['Gain',['White point']],['Offset',['Everything']]]],
dia:['What each one moves',drows('Lift moves dark, gamma middle, gain bright, offset all',[['Lift',[['dark',3,'--g4'],['mid',3,'gap'],['bright',3,'gap']]],['Gamma',[['dark',3,'gap'],['mid',3,'--g4'],['bright',3,'gap']]],['Gain',[['dark',3,'gap'],['mid',3,'gap'],['bright',3,'--g4']]],['Offset',[['dark',3,'--g4'],['mid',3,'--g4'],['bright',3,'--g4']]]])],
tool:['Lift, Gamma, Gain, Offset',tool('t6-3','prim',{})],
cards:[['Lift sets the…','black point.'],['Gain sets the…','white point.'],['Offset changes…','the whole image together.']]},

{now:`A balanced picture can still look flat. Today you control how far apart dark and bright are, and around which value.`,
topics:[
['Contrast is a distance',[['rm10',`“This one parameter lets you increase or reduce the distance between the darkest and lightest values…”`],['bm',`“The contrast adjustment works by increasing the shadows and highlights by an equal amount.”`]],`Raising contrast pushes dark values down and bright values up. It gives separation, and at the same time it pushes both ends towards clipping.`],
['The pivot is the point that stays',[['rm10',`“Changes the center of tonality about which dark and bright parts of the image are stretched or narrowed…”`]],`Picture a ruler held at one point and stretched. That point stays still and everything else moves away from it. Values below the pivot get darker, values above get brighter.`],
['Choose it by the picture',[['rm10',`~Lower pivot values suit darker images and higher values suit lighter ones.`],['cg20',`~With Contrast at 1.0 the pivot has no effect.`]],`In a dark scene a high pivot would push almost everything into black. Move the pivot down there. Watch the face while you drag the pivot: keep the value where it does not change much.`],
['One control or two',[['rm10',`~The Lift and Gain master wheels set the black point and the white point separately.`]],`Contrast moves both ends with one gesture around the pivot. Lift and Gain let you move each end alone. Use contrast when both ends need the same help.`]],
docs:[['Stretch or narrow the tones','Contrast, in the Primaries palette','rm10'],['Choose the still point','Pivot','rm10']],
steps:['After the balance, keep the waveform open.','Raise Contrast a little.','Drag Pivot left and right and watch the middle of the picture.','Stop before the trace flattens at top or bottom.'],
habits:['Less than you think: compare with the node off after a short break.'],
practice:`Take a dark, a normal and a bright clip. Give each contrast 1.3 and find the pivot that keeps the face as it was.`,
done:`you can explain why the three pivot values are different.`,
ask:['What stays still when you change contrast?','Which way do you move the pivot for a dark shot?','What happens at contrast 1.0?'],
map:['Contrast',[['Contrast',['Distance between ends']],['Pivot',['Still point','Low for dark','High for bright']],['Risk',['Clipping at both ends']]]],
dia:['Stretching around the pivot',svg(120,'Arrows moving away from the pivot',ln('M20 60H320')+bx(150,45,40,'P','--g4')+bx(40,45,70,'darker','--g1')+bx(230,45,70,'brighter','--g3')+'<text x="130" y="65" text-anchor="middle">&#8592;</text><text x="210" y="65" text-anchor="middle">&#8594;</text>')],
tool:['Contrast and pivot curve',tool('t6-4','con',{})],
cards:[['Contrast changes…','the distance between dark and bright.'],['Pivot is…','the value that stays still.'],['Pivot for a dark image?','Lower.']]},

{now:`Lift, Gamma and Gain overlap widely. Sometimes you want to touch only the deepest shadows or only the brightest parts.`,
topics:[
['A second set of wheels',[['rm10',`~The Shadow, Midtone and Highlight wheels of the log controls work independently of Lift, Gamma and Gain and behave very differently.`],['cg20',`~The log wheels act on narrower ranges and affect the other tones much less than the color wheels do.`]],`With Gain you move the highlights and drag part of the midtones along. With the log Highlight wheel you stay mostly inside the bright region.`],
['Where a range ends',[['rm10',`Low Range: “Moves the border where the Shadows and Midtones meet.”`],['rm10',`High Range: “Moves the border where the Midtones and Highlights meet.”`]],`You decide what counts as shadow or highlight. Lower Low Range and the shadow wheel touches only the darkest parts; the midtone region grows.`],
['Balance first, then this',[['bm',`“The first phase of color grading a project is to balance or normalize every shot,”`]],`Log wheels are a fine brush. Use them after the picture is balanced, for a targeted change: cool the deepest shadows, warm a bright sky.`],
],
docs:[['Change where shadows end','Low Range','rm10'],['Change where highlights start','High Range','rm10']],
steps:['In the Primaries palette, switch from the color wheels to the log wheels (menu of the palette).','Push the Shadow wheel gently towards blue.','Change Low Range and watch which parts follow.','Zoom in on smooth areas and look for steps.'],
habits:['Move further than needed to see what is touched, then come back.'],
gaps:['<b>Rec.709 8-bit ceiling</b>: a strong push on a narrow range may show steps or coloured blotches in smooth areas. This is my explanation, not a quoted rule: check at full size.','A manufacturer statement on how far 8-bit footage can be pushed: not read.'],
practice:`Warm only the highlights of one shot, first with Gain and then with the log Highlight wheel. Compare the faces and the shadows.`,
done:`you can show one area that Gain changed and the log wheel left alone.`,
ask:['How do log wheels differ from Gain?','What does High Range move?','Why check smooth areas?'],
map:['Log wheels',[['Wheels',['Shadow','Midtone','Highlight']],['Borders',['Low Range','High Range']],['Use',['After balance','Targeted']]]],
dia:['Three ranges and two borders',drows('Low Range separates shadows and midtones, High Range separates midtones and highlights',[['Tones',[['Shadows',33,'--g1'],['Midtones',33,'--g2'],['Highlights',34,'--g3']]],['Borders',[['',26,'gap'],['Low',14,'--g4'],['',19,'gap'],['High',14,'--g4'],['',27,'gap']]]])],
tool:['Which tones does each wheel touch?',tool('t6-5','log',{})],
cards:[['Three log wheels?','Shadow, Midtone, Highlight.'],['Low Range moves…','the border between shadows and midtones.'],['When do you use them?','After the balance, for targeted changes.']]},

{now:`Day 6 of week 6. Five clips shot in different light must look like one day in one place.`,
topics:[
['What matching is',[['bm',`“This process of blending the look and feel of two or more shots is called shot matching.”`]],`The viewer should not notice that the shots were recorded at different times. Matching is not making them identical: it is removing the differences that pull attention.`],
['Start from one hero shot',[['bmc',`A wide shot “is likely to have the best overall representation of light sources and shadow tones.”`],['cg20',`~One approach: balance all the shots and then adjust the ones that differ, or match every shot to a single hero shot.`]],`Choose the shot that shows the most of the place and looks best. Finish its balance. Every other shot then has one target, and errors do not pile up from shot to shot.`],
['Compare with the scopes',[['rm10',`~The manual says these tools make it easier to match the color and exposure of every clip in a scene.`]],`Brightness first, on the waveform: blacks to blacks, whites to whites. Color second, on the parade. Saturation last, on the vectorscope. Faces are the final check, by eye.`],
['An automatic start',[['rm10',`The Auto Color command “provides a quick way to automatically balance the blacks and whites of a clip.”`]],`It can give a starting point, also from the A button in the Primaries palette. It does not know which shot is your hero, so always compare afterwards.`]],
docs:[['Automatic first balance','Auto Color, or the A button in the Primaries palette','rm10'],['Compare the channels','Parade scope','bm']],
steps:['Choose the hero shot and balance it.','Click each other clip and compare its parade with the hero.','Correct brightness with Offset, Gain and Lift, then color with the wheels.','Play the five clips in a row without stopping.'],
habits:['Jump back and forth between hero and clip several times.','Judge the sequence while playing, not only on stills.'],
gaps:['Holding a still of the hero next to the current clip: it is taught in week 19 (Gallery, stills and wipe).'],
practice:`Shoot 5 clips of the same object or person in different light: window, shade, lamp, evening, mixed. Include the white sheet once per setup. Match them all to the best one and send me screenshots of the parade before and after, and the video.`,
done:`played in a row, no clip jumps out in brightness or color.`,
ask:['Why one hero shot?','In which order do you compare?','What does Auto Color not know?'],
map:['Shot matching',[['Hero',['Best and widest','Balance it first']],['Order',['Brightness','Color','Saturation']],['Check',['Faces','Play in a row']]]],
dia:['Everything points to the hero',dchain('Choose, balance, match, play',['1 Choose the hero shot','2 Balance it','3 Match brightness','4 Match color, then saturation','5 Play all five in a row'])],
tool:['Match the clip to the hero',tool('t6-6','match',{})],
cards:[['What is shot matching?','Blending the look of two or more shots.'],['Which shot is a good hero?','Often the wide shot.'],['First thing to match?','Brightness.']]}
]);
