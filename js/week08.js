// Week 8 (days 43-48): proxies and cache, archive, codecs, export presets, comparing exports, one-minute video.
{const M=(ch,file)=>['Blackmagic Design, DaVinci Resolve 18 Reference Manual, '+ch+' (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/'+file+'.pdf','Manufacturer, v18'];
Object.assign(SR,{rm187:M('chapter 187, Rendering Media','DR18-RM14-Deliver')});}
Object.assign(SR,{
rm2:['Blackmagic Design, DaVinci Resolve 18 Reference Manual, chapter on setup and workflows (mirrored copy)','https://ltbits.github.io/davinci-resolve-manuals/DR18/DR18-RM02-SetupandWorkflows.pdf','Manufacturer, v18'],
prx:['Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Proxy media (mirrored copy)','https://www.steakunderwater.com/VFXPedia/__man/Resolve18-6/DaVinciResolve18_Manual_files/part259.htm','Manufacturer, v18.6'],
rc:['Blackmagic Design, DaVinci Resolve 18.6 Reference Manual, Render cache (mirrored copy)','https://www.steakunderwater.com/VFXPedia/__man/Resolve18-6/DaVinciResolve18_Manual_files/part246.htm','Manufacturer, v18.6'],
utp:['University of Texas at Austin wiki, DaVinci Resolve project setup, creating proxies','https://cloud.wikis.utexas.edu/wiki/spaces/comm/pages/208964843','University page'],
mdc:['MDN Web Docs, Media container formats','https://developer.mozilla.org/docs/Web/Media/Formats/Containers','Technical documentation'],
mdv:['MDN Web Docs, Web video codec guide','https://developer.mozilla.org/docs/Web/Media/Formats/Video_codecs','Technical documentation']
});

/* file size and comparison with the upload recommendation */
XT.exp=el=>{const REC={'1080-25':8,'1080-50':12,'2160-25':40,'2160-50':60};
 el.innerHTML='<label>Resolution <select data-s="res"><option value="1080">1920 x 1080</option><option value="2160">3840 x 2160</option></select></label><label>Frames per second <select data-s="fps"><option value="25">25</option><option value="50">50</option></select></label><label>Video bitrate (Mb/s) <b data-v></b><input type="range" data-s="br" min="2" max="80" value="8"></label><label>Length (seconds) <b data-v2></b><input type="range" data-s="len" min="10" max="300" value="60" step="10"></label><div data-o aria-live="polite"></div>';
 const g=n=>el.querySelector('[data-s="'+n+'"]').value;
 const f=()=>{const br=+g('br'),len=+g('len'),rec=REC[g('res')+'-'+g('fps')],mb=br*len/8,k=br/rec;el.querySelector('[data-v]').textContent=br;el.querySelector('[data-v2]').textContent=len;
  el.querySelector('[data-o]').innerHTML='<p><span class="big">About '+(mb>=1000?(mb/1000).toFixed(1)+' GB':Math.round(mb)+' MB')+'</span><br>Video only: bitrate times length, divided by 8.</p><p>YouTube upload figure for this format: <b>about '+rec+' Mb/s</b>. '+(k<0.75?'You are well below it: expect visible loss.':k>1.5?'You are well above it: a bigger file for little visible gain on an upload.':'You are close to it.')+'</p>'};
 el.oninput=f;el.onchange=f;f()};

/* what compression does: a simplified block picture */
XT.cmp=el=>{el.innerHTML='<label>Bitrate (illustrative, 1 low to 10 high)<input type="range" min="1" max="10" value="3"></label><div class="pair"><div><span class="mute">Master</span><canvas class="scope" width="128" height="80" role="img" aria-label="Original test picture"></canvas></div><div><span class="mute">Compressed</span><canvas class="scope" width="128" height="80" role="img" aria-label="Compressed test picture"></canvas></div></div><div data-o aria-live="polite"></div><p class="mute">Illustration only: blocks are averaged and levels rounded. Real codecs are far cleverer.</p>';
 const [a,b]=el.querySelectorAll('canvas');
 const px=(x,y)=>{const n=((Math.sin(x*12.9898+y*78.233)*43758.5453)%1)*18,d=Math.hypot(x-86,y-40);return d<22?[200+n,150+n,110+n]:[30+x+n,60+x*0.8+n,110+y+n]};
 const draw=(c,q)=>{const g=c.getContext&&c.getContext('2d');if(!g)return;const bs=q>=10?1:q>=7?2:q>=4?4:8,step=q>=10?1:q>=7?6:q>=4?14:28;
  for(let y=0;y<80;y+=bs)for(let x=0;x<128;x+=bs){let s=[0,0,0],k=0;for(let j=0;j<bs&&y+j<80;j++)for(let i=0;i<bs&&x+i<128;i++){const p=px(x+i,y+j);s=s.map((v,n)=>v+p[n]);k++}
   const v=s.map(v=>Math.max(0,Math.min(255,Math.round(v/k/step)*step)));g.fillStyle='rgb('+v.join(',')+')';g.fillRect(x,y,bs,bs)}};
 const f=()=>{const q=+el.querySelector('input').value;draw(a,10);draw(b,q);el.querySelector('[data-o]').innerHTML='<p>'+(q>=10?'No visible difference in this picture.':q>=7?'Fine grain starts to disappear.':q>=4?'Blocks and steps appear in smooth areas.':'Strong blocks: detail and smooth gradients are gone.')+'</p>'};
 el.oninput=f;f()};

fullWeek(8,[
{now:`You have finished videos with sound and color. This week is about the files: keeping playback smooth, keeping the project safe and sending out a good copy. Today, smooth playback.`,
topics:[
['Proxies: light copies for editing',[['prx',`“Proxy Media is essentially more highly compressed (and potentially lower resolution) versions of your source media.”`],['prx',`The manual links them to the originals “to make it easy to switch back and forth between the original and proxy media as your needs require.”`]],`Your computer struggles to decode heavy 4K files many times a second. A proxy is a small stand-in for each clip. You edit with it, and you switch back to the original before judging sharpness or color and before the final export.`],
['Render cache: compute once',[['bm',`“DaVinci Resolve can automatically render and cache such effects to your disk drive.”`],['rc',`“Choose Playback > Render Cache > Smart to set DaVinci Resolve to automatically cache computationally intensive effects”`]],`Some effects are too slow to calculate while playing. Resolve can calculate them once, save the result, and play the saved file. If you change the effect, it is calculated again.`],
['Smart or User',[['rc',`“Choose Playback > Render Cache > User to set DaVinci Resolve to cache clips and effects that you manually choose”`]],`Smart decides by itself. User waits for you to mark clips. Start with Smart. Proxies help when the files are heavy; the cache helps when the effects are heavy.`],
['Where they are written',[['rm2',`“Proxy media format: Specifies the format in which proxy media files will be written.”`],['rm2',`~By default proxies go into a Proxy folder next to the original media. The cache has its own location, set in Project Settings.`]],`Both take disk space. They can be deleted and made again, so they do not need to be in your backup.`]],
docs:[['Make proxies','Select the clips, right-click, Generate Proxy Media','utp'],['Cache effects automatically','Playback > Render Cache > Smart','rc'],['Cache chosen clips','Playback > Render Cache > User','rc']],
steps:['Project Settings, Master Settings: choose a smaller proxy resolution.','In the Media Pool select the clips, right-click, Generate Proxy Media.','Switch the playback to proxies, then back to the originals.','Turn on Playback > Render Cache > Smart and watch the coloured line above the timeline.'],
habits:['Check focus and color on the originals only.','Delete cache files of finished projects to free space.'],
practice:`Make proxies for five 4K clips. Play them with and without proxies and note the difference in smoothness and in sharpness. Add noise or blur to one clip and watch the cache work.`,
done:`you can say which of the two tools solves which problem.`,
ask:['When do proxies help?','When does the cache help?','Which files do you judge sharpness on?'],
map:['Smooth playback',[['Proxy',['Small copy','Heavy files']],['Cache',['Saved render','Heavy effects','Smart or User']],['Before export',['Use originals']]]],
dia:['Two different helpers',drows('Proxies replace the source files, the cache stores computed effects',[['Source',[['original',6,'--g1'],['proxy',3,'--g2']]],['Effects',[['computed live',4,'--g4'],['cached',5,'--g3']]]])],
tool:['Proxy, cache or neither?',tool('t8-1','sort',{ask:'Which would you try first?',cats:['Proxy','Render cache','Neither'],items:[
['4K clips stutter even with no effects.',0,'The files themselves are heavy to decode.'],
['Playback is smooth until you add a heavy effect to one clip.',1,'The effect is the slow part.'],
['The exported file is darker than you expected.',2,'This is not a playback speed problem.'],
['An old laptop cannot play your camera files.',0,'A smaller copy is easier to decode.']]})],
cards:[['A proxy is…','a lighter copy used for editing.'],['The render cache stores…','computed effects.'],['Smart cache means…','Resolve chooses what to cache.']]},

{now:`A project file does not contain your videos. Today you learn the two ways of saving it outside Resolve, and which one survives a move to another computer.`,
topics:[
['The project file alone',[['rm2',`Exporting a project writes “a self-contained file with a .drp file suffix.”`],['rm2',`~“Export Project” leaves out LUTs and stills. “Export Project With Stills and LUTs” includes them.`]],`A .drp holds your decisions: cuts, color, sound settings. It is small because the video files stay where they were. Opened on another computer without them, the clips are offline.`],
['The archive carries the media',[['bm',`“An archive is a self-contained project that includes all its media.”`],['rm2',`“The resulting archive that is written is a directory with the .dra file extension.”`]],`A .dra is a folder that holds the project and a copy of every file it uses, even files from different drives. It is large, and it is the thing to keep when a project is finished.`],
['Check the space first',[['rm2',`“choose a volume that's large enough to accommodate the size of all the media from the project…”`]],`The archive is as big as all the material together. Look at the size of your media folder before you start.`],
['A backup you have not restored is a hope',[['rm2',`~To restore, right-click in the Project Manager and choose Restore, then select the .dra folder, or drag the folder into the Project Manager.`]],`Restore it once, on a different folder, and play it. Then you know it works.`]],
docs:[['Export the project only','Project Manager, right-click, Export Project','rm2'],['Archive with media','Project Manager, right-click the project, Archive','rm2'],['Bring an archive back','Project Manager, right-click, Restore','rm2']],
steps:['Close the project and open the Project Manager.','Right-click the project, Archive, choose a drive with enough space.','In the dialog leave proxies and cache out, then confirm.','Restore it under a new name and play the timeline.'],
habits:['Archive on a different drive from the one with the originals.','Name it with the date and the version.'],
practice:`Export a .drp and make a .dra of your week 7 project. Compare their sizes. Restore the archive and check that no clip is offline.`,
done:`the restored project plays with every clip present.`,
ask:['Which one contains media?','Why is the archive large?','How do you prove a backup works?'],
map:['Saving a project',[['.drp',['Decisions only','Small','Needs media']],['.dra',['Project and media','Large','Portable']],['Restore',['Test it']]]],
dia:['What travels with each',drows('The drp contains only the project, the dra contains project and media',[['.drp',[['project',2,'--g1'],['',8,'gap']]],['.dra',[['project',2,'--g1'],['all the media',8,'--g3']]]])],
tool:['.drp or .dra?',tool('t8-2','sort',{ask:'Which do you need?',cats:['.drp','.dra'],items:[
['Send your cut to someone who already has the same video files.',0,'They only need the decisions.'],
['Move a finished project to another computer with nothing on it.',1,'The media must travel too.'],
['A quick safety copy of today\'s edits.',0,'Small and fast.'],
['Long term storage of a delivered project.',1,'Everything in one place.']]})],
cards:[['.drp holds…','the project, not the media.'],['.dra holds…','project and media.'],['How to test a backup?','Restore it and play.']]},

{now:`“Export an MP4” mixes two different things. Today you separate the box from the compression inside it.`,
topics:[
['The container is the box',[['mdc',`“A media container is a file format that encapsulates one or more media streams (such as audio or video) along with metadata, enabling them to be stored and played back together.”`]],`MP4 and MOV are containers. They hold a video stream, an audio stream and information about them. The extension of the file tells you the box, not what is inside.`],
['The codec is how the content is packed',[['mdc',`“The format of audio and video media files is defined by multiple components, including the audio and/or video codecs used, the media container format (or file type), and optionally other elements such as subtitle codecs or metadata.”`]],`A codec encodes the picture or the sound to make it smaller, and decodes it to show it. H.264 is a video codec, AAC an audio codec. The same box can hold different codecs, which is why two MP4 files can behave differently.`],
['Most video codecs lose information',[['mdv',`“Most video codecs are lossy, in that the decoded video does not precisely match the source.”`],['mdv',`“Thus, it's always a tradeoff of size versus quality.”`]],`Each export with a lossy codec throws a little away. So keep the camera originals and your archive, and export the small file from them, never from a previous export. <b>Rec.709 8-bit ceiling</b>: exporting to a higher bit depth does not add detail that the camera never recorded.`],
['Which box to use',[['mdc',`“MP4 is a popular container today, as it supports several of the most-used codecs and is broadly supported.”`],['mdc',`~QuickTime (MOV) was made by Apple and is no longer widely used on the web.`]],`For sharing: MP4 with H.264 and AAC. Keep MOV for when a program or a person asks for it.`]],
docs:[['Choose box and codec','Deliver page, Render Settings: Format and Codec','bm']],
steps:['Open the Deliver page.','Look at Format (the container) and Codec (video), then the audio tab.','Change the format and see which codecs are offered.'],
habits:['Write down container, codec and bitrate of every file you deliver.'],
gaps:['The codec used inside your camera files: check the file properties, not read from a source here.','Which codecs the free version offers on your computer: check the list in the Deliver page.'],
practice:`Look at the properties of one camera file and one exported file. Write for each: container, video codec, audio codec, size.`,
done:`you can explain why “MP4” alone does not describe a file.`,
ask:['What is a container?','What is a codec?','Why not export from an export?'],
map:['A video file',[['Container',['MP4','MOV']],['Video codec',['H.264','Lossy']],['Audio codec',['AAC']],['Metadata',['Information']]]],
dia:['Streams inside a box',dchain('A container holding video, audio and metadata',['Container: MP4','Video stream, packed by H.264','Audio stream, packed by AAC','Metadata and subtitles'])],
tool:['Box or codec?',tool('t8-3','sort',{ask:'What is it?',cats:['Container','Video codec','Audio codec'],items:[
['MP4',0,'A box that holds streams.'],['H.264',1,'A way of compressing picture.'],['AAC',2,'A way of compressing sound.'],['MOV',0,'Apple\'s box.']]})],
cards:[['MP4 is…','a container.'],['H.264 is…','a video codec.'],['Lossy means…','some information is thrown away.']]},

{now:`You know what goes into the file. Today you save your choices as a preset, so that every delivery starts correct.`,
topics:[
['What a preset is',[['bm',`“DaVinci Resolve configures the Render Settings to output a file that conforms to the destination's requirements”`],['bm',`The Deliver page handles everything “from low-resolution editing proxies to the highest-quality master files”.`]],`A preset is a saved set of export settings. Ready-made ones exist for common destinations. Your own preset saves time and avoids forgetting a setting at midnight.`],
['What a platform asks for',[['yt',`~For uploads YouTube recommends MP4 with H.264, audio AAC-LC or Opus at 48 kHz, and the frame rate you recorded.`],['yt',`~For 1080p standard range at 24, 25 or 30 frames per second it suggests about 8 Mbps; at 48, 50 or 60 about 12 Mbps.`]],`These are upload figures: the platform compresses again. For your own master, use more. Keep 25 frames per second: changing the rate at export makes motion uneven.`],
['Master and copy',[['mdv',`“Higher bit rates inherently lead to larger output files”`]],`Deliver two files: a high quality master to keep, and a lighter copy to send. They come from the same timeline with two presets.`]],
docs:[['Start from a ready preset','Deliver page, choose a preset at the top of Render Settings','bm'],['Keep your own','Render Settings Options menu, Save as New Preset','rm187']],
steps:['Deliver page: choose a ready preset or Custom.','Set MP4, H.264, resolution, 25 frames per second, bitrate; audio AAC.','Save the settings as a new preset from the menu of Render Settings.','Add to Render Queue, then render.'],
habits:['Put the date and the version in the file name.','Watch the exported file from start to end.'],
practice:`Create two presets, “master” and “send”. Export your week 5 video with both and compare the sizes.`,
done:`you can export either one in two clicks.`,
ask:['Why two presets?','What bitrate for a 1080p25 upload?','Why keep the frame rate?'],
map:['Presets',[['Master',['High bitrate','Keep']],['Send',['About 8 Mb/s 1080p25']],['Both',['MP4','H.264','AAC 48 kHz']]]],
dia:['One timeline, two files',dchain('The same timeline gives a master and a copy to send',['Finished timeline','Preset “master”: large file to keep','Preset “send”: small file to share','Watch both from start to end'])],
tool:['Size and bitrate check',tool('t8-4','exp',{})],
cards:[['A preset is…','saved export settings.'],['File size from bitrate?','Bitrate × seconds ÷ 8, in MB.'],['1080p25 upload figure?','About 8 Mbps.']]},

{now:`Is the small file good enough? Today you answer by looking properly instead of guessing.`,
topics:[
['Size against quality',[['mdv',`“Quality generally improves with higher bit rates”`],['mdv',`“Thus, it's always a tradeoff of size versus quality.”`]],`Bitrate is how much data each second may use. More data, fewer approximations. After a certain point you no longer see the difference, and only the size keeps growing.`],
['Some pictures are harder',[['mdv',`“the more motion there is in a video, the larger the output file will typically be.”`],['mdv',`“The more variability—such as noise—there is in the image, the more complex the compression process”`]],`A still face on a plain wall compresses well. Leaves in the wind, water, grain from a dark scene do not. Judge the hardest moment of your video, not the easiest.`],
['Where to look',[['mdv',`~Lossy compression produces artifacts and other forms of degradation, depending on the codec and on how much compression is applied.`]],`Look at smooth gradients (sky, walls), dark areas, fine texture and fast movement. Look at 100%, one pixel of the file on one pixel of the screen, and pause on the same frame in both files.`]],
docs:[['Set the video bitrate','Render Settings, Video, Restrict to (Automatic or a maximum in Kb/s)','rm187']],
steps:['Export the same 10 seconds at about 8 Mb/s and at about 20 Mb/s.','Import both into a new timeline, one above the other.','Set the viewer to 100%.','Switch the upper track off and on at the same frame.'],
habits:['Choose a test part that contains movement and a dark area.','Compare also on the phone, where most people will watch.'],
practice:`Make the two exports, compare them at 100% and take a screenshot of the same frame from each. Write which differences you see and which bitrate you would use.`,
done:`you can name a concrete place in the picture where the two differ, or state that you cannot see one.`,
ask:['What kind of picture needs more bitrate?','Why compare the same frame?','When is more bitrate useless?'],
map:['Compare exports',[['Make',['Same part','Two bitrates']],['Look',['100%','Same frame']],['Where',['Gradients','Dark','Movement']],['Decide',['Size against quality']]]],
dia:['The test',dchain('Export twice, stack, zoom, switch',['Export low and high','Stack them on two tracks','View at 100%','Toggle the upper track'])],
tool:['Compression illustration',tool('t8-5','cmp',{})],
cards:[['Higher bitrate gives…','better quality and a bigger file.'],['Hard to compress…','motion and noise.'],['Compare at…','100%, same frame.']]},

{now:`Day 6 of week 8 and the end of month 2. One complete minute: edit, B-roll, clean voice, matched color, titles, subtitles, and a safe archive.`,
topics:[
['Everything in one place',[['bm',`“the Deliver page is designed to give you flexible options for creating output”`],['bm',`“Archiving a project collects all your files (even if they are on different drives)”`]],`The deliverable is not only the video. It is the video, the archive that lets you rebuild it, and a note that says how it was made.`],
['Order of finishing',[['bm',`“The first phase of color grading a project is to balance or normalize every shot,”`],['r128',`The programme loudness “shall be normalised to a Target Level of -23.0 LUFS.”`]],`Lock the cut, clean the sound, balance and match the color, add the texts, measure loudness, export, watch, archive. Each step assumes the earlier ones are finished.`],
['Watch it as a stranger',[['mdv',`“Most video codecs are lossy, in that the decoded video does not precisely match the source.”`]],`The export is a new file and can have faults the timeline did not have. Watch it once on the computer and once on the phone, without stopping.`]],
docs:[['Export','Deliver page with your preset','bm'],['Archive','Project Manager, right-click, Archive','rm2']],
steps:['Cut about one minute on one subject, with B-roll.','Clean and level the voice; measure loudness.','Balance and match every shot.','Title and subtitles.','Export master and send copy, watch both, archive.'],
habits:['Leave the finished cut for a night before the last viewing.'],
practice:`Deliver the send copy, the parade and loudness screenshots, the list of files in your archive, and ten lines: what you chose and why. I will grade it as agreed: edit, sound, color, text and files.`,
done:`one minute that plays without faults, and an archive you have restored once.`,
ask:['What did you do first and why?','Which choice are you least sure of?','What would break if you lost the originals?'],
map:['One minute',[['Picture',['Cut','B-roll','Matched color']],['Sound',['Clean voice','-23 LUFS']],['Text',['Title','Subtitles']],['Files',['Master','Copy','Archive']]]],
dia:['Order of work',dchain('Cut, sound, color, text, export, archive',['1 Lock the cut','2 Clean and level the voice','3 Balance and match','4 Title and subtitles','5 Loudness, export, watch','6 Archive and restore once'])],
tool:['Month 2 final check',tool('t8-6','check',{items:['About one minute, cut is locked','Every jump covered or chosen','Voice clean, integrated loudness near -23 LUFS, peaks under -1 dBTP','Shots balanced and matched','Title and subtitles readable and in time','Master and send copy exported and watched','Archive made and restored once'],done:'Month 2 is ready to send for grading.'})],
cards:[['Two files to export?','A master and a copy to send.'],['What goes in the archive?','Project and media.'],['Last step before sending?','Watch the exported file.']]}
]);
